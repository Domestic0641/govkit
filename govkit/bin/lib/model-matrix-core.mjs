import {SLOTS, TIERS, TIER_ROLES, WORKERS} from './profiles.mjs';
import {isMap, text} from './models-core.mjs';

export const PROVIDER_GROUPS = {
  planners: TIERS.map(t => `${t}.planner`),
  reviewers: TIERS.map(t => `${t}.reviewer`),
  workers: [...WORKERS],
};
const targets = [...Object.keys(PROVIDER_GROUPS), ...SLOTS];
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
        for (const [role, v] of Object.entries(roles)) {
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
    if (!own(slots, 'researcher') && own(slots, 'executor')) slots.researcher = {...slots.executor};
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

export function matrixSlotsOf(providers, active, where = 'settings') {
  active = activeProvidersOf(active, providers, where);
  const result = {};
  for (const target of targets) {
    if (!own(active, target)) continue;
    const provider = active[target];
    for (const slot of PROVIDER_GROUPS[target] ?? [target]) {
      if (!own(providers[provider], slot)) throw new Error(`${where}: active_providers.${target} selects ${provider}, missing slot ${slot}`);
      result[slot] = {...providers[provider][slot]};
    }
  }
  return result;
}

export function applyActiveProvider(doc, target, provider, where = 'settings') {
  if (!isMap(doc)) throw new Error(`${where} is not a mapping`);
  const providers = providersOf(doc.providers, where);
  const active = activeProvidersOf(doc.active_providers, providers, where);
  if (target === 'default' && provider === undefined) for (const key of Object.keys(active)) delete active[key];
  else {
    if (!targets.includes(target)) throw new Error(`${where}: ${target} is not a group or slot`);
    if (provider === 'default') delete active[target];
    else active[target] = provider;
  }
  matrixSlotsOf(providers, active, where);
  const result = {...doc};
  if (Object.keys(active).length) result.active_providers = active;
  else delete result.active_providers;
  return result;
}

export function formatActiveProviders(active = {}) {
  return Object.entries(active).map(([target, provider]) => `${target}: ${provider}`).join(', ');
}
