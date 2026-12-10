// The project's govkit.yaml, read with git at a ref (the default ref, or a tree the merge built), never from a working tree.
//   publication: manual | balanced | always      (default manual)
//   check: {none: <why the project has no check>}      (the explicit way to say there is none; a reason is required, and not with command)
//   check: {command: [<strings>], timeout: <expected seconds, default 600>, ceiling: <seconds a run is stopped at, over timeout, default 4 × timeout>, exclusive: project|host (default project)}
//     and, with command, the test times (govkit/examples/test-times.mjs): file_limit: <seconds a test file may take in the run, default none>, start_limit: <seconds the whole run may take at Start, default 60>,
//     level: start|growing|large (default start; per-file limits are used from growing)
//   review: {fresh_delivery_over_lines: <changed lines over which a fresh session reviews the delivery, default 400>}
//   actions: {<action>: {rules: [<one line>], read: [<a path in the repository>]}}
//   models: {<role>: {provider: <name>, model: <id>, thinking: <effort>}}      (block form; the project's choice of provider, model and/or effort per role)
//   profiles: {<profile>: {provider: <name>, model: <id>, thinking: <effort>}}      (block form; changes a kit profile's provider, model and/or effort; names only the six profiles)
//   profile_sets: {<set>: {<profile>: {provider, model, thinking}}}      (block form; named sets of profile overrides)
//   active_set: <set>      (which set in profile_sets is active; top-level profiles layer on top)
//   intake: <profile>      (the profile that takes in new requests; a planner or architect profile; default strong-planner)
//   planning: {read_limit: <whole number, at least 0, default 3>}      (how many files a planning session reads itself before research)
//   in_place: [<a pattern of files safe to edit in place, one line each>]      (default IN_PLACE_DEFAULT: the read-me, this file and the text documents in docs/)
import {readAt, defaultResolution} from './git-store.mjs';
import {parseReadableYaml, inlineMapAt} from './yaml.mjs';
import {PROFILES, canTakeIn} from './profiles.mjs';
import {START_LIMIT, LEVELS} from './test-times.mjs';

export const POLICIES = ['manual', 'balanced', 'always'];
export const CONFIG_FILE = 'govkit.yaml';
// The files a session may edit in place when the project lists none: its read-me, its settings file and the text documents in its documents folder (no code, no site settings).
export const IN_PLACE_DEFAULT = ['README.md', CONFIG_FILE, 'docs/**/*.md', 'docs/**/*.txt'];
const TOP = ['publication', 'check', 'review', 'actions', 'models', 'profiles', 'profile_sets', 'active_set', 'intake', 'planning', 'in_place'], ACTION_KEYS = ['rules', 'read'], MODEL_KEYS = ['provider', 'model', 'thinking'];
export class ConfigError extends Error {
  constructor(message) { super(message); this.name = 'ConfigError'; }
}
const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v);
const lines = v => Array.isArray(v) && v.every(x => typeof x === 'string' && x.trim() !== '' && !x.includes('\n'));

