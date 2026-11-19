// Model roles and the installation's settings (framework.md, command model-roles; design D2, D3), carried from v1's
// lib/session-handoff/profiles.mjs. Four layers, lowest first: the kit's config/model-roles.yaml, the host file, the
// project's .osgk/model-roles.yaml and a change's openspec/changes/<name>/model-roles.yaml at the tip of change/<name>.
// Each layer replaces a named tier whole. Only the kit's file maps a profile or key to a role (its `workflows` lists); a
// role a higher layer alone defines serves nothing. The same layers give `launch-approval` (always-ask when no layer sets
// it, or a layer cannot be read) and `session-adapter` (detected when none sets it). Read-only; names no harness: the
// live inventory is asked by the caller through the adapter.
import {readFileSync} from 'node:fs';
import {isAbsolute, join} from 'node:path';
import {parseReadableYaml} from './yaml.mjs';
import {git} from './git-store.mjs';
import {ADAPTERS} from './session-adapter.mjs';

export const TIERS = ['default', 'first-line', 'extraordinary'];
export const SETTINGS = ['always-ask', 'ask-on-escalation', 'always-external'];
export const KEYS = ['stage-1-plan-review', 'stage-1-change-review', 'live-check'];
const map = v => v && typeof v === 'object' && !Array.isArray(v);
const text = v => typeof v === 'string' && v.trim().length > 0;
const CHANGE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export function hostPath(env = process.env) {
  if (text(env.XDG_CONFIG_HOME) && isAbsolute(env.XDG_CONFIG_HOME)) return join(env.XDG_CONFIG_HOME, 'osgk', 'model-roles.yaml');
  return text(env.HOME) ? join(env.HOME, '.config', 'osgk', 'model-roles.yaml') : null;
}

// One layer's file: throws on a malformed one.
export function checkFile(file, kit = false) {
  if (!map(file) || file.version !== 1 || !map(file.roles)) throw Error('version-or-roles');
  for (const [name, role] of Object.entries(file.roles)) {
    if (!map(role) || Object.keys(role).some(k => !['workflows', ...TIERS].includes(k))) throw Error(`role-or-tier:${name}`);
    if (role.workflows !== undefined && (!Array.isArray(role.workflows) || !role.workflows.every(text))) throw Error(`workflows:${name}`);
    if (kit && !role.default) throw Error(`default-tier-missing:${name}`);
    for (const tier of TIERS) {
      const v = role[tier]; if (v === undefined) continue;
      if (!map(v)) throw Error(`tier-value:${name}.${tier}`);
      const keys = Object.keys(v);
      if (keys.length === 1 && text(v.role)) continue;
      if (keys.length !== 2 || !text(v.model) || !text(v.thinking)) throw Error(`pair-incomplete:${name}.${tier}`);
    }
  }
}

// The layers that exist, lowest first: [{layer, where, text}]. `read(path)` and `show(branch, path)` are injectable.
export function layerTexts({kit, repo, change, env = process.env, read = p => readFileSync(p, 'utf8'), show} = {}) {
  const out = [];
  const add = (layer, where, get, optional = true) => {
    try { const t = get(); if (t !== null && t !== undefined) out.push({layer, where, text: t}); }
    catch (e) { if (!(optional && e.code === 'ENOENT')) out.push({layer, where, error: e.code ?? e.message}); }
  };
  add('kit', 'config/model-roles.yaml', () => read(join(kit, 'config', 'model-roles.yaml')), false);
  const h = hostPath(env); if (h) add('host', h, () => read(h));
  if (repo) add('project', '.osgk/model-roles.yaml', () => read(join(repo, '.osgk', 'model-roles.yaml')));
  if (repo && text(change) && CHANGE.test(change)) {
    const path = `openspec/changes/${change}/model-roles.yaml`;
    const get = show ?? ((branch, p) => git(repo, ['show', `${branch}:${p}`], {soft: true}));
    add('change', `change/${change}:${path}`, () => get(`change/${change}`, path) ?? null);
  }
  return out;
}

