// Project-declared pre-integration check: reads `.osgk/integration-check.yaml`,
// runs its single command, and reports one result record.
//
// Rules (see the project-integration-check specification and
// `.openspec-kit/docs/pre-integration-check.md`):
// - The declaration is read from the checked tree: the index without `--ref`,
//   the named commit with it. A strict key set makes a typo fail loudly.
// - The command runs directly, without a shell, with the invoking environment.
// - In place, the checkout must have no unstaged or untracked, non-ignored
//   change; the reported tree id is the index tree (`git write-tree`).
// - With `--ref`, the command runs in a temporary detached worktree outside the
//   repository, and the worktree is removed in a `finally`. When the caller also
//   supplies a temporary object store, the command runs in a private temporary
//   repository instead, with no object-store variables in its environment.
// - Only exit 0 within the timeout is `pass`. Everything else is not. Host-lock
//   waits that the command reports through `OSGK_LOCK_WAIT_FILE` extend the
//   timeout; running past it is `timed-out`.

import {createHash, randomUUID} from 'node:crypto';
import {spawn, spawnSync} from 'node:child_process';
import {mkdtempSync, readFileSync, rmSync} from 'node:fs';
import {mkdir, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {delimiter, join} from 'node:path';
import {parseReadableYaml} from './agent-action-runtime/yaml.mjs';
import {splitLines} from './line-endings.mjs';

export const DECLARATION_PATH = '.osgk/integration-check.yaml';
export const DEFAULT_TIMEOUT_SECONDS = 300;
export const MAXIMUM_TIMEOUT_SECONDS = 600;
export const OUTPUT_TAIL_LINES = 40;
export const OUTPUT_TAIL_CHARACTERS = 4000;
const CEILING_REASON = `timeout-above-ceiling: ${MAXIMUM_TIMEOUT_SECONDS} s maximum; lower timeout and report host-lock waits through OSGK_LOCK_WAIT_FILE (see .openspec-kit/docs/pre-integration-check.md#upgrade-notes)`;
const DECLARATION_KEYS = ['version', 'command', 'timeout', 'reuse-practice-pass'];
const statusExitCodes = Object.freeze({pass: 0, reused: 0, 'none-declared': 0, fail: 1, 'timed-out': 1, 'invalid-declaration': 1});

export function exitCodeForStatus(status) {
  return statusExitCodes[status] ?? 1;
}

function git(root, args, options = {}) {
  return spawnSync('git', args, {cwd: root, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, ...options});
}

function gitOrThrow(root, args, options) {
  const result = git(root, args, options);
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`git-failed:${args[0]}:${(result.stderr ?? '').trim()}`);
  return result.stdout;
}

// The shared YAML reader parses flow sequences only when they are JSON. The
// declaration's `command: [node, scripts/check.mjs]` shape uses bare items, so
// rewrite flow-list lines into block-list lines before handing them over; the
// reader then owns scalar handling, quoting and comments.
function splitFlowItems(body) {
  const items = [];
  let start = 0;
  let single = false;
  let double = false;
  for (let index = 0; index < body.length; index += 1) {
    const character = body[index];
    const previous = body[index - 1];
    if (character === '"' && !single && previous !== '\\') double = !double;
    else if (character === "'" && !double) single = !single;
    else if (!single && !double && character === ',') {
      items.push(body.slice(start, index).trim());
      start = index + 1;
    }
  }
  if (single || double) return null;
  const tail = body.slice(start).trim();
  items.push(tail);
  return items.some((item) => item === '') ? null : items;
}

function normalizeFlowLists(text) {
  return splitLines(text).map((line) => {
    const match = /^(\s*[A-Za-z0-9_-]+:\s*)\[(.*)\]\s*$/u.exec(line);
    if (!match) return line;
    const items = splitFlowItems(match[2]);
    if (items === null) return line;
    const indent = /^\s*/u.exec(line)[0];
    return [`${indent}${match[1].trimEnd()}`, ...items.map((item) => `${indent}  - ${item}`)].join('\n');
  }).join('\n');
}

