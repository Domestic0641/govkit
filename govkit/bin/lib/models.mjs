import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {renderReadableYaml} from './yaml.mjs';
import {readConfig} from './config.mjs';
import {defaultOrHead, resolveDraftIn} from './inputs.mjs';
import {stageOf, draftDir, readStart} from './target.mjs';
const draftsBefore = (repo, t) => draftDir(repo, t, stageOf(repo, t) === 'meaning' ? 'meaning' : 'intent');
import {readAt} from './git-store.mjs';
import {NAME, CHANGE_PREFIX} from './paths.mjs';
import {resolveArtifactAt} from './change-artifact.mjs';
import {parsePlan} from './plan.mjs';
import {SLOTS, pickSlot, ratingWords} from './profiles.mjs';
import {hostFile, isMap, text, FIELDS, parse, choice, slotsOf, lacks, mergeSlots, coverOf, phaseOneRatingWords, placeSession, standingLine, standingAdvice, missingHostSettingsText, unresolvedSlotText, providersOf, activeProvidersOf, matrixSlotsOf, deliverySlotsOf, applyActiveProvider, formatActiveProviders} from './models-core.mjs';
export {UNIT_WORKFLOW, hostFile, phaseOneRatingWords} from './models-core.mjs';
import {sessionNow} from './session.mjs';
import {refuse} from './refusal.mjs';

export {ratingWords};

export function kitRoles(kitRoot) {
  const where = 'the kit\'s config/model-roles.yaml', doc = parse(readFileSync(join(kitRoot, 'config', 'model-roles.yaml'), 'utf8'), where);
  if (!isMap(doc.roles)) throw new Error(`${where} cannot be read: it has no roles`);
  const out = {};
  for (const [role, spec] of Object.entries(doc.roles)) {
    if (!Array.isArray(spec?.workflows)) throw new Error(`${where} cannot be read: role ${role} has no workflows`);
    const def = spec.default;
    if (def !== undefined) {
      if (!isMap(def)) throw new Error(`${where} cannot be read: role ${role}.default is not a mapping`);
      if (def.profile !== undefined) {
        if (!SLOTS.includes(def.profile)) throw new Error(`${where} cannot be read: role ${role} names the slot "${def.profile}"; the slots are ${SLOTS.join(', ')}`);
        out[role] = {workflows: spec.workflows, defaultProfile: def.profile};
        continue;
      }
    }
    out[role] = {workflows: spec.workflows, defaultProfile: null};
  }
  return out;
}
function parseContainedPlace(value, file) {
  if (value === undefined) return 'warn';
  if (value === 'required' || value === 'warn') return value;
  throw new Error(`${file}: contained_place must be "required" or "warn", not "${String(value)}"`);
}
function hostSettings(env, roles) {
  const file = hostFile(env);
  if (!file) throw new Error(missingHostSettingsText('~/.config/govkit/model-roles.yaml (or $XDG_CONFIG_HOME/govkit/model-roles.yaml)'));
  let source;
  try { source = readFileSync(file, 'utf8'); } catch (e) {
    if (e.code === 'ENOENT') throw new Error(missingHostSettingsText(file));
    throw new Error(`${file} cannot be read: ${e.code ?? e.message}`);
  }
  const doc = parse(source, file);
  for (const k of Object.keys(doc)) if (!['version', 'contained_place', 'roles', 'tiers', 'workers', 'providers', 'active_providers'].includes(k)) throw new Error(`${file}: "${k}" is not a setting; the host file has version, contained_place, providers, active_providers, tiers, workers and roles`);
  const containedPlace = parseContainedPlace(doc.contained_place, file);
  const directProfiles = slotsOf(doc, file);
  const providers = providersOf(doc.providers, file), activeProviders = activeProvidersOf(doc.active_providers, providers, file), matrixSlots = matrixSlotsOf(providers, activeProviders, file), deliverySlots = deliverySlotsOf(providers, activeProviders, file);
  const out = {file, containedPlace, roles: {}, profiles: mergeSlots(matrixSlots, directProfiles), providers, activeProviders, matrixSlots, deliverySlots};
  if (doc.roles === undefined) return out;
  if (!isMap(doc.roles)) throw new Error(`${file}: roles is not a mapping`);
  for (const [role, spec] of Object.entries(doc.roles)) {
    lacks(roles, role, `${file}`);
    if (!isMap(spec)) throw new Error(`${file}: roles.${role} is not a mapping`);
    for (const k of Object.keys(spec)) if (k !== 'default') throw new Error(`${file}: roles.${role}.${k} is not allowed; the host file names only default for a role`);
    if (spec.default === undefined) continue;
    if (isMap(spec.default) && ('role' in spec.default || 'profile' in spec.default)) throw new Error(`${file}: roles.${role}.default.${'role' in spec.default ? 'role' : 'profile'} is not allowed; the host file names a provider, model and/or thinking`);
    out.roles[role] = choice(spec.default, `${file}: roles.${role}.default`);
  }
  return out;
}
function projectSettings(repo, roles) {
  if (!repo) return {file: null, models: {}, profiles: {}, providers: {}, activeProviders: {}, matrixSlots: {}, deliverySlots: {}};
  const ref = defaultOrHead(repo), where = `govkit.yaml (at ${String(ref).replace(/^refs\/heads\//, '')})`;
  const c = readConfig(repo, ref);   // a ConfigError already names the file and the fault
  for (const role of Object.keys(c.models)) lacks(roles, role, `${where}: models`);
  return {file: where, models: c.models, profiles: mergeSlots(c.matrixSlots, c.slots), providers: c.providers, activeProviders: c.activeProviders, matrixSlots: c.matrixSlots, deliverySlots: c.deliverySlots};
}
function resolveHostProjectSlots(host, project) {
  const out = {};
  for (const name of SLOTS) {
    const r = {name, provider: undefined, model: undefined, thinking: undefined, providerLevel: null, modelLevel: null, thinkingLevel: null, providerSource: null, modelSource: null, thinkingSource: null};
    for (const [level, source, layer] of [['host', host.file, host.profiles], ['project', project.file, project.profiles]]) {
      for (const k of FIELDS) if (layer[name]?.[k] !== undefined) {
        r[k] = layer[name][k]; r[`${k}Level`] = level; r[`${k}Source`] = source;
      }
    }
    out[name] = r;
  }
  return out;
}
export function containedPlaceOf(env, kitRoot) {
  return hostSettings(env, kitRoles(kitRoot)).containedPlace;
}

