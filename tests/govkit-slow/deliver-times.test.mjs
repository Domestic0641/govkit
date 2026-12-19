// The test times in the delivery check (deliver.mjs) and the delivery review's route (action.mjs): the lines, the findings, the follow-ups, the refusals and the times file.
// On the copied starting state; the project check is a command that writes a fixed times file.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, mkdirSync, rmSync, existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {start} from '../../govkit/bin/lib/action.mjs';
import {reviewedPlan} from '../../govkit/bin/lib/plan-state.mjs';
import {unsettled} from '../../govkit/bin/lib/test-times.mjs';
import {deliverCheck, deliverCheckCommand} from '../../govkit/bin/lib/deliver.mjs';
import {followUpsOf} from '../../govkit/bin/lib/follow-up-state.mjs';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';
import {git, inRepo, ctx, fill, read, seed, PLAN, approveIntent, built, route} from '../govkit/fixtures.mjs';
import {openAndPlan, passPlanReview, execute, draftsIn} from '../govkit/flow.mjs';

const T = {name: 'p1', label: 'plan p1'};
function buildDelivered(repo) {
  seed(repo); approveIntent(repo);
  const wt = openAndPlan(repo, {plan: PLAN().replace(/^Proof: .*/m, 'Proof: `test -f search.txt` shows the file')});
  passPlanReview(wt); execute(wt, 'p1');
  return wt;
}
const delivered = repo => built(repo, buildDelivered);
// Declares a project check that writes `files` ({relative path: [seconds, tests]}) to the file GOVKIT_TEST_TIMES names.
function declare(wt, files, {limit = 60, level = 'growing', total = 12} = {}) {
  const json = JSON.stringify({files: Object.fromEntries(Object.entries(files).map(([f, [seconds, tests]]) => [join(wt, f), {seconds, tests}]))});
  writeFileSync(join(wt, 'times.json'), json);
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '--allow-empty', '-m', 'declare measurements');
  // The check settings are read from the trusted default branch, never from the candidate: the fixture puts them there.
  const repo = git(wt, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim().replace(/\/\.git\/?$/, '');
  const limits = (limit ? `  file_limit: ${limit}\n` : '') + (level ? `  level: ${level}\n` : '');
  writeFileSync(join(repo, 'govkit.yaml'), `check:\n  command: ["sh", "-c", "cat times.json > \\"$GOVKIT_TEST_TIMES\\""]\n  timeout: 20\n${limits}`);
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '--allow-empty', '-m', 'declare a check');
}
const check = (wt, o = {}) => deliverCheck(wt, {name: 'p1', base: reviewedPlan(wt, T).commit, ...o});
const draftOf = wt => join(draftsIn(wt), 'plan-ledger.delivery-review.md');
const review = wt => { start(ctx(wt), {action: 'delivery-review', name: 'p1'}); fill(draftOf(wt), {extra: {summary: 'REVIEW-MARK'}}); };

test('the lines sit under the project check line; a new file over the limit is shown but is no finding line in the draft', () => inRepo(repo => {
  const wt = delivered(repo); declare(wt, {'search.txt': [90, 4], 'tests/a.test.mjs': [5, 3]});
  const dc = check(wt);
  assert.match(dc.mech, /- Project check: `sh -c [^\n]*` passed · [\d.]+ s\n {4}Time: [\d.]+ s in the run, against 20 s at growing; 7 tests\n {4}Test files over 60 s: search\.txt 90 s in the run \(new\)/);
  assert.deepEqual(dc.openLines, [], 'a slow new file blocks nothing');
  assert.equal(git(wt, 'status', '--porcelain').trim(), '', 'the worktree is left clean');
  start(ctx(wt), {action: 'delivery-review', name: 'p1'});
  assert.ok(!read(draftOf(wt)).includes('the test file `search.txt`'));
  assert.match(read(draftOf(wt)), /Test files over 60 s: search\.txt 90 s in the run \(new\)/);
}));

