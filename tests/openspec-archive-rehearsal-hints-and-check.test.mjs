import './support/git-isolation.mjs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdtemp, mkdir, readdir, readFile, rm, writeFile, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { specPath, accepted, requirement, added, modified, git, fixture, bytes, snapshot, crlf, mixedFix, mixedText, commitAll, rehearsalCli, cli } from './support/rehearsal-fixture.mjs';
import test from 'node:test';
import { checkTree, rehearse, compareSynced, rehearseFromRef } from '../.openspec-kit/bin/openspec-archive-rehearsal.mjs';
import { resolveRuntime, runRuntime } from '../.openspec-kit/lib/openspec-runtime/index.mjs';
import { passingCheck, failingCheck, declaredFixture } from './support/rehearsal-declared-fixture.mjs';

test('whitespace hints: blocking findings name captured evidence, correctable specs and change Markdown, and delivery defects are not hinted', async t => {
  const root = await fixture(t, modified.replace('The system SHALL preserve behavior.', 'The system SHALL preserve behavior.\t'));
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
  const before = await snapshot(root);
  // Blocking whitespace hints distinguish captured evidence, correctable specs and delivery defects.
  const bare = cli(root);
  assert.equal(bare.code, 1);
  assert.equal(bare.output.status, 'whitespace-failed');
  const findings = bare.output.whitespace.findings;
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
  const qualified = cli(root, ['--preserved-evidence', capture, '--preserved-evidence', source('evidence/notes.md')]);
  assert.equal(qualified.code, 1);
  assert.equal(qualified.output.status, 'whitespace-failed');
  for (const suffix of ['/evidence/install-tty.log', '/evidence/notes.md']) {
    const own = qualified.output.whitespace.findings.filter(item => item.path.endsWith(suffix));
    assert.ok(own.length && own.every(item => item.disposition === 'preserved-evidence' && item.hint === undefined), suffix);
  }
  assert.deepEqual(await snapshot(root), before);
});

test('opt-in pre-archive check reports the merged tree, T and digests, and a failure leaves the change unarchived', async t => {
  let root = await declaredFixture(t, passingCheck);
  const treeBefore = git(root, ['rev-parse', 'HEAD^{tree}']);
  let output = await rehearse(root, 'canary-change', 'HEAD', null, { runIntegrationCheck: true });
  assert.equal(output.status, 'passed', JSON.stringify(output.integrationCheck));
  assert.equal(output.integrationCheck.status, 'pass');
  assert.equal(output.integrationCheck.treeId, output.whitespace.tree);
  assert.equal(output.integrationCheck.targetCommit, git(root, ['rev-parse', 'HEAD']));
  assert.equal(output.integrationCheck.runs.length, 1);
  assert.equal(output.integrationCheck.runs[0].status, 'pass');
  assert.equal(output.integrationCheck.runs[0].declarationFrom, git(root, ['rev-parse', 'HEAD']));
  assert.equal(output.integrationCheck.runs[0].declarationDigest, createHash('sha256').update(passingCheck).digest('hex'));
  // Without the flag the output is unchanged and nothing runs.
  const plain = await rehearse(root, 'canary-change', 'HEAD');
  assert.equal(plain.status, 'passed');
  assert.equal('integrationCheck' in plain, false);
  // The pass is on the merged tree, not the change branch's own tree.
  assert.notEqual(output.integrationCheck.treeId, treeBefore);

  root = await declaredFixture(t, failingCheck);
  output = await rehearse(root, 'canary-change', 'HEAD', null, { runIntegrationCheck: true });
  assert.equal(output.status, 'integration-check-failed', JSON.stringify(output.integrationCheck));
  assert.deepEqual(output.paths, []);
  assert.equal(output.integrationCheck.status, 'fail');
  assert.equal(output.integrationCheck.runs[0].record.exitCode, 7);
  assert.equal(output.integrationCheck.treeId, output.whitespace.tree);

  root = await declaredFixture(t, null);
  output = await rehearse(root, 'canary-change', 'HEAD', null, { runIntegrationCheck: true });
  assert.equal(output.status, 'passed');
  assert.equal(output.integrationCheck.status, 'none-declared');
  assert.equal(output.integrationCheck.runs.length, 1);

  // An earlier practice failure returns unchanged and runs no declared command.
  root = await declaredFixture(t, failingCheck);
  const change = join(root, 'openspec/changes/canary-change');
  await writeFile(join(change, 'design.md'), crlf(await readFile(join(change, 'design.md'), 'utf8')) + 'tail\n');
  await commitAll(root, 'Mixed artifact');
  output = await rehearse(root, 'canary-change', 'HEAD', null, { runIntegrationCheck: true });
  assert.equal(output.status, 'archive-blocked', JSON.stringify(output));
  assert.equal('integrationCheck' in output, false);
});

test('the checked tree is the merged tree when T is ahead and the real repository gains nothing', async t => {
  const root = await fixture(t);
  await mkdir(join(root, 'scripts'), { recursive: true });
  await writeFile(join(root, 'scripts/check.mjs'), "import {existsSync} from 'node:fs';\nif (!existsSync('target-only.txt')) process.exit(9);\n");
  await mkdir(join(root, '.osgk'), { recursive: true });
  await writeFile(join(root, '.osgk/integration-check.yaml'), 'version: 1\ncommand: [node, scripts/check.mjs]\n');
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
  assert.deepEqual(await snapshot(root), before);
  assert.equal(git(root, ['worktree', 'list']).split('\n').filter(Boolean).length, 1);
  assert.deepEqual(await readdir(join(root, '.git/worktrees')).catch(error => error.code === 'ENOENT' ? [] : Promise.reject(error)), []);
});
