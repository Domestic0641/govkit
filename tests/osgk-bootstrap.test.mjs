import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { chmod, cp, lstat, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { packOsgk, verifyPackedTarball } from '../.openspec-kit/bin/pack-osgk.mjs';
import { acquireSource, escapeTerminal, makeDisclosure, runBootstrap, safeOwnedCleanup, verifyPackageRoot, verifyRelease } from '../.openspec-kit/bin/osgk.mjs';

let root; let source; let packageRoot; let tarball; let firstSourceCommit;
function run(cwd, command, ...args) { return execFileSync(command, args, { cwd, encoding: 'utf8', env: { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null' } }).trim(); }
function commit(rootPath, message) { run(rootPath, 'git', 'add', '-A'); run(rootPath, 'git', '-c', 'user.name=Bootstrap Test', '-c', 'user.email=bootstrap@example.invalid', 'commit', '--allow-empty', '-q', '-m', message); return run(rootPath, 'git', 'rev-parse', 'HEAD'); }
async function initTarget(path, content = 'product\n') { await mkdir(path); run(path, 'git', 'init', '-q', '--initial-branch=main'); await writeFile(join(path, 'README.md'), content); commit(path, 'baseline'); }
async function extract(archive, name) { const destination = join(root, name); await mkdir(destination); run(destination, 'tar', '-xzf', archive); return join(destination, 'package'); }
function approving(targetChoice) { let count = 0; return { get count(){return count;}, isTTY: true, async chooseTarget(){ if (!targetChoice) throw new Error('unexpected target prompt'); return targetChoice; }, async approve(){ count += 1; return 'approve'; } }; }

before(async () => {
  root = await mkdtemp(join(tmpdir(), 'osgk-bootstrap-test-')); source = join(root, 'source');
  run(root, 'git', 'clone', '-q', '--no-hardlinks', process.cwd(), source); run(source, 'git', 'remote', 'set-url', 'origin', 'https://github.com/Domestic0641/openspec-governance-kit.git');
  await mkdir(join(source, '.openspec-kit/package'), { recursive: true });
  for (const name of ['osgk.mjs', 'pack-osgk.mjs', 'toolkit-sync.mjs']) await cp(join(process.cwd(), '.openspec-kit/bin', name), join(source, '.openspec-kit/bin', name));
  await cp(join(process.cwd(), '.openspec-kit/package/package.json'), join(source, '.openspec-kit/package/package.json')); await chmod(join(source, '.openspec-kit/bin/osgk.mjs'), 0o755); await chmod(join(source, '.openspec-kit/bin/pack-osgk.mjs'), 0o755);
  firstSourceCommit = commit(source, 'bootstrap fixture release'); const packed = await packOsgk({ sourceRoot: source, outputDirectory: join(root, 'output-one') }); tarball = packed.tarball; packageRoot = await extract(tarball, 'package-one');
});
after(async () => { await rm(root, { recursive: true, force: true }); });

test('packer emits the exact bounded four-file package and immutable bundle', async () => {
  const verified = await verifyPackedTarball(tarball); assert.match(verified.sha256, /^[0-9a-f]{64}$/u); assert.ok(verified.size < 64 * 1024 * 1024);
  const pkg = await verifyPackageRoot(packageRoot); assert.equal(pkg.metadata.name, '@domestic0641/osgk'); const release = await verifyRelease(packageRoot); assert.equal(release.manifest.sourceCommit, firstSourceCommit);
  assert.deepEqual(release.expectedRefs.map(({ name }) => name), ['refs/osgk/predecessors/a893484a8bb4a88b427b722dde9ab64fd0b5aa12', 'refs/osgk/source'].sort());
});

test('package metadata, type, size, and bundle-ref violations fail closed', async () => {
  const npmModeRoot = await extract(tarball, 'npm-mode');
  for (const [name, mode] of [['package.json', 0o664], ['bin/osgk.mjs', 0o775], ['release/manifest.json', 0o664], ['release/source.bundle', 0o664]]) await chmod(join(npmModeRoot, name), mode);
  await verifyPackageRoot(npmModeRoot);
  await chmod(join(npmModeRoot, 'release/source.bundle'), 0o666); await assert.rejects(() => verifyPackageRoot(npmModeRoot), /package-component-invalid/);
  await chmod(join(npmModeRoot, 'release/source.bundle'), 0o664); await chmod(join(npmModeRoot, 'bin/osgk.mjs'), 0o664); await assert.rejects(() => verifyPackageRoot(npmModeRoot), /package-component-invalid/);
  const metadataRoot = await extract(tarball, 'bad-metadata'); const metadata = JSON.parse(await readFile(join(metadataRoot, 'package.json'))); metadata.scripts = { preinstall: 'exit 99' }; await writeFile(join(metadataRoot, 'package.json'), `${JSON.stringify(metadata)}\n`); await assert.rejects(() => verifyPackageRoot(metadataRoot), /package-metadata-invalid/);
  const sizeRoot = await extract(tarball, 'bad-size'); execFileSync('truncate', ['-s', String(2 * 1024 * 1024 + 1), join(sizeRoot, 'bin/osgk.mjs')]); await assert.rejects(() => verifyPackageRoot(sizeRoot), /package-component-invalid/);
  const linkStage = join(root, 'link-stage'); await mkdir(join(linkStage, 'package/bin'), { recursive: true }); await mkdir(join(linkStage, 'package/release')); await writeFile(join(linkStage, 'package/package.json'), '{}'); await writeFile(join(linkStage, 'package/bin/osgk.mjs'), 'x'); await writeFile(join(linkStage, 'package/release/source.bundle'), 'x'); await symlink('source.bundle', join(linkStage, 'package/release/manifest.json')); const linkTar = join(root, 'link.tgz'); run(linkStage, 'tar', '-czf', linkTar, 'package'); await assert.rejects(() => verifyPackedTarball(linkTar), /unsafe-tar-entry|tarball-inventory|tarball-entry-type/);
  const badBundle = await extract(tarball, 'bad-bundle'); run(source, 'git', 'bundle', 'create', join(badBundle, 'release/source.bundle'), 'HEAD'); const manifest = JSON.parse(await readFile(join(badBundle, 'release/manifest.json'))); manifest.bundleSha256 = execFileSync('sha256sum', [join(badBundle, 'release/source.bundle')], { encoding: 'utf8' }).split(' ')[0]; await writeFile(join(badBundle, 'release/manifest.json'), `${JSON.stringify(manifest)}\n`); await assert.rejects(() => verifyRelease(badBundle), /bundle-ref-mismatch/);
  const collisionStage = join(root, 'collision-stage'); await mkdir(join(collisionStage, 'package'), { recursive: true }); await writeFile(join(collisionStage, 'package/A'), 'A'); await writeFile(join(collisionStage, 'package/a'), 'a'); const collisionTar = join(root, 'collision.tgz'); run(collisionStage, 'tar', '-czf', collisionTar, 'package/A', 'package/a'); await assert.rejects(() => verifyPackedTarball(collisionTar), /duplicate-tar-entry/);
  const duplicateTar = join(root, 'duplicate.tgz'); run(collisionStage, 'tar', '-czf', duplicateTar, 'package/A', 'package/A'); await assert.rejects(() => verifyPackedTarball(duplicateTar), /duplicate-tar-entry/);
  const unreachableRoot = await extract(tarball, 'unreachable-bundle'); const unreachableManifest = JSON.parse(await readFile(join(unreachableRoot, 'release/manifest.json'))); const blob = spawnSync('git', ['-C', source, 'hash-object', '-w', '--stdin'], { input: 'unreachable\n', encoding: 'utf8' }).stdout.trim(); const pack = spawnSync('git', ['-C', source, 'pack-objects', '--stdout', '--revs'], { input: `${unreachableManifest.refs.map(({ tip }) => tip).join('\n')}\n${blob}\n`, maxBuffer: 16 * 1024 * 1024 }); assert.equal(pack.status, 0); const header = Buffer.from(`# v2 git bundle\n${unreachableManifest.refs.map(({ tip, name }) => `${tip} ${name}`).join('\n')}\n\n`); const unreachablePath = join(unreachableRoot, 'release/source.bundle'); await writeFile(unreachablePath, Buffer.concat([header, pack.stdout])); unreachableManifest.bundleSha256 = execFileSync('sha256sum', [unreachablePath], { encoding: 'utf8' }).split(' ')[0]; await writeFile(join(unreachableRoot, 'release/manifest.json'), `${JSON.stringify(unreachableManifest)}\n`); await assert.rejects(() => acquireSource(unreachableRoot, join(root, 'outside-target')), /bundle-unreachable-object/);
});

test('terminal disclosures visibly escape control, ANSI, newline, tab, and bidi text', () => {
  const hostile = `safe\u001b[31m\n\t\u202Eend`; const escaped = escapeTerminal(hostile); assert.equal(escaped.includes('\u001b'), false); assert.match(escaped, /\\u001b/u); assert.match(escaped, /\\n/u); assert.match(escaped, /\\t/u); assert.match(escaped, /\\u202e/u);
  const disclosure = makeDisclosure('apply-toolkit', { target: hostile, remote: 'https://token@example.invalid' }); assert.equal(disclosure.facts.remote, undefined); assert.match(disclosure.planId, /^[0-9a-f]{64}$/u);
});

test('cleanup removes only unchanged owned trees and retains link uncertainty', async () => {
  const safe = await mkdtemp(join(root, 'owned-safe-')); const safeIdentity = await lstat(safe); await mkdir(join(safe, 'nested')); await writeFile(join(safe, 'nested/file'), 'x'); assert.deepEqual(await safeOwnedCleanup(safe, safeIdentity), { removed: true });
  const unsafe = await mkdtemp(join(root, 'owned-unsafe-')); const unsafeIdentity = await lstat(unsafe); await symlink(root, join(unsafe, 'link')); const retained = await safeOwnedCleanup(unsafe, unsafeIdentity); assert.equal(retained.removed, false); await rm(unsafe, { recursive: true, force: true });
});

test('source acquisition contains hostile ambient Git variables from the first Git command', async () => {
  const previous = process.env.GIT_DIR; process.env.GIT_DIR = join(root, 'hostile-git-dir');
  try { const lease = await acquireSource(packageRoot, join(root, 'outside-target')); assert.equal((await readFile(join(lease.source, '.git/HEAD'), 'utf8')).trim(), lease.manifest.sourceCommit); assert.deepEqual(await safeOwnedCleanup(lease.root, lease.identity), { removed: true }); }
  finally { if (previous === undefined) delete process.env.GIT_DIR; else process.env.GIT_DIR = previous; }
});

test('one utility covers successful routes, already-current, unsupported, and both cancellation gates', async () => {
  const lines = []; const capture = (line) => lines.push(line); const existing = join(root, 'existing'); await initTarget(existing); const installApproval = approving(existing); const installed = await runBootstrap({ packageRoot, interaction: installApproval, output: capture }); assert.equal(installed.status, 'success'); assert.equal(installed.route, 'install'); assert.equal(installApproval.count, 1); assert.equal(run(existing, 'git', 'status', '--porcelain=v1'), ''); assert.equal(run(existing, 'git', 'remote'), '');
  const createdPath = join(root, 'created'); const createApproval = approving(); const created = await runBootstrap({ target: createdPath, packageRoot, interaction: createApproval, output: (line) => lines.push(line) }); assert.equal(created.status, 'success'); assert.equal(created.route, 'create-and-install'); assert.equal(createApproval.count, 2); assert.equal(run(createdPath, 'git', 'log', '--format=%s', '-2').split('\n').length, 2); assert.equal(run(createdPath, 'git', 'remote'), '');
  await writeFile(join(source, '.openspec-kit/docs/toolkit-upgrade.md'), `${await readFile(join(source, '.openspec-kit/docs/toolkit-upgrade.md'), 'utf8')}\nfixture update\n`); const later = commit(source, 'later fixture release'); const packed = await packOsgk({ sourceRoot: source, outputDirectory: join(root, 'output-two') }); const laterPackage = await extract(packed.tarball, 'package-two'); const upgradeApproval = approving(); const upgraded = await runBootstrap({ target: existing, packageRoot: laterPackage, interaction: upgradeApproval, output: (line) => lines.push(line) }); assert.equal(upgraded.status, 'success'); assert.equal(upgraded.route, 'upgrade'); assert.equal(upgraded.source.commit, later); assert.equal(upgradeApproval.count, 1);
  const beforeCurrent = run(existing, 'git', 'rev-parse', 'HEAD'); const currentLines = []; const currentApproval = approving(existing); const current = await runBootstrap({ target: existing, packageRoot: laterPackage, interaction: currentApproval, output: (line) => currentLines.push(line) }); assert.deepEqual({ status: current.status, route: current.route }, { status: 'already-current', route: 'already-current' }); assert.equal(currentApproval.count, 0); assert.equal(run(existing, 'git', 'rev-parse', 'HEAD'), beforeCurrent); assert.equal(run(existing, 'git', 'status', '--porcelain=v1'), ''); assert.ok(currentLines.includes('Recommended pathway: already-current')); assert.ok(!currentLines.some((line) => line.includes('Apply Governance Kit')));
  const unsupported = join(root, 'unsupported'); await initTarget(unsupported); await mkdir(join(unsupported, '.openspec-kit')); await writeFile(join(unsupported, '.openspec-kit/install-state.json'), '{"schema":"future/v9"}\n'); commit(unsupported, 'unsupported state'); const refusal = await runBootstrap({ target: unsupported, packageRoot: laterPackage, interaction: approving(), output: (line) => lines.push(line) }); assert.deepEqual({ status: refusal.status, route: refusal.route }, { status: 'unsupported', route: 'unsupported' }); assert.equal(run(unsupported, 'git', 'status', '--porcelain=v1'), '');
  const noTty = join(root, 'no-tty'); await initTarget(noTty); let prompted = false; const cancelled = await runBootstrap({ target: noTty, packageRoot: laterPackage, interaction: { isTTY: false, async chooseTarget(){ return noTty; }, async approve(){ prompted = true; return 'approve'; } }, output: (line) => lines.push(line) }); assert.equal(cancelled.status, 'cancelled'); assert.equal(prompted, false); assert.equal(run(noTty, 'git', 'log', '--oneline').split('\n').length, 1);
  const declinedCreationPath = join(root, 'declined-creation'); let creationPrompts = 0; const declinedCreation = await runBootstrap({ target: declinedCreationPath, packageRoot: laterPackage, interaction: { isTTY: true, async chooseTarget(){ return declinedCreationPath; }, async approve(){ creationPrompts += 1; return 'decline'; } }, output: (line) => lines.push(line) }); assert.deepEqual({ status: declinedCreation.status, route: declinedCreation.route }, { status: 'cancelled', route: 'create-and-install' }); assert.equal(creationPrompts, 1); assert.equal(spawnSync('test', ['-e', declinedCreationPath]).status, 1);
  assert.ok(lines.filter((line) => line === 'Temporary source clone removed. npm cache, if used, is managed separately by npm.').length >= 6);
});

test('post-approval plan drift fails without toolkit writes and still cleans temporary source', async () => {
  const target = join(root, 'post-approval-drift'); await initTarget(target); const baseline = run(target, 'git', 'rev-parse', 'HEAD'); const lines = [];
  const interaction = { isTTY: true, async chooseTarget(){ return target; }, async approve(){ await writeFile(join(target, 'DRIFT.md'), 'concurrent drift\n'); return 'approve'; } };
  await assert.rejects(() => runBootstrap({ target, packageRoot, interaction, output: (line) => lines.push(line) }), /repository-not-clean/);
  assert.equal(run(target, 'git', 'rev-parse', 'HEAD'), baseline); assert.equal(run(target, 'git', 'status', '--porcelain=v1'), '?? DRIFT.md'); assert.equal(spawnSync('test', ['-e', join(target, '.openspec-kit/install-state.json')]).status, 1); assert.ok(lines.includes('Temporary source clone removed. npm cache, if used, is managed separately by npm.'));
});

test('npm extraction modes and script suppression are accepted without bypassing approval', async () => {
  const env = { ...process.env }; delete env.NODE_TEST_CONTEXT; const result = spawnSync('npm', ['exec', '--ignore-scripts', '--yes', `--package=${tarball}`, '--', 'osgk', '--yes'], { encoding: 'utf8', cwd: root, env }); assert.notEqual(result.status, 0); assert.match(result.stderr, /blanket-approval-rejected/u); assert.equal(spawnSync('test', ['-e', join(root, 'npm-script-ran')]).status, 1);
  const target = join(root, 'npm-extracted-target'); await initTarget(target); const extracted = spawnSync('npm', ['exec', '--ignore-scripts', '--yes', `--package=${tarball}`, '--', 'osgk', target], { encoding: 'utf8', cwd: root, env }); assert.equal(extracted.status, 2); assert.doesNotMatch(extracted.stderr, /package-component-invalid|runtime-preflight-failed/u); assert.match(extracted.stdout, /"status": "cancelled"/u); assert.equal(run(target, 'git', 'status', '--porcelain=v1'), '');
});
