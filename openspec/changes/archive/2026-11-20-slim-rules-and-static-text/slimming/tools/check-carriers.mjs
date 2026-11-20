// For every table row of kind "description" that is cut, shortened or moved, checks what its reason names as the carrier.
// Usage: node check-carriers.mjs <openspec-kit2 dir after apply.mjs>
// A reason names a carrier in one of these forms, and each is checked against the kit folder:
//   command `id` … ("Lead")  or  `id` ("Lead")  or  (Definition, "Lead")   the command's Definition has a paragraph with that lead
//   helper|command|route command `id`                                         the command is in the catalogue
//   `rule.id` or preamble `topic` ("Lead")                                   the rule or topic has that paragraph
//   a path such as `bin/lib/x.mjs` or `docs/x.md` or `templates/…`           the file exists
// It prints each description row with what was checked. A row whose reason names nothing checkable is listed as "by reading":
// the reviewer reads it. Exit 1 when a named carrier is missing.
import {existsSync} from 'node:fs';
import {join, resolve, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {sections} from './sections.mjs';

const here = join(dirname(fileURLToPath(import.meta.url)), '..'), kit = process.argv[2] && resolve(process.argv[2]);
if (!kit) { console.error('usage: node check-carriers.mjs <openspec-kit2 dir>'); process.exit(2); }
const {load} = await import(pathToFileURL(join(kit, 'bin/lib/framework.mjs')).href), d = load(kit);
const leads = t => new Set([...String(t).matchAll(/\*\*([^*]+?)\.?\*\*/g)].map(m => m[1].replace(/\.$/, '')));
const cmd = new Map(d.commands.map(c => [c.id, leads(c.fields.Definition)])), txt = new Map([...d.topics, ...d.rules].map(x => [x.id, leads(x.fields.Statement)]));
let missing = 0, checked = 0, reading = 0;
for (const [id, body] of sections(join(here, 'table'))) for (const l of body.split('\n')) { if (!/^\|/.test(l)) continue;
  const c = l.trim().replace(/^\||\|$/g, '').split('|').map(s => s.trim()); if (c[1] !== 'description' || c[2] === 'keep') continue;
  const reason = c[3], found = [], bad = [];
  for (const m of reason.matchAll(/`([^`]+)`(?:'s)?(?: Definition)?(?:[^`(.;]{0,40})?\(((?:Definition, )?(?:"[^"]+"(?:, | and )?)+)[^)]*\)/g)) { const set = cmd.get(m[1]) ?? txt.get(m[1]); if (!set) continue;
    for (const q of m[2].matchAll(/"([^"]+)"/g)) (set.has(q[1].replace(/\.$/, '')) ? found : bad).push(`${m[1]} "${q[1]}"`); }
  for (const m of reason.matchAll(/`((?:bin|docs|templates|schema)\/[^`]+)`/g)) (existsSync(join(kit, m[1])) ? found : bad).push(m[1]);
  for (const m of reason.matchAll(/(?:helper|[Cc]ommand|route command|profile|information|preamble|fact) `([^`]+)`/g)) { const ok = cmd.has(m[1]) || txt.has(m[1]) || d.information.some(x => x.id === m[1]) || d.profiles.some(x => x.id === m[1]) || d.facts.some(x => x.id === m[1]); (ok ? found : bad).push(m[1]); }
  for (const m of reason.matchAll(/`([a-z]+\.[a-z-]+)`/g)) if (txt.has(m[1]) || d.actions.some(a => a.id === m[1])) found.push(m[1]);
  if (bad.length) { missing++; console.log(`MISSING ${id} ${c[0]}: ${bad.join('; ')}`); }
  else if (found.length) { checked++; console.log(`ok ${id} ${c[0]}: ${[...new Set(found)].join('; ')}`); }
  else { reading++; console.log(`by reading ${id} ${c[0]}: ${reason}`); } }
console.log(`${checked} rows with a carrier found, ${reading} by reading, ${missing} with a carrier missing`);
process.exit(missing ? 1 : 0);
