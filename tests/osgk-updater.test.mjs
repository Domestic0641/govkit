import './support/git-isolation.mjs';
import { parseReadableYaml } from '../.openspec-kit/lib/agent-action-runtime/yaml.mjs';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, existsSync } from 'node:fs';
import { chmod, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import {
  BEGIN_MARKER, END_MARKER, MANIFEST_SCHEMA, REPOSITORY, STATE_SCHEMA,
  acquireCandidate, acquireRelease, applyInstallation, applyTransformation, attachPiCompatibility, canonicalize, normalizeRepoPath,
  piCompatibilityRoot, planTransformation, prepareInstall, prepareUpgrade, publishPrepared, recognizeCurrentState, recognizeInstallation, runTarAttempt,
  runUpdaterCommand, runUpgradeCli, requireGitHubCliVersion, seedsHostProfile, sha256, splitManagedBlock, updaterFailureResult,
  validateArchiveListing, validateInstalledState, validateReleaseManifest, validateUpgradeSpecs,
} from '../.openspec-kit/bin/osgk-updater.mjs';

const digest = (value) => sha256(Buffer.from(value));
const block = `${BEGIN_MARKER}\nmanaged\n${END_MARKER}`;

function manifest(files = [{ path: '.openspec-kit/a.txt', source: '.openspec-kit/a.txt', type: 'regular-file', sha256: digest('new'), executable: false }]) {
  return {
    schema: MANIFEST_SCHEMA, repository: REPOSITORY,
    release: { tag: 'v2.0.0', sourceCommit: 'a'.repeat(40) },
    compatibilityContract: { stateProtocol: 3, integrationRevision: 'r2', node: '>=20', git: '>=2.27', gh: '>=2.99.0', openSpec: '1.8.0' },
    managedFiles: files,
    agentsBlock: { revision: 'markers/v1', source: '.openspec-kit/templates/agents-block.md', sha256: digest(block) },
    compatibility: [],
  };
}

function state(files = [{ path: '.openspec-kit/a.txt', type: 'regular-file', sha256: digest('old'), executable: false }]) {
  return {
    schema: STATE_SCHEMA, result: 'success',
    release: { repository: REPOSITORY, tag: 'v1.0.0', bundleSha256: 'b'.repeat(64), manifestSha256: 'c'.repeat(64) },
    compatibility: { stateProtocol: 3, integrationRevision: 'r1' }, managedFiles: files,
    agentsBlock: { revision: 'markers/v1', sha256: digest(block) },
  };
}

test('updater attaches one read-only Pi compatibility result to every safe outcome', async () => {
  const calls = [];
  const inspect = async ({ cwd }) => {
    calls.push(cwd);
    return { status: 'action-required', reason: 'legacy-selection-requires-disposition', loading: 'unobserved', instruction: null };
  };
  const value = await attachPiCompatibility({ status: 'already-current', checkpoint: 'unchanged' }, { targetRoot: '/project', inspect });
  assert.deepEqual(calls, ['/project']);
  assert.equal(value.checkpoint, 'unchanged');
  assert.equal(value.piCompatibility.loading, 'unobserved');
  assert.match(value.piCompatibilityMessage, /bounded disposition/u);
  const failed=await attachPiCompatibility({status:'prepared',commit:'preserved'},{targetRoot:'/project',inspect:async()=>{throw Error('diagnostic failure');}});
  assert.equal(failed.piCompatibility.schema,'osgk-pi-compatibility-preflight/v3');assert.equal(failed.piCompatibility.status,'indeterminate');assert.equal(failed.piCompatibility.loading,'unobserved');assert.equal(failed.status,'prepared');assert.equal(failed.commit,'preserved');assert.equal(failed.piCompatibility.reason,'optional-pi-diagnostic-failed');
});

test('prepared outcomes inspect incoming state while already-current inspects the target', () => {
  assert.equal(piCompatibilityRoot({ status: 'prepared', worktree: '/incoming' }, '/target'), '/incoming');
  assert.equal(piCompatibilityRoot({ status: 'already-current', worktree: '/stale' }, '/target'), '/target');
});

async function put(root, path, value, executable = false) {
  await mkdir(dirname(join(root, path)), { recursive: true });
  await writeFile(join(root, path), value);
  if (executable) await chmod(join(root, path), 0o755);
}

function createArchive(archive, source) {
  const primary = spawnSync('tar', ['-czf', archive, '-C', source, '.'], { encoding: 'utf8' });
  if (primary.status === 0) return;
  if (primary.error) throw primary.error;
  const portable = (value) => value.replaceAll('\\', '/');
  execFileSync('tar', ['--force-local', '-czf', portable(archive), '-C', portable(source), '.']);
}

test('legacy incoming version mismatch stops before a blank target is created', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-legacy-admission-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const bundle = join(root, 'bundle'), target = join(root, 'absent'), tools = join(root, 'tools');
  const path = '.openspec-kit/config/openspec-compatibility.json';
  const bytes = JSON.stringify({ contractRevision: 'openspec-1.8-v1', requiredOpenSpecVersion: '1.8.0' });
  await put(bundle, path, bytes);
  await put(bundle, '.openspec-kit/templates/agents-block.md', block);
  const incoming = manifest([{ path, source: path, type: 'regular-file', sha256: digest(bytes), executable: false }]);
  const manifestBytes = `${JSON.stringify(incoming)}\n`;
  await put(bundle, 'release-manifest.json', manifestBytes);
  const archive = join(root, 'candidate.tar.gz');
  createArchive(archive, bundle);
  await put(tools, process.platform === 'win32' ? 'openspec.cmd' : 'openspec', process.platform === 'win32' ? '@echo off\r\necho 1.7.0\r\n' : '#!/bin/sh\nprintf "1.7.0\\n"\n', true);
  const pathKey = Object.keys(process.env).find(key => key.toUpperCase() === 'PATH') ?? 'PATH';
  const originalPath = process.env[pathKey];
  process.env[pathKey] = `${tools}${process.platform === 'win32' ? ';' : ':'}${originalPath ?? ''}`;
  try {
    await assert.rejects(runUpgradeCli({ targetRoot: target, action: 'install', prepareOnly: true, candidate: { archive, repository: REPOSITORY, tag: incoming.release.tag, sourceCommit: incoming.release.sourceCommit, bundleSha256: sha256(await readFile(archive)), manifestSha256: digest(manifestBytes) } }), error => error.code === 'incoming-legacy-runtime-unavailable' && error.version === '1.7.0' && error.requiredVersion === '1.8.0');
    await assert.rejects(readFile(target), /ENOENT/);
  } finally { if (originalPath === undefined) delete process.env[pathKey]; else process.env[pathKey] = originalPath; }
});

test('canonical schemas reject unsafe, colliding, and installed source paths', () => {
  assert.equal(canonicalize({ b: 1, a: 2 }), '{"a":2,"b":1}');
  for (const path of ['../x', '/x', '.openspec-kit\\x', 'project.txt']) assert.throws(() => normalizeRepoPath(path));
  assert.throws(() => validateReleaseManifest(manifest([
    { path: '.openspec-kit/A', source: 'x', type: 'regular-file', sha256: 'a'.repeat(64) },
    { path: '.openspec-kit/a', source: 'y', type: 'regular-file', sha256: 'b'.repeat(64) },
  ])), /managed-path-collision/);
  const invalid = state(); invalid.managedFiles[0].source = 'canonical';
  assert.throws(() => validateInstalledState(invalid), /installed-source-mapping-forbidden/);
});

test('managed block has exact cardinality and preserves surrounding bytes', () => {
  const value = `prefix\n${block}\nsuffix\n`;
  assert.deepEqual(splitManagedBlock(value), { prefix: 'prefix\n', block, suffix: '\nsuffix\n' });
  assert.throws(() => splitManagedBlock(`x${BEGIN_MARKER}y`), /managed-block-ambiguous/);
  assert.throws(() => splitManagedBlock(`${block}\n${block}`), /managed-block-ambiguous/);
});

test('archive validation rejects traversal and link entries before extraction', () => {
  assert.equal(validateArchiveListing(['./', './.openspec-kit/a'], ['drwxr-xr-x root root 0 ./', '-rw-r--r-- root root 1 ./a']), true);
  assert.throws(() => validateArchiveListing(['../escape'], ['-rw-r--r-- x']), /bundle-entry-unsafe/);
  assert.throws(() => validateArchiveListing(['safe'], ['lrwxrwxrwx safe -> ..\/x']), /bundle-entry-type-unsafe/);
});

