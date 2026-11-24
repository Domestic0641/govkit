import './support/git-isolation.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { parseRunArgs, runIntegrationCheckCli } from '../.openspec-kit/bin/integration-check.mjs';
import {
  cleanOutputTail,
  digestDeclaration,
  exitCodeForStatus,
  matchesCheckpoint,
  parseDeclaration,
  runCheck,
} from '../.openspec-kit/lib/integration-check.mjs';

const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
const declaration = (command, timeout) =>
  `version: 1\ncommand: [${command.map((item) => JSON.stringify(item)).join(', ')}]\n${timeout === undefined ? '' : `timeout: ${timeout}\n`}`;

function repository() {
  const dir = mkdtempSync(join(tmpdir(), 'osgk-integration-check-test-'));
  git(dir, 'init', '-q');
  git(dir, 'symbolic-ref', 'HEAD', 'refs/heads/main');
  return dir;
}

function put(dir, path, content) {
  mkdirSync(dirname(join(dir, path)), { recursive: true });
  writeFileSync(join(dir, path), content);
}

function commit(dir, message) {
  git(dir, 'add', '-A');
  git(dir, 'commit', '-qm', message);
  return git(dir, 'rev-parse', 'HEAD');
}

function cleanup(dir) {
  rmSync(dir, { recursive: true, force: true });
}

test('AE-1 a valid declaration is accepted with default and explicit timeouts', () => {
  const parsed = parseDeclaration('version: 1\ncommand: [node, scripts/check.mjs]\n');
  assert.deepEqual(parsed, { ok: true, declaration: { version: 1, command: ['node', 'scripts/check.mjs'], timeoutSeconds: 300, reusePracticePass: true } });
  const explicit = parseDeclaration('version: 1\ncommand:\n  - node\n  - scripts/check.mjs\ntimeout: 42\n');
  assert.deepEqual(explicit, { ok: true, declaration: { version: 1, command: ['node', 'scripts/check.mjs'], timeoutSeconds: 42, reusePracticePass: true } });
  const quoted = parseDeclaration('version: 1\ncommand: ["node --version"]\n');
  assert.deepEqual(quoted, { ok: true, declaration: { version: 1, command: ['node --version'], timeoutSeconds: 300, reusePracticePass: true } });
  const optOut = parseDeclaration('version: 1\ncommand: [node]\nreuse-practice-pass: false\n');
  assert.equal(optOut.ok, true);
  assert.equal(optOut.declaration.reusePracticePass, false);
});

test('AE-2 a timeout of 600 is valid', () => {
  const parsed = parseDeclaration('version: 1\ncommand: [node]\ntimeout: 600\n');
  assert.equal(parsed.ok, true);
  assert.equal(parsed.declaration.timeoutSeconds, 600);
});

