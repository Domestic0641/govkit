// Finds citations of a rule's or topic's paragraph by its lead, such as (`sessions.launches`, "Where a session runs"), in a kit2
// folder, and reports each whose lead the cited item no longer has. Run it on the kit after apply.mjs.
// Usage: node check-leads.mjs <openspec-kit2 dir> [<the same folder at the base commit>]
// With a base folder, a problem the base also has is listed as "already there" and does not count.
// Reads framework.md, docs/*.md, schema/*.md, README.md and bin/**/*.mjs.
import {readFileSync, readdirSync, statSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {items} from './split.mjs';

const kit = resolve(process.argv[2] ?? '');
if (!process.argv[2]) { console.error('usage: node check-leads.mjs <openspec-kit2 dir>'); process.exit(2); }
const walk = (root, d = root) => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? (f === 'vendor' || f === 'reference' ? [] : walk(root, p)) : /\.(md|mjs|js)$/.test(f) ? [p] : []; });
// {found, problems} for one kit folder
const scan = async root => { const all = await items(root), leadsOf = new Map(all.map(x => [x.id, new Set([...String(x.fields.Statement).matchAll(/\*\*([^*]+?)\.?\*\*/g)].map(m => m[1].replace(/\.$/, '')))]));
  const problems = new Set(); let found = 0;
  for (const file of walk(root)) { const text = readFileSync(file, 'utf8');
    // `id`, "Lead" [, "Lead" …] [and "Lead"]: the id is a known rule or topic, and the quoted names follow it directly
    for (const m of text.matchAll(/`([a-z][a-z.-]+)`((?:,? (?:and )?"[^"\n]{2,60}")+)/g)) { if (!leadsOf.has(m[1])) continue;
      for (const q of m[2].matchAll(/"([^"]+)"/g)) { found++; const lead = q[1].replace(/\.$/, '');
        if (!leadsOf.get(m[1]).has(lead)) problems.add(`${file.slice(root.length + 1)}: \`${m[1]}\` has no paragraph "${lead}"`); } } }
  return {found, problems}; };
const now = await scan(kit), base = process.argv[3] ? (await scan(resolve(process.argv[3]))).problems : new Set();
let n = 0; for (const p of now.problems) { if (base.has(p)) console.log('already there: ' + p); else { console.log('problem: ' + p); n++; } }
console.log(`${now.found} citations by lead checked; ${n} problems`);
process.exit(n ? 1 : 0);
