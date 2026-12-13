// Which model each role runs on (capabilities/model-selection.md; docs/hand-over.md, "Models"). Five levels, the narrowest winning,
// for the model and for the effort separately: the kit's config/model-roles.yaml, the host's file, the project's `models` in
// govkit.yaml (at the default branch), the change's models/<plan>.yaml (on the records branch), and one hand-over's own option.
// The ratings pick each role's profile (a model and an effort; profiles.mjs holds the six names and the rule). A role named at any of the four levels
// above the kit's still wins over the pick, for the model and the effort separately; the profiles themselves are read from the kit's file, the host's
// `profiles` and the project's `profiles` in govkit.yaml, the narrowest winning. Only the kit's file maps workflows to roles. A choice that cannot be read throws an Error naming the place and the fault; nothing
// is skipped or replaced. `govkit models` lists the result; `govkit models set` writes a change's choice.
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {isAbsolute, join} from 'node:path';
import {parseReadableYaml, renderReadableYaml, inlineMapAt} from './yaml.mjs';
import {readConfig} from './config.mjs';
import {defaultOrHead} from './inputs.mjs';
import {hasBranch, stageOf, draftDir, readStart} from './target.mjs';
// The drafts folder of a plan before its approval: the change's folder at the meaning stage, else the primary checkout's.
const draftsBefore = (repo, t) => draftDir(repo, t, stageOf(repo, t) === 'meaning' ? 'meaning' : 'intent');
import {readRecord, commitRecords} from './store.mjs';
import {ConflictError, readAt} from './git-store.mjs';
import {NAME, RECORDS_BRANCH, CHANGE_PREFIX, modelsFile, planFile} from './paths.mjs';
import {parsePlan, phaseOneRatingsOf, FACTORS, RATINGS} from './plan.mjs';
import {PROFILES, EFFORTS, profileRank, pickProfile, plannerProfile, ratingWords} from './profiles.mjs';
import {sessionNow} from './launch.mjs';
import {refuse, NOTHING_COMMITTED} from './refusal.mjs';
import {didYouMean} from './suggest.mjs';

export {PROFILES, EFFORTS, pickProfile, plannerProfile, ratingWords};

// The profile one automatic step above a failed eligible attempt in the loop: the cheap executor is escalated once to the standard executor,
// and nothing escalates past `executor`, so null for every other profile (plan mechanical-execution-loop, "Escalation"; docs/hand-over.md).
export function escalateProfile(profile) {
  return profile === 'cheap-executor' ? 'executor' : null;
}
export const LEVELS = ['kit', 'host', 'project', 'change', 'hand-over'];
// The workflow of the role each hand-over unit runs on (kit file: `workflows`). `planner` and `live-check` serve no unit.
export const UNIT_WORKFLOW = {planning: 'planner', research: 'worker', tasks: 'worker', 'plan-review': 'stage-1-plan-review', 'delivery-review': 'stage-1-change-review'};

const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v);
const text = v => typeof v === 'string' && v.trim() !== '';
const FIELDS = ['provider', 'model', 'thinking'];

// The host's file, or null when the environment has neither a usable XDG_CONFIG_HOME nor HOME (the home folder is never looked up another way).
export function hostFile(env = {}) {
  if (text(env.XDG_CONFIG_HOME) && isAbsolute(env.XDG_CONFIG_HOME)) return join(env.XDG_CONFIG_HOME, 'govkit', 'model-roles.yaml');
  return text(env.HOME) ? join(env.HOME, '.config', 'govkit', 'model-roles.yaml') : null;
}

// A file's or setting's text as a mapping, or throws naming `where`. An inline {…} value is not the kit's YAML.
function parse(source, where) {
  const inline = inlineMapAt(source);
  if (inline !== null) throw new Error(`${where} cannot be read: line ${inline} has an inline {…} value; write it in block form, one key to a line`);
  try { return parseReadableYaml(source); } catch (e) { throw new Error(`${where} cannot be read: ${String(e.message).split('\n')[0]}`); }
}
// A role's choice: only `allowed` keys; model and thinking, when given, non-empty strings; at least one of them.
function choice(v, where, allowed = FIELDS) {
  if (!isMap(v)) throw new Error(`${where} is not a mapping`);
  for (const k of Object.keys(v)) if (!allowed.includes(k)) throw new Error(`${where}.${k} is not a setting; it has ${allowed.join(', ')}`);
  for (const k of [...FIELDS, ...allowed.filter(a => a === 'owner' || a === 'profile')]) if (k in v && !text(v[k])) throw new Error(`${where}.${k} is not a non-empty string`);
  if ('profile' in v && !PROFILES.includes(v.profile)) throw new Error(`${where}.profile is "${v.profile}"; the profiles are ${PROFILES.join(', ')}`);
  if (!FIELDS.some(k => k in v)) throw new Error(`${where} names none of ${FIELDS.join(', ')}`);
  return Object.fromEntries(FIELDS.filter(k => k in v).map(k => [k, v[k]]));
}

