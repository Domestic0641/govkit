import { execFileSync } from 'node:child_process';
import { resolvePaseoLauncher } from '../governed-workspace.mjs';
import { validatePair } from './launch.mjs';
import { readFile as readText } from 'node:fs/promises';
import { join } from 'node:path';
import { parseReadableYaml } from '../agent-action-runtime/yaml.mjs';

const TIERS = ['default', 'first-line', 'extraordinary'];
const SETTINGS = ['always-ask', 'ask-on-escalation', 'always-external'];
const map = value => value && typeof value === 'object' && !Array.isArray(value);
const text = value => typeof value === 'string' && value.trim().length > 0;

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

/** Fixed two-file merge: replace only named workflows, tiers and setting. */
export async function loadProfiles({ root, readFile = readText }) {
  const source = ['.openspec-kit/config/model-roles.yaml'];
  try {
    const base = parseReadableYaml(await readFile(join(root, source[0]), 'utf8'));
    validateFile(base);
    let overlay;
    try { overlay = parseReadableYaml(await readFile(join(root, '.osgk/model-roles.yaml'), 'utf8')); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
    const roles = structuredClone(base.roles);
    let setting = base['launch-approval'];
    if (overlay !== undefined) {
      source.push('.osgk/model-roles.yaml'); validateFile(overlay, true);
      if (Object.hasOwn(overlay, 'launch-approval')) setting = overlay['launch-approval'];
      for (const [name, value] of Object.entries(overlay.roles)) roles[name] = { ...roles[name], ...value };
    }
    const workflows = new Set();
    for (const role of Object.values(roles)) {
      if (!role.default) throw Error('default-tier-missing');
      for (const workflow of role.workflows ?? []) {
        if (workflows.has(workflow)) throw Error('duplicate-workflow');
        workflows.add(workflow);
      }
    }
    return { usable: true, roles, launchApproval: SETTINGS.includes(setting) ? setting : 'always-ask', source };
  } catch (error) {
    return { usable: false, roles: {}, launchApproval: 'always-ask', source, reason: `profile-invalid:${error.message}` };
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
  const selected = { role, tier, source: 'model-role', setting, approval: escalationApproval ?? approval?.source };
  if (setting === 'always-external') return { ...selected, status: 'external', reason: 'always-external' };
  let current = role; const seen = new Set(); let pair;
  while (true) {
    if (seen.has(current) || !profiles.roles[current]) return { ...selected, status: 'unusable', reason: 'model-choice-required' };
    seen.add(current); const value = profiles.roles[current][tier];
    if (!value) return { ...selected, ...missing('owner-pair-required') };
    if (value.role) { current = value.role; continue; }
    pair = value; break;
  }
  if (tier !== 'default' && !text(escalationApproval)) return { ...selected, pair, status: 'owner-pair-required', reason: 'escalation-approval-required' };
  if (tier === 'default' && setting === 'always-ask' &&
      (approval?.source !== 'launch-statement-yes' || !text(approval.ownerWords))) {
    return { ...selected, pair, status: 'owner-pair-required', reason: 'launch-confirmation-required' };
  }
  return { ...selected, pair, status: 'selected' };
}

export const reviewWorkflow = kind => `stage-1-${kind}-review`;

/** Read-only configuration/inventory preview. No session command is reachable. */
export async function inspectProfiles(options) {
  const { repository, entry, reviewKind, env = process.env, platform = process.platform } = options;
  if (platform !== 'linux' || env.PASEO_HOST || options.host) return { status: 'refused', reason: 'linux-local-only' };
  const profiles = options.profiles ?? await loadProfiles({ root: repository });
  const workflow = reviewKind ? reviewWorkflow(reviewKind) : entry;
  const role = Object.entries(profiles.roles).find(([, value]) => value.workflows?.includes(workflow))?.[0];
  const launcher = options.launcher ?? resolvePaseoLauncher({ env });
  if (!options.run && !launcher.executable) return { status: 'refused', reason: 'launcher-unavailable' };
  const run = options.run ?? (args => execFileSync(launcher.executable, args, { encoding: 'utf8', env, timeout: 30_000, stdio: ['ignore', 'pipe', 'pipe'] }));
  try {
    const tiers = {};
    for (const tier of TIERS) {
      const selected = selectPair({ profiles, workflow, tier, approval: { source: 'launch-statement-yes', ownerWords: 'preview only' },
        escalationApproval: 'preview only' });
      // Preview pairs even when the setting chooses external; this does not authorize a launch.
      const resolved = selected.status === 'external' ? selectPair({ profiles: { ...profiles, launchApproval: 'ask-on-escalation' },
        workflow, tier, escalationApproval: 'preview only' }) : selected;
      tiers[tier] = { ...resolved, ...(resolved.pair ? await validatePair({ run, provider: reviewKind ? 'pi-reviewer' : 'pi', ...resolved.pair }) : {}) };
    }
    return { status: 'completed', reason: 'profile-inspected', setting: profiles.launchApproval, role, tiers, diagnostic: profiles.reason };
  } catch (error) { return { status: 'refused', reason: 'profile-inventory-unavailable', diagnostic: error.message }; }
}
