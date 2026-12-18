import test from 'node:test';
import assert from 'node:assert/strict';
import {parseLedger} from '../../govkit/bin/lib/records-core.mjs';
import {remapReportAnswers, prepareStandaloneCommitEntries} from '../../govkit/bin/lib/research-core.mjs';

const question = 'entry: ?\nkind: question\nrecord: research\naction: planning\nroute: pending\nauthority: placeholder\nconcerns: old\n\n## Question\nWhy?\n';
const report = 'entry: ?\nkind: report\nrecord: research\nanswers: 99, 100\n\n## Answer\nKeep answers: in the body.\n';
const headers = raw => Object.fromEntries(parseLedger(raw).entries[0].header.map(({key, value}) => [key, value]));

test('remapping replaces only the report answers header', () => {
  const result = remapReportAnswers(report, 7);
  assert.equal(headers(result).answers, '7');
  assert.match(result, /Keep answers: in the body\./);
  assert.equal(headers(remapReportAnswers('entry: ?\nkind: report\n\nbody', 3)).answers, '3');
});

test('standalone entries get numbered and command headers with default concerns', () => {
  const result = prepareStandaloneCommitEntries('', question, report, {date: '2026-12-18', session: 's1'});
  for (const [raw, number] of [[result.question, '1'], [result.report, '2']]) {
    assert.deepEqual(Object.fromEntries(Object.entries(headers(raw)).filter(([k]) => ['entry', 'action', 'route', 'authority', 'date', 'session', 'concerns'].includes(k))),
      {entry: number, action: 'standalone', route: 'standalone', authority: 'none needed', concerns: 'research', date: '2026-12-18', session: 's1'});
  }
  assert.equal(headers(result.report).answers, '1');
  assert.match(result.question, /## Question\nWhy\?/);
});

test('concurrent append retry recalculates both numbers and the answer link', () => {
  const ledger = 'entry: 8\nkind: note\n\nbody\n\n---\n\nentry: 3\nkind: note\n\nbody\n';
  const first = prepareStandaloneCommitEntries(ledger, question, report, {date: 'd', session: 's', concerns: 'planning'});
  assert.equal(headers(first.question).entry, '9');
  assert.equal(headers(first.report).entry, '10');
  assert.equal(headers(first.report).answers, '9');
  assert.equal(headers(first.question).concerns, 'planning');
  assert.equal(headers(first.report).concerns, 'planning');
  const retry = prepareStandaloneCommitEntries(ledger + '\n---\n\nentry: 12\nkind: note\n\nnew\n', question, report, {date: 'd', session: 's'});
  assert.equal(headers(retry.question).entry, '13');
  assert.equal(headers(retry.report).entry, '14');
  assert.equal(headers(retry.report).answers, '13');
});