// The kit's profiles: {name: {provider, model, thinking}} from config/model-roles.yaml, all six, in the kit's order.
export function kitProfiles(kitRoot) {
  const where = 'the kit\'s config/model-roles.yaml', doc = parse(readFileSync(join(kitRoot, 'config', 'model-roles.yaml'), 'utf8'), where);
  const out = profilesOf(doc.profiles, where, true);
  for (const name of PROFILES) out[name] = {provider: out[name].provider ?? 'pi', model: out[name].model, thinking: out[name].thinking};
  return out;
}
// A `profiles` block as {name: {model?, thinking?}}; `all`: the kit's own, which holds each of the six with both settings.
function profilesOf(block, where, all = false) {
  if (block === undefined) { if (all) throw new Error(`${where} cannot be read: it has no profiles`); return {}; }
  if (!isMap(block)) throw new Error(`${where}: profiles is not a mapping`);
  const out = {};
  for (const [name, v] of Object.entries(block)) {
    if (!PROFILES.includes(name)) throw new Error(`${where}: profiles.${name} is not a profile; the profiles are ${PROFILES.join(', ')} (a file changes a profile, it does not add one)`);
    out[name] = choice(v, `${where}: profiles.${name}`);
    if (all && !(text(out[name].model) && text(out[name].thinking))) throw new Error(`${where} cannot be read: profile ${name} has no model and thinking`);
  }
  if (all) for (const n of PROFILES) if (!(n in out)) throw new Error(`${where} cannot be read: profile ${n} is missing (the six are ${PROFILES.join(', ')})`);
  return out;
}

// The kit's roles: {role: {workflows, provider, model, thinking, defaultProfile}} from config/model-roles.yaml. A role's `default` names a profile
// (`profile:`, its fixed profile for work with no ratings) or, for the live check, a model and effort; a `default: {role: <other>}` takes that role's.
export function kitRoles(kitRoot) {
  const where = 'the kit\'s config/model-roles.yaml', doc = parse(readFileSync(join(kitRoot, 'config', 'model-roles.yaml'), 'utf8'), where), profiles = kitProfiles(kitRoot);
  if (!isMap(doc.roles)) throw new Error(`${where} cannot be read: it has no roles`);
  const out = {};
  for (const [role, spec] of Object.entries(doc.roles)) {
    if (!Array.isArray(spec?.workflows)) throw new Error(`${where} cannot be read: role ${role} has no workflows`);
    let tier = spec.default ?? {};
    if (tier.role) tier = doc.roles[tier.role]?.default ?? {};
    if (tier.profile !== undefined) {
      if (!PROFILES.includes(tier.profile)) throw new Error(`${where} cannot be read: role ${role} names the profile "${tier.profile}"; the profiles are ${PROFILES.join(', ')}`);
      out[role] = {workflows: spec.workflows, provider: tier.provider ?? profiles[tier.profile].provider ?? 'pi', defaultProfile: tier.profile, model: profiles[tier.profile].model, thinking: profiles[tier.profile].thinking};
      continue;
    }
    if (!text(tier.model) || !text(tier.thinking)) throw new Error(`${where} cannot be read: role ${role} has no default model and thinking`);
    out[role] = {workflows: spec.workflows, provider: tier.provider ?? 'pi', defaultProfile: null, model: tier.model, thinking: tier.thinking};
  }
  return out;
}
const lacks = (roles, role, where) => { if (!(role in roles)) throw new Error(`${where} names the role "${role}", which the kit lacks; the roles are ${Object.keys(roles).join(', ')}`); };

