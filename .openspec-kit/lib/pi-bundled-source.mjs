import { readFile, realpath, lstat } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';

export const BUNDLED_ENTRY = '.pi/extensions/osgk.ts';
export const BUNDLED_SOURCE = '.openspec-kit/pi/package/extensions/index.ts';
export const BUNDLED_PROTOCOL = '.openspec-kit/config/pi-isolated-review-protocol.json';
const VERSION_GUARD = '.openspec-kit/lib/pi-version.mjs';
const SOURCE_GUARD = '.openspec-kit/lib/pi-bundled-source.mjs';
const ENTRY_TEXT = 'export { default } from "../../.openspec-kit/pi/package/extensions/index.ts";\n';

// Finite intended-source qualification, not trust, package resolution or a
// receipt that a running session loaded these resources.
export async function inspectBundledSource(cwd) {
  const root = await realpath(cwd);
  for (const path of [BUNDLED_ENTRY, BUNDLED_SOURCE, BUNDLED_PROTOCOL, SOURCE_GUARD, VERSION_GUARD]) {
    let current = root;
    const parts = path.split('/');
    for (let index = 0; index < parts.length; index++) {
      current = resolve(current, parts[index]);
      const info = await lstat(current);
      if (info.isSymbolicLink() || (index === parts.length - 1 ? !info.isFile() : !info.isDirectory())) {
        throw new Error(`bundled-resource-type-invalid:${path}`);
      }
    }
  }
  if ((await readFile(resolve(root, BUNDLED_ENTRY), 'utf8')).replaceAll('\r\n', '\n') !== ENTRY_TEXT) {
    throw new Error('bundled-entry-target-invalid');
  }

  const statePath = resolve(root, '.openspec-kit/install-state.json');
  let state;
  try {
    const info = await lstat(statePath);
    if (!info.isFile() || info.isSymbolicLink()) throw new Error('installed-state-invalid');
    state = JSON.parse(await readFile(statePath, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  if (state !== undefined) {
    // Reuse the ordinary verifier, including all managed hashes/modes and AGENTS.
    const { recognizeCurrentState } = await import('../bin/osgk-updater.mjs');
    const recognized = await recognizeCurrentState(root, state);
    if (recognized.status !== 'recognized') throw new Error('bundled-managed-drift');
    for (const path of [BUNDLED_ENTRY, BUNDLED_SOURCE, BUNDLED_PROTOCOL, SOURCE_GUARD, VERSION_GUARD]) {
      if (!recognized.state.managedFiles.some((entry) => entry.path === path)) {
        throw new Error(`bundled-resource-unmanaged:${path}`);
      }
    }
    return { kind: 'installed-consumer', release: recognized.state.release, loading: 'unobserved' };
  }

  // A missing consumer state is not a bypass. Only the exact canonical source
  // repository, at its Git root with tracked implementation/support, qualifies.
  const git = (...args) => execFileSync('git', ['-C', root, ...args], { encoding: 'utf8', timeout: 10_000, stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  if (await realpath(git('rev-parse', '--show-toplevel')) !== root) throw new Error('source-checkout-root-mismatch');
  const origin = git('remote', 'get-url', 'origin');
  if (!['https://github.com/Domestic0641/openspec-governance-kit', 'https://github.com/Domestic0641/openspec-governance-kit.git', 'git@github.com:Domestic0641/openspec-governance-kit.git'].includes(origin)) {
    throw new Error('source-checkout-identity-unqualified');
  }
  const manifest = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  if (manifest.name !== 'openspec-governance-kit' || manifest.private !== true || manifest.pi !== undefined || manifest.dependencies?.['pi-web-access'] !== undefined) {
    throw new Error('source-checkout-metadata-invalid');
  }
  git('ls-files', '--error-unmatch', 'package.json', BUNDLED_SOURCE, BUNDLED_PROTOCOL, VERSION_GUARD, 'scripts/osgk-release-bundle.mjs');
  return { kind: 'source-development', checkpoint: git('rev-parse', 'HEAD'), loading: 'unobserved', release: null };
}
