// The delivery check's result and timing contracts (deliver.mjs, test-times.mjs): typed proof results and the complete
// inventory of reported failures, then what a measured time and an owner's allowance decide.
// Inline pre-captured reporter samples and pure inputs, with a fake clock where time is read; no real long test.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, existsSync, statSync, readFileSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {deliverCheck} from '../../govkit/bin/lib/deliver.mjs';
import * as times from '../../govkit/bin/lib/test-times.mjs';
import {reviewedPlan} from '../../govkit/bin/lib/action.mjs';
import {appendEntry} from '../../govkit/bin/lib/records.mjs';
import {git, inRepo, seed, approveIntent, PLAN, built} from './fixtures.mjs';
import {openAndPlan, passPlanReview, execute} from './flow.mjs';

const T = {name: 'p1', label: 'plan p1'};
const PROOF = '`test -f search.txt` shows the file';
function buildDelivered(repo, {proof = PROOF, second = null} = {}) {
  seed(repo);
  writeFileSync(join(repo, 'govkit.yaml'), `check:\n  command: ["sh", "check-fixture.sh"]\n  timeout: 360\n  file_limit: 150\n  level: growing\n`);
  commit(repo, 'trusted fixture check');
  approveIntent(repo);
  const plan = PLAN().replace(/^Proof: .*/m, `Proof: ${proof}`) + (second ? `\n### 2. Check the second outcome

Realizes: Notes can be searched
Read: none
Write: \`README.md\`
Mechanical: ineligible: fixture runs in this session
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
// A missing parser on the old kit still exercises its actual check output.
const parser = await import('../../govkit/bin/lib/proof-results.mjs').catch(e => {
  if (e.code !== 'ERR_MODULE_NOT_FOUND' || !e.message.includes('/proof-results.mjs')) throw e;
});
function inventory(output, exit = 1) {
  if (parser) return parser.inventoryFailures(output, {exit});
  let inventory;
  inRepo(repo => {
    const wt = delivered(repo);
    declareOutput(wt, output, {exit});
    inventory = check(wt).diagnostics;
  });
  assert.ok(inventory, 'no diagnostic inventory for this output');
  return inventory;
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

for (const [format, sample] of [['tap', TAP10], ['spec', SPEC10]]) {
  test(`result: ten ${format} failures with names, files and diagnostics, without double counting`, () => {
    const result = inventory(sample);
    assert.equal(result.format, format);
    assert.equal(result.complete, true);
    assert.deepEqual(result.items.map(i => [i.text, i.file]),
      [0,0,0,1,1,1,2,2,3,3].map((f, i) => [`case ${i + 1}`, FOUR[f]]));
    for (const item of result.items) assert.match(JSON.stringify(item), /boom/);
  });
}

const formatFailure = (...args) => {
  assert.ok(parser?.formatFailureInventory, 'proof-results formatFailureInventory is missing');
  return parser.formatFailureInventory(...args);
};

test('result: extracted failure paths are relative to the run root', () => {
  const tap = parser.inventoryFailures(TAP10, {exit: 1, root: '/candidate'});
  assert.deepEqual(tap.items.map(i => i.file), [0,0,0,1,1,1,2,2,3,3].map(f => FOUR[f]));
  const absoluteSpec = SPEC10.replace(/test at tests\//g, 'test at /candidate/tests/');
  const spec = parser.inventoryFailures(absoluteSpec, {exit: 1, root: '/candidate'});
  assert.deepEqual(spec.items.map(i => i.file), [0,0,0,1,1,1,2,2,3,3].map(f => FOUR[f]));
  for (const result of [tap, spec]) assert.ok(!JSON.stringify(result).includes('/candidate'), 'the root path was not stripped');
});

test('result: failure formatting lists every failing test name, file and diagnostic for TAP and spec', () => {
  for (const sample of [TAP10, SPEC10]) {
    const text = formatFailure(sample, {exit: 1, root: '/candidate'});
    assert.match(text, /Complete failure inventory/);
    assert.match(text, /Exit: 1/);
    assert.doesNotMatch(text, /\/candidate/);
    for (let i = 1; i <= 10; i++) assert.match(text, new RegExp(`case ${i}\\b`));
    for (const file of FOUR) assert.match(text, new RegExp(file.replace('.', '\\.')));
    assert.match(text, /boom/);
  }
});

test('result: failure formatting bounds long diagnostic lines to 200 characters', () => {
  const long = `LONG-${'x'.repeat(400)}`;
  const tap = formatFailure(TAP10.replace("error: 'boom'", `error: '${long}'`), {exit: 1, root: '/candidate'});
  const spec = formatFailure(SPEC10.replace('AssertionError [ERR_ASSERTION]: boom', `AssertionError [ERR_ASSERTION]: ${long}`), {exit: 1, root: '/candidate'});
  for (const text of [tap, spec]) {
    const line = text.split('\n').find(l => l.includes('LONG-'));
    assert.ok(line, 'the long diagnostic line is present');
    assert.ok(line.trim().length <= 200, `diagnostic line is too long: ${line.trim().length}`);
    assert.ok(line.includes('…'), 'a bounded diagnostic line ends with an ellipsis');
    assert.ok(!text.includes('x'.repeat(201)), 'the rest of the long diagnostic line is clipped');
  }
});

test('result: failure formatting flags incomplete, truncated and unrecognised output', () => {
  const incomplete = formatFailure(partialTAP, {exit: 1, root: '/candidate'});
  assert.match(incomplete, /Incomplete failure inventory/);
  assert.match(incomplete, /case 1/);
  const truncated = formatFailure('TAP version 13\n# Subtest: ok\nok 1 - ok\n', {exit: 0, truncated: true});
  assert.match(truncated, /Truncated output/);
  assert.match(truncated, /Incomplete failure inventory/);
  assert.match(truncated, /No failing test names were extracted/);
  assert.match(truncated, /ok 1 - ok/, 'a short fallback tail should show the output when no names were extracted');
  const unknown = formatFailure('something went wrong\n', {exit: 1});
  assert.match(unknown, /Unrecognised output/);
  assert.match(unknown, /something went wrong/, 'a short fallback tail should show unrecognised output');
});

test('result: a capped display does not lose early failures from private, retrievable diagnostics', () => inRepo(repo => {
  const wt = delivered(repo);
  const output = TAP10.replace("error: 'boom'", `error: 'EARLIEST-${'x'.repeat(32000)}'`);
  declareOutput(wt, output);
  const dc = check(wt);
  assert.equal(dc.state, 'failed');
  assert.ok(dc.project.length < output.length / 2);
  assert.ok(dc.diagnostics?.path, 'no private artifact to retrieve after the run');
  const path = dc.diagnostics.path;
  assert.equal(statSync(path).mode & 0o077, 0);
  const saved = readFileSync(path, 'utf8');
  assert.match(saved, /EARLIEST/);
  for (let i = 1; i <= 10; i++) assert.match(saved, new RegExp(`case ${i}\\b`));
  assert.equal(dc.diagnostics.items.length, 10);
}));

test('result: an explicit nonzero expected exit is verified only when the observed exit matches', () => {
  const same = inRepo(repo => check(delivered(repo, {proof: "`sh -c 'printf ok; exit 3'` exits 3 and prints `ok`"}), {project: false}));
  const r = same.proofResults[0];
  assert.deepEqual([r.exit, r.expectedExit, r.verdict], [3, 3, 'passed']);
  assert.ok(!same.flags.includes('proof failed, task 1'));
  const other = inRepo(repo => check(delivered(repo, {proof: "`sh -c 'printf ok; exit 4'` exits 3 and prints `ok`"}), {project: false}));
  const o = other.proofResults[0];
  assert.deepEqual([o.exit, o.expectedExit, o.verdict], [4, 3, 'failed']);
  assert.ok(other.flags.includes('proof failed, task 1'), 'a differing actual exit cannot pass');
});

test('result: slow wrong output stays failed in the display and on reuse', () => inRepo(repo => {
  const wt = delivered(repo, {proof: "`sh -c 'sleep 0.3; printf wrong'` exits 0 and prints `right`"});
  const first = check(wt, {project: false, limit: 0.1});
  assert.equal(first.proofResults[0].verdict, 'failed');
  assert.doesNotMatch(first.proofs, /passed · \d/);
  assert.deepEqual(first.ran, [], 'a wrong result is never a passing-time warning');
  assert.ok(first.flags.includes('proof failed, task 1'));
  const again = check(wt, {project: false, limit: 0.1, prior: [first]});
  assert.equal(again.proofResults[0].verdict, 'failed');
  assert.deepEqual(again.ran, []);
  assert.ok(again.flags.includes('proof failed, task 1'));
}));

test('result: diagnostics belong to the project\'s own private storage, and say when they cannot be kept', () => inRepo(repo => {
  const wt = delivered(repo), common = git(wt, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim();
  declareOutput(wt, TAP10);
  const dc = check(wt);
  assert.equal(dc.diagnostics.available, true);
  assert.ok(dc.diagnostics.path.startsWith(common), dc.diagnostics.path);
  assert.equal(dc.diagnostics.path.includes(`${join('', '.cache', 'govkit', 'diagnostics')}`), false);
  const blocked = join(common, 'govkit', 'runs');
  rmSync(blocked, {recursive: true, force: true});
  writeFileSync(blocked, 'not a folder\n');
  const unavailable = check(wt, {fresh: true});
  assert.equal(unavailable.state, 'failed');
  assert.equal(unavailable.diagnostics.path, null);
  assert.equal(unavailable.diagnostics.available, false);
  assert.match(unavailable.diagnostics.why, /could not be kept/);
}));

for (const [label, output, exit] of [
  ['cut TAP', partialTAP, 1], ['cut spec', SPEC10.slice(0, SPEC10.indexOf('test at tests/b')), 1],
  ['pass-shaped truncated TAP', 'TAP version 13\n# Subtest: ok\nok 1 - ok\n', 0],
  ['unknown', 'something went wrong\n', 1]
]) test(`result: ${label} is not a complete inventory`, () => {
  const result = inventory(output, exit);
  assert.equal(result.complete, false);
  assert.ok(result.why?.trim());
  if (label.startsWith('cut')) assert.equal(result.items[0].text, 'case 1');
  else assert.deepEqual(result.items, []);
});

test('result: a command carries its exit and expected output; an observation is never a verified result', () => inRepo(repo => {
  const wt = delivered(repo, {proof: '`printf 42` exits 0 and prints `42`'});
  const dc = check(wt, {project: false});
  assert.ok(dc.proofResults, dc.proofs);
  const r = dc.proofResults.find(x => x.task === 1);
  assert.equal(r.kind, 'command');
  assert.equal(r.exit, 0);
  assert.equal(r.expected, '42');
  assert.equal(r.verdict, 'passed');
}));

test('result: worker prose and a printed zero are observations', () => {
  // Each built starting state needs a scratch repository of its own: the `built` helper copies a state from the one it
  // starts at, so a second build cannot run on the first build's repository.
  const dc = inRepo(repo => check(delivered(repo, {proof: 'the command exited 0, the worker says'}), {project: false}));
  assert.ok(dc.proofResults, dc.proofs);
  const o = dc.proofResults[0];
  assert.equal(o.kind, 'observation');
  assert.equal(o.verdict, 'observation');
  assert.equal(o.exit, null, 'a quotation is not an exit status');
  const zero = inRepo(repo => check(delivered(repo, {proof: 'the output ended with a printed 0, so the worker says it passed'}), {project: false})).proofResults[0];
  assert.equal(zero.kind, 'observation');
  assert.equal(zero.verdict, 'observation');
  assert.equal(zero.exit, null, 'a printed zero is not an exit status');
});

test('result: exit zero with the wrong output is not a verified proof', () => inRepo(repo => {
  const wt = delivered(repo, {proof: '`printf wrong` exits 0 and prints `right`'});
  const dc = check(wt, {project: false});
  assert.ok(dc.flags.includes('proof failed, task 1'), 'exit zero is insufficient when expected output does not match');
}));

test('result: quoted non-command text is never executed', () => inRepo(repo => {
  const marker = join(repo, 'quoted-text-ran');
  const wt = delivered(repo, {proof: `The worker observed the text \`touch ${marker}\`.`});
  check(wt, {project: false});
  assert.equal(existsSync(marker), false);
}));

