#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { appendFile, cp, lstat, mkdir, mkdtemp, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { isAbsolute, posix, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import process from 'node:process';

export const SOURCE_IDENTITY = 'Domestic0641/openspec-governance-kit';
export const RUNTIME_HELP = 'npm install --global @fission-ai/openspec@1.8.0';
const PUBLIC_FIELDS = ['schema', 'assessedAt', 'source', 'target', 'worktree', 'classifier', 'operations', 'runtime', 'selectedTools', 'repositoryRoots', 'validation', 'recovery'];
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
  const env = { ...process.env, ...extra, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_ATTR_NOSYSTEM: '1', GIT_PAGER: 'cat', GIT_EDITOR: ':', GIT_SEQUENCE_EDITOR: ':', GIT_TERMINAL_PROMPT: '0', GIT_OPTIONAL_LOCKS: '0' };
  for (const key of ['GIT_DIR', 'GIT_WORK_TREE', 'GIT_INDEX_FILE', 'GIT_OBJECT_DIRECTORY', 'GIT_ALTERNATE_OBJECT_DIRECTORIES', 'GIT_REPLACE_REF_BASE']) delete env[key];
  return env;
}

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

export async function assess({ sourceRoot, targetRoot, assessedAt = new Date().toISOString(), canary = null }) {
  const source = await gitIdentity(sourceRoot, 'source'); const target = await gitIdentity(targetRoot, 'target');
  if (sourceRoot === targetRoot || source.status.length || target.status.length) throw coded('repository-not-clean');
  const compatibility = JSON.parse(await readFile(resolve(sourceRoot, '.openspec-kit/config/openspec-compatibility.json'), 'utf8'));
  const contract = JSON.parse(await readFile(resolve(sourceRoot, '.openspec-kit/config/toolkit-fingerprints.json'), 'utf8'));
  const observations = await observeTarget(targetRoot, contract);
  const classifier = classify(contract, { ...observations, clean: true });
  const selectedTools = compatibility.selectedTools;
  if (!Array.isArray(selectedTools) || selectedTools.length === 0 || selectedTools.some((id) => !compatibility.supportedTools.includes(id))) throw coded('unsupported-selected-tool');
  const repositoryRoots = assertUniquePaths(selectedTools.flatMap((id) => compatibility.toolDiscovery[id]?.repositoryLocalSkillRoots ?? []));
  const worktree = await assessWorktree(targetRoot, target.commit);
  const operations = [{ id: 'worktree-create', root: worktree.root, branch: worktree.branch, baseCommit: target.commit, commonGitDirectory: worktree.commonGitDirectory }, { id: 'payload', roots: ['.openspec-kit/'] }, { id: 'managed-block', path: 'AGENTS.md' }, { id: 'openspec-setup', tools: selectedTools }, { id: 'skill-projection', roots: repositoryRoots }, { id: 'installed-state', path: '.openspec-kit/install-state.json' }];
  const executionPayload = {
    schema: 'toolkit-installation-execution-payload/v1', assessedAt, source, target: { ...target, primaryRoot: pathToFileURL(await realpath(targetRoot)).href }, worktree, classifier,
    operations, runtime: { requiredVersion: compatibility.requiredOpenSpecVersion, compatibilityRevision: compatibility.contractRevision }, canary,
    selectedTools: [...selectedTools].sort(), repositoryRoots, validation: ['runtime-preflight', 'generated-shape', 'projection-hashes', 'scoped-diff'],
    git: { callbackNeutral: true, configNoSystem: true, attributesNoSystem: true }, recovery: ['retain-and-inspect', 'approved-exact-revert']
  };
  return makePlan(executionPayload);
}