test('GitHub CLI minimum is explicit', () => {
  assert.deepEqual(requireGitHubCliVersion('gh version 2.99.0 (test)'), [2, 99, 0]);
  assert.throws(() => requireGitHubCliVersion('gh version 2.98.9 (test)'), /github-cli-unsupported/);
});

test('command launch failures are unavailable while exits and tolerant callers retain their results', () => {
  const missing = `osgk-command-that-does-not-exist-${process.pid}`;
  assert.throws(
    () => runUpdaterCommand(missing, [], { code: 'caller-specific' }),
    (error) => error.code === 'tool-unavailable' && error.errorCode === 'ENOENT' && error.cause?.code === 'ENOENT',
  );
  assert.throws(() => runUpdaterCommand(process.execPath, ['-e', 'process.exit(7)'], { code: 'caller-specific' }), /caller-specific/u);
  const tolerated = runUpdaterCommand(missing, [], { code: 'caller-specific', allowFailure: true });
  assert.equal(tolerated.error?.code, 'ENOENT');
});

test('CLI failure payload identifies unavailable gh and tar without exposing the raw cause', () => {
  for (const operation of ['gh', 'tar']) {
    const cause = Object.assign(new Error('private launch detail'), { code: 'ENOENT' });
    const payload = updaterFailureResult(Object.assign(new Error('tool-unavailable'), {
      code: 'tool-unavailable', operation, errorCode: 'ENOENT', cause,
    }));
    assert.deepEqual(payload, {
      status: 'failed', code: 'tool-unavailable', operation, errorCode: 'ENOENT',
      paths: undefined, drift: undefined, branch: undefined, worktree: undefined,
      remoteCommit: undefined, stderr: undefined,
    });
    assert.equal('cause' in payload, false);
  }
});

test('failed incoming preflight preserves diagnostics and isolated recovery identity', () => {
  const preflight = { ok: false, code: 'doctor_unhealthy', requiredVersion: '1.8.0', remediation: { action: 'Resolve the reported root failure.' } };
  const result = updaterFailureResult({ code: 'incoming-preflight-failed', preflight, branch: 'osgk/fixture', worktree: 'file:///owned/fixture' });
  assert.deepEqual(result.preflight, preflight);
  assert.equal(result.branch, 'osgk/fixture');
  assert.equal(result.worktree, 'file:///owned/fixture');
});

test('tar attempts preserve the current invocation and use GNU-compatible operands only after failure', () => {
  const archive = 'C:\\Temp\\bundle.tar.gz';
  const extracted = 'C:\\Temp\\bundle';
  const firstCalls = [];
  const first = runTarAttempt(['-xzf', archive, '-C', extracted], 'bundle-extraction-failed', (args) => {
    firstCalls.push(args); return { status: 0, stdout: '' };
  });
  assert.equal(first.status, 0);
  assert.deepEqual(firstCalls, [['-xzf', archive, '-C', extracted]]);

  const fallbackCalls = [];
  const fallback = runTarAttempt(['-xzf', archive, '-C', extracted], 'bundle-extraction-failed', (args) => {
    fallbackCalls.push(args); return fallbackCalls.length === 1 ? { status: 2, stderr: 'drive rejected' } : { status: 0, stdout: '' };
  });
  assert.equal(fallback.status, 0);
  assert.deepEqual(fallbackCalls[1], ['--force-local', '-xzf', 'C:/Temp/bundle.tar.gz', '-C', 'C:/Temp/bundle']);

  assert.throws(
    () => runTarAttempt(['-tzf', archive], 'bundle-list-failed', () => ({ status: null, error: Object.assign(new Error('missing'), { code: 'ENOENT' }) })),
    (error) => error.code === 'tool-unavailable' && error.operation === 'tar' && error.errorCode === 'ENOENT',
  );
  assert.throws(
    () => runTarAttempt(['-tzf', archive], 'bundle-list-failed', () => ({ status: 2, stderr: 'invalid archive' })),
    (error) => error.code === 'bundle-list-failed' && error.stderr === 'invalid archive',
  );
});

test('acquisition freezes one immutable release and requires native release and asset verification', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-acquire-')); const staging = join(root, 'staging'); const destination = join(root, 'download');
  t.after(() => rm(root, { recursive: true, force: true }));
  await put(staging, '.openspec-kit/a.txt', 'new'); await put(staging, '.openspec-kit/templates/agents-block.md', block);
  await put(staging, 'release-manifest.json', `${JSON.stringify(manifest(), null, 2)}\n`);
  const archive = join(root, 'source.tar.gz'); createArchive(archive, staging);
  const calls = [];
  const gh = (args) => {
    calls.push(args.slice(0, 3).join(' '));
    if (args[0] === '--version') return { status: 0, stdout: 'gh version 2.99.0 (test)' };
    if (args[1] === 'view') return { status: 0, stdout: JSON.stringify({ tagName: 'v2.0.0', isDraft: false, isPrerelease: false, isImmutable: true }) };
    if (args[1] === 'download') { copyFileSync(archive, join(destination, 'osgk-release.tar.gz')); return { status: 0, stdout: '' }; }
    return { status: 0, stdout: '{}' };
  };
  const acquired = await acquireRelease({ destination, gh });
  assert.equal(acquired.selectedTag, 'v2.0.0');
  assert.deepEqual(calls, ['--version', 'release view --repo', 'release download v2.0.0', 'release verify-asset v2.0.0', 'release verify v2.0.0']);
});

test('reviewed local candidate requires the complete tuple and never falls back', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-candidate-test-')); const staging = join(root, 'staging');
  t.after(() => rm(root, { recursive: true, force: true }));
  await put(staging, '.openspec-kit/a.txt', 'new'); await put(staging, '.openspec-kit/templates/agents-block.md', block);
  const manifestBytes = Buffer.from(`${JSON.stringify(manifest(), null, 2)}\n`); await put(staging, 'release-manifest.json', manifestBytes);
  const archive = join(root, 'candidate.tar.gz'); createArchive(archive, staging);
  const tuple = { archive, repository: REPOSITORY, tag: 'v2.0.0', sourceCommit: 'a'.repeat(40), bundleSha256: sha256(await readFile(archive)), manifestSha256: sha256(manifestBytes) };
  const acquired = await acquireCandidate(tuple); t.after(() => rm(acquired.root, { recursive: true, force: true }));
  assert.equal(acquired.candidate, true); assert.equal(acquired.manifest.release.sourceCommit, tuple.sourceCommit);
  await assert.rejects(acquireCandidate({ ...tuple, bundleSha256: 'f'.repeat(64) }), /candidate-tuple-mismatch/);
  const absent = join(root, 'absent-target');
  await assert.rejects(runUpgradeCli({ targetRoot: absent, action: 'install', prepareOnly: true, candidate: { ...tuple, bundleSha256: 'f'.repeat(64) } }), /candidate-tuple-mismatch/);
  await assert.rejects(readFile(absent), /ENOENT/);
});

test('updater publication delegates exact default and creator release to shared integration', async(t)=>{
  const root=await mkdtemp(join(tmpdir(),'osgk-publish-'));t.after(()=>rm(root,{recursive:true,force:true}));execFileSync('git',['init',root]);execFileSync('git',['-C',root,'-c','user.name=T','-c','user.email=t@e','commit','--allow-empty','-m','base']);
  const commit=execFileSync('git',['-C',root,'rev-parse','HEAD'],{encoding:'utf8'}).trim();let received;
  const result=await publishPrepared({status:'prepared',topology:{remote:'origin'},branch:'osgk/upgrade-test',commit,release:'v2.0.0',base:commit,worktree:root,targetRoot:root,changedPaths:['approved'],approvedPaths:['approved']},{integrateWork:async options=>{received=options;return {status:'integrated',publication:'verified'};}});
  assert.equal(result.status,'integrated');assert.equal(received.expectedDefault,commit);assert.deepEqual(received.paths,['approved']);assert.equal(received.release.candidates[0].endOfUse,true);assert.equal(received.release.candidates[0].sourceKind,'same-operation');assert.equal(received.release.operationId,received.operationId);
});