// Returns `{ok: true, declaration}` or `{ok: false, reason}`. Every malformed
// shape is refused here rather than treated as "nothing declared".
export function parseDeclaration(text) {
  let root;
  try {
    root = parseReadableYaml(normalizeFlowLists(text));
  } catch (error) {
    return {ok: false, reason: `unparseable-yaml:${error.message}`};
  }
  if (!root || typeof root !== 'object' || Array.isArray(root)) return {ok: false, reason: 'not-a-mapping'};
  for (const key of Object.keys(root)) {
    if (!DECLARATION_KEYS.includes(key)) return {ok: false, reason: `unknown-key:${key}`};
  }
  if (root.version !== 1) return {ok: false, reason: 'bad-version'};
  if (!Array.isArray(root.command) || root.command.length === 0) return {ok: false, reason: 'empty-command'};
  if (!root.command.every((item) => typeof item === 'string')) return {ok: false, reason: 'non-string-command'};
  const timeoutSeconds = root.timeout === undefined ? DEFAULT_TIMEOUT_SECONDS : root.timeout;
  if (typeof timeoutSeconds !== 'number' || !Number.isInteger(timeoutSeconds) || timeoutSeconds < 1) {
    return {ok: false, reason: 'bad-timeout'};
  }
  if (timeoutSeconds > MAXIMUM_TIMEOUT_SECONDS) return {ok: false, reason: CEILING_REASON};
  if (root['reuse-practice-pass'] !== undefined && typeof root['reuse-practice-pass'] !== 'boolean') return {ok: false, reason: 'bad-reuse-practice-pass'};
  const reusePracticePass = root['reuse-practice-pass'] === undefined ? true : root['reuse-practice-pass'];
  return {ok: true, declaration: {version: 1, command: [...root.command], timeoutSeconds, reusePracticePass}};
}

export function cleanOutputTail(text) {
  const withoutControls = text.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/gu, '');
  const lines = withoutControls.split('\n');
  const tail = lines.slice(-OUTPUT_TAIL_LINES).join('\n');
  return tail.slice(-OUTPUT_TAIL_CHARACTERS);
}

