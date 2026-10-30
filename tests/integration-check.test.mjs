import './support/git-isolation.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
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
  assert.deepEqual(parsed, { ok: true, declaration: { version: 1, command: ['node', 'scripts/check.mjs'], timeoutSeconds: 900 } });
  const explicit = parseDeclaration('version: 1\ncommand:\n  - node\n  - scripts/check.mjs\ntimeout: 42\n');
  assert.deepEqual(explicit, { ok: true, declaration: { version: 1, command: ['node', 'scripts/check.mjs'], timeoutSeconds: 42 } });
  const quoted = parseDeclaration('version: 1\ncommand: ["node --version"]\n');
  assert.deepEqual(quoted, { ok: true, declaration: { version: 1, command: ['node --version'], timeoutSeconds: 900 } });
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
    ['version: 1\ncommand: [node]\ntimeout: 3601\n', /bad-timeout/u],
    ['version: 1\ncommand: [node]\ntimeout: 1.5\n', /bad-timeout/u],
    ['version: 1\ncommand: [node]\ntimeout: soon\n', /bad-timeout/u],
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

test('AE-2 a timeout kills the command and reports fail', async () => {
  const dir = repository();
  try {
    put(dir, '.osgk/integration-check.yaml', declaration([process.execPath, '-e', 'setTimeout(() => {}, 30000)'], 1));
    commit(dir, 'timeout');
    const started = Date.now();
    const record = await runCheck({ root: dir });
    assert.ok(Date.now() - started < 20000, 'the timeout killed the command group');
    assert.equal(record.status, 'fail');
    assert.equal(record.reason, 'timeout:1s');
  } finally { cleanup(dir); }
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
    ['pass', 'none-declared', 'fail', 'invalid-declaration'].map(exitCodeForStatus),
    [0, 0, 1, 1],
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
    assert.equal((await runCheck({ root: dir, ref: timingOut })).status, 'fail');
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
