import { createHash } from 'node:crypto';
import { readFileSync, realpathSync, statSync } from 'node:fs';
import { resolve, join, dirname, relative, isAbsolute } from 'node:path';
import { homedir } from 'node:os';
import { execFileSync, spawnSync, spawn } from 'node:child_process';
import { windowsStore } from './windows-store.mjs';

export const SHARED_CONTRACT = 'openspec-shared-v1';
export const digest = bytes => createHash('sha256').update(bytes).digest('hex');
export function refuse(code, detail) {
  const error = new Error(`${code}: ${detail}. Prepare the exact generation explicitly; no fallback or download is permitted.`);
  error.code = code;
  throw error;
}
export function readJson(path) {
  try { return JSON.parse(readFileSync(path, 'utf8')); }
  catch (error) { refuse('runtime_metadata_unavailable', `${path}: ${error.message}`); }
}
const canonicalPath = path => realpathSync.native(path);
function contained(parent, child) {
  const suffix = relative(parent, child);
  if (suffix.startsWith('..') || isAbsolute(suffix)) refuse('runtime_path_escape', child);
  return child;
}
function inside(parent, name) {
  if (typeof name !== 'string' || !name) refuse('runtime_path_invalid', String(name));
  try { return contained(canonicalPath(parent), canonicalPath(contained(parent, resolve(parent, name)))); }
  catch (error) {
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR') refuse('runtime_resource_unavailable', resolve(parent, name));
    throw error;
  }
}
export function projectRoot(cwd = process.cwd()) {
  try { return canonicalPath(execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd, encoding: 'utf8', env: process.env }).trim()); }
  catch (error) { refuse('runtime_project_unqualified', `${cwd}: ${error.message}`); }
}
export function storeRoot(env = process.env, platform = process.platform) {
  const base = platform === 'win32' ? env.LOCALAPPDATA : env.XDG_DATA_HOME || join(homedir(), '.local/share');
  if (!base || !isAbsolute(base)) refuse('runtime_store_invalid', 'absolute user data location required');
  return join(base, 'osgk', 'rt');
}
export function privateStore(path) {
  let s;
  try { s = statSync(path); }
  catch (error) {
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR') refuse('runtime_store_unavailable', path);
    throw error;
  }
  if (!s.isDirectory()) refuse('runtime_store_not_private', path);
  if (process.platform === 'win32') windowsStore(path);
  else if (process.platform === 'linux') {
    if (s.uid !== process.getuid() || (s.mode & 0o077)) refuse('runtime_store_not_private', path);
  } else refuse('runtime_host_unqualified', process.platform);
  return canonicalPath(path);
}
export function runtimeMetadata(contractRoot, contract = readJson(join(contractRoot, '.openspec-kit/config/openspec-compatibility.json'))) {
  if (!contract || typeof contract !== 'object' || Array.isArray(contract)) refuse('runtime_contract_invalid', 'object contract required');
  if (contract.contractRevision !== SHARED_CONTRACT) {
    if (contract.runtimeDescriptor !== undefined || !/^openspec-1\.8-v1$/.test(contract.contractRevision)) refuse('runtime_contract_invalid', contract.contractRevision);
    return null;
  }
  const configDir = join(contractRoot, '.openspec-kit/config');
  const descriptorPath = inside(configDir, contract.runtimeDescriptor);
  const descriptor = readJson(descriptorPath);
  if (!descriptor || Array.isArray(descriptor) || descriptor.schemaVersion !== 1 || descriptor.package !== '@fission-ai/openspec' || descriptor.version !== contract.requiredOpenSpecVersion || !/^\d+\.\d+\.\d+$/.test(descriptor.version)) refuse('runtime_descriptor_mismatch', descriptorPath);
  if (!Array.isArray(descriptor.platforms) || !descriptor.platforms.includes(process.platform)) refuse('runtime_host_unqualified', process.platform);
  if (descriptor.nodeEngine !== '>=20.19.0' || Number(process.versions.node.split('.')[0]) < 20 || (Number(process.versions.node.split('.')[0]) === 20 && Number(process.versions.node.split('.')[1]) < 19)) refuse('runtime_node_incompatible', process.versions.node);
  const dir = dirname(descriptorPath);
  const manifestPath = inside(dir, descriptor.manifest), lockPath = inside(dir, descriptor.lock);
  for (const [path, expected] of [[manifestPath, descriptor.manifestSha256], [lockPath, descriptor.lockSha256]]) {
    const bytes = readFileSync(path);
    if (bytes.includes(13) || digest(bytes) !== expected) refuse('runtime_metadata_digest_mismatch', path);
  }
  const manifest = readJson(manifestPath), lock = readJson(lockPath);
  if (manifest?.dependencies?.['@fission-ai/openspec'] !== descriptor.version || lock?.packages?.['']?.dependencies?.['@fission-ai/openspec'] !== descriptor.version || lock?.packages?.['node_modules/@fission-ai/openspec']?.version !== descriptor.version) refuse('runtime_lock_mismatch', lockPath);
  const generation = `${descriptor.version}-${digest(`${descriptor.manifestSha256}:${descriptor.lockSha256}`)}`;
  return { descriptor, descriptorPath, descriptorDigest: digest(readFileSync(descriptorPath)), manifestPath, lockPath, generation };
}
export function qualifyGeneration(directory, metadata, { receipt = true } = {}) {
  const base = canonicalPath(directory);
  for (const [name, expected] of [['package.json', metadata.descriptor.manifestSha256], ['package-lock.json', metadata.descriptor.lockSha256]]) {
    if (digest(readFileSync(inside(base, name))) !== expected) refuse('runtime_generation_metadata_mismatch', name);
  }
  const packagePath = inside(base, 'node_modules/@fission-ai/openspec/package.json');
  const pkg = readJson(packagePath);
  if (!pkg || pkg.name !== metadata.descriptor.package || pkg.version !== metadata.descriptor.version || pkg.engines?.node !== metadata.descriptor.nodeEngine || typeof pkg.bin?.openspec !== 'string') refuse('runtime_package_mismatch', packagePath);
  const cli = inside(dirname(packagePath), pkg.bin.openspec);
  const packageDigest = digest(readFileSync(packagePath));
  if (receipt) {
    const recorded = readJson(inside(base, 'receipt.json'));
    if (!recorded || recorded.schemaVersion !== 1 || recorded.generation !== metadata.generation || recorded.descriptorDigest !== metadata.descriptorDigest || recorded.packageDigest !== packageDigest || recorded.cliDigest !== digest(readFileSync(cli))) refuse('runtime_receipt_mismatch', directory);
  }
  return { cli, packagePath, packageDigest, cliDigest: digest(readFileSync(cli)), node: canonicalPath(process.execPath), version: pkg.version, generation: metadata.generation, descriptorDigest: metadata.descriptorDigest };
}
export function preparedRuntime(metadata, env = process.env) {
  const store = privateStore(storeRoot(env));
  const directory = inside(store, metadata.generation);
  return { ...qualifyGeneration(directory, metadata), directory };
}
export function resolveRuntime({ cwd = process.cwd(), root, contractRoot, env = process.env } = {}) {
  const inspected = root ? canonicalPath(root) : projectRoot(cwd);
  const metadata = runtimeMetadata(contractRoot || inspected);
  if (!metadata) return null;
  const target = projectRoot(inspected);
  if (target !== inspected && root) refuse('runtime_root_mismatch', inspected);
  return { ...preparedRuntime(metadata, env), projectRoot: target, cwd: root ? inspected : cwd };
}
export function runRuntime(runtime, args, options = {}) {
  return spawnSync(runtime.node, [runtime.cli, ...args], { cwd: options.cwd || runtime.cwd, encoding: 'utf8', ...options, env: { ...(options.env || process.env), OPENSPEC_TELEMETRY: '0', DO_NOT_TRACK: '1', NO_UPDATE_NOTIFIER: '1' } });
}
export function spawnRuntime(runtime, args, options = {}) {
  return spawn(runtime.node, [runtime.cli, ...args], { cwd: runtime.cwd, ...options, env: { ...(options.env || process.env), OPENSPEC_TELEMETRY: '0', DO_NOT_TRACK: '1', NO_UPDATE_NOTIFIER: '1' } });
}