export function digestDeclaration(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

function recordResult(fields) {
  return {
    status: fields.status,
    treeId: fields.treeId ?? null,
    declarationDigest: fields.declarationDigest ?? null,
    command: fields.command ?? [],
    exitCode: fields.exitCode ?? null,
    durationMs: fields.durationMs ?? null,
    outputTail: fields.outputTail ?? '',
    reason: fields.reason ?? null,
    ...(fields.lockWaitSeconds === undefined ? {} : {lockWaitSeconds: fields.lockWaitSeconds}),
    ...(fields.ref ? {ref: fields.ref} : {}),
    ...(fields.declarationFrom ? {declarationFrom: fields.declarationFrom} : {}),
    ...(fields.reusedFrom ? {reusedFrom: fields.reusedFrom} : {}),
    ...(fields.reuse ? {reuse: fields.reuse} : {}),
  };
}

function readDeclarationBytes(root, revision, options = {}) {
  const spec = revision === undefined ? `:${DECLARATION_PATH}` : `${revision}:${DECLARATION_PATH}`;
  const result = git(root, ['cat-file', 'blob', spec], {encoding: 'buffer', maxBuffer: 8 * 1024 * 1024, ...options});
  if (result.error) throw result.error;
  if (result.status !== 0) {
    // This call captures raw bytes, so stderr arrives as a Buffer. git says
    // "does not exist" when the path is absent everywhere and "exists on disk,
    // but not in <rev>" when only the named commit lacks it; both mean that
    // commit declares nothing. Any other git failure is not a declaration.
    const stderr = Buffer.isBuffer(result.stderr) ? result.stderr.toString('utf8') : (result.stderr ?? '');
    if (/does not exist|exists on disk, but not in/u.test(stderr)) return null;
    throw new Error(`git-failed:cat-file:${stderr.trim()}`);
  }
  return result.stdout;
}

function isCleanInPlace(root) {
  const unstaged = git(root, ['diff', '--quiet', '--no-ext-diff']);
  if (unstaged.error) throw unstaged.error;
  if (unstaged.status !== 0) return false;
  const untracked = git(root, ['ls-files', '--others', '--exclude-standard', '-z']);
  if (untracked.error) throw untracked.error;
  if (untracked.status !== 0) throw new Error('git-failed:ls-files');
  return untracked.stdout.length === 0;
}

function killTree(pid, child) {
  if (!pid) return;
  if (process.platform === 'win32') {
    spawnSync('taskkill', ['/pid', String(pid), '/T', '/F'], {stdio: 'ignore'});
    return;
  }
  try { process.kill(-pid, 'SIGKILL'); } catch { try { child.kill('SIGKILL'); } catch { /* already gone */ } }
}

// The wait file holds the command's completed host-lock wait seconds, then
// optionally `waiting-since <epoch-ms>` while a wait is in progress. Anything
// unreadable or malformed counts as no wait.
export function readLockWaitSeconds(file, now = Date.now()) {
  let text;
  try { text = readFileSync(file, 'utf8'); } catch { return 0; }
  const match = /^\s*(\d+(?:\.\d+)?)(?:\s+waiting-since\s+(\d+))?\s*$/u.exec(text);
  if (!match) return 0;
  const completed = Number(match[1]);
  const since = match[2] === undefined ? null : Number(match[2]);
  return completed + (since === null ? 0 : Math.max(0, (now - since) / 1000));
}

async function executeDeclaration({command, cwd, env, timeoutSeconds, readWait = readLockWaitSeconds}) {
  const started = Date.now();
  const waitDirectory = mkdtempSync(join(tmpdir(), 'osgk-lock-wait-'));
  const waitFile = join(waitDirectory, 'lock-wait');
  try {
    return await new Promise((resolve) => {
      const child = spawn(command[0], command.slice(1), {
        cwd,
        env: {...env, OSGK_LOCK_WAIT_FILE: waitFile},
        detached: process.platform !== 'win32',
        stdio: ['ignore', 'pipe', 'pipe'],
      });
      const chunks = [];
      const append = (chunk) => {
        chunks.push(chunk);
        if (chunks.length > 200) chunks.splice(0, chunks.length - 200);
      };
      let settled = false;
      let timedOut = false;
      let timer;
      // When the timer fires, extend the deadline by the waits reported so far.
      // The delay stays within one second and the `setTimeout` maximum, so the
      // file is read at most once a second and the delay never overflows.
      const arm = (delayMs) => {
        timer = setTimeout(() => {
          const remaining = started + timeoutSeconds * 1000 + readWait(waitFile) * 1000 - Date.now();
          if (remaining > 0) {
            arm(Math.min(Math.max(remaining, 1000), 2_147_483_647));
            return;
          }
          timedOut = true;
          killTree(child.pid, child);
        }, delayMs);
      };
      arm(timeoutSeconds * 1000);
      const finish = (fields) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve({
          ...fields,
          timedOut,
          lockWaitSeconds: readWait(waitFile),
          output: Buffer.concat(chunks).toString('utf8'),
          durationMs: Date.now() - started,
        });
      };
      child.stdout?.on('data', append);
      child.stderr?.on('data', append);
      child.on('error', (error) => finish({startError: error}));
      // `close` waits for the pipes, so timed-out output is still captured.
      child.on('close', (code, signal) => finish({exitCode: code, signal}));
    });
  } finally {
    rmSync(waitDirectory, {recursive: true, force: true});
  }
}

async function prepareWorktree(root, options = {}) {
  const directory = join(tmpdir(), `osgk-integration-check-${randomUUID()}`);
  return {directory, remove: async () => {
    git(root, ['worktree', 'remove', '--force', directory], options);
    await rm(directory, {recursive: true, force: true});
    git(root, ['worktree', 'prune'], options);
  }};
}

