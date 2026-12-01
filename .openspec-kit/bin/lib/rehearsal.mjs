// openspec-archive-rehearsal (C6 design D2, D3): the one rehearsal implementation. Ported from v1's
// `.openspec-kit/bin/openspec-archive-rehearsal.mjs` without `--roadmap-file`, through K's OpenSpec runner (`openspec.mjs`).
// - rehearseSubset: plan-readiness's check 6 (C4 design D4), moved here unchanged so that readiness calls this library.
// - rehearse: the full practice archive of `change.complete`'s `ready-to-archive`: archive in a temporary copy, strict spec
//   validation, the whitespace and merge check of the prospective tree against the default commit, the spec-combination
//   comparison, the synchronized-spec digests and, with `gate`, `integration-check` on the default merged with the change.
//   A passing result is saved to the practice store; a failing one clears it.
// - compareSynced, rehearseFromRef, restoreSpecs: after the archive, the comparison with the saved result and the spec
//   restoration of `recovery.spec-restoration`.
// Captured-evidence files are not a K concept: a claim of preserved evidence refuses, and the change's ledger is the one
// record the practice result names ("ledger" where v1 says "evidence"). The repository's refs, index and files are never
// changed by rehearse; Git objects it writes are unreferenced (as D3's builder's). Node built-ins only.
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {existsSync, readFileSync, writeFileSync, mkdtempSync, mkdirSync, cpSync, rmSync, readdirSync, statSync, lstatSync, realpathSync} from 'node:fs';
import {join, relative, resolve, sep, isAbsolute, dirname} from 'node:path';
import {tmpdir} from 'node:os';
import * as O from './openspec.mjs';
import {integratedTree} from './integrated-tree.mjs';
import {runCheck, practiceCheck} from './integration-check.mjs';
import {runCheckBackground} from './check-background.mjs';
import * as Store from './practice-store.mjs';

const folderOf = (wt, name) => join(wt, 'openspec', 'changes', name);