// Merges two profile maps (e.g. an active profile set and top-level `profiles`), with `over` winning per field.
function mergeProfiles(base, over) {
  const out = {};
  for (const name of PROFILES) if (base?.[name] || over?.[name]) out[name] = {...(base?.[name] ?? {}), ...(over?.[name] ?? {})};
  return out;
}
// The host's settings {roles, profiles, profileSets, activeSet}, all empty when the file is absent.
// Only `default` per role, as provider, model and/or thinking; `profiles` and `profile_sets.<name>` change profiles and name only the six.
function hostSettings(env, roles) {
  const file = hostFile(env), none = {roles: {}, profiles: {}, profileSets: {}, activeSet: null};
  if (!file) return none;
  let source;
  try { source = readFileSync(file, 'utf8'); } catch (e) {
    if (e.code === 'ENOENT') return none;
    throw new Error(`${file} cannot be read: ${e.code ?? e.message}`);
  }
  const doc = parse(source, file);
  for (const k of Object.keys(doc)) if (!['version', 'roles', 'profiles', 'profile_sets', 'active_set'].includes(k)) throw new Error(`${file}: "${k}" is not a setting; the host file has version, active_set, profile_sets, profiles and roles`);
  const directProfiles = profilesOf(doc.profiles, file), profileSets = {};
  if (doc.profile_sets !== undefined) {
    if (!isMap(doc.profile_sets)) throw new Error(`${file}: profile_sets is not a mapping`);
    for (const [setName, setBlock] of Object.entries(doc.profile_sets)) {
      if (setName === 'default') throw new Error(`${file}: profile_sets.default is reserved (use "govkit models use default" to clear active_set)`);
      profileSets[setName] = profilesOf(setBlock, `${file}: profile_sets.${setName}`);
    }
  }
  let activeSet = null;
  if (doc.active_set !== undefined) {
    if (!text(doc.active_set)) throw new Error(`${file}: active_set is not a non-empty string`);
    if (!(doc.active_set in profileSets)) throw new Error(`${file}: active_set is "${doc.active_set}", which is not in profile_sets (${Object.keys(profileSets).join(', ') || 'none defined'})`);
    activeSet = doc.active_set;
  }
  const out = {roles: {}, profiles: activeSet ? mergeProfiles(profileSets[activeSet], directProfiles) : directProfiles, profileSets, activeSet};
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
// The project's settings {models, profiles, profileSets, activeSet, intake}: from govkit.yaml at the default branch.
function projectSettings(repo, roles) {
  if (!repo) return {models: {}, profiles: {}, profileSets: {}, activeSet: null, intake: null};
  const ref = defaultOrHead(repo), where = `govkit.yaml (at ${String(ref).replace(/^refs\/heads\//, '')})`;
  const c = readConfig(repo, ref);   // a ConfigError already names the file and the fault
  for (const role of Object.keys(c.models)) lacks(roles, role, `${where}: models`);
  return {models: c.models, profiles: c.activeSet ? mergeProfiles(c.profileSets[c.activeSet], c.profiles) : c.profiles, profileSets: c.profileSets, activeSet: c.activeSet, intake: c.intake};
}
// The change's file text and choices ({role: {model?, thinking?, owner?}}); `file` is the path on the records branch.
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

// The six profiles with their provider, model and effort and the level each came from: {name: {provider, model, thinking, providerLevel, modelLevel, thinkingLevel}}.
// The narrowest wins, for provider, model and effort separately: the project's `profiles`, the host's, the kit's.
export function resolveProfiles({kitRoot, repo = null, env = {}, roles = kitRoles(kitRoot)}) {
  const kit = kitProfiles(kitRoot), host = hostSettings(env, roles).profiles, project = projectSettings(repo, roles).profiles, out = {};
  for (const name of PROFILES) {
    const r = {name, provider: kit[name].provider ?? 'pi', model: kit[name].model, thinking: kit[name].thinking, providerLevel: 'kit', modelLevel: 'kit', thinkingLevel: 'kit'};
    for (const [level, layer] of [['host', host], ['project', project]]) for (const k of FIELDS) if (layer[name]?.[k] !== undefined) { r[k] = layer[name][k]; r[`${k}Level`] = level; }
    out[name] = r;
  }
  return out;
}
// The profile that takes in new requests: the project's `intake`, else the strong planner.
export function intakeProfile(repo) {
  return (repo ? readConfig(repo, defaultOrHead(repo)).intake : null) ?? 'strong-planner';
}

// Each role with its model and effort and the level each came from: {role: {role, workflows, provider, model, thinking, modelLevel, thinkingLevel, profile, profileWhy, named}}.
// A role named at the hand-over, the change, the project or the host wins, for the model and the effort separately (`named`: [{field, level}]); otherwise the
// role gets the picked profile's model and effort, and its levels say where the profile's setting came from. The pick (profiles.mjs) takes `ratings` (the work's, or
// null for work with none) and, for a task, `taskProfile` ({name, reason}). The live check has no profile.
// `handOver` is one hand-over's own choice: {workflow, model?, thinking?}, applied to the role that covers the workflow.
export function resolveModels({kitRoot, repo = null, env = {}, plan = null, handOver = null, ratings = null, taskProfile = null}) {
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
    const pick = kit.defaultProfile === null ? null : pickProfile(role, {ratings, taskProfile: role === 'worker' ? taskProfile : null}), base = pick ? profiles[pick.profile] : null;
    const r = {role, workflows: kit.workflows, provider: base?.provider ?? kit.provider, model: base?.model ?? kit.model, thinking: base?.thinking ?? kit.thinking, providerLevel: base?.providerLevel ?? 'kit', modelLevel: base?.modelLevel ?? 'kit', thinkingLevel: base?.thinkingLevel ?? 'kit',
      profile: pick?.profile ?? null, profileWhy: pick?.why ?? null, named: []};
    for (const [level, choices] of layers) for (const k of FIELDS) if (choices[role]?.[k] !== undefined) {
      r[k] = choices[role][k]; r[`${k}Level`] = level;
      r.named = r.named.filter(n => n.field !== k); r.named.push({field: k, level});
    }
    out[role] = r;
  }
  return out;
}

