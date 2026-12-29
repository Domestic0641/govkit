// The project's govkit.yaml, read with git at a ref (the default ref, or a tree the merge built), never from a working tree.
import {readAt, commitOf, worktreesOf, defaultResolution, localDefaultName} from './git-store.mjs';
import {parseReadableYaml, inlineMapAt} from './yaml.mjs';
import {isMap} from './models-core.mjs';

export const POLICIES = ['manual', 'balanced', 'always'];
export const CONFIG_FILE = 'govkit.yaml';
// Dropped settings are still accepted (ignored and recorded in `out.dropped`) so existing projects keep updating.
const DROPPED_TOP = ['in_place', 'rating_minimums', 'models', 'tiers', 'workers', 'providers', 'active_providers'];
const ACTIVE_TOP = ['publication', 'check', 'actions', 'records', 'cleanup'];
const TOP = [...ACTIVE_TOP, ...DROPPED_TOP, 'planning'], ACTION_KEYS = ['rules', 'read'];
const CHECK_KEYS = ['command', 'timeout', 'feature', 'plan', 'quick'];
const CHECK_COMPAT = ['covers', 'level', 'file_limit', 'start_limit'];
const CHECK_DROPPED = ['none', 'ceiling', 'exclusive'];
export class ConfigError extends Error {
  constructor(message) { super(message); this.name = 'ConfigError'; }
}
const lines = v => Array.isArray(v) && v.every(x => typeof x === 'string' && x.trim() !== '' && !x.includes('\n'));

// check.feature: the feature tests' command, each set's test path with the folders it covers (`none`: folders that need no set), and each set's time.
function featureOf(f, bad) {
  if (!isMap(f)) throw bad('check.feature is not a mapping');
  for (const k of Object.keys(f)) if (!['command', 'timeout', 'sets'].includes(k)) throw bad(`check.feature.${k} is not a setting; feature has command, timeout and sets`);
  if (!lines(f.command) || !f.command.length) throw bad('check.feature.command is not a list of strings');
  const timeout = f.timeout === undefined ? 600 : f.timeout;
  if (!Number.isInteger(timeout) || timeout <= 0) throw bad('check.feature.timeout is not a whole number of seconds');
  if (!isMap(f.sets) || !Object.values(f.sets).every(lines)) throw bad('check.feature.sets is not a mapping of test paths (and none) to lists of folders');
  return {command: f.command, timeout, ceiling: timeout * 4, sets: f.sets};
}

// The settings in a file's text; `where` names it in a message. Throws ConfigError when it is malformed.
export function parseConfig(text, where = CONFIG_FILE) {
  const bad = why => new ConfigError(`${where} is malformed: ${why}`);
  const out = {publication: 'manual', check: null, actions: {}, records: {archivePlans: false}, dropped: []};
  if (text === null || text === undefined) return out;
  let doc;
  try { doc = parseReadableYaml(String(text)); } catch (e) {
    const at = e instanceof SyntaxError ? inlineMapAt(text) : null;
    throw bad(at === null ? e.message : `line ${at} has an inline {…} value; write it in block form, one key to a line`);
  }
  if (!isMap(doc)) throw bad('it is not a mapping');
  for (const k of Object.keys(doc)) {
    if (!TOP.includes(k)) throw bad(`"${k}" is not a setting; the settings are ${ACTIVE_TOP.join(', ')}`);
    if (DROPPED_TOP.includes(k)) out.dropped.push(k);
  }
  if ('planning' in doc) {
    const p = doc.planning;
    if (!isMap(p)) throw bad('planning is not a mapping');
    for (const k of Object.keys(p)) {
      if (k !== 'read_budget_lines') throw bad(`planning.${k} is not a setting`);
      out.dropped.push('planning.read_budget_lines');
    }
  }
  if ('records' in doc) {
    const r = doc.records;
    if (!isMap(r)) throw bad('records is not a mapping');
    for (const k of Object.keys(r)) if (!['archive_plans', 'remote'].includes(k)) throw bad(`records.${k} is not a setting; records has archive_plans and remote`);
    if ('archive_plans' in r) {
      if (typeof r.archive_plans !== 'boolean') throw bad('records.archive_plans is not true or false');
      out.records.archivePlans = r.archive_plans;
    }
    if ('remote' in r) {
      if (typeof r.remote !== 'string' || r.remote.trim() === '') throw bad('records.remote is not a remote name or none');
      const remote = r.remote.trim();
      if (remote === 'origin') throw bad('records.remote cannot be origin; leave it out to use origin');
      if (r.archive_plans === false) throw bad('records.archive_plans cannot be false beside records.remote');
      out.records.remote = remote; out.records.archivePlans = true;
    }
  }
  if ('cleanup' in doc) {
    const c = doc.cleanup, set = isMap(c) ? Object.entries(c) : [];
    if (!set.length || !set.every(([k, n]) => ['changes', 'growth'].includes(k) && Number.isInteger(n) && n > 0)) throw bad('cleanup has changes, growth or both, each a whole number over 0');
    out.cleanup = c;
  }
  if ('publication' in doc) {
    if (!POLICIES.includes(doc.publication)) throw bad(`publication is "${doc.publication}"; it is one of ${POLICIES.join(', ')}`);
    out.publication = doc.publication;
  }
  if ('check' in doc) {
    const c = doc.check;
    if (!isMap(c)) throw bad('check is not a mapping');
    const keys = Object.keys(c);
    for (const k of keys) {
      if (CHECK_DROPPED.includes(k)) out.dropped.push(`check.${k}`);
      else if (!CHECK_KEYS.includes(k) && !CHECK_COMPAT.includes(k)) throw bad(`check.${k} is not a setting; check has ${CHECK_KEYS.join(', ')}`);
    }
    const onlyDropped = keys.length > 0 && keys.every(k => CHECK_DROPPED.includes(k));
    if (!(onlyDropped && 'none' in c)) {
      if (!Array.isArray(c.command) || !c.command.length || !c.command.every(x => typeof x === 'string' && x)) throw bad('check.command is not a list of strings');
      const timeout = c.timeout === undefined ? 600 : c.timeout;
      if (!Number.isInteger(timeout) || timeout <= 0) throw bad('check.timeout is not a whole number of seconds');
      out.check = {command: c.command, timeout, ceiling: timeout * 4};
      if ('feature' in c) out.check.feature = featureOf(c.feature, bad);
      for (const k of ['plan', 'quick']) if (k in c) {
        if (!lines(c[k]) || !c[k].length) throw bad(`check.${k} is not a list of strings`);
        out.check[k] = c[k];
      }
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
// The settings in force: from the local default branch, else the one Git names, else the main
// checkout's HEAD. A local default branch counts before it is pushed.
export function settingsInForce(repo) {
  let ref;
  try { ref = defaultResolution(repo).ref; } catch { ref = commitOf(worktreesOf(repo)[0]?.path ?? repo, 'HEAD') ?? 'HEAD'; }
  const name = localDefaultName(repo, ref);
  const defRef = commitOf(repo, `refs/heads/${name}`) ? `refs/heads/${name}` : ref;
  return {defRef, config: readConfig(repo, defRef)};
}
