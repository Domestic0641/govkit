#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { appendFile, cp, lstat, mkdir, mkdtemp, readFile, readdir, realpath, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { isAbsolute, join, posix, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import process from 'node:process';

export const SOURCE_IDENTITY = 'Domestic0641/openspec-governance-kit';
export const RUNTIME_HELP = 'npm install --global @fission-ai/openspec@1.8.0';
const PUBLIC_FIELDS = ['schema', 'assessedAt', 'source', 'target', 'worktree', 'classifier', 'operations', 'runtime', 'canary', 'selectedTools', 'repositoryRoots', 'validation', 'recovery'];
export const FINANCE_WORKTREE = '/home/ubuntu/Dev/finance-codex-toolkit-installation';
export const FINANCE_BRANCH = 'codex/toolkit-installation';

export function parseGithubIdentity(value, role = 'target') {
  if (typeof value !== 'string' || /[\0\r\n]/u.test(value)) throw coded('unsafe-repository-identity');
  let match;
  if ((match = value.match(/^https:\/\/github\.com\/([^/?#]+)\/([^/?#]+?)(?:\.git)?$/u))) {}
  else if ((match = value.match(/^git@github\.com:([^/:?#]+)\/([^/:?#]+?)(?:\.git)?$/u))) {}
  else if ((match = value.match(/^ssh:\/\/git@github\.com\/([^/?#]+)\/([^/?#]+?)(?:\.git)?$/u))) {}
  else throw coded('unsafe-repository-identity');
  const identity = `${match[1]}/${match[2]}`;
  if (![match[1], match[2]].every((part) => /^[A-Za-z0-9_.-]+$/u.test(part)) || match[2] === '.' || match[2] === '..') throw coded('unsafe-repository-identity');
  if (role === 'source' && identity !== SOURCE_IDENTITY) throw coded('untrusted-source');
  return identity;
}

export function normalizeRepoPath(value) {
  if (typeof value !== 'string' || value.length === 0 || isAbsolute(value) || value.includes('\\') || /[\uD800-\uDFFF]/u.test(value)) throw coded('ambiguous-path');
  const normalized = value.normalize('NFC');
  if (normalized !== value || posix.normalize(value) !== value || value === '..' || value.startsWith('../')) throw coded('ambiguous-path');
  return value;
}

export function assertUniquePaths(paths) {
  const exact = new Set(); const folded = new Set();
  for (const item of paths.map(normalizeRepoPath)) {
    const fold = item.toLocaleLowerCase('en-US');
    if (exact.has(item) || folded.has(fold)) throw coded('path-collision');
    exact.add(item); folded.add(fold);
  }
  return [...exact].sort((a, b) => a.localeCompare(b, 'en'));
}

export function classify(contract, observations = {}) {
  if (contract?.schema !== 'governance-fingerprint/v1' || !Array.isArray(contract.predicates)) throw coded('malformed-classifier');
  const matches = contract.predicates.filter((p) => observations[p.id] === true).map((p) => p.id).sort();
  const ignored = (observations.ignoredPaths ?? []).some((path) => contract.ignoredBlockingRoots.some((root) => path === root || path.startsWith(`${root}/`)));
  const categories = new Set(contract.predicates.filter((p) => matches.includes(p.id)).map((p) => p.category));
  const rule = contract.directRules.find((candidate) =>
    (candidate.requires?.every((id) => matches.includes(id))) || (candidate.any?.some((id) => matches.includes(id))));
  let outcome;
  if (ignored) outcome = contract.outcomes.ignoredOverlap;
  else if (observations.malformed) outcome = contract.outcomes.malformed;
  else if (categories.size > 1 || categories.has('unknown')) outcome = contract.outcomes.conflict;
  else if (rule) outcome = { class: rule.class, reason: rule.reason };
  else if (observations.unknown) outcome = contract.outcomes.unknown;
  else {
    if (matches.length) outcome = contract.outcomes.partial;
    else outcome = observations.clean === false ? contract.outcomes.unknown : contract.outcomes.clean;
  }
  return { schema: contract.schema, class: outcome.class, reasonCodes: [outcome.reason], matches };
}

export function canonicalize(value) {
  if (value === null || typeof value === 'boolean' || typeof value === 'string') return JSON.stringify(value);
  if (typeof value === 'number') { if (!Number.isFinite(value)) throw coded('non-canonical-number'); return JSON.stringify(value); }
  if (Array.isArray(value)) return `[${value.map(canonicalize).join(',')}]`;
  if (typeof value === 'object') return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${canonicalize(value[key])}`).join(',')}}`;
  throw coded('non-canonical-value');
}

export function makePlan(executionPayload) {
  if (executionPayload?.schema !== 'toolkit-installation-execution-payload/v1') throw coded('invalid-execution-payload');
  const publicPayload = Object.fromEntries(PUBLIC_FIELDS.filter((key) => key in executionPayload).map((key) => [key, executionPayload[key]]));
  publicPayload.schema = 'toolkit-installation-public-payload/v1';
  publicPayload.source = publicIdentity(executionPayload.source);
  publicPayload.target = publicIdentity(executionPayload.target);
  publicPayload.worktree = { branch: executionPayload.worktree.branch, baseCommit: executionPayload.worktree.baseCommit, retained: true };
  publicPayload.operations = executionPayload.operations.map(({ root, commonGitDirectory, ...operation }) => operation);
  const digest = (value) => createHash('sha256').update(Buffer.from(canonicalize(value), 'utf8')).digest('hex');
  return { schema: 'toolkit-installation-plan/v1', executionPayload, publicPayload, executionPlanId: digest(executionPayload), publicPlanId: digest(publicPayload) };
}

function publicIdentity(value) { return Object.fromEntries(['identity', 'commit', 'tree', 'branch'].filter((key) => key in (value ?? {})).map((key) => [key, value[key]])); }

export function containedGitEnv(extra = {}) {
  const forced = [['core.hooksPath', '/dev/null'], ['core.fsmonitor', 'false'], ['maintenance.auto', 'false'], ['commit.gpgSign', 'false'], ['tag.gpgSign', 'false']];
  const inherited = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith('GIT_')));
  const additions = Object.fromEntries(Object.entries(extra).filter(([key]) => !key.startsWith('GIT_')));
  const env = { ...inherited, ...additions, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_ATTR_NOSYSTEM: '1', GIT_NO_REPLACE_OBJECTS: '1', GIT_PAGER: 'cat', GIT_EDITOR: ':', GIT_SEQUENCE_EDITOR: ':', GIT_TERMINAL_PROMPT: '0', GIT_OPTIONAL_LOCKS: '0', GIT_CONFIG_COUNT: String(forced.length) };
  forced.forEach(([key, value], index) => { env[`GIT_CONFIG_KEY_${index}`] = key; env[`GIT_CONFIG_VALUE_${index}`] = value; });
  return env;
}

function sanitizedPreflight(value) {
  if (value?.ok !== true || value.status !== 'ready') throw coded('runtime-preflight-failed', { preflight: value });
  return { ok: true, status: 'ready', version: value.version, requiredVersion: value.requiredVersion, packageIdentity: value.packageIdentity, doctor: { healthy: value.doctor?.healthy === true, status: value.doctor?.status ?? [] }, schema: { name: value.schema?.name, source: value.schema?.source, artifacts: value.schema?.artifacts ?? [] }, templates: Object.fromEntries(Object.entries(value.templates ?? {}).map(([id, entry]) => [id, { source: entry.source }])) };
}

function runPreflight(sourceRoot) {
  const result = spawnSync(process.execPath, [resolve(sourceRoot, '.openspec-kit/bin/openspec-preflight.mjs'), '--change', 'add-toolkit-installation'], { encoding: 'utf8', env: containedGitEnv({ NO_UPDATE_NOTIFIER: '1', OPENSPEC_TELEMETRY: '0', DO_NOT_TRACK: '1' }) });
  let parsed;
  try { parsed = JSON.parse(result.stdout || result.stderr); } catch { throw coded('runtime-preflight-invalid', { status: result.status }); }
  if (result.status !== 0) throw coded('runtime-preflight-failed', { preflight: parsed });
  return sanitizedPreflight(parsed);
}

function validateCanary(canary) {
  if (canary?.schema !== 'toolkit-generation-canary/v1' || canary.result !== 'passed' || canary.cleanup !== 'removed' || !Array.isArray(canary.generatedSkills) || canary.generatedSkills.length !== 10 || canary.userConfigurationUnchanged !== true) throw coded('canary-not-approved');
  return { schema: canary.schema, result: canary.result, generatedSkills: [...canary.generatedSkills].sort(), userConfigurationUnchanged: true, cleanup: 'removed' };
}

function assertSafeGit(root, plannedPaths = []) {
  const config = git(root, ['config', '--local', '--no-includes', '--name-only', '--get-regexp', '.*'], false);
  const names = config.status === 0 ? config.stdout.split(/\r?\n/u).filter(Boolean) : [];
  const dangerous = names.filter((name) => /^(include\.|core\.(hooksPath|fsmonitor|attributesFile|autocrlf|safecrlf)|filter\.|maintenance\.|commit\.gpgsign|tag\.gpgsign)/iu.test(name));
  if (dangerous.length) throw coded('git-callback-config', { keys: dangerous.sort() });
  if (git(root, ['for-each-ref', '--format=%(refname)', 'refs/replace']).trim()) throw coded('git-replacement-active');
  const common = git(root, ['rev-parse', '--git-common-dir']).trim();
  if (spawnSync('test', ['-f', resolve(root, common, 'info/grafts')]).status === 0) throw coded('git-grafts-active');
  if (plannedPaths.length) {
    const attributes = git(root, ['check-attr', '-a', '--', ...plannedPaths]);
    if (attributes.split(/\r?\n/u).some((line) => /: (filter|eol|text|working-tree-encoding|ident): (?!unspecified|unset)/u.test(line))) throw coded('git-transform-attribute');
  }
}

async function fileInventory(root, prefix) {
  const base = resolve(root, prefix); const baseInfo = await lstat(base);
  if (!baseInfo.isDirectory() || baseInfo.isSymbolicLink()) throw coded('unsafe-installed-path', { path: prefix });
  const output = [{ path: prefix, type: 'directory', mode: baseInfo.mode & 0o777 }];
  async function visit(current) {
    for (const name of (await readdir(current)).sort()) {
      const path = join(current, name); const info = await lstat(path);
      if (info.isSymbolicLink() || (!info.isDirectory() && !info.isFile())) throw coded('unsafe-installed-path', { path: posix.join(prefix, relative(base, path).split('\\').join('/')) });
      const inventoryPath = posix.join(prefix, relative(base, path).split('\\').join('/'));
      if (info.isDirectory()) { output.push({ path: inventoryPath, type: 'directory', mode: info.mode & 0o777 }); await visit(path); }
      else output.push({ path: inventoryPath, type: 'file', mode: info.mode & 0o777, hash: createHash('sha256').update(await readFile(path)).digest('hex') });
    }
  }
  await visit(base); return output;
}

async function assertInventories(sourceRoot, targetRoot, prefixes, code) {
  for (const prefix of prefixes) {
    const expected = await fileInventory(sourceRoot, prefix); const actual = await fileInventory(targetRoot, prefix);
    if (canonicalize(actual) !== canonicalize(expected)) throw coded(code, { prefix });
  }
}

async function optionalHash(path) { try { return createHash('sha256').update(await readFile(path)).digest('hex'); } catch (error) { if (error.code === 'ENOENT') return null; throw error; } }

export async function withOwnedCanary(parent, action) {
  const root = await mkdtemp(resolve(parent, 'osgk-canary-'));
  const before = await lstat(root);
  try { return await action(root); }
  finally {
    const after = await lstat(root);
    if (!after.isDirectory() || after.isSymbolicLink() || before.dev !== after.dev || before.ino !== after.ino) throw coded('canary-identity-changed', { retainedPath: root });
    await rm(root, { recursive: true, force: false });
  }
}

export async function assess({ sourceRoot, targetRoot, assessedAt = new Date().toISOString(), canary, worktreeRoot = FINANCE_WORKTREE, worktreeBranch = FINANCE_BRANCH }) {
  assertSafeGit(sourceRoot); assertSafeGit(targetRoot);
  const compatibility = JSON.parse(await readFile(resolve(sourceRoot, '.openspec-kit/config/openspec-compatibility.json'), 'utf8'));
  const selectedTools = compatibility.selectedTools;
  if (!Array.isArray(selectedTools) || selectedTools.length === 0 || selectedTools.some((id) => !compatibility.supportedTools.includes(id))) throw coded('unsupported-selected-tool');
  const repositoryRoots = assertUniquePaths(selectedTools.flatMap((id) => compatibility.toolDiscovery[id]?.repositoryLocalSkillRoots ?? []));
  const customSkillNames = await canonicalSkills(sourceRoot); const generatedSkillNames = await canonicalGeneratedSkills(sourceRoot);
  if (customSkillNames.length !== 9 || generatedSkillNames.length !== 10) throw coded('skill-inventory-mismatch');
  const sourceTrackedPaths = git(sourceRoot, ['ls-files', '-z']).split('\0').filter(Boolean);
  const targetTrackedPaths = git(targetRoot, ['ls-files', '-z']).split('\0').filter(Boolean);
  const sourcePayloadPaths = sourceTrackedPaths.filter((path) => path.startsWith('.openspec-kit/'));
  const skillPaths = sourceTrackedPaths.filter((path) => path.startsWith('.agents/skills/'));
  const plannedTargetPaths = assertUniquePaths([...targetTrackedPaths, ...sourcePayloadPaths, ...skillPaths, 'AGENTS.md', 'openspec/config.yaml']);
  assertSafeGit(sourceRoot, sourceTrackedPaths); assertSafeGit(targetRoot, plannedTargetPaths);
  const source = await gitIdentity(sourceRoot, 'source'); const target = await gitIdentity(targetRoot, 'target');
  if (sourceRoot === targetRoot || source.status.length || target.status.length) throw coded('repository-not-clean');
  const preflight = runPreflight(sourceRoot); const canarySummary = validateCanary(canary);
  if (canonicalize(canarySummary.generatedSkills) !== canonicalize(generatedSkillNames)) throw coded('canary-shape-mismatch');
  const contract = JSON.parse(await readFile(resolve(sourceRoot, '.openspec-kit/config/toolkit-fingerprints.json'), 'utf8'));
  const observations = await observeTarget(targetRoot, contract);
  const classifier = classify(contract, { ...observations, clean: true });
  const worktree = await assessWorktree(targetRoot, target.commit, worktreeRoot, worktreeBranch);
  const operations = [{ id: 'worktree-create', root: worktree.root, branch: worktree.branch, baseCommit: target.commit, commonGitDirectory: worktree.commonGitDirectory }, { id: 'payload', roots: ['.openspec-kit/'] }, { id: 'managed-block', path: 'AGENTS.md' }, { id: 'openspec-setup', tools: selectedTools }, { id: 'skill-projection', roots: repositoryRoots }, { id: 'installed-state', path: '.openspec-kit/install-state.json' }];
  const executionPayload = {
    schema: 'toolkit-installation-execution-payload/v1', assessedAt, source, target: { ...target, primaryRoot: pathToFileURL(await realpath(targetRoot)).href }, worktree, classifier,
    operations, runtime: { requiredVersion: compatibility.requiredOpenSpecVersion, compatibilityRevision: compatibility.contractRevision, preflight }, canary: canarySummary,
    selectedTools: [...selectedTools].sort(), repositoryRoots, validation: ['runtime-preflight', 'generated-shape', 'projection-hashes', 'scoped-diff'],
    git: { callbackNeutral: true, configNoSystem: true, attributesNoSystem: true }, recovery: ['retain-and-inspect', 'approved-exact-revert']
  };
  return makePlan(executionPayload);
}

export async function applyApproved({ sourceRoot, targetRoot, executionPlanId, publicPlanId, assessedAt, canary, worktreeRoot = FINANCE_WORKTREE, worktreeBranch = FINANCE_BRANCH }) {
  const completedOperations = []; const changedPaths = []; let installationPath;
  try {
  const recomputed = await assess({ sourceRoot, targetRoot, assessedAt, canary, worktreeRoot, worktreeBranch });
  if (recomputed.executionPlanId !== executionPlanId || recomputed.publicPlanId !== publicPlanId) throw coded('plan-drift');
  if (recomputed.executionPayload.classifier.class !== 'clean-install') throw coded('target-not-installable');
  const installationRoot = new URL(recomputed.executionPayload.worktree.root);
  installationPath = installationRoot.pathname;
  assertSafeGit(targetRoot);
  const worktreeCreate = spawnSync('git', ['-C', targetRoot, 'worktree', 'add', '-b', recomputed.executionPayload.worktree.branch, installationPath, recomputed.executionPayload.worktree.baseCommit], { encoding: 'utf8', env: containedGitEnv() });
  if (worktreeCreate.status !== 0) throw coded('worktree-create-failed', { operation: 'worktree-create', retainedPath: installationPath });
  completedOperations.push('worktree-create'); assertSafeGit(installationPath);
  const sourceFiles = git(sourceRoot, ['ls-files', '-z', '.openspec-kit']).split('\0').filter(Boolean).filter((path) => path !== '.openspec-kit/install-state.json');
  for (const path of assertUniquePaths(sourceFiles)) {
    const stat = await lstat(resolve(sourceRoot, path));
    if (!stat.isFile() || stat.isSymbolicLink()) throw coded('unsafe-source-payload');
    await mkdir(resolve(installationPath, posix.dirname(path)), { recursive: true });
    await cp(resolve(sourceRoot, path), resolve(installationPath, path), { force: false, errorOnExist: true });
    changedPaths.push(path);
  }
  completedOperations.push('payload');
  const managedBlock = await readFile(resolve(sourceRoot, '.openspec-kit/templates/agents-block.md'), 'utf8');
  const agentsPath = resolve(installationPath, 'AGENTS.md');
  try { await lstat(agentsPath); await appendFile(agentsPath, `\n${managedBlock}`); }
  catch (error) { if (error.code !== 'ENOENT') throw error; await writeFile(agentsPath, managedBlock, { flag: 'wx' }); }
  changedPaths.push('AGENTS.md'); completedOperations.push('managed-block');
  const userConfigPaths = [resolve(process.env.XDG_CONFIG_HOME ?? resolve(process.env.HOME ?? '', '.config'), 'openspec/config.json'), resolve(process.env.CODEX_HOME ?? resolve(process.env.HOME ?? '', '.codex'), 'config.toml')];
  const userConfigBefore = await Promise.all(userConfigPaths.map(optionalHash));
  const generationHome = await mkdtemp(resolve(tmpdir(), 'osgk-generation-'));
  try {
    const env = containedGitEnv({ XDG_CONFIG_HOME: resolve(generationHome, 'xdg'), CODEX_HOME: resolve(generationHome, 'codex'), OPENSPEC_TELEMETRY: '0', DO_NOT_TRACK: '1', NO_UPDATE_NOTIFIER: '1' });
    await mkdir(resolve(env.XDG_CONFIG_HOME, 'openspec'), { recursive: true }); await mkdir(env.CODEX_HOME, { recursive: true });
    await cp(resolve(sourceRoot, '.openspec-kit/config/openspec-generation/openspec/config.json'), resolve(env.XDG_CONFIG_HOME, 'openspec/config.json'), { force: false, errorOnExist: true });
    const setup = spawnSync('openspec', ['init', installationPath, '--tools', recomputed.executionPayload.selectedTools.join(','), '--profile', 'custom', '--no-animation', '--no-copilot-cloud'], { encoding: 'utf8', env });
    if (setup.status !== 0) throw coded('openspec-setup-failed', { operation: 'openspec-init' });
  } finally { await rm(generationHome, { recursive: true, force: true }); }
  completedOperations.push('openspec-setup');
  const expectedGenerated = await canonicalGeneratedSkills(sourceRoot);
  const actualGenerated = (await readdir(resolve(installationPath, '.agents/skills'), { withFileTypes: true })).filter((entry) => entry.name.startsWith('openspec-')).map((entry) => entry.name).sort();
  if (actualGenerated.some((name) => !expectedGenerated.includes(name)) || canonicalize(actualGenerated) !== canonicalize(expectedGenerated)) throw coded('generated-shape-mismatch');
  const generatedPrefixes = expectedGenerated.map((skill) => `.agents/skills/${skill}`);
  await assertInventories(sourceRoot, installationPath, generatedPrefixes, 'generated-shape-mismatch');
  for (const root of recomputed.executionPayload.repositoryRoots) {
    const beforeProjection = (await readdir(resolve(installationPath, root), { withFileTypes: true })).filter((entry) => entry.name.startsWith('osgk-')).map((entry) => entry.name).sort();
    if (beforeProjection.length) throw coded('projection-collision', { skills: beforeProjection });
    for (const skill of await canonicalSkills(sourceRoot)) {
      const from = resolve(sourceRoot, '.agents/skills', skill); const to = resolve(installationPath, root, skill);
      try { await lstat(to); throw coded('projection-collision'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
      await mkdir(resolve(installationPath, root), { recursive: true }); await cp(from, to, { recursive: true, errorOnExist: true, force: false });
      changedPaths.push(posix.join(root, skill));
    }
  }
  completedOperations.push('skill-projection');
  for (const root of recomputed.executionPayload.repositoryRoots) {
    const expectedCustom = await canonicalSkills(sourceRoot); const actualCustom = (await readdir(resolve(installationPath, root), { withFileTypes: true })).filter((entry) => entry.name.startsWith('osgk-')).map((entry) => entry.name).sort();
    if (canonicalize(actualCustom) !== canonicalize(expectedCustom)) throw coded('projection-hash-mismatch');
    await assertInventories(sourceRoot, installationPath, expectedCustom.map((skill) => posix.join(root, skill)), 'projection-hash-mismatch');
  }
  if (canonicalize(await Promise.all(userConfigPaths.map(optionalHash))) !== canonicalize(userConfigBefore)) throw coded('user-configuration-changed');
  const primaryAfter = await gitIdentity(targetRoot, 'target');
  for (const field of ['identity', 'commit', 'tree', 'branch']) if (primaryAfter[field] !== recomputed.executionPayload.target[field]) throw coded('primary-checkout-changed', { retainedPath: installationPath });
  if (primaryAfter.status.length) throw coded('primary-checkout-changed', { retainedPath: installationPath });
  completedOperations.push('preservation');
  const allowed = ['.openspec-kit/', '.agents/skills/', 'AGENTS.md', 'openspec/config.yaml'];
  const preStatePaths = parseStatusPaths(git(installationPath, ['status', '--porcelain=v1', '--untracked-files=all']));
  if (preStatePaths.some((path) => !allowed.some((item) => item.endsWith('/') ? path.startsWith(item) : path === item))) throw coded('scoped-diff-mismatch', { changedPaths: preStatePaths });
  assertSafeGit(installationPath, [...preStatePaths, '.openspec-kit/install-state.json']);
  const checkpointCandidates = [];
  for (const path of preStatePaths) checkpointCandidates.push({ path, blob: git(installationPath, ['hash-object', '--', path]).trim() });
  const state = { schema: 'toolkit-installation-state/v1', result: 'success', assessedAt, source: recomputed.publicPayload.source, target: recomputed.publicPayload.target, worktree: recomputed.publicPayload.worktree, publicPlanId, runtime: recomputed.publicPayload.runtime, payloadRoots: ['.openspec-kit/'], customSkills: await canonicalSkills(sourceRoot), selectedTools: recomputed.publicPayload.selectedTools, repositoryRoots: recomputed.publicPayload.repositoryRoots, generatedIntegration: { status: 'generated' }, managedBlock: { status: 'installed' }, validation: recomputed.publicPayload.validation };
  const stateBytes = `${JSON.stringify(state, null, 2)}\n`;
  checkpointCandidates.push({ path: '.openspec-kit/install-state.json', blob: gitHashObject(installationPath, stateBytes) });
  await writeFile(resolve(installationPath, '.openspec-kit/install-state.json'), `${JSON.stringify(state, null, 2)}\n`, { flag: 'wx' });
  changedPaths.push('.openspec-kit/install-state.json'); completedOperations.push('installed-state');
  const statusPaths = [...preStatePaths, '.openspec-kit/install-state.json'].sort();
  return { ...recomputed, changedPaths: statusPaths, checkpointCandidates, completedOperations, installedState: state, retainedWorktree: installationPath };
  } catch (error) {
    error.completedOperations ??= completedOperations; error.changedPaths = [...new Set([...(error.changedPaths ?? []), ...changedPaths, ...(installationPath ? await safeStatusPaths(installationPath) : [])])].sort();
    error.missingSuccessfulState = !installationPath || !(await hasSuccessfulState(installationPath)); error.recoveryChoices ??= ['retain-and-inspect', 'approved-exact-revert']; if (installationPath) error.retainedPath ??= installationPath;
    throw error;
  }
}

async function assessWorktree(targetRoot, baseCommit, worktreeRoot = FINANCE_WORKTREE, worktreeBranch = FINANCE_BRANCH) {
  try { await lstat(worktreeRoot); throw coded('worktree-path-exists'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  if (git(targetRoot, ['show-ref', '--verify', '--quiet', `refs/heads/${worktreeBranch}`], false).status === 0) throw coded('worktree-branch-exists');
  const registrations = git(targetRoot, ['worktree', 'list', '--porcelain']).split(/\r?\n/u).filter((line) => line.startsWith('worktree ')).map((line) => resolve(line.slice('worktree '.length)));
  if (registrations.includes(resolve(worktreeRoot))) throw coded('worktree-registration-exists');
  const common = git(targetRoot, ['rev-parse', '--git-common-dir']).trim();
  return { root: pathToFileURL(resolve(worktreeRoot)).href, branch: worktreeBranch, baseCommit, commonGitDirectory: pathToFileURL(await realpath(resolve(targetRoot, common))).href, registration: 'absent', retained: true };
}

export async function canonicalSkills(sourceRoot) {
  return git(sourceRoot, ['ls-files', '-z', '.agents/skills/osgk-*/SKILL.md']).split('\0').filter(Boolean).map((path) => path.split('/')[2]).sort();
}

export async function canonicalGeneratedSkills(sourceRoot) { return git(sourceRoot, ['ls-files', '-z', '.agents/skills/openspec-*/SKILL.md']).split('\0').filter(Boolean).map((path) => path.split('/')[2]).sort(); }

function parseStatusPaths(output) { return output.split(/\r?\n/u).filter(Boolean).map((line) => line.slice(3).split(' -> ').at(-1)); }
async function safeStatusPaths(root) { try { return parseStatusPaths(git(root, ['status', '--porcelain=v1', '--untracked-files=all'])); } catch { return []; } }
async function hasSuccessfulState(root) { try { return JSON.parse(await readFile(resolve(root, '.openspec-kit/install-state.json'), 'utf8')).result === 'success'; } catch { return false; } }

async function gitIdentity(root, role) {
  const run = (args) => git(root, args).trim();
  const remotes = [...new Set(run(['remote', 'get-url', '--all', 'origin']).split(/\r?\n/u).filter(Boolean).map((remote) => parseGithubIdentity(remote, role)))];
  if (remotes.length !== 1) throw coded('ambiguous-remotes');
  const status = run(['status', '--porcelain=v1', '--untracked-files=all']).split(/\r?\n/u).filter(Boolean);
  return { identity: remotes[0], commit: run(['rev-parse', 'HEAD']), tree: run(['rev-parse', 'HEAD^{tree}']), branch: run(['branch', '--show-current']), status };
}

async function observeTarget(root, contract) {
  const tracked = new Set(git(root, ['ls-files']).trim().split(/\r?\n/u).filter(Boolean)); const result = {};
  for (const predicate of contract.predicates) {
    result[predicate.id] = tracked.has(predicate.path);
    if (result[predicate.id] && predicate.evidence === 'managed-marker') result[predicate.id] = (await readFile(resolve(root, predicate.path), 'utf8')).includes(`BEGIN ${predicate.value}`) && (await readFile(resolve(root, predicate.path), 'utf8')).includes(`END ${predicate.value}`);
    if (result[predicate.id] && predicate.evidence === 'json-schema') {
      try { result[predicate.id] = JSON.parse(await readFile(resolve(root, predicate.path), 'utf8')).schema === predicate.value; } catch { result.malformed = true; }
    }
  }
  const known = new Set(contract.predicates.map((predicate) => predicate.path));
  result.unknown = [...tracked].some((path) => (path === 'AGENTS.md' || path.startsWith('.openspec-kit/') || path.startsWith('.openspec/') || path.startsWith('.agents/skills/osgk-')) && !known.has(path));
  const ignoredPaths = git(root, ['ls-files', '--others', '--ignored', '--exclude-standard']).trim().split(/\r?\n/u).filter(Boolean);
  return { ...result, ignoredPaths };
}

function git(root, args, checked = true) {
  const result = spawnSync('git', ['-C', root, ...args], { encoding: 'utf8', env: containedGitEnv() });
  if (checked && result.status !== 0) throw coded('git-failed', { operation: args[0] });
  return checked ? result.stdout : result;
}

function gitHashObject(root, bytes) {
  const result = spawnSync('git', ['-C', root, 'hash-object', '--stdin'], { encoding: 'utf8', input: bytes, env: containedGitEnv() });
  if (result.status !== 0) throw coded('git-failed', { operation: 'hash-object' });
  return result.stdout.trim();
}

function coded(code, details = {}) { const error = new Error(code); error.code = code; Object.assign(error, details); return error; }

async function main() {
  const [command, ...rest] = process.argv.slice(2); const args = Object.fromEntries(rest.reduce((pairs, token, index) => token.startsWith('--') ? [...pairs, [token.slice(2), rest[index + 1]]] : pairs, []));
  if (!['assess', 'apply'].includes(command) || !args.source || !args.target || !args['canary-summary']) throw coded('usage', { help: 'toolkit-sync.mjs <assess|apply> --source <root> --target <root> --canary-summary <approved-json> [--assessed-at <UTC>] [--execution-plan <sha256> --public-plan <sha256>]' });
  const canary = JSON.parse(await readFile(resolve(args['canary-summary']), 'utf8'));
  const input = { sourceRoot: resolve(args.source), targetRoot: resolve(args.target), assessedAt: args['assessed-at'], canary };
  const result = command === 'assess' ? await assess(input) : await applyApproved({ ...input, executionPlanId: args['execution-plan'], publicPlanId: args['public-plan'] });
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(new URL(import.meta.url).pathname)) main().catch((error) => { process.stderr.write(`${JSON.stringify({ ok: false, code: error.code ?? 'toolkit-sync-error', ...Object.fromEntries(Object.entries(error).filter(([key]) => !['stack', 'message'].includes(key))) }, null, 2)}\n`); process.exitCode = 1; });
