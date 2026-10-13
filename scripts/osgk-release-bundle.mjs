#!/usr/bin/env node
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, posix, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { BEGIN_MARKER, COMPATIBILITY_SCHEMA, END_MARKER, MANIFEST_SCHEMA, REPOSITORY, sha256, validateReleaseManifest } from '../.openspec-kit/bin/osgk-updater.mjs';

import { MINIMUM_PI_VERSION } from '../.openspec-kit/lib/pi-version.mjs';

export const SUPPORTED_COMPATIBILITY_TAGS = [
  'v0.3.0', 'v0.4.0', 'v0.5.0', 'v1.0.0', 'v1.0.1', 'v1.1.0', 'v1.2.0', 'v1.3.0', 'v1.4.0',
  'v1.5.0', 'v1.5.1', 'v1.5.2', 'v1.5.3', 'v1.5.4', 'v1.6.0', 'v1.6.1', 'v1.6.2', 'v1.7.0',
  'v1.8.0', 'v1.8.1', 'v1.8.2', 'v1.9.0', 'v1.9.1', 'v1.9.2', 'v1.9.3', 'v1.9.4', 'v1.9.5', 'v1.9.6', 'v1.9.7',
];
export const SUPPORTED_PRETAG_SOURCES = [
  'a893484a8bb4a88b427b722dde9ab64fd0b5aa12',
  '92e7de84c4ecc36d3c4f617346e5fbc816edc1e8',
  'ea1847e349ae540bc2b724ea8c759840e93134f6',
];
const catalogCache = new Map();

function coded(code, details = {}) { const error = new Error(code); error.code = code; Object.assign(error, details); return error; }
function run(root, args, allowFailure = false) {
  const result = spawnSync('git', ['-C', root, ...args], { encoding: null, env: { PATH: process.env.PATH, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: process.platform === 'win32' ? 'NUL' : '/dev/null', GIT_NO_REPLACE_OBJECTS: '1', GIT_NO_LAZY_FETCH: '1', GIT_TERMINAL_PROMPT: '0' } });
  if (!allowFailure && result.status !== 0) throw coded('git-failed', { operation: args[0], status: result.status });
  return result;
}
function text(root, args) { return run(root, args).stdout.toString('utf8').trim(); }
function blob(root, commit, path) { return run(root, ['show', `${commit}:${path}`]).stdout; }

const PI_SURFACES = ['package.json', '.pi/extensions/osgk.ts', '.openspec-kit/pi/package/extensions', '.openspec-kit/config/pi-isolated-review-protocol.json', '.openspec-kit/lib/pi-bundled-source.mjs', '.openspec-kit/lib/pi-version.mjs'];
const PROTOCOL_PATH = '.openspec-kit/config/pi-isolated-review-protocol.json';

function validatePredecessorIdentity(root, predecessorTag, predecessorCommit) {
  if (predecessorTag === undefined || predecessorCommit === undefined) throw coded('pi-predecessor-required');
  if (!/^v\d+\.\d+\.\d+$/u.test(predecessorTag) || !/^[0-9a-f]{40}$/u.test(predecessorCommit)) throw coded('pi-predecessor-invalid');
  const commit = run(root, ['cat-file', '-e', `${predecessorCommit}^{commit}`], true);
  const tag = run(root, ['rev-parse', '--verify', `${predecessorTag}^{commit}`], true);
  if (commit.status !== 0 || tag.status !== 0) throw coded('pi-predecessor-unresolved', { predecessorTag, predecessorCommit });
  const localCommit = tag.stdout.toString('utf8').trim();
  if (localCommit !== predecessorCommit) throw coded('pi-predecessor-mismatch', { predecessorTag, predecessorCommit, localCommit });
}

export function validatePiReleaseBinding(root, { predecessorTag, predecessorCommit, candidateTag, sourceCommit = 'HEAD' } = {}) {
  if (!/^v\d+\.\d+\.\d+$/u.test(candidateTag ?? '')) throw coded('release-tag-required');
  validatePredecessorIdentity(root, predecessorTag, predecessorCommit);
  const changed = text(root, ['diff', '--name-only', predecessorCommit, sourceCommit, '--', ...PI_SURFACES]).split(/\r?\n/u).filter(Boolean);
  const required = ['.pi/extensions/osgk.ts', PROTOCOL_PATH, '.openspec-kit/pi/package/extensions/index.ts', '.openspec-kit/lib/pi-bundled-source.mjs', '.openspec-kit/lib/pi-version.mjs'];
  for (const path of required) {
    if (run(root, ['cat-file', '-e', `${sourceCommit}:${path}`], true).status !== 0) throw coded('pi-release-binding-mismatch', { path });
  }
  validateBundledContract(JSON.parse(blob(root, sourceCommit, PROTOCOL_PATH)), blob(root, sourceCommit, required[0]).toString('utf8'), blob(root, sourceCommit, required[2]).toString('utf8'), blob(root, sourceCommit, required[4]).toString('utf8'));
  return { changed: Boolean(changed.length), candidateTag, predecessorTag, predecessorCommit, entry: required[0], source: required[2] };
}

