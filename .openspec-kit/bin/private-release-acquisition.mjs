#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { chmod, lstat, mkdtemp, readdir, realpath, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { isAbsolute, join, relative, resolve, sep } from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import process from 'node:process';
import { createInterface } from 'node:readline/promises';
import { authenticationGitOptions, publicAuthenticationIdentity, qualifyReleaseAuthentication } from '../lib/release-auth.mjs';
import { createTargetLease, publicFailureDiagnostic, renderFailureDiagnostic, renderResult, runBootstrap, safeOwnedCleanup, SOURCE_IDENTITY, validateTargetLease } from './osgk.mjs';

export const ACQUISITION_SCHEMA = 'osgk-private-release-acquisition/v1';
const STABLE_TAG = /^v(\d+)\.(\d+)\.(\d+)$/u;

function coded(code, details = {}) { const error = new Error(code); error.code = code; Object.assign(error, details); return error; }
function hash(bytes) { return createHash('sha256').update(bytes).digest('hex'); }
function safeEnv(extra = {}) {
  const inherited = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith('GIT_') && !/(TOKEN|SECRET|PASSWORD|CREDENTIAL)/iu.test(key)));
  return { ...inherited, ...extra, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_ATTR_NOSYSTEM: '1', GIT_ATTRIBUTES_FILE: '/dev/null', GIT_NO_REPLACE_OBJECTS: '1', GIT_NO_LAZY_FETCH: '1', GIT_TERMINAL_PROMPT: '0', GIT_PAGER: 'cat', GIT_EDITOR: ':', GIT_OPTIONAL_LOCKS: '0' };
}
function run(command, args, options = {}) {
  const result = spawnSync(command, args, { cwd: options.cwd, env: safeEnv(options.env), encoding: 'utf8', input: options.input });
  if (result.status !== 0) throw coded(options.code ?? 'acquisition-command-failed', { operation: options.operation ?? command, status: result.status });
  return result.stdout.trim();
}
function runAsync(command, args, options = {}) {
  return new Promise((resolveResult, reject) => {
    const child = spawn(command, args, { cwd: options.cwd, env: safeEnv(options.env), stdio: ['ignore', 'pipe', 'pipe'] }); let stdout = ''; let stderr = '';
    child.stdout.on('data', (chunk) => { stdout += chunk; }); child.stderr.on('data', (chunk) => { stderr += chunk; }); child.on('error', reject);
    child.on('close', (status) => resolveResult({ status, stdout, stderr }));
  });
}
function git(root, args, options = {}) { return run('git', ['-C', root, ...args], { ...options, operation: `git-${args[0]}` }); }
function isWithin(parent, child) { const value = relative(parent, child); return value === '' || (value !== '..' && !value.startsWith(`..${sep}`) && !isAbsolute(value)); }
function version(tag) { const match = STABLE_TAG.exec(tag); return match ? match.slice(1).map(Number) : null; }
export function highestStableTag(tags) {
  const stable = tags.map((tag) => ({ tag, parts: version(tag) })).filter(({ parts }) => parts);
  stable.sort((a, b) => b.parts[0] - a.parts[0] || b.parts[1] - a.parts[1] || b.parts[2] - a.parts[2]);
  if (!stable.length) throw coded('stable-release-not-found');
  return stable[0].tag;
}
function parseAdvertisedTags(output) {
  const tags = new Map();
  for (const line of output.split(/\r?\n/u).filter(Boolean)) {
    const [oid, ref] = line.split(/\s+/u);
    const match = /^refs\/tags\/(.+?)(\^\{\})?$/u.exec(ref ?? '');
    if (!/^[0-9a-f]{40}$/u.test(oid ?? '') || !match) continue;
    const entry = tags.get(match[1]) ?? {};
    if (match[2]) entry.commit = oid; else entry.object = oid;
    tags.set(match[1], entry);
  }
  return tags;
}

