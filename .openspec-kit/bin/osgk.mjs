#!/usr/bin/env node
import { createHash, randomBytes } from 'node:crypto';
import { cp, lstat, mkdir, mkdtemp, readFile, readdir, realpath, rename, rmdir, stat, unlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import process from 'node:process';
import { createInterface } from 'node:readline/promises';
import { distributionPaths, parseGithubIdentity } from './toolkit-sync.mjs';
import { resolveExecutable } from './openspec-preflight.mjs';

export const DISCLOSURE_SCHEMA = 'osgk-disclosure/v1';
export const SOURCE_IDENTITY = 'Domestic0641/openspec-governance-kit';
const CHECKPOINT_NAME = 'OpenSpec Governance Kit';
const CHECKPOINT_EMAIL = 'osgk@users.noreply.github.com';

function coded(code, details = {}) { const error = new Error(code); error.code = code; Object.assign(error, details); return error; }
function hash(bytes) { return createHash('sha256').update(bytes).digest('hex'); }
export function canonicalize(value) {
  if (value === null || typeof value === 'boolean' || typeof value === 'string') return JSON.stringify(value);
  if (typeof value === 'number' && Number.isFinite(value)) return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonicalize).join(',')}]`;
  if (value && typeof value === 'object') return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${canonicalize(value[key])}`).join(',')}}`;
  throw coded('non-canonical-value');
}
export function escapeTerminal(value) {
  let result = '';
  for (const character of String(value)) {
    const code = character.codePointAt(0);
    if (character === '\n') result += '\\n'; else if (character === '\r') result += '\\r'; else if (character === '\t') result += '\\t';
    else if (code === 0x1b) result += '\\u001b';
    else if (code < 0x20 || (code >= 0x7f && code <= 0x9f) || (code >= 0x202a && code <= 0x202e) || (code >= 0x2066 && code <= 0x2069)) result += `\\u${code.toString(16).padStart(4, '0')}`;
    else result += character;
  }
  return result;
}
function terminalSafe(value) {
  if (Array.isArray(value)) return value.map(terminalSafe);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).filter(([key]) => !/remote|credential|privateRoot|privateRef/iu.test(key)).map(([key, item]) => [key, terminalSafe(item)]));
  return typeof value === 'string' ? escapeTerminal(value) : value;
}
export function makeDisclosure(kind, facts) {
  const payload = { schema: DISCLOSURE_SCHEMA, kind, facts: terminalSafe(facts) };
  return { ...payload, planId: hash(Buffer.from(canonicalize(payload), 'utf8')) };
}
function disclosureSummary(disclosure) {
  const facts = disclosure.facts;
  if (disclosure.kind === 'create-project') return [
    `Target: ${facts.target}`,
    `What will happen: create a new Git project on branch ${facts.branch}, add ${facts.files.join(', ')}, and commit "${facts.commit}".`,
    'What stays untouched: no existing project is changed; the new project appears at the target only after creation succeeds.',
    'If you cancel: the target is not created.',
    `Cleanup ownership: temporary files are removed automatically when safe. If cleanup cannot be proven safe, the command stops and reports the retained path for you to inspect and remove.`,
  ];
  const pathCount = new Set(facts.operations.flatMap((operation) => operation.paths)).size;
  const checkpointRoot = facts.topology?.kind === 'worktree' ? facts.topology.root : facts.target;
  return [
    `Target: ${facts.target}`,
    `What will happen: ${facts.route === 'upgrade' ? 'upgrade' : 'install'} the Governance Kit by changing ${pathCount} disclosed kit-managed paths.`,
    `Checkpoint: create commit "${facts.checkpoint.message}" in the selected target repository at ${checkpointRoot}.`,
    'What stays untouched: product files outside the disclosed kit-managed paths are not changed.',
    'If you cancel: no toolkit changes are made.',
    'If the operation fails after writing: the exact changed state is kept for inspection; do not rerun over it. Choose retain-and-inspect, or authorize an exact revert to the previous checkpoint.',
    'Cleanup ownership: temporary validation files are removed automatically when safe. If a retained temporary path is reported, you must inspect it and decide when to remove it.',
  ];
}
export function renderDisclosure(disclosure) {
  return [`\n${disclosure.kind === 'create-project' ? 'Create local project' : 'Apply Governance Kit'}`, ...disclosureSummary(disclosure), '', `Plan: ${disclosure.planId}`, 'Technical details (JSON):', JSON.stringify(disclosure.facts, null, 2), '', `Type "approve" to perform only the changes described above.`].join('\n');
}
function containedEnv(extra = {}) {
  const inherited = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith('GIT_')));
  delete inherited.NODE_TEST_CONTEXT;
  const forced = [['core.hooksPath', '/dev/null'], ['core.fsmonitor', 'false'], ['maintenance.auto', 'false'], ['commit.gpgSign', 'false'], ['tag.gpgSign', 'false']];
  const env = { ...inherited, ...extra, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_ATTR_NOSYSTEM: '1', GIT_ATTRIBUTES_FILE: '/dev/null', GIT_NO_REPLACE_OBJECTS: '1', GIT_NO_LAZY_FETCH: '1', GIT_TERMINAL_PROMPT: '0', GIT_PAGER: 'cat', GIT_EDITOR: ':', GIT_OPTIONAL_LOCKS: '0', GIT_CONFIG_COUNT: String(forced.length) };
  forced.forEach(([key, value], index) => { env[`GIT_CONFIG_KEY_${index}`] = key; env[`GIT_CONFIG_VALUE_${index}`] = value; }); return env;
}
function run(command, args, options = {}) {
  const result = spawnSync(command, args, { encoding: 'utf8', env: containedEnv(options.env), cwd: options.cwd });
  if (result.status !== 0) throw coded(options.code ?? 'command-failed', { status: result.status, operation: options.operation ?? command });
  return result.stdout;
}
function runPortable(command, args, options = {}) {
  if (process.platform !== 'win32' || !/\.cmd$/iu.test(command)) return run(command, args, options);
  const tokens = [command, ...args];
  if (tokens.some((token) => /["%!^&|<>\r\n]/u.test(token))) throw coded(options.code ?? 'command-failed', { status: null, operation: options.operation ?? command });
  const line = `""${command}" ${args.map((token) => `"${token}"`).join(' ')}"`;
  const result = spawnSync(process.env.COMSPEC ?? 'cmd.exe', ['/d', '/s', '/v:off', '/c', line], { encoding: 'utf8', env: containedEnv(options.env), cwd: options.cwd, windowsVerbatimArguments: true });
  if (result.status !== 0) throw coded(options.code ?? 'command-failed', { status: result.status, operation: options.operation ?? command });
  return result.stdout;
}
function git(root, args, options = {}) { return run('git', ['-C', root, ...args], { ...options, operation: args[0] }); }
function assertNoSubmodules(root, commits) {
  for (const commit of commits) {
    const entries = git(root, ['ls-tree', '-r', '-z', '--full-tree', commit]).split('\0').filter(Boolean);
    for (const entry of entries) {
      const separator = entry.indexOf('\t'); const metadata = entry.slice(0, separator).split(' '); const path = entry.slice(separator + 1);
      if (separator < 0 || metadata.length !== 3 || metadata[0] === '160000' || path === '.gitmodules' || path.endsWith('/.gitmodules')) throw coded('source-submodule-rejected', { commit });
    }
  }
}
async function inventory(root, prefix = '') {
  const output = [];
  async function visit(directory, base) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const path = join(directory, entry.name); const name = base ? `${base}/${entry.name}` : entry.name; const info = await lstat(path);
      if (info.isSymbolicLink() || (!info.isDirectory() && !info.isFile())) throw coded('unsafe-package-entry', { name });
      if (info.isDirectory()) await visit(path, name); else output.push([name, info.mode & 0o777, info.size]);
    }
  }
  await visit(root, prefix); return output.sort((a, b) => a[0].localeCompare(b[0]));
}
function isWithin(parent, child) { const rel = relative(parent, child); return rel === '' || (!rel.startsWith(`..${sep}`) && rel !== '..' && !isAbsolute(rel)); }
async function absent(errorPromise) { try { await errorPromise; return false; } catch (error) { if (error.code === 'ENOENT') return true; throw error; } }

async function resolveTarget(value) {
  if (typeof value !== 'string' || !value || /[\0\r\n]/u.test(value)) throw coded('unsafe-target');
  const candidate = resolve(value); const exists = !await absent(lstat(candidate));
  if (exists) {
    const root = await realpath(candidate); const top = git(root, ['rev-parse', '--show-toplevel']).trim(); if (await realpath(top) !== root) throw coded('target-not-git-root');
    return { kind: 'existing', root };
  }
  const parent = await realpath(dirname(candidate)); const name = basename(candidate); if (!name || name === '.' || name === '..') throw coded('unsafe-target');
  return { kind: 'absent', root: join(parent, name), parent, name };
}
export async function createTargetLease(value) {
  const target = await resolveTarget(value);
  const boundPath = target.kind === 'existing' ? target.root : target.parent;
  const identity = await lstat(boundPath);
  return Object.freeze({ schema: 'osgk-target-lease/v1', kind: target.kind, root: target.root, parent: target.parent ?? null, dev: identity.dev, ino: identity.ino });
}
export async function validateTargetLease(lease) {
  if (!lease || lease.schema !== 'osgk-target-lease/v1' || !['existing', 'absent'].includes(lease.kind)) throw coded('target-lease-invalid');
  const boundPath = lease.kind === 'existing' ? lease.root : lease.parent;
  let current;
  try { current = await lstat(boundPath); } catch { throw coded('target-identity-drift'); }
  if (!current.isDirectory() || current.isSymbolicLink() || current.dev !== lease.dev || current.ino !== lease.ino || await realpath(boundPath) !== boundPath) throw coded('target-identity-drift');
  if (lease.kind === 'existing') {
    const target = await resolveTarget(lease.root);
    if (target.kind !== 'existing' || target.root !== lease.root) throw coded('target-identity-drift');
  } else if (!await absent(lstat(lease.root))) throw coded('target-identity-drift');
  return true;
}
export async function safeOwnedCleanup(root, identity) {
  const retained = () => ({ removed: false, retainedPath: pathToFileURL(root).href });
  try {
    const rootNow = await lstat(root); if (!rootNow.isDirectory() || rootNow.isSymbolicLink() || rootNow.dev !== identity.dev || rootNow.ino !== identity.ino) return retained();
    const entries = [];
    async function scan(directory) {
      for (const name of (await readdir(directory)).sort()) { const path = join(directory, name); const info = await lstat(path); if (info.isSymbolicLink() || (!info.isFile() && !info.isDirectory()) || info.dev !== identity.dev) throw coded('cleanup-uncertain'); entries.push({ path, dev: info.dev, ino: info.ino, directory: info.isDirectory() }); if (info.isDirectory()) await scan(path); }
    }
    await scan(root);
    for (const entry of entries.reverse()) { const now = await lstat(entry.path); if (now.dev !== entry.dev || now.ino !== entry.ino || now.isDirectory() !== entry.directory || now.isSymbolicLink()) throw coded('cleanup-uncertain'); if (entry.directory) await rmdir(entry.path); else await unlink(entry.path); }
    const final = await lstat(root); if (final.dev !== identity.dev || final.ino !== identity.ino || !final.isDirectory() || final.isSymbolicLink()) return retained(); await rmdir(root); return { removed: true };
  } catch { return retained(); }
}

function configValues(root, pattern) {
  const result = spawnSync('git', ['-C', root, 'config', '--local', '--no-includes', '--get-regexp', pattern], { encoding: 'utf8', env: containedEnv() });
  return result.status === 0 ? result.stdout.trim().split(/\r?\n/u).filter(Boolean) : [];
}
export async function qualifySource(sourceRoot, targetRoot) {
  sourceRoot = await realpath(resolve(sourceRoot));
  const gitTopLevel = await realpath(git(sourceRoot, ['rev-parse', '--show-toplevel']).trim());
  if (gitTopLevel !== sourceRoot) throw coded('source-not-canonical-git-root');
  if (isWithin(sourceRoot, targetRoot) || isWithin(targetRoot, sourceRoot)) throw coded('unsafe-source-target-layout');
  const remoteNames = git(sourceRoot, ['remote']).trim().split(/\r?\n/u).filter(Boolean);
  const remoteUrls = remoteNames.flatMap((name) => [git(sourceRoot, ['remote', 'get-url', '--all', name]), git(sourceRoot, ['remote', 'get-url', '--push', '--all', name])].flatMap((value) => value.trim().split(/\r?\n/u).filter(Boolean)));
  let identities;
  try { identities = [...new Set(remoteUrls.map((url) => parseGithubIdentity(url, 'source')))]; } catch { throw coded('source-identity-ambiguous', { remediation: 'Use a normal full clone of the canonical repository; do not fetch or repair this checkout automatically.' }); }
  if (remoteNames.length !== 1 || identities.length !== 1 || identities[0] !== SOURCE_IDENTITY) throw coded('source-identity-ambiguous', { remediation: 'Use a normal full clone of the canonical repository; do not fetch or repair this checkout automatically.' });
  if (git(sourceRoot, ['status', '--porcelain=v1', '--untracked-files=all']).trim()) throw coded('source-not-clean');
  if (git(sourceRoot, ['rev-parse', '--is-shallow-repository']).trim() !== 'false') throw coded('source-history-incomplete', { remediation: 'Use a normal full clone; do not fetch into this checkout.' });
  const unsafeConfig = configValues(sourceRoot, '^(remote\..*\.(promisor|partialCloneFilter|uploadpack|proxy)|extensions\.partialClone|filter\..*\.(clean|smudge|process|required)|include\.|core\.(hooksPath|fsmonitor|attributesFile)|maintenance\.|url\..*\.(insteadOf|pushInsteadOf)|credential\.)');
  if (unsafeConfig.length) throw coded(unsafeConfig.some((line) => /promisor|partialClone/iu.test(line)) ? 'source-partial-clone-rejected' : 'source-callback-config-rejected');
  if (git(sourceRoot, ['for-each-ref', '--format=%(refname)', 'refs/replace']).trim()) throw coded('source-callback-config-rejected');
  const common = resolve(sourceRoot, git(sourceRoot, ['rev-parse', '--git-common-dir']).trim());
  if (!await absent(lstat(join(common, 'info/grafts')))) throw coded('source-callback-config-rejected');
  if (!await absent(lstat(join(common, 'objects/info/alternates')))) throw coded('source-callback-config-rejected');
  const commit = git(sourceRoot, ['rev-parse', 'HEAD']).trim(); const tree = git(sourceRoot, ['rev-parse', 'HEAD^{tree}']).trim();
  let bounded = null;
  try { bounded = JSON.parse(await readFile(join(common, 'osgk-bounded-source.json'), 'utf8')); } catch (error) { if (error.code !== 'ENOENT') throw coded('bounded-source-proof-invalid'); }
  if (bounded) {
    if (bounded.schema !== 'osgk-private-release-acquisition/v1' || bounded.sourceIdentity !== SOURCE_IDENTITY || bounded.commit !== commit || bounded.tree !== tree || !/^v\d+\.\d+\.\d+$/u.test(bounded.selectedTag ?? '') || !Array.isArray(bounded.predecessorCommits) || !Array.isArray(bounded.predecessorTags) || !Array.isArray(bounded.predecessorTagIdentities)) throw coded('bounded-source-proof-invalid');
    if (git(sourceRoot, ['rev-parse', `refs/tags/${bounded.selectedTag}`]).trim() !== bounded.tagObject || git(sourceRoot, ['rev-parse', `refs/tags/${bounded.selectedTag}^{commit}`]).trim() !== commit) throw coded('bounded-source-proof-invalid');
    const allowedTags = new Set([bounded.selectedTag, ...bounded.predecessorTags]);
    const actualTags = git(sourceRoot, ['for-each-ref', '--format=%(refname:strip=2)', 'refs/tags']).trim().split(/\r?\n/u).filter(Boolean);
    if (actualTags.some((tag) => !allowedTags.has(tag)) || git(sourceRoot, ['for-each-ref', '--format=%(refname)', 'refs/heads', 'refs/remotes']).trim()) throw coded('bounded-source-proof-invalid');
    for (const predecessor of bounded.predecessorTagIdentities) {
      if (!bounded.predecessorTags.includes(predecessor?.tag) || !/^[0-9a-f]{40}$/u.test(predecessor?.tagObject ?? '') || !bounded.predecessorCommits.includes(predecessor?.commit) || git(sourceRoot, ['rev-parse', `refs/tags/${predecessor.tag}`]).trim() !== predecessor.tagObject || git(sourceRoot, ['rev-parse', `refs/tags/${predecessor.tag}^{commit}`]).trim() !== predecessor.commit) throw coded('bounded-source-proof-invalid');
    }
    const closure = spawnSync('git', ['-C', sourceRoot, 'fsck', '--unreachable', '--no-reflogs'], { encoding: 'utf8', env: containedEnv() });
    if (closure.status !== 0 || closure.stdout.trim()) throw coded('bounded-source-proof-invalid');
  }
  const evidence = JSON.parse(await readFile(join(sourceRoot, '.openspec-kit/config/toolkit-release-evidence.json'), 'utf8'));
  if (evidence.schema !== 'toolkit-release-evidence/v1' || !Array.isArray(evidence.v1)) throw coded('release-evidence-invalid');
  for (const item of evidence.v1) if (!item || !/^[0-9a-f]{64}$/u.test(item.publicPlanId) || !['sourceCommit', 'baseline', 'resultCheckpoint', 'resultTree'].every((field) => /^[0-9a-f]{40}$/u.test(item[field])) || item.pathSetContract !== 'v1-distribution-plus-generated-and-state' || typeof item.evidence !== 'string' || !item.evidence) throw coded('release-evidence-invalid');
  const predecessors = [...new Set(evidence.v1.map(({ sourceCommit }) => sourceCommit))];
  for (const predecessor of predecessors) if (!/^[0-9a-f]{40}$/u.test(predecessor) || spawnSync('git', ['-C', sourceRoot, 'cat-file', '-e', `${predecessor}^{commit}`], { env: containedEnv() }).status !== 0) throw coded('predecessor-object-missing', { remediation: bounded ? 'Repeat bounded acquisition; do not widen the fetch.' : 'Use a normal full clone containing the recorded predecessor; do not fetch automatically.' });
  assertNoSubmodules(sourceRoot, [commit, ...predecessors]);
  const paths = await distributionPaths(sourceRoot);
  return { source: sourceRoot, manifest: { sourceIdentity: SOURCE_IDENTITY, sourceCommit: commit, sourceTree: tree, acquisition: bounded }, predecessors, paths };
}

async function treeDigest(root) {
  const entries = await inventory(root); const values = [];
  for (const [name, mode] of entries) values.push([name, mode, hash(await readFile(join(root, name)))]); return canonicalize(values);
}
async function optionalHash(path) { try { return hash(await readFile(path)); } catch (error) { if (error.code === 'ENOENT') return null; throw error; } }
async function runCanary(sourceRoot) {
  const root = await mkdtemp(join(tmpdir(), 'osgk-canary-')); const identity = await lstat(root);
  const userRoot = process.env.HOME ?? ''; const userPaths = [resolve(process.env.XDG_CONFIG_HOME ?? join(userRoot, '.config'), 'openspec/config.json'), resolve(process.env.CODEX_HOME ?? join(userRoot, '.codex'), 'config.toml')]; const before = await Promise.all(userPaths.map(optionalHash));
  try {
    const xdg = join(root, 'xdg'); const codex = join(root, 'codex'); const project = join(root, 'project'); await mkdir(join(xdg, 'openspec'), { recursive: true }); await mkdir(codex); await mkdir(project);
    await cp(join(sourceRoot, '.openspec-kit/config/openspec-generation/openspec/config.json'), join(xdg, 'openspec/config.json'));
    const env = { XDG_CONFIG_HOME: xdg, CODEX_HOME: codex, OPENSPEC_TELEMETRY: '0', DO_NOT_TRACK: '1', NO_UPDATE_NOTIFIER: '1' };
    const openspec = await resolveExecutable('openspec');
    runPortable(openspec, ['init', project, '--tools', 'codex', '--profile', 'custom', '--no-animation', '--no-copilot-cloud'], { env, code: 'canary-init-failed' });
    const expectedRoot = join(sourceRoot, '.agents/skills'); const actualRoot = join(project, '.agents/skills');
    const expected = (await readdir(expectedRoot)).filter((name)=>name.startsWith('openspec-')).sort(); const actual = (await readdir(actualRoot)).filter((name)=>name.startsWith('openspec-')).sort();
    if (JSON.stringify(actual) !== JSON.stringify(expected)) throw coded('canary-shape-mismatch');
    for (const skill of expected) if (await treeDigest(join(expectedRoot, skill)) !== await treeDigest(join(actualRoot, skill))) throw coded('canary-content-mismatch');
    if (JSON.stringify(await Promise.all(userPaths.map(optionalHash))) !== JSON.stringify(before)) throw coded('user-configuration-changed');
    const cleanup = await safeOwnedCleanup(root, identity); if (!cleanup.removed) throw coded('canary-cleanup-uncertain', cleanup);
    return { schema: 'toolkit-generation-canary/v1', result: 'passed', generatedSkills: expected, userConfigurationUnchanged: true, cleanup: 'removed' };
  } catch (error) { const cleanup = await safeOwnedCleanup(root, identity); if (!cleanup.removed) error.retainedPath = cleanup.retainedPath; throw error; }
}

async function createProject(target, interaction, output) {
  const stage = join(target.parent, `.osgk-create-${randomBytes(12).toString('hex')}`);
  const facts = { target: target.root, stagingPath: stage, branch: 'main', files: ['README.md'], commit: 'chore: initialize local project', commitIdentity: `${CHECKPOINT_NAME} <${CHECKPOINT_EMAIL}>`, remote: 'none', finalOperation: 'atomic rename' };
  const disclosure = makeDisclosure('create-project', facts); output(renderDisclosure(disclosure));
  if (!interaction.isTTY || await interaction.approve(disclosure) !== 'approve') return { cancelled: true };
  if (!await absent(lstat(target.root)) || !await absent(lstat(stage))) throw coded('creation-path-drift');
  await mkdir(stage, { mode: 0o700 }); const identity = await lstat(stage);
  try {
    git(stage, ['init', '--initial-branch=main']); await writeFile(join(stage, 'README.md'), '# New project\n'); git(stage, ['add', '--', 'README.md']); git(stage, ['-c', `user.name=${CHECKPOINT_NAME}`, '-c', `user.email=${CHECKPOINT_EMAIL}`, 'commit', '-m', 'chore: initialize local project']);
    if (git(stage, ['status', '--porcelain=v1', '--untracked-files=all']).trim() || git(stage, ['branch', '--show-current']).trim() !== 'main' || git(stage, ['remote']).trim()) throw coded('created-project-invalid');
    const parentInfo = await stat(target.parent); const stageInfo = await stat(stage); if (parentInfo.dev !== stageInfo.dev || !await absent(lstat(target.root))) throw coded('creation-path-drift');
    await rename(stage, target.root); return { root: await realpath(target.root), created: true };
  } catch (error) { if (!await absent(lstat(stage))) { const cleanup = await safeOwnedCleanup(stage, identity); if (!cleanup.removed) error.retainedPath = cleanup.retainedPath; } throw error; }
}
function planFacts(route, targetRoot, plan) {
  return { route, target: targetRoot, source: { identity: SOURCE_IDENTITY, commit: plan.executionPayload.source.commit, tree: plan.executionPayload.source.tree }, predecessor: plan.publicPayload.predecessor ?? null, executionPlanId: plan.executionPlanId, publicPlanId: plan.publicPlanId, operations: plan.executionPayload.operations.map(({ id, paths }) => ({ id, paths })), topology: plan.publicPayload.topology, validation: plan.publicPayload.validation, checkpoint: { message: route === 'install' ? 'chore: install OpenSpec Governance Kit' : 'chore: upgrade OpenSpec Governance Kit', identity: `${CHECKPOINT_NAME} <${CHECKPOINT_EMAIL}>` }, failure: 'retain exact changed state for inspection', recovery: plan.publicPayload.recovery };
}
export async function checkpoint(engine, targetRoot, route, result) {
  try {
    for (const path of result.changedPaths) git(targetRoot, ['add', '-A', '--', path]);
    for (const candidate of result.checkpointCandidates) {
      const line = git(targetRoot, ['ls-files', '--stage', '--', candidate.path]).trim(); const stagedBlob = line ? line.split(/\s+/u)[1] : null;
      if (stagedBlob !== candidate.blob) throw coded('checkpoint-candidate-mismatch');
    }
    const parent = git(targetRoot, ['rev-parse', 'HEAD']).trim(); const state = result.checkpointCandidates.find(({ path }) => path === '.openspec-kit/install-state.json'); if (!state) throw coded('checkpoint-state-missing');
    git(targetRoot, ['-c', `user.name=${CHECKPOINT_NAME}`, '-c', `user.email=${CHECKPOINT_EMAIL}`, 'commit', '-m', route === 'install' ? 'chore: install OpenSpec Governance Kit' : 'chore: upgrade OpenSpec Governance Kit', '--', ...result.changedPaths]);
    return engine.verifyInstalledCheckpoint({ targetRoot, expectedParent: parent, expectedPaths: result.changedPaths, expectedStateBlob: state.blob });
  } catch (error) {
    error.completedOperations ??= result.completedOperations ?? [];
    error.changedPaths ??= result.changedPaths ?? [];
    error.missingSuccessfulCheckpoint = true;
    error.recoveryChoices ??= result.publicPayload?.recovery ?? ['retain-and-inspect', 'approved-exact-revert'];
    throw error;
  }
}

export async function runBootstrap({ target: requestedTarget, targetLease = null, sourceRoot, topology = { kind: 'direct' }, interaction, output = (line) => process.stdout.write(`${line}\n`) }) {
  if (!interaction) throw coded('interaction-required');
  if (typeof requestedTarget !== 'string' || !requestedTarget || /[\0\r\n]/u.test(requestedTarget)) throw coded('explicit-target-required');
  let entryLease = targetLease; const targetCandidate = entryLease?.root ?? resolve(requestedTarget);
  if (entryLease) await validateTargetLease(entryLease);
  output('Qualifying the canonical clean source checkout.'); const sourceLease = await qualifySource(sourceRoot, targetCandidate);
  entryLease ??= await createTargetLease(requestedTarget); await validateTargetLease(entryLease); const target = await resolveTarget(entryLease.root);
  const engine = await import(pathToFileURL(join(sourceLease.source, '.openspec-kit/bin/toolkit-sync.mjs')).href); output('Validating OpenSpec generation in the contained canary.'); const canary = await runCanary(sourceLease.source); output('Assessing the selected target.');
    let targetRoot;
    if (target.kind === 'absent') { const created = await createProject(target, interaction, output); if (created.cancelled) return { status: 'cancelled', route: 'create-and-install' }; targetRoot = created.root; }
    else targetRoot = target.root;
    const hasState = !await absent(lstat(join(targetRoot, '.openspec-kit/install-state.json'))); const route = hasState ? 'upgrade' : 'install'; const assess = route === 'upgrade' ? engine.upgradeAssess : engine.installAssess; const apply = route === 'upgrade' ? engine.upgradeApply : engine.installApply; const assessedAt = new Date().toISOString();
    let plan;
    try { plan = await assess({ sourceRoot: sourceLease.source, targetRoot, assessedAt, canary, topology }); }
    catch (error) { return { status: 'unsupported', route: 'unsupported', reason: error.code ?? 'assessment-failed' }; }
    if (plan.status === 'already-current') {
      output('Recommended pathway: already-current');
      return { status: 'already-current', route: 'already-current', target: targetRoot, source: { identity: SOURCE_IDENTITY, commit: sourceLease.manifest.sourceCommit, tree: sourceLease.manifest.sourceTree } };
    }
    output(`Recommended pathway: ${target.kind === 'absent' ? 'create-and-install' : route}`); const disclosure = makeDisclosure('apply-toolkit', planFacts(route, targetRoot, plan)); output(renderDisclosure(disclosure));
    if (!interaction.isTTY || await interaction.approve(disclosure) !== 'approve') return { status: 'cancelled', route: target.kind === 'absent' ? 'create-and-install' : route };
    if (entryLease.kind === 'existing') await validateTargetLease(entryLease);
    const fresh = await assess({ sourceRoot: sourceLease.source, targetRoot, assessedAt, canary, topology }); const freshDisclosure = makeDisclosure('apply-toolkit', planFacts(route, targetRoot, fresh));
    if (freshDisclosure.planId !== disclosure.planId) throw coded('approval-plan-drift');
    if (entryLease.kind === 'existing') await validateTargetLease(entryLease);
    const result = await apply({ sourceRoot: sourceLease.source, targetRoot, canary, topology, assessedAt: fresh.executionPayload.assessedAt, executionPlanId: fresh.executionPlanId, publicPlanId: fresh.publicPlanId }); const verified = await checkpoint(engine, topology.kind === 'worktree' ? topology.root : targetRoot, route, result);
    return { status: 'success', route: target.kind === 'absent' ? 'create-and-install' : route, target: targetRoot, source: { identity: SOURCE_IDENTITY, commit: sourceLease.manifest.sourceCommit, tree: sourceLease.manifest.sourceTree }, checkpoint: verified };
}

function parseCli(tokens) {
  const result = { positionals: [] };
  for (let index = 0; index < tokens.length; index += 1) { const token = tokens[index]; if (token === '--yes') throw coded('blanket-approval-rejected'); if (token.startsWith('--')) { const value = tokens[++index]; if (!value || value.startsWith('--')) throw coded('usage'); result[token.slice(2)] = value; } else result.positionals.push(token); }
  if (result.positionals.length !== 1) throw coded('usage'); if ((result['worktree-root'] && !result['worktree-ref']) || (!result['worktree-root'] && result['worktree-ref'])) throw coded('usage'); return result;
}
async function cliInteraction() {
  const terminal = process.stdin.isTTY === true && process.stdout.isTTY === true; const reader = createInterface({ input: process.stdin, output: process.stdout });
  return { isTTY: terminal, async approve() { if (!terminal) return null; return (await reader.question('Approval: ')).trim(); }, close() { reader.close(); } };
}
async function main() {
  const args = parseCli(process.argv.slice(2)); const interaction = await cliInteraction();
  try {
    const sourceRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..'); const topology = args['worktree-root'] ? { kind: 'worktree', root: resolve(args['worktree-root']), branch: args['worktree-ref'] } : { kind: 'direct' };
    const result = await runBootstrap({ target: args.positionals[0], sourceRoot, topology, interaction }); const safe = terminalSafe(result); process.stdout.write(`${renderResult(safe)}\nTechnical details (JSON):\n${JSON.stringify(safe, null, 2)}\n`); if (!['success', 'already-current'].includes(result.status)) process.exitCode = result.status === 'cancelled' ? 2 : 1;
  } finally { interaction.close(); }
}
async function invokedAsMain() { try { return process.argv[1] && await realpath(process.argv[1]) === await realpath(fileURLToPath(import.meta.url)); } catch { return false; } }
export function publicFailureDiagnostic(error) {
  const base = { ok: false, code: typeof error?.code === 'string' ? escapeTerminal(error.code) : 'osgk-failed' };
  const guidance = error?.details?.guidance ?? error?.guidance;
  if (typeof guidance === 'string' && guidance.length <= 500 && !/[\0\r\n]/u.test(guidance)) base.guidance = escapeTerminal(guidance);
  const arrayFields = ['completedOperations', 'changedPaths', 'recoveryChoices'];
  const hasLedger = arrayFields.some((field) => error?.[field] !== undefined) || error?.missingSuccessfulCheckpoint !== undefined;
  if (hasLedger) {
    const validArrays = arrayFields.every((field) => Array.isArray(error?.[field]) && error[field].every((value) => typeof value === 'string' && !/[\0\r\n]/u.test(value)));
    if (!validArrays || error?.missingSuccessfulCheckpoint !== true) return { ok: false, code: 'invalid-failure-ledger' };
    for (const field of arrayFields) base[field] = error[field].map(escapeTerminal);
    base.missingSuccessfulCheckpoint = true;
  }
  if (error?.retainedPath !== undefined) {
    if (typeof error.retainedPath !== 'string' || /[\0\r\n]/u.test(error.retainedPath)) return { ok: false, code: 'invalid-failure-ledger' };
    base.retainedPath = escapeTerminal(error.retainedPath);
  }
  return base;
}
export function renderResult(result) {
  if (result.status === 'success') return `Completed: ${result.route}. A verified checkpoint was created at ${result.checkpoint?.checkpoint ?? 'the selected checkout'}.`;
  if (result.status === 'already-current') return 'No changes needed: the target already has this exact Governance Kit version.';
  if (result.status === 'cancelled') return 'Cancelled: no changes from the cancelled approval step were made.';
  if (result.status === 'unsupported') return `Stopped safely before toolkit changes: this target is unsupported (${result.reason}).`;
  return `Stopped with status: ${result.status ?? 'unknown'}.`;
}
export function renderFailureDiagnostic(diagnostic) {
  const lines = [`Failed safely: ${diagnostic.code}.`];
  if (diagnostic.guidance) lines.push(`Next step: ${diagnostic.guidance}`);
  if (diagnostic.missingSuccessfulCheckpoint) {
    lines.push('No successful checkpoint was created. The changed target state was retained for inspection; do not rerun over it.');
    if (diagnostic.changedPaths?.length) lines.push(`Changed paths: ${diagnostic.changedPaths.join(', ')}`);
    lines.push('Recovery choices: retain-and-inspect, or obtain approval for an exact revert to the previous checkpoint.');
  } else lines.push('No retained toolkit changes were reported.');
  if (diagnostic.retainedPath) lines.push(`Cleanup ownership: inspect this retained temporary path and remove it only when safe: ${diagnostic.retainedPath}`);
  else lines.push('Cleanup ownership: the command retained no temporary path requiring your cleanup.');
  return lines.join('\n');
}
if (await invokedAsMain()) main().catch((error) => { const diagnostic = publicFailureDiagnostic(error); process.stderr.write(`${renderFailureDiagnostic(diagnostic)}\nTechnical details (JSON):\n${JSON.stringify(diagnostic)}\n`); process.exitCode = 1; });
