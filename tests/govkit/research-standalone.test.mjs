// Pure in-memory tests for standalone and change research entry preparation.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, existsSync, readdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {parseLedger} from '../../govkit/bin/lib/records.mjs';
import {dispatchResearch} from '../../govkit/bin/lib/research.mjs';
import {Refusal} from '../../govkit/bin/lib/refusal.mjs';
import {TEST_HOST_CONFIG, CLOSED_ROUTES} from './fixtures.mjs';
import {fakePaseo} from './fake-paseo.mjs';
import {prepareResearchCommitEntries} from '../../govkit/bin/lib/hand-core.mjs';

const question = 'entry: ?\nkind: question\nconcerns: old\n\n## Question\nWhy?\n';
const report = 'entry: ?\nkind: report\nanswers: 99\n\n## Answer\nBecause.\nanswers: body stays\n';
const options = {date: '2026-12-18', session: 'session-a'};
const header = raw => Object.fromEntries(parseLedger(raw).entries[0].header.map(({key, value}) => [key, value]));

// The one-question case, as `govkit research` files it.
const prepareOne = (first, q, r, opts) => {
  const out = prepareResearchCommitEntries(first, [{pos: 1, raw: q}], [r], opts);
  return {question: out.questions[0], report: out.reports[0]};
};

test('preparation sets standalone headers and default concerns on both entries', () => {
  const result = prepareOne(1, question, report, options);
  for (const [raw, number] of [[result.question, '1'], [result.report, '2']]) {
    const h = header(raw);
    assert.deepEqual({entry: h.entry, action: h.action, route: h.route, authority: h.authority, date: h.date, session: h.session, concerns: h.concerns},
      {entry: number, action: 'standalone', route: 'standalone', authority: 'none needed', date: options.date, session: options.session, concerns: 'research'});
  }
  assert.equal(header(result.report).answers, '1');
  assert.equal(header(question).concerns, 'old');
});

test('preparation numbers from the first free number and uses explicit concerns', () => {
  const result = prepareOne(9, question, report, {...options, concerns: 'planning'});
  assert.equal(header(result.question).entry, '9');
  assert.equal(header(result.report).entry, '10');
  assert.equal(header(result.report).answers, '9');
  assert.equal(header(result.question).concerns, 'planning');
  assert.equal(header(result.report).concerns, 'planning');
});

test('answers: is set only on reports answering handed questions', () => {
  const note = 'entry: ?\nkind: note\n\n## Note\nN.\n', mine = 'entry: ?\nkind: report\nanswers: 4, 5\n\n## Answer\nA.\n';
  const r = prepareResearchCommitEntries(20, [], [note, mine], options);
  assert.equal(header(r.reports[0]).answers, undefined, 'a note gains no answers:');
  assert.equal(header(r.reports[1]).answers, '4, 5', 'a hand-written report keeps its own answers:');
});

test("a change's reports answer the committed numbers of the draft positions they name", () => {
  const q = n => `entry: ?\nkind: question\n\n## Question\nQ${n}?\n`, rep = answers => `entry: ?\nkind: report\nanswers: ${answers}\n\n## Answer\nA.\n`;
  const r = prepareResearchCommitEntries(11, [{pos: 2, raw: q(2)}, {pos: 3, raw: q(3)}], [rep('3'), rep('2, 3')], {...options, action: 'planning', route: 'taken in'});
  assert.deepEqual(r.questions.map(x => header(x).entry), ['11', '12']);
  assert.deepEqual(r.reports.map(x => [header(x).entry, header(x).answers, header(x).route]), [['13', '12', 'taken in'], ['14', '11, 12', 'taken in']]);
});

test('standalone research refuses --profile without --why or naming another slot', t => {
  const repo = mkdtempSync(join(tmpdir(), 'kit-rs-prof-'));
  t.after(() => rmSync(repo, {recursive: true, force: true}));
  const x = {repo, kitRoot: join(import.meta.dirname, '../../govkit'), launcher: fakePaseo({}).l, env: {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 's1', XDG_CONFIG_HOME: TEST_HOST_CONFIG}, tryRoutes: CLOSED_ROUTES};
  const refusedWith = (fn, re) => assert.throws(fn, e => e instanceof Refusal && e.exit === 1 && re.test(e.message));
  refusedWith(() => dispatchResearch(x, {question: 'Missing reason?', profile: 'strong-executor'}), /^bad-profile \(retry-safe\):.*--why/);
  refusedWith(() => dispatchResearch(x, {question: 'Wrong slot?', profile: 'low.planner', why: 'testing'}), /^bad-profile \(retry-safe\):.*strong-executor/);
  const d = join(repo, '.govkit', 'hand');
  assert.deepEqual(existsSync(d) ? readdirSync(d) : [], []);
});
