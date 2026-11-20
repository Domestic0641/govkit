// Applies the reduced text to a kit2 folder: the adoption step of change slim-rules-and-static-text.
// Usage: node apply.mjs <openspec-kit2 dir> [--write]
// Without --write it reports what it would do and changes nothing. With --write, in this order, it:
//   1. writes <kit>/reference/rules-before-m1.md: every preamble topic and every rule of framework.md as it stands, whole
//      (id, title and every field), with a short header. It refuses when the file already exists.
//   2. replaces the Statement (and the Summary, where reduced/ gives one) of each item reduced/ holds;
//   3. adds to each changed item's Kit source one line naming its section of the reference file;
//   4. appends each section of moves.md to the Definition of the command it names;
//   5. writes framework.md. Every edit replaces one field's text in place; no other byte of the file changes.
// It refuses, changing nothing, when reduced/ names an id framework.md lacks, when moves.md names an unknown command, when a
// field cannot be found exactly once, or when the edited file does not parse to exactly the intended fields.
import {readFileSync, writeFileSync, existsSync, mkdirSync} from 'node:fs';
import {join, resolve, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const here = join(dirname(fileURLToPath(import.meta.url)), '..'), kit = process.argv[2] && resolve(process.argv[2]), write = process.argv.includes('--write');
if (!kit) { console.error('usage: node apply.mjs <openspec-kit2 dir> [--write]'); process.exit(2); }
const {parse} = await import(pathToFileURL(join(kit, 'bin/lib/framework.mjs')).href);
const {sections, reducedOf} = await import(pathToFileURL(join(here, 'tools/sections.mjs')).href);
const fpath = join(kit, 'framework.md'), text = readFileSync(fpath, 'utf8'), doc = parse(text), stop = m => { console.error('refused: ' + m); process.exit(1); };
const REF = 'reference/rules-before-m1.md', refPath = join(kit, REF);
if (existsSync(refPath)) stop(`${REF} already exists; the originals are written once`);
const all = [...doc.topics, ...doc.rules], byId = new Map(all.map(x => [x.id, x]));
const reduced = sections(join(here, 'reduced')), moves = sections(here, f => f === 'moves.md');
for (const id of reduced.keys()) if (!byId.has(id)) stop(`reduced/ names ${id}, which framework.md lacks`);
for (const id of moves.keys()) if (!doc.commands.some(c => c.id === id)) stop(`moves.md names command ${id}, which framework.md lacks`);

// 1. the originals, before anything is changed
const field = (k, v) => `**${k}:**\n${String(v).trim()}\n`;
const original = x => `## ${x.id} · ${x.title}\n\n` + Object.entries(x.fields).filter(([, v]) => String(v ?? '').trim()).map(([k, v]) => field(k, v)).join('\n');
const reference = `# The rules and preamble topics before M1\n\nThis file holds every rule and preamble topic of \`framework.md\` as it stood before change \`slim-rules-and-static-text\` (roadmap item M1) reduced them. It is a reference copy for maintainers: no command reads it, no card shows it and the install does not copy it. To restore a text, copy its Statement from here into \`framework.md\` through a governed change.\n\n` + all.map(original).join('\n');

// The text of one field of one item, replaced in place. An item is the block from its "## id · " heading to the next heading;
// a field runs from its "**Name:**" line to the next "**Name:**" line of the item, or to the item's end.
let out = text;
// An id may be used in two parts of the file (record-header is a topic and a command), so each edit names its part: the
// preamble (before "# Actions"), "# Rules" or "# Commands".
const part = name => { const a = name === 'preamble' ? 0 : out.indexOf(`\n# ${name}\n`), b = name === 'preamble' ? out.indexOf('\n# Actions\n') : out.indexOf('\n# ', a + 1);
  if (a < 0 || (name === 'preamble' && b < 0)) stop(`framework.md has no part "${name}"`); return [a, b < 0 ? out.length : b]; };
const setField = (where, id, name, value) => { const [from, to] = part(where), h = out.indexOf(`\n## ${id} · `, from);
  if (h < 0 || h >= to || (out.indexOf(`\n## ${id} · `, h + 1) >= 0 && out.indexOf(`\n## ${id} · `, h + 1) < to)) stop(`${id}: its heading is not in part "${where}" exactly once`);
  const nextHead = out.slice(h + 1).search(/\n#{1,2} /), end = nextHead < 0 ? out.length : h + 1 + nextHead, block = out.slice(h, end);
  const tag = `\n**${name}:**\n`, a = block.indexOf(tag);
  if (a < 0 || block.indexOf(tag, a + 1) >= 0) stop(`${id}: field ${name} is not there exactly once`);
  const rest = block.slice(a + tag.length), n = rest.search(/\n\*\*[A-Z][A-Za-z ]+:\*\*\n/), fieldEnd = n < 0 ? rest.length : n;
  const tail = rest.slice(fieldEnd), trailing = n < 0 ? (rest.match(/\n*$/)?.[0] ?? '') : '\n';
  out = out.slice(0, h) + block.slice(0, a + tag.length) + String(value).trim() + trailing + tail + out.slice(end); };

// 2 and 3. the reduced text and the pointer
let changed = 0; const want = [];
for (const [id, body] of reduced) { const x = byId.get(id), red = reducedOf(body), w = doc.topics.includes(x) ? 'preamble' : 'Rules', setF = (...a) => setField(w, ...a);
  const same = String(x.fields.Statement).trim() === red.statement && (red.summary == null || String(x.fields.Summary).trim() === red.summary);
  if (same) continue;                                 // an item the change leaves as it was gets no edit and no pointer
  changed++;
  setF(id, 'Statement', red.statement); want.push([w, id, 'Statement', red.statement]);
  if (red.summary != null) { setF(id, 'Summary', red.summary); want.push([w, id, 'Summary', red.summary]); }
  const ks = `${String(x.fields['Kit source'] ?? '').trim()}\nReduced by change \`slim-rules-and-static-text\` (roadmap item M1). The text before it: \`${REF}\`, section \`${id}\`.`.trim();
  setF(id, 'Kit source', ks); want.push([w, id, 'Kit source', ks]); }
// 4. the moves
for (const [id, body] of moves) { const c = doc.commands.find(c => c.id === id), d = `${String(c.fields.Definition).trim()}\n\n${body.trim()}`; setField('Commands', id, 'Definition', d); want.push(['Commands', id, 'Definition', d]); }
// the edited file parses to exactly the intended fields, and nothing else moved
const after = parse(out), norm = v => String(v ?? '').trim(), lists = d => ({preamble: d.topics, Rules: d.rules, Commands: d.commands});
for (const [w, id, name, v] of want) if (norm(lists(after)[w].find(x => x.id === id)?.fields[name]) !== norm(v)) stop(`${id}: field ${name} did not parse back as written`);
const strip = d => JSON.stringify(Object.entries(lists(d)).map(([w, list]) => list.map(x => ({id: x.id, fields: Object.fromEntries(Object.entries(x.fields).filter(([k]) => !want.some(e => e[0] === w && e[1] === x.id && e[2] === k)).map(([k, v]) => [k, norm(v)]))}))));
if (strip(after) !== strip(doc)) stop('a field outside the intended edits changed');
if (JSON.stringify(after.actions) !== JSON.stringify(doc.actions) || JSON.stringify(after.information) !== JSON.stringify(doc.information) || JSON.stringify(after.facts) !== JSON.stringify(doc.facts)) stop('the actions, information or facts changed');
console.log(`${reduced.size} items in reduced/, ${changed} changed; ${moves.size} Definitions extended; reference copy of ${all.length} items (${Buffer.byteLength(reference)} bytes)`);
if (!write) { console.log('nothing written (run with --write)'); process.exit(0); }
mkdirSync(dirname(refPath), {recursive: true}); writeFileSync(refPath, reference); writeFileSync(fpath, out);
console.log(`wrote ${REF} and framework.md`);
