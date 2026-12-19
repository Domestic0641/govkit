import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {isAbsolute, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {loadGatesConfig, readGatesConfigFromText} from './gates-config.mjs';
import {effectiveReadBudget} from './gates-core.mjs';
import {parseReadableYaml, renderReadableYaml, inlineMapAt} from './yaml.mjs';
import {readConfig} from './config.mjs';
import {defaultOrHead, resolveDraftIn} from './inputs.mjs';
import {hasBranch, stageOf, draftDir, readStart} from './target.mjs';
const draftsBefore = (repo, t) => draftDir(repo, t, stageOf(repo, t) === 'meaning' ? 'meaning' : 'intent');
import {readRecord, commitRecords} from './store.mjs';
import {ConflictError, readAt} from './git-store.mjs';
import {NAME, RECORDS_BRANCH, CHANGE_PREFIX, modelsFile} from './paths.mjs';
import {resolveArtifactAt} from './change-artifact.mjs';
import {parsePlan, phaseOneRatingsOf, FACTORS, RATINGS} from './plan.mjs';
import {TIERS, TIER_ROLES, WORKERS, SLOTS, EFFORTS, tierRank, pickTier, pickSlot, ratingWords} from './profiles.mjs';
import {escalateProfile, LEVELS, UNIT_WORKFLOW, hostFile, isMap, text, FIELDS, parse, choice, slotsOf, lacks, mergeSlots, resolveSlotsFrom, coverOf, phaseOneRatingWords, placeSession, standingLine, coversChoice, readingLimitText, standingAdvice} from './models-core.mjs';
export {escalateProfile, LEVELS, UNIT_WORKFLOW, hostFile, phaseOneRatingWords, placeSession, standingLine} from './models-core.mjs';
import {providersOf, activeProvidersOf, matrixSlotsOf, applyActiveProvider, formatActiveProviders} from './model-matrix-core.mjs';
import {sessionNow} from './session.mjs';
import {refuse, NOTHING_COMMITTED} from './refusal.mjs';
import {didYouMean} from './suggest.mjs';

export {TIERS, TIER_ROLES, WORKERS, SLOTS, EFFORTS, pickTier, pickSlot, ratingWords};


export function kitProfiles(kitRoot) {
  const where = 'the kit\'s config/model-roles.yaml', doc = parse(readFileSync(join(kitRoot, 'config', 'model-roles.yaml'), 'utf8'), where);
  const out = slotsOf(doc, where, {all: true});
  for (const name of SLOTS) out[name] = {provider: out[name].provider ?? 'pi', model: out[name].model, thinking: out[name].thinking};
  return out;
}
export function kitRoles(kitRoot) {
  const where = 'the kit\'s config/model-roles.yaml', doc = parse(readFileSync(join(kitRoot, 'config', 'model-roles.yaml'), 'utf8'), where), profiles = kitProfiles(kitRoot);
  if (!isMap(doc.roles)) throw new Error(`${where} cannot be read: it has no roles`);
  const out = {};
  for (const [role, spec] of Object.entries(doc.roles)) {
    if (!Array.isArray(spec?.workflows)) throw new Error(`${where} cannot be read: role ${role} has no workflows`);
    let tier = spec.default ?? {};
    if (tier.role) tier = doc.roles[tier.role]?.default ?? {};
    if (tier.profile !== undefined) {
      if (!SLOTS.includes(tier.profile)) throw new Error(`${where} cannot be read: role ${role} names the slot "${tier.profile}"; the slots are ${SLOTS.join(', ')}`);
      out[role] = {workflows: spec.workflows, provider: tier.provider ?? profiles[tier.profile].provider ?? 'pi', defaultProfile: tier.profile, model: profiles[tier.profile].model, thinking: profiles[tier.profile].thinking};
      continue;
    }
    if (!text(tier.model) || !text(tier.thinking)) throw new Error(`${where} cannot be read: role ${role} has no default model and thinking`);
    out[role] = {workflows: spec.workflows, provider: tier.provider ?? 'pi', defaultProfile: null, model: tier.model, thinking: tier.thinking};
  }
  return out;
}
function hostSettings(env, roles) {
  const file = hostFile(env), none = {roles: {}, profiles: {}, profileSets: {}, activeSet: null, providers: {}, activeProviders: {}, matrixSlots: {}};
  if (!file) return none;
  let source;
  try { source = readFileSync(file, 'utf8'); } catch (e) {
    if (e.code === 'ENOENT') return none;
    throw new Error(`${file} cannot be read: ${e.code ?? e.message}`);
  }
  const doc = parse(source, file), directProfiles = slotsOf(doc, file), profileSets = {};
  for (const k of Object.keys(doc)) if (!['version', 'roles', 'tiers', 'workers', 'profile_sets', 'active_set', 'providers', 'active_providers'].includes(k)) throw new Error(`${file}: "${k}" is not a setting; the host file has version, active_set, profile_sets, providers, active_providers, tiers, workers and roles`);
  if (doc.profile_sets !== undefined) {
    if (!isMap(doc.profile_sets)) throw new Error(`${file}: profile_sets is not a mapping`);
    for (const [setName, setBlock] of Object.entries(doc.profile_sets)) {
      if (setName === 'default') throw new Error(`${file}: profile_sets.default is reserved (use "govkit models use default" to clear active_set)`);
      profileSets[setName] = slotsOf(setBlock, `${file}: profile_sets.${setName}`, {only: true});
    }
  }
  let activeSet = null;
  if (doc.active_set !== undefined) {
    if (!text(doc.active_set)) throw new Error(`${file}: active_set is not a non-empty string`);
    if (!(doc.active_set in profileSets)) throw new Error(`${file}: active_set is "${doc.active_set}", which is not in profile_sets (${Object.keys(profileSets).join(', ') || 'none defined'})`);
    activeSet = doc.active_set;
  }
  const providers = providersOf(doc.providers, file), activeProviders = activeProvidersOf(doc.active_providers, providers, file), matrixSlots = matrixSlotsOf(providers, activeProviders, file);
  const out = {roles: {}, profiles: mergeSlots(mergeSlots(activeSet ? profileSets[activeSet] : {}, matrixSlots), directProfiles), profileSets, activeSet, providers, activeProviders, matrixSlots};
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
  if (!repo) return {models: {}, profiles: {}, profileSets: {}, activeSet: null, providers: {}, activeProviders: {}, matrixSlots: {}};
  const ref = defaultOrHead(repo), where = `govkit.yaml (at ${String(ref).replace(/^refs\/heads\//, '')})`;
  const c = readConfig(repo, ref);   // a ConfigError already names the file and the fault
  for (const role of Object.keys(c.models)) lacks(roles, role, `${where}: models`);
  return {models: c.models, profiles: mergeSlots(mergeSlots(c.activeSet ? c.profileSets[c.activeSet] : {}, c.matrixSlots), c.slots), profileSets: c.profileSets, activeSet: c.activeSet, providers: c.providers, activeProviders: c.activeProviders, matrixSlots: c.matrixSlots};
}
export function changeChoices(repo, plan, roles) {
  const file = modelsFile(plan), where = `${file} (on the ${RECORDS_BRANCH} branch)`, source = readRecord(repo, file);
  if (source === null) return {source: null, choices: {}};
  const doc = parse(source, where), choices = {};
  for (const [role, v] of Object.entries(doc)) {
    lacks(roles, role, where);
    const c = choice(v, `${where}: ${role}`, [...FIELDS, 'owner', 'profile']);
    choices[role] = {...c, ...(text(v.owner) ? {owner: v.owner} : {}), ...(text(v.profile) ? {profile: v.profile} : {})};
  }
  return {source, choices};
}

export function resolveProfiles({kitRoot, repo = null, env = {}, roles = kitRoles(kitRoot)}) {
  const kit = kitProfiles(kitRoot), host = hostSettings(env, roles).profiles, project = projectSettings(repo, roles).profiles;
  return resolveSlotsFrom(kit, host, project);
}

export function resolveModels({kitRoot, repo = null, env = {}, plan = null, handOver = null, ratings = null, taskProfile = null, unit = null}) {
  const roles = kitRoles(kitRoot), layers = [], profiles = resolveProfiles({kitRoot, repo, env, roles});
  layers.push(['host', hostSettings(env, roles).roles]);
  layers.push(['project', projectSettings(repo, roles).models]);
  if (plan && repo) layers.push(['change', changeChoices(repo, plan, roles).choices]);
  if (handOver) {
    const role = Object.keys(roles).find(r => roles[r].workflows.includes(handOver.workflow));
    if (!role) throw new Error(`no model role covers the workflow '${handOver.workflow}'`);
    for (const k of FIELDS) if (handOver[k] !== undefined && !text(handOver[k])) throw new Error(`the hand-over's --${k} is not a non-empty string`);
    layers.push(['hand-over', {[role]: Object.fromEntries(FIELDS.filter(k => handOver[k] !== undefined).map(k => [k, handOver[k]]))}]);
  }
  const out = {};
  for (const [role, kit] of Object.entries(roles)) {
    const pick = kit.defaultProfile === null ? null : pickSlot(role, {ratings, taskProfile: role === 'worker' ? taskProfile : null, unit}), base = pick ? profiles[pick.slot] : null;
    const r = {role, workflows: kit.workflows, provider: base?.provider ?? kit.provider, model: base?.model ?? kit.model, thinking: base?.thinking ?? kit.thinking, providerLevel: base?.providerLevel ?? 'kit', modelLevel: base?.modelLevel ?? 'kit', thinkingLevel: base?.thinkingLevel ?? 'kit',
      profile: pick?.slot ?? null, profileWhy: pick?.why ?? null, named: []};
    for (const [level, choices] of layers) for (const k of FIELDS) if (choices[role]?.[k] !== undefined) {
      r[k] = choices[role][k]; r[`${k}Level`] = level;
      r.named = r.named.filter(n => n.field !== k); r.named.push({field: k, level});
    }
    out[role] = r;
  }
  return out;
}

const readDraft = (dir, plan) => resolveDraftIn(dir, plan)?.text ?? null;

export function ratingsOf(repo, plan) {
  if (!repo || typeof plan !== 'string' || !NAME.test(plan)) return null;
  const t = {name: plan, kind: 'plan', label: `plan ${plan}`};
  const committed = resolveArtifactAt((r, path) => readAt(repo, r, path), `refs/heads/${CHANGE_PREFIX}${plan}`, plan)?.text ?? null;
  if (committed !== null) { const k = ratingWords(parsePlan(committed).ratings); if (k) return k; }
  try {
    const dir = draftsBefore(repo, t), draft = readDraft(dir, plan);
    if (draft !== null) { const k = ratingWords(parsePlan(draft).ratings); if (k) return k; }
    const started = readStart(dir);
    if (started?.target === t.label) return phaseOneRatingWords(started);
  } catch { /* no drafts folder */ }
  return null;
}
export function standing(ctx, ratings) { return standingAt(ctx, pickSlot('planner', {ratings})); }
export function standingAt(ctx, called) {
  const {kitRoot, repo, env} = ctx, profiles = resolveProfiles({kitRoot, repo, env}), session = sessionNow(ctx.launcher, env);
  const placed = placeSession(session, profiles[called.slot]);
  const matched = placed.state === 'cannot-tell' ? [] : SLOTS.filter(s => placeSession(session, profiles[s]).state === 'enough');
  return {called: called.slot, calledWhy: called.why, calledModel: profiles[called.slot], session, matched, why: placed.why, state: placed.state};
}
export function choiceCovers(repo, plan, called, roles) {
  let c;
  try { c = changeChoices(repo, plan, roles).choices.planner; } catch { return false; }
  return coversChoice(c, called);
}
export function readingLimitLine(repo) {
  const kitRoot = fileURLToPath(new URL('../..', import.meta.url));
  const gates = repo ? loadGatesConfig(repo, {kitRoot}).config
    : readGatesConfigFromText(readFileSync(join(kitRoot, 'config', 'gates.yaml'), 'utf8')).config;
  const project = repo ? readConfig(repo, defaultOrHead(repo)) : {};
  return readingLimitText(effectiveReadBudget(gates, project));
}
export function standingText(ctx, plan, ratings, roles = kitRoles(ctx.kitRoot)) {
  const st = standing(ctx, ratings), covered = choiceCovers(ctx.repo, plan, st.called, roles);
  return standingAdvice(st, covered, plan);
}

export function modelsList(ctx, {plan} = {}) {
  const ratings = plan ? ratingsOf(ctx.repo, plan) : null, roles = resolveModels({kitRoot: ctx.kitRoot, repo: ctx.repo, env: ctx.env, plan, ratings});
  const kit = kitRoles(ctx.kitRoot), hostActive = hostSettings(ctx.env, kit).activeSet, projActive = projectSettings(ctx.repo, kit).activeSet;
  const hostProviders = hostSettings(ctx.env, kit).activeProviders, projectProviders = projectSettings(ctx.repo, kit).activeProviders;
  const slots = resolveProfiles({kitRoot: ctx.kitRoot, repo: ctx.repo, env: ctx.env, roles: kit});
  const lines = [plan ? `Models for each role, with the choices of the change ${plan}${ratings ? ` and its ratings (openness ${ratings.openness}, reach ${ratings.reach})` : ' (it has no ratings yet)'}:` : 'Models for each role:'];
  if (projActive || hostActive) lines.push(`Active profile set: ${[projActive ? `${projActive} (project)` : null, hostActive ? `${hostActive} (host)` : null].filter(Boolean).join(', ')}.`);
  for (const [level, active] of [['project', projectProviders], ['host', hostProviders]]) if (Object.keys(active).length) lines.push(`Active providers (${level}): ${formatActiveProviders(active)}.`);
  for (const r of Object.values(roles)) {
    const covers = coverOf(roles, r.role), by = r.named.length ? r.named.map(n => `your ${n.field} at the ${n.level} level`).join(' and ') : null;
    const why = r.profile === null ? 'the role has no slot; its model is the kit\'s' : by ? `decided by ${by}${r.named.length < FIELDS.length ? `; the rest by ${r.profileWhy}` : `; the slot it would pick is ${r.profile}`}` : r.profileWhy;
    lines.push(`- ${r.role}: ${r.provider} (${r.providerLevel}) · ${r.model} (${r.modelLevel}) · ${r.thinking} (${r.thinkingLevel}) · ${r.profile ? `slot ${r.profile}: ` : ''}${why} · ${covers.length ? `covers ${covers.join(', ')}` : 'no hand-over the kit starts runs on it'}`);
  }
  lines.push(`Research default profile: ${pickSlot('worker', {unit: 'research'}).slot}.`);
  lines.push('Tiers and worker profiles:');
  for (const s of Object.values(slots)) lines.push(`- ${s.name}: ${s.provider} (${s.providerLevel}) · ${s.model} (${s.modelLevel}) · ${s.thinking} (${s.thinkingLevel})`);
  lines.push(`Levels, narrowest first: hand-over (one hand-over's option), change, project, host, kit.`);
  if (plan) lines.push(standingLine(standing(ctx, ratings)));
  return {output: lines.join('\n') + '\n', roles};
}

export function modelsUse(ctx, {set}) {
  const no = (code, why, cls = 'retry-safe') => refuse(code, cls, why, 'Nothing was changed.');
  const want = String(set ?? '').trim();
  if (!want) throw no('no-choice', 'give a profile set name, or "default" to clear active_set.');
  const file = hostFile(ctx.env);
  if (!file) throw no('no-host-file', 'no host config path (neither XDG_CONFIG_HOME nor HOME is set).', 'stop');
  if (!existsSync(file)) throw no('no-host-file', `the host file ${file} does not exist; define profile_sets there first.`, 'stop');
  let roles, host, doc;
  try {
    roles = kitRoles(ctx.kitRoot);
    host = hostSettings(ctx.env, roles);
    doc = parse(readFileSync(file, 'utf8'), file);
  } catch (e) { throw no('unreadable-choice', e.message, 'stop'); }
  const names = Object.keys(host.profileSets);
  if (want !== 'default' && !(want in host.profileSets))
    throw no('no-such-set', `the host file has no profile set "${want}"${didYouMean(want, [...names, 'default'])}; the defined sets are ${names.length ? names.join(', ') : 'none'} (or "default" to clear active_set).`);
  const next = {...doc};
  if (want === 'default') delete next.active_set;
  else next.active_set = want;
  const content = `# Host choice of models for govkit (docs/hand-over.md, "Models").\n${renderReadableYaml(next)}`;
  writeFileSync(file, content);
  return {output: want === 'default' ? `active profile set cleared in ${file} (using default profiles)\n` : `active profile set: ${want} (updated ${file})\n`};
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

function planningStarted(repo, plan) {
  try { const st = readStart(draftsBefore(repo, {name: plan, kind: 'plan', label: `plan ${plan}`})); return st?.action === 'planning' && st.target === `plan ${plan}`; } catch { return false; }
}
export function modelsSet(ctx, {plan, role, provider, model, thinking, owner}) {
  const {repo} = ctx, no = (code, why, cls = 'retry-safe') => refuse(code, cls, why, NOTHING_COMMITTED);
  if (typeof plan !== 'string' || !NAME.test(plan)) throw no('bad-name', `"${plan}" is not a valid plan name (lower-case letters, digits and hyphens).`);
  const draftDir = draftsBefore(repo, {name: plan});
  if (!hasBranch(repo, plan) && !resolveDraftIn(draftDir, plan) && !planningStarted(repo, plan))
    throw no('no-such-plan', `there is no plan "${plan}": it is neither an open plan nor a drafted one (govkit draft ${plan} plan --items <id>), and no planning has started for it.`);
  const words = String(owner ?? '').trim();
  if (!words) throw no('no-owner-words', 'a model choice for a change is recorded on the owner\'s words: give --owner "<their words>".');
  if (provider === undefined && model === undefined && thinking === undefined) throw no('no-choice', 'give --provider <name>, --model <id> and/or --thinking <effort>.');
  for (const [k, v] of [['provider', provider], ['model', model], ['thinking', thinking]]) if (v !== undefined && !text(v)) throw no('no-choice', `--${k} is empty.`);
  let roles;
  try { roles = kitRoles(ctx.kitRoot); } catch (e) { throw no('unreadable-choice', e.message, 'stop'); }
  if (!(role in roles)) throw no('no-such-role', `the kit has no role "${role}"${didYouMean(role, Object.keys(roles))}; the roles are ${Object.keys(roles).join(', ')}.`);
  let before;
  try { before = changeChoices(repo, plan, roles); } catch (e) { throw no('unreadable-choice', e.message, 'stop'); }
  // A choice of planner keeps the profile the work called for when it was made, so that it covers that profile and every weaker one and no stronger one.
  const called = role === 'planner' ? ratingsOf(repo, plan) : null;
  const entry = {...(provider !== undefined ? {provider} : {}), ...(model !== undefined ? {model} : {}), ...(thinking !== undefined ? {thinking} : {}), ...(called ? {profile: pickSlot('planner', {ratings: called}).slot} : {}), owner: words};
  const content = `# The owner's model choices for the change ${plan} (govkit models set). Each role's entry is replaced whole.\n${renderReadableYaml({...before.choices, [role]: entry})}`;
  const what = [provider !== undefined ? `provider ${provider}` : null, model !== undefined ? `model ${model}` : null, thinking !== undefined ? `thinking ${thinking}` : null].filter(Boolean).join(', ');
  try {
    commitRecords({repo, files: [{path: modelsFile(plan), content}], expect: {[modelsFile(plan)]: before.source}, message: `Model choice for ${plan}: ${role}: ${what}\n\nOwner: ${words}\n`});
  } catch (e) {
    if (e instanceof ConflictError) throw no('records-moved', e.message.split('\n')[0]);
    throw e;
  }
  return {output: `set for the change ${plan}: ${role}: ${what} (recorded on the ${RECORDS_BRANCH} branch with the owner's words)\n`};
}