test('result: each failure is attributed to the task whose proof reported it', () => inRepo(repo => {
  const wt = delivered(repo, {proof: '`printf first` exits 0 and prints `first`', second: "`sh -c 'echo bad; exit 3'` exits 0"});
  const dc = check(wt, {project: false});
  assert.ok(dc.flags.includes('proof failed, task 2'));
  assert.ok(!dc.flags.includes('proof failed, task 1'));
  assert.ok(dc.proofResults, dc.proofs);
  const failed = dc.proofResults.filter(x => x.verdict === 'failed');
  assert.deepEqual(failed.map(x => [x.task, x.exit]), [[2, 3]]);
}));

// ---- timing
const OLD = 'tests/old.test.mjs', CHANGED = 'README.md', NEW = 'search.txt';
test('timing: an old slow file is reported without blocking, and only a changed file over its limit raises a finding', () => inRepo(repo => {
  const wt = delivered(repo);
  writeFileSync(join(wt, CHANGED), 'changed by the work\n');
  declareTimes(wt, {[OLD]: [190, 4], [CHANGED]: [180, 3], [NEW]: [190, 2]});
  const dc = check(wt);
  assert.deepEqual(Object.fromEntries(dc.over.map(o => [o.file, o.mark])), {[OLD]: 'old', [CHANGED]: 'changed', [NEW]: 'new'});
  assert.equal(dc.openLines.length, 2, 'the old file is no finding');
  assert.match(dc.mech, new RegExp(`Test files over 150 s: .*${OLD} 190 s in the run \\(old\\)`));
  assert.match(dc.mech, /Time: [\d.]+ s in the run, against 360 s at growing/);
  assert.equal(dc.state, 'passed');
}));