export async function applyApproved({ sourceRoot, targetRoot, executionPlanId, publicPlanId, assessedAt, canary }) {
  const recomputed = await assess({ sourceRoot, targetRoot, assessedAt, canary });
  if (recomputed.executionPlanId !== executionPlanId || recomputed.publicPlanId !== publicPlanId) throw coded('plan-drift');
  if (recomputed.executionPayload.classifier.class !== 'clean-install') throw coded('target-not-installable');
  const installationRoot = new URL(recomputed.executionPayload.worktree.root);
  const installationPath = installationRoot.pathname;
  const worktreeCreate = spawnSync('git', ['-C', targetRoot, 'worktree', 'add', '-b', recomputed.executionPayload.worktree.branch, installationPath, recomputed.executionPayload.worktree.baseCommit], { encoding: 'utf8', env: containedGitEnv() });
  if (worktreeCreate.status !== 0) throw coded('worktree-create-failed', { operation: 'worktree-create', retainedPath: installationPath });
  const sourceFiles = git(sourceRoot, ['ls-files', '-z', '.openspec-kit']).split('\0').filter(Boolean).filter((path) => path !== '.openspec-kit/install-state.json');
  for (const path of assertUniquePaths(sourceFiles)) {
    const stat = await lstat(resolve(sourceRoot, path));
    if (!stat.isFile() || stat.isSymbolicLink()) throw coded('unsafe-source-payload');
    await mkdir(resolve(installationPath, posix.dirname(path)), { recursive: true });
    await cp(resolve(sourceRoot, path), resolve(installationPath, path), { force: false, errorOnExist: true });
  }
  const managedBlock = await readFile(resolve(sourceRoot, '.openspec-kit/templates/agents-block.md'), 'utf8');
  const agentsPath = resolve(installationPath, 'AGENTS.md');
  try { await lstat(agentsPath); await appendFile(agentsPath, `\n${managedBlock}`); }
  catch (error) { if (error.code !== 'ENOENT') throw error; await writeFile(agentsPath, managedBlock, { flag: 'wx' }); }
  const generationHome = await mkdtemp(resolve(tmpdir(), 'osgk-generation-'));
  try {
    const env = { ...process.env, XDG_CONFIG_HOME: resolve(generationHome, 'xdg'), CODEX_HOME: resolve(generationHome, 'codex'), OPENSPEC_TELEMETRY: '0', DO_NOT_TRACK: '1', NO_UPDATE_NOTIFIER: '1' };
    await mkdir(resolve(env.XDG_CONFIG_HOME, 'openspec'), { recursive: true }); await mkdir(env.CODEX_HOME, { recursive: true });
    await cp(resolve(sourceRoot, '.openspec-kit/config/openspec-generation/openspec/config.json'), resolve(env.XDG_CONFIG_HOME, 'openspec/config.json'), { force: false, errorOnExist: true });
    const setup = spawnSync('openspec', ['init', installationPath, '--tools', recomputed.executionPayload.selectedTools.join(','), '--profile', 'custom', '--no-animation', '--no-copilot-cloud'], { encoding: 'utf8', env });
    if (setup.status !== 0) throw coded('openspec-setup-failed', { operation: 'openspec-init' });
  } finally { await rm(generationHome, { recursive: true, force: true }); }
  for (const root of recomputed.executionPayload.repositoryRoots) {
    for (const skill of await canonicalSkills(sourceRoot)) {
      const from = resolve(sourceRoot, '.agents/skills', skill); const to = resolve(installationPath, root, skill);
      try { await lstat(to); throw coded('projection-collision'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
      await mkdir(resolve(installationPath, root), { recursive: true }); await cp(from, to, { recursive: true, errorOnExist: true, force: false });
    }
  }
  const primaryAfter = await gitIdentity(targetRoot, 'target');
  for (const field of ['identity', 'commit', 'tree', 'branch']) if (primaryAfter[field] !== recomputed.executionPayload.target[field]) throw coded('primary-checkout-changed', { retainedPath: installationPath });
  if (primaryAfter.status.length) throw coded('primary-checkout-changed', { retainedPath: installationPath });
  const state = { schema: 'toolkit-installation-state/v1', result: 'success', assessedAt, source: recomputed.publicPayload.source, target: recomputed.publicPayload.target, worktree: recomputed.publicPayload.worktree, publicPlanId, runtime: recomputed.publicPayload.runtime, payloadRoots: ['.openspec-kit/'], customSkills: await canonicalSkills(sourceRoot), selectedTools: recomputed.publicPayload.selectedTools, repositoryRoots: recomputed.publicPayload.repositoryRoots, generatedIntegration: { status: 'generated' }, managedBlock: { status: 'installed' }, validation: recomputed.publicPayload.validation };
  await writeFile(resolve(installationPath, '.openspec-kit/install-state.json'), `${JSON.stringify(state, null, 2)}\n`, { flag: 'wx' });
  return { ...recomputed, changedPaths: sourceFiles, installedState: state, retainedWorktree: installationPath };
}

async function assessWorktree(targetRoot, baseCommit) {
  try { await lstat(FINANCE_WORKTREE); throw coded('worktree-path-exists'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  if (git(targetRoot, ['show-ref', '--verify', '--quiet', `refs/heads/${FINANCE_BRANCH}`], false).status === 0) throw coded('worktree-branch-exists');
  const registrations = git(targetRoot, ['worktree', 'list', '--porcelain']).split(/\r?\n/u).filter((line) => line.startsWith('worktree ')).map((line) => resolve(line.slice('worktree '.length)));
  if (registrations.includes(resolve(FINANCE_WORKTREE))) throw coded('worktree-registration-exists');
  const common = git(targetRoot, ['rev-parse', '--git-common-dir']).trim();
  return { root: pathToFileURL(resolve(FINANCE_WORKTREE)).href, branch: FINANCE_BRANCH, baseCommit, commonGitDirectory: pathToFileURL(await realpath(resolve(targetRoot, common))).href, registration: 'absent', retained: true };
}

export async function canonicalSkills(sourceRoot) {
  return git(sourceRoot, ['ls-files', '-z', '.agents/skills/osgk-*/SKILL.md']).split('\0').filter(Boolean).map((path) => path.split('/')[2]).sort();
}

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

function coded(code, details = {}) { const error = new Error(code); error.code = code; Object.assign(error, details); return error; }

async function main() {
  const [command, ...rest] = process.argv.slice(2); const args = Object.fromEntries(rest.reduce((pairs, token, index) => token.startsWith('--') ? [...pairs, [token.slice(2), rest[index + 1]]] : pairs, []));
  if (!['assess', 'apply'].includes(command) || !args.source || !args.target) throw coded('usage', { help: 'toolkit-sync.mjs <assess|apply> --source <root> --target <root> [--assessed-at <UTC>] [--execution-plan <sha256> --public-plan <sha256>]' });
  const input = { sourceRoot: resolve(args.source), targetRoot: resolve(args.target), assessedAt: args['assessed-at'] };
  const result = command === 'assess' ? await assess(input) : await applyApproved({ ...input, executionPlanId: args['execution-plan'], publicPlanId: args['public-plan'] });
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(new URL(import.meta.url).pathname)) main().catch((error) => { process.stderr.write(`${JSON.stringify({ ok: false, code: error.code ?? 'toolkit-sync-error', ...Object.fromEntries(Object.entries(error).filter(([key]) => !['stack', 'message'].includes(key))) }, null, 2)}\n`); process.exitCode = 1; });
