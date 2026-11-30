// Checks a mapping ledger (docs/mapping-brief.md) against its sources, the schema vocabulary,
// the catalogues and, when present, the workflow's drafts.
// Usage: node bin/check-mapping.mjs <workflow> [--kit <kit>] [--strict]   (kit: --kit, then OSGK_KIT, then bin/lib/kit.mjs's default)
//   reads conversion/<workflow>/{sources.txt,ledger.md,catalogue-additions.md,distillation.md,for-owner.md}
//         framework.md (actions and catalogues), docs/mapping-brief.md (decision register M<n>),
//         drafts/<workflow>.md (action drafts in framework.md format), if it exists; otherwise framework.md restricted to the ids in
//         history/adopted-drafts/<workflow>.md
//   --strict: after pass 4. No `review:` rows, no `*` placeholders, every action element resolves in the drafts.
import {readFileSync, existsSync, readdirSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parse, check, slug, CATALOGUES} from '../../../../openspec-kit2/bin/lib/framework.mjs';
import {readSources, required, splitRow} from '../../../../openspec-kit2/bin/lib/sources.mjs';
import {kitRoot} from '../../../../openspec-kit2/bin/lib/kit.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const workflow = args.find(a => !a.startsWith('--'));
const kit = kitRoot(root);
const strict = args.includes('--strict');
if (!workflow) { console.error('usage: node bin/check-mapping.mjs <workflow> [--kit path] [--strict]'); process.exit(2); }
const dir = join(root, 'conversion', workflow);
const read = f => existsSync(f) ? readFileSync(f, 'utf8') : null;
const problems = [], warnings = [];

// ---- ledger rows: | Row | Source | Statement | Destination | Note |
const ledger = read(join(dir, 'ledger.md'));
if (ledger === null) { console.error(`missing ${join(dir, 'ledger.md')}`); process.exit(1); }
const rows = ledger.split('\n').filter(l => /^\|\s*R\d+[a-z]?\s*\|/.test(l)).map(splitRow)
  .map(([row, source, statement, destination, note]) => ({row, n: Number(row.match(/\d+/)[0]), sub: /[a-z]$/.test(row), source: source.replace(/`/g, '').trim(), statement, destination: (destination ?? '').replace(/`/g, '').trim(), note: note ?? ''}));
if (!rows.length) problems.push('ledger has no rows');
// Rows are never deleted or renumbered. A split row keeps its number and adds a letter (R12a, R12b) right after R12.
let expect = 1;
for (const r of rows) {
  if (r.sub) { if (r.n !== expect - 1) problems.push(`${r.row}: a split row follows its parent R${r.n}`); continue; }
  if (r.n !== expect) problems.push(`${r.row}: rows must be contiguous and in order (expected R${expect}); never delete or renumber`);
  expect = r.n + 1;
}
const ids = new Set(rows.map(r => r.row));
for (const r of rows) if (r.sub && !ids.has('R' + r.n)) problems.push(`${r.row}: split row without its parent R${r.n}`);
for (const r of rows) {
  if (!r.statement) problems.push(`${r.row}: empty statement`);
  if (!r.destination) problems.push(`${r.row}: no destination`);
}