// Private repository for a tree that exists only in a temporary object store.
// The objects are reached through the repository's own `objects/info/alternates`
// (the temporary store, then the real object directory), so the declared
// command's environment needs no object-store variables. Refs are mirrored
// through Git, so any ref backend works. Only `remote.*`, `url.*` and
// `lfs.storage` are carried over, and the empty template installs no hooks.
// Real-repository reads use `store.options`; every call on the private repository
// uses the plain caller environment. Nothing is written to the real repository.
async function preparePrivateRepository({root, store, ref, treeId, env}) {
  const directory = join(tmpdir(), `osgk-integration-check-${randomUUID()}`);
  const result = {directory, remove: () => rm(directory, {recursive: true, force: true})};
  try {
    const real = (args) => gitOrThrow(root, args, store.options);
    const privately = (args, extra = {}) => gitOrThrow(directory, args, {env, ...extra});
    const format = real(['rev-parse', '--show-object-format']).trim();
    const commonDirectory = real(['rev-parse', '--path-format=absolute', '--git-common-dir']).trim();
    gitOrThrow(tmpdir(), ['init', '-q', '--template=', `--object-format=${format}`, directory], {env});
    const objects = [store.entries.GIT_OBJECT_DIRECTORY, ...(store.entries.GIT_ALTERNATE_OBJECT_DIRECTORIES ?? '').split(delimiter), join(commonDirectory, 'objects')]
      .filter((path, index, all) => path && all.indexOf(path) === index);
    await mkdir(join(directory, '.git', 'objects', 'info'), {recursive: true});
    await writeFile(join(directory, '.git', 'objects', 'info', 'alternates'), `${objects.join('\n')}\n`);

    const refs = real(['for-each-ref', '--format=%(objectname) %(refname) %(symref)']).split('\n').filter(Boolean)
      .map((line) => line.split(' '));
    const plain = refs.filter(([, , target]) => !target);
    if (plain.length > 0) privately(['update-ref', '--stdin'], {input: plain.map(([oid, name]) => `create ${name} ${oid}\n`).join('')});
    for (const [, name, target] of refs.filter(([, , target]) => target)) privately(['symbolic-ref', name, target]);

    // Local settings only: global and system values still apply to the private
    // repository, so copying them would add them twice. Exit status 1 means no match.
    const local = (args) => {
      const found = git(root, ['config', '--local', ...args], store.options);
      if (found.error || (found.status !== 0 && found.status !== 1)) throw found.error ?? new Error(`git-config-failed:${found.status}`);
      return found.status === 0 ? found.stdout ?? '' : '';
    };
    for (const entry of local(['-z', '--get-regexp', '^(remote|url)\\.']).split('\0').filter(Boolean)) {
      const newline = entry.indexOf('\n');
      privately(['config', '--add', newline < 0 ? entry : entry.slice(0, newline), newline < 0 ? '' : entry.slice(newline + 1)]);
    }
    const localLfs = local(['--get', 'lfs.storage']).replace(/\n$/u, '');
    privately(['config', 'lfs.storage', localLfs || join(commonDirectory, 'lfs')]);

    privately(['update-ref', '--no-deref', 'HEAD', ref]);
    privately(['read-tree', '--reset', '-u', treeId]);
    return result;
  } catch (error) {
    await result.remove();
    throw error;
  }
}

// A temporary object store may supply only object-directory variables. An index
// file would let a caller silently redirect the checked tree's own index.
const STORE_ENV_KEYS = ['GIT_OBJECT_DIRECTORY', 'GIT_ALTERNATE_OBJECT_DIRECTORIES'];

function storeOptions(storeEnv) {
  if (storeEnv === undefined || storeEnv === null) return {};
  if (typeof storeEnv !== 'object' || Array.isArray(storeEnv)) throw new Error('store-env-not-a-mapping');
  const entries = Object.entries(storeEnv).filter(([, value]) => value !== undefined);
  for (const [key] of entries) {
    if (!STORE_ENV_KEYS.includes(key)) throw new Error(`store-env-unsupported:${key}`);
  }
  const filtered = Object.fromEntries(entries);
  // Git calls on the real repository need the full environment plus the store
  // entries. The declared command does not receive them: it runs in a private
  // repository that reaches the store through its own alternates.
  return {entries: filtered, options: {env: {...process.env, ...filtered}}};
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&');
}

