// Checks every "boundary" row that is cut or shortened with a reason that names another rule.
// The other rule must reach every session the row's own rule reaches: it is a preamble topic, an always-on rule,
// or a rule cited by every action that cites the row's rule. Otherwise the boundary would vanish from some cards.
// A row whose reason holds "kept here" is passed: the boundary is still stated in the reduced text of its own rule.
// usage: node check-codelivery.mjs <openspec-kit2 dir at the base> [--list]
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {sections} from './sections.mjs';
const [kit, flag] = process.argv.slice(2);
if (!kit) { console.error('usage: node check-codelivery.mjs <openspec-kit2 dir> [--list]'); process.exit(2); }
const here = dirname(fileURLToPath(import.meta.url));
const {load, rulesOf} = await import(pathToFileURL(join(kit, 'bin/lib/framework.mjs')).href);
const d = load(kit);
const rules = new Map(d.rules.map(r => [r.id, r]));
const citing = id => d.actions.filter(a => rulesOf(a).includes(id)).map(a => a.id);
let rows = 0, problems = 0;
for (const [id, body] of sections(join(here, '../table'))) {
  if (!rules.has(id)) continue;                       // a topic is in the static text of every session
  const mine = rules.get(id).fields.Applies.trim() === 'always' ? null : citing(id);
  for (const l of body.split('\n')) { const c = l.split('|').map(x => x.trim());
    if (c.length < 6 || c[2] !== 'boundary' || !['cut', 'shorten'].includes(c[3])) continue;
    const reason = c.slice(4, -1).join('|');
    const others = [...new Set([...reason.matchAll(/`([a-z]+\.[a-z-]+)`/g)].map(m => m[1]))].filter(o => o !== id && rules.has(o));
    if (!others.length || /kept here/.test(reason)) continue;
    rows++;
    for (const o of others) { const always = rules.get(o).fields.Applies.trim() === 'always';
      const theirs = new Set(citing(o));
      const missing = always ? [] : mine === null ? ['every session (the row\'s rule is always-on)'] : mine.filter(a => !theirs.has(a));
      if (flag === '--list') console.log(`${id} ${c[1]} ${c[3]} -> ${o}: ${missing.length ? 'MISSING on ' + missing.join(', ') : 'delivered together'}`);
      if (missing.length) { problems++; if (flag !== '--list') console.log(`${id} ${c[1]} (${c[3]}): \`${o}\` is not on ${missing.join(', ')}`); } } }
}
console.log(`${rows} boundary rows rest on another rule; ${problems} problems`);
process.exit(problems ? 1 : 0);
