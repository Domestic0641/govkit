import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

const run = (cwd, command, args = []) => execFileSync(command, args, {
  cwd,
  encoding: 'utf8',
  stdio: ['ignore', 'pipe', 'pipe'],
}).trim();

async function repository() {
  const root = await mkdtemp(join(tmpdir(), 'osgk-lineage-'));
  run(root, 'git', ['init', '-b', 'main']);
  run(root, 'git', ['config', 'user.name', 'OSGK Fixture']);
  run(root, 'git', ['config', 'user.email', 'fixture@example.invalid']);
  await writeFile(join(root, 'base.txt'), 'base\n');
  run(root, 'git', ['add', 'base.txt']);
  run(root, 'git', ['commit', '-m', 'base']);
  return root;
}

test('canonical footer reports branch as location without changing authority', async () => {
  const governance = await readFile('.openspec-kit/GOVERNANCE.md', 'utf8');
  const template = await readFile('.openspec-kit/templates/agents-block.md', 'utf8');
  assert.match(governance, /\*\*Change \/ roadmap:\*\*[\s\S]*\*\*Branch:\*\*[\s\S]*\*\*Checkpoint \/ commit:\*\*/u);
  assert.match(governance, /Re-read the branch at control return/u);
  assert.match(governance, /location only[—;][\s\S]*neither authority nor checkpoint trust/u);
  assert.doesNotMatch(template, /\*\*Branch:\*\*/u, 'the managed entry block invokes Governance instead of copying its footer');
});

