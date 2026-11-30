// Writes one packet for a session of the independent reading (change adopt-outcome-cards, design D12; the protocol is the change's
// adoption/reading.md). A packet holds, for each row or item in turn: its id, the original text, the placement and the reason, and the
// text now that the row names, quoted whole with its place, so that a reader does not have to open the tables.
//   part m1: every row `boundary · shorten` and `boundary · cut` of item M1's tables (trace/m1/table/), with the Statement before M1
//            (reference/rules-before-m1.md) and the Statement at the base (reference/framework-before-m3.md).
//   part m3: for the elements of the named groups, every changed row, every moved row, every line of "New text" and "Structural
//            changes", every rule whose delivery kind changed or that was split, and each action whole.
// Reads the kit and the groups file. Writes only the packet, to the folder given with --out.
import {readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {doc, elements, ruleUnits, norm, KIT, REFERENCE} from './split.mjs';
import {readTables, readGroups, FILES} from './tables.mjs';
import {sections as fileSections} from './original.mjs';
import {plain} from './check.mjs';
import {rulesOf, factsOf, HIDDEN_TOPICS, ruleCalls} from '../../bin/lib/framework.mjs';

const cells = l => l.replace(/^\|/, '').replace(/\|\s*$/, '').split(/(?<!\\)\|/).map(x => x.trim().replace(/\\\|/g, '|'));
const field = (text, name) => { const m = text.match(new RegExp(`\\*\\*${name}:\\*\\*\\n([\\s\\S]*?)(?=\\n\\*\\*[A-Z][A-Za-z ]*:\\*\\*\\n|$)`)); return m ? m[1].trim() : null; };
const quote = t => String(t).trim().split('\n').map(l => `> ${l}`.trimEnd()).join('\n');
const expand = (us, spec) => { const out = [], miss = [], lab = spec.match(/^([a-z][a-z-]*) (.+)$/), pre = lab ? lab[1] + ' ' : '';
  for (const x of (lab ? lab[2] : spec).split(/,\s*/)) { const [a, b] = x.split('–').map(y => pre + y.trim()), i = us.findIndex(u => u.id === a), j = x.includes('–') ? us.findIndex(u => u.id === b) : i;
    if (i < 0 || j < i) { miss.push(x); continue; } out.push(...us.slice(i, j + 1)); }
  return {units: out, miss}; };
const unitLines = us => us.map(u => `> ${u.id} ${norm(u.text)}`).join('\n');

// ---------------------------------------------------------------- part M1
const m1Tables = kit => readdirSync(join(kit, 'trace/m1/table')).filter(n => /^\d\d-.*\.md$/.test(n)).sort();
export function packetM1({kit = KIT, tables}) { const [lo, hi] = tables.split('-').map(Number), out = [], problems = []; let rows = 0;
  const before = new Map(fileSections(readFileSync(join(kit, 'reference/rules-before-m1.md'), 'utf8')).map(s => [s.id, s.text]));
  const base = elements(doc('base', kit)).filter(e => e.kind === 'rule' || e.kind === 'topic');
  out.push(`# Packet: part M1, tables ${tables}\n`);
  out.push(`Each item below is one row of item M1's table that shortened or cut a boundary sentence. "Before M1" is the sentence as \`reference/rules-before-m1.md\` holds it. "At the base" is the whole Statement of the same rule or topic as \`reference/framework-before-m3.md\` holds it, given once for each element. The numbers are paragraph and sentence of the Statement before M1.\n`);
  for (const file of m1Tables(kit)) { const n = Number(file.slice(0, 2)); if (n < lo || n > hi) continue; let id = null, us = null, head = false;
    out.push(`\n# Table \`trace/m1/table/${file}\`\n`);
    for (const l of readFileSync(join(kit, 'trace/m1/table', file), 'utf8').split('\n')) { const h = l.match(/^## (\S+)\s*$/);
      if (h) { id = h[1]; head = false; const b = before.get(id); us = b ? ruleUnits(field(b, 'Statement') ?? '') : null; if (!b) problems.push(`${id}: no section in reference/rules-before-m1.md`); continue; }
      if (!id || !l.startsWith('|') || /^\|\s*:?-{3}/.test(l)) continue; const c = cells(l); if (c[0] === 'Sentences') continue;
      if (c.length !== 4 || c[1] !== 'boundary' || !['shorten', 'cut'].includes(c[2])) continue;
      if (!head) { head = true; const e = base.find(x => x.id === id);
        out.push(`\n## ${id}\n\n**The Statement at the base** (${e ? `\`reference/framework-before-m3.md\`, section \`## ${id}\`; Applies: ${e.kind === 'topic' ? 'a preamble topic' : e.applies}` : 'the base holds no rule or topic of this id'}):\n\n${e ? quote(e.item.fields.Statement) : '> (none)'}\n`); }
      const {units, miss} = us ? expand(us, c[0]) : {units: [], miss: [c[0]]}; for (const x of miss) problems.push(`${id} ${c[0]}: "${x}" names no sentence before M1`);
      rows++; out.push(`\n### ${id} ${c[0]} · boundary · ${c[2]}\n\n**Before M1:**\n\n${unitLines(units)}\n\n**M1's reason:** ${c[3]}\n`); } }
  return {text: out.join('\n'), rows, problems}; }

// ---------------------------------------------------------------- part M3
const PLACE = /^(card|rule|fact)(?: \(([^)]+)\))? · (kept|shortened|restored)$|^(template|code)$|^removed · (repeats|held|unprompted)$/;
const ticks = t => [...String(t).matchAll(/`([^`]+)`/g)].map(x => x[1]);
const quoted = t => [...String(t).matchAll(/"([^"]+)"/g)].map(x => x[1]).flatMap(q => q.split(/\s*(?:…|\.\.\.)\s*/)).map(plain).filter(x => x.split(' ').length >= 2);
const block = (text, name) => { const m = text.match(new RegExp(`\\*\\*${name}:\\*\\*\\n([\\s\\S]*?)(?=\\n\\*\\*[A-Z][A-Za-z ]*:\\*\\*\\n|$)`)); return m ? m[1].replace(/\n+$/, '') : ''; };

export function packetM3({kit = KIT, groups, groupsFile}) { const [lo, hi] = groups.replace(/G/g, '').split('-').map(Number), out = [], problems = [], count = {changed: 0, moved: 0, added: 0, structure: 0, delivery: 0, actions: 0};
  const base = doc('base', kit), now = doc('now', kit), B = elements(base), N = elements(now), {sections} = readTables(kit), groupOf = readGroups(groupsFile);
  const rawBase = new Map(fileSections(readFileSync(join(kit, REFERENCE), 'utf8')).filter(s => s.part === 'Actions').map(s => [s.id, s.text]));
  const rawNow = new Map(fileSections(readFileSync(join(kit, 'framework.md'), 'utf8')).filter(s => s.part === 'Actions').map(s => [s.id, s.text]));
  const el = (L, id, kinds) => L.find(e => e.id === id && (!kinds || kinds.includes(e.kind)));
  const applies = (L, id) => { const e = el(L, id, ['rule', 'topic']); return !e ? null : e.kind === 'topic' ? (HIDDEN_TOPICS.includes(id) ? 'a preamble topic (not in the static text)' : 'a preamble topic of the static text') : e.applies; };
  const citing = (d, id) => d.actions.flatMap(a => a.steps.filter(s => (s.ref?.rules ?? []).includes(id) || (s.ref?.facts ?? []).includes(id)).map(s => `\`${a.id}\` › \`${s.label}\``));
  const wasOn = e => e.kind === 'action' ? `the card of \`${e.id}\`` : e.kind === 'topic' ? (HIDDEN_TOPICS.includes(e.id) ? 'a preamble topic outside the static text' : 'the always-on text (every session)') : e.kind === 'rule' && e.applies === 'always' ? 'the always-on text (every session)'
    : (() => { const c = (e.kind === 'rule' ? base.actions.filter(a => rulesOf(a).includes(e.id)) : base.actions.filter(a => factsOf(a).includes(e.id))).map(a => `\`${a.id}\``); return c.length ? `the cards of ${c.join(', ')}` : 'no card (no step cited it)'; })();
  // Every place of the text now, one for each paragraph of a Statement or Definition and for each line of a step: {id, place, text}.
  const places = [];
  for (const e of N) { if (e.kind === 'action') { sentencesOf(e.item.fields.Purpose).forEach(t => places.push({id: e.id, place: `action \`${e.id}\`, Purpose`, text: t}));
      for (const s of e.item.steps) s.text.split('\n').forEach((t, i) => places.push({id: e.id, step: s.label, place: `action \`${e.id}\`, step \`${s.label}\`${i ? '' : ', opening line'}`, text: t})); }
    else String(e.kind === 'fact' ? e.item.fields.Definition : e.item.fields.Statement).trim().split(/\n\s*\n+/).forEach((t, i) => places.push({id: e.id, place: `${e.kind} \`${e.id}\`, paragraph ${i + 1}`, text: t})); }
  function sentencesOf(t) { return [String(t ?? '').replace(/\s+/g, ' ').trim()]; }
  const namers = id => places.filter(p => ruleCalls(p.text).includes(id));
  const appendix = new Set(), need = id => { appendix.add(id); return id; }, scopeIds = [];
  // The text now that a row names: the places that hold the words it quotes, in the elements it names; else the elements whole (in the appendix).
  const stepsNamed = (why, actions) => { const out = []; for (const x of ticks(why)) for (const a of now.actions) { const s = a.steps.find(t => t.label === x); if (s && (actions.includes(a.id) || now.actions.filter(b => b.steps.some(t => t.label === x)).length === 1)) out.push({a, s}); } return out; };
  const textNow = (e, r, m) => { const dest = m?.[1], own = dest ? {card: ['action'], rule: ['rule', 'topic'], fact: ['fact']}[dest] : null, lines = [];
    const marks = [...String(r.why).matchAll(/Mark: `([^`]+)` \(([^)]+)\):[^.]*\./g)], why = String(r.why).replace(/Mark: `[^`]+` \([^)]+\):.*$/s, '');
    const target = dest ? (m[2] ?? (own.includes(e.kind) ? e.id : null)) : null, self = N.some(n => n.id === e.id && n.kind === e.kind) ? e.id : null;
    const citers = e.kind === 'action' ? [e.id] : now.actions.filter(a => rulesOf(a).includes(e.id) || factsOf(a).includes(e.id)).map(a => a.id);
    const ids = [...new Set([target, ...ticks(why).filter(x => N.some(n => n.id === x) || now.commands.some(c => c.id === x)), self].filter(Boolean))];
    const steps = stepsNamed(why, [...ids, ...citers]), hits = [];
    for (const q of quoted(why)) for (const p of places) if ((ids.includes(p.id) || steps.some(x => x.a.id === p.id && x.s.label === p.step)) && plain(p.text).includes(q) && !hits.includes(p)) hits.push(p);
    lines.push(...hits.map(p => `- ${p.place}:\n\n${quote(p.text)}\n`));
    const inPacket = id => scopeIds.includes(id), covered = new Set(hits.map(p => p.id));
    for (const {a, s} of steps) { if (hits.some(p => p.id === a.id && p.step === s.label)) continue; covered.add(a.id);
      if (inPacket(a.id)) lines.push(`- action \`${a.id}\`, step \`${s.label}\`: whole under "${a.id} · The action whole" in this packet.`); else lines.push(`- action \`${a.id}\`, step \`${s.label}\`, whole:\n\n${quote(s.text)}\n`); }
    const same = e.kind === 'action' && r.units.match(/^([a-z][a-z-]*) /) && el(N, e.id, ['action'])?.item.steps.find(s => s.label === r.units.match(/^([a-z][a-z-]*) /)[1]);
    if (!hits.length && !steps.length && same && (dest === 'card' || !dest)) { covered.add(e.id); lines.push(`- action \`${e.id}\`, step \`${same.label}\`: whole under "${e.id} · The action whole", below.`); }
    for (const id of ids.filter(x => !covered.has(x))) { if (el(N, id, ['action']) && inPacket(id)) { lines.push(`- action \`${id}\`: whole under "${id} · The action whole" in this packet.`); continue; }
      need(id); lines.push(`- \`${id}\`: whole in "The text now of everything the rows name", at the end of this packet.`); }
    for (const t of templatesNamed(why)) { need('template:' + t); lines.push(`- template \`templates/${t}\`: whole at the end of this packet.`); }
    for (const k of marks) { const c = now.commands.find(x => x.id === k[1]), built = c && !/^\*\*Not built yet\.\*\*/.test(String(c.fields.Definition).trim());
      lines.push(`- the mark names \`${k[1]}\` (roadmap item ${k[2]}): ${c ? (built ? 'a command that is built' : 'a command that the catalogue says is not built yet') : el(N, k[1], ['action']) ? 'an action whose command is not built yet' : 'no command of the catalogue'}. Until it is built, the sentence stays where the row places it.`); }
    return lines.length ? lines.join('\n') : '- (the row names no text now)'; };
  const templatesNamed = why => { const out = []; for (const m of String(why).matchAll(/`([a-z][a-z-]*) › ([a-z][a-z -]*)`|`([a-z][a-z-]*)` › ([a-z][a-z-]*(?: [a-z]+)?)/g)) { const rec = m[1] ?? m[3], ent = (m[2] ?? m[4]).trim().replace(/ /g, '-');
    for (const cand of [`${rec}/${ent}.md`, `${rec}/${ent.split('-')[0]}.md`]) if (existsSync(join(kit, 'templates', cand))) { if (!out.includes(cand)) out.push(cand); break; } } return out; };
  const inScope = g => g >= lo && g <= hi;
  // A rule or topic that is new takes the group of the first element that places a sentence in it; one that holds only new text is given below.
  const newGroup = new Map(); for (const e of B) { const sec = sections.get(e.id); if (!sec) continue; for (const r of sec.rows) { const m = r.place.match(PLACE); if (m?.[2] && !el(B, m[2]) && !newGroup.has(m[2])) newGroup.set(m[2], groupOf.get(e.id)); } }
  const groupFor = id => groupOf.get(id) ?? newGroup.get(id) ?? Math.min(...[...sections.get(id).head.matchAll(/group G(\d)/g)].map(x => Number(x[1])), 99);

  const ids = [...B.map(e => e.id), ...[...sections.keys()].filter(id => !el(B, id))].filter((x, i, a) => a.indexOf(x) === i).filter(id => sections.has(id) && inScope(groupFor(id)));
  scopeIds.push(...ids);
  out.push(`# Packet: part M3, groups G${lo} to G${hi}\n`);
  out.push(`The original is \`reference/framework-before-m3.md\` ("the base"). The text now is \`framework.md\`. Both are in \`.openspec-kit/\`. Each element below has the rows of its section of \`trace/table/\` that the protocol asks you to read. Sentence numbers are those of \`node .openspec-kit/bin/trace.mjs split <id>\`. A row's "What holds it now, and why" cell is the author's claim: it is what you check.\n`);
  for (const g of [...new Set(ids.map(groupFor))].sort((a, b) => a - b)) { out.push(`\n# Group G${g}\n`);
    for (const id of ids.filter(x => groupFor(x) === g)) { const sec = sections.get(id), e = B.find(x => x.id === id && (sec.file === 'facts.md' ? x.kind === 'fact' : x.kind !== 'fact')) ?? null, n = N.find(x => x.id === id && (sec.file === 'facts.md' ? x.kind === 'fact' : x.kind !== 'fact')) ?? null, items = [];
      const kind = (e ?? n).kind;
      for (const r of sec.rows) { if (!e) break; const m = r.place.match(PLACE), dest = m?.[1], form = m?.[3] ?? m?.[5], own = dest ? {card: ['action'], rule: ['rule', 'topic'], fact: ['fact']}[dest] : null, target = dest ? (m[2] ?? (own.includes(e.kind) ? e.id : null)) : null;
        const {units, miss} = expand(e.units, r.units); for (const x of miss) problems.push(`${id} ${r.units}: "${x}" names no sentence of the base`);
        const changed = !m || !dest || form !== 'kept', toFetched = dest === 'rule' && target !== e.id && applies(N, target) === 'fetched', toCard = dest === 'card' && e.kind !== 'action';
        if (!changed && !toFetched && !toCard) continue;
        const what = changed ? 'changed' : 'moved'; count[what]++;
        const lines = [`### ${id} ${r.units} · ${r.place}${changed ? '' : toFetched ? ' · moved to a fetched rule' : ' · moved to one card'}\n`, `**The original** (at the base it was on ${wasOn(e)}):\n\n${unitLines(units)}\n`, `**What holds it now, and why:** ${r.why || '(no reason given: the sentence is kept word for word)'}\n`, `**Trace:** ${r.trace || '(none)'}\n`, `**The text now:**\n\n${textNow(e, r, m)}\n`];
        if (toFetched || (dest === 'rule' && applies(N, target) === 'fetched')) { const nm = namers(target); lines.push(`**The line that names \`${target}\`, at every place it stands** (${nm.length}):\n\n${nm.map(p => `- ${p.place}:\n\n${quote(p.text)}\n`).join('\n') || '- (no line names it)'}\n`); }
        items.push(lines.join('\n')); }
      for (const a of sec.added) { count.added++; items.push(`### ${id} · New text\n\n**The new text:** ${a.text}\n\n**Why:** ${a.why}\n\n**Source:** ${a.source}\n`); }
      for (const s of sec.structure) { count.structure++; items.push(`### ${id} · Structural change · ${s.field}\n\n**Change:** ${s.change}\n\n**Why:** ${s.why || '(none)'}\n\n**Source:** ${s.source || '(none)'}\n`); }
      // a delivery kind that changed, and a rule that was split
      if (kind === 'rule' || kind === 'topic') { const parts = [...new Set(sec.rows.map(r => r.place.match(PLACE)?.[1] === 'rule' ? r.place.match(PLACE)[2] : null).filter(x => x && x !== id))], was = e ? applies(B, id) : null, is = n ? applies(N, id) : null;
        if (e && (was !== is || parts.length)) { count.delivery++; const one = x => { const nm = namers(x), a = applies(N, x), c = citing(now, x); need(x);
            return `- \`${x}\`: Applies now: ${a ?? 'no such rule now'}. Cited by ${c.length ? c.join(', ') : 'no step'}. ${a === 'fetched' ? `Named by ${nm.length} line(s):\n\n${nm.map(p => `  - ${p.place}:\n\n${quote(p.text).replace(/^/gm, '    ')}\n`).join('\n')}` : ''}`; };
          items.push(`### ${id} · Delivery kind${parts.length ? ' and split' : ''}\n\n**At the base:** Applies: ${was}. Cited by ${citing(base, id).join(', ') || 'no step'}.\n\n**The Statement at the base:**\n\n${quote(e.item.fields.Statement)}\n\n**Now** (each rule's whole text is at the end of this packet):\n\n${[id, ...parts].filter(x => el(N, x)).map(one).join('\n')}${el(N, id) ? '' : `\n- \`${id}\` is no longer in the catalogue.`}\n`); } }
      if (kind === 'action') { count.actions++; const show = raw => ['Purpose', 'Context', 'Procedure', 'Records', 'Routes'].map(f => `**${f}:**\n${block(raw, f)}`).join('\n\n');
        items.push(`### ${id} · The action whole\n\n**At the base:**\n\n${quote(show(rawBase.get(id) ?? ''))}\n\n**Now:**\n\n${quote(show(rawNow.get(id) ?? ''))}\n\nIts "New text" and "Structural changes" are the items above.\n`); }
      if (!items.length) continue;
      out.push(`\n## ${id} (${kind}${e ? '' : ', new in this change'})\n\n**The section's head:** ${norm(sec.head) || '(none)'}\n\n${items.join('\n')}`); } }
  // the free sections of the tables: text changed outside the Statements, Definitions and steps. They are short, and every packet of part M3 holds them.
  for (const file of FILES) { const f = join(kit, 'trace/table', file); if (!existsSync(f)) continue; let cur = null; const free = [];
    for (const l of readFileSync(f, 'utf8').split('\n')) { const h = l.match(/^## (.+?)\s*$/); if (h) { cur = /\s/.test(h[1]) ? {title: h[1], lines: []} : null; if (cur) free.push(cur); continue; } if (cur) cur.lines.push(l); }
    for (const x of free) { count.free = (count.free ?? 0) + x.lines.filter(l => l.startsWith('|') && !/^\|\s*:?-{3}/.test(l)).length - 1;
      out.push(`\n# ${x.title} (a free section of \`trace/table/${file}\`; every packet of part M3 holds it)\n\nRead each line as "New text" or as a structural change, whichever it is.\n\n${x.lines.join('\n').trim()}\n`); } }
  // the appendix
  out.push(`\n# The text now of everything the rows name\n`);
  for (const id of [...appendix].sort()) { if (id.startsWith('template:')) { out.push(`\n## Template \`templates/${id.slice(9)}\`\n\n${quote(readFileSync(join(kit, 'templates', id.slice(9)), 'utf8'))}\n`); continue; }
    const hit = N.filter(x => x.id === id), cmd = now.commands.find(c => c.id === id);
    for (const x of hit) { if (x.kind === 'action') { if (ids.includes(id)) { out.push(`\n## Action \`${id}\`\n\nIts text now is under "${id} · The action whole" above.\n`); continue; }
        out.push(`\n## Action \`${id}\` (of another packet)\n\n${quote(['Purpose', 'Procedure'].map(f => `**${f}:**\n${block(rawNow.get(id) ?? '', f)}`).join('\n\n'))}\n`); continue; }
      const c = citing(now, id);
      out.push(`\n## ${x.kind[0].toUpperCase() + x.kind.slice(1)} \`${id}\` · ${x.title}\n\n${x.kind === 'fact' ? `Use: ${String(x.item.fields.Use).trim()}. Observed by: ${norm(x.item.fields['Observed by'] ?? '')}.` : `Applies: ${applies(N, id)}.`} Cited by ${c.length ? c.join(', ') : 'no step'}.\n\n${quote(x.kind === 'fact' ? x.item.fields.Definition : x.item.fields.Statement)}\n`); }
    if (cmd) { const def = String(cmd.fields.Definition).trim(), built = !/^\*\*Not built yet\.\*\*/.test(def), bin = existsSync(join(kit, 'bin', `${id}.mjs`)) ? ` Its code is \`.openspec-kit/bin/${id}.mjs\`.` : '';
      out.push(`\n## Command \`${id}\` (${built ? 'built' : 'not built yet'})\n\n${built ? `The command is built.${bin}` : 'The catalogue says the command is not built yet.'} Its Definition:\n\n${quote(def)}\n`); } }
  const rows = count.changed + count.moved + count.added + count.structure + count.delivery + count.actions + (count.free ?? 0);
  return {text: out.join('\n'), rows, count, problems, elements: ids.length}; }

export function writeReading({kit = KIT, part, tables, groups, groupsFile, out}) {
  const r = part === 'm1' ? packetM1({kit, tables}) : packetM3({kit, groups, groupsFile}), name = part === 'm1' ? `packet-m1-${tables}.md` : `packet-m3-${groups}.md`;
  mkdirSync(out, {recursive: true}); writeFileSync(join(out, name), r.text);
  return {...r, file: join(out, name), bytes: Buffer.byteLength(r.text)}; }
export const printReading = (opts, log = console.log) => { const r = writeReading(opts);
  log(`${r.file}: ${r.rows} rows and items, ${r.bytes} bytes${r.count ? ` (${Object.entries(r.count).map(([k, v]) => `${k}: ${v}`).join('; ')}; ${r.elements} elements)` : ''}`);
  for (const p of r.problems) log(`PROBLEM ${p}`);
  return r.problems.length ? 1 : 0; };
