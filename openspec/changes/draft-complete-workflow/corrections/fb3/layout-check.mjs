// FB3 layout proof (owner feedback of 2026-11-10: the paragraphs looked like
// the step's parts). Run from the repository root:
//   node .../layout-check.mjs <before> <after>
// In W/drafts/complete.md, after removing the backslash line breaks FB3 added
// and restoring the 24 list markers it removed, the file is identical to the
// before file byte for byte. Every action field, record, route and step part
// and every catalogue item parses identically, and each step's text differs
// only by those breaks and markers.
import { execFileSync } from 'node:child_process';
import { parse } from '../../../../../openspec-kit2/bin/lib/framework.mjs';
const P = 'roadmaps/action-framework-conversion/workspace/drafts/complete.md';
const show = (ref) => execFileSync('git', ['show', `${ref}:${P}`], { encoding: 'utf8', maxBuffer: 1 << 28 });
const [before, after] = process.argv.slice(2);
let failures = 0;
const fail = (m) => { failures++; console.log(`  FAIL ${m}`); };
const b = show(before), a = show(after);
const breaks = (a.match(/\\\n/g) ?? []).length;
const leads = (a.match(/^ {3}\*\*[^*]+:\*\* /gm) ?? []).length;
if (leads !== 24) fail(`expected 24 step paragraphs that open with a bold lead, found ${leads}`);
if ((b.match(/^ {3}- \*\*/gm) ?? []).length !== 24) fail('the before file does not have the 24 marked paragraphs');
const restored = a.replace(/\\\n/g, '\n').replace(/^ {3}(\*\*[^*]+:\*\* )/gm, '   - $1');
if (restored !== b) {
  let k = 0; while (k < b.length && restored[k] === b[k]) k++;
  fail(`file differs beyond the breaks and markers at offset ${k}: …${JSON.stringify(b.slice(k - 40, k + 40))}…`);
} else console.log(`file without the ${breaks} line breaks and with the ${leads} markers restored: identical`);
const pb = parse(b), pa = parse(a);
const parts = (d) => JSON.stringify(d.actions.map((x) => ({ id: x.id, fields: x.fields, records: x.records, routes: x.routes, steps: x.steps.map(({ text, ...rest }) => rest) })));
if (parts(pb) !== parts(pa)) fail('action fields, records, routes or step parts differ'); else console.log('action fields, records, routes and step parts: identical');
const cat = (d) => JSON.stringify(['rules', 'facts', 'information', 'commands', 'profiles'].map((k) => d[k] ?? []));
if (cat(pb) !== cat(pa)) fail('catalogue items differ'); else console.log('catalogue items: identical');
pb.actions.forEach((x, i) => x.steps.forEach((s, j) => {
  const t = pa.actions[i].steps[j].text.replace(/\\$/gm, '').replace(/^(\*\*[^*]+:\*\* )/gm, '- $1');
  if (t !== s.text) fail(`step ${s.label}: text differs beyond the breaks and markers`);
}));
console.log(`FB3 layout check: ${failures ? 'FAIL' : 'pass'}`);
process.exit(failures ? 1 : 0);
