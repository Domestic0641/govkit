#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { cp, lstat, mkdir, mkdtemp, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import process from 'node:process';

const SOURCE_IDENTITY = 'Domestic0641/openspec-governance-kit';
const LIMITS = { tarball: 64 * 1024 * 1024, bundle: 60 * 1024 * 1024, json: 64 * 1024, launcher: 2 * 1024 * 1024 };
const PACKAGE_KEYS = ['bin', 'engines', 'files', 'license', 'name', 'type', 'version'];
const EXPECTED_ENTRIES = [
  ['package/package.json', '0644'],
  ['package/bin/osgk.mjs', '0755'],
  ['package/release/manifest.json', '0644'],
  ['package/release/source.bundle', '0644'],
];

function fail(code, details = {}) { const error = new Error(code); error.code = code; Object.assign(error, details); throw error; }
function hash(bytes) { return createHash('sha256').update(bytes).digest('hex'); }
function run(command, args, options = {}) {
  const result = spawnSync(command, args, { encoding: 'utf8', ...options });
  if (result.status !== 0) fail(options.code ?? 'command-failed', { command, status: result.status, stderr: result.stderr?.trim() });
  return result.stdout;
}
function git(root, args, options = {}) {
  const inherited = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith('GIT_')));
  return run('git', ['-C', root, ...args], { ...options, env: { ...inherited, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_ATTR_NOSYSTEM: '1', GIT_ATTRIBUTES_FILE: '/dev/null', GIT_NO_REPLACE_OBJECTS: '1', GIT_TERMINAL_PROMPT: '0' } });
}
function parseIdentity(value) {
  const match = value.match(/^https:\/\/github\.com\/([^/?#]+)\/([^/?#]+?)(?:\.git)?$/u);
  if (!match || `${match[1]}/${match[2]}` !== SOURCE_IDENTITY) fail('untrusted-source');
}
function assertNoSubmodules(root, commits) {
  for (const commit of commits) {
    const entries = git(root, ['ls-tree', '-r', '-z', '--full-tree', commit]).split('\0').filter(Boolean);
    for (const entry of entries) {
      const separator = entry.indexOf('\t'); const metadata = entry.slice(0, separator).split(' '); const path = entry.slice(separator + 1);
      if (separator < 0 || metadata.length !== 3 || metadata[0] === '160000' || path === '.gitmodules' || path.endsWith('/.gitmodules')) fail('source-submodule-rejected', { commit });
    }
  }
}
async function exactPackageJson(path) {
  const bytes = await readFile(path); if (bytes.length > LIMITS.json) fail('package-json-oversize');
  const value = JSON.parse(bytes); const keys = Object.keys(value).sort();
  if (JSON.stringify(keys) !== JSON.stringify(PACKAGE_KEYS)) fail('package-json-keys');
  if (value.name !== '@domestic0641/osgk' || value.bin?.osgk !== 'bin/osgk.mjs' || value.type !== 'module' || !Array.isArray(value.files)) fail('package-json-contract');
  return value;
}
function assertSafeEntryNames(names) {
  const exact = new Set(); const folded = new Set();
  for (const name of names) {
    if (!name || name.startsWith('/') || name.includes('\\') || name.normalize('NFC') !== name || name.split('/').some((part) => !part || part === '.' || part === '..')) fail('unsafe-tar-entry');
    const fold = name.toLocaleLowerCase('en-US'); if (exact.has(name) || folded.has(fold)) fail('duplicate-tar-entry'); exact.add(name); folded.add(fold);
  }
}
export async function verifyPackedTarball(tarball) {
  const info = await lstat(tarball); if (!info.isFile() || info.isSymbolicLink() || info.size > LIMITS.tarball) fail('tarball-invalid');
  const names = run('tar', ['-tzf', tarball], { code: 'tarball-list-failed' }).split(/\r?\n/u).filter(Boolean); assertSafeEntryNames(names);
  if (JSON.stringify(names.sort()) !== JSON.stringify(EXPECTED_ENTRIES.map(([name]) => name).sort())) fail('tarball-inventory');
  const verbose = run('tar', ['--numeric-owner', '-tvzf', tarball], { code: 'tarball-list-failed' }).split(/\r?\n/u).filter(Boolean);
  if (verbose.length !== EXPECTED_ENTRIES.length || verbose.some((line) => !line.startsWith('-'))) fail('tarball-entry-type');
  for (const [name, mode] of EXPECTED_ENTRIES) {
    const line = verbose.find((item) => item.endsWith(` ${name}`)); if (!line) fail('tarball-entry-missing');
    const symbolic = line.slice(1, 10); const actual = [...symbolic].reduce((sum, ch, index) => sum + (ch !== '-' ? [0o400,0o200,0o100,0o040,0o020,0o010,0o004,0o002,0o001][index] : 0), 0).toString(8).padStart(4, '0');
    if (actual !== mode) fail('tarball-entry-mode', { name, actual });
  }
  return { sha256: hash(await readFile(tarball)), size: info.size };
}

export async function packOsgk({ sourceRoot, outputDirectory }) {
  sourceRoot = await realpath(resolve(sourceRoot)); outputDirectory = resolve(outputDirectory);
  const outputRelation = relative(sourceRoot, outputDirectory); if (outputRelation === '' || (!outputRelation.startsWith(`..${sep}`) && outputRelation !== '..' && !isAbsolute(outputRelation))) fail('output-inside-source');
  if (git(sourceRoot, ['status', '--porcelain=v1', '--untracked-files=all']).trim()) fail('source-not-clean');
  const remotes = git(sourceRoot, ['remote']).trim().split(/\r?\n/u).filter(Boolean); if (remotes.length !== 1) fail('untrusted-source');
  parseIdentity(git(sourceRoot, ['remote', 'get-url', '--all', remotes[0]]).trim());
  const sourceCommit = git(sourceRoot, ['rev-parse', 'HEAD']).trim(); const sourceTree = git(sourceRoot, ['rev-parse', 'HEAD^{tree}']).trim();
  const packageTemplate = await exactPackageJson(join(sourceRoot, '.openspec-kit/package/package.json'));
  const launcher = join(sourceRoot, '.openspec-kit/bin/osgk.mjs'); const launcherInfo = await lstat(launcher);
  if (!launcherInfo.isFile() || launcherInfo.isSymbolicLink() || launcherInfo.size > LIMITS.launcher) fail('launcher-invalid');
  const evidenceBytes = await readFile(join(sourceRoot, '.openspec-kit/config/toolkit-release-evidence.json')); if (evidenceBytes.length > LIMITS.json) fail('release-evidence-oversize');
  const evidence = JSON.parse(evidenceBytes); if (evidence.schema !== 'toolkit-release-evidence/v1' || !Array.isArray(evidence.v1)) fail('release-evidence-invalid');
  const predecessors = [...new Set(evidence.v1.map((item) => item.sourceCommit))].sort();
  for (const commit of predecessors) if (!/^[0-9a-f]{40}$/u.test(commit) || git(sourceRoot, ['cat-file', '-t', commit]).trim() !== 'commit') fail('predecessor-object-missing');
  assertNoSubmodules(sourceRoot, [sourceCommit, ...predecessors]);
  const root = await mkdtemp(join(tmpdir(), 'osgk-pack-'));
  try {
    const bare = join(root, 'bundle.git'); const stage = join(root, 'stage'); await mkdir(stage, { recursive: true }); git(root, ['init', '--bare', bare]);
    const refspecs = [`+${sourceCommit}:refs/osgk/source`, ...predecessors.map((commit) => `+${commit}:refs/osgk/predecessors/${commit}`)];
    git(bare, ['fetch', '--no-tags', sourceRoot, ...refspecs]);
    const refs = [{ name: 'refs/osgk/source', tip: sourceCommit }, ...predecessors.map((commit) => ({ name: `refs/osgk/predecessors/${commit}`, tip: commit }))];
    const bundle = join(stage, 'release/source.bundle'); await mkdir(dirname(bundle), { recursive: true });
    git(bare, ['bundle', 'create', bundle, ...refs.map(({ name }) => name)]); const bundleInfo = await lstat(bundle); if (bundleInfo.size > LIMITS.bundle) fail('bundle-oversize');
    const heads = run('git', ['bundle', 'list-heads', bundle]).trim().split(/\r?\n/u).filter(Boolean).map((line) => { const [tip, name] = line.split(' '); return { name, tip }; }).sort((a,b)=>a.name.localeCompare(b.name));
    if (JSON.stringify(heads) !== JSON.stringify([...refs].sort((a,b)=>a.name.localeCompare(b.name)))) fail('bundle-ref-mismatch');
    run('git', ['bundle', 'verify', bundle], { cwd: bare, code: 'bundle-verification-failed' });
    const verify = join(root, 'verify.git'); run('git', ['clone', '--mirror', bundle, verify], { code: 'bundle-clone-failed' });
    const actualRefs = git(verify, ['for-each-ref', '--format=%(refname) %(objectname)']).trim().split(/\r?\n/u).filter(Boolean).map((line)=>{const [name,tip]=line.split(' ');return {name,tip};}).sort((a,b)=>a.name.localeCompare(b.name));
    if (JSON.stringify(actualRefs) !== JSON.stringify([...refs].sort((a,b)=>a.name.localeCompare(b.name)))) fail('bundle-ref-mismatch');
    const fsck = git(verify, ['fsck', '--strict', '--no-reflogs', '--unreachable'], { code: 'bundle-object-invalid' }).trim(); if (fsck) fail('bundle-unreachable-object');
    const manifest = { schema: 'osgk-release/v1', sourceIdentity: SOURCE_IDENTITY, sourceCommit, sourceTree, bundleSha256: hash(await readFile(bundle)), packageVersion: packageTemplate.version, compatibilityRevision: JSON.parse(await readFile(join(sourceRoot, '.openspec-kit/config/openspec-compatibility.json'))).contractRevision, refs, limits: LIMITS };
    const manifestBytes = Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`); if (manifestBytes.length > LIMITS.json) fail('manifest-oversize'); await writeFile(join(stage, 'release/manifest.json'), manifestBytes, { mode: 0o644 });
    await cp(join(sourceRoot, '.openspec-kit/package/package.json'), join(stage, 'package.json')); await mkdir(join(stage, 'bin')); await cp(launcher, join(stage, 'bin/osgk.mjs')); await writeFile(join(stage, 'bin/osgk.mjs'), await readFile(launcher), { mode: 0o755 });
    const packed = JSON.parse(run('npm', ['pack', '--ignore-scripts', '--json'], { cwd: stage, code: 'npm-pack-failed', env: { ...process.env, npm_config_ignore_scripts: 'true' } }));
    if (!Array.isArray(packed) || packed.length !== 1) fail('npm-pack-result'); const generated = join(stage, packed[0].filename);
    await mkdir(outputDirectory, { recursive: true }); const destination = join(outputDirectory, basename(generated)); await cp(generated, destination, { force: false, errorOnExist: true }); await rm(generated);
    const tarball = await verifyPackedTarball(destination); return { schema: 'osgk-pack-result/v1', tarball: destination, ...tarball, manifest };
  } finally { await rm(root, { recursive: true, force: true }); }
}

async function main() {
  const [source = '.', output = '.'] = process.argv.slice(2); const result = await packOsgk({ sourceRoot: source, outputDirectory: output }); process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
}
if (process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url))) main().catch((error) => { process.stderr.write(`${JSON.stringify({ ok: false, code: error.code ?? 'pack-failed' })}\n`); process.exitCode = 1; });