export function createGitHubReadAdapter(options = {}) {
  const endpoint = options.endpoint ?? 'https://github.com/Domestic0641/openspec-governance-kit.git';
  let authentication;
  const auth = () => { if (!authentication) throw coded('authentication-not-qualified'); return authenticationGitOptions(authentication); };
  const authOptions = { ...options.authentication, run: options.authentication?.run ?? runAsync };
  return Object.freeze({
    endpoint,
    async identify() {
      authentication = await qualifyReleaseAuthentication(endpoint, authOptions);
      const identity = publicAuthenticationIdentity(authentication);
      return { host: identity.host, account: identity.account, endpoint, fingerprint: identity.endpointFingerprint };
    },
    async advertise() { const options = auth(); const result = await runAsync('git', [...options.config, 'ls-remote', '--tags', endpoint], { env: options.env }); if (result.status !== 0) throw coded('release-discovery-failed'); return result.stdout.trim(); },
    async fetch(root, refspecs) {
      if (!Array.isArray(refspecs) || !refspecs.length || refspecs.some((refspec) => !/^\+?refs\/tags\/v\d+\.\d+\.\d+:refs\/tags\/v\d+\.\d+\.\d+$/u.test(refspec))) throw coded('acquisition-operation-not-allowlisted');
      const options = auth(); const result = await runAsync('git', [...options.config, '-C', root, 'fetch', '--no-write-fetch-head', '--no-tags', endpoint, ...refspecs], { env: options.env }); if (result.status !== 0) throw coded('release-fetch-failed');
    },
    async cleanup() { if (authentication) { await authentication.cleanup(); authentication = undefined; } },
  });
}

async function descendantInventory(root) {
  const entries = [];
  async function visit(directory, relative = '') {
    for (const name of (await readdir(directory)).sort()) {
      const path = join(directory, name); const info = await lstat(path); const key = relative ? `${relative}/${name}` : name;
      if (info.isSymbolicLink() || (!info.isFile() && !info.isDirectory())) throw coded('acquisition-unsafe-entry');
      entries.push([key, info.isDirectory() ? 'directory' : 'file', info.dev]);
      if (info.isDirectory()) await visit(path, key);
    }
  }
  await visit(root); return entries;
}

