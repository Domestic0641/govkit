// The trace check of a closing disposition (routing-adapter design D2): reads the trace table of a drafted idea-ledger
// disposition entry and returns the rows whose "Where it now lives" cell is not complete. A complete cell is one of two forms,
// compared after trimming and without case: `<idea|change> <name> @ <commit>` (a hash of 7 to 40 hex digits), or
// `dropped: "<the owner's words>"` (owner-stops-by-turn: the quoted words are the record, so a bare "owner approved" is a gap). The rows themselves are the template's; this check does not work out which parts the idea has.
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
