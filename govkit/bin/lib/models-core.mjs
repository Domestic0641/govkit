// Pure rating/slot resolution, the providers matrix, standing/reading-limit text, and choice coverage logic from models.mjs. No I/O imports.
import {isAbsolute, join} from 'node:path';
import {parseReadableYaml, inlineMapAt} from './yaml.mjs';
import {TIERS, TIER_ROLES, WORKERS, TASK_WORKERS, SLOTS, EFFORTS, RATINGS, ratingWords} from './profiles.mjs';

export const UNIT_WORKFLOW = {planning: 'planner', research: 'worker', tasks: 'worker', 'plan-review': 'stage-1-plan-review', 'delivery-review': 'stage-1-change-review'};

export const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v);
export const text = v => typeof v === 'string' && v.trim() !== '';
export const FIELDS = ['provider', 'model', 'thinking'];

export function hostFile(env = {}) {
  if (text(env.XDG_CONFIG_HOME) && isAbsolute(env.XDG_CONFIG_HOME)) return join(env.XDG_CONFIG_HOME, 'govkit', 'model-roles.yaml');
  const home = text(env.HOME) ? env.HOME : text(env.USERPROFILE) ? env.USERPROFILE : null;
  return home ? join(home, '.config', 'govkit', 'model-roles.yaml') : null;
}

export function parse(source, where) {
  const inline = inlineMapAt(source);
  if (inline !== null) throw new Error(`${where} cannot be read: line ${inline} has an inline {…} value; write it in block form, one key to a line`);
  try { return parseReadableYaml(source); } catch (e) { throw new Error(`${where} cannot be read: ${String(e.message).split('\n')[0]}`); }
}

export function choice(v, where, allowed = FIELDS) {
  if (!isMap(v)) throw new Error(`${where} is not a mapping`);
  for (const k of Object.keys(v)) if (!allowed.includes(k)) throw new Error(`${where}.${k} is not a setting; it has ${allowed.join(', ')}`);
  for (const k of [...FIELDS, ...allowed.filter(a => a === 'owner' || a === 'profile')]) if (k in v && !text(v[k])) throw new Error(`${where}.${k} is not a non-empty string`);
  if ('profile' in v && !SLOTS.includes(v.profile)) throw new Error(`${where}.profile is "${v.profile}"; the slots are ${SLOTS.join(', ')}`);
  if (!FIELDS.some(k => k in v)) throw new Error(`${where} names none of ${FIELDS.join(', ')}`);
  return Object.fromEntries(FIELDS.filter(k => k in v).map(k => [k, v[k]]));
}

// Validates and normalizes `tiers:` + `workers:` into the canonical slots.
export function slotsOf(block, where, {all = false} = {}) {
  if (block === undefined) { if (all) throw new Error(`${where} cannot be read: it has no tiers or workers`); return {}; }
  if (!isMap(block)) throw new Error(`${where} is not a mapping`);
  const out = {};
  if (block.tiers !== undefined) {
    if (!isMap(block.tiers)) throw new Error(`${where}: tiers is not a mapping`);
    for (const [tier, roles] of Object.entries(block.tiers)) {
      if (!TIERS.includes(tier)) throw new Error(`${where}: tiers.${tier} is not a tier; the tiers are ${TIERS.join(', ')}`);
      if (!isMap(roles)) throw new Error(`${where}: tiers.${tier} is not a mapping`);
      for (const [role, v] of Object.entries(roles)) {
        if (!TIER_ROLES.includes(role)) throw new Error(`${where}: tiers.${tier}.${role} is not a tier role; the tier roles are ${TIER_ROLES.join(', ')}`);
        out[`${tier}.${role}`] = choice(v, `${where}: tiers.${tier}.${role}`);
      }
    }
  }
  if (block.workers !== undefined) {
    if (!isMap(block.workers)) throw new Error(`${where}: workers is not a mapping`);
    for (const [name, v] of Object.entries(block.workers)) {
      if (!WORKERS.includes(name)) throw new Error(`${where}: workers.${name} is not a worker; the workers are ${WORKERS.join(', ')}`);
      out[name] = choice(v, `${where}: workers.${name}`);
    }
  }
  if (all) for (const n of SLOTS) {
    if (!(n in out)) throw new Error(`${where} cannot be read: slot ${n} is missing (the slots are ${SLOTS.join(', ')})`);
    if (!text(out[n].model) || !text(out[n].thinking)) throw new Error(`${where} cannot be read: slot ${n} has no model and thinking`);
  }
  return out;
}
export const lacks = (roles, role, where) => { if (!(role in roles)) throw new Error(`${where} names the role "${role}", which the kit lacks; the roles are ${Object.keys(roles).join(', ')}`); };
export const mergeSlots = (base, over) => Object.fromEntries(SLOTS.filter(n => base?.[n] || over?.[n]).map(n => [n, {...(base?.[n] ?? {}), ...(over?.[n] ?? {})}]));

