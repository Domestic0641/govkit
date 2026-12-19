// The project's govkit.yaml, read with git at a ref (the default ref, or a tree the merge built), never from a working tree.
//   publication: manual | balanced | always      (default manual)
//   check: {none: <why the project has no check>}      (the explicit way to say there is none; a reason is required, and not with command)
//   check: {command: [<strings>], timeout: <expected seconds, default 600>, ceiling: <seconds a run is stopped at, over timeout, default 4 × timeout>, exclusive: project|host (default project)}
//     and, with command, the test times (govkit/examples/test-times.mjs): file_limit: <seconds a test file may take in the run, default none>, start_limit: <seconds the whole run may take at Start, default 60>,
//     level: start|growing|large (default start; per-file limits are used from growing)
//   review: {fresh_delivery_over_lines: <changed lines over which a fresh session reviews the delivery, default 400>}
//   review also has smoke_paths: [<a path prefix, one line each>] (default SMOKE_PATHS_DEFAULT): changes under them need a declared real smoke proof; only the default branch's list is trusted
//   actions: {<action>: {rules: [<one line>], read: [<a path in the repository>]}}
//   models: {<role>: {provider: <name>, model: <id>, thinking: <effort>}}      (block form; the project's choice of provider, model and/or effort per role)
//   tiers: {<low|medium|high>: {<planner|reviewer>: {provider: <name>, model: <id>, thinking: <effort>}}}      (block form; changes a tier role's provider, model and/or effort)
//   workers: {<cheap-executor|executor>: {provider: <name>, model: <id>, thinking: <effort>}}      (block form; changes a worker slot's provider, model and/or effort)
//   profile_sets: {<set>: {tiers: ..., workers: ...}}      (block form; named sets of tier and worker overrides)
//   active_set: <set>      (which set in profile_sets is active; top-level tiers/workers layer on top)
//   planning: {read_budget_lines: <whole number, at least 0>}      (planning inline research line budget)
//   in_place: [<a pattern of files safe to edit in place, one line each>]      (default IN_PLACE_DEFAULT: the read-me, this file and the text documents in docs/)
import {readAt, defaultResolution} from './git-store.mjs';
import {parseReadableYaml, inlineMapAt} from './yaml.mjs';
import {slotsOf} from './models-core.mjs';
import {START_LIMIT, LEVELS} from './test-times.mjs';

export const POLICIES = ['manual', 'balanced', 'always'];
export const CONFIG_FILE = 'govkit.yaml';
// The paths whose change (the command line and the kit's own workflow text) needs a declared real smoke proof when the project lists none.
export const SMOKE_PATHS_DEFAULT = ['bin/', 'cli/', 'govkit/bin/', 'govkit/cards/', 'govkit/rules/'];
const smokePrefix = p => (p.endsWith('/') ? p : `${p}/`);
// The files a session may edit in place when the project lists none: its read-me, its settings file and the text documents in its documents folder (no code, no site settings).
export const IN_PLACE_DEFAULT = ['README.md', CONFIG_FILE, 'docs/**/*.md', 'docs/**/*.txt'];
const TOP = ['publication', 'check', 'review', 'actions', 'models', 'tiers', 'workers', 'profile_sets', 'active_set', 'planning', 'in_place'], ACTION_KEYS = ['rules', 'read'], MODEL_KEYS = ['provider', 'model', 'thinking'];
export class ConfigError extends Error {
  constructor(message) { super(message); this.name = 'ConfigError'; }
}
const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v);
const lines = v => Array.isArray(v) && v.every(x => typeof x === 'string' && x.trim() !== '' && !x.includes('\n'));

