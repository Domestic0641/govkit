// Reads the conversion's mapping ledgers, for the walk from a table row back to the original kit's text.
// A ledger is roadmaps/archive/2026-11-30-action-framework-conversion/workspace/conversion/<name>/ledger.md, read from the repository root.
// From the trial's tools/trace.mjs. Reads only.
import {readFileSync, existsSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {KIT} from './split.mjs';

export const LEDGERS = 'roadmaps/archive/2026-11-30-action-framework-conversion/workspace/conversion';
export const ROOT = join(KIT, '..');
export const ledgerNames = (root = ROOT) => existsSync(join(root, LEDGERS)) ? readdirSync(join(root, LEDGERS)).filter(n => existsSync(join(root, LEDGERS, n, 'ledger.md'))) : [];
// Map(row id -> {source, statement, destination}) of one ledger.
const cache = new Map();
export const ledger = (name, root = ROOT) => { const f = join(root, LEDGERS, name, 'ledger.md'); if (cache.has(f)) return cache.get(f); if (!existsSync(f)) throw new Error(`no ledger ${f}`);
  const out = new Map();
  for (const l of readFileSync(f, 'utf8').split('\n')) { const m = l.match(/^\| (R\d+[a-z]?) \| (.*?) \| (.*) \| (`[^|]*`|[^|`]*) \| (.*) \|\s*$/);
    if (m) out.set(m[1], {source: m[2], statement: m[3], destination: m[4]}); }
  cache.set(f, out); return out; };
export const printRows = (name, ids, log = console.log) => { let L; try { L = ledger(name); } catch (e) { console.error(`${e.message}; ledgers: ${ledgerNames().join(', ')}`); return 1; } let rc = 0;
  for (const id of ids.flatMap(x => x.split(/[,\s]+/)).filter(Boolean)) { const r = L.get(id);
    if (r) log(`${id} · ${r.source}\n  ${r.statement}\n  -> ${r.destination}`); else { log(`${id} · not in ledger ${name}`); rc = 1; } }
  return rc; };
