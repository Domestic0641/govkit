// The ledger primitives: parse and write back, new entries, validation, append-only, listing.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseLedger, serializeLedger, newEntry, validateEntry, appendEntry, appendOnly, listEntries, entryDef, HEADER_KEYS, REQUIRED} from '../../minimal-kit/bin/lib/records.mjs';
import {capabilityLedger, planFile, recordOf, followUpFile} from '../../minimal-kit/bin/lib/paths.mjs';

const kit = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'minimal-kit');
const HEADER = {action: 'purpose', route: 'next', date: '2026-12-03', session: 's1', authority: 'none needed', base: 'abc1234', summary: 'one line'};

// A draft with every required value and every section filled.
function filled(record, kind, extra = {}) {
  const def = entryDef(kit, record, kind);
  let t = newEntry(kit, record, kind, {...HEADER, ...extra});
  for (const h of def.sections) t = def.guidance[h] === '' ? t.trimEnd() + `\nFilled for ${h.slice(3)}.\n` : t.replace(def.guidance[h], `Filled for ${h.slice(3)}.`);   // an empty guidance is the last section's
  return t;
}
const parsed = text => parseLedger(text).entries[0];

test('a ledger round-trips byte for byte', () => {
  const text = '# Title\n\nsome words\n\n---\n\nentry: 1\nkind: approval\n\n## A\nx\n\n---\n\nentry: 2\nkind: approval\n\n## A\ny\n\n---\n\nentry: 3\nkind: approval\n\n## A\nz\n';
  const l = parseLedger(text);
  assert.equal(l.title, '# Title\n\nsome words');
  assert.equal(l.entries.length, 3);
  assert.equal(serializeLedger(l), text);
  const bare = text.split('\n\n---\n\n').slice(1).join('\n\n---\n\n');
  assert.equal(serializeLedger(parseLedger(bare)), bare);
  assert.deepEqual(parseLedger(''), {title: '', entries: []});
  assert.deepEqual(parseLedger(undefined), {title: '', entries: []});
});

test('appendEntry numbers 1 then 2 and leaves earlier bytes alone', () => {
  const one = appendEntry('', newEntry(kit, 'research', 'question', HEADER));
  assert.equal(parsed(one).number, 1);
  const two = appendEntry(one, newEntry(kit, 'research', 'question', HEADER));
  assert.ok(two.startsWith(one));
  assert.deepEqual(parseLedger(two).entries.map(e => e.number), [1, 2]);
  assert.equal(serializeLedger(parseLedger(two)), two);
  const titled = appendEntry('# Title\n', newEntry(kit, 'research', 'question', HEADER));
  assert.equal(parseLedger(titled).entries[0].number, 1);
});

test('a new entry reports what is unfilled; a filled one reports nothing', () => {
  const draft = parsed(newEntry(kit, 'research', 'question', {action: 'purpose'}));
  const msgs = validateEntry(kit, draft);
  for (const k of ['route', 'date', 'session', 'authority', 'base', 'summary']) assert.ok(msgs.some(m => m.includes(`"${k}"`)), k);
  assert.ok(!msgs.some(m => m.includes('"entry"')), 'a draft number is allowed');
  for (const h of entryDef(kit, 'research', 'question').sections) assert.ok(msgs.some(m => m.includes(h)), h);
  assert.deepEqual(validateEntry(kit, parsed(filled('research', 'question', {status: 'open'}))), []);
  assert.deepEqual(validateEntry(kit, parsed(filled('plan-ledger', 'approval', {approved: 'meaning', plan: 'p', capability: 'c'}))), []);
  assert.deepEqual(REQUIRED.filter(k => !HEADER_KEYS.includes(k)), []);
});

test('an unknown kind, a wrong heading order, a bad enum value and a placeholder are each reported', () => {
  const ok = filled('research', 'question', {status: 'open'});
  assert.ok(validateEntry(kit, parsed(ok.replace('kind: question', 'kind: nonsense'))).some(m => /nonsense/.test(m)));
  const swapped = ok.replace('## Question', '## TMP').replace('## Where to look', '## Question').replace('## TMP', '## Where to look');
  assert.ok(validateEntry(kit, parsed(swapped)).some(m => /sections/.test(m)));
  const f = filled('follow-ups', 'follow-up', {for: 'capability', 'seen-in': 'direct work', status: 'offered', note: 'n'});
  assert.deepEqual(validateEntry(kit, parsed(f)), []);
  assert.ok(validateEntry(kit, parsed(f.replace('status: offered', 'status: maybe'))).some(m => /"status"/.test(m) && /offered/.test(m)));
  assert.ok(validateEntry(kit, parsed(ok.replace('route: next', 'route: <the route>'))).some(m => /placeholder/.test(m)));
  assert.ok(validateEntry(kit, parsed(ok.replace('session: s1', 'extra: 1\nsession: s1'))).some(m => /"extra"/.test(m)));
});

