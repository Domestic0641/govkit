// Reads the conversion's mapping ledgers, for the walk from a table row back to the original kit's text.
// Usage: node trace.mjs rows <ledger> <row>…        prints each row: its source in the original kit, its statement and its destination
//        node trace.mjs find <ledger> "<regex>"    prints the rows whose statement matches, case ignored
// <ledger> is the folder name under roadmaps/action-framework-conversion/workspace/conversion/ (planning, frame, change, …).
// Run from the repository root. Reads only.
import {readFileSync, existsSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
export const LEDGERS = 'roadmaps/action-framework-conversion/workspace/conversion';
// Map(row id -> {source, statement, destination}) of one ledger.
export const ledger = (name, root = '.') => { const f = `${root}/${LEDGERS}/${name}/ledger.md`; if (!existsSync(f)) throw new Error(`no ledger ${f}`);
  const out = new Map();
  for (const l of readFileSync(f, 'utf8').split('\n')) { const m = l.match(/^\| (R\d+[a-z]?) \| (.*?) \| (.*) \| (`[^|]*`|[^|`]*) \| (.*) \|\s*$/);
    if (m) out.set(m[1], {source: m[2], statement: m[3], destination: m[4]}); }
  return out; };
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) { const [mode, name, ...rest] = process.argv.slice(2);
  if (!['rows', 'find'].includes(mode) || !name || !rest.length) { console.error('usage: node trace.mjs rows <ledger> <row>… | find <ledger> "<regex>"'); process.exit(2); }
  const L = ledger(name), show = (id, r) => console.log(`${id} · ${r.source}\n  ${r.statement}\n  -> ${r.destination}`);
  if (mode === 'rows') for (const id of rest.flatMap(x => x.split(/[,\s]+/)).filter(Boolean)) { const r = L.get(id); if (r) show(id, r); else { console.log(`${id} · not in ledger ${name}`); process.exitCode = 1; } }
  else { const re = new RegExp(rest.join(' '), 'i'); for (const [id, r] of L) if (re.test(r.statement)) show(id, r); } }
