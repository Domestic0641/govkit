// The trace check of a closing disposition (routing-adapter design D2): reads the trace table of a drafted idea-ledger
// disposition entry and returns the rows whose "Where it now lives" cell is not complete. A complete cell is one of two forms,
// compared after trimming and without case: `<idea|change> <name> @ <commit>` (a hash of 7 to 40 hex digits), or
// `dropped: "<the owner's words>"` (owner-stops-by-turn: the quoted words are the record, so a bare "owner approved" is a gap). The rows themselves are the template's; this check does not work out which parts the idea has.
import {parseRecord, get, numberOf, body, sectionLines} from './records.mjs';
const TARGET = /^(idea|change) [A-Za-z0-9][A-Za-z0-9._-]* @ [0-9a-f]{7,40}$/i;
const DROPPED = /^dropped: "[^"]+"$/i;
export const cellComplete = cell => { const c = String(cell ?? '').trim(); return TARGET.test(c) || DROPPED.test(c); };

// entryText: the text of one entry (front matter and sections). Returns [{part, cell}] for each row that is not complete; a
// trace section with no table row at all gives one gap whose part is "(no trace table)".
export function traceGaps(entryText) {
  const lines = String(entryText).split('\n');
  const start = lines.findIndex(l => /^##\s+Trace\s*$/i.test(l));
  if (start < 0) return [{part: '(no trace table)', cell: ''}];
  let end = lines.findIndex((l, i) => i > start && /^##\s/.test(l));
  if (end < 0) end = lines.length;
  const rows = [];
  for (const l of lines.slice(start + 1, end)) {
    const t = l.trim();
    if (!t.startsWith('|')) continue;
    const cells = t.replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
    if (cells.every(c => /^:?-{2,}:?$/.test(c))) continue;                       // the separator line
    if (/^part$/i.test(cells[0]) && /^where it now lives$/i.test(cells[1] ?? '')) continue;   // the header line
    rows.push({part: cells[0], cell: cells.slice(1).join('|').trim()});
  }
  if (!rows.length) return [{part: '(no trace table)', cell: ''}];
  return rows.filter(r => !cellComplete(r.cell));
}

// Task 5.1 (decision 4): the trace table's rows for an idea, with the judgment cells left empty for the agent: one row per part the
// idea has, from the headings of its intent, its research reports and its sequence (the template's list). ideaText: the idea's
// idea.md; researchText: its research.md or null. Returns the rows' first cells, in the template's order.
export function traceRows(ideaText, researchText = null) {
  const last = (text, kind) => { try { return parseRecord(text ?? '').entries.filter(e => get(e, 'kind') === kind).reduce((a, b) => (a && Number(numberOf(a)) > Number(numberOf(b)) ? a : b), null); } catch { return null; } };
  const intent = last(ideaText, 'intent'), seq = last(ideaText, 'sequence'), rows = [];
  const has = (b, h) => sectionLines(b, h).join('').trim() !== '';
  const short = t => { const x = t.replace(/\s+—\s+.*$/, '').replace(/\s+/g, ' ').trim(); return x.length > 80 ? `${x.slice(0, 79).trimEnd()}…` : x; };
  const numbered = (b, h, word) => sectionLines(b, h).map(l => /^\s*(\d+)[.)]\s+(.*)$/.exec(l)).filter(Boolean).map(m => `${word} ${m[1]}: ${short(m[2].replace(/^(?:Done|Success|Question) \d+[^:]*:\s*/i, ''))}`);
  if (intent) { const b = body(intent);
    if (has(b, 'Objective')) rows.push('Objective');
    if (has(b, 'Boundaries')) rows.push('Boundaries');
    rows.push(...numbered(b, 'Definition of done', 'Done'), ...numbered(b, 'Measures of success', 'Success'), ...numbered(b, 'Open questions', 'Question'));
    if (has(b, 'Evidence at hand')) rows.push('Evidence at hand'); }
  if (researchText) try { for (const e of parseRecord(researchText).entries.filter(x => get(x, 'kind') === 'report')) rows.push(`Research report ${numberOf(e)}: ${short(get(e, 'summary') ?? 'report')}`); } catch { /* no reports */ }
  if (seq) { const b = body(seq);
    if (has(b, 'Roadmap objective')) rows.push('Sequence objective');
    if (has(b, 'Evidence and constraints')) rows.push('Sequence evidence and constraints');
    if (has(b, 'Simpler alternative considered')) rows.push('Simpler alternative considered');
    for (const m of sectionLines(b, 'Items').map(l => /^### (\d+)\. (.+)$/.exec(l)).filter(Boolean)) rows.push(`Item ${m[1]}: ${short(m[2])}`);
    if (has(b, 'Decisions and rejected paths')) rows.push('Sequence decisions and rejected paths');
    if (has(b, 'Revision triggers')) rows.push('Revision triggers'); }
  return rows;
}
// The body with its `## Trace` table drafted: the rows above with empty cells, when the section has no table row yet. A table the
// agent already wrote is kept as it is.
export function draftTrace(text, rows) {
  if (!rows.length) return text;
  const ls = String(text).replace(/\n+$/, '').split('\n'), at = ls.findIndex(l => /^##\s+Trace\s*$/i.test(l)); if (at < 0) return text;
  let end = ls.findIndex((l, i) => i > at && /^##\s/.test(l)); if (end < 0) end = ls.length;
  if (ls.slice(at + 1, end).some(l => l.trim().startsWith('|'))) return text;
  const table = ['| Part | Where it now lives |', '|---|---|', ...rows.map(r => `| ${r} | |`)];
  const kept = ls.slice(at + 1, end).filter(l => l.trim()), next = ls.slice(end);
  return [...ls.slice(0, at + 1), ...kept, '', ...table, ...(next.length ? ['', ...next] : [])].join('\n') + '\n';
}
