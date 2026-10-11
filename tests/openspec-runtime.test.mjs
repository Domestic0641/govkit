import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, cpSync, writeFileSync, readFileSync, rmSync, symlinkSync, realpathSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { invokeJson } from '../.openspec-kit/lib/governance-qualification/suppliers.mjs';
import { windowsStore } from '../.openspec-kit/lib/openspec-runtime/windows-store.mjs';
import { runtimeMetadata, qualifyGeneration, runRuntime, spawnRuntime, privateStore, preparedRuntime, storeRoot, digest } from '../.openspec-kit/lib/openspec-runtime/index.mjs';

// Synthetic metadata/transport only: actual npm package behavior is delivery evidence.
function fixture(fn) {
  const root = mkdtempSync(join(tmpdir(), 'osgk-runtime-test-'));
  try {
    const config = join(root, '.openspec-kit/config');
    mkdirSync(config, { recursive: true });
    cpSync(resolve('.openspec-kit/config/openspec-runtimes'), join(config, 'openspec-runtimes'), { recursive: true });
    // Synthetic host metadata enables transport checks, not shipping qualification.
    const descriptorPath = join(config, 'openspec-runtimes/1.8.0/descriptor.json');
    const descriptor = JSON.parse(readFileSync(descriptorPath));
    descriptor.platforms = [process.platform];
    writeFileSync(descriptorPath, JSON.stringify(descriptor) + '\n');
    const contract = { contractRevision: 'openspec-shared-v1', requiredOpenSpecVersion: '1.8.0', runtimeDescriptor: 'openspec-runtimes/1.8.0/descriptor.json' };
    writeFileSync(join(config, 'openspec-compatibility.json'), JSON.stringify(contract));
    return fn({ root, config, contract });
  } finally { rmSync(root, { recursive: true, force: true }); }
}
test('known legacy contract remains legacy and malformed new identity refuses', () => {
  assert.equal(runtimeMetadata('.', { contractRevision: 'openspec-1.8-v1' }), null);
  assert.throws(() => runtimeMetadata('.', null), /runtime_contract_invalid/);
  assert.throws(() => runtimeMetadata('.', { contractRevision: 'unknown' }), /runtime_contract_invalid/);
  assert.throws(() => runtimeMetadata('.', { contractRevision: 'openspec-1.8-v1', runtimeDescriptor: 'unexpected' }), /runtime_contract_invalid/);
  assert.throws(() => runtimeMetadata('.', { contractRevision: 'openspec-shared-v1', requiredOpenSpecVersion: '1.8.0' }), /runtime_path_invalid/);
});
test('descriptor exact pin and LF digests refuse disagreement', () => fixture(({ root, config, contract }) => {
  assert.match(runtimeMetadata(root).generation, /^1\.8\.0-[a-f0-9]{64}$/);
  assert.throws(() => runtimeMetadata(root, { ...contract, requiredOpenSpecVersion: '1.14.1' }), /descriptor_mismatch/);
  const path = join(config, 'openspec-runtimes/1.8.0/package.json');
  writeFileSync(path, readFileSync(path, 'utf8').replace(/\n/g, '\r\n'));
  assert.throws(() => runtimeMetadata(root), /digest_mismatch/);
}));
test('qualified generation requires exact receipt and contained CLI', () => fixture(({ root, config }) => {
  const meta = runtimeMetadata(root), generation = join(root, 'generation');
  cpSync(join(config, 'openspec-runtimes/1.8.0'), generation, { recursive: true });
  const pkg = join(generation, 'node_modules/@fission-ai/openspec');
  mkdirSync(pkg, { recursive: true });
  writeFileSync(join(pkg, 'package.json'), JSON.stringify({ name: '@fission-ai/openspec', version: '1.8.0', engines: { node: '>=20.19.0' }, bin: { openspec: 'cli.js' } }));
  writeFileSync(join(pkg, 'cli.js'), 'console.log(JSON.stringify(process.argv.slice(2)))');
  const original = readFileSync(join(pkg, 'package.json'), 'utf8');
  writeFileSync(join(pkg, 'package.json'), original.replace('1.8.0', '1.14.1'));
  assert.throws(() => qualifyGeneration(generation, meta, { receipt: false }), /package_mismatch/);
  writeFileSync(join(pkg, 'package.json'), original.replace('cli.js', '../escape.js'));
  assert.throws(() => qualifyGeneration(generation, meta, { receipt: false }), /path_escape/);
  writeFileSync(join(pkg, 'package.json'), original);
  assert.throws(() => qualifyGeneration(generation, meta), /ENOENT|unavailable/);
  const identity = qualifyGeneration(generation, meta, { receipt: false });
  writeFileSync(join(generation, 'receipt.json'), JSON.stringify({ schemaVersion: 1, generation: identity.generation, descriptorDigest: meta.descriptorDigest, packageDigest: identity.packageDigest, cliDigest: identity.cliDigest }));
  assert.equal(qualifyGeneration(generation, meta).version, '1.8.0');
  const result = runRuntime({ ...identity, cwd: root }, ['space value', 'Unicode-é']);
  assert.equal(result.status, 0); assert.deepEqual(JSON.parse(result.stdout), ['space value', 'Unicode-é']);
  writeFileSync(join(pkg, 'cli.js'), 'modified');
  assert.throws(() => qualifyGeneration(generation, meta), /receipt_mismatch/);
}));
test('Windows store ACL rejects another principal without repairing existing access', { skip: process.platform !== 'win32' }, () => {
  const root = mkdtempSync(join(tmpdir(), 'osgk-runtime-acl-'));
  try {
    windowsStore(root, { initialize: true });
    windowsStore(root);
    assert.equal(privateStore(root), realpathSync.native(root));
    const unavailable = spawnSync(process.execPath, ['--input-type=module', '-e', "const {windowsStore}=await import(process.argv[1]); process.env.SystemRoot=process.argv[2]; try { windowsStore(process.argv[2]); process.exitCode=3; } catch(error) { console.log(error.code); }", new URL('../.openspec-kit/lib/openspec-runtime/windows-store.mjs', import.meta.url).href, root], { encoding: 'utf8' });
    assert.equal(unavailable.status, 0, unavailable.stderr);
    assert.equal(unavailable.stdout.trim(), 'runtime_store_not_private');
    windowsStore(root); // Unavailable inspection did not alter the known-good ACL.
    const result = spawnSync(join(process.env.SystemRoot, 'System32/icacls.exe'), [root, '/grant', '*S-1-1-0:(RX)'], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    assert.throws(() => windowsStore(root), /runtime_store_not_private/);
    assert.throws(() => windowsStore(root), /runtime_store_not_private/);
  } finally { rmSync(root, { recursive: true, force: true }); }
});
test('preflight consumer rejects exit-zero empty and partial reports', () => {
  for (const output of ['', JSON.stringify({ ok: true }), JSON.stringify({ ok: true, status: 'ready', executable: 'fixture', version: '1.8.0', requiredVersion: '1.8.0' })]) {
    const observed = invokeJson(process.execPath, ['-e', `process.stdout.write(${JSON.stringify(output)})`], { supplier: 'osgk-preflight' });
    assert.equal(observed.status, 1);
    assert.equal(observed.value, null);
    assert.match(observed.raw, /preflight_report_incomplete/);
  }
  const failed = invokeJson(process.execPath, ['-e', 'console.log(JSON.stringify({ ok: true })); process.exitCode = 7;'], { supplier: 'osgk-preflight' });
  assert.equal(failed.status, 7);
  assert.equal(failed.value, null);
});
test('supplier launch failure is a result, not a missing-output exception', () => {
  const observed = invokeJson(join(tmpdir(), 'osgk-does-not-exist'), [], { supplier: 'fixture' });
  assert.equal(observed.status, 1);
  assert.equal(observed.value, null);
  assert.equal(typeof observed.raw, 'string');
});
test('Node runner preserves cwd and failure status and aborts its child', async () => {
  const root = mkdtempSync(join(tmpdir(), 'osgk-runtime-runner-'));
  try {
    const cli = join(root, 'cli.js');
    writeFileSync(cli, "if (process.argv.includes('wait')) { console.log('started'); setInterval(() => {}, 1000); } else { console.log(process.cwd()); process.exitCode=7; }");
    const runtime = { node: process.execPath, cli, cwd: root };
    const result = runRuntime(runtime, []);
    assert.equal(result.status, 7);
    assert.equal(realpathSync.native(result.stdout.trim()), realpathSync.native(root));
    const controller = new AbortController();
    const child = spawnRuntime(runtime, ['wait'], { signal: controller.signal });
    const closed = new Promise((resolve, reject) => {
      child.on('error', error => { if (error.name !== 'AbortError') reject(error); });
      child.on('close', (code, signal) => resolve({ code, signal }));
    });
    child.stdout.once('data', () => controller.abort());
    const timer = setTimeout(() => controller.abort(), 5000);
    try { const terminal = await closed; assert.notEqual(terminal.code, 0); }
    finally { clearTimeout(timer); }
  } finally { rmSync(root, { recursive: true, force: true }); }
});
test('generation directory link cannot escape the private store', () => fixture(({ root }) => {
  const metadata = runtimeMetadata(root), outside = join(root, 'outside');
  const env = { ...process.env, LOCALAPPDATA: join(root, 'data'), XDG_DATA_HOME: join(root, 'data') };
  const store = storeRoot(env);
  mkdirSync(store, { recursive: true, mode: 0o700 });
  if (process.platform === 'win32') windowsStore(store, { initialize: true });
  mkdirSync(outside);
  symlinkSync(outside, join(store, metadata.generation), process.platform === 'win32' ? 'junction' : 'dir');
  assert.throws(() => preparedRuntime(metadata, env), /path_escape/);
}));
test('descriptor directory link cannot escape configuration root', () => fixture(({ root, config, contract }) => {
  const outside = join(root, 'outside');
  cpSync(join(config, 'openspec-runtimes/1.8.0'), outside, { recursive: true });
  symlinkSync(outside, join(config, 'escape'), process.platform === 'win32' ? 'junction' : 'dir');
  assert.throws(() => runtimeMetadata(root, { ...contract, runtimeDescriptor: 'escape/descriptor.json' }), /path_escape/);
}));
test('descriptor symlink cannot escape configuration root', { skip: process.platform !== 'linux' }, () => fixture(({ root, config, contract }) => {
  const outside = join(root, 'outside.json'); writeFileSync(outside, '{}');
  symlinkSync(outside, join(config, 'escape.json'));
  assert.throws(() => runtimeMetadata(root, { ...contract, runtimeDescriptor: 'escape.json' }), /path_escape/);
}));
