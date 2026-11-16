import './support/git-isolation.mjs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, mkdir, readdir, readFile, rm, writeFile, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { checkTree, rehearse, compareSynced, rehearseFromRef } from '../.openspec-kit/bin/openspec-archive-rehearsal.mjs';
import { resolveRuntime, runRuntime } from '../.openspec-kit/lib/openspec-runtime/index.mjs';
import { specPath, accepted, requirement, added, modified, git, fixture, bytes, snapshot, crlf, commitAll, rehearsalCli, cli } from './support/rehearsal-fixture.mjs';

const roadmapPath = 'roadmaps/strategy/roadmap.md';
const roadmap = '# Strategy\n\n## Item 1\n\n- **Status:** Proposed\n';
async function roadmapFixture(t) {
  const root = await fixture(t);
  await mkdir(join(root, 'roadmaps/strategy'), { recursive: true });
  await writeFile(join(root, roadmapPath), roadmap);
  await writeFile(join(root, 'unrelated.txt'), 'base\n');
  git(root, ['add', roadmapPath, 'unrelated.txt']);
  git(root, ['commit', '-qm', 'Roadmap base']);
  return root;
}
async function roadmapSnapshot(root) {
  return { ...await snapshot(root), roadmap: await bytes(join(root, 'roadmaps')),
    unrelated: await readFile(join(root, 'unrelated.txt'), 'utf8') };
}

test('selected uncommitted roadmap conflict participates in function and CLI rehearsal, but no-option keeps HEAD behavior', async t => {
  const root = await roadmapFixture(t);
  const base = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '-qb', 'target']);
  await writeFile(join(root, roadmapPath), roadmap.replace('Proposed', 'Proposed; T-side note'));
  git(root, ['add', roadmapPath]);
  git(root, ['commit', '-qm', 'Target status change']);
  git(root, ['checkout', '--detach', base]);
  await writeFile(join(root, roadmapPath), roadmap.replace('Proposed', 'Done; [canary-change](../../openspec/changes/archive/example).'));
  const before = await roadmapSnapshot(root);
  const omitted = await rehearse(root, 'canary-change', 'target');
  assert.equal(omitted.status, 'passed', JSON.stringify(omitted));
  const included = await rehearse(root, 'canary-change', 'target', roadmapPath);
  assert.equal(included.status, 'merge-conflict', JSON.stringify(included));
  assert.deepEqual(included.paths, [roadmapPath]);
  const publicResult = cli(root, ['--roadmap-file', roadmapPath]);
  assert.equal(publicResult.code, 1);
  assert.equal(publicResult.output.status, 'merge-conflict');
  assert.deepEqual(publicResult.output.paths, [roadmapPath]);
  assert.deepEqual(await roadmapSnapshot(root), before);
});

test('selected roadmap passes while unrelated conflicting working-tree and index edits stay excluded', async t => {
  const root = await roadmapFixture(t);
  const base = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '-qb', 'target']);
  await writeFile(join(root, 'unrelated.txt'), 'target\n');
  git(root, ['add', 'unrelated.txt']);
  git(root, ['commit', '-qm', 'Target unrelated change']);
  git(root, ['checkout', '--detach', base]);
  await writeFile(join(root, roadmapPath), roadmap.replace('Proposed', 'Done'));
  await writeFile(join(root, 'unrelated.txt'), 'conflicting local text\n');
  git(root, ['add', 'unrelated.txt']);
  const before = await roadmapSnapshot(root);
  const result = cli(root, ['--roadmap-file', roadmapPath]);
  assert.equal(result.code, 0, JSON.stringify(result));
  assert.equal(result.output.status, 'passed');
  assert.deepEqual(await roadmapSnapshot(root), before);
});

