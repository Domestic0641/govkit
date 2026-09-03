#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { appendFile, cp, lstat, mkdir, mkdtemp, open, readFile, readdir, realpath, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, dirname, isAbsolute, join, posix, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import process from 'node:process';

export const SOURCE_IDENTITY = 'Domestic0641/openspec-governance-kit';
export const RUNTIME_HELP = 'npm install --global @fission-ai/openspec@1.8.0';
export const ASSESSMENT_SCHEMA = 'recognized-current-assessment/v1';
export const ALREADY_CURRENT_SCHEMA = 'toolkit-already-current/v1';
export const INSTALL_EXECUTION_SCHEMA = 'toolkit-installation-execution-payload/v2';
export const INSTALL_PUBLIC_SCHEMA = 'toolkit-installation-public-payload/v2';

export function resolveOpenSpecExecutable() {
  if (process.platform !== 'win32') return 'openspec';
  const result = spawnSync('where.exe', ['openspec.cmd'], { encoding: 'utf8', env: process.env });
  const executable = result.status === 0 ? result.stdout.split(/\r?\n/u).find(Boolean) : null;
  if (!executable) throw coded('openspec-command-missing');
  return executable;
}
export const INSTALL_PLAN_SCHEMA = 'toolkit-installation-plan/v2';
export const UPGRADE_EXECUTION_SCHEMA = 'toolkit-upgrade-execution-payload/v2';
export const UPGRADE_PUBLIC_SCHEMA = 'toolkit-upgrade-public-payload/v2';
export const UPGRADE_PLAN_SCHEMA = 'toolkit-upgrade-plan/v2';
export const STATE_SCHEMA = 'toolkit-installation-state/v2';
export const PUBLIC_PLAN_PATH = '.openspec-kit/install-public-plan.json';
const STATE_PATH = '.openspec-kit/install-state.json';
const LEGACY_PI_EXTENSION_TARGET = '.pi/extensions/osgk-isolated-review.ts';
const MAX_MANAGED_BYTES = 2 * 1024 * 1024;
const RECOVERY = ['retain-and-inspect', 'approved-exact-revert'];
const VALIDATION = ['runtime-preflight', 'generated-shape', 'projection-hashes', 'scoped-diff', 'checkpoint-at-head'];