// Read the same settlement text as the check. No date on the machine can extend it.
const measured = (seconds = 190) => ({file: NEW, seconds, mark: 'new', tests: 2});
const permission = ({file = NEW, range = '185-195 s', scope = 'p1', owner = null} = {}) =>
  `the test file \`${file}\` took 190 s · allowed: ${range} · scope: ${scope} · until: 2026-12-31 · why: measured${owner === null ? ` · owner: "allow ${file} at ${range} for ${scope} through 2026-12-31"` : owner ? ` · owner: "${owner}"` : ''}`;
const due = (seconds, permissions, today = '2026-12-12') => times.unsettled([measured(seconds)],
  permissions.map(text => ({status: 'accepted', text})), {name: 'p1', today, limit: 150});
for (const [reason, options, day] of [
  ['missing authority', {owner: ''}], ['no numeric range', {range: '', owner: 'allow this once'}],
  ['another change', {scope: 'p2'}], ['another file', {file: OLD}], ['expired', {}, '2027-01-01']
]) test(`timing: ${reason} cannot authorise this overrun`, () => {
  assert.deepEqual(due(190, [permission(options)], day), [measured()]);
});
test('timing: an in-range measurement is covered, a regression needs scoped renewal', () => {
  const prior = permission();
  assert.deepEqual(due(193, [prior]), []);
  assert.deepEqual(due(260, [prior]), [measured(260)]);
  const renewal = permission({range: '255-265 s', owner: 'allow search.txt at 255-265 s for p1 through 2026-12-31'});
  assert.deepEqual(due(260, [prior, renewal]), []);
  assert.deepEqual(due(300, [prior, renewal]), [measured(300)]);
});