// The settings in a file's text; `where` names it in a message. Throws ConfigError when it is malformed.
export function parseConfig(text, where = CONFIG_FILE) {
  const bad = why => new ConfigError(`${where} is malformed: ${why}`);
  const out = {publication: 'manual', check: null, noCheck: null, times: {fileLimit: null, startLimit: START_LIMIT, level: 'start'}, review: {fresh_delivery_over_lines: 400}, actions: {}, models: {}, profiles: {}, profileSets: {}, activeSet: null, intake: null, planning: {readLimit: 3, from: 'default'}, inPlace: {patterns: [...IN_PLACE_DEFAULT], from: 'default'}};
  if (text === null || text === undefined) return out;
  let doc;
  try { doc = parseReadableYaml(String(text)); } catch (e) {
    const at = e instanceof SyntaxError ? inlineMapAt(text) : null;
    throw bad(at === null ? e.message : `line ${at} has an inline {…} value; write it in block form, one key to a line`);
  }
  if (!isMap(doc)) throw bad('it is not a mapping');
  for (const k of Object.keys(doc)) if (!TOP.includes(k)) throw bad(`"${k}" is not a setting; the settings are ${TOP.join(', ')}`);
  if ('models' in doc) {
    const at = inlineMapAt(text);
    if (at !== null) throw bad(`line ${at} has an inline {…} value; write models in block form, one key to a line`);
    if (!isMap(doc.models)) throw bad('models is not a mapping');
    for (const [role, m] of Object.entries(doc.models)) {
      if (!isMap(m)) throw bad(`models.${role} is not a mapping`);
      for (const k of Object.keys(m)) if (!MODEL_KEYS.includes(k)) throw bad(`models.${role}.${k} is not a setting; a role has ${MODEL_KEYS.join(', ')}`);
      for (const k of MODEL_KEYS) if (k in m && !(typeof m[k] === 'string' && m[k].trim() !== '')) throw bad(`models.${role}.${k} is not a non-empty string`);
      if (!MODEL_KEYS.some(k => k in m)) throw bad(`models.${role} names none of ${MODEL_KEYS.join(', ')}`);
      out.models[role] = Object.fromEntries(MODEL_KEYS.filter(k => k in m).map(k => [k, m[k]]));
    }
  }
  const parseProfiles = (block, prefix) => {
    if (!isMap(block)) throw bad(`${prefix} is not a mapping`);
    const res = {};
    for (const [name, m] of Object.entries(block)) {
      if (!PROFILES.includes(name)) throw bad(`${prefix}.${name} is not a profile; the profiles are ${PROFILES.join(', ')} (a project changes a profile, it does not add one)`);
      if (!isMap(m)) throw bad(`${prefix}.${name} is not a mapping`);
      for (const k of Object.keys(m)) if (!MODEL_KEYS.includes(k)) throw bad(`${prefix}.${name}.${k} is not a setting; a profile has ${MODEL_KEYS.join(', ')}`);
      for (const k of MODEL_KEYS) if (k in m && !(typeof m[k] === 'string' && m[k].trim() !== '')) throw bad(`${prefix}.${name}.${k} is not a non-empty string`);
      if (!MODEL_KEYS.some(k => k in m)) throw bad(`${prefix}.${name} names none of ${MODEL_KEYS.join(', ')}`);
      res[name] = Object.fromEntries(MODEL_KEYS.filter(k => k in m).map(k => [k, m[k]]));
    }
    return res;
  };
  if ('profiles' in doc) {
    const at = inlineMapAt(text);
    if (at !== null) throw bad(`line ${at} has an inline {…} value; write profiles in block form, one key to a line`);
    out.profiles = parseProfiles(doc.profiles, 'profiles');
  }
  if ('profile_sets' in doc) {
    const at = inlineMapAt(text);
    if (at !== null) throw bad(`line ${at} has an inline {…} value; write profile_sets in block form, one key to a line`);
    if (!isMap(doc.profile_sets)) throw bad('profile_sets is not a mapping');
    for (const [setName, setBlock] of Object.entries(doc.profile_sets)) {
      if (setName === 'default') throw bad('profile_sets.default is reserved (use "govkit models use default" to clear active_set)');
      out.profileSets[setName] = parseProfiles(setBlock, `profile_sets.${setName}`);
    }
  }
  if ('active_set' in doc) {
    if (typeof doc.active_set !== 'string' || doc.active_set.trim() === '') throw bad('active_set is not a non-empty string');
    if (!(doc.active_set in out.profileSets)) throw bad(`active_set is "${doc.active_set}", which is not in profile_sets (${Object.keys(out.profileSets).join(', ') || 'none defined'})`);
    out.activeSet = doc.active_set;
  }
  if ('intake' in doc) {
    if (typeof doc.intake !== 'string' || !PROFILES.includes(doc.intake)) throw bad(`intake is "${doc.intake}"; it is one of ${PROFILES.filter(canTakeIn).join(', ')}`);
    if (!canTakeIn(doc.intake)) throw bad(`intake is "${doc.intake}", an executor profile; a request is taken in on ${PROFILES.filter(canTakeIn).join(', ')}`);
    out.intake = doc.intake;
  }
  if ('planning' in doc) {
    const p = doc.planning;
    if (!isMap(p)) throw bad('planning is not a mapping');
    for (const k of Object.keys(p)) if (k !== 'read_limit') throw bad(`planning.${k} is not a setting; planning has read_limit`);
    if ('read_limit' in p) {
      if (!Number.isInteger(p.read_limit) || p.read_limit < 0) throw bad('planning.read_limit is not a whole number, at least 0');
      out.planning = {readLimit: p.read_limit, from: 'govkit.yaml'};
    }
  }
  if ('in_place' in doc) {
    if (!lines(doc.in_place)) throw bad('in_place is not a list of one-line patterns (one file pattern to a line, such as "docs/**/*.md")');
    out.inPlace = {patterns: doc.in_place.map(x => x.trim()), from: 'govkit.yaml'};
  }
  if ('publication' in doc) {
    if (!POLICIES.includes(doc.publication)) throw bad(`publication is "${doc.publication}"; it is one of ${POLICIES.join(', ')}`);
    out.publication = doc.publication;
  }
  if ('check' in doc) {
    const c = doc.check;
    if (!isMap(c)) throw bad('check is not a mapping');
    if ('none' in c) {
      if ('command' in c) throw bad('check names both none and command; it is one or the other');
      if (typeof c.none !== 'string' || c.none.trim() === '') throw bad('check.none is not a reason (a non-empty string saying why the project has no check)');
      for (const k of Object.keys(c)) if (k !== 'none') throw bad(`check.${k} goes with check.command, not with check.none`);
      out.noCheck = c.none.trim();
    } else {
      if (!Array.isArray(c.command) || !c.command.length || !c.command.every(x => typeof x === 'string' && x)) throw bad('check.command is not a list of strings');
      const timeout = c.timeout === undefined ? 600 : c.timeout;
      if (!Number.isInteger(timeout) || timeout <= 0) throw bad('check.timeout is not a whole number of seconds');
      const ceiling = c.ceiling === undefined ? timeout * 4 : c.ceiling, exclusive = c.exclusive === undefined ? 'project' : c.exclusive;
      if (!Number.isInteger(ceiling) || ceiling <= timeout) throw bad('check.ceiling is not a whole number of seconds over check.timeout');
      if (!['project', 'host'].includes(exclusive)) throw bad(`check.exclusive is "${exclusive}"; it is project or host`);
      out.check = {command: c.command, timeout, ceiling, exclusive};
      for (const [key, name] of [['file_limit', 'fileLimit'], ['start_limit', 'startLimit']])
        if (key in c) {
          if (!Number.isInteger(c[key]) || c[key] <= 0) throw bad(`check.${key} is not a whole number of seconds, more than 0`);
          out.times[name] = c[key];
        }
      if ('level' in c) {
        if (!LEVELS.includes(c.level)) throw bad(`check.level is "${c.level}"; it is ${LEVELS.join(', ')}`);
        out.times.level = c.level;
      }
    }
  }
  if ('review' in doc) {
    const r = doc.review;
    if (!isMap(r)) throw bad('review is not a mapping');
    for (const k of Object.keys(r)) if (k !== 'fresh_delivery_over_lines') throw bad(`review.${k} is not a setting; review has fresh_delivery_over_lines`);
    if ('fresh_delivery_over_lines' in r) {
      if (!Number.isInteger(r.fresh_delivery_over_lines) || r.fresh_delivery_over_lines < 0) throw bad('review.fresh_delivery_over_lines is not a whole number of lines');
      out.review.fresh_delivery_over_lines = r.fresh_delivery_over_lines;
    }
  }
  if ('actions' in doc) {
    if (!isMap(doc.actions)) throw bad('actions is not a mapping');
    for (const [name, a] of Object.entries(doc.actions)) {
      if (!isMap(a)) throw bad(`actions.${name} is not a mapping`);
      for (const k of Object.keys(a)) if (!ACTION_KEYS.includes(k)) throw bad(`actions.${name}.${k} is not a setting; an action has ${ACTION_KEYS.join(' and ')}`);
      for (const k of ACTION_KEYS) if (k in a && !lines(a[k])) throw bad(`actions.${name}.${k} is not a list of one-line strings`);
      out.actions[name] = {rules: a.rules ?? [], read: a.read ?? []};
    }
  }
  return out;
}
// The settings at a ref (a commit, branch or tree id). No file: the defaults.
export function readConfig(repo, ref) {
  const text = readAt(repo, ref, CONFIG_FILE);
  return parseConfig(text, `${CONFIG_FILE} (at ${String(ref).replace(/^refs\/heads\//, '')})`);
}
// The settings as they stand on the default branch, whatever a change's own branch says (a change cannot widen what it is checked against).
export const readDefaultConfig = repo => readConfig(repo, defaultResolution(repo).ref);
