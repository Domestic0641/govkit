// The delivery check through a real repository (deliver.mjs): typed proof results, kept diagnostics, the time budget and the feature
// sets. A fake clock or runner stands in where time is read; no real long test.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {writeFileSync, mkdirSync, statSync, readFileSync, rmSync, existsSync, mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, dirname} from 'node:path';
import {deliverCheck, initiateCheck, reviewReadiness, checkCurrent, refreshStaleProofs, worktreeProof} from '../../govkit/bin/lib/deliver.mjs';
import {acceptanceReady} from '../../govkit/bin/lib/complete.mjs';
import {recordedLines, recordedCheck, fillDeliveryDraft} from '../../govkit/bin/lib/deliver-core.mjs';
import {advance, start} from '../../govkit/bin/lib/milestones.mjs';
import {readRun} from '../../govkit/bin/lib/verification-run.mjs';
import {evaluateChange} from '../../govkit/bin/lib/gate-snapshot.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {reviewedPlan} from '../../govkit/bin/lib/plan-state.mjs';
import {appendEntry, parseLedger} from '../../govkit/bin/lib/records.mjs';
import {git, inRepo, seed, approveIntent, PLAN, built} from './fixtures.mjs';
import {openAndPlan, passPlanReview, execute} from './flow.mjs';