test('a file already accepted in the ledger is not raised again', () => inRepo(repo => {
  const wt = delivered(repo); declare(wt, {'search.txt': [90, 4]});
  const dc = check(wt);
  assert.equal(dc.over.length, 1);
  // an accepted line naming the file, as the ledger holds it, settles it
  const lines = [{status: 'accepted', text: 'the test file `search.txt` took 90 s · allowed: 85-95 s · scope: p1 · until: 2026-12-31 · why: measured · owner: "allow search.txt at 85-95 s for p1 through 2026-12-31"'}];
  assert.deepEqual(unsettled(dc.over, lines, {name: 'p1', today: '2026-12-12'}), []);
  assert.equal(unsettled(dc.over, [], {name: 'p1', today: '2026-12-12'}).length, 1);
}));

test('an old file over the limit gives one offered follow-up, and a second run none', () => inRepo(repo => {
  const wt = delivered(repo); declare(wt, {'tests/old.test.mjs': [80, 9]});
  const c = ctx(wt);
  assert.equal(check(wt).openLines.length, 0, 'an old file is no finding');
  start(c, {action: 'delivery-review', name: 'p1'});
  const mine = () => followUpsOf(repo).filter(f => f.summary.includes('tests/old.test.mjs'));
  assert.equal(mine().length, 1);
  start(c, {action: 'delivery-review', name: 'p1', fresh: true});
  assert.equal(mine().length, 1, 'not offered twice');
}));

test('no limit set: the project check line is as before; at Start there is no per-file line', () => inRepo(repo => {
  const wt = delivered(repo); declare(wt, {'search.txt': [90, 4]}, {limit: 0, level: null});
  assert.doesNotMatch(check(wt).mech, /Test files over|Time:/);
  declare(wt, {'search.txt': [90, 4]}, {level: 'start'});
  const mech = check(wt).mech;
  assert.match(mech, /Time: [\d.]+ s in the run, against 60 s at start/); assert.doesNotMatch(mech, /Test files over/);
}));

test('the route passed is taken with a new file over the limit and unsettled; one follow-up is offered, once; the times file is committed', () => inRepo(repo => {
  const wt = delivered(repo); declare(wt, {'search.txt': [90, 4]});
  review(wt);
  const mine = () => followUpsOf(repo).filter(f => f.summary.includes('search.txt'));
  assert.equal(mine().length, 1);
  assert.match(mine()[0].summary, /took 90 s in the run, over its 60 s limit/);
  route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed', owner: 'test: the planner reviews it'});
  const ledger = git(wt, 'show', 'HEAD:plans/p1/ledger.md');
  assert.ok(!ledger.includes('- [open] the test file `search.txt`'));
  const times = JSON.parse(git(wt, 'show', 'HEAD:plans/p1/test-times.json'));
  assert.deepEqual(Object.keys(times.files), ['search.txt']); assert.equal(times.files['search.txt'].seconds, 90); assert.equal(typeof times.total, 'number');
  assert.match(git(wt, 'show', '--stat', '--format=', 'HEAD'), /test-times\.json/);
  start(ctx(wt), {action: 'delivery-review', name: 'p1', fresh: true});
  assert.equal(mine().length, 1, 'not offered twice');
}));

test('a changed file over the limit is offered the same way, and passed is taken', () => inRepo(repo => {
  const wt = delivered(repo);
  writeFileSync(join(wt, 'README.md'), `${read(join(wt, 'README.md'))}\nmore\n`); git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'change a file');
  declare(wt, {'README.md': [90, 4]});
  review(wt);
  assert.equal(followUpsOf(repo).filter(f => f.summary.includes('README.md')).length, 1);
  route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed', owner: 'test: the planner reviews it'});
  assert.ok(!git(wt, 'show', 'HEAD:plans/p1/ledger.md').includes('- [open] the test file `README.md`'));
}));

