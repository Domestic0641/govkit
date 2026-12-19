// Pure rating/slot resolution, standing/reading-limit text, and choice coverage logic from models.mjs. No I/O imports.
import {isAbsolute, join} from 'node:path';
import {parseReadableYaml, inlineMapAt} from './yaml.mjs';
import {TIERS, TIER_ROLES, WORKERS, TASK_WORKERS, SLOTS, EFFORTS, tierRank, ratingWords} from './profiles.mjs';
import {phaseOneRatingsOf} from './ask-composer.mjs';

// The profile one automatic step above a failed eligible attempt in the loop: the executor is escalated once to strong-executor,
// and nothing escalates past `strong-executor`, so null for every other slot (plan mechanical-execution-loop, "Escalation"; docs/hand-over.md).
export function escalateProfile(profile) { return profile === 'executor' ? 'strong-executor' : null; }
export const LEVELS = ['kit', 'host', 'project', 'change', 'hand-over'];
export const UNIT_WORKFLOW = {planning: 'planner', research: 'worker', tasks: 'worker', 'plan-review': 'stage-1-plan-review', 'delivery-review': 'stage-1-change-review'};

export const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v);
export const text = v => typeof v === 'string' && v.trim() !== '';
export const FIELDS = ['provider', 'model', 'thinking'];

export function hostFile(env = {}) {
  if (text(env.XDG_CONFIG_HOME) && isAbsolute(env.XDG_CONFIG_HOME)) return join(env.XDG_CONFIG_HOME, 'govkit', 'model-roles.yaml');
  return text(env.HOME) ? join(env.HOME, '.config', 'govkit', 'model-roles.yaml') : null;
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

// Validates and normalizes `tiers:` + `workers:` (inside `profile_sets.<name>` or at top level) into the nine canonical slots; rejects legacy `profiles:`.
export function slotsOf(block, where, {all = false, only = false} = {}) {
  if (block === undefined) { if (all) throw new Error(`${where} cannot be read: it has no tiers or workers`); return {}; }
  if (!isMap(block)) throw new Error(`${where} is not a mapping`);
  if ('profiles' in block) throw new Error(`${where}: legacy "profiles" key is no longer supported; use "tiers" and "workers"`);
  if (only) for (const k of Object.keys(block)) if (k !== 'tiers' && k !== 'workers') throw new Error(`${where}.${k} is not a setting; a profile set has tiers and workers`);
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
    for (const name of Object.keys(block.workers)) {
      if (!WORKERS.includes(name) && name !== 'cheap-executor') throw new Error(`${where}: workers.${name} is not a worker; the workers are ${WORKERS.join(', ')}`);
    }
    const hasCheap = 'cheap-executor' in block.workers, hasExec = 'executor' in block.workers, hasStrong = 'strong-executor' in block.workers;
    if (hasCheap && hasExec && !hasStrong) {
      out.executor = choice(block.workers['cheap-executor'], `${where}: workers.cheap-executor`);
      out['strong-executor'] = choice(block.workers.executor, `${where}: workers.executor`);
    } else if (hasCheap && !hasExec) {
      out.executor = choice(block.workers['cheap-executor'], `${where}: workers.cheap-executor`);
      if (hasStrong) out['strong-executor'] = choice(block.workers['strong-executor'], `${where}: workers.strong-executor`);
    } else {
      for (const [name, v] of Object.entries(block.workers)) out[name] = choice(v, `${where}: workers.${name}`);
    }
    if (hasCheap && (hasExec && !hasStrong || !hasExec) && 'researcher' in block.workers)
      out.researcher = choice(block.workers.researcher, `${where}: workers.researcher`);
  }
  if (all) for (const n of SLOTS) {
    if (!(n in out)) throw new Error(`${where} cannot be read: slot ${n} is missing (the nine are ${SLOTS.join(', ')})`);
    if (!text(out[n].model) || !text(out[n].thinking)) throw new Error(`${where} cannot be read: slot ${n} has no model and thinking`);
  }
  return out;
}
export const lacks = (roles, role, where) => { if (!(role in roles)) throw new Error(`${where} names the role "${role}", which the kit lacks; the roles are ${Object.keys(roles).join(', ')}`); };
export const mergeSlots = (base, over) => Object.fromEntries(SLOTS.filter(n => base?.[n] || over?.[n]).map(n => [n, {...(base?.[n] ?? {}), ...(over?.[n] ?? {})}]));
export function resolveSlotsFrom(kit, host, project) {
  const out = {};
  for (const name of SLOTS) {
    const r = {name, provider: kit[name].provider ?? 'pi', model: kit[name].model, thinking: kit[name].thinking, providerLevel: 'kit', modelLevel: 'kit', thinkingLevel: 'kit'};
    for (const [level, layer] of [['host', host], ['project', project]]) for (const k of FIELDS) if (layer[name]?.[k] !== undefined) { r[k] = layer[name][k]; r[`${k}Level`] = level; }
    out[name] = r;
  }
  return out;
}