function readPractice(practice) {
  let value = practice;
  if (typeof practice === 'string') {
    try { value = JSON.parse(readFileSync(practice, 'utf8')); } catch { return null; }
  }
  const check = value?.integrationCheck;
  const isText = (item) => typeof item === 'string' && item.length > 0;
  if (!check || typeof check !== 'object' || !isText(check.status) || !isText(check.treeId) || !isText(check.targetCommit)
    || !isText(check.change) || !Array.isArray(check.runs) || !Array.isArray(check.checkedTree)) return null;
  if (!check.checkedTree.every((row) => row && isText(row.path) && isText(row.mode) && isText(row.blob))) return null;
  return check;
}

// True when the listing rebuilds the tree id. No blob objects are needed.
function listingRebuildsTree(root, listing, treeId, options) {
  const directory = mkdtempSync(join(tmpdir(), 'osgk-reuse-index-'));
  try {
    const env = {...(options.env ?? process.env), GIT_INDEX_FILE: join(directory, 'index')};
    const input = listing.map((row) => `${row.mode} ${row.blob}\t${row.path}\0`).join('');
    const loaded = git(root, ['update-index', '-z', '--index-info'], {...options, env, input});
    if (loaded.error || loaded.status !== 0) return false;
    const written = git(root, ['write-tree', '--missing-ok'], {...options, env});
    return !written.error && written.status === 0 && written.stdout.trim() === treeId;
  } finally {
    rmSync(directory, {recursive: true, force: true});
  }
}

function listTree(root, commit, options) {
  const result = git(root, ['ls-tree', '-r', '-z', '--full-tree', commit], options);
  if (result.error || result.status !== 0) return null;
  const rows = new Map();
  for (const entry of result.stdout.split('\0').filter(Boolean)) {
    const tab = entry.indexOf('\t');
    const [mode, , blob] = entry.slice(0, tab).split(' ');
    rows.set(entry.slice(tab + 1), {mode, blob});
  }
  return rows;
}

/**
 * Decide whether a passing practice-archive result may stand for `ref`.
 * Returns `{reuse: true, reusedFrom, reason}` or `{reuse: false, reason}`; the
 * first failed condition is the reason.
 */
export function decideReuse({root, ref, practice, options = {}}) {
  const check = readPractice(practice);
  if (check === null) return {reuse: false, reason: 'practice-unreadable'};
  if (!listingRebuildsTree(root, check.checkedTree, check.treeId, options)) return {reuse: false, reason: 'practice-unverified'};
  if (check.status !== 'pass') return {reuse: false, reason: 'practice-not-passed'};
  const revision = (spec) => {
    const result = git(root, ['rev-parse', '--verify', '--quiet', spec], options);
    return !result.error && result.status === 0 ? result.stdout.trim() : null;
  };
  if (revision(`${ref}^1`) !== check.targetCommit) return {reuse: false, reason: 'target-changed'};
  const declarations = [`${ref}^1`, `${ref}^2`].map((parent) => {
    const resolved = revision(parent);
    return resolved === null ? null : readDeclarationBytes(root, resolved, options);
  }).filter((bytes) => bytes !== null);
  const current = new Set(declarations.map(digestDeclaration));
  const practiced = new Set(check.runs.map((run) => run?.declarationDigest).filter((digest) => typeof digest === 'string'));
  if (current.size !== practiced.size || [...current].some((digest) => !practiced.has(digest))) return {reuse: false, reason: 'declaration-changed'};
  for (const bytes of declarations) {
    const parsed = parseDeclaration(bytes.toString('utf8'));
    if (parsed.ok && parsed.declaration.reusePracticePass === false) return {reuse: false, reason: 'opted-out'};
  }
  const checked = new Map(check.checkedTree.map((row) => [row.path, {mode: row.mode, blob: row.blob}]));
  const actual = listTree(root, ref, options);
  if (actual === null) return {reuse: false, reason: 'tree-differs:unreadable'};
  const evidencePath = new RegExp(`^openspec/changes/archive/\\d{4}-\\d{2}-\\d{2}-${escapeRegExp(check.change)}/(evidence\\.md|evidence/.+)$`, 'u');
  const differing = [...new Set([...checked.keys(), ...actual.keys()])].sort().filter((path) => {
    const a = checked.get(path);
    const b = actual.get(path);
    return !a || !b || a.mode !== b.mode || a.blob !== b.blob;
  });
  const outside = differing.find((path) => !evidencePath.test(path));
  if (outside !== undefined) return {reuse: false, reason: `tree-differs:${outside}`};
  return {reuse: true, reusedFrom: check.treeId, reason: differing.length === 0 ? 'identical-tree' : 'only-evidence-differs'};
}