export async function acquirePrivateRelease({ target, adapter = createGitHubReadAdapter(), temporaryParent = tmpdir(), leaseTarget = null, expectedRelease = null } = {}) {
  if (typeof target !== 'string' || !target || /[\0\r\n]/u.test(target)) throw coded('explicit-target-required');
  const targetRoot = resolve(target);
  let identity; let advertised;
  try { identity = await adapter.identify(); advertised = parseAdvertisedTags(await adapter.advertise()); }
  catch (error) { await adapter.cleanup?.(); throw error; }
  let selectedTag; let selectedAdvertised;
  try {
    selectedTag = expectedRelease?.selectedTag ?? highestStableTag([...advertised.entries()].filter(([, item]) => item.object && item.commit && item.object !== item.commit).map(([tag]) => tag));
    selectedAdvertised = advertised.get(selectedTag);
    if (!selectedAdvertised?.object || !selectedAdvertised.commit || selectedAdvertised.object === selectedAdvertised.commit) throw coded('stable-release-not-annotated');
    if (expectedRelease && (selectedAdvertised.object !== expectedRelease.tagObject || selectedAdvertised.commit !== expectedRelease.commit)) throw coded('release-identity-drift');
  } catch (error) { await adapter.cleanup?.(); throw error; }
  let targetLease = null;
  try { if (leaseTarget) targetLease = await leaseTarget(); }
  catch (error) { await adapter.cleanup?.(); throw error; }
  const root = await mkdtemp(join(temporaryParent, 'osgk-acquire-')); const rootIdentity = await lstat(root);
  try {
    if (isWithin(targetRoot, root) || isWithin(root, targetRoot)) throw coded('unsafe-acquisition-target-layout');
    git(root, ['init', '--quiet']);
    git(root, ['remote', 'add', 'origin', identity.endpoint]);
    await adapter.fetch(root, [`+refs/tags/${selectedTag}:refs/tags/${selectedTag}`]);
    const tagObject = git(root, ['rev-parse', `refs/tags/${selectedTag}`]);
    const commit = git(root, ['rev-parse', `refs/tags/${selectedTag}^{commit}`]);
    const tree = git(root, ['rev-parse', `refs/tags/${selectedTag}^{tree}`]);
    if (tagObject !== selectedAdvertised.object || commit !== selectedAdvertised.commit || (expectedRelease?.tree && tree !== expectedRelease.tree)) throw coded('release-identity-drift');
    const evidenceText = git(root, ['show', `${commit}:.openspec-kit/config/toolkit-release-evidence.json`]);
    let evidence; try { evidence = JSON.parse(evidenceText); } catch { throw coded('release-evidence-invalid'); }
    if (evidence.schema !== 'toolkit-release-evidence/v1' || !Array.isArray(evidence.v1)) throw coded('release-evidence-invalid');
    const predecessorCommits = [...new Set(evidence.v1.map((item) => item?.sourceCommit))];
    if (predecessorCommits.some((oid) => !/^[0-9a-f]{40}$/u.test(oid ?? ''))) throw coded('release-evidence-invalid');
    const predecessorTags = []; const predecessorTagIdentities = [];
    for (const predecessor of predecessorCommits) {
      if (predecessor === commit) continue;
      const present = spawnSync('git', ['-C', root, 'cat-file', '-e', `${predecessor}^{commit}`], { env: safeEnv() });
      if (present.status === 0) continue;
      const match = [...advertised.entries()].find(([tag, item]) => STABLE_TAG.test(tag) && item.object && item.commit === predecessor && item.object !== item.commit);
      if (!match) throw coded('predecessor-ref-unavailable');
      predecessorTags.push(match[0]); predecessorTagIdentities.push({ tag: match[0], tagObject: match[1].object, commit: match[1].commit });
    }
    if (predecessorTags.length) await adapter.fetch(root, predecessorTags.map((tag) => `+refs/tags/${tag}:refs/tags/${tag}`));
    const allowedTags = new Set([selectedTag, ...predecessorTags]);
    const actualTags = git(root, ['for-each-ref', '--format=%(refname:strip=2)', 'refs/tags']).split(/\r?\n/u).filter(Boolean);
    if (actualTags.some((tag) => !allowedTags.has(tag))) throw coded('acquisition-unapproved-ref');
    for (const predecessor of predecessorTagIdentities) {
      if (git(root, ['rev-parse', `refs/tags/${predecessor.tag}`]) !== predecessor.tagObject || git(root, ['rev-parse', `refs/tags/${predecessor.tag}^{commit}`]) !== predecessor.commit) throw coded('predecessor-identity-drift');
    }
    for (const predecessor of predecessorCommits) git(root, ['cat-file', '-e', `${predecessor}^{commit}`], { code: 'predecessor-object-missing' });
    if (git(root, ['rev-parse', '--is-shallow-repository']) !== 'false') throw coded('acquisition-shallow-rejected');
    const promisor = spawnSync('git', ['-C', root, 'config', '--local', '--get-regexp', '^(extensions\.partialClone|remote\..*\.(promisor|partialCloneFilter))'], { env: safeEnv(), encoding: 'utf8' });
    if (promisor.status === 0 && promisor.stdout.trim()) throw coded('acquisition-promisor-rejected');
    if (![0, 1].includes(promisor.status)) throw coded('acquisition-promisor-check');
    const unreachable = spawnSync('git', ['-C', root, 'fsck', '--unreachable', '--no-reflogs'], { env: safeEnv(), encoding: 'utf8' });
    if (unreachable.status !== 0 || unreachable.stdout.trim()) throw coded('acquisition-object-closure-invalid');
    git(root, ['checkout', '--quiet', '--detach', commit]);
    if (git(root, ['status', '--porcelain=v1', '--untracked-files=all'])) throw coded('acquisition-materialization-dirty');
    const marker = { schema: ACQUISITION_SCHEMA, sourceIdentity: SOURCE_IDENTITY, selectedTag, tagObject, commit, tree, predecessorCommits, predecessorTags, predecessorTagIdentities, endpointFingerprint: identity.fingerprint, host: identity.host, account: identity.account };
    await writeFile(join(root, '.git', 'osgk-bounded-source.json'), `${JSON.stringify(marker, null, 2)}\n`, { mode: 0o600 });
    await chmod(join(root, '.git', 'osgk-bounded-source.json'), 0o600);
    const expectedInventory = await descendantInventory(root);
    return { schema: ACQUISITION_SCHEMA, root: await realpath(root), rootIdentity, expectedInventory, identity: marker, targetLease, async cleanup() {
      try {
        if (JSON.stringify(await descendantInventory(root)) !== JSON.stringify(expectedInventory)) return { removed: false, retainedPath: pathToFileURL(root).href };
        return await safeOwnedCleanup(root, rootIdentity);
      } finally { await adapter.cleanup?.(); }
    } };
  } catch (error) {
    const cleanup = await safeOwnedCleanup(root, rootIdentity);
    await adapter.cleanup?.();
    if (!cleanup.removed) error.retainedPath = cleanup.retainedPath;
    throw error;
  }
}