export const coverOf = (roles, role) => Object.entries(UNIT_WORKFLOW).filter(([, w]) => roles[role].workflows.includes(w)).map(([u]) => u);

// The factor and rating words are kept here, not imported from plan.mjs, so that plan.mjs can import this file without a cycle.
const FACTORS = ['risk', 'openness', 'reach'];
export function phaseOneRatingWords(started) {
  const ratings = started?.phaseOneRatings;
  return FACTORS.every(f => RATINGS.includes(ratings?.[f]?.rating)) ? ratingWords(ratings) : null;
}

const effortRank = e => EFFORTS.indexOf(String(e ?? '').toLowerCase());
export const modelAt = (m, e, p) => `${p && p !== 'pi' ? `${p} · ` : ''}${m ?? 'unknown model'}${e ? ` · ${e}` : ''}`;

// Direct single-slot comparison: same provider+model at same effort -> enough, strictly higher effort -> stronger, anything else -> weaker.
export function placeSession(session, target) {
  if (!session || !text(session.model)) return {state: 'cannot-tell', why: 'the session\'s model cannot be read'};
  const sp = session.provider, tp = target?.provider;
  if (sp !== tp || session.model !== target.model) return {state: 'weaker'};
  const mine = effortRank(session.thinking), want = effortRank(target.thinking);
  if (mine < 0) return {state: 'cannot-tell', why: 'the session\'s effort cannot be read'};
  if (want < 0 || mine < want) return {state: 'weaker'};
  return {state: mine === want ? 'enough' : 'stronger'};
}

// Default-deny worker ceiling: allows only a resolved (provider, model) matching the configured
// worker slots (executor or strong-executor) at or below their configured effort, for both tasks and research.
export function exceedsWorkerCeiling(resolved, slots) {
  if (!resolved || !text(resolved.model)) return true;
  const rp = resolved.provider;
  const re = effortRank(resolved.thinking);
  if (re < 0) return true;
  for (const name of TASK_WORKERS) {
    const slot = slots?.[name];
    if (!slot || !text(slot.model)) continue;
    if (slot.provider !== rp || slot.model !== resolved.model) continue;
    const se = effortRank(slot.thinking);
    if (se >= 0 && re <= se) return false;
  }
  return true;
}

// The `(provider, model, effort)` tuples of a plan's `## Execution exceptions`: `- task N: (provider, model, effort) — why`, the generated
// `- task N: <slot> (...)` and `- Exception: task N on <slot> (...)` lines. Free-form prose never matches: each tuple binds task, provider, model and effort.
export function parseExceptionTuples(text) {
  const out = [];
  for (const line of String(text ?? '').split('\n')) {
    const trimmed = line.trim();
    const m = /^- Exception:[ \t]*task[ \t]+(\d+)[ \t]+on[ \t]+\S+[ \t]+\(([^,)]+),[ \t]*([^,)]+),[ \t]*([^,)]+)\)/i.exec(trimmed)
      ?? /^- task[ \t]+(\d+):[ \t]*\S+[ \t]+\(([^,)]+),[ \t]*([^,)]+),[ \t]*([^,)]+)\)/i.exec(trimmed)
      ?? /^- task[ \t]+(\d+):[ \t]*\(?([a-z0-9._-]+),[ \t]*([^\s,)]+),[ \t]*(minimal|low|medium|high|xhigh|max)\)?(?:[ \t]*(?:—|-|$))/i.exec(trimmed);
    if (m) out.push({task: Number(m[1]), provider: m[2].trim(), model: m[3].trim(), effort: m[4].trim().toLowerCase()});
  }
  return out;
}
// Whether a tuple of the exceptions names exactly this task and resolved (provider, model, effort).
export const exceptionCovers = (tuples, {task, provider, model, effort}) => tuples.some(c => c.task === task && c.provider === provider && c.model === model && c.effort === String(effort ?? '').toLowerCase());

