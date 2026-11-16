import './support/git-isolation.mjs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdtemp, mkdir, readdir, readFile, rm, writeFile, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { checkTree, rehearse, compareSynced, rehearseFromRef } from '../.openspec-kit/bin/openspec-archive-rehearsal.mjs';
import { resolveRuntime, runRuntime } from '../.openspec-kit/lib/openspec-runtime/index.mjs';
import { specPath, accepted, requirement, added, modified, git, fixture, bytes, snapshot, crlf, mixedFix, mixedText, commitAll, rehearsalCli, cli, prepareArchive } from './support/rehearsal-fixture.mjs';
import { roadmapPath, roadmap, roadmapFixture, roadmapSnapshot, capturedPath, capturedFixture } from './support/rehearsal-roadmap-fixture.mjs';
import { passingCheck, failingCheck, declaredFixture } from './support/rehearsal-declared-fixture.mjs';

test('explicit captured evidence preserves bytes and exposes raw failure in the ordinary CLI output, which is the JSON report', async t => {
  const root = await capturedFixture(t);
  const before = await snapshot(root);
  // With findings the ordinary output is the JSON report, so one run covers both views.
  const ordinary = spawnSync(process.execPath, [rehearsalCli, '--change', 'canary-change', '--target-ref', 'target', '--preserved-evidence', capturedPath], { cwd: root, encoding: 'utf8' });
  assert.equal(ordinary.status, 0, ordinary.stdout + ordinary.stderr);
  assert.match(ordinary.stdout, /preserved-evidence/);
  assert.match(ordinary.stdout, /new blank line at EOF/);
  const whitespace = JSON.parse(ordinary.stdout).whitespace;
  assert.ok(whitespace.checks.some(check => check.status === 2));
  assert.ok(whitespace.findings.every(finding => finding.disposition === 'preserved-evidence'));
  assert.equal(whitespace.proofs[0].sourceBlob, git(root, ['rev-parse', `HEAD:${capturedPath}`]));
  assert.equal(whitespace.proofs[0].sourceBlob, whitespace.proofs[0].destinationBlob);
  assert.deepEqual(await snapshot(root), before);
});

test('optional EOF correction changes only disposable eligible terminal bytes, refuses ambiguous Markdown boundaries, and digests the original bytes; CR LF change artifacts pass', async t => {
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
  // The change artifacts are consistently CR LF, which the mixed-ending check accepts (the LF case is the clean practice test).
  const change = join(root, 'openspec/changes/canary-change');
  for (const path of ['proposal.md', 'design.md', 'tasks.md', '.openspec.yaml', 'specs/canary/spec.md']) await writeFile(join(change, path), crlf(await readFile(join(change, path), 'utf8')));
  git(root, ['add', '.']);
  git(root, ['commit', '-qm', 'Surplus spec EOF, meaningful boundaries and CR LF change']);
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
