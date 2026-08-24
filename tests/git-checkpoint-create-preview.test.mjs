import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';

const script = resolve('scripts/git-checkpoint-create-preview.mjs');
const gitEnv = Object.freeze({
  ...process.env,
  GIT_CONFIG_NOSYSTEM: '1',
  GIT_CONFIG_GLOBAL: '/dev/null',
  GIT_TERMINAL_PROMPT: '0',
});
const requestVersion = 'git-checkpoint-create-preview.request.v1';
const resultVersion = 'git-checkpoint-create-preview.result.v1';

function git(cwd, ...args) {
  const result = spawnSync('git', args, { cwd, encoding: 'utf8', env: gitEnv });
  assert.equal(result.status, 0, result.stderr);
  return result.stdout.trim();
}

function gitOptional(cwd, ...args) {
  const result = spawnSync('git', args, { cwd, encoding: 'utf8', env: gitEnv });
  assert.ok([0, 1].includes(result.status), result.stderr);
  return result.stdout.trim();
}

async function repository() {
  const path = await mkdtemp(join(tmpdir(), 'osgk-checkpoint-preview-'));
  git(path, 'init', '-q', '--initial-branch=main');
  await writeFile(join(path, 'baseline.txt'), 'baseline\n');
  git(path, 'add', 'baseline.txt');
  git(path, '-c', 'user.name=Preview Test', '-c', 'user.email=preview@example.invalid', 'commit', '-qm', 'baseline');
  return path;
}

async function stagedRepository() {
  const path = await repository();
  await writeFile(join(path, 'owned.txt'), 'owned\n');
  git(path, 'add', 'owned.txt');
  return path;
}

function requestFor(path, overrides = {}) {
  return {
    version: requestVersion,
    action: 'create',
    repository: path,
    expectedHead: { kind: 'commit', oid: git(path, 'rev-parse', 'HEAD') },
    expectedRef: 'refs/heads/main',
    message: 'execute: preview contract fixture',
    ownedPaths: ['owned.txt'],
    evidenceDependencies: ['evidence-1'],
    validation: { state: 'passed', summary: 'caller validated the action' },
    callerFacts: { authority: 'known', evidence: 'known' },
    ...overrides,
  };
}

async function invoke(path, request, { repo = path } = {}) {
  const requestRoot = await mkdtemp(join(tmpdir(), 'osgk-checkpoint-request-'));
  const requestPath = join(requestRoot, 'request.json');
  await writeFile(requestPath, JSON.stringify(request));
  const result = spawnSync(process.execPath, [script, '--repo', repo, '--request', requestPath], {
    cwd: process.cwd(), encoding: 'utf8', env: gitEnv, maxBuffer: 256 * 1024,
  });
  await rm(requestRoot, { recursive: true, force: true });
  assert.ok(Buffer.byteLength(result.stdout, 'utf8') <= 131_072, 'stdout must stay bounded');
  assert.ok(Buffer.byteLength(result.stderr, 'utf8') <= 256, 'stderr must stay bounded');
  let output;
  try { output = JSON.parse(result.stdout); }
  catch { assert.fail(`stdout must be exactly one JSON result: ${result.stdout}\nstderr: ${result.stderr}`); }
  return { ...result, output };
}

function assertTerminal(result, kind, exit) {
  assert.equal(result.status, exit, `${result.stderr}\n${JSON.stringify(result.output)}`);
  assert.equal(result.stderr, '');
  assert.equal(result.output.version, resultVersion);
  assert.equal(result.output.result, kind);
  assert.equal(result.output.authority, 'none');
  assert.deepEqual(Object.keys(result.output).sort(), [
    'authority', 'callerFacts', 'diagnostics', 'limitations', 'observations',
    'requestPaths', 'result', 'snapshot', 'version',
  ]);
  assert.ok(result.output.diagnostics.length <= 8);
  for (const diagnostic of result.output.diagnostics) {
    assert.match(diagnostic.class, /^(input|unsupported|unsafe-config|unsafe-topology|snapshot-drift|path-mismatch|unknown-fact|git-failure)$/u);
    assert.ok(Buffer.byteLength(diagnostic.message, 'utf8') <= 256);
  }
}

async function protectedState(path) {
  const index = await readFile(join(path, '.git', 'index'));
  return {
    status: git(path, 'status', '--porcelain=v1'),
    head: git(path, 'rev-parse', 'HEAD'),
    refs: git(path, 'show-ref'),
    config: await readFile(join(path, '.git', 'config'), 'utf8'),
    index: createHash('sha256').update(index).digest('hex'),
    hooks: gitOptional(path, 'config', '--get-regexp', '^core\\.hooksPath$'),
    objects: git(path, 'count-objects', '-v'),
  };
}

