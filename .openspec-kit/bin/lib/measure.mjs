// Measuring a change or an idea (framework.md, command measure; change change-measurement-report): where its time, tokens,
// estimated cost and owner involvement went, from the target's records and the sessions' own records. Read-only. Names no
// harness: the session adapter reads the records (`usageRecords`). The report holds counts, session references and action
// names only: no message text and no path.
import {readFileSync} from 'node:fs';
import {homedir} from 'node:os';
import {dirname, join, isAbsolute} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseReadableYaml} from './yaml.mjs';
import {readAt, readChangeFile, git, defaultRef, revParse} from './git-store.mjs';
import {ideasRead} from './state.mjs';
import {parseRecord, get, numberOf, reviewLines} from './records.mjs';
import {primaryOf} from './project.mjs';
import {usageRecords} from './session-adapter.mjs';
import {trailerSessions} from '../session.mjs';

const KIT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const fail = (code, recovery, text) => Object.assign(new Error(`${code} (${recovery}): ${text}`), {code});
const text = v => typeof v === 'string' && v.trim().length > 0;
const map = v => v && typeof v === 'object' && !Array.isArray(v);

// ---- prices: the kit's table, then the host file, then the project's file, each replacing a model whole
const PRICE_KEYS = ['input', 'output', 'cache-read', 'cache-write'];
export function hostPricesPath(env = process.env) {
  if (text(env.XDG_CONFIG_HOME) && isAbsolute(env.XDG_CONFIG_HOME)) return join(env.XDG_CONFIG_HOME, 'osgk', 'prices.yaml');
  return join(text(env.HOME) ? env.HOME : homedir(), '.config', 'osgk', 'prices.yaml');
}
export function loadPrices({repo, env = process.env, kit = KIT} = {}) {
  const sources = [['kit', join(kit, 'config', 'prices.yaml'), 'config/prices.yaml'], ['host', hostPricesPath(env), 'the host file'],
    ...(repo ? [['project', join(repo, '.osgk', 'prices.yaml'), '.osgk/prices.yaml']] : [])];
  const models = {}, layers = [], problems = [];
  for (const [layer, path, where] of sources) {
    let raw; try { raw = readFileSync(path, 'utf8'); } catch (e) { if (layer === 'kit') problems.push(`the kit's price table cannot be read (${e.code ?? e.message})`); continue; }
    let file;
    try {
      file = parseReadableYaml(raw);
      if (file.version !== 1 || !map(file.models)) throw Error('version-or-models');
      for (const [name, p] of Object.entries(file.models)) if (!map(p) || !PRICE_KEYS.every(k => Number.isFinite(Number(p[k])))) throw Error(`prices:${name}`);
    } catch (e) { problems.push(`the ${layer} price table (${where}) is malformed (${e.message}) and was not used`); continue; }
    for (const [name, p] of Object.entries(file.models)) models[name] = Object.fromEntries(PRICE_KEYS.map(k => [k, Number(p[k])]));
    layers.push({layer, where, source: file.source ?? null, date: file.date ?? null, models: Object.keys(file.models)});
  }
  return {models, layers, problems};
}
const modelKey = name => String(name ?? '').split('/').pop();
function costOf(byModel, prices) {
  let estimate = 0; const unpriced = [];
  for (const [name, t] of Object.entries(byModel)) {
    const p = prices.models[modelKey(name)];
    if (!p) { unpriced.push(modelKey(name)); continue; }
    estimate += (t.input * p.input + t.output * p.output + t.cacheRead * p['cache-read'] + t.cacheWrite * p['cache-write']) / 1e6;
  }
  return {estimate, unpriced};
}

