#!/usr/bin/env node
import { createHash, randomBytes } from 'node:crypto';
import { chmod, cp, lstat, mkdir, mkdtemp, readFile, readdir, realpath, rename, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, dirname, isAbsolute, join, posix, relative, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import { createInterface } from 'node:readline/promises';
import process from 'node:process';
import { resolveExecutable, findExecutable, spawnPortableCommand, completePreflight, run as runPortableCommand } from './openspec-preflight.mjs';
import { resolveRuntime, runtimeMetadata, preparedRuntime, runRuntime } from '../lib/openspec-runtime/index.mjs';
import {resolveIntegrationTopology,fetchDefault,integrate} from '../lib/integrate.mjs';
import { inspectPiCompatibility, renderPiCompatibility } from './pi-compatibility-preflight.mjs';
import { hostProfilePath, seedHostProfile } from '../lib/session-handoff/profiles.mjs';
import { splitLines, toLf } from '../lib/line-endings.mjs';

export const REPOSITORY = 'Domestic0641/openspec-governance-kit';
export const STATE_SCHEMA = 'osgk-install-state/v3';
export const MANIFEST_SCHEMA = 'osgk-release-manifest/v1';
export const COMPATIBILITY_SCHEMA = 'osgk-compatibility-manifest/v1';
export const STATE_PATH = '.openspec-kit/install-state.json';
export const BEGIN_MARKER = '<!-- BEGIN OPENSPEC GOVERNANCE KIT -->';
export const END_MARKER = '<!-- END OPENSPEC GOVERNANCE KIT -->';
const DEFAULT_ASSET = 'osgk-release.tar.gz';
const MAX_MANAGED_BYTES = 4 * 1024 * 1024;

function coded(code, details = {}) {
  const error = new Error(code);
  error.code = code;
  Object.assign(error, details);
  return error;
}

export function canonicalize(value) {
  if (value === null || typeof value === 'boolean' || typeof value === 'string') return JSON.stringify(value);
  if (typeof value === 'number' && Number.isFinite(value)) return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonicalize).join(',')}]`;
  if (value && typeof value === 'object') return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${canonicalize(value[key])}`).join(',')}}`;
  throw coded('non-canonical-value');
}

export function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

export function normalizeRepoPath(value) {
  if (typeof value !== 'string' || value === '' || isAbsolute(value) || value.includes('\\') || value.includes('\0')) throw coded('unsafe-managed-path', { path: value });
  const normalized = value.normalize('NFC');
  if (normalized !== value || posix.normalize(value) !== value || value === '..' || value.startsWith('../')) throw coded('unsafe-managed-path', { path: value });
  const allowed = value === '.pi/extensions/osgk.ts' || value === STATE_PATH || value === 'AGENTS.md' || value === 'osgk' || value === 'osgk.cmd' || value.startsWith('.openspec-kit/') || /^\.[A-Za-z0-9_.-]+\/skills\/osgk-[^/]+\/.+/u.test(value) || /^\.agents\/skills\/osgk-[^/]+\/.+/u.test(value);
  if (!allowed) throw coded('managed-path-outside-namespace', { path: value });
  return value;
}

function assertUnique(entries, field = 'path') {
  const exact = new Set();
  const folded = new Set();
  for (const entry of entries) {
    const value = normalizeRepoPath(entry[field]);
    const fold = value.toLocaleLowerCase('en-US');
    if (exact.has(value) || folded.has(fold)) throw coded('managed-path-collision', { path: value });
    exact.add(value);
    folded.add(fold);
  }
}

export function splitManagedBlock(text) {
  const begin = [];
  const end = [];
  let offset = 0;
  while ((offset = text.indexOf(BEGIN_MARKER, offset)) !== -1) { begin.push(offset); offset += BEGIN_MARKER.length; }
  offset = 0;
  while ((offset = text.indexOf(END_MARKER, offset)) !== -1) { end.push(offset); offset += END_MARKER.length; }
  if (begin.length !== 1 || end.length !== 1 || end[0] < begin[0]) throw coded('managed-block-ambiguous');
  const blockEnd = end[0] + END_MARKER.length;
  return { prefix: text.slice(0, begin[0]), block: text.slice(begin[0], blockEnd), suffix: text.slice(blockEnd) };
}

async function verifiedIncomingBlock(bundleRoot, manifest) {
  const source = await noFollowFile(bundleRoot, manifest.agentsBlock.source);
  if (!source) throw coded('bundle-block-invalid');
  let block;
  try { block = splitManagedBlock(source.bytes.toString('utf8')).block; }
  catch { throw coded('bundle-block-invalid'); }
  if (sha256(Buffer.from(block, 'utf8')) !== manifest.agentsBlock.sha256) throw coded('bundle-block-invalid');
  return block;
}

function validateFileEntry(entry, release = false) {
  if (!entry || entry.type !== 'regular-file' || !/^[0-9a-f]{64}$/u.test(entry.sha256 ?? '')) throw coded('manifest-entry-invalid');
  normalizeRepoPath(entry.path);
  if (entry.executable !== undefined && typeof entry.executable !== 'boolean') throw coded('manifest-entry-invalid');
  if (release && (typeof entry.source !== 'string' || entry.source === '')) throw coded('manifest-entry-invalid');
  if (!release && entry.source !== undefined) throw coded('installed-source-mapping-forbidden');
  return entry;
}

export function validateReleaseManifest(manifest) {
  if (!manifest || manifest.schema !== MANIFEST_SCHEMA || manifest.repository !== REPOSITORY || !/^v\d+\.\d+\.\d+$/u.test(manifest.release?.tag ?? '') || !/^[0-9a-f]{40}$/u.test(manifest.release?.sourceCommit ?? '') || !Array.isArray(manifest.managedFiles) || !Array.isArray(manifest.compatibility)) throw coded('release-manifest-invalid');
  manifest.managedFiles.forEach((entry) => validateFileEntry(entry, true));
  assertUnique(manifest.managedFiles);
  if (!manifest.agentsBlock || !/^[0-9a-f]{64}$/u.test(manifest.agentsBlock.sha256 ?? '') || typeof manifest.agentsBlock.source !== 'string') throw coded('release-manifest-invalid');
  if (!manifest.compatibilityContract || manifest.compatibilityContract.stateProtocol !== 3 || typeof manifest.compatibilityContract.integrationRevision !== 'string') throw coded('release-manifest-invalid');
  for (const pointer of manifest.compatibility) if (!/^[0-9a-f]{40}$/u.test(pointer?.sourceCommit ?? '') || typeof pointer?.path !== 'string' || normalizeRepoPath(pointer.path) !== `.openspec-kit/compatibility/${pointer.sourceCommit}.json`) throw coded('release-manifest-invalid');
  assertUnique(manifest.compatibility);
  return manifest;
}

export function validateCompatibilityManifest(manifest) {
  if (!manifest || manifest.schema !== COMPATIBILITY_SCHEMA || !/^[0-9a-f]{40}$/u.test(manifest.sourceCommit ?? '') || !Array.isArray(manifest.managedFiles)) throw coded('compatibility-manifest-invalid');
  manifest.managedFiles.forEach((entry) => validateFileEntry(entry, true));
  assertUnique(manifest.managedFiles);
  if (!manifest.agentsBlock || !/^[0-9a-f]{64}$/u.test(manifest.agentsBlock.sha256 ?? '') || typeof manifest.agentsBlock.source !== 'string') throw coded('compatibility-manifest-invalid');
  return manifest;
}

export function validateInstalledState(state) {
  if (!state || state.schema !== STATE_SCHEMA || state.result !== 'success' || state.release?.repository !== REPOSITORY || !/^v\d+\.\d+\.\d+$/u.test(state.release?.tag ?? '') || !/^[0-9a-f]{64}$/u.test(state.release?.bundleSha256 ?? '') || !/^[0-9a-f]{64}$/u.test(state.release?.manifestSha256 ?? '') || !Array.isArray(state.managedFiles)) throw coded('installed-state-invalid');
  state.managedFiles.forEach((entry) => validateFileEntry(entry, false));
  assertUnique(state.managedFiles);
  if (!state.agentsBlock || !/^[0-9a-f]{64}$/u.test(state.agentsBlock.sha256 ?? '') || typeof state.agentsBlock.revision !== 'string') throw coded('installed-state-invalid');
  if (!state.compatibility || typeof state.compatibility.stateProtocol !== 'number' || typeof state.compatibility.integrationRevision !== 'string') throw coded('installed-state-invalid');
  return state;
}

async function noFollowFile(root, path) {
  const full = resolve(root, path);
  const rel = relative(root, full);
  if (rel.startsWith(`..${sep}`) || rel === '..' || isAbsolute(rel)) throw coded('unsafe-managed-path', { path });
  let info;
  const parts = rel.split(sep);
  let current = resolve(root);
  for (let index = 0; index < parts.length; index += 1) {
    current = resolve(current, parts[index]);
    try { info = await lstat(current); } catch (error) { if (error.code === 'ENOENT') return null; throw error; }
    if (info.isSymbolicLink() || (index < parts.length - 1 && !info.isDirectory())) {
      throw coded('managed-file-type-drift', { path });
    }
  }
  if (!info.isFile() || info.isSymbolicLink() || info.size > MAX_MANAGED_BYTES) throw coded('managed-file-type-drift', { path });
  return { info, bytes: await readFile(full) };
}

function committedTreeReader(targetRoot, base) {
  function entryAt(path) {
    const record = git(targetRoot, ['ls-tree', '-z', base, '--', path]).stdout.split('\0')[0];
    if (!record) return null;
    const [mode, type, oid] = record.slice(0, record.indexOf('\t')).split(' ');
    return { mode, type, oid };
  }
  function readManaged(path) {
    normalizeRepoPath(path);
    const parts = path.split('/');
    for (let index = 1; index < parts.length; index += 1) {
      const parent = entryAt(parts.slice(0, index).join('/'));
      if (!parent) return null;
      if (parent.type !== 'tree') throw coded('managed-file-type-drift', { path });
    }
    const entry = entryAt(path);
    if (!entry) return null;
    if (entry.type !== 'blob' || !['100644', '100755'].includes(entry.mode)) throw coded('managed-file-type-drift', { path });
    const size = Number(git(targetRoot, ['cat-file', '-s', entry.oid]).stdout.trim());
    if (size > MAX_MANAGED_BYTES) throw coded('managed-file-type-drift', { path });
    const bytes = git(targetRoot, ['cat-file', 'blob', entry.oid], { encoding: null }).stdout;
    return { info: { mode: entry.mode === '100755' ? 0o755 : 0o644 }, bytes };
  }
  return {
    exactBytes: true,
    readManaged,
    readAgents() {
      const entry = entryAt('AGENTS.md');
      if (!entry) throw coded('ENOENT');
      return git(targetRoot, ['cat-file', 'blob', entry.oid]).stdout;
    },
  };
}

// Working-tree text may have been converted between LF and CR LF by Git; the
// recorded digest matches either form of the same text. Binary or non-UTF-8
// bytes are never converted.
function matchesIgnoringLineEndings(bytes, digest) {
  if (bytes.includes(0)) return false;
  const text = Buffer.from(bytes).toString('utf8');
  if (!Buffer.from(text, 'utf8').equals(bytes)) return false;
  const lf = toLf(text);
  return sha256(Buffer.from(lf, 'utf8')) === digest || sha256(Buffer.from(lf.replaceAll('\n', '\r\n'), 'utf8')) === digest;
}

export async function recognizeCurrentState(targetRoot, stateInput, readers = {
  readManaged: (path) => noFollowFile(targetRoot, path),
  readAgents: async () => toLf(await readFile(resolve(targetRoot, 'AGENTS.md'), 'utf8')),
}) {
  const state = validateInstalledState(stateInput ?? JSON.parse(await readFile(resolve(targetRoot, STATE_PATH), 'utf8')));
  const drift = [];
  for (const entry of state.managedFiles) {
    const actual = await readers.readManaged(entry.path);
    if (!actual) drift.push({ path: entry.path, reason: 'missing' });
    else if (sha256(actual.bytes) !== entry.sha256 && (readers.exactBytes || !matchesIgnoringLineEndings(actual.bytes, entry.sha256))) drift.push({ path: entry.path, reason: 'content' });
    else if (process.platform !== 'win32' && entry.executable !== undefined && Boolean(actual.info.mode & 0o111) !== entry.executable) drift.push({ path: entry.path, reason: 'mode' });
  }
  let agents;
  try { agents = splitManagedBlock(await readers.readAgents()); }
  catch (error) { drift.push({ path: 'AGENTS.md', reason: error.code ?? 'block' }); }
  if (agents && sha256(Buffer.from(agents.block, 'utf8')) !== state.agentsBlock.sha256) drift.push({ path: 'AGENTS.md', reason: 'managed-block-content' });
  if (drift.length) return { status: 'managed-drift', state, drift };
  return { status: 'recognized', state, agents };
}

function projectedCompatibilityFiles(manifest, legacyState) {
  const roots = Array.isArray(legacyState.repositoryRoots) && legacyState.repositoryRoots.length ? legacyState.repositoryRoots : ['.agents/skills'];
  for (const root of roots) if (!/^\.[A-Za-z0-9_.-]+\/skills$/u.test(root) || root.includes('\\')) throw coded('legacy-projection-root-unsafe', { root });
  const projected = [];
  for (const entry of manifest.managedFiles) {
    if (!entry.path.startsWith('.agents/skills/osgk-')) projected.push(entry);
    else for (const root of roots) projected.push({ ...entry, path: normalizeRepoPath(posix.join(root, entry.path.slice('.agents/skills/'.length))) });
  }
  assertUnique(projected);
  return projected;
}

export async function recognizeInstallation(targetRoot, compatibilityCatalog = [], stateInput, readers) {
  const raw = stateInput ?? JSON.parse(await readFile(resolve(targetRoot, STATE_PATH), 'utf8'));
  if (raw.schema === STATE_SCHEMA) return recognizeCurrentState(targetRoot, raw, readers);
  if (!['toolkit-installation-state/v1', 'toolkit-installation-state/v2'].includes(raw.schema) || !/^[0-9a-f]{40}$/u.test(raw.source?.commit ?? '')) throw coded('installed-state-unsupported');
  const compatibility = compatibilityCatalog.map(validateCompatibilityManifest).find(({ sourceCommit }) => sourceCommit === raw.source.commit);
  if (!compatibility) throw coded('legacy-source-unsupported', { sourceCommit: raw.source.commit });
  const managedFiles = projectedCompatibilityFiles(compatibility, raw).map(({ path, type, sha256: digest, executable }) => ({ path, type, sha256: digest, ...(executable === undefined ? {} : { executable }) }));
  const state = {
    schema: STATE_SCHEMA, result: 'success',
    release: { repository: REPOSITORY, tag: 'v0.0.0', bundleSha256: '0'.repeat(64), manifestSha256: '0'.repeat(64) },
    compatibility: { stateProtocol: 3, integrationRevision: raw.runtime?.compatibilityRevision ?? 'legacy' },
    managedFiles,
    agentsBlock: { revision: compatibility.agentsBlock.revision, sha256: compatibility.agentsBlock.sha256 },
  };
  const recognized = await recognizeCurrentState(targetRoot, state, readers);
  return { ...recognized, compatibility: true, sourceCommit: raw.source.commit };
}

export function planTransformation(oldState, incomingManifest) {
  validateInstalledState(oldState);
  validateReleaseManifest(incomingManifest);
  const oldPaths = new Set(oldState.managedFiles.map(({ path }) => path));
  const incomingPaths = new Set(incomingManifest.managedFiles.map(({ path }) => path));
  return {
    remove: [...oldPaths].filter((path) => !incomingPaths.has(path)).sort(),
    install: incomingManifest.managedFiles.map(({ path, source, sha256: digest, executable = false }) => ({ path, source, sha256: digest, executable })).sort((a, b) => a.path.localeCompare(b.path, 'en')),
    agentsBlock: incomingManifest.agentsBlock,
    integrationChanged: oldState.compatibility.integrationRevision !== incomingManifest.compatibilityContract.integrationRevision,
  };
}

function stateFromRelease(manifest, bundleSha256, manifestSha256) {
  return {
    schema: STATE_SCHEMA,
    result: 'success',
    release: { repository: REPOSITORY, tag: manifest.release.tag, bundleSha256, manifestSha256 },
    compatibility: { stateProtocol: manifest.compatibilityContract.stateProtocol, integrationRevision: manifest.compatibilityContract.integrationRevision },
    managedFiles: manifest.managedFiles.map(({ path, type, sha256: digest, executable }) => ({ path, type, sha256: digest, ...(executable === undefined ? {} : { executable }) })),
    agentsBlock: { revision: manifest.agentsBlock.revision, sha256: manifest.agentsBlock.sha256 },
  };
}

async function ensureParent(root, path) {
  await mkdir(dirname(resolve(root, path)), { recursive: true });
}

export async function applyTransformation({ targetRoot, bundleRoot, oldState, manifest, bundleSha256, manifestSha256, runIntegration, validateRuntime }) {
  const operation = planTransformation(oldState, manifest);
  const oldPaths = new Set(oldState.managedFiles.map(({ path }) => path));
  // Qualify every incoming path/source before any removals or writes.
  for (const entry of operation.install) {
    if (await noFollowFile(targetRoot, entry.path) && !oldPaths.has(entry.path)) {
      throw coded('upgrade-managed-collision', { path: entry.path });
    }
    const source = await noFollowFile(bundleRoot, entry.source);
    if (!source || sha256(source.bytes) !== entry.sha256) throw coded('bundle-file-invalid', { path: entry.source });
  }
  for (const path of operation.remove) await rm(resolve(targetRoot, path), { force: false, recursive: false });
  for (const entry of operation.install) {
    const source = await noFollowFile(bundleRoot, entry.source);
    if (!source || sha256(source.bytes) !== entry.sha256) throw coded('bundle-file-invalid', { path: entry.source });
    await ensureParent(targetRoot, entry.path);
    await writeFile(resolve(targetRoot, entry.path), source.bytes);
    if (entry.executable) await chmod(resolve(targetRoot, entry.path), 0o755);
  }
  const incomingBlock = await verifiedIncomingBlock(bundleRoot, manifest);
  const existing = splitManagedBlock(await readFile(resolve(targetRoot, 'AGENTS.md'), 'utf8'));
  await writeFile(resolve(targetRoot, 'AGENTS.md'), `${existing.prefix}${incomingBlock}${existing.suffix}`);
  if (operation.integrationChanged) {
    if (typeof runIntegration !== 'function') throw coded('openspec-integration-required');
    await runIntegration(targetRoot, manifest.compatibilityContract);
  }
  if (validateRuntime) await validateRuntime(targetRoot);
  const state = stateFromRelease(manifest, bundleSha256, manifestSha256);
  await ensureParent(targetRoot, STATE_PATH);
  await writeFile(resolve(targetRoot, STATE_PATH), `${JSON.stringify(state, null, 2)}\n`);
  const recognized = await recognizeCurrentState(targetRoot, state);
  if (recognized.status !== 'recognized') throw coded('proposed-state-invalid', { drift: recognized.drift });
  return { operation, state };
}

export async function applyInstallation({ targetRoot, bundleRoot, manifest, bundleSha256, manifestSha256, runIntegration, validateRuntime }) {
  validateReleaseManifest(manifest);
  for (const entry of manifest.managedFiles) {
    if (await noFollowFile(targetRoot, entry.path)) throw coded('install-managed-collision', { path: entry.path });
    const source = await noFollowFile(bundleRoot, entry.source);
    if (!source || sha256(source.bytes) !== entry.sha256) throw coded('bundle-file-invalid', { path: entry.source });
  }
  for (const entry of manifest.managedFiles) {
    const source = await noFollowFile(bundleRoot, entry.source);
    await ensureParent(targetRoot, entry.path);
    await writeFile(resolve(targetRoot, entry.path), source.bytes);
    if (entry.executable) await chmod(resolve(targetRoot, entry.path), 0o755);
  }
  const incomingBlock = await verifiedIncomingBlock(bundleRoot, manifest);
  const agentsPath = resolve(targetRoot, 'AGENTS.md');
  let existing = '';
  try { existing = await readFile(agentsPath, 'utf8'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  if (existing.includes(BEGIN_MARKER) || existing.includes(END_MARKER)) throw coded('managed-block-ambiguous');
  const separator = existing === '' || existing.endsWith('\n') ? '' : '\n';
  await writeFile(agentsPath, `${existing}${separator}${incomingBlock}\n`);
  if (typeof runIntegration !== 'function') throw coded('openspec-integration-required');
  await runIntegration(targetRoot, manifest.compatibilityContract, 'install');
  if (validateRuntime) await validateRuntime(targetRoot);
  const state = stateFromRelease(manifest, bundleSha256, manifestSha256);
  await ensureParent(targetRoot, STATE_PATH);
  await writeFile(resolve(targetRoot, STATE_PATH), `${JSON.stringify(state, null, 2)}\n`);
  const recognized = await recognizeCurrentState(targetRoot, state);
  if (recognized.status !== 'recognized') throw coded('proposed-state-invalid', { drift: recognized.drift });
  return { state };
}

export function containedGitEnv(extra = {}) {
  const inherited = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith('GIT_')));
  const forced = [['core.hooksPath', process.platform === 'win32' ? 'NUL' : '/dev/null'], ['core.fsmonitor', 'false'], ['core.autocrlf', process.platform === 'win32' ? 'true' : 'false'], ['maintenance.auto', 'false'], ['commit.gpgSign', 'false']];
  const env = { ...inherited, ...extra, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: process.platform === 'win32' ? 'NUL' : '/dev/null', GIT_ATTR_NOSYSTEM: '1', GIT_ATTRIBUTES_FILE: process.platform === 'win32' ? 'NUL' : '/dev/null', GIT_NO_REPLACE_OBJECTS: '1', GIT_TERMINAL_PROMPT: '0', GIT_PAGER: 'cat', GIT_EDITOR: ':', GIT_OPTIONAL_LOCKS: '0', GIT_CONFIG_COUNT: String(forced.length) };
  forced.forEach(([key, value], index) => { env[`GIT_CONFIG_KEY_${index}`] = key; env[`GIT_CONFIG_VALUE_${index}`] = value; });
  return env;
}

export function runUpdaterCommand(command, args, { cwd, code = 'command-failed', env = {}, allowFailure = false, encoding = 'utf8' } = {}) {
  const result = spawnSync(command, args, { cwd, encoding, maxBuffer: MAX_MANAGED_BYTES, env: containedGitEnv(env), windowsHide: true });
  if (!allowFailure && result.error) throw coded('tool-unavailable', { operation: command, errorCode: result.error.code, cause: result.error });
  if (!allowFailure && result.status !== 0) throw coded(code, { operation: command, status: result.status, stderr: result.stderr?.toString().trim() });
  return result;
}

const run = runUpdaterCommand;

function git(root, args, options = {}) { return run('git', ['-C', root, ...args], { ...options, code: options.code ?? 'git-failed' }); }

function statusPaths(root) {
  const records = git(root, ['status', '--porcelain=v1', '-z', '--untracked-files=all']).stdout.split('\0').filter(Boolean);
  const paths = [];
  for (let index = 0; index < records.length; index += 1) {
    const record = records[index]; paths.push(record.slice(3));
    if (/[RC]/u.test(record.slice(0, 2))) { index += 1; paths.push(records[index]); }
  }
  return [...new Set(paths)].sort();
}

export function resolveGitHubTopology(targetRoot) {
  const remotes = splitLines(git(targetRoot, ['remote']).stdout.trim()).filter(Boolean);
  if (remotes.length !== 1) throw coded('remote-topology-ambiguous');
  const remote = remotes[0];
  const fetchUrls = splitLines(git(targetRoot, ['remote', 'get-url', '--all', remote]).stdout.trim()).filter(Boolean);
  const pushUrls = splitLines(git(targetRoot, ['remote', 'get-url', '--push', '--all', remote]).stdout.trim()).filter(Boolean);
  if (fetchUrls.length !== 1 || pushUrls.length !== 1 || fetchUrls[0] !== pushUrls[0]) throw coded('remote-topology-ambiguous');
  const match = fetchUrls[0].match(/^(?:https:\/\/github\.com\/|git@github\.com:)([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+?)(?:\.git)?$/u);
  if (!match) throw coded('remote-topology-ambiguous');
  const topology=resolveIntegrationTopology(targetRoot);
  return {remote,repository:match[1],base:topology.defaultBranch,defaultBranch:topology.defaultBranch,ref:topology.ref,url:topology.url,root:topology.root};
}

async function activeManagedOverlap(targetRoot, state, manifest) {
  const dirty = new Set(statusPaths(targetRoot));
  const managed = [STATE_PATH, ...state.managedFiles.map(({ path }) => path), ...manifest.managedFiles.map(({ path }) => path)];
  const overlap = [...dirty].filter((path) => managed.some((entry) => entry === path || entry.startsWith(`${path}/`) || path.startsWith(`${entry}/`)));
  if (dirty.has('AGENTS.md')) {
    const head = git(targetRoot, ['show', 'HEAD:AGENTS.md'], { allowFailure: true });
    if (head.status !== 0) overlap.push('AGENTS.md');
    else {
      try {
        const committed = splitManagedBlock(head.stdout).block;
        const working = splitManagedBlock(await readFile(resolve(targetRoot, 'AGENTS.md'), 'utf8')).block;
        if (committed !== working) overlap.push('AGENTS.md');
      } catch { overlap.push('AGENTS.md'); }
    }
  }
  return [...new Set(overlap)].sort();
}

function commitPreparedWorktree(worktree, manifest, message, approvedPaths) {
  const owned = [...new Set([STATE_PATH, 'AGENTS.md', ...manifest.managedFiles.map(({ path }) => path)])].sort();
  const proposed = statusPaths(worktree);
  const allowed=new Set(approvedPaths);
  if(proposed.some(path=>!allowed.has(path)))throw coded('unapproved-prepared-path',{paths:proposed.filter(path=>!allowed.has(path))});
  if (proposed.length) git(worktree, ['add', '--', ...proposed]);
  // Ignore rules do not remove exact manifest destinations from the approved
  // payload. Only these owned paths may bypass them, never unrelated resources.
  git(worktree, ['add', '--force', '--', ...owned]);
  const staged = git(worktree, ['diff', '--cached', '--name-only', '-z']).stdout.split('\0').filter(Boolean).sort();
  if (staged.some((path) => !allowed.has(path)) || canonicalize(statusPaths(worktree)) !== canonicalize(staged)) throw coded('staged-path-mismatch');
  git(worktree, ['-c', 'user.name=OpenSpec Governance Kit', '-c', 'user.email=osgk@users.noreply.github.com', 'commit', '-m', message]);
  const commit = git(worktree, ['rev-parse', 'HEAD']).stdout.trim();
  const committed = git(worktree, ['ls-tree', '-r', '--name-only', '-z', commit, '--', ...owned]).stdout.split('\0').filter(Boolean).sort();
  if (canonicalize(committed) !== canonicalize(owned)) throw coded('prepared-inventory-mismatch');
  return { commit, changedPaths: staged };
}

function preparationBase(targetRoot){
  if(!git(targetRoot,['remote']).stdout.trim())return {base:git(targetRoot,['rev-parse','HEAD']).stdout.trim(),topology:null,localOnly:true};
  const topology=resolveGitHubTopology(targetRoot);
  return {base:fetchDefault(topology),topology,localOnly:false};
}

const GENERATED_WORKFLOWS={propose:'propose',explore:'explore',new:'new-change',continue:'continue-change',apply:'apply-change',update:'update-change',ff:'ff-change',sync:'sync-specs',archive:'archive-change',verify:'verify-change'};
async function generatedApprovalPaths(bundleRoot,manifest){
  const entry=manifest.managedFiles.find(file=>file.path==='.openspec-kit/config/openspec-compatibility.json');
  const generation=manifest.managedFiles.find(file=>file.path==='.openspec-kit/config/openspec-generation/openspec/config.json');
  if(!entry||!generation)return []; // Direct transformation fixtures with no integration outputs.
  const config=JSON.parse(await readFile(resolve(bundleRoot,entry.source),'utf8'));
  const profile=JSON.parse(await readFile(resolve(bundleRoot,generation.source),'utf8'));
  const workflows=profile.workflows??[];
  const result=[];
  for(const workflow of workflows)if(!Object.hasOwn(GENERATED_WORKFLOWS,workflow))throw coded('generated-scope-unknown');
  for(const tool of config.selectedTools??[]){
    const roots=config.toolDiscovery?.[tool]?.repositoryLocalSkillRoots;
    if(workflows.length&&(!Array.isArray(roots)||!roots.length))throw coded('generated-scope-unknown');
    for(const root of roots??[]){
      if(!/^\.[A-Za-z0-9_.-]+\/skills$/u.test(root))throw coded('generated-scope-unknown');
      if(workflows.length)result.push(`${root}/.openspec-target`);
      for(const workflow of workflows)result.push(`${root}/openspec-${GENERATED_WORKFLOWS[workflow]}/SKILL.md`);
    }
  }
  return [...new Set(result)].sort();
}
async function scopeForPreparation({targetRoot,bundleRoot,manifest,base,action,oldPaths=[]}){
  const generatedPaths=await generatedApprovalPaths(bundleRoot,manifest);
  const incoming=manifest.managedFiles.map(file=>file.path);
  const removePaths=oldPaths.filter(path=>!incoming.includes(path)).sort();
  return {base,removePaths,generatedPaths,approvedPaths:[...new Set([STATE_PATH,'AGENTS.md',...incoming,...oldPaths,...generatedPaths,...(action==='install'?['openspec/config.yaml','openspec/specs/.gitkeep','openspec/changes/archive/.gitkeep']:[])])].sort()};
}
async function previewUpdaterScope({targetRoot,bundleRoot,manifest,action}){
  let base=null,oldPaths=[];
  try{await realpath(targetRoot);}catch(error){if(error.code!=='ENOENT')throw error;return scopeForPreparation({targetRoot,bundleRoot,manifest,base,action});}
  base=preparationBase(targetRoot).base;
  if(action==='upgrade'){
    const raw=JSON.parse(git(targetRoot,['show',`${base}:${STATE_PATH}`],{code:'installed-state-missing-at-base'}).stdout);
    if(raw.schema===STATE_SCHEMA)oldPaths=validateInstalledState(raw).managedFiles.map(file=>file.path);
    else{
      const catalog=await Promise.all(manifest.compatibility.map(async pointer=>validateCompatibilityManifest(JSON.parse(await readFile(resolve(bundleRoot,pointer.path),'utf8')))));
      const compatible=catalog.find(item=>item.sourceCommit===raw.source?.commit);
      if(!compatible)throw coded('legacy-source-unsupported');
      oldPaths=projectedCompatibilityFiles(compatible,raw).map(file=>file.path);
    }
  }
  return scopeForPreparation({targetRoot,bundleRoot,manifest,base,action,oldPaths});
}

export async function prepareUpgrade({ targetRoot, bundleRoot, manifest, bundleSha256, manifestSha256, runIntegration, validateRuntime, validateSpecs, branchName, approvedScope }) {
  targetRoot = await realpath(targetRoot);
  const {base,topology,localOnly}=preparationBase(targetRoot);
  if(approvedScope?.base!==undefined&&approvedScope.base!==null&&approvedScope.base!==base)throw coded('approved-default-moved');
  const compatibilityCatalog = [];
  for (const pointer of manifest.compatibility) {
    normalizeRepoPath(pointer.path);
    compatibilityCatalog.push(JSON.parse(await readFile(resolve(bundleRoot, pointer.path), 'utf8')));
  }
  const committedState = JSON.parse(git(targetRoot, ['show', `${base}:${STATE_PATH}`], { code: 'installed-state-missing-at-base' }).stdout);
  const recognition = await recognizeInstallation(targetRoot, compatibilityCatalog, committedState, committedTreeReader(targetRoot, base));
  if (recognition.status !== 'recognized') throw coded('managed-drift', { drift: recognition.drift });
  if (recognition.state.release.tag === manifest.release.tag && recognition.state.release.manifestSha256 === manifestSha256) return { status: 'already-current', release: manifest.release.tag, base };
  const oldPaths = new Set(recognition.state.managedFiles.map(({ path }) => path));
  for (const entry of manifest.managedFiles) {
    if (!oldPaths.has(entry.path) && git(targetRoot, ['cat-file', '-e', `${base}:${entry.path}`], { allowFailure: true }).status === 0) {
      throw coded('upgrade-managed-collision', { path: entry.path });
    }
  }
  const overlap = await activeManagedOverlap(targetRoot, recognition.state, manifest);
  if (overlap.length) throw coded('active-managed-overlap', { paths: overlap });
  // Ignored untracked paths are invisible to Git status and to a new worktree.
  // Inspect the active checkout, including each parent, before preparing writes.
  for (const entry of manifest.managedFiles) {
    if (!oldPaths.has(entry.path) && await noFollowFile(targetRoot, entry.path)) {
      throw coded('upgrade-managed-collision', { path: entry.path });
    }
  }
  const scope=approvedScope??await scopeForPreparation({targetRoot,bundleRoot,manifest,base,action:'upgrade',oldPaths:[...oldPaths]});
  if(scope.base!==null&&scope.base!==base)throw coded('approved-default-moved');
  const branch = branchName ?? `osgk/upgrade-${manifest.release.tag.replace(/^v/u, '')}-${randomBytes(3).toString('hex')}`;
  if (!/^[-A-Za-z0-9_./]+$/u.test(branch) || branch.startsWith('-') || branch.includes('..')) throw coded('unsafe-branch-name');
  if (git(targetRoot, ['show-ref', '--verify', '--quiet', `refs/heads/${branch}`], { allowFailure: true }).status === 0) throw coded('branch-collision');
  if (topology && run('git', ['ls-remote', '--exit-code', '--heads', topology.remote, `refs/heads/${branch}`], { cwd: targetRoot, allowFailure: true }).status === 0) throw coded('remote-branch-collision');
  const worktree = await mkdtemp(join(tmpdir(), 'osgk-upgrade-'));
  await rm(worktree, { recursive: true });
  try {
    git(targetRoot, ['worktree', 'add', '-b', branch, worktree, base], { code: 'worktree-create-failed' });
    if (validateSpecs) {
      const installed = JSON.parse(git(targetRoot, ['show', `${base}:.openspec-kit/config/openspec-compatibility.json`], { code: 'installed-runtime-contract-missing-at-base' }).stdout);
      await validateSpecs(worktree, installed.requiredOpenSpecVersion);
    }
    const applied = await applyTransformation({ targetRoot: worktree, bundleRoot, oldState: recognition.state, manifest, bundleSha256, manifestSha256, runIntegration, validateRuntime });
    const { commit, changedPaths } = commitPreparedWorktree(worktree, manifest, `chore: upgrade OpenSpec Governance Kit to ${manifest.release.tag}`,scope.approvedPaths);
    return { status: 'prepared', release: manifest.release.tag, base, branch, worktree, commit, changedPaths, topology, targetRoot, localOnly, approvedPaths:scope.approvedPaths, operation: applied.operation };
  } catch (error) {
    error.worktree = pathToFileURL(worktree).href;
    error.branch = branch;
    throw error;
  }
}

export async function prepareInstall({ targetRoot, bundleRoot, manifest, bundleSha256, manifestSha256, runIntegration, validateRuntime, branchName, approvedScope }) {
  targetRoot = await realpath(targetRoot);
  const {base,topology,localOnly}=preparationBase(targetRoot);
  if(approvedScope?.base!==undefined&&approvedScope.base!==null&&approvedScope.base!==base)throw coded('approved-default-moved');
  validateReleaseManifest(manifest);
  for (const entry of manifest.managedFiles) {
    if (git(targetRoot,['cat-file','-e',`${base}:${entry.path}`],{allowFailure:true}).status===0 || await noFollowFile(targetRoot,entry.path)) throw coded('install-managed-collision',{path:entry.path});
  }
  const scope=approvedScope??await scopeForPreparation({targetRoot,bundleRoot,manifest,base,action:'install'});
  if(scope.base!==null&&scope.base!==base)throw coded('approved-default-moved');
  const branch = branchName ?? `osgk/install-${manifest.release.tag.replace(/^v/u, '')}-${randomBytes(3).toString('hex')}`;
  if (!/^[-A-Za-z0-9_./]+$/u.test(branch) || branch.startsWith('-') || branch.includes('..')) throw coded('unsafe-branch-name');
  const worktree = await mkdtemp(join(tmpdir(), 'osgk-install-'));
  await rm(worktree, { recursive: true });
  try {
    git(targetRoot, ['worktree', 'add', '-b', branch, worktree, base], { code: 'worktree-create-failed' });
    await applyInstallation({ targetRoot: worktree, bundleRoot, manifest, bundleSha256, manifestSha256, runIntegration, validateRuntime });
    const { commit, changedPaths } = commitPreparedWorktree(worktree, manifest, `chore: install OpenSpec Governance Kit ${manifest.release.tag}`,scope.approvedPaths);
    return { status: 'prepared', action: 'install', release: manifest.release.tag, base, branch, worktree, commit, changedPaths, topology, targetRoot, localOnly, approvedPaths:scope.approvedPaths };
  } catch (error) { error.worktree = pathToFileURL(worktree).href; error.branch = branch; throw error; }
}

export async function publishPrepared(prepared, {integrateWork = integrate} = {}) {
  if (prepared.status !== 'prepared') throw coded('prepared-upgrade-required');
  if (!prepared.topology) throw coded('github-remote-required');
  const {branch,commit,base,worktree,targetRoot}=prepared;
  if(!Array.isArray(prepared.approvedPaths)||!prepared.approvedPaths.length)throw coded('approved-scope-required');
  const effects=git(worktree,['diff','--no-renames','--name-only','-z',base,commit,'--']).stdout.split('\0').filter(Boolean);
  if(effects.some(path=>!prepared.approvedPaths.includes(path)))throw coded('unapproved-prepared-path',{paths:effects.filter(path=>!prepared.approvedPaths.includes(path))});
  const operationId=`updater-${randomBytes(12).toString('hex')}`;
  const repository=await realpath(git(worktree,['worktree','list','--porcelain','-z']).stdout.split('\0')[0].slice('worktree '.length));
  const commonDirectory=await realpath(resolve(worktree,git(worktree,['rev-parse','--git-common-dir']).stdout.trim()));
  const result=await integrateWork({target:targetRoot??repository,branch,tip:commit,base,expectedDefault:base,paths:prepared.approvedPaths,
    operationId,release:{repository,commonDirectory,operationId,candidates:[{branch,worktreePath:await realpath(worktree),expectedLocalTip:commit,expectedRemoteTip:null,
      sourceKind:'same-operation',creationIdentity:`${branch}@${base}`,endOfUse:true,provenance:'updater preparation and child validations complete',nativeOwnership:{kind:'creator-native',provenance:'updater created this plain Git worktree and ended use'},operationId}]}});
  return {...result,branch,commit,release:prepared.release};
}

export function validateArchiveListing(listing, verbose) {
  for (const raw of listing) {
    const path = raw.replace(/^\.\//u, '').replace(/\/$/u, '');
    if (path === '') continue;
    if (isAbsolute(path) || path.includes('\\') || posix.normalize(path) !== path || path === '..' || path.startsWith('../')) throw coded('bundle-entry-unsafe', { path: raw });
  }
  if (verbose.some((line) => !['-', 'd'].includes(line[0]))) throw coded('bundle-entry-type-unsafe');
  return true;
}

export function requireGitHubCliVersion(output) {
  const match = String(output).match(/gh version (\d+)\.(\d+)\.(\d+)/u);
  const version = match?.slice(1).map(Number);
  if (!version || version[0] < 2 || (version[0] === 2 && version[1] < 99)) throw coded('github-cli-unsupported');
  return version;
}

function forwardSlashPath(value) {
  return value.replaceAll('\\', '/');
}

export function runTarAttempt(args, code, attempt = (commandArgs) => run('tar', commandArgs, { allowFailure: true })) {
  const primary = attempt(args);
  if (primary.status === 0) return primary;
  if (primary.error) throw coded('tool-unavailable', { operation: 'tar', errorCode: primary.error.code, cause: primary.error });
  const compatibleArgs = ['--force-local', ...args.map(forwardSlashPath)];
  const fallback = attempt(compatibleArgs);
  if (fallback.status === 0) return fallback;
  if (fallback.error) throw coded('tool-unavailable', { operation: 'tar', errorCode: fallback.error.code, cause: fallback.error });
  throw coded(code, {
    operation: 'tar', status: fallback.status,
    stderr: primary.stderr?.trim(), fallbackStderr: fallback.stderr?.trim(),
  });
}

export async function extractBundle(archive, root, attempt) {
  const extracted = resolve(root, 'bundle');
  await mkdir(extracted);
  const listing = splitLines(runTarAttempt(['-tzf', archive], 'bundle-list-failed', attempt).stdout).filter(Boolean);
  const verbose = splitLines(runTarAttempt(['-tvzf', archive], 'bundle-list-failed', attempt).stdout).filter(Boolean);
  validateArchiveListing(listing, verbose);
  runTarAttempt(['-xzf', archive, '-C', extracted], 'bundle-extraction-failed', attempt);
  const manifestBytes = await readFile(resolve(extracted, 'release-manifest.json'));
  return { bundleRoot: extracted, manifestBytes, manifest: validateReleaseManifest(JSON.parse(manifestBytes)) };
}

export async function acquireCandidate({ archive, repository, tag, sourceCommit, bundleSha256, manifestSha256 } = {}) {
  if (!archive || repository !== REPOSITORY || !tag || !sourceCommit || !/^[0-9a-f]{64}$/u.test(bundleSha256 ?? '') || !/^[0-9a-f]{64}$/u.test(manifestSha256 ?? '')) throw coded('candidate-tuple-required');
  const root = await mkdtemp(join(tmpdir(), 'osgk-candidate-'));
  try {
    if (sha256(await readFile(resolve(archive))) !== bundleSha256) throw coded('candidate-tuple-mismatch');
    const extracted = await extractBundle(resolve(archive), root);
    if (sha256(extracted.manifestBytes) !== manifestSha256 || extracted.manifest.repository !== repository || extracted.manifest.release.tag !== tag || extracted.manifest.release.sourceCommit !== sourceCommit) throw coded('candidate-tuple-mismatch');
    return { root, ...extracted, manifestSha256, bundleSha256, selectedTag: tag, candidate: true };
  } catch (error) { await rm(root, { recursive: true, force: true }); throw error; }
}

export async function acquireRelease({ tag, destination, asset = DEFAULT_ASSET, gh = (args, options) => run('gh', args, options) } = {}) {
  const root = destination ?? await mkdtemp(join(tmpdir(), 'osgk-release-'));
  await mkdir(root, { recursive: true });
  requireGitHubCliVersion(gh(['--version'], { code: 'github-cli-unsupported' }).stdout);
  const viewArgs = ['release', 'view', ...(tag ? [tag] : []), '--repo', REPOSITORY, '--json', 'tagName,isDraft,isPrerelease,isImmutable'];
  const selected = JSON.parse(gh(viewArgs, { code: 'release-selection-failed' }).stdout);
  if (selected.isDraft || selected.isPrerelease || selected.isImmutable !== true) throw coded('release-not-immutable');
  gh(['release', 'download', selected.tagName, '--repo', REPOSITORY, '--pattern', asset, '--dir', root, '--clobber'], { code: 'release-download-failed' });
  const archive = resolve(root, asset);
  gh(['release', 'verify-asset', selected.tagName, archive, '--repo', REPOSITORY], { code: 'release-asset-verification-failed' });
  gh(['release', 'verify', selected.tagName, '--repo', REPOSITORY, '--format', 'json'], { code: 'release-verification-failed' });
  const bundleSha256 = sha256(await readFile(archive));
  const extracted = await extractBundle(archive, root);
  const { manifestBytes, manifest } = extracted;
  if (manifest.release.tag !== selected.tagName) throw coded('release-tuple-mismatch');
  return { root, ...extracted, manifest, manifestSha256: sha256(manifestBytes), bundleSha256, selectedTag: selected.tagName, candidate: false };
}

async function runOpenSpecIntegration(targetRoot, contract, action = 'upgrade') {
  const runtime = resolveRuntime({ root: targetRoot });
  const command = runtime ? null : await resolveExecutable('openspec');
  const configuration = JSON.parse(await readFile(resolve(targetRoot, '.openspec-kit/config/openspec-compatibility.json'), 'utf8'));
  const args = action === 'install' ? ['init', '--tools', configuration.selectedTools.join(',')] : ['update', '--force'];
  const isolated = await mkdtemp(join(tmpdir(), 'osgk-runtime-integration-'));
  const generationConfig = resolve(isolated, 'config');
  await mkdir(resolve(generationConfig, 'openspec'), { recursive: true });
  await writeFile(resolve(generationConfig, 'openspec/config.json'), await readFile(resolve(targetRoot, '.openspec-kit/config/openspec-generation/openspec/config.json')));
  const environment = { ...containedGitEnv(), XDG_CONFIG_HOME: generationConfig, CODEX_HOME: resolve(isolated, 'codex'), OPENSPEC_TELEMETRY: '0', DO_NOT_TRACK: '1', NO_UPDATE_NOTIFIER: '1' };
  try {
    const execute = (argv, checked = true) => {
      const result = runtime ? runRuntime(runtime, argv, { cwd: targetRoot, env: environment }) : runPortableCommand(command, argv, checked, { cwd: targetRoot, env: environment });
      if (checked && (result.error || result.status !== 0)) throw coded('openspec-command-failed', { status: result.status, message: result.error?.message || result.stderr });
      return result;
    };
    let rootAbsent = false;
    try { await lstat(resolve(targetRoot, 'openspec')); }
    catch (error) { if (error.code !== 'ENOENT') throw error; rootAbsent = true; }
    if (action === 'install' && rootAbsent) {
      // Existing tool state is ambiguous, not authority to clean it up during root-only init.
      const entries = await readdir(targetRoot, { withFileTypes: true });
      const toolDirs = new Set(['.claude', '.codex', '.pi', '.cursor', '.github', '.windsurf', '.gemini', '.opencode']);
      const rejectToolArtifacts = async (directory, depth = 0) => {
        for (const entry of await readdir(directory, { withFileTypes: true })) {
          if (entry.isSymbolicLink() || /^(openspec|opsx)(?:[-.]|$)/i.test(entry.name)) throw coded('incoming-first-root-ambiguous');
          const path = resolve(directory, entry.name);
          if (entry.isDirectory() && depth < 3) await rejectToolArtifacts(path, depth + 1);
          else if (entry.isFile() && /\.md$/i.test(entry.name) && (await readFile(path, 'utf8')).includes('<!-- OPENSPEC:')) throw coded('incoming-first-root-ambiguous');
        }
      };
      for (const entry of entries.filter(entry => toolDirs.has(entry.name))) {
        if (!entry.isDirectory()) throw coded('incoming-first-root-ambiguous');
        await rejectToolArtifacts(resolve(targetRoot, entry.name));
      }
      for (const entry of entries.filter(entry => entry.isFile() && /\.md$/i.test(entry.name))) {
        if ((await readFile(resolve(targetRoot, entry.name), 'utf8')).includes('<!-- OPENSPEC:')) throw coded('incoming-first-root-ambiguous');
      }
      for (const skillRoot of new Set(Object.values(configuration.toolDiscovery ?? {}).flatMap(tool => tool.repositoryLocalSkillRoots ?? []))) {
        let names;
        try { names = await readdir(resolve(targetRoot, skillRoot)); }
        catch (error) { if (error.code !== 'ENOENT') throw error; names = []; }
        if (names.some(name => name.startsWith('openspec-') || name === '.openspec-target')) throw coded('incoming-first-root-ambiguous');
      }
      const doctor = execute(['doctor', '--json'], false);
      let facts;
      try { facts = JSON.parse(doctor.stdout); } catch {}
      if (doctor.error || doctor.status !== 1 || facts?.root !== null || facts.store !== null || facts.references?.length !== 0 || facts.status?.length !== 1 || facts.status[0].code !== 'no_openspec_root') throw coded('incoming-first-root-ambiguous');
      // The sole pre-admission write is vendor root-only initialization.
      execute(['init', '--tools', 'none']);
    }
    await validatePreparedRuntime(targetRoot, environment);
    execute(args);
  }
  catch (error) {
    if (error.code?.startsWith('incoming-')) throw error;
    throw coded('openspec-update-failed', { required: contract.openSpec, cause: error.code });
  }
  finally { await rm(isolated, { recursive: true, force: true }); }
}

async function validatePreparedRuntime(targetRoot, environment = containedGitEnv()) {
  // Check the actual initialized target without fabricating an existing change.
  const configuration = JSON.parse(await readFile(resolve(targetRoot, '.openspec-kit/config/openspec-compatibility.json'), 'utf8'));
  const probe = spawnSync(process.execPath, [resolve(targetRoot, '.openspec-kit/bin/openspec-preflight.mjs'), '--root', targetRoot, '--change', `osgk-runtime-admission-${randomBytes(6).toString('hex')}`, '--bootstrap', '--schema', 'spec-driven'], { cwd: targetRoot, env: environment, encoding: 'utf8' });
  let report;
  try { report = JSON.parse(probe.stdout); } catch {}
  if (probe.error || probe.status !== 0 || !completePreflight(report, configuration.contractRevision === 'openspec-shared-v1')) {
    let failure;
    try { const value = JSON.parse(probe.stderr); if (value?.ok === false) failure = value; } catch {}
    throw coded('incoming-preflight-failed', { errorCode: probe.error?.code, preflight: failure, stderr: probe.stderr || 'Complete structured package-aware preflight required.' });
  }
  return report;
}

export async function attachPiCompatibility(operation, { targetRoot, inspect = inspectPiCompatibility } = {}) {
  let piCompatibility;
  try { piCompatibility = await inspect({ cwd: targetRoot }); }
  catch { piCompatibility = { schema: 'osgk-pi-compatibility-preflight/v3', status: 'indeterminate', reason: 'optional-pi-diagnostic-failed', loading: 'unobserved' }; }
  return { ...operation, piCompatibility, piCompatibilityMessage: renderPiCompatibility(piCompatibility) };
}

export function piCompatibilityRoot(operation, targetRoot) {
  return operation.status === 'already-current' ? targetRoot : operation.worktree ?? targetRoot;
}

// Incoming package is already qualified by runUpgradeCli; never select the old target runtime.
export function validateUpgradeSpecs(worktree, installedVersion, incomingRuntime, execute = runRuntime) {
  if (!incomingRuntime || installedVersion === incomingRuntime.version) return;
  const details = {
    installedVersion, requiredVersion: incomingRuntime.version,
    remediation: { action: 'Prepare the failing accepted specs in a separate governed change on the target, then rerun the upgrade. The updater never edits target specifications.' }
  };
  let result, report;
  try {
    result = execute(incomingRuntime, ['validate', '--specs', '--strict', '--json'], { cwd: worktree, env: containedGitEnv() });
    report = JSON.parse(result.stdout);
  } catch { throw coded('incoming-spec-validation-unreadable', details); }
  const items = report?.items;
  const totals = report?.summary?.totals;
  if (result.error || result.signal || ![0, 1].includes(result.status) || !Array.isArray(items) ||
      items.some(item => !item || typeof item.id !== 'string' || !item.id || item.type !== 'spec' || typeof item.valid !== 'boolean' || !Array.isArray(item.issues) || item.issues.some(issue => !issue || typeof issue.level !== 'string' || typeof issue.path !== 'string' || typeof issue.message !== 'string')) ||
      !totals || totals.items !== items.length || totals.passed !== items.filter(item => item.valid).length || totals.failed !== items.filter(item => !item.valid).length ||
      result.status !== (totals.failed ? 1 : 0)) {
    throw coded('incoming-spec-validation-unreadable', details);
  }
  const failingSpecs = items.filter(item => !item.valid).map(({ id, issues }) => ({ id, issues }));
  if (failingSpecs.length) throw coded('incoming-spec-validation-failed', { ...details, failingSpecs });
}

/** Whether a completed updater result seeds the host model-roles file (design D4). */
export function seedsHostProfile(result, { prepareOnly = false } = {}) {
  if (prepareOnly || !result || typeof result !== 'object') return false;
  if (result.status === 'integrated' || result.status === 'already-current') return true;
  return result.status === 'prepared' && result.localOnly === true && !result.topology;
}

export async function runUpgradeCli({ targetRoot, action = 'upgrade', prepareOnly = false, publish = false, interaction, candidate, inspectPi = inspectPiCompatibility, env = process.env, platform = process.platform } = {}) {
  const acquired = candidate ? await acquireCandidate(candidate) : await acquireRelease();
  let retainAcquired = false;
  let incomingRuntime;
  try {
    // Qualify incoming generation before target creation or isolated payload writes.
    const runtimeEntry = acquired.manifest.managedFiles.find(entry => entry.path === '.openspec-kit/config/openspec-compatibility.json');
    if (!runtimeEntry) throw coded('incoming-runtime-contract-missing');
    // Verify executable preparation source as well as metadata before offering it.
    for (const entry of acquired.manifest.managedFiles) {
      const source = await noFollowFile(acquired.bundleRoot, entry.source);
      if (!source || sha256(source.bytes) !== entry.sha256) throw coded('bundle-file-invalid', { path: entry.source });
    }
    const incomingRoot = resolve(acquired.bundleRoot, runtimeEntry.source, '../../..');
    const metadata = runtimeMetadata(incomingRoot);
    if (metadata) {
      try { incomingRuntime = preparedRuntime(metadata); }
      catch (error) {
        retainAcquired = true;
        throw coded('incoming-runtime-unavailable', {
          cause: error.code ?? 'runtime_error', worktree: acquired.bundleRoot,
          remediation: {
            approvalRequired: 'Authorize external store/cache/package preparation separately; target and global state are unchanged.',
            argv: [process.execPath, resolve(incomingRoot, '.openspec-kit/bin/openspec-runtime.mjs'), 'prepare', '--incoming-root', incomingRoot, '--approve'],
            rerun: 'After approved preparation, rerun the original installer/upgrade for fresh complete admission.',
            retainedBundle: acquired.root
          }
        });
      }
    } else {
      // Legacy incoming bundles retain global discovery, but must still qualify
      // their exact prerequisite before even creating a blank target.
      const configuration = JSON.parse(await readFile(resolve(incomingRoot, '.openspec-kit/config/openspec-compatibility.json'), 'utf8'));
      let executable, version, probe;
      try {
        executable = await findExecutable('openspec');
        if (!executable) throw coded('command_missing');
        probe = spawnPortableCommand(executable, ['--version'], { cwd: incomingRoot, env: { ...process.env, OPENSPEC_TELEMETRY: '0', DO_NOT_TRACK: '1', NO_UPDATE_NOTIFIER: '1' } });
        version = probe.stdout?.trim();
        if (probe.error || probe.status !== 0 || version !== configuration.requiredOpenSpecVersion) throw coded('legacy-runtime-mismatch');
      } catch (error) {
        throw coded('incoming-legacy-runtime-unavailable', {
          executable, version, requiredVersion: configuration.requiredOpenSpecVersion,
          errorCode: probe?.error?.code ?? error.code, runtimeStatus: probe?.status, stderr: probe?.stderr,
          remediation: { action: 'Use the separately administered legacy global prerequisite, then rerun for complete target admission. The shared preparer does not prepare legacy contracts; no target or global state was changed.' }
        });
      }
    }
    const hostPath = prepareOnly ? undefined : hostProfilePath({ env, platform });
    // Seed the host model-roles file once after a completed run; it never overwrites and never decides the run.
    const seed = () => seedHostProfile({ kitDefaultsPath: resolve(incomingRoot, '.openspec-kit/config/model-roles.yaml'), env, platform });
    const approvedScope=await previewUpdaterScope({targetRoot,...acquired,action});
    const preview={action,release:acquired.manifest.release.tag,targetRoot:resolve(targetRoot),prepareOnly,
      sequence:prepareOnly?'isolated local preparation/checkpoint only':'isolated preparation, validation/checkpoint, conditional direct integration/publication and safe cleanup',
      paths:approvedScope.approvedPaths,removePaths:approvedScope.removePaths,generatedPaths:approvedScope.generatedPaths,
      hostProfile:hostPath??null,
      boundaries:'Verified default base; policy/drift/conflict stops; no PR fallback; unsafe/Paseo state retained. Absent-target bootstrap is local-only.'};
    let approved=publish;
    if(!approved&&interaction?.isTTY)approved=(await interaction.confirm(preview))==='yes';
    if(!approved)return {status:'declined',...preview};
    if (action === 'install') {
      try { targetRoot = await realpath(targetRoot); }
      catch (error) {
        if (error.code !== 'ENOENT') throw error;
        await mkdir(targetRoot, { recursive: true });
        git(targetRoot, ['init', '-b', 'main']);
        git(targetRoot, ['-c', 'user.name=OpenSpec Governance Kit', '-c', 'user.email=osgk@users.noreply.github.com', 'commit', '--allow-empty', '-m', 'Initial project baseline']);
        targetRoot = await realpath(targetRoot);
      }
    }
    const prepared = action === 'install' ? await prepareInstall({ targetRoot, ...acquired, approvedScope, runIntegration: runOpenSpecIntegration, validateRuntime: validatePreparedRuntime }) : await prepareUpgrade({ targetRoot, ...acquired, approvedScope, runIntegration: runOpenSpecIntegration, validateRuntime: validatePreparedRuntime, validateSpecs: incomingRuntime ? (worktree, installedVersion) => validateUpgradeSpecs(worktree, installedVersion, incomingRuntime) : undefined });
    if (prepared.status === 'already-current') {
      const current = await attachPiCompatibility(prepared, { targetRoot: piCompatibilityRoot(prepared, targetRoot), inspect: inspectPi });
      return seedsHostProfile(current, { prepareOnly }) ? { ...current, hostProfile: await seed() } : current;
    }
    const compatibilityRoot = piCompatibilityRoot(prepared, targetRoot);
    if (prepareOnly || !prepared.topology) {
      const local = await attachPiCompatibility(prepared, { targetRoot: compatibilityRoot, inspect: inspectPi });
      return seedsHostProfile(local, { prepareOnly }) ? { ...local, hostProfile: await seed() } : local;
    }
    // Diagnose the incoming checkout before successful cleanup may remove it.
    const diagnostic=await attachPiCompatibility({}, {targetRoot:compatibilityRoot,inspect:inspectPi});
    const published = await publishPrepared(prepared);
    return {...published,...diagnostic,...(seedsHostProfile(published, { prepareOnly }) ? { hostProfile: await seed() } : {})};
  } finally {
    if (!retainAcquired) await rm(acquired.root, { recursive: true, force: true });
  }
}

export async function main() {
  const args = process.argv.slice(2);
  const action = args[0] === 'install' ? 'install' : 'upgrade';
  const prepareOnly = args.includes('--prepare');
  const publish = args.includes('--publish');
  const targetIndex = args.indexOf('--target');
  const targetRoot = targetIndex >= 0 ? args[targetIndex + 1] : process.cwd();
  const value = (name) => { const index = args.indexOf(name); return index >= 0 ? args[index + 1] : undefined; };
  const candidateArchive = value('--candidate');
  const candidate = candidateArchive ? { archive: candidateArchive, repository: value('--repository'), tag: value('--tag'), sourceCommit: value('--source'), bundleSha256: value('--bundle-sha256'), manifestSha256: value('--manifest-sha256') } : undefined;
  const reader = createInterface({ input: process.stdin, output: process.stdout });
  const interaction = {
    isTTY: process.stdin.isTTY === true && process.stdout.isTTY === true,
    async confirm(preview) {
      process.stdout.write(`Release: ${preview.release}\nTarget: ${preview.targetRoot}\nSequence: ${preview.sequence}\nPaths: ${preview.paths.join(', ')}\nRemovals: ${preview.removePaths.join(', ')||'none'}\nGenerated: ${preview.generatedPaths.join(', ')||'none'}\nLimits: ${preview.boundaries}\n${preview.hostProfile ? `Host profile: ${preview.hostProfile} (created only if absent; never overwritten)\n` : ''}`);
      return (await reader.question('Approve this disclosed sequence? [yes/no]: ')).trim();
    },
  };
  try {
    const result = await runUpgradeCli({ targetRoot, action, prepareOnly, publish, interaction, candidate });
    process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  } finally { reader.close(); }
}

export function updaterFailureResult(error) {
  return {
    status: 'failed', code: error.code ?? 'unexpected-error', operation: error.operation, errorCode: error.errorCode,
    paths: error.paths, drift: error.drift, branch: error.branch, worktree: error.worktree,
    remoteCommit: error.remoteCommit, stderr: error.stderr,
    ...(error.code === 'incoming-runtime-unavailable' ? { runtimeCode: error.cause, remediation: error.remediation } : {}),
    ...(error.code?.startsWith('incoming-spec-validation-') ? { installedVersion: error.installedVersion, requiredVersion: error.requiredVersion, failingSpecs: error.failingSpecs, remediation: error.remediation } : {}),
    ...(error.code === 'incoming-preflight-failed' ? { preflight: error.preflight } : {}),
    ...(error.code === 'incoming-legacy-runtime-unavailable' ? { executable: error.executable, version: error.version, requiredVersion: error.requiredVersion, runtimeStatus: error.runtimeStatus, remediation: error.remediation } : {}),
  };
}

const invoked = process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (invoked) main().catch((error) => { process.stderr.write(`${JSON.stringify(updaterFailureResult(error), null, 2)}\n`); process.exitCode = 1; });