test('shared owner contains lineage, reliance, composition, publication, and cleanup contracts', async () => {
  const operations = await readFile('.openspec-kit/standards/operations-and-handoffs.md', 'utf8');
  for (const heading of [
    '## Keep one governed Git lineage',
    '## Preserve relied-upon checkpoints and correct with successors',
    '## Compose two changes without moving either lineage',
    '## Publish, integrate, and close deliberately',
  ]) assert.match(operations, new RegExp(heading.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&'), 'u'));
  assert.match(operations, /git worktree list --porcelain -z/u);
  assert.match(operations, /change\/<change-name>/u);
  assert.match(operations, /Narrating a provisional hash[\s\S]*not reliance/u);
  assert.match(operations, /Substantive review[\s\S]*dependency makes\s+the identity immutable/u);
  assert.match(operations, /refs\/heads\/<branch>:refs\/heads\/<branch>/u);
  assert.match(operations, /\*\*A\*\*[\s\S]*\*\*C\*\*[\s\S]*\*\*T\*\*[\s\S]*\*\*M\*\*/u);
  assert.match(operations, /git worktree prune --dry-run/u);
  assert.match(operations, /never force cleanup/u);
  assert.match(operations, /Git and OpenSpec[\s\S]*live sources/u);
  assert.match(operations, /Do not maintain a registry,[\s\S]*parallel disposition state machine/u);
  assert.doesNotMatch(operations, /`active`, `published`, `acceptance-pending`/u);
  assert.match(operations, /Repository publication\s+policy[\s\S]*project-owned portion of root `AGENTS\.md`/u);
  assert.match(operations, /Policy: <value>/u);
  assert.match(operations, /first governed change after\s+installation/u);
  assert.match(operations, /separately ask whether to write/u);
  assert.match(operations, /later\s+Change Initiate while the declaration remains absent/u);
  assert.doesNotMatch(operations, /existing project-owned policy or\s+configuration surface/u);
});

test('harness adapters separate placement from review semantics and support composition', async () => {
  const adapters = await readFile('.openspec-kit/standards/harness-workspaces.md', 'utf8');
  const profiles = await readFile('.openspec-kit/standards/isolated-agent-profiles.md', 'utf8');
  assert.match(adapters, /Paseo may host either or both/u);
  assert.match(adapters, /Codex and Pi may operate at the same time/u);
  assert.match(adapters, /fresh-session handoff/u);
  assert.match(adapters, /branch-off[\s\S]*checkout-branch/u);
  assert.match(adapters, /never grants lifecycle authority/u);
  assert.match(profiles, /owns semantic profile fields[\s\S]*model-selection authority/u);
});

test('Completion links directly to integration, cleanup, and recovery mechanics', async () => {
  const completion = await readFile('.agents/skills/osgk-change-complete/SKILL.md', 'utf8');
  for (const anchor of [
    '#integrate-accepted-change-checkpoints',
    '#clean-integrated-local-state',
    '#retain-and-report-recovery-state',
  ]) assert.match(completion, new RegExp(anchor, 'u'));
});

test('Change Initiate owns absent publication-policy selection and optional persistence', async () => {
  const initiate = await readFile('.agents/skills/osgk-change-initiate/SKILL.md', 'utf8');
  assert.match(initiate, /#select-a-repository-publication-policy/u);
  assert.match(initiate, /project-owned[\s\S]*root `AGENTS\.md`[\s\S]*Policy: <value>/u);
  assert.match(initiate, /ask which[\s\S]*separately ask whether to persist/u);
  assert.match(initiate, /declined write[\s\S]*later Initiate\s+asks again/u);
  assert.match(initiate, /Do not create an\s+installation flag/u);
});

test('lifecycle consumers remain thin and invoke the canonical owner', async () => {
  const requiredInvocations = new Map([
    ['osgk-change-initiate', /before the first protected plan write/u],
    ['osgk-plan-review', /before fixing the review baseline[\s\S]*before final handoff/u],
    ['osgk-change-update', /detect and resume the exact bound branch and worktree/u],
    ['osgk-change-execute', /distinguish initial[\s\S]*first publication[\s\S]*resumption/u],
    ['osgk-change-review', /same bound branch, worktree, trusted base, and delivered tip/u],
    ['osgk-change-complete', /completion checkpoint \*\*C\*\*[\s\S]*no-fast-forward merge[\s\S]*cleanup procedure/u],
  ]);
  for (const [name, invocation] of requiredInvocations) {
    const skill = await readFile(`.agents/skills/${name}/SKILL.md`, 'utf8');
    assert.match(skill, /operations-and-handoffs\.md#keep-one-governed-git-lineage/u, name);
    assert.match(skill, invocation, `${name} must state its lifecycle-local invocation`);
    assert.doesNotMatch(skill, /git worktree list --porcelain -z/u, name);
  }
});

test('ordinary linked worktree preserves relied checkpoint, successor, merge graph, and cleanup', async t => {
  const root = await repository();
  t.after(() => rm(root, { recursive: true, force: true }));
  const workspace = `${root}-worktree`;
  t.after(() => rm(workspace, { recursive: true, force: true }));
  const base = run(root, 'git', ['rev-parse', 'HEAD']);
  run(root, 'git', ['worktree', 'add', '-b', 'change/example', workspace, base]);
  assert.equal(run(workspace, 'git', ['rev-parse', '--show-toplevel']), workspace);
  assert.notEqual(run(workspace, 'git', ['rev-parse', '--git-common-dir']), '.git');

  await writeFile(join(root, 'unrelated.txt'), 'unrelated dirt\n');
  await writeFile(join(workspace, 'change.txt'), 'reviewed\n');
  run(workspace, 'git', ['add', 'change.txt']);
  run(workspace, 'git', ['commit', '-m', 'execute: reviewed checkpoint']);
  const accepted = run(workspace, 'git', ['rev-parse', 'HEAD']);
  await writeFile(join(workspace, 'change.txt'), 'reviewed\nsuccessor\n');
  run(workspace, 'git', ['add', 'change.txt']);
  run(workspace, 'git', ['commit', '-m', 'execute: linked successor']);
  const completion = run(workspace, 'git', ['rev-parse', 'HEAD']);
  assert.equal(run(workspace, 'git', ['rev-parse', `${completion}^`]), accepted);
  assert.equal(run(root, 'git', ['status', '--porcelain']), '?? unrelated.txt');

  run(root, 'git', ['merge', '--no-ff', '-m', 'merge governed change', completion]);
  const merge = run(root, 'git', ['rev-parse', 'HEAD']);
  assert.equal(run(root, 'git', ['rev-parse', `${merge}^1`]), base);
  assert.equal(run(root, 'git', ['rev-parse', `${merge}^2`]), completion);
  run(root, 'git', ['merge-base', '--is-ancestor', accepted, merge]);
  assert.equal(run(workspace, 'git', ['status', '--porcelain']), '');
  run(root, 'git', ['worktree', 'remove', workspace]);
  run(root, 'git', ['branch', '-d', 'change/example']);
  assert.throws(() => run(root, 'git', ['show-ref', '--verify', 'refs/heads/change/example']));
});

test('pre-reliance HEAD can amend but substantive review receives a successor', async t => {
  const root = await repository();
  t.after(() => rm(root, { recursive: true, force: true }));
  run(root, 'git', ['switch', '-c', 'change/review-boundary']);
  await writeFile(join(root, 'plan.txt'), 'draft\n');
  run(root, 'git', ['add', 'plan.txt']);
  run(root, 'git', ['commit', '-m', 'initiate: provisional plan']);
  const provisional = run(root, 'git', ['rev-parse', 'HEAD']);
  await writeFile(join(root, 'plan.txt'), 'corrected before reliance\n');
  run(root, 'git', ['add', 'plan.txt']);
  run(root, 'git', ['commit', '--amend', '--no-edit']);
  const reviewed = run(root, 'git', ['rev-parse', 'HEAD']);
  assert.notEqual(reviewed, provisional);
  await writeFile(join(root, 'review.txt'), `substantive baseline ${reviewed}\n`);
  run(root, 'git', ['add', 'review.txt']);
  run(root, 'git', ['commit', '-m', 'review: preserve substantive baseline']);
  const successor = run(root, 'git', ['rev-parse', 'HEAD']);
  assert.equal(run(root, 'git', ['rev-parse', `${successor}^`]), reviewed);
  assert.equal(run(root, 'git', ['show', '-s', '--format=%H', reviewed]), reviewed);
});

test('NUL worktree records expose branch, detached, occupied, and common-dir facts', async t => {
  const root = await repository();
  t.after(() => rm(root, { recursive: true, force: true }));
  const attached = `${root}-attached`;
  const detached = `${root}-detached`;
  t.after(() => rm(attached, { recursive: true, force: true }));
  t.after(() => rm(detached, { recursive: true, force: true }));
  run(root, 'git', ['worktree', 'add', '-b', 'change/adopt', attached]);
  run(root, 'git', ['worktree', 'add', '--detach', detached, 'HEAD']);
  const raw = execFileSync('git', ['worktree', 'list', '--porcelain', '-z'], { cwd: attached });
  const fields = raw.toString('utf8').split('\0').filter(Boolean);
  assert.ok(fields.includes(`worktree ${attached}`));
  assert.ok(fields.includes('branch refs/heads/change/adopt'));
  assert.ok(fields.includes(`worktree ${detached}`));
  assert.ok(fields.includes('detached'));
  assert.throws(() => run(root, 'git', ['worktree', 'add', `${root}-duplicate`, 'change/adopt']));
  assert.notEqual(run(attached, 'git', ['rev-parse', '--git-common-dir']), '.git');
});

test('publication uses exact refs, supports remote-only resumption, and refuses divergence', async t => {
  const root = await repository();
  const remote = await mkdtemp(join(tmpdir(), 'osgk-remote-'));
  const resumed = await mkdtemp(join(tmpdir(), 'osgk-resume-'));
  t.after(() => Promise.all([root, remote, resumed].map(path => rm(path, { recursive: true, force: true }))));
  run(remote, 'git', ['init', '--bare']);
  run(root, 'git', ['remote', 'add', 'origin', remote]);
  run(root, 'git', ['switch', '-c', 'change/publish']);
  await writeFile(join(root, 'published.txt'), 'one\n');
  run(root, 'git', ['add', 'published.txt']);
  run(root, 'git', ['commit', '-m', 'execute: publish']);
  const first = run(root, 'git', ['rev-parse', 'HEAD']);
  assert.throws(() => run(root, 'git', ['rev-parse', '--abbrev-ref', '@{upstream}']), 'first publication does not require tracking');
  run(root, 'git', ['push', 'origin', 'refs/heads/change/publish:refs/heads/change/publish']);
  assert.match(run(root, 'git', ['ls-remote', 'origin', 'refs/heads/change/publish']), new RegExp(`^${first}`));
  run(resumed, 'git', ['clone', remote, '.']);
  run(resumed, 'git', ['switch', '-c', 'change/publish', '--track', 'origin/change/publish']);
  assert.equal(run(resumed, 'git', ['rev-parse', 'HEAD']), first);

  run(resumed, 'git', ['config', 'user.name', 'OSGK Fixture']);
  run(resumed, 'git', ['config', 'user.email', 'fixture@example.invalid']);
  await writeFile(join(resumed, 'remote.txt'), 'remote successor\n');
  run(resumed, 'git', ['add', 'remote.txt']);
  run(resumed, 'git', ['commit', '-m', 'remote successor']);
  run(resumed, 'git', ['push', 'origin', 'refs/heads/change/publish:refs/heads/change/publish']);
  await writeFile(join(root, 'local.txt'), 'divergent successor\n');
  run(root, 'git', ['add', 'local.txt']);
  run(root, 'git', ['commit', '-m', 'local successor']);
  assert.throws(() => run(root, 'git', ['push', 'origin', 'refs/heads/change/publish:refs/heads/change/publish']));
});

test('local reliance does not publish and later coherent batches preserve every predecessor', async t => {
  const root = await repository();
  const remote = await mkdtemp(join(tmpdir(), 'osgk-local-reliance-'));
  t.after(() => Promise.all([root, remote].map(path => rm(path, { recursive: true, force: true }))));
  run(remote, 'git', ['init', '--bare']);
  run(root, 'git', ['remote', 'add', 'origin', remote]);
  run(root, 'git', ['switch', '-c', 'change/local-review']);
  await writeFile(join(root, 'review.txt'), 'reviewed locally\n');
  run(root, 'git', ['add', 'review.txt']);
  run(root, 'git', ['commit', '-m', 'execute: reviewed locally']);
  const reviewed = run(root, 'git', ['rev-parse', 'HEAD']);
  assert.equal(run(root, 'git', ['ls-remote', 'origin', 'refs/heads/change/local-review']), '');
  await writeFile(join(root, 'review.txt'), 'reviewed locally\ncorrection batch\n');
  run(root, 'git', ['add', 'review.txt']); run(root, 'git', ['commit', '-m', 'execute: correction batch']);
  const correction = run(root, 'git', ['rev-parse', 'HEAD']);
  await writeFile(join(root, 'acceptance.txt'), 'explicit acceptance\n');
  run(root, 'git', ['add', 'acceptance.txt']); run(root, 'git', ['commit', '-m', 'review: acceptance record']);
  const acceptance = run(root, 'git', ['rev-parse', 'HEAD']);
  assert.equal(run(root, 'git', ['rev-parse', `${correction}^`]), reviewed);
  assert.equal(run(root, 'git', ['rev-parse', `${acceptance}^`]), correction);
  for (const commit of [reviewed, correction, acceptance]) assert.equal(run(root, 'git', ['show', '-s', '--format=%H', commit]), commit);
});

test('composition keeps canonical refs fixed and dirty state blocks ordinary cleanup', async t => {
  const root = await repository();
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeFile(join(root, 'a.txt'), 'A\n'); run(root, 'git', ['add', 'a.txt']); run(root, 'git', ['commit', '-m', 'change A']);
  run(root, 'git', ['branch', 'change/a']);
  run(root, 'git', ['switch', '-c', 'change/b', 'main']);
  await writeFile(join(root, 'b.txt'), 'B\n'); run(root, 'git', ['add', 'b.txt']); run(root, 'git', ['commit', '-m', 'change B']);
  const a = run(root, 'git', ['rev-parse', 'change/a']);
  const b = run(root, 'git', ['rev-parse', 'change/b']);
  const composition = `${root}-composition`;
  t.after(() => rm(composition, { recursive: true, force: true }));
  run(root, 'git', ['worktree', 'add', '--detach', composition, a]);
  run(composition, 'git', ['merge', '--no-commit', '--no-ff', b]);
  assert.equal(await readFile(join(composition, 'a.txt'), 'utf8'), 'A\n');
  assert.equal(await readFile(join(composition, 'b.txt'), 'utf8'), 'B\n');
  assert.equal(run(root, 'git', ['rev-parse', 'change/a']), a);
  assert.equal(run(root, 'git', ['rev-parse', 'change/b']), b);
  await writeFile(join(composition, 'recovery.txt'), 'retain me\n');
  assert.match(run(composition, 'git', ['status', '--porcelain']), /\?\? recovery\.txt/u);
  assert.throws(() => run(root, 'git', ['worktree', 'remove', composition]));
});

test('terminal merge message finalization preserves tree and parents', async t => {
  const root = await repository();
  t.after(() => rm(root, { recursive: true, force: true }));
  run(root, 'git', ['switch', '-c', 'change/terminal']);
  await writeFile(join(root, 'delivery.txt'), 'done\n'); run(root, 'git', ['add', 'delivery.txt']); run(root, 'git', ['commit', '-m', 'execute: delivery']);
  const completion = run(root, 'git', ['rev-parse', 'HEAD']);
  run(root, 'git', ['switch', 'main']); const target = run(root, 'git', ['rev-parse', 'HEAD']);
  run(root, 'git', ['merge', '--no-ff', '-m', 'complete: provisional', completion]);
  const provisional = run(root, 'git', ['rev-parse', 'HEAD']); const tree = run(root, 'git', ['rev-parse', `${provisional}^{tree}`]);
  const parents = run(root, 'git', ['show', '-s', '--format=%P', provisional]);
  run(root, 'git', ['commit', '--amend', '-m', 'complete: integration and cleanup verified']);
  const finalMerge = run(root, 'git', ['rev-parse', 'HEAD']);
  assert.equal(run(root, 'git', ['rev-parse', `${finalMerge}^{tree}`]), tree);
  assert.equal(run(root, 'git', ['show', '-s', '--format=%P', finalMerge]), parents);
  assert.equal(parents, `${target} ${completion}`);
});

test('completion guards retiring paths, recovery ancestry, and exact duplicate normalization', async () => {
  const [operations, completion, planReview] = await Promise.all([
    readFile('.openspec-kit/standards/operations-and-handoffs.md', 'utf8'),
    readFile('.agents/skills/osgk-change-complete/SKILL.md', 'utf8'),
    readFile('openspec/specs/plan-review/spec.md', 'utf8'),
  ]);
  assert.match(operations, /incoming\s+references to the exact retiring active-change path/u);
  assert.match(operations, /Necessary recovery ancestry\s+must be in \*\*C\*\*/u);
  assert.match(completion, /incoming links and\s+executable dependencies to the retiring active-change path/u);
  const cleanup = completion.indexOf("Invoke Operations' cleanup procedure");
  const finalization = completion.indexOf('After cleanup finishes');
  assert.ok(cleanup >= 0 && finalization > cleanup, 'cleanup precedes terminal merge-message finalization');
  const requirement = planReview.match(/### Requirement: Plan Review owns every complete-plan mutation gate[\s\S]*?(?=\n### Requirement:)/u)?.[0] ?? '';
  const titles = [...requirement.matchAll(/^#### Scenario: (.+)$/gmu)].map(([, title]) => title);
  assert.deepEqual(titles, [
    'Modified requirement contains duplicate scenario meaning',
    'Successive plan corrections remain one commit',
    'Published plan checkpoint cannot be amended',
    'First-plan boundary is incomplete',
    'Complete-plan boundary fails after initiation',
    'Preflight fails before reviewer selection',
    'Isolated reviewer exposes a missed eligibility defect',
    'Simple first complete plan arrives',
    'Higher-rigor first complete plan arrives',
    'Bounded Update returns',
    'Update makes the plan effectively new',
    'Plan becomes stable',
    'Delta validation and archive applicability disagree',
    'First complete plan arrives',
  ]);
});

test('guide distinguishes required, recommended, optional, recovery, and tool limits', async () => {
  const guide = await readFile('.openspec-kit/docs/governed-git-lineage.md', 'utf8');
  for (const term of ['Required', 'Recommended', 'Optional', 'GitHub', 'Codex', 'Pi', 'Paseo', 'OSGK', '.worktreeinclude', 'paseo.json']) {
    assert.match(guide, new RegExp(term.replace('.', '\\.'), 'u'));
  }
  assert.match(guide, /local-only[\s\S]*publish-on-reliance[\s\S]*pull-request/u);
  assert.match(guide, /fixture, probe, example, or\s+test application/u);
  assert.match(guide, /worktree prune[\s\S]*not a[\s\S]*substitute/u);
  assert.match(guide, /does not force cleanup/u);
  assert.match(guide, /not an automatic default/u);
  assert.match(guide, /one exact handoff for\s+a fresh session/u);
  assert.match(guide, /## Repository publication policy[\s\S]*Policy: publish-on-reliance/u);
  assert.match(guide, /first governed\s+change after installation/u);
  assert.match(guide, /later Change Initiate asks again/u);
});
