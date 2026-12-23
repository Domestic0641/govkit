// Pure in-memory checks for what the serial loop needs of hand-over and ledger parsing (no repository, no process).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {normalResult} from '../../govkit/bin/lib/hand.mjs';
import {parseLedger, serializeLedger} from '../../govkit/bin/lib/records.mjs';
import {handToReopen} from '../../govkit/bin/lib/hand-core.mjs';

const RESULT = 'entry: 1\nkind: evidence\nrecord: plan-ledger\n\n## Done\n\nall of it\n';

test('a result a worker quoted with "> " is read as the result inside the quote, and a plain one is left as it is', () => {
  assert.equal(normalResult(RESULT), RESULT, 'a plain result');
  const quoted = RESULT.replace(/\n$/, '').split('\n').map(l => (l === '' ? '>' : `> ${l}`)).join('\n') + '\n';
  assert.equal(normalResult(quoted), RESULT, 'a quoted result');
  const fence = n => '`'.repeat(n);
  assert.equal(normalResult(`${fence(4)}markdown\n${RESULT}${fence(4)}\n`), RESULT, 'a fenced result');
  const both = `${fence(4)}markdown\n${RESULT}${fence(4)}`.split('\n').map(l => (l === '' ? '>' : `> ${l}`)).join('\n') + '\n';
  assert.equal(normalResult(both), RESULT, 'a quoted fenced result');
  assert.equal(normalResult(null), null);
});

test('a ledger reads with extra blank lines about its separators, and is written back the usual way', () => {
  const text = 'entry: 1\nkind: approval\n\n## A\nx\n\n---\n\nentry: 2\nkind: approval\n\n## A\ny\n';
  for (const loose of [text.replace(/\n\n---\n\n/g, '\n\n\n---\n\n\n'), text.replace(/\n\n---\n\n/g, '\n\n\n\n---\n\n'), text.replace(/\n\n---\n\n/g, '\n\n---\n\n\n')]) {
    const l = parseLedger(loose);
    assert.deepEqual(l.entries.map(e => e.number), [1, 2], 'both entries are read');
    assert.equal(l.entries[0].raw, 'entry: 1\nkind: approval\n\n## A\nx', 'the blank lines about the separator are not part of an entry');
    assert.equal(serializeLedger(l), text, 'writing it back gives the usual form');
  }
});

test('only a returned hand on the same model is reopened', () => {
  const role = {provider: 'pi', model: 'm', thinking: 'low'}, h = {...role, plan: 'p', unit: 'tasks', numbers: [1], state: 'returned', ref: 'a1', started: '1'};
  const pick = (hands, r = role) => handToReopen(hands, {plan: 'p', unit: 'tasks', task: 1, role: r});
  assert.equal(pick([h]), h);
  assert.equal(pick([h], {...role, model: 'other'}), null);
  assert.equal(pick([h, {...h, model: 'other', started: '2'}]), null, 'only the newest returned hand counts');
  assert.equal(pick([h, {...h, state: 'failed', started: '2'}]), h);
});