// ---- framework, drafts, additions
const fw = parse(readFileSync(join(kit, 'openspec-kit2', 'framework.md'), 'utf8'));
const draftsPath = join(root, 'drafts', `${workflow}.md`);
// When no draft is waiting, the workflow's adopted draft (history/adopted-drafts/<workflow>.md) names the actions and catalogue
// items it adopted, and `drafts` is framework.md restricted to those ids, so the strict, tracing and cross-ledger checks
// run against the current adopted text (C1, D7).
const adoptedPath = join(root, 'history', 'adopted-drafts', `${workflow}.md`);
const adoptedDraft = () => {
  const adopted = parse(readFileSync(adoptedPath, 'utf8')), doc = {...fw};
  doc.actions = fw.actions.filter(a => adopted.actions.some(x => x.id === a.id));
  for (const c of CATALOGUES) doc[c.key] = fw[c.key].filter(x => adopted[c.key].some(y => y.id === x.id));
  return doc;
};
const drafts = existsSync(draftsPath) ? parse(readFileSync(draftsPath, 'utf8')) : existsSync(adoptedPath) ? adoptedDraft() : null;
// Every workflow's drafts resolve ids (T1, 2026-10-26): a frame row may cite a fact drafted by planning. Only this workflow's drafts are checked.
const allDrafts = existsSync(join(root, 'drafts')) ? readdirSync(join(root, 'drafts')).filter(f => /^[a-z-]+\.md$/.test(f) && !f.endsWith('.mapping.md')).map(f => parse(readFileSync(join(root, 'drafts', f), 'utf8'))) : [];
const additions = read(join(dir, 'catalogue-additions.md')) ?? '';
const addIds = kind => new Set([...additions.matchAll(new RegExp(`^## ${kind}:([^\\s]+)`, 'gm'))].map(m => m[1]));
const catalogueIds = {};
for (const c of CATALOGUES) catalogueIds[c.key] = new Set([...fw[c.key], ...allDrafts.flatMap(d => d[c.key])].map(x => x.id));
const kindKey = {rule: 'rules', fact: 'facts', information: 'information', command: 'commands', profile: 'profiles'};
const actionIds = new Set([...fw.actions, ...allDrafts.flatMap(d => d.actions)].map(a => a.id).concat([...addIds('action')]));
// An action resolves from this workflow's drafts, then any other drafts file, then framework.md (2026-10-27): a frame row may
// name a step that the change workflow drafted and framework.md does not have yet.
const actionOf = id => (drafts?.actions ?? []).find(a => a.id === id) ?? allDrafts.flatMap(d => d.actions).find(a => a.id === id) ?? fw.actions.find(a => a.id === id);
const entryOf = (id, e) => [...allDrafts.flatMap(d => d.information), ...fw.information].find(c => c.id === id)?.entries?.find(x => x.name === e);
const brief = read(join(root, 'docs', 'mapping-brief.md')) ?? '';
const register = new Set([...brief.matchAll(/^\s*-?\s*\*\*(M\d+)\./gm)].map(m => m[1]));
const owner = read(join(dir, 'for-owner.md')) ?? '';
const distill = read(join(dir, 'distillation.md')) ?? '';