test('recognition is bounded to current managed bytes and reports exact drift', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-recognize-')); t.after(() => rm(root, { recursive: true, force: true }));
  await put(root, '.openspec-kit/a.txt', 'old'); await put(root, 'AGENTS.md', `project\n${block}\n`); await put(root, 'unrelated.txt', 'dirty');
  assert.equal((await recognizeCurrentState(root, state())).status, 'recognized');
  await writeFile(join(root, '.openspec-kit/a.txt'), 'drift');
  assert.deepEqual((await recognizeCurrentState(root, state())).drift, [{ path: '.openspec-kit/a.txt', reason: 'content' }]);
});

test('filesystem recognition ignores ending-only conversion but reports real drift', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-recognize-endings-')); t.after(() => rm(root, { recursive: true, force: true }));
  const crlf = (text) => text.replaceAll('\n', '\r\n');
  const files = [
    { path: '.openspec-kit/a.txt', type: 'regular-file', sha256: digest('one\ntwo\n'), executable: false },
    { path: 'osgk.cmd', type: 'regular-file', sha256: digest(crlf('@echo off\n')), executable: false },
  ];
  // Git converted the LF-recorded file and AGENTS.md to CR LF, and the CR LF-recorded file to LF.
  await put(root, '.openspec-kit/a.txt', crlf('one\ntwo\n')); await put(root, 'osgk.cmd', '@echo off\n');
  await put(root, 'AGENTS.md', crlf(`project\n${block}\n`));
  assert.equal((await recognizeCurrentState(root, state(files))).status, 'recognized');
  // The same checkout with a content edit beyond line endings is still drift.
  await put(root, '.openspec-kit/a.txt', crlf('one\ntwo changed\n'));
  assert.deepEqual((await recognizeCurrentState(root, state(files))).drift, [{ path: '.openspec-kit/a.txt', reason: 'content' }]);
  await put(root, '.openspec-kit/a.txt', crlf('one\ntwo\n')); await put(root, 'AGENTS.md', crlf(`project\n${BEGIN_MARKER}\nedited\n${END_MARKER}\n`));
  assert.deepEqual((await recognizeCurrentState(root, state(files))).drift, [{ path: 'AGENTS.md', reason: 'managed-block-content' }]);
});

test('committed-base recognition still compares exact bytes for CR LF blobs', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-committed-endings-'));
  const target = join(root, 'target'); const bundle = join(root, 'bundle');
  t.after(() => rm(root, { recursive: true, force: true }));
  const git = (args) => execFileSync('git', ['-C', target, '-c', 'core.autocrlf=false', ...args], { encoding: 'utf8' });
  execFileSync('git', ['init', target]);
  await put(target, '.openspec-kit/a.txt', 'old\r\n');
  await put(target, 'AGENTS.md', `prefix\n${block}\nsuffix\n`);
  await put(target, '.openspec-kit/install-state.json', `${JSON.stringify(state([{ path: '.openspec-kit/a.txt', type: 'regular-file', sha256: digest('old\n'), executable: false }]), null, 2)}\n`);
  git(['add', '.']);
  git(['-c', 'user.name=T', '-c', 'user.email=t@e', 'commit', '-m', 'base']);
  await put(bundle, '.openspec-kit/a.txt', 'new');
  await put(bundle, '.openspec-kit/templates/agents-block.md', `${block}\n`);
  const args = { targetRoot: target, bundleRoot: bundle, manifest: manifest(), bundleSha256: 'e'.repeat(64), manifestSha256: 'f'.repeat(64), runIntegration: async () => {}, branchName: 'osgk/committed-endings' };
  await assert.rejects(prepareUpgrade(args), error => error.code === 'managed-drift');
});

test('legacy v1/v2 recognition uses source compatibility and projected roots', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-legacy-')); t.after(() => rm(root, { recursive: true, force: true }));
  const sourceCommit = 'd'.repeat(40);
  await put(root, '.agents/skills/osgk-x/SKILL.md', 'skill'); await put(root, 'AGENTS.md', block);
  await put(root, '.openspec-kit/install-state.json', JSON.stringify({ schema: 'toolkit-installation-state/v2', source: { commit: sourceCommit }, repositoryRoots: ['.agents/skills'] }));
  const compatibility = { schema: 'osgk-compatibility-manifest/v1', sourceCommit, managedFiles: [{ path: '.agents/skills/osgk-x/SKILL.md', source: '.agents/skills/osgk-x/SKILL.md', type: 'regular-file', sha256: digest('skill') }], agentsBlock: { revision: 'markers/v1', source: '.openspec-kit/templates/agents-block.md', sha256: digest(block) } };
  const result = await recognizeInstallation(root, [compatibility]);
  assert.equal(result.status, 'recognized'); assert.equal(result.compatibility, true);
});

test('deterministic transform removes old paths, installs exact files, preserves AGENTS content, and re-recognizes', async (t) => {
  const target = await mkdtemp(join(tmpdir(), 'osgk-transform-')); const bundle = await mkdtemp(join(tmpdir(), 'osgk-bundle-'));
  t.after(() => Promise.all([rm(target, { recursive: true, force: true }), rm(bundle, { recursive: true, force: true })]));
  await put(target, '.openspec-kit/a.txt', 'old'); await put(target, '.openspec-kit/retired.txt', 'retired'); await put(target, 'AGENTS.md', `prefix\n${block}\nsuffix\n`);
  await put(bundle, '.openspec-kit/a.txt', 'new'); await put(bundle, '.openspec-kit/templates/agents-block.md', `${block}\n`);
  const old = state([{ path: '.openspec-kit/a.txt', type: 'regular-file', sha256: digest('old'), executable: false }, { path: '.openspec-kit/retired.txt', type: 'regular-file', sha256: digest('retired'), executable: false }]);
  assert.deepEqual(planTransformation(old, manifest()).remove, ['.openspec-kit/retired.txt']);
  let integrations = 0;
  await applyTransformation({ targetRoot: target, bundleRoot: bundle, oldState: old, manifest: manifest(), bundleSha256: 'e'.repeat(64), manifestSha256: 'f'.repeat(64), runIntegration: async () => { integrations += 1; } });
  assert.equal(integrations, 1); assert.equal(await readFile(join(target, 'AGENTS.md'), 'utf8'), `prefix\n${block}\nsuffix\n`);
  await assert.rejects(readFile(join(target, '.openspec-kit/retired.txt'))); assert.equal((await recognizeCurrentState(target)).status, 'recognized');
});

test('installation refuses collisions and adds only the managed block to project AGENTS', async (t) => {
  const target = await mkdtemp(join(tmpdir(), 'osgk-install-')); const bundle = await mkdtemp(join(tmpdir(), 'osgk-bundle-'));
  t.after(() => Promise.all([rm(target, { recursive: true, force: true }), rm(bundle, { recursive: true, force: true })]));
  await put(target, 'AGENTS.md', 'project'); await put(bundle, '.openspec-kit/a.txt', 'new'); await put(bundle, '.openspec-kit/templates/agents-block.md', `${block}\n`);
  const failedTarget = join(target, 'failed');
  await assert.rejects(applyInstallation({ targetRoot: failedTarget, bundleRoot: bundle, manifest: manifest(), bundleSha256: 'e'.repeat(64), manifestSha256: 'f'.repeat(64), runIntegration: async () => {}, validateRuntime: async () => { throw new Error('incoming-preflight-failed'); } }), /incoming-preflight-failed/);
  await assert.rejects(readFile(join(failedTarget, '.openspec-kit/install-state.json')), /ENOENT/);
  await applyInstallation({ targetRoot: target, bundleRoot: bundle, manifest: manifest(), bundleSha256: 'e'.repeat(64), manifestSha256: 'f'.repeat(64), runIntegration: async () => {} });
  assert.equal(await readFile(join(target, 'AGENTS.md'), 'utf8'), `project\n${block}\n`);
  await assert.rejects(applyInstallation({ targetRoot: target, bundleRoot: bundle, manifest: manifest(), bundleSha256: 'e'.repeat(64), manifestSha256: 'f'.repeat(64), runIntegration: async () => {} }), /install-managed-collision/);
});

