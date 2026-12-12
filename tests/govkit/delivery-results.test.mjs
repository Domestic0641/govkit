// The delivery check's result and timing contracts (deliver.mjs, test-times.mjs): typed proof results and the complete
// inventory of reported failures, then what a measured time and an owner's allowance decide.
// Inline pre-captured reporter samples and pure inputs, with a fake clock where time is read; no real long test.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {deliverCheck} from '../../govkit/bin/lib/deliver.mjs';
import * as times from '../../govkit/bin/lib/test-times.mjs';
import {reviewedPlan} from '../../govkit/bin/lib/action.mjs';
import {SEP} from '../../govkit/bin/lib/records.mjs';
import {git, inRepo, seed, approveIntent, PLAN, built} from './fixtures.mjs';
import {openAndPlan, passPlanReview, execute} from './flow.mjs';

const T = {name: 'p1', label: 'plan p1'};
const PROOF = '`test -f search.txt` shows the file';
function buildDelivered(repo, {proof = PROOF} = {}) {
  seed(repo); approveIntent(repo);
  const wt = openAndPlan(repo, {plan: PLAN().replace(/^Proof: .*/m, `Proof: ${proof}`)});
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
  writeFileSync(join(wt, 'govkit.yaml'), `check:\n  command: ["sh", "-c", "cat out.txt${exit ? '; exit 1' : ''}"]\n  timeout: 20\n`);
  commit(wt, 'declare a check');
}
// A passing project's check that writes the runner's times file for `files` ({relative path: [seconds, tests]}).
function declareTimes(wt, files, {limit = 60, level = 'growing', total = 12} = {}) {
  const json = JSON.stringify({files: Object.fromEntries(Object.entries(files).map(([f, [seconds, tests]]) => [join(wt, f), {seconds, tests}]))});
  writeFileSync(join(wt, 'times.json'), json);
  writeFileSync(join(wt, 'govkit.yaml'), `check:\n  command: ["sh", "-c", "cat times.json > \\"$GOVKIT_TEST_TIMES\\""]\n  timeout: 20\n  file_limit: ${limit}\n  level: ${level}\n`);
  commit(wt, 'declare a check');
}
const entryText = (n, body, {kind = 'delivery-review', route = 'findings'} = {}) =>
  `entry: ${n}\nkind: ${kind}\nrecord: plan-ledger\naction: delivery-review\nroute: ${route}\ndate: 2026-12-12\nsession: s1\nauthority: yes\nbase: b\nsummary: s\n\n${body}`;
function addLedger(wt, body) {
  writeFileSync(join(wt, 'plans/p1/ledger.md'), `# Plan ledger: p1${SEP}${entryText(1, body)}\n`);
  commit(wt, 'a finding line');
}

// ---- result
// TAP: one `not ok` per failure with a file diagnostic; ten failures over four files, earliest first.
const tap = (n, file, name) => `not ok ${n} - ${name}\n  ---\n  file: ${file}\n  error: |\n    boom ${n}\n  ...\n`;
const TAP10 = Array.from({length: 10}, (_, i) => tap(i + 1, FOUR[i % 4], `case ${i + 1}`)).join('');
// The spec reporter: a `✖` line per failure and the `test at <file>` line the reporter prints beneath it.
const spec = (n, file, name) => `  ✖ ${name} (12ms)\ntest at ${file}:${n}:1\n  Error: boom ${n}\n  code: 'ERR_ASSERTION'\n`;
const SPEC10 = Array.from({length: 10}, (_, i) => spec(i + 1, FOUR[i % 4], `case ${i + 1}`)).join('');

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

test('result: a stopped run and a bounded display are marked incomplete, never complete', () => inRepo(repo => {
  const wt = delivered(repo);
  writeFileSync(join(wt, 'out.txt'), TAP10);
  writeFileSync(join(wt, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "cat out.txt; sleep 5"]\n  timeout: 1\n  ceiling: 2\n');
  commit(wt, 'a hanging check');
  const dc = check(wt);
  assert.equal(dc.state, 'timed out');
  assert.equal(dc.diagnostics.complete, false);
  assert.match(dc.diagnostics.why, /stopped|cut/i);
}));

test('result: output with no recognisable failure is labelled unknown, not an empty complete list', () => inRepo(repo => {
  const wt = delivered(repo);
  declareOutput(wt, 'something went wrong\n');
  const dc = check(wt);
  assert.equal(dc.diagnostics.complete, false);
  assert.match(dc.diagnostics.why, /unknown|unrecognis/i);
  assert.deepEqual(dc.diagnostics.items, []);
}));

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

test('result: each failure is attributed to the task whose proof reported it', () => inRepo(repo => {
  const wt = delivered(repo, {proof: "`echo one` shows it; `sh -c 'echo bad; exit 3'` must pass"});
  const dc = check(wt, {project: false});
  const failed = dc.proofResults.filter(x => x.verdict === 'failed');
  assert.equal(failed.length, 1);
  assert.equal(failed[0].task, 1);
  assert.deepEqual(dc.flags, ['proof failed, task 1']);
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

test('timing: a real regression or a hang still stops a covered file', () => inRepo(repo => {
  const wt = delivered(repo);
  declareTimes(wt, {[NEW]: [93, 2]});
  addLedger(wt, allowance(NEW));
  assert.equal(check(wt).openLines.length, 0);
  writeFileSync(join(wt, 'times.json'), JSON.stringify({files: {[join(wt, NEW)]: {seconds: 130, tests: 2}, [join(wt, 'times.json')]: {seconds: 1, tests: 0}}}));
  commit(wt, 'a regression');
  assert.equal(check(wt).openLines.length, 1, 'a measurement far outside the allowed range is a regression, not an allowance');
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
  writeFileSync(join(wt, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "sleep 1.3"]\n  timeout: 1\n  ceiling: 4\n');
  commit(wt, 'a slow check');
  const first = check(wt);
  assert.equal(first.state, 'passed');
  const second = check(wt, {prior: [first], fresh: true});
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
