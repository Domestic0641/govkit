// The mechanical delivery check (deliver.mjs): the proofs it runs, the files it compares, the draft it fills, and who reviews the delivery.
// On scratch repositories; no test starts a session.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {level as setLevel} from '../../govkit/bin/lib/level.mjs';
import {start, reviewedPlan} from '../../govkit/bin/lib/action.mjs';
import {recordNew, recordSubmit} from '../../govkit/bin/lib/record-cmd.mjs';
import {deliverCheck, deliverCheckCommand, needsFresh, commandsOf} from '../../govkit/bin/lib/deliver.mjs';
import {validateEntry, parseLedger} from '../../govkit/bin/lib/records.mjs';
import {git, inRepo, ctx, refused, fill, read, seed, approveIntent, PLAN, kitRoot, KIT, NOLAUNCH, route} from './fixtures.mjs';
import {openAndPlan, passPlanReview, execute, draftsIn} from './flow.mjs';

const T = {name: 'p1', label: 'plan p1'};
// A change delivered up to the delivery review, with `proof` as its Proof line; `level` is the plan's Review line.
function delivered(repo, {proof, level = 'check', files, differs, worker = 'w1 · test'} = {}) {
  seed(repo); approveIntent(repo);
  const plan = PLAN().replace(/^Proof: .*/m, `Proof: ${proof ?? '`test -f search.txt` shows the file'}`);
  const wt = openAndPlan(repo, {plan});
  passPlanReview(wt);
  if (level !== 'check') setLevel(ctx(wt), {name: 'p1', level, owner: 'ask for a fresh reviewer'});   // the owner's word, after the plan review
  execute(wt, 'p1', files, differs, worker);
  return wt;
}
const check = (wt, o = {}) => deliverCheck(wt, {name: 'p1', base: reviewedPlan(wt, T).commit, ...o});
const draftOf = wt => join(draftsIn(wt), 'plan-ledger.delivery-review.md');

test('commandsOf: backticked pieces with a space; a file name or a new: path is not a command', () => {
  assert.deepEqual(commandsOf('`npm test` passes; see `README.md` and `new: a/b.mjs` and `a.txt b.txt`; `node --test x.mjs` too'), ['npm test', 'node --test x.mjs']);
  assert.deepEqual(commandsOf('the tests pass'), []);
});

test('deliver-check: a passing proof, a failing one and a timed-out one are recorded with exit code and last lines; flags name them', () => inRepo(repo => {
  const wt = delivered(repo, {proof: "`echo hello world` shows it; `sh -c 'echo bad; exit 3'` must fail; `sleep 5` is slow"});
  const dc = check(wt, {limit: 0.3, project: false});
  assert.match(dc.proofs, /- task 1 · `echo hello world` · exit 0 · [\d.]+ s\n {4}hello world\n/);
  assert.match(dc.proofs, /· exit 3 · [\d.]+ s\n {4}bad\n/);
  assert.match(dc.proofs, /`sleep 5` · timed out after 0\.3 s/);
  assert.equal(dc.flags.join('; '), 'proof failed, task 1; proof timed out, task 1');
  assert.match(dc.text, /\nflags: proof failed, task 1; proof timed out, task 1\n$/);
  assert.match(dc.mech, /- Project check: not run \(--no-project-check\)/);
}));

test('deliver-check: a Proof with no command is an observation and a flag; a clean delivery ends with flags: none', () => inRepo(repo => {
  const wt = delivered(repo, {proof: 'the tests pass'});
  const dc = check(wt, {project: false});
  assert.match(dc.proofs, /- task 1 · observation: not run by the command · Proof: the tests pass/);
  assert.deepEqual(dc.flags, ['proof is an observation only, task 1']);
}));

test('deliver-check: an unplanned file, a step file that did not change and a differs entry; the plan folder is left out', () => inRepo(repo => {
  const wt = delivered(repo, {files: {'search.txt': 'a\n', 'extra.txt': 'b\n'}, differs: 'it also made extra.txt'});
  const dc = check(wt, {project: false});
  assert.match(dc.mech, /- Size: 2 files changed, \+2 -0 lines\n/);
  assert.match(dc.mech, /- Changed, and no step or Read line names it: extra\.txt\n/);
  assert.match(dc.mech, /- Named by a step, and not changed: README\.md\n/);
  assert.match(dc.mech, /- Evidence that differs from the task: task 1 \(entry \d+\): it also made extra\.txt\n/);
  assert.deepEqual(dc.flags, ['unplanned file (1)', 'differs from the task, task 1']);
}));

