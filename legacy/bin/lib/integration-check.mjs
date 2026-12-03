// integration-check (C6 design D2, D3): runs the project's declared pre-integration check (`.osgk/integration-check.yaml`) on
// one given tree and returns one result record. Ported from v1's `.openspec-kit/lib/integration-check.mjs` with three
// adaptations: the reuse path pattern is the change's ledger only; reuse is decided on a default commit and a tree built by
// `integrated-tree.mjs`, not on a merge commit's parents; and a run past its timeout is `fail` with the reason
// `timeout after <n> s` (F's five statuses are unchanged). Read-only on the repository: the check runs in a temporary
// detached checkout removed afterwards, and no commit, ref or record is written. Node built-ins only.
import {createHash, randomUUID} from 'node:crypto';
import {spawn, spawnSync} from 'node:child_process';
import {mkdtempSync, readFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {parseReadableYaml} from './yaml.mjs';

export const DECLARATION_PATH = '.osgk/integration-check.yaml';
export const DEFAULT_TIMEOUT_SECONDS = 300, MAXIMUM_TIMEOUT_SECONDS = 600, OUTPUT_TAIL_LINES = 40, OUTPUT_TAIL_CHARACTERS = 4000;
const CEILING_REASON = `timeout-above-ceiling: ${MAXIMUM_TIMEOUT_SECONDS} s maximum; lower timeout and report host-lock waits through OSGK_LOCK_WAIT_FILE`;
const KEYS = ['version', 'command', 'timeout', 'reuse-practice-pass'];
export const STATUSES = ['pass', 'fail', 'invalid-declaration', 'none-declared', 'reused'];
export const exitCodeForStatus = s => ['pass', 'reused', 'none-declared'].includes(s) ? 0 : 1;

const git = (repo, args, opts = {}) => spawnSync('git', ['-C', repo, ...args], {encoding: 'utf8', maxBuffer: 1 << 25, ...opts, env: {...process.env, GIT_TERMINAL_PROMPT: '0', ...(opts.env ?? {})}});
function gitOk(repo, args, opts) {
  const r = git(repo, args, opts);
  if (r.error) throw r.error;
  if (r.status !== 0) throw new Error(`git-failed:${args[0]}:${String(r.stderr ?? '').trim()}`);
  return r.stdout;
}
const rev = (repo, spec) => { const r = git(repo, ['rev-parse', '--verify', '--quiet', spec]); return r.status === 0 ? r.stdout.trim() : null; };

// ---- the declaration (v1's reader: bare flow lists become block lists, then the shared YAML reader)
function splitFlowItems(body) {
  const items = []; let start = 0, single = false, double = false;
  for (let i = 0; i < body.length; i++) {
    const c = body[i];
    if (c === '"' && !single && body[i - 1] !== '\\') double = !double;
    else if (c === "'" && !double) single = !single;
    else if (!single && !double && c === ',') { items.push(body.slice(start, i).trim()); start = i + 1; }
  }
  if (single || double) return null;
  items.push(body.slice(start).trim());
  return items.some(x => x === '') ? null : items;
}
const normalizeFlowLists = text => text.split(/\r?\n/).map(line => {
  const m = /^(\s*[A-Za-z0-9_-]+:\s*)\[(.*)\]\s*$/.exec(line); if (!m) return line;
  const items = splitFlowItems(m[2]); if (items === null) return line;
  const indent = /^\s*/.exec(line)[0];
  return [`${indent}${m[1].trimEnd()}`, ...items.map(x => `${indent}  - ${x}`)].join('\n');
}).join('\n');
// {ok: true, declaration} or {ok: false, reason}: every malformed shape is refused, never read as "nothing declared".
export function parseDeclaration(text) {
  let root;
  try { root = parseReadableYaml(normalizeFlowLists(text)); } catch (e) { return {ok: false, reason: `unparseable-yaml:${e.message}`}; }
  if (!root || typeof root !== 'object' || Array.isArray(root)) return {ok: false, reason: 'not-a-mapping'};
  for (const k of Object.keys(root)) if (!KEYS.includes(k)) return {ok: false, reason: `unknown-key:${k}`};
  if (root.version !== 1) return {ok: false, reason: 'bad-version'};
  if (!Array.isArray(root.command) || !root.command.length) return {ok: false, reason: 'empty-command'};
  if (!root.command.every(x => typeof x === 'string')) return {ok: false, reason: 'non-string-command'};
  const t = root.timeout === undefined ? DEFAULT_TIMEOUT_SECONDS : root.timeout;
  if (typeof t !== 'number' || !Number.isInteger(t) || t < 1) return {ok: false, reason: 'bad-timeout'};
  if (t > MAXIMUM_TIMEOUT_SECONDS) return {ok: false, reason: CEILING_REASON};
  const reuse = root['reuse-practice-pass'];
  if (reuse !== undefined && typeof reuse !== 'boolean') return {ok: false, reason: 'bad-reuse-practice-pass'};
  return {ok: true, declaration: {version: 1, command: [...root.command], timeoutSeconds: t, reusePracticePass: reuse !== false}};
}
export const digestDeclaration = bytes => createHash('sha256').update(bytes).digest('hex');
export function cleanOutputTail(text) {
  const lines = text.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').split('\n');
  return lines.slice(-OUTPUT_TAIL_LINES).join('\n').slice(-OUTPUT_TAIL_CHARACTERS);
}
// The declaration's bytes at `spec` (a commit or a tree id), the index with spec ''; null when that place declares none.
function declarationBytes(repo, spec) {
  const r = git(repo, ['cat-file', 'blob', `${spec}:${DECLARATION_PATH}`], {encoding: 'buffer'});
  if (r.status === 0) return r.stdout;
  const err = String(r.stderr ?? '');
  if (/does not exist|exists on disk, but not in|Not a valid object name|path .* does not exist/.test(err)) return null;
  throw new Error(`git-failed:cat-file:${err.trim()}`);
}

// ---- running one declaration (v1's executor: no shell, the host-lock wait file extends the timeout)
export function readLockWaitSeconds(file, now = Date.now()) {
  let text; try { text = readFileSync(file, 'utf8'); } catch { return 0; }
  const m = /^\s*(\d+(?:\.\d+)?)(?:\s+waiting-since\s+(\d+))?\s*$/.exec(text);
  if (!m) return 0;
  return Number(m[1]) + (m[2] === undefined ? 0 : Math.max(0, (now - Number(m[2])) / 1000));
}
function killTree(pid, child) {
  if (!pid) return;
  try { process.kill(-pid, 'SIGKILL'); } catch { try { child.kill('SIGKILL'); } catch { /* gone */ } }
}
async function execute({command, cwd, env, timeoutSeconds, readWait = readLockWaitSeconds}) {
  const started = Date.now(), dir = mkdtempSync(join(tmpdir(), 'osgk-lock-wait-')), waitFile = join(dir, 'lock-wait');
  try {
    return await new Promise(resolve => {
      const child = spawn(command[0], command.slice(1), {cwd, env: {...env, OSGK_LOCK_WAIT_FILE: waitFile}, detached: true, stdio: ['ignore', 'pipe', 'pipe']});
      const chunks = [], add = c => { chunks.push(c); if (chunks.length > 200) chunks.splice(0, chunks.length - 200); };
      let settled = false, timedOut = false, timer;
      const arm = ms => { timer = setTimeout(() => {
        const left = started + timeoutSeconds * 1000 + readWait(waitFile) * 1000 - Date.now();
        if (left > 0) { arm(Math.min(Math.max(left, 1000), 2147483647)); return; }
        timedOut = true; killTree(child.pid, child);
      }, ms); };
      arm(timeoutSeconds * 1000);
      const finish = f => { if (settled) return; settled = true; clearTimeout(timer);
        resolve({...f, timedOut, lockWaitSeconds: readWait(waitFile), output: Buffer.concat(chunks).toString('utf8'), durationMs: Date.now() - started}); };
      child.stdout.on('data', add); child.stderr.on('data', add);
      child.on('error', e => finish({startError: e}));
      child.on('close', (code, signal) => finish({exitCode: code, signal}));
    });
  } finally { rmSync(dir, {recursive: true, force: true}); }
}
// One run's record. A timeout is `fail` with the reason `timeout after <n> s` (owner's decision, design D2).
function runRecord({bytes, from, declaration, outcome}) {
  const lockWaitSeconds = Math.round(outcome.lockWaitSeconds ?? 0);
  const base = {declarationFrom: from, declarationDigest: digestDeclaration(bytes), command: declaration.command, exitCode: null,
    durationMs: outcome.durationMs, outputTail: cleanOutputTail(outcome.output ?? ''), lockWaitSeconds, reason: null};
  if (outcome.startError) return {...base, status: 'fail', reason: `start-failure:${outcome.startError.code ?? outcome.startError.message}`};
  if (outcome.timedOut) return {...base, status: 'fail', reason: `timeout after ${declaration.timeoutSeconds} s${lockWaitSeconds > 0 ? ` (+${lockWaitSeconds} s lock wait)` : ''}`};
  if (outcome.signal && outcome.exitCode === null) return {...base, status: 'fail', reason: `terminated:${outcome.signal}`};
  if (outcome.exitCode === 0) return {...base, status: 'pass', exitCode: 0};
  return {...base, status: 'fail', exitCode: outcome.exitCode, reason: `exit-code:${outcome.exitCode}`};
}

// ---- reuse of a practice pass
const escape = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// The change's ledger, active or archived: the only path an integrated tree may differ in from the practice tree.
export const ledgerPattern = name => new RegExp(`^openspec/changes/(?:archive/\\d{4}-\\d{2}-\\d{2}-)?${escape(name)}/ledger\\.md$`);
function readPractice(practice) {
  let v = practice;
  if (typeof practice === 'string') { try { v = JSON.parse(readFileSync(practice, 'utf8')); } catch { return null; } }
  const c = v?.integrationCheck, text = x => typeof x === 'string' && x.length > 0;
  if (!c || !text(c.status) || !text(c.treeId) || !text(c.targetCommit) || !text(c.change) || !Array.isArray(c.runs) || !Array.isArray(c.checkedTree)) return null;
  return c.checkedTree.every(r => r && text(r.path) && text(r.mode) && text(r.blob)) ? c : null;
}
function listingRebuildsTree(repo, listing, treeId) {
  const dir = mkdtempSync(join(tmpdir(), 'osgk-reuse-index-'));
  try {
    const env = {GIT_INDEX_FILE: join(dir, 'index')};
    const loaded = git(repo, ['update-index', '-z', '--index-info'], {env, input: listing.map(r => `${r.mode} ${r.blob}\t${r.path}\0`).join('')});
    if (loaded.status !== 0) return false;
    const w = git(repo, ['write-tree', '--missing-ok'], {env});
    return w.status === 0 && w.stdout.trim() === treeId;
  } finally { rmSync(dir, {recursive: true, force: true}); }
}
export function treeListing(repo, tree) {
  return gitOk(repo, ['ls-tree', '-r', '-z', '--full-tree', tree]).split('\0').filter(Boolean)
    .map(e => { const tab = e.indexOf('\t'); const [mode, , blob] = e.slice(0, tab).split(' '); return {path: e.slice(tab + 1), mode, blob}; });
}
// The digests of the declarations that apply to a tree on a default commit: the default's, and the tree's when it differs.
function declarationsFor(repo, defaultCommit, tree) {
  const out = [];
  for (const [from, spec] of [['default', defaultCommit], ['change', tree]]) {
    const bytes = declarationBytes(repo, spec);
    if (bytes && !out.some(d => d.digest === digestDeclaration(bytes))) out.push({from, bytes, digest: digestDeclaration(bytes)});
  }
  return out;
}
// Whether a passing practice result may stand for `tree` on `defaultCommit`: {reuse: true, reusedFrom, reason} or
// {reuse: false, reason}, the first failed condition. No commit is made and no ref is read but the two given.
export function decideReuse({repo, defaultCommit, tree, practice}) {
  const c = readPractice(practice);
  if (c === null) return {reuse: false, reason: 'practice-unreadable'};
  if (!listingRebuildsTree(repo, c.checkedTree, c.treeId)) return {reuse: false, reason: 'practice-unverified'};
  if (c.status !== 'pass') return {reuse: false, reason: 'practice-not-passed'};
  if (rev(repo, `${defaultCommit}^{commit}`) !== c.targetCommit) return {reuse: false, reason: 'target-changed'};
  const decls = declarationsFor(repo, defaultCommit, tree);
  const now = new Set(decls.map(d => d.digest)), then = new Set(c.runs.map(r => r?.declarationDigest).filter(x => typeof x === 'string'));
  if (now.size !== then.size || [...now].some(d => !then.has(d))) return {reuse: false, reason: 'declaration-changed'};
  for (const d of decls) { const p = parseDeclaration(d.bytes.toString('utf8')); if (p.ok && !p.declaration.reusePracticePass) return {reuse: false, reason: 'opted-out'}; }
  let actual; try { actual = new Map(treeListing(repo, tree).map(r => [r.path, r])); } catch { return {reuse: false, reason: 'tree-differs:unreadable'}; }
  const checked = new Map(c.checkedTree.map(r => [r.path, r])), ledger = ledgerPattern(c.change);
  const differing = [...new Set([...checked.keys(), ...actual.keys()])].sort().filter(p => checked.get(p)?.blob !== actual.get(p)?.blob || checked.get(p)?.mode !== actual.get(p)?.mode);
  const outside = differing.find(p => !ledger.test(p));
  if (outside !== undefined) return {reuse: false, reason: `tree-differs:${outside}`};
  return {reuse: true, reusedFrom: c.treeId, reason: differing.length ? 'only-ledger-differs' : 'identical-tree'};
}

// The declared runs for a tree: how many, and whether any does not parse. Reads only (the background check decides on it).
export function declaredRuns(repo, defaultCommit, tree) {
  const treeId = gitOk(repo, ['rev-parse', '--verify', `${tree}^{tree}`]).trim(), def = gitOk(repo, ['rev-parse', '--verify', `${defaultCommit}^{commit}`]).trim();
  const decls = declarationsFor(repo, def, treeId);
  return {count: decls.length, invalid: decls.some(d => !parseDeclaration(d.bytes.toString('utf8')).ok)};
}
// ---- the check
function isCleanInPlace(repo) {
  if (git(repo, ['diff', '--quiet', '--no-ext-diff']).status !== 0) return false;
  return git(repo, ['ls-files', '--others', '--exclude-standard', '-z']).stdout.length === 0;
}
const result = f => ({status: f.status, treeId: f.treeId ?? null, defaultCommit: f.defaultCommit ?? null, declarationDigest: f.declarationDigest ?? null,
  command: f.command ?? [], exitCode: f.exitCode ?? null, durationMs: f.durationMs ?? null, outputTail: f.outputTail ?? '', reason: f.reason ?? null,
  runs: f.runs ?? [], ...(f.reusedFrom ? {reusedFrom: f.reusedFrom} : {}), ...(f.reuse ? {reuse: f.reuse} : {}), ...(f.lockWaitSeconds ? {lockWaitSeconds: f.lockWaitSeconds} : {})});
// opts: {repo, tree?, defaultCommit?, parent?, practice?, env?, readWait?}. With `tree` (built by integrated-tree.mjs) and
// `defaultCommit`, the check runs in a temporary detached checkout of `parent` (else the default commit) holding `tree`, once
// for the default's declaration and once more for the change's when it differs; every run must pass. Without `tree`, it runs
// in place on the index tree of a clean checkout. `practice` (a saved result or its path) may stand for the tree (decideReuse).
export async function runCheck({repo, tree, defaultCommit, parent, practice, env = process.env, readWait} = {}) {
  if (tree !== undefined && !defaultCommit) throw new Error('tree-requires-default');
  if (practice !== undefined && tree === undefined) throw new Error('practice-requires-tree');
  if (tree === undefined) {
    if (!isCleanInPlace(repo)) return result({status: 'fail', reason: 'dirty-checkout'});
    const treeId = gitOk(repo, ['write-tree']).trim(), bytes = declarationBytes(repo, '');
    if (!bytes) return result({status: 'none-declared', treeId});
    const parsed = parseDeclaration(bytes.toString('utf8'));
    if (!parsed.ok) return result({status: 'invalid-declaration', treeId, declarationDigest: digestDeclaration(bytes), reason: parsed.reason});
    const run = runRecord({bytes, from: 'index', declaration: parsed.declaration, outcome: await execute({command: parsed.declaration.command, cwd: repo, env, timeoutSeconds: parsed.declaration.timeoutSeconds, readWait})});
    return result({...run, treeId, runs: [run]});
  }
  const treeId = gitOk(repo, ['rev-parse', '--verify', `${tree}^{tree}`]).trim(), def = gitOk(repo, ['rev-parse', '--verify', `${defaultCommit}^{commit}`]).trim();
  const decls = declarationsFor(repo, def, treeId);
  if (!decls.length) return result({status: 'none-declared', treeId, defaultCommit: def});
  const parsed = decls.map(d => ({...d, parsed: parseDeclaration(d.bytes.toString('utf8'))}));
  const bad = parsed.find(d => !d.parsed.ok);
  if (bad) return result({status: 'invalid-declaration', treeId, defaultCommit: def, declarationDigest: bad.digest, reason: `${bad.from}: ${bad.parsed.reason}`});
  let reuse;
  if (practice !== undefined) {
    const d = decideReuse({repo, defaultCommit: def, tree: treeId, practice});
    if (d.reuse) return result({status: 'reused', treeId, defaultCommit: def, declarationDigest: parsed[0].digest, command: parsed[0].parsed.declaration.command, reusedFrom: d.reusedFrom, reason: d.reason,
      runs: parsed.map(x => ({declarationFrom: x.from, declarationDigest: x.digest, status: 'reused'}))});
    reuse = {applied: false, reason: d.reason};
  }
  const dir = join(tmpdir(), `osgk-integration-check-${randomUUID()}`);
  try {
    gitOk(repo, ['worktree', 'add', '--detach', '--quiet', dir, parent ?? def]);
    gitOk(dir, ['read-tree', '--reset', '-u', treeId]);
    const runs = [];
    for (const d of parsed) {
      const outcome = await execute({command: d.parsed.declaration.command, cwd: dir, env, timeoutSeconds: d.parsed.declaration.timeoutSeconds, readWait});
      runs.push(runRecord({bytes: d.bytes, from: d.from, declaration: d.parsed.declaration, outcome}));
      if (runs.at(-1).status !== 'pass') break;
    }
    const decisive = runs.find(r => r.status !== 'pass') ?? runs[0];
    return result({...decisive, treeId, defaultCommit: def, runs, reuse});
  } finally {
    git(repo, ['worktree', 'remove', '--force', dir]);
    rmSync(dir, {recursive: true, force: true});
    git(repo, ['worktree', 'prune']);
  }
}
// The practice result's check part, as the store saves it and decideReuse reads it.
export const practiceCheck = (repo, r, change) => ({status: r.status, treeId: r.treeId, targetCommit: r.defaultCommit, change,
  runs: r.runs.map(x => ({declarationFrom: x.declarationFrom, declarationDigest: x.declarationDigest, status: x.status})), checkedTree: r.treeId ? treeListing(repo, r.treeId) : []});
export function renderCheck(r) {
  return [`pre-integration check: ${r.status}${r.status === 'reused' ? ` from ${r.reusedFrom} (${r.reason})` : ''}`,
    ...(r.treeId ? [`tree: ${r.treeId}`] : []), ...(r.defaultCommit ? [`default: ${r.defaultCommit}`] : []),
    ...r.runs.map(x => `run (${x.declarationFrom} declaration ${x.declarationDigest?.slice(0, 12)}): ${x.status}${x.exitCode !== null && x.exitCode !== undefined ? `, exit ${x.exitCode}` : ''}${x.durationMs != null ? `, ${x.durationMs} ms` : ''}${x.reason ? `, ${x.reason}` : ''}`),
    ...(r.reason && r.status !== 'reused' ? [`reason: ${r.reason}`] : []), ...(r.reuse ? [`reuse: not applied (${r.reuse.reason})`] : []),
    ...(r.outputTail ? ['output tail:', r.outputTail] : [])].join('\n');
}
