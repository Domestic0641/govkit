import { execFileSync } from 'node:child_process';
import { resolvePaseoLauncher } from '../governed-workspace.mjs';
import { validatePair } from './launch.mjs';
import { lstat, mkdir, readFile as readText, writeFile } from 'node:fs/promises';
import { dirname, isAbsolute, join } from 'node:path';
import { parseReadableYaml, renderReadableYaml } from '../agent-action-runtime/yaml.mjs';

const TIERS = ['default', 'first-line', 'extraordinary'];
const SETTINGS = ['always-ask', 'ask-on-escalation', 'always-external'];
const map = value => value && typeof value === 'object' && !Array.isArray(value);
const text = value => typeof value === 'string' && value.trim().length > 0;

/** Host file path: $XDG_CONFIG_HOME/osgk/model-roles.yaml, else ~/.config/osgk/model-roles.yaml; none on Windows. */
export function hostProfilePath({ env = process.env, platform = process.platform } = {}) {
  if (platform === 'win32') return undefined;
  if (text(env.XDG_CONFIG_HOME) && isAbsolute(env.XDG_CONFIG_HOME)) return join(env.XDG_CONFIG_HOME, 'osgk', 'model-roles.yaml');
  return text(env.HOME) ? join(env.HOME, '.config', 'osgk', 'model-roles.yaml') : undefined;
}

function validateFile(file, overlay = false) {
  if (!map(file) || file.version !== 1 || !map(file.roles)) throw Error('version-or-roles');
  for (const role of Object.values(file.roles)) {
    if (!map(role) || Object.keys(role).some(k => !['workflows', ...TIERS].includes(k))) throw Error('role-or-tier');
    if (role.workflows !== undefined && (!Array.isArray(role.workflows) || !role.workflows.every(text))) throw Error('workflows');
    if (!overlay && !role.default) throw Error('default-tier-missing');
    for (const tier of TIERS) {
      const value = role[tier]; if (value === undefined) continue;
      if (!map(value)) throw Error('tier-value');
      const keys = Object.keys(value);
      if (keys.length === 1 && text(value.role)) continue;
      if (keys.length !== 2 || !text(value.model) || !text(value.thinking)) throw Error('pair-incomplete');
    }
  }
}

const CHANGE_NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** Layered merge, lowest priority first: kit, host, project, change. Each overlay replaces named workflows, tiers and setting whole. */
export async function loadProfiles({ root, change, env = process.env, platform = process.platform, readFile = readText }) {
  const hostPath = hostProfilePath({ env, platform });
  const home = text(env.HOME) ? env.HOME : undefined;
  const shown = path => (home && path.startsWith(`${home}/`) ? `~${path.slice(home.length)}` : path);
  const layers = [{ layer: 'kit', path: join(root, '.openspec-kit/config/model-roles.yaml'), display: '.openspec-kit/config/model-roles.yaml' }];
  if (hostPath) layers.push({ layer: 'host', path: hostPath, display: shown(hostPath), optional: true });
  layers.push({ layer: 'project', path: join(root, '.osgk/model-roles.yaml'), display: '.osgk/model-roles.yaml', optional: true });
  if (typeof change === 'string' && CHANGE_NAME.test(change)) {
    const display = `openspec/changes/${change}/model-roles.yaml`;
    layers.push({ layer: 'change', path: join(root, display), display, optional: true });
  }
  const source = [];
  try {
    const roles = {}; const origins = {}; let setting; let settingLayer;
    for (const { layer, path, display, optional } of layers) {
      let file;
      source.push(display);
      try { file = parseReadableYaml(await readFile(path, 'utf8')); }
      catch (error) {
        if (optional && error.code === 'ENOENT') { source.pop(); continue; }
        throw error;
      }
      validateFile(file, layer !== 'kit');
      if (Object.hasOwn(file, 'launch-approval')) { setting = file['launch-approval']; settingLayer = layer; }
      for (const [name, value] of Object.entries(file.roles)) {
        roles[name] = { ...roles[name], ...structuredClone(value) };
        origins[name] = { ...origins[name], ...Object.fromEntries(Object.keys(value).map(key => [key, layer])) };
      }
    }
    const workflows = new Set();
    for (const role of Object.values(roles)) {
      if (!role.default) throw Error('default-tier-missing');
      for (const workflow of role.workflows ?? []) {
        if (workflows.has(workflow)) throw Error('duplicate-workflow');
        workflows.add(workflow);
      }
    }
    return { usable: true, roles, origins, launchApproval: SETTINGS.includes(setting) ? setting : 'always-ask', launchApprovalLayer: settingLayer, source };
  } catch (error) {
    return { usable: false, roles: {}, launchApproval: 'always-ask', source, reason: `profile-invalid:${error.message}` };
  }
}

const SEED_HEADER = `# OSGK host model roles: applies to every project on this host.
# Created once from the kit defaults; the kit never overwrites it. Edit it freely.
# Layers, highest priority first: a model you name in chat, a change overlay
# (openspec/changes/<name>/model-roles.yaml), a project overlay
# (.osgk/model-roles.yaml), this file, then the kit defaults.
# Each tier you name replaces the lower layer's tier whole. Workflow lists stay with the kit.
# To pick up new kit defaults later, compare this file with
# .openspec-kit/config/model-roles.yaml, or delete it and rerun the OSGK updater.
# Model roles: .openspec-kit/standards/harness-workspaces.md#model-roles
`;