export function resolveProfiles({kitRoot, repo = null, env = {}, roles = kitRoles(kitRoot)}) {
  const host = hostSettings(env, roles), project = projectSettings(repo, roles);
  return resolveHostProjectSlots(host, project);
}

export function resolveModels({kitRoot, repo = null, env = {}, ratings = null, taskProfile = null, unit = null}) {
  const roles = kitRoles(kitRoot), host = hostSettings(env, roles), project = projectSettings(repo, roles);
  const profiles = resolveHostProjectSlots(host, project), layers = [['host', host.file, host.roles], ['project', project.file, project.models]];
  const out = {};
  for (const [role, kit] of Object.entries(roles)) {
    const pick = kit.defaultProfile === null ? null : pickSlot(role, {ratings, taskProfile: role === 'worker' ? taskProfile : null, unit});
    const delivery = role === 'delivery-reviewer' && pick
      ? (project.deliverySlots[pick.slot] ? {level: 'project', source: project.file, ...project.deliverySlots[pick.slot]}
        : host.deliverySlots[pick.slot] ? {level: 'host', source: host.file, ...host.deliverySlots[pick.slot]} : null)
      : null;
    const base = delivery
      ? {...delivery, providerLevel: delivery.level, modelLevel: delivery.level, thinkingLevel: delivery.level, providerSource: delivery.source, modelSource: delivery.source, thinkingSource: delivery.source}
      : (pick ? profiles[pick.slot] : null);
    const r = {role, workflows: kit.workflows, provider: base?.provider, model: base?.model, thinking: base?.thinking,
      providerLevel: base?.providerLevel ?? null, modelLevel: base?.modelLevel ?? null, thinkingLevel: base?.thinkingLevel ?? null,
      providerSource: base?.providerSource ?? null, modelSource: base?.modelSource ?? null, thinkingSource: base?.thinkingSource ?? null,
      profile: pick?.slot ?? null, profileWhy: pick?.why ?? null, named: []};
    for (const [level, source, choices] of layers) for (const k of FIELDS) if (choices[role]?.[k] !== undefined) {
      r[k] = choices[role][k]; r[`${k}Level`] = level; r[`${k}Source`] = source;
      r.named = r.named.filter(n => n.field !== k); r.named.push({field: k, level, source});
    }
    if (!text(r.provider) || !text(r.model) || !text(r.thinking)) {
      throw new Error(unresolvedSlotText(host.file, r.profile ?? role));
    }
    out[role] = r;
  }
  return out;
}

