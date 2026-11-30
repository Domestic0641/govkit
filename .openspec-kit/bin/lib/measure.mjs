// Measuring a change or an idea (framework.md, command measure; change change-measurement-report): where its time, tokens,
// estimated cost and owner involvement went, from the target's records and the sessions' own records. Read-only. Names no
// harness: the session adapter reads the records (`usageRecords`). The report holds counts, session references and action
// names only: no message text and no path.
import {readFileSync} from 'node:fs';
import {homedir} from 'node:os';
import {dirname, join, isAbsolute} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseReadableYaml} from './yaml.mjs';
import {readAt, readChangeFile} from './git-store.mjs';
import {ideasRead} from './state.mjs';
import {parseRecord, get} from './records.mjs';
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
  const read = f => readChangeFile(repo, name, f)[0]?.text ?? null;
  return {ledger: read('ledger.md'), design: read('design.md')};
}
// the changes an idea became: the `became` dispositions of its ledger, whose target reads `change <name> @ <commit>`
function becameChanges(ledgerText) {
  return entriesOf(ledgerText).filter(e => get(e, 'kind') === 'disposition' && get(e, 'outcome') === 'became')
    .map(e => /^change (\S+)/.exec(String(get(e, 'target') ?? '').trim())?.[1]).filter(Boolean);
}

// ---- owner decisions (design decision 5)
const flat = t => String(t).replace(/[‘’‛]/g, "'").replace(/[“”‟]/g, '"').replace(/\s+/g, ' ').trim();
const quoted = line => [...String(line).matchAll(/"([^"]+)"|“([^”]+)”/g)].map(m => flat(m[1] ?? m[2])).filter(Boolean);
export function approvalWords(recordTexts, designText = null) {
  const seen = new Set();
  for (const t of recordTexts) for (const e of entriesOf(t)) {
    const a = String(get(e, 'authority') ?? '').trim();
    if (/^owner\b/i.test(a)) for (const w of quoted(a)) seen.add(w);
  }
  if (designText) {
    const lines = designText.split('\n'), at = lines.findIndex(l => /^## Owner answers\s*$/.test(l));
    if (at >= 0) for (let i = at + 1; i < lines.length && !/^## /.test(lines[i]); i++) for (const w of quoted(lines[i])) seen.add(w);
  }
  return seen.size;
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
    estimatedCost: estimate, unpriced: [...new Set(unpriced)], segments: segments.length};
}
const byAction = (segments, prices) => [...new Set(segments.map(s => s.action ?? 'none'))].sort()
  .map(a => ({action: a, ...summary(segments.filter(s => (s.action ?? 'none') === a), prices)}));

// ---- the report
export function measure({repo, target, env = process.env} = {}) {
  const t = parseTarget(target), top = primaryOf(repo), prices = loadPrices({repo: top, env});
  const ideas = ideasRead(top);
  let idea = null, changes = [], approvals = {}, hasRecords = false;
  const own = `${t.kind} ${t.name}`;
  if (t.kind === 'idea') {
    idea = t.name;
    const [intent, research, ledger] = ideaFiles(top, ideas, t.name);
    hasRecords = [intent, research, ledger].some(x => x !== null);
    changes = [...new Set(becameChanges(ledger))];
    approvals[own] = approvalWords([intent, research, ledger].filter(Boolean));
  }
  const texts = {};
  for (const n of t.kind === 'change' ? [t.name] : changes) {
    texts[n] = changeTexts(top, n);
    if (texts[n].ledger !== null) hasRecords = true;
    approvals[`change ${n}`] = approvalWords([texts[n].ledger].filter(Boolean), texts[n].design);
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
    const segs = found.records.flatMap(r => mine(r, target)), stops = approvals[target] ?? 0, s = summary(segs, prices);
    return {target, sessions: sessionsFor(target), totals: {...s, approvalStops: stops, questions: Math.max(0, s.ownerMessages - stops)}, byAction: byAction(segs, prices)};
  };
  const ownPart = part(own), changeParts = t.kind === 'idea' ? changes.map(n => part(`change ${n}`)) : [];
  const allSegs = found.records.flatMap(r => r.segments.filter(s => [own, ...changeParts.map(c => c.target)].includes(s.target)));
  const total = summary(allSegs, prices);
  total.approvalStops = [ownPart, ...changeParts].reduce((n, p) => n + p.totals.approvalStops, 0);
  total.questions = [ownPart, ...changeParts].reduce((n, p) => n + p.totals.questions, 0);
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
const line = (label, x) => `${label}: ${n(x.requests)} requests · tokens in ${n(x.input)}, out ${n(x.output)}, cache read ${n(x.cacheRead)}, cache write ${n(x.cacheWrite)} · cost ${money(x)} · elapsed ${dur(x.elapsedMs)}, active ${dur(x.activeMs)} · largest request ${n(x.largestRequest)}, compactions ${x.compactions}`;
export function render(r) {
  const out = [`${r.target} · measured from the sessions' own records`,
    `prices (estimate): ${r.prices.layers.map(l => `${l.layer} ${l.date ?? 'undated'}${l.source ? ` (${l.source})` : ''}`).join('; ') || 'none'}`];
  const block = (title, p) => {
    out.push('', `${title}: ${p.sessions.length} session${p.sessions.length === 1 ? '' : 's'}`);
    for (const s of p.sessions) out.push(`  ${s.reference} · ${s.profile ?? 'no profile'} · ${s.model ?? 'unknown model'} ${s.thinking ?? ''}`.trimEnd() + ` · ${s.actions.join(', ')}`, `    ${line('', s).replace(/^: /, '')}`);
    if (p.sessions.length) {
      out.push(`  ${line('total', p.totals)}`);
      out.push(`  owner involvement: ${p.totals.ownerMessages} owner messages · ${p.totals.approvalStops} approval stops · ${p.totals.questions} other questions`);
      out.push('  by action:', ...p.byAction.map(a => `    ${a.action}: ${n(a.requests)} requests · cost ${money(a)} · active ${dur(a.activeMs)} · owner messages ${a.ownerMessages}`));
    }
  };
  block(r.target, r.own);
  if (r.changes.length) {
    out.push('', 'changes of this idea:');
    for (const c of r.changes) out.push(`  ${c.target}: ${c.sessions.length} sessions · ${n(c.totals.requests)} requests · cost ${money(c.totals)} · elapsed ${dur(c.totals.elapsedMs)}, active ${dur(c.totals.activeMs)} · owner messages ${c.totals.ownerMessages} (${c.totals.approvalStops} approval stops, ${c.totals.questions} questions) · compactions ${c.totals.compactions}`);
    out.push('', line('total, the idea and its changes', r.total), `  owner involvement: ${r.total.ownerMessages} owner messages · ${r.total.approvalStops} approval stops · ${r.total.questions} other questions`);
  }
  if (r.handOffs.length) out.push('', 'started the planner without a label of its own (listed apart, not in the totals):', ...r.handOffs.map(h => h.missing ? `  ${h.reference}: its record was not found` : `  ${h.reference} · ${h.profile ?? 'no profile'} · ${n(h.requests)} requests`));
  if (r.notes.length) out.push('', 'notes:', ...r.notes.map(x => `  ${x}`));
  return out.join('\n');
}
