// Evidence apparatus for change lighter-design-tooling (design D10, protocol section 11). Read-only: reads the Pi session
// file(s) named as arguments and writes nothing. It prints rule ids and message numbers only, no message text.
// Usage: node held-rules.mjs <session.jsonl>...     |     node held-rules.mjs --selftest
// The rule (design D10): a rule printed in full counts as held only if the message that printed it is at or after the entry the
// session's latest compaction kept (`firstKeptEntryId`), or the session has no compaction yet. A print is a heading
// "## Rule `<id>` · " followed by text, in a user message or in a tool result (for example `./osgk rule <id>`).
// For each user message it lists the rule ids printed in full in it, then, for each rule printed in full earlier, held or not held.
import {readFileSync} from 'node:fs';

const textOf = c => Array.isArray(c) ? c.map(b => b.type === 'text' ? b.text : '').join('') : String(c ?? '');
// The rule ids printed in full in a text: a heading line with the "· " form, and a non-empty line after it before the next heading.
export function printedIn(text) {
  const out = [], lines = String(text).split('\n');
  for (let i = 0; i < lines.length; i++) { const m = lines[i].match(/^## Rule `([^`]+)` · /); if (!m) continue;
    let j = i + 1; while (j < lines.length && lines[j].trim() === '') j++;
    if (j < lines.length && !/^#{1,2} /.test(lines[j])) out.push(m[1]); }
  return out;
}
// entries: parsed session lines, in file order. Returns [{user: n, entry: id, printed: [ids], status: {id: 'held'|'not held'}}] for each user message,
// and the compactions found: [{at: index, firstKeptEntryId, keptIndex}].
export function analyse(entries) {
  const index = new Map(entries.map((e, i) => [e.id, i])), prints = new Map(), users = [], compactions = [];
  let keptIndex = -1, hasCompaction = false, n = 0;
  entries.forEach((e, i) => {
    // A kept entry the file does not hold: nothing before the compaction counts as held.
    if (e.type === 'compaction') { hasCompaction = true; keptIndex = index.get(e.firstKeptEntryId) ?? Infinity; compactions.push({at: i, entry: e.id, firstKeptEntryId: e.firstKeptEntryId, keptIndex, tokensBefore: e.tokensBefore}); return; }
    if (e.type !== 'message') return;
    const m = e.message, role = m.role;
    if (role !== 'user' && role !== 'toolResult') return;
    const ids = printedIn(textOf(m.content));
    if (role === 'user') { n++;
      const status = {}; for (const [id, at] of prints) status[id] = (!hasCompaction || at >= keptIndex) ? 'held' : 'not held';
      users.push({user: n, entry: e.id, printed: ids, status}); }
    for (const id of ids) prints.set(id, i); });
  return {users, compactions};
}
export function report(entries) {
  const {users, compactions} = analyse(entries), out = [];
  for (const c of compactions) out.push(`compaction at entry ${c.entry}: firstKeptEntryId ${c.firstKeptEntryId} (file position ${c.keptIndex}), tokensBefore ${c.tokensBefore}`);
  for (const u of users) out.push(`user message ${u.user} (${u.entry}): printed in full ${u.printed.length ? u.printed.join(', ') : '-'}; earlier prints: ` +
    (Object.keys(u.status).length ? Object.entries(u.status).map(([id, s]) => `${id}=${s}`).join(', ') : '-'));
  return out.join('\n');
}
const parse = text => text.split('\n').filter(Boolean).map(l => JSON.parse(l));

// ---- the known answers, beside their inputs
function selftest() {
  const msg = (id, role, text) => ({type: 'message', id, message: {role, content: [{type: 'text', text}]}});
  const rule = (id, body = 'The statement.') => `## Rule \`${id}\` · Title\n\n${body}\n`;
  const problems = [], expect = (name, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) problems.push(`${name}: got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)}`); };
  // printedIn: a heading with text counts; a heading with no text after it, and the one-line form, do not.
  expect('printedIn full', printedIn(rule('a.b') + '\n' + rule('c')), ['a.b', 'c']);
  expect('printedIn empty', printedIn('## Rule `x` · T\n\n## Rule `y` · T\n\ntext'), ['y']);
  expect('printedIn one-line', printedIn('- `x`: a summary line'), []);
  // 1. a rule printed before the kept entry is NOT held; one printed after is held.
  const s1 = [msg('e1', 'user', rule('r.old')), msg('e2', 'assistant', 'ok'), msg('e3', 'user', rule('r.kept')), msg('e4', 'assistant', 'ok'),
    {type: 'compaction', id: 'c1', firstKeptEntryId: 'e3', tokensBefore: 100}, msg('e5', 'user', 'next')];
  const a1 = analyse(s1).users;
  expect('before the kept entry', a1[2].status['r.old'], 'not held');
  expect('at the kept entry', a1[2].status['r.kept'], 'held');
  // 2. a print made after the compaction is held.
  const s2 = [...s1, msg('e6', 'toolResult', rule('r.late')), msg('e7', 'user', 'again')];
  s2[s2.length - 2] = {type: 'message', id: 'e6', message: {role: 'toolResult', content: [{type: 'text', text: rule('r.late')}]}};
  const a2 = analyse(s2).users;
  expect('after the compaction', a2[3].status['r.late'], 'held');
  expect('old stays not held', a2[3].status['r.old'], 'not held');
  // 3. no compaction: everything printed is held.
  const s3 = [msg('f1', 'user', rule('r.one')), msg('f2', 'user', 'next')];
  expect('no compaction', analyse(s3).users[1].status['r.one'], 'held');
  // 4. a compaction that kept a first entry that is missing from the file never reports held for an earlier print.
  const s4 = [msg('g1', 'user', rule('r.x')), {type: 'compaction', id: 'c', firstKeptEntryId: 'zz', tokensBefore: 1}, msg('g2', 'user', 'n')];
  expect('unknown kept entry', analyse(s4).users[1].status['r.x'], 'not held');
  return problems;
}
if (process.argv[1] && import.meta.url === new URL(process.argv[1], 'file://').href) {
  const args = process.argv.slice(2);
  if (args[0] === '--selftest') { const p = selftest(); if (p.length) { console.log(p.map(x => 'FAIL ' + x).join('\n')); process.exit(1); } console.log('ok   held-rules selftest: known answers hold'); }
  else if (!args.length) { console.error('usage: node held-rules.mjs <session.jsonl>... | --selftest'); process.exit(2); }
  else for (const f of args) { console.log(`== ${f}`); console.log(report(parse(readFileSync(f, 'utf8')))); }
}