test('deliver-check: the project check runs in the worktree and is reported; a failure is a flag', () => inRepo(repo => {
  const wt = delivered(repo);
  writeFileSync(join(wt, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "echo checked; exit 1"]\n  timeout: 20\n');
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'declare a check');
  const dc = check(wt);
  assert.match(dc.mech, /- Project check: `sh -c echo checked; exit 1` failed \(exit 1\) · [\d.]+ s\n {4}checked\n/);
  assert.ok(dc.flags.includes('project check failed'));
  writeFileSync(join(wt, 'govkit.yaml'), 'check:\n  command: ["true"]\n');
  git(wt, 'commit', '-q', '-am', 'a passing one');
  assert.match(check(wt).mech, /- Project check: `true` passed · [\d.]+ s\n/);
  assert.match(check(wt, {project: false}).mech, /not run \(--no-project-check\)/);
}));

test('start delivery-review runs the check, prints it, fills the draft and stores it; a restart with nothing new keeps it', () => inRepo(repo => {
  const wt = delivered(repo);
  const out = start(ctx(wt), {action: 'delivery-review', name: 'p1'}).output;
  assert.match(out, /## Mechanical check\n\nTasks: all\./);
  assert.match(out, /\nflags: none\n/);
  const draft = read(draftOf(wt));
  assert.match(draft, /## Proofs run\n- task 1 · `test -f search\.txt` · exit 0 · [\d.]+ s\n {4}\(no output\)\n\n## Mechanical check\n- Size: 1 file changed, \+1 -0 lines\n[\s\S]*\nflags: none\n\n## /);
  const stored = JSON.parse(read(join(draftsIn(wt), '.start.json'))).deliverCheck;
  assert.equal(stored.head, git(wt, 'rev-parse', 'HEAD').trim());
  assert.equal(stored.flags.length, 0);
  // the two sections are written; what is left to the reviewer is its header and the judgment
  assert.deepEqual(validateEntry(kitRoot, parseLedger(draft).entries[0]).filter(m => /Proofs run|Mechanical check/.test(m)), []);
  writeFileSync(draftOf(wt), draft.replace('(no output)', '(no output) — edited'));
  start(ctx(wt), {action: 'delivery-review', name: 'p1'});
  assert.ok(read(draftOf(wt)).includes('— edited'), 'a kept draft is not made again');
}));

test('record new delivery-review writes Proofs run and Mechanical check itself, from the stored check or one it runs; the reviewer line is one plain line', () => inRepo(repo => {
  const wt = delivered(repo);
  start(ctx(wt), {action: 'delivery-review', name: 'p1'});
  rmSync(draftOf(wt));
  recordNew(ctx(wt), {name: 'p1', kind: 'delivery-review'});
  const draft = read(draftOf(wt));
  assert.match(draft, /## Proofs run\n- task 1 · `test -f search\.txt` · exit 0/);
  assert.match(draft, /## Mechanical check\n- Size: 1 file changed/);
  assert.match(draft, /^reviewer: same context · model unknown$/m);
  assert.match(recordSubmit(ctx(wt), {name: 'p1', kind: 'delivery-review'}).output, /^((?!Proofs run: missing)[\s\S])*$/);
}));

test('who reviews: a flag needs a fresh reviewer; the owner may say the planner reviews in context, and the entry records the words', () => inRepo(repo => {
  const wt = delivered(repo, {files: {'search.txt': 'a\n', 'extra.txt': 'b\n'}});
  start(ctx(wt), {action: 'delivery-review', name: 'p1'});
  fill(draftOf(wt));
  refused('needs-independent', () => route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed'}), 'stop');
  assert.throws(() => route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed'}), /the mechanical check flagged: unplanned file \(1\); this review is independent: run govkit hand p1 --unit delivery-review, or, if the owner says the planner may review it, route again with --owner/);
  route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed', owner: 'I read the flag; extra.txt is fine'});
  assert.match(git(wt, 'show', 'HEAD:plans/p1/ledger.md'), /\nreviewer: same context · model unknown · the owner said: I read the flag; extra\.txt is fine\n/);
}));

test('who reviews: no flag, small, nothing done in the planning session: the planning session reviews in context, whatever the plan review level', () => inRepo(repo => {
  const wt = delivered(repo, {level: 'review'});
  start(ctx(wt), {action: 'delivery-review', name: 'p1'});
  fill(draftOf(wt));
  assert.match(route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed'}).output, /^commit: /);
}));

test('a route with no mechanical check for this commit is refused', () => inRepo(repo => {
  const wt = delivered(repo);
  start(ctx(wt), {action: 'delivery-review', name: 'p1'});
  fill(draftOf(wt));
  const f = join(draftsIn(wt), '.start.json'), st = JSON.parse(read(f));
  delete st.deliverCheck; writeFileSync(f, JSON.stringify(st));
  refused('no-mechanical-check', () => route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed'}), 'retry-safe');
}));

test('who reviews: size over review.fresh_delivery_over_lines, a "this session" evidence and a flag ask for a fresh reviewer; a plan review level does not', () => inRepo(repo => {
  const at = () => git(repo, 'rev-parse', 'HEAD').trim(), start0 = at();
  writeFileSync(join(repo, 'f.txt'), Array.from({length: 30}, (_, i) => `l${i}\n`).join('')); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'thirty lines');
  const dc = flags => ({head: at(), flags}), ev = who => [{header: [{key: 'kind', value: 'evidence'}, {key: 'task', value: '1'}, {key: 'worker', value: who}]}];
  assert.deepEqual(needsFresh(repo, {name: 'p1', es: ev('w1 · model'), dc: dc([]), base: start0}), {fresh: false});
  assert.match(needsFresh(repo, {name: 'p1', es: ev('this session'), dc: dc([]), base: start0}).why, /carried out task 1 itself/);
  assert.match(needsFresh(repo, {name: 'p1', es: ev('w1'), dc: dc(['unplanned file (1)']), base: start0}).why, /flagged: unplanned file \(1\)/);
  writeFileSync(join(repo, 'govkit.yaml'), 'review:\n  fresh_delivery_over_lines: 10\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'small limit');
  assert.match(needsFresh(repo, {name: 'p1', es: [], dc: dc([]), base: start0}).why, /32 changed lines, over the 10/);
  assert.deepEqual(needsFresh(repo, {name: 'p1', es: [], dc: {head: start0, flags: []}, base: start0}), {missing: true}, 'a check of another commit is no check');
}));

test('the check is not run again on the same code: reused from the start, from the ledger, and not with --fresh; changed code runs again', () => inRepo(repo => {
  const wt = delivered(repo, {proof: '`echo one` shows it'});
  writeFileSync(join(wt, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "echo x >> ../../ran-count"]\n  timeout: 20\n'); git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'declare a check');
  const said = [], c = {...ctx(wt), say: l => said.push(l)};
  const out = start(c, {action: 'delivery-review', name: 'p1', full: true}).output;
  assert.match(said[0], /^running 1 proof and the project's check: up to 140 s$/);
  assert.match(out, /Mechanical check\n\nTasks: all\./);
  assert.match(out, /\nWho reviews: /);
  const first = JSON.parse(read(join(draftsIn(wt), '.start.json'))).deliverCheck;
  assert.equal(first.state, 'passed');
  assert.match(first.mech, new RegExp(`- Checked on: code ${first.code} · default branch [0-9a-f]{40} · project check passed`));
  // the plan's own records change, the code does not: the id stays
  git(wt, 'commit', '-q', '--allow-empty', '-m', 'nothing');
  said.length = 0;
  start(c, {action: 'delivery-review', name: 'p1'});
  assert.deepEqual(said, [], 'nothing ran');
  assert.match(deliverCheckCommand(c, {name: 'p1'}).output, /Reused: the code is unchanged since the check at/);
  assert.deepEqual(said, []);
  deliverCheckCommand(c, {name: 'p1', fresh: true});
  assert.match(said[0], /^running 1 proof and the project's check/);
  said.length = 0;
  writeFileSync(join(wt, 'search.txt'), 'changed\n'); git(wt, 'commit', '-q', '-am', 'change the code');
  deliverCheckCommand(c, {name: 'p1'});
  assert.match(said[0], /^running 1 proof and the project's check/);
}));

test('govkit deliver-check on the command line prints the check; it is stored only with a started delivery review', () => inRepo(repo => {
  const wt = delivered(repo);
  const run = (...a) => execFileSync('node', [KIT, 'deliver-check', 'p1', ...a], {cwd: wt, env: NOLAUNCH, encoding: 'utf8'});
  const out = run('--no-project-check', '--tasks', '1');
  assert.match(out, /^running 1 proof: up to 120 s\n# Mechanical delivery check: plan p1\n\nTasks: 1\. /);
  assert.match(out, /flags: none\n\n\(Not stored: no delivery review is started for this plan\.\)\n$/);
  start(ctx(wt), {action: 'delivery-review', name: 'p1'});
  assert.ok(!run('--timeout', '5').includes('Not stored'));
  assert.equal(JSON.parse(read(join(draftsIn(wt), '.start.json'))).deliverCheck.tasks, null);
  assert.throws(() => run('--tasks', 'x'), /--tasks takes task numbers/);
  assert.equal(deliverCheckCommand(ctx(wt), {name: 'p1', tasks: [1], limit: 5, project: false}).dc.tasks[0], 1);
}));