const T = {name: 'p1', label: 'plan p1'};
const PROOF = '`test -f search.txt` shows the file';
const PLAN_WITH_REASON = (plan, file, why = 'test fixture') => `${plan}\n# Delivery\n\n## Loosened tests and rules\n- \`${file}\`: ${why}\n`;
function buildDelivered(repo, {proof = PROOF, second = null} = {}) {
  seed(repo);
  writeFileSync(join(repo, 'govkit.yaml'), `check:\n  command: ["sh", "check-fixture.sh"]\n  timeout: 360\n`);
  commit(repo, 'trusted fixture check');
  approveIntent(repo);
  const plan = PLAN_WITH_REASON(PLAN().replace(/^Proof: .*/m, `Proof: ${proof}`) + (second ? `\n### 2. Check the second outcome

Realizes: Notes can be searched
Read: none
Write: \`README.md\`
Verify: command
- 2.1 \`README.md\`: it stays described
Proof: ${second}
Where: here: second outcome fixture
` : ''), 'check-fixture.sh');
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
const fakeClock = (...seconds) => () => (seconds.shift() ?? 0) * 1000;
const tickClock = () => { let t = 0; return () => (t += 1) * 1000; };
const timedOutRunner = () => ({status: null, signal: 'SIGKILL', error: Object.assign(new Error('spawnSync ETIMEDOUT'), {code: 'ETIMEDOUT'})});

test('result: diagnostics are private, keep every failure the display caps, and say when they cannot be kept', () => inRepo(repo => {
  const wt = delivered(repo);
  {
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
  }
  {
    // A failing line far above the last lines of a long run is still shown.
    declareOutput(wt, `not ok 1 - an early failure\n${'# filler\n'.repeat(40)}`);
    assert.match(check(wt, {fresh: true}).project, /not ok 1 - an early failure/);
  }
  {
    const common = git(wt, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim();
    const dc = check(wt, {fresh: true});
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
  }
}));

test('result: explicit nonzero expected exit, expected output and per-task failure attribution', () => inRepo(repo => {
  const wt = delivered(repo, {
    proof: "`sh -c 'printf ok; exit 3'` exits 3 and prints `ok`",
    second: "`sh -c 'printf ok; exit 4'` exits 3 and prints `ok`",
  });
  const dc = check(wt, {project: false});
  const r1 = dc.proofResults.find(x => x.task === 1), r2 = dc.proofResults.find(x => x.task === 2);
  assert.deepEqual([r1.kind, r1.exit, r1.expectedExit, r1.expected, r1.verdict], ['command', 3, 3, 'ok', 'passed']);
  assert.deepEqual([r2.kind, r2.exit, r2.expectedExit, r2.expected, r2.verdict], ['command', 4, 3, 'ok', 'failed']);
  assert.ok(!dc.flags.includes('proof failed, task 1'));
  assert.ok(dc.flags.includes('proof failed, task 2'), 'a differing actual exit cannot pass and is attributed to task 2');
  const recorded = recordedCheck(parseLedger(appendEntry('# L\n', `entry: ?\nkind: delivery-review\nbase: ${dc.head}\n\n## Proofs run\n${dc.proofs}\n\n## Mechanical check\n${dc.mech}\n`)).entries[0]);
  const again = check(wt, {project: false, prior: [recorded]});
  assert.equal(again.proofResults.find(x => x.task === 1).verdict, 'passed');
  assert.equal(again.proofResults.find(x => x.task === 2).verdict, 'failed');
  assert.ok(!again.flags.includes('proof failed, task 1'));
  assert.ok(again.flags.includes('proof failed, task 2'));
}));

test('result: slow wrong output stays failed in the display and on reuse', () => inRepo(repo => {
  const wt = delivered(repo, {proof: "`sh -c 'printf wrong'` exits 0 and prints `right`"});
  const first = check(wt, {project: false, limit: 0.1, clock: tickClock()});
  assert.equal(first.proofResults[0].verdict, 'failed');
  assert.doesNotMatch(first.proofs, /passed · \d/);
  assert.deepEqual(first.ran, [], 'a wrong result is never a passing-time warning');
  assert.ok(first.flags.includes('proof failed, task 1'));
  const again = check(wt, {project: false, limit: 0.1, prior: [first], clock: tickClock()});
  assert.equal(again.proofResults[0].verdict, 'failed');
  assert.deepEqual(again.ran, []);
  assert.ok(again.flags.includes('proof failed, task 1'));
}));

// ---- where the check runs
const GIT_PROOF = '`git ls-files --error-unmatch search.txt` lists the file';
const checkScript = (wt, text) => { writeFileSync(join(wt, 'check-fixture.sh'), text); commit(wt, 'provide the candidate check'); };

test('place: a proof and a project check that use Git pass, on the committed code only', () => inRepo(repo => {
  const wt = delivered(repo, {proof: GIT_PROOF});
  checkScript(wt, 'git ls-files --error-unmatch search.txt && grep -q DELIVERED-FILE search.txt && test ! -e untracked.txt\n');
  writeFileSync(join(wt, 'search.txt'), 'UNSAVED\n'); writeFileSync(join(wt, 'untracked.txt'), 'x\n');
  const dc = check(wt);
  assert.deepEqual(dc.verdicts, {project: 'passed', tasks: {1: 'passed'}}, dc.text);
}));

test('place: no folder or worktree entry is left after a pass, a failure or a timeout', () => inRepo(repo => {
  const wt = delivered(repo), staleParent = mkdtempSync(join(tmpdir(), 'govkit-unmounted-')), stale = join(staleParent, 'wt');
  git(repo, 'worktree', 'add', '--detach', stale, 'HEAD');
  rmSync(staleParent, {recursive: true, force: true});
  const before = git(repo, 'worktree', 'list', '--porcelain').match(/^worktree .*$/gm);
  assert.ok(before.some(l => l.endsWith(`${stale}`)), 'unmounted worktree is registered');
  for (const [state, script, runner] of [['passed', 'exit 0\n', spawnSync], ['failed', 'exit 1\n', spawnSync], ['failed', 'rm .git; exit 1\n', spawnSync], ['timed out', 'exit 0 # stopped\n', timedOutRunner]]) {
    checkScript(wt, script);
    let place = null;
    const dc = check(wt, {spawn: (cmd, args, o) => { place = o.cwd; assert.ok(existsSync(place)); return runner(cmd, args, o); }});
    assert.equal(dc.state, state);
    assert.deepEqual([existsSync(place), existsSync(dirname(place))], [false, false], `${state}: ${place} is left`);
    assert.deepEqual(git(repo, 'worktree', 'list', '--porcelain').match(/^worktree .*$/gm), before, state);
  }
}));

test('place: a commit landing before the snapshot is made does not change the tested commit', () => inRepo(repo => {
  const wt = delivered(repo, {proof: GIT_PROOF});
  checkScript(wt, 'grep -q DELIVERED-FILE search.txt && ! grep -q LATER-COMMIT search.txt\n');
  const captured = git(wt, 'rev-parse', 'HEAD').trim();
  let moved = false;
  const dc = check(wt, {say: () => {
    if (moved) return;
    moved = true;
    writeFileSync(join(wt, 'search.txt'), 'LATER-COMMIT\n');
    commit(wt, 'commit during check');
  }});
  assert.equal(moved, true);
  assert.equal(dc.head, captured);
  assert.notEqual(git(wt, 'rev-parse', 'HEAD').trim(), captured);
  assert.deepEqual(dc.verdicts, {project: 'passed', tasks: {1: 'passed'}}, dc.text);
}));

test('place: installed packages load and leave the tree clean, and outlive the check', () => inRepo(repo => {
  const wt = delivered(repo), dep = join(repo, 'node_modules', 'dep');
  mkdirSync(dep, {recursive: true}); writeFileSync(join(dep, 'index.js'), 'module.exports = 1;\n');
  writeFileSync(join(wt, '.gitignore'), 'node_modules/\n');
  checkScript(wt, 'node -e "require(\'dep\')" && s=$(git status --porcelain) && echo "status: $s" && test -z "$s"\n');
  const dc = check(wt);
  assert.equal(dc.state, 'passed', dc.project);
  assert.ok(existsSync(join(dep, 'index.js')));
}));

// ---- timing
test('timing: within the budget only the time is said; over it the overrun reaches the ask and a reused check; a stop at the ceiling fails', () => inRepo(repo => {
  const wt = delivered(repo);
  {
    declareOutput(wt, '', {exit: 0});
    const dc = check(wt, {tasks: [], clock: fakeClock(0, 37)});
    assert.deepEqual(dc.times, {total: 37, files: {}});
    assert.match(dc.project, /passed · 37 s\n {4}Set everyday: 37 s, budget 360 s, last none$/);
  }
  {
    declareTimes(wt, {'tests/a.test.mjs': [390, 2]});
    const dc = check(wt, {tasks: [], clock: fakeClock(0, 400, 0, 400), fresh: true});
    assert.equal(dc.state, 'passed');
    const lines = /Over budget: the everyday run took 400 s, budget 360 s.*\n    Slowest: tests\/a\.test\.mjs 390 s/;
    assert.match(dc.mech, lines);
    assert.doesNotMatch(dc.mech, /Ran long/, 'the overrun is said once');
    assert.match(recordedLines([], dc.text), /\n- Over budget: .*\n- Slowest: tests\/a\.test\.mjs 390 s$/);
    assert.match(check(wt, {tasks: [], prior: [dc]}).mech, lines);
  }
  {
    const hanging = 'check:\n  command: ["sh", "-c", "true"]\n  timeout: 1\n  ceiling: 2\n';
    writeFileSync(join(repo, 'govkit.yaml'), hanging); commit(repo, 'a small trusted ceiling');
    const dc = check(wt, {spawn: timedOutRunner, fresh: true});
    assert.equal(dc.state, 'timed out');
    assert.ok(dc.flags.includes('project check timed out'));
  }
}));

test('the check reports the change from its own diff and its size over budget, and a reused check keeps the lines for review', () => inRepo(repo => {
  const wt = delivered(repo);
  {
    writeFileSync(join(wt, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "echo review: a duplicate"]\n  timeout: 60\n');
    commit(wt, 'check prints a line for review');
    git(repo, 'merge', '-q', '--ff-only', git(wt, 'rev-parse', 'HEAD').trim());
    writeFileSync(join(wt, 'b.mjs'), '// eslint-disable\n');
    writeFileSync(join(wt, 'plans/p1/change.md'), `${readFileSync(join(wt, 'plans/p1/change.md'), 'utf8')}\n- \`b.mjs\`: intentional silencing in fixture\n`);
    commit(wt, 'a silenced file');
    const dc = check(wt, {tasks: []});
    assert.match(dc.mech, /^- Size: 1 file changed · code \+1 -0 .*1 new, 0 removed/m);
    assert.match(dc.mech, /^- Rules loosened or changed: b\.mjs: silencing comments added 1$/m);
    assert.match(dc.mech, /\n    For review: a duplicate/);
    assert.match(check(wt, {tasks: [], prior: [dc]}).mech, /\n    For review: a duplicate/);
  }
  {
    mkdirSync(join(wt, 'govkit/bin'), {recursive: true});
    writeFileSync(join(wt, 'govkit/install-manifest.txt'), 'govkit/bin/big.mjs\n');
    writeFileSync(join(wt, 'govkit/bin/big.mjs'), '//\n'.repeat(10000));
    commit(wt, 'kit code over its budget');
    assert.match(check(wt, {tasks: []}).mech, /^- Code size: govkit\/bin\/ has \d+ lines; growth \+\d+, allowance /m);
  }
}));

test('the check reads moved test files from Git: a move with a dropped test is named once, a whole move is not, and a permanent skip is carried to acceptance', () => inRepo(repo => {
  const wt = delivered(repo);
  const one = n => `test('${n}', () => {\n  assert.equal('${n}', '${n}');\n});\n`;
  const put = (path, text) => { mkdirSync(dirname(join(wt, path)), {recursive: true}); writeFileSync(join(wt, path), text); };
  put('tests/whole.test.mjs', one('a') + one('b'));
  put('tests/part.test.mjs', one('c') + one('d') + one('e'));
  put('tests/stays.test.mjs', one('f'));
  commit(wt, 'tests before the move');
  git(repo, 'merge', '-q', '--ff-only', git(wt, 'rev-parse', 'HEAD').trim());
  mkdirSync(join(wt, 'tests/unit'));
  git(wt, 'mv', 'tests/whole.test.mjs', 'tests/unit/whole.test.mjs');
  git(wt, 'mv', 'tests/part.test.mjs', 'tests/unit/part.test.mjs');
  put('tests/unit/part.test.mjs', one('c') + one('d'));
  put('tests/stays.test.mjs', `${one('f')}// permanent: no release on Windows\ntest.skip('g', () => {});\n`);
  put('plans/p1/change.md', `${readFileSync(join(wt, 'plans/p1/change.md'), 'utf8')}\n- \`tests/part.test.mjs\`: gone: e is gone with what it protected\n`);
  commit(wt, 'move the tests');
  const dc = check(wt, {tasks: []});
  assert.match(dc.mech, /^- Tests removed or loosened: tests\/part\.test\.mjs \(file removed\): tests lost 1, changed 0, assertions lost outside tests 0$/m);
  assert.match(dc.mech, /^- Tests moved whole: 4 tests in 2 files, now in tests\/unit$/m);
  assert.match(recordedLines([], dc.text), /^- Permanent skips added: tests\/stays\.test\.mjs:5: no release on Windows$/m);
}));

test('feature sets run after a passing check, add their stop time to the run, and a failing one fails it', () => inRepo(repo => {
  const wt = delivered(repo);
  writeFileSync(join(repo, 'govkit.yaml'), 'check:\n  command: ["everyday"]\n  timeout: 10\n  feature:\n    command: ["feature"]\n    timeout: 100\n    sets:\n      tests/feature/a:\n        - search.txt\n'); commit(repo, 'a feature set');
  const ran = [], spawn = (cmd, args) => { ran.push([cmd, ...args].join(' ')); return {status: cmd === 'feature' ? 1 : 0}; };
  const dc = check(wt, {tasks: [], spawn});
  assert.deepEqual(ran, ['everyday', 'feature tests/feature/a']);
  assert.equal(readRun(wt, 'p1').ceiling, 880);
  assert.equal(dc.state, 'failed');
  assert.match(dc.project, /\n    Feature set `feature tests\/feature\/a` failed \(exit 1\)/);
}));

test('V4: feature set runs once when a task proof equals it, and the report names the set', () => inRepo(repo => {
  const wt = delivered(repo, {proof: '`feature tests/feature/a` exits 0'});
  writeFileSync(join(repo, 'govkit.yaml'), 'check:\n  command: ["everyday"]\n  timeout: 10\n  feature:\n    command: ["feature"]\n    timeout: 100\n    sets:\n      tests/feature/a:\n        - search.txt\n      none:\n        - other.txt\n');
  commit(repo, 'a feature set matching the proof');
  const ran = [], record = (cmd, args) => { const s = cmd === 'sh' && args[0] === '-c' ? args[1] : [cmd, ...args].join(' '); ran.push(s); return s; };
  const pass = check(wt, {spawn: (cmd, args) => { record(cmd, args); return {status: 0}; }});
  assert.deepEqual(ran, ['everyday', 'feature tests/feature/a']);
  assert.equal(pass.state, 'passed');
  assert.equal(pass.reused, false);
  assert.match(pass.proofs, /^- task 1 · `feature tests\/feature\/a` · passed · covered by `feature tests\/feature\/a`$/m);

  ran.length = 0;
  const fail = check(wt, {spawn: (cmd, args) => { const s = record(cmd, args); return {status: s === 'feature tests/feature/a' ? 1 : 0}; }});
  assert.deepEqual(ran, ['everyday', 'feature tests/feature/a', 'feature tests/feature/a']);
  assert.equal(fail.state, 'failed');
  assert.equal(fail.verdicts.tasks[1], 'failed');

  // Finding 31.1: reused passing check that ran no set, then main merged retaining the tree so the set is now due.
  inRepo(repo2 => {
    const wt2 = delivered(repo2, {proof: '`feature tests/feature/a` exits 0'});
    const yaml = 'check:\n  command: ["everyday"]\n  timeout: 10\n  feature:\n    command: ["feature"]\n    timeout: 100\n    sets:\n      tests/feature/a:\n        - trigger.txt\n      none:\n        - search.txt\n        - govkit.yaml\n';
    writeFileSync(join(repo2, 'govkit.yaml'), yaml);
    writeFileSync(join(repo2, 'trigger.txt'), 'from-main\n');
    commit(repo2, 'feature set triggered after merge');
    writeFileSync(join(wt2, 'govkit.yaml'), yaml);
    const ch = join(wt2, 'plans/p1/change.md');
    writeFileSync(ch, readFileSync(ch, 'utf8') + '- `govkit.yaml`: test fixture\n');
    commit(wt2, 'match main govkit.yaml');
    ran.length = 0;
    const priorPass = check(wt2, {tasks: [], spawn: (cmd, args) => { record(cmd, args); return {status: 0}; }});
    assert.deepEqual(ran, ['everyday']);
    assert.equal(priorPass.state, 'passed');
    git(wt2, 'merge', '-s', 'ours', '--no-edit', 'main');
    ran.length = 0;
    const reused = check(wt2, {prior: [priorPass], spawn: (cmd, args) => { const s = record(cmd, args); return {status: s === 'feature tests/feature/a' ? 1 : 0}; }});
    assert.deepEqual(ran, ['feature tests/feature/a']);
    assert.equal(reused.state, 'passed');
    assert.equal(reused.verdicts.tasks[1], 'failed');
  });
}));

test('multi-command proof keeps order when its first command equals a due feature set', () => inRepo(repo => {
  const wt = delivered(repo, {proof: '`sh verify.sh` exits 0; `touch ready` exits 0'});
  writeFileSync(join(repo, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "true"]\n  timeout: 10\n  feature:\n    command: ["sh"]\n    timeout: 100\n    sets:\n      verify.sh:\n        - search.txt\n');
  commit(repo, 'trusted verify set');
  writeFileSync(join(wt, 'verify.sh'), 'test ! -e ready\n');
  commit(wt, 'ordered proof fixture');
  const ran = [];
  const dc = check(wt, {spawn: (cmd, args) => { ran.push(cmd === 'sh' && args[0] === '-c' ? args[1] : [cmd, ...args].join(' ')); return {status: 0}; }});
  assert.deepEqual(ran, ['sh verify.sh', 'touch ready', 'true', 'sh verify.sh']);
  assert.equal(dc.verdicts.tasks[1], 'passed');
  assert.equal(dc.state, 'passed');
}));

test('acceptance after a correction: a task the last review did not re-check counts only by a full check of this code', () => inRepo(repo => {
  const wt = delivered(repo, {second: '`test ! -f broken.txt` stays whole'}), ledger = join(wt, 'plans/p1/ledger.md');
  declareOutput(wt, '', {exit: 0});
  const add = entry => { writeFileSync(ledger, appendEntry(readFileSync(ledger, 'utf8'), entry)); commit(wt, 'a ledger entry'); };
  const review = (route, dc) => add(`entry: ?\nkind: delivery-review\nroute: ${route}\nbase: ${dc.head}\n\n## Proofs run\n${dc.proofs}\n\n## Mechanical check\n${dc.mech}\n`);
  const proofs = () => evaluateChange({repo: wt}, {t: T, plan: parsePlan(readFileSync(join(wt, 'plans/p1/change.md'), 'utf8')), tip: git(wt, 'rev-parse', 'HEAD').trim(), defRef: 'refs/heads/main',
    ledger: parseLedger(readFileSync(ledger, 'utf8')).entries}).snapshot.taskProofs.map(p => p.status);
  review('findings', initiateCheck(wt, T).dc);
  add('entry: ?\nkind: evidence\ntask: 1\noutcome: done\n');
  const partial = initiateCheck(wt, T).dc;
  assert.deepEqual(partial.tasks, [1]);
  // The check of a corrected delivery counts as current, so the review follows it.
  const ready = reviewReadiness(wt, T);
  assert.equal(ready.ready, true, ready.why);
  assert.equal(checkCurrent(wt, {name: 'p1', base: reviewedPlan(wt, T).commit, dc: ready.dc}), true);
  review('passed', partial);
  assert.deepEqual(proofs(), ['passed', 'missing'], 'the last review recorded task 1 only');
  assert.equal(initiateCheck(wt, T).dc.tasks, null, 'with no correction since, the check covers every task');
  assert.deepEqual(proofs(), ['passed', 'passed']);
  writeFileSync(join(wt, 'broken.txt'), 'x\n');
  commit(wt, 'break task 2');
  assert.notEqual(proofs()[1], 'passed', 'a full check of older code does not count');
  initiateCheck(wt, T);
  assert.equal(proofs()[1], 'failed');
}));

test('V11: a session delivery-review draft gets the ready check; one that holds a check or is a taken-in reviewer draft stays as written', () => inRepo(repo => {
  const wt = delivered(repo), ledgerPath = join(wt, 'plans/p1/ledger.md');
  declareOutput(wt, '', {exit: 0});
  const checked = initiateCheck(wt, T, {stored: true});
  assert.equal(checked.state, 'passed');
  const draftDirPath = join(wt, '.govkit', 'drafts', 'plan-p1'), draftPath = join(draftDirPath, 'plan-ledger.delivery-review.md');
  const c = {repo: wt, cwd: wt, env: {...process.env, GOVKIT_SESSION: 's1'}, kitRoot: join(import.meta.dirname, '..', '..', 'govkit')};

  // 1) Taken-in independent reviewer draft lacking check sections is never filled or changed.
  const revDraft = `entry: ?\nkind: delivery-review\nrecord: plan-ledger\nplan: p1\naction: delivery-review\nroute: passed\ndate: 2026-12-28\nsession: s1\nreviewer: independent · test-model\nbase: ${checked.dc.head}\nsummary: reviewed independently\n\n## Proofs run\nreviewer kept this\n\n## Mechanical check\nreviewer kept this too\n\n## Findings\nnone\n`;
  assert.equal(fillDeliveryDraft(revDraft, checked.dc, {inDrafts: true}), revDraft);
  assert.equal(fillDeliveryDraft(revDraft, checked.dc, {inDrafts: false}), revDraft);

  // 2) Session-written draft that already holds a recorded check is left as written.
  const already = `entry: ?\nkind: delivery-review\nrecord: plan-ledger\nplan: p1\naction: delivery-review\nroute: passed\ndate: 2026-12-28\nsession: s1\nbase: ${checked.dc.head}\nsummary: already filled\n\n## Proofs run\ncustom proofs\n\n## Mechanical check\n- Checked on: code ${checked.dc.code} · default branch ${checked.dc.onto} · project check passed\n\n## Findings\nnone\n`;
  assert.equal(fillDeliveryDraft(already, checked.dc, {inDrafts: true}), already);

  // 3) Session-written draft lacking a recorded check is filled with the ready check when filed by advance.
  start(c, {action: 'delivery-review', name: 'p1'});
  const sessionDraft = `entry: ?\nkind: delivery-review\nrecord: plan-ledger\nplan: p1\naction: delivery-review\nroute: passed\ndate: 2026-12-28\nsession: s1\nauthority: test\nreviewer: planner · test\nbase: ${checked.dc.head}\nsummary: session review\n\n## Proofs run\nnot yet filled\n\n## Mechanical check\nnot yet filled\n\n## Checked\nchecked\n\n## Judgment\npassed\n\n## Findings\nnone\n`;
  writeFileSync(draftPath, sessionDraft);
  assert.match(advance(c, 'p1').output, /Recorded delivery-review \(passed\)/);
  const filed = parseLedger(readFileSync(ledgerPath, 'utf8')).entries.findLast(e => e.header.some(h => h.key === 'kind' && h.value === 'delivery-review'));
  const rec = recordedCheck(filed);
  assert.ok(rec, 'filed session delivery review should hold the recorded check');
  assert.equal(rec.code, checked.dc.code);
  assert.match(rec.proofs, /task 1/);
}));

test('V2: refreshStaleProofs stops on a stale finished task whose proof now fails while skipping a fresh finished task', () => inRepo(repo => {
  const wt = delivered(repo, {
    proof: '`grep -q KEEP README.md` checks shared fixture',
    second: '`test -f README.md` checks README',
  });
  const ledger = join(wt, 'plans/p1/ledger.md');
  writeFileSync(join(wt, 'README.md'), 'KEEP\n');
  commit(wt, 'task 2 keeps README valid');
  writeFileSync(ledger, appendEntry(readFileSync(ledger, 'utf8'), 'entry: ?\nkind: evidence\ntask: 2\noutcome: done\n'));
  commit(wt, 'task 2 done');

  const ran = [];
  const spy = (r, o) => { ran.push(o.assignment.task); return worktreeProof(r, o); };
  const ok = refreshStaleProofs(wt, 'p1', {runProof: spy});
  assert.deepEqual(ok, {ok: true});
  assert.deepEqual(ran, [1], 'only task 1 whose code moved in task 2 file is refreshed; task 2 at HEAD is skipped');

  // Task 2 edits its own file in a way that breaks task 1's proof; task 2 is committed done at HEAD.
  writeFileSync(join(wt, 'README.md'), 'BROKEN\n');
  writeFileSync(ledger, appendEntry(readFileSync(ledger, 'utf8'), 'entry: ?\nkind: evidence\ntask: 2\noutcome: done\n'));
  commit(wt, 'task 2 breaks task 1 proof');

  ran.length = 0;
  const fail = refreshStaleProofs(wt, 'p1', {runProof: spy});
  assert.equal(fail.ok, false);
  assert.equal(fail.failedTask, 1);
  assert.equal(fail.verdict, 'failed');
  assert.match(fail.finding, /stale proof refresh failed for task 1: failed/);
  assert.deepEqual(ran, [1]);
}));

test('V2: deliverCheck refuses a test-code fix proof when no test file changed since the last standing review', () => inRepo(repo => {
  const wt = delivered(repo);
  const ledger = join(wt, 'plans/p1/ledger.md'), head = git(wt, 'rev-parse', 'HEAD').trim();
  const review = `entry: ?\nkind: delivery-review\nrecord: plan-ledger\nplan: p1\naction: delivery-review\nroute: findings\ndate: 2026-12-28\nsession: s\nauthority: none\nbase: ${head}\nsummary: review\nreviewer: independent\n\n## Findings\n- [corrected] agreed: fix test · in use: bad · instead: fix\n`;
  writeFileSync(ledger, appendEntry(readFileSync(ledger, 'utf8'), review));
  const revNum = parseLedger(readFileSync(ledger, 'utf8')).entries.at(-1).number;
  const changePath = join(wt, 'plans/p1/change.md');
  writeFileSync(changePath, `${readFileSync(changePath, 'utf8')}\n## Proof of fixes\n- ${revNum}.1: test-code: \`true\` · checked branch\n`);
  commit(wt, 'add test-code fix proof without test file change');

  assert.throws(
    () => check(wt, {project: false}),
    /uses test-code: but no test file changed since the last standing delivery review/,
  );

  // Changing a test file since the standing review satisfies changedSinceReview.
  mkdirSync(join(wt, 'tests'), {recursive: true});
  writeFileSync(join(wt, 'tests/added.test.mjs'), "import {test} from 'node:test';\ntest('ok', () => {});\n");
  commit(wt, 'add test file for fix proof');
  const dc = check(wt, {project: false});
  assert.equal(dc.verdicts.tasks[1], 'passed');
  assert.match(dc.mech, new RegExp(`- Fix proof: ${revNum}\\.1 · test code · \`true\` · passed`));
}));

// ---- V3: over-budget feature sets, retry, quiet fresh run, justification and no-feature-set project
function buildFeatureRepo(repo, {overbudgetNote = '', withFeature = true} = {}) {
  seed(repo);
  const yaml = withFeature
    ? 'check:\n  command: ["sh", "check-fixture.sh"]\n  timeout: 60\n  feature:\n    command: ["sh", "feature-fixture.sh"]\n    timeout: 10\n    sets:\n      tests/feature/a:\n        - search.txt\n'
    : 'check:\n  command: ["sh", "check-fixture.sh"]\n  timeout: 60\n';
  writeFileSync(join(repo, 'govkit.yaml'), yaml);
  writeFileSync(join(repo, 'check-fixture.sh'), 'exit 0\n');
  if (withFeature) {
    const times = JSON.stringify({files: {'tests/feature/a.test.mjs': {seconds: 15.2, tests: 1}}, slowest: [{name: 'slow case', file: 'tests/feature/a.test.mjs', seconds: 15.2}]});
    writeFileSync(join(repo, 'times.json'), times);
    writeFileSync(join(repo, 'feature-fixture.sh'), 'cat times.json > "$GOVKIT_TEST_TIMES"; exit 0\n');
  }
  commit(repo, 'trusted feature check fixture');
  approveIntent(repo);
  const del = overbudgetNote
    ? `\n# Delivery\n\n## Over-budget sets\n- \`tests/feature/a\`: ${overbudgetNote}\n`
    : '';
  const wt = openAndPlan(repo, {plan: PLAN().replace(/^Proof: .*/m, `Proof: ${PROOF}`) + del});
  passPlanReview(wt);
  execute(wt, 'p1');
  return wt;
}
const ctxWith = (wt, everyday = 1, ...feat) => ({
  repo: wt, cwd: wt, env: {...process.env, GOVKIT_SESSION: 's1'},
  kitRoot: join(import.meta.dirname, '..', '..', 'govkit'),
  // First two ticks belong to task 1's proof command; subsequent pairs time everyday and each feature run/retry.
  clock: fakeClock(0, 0, 0, everyday, ...feat.flatMap(s => [0, s])),
});
const filePassingReview = (wt, dc) => {
  const ledger = join(wt, 'plans/p1/ledger.md');
  const entry = `entry: ?\nkind: delivery-review\nrecord: plan-ledger\nplan: p1\naction: delivery-review\nroute: passed\ndate: 2026-12-31\nsession: s1\nreviewer: independent · test\nbase: ${dc.head}\nsummary: passed\n\n## Proofs run\n${dc.proofs}\n\n## Mechanical check\n${dc.mech}\n\n## Findings\nnone\n`;
  writeFileSync(ledger, appendEntry(readFileSync(ledger, 'utf8'), entry));
  git(wt, 'add', '-A');
  git(wt, 'commit', '-q', '-m', 'delivery-review: passed (plan p1)\n\nGovkit-Action: delivery-review\nGovkit-Route: passed\nGovkit-Target: plan p1\n');
};

test('V3: unjustified feature overrun stops acceptance naming slowest tests; quiet same-code fresh run lifts stop and updates ask; different code lifts nothing', () => inRepo(repo => {
  const wt = built(repo, buildFeatureRepo);
  const busy = initiateCheck(wt, T, {ctx: ctxWith(wt, 1, 15, 15), stored: true});
  assert.equal(busy.state, 'passed');
  assert.match(busy.dc.mech, /Set tests\/feature\/a: 15 s, budget 10 s/);
  assert.match(busy.dc.mech, /Slowest: tests\/feature\/a\.test\.mjs · slow case 15\.2 s/);
  filePassingReview(wt, busy.dc);

  const blocked = acceptanceReady(ctxWith(wt), {t: T, owner: 'yes'});
  assert.ok(blocked.problems.some(p => /`tests\/feature\/a` took 15 s, budget 10 s/.test(p) && /slow case 15\.2 s/.test(p)), blocked.problems.join('\n'));
  assert.throws(() => advance(ctxWith(wt), 'p1', {owner: 'yes'}), /over budget without justification/);

  // Quiet fresh run on the same code lifts the stop and updates the ask timing lines.
  const quiet = initiateCheck(wt, T, {ctx: ctxWith(wt, 1, 5), fresh: true, stored: true});
  assert.equal(quiet.state, 'passed');
  const lifted = acceptanceReady(ctxWith(wt), {t: T, owner: 'yes'});
  assert.deepEqual(lifted.problems, []);
  assert.match(lifted.ask, /Set tests\/feature\/a: 5 s, budget 10 s/);
  assert.doesNotMatch(lifted.ask, /Set tests\/feature\/a: 15 s/);

  // A quiet run on a merged tip (different code from the old busy review) lifts the stop and updates the ask.
  writeFileSync(join(repo, 'main-1.txt'), 'from main 1\n');
  commit(repo, 'advance main 1');
  git(wt, 'merge', '--no-edit', 'main');
  const other = initiateCheck(wt, T, {ctx: ctxWith(wt, 1, 5), fresh: true, stored: true});
  assert.notEqual(other.dc.code, busy.dc.code);
  const liftedOther = acceptanceReady(ctxWith(wt), {t: T, owner: 'yes'});
  assert.deepEqual(liftedOther.problems, [], 'current full run on tip code overrides old busy review');
  assert.match(liftedOther.ask, /Set tests\/feature\/a: 5 s, budget 10 s/);
  assert.doesNotMatch(liftedOther.ask, /Set tests\/feature\/a: 15 s/);

  // Other direction: a quiet review on old code does NOT hide an over-budget current full run on the merged tip.
  writeFileSync(join(repo, 'main-2.txt'), 'from main 2\n');
  commit(repo, 'advance main 2');
  git(wt, 'merge', '--no-edit', 'main');
  const busyMerged = initiateCheck(wt, T, {ctx: ctxWith(wt, 1, 15, 15), fresh: true, stored: true});
  assert.notEqual(busyMerged.dc.code, other.dc.code);
  const blockedMerged = acceptanceReady(ctxWith(wt), {t: T, owner: 'yes'});
  assert.ok(blockedMerged.problems.some(p => /`tests\/feature\/a` took 15 s, budget 10 s/.test(p)), 'over-budget current run on merged tip must stop acceptance');
  assert.match(blockedMerged.ask, /Set tests\/feature\/a: 15 s, budget 10 s/);
}));

test('V1: first run over budget that passes and second run that fails counts as failed through deliverCheck', () => inRepo(repo => {
  const wt = built(repo, buildFeatureRepo);
  let featCalls = 0;
  const spawn = (cmd, args) => cmd === 'sh' && args[0] === 'feature-fixture.sh'
    ? (++featCalls === 1 ? {status: 0, stdout: '', stderr: ''} : {status: 1, stdout: 'retry failed\n', stderr: ''})
    : {status: 0, stdout: '', stderr: ''};
  const dc = check(wt, {tasks: [], spawn, clock: fakeClock(0, 1, 0, 15, 0, 5)});
  assert.equal(featCalls, 2, 'over-budget passing set must be retried once');
  assert.equal(dc.state, 'failed', 'failing retry must fail the set');
  assert.match(dc.project, /Feature set `sh feature-fixture\.sh tests\/feature\/a` failed \(exit 1\)/);
}));

test('V2/V3: justified overrun stops auto-merge on an all-low change until the owner accepts', () => inRepo(repo => {
  const wt = built(repo, r => {
    seed(r);
    writeFileSync(join(r, 'govkit.yaml'), 'check:\n  command: ["sh", "check-fixture.sh"]\n  timeout: 60\n  feature:\n    command: ["sh", "feature-fixture.sh"]\n    timeout: 10\n    sets:\n      tests/feature/a:\n        - search.txt\n');
    writeFileSync(join(r, 'check-fixture.sh'), 'exit 0\n');
    writeFileSync(join(r, 'times.json'), JSON.stringify({files: {'tests/feature/a.test.mjs': {seconds: 15.2, tests: 1}}, slowest: [{name: 'slow case', file: 'tests/feature/a.test.mjs', seconds: 15.2}]}));
    writeFileSync(join(r, 'feature-fixture.sh'), 'cat times.json > "$GOVKIT_TEST_TIMES"; exit 0\n');
    commit(r, 'trusted feature check fixture');
    const lowPlan = `${PLAN().replace(/^Openness: .*/m, 'Openness: low: clear').replace(/^Proof: .*/m, `Proof: ${PROOF}`).replace(/## Capability deltas[\s\S]*?(?=\n# Plan)/, '## Capability deltas\n### Capability: notes\nNo requirement changes.\n')}\n# Delivery\n\n## Over-budget sets\n- \`tests/feature/a\`: unavoidable integration fixture\n`;
    approveIntent(r, {noChange: true});
    const w = openAndPlan(r, {plan: lowPlan}); execute(w, 'p1'); return w;
  });
  filePassingReview(wt, initiateCheck(wt, T, {ctx: ctxWith(wt, 1, 15, 15), stored: true}).dc);
  assert.equal(acceptanceReady(ctxWith(wt), {t: T, owner: ''}).ev.verdict.milestones.accepted.mode, 'auto-merge');
  const mainBefore = git(repo, 'rev-parse', 'main').trim();
  assert.throws(() => advance(ctxWith(wt), 'p1'), /cannot auto-merge/);
  assert.equal(git(repo, 'rev-parse', 'main').trim(), mainBefore, 'nothing merged without owner yes');
  assert.match(advance(ctxWith(wt), 'p1', {owner: 'accepted over budget'}).output, /merged:/);
}));

test('V3: justified overrun is shown explicitly and accepted in one advance --owner; within budget, retry-within-budget, and no-feature-set projects stop nothing', () => {
  inRepo(repo => {
    const wt = built(repo, r => buildFeatureRepo(r, {overbudgetNote: 'unavoidable integration fixture'}));
    const over = initiateCheck(wt, T, {ctx: ctxWith(wt, 1, 15, 15), stored: true});
    filePassingReview(wt, over.dc);
    const ready = acceptanceReady(ctxWith(wt), {t: T, owner: ''});
    assert.deepEqual(ready.problems, []);
    assert.match(ready.ask, /### Over-budget test sets\n\n- `tests\/feature\/a`: 15 s, budget 10 s — unavoidable integration fixture/);
    const done = advance(ctxWith(wt), 'p1', {owner: 'accepted over budget'});
    assert.match(done.output, /merged:/);
  });
  inRepo(repo => {
    const wt = built(repo, buildFeatureRepo);
    const ok = initiateCheck(wt, T, {ctx: ctxWith(wt, 1, 5), stored: true});
    filePassingReview(wt, ok.dc);
    assert.deepEqual(acceptanceReady(ctxWith(wt), {t: T, owner: 'yes'}).problems, []);
    assert.doesNotMatch(ok.dc.mech, /Over budget:/);
  });
  inRepo(repo => {
    const wt = built(repo, buildFeatureRepo);
    // First feature run is 15 s (over 10 s budget), retry is 5 s (within budget): stops nothing.
    const retried = initiateCheck(wt, T, {ctx: ctxWith(wt, 1, 15, 5), stored: true});
    assert.match(retried.dc.mech, /Set tests\/feature\/a: 5 s, budget 10 s/);
    assert.doesNotMatch(retried.dc.mech, /Over budget:/);
    filePassingReview(wt, retried.dc);
    assert.deepEqual(acceptanceReady(ctxWith(wt), {t: T, owner: 'yes'}).problems, []);
  });
  inRepo(repo => {
    const wt = built(repo, r => buildFeatureRepo(r, {withFeature: false}));
    const plain = initiateCheck(wt, T, {ctx: ctxWith(wt, 5), stored: true});
    filePassingReview(wt, plain.dc);
    const ready = acceptanceReady(ctxWith(wt), {t: T, owner: 'yes'});
    assert.deepEqual(ready.problems, []);
    assert.doesNotMatch(ready.ask, /Feature set|Over-budget test sets/);
  });
});
