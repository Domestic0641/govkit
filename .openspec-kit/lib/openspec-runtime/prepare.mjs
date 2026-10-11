import { mkdirSync, copyFileSync, writeFileSync, renameSync, rmSync, existsSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { runtimeMetadata, storeRoot, privateStore, qualifyGeneration, refuse } from './index.mjs';
import { windowsStore } from './windows-store.mjs';
import { spawnPortableCommand, findExecutable } from '../../bin/openspec-preflight.mjs';

// Called only by explicit preparation, never by resolution or the updater.
export async function prepareRuntime({ contractRoot, env = process.env, approved = false }) {
  if (!approved) refuse('runtime_preparation_approval_required', 'authorize disclosed package/store/cache effects before using --approve');
  const metadata = runtimeMetadata(contractRoot);
  if (!metadata) refuse('runtime_preparation_legacy_contract', contractRoot);
  const requestedStore = storeRoot(env);
  mkdirSync(join(requestedStore, '..'), { recursive: true, mode: 0o700 });
  let created = false;
  try { mkdirSync(requestedStore, { mode: 0o700 }); created = true; }
  catch (error) { if (error.code !== 'EEXIST') throw error; }
  if (created && process.platform === 'win32') windowsStore(requestedStore, { initialize: true });
  const store = privateStore(requestedStore);
  const destination = join(store, metadata.generation);
  if (existsSync(destination)) {
    if (realpathSync(destination) !== destination) refuse('runtime_path_escape', destination);
    return qualifyGeneration(destination, metadata);
  }
  const writer = join(store, `${metadata.generation}.writer`);
  try { mkdirSync(writer, { mode: 0o700 }); }
  catch (error) { if (error.code === 'EEXIST') refuse('runtime_writer_busy', `${writer}; verify writer termination before separately approved exact staging recovery`); throw error; }
  const staging = join(store, `${metadata.generation}.staging-${randomUUID()}`);
  try {
    mkdirSync(staging, { mode: 0o700 });
    writeFileSync(join(writer, 'owner.json'), JSON.stringify({ pid: process.pid, staging }) + '\n', { mode: 0o600 });
    copyFileSync(metadata.manifestPath, join(staging, 'package.json'));
    copyFileSync(metadata.lockPath, join(staging, 'package-lock.json'));
    const npm = await findExecutable(process.platform === 'win32' ? 'npm.cmd' : 'npm', { env });
    if (!npm) refuse('runtime_preparation_npm_missing', staging);
    const installed = spawnPortableCommand(npm, ['ci', '--ignore-scripts', '--no-audit', '--no-fund'], { cwd: staging, env: { ...env, npm_config_update_notifier: 'false' } });
    if (installed.error || installed.status !== 0) refuse('runtime_preparation_failed', `${staging}: ${installed.error?.message || installed.stderr}`);
    const identity = qualifyGeneration(staging, metadata, { receipt: false });
    for (const args of [['--version'], ['status', '--help']]) {
      const result = spawnSync(identity.node, [identity.cli, ...args], { cwd: staging, env: { ...env, OPENSPEC_TELEMETRY: '0', DO_NOT_TRACK: '1', NO_UPDATE_NOTIFIER: '1' }, encoding: 'utf8' });
      if (result.error || result.status !== 0 || (args[0] === '--version' && result.stdout.trim() !== identity.version) || (args[0] === 'status' && !result.stdout.includes('Usage: openspec status'))) refuse('runtime_preparation_cli_failed', staging);
    }
    writeFileSync(join(staging, 'receipt.json'), JSON.stringify({ schemaVersion: 1, generation: identity.generation, descriptorDigest: identity.descriptorDigest, packageDigest: identity.packageDigest, cliDigest: identity.cliDigest }) + '\n', { mode: 0o600 });
    qualifyGeneration(staging, metadata);
    renameSync(staging, destination);
    return qualifyGeneration(destination, metadata);
  } finally {
    // Failed staging is retained for disclosed exact recovery; never delete it automatically.
    rmSync(writer, { recursive: true });
  }
}
