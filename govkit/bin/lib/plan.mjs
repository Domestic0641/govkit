// Parsers and checks for the capability record and the plan. Pure: they take text and return values; they read no file
// and run no git. Nothing here throws on odd input: what is missing comes back as '', [] or null, and the checks say so.
import {NAME} from './paths.mjs';

// An angle-bracket placeholder of a template, left unfilled.
export const PLACEHOLDER = /<[^<>\n]+>/;

const MEANING_LABELS = ['Delivered changes', 'Other lines affected', 'Shown to the owner', 'Decisions', 'Measured by',
  'Independent review', 'Budget', 'Leaves out', 'Research relied on'];

// ---- small helpers
const collapse = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const startsNone = s => /^["“‘']?none\b/i.test(String(s ?? '').trim());
// Strips one pair of backticks round a whole text. Inside a part (not a whole line) it only strips a pair with no
// backtick between, so a quoted line that holds code is left alone.
function unquote(s, whole = false) {
  s = String(s ?? '').trim();
  if (s.length >= 2 && s.startsWith('`') && s.endsWith('`')) {
    const inner = s.slice(1, -1);
    if (whole || !inner.includes('`')) return inner.trim();
  }
  return s;
}
// The placeholders of a template: every innermost `<…>` span, whitespace collapsed (one can run over a line break), unique.
// Only the template's own spans count, so that `a < b`, `Map<string, number>` or `<details>` in a filled text are not problems.
export const placeholdersOf = templateText => [...new Set(collapse(templateText).match(/<[^<>]+>/g) ?? [])];
// The first span of `list` found in a text. A short span (under 12 characters, like `<n>` or `<id>`) is also used as ordinary
// notation inside code, so it counts only outside backtick code spans; a long one counts anywhere. No list: nothing is checked.
export function placeholderIn(text, list) {
  if (!list?.length) return null;
  const full = collapse(text), outside = full.replace(/`[^`]*`/g, ' ');
  return list.find(span => (span.length < 12 ? outside : full).includes(span)) ?? null;
}
const quote = s => (s.length > 50 ? `${s.slice(0, 47)}...` : s);
const hasPlaceholder = (where, s, out, list) => { const p = placeholderIn(s, list); if (p) out.push(`${where} still holds the placeholder "${quote(p)}"`); };

// The lines after the first line that matches `from`, up to the next line that matches `to`.
function section(lines, from, to) {
  const i = lines.findIndex(l => from.test(l));
  if (i < 0) return [];
  const rest = lines.slice(i + 1), j = rest.findIndex(l => to.test(l));
  return j < 0 ? rest : rest.slice(0, j);
}
// Bullets `- **Label:** value` at column 0. A value runs on over later lines until the next bullet at column 0 or a heading.
function bullets(lines) {
  const out = [];
  let cur = null;
  for (const l of lines) {
    const m = /^- \*\*(.+?):\*\*[ \t]*(.*)$/.exec(l);
    if (m) { cur = {label: m[1].trim(), lines: [m[2]]}; out.push(cur); }
    else if (/^- /.test(l) || /^#{1,6} /.test(l)) cur = null;
    else if (cur) cur.lines.push(l);
  }
  return out.map(b => ({label: b.label, value: b.lines.join('\n').trim()}));
}
const byLabel = (list, label) => list.find(b => b.label.toLowerCase() === label.toLowerCase())?.value ?? '';
// A value's text before its first sub-bullet, and each sub-bullet (its continuation lines joined on).
function subItems(value) {
  const head = [], items = [];
  for (const l of String(value ?? '').split('\n')) {
    const m = /^\s*-\s+(.*)$/.exec(l);
    if (m) items.push(m[1]);
    else if (items.length) { if (l.trim()) items[items.length - 1] += ` ${l.trim()}`; }
    else head.push(l);
  }
  return {head: collapse(head.join(' ')), items: items.map(collapse)};
}
const NUMBERED = /^`?(\d+)\.\s*(.*?)`?$/;
const numbered = items => items.map(t => NUMBERED.exec(t)).filter(Boolean).map(m => ({n: Number(m[1]), text: m[2].trim()}));

// A dependency is the leading backticked token of each sub-line (or of the value when it has no sub-line); backticked words
// in a reason are not dependencies.
function dependsTokens(value) {
  const {head, items} = subItems(value), lead = t => /^`([^`]+)`/.exec(t)?.[1].trim();
  return (items.length ? items.map(lead) : [lead(head)]).filter(t => t && NAME.test(t));
}

// ---- capability record
export function parseCapability(text) {
  const lines = String(text ?? '').split('\n');
  const name = /^# Capability:[ \t]*(.+?)\s*$/m.exec(String(text ?? ''))?.[1] ?? '';
  const wantedLines = section(lines, /^## Wanted\s*$/, /^## /);
  const blocks = [];
  for (const l of wantedLines) {
    const h = /^### (.*)$/.exec(l);
    if (h) blocks.push({title: h[1].trim(), lines: []});
    else if (blocks.length) blocks.at(-1).lines.push(l);
  }
  const wanted = blocks.map(b => {
    const bl = bullets(b.lines), depends = byLabel(bl, 'Depends on');
    return {
      title: b.title,
      id: unquote(collapse(byLabel(bl, 'Id'))),
      outcome: byLabel(bl, 'Outcome'),
      leavesOut: byLabel(bl, 'Leaves out'),
      doneWhen: numbered(subItems(byLabel(bl, 'Done when')).items),
      contributes: byLabel(bl, 'Contributes'),
      dependsOn: dependsTokens(depends),
      dependsNone: startsNone(depends),
      dependsText: depends, // not in the stated shape: kept so that a placeholder in a reason can be found
    };
  });
  return {name, wanted};
}

// ---- Delivered file
export function parseDelivered(text) {
  const out = [];
  for (const l of String(text ?? '').split('\n')) {
    const m = /^- \[D(\d+)\]\s+(.*?)(?:\s+\(plan `([^`]*)`\))?\s*$/.exec(l);
    if (m) out.push({n: Number(m[1]), text: m[2].trim(), plan: m[3] ?? null});
  }
  return out;
}

// ---- plan
function parseOp(s) {
  s = unquote(s, true);
  let m = /^add:\s*(.+)$/s.exec(s);
  if (m) return {op: 'add', text: m[1].trim()};
  m = /^(change|remove)\s+D(\d+):\s*(.*)$/s.exec(s);
  if (m) return {op: m[1], n: Number(m[2]), rest: m[3].trim()};
  return null;
}
function parseDeliveredChanges(value) {
  const {head, items} = subItems(value), ops = [], bad = [];
  // `none, because <reason>` is the value itself or its only sub-line, with or without backticks round it.
  const headNone = startsNone(unquote(head, true)), soleNone = !head && items.length === 1 && startsNone(unquote(items[0], true));
  const none = headNone || soleNone, text = soleNone ? unquote(items[0], true) : unquote(head, true);
  const noneReason = none ? (/\bbecause\b\s*(.*)$/is.exec(collapse(text))?.[1] ?? '').trim() : '';
  // The first line counts only when it is itself an operation; otherwise it is the lead-in.
  const first = head && !none ? parseOp(head) : null;
  if (first) ops.push(first);
  for (const it of soleNone ? [] : items) {
    const op = parseOp(it);
    if (op && (op.op !== 'add' || op.text)) ops.push(op); else bad.push(it);
  }
  return {none, noneReason, ops, bad};
}
// The first bullet of a section, with its continuation lines joined.
function firstBullet(lines) {
  const i = lines.findIndex(l => /^- /.test(l));
  if (i < 0) return '';
  const out = [lines[i].slice(2)];
  for (const l of lines.slice(i + 1)) { if (/^- /.test(l)) break; out.push(l); }
  return collapse(out.join(' '));
}
function parseNoneSection(text) {
  const lines = text.split('\n'), first = firstBullet(lines), none = startsNone(first);
  const reason = none ? first.replace(/^["“‘']?none["”’']?/i, '').replace(/^[\s,;:.\-—–]*(because\b[\s,:]*)?/i, '').trim() : '';
  return {none, reason, text, filled: lines.some(l => /^- /.test(l))};   // the lead-in sentences alone are not filled
}
export function parsePlan(text) {
  text = String(text ?? '');
  const lines = text.split('\n');
  const name = /^# Plan:[ \t]*(.+?)\s*$/m.exec(text)?.[1] ?? '';
  const head = /^Capability:[ \t]*(.*?)[ \t]*·[ \t]*Wanted item:[ \t]*(.*?)[ \t]*$/m.exec(text);
  const meaningList = bullets(section(lines, /^## Meaning\s*$/, /^## /));
  const meaning = {};
  for (const b of meaningList) meaning[b.label] = b.value;
  const M = label => byLabel(meaningList, label);

  const review = collapse(M('Independent review')), word = /^[a-z]+/i.exec(review)?.[0].toLowerCase();
  const reviewValue = word === 'yes' || word === 'no' ? word : '';
  const research = M('Research relied on');

  // Everything after "## Tasks", split on "### " headings.
  const blocks = [];
  for (const l of section(lines, /^## Tasks\s*$/, /^## /)) {
    const h = /^### (.*)$/.exec(l);
    if (h) blocks.push({title: h[1].trim(), lines: []});
    else if (blocks.length) blocks.at(-1).lines.push(l);
  }
  const body = b => b.lines.join('\n').trim();
  const find = re => blocks.find(b => re.test(b.title));
  const tests = find(/^tests$/i), docs = find(/^documentation$/i);
  const tasks = [];
  for (const b of blocks) {
    const m = /^(\S+?)\.\s*(.*)$/.exec(b.title);
    if (!m || b === tests || b === docs) continue;
    const bl = bullets(b.lines);
    tasks.push({n: /^\d+$/.test(m[1]) ? Number(m[1]) : null, title: m[2].trim(), realizes: byLabel(bl, 'Realizes'),
      do: byLabel(bl, 'Do'), proof: byLabel(bl, 'Proof'), where: byLabel(bl, 'Where')});
  }
  return {
    name,
    capability: head ? unquote(head[1]) : '',
    item: head ? unquote(head[2]) : '',
    meaning,
    delivered: parseDeliveredChanges(M('Delivered changes')),
    measuredBy: numbered(subItems(M('Measured by')).items),
    independentReview: {value: reviewValue, reason: reviewValue === 'yes' && review.includes(':') ? review.slice(review.indexOf(':') + 1).trim() : ''},
    research: {none: startsNone(research), cited: [...research.matchAll(/#(\d+)/g)].map(m => Number(m[1]))},
    tests: parseNoneSection(tests ? body(tests) : ''),
    documentation: parseNoneSection(docs ? body(docs) : ''),
    tasks,
  };
}

// For a change op: the new text, when the op quotes the current line and gives `→ <to>`. For a remove op: the reason,
// when it quotes the current line and gives `, because <reason>`. Otherwise null.
export function changeParts(op, line, plan = null) {
  if (!op || (op.op !== 'change' && op.op !== 'remove')) return null;
  const rest = collapse(op.rest), cur = collapse(line);
  if (!cur) return null;
  // The Delivered line may be quoted with its ` (plan `<name>`)` tail.
  const tail0 = plan ? ` (plan \`${plan}\`)` : null, quoted = tail0 ? [cur + tail0, `\`${cur}\`` + tail0] : [];
  for (const prefix of [...quoted, cur, `\`${cur}\``]) {
    if (!rest.startsWith(prefix)) continue;
    const tail = rest.slice(prefix.length);
    if (op.op === 'change') {
      const m = /^\s*→\s*(.*)$/.exec(tail), to = m ? unquote(m[1]) : '';
      if (to) return {to};
    } else {
      const m = /^\s*,\s*because\s+(.+)$/i.exec(tail);
      if (m && m[1].trim()) return {reason: m[1].trim()};
    }
  }
  return null;
}

// ---- checks
export function checkCapability(cap, delivered = [], placeholders = []) {
  const out = [], items = cap?.wanted ?? [], done = new Set(delivered);
  const name = it => (it.id ? `item "${it.id}"` : `item "${it.title}"`);
  const ids = items.map(i => i.id).filter(Boolean), wantedIds = new Set(ids);
  for (const id of new Set(ids.filter((x, i) => ids.indexOf(x) !== i))) out.push(`two items have the Id "${id}"`);
  for (const it of items) {
    const who = name(it);
    if (!it.id) out.push(`${who} has no Id`);
    else {
      if (!NAME.test(it.id)) out.push(`${who}: the Id is not a valid name (lower-case letters, digits and hyphens)`);
      if (done.has(it.id)) out.push(`${who}: the Id is already delivered`);
    }
    if (!it.doneWhen.length) out.push(`${who} has no done criterion`);
    const nums = it.doneWhen.map(d => d.n);
    for (const n of new Set(nums.filter((x, i) => nums.indexOf(x) !== i))) out.push(`${who}: done criterion number ${n} is used twice`);
    if (!it.dependsNone && !it.dependsOn.length) out.push(`${who}: Depends on is neither "none" nor names an id`);
    for (const d of it.dependsOn) {
      if (d === it.id) out.push(`${who} depends on itself`);
      else if (!wantedIds.has(d) && !done.has(d)) out.push(`${who} depends on "${d}", which is neither a wanted item nor delivered`);
    }
    const fields = {title: it.title, Id: it.id, Outcome: it.outcome, 'Leaves out': it.leavesOut, Contributes: it.contributes,
      'Depends on': it.dependsText ?? ''};
    for (const [k, v] of Object.entries(fields)) hasPlaceholder(`${who}: ${k}`, v, out, placeholders);
    it.doneWhen.forEach(d => hasPlaceholder(`${who}: done criterion ${d.n}`, d.text, out, placeholders));
  }
  // Cycles among wanted items (a self-dependency is reported above).
  const edges = new Map(items.filter(i => i.id).map(i => [i.id, i.dependsOn.filter(d => d !== i.id && wantedIds.has(d))]));
  const reach = id => {
    const seen = new Set(), stack = [...(edges.get(id) ?? [])];
    while (stack.length) { const x = stack.pop(); if (!seen.has(x)) { seen.add(x); stack.push(...(edges.get(x) ?? [])); } }
    return seen;
  };
  const reaches = new Map([...edges.keys()].map(id => [id, reach(id)])), grouped = new Set();
  for (const [a, r] of reaches) {
    if (!r.has(a) || grouped.has(a)) continue;
    const group = [...reaches.keys()].filter(b => b === a || (r.has(b) && reaches.get(b).has(a)));
    group.forEach(g => grouped.add(g));
    out.push(`the items depend on each other in a cycle: ${group.join(', ')}`);
  }
  return out;
}

export function readyItems(cap, delivered = []) {
  const done = new Set(delivered);
  return (cap?.wanted ?? []).filter(i => i.id && i.dependsOn.every(d => done.has(d))).map(i => i.id);
}

export function checkPlan(plan, {item = null, deliveredLines = [], researchCount = 0, placeholders = []} = {}) {
  const out = [], p = plan ?? {};
  if (!p.name) out.push('the plan has no name in its title');
  if (!p.capability) out.push('the plan names no capability');
  if (!p.item) out.push('the plan names no wanted item');
  for (const [k, v] of [['name', p.name], ['capability', p.capability], ['wanted item', p.item]]) hasPlaceholder(`the plan's ${k}`, v, out, placeholders);
  if (!item && p.item) out.push(`the wanted item ${p.item} is not in the capability record`);

  const meaning = p.meaning ?? {}, M = label => meaning[Object.keys(meaning).find(k => k.toLowerCase() === label.toLowerCase())] ?? '';
  const present = new Set();
  for (const label of MEANING_LABELS) {
    if (!M(label).trim()) out.push(`Meaning: "${label}" is missing or empty`); else present.add(label);
  }
  for (const [label, v] of Object.entries(meaning)) hasPlaceholder(`Meaning: "${label}"`, v, out, placeholders);
  hasPlaceholder('Tests', p.tests?.text, out, placeholders);
  hasPlaceholder('Documentation', p.documentation?.text, out, placeholders);

  const d = p.delivered ?? {none: false, ops: [], bad: []};
  if (present.has('Delivered changes')) {
    if (!d.none && !d.ops.length && !d.bad.length) out.push('Delivered changes: neither "none" nor any change is given');
    if (d.none && !d.noneReason) out.push('Delivered changes: "none" has no reason ("none, because …")');
    if (d.none && d.ops.length) out.push('Delivered changes: "none" is given together with changes');
    for (const b of d.bad) out.push(`Delivered changes: "${quote(b)}" is not add:, change D<n>: or remove D<n>:`);
    const seen = new Set();
    for (const op of d.ops) {
      if (op.op === 'add') continue;
      if (seen.has(op.n)) out.push(`Delivered changes: D${op.n} is changed or removed twice`);
      seen.add(op.n);
      const line = deliveredLines.find(l => l.n === op.n);
      if (!line) out.push(`Delivered changes: D${op.n} is not a Delivered line`);
      else if (!changeParts(op, line.text, line.plan)) out.push(`Delivered changes: ${op.op} D${op.n} does not quote D${op.n} as it reads: ${line.text}`);
    }
  }
  if (present.has('Measured by') && item) {
    const have = new Set((p.measuredBy ?? []).map(m => m.n)), want = new Set(item.doneWhen.map(c => c.n));
    for (const n of want) if (!have.has(n)) out.push(`Measured by: done criterion ${n} has no line`);
    for (const n of have) if (!want.has(n)) out.push(`Measured by: ${n} is not a done criterion of the wanted item`);
  }
  if (present.has('Independent review')) {
    const r = p.independentReview ?? {};
    if (r.value !== 'no' && r.value !== 'yes') out.push('Independent review: the value is neither "no" nor "yes"');
    else if (r.value === 'yes' && !r.reason) out.push('Independent review: "yes" has no reason');
  }
  if (present.has('Research relied on')) {
    const r = p.research ?? {none: false, cited: []};
    if (!r.none && !r.cited.length) out.push('Research relied on: neither "none" nor any #<n> entry');
    for (const n of r.cited) if (n < 1 || n > researchCount) out.push(`Research relied on: #${n} is not an entry of the capability's research (it holds ${researchCount})`);
  }
  for (const [label, s] of [['Tests', p.tests], ['Documentation', p.documentation]]) {
    if (!s || !s.filled) out.push(`${label}: not filled (the section holds no bullet)`);
    else if (s.none && !s.reason) out.push(`${label}: "none" has no reason`);
  }

  const tasks = p.tasks ?? [];
  if (!tasks.length) out.push('the plan has no task');
  const nums = tasks.map(t => t.n);
  for (const n of new Set(nums.filter((x, i) => x !== null && nums.indexOf(x) !== i))) out.push(`Tasks: number ${n} is used twice`);
  if (tasks.length && nums.some((n, i) => n !== i + 1)) out.push(`Tasks: numbers must run 1, 2, 3… (found ${nums.map(n => n ?? '?').join(', ')})`);
  for (const t of tasks) {
    const who = `task ${t.n ?? '?'}`;
    for (const [k, v] of [['Realizes', t.realizes], ['Do', t.do], ['Proof', t.proof], ['Where', t.where]]) {
      if (!String(v ?? '').trim()) out.push(`${who}: ${k} is empty`);
    }
    if (t.realizes && !MEANING_LABELS.some(l => t.realizes.toLowerCase().includes(l.toLowerCase()))) {
      out.push(`${who}: Realizes names none of the Meaning labels`);
    }
    hasPlaceholder(who, [t.title, t.realizes, t.do, t.proof, t.where].join(' '), out, placeholders);
  }
  return out;
}

// ---- applying a plan's Delivered changes
// Applies parsed ops ({op: 'add', text} or {op: 'change'|'remove', n, rest}) to a Delivered file's text. A removed line stays
// as `- [D<n>] removed (plan …)`, so its number is never reused. Any problem: the text comes back unchanged.
const DLINE = /^- \[D(\d+)\]\s/;
export function applyDelivered(text, ops, {capability, plan} = {}) {
  const input = text ?? '';
  let lines = input ? String(input).split('\n') : [`# Delivered: ${capability}`, ''];
  const added = [], changed = [], removed = [], problems = [];
  const render = (n, t) => `- [D${n}] ${t} (plan \`${plan}\`)`;
  let top = 0;
  for (const l of lines) { const m = DLINE.exec(l); if (m) top = Math.max(top, Number(m[1])); }
  for (const op of ops ?? []) {
    if (op?.op === 'add') {
      const n = ++top, line = render(n, op.text);
      // After the last Delivered line, or at the end (before trailing blank lines).
      let at = -1;
      lines.forEach((l, i) => { if (DLINE.test(l)) at = i; });
      if (at < 0) { at = lines.length; while (at > 0 && !lines[at - 1].trim()) at--; if (at > 0 && /^#/.test(lines[at - 1])) { lines.splice(at, 0, ''); at++; } }
      else at++;
      lines.splice(at, 0, line);
      added.push({n, text: op.text});
      continue;
    }
    if (op?.op !== 'change' && op?.op !== 'remove') { problems.push(`not a Delivered change: ${JSON.stringify(op)}`); continue; }
    const i = lines.findIndex(l => Number(DLINE.exec(l)?.[1]) === op.n);
    if (i < 0) { problems.push(`D${op.n} is not a Delivered line`); continue; }
    const cur = parseDelivered(lines[i])[0];
    if (cur.text === 'removed') { problems.push(`D${op.n} was removed and cannot be ${op.op === 'change' ? 'changed' : 'removed'}`); continue; }
    const parts = changeParts(op, cur.text, cur.plan);
    if (!parts) { problems.push(`${op.op} D${op.n} does not quote D${op.n} as it reads: ${cur.text}`); continue; }
    if (op.op === 'change') { lines[i] = render(op.n, parts.to); changed.push({n: op.n, from: cur.text, to: parts.to}); }
    else { lines[i] = render(op.n, 'removed'); removed.push({n: op.n, text: cur.text}); }
  }
  if (problems.length) return {text: input, added: [], changed: [], removed: [], problems};
  let out = lines.join('\n');
  if (!out.endsWith('\n')) out += '\n';
  return {text: out, added, changed, removed, problems};
}
