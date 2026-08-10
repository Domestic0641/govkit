import assert from 'node:assert/strict';
import { chmod, cp, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import {
  ALREADY_CURRENT_SCHEMA, ASSESSMENT_SCHEMA, INSTALL_EXECUTION_SCHEMA, PUBLIC_PLAN_PATH, RUNTIME_HELP,
  STATE_SCHEMA, UPGRADE_EXECUTION_SCHEMA, assertUniquePaths, canonicalize,
  classify, containedGitEnv, installApply, installAssess, makePlan,
  normalizeRepoPath, parseGithubIdentity, upgradeApply, upgradeAssess,
  verifyInstalledCheckpoint, withOwnedCanary,
} from '../.openspec-kit/bin/toolkit-sync.mjs';

const contract = JSON.parse(await readFile('.openspec-kit/config/toolkit-fingerprints.json', 'utf8'));
const generatedSkills = ['openspec-apply-change', 'openspec-archive-change', 'openspec-continue-change', 'openspec-explore', 'openspec-ff-change', 'openspec-new-change', 'openspec-propose', 'openspec-sync-specs', 'openspec-update-change', 'openspec-verify-change'];
const customSkills = ['osgk-change-complete', 'osgk-change-execute', 'osgk-change-initiate', 'osgk-change-review', 'osgk-change-update', 'osgk-manage-documentation', 'osgk-plan-review', 'osgk-roadmap-develop', 'osgk-toolkit-sync'];
const canary = { schema: 'toolkit-generation-canary/v1', result: 'passed', generatedSkills, userConfigurationUnchanged: true, cleanup: 'removed' };

function run(cwd, ...args) { return execFileSync(args.shift(), args, { cwd, encoding: 'utf8', env: { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null' } }); }
function commitAll(root, message = 'fixture') { run(root, 'git', 'add', '-A'); run(root, 'git', 'commit', '-q', '-m', message); return run(root, 'git', 'rev-parse', 'HEAD').trim(); }
async function initRepo(root, remote = null) {
  await mkdir(root, { recursive: true }); run(root, 'git', 'init', '-q'); run(root, 'git', 'config', 'user.name', 'Toolkit Test'); run(root, 'git', 'config', 'user.email', 'toolkit@example.invalid');
  if (remote) run(root, 'git', 'remote', 'add', 'origin', remote);
}

async function writePreflight(root, ok = true) {
  const value = ok ? { ok: true, status: 'ready', version: '1.8.0', requiredVersion: '1.8.0', packageIdentity: '@fission-ai/openspec@1.8.0', doctor: { healthy: true, status: [] }, schema: { name: 'spec-driven', source: 'package', artifacts: ['proposal', 'specs', 'design', 'tasks'] }, templates: { proposal: { source: 'package' }, specs: { source: 'package' }, design: { source: 'package' }, tasks: { source: 'package' } } } : { ok: false, status: 'blocked' };
  await mkdir(join(root, '.openspec-kit/bin'), { recursive: true });
  await writeFile(join(root, '.openspec-kit/bin/openspec-preflight.mjs'), `const hostile=['GIT_CONFIG_PARAMETERS','GIT_DIR','GIT_WORK_TREE','GIT_COMMON_DIR','GIT_NAMESPACE','GIT_REPLACE_REF_BASE','GIT_OBJECT_DIRECTORY'].filter((key)=>process.env[key]); if(hostile.length){process.stderr.write(JSON.stringify({ok:false,status:'hostile-git-env',hostile}));process.exit(91)} process.stdout.write(${JSON.stringify(JSON.stringify(value))}); process.exitCode=${ok ? 0 : 1};\n`);
}

async function makeSource(root) {
  await initRepo(root, 'https://github.com/Domestic0641/openspec-governance-kit.git');
  await mkdir(join(root, '.openspec-kit/config/openspec-generation/openspec'), { recursive: true }); await mkdir(join(root, '.openspec-kit/templates'), { recursive: true });
  await cp('.openspec-kit/config/openspec-compatibility.json', join(root, '.openspec-kit/config/openspec-compatibility.json'));
  await cp('.openspec-kit/config/toolkit-fingerprints.json', join(root, '.openspec-kit/config/toolkit-fingerprints.json'));
  await writeFile(join(root, '.openspec-kit/config/toolkit-release-evidence.json'), '{"schema":"toolkit-release-evidence/v1","v1":[]}\n');
  await writeFile(join(root, '.openspec-kit/config/openspec-generation/openspec/config.json'), '{}\n');
  await writeFile(join(root, '.openspec-kit/distribution.txt'), '.openspec-kit/\n.agents/skills/osgk-*/\n');
  await writeFile(join(root, '.openspec-kit/GOVERNANCE.md'), 'release one\n');
  await writeFile(join(root, '.openspec-kit/templates/agents-block.md'), '<!-- BEGIN OPENSPEC GOVERNANCE KIT -->\nfixture\n<!-- END OPENSPEC GOVERNANCE KIT -->\n');
  await mkdir(join(root, 'openspec'), { recursive: true }); await writeFile(join(root, 'openspec/config.yaml'), 'schema: spec-driven\n');
  await writePreflight(root);
  for (const skill of [...generatedSkills, ...customSkills]) { await mkdir(join(root, '.agents/skills', skill), { recursive: true }); await writeFile(join(root, '.agents/skills', skill, 'SKILL.md'), `${skill}\n`); }
  await writeFile(join(root, '.agents/skills/.openspec-target'), 'codex\n');
  return commitAll(root, 'source release one');
}

async function makeFakeOpenSpec(bin) {
  await mkdir(bin, { recursive: true }); const executable = join(bin, 'openspec');
  await writeFile(executable, `#!/bin/sh\nif [ -n "\${GIT_CONFIG_PARAMETERS:-}" ] || [ -n "\${GIT_DIR:-}" ] || [ -n "\${GIT_WORK_TREE:-}" ] || [ -n "\${GIT_COMMON_DIR:-}" ] || [ -n "\${GIT_NAMESPACE:-}" ]; then exit 92; fi\nif [ "$FAKE_OPENSPEC_FAIL" = 1 ]; then exit 23; fi\nif [ "$1" = init ]; then target="$2"; else for arg do target="$arg"; done; fi\nmkdir -p "$target/.agents/skills" "$target/openspec"\nrm -rf "$target/.agents/skills"/openspec-*\ncp -R "$FAKE_SKILL_SOURCE"/.agents/skills/openspec-* "$target/.agents/skills/"\ncp "$FAKE_SKILL_SOURCE/.agents/skills/.openspec-target" "$target/.agents/skills/.openspec-target"\nif [ "$FAKE_OPENSPEC_EXTRA" = 1 ]; then mkdir -p "$target/.agents/skills/openspec-extra"; printf 'extra\\n' > "$target/.agents/skills/openspec-extra/SKILL.md"; fi\ncp "$FAKE_SKILL_SOURCE/openspec/config.yaml" "$target/openspec/config.yaml"\n`);
  await chmod(executable, 0o755);
}

async function makeFixture(base, remote = null) {
  const source = join(base, 'source'); const target = join(base, 'target'); const bin = join(base, 'bin'); const worktree = join(base, 'optional');
  await makeSource(source); await initRepo(target, remote); await writeFile(join(target, 'README.md'), 'product\n'); commitAll(target, 'target baseline'); await makeFakeOpenSpec(bin);
  return { source, target, bin, worktree };
}

function input(fixture, extra = {}) { return { sourceRoot: fixture.source, targetRoot: fixture.target, sourceChange: 'add-toolkit-upgrade', assessedAt: '2026-08-09T00:00:00.000Z', canary, topology: { kind: 'direct' }, ...extra }; }

async function withFakeOpenSpec(fixture, action) {
  const previous = { PATH: process.env.PATH, FAKE_SKILL_SOURCE: process.env.FAKE_SKILL_SOURCE };
  process.env.PATH = `${fixture.bin}:${previous.PATH}`; process.env.FAKE_SKILL_SOURCE = fixture.source;
  try { return await action(); } finally { process.env.PATH = previous.PATH; if (previous.FAKE_SKILL_SOURCE === undefined) delete process.env.FAKE_SKILL_SOURCE; else process.env.FAKE_SKILL_SOURCE = previous.FAKE_SKILL_SOURCE; }
}

function checkpoint(root, result, message) {
  for (const path of result.changedPaths) run(root, 'git', 'add', '-A', '--', path);
  for (const { path, blob } of result.checkpointCandidates) assert.equal(run(root, 'git', 'ls-files', '--stage', '--', path).split(/\s+/u)[1] ?? null, blob);
  const parent = run(root, 'git', 'rev-parse', 'HEAD').trim(); const expectedStateBlob = result.checkpointCandidates.find(({ path }) => path === '.openspec-kit/install-state.json').blob;
  commitAll(root, message);
  const verified = verifyInstalledCheckpoint({ targetRoot: root, expectedParent: parent, expectedPaths: result.changedPaths, expectedStateBlob });
  assert.throws(() => verifyInstalledCheckpoint({ targetRoot: root, expectedParent: '0'.repeat(40), expectedPaths: result.changedPaths, expectedStateBlob }), /checkpoint-verification-failed/);
  return verified;
}

test('canonical GitHub identity accepts only credential-free literal transports', () => {
  for (const remote of ['https://github.com/a/b.git', 'git@github.com:a/b.git', 'ssh://git@github.com/a/b.git']) assert.equal(parseGithubIdentity(remote), 'a/b');
  for (const remote of ['https://token@github.com/a/b.git', 'ssh://root@github.com/a/b', 'ssh://git@github.com:222/a/b', '/private/repo', 'https://github.com/a/b?token=x']) assert.throws(() => parseGithubIdentity(remote), /unsafe-repository-identity/);
  assert.throws(() => parseGithubIdentity('https://github.com/other/source.git', 'source'), /untrusted-source/);
});

test('classifier keeps only valid current state on the upgrade route', () => {
  assert.equal(classify(contract, {}).class, 'clean-install');
  assert.equal(classify(contract, { 'current-state': true, 'kit-governance': true, 'managed-agents': true }).class, 'current-installation');
  for (const observations of [{ 'legacy-state': true }, { 'kit-governance': true }, { malformed: true }, { 'generic-governance': true }]) assert.notEqual(classify(contract, observations).class, 'current-installation');
});

test('v2 plans are canonical and public plans exclude roots, refs, and local-only path identity', () => {
  const execution = { schema: INSTALL_EXECUTION_SCHEMA, assessedAt: '2026-08-09T00:00:00.000Z', source: { identityClass: 'github', identity: 'Domestic0641/openspec-governance-kit', commit: 'a', tree: 'b', privateRoot: 'file:///source' }, target: { identityClass: 'local-only', commit: 'c', tree: 'd', privateRoot: 'file:///private', privateBranch: 'secret' }, classifier: {}, operations: [{ id: 'payload', paths: ['x'], privateRoot: 'file:///private', privateRef: 'refs/heads/customer' }], runtime: {}, selectedTools: ['codex'], repositoryRoots: ['.agents/skills'], customSkillNames: ['osgk-x'], generatedSkillNames: ['openspec-x'], topology: { kind: 'worktree', privateRoot: 'file:///work', privateRef: 'refs/heads/customer' }, validation: [], checkpoint: {}, recovery: [] };
  const first = makePlan(execution); const second = makePlan(structuredClone(execution));
  assert.equal(first.executionPlanId, second.executionPlanId); assert.equal(first.publicPlanId, second.publicPlanId); assert.equal(first.publicPayload.target.identityClass, 'local-only');
  assert.equal(first.publicPayload.target.privateRoot, undefined); assert.equal(first.publicPayload.operations[0].privateRef, undefined); assert.deepEqual(first.publicPayload.topology, { kind: 'worktree' });
  assert.equal(canonicalize({ b: 1, a: 2 }), '{"a":2,"b":1}');
});

test('paths, canary cleanup, runtime help, and inherited Git containment fail closed', async () => {
  assert.equal(normalizeRepoPath('.agents/skills'), '.agents/skills');
  for (const path of ['../x', '/x', 'a\\b', `cafe\u0301`]) assert.throws(() => normalizeRepoPath(path), /ambiguous-path/);
  assert.throws(() => assertUniquePaths(['A/x', 'a/x']), /path-collision/);
  const parent = await mkdtemp(join(tmpdir(), 'osgk-parent-'));
  try { await withOwnedCanary(parent, async (root) => mkdir(join(root, 'generated'))); await assert.rejects(() => withOwnedCanary(parent, async (root) => { await rm(root, { recursive: true }); await symlink(parent, root); }), /canary-identity-changed/); } finally { await rm(parent, { recursive: true, force: true }); }
  assert.equal(RUNTIME_HELP, 'npm install --global @fission-ai/openspec@1.8.0');
  const old = process.env.GIT_DIR; process.env.GIT_DIR = '/tmp/hostile'; try { assert.equal(containedGitEnv().GIT_DIR, undefined); } finally { old === undefined ? delete process.env.GIT_DIR : process.env.GIT_DIR = old; }
});

test('new local-only and existing GitHub targets assess and install directly without remote mutation', async () => {
  for (const remote of [null, 'https://github.com/example/project.git']) {
    const base = await mkdtemp(join(tmpdir(), 'osgk-install-'));
    try {
      const fixture = await makeFixture(base, remote); const beforeRemotes = run(fixture.target, 'git', 'remote', '-v');
      await withFakeOpenSpec(fixture, async () => {
        const plan = await installAssess(input(fixture)); assert.equal(plan.executionPayload.target.identityClass, remote ? 'github' : 'local-only'); assert.equal(plan.executionPayload.topology.kind, 'direct');
        const result = await installApply({ ...input(fixture), executionPlanId: plan.executionPlanId, publicPlanId: plan.publicPlanId });
        assert.equal(result.installedState.schema, STATE_SCHEMA); assert.equal(result.checkpointRequired, true); assert.ok(result.changedPaths.includes(PUBLIC_PLAN_PATH)); checkpoint(fixture.target, result, 'install kit');
      });
      assert.equal(run(fixture.target, 'git', 'remote', '-v'), beforeRemotes);
    } finally { await rm(base, { recursive: true, force: true }); }
  }
});

test('optional worktree topology is explicit and preserves the original checkout', async () => {
  const base = await mkdtemp(join(tmpdir(), 'osgk-worktree-'));
  try {
    const fixture = await makeFixture(base); const baseline = run(fixture.target, 'git', 'rev-parse', 'HEAD').trim(); const topology = { kind: 'worktree', root: fixture.worktree, branch: 'refs/heads/codex/toolkit-test' };
    await withFakeOpenSpec(fixture, async () => {
      const plan = await installAssess(input(fixture, { topology })); assert.equal(plan.publicPayload.topology.kind, 'worktree'); assert.equal(plan.publicPayload.topology.privateRef, undefined);
      const result = await installApply({ ...input(fixture, { topology }), executionPlanId: plan.executionPlanId, publicPlanId: plan.publicPlanId }); assert.ok(result.completedOperations.includes('worktree-create')); checkpoint(fixture.worktree, result, 'install in worktree');
    });
    assert.equal(run(fixture.target, 'git', 'rev-parse', 'HEAD').trim(), baseline); assert.equal(run(fixture.target, 'git', 'status', '--porcelain=v1'), '');
  } finally { await rm(base, { recursive: true, force: true }); }
});

test('v2 recognized-current upgrade uses a bounded manifest, leaves product sentinel unread, replays, and permits later project commits', async () => {
  const base = await mkdtemp(join(tmpdir(), 'osgk-upgrade-v2-'));
  try {
    const fixture = await makeFixture(base); await writeFile(join(fixture.target, '.gitignore'), 'sentinel.bin\n'); commitAll(fixture.target, 'ignore product sentinel'); await writeFile(join(fixture.target, 'sentinel.bin'), 'must not open\n');
    await withFakeOpenSpec(fixture, async () => {
      const installPlan = await installAssess(input(fixture)); const installed = await installApply({ ...input(fixture), executionPlanId: installPlan.executionPlanId, publicPlanId: installPlan.publicPlanId }); checkpoint(fixture.target, installed, 'install kit');
      await chmod(join(fixture.target, 'sentinel.bin'), 0o000);
      await writeFile(join(fixture.source, '.openspec-kit/GOVERNANCE.md'), 'release two\n'); commitAll(fixture.source, 'source release two');
      const upgradePlan = await upgradeAssess(input(fixture, { assessedAt: '2026-08-10T00:00:00.000Z' }));
      assert.equal(upgradePlan.executionPayload.schema, UPGRADE_EXECUTION_SCHEMA); assert.equal(upgradePlan.executionPayload.assessmentManifest.schema, ASSESSMENT_SCHEMA); assert.ok(!upgradePlan.executionPayload.assessmentManifest.content.some(({ path }) => path === 'sentinel.bin'));
      const result = await upgradeApply({ ...input(fixture, { assessedAt: '2026-08-10T00:00:00.000Z' }), executionPlanId: upgradePlan.executionPlanId, publicPlanId: upgradePlan.publicPlanId }); checkpoint(fixture.target, result, 'upgrade kit');
      await chmod(join(fixture.target, 'sentinel.bin'), 0o644); await writeFile(join(fixture.target, 'PROJECT.md'), 'later project work\n'); commitAll(fixture.target, 'later project commit');
      await writeFile(join(fixture.source, '.openspec-kit/GOVERNANCE.md'), 'release three\n'); commitAll(fixture.source, 'source release three');
      const later = await upgradeAssess(input(fixture, { assessedAt: '2026-08-11T00:00:00.000Z' })); assert.equal(later.executionPayload.predecessor.stateSchema, STATE_SCHEMA);
      await writeFile(join(fixture.target, '.openspec-kit/GOVERNANCE.md'), 'local divergence\n'); commitAll(fixture.target, 'diverge managed state'); await writeFile(join(fixture.source, '.openspec-kit/GOVERNANCE.md'), 'release four\n'); commitAll(fixture.source, 'source release four');
      await assert.rejects(() => upgradeAssess(input(fixture, { assessedAt: '2026-08-12T00:00:00.000Z' })), /managed-surface-drift/);
    });
  } finally { await chmod(join(base, 'target/sentinel.bin'), 0o644).catch(() => {}); await rm(base, { recursive: true, force: true }); }
});

test('a fully recognized exact-source v2 installation is already current and invalid source-tree state stays unsupported', async () => {
  const base = await mkdtemp(join(tmpdir(), 'osgk-already-current-'));
  try {
    const fixture = await makeFixture(base);
    await withFakeOpenSpec(fixture, async () => {
      const installPlan = await installAssess(input(fixture));
      const installed = await installApply({ ...input(fixture), executionPlanId: installPlan.executionPlanId, publicPlanId: installPlan.publicPlanId });
      checkpoint(fixture.target, installed, 'install kit');
      const before = { head: run(fixture.target, 'git', 'rev-parse', 'HEAD').trim(), status: run(fixture.target, 'git', 'status', '--porcelain=v1'), tree: run(fixture.target, 'git', 'rev-parse', 'HEAD^{tree}').trim() };
      const current = await upgradeAssess(input(fixture));
      assert.deepEqual({ schema: current.schema, status: current.status }, { schema: ALREADY_CURRENT_SCHEMA, status: 'already-current' });
      assert.equal(current.executionPlanId, undefined); assert.equal(current.publicPlanId, undefined); assert.equal(current.source.commit, run(fixture.source, 'git', 'rev-parse', 'HEAD').trim());
      assert.deepEqual({ head: run(fixture.target, 'git', 'rev-parse', 'HEAD').trim(), status: run(fixture.target, 'git', 'status', '--porcelain=v1'), tree: run(fixture.target, 'git', 'rev-parse', 'HEAD^{tree}').trim() }, before);

      const statePath = join(fixture.target, '.openspec-kit/install-state.json'); const state = JSON.parse(await readFile(statePath, 'utf8')); state.source.tree = '0'.repeat(40); await writeFile(statePath, `${JSON.stringify(state, null, 2)}\n`); run(fixture.target, 'git', 'add', statePath); run(fixture.target, 'git', 'commit', '-q', '--amend', '--no-edit');
      await assert.rejects(() => upgradeAssess(input(fixture)), /public-plan-state-mismatch/);
    });
  } finally { await rm(base, { recursive: true, force: true }); }
});

test('v1 predecessor graph requires authoritative evidence, exact ancestry, and unchanged managed surfaces', async () => {
  const base = await mkdtemp(join(tmpdir(), 'osgk-upgrade-v1-'));
  try {
    const source = join(base, 'source'); const target = join(base, 'target'); const bin = join(base, 'bin'); const fixture = { source, target, bin };
    const predecessorSource = await makeSource(source); await makeFakeOpenSpec(bin); await initRepo(target); await writeFile(join(target, 'README.md'), 'product\n'); const baseline = commitAll(target, 'baseline');
    const sourceFiles = run(source, 'git', 'ls-files', '.openspec-kit', '.agents/skills/osgk-*').trim().split(/\r?\n/u).filter(Boolean);
    for (const path of sourceFiles) { await mkdir(join(target, path, '..'), { recursive: true }); await cp(join(source, path), join(target, path)); }
    for (const skill of generatedSkills) { await mkdir(join(target, '.agents/skills', skill), { recursive: true }); await cp(join(source, '.agents/skills', skill, 'SKILL.md'), join(target, '.agents/skills', skill, 'SKILL.md')); }
    await cp(join(source, '.agents/skills/.openspec-target'), join(target, '.agents/skills/.openspec-target'));
    await cp(join(source, '.openspec-kit/templates/agents-block.md'), join(target, 'AGENTS.md')); await mkdir(join(target, 'openspec'), { recursive: true }); await writeFile(join(target, 'openspec/config.yaml'), 'schema: spec-driven\n');
    const publicPlanId = 'a'.repeat(64); await writeFile(join(target, '.openspec-kit/install-state.json'), `${JSON.stringify({ schema: 'toolkit-installation-state/v1', result: 'success', source: { commit: predecessorSource }, target: { commit: baseline }, publicPlanId }, null, 2)}\n`);
    const resultCheckpoint = commitAll(target, 'v1 install'); const resultTree = run(target, 'git', 'rev-parse', 'HEAD^{tree}').trim();
    const actualPaths = run(target, 'git', 'diff-tree', '--no-commit-id', '--name-only', '-r', resultCheckpoint).split(/\r?\n/u).filter(Boolean).sort();
    const predecessorTracked = run(source, 'git', 'ls-tree', '-r', '--name-only', predecessorSource).split(/\r?\n/u).filter(Boolean);
    const expectedPaths = [...predecessorTracked.filter((path) => path.startsWith('.openspec-kit/') || path.startsWith('.agents/skills/osgk-') || path.startsWith('.agents/skills/openspec-') || path === '.agents/skills/.openspec-target'), 'AGENTS.md', 'openspec/config.yaml', '.openspec-kit/install-state.json'].sort();
    assert.deepEqual(actualPaths, expectedPaths);
    await writeFile(join(source, '.openspec-kit/config/toolkit-release-evidence.json'), `${JSON.stringify({ schema: 'toolkit-release-evidence/v1', v1: [{ publicPlanId, sourceCommit: predecessorSource, baseline, resultCheckpoint, resultTree, pathSetContract: 'v1-distribution-plus-generated-and-state', evidence: 'fixture' }] }, null, 2)}\n`); commitAll(source, 'incoming release evidence');
    await withFakeOpenSpec(fixture, async () => { const plan = await upgradeAssess(input(fixture)); assert.equal(plan.executionPayload.predecessor.stateSchema, 'toolkit-installation-state/v1'); });
    await writeFile(join(source, '.openspec-kit/config/toolkit-release-evidence.json'), '{"schema":"toolkit-release-evidence/v1","v1":[]}\n'); commitAll(source, 'remove predecessor evidence');
    await withFakeOpenSpec(fixture, async () => assert.rejects(() => upgradeAssess(input(fixture)), /v1-authoritative-evidence-missing/));
    await writeFile(join(source, '.openspec-kit/config/toolkit-release-evidence.json'), `${JSON.stringify({ schema: 'toolkit-release-evidence/v1', v1: [{ publicPlanId, sourceCommit: predecessorSource, baseline, resultCheckpoint, resultTree, pathSetContract: 'v1-distribution-plus-generated-and-state', evidence: 'fixture' }] }, null, 2)}\n`); commitAll(source, 'restore predecessor evidence');
    await writeFile(join(target, '.openspec-kit/GOVERNANCE.md'), 'local divergence\n'); commitAll(target, 'managed drift');
    await withFakeOpenSpec(fixture, async () => assert.rejects(() => upgradeAssess(input(fixture)), /managed-surface-drift/));
  } finally { await rm(base, { recursive: true, force: true }); }
});

test('assessment and apply fail closed for unsupported state, drift, unsafe remotes, callbacks, and partial failure', async () => {
  const base = await mkdtemp(join(tmpdir(), 'osgk-refusal-'));
  try {
    const fixture = await makeFixture(base); run(fixture.target, 'git', 'remote', 'add', 'unsafe', 'https://token@github.com/a/b.git');
    await assert.rejects(() => installAssess(input(fixture)), /unsafe-repository-identity/); run(fixture.target, 'git', 'remote', 'remove', 'unsafe');
    const branch = run(fixture.target, 'git', 'branch', '--show-current').trim(); run(fixture.target, 'git', 'checkout', '-q', '--detach'); await assert.rejects(() => installAssess(input(fixture)), /detached-target-head/); run(fixture.target, 'git', 'checkout', '-q', branch);
    run(fixture.target, 'git', 'config', 'core.hooksPath', '.hooks'); await assert.rejects(() => installAssess(input(fixture)), /git-callback-config/); run(fixture.target, 'git', 'config', '--unset', 'core.hooksPath');
    const oldGitDir = process.env.GIT_DIR; process.env.GIT_DIR = join(base, 'hostile-git-dir'); try { await installAssess(input(fixture)); } finally { oldGitDir === undefined ? delete process.env.GIT_DIR : process.env.GIT_DIR = oldGitDir; }
    await withFakeOpenSpec(fixture, async () => {
      const plan = await installAssess(input(fixture)); await writeFile(join(fixture.target, 'DRIFT.md'), 'drift\n'); await assert.rejects(() => installApply({ ...input(fixture), executionPlanId: plan.executionPlanId, publicPlanId: plan.publicPlanId }), /repository-not-clean/); await rm(join(fixture.target, 'DRIFT.md'));
      process.env.FAKE_OPENSPEC_FAIL = '1'; const fresh = await installAssess(input(fixture)); await assert.rejects(() => installApply({ ...input(fixture), executionPlanId: fresh.executionPlanId, publicPlanId: fresh.publicPlanId }), (error) => error.code === 'openspec-setup-failed' && error.missingSuccessfulCheckpoint === true && error.changedPaths.length > 0); delete process.env.FAKE_OPENSPEC_FAIL;
    });
    const unsupported = join(base, 'unsupported'); await initRepo(unsupported); await writeFile(join(unsupported, 'README.md'), 'x\n'); await mkdir(join(unsupported, '.openspec-kit'), { recursive: true }); await writeFile(join(unsupported, '.openspec-kit/install-state.json'), '{"schema":"future/v9"}\n'); commitAll(unsupported, 'unsupported');
    await withFakeOpenSpec({ ...fixture, target: unsupported }, async () => assert.rejects(() => upgradeAssess(input({ ...fixture, target: unsupported })), /unsupported-installed-state/));
    const attributeFixture = await makeFixture(join(base, 'attributes')); await writeFile(join(attributeFixture.target, '.gitattributes'), '*.md filter=unsafe\n'); commitAll(attributeFixture.target, 'unsafe attributes'); await assert.rejects(() => installAssess(input(attributeFixture)), /git-transform-attribute/);
    const replaceFixture = await makeFixture(join(base, 'replace')); await writeFile(join(replaceFixture.target, 'SECOND.md'), 'second\n'); commitAll(replaceFixture.target, 'second'); run(replaceFixture.target, 'git', 'replace', 'HEAD', 'HEAD^'); await assert.rejects(() => installAssess(input(replaceFixture)), /git-replacement-active/);
    const shapeFixture = await makeFixture(join(base, 'shape')); await withFakeOpenSpec(shapeFixture, async () => { const plan = await installAssess(input(shapeFixture)); process.env.FAKE_OPENSPEC_EXTRA = '1'; await assert.rejects(() => installApply({ ...input(shapeFixture), executionPlanId: plan.executionPlanId, publicPlanId: plan.publicPlanId }), /generated-shape-mismatch/); delete process.env.FAKE_OPENSPEC_EXTRA; });
  } finally { delete process.env.FAKE_OPENSPEC_FAIL; delete process.env.FAKE_OPENSPEC_EXTRA; await rm(base, { recursive: true, force: true }); }
});