test('roadmap input rejects missing, untracked, outside, duplicate and symlink selections without real effects', async t => {
  const root = await roadmapFixture(t);
  git(root, ['branch', 'target']);
  await mkdir(join(root, 'roadmaps/untracked'), { recursive: true });
  await writeFile(join(root, 'roadmaps/untracked/roadmap.md'), roadmap);
  const before = await roadmapSnapshot(root);
  for (const input of ['../roadmaps/strategy/roadmap.md', '/roadmaps/strategy/roadmap.md', 'unrelated.txt', 'roadmaps/strategy/../strategy/roadmap.md', 'roadmaps/missing/roadmap.md', 'roadmaps/untracked/roadmap.md', [], '']) {
    const result = await rehearse(root, 'canary-change', 'target', input);
    assert.equal(result.status, 'setup-failed', JSON.stringify({ input, result }));
  }
  for (const args of [['--roadmap-file'], ['--roadmap-file', roadmapPath, '--roadmap-file', roadmapPath]]) {
    const result = cli(root, args);
    assert.equal(result.code, 1);
    assert.equal(result.output.status, 'setup-failed');
  }
  assert.deepEqual(await roadmapSnapshot(root), before);
  if (process.platform === 'win32') return; // Symlink privilege is not assumed on Windows.
  await rm(join(root, roadmapPath));
  await symlink(join(root, 'unrelated.txt'), join(root, roadmapPath));
  assert.equal((await rehearse(root, 'canary-change', 'target', roadmapPath)).status, 'setup-failed');
  await rm(join(root, roadmapPath));
  await writeFile(join(root, roadmapPath), roadmap);
  await symlink(join(root, 'roadmaps/strategy'), join(root, 'roadmaps/linked'));
  assert.equal((await rehearse(root, 'canary-change', 'target', 'roadmaps/linked/roadmap.md')).status, 'setup-failed');
});


test('roadmap tracked only at T reaches add/add merge evaluation without touching the real repository', async t => {
  const root = await roadmapFixture(t);
  git(root, ['rm', roadmapPath]);
  git(root, ['commit', '-qm', 'Branch has no roadmap']);
  const base = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '-qb', 'target']);
  await mkdir(join(root, 'roadmaps/strategy'), { recursive: true });
  await writeFile(join(root, roadmapPath), roadmap);
  git(root, ['add', roadmapPath]);
  git(root, ['commit', '-qm', 'Target introduces roadmap']);
  git(root, ['checkout', '--detach', base]);
  await mkdir(join(root, 'roadmaps/strategy'), { recursive: true });
  await writeFile(join(root, roadmapPath), roadmap.replace('Proposed', 'Done'));
  const before = await roadmapSnapshot(root);
  const result = await rehearse(root, 'canary-change', 'target', roadmapPath);
  assert.equal(result.status, 'merge-conflict', JSON.stringify(result));
  assert.deepEqual(result.paths, [roadmapPath]);
  const publicResult = cli(root, ['--roadmap-file', roadmapPath]);
  assert.equal(publicResult.code, 1);
  assert.equal(publicResult.output.status, 'merge-conflict');
  assert.deepEqual(publicResult.output.paths, [roadmapPath]);
  assert.deepEqual(await roadmapSnapshot(root), before);
  // Model the completion workflow's absence restoration, not a helper side effect.
  await rm(join(root, roadmapPath));
  const restored = await roadmapSnapshot(root);
  const retry = await rehearse(root, 'canary-change', 'target');
  assert.equal(retry.status, 'passed', JSON.stringify(retry));
  assert.deepEqual(await roadmapSnapshot(root), restored);
});