export async function runSourceFreeSetup({ target, adapter, temporaryParent, expectedRelease = null, interaction, output = (line) => process.stdout.write(`${line}\n`) }) {
  if (!interaction) throw coded('interaction-required');
  output('Authenticating and freezing the highest stable annotated release.');
  const acquired = await acquirePrivateRelease({ target, adapter, temporaryParent, expectedRelease, leaseTarget: () => createTargetLease(target) }); const targetLease = acquired.targetLease;
  output(`Frozen release: ${acquired.identity.selectedTag} (${acquired.identity.commit}, tree ${acquired.identity.tree})`);
  output(`Authenticated identity: ${acquired.identity.host}/${acquired.identity.account}`);
  let result;
  try {
    await validateTargetLease(targetLease);
    result = await runBootstrap({ target: targetLease.root, targetLease, sourceRoot: acquired.root, topology: { kind: 'direct' }, interaction, output });
    result = await appendPiCompatibility({ result, sourceRoot: acquired.root, target: result.target ?? targetLease.root, output });
  }
  catch (error) { result = { error }; }
  const cleanup = await acquired.cleanup();
  if (!cleanup.removed) {
    const error = result.error ?? coded('acquisition-cleanup-uncertain'); error.retainedPath = cleanup.retainedPath; throw error;
  }
  if (result.error) throw result.error;
  return { ...result, acquisition: acquired.identity, cleanup: 'removed' };
}

export async function appendPiCompatibility({ result, sourceRoot, target, output = () => {}, compatibility } = {}) {
  if (!['success', 'already-current'].includes(result?.status)) return result;
  let api = compatibility;
  try {
    api ??= await import(pathToFileURL(join(sourceRoot, '.openspec-kit/bin/pi-compatibility-preflight.mjs')).href);
    const value = await api.inspectPiCompatibility({ cwd: target });
    output(api.renderPiCompatibility(value));
    return { ...result, piCompatibility: value };
  } catch {
    const value = { schema: 'osgk-pi-compatibility-preflight/v1', status: 'indeterminate', reason: 'pi-compatibility-check-unavailable', recommendation: 'indeterminate', instruction: null };
    output('Pi extension compatibility could not be determined: pi-compatibility-check-unavailable');
    return { ...result, piCompatibility: value };
  }
}

async function main() {
  const target = process.argv[2];
  if (!target || process.argv.length !== 3) throw coded('usage', { guidance: 'Usage: node private-release-acquisition.mjs /absolute/path/to/target' });
  const reader = createInterface({ input: process.stdin, output: process.stdout });
  const interaction = { isTTY: process.stdin.isTTY === true && process.stdout.isTTY === true, async approve() { if (!this.isTTY) return null; return (await reader.question('Approval: ')).trim(); } };
  const adapter = createGitHubReadAdapter({ authentication: { attended: interaction.isTTY, confirmLogin: async (host) => interaction.isTTY ? (await reader.question(`GitHub CLI has no login for ${host}. Sign in now? [yes/no]: `)).trim() : 'no' } });
  const frozen = [process.env.OSGK_FROZEN_TAG, process.env.OSGK_FROZEN_TAG_OBJECT, process.env.OSGK_FROZEN_COMMIT, process.env.OSGK_FROZEN_TREE];
  if (frozen.some(Boolean) && (!/^v\d+\.\d+\.\d+$/u.test(frozen[0] ?? '') || frozen.slice(1).some((value) => !/^[0-9a-f]{40}$/u.test(value ?? '')))) throw coded('frozen-release-identity-invalid');
  const expectedRelease = frozen.every(Boolean) ? { selectedTag: frozen[0], tagObject: frozen[1], commit: frozen[2], tree: frozen[3] } : null;
  try { const result = await runSourceFreeSetup({ target, adapter, expectedRelease, interaction }); process.stdout.write(`${renderResult(result)}\nTechnical details (JSON):\n${JSON.stringify(result, null, 2)}\n`); }
  finally { reader.close(); }
}

const invoked = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invoked) main().catch((error) => { const diagnostic = publicFailureDiagnostic(error); process.stderr.write(`${renderFailureDiagnostic(diagnostic)}\nTechnical details (JSON):\n${JSON.stringify(diagnostic)}\n`); process.exitCode = 1; });