// ---- the target and its lineage
export function parseTarget(target) {
  const m = /^(change|idea) ([^\s/]+)$/.exec(String(target ?? '').trim());
  if (!m) throw fail('measure-target', 'retry-safe', `"${String(target ?? '').trim()}" is not "change <name>" or "idea <slug>"`);
  return {kind: m[1], name: m[2]};
}
const entriesOf = t => { try { return t ? parseRecord(t).entries : []; } catch { return []; } };
const ideaFiles = (repo, ideas, slug) => ['idea.md', 'research.md', 'ledger.md'].map(f => ideas ? readAt(repo, ideas.ref, `ideas/${slug}/${f}`) : null);
function changeTexts(repo, name) {
  const x = readChangeFile(repo, name, 'ledger.md')[0] ?? null;
  const other = f => readChangeFile(repo, name, f)[0]?.text ?? null;
  return {tasks: other('tasks.md'), design: other('design.md'), ledger: x?.text ?? null, ref: x?.tip ?? null, path: x ? `${x.path ?? `openspec/changes/${name}`}/ledger.md`.replace(/^\//, '') : null};
}
// the changes an idea became: the `became` dispositions of its ledger, whose target reads `change <name> @ <commit>`
function becameChanges(ledgerText) {
  return entriesOf(ledgerText).filter(e => get(e, 'kind') === 'disposition' && get(e, 'outcome') === 'became')
    .map(e => /^change (\S+)/.exec(String(get(e, 'target') ?? '').trim())?.[1]).filter(Boolean);
}

// ---- owner decisions (design decision 5)
// owner-stops-by-turn, task 9.2: an approval stop is an owner turn, not owner words. For each entry whose `authority` line does not start
// `none`, the stop is the latest owner turn before the commit that first held the entry; the distinct turns found are the count, however many
// entries rest on one turn. An entry with no owner turn before it counts none. Times are ISO strings (or anything Date parses); pure.
export function approvalStops(entryTimes, ownerTimes) {
  const owner = [...ownerTimes].map(t => Date.parse(t)).filter(Number.isFinite).sort((a, b) => a - b), found = new Set();
  for (const t of entryTimes) {
    const at = Date.parse(t); if (!Number.isFinite(at)) continue;
    let latest = null; for (const o of owner) { if (o < at) latest = o; else break; }
    if (latest !== null) found.add(latest);
  }
  return found.size;
}
// The time each such entry of a record file was first committed, as `nextRound` reads it: the first commit that added its `entry: <n>` line.
export function entryTimesOf(repo, ref, path, text) {
  // an archived change's file sits at openspec/changes/archive/<date>-<name>/..., where its first commit adds every entry at once; the
  // path it had before the archive is searched too, and the earliest commit wins. An idea's entries carry `version: <n>`, not `entry: <n>`.
  const m = /^openspec\/changes\/archive\/\d{4}-\d{2}-\d{2}-(.+?)\/(.+)$/.exec(path), paths = m ? [path, `openspec/changes/${m[1]}/${m[2]}`] : [path];
  const out = [];
  for (const e of entriesOf(text)) {
    if (/^none\b/i.test(String(get(e, 'authority') ?? '').trim()) || !String(get(e, 'authority') ?? '').trim()) continue;
    const n = numberOf(e), t = (git(repo, ['log', '--reverse', '--format=%cI', '-E', '-G', `^(entry|version): ${n}$`, ref, '--', ...paths], {soft: true}) ?? '').split('\n').filter(Boolean).sort((a, b) => Date.parse(a) - Date.parse(b))[0];
    if (t) out.push(t);
  }
  return out;
}

// ---- tool calls by class (change fewer-mechanical-steps, decision 6). The kept start of a call is used only to class it and is never printed.
export const CLASSES = ['kit command run', 'cards and rules read', 'records read', 'record written', 'git by hand', 'file mechanics', 'tests and checks run', 'refused command', 'judgment work'];
const ACTION_NAME = /^(?:idea|change|research|execute|review)\.[a-z-]+$/;
const RECORD_PATH = /(?:^|\/)(?:ledger|research|idea)\.md$|(?:^|\/)follow-ups\//;
const RECORD_READ = /(?:^|\/)openspec\/changes\//;
export function classOf({tool, start, refused}) {
  if (refused) return 'refused command';
  const t = String(tool).toLowerCase(), cmd = String(start).trim(), isFile = ['read', 'write', 'edit'].includes(t);
  const words = cmd.split(/\s+/), kit = /^(?:\.\/)?osgk$/.test(words[0] ?? '');
  if (t === 'bash' && kit) {
    const second = words[1] ?? '';
    if (words.includes('--part') || second === 'rule' || (ACTION_NAME.test(second) && !words.some(w => ['--route', '--step', '--run', '--status'].includes(w)))) return 'cards and rules read';
    return 'kit command run';
  }
  if (t === 'bash' && /^node\s+\.openspec-kit\/bin\//.test(cmd)) return 'kit command run';
  if (t === 'bash' && /^git(\s|$)/.test(cmd)) return 'git by hand';
  if (t === 'bash' && /check-|test/.test(cmd)) return 'tests and checks run';
  if (isFile && t !== 'read' && RECORD_PATH.test(cmd)) return 'record written';
  if (isFile && t === 'read' && (RECORD_PATH.test(cmd) || RECORD_READ.test(cmd))) return 'records read';
  if (isFile || (t === 'bash' && /^(?:cat|sed|grep|ls|cp|mv|mkdir|rm|head|tail)(\s|$)/.test(cmd))) return 'file mechanics';
  return 'judgment work';
}
const tally = segments => { const c = Object.fromEntries(CLASSES.map(k => [k, 0])); for (const s of segments) for (const call of s.calls ?? []) c[classOf(call)]++; return c; };

// ---- a change's commits, review counts and size (change fewer-mechanical-steps, decision 6). Counted, never judged.
// The commits are the change branch's own (its merge base with the default to its tip) or, once the branch is gone, the ones a merge into
// the default took in (the first merge whose message names the change).
function commitRange(repo, name) {
  let def = null; try { def = defaultRef(repo); } catch { return null; }
  const tip = ['refs/heads/change/' + name, 'refs/remotes/origin/change/' + name].map(r => revParse(repo, r)).find(Boolean);
  if (tip) { const base = git(repo, ['merge-base', def, tip], {soft: true})?.trim(); return base ? {base, tip} : null; }
  const m = (git(repo, ['log', def, '--merges', '--first-parent', '--format=%H', '-F', '--grep', `change/${name}`, '-1'], {soft: true}) ?? '').trim()
    || (git(repo, ['log', def, '--merges', '--first-parent', '--format=%H', '-F', '--grep', name, '-1'], {soft: true}) ?? '').trim();
  const base = m && revParse(repo, `${m}^1`), end = m && revParse(repo, `${m}^2`);
  return base && end ? {base, tip: end} : null;
}
const isRecordPath = (path, name) => path.startsWith(`openspec/changes/${name}/`) || path.startsWith(`openspec/changes/archive/`) && path.includes(`-${name}/`) || path.startsWith('ideas/') || path.startsWith('follow-ups/');
export function changeCounts(repo, name, ledgerText, tasksText, designText) {
  const out = {commits: null, reviews: [], size: null};
  const r = commitRange(repo, name);
  if (r) {
    const list = (git(repo, ['rev-list', '--no-merges', `${r.base}..${r.tip}`], {soft: true}) ?? '').split('\n').filter(Boolean);
    const kinds = {'records only': 0, 'code only': 0, mixed: 0};
    for (const c of list) {
      const files = (git(repo, ['show', '--no-renames', '--name-only', '--format=', c], {soft: true}) ?? '').split('\n').filter(Boolean);
      const rec = files.filter(f => isRecordPath(f, name)).length;
      kinds[!files.length || rec === files.length ? 'records only' : rec === 0 ? 'code only' : 'mixed']++;
    }
    out.commits = {total: list.length, ...kinds};
    let added = 0, removed = 0, files = 0;
    for (const l of (git(repo, ['diff', '--numstat', '--no-renames', r.base, r.tip], {soft: true}) ?? '').split('\n').filter(Boolean)) {
      const [a, d, ...f] = l.split('\t'), path = f.join('\t');
      if (isRecordPath(path, name)) continue;
      files++; added += Number(a) || 0; removed += Number(d) || 0;
    }
    const specFiles = (git(repo, ['ls-tree', '-r', '--name-only', r.tip, `openspec/changes/${name}/specs/`], {soft: true}) ?? '').split('\n').filter(Boolean).length;
    out.size = {added, removed, files, specFiles};
  }
  const tasks = String(tasksText ?? '').split('\n').filter(l => /^- \[[ xX]\] /.test(l)).length;
  const dec = (/^## Decisions\n([\s\S]*?)(?=^## |$(?![\s\S]))/m.exec(String(designText ?? ''))?.[1] ?? '').split('\n').filter(l => /^\d+\. /.test(l)).length;
  if (out.size) Object.assign(out.size, {tasks, decisions: dec});
  const byAction = {};
  for (const e of entriesOf(ledgerText).filter(e => get(e, 'kind') === 'review')) {
    const a = String(get(e, 'action') ?? 'review').trim() || 'review', x = byAction[a] ??= {entries: 0, openLines: 0};
    x.entries++; x.openLines += reviewLines(e).filter(l => l.open).length;
  }
  out.reviews = Object.entries(byAction).sort(([a], [b]) => a.localeCompare(b)).map(([action, x]) => ({action, ...x}));
  return out;
}

// ---- totals
const SUM = ['requests', 'input', 'output', 'cacheRead', 'cacheWrite', 'compactions', 'modelMs', 'toolMs', 'ownerMessages', 'recordedCost'];
function summary(segments, prices) {
  const t = Object.fromEntries(SUM.map(k => [k, 0])), byModel = {};
  let from = null, to = null, largestRequest = 0;
  for (const s of segments) {
    for (const k of SUM) t[k] += s[k];
    largestRequest = Math.max(largestRequest, s.largestRequest);
    if (s.from && (!from || Date.parse(s.from) < Date.parse(from))) from = s.from;
    if (s.to && (!to || Date.parse(s.to) > Date.parse(to))) to = s.to;
    for (const [m, b] of Object.entries(s.byModel)) { const x = byModel[m] ??= {input: 0, output: 0, cacheRead: 0, cacheWrite: 0}; for (const k of Object.keys(x)) x[k] += b[k]; }
  }
  const {estimate, unpriced} = costOf(byModel, prices);
  return {...t, largestRequest, elapsedMs: from && to ? Date.parse(to) - Date.parse(from) : 0, activeMs: t.modelMs + t.toolMs,
    estimatedCost: estimate, unpriced: [...new Set(unpriced)], segments: segments.length, calls: tally(segments)};
}
// The estimated cost per 100 code lines and per task; null when there is no such unit (printed as not applicable).
const perUnit = (cost, unpriced, size) => ({per100Lines: size && size.added + size.removed > 0 ? cost / (size.added + size.removed) * 100 : null, perTask: size && size.tasks > 0 ? cost / size.tasks : null, partial: unpriced.length > 0});
const byAction = (segments, prices) => [...new Set(segments.map(s => s.action ?? 'none'))].sort()
  .map(a => ({action: a, ...summary(segments.filter(s => (s.action ?? 'none') === a), prices)}));

// ---- the report
export function measure({repo, target, env = process.env} = {}) {
  const t = parseTarget(target), top = primaryOf(repo), prices = loadPrices({repo: top, env});
  const ideas = ideasRead(top);
  let idea = null, changes = [], entryTimes = {}, hasRecords = false;
  const own = `${t.kind} ${t.name}`;
  if (t.kind === 'idea') {
    idea = t.name;
    const [intent, research, ledger] = ideaFiles(top, ideas, t.name);
    hasRecords = [intent, research, ledger].some(x => x !== null);
    changes = [...new Set(becameChanges(ledger))];
    entryTimes[own] = ideas ? ['idea.md', 'research.md', 'ledger.md'].flatMap((f, i) => [intent, research, ledger][i] ? entryTimesOf(top, ideas.ref, `ideas/${t.name}/${f}`, [intent, research, ledger][i]) : []) : [];
  }
  const texts = {};
  for (const n of t.kind === 'change' ? [t.name] : changes) {
    texts[n] = changeTexts(top, n);
    if (texts[n].ledger !== null) hasRecords = true;
    entryTimes[`change ${n}`] = texts[n].ledger !== null && texts[n].ref ? entryTimesOf(top, texts[n].ref, texts[n].path, texts[n].ledger) : [];
  }
  if (t.kind === 'change') changes = [t.name];
  const names = t.kind === 'idea' ? [own, ...changes.map(n => `change ${n}`)] : [own];
  const seeds = [...new Set(names.flatMap(n => { try { return trailerSessions(top, n).map(s => s.reference); } catch { return []; } }))];
  const places = [top, ...changes.map(n => join(top, '.osgk-worktrees', n))];
  const found = usageRecords({places, names, seeds}, env);
  if (!hasRecords && !found.records.length) throw fail('measure-unknown', 'stop', `no record names ${own}`);

  const mine = (rec, target) => rec.segments.filter(s => s.target === target);
  const sessionsFor = target => found.records.map(r => {
    const segs = mine(r, target);
    return segs.length ? {reference: r.reference, profile: r.profile, startedBy: r.startedBy, model: modelKey(r.model), thinking: r.thinking,
      actions: [...new Set(segs.map(s => s.action ?? 'none'))].sort(), ...summary(segs, prices)} : null;
  }).filter(Boolean);
  const part = target => {
    const segs = found.records.flatMap(r => mine(r, target)), stops = approvalStops(entryTimes[target] ?? [], segs.flatMap(x => x.ownerTimes ?? [])), s = summary(segs, prices);
    const name = target.startsWith('change ') ? target.slice(7) : null, tx = name ? texts[name] : null;
    const counts = name ? changeCounts(top, name, tx?.ledger ?? null, tx?.tasks ?? null, tx?.design ?? null) : null;
    return {target, sessions: sessionsFor(target), totals: {...s, approvalStops: stops, questions: Math.max(0, s.ownerMessages - stops)}, byAction: byAction(segs, prices), ...(counts ? {counts, perUnit: perUnit(s.estimatedCost, s.unpriced, counts.size)} : {})};
  };
  const ownPart = part(own), changeParts = t.kind === 'idea' ? changes.map(n => part(`change ${n}`)) : [];
  const allSegs = found.records.flatMap(r => r.segments.filter(s => [own, ...changeParts.map(c => c.target)].includes(s.target)));
  const total = summary(allSegs, prices);
  total.approvalStops = [ownPart, ...changeParts].reduce((n, p) => n + p.totals.approvalStops, 0);
  total.questions = Math.max(0, total.ownerMessages - total.approvalStops);
  const none = found.records.flatMap(r => r.segments.filter(s => s.target === 'none'));
  const other = found.records.flatMap(r => r.segments.filter(s => s.target !== 'none' && ![own, ...changeParts.map(c => c.target)].includes(s.target)));
  const notes = [...prices.problems];
  if (!found.readable) notes.push('the sessions\' records cannot be read on this host: the counts below are empty, not zero work');
  if (none.length) notes.push(`${none.length} segment${none.length > 1 ? 's' : ''} of the target's sessions carry no label (${none.reduce((n, s) => n + s.requests, 0)} requests) and are not counted`);
  if (other.length) notes.push(`${other.length} segment${other.length > 1 ? 's' : ''} of the target's sessions belong to other targets and are not counted`);
  const handOffs = found.handOffs.map(h => h.missing ? {reference: h.reference, missing: true}
    : {reference: h.reference, profile: h.profile, requests: h.total.requests, input: h.total.input, output: h.total.output, cacheRead: h.total.cacheRead, cacheWrite: h.total.cacheWrite});
  return {target: own, kind: t.kind, idea, prices: {layers: prices.layers.map(({models, ...l}) => l)}, own: ownPart, changes: changeParts, total, handOffs, notes};
}

// ---- the text form
const n = v => Math.round(v).toLocaleString('en-US');
const dur = ms => { const s = Math.round(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? `${h} h ${m} min` : m ? `${m} min ${s % 60} s` : `${s} s`; };
const money = x => x.unpriced.length ? (x.estimatedCost ? `$${x.estimatedCost.toFixed(2)} + no price (${x.unpriced.join(', ')})` : `no price (${x.unpriced.join(', ')})`)
  : `$${x.estimatedCost.toFixed(2)}${x.recordedCost ? ` (recorded $${x.recordedCost.toFixed(2)})` : ''}`;
const usd = x => x === null ? 'not applicable' : `$${x.toFixed(2)}`;
const countLines = p => {
  const c = p.counts, o = [];
  if (c.commits) o.push(`  commits: ${c.commits.total} · records only ${c.commits['records only']} · code only ${c.commits['code only']} · mixed ${c.commits.mixed}`);
  else o.push('  commits: not found (no change branch and no merge of it)');
  o.push(`  reviews: ${c.reviews.length ? c.reviews.map(r => `${r.action} ${r.entries} ${r.entries === 1 ? 'entry' : 'entries'}, ${r.openLines} open ${r.openLines === 1 ? 'line' : 'lines'}`).join(' · ') : 'none'}`);
  if (c.size) {
    o.push(`  size: code +${c.size.added} -${c.size.removed} lines in ${c.size.files} files · ${c.size.tasks} tasks · ${c.size.decisions} design decisions · ${c.size.specFiles} spec delta files`);
    o.push(`  estimated cost per 100 code lines ${usd(p.perUnit.per100Lines)} · per task ${usd(p.perUnit.perTask)}${p.perUnit.partial ? ' (partial: some model has no price)' : ''}`);
  }
  return o;
};
const callsLine = c => CLASSES.map(k => `${k} ${c[k] ?? 0}`).join(' · ');
const line = (label, x) => `${label}: ${n(x.requests)} requests · tokens in ${n(x.input)}, out ${n(x.output)}, cache read ${n(x.cacheRead)}, cache write ${n(x.cacheWrite)} · cost ${money(x)} · elapsed ${dur(x.elapsedMs)}, active ${dur(x.activeMs)} · largest request ${n(x.largestRequest)}, compactions ${x.compactions}`;
export function render(r) {
  const out = [`${r.target} · measured from the sessions' own records`,
    `prices (estimate): ${r.prices.layers.map(l => `${l.layer} ${l.date ?? 'undated'}${l.source ? ` (${l.source})` : ''}`).join('; ') || 'none'}`];
  const block = (title, p) => {
    out.push('', `${title}: ${p.sessions.length} session${p.sessions.length === 1 ? '' : 's'}`);
    for (const s of p.sessions) out.push(`  ${s.reference} · ${s.profile ?? 'no profile'} · ${s.model ?? 'unknown model'} ${s.thinking ?? ''}`.trimEnd() + ` · ${s.actions.join(', ')}`, `    ${line('', s).replace(/^: /, '')}`, `    tool calls: ${callsLine(s.calls)}`);
    if (p.sessions.length) {
      out.push(`  ${line('total', p.totals)}`);
      out.push(`  owner involvement: ${p.totals.ownerMessages} owner messages · ${p.totals.approvalStops} approval stops · ${p.totals.questions} other questions`);
      out.push(`  tool calls: ${callsLine(p.totals.calls)}`);
      out.push('  by action:', ...p.byAction.map(a => `    ${a.action}: ${n(a.requests)} requests · cost ${money(a)} · active ${dur(a.activeMs)} · owner messages ${a.ownerMessages}`));
    }
    if (p.counts) out.push(...countLines(p));
  };
  block(r.target, r.own);
  if (r.changes.length) {
    out.push('', 'changes of this idea:');
    for (const c of r.changes) out.push(`  ${c.target}: ${c.sessions.length} sessions · ${n(c.totals.requests)} requests · cost ${money(c.totals)} · elapsed ${dur(c.totals.elapsedMs)}, active ${dur(c.totals.activeMs)} · owner messages ${c.totals.ownerMessages} (${c.totals.approvalStops} approval stops, ${c.totals.questions} questions) · compactions ${c.totals.compactions}`);
    out.push('', line('total, the idea and its changes', r.total), `  owner involvement: ${r.total.ownerMessages} owner messages · ${r.total.approvalStops} approval stops · ${r.total.questions} other questions`, `  tool calls: ${callsLine(r.total.calls)}`);
  }
  if (r.handOffs.length) out.push('', 'started the planner without a label of its own (listed apart, not in the totals):', ...r.handOffs.map(h => h.missing ? `  ${h.reference}: its record was not found` : `  ${h.reference} · ${h.profile ?? 'no profile'} · ${n(h.requests)} requests`));
  if (r.notes.length) out.push('', 'notes:', ...r.notes.map(x => `  ${x}`));
  return out.join('\n');
}