const ledger = (status = 'open', task = '- [open] first') => {
  const e = n => `entry: ${n}\nkind: report\nrecord: research\ndate: 2026-12-0${n}\nsummary: sum ${n}\nstatus: ${status}\n\n## Answer\nline\n${task}\n`;
  return `# T\n\n---\n\n${e(1)}\n---\n\n${e(2)}`;
};

test('appendOnly accepts growth, status and bracket changes; reports edits and removals', () => {
  const old = ledger();
  assert.deepEqual(appendOnly(old, appendEntry(old, newEntry(kit, 'research', 'question', HEADER))), []);
  assert.deepEqual(appendOnly(old, old.replace('status: open', 'status: answered')), []);
  assert.deepEqual(appendOnly(old, old.replace('- [open] first', '- [done] first · settled: yes')), []);
  assert.equal(appendOnly(old, old.replace('line', 'edited')).length, 1);
  assert.ok(appendOnly(old, old.replace('summary: sum 1', 'summary: other')).some(m => /header/.test(m)));
  const without = old.split('\n\n---\n\n').slice(0, 2).join('\n\n---\n\n');
  assert.ok(appendOnly(old, without).some(m => /entry 2/.test(m)));
});

test('listEntries gives the summaries', () => {
  const l = listEntries(ledger());
  assert.deepEqual(l.map(e => [e.number, e.kind, e.date, e.summary, e.status]), [[1, 'report', '2026-12-01', 'sum 1', 'open'], [2, 'report', '2026-12-02', 'sum 2', 'open']]);
  assert.equal('status' in listEntries('entry: 1\nkind: x\n')[0], false);
});

test('paths name branches and folders, and refuse bad names', () => {
  assert.equal(capabilityLedger('a-1'), 'capabilities/a-1/ledger.md');
  assert.equal(planFile('p'), 'plans/p/plan.md');
  assert.deepEqual(recordOf('capabilities/a/research.md'), {record: 'research', capability: 'a'});
  assert.deepEqual(recordOf('plans/p/ledger.md'), {record: 'plan-ledger', plan: 'p'});
  assert.deepEqual(recordOf(followUpFile('f1')), {record: 'follow-ups'});
  assert.equal(recordOf('capabilities/a/capability.md'), null);
  assert.throws(() => capabilityLedger('Bad Name'));
  assert.throws(() => planFile('../x'));
});

test('appendOnly reports a changed title block and a change of trailing spaces', () => {
  const old = ledger();
  assert.ok(appendOnly(old, old.replace('# T', '# Other')).some(m => /title/.test(m)));
  assert.deepEqual(appendOnly('', old), []);
  const sp = old.replace('line\n- [open] first\n\n---', 'line\n- [open] first\nfoo  \n\n---');
  assert.equal(appendOnly(sp, sp.replace('foo  ', 'foo')).length, 1);
});

test('validateEntry reports empty template keys and placeholders inside values, but not an empty note', () => {
  const ev = filled('plan-ledger', 'evidence', {plan: 'p', capability: 'c'}).replace(/^outcome:.*$/m, 'outcome:');
  assert.ok(validateEntry(kit, parsed(ev)).some(m => /"outcome"/.test(m)));
  const pr = filled('plan-ledger', 'plan-review', {plan: 'p', capability: 'c'}).replace(/^meaning-unchanged:.*$/m, 'meaning-unchanged: <yes | no> (written by the command)');
  assert.ok(validateEntry(kit, parsed(pr)).some(m => /meaning-unchanged/.test(m)));
  const f = filled('follow-ups', 'follow-up', {for: 'capability', 'seen-in': 'direct work', status: 'offered'}).replace(/^note:.*$/m, 'note:');
  assert.deepEqual(validateEntry(kit, parsed(f)), []);
});

test('appendEntry accepts exactly one entry with no title', () => {
  const e = newEntry(kit, 'research', 'question', HEADER);
  assert.throws(() => appendEntry('', '# Title\n\n---\n\n' + e));
  assert.throws(() => appendEntry('', e + '\n---\n\n' + e));
  assert.throws(() => appendEntry('', 'entry: 1\nnot a header\n'));
});
