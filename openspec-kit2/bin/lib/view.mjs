// The grouped view (design D8): each entry with the entries and review lines that refer to it, the supersessions, and for a change
// ledger the evidence entries grouped by task. Reads record files only; resolves references among the files it is given and lists
// the rest as external, by their text. No Git, no writes.
import {parseRecord, get, numberOf, body, readLines} from './records.mjs';

// ---- the `of:` grammar. A value is split on `;` into segments. Returns
//   {type: 'artifact', record, refs: [{record, name, version|entry, text}], tail}   `idea › intent v3`, `research › plan 2, report 3`
//   {type: 'entries', ledger, numbers, notes}                                      `[idea-ledger] entry 5`, `entries 4 to 7 (note)`
//   {type: 'line', entry, line}                                                    `review 3 line 2`
//   {type: 'text', text}                                                           anything else, shown as unresolved
export function parseOf(value) {
  return String(value ?? '').split(';').map(s => s.trim()).filter(Boolean).map(parseSegment);
}
const singular = (record, name) => record === 'research' ? name.replace(/s$/, '') : name;
function parseSegment(seg) {
  let m = seg.match(/^(change|idea|research) › (.+)$/);
  if (m) {
    const record = m[1], refs = [], parts = m[2].split(',').map(x => x.trim());
    let carried = null, tail = '';
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i], named = p.match(/^([a-z][a-z-]*)\s+(v?)(\d+)(.*)$/), bare = carried && p.match(/^(v?)(\d+)(.*)$/);
      const [name, v, n, rest] = named ? [named[1], named[2], named[3], named[4]] : bare ? [carried, bare[1], bare[2], bare[3]] : [null];
      if (!name) { tail = parts.slice(i).join(', '); break; }
      carried = name;
      const nm = singular(record, name), ref = {record, name: nm, ...(v ? {version: Number(n)} : {entry: Number(n)})};
      ref.text = `${record} › ${nm} ${v ? 'v' : ''}${n}`;
      refs.push(ref);
      if (rest.trim()) { tail = [rest.trim(), ...parts.slice(i + 1)].join(', '); break; }
    }
    return refs.length ? {type: 'artifact', record, refs, tail} : {type: 'text', text: seg};
  }
  m = seg.match(/^(?:(idea-ledger|change-ledger) )?(?:entry|entries) (.+)$/);
  if (m) {
    const notes = [], list = m[2].replace(/\(([^)]*)\)/g, (_, n) => { notes.push(n.trim()); return ''; }), numbers = [];
    for (const part of list.split(',').map(x => x.trim()).filter(Boolean)) {
      const r = part.match(/^(\d+)(?:\s*(?:to|–)\s*(\d+))?$/);
      if (!r) return {type: 'text', text: seg};
      const a = Number(r[1]), b = r[2] ? Number(r[2]) : a;
      for (let k = a; k <= b; k++) numbers.push(k);
    }
    return numbers.length ? {type: 'entries', ledger: m[1] ?? null, numbers, notes} : {type: 'text', text: seg};
  }
  m = seg.match(/^review (\d+) line (\S+)$/);
  if (m) return {type: 'line', entry: Number(m[1]), line: m[2]};
  return {type: 'text', text: seg};
}

