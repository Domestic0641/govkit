// FB2 layout proof (owner feedback of 2026-11-10, paragraphs with lead
// phrases): drafts/complete.md changes in layout only. Run from the
// repository root:
//   node .../layout-check.mjs <before> <after>
// After removing exactly the lead phrases and list markers FB2 added (and
// unbolding the leads the text already had), the file equals the before file
// once runs of whitespace are made single spaces. Every step part and every
// catalogue field but the three rules' Statements parses identically.
import { execFileSync } from 'node:child_process';
import { parse } from '../../../../../openspec-kit2/bin/lib/framework.mjs';
const P = 'roadmaps/action-framework-conversion/workspace/drafts/complete.md';
const show = (ref) => execFileSync('git', ['show', `${ref}:${P}`], { encoding: 'utf8', maxBuffer: 1 << 28 });
const [before, after] = process.argv.slice(2);
const flat = (s) => s.replace(/\s+/g, ' ');
const NEW = ['What to read', 'The review as it stands', 'Presenting the items', 'One result per item',
  'Earlier acceptance', "The owner's answer", 'Last item of a sequence', 'Derived statuses',
  'Evidence, not the answer', 'Routed owner questions', 'The acceptance entry',
  'Retirement and notes', 'Rewrites to record', 'Incoming links', 'After a recorded stop',
  'The link rewrites', 'Formatting and validation', 'A moved default branch',
  'The pre-integration check', 'Already archived'];
const EXISTING = ['The review and the tasks', 'The specs', 'The links', 'The practice archive', 'Drift'];
const RULE_LEADS = ['Mechanical only', 'The classifier', 'Restore in the same run', 'Not a formatting failure', 'Only what remains'];
const ITEMS = ['trim only the surplus', 'when the practice archive reports a merge conflict',
  'never archive again or unarchive', "apply only what remains of the citing step's work",
  'never implement the correction of a failed check', 'never edit acceptance or review records'];
let failures = 0;
const fail = (m) => { failures++; console.log(`  FAIL ${m}`); };
let a = flat(show(after));
const b = flat(show(before));
const take = (from, to, name) => {
  const n = a.split(from).length - 1;
  if (n !== 1) fail(`${name}: ${JSON.stringify(from)} occurs ${n} times`);
  a = a.split(from).join(to);
};
for (const l of NEW) take(` - **${l}:** `, ' ', 'new step lead');
for (const l of EXISTING) take(` - **${l}:** `, ` ${l}: `, 'existing step lead');
for (const l of RULE_LEADS) take(`**${l}.** `, '', 'rule lead');
for (const i of ITEMS) take(` - ${i}`, ` ${i}`, 'rule list item');
if (a !== b) {
  let k = 0; while (k < a.length && a[k] === b[k]) k++;
  fail(`text differs after the listed layout at offset ${k}: before …${b.slice(k - 60, k + 60)}… after …${a.slice(k - 60, k + 60)}…`);
} else console.log('text without the listed leads and markers: identical');
const pb = parse(show(before)), pa = parse(show(after));
const parts = (d) => JSON.stringify(d.actions.map((x) => ({ id: x.id, fields: x.fields, records: x.records, routes: x.routes, steps: x.steps.map(({ text, ...rest }) => rest) })));
if (parts(pb) !== parts(pa)) fail('action fields, records, routes or step parts differ'); else console.log('action fields, records, routes and step parts: identical');
const cat = (d) => JSON.stringify(Object.fromEntries(['rules', 'facts', 'information', 'commands', 'profiles'].map((k) => [k, (d[k] ?? []).map((x) => ({ id: x.id, fields: Object.fromEntries(Object.entries(x.fields).filter(([f]) => !(k === 'rules' && f === 'Statement'))), entries: x.entries }))])));
if (cat(pb) !== cat(pa)) fail('catalogue fields other than rule Statements differ'); else console.log('catalogue fields other than rule Statements: identical');
const words = [...NEW, ...RULE_LEADS].join(' ').split(/\s+/).length;
console.log(`leads added: ${NEW.length} in steps, ${RULE_LEADS.length} in rules (${words} words); existing leads made bold: ${EXISTING.length}; rule list items: ${ITEMS.length}`);
console.log(`FB2 layout check: ${failures ? 'FAIL' : 'pass'}`);
process.exit(failures ? 1 : 0);
