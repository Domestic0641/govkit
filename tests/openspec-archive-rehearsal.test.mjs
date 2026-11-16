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


test('clean practice archive passes without changing specs, active change, refs, index or objects', async t => {
  const root = await fixture(t);
  // Neither unrelated active nor archived changes belong in the copy.
  await mkdir(join(root, 'openspec/changes/unrelated'), { recursive: true });
  await writeFile(join(root, 'openspec/changes/unrelated/tasks.md'), '- [ ] Pending\n');
  const before = await snapshot(root);
  const output = await rehearse(root, 'canary-change', 'HEAD');
  assert.equal(output.status, 'passed', JSON.stringify(output));
  assert.deepEqual(await snapshot(root), before);
});


test('consistent LF or CR LF change artifacts pass the mixed-ending check', async t => {
  const root = await fixture(t);
  assert.equal((await rehearse(root, 'canary-change', 'HEAD')).status, 'passed');
  const change = join(root, 'openspec/changes/canary-change');
  for (const path of ['proposal.md', 'design.md', 'tasks.md', '.openspec.yaml', 'specs/canary/spec.md']) await writeFile(join(change, path), crlf(await readFile(join(change, path), 'utf8')));
  await commitAll(root, 'CR LF change');
  const output = await rehearse(root, 'canary-change', 'HEAD');
  assert.equal(output.status, 'passed', JSON.stringify(output));
});

test('a mixed change artifact returns archive-blocked with its path and the fix before the practice archive', async t => {
  const root = await fixture(t);
  const change = join(root, 'openspec/changes/canary-change');
  await writeFile(join(change, 'design.md'), crlf(await readFile(join(change, 'design.md'), 'utf8')) + 'tail\n');
  await commitAll(root, 'Mixed artifact');
  const before = await snapshot(root);
  const output = await rehearse(root, 'canary-change', 'HEAD');
  assert.equal(output.status, 'archive-blocked', JSON.stringify(output));
  assert.deepEqual(output.paths, ['openspec/changes/canary-change/design.md']);
  assert.deepEqual(output.detail, { reason: 'mixed-line-endings', fix: mixedFix });
  assert.deepEqual(await snapshot(root), before);
});

test('a CR LF delta merged into an LF accepted spec leaves a consistent result that passes', async t => {
  // Observed: the pinned OpenSpec merge writes the whole synchronized spec with LF endings,
  // so this incident shape does not reach the mixed-ending result with this runtime.
  const root = await fixture(t, crlf(added));
  const out = await mkdtemp(join(tmpdir(), 'osgk-rehearsal-export-'));
  t.after(() => rm(out, { recursive: true, force: true }));
  const output = await rehearseFromRef(root, 'canary-change', 'HEAD', join(out, 'specs'));
  assert.equal(output.status, 'passed', JSON.stringify(output));
  const merged = await readFile(join(out, 'specs', specPath), 'utf8');
  assert.ok(merged.includes('Added behavior') && !merged.includes('\r'));
  assert.equal((await rehearse(root, 'canary-change', 'HEAD')).status, 'passed');
});

test('a mixed synchronized spec returns specs-invalid with its path and the fix', async t => {
  const root = await fixture(t);
  const other = 'openspec/specs/other/spec.md';
  await mkdir(join(root, 'openspec/specs/other'), { recursive: true });
  await writeFile(join(root, other), accepted.replace('canary', 'other') + '\r\n');
  await commitAll(root, 'Unrelated mixed accepted spec');
  const output = await rehearse(root, 'canary-change', 'HEAD');
  assert.equal(output.status, 'specs-invalid', JSON.stringify(output));
  assert.deepEqual(output.paths, [other]);
  assert.deepEqual(output.detail, { reason: 'mixed-line-endings', fix: mixedFix });
});