function covered(wt) {
  declareTimes(wt, {[NEW]: [190, 2]});
  const ledger = join(wt, 'plans/p1/ledger.md');
  const entry = `entry: ?\nkind: delivery-review\nrecord: plan-ledger\naction: delivery-review\nroute: findings\ndate: 2026-12-12\nsession: s1\nauthority: none needed\nbase: ${git(wt, 'rev-parse', 'HEAD').trim()}\nsummary: timing\n\n## Findings\n- [accepted] ${permission()}\n`;
  writeFileSync(ledger, appendEntry(readFileSync(ledger, 'utf8'), entry));
  commit(wt, 'scoped timing decision');
}
for (const state of ['passed', 'failed']) test(`timing: covered measurement with project state ${state}`, () => inRepo(repo => {
  const wt = delivered(repo);
  covered(wt);
  if (state === 'failed') {
    writeFileSync(join(wt, 'check-fixture.sh'), 'cat times.json > "$GOVKIT_TEST_TIMES"\nexit 1\n');
    commit(wt, 'functional failure');
  }
  const dc = check(wt, {today: '2026-12-12'});
  assert.equal(dc.state, state);
  if (state === 'passed') {
    assert.equal(dc.over[0].seconds, 190);
    assert.deepEqual(dc.openLines, []);
    assert.equal(dc.figure, 360);
    assert.equal(dc.fileLimit, 150);
  } else assert.ok(dc.flags.includes('project check failed'));
}));