// What a role covers: the hand-over units that run on it.
const coverOf = (roles, role) => Object.entries(UNIT_WORKFLOW).filter(([, w]) => roles[role].workflows.includes(w)).map(([u]) => u);

// ---- the ratings of the work, and where a session stands against the profile they call for
// The ratings of a change as words, or null when it has none yet: the committed plan on the change's branch, else the plan draft, else the first look in the
// start record of the planning. `plan` is the plan's name.
export function phaseOneRatingWords(started) {
  const ratings = phaseOneRatingsOf(started);
  return FACTORS.every(f => RATINGS.includes(ratings?.[f]?.rating)) ? ratingWords(ratings) : null;
}
export function ratingsOf(repo, plan) {
  if (!repo || typeof plan !== 'string' || !NAME.test(plan)) return null;
  const t = {name: plan, kind: 'plan', label: `plan ${plan}`};
  const committed = readAt(repo, `refs/heads/${CHANGE_PREFIX}${plan}`, planFile(plan));
  if (committed !== null) { const k = ratingWords(parsePlan(committed).ratings); if (k) return k; }
  try {
    const dir = draftsBefore(repo, t);
    let draft = null; try { draft = readFileSync(join(dir, 'plan.md'), 'utf8'); } catch { /* none */ }
    if (draft !== null) { const k = ratingWords(parsePlan(draft).ratings); if (k) return k; }
    const started = readStart(dir);
    if (started?.target === t.label) return phaseOneRatingWords(started);
  } catch { /* no drafts folder */ }
  return null;
}
// How efforts compare: the position in EFFORTS, or -1 for a word that is not one.
const effortRank = e => EFFORTS.indexOf(String(e ?? '').toLowerCase());
// Where a session stands on the profiles. `session`: {provider?, model, thinking} as read, or null; `profiles`: from resolveProfiles. A session counts as at least a profile when it runs that
// profile's provider and model, or a stronger profile's, at that one's effort or a higher one. Absent provider defaults to 'pi'. A provider+model no profile names counts as weaker (atLeast null, known true);
// a model with an effort that cannot be read is told and not stopped; nothing read is "cannot tell". {state: 'read' | 'cannot-tell', atLeast: profile | null}.
export function placeSession(session, profiles) {
  if (!session || !text(session.model)) return {state: 'cannot-tell', atLeast: null, why: 'the session\'s model cannot be read'};
  const sp = session.provider ?? 'pi', same = n => (profiles[n].provider ?? 'pi') === sp && profiles[n].model === session.model;
  const named = PROFILES.some(same), mine = effortRank(session.thinking);
  if (!named) return {state: 'read', atLeast: null};
  if (mine < 0) return {state: 'cannot-tell', atLeast: null, why: 'the session\'s effort cannot be read'};
  let best = null;
  for (const n of PROFILES) if (same(n) && mine >= effortRank(profiles[n].thinking) && effortRank(profiles[n].thinking) >= 0) best = n;
  return {state: 'read', atLeast: best};
}
// The session at work against the profile the work calls for: {called, calledWhy, session, atLeast, state: 'weaker' | 'enough' | 'stronger' | 'cannot-tell'}.
export function standing(ctx, ratings) { return standingAt(ctx, plannerProfile(ratings)); }
// The same against a profile named outright ({profile, why}), such as the project's intake profile.
export function standingAt(ctx, called) {
  const {kitRoot, repo, env} = ctx, profiles = resolveProfiles({kitRoot, repo, env}), session = sessionNow(ctx.launcher, env);
  const placed = placeSession(session, profiles), mineRank = placed.atLeast === null ? -1 : profileRank(placed.atLeast), calledRank = profileRank(called.profile);
  const state = placed.state === 'cannot-tell' ? 'cannot-tell' : mineRank < calledRank ? 'weaker' : mineRank > calledRank ? 'stronger' : 'enough';
  return {called: called.profile, calledWhy: called.why, calledModel: profiles[called.profile], session, atLeast: placed.atLeast, why: placed.why, state};
}
const modelAt = (m, e, p) => `${p && p !== 'pi' ? `${p} · ` : ''}${m ?? 'unknown model'}${e ? ` · ${e}` : ''}`;
// One line for the session at work: its provider (when not pi), model and effort, the profile it counts as, and the profile called for.
export function standingLine(st) {
  const s = st.session ? modelAt(st.session.model, st.session.thinking, st.session.provider) : null;
  if (st.state === 'cannot-tell') return `Session: ${s ?? 'cannot be read'} (${st.why}); the work calls for the ${st.called}. Nothing is stopped.`;
  return `Session: ${s}, which counts as ${st.atLeast ? `at least the ${st.atLeast}` : 'no profile (weaker than all)'}; the work calls for the ${st.called} (${st.calledWhy}): ${{weaker: 'weaker', enough: 'enough', stronger: 'stronger'}[st.state]}.`;
}
// A recorded choice of planner covers the profile called for when it was made for that one or a stronger one.
export function choiceCovers(repo, plan, called, roles) {
  let c;
  try { c = changeChoices(repo, plan, roles).choices.planner; } catch { return false; }
  return !!c?.profile && profileRank(c.profile) >= profileRank(called);
}
// The start of planning, before any rating: the profile the project takes requests in on and where the session stands against it. Stops nothing.
export function intakeText(ctx) {
  const name = intakeProfile(ctx.repo), st = standingAt(ctx, {profile: name, why: name === 'strong-planner' ? 'the profile this project takes requests in on, the kit\'s default' : 'the profile this project takes requests in on'});
  return `${standingLine(st)}\n${readingLimitLine(ctx.repo)}`;
}
// The number of files a planning session reads itself before research, and where the number came from (govkit.yaml's planning.read_limit, else the default).
export function readingLimitLine(repo) {
  const {readLimit, from} = repo ? readConfig(repo, defaultOrHead(repo)).planning : {readLimit: 3, from: 'default'};
  return `A planning session reads at most ${readLimit} ${readLimit === 1 ? 'file' : 'files'} itself before research (${from === 'default' ? 'the default' : 'set in govkit.yaml, planning.read_limit'}).`;
}
// What to tell the agent after the first look or a changed rating: the profile called for, the session's, and what follows.
export function standingText(ctx, plan, ratings, roles = kitRoles(ctx.kitRoot)) {
  const st = standing(ctx, ratings), covered = choiceCovers(ctx.repo, plan, st.called, roles), m = st.calledModel, call = modelAt(m.model, m.thinking, m.provider);
  const L = [`The work calls for the ${st.called}: ${st.calledWhy}. ${standingLine(st)}`];
  if (st.state === 'weaker') L.push(covered ? 'The owner\'s choice of planner for this change covers it: carry on.'
    : `Stop and ask the owner before anything else is put to them: change this session's model to ${call} (recommended: it keeps what you have learned; do it with your host's own tool and run govkit models ${plan} to see the result; Paseo's agent tool takes the Paseo agent ID, not the printed session ID; on a host without a model-change tool, tell the owner how to change it), hand the planning to a new session on it (govkit hand ${plan} --unit planning --brief <file>), or carry on as it is. Record the answer with their words: govkit models set ${plan} planner [--provider <name>] --model <id> --thinking <effort> --owner "<their words>".`);
  else if (st.state === 'stronger') L.push(covered ? 'The owner has chosen the planner for this change: carry on.' : `The work can go to the ${st.called} (${call}); you carry on, and your next ask to the owner offers the cheaper planner.`);
  else if (st.state === 'cannot-tell') L.push(`Go on, and name to the owner the profile called for (${st.called}: ${call}).`);
  else L.push('Carry on.');
  return L.join(' ');
}