test('the source-ref rehearsal reports mixed artifacts and mixed synchronized specs the same way', async t => {
  const root = await fixture(t);
  const out = await mkdtemp(join(tmpdir(), 'osgk-rehearsal-export-'));
  t.after(() => rm(out, { recursive: true, force: true }));
  const change = join(root, 'openspec/changes/canary-change');
  await writeFile(join(change, 'tasks.md'), mixedText);
  await commitAll(root, 'Mixed artifact');
  const artifact = await rehearseFromRef(root, 'canary-change', 'HEAD', join(out, 'one'));
  assert.equal(artifact.status, 'archive-blocked', JSON.stringify(artifact));
  assert.deepEqual(artifact.paths, ['openspec/changes/canary-change/tasks.md']);
  assert.deepEqual(artifact.detail, { reason: 'mixed-line-endings', fix: mixedFix });
  await writeFile(join(change, 'tasks.md'), '- [x] 1. Complete\n');
  await mkdir(join(root, 'openspec/specs/other'), { recursive: true });
  await writeFile(join(root, 'openspec/specs/other/spec.md'), accepted.replace('canary', 'other') + '\r\n');
  await commitAll(root, 'Mixed accepted spec');
  const spec = await rehearseFromRef(root, 'canary-change', 'HEAD', join(out, 'two'));
  assert.equal(spec.status, 'specs-invalid', JSON.stringify(spec));
  assert.deepEqual(spec.paths, ['openspec/specs/other/spec.md']);
  assert.deepEqual(spec.detail, { reason: 'mixed-line-endings', fix: mixedFix });
});

test('skip_specs change without a specs folder rehearses to passed', async t => {
  const root = await fixture(t);
  const change = join(root, 'openspec/changes/canary-change');
  await rm(join(change, 'specs'), { recursive: true });
  await writeFile(join(change, '.openspec.yaml'), 'schema: spec-driven\nskip_specs: true\n');
  git(root, ['add', '.']);
  git(root, ['commit', '-qm', 'No-spec change']);
  const before = await snapshot(root);
  const output = await rehearse(root, 'canary-change', 'HEAD');
  assert.equal(output.status, 'passed', JSON.stringify(output));
  assert.deepEqual(output.specCombination.comparisons, []);
  assert.deepEqual(await snapshot(root), before);
});

test('synced spec conflict with T stops without changing the real repository', async t => {
  const root = await fixture(t);
  const base = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '-qb', 'target']);
  await writeFile(join(root, specPath), `${accepted}\n${requirement('Target behavior')}`);
  git(root, ['add', specPath]);
  git(root, ['commit', '-qm', 'Target addition']);
  git(root, ['checkout', '--detach', base]);
  const before = await snapshot(root);
  const output = await rehearse(root, 'canary-change', 'target');
  assert.equal(output.status, 'merge-conflict', JSON.stringify(output));
  assert.ok(output.paths.includes(specPath));
  assert.deepEqual(output.resolution, [{ path: specPath, class: 'judgment' }]);
  assert.equal(output.mechanical, false);
  assert.deepEqual(await snapshot(root), before);
});

test('tree whitespace check reports the spec path and Git line diagnostic', async t => {
  const root = await fixture(t);
  const base = git(root, ['rev-parse', 'HEAD']);
  await writeFile(join(root, specPath), `${accepted}\n`);
  git(root, ['add', specPath]);
  git(root, ['commit', '-qm', 'Craft trailing blank line']);
  const crafted = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '--detach', base]);
  const output = checkTree(root, crafted, base);
  assert.equal(output.status, 'whitespace-failed', JSON.stringify(output));
  assert.deepEqual(output.paths, [specPath]);
  assert.match(output.detail, /spec\.md:\d+: new blank line at EOF/);
});

test('over-length MODIFIED requirement passes change validation but reports specs-invalid', async t => {
  const long = `The system SHALL preserve behavior${' and keep it stable'.repeat(30)}.`;
  const root = await fixture(t, modified.replace('The system SHALL preserve behavior.', long));
  const runtime = resolveRuntime({ root });
  const change = runRuntime(runtime, ['validate', 'canary-change', '--strict'], { cwd: root });
  assert.equal(change.status, 0, change.stdout + change.stderr);
  const before = await snapshot(root);
  const output = await rehearse(root, 'canary-change', 'HEAD');
  assert.equal(output.status, 'specs-invalid', JSON.stringify(output));
  assert.deepEqual(output.paths, [specPath]);
  assert.ok(output.detail.items[0].issues.some(issue => issue.path === 'requirements[0]'));
  assert.deepEqual(await snapshot(root), before);
});

for (const [name, delta, status] of [
  ['scenario loss', modified.split('\n#### Scenario: Second')[0] + '\n', 'archive-blocked'],
  ['changed Purpose', '## Purpose\nDifferent delta purpose.\n\n' + modified, 'archive-warning'],
]) {
  test(`${name} reports ${status} and leaves the real repository unchanged`, async t => {
    const root = await fixture(t, delta);
    const before = await snapshot(root);
    const output = await rehearse(root, 'canary-change', 'HEAD');
    assert.equal(output.status, status, JSON.stringify(output));
    if (status === 'archive-warning') assert.ok(output.detail.archive.warnings.some(value => /delta Purpose ignored/.test(value)));
    assert.deepEqual(await snapshot(root), before);
  });
}



