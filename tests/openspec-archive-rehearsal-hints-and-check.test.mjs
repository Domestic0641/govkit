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

// The hint logic lives in checkTree, which rehearse() calls on the archived tree, so this
// test runs it on a committed stand-in for the archive (prepareArchive); the roadmap-tracked
// test shows the real CLI emitting a hint end to end.
test('whitespace hints: blocking findings name captured evidence, correctable specs and change Markdown, and delivery defects are not hinted', async t => {
  const tab = 'The system SHALL preserve behavior.\t';
  const root = await fixture(t, modified.replace('The system SHALL preserve behavior.', tab));
  git(root, ['branch', 'target']);
  const capture = 'openspec/changes/canary-change/evidence/install-tty.log';
  const change = join(root, 'openspec/changes/canary-change');
  const source = name => `openspec/changes/canary-change/${name}`;
  await mkdir(join(change, 'evidence'), { recursive: true });
  await writeFile(join(root, capture), 'captured\r\n');
  await writeFile(join(root, 'source.txt'), 'delivery  \n');
  await writeFile(join(change, 'design.md'), `${await readFile(join(change, 'design.md'), 'utf8')}\n`);
  await writeFile(join(change, 'proposal.md'), `${await readFile(join(change, 'proposal.md'), 'utf8')}Trailing spaces.  x\nSpaces.   \n`);
  await writeFile(join(change, 'fence.md'), 'text\n```\ncode\n\n');
  await writeFile(join(change, 'break.md'), 'line  \n\n');
  await writeFile(join(change, 'evidence/notes.md'), 'captured\n\n');
  await commitAll(root, 'Whitespace label inputs');
  // The synchronized spec the archive would write carries the same trailing tab.
  const { sourceRef, archivePath, prepared } = await prepareArchive(root, () => writeFile(join(root, specPath), accepted.replace('The system SHALL preserve behavior.', tab)));
  const before = await snapshot(root);
  const check = (...preservedEvidence) => checkTree(root, prepared, 'target', process.env, { sourceRef, change: 'canary-change', archivePath, preservedEvidence });
  // Blocking whitespace hints distinguish captured evidence, correctable specs and delivery defects.
  const bare = check();
  assert.equal(bare.status, 'whitespace-failed');
  const findings = bare.whitespace.findings;
  assert.deepEqual(findings.find(item => item.path.endsWith('/evidence/install-tty.log')).hint,
    { kind: 'preserved-evidence-candidate', sourcePath: capture });
  assert.deepEqual(findings.find(item => item.path === specPath).hint, { kind: 'completion-correctable' });
  assert.equal(findings.find(item => item.path === 'source.txt').hint, undefined);
  assert.ok(findings.every(item => item.disposition === 'blocking'));
  // Surplus terminal blank lines in change Markdown are correctable; evidence, trailing spaces, fences and hard breaks are not.
  const named = name => findings.filter(item => item.path.endsWith(`/${name}`));
  const eof = name => named(name).find(item => item.message === 'new blank line at EOF.');
  assert.deepEqual(eof('design.md').hint, { kind: 'completion-correctable', sourcePath: source('design.md') });
  assert.equal(named('proposal.md').length, 1);
  assert.equal(named('proposal.md')[0].message, 'trailing whitespace.');
  assert.equal(named('proposal.md')[0].hint, undefined);
  assert.equal(eof('fence.md').hint, undefined);
  assert.equal(eof('break.md').hint, undefined);
  assert.deepEqual(eof('notes.md').hint, { kind: 'preserved-evidence-candidate', sourcePath: source('evidence/notes.md') });
  // Qualified evidence is accepted as preserved and loses its hint.
  const qualified = check(capture, source('evidence/notes.md'));
  assert.equal(qualified.status, 'whitespace-failed');
  for (const suffix of ['/evidence/install-tty.log', '/evidence/notes.md']) {
    const own = qualified.whitespace.findings.filter(item => item.path.endsWith(suffix));
    assert.ok(own.length && own.every(item => item.disposition === 'preserved-evidence' && item.hint === undefined), suffix);
  }
  assert.deepEqual(await snapshot(root), before);
});

test('the checked tree is the merged tree when T is ahead, the declared check reports T and digests, and the real repository gains nothing', async t => {
  const root = await fixture(t);
  await mkdir(join(root, 'scripts'), { recursive: true });
  await writeFile(join(root, 'scripts/check.mjs'), "import {existsSync} from 'node:fs';\nif (!existsSync('target-only.txt')) process.exit(9);\n");
  const declaration = 'version: 1\ncommand: [node, scripts/check.mjs]\n';
  await mkdir(join(root, '.osgk'), { recursive: true });
  await writeFile(join(root, '.osgk/integration-check.yaml'), declaration);
  await commitAll(root, 'Declared check');
  const branchTip = git(root, ['rev-parse', 'HEAD']);
  git(root, ['branch', 'target']);
  git(root, ['checkout', '-q', 'target']);
  await writeFile(join(root, 'target-only.txt'), 'target\n');
  git(root, ['add', 'target-only.txt']);
  git(root, ['commit', '-qm', 'Target ahead']);
  const targetTip = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '-q', 'main']);
  assert.equal(git(root, ['rev-parse', 'HEAD']), branchTip);
  const before = await snapshot(root);
  const output = await rehearse(root, 'canary-change', 'target', null, { runIntegrationCheck: true });
  assert.equal(output.status, 'passed', JSON.stringify(output.integrationCheck));
  // The declared command only passes when T's file is present in the checked tree.
  assert.equal(output.integrationCheck.status, 'pass');
  assert.equal(output.integrationCheck.treeId, output.whitespace.tree);
  assert.equal(output.integrationCheck.targetCommit, targetTip);
  assert.notEqual(output.integrationCheck.treeId, git(root, ['rev-parse', 'HEAD^{tree}']));
  // One run, from T's declaration, whose digest is the declaration's.
  assert.equal(output.integrationCheck.runs.length, 1);
  assert.equal(output.integrationCheck.runs[0].status, 'pass');
  assert.equal(output.integrationCheck.runs[0].declarationFrom, targetTip);
  assert.equal(output.integrationCheck.runs[0].declarationDigest, createHash('sha256').update(declaration).digest('hex'));
  assert.deepEqual(await snapshot(root), before);
  assert.equal(git(root, ['worktree', 'list']).split('\n').filter(Boolean).length, 1);
  assert.deepEqual(await readdir(join(root, '.git/worktrees')).catch(error => error.code === 'ENOENT' ? [] : Promise.reject(error)), []);
});

test('a failing declared check leaves the change unarchived and reports the exit code against the merged tree', async t => {
  const root = await declaredFixture(t, failingCheck);
  const output = await rehearse(root, 'canary-change', 'HEAD', null, { runIntegrationCheck: true });
  assert.equal(output.status, 'integration-check-failed', JSON.stringify(output.integrationCheck));
  assert.deepEqual(output.paths, []);
  assert.equal(output.integrationCheck.status, 'fail');
  assert.equal(output.integrationCheck.runs[0].record.exitCode, 7);
  assert.equal(output.integrationCheck.treeId, output.whitespace.tree);
});
