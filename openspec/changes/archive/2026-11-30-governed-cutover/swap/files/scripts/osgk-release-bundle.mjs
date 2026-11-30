#!/usr/bin/env node
// The release bundler for the v2 kit. The payload is the paths that `.openspec-kit/install-manifest.txt` lists, read relative to the kit
// folder; the installer reads the same list, and the kit's check-framework.mjs compares `payloadPaths(root)` with it. The bundle is a
// deterministic ustar archive (fixed owner, group and timestamps) of those committed files under `.openspec-kit/`, plus
// `release-manifest.json` with the SHA-256 and mode of each file. Release publication is `scripts/release.mjs`.
// Usage: node scripts/osgk-release-bundle.mjs <tag> <predecessor tag> <predecessor commit> [output]
import { readFileSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { dirname, join, posix, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

export const KIT_DIR = '.openspec-kit';
export const MANIFEST_SCHEMA = 'osgk-kit-bundle/v1';
const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');

function coded(code, details = {}) { const error = new Error(code); error.code = code; Object.assign(error, details); return error; }
function run(root, args, allowFailure = false) {
  const result = spawnSync('git', ['-C', root, ...args], { encoding: null, maxBuffer: 1 << 28, env: { PATH: process.env.PATH, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: process.platform === 'win32' ? 'NUL' : '/dev/null', GIT_NO_REPLACE_OBJECTS: '1' } });
  if (!allowFailure && result.status !== 0) throw coded('git-failed', { operation: args[0], status: result.status });
  return result;
}
const text = (root, args) => run(root, args).stdout.toString('utf8').trim();

// The manifest lines, exactly as written (a trailing slash names a folder): the one list of what the kit distributes.
export function payloadPaths(root) {
  return readFileSync(join(root, KIT_DIR, 'install-manifest.txt'), 'utf8').split('\n').map((line) => line.trim()).filter((line) => line && !line.startsWith('#'));
}

// The committed files the manifest names at a commit, as repository paths under the kit folder, sorted.
export function payloadFiles(root, commit) {
  const lines = text(root, ['show', `${commit}:${KIT_DIR}/install-manifest.txt`]).split('\n').map((line) => line.trim()).filter((line) => line && !line.startsWith('#'));
  const entries = run(root, ['ls-tree', '-r', '-z', commit, '--', KIT_DIR]).stdout.toString('utf8').split('\0').filter(Boolean).map((line) => {
    const match = line.match(/^(\d+) blob ([0-9a-f]{40})\t(.+)$/u);
    if (!match) throw coded('unsupported-source-entry', { commit, line });
    return { mode: match[1], object: match[2], path: match[3] };
  });
  const chosen = new Map();
  for (const line of lines) {
    const prefix = `${KIT_DIR}/${line}`;
    const hits = entries.filter(({ path }) => line.endsWith('/') ? path.startsWith(prefix) : path === prefix);
    if (!hits.length) throw coded('payload-entry-missing', { path: line });
    for (const hit of hits) chosen.set(hit.path, hit);
  }
  for (const { path, mode } of chosen.values()) if (!['100644', '100755'].includes(mode)) throw coded('unsupported-source-entry', { commit, path, mode });
  return [...chosen.values()].sort((a, b) => a.path.localeCompare(b.path, 'en'));
}

function validatePredecessorIdentity(root, predecessorTag, predecessorCommit) {
  if (predecessorTag === undefined || predecessorCommit === undefined) throw coded('release-predecessor-required');
  if (!/^v\d+\.\d+\.\d+$/u.test(predecessorTag) || !/^[0-9a-f]{40}$/u.test(predecessorCommit)) throw coded('release-predecessor-invalid');
  const commit = run(root, ['cat-file', '-e', `${predecessorCommit}^{commit}`], true);
  const tag = run(root, ['rev-parse', '--verify', `${predecessorTag}^{commit}`], true);
  if (commit.status !== 0 || tag.status !== 0) throw coded('release-predecessor-unresolved', { predecessorTag, predecessorCommit });
  const localCommit = tag.stdout.toString('utf8').trim();
  if (localCommit !== predecessorCommit) throw coded('release-predecessor-mismatch', { predecessorTag, predecessorCommit, localCommit });
}

async function archivePaths(root, directory = '') {
  const paths = [];
  for (const entry of (await readdir(resolve(root, directory), { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name, 'en'))) {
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
  validatePredecessorIdentity(root, predecessorTag, predecessorCommit);
  const commit = sourceCommit ?? text(root, ['rev-parse', 'HEAD']);
  if (run(root, ['status', '--porcelain=v1', '--', KIT_DIR]).stdout.toString('utf8').trim()) throw coded('release-source-dirty');
  const files = payloadFiles(root, commit);
  const blobs = new Map();
  for (const { object } of files) blobs.set(object, run(root, ['cat-file', 'blob', object]).stdout);
  const manifest = {
    schema: MANIFEST_SCHEMA,
    release: { tag, sourceCommit: commit },
    predecessor: { tag: predecessorTag, commit: predecessorCommit },
    kit: KIT_DIR,
    payload: text(root, ['show', `${commit}:${KIT_DIR}/install-manifest.txt`]).split('\n').map((line) => line.trim()).filter((line) => line && !line.startsWith('#')),
    files: files.map(({ path, object, mode }) => ({ path, sha256: sha256(blobs.get(object)), executable: mode === '100755' })),
  };
  const staging = await mkdtemp(join(tmpdir(), 'osgk-release-staging-'));
  try {
    for (const { path, object } of files) {
      await mkdir(dirname(resolve(staging, path)), { recursive: true });
      await writeFile(resolve(staging, path), blobs.get(object), { flag: 'wx' });
    }
    const manifestText = `${JSON.stringify(manifest, null, 2)}\n`;
    await writeFile(resolve(staging, 'release-manifest.json'), manifestText);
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
    // compatibilityCount stays in the result for scripts/release.mjs's output check; this bundle has no compatibility catalog.
    return { output: resolve(output), bundleSha256: sha256(await readFile(resolve(output))), manifestSha256: sha256(Buffer.from(manifestText, 'utf8')), manifest, compatibilityCount: 0 };
  } finally { await rm(staging, { recursive: true, force: true }); }
}

async function main() {
  const [tag, predecessorTag, predecessorCommit, output = 'dist/osgk-release.tar.gz'] = process.argv.slice(2);
  const result = await buildReleaseBundle(process.cwd(), output, { tag, predecessorTag, predecessorCommit });
  process.stdout.write(`${JSON.stringify({ output: result.output, bundleSha256: result.bundleSha256, manifestSha256: result.manifestSha256, compatibilityCount: result.compatibilityCount }, null, 2)}\n`);
}

const invoked = process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (invoked) main().catch((error) => { process.stderr.write(`${error.code ?? error.message}\n`); process.exitCode = 1; });
