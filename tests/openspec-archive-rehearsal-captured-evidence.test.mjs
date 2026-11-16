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
import { capturedPath, capturedFixture } from './support/rehearsal-roadmap-fixture.mjs';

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