/**
 * Run the project's declared pre-integration check.
 *
 * `root` is the repository checkout. `ref` names a commit to check in an
 * isolated worktree; `declarationFrom` reads the declaration from another
 * commit and runs it in the `ref` tree. `tree` optionally names a merged tree
 * to place on top of `ref`: `HEAD` stays `ref` while the index and files hold
 * `tree`, so a check that clones the checked tree still resolves `HEAD`. `tree`
 * requires `ref`. The command runs in the checked tree.
 * `storeEnv` names a temporary object store (object-directory variables only)
 * holding objects that exist nowhere else. The ref resolution and declaration
 * read use it, and the checked tree is a private temporary repository (see
 * `preparePrivateRepository`) that reaches the store through its own
 * alternates. The declared command gets the caller's `env` with no store
 * entries, and nothing is written to the real repository. The caller owns the
 * store and its removal. `practice` (a saved practice-archive JSON path or its parsed value;
 * requires `ref`, not `tree`) lets a matching practice pass stand for the
 * checked tree: see `decideReuse`.
 */
export async function runCheck({root, ref, declarationFrom, tree, practice, env = process.env, storeEnv, readWait} = {}) {
  if (tree !== undefined && ref === undefined) throw new Error('tree-requires-ref');
  if (practice !== undefined && (ref === undefined || tree !== undefined)) throw new Error('practice-requires-ref');
  const fields = {ref: ref ?? null, declarationFrom: declarationFrom ?? null};
  const store = storeOptions(storeEnv);
  let worktree;
  try {
    if (ref !== undefined) {
      const resolvedRef = gitOrThrow(root, ['rev-parse', '--verify', `${ref}^{commit}`], store.options).trim();
      const resolvedDeclaration = declarationFrom === undefined ? resolvedRef : gitOrThrow(root, ['rev-parse', '--verify', `${declarationFrom}^{commit}`], store.options).trim();
      const treeId = tree === undefined
        ? gitOrThrow(root, ['rev-parse', '--verify', `${resolvedRef}^{tree}`], store.options).trim()
        : gitOrThrow(root, ['rev-parse', '--verify', `${tree}^{tree}`], store.options).trim();
      fields.ref = resolvedRef;
      fields.declarationFrom = declarationFrom === undefined ? null : resolvedDeclaration;
      const bytes = readDeclarationBytes(root, resolvedDeclaration, store.options);
      if (bytes === null) return recordResult({...fields, status: 'none-declared', treeId});
      const parsed = parseDeclaration(bytes.toString('utf8'));
      if (!parsed.ok) {
        return recordResult({...fields, status: 'invalid-declaration', treeId, declarationDigest: digestDeclaration(bytes), reason: parsed.reason});
      }
      if (practice !== undefined) {
        const decision = decideReuse({root, ref: resolvedRef, practice, options: store.options ?? {}});
        if (decision.reuse) {
          return recordResult({...fields, status: 'reused', treeId, declarationDigest: digestDeclaration(bytes), command: parsed.declaration.command,
            reusedFrom: decision.reusedFrom, reason: decision.reason});
        }
        fields.reuse = {applied: false, reason: decision.reason};
      }
      if (store.entries) {
        worktree = await preparePrivateRepository({root, store, ref: resolvedRef, treeId, env});
      } else {
        worktree = await prepareWorktree(root, store.options);
        gitOrThrow(root, ['worktree', 'add', '--detach', worktree.directory, resolvedRef], store.options);
        // Place the merged tree on top of `ref` without moving `HEAD`: the index
        // and working files hold `tree`, so `git write-tree` reproduces it and a
        // `--local` clone of the worktree materializes the real `HEAD`.
        if (tree !== undefined) gitOrThrow(worktree.directory, ['read-tree', '--reset', '-u', treeId], store.options);
      }
      const outcome = await executeDeclaration({command: parsed.declaration.command, cwd: worktree.directory, env, timeoutSeconds: parsed.declaration.timeoutSeconds, readWait});
      return finishRecord({fields, treeId, bytes, declaration: parsed.declaration, outcome});
    }

    if (!isCleanInPlace(root)) {
      return recordResult({...fields, status: 'fail', reason: 'dirty-checkout'});
    }
    const treeId = gitOrThrow(root, ['write-tree']).trim();
    const bytes = readDeclarationBytes(root);
    if (bytes === null) return recordResult({...fields, status: 'none-declared', treeId});
    const parsed = parseDeclaration(bytes.toString('utf8'));
    if (!parsed.ok) {
      return recordResult({...fields, status: 'invalid-declaration', treeId, declarationDigest: digestDeclaration(bytes), reason: parsed.reason});
    }
    const outcome = await executeDeclaration({command: parsed.declaration.command, cwd: root, env, timeoutSeconds: parsed.declaration.timeoutSeconds, readWait});
    return finishRecord({fields, treeId, bytes, declaration: parsed.declaration, outcome});
  } finally {
    await worktree?.remove();
  }
}

