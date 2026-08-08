import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { assertUniquePaths, canonicalize, canonicalSkills, classify, FINANCE_BRANCH, FINANCE_WORKTREE, makePlan, normalizeRepoPath, parseGithubIdentity, RUNTIME_HELP, withOwnedCanary } from '../.openspec-kit/bin/toolkit-sync.mjs';

const contract = JSON.parse(await readFile('.openspec-kit/config/toolkit-fingerprints.json', 'utf8'));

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
