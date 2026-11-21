// The table check (trace/README.md, "What the check verifies"). It reports no problem only when:
//  1. Coverage: every sentence of every element in scope at the base is in exactly one row, and no row names a sentence that does not exist.
//  2. Kept is word for word: a `kept` sentence is in the place its row names; a `restored` sentence holds every word of its base sentence, in order
//     (in its rule or topic, or on the one card that this change moved it to).
//  3. A reason and a trace: every row but a `kept` one has a reason; every removal, shortening, restoring and move into code or a template
//     has a Trace, and every ledger row a Trace cites exists.
//  4. A removal that rests on other text (`removed · repeats`) names a step, or a rule or topic, that exists now and reaches every session
//     the sentence reached at the base.
//  5. A removal that rests on code (`code`) names a built command.
//  6. New text is listed: every sentence of a rule, topic or fact now is a kept sentence, comes from one shortened or restored row, or is
//     listed under "New text"; each sentence listed for an action is in the step it names.
//  7. Structure: every difference between an action's fields at the base and now is listed under "Structural changes"; a stop, a record
//     or a route that is gone names an owner decision.
//  8. Fetched rules: in no step's Ref; named by a call of `osgk rule` in text that reaches a session; the head of a section states a changed
//     `Applies`; the line that names the rule reaches every card that carried its sentences at the base.
//  9. Facts: a Definition is at most 300 bytes; each fact in a step's Ref is named in that step's text.
// 10. Marks: `Mark: <command> (<item>): …` names a command of the catalogue, an action, or `new <name>`, and a roadmap item.
// 11. The reference copies are whole: each has the sha256 that trace/README.md records.
// Reads only. run() returns {problems, lines, summary, counts, unprompted, oneCard, removed, marks, fetchedRules, fetchedFacts}.
import {readFileSync, existsSync, readdirSync, statSync} from 'node:fs';
import {join, relative} from 'node:path';
import {createHash} from 'node:crypto';
import {doc, elements, norm, ruleUnits, KIT} from './split.mjs';
import {ledger, ledgerNames, ROOT} from './ledger.mjs';
import {readTables, readGroups} from './tables.mjs';
import {rulesOf, factsOf, STEP_PARTS, HIDDEN_TOPICS, ruleCalls as calls} from '../../bin/lib/framework.mjs';
import {ACTIONS as BUILT} from '../../bin/lib/action-admission.mjs';

