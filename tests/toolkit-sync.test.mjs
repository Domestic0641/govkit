import assert from 'node:assert/strict';
import { chmod, cp, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import {
  ALREADY_CURRENT_SCHEMA, INSTALL_EXECUTION_SCHEMA, RUNTIME_HELP, assertUniquePaths, canonicalize,
  classify, containedGitEnv, installApply, installAssess, makePlan,
  normalizeRepoPath, parseGithubIdentity, upgradeApply, upgradeAssess,
  verifyInstalledCheckpoint, withOwnedCanary,
} from '../.openspec-kit/bin/toolkit-sync.mjs';

const contract = JSON.parse(await readFile('.openspec-kit/config/toolkit-fingerprints.json', 'utf8'));
const toolkitSyncSource = await readFile('.openspec-kit/bin/toolkit-sync.mjs', 'utf8');
const generatedSkills = ['openspec-apply-change', 'openspec-archive-change', 'openspec-continue-change', 'openspec-explore', 'openspec-ff-change', 'openspec-new-change', 'openspec-propose', 'openspec-sync-specs', 'openspec-update-change', 'openspec-verify-change'];
const customSkills = (await readdir('.agents/skills')).filter((name) => name.startsWith('osgk-')).sort();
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
  await mkdir(join(root, '.openspec-kit/pi'), { recursive: true });
  await cp('.openspec-kit/pi/package', join(root, '.openspec-kit/pi/package'), { recursive: true });
  await cp('.openspec-kit/config/pi-isolated-review-protocol.json', join(root, '.openspec-kit/config/pi-isolated-review-protocol.json'));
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

function checkpoint(root, result, message) {
  for (const path of result.changedPaths) run(root, 'git', 'add', '-A', '--', path);
  const parent = run(root, 'git', 'rev-parse', 'HEAD').trim();
  const stateBlob = result.checkpointCandidates.find(({ path }) => path === '.openspec-kit/install-state.json').blob;
  commitAll(root, message);
  return verifyInstalledCheckpoint({ targetRoot: root, expectedParent: parent, expectedPaths: result.changedPaths, expectedStateBlob: stateBlob });
}

function input(fixture, extra = {}) { return { sourceRoot: fixture.source, targetRoot: fixture.target, assessedAt: '2026-08-09T00:00:00.000Z', canary, topology: { kind: 'direct' }, ...extra }; }

async function withFakeOpenSpec(fixture, action) {
  const previous = { PATH: process.env.PATH, FAKE_SKILL_SOURCE: process.env.FAKE_SKILL_SOURCE };
  process.env.PATH = `${fixture.bin}:${previous.PATH}`; process.env.FAKE_SKILL_SOURCE = fixture.source;
  try { return await action(); } finally { process.env.PATH = previous.PATH; if (previous.FAKE_SKILL_SOURCE === undefined) delete process.env.FAKE_SKILL_SOURCE; else process.env.FAKE_SKILL_SOURCE = previous.FAKE_SKILL_SOURCE; }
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

test('target assessment batches history and blob checks and bounds Git subprocesses', () => {
  assert.match(toolkitSyncSource, /git\(targetRoot, \['log', '--first-parent', '--format=%H',[\s\S]*?STATE_PATH\]\)/u);
  assert.match(toolkitSyncSource, /function treeBlobMap\(root, commit, paths\)[\s\S]*?ls-tree[\s\S]*?assertUniquePaths\(paths\)/u);
  assert.match(toolkitSyncSource, /timeout: GIT_TIMEOUT_MS/u);
  assert.match(toolkitSyncSource, /git-operation-timeout/u);
  assert.doesNotMatch(toolkitSyncSource, /for \(const path of managedPaths[\s\S]*?rev-parse`, `\$\{checkpoint\}:\$\{path\}`/u);
});

test('clean install assessment exposes seconds-scale step timings', async () => {
  const base = await mkdtemp(join(tmpdir(), 'osgk-assessment-timing-')); const fixture = await makeFixture(base); const events = [];
  try {
    await installAssess(input(fixture, { progress(message) { events.push({ message, at: Date.now() }); } }));
    const gaps = events.slice(1).map((event, index) => ({ step: event.message, ms: event.at - events[index].at }));
    const elapsed = events.at(-1).at - events[0].at;
    assert.ok(elapsed < 10_000, `target assessment took ${elapsed}ms: ${JSON.stringify(gaps)}`);
  } finally { await rm(base, { recursive: true, force: true }); }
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

test('engine lifecycle covers install, upgrade, and already-current once', async () => {
  const base = await mkdtemp(join(tmpdir(), 'osgk-engine-lifecycle-'));
  try {
    const fixture = await makeFixture(base);
    const removedSkill = join(fixture.source, '.agents/skills/osgk-toolkit-sync/SKILL.md');
    await mkdir(join(removedSkill, '..'), { recursive: true }); await writeFile(removedSkill, 'legacy direct sync skill\n'); commitAll(fixture.source, 'source with legacy direct sync skill');
    await withFakeOpenSpec(fixture, async () => {
      const installPlan = await installAssess(input(fixture));
      checkpoint(fixture.target, await installApply({ ...input(fixture), executionPlanId: installPlan.executionPlanId, publicPlanId: installPlan.publicPlanId }), 'install kit');
      await assert.rejects(() => installAssess(input(fixture)), /target-requires-upgrade/);
      assert.equal(await readFile(join(fixture.target, '.agents/skills/osgk-toolkit-sync/SKILL.md'), 'utf8'), 'legacy direct sync skill\n');
      await rm(join(fixture.source, '.agents/skills/osgk-toolkit-sync'), { recursive: true }); await writeFile(join(fixture.source, '.openspec-kit/GOVERNANCE.md'), 'release two\n'); commitAll(fixture.source, 'release two without direct sync skill');
      const upgradePlan = await upgradeAssess(input(fixture, { assessedAt: '2026-08-10T00:00:00.000Z' }));
      checkpoint(fixture.target, await upgradeApply({ ...input(fixture, { assessedAt: '2026-08-10T00:00:00.000Z' }), executionPlanId: upgradePlan.executionPlanId, publicPlanId: upgradePlan.publicPlanId }), 'upgrade kit');
      await assert.rejects(() => readFile(join(fixture.target, '.agents/skills/osgk-toolkit-sync/SKILL.md'), 'utf8'), /ENOENT/u);
      const current = await upgradeAssess(input(fixture, { assessedAt: '2026-08-11T00:00:00.000Z' }));
      assert.deepEqual({ schema: current.schema, status: current.status }, { schema: ALREADY_CURRENT_SCHEMA, status: 'already-current' });
    });
  } finally { await rm(base, { recursive: true, force: true }); }
});

test('clean install preserves a tracked project AGENTS.md as the exact managed-block prefix', async () => {
  const base = await mkdtemp(join(tmpdir(), 'osgk-existing-agents-'));
  try {
    for (const [name, original] of [['newline', '# Project\n\nKeep this.\n'], ['no-newline', '# Project'], ['unicode', '# Projet café — 財務\n'], ['sections', '# Project\n\n## Build\n\nKeep.\n\n## Test\n\nKeep.\n']]) {
      const fixture = await makeFixture(join(base, name)); await writeFile(join(fixture.target, 'AGENTS.md'), original); commitAll(fixture.target, `tracked agents ${name}`);
      await withFakeOpenSpec(fixture, async () => {
        const plan = await installAssess(input(fixture));
        const block = (await readFile(join(fixture.source, '.openspec-kit/templates/agents-block.md'), 'utf8')).trimEnd();
        const expected = `${original}${original.endsWith('\n') ? '' : '\n'}${block}\n`;
        const managedBlockInput = { status: 'tracked-project-input', blob: run(fixture.target, 'git', 'rev-parse', 'HEAD:AGENTS.md').trim(), resultSha256: createHash('sha256').update(Buffer.from(expected, 'utf8')).digest('hex') };
        assert.deepEqual(plan.executionPayload.managedBlockInput, managedBlockInput);
        assert.deepEqual(plan.executionPayload.operations.find(({ id }) => id === 'managed-block').privateInput, managedBlockInput);
        assert.equal(plan.publicPayload.managedBlockInput, undefined);
        assert.equal(plan.publicPayload.operations.find(({ id }) => id === 'managed-block').privateInput, undefined);
        const result = await installApply({ ...input(fixture), executionPlanId: plan.executionPlanId, publicPlanId: plan.publicPlanId }); checkpoint(fixture.target, result, 'install with project agents');
        assert.equal(await readFile(join(fixture.target, 'AGENTS.md'), 'utf8'), expected);
        const state = JSON.parse(await readFile(join(fixture.target, '.openspec-kit/install-state.json'), 'utf8')); assert.equal(state.managedBlockInput, undefined);
      });
    }
  } finally { await rm(base, { recursive: true, force: true }); }
});

test('tracked AGENTS.md exception does not admit markers, links, transforms, or other collisions', async () => {
  const base = await mkdtemp(join(tmpdir(), 'osgk-existing-agents-refusal-'));
  try {
    for (const [name, content] of [['begin', '<!-- BEGIN OPENSPEC GOVERNANCE KIT -->\n'], ['end', '<!-- END OPENSPEC GOVERNANCE KIT -->\n']]) {
      const fixture = await makeFixture(join(base, name)); await writeFile(join(fixture.target, 'AGENTS.md'), content); commitAll(fixture.target, name);
      await assert.rejects(() => installAssess(input(fixture)), /managed-block-ambiguous/);
    }
    const linked = await makeFixture(join(base, 'linked')); await symlink('README.md', join(linked.target, 'AGENTS.md')); commitAll(linked.target, 'linked agents'); await assert.rejects(() => installAssess(input(linked)), /unsafe-managed-entry/);
    const collision = await makeFixture(join(base, 'collision')); await mkdir(join(collision.target, 'openspec'), { recursive: true }); await writeFile(join(collision.target, 'openspec/config.yaml'), 'project: true\n'); commitAll(collision.target, 'config collision'); await assert.rejects(() => installAssess(input(collision)), /install-collision/);
  } finally { await rm(base, { recursive: true, force: true }); }
});

test('engine worktree boundary preserves the primary checkout', async () => {
  const base = await mkdtemp(join(tmpdir(), 'osgk-engine-worktree-'));
  try {
    const fixture = await makeFixture(base); const baseline = run(fixture.target, 'git', 'rev-parse', 'HEAD').trim();
    const topology = { kind: 'worktree', root: fixture.worktree, branch: 'refs/heads/codex/toolkit-test' };
    await withFakeOpenSpec(fixture, async () => {
      const plan = await installAssess(input(fixture, { topology }));
      const result = await installApply({ ...input(fixture, { topology }), executionPlanId: plan.executionPlanId, publicPlanId: plan.publicPlanId });
      checkpoint(fixture.worktree, result, 'install in worktree');
    });
    assert.equal(run(fixture.target, 'git', 'rev-parse', 'HEAD').trim(), baseline);
    assert.equal(run(fixture.target, 'git', 'status', '--porcelain=v1'), '');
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
    const projectPrefix = '# Project rules\n\n  preserve this spacing  \n'; const projectSuffix = '\n\nProject suffix without newline';
    const predecessorBlock = (await readFile(join(target, 'AGENTS.md'), 'utf8')).trimEnd();
    await writeFile(join(target, 'AGENTS.md'), `${projectPrefix}${predecessorBlock}${projectSuffix}`); commitAll(target, 'project-owned root instructions');
    await writeFile(join(source, '.openspec-kit/templates/agents-block.md'), '<!-- BEGIN OPENSPEC GOVERNANCE KIT -->\nfixture release two\n<!-- END OPENSPEC GOVERNANCE KIT -->\n');
    await writeFile(join(source, '.openspec-kit/config/toolkit-release-evidence.json'), `${JSON.stringify({ schema: 'toolkit-release-evidence/v1', v1: [{ publicPlanId, sourceCommit: predecessorSource, baseline, resultCheckpoint, resultTree, pathSetContract: 'v1-distribution-plus-generated-and-state', evidence: 'fixture' }] }, null, 2)}\n`); commitAll(source, 'incoming release evidence');
    await withFakeOpenSpec(fixture, async () => { const plan = await upgradeAssess(input(fixture)); assert.equal(plan.executionPayload.predecessor.stateSchema, 'toolkit-installation-state/v1'); });
    await writeFile(join(source, '.openspec-kit/config/toolkit-release-evidence.json'), '{"schema":"toolkit-release-evidence/v1","v1":[]}\n'); commitAll(source, 'remove predecessor evidence');
    await withFakeOpenSpec(fixture, async () => assert.rejects(() => upgradeAssess(input(fixture)), /v1-authoritative-evidence-missing/));
    await writeFile(join(source, '.openspec-kit/config/toolkit-release-evidence.json'), `${JSON.stringify({ schema: 'toolkit-release-evidence/v1', v1: [{ publicPlanId, sourceCommit: predecessorSource, baseline, resultCheckpoint, resultTree, pathSetContract: 'v1-distribution-plus-generated-and-state', evidence: 'fixture' }] }, null, 2)}\n`); commitAll(source, 'restore predecessor evidence');
    await writeFile(join(target, '.openspec-kit/GOVERNANCE.md'), 'local divergence\n'); commitAll(target, 'managed drift');
    await withFakeOpenSpec(fixture, async () => assert.rejects(() => upgradeAssess(input(fixture)), /managed-surface-drift/));
    await cp(join(source, '.openspec-kit/GOVERNANCE.md'), join(target, '.openspec-kit/GOVERNANCE.md')); commitAll(target, 'restore managed surface');
    await writeFile(join(target, 'AGENTS.md'), `${projectPrefix}${predecessorBlock}`); commitAll(target, 'v1 end marker at eof');
    await withFakeOpenSpec(fixture, async () => {
      const plan = await upgradeAssess(input(fixture)); const result = await upgradeApply({ ...input(fixture), executionPlanId: plan.executionPlanId, publicPlanId: plan.publicPlanId }); checkpoint(target, result, 'upgrade v1 fixture');
      const incomingBlock = (await readFile(join(source, '.openspec-kit/templates/agents-block.md'), 'utf8')).trimEnd();
      assert.equal(await readFile(join(target, 'AGENTS.md'), 'utf8'), `${projectPrefix}${incomingBlock}`);
      assert.equal((await upgradeAssess(input(fixture))).status, 'already-current');
    });
  } finally { await rm(base, { recursive: true, force: true }); }
});

test('v2 upgrade preserves surrounding AGENTS bytes and rejects boundary or replay drift', async () => {
  const base = await mkdtemp(join(tmpdir(), 'osgk-upgrade-v2-agents-'));
  try {
    const fixture = await makeFixture(base);
    await withFakeOpenSpec(fixture, async () => {
      const installPlan = await installAssess(input(fixture)); checkpoint(fixture.target, await installApply({ ...input(fixture), executionPlanId: installPlan.executionPlanId, publicPlanId: installPlan.publicPlanId }), 'install v2 fixture');
      const oldBlock = (await readFile(join(fixture.source, '.openspec-kit/templates/agents-block.md'), 'utf8')).trimEnd();
      const prefix = '# Project\n\n\tkeep tab\n'; const suffix = '\n  trailing project text'; const projectAgents = `${prefix}${oldBlock}${suffix}`;
      await writeFile(join(fixture.target, 'AGENTS.md'), projectAgents); commitAll(fixture.target, 'project instructions after install');
      await writeFile(join(fixture.source, '.openspec-kit/templates/agents-block.md'), '<!-- BEGIN OPENSPEC GOVERNANCE KIT -->\nfixture release two\n<!-- END OPENSPEC GOVERNANCE KIT -->\n'); commitAll(fixture.source, 'release two');
      await writeFile(join(fixture.source, '.agents/skills/osgk-change-execute/SKILL.md'), 'osgk-change-execute release two\n'); commitAll(fixture.source, 'release two projected skill');

      const stalePlan = await upgradeAssess(input(fixture));
      await writeFile(join(fixture.target, 'AGENTS.md'), `${prefix}new project byte\n${oldBlock}${suffix}`); commitAll(fixture.target, 'change after assessment');
      await assert.rejects(() => upgradeApply({ ...input(fixture), executionPlanId: stalePlan.executionPlanId, publicPlanId: stalePlan.publicPlanId }), /plan-drift/);

      await writeFile(join(fixture.target, 'AGENTS.md'), projectAgents); commitAll(fixture.target, 'restore assessed project bytes');
      const plan = await upgradeAssess(input(fixture)); const result = await upgradeApply({ ...input(fixture), executionPlanId: plan.executionPlanId, publicPlanId: plan.publicPlanId }); checkpoint(fixture.target, result, 'upgrade v2 fixture');
      let newBlock = (await readFile(join(fixture.source, '.openspec-kit/templates/agents-block.md'), 'utf8')).trimEnd(); const upgraded = `${prefix}${newBlock}${suffix}`;
      assert.equal(await readFile(join(fixture.target, 'AGENTS.md'), 'utf8'), upgraded);
      assert.equal((await upgradeAssess(input(fixture))).status, 'already-current');

      const projectionPath = join(fixture.target, '.agents/skills/osgk-change-execute/SKILL.md'); const projection = await readFile(projectionPath, 'utf8');
      await writeFile(projectionPath, `${projection}drift\n`); commitAll(fixture.target, 'projected skill drift'); await assert.rejects(() => upgradeAssess(input(fixture)), /managed-surface-drift/);
      await writeFile(projectionPath, projection); commitAll(fixture.target, 'restore projected skill');

      await writeFile(join(fixture.target, 'AGENTS.md'), `${prefix}${newBlock}`); commitAll(fixture.target, 'v2 end marker at eof');
      await writeFile(join(fixture.source, '.openspec-kit/templates/agents-block.md'), '<!-- BEGIN OPENSPEC GOVERNANCE KIT -->\nfixture release three\n<!-- END OPENSPEC GOVERNANCE KIT -->\n'); commitAll(fixture.source, 'release three');
      const eofPlan = await upgradeAssess(input(fixture)); const eofResult = await upgradeApply({ ...input(fixture), executionPlanId: eofPlan.executionPlanId, publicPlanId: eofPlan.publicPlanId }); checkpoint(fixture.target, eofResult, 'upgrade v2 eof fixture');
      newBlock = (await readFile(join(fixture.source, '.openspec-kit/templates/agents-block.md'), 'utf8')).trimEnd(); assert.equal(await readFile(join(fixture.target, 'AGENTS.md'), 'utf8'), `${prefix}${newBlock}`);
      assert.equal((await upgradeAssess(input(fixture))).status, 'already-current');

      const publicPlanPath = join(fixture.target, '.openspec-kit/install-public-plan.json'); const publicPlan = await readFile(publicPlanPath, 'utf8');
      await writeFile(publicPlanPath, '{}\n'); commitAll(fixture.target, 'public plan drift'); await assert.rejects(() => upgradeAssess(input(fixture)), /public-plan-mismatch/);
      await writeFile(publicPlanPath, publicPlan); commitAll(fixture.target, 'restore public plan');
      const statePath = join(fixture.target, '.openspec-kit/install-state.json'); const state = await readFile(statePath, 'utf8');
      await writeFile(statePath, '{}\n'); commitAll(fixture.target, 'state drift'); await assert.rejects(() => upgradeAssess(input(fixture)), /unsupported-installed-state/);
      await writeFile(statePath, state); commitAll(fixture.target, 'restore state');

      const begin = '<!-- BEGIN OPENSPEC GOVERNANCE KIT -->'; const end = '<!-- END OPENSPEC GOVERNANCE KIT -->';
      for (const [name, invalid] of [['missing', `${prefix}${suffix}`], ['duplicate', `${prefix}${newBlock}\n${newBlock}`], ['reversed', `${prefix}${end}\n${begin}${suffix}`], ['stray-end', `${prefix}${end}\n${newBlock}`], ['malformed', `${prefix}${begin}\nfixture release three${suffix}`]]) {
        await writeFile(join(fixture.target, 'AGENTS.md'), invalid); commitAll(fixture.target, `${name} managed markers`);
        await assert.rejects(() => upgradeAssess(input(fixture)), /managed-block-ambiguous/);
      }
      await writeFile(join(fixture.target, 'AGENTS.md'), `${prefix}${newBlock.replace('release three', 'locally changed')}${suffix}`); commitAll(fixture.target, 'changed managed block');
      await assert.rejects(() => upgradeAssess(input(fixture)), /managed-block-drift/);
    });
  } finally { await rm(base, { recursive: true, force: true }); }
});

test('v2 recognition accepts one linear rebased checkpoint and rejects unsafe equivalence', async () => {
  const base = await mkdtemp(join(tmpdir(), 'osgk-upgrade-v2-rebase-'));
  async function rebased(name, prepareGap = async () => {}) {
    const fixture = await makeFixture(join(base, name));
    await withFakeOpenSpec(fixture, async () => {
      const plan = await installAssess(input(fixture));
      checkpoint(fixture.target, await installApply({ ...input(fixture), executionPlanId: plan.executionPlanId, publicPlanId: plan.publicPlanId }), 'install v2 checkpoint');
    });
    const original = run(fixture.target, 'git', 'rev-parse', 'HEAD').trim();
    const appliedFrom = run(fixture.target, 'git', 'rev-parse', 'HEAD^').trim();
    run(fixture.target, 'git', 'reset', '--hard', '-q', appliedFrom);
    await prepareGap(fixture, original);
    run(fixture.target, 'git', 'cherry-pick', original);
    await writeFile(join(fixture.source, '.openspec-kit/GOVERNANCE.md'), 'release after rebase\n');
    commitAll(fixture.source, 'release after rebase');
    return { fixture, original, appliedFrom, rebased: run(fixture.target, 'git', 'rev-parse', 'HEAD').trim() };
  }
  async function rebasedRemoval(name) {
    const fixture = await makeFixture(join(base, name));
    await writeFile(join(fixture.source, '.openspec-kit/REMOVED.md'), 'managed before removal\n'); commitAll(fixture.source, 'source with managed removal candidate');
    await withFakeOpenSpec(fixture, async () => {
      const installPlan = await installAssess(input(fixture));
      checkpoint(fixture.target, await installApply({ ...input(fixture), executionPlanId: installPlan.executionPlanId, publicPlanId: installPlan.publicPlanId }), 'install before managed removal');
      await rm(join(fixture.source, '.openspec-kit/REMOVED.md')); await writeFile(join(fixture.source, '.openspec-kit/GOVERNANCE.md'), 'release removes managed path\n'); commitAll(fixture.source, 'source removes managed path');
      const upgradePlan = await upgradeAssess(input(fixture));
      checkpoint(fixture.target, await upgradeApply({ ...input(fixture), executionPlanId: upgradePlan.executionPlanId, publicPlanId: upgradePlan.publicPlanId }), 'upgrade removes managed path');
    });
    const original = run(fixture.target, 'git', 'rev-parse', 'HEAD').trim();
    const appliedFrom = run(fixture.target, 'git', 'rev-parse', 'HEAD^').trim();
    run(fixture.target, 'git', 'reset', '--hard', '-q', appliedFrom);
    await writeFile(join(fixture.target, '.openspec-kit/REMOVED.md'), 'intervening managed rewrite\n'); commitAll(fixture.target, 'rewrite path scheduled for removal');
    await writeFile(join(fixture.target, '.openspec-kit/REMOVED.md'), 'managed before removal\n'); commitAll(fixture.target, 'restore path scheduled for removal');
    run(fixture.target, 'git', 'cherry-pick', original);
    await writeFile(join(fixture.source, '.openspec-kit/GOVERNANCE.md'), 'release after removal replay\n'); commitAll(fixture.source, 'release after removal replay');
    return fixture;
  }
  try {
    const valid = await rebased('valid', async ({ target }) => { await writeFile(join(target, 'PRODUCT.md'), 'project\n'); commitAll(target, 'project work'); });
    await withFakeOpenSpec(valid.fixture, async () => {
      const plan = await upgradeAssess(input(valid.fixture));
      assert.equal(plan.executionPayload.predecessor.resultCheckpoint, valid.rebased);
    });

    const restored = await rebased('restored', async ({ target }) => {
      await mkdir(join(target, '.openspec-kit'), { recursive: true });
      await writeFile(join(target, '.openspec-kit/GOVERNANCE.md'), 'temporary managed change\n'); commitAll(target, 'change managed path');
      await rm(join(target, '.openspec-kit'), { recursive: true }); commitAll(target, 'restore managed absence');
    });
    await withFakeOpenSpec(restored.fixture, async () => assert.rejects(() => upgradeAssess(input(restored.fixture)), /v2-rebase-gap-managed-drift/));

    const removed = await rebasedRemoval('removed');
    await withFakeOpenSpec(removed, async () => assert.rejects(() => upgradeAssess(input(removed)), /v2-rebase-gap-managed-drift/));

    const nonlinear = await rebased('nonlinear', async ({ target }) => {
      run(target, 'git', 'checkout', '-q', '-b', 'side'); await writeFile(join(target, 'SIDE.md'), 'side\n'); commitAll(target, 'side work');
      run(target, 'git', 'checkout', '-q', 'master'); await writeFile(join(target, 'MAIN.md'), 'main\n'); commitAll(target, 'main work');
      run(target, 'git', 'merge', '-q', '--no-ff', 'side', '-m', 'merge project work');
    });
    await withFakeOpenSpec(nonlinear.fixture, async () => assert.rejects(() => upgradeAssess(input(nonlinear.fixture)), /v2-rebase-gap-nonlinear/));

    const wrongIdentity = await rebased('wrong-identity', async ({ target }) => { await writeFile(join(target, 'PRODUCT.md'), 'project\n'); commitAll(target, 'project work'); });
    await writeFile(join(wrongIdentity.fixture.target, '.openspec-kit/GOVERNANCE.md'), 'wrong managed identity\n');
    run(wrongIdentity.fixture.target, 'git', 'add', '.openspec-kit/GOVERNANCE.md'); run(wrongIdentity.fixture.target, 'git', 'commit', '--amend', '-q', '--no-edit');
    await withFakeOpenSpec(wrongIdentity.fixture, async () => assert.rejects(() => upgradeAssess(input(wrongIdentity.fixture)), /v2-checkpoint-missing/));

    const multiple = await rebased('multiple', async ({ target }) => { await writeFile(join(target, 'PRODUCT.md'), 'project\n'); commitAll(target, 'project work'); });
    run(multiple.fixture.target, 'git', 'revert', '--no-edit', multiple.rebased);
    run(multiple.fixture.target, 'git', 'cherry-pick', multiple.original);
    await withFakeOpenSpec(multiple.fixture, async () => assert.rejects(() => upgradeAssess(input(multiple.fixture)), /v2-rebase-gap-managed-drift/));

    const outside = await rebased('outside', async ({ target }) => {
      run(target, 'git', 'checkout', '--orphan', 'rewritten'); run(target, 'git', 'rm', '-q', '-rf', '.');
      await writeFile(join(target, 'PRODUCT.md'), 'unrelated root\n'); commitAll(target, 'unrelated history');
    });
    await withFakeOpenSpec(outside.fixture, async () => assert.rejects(() => upgradeAssess(input(outside.fixture)), /v2-applied-from-outside-bound/));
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