test('nonregular HEAD source cannot fall through to regular T, and nonregular T is rejected', async t => {
  const root = await roadmapFixture(t);
  // A committed symlink-mode entry can be modeled without host symlink privileges.
  const hash = git(root, ['rev-parse', `HEAD:${roadmapPath}`]);
  git(root, ['branch', 'target']);
  git(root, ['update-index', '--cacheinfo', `120000,${hash},${roadmapPath}`]);
  git(root, ['commit', '-qm', 'Nonregular HEAD entry']);
  const before = await roadmapSnapshot(root);
  const rejected = await rehearse(root, 'canary-change', 'target', roadmapPath);
  assert.equal(rejected.status, 'setup-failed');
  assert.deepEqual(await roadmapSnapshot(root), before);
  git(root, ['branch', 'nonregular-target']);
  git(root, ['rm', '--cached', roadmapPath]);
  git(root, ['commit', '-qm', 'No HEAD source']);
  const absent = await roadmapSnapshot(root);
  const targetRejected = await rehearse(root, 'canary-change', 'nonregular-target', roadmapPath);
  assert.equal(targetRejected.status, 'setup-failed');
  assert.deepEqual(await roadmapSnapshot(root), absent);
});


test('real CLI detects inherited archived JSON and non-spec branch whitespace before archive', async t => {
  const root = await fixture(t);
  git(root, ['branch', 'target']);
  await mkdir(join(root, 'openspec/changes/canary-change/evidence'), { recursive: true });
  await writeFile(join(root, 'openspec/changes/canary-change/evidence/live-packet.json'), '{"captured":true}\n\n');
  await writeFile(join(root, 'source.txt'), 'ordinary source  \n');
  git(root, ['add', '.']);
  git(root, ['commit', '-qm', 'Incident-shaped branch content']);
  const before = await snapshot(root);
  const output = cli(root);
  assert.equal(output.code, 1);
  assert.equal(output.output.status, 'whitespace-failed', JSON.stringify(output));
  assert.ok(output.output.paths.some(path => /archive\/.*canary-change\/evidence\/live-packet.json$/.test(path)));
  assert.ok(output.output.paths.includes('source.txt'));
  assert.deepEqual(await snapshot(root), before);
});


const capturedPath = 'openspec/changes/canary-change/evidence/live-packet.json';
async function capturedFixture(t) {
  const root = await fixture(t);
  git(root, ['branch', 'target']);
  await mkdir(join(root, 'openspec/changes/canary-change/evidence'), { recursive: true });
  await writeFile(join(root, capturedPath), '{"captured":true}\n\n');
  git(root, ['add', '.']);
  git(root, ['commit', '-qm', 'Captured output']);
  return root;
}
test('explicit captured evidence preserves bytes and exposes raw failure in JSON and ordinary CLI', async t => {
  const root = await capturedFixture(t);
  const before = await snapshot(root);
  const run = cli(root, ['--preserved-evidence', capturedPath]);
  assert.equal(run.code, 0, JSON.stringify(run));
  const whitespace = run.output.whitespace;
  assert.ok(whitespace.checks.some(check => check.status === 2));
  assert.ok(whitespace.findings.every(finding => finding.disposition === 'preserved-evidence'));
  assert.equal(whitespace.proofs[0].sourceBlob, git(root, ['rev-parse', `HEAD:${capturedPath}`]));
  assert.equal(whitespace.proofs[0].sourceBlob, whitespace.proofs[0].destinationBlob);
  const ordinary = spawnSync(process.execPath, [rehearsalCli, '--change', 'canary-change', '--target-ref', 'target', '--preserved-evidence', capturedPath], { cwd: root, encoding: 'utf8' });
  assert.equal(ordinary.status, 0);
  assert.match(ordinary.stdout, /preserved-evidence/);
  assert.match(ordinary.stdout, /new blank line at EOF/);
  assert.deepEqual(await snapshot(root), before);
});
test('invalid evidence claims fail closed even without raw whitespace findings', async t => {
  const root = await capturedFixture(t);
  for (const path of ['source.txt', capturedPath + '.missing', capturedPath.replace('/evidence/', '/evidence/../evidence/')]) {
    assert.equal(cli(root, ['--preserved-evidence', path]).output.status, 'setup-failed');
  }
  assert.equal(cli(root, ['--preserved-evidence', capturedPath, '--preserved-evidence', capturedPath]).output.status, 'setup-failed');
  await writeFile(join(root, capturedPath), '{"captured":false}\n');
  const before = await snapshot(root);
  const changed = cli(root, ['--preserved-evidence', capturedPath]);
  assert.equal(changed.output.status, 'setup-failed');
  assert.match(changed.output.detail, /bytes differ/);
  assert.deepEqual(await snapshot(root), before);
  const hash = git(root, ['rev-parse', `HEAD:${capturedPath}`]);
  git(root, ['update-index', '--cacheinfo', `120000,${hash},${capturedPath}`]);
  git(root, ['commit', '-qm', 'Nonregular evidence']);
  assert.equal(cli(root, ['--preserved-evidence', capturedPath]).output.status, 'setup-failed');
});