test('forced archive divergence is detected and restored from the accepted commit without repository effects', async t => {
  const root = await fixture(t);
  const source = git(root, ['rev-parse', 'HEAD']);
  const rehearsal = await rehearse(root, 'canary-change', 'HEAD');
  assert.equal(rehearsal.status, 'passed', JSON.stringify(rehearsal));
  const external = await mkdtemp(join(tmpdir(), 'osgk-divergence-'));
  t.after(() => rm(external, { recursive: true, force: true }));
  const saved = join(external, 'rehearsal.json');
  await writeFile(saved, JSON.stringify(rehearsal));
  const archive = runRuntime(resolveRuntime({ root }), ['archive', 'canary-change', '--json', '--yes'], { cwd: root });
  assert.equal(archive.status, 0, archive.stdout + archive.stderr);
  const compare = () => spawnSync(process.execPath, [rehearsalCli, '--change', 'canary-change', '--compare-synced', saved, '--json'], { cwd: root, encoding: 'utf8' });
  const original = await readFile(join(root, specPath));
  assert.equal(rehearsal.syncedSpecs[specPath], createHash('sha256').update(original).digest('hex'));
  let before = await snapshot(root);
  assert.equal(JSON.parse(compare().stdout).status, 'passed');
  assert.deepEqual(await snapshot(root), before);
  await writeFile(join(root, specPath), Buffer.concat([original, Buffer.from('x')]));
  before = await snapshot(root);
  const divergent = compare();
  assert.equal(divergent.status, 1);
  const report = JSON.parse(divergent.stdout);
  assert.equal(report.status, 'archive-divergence');
  assert.deepEqual(report.paths, [specPath]);
  assert.equal(report.detail[0].expected, rehearsal.syncedSpecs[specPath]);
  assert.equal(report.detail[0].actual, createHash('sha256').update(await readFile(join(root, specPath))).digest('hex'));
  assert.deepEqual(await snapshot(root), before);
  const out = join(external, 'specs');
  const restored = spawnSync(process.execPath, [rehearsalCli, '--change', 'canary-change', '--source-ref', source, '--write-specs', out, '--json'], { cwd: root, encoding: 'utf8' });
  assert.equal(restored.status, 0, restored.stdout + restored.stderr);
  const regenerated = JSON.parse(restored.stdout);
  assert.deepEqual(regenerated.syncedSpecs, rehearsal.syncedSpecs);
  assert.deepEqual(await readFile(join(out, specPath)), original);
  assert.deepEqual(await snapshot(root), before);
  await cp(join(out, specPath), join(root, specPath));
  assert.equal((await compareSynced(root, regenerated)).status, 'passed');
  before = await snapshot(root);
  assert.equal((await rehearseFromRef(root, 'canary-change', source, root)).status, 'setup-failed');
  assert.equal((await rehearseFromRef(root, 'canary-change', source, out)).status, 'setup-failed');
  assert.equal((await compareSynced(root, {})).status, 'setup-failed');
  await rm(join(root, specPath));
  const missing = await compareSynced(root, regenerated);
  assert.equal(missing.detail[0].actual, null);
  await cp(join(out, specPath), join(root, specPath));
  assert.deepEqual(await snapshot(root), before);
});