export const coverOf = (roles, role) => Object.entries(UNIT_WORKFLOW).filter(([, w]) => roles[role].workflows.includes(w)).map(([u]) => u);

// The factor and rating words are kept here, not imported from plan.mjs, so that plan.mjs can import this file without a cycle.
const FACTORS = ['risk', 'openness', 'reach'], RATINGS = ['low', 'middle', 'high'];
export function phaseOneRatingWords(started) {
  const ratings = phaseOneRatingsOf(started);
  return FACTORS.every(f => RATINGS.includes(ratings?.[f]?.rating)) ? ratingWords(ratings) : null;
}

const effortRank = e => EFFORTS.indexOf(String(e ?? '').toLowerCase());
export const modelAt = (m, e, p) => `${p && p !== 'pi' ? `${p} · ` : ''}${m ?? 'unknown model'}${e ? ` · ${e}` : ''}`;

// Direct single-slot comparison: same provider+model at same effort -> enough, strictly higher effort -> stronger, anything else -> weaker.
export function placeSession(session, target) {
  if (!session || !text(session.model)) return {state: 'cannot-tell', why: 'the session\'s model cannot be read'};
  const sp = session.provider ?? 'pi', tp = target?.provider ?? 'pi';
  if (sp !== tp || session.model !== target.model) return {state: 'weaker'};
  const mine = effortRank(session.thinking), want = effortRank(target.thinking);
  if (mine < 0) return {state: 'cannot-tell', why: 'the session\'s effort cannot be read'};
  if (want < 0 || mine < want) return {state: 'weaker'};
  return {state: mine === want ? 'enough' : 'stronger'};
}

// Default-deny worker ceiling: allows only a resolved (provider, model) matching the configured
// task worker slots or the researcher slot for research at or below its configured effort.
export function exceedsWorkerCeiling(resolved, slots, {unit = 'tasks'} = {}) {
  if (!resolved || !text(resolved.model)) return true;
  const rp = resolved.provider ?? 'pi';
  const re = effortRank(resolved.thinking);
  if (re < 0) return true;
  for (const name of unit === 'research' ? ['researcher'] : TASK_WORKERS) {
    const slot = slots?.[name];
    if (!slot || !text(slot.model)) continue;
    if ((slot.provider ?? 'pi') !== rp || slot.model !== resolved.model) continue;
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
export const exceptionCovers = (tuples, {task, provider, model, effort}) => tuples.some(c => c.task === task && c.provider === (provider ?? 'pi') && c.model === model && c.effort === String(effort ?? '').toLowerCase());

// The problem, or null, of one handed task whose Profile resolves above the worker ceiling. `exceptions`: {text, phase, approvedHash, currentHash};
// `preview` accepts a proposed exact tuple (the plan is not yet approved); `approved` also needs the committed approval's exceptions hash to match the plan's.
export function taskCeilingProblem({task, profile, slots, exceptions = {}}) {
  const slot = slots?.[profile];
  if (!slot || !text(slot.model) || !exceedsWorkerCeiling({provider: slot.provider ?? 'pi', model: slot.model, thinking: slot.thinking}, slots)) return null;
  const tuple = {task, provider: slot.provider ?? 'pi', model: slot.model, effort: slot.thinking};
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

export const coversChoice = (c, called) => !!c?.profile && tierRank(c.profile) >= 0 && tierRank(c.profile) >= tierRank(called);

export const readingLimitText = ({maxLines, tools, from}) => `A planning session reads at most ${maxLines} lines itself before research using ${tools.join(', ')} (${from === 'gates' ? 'the gate default' : 'set by the project'}).`;

export function standingAdvice(st, covered, plan) {
  const m = st.calledModel, call = modelAt(m.model, m.thinking, m.provider);
  const L = [`The work calls for ${st.called}: ${st.calledWhy}. ${standingLine(st)}`];
  if (st.state === 'weaker') L.push(covered ? 'The owner\'s choice of planner for this change covers it: carry on.'
    : `Stop and ask the owner before anything else is put to them: change this session's model to ${call} (recommended: it keeps what you have learned; do it with your host's own tool and run govkit models ${plan} to see the result; Paseo's agent tool takes the Paseo agent ID, not the printed session ID; on a host without a model-change tool, tell the owner how to change it), hand the planning to a new session on it (govkit hand ${plan} --unit planning --brief <file>), or carry on as it is. Record the answer with their words: govkit models set ${plan} planner [--provider <name>] --model <id> --thinking <effort> --owner "<their words>".`);
  else if (st.state === 'stronger') L.push(covered ? 'The owner has chosen the planner for this change: carry on.' : `The work can go to ${st.called} (${call}); you carry on, and your next ask to the owner offers the lower effort.`);
  else if (st.state === 'cannot-tell') L.push(`Go on, and name to the owner the slot called for (${st.called}: ${call}).`);
  else L.push('Carry on.');
  return L.join(' ');
}