test('AE-1 malformed declarations are refused with a reason', () => {
  const cases = [
    ['version: 1\ncommand: [node]\nextra: true\n', /unknown-key:extra/u],
    ['version: 2\ncommand: [node]\n', /bad-version/u],
    ['command: [node]\n', /bad-version/u],
    ['version: 1\ncommand: []\n', /empty-command/u],
    ['version: 1\n', /empty-command/u],
    ['version: 1\ncommand:\n  - node\n  - 3\n', /non-string-command/u],
    ['version: 1\ncommand: [node]\ntimeout: 0\n', /bad-timeout/u],
    ['version: 1\ncommand: [node]\ntimeout: 601\n', /timeout-above-ceiling: 600 s maximum.*OSGK_LOCK_WAIT_FILE.*#upgrade-notes/u],
    ['version: 1\ncommand: [node]\ntimeout: 1.5\n', /bad-timeout/u],
    ['version: 1\ncommand: [node]\ntimeout: soon\n', /bad-timeout/u],
    ['version: 1\ncommand: [node]\nreuse-practice-pass: maybe\n', /bad-reuse-practice-pass/u],
    ['version: 1\ncommand: [node\n', /unparseable-yaml/u],
    ['a: b: c\n', /unknown-key:a|unparseable-yaml/u],
  ];
  for (const [text, pattern] of cases) {
    const parsed = parseDeclaration(text);
    assert.equal(parsed.ok, false, text);
    assert.match(parsed.reason, pattern, text);
  }
});

test('AE-2 exit 0 is pass, exit 3 is fail with its code and tail', async () => {
  const dir = repository();
  try {
    put(dir, '.osgk/integration-check.yaml', declaration([process.execPath, '-e', 'process.stdout.write("hello\\nworld\\n")']));
    commit(dir, 'pass');
    const passed = await runCheck({ root: dir });
    assert.equal(passed.status, 'pass');
    assert.equal(passed.exitCode, 0);
    assert.equal(passed.reason, null);
    assert.equal(passed.treeId, git(dir, 'rev-parse', 'HEAD^{tree}'));
    assert.match(passed.outputTail, /hello\nworld/u);

    put(dir, '.osgk/integration-check.yaml', declaration([process.execPath, '-e', 'console.error("bad thing"); process.exit(3)']));
    commit(dir, 'fail');
    const failed = await runCheck({ root: dir });
    assert.equal(failed.status, 'fail');
    assert.equal(failed.exitCode, 3);
    assert.equal(failed.reason, 'exit-code:3');
    assert.match(failed.outputTail, /bad thing/u);
  } finally { cleanup(dir); }
});

test('AE-2 a timeout kills the command and reports timed-out', async () => {
  const dir = repository();
  try {
    put(dir, '.osgk/integration-check.yaml', declaration([process.execPath, '-e', 'setTimeout(() => {}, 30000)'], 1));
    commit(dir, 'timeout');
    const started = Date.now();
    const record = await runCheck({ root: dir });
    assert.ok(Date.now() - started < 20000, 'the timeout killed the command group');
    assert.equal(record.status, 'timed-out');
    assert.equal(record.reason, 'timeout:1s');
    assert.equal(record.lockWaitSeconds, 0);
    assert.equal(exitCodeForStatus(record.status), 1);
  } finally { cleanup(dir); }
});

// A command that writes `content` (a JS expression) to the wait file, then
// runs for `ms` milliseconds.
const waitingCommand = (content, ms) => [process.execPath, '-e',
  `require('fs').writeFileSync(process.env.OSGK_LOCK_WAIT_FILE, ${content}); setTimeout(() => {}, ${ms})`];

async function checkWithWaiting(command, timeout) {
  const dir = repository();
  try {
    put(dir, '.osgk/integration-check.yaml', declaration(command, timeout));
    commit(dir, 'waiting');
    return await runCheck({ root: dir });
  } finally { cleanup(dir); }
}

test('AE-1 an overrun covered by the reported lock wait passes and is recorded', async () => {
  const record = await checkWithWaiting(waitingCommand('"2"', 1500), 1);
  assert.equal(record.status, 'pass');
  assert.equal(record.lockWaitSeconds, 2);
});

test('AE-1 an open waiting-since marker keeps the command running', async () => {
  const record = await checkWithWaiting(waitingCommand('`0 waiting-since ${Date.now()}`', 2500), 1);
  assert.equal(record.status, 'pass');
  assert.ok(record.lockWaitSeconds >= 2, `the open wait is recorded: ${record.lockWaitSeconds}`);
});

test('AE-1 an open marker with little budget left is not re-read in a tight loop', async () => {
  const dir = repository();
  try {
    put(dir, '.osgk/integration-check.yaml', declaration([process.execPath, '-e', 'setTimeout(() => {}, 2500)'], 1));
    commit(dir, 'little budget');
    let reads = 0;
    let first;
    // An open wait that leaves about 50 ms of budget at every check.
    const readWait = () => {
      reads += 1;
      first ??= Date.now();
      return 0.05 + (Date.now() - first) / 1000;
    };
    const record = await runCheck({ root: dir, readWait });
    assert.equal(record.status, 'pass');
    assert.ok(reads <= 6, `bounded reads: ${reads}`);
  } finally { cleanup(dir); }
});

test('AE-1 with no wait file the same overrun is timed-out', async () => {
  const record = await checkWithWaiting([process.execPath, '-e', 'setTimeout(() => {}, 30000)'], 1);
  assert.equal(record.status, 'timed-out');
  assert.equal(record.lockWaitSeconds, 0);
});

test('AE-1 a garbage wait file counts as zero seconds', async () => {
  const record = await checkWithWaiting(waitingCommand('"lots of waiting"', 30000), 1);
  assert.equal(record.status, 'timed-out');
  assert.equal(record.lockWaitSeconds, 0);
  const marker = await checkWithWaiting(waitingCommand('"5 waiting-since soon"', 30000), 1);
  assert.equal(marker.status, 'timed-out');
  assert.equal(marker.lockWaitSeconds, 0);
});

test('AE-1 run time beyond the reported waits is timed-out', async () => {
  const record = await checkWithWaiting(waitingCommand('"1"', 30000), 1);
  assert.equal(record.status, 'timed-out');
  assert.equal(record.reason, 'timeout:1s (+1 s lock wait)');
  assert.equal(record.lockWaitSeconds, 1);
});

test('AE-2 an unstartable command is a start failure, not a pass', async () => {
  const dir = repository();
  try {
    put(dir, '.osgk/integration-check.yaml', declaration(['osgk-definitely-not-a-real-executable']));
    commit(dir, 'unstartable');
    const record = await runCheck({ root: dir });
    assert.equal(record.status, 'fail');
    assert.match(record.reason, /start-failure/u);
  } finally { cleanup(dir); }
});

test('AE-2 the output tail is capped and control characters are removed', () => {
  const manyLines = Array.from({ length: 100 }, (_, index) => `line ${index}`).join('\n');
  const tail = cleanOutputTail(manyLines);
  assert.equal(tail.split('\n').length, 40);
  assert.match(tail, /line 99$/u);
  const longLine = 'x'.repeat(5000);
  assert.equal(cleanOutputTail(longLine).length, 4000);
  assert.equal(cleanOutputTail('a\u0001b\u0007c'), 'abc');
  assert.equal(cleanOutputTail('one\rtwo'), 'onetwo');
  assert.deepEqual(
    ['pass', 'none-declared', 'fail', 'timed-out', 'invalid-declaration'].map(exitCodeForStatus),
    [0, 0, 1, 1, 1],
  );
});

test('AE-3 a dirty checkout is refused and nothing runs', async () => {
  const dir = repository();
  try {
    put(dir, 'tracked.txt', 'v1\n');
    put(dir, '.osgk/integration-check.yaml', declaration([process.execPath, '-e', 'require("fs").writeFileSync("ran.txt","yes")']));
    commit(dir, 'base');
    put(dir, 'tracked.txt', 'v2\n');
    const unstaged = await runCheck({ root: dir });
    assert.equal(unstaged.status, 'fail');
    assert.equal(unstaged.reason, 'dirty-checkout');
    assert.equal(unstaged.treeId, null);
    assert.equal(existsSync(join(dir, 'ran.txt')), false);

    git(dir, 'checkout', '--', 'tracked.txt');
    put(dir, 'untracked.txt', 'extra\n');
    const untracked = await runCheck({ root: dir });
    assert.equal(untracked.status, 'fail');
    assert.equal(untracked.reason, 'dirty-checkout');
    assert.equal(existsSync(join(dir, 'ran.txt')), false);
  } finally { cleanup(dir); }
});

test('AE-3 a staged declaration is read without --ref', async () => {
  const dir = repository();
  try {
    put(dir, 'README.md', 'x\n');
    commit(dir, 'base');
    put(dir, '.osgk/integration-check.yaml', declaration([process.execPath, '-e', 'process.stdout.write("staged-run")']));
    git(dir, 'add', '.osgk/integration-check.yaml');
    const record = await runCheck({ root: dir });
    assert.equal(record.status, 'pass');
    assert.equal(record.treeId, git(dir, 'write-tree'));
    assert.match(record.outputTail, /staged-run/u);
  } finally { cleanup(dir); }
});

test('AE-3 --ref runs in a detached worktree outside the repository and removes it', async () => {
  const dir = repository();
  const before = new Set(readdirSync(tmpdir()).filter((name) => name.startsWith('osgk-integration-check-')));
  try {
    put(dir, '.osgk/integration-check.yaml', declaration([process.execPath, '-e', 'process.stdout.write(process.cwd())']));
    const head = commit(dir, 'ref-target');
    const record = await runCheck({ root: dir, ref: head });
    assert.equal(record.status, 'pass');
    assert.equal(record.treeId, git(dir, 'rev-parse', `${head}^{tree}`));
    const ranIn = record.outputTail.trim();
    assert.ok(ranIn.startsWith(tmpdir()), `ran outside the repository: ${ranIn}`);
    assert.notEqual(ranIn, dir);
    assert.equal(git(dir, 'status', '--porcelain'), '');
    assert.equal(git(dir, 'worktree', 'list').split('\n').length, 1);
    const after = readdirSync(tmpdir()).filter((name) => name.startsWith('osgk-integration-check-'));
    assert.equal(after.filter((name) => !before.has(name)).length, 0, 'the temporary worktree is removed');

    put(dir, '.osgk/integration-check.yaml', declaration([process.execPath, '-e', 'process.exit(2)']));
    const failing = commit(dir, 'ref-fail');
    assert.equal((await runCheck({ root: dir, ref: failing })).status, 'fail');
    put(dir, '.osgk/integration-check.yaml', declaration([process.execPath, '-e', 'setTimeout(() => {}, 30000)'], 1));
    const timingOut = commit(dir, 'ref-timeout');
    assert.equal((await runCheck({ root: dir, ref: timingOut })).status, 'timed-out');
    assert.equal(git(dir, 'worktree', 'list').split('\n').length, 1);
    const final = readdirSync(tmpdir()).filter((name) => name.startsWith('osgk-integration-check-') && !before.has(name));
    assert.equal(final.length, 0, 'cleanup runs after pass, fail and timeout');
  } finally { cleanup(dir); }
});

test('AE-3 --declaration-from reads another commit and the record names both', async () => {
  const dir = repository();
  try {
    const tDeclaration = declaration([process.execPath, '-e', 'process.stdout.write("from-T")']);
    put(dir, '.osgk/integration-check.yaml', tDeclaration);
    const t = commit(dir, 'T declaration');
    put(dir, '.osgk/integration-check.yaml', declaration([process.execPath, '-e', 'process.stdout.write("from-C")']));
    const c = commit(dir, 'C declaration');
    const record = await runCheck({ root: dir, ref: c, declarationFrom: t });
    assert.equal(record.status, 'pass');
    assert.equal(record.ref, git(dir, 'rev-parse', c));
    assert.equal(record.declarationFrom, git(dir, 'rev-parse', t));
    assert.match(record.outputTail, /from-T/u);
    assert.equal(record.declarationDigest, digestDeclaration(Buffer.from(tDeclaration, 'utf8')));
    assert.equal(record.treeId, git(dir, 'rev-parse', `${c}^{tree}`));
  } finally { cleanup(dir); }
});

test('AE-4 no declaration reports none-declared, exits 0 and runs nothing', async () => {
  const dir = repository();
  try {
    put(dir, 'README.md', 'x\n');
    put(dir, '.osgk/integration-check.yaml', declaration([process.execPath, '-e', 'require("fs").writeFileSync("ran.txt","yes")']));
    const head = commit(dir, 'base');
    git(dir, 'rm', '-q', '.osgk/integration-check.yaml');
    const noDeclaration = commit(dir, 'remove declaration');
    const inPlace = await runCheck({ root: dir });
    assert.equal(inPlace.status, 'none-declared');
    assert.equal(exitCodeForStatus(inPlace.status), 0);
    assert.equal(existsSync(join(dir, 'ran.txt')), false);
    const byRef = await runCheck({ root: dir, ref: noDeclaration });
    assert.equal(byRef.status, 'none-declared');
    assert.equal(exitCodeForStatus(byRef.status), 0);
    assert.notEqual(head, noDeclaration);
  } finally { cleanup(dir); }
});

test('AE-5 the throwaway merge-tree commit selects the prospective integrated tree', async () => {
  const dir = repository();
  try {
    put(dir, 'base.txt', 'base\n');
    const t = commit(dir, 'T');
    git(dir, 'checkout', '-q', '-b', 'change');
    put(dir, 'change.txt', 'change\n');
    const c = commit(dir, 'C');
    const cTree = git(dir, 'rev-parse', `${c}^{tree}`);
    const throwaway = git(dir, 'commit-tree', cTree, '-p', t, '-p', c, '-m', 'throwaway');
    const ancestorRecord = await runCheck({ root: dir, ref: throwaway });
    assert.equal(ancestorRecord.treeId, cTree);

    git(dir, 'checkout', '-q', 'main');
    put(dir, 'moved.txt', 'moved\n');
    const moved = commit(dir, 'T moved');
    const merged = git(dir, 'merge-tree', '--write-tree', moved, c).split('\n')[0];
    const movedThrowaway = git(dir, 'commit-tree', merged, '-p', moved, '-p', c, '-m', 'throwaway');
    const movedRecord = await runCheck({ root: dir, ref: movedThrowaway });
    assert.equal(movedRecord.treeId, merged);
    assert.notEqual(merged, cTree);
  } finally { cleanup(dir); }
});

test('AE-7 a recorded tree matches a checkpoint that differs only in the change\'s evidence.md', () => {
  const dir = repository();
  try {
    put(dir, 'openspec/changes/demo/evidence.md', 'before\n');
    put(dir, 'src/file.txt', 'x\n');
    const recorded = commit(dir, 'recorded');
    const recordedTree = git(dir, 'rev-parse', `${recorded}^{tree}`);
    put(dir, 'openspec/changes/demo/evidence.md', 'after\n');
    const withEvidence = commit(dir, 'delivery');
    const withEvidenceTree = git(dir, 'rev-parse', `${withEvidence}^{tree}`);
    assert.equal(matchesCheckpoint(recordedTree, withEvidenceTree, { root: dir, change: 'demo' }), true);
    assert.throws(() => matchesCheckpoint(recordedTree, withEvidenceTree, { root: dir }), /requires the change name/u);

    put(dir, 'openspec/changes/other/evidence.md', 'other\n');
    const withOtherChange = commit(dir, 'another change');
    assert.equal(matchesCheckpoint(recordedTree, git(dir, 'rev-parse', `${withOtherChange}^{tree}`), { root: dir, change: 'demo' }), false,
      'another change\'s evidence.md is not excluded');

    put(dir, 'src/file.txt', 'changed\n');
    const otherDifference = commit(dir, 'unrelated');
    assert.equal(matchesCheckpoint(recordedTree, git(dir, 'rev-parse', `${otherDifference}^{tree}`), { root: dir, change: 'demo' }), false);
    assert.equal(matchesCheckpoint(recordedTree, recordedTree, { root: dir, change: 'demo' }), true);
  } finally { cleanup(dir); }
});

test('the declaration digest is the SHA-256 of the file bytes', () => {
  const bytes = Buffer.from('version: 1\ncommand: [node]\n');
  assert.equal(digestDeclaration(bytes), createHash('sha256').update(bytes).digest('hex'));
});

test('AE-3 a supplied tree sits on the real ref and a local clone of the checked worktree succeeds', async () => {
  const dir = repository();
  const storeRoot = mkdtempSync(join(tmpdir(), 'osgk-object-store-test-'));
  try {
    put(dir, '.osgk/integration-check.yaml', declaration(['node', 'scripts/check.mjs']));
    put(dir, 'scripts/check.mjs', [
      "import {execFileSync, spawnSync} from 'node:child_process';",
      "import {existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';",
      "import {tmpdir} from 'node:os';",
      "import {join} from 'node:path';",
      "const head = execFileSync('git', ['rev-parse', 'HEAD'], {encoding: 'utf8'}).trim();",
      "if (head !== process.env.OSGK_AE3_HEAD) process.exit(11);",
      "const written = execFileSync('git', ['write-tree'], {encoding: 'utf8'}).trim();",
      "if (written !== process.env.OSGK_AE3_TREE) process.exit(12);",
      "if (process.env.OSGK_AE3_MERGED === '1' && !/^merged/u.test(readFileSync('src/merged.txt', 'utf8'))) process.exit(13);",
      "const clone = mkdtempSync(join(tmpdir(), 'osgk-ae3-clone-'));",
      "try {",
      "  execFileSync('git', ['clone', '--local', '--no-hardlinks', '.', clone], {stdio: 'ignore'});",
      "  const cloned = execFileSync('git', ['rev-parse', 'HEAD'], {cwd: clone, encoding: 'utf8'}).trim();",
      "  if (cloned !== head) process.exit(14);",
      "} finally { rmSync(clone, {recursive: true, force: true}); }",
      "const marker = process.env.OSGK_AE3_MARKER;",
      "if (marker !== undefined && marker !== 'caller') process.exit(15);",
      // Private-repository run only: the plain linked-worktree path shares the real hooks and settings.
      "if (process.env.OSGK_AE3_PRIVATE === '1') {",
      "  const out = (cwd, ...args) => execFileSync('git', args, {cwd, encoding: 'utf8'}).trim();",
      "  if (process.env.GIT_OBJECT_DIRECTORY !== undefined || process.env.GIT_ALTERNATE_OBJECT_DIRECTORIES !== undefined) process.exit(21);",
      "  writeFileSync(process.env.OSGK_AE3_CWDFILE, process.cwd());",
      "  const nested = mkdtempSync(join(tmpdir(), 'osgk-ae3-nested-'));",
      "  const shallow = mkdtempSync(join(tmpdir(), 'osgk-ae3-shallow-'));",
      "  try {",
      "    out(nested, 'init', '-q');",
      "    for (const name of ['one', 'two']) { writeFileSync(join(nested, name), name); out(nested, 'add', '-A'); out(nested, 'commit', '-qm', name); }",
      "    out(shallow, 'clone', '-q', '--depth', '1', `file://${nested}`, join(shallow, 'clone'));",
      "  } catch { process.exit(22); } finally { rmSync(nested, {recursive: true, force: true}); rmSync(shallow, {recursive: true, force: true}); }",
      "  if (out('.', 'remote', 'get-url', 'origin') !== process.env.OSGK_AE3_ORIGIN) process.exit(23);",
      "  if (out('.', 'symbolic-ref', 'refs/remotes/origin/HEAD') !== 'refs/remotes/origin/main') process.exit(24);",
      "  if (existsSync(join(out('.', 'rev-parse', '--absolute-git-dir'), 'hooks', 'pre-push'))) process.exit(25);",
      "  if (spawnSync('git', ['config', '--local', '--get', 'core.autocrlf']).status !== 1) process.exit(26);",
      // A local lfs.storage is carried over; a global-only url rewrite is not copied into local config.
      "  if (out('.', 'config', '--local', '--get', 'lfs.storage') !== process.env.OSGK_AE3_LFS) process.exit(27);",
      "  if (spawnSync('git', ['config', '--local', '--get-regexp', '^url\\\\.']).status !== 1) process.exit(28);",
      "}",
    ].join('\n') + '\n');
    put(dir, 'src/file.txt', 'base\n');
    const base = commit(dir, 'base');
    const baseTree = git(dir, 'rev-parse', `${base}^{tree}`);
    // The real repository carries what the private repository must mirror
    // (remote, symbolic ref) and what it must not (hook, unrelated setting).
    const origin = 'https://example.invalid/origin.git';
    git(dir, 'remote', 'add', 'origin', origin);
    git(dir, 'update-ref', 'refs/remotes/origin/main', base);
    git(dir, 'symbolic-ref', 'refs/remotes/origin/HEAD', 'refs/remotes/origin/main');
    git(dir, 'config', 'core.autocrlf', 'input');
    const lfsStorage = join(storeRoot, 'lfs-elsewhere');
    git(dir, 'config', 'lfs.storage', lfsStorage);
    mkdirSync(join(dir, '.git/hooks'), { recursive: true });
    writeFileSync(join(dir, '.git/hooks/pre-push'), '#!/bin/sh\nexit 0\n', { mode: 0o755 });
    const realState = () => ({ refs: git(dir, 'for-each-ref'), objects: git(dir, 'count-objects', '-v'), worktrees: git(dir, 'worktree', 'list') });
    const before = realState();
    const objects = join(storeRoot, 'objects');
    mkdirSync(objects);
    const realObjects = git(dir, 'rev-parse', '--git-path', 'objects');
    const storeEnv = { GIT_OBJECT_DIRECTORY: objects,
      GIT_ALTERNATE_OBJECT_DIRECTORIES: realObjects.startsWith('/') ? realObjects : join(dir, realObjects) };
    // Build the merged tree in the temporary store only: the base tree plus one
    // extra file, through a temporary index kept out of the checkout.
    const indexFile = join(storeRoot, 'index');
    const storeIndex = { ...process.env, ...storeEnv, GIT_INDEX_FILE: indexFile };
    execFileSync('git', ['read-tree', baseTree], { cwd: dir, env: storeIndex });
    const extra = execFileSync('git', ['hash-object', '-w', '--stdin'], { cwd: dir, input: 'merged\n', encoding: 'utf8',
      env: { ...process.env, ...storeEnv } }).trim();
    execFileSync('git', ['update-index', '--add', '--cacheinfo', `100644,${extra},src/merged.txt`], { cwd: dir, env: storeIndex });
    const mergedTree = execFileSync('git', ['write-tree'], { cwd: dir, env: storeIndex, encoding: 'utf8' }).trim();
    assert.notEqual(mergedTree, baseTree);
    // The merged tree exists nowhere in the real object store.
    assert.throws(() => git(dir, 'rev-parse', '--verify', `${mergedTree}^{tree}`));

    const cwdFile = join(storeRoot, 'cwd');
    const mergedEnv = { ...process.env, OSGK_AE3_HEAD: base, OSGK_AE3_TREE: mergedTree, OSGK_AE3_MERGED: '1',
      OSGK_AE3_PRIVATE: '1', OSGK_AE3_ORIGIN: origin, OSGK_AE3_CWDFILE: cwdFile, OSGK_AE3_LFS: lfsStorage };
    // A rewrite that exists only in the isolated global config.
    const globalConfig = process.env.GIT_CONFIG_GLOBAL;
    const globalBefore = readFileSync(globalConfig, 'utf8');
    writeFileSync(globalConfig, `${globalBefore}[url "https://example.invalid/rewritten/"]\n    insteadOf = https://example.invalid/original/\n`);
    let record;
    try { record = await runCheck({ root: dir, ref: base, tree: mergedTree, env: mergedEnv, storeEnv }); }
    finally { writeFileSync(globalConfig, globalBefore); }
    assert.equal(record.status, 'pass', JSON.stringify(record));
    assert.equal(record.treeId, mergedTree);
    assert.equal(record.ref, base);
    assert.equal(record.declarationFrom, undefined);
    assert.equal(record.declarationDigest, digestDeclaration(Buffer.from(declaration(['node', 'scripts/check.mjs']))));
    assert.equal(git(dir, 'worktree', 'list').split('\n').filter(Boolean).length, 1);
    // The real repository is untouched and the private repository is gone.
    assert.deepEqual(realState(), before);
    const checkedAt = readFileSync(cwdFile, 'utf8');
    assert.match(checkedAt, /osgk-integration-check-/u);
    assert.equal(existsSync(checkedAt), false);
    const worktreeMetadata = () => { try { return readdirSync(join(dir, '.git/worktrees')); } catch (error) { return error.code === 'ENOENT' ? [] : (() => { throw error; })(); } };
    assert.deepEqual(worktreeMetadata(), []);

    // Only the filtered store entries are merged over the caller's command env:
    // the store's own view of process.env must not override an explicit env value.
    process.env.OSGK_AE3_MARKER = 'parent';
    try {
      const withEnv = await runCheck({ root: dir, ref: base, tree: mergedTree, storeEnv,
        env: { ...mergedEnv, OSGK_AE3_MARKER: 'caller' } });
      assert.equal(withEnv.status, 'pass', JSON.stringify(withEnv));
    } finally { delete process.env.OSGK_AE3_MARKER; }

    // Without a tree the worktree holds the ref's own tree, exactly as before.
    const plain = await runCheck({ root: dir, ref: base, env: { ...process.env, OSGK_AE3_HEAD: base, OSGK_AE3_TREE: baseTree } });
    assert.equal(plain.status, 'pass', JSON.stringify(plain));
    assert.equal(plain.declarationFrom, undefined);
    assert.equal(plain.treeId, baseTree);

    // A tree is only meaningful on top of a named commit.
    await assert.rejects(runCheck({ root: dir, tree: mergedTree }), /tree-requires-ref/u);
    // An index file is never accepted through the store environment.
    await assert.rejects(runCheck({ root: dir, ref: base, tree: mergedTree, env: mergedEnv,
      storeEnv: { ...storeEnv, GIT_INDEX_FILE: indexFile } }), /store-env-unsupported:GIT_INDEX_FILE/u);
  } finally {
    cleanup(dir);
    rmSync(storeRoot, { recursive: true, force: true });
  }
});

test('AE-3 a declaration absent from the named commit reports none-declared instead of a setup failure', async () => {
  const dir = repository();
  try {
    put(dir, 'src/file.txt', 'x\n');
    const before = commit(dir, 'before the declaration');
    put(dir, '.osgk/integration-check.yaml', declaration(['node', '-e', 'process.exit(0)']));
    const declared = commit(dir, 'with the declaration');
    // git's message for this shape is "exists on disk, but not in <rev>", and
    // the byte-capturing read must treat it as "nothing declared".
    assert.equal((await runCheck({ root: dir, ref: before })).status, 'none-declared');
    assert.equal((await runCheck({ root: dir, ref: before, declarationFrom: before })).status, 'none-declared');
    // A declaration supplied from another commit still runs in the checked tree.
    const supplied = await runCheck({ root: dir, ref: before, declarationFrom: declared });
    assert.equal(supplied.status, 'pass', JSON.stringify(supplied));
    assert.equal(supplied.declarationFrom, declared);
    assert.equal((await runCheck({ root: dir, ref: declared })).status, 'pass');
  } finally { cleanup(dir); }
});

// --- Reusing a practice pass (run-each-tree-once) ---------------------------

const ARCHIVE = 'openspec/changes/archive/2026-01-01-demo';
const CHECK_SCRIPT = "import {writeFileSync} from 'node:fs';\nwriteFileSync(process.env.MARKER, 'ran');\n";

// T (declaration + source), P (practice tree: T plus the archived evidence) and
// I (integrated tree: P with different evidence). Returns helpers to build the
// saved practice JSON from P and a throwaway two-parent commit for any tree.
function reuseFixture(declarationText = declaration(['node', 'scripts/check.mjs'])) {
  const dir = repository();
  const marker = join(dir, '..', `${dir.split('/').pop()}-marker`);
  put(dir, '.osgk/integration-check.yaml', declarationText);
  put(dir, 'scripts/check.mjs', CHECK_SCRIPT);
  put(dir, 'src/a.txt', 'a\n');
  const t = commit(dir, 'T');
  git(dir, 'checkout', '-q', '-b', 'practice');
  put(dir, `${ARCHIVE}/evidence.md`, 'practice evidence\n');
  const p = commit(dir, 'P');
  git(dir, 'checkout', '-q', '-b', 'integrated');
  put(dir, `${ARCHIVE}/evidence.md`, 'final evidence\n');
  put(dir, `${ARCHIVE}/evidence/x.txt`, 'captured\n');
  const i = commit(dir, 'I');
  const listing = (commitId) => git(dir, 'ls-tree', '-r', '-z', '--full-tree', commitId).split('\0').filter(Boolean).map((row) => {
    const [head, path] = row.split('\t');
    const [mode, , blob] = head.split(' ');
    return { path, mode, blob };
  });
  const bytes = execFileSync('git', ['cat-file', 'blob', `${t}:.osgk/integration-check.yaml`], { cwd: dir });
  const practice = (overrides = {}) => ({ integrationCheck: {
    status: 'pass', treeId: git(dir, 'rev-parse', `${p}^{tree}`), targetCommit: t, change: 'demo',
    runs: [{ declarationDigest: digestDeclaration(bytes), status: 'pass' }], checkedTree: listing(p), ...overrides } });
  const throwaway = (treeCommit) => git(dir, 'commit-tree', `${treeCommit}^{tree}`, '-p', t, '-p', p, '-m', 'throwaway');
  const run = (ref, saved) => runCheck({ root: dir, ref, practice: saved, env: { ...process.env, MARKER: marker } });
  return { dir, marker, t, p, i, practice, throwaway, run, listing };
}

test('AE-8 a matching practice pass is reused: status reused, no command, exit 0, CLI says reused from', async () => {
  const f = reuseFixture();
  try {
    const record = await f.run(f.throwaway(f.i), f.practice());
    assert.equal(record.status, 'reused', JSON.stringify(record));
    assert.equal(record.reusedFrom, f.practice().integrationCheck.treeId);
    assert.equal(record.reason, 'only-evidence-differs');
    assert.equal(record.treeId, git(f.dir, 'rev-parse', `${f.i}^{tree}`));
    assert.equal(existsSync(f.marker), false, 'no command may run on reuse');
    assert.equal(exitCodeForStatus('reused'), 0);
    assert.equal((await f.run(f.throwaway(f.p), f.practice())).reason, 'identical-tree');

    const saved = join(f.dir, '..', `${f.dir.split('/').pop()}-practice.json`);
    writeFileSync(saved, JSON.stringify(f.practice()));
    const written = [];
    const original = process.stdout.write;
    process.stdout.write = (chunk) => { written.push(String(chunk)); return true; };
    try {
      await runIntegrationCheckCli(['run', '--ref', f.throwaway(f.i), '--practice', saved], f.dir);
    } finally { process.stdout.write = original; process.exitCode = 0; rmSync(saved, { force: true }); }
    const text = written.join('');
    assert.match(text, /pre-integration check: reused from /u);
    assert.doesNotMatch(text, /check: pass/u);
    assert.equal(parseRunArgs(['--ref', 'x', '--practice', 'y']).practice, 'y');
    assert.throws(() => parseRunArgs(['--practice', 'y']), /practice-requires-ref/u);
  } finally { cleanup(f.dir); rmSync(f.marker, { force: true }); }
});

test('AE-8 every unmet reuse condition runs the check and names the first failed one', async () => {
  const f = reuseFixture();
  try {
    const good = f.practice().integrationCheck;
    const listing = good.checkedTree;
    const unreadable = join(f.dir, 'missing.json');
    const srcChanged = (() => {
      git(f.dir, 'checkout', '-q', 'integrated');
      put(f.dir, 'src/a.txt', 'changed\n');
      return commit(f.dir, 'I with source change');
    })();
    const otherChange = (() => {
      put(f.dir, 'openspec/changes/archive/2026-01-01-demo2/evidence.md', 'other\n');
      return commit(f.dir, 'I with another change\'s evidence');
    })();
    const cases = [
      ['practice-unreadable', f.i, unreadable],
      ['practice-unreadable', f.i, { integrationCheck: { ...good, checkedTree: undefined } }],
      ['practice-unverified', f.i, f.practice({ checkedTree: listing.slice(1) })],
      ['practice-not-passed', f.i, f.practice({ status: 'fail' })],
      ['target-changed', f.i, f.practice({ targetCommit: f.p })],
      ['declaration-changed', f.i, f.practice({ runs: [{ declarationDigest: 'f'.repeat(64) }] })],
      ['tree-differs:src/a.txt', srcChanged, f.practice()],
      [`tree-differs:openspec/changes/archive/2026-01-01-demo2/evidence.md`, otherChange, f.practice()],
    ];
    for (const [reason, treeCommit, saved] of cases) {
      rmSync(f.marker, { force: true });
      const record = await f.run(f.throwaway(treeCommit), saved);
      assert.equal(record.status, 'pass', `${reason}: ${JSON.stringify(record)}`);
      assert.deepEqual(record.reuse, { applied: false, reason });
      assert.equal(existsSync(f.marker), true, `${reason}: the check must run`);
    }
    // Without --practice nothing changes: no reuse field.
    assert.equal((await runCheck({ root: f.dir, ref: f.throwaway(f.i), env: { ...process.env, MARKER: f.marker } })).reuse, undefined);
  } finally { cleanup(f.dir); rmSync(f.marker, { force: true }); }
});

test('AE-8 a declaration that opts out is never reused', async () => {
  const f = reuseFixture(`${declaration(['node', 'scripts/check.mjs'])}reuse-practice-pass: false\n`);
  try {
    const record = await f.run(f.throwaway(f.i), f.practice());
    assert.equal(record.status, 'pass', JSON.stringify(record));
    assert.deepEqual(record.reuse, { applied: false, reason: 'opted-out' });
    assert.equal(existsSync(f.marker), true);
  } finally { cleanup(f.dir); rmSync(f.marker, { force: true }); }
});