function finishRecord({fields, treeId, bytes, declaration, outcome}) {
  const outputTail = cleanOutputTail(outcome.output ?? '');
  const lockWaitSeconds = Math.round(outcome.lockWaitSeconds ?? 0);
  const base = {...fields, treeId, declarationDigest: digestDeclaration(bytes), command: declaration.command,
    durationMs: outcome.durationMs, outputTail, lockWaitSeconds};
  if (outcome.startError) {
    return recordResult({...base, status: 'fail', reason: `start-failure:${outcome.startError.code ?? outcome.startError.message}`});
  }
  if (outcome.timedOut) {
    const waited = lockWaitSeconds > 0 ? ` (+${lockWaitSeconds} s lock wait)` : '';
    return recordResult({...base, status: 'timed-out', reason: `timeout:${declaration.timeoutSeconds}s${waited}`});
  }
  if (outcome.signal && outcome.exitCode === null) {
    return recordResult({...base, status: 'fail', reason: `terminated:${outcome.signal}`});
  }
  if (outcome.exitCode === 0) {
    return recordResult({...base, status: 'pass', exitCode: 0});
  }
  return recordResult({...base, status: 'fail', exitCode: outcome.exitCode,
    reason: outcome.exitCode === null ? 'terminated' : `exit-code:${outcome.exitCode}`});
}

/**
 * The Review match rule: a recorded tree matches a checkpoint tree when they are
 * equal or differ only in the named change's own `evidence.md`.
 */
export function matchesCheckpoint(recordedTree, checkpoint, options = {}) {
  if (typeof options.change !== 'string' || options.change.length === 0) {
    throw new Error('matchesCheckpoint requires the change name');
  }
  if (recordedTree === checkpoint) return true;
  const root = options.root ?? process.cwd();
  const result = git(root, ['diff', '--name-only', '--no-ext-diff', recordedTree, checkpoint]);
  if (result.error) throw result.error;
  if (result.status !== 0) return false;
  const paths = result.stdout.split('\n').filter(Boolean);
  if (paths.length === 0) return true;
  const evidencePath = `openspec/changes/${options.change}/evidence.md`;
  return paths.every((path) => path === evidencePath);
}
