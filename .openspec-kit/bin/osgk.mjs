#!/usr/bin/env node
import { createHash, randomBytes } from 'node:crypto';
import { cp, lstat, mkdir, mkdtemp, readFile, readdir, realpath, rename, rmdir, stat, unlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import process from 'node:process';
import { createInterface } from 'node:readline/promises';

export const DISCLOSURE_SCHEMA = 'osgk-disclosure/v1';
export const RELEASE_SCHEMA = 'osgk-release/v1';
export const SOURCE_IDENTITY = 'Domestic0641/openspec-governance-kit';
export const LIMITS = { tarball: 64 * 1024 * 1024, bundle: 60 * 1024 * 1024, json: 64 * 1024, launcher: 2 * 1024 * 1024 };
const PACKAGE_KEYS = ['bin', 'engines', 'files', 'license', 'name', 'type', 'version'];
const PACKAGE_FILES = [
  ['package.json', 0o644, LIMITS.json],
  ['bin/osgk.mjs', 0o755, LIMITS.launcher],
  ['release/manifest.json', 0o644, LIMITS.json],
  ['release/source.bundle', 0o644, LIMITS.bundle],
];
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
export function renderDisclosure(disclosure) {
  return [`\n${disclosure.kind === 'create-project' ? 'Create local project' : 'Apply Governance Kit'}`, `Plan: ${disclosure.planId}`, JSON.stringify(disclosure.facts, null, 2), `Type "approve" to perform only these changes.`].join('\n');
}
function containedEnv(extra = {}) {
  const inherited = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith('GIT_')));
  delete inherited.NODE_TEST_CONTEXT;
  const forced = [['core.hooksPath', '/dev/null'], ['core.fsmonitor', 'false'], ['maintenance.auto', 'false'], ['commit.gpgSign', 'false'], ['tag.gpgSign', 'false']];
  const env = { ...inherited, ...extra, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_ATTR_NOSYSTEM: '1', GIT_ATTRIBUTES_FILE: '/dev/null', GIT_NO_REPLACE_OBJECTS: '1', GIT_TERMINAL_PROMPT: '0', GIT_PAGER: 'cat', GIT_EDITOR: ':', GIT_OPTIONAL_LOCKS: '0', GIT_CONFIG_COUNT: String(forced.length) };
  forced.forEach(([key, value], index) => { env[`GIT_CONFIG_KEY_${index}`] = key; env[`GIT_CONFIG_VALUE_${index}`] = value; }); return env;
}
function run(command, args, options = {}) {
  const result = spawnSync(command, args, { encoding: 'utf8', env: containedEnv(options.env), cwd: options.cwd });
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
async function readBoundedJson(path) {
  const info = await lstat(path); if (!info.isFile() || info.isSymbolicLink() || info.size > LIMITS.json) throw coded('invalid-json-component');
  try { return JSON.parse(await readFile(path, 'utf8')); } catch { throw coded('malformed-json-component'); }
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
export async function verifyPackageRoot(packageRoot) {
  packageRoot = await realpath(resolve(packageRoot)); const actual = await inventory(packageRoot);
  if (JSON.stringify(actual.map(([name]) => name)) !== JSON.stringify(PACKAGE_FILES.map(([name]) => name).sort())) throw coded('package-inventory-mismatch');
  for (const [name, mode, maximum] of PACKAGE_FILES) {
    const item = actual.find(([path]) => path === name);
    // npm applies the invoking user's umask while materializing its cache and
    // may therefore add group-write permission to the verified tar entry.
    // Accept only that normalization; executable and world-write bits must
    // still match the packed contract exactly.
    const normalizedMode = item ? item[1] & ~0o020 : -1;
    if (!item || normalizedMode !== mode || item[2] > maximum) throw coded('package-component-invalid', { name });
  }
  const metadata = await readBoundedJson(join(packageRoot, 'package.json'));
  if (JSON.stringify(Object.keys(metadata).sort()) !== JSON.stringify(PACKAGE_KEYS) || metadata.name !== '@domestic0641/osgk' || metadata.bin?.osgk !== 'bin/osgk.mjs' || metadata.type !== 'module') throw coded('package-metadata-invalid');
  if (Object.keys(metadata).some((key) => /script|depend|bundled|installConfig/iu.test(key))) throw coded('package-execution-metadata');
  return { packageRoot, metadata };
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

export async function verifyRelease(packageRoot) {
  const manifest = await readBoundedJson(join(packageRoot, 'release/manifest.json')); const bundlePath = join(packageRoot, 'release/source.bundle'); const info = await lstat(bundlePath);
  if (manifest.schema !== RELEASE_SCHEMA || manifest.sourceIdentity !== SOURCE_IDENTITY || !/^[0-9a-f]{40}$/u.test(manifest.sourceCommit) || !/^[0-9a-f]{40}$/u.test(manifest.sourceTree) || !Array.isArray(manifest.refs) || info.size > LIMITS.bundle || hash(await readFile(bundlePath)) !== manifest.bundleSha256) throw coded('release-manifest-invalid');
  const expectedRefs = [{ name: 'refs/osgk/source', tip: manifest.sourceCommit }, ...manifest.refs.filter(({ name }) => name.startsWith('refs/osgk/predecessors/'))].sort((a,b)=>a.name.localeCompare(b.name));
  const actualRefs = run('git', ['bundle', 'list-heads', bundlePath]).trim().split(/\r?\n/u).filter(Boolean).map((line)=>{const [tip,name]=line.split(' ');return {name,tip};}).sort((a,b)=>a.name.localeCompare(b.name));
  if (JSON.stringify(actualRefs) !== JSON.stringify(expectedRefs) || JSON.stringify([...manifest.refs].sort((a,b)=>a.name.localeCompare(b.name))) !== JSON.stringify(expectedRefs)) throw coded('bundle-ref-mismatch');
  return { manifest, bundlePath, expectedRefs };
}
export async function acquireSource(packageRoot, targetRoot) {
  const release = await verifyRelease(packageRoot); const root = await mkdtemp(join(tmpdir(), 'osgk-source-')); const identity = await lstat(root);
  if (isWithin(targetRoot, root)) { const cleanup = await safeOwnedCleanup(root, identity); throw coded('source-containment-failed', cleanup); }
  const source = join(root, 'source');
  try {
    git(root, ['init', source]);
    git(source, ['fetch', '--no-tags', release.bundlePath, ...release.expectedRefs.map(({ name }) => `+${name}:${name}`)]);
    assertNoSubmodules(source, release.expectedRefs.map(({ tip }) => tip));
    git(source, ['remote', 'add', 'origin', `https://github.com/${SOURCE_IDENTITY}.git`]); git(source, ['checkout', '--detach', release.manifest.sourceCommit]);
    const refs = git(source, ['for-each-ref', '--format=%(refname) %(objectname)', 'refs/osgk']).trim().split(/\r?\n/u).filter(Boolean).map((line)=>{const [name,tip]=line.split(' ');return {name,tip};}).sort((a,b)=>a.name.localeCompare(b.name));
    if (JSON.stringify(refs) !== JSON.stringify(release.expectedRefs) || git(source, ['rev-parse', 'HEAD']).trim() !== release.manifest.sourceCommit || git(source, ['rev-parse', 'HEAD^{tree}']).trim() !== release.manifest.sourceTree || git(source, ['status', '--porcelain=v1', '--untracked-files=all']).trim()) throw coded('source-checkout-invalid');
    const fsck = git(source, ['fsck', '--strict', '--no-reflogs', '--unreachable']).trim(); if (fsck) throw coded('bundle-unreachable-object');
    return { root, identity, source, manifest: release.manifest };
  } catch (error) { const cleanup = await safeOwnedCleanup(root, identity); if (!cleanup.removed) error.retainedPath = cleanup.retainedPath; throw error; }
}

async function treeDigest(root) {
  const entries = await inventory(root); const values = [];
  for (const [name, mode] of entries) values.push([name, mode, hash(await readFile(join(root, name)))]); return canonicalize(values);
}
async function optionalHash(path) { try { return hash(await readFile(path)); } catch (error) { if (error.code === 'ENOENT') return null; throw error; } }
async function runCanary(sourceRoot, ownedRoot) {
  const root = join(ownedRoot, 'canary'); await mkdir(root, { mode: 0o700 }); const identity = await lstat(root);
  const userRoot = process.env.HOME ?? ''; const userPaths = [resolve(process.env.XDG_CONFIG_HOME ?? join(userRoot, '.config'), 'openspec/config.json'), resolve(process.env.CODEX_HOME ?? join(userRoot, '.codex'), 'config.toml')]; const before = await Promise.all(userPaths.map(optionalHash));
  try {
    const xdg = join(root, 'xdg'); const codex = join(root, 'codex'); const project = join(root, 'project'); await mkdir(join(xdg, 'openspec'), { recursive: true }); await mkdir(codex); await mkdir(project);
    await cp(join(sourceRoot, '.openspec-kit/config/openspec-generation/openspec/config.json'), join(xdg, 'openspec/config.json'));
    const env = { XDG_CONFIG_HOME: xdg, CODEX_HOME: codex, OPENSPEC_TELEMETRY: '0', DO_NOT_TRACK: '1', NO_UPDATE_NOTIFIER: '1' };
    run('openspec', ['init', project, '--tools', 'codex', '--profile', 'custom', '--no-animation', '--no-copilot-cloud'], { env, code: 'canary-init-failed' });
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
async function checkpoint(engine, targetRoot, route, result) {
  for (const path of result.changedPaths) git(targetRoot, ['add', '-A', '--', path]);
  for (const candidate of result.checkpointCandidates) { const line = git(targetRoot, ['ls-files', '--stage', '--', candidate.path]).trim(); if ((line.split(/\s+/u)[1] ?? '') !== candidate.blob) throw coded('checkpoint-candidate-mismatch'); }
  const parent = git(targetRoot, ['rev-parse', 'HEAD']).trim(); const state = result.checkpointCandidates.find(({ path }) => path === '.openspec-kit/install-state.json'); if (!state) throw coded('checkpoint-state-missing');
  git(targetRoot, ['-c', `user.name=${CHECKPOINT_NAME}`, '-c', `user.email=${CHECKPOINT_EMAIL}`, 'commit', '-m', route === 'install' ? 'chore: install OpenSpec Governance Kit' : 'chore: upgrade OpenSpec Governance Kit', '--', ...result.changedPaths]);
  return engine.verifyInstalledCheckpoint({ targetRoot, expectedParent: parent, expectedPaths: result.changedPaths, expectedStateBlob: state.blob });
}

export async function runBootstrap({ target: requestedTarget, packageRoot, topology = { kind: 'direct' }, interaction, output = (line) => process.stdout.write(`${line}\n`) }) {
  output('Verifying local package and target.'); const verifiedPackage = await verifyPackageRoot(packageRoot); if (!interaction) throw coded('interaction-required');
  const selected = requestedTarget ?? await interaction.chooseTarget(process.cwd()); const target = await resolveTarget(selected); output('Acquiring the packaged source in a contained temporary directory.'); const sourceLease = await acquireSource(verifiedPackage.packageRoot, target.root);
  try {
    const engine = await import(pathToFileURL(join(sourceLease.source, '.openspec-kit/bin/toolkit-sync.mjs')).href); output('Validating OpenSpec generation in the contained canary.'); const canary = await runCanary(sourceLease.source, sourceLease.root); output('Assessing the selected target.');
    let targetRoot;
    if (target.kind === 'absent') { const created = await createProject(target, interaction, output); if (created.cancelled) return { status: 'cancelled', route: 'create-and-install' }; targetRoot = created.root; }
    else targetRoot = target.root;
    const hasState = !await absent(lstat(join(targetRoot, '.openspec-kit/install-state.json'))); const route = hasState ? 'upgrade' : 'install'; const assess = route === 'upgrade' ? engine.upgradeAssess : engine.installAssess; const apply = route === 'upgrade' ? engine.upgradeApply : engine.installApply; const assessedAt = new Date().toISOString();
    let plan;
    try { plan = await assess({ sourceRoot: sourceLease.source, targetRoot, sourceChange: 'add-toolkit-upgrade', assessedAt, canary, topology }); }
    catch (error) { return { status: 'unsupported', route: 'unsupported', reason: error.code ?? 'assessment-failed' }; }
    if (plan.status === 'already-current') {
      output('Recommended pathway: already-current');
      return { status: 'already-current', route: 'already-current', target: targetRoot, source: { identity: SOURCE_IDENTITY, commit: sourceLease.manifest.sourceCommit, tree: sourceLease.manifest.sourceTree } };
    }
    output(`Recommended pathway: ${target.kind === 'absent' ? 'create-and-install' : route}`); const disclosure = makeDisclosure('apply-toolkit', planFacts(route, targetRoot, plan)); output(renderDisclosure(disclosure));
    if (!interaction.isTTY || await interaction.approve(disclosure) !== 'approve') return { status: 'cancelled', route: target.kind === 'absent' ? 'create-and-install' : route };
    const fresh = await assess({ sourceRoot: sourceLease.source, targetRoot, sourceChange: 'add-toolkit-upgrade', assessedAt, canary, topology }); const freshDisclosure = makeDisclosure('apply-toolkit', planFacts(route, targetRoot, fresh));
    if (freshDisclosure.planId !== disclosure.planId) throw coded('approval-plan-drift');
    const result = await apply({ sourceRoot: sourceLease.source, targetRoot, sourceChange: 'add-toolkit-upgrade', canary, topology, assessedAt: fresh.executionPayload.assessedAt, executionPlanId: fresh.executionPlanId, publicPlanId: fresh.publicPlanId }); const verified = await checkpoint(engine, topology.kind === 'worktree' ? topology.root : targetRoot, route, result);
    return { status: 'success', route: target.kind === 'absent' ? 'create-and-install' : route, target: targetRoot, source: { identity: SOURCE_IDENTITY, commit: sourceLease.manifest.sourceCommit, tree: sourceLease.manifest.sourceTree }, checkpoint: verified };
  } finally { const cleanup = await safeOwnedCleanup(sourceLease.root, sourceLease.identity); if (!cleanup.removed) output(`Temporary source retained because cleanup could not be proved safe: ${escapeTerminal(cleanup.retainedPath)}`); else output('Temporary source clone removed. npm cache, if used, is managed separately by npm.'); }
}

function parseCli(tokens) {
  const result = { positionals: [] };
  for (let index = 0; index < tokens.length; index += 1) { const token = tokens[index]; if (token === '--yes') throw coded('blanket-approval-rejected'); if (token.startsWith('--')) { const value = tokens[++index]; if (!value || value.startsWith('--')) throw coded('usage'); result[token.slice(2)] = value; } else result.positionals.push(token); }
  if (result.positionals.length > 1) throw coded('usage'); if ((result['worktree-root'] && !result['worktree-ref']) || (!result['worktree-root'] && result['worktree-ref'])) throw coded('usage'); return result;
}
async function cliInteraction() {
  const terminal = process.stdin.isTTY === true && process.stdout.isTTY === true; const reader = createInterface({ input: process.stdin, output: process.stdout });
  return { isTTY: terminal, async chooseTarget(defaultValue) { const answer = await reader.question(`Target project [${escapeTerminal(defaultValue)}]: `); return answer || defaultValue; }, async approve() { if (!terminal) return null; return (await reader.question('Approval: ')).trim(); }, close() { reader.close(); } };
}
async function main() {
  const args = parseCli(process.argv.slice(2)); const interaction = await cliInteraction();
  try {
    const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..'); const topology = args['worktree-root'] ? { kind: 'worktree', root: resolve(args['worktree-root']), branch: args['worktree-ref'] } : { kind: 'direct' };
    const result = await runBootstrap({ target: args.positionals[0], packageRoot, topology, interaction }); process.stdout.write(`${JSON.stringify(terminalSafe(result), null, 2)}\n`); if (!['success', 'already-current'].includes(result.status)) process.exitCode = result.status === 'cancelled' ? 2 : 1;
  } finally { interaction.close(); }
}
async function invokedAsMain() { try { return process.argv[1] && await realpath(process.argv[1]) === await realpath(fileURLToPath(import.meta.url)); } catch { return false; } }
export function publicFailureDiagnostic(error) {
  const base = { ok: false, code: typeof error?.code === 'string' ? escapeTerminal(error.code) : 'osgk-failed' };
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
if (await invokedAsMain()) main().catch((error) => { process.stderr.write(`${JSON.stringify(publicFailureDiagnostic(error))}\n`); process.exitCode = 1; });