// These real merge trees protect against accidentally treating semantic or
// indentation changes as Completion-owned formatting.
for (const example of [
  { name: 'Markdown trailing tab', path: 'note.md', left: 'same\t\n', right: 'same \n', classification: 'whitespace', rehearse: true },
  { name: 'generated output', path: '.openspec-kit/docs/generated/canary.html', left: 'left\n', right: 'right\n', classification: 'generated' },
  { name: 'accepted spec meaning', path: specPath, left: 'left\n', right: 'right\n', classification: 'judgment' },
  { name: 'Markdown indentation', path: 'note.md', left: ' same\n', right: '  same\n', classification: 'judgment' },
  { name: 'YAML indentation', path: 'note.yaml', left: ' key: value\n', right: '  key: value\n', classification: 'judgment' },
  { name: 'Markdown hard break', path: 'note.md', left: 'same  \n', right: 'same\n', classification: 'judgment', rehearse: true },
  { name: 'captured evidence', path: 'openspec/changes/canary-change/evidence/report.md', left: 'same\t\n', right: 'same \n', classification: 'judgment' },
]) {
  test(`conflict classification: ${example.name}, without repository writes`, async t => {
    const root = await fixture(t);
    await mkdir(join(root, example.path, '..'), { recursive: true });
    await writeFile(join(root, example.path), 'base\n');
    git(root, ['add', '.']);
    git(root, ['commit', '-qm', 'Conflict base']);
    const base = git(root, ['rev-parse', 'HEAD']);
    git(root, ['checkout', '-qb', 'target']);
    await writeFile(join(root, example.path), example.right);
    git(root, ['add', '.']);
    git(root, ['commit', '-qm', 'Target side']);
    git(root, ['checkout', '--detach', base]);
    await writeFile(join(root, example.path), example.left);
    git(root, ['add', '.']);
    git(root, ['commit', '-qm', 'Source side']);
    const before = await snapshot(root);
    const output = checkTree(root, 'HEAD', 'target');
    assert.equal(output.status, 'merge-conflict', JSON.stringify(output));
    assert.deepEqual(output.resolution, [{ path: example.path, class: example.classification }]);
    assert.equal(output.mechanical, example.classification !== 'judgment');
    assert.deepEqual(await snapshot(root), before);
    if (example.rehearse) { // the full rehearsal repeats the classification for one mechanical and one judgment case
      const rehearsal = await rehearse(root, 'canary-change', 'target');
      assert.equal(rehearsal.status, 'merge-conflict', JSON.stringify(rehearsal));
      assert.deepEqual(rehearsal.resolution, output.resolution);
      assert.equal(rehearsal.mechanical, output.mechanical);
      assert.deepEqual(await snapshot(root), before);
    }
  });
}

test('recovery walkthrough preserves A and C across divergence, whitespace and generated integration', async t => {
  const root = await fixture(t);
  const generated = '.openspec-kit/docs/generated/recovery.html';
  await mkdir(join(root, generated, '..'), { recursive: true });
  await writeFile(join(root, generated), 'base\n');
  git(root, ['add', '.']); git(root, ['commit', '-qm', 'Accepted A']);
  const A = git(root, ['rev-parse', 'HEAD']);
  const expected = await rehearse(root, 'canary-change', A);
  assert.equal(expected.status, 'passed');
  const archived = runRuntime(resolveRuntime({ root }), ['archive', 'canary-change', '--json', '--yes'], { cwd: root });
  assert.equal(archived.status, 0, archived.stdout);
  await writeFile(join(root, specPath), (await readFile(join(root, specPath), 'utf8')) + 'divergence');
  assert.equal((await compareSynced(root, expected)).status, 'archive-divergence');
  git(root, ['add', '.']); git(root, ['commit', '-qm', 'Recovery after divergence']);
  const recovery = git(root, ['rev-parse', 'HEAD']);
  git(root, ['merge-base', '--is-ancestor', A, recovery]);
  const outside = await mkdtemp(join(tmpdir(), 'osgk-walkthrough-'));
  t.after(() => rm(outside, { recursive: true, force: true }));
  const restored = await rehearseFromRef(root, 'canary-change', A, join(outside, 'specs'));
  assert.equal(restored.status, 'passed');
  await cp(join(outside, 'specs', specPath), join(root, specPath));
  assert.equal((await compareSynced(root, expected)).status, 'passed');
  const clean = await readFile(join(root, specPath));
  await writeFile(join(root, specPath), Buffer.concat([clean, Buffer.from('\n')]));
  git(root, ['add', '.']); git(root, ['commit', '-qm', 'Recovery after whitespace']);
  await writeFile(join(root, specPath), clean);
  assert.equal((await readFile(join(root, specPath))).toString().replace(/\n+$/, ''), clean.toString().replace(/\n+$/, ''));
  await writeFile(join(root, generated), 'completion\n');
  git(root, ['add', '.']); git(root, ['commit', '-qm', 'Completion C']);
  const C = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '-qb', 'target', A]);
  await writeFile(join(root, generated), 'target\n');
  git(root, ['add', '.']); git(root, ['commit', '-qm', 'Concurrent generated output']);
  const T = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '--detach', C]);
  git(root, ['commit', '--allow-empty', '-qm', 'Recovery above C']);
  const aboveC = git(root, ['rev-parse', 'HEAD']);
  const classified = checkTree(root, aboveC, T, process.env, { sourceRef: A });
  assert.equal(classified.status, 'merge-conflict');
  assert.deepEqual(classified.resolution, [{ path: generated, class: 'generated' }]);
  assert.equal(classified.mechanical, true);
  const merge = spawnSync('git', ['merge', '--no-commit', '--no-ff', T], { cwd: root });
  assert.equal(merge.status, 1);
  // This fixture's deterministic generator has one fixed projection. Production
  // generation and --check are covered by the existing catalog checks.
  await writeFile(join(root, generated), 'regenerated\n');
  git(root, ['add', generated]); git(root, ['commit', '-qm', 'Mechanical generated merge']);
  git(root, ['merge-base', '--is-ancestor', C, 'HEAD']);
  git(root, ['merge-base', '--is-ancestor', recovery, 'HEAD']);
  assert.equal(checkTree(root, 'HEAD', T, process.env, { sourceRef: A }).status, 'passed');
  assert.equal(git(root, ['rev-list', '--first-parent', '--merges', `${A}..HEAD`]).split('\n').filter(Boolean).length, 1);
  git(root, ['diff', '--check']);
});

