// Reads the placement tables of trace/table/. Reads only.
// A table file holds one section `## <id>` for each element. In a section, a table is known by its heading row:
//   | Sentences | Placement | What holds it now, and why | Trace |     the rows
//   | Field | Change | Why | Source |                                  "Structural changes" (actions)
//   | New text | Why | Source |                                        "New text"
// Any other text of a section is its head. A section whose heading is not an element id (it holds a space) is free text.
import {readFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';

export const FILES = ['actions.md', 'rules.md', 'always-on.md', 'facts.md'];
const cells = l => l.replace(/^\|/, '').replace(/\|\s*$/, '').split(/(?<!\\)\|/).map(x => x.trim().replace(/\\\|/g, '|'));

// {sections: Map(id -> {id, file, head, rows, structure, added, line}), problems: [text]}
export const readTables = kit => { const sections = new Map(), problems = [];
  for (const file of FILES) { const f = join(kit, 'trace/table', file); if (!existsSync(f)) { problems.push(`trace/table/${file} is missing`); continue; }
    let sec = null, kind = null, n = 0;
    for (const l of readFileSync(f, 'utf8').split('\n')) { n++;
      const h = l.match(/^## (.+?)\s*$/);
      if (h) { kind = null; if (/\s/.test(h[1])) { sec = null; continue; }
        if (sections.has(h[1])) { problems.push(`${file}: section ${h[1]} appears twice (also in ${sections.get(h[1]).file})`); sec = null; continue; }
        sec = {id: h[1], file, head: '', rows: [], structure: [], added: [], line: n}; sections.set(sec.id, sec); continue; }
      if (!sec) continue;
      if (!l.startsWith('|')) { kind = null; sec.head += l + '\n'; continue; }
      if (/^\|\s*:?-{3}/.test(l)) continue;
      const c = cells(l);
      if (c[0] === 'Sentences' && c[1] === 'Placement') { kind = 'rows'; continue; }
      if (c[0] === 'Field' && c[1] === 'Change') { kind = 'structure'; continue; }
      if (c[0] === 'New text') { kind = 'added'; continue; }
      const where = `${file} ${sec.id}`;
      if (kind === 'rows') { if (c.length !== 4) { problems.push(`${where}: a row has ${c.length} cells, not 4: ${l.slice(0, 60)}`); continue; }
        const prev = sec.rows[sec.rows.length - 1]; let trace = c[3];
        if (/^The same\b/.test(trace)) trace = trace.replace(/^The same/, prev ? prev.trace : '');   // "The same; planning R1" adds to the row above
        sec.rows.push({units: c[0], place: c[1], why: c[2], trace, line: n}); }
      else if (kind === 'structure') { if (c.length !== 4) { problems.push(`${where}: a line of "Structural changes" has ${c.length} cells, not 4`); continue; }
        const prev = sec.structure[sec.structure.length - 1];
        sec.structure.push({field: c[0], change: c[1], why: c[2], source: /^The same$/.test(c[3]) && prev ? prev.source : c[3], line: n}); }
      else if (kind === 'added') { if (c.length !== 3) { problems.push(`${where}: a line of "New text" has ${c.length} cells, not 3`); continue; }
        const prev = sec.added[sec.added.length - 1];
        sec.added.push({text: c[0], why: /^The same$/.test(c[1]) && prev ? prev.why : c[1], source: /^The same$/.test(c[2]) && prev ? prev.source : c[2], line: n}); }
      else problems.push(`${where}: a table row stands under no known heading row: ${l.slice(0, 60)}`); } }
  return {sections, problems}; };

// The elements of each group, from the groups file of the change that wrote the tables: Map(id -> group number).
// Only the gates of that delivery use it (`check --through G<n> --groups <file>`).
export const readGroups = file => { const out = new Map(); let g = null;
  for (const l of readFileSync(file, 'utf8').split('\n')) { const h = l.match(/^### G(\d+)\./); if (h) { g = Number(h[1]); continue; }
    const m = g && l.match(/^\| `([^`]+)` \|/); if (m && !out.has(m[1])) out.set(m[1], g); }
  return out; };