test('platform journey prepares an isolated committed upgrade without touching dirty project files', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-e2e-')); const target = join(root, 'target'); const bundle = join(root, 'bundle');
  t.after(() => rm(root, { recursive: true, force: true }));
  execFileSync('git', ['init', target]);
  await put(target, '.openspec-kit/a.txt', 'old'); await put(target, 'AGENTS.md', `prefix\n${block}\nsuffix\n`); await put(target, 'project.txt', 'committed'); await put(target, '.openspec-kit/install-state.json', `${JSON.stringify(state(), null, 2)}\n`);
  execFileSync('git', ['-C', target, 'add', '.']); execFileSync('git', ['-C', target, '-c', 'user.name=T', '-c', 'user.email=t@e', 'commit', '-m', 'base']);
  await writeFile(join(target, 'project.txt'), 'dirty project'); await put(bundle, '.openspec-kit/a.txt', 'new'); await put(bundle, '.openspec-kit/templates/agents-block.md', `${block}\n`);
  await writeFile(join(target, '.openspec-kit/install-state.json'), '{}\n');
  await assert.rejects(prepareUpgrade({ targetRoot: target, bundleRoot: bundle, manifest: manifest(), bundleSha256: 'e'.repeat(64), manifestSha256: 'f'.repeat(64), runIntegration: async () => {}, branchName: 'osgk/reject-dirty-state' }), /active-managed-overlap/);
  execFileSync('git', ['-C', target, 'restore', '.openspec-kit/install-state.json']);
  const prepared = await prepareUpgrade({ targetRoot: target, bundleRoot: bundle, manifest: manifest(), bundleSha256: 'e'.repeat(64), manifestSha256: 'f'.repeat(64), runIntegration: async () => {}, branchName: 'osgk/test-upgrade' });
  t.after(() => rm(prepared.worktree, {recursive:true,force:true}));
  const worktrees = execFileSync('git', ['-C', target, 'worktree', 'list', '--porcelain'], { encoding: 'utf8' });
  assert.equal(worktrees.match(/^worktree /gm).length, 2);
  assert.ok(!worktrees.includes('osgk-recognition-'));
  assert.equal(prepared.status, 'prepared'); assert.equal(await readFile(join(target, 'project.txt'), 'utf8'), 'dirty project'); assert.equal(execFileSync('git', ['-C', target, 'branch', '--show-current'], { encoding: 'utf8' }).trim(), 'master');
});

test('upgrade recognition survives checkout conversion and still rejects committed drift', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-checkout-conversion-'));
  const target = join(root, 'target'); const bundle = join(root, 'bundle');
  t.after(() => rm(root, { recursive: true, force: true }));
  const git = (args) => execFileSync('git', ['-C', target, ...args], { encoding: 'utf8' });
  execFileSync('git', ['init', target]);
  await put(target, '.openspec-kit/a.txt', 'old');
  await put(target, 'AGENTS.md', `prefix\n${block}\nsuffix\n`);
  await put(target, '.openspec-kit/install-state.json', `${JSON.stringify(state(), null, 2)}\n`);
  git(['add', '.']);
  git(['-c', 'user.name=T', '-c', 'user.email=t@e', 'commit', '-m', 'base']);
  await put(target, '.git/info/attributes', '* text eol=crlf\n');
  await put(bundle, '.openspec-kit/a.txt', 'new');
  await put(bundle, '.openspec-kit/templates/agents-block.md', `${block}\n`);
  const args = { targetRoot: target, bundleRoot: bundle, manifest: manifest(), bundleSha256: 'e'.repeat(64), manifestSha256: 'f'.repeat(64), runIntegration: async () => {}, branchName: 'osgk/checkout-conversion' };
  await writeFile(join(target, '.openspec-kit/install-state.json'), '{}\n');
  await assert.rejects(prepareUpgrade(args), error => error.code === 'active-managed-overlap');
  git(['restore', '.openspec-kit/install-state.json']);
  const prepared = await prepareUpgrade(args);
  t.after(() => rm(prepared.worktree, { recursive: true, force: true }));
  assert.equal(prepared.status, 'prepared');
  const worktrees = git(['worktree', 'list', '--porcelain']);
  assert.equal(worktrees.match(/^worktree /gm).length, 2);
  assert.ok(!worktrees.includes('osgk-recognition-'));
  await writeFile(join(target, '.openspec-kit/a.txt'), 'committed drift');
  git(['add', '.openspec-kit/a.txt']);
  git(['-c', 'user.name=T', '-c', 'user.email=t@e', 'commit', '-m', 'managed drift']);
  await assert.rejects(prepareUpgrade({ ...args, branchName: 'osgk/drift' }), error => error.code === 'managed-drift');
});

test('instruction migration installs the authored sources and removes only retired managed templates', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-instruction-install-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const target = join(root, 'target'); const bundle = join(root, 'bundle');
  const {loadAction}=await import('../.openspec-kit/lib/agent-action-runtime/action.mjs');
  const {action}=await loadAction(process.cwd());
  const paths=[action.commandPath,'.openspec-kit/config/agent-actions/effects.yaml'];
  for(const child of Object.values(action.actions))paths.push(child.declaration,child.procedure);
  paths.push('.openspec-kit/templates/agent-instruction.md', '.openspec-kit/standards/governed-routing.md');
  const files = [];
  for (const path of paths) {
    const content = await readFile(path, 'utf8'); await put(bundle, path, content);
    files.push({ path, source: path, type: 'regular-file', sha256: digest(content), executable: false });
  }
  await put(bundle, '.openspec-kit/templates/agents-block.md', `${block}\n`);
  const retired = ['a', 'b', 'c', 'd', 'e'].map(letter => `.openspec-kit/config/agent-actions/procedures/working-${letter}.md`);
  retired.push('.openspec-kit/GOVERNANCE.md', '.openspec-kit/standards/governed-frame.md', '.openspec-kit/config/pi-isolated-review-protocol.json');
  for (const path of retired) await put(target, path, 'old'); await put(target, 'AGENTS.md', `owner\n${block}\n`); await put(target, 'keep.txt', 'untouched'); await put(target, '.osgk/governed-frame.yaml', 'owner historical snapshot');
  const old = state(retired.map(path => ({ path, type: 'regular-file', sha256: digest('old'), executable: false })));
  await applyTransformation({ targetRoot: target, bundleRoot: bundle, oldState: old, manifest: manifest(files), bundleSha256: 'e'.repeat(64), manifestSha256: 'f'.repeat(64), runIntegration: async () => {} });
  for (const path of paths) assert.equal(await readFile(join(target, path), 'utf8'), await readFile(path, 'utf8'));
  for (const path of retired) await assert.rejects(readFile(join(target, path)), /ENOENT/);
  assert.equal(await readFile(join(target, 'keep.txt'), 'utf8'), 'untouched');
  assert.equal(await readFile(join(target, '.osgk/governed-frame.yaml'), 'utf8'), 'owner historical snapshot');
});


test('local entry install and upgrade preserve settings and refuse unowned paths before writes', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-entry-')); t.after(() => rm(root, {recursive:true,force:true}));
  const target=join(root,'target'), bundle=join(root,'bundle'), entry='.pi/extensions/osgk.ts';
  const incoming=manifest([
    {path:'.openspec-kit/a.txt',source:'.openspec-kit/a.txt',type:'regular-file',sha256:digest('new'),executable:false},
    {path:entry,source:entry,type:'regular-file',sha256:digest('entry'),executable:false},
  ]);
  await put(bundle,'.openspec-kit/a.txt','new');await put(bundle,entry,'entry');await put(bundle,'.openspec-kit/templates/agents-block.md',block);
  await put(target,'.pi/settings.json','owner settings');await put(target,entry,'unowned');
  const args={targetRoot:target,bundleRoot:bundle,manifest:incoming,bundleSha256:'b'.repeat(64),manifestSha256:'c'.repeat(64),runIntegration:async()=>{}};
  await assert.rejects(()=>applyInstallation(args),/install-managed-collision/u);
  await assert.rejects(()=>readFile(join(target,'.openspec-kit/a.txt')), {code:'ENOENT'});
  await rm(join(target,entry));await applyInstallation(args);
  assert.equal(await readFile(join(target,entry),'utf8'),'entry');assert.equal(await readFile(join(target,'.pi/settings.json'),'utf8'),'owner settings');
  assert.equal((await recognizeCurrentState(target)).status,'recognized');
  await put(target,'.openspec-kit/a.txt','old');await put(target,entry,'unowned');await put(target,'AGENTS.md',block);
  await assert.rejects(()=>applyTransformation({...args,oldState:state()}),/upgrade-managed-collision/u);
  assert.equal(await readFile(join(target,'.openspec-kit/a.txt'),'utf8'),'old');
  await rm(join(target,entry));await applyTransformation({...args,oldState:state()});
  assert.equal(await readFile(join(target,entry),'utf8'),'entry');
  const managed=await recognizeCurrentState(target);
  await put(bundle,entry,'next');
  const next=structuredClone(incoming);next.managedFiles.find(e=>e.path===entry).sha256=digest('next');
  await applyTransformation({...args,oldState:managed.state,manifest:next});
  assert.equal(await readFile(join(target,entry),'utf8'),'next');
});

