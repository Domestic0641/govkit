// The project's govkit.yaml, read with git at a ref (the default ref, or a tree the merge built), never from a working tree.
import {git, readAt, commitOf, worktreesOf, defaultResolution} from './git-store.mjs';
import {parseReadableYaml, inlineMapAt} from './yaml.mjs';
import {slotsOf, providersOf, activeProvidersOf, matrixSlotsOf, deliverySlotsOf} from './models-core.mjs';
import {namedFilesIn} from './gates-core.mjs';
import {readCovers} from './covers-core.mjs';

export const POLICIES = ['manual', 'balanced', 'always'];
export const CONFIG_FILE = 'govkit.yaml';
// `in_place` is still accepted, and ignored: the in-place path was retired, and a project's settings that name it stay readable.
const TOP = ['publication', 'check', 'actions', 'models', 'tiers', 'workers', 'providers', 'active_providers', 'planning', 'records', 'cleanup', 'rating_minimums', 'in_place'], ACTION_KEYS = ['rules', 'read'], MODEL_KEYS = ['provider', 'model', 'thinking'];
export class ConfigError extends Error {
  constructor(message) { super(message); this.name = 'ConfigError'; }
}
const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v);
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

// rating_minimums: under reach or risk, under middle or high, the files and folders that need at least that rating.
function minimumsOf(m, bad) {
  const at = 'rating_minimums', filled = v => isMap(v) && Object.keys(v).length > 0, out = {reach: [], risk: []};
  if (!filled(m)) throw bad(`${at} is not a mapping of reach and risk`);
  for (const [factor, levels] of Object.entries(m)) {
    if (!Object.hasOwn(out, factor)) throw bad(`${at}.${factor} is not a setting; ${at} has reach and risk`);
    if (!filled(levels)) throw bad(`${at}.${factor} is not a mapping of middle and high`);
    for (const [minimum, paths] of Object.entries(levels)) {
      const key = `${at}.${factor}.${minimum}`;
      if (!['middle', 'high'].includes(minimum)) throw bad(`${key} is not a setting; ${at}.${factor} has middle and high`);
      if (!lines(paths) || !paths.length) throw bad(`${key} is not a list of paths`);
      for (const path of paths.map(p => p.trim())) {
        const parts = path.replace(/\\/g, '/').split('/');
        if (parts[0] === '' || /^[A-Za-z]:/.test(path) || parts.includes('..') || path.includes('*') || parts.every(p => p === '' || p === '.'))
          throw bad(`${key} holds "${path}"; a path is inside the project, is not the whole of it and has no .. or *`);
        out[factor].push({path, minimum});
      }
    }
  }
  return out;
}