function validateBundledContract(protocol, entry, extension, versionGuard) {
  if (protocol?.schema !== 'osgk-pi-isolated-review-protocol/v4' || protocol.contractRevision !== 'osgk-bundled-review-v4'
    || protocol.minimumPiVersion !== MINIMUM_PI_VERSION || protocol.piVersion !== undefined || protocol.provider !== 'openai-codex' || JSON.stringify(protocol.profiles) !== JSON.stringify(['stage-1-reviewer'])
    || protocol.extension?.entry !== '.pi/extensions/osgk.ts' || protocol.extension?.source !== '.openspec-kit/pi/package/extensions/index.ts'
    || !versionGuard.includes(`export const MINIMUM_PI_VERSION = '${protocol.minimumPiVersion}';`)
    || protocol.plugin !== undefined || entry.replaceAll('\r\n', '\n') !== 'export { default } from "../../.openspec-kit/pi/package/extensions/index.ts";\n'
    || !extension.includes(`const PROTOCOL_SCHEMA = "${protocol.schema}";`) || !extension.includes(`const PROTOCOL_REVISION = "${protocol.contractRevision}";`)) {
    throw coded('pi-release-binding-mismatch');
  }
}

export async function validateBundledPiAsset(manifest, staging) {
  const paths = ['.pi/extensions/osgk.ts', PROTOCOL_PATH, '.openspec-kit/pi/package/extensions/index.ts', '.openspec-kit/lib/pi-bundled-source.mjs', '.openspec-kit/lib/pi-version.mjs'];
  const bytes = [];
  for (const path of paths) {
    const entry = manifest.managedFiles.find(({ source, path: target }) => source === path && target === path);
    if (!entry) throw coded('release-source-entry-invalid', { path });
    const value = await readFile(resolve(staging, path));
    if (sha256(value) !== entry.sha256) throw coded('release-source-entry-invalid', { path });
    bytes.push(value.toString('utf8'));
  }
  validateBundledContract(JSON.parse(bytes[1]), bytes[0], bytes[2], bytes[4]);
  return manifest;
}

function listedAt(root, commit) {
  return text(root, ['ls-tree', '-r', '--name-only', commit]).split(/\r?\n/u).filter(Boolean);
}

function treeEntries(root, commit) {
  const output = run(root, ['ls-tree', '-r', '-z', commit]).stdout.toString('utf8');
  return output.split('\0').filter(Boolean).map((line) => {
    const match = line.match(/^(\d+) blob ([0-9a-f]{40})\t(.+)$/u);
    if (!match) throw coded('unsupported-source-entry', { commit, line });
    return { mode: match[1], object: match[2], path: match[3] };
  });
}

function batchBlobs(root, entries) {
  const result = spawnSync('git', ['-C', root, 'cat-file', '--batch'], { maxBuffer: 16 * 1024 * 1024, input: `${entries.map(({ object }) => object).join('\n')}\n`, encoding: null, env: { PATH: process.env.PATH, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: process.platform === 'win32' ? 'NUL' : '/dev/null', GIT_NO_LAZY_FETCH: '1', GIT_TERMINAL_PROMPT: '0' } });
  if (result.status !== 0) throw coded('git-failed', { operation: 'cat-file', cause: result.error?.code });
  const values = new Map(); let offset = 0;
  for (const entry of entries) {
    const newline = result.stdout.indexOf(10, offset);
    const header = result.stdout.subarray(offset, newline).toString('utf8').split(' ');
    const size = Number(header[2]); offset = newline + 1;
    values.set(entry.object, result.stdout.subarray(offset, offset + size));
    offset += size + 1;
  }
  return values;
}