test('judgment conflict leaves recovery lineage unmerged', async t => {
  const root = await fixture(t);
  const A = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '-qb', 'target']);
  await writeFile(join(root, specPath), accepted.replace('preserve behavior.', 'preserve target behavior.'));
  git(root, ['add', '.']); git(root, ['commit', '-qm', 'Target meaning']);
  git(root, ['checkout', '--detach', A]);
  await writeFile(join(root, specPath), accepted.replace('preserve behavior.', 'preserve source behavior.'));
  git(root, ['add', '.']); git(root, ['commit', '-qm', 'Recovery meaning']);
  const before = await snapshot(root);
  const output = checkTree(root, 'HEAD', 'target');
  assert.equal(output.status, 'merge-conflict');
  assert.deepEqual(output.resolution, [{ path: specPath, class: 'judgment' }]);
  assert.equal(output.mechanical, false);
  assert.deepEqual(await snapshot(root), before);
  assert.equal(git(root, ['rev-list', '--first-parent', '--merges', `${A}..HEAD`]), '');
});


test('post-merge divergence restoration preserves target spec truth against saved rehearsal', async t => {
  const root = await fixture(t);
  const generated = '.openspec-kit/docs/generated/prearchive.html';
  await mkdir(join(root, generated, '..'), { recursive: true });
  await writeFile(join(root, generated), 'base\n');
  git(root, ['add', '.']); git(root, ['commit', '-qm', 'Common base']);
  const base = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '-qb', 'target']);
  const targetSpec = accepted.replace('preserve behavior.', 'preserve target behavior.');
  await writeFile(join(root, specPath), targetSpec);
  await writeFile(join(root, generated), 'target\n');
  git(root, ['add', '.']); git(root, ['commit', '-qm', 'Target spec truth and projection']);
  const T = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '--detach', base]);
  await writeFile(join(root, generated), 'accepted\n');
  git(root, ['add', '.']); git(root, ['commit', '-qm', 'Accepted A']);
  const A = git(root, ['rev-parse', 'HEAD']);
  const conflict = await rehearse(root, 'canary-change', T);
  assert.equal(conflict.status, 'merge-conflict', JSON.stringify(conflict));
  assert.deepEqual(conflict.resolution, [{ path: generated, class: 'generated' }]);
  assert.equal(conflict.mechanical, true);
  assert.equal(spawnSync('git', ['merge', '--no-commit', '--no-ff', T], { cwd: root }).status, 1);
  // A fixed projection stands in for generation, as in the recovery walkthrough.
  await writeFile(join(root, generated), 'regenerated\n');
  git(root, ['add', generated]); git(root, ['commit', '-qm', 'Verified pre-archive merge']);
  const P = git(root, ['rev-parse', 'HEAD']);
  assert.equal(checkTree(root, P, T).status, 'passed');
  const rehearsal = await rehearse(root, 'canary-change', T);
  assert.equal(rehearsal.status, 'passed', JSON.stringify(rehearsal));
  const outside = await mkdtemp(join(tmpdir(), 'osgk-merged-restoration-'));
  t.after(() => rm(outside, { recursive: true, force: true }));
  const saved = join(outside, 'rehearsal.json');
  await writeFile(saved, JSON.stringify(rehearsal));
  const archive = runRuntime(resolveRuntime({ root }), ['archive', 'canary-change', '--json', '--yes'], { cwd: root });
  assert.equal(archive.status, 0, archive.stdout + archive.stderr);
  await writeFile(join(root, specPath), (await readFile(join(root, specPath), 'utf8')) + 'x');
  const compare = () => spawnSync(process.execPath, [rehearsalCli, '--change', 'canary-change', '--compare-synced', saved, '--json'], { cwd: root, encoding: 'utf8' });
  assert.equal(JSON.parse(compare().stdout).status, 'archive-divergence');
  for (const [source, expected] of [[P, 'passed'], [A, 'archive-divergence']]) {
    const out = join(outside, source);
    const restored = spawnSync(process.execPath, [rehearsalCli, '--change', 'canary-change', '--source-ref', source, '--write-specs', out, '--json'], { cwd: root, encoding: 'utf8' });
    assert.equal(restored.status, 0, restored.stdout + restored.stderr);
    await cp(join(out, specPath), join(root, specPath));
    assert.equal(JSON.parse(compare().stdout).status, expected);
    const bytes = await readFile(join(root, specPath), 'utf8');
    assert.equal(bytes.includes('preserve target behavior.'), source === P);
    assert.ok(bytes.includes('### Requirement: Added behavior'));
  }
});