/** Create the host file from the kit defaults when nothing exists there. Never reads, merges or rewrites an existing file. */
export async function seedHostProfile({ kitDefaultsPath, env = process.env, platform = process.platform, readFile = readText } = {}) {
  const path = hostProfilePath({ env, platform });
  if (!path) return { status: 'skipped', reason: platform === 'win32' ? 'windows-unsupported' : 'no-host-path' };
  try {
    if (await lstat(path).then(() => true, error => { if (error.code === 'ENOENT') return false; throw error; })) return { status: 'exists', path };
    const kit = parseReadableYaml(await readFile(kitDefaultsPath, 'utf8')); validateFile(kit);
    const roles = Object.fromEntries(Object.entries(kit.roles).map(([name, { workflows, ...tiers }]) => [name, tiers]));
    const body = renderReadableYaml({ version: 1, ...(Object.hasOwn(kit, 'launch-approval') ? { 'launch-approval': kit['launch-approval'] } : {}), roles });
    await mkdir(dirname(path), { recursive: true, mode: 0o700 });
    await writeFile(path, SEED_HEADER + body, { flag: 'wx', mode: 0o600 });
    return { status: 'created', path };
  } catch (error) {
    if (error.code === 'EEXIST') return { status: 'exists', path };
    return { status: 'failed', path, reason: error.message };
  }
}

/** Resolve only a configured same-tier reference, then enforce the recorded launch approval. */
export function selectPair({ profiles, workflow, tier = 'default', ownerPair, choice, approval, escalationApproval }) {
  if (choice === 'external') return { status: 'external', reason: 'external-choice', source: 'owner-named' };
  if (ownerPair?.model && ownerPair?.thinking) return { status: 'selected', pair: ownerPair, tier, source: 'owner-named' };
  const missing = reason => ({ status: 'owner-pair-required', reason, tier, diagnostic: profiles?.reason });
  if (!TIERS.includes(tier)) return missing('model-choice-required');
  if (!profiles?.usable) return { ...missing('model-choice-required'), status: 'unusable' };
  const found = Object.entries(profiles.roles).find(([, role]) => role.workflows?.includes(workflow));
  if (!found) return missing('model-choice-required');
  const [role] = found; const setting = profiles.launchApproval;
  const selected = { role, tier, source: 'model-role', setting, approval: escalationApproval ?? approval?.ownerWords };
  if (setting === 'always-external') return { ...selected, status: 'external', reason: 'always-external' };
  let current = role; const seen = new Set(); let pair; let layer;
  while (true) {
    if (seen.has(current) || !profiles.roles[current]) return { ...selected, status: 'unusable', reason: 'model-choice-required' };
    seen.add(current); const value = profiles.roles[current][tier];
    if (!value) return { ...selected, ...missing('owner-pair-required') };
    if (value.role) { current = value.role; continue; }
    pair = value; layer = profiles.origins?.[current]?.[tier]; break;
  }
  if (tier !== 'default' && !text(escalationApproval)) return { ...selected, pair, status: 'owner-pair-required', reason: 'escalation-approval-required' };
  if (tier === 'default' && setting === 'always-ask' &&
      !text(approval?.ownerWords)) {
    return { ...selected, pair, layer, status: 'owner-pair-required', reason: 'launch-confirmation-required' };
  }
  return { ...selected, pair, layer, status: 'selected' };
}

/** A role's default-tier pair, following `role:` references; null when the role or a link is absent. */
export function rolePair(profiles, role) {
  if (!profiles?.usable) return null;
  const seen = new Set();
  for (let current = role; profiles.roles[current] && !seen.has(current);) {
    seen.add(current);
    const value = profiles.roles[current].default;
    if (!value) return null;
    if (value.role) { current = value.role; continue; }
    return { model: value.model, thinking: value.thinking };
  }
  return null;
}

export const reviewWorkflow = kind => `stage-1-${kind}-review`;

/** Read-only configuration/inventory preview. No session command is reachable. */
export async function inspectProfiles(options) {
  const { repository, entry, reviewKind, change, env = process.env, platform = process.platform } = options;
  if (platform !== 'linux' || env.PASEO_HOST || options.host) return { status: 'refused', reason: 'linux-local-only' };
  const profiles = options.profiles ?? await loadProfiles({ root: repository, change, env, platform });
  const workflow = reviewKind ? reviewWorkflow(reviewKind) : entry;
  const role = Object.entries(profiles.roles).find(([, value]) => value.workflows?.includes(workflow))?.[0];
  const launcher = options.launcher ?? resolvePaseoLauncher({ env });
  if (!options.run && !launcher.executable) return { status: 'refused', reason: 'launcher-unavailable' };
  const run = options.run ?? (args => execFileSync(launcher.executable, args, { encoding: 'utf8', env, timeout: 30_000, stdio: ['ignore', 'pipe', 'pipe'] }));
  try {
    const tiers = {};
    for (const tier of TIERS) {
      const selected = selectPair({ profiles, workflow, tier, approval: { ownerWords: 'preview only' },
        escalationApproval: 'preview only' });
      // Preview pairs even when the setting chooses external; this does not authorize a launch.
      const resolved = selected.status === 'external' ? selectPair({ profiles: { ...profiles, launchApproval: 'ask-on-escalation' },
        workflow, tier, escalationApproval: 'preview only' }) : selected;
      tiers[tier] = { ...resolved, ...(resolved.pair ? await validatePair({ run, provider: reviewKind ? 'pi-reviewer' : 'pi', ...resolved.pair }) : {}) };
    }
    return { status: 'completed', reason: 'profile-inspected', setting: profiles.launchApproval, settingLayer: profiles.launchApprovalLayer, source: profiles.source, role, tiers, diagnostic: profiles.reason };
  } catch (error) { return { status: 'refused', reason: 'profile-inventory-unavailable', diagnostic: error.message }; }
}