const PLACE = /^(card|rule|fact)(?: \(([^)]+)\))? · (kept|shortened|restored)$|^(template|code)$|^removed · (repeats|held|unprompted)$/;
const ITEMS = ['Sb', 'C4', 'C5', 'C6', 'after cutover'];
const DECISION = /^(owner|item|change|frame decision|design|roadmap|placement model|Plan Review|finding|schema|the rules' own rows)\b/i;
// Words only: bold marks and list marks are layout.
export const plain = t => norm(String(t).replace(/\*\*/g, '').replace(/^\s*(?:[-*]|\d+\.)\s+/gm, ''));
const unlead = t => String(t).replace(/^(\s*(?:[-*]|\d+\.)\s+)?\*\*[^*]+\*\*\s+/, '$1');
const words = t => String(t).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
const ticks = t => [...String(t).matchAll(/`([^`]+)`/g)].map(x => x[1]);
const quotes = t => { const out = [], s = String(t); let i = s.indexOf('"'); while (i >= 0) { const j = s.lastIndexOf('"'); if (j <= i) break; out.push(s.slice(i + 1, j));   // the outermost pair, then each inner pair
    break; } for (const m of s.matchAll(/"([^"]+)"/g)) out.push(m[1]); return out; };
const fragments = t => { const q = String(t), i = q.indexOf('"'), j = q.lastIndexOf('"'); return (i >= 0 && j > i ? q.slice(i + 1, j) : q).split(/\s*(?:…|\.\.\.)\s*/).map(plain).filter(x => /\w/.test(x)); };
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function run({kit = KIT, root = ROOT, through = null, groups = null} = {}) {
  const problems = [], bad = m => problems.push(m), lines = [], summary = [];
  const base = doc('base', kit), now = doc('now', kit), B = elements(base), N = elements(now);
  const bEl = id => B.find(e => e.id === id && e.kind !== 'fact') ?? B.find(e => e.id === id), nEl = (id, kind) => N.find(e => e.id === id && (!kind || kind.includes(e.kind)));
  const {sections, problems: tp} = readTables(kit); tp.forEach(bad);
  const groupOf = through != null ? readGroups(groups) : null;
  const inScope = e => through == null || (groupOf.get(e.id) ?? 99) <= through;
  const fileOf = e => e.kind === 'action' ? 'actions.md' : e.kind === 'fact' ? 'facts.md' : e.kind === 'topic' || e.applies === 'always' ? 'always-on.md' : 'rules.md';
  // the text now
  const act = id => now.actions.find(a => a.id === id), bAct = id => base.actions.find(a => a.id === id);
  const stepText = (a, label) => label === 'purpose' ? plain(a.fields.Purpose) : plain(a.steps.find(s => s.label === label)?.text ?? '');
  const cardText = a => plain([a.fields.Purpose, ...a.steps.map(s => s.text)].join('\n'));
  const rule = id => now.rules.find(r => r.id === id), topic = id => now.topics.find(t => t.id === id);
  const applies = r => String(r?.fields.Applies ?? '').trim();
  const isStatic = id => (topic(id) && !HIDDEN_TOPICS.includes(id)) || applies(rule(id)) === 'always';
  const statementOf = id => rule(id)?.fields.Statement ?? topic(id)?.fields.Statement ?? null;
  const staticText = [...now.topics.filter(t => !HIDDEN_TOPICS.includes(t.id)), ...now.rules.filter(r => applies(r) === 'always')].map(x => x.fields.Statement).join('\n');
  const builtCommand = id => { const c = now.commands.find(x => x.id === id); return c && !/^\*\*Not built yet\.\*\*/.test(String(c.fields.Definition).trim()); };
  // Everything a session that works action a holds now: its card's own text, the rules it pastes, the topic on every card, and the static text.
  const reaches = a => [cardText(a), ...rulesOf(a).map(rule).filter(r => r && applies(r) === 'pasted').map(r => r.fields.Statement), topic('how-to-work')?.fields.Statement ?? '', staticText].join('\n');
  // The cards a base sentence was on: 'all' for the always-on text, else action ids.
  const cardsOf = e => e.kind === 'action' ? [e.id] : e.kind === 'topic' ? (e.id === 'how-to-read-a-step' ? [] : 'all') : e.kind === 'rule' ? (e.applies === 'always' ? 'all' : base.actions.filter(a => rulesOf(a).includes(e.id)).map(a => a.id)) : base.actions.filter(a => factsOf(a).includes(e.id)).map(a => a.id);
  const expand = (us, spec, where) => { const out = [], lab = spec.match(/^([a-z][a-z-]*) (.+)$/), pre = lab ? lab[1] + ' ' : '';
    for (const x of (lab ? lab[2] : spec).split(/,\s*/)) { const [a, b] = x.split('–').map(y => pre + y.trim()), i = us.findIndex(u => u.id === a), j = x.includes('–') ? us.findIndex(u => u.id === b) : i;
      if (i < 0 || j < i) { bad(`${where}: "${x}" names no sentence of the base`); continue; } out.push(...us.slice(i, j + 1)); }
    return out; };
  const count = {}, unprompted = [], oneCard = [], removed = [], marks = [], notStarted = new Map();
  const targets = new Map();   // element id now -> [{form, units, why, from}] : the rows that place sentences in it
  const moved = [];            // {from: base element, to: id, where}
  let checked = 0, rowCount = 0;

  for (const e of B) {
    if (!inScope(e)) { const g = groupOf.get(e.id) ?? '?'; notStarted.set(g, [...(notStarted.get(g) ?? []), e.id]); continue; }
    checked++;
    const sec = sections.get(e.id);
    if (!sec) { bad(`${e.id}: no section in the tables`); continue; }
    if (sec.file !== fileOf(e)) bad(`${e.id}: its section is in ${sec.file}, and belongs in ${fileOf(e)}`);
    const seen = new Map(), cards = cardsOf(e);
    for (const r of sec.rows) { rowCount++; const where = `${e.id} ${r.units}`, m = r.place.match(PLACE);
      if (!m) { bad(`${where}: placement "${r.place}" is not defined`); for (const u of expand(e.units, r.units, where)) seen.set(u.id, r); continue; }
      const dest = m[1], form = m[3] ?? m[5] ?? '', key = m[1] ? `${m[1]} · ${form}` : m[4] ?? `removed · ${form}`, kindOf = m[1] ?? m[4] ?? 'removed';
      const mine = expand(e.units, r.units, where);
      for (const u of mine) { if (seen.has(u.id)) bad(`${e.id}: sentence ${u.id} is in two rows`); seen.set(u.id, r); count[key] = (count[key] ?? 0) + 1; }
      summary.push(`${e.id} | ${r.units} | ${r.place}`);
      // 2. the place a kept, shortened or restored sentence is in
      if (dest) { const own = {card: 'action', rule: ['rule', 'topic'], fact: 'fact'}[dest], id = m[2] ?? ([].concat(own).includes(e.kind) ? e.id : null);
        if (form === 'restored' && !(dest === 'rule' || (dest === 'card' && e.kind !== 'action'))) bad(`${where}: only a sentence of a rule or a topic is restored, in a rule, a topic or the card it moved to`);
        if (!id) { bad(`${where}: "${r.place}" needs the ${dest} it names in brackets`); continue; }
        const t = nEl(id, [].concat(own)); if (!t) { bad(`${where}: no ${dest} ${id} in framework.md`); continue; }
        const text = dest === 'card' ? cardText(t.item) : plain(dest === 'fact' ? t.item.fields.Definition : t.item.fields.Statement);
        if (form === 'kept') for (const u of mine) if (!text.includes(plain(u.text)) && !text.includes(plain(unlead(u.text)))) bad(`${where}: sentence ${u.id} is not word for word in the ${dest} ${id}: "${norm(u.text).slice(0, 70)}…"`);
        if (form === 'restored') for (const u of mine) { let at = 0; const tw = words(text); for (const w of words(unlead(u.text))) { at = tw.indexOf(w, at) + 1; if (!at) { bad(`${where}: sentence ${u.id} is marked restored, but the ${dest} ${id} does not hold its word "${w}" in order`); break; } } }
        if (dest !== 'card') targets.set(id, [...(targets.get(id) ?? []), {form, units: mine, why: r.why, from: e.id}]);
        if (id !== e.id) moved.push({from: e, to: id, dest, where}); }
      // 3. a reason and a trace
      if (form !== 'kept' && !r.why) bad(`${where}: no reason`);
      if ((kindOf === 'removed' || form === 'shortened' || form === 'restored' || kindOf === 'code' || kindOf === 'template') && !r.trace) bad(`${where}: "${r.place}" needs a Trace`);
      for (const part of r.trace.split(/;(?![^(]*\))/).map(x => x.trim()).filter(Boolean)) { const lm = part.match(/^([a-z-]+) (R\d.*)$/);
        if (lm && ledgerNames(root).includes(lm[1])) { for (const row of lm[2].split(/,\s*|–/)) { if (!/^R\d+[a-z]?$/.test(row)) bad(`${where}: "${row}" is not a ledger row`); else if (!ledger(lm[1], root).has(row)) bad(`${where}: ledger ${lm[1]} has no row ${row}`); } }
        else if (!DECISION.test(part)) bad(`${where}: Trace "${part.slice(0, 40)}" names neither ledger rows nor a decision`); }
      if (form === 'unprompted') unprompted.push(where);
      if (kindOf === 'removed') removed.push({id: e.id, units: r.units, place: r.place, why: r.why, trace: r.trace, text: mine.map(u => u.text)});
      // 4. a removal that rests on other text
      if (form === 'repeats') { const named = ticks(r.why), quoted = quotes(r.why).map(plain);
        for (const x of named) if (/^[a-z][a-z-]*\.[a-z-]+$/.test(x) && !rule(x) && !act(x) && !now.facts.some(f => f.id === x) && !now.commands.some(c => c.id === x)) bad(`${where}: removed as a repeat of \`${x}\`, which framework.md does not hold`);
        const only = r.why.match(/Only `([^`]+)` (?:acts on|cites|needs|uses)/), single = only && act(only[1]) ? [only[1]] : null;
        const fetchedOk = x => applies(rule(x)) === 'fetched' && calls(e.kind === 'action' ? cardText(act(e.id) ?? {fields: {}, steps: []}) : statementOf(e.id) ?? '').includes(x);
        if (cards === 'all' && !single) { if (!named.some(x => isStatic(x) || fetchedOk(x))) bad(`${where}: removed from the always-on text as a repeat, but nothing it names is in the always-on text (named: ${named.join(', ') || 'none'})`); }
        else { if (cards === 'all') oneCard.push(`${where} (${single[0]})`);
          for (const a of single ?? cards) { const A = act(a); if (!A) { bad(`${where}: no action ${a} now`); continue; } const cited = rulesOf(A).filter(x => applies(rule(x)) === 'pasted'), card = cardText(A);
            const ok = named.some(x => isStatic(x) || cited.includes(x) || A.steps.some(s => s.label === x) || fetchedOk(x)) || quoted.some(q => q.length > 8 && card.includes(q));
            if (!ok) bad(`${where}: removed as a repeat, but nothing it names reaches the card ${a} (named: ${named.join(', ') || 'none'})`); } } }
      // 5. a removal that rests on code
      if (kindOf === 'code') { const named = ticks(r.why).map(x => x.replace(/^(?:\.\/)?osgk /, '').split(' ')[0]);
        const viaStart = /\b(start command|route command|the route|action command)\b/i.test(r.why) || named.some(x => BUILT.includes(x));
        // A card whose command is not built is covered when the row carries a mark that names that action (`Mark: <action> (<item>): …`).
        const markedActions = [...r.why.matchAll(/Mark:\s*`?([a-z]+\.[a-z-]+)`?\s*\(/g)].map(m => m[1]);
        const unbuilt = cards === 'all' ? [] : cards.filter(a => !BUILT.includes(a) && !markedActions.includes(a));
        if (named.some(builtCommand)) { /* a built helper holds it for every session */ }
        else if (viaStart) { if (cards === 'all' || unbuilt.length) bad(`${where}: placed in code on the start or route command, which is not built for ${cards === 'all' ? 'every session' : unbuilt.join(', ')}`); }
        else bad(`${where}: a code row names no built command (named: ${named.join(', ') || 'none'})`); }
      // 10. marks
      if (/(^|[.;] )M3: /.test(r.why)) bad(`${where}: a mark in the trial's form "M3:"; write "Mark: <command> (<item>): …"`);
      for (const mk of r.why.matchAll(/Mark:\s*([^()]*?)\s*(?:\(([^)]*)\))?(:|$|\.(?![a-z]))/g)) { const cmd = mk[1].replace(/`/g, '').trim(), item = (mk[2] ?? '').trim();
        if (!(now.commands.some(c => c.id === cmd) || act(cmd) || /^new \S/.test(cmd))) bad(`${where}: the mark names "${cmd}", which is no command of the catalogue, no action and not "new <name>"`);
        if (!ITEMS.includes(item)) bad(`${where}: the mark names the item "${item}", not one of ${ITEMS.join(', ')}`);
        marks.push({id: e.id, units: r.units, command: cmd, item, text: r.why.slice(mk.index)}); } }
    for (const u of e.units) if (!seen.has(u.id)) bad(`${e.id}: sentence ${u.id} has no row`); }

  // sections of elements that did not exist at the base, and sections of nothing
  for (const [id, sec] of sections) { if (B.some(e => e.id === id)) continue; const t = nEl(id);
    if (!t) { bad(`${sec.file}: section ${id} names no element of framework.md or of the reference copy`); continue; }
    if (sec.rows.length) bad(`${id}: a new element has no base sentence, so its section holds no row`); }
  for (const e of N) if (e.kind !== 'action' && !B.some(b => b.id === e.id && b.kind === e.kind) && !sections.has(e.id)) bad(`${e.id}: a new ${e.kind} with no section in the tables`);

  // 6. new text
  const newText = id => (sections.get(id)?.added ?? []).flatMap(x => fragments(x.text).map(f => ({f, row: x})));
  for (const e of N) { const b = B.find(x => x.id === e.id && x.kind === e.kind); if (b && !inScope(b)) continue; const sec = sections.get(e.id); if (!sec) continue;
    for (const x of sec.added) { if (!x.why || !x.source) bad(`${e.id}: a line of "New text" lacks its reason or its source: ${x.text.slice(0, 50)}`); }
    if (e.kind === 'action') { for (const x of sec.added) { const m = x.text.match(/^`?(purpose|[a-z][a-z-]*)`?:\s*([\s\S]+)$/), a = e.item;
        if (!m || (m[1] !== 'purpose' && !a.steps.some(s => s.label === m[1]))) { bad(`${e.id}: a line of "New text" names no step of the action (write "\`<step>\`: …"): ${x.text.slice(0, 50)}`); continue; }
        for (const f of fragments(m[2])) if (!stepText(a, m[1]).includes(f)) bad(`${e.id}: new text listed for ${m[1]} is not in that step: "${f.slice(0, 70)}…"`); }
      continue; }
    const text = plain(e.kind === 'fact' ? e.item.fields.Definition : e.item.fields.Statement), fr = newText(e.id), tg = targets.get(e.id) ?? [];
    for (const {f} of fr) if (!text.includes(f)) bad(`${e.id}: new text listed is not in the ${e.kind}: "${f.slice(0, 70)}…"`);
    const kept = tg.filter(t => t.form === 'kept').flatMap(t => t.units.map(u => plain(unlead(u.text))));
    for (const u of e.units) { let left = plain(unlead(u.text)); if (kept.some(k => k === left || k.includes(left))) continue;
      for (const {f} of [...fr].sort((a, b) => b.f.length - a.f.length)) left = left.split(f).join(' ');
      for (const k of kept) if (left.includes(k)) left = left.split(k).join(' ');
      const lw = words(left); if (!lw.length) continue;
      if (!tg.some(t => { const bag = new Set([...t.units.flatMap(x => words(x.text)), ...words(t.why)]); return lw.every(w => bag.has(w)); }))
        bad(`${e.id}: sentence ${u.id} of the text now is no kept sentence, comes from no one row, and is not listed under "New text": "${norm(u.text).slice(0, 70)}…"`); } }

  // 7. structure
  const one = s => norm(String(s ?? '')), list = xs => (xs ?? []).map(x => typeof x === 'string' ? x : `${x.id}${x.entry ? ' › ' + x.entry : ''}${x.detail ? ': ' + one(x.detail) : ''}`).join('; ');
  const owner = s => /\bowner\b.*\d{4}-\d{2}-\d{2}/i.test(s);
  for (const e of B.filter(x => x.kind === 'action' && inScope(x))) { const a = e.item, n = act(e.id), sec = sections.get(e.id); if (!sec) continue; if (!n) { bad(`${e.id}: the action is gone from framework.md`); continue; }
    const S = sec.structure, has = (s, w) => new RegExp(`(?<![\\w-])${esc(w)}(?![\\w-])`).test(s);
    const need = (what, test, gone) => { const hit = S.filter(test); if (!hit.length) bad(`${e.id}: ${what} is not listed under "Structural changes"`); else if (gone && !hit.some(x => owner(x.source))) bad(`${e.id}: ${what}, and its line names no owner decision as its source`); };
    for (const f of ['Workflow', 'Context', 'Profile', 'Isolation']) if (one(a.fields[f]) !== one(n.fields[f])) need(`${f} changed from "${one(a.fields[f])}" to "${one(n.fields[f])}"`, x => has(x.field, f));
    const stepRow = l => x => x.field.includes('`' + l + '`') && /\bstep\b/i.test(x.field);
    for (const s of a.steps) { const t = n.steps.find(x => x.label === s.label), l = s.label;
      if (!t) { need(`step \`${l}\` is gone`, stepRow(l));
        if (one(s.stop)) { const rows = S.filter(x => x.field.includes('`' + l + '`') && has(x.field, 'Stop')), to = rows.flatMap(x => ticks(x.change)).find(y => one(n.steps.find(z => z.label === y)?.stop));
          if (!rows.length) bad(`${e.id}: the stop of \`${l}\` is gone and is not listed under "Structural changes"`); else if (!to && !rows.some(x => owner(x.source))) bad(`${e.id}: the stop of \`${l}\` is gone, and its line names neither the step that now holds it nor an owner decision`); }
        continue; }
      if (s.type !== t.type) need(`the type of \`${l}\` changed`, x => x.field.includes('`' + l + '`') && /\btype\b/i.test(x.field));
      for (const [k, name] of STEP_PARTS) { if (k === 'ref') { for (const rk of Object.keys(s.ref)) { const was = s.ref[rk] ?? [], is = t.ref[rk] ?? [];
            for (const id of [...was.filter(x => !is.includes(x)), ...is.filter(x => !was.includes(x))]) need(`\`${l}\`, Ref: \`${id}\` ${was.includes(id) ? 'leaves' : 'is added'}`, x => x.field.includes('`' + l + '`') && has(x.field, 'Ref') && x.change.includes('`' + id + '`')); } continue; }
        const was = typeof s[k] === 'string' ? one(s[k]) : list(s[k]), is = typeof t[k] === 'string' ? one(t[k]) : list(t[k]);
        if (was !== is) need(`\`${l}\`, ${name} changed`, x => x.field.includes('`' + l + '`') && has(x.field, name), k === 'stop' && was && !is); } }
    for (const t of n.steps) if (!a.steps.some(s => s.label === t.label)) need(`step \`${t.label}\` is new`, stepRow(t.label));
    const rec = r => `${r.id} › ${r.entry}`, recFull = r => `${rec(r)} — ${(r.steps ?? []).join(', ')} · ${r.when ?? ''}`;
    for (const r of a.records) { const t = n.records.find(x => rec(x) === rec(r)); if (!t) need(`the record \`${r.id}\` › ${r.entry} is gone from Records`, x => has(x.field, 'Records') && x.change.includes('`' + r.id + '`') && x.change.includes(r.entry), true); else if (recFull(t) !== recFull(r)) need(`the Records line of \`${r.id}\` › ${r.entry} changed`, x => has(x.field, 'Records') && x.change.includes('`' + r.id + '`')); }
    for (const t of n.records) if (!a.records.some(r => rec(r) === rec(t))) need(`the record \`${t.id}\` › ${t.entry} is new in Records`, x => has(x.field, 'Records') && x.change.includes('`' + t.id + '`'));
    const routeRow = (nm, f) => x => x.field.includes('`' + nm + '`') && (f ? has(x.field, f) : /\broute\b/i.test(x.field));
    for (const r of a.routes) { const t = n.routes.find(x => x.name === r.name);
      if (!t) { need(`the route \`${r.name}\` is gone`, routeRow(r.name), true); continue; }
      if (r.to !== t.to) need(`the target of route \`${r.name}\` changed`, routeRow(r.name, 'target'));
      if (r.kind !== t.kind) need(`the Kind of route \`${r.name}\` changed`, routeRow(r.name, 'Kind'));
      if ((r.command ?? '') !== (t.command ?? '')) need(`the Command of route \`${r.name}\` changed`, routeRow(r.name, 'Command'));
      if (r.decided.map(d => `${d.label}→${d.answer}`).join(';') !== t.decided.map(d => `${d.label}→${d.answer}`).join(';')) need(`"Decided by" of route \`${r.name}\` changed`, routeRow(r.name, 'Decided by'));
      if (r.info.map(i => `${i.mode} ${i.id}: ${one(i.detail)}`).join(';') !== t.info.map(i => `${i.mode} ${i.id}: ${one(i.detail)}`).join(';')) need(`the Information of route \`${r.name}\` changed`, routeRow(r.name, 'Information')); }
    for (const t of n.routes) if (!a.routes.some(r => r.name === t.name)) need(`the route \`${t.name}\` is new`, routeRow(t.name)); }

  // 8. fetched rules
  const reachingTexts = [...now.actions.flatMap(a => a.steps.map(s => s.text)), ...now.rules.filter(r => ['always', 'pasted'].includes(applies(r))).map(r => r.fields.Statement), ...now.topics.filter(t => !HIDDEN_TOPICS.includes(t.id)).map(t => t.fields.Statement)].join('\n');
  const fetchedRules = [];
  for (const r of now.rules) { const b = base.rules.find(x => x.id === r.id), sec = sections.get(r.id), was = b ? applies(b) : null, is = applies(r);
    if (b && !inScope(bEl(r.id))) continue;
    const stated = sec?.head.match(/Applies: `([a-z -]+)` at the base, `([a-z -]+)` now/);
    if (b && was !== is && !(stated && stated[1] === was && stated[2] === is)) bad(`${r.id}: Applies was \`${was}\` at the base and is \`${is}\` now, and the head of its section does not say "Applies: \`${was}\` at the base, \`${is}\` now"`);
    if (b && was === is && stated) bad(`${r.id}: the head of its section states a change of Applies, and the rule is \`${is}\` at the base and now`);
    if (is !== 'fetched') continue;
    for (const a of now.actions) for (const s of a.steps) if (s.ref.rules.includes(r.id)) bad(`${r.id}: fetched, and the Ref of ${a.id} \`${s.label}\` lists it`);
    if (!calls(reachingTexts).includes(r.id)) bad(`${r.id}: fetched, and no step, no always or pasted rule and no topic of the static text names it in a call of \`osgk rule\``);
    const namedBy = [...now.actions.filter(a => calls(cardText(a)).includes(r.id)).map(a => a.id), ...now.rules.filter(x => calls(x.fields.Statement).includes(r.id)).map(x => x.id), ...now.topics.filter(x => calls(x.fields.Statement).includes(r.id)).map(x => x.id)];
    fetchedRules.push({id: r.id, title: r.title, namedBy, line: norm((reachingTexts.split('\n').find(l => calls(l).includes(r.id)) ?? '')).slice(0, 400)});
    // the line reaches every card that carried the rule's sentences at the base
    const sources = new Map(); if (b && was === 'pasted') sources.set(r.id, bEl(r.id)); for (const mv of moved) if (mv.to === r.id && mv.dest === 'rule') sources.set(mv.from.id, mv.from);
    for (const src of sources.values()) { const cards = cardsOf(src);
      if (cards === 'all') { if (!calls(staticText).includes(r.id)) bad(`${r.id}: fetched, with sentences of the always-on ${src.kind} ${src.id}, and the always-on text does not name it in a call of \`osgk rule\``); }
      // A card that no longer cites the rule the sentences came from needs no line: that Ref leaving is a structural change, which check 9
      // holds to a reason and a source in the head of the action's section.
      else for (const a of cards) { const A = act(a); if (A && src.kind === 'rule' && src.id !== r.id && !rulesOf(A).includes(src.id)) continue; if (A && !calls(reaches(A)).includes(r.id)) bad(`${r.id}: fetched, with sentences that the card ${a} carried at the base (${src.id}), and nothing that card holds now names it in a call of \`osgk rule\``); } } }
  for (const id of new Set(calls(reachingTexts))) if (!rule(id) && !topic(id)) bad(`a call of \`osgk rule\` names ${id}, which is no rule and no topic`);

  // 9. facts
  const factsOn = through == null || through >= Math.min(99, ...[...groupOf].filter(([id]) => base.facts.some(f => f.id === id)).map(([, g]) => g));
  const fetchedFacts = [];
  for (const f of now.facts) { const b = B.find(x => x.kind === 'fact' && x.id === f.id); if (b && !inScope(b)) continue;
    const n = Buffer.byteLength(String(f.fields.Definition).trim()); if (n > 300) bad(`${f.id}: the Definition is ${n} bytes, over 300`);
    if (String(f.fields.Use).trim() === 'selective') fetchedFacts.push({id: f.id, by: String(f.fields['Observed by']).trim(), citedBy: now.actions.filter(a => factsOf(a).includes(f.id)).map(a => a.id)}); }
  if (factsOn) for (const e of B.filter(x => x.kind === 'action' && inScope(x))) { const a = act(e.id); if (!a) continue;
    for (const s of a.steps) for (const id of s.ref.facts ?? []) { const f = now.facts.find(x => x.id === id); if (!f) continue;
      const cmds = ticks(f.fields['Observed by']).concat(String(f.fields['Observed by']).trim()).filter(c => now.commands.some(x => x.id === c));
      const ok = String(f.fields.Use).trim() === 'always' || !cmds.length ? s.text.includes('`' + id + '`') : cmds.some(c => new RegExp(`osgk ${esc(c)}(?![\\w-])`).test(s.text)) || s.text.includes('`' + id + '`');
      if (!ok) bad(`${e.id} \`${s.label}\`: the Ref lists the fact \`${id}\`, and the step's text does not name it`); } }

  // 11. the reference copies
  const readme = existsSync(join(kit, 'trace/README.md')) ? readFileSync(join(kit, 'trace/README.md'), 'utf8') : '', sums = new Map([...readme.matchAll(/^\| `([^`]+)` \|.*`([0-9a-f]{64})`/gm)].map(m => [m[1], m[2]]));
  const walk = d => existsSync(d) ? readdirSync(d).flatMap(n => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; }) : [];
  const copies = [...walk(join(kit, 'reference')), ...walk(join(kit, 'trace/m1'))].map(p => relative(kit, p)).sort();
  if (!copies.includes('reference/framework-before-m3.md')) bad('reference/framework-before-m3.md is missing');
  for (const p of copies) { const want = sums.get(p), got = createHash('sha256').update(readFileSync(join(kit, p))).digest('hex');
    if (!want) bad(`${p}: trace/README.md records no sha256 for this reference copy`); else if (want !== got) bad(`${p}: its sha256 is ${got.slice(0, 12)}…, and trace/README.md records ${want.slice(0, 12)}…: the reference copy is changed`); }
  for (const p of sums.keys()) if (!copies.includes(p)) bad(`${p}: trace/README.md records a sha256, and the file is missing`);

  const units = B.filter(inScope).reduce((n, e) => n + e.units.length, 0);
  lines.push(`${checked} elements${through != null ? ` of the groups up to G${through}` : ''}: ${['action', 'rule', 'topic', 'fact'].map(k => `${B.filter(e => e.kind === k && inScope(e)).length} ${k}s`).join(', ')}; ${units} sentences; ${rowCount} rows`);
  lines.push(`placements: ${Object.entries(count).sort().map(([k, v]) => `${k}: ${v}`).join('; ') || 'none'}`);
  lines.push(`removed because a capable model does it unprompted: ${unprompted.length}${unprompted.length ? ' (' + unprompted.join('; ') + ')' : ''}`);
  lines.push(`always-on sentences removed whose carrier is on one card: ${oneCard.length}${oneCard.length ? ' (' + oneCard.join('; ') + ')' : ''}`);
  for (const [g, ids] of [...notStarted].sort((a, b) => String(a[0]).localeCompare(String(b[0])))) lines.push(`not started (G${g}, ${ids.length} elements): ${ids.join(', ')}`);
  return {problems, lines, summary, counts: count, unprompted, oneCard, removed, marks, fetchedRules, fetchedFacts}; }

export const printCheck = (opts, flags = [], log = console.log) => { const r = run(opts);
  if (flags.includes('--summary')) for (const l of r.summary) log(l);
  for (const l of r.lines) log(l);
  for (const p of r.problems) log(`PROBLEM ${p}`);
  log(`${r.problems.length} problems`);
  return r.problems.length ? 1 : 0; };