export function ratingsOf(repo, plan) {
  if (!repo || typeof plan !== 'string' || !NAME.test(plan)) return null;
  const t = {name: plan, kind: 'plan', label: `plan ${plan}`};
  const committed = resolveArtifactAt((r, path) => readAt(repo, r, path), `refs/heads/${CHANGE_PREFIX}${plan}`, plan)?.text ?? null;
  if (committed !== null) { const k = ratingWords(parsePlan(committed).ratings); if (k) return k; }
  try {
    const dir = draftsBefore(repo, t), draft = resolveDraftIn(dir)?.text ?? null;
    if (draft !== null) { const k = ratingWords(parsePlan(draft).ratings); if (k) return k; }
    const started = readStart(dir);
    if (started?.target === t.label) return phaseOneRatingWords(started);
  } catch { /* no drafts folder */ }
  return null;
}
export function standing(ctx, ratings) {
  const called = pickSlot('planner', {ratings}), {kitRoot, repo, env} = ctx, profiles = resolveProfiles({kitRoot, repo, env}), session = sessionNow(ctx.launcher, env);
  const placed = placeSession(session, profiles[called.slot]);
  const matched = placed.state === 'cannot-tell' ? [] : SLOTS.filter(s => placeSession(session, profiles[s]).state === 'enough');
  return {called: called.slot, calledWhy: called.why, calledModel: profiles[called.slot], session, matched, why: placed.why, state: placed.state};
}
export const standingText = (ctx, plan, ratings) => standingAdvice(standing(ctx, ratings), plan);

export function modelsList(ctx, {plan} = {}) {
  try {
    const kit = kitRoles(ctx.kitRoot);
    const host = hostSettings(ctx.env, kit), project = projectSettings(ctx.repo, kit);
    const ratings = plan ? ratingsOf(ctx.repo, plan) : null;
    const roles = resolveModels({kitRoot: ctx.kitRoot, repo: ctx.repo, env: ctx.env, ratings});
    const slots = resolveProfiles({kitRoot: ctx.kitRoot, repo: ctx.repo, env: ctx.env, roles: kit});
    const lines = [plan ? `Models for each role, for the change ${plan}${ratings ? ` with its ratings (openness ${ratings.openness}, reach ${ratings.reach})` : ' (it has no ratings yet)'}:` : 'Models for each role:'];
    lines.push(`Host file: ${host.file}`);
    for (const [level, active] of [['project', project.activeProviders], ['host', host.activeProviders]]) if (Object.keys(active).length) lines.push(`Active providers (${level}): ${formatActiveProviders(active)}.`);
    for (const r of Object.values(roles)) {
      const covers = coverOf(roles, r.role), by = r.named.length ? r.named.map(n => `your ${n.field} at the ${n.level} level`).join(' and ') : null;
      const why = r.profile === null ? (by ? `decided by ${by}` : 'the role has no slot') : by ? `decided by ${by}${r.named.length < FIELDS.length ? `; the rest by ${r.profileWhy}` : `; the slot it would pick is ${r.profile}`}` : r.profileWhy;
      const sources = [...new Set([r.providerSource, r.modelSource, r.thinkingSource].filter(Boolean))].join(', ');
      lines.push(`- ${r.role}: ${r.provider} (${r.providerLevel}) · ${r.model} (${r.modelLevel}) · ${r.thinking} (${r.thinkingLevel})${sources ? ` [from ${sources}]` : ''} · ${r.profile ? `slot ${r.profile}: ` : ''}${why} · ${covers.length ? `covers ${covers.join(', ')}` : 'no hand-over the kit starts runs on it'}`);
    }
    lines.push(`Research default profile: ${pickSlot('worker', {unit: 'research'}).slot}.`);
    lines.push('Tiers and worker profiles:');
    for (const s of Object.values(slots)) {
      if (!text(s.provider) || !text(s.model) || !text(s.thinking)) {
        lines.push(`- ${s.name}: ${unresolvedSlotText(host.file, s.name)}`);
        continue;
      }
      const sources = [...new Set([s.providerSource, s.modelSource, s.thinkingSource].filter(Boolean))].join(', ');
      lines.push(`- ${s.name}: ${s.provider} (${s.providerLevel}) · ${s.model} (${s.modelLevel}) · ${s.thinking} (${s.thinkingLevel})${sources ? ` [from ${sources}]` : ''}`);
    }
    lines.push('Levels, narrowest first: project, host.');
    if (plan) lines.push(standingLine(standing(ctx, ratings)));
    return {output: lines.join('\n') + '\n', roles};
  } catch (e) {
    return {output: `${e.message}\n`, roles: null};
  }
}

export function modelsProvider(ctx, {target, provider}) {
  const no = (code, why, cls = 'retry-safe') => refuse(code, cls, why, 'Nothing was changed.');
  const file = hostFile(ctx.env);
  if (!file || !existsSync(file)) throw no('no-host-file', 'the host file does not exist; define providers there first.', 'stop');
  let content, active;
  try {
    hostSettings(ctx.env, kitRoles(ctx.kitRoot));
    const doc = parse(readFileSync(file, 'utf8'), file), next = applyActiveProvider(doc, target, provider, file);
    active = next.active_providers;
    content = `# Host choice of models for govkit.\n${renderReadableYaml(next)}`;
    parse(content, file);
  } catch (e) { throw no('unreadable-choice', e.message, 'stop'); }
  writeFileSync(file, content);
  return {output: active ? `active providers: ${formatActiveProviders(active)} (updated ${file})\n` : `active providers cleared in ${file}\n`};
}
