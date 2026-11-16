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

test('standalone final checker preserves quarantine and rechecks trusted evidence after later edits', async t => {
  const root = await capturedFixture(t);
  const { sourceRef, archivePath, prepared } = await prepareArchive(root);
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

// The claim validation is in checkTree, which rehearse() and the CLI call with the
// archive destination, so the cases run on a committed stand-in for the archive;
// the two CLI tests above show the same fail-closed result end to end.
test('invalid evidence claims fail closed even without raw whitespace findings', async t => {
  const root = await capturedFixture(t);
  const hash = git(root, ['rev-parse', `HEAD:${capturedPath}`]);
  const { sourceRef, archivePath, prepared } = await prepareArchive(root);
  const claim = (...preservedEvidence) => checkTree(root, prepared, 'target', process.env, { sourceRef, change: 'canary-change', archivePath, preservedEvidence });
  assert.equal(claim(capturedPath).status, 'passed');
  for (const path of ['source.txt', capturedPath + '.missing', capturedPath.replace('/evidence/', '/evidence/../evidence/')]) {
    assert.equal(claim(path).status, 'setup-failed', path);
  }
  assert.match(claim('source.txt').detail, /Invalid preserved evidence source/);
  assert.match(claim(capturedPath + '.missing').detail, /Missing or nonregular/);
  assert.match(claim(capturedPath, capturedPath).detail, /Invalid preserved evidence source/);
  // The archive destination holds different bytes from the trusted source bytes.
  const changedRoot = await capturedFixture(t);
  const changed = await prepareArchive(changedRoot, path => writeFile(join(changedRoot, path, 'evidence/live-packet.json'), '{"captured":false}\n'));
  const before = await snapshot(changedRoot);
  const differs = checkTree(changedRoot, changed.prepared, 'target', process.env, { sourceRef: changed.sourceRef, change: 'canary-change', archivePath: changed.archivePath, preservedEvidence: [capturedPath] });
  assert.equal(differs.status, 'setup-failed');
  assert.match(differs.detail, /bytes differ/);
  assert.deepEqual(await snapshot(changedRoot), before);
  // The trusted source entry is not a regular file.
  git(changedRoot, ['checkout', '-q', '--detach', changed.sourceRef]);
  git(changedRoot, ['update-index', '--cacheinfo', `120000,${hash},${capturedPath}`]);
  git(changedRoot, ['commit', '-qm', 'Nonregular evidence']);
  const nonregular = await prepareArchive(changedRoot);
  const refused = checkTree(changedRoot, nonregular.prepared, 'target', process.env, { sourceRef: nonregular.sourceRef, change: 'canary-change', archivePath: nonregular.archivePath, preservedEvidence: [capturedPath] });
  assert.equal(refused.status, 'setup-failed');
  assert.match(refused.detail, /nonregular/);
});