test('entry unsafe parent is refused without touching its destination', async (t) => {
  const root=await mkdtemp(join(tmpdir(),'osgk-entry-parent-'));t.after(()=>rm(root,{recursive:true,force:true}));
  const target=join(root,'target'),outside=join(root,'outside'),bundle=join(root,'bundle'),entry='.pi/extensions/osgk.ts';
  await mkdir(target);await mkdir(outside);await symlink(outside,join(target,'.pi'),process.platform==='win32'?'junction':'dir');
  await put(bundle,entry,'entry');
  await assert.rejects(()=>applyInstallation({targetRoot:target,bundleRoot:bundle,manifest:manifest([{path:entry,source:entry,type:'regular-file',sha256:digest('entry')}])}),/managed-file-type-drift/u);
  await assert.rejects(()=>readFile(join(outside,'extensions/osgk.ts')),{code:'ENOENT'});
});


test('preparation commits ignored managed entries without adopting unrelated ignored files', async (t) => {
  for (const action of ['install', 'upgrade']) await t.test(action, async (t) => {
    const root = await mkdtemp(join(tmpdir(), 'osgk-ignored-entry-'));
    t.after(() => rm(root, { recursive: true, force: true }));
    const target = join(root, 'target'), bundle = join(root, 'bundle'), entry = '.pi/extensions/osgk.ts';
    execFileSync('git', ['init', '-q', target]);
    const git = args => execFileSync('git', ['-C', target, ...args], { encoding: 'utf8' });
    await put(target, '.gitignore', '.pi/\n');
    if (action === 'upgrade') {
      await put(target, '.openspec-kit/a.txt', 'old'); await put(target, 'AGENTS.md', block);
      await put(target, '.openspec-kit/install-state.json', JSON.stringify(state()));
    }
    git(['add', '.']); git(['-c', 'user.name=T', '-c', 'user.email=t@e', 'commit', '-qm', 'baseline']);
    await put(target, '.pi/settings.json', 'owner settings');
    await put(bundle, '.openspec-kit/a.txt', 'new'); await put(bundle, entry, 'entry');
    await put(bundle, '.openspec-kit/templates/agents-block.md', block);
    const incoming = manifest([...manifest().managedFiles, { path: entry, source: entry, type: 'regular-file', sha256: digest('entry') }]);
    const prepare = action === 'install' ? prepareInstall : prepareUpgrade;
    let runtimeChecks = 0;
    const prepared = await prepare({ targetRoot: target, bundleRoot: bundle, manifest: incoming, bundleSha256: 'e'.repeat(64), manifestSha256: 'f'.repeat(64), runIntegration: async () => {}, validateRuntime: async worktree => {
      runtimeChecks++;
      assert.notEqual(worktree, target);
      assert.equal(await readFile(join(worktree, entry), 'utf8'), 'entry');
      assert.equal(execFileSync('git', ['-C', worktree, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(), git(['rev-parse', 'HEAD']).trim(), 'runtime admission precedes the prepared commit');
    } });
    assert.equal(runtimeChecks, 1, 'both preparation routes forward incoming runtime admission');
    t.after(() => rm(prepared.worktree, { recursive: true, force: true }));
    assert.equal(git(['show', `${prepared.commit}:${entry}`]), 'entry');
    assert.equal(spawnSync('git', ['-C', target, 'cat-file', '-e', `${prepared.commit}:.pi/settings.json`]).status, 128);
    git(['merge', '--ff-only', prepared.commit]);
    assert.equal((await recognizeCurrentState(target)).status, 'recognized');
    assert.equal(await readFile(join(target, '.pi/settings.json'), 'utf8'), 'owner settings');
  });
});

for (const unrelated of [false, true]) test(`install generated setup scope: ${unrelated ? 'still refuses others' : 'approves exact outputs'}`, async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-generated-scope-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const target = join(root, 'target'), bundle = join(root, 'bundle');
  execFileSync('git', ['init', '-q', target]);
  const git = args => execFileSync('git', ['-C', target, ...args], { encoding: 'utf8' }).trim();
  git(['-c', 'user.name=T', '-c', 'user.email=t@e', 'commit', '--allow-empty', '-qm', 'baseline']);
  const configPath = '.openspec-kit/config/openspec-compatibility.json';
  const generationPath = '.openspec-kit/config/openspec-generation/openspec/config.json';
  const contents = {
    [configPath]: JSON.stringify({ selectedTools: ['pi'], toolDiscovery: { pi: { repositoryLocalSkillRoots: ['.agents/skills', '.other/skills'] } } }),
    [generationPath]: JSON.stringify({ workflows: ['apply'] }),
  };
  for (const [path, bytes] of Object.entries(contents)) await put(bundle, path, bytes);
  await put(bundle, '.openspec-kit/templates/agents-block.md', block);
  const incoming = manifest(Object.entries(contents).map(([path, bytes]) => ({ path, source: path, type: 'regular-file', sha256: digest(bytes), executable: false })));
  const outputs = ['.agents/skills/.openspec-target', '.other/skills/.openspec-target', '.agents/skills/openspec-apply-change/SKILL.md', '.other/skills/openspec-apply-change/SKILL.md', 'openspec/config.yaml', 'openspec/specs/.gitkeep', 'openspec/changes/archive/.gitkeep'];
  let worktree;
  const operation = prepareInstall({ targetRoot: target, bundleRoot: bundle, manifest: incoming, bundleSha256: 'e'.repeat(64), manifestSha256: 'f'.repeat(64), runIntegration: async path => {
    worktree = path;
    for (const output of outputs) await put(path, output, 'generated');
    if (unrelated) await put(path, 'unrelated.txt', 'not approved');
  } });
  try {
    if (unrelated) await assert.rejects(operation, error => error.code === 'unapproved-prepared-path' && JSON.stringify(error.paths) === JSON.stringify(['unrelated.txt']));
    else {
      const prepared = await operation;
      for (const output of outputs) assert.ok(prepared.changedPaths.includes(output), output);
      assert.equal(git(['show', `${prepared.commit}:openspec/specs/.gitkeep`]), 'generated');
    }
  } finally { if (worktree) await rm(worktree, { recursive: true, force: true }); }
});

test('upgrade refuses ignored incoming occupancy and unsafe parents in the active target', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-ignored-collision-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const target = join(root, 'target'), bundle = join(root, 'bundle'), outside = join(root, 'outside'), entry = '.pi/extensions/osgk.ts';
  execFileSync('git', ['init', '-q', target]);
  const git = args => execFileSync('git', ['-C', target, ...args], { encoding: 'utf8' });
  await put(target, '.gitignore', '.pi/\n'); await put(target, '.openspec-kit/a.txt', 'old');
  await put(target, 'AGENTS.md', block); await put(target, '.openspec-kit/install-state.json', JSON.stringify(state()));
  git(['add', '.']); git(['-c', 'user.name=T', '-c', 'user.email=t@e', 'commit', '-qm', 'baseline']);
  await put(bundle, '.openspec-kit/a.txt', 'new'); await put(bundle, entry, 'entry');
  await put(bundle, '.openspec-kit/templates/agents-block.md', block);
  const incoming = manifest([...manifest().managedFiles, { path: entry, source: entry, type: 'regular-file', sha256: digest('entry') }]);
  const args = { targetRoot: target, bundleRoot: bundle, manifest: incoming, bundleSha256: 'e'.repeat(64), manifestSha256: 'f'.repeat(64), runIntegration: async () => {} };
  await put(target, entry, 'ignored owner');
  assert.equal(git(['status', '--porcelain']), '');
  await assert.rejects(() => prepareUpgrade(args), /upgrade-managed-collision/);
  assert.equal(await readFile(join(target, entry), 'utf8'), 'ignored owner');
  await rm(join(target, '.pi'), { recursive: true }); await mkdir(outside);
  await symlink(outside, join(target, '.pi'), process.platform === 'win32' ? 'junction' : 'dir');
  await assert.rejects(() => prepareUpgrade(args), /managed-file-type-drift|active-managed-overlap/);
  assert.equal(await readFile(join(target, '.openspec-kit/a.txt'), 'utf8'), 'old');
  assert.equal(git(['worktree', 'list', '--porcelain']).match(/^worktree /gm).length, 1);
});