// ---- destination vocabulary
const STEP_FIELDS = ['sentence', 'options', 'ref', 'stop', 'ask', 'produces', 'mutates', 'blocked', 'invokes', 'passes', 'expects', 'then', 'of', 'against', 'isolation', 'review'];   // of, against, isolation: review steps (schema §3a, 2026-10-26); review: rows written while Review was a field, read as the review step that follows the named step (brief §13)
const DEST = new RegExp('^(?:' + [
  'action:(?<action>[a-z0-9.-]+)/(?:(?<afield>purpose|context|profile|notes)|step:(?<step>[a-z0-9-]+|\\*)(?:/(?<sfield>[a-z]+))?|record:(?<rec>[a-z-]+)\\.(?<entry>[a-z -]+)|route:(?<route>[a-z0-9-]+|\\*))',
  '(?<kind>rule|fact|information|command|profile):(?<cid>[a-z0-9.-]+)(?:\\.(?<centry>[a-z -]+))?',
  'preamble:(?<pre>[a-z0-9-]+)', 'tool:(?<tool>[a-z0-9-]+)', 'routing-layer:(?<rl>[a-z0-9-]+)',
  'superseded:(?<m>M\\d+)', 'left-to:(?<left>openspec|project|kit-mechanics)',
  'out-of-scope:(?<oos>.+)', 'dropped:(?<drop>.+)', 'conflict:(?<c>C\\d+)',
].join('|') + ')$');
const DEFAULT_ROUTES = ['blocked', 'findings'];
const counts = {};
for (const r of rows) {
  if (!r.destination) continue;
  let d = r.destination, review = false;
  if (d.startsWith('review:')) { review = true; d = d.slice(7).trim(); counts.review = (counts.review ?? 0) + 1; if (strict) problems.push(`${r.row}: review: rows must be resolved before --strict`); }
  const m = d.match(DEST);
  if (!m) { problems.push(`${r.row}: destination "${r.destination}" is not in the vocabulary`); continue; }
  const g = m.groups;
  const k = g.action ? `action:${g.action}` : d.split(':')[0];
  counts[k] = (counts[k] ?? 0) + 1;
  if (g.action) {
    if (!actionIds.has(g.action)) problems.push(`${r.row}: unknown action ${g.action}`);
    const a = actionOf(g.action);
    if (g.step) {
      if (g.step === '*') { if (strict) problems.push(`${r.row}: step placeholder * must be a label before --strict`); }
      else if (strict && drafts && a && !a.steps.some(s => s.label === g.step)) problems.push(`${r.row}: ${g.action} has no step \`${g.step}\` in the drafts`);
      if (g.sfield && !STEP_FIELDS.includes(g.sfield)) problems.push(`${r.row}: step field "${g.sfield}" is not one of ${STEP_FIELDS.join(', ')}`);
    }
    // blocked and findings: the preamble gives both to every action (schema §6), so they resolve without an explicit route (T6, 2026-10-26).
    if (g.route && g.route !== '*' && !DEFAULT_ROUTES.includes(g.route) && strict && drafts && a && !a.routes.some(x => slug(x.name) === g.route)) problems.push(`${r.row}: ${g.action} has no route "${g.route}" in the drafts (route slugs: ${a.routes.map(x => slug(x.name)).join(', ')})`);
    if (g.route === '*' && strict) problems.push(`${r.row}: route placeholder * must be a route before --strict`);
    if (g.rec && !entryOf(g.rec, g.entry) && !addIds('information').has(g.rec)) problems.push(`${r.row}: \`${g.rec}\` › ${g.entry} is not an entry in the Information catalogue or the additions`);
  }
  if (g.kind) {
    const ok = catalogueIds[kindKey[g.kind]].has(g.cid) || addIds(g.kind).has(g.cid);
    if (!ok) problems.push(`${r.row}: ${g.kind} \`${g.cid}\` is neither in the catalogue nor under "## ${g.kind}:${g.cid}" in catalogue-additions.md`);
    if (g.kind === 'information' && g.centry && !entryOf(g.cid, g.centry) && !new RegExp(`^## information:${g.cid}[\\s\\S]*?\\b${g.centry}\\b`, 'm').test(additions)) problems.push(`${r.row}: information \`${g.cid}\` has no entry "${g.centry}"`);
  }
  if (g.pre && ![...fw.topics, ...allDrafts.flatMap(d => d.topics)].some(t => t.id === g.pre)) warnings.push(`${r.row}: preamble topic \`${g.pre}\` is not a topic of framework.md`);
  if (g.m && !register.has(g.m)) problems.push(`${r.row}: ${g.m} is not in the decision register of docs/mapping-brief.md`);
  if (g.c && !new RegExp(`\\b${g.c}\\b`).test(owner)) problems.push(`${r.row}: ${g.c} is not described in for-owner.md`);
  if (review && (g.oos || g.drop)) warnings.push(`${r.row}: review: with out-of-scope/dropped; say what the alternative is in the Note`);
}

// ---- source coverage: every heading, yaml id and helper file has a row; every source resolves
const items = readSources(dir, kit);
for (const i of items.filter(i => i.missing)) problems.push(`source missing in kit: ${i.source}`);
// Ledger source cells are code spans, so the skeleton strips backticks from headings; compare without them.
const noTicks = s => s.replace(/`/g, '');
const covered = new Set(rows.map(r => r.source.replace(/\s+¶.*$/, '').trim()));
for (const i of required(items)) if (!covered.has(noTicks(i.source))) problems.push(`not in ledger: ${i.source}`);
const known = new Set(items.map(i => noTicks(i.source)));
for (const r of rows) if (r.source && !known.has(r.source) && !/^decision:M\d+$/.test(r.source) && !covered.has(r.source)) warnings.push(`${r.row}: source "${r.source}" is not a heading or paragraph of the source set (fine for a new paragraph row; check the locator)`);

// ---- distillation: every group names rows that exist; every distilled row is in a group
if (distill) {
  const groupRows = new Set([...distill.matchAll(/\bR\d+[a-z]?\b/g)].map(m => m[0]));
  for (const g of groupRows) if (!ids.has(g)) problems.push(`distillation.md names ${g}, which is not a ledger row`);
  for (const r of rows) if (/^(action|rule|fact|information|command|profile|preamble):/.test(r.destination) && !groupRows.has(r.row)) warnings.push(`${r.row}: goes to ${r.destination.split('/')[0]} but no distillation group lists it`);
}

// ---- drafts: schema invariants, and every element traces to a row or a decision
if (drafts) {
  // Catalogue items: this workflow's drafts first, then every other drafts file's, then framework.md's, so a fact's
  // Observed by resolves against the commands of every drafts/*.md (T4, 2026-10-26). Only this workflow's problems are reported.
  const merged = {...drafts};
  for (const c of CATALOGUES) { merged[c.key] = [];
    for (const x of [...drafts[c.key], ...allDrafts.flatMap(d => d[c.key]), ...fw[c.key]]) if (!merged[c.key].some(y => y.id === x.id)) merged[c.key].push(x); }
  merged.actions = [...drafts.actions, ...fw.actions.filter(x => !drafts.actions.some(y => y.id === x.id))];
  for (const p of check(merged)) if (drafts.actions.some(a => p.startsWith(a.id + ':')) || /^fact /.test(p)) problems.push(`drafts: ${p}`);
  const has = (re) => rows.some(r => re.test(r.destination.replace(/^review:/, '')));
  for (const a of drafts.actions) {
    const id = a.id.replace(/\./g, '\\.');
    if (!has(new RegExp(`^action:${id}/purpose$`))) warnings.push(`drafts: ${a.id} purpose has no row`);
    for (const s of a.steps) if (!has(new RegExp(`^action:${id}/step:${s.label}(/|$)`))) problems.push(`drafts: ${a.id} step \`${s.label}\` has no ledger row (add a row with source decision:M<n> if it comes from a decision)`);
    for (const r of a.routes) if (!has(new RegExp(`^action:${id}/route:${slug(r.name)}$`))) problems.push(`drafts: ${a.id} route "${r.name}" has no ledger row`);
    for (const r of a.records) if (!has(new RegExp(`^action:${id}/record:${r.id}\\.${r.entry}$`)) && !has(new RegExp(`^action:${id}/step:[a-z0-9-]+/produces$`))) warnings.push(`drafts: ${a.id} record \`${r.id}\` › ${r.entry} has no row`);
  }
}