function distributionAt(root, commit) {
  const declaration = blob(root, commit, '.openspec-kit/distribution.txt').toString('utf8').split(/\r?\n/u).map((line) => line.trim()).filter(Boolean);
  if (!['.openspec-kit/\n.agents/skills/osgk-*/', '.openspec-kit/\n.agents/skills/osgk-*/\nosgk\nosgk.cmd'].includes(declaration.join('\n'))) throw coded('distribution-declaration-unsupported', { commit });
  return listedAt(root, commit).filter((path) => path.startsWith('.openspec-kit/') || /^\.agents\/skills\/osgk-[^/]+\//u.test(path)).sort();
}

function gitMode(root, commit, path) {
  const line = text(root, ['ls-tree', commit, '--', path]);
  const mode = line.split(/\s+/u)[0];
  if (!['100644', '100755'].includes(mode)) throw coded('unsupported-source-entry', { commit, path, mode });
  return mode === '100755';
}

function blockAt(root, commit) {
  const bytes = blob(root, commit, '.openspec-kit/templates/agents-block.md');
  const value = bytes.toString('utf8').trimEnd();
  if (!value.startsWith(BEGIN_MARKER) || !value.endsWith(END_MARKER)) throw coded('historical-block-invalid', { commit });
  return Buffer.from(value, 'utf8');
}

export function compatibilityManifest(root, sourceCommit) {
  const commit = text(root, ['rev-parse', `${sourceCommit}^{commit}`]);
  const entries = treeEntries(root, commit).filter(({ path }) => path.startsWith('.openspec-kit/') || /^\.agents\/skills\/osgk-[^/]+\//u.test(path)).sort((a, b) => a.path.localeCompare(b.path, 'en'));
  const blobs = batchBlobs(root, entries);
  const managedFiles = entries.map(({ path, object, mode }) => {
    if (!['100644', '100755'].includes(mode)) throw coded('unsupported-source-entry', { commit, path, mode });
    return { path, source: path, type: 'regular-file', sha256: sha256(blobs.get(object)), executable: mode === '100755' };
  });
  const blockEntry = entries.find(({ path }) => path === '.openspec-kit/templates/agents-block.md');
  if (!blockEntry) throw coded('historical-block-invalid', { commit });
  const block = Buffer.from(blobs.get(blockEntry.object).toString('utf8').trimEnd(), 'utf8');
  if (!block.toString('utf8').startsWith(BEGIN_MARKER) || !block.toString('utf8').endsWith(END_MARKER)) throw coded('historical-block-invalid', { commit });
  return { schema: COMPATIBILITY_SCHEMA, sourceCommit: commit, managedFiles, agentsBlock: { revision: 'markers/v1', sha256: sha256(block), source: '.openspec-kit/templates/agents-block.md' } };
}

export function supportedCompatibilityCatalog(root) {
  const sourceCommits = text(root, ['rev-parse', ...SUPPORTED_COMPATIBILITY_TAGS.map((tag) => `${tag}^{commit}`)]).split(/\r?\n/u);
  const tagged = SUPPORTED_COMPATIBILITY_TAGS.map((tag, index) => ({ tag, sourceCommit: sourceCommits[index] }));
  const identities = [...new Set([...tagged.map(({ sourceCommit }) => sourceCommit), ...SUPPORTED_PRETAG_SOURCES])];
  const key = `${resolve(root)}\0${identities.join('\0')}`;
  if (!catalogCache.has(key)) catalogCache.set(key, { tagged, manifests: identities.map((commit) => compatibilityManifest(root, commit)) });
  return catalogCache.get(key);
}

export async function currentReleaseManifest(root, { tag, sourceCommit } = {}) {
  const commit = sourceCommit ?? text(root, ['rev-parse', 'HEAD']);
  const declaration = blob(root, commit, '.openspec-kit/distribution.txt').toString('utf8').trim().split(/\r?\n/u);
  if (declaration.join('\n') !== '.openspec-kit/\n.agents/skills/osgk-*/\nosgk\nosgk.cmd\n.pi/extensions/osgk.ts') throw coded('distribution-declaration-unsupported');
  const entries = treeEntries(root, commit).filter(({ path }) => (path.startsWith('.openspec-kit/') || /^\.agents\/skills\/osgk-[^/]+\//u.test(path) || path === 'osgk' || path === 'osgk.cmd' || path === '.pi/extensions/osgk.ts') && path !== '.openspec-kit/install-state.json').sort((a, b) => a.path.localeCompare(b.path, 'en'));
  const blobs = batchBlobs(root, entries);
  const managedFiles = entries.map(({ path, object, mode }) => {
    if (!['100644', '100755'].includes(mode)) throw coded('unsupported-source-entry', { commit, path, mode });
    return { path, source: path, type: 'regular-file', sha256: sha256(blobs.get(object)), executable: mode === '100755' };
  });
  const blockBytes = Buffer.from(blob(root, commit, '.openspec-kit/templates/agents-block.md').toString('utf8').trimEnd(), 'utf8');
  const catalog = supportedCompatibilityCatalog(root);
  return validateReleaseManifest({
    schema: MANIFEST_SCHEMA,
    repository: REPOSITORY,
    release: { tag, sourceCommit: commit },
    compatibilityContract: { stateProtocol: 3, integrationRevision: 'openspec-1.14.1/codex-custom-v1', node: '>=20', git: '>=2.27', gh: '>=2.99.0', openSpec: JSON.parse(blob(root, commit, '.openspec-kit/config/openspec-compatibility.json').toString('utf8')).requiredOpenSpecVersion },
    managedFiles,
    agentsBlock: { revision: 'markers/v1', source: '.openspec-kit/templates/agents-block.md', sha256: sha256(blockBytes) },
    compatibility: catalog.manifests.map(({ sourceCommit: source }) => ({ sourceCommit: source, path: `.openspec-kit/compatibility/${source}.json` })),
  });
}

async function copyCommittedPath(root, commit, staging, path) {
  await mkdir(dirname(resolve(staging, path)), { recursive: true });
  await writeFile(resolve(staging, path), blob(root, commit, path), { flag: 'wx' });
}

async function archivePaths(root, directory = '') {
  const entries = await readdir(resolve(root, directory), { withFileTypes: true });
  const paths = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name, 'en'))) {
    const path = posix.join(directory, entry.name);
    if (entry.isDirectory()) paths.push(...await archivePaths(root, path));
    else if (entry.isFile()) paths.push(path);
    else throw coded('release-source-entry-invalid', { path });
  }
  return paths;
}

export function tarOwnershipArguments(version) {
  if (/^tar \(GNU tar\) /mu.test(version)) return ['--owner=0', '--group=0', '--numeric-owner'];
  if (/^bsdtar \d/mu.test(version)) return ['--uid', '0', '--gid', '0', '--uname', 'root', '--gname', 'root'];
  throw coded('tar-implementation-unsupported');
}

export async function buildReleaseBundle(root, output, { tag, sourceCommit, predecessorTag, predecessorCommit } = {}) {
  if (!/^v\d+\.\d+\.\d+$/u.test(tag ?? '')) throw coded('release-tag-required');
  const commit = sourceCommit ?? text(root, ['rev-parse', 'HEAD']);
  validatePiReleaseBinding(root, { candidateTag: tag, sourceCommit: commit, predecessorTag, predecessorCommit });
  const dirty = run(root, ['status', '--porcelain=v1', '--', '.openspec-kit', '.agents/skills/osgk-*', 'osgk', 'osgk.cmd', '.pi/extensions/osgk.ts']).stdout.toString('utf8').trim();
  if (dirty) throw coded('release-source-dirty');
  const staging = await mkdtemp(join(tmpdir(), 'osgk-release-staging-'));
  try {
    const manifest = await currentReleaseManifest(root, { tag, sourceCommit: commit });
    for (const entry of manifest.managedFiles) await copyCommittedPath(root, commit, staging, entry.source);
    await validateBundledPiAsset(manifest, staging);
    const catalog = supportedCompatibilityCatalog(root);
    for (const item of catalog.manifests) {
      const path = resolve(staging, `.openspec-kit/compatibility/${item.sourceCommit}.json`);
      await mkdir(dirname(path), { recursive: true });
      await writeFile(path, `${JSON.stringify(item, null, 2)}\n`);
    }
    await writeFile(resolve(staging, 'release-manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
    await mkdir(dirname(resolve(output)), { recursive: true });
    const version = spawnSync('tar', ['--version'], { encoding: 'utf8' });
    if (version.error || version.status !== 0) throw coded('bundle-tar-unavailable', { status: version.status, errorCode: version.error?.code });
    const ownership = tarOwnershipArguments(version.stdout);
    const uncompressed = resolve(staging, '.bundle.tar');
    const args = ['--format=ustar', '--mtime=1970-01-01 UTC', ...ownership, '-cf', uncompressed, '-C', staging, ...await archivePaths(staging)];
    // GNU tar treats a Windows drive colon as a remote archive unless told otherwise.
    if (process.platform === 'win32' && ownership.includes('--numeric-owner')) {
      args.unshift('--force-local');
      for (let index = 0; index < args.length; index++) args[index] = args[index].replaceAll('\\', '/');
    }
    const tar = spawnSync('tar', args, { encoding: 'utf8' });
    if (tar.status !== 0) throw coded('bundle-build-failed', { stderr: tar.stderr?.trim(), cause: tar.error?.code });
    await writeFile(resolve(output), gzipSync(await readFile(uncompressed), { level: 9, mtime: 0 }));
    return { output: resolve(output), bundleSha256: sha256(await readFile(resolve(output))), manifestSha256: sha256(Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`, 'utf8')), manifest, compatibilityCount: catalog.manifests.length };
  } finally { await rm(staging, { recursive: true, force: true }); }
}

async function main() {
  const [tag, predecessorTag, predecessorCommit, output = 'dist/osgk-release.tar.gz'] = process.argv.slice(2);
  const result = await buildReleaseBundle(process.cwd(), output, { tag, predecessorTag, predecessorCommit });
  process.stdout.write(`${JSON.stringify({ output: result.output, bundleSha256: result.bundleSha256, manifestSha256: result.manifestSha256, compatibilityCount: result.compatibilityCount }, null, 2)}\n`);
}

const invoked = process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (invoked) main().catch((error) => { process.stderr.write(`${error.code ?? error.message}\n`); process.exitCode = 1; });
