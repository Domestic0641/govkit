// Pure rating/profile resolution, standing/intake/reading-limit text, and choice coverage logic from models.mjs. No I/O imports.
import {isAbsolute, join} from 'node:path';
import {parseReadableYaml, inlineMapAt} from './yaml.mjs';
import {PROFILES, EFFORTS, profileRank, pickProfile, plannerProfile, ratingWords} from './profiles.mjs';
import {FACTORS, RATINGS, phaseOneRatingsOf} from './plan.mjs';

// The profile one automatic step above a failed eligible attempt in the loop: the cheap executor is escalated once to the standard executor,
// and nothing escalates past `executor`, so null for every other profile (plan mechanical-execution-loop, "Escalation"; docs/hand-over.md).
export function escalateProfile(profile) {
  return profile === 'cheap-executor' ? 'executor' : null;
}
export const LEVELS = ['kit', 'host', 'project', 'change', 'hand-over'];
// The workflow of the role each hand-over unit runs on (kit file: `workflows`). `planner` and `live-check` serve no unit.
export const UNIT_WORKFLOW = {planning: 'planner', research: 'worker', tasks: 'worker', 'plan-review': 'stage-1-plan-review', 'delivery-review': 'stage-1-change-review'};

export const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v);
export const text = v => typeof v === 'string' && v.trim() !== '';
export const FIELDS = ['provider', 'model', 'thinking'];

// The host's file, or null when the environment has neither a usable XDG_CONFIG_HOME nor HOME (the home folder is never looked up another way).
export function hostFile(env = {}) {
  if (text(env.XDG_CONFIG_HOME) && isAbsolute(env.XDG_CONFIG_HOME)) return join(env.XDG_CONFIG_HOME, 'govkit', 'model-roles.yaml');
  return text(env.HOME) ? join(env.HOME, '.config', 'govkit', 'model-roles.yaml') : null;
}