test('upgrade checks new entry against committed base and active overlap', async (t) => {
 const root=await mkdtemp(join(tmpdir(),'osgk-entry-base-'));t.after(()=>rm(root,{recursive:true,force:true}));
 const target=join(root,'target'),bundle=join(root,'bundle'),entry='.pi/extensions/osgk.ts';
 execFileSync('git',['init','-q',target]);
 const git=args=>execFileSync('git',['-C',target,...args],{encoding:'utf8'});
 const commit=()=>{git(['add','.']);git(['-c','user.name=T','-c','user.email=t@e','commit','-q','-m','fixture']);};
 await put(target,'.openspec-kit/a.txt','old');await put(target,'AGENTS.md',block);await put(target,'.openspec-kit/install-state.json',JSON.stringify(state()));
 await put(target,entry,'owner');commit();
 await put(bundle,'.openspec-kit/a.txt','new');await put(bundle,entry,'entry');await put(bundle,'.openspec-kit/templates/agents-block.md',block);
 const incoming=manifest([...manifest().managedFiles,{path:entry,source:entry,type:'regular-file',sha256:digest('entry')}]);
 const args={targetRoot:target,bundleRoot:bundle,manifest:incoming,bundleSha256:'e'.repeat(64),manifestSha256:'f'.repeat(64),runIntegration:async()=>{}};
 await assert.rejects(()=>prepareUpgrade(args),/upgrade-managed-collision/u);
 git(['rm',entry]);commit();await put(target,entry,'untracked owner');
 await assert.rejects(()=>prepareUpgrade(args),/active-managed-overlap/u);
 assert.equal(await readFile(join(target,entry),'utf8'),'untracked owner');
 await rm(join(target,entry));
 await put(target,entry+'/owner.txt','directory-owned-content');
 await assert.rejects(()=>prepareUpgrade(args),/active-managed-overlap/u);
 await rm(join(target,entry),{recursive:true});
 const prepared=await prepareUpgrade({...args,branchName:'osgk/entry-add'});
 t.after(()=>rm(prepared.worktree,{recursive:true,force:true}));
 assert.equal(await readFile(join(prepared.worktree,entry),'utf8'),'entry');
 assert.equal((await recognizeCurrentState(prepared.worktree)).status,'recognized');
});


test('incoming spec guard validates once, preserves failure details and fails closed', () => {
  const runtime = { version: '1.14.1' };
  let calls = 0;
  const response = (items) => ({ status: items.some(item => !item.valid) ? 1 : 0, stdout: JSON.stringify({ items, summary: { totals: { items: items.length, passed: items.filter(item => item.valid).length, failed: items.filter(item => !item.valid).length } } }) });
  const execute = (selected, args, options) => {
    calls++; assert.equal(selected, runtime); assert.deepEqual(args, ['validate', '--specs', '--strict', '--json']); assert.equal(options.cwd, '/isolated');
    return response([{ id: 'ready', type: 'spec', valid: true, issues: [] }]);
  };
  validateUpgradeSpecs('/isolated', '1.14.1', runtime, execute);
  validateUpgradeSpecs('/isolated', '1.8.0', null, execute);
  assert.equal(calls, 0);
  validateUpgradeSpecs('/isolated', '1.8.0', runtime, execute); assert.equal(calls, 1);
  validateUpgradeSpecs('/isolated', '1.8.0', runtime, () => response([]));
  const issues = [{ level: 'WARNING', path: 'spec.md', message: 'Requirement too long' }];
  assert.throws(() => validateUpgradeSpecs('/isolated', '1.8.0', runtime, () => response([{ id: 'unready', type: 'spec', valid: false, issues }])), error => {
    const result = updaterFailureResult(error);
    assert.equal(result.code, 'incoming-spec-validation-failed'); assert.equal(result.installedVersion, '1.8.0'); assert.equal(result.requiredVersion, '1.14.1');
    assert.deepEqual(result.failingSpecs, [{ id: 'unready', issues }]); assert.match(result.remediation.action, /separate governed change/); return true;
  });
  for (const executeBad of [() => { throw Error('launch'); }, () => ({ status: 0, stdout: '{' }), () => ({ status: 0, stdout: '{}' }), () => ({ status: 1, stdout: response([]).stdout }), () => ({ error: Error('spawn'), status: 0, stdout: response([]).stdout })]) {
    assert.throws(() => validateUpgradeSpecs('/isolated', '1.8.0', runtime, executeBad), error => error.code === 'incoming-spec-validation-unreadable');
  }
});

test('upgrade refusal precedes incoming writes and leaves the active checkout unchanged', async t => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-spec-guard-')); const target = join(root, 'target'), bundle = join(root, 'bundle');
  t.after(() => rm(root, { recursive: true, force: true }));
  execFileSync('git', ['init', '-b', 'main', target]);
  await put(target, '.openspec-kit/a.txt', 'old'); await put(target, 'AGENTS.md', block);
  await put(target, '.openspec-kit/install-state.json', JSON.stringify(state()));
  await put(target, '.openspec-kit/config/openspec-compatibility.json', JSON.stringify({ requiredOpenSpecVersion: '1.8.0' }));
  execFileSync('git', ['-C', target, 'add', '.']); execFileSync('git', ['-C', target, '-c', 'user.name=T', '-c', 'user.email=t@e', 'commit', '-m', 'base']);
  const head = execFileSync('git', ['-C', target, 'rev-parse', 'HEAD'], { encoding: 'utf8' });
  const stateBytes = await readFile(join(target, '.openspec-kit/install-state.json'));
  await put(bundle, '.openspec-kit/a.txt', 'new'); await put(bundle, '.openspec-kit/templates/agents-block.md', block);
  let calls = 0;
  await assert.rejects(prepareUpgrade({ targetRoot: target, bundleRoot: bundle, manifest: manifest(), bundleSha256: 'e'.repeat(64), manifestSha256: 'f'.repeat(64), runIntegration: async () => { assert.fail('integration must not run'); }, validateSpecs: async (worktree, installed) => {
    calls++; assert.equal(installed, '1.8.0'); assert.equal(await readFile(join(worktree, '.openspec-kit/a.txt'), 'utf8'), 'old');
    t.after(() => rm(worktree, { recursive: true, force: true }));
    validateUpgradeSpecs(worktree, installed, { version: '1.14.1' }, () => ({ status: 1, stdout: JSON.stringify({ items: [{ id: 'unready', type: 'spec', valid: false, issues: [{ level: 'WARNING', path: 'spec.md', message: 'long' }] }], summary: { totals: { items: 1, passed: 0, failed: 1 } } }) }));
  } }), error => error.code === 'incoming-spec-validation-failed' && !!error.worktree && !!error.branch);
  assert.equal(calls, 1); assert.equal(await readFile(join(target, '.openspec-kit/a.txt'), 'utf8'), 'old');
  assert.deepEqual(await readFile(join(target, '.openspec-kit/install-state.json')), stateBytes);
  assert.equal(execFileSync('git', ['-C', target, 'rev-parse', 'HEAD'], { encoding: 'utf8' }), head);
  assert.equal(execFileSync('git', ['-C', target, 'branch', '--show-current'], { encoding: 'utf8' }).trim(), 'main');
  assert.equal(execFileSync('git', ['-C', target, 'status', '--porcelain'], { encoding: 'utf8' }), '');
});