// ---- keys: how an entry and a reference name the same thing
const entryKey = (record, e) => {
  const kind = get(e, 'kind'), n = numberOf(e);
  if (record === 'idea' || record === 'change') return `${record}:${kind}:v${n}`;   // an artifact entry: its version
  if (record === 'research') return `research:${kind}:${n}`;
  return `${record}:entry:${n}`;
};
const refKey = ref => `${ref.record}:${ref.name}:${ref.version !== undefined ? 'v' + ref.version : ref.entry}`;
const supersededBySection = e => {   // research reports: the `## Supersedes` section, the earlier reports it names
  const ls = body(e).split('\n'), i = ls.findIndex(l => l === '## Supersedes');
  if (i < 0) return [];
  const out = [];
  for (let k = i + 1; k < ls.length && !/^## /.test(ls[k]); k++) for (const m of ls[k].matchAll(/\b(report|plan)s?\s+(\d+(?:\s*,\s*\d+)*)/g)) for (const n of m[2].split(',')) out.push({kind: m[1], number: Number(n.trim())});
  return out;
};

// files: [{path, text}]. Returns {files: [{path, record, entries, evidenceByTask, external}]}.
export function buildView(files) {
  const parsed = files.map(f => {
    const rec = parseRecord(f.text), first = rec.entries[0], record = first ? get(first, 'record') : null;
    return {path: f.path, record, entries: rec.entries.map(e => ({e, number: Number(numberOf(e)) , kind: get(e, 'kind'), key: entryKey(get(e, 'record') ?? record, e), record: get(e, 'record') ?? record}))};
  });
  const known = new Map();   // key -> {file path, number}
  for (const f of parsed) for (const x of f.entries) known.set(x.key, {path: f.path, number: x.number});
  // citations: from an entry's own `of` and from each review line's `of`
  const cites = [];   // {from: {path, number, kind, line}, key|null, text, tail}
  for (const f of parsed) for (const x of f.entries) {
    const sources = [{value: get(x.e, 'of'), line: null}, ...readLines(body(x.e)).map(l => ({value: l.of, line: l.label}))];
    for (const s of sources) {
      if (!s.value) continue;
      for (const seg of parseOf(s.value)) {
        const from = {path: f.path, number: x.number, kind: x.kind, line: s.line};
        if (seg.type === 'artifact') for (const r of seg.refs) cites.push({from, key: refKey(r), text: r.text, tail: seg.tail});
        else if (seg.type === 'entries') for (const n of seg.numbers) { const rec = seg.ledger ?? x.record; cites.push({from, key: `${rec}:entry:${n}`, text: `${seg.ledger ? seg.ledger + ' ' : ''}entry ${n}`, notes: seg.notes}); }
        else if (seg.type === 'line') cites.push({from, key: `${x.record}:entry:${seg.entry}`, text: `entry ${seg.entry}, line ${seg.line}`, targetLine: seg.line});
        else cites.push({from, key: null, text: seg.text});
      }
    }
  }
  const byFrom = cs => { const m = new Map(); for (const c of cs) { const k = `${c.from.path}#${c.from.number}`; const r = m.get(k) ?? m.set(k, {path: c.from.path, entry: c.from.number, kind: c.from.kind, header: false, lines: []}).get(k); if (!c.from.line) r.header = true; else if (!r.lines.includes(c.from.line)) r.lines.push(c.from.line); } return [...m.values()]; };
  return {files: parsed.map(f => {
    const entries = f.entries.map(x => {
      const same = parsed.filter(p => p.record === f.record).flatMap(p => p.entries);
      const citedBy = byFrom(cites.filter(c => c.key === x.key && known.get(c.key)?.path === f.path)).filter(c => !(c.path === f.path && c.entry === x.number));
      const mine = cites.filter(c => c.from.path === f.path && c.from.number === x.number);
      let supersedes = [], supersededBy = [];
      if (x.record === 'idea') {   // an artifact entry: each version replaces the last of its kind
        const ofKind = same.filter(y => y.kind === x.kind).map(y => y.number).sort((a, b) => a - b), at = ofKind.indexOf(x.number);
        if (at > 0) supersedes = [`${x.kind} v${ofKind[at - 1]}`];
        if (at >= 0 && at < ofKind.length - 1) supersededBy = [`${x.kind} v${ofKind[at + 1]}`];
      }
      if (x.record === 'research') supersedes = supersededBySection(x.e).map(s => `${s.kind} ${s.number}`);
      return {number: x.number, kind: x.kind, key: x.key, header: Object.fromEntries(x.e.header.map(h => [h.key, h.value])), citedBy,
        cites: mine.filter(c => c.key).map(c => ({text: c.text, line: c.from.line, resolved: known.has(c.key)})), unresolved: [...new Set(mine.filter(c => !c.key).map(c => c.text))], supersedes, supersededBy};
    });
    // research supersession is also seen from the earlier report
    for (const x of entries) for (const s of x.supersedes.filter(s => /^(report|plan) \d+$/.test(s))) { const t = entries.find(y => y.kind === s.split(' ')[0] && String(y.number) === s.split(' ')[1]); if (t) t.supersededBy.push(`${x.kind} ${x.number}`); }
    const evidenceByTask = {};
    if (f.record === 'change-ledger') for (const x of f.entries.filter(y => y.kind === 'evidence')) (evidenceByTask[get(x.e, 'task') ?? 'none'] ??= []).push(x.number);
    const ext = new Map();
    for (const c of cites) if (c.key && !known.has(c.key) && c.from.path === f.path) { const g = ext.get(c.key) ?? ext.set(c.key, {text: c.text, citedBy: []}).get(c.key); const k = g.citedBy.find(y => y.entry === c.from.number); if (!k) g.citedBy.push({path: c.from.path, entry: c.from.number, kind: c.from.kind, header: !c.from.line, lines: c.from.line ? [c.from.line] : []}); else if (!c.from.line) k.header = true; else if (!k.lines.includes(c.from.line)) k.lines.push(c.from.line); }
    return {path: f.path, record: f.record, entries, evidenceByTask, external: [...ext.values()].map(g => ({...g, citedBy: g.citedBy.sort((a, b) => a.entry - b.entry)}))};
  })};
}

export function renderView(view) {
  let cur = null;
  const out = [], who = c => `${c.path && c.path !== cur ? c.path.split('/').pop() + ' ' : ''}${c.entry} (${c.kind}${c.header ? ', the entry' : ''}${c.lines.length ? `${c.header ? ' and' : ','} line ${c.lines.join(', ')}` : ''})`;
  for (const f of view.files) {
    cur = f.path;
    out.push(`${f.path} · ${f.record} · ${f.entries.length} entries`);
    for (const e of f.entries) {
      out.push(`  ${f.record === 'idea' ? 'version ' : ''}${e.number} · ${e.kind} · ${e.header.action} / ${e.header.route}: ${e.header.summary}`);
      if (e.citedBy.length) out.push(`    cited by: ${e.citedBy.map(who).join('; ')}`);
      if (e.cites.length) out.push(`    cites: ${[...new Set(e.cites.map(c => c.text + (c.resolved ? '' : ' (external)')))].join('; ')}`);
      if (e.unresolved.length) out.push(`    unresolved: ${e.unresolved.join('; ')}`);
      if (e.supersedes.length) out.push(`    supersedes: ${e.supersedes.join(', ')}`);
      if (e.supersededBy.length) out.push(`    superseded by: ${e.supersededBy.join(', ')}`);
    }
    const tasks = Object.entries(f.evidenceByTask);
    if (tasks.length) { out.push('  evidence by task:'); for (const [t, ns] of tasks) out.push(`    ${t}: entries ${ns.join(', ')}`); }
    if (f.external.length) { out.push('  external references (not in the files given):'); for (const x of f.external) out.push(`    ${x.text} — cited by ${x.citedBy.map(who).join('; ')}`); }
  }
  return out.join('\n');
}