// A file's or setting's text as a mapping, or throws naming `where`. An inline {…} value is not the kit's YAML.
export function parse(source, where) {
  const inline = inlineMapAt(source);
  if (inline !== null) throw new Error(`${where} cannot be read: line ${inline} has an inline {…} value; write it in block form, one key to a line`);
  try { return parseReadableYaml(source); } catch (e) { throw new Error(`${where} cannot be read: ${String(e.message).split('\n')[0]}`); }
}
// A role's choice: only `allowed` keys; model and thinking, when given, non-empty strings; at least one of them.
export function choice(v, where, allowed = FIELDS) {
  if (!isMap(v)) throw new Error(`${where} is not a mapping`);
  for (const k of Object.keys(v)) if (!allowed.includes(k)) throw new Error(`${where}.${k} is not a setting; it has ${allowed.join(', ')}`);
  for (const k of [...FIELDS, ...allowed.filter(a => a === 'owner' || a === 'profile')]) if (k in v && !text(v[k])) throw new Error(`${where}.${k} is not a non-empty string`);
  if ('profile' in v && !PROFILES.includes(v.profile)) throw new Error(`${where}.profile is "${v.profile}"; the profiles are ${PROFILES.join(', ')}`);
  if (!FIELDS.some(k => k in v)) throw new Error(`${where} names none of ${FIELDS.join(', ')}`);
  return Object.fromEntries(FIELDS.filter(k => k in v).map(k => [k, v[k]]));
}
// A `profiles` block as {name: {model?, thinking?}}; `all`: the kit's own, which holds each of the six with both settings.
export function profilesOf(block, where, all = false) {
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
export const lacks = (roles, role, where) => { if (!(role in roles)) throw new Error(`${where} names the role "${role}", which the kit lacks; the roles are ${Object.keys(roles).join(', ')}`); };

// Merges two profile maps (e.g. an active profile set and top-level `profiles`), with `over` winning per field.
export function mergeProfiles(base, over) {
  const out = {};
  for (const name of PROFILES) if (base?.[name] || over?.[name]) out[name] = {...(base?.[name] ?? {}), ...(over?.[name] ?? {})};
  return out;
}

// The six profiles with their provider, model and effort mixed from the kit, host and project layers: {name: {provider, model, thinking, providerLevel, modelLevel, thinkingLevel}}.
// The narrowest wins, for provider, model and effort separately: the project's `profiles`, the host's, the kit's.
export function resolveProfilesFrom(kit, host, project) {
  const out = {};
  for (const name of PROFILES) {
    const r = {name, provider: kit[name].provider ?? 'pi', model: kit[name].model, thinking: kit[name].thinking, providerLevel: 'kit', modelLevel: 'kit', thinkingLevel: 'kit'};
    for (const [level, layer] of [['host', host], ['project', project]]) for (const k of FIELDS) if (layer[name]?.[k] !== undefined) { r[k] = layer[name][k]; r[`${k}Level`] = level; }
    out[name] = r;
  }
  return out;
}

// What a role covers: the hand-over units that run on it.
export const coverOf = (roles, role) => Object.entries(UNIT_WORKFLOW).filter(([, w]) => roles[role].workflows.includes(w)).map(([u]) => u);

// ---- the ratings of the work, and where a session stands against the profile they call for
// The ratings of a change as words, or null when it has none yet: the committed plan on the change's branch, else the plan draft, else the first look in the
// start record of the planning. `plan` is the plan's name.
export function phaseOneRatingWords(started) {
  const ratings = phaseOneRatingsOf(started);
  return FACTORS.every(f => RATINGS.includes(ratings?.[f]?.rating)) ? ratingWords(ratings) : null;
}
// How efforts compare: the position in EFFORTS, or -1 for a word that is not one.
const effortRank = e => EFFORTS.indexOf(String(e ?? '').toLowerCase());
export const modelAt = (m, e, p) => `${p && p !== 'pi' ? `${p} · ` : ''}${m ?? 'unknown model'}${e ? ` · ${e}` : ''}`;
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
// One line for the session at work: its provider (when not pi), model and effort, the profile it counts as, and the profile called for.
export function standingLine(st) {
  const s = st.session ? modelAt(st.session.model, st.session.thinking, st.session.provider) : null;
  if (st.state === 'cannot-tell') return `Session: ${s ?? 'cannot be read'} (${st.why}); the work calls for the ${st.called}. Nothing is stopped.`;
  return `Session: ${s}, which counts as ${st.atLeast ? `at least the ${st.atLeast}` : 'no profile (weaker than all)'}; the work calls for the ${st.called} (${st.calledWhy}): ${{weaker: 'weaker', enough: 'enough', stronger: 'stronger'}[st.state]}.`;
}
// A recorded choice of planner covers the profile called for when it was made for that one or a stronger one.
export const coversChoice = (c, called) => !!c?.profile && profileRank(c.profile) >= profileRank(called);
// The number of files a planning session reads itself before research, and where the number came from (govkit.yaml's planning.read_limit, else the default).
export function readingLimitText({readLimit, from}) {
  return `A planning session reads at most ${readLimit} ${readLimit === 1 ? 'file' : 'files'} itself before research (${from === 'default' ? 'the default' : 'set in govkit.yaml, planning.read_limit'}).`;
}
export const intakeLine = (st, readingLimit) => `${standingLine(st)}\n${readingLimit}`;
// What to tell the agent after the first look or a changed rating: the profile called for, the session's, and what follows.
export function standingAdvice(st, covered, plan) {
  const m = st.calledModel, call = modelAt(m.model, m.thinking, m.provider);
  const L = [`The work calls for the ${st.called}: ${st.calledWhy}. ${standingLine(st)}`];
  if (st.state === 'weaker') L.push(covered ? 'The owner\'s choice of planner for this change covers it: carry on.'
    : `Stop and ask the owner before anything else is put to them: change this session's model to ${call} (recommended: it keeps what you have learned; do it with your host's own tool and run govkit models ${plan} to see the result; Paseo's agent tool takes the Paseo agent ID, not the printed session ID; on a host without a model-change tool, tell the owner how to change it), hand the planning to a new session on it (govkit hand ${plan} --unit planning --brief <file>), or carry on as it is. Record the answer with their words: govkit models set ${plan} planner [--provider <name>] --model <id> --thinking <effort> --owner "<their words>".`);
  else if (st.state === 'stronger') L.push(covered ? 'The owner has chosen the planner for this change: carry on.' : `The work can go to the ${st.called} (${call}); you carry on, and your next ask to the owner offers the cheaper planner.`);
  else if (st.state === 'cannot-tell') L.push(`Go on, and name to the owner the profile called for (${st.called}: ${call}).`);
  else L.push('Carry on.');
  return L.join(' ');
}
