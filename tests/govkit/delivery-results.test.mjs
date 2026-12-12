// The delivery check's result and timing contracts (deliver.mjs, test-times.mjs): typed proof results and the complete
// inventory of reported failures, then what a measured time and an owner's allowance decide.
// Inline pre-captured reporter samples and pure inputs, with a fake clock where time is read; no real long test.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {deliverCheck} from '../../govkit/bin/lib/deliver.mjs';
import * as times from '../../govkit/bin/lib/test-times.mjs';
import {reviewedPlan} from '../../govkit/bin/lib/action.mjs';
import {SEP} from '../../govkit/bin/lib/records.mjs';
import {git, inRepo, seed, approveIntent, PLAN, built} from './fixtures.mjs';
import {openAndPlan, passPlanReview, execute} from './flow.mjs';

const T = {name: 'p1', label: 'plan p1'};
const PROOF = '`test -f search.txt` shows the file';
function buildDelivered(repo, {proof = PROOF, second = null} = {}) {
  seed(repo);
  writeFileSync(join(repo, 'govkit.yaml'), `check:\n  command: ["sh", "check-fixture.sh"]\n  timeout: 20\n  file_limit: 60\n  level: growing\n`);
  commit(repo, 'trusted fixture check');
  approveIntent(repo);
  const plan = PLAN().replace(/^Proof: .*/m, `Proof: ${proof}`) + (second ? `\n### 2. Check the second outcome

Realizes: Notes can be searched
Read: \`README.md\`
- 2.1 \`README.md\`: it stays described
Proof: ${second}
Where: here
` : '');
  const wt = openAndPlan(repo, {plan});
  passPlanReview(wt);
  execute(wt, 'p1');
  return wt;
}
const delivered = (repo, o = {}) => built(repo, buildDelivered, o);
const check = (wt, o = {}) => deliverCheck(wt, {name: 'p1', base: reviewedPlan(wt, T).commit, ...o});
const commit = (wt, m) => { git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', m); };
const FOUR = ['tests/a.test.mjs', 'tests/b.test.mjs', 'tests/c.test.mjs', 'tests/d.test.mjs'];

// A project's check that writes `out` and exits `exit`; the reporter samples are pre-captured and inline.
function declareOutput(wt, out, {exit = 1} = {}) {
  writeFileSync(join(wt, 'out.txt'), out);
  writeFileSync(join(wt, 'check-fixture.sh'), `cat out.txt\nexit ${exit}\n`);
  commit(wt, 'provide candidate output');
}
function declareTimes(wt, files) {
  const json = JSON.stringify({files: Object.fromEntries(Object.entries(files).map(([f, [seconds, tests]]) => [f, {seconds, tests}]))});
  writeFileSync(join(wt, 'times.json'), json);
  writeFileSync(join(wt, 'check-fixture.sh'), 'cat times.json > "$GOVKIT_TEST_TIMES"\n');
  commit(wt, 'provide candidate measurements');
}
const entryText = (n, body, {kind = 'delivery-review', route = 'findings'} = {}) =>
  `entry: ${n}\nkind: ${kind}\nrecord: plan-ledger\naction: delivery-review\nroute: ${route}\ndate: 2026-12-12\nsession: s1\nauthority: yes\nbase: b\nsummary: s\n\n${body}`;
function addLedger(wt, body) {
  writeFileSync(join(wt, 'plans/p1/ledger.md'), `# Plan ledger: p1${SEP}${entryText(1, body)}\n`);
  commit(wt, 'a finding line');
}

// ---- result
// Captured from Node 22 with --test-concurrency=1: synthetic assert.fail('boom')
// across four files. Normalized the temp path and omitted stack frames and the
// trailing spec error-object fields; the reporter summaries are unchanged.
const TAP10 = `TAP version 13
# Subtest: case 1
not ok 1 - case 1
  ---
  duration_ms: 1.518648
  type: 'test'
  location: '/candidate/tests/a.test.mjs:3:1'
  failureType: 'testCodeFailure'
  error: 'boom'
  code: 'ERR_ASSERTION'
  name: 'AssertionError'
  operator: 'fail'
  ...
# Subtest: case 2
not ok 2 - case 2
  ---
  duration_ms: 0.210841
  type: 'test'
  location: '/candidate/tests/a.test.mjs:4:1'
  failureType: 'testCodeFailure'
  error: 'boom'
  code: 'ERR_ASSERTION'
  name: 'AssertionError'
  operator: 'fail'
  ...
# Subtest: case 3
not ok 3 - case 3
  ---
  duration_ms: 0.246001
  type: 'test'
  location: '/candidate/tests/a.test.mjs:5:1'
  failureType: 'testCodeFailure'
  error: 'boom'
  code: 'ERR_ASSERTION'
  name: 'AssertionError'
  operator: 'fail'
  ...
# Subtest: case 4
not ok 4 - case 4
  ---
  duration_ms: 1.531648
  type: 'test'
  location: '/candidate/tests/b.test.mjs:3:1'
  failureType: 'testCodeFailure'
  error: 'boom'
  code: 'ERR_ASSERTION'
  name: 'AssertionError'
  operator: 'fail'
  ...
# Subtest: case 5
not ok 5 - case 5
  ---
  duration_ms: 0.228081
  type: 'test'
  location: '/candidate/tests/b.test.mjs:4:1'
  failureType: 'testCodeFailure'
  error: 'boom'
  code: 'ERR_ASSERTION'
  name: 'AssertionError'
  operator: 'fail'
  ...
# Subtest: case 6
not ok 6 - case 6
  ---
  duration_ms: 0.220441
  type: 'test'
  location: '/candidate/tests/b.test.mjs:5:1'
  failureType: 'testCodeFailure'
  error: 'boom'
  code: 'ERR_ASSERTION'
  name: 'AssertionError'
  operator: 'fail'
  ...
# Subtest: case 7
not ok 7 - case 7
  ---
  duration_ms: 1.460968
  type: 'test'
  location: '/candidate/tests/c.test.mjs:3:1'
  failureType: 'testCodeFailure'
  error: 'boom'
  code: 'ERR_ASSERTION'
  name: 'AssertionError'
  operator: 'fail'
  ...
# Subtest: case 8
not ok 8 - case 8
  ---
  duration_ms: 0.238281
  type: 'test'
  location: '/candidate/tests/c.test.mjs:4:1'
  failureType: 'testCodeFailure'
  error: 'boom'
  code: 'ERR_ASSERTION'
  name: 'AssertionError'
  operator: 'fail'
  ...
# Subtest: case 9
not ok 9 - case 9
  ---
  duration_ms: 1.489008
  type: 'test'
  location: '/candidate/tests/d.test.mjs:3:1'
  failureType: 'testCodeFailure'
  error: 'boom'
  code: 'ERR_ASSERTION'
  name: 'AssertionError'
  operator: 'fail'
  ...
# Subtest: case 10
not ok 10 - case 10
  ---
  duration_ms: 0.224881
  type: 'test'
  location: '/candidate/tests/d.test.mjs:4:1'
  failureType: 'testCodeFailure'
  error: 'boom'
  code: 'ERR_ASSERTION'
  name: 'AssertionError'
  operator: 'fail'
  ...
1..10
# tests 10
# suites 0
# pass 0
# fail 10
# cancelled 0
# skipped 0
# todo 0
# duration_ms 277.547764
`;
const SPEC10 = `✖ case 1 (1.495928ms)
✖ case 2 (0.225161ms)
✖ case 3 (0.214162ms)
✖ case 4 (1.491888ms)
✖ case 5 (0.216881ms)
✖ case 6 (0.204601ms)
✖ case 7 (1.478928ms)
✖ case 8 (0.251841ms)
✖ case 9 (1.509928ms)
✖ case 10 (0.227721ms)
ℹ tests 10
ℹ suites 0
ℹ pass 0
ℹ fail 10
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 277.481884

✖ failing tests:

test at tests/a.test.mjs:3:1
✖ case 1 (1.495928ms)
  AssertionError [ERR_ASSERTION]: boom

test at tests/a.test.mjs:4:1
✖ case 2 (0.225161ms)
  AssertionError [ERR_ASSERTION]: boom

test at tests/a.test.mjs:5:1
✖ case 3 (0.214162ms)
  AssertionError [ERR_ASSERTION]: boom

test at tests/b.test.mjs:3:1
✖ case 4 (1.491888ms)
  AssertionError [ERR_ASSERTION]: boom

test at tests/b.test.mjs:4:1
✖ case 5 (0.216881ms)
  AssertionError [ERR_ASSERTION]: boom

test at tests/b.test.mjs:5:1
✖ case 6 (0.204601ms)
  AssertionError [ERR_ASSERTION]: boom

test at tests/c.test.mjs:3:1
✖ case 7 (1.478928ms)
  AssertionError [ERR_ASSERTION]: boom

test at tests/c.test.mjs:4:1
✖ case 8 (0.251841ms)
  AssertionError [ERR_ASSERTION]: boom

test at tests/d.test.mjs:3:1
✖ case 9 (1.509928ms)
  AssertionError [ERR_ASSERTION]: boom

test at tests/d.test.mjs:4:1
✖ case 10 (0.227721ms)
  AssertionError [ERR_ASSERTION]: boom
`;
const partialTAP = TAP10.slice(0, TAP10.indexOf('# Subtest: case 2')) + '# Subtest: case 2\nnot ok';
const fakeClock = (...seconds) => () => (seconds.shift() ?? 0) * 1000;

test('result: ten TAP failures over four files are all inventoried, in order, earliest first, with their files', () => inRepo(repo => {
  const wt = delivered(repo);
  declareOutput(wt, TAP10);
  const dc = check(wt);
  assert.ok(dc.diagnostics, 'the check keeps a diagnostic inventory beside its bounded display');
  assert.equal(dc.diagnostics.format, 'tap');
  assert.equal(dc.diagnostics.complete, true);
  assert.equal(dc.diagnostics.items.length, 10);
  assert.deepEqual(dc.diagnostics.items.map(i => i.id), ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']);
  assert.equal(dc.diagnostics.items[0].text, 'case 1');
  assert.deepEqual([...new Set(dc.diagnostics.items.map(i => i.file))], FOUR);
  assert.ok(dc.project.length < TAP10.length, 'the printed display stays bounded');
}));

test('result: ten spec failures over four files are all inventoried with their files', () => inRepo(repo => {
  const wt = delivered(repo);
  declareOutput(wt, SPEC10);
  const dc = check(wt);
  assert.equal(dc.diagnostics.format, 'spec');
  assert.equal(dc.diagnostics.complete, true);
  assert.equal(dc.diagnostics.items.length, 10);
  assert.deepEqual(dc.diagnostics.items.map(i => i.text), Array.from({length: 10}, (_, i) => `case ${i + 1}`));
  assert.deepEqual([...new Set(dc.diagnostics.items.map(i => i.file))], FOUR);
}));

test('result: recognisable output cut before the summary is incomplete', () => inRepo(repo => {
  const wt = delivered(repo);
  declareOutput(wt, partialTAP);
  const dc = check(wt);
  assert.equal(dc.state, 'failed');
  assert.equal(dc.diagnostics.complete, false);
  assert.equal(dc.diagnostics.items[0].text, 'case 1');
}));

test('result: the pure inventory labels unsupported output unknown', async () => {
  const parser = await import('../../govkit/bin/lib/proof-results.mjs').catch(e => {
    if (e.code !== 'ERR_MODULE_NOT_FOUND' || !e.message.includes('/proof-results.mjs')) throw e;
    return null;
  });
  assert.equal(typeof parser?.inventoryFailures, 'function', 'the pure failure inventory is not yet available');
  const result = parser.inventoryFailures('something went wrong\n', {exit: 1});
  assert.equal(result.complete, false);
  assert.match(result.why, /unknown|unrecognis/i);
  assert.deepEqual(result.items, []);
});

test('result: a command carries its exit and expected output; an observation is never a verified result', () => inRepo(repo => {
  const wt = delivered(repo, {proof: '`printf 42` exits 0 and prints `42`'});
  const dc = check(wt, {project: false});
  const r = dc.proofResults.find(x => x.task === 1);
  assert.equal(r.kind, 'command');
  assert.equal(r.exit, 0);
  assert.equal(r.expected, '42');
  assert.equal(r.verdict, 'passed');
  const o = check(delivered(repo, {proof: 'the command exited 0, the worker says'}), {project: false}).proofResults[0];
  assert.equal(o.kind, 'observation');
  assert.equal(o.verdict, 'observation');
  assert.equal(o.exit, null, 'a printed zero or a quotation is not an exit status');
}));

test('result: exit zero with the wrong output is not a verified proof', () => inRepo(repo => {
  const wt = delivered(repo, {proof: '`printf wrong` exits 0 and prints `right`'});
  const dc = check(wt, {project: false});
  assert.ok(dc.flags.includes('proof failed, task 1'), 'exit zero is insufficient when expected output does not match');
}));

test('result: quoted non-command text is never executed', () => inRepo(repo => {
  const wt = delivered(repo, {proof: 'The worker observed the text `touch quoted-text-ran`.'});
  check(wt, {project: false});
  assert.equal(existsSync(join(wt, 'quoted-text-ran')), false);
}));

test('result: each failure is attributed to the task whose proof reported it', () => inRepo(repo => {
  const wt = delivered(repo, {proof: '`printf first` exits 0 and prints `first`', second: "`sh -c 'echo bad; exit 3'` exits 0"});
  const dc = check(wt, {project: false});
  assert.ok(dc.flags.includes('proof failed, task 2'));
  assert.ok(!dc.flags.includes('proof failed, task 1'));
  const failed = dc.proofResults.filter(x => x.verdict === 'failed');
  assert.deepEqual(failed.map(x => [x.task, x.exit]), [[2, 3]]);
}));

// ---- timing
const OLD = 'tests/old.test.mjs', CHANGED = 'README.md', NEW = 'search.txt';
const slow = f => `the test file \`${f}\` is changed and took 90 s in the run, over its 60 s limit`;

test('timing: an old slow file is reported without blocking, and only a changed file over its limit raises a finding', () => inRepo(repo => {
  const wt = delivered(repo);
  writeFileSync(join(wt, CHANGED), 'changed by the work\n');
  declareTimes(wt, {[OLD]: [90, 4], [CHANGED]: [80, 3], [NEW]: [90, 2]});
  const dc = check(wt);
  assert.deepEqual(Object.fromEntries(dc.over.map(o => [o.file, o.mark])), {[OLD]: 'old', [CHANGED]: 'changed', [NEW]: 'new'});
  assert.equal(dc.openLines.length, 2, 'the old file is no finding');
  assert.match(dc.mech, new RegExp(`Test files over 60 s: .*${OLD} 90 s in the run \\(old\\)`));
  assert.equal(dc.state, 'passed');
}));

// The owner's allowance as the ledger records it: the file, a numeric range, the scope and, when given, an expiry.
const allowance = (f, {range = '85-95 s', scope = 'this change', until = null, owner = 'yes, allow that file'} = {}) =>
  `- [accepted] the test file \`${f}\` took 90 s in the run, over its 60 s limit · allowed: ${range} · scope: ${scope}${until ? ` · until: ${until}` : ''} · owner: "${owner}" · why: the owner allows it`;

test('timing: a scoped allowance in range does not ask again', () => inRepo(repo => {
  const wt = delivered(repo);
  declareTimes(wt, {[NEW]: [90, 2]});
  addLedger(wt, allowance(NEW));
  assert.equal(check(wt).openLines.length, 0);
}));

test('timing: an allowance out of range, expired, or for another change does not cover this measurement', () => inRepo(repo => {
  const wt = delivered(repo);
  declareTimes(wt, {[NEW]: [90, 2]});
  addLedger(wt, allowance(NEW, {range: '60-70 s'}));
  assert.equal(check(wt).openLines.length, 1, 'the measurement is outside the range the owner allowed');
  addLedger(wt, allowance(NEW, {until: '2020-01-01'}));
  assert.equal(check(wt).openLines.length, 1, 'the allowance expired');
  addLedger(wt, allowance(NEW, {scope: 'the completed-session change'}));
  assert.equal(check(wt).openLines.length, 1, 'the allowance was for another change');
}));

test('timing: a real regression still stops a covered file', () => inRepo(repo => {
  const wt = delivered(repo);
  declareTimes(wt, {[NEW]: [93, 2]});
  addLedger(wt, allowance(NEW));
  assert.equal(check(wt).openLines.length, 0);
  writeFileSync(join(wt, 'times.json'), JSON.stringify({files: {[NEW]: {seconds: 130, tests: 2}, ['times.json']: {seconds: 1, tests: 0}}}));
  commit(wt, 'a regression');
  assert.equal(check(wt).openLines.length, 1, 'a measurement far outside the allowed range is a regression, not an allowance');
}));

test('timing: a renewed, scoped range settles a regression only for the new authorised measurement', () => inRepo(repo => {
  const wt = delivered(repo);
  declareTimes(wt, {[NEW]: [101, 2]});
  addLedger(wt, allowance(NEW));
  assert.equal(check(wt).openLines.length, 1, 'old permission does not cover 101 s');
  addLedger(wt, [allowance(NEW), allowance(NEW, {range: '100-105 s', owner: 'yes, renew through 105 seconds'})].join('\n'));
  assert.equal(check(wt).openLines.length, 0, 'the later permission covers this exact measurement');
}));

test('timing: a functional failure cannot be excused by a timing allowance', () => inRepo(repo => {
  const wt = delivered(repo);
  declareTimes(wt, {[NEW]: [90, 2]});
  addLedger(wt, allowance(NEW));
  writeFileSync(join(wt, 'check-fixture.sh'), 'cat times.json > "$GOVKIT_TEST_TIMES"\nexit 1\n');
  commit(wt, 'functional failure');
  const dc = check(wt);
  assert.equal(dc.state, 'failed');
  assert.ok(dc.flags.includes('project check failed'));
}));

test('timing: only like-for-like timings compare, and an uncertain baseline is disclosed', () => {
  const cost = times.costAgainst({before: {'a.test.mjs': {seconds: 10, tests: 3}}, now: {'a.test.mjs': {seconds: 11, tests: 3}}, changed: ['a.test.mjs']});
  assert.equal(cost.comparable, true);
  assert.equal(cost.seconds, 1);
  const none = times.costAgainst({before: {}, now: {'b.test.mjs': {seconds: 4, tests: 2}}, added: ['b.test.mjs']});
  assert.equal(none.comparable, false);
  assert.match(none.why, /no like-for-like|no baseline/i);
  assert.match(times.costLines(none).join('\n'), /not comparable|no baseline/i);
});

test('timing: long runs of one cause are grouped into one warning that keeps both measurements', () => inRepo(repo => {
  const wt = delivered(repo);
  declareOutput(wt, '', {exit: 0});
  const first = check(wt, {clock: fakeClock(0, 0, 0, 22)});
  assert.equal(first.state, 'passed');
  const second = check(wt, {prior: [first], fresh: true, clock: fakeClock(0, 0, 0, 23)});
  assert.ok(Array.isArray(second.warnings), 'the check reports its warnings as data');
  assert.equal(second.warnings.length, 1, 'one cause, one warning');
  assert.equal(second.warnings[0].measurements.length, 2, 'both measurements are kept');
  assert.match(second.warnings[0].cause, /project|check/i);
}));

test('timing: the check shows the whole time against the level figure and each over-limit file', () => inRepo(repo => {
  const wt = delivered(repo);
  declareTimes(wt, {[NEW]: [90, 2]}, {limit: 60, level: 'growing', total: 30});
  const dc = check(wt);
  assert.match(dc.mech, /Time: [\d.]+ s in the run, against 20 s at growing; 2 tests/);
  assert.match(dc.mech, new RegExp(`${NEW} 90 s in the run \\(new\\)`));
  assert.equal(dc.fileLimit, 60);
}));
