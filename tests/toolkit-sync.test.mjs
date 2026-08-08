import assert from 'node:assert/strict';
import { chmod, cp, mkdtemp, mkdir, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { applyApproved, assess, assertUniquePaths, canonicalize, canonicalSkills, classify, containedGitEnv, FINANCE_BRANCH, FINANCE_WORKTREE, makePlan, normalizeRepoPath, parseGithubIdentity, RUNTIME_HELP, withOwnedCanary } from '../.openspec-kit/bin/toolkit-sync.mjs';

const contract = JSON.parse(await readFile('.openspec-kit/config/toolkit-fingerprints.json', 'utf8'));
const generatedSkills = ['openspec-apply-change', 'openspec-archive-change', 'openspec-continue-change', 'openspec-explore', 'openspec-ff-change', 'openspec-new-change', 'openspec-propose', 'openspec-sync-specs', 'openspec-update-change', 'openspec-verify-change'];
const customSkills = ['osgk-change-complete', 'osgk-change-execute', 'osgk-change-initiate', 'osgk-change-review', 'osgk-change-update', 'osgk-manage-documentation', 'osgk-plan-review', 'osgk-roadmap-develop', 'osgk-toolkit-sync'];
const canary = { schema: 'toolkit-generation-canary/v1', result: 'passed', generatedSkills, userConfigurationUnchanged: true, cleanup: 'removed' };

function run(cwd, ...args) { return execFileSync(args.shift(), args, { cwd, encoding: 'utf8', env: { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null' } }); }
async function initRepo(root, remote) {
  await mkdir(root, { recursive: true }); run(root, 'git', 'init', '-q'); run(root, 'git', 'config', 'user.name', 'Toolkit Test'); run(root, 'git', 'config', 'user.email', 'toolkit@example.invalid'); run(root, 'git', 'remote', 'add', 'origin', remote);
}
function commitAll(root, message = 'fixture') { run(root, 'git', 'add', '.'); run(root, 'git', 'commit', '-q', '-m', message); }
async function writePreflight(root, ok = true) {
  const value = ok ? { ok: true, status: 'ready', version: '1.8.0', requiredVersion: '1.8.0', packageIdentity: '@fission-ai/openspec@1.8.0', doctor: { healthy: true, status: [] }, schema: { name: 'spec-driven', source: 'package', artifacts: ['proposal', 'specs', 'design', 'tasks'] }, templates: { proposal: { source: 'package' }, specs: { source: 'package' }, design: { source: 'package' }, tasks: { source: 'package' } } } : { ok: false, status: 'blocked' };
  await mkdir(join(root, '.openspec-kit/bin'), { recursive: true }); await writeFile(join(root, '.openspec-kit/bin/openspec-preflight.mjs'), `const hostile=['GIT_CONFIG_PARAMETERS','GIT_DIR','GIT_WORK_TREE','GIT_COMMON_DIR','GIT_NAMESPACE','GIT_REPLACE_REF_BASE','GIT_OBJECT_DIRECTORY'].filter((key)=>process.env[key]); if(hostile.length){process.stderr.write(JSON.stringify({ok:false,status:'hostile-git-env',hostile}));process.exit(91)} process.stdout.write(${JSON.stringify(JSON.stringify(value))}); process.exitCode=${ok ? 0 : 1};\n`);
}
async function makeIntegrationFixture(base) {
  const source = join(base, 'source'); const target = join(base, 'target'); const bin = join(base, 'bin'); const worktree = join(base, 'installed');
  await initRepo(source, 'https://github.com/Domestic0641/openspec-governance-kit.git');
  await mkdir(join(source, '.openspec-kit/config/openspec-generation/openspec'), { recursive: true }); await mkdir(join(source, '.openspec-kit/templates'), { recursive: true });
  await cp('.openspec-kit/config/openspec-compatibility.json', join(source, '.openspec-kit/config/openspec-compatibility.json'));
  await cp('.openspec-kit/config/toolkit-fingerprints.json', join(source, '.openspec-kit/config/toolkit-fingerprints.json'));
  await writeFile(join(source, '.openspec-kit/config/openspec-generation/openspec/config.json'), '{}\n'); await writeFile(join(source, '.openspec-kit/templates/agents-block.md'), '<!-- BEGIN OPENSPEC GOVERNANCE KIT -->\nfixture\n<!-- END OPENSPEC GOVERNANCE KIT -->\n'); await writePreflight(source);
  for (const skill of [...generatedSkills, ...customSkills]) { await mkdir(join(source, '.agents/skills', skill), { recursive: true }); await writeFile(join(source, '.agents/skills', skill, 'SKILL.md'), `${skill}\n`); }
  commitAll(source, 'source fixture');
  await initRepo(target, 'https://github.com/Domestic0641/finance.git'); await writeFile(join(target, 'README.md'), 'product\n'); commitAll(target, 'target fixture');
  await mkdir(bin, { recursive: true }); const executable = join(bin, 'openspec');
  await writeFile(executable, `#!/bin/sh\nif [ -n "\${GIT_CONFIG_PARAMETERS:-}" ] || [ -n "\${GIT_DIR:-}" ] || [ -n "\${GIT_WORK_TREE:-}" ] || [ -n "\${GIT_COMMON_DIR:-}" ] || [ -n "\${GIT_NAMESPACE:-}" ] || [ -n "\${GIT_REPLACE_REF_BASE:-}" ] || [ -n "\${GIT_OBJECT_DIRECTORY:-}" ]; then exit 92; fi\nif [ "$FAKE_OPENSPEC_FAIL" = 1 ]; then if [ -n "$FAKE_STATUS_MARKER" ]; then touch "$FAKE_STATUS_MARKER"; fi; exit 23; fi\ntarget="$2"\nmkdir -p "$target/.agents/skills" "$target/openspec"\ncp -R "$FAKE_SKILL_SOURCE"/.agents/skills/openspec-* "$target/.agents/skills/"\nif [ "$FAKE_OPENSPEC_EXTRA" = 1 ]; then mkdir -p "$target/.agents/skills/openspec-extra"; printf 'extra\\n' > "$target/.agents/skills/openspec-extra/SKILL.md"; fi\nif [ "$FAKE_OPENSPEC_OSGK_EXTRA" = 1 ]; then mkdir -p "$target/.agents/skills/osgk-extra"; printf 'extra\\n' > "$target/.agents/skills/osgk-extra/SKILL.md"; fi\nif [ "$FAKE_OPENSPEC_MODE" = 1 ]; then chmod 600 "$target/.agents/skills/openspec-apply-change/SKILL.md"; fi\nif [ "$FAKE_OPENSPEC_EMPTY" = 1 ]; then mkdir -p "$target/.agents/skills/openspec-apply-change/unexpected-empty"; fi\nif [ "$FAKE_OPENSPEC_DIR_MODE" = 1 ]; then chmod 700 "$target/.agents/skills/openspec-apply-change"; fi\nprintf 'schema: spec-driven\\n' > "$target/openspec/config.yaml"\n`); await chmod(executable, 0o755);
  const gitExecutable = join(bin, 'git'); await writeFile(gitExecutable, '#!/bin/sh\nif [ -n "$FAKE_STATUS_MARKER" ] && [ -f "$FAKE_STATUS_MARKER" ] && [ "$3" = status ]; then exit 97; fi\nexec /usr/bin/git "$@"\n'); await chmod(gitExecutable, 0o755);
  return { source, target, bin, worktree };
}

test('canonical GitHub identities accept only credential-free literal transports', () => {
  for (const remote of ['https://github.com/Domestic0641/finance.git', 'git@github.com:Domestic0641/finance.git', 'ssh://git@github.com/Domestic0641/finance.git']) assert.equal(parseGithubIdentity(remote), 'Domestic0641/finance');
  assert.equal(parseGithubIdentity('https://github.com/Domestic0641/openspec-governance-kit.git', 'source'), 'Domestic0641/openspec-governance-kit');
  for (const remote of ['https://token@github.com/a/b.git', 'ssh://root@github.com/a/b', 'ssh://git@github.com:222/a/b', '/private/repo', 'https://github.com/a/b?token=x']) assert.throws(() => parseGithubIdentity(remote), /unsafe-repository-identity/);
  assert.throws(() => parseGithubIdentity('https://github.com/other/source.git', 'source'), /untrusted-source/);
});

test('classifier contract covers clean, current, legacy, partial, conflict, malformed, ignored overlap, and unknown', () => {
  assert.deepEqual(classify(contract, {}), { schema: contract.schema, class: 'clean-install', reasonCodes: ['no-governance-evidence'], matches: [] });
  assert.equal(classify(contract, { 'current-state': true, 'kit-governance': true, 'managed-agents': true }).class, 'current-installation');
  assert.equal(classify(contract, { 'legacy-state': true }).class, 'recognized-legacy');
  assert.equal(classify(contract, { 'kit-governance': true }).class, 'damaged-or-partial');
  assert.equal(classify(contract, { 'legacy-state': true, 'current-state': true }).class, 'ambiguous');
  assert.equal(classify(contract, { malformed: true }).class, 'damaged-or-partial');
  assert.equal(classify(contract, { ignoredPaths: ['.git/config'] }).class, 'ambiguous');
  assert.equal(classify(contract, { ignoredPaths: ['build/cache.tmp'] }).class, 'clean-install');
  assert.equal(classify(contract, { 'generic-governance': true }).class, 'ambiguous');
});

test('canonical payloads are stable, separated, and do not hash digest fields', () => {
  const execution = { schema: 'toolkit-installation-execution-payload/v1', assessedAt: '2026-08-08T00:00:00.000Z', source: { identity: 'a/b' }, target: { identity: 'c/d', primaryRoot: 'file:///private' }, worktree: { root: 'file:///private/worktree', commonGitDirectory: 'file:///private/.git', branch: FINANCE_BRANCH, baseCommit: 'abc', retained: true }, classifier: {}, operations: [], runtime: {}, selectedTools: ['codex'], repositoryRoots: ['.agents/skills'], validation: [], recovery: [], private: 'secret' };
  const first = makePlan(execution); const second = makePlan(structuredClone(execution));
  assert.equal(first.executionPlanId, second.executionPlanId); assert.equal(first.publicPlanId, second.publicPlanId);
  assert.equal(first.publicPayload.private, undefined); assert.equal(first.publicPayload.target.root, undefined);
  assert.equal(canonicalize({ b: 1, a: 2 }), '{"a":2,"b":1}'); assert.match(first.publicPlanId, /^[a-f0-9]{64}$/);
});

test('repository paths reject traversal, alternate separators, normalization and case collisions', () => {
  assert.equal(normalizeRepoPath('.agents/skills'), '.agents/skills');
  for (const path of ['../x', '/x', 'a\\b', `caf\u0065\u0301`]) assert.throws(() => normalizeRepoPath(path), /ambiguous-path/);
  assert.throws(() => assertUniquePaths(['A/x', 'a/x']), /path-collision/);
});

test('owned canary removes only the unchanged directory and retains substituted links', async () => {
  const parent = await mkdtemp(join(tmpdir(), 'osgk-parent-'));
  try {
    let root;
    await withOwnedCanary(parent, async (value) => { root = value; await mkdir(join(value, 'generated')); });
    await assert.rejects(() => withOwnedCanary(parent, async (value) => { await rm(value, { recursive: true }); await symlink(parent, value); }), /canary-identity-changed/);
    assert.ok(root.startsWith(parent));
  } finally { await rm(parent, { recursive: true, force: true }); }
});

test('runtime help is exact and does not execute package administration', () => {
  assert.equal(RUNTIME_HELP, 'npm install --global @fission-ai/openspec@1.8.0');
});

test('contained Git environment discards inherited config and repository overrides', () => {
  const previous = { GIT_CONFIG_PARAMETERS: process.env.GIT_CONFIG_PARAMETERS, GIT_COMMON_DIR: process.env.GIT_COMMON_DIR, GIT_NAMESPACE: process.env.GIT_NAMESPACE };
  try {
    process.env.GIT_CONFIG_PARAMETERS = "'core.hooksPath'='/tmp/evil'"; process.env.GIT_COMMON_DIR = '/tmp/evil-common'; process.env.GIT_NAMESPACE = 'evil';
    const env = containedGitEnv();
    assert.equal(env.GIT_CONFIG_PARAMETERS, undefined); assert.equal(env.GIT_COMMON_DIR, undefined); assert.equal(env.GIT_NAMESPACE, undefined);
    assert.equal(execFileSync('git', ['config', 'core.hooksPath'], { encoding: 'utf8', env }).trim(), '/dev/null');
  } finally { for (const [key, value] of Object.entries(previous)) value === undefined ? delete process.env[key] : process.env[key] = value; }
});

test('assessment and apply contain hostile inherited Git overrides across child processes', async () => {
  const base = await mkdtemp(join(tmpdir(), 'osgk-hostile-env-')); const keys = ['GIT_CONFIG_PARAMETERS', 'GIT_DIR', 'GIT_WORK_TREE', 'GIT_COMMON_DIR', 'GIT_NAMESPACE', 'GIT_REPLACE_REF_BASE', 'GIT_OBJECT_DIRECTORY']; const previous = Object.fromEntries(keys.map((key) => [key, process.env[key]])); const previousPath = process.env.PATH; const previousSource = process.env.FAKE_SKILL_SOURCE;
  try {
    const fixture = await makeIntegrationFixture(base); process.env.PATH = `${fixture.bin}:${previousPath}`; process.env.FAKE_SKILL_SOURCE = fixture.source;
    process.env.GIT_CONFIG_PARAMETERS = "'core.hooksPath'='/tmp/evil'"; for (const key of keys.slice(1)) process.env[key] = join(base, `hostile-${key.toLowerCase()}`);
    const input = { sourceRoot: fixture.source, targetRoot: fixture.target, assessedAt: '2026-08-08T00:00:00.000Z', canary, worktreeRoot: fixture.worktree, worktreeBranch: 'codex/test-hostile-env' };
    const plan = await assess(input); const result = await applyApproved({ ...input, executionPlanId: plan.executionPlanId, publicPlanId: plan.publicPlanId });
    assert.equal(result.installedState.result, 'success'); assert.ok(result.checkpointCandidates.length > 0);
  } finally { process.env.PATH = previousPath; if (previousSource === undefined) delete process.env.FAKE_SKILL_SOURCE; else process.env.FAKE_SKILL_SOURCE = previousSource; for (const [key, value] of Object.entries(previous)) value === undefined ? delete process.env[key] : process.env[key] = value; await rm(base, { recursive: true, force: true }); }
});

test('Finance isolation contract binds one retained Codex worktree and branch', () => {
  assert.equal(FINANCE_WORKTREE, '/home/ubuntu/Dev/finance-codex-toolkit-installation');
  assert.equal(FINANCE_BRANCH, 'codex/toolkit-installation');
});

test('public plan keeps worktree behavior but excludes local Git paths', () => {
  const plan = makePlan({ schema: 'toolkit-installation-execution-payload/v1', assessedAt: '2026-08-08T00:00:00.000Z', source: { identity: 'a/b' }, target: { identity: 'c/d', primaryRoot: 'file:///private/primary' }, worktree: { root: 'file:///private/worktree', commonGitDirectory: 'file:///private/.git', branch: FINANCE_BRANCH, baseCommit: 'abc', retained: true }, classifier: {}, operations: [{ id: 'worktree-create', root: 'file:///private/worktree', commonGitDirectory: 'file:///private/.git', branch: FINANCE_BRANCH }], runtime: {}, selectedTools: ['codex'], repositoryRoots: ['.agents/skills'], validation: [], recovery: [] });
  assert.deepEqual(plan.publicPayload.worktree, { branch: FINANCE_BRANCH, baseCommit: 'abc', retained: true });
  assert.equal(plan.publicPayload.target.primaryRoot, undefined);
  assert.equal(plan.publicPayload.operations[0].root, undefined);
  assert.equal(plan.publicPayload.operations[0].commonGitDirectory, undefined);
});

test('projection inventory resolves all nine canonical skill directory names', async () => {
  const skills = await canonicalSkills(process.cwd());
  assert.equal(skills.length, 9);
  assert.ok(skills.every((name) => name.startsWith('osgk-')));
  assert.ok(skills.includes('osgk-toolkit-sync'));
});

test('assessment binds fresh runtime admission and approved canary into both plans', async () => {
  const base = await mkdtemp(join(tmpdir(), 'osgk-assess-'));
  try {
    const fixture = await makeIntegrationFixture(base);
    const plan = await assess({ sourceRoot: fixture.source, targetRoot: fixture.target, assessedAt: '2026-08-08T00:00:00.000Z', canary, worktreeRoot: fixture.worktree, worktreeBranch: 'codex/test-install' });
    assert.equal(plan.executionPayload.runtime.preflight.packageIdentity, '@fission-ai/openspec@1.8.0');
    assert.equal(plan.publicPayload.runtime.preflight.doctor.healthy, true);
    assert.deepEqual(plan.publicPayload.canary.generatedSkills, generatedSkills);
    assert.equal(plan.publicPayload.canary.cleanup, 'removed');
    await assert.rejects(() => assess({ sourceRoot: fixture.source, targetRoot: fixture.target, canary: null, worktreeRoot: fixture.worktree, worktreeBranch: 'codex/test-install' }), /canary-not-approved/);
    await assert.rejects(() => assess({ sourceRoot: fixture.source, targetRoot: fixture.target, canary: { ...canary, generatedSkills: Array.from({ length: 10 }, (_, index) => `arbitrary-${index}`) }, worktreeRoot: fixture.worktree, worktreeBranch: 'codex/test-install' }), /canary-shape-mismatch/);
  } finally { await rm(base, { recursive: true, force: true }); }
});

test('approved apply validates generated and projected bytes, preservation, scope, and checkpoint candidates', async () => {
  const base = await mkdtemp(join(tmpdir(), 'osgk-apply-')); const previous = { PATH: process.env.PATH, FAKE_SKILL_SOURCE: process.env.FAKE_SKILL_SOURCE };
  try {
    const fixture = await makeIntegrationFixture(base); process.env.PATH = `${fixture.bin}:${previous.PATH}`; process.env.FAKE_SKILL_SOURCE = fixture.source;
    const input = { sourceRoot: fixture.source, targetRoot: fixture.target, assessedAt: '2026-08-08T00:00:00.000Z', canary, worktreeRoot: fixture.worktree, worktreeBranch: 'codex/test-install' };
    const plan = await assess(input); const result = await applyApproved({ ...input, executionPlanId: plan.executionPlanId, publicPlanId: plan.publicPlanId });
    assert.deepEqual(result.completedOperations, ['worktree-create', 'payload', 'managed-block', 'openspec-setup', 'skill-projection', 'preservation', 'installed-state']);
    assert.ok(result.checkpointCandidates.some(({ path }) => path === '.openspec-kit/install-state.json')); assert.ok(result.checkpointCandidates.some(({ path }) => path === 'openspec/config.yaml'));
    assert.equal(result.checkpointCandidates.find(({ path }) => path === '.openspec-kit/install-state.json').blob, run(fixture.worktree, 'git', 'hash-object', '--', '.openspec-kit/install-state.json').trim());
    assert.equal(run(fixture.worktree, 'git', 'diff', '--cached', '--name-only'), '');
    assert.equal(run(fixture.target, 'git', 'status', '--porcelain=v1'), '');
    assert.equal(JSON.parse(await readFile(join(fixture.worktree, '.openspec-kit/install-state.json'))).runtime.preflight.status, 'ready');
    for (const skill of [...generatedSkills, ...customSkills]) assert.equal(await readFile(join(fixture.worktree, '.agents/skills', skill, 'SKILL.md'), 'utf8'), `${skill}\n`);
  } finally { process.env.PATH = previous.PATH; if (previous.FAKE_SKILL_SOURCE === undefined) delete process.env.FAKE_SKILL_SOURCE; else process.env.FAKE_SKILL_SOURCE = previous.FAKE_SKILL_SOURCE; await rm(base, { recursive: true, force: true }); }
});

test('apply failure retains its write ledger when status fails and reports missing success and recovery', async () => {
  const base = await mkdtemp(join(tmpdir(), 'osgk-failure-')); const previous = { PATH: process.env.PATH, FAKE_SKILL_SOURCE: process.env.FAKE_SKILL_SOURCE, FAKE_OPENSPEC_FAIL: process.env.FAKE_OPENSPEC_FAIL, FAKE_STATUS_MARKER: process.env.FAKE_STATUS_MARKER };
  try {
    const fixture = await makeIntegrationFixture(base); process.env.PATH = `${fixture.bin}:${previous.PATH}`; process.env.FAKE_SKILL_SOURCE = fixture.source;
    const input = { sourceRoot: fixture.source, targetRoot: fixture.target, assessedAt: '2026-08-08T00:00:00.000Z', canary, worktreeRoot: fixture.worktree, worktreeBranch: 'codex/test-failure' };
    const plan = await assess(input); process.env.FAKE_OPENSPEC_FAIL = '1'; process.env.FAKE_STATUS_MARKER = join(base, 'status-failure-marker');
    await assert.rejects(() => applyApproved({ ...input, executionPlanId: plan.executionPlanId, publicPlanId: plan.publicPlanId }), (error) => {
      assert.equal(error.code, 'openspec-setup-failed'); assert.deepEqual(error.completedOperations, ['worktree-create', 'payload', 'managed-block']); assert.ok(error.changedPaths.length > 0); assert.equal(error.missingSuccessfulState, true); assert.deepEqual(error.recoveryChoices, ['retain-and-inspect', 'approved-exact-revert']); return true;
    });
    await assert.rejects(readFile(join(fixture.worktree, '.openspec-kit/install-state.json')), /ENOENT/);
  } finally { process.env.PATH = previous.PATH; for (const key of ['FAKE_SKILL_SOURCE', 'FAKE_OPENSPEC_FAIL', 'FAKE_STATUS_MARKER']) previous[key] === undefined ? delete process.env[key] : process.env[key] = previous[key]; await rm(base, { recursive: true, force: true }); }
});

test('apply rejects unexpected generated skills and generated permission drift before success state', async () => {
  const base = await mkdtemp(join(tmpdir(), 'osgk-shape-')); const previous = { PATH: process.env.PATH, FAKE_SKILL_SOURCE: process.env.FAKE_SKILL_SOURCE };
  try {
    for (const [flag, code] of [['FAKE_OPENSPEC_EXTRA', /generated-shape-mismatch/], ['FAKE_OPENSPEC_OSGK_EXTRA', /projection-collision/], ['FAKE_OPENSPEC_MODE', /generated-shape-mismatch/], ['FAKE_OPENSPEC_EMPTY', /generated-shape-mismatch/], ['FAKE_OPENSPEC_DIR_MODE', /generated-shape-mismatch/]]) {
      const fixture = await makeIntegrationFixture(join(base, flag)); process.env.PATH = `${fixture.bin}:${previous.PATH}`; process.env.FAKE_SKILL_SOURCE = fixture.source; process.env[flag] = '1';
      const input = { sourceRoot: fixture.source, targetRoot: fixture.target, assessedAt: '2026-08-08T00:00:00.000Z', canary, worktreeRoot: fixture.worktree, worktreeBranch: `codex/${flag.toLowerCase()}` };
      const plan = await assess(input); await assert.rejects(() => applyApproved({ ...input, executionPlanId: plan.executionPlanId, publicPlanId: plan.publicPlanId }), code);
      await assert.rejects(readFile(join(fixture.worktree, '.openspec-kit/install-state.json')), /ENOENT/); delete process.env[flag];
    }
  } finally { process.env.PATH = previous.PATH; if (previous.FAKE_SKILL_SOURCE === undefined) delete process.env.FAKE_SKILL_SOURCE; else process.env.FAKE_SKILL_SOURCE = previous.FAKE_SKILL_SOURCE; for (const flag of ['FAKE_OPENSPEC_EXTRA', 'FAKE_OPENSPEC_OSGK_EXTRA', 'FAKE_OPENSPEC_MODE', 'FAKE_OPENSPEC_EMPTY', 'FAKE_OPENSPEC_DIR_MODE']) delete process.env[flag]; await rm(base, { recursive: true, force: true }); }
});

test('assessment rejects local Git callbacks and failed runtime admission', async () => {
  const base = await mkdtemp(join(tmpdir(), 'osgk-refusal-'));
  try {
    const fixture = await makeIntegrationFixture(base); run(fixture.target, 'git', 'config', 'core.hooksPath', '.hooks');
    await assert.rejects(() => assess({ sourceRoot: fixture.source, targetRoot: fixture.target, canary, worktreeRoot: fixture.worktree, worktreeBranch: 'codex/test-refusal' }), /git-callback-config/);
    run(fixture.target, 'git', 'config', '--unset', 'core.hooksPath'); await writePreflight(fixture.source, false); commitAll(fixture.source, 'break preflight');
    await assert.rejects(() => assess({ sourceRoot: fixture.source, targetRoot: fixture.target, canary, worktreeRoot: fixture.worktree, worktreeBranch: 'codex/test-refusal' }), /runtime-preflight-failed/);
  } finally { await rm(base, { recursive: true, force: true }); }
});

test('assessment rejects target attribute transformations before worktree creation', async () => {
  const base = await mkdtemp(join(tmpdir(), 'osgk-attributes-'));
  try {
    const fixture = await makeIntegrationFixture(base); await writeFile(join(fixture.target, '.gitattributes'), '*.md filter=unsafe\n'); commitAll(fixture.target, 'add transform');
    await assert.rejects(() => assess({ sourceRoot: fixture.source, targetRoot: fixture.target, canary, worktreeRoot: fixture.worktree, worktreeBranch: 'codex/test-attributes' }), /git-transform-attribute/);
    await assert.rejects(readFile(fixture.worktree), /ENOENT|EISDIR/);
  } finally { await rm(base, { recursive: true, force: true }); }
});

test('assessment rejects replacement refs before binding repository identity', async () => {
  const base = await mkdtemp(join(tmpdir(), 'osgk-replace-'));
  try {
    const fixture = await makeIntegrationFixture(base); await writeFile(join(fixture.target, 'SECOND.md'), 'second\n'); commitAll(fixture.target, 'second target commit'); run(fixture.target, 'git', 'replace', 'HEAD', 'HEAD^');
    await assert.rejects(() => assess({ sourceRoot: fixture.source, targetRoot: fixture.target, canary, worktreeRoot: fixture.worktree, worktreeBranch: 'codex/test-replace' }), /git-replacement-active/);
  } finally { await rm(base, { recursive: true, force: true }); }
});