test('upgrade recognition and transformation use verified default rather than topic managed bytes', async(t)=>{
 const root=await mkdtemp(join(tmpdir(),'osgk-default-base-'));t.after(()=>rm(root,{recursive:true,force:true}));
 const target=join(root,'target'),remote=join(root,'remote.git'),bundle=join(root,'bundle');
 const git=(cwd,args)=>execFileSync('git',['-C',cwd,...args],{encoding:'utf8'}).trim();
 execFileSync('git',['init','--bare','--initial-branch=main',remote]);execFileSync('git',['clone',remote,target]);
 await put(target,'.openspec-kit/a.txt','old');await put(target,'AGENTS.md',`prefix\n${block}\nsuffix\n`);await put(target,'.openspec-kit/install-state.json',JSON.stringify(state()));
 git(target,['add','.']);git(target,['-c','user.name=T','-c','user.email=t@e','commit','-m','default']);const T=git(target,['rev-parse','HEAD']);git(target,['push','origin','main']);
 git(target,['remote','set-url','origin','https://github.com/example/fixture.git']);git(target,['config','url.'+remote+'.insteadOf','https://github.com/example/fixture.git']);
 // Existing topology intentionally requires a real GitHub-shaped endpoint. The
 // external URL observation is supplied by a small process shim, as in the CLI
 // integration fixture; all objects and worktrees remain real local Git.
 const tools=join(root,'tools');await mkdir(tools);const binary=execFileSync('which',['git'],{encoding:'utf8'}).trim();const shim=join(tools,'git');
 await writeFile(shim,`#!/usr/bin/env node
const {spawnSync}=require('node:child_process');const args=process.argv.slice(2);if(args.includes('get-url'))console.log('https://github.com/example/fixture.git');else{const r=spawnSync(${JSON.stringify(binary)},args,{stdio:'inherit'});process.exit(r.status??1);}
`);await chmod(shim,0o700);
 git(target,['checkout','-b','topic']);await put(target,'.openspec-kit/a.txt','topic managed bytes');await put(target,'topic-only','unrelated');git(target,['add','.']);git(target,['-c','user.name=T','-c','user.email=t@e','commit','-m','topic']);const H=git(target,['rev-parse','HEAD']);
 await put(bundle,'.openspec-kit/a.txt','new');await put(bundle,'.openspec-kit/templates/agents-block.md',`${block}\n`);
 const oldPath=process.env.PATH;process.env.PATH=tools+':'+oldPath;
 const worktreeCalls=join(root,'worktree-calls');const ordinaryShim=await readFile(shim,'utf8');
 await writeFile(shim,ordinaryShim.replace("else{const r=spawnSync",`else{if(args.includes('worktree')&&args.includes('add'))require('node:fs').appendFileSync(${JSON.stringify(worktreeCalls)},'add\\n');const r=spawnSync`));
 let prepared;try{
   await assert.rejects(prepareUpgrade({targetRoot:target,bundleRoot:bundle,manifest:manifest(),approvedScope:{base:'0'.repeat(40),approvedPaths:[]},bundleSha256:'e'.repeat(64),manifestSha256:'f'.repeat(64),runIntegration:async()=>{},branchName:'osgk/upgrade-drift-proof'}),error=>error.code==='approved-default-moved');
   await assert.rejects(readFile(worktreeCalls),/ENOENT/);
   prepared=await prepareUpgrade({targetRoot:target,bundleRoot:bundle,manifest:manifest(),bundleSha256:'e'.repeat(64),manifestSha256:'f'.repeat(64),runIntegration:async()=>{},branchName:'osgk/upgrade-default-proof'});
 }finally{process.env.PATH=oldPath;await writeFile(shim,ordinaryShim);}
 t.after(()=>rm(prepared.worktree,{recursive:true,force:true}));assert.equal(prepared.base,T);assert.equal(git(target,['rev-parse','HEAD']),H);
 assert.equal(git(prepared.worktree,['show','HEAD:.openspec-kit/a.txt']),'new');assert.equal(git(prepared.worktree,['ls-tree','--name-only','HEAD','topic-only']),'');
 await writeFile(join(tools,'gh'),`#!/usr/bin/env node
const e=process.argv.at(-1);console.log(JSON.stringify(e.includes('/rules/branches/')?[[]]:e.includes('/branches/')?{name:decodeURIComponent(e.split('/branches/')[1]),protected:false}:e.includes('/pulls?')?[]:{full_name:'example/fixture',allow_merge_commit:true,delete_branch_on_merge:false}));
`);await chmod(join(tools,'gh'),0o700);
 await writeFile(join(tools,'paseo'),'#!/usr/bin/env node\nconsole.log("[]");\n');await chmod(join(tools,'paseo'),0o700);
 const previousPaseo=process.env.PASEO_CLI;process.env.PATH=tools+':'+oldPath;process.env.PASEO_CLI=join(tools,'paseo');let published;
 try{published=await publishPrepared(prepared);}finally{process.env.PATH=oldPath;if(previousPaseo===undefined)delete process.env.PASEO_CLI;else process.env.PASEO_CLI=previousPaseo;}
 assert.equal(published.status,'integrated',JSON.stringify(published));assert.equal(published.publication,'verified');assert.equal(published.cleanup.candidates[0].local,'removed');assert.equal(git(target,['rev-parse','HEAD']),H);
 const M=git(remote,['rev-parse','main']);assert.equal(git(remote,['show','-s','--format=%P',M]),T+' '+prepared.commit);assert.equal(git(remote,['ls-tree','--name-only',M,'topic-only']),'');

});

test('only completed installs, upgrades, local-only runs and current projects seed the host file', () => {
  const path = '/home/o/.config/osgk/model-roles.yaml';
  for (const result of [{ status: 'integrated' }, { status: 'already-current' },
    { status: 'prepared', localOnly: true, topology: null }, { status: 'prepared', localOnly: true }])
    assert.equal(seedsHostProfile(result), true, JSON.stringify(result));
  for (const result of [{ status: 'declined', hostProfile: path }, { status: 'prepared', topology: { remote: 'origin' } },
    { status: 'prepared' }, { status: 'managed-drift' }, { status: 'retained' }, { status: 'conflict' }, null])
    assert.equal(seedsHostProfile(result), false, JSON.stringify(result));
  for (const result of [{ status: 'integrated' }, { status: 'already-current' }, { status: 'prepared', localOnly: true }])
    assert.equal(seedsHostProfile(result, { prepareOnly: true }), false, JSON.stringify(result));
});