test('optional EOF correction changes only disposable eligible terminal bytes, refuses ambiguous Markdown boundaries, and digests the original bytes', async t => {
  const root = await fixture(t);
  // One rehearsal covers the eligible spec and the four ambiguous boundaries,
  // which differ only in input: each lives in its own untouched spec.
  const ambiguous = ['hard break  ', '    indented code', '```\ncode\n```', '~~~\ncode'];
  const eligiblePath = 'openspec/specs/untouched/spec.md';
  await mkdir(join(root, 'openspec/specs/untouched'), { recursive: true });
  await writeFile(join(root, eligiblePath), accepted + '\n');
  const ambiguousPaths = [];
  for (const [index, suffix] of ambiguous.entries()) {
    const path = `openspec/specs/ambiguous-${index}/spec.md`;
    ambiguousPaths.push(path);
    await mkdir(join(root, `openspec/specs/ambiguous-${index}`), { recursive: true });
    await writeFile(join(root, path), accepted + '\n' + suffix + '\n\n');
  }
  git(root, ['add', '.']);
  git(root, ['commit', '-qm', 'Surplus spec EOF and meaningful boundaries']);
  const before = await snapshot(root);
  const output = await rehearse(root, 'canary-change', 'HEAD', null, { normalizeSpecEof: true });
  assert.equal(output.status, 'passed', JSON.stringify(output));
  assert.ok(output.corrections.length > 0);
  for (const edit of output.corrections) {
    const original = Buffer.from(edit.original, 'base64');
    const corrected = Buffer.from(edit.corrected, 'base64');
    assert.ok(original.subarray(0, corrected.length).equals(corrected));
    assert.match(original.subarray(corrected.length).toString(), /^\n+$/);
  }
  // EOF correction refuses ambiguous Markdown: hard break, indented code, backtick fence, tilde fence.
  for (const [index, path] of ambiguousPaths.entries()) {
    assert.equal(output.corrections.some(item => item.path === path), false, `no correction for ${JSON.stringify(ambiguous[index])}`);
  }
  // syncedSpecs digests retain bytes before optional EOF normalization.
  const correction = output.corrections.find(item => item.path === eligiblePath);
  assert.ok(correction);
  assert.equal(output.syncedSpecs[eligiblePath], createHash('sha256').update(Buffer.from(correction.original, 'base64')).digest('hex'));
  assert.notEqual(output.syncedSpecs[eligiblePath], createHash('sha256').update(Buffer.from(correction.corrected, 'base64')).digest('hex'));
  assert.deepEqual(await snapshot(root), before);
});