test('a known exact create request produces a bounded, snapshot-bound preview without mutation', async (t) => {
  const path = await stagedRepository(); t.after(() => rm(path, { recursive: true, force: true }));
  const before = await protectedState(path);
  const result = await invoke(path, requestFor(path));
  assertTerminal(result, 'preview', 0);
  assert.deepEqual(result.output.requestPaths, ['owned.txt']);
  assert.ok(result.output.snapshot && Object.keys(result.output.snapshot).sort().join(',') === 'head,index,ref,stagedDiff,stagedSet,status');
  assert.ok(result.output.limitations.some(value => /race|atomic|authority/u.test(value)));
  assert.deepEqual(await protectedState(path), before);
});

test('closed schema, vocabulary, byte/count limits, and unsafe path strings fail before preview', async (t) => {
  const path = await stagedRepository(); t.after(() => rm(path, { recursive: true, force: true }));
  const cases = [
    { unknown: 'field' },
    { version: 'git-checkpoint-create-preview.request.v0' },
    { action: 'amend' },
    { expectedHead: { kind: 'commit', oid: 'A'.repeat(40) } },
    { validation: { state: 'failed', summary: 'no' } },
    { message: 'bad prefix' },
    { ownedPaths: ['owned.txt', 'owned.txt'] },
    { ownedPaths: ['/absolute.txt'] },
    { ownedPaths: ['normal/../owned.txt'] },
    { ownedPaths: ['nul\u0000.txt'] },
    { evidenceDependencies: Array.from({ length: 129 }, (_, index) => `e-${index}`) },
    { message: `execute: ${'x'.repeat(4_100)}` },
  ];
  for (const overrides of cases) {
    const result = await invoke(path, requestFor(path, overrides));
    assertTerminal(result, 'failure', 12);
    assert.ok(result.output.diagnostics.some(value => ['input', 'unsupported'].includes(value.class)));
  }
});

test('path set comparison is byte-exact, preserves caller order, and exposes unrelated staging', async (t) => {
  const path = await stagedRepository(); t.after(() => rm(path, { recursive: true, force: true }));
  await writeFile(join(path, 'second.txt'), 'second\n');
  git(path, 'add', 'second.txt');
  const conflict = await invoke(path, requestFor(path));
  assertTerminal(conflict, 'conflict', 10);
  assert.ok(conflict.output.diagnostics.some(value => value.class === 'path-mismatch'));

  const exact = requestFor(path, { ownedPaths: ['second.txt', 'owned.txt'] });
  const result = await invoke(path, exact);
  assertTerminal(result, 'preview', 0);
  assert.deepEqual(result.output.requestPaths, exact.ownedPaths, 'caller order is retained rather than Git enumeration order');
});

test('expected snapshot, detached and unborn states, and unknown caller facts have distinct terminal results', async (t) => {
  const path = await stagedRepository(); t.after(() => rm(path, { recursive: true, force: true }));
  const stale = await invoke(path, requestFor(path, { expectedHead: { kind: 'commit', oid: '0'.repeat(40) } }));
  assertTerminal(stale, 'conflict', 10);
  assert.ok(stale.output.snapshot, 'a conflict exposes the observed snapshot');

  const unknown = await invoke(path, requestFor(path, { callerFacts: { authority: 'unknown' } }));
  assertTerminal(unknown, 'unresolved', 11);
  assert.ok(unknown.output.diagnostics.some(value => value.class === 'unknown-fact'));

  const detachedPath = await repository(); t.after(() => rm(detachedPath, { recursive: true, force: true }));
  git(detachedPath, 'checkout', '-q', '--detach');
  await writeFile(join(detachedPath, 'owned.txt'), 'owned\n'); git(detachedPath, 'add', 'owned.txt');
  const detached = await invoke(detachedPath, requestFor(detachedPath, { expectedRef: null }));
  assertTerminal(detached, 'preview', 0);

  const unborn = await mkdtemp(join(tmpdir(), 'osgk-checkpoint-unborn-')); t.after(() => rm(unborn, { recursive: true, force: true }));
  git(unborn, 'init', '-q', '--initial-branch=main');
  await writeFile(join(unborn, 'owned.txt'), 'owned\n'); git(unborn, 'add', 'owned.txt');
  const unbornRequest = {
    version: requestVersion, action: 'create', repository: unborn,
    expectedHead: { kind: 'unborn' }, expectedRef: 'refs/heads/main',
    message: 'execute: unborn preview fixture', ownedPaths: ['owned.txt'],
    evidenceDependencies: [], validation: { state: 'passed', summary: 'caller validated the action' },
    callerFacts: { authority: 'known' },
  };
  const unbornResult = await invoke(unborn, unbornRequest);
  assertTerminal(unbornResult, 'preview', 0);
});

test('unsafe configuration and topology stop before a favorable observation and preserve protected state', async (t) => {
  const path = await stagedRepository(); t.after(() => rm(path, { recursive: true, force: true }));
  await writeFile(join(path, '.git', 'config'), `${await readFile(join(path, '.git', 'config'), 'utf8')}\n[include]\n\tpath = /definitely-not-read\n`);
  const before = await protectedState(path);
  const result = await invoke(path, requestFor(path));
  assertTerminal(result, 'failure', 12);
  assert.ok(result.output.diagnostics.some(value => value.class === 'unsafe-config'));
  assert.deepEqual(await protectedState(path), before);
});