// ---- rows other ledgers hold for actions this workflow drafts (AU12, 2026-10-27): each should be cited in this workflow's
// distillation on a line naming that workflow ("frame rows 878, 1092", "rows 707 to 712"), or it is never taken up.
// Actions only: an information item can be drafted by two workflows (change: proposal and design by planning, specs and
// tasks by change), so its rows do not say whose they are. Warnings only; the other ledger stays the other workflow's.
if (drafts) {
  const mine = new Set(drafts.actions.map(a => a.id));
  for (const w of readdirSync(join(root, 'conversion')).filter(w => w !== workflow)) {
    const other = read(join(root, 'conversion', w, 'ledger.md')); if (!other) continue;
    const lines = distill.split('\n').filter(l => new RegExp(`\\b${w}\\b`).test(l));
    const exact = new Set(lines.flatMap(l => [...l.matchAll(/\bR?(\d+[a-z]?)\b/g)].map(m => m[1]))), spans = [];
    for (const l of lines) for (const m of l.matchAll(/\bR?(\d+)[a-z]?\s*(?:[–-]|to)\s*R?(\d+)[a-z]?\b/g)) spans.push([+m[1], +m[2]]);
    for (const [row, , , dest] of other.split('\n').filter(l => /^\|\s*R\d+[a-z]?\s*\|/.test(l)).map(splitRow)) {
      const d = (dest ?? '').replace(/`/g, '').replace(/^review:/, '').trim(), m = d.match(/^action:([a-z0-9.-]+)\//), id = row.trim().slice(1), n = parseInt(id);
      if (m && mine.has(m[1]) && !exact.has(id) && !spans.some(([a, b]) => n >= a && n <= b)) warnings.push(`${w} ${row.trim()}: goes to ${d}, an action ${workflow} drafts, and ${workflow}'s distillation does not cite it`);
    }
  }
}
// ---- summary
console.log(`${rows.length} rows`);
console.log(drafts ? `drafts: ${existsSync(draftsPath) ? `drafts/${workflow}.md` : `framework.md restricted to the ${drafts.actions.length} actions adopted in history/adopted-drafts/${workflow}.md (their catalogue and preamble items are resolved, not traced)`}; the strict, tracing and cross-ledger checks run` : 'drafts: none; the strict, tracing and cross-ledger checks are skipped');
for (const [k, v] of Object.entries(counts).sort()) console.log(`  ${k}: ${v}`);
if (warnings.length) console.log(`${warnings.length} warnings:\n` + warnings.map(p => ' - ' + p).join('\n'));
if (problems.length) { console.error(`${problems.length} problems:\n` + problems.map(p => ' - ' + p).join('\n')); process.exitCode = 1; } else console.log('0 problems');