test('timing: a covered allowance cannot excuse a check stopped at its ceiling', () => inRepo(repo => {
  const wt = delivered(repo);
  covered(wt);
  // A small ceiling in both the trusted default and the candidate, so either source of check settings stops the run.
  const hanging = 'check:\n  command: ["sh", "-c", "cat times.json > \\"$GOVKIT_TEST_TIMES\\"; sleep 5"]\n  timeout: 1\n  ceiling: 2\n  file_limit: 150\n  level: growing\n';
  writeFileSync(join(repo, 'govkit.yaml'), hanging); commit(repo, 'a small trusted ceiling');
  writeFileSync(join(wt, 'govkit.yaml'), hanging); commit(wt, 'the same settings on the candidate');
  // The allowance would settle the 190 s measurement on its own; the hang still stops the check.
  assert.deepEqual(due(190, [permission()]), []);
  const dc = check(wt, {today: '2026-12-12'});
  assert.equal(dc.state, 'timed out');
  assert.ok(dc.flags.includes('project check timed out'));
  assert.ok(!dc.state.includes('passed'));
}));

const comparison = {before: {[NEW]: {seconds: 10, tests: 3}}, now: {[NEW]: {seconds: 11, tests: 3}}, changed: [NEW]};
test('timing: comparable measurements report the actual delta', () => {
  const cost = times.costAgainst(comparison);
  assert.equal(cost.seconds, 1);
  assert.equal(cost.comparable, true);
});
for (const [why, options] of [['baseline', {before: {}}], ['contention', {contention: 'another suite shared the CPU'}]]) {
  test(`timing: disclose ${why} instead of claiming a delta`, () => {
    const cost = times.costAgainst({...comparison, ...options});
    assert.equal(cost.comparable, false);
    assert.match(times.costLines(cost).join('\n'), new RegExp(why, 'i'));
    assert.equal(cost.seconds, null);
  });
}

test('timing: absent reporter data leaves only the measured whole-check comparison', () => inRepo(repo => {
  const wt = delivered(repo);
  declareOutput(wt, '', {exit: 0});
  const dc = check(wt, {tasks: [], clock: fakeClock(0, 37)});
  assert.deepEqual(dc.times, {total: 37, files: {}});
  assert.match(dc.project, /37 s.*360 s/s);
  assert.doesNotMatch(dc.project, /0 tests/);
}));

test('timing: two distinct runs of the same slow check give one warning with both measurements', () => inRepo(repo => {
  const wt = delivered(repo);
  declareOutput(wt, '', {exit: 0});
  const first = check(wt, {tasks: [], clock: fakeClock(0, 380)});
  const second = check(wt, {tasks: [], clock: fakeClock(0, 390)});
  assert.deepEqual([first.times.total, second.times.total], [380, 390]);
  assert.ok(times.groupWarnings, 'no consolidation of measured warnings');
  const warnings = times.groupWarnings([...first.ran, ...second.ran]);
  assert.equal(warnings.length, 1);
  assert.deepEqual(warnings[0].measurements.map(m => m.seconds), [380, 390]);
  assert.ok(warnings[0].cause.includes(first.ran[0].what));
}));