test('real updater entry approves once before install and integrates with cleanup',async(t)=>{
 const root=await mkdtemp(join(tmpdir(),'osgk-entry-journey-'));t.after(()=>rm(root,{recursive:true,force:true}));
 const target=join(root,'target'),remote=join(root,'remote.git'),bundle=join(root,'bundle'),tools=join(root,'tools');await mkdir(tools);
 const env={XDG_CONFIG_HOME:join(root,'config-home')},hostPath=join(root,'config-home/osgk/model-roles.yaml');
 const git=(cwd,args)=>execFileSync('git',['-C',cwd,...args],{encoding:'utf8'}).trim();
 execFileSync('git',['init','--bare','--initial-branch=main',remote]);execFileSync('git',['clone',remote,target]);await put(target,'project.txt','preserve');await put(target,'openspec/config.yaml','schema: spec-driven\n');git(target,['add','.']);git(target,['-c','user.name=T','-c','user.email=t@e','commit','-m','base']);const T=git(target,['rev-parse','HEAD']);git(target,['push','origin','main']);
 git(target,['remote','set-url','origin','https://github.com/example/fixture.git']);git(target,['config','url.'+remote+'.insteadOf','https://github.com/example/fixture.git']);
 const binary=execFileSync('which',['git'],{encoding:'utf8'}).trim();
 await put(tools,'git',`#!/usr/bin/env node
const {spawnSync}=require('node:child_process');const a=process.argv.slice(2);if(a.includes('get-url'))console.log('https://github.com/example/fixture.git');else{const r=spawnSync(${JSON.stringify(binary)},a,{stdio:'inherit'});process.exit(r.status??1);}
`,true);
 await put(tools,'gh',`#!/usr/bin/env node
const e=process.argv.at(-1);console.log(JSON.stringify(e.includes('/rules/branches/')?[[]]:e.includes('/branches/')?{name:decodeURIComponent(e.split('/branches/')[1]),protected:false}:e.includes('/pulls?')?[]:{full_name:'example/fixture',allow_merge_commit:true,delete_branch_on_merge:false}));
`,true);await put(tools,'paseo','#!/usr/bin/env node\nconsole.log("[]");\n',true);await put(tools,'openspec','#!/bin/sh\nif [ "$1" = "--version" ]; then echo 1.8.0; fi\n',true);
 // Upstream runtime output is a bounded fixture here. Separate real-runtime
 // suites retain the package/preflight contract; this case proves orchestration.
 const config=JSON.stringify({contractRevision:'openspec-1.8-v1',requiredOpenSpecVersion:'1.8.0',selectedTools:['codex'],toolDiscovery:{codex:{repositoryLocalSkillRoots:['.agents/skills']}}});
 const report={ok:true,status:'ready',executable:'/fixture/openspec',version:'1.8.0',requiredVersion:'1.8.0',repositoryIdentity:'fixture',doctor:{healthy:true},schema:{name:'spec-driven',source:'package',artifacts:['tasks']},templates:{tasks:{path:'/fixture/tasks',source:'package'}},admissionMode:'bootstrap',changeDependentChecks:{status:'skipped: bootstrap',instructionsApply:'skipped: bootstrap',instructionsArchive:'skipped: bootstrap'}};
 const files={'.openspec-kit/config/openspec-compatibility.json':config,'.openspec-kit/config/model-roles.yaml':`version: 1
launch-approval: ask-on-escalation
roles:
  executor:
    workflows:
      - osgk-change-execute
    default:
      model: exact/model
      thinking: low
`,'.openspec-kit/config/openspec-generation/openspec/config.json':JSON.stringify({profile:'custom',delivery:'skills',workflows:['apply']}),'.openspec-kit/bin/openspec-preflight.mjs':`console.log(${JSON.stringify(JSON.stringify(report))});`,'.openspec-kit/a.txt':'new'};
 for(const [path,bytes]of Object.entries(files))await put(bundle,path,bytes);
 await put(bundle,'.openspec-kit/templates/agents-block.md',block);
 const incoming=manifest(Object.entries(files).map(([path,bytes])=>({path,source:path,type:'regular-file',sha256:digest(bytes),executable:false})));const manifestBytes=JSON.stringify(incoming);await put(bundle,'release-manifest.json',manifestBytes);
 const archive=join(root,'candidate.tar.gz');createArchive(archive,bundle);const candidate={archive,repository:REPOSITORY,tag:incoming.release.tag,sourceCommit:incoming.release.sourceCommit,bundleSha256:sha256(await readFile(archive)),manifestSha256:digest(manifestBytes)};
 await put(tools,'openspec',`#!/usr/bin/env node
const fs=require('node:fs');if(process.argv.includes('--version'))console.log('1.8.0');else{fs.mkdirSync('.agents/skills/openspec-apply-change',{recursive:true});fs.writeFileSync('.agents/skills/openspec-apply-change/SKILL.md','generated fixture');if(process.env.OSGK_TEST_UNEXPECTED)fs.writeFileSync('unapproved-output','not approved');}
`,true);
 const oldPath=process.env.PATH,oldPaseo=process.env.PASEO_CLI;process.env.PATH=tools+':'+oldPath;process.env.PASEO_CLI=join(tools,'paseo');
 let confirmations=0,result;
 try{
   const declined=await runUpgradeCli({targetRoot:target,action:'install',candidate,env,interaction:{isTTY:true,confirm:async preview=>{assert.match(preview.sequence,/conditional direct/u);assert.equal(preview.hostProfile,hostPath);return 'no';}}});assert.equal(declined.status,'declined');assert.equal(declined.hostProfile,hostPath);assert.equal(existsSync(hostPath),false);assert.equal(git(target,['rev-parse','HEAD']),T);
   process.env.OSGK_TEST_UNEXPECTED='1';let refused;
   try{await runUpgradeCli({targetRoot:target,action:'install',candidate,env,interaction:{isTTY:true,confirm:async preview=>{assert.equal(preview.hostProfile,hostPath);assert.ok(preview.generatedPaths.includes('.agents/skills/openspec-apply-change/SKILL.md'));return 'yes';}}});assert.fail('unexpected output must refuse');}catch(error){refused=error;}finally{delete process.env.OSGK_TEST_UNEXPECTED;}
   assert.equal(refused.code,'unapproved-prepared-path');assert.ok(refused.paths.includes('unapproved-output'));assert.equal(git(remote,['rev-parse','main']),T);t.after(()=>rm(new URL(refused.worktree),{recursive:true,force:true}));assert.equal(existsSync(hostPath),false);
   result=await runUpgradeCli({targetRoot:target,action:'install',candidate,env,interaction:{isTTY:true,confirm:async preview=>{confirmations++;assert.equal(preview.hostProfile,hostPath);assert.ok(preview.paths.includes('.openspec-kit/a.txt'));assert.ok(preview.generatedPaths.includes('.agents/skills/openspec-apply-change/SKILL.md'));return 'yes';}}});
   assert.equal(result.status,'integrated',JSON.stringify(result));assert.equal(confirmations,1);assert.equal(git(remote,['show','main:.agents/skills/openspec-apply-change/SKILL.md']),'generated fixture');
   assert.deepEqual(result.hostProfile,{status:'created',path:hostPath});const seededBytes=await readFile(hostPath);
   const upgradedManifest={...incoming,release:{...incoming.release,tag:'v2.1.0'},managedFiles:incoming.managedFiles.filter(file=>file.path!=='.openspec-kit/a.txt')};
   const upgradeBytes=JSON.stringify(upgradedManifest);await put(bundle,'release-manifest.json',upgradeBytes);const upgradeArchive=join(root,'upgrade.tar.gz');createArchive(upgradeArchive,bundle);
   const upgraded=await runUpgradeCli({targetRoot:target,action:'upgrade',candidate:{...candidate,archive:upgradeArchive,tag:'v2.1.0',manifestSha256:digest(upgradeBytes),bundleSha256:sha256(await readFile(upgradeArchive))},env,interaction:{isTTY:true,confirm:async preview=>{assert.equal(preview.hostProfile,hostPath);assert.ok(preview.removePaths.includes('.openspec-kit/a.txt'));assert.ok(preview.paths.includes('.openspec-kit/a.txt'));return 'yes';}}});
   assert.equal(upgraded.status,'integrated',JSON.stringify(upgraded));assert.deepEqual(upgraded.hostProfile,{status:'exists',path:hostPath});assert.deepEqual(await readFile(hostPath),seededBytes);assert.equal(git(remote,['ls-tree','--name-only','main','.openspec-kit/a.txt']),'');
   // A run that finds the project current seeds a fresh host only when seeding is not prepare-only.
   const currentEnv={XDG_CONFIG_HOME:join(root,'current-home')},currentPath=join(root,'current-home/osgk/model-roles.yaml');
   const current=await runUpgradeCli({targetRoot:target,action:'upgrade',candidate:{...candidate,archive:upgradeArchive,tag:'v2.1.0',manifestSha256:digest(upgradeBytes),bundleSha256:sha256(await readFile(upgradeArchive))},env:currentEnv,publish:true});
   assert.equal(current.status,'already-current',JSON.stringify(current));assert.deepEqual(current.hostProfile,{status:'created',path:currentPath});
   const preparedOnlyEnv={XDG_CONFIG_HOME:join(root,'prepare-home')};
   const preparedOnly=await runUpgradeCli({targetRoot:target,action:'upgrade',candidate:{...candidate,archive:upgradeArchive,tag:'v2.1.0',manifestSha256:digest(upgradeBytes),bundleSha256:sha256(await readFile(upgradeArchive))},prepareOnly:true,env:preparedOnlyEnv,publish:true});
   assert.equal(preparedOnly.hostProfile,undefined);assert.equal(existsSync(join(root,'prepare-home/osgk/model-roles.yaml')),false);

 }finally{process.env.PATH=oldPath;if(oldPaseo===undefined)delete process.env.PASEO_CLI;else process.env.PASEO_CLI=oldPaseo;}
 assert.equal(result.status,'integrated',JSON.stringify(result));assert.equal(confirmations,1);assert.equal(result.cleanup.candidates[0].local,'removed');assert.equal(git(target,['rev-parse','HEAD']),T);assert.equal(git(remote,['show','main:project.txt']),'preserve');
});