for (const mode of ['different requirements', 'same requirement', 'clean merge wrong result']) {
  test(`spec combination: ${mode}`, async t => {
    const baseSpec = `${accepted}\n${requirement('Independent behavior')}`;
    const delta = '## MODIFIED Requirements\n\n' + accepted.split('## Requirements\n\n')[1].replace('SHALL preserve behavior.', 'SHALL preserve changed behavior.');
    const root = await fixture(t, delta);
    await writeFile(join(root, specPath), baseSpec);
    git(root, ['add', specPath]);
    git(root, ['commit', '-qm', 'Two accepted requirements']);
    const base = git(root, ['rev-parse', 'HEAD']);
    git(root, ['checkout', '-qb', 'target']);
    const targetSpec = mode === 'different requirements'
      ? baseSpec.replace('SHALL add behavior.', 'SHALL add independent behavior.')
      : mode === 'same requirement'
        ? baseSpec.replace('SHALL preserve behavior.', 'SHALL preserve target behavior.')
        : baseSpec.replace('- **THEN** preserve', '- **THEN** preserve target');
    await writeFile(join(root, specPath), targetSpec);
    git(root, ['add', specPath]);
    git(root, ['commit', '-qm', 'Moved target']);
    git(root, ['checkout', '--detach', base]);
    const before = await snapshot(root);
    const output = await rehearse(root, 'canary-change', 'target');
    if (mode === 'different requirements') {
      assert.equal(output.status, 'passed', JSON.stringify(output));
      assert.equal(output.specCombination.status, 'passed');
      assert.deepEqual(output.specCombination.comparisons.map(item => item.path), [specPath]);
    } else if (mode === 'same requirement') {
      assert.equal(output.status, 'merge-conflict', JSON.stringify(output));
      assert.equal(output.mechanical, false);
      assert.ok(output.paths.includes(specPath));
    } else {
      assert.equal(output.status, 'spec-combination-mismatch', JSON.stringify(output));
      assert.deepEqual(output.paths, [specPath]);
      assert.match(output.detail[0].merged, /^[a-f0-9]{64}$/);
      assert.match(output.detail[0].expected, /^[a-f0-9]{64}$/);
      assert.notEqual(output.detail[0].merged, output.detail[0].expected);
    }
    assert.deepEqual(await snapshot(root), before);
  });
}

test('spec combination: comparison archive failure identifies its phase', async t => {
  const root = await fixture(t, modified);
  const base = git(root, ['rev-parse', 'HEAD']);
  git(root, ['checkout', '-qb', 'target']);
  await writeFile(join(root, specPath), accepted.replace('### Requirement: Existing behavior', '### Requirement: Renamed on target'));
  git(root, ['add', specPath]); git(root, ['commit', '-qm', 'Rename target requirement']);
  git(root, ['checkout', '--detach', base]);
  const output = await rehearse(root, 'canary-change', 'target');
  assert.equal(output.status, 'archive-blocked', JSON.stringify(output));
  assert.deepEqual(output.specCombination, { status: 'archive-blocked', phase: 'comparison-archive' });
});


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

const passingCheck = 'version: 1\ncommand: [node, -e, process.exit(0)]\n';
const failingCheck = 'version: 1\ncommand: [node, -e, process.exit(7)]\n';
async function declaredFixture(t, declaration) {
  const root = await fixture(t);
  if (declaration) {
    await mkdir(join(root, '.osgk'), { recursive: true });
    await writeFile(join(root, '.osgk/integration-check.yaml'), declaration);
    await commitAll(root, 'Declared check');
  }
  return root;
}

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