// The problem, or null, of one handed task whose Profile resolves above the worker ceiling. `exceptions`: {text, phase, approvedHash, currentHash};
// `preview` accepts a proposed exact tuple (the plan is not yet approved); `approved` also needs the committed approval's exceptions hash to match the plan's.
export function taskCeilingProblem({task, profile, slots, exceptions = {}}) {
  const slot = slots?.[profile];
  if (!slot || !text(slot.model) || !exceedsWorkerCeiling({provider: slot.provider, model: slot.model, thinking: slot.thinking}, slots)) return null;
  const tuple = {task, provider: slot.provider, model: slot.model, effort: slot.thinking};
  const at = `${tuple.provider}, ${tuple.model}, ${tuple.effort}`;
  if (!exceptionCovers(parseExceptionTuples(exceptions.text), tuple))
    return `Profile ${profile} resolves to (${at}), above the worker ceiling (strong-executor); use executor or strong-executor, or add "- task ${task}: (${at}) — <why>" under Execution exceptions`;
  if (exceptions.phase === 'approved' && !(exceptions.approvedHash && exceptions.approvedHash === exceptions.currentHash))
    return `Profile ${profile} resolves to (${at}), above the worker ceiling, and the Execution exceptions are not the ones the owner approved (committed plan.exceptions hash ${exceptions.approvedHash ? 'differs' : 'is missing'}); ask the owner again`;
  return null;
}

export function standingLine(st) {
  const s = st.session ? modelAt(st.session.model, st.session.thinking, st.session.provider) : null;
  if (st.state === 'cannot-tell') return `Session: ${s ?? 'cannot be read'} (${st.why}); the work calls for ${st.called}. Nothing is stopped.`;
  const match = st.matched?.length ? ` (matches ${st.matched.join(', ')})` : '';
  return `Session: ${s}${match}; the work calls for ${st.called} (${st.calledWhy}): ${{weaker: 'weaker', enough: 'matching', stronger: 'stronger'}[st.state]}.`;
}

export const missingHostSettingsText = path => `no host model settings: create ${path} naming every role's provider, model and effort (a complete example: govkit/config/starter-model-roles.yaml)`;
export const unresolvedSlotText = (file, slot, provider = '<provider>') => {
  if (WORKERS.includes(slot)) return `${file} names no model for ${slot}: add providers.${provider}.workers.${slot}.model and .thinking, one key to a line, or select a provider for ${slot} under active_providers`;
  if (slot === 'live-check') return `${file} names no model for live-check: add roles.live-check.default.provider, .model and .thinking`;
  return `${file} names no model for ${slot}: add providers.${provider}.tiers.${slot}.model and .thinking, one key to a line, or select a provider for it under active_providers`;
};

export function standingAdvice(st, plan) {
  const m = st.calledModel, call = modelAt(m.model, m.thinking, m.provider);
  const L = [`The work calls for ${st.called}: ${st.calledWhy}. ${standingLine(st)}`];
  if (st.state === 'weaker') L.push(`Stop and ask the owner before anything else is put to them: change this session's model to ${call} (recommended: it keeps what you have learned; do it with your host's own tool and run govkit models ${plan} to see the result; Paseo's agent tool takes the Paseo agent ID, not the printed session ID; on a host without a model-change tool, tell the owner how to change it), hand the planning to a new session on it (govkit hand ${plan} --unit planning --brief <file>), or carry on as it is.`);
  else if (st.state === 'stronger') L.push(`The work can go to ${st.called} (${call}); you carry on, and your next ask to the owner offers the lower effort.`);
  else if (st.state === 'cannot-tell') L.push(`Go on, and name to the owner the slot called for (${st.called}: ${call}).`);
  else L.push('Carry on.');
  return L.join(' ');
}

// ---- the providers matrix: named providers, each with tier and worker rows, and the active provider of each group or slot
export const PROVIDER_GROUPS = {
  planners: TIERS.map(t => `${t}.planner`),
  reviewers: TIERS.map(t => `${t}.reviewer`),
  workers: [...WORKERS],
};
const DELIVERY = 'delivery-reviewers', targets = [...Object.keys(PROVIDER_GROUPS), DELIVERY, ...SLOTS];
const own = (o, k) => Object.hasOwn(o, k);