export function parseGithubIdentity(value, role = 'target') {
  if (typeof value !== 'string' || /[\0\r\n]/u.test(value)) throw coded('unsafe-repository-identity');
  let match;
  if ((match = value.match(/^https:\/\/github\.com\/([^/?#]+)\/([^/?#]+?)(?:\.git)?$/u))) {}
  else if ((match = value.match(/^git@github\.com:([^/:?#]+)\/([^/:?#]+?)(?:\.git)?$/u))) {}
  else if ((match = value.match(/^ssh:\/\/git@github\.com\/([^/?#]+)\/([^/?#]+?)(?:\.git)?$/u))) {}
  else throw coded('unsafe-repository-identity');
  const identity = `${match[1]}/${match[2]}`;
  if (![match[1], match[2]].every((part) => /^[A-Za-z0-9_.-]+$/u.test(part)) || ['.', '..'].includes(match[2])) throw coded('unsafe-repository-identity');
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
  const rule = contract.directRules.find((candidate) => candidate.requires?.every((id) => matches.includes(id)) || candidate.any?.some((id) => matches.includes(id)));
  let outcome;
  if (ignored) outcome = contract.outcomes.ignoredOverlap;
  else if (observations.malformed) outcome = contract.outcomes.malformed;
  else if (categories.size > 1 || categories.has('unknown')) outcome = contract.outcomes.conflict;
  else if (rule) outcome = { class: rule.class, reason: rule.reason };
  else if (observations.unknown) outcome = contract.outcomes.unknown;
  else if (matches.length) outcome = contract.outcomes.partial;
  else outcome = observations.clean === false ? contract.outcomes.unknown : contract.outcomes.clean;
  return { schema: contract.schema, class: outcome.class, reasonCodes: [outcome.reason], matches };
}

export function canonicalize(value) {
  if (value === null || typeof value === 'boolean' || typeof value === 'string') return JSON.stringify(value);
  if (typeof value === 'number') { if (!Number.isFinite(value)) throw coded('non-canonical-number'); return JSON.stringify(value); }
  if (Array.isArray(value)) return `[${value.map(canonicalize).join(',')}]`;
  if (typeof value === 'object') return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${canonicalize(value[key])}`).join(',')}}`;
  throw coded('non-canonical-value');
}

function digest(value) { return createHash('sha256').update(Buffer.from(canonicalize(value), 'utf8')).digest('hex'); }
function hashBytes(value) { return createHash('sha256').update(value).digest('hex'); }
function safeIdentity(value) { return value.identityClass === 'github' ? { identityClass: 'github', identity: value.identity, commit: value.commit, tree: value.tree } : { identityClass: 'local-only', commit: value.commit, tree: value.tree }; }

export function makePlan(executionPayload) {
  const upgrade = executionPayload?.schema === UPGRADE_EXECUTION_SCHEMA;
  if (!upgrade && executionPayload?.schema !== INSTALL_EXECUTION_SCHEMA) throw coded('invalid-execution-payload');
  const publicPayload = {
    schema: upgrade ? UPGRADE_PUBLIC_SCHEMA : INSTALL_PUBLIC_SCHEMA,
    assessedAt: executionPayload.assessedAt,
    source: safeIdentity(executionPayload.source),
    target: safeIdentity(executionPayload.target),
    ...(upgrade ? { predecessor: executionPayload.predecessor.publicIdentity } : { classifier: executionPayload.classifier }),
    operations: executionPayload.operations.map(({ privateRoot, privateRef, privateInput, ...operation }) => operation),
    runtime: executionPayload.runtime,
    selectedTools: executionPayload.selectedTools,
    repositoryRoots: executionPayload.repositoryRoots,
    customSkills: executionPayload.customSkillNames,
    generatedSkills: executionPayload.generatedSkillNames,
    topology: { kind: executionPayload.topology.kind },
    validation: executionPayload.validation,
    checkpoint: executionPayload.checkpoint,
    recovery: executionPayload.recovery,
  };
  const executionPlanId = digest(executionPayload); const publicPlanId = digest(publicPayload);
  return { schema: upgrade ? UPGRADE_PLAN_SCHEMA : INSTALL_PLAN_SCHEMA, executionPayload, publicPayload, executionPlanId, publicPlanId };
}

export function containedGitEnv(extra = {}) {
  const forced = [['core.hooksPath', '/dev/null'], ['core.fsmonitor', 'false'], ['maintenance.auto', 'false'], ['commit.gpgSign', 'false'], ['tag.gpgSign', 'false']];
  const inherited = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith('GIT_')));
  delete inherited.NODE_TEST_CONTEXT;
  const additions = Object.fromEntries(Object.entries(extra).filter(([key]) => !key.startsWith('GIT_')));
  const env = { ...inherited, ...additions, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_ATTR_NOSYSTEM: '1', GIT_ATTRIBUTES_FILE: '/dev/null', GIT_NO_REPLACE_OBJECTS: '1', GIT_PAGER: 'cat', GIT_EDITOR: ':', GIT_SEQUENCE_EDITOR: ':', GIT_TERMINAL_PROMPT: '0', GIT_OPTIONAL_LOCKS: '0', GIT_CONFIG_COUNT: String(forced.length) };
  forced.forEach(([key, value], index) => { env[`GIT_CONFIG_KEY_${index}`] = key; env[`GIT_CONFIG_VALUE_${index}`] = value; });
  return env;
}

function sanitizedPreflight(value) {
  if (value?.ok !== true || value.status !== 'ready') throw coded('runtime-preflight-failed', { preflight: value });
  return { ok: true, status: 'ready', version: value.version, requiredVersion: value.requiredVersion, packageIdentity: value.packageIdentity, doctor: { healthy: value.doctor?.healthy === true, status: value.doctor?.status ?? [] }, schema: { name: value.schema?.name, source: value.schema?.source, artifacts: value.schema?.artifacts ?? [] }, templates: Object.fromEntries(Object.entries(value.templates ?? {}).map(([id, entry]) => [id, { source: entry.source }])) };
}

const BOOTSTRAP_PROBE = 'osgk-bootstrap-admission-probe';
const GIT_TIMEOUT_MS = 10_000;

function runPreflight(sourceRoot) {
  const result = spawnSync(process.execPath, [resolve(sourceRoot, '.openspec-kit/bin/openspec-preflight.mjs'), '--change', BOOTSTRAP_PROBE, '--bootstrap', '--schema', 'spec-driven'], { encoding: 'utf8', cwd: sourceRoot, env: containedGitEnv({ NO_UPDATE_NOTIFIER: '1', OPENSPEC_TELEMETRY: '0', DO_NOT_TRACK: '1' }) });
  let parsed;
  try { parsed = JSON.parse(result.stdout || result.stderr); } catch { throw coded('runtime-preflight-invalid', { status: result.status }); }
  if (result.status !== 0) throw coded('runtime-preflight-failed', { preflight: parsed });
  return sanitizedPreflight(parsed);
}

function validateCanary(canary, generatedSkills) {
  if (canary?.schema !== 'toolkit-generation-canary/v1' || canary.result !== 'passed' || canary.cleanup !== 'removed' || canary.userConfigurationUnchanged !== true || canonicalize([...(canary.generatedSkills ?? [])].sort()) !== canonicalize(generatedSkills)) throw coded('canary-not-approved');
  return { schema: canary.schema, result: canary.result, generatedSkills, userConfigurationUnchanged: true, cleanup: 'removed' };
}

function assertSafeGit(root, plannedPaths = [], runGit = git) {
  const config = runGit(root, ['config', '--local', '--no-includes', '--name-only', '--get-regexp', '.*'], false);
  const names = config.status === 0 ? config.stdout.split(/\r?\n/u).filter(Boolean) : [];
  const dangerous = names.filter((name) => /^(include\.|core\.(hooksPath|fsmonitor|attributesFile|autocrlf|safecrlf)|filter\.|maintenance\.|commit\.gpgsign|tag\.gpgsign)/iu.test(name));
  if (dangerous.length) throw coded('git-callback-config', { keys: dangerous.sort() });
  if (runGit(root, ['for-each-ref', '--format=%(refname)', 'refs/replace']).trim()) throw coded('git-replacement-active');
  const common = runGit(root, ['rev-parse', '--git-common-dir']).trim();
  if (spawnSync('test', ['-f', resolve(root, common, 'info/grafts')]).status === 0) throw coded('git-grafts-active');
  if (plannedPaths.length) {
    const attributes = runGit(root, ['check-attr', '-a', '--', ...plannedPaths]);
    if (attributes.split(/\r?\n/u).some((line) => /: (filter|eol|text|working-tree-encoding|ident): (?!unspecified|unset)/u.test(line))) throw coded('git-transform-attribute');
  }
}

export async function withOwnedCanary(parent, action) {
  const root = await mkdtemp(resolve(parent, 'osgk-canary-')); const before = await lstat(root);
  try { return await action(root); }
  finally {
    const after = await lstat(root);
    if (!after.isDirectory() || after.isSymbolicLink() || before.dev !== after.dev || before.ino !== after.ino) throw coded('canary-identity-changed', { retainedPath: root });
    await rm(root, { recursive: true, force: false });
  }
}

async function repositoryIdentity(root, role, runGit = git) {
  const names = runGit(root, ['remote']).trim().split(/\r?\n/u).filter(Boolean);
  const identities = [];
  for (const name of names) for (const url of runGit(root, ['remote', 'get-url', '--all', name]).trim().split(/\r?\n/u).filter(Boolean)) identities.push(parseGithubIdentity(url, role));
  const unique = [...new Set(identities)];
  if (role === 'source' && (unique.length !== 1 || unique[0] !== SOURCE_IDENTITY)) throw coded('untrusted-source');
  if (role === 'target' && unique.length > 1) throw coded('ambiguous-remotes');
  const run = (args) => runGit(root, args).trim();
  return { identityClass: unique.length ? 'github' : 'local-only', ...(unique.length ? { identity: unique[0] } : {}), commit: run(['rev-parse', 'HEAD']), tree: run(['rev-parse', 'HEAD^{tree}']), privateBranch: run(['branch', '--show-current']), status: run(['status', '--porcelain=v1', '--untracked-files=all']).split(/\r?\n/u).filter(Boolean), privateRoot: pathToFileURL(await realpath(root)).href };
}

async function topologySnapshot(targetRoot, selection = { kind: 'direct' }, runGit = git) {
  if (!selection || !['direct', 'worktree'].includes(selection.kind)) throw coded('unsupported-topology');
  const commonPath = await realpath(resolve(targetRoot, runGit(targetRoot, ['rev-parse', '--git-common-dir']).trim()));
  const registrations = parseWorktrees(runGit(targetRoot, ['worktree', 'list', '--porcelain']));
  if (selection.kind === 'direct') return { kind: 'direct', privateRoot: pathToFileURL(await realpath(targetRoot)).href, commonGitDirectory: pathToFileURL(commonPath).href, existingWorktrees: registrations };
  if (!selection.root || !selection.branch || !selection.branch.startsWith('refs/heads/')) throw coded('unsafe-worktree-selection');
  const worktreePath = resolve(selection.root); const branch = selection.branch.slice('refs/heads/'.length);
  try { await lstat(worktreePath); throw coded('worktree-path-exists'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  if (git(targetRoot, ['show-ref', '--verify', '--quiet', selection.branch], false).status === 0) throw coded('worktree-branch-exists');
  if (registrations.some(({ root }) => root === pathToFileURL(worktreePath).href)) throw coded('worktree-registration-exists');
  return { kind: 'worktree', privateRoot: pathToFileURL(worktreePath).href, privateRef: selection.branch, privateBranch: branch, commonGitDirectory: pathToFileURL(commonPath).href, registration: 'absent', existingWorktrees: registrations };
}

function parseWorktrees(output) {
  const result = []; let current;
  for (const line of output.split(/\r?\n/u)) {
    if (line.startsWith('worktree ')) { current = { root: pathToFileURL(resolve(line.slice(9))).href }; result.push(current); }
    else if (current && line.startsWith('HEAD ')) current.commit = line.slice(5);
    else if (current && line.startsWith('branch ')) current.privateRef = line.slice(7);
    else if (current && line === 'detached') current.detached = true;
    else if (current && line === 'locked') current.locked = true;
    else if (current && line === 'prunable') current.prunable = true;
  }
  return result;
}

async function loadSourceContract(sourceRoot, runGit = git) {
  const compatibility = await readJsonManaged(sourceRoot, '.openspec-kit/config/openspec-compatibility.json');
  const selectedTools = compatibility.selectedTools;
  if (!Array.isArray(selectedTools) || !selectedTools.length || selectedTools.some((id) => !compatibility.supportedTools.includes(id))) throw coded('unsupported-selected-tool');
  const repositoryRoots = assertUniquePaths(selectedTools.flatMap((id) => compatibility.toolDiscovery[id]?.repositoryLocalSkillRoots ?? []));
  const customSkillNames = await canonicalSkills(sourceRoot); const generatedSkillNames = await canonicalGeneratedSkills(sourceRoot);
  if (!customSkillNames.length || !generatedSkillNames.length) throw coded('skill-inventory-mismatch');
  const tracked = runGit(sourceRoot, ['ls-files']).trim().split(/\r?\n/u).filter(Boolean);
  const generatedPaths = tracked.filter((path) => path === '.agents/skills/.openspec-target' || path.startsWith('.agents/skills/openspec-'));
  const customPaths = tracked.filter((path) => path.startsWith('.agents/skills/osgk-'));
  return { compatibility, selectedTools: [...selectedTools].sort(), repositoryRoots, customSkillNames, generatedSkillNames, generatedPaths, customPaths, sourceTracked: tracked };
}

async function baseAssessment({ sourceRoot, targetRoot, assessedAt, canary, topology, progress = () => {} }) {
  const cache = new Map();
  const runGit = (root, args, checked = true) => {
    const key = `${root}\0${checked}\0${args.join('\0')}`;
    if (!cache.has(key)) cache.set(key, git(root, args, checked));
    return cache.get(key);
  };
  progress('Checking repository safety.'); assertSafeGit(sourceRoot, [], runGit); assertSafeGit(targetRoot, [], runGit);
  progress('Reading repository identity and cleanliness.');
  const source = await repositoryIdentity(sourceRoot, 'source', runGit); const target = await repositoryIdentity(targetRoot, 'target', runGit);
  if (await realpath(sourceRoot) === await realpath(targetRoot) || source.status.length || target.status.length) throw coded('repository-not-clean');
  progress('Reading the toolkit contract.'); const contract = await loadSourceContract(sourceRoot, runGit);
  progress('Checking the OpenSpec runtime.'); const preflight = runPreflight(sourceRoot);
  const canarySummary = validateCanary(canary, contract.generatedSkillNames);
  progress('Reading target worktree topology.'); const topologyFacts = await topologySnapshot(targetRoot, topology, runGit);
  if (topologyFacts.kind === 'direct' && !target.privateBranch) throw coded('detached-target-head');
  return { source, target, ...contract, runtime: { requiredVersion: contract.compatibility.requiredOpenSpecVersion, compatibilityRevision: contract.compatibility.contractRevision, preflight }, canary: canarySummary, topology: topologyFacts, assessedAt, assessmentGit: runGit, progress };
}

export async function installAssess({ sourceRoot, targetRoot, assessedAt = new Date().toISOString(), canary, topology = { kind: 'direct' }, progress = () => {} }) {
  const base = await baseAssessment({ sourceRoot, targetRoot, assessedAt, canary, topology, progress });
  const fingerprint = await readJsonManaged(sourceRoot, '.openspec-kit/config/toolkit-fingerprints.json');
  progress('Classifying the target installation.'); const classifier = classify(fingerprint, { ...(await observeTarget(targetRoot, fingerprint, base.assessmentGit)), clean: true });
  if (classifier.class !== 'clean-install') throw coded(classifier.class === 'current-installation' ? 'target-requires-upgrade' : 'unsupported-target-state', { classifier });
  const managedBlockInput = await assessInstallAgentsInput(sourceRoot, targetRoot);
  const payloadPaths = await distributionPaths(sourceRoot); const plannedPaths = assertUniquePaths([...payloadPaths, ...base.generatedSkillNames.map((name) => `.agents/skills/${name}/SKILL.md`), 'AGENTS.md', 'openspec/config.yaml', PUBLIC_PLAN_PATH, STATE_PATH]);
  progress('Checking managed-path safety.'); assertSafeGit(sourceRoot, payloadPaths, base.assessmentGit); assertSafeGit(targetRoot, plannedPaths, base.assessmentGit);
  await assertNoInstallCollisions(targetRoot, plannedPaths, base.assessmentGit);
  const operations = installOperations(base, payloadPaths, managedBlockInput);
  return makePlan({ schema: INSTALL_EXECUTION_SCHEMA, assessedAt, source: base.source, target: base.target, classifier, managedBlockInput, operations, runtime: base.runtime, canary: base.canary, selectedTools: base.selectedTools, repositoryRoots: base.repositoryRoots, customSkillNames: base.customSkillNames, generatedSkillNames: base.generatedSkillNames, topology: base.topology, validation: VALIDATION, checkpoint: { parent: base.target.commit, exactPaths: assertUniquePaths([...new Set(operations.flatMap(operationPaths))]), requiredAtHead: true }, recovery: RECOVERY });
}

export async function upgradeAssess({ sourceRoot, targetRoot, assessedAt = new Date().toISOString(), canary, topology = { kind: 'direct' }, progress = () => {} }) {
  const base = await baseAssessment({ sourceRoot, targetRoot, assessedAt, canary, topology, progress });
  const state = await readJsonManaged(targetRoot, STATE_PATH);
  if (!['toolkit-installation-state/v1', STATE_SCHEMA].includes(state.schema)) throw coded('unsupported-installed-state');
  progress('Verifying the installed predecessor.'); const incomingPaths = await distributionPaths(sourceRoot); const predecessor = state.schema === 'toolkit-installation-state/v1' ? await verifyV1Predecessor(sourceRoot, targetRoot, state) : await verifyV2Predecessor(sourceRoot, targetRoot, state);
  const assessmentManifest = await makeAssessmentManifest(sourceRoot, targetRoot, state, predecessor, incomingPaths, base);
  progress('Checking managed-path safety.'); assertSafeGit(sourceRoot, assessmentManifest.content.filter(({ source }) => source === 'incoming-source').map(({ path }) => path), base.assessmentGit);
  assertSafeGit(targetRoot, assessmentManifest.content.filter(({ source }) => source === 'target').map(({ path }) => path), base.assessmentGit);
  if (state.schema === STATE_SCHEMA && state.source.commit === base.source.commit && state.source.tree === base.source.tree) {
    return { schema: ALREADY_CURRENT_SCHEMA, status: 'already-current', source: safeIdentity(base.source), target: safeIdentity(base.target), predecessor: predecessor.publicIdentity, assessmentManifest };
  }
  const operations = upgradeOperations(base, incomingPaths, predecessor.managedPaths);
  const exactCheckpointPaths = await expectedUpgradeCheckpointPaths(sourceRoot, targetRoot, operations);
  return makePlan({ schema: UPGRADE_EXECUTION_SCHEMA, assessedAt, source: base.source, target: base.target, predecessor, assessmentManifest, operations, runtime: base.runtime, canary: base.canary, selectedTools: base.selectedTools, repositoryRoots: base.repositoryRoots, customSkillNames: base.customSkillNames, generatedSkillNames: base.generatedSkillNames, topology: base.topology, validation: VALIDATION, checkpoint: { parent: base.target.commit, exactPaths: exactCheckpointPaths, requiredAtHead: true }, recovery: RECOVERY });
}

function installOperations(base, payloadPaths, managedBlockInput) {
  return [{ id: 'payload', paths: payloadPaths.filter((path) => path.startsWith('.openspec-kit/')) }, { id: 'managed-block', paths: ['AGENTS.md'], privateInput: managedBlockInput }, { id: 'openspec-setup', paths: [...base.generatedPaths, 'openspec/config.yaml'] }, { id: 'skill-projection', paths: projectedCustomPaths(base) }, { id: 'public-plan', paths: [PUBLIC_PLAN_PATH] }, { id: 'installed-state', paths: [STATE_PATH] }];
}

function upgradeOperations(base, incomingPaths, predecessorPaths) {
  const incoming = new Set(incomingPaths); const removed = predecessorPaths.filter((path) => isDistributionManaged(path) && !incoming.has(path));
  return [{ id: 'payload-update', paths: incomingPaths.filter((path) => path.startsWith('.openspec-kit/')), remove: removed }, { id: 'managed-block-update', paths: ['AGENTS.md'] }, { id: 'openspec-update', paths: base.generatedPaths }, { id: 'skill-projection-update', paths: projectedCustomPaths(base) }, { id: 'public-plan', paths: [PUBLIC_PLAN_PATH] }, { id: 'installed-state', paths: [STATE_PATH] }];
}

function projectedCustomPaths(base) { return base.repositoryRoots.flatMap((root) => base.customPaths.map((path) => posix.join(root, path.slice('.agents/skills/'.length)))); }

async function expectedUpgradeCheckpointPaths(sourceRoot, targetRoot, operations) {
  const removed = new Set(operations.flatMap(({ remove = [] }) => remove));
  const candidates = assertUniquePaths([...new Set(operations.flatMap(operationPaths))]); const changed = [];
  const sourcePaths = candidates.map(sourcePathForTarget); const sourceBlobs = treeBlobMap(sourceRoot, 'HEAD', sourcePaths); const targetBlobs = treeBlobMap(targetRoot, 'HEAD', candidates);
  for (const path of candidates) {
    if ([STATE_PATH, PUBLIC_PLAN_PATH].includes(path) || removed.has(path) && !sourceBlobs.has(sourcePathForTarget(path))) { changed.push(path); continue; }
    if (path === 'AGENTS.md') {
      const incoming = (await gitText(sourceRoot, 'HEAD', '.openspec-kit/templates/agents-block.md')).trimEnd(); const current = await gitText(targetRoot, 'HEAD', 'AGENTS.md');
      if (extractManagedBlock(current) !== incoming) changed.push(path);
      continue;
    }
    const sourcePath = sourcePathForTarget(path);
    if (!sourceBlobs.has(sourcePath) || !targetBlobs.has(path) || sourceBlobs.get(sourcePath) !== targetBlobs.get(path)) changed.push(path);
  }
  return assertUniquePaths(changed);
}

function sourcePathForTarget(path) { return path.startsWith('.pi/skills/osgk-') ? path.replace(/^\.pi\/skills/u, '.agents/skills') : path; }

function operationPaths(operation) { return [...(operation.paths ?? []), ...(operation.remove ?? [])]; }
function isDistributionManaged(path) { return path.startsWith('.openspec-kit/') || path.startsWith('.agents/skills/osgk-') || path.startsWith('.pi/skills/osgk-') || path === LEGACY_PI_EXTENSION_TARGET; }

async function verifyV1Predecessor(sourceRoot, targetRoot, state) {
  const evidence = await readJsonManaged(sourceRoot, '.openspec-kit/config/toolkit-release-evidence.json');
  const record = evidence.v1?.find((entry) => entry.publicPlanId === state.publicPlanId && entry.sourceCommit === state.source?.commit);
  if (!record) throw coded('v1-authoritative-evidence-missing');
  for (const required of ['baseline', 'resultCheckpoint', 'resultTree', 'publicPlanId', 'sourceCommit']) if (typeof record[required] !== 'string') throw coded('v1-authoritative-evidence-malformed');
  if (record.pathSetContract !== 'v1-distribution-plus-generated-and-state') throw coded('v1-authoritative-evidence-malformed');
  const parent = git(targetRoot, ['rev-parse', `${record.resultCheckpoint}^`]).trim();
  if (parent !== record.baseline || state.target?.commit !== record.baseline || git(targetRoot, ['rev-parse', `${record.resultCheckpoint}^{tree}`]).trim() !== record.resultTree) throw coded('v1-predecessor-mismatch');
  assertAncestor(targetRoot, record.resultCheckpoint, 'HEAD');
  const stateBlob = git(targetRoot, ['rev-parse', `${record.resultCheckpoint}:${STATE_PATH}`]).trim();
  if (stateBlob !== git(targetRoot, ['rev-parse', `HEAD:${STATE_PATH}`]).trim()) throw coded('managed-state-drift');
  const managedPaths = checkpointManagedPaths(targetRoot, record.resultCheckpoint);
  const expectedPaths = await expectedV1PathSet(sourceRoot, record.sourceCommit);
  const actualPaths = checkpointPaths(targetRoot, record.resultCheckpoint);
  if (canonicalize(actualPaths) !== canonicalize(expectedPaths)) throw coded('v1-path-set-mismatch', { actualPaths, expectedPaths });
  assertOnlyManagedCheckpoint(managedPaths);
  assertManagedUnchanged(targetRoot, record.resultCheckpoint, managedPaths.filter((path) => path !== 'AGENTS.md'));
  await verifyPredecessorSource(sourceRoot, targetRoot, record.sourceCommit, record.resultCheckpoint, managedPaths);
  return { schema: 'recognized-predecessor/v1', stateSchema: state.schema, publicIdentity: { schema: state.schema, publicPlanId: state.publicPlanId, sourceCommit: record.sourceCommit, resultCheckpoint: record.resultCheckpoint }, appliedFrom: record.baseline, resultCheckpoint: record.resultCheckpoint, stateBlob, managedPaths };
}

async function expectedV1PathSet(sourceRoot, sourceCommit) {
  const tracked = git(sourceRoot, ['ls-tree', '-r', '--name-only', sourceCommit]).trim().split(/\r?\n/u).filter(Boolean);
  return assertUniquePaths([...await distributionPaths(sourceRoot, sourceCommit), ...tracked.filter((path) => path === '.agents/skills/.openspec-target' || path.startsWith('.agents/skills/openspec-')), 'AGENTS.md', 'openspec/config.yaml', STATE_PATH]);
}

async function verifyV2Predecessor(sourceRoot, targetRoot, state) {
  if (!state.publicPlanId || !state.appliedFrom || !state.source?.commit || !state.source?.tree || !Array.isArray(state.operationPaths) || typeof state.managedIdentities !== 'object') throw coded('malformed-installed-state');
  const plan = await readJsonManaged(targetRoot, PUBLIC_PLAN_PATH);
  if (digest(plan) !== state.publicPlanId || plan.schema !== UPGRADE_PUBLIC_SCHEMA && plan.schema !== INSTALL_PUBLIC_SCHEMA) throw coded('public-plan-mismatch');
  const plannedPaths = assertUniquePaths(plan.checkpoint?.exactPaths ?? []);
  const sourceTree = git(sourceRoot, ['rev-parse', `${state.source.commit}^{tree}`], false);
  if (sourceTree.status !== 0 || plan.source?.commit !== state.source.commit || plan.source?.tree !== state.source.tree || sourceTree.stdout.trim() !== state.source.tree || plan.target?.commit !== state.appliedFrom || plan.checkpoint?.parent !== state.appliedFrom || canonicalize(plannedPaths) !== canonicalize(assertUniquePaths(state.operationPaths))) throw coded('public-plan-state-mismatch');
  const stateBlob = git(targetRoot, ['rev-parse', `HEAD:${STATE_PATH}`]).trim();
  const ancestry = git(targetRoot, ['rev-list', '--first-parent', '--max-count=10001', 'HEAD']).trim().split(/\r?\n/u).filter(Boolean);
  if (ancestry.length > 10000) throw coded('assessment-manifest-overflow');
  const managedPaths = Object.keys(state.managedIdentities).sort();
  const rebaseGuardPaths = [...new Set([...managedPaths, ...plannedPaths.filter(isManagedPath)])].sort();
  const appliedIndex = ancestry.indexOf(state.appliedFrom);
  if (appliedIndex < 0) throw coded('v2-applied-from-outside-bound');
  const stateCandidates = git(targetRoot, ['log', '--first-parent', '--format=%H', `${state.appliedFrom}..HEAD`, '--', STATE_PATH]).trim().split(/\r?\n/u).filter(Boolean);
  const boundCandidates = stateCandidates.flatMap((commit) => {
    const index = ancestry.indexOf(commit); if (index < 0 || index >= appliedIndex) return [];
    const parents = git(targetRoot, ['rev-list', '--parents', '--max-count=1', commit]).trim().split(/\s+/u).slice(1);
    if (parents.length !== 1 || canonicalize(checkpointPaths(targetRoot, commit)) !== canonicalize(plannedPaths)) return [];
    if (git(targetRoot, ['rev-parse', `${commit}:${STATE_PATH}`], false).stdout.trim() !== stateBlob) return [];
    for (const [path, blob] of Object.entries(state.managedIdentities)) if (git(targetRoot, ['rev-parse', `${commit}:${path}`], false).stdout.trim() !== blob) return [];
    return [{ commit, parent: parents[0], index }];
  });
  const exact = boundCandidates.filter(({ parent }) => parent === state.appliedFrom);
  if (exact.length > 1) throw coded('ambiguous-v2-checkpoint');
  let checkpoint;
  if (exact.length === 1) checkpoint = exact[0].commit;
  else {
    const equivalent = boundCandidates.filter(({ parent, index }) => parent !== state.appliedFrom && index < appliedIndex && ancestry.indexOf(parent) >= 0 && ancestry.indexOf(parent) < appliedIndex && v2RebaseGapIsClean(targetRoot, ancestry, ancestry.indexOf(parent), appliedIndex, rebaseGuardPaths));
    if (equivalent.length !== 1) throw coded(equivalent.length ? 'ambiguous-v2-checkpoint' : 'v2-checkpoint-missing');
    checkpoint = equivalent[0].commit;
  }
  assertAncestor(targetRoot, checkpoint, 'HEAD');
  assertManagedUnchanged(targetRoot, checkpoint, managedPaths.filter((path) => path !== 'AGENTS.md'));
  await verifyPredecessorSource(sourceRoot, targetRoot, state.source.commit, checkpoint, managedPaths);
  return { schema: 'recognized-predecessor/v2', stateSchema: state.schema, publicIdentity: { schema: state.schema, publicPlanId: state.publicPlanId, sourceCommit: state.source.commit, resultCheckpoint: checkpoint }, appliedFrom: state.appliedFrom, resultCheckpoint: checkpoint, stateBlob, managedPaths };
}

function v2RebaseGapIsClean(root, ancestry, parentIndex, appliedIndex, managedPaths) {
  for (const commit of ancestry.slice(parentIndex, appliedIndex)) {
    const parents = git(root, ['rev-list', '--parents', '--max-count=1', commit]).trim().split(/\s+/u).slice(1);
    if (parents.length !== 1) throw coded('v2-rebase-gap-nonlinear');
    const changed = checkpointPaths(root, commit);
    if (changed.some((path) => managedPaths.includes(path))) throw coded('v2-rebase-gap-managed-drift');
  }
  return true;
}

function checkpointPaths(root, checkpoint) { return assertUniquePaths(git(root, ['diff-tree', '--no-commit-id', '--name-only', '-r', checkpoint]).trim().split(/\r?\n/u).filter(Boolean)); }
function checkpointManagedPaths(root, checkpoint) { return checkpointPaths(root, checkpoint).filter(isManagedPath); }
function isManagedPath(path) { return isDistributionManaged(path) || path.startsWith('.agents/skills/openspec-') || path === 'AGENTS.md' || path === 'openspec/config.yaml'; }
function assertOnlyManagedCheckpoint(paths) { if (!paths.length || !paths.includes(STATE_PATH) || paths.some((path) => !isManagedPath(path))) throw coded('v1-path-set-mismatch'); }
function assertAncestor(root, ancestor, descendant) { if (git(root, ['merge-base', '--is-ancestor', ancestor, descendant], false).status !== 0) throw coded('predecessor-not-ancestor'); }
function assertManagedUnchanged(root, checkpoint, paths) { if (paths.length && git(root, ['diff', '--name-only', checkpoint, 'HEAD', '--', ...paths]).trim()) throw coded('managed-surface-drift'); }

async function verifyPredecessorSource(sourceRoot, targetRoot, sourceCommit, checkpoint, managedPaths) {
  if (git(sourceRoot, ['cat-file', '-e', `${sourceCommit}^{commit}`], false).status !== 0) throw coded('predecessor-source-object-missing');
  const comparable = managedPaths.filter((path) => isDistributionManaged(path) || path.startsWith('.agents/skills/openspec-')).filter((path) => path !== STATE_PATH && path !== PUBLIC_PLAN_PATH);
  const sourceBlobs = treeBlobMap(sourceRoot, sourceCommit, comparable.map(sourcePathForTarget)); const targetBlobs = treeBlobMap(targetRoot, checkpoint, comparable);
  for (const path of comparable) {
    const sourcePath = sourcePathForTarget(path);
    if (!sourceBlobs.has(sourcePath) || sourceBlobs.get(sourcePath) !== targetBlobs.get(path)) throw coded('predecessor-source-mismatch', { path });
  }
  const block = await gitText(sourceRoot, sourceCommit, '.openspec-kit/templates/agents-block.md');
  const canonical = requireManagedBlock(block).block;
  const checkpointBlock = requireManagedBlock(await gitText(targetRoot, checkpoint, 'AGENTS.md')).block;
  if (checkpointBlock !== canonical) throw coded('managed-block-drift');
  const currentBlock = requireManagedBlock(await gitText(targetRoot, 'HEAD', 'AGENTS.md')).block;
  if (currentBlock !== checkpointBlock) throw coded('managed-block-drift');
}

async function makeAssessmentManifest(sourceRoot, targetRoot, state, predecessor, incomingPaths, base) {
  const targetTracked = new Set(base.assessmentGit(targetRoot, ['ls-files']).trim().split(/\r?\n/u).filter(Boolean));
  const sourceTracked = new Set(base.sourceTracked);
  const targetPaths = assertUniquePaths([...new Set([STATE_PATH, ...(state.schema === STATE_SCHEMA ? [PUBLIC_PLAN_PATH] : []), ...predecessor.managedPaths, 'AGENTS.md', 'openspec/config.yaml'])]);
  const sourcePaths = assertUniquePaths([...new Set([...incomingPaths, '.openspec-kit/config/openspec-compatibility.json', '.openspec-kit/config/toolkit-fingerprints.json', '.openspec-kit/config/toolkit-release-evidence.json', '.openspec-kit/distribution.txt', '.openspec-kit/templates/agents-block.md', ...base.generatedPaths, ...base.customSkillNames.map((name) => `.agents/skills/${name}/SKILL.md`)])]);
  const content = [];
  for (const [source, paths] of [['target', targetPaths], ['incoming-source', sourcePaths]]) for (const path of paths) {
    const exists = source === 'target' ? targetTracked.has(path) : sourceTracked.has(path);
    if (!exists) throw coded('assessment-manifest-path-missing', { source, path });
    const entry = { path, source, type: 'regular-file', noFollow: true, maxBytes: MAX_MANAGED_BYTES, treatment: isTextPath(path) ? 'utf8' : 'binary' };
    await validateManifestEntry(source === 'target' ? targetRoot : sourceRoot, entry); content.push(entry);
  }
  return { schema: ASSESSMENT_SCHEMA, gitMetadata: ['identity', 'commit-tree-status', 'ancestry', 'worktrees-registrations-refs', 'remotes', 'callback-safety'], content };
}

function isTextPath(path) { return /(?:\.md|\.json|\.ya?ml|\.txt|SKILL\.md)$/u.test(path); }
function treeBlobMap(root, commit, paths) {
  const entries = git(root, ['ls-tree', '-r', '-z', commit, '--', ...assertUniquePaths(paths)]).split('\0').filter(Boolean); const blobs = new Map();
  for (const entry of entries) { const tab = entry.indexOf('\t'); if (tab < 0) continue; const header = entry.slice(0, tab).split(' '); if (header[1] === 'blob') blobs.set(entry.slice(tab + 1), header[2]); }
  return blobs;
}
async function validateManifestEntry(root, entry) {
  const info = await lstat(resolve(root, entry.path));
  if (!info.isFile() || info.isSymbolicLink() || info.size > entry.maxBytes) throw coded('unsafe-assessment-entry', { path: entry.path });
  if (entry.treatment === 'utf8') await readManagedText(root, entry.path);
}

export async function applyApproved(input) {
  const operation = input.operation ?? (input.upgrade ? 'upgrade' : 'install');
  return operation === 'upgrade' ? upgradeApply(input) : installApply(input);
}
export const assess = installAssess;

export async function installApply(input) {
  return applyPlan({ ...input, operation: 'install', assessFn: installAssess });
}
export async function upgradeApply(input) {
  return applyPlan({ ...input, operation: 'upgrade', assessFn: upgradeAssess });
}

async function applyPlan({ assessFn, operation, executionPlanId, publicPlanId, ...input }) {
  const completedOperations = []; const changedPaths = []; let mutationRoot;
  try {
    const plan = await assessFn(input);
    if (plan.executionPlanId !== executionPlanId || plan.publicPlanId !== publicPlanId) throw coded('plan-drift');
    mutationRoot = await prepareMutationRoot(input.targetRoot, plan.executionPayload.topology, plan.executionPayload.target.commit, completedOperations);
    assertSafeGit(mutationRoot);
    if (operation === 'upgrade') await applyUpgradePayload(input.sourceRoot, mutationRoot, plan, changedPaths, completedOperations);
    else await applyInstallPayload(input.sourceRoot, mutationRoot, plan, changedPaths, completedOperations);
    const managedBlockOperation = plan.executionPayload.operations.find(({ id }) => id === (operation === 'upgrade' ? 'managed-block-update' : 'managed-block'));
    await writeManagedBlock(input.sourceRoot, mutationRoot, operation, changedPaths, managedBlockOperation.privateInput); completedOperations.push(operation === 'upgrade' ? 'managed-block-update' : 'managed-block');
    await runOpenSpec(input.sourceRoot, mutationRoot, plan, operation); completedOperations.push(operation === 'upgrade' ? 'openspec-update' : 'openspec-setup');
    await projectSkills(input.sourceRoot, mutationRoot, plan, operation, changedPaths); completedOperations.push(operation === 'upgrade' ? 'skill-projection-update' : 'skill-projection');
    await verifyGeneratedAndProjected(input.sourceRoot, mutationRoot, plan);
    await assertTopologyPreserved(input.targetRoot, plan.executionPayload.topology);
    completedOperations.push('preservation');
    const publicBytes = `${JSON.stringify(plan.publicPayload, null, 2)}\n`;
    await writeFile(resolve(mutationRoot, PUBLIC_PLAN_PATH), publicBytes, { flag: operation === 'install' ? 'wx' : 'w' }); changedPaths.push(PUBLIC_PLAN_PATH); completedOperations.push('public-plan');
    const pathsBeforeState = statusPaths(mutationRoot); assertScoped(pathsBeforeState);
    const managedIdentities = await plannedManagedIdentities(mutationRoot, pathsBeforeState);
    const state = makeState(plan, operation, managedIdentities, plan.executionPayload.checkpoint.exactPaths);
    const stateBytes = `${JSON.stringify(state, null, 2)}\n`;
    await writeFile(resolve(mutationRoot, STATE_PATH), stateBytes, { flag: operation === 'install' ? 'wx' : 'w' }); changedPaths.push(STATE_PATH); completedOperations.push('installed-state');
    const finalPaths = statusPaths(mutationRoot); assertScoped(finalPaths);
    if (canonicalize(assertUniquePaths(finalPaths)) !== canonicalize(plan.executionPayload.checkpoint.exactPaths)) throw coded('checkpoint-path-drift', { changedPaths: finalPaths });
    const checkpointCandidates = await makeCheckpointCandidates(mutationRoot, finalPaths);
    return { ...plan, mutationRoot: pathToFileURL(mutationRoot).href, changedPaths: finalPaths, checkpointCandidates, completedOperations, installedState: state, checkpointRequired: true };
  } catch (error) {
    error.completedOperations ??= completedOperations; error.changedPaths = [...new Set([...(error.changedPaths ?? []), ...changedPaths, ...(mutationRoot ? safeStatusPaths(mutationRoot) : [])])].sort();
    error.missingSuccessfulCheckpoint = true; error.recoveryChoices ??= RECOVERY; if (mutationRoot) error.retainedPath ??= mutationRoot;
    throw error;
  }
}

async function prepareMutationRoot(targetRoot, topology, baseline, completed) {
  if (topology.kind === 'direct') return targetRoot;
  const root = fileURLToPath(topology.privateRoot); const branch = topology.privateRef.slice('refs/heads/'.length);
  const result = spawnSync('git', ['-C', targetRoot, 'worktree', 'add', '-b', branch, root, baseline], { encoding: 'utf8', env: containedGitEnv() });
  if (result.status !== 0) throw coded('worktree-create-failed', { retainedPath: root });
  completed.push('worktree-create'); return root;
}

async function applyInstallPayload(sourceRoot, targetRoot, plan, changed, completed) {
  for (const path of plan.executionPayload.operations.find(({ id }) => id === 'payload').paths) await copyManagedFile(sourceRoot, targetRoot, path, false, changed);
  completed.push('payload');
}

async function applyUpgradePayload(sourceRoot, targetRoot, plan, changed, completed) {
  const operation = plan.executionPayload.operations.find(({ id }) => id === 'payload-update');
  for (const path of operation.remove) { await rm(resolve(targetRoot, path), { force: false, recursive: false }); changed.push(path); }
  for (const path of operation.paths.filter((path) => path !== STATE_PATH && path !== PUBLIC_PLAN_PATH)) await copyManagedFile(sourceRoot, targetRoot, path, true, changed);
  completed.push('payload-update');
}

async function copyManagedFile(sourceRoot, targetRoot, path, overwrite, changed) {
  const source = resolve(sourceRoot, path); const info = await lstat(source);
  if (!info.isFile() || info.isSymbolicLink() || info.size > MAX_MANAGED_BYTES) throw coded('unsafe-source-payload', { path });
  await mkdir(resolve(targetRoot, posix.dirname(path)), { recursive: true });
  await cp(source, resolve(targetRoot, path), { force: overwrite, errorOnExist: !overwrite }); changed.push(path);
}

async function writeManagedBlock(sourceRoot, targetRoot, operation, changed, privateInput) {
  const block = (await readManagedText(sourceRoot, '.openspec-kit/templates/agents-block.md')).trimEnd(); const path = resolve(targetRoot, 'AGENTS.md');
  let existing = ''; try { existing = await readManagedText(targetRoot, 'AGENTS.md'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  if (operation === 'install') {
    if (privateInput.status === 'absent' && existing) throw coded('managed-block-input-drift');
    if (privateInput.status === 'tracked-project-input' && (!existing || git(targetRoot, ['hash-object', '--', 'AGENTS.md']).trim() !== privateInput.blob)) throw coded('managed-block-input-drift');
  }
  if (operation === 'upgrade') {
    const boundary = requireManagedBlock(existing);
    existing = `${boundary.prefix}${block}${boundary.suffix}`;
    await writeFile(path, existing);
  } else if (existing) await appendFile(path, `${existing.endsWith('\n') ? '' : '\n'}${block}\n`);
  else await writeFile(path, `${block}\n`, { flag: 'wx' });
  if (operation === 'install' && hashBytes(await readFile(path)) !== privateInput.resultSha256) throw coded('managed-block-result-mismatch');
  changed.push('AGENTS.md');
}

async function runOpenSpec(sourceRoot, targetRoot, plan, operation) {
  const userConfigPaths = userConfigFiles(); const before = await Promise.all(userConfigPaths.map(optionalHash)); const generationHome = await mkdtemp(resolve(tmpdir(), 'osgk-generation-'));
  try {
    const env = containedGitEnv({ XDG_CONFIG_HOME: resolve(generationHome, 'xdg'), CODEX_HOME: resolve(generationHome, 'codex'), OPENSPEC_TELEMETRY: '0', DO_NOT_TRACK: '1', NO_UPDATE_NOTIFIER: '1' });
    await mkdir(resolve(env.XDG_CONFIG_HOME, 'openspec'), { recursive: true }); await mkdir(env.CODEX_HOME, { recursive: true });
    await cp(resolve(sourceRoot, '.openspec-kit/config/openspec-generation/openspec/config.json'), resolve(env.XDG_CONFIG_HOME, 'openspec/config.json'), { force: false, errorOnExist: true });
    const args = operation === 'upgrade' ? ['update', '--force', targetRoot] : ['init', targetRoot, '--tools', plan.executionPayload.selectedTools.join(','), '--profile', 'custom', '--no-animation', '--no-copilot-cloud'];
    const openspec = resolveOpenSpecExecutable();
    const result = spawnPortable(openspec, args, { encoding: 'utf8', env }); if (result.status !== 0) throw coded(operation === 'upgrade' ? 'openspec-update-failed' : 'openspec-setup-failed');
  } finally { await rm(generationHome, { recursive: true, force: true }); }
  if (canonicalize(await Promise.all(userConfigPaths.map(optionalHash))) !== canonicalize(before)) throw coded('user-configuration-changed');
}

function spawnPortable(command, args, options) {
  if (process.platform !== 'win32' || !/\.cmd$/iu.test(command)) return spawnSync(command, args, options);
  const tokens = [command, ...args];
  if (tokens.some((token) => /["%!^&|<>\r\n]/u.test(token))) return { status: null, stdout: '', stderr: '' };
  const line = `""${command}" ${args.map((token) => `"${token}"`).join(' ')}"`;
  return spawnSync(process.env.COMSPEC ?? 'cmd.exe', ['/d', '/s', '/v:off', '/c', line], { ...options, windowsVerbatimArguments: true });
}

async function projectSkills(sourceRoot, targetRoot, plan, operation, changed) {
  for (const root of plan.executionPayload.repositoryRoots) for (const skill of await canonicalSkills(sourceRoot)) {
    const from = resolve(sourceRoot, '.agents/skills', skill); const to = resolve(targetRoot, root, skill); await mkdir(resolve(targetRoot, root), { recursive: true });
    if (operation === 'install') { try { await lstat(to); throw coded('projection-collision', { path: posix.join(root, skill) }); } catch (error) { if (error.code !== 'ENOENT') throw error; } }
    else await rm(to, { recursive: true, force: true });
    await cp(from, to, { recursive: true, force: false, errorOnExist: true }); changed.push(posix.join(root, skill));
  }

}

async function verifyGeneratedAndProjected(sourceRoot, targetRoot, plan) {
  const expectedGenerated = await canonicalGeneratedSkills(sourceRoot);
  const actualGenerated = (await readdir(resolve(targetRoot, '.agents/skills'), { withFileTypes: true })).filter((entry) => entry.isDirectory() && entry.name.startsWith('openspec-')).map(({ name }) => name).sort();
  if (canonicalize(actualGenerated) !== canonicalize(expectedGenerated)) throw coded('generated-shape-mismatch');
  for (const skill of expectedGenerated) await assertTreeEqual(sourceRoot, targetRoot, `.agents/skills/${skill}`);
  if (await isRegularFile(sourceRoot, '.agents/skills/.openspec-target')) await assertFileEqual(sourceRoot, targetRoot, '.agents/skills/.openspec-target');
  else if (await pathExists(resolve(targetRoot, '.agents/skills/.openspec-target'))) throw coded('generated-shape-mismatch');
  for (const root of plan.executionPayload.repositoryRoots) for (const skill of await canonicalSkills(sourceRoot)) await assertTreeEqual(sourceRoot, targetRoot, posix.join(root, skill), `.agents/skills/${skill}`);

}

async function assertTreeEqual(sourceRoot, targetRoot, targetPrefix, sourcePrefix = targetPrefix) {
  const expected = await fileInventory(sourceRoot, sourcePrefix); const actual = await fileInventory(targetRoot, targetPrefix);
  const normalizedExpected = expected.map((entry) => ({ ...entry, path: entry.path.replace(sourcePrefix, targetPrefix) }));
  if (canonicalize(actual) !== canonicalize(normalizedExpected)) throw coded('managed-inventory-mismatch', { path: targetPrefix });
}

async function assertFileEqual(sourceRoot, targetRoot, path) {
  const source = await lstat(resolve(sourceRoot, path)); const target = await lstat(resolve(targetRoot, path));
  if (!source.isFile() || source.isSymbolicLink() || !target.isFile() || target.isSymbolicLink() || (source.mode & 0o777) !== (target.mode & 0o777) || hashBytes(await readFile(resolve(sourceRoot, path))) !== hashBytes(await readFile(resolve(targetRoot, path)))) throw coded('managed-inventory-mismatch', { path });
}

async function assertTopologyPreserved(targetRoot, topology) {
  if (topology.kind === 'direct') return;
  const current = parseWorktrees(git(targetRoot, ['worktree', 'list', '--porcelain']));
  for (const before of topology.existingWorktrees) {
    const after = current.find(({ root }) => root === before.root); if (!after || before.commit !== after.commit || before.privateRef !== after.privateRef || before.detached !== after.detached) throw coded('existing-worktree-changed');
  }
}

function makeState(plan, operation, managedIdentities, operationPaths) {
  return { schema: STATE_SCHEMA, result: 'success', assessedAt: plan.executionPayload.assessedAt, source: plan.publicPayload.source, target: plan.publicPayload.target, appliedFrom: plan.executionPayload.target.commit, predecessor: operation === 'upgrade' ? plan.executionPayload.predecessor.publicIdentity : null, publicPlanId: plan.publicPlanId, runtime: plan.publicPayload.runtime, payloadRoots: ['.openspec-kit/'], customSkills: plan.publicPayload.customSkills, selectedTools: plan.publicPayload.selectedTools, repositoryRoots: plan.publicPayload.repositoryRoots, generatedIntegration: { status: 'generated', skills: plan.publicPayload.generatedSkills }, managedBlock: { status: 'installed' }, validation: plan.publicPayload.validation, topology: plan.publicPayload.topology, operationPaths: assertUniquePaths(operationPaths), managedIdentities };
}

async function plannedManagedIdentities(root, paths) {
  const result = {};
  for (const path of paths.filter((value) => value !== STATE_PATH)) if (await isRegularFile(root, path)) result[path] = git(root, ['hash-object', '--', path]).trim();
  return Object.fromEntries(Object.entries(result).sort());
}

async function makeCheckpointCandidates(root, paths) {
  const result = [];
  for (const path of paths) result.push({ path, blob: await isRegularFile(root, path) ? git(root, ['hash-object', '--', path]).trim() : null });
  return result;
}

async function isRegularFile(root, path) { try { const info = await lstat(resolve(root, path)); return info.isFile() && !info.isSymbolicLink(); } catch (error) { if (error.code === 'ENOENT') return false; throw error; } }
async function pathExists(path) { try { await lstat(path); return true; } catch (error) { if (error.code === 'ENOENT') return false; throw error; } }

export function verifyInstalledCheckpoint({ targetRoot, expectedParent, expectedPaths, expectedStateBlob }) {
  const head = git(targetRoot, ['rev-parse', 'HEAD']).trim(); const parent = git(targetRoot, ['rev-parse', 'HEAD^']).trim(); const paths = checkpointPaths(targetRoot, head); const stateBlob = git(targetRoot, ['rev-parse', `HEAD:${STATE_PATH}`]).trim();
  if (parent !== expectedParent || canonicalize(paths) !== canonicalize(assertUniquePaths(expectedPaths)) || stateBlob !== expectedStateBlob || statusPaths(targetRoot).length) throw coded('checkpoint-verification-failed');
  return { ok: true, checkpoint: head, parent, paths, stateBlob };
}

export async function distributionPaths(sourceRoot, commit = 'HEAD') {
  const manifest = await gitText(sourceRoot, commit, '.openspec-kit/distribution.txt'); const tracked = git(sourceRoot, ['ls-tree', '-r', '--name-only', commit]).trim().split(/\r?\n/u).filter(Boolean);
  const entries = manifest.split(/\r?\n/u).filter(Boolean); if (canonicalize(entries) !== canonicalize(['.openspec-kit/', '.agents/skills/osgk-*/'])) throw coded('unsupported-distribution-manifest');
  return assertUniquePaths(tracked.filter((path) => path.startsWith('.openspec-kit/') || /^\.agents\/skills\/osgk-[^/]+\//u.test(path)).filter((path) => path !== STATE_PATH && path !== PUBLIC_PLAN_PATH));
}

async function assertNoInstallCollisions(targetRoot, paths, runGit = git) {
  const tracked = new Set(runGit(targetRoot, ['ls-files']).trim().split(/\r?\n/u).filter(Boolean));
  for (const path of paths) if (path !== 'AGENTS.md' && (tracked.has(path) || isGovernanceCollision(path, tracked))) throw coded('install-collision', { path });
}
function isGovernanceCollision(path, tracked) { return [...tracked].some((item) => item === path || item.startsWith(`${path}/`) || path.startsWith(`${item}/`)); }

async function assessInstallAgentsInput(sourceRoot, targetRoot) {
  const block = (await readManagedText(sourceRoot, '.openspec-kit/templates/agents-block.md')).trimEnd();
  const tracked = git(targetRoot, ['ls-files', '--error-unmatch', '--', 'AGENTS.md'], false);
  if (tracked.status !== 0) return { status: 'absent', resultSha256: hashBytes(Buffer.from(`${block}\n`, 'utf8')) };
  const path = resolve(targetRoot, 'AGENTS.md'); const info = await lstat(path);
  if (!info.isFile() || info.isSymbolicLink() || info.size > MAX_MANAGED_BYTES) throw coded('unsafe-managed-entry', { path: 'AGENTS.md' });
  const text = await readManagedText(targetRoot, 'AGENTS.md');
  if (text.includes('<!-- BEGIN OPENSPEC GOVERNANCE KIT -->') || text.includes('<!-- END OPENSPEC GOVERNANCE KIT -->')) throw coded('managed-block-ambiguous', { path: 'AGENTS.md' });
  const result = `${text}${text.endsWith('\n') ? '' : '\n'}${block}\n`;
  return { status: 'tracked-project-input', blob: git(targetRoot, ['rev-parse', 'HEAD:AGENTS.md']).trim(), resultSha256: hashBytes(Buffer.from(result, 'utf8')) };
}

async function observeTarget(root, contract, runGit = git) {
  const tracked = new Set(runGit(root, ['ls-files']).trim().split(/\r?\n/u).filter(Boolean)); const result = {};
  for (const predicate of contract.predicates) {
    result[predicate.id] = tracked.has(predicate.path);
    if (result[predicate.id] && predicate.evidence === 'managed-marker') result[predicate.id] = extractManagedBlock(await readManagedText(root, predicate.path)) !== null;
    if (result[predicate.id] && predicate.evidence === 'json-schema') { try { const schema = (await readJsonManaged(root, predicate.path)).schema; result[predicate.id] = (Array.isArray(predicate.value) ? predicate.value : [predicate.value]).includes(schema); } catch { result.malformed = true; } }
  }
  const known = new Set(contract.predicates.map(({ path }) => path));
  result.unknown = [...tracked].some((path) => (path === 'AGENTS.md' || path.startsWith('.openspec-kit/') || path.startsWith('.openspec/') || path.startsWith('.agents/skills/osgk-')) && !known.has(path));
  const ignoredPaths = git(root, ['ls-files', '--others', '--ignored', '--exclude-standard']).trim().split(/\r?\n/u).filter(Boolean);
  return { ...result, ignoredPaths };
}

function managedBlockBoundary(text) {
  const begin = '<!-- BEGIN OPENSPEC GOVERNANCE KIT -->'; const end = '<!-- END OPENSPEC GOVERNANCE KIT -->';
  const first = text.indexOf(begin); const lastBegin = text.lastIndexOf(begin); const firstEnd = text.indexOf(end); const lastEnd = text.lastIndexOf(end);
  if (first < 0 || first !== lastBegin || firstEnd < first || firstEnd !== lastEnd) return null;
  const after = firstEnd + end.length;
  return { prefix: text.slice(0, first), block: text.slice(first, after), suffix: text.slice(after) };
}
function requireManagedBlock(text) { const boundary = managedBlockBoundary(text); if (!boundary) throw coded('managed-block-ambiguous'); return boundary; }
function extractManagedBlock(text) { return managedBlockBoundary(text)?.block ?? null; }

async function readManagedText(root, path) {
  normalizeRepoPath(path); const full = resolve(root, path); const info = await lstat(full);
  if (!info.isFile() || info.isSymbolicLink() || info.size > MAX_MANAGED_BYTES) throw coded('unsafe-managed-entry', { path });
  const bytes = await readFile(full); const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes); return text;
}
async function readJsonManaged(root, path) { try { return JSON.parse(await readManagedText(root, path)); } catch (error) { if (error.code) throw error; throw coded('malformed-managed-json', { path }); } }
async function gitText(root, commit, path) { const result = git(root, ['show', `${commit}:${path}`], false); if (result.status !== 0 || Buffer.byteLength(result.stdout) > MAX_MANAGED_BYTES) throw coded('managed-object-missing', { path }); return new TextDecoder('utf-8', { fatal: true }).decode(Buffer.from(result.stdout)); }

async function fileInventory(root, prefix) {
  const base = resolve(root, prefix); const baseInfo = await lstat(base); if (!baseInfo.isDirectory() || baseInfo.isSymbolicLink()) throw coded('unsafe-installed-path', { path: prefix });
  const output = [{ path: prefix, type: 'directory', mode: baseInfo.mode & 0o777 }];
  async function visit(current) { for (const name of (await readdir(current)).sort()) { const path = join(current, name); const info = await lstat(path); const item = posix.join(prefix, relative(base, path).split('\\').join('/')); if (info.isSymbolicLink() || (!info.isDirectory() && !info.isFile())) throw coded('unsafe-installed-path', { path: item }); if (info.isDirectory()) { output.push({ path: item, type: 'directory', mode: info.mode & 0o777 }); await visit(path); } else output.push({ path: item, type: 'file', mode: info.mode & 0o777, hash: hashBytes(await readFile(path)) }); } }
  await visit(base); return output;
}

export async function canonicalSkills(sourceRoot) { return git(sourceRoot, ['ls-files', '-z', '.agents/skills/osgk-*/SKILL.md']).split('\0').filter(Boolean).map((path) => path.split('/')[2]).sort(); }
export async function canonicalGeneratedSkills(sourceRoot) { return git(sourceRoot, ['ls-files', '-z', '.agents/skills/openspec-*/SKILL.md']).split('\0').filter(Boolean).map((path) => path.split('/')[2]).sort(); }
function statusPaths(root) { return parseStatusPaths(git(root, ['status', '--porcelain=v1', '--untracked-files=all'])); }
function safeStatusPaths(root) { try { return statusPaths(root); } catch { return []; } }
function parseStatusPaths(output) { return output.split(/\r?\n/u).filter(Boolean).map((line) => line.slice(3).split(' -> ').at(-1)).sort(); }
function assertScoped(paths) { const allowed = ['.openspec-kit/', '.agents/skills/.openspec-target', '.agents/skills/openspec-', '.agents/skills/osgk-', '.pi/skills/osgk-', LEGACY_PI_EXTENSION_TARGET, 'AGENTS.md', 'openspec/config.yaml']; if (paths.some((path) => !allowed.some((item) => item.endsWith('/') || item.endsWith('-') ? path.startsWith(item) : path === item))) throw coded('scoped-diff-mismatch', { changedPaths: paths }); }
function userConfigFiles() { const userRoot = process.env.HOME ?? ''; return [resolve(process.env.XDG_CONFIG_HOME ?? resolve(userRoot, '.config'), 'openspec/config.json'), resolve(process.env.CODEX_HOME ?? resolve(userRoot, '.codex'), 'config.toml')]; }
async function optionalHash(path) { try { return hashBytes(await readFile(path)); } catch (error) { if (error.code === 'ENOENT') return null; throw error; } }

function git(root, args, checked = true) { const result = spawnSync('git', ['-C', root, ...args], { encoding: 'utf8', env: containedGitEnv(), timeout: GIT_TIMEOUT_MS, killSignal: 'SIGKILL' }); if (result.error?.code === 'ETIMEDOUT') throw coded('git-operation-timeout', { operation: args[0], timeoutMs: GIT_TIMEOUT_MS }); if (checked && result.status !== 0) throw coded('git-failed', { operation: args[0] }); return checked ? result.stdout : result; }
function coded(code, details = {}) { const error = new Error(code); error.code = code; Object.assign(error, details); return error; }

function parseArgs(tokens) { const result = {}; for (let index = 0; index < tokens.length; index += 1) if (tokens[index].startsWith('--')) result[tokens[index].slice(2)] = tokens[index + 1] && !tokens[index + 1].startsWith('--') ? tokens[++index] : true; return result; }
async function main() {
  const [command, ...tokens] = process.argv.slice(2); const args = parseArgs(tokens);
  if (!['install-assess', 'install-apply', 'upgrade-assess', 'upgrade-apply'].includes(command) || !args.source || !args.target || !args['canary-summary']) throw coded('usage', { help: 'toolkit-sync.mjs <install-assess|install-apply|upgrade-assess|upgrade-apply> --source <root> --target <root> --canary-summary <approved-json> [--assessed-at <UTC>] [--execution-plan <sha256> --public-plan <sha256>] [--topology direct|worktree --worktree-root <absent-root> --worktree-ref refs/heads/<new-ref>]' });
  const topology = args.topology === 'worktree' ? { kind: 'worktree', root: args['worktree-root'], branch: args['worktree-ref'] } : { kind: 'direct' };
  const input = { sourceRoot: resolve(args.source), targetRoot: resolve(args.target), assessedAt: args['assessed-at'], canary: JSON.parse(await readFile(resolve(args['canary-summary']), 'utf8')), topology };
  const fn = { 'install-assess': installAssess, 'install-apply': installApply, 'upgrade-assess': upgradeAssess, 'upgrade-apply': upgradeApply }[command];
  const result = await fn(command.endsWith('apply') ? { ...input, executionPlanId: args['execution-plan'], publicPlanId: args['public-plan'] } : input); process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url))) main().catch((error) => {
  const safe = { ok: false, code: error.code ?? 'toolkit-sync-error' };
  for (const key of ['completedOperations', 'changedPaths', 'missingSuccessfulCheckpoint', 'recoveryChoices', 'classifier']) if (error[key] !== undefined) safe[key] = error[key];
  process.stderr.write(`${JSON.stringify(safe, null, 2)}\n`); process.exitCode = 1;
});
