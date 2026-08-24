#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { readFile, lstat, readdir, realpath } from 'node:fs/promises';
import path from 'node:path';
import { spawn } from 'node:child_process';

const REQUEST_VERSION = 'git-checkpoint-create-preview.request.v1';
const RESULT_VERSION = 'git-checkpoint-create-preview.result.v1';
const MAX_REQUEST_BYTES = 65_536;
const MAX_RESULT_BYTES = 131_072;
const MAX_STRING_BYTES = 4_096;
const MAX_DIAGNOSTIC_BYTES = 256;
const LIFECYCLE_PREFIXES = ['roadmap: ', 'initiate: ', 'update: ', 'execute: ', 'review: ', 'complete: '];
const DIAGNOSTIC_CLASSES = new Set(['input', 'unsupported', 'unsafe-config', 'unsafe-topology', 'snapshot-drift', 'path-mismatch', 'unknown-fact', 'git-failure']);
const REQUEST_KEYS = ['version', 'action', 'repository', 'expectedHead', 'expectedRef', 'message', 'ownedPaths', 'evidenceDependencies', 'validation', 'callerFacts'];
const EMPTY_FACTS = Object.freeze({});

function bytes(value) { return Buffer.byteLength(value, 'utf8'); }
function digest(value) { return createHash('sha256').update(value).digest('hex'); }
function text(value, maximum = MAX_STRING_BYTES) {
  return typeof value === 'string' && !value.includes('\0') && bytes(value) <= maximum;
}
function closed(object, keys) {
  return object !== null && typeof object === 'object' && !Array.isArray(object)
    && Object.keys(object).length === keys.length && keys.every((key) => Object.hasOwn(object, key));
}
function diagnostic(kind, message) {
  const safeKind = DIAGNOSTIC_CLASSES.has(kind) ? kind : 'git-failure';
  const safeMessage = String(message).replace(/[\r\n\t]/g, ' ').slice(0, MAX_DIAGNOSTIC_BYTES);
  return { class: safeKind, message: safeMessage || 'preview unavailable' };
}
function result(resultName, request = null, details = {}) {
  const requestPaths = Array.isArray(request?.ownedPaths) ? request.ownedPaths.filter((item) => text(item)) : [];
  const output = {
    version: RESULT_VERSION,
    result: resultName,
    requestPaths,
    snapshot: details.snapshot ?? null,
    observations: details.observations ?? [],
    callerFacts: request?.callerFacts && typeof request.callerFacts === 'object' ? request.callerFacts : EMPTY_FACTS,
    limitations: details.limitations ?? ['This read-only preview grants no authority and is invalid after repository state changes.'],
    diagnostics: (details.diagnostics ?? []).slice(0, 8),
    authority: 'none',
  };
  if (bytes(JSON.stringify(output)) > MAX_RESULT_BYTES) {
    return { ...output, snapshot: null, observations: [], limitations: ['Result was bounded; no authority is granted.'], diagnostics: [diagnostic('git-failure', 'result exceeded output limit')] };
  }
  return output;
}
function exitFor(value) { return value === 'preview' ? 0 : value === 'conflict' ? 10 : value === 'unresolved' ? 11 : 12; }
function fail(request, kind, message, resultName = 'failure', extra = {}) {
  return result(resultName, request, { ...extra, diagnostics: [diagnostic(kind, message), ...(extra.diagnostics ?? [])] });
}
function emit(output) { process.stdout.write(`${JSON.stringify(output)}\n`); process.exitCode = exitFor(output.result); }
function usage() {
  process.stdout.write('Usage: node scripts/git-checkpoint-create-preview.mjs --repo <path> --request <request.json>\n');
  process.stdout.write('Read-only preview of an already-qualified exact-path checkpoint create request.\n');
}
function parseArgs(argv) {
  if (argv.length === 1 && (argv[0] === '--help' || argv[0] === '-h')) return { help: true };
  if (argv.length !== 4 || argv[0] !== '--repo' || argv[2] !== '--request' || !argv[1] || !argv[3]) throw new Error('expected --repo <path> --request <request.json>');
  return { repo: argv[1], requestFile: argv[3] };
}
function validatePath(value) {
  if (!text(value) || path.isAbsolute(value) || value.includes('\\')) return false;
  const pieces = value.split('/');
  return pieces.length > 0 && pieces.every((part) => part !== '' && part !== '.' && part !== '..');
}
function validateStrings(values, maximum, pathValues = false) {
  return Array.isArray(values) && values.length <= maximum && values.every((value) => text(value) && (!pathValues || validatePath(value)))
    && new Set(values).size === values.length;
}
function validateRequest(request, raw) {
  if (bytes(raw) > MAX_REQUEST_BYTES) return 'request exceeds byte limit';
  if (!closed(request, REQUEST_KEYS)) return 'request must be a closed object with all required fields';
  if (request.version !== REQUEST_VERSION) return 'unsupported request version';
  if (request.action !== 'create') return 'unsupported action';
  if (!text(request.repository) || !text(request.message) || !LIFECYCLE_PREFIXES.some((prefix) => request.message.startsWith(prefix) && request.message.length > prefix.length)) return 'invalid repository or lifecycle message';
  const expected = request.expectedHead;
  if (!expected || typeof expected !== 'object' || Array.isArray(expected)) return 'invalid expectedHead';
  if (expected.kind === 'commit') {
    if (!closed(expected, ['kind', 'oid']) || typeof expected.oid !== 'string' || !/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(expected.oid)) return 'invalid expected commit';
  } else if (expected.kind !== 'unborn' || !closed(expected, ['kind'])) return 'invalid expectedHead kind';
  if (!(request.expectedRef === null || (text(request.expectedRef) && request.expectedRef.startsWith('refs/')))) return 'invalid expectedRef';
  if (!validateStrings(request.ownedPaths, 256, true) || request.ownedPaths.length === 0) return 'invalid ownedPaths';
  if (!validateStrings(request.evidenceDependencies, 128)) return 'invalid evidenceDependencies';
  if (!closed(request.validation, ['state', 'summary']) || request.validation.state !== 'passed' || !text(request.validation.summary)) return 'invalid validation';
  if (!request.callerFacts || typeof request.callerFacts !== 'object' || Array.isArray(request.callerFacts) || Object.keys(request.callerFacts).length > 128
    || !Object.entries(request.callerFacts).every(([key, value]) => text(key) && (value === 'known' || value === 'unknown'))) return 'invalid callerFacts';
  return null;
}
async function statRegular(file) {
  const value = await lstat(file);
  if (!value.isFile() || value.isSymbolicLink()) throw new Error('unsafe metadata path');
  return value;
}
async function directory(file) {
  const value = await lstat(file);
  if (!value.isDirectory() || value.isSymbolicLink()) throw new Error('unsafe metadata path');
  return value;
}
async function exists(file) { try { await lstat(file); return true; } catch { return false; } }
async function ensureEmptyOrMissing(dir) { return !(await exists(dir)) || (await readdir(dir)).length === 0; }
async function inspectRepository(repoArgument, request) {
  const repo = await realpath(repoArgument);
  const declared = await realpath(request.repository);
  if (repo !== declared) throw Object.assign(new Error('request repository does not match --repo'), { kind: 'input' });
  await directory(repo);
  const metadata = path.join(repo, '.git');
  await directory(metadata);
  for (const name of ['HEAD', 'config']) await statRegular(path.join(metadata, name));
  const config = await readFile(path.join(metadata, 'config'));
  if (config.includes(0)) throw Object.assign(new Error('local config is unsafe'), { kind: 'unsafe-config' });
  const configText = config.toString('utf8');
  if (Buffer.from(configText, 'utf8').compare(config) !== 0) throw Object.assign(new Error('local config is not valid UTF-8'), { kind: 'unsafe-config' });
  const unsafeConfig = /^(?:\s*\[include(?:If)?\b|\s*(?:path|command)\s*=|\s*(?:hooksPath|fsmonitor|filter\.|diff\.external|core\.attributesfile|remote\..*\.promisor|extensions\.)\b)/im;
  if (unsafeConfig.test(configText)) throw Object.assign(new Error('local config has callback or unsupported settings'), { kind: 'unsafe-config' });
  const forbidden = [
    path.join(metadata, 'objects', 'info', 'alternates'), path.join(metadata, 'info', 'grafts'), path.join(metadata, 'shallow'),
    path.join(metadata, 'refs', 'replace'), path.join(metadata, 'modules'),
  ];
  for (const item of forbidden) if (await exists(item) && !(await ensureEmptyOrMissing(item))) throw Object.assign(new Error('repository topology is unsupported'), { kind: 'unsafe-topology' });
  const hooks = path.join(metadata, 'hooks');
  if (await exists(hooks)) {
    await directory(hooks);
    const hookNames = await readdir(hooks);
    // Git's stock *.sample files are inert: their names cannot be selected as
    // hook programs. Any other entry may be callback-capable and is rejected.
    if (hookNames.some((name) => !name.endsWith('.sample'))) throw Object.assign(new Error('repository hooks are unsupported'), { kind: 'unsafe-topology' });
  }
  return { repo, metadata, index: path.join(metadata, 'index') };
}
function containedEnvironment() {
  const env = {
    PATH: process.env.PATH ?? '/usr/bin:/bin', LANG: 'C', LC_ALL: 'C', HOME: '/nonexistent',
    GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_ATTR_NOSYSTEM: '1', GIT_OPTIONAL_LOCKS: '0',
    GIT_TERMINAL_PROMPT: '0', GIT_NO_REPLACE_OBJECTS: '1', GIT_LITERAL_PATHSPECS: '1', GIT_PAGER: 'cat',
  };
  return env;
}
function git(repo, args, allow = [0]) {
  return new Promise((resolve, reject) => {
    const child = spawn('git', args, { cwd: repo, env: containedEnvironment(), shell: false, stdio: ['ignore', 'pipe', 'pipe'] });
    const output = []; const errors = [];
    child.stdout.on('data', (chunk) => output.push(chunk)); child.stderr.on('data', (chunk) => errors.push(chunk));
    child.once('error', () => reject(new Error('git command could not start')));
    child.once('close', (code) => {
      if (!allow.includes(code)) return reject(new Error('git observation failed'));
      resolve({ code, stdout: Buffer.concat(output), stderr: Buffer.concat(errors) });
    });
  });
}
function rawDiffPaths(raw) {
  const paths = [];
  const entries = raw.toString('binary').split('\0').filter(Boolean);
  for (let index = 0; index < entries.length; index += 1) {
    const entry = entries[index];
    if (!entry.startsWith(':')) throw new Error('malformed staged diff output');
    const status = entry.trim().split(' ').at(-1);
    // Raw -z rename/copy records carry old then new paths. Only the new path is
    // staged at the observed index; ordinary records carry one path.
    if (/^[RC]/.test(status)) {
      if (index + 2 >= entries.length) throw new Error('malformed staged rename output');
      index += 2;
      paths.push(Buffer.from(entries[index], 'binary'));
    } else {
      if (++index >= entries.length) throw new Error('malformed staged diff output');
      paths.push(Buffer.from(entries[index], 'binary'));
    }
  }
  return paths;
}
function identity(value) { return digest(value); }
async function observe(metadata) {
  const symbolic = await git(metadata.repo, ['symbolic-ref', '-q', 'HEAD'], [0, 1]);
  const head = await git(metadata.repo, ['rev-parse', '--verify', 'HEAD'], [0, 128]);
  const staged = await git(metadata.repo, ['ls-files', '--stage', '-z']);
  const diff = await git(metadata.repo, ['diff', '--cached', '--raw', '-z', '--no-ext-diff', '--no-textconv']);
  const status = await git(metadata.repo, ['status', '--porcelain=v2', '-z', '--untracked-files=no']);
  const index = await readFile(metadata.index).catch(() => Buffer.alloc(0));
  const rawPaths = rawDiffPaths(diff.stdout);
  const pathKeys = [...new Set(rawPaths.map((item) => item.toString('hex')))].sort();
  return {
    head: head.code === 0 ? head.stdout.toString('ascii').trim() : 'unborn',
    ref: symbolic.code === 0 ? symbolic.stdout.toString('utf8').trim() : 'detached',
    index: identity(index), stagedSet: identity(pathKeys.join('\n')), stagedDiff: identity(diff.stdout), status: identity(status.stdout), rawPaths,
  };
}
function snapshot(observation) {
  return { head: observation.head, ref: observation.ref, index: observation.index, stagedSet: observation.stagedSet, stagedDiff: observation.stagedDiff, status: observation.status };
}
function equalSnapshots(left, right) { return JSON.stringify(snapshot(left)) === JSON.stringify(snapshot(right)); }
function compareRequest(request, observation) {
  if ((request.expectedHead.kind === 'unborn' && observation.head !== 'unborn') || (request.expectedHead.kind === 'commit' && observation.head !== request.expectedHead.oid)) return 'expected HEAD does not match observed state';
  const observedRef = observation.ref === 'detached' ? null : observation.ref;
  if (request.expectedRef !== observedRef) return 'expected ref does not match observed state';
  const requested = request.ownedPaths.map((item) => Buffer.from(item, 'utf8').toString('hex'));
  const observed = [...new Set(observation.rawPaths.map((item) => item.toString('hex')))];
  if (requested.length !== observed.length || requested.some((item) => !observed.includes(item))) return 'staged paths do not exactly match owned paths';
  return null;
}
async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) return usage();
  let raw;
  try { raw = await readFile(args.requestFile, 'utf8'); } catch { return emit(fail(null, 'input', 'request file is unavailable')); }
  let request;
  try { request = JSON.parse(raw); } catch { return emit(fail(null, 'input', 'request is not valid JSON')); }
  const invalid = validateRequest(request, raw);
  if (invalid) return emit(fail(request, 'input', invalid));
  const unknown = Object.entries(request.callerFacts).find(([, value]) => value === 'unknown');
  if (unknown) return emit(fail(request, 'unknown-fact', 'a required caller-owned fact is unknown', 'unresolved'));
  let metadata;
  try { metadata = await inspectRepository(args.repo, request); } catch (error) { return emit(fail(request, error.kind ?? 'unsafe-topology', error.message)); }
  let first;
  try { first = await observe(metadata); } catch { return emit(fail(request, 'git-failure', 'read-only Git observation failed')); }
  const mismatch = compareRequest(request, first);
  if (mismatch) return emit(fail(request, 'path-mismatch', mismatch, 'conflict', { snapshot: snapshot(first) }));
  let second;
  try { second = await observe(metadata); } catch { return emit(fail(request, 'git-failure', 'repeated Git observation failed')); }
  if (!equalSnapshots(first, second)) return emit(fail(request, 'snapshot-drift', 'repository state changed during observation', 'conflict', { snapshot: snapshot(second) }));
  const repeatedMismatch = compareRequest(request, second);
  if (repeatedMismatch) return emit(fail(request, 'snapshot-drift', repeatedMismatch, 'conflict', { snapshot: snapshot(second) }));
  return emit(result('preview', request, {
    snapshot: snapshot(second),
    observations: [
      { name: 'head', value: second.head }, { name: 'ref', value: second.ref }, { name: 'stagedPathCount', value: String(second.rawPaths.length) },
    ],
    limitations: ['This is a read-only, snapshot-bound preview; any later repository change invalidates it.', 'The preview grants no authority to create a checkpoint or perform a mutation.'],
  }));
}

main().catch(() => emit(fail(null, 'git-failure', 'launcher failure')));