export function providersOf(value = {}, where = 'settings') {
  if (!isMap(value)) throw new Error(`${where}: providers is not a mapping`);
  const result = {};
  for (const [name, block] of Object.entries(value)) {
    const at = `${where}: providers.${name}`;
    if (name === 'default') throw new Error(`${at} is reserved`);
    if (!text(name) || !isMap(block)) throw new Error(`${at} is not a mapping`);
    for (const key of Object.keys(block)) if (!['provider', 'tiers', 'workers'].includes(key)) throw new Error(`${at}.${key} is not a setting`);
    if (own(block, 'provider') && !text(block.provider)) throw new Error(`${at}.provider is not a non-empty string`);
    const slots = {};
    const row = (slot, v) => {
      const location = `${at}: ${slot}`;
      if (!isMap(v)) throw new Error(`${location} is not a mapping`);
      for (const key of Object.keys(v)) if (!['model', 'thinking'].includes(key)) throw new Error(`${location}.${key} is not a setting`);
      for (const key of ['model', 'thinking']) if (!text(v[key])) throw new Error(`${location} requires ${key}`);
      slots[slot] = {provider: block.provider ?? name, model: v.model, thinking: v.thinking};
    };
    if (block.tiers !== undefined) {
      if (!isMap(block.tiers)) throw new Error(`${at}.tiers is not a mapping`);
      for (const [tier, roles] of Object.entries(block.tiers)) {
        if (!TIERS.includes(tier) || !isMap(roles)) throw new Error(`${at}.tiers.${tier} is not a tier mapping`);
        const keys = Object.keys(roles);
        const shared = keys.some(key => ['model', 'thinking'].includes(key));
        if (shared && keys.some(key => TIER_ROLES.includes(key))) throw new Error(`${at}.tiers.${tier} mixes shared settings with tier roles`);
        if (shared && keys.every(key => ['model', 'thinking'].includes(key))) {
          for (const role of TIER_ROLES) row(`${tier}.${role}`, roles);
        } else for (const [role, v] of Object.entries(roles)) {
          if (!TIER_ROLES.includes(role)) throw new Error(`${at}.tiers.${tier}.${role} is not a tier role`);
          row(`${tier}.${role}`, v);
        }
      }
    }
    if (block.workers !== undefined) {
      if (!isMap(block.workers)) throw new Error(`${at}.workers is not a mapping`);
      for (const [worker, v] of Object.entries(block.workers)) {
        if (!WORKERS.includes(worker)) throw new Error(`${at}.workers.${worker} is not a worker`);
        row(worker, v);
      }
    }
    result[name] = slots;
  }
  return result;
}

export function activeProvidersOf(value = {}, providers = {}, where = 'settings') {
  if (!isMap(value)) throw new Error(`${where}: active_providers is not a mapping`);
  for (const [target, provider] of Object.entries(value)) {
    if (!targets.includes(target)) throw new Error(`${where}: active_providers.${target} is not a group or slot`);
    if (!text(provider) || !own(providers, provider)) throw new Error(`${where}: active_providers.${target} selects undefined provider ${String(provider)}`);
  }
  return {...value};
}

const pickRows = (providers, where, target, provider, slots, out) => {
  for (const slot of slots) {
    if (!own(providers[provider], slot)) throw new Error(`${where}: active_providers.${target} selects ${provider}, missing slot ${slot}`);
    out[slot] = {...providers[provider][slot]};
  }
  return out;
};
export function matrixSlotsOf(providers, active, where = 'settings') {
  active = activeProvidersOf(active, providers, where);
  const result = {};
  for (const target of targets) if (target !== DELIVERY && own(active, target)) pickRows(providers, where, target, active[target], PROVIDER_GROUPS[target] ?? [target], result);
  return result;
}
export function deliverySlotsOf(providers, active, where = 'settings') {
  active = activeProvidersOf(active, providers, where);
  return own(active, DELIVERY) ? pickRows(providers, where, DELIVERY, active[DELIVERY], PROVIDER_GROUPS.reviewers, {}) : {};
}
export function applyActiveProvider(doc, target, provider, where = 'settings') {
  if (!isMap(doc)) throw new Error(`${where} is not a mapping`);
  const providers = providersOf(doc.providers, where), active = activeProvidersOf(doc.active_providers, providers, where);
  if (target === 'default' && provider === undefined) for (const key of Object.keys(active)) delete active[key];
  else {
    if (!targets.includes(target)) throw new Error(`${where}: ${target} is not a group or slot`);
    if (provider === 'default') delete active[target]; else active[target] = provider;
  }
  matrixSlotsOf(providers, active, where); deliverySlotsOf(providers, active, where);
  const result = {...doc};
  if (Object.keys(active).length) result.active_providers = active; else delete result.active_providers;
  return result;
}

export function formatActiveProviders(active = {}) {
  return Object.entries(active).map(([target, provider]) => `${target}: ${provider}`).join(', ');
}