// The settings in a file's text; `where` names it in a message. Throws ConfigError when it is malformed.
export function parseConfig(text, where = CONFIG_FILE) {
  const bad = why => new ConfigError(`${where} is malformed: ${why}`);
  const out = {publication: 'manual', check: null, noCheck: null, actions: {}, models: {}, slots: {}, providers: {}, activeProviders: {}, matrixSlots: {}, deliverySlots: {}, planning: {}, records: {archivePlans: false}, ratingMinimums: null};
  if (text === null || text === undefined) return out;
  let doc;
  try { doc = parseReadableYaml(String(text)); } catch (e) {
    const at = e instanceof SyntaxError ? inlineMapAt(text) : null;
    throw bad(at === null ? e.message : `line ${at} has an inline {…} value; write it in block form, one key to a line`);
  }
  if (!isMap(doc)) throw bad('it is not a mapping');
  for (const k of Object.keys(doc)) if (!TOP.includes(k)) throw bad(`"${k}" is not a setting; the settings are ${TOP.join(', ')}`);
  try {
    out.providers = providersOf(doc.providers, where); out.activeProviders = activeProvidersOf(doc.active_providers, out.providers, where);
    out.matrixSlots = matrixSlotsOf(out.providers, out.activeProviders, where);
    out.deliverySlots = deliverySlotsOf(out.providers, out.activeProviders, where);
  } catch (e) { throw bad(e.message.startsWith(`${where}: `) ? e.message.slice(where.length + 2) : e.message); }
  if ('providers' in doc || 'active_providers' in doc) { const at = inlineMapAt(text); if (at !== null) throw bad(`line ${at} has an inline {…} value; write it in block form`); }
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
  if ('planning' in doc) {
    const p = doc.planning;
    if (!isMap(p)) throw bad('planning is not a mapping');
    for (const k of Object.keys(p)) if (k !== 'read_budget_lines') throw bad(`planning.${k} is not a setting; planning has read_budget_lines`);
    if ('read_budget_lines' in p && (!Number.isInteger(p.read_budget_lines) || p.read_budget_lines < 0)) throw bad('planning.read_budget_lines is not a whole number, at least 0');
    const budget = p.read_budget_lines;
    if (budget !== undefined) out.planning.readBudgetLines = budget;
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
  if ('rating_minimums' in doc) out.ratingMinimums = minimumsOf(doc.rating_minimums, bad);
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
      if ('feature' in c) out.check.feature = featureOf(c.feature, bad);
      if ('covers' in c) {
        const {covers, problems} = readCovers(c.covers);
        if (problems.length) throw bad(problems.join('; '));
        out.check.covers = covers;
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
// The settings as they stand on the default branch, whatever a change's own branch says (a change cannot widen what it is checked against).
export const readDefaultConfig = repo => readConfig(repo, defaultResolution(repo).ref);
// The settings in force, as minimum ratings are read: from the local default branch, else the one Git names, else the main
// checkout's HEAD. A local default branch counts before it is pushed.
export function settingsInForce(repo) {
  let ref;
  try { ref = defaultResolution(repo).ref; } catch { ref = commitOf(worktreesOf(repo)[0]?.path ?? repo, 'HEAD') ?? 'HEAD'; }
  let name = ref.replace(/^refs\/heads\//, '');
  for (const r of (git(repo, ['remote'], {soft: true}) ?? '').split('\n').filter(Boolean))
    if (name.startsWith(`${r}/`) && commitOf(repo, `refs/heads/${name.slice(r.length + 1)}`)) name = name.slice(r.length + 1);
  const defRef = commitOf(repo, `refs/heads/${name}`) ? `refs/heads/${name}` : ref;
  return {defRef, config: readConfig(repo, defRef)};
}

// Whether the settings at one commit hold the entry; no file there holds nothing. A read that fails throws.
function holdsAt(repo, commit, {factor, path, minimum}) {
  if (!git(repo, ['ls-tree', commit, '--', CONFIG_FILE])) return false;
  const text = git(repo, ['cat-file', 'blob', `${commit}:${CONFIG_FILE}`]);
  // A version from before the setting is not parsed: it may hold settings the kit has since retired.
  return /^rating_minimums:/m.test(text) && (parseConfig(text).ratingMinimums?.[factor] ?? []).some(m => m.path === path && m.minimum === minimum);
}
// What the default branch's history says about one minimum entry ({factor, path, minimum}): since when it has been listed, how
// many accepted changes wrote its path after that, the date of the last and whether the path is there. null: cannot tell.
export function entryUse(repo, defRef, entry) {
  try {
    const log = (...a) => git(repo, ['log', '--first-parent', '--format=%H %cs', ...a]).split('\n').filter(Boolean).map(l => l.split(' '));
    let added = null;
    for (const version of log(defRef, '--', CONFIG_FILE)) {
      if (!holdsAt(repo, version[0], entry)) break;
      added = version;
    }
    if (!added) return null;
    const [path] = namedFilesIn([entry.path], [entry.path]);   // the path as Git spells it
    const changes = log('--grep=^Govkit-Route: accepted$', `${added[0]}..${defRef}`, '--', `:(literal)${path}`);
    return {since: added[1], changes: changes.length, last: changes[0]?.[1] ?? null, exists: git(repo, ['ls-tree', '-r', '--name-only', defRef, '--', path]) !== ''};
  } catch { return null; }
}
