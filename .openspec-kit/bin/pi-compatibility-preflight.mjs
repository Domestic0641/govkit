#!/usr/bin/env node
import { readFile, readdir, lstat, realpath } from 'node:fs/promises';
import { homedir } from 'node:os';
import { resolve, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { findExecutable, spawnPortableCommand } from './openspec-preflight.mjs';
import { MINIMUM_PI_VERSION, isSupportedPiVersion } from '../lib/pi-version.mjs';
import { BUNDLED_ENTRY, BUNDLED_SOURCE, inspectBundledSource } from '../lib/pi-bundled-source.mjs';

const LEGACY_SOURCE = /^(?:git:)?(?:github\.com\/|https:\/\/github\.com\/|git@github\.com:|ssh:\/\/git@github\.com\/)Domestic0641\/openspec-governance-kit(?:\.git)?(?:@[^\s]+)?$/u;
const legacyPath = value => typeof value === 'string' && (/(?:^|[/\\])osgk\.(?:ts|js|mjs|cjs)$/iu.test(value) || value.replaceAll('\\', '/').includes('.openspec-kit/pi/package/extensions'));

async function settingsAt(path) {
  try {
    const value = JSON.parse(await readFile(path, 'utf8'));
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('invalid settings');
    for (const key of ['packages', 'extensions']) if (value[key] !== undefined && !Array.isArray(value[key])) throw new Error('invalid selections');
    return { value };
  } catch (error) {
    return error.code === 'ENOENT' ? { value: {} } : { value: {}, uncertain: 'settings-unreadable-or-malformed' };
  }
}

// Bounded read-only inventory of the designated Pi configuration, not a resolver
// or census of private projects, running sessions, arbitrary aliases or launch flags.
export async function inspectLegacyPiSelections({ cwd, agentDir = process.env.PI_CODING_AGENT_DIR ?? join(homedir(), '.pi', 'agent') }) {
  cwd = resolve(cwd); agentDir = resolve(agentDir);
  const paths = { global: join(agentDir, 'settings.json'), project: join(cwd, '.pi', 'settings.json') };
  const global = await settingsAt(paths.global), project = await settingsAt(paths.project);
  const entries = [], uncertain = [];
  for (const [scope, settings] of [['global', global], ['project', project]]) {
    if (settings.uncertain) uncertain.push({ path: paths[scope], reason: settings.uncertain });
    for (const pkg of settings.value.packages ?? []) {
      const source = typeof pkg === 'string' ? pkg : pkg?.source;
      if (typeof source !== 'string') { uncertain.push({ path: paths[scope], reason: 'package-selection-malformed' }); continue; }
      if (!LEGACY_SOURCE.test(source)) continue;
      const delta = scope === 'project' && typeof pkg === 'object' && pkg.autoload === false;
      // Native Pi identity for Git deltas is host/repository, not the selected ref.
      const base = (global.value.packages ?? []).find(item => LEGACY_SOURCE.test(typeof item === 'string' ? item : item?.source ?? ''));
      const clonePath = join((delta && base) || scope === 'global' ? agentDir : join(cwd, '.pi'), 'git', 'github.com', 'Domestic0641', 'openspec-governance-kit');
      let clonePresence = 'absent';
      try { const info = await lstat(clonePath); clonePresence = info.isDirectory() && !info.isSymbolicLink() ? 'directory-present-unverified-ref' : 'unsafe-or-aliased'; }
      catch (error) { if (error.code !== 'ENOENT') clonePresence = 'indeterminate'; }
      if (typeof pkg === 'object' && pkg.extensions !== undefined && !Array.isArray(pkg.extensions)) uncertain.push({path:paths[scope],reason:'package-filter-malformed'});
      entries.push({ scope, source, expectedConventionalClonePath: clonePath, clonePresence, kind: delta ? (base ? 'global-base-dependent-filter' : 'orphan-project-package-selection') : 'legacy-package-selection',
        filters: typeof pkg === 'object' ? pkg.extensions ?? null : null,
        activity: delta ? (base ? 'filtered-effect-requires-resource-qualification' : 'may-acquire-project-package') : 'potential-legacy-selection',
        disposition: delta ? 'remove-or-replace-approved-dependent-declaration-before-startup-after-global-removal' : 'inventory-dependents-before-approved-cutover' });
    }
    for (const path of settings.value.extensions ?? []) {
      if (typeof path !== 'string') { uncertain.push({ path: paths[scope], reason: 'extension-selection-malformed' }); continue; }
      const resolved = resolve(scope === 'global' ? agentDir : join(cwd, '.pi'), path);
      if (scope === 'project' && resolved === resolve(cwd, BUNDLED_ENTRY)) {
        entries.push({ scope, selector: path, path: resolved, kind: 'duplicate-explicit-bundled-entry', disposition: 'qualify-explicit-selection-and-remove-only-approved-duplicate-selector' });
      } else if (legacyPath(path)) entries.push({ scope, selector: path, path: resolved, kind: 'legacy-direct-extension', disposition: 'establish-ownership-and-dependents-before-approved-path-disposition' });
    }
  }
  try {
    for (const name of await readdir(join(agentDir, 'extensions'))) {
      if (legacyPath(name)) entries.push({ scope: 'global', path: join(agentDir, 'extensions', name), kind: 'known-global-discovery-risk', disposition: 'establish-ownership-and-dependents-before-approved-resource-disposition' });
    }
  } catch (error) { if (error.code !== 'ENOENT') uncertain.push({ path: join(agentDir, 'extensions'), reason: 'global-extension-directory-unreadable' }); }
  const trustPath = join(agentDir, 'trust.json');
  let configuredTrust = { status: 'unobserved', path: trustPath };
  try {
    const trust = JSON.parse((await readFile(trustPath, 'utf8')).replace(/^\uFEFF/u, ''));
    if (!trust || typeof trust !== 'object' || Array.isArray(trust)) throw new Error('invalid trust');
    if (Object.values(trust).some(value => value !== true && value !== false && value !== null)) throw new Error('invalid trust');
    configuredTrust = { status: 'configured-no-applicable-decision', path: trustPath };
    let path = await realpath(cwd);
    while (true) {
      if (typeof trust[path] === 'boolean') { configuredTrust = { status: 'configured-only', path: trustPath, matchedRoot: path, decision: trust[path] }; break; }
      const parent = resolve(path, '..'); if (parent === path) break; path = parent;
    }
  } catch (error) { if (error.code !== 'ENOENT') configuredTrust = { status: 'indeterminate', path: trustPath }; }
  return { cwd, agentDir, settingsPaths: paths, configuredTrust, entries, uncertain, launchInheritance: 'unobserved',
    limitations: ['no-live-loading-or-session-inventory', 'unknown-aliases-and-launch-selections-not-qualified', 'dependent-projects-require-owner-designated-inventory', 'clone-ref-and-effective-resource-filters-not-resolved'] };
}

export async function inspectPiCompatibility({ cwd = process.cwd(), agentDir, run = spawnSync, resolvePi = findExecutable, runResolved = spawnPortableCommand } = {}) {
  cwd = resolve(cwd);
  let protocol;
  try { protocol = JSON.parse(await readFile(resolve(cwd, '.openspec-kit/config/pi-isolated-review-protocol.json'), 'utf8')); }
  catch { return result('indeterminate', null, 'compatible-osgk-protocol-unavailable', cwd); }
  if (protocol?.schema !== 'osgk-pi-isolated-review-protocol/v4' || protocol.contractRevision !== 'osgk-bundled-review-v4'
    || protocol.extension?.entry !== BUNDLED_ENTRY || protocol.extension?.source !== BUNDLED_SOURCE || protocol.plugin !== undefined
    || protocol.minimumPiVersion !== MINIMUM_PI_VERSION || protocol.piVersion !== undefined || protocol.provider !== 'openai-codex' || JSON.stringify(protocol.profiles) !== JSON.stringify(['stage-1-reviewer'])) {
    return result('indeterminate', protocol, 'compatible-osgk-protocol-invalid', cwd);
  }
  let command = 'pi', versionRun = run(command, ['--version'], { cwd, encoding: 'utf8' });
  if (versionRun.error?.code === 'ENOENT') {
    command = await resolvePi('pi');
    if (!command) return result('skipped', protocol, 'pi-unavailable', cwd);
    versionRun = runResolved(command, ['--version'], { cwd });
  }
  if (versionRun.status !== 0) return result('indeterminate', protocol, 'pi-version-unavailable', cwd);
  const piVersion = String(versionRun.stdout ?? '').trim();
  if (!isSupportedPiVersion(piVersion)) return result('indeterminate', protocol, 'pi-version-ineligible', cwd, piVersion);
  let sourceIdentity;
  try { sourceIdentity = await inspectBundledSource(cwd); }
  catch (error) { return result('indeterminate', protocol, error.code === 'ENOENT' ? 'bundled-resource-missing' : error.message, cwd, piVersion); }
  const legacy = await inspectLegacyPiSelections({ cwd, agentDir });
  const value = result(legacy.uncertain.length ? 'indeterminate' : legacy.entries.length ? 'action-required' : 'prepared', protocol,
    legacy.uncertain.length ? 'effective-selection-indeterminate' : legacy.entries.length ? 'legacy-selection-requires-disposition' : 'actual-loading-unobserved', cwd, piVersion);
  return { ...value, sourceIdentity, legacy, projectClassification: sourceIdentity.kind === 'source-development' ? 'source-worktree-requiring-host-qualification' : 'bundled-prepared-project',
    remainingInventory: ['designated-unrelated-projects', 'projects-needing-kit-upgrade', 'known-global-dependents', 'unknown-unsupported-configurations', 'trust-and-session-state'] };
}

function result(status, protocol, reason, cwd, piVersion = null) {
  return { schema: 'osgk-pi-compatibility-preflight/v3', status, reason, piVersion, minimumPiVersion: protocol?.minimumPiVersion ?? null,
    protocolRevision: protocol?.contractRevision ?? null, cwd, intended: protocol?.extension ?? null,
    loading: 'unobserved', trust: 'unobserved', nativeIntegration: 'unobserved', instruction: null,
    transitionGuide: '.openspec-kit/docs/pi-integration-agent.md' };
}

export function renderPiCompatibility(value) {
  if (value.status === 'skipped') return 'Pi extension check skipped: Pi is unavailable. Automatic integration is unqualified.';
  if (value.status === 'prepared') return 'Pi extension bundled source is prepared; actual loading, trust and native integration remain unobserved. Follow the agent integration guide to qualify startup.';
  if (value.status === 'action-required') return 'Pi extension bundled source is prepared, but identified legacy selections need bounded disposition before trusted startup. Follow the canonical legacy transition; this check changes no packages, settings, trust or sessions.';
  return `Pi extension compatibility could not be determined: ${value.reason ?? 'unknown'}. No package action or loaded-state claim is made.`;
}

export function formatPiCompatibility(value, { structured = false } = {}) { return structured ? JSON.stringify(value, null, 2) : renderPiCompatibility(value); }

async function main() {
  const args = process.argv.slice(2); let cwd = process.cwd(), agentDir, structured = false;
  for (let index = 0; index < args.length; index++) {
    if (args[index] === '--json') structured = true;
    else if (args[index] === '--cwd' && args[index + 1]) cwd = resolve(args[++index]);
    else if (args[index] === '--agent-dir' && args[index + 1]) agentDir = resolve(args[++index]);
    else throw new Error('usage: pi-compatibility-preflight.mjs [--json] [--cwd <project>] [--agent-dir <Pi-agent-directory>]');
  }
  const value = await inspectPiCompatibility({ cwd, agentDir });
  process.stdout.write(`${formatPiCompatibility(value, { structured })}\n`);
  process.exitCode = ['prepared', 'skipped'].includes(value.status) ? 0 : 1;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => { process.stderr.write(`${error.message}\n`); process.exitCode = 1; });
}