// `govkit models [<plan>]`: each role with its profile, provider, model, effort, what decided each, and the work it covers; with a plan, the session at work too.
export function modelsList(ctx, {plan} = {}) {
  const ratings = plan ? ratingsOf(ctx.repo, plan) : null, roles = resolveModels({kitRoot: ctx.kitRoot, repo: ctx.repo, env: ctx.env, plan, ratings});
  const kit = kitRoles(ctx.kitRoot), hostActive = hostSettings(ctx.env, kit).activeSet, projActive = projectSettings(ctx.repo, kit).activeSet;
  const lines = [plan ? `Models for each role, with the choices of the change ${plan}${ratings ? ` and its ratings (openness ${ratings.openness}, reach ${ratings.reach})` : ' (it has no ratings yet)'}:` : 'Models for each role:'];
  if (projActive || hostActive) lines.push(`Active profile set: ${[projActive ? `${projActive} (project)` : null, hostActive ? `${hostActive} (host)` : null].filter(Boolean).join(', ')}.`);
  for (const r of Object.values(roles)) {
    const covers = coverOf(roles, r.role), by = r.named.length ? r.named.map(n => `your ${n.field} at the ${n.level} level`).join(' and ') : null;
    const why = r.profile === null ? 'the role has no profile; its model is the kit\'s' : by ? `decided by ${by}${r.named.length < FIELDS.length ? `; the rest by ${r.profileWhy}` : `; the profile it would pick is ${r.profile}`}` : r.profileWhy;
    lines.push(`- ${r.role}: ${r.provider} (${r.providerLevel}) · ${r.model} (${r.modelLevel}) · ${r.thinking} (${r.thinkingLevel}) · ${r.profile ? `profile ${r.profile}: ` : ''}${why} · ${covers.length ? `covers ${covers.join(', ')}` : 'no hand-over the kit starts runs on it'}`);
  }
  lines.push(`Levels, narrowest first: hand-over (one hand-over's option), change, project, host, kit.`);
  if (plan) lines.push(standingLine(standing(ctx, ratings)));
  return {output: lines.join('\n') + '\n', roles};
}