// Merge the layers. Returns {usable, roles, origins, serves, settings: {launch-approval, session-adapter}, layers, reason}.
export function loadRoles(opts = {}) {
  const texts = opts.layers ?? layerTexts(opts);
  const settings = {'launch-approval': {value: 'always-ask', layer: null}, 'session-adapter': {value: null, layer: null}};
  const roles = {}, origins = {}, serves = {}, layers = [];
  let reason = null;
  for (const l of texts) {
    layers.push(l.where);
    if (l.error) { reason ??= `layer-unreadable:${l.layer}:${l.error}`; continue; }
    let file;
    try { file = parseReadableYaml(l.text); checkFile(file, l.layer === 'kit'); }
    catch (e) { reason ??= `layer-malformed:${l.layer}:${e.message}`; continue; }
    if (Object.hasOwn(file, 'launch-approval')) settings['launch-approval'] = SETTINGS.includes(file['launch-approval'])
      ? {value: file['launch-approval'], layer: l.layer} : (reason ??= `setting-invalid:${l.layer}:launch-approval`, settings['launch-approval']);
    if (Object.hasOwn(file, 'session-adapter')) settings['session-adapter'] = ADAPTERS.includes(file['session-adapter'])
      ? {value: file['session-adapter'], layer: l.layer} : (reason ??= `setting-invalid:${l.layer}:session-adapter`, settings['session-adapter']);
    for (const [name, value] of Object.entries(file.roles)) {
      if (l.layer === 'kit') for (const w of value.workflows ?? []) {
        if (serves[w]) { reason ??= `duplicate-workflow:${w}`; continue; }
        serves[w] = name;
      }
      const {workflows, ...tiers} = value;
      roles[name] = {...roles[name], ...structuredClone(tiers)};
      origins[name] = {...origins[name], ...Object.fromEntries(Object.keys(tiers).map(k => [k, l.layer]))};
    }
  }
  // A layer that cannot be read leaves the setting at always-ask (framework.md, model-roles).
  if (reason) settings['launch-approval'] = {value: 'always-ask', layer: null};
  return {usable: !reason, roles, origins, serves, settings, layers, reason};
}

// The role a profile or key resolves to: the role whose kit list names it.
export const roleFor = (loaded, profileOrKey) => loaded.serves?.[profileOrKey] ?? null;

// The pair of a role's tier. A `role:` reference names another role's pair: its default tier (design D3, "extraordinary
// the planner's"), followed again if that is a reference too. Returns
// {ok, pair, role, tier, layer} or {ok: false, reason}.
export function resolvePair(loaded, role, tier = 'default') {
  if (!loaded.usable) return {ok: false, reason: 'no-profile', detail: loaded.reason};
  if (!TIERS.includes(tier)) return {ok: false, reason: 'no-profile', detail: `unknown tier ${tier}`};
  if (!role) return {ok: false, reason: 'no-profile', detail: 'no role serves this profile'};
  const seen = [];
  for (let current = role, t = tier; ; t = 'default') {
    if (seen.includes(current)) return {ok: false, reason: 'no-profile', detail: `cyclic role reference ${[...seen, current].join(' -> ')}`};
    seen.push(current);
    const r = loaded.roles[current];
    if (!r) return {ok: false, reason: 'no-profile', detail: `missing role ${current}`};
    const v = r[t];
    if (!v) return {ok: false, reason: 'no-profile', detail: `role ${current} has no ${t} tier`};
    if (v.role) { current = v.role; continue; }
    return {ok: true, pair: {model: v.model, thinking: v.thinking}, role: current, servedBy: role, tier, layer: loaded.origins[current]?.[t] ?? null};
  }
}

// The adapter (design D2): the setting when a layer sets it, otherwise detected by the caller's environment.
export function adapterSetting(loaded, detected) {
  const s = loaded.settings['session-adapter'];
  return s.value ? {adapter: s.value, how: `set (${s.layer})`} : {adapter: detected ?? null, how: 'detected'};
}
