// Checks the table against the originals and the trial text.
// Usage: node check.mjs <openspec-kit2 dir at the base> [--summary | --owner]      run from the repository root
//   --owner prints, in Markdown, every removed sentence with its reason and trace, the `later` rows and the rules printed on demand
// 1. Every sentence of the four actions (Purpose and steps) and of the rules their steps cite is in exactly one row.
// 2. Every placement is one the README defines.
// 3. A row marked `kept` has each of its sentences word for word in the place it names: the trial card, or the trial text of the rule.
// 2a. Every row except a sentence kept unchanged has a reason; `later` is used only for a rule's paragraph.
// 4. A rule marked `on demand` is unchanged or extended only, and a trial step names it with the command that prints it.
// 5. A removal, a shortening and a move into code or a template has a Trace; every ledger row a Trace cites exists.
// 6. Every rule a trial step cites exists, and no trial step cites a rule the table sends elsewhere whole.
// 7. A removal marked `repeats` names, in backticks, a rule or an always-on topic that reaches every trial card the removed
//    sentence was on: the rule is always-on, or a step of that trial action cites it; or the reason names a step of that action, or quotes words that are on that card.
// 8. No line of a trial step is lost by the kit's parser: every word of each step in text/actions.md is in the parsed step.
// Reads only. Exit 1 on any problem.
import {readFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {scope, ruleUnits, actionUnits, ACTIONS} from './split.mjs';
import {sectionsOf, trialFramework} from './build.mjs';
import {ledger} from './trace.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), T = join(HERE, '..');
const kit = process.argv[2]; if (!kit) { console.error('usage: node check.mjs <openspec-kit2 dir at the base> [--summary]'); process.exit(2); }
const problems = [], bad = m => problems.push(m), norm = t => String(t).replace(/\s+/g, ' ').trim();
const s = await scope(kit);
// the trial framework, parsed with the kit's own parser
const {parse, rulesOf} = await import(join(process.cwd(), kit, 'bin/lib/framework.mjs').replace(/^(?!\/)/, '/'));
// A nested list item (five spaces) is read here as an item of the step: the kit's parser at the base drops it, and patch 00 of the trial makes it keep it.
const trial = parse(trialFramework(readFileSync(join(kit, 'framework.md'), 'utf8'), readFileSync(join(T, 'text/actions.md'), 'utf8').replace(/^ {5}- /gm, '   - '), readFileSync(join(T, 'text/rules.md'), 'utf8')));
const cardText = id => { const a = trial.actions.find(x => x.id === id); return norm([a.fields.Purpose, ...a.steps.map(x => x.text)].join('\n').replace(/\*\*/g, '').replace(/^- /gm, '')); };   // bullets and bold leads are layout, not words
const ruleText = id => norm(trial.rules.find(r => r.id === id)?.fields.Statement ?? '');
const baseRule = id => s.d.rules.find(r => r.id === id);

const PLACE = /^(card|rule)(?: \(([^)]+)\))? · (kept|shortened|on demand)$|^(template|code|later)$|^removed · (repeats|held|unprompted)$/;
const LEDGERS = ['planning', 'frame', 'change', 'change-initiate', 'complete', 'execute', 'review'], cache = new Map();
const led = n => { if (!cache.has(n)) cache.set(n, ledger(n)); return cache.get(n); };
const rowsOf = file => { const out = new Map(); let id = null;
  for (const l of readFileSync(join(T, 'table', file), 'utf8').split('\n')) { const h = l.match(/^## (\S+)\s*$/); if (h) { id = h[1]; out.set(id, []); continue; }
    if (!id || !l.startsWith('| ') || /^\| Sentences \|/.test(l) || /^\|---/.test(l)) continue;
    const c = l.replace(/^\|/, '').replace(/\|\s*$/, '').split('|').map(x => x.trim()); if (c.length !== 4) { bad(`${file} ${id}: a row has ${c.length} cells, not 4: ${l.slice(0, 60)}`); continue; }
    out.get(id).push({units: c[0], place: c[1], why: c[2], trace: c[3]}); }
  return out; };
// unit specs: rules "1.1–1.4, 2.2"; actions "<label> 1–3" (one label for each row)
const expand = (us, spec, where) => { const out = [], lab = spec.match(/^([a-z][a-z-]*) (.+)$/), pre = lab ? lab[1] + ' ' : '';
  for (const x of (lab ? lab[2] : spec).split(/,\s*/)) { const [a, b] = x.split('–').map(y => pre + y.trim()), i = us.findIndex(u => u.id === a), j = b === pre + 'undefined' || !x.includes('–') ? i : us.findIndex(u => u.id === b);
    if (i < 0 || j < i) { bad(`${where}: "${x}" names no sentence`); continue; } out.push(...us.slice(i, j + 1)); }
  return out; };
const count = {}, flagged = [], summary = [], later = [], removed = [];
const item = (kind, id, us, rows) => { const seen = new Map();
  if (!rows) { bad(`${id}: no section in the table`); return; }
  for (const r of rows) { const where = `${id} ${r.units}`, m = r.place.match(PLACE);
    if (!m) { bad(`${where}: placement "${r.place}" is not defined`); continue; }
    const kindOf = m[1] ?? m[4] ?? 'removed', form = m[3] ?? m[5] ?? '', key = m[1] ? `${m[1]} · ${form}` : m[4] ?? `removed · ${form}`;
    const mine = expand(us, r.units, where);
    for (const u of mine) { if (seen.has(u.id)) bad(`${id}: sentence ${u.id} is in two rows`); seen.set(u.id, r); count[key] = (count[key] ?? 0) + 1; }
    if (m[5] === 'unprompted') flagged.push(where);
    if (form === 'kept' || form === 'on demand') { const dest = m[2] ?? (kindOf === 'card' ? (kind === 'action' ? id : null) : (kind === 'rule' ? id : null));
      if (!dest) { bad(`${where}: "${r.place}" needs the ${kindOf} it names in brackets`); continue; }
      const text = kindOf === 'card' ? (trial.actions.some(a => a.id === dest) ? cardText(dest) : null) : (trial.rules.some(x => x.id === dest) ? ruleText(dest) : null);
      if (text === null) { bad(`${where}: no ${kindOf} ${dest}`); continue; }
      for (const u of mine) if (!text.includes(norm(u.text)) && !text.includes(norm(u.text.replace(/^\*\*[^*]+\*\* /, '')))) bad(`${where}: sentence ${u.id} is not word for word in the trial ${kindOf} ${dest}: "${norm(u.text).slice(0, 70)}…"`);
      if (form === 'on demand') { const all = ACTIONS.map(cardText).join(' '); if (!all.includes('`' + dest + '`') && !new RegExp('osgk rule [^`]*' + dest.replace(/\./g, '\\.')).test(all)) bad(`${where}: no trial step names ${dest}`);
        if (ACTIONS.some(a => rulesOf(trial.actions.find(x => x.id === a)).includes(dest))) bad(`${where}: ${dest} is on demand, but a trial step cites it, so it is pasted`); } }
    const needsTrace = kindOf === 'removed' || form === 'shortened' || kindOf === 'code' || kindOf === 'template';
    if (needsTrace && !r.trace) bad(`${where}: "${r.place}" needs a Trace`);
    if (form !== 'kept' && form !== 'on demand' && !r.why) bad(`${where}: no reason`);
    if (kindOf === 'later') { later.push({id, units: r.units, why: r.why, n: mine.length}); if (kind !== 'rule') bad(`${where}: later is for a rule's paragraph only`); }
    for (const part of r.trace.split(/;(?![^(]*\))/).map(x => x.trim()).filter(Boolean)) { const lm = part.match(/^([a-z-]+) (R\d.*)$/);
      if (lm && LEDGERS.includes(lm[1])) { for (const row of lm[2].split(/,\s*/)) { if (!/^R\d+[a-z]?$/.test(row)) bad(`${where}: "${row}" is not a ledger row`); else if (!led(lm[1]).has(row)) bad(`${where}: ledger ${lm[1]} has no row ${row}`); } }
      else if (!/^(owner|item|change|frame decision|the rules' own rows)\b/.test(part)) bad(`${where}: Trace "${part.slice(0, 40)}" names neither ledger rows nor a decision`); }
    if (m[5] === 'repeats') { // 7
      const cards = kind === 'action' ? [id] : ACTIONS.filter(a => rulesOf(s.d.actions.find(x => x.id === a)).includes(id));
      const named = [...r.why.matchAll(/`([a-z-]+(?:\.[a-z-]+)?)`/g)].map(x => x[1]);
      const always = x => (trial.topics ?? []).some(t => t.id === x) || trial.rules.some(q => q.id === x && /always/.test(q.fields.Applies ?? ''));
      const stepOf = (a, x) => trial.actions.find(q => q.id === a).steps.some(st => st.label === x);
      for (const a of cards) { const cited = rulesOf(trial.actions.find(x => x.id === a));
        const quoted = [...r.why.matchAll(/"([^"]+)"/g)].map(x => x[1]), card = cardText(a);
        const ok = named.some(x => always(x) || cited.includes(x) || stepOf(a, x)) || quoted.some(q => card.includes(norm(q)));
        if (!ok) bad(`${where}: removed as a repeat, but nothing it names reaches the trial card ${a} (named: ${named.join(', ') || 'none'})`); } }
    if (kindOf === 'removed') removed.push({id, units: r.units, place: r.place, why: r.why, trace: r.trace, text: mine.map(u => u.text)});
    summary.push(`${id} | ${r.units} | ${r.place}`); }
  for (const u of us) if (!seen.has(u.id)) bad(`${id}: sentence ${u.id} has no row`); };
const A = rowsOf('actions.md'), R = rowsOf('rules.md');
for (const a of s.actions) item('action', a.id, actionUnits(a), A.get(a.id));
for (const r of s.rules) item('rule', r.id, ruleUnits(r.fields.Statement), R.get(r.id));
for (const id of [...A.keys(), ...R.keys()]) if (!s.actions.some(a => a.id === id) && !s.rules.some(r => r.id === id)) bad(`the table has a section ${id} that is not in scope`);
// 6. the trial steps' citations
for (const a of trial.actions.filter(x => ACTIONS.includes(x.id))) for (const id of rulesOf(a)) { if (!trial.rules.some(r => r.id === id)) bad(`${a.id} cites ${id}, which is no rule`);
  const rows = R.get(id) ?? []; if (rows.length && rows.every(r => /^later$|on demand$/.test(r.place))) bad(`${a.id} cites ${id}, but the table keeps none of it on a card`); }
// the trial text of a rule only removes, except where the table says it gains text
const GAINS = ['routing.close-with-a-trace', 'planning.protected-meaning'], POINTER = {'routing.follow-up-outcomes': 'Closing and cleanup'};
for (const [id] of sectionsOf(readFileSync(join(T, 'text/rules.md'), 'utf8'))) { const b = baseRule(id); if (!b) { bad(`text/rules.md: ${id} is no rule`); continue; }
  if (!GAINS.includes(id)) for (const u of ruleUnits(trial.rules.find(r => r.id === id).fields.Statement).filter((u, i, a) => !(POINTER[id] && a.find(x => x.id === u.id.split('.')[0] + '.1').text.startsWith(`**${POINTER[id]}.**`)))) if (!norm(b.fields.Statement).includes(norm(u.text.replace(/^\*\*[^*]+\*\* /, '')))) bad(`text/rules.md ${id}: "${u.text.slice(0, 60)}…" is not in the original`); }
// 8. the parser keeps every line of a trial step (it drops a line it reads as an unknown field, or one indented deeper)
{ const src = readFileSync(join(T, 'text/actions.md'), 'utf8'); for (const a of trial.actions.filter(x => ACTIONS.includes(x.id))) { const sec = sectionsOf(src).get(a.id).body, proc = sec.slice(sec.indexOf('**Procedure:**'), sec.indexOf('**Records:**'));
    const have = norm(a.steps.map(x => [x.text, x.options, x.stop, x.ask, x.mutates, x.blocked].join(' ')).join(' '));
    for (const l of proc.split('\n').filter(l => /^ {3}/.test(l) && !/^ {3}- (Options|Ref|Stop|Ask|Produces|Mutates|Blocked if|Invokes|Passes|Expects|Then|Of|Against):/.test(l))) if (!have.includes(norm(l.replace(/^ {5}- /, '   - ')))) bad(`${a.id}: the parser drops this line of a step: "${l.trim().slice(0, 60)}…"`); } }
const units = s.actions.reduce((n, a) => n + actionUnits(a).length, 0) + s.rules.reduce((n, r) => n + ruleUnits(r.fields.Statement).length, 0);
if (process.argv.includes('--summary')) for (const l of summary) console.log(l);
// --owner: what a session of the trial no longer receives on its cards, for the owner to read (Human Acceptance 1)
if (process.argv.includes('--owner')) { const cell = t => String(t).replace(/\|/g, '\\|').replace(/\n/g, ' ');
  console.log('## Removed\n\n| Where | The original | Why, and what holds it now | Trace |\n|---|---|---|---|');
  for (const x of removed) console.log(`| \`${x.id}\` ${x.units} (${x.place.replace('removed · ', '')}) | ${cell(x.text.join(' '))} | ${cell(x.why)} | ${cell(x.trace)} |`);
  console.log('\n## Left out of the trial cards, kept in the rule (`later`)\n\n| Rule and sentences | Sentences | Which action it is for |\n|---|---|---|');
  for (const x of later) console.log(`| \`${x.id}\` ${x.units} | ${x.n} | ${cell(x.why)} |`);
  console.log('\n## Printed on demand, not pasted\n\n| Rule | Sentences | When |\n|---|---|---|');
  for (const [id, rows] of R) for (const r of rows.filter(r => /on demand$/.test(r.place))) console.log(`| \`${id}\` ${r.units} | ${expand(ruleUnits(baseRule(id).fields.Statement), r.units, id).length} | ${cell(r.why)} |`);
  process.exit(problems.length ? 1 : 0); }
console.log(`${s.actions.length} actions and ${s.rules.length} rules; ${units} sentences; ${[...A.values(), ...R.values()].reduce((n, x) => n + x.length, 0)} rows`);
console.log(Object.entries(count).sort().map(([k, v]) => `${k}: ${v}`).join('; '));
console.log(`removed because a capable model does it unprompted: ${flagged.length}${flagged.length ? ' (' + flagged.join('; ') + ')' : ''}`);
for (const p of problems) console.log(`PROBLEM ${p}`);
console.log(`${problems.length} problems`);
process.exit(problems.length ? 1 : 0);