// `govkit models use <set>`: sets `active_set` in the host's model-roles.yaml (`default` clears it). Refuses an unknown set without touching the file.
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

// Whether planning has started for the plan (its start record names it), before a plan is drafted.
function planningStarted(repo, plan) {
  try { const st = readStart(draftsBefore(repo, {name: plan, kind: 'plan', label: `plan ${plan}`})); return st?.action === 'planning' && st.target === `plan ${plan}`; } catch { return false; }
}
// `govkit models set <plan> <role> [--provider <name>] [--model <id>] [--thinking <effort>] --owner "<their words>"`: one commit on the records branch.
// The role's entry in models/<plan>.yaml is replaced whole, with the owner's words beside the choice. Refuses, committing nothing, otherwise.
export function modelsSet(ctx, {plan, role, provider, model, thinking, owner}) {
  const {repo} = ctx, no = (code, why, cls = 'retry-safe') => refuse(code, cls, why, NOTHING_COMMITTED);
  if (typeof plan !== 'string' || !NAME.test(plan)) throw no('bad-name', `"${plan}" is not a valid plan name (lower-case letters, digits and hyphens).`);
  if (!hasBranch(repo, plan) && !existsSync(join(draftsBefore(repo, {name: plan}), 'plan.md')) && !planningStarted(repo, plan))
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
  const entry = {...(provider !== undefined ? {provider} : {}), ...(model !== undefined ? {model} : {}), ...(thinking !== undefined ? {thinking} : {}), ...(called ? {profile: plannerProfile(called).profile} : {}), owner: words};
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