test('EOF retry re-prepares the same roadmap overlay and restores entry state after failure', async t => {
  const root = await roadmapFixture(t);
  git(root, ['branch', 'target']);
  await mkdir(join(root, 'openspec/specs/untouched'), { recursive: true });
  await writeFile(join(root, 'openspec/specs/untouched/spec.md'), accepted + '\n');
  git(root, ['add', '.']);
  git(root, ['commit', '-qm', 'Branch adds surplus spec EOF']);
  const entry = await readFile(join(root, roadmapPath));
  const done = roadmap.replace('Proposed', 'Done');
  await writeFile(join(root, roadmapPath), done);
  const prepared = await roadmapSnapshot(root);
  const first = cli(root, ['--roadmap-file', roadmapPath]);
  assert.equal(first.output.status, 'whitespace-failed', JSON.stringify(first));
  assert.deepEqual(await roadmapSnapshot(root), prepared);
  await writeFile(join(root, roadmapPath), entry);
  const restored = await roadmapSnapshot(root);
  const withoutOverlay = cli(root, ['--roadmap-file', roadmapPath, '--normalize-spec-eof']);
  assert.equal(withoutOverlay.output.status, 'passed', JSON.stringify(withoutOverlay));
  await writeFile(join(root, roadmapPath), done);
  const retryBefore = await roadmapSnapshot(root);
  const retry = cli(root, ['--roadmap-file', roadmapPath, '--normalize-spec-eof']);
  assert.equal(retry.output.status, 'passed', JSON.stringify(retry));
  assert.notEqual(retry.output.whitespace.tree, withoutOverlay.output.whitespace.tree);
  assert.equal(await readFile(join(root, roadmapPath), 'utf8'), done);
  assert.deepEqual(await roadmapSnapshot(root), retryBefore);
  const failed = cli(root, ['--roadmap-file', roadmapPath, '--normalize-spec-eof',
    '--preserved-evidence', 'openspec/changes/canary-change/evidence/missing.json']);
  assert.equal(failed.output.status, 'setup-failed', JSON.stringify(failed));
  await writeFile(join(root, roadmapPath), entry);
  const afterRestore = await roadmapSnapshot(root);
  // Our writes and git status may refresh index stat metadata; compare staged
  // content separately rather than treating that metadata as restoration bytes.
  assert.equal(git(root, ['diff', '--cached']), '');
  assert.deepEqual({ ...afterRestore, index: null }, { ...restored, index: null });
});


test('standalone final checker preserves quarantine and rechecks trusted evidence after later edits', async t => {
  const root = await capturedFixture(t);
  const sourceRef = git(root, ['rev-parse', 'HEAD']);
  const archivePath = 'openspec/changes/archive/2026-01-01-canary-change';
  await mkdir(join(root, 'openspec/changes/archive'), { recursive: true });
  git(root, ['mv', 'openspec/changes/canary-change', archivePath]);
  git(root, ['commit', '-qm', 'Prepared archive']);
  const prepared = git(root, ['rev-parse', 'HEAD']);
  const options = { sourceRef, change: 'canary-change', archivePath, preservedEvidence: [capturedPath] };
  const before = await snapshot(root);
  const output = checkTree(root, prepared, 'target', process.env, options);
  assert.equal(output.status, 'passed', JSON.stringify(output));
  assert.ok(output.whitespace.checks.some(check => check.status === 2));
  assert.deepEqual(await snapshot(root), before);
  await writeFile(join(root, archivePath, 'evidence/live-packet.json'), '{"captured":false}\n');
  git(root, ['add', '.']);
  git(root, ['commit', '-qm', 'Later changed capture']);
  const changed = await snapshot(root);
  assert.equal(checkTree(root, 'HEAD', 'target', process.env, options).status, 'setup-failed');
  assert.deepEqual(await snapshot(root), changed);
});
test('archive destination attributes cannot silently transform preserved evidence', async t => {
  const root = await capturedFixture(t);
  await writeFile(join(root, capturedPath), '{"captured":true}\r\n\r\n');
  await writeFile(join(root, '.gitattributes'), 'openspec/changes/canary-change/evidence/* -text\nopenspec/changes/archive/** text eol=lf\n');
  git(root, ['add', '.']);
  git(root, ['commit', '-qm', 'Different source and destination attributes']);
  const before = await snapshot(root);
  const output = cli(root, ['--preserved-evidence', capturedPath]);
  assert.equal(output.output.status, 'setup-failed', JSON.stringify(output));
  assert.match(output.output.detail, /bytes differ/);
  assert.deepEqual(await snapshot(root), before);
});


