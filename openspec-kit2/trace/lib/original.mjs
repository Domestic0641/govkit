// Prints an element whole, as the reference copy holds it: `## <id>` section of reference/framework-before-m3.md,
// or with --m1 the rule or topic as reference/rules-before-m1.md holds it. Reads only.
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {KIT, REFERENCE} from './split.mjs';

// The `## <id>` sections of a file: [{id, part, text}], part being the level-1 heading above (empty for the preamble).
export const sections = text => { const out = []; let cur = null, part = '';
  for (const l of text.split('\n')) { const h1 = l.match(/^# (.+)$/), h2 = l.match(/^## ([^\s·]+)/);
    if (h1) { part = h1[1].trim(); cur = null; continue; }
    if (h2) { cur = {id: h2[1], part, lines: [l]}; out.push(cur); continue; }
    if (cur) cur.lines.push(l); }
  return out.map(s => ({id: s.id, part: s.part, text: s.lines.join('\n').replace(/\n+$/, '\n')})); };
const PART = {action: 'Actions', rule: 'Rules', fact: 'Facts', topic: 'Action framework'};
export const printOriginal = (ids, m1, kit = KIT, out = s => process.stdout.write(s)) => { const file = m1 ? 'reference/rules-before-m1.md' : REFERENCE, all = sections(readFileSync(join(kit, file), 'utf8')); let rc = 0;
  for (const raw of ids) { const m = raw.match(/^(action|rule|topic|fact):(.+)$/), id = m ? m[2] : raw;
    const hit = all.filter(s => s.id === id && (!m || m1 || s.part === PART[m[1]]));
    if (!hit.length) { console.error(`${raw}: no section in ${file}`); rc = 1; continue; }
    for (const s of hit) out(`${hit.length > 1 || ids.length > 1 ? `<!-- ${file}, part "${s.part || 'preamble'}" -->\n` : ''}${s.text}\n`); }
  return rc; };