// ---- plan-readiness's check 6 (C4 design D4), unchanged
export const deltaFiles = dir => { const out = []; const walk = d => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith('.md')) out.push(p); } }; if (existsSync(dir)) walk(dir); return out; };
// The requirements of a spec or a delta section: [{name, scenarios: [names]}].
function requirements(text) {
  const out = []; let cur = null;
  for (const l of String(text).split('\n')) {
    const r = l.match(/^### Requirement:\s*(.+?)\s*$/), s = l.match(/^#### Scenario:\s*(.+?)\s*$/);
    if (r) out.push(cur = {name: r[1], scenarios: []});
    else if (s && cur) cur.scenarios.push(s[1]);
    else if (/^## /.test(l)) cur = null;
  }
  return out;
}
const section = (text, op) => { const m = String(text).split(/^(?=## )/m).find(p => new RegExp(`^## ${op} Requirements`).test(p)); return m ?? ''; };
const dupes = list => [...new Set(list.filter((x, i) => list.indexOf(x) !== i))];
// Runs the rehearsal. Returns {ok, deltas, lines: [failure…], note}.
export function rehearseSubset({wt, name, env = process.env}) {
  const folder = folderOf(wt, name), deltas = deltaFiles(join(folder, 'specs'));
  if (!deltas.length) return {ok: true, deltas: 0, lines: [], note: 'no deltas'};
  const lines = [];
  let tmp = null;
  try {
    tmp = mkdtempSync(join(tmpdir(), 'osgk-rehearsal-'));
    // the copy: the accepted specs and this change, its drafts/ left out (open item 33)
    const src = join(wt, 'openspec'), dst = join(tmp, 'openspec');
    if (existsSync(join(src, 'specs'))) cpSync(join(src, 'specs'), join(dst, 'specs'), {recursive: true});
    if (existsSync(join(src, 'config.yaml'))) cpSync(join(src, 'config.yaml'), join(dst, 'config.yaml'));
    if (existsSync(join(src, 'schemas'))) cpSync(join(src, 'schemas'), join(dst, 'schemas'), {recursive: true});
    const drafts = join(folder, 'drafts');
    cpSync(folder, join(dst, 'changes', name), {recursive: true, filter: p => p !== drafts && !p.startsWith(drafts + sep)});
    // the scenario comparison, for each MODIFIED requirement, before the archive changes the copy
    for (const f of deltas) {
      const cap = relative(join(folder, 'specs'), f).split(sep)[0], accepted = join(dst, 'specs', cap, 'spec.md');
      const was = existsSync(accepted) ? requirements(readFileSync(accepted, 'utf8')) : [];
      for (const r of requirements(section(readFileSync(f, 'utf8'), 'MODIFIED'))) {
        const prior = was.find(x => x.name === r.name);
        for (const d of dupes(r.scenarios)) lines.push(`rehearsal: ${cap} MODIFIED "${r.name}" repeats the scenario name "${d}"`);
        if (prior) for (const s of prior.scenarios.filter(s => !r.scenarios.includes(s))) lines.push(`rehearsal: ${cap} MODIFIED "${r.name}" drops the accepted scenario "${s}" with no REMOVED operation`);
      }
    }
    const v = O.run(['validate', name, '--type', 'change', '--strict'], {cwd: tmp, env});
    if (!v.ok) lines.push(`rehearsal: ${v.call} failed:\n${(v.stdout + v.stderr).trimEnd()}`);
    else {
      const a = O.run(['archive', name, '--yes'], {cwd: tmp, env});
      if (!a.ok) lines.push(`rehearsal: ${a.call} failed:\n${(a.stdout + a.stderr).trimEnd()}`);
      else for (const f of deltas) {
        const cap = relative(join(folder, 'specs'), f).split(sep)[0], p = join(dst, 'specs', cap, 'spec.md');
        if (!existsSync(p)) { lines.push(`rehearsal: after the archive, specs/${cap}/spec.md does not exist`); continue; }
        for (const r of requirements(readFileSync(p, 'utf8'))) for (const d of dupes(r.scenarios)) lines.push(`rehearsal: after the archive, ${cap} "${r.name}" repeats the scenario name "${d}"`);
      }
    }
  } catch (e) { lines.push(`rehearsal: could not be set up: ${e.message.split('\n')[0]}`); }
  finally { if (tmp) rmSync(tmp, {recursive: true, force: true}); }
  return {ok: !lines.length, deltas: deltas.length, lines: [...new Set(lines)], tmp};
}


// ---- the full rehearsal (v1's rehearse, checkTree, compareSynced, rehearseFromRef)
export const STATUSES = ['passed', 'archive-blocked', 'archive-warning', 'specs-invalid', 'whitespace-failed', 'merge-conflict', 'archive-divergence', 'spec-combination-mismatch', 'integration-check-failed', 'setup-failed'];
const result = (status, paths = [], detail = null) => ({status, paths, detail});
const NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const gitRun = (repo, args, env = process.env) => spawnSync('git', args, {cwd: repo, env, encoding: 'utf8', maxBuffer: 1 << 26});
function checked(repo, args, env) {
  const r = gitRun(repo, args, env);
  if (r.error || r.status !== 0) throw new Error(r.error?.message || r.stderr || r.stdout);
  return r.stdout.trim();
}
export function lineEndingKind(text) {
  const crlf = (text.match(/\r\n/g) || []).length, lf = (text.match(/\n/g) || []).length - crlf;
  return crlf && lf ? 'mixed' : crlf ? 'crlf' : lf ? 'lf' : 'none';
}
// Normalize only the byte classes approved for completion; unsupported syntax stays byte-significant.
export function eligibleWhitespace(text, path, terminal = true) {
  if (path.endsWith('.json')) { JSON.parse(text); return text.replace(/[ \t\r\n]+$/, ''); }
  if (!path.endsWith('.md')) return terminal ? text.replace(/\r?\n$/, '') : text;
  let fence = null;
  const normalized = text.split(/(?<=\n)/).map(line => {
    const body = line.replace(/\r?\n$/, ''), ending = line.slice(body.length), marker = /^ {0,3}(`{3,}|~{3,})/.exec(body)?.[1];
    if (marker) { if (!fence) fence = marker; else if (marker[0] === fence[0] && marker.length >= fence.length) fence = null; return line; }
    if (fence || /^(?: {4}|\t)/.test(body) || / {2,}$/.test(body)) return line;
    return body.replace(/[ \t]+$/, '') + ending;
  }).join('');
  if (!terminal || fence || /(?: {2,}|\\)(?:\r?\n)*$/.test(normalized)) return normalized;
  return normalized.replace(/(?:\r?\n)+$/, '');
}
// A conflicted path's class: whitespace (every alternative equal after eligible normalization), generated, or judgment.
// The change's ledger and anything evidence-like or output-like is always judgment.
function classifyConflict(repo, tree, path, env) {
  if (path.startsWith('.openspec-kit/docs/generated/')) return 'generated';
  if (/(?:^|\/)(?:ledger\.md|evidence(?:\.[^/]*)?|[^/]*output[^/]*)(?:\/|$)/i.test(path)) return 'judgment';
  const blob = gitRun(repo, ['show', `${tree}:${path}`], env);
  if (blob.status !== 0 || blob.error || blob.stdout.includes('�')) return 'judgment';
  const text = blob.stdout, conflict = /^<<<<<<<[^\n]*\n([\s\S]*?)^=======\r?\n([\s\S]*?)^>>>>>>>[^\n]*(?:\n|$)/gm;
  let count = 0, m;
  try {
    while ((m = conflict.exec(text))) {
      count++;
      const left = text.slice(0, m.index) + m[1] + text.slice(conflict.lastIndex), right = text.slice(0, m.index) + m[2] + text.slice(conflict.lastIndex);
      if (eligibleWhitespace(left, path) !== eligibleWhitespace(right, path)) return 'judgment';
    }
  } catch { return 'judgment'; }
  return count ? 'whitespace' : 'judgment';
}
// The whitespace and merge check of `commit` (the change with its archive applied) against the default commit.
export function checkTree(repo, commit, defaultCommit, env = process.env, options = {}) {
  let own;
  try {
    if (options.preservedEvidence?.length) return result('setup-failed', [], 'preserved-evidence-unsupported: captured-evidence files are not a K concept; the change keeps its proof in its ledger and evidence.md');
    if (!env.GIT_INDEX_FILE) { own = mkdtempSync(join(tmpdir(), 'osgk-tree-check-')); env = {...env, GIT_INDEX_FILE: join(own, 'index')}; }
    const source = checked(repo, ['rev-parse', '--verify', `${options.sourceRef || 'HEAD'}^{commit}`], env);
    const target = checked(repo, ['rev-parse', '--verify', `${defaultCommit}^{commit}`], env);
    const merge = gitRun(repo, ['merge-tree', '--write-tree', '--name-only', commit, target], env);
    if (merge.status === 1) {
      const rows = merge.stdout.split('\n\n')[0].split('\n'), paths = rows.slice(1).filter(Boolean);
      const resolution = paths.map(path => ({path, class: classifyConflict(repo, rows[0], path, env)}));
      return {...result('merge-conflict', paths, merge.stdout), resolution, mechanical: resolution.length > 0 && resolution.every(x => x.class !== 'judgment')};
    }
    if (merge.error || merge.status !== 0) return result('setup-failed', [], merge.error?.message || merge.stderr || merge.stdout);
    const tree = merge.stdout.split('\n')[0], checks = [], findings = [];
    for (const [name, args] of [['synchronized-specs', ['diff', '--check', source, commit, '--', 'openspec/specs']], ['prospective-integration', ['diff', '--check', target, tree]]]) {
      const raw = gitRun(repo, args, env);
      if (raw.error || (raw.status !== 0 && raw.status !== 2)) throw new Error(raw.error?.message || raw.stderr || raw.stdout);
      checks.push({name, status: raw.status, stdout: raw.stdout, stderr: raw.stderr});
      let parsed = 0;
      for (const line of raw.stdout.split('\n')) {
        const m = /^(.+):(\d+): (.+)$/.exec(line); if (!m) continue;
        parsed++;
        const path = m[1], lineNumber = Number(m[2]), message = m[3];
        let hint;
        if (options.archivePath && options.change && path.startsWith(`${options.archivePath}/`) && path.endsWith('.md') && message === 'new blank line at EOF.') {
          const blob = gitRun(repo, ['show', `${tree}:${path}`], env);
          if (!blob.error && blob.status === 0 && !blob.stdout.includes('�')) {
            const lines = blob.stdout.split('\n'), clean = eligibleWhitespace(blob.stdout, path).split('\n');
            if (lineNumber > clean.length && lines.slice(lineNumber - 1).every(l => /^\r?$/.test(l))) hint = {kind: 'completion-correctable', sourcePath: `openspec/changes/${options.change}/${path.slice(options.archivePath.length + 1)}`};
          }
        } else if (path.startsWith('openspec/specs/') && ['trailing whitespace.', 'new blank line at EOF.'].includes(message)) {
          const blob = gitRun(repo, ['show', `${name === 'synchronized-specs' ? commit : tree}:${path}`], env);
          if (!blob.error && blob.status === 0 && !blob.stdout.includes('�')) {
            const text = blob.stdout, lines = text.split('\n'), clean = eligibleWhitespace(text, path).split('\n'), at = (lines[lineNumber - 1] || '').replace(/\r$/, '');
            const corrected = message === 'trailing whitespace.' ? /[ \t]+$/.test(at) && (clean[lineNumber - 1] || '').replace(/\r$/, '') === at.replace(/[ \t]+$/, '')
              : lineNumber > clean.length && lines.slice(lineNumber - 1).every(l => /^\r?$/.test(l));
            if (corrected) hint = {kind: 'completion-correctable'};
          }
        }
        findings.push({check: name, path, line: lineNumber, message, disposition: 'blocking', ...(hint ? {hint} : {})});
      }
      if (raw.status !== 0 && !parsed) findings.push({check: name, path: null, message: raw.stdout, disposition: 'blocking'});
    }
    const blocked = findings.filter(x => x.disposition === 'blocking');
    return {...result(blocked.length ? 'whitespace-failed' : 'passed', [...new Set(blocked.map(x => x.path).filter(Boolean))], blocked.length ? checks.map(x => x.stdout).join('') : null),
      whitespace: {source, target, tree, checks, findings}};
  } catch (e) { return result('setup-failed', [], e.message); }
  finally { if (own) rmSync(own, {recursive: true, force: true}); }
}
function files(root, prefix = '') {
  const out = [];
  for (const e of readdirSync(join(root, prefix), {withFileTypes: true})) {
    const p = prefix ? `${prefix}/${e.name}` : e.name;
    if (e.isDirectory()) out.push(...files(root, p)); else if (e.isFile()) out.push(p); else throw new Error(`Unsupported spec entry: ${p}`);
  }
  return out;
}
const MIXED_ENDINGS_FIX = "Convert each listed file to LF line endings (this repository's .gitattributes uses eol=lf), then rerun the rehearsal.";
const mixedPaths = (root, prefix, exts) => files(root).filter(p => exts.some(x => p.endsWith(x)) && lineEndingKind(readFileSync(join(root, p), 'utf8')) === 'mixed').map(p => `${prefix}/${p}`).sort();
const mixed = (status, paths) => paths.length ? result(status, paths, {reason: 'mixed-line-endings', fix: MIXED_ENDINGS_FIX}) : null;
const mixedArtifacts = (root, change) => mixed('archive-blocked', mixedPaths(root, `openspec/changes/${change}`, ['.md', '.yaml', '.yml']));
const mixedSpecs = root => existsSync(root) ? mixed('specs-invalid', mixedPaths(root, 'openspec/specs', ['.md'])) : null;
const sha = b => createHash('sha256').update(b).digest('hex');
export function specDigests(root) {
  const d = {};
  if (existsSync(root)) for (const p of files(root).sort()) d[`openspec/specs/${p}`] = sha(readFileSync(join(root, p)));
  return d;
}
// The archive, its JSON and its class; then strict spec validation. Returns a failure result, or {detail} on success.
function archiveAndValidate(cwd, change, env) {
  const a = O.run(['archive', change, '--json', '--yes'], {cwd, env});
  let detail;
  try { detail = JSON.parse(a.stdout); } catch { return {fail: result('archive-blocked', [], {stdout: a.stdout, stderr: a.stderr})}; }
  if (!a.ok || !detail.archive?.path) return {fail: result('archive-blocked', [], detail)};
  if (detail.archive.warnings?.length) return {fail: result('archive-warning', [], detail)};
  const ms = mixedSpecs(join(cwd, 'openspec/specs')); if (ms) return {fail: ms};
  const v = validateSpecs(cwd, env); if (v) return {fail: v};
  return {detail};
}
function validateSpecs(cwd, env) {
  const v = O.run(['validate', '--specs', '--strict', '--json'], {cwd, env});
  let report;
  try { report = JSON.parse(v.stdout); } catch { return result('setup-failed', [], {stdout: v.stdout, stderr: v.stderr}); }
  if (!Array.isArray(report.items)) return result('setup-failed', [], report);
  const invalid = report.items.filter(x => !x.valid).map(({id, issues}) => ({id, issues}));
  if (invalid.length || v.status !== 0) return result('specs-invalid', invalid.map(x => `openspec/specs/${x.id}/spec.md`), {summary: report.summary, items: invalid});
  return null;
}
export function compareSynced(repo, practice) {
  try {
    const expected = practice?.syncedSpecs;
    if (!expected || typeof expected !== 'object' || Array.isArray(expected) || Object.entries(expected).some(([p, d]) => !/^openspec\/specs\/.+/.test(p) || p.includes('\\') || p.split('/').some(x => !x || x === '.' || x === '..') || typeof d !== 'string' || !/^[a-f0-9]{64}$/.test(d)))
      throw new Error('Expected syncedSpecs path-to-SHA-256 mapping.');
    const actual = specDigests(join(repo, 'openspec/specs'));
    const detail = [...new Set([...Object.keys(expected), ...Object.keys(actual)])].sort().filter(p => expected[p] !== actual[p]).map(p => ({path: p, expected: expected[p] ?? null, actual: actual[p] ?? null}));
    return detail.length ? result('archive-divergence', detail.map(x => x.path), detail) : result('passed');
  } catch (e) { return result('setup-failed', [], e.message); }
}
// Regenerates the synchronized specs from the committed `openspec/` at `rev` into `outDir` (empty or absent, outside the repository).
export function rehearseFromRef(repo, change, rev, outDir, {env = process.env} = {}) {
  let temp;
  try {
    if (!NAME.test(change)) throw new Error('Expected an active change identity.');
    const source = checked(repo, ['rev-parse', '--verify', `${rev}^{commit}`]), repository = realpathSync(repo), output = resolve(outDir);
    let parent = output; const missing = [];
    for (;;) { try { parent = realpathSync(parent); break; } catch (e) { if (e.code !== 'ENOENT') throw e; const next = resolve(parent, '..'); if (next === parent) throw e; missing.unshift(relative(next, parent)); parent = next; } }
    const within = relative(repository, resolve(parent, ...missing));
    if (!within || (!isAbsolute(within) && within !== '..' && !within.startsWith('../'))) throw new Error('Spec export must be outside the repository.');
    try { const e = lstatSync(output); if (!e.isDirectory() || e.isSymbolicLink() || readdirSync(output).length) throw new Error('Spec export must be an empty directory or absent.'); } catch (e) { if (e.code !== 'ENOENT') throw e; }
    temp = mkdtempSync(join(tmpdir(), 'osgk-archive-from-ref-'));
    const packed = join(temp, 'source.tar');
    checked(repo, ['archive', `--output=${packed}`, source, 'openspec']);
    const un = spawnSync('tar', ['-xf', packed, '-C', temp]);
    if (un.error || un.status !== 0) throw new Error(un.error?.message || String(un.stderr));
    const ma = mixedArtifacts(join(temp, 'openspec/changes', change), change); if (ma) return ma;
    const av = archiveAndValidate(temp, change, env); if (av.fail) return av.fail;
    const specRoot = join(temp, 'openspec/specs'), syncedSpecs = specDigests(specRoot);
    mkdirSync(output, {recursive: true});
    if (existsSync(specRoot)) for (const p of files(specRoot)) { const f = join(output, 'openspec/specs', p); mkdirSync(dirname(f), {recursive: true}); cpSync(join(specRoot, p), f); }
    return {...result('passed'), syncedSpecs};
  } catch (e) { return result('setup-failed', [], e.message); }
  finally { if (temp) rmSync(temp, {recursive: true, force: true}); }
}
// recovery.spec-restoration: after a divergence, regenerate the specs from the pre-archive source and replace only each
// divergent accepted-spec path with its regenerated bytes (restore a missing one; remove an unexpected one only when the
// regenerated set lacks it). Both comparisons, with the regenerated set and with the saved result, must then pass; anything
// else is `restoration-failed`, a blocked stop. Writes only the divergent paths under openspec/specs/.
export function restoreSpecs(repo, {change, sourceRef, practice, env = process.env}) {
  const before = compareSynced(repo, practice);
  if (before.status === 'passed') return {status: 'nothing-to-restore', paths: [], restored: []};
  if (before.status !== 'archive-divergence') return {status: 'restoration-failed', paths: [], reason: `the saved result could not be compared: ${before.detail}`};
  const out = mkdtempSync(join(tmpdir(), 'osgk-spec-restoration-'));
  try {
    const dir = join(out, 'specs'), regen = rehearseFromRef(repo, change, sourceRef, dir, {env});
    if (regen.status !== 'passed') return {status: 'restoration-failed', paths: before.paths, divergence: before.detail, reason: `the specs could not be regenerated from ${sourceRef}: ${regen.status}`, regeneration: regen};
    const restored = [];
    for (const {path} of before.detail) {
      const from = join(dir, path), to = join(repo, path);
      if (existsSync(from)) { mkdirSync(dirname(to), {recursive: true}); writeFileSync(to, readFileSync(from)); restored.push({path, action: 'replaced'}); }
      else if (existsSync(to)) { rmSync(to); restored.push({path, action: 'removed'}); }
    }
    const regenerated = compareSynced(repo, {syncedSpecs: regen.syncedSpecs}), saved = compareSynced(repo, practice);
    const ok = regenerated.status === 'passed' && saved.status === 'passed';
    return {status: ok ? 'restored' : 'restoration-failed', paths: before.paths, divergence: before.detail, restored,
      comparisons: {regenerated: regenerated.status, saved: saved.status}, ...(ok ? {} : {reason: `after restoration the ${regenerated.status !== 'passed' ? 'regenerated' : 'saved'} comparison still differs: ${(regenerated.status !== 'passed' ? regenerated : saved).paths.join(', ')}`})};
  } finally { rmSync(out, {recursive: true, force: true}); }
}

// The practice archive. opts: {repo (the change's checkout, HEAD the change tip), name, defaultCommit, gate, save,
// normalizeSpecEof, preservedEvidence, env, readWait}. With `gate`, after every other check passes, integration-check runs
// on the default merged with the change (integratedTree; no commit any ref names) and its record is the result's
// integrationCheck. With `save`, the result goes to the practice store (a failing one clears it).
export async function rehearse({repo, name, defaultCommit, gate = false, save = false, background = false, normalizeSpecEof = false, preservedEvidence = [], env = process.env, readWait} = {}) {
  const out = await rehearseInner({repo, name, defaultCommit, gate, background, normalizeSpecEof, preservedEvidence, env, readWait});
  if (save && NAME.test(name ?? '')) {
    const keep = out.status === 'passed' && gate;
    out.saved = keep ? Store.save(repo, name, 'practice', {...out, ledger: `openspec/changes/${name}/ledger.md`}) : (Store.clear(repo, name, 'practice'), null);
  }
  return out;
}
async function rehearseInner({repo, name: change, defaultCommit, gate, background, normalizeSpecEof, preservedEvidence, env, readWait}) {
  let temp;
  try {
    if (!NAME.test(change ?? '')) throw new Error('Expected an active change identity.');
    if (preservedEvidence.length) return result('setup-failed', [], 'preserved-evidence-unsupported: captured-evidence files are not a K concept; the change keeps its proof in its ledger and evidence.md');
    const targetCommit = checked(repo, ['rev-parse', '--verify', `${defaultCommit}^{commit}`]), head = checked(repo, ['rev-parse', '--verify', 'HEAD^{commit}']);
    temp = mkdtempSync(join(tmpdir(), 'osgk-archive-rehearsal-'));
    const copy = join(temp, 'copy'), openspec = join(copy, 'openspec');
    mkdirSync(openspec, {recursive: true});
    for (const e of readdirSync(join(repo, 'openspec'))) if (e !== 'changes') cpSync(join(repo, 'openspec', e), join(openspec, e), {recursive: true});
    cpSync(join(repo, 'openspec/changes', change), join(openspec, 'changes', change), {recursive: true});
    const ma = mixedArtifacts(join(openspec, 'changes', change), change); if (ma) return ma;
    const av = archiveAndValidate(copy, change, env); if (av.fail) return av.fail;
    const detail = av.detail, syncedSpecs = specDigests(join(openspec, 'specs'));
    const genv = {...process.env, GIT_INDEX_FILE: join(temp, 'index')};
    checked(repo, ['read-tree', 'HEAD'], genv);
    const specRoot = join(openspec, 'specs'), paths = existsSync(specRoot) ? files(specRoot) : [], corrections = [];
    if (normalizeSpecEof) {
      for (const p of paths.filter(x => x.endsWith('.md'))) {
        const f = join(specRoot, p), original = readFileSync(f), text = original.toString('utf8');
        if (!Buffer.from(text).equals(original)) continue;
        const terminal = /((?:\r?\n){2,})$/.exec(text); if (!terminal) continue;
        const prefix = text.slice(0, terminal.index);
        if (/^(?: {4}|\t)|^ {0,3}(?:`{3,}|~{3,})/m.test(prefix) || /(?: {2,}|\\)$/.test(prefix)) continue;
        const nl = terminal[1].startsWith('\r\n') ? '\r\n' : '\n';
        if (terminal[1].replaceAll(nl, '') !== '') continue;
        const corrected = Buffer.from(prefix + nl);
        writeFileSync(f, corrected);
        corrections.push({path: `openspec/specs/${p}`, original: original.toString('base64'), corrected: corrected.toString('base64'), removedBytes: original.length - corrected.length});
      }
      const v = validateSpecs(copy, env); if (v) return v;
    }
    const remaining = new Set(paths.map(p => `openspec/specs/${p}`));
    for (const p of paths) {
      const full = `openspec/specs/${p}`, hash = checked(repo, ['hash-object', '-w', `--path=${full}`, join(specRoot, p)], genv);
      const tracked = checked(repo, ['ls-files', '--stage', '--', full], genv);
      checked(repo, ['update-index', '--add', '--cacheinfo', `${tracked ? tracked.split(' ')[0] : '100644'},${hash},${full}`], genv);
    }
    const trackedSpecs = checked(repo, ['ls-files', '-z', '--', 'openspec/specs'], genv).split('\0').filter(Boolean);
    const retiring = checked(repo, ['ls-files', '-z', '--', `openspec/changes/${change}/`], genv).split('\0').filter(Boolean);
    for (const p of [...trackedSpecs.filter(p => !remaining.has(p)), ...retiring]) checked(repo, ['update-index', '--force-remove', '--', p], genv);
    const archivePath = relative(copy, resolve(copy, detail.archive.path)).replaceAll('\\', '/').replace(/\/$/, '');
    if (!archivePath.startsWith('openspec/changes/archive/') || archivePath.split('/').some(x => !x || x === '.' || x === '..')) throw new Error('Unsafe archive destination.');
    const archiveRoot = join(copy, archivePath), archived = files(archiveRoot);
    if (!archived.length) throw new Error('Missing archive contents.');
    for (const p of archived) {
      const destination = `${archivePath}/${p}`;
      if (checked(repo, ['ls-files', '--stage', '--', destination], genv)) throw new Error(`Archive collision: ${destination}`);
      const source = `openspec/changes/${change}/${p}`, mode = /^(100644|100755) blob /.exec(checked(repo, ['ls-tree', 'HEAD', '--', source]))?.[1];
      if (!mode) throw new Error(`Unsupported or untracked archive source: ${source}`);
      const hash = checked(repo, ['hash-object', '-w', `--path=${destination}`, join(archiveRoot, p)], genv);
      checked(repo, ['update-index', '--add', '--cacheinfo', `${mode},${hash},${destination}`], genv);
    }
    const archivedTree = checked(repo, ['write-tree'], genv);
    const ident = {GIT_AUTHOR_NAME: 'osgk', GIT_AUTHOR_EMAIL: 'osgk@localhost', GIT_COMMITTER_NAME: 'osgk', GIT_COMMITTER_EMAIL: 'osgk@localhost'};
    const commit = checked(repo, ['commit-tree', archivedTree, '-p', 'HEAD', '-m', 'Temporary archive rehearsal'], {...genv, ...ident});
    const output = checkTree(repo, commit, targetCommit, genv, {change, archivePath});
    Object.assign(output, {syncedSpecs, archivePath, archivedTree, headCommit: head, defaultCommit: targetCommit});
    if (output.status === 'passed') {
      // Reapply the accepted delta to the default's own specs, independently of Git's textual merge.
      const combined = join(temp, 'combined'), packed = join(temp, 'target-specs.tar');
      mkdirSync(combined);
      checked(repo, ['archive', `--output=${packed}`, targetCommit, 'openspec/specs']);
      const un = spawnSync('tar', ['-xf', packed, '-C', combined]);
      if (un.error || un.status !== 0) throw new Error(un.error?.message || String(un.stderr));
      for (const e of readdirSync(join(repo, 'openspec'))) if (e !== 'changes' && e !== 'specs') cpSync(join(repo, 'openspec', e), join(combined, 'openspec', e), {recursive: true});
      cpSync(join(repo, 'openspec/changes', change), join(combined, 'openspec/changes', change), {recursive: true});
      const cmp = O.run(['archive', change, '--json', '--yes'], {cwd: combined, env});
      const failed = f => ({...f, specCombination: {status: f.status, phase: 'comparison-archive'}});
      let ca;
      try { ca = JSON.parse(cmp.stdout); } catch { return failed(result('archive-blocked', [], {stdout: cmp.stdout, stderr: cmp.stderr})); }
      if (!cmp.ok || !ca.archive?.path) return failed(result('archive-blocked', [], ca));
      if (ca.archive.warnings?.length) return failed(result('archive-warning', [], ca));
      const changeSpecs = join(repo, 'openspec/changes', change, 'specs');
      const touched = existsSync(changeSpecs) ? files(changeSpecs).map(p => `openspec/specs/${p}`) : [], comparisons = [];
      for (const p of touched) {
        const merged = gitRun(repo, ['show', `${output.whitespace.tree}:${p}`], genv);
        const expected = existsSync(join(combined, p)) ? readFileSync(join(combined, p), 'utf8') : undefined;
        if (merged.error || (merged.status !== 0 && expected !== undefined)) throw new Error(`Cannot read prospective spec: ${p}`);
        const digest = t => t === undefined ? null : sha(eligibleWhitespace(t, p));
        comparisons.push({path: p, merged: digest(merged.status === 0 ? merged.stdout : undefined), expected: digest(expected)});
      }
      output.specCombination = {status: 'passed', comparisons};
      const mism = comparisons.filter(x => x.merged !== x.expected);
      if (mism.length) Object.assign(output, {status: 'spec-combination-mismatch', paths: mism.map(x => x.path), detail: mism}), output.specCombination.status = 'spec-combination-mismatch';
    }
    // The gate: integration-check on the default merged with the change, on the real default commit, no commit any ref names.
    if (gate && output.status === 'passed') {
      const it = integratedTree(repo, {defaultCommit: targetCommit, tree: archivedTree, parent: commit});
      if (!it.ok) return {...output, status: 'merge-conflict', paths: it.conflicts, detail: it.detail};
      const r = background ? await runCheckBackground({repo, name: change, tree: it.tree, defaultCommit: targetCommit, env, readWait}) : await runCheck({repo, tree: it.tree, defaultCommit: targetCommit, env, readWait});
      if (r.status === 'running') return {...output, status: 'check-running', integrationCheck: {status: 'running', log: r.log, treeId: r.treeId, record: r}};
      output.integrationCheck = {...practiceCheck(repo, r, change), record: r};
      if (r.status !== 'pass' && r.status !== 'none-declared') Object.assign(output, {status: 'integration-check-failed', paths: [], detail: {integrationCheck: r}});
    }
    if (normalizeSpecEof) { output.corrections = corrections; output.originalWhitespace = corrections.map(x => ({path: x.path, original: x.original, removedBytes: x.removedBytes})); }
    return output;
  } catch (e) { return result('setup-failed', [], e.message); }
  finally { if (temp) rmSync(temp, {recursive: true, force: true}); }
}
export function renderRehearsal(r) {
  const lines = [`archive rehearsal: ${r.status}${r.paths?.length ? ` (${r.paths.join(', ')})` : ''}`];
  if (r.archivePath) lines.push(`archive path: ${r.archivePath}`);
  if (r.defaultCommit) lines.push(`default: ${r.defaultCommit}`);
  for (const c of r.specCombination?.comparisons ?? []) lines.push(`spec ${c.path}: ${c.merged === c.expected ? 'the merge matches the delta archived onto the default' : 'differs'}`);
  for (const f of r.whitespace?.findings ?? []) lines.push(`whitespace (${f.check}): ${f.path}:${f.line} ${f.message}${f.hint ? ` [${f.hint.kind}]` : ''}`);
  if (r.resolution) for (const x of r.resolution) lines.push(`conflict ${x.path}: ${x.class}`);
  if (r.integrationCheck) lines.push(`pre-integration check: ${r.integrationCheck.status} on tree ${r.integrationCheck.treeId}`);
  if (r.saved) lines.push(`practice result saved: ${r.saved}`); else if (r.saved === null) lines.push('practice result: not saved (only a passing gated result is kept)');
  if (r.status !== 'passed' && r.detail) lines.push(`detail: ${typeof r.detail === 'string' ? r.detail.trim().split('\n').slice(0, 20).join('\n') : JSON.stringify(r.detail).slice(0, 2000)}`);
  return lines.join('\n');
}