// The settings in a file's text; `where` names it in a message. Throws ConfigError when it is malformed.
export function parseConfig(text, where = CONFIG_FILE) {
  const bad = why => new ConfigError(`${where} is malformed: ${why}`);
  const out = {publication: 'manual', check: null, noCheck: null, times: {fileLimit: null, startLimit: START_LIMIT, level: 'start'}, review: {fresh_delivery_over_lines: 400, smoke_paths: [...SMOKE_PATHS_DEFAULT]}, actions: {}, models: {}, slots: {}, profileSets: {}, activeSet: null, planning: {}, inPlace: {patterns: [...IN_PLACE_DEFAULT], from: 'default'}};
  if (text === null || text === undefined) return out;
  let doc;
  try { doc = parseReadableYaml(String(text)); } catch (e) {
    const at = e instanceof SyntaxError ? inlineMapAt(text) : null;
    throw bad(at === null ? e.message : `line ${at} has an inline {…} value; write it in block form, one key to a line`);
  }
  if (!isMap(doc)) throw bad('it is not a mapping');
  if ('profiles' in doc) throw bad('legacy "profiles" key is no longer supported; use "tiers" and "workers"');
  if ('intake' in doc) throw bad('legacy "intake" key is no longer supported (intake runs on the current session)');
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
  if ('tiers' in doc || 'workers' in doc) {
    const at = inlineMapAt(text);
    if (at !== null) throw bad(`line ${at} has an inline {…} value; write tiers and workers in block form, one key to a line`);
    try { out.slots = slotsOf(doc, where); } catch (e) { throw bad(e.message.startsWith(`${where}: `) ? e.message.slice(where.length + 2) : e.message); }
  }
  if ('profile_sets' in doc) {
    const at = inlineMapAt(text);
    if (at !== null) throw bad(`line ${at} has an inline {…} value; write profile_sets in block form, one key to a line`);
    if (!isMap(doc.profile_sets)) throw bad('profile_sets is not a mapping');
    for (const [setName, setBlock] of Object.entries(doc.profile_sets)) {
      if (setName === 'default') throw bad('profile_sets.default is reserved (use "govkit models use default" to clear active_set)');
      try { out.profileSets[setName] = slotsOf(setBlock, `profile_sets.${setName}`, {only: true}); } catch (e) { throw bad(e.message); }
    }
  }
  if ('active_set' in doc) {
    if (typeof doc.active_set !== 'string' || doc.active_set.trim() === '') throw bad('active_set is not a non-empty string');
    if (!(doc.active_set in out.profileSets)) throw bad(`active_set is "${doc.active_set}", which is not in profile_sets (${Object.keys(out.profileSets).join(', ') || 'none defined'})`);
    out.activeSet = doc.active_set;
  }
  if ('planning' in doc) {
    const p = doc.planning;
    if (!isMap(p)) throw bad('planning is not a mapping');
    for (const k of Object.keys(p)) if (k !== 'read_budget_lines') throw bad(`planning.${k} is not a setting; planning has read_budget_lines`);
    if ('read_budget_lines' in p && (!Number.isInteger(p.read_budget_lines) || p.read_budget_lines < 0)) throw bad('planning.read_budget_lines is not a whole number, at least 0');
    const budget = p.read_budget_lines;
    if (budget !== undefined) out.planning.readBudgetLines = budget;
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
    for (const k of Object.keys(r)) if (!['fresh_delivery_over_lines', 'smoke_paths'].includes(k)) throw bad(`review.${k} is not a setting; review has fresh_delivery_over_lines and smoke_paths`);
    if ('smoke_paths' in r) {
      const sp = r.smoke_paths;
      if (!lines(sp) || !sp.length) throw bad('review.smoke_paths is not a non-empty list of one-line paths (a folder such as "src/cli/" or one file)');
      for (const x of sp) if (x.trim().startsWith('/') || x.includes('\\') || x.trim().split('/').includes('..') || /[*?]/.test(x)) throw bad(`review.smoke_paths has "${x}", which is not a path inside the repository (no leading /, "..", backslash or wildcard)`);
      out.review.smoke_paths = sp.map(x => x.trim());
    }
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
// The smoke paths a change is held to: always the default branch's list. `weaker` names the default branch's paths that the working branch's own
// govkit.yaml no longer covers; a change that weakens its own list is refused at Gate 6, never obeyed.
export function trustedSmokePaths(repo, ref = 'HEAD') {
  const paths = readDefaultConfig(repo).review.smoke_paths;
  let branch = null;
  try { branch = readConfig(repo, ref).review.smoke_paths; } catch { branch = null; }
  return {paths, weaker: branch ? weakerSmokePaths(branch, paths) : []};
}
// The trusted paths a branch's list does not cover (a branch path covers a trusted one it equals or contains).
export const weakerSmokePaths = (branch, trusted) => trusted.filter(t => !branch.some(b => t === b || smokePrefix(t).startsWith(smokePrefix(b))));
