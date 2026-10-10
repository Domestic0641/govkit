import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, cpSync, writeFileSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { runtimeMetadata, qualifyGeneration, runRuntime, digest } from '../.openspec-kit/lib/openspec-runtime/index.mjs';

// Synthetic metadata/transport only: actual npm package behavior is delivery evidence.
function fixture(fn) {
  const root = mkdtempSync(join(tmpdir(), 'osgk-runtime-test-'));
  try {
    const config = join(root, '.openspec-kit/config');
    mkdirSync(config, { recursive: true });
    cpSync(resolve('.openspec-kit/config/openspec-runtimes'), join(config, 'openspec-runtimes'), { recursive: true });
    const contract = { contractRevision: 'openspec-shared-v1', requiredOpenSpecVersion: '1.8.0', runtimeDescriptor: 'openspec-runtimes/1.8.0/descriptor.json' };
    writeFileSync(join(config, 'openspec-compatibility.json'), JSON.stringify(contract));
    return fn({ root, config, contract });
  } finally { rmSync(root, { recursive: true, force: true }); }
}
test('known legacy contract remains legacy and malformed new identity refuses', () => {
  assert.equal(runtimeMetadata('.', { contractRevision: 'openspec-1.8-v1' }), null);
  assert.throws(() => runtimeMetadata('.', { contractRevision: 'unknown' }), /runtime_contract_invalid/);
});
test('descriptor exact pin and LF digests refuse disagreement', { skip: process.platform !== 'linux' }, () => fixture(({ root, config, contract }) => {
  assert.match(runtimeMetadata(root).generation, /^1\.8\.0-[a-f0-9]{64}$/);
  assert.throws(() => runtimeMetadata(root, { ...contract, requiredOpenSpecVersion: '1.14.1' }), /descriptor_mismatch/);
  const path = join(config, 'openspec-runtimes/1.8.0/package.json');
  writeFileSync(path, readFileSync(path, 'utf8').replace(/\n/g, '\r\n'));
  assert.throws(() => runtimeMetadata(root), /digest_mismatch/);
}));
test('qualified generation requires exact receipt and contained CLI', { skip: process.platform !== 'linux' }, () => fixture(({ root, config }) => {
  const meta = runtimeMetadata(root), generation = join(root, 'generation');
  cpSync(join(config, 'openspec-runtimes/1.8.0'), generation, { recursive: true });
  const pkg = join(generation, 'node_modules/@fission-ai/openspec');
  mkdirSync(pkg, { recursive: true });
  writeFileSync(join(pkg, 'package.json'), JSON.stringify({ name: '@fission-ai/openspec', version: '1.8.0', engines: { node: '>=20.19.0' }, bin: { openspec: 'cli.js' } }));
  writeFileSync(join(pkg, 'cli.js'), 'console.log(JSON.stringify(process.argv.slice(2)))');
  assert.throws(() => qualifyGeneration(generation, meta), /ENOENT|unavailable/);
  const identity = qualifyGeneration(generation, meta, { receipt: false });
  writeFileSync(join(generation, 'receipt.json'), JSON.stringify({ schemaVersion: 1, generation: identity.generation, descriptorDigest: meta.descriptorDigest, packageDigest: identity.packageDigest, cliDigest: identity.cliDigest }));
  assert.equal(qualifyGeneration(generation, meta).version, '1.8.0');
  const result = runRuntime({ ...identity, cwd: root }, ['space value', 'Unicode-é']);
  assert.equal(result.status, 0); assert.deepEqual(JSON.parse(result.stdout), ['space value', 'Unicode-é']);
  writeFileSync(join(pkg, 'cli.js'), 'modified');
  assert.throws(() => qualifyGeneration(generation, meta), /receipt_mismatch/);
}));
test('descriptor symlink cannot escape configuration root', { skip: process.platform !== 'linux' }, () => fixture(({ root, config, contract }) => {
  const outside = join(root, 'outside.json'); writeFileSync(outside, '{}');
  symlinkSync(outside, join(config, 'escape.json'));
  assert.throws(() => runtimeMetadata(root, { ...contract, runtimeDescriptor: 'escape.json' }), /path_escape/);
}));
