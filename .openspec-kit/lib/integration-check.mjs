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
//   repository, and the worktree is removed in a `finally`.
// - Only exit 0 within the timeout is `pass`. Everything else is not.

import {createHash, randomUUID} from 'node:crypto';
import {spawn, spawnSync} from 'node:child_process';
import {rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {parseReadableYaml} from './agent-action-runtime/yaml.mjs';
import {splitLines} from './line-endings.mjs';

export const DECLARATION_PATH = '.osgk/integration-check.yaml';
export const DEFAULT_TIMEOUT_SECONDS = 900;
export const MAXIMUM_TIMEOUT_SECONDS = 3600;
export const OUTPUT_TAIL_LINES = 40;
export const OUTPUT_TAIL_CHARACTERS = 4000;
const DECLARATION_KEYS = ['version', 'command', 'timeout'];
const statusExitCodes = Object.freeze({pass: 0, 'none-declared': 0, fail: 1, 'invalid-declaration': 1});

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
  if (typeof timeoutSeconds !== 'number' || !Number.isInteger(timeoutSeconds) || timeoutSeconds < 1 || timeoutSeconds > MAXIMUM_TIMEOUT_SECONDS) {
    return {ok: false, reason: 'bad-timeout'};
  }
  return {ok: true, declaration: {version: 1, command: [...root.command], timeoutSeconds}};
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
    ...(fields.ref ? {ref: fields.ref} : {}),
    ...(fields.declarationFrom ? {declarationFrom: fields.declarationFrom} : {}),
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

async function executeDeclaration({command, cwd, env, timeoutSeconds}) {
  const started = Date.now();
  return new Promise((resolve) => {
    const child = spawn(command[0], command.slice(1), {
      cwd,
      env,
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
    const timer = setTimeout(() => {
      timedOut = true;
      killTree(child.pid, child);
    }, timeoutSeconds * 1000);
    const finish = (fields) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({
        ...fields,
        timedOut,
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
}

async function prepareWorktree(root, options = {}) {
  const directory = join(tmpdir(), `osgk-integration-check-${randomUUID()}`);
  return {directory, remove: async () => {
    git(root, ['worktree', 'remove', '--force', directory], options);
    await rm(directory, {recursive: true, force: true});
    git(root, ['worktree', 'prune'], options);
  }};
}

// A temporary object store may supply only object-directory variables. An index
// file would let a caller silently redirect the checked worktree's own index.
const STORE_ENV_KEYS = ['GIT_OBJECT_DIRECTORY', 'GIT_ALTERNATE_OBJECT_DIRECTORIES'];

function storeOptions(storeEnv) {
  if (storeEnv === undefined || storeEnv === null) return {};
  if (typeof storeEnv !== 'object' || Array.isArray(storeEnv)) throw new Error('store-env-not-a-mapping');
  const entries = Object.entries(storeEnv).filter(([, value]) => value !== undefined);
  for (const [key] of entries) {
    if (!STORE_ENV_KEYS.includes(key)) throw new Error(`store-env-unsupported:${key}`);
  }
  return {env: {...process.env, ...Object.fromEntries(entries)}};
}

/**
 * Run the project's declared pre-integration check.
 *
 * `root` is the repository checkout. `ref` names a commit to check in an
 * isolated worktree; `declarationFrom` reads the declaration from another
 * commit and runs it in the `ref` tree. The command runs in the checked tree.
 * `storeEnv` names a temporary object store (object-directory variables only)
 * holding a commit that exists nowhere else; the worktree creation, the
 * declaration read and the command all run through it, and the checked
 * worktree keeps its own index. The caller owns that store and its removal.
 */
export async function runCheck({root, ref, declarationFrom, env = process.env, storeEnv} = {}) {
  const fields = {ref: ref ?? null, declarationFrom: declarationFrom ?? null};
  const store = storeOptions(storeEnv);
  const commandEnv = store.env ? {...env, ...store.env} : env;
  let worktree;
  try {
    if (ref !== undefined) {
      const resolvedRef = gitOrThrow(root, ['rev-parse', '--verify', `${ref}^{commit}`], store).trim();
      const resolvedDeclaration = declarationFrom === undefined ? resolvedRef : gitOrThrow(root, ['rev-parse', '--verify', `${declarationFrom}^{commit}`], store).trim();
      const treeId = gitOrThrow(root, ['rev-parse', '--verify', `${resolvedRef}^{tree}`], store).trim();
      fields.ref = resolvedRef;
      fields.declarationFrom = declarationFrom === undefined ? null : resolvedDeclaration;
      const bytes = readDeclarationBytes(root, resolvedDeclaration, store);
      if (bytes === null) return recordResult({...fields, status: 'none-declared', treeId});
      const parsed = parseDeclaration(bytes.toString('utf8'));
      if (!parsed.ok) {
        return recordResult({...fields, status: 'invalid-declaration', treeId, declarationDigest: digestDeclaration(bytes), reason: parsed.reason});
      }
      worktree = await prepareWorktree(root, store);
      gitOrThrow(root, ['worktree', 'add', '--detach', worktree.directory, resolvedRef], store);
      const outcome = await executeDeclaration({command: parsed.declaration.command, cwd: worktree.directory, env: commandEnv, timeoutSeconds: parsed.declaration.timeoutSeconds});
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
    const outcome = await executeDeclaration({command: parsed.declaration.command, cwd: root, env, timeoutSeconds: parsed.declaration.timeoutSeconds});
    return finishRecord({fields, treeId, bytes, declaration: parsed.declaration, outcome});
  } finally {
    await worktree?.remove();
  }
}

function finishRecord({fields, treeId, bytes, declaration, outcome}) {
  const outputTail = cleanOutputTail(outcome.output ?? '');
  if (outcome.startError) {
    return recordResult({...fields, status: 'fail', treeId, declarationDigest: digestDeclaration(bytes), command: declaration.command,
      durationMs: outcome.durationMs, outputTail, reason: `start-failure:${outcome.startError.code ?? outcome.startError.message}`});
  }
  if (outcome.timedOut) {
    return recordResult({...fields, status: 'fail', treeId, declarationDigest: digestDeclaration(bytes), command: declaration.command,
      durationMs: outcome.durationMs, outputTail, reason: `timeout:${declaration.timeoutSeconds}s`});
  }
  if (outcome.signal && outcome.exitCode === null) {
    return recordResult({...fields, status: 'fail', treeId, declarationDigest: digestDeclaration(bytes), command: declaration.command,
      durationMs: outcome.durationMs, outputTail, reason: `terminated:${outcome.signal}`});
  }
  if (outcome.exitCode === 0) {
    return recordResult({...fields, status: 'pass', treeId, declarationDigest: digestDeclaration(bytes), command: declaration.command,
      exitCode: 0, durationMs: outcome.durationMs, outputTail});
  }
  return recordResult({...fields, status: 'fail', treeId, declarationDigest: digestDeclaration(bytes), command: declaration.command,
    exitCode: outcome.exitCode, durationMs: outcome.durationMs, outputTail,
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

/**
 * The binding rule: a recorded pre-archive pass stands for the prospective
 * integrated tree only when the default tip and the declaration digests are
 * unchanged and the two trees differ at most in the archived change's own
 * `evidence.md`. Everything else fails closed, so the caller reruns the check.
 *
 * `recorded` is the saved `integrationCheck` record, `declarations` the current
 * `[{declarationFrom, declarationDigest}]` pairs, and `archivePath` the exact
 * `openspec/changes/archive/<name>` destination.
 */
export function passStillBinds({repo, recorded, integratedTree, targetCommit, declarations, archivePath} = {}) {
  const decision = (binds, reason, differingPaths = []) => ({binds, reason, differingPaths});
  if (!recorded || typeof recorded !== 'object' || Array.isArray(recorded)) return decision(false, 'no-recorded-result');
  if (recorded.status !== 'pass') return decision(false, `recorded-not-a-pass:${recorded.status ?? 'unknown'}`);
  if (typeof recorded.treeId !== 'string' || recorded.treeId.length === 0) return decision(false, 'recorded-tree-missing');
  if (typeof integratedTree !== 'string' || integratedTree.length === 0) return decision(false, 'integrated-tree-missing');
  if (typeof targetCommit !== 'string' || targetCommit.length === 0) return decision(false, 'target-commit-missing');
  if (recorded.targetCommit !== targetCommit) return decision(false, 'target-commit-changed');
  if (!Array.isArray(declarations)) return decision(false, 'declarations-missing');
  const key = (entry) => `${entry?.declarationFrom ?? ''}:${entry?.declarationDigest ?? ''}`;
  const recordedDeclarations = (Array.isArray(recorded.runs) ? recorded.runs : []).map(key).sort();
  const currentDeclarations = declarations.map(key).sort();
  if (recordedDeclarations.length !== currentDeclarations.length
    || recordedDeclarations.some((entry, index) => entry !== currentDeclarations[index])) {
    return decision(false, 'declaration-changed');
  }
  if (recorded.treeId === integratedTree) return decision(true, 'identical-tree');
  const root = repo ?? process.cwd();
  const result = git(root, ['diff', '--name-only', '--no-ext-diff', recorded.treeId, integratedTree]);
  if (result.error) throw result.error;
  const differingPaths = result.status === 0 ? result.stdout.split('\n').filter(Boolean).sort() : [];
  if (result.status !== 0) return decision(false, 'tree-comparison-failed', differingPaths);
  if (typeof archivePath !== 'string' || !/^openspec\/changes\/archive\/[^/]+$/u.test(archivePath)) return decision(false, 'archive-path-invalid', differingPaths);
  const allowed = `${archivePath}/evidence.md`;
  if (differingPaths.some((entry) => entry !== allowed)) return decision(false, 'other-paths-differ', differingPaths);
  return decision(true, differingPaths.length === 0 ? 'identical-tree' : 'only-evidence-differs', differingPaths);
}