test('a failed project check still fails with a slow file in it, and the route passed is refused', () => inRepo(repo => {
  const wt = delivered(repo); declare(wt, {'search.txt': [90, 4]});
  const top = git(wt, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim().replace(/\/\.git\/?$/, '');
  writeFileSync(join(top, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "cat times.json > \\"$GOVKIT_TEST_TIMES\\"; exit 1"]\n  timeout: 20\n  file_limit: 60\n  level: growing\n');
  git(top, 'add', '-A'); git(top, 'commit', '-q', '-m', 'a failing check');
  assert.equal(check(wt).state, 'failed');
  review(wt);
  assert.throws(() => route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed', owner: 'test: the planner reviews it'}));
}));

test('the route passed is taken once the file is under the limit; the times file holds empty files when the runner gave none', () => inRepo(repo => {
  const wt = delivered(repo); declare(wt, {'search.txt': [30, 4]});
  review(wt);
  route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed', owner: 'test: the planner reviews it'});
  assert.equal(JSON.parse(git(wt, 'show', 'HEAD:plans/p1/test-times.json')).files['search.txt'].seconds, 30);
}));

const owner = 'test: the planner reviews it';

test('three runs over the figure in a row offer one follow-up to move up a level, and a second run none', () => inRepo(repo => {
  const wt = delivered(repo);
  for (const n of ['a', 'b']) execMain(repo, n);   // the main checkout stays on the default branch
  // The check settings are read from the trusted default branch.
  writeFileSync(join(repo, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "echo {} > \\"$GOVKIT_TEST_TIMES\\""]\n  timeout: 20\n  start_limit: 1\n  file_limit: 60\n');
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '--allow-empty', '-m', 'declare a check');
  const mine = () => followUpsOf(repo).filter(f => f.summary.startsWith('Consider moving the project'));
  // a fake clock: each reading is 1.5 s after the last, so every run takes 1.5 s, over the 1 s figure, with no wait
  let ms = 0; const slowClock = {...ctx(wt), clock: () => (ms += 1500)};
  start(slowClock, {action: 'delivery-review', name: 'p1'});
  assert.equal(mine().length, 1);
  start(slowClock, {action: 'delivery-review', name: 'p1', fresh: true});
  assert.equal(mine().length, 1);
}));
function execMain(repo, n) {
  const dir = join(repo, 'plans', `old-${n}`); mkdirSync(dir, {recursive: true});
  writeFileSync(join(dir, 'test-times.json'), JSON.stringify({total: 50, files: {}}));
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', `times ${n}`);
}

// Simple work (all three ratings low): a slow new file warns and is offered, and `passed` is taken.
const PROOF = '`test -f search.txt` shows the file';
const RATED = (risk = 'middle') => PLAN().replace(/^Proof: .*/m, `Proof: ${PROOF}`).replace(/^Review: .*\nWhy: .*/m, `Risk: ${risk}: REASON-OF-RISK\nOpenness: low: one clear way\nReach: low: one file`)
  .replace('## Simpler alternatives considered', '## Parts affected\n\n- `README.md`: the find command is described · used by: readers\n- `new: search.txt`: the search file · used by: the find command\n- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n## Simpler alternatives considered').replaceAll('Where: here', 'Where: a worker');
test('on simple work the route passed is taken while a new file is over, and one follow-up is offered', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = openAndPlan(repo, {plan: RATED('low').replace(/## Executive summary\n\n- A sample\.\n\n/, '')});
  execute(wt); declare(wt, {'search.txt': [90, 4]});
  review(wt);
  assert.equal(followUpsOf(repo).filter(f => f.summary.includes('search.txt')).length, 1);
  assert.ok(route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed', owner}).output.length > 0);
}));

// ---- the times through the delivery route and a reused check (plan delivery-check-coordination, task 10): the reporter names
// the file where it actually ran, the ordinary route files that row, and verified reuse keeps it without a second invocation.
const startOf = wt => JSON.parse(readFileSync(join(draftsIn(wt), '.start.json'), 'utf8')).deliverCheck;
test('coordination: timing recovery — a row the snapshot reporter emitted is filed by the delivery route and kept through reuse', () => inRepo(repo => {
  const wt = delivered(repo);
  const common = git(wt, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim(), counter = join(common, 'coordination-runs');
  const top = common.replace(/\/\.git\/?$/, '');
  // The reporter is the project check itself, and it names the file where it ran: inside the check's snapshot, not the source worktree.
  writeFileSync(join(wt, 'report-times.mjs'), [
    "import {writeFileSync, appendFileSync} from 'node:fs';",
    "import {join} from 'node:path';",
    "if (process.env.GOVKIT_COORDINATION_COUNTER) appendFileSync(process.env.GOVKIT_COORDINATION_COUNTER, 'run\\n');",
    "writeFileSync(process.env.GOVKIT_TEST_TIMES, JSON.stringify({files: {[join(process.cwd(), 'search.txt')]: {seconds: 30, tests: 4}}}));",
  ].join('\n') + '\n');
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'a reporter that names the file it ran on');
  writeFileSync(join(top, 'govkit.yaml'), 'check:\n  command: ["node", "report-times.mjs"]\n  timeout: 20\n  file_limit: 60\n  level: growing\n');
  git(top, 'add', '-A'); git(top, 'commit', '-q', '--allow-empty', '-m', 'a check that reports its times');
  const runs = () => existsSync(counter) ? readFileSync(counter, 'utf8').split('\n').filter(Boolean).length : 0;
  const old = process.env.GOVKIT_COORDINATION_COUNTER;
  process.env.GOVKIT_COORDINATION_COUNTER = counter;
  try {
    const c = ctx(wt);
    // The ordinary delivery route: its start runs the one check, and that run measured the file it ran on.
    review(wt);
    const first = startOf(wt);
    assert.equal(first.state, 'passed', 'the check ran and passed');
    assert.equal(first.times.files['search.txt']?.seconds, 30, `the snapshot's own path is attributed to the project file: ${JSON.stringify(first.times.files)}`);
    assert.equal(runs(), 1, 'the check ran once');
    // Verified reuse: a check of the same code keeps the rows it measured, and does not invoke the check again.
    const again = deliverCheckCommand(c, {name: 'p1'}).dc;
    assert.equal(again.state, 'passed', `the terminal result is reused: ${again.state}`);
    assert.equal(runs(), 1, 'the check was not run again for the same inputs');
    assert.deepEqual(again.times, first.times, 'the rows it measured are kept as they were measured');
    // The route passed files the row it measured, beside the ledger.
    route(c, {action: 'delivery-review', name: 'p1', route: 'passed', owner: 'test: the planner reviews it'});
    const times = JSON.parse(git(wt, 'show', 'HEAD:plans/p1/test-times.json'));
    assert.equal(times.files['search.txt']?.seconds, 30, 'the route filed the measured row');
    assert.equal(typeof times.total, 'number');
  } finally {
    if (old === undefined) delete process.env.GOVKIT_COORDINATION_COUNTER; else process.env.GOVKIT_COORDINATION_COUNTER = old;
  }
  // Missing or unrelated same-run evidence stays unknown: no time is made up for a file the run did not report.
  inRepo(repo2 => {
    const bare = delivered(repo2);
    writeFileSync(join(bare, 'report-times.mjs'), ["import {writeFileSync} from 'node:fs';", "writeFileSync(process.env.GOVKIT_TEST_TIMES, JSON.stringify({files: {['/elsewhere/search.txt']: {seconds: 30, tests: 4}}}));"].join('\n') + '\n');
    git(bare, 'add', '-A'); git(bare, 'commit', '-q', '-m', 'a reporter from nowhere');
    const top2 = git(bare, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim().replace(/\/\.git\/?$/, '');
    writeFileSync(join(top2, 'govkit.yaml'), 'check:\n  command: ["node", "report-times.mjs"]\n  timeout: 20\n  file_limit: 60\n  level: growing\n');
    git(top2, 'add', '-A'); git(top2, 'commit', '-q', '--allow-empty', '-m', 'a check that reports elsewhere');
    const none = deliverCheck(bare, {name: 'p1', base: reviewedPlan(bare, T).commit});
    assert.deepEqual(none.times.files, {}, 'a row of no place this run wrote is not a time for this project');
  });
}));
