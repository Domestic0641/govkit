// The mechanical delivery check (deliver.mjs): the proofs it runs, the files it compares, the draft it fills, and who reviews the delivery.
// On scratch repositories; no test starts a session.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, readFileSync, rmSync, mkdirSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {execFileSync, spawn, spawnSync} from 'node:child_process';
import {withCheckLock} from '../../govkit/bin/lib/check-lock.mjs';
import {followUpsOf} from '../../govkit/bin/lib/follow-up.mjs';
import {level as setLevel} from '../../govkit/bin/lib/level.mjs';
import {start, reviewedPlan} from '../../govkit/bin/lib/action.mjs';
import {recordNew, recordSubmit} from '../../govkit/bin/lib/record-cmd.mjs';
import {codeId, codeTree} from '../../govkit/bin/lib/git-store.mjs';
import {BEGIN, END} from '../../govkit/bin/lib/install.mjs';
import {next} from '../../govkit/bin/lib/action.mjs';
import {changedLines, deliverCheck, deliverCheckCommand, backgroundCheck, needsFresh, filesSince, deliveredTasks, reviewBase} from '../../govkit/bin/lib/deliver.mjs';
import {whoReviews, reuseSentence, mechanicalCheck, mechanicalCheckDocument, verdictFlag, freshDecision, chooseProof, expectedMatches, proofCoveredByCheck, kept, proofsByTask, verdictsOfMech, sameInputs, scopeOf, sameScope, checkWakeDelay} from '../../govkit/bin/lib/deliver-core.mjs';
import {commandsOf, commandsFor} from '../../govkit/bin/lib/proof-results.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {begin as beginRun, readRun} from '../../govkit/bin/lib/verification-run.mjs';
import {validateEntry, parseLedger, appendEntry} from '../../govkit/bin/lib/records.mjs';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';
import {git, inRepo, ctx, refused, fill, read, seed, PURPOSE, approveIntent, PLAN, kitRoot, KIT, NOLAUNCH, route, built} from './fixtures.mjs';
import {openAndPlan, passPlanReview, execute, draftsIn} from './flow.mjs';

const T = {name: 'p1', label: 'plan p1'};
// A change delivered up to the delivery review, with `proof` as its Proof line; `level` is the plan's Review line.
function buildDelivered(repo, {proof, level = 'check', files, differs, worker = 'w1 · test'} = {}) {
  seed(repo); approveIntent(repo);
  const plan = PLAN().replace(/^Proof: .*/m, `Proof: ${proof ?? '`test -f search.txt` shows the file'}`);
  const wt = openAndPlan(repo, {plan});
  passPlanReview(wt);
  if (level !== 'check') setLevel(ctx(wt), {name: 'p1', level, owner: 'ask for a fresh reviewer'});   // the owner's word, after the plan review
  execute(wt, 'p1', files, differs, worker);
  return wt;
}
// Copied from a built state (its arguments are plain data).
const delivered = (repo, o = {}) => built(repo, buildDelivered, o);
const check = (wt, o = {}) => deliverCheck(wt, {name: 'p1', base: reviewedPlan(wt, T).commit, ...o});
const draftOf = wt => join(draftsIn(wt), 'plan-ledger.delivery-review.md');

test('commandsOf: backticked pieces with a space; a file name or a new: path is not a command', () => {
  assert.deepEqual(commandsOf('`npm test` passes; see `README.md` and `new: a/b.mjs` and `a.txt b.txt`; `node --test x.mjs` too'), ['npm test', 'node --test x.mjs']);
  assert.deepEqual(commandsOf('the tests pass'), []);
  assert.deepEqual(commandsOf('`bin/tool src/x` and `bin/tool --now`'), ['bin/tool --now']);
});

test('pure: check reuse sentence names what was not run again since the check', () => {
  assert.equal(reuseSentence({since: 'abcdef1234567890', notRun: 'the proofs of task 1'}),
    'Reused: the code is unchanged since the check at abcdef123; not run again: the proofs of task 1 (--fresh runs everything again).');
  assert.equal(reuseSentence({since: 'abcdef1234567890', notRun: "the proofs of tasks 1, 2 and the project's check"}),
    "Reused: the code is unchanged since the check at abcdef123; not run again: the proofs of tasks 1, 2 and the project's check (--fresh runs everything again).");
});

test('pure: check reuse sentence names the adopted result and whether a run is known', () => {
  assert.equal(reuseSentence({already: 'passed', runId: 'run-7'}),
    'Reused: the check of this code already passed (run run-7); no new check was started.');
  assert.equal(reuseSentence({already: 'failed'}),
    'Reused: the check of this code already failed; no new check was started.');
  assert.equal(reuseSentence({already: 'timed out', runId: 42}),
    'Reused: the check of this code already timed out (run 42); no new check was started.');
});

test('pure: whoReviews gives every review choice from plain need facts', () => {
  assert.match(whoReviews(null, 'p1', {none: true, why: 'the work was done in place: no delivery review is made of it'}), /^Who reviews: nobody: the work was done in place/);
  assert.match(whoReviews(null, 'p1', {missing: true, wait: 'the delivery check of p1 is running (run r1)'}), /^Who reviews: nobody chosen yet: the delivery check of p1 is running \(run r1\), so its result is not available; the reviewer is chosen from it when it ends \(govkit next p1 --timed\)\. No reviewer is handed from a check with no result\.$/);
  assert.equal(whoReviews(null, 'p1', {missing: true}), 'Who reviews: not known until the mechanical check is made for this commit: govkit deliver-check p1.');
  assert.equal(whoReviews(null, 'p1', {fresh: false, recheck: {since: 'abc', entry: 4}, why: 'a fresh session reviewed this delivery (entry 4)'}),
    'Who reviews: you, the planning session, in a short re-check of what changed since the fresh review: a fresh session reviewed this delivery (entry 4).');
  assert.equal(whoReviews(null, 'p1', {fresh: true, why: 'the change is large'}), 'Who reviews: a fresh session, because the change is large. Run: govkit hand p1 --unit delivery-review');
  assert.equal(whoReviews(null, 'p1', {fresh: false}), 'Who reviews: you, the planning session, in your own context: no task of yours was done here, no flag, and the change is not large.');
});

test('pure: freshDecision chooses the reviewer from plain check, evidence and line facts', () => {
  const ev = worker => [{header: [{key: 'kind', value: 'evidence'}, {key: 'task', value: '1'}, {key: 'worker', value: worker}]}];
  const rated = risk => parsePlan(`# Plan: p1\n\nItems: alpha\nRisk: ${risk}: REASON-OF-RISK\nOpenness: low: one way\nReach: low: one file\nPath: simple: yes\n\n## Meaning\n\nA thing.\n`);
  const inPlace = parsePlan('# Plan: p1\n\nItems: alpha\nRisk: low: one way\nOpenness: low: one way\nReach: low: one file\nPath: in place: the read-me reads right\n\n## Meaning\n\nA thing.\n');
  assert.deepEqual(freshDecision({name: 'p1', plan: inPlace, es: [], dc: {}, current: false}), {fresh: false, none: true, why: 'the work was done in place: no delivery review is made of it'});
  assert.deepEqual(freshDecision({name: 'p1', plan: null, es: [], dc: {state: 'running', runId: 'r1'}, current: false, wait: 'the delivery check of p1 is running (run r1)'}),
    {missing: true, wait: 'the delivery check of p1 is running (run r1)'});
  assert.deepEqual(freshDecision({name: 'p1', plan: null, es: [], dc: {}, current: true, lines: 32, was: {number: 4}, since: 'abcdef1234567890', moved: 7}),
    {fresh: false, recheck: {since: 'abcdef1234567890', entry: 4}, why: 'a fresh session reviewed this delivery (entry 4); 7 lines changed since the fresh review (entry 4, at abcdef123), against 32 since the plan review'});
  assert.deepEqual(freshDecision({name: 'p1', plan: null, es: [], dc: {}, current: true, lines: 37, was: {number: 4}, since: 'abcdef1234567890', moved: 60}),
    {fresh: true, why: '60 lines changed since the fresh review (entry 4, at abcdef123), against 37 since the plan review: more than half, so it is reviewed as for the first time'});
  assert.deepEqual(freshDecision({name: 'p1', plan: rated('middle'), es: ev('w1 · model'), dc: {flags: []}, current: true, lines: 5, over: 10}), {fresh: false});
  assert.deepEqual(freshDecision({name: 'p1', plan: rated('high'), es: ev('w1 · model'), dc: {flags: []}, current: true, lines: 5, over: 10}), {fresh: true, why: "the work's risk is rated high (REASON-OF-RISK)"});
  assert.deepEqual(freshDecision({name: 'p1', plan: rated('middle'), es: ev('this session'), dc: {flags: []}, current: true, lines: 5, over: 10}), {fresh: true, why: 'the planning session carried out task 1 itself (the evidence says "this session")'});
  assert.deepEqual(freshDecision({name: 'p1', plan: rated('middle'), es: ev('w1'), dc: {flags: ['unplanned file (1)']}, current: true, lines: 5, over: 10}), {fresh: true, why: 'the mechanical check flagged: unplanned file (1)'});
  assert.deepEqual(freshDecision({name: 'p1', plan: rated('middle'), es: ev('w1'), dc: {flags: []}, current: true, lines: 32, over: 10}), {fresh: true, why: "the change is large: 32 changed lines, over the 10 that review.fresh_delivery_over_lines allows"});
  assert.deepEqual(freshDecision({name: 'p1', plan: rated('high'), es: ev('w1'), dc: {flags: ['unplanned file (1)']}, current: true, lines: 5, over: 10}),
    {fresh: true, why: "the work's risk is rated high (REASON-OF-RISK); and the mechanical check flagged: unplanned file (1)"});
});

test('pure: verdictFlag names each typed verdict and mechanicalCheck composes every report line from plain facts', () => {
  assert.equal(verdictFlag('project', 'timed out'), 'project check timed out');
  assert.equal(verdictFlag('1', 'timed out'), 'proof timed out, task 1');
  assert.equal(verdictFlag('project', 'failed'), 'project check failed');
  assert.equal(verdictFlag('2', 'failed'), 'proof failed, task 2');
  assert.equal(verdictFlag('1', 'unknown'), 'proof result unknown, task 1');
  assert.equal(verdictFlag('1', 'observation'), 'proof is an observation only, task 1');
  assert.equal(verdictFlag('1', 'passed'), null);
  const keys = ['task 1 abcdef123456'], inputs = {version: 1, project: 'p'.repeat(64), proofs: {1: 'q'.repeat(64)}};
  const mech = mechanicalCheck({reuse: reuseSentence({since: 'abcdef1234567890', notRun: 'the proofs of task 1'}), files: ['a', 'b'], size: {add: 5, del: 2},
    unplanned: ['extra.txt'], untouched: ['README.md'], differs: ['task 1 (entry 3): more'], found: ['1.1 [open] x'], project: '`true` passed · 1 s',
    ran: [{what: 'proof `sleep 1` of task 1', seconds: 1.2, expected: 1}], keys, inputs, chosen: [{n: 1}], verdicts: {project: 'passed', tasks: {1: 'passed'}},
    state: 'passed', code: 'c'.repeat(40), onto: 'd'.repeat(40), flags: ['unplanned file (1)', 'unplanned file (1)']});
  assert.equal(mech, [
    '- Reused: the code is unchanged since the check at abcdef123; not run again: the proofs of task 1 (--fresh runs everything again).',
    '- Size: 2 files changed, +5 -2 lines',
    '- Changed outside all task write scopes: extra.txt',
    '- Named by a step, and not changed: README.md',
    '- Evidence that differs from the task: task 1 (entry 3): more',
    '- Open or note findings in the evidence: 1.1 [open] x',
    '- Project check: `true` passed · 1 s',
    '- Ran long: proof `sleep 1` of task 1 took 1.2 s (expected 1 s); it passed, and a follow-up is offered',
    '- Proof lines: task 1 abcdef123456',
    `- Inputs: version 1 · project ${'p'.repeat(64)} · proof 1 ${'q'.repeat(64)}`,
    '- Verdicts: project passed; task 1 passed',
    `- Checked on: code ${'c'.repeat(40)} · default branch ${'d'.repeat(40)} · project check passed`,
    'flags: unplanned file (1)',
  ].join('\n'));
  const doc = mechanicalCheckDocument({name: 'p1', tasks: null, chosen: [{n: 1}], base: 'abcdef1234567890', head: '1234567890abcdef', reuse: 'Reused now.', proofs: '- task 1 · ok', mech});
  assert.equal(doc, `# Mechanical delivery check: plan p1\n\nTasks: all. Since the plan review passed (abcdef123), at 123456789.\n\nReused now.\n\n## Proofs run\n\n- task 1 · ok\n\n## Mechanical check\n\n${mech}\n`);
  assert.match(mechanicalCheckDocument({name: 'p1', tasks: [2], chosen: [{n: 2}], base: 'a'.repeat(10), head: 'b'.repeat(10), proofs: 'p', mech: 'm'}), /^# Mechanical delivery check: plan p1\n\nTasks: 2\. /);
  assert.match(mechanicalCheckDocument({name: 'p1', tasks: [2], chosen: [], base: 'a'.repeat(10), head: 'b'.repeat(10), proofs: 'p', mech: 'm'}), /^# Mechanical delivery check: plan p1\n\nTasks: none\. /);
});

test('pure: chooseProof decides reuse, observation and covered, deferred or run commands from plain specs', () => {
  const spec = {command: 'echo hi', expected: null, exit: null}, prior = {inputs: 'x'}, check = ['sh', '-c', 'echo hi'];
  assert.deepEqual(chooseProof({commands: [spec], prior}), {kind: 'reuse', prior});
  assert.deepEqual(chooseProof({commands: []}), {kind: 'observation'});
  assert.deepEqual(chooseProof({commands: [spec], checkCommand: check, projectState: 'passed'}), {kind: 'commands', commands: [{spec, action: 'covered'}]});
  assert.deepEqual(chooseProof({commands: [spec], checkCommand: check, projectState: 'pending'}), {kind: 'commands', commands: [{spec, action: 'defer'}]});
  assert.deepEqual(chooseProof({commands: [spec], checkCommand: check, projectState: 'failed'}), {kind: 'commands', commands: [{spec, action: 'run'}]});
  const stated = {command: 'echo hi', expected: 'hi', exit: null};
  assert.deepEqual(chooseProof({commands: [stated], checkCommand: check, projectState: 'passed'}), {kind: 'commands', commands: [{spec: stated, action: 'run'}]});
});

test('pure: proof command contracts, expected output matching, kept failure output and result parsing from plain text', () => {
  assert.deepEqual(commandsFor('`npm test` exits 0; the tests pass; `README.md`; `a b` prints `x`'), [
    {command: 'npm test', expected: null, exit: 0}, {command: 'a b', expected: 'x', exit: null}]);
  assert.equal(expectedMatches('right\n', 'right'), true);
  assert.equal(expectedMatches('first\nright\n', 'right'), true);
  assert.equal(expectedMatches('wrong', 'right'), false);
  assert.equal(proofCoveredByCheck({command: 'echo run', expected: null, exit: 0}, ['sh', '-c', 'echo run']), true);
  assert.equal(proofCoveredByCheck({command: 'echo run', expected: null, exit: null}, ['sh', '-c', 'echo other']), false);
  assert.equal(proofCoveredByCheck({command: 'echo run', expected: null, exit: 1}, ['sh', '-c', 'echo run']), false);
  assert.equal(proofCoveredByCheck({command: 'echo run', expected: 'run', exit: null}, ['sh', '-c', 'echo run']), false);
  assert.equal(proofCoveredByCheck({command: 'node --test x.mjs', expected: null, exit: 0}, ['node', '--test', 'x.mjs']), true);
  assert.equal(proofCoveredByCheck({command: 'node --test x.mjs', expected: null, exit: 0}, ['node', '--test']), false);
  const out = kept('noise\nnot ok 1 - one\n  error: boom\nnoise\nlast line', true);
  assert.match(out, /not ok 1 - one\n  error: boom/);
  assert.match(out, /last line/);
  assert.match(out, /\(output cut where the run was stopped\)/);
  const keys = new Map([[1, 'a'.repeat(12)], [2, 'b'.repeat(12)]]);
  const by = proofsByTask('- task 1 · `true` · exit 0 · 0.1 s\n- task 2 · observation: not run by the command · Proof: the tests pass', keys);
  assert.deepEqual(by.get(1).results.map(r => [r.kind, r.command, r.exit, r.verdict]), [['command', 'true', 0, 'passed']]);
  assert.deepEqual(by.get(2).results.map(r => [r.kind, r.command, r.verdict]), [['observation', null, 'observation']]);
  assert.deepEqual(verdictsOfMech('- Verdicts: project passed; task 1 passed; task 2 observation'), {project: 'passed', tasks: {1: 'passed', 2: 'observation'}});
  assert.equal(verdictsOfMech('- Verdicts: project bogus'), null);
  assert.equal(sameInputs({version: 1, project: 'p', proofs: {1: 'a'}}, {version: 1, project: 'p', proofs: {1: 'a'}}), true);
  assert.equal(sameInputs({version: 1, project: 'p', proofs: {1: 'a'}}, {version: 1, project: 'p', proofs: {1: 'b'}}), false);
  assert.equal(sameScope(scopeOf(true, null, [], 120), scopeOf(true, null, [{n: 1}], 120)), true);
  assert.equal(sameScope(scopeOf(true, ['1'], [{n: 1}], 120), scopeOf(true, ['1'], [{n: 1}], 60)), false);
  assert.equal(checkWakeDelay({expected: 60, ceiling: null, durations: []}), 60000);
  assert.equal(checkWakeDelay({expected: 60, ceiling: 200, durations: [90000, 120000]}), 120000);
  assert.equal(checkWakeDelay({expected: 60, ceiling: 200, durations: [300000]}), 200000);
});

test('deliver-check: a passing proof, a failing one and a hung one are recorded with exit code and last lines; flags name them', () => inRepo(repo => {
  const wt = delivered(repo, {proof: "`echo hello world` shows it; `sh -c 'echo bad; exit 3'` must fail; `sleep 5` is slow"});
  const dc = check(wt, {limit: 0.3, project: false});
  assert.match(dc.proofs, /- task 1 · `echo hello world` · exit 0 · [\d.]+ s\n {4}hello world\n/);
  assert.match(dc.proofs, /· exit 3 · [\d.]+ s\n {4}Exit: 3\n {4}Unrecognised output: [^\n]*\n {4}Tail:\n {6}bad\n/);
  assert.match(dc.proofs, /`sleep 5` · hang: stopped at 1\.2 s/);
  assert.equal(dc.flags.join('; '), 'proof failed, task 1; proof timed out, task 1');
  assert.match(dc.text, /\nflags: proof failed, task 1; proof timed out, task 1\n$/);
  assert.match(dc.mech, /- Project check: not run \(--no-project-check\)/);
}));

test('deliver-check: a clean passing delivery ends with flags: none', () => inRepo(repo => {
  const wt = delivered(repo);
  const dc = check(wt, {project: false});
  assert.deepEqual(dc.flags, []);
  assert.match(dc.mech, /\nflags: none\n/);
}));

test('deliver-check: an unplanned file, a step file that did not change and a differs entry; the plan folder is left out', () => inRepo(repo => {
  const wt = delivered(repo, {files: {'search.txt': 'a\n', 'extra.txt': 'b\n'}, differs: 'it also made extra.txt'});
  const dc = check(wt, {project: false});
  assert.match(dc.mech, /- Size: 2 files changed, \+2 -0 lines\n/);
  assert.match(dc.mech, /- Changed outside all task write scopes: extra\.txt\n/);
  assert.match(dc.mech, /- Named by a step, and not changed: README\.md\n/);
  assert.match(dc.mech, /- Evidence that differs from the task: task 1 \(entry \d+\): it also made extra\.txt\n/);
  assert.deepEqual(dc.flags, ['unplanned file (1)', 'differs from the task, task 1']);
}));

test('deliver-check: a file a merge of the default branch brought in is not counted as the change\'s own', () => inRepo(repo => {
  const wt = delivered(repo, {files: {'search.txt': 'a\n'}});
  writeFileSync(join(repo, 'fromdefault.txt'), 'x\ny\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'main moved');
  git(wt, 'merge', '-q', '--no-edit', git(repo, 'rev-parse', 'HEAD').trim());
  const dc = check(wt, {project: false});
  assert.match(dc.mech, /- Size: 1 file changed, \+1 -0 lines\n/);
  assert.match(dc.mech, /- Changed outside all task write scopes: none\n/);
  assert.equal(changedLines(wt, 'p1', reviewedPlan(wt, T).commit).files, 1);
}));

test('deliver-check: a failing project check keeps every failing test name and diagnostic, and flags an incomplete inventory', () => inRepo(repo => {
  const wt = delivered(repo);
  const lines = ['TAP version 13',
    'not ok 3 - the broken one', '  ---', '  error: boom', '  ...',
    ...Array.from({length: 40}, (_, i) => `ok ${i + 4} - fine`),
    'not ok 47 - the late broken one', '  ---', '  error: late boom', '  ...'];
  writeFileSync(join(wt, 'out.txt'), `${lines.join('\n')}\n`);
  writeFileSync(join(wt, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "cat out.txt; exit 1"]\n  timeout: 20\n');
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'declare a check');
  // The check a change is held to is the trusted default branch's, not the candidate's copy of the settings.
  writeFileSync(join(repo, 'govkit.yaml'), read(join(wt, 'govkit.yaml'))); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'trusted check');
  const dc = check(wt);
  assert.match(dc.project, /failed \(exit 1\)/);
  assert.match(dc.project, /Incomplete failure inventory \(tap\)/);
  assert.match(dc.project, /- the broken one\n {6}error: boom/);
  assert.match(dc.project, /- the late broken one\n {6}error: late boom/);
  assert.doesNotMatch(dc.project, /ok 29 - fine/);
}));

test('deliver-check: the project check runs in the worktree and is reported; a failure is a flag', () => inRepo(repo => {
  const wt = delivered(repo);
  writeFileSync(join(wt, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "echo checked; exit 1"]\n  timeout: 20\n');
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'declare a check');
  writeFileSync(join(repo, 'govkit.yaml'), read(join(wt, 'govkit.yaml'))); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'trusted check');
  const dc = check(wt);
  assert.match(dc.mech, /- Project check: `sh -c echo checked; exit 1` failed \(exit 1\) · [\d.]+ s\n {4}Exit: 1\n {4}Unrecognised output: [^\n]*\n {4}Tail:\n {6}checked\n/);
  assert.ok(dc.flags.includes('project check failed'));
  writeFileSync(join(wt, 'govkit.yaml'), 'check:\n  command: ["true"]\n');
  git(wt, 'commit', '-q', '-am', 'a passing one');
  writeFileSync(join(repo, 'govkit.yaml'), read(join(wt, 'govkit.yaml'))); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'trusted passing check');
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

test('a re-check of a delivery after a fresh review: the start prints the changed files, the record is short, and the planning session routes it', () => inRepo(repo => {
  const wt = delivered(repo, {worker: 'this session'});
  start(ctx(wt), {action: 'delivery-review', name: 'p1'});
  fill(draftOf(wt), {open: true});
  const ledger = join(wt, 'plans/p1/ledger.md');
  writeFileSync(ledger, appendEntry(read(ledger), read(draftOf(wt)).replace(/^reviewer:.*$/m, 'reviewer: independent · test').replace(/^route:.*$/m, 'route: findings')));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'a fresh review');
  writeFileSync(join(wt, 'search.txt'), 'DELIVERED-FILE\nmore\n'); git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'a correction');
  const out = start(ctx(wt), {action: 'delivery-review', name: 'p1', fresh: true}).output;
  assert.match(out, /Who reviews: you, the planning session, in a short re-check of what changed since the fresh review: a fresh session reviewed this delivery \(entry 4\); 1 lines changed since the fresh review \(entry 4, at \w+\), against 2 since the plan review/);
  assert.match(out, /## Changed since the fresh review \(\w+\)\n\n- search\.txt: \+1 -0\n/);
  assert.match(out, /Checked on: code /);
  const draft = read(draftOf(wt));
  assert.deepEqual([...draft.matchAll(/^## (.*)$/gm)].map(m => m[1]), ['Proofs run', 'Mechanical check', 'What was corrected', 'Checked against', 'Findings']);
  assert.match(draft, /## Proofs run\n- task 1 · `test -f search\.txt` · exit 0/);
  assert.match(draft, /## Mechanical check\n- Size: 1 file changed/);
  fill(draftOf(wt));
  const file = draftOf(wt), part = h => new RegExp(`(^## ${h}\\n)([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm');
  writeFileSync(file, ['Proofs run', 'Mechanical check'].reduce((t, h) => t.replace(part(h), (_, head) => `${head}${part(h).exec(draft)[2]}`), read(file)));
  assert.match(route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed', owner: 'x'}).output, /^commit: /);
  const committed = git(wt, 'show', 'HEAD:plans/p1/ledger.md');
  assert.match(committed, /reviewer: same context[^\n]*\n\n## Proofs run/);
  assert.match(committed, /## Proofs run\n- task 1 · `test -f search\.txt` · exit 0/);
  assert.match(committed, /## Mechanical check\n- Size: 1 file changed/);
}));

test('the check is not run again on the same code: reused from the start, from the ledger, and not with --fresh; changed code runs again', () => inRepo(repo => {
  const wt = delivered(repo, {proof: '`echo one` shows it'});
  writeFileSync(join(wt, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "echo x >> ran-count"]\n  timeout: 20\n'); git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'declare a check');
  writeFileSync(join(repo, 'govkit.yaml'), read(join(wt, 'govkit.yaml'))); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'trusted check');
  const said = [], c = {...ctx(wt), say: l => said.push(l)};
  const out = start(c, {action: 'delivery-review', name: 'p1', full: true}).output;
  // The normal start states the foreground once on this host, then what it runs; the same initiator as the explicit command.
  assert.match(said[0], /^checking in the foreground: /);
  assert.ok(said.some(l => /^running 1 proof and the project's check: 140 s expected, stopped at 560 s at most$/.test(l)));
  assert.match(out, /Mechanical check\n\nTasks: all\./);
  assert.match(out, /\nWho reviews: /);
  const first = JSON.parse(read(join(draftsIn(wt), '.start.json'))).deliverCheck;
  assert.equal(first.state, 'passed');
  assert.match(first.mech, new RegExp(`- Checked on: code ${first.code} · default branch [0-9a-f]{40} · project check passed`));
  // the plan's own records change, the code does not: the id stays
  git(wt, 'commit', '-q', '--allow-empty', '-m', 'nothing');
  said.length = 0;
  start(c, {action: 'delivery-review', name: 'p1'});
  assert.deepEqual(said.filter(l => !/^checking in the foreground: /.test(l)), [], 'nothing ran, though the foreground mode is still stated');
  // The foreground is stated visibly on a host that cannot notify and wake a session; nothing else is said or run.
  assert.match(said.at(-1), /^checking in the foreground: /);
  assert.deepEqual(said.filter(l => !/^checking in the foreground: /.test(l)), []);
  deliverCheckCommand(c, {name: 'p1', fresh: true});
  assert.ok(said.some(l => /^running 1 proof and the project's check/.test(l)));
  said.length = 0;
  writeFileSync(join(wt, 'search.txt'), 'changed\n'); git(wt, 'commit', '-q', '-am', 'change the code');
  deliverCheckCommand(c, {name: 'p1'});
  assert.ok(said.some(l => /^running 1 proof and the project's check/.test(l)));
}));

test('a changed Proof line runs that task\'s proof again, alone; the other proofs are reused and no stale flag comes back', () => inRepo(repo => {
  const wt = delivered(repo, {proof: '`echo one` shows it'}), planPath = join(wt, 'plans/p1/plan.md'), task2 = proof => `\n### 2. More\n\nRealizes: Notes can be searched\nRead: \`README.md\`\n- 2.1 \`README.md\`: it is described\nProof: ${proof}\nWhere: here\n`;
  writeFileSync(planPath, read(planPath).replace(/\n*$/, '\n') + task2("`sh -c 'exit 3'` must pass")); git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'a second task');
  const first = check(wt, {project: false});
  assert.deepEqual(first.flags, ['proof failed, task 2']);
  assert.match(first.mech, /- Proof lines: task 1 [0-9a-f]{12}; task 2 [0-9a-f]{12}\n/);
  // the plan alone is corrected: task 2's Proof line
  writeFileSync(planPath, read(planPath).replace("`sh -c 'exit 3'` must pass", '`echo fixed now` passes')); git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'correct a Proof line');
  const said = [], again = check(wt, {project: false, prior: [first], say: l => said.push(l)});
  assert.deepEqual(said, ['running 1 proof: 120 s expected, stopped at 480 s at most']);
  assert.deepEqual(again.flags, []);
  assert.match(again.proofs, /- task 1 · `echo one` · exit 0/);
  assert.match(again.proofs, /- task 2 · `echo fixed now` · exit 0/);
  // the same plan again: nothing runs
  said.length = 0;
  const third = check(wt, {project: false, prior: [again], say: l => said.push(l)});
  assert.deepEqual(said, []);
}));

test('deliveredTasks: a task with evidence is delivered while its text in the plan and the code are as that evidence found them', () => inRepo(repo => {
  const wt = delivered(repo), planPath = join(wt, 'plans/p1/plan.md'), commit = m => { git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', m); };
  assert.deepEqual([...deliveredTasks(wt, 'p1')], [[1, 3]]);
  const plan = read(planPath);
  writeFileSync(planPath, plan.replace('- sync.', '- sync.\n- search by date.')); commit('plan text outside the task');
  assert.deepEqual([...deliveredTasks(wt, 'p1')], [[1, 3]], 'a plan change that leaves the task alone');
  writeFileSync(planPath, plan.replace('`test -f search.txt` shows the file', '`test -s search.txt` shows the file')); commit('the Proof line');
  assert.deepEqual([...deliveredTasks(wt, 'p1')], [], 'the task text changed');
  writeFileSync(planPath, plan); writeFileSync(join(wt, 'search.txt'), 'changed\n'); commit('code');
  assert.deepEqual([...deliveredTasks(wt, 'p1')], [], 'the code changed');
}));

test('deliveredTasks: a merge of the default branch leaves a task delivered; an edit of the change\'s own file does not', () => inRepo(repo => {
  const wt = delivered(repo);
  assert.deepEqual([...deliveredTasks(wt, 'p1')], [[1, 3]]);
  writeFileSync(join(repo, 'fromdefault.txt'), 'x\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'main moved');
  git(wt, 'merge', '-q', '--no-edit', git(repo, 'rev-parse', 'HEAD').trim());
  assert.deepEqual([...deliveredTasks(wt, 'p1')], [[1, 3]], 'what main brought in is not the task\'s code');
  writeFileSync(join(wt, 'search.txt'), 'changed\n'); git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'own edit');
  assert.deepEqual([...deliveredTasks(wt, 'p1')], [], 'the change\'s own code changed');
}));

test('govkit deliver-check on the command line prints the check; it is stored only with a started delivery review', () => inRepo(repo => {
  const wt = delivered(repo);
  const run = (...a) => execFileSync('node', [KIT, 'deliver-check', 'p1', ...a], {cwd: wt, env: NOLAUNCH, encoding: 'utf8'});
  const out = run('--no-project-check', '--tasks', '1');
  assert.match(out, /^(checking in the foreground: [^\n]*\n)?running 1 proof: 120 s expected, stopped at 480 s at most\n# Mechanical delivery check: plan p1\n\nTasks: 1\. /);
  assert.match(out, /flags: none\n\n\(Not stored: no delivery review is started for this plan\.\)\n$/);
  start(ctx(wt), {action: 'delivery-review', name: 'p1'});
  assert.ok(!run('--timeout', '5').includes('Not stored'));
  assert.equal(JSON.parse(read(join(draftsIn(wt), '.start.json'))).deliverCheck.tasks, null);
  assert.throws(() => run('--tasks', 'x'), /--tasks takes task numbers/);
  assert.equal(deliverCheckCommand(ctx(wt), {name: 'p1', tasks: [1], limit: 5, project: false}).dc.tasks[0], 1);
}));

test('an update of the kit merged into a change leaves its delivered tasks delivered, its changed lines and its next action alone; with no install record the code id is whole', () => inRepo(repo => {
  const wt = delivered(repo), commit = m => { git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', m); };
  const kitState = n => {   // an install record, a kit file, the launcher and the rules block, as release n holds them
    mkdirSync(join(wt, 'govkit'), {recursive: true}); mkdirSync(join(wt, 'bin'), {recursive: true});
    writeFileSync(join(wt, 'govkit', 'kit.txt'), `kit file ${n}\n`);
    writeFileSync(join(wt, 'govkit', 'install.json'), JSON.stringify({version: `govkit-v0.${n}.0`, source: 'x', commit: 'c', files: {'govkit/kit.txt': `h${n}`}, block: `b${n}`}));
    writeFileSync(join(wt, 'bin', 'govkit'), `#!/bin/sh\n# launcher ${n}\n`);
    writeFileSync(join(wt, 'AGENTS.md'), `${BEGIN}\nrules ${n}\n${END}\n`);
    commit(`kit ${n}`);
  };
  const plain = codeId(wt, 'p1', 'HEAD');
  assert.equal(codeTree(wt, 'HEAD'), git(wt, 'rev-parse', 'HEAD^{tree}').trim(), 'no install record: the tree is whole');
  const base = git(wt, 'rev-parse', 'HEAD').trim(), nextBefore = next(ctx(wt), {name: 'p1'}).output;
  kitState(1);
  assert.deepEqual([...deliveredTasks(wt, 'p1')], [[1, 3]], 'the install itself leaves the task delivered');
  const id1 = codeId(wt, 'p1', 'HEAD'), lines1 = changedLines(wt, 'p1', base);
  kitState(2);
  assert.deepEqual([...deliveredTasks(wt, 'p1')], [[1, 3]], 'an update leaves it delivered');
  assert.equal(codeId(wt, 'p1', 'HEAD'), id1, 'the code id leaves out the kit files, the launcher, the record and the rules block');
  assert.deepEqual(changedLines(wt, 'p1', base), lines1); assert.equal(lines1.files, 0, 'no changed line is the kit\'s');
  assert.equal(next(ctx(wt), {name: 'p1'}).output, nextBefore, 'the next action is as before');
  // the rest of AGENTS.md counts
  writeFileSync(join(wt, 'AGENTS.md'), `${BEGIN}\nrules 2\n${END}\n\nOur own rule.\n`); commit('own text');
  assert.notEqual(codeId(wt, 'p1', 'HEAD'), id1); assert.deepEqual([...deliveredTasks(wt, 'p1')], []);
}));

test('deliver-check: a proof or the check that runs past the expected time passes, is noted, and is not a flag; a run at the ceiling is a hang, and its output is cut', () => inRepo(repo => {
  // A proof's expected time may be a fraction: it sleeps 0.05 s past it, and less than a third of the stop at four times it. The project's check is in whole seconds.
  const wt = delivered(repo, {proof: '`sleep 0.3` shows it'});
  writeFileSync(join(wt, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "sleep 1.1"]\n  timeout: 1\n  ceiling: 4\n  exclusive: project\n');
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'declare a check');
  writeFileSync(join(repo, 'govkit.yaml'), read(join(wt, 'govkit.yaml'))); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'trusted check');
  const dc = check(wt, {limit: 0.25});
  assert.match(dc.proofs, /`sleep 0\.3` · passed · 0\.[3-9] s \(expected 0\.25 s\)/);
  assert.match(dc.mech, /- Project check: `sh -c sleep 1\.1` passed · 1\.[1-9] s \(expected 1 s\)\n/);
  assert.match(dc.mech, /\n- Ran long: proof `sleep 0\.3` of task 1 took 0\.[3-9] s \(expected 0\.25 s\); the project's check took .*; it passed, and a follow-up is offered\n/);
  assert.deepEqual(dc.flags, ['unplanned file (1)']); assert.equal(dc.state, 'passed');   // govkit.yaml is the only flag: nothing for running long
  writeFileSync(join(wt, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "echo not ok 1 - slow; sleep 5"]\n  timeout: 1\n  ceiling: 2\n');
  git(wt, 'commit', '-q', '-am', 'a hanging one');
  writeFileSync(join(repo, 'govkit.yaml'), read(join(wt, 'govkit.yaml'))); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'trusted hanging check');
  const hung = check(wt, {limit: 0.25, prior: []});
  assert.match(hung.mech, /failed \(hang: stopped at 2 s\)/); assert.equal(hung.state, 'timed out'); assert.ok(hung.flags.includes('project check timed out'));
  assert.match(hung.project, /\n {4}Incomplete failure inventory \(tap\)[^\n]*\n {4}Truncated output: only its first part was kept\n {4}- slow$/);
}));

test('a delivery check that ran long offers one follow-up for the plan and the thing; a second check offers no more', () => inRepo(repo => {
  const wt = delivered(repo, {proof: '`sleep 0.3` shows it'});
  commitRecords({repo: wt, files: [{path: 'capabilities/review/purpose.md', content: PURPOSE('review')}], message: 'a review purpose'});
  const c = {...ctx(wt), say: l => said.push(l)}, said = [];
  deliverCheckCommand(c, {name: 'p1', limit: 0.25, project: false});
  const ofPlan = () => followUpsOf(wt).filter(f => f.seenIn === 'p1' && /ran long/.test(f.summary));
  assert.equal(ofPlan().length, 1, said.join('\n')); assert.equal(ofPlan()[0].status, 'offered');
  assert.match(ofPlan()[0].summary, /^proof `sleep 0\.3` of task 1 ran long in plan p1: 0\.[3-9] s, expected 0\.25 s$/);
  deliverCheckCommand(c, {name: 'p1', limit: 0.25, project: false, fresh: true});
  assert.equal(ofPlan().length, 1);
}));

test('check lock: a second check waits for the holder and says so once; a holder that is gone loses the lock', () => inRepo(repo => {
  const file = join(git(repo, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim(), 'govkit-check.lock'), said = [];
  const holder = spawn(process.execPath, ['-e', `require('fs').writeFileSync(${JSON.stringify(file)}, process.pid + ' 2026-01-01T00:00:00.000Z\\n', {flag: 'wx'}); setTimeout(() => require('fs').unlinkSync(${JSON.stringify(file)}), 400)`], {stdio: 'ignore'});
  while (!existsSync(file)) spawnSync('sleep', ['0.05']);
  const t0 = Date.now(), r = withCheckLock(repo, 'project', l => said.push(l), () => existsSync(file) && 'ran', 50);   // the lock's own poll interval, shortened
  assert.equal(r, 'ran'); assert.ok(Date.now() - t0 >= 200, 'it waited for the holder (400 ms), at least half of it');
  assert.deepEqual(said, [`waiting for another check to finish (pid ${holder.pid}, since 2026-01-01T00:00:00.000Z)`]);
  assert.ok(!existsSync(file), 'released');
  writeFileSync(file, `${spawnSync(process.execPath, ['-e', '0']).pid} 2026-01-01T00:00:00.000Z\n`);   // the pid of a process that has ended
  said.length = 0;
  assert.equal(withCheckLock(repo, 'project', l => said.push(l), () => 'took it'), 'took it'); assert.deepEqual(said, []);
}));

// ---- who reviews and what the entry asks, by the plan's ratings (task 9)
const PROOF = '`test -f search.txt` shows the file';
const RATED = (risk = 'middle') => PLAN().replace(/^Proof: .*/m, `Proof: ${PROOF}`).replace(/^Review: .*\nWhy: .*/m, `Risk: ${risk}: REASON-OF-RISK\nOpenness: low: one clear way\nReach: low: one file`)
  .replace('## Simpler alternatives considered', '## Parts affected\n\n- `README.md`: the find command is described · used by: readers\n- `new: search.txt`: the search file · used by: the find command\n- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n## Simpler alternatives considered').replaceAll('Where: here', 'Where: a worker');
const SIMPLE = (noChange = false) => RATED('low').replace(/## Executive summary\n\n- A sample\.\n\n/, '')
  .replace(...(noChange ? [/^Realizes: .*/m, 'Realizes: alpha'] : ['', '']));
// A first plan review of rated work is a fresh reviewer's: this commits one as an earlier route would have, so the review that follows may be made in context.
const independentFirst = wt => {
  start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true});
  const file = join(draftsIn(wt), 'plan-ledger.plan-review.md'), ledger = join(wt, 'plans/p1/ledger.md'); fill(file);
  writeFileSync(ledger, appendEntry(read(ledger), read(file).replace(/^reviewer:.*$/m, 'reviewer: independent · test').replace(/^route:.*$/m, 'route: findings')));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'an independent review');
};
const QUESTION = '## Does the result stay within its listed parts, its ratings and every requirement the item did not name?', TESTS = '## Were the planned tests and documents made?', SCENARIOS = '## Is each scenario shown by evidence?';

test('ledger-only plan written commit on the simple path keeps the passing project check and its input fingerprint; a plan.md change invalidates it', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = openAndPlan(repo, {plan: SIMPLE()}), first = reviewedPlan(wt, T).commit;
  const itemsTrailer = /^Govkit-Items: .*$/m.exec(git(wt, 'log', '-1', '--format=%B', first))[0];
  const planWritten = what => `planning: plan written (plan p1)\n\nGovkit-Action: planning\nGovkit-Route: plan written\nGovkit-Target: plan p1\nGovkit-To: execute\nGovkit-Session: s1\n${itemsTrailer}\n${what}`;
  execute(wt);
  const trace = join(git(wt, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim(), 'project-check.trace');
  writeFileSync(join(wt, 'govkit.yaml'), `check:\n  command: ["sh", "-c", "echo x >> ${trace}"]\n  timeout: 20\n`);
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'declare a check');
  writeFileSync(join(repo, 'govkit.yaml'), read(join(wt, 'govkit.yaml'))); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'trusted check');
  const said = [], c = {...ctx(wt), say: l => said.push(l)};
  start(c, {action: 'delivery-review', name: 'p1'});
  const before = JSON.parse(read(join(draftsIn(wt), '.start.json'))).deliverCheck;
  assert.equal(before.state, 'passed');
  assert.equal(read(trace).trim().split('\n').length, 1);
  // a ledger-only plan written commit: the code and plan.md blob are unchanged
  const ledger = join(wt, 'plans/p1/ledger.md');
  writeFileSync(ledger, read(ledger) + '\n<!-- ledger-only plan written -->\n');
  git(wt, 'add', 'plans/p1/ledger.md');
  git(wt, 'commit', '-q', '-m', planWritten(''));
  assert.notEqual(git(wt, 'rev-parse', 'HEAD').trim(), first);
  assert.equal(reviewBase(wt, T), first, 'the base stays at the commit where plan.md took its current content');
  said.length = 0;
  start(c, {action: 'delivery-review', name: 'p1'});
  assert.deepEqual(said.filter(l => !/^checking in the foreground: /.test(l)), [], 'nothing ran');
  const after = JSON.parse(read(join(draftsIn(wt), '.start.json'))).deliverCheck;
  assert.equal(after.inputs.project, before.inputs.project, 'the project input fingerprint is unchanged');
  assert.equal(read(trace).trim().split('\n').length, 1, 'the project check did not run again');
  // a changed plan.md moves the base to the commit that wrote its current content and invalidates the check
  const planPath = join(wt, 'plans/p1/plan.md');
  writeFileSync(planPath, read(planPath).replace('- sync.', '- sync, later.'));
  git(wt, 'add', 'plans/p1/plan.md');
  git(wt, 'commit', '-q', '-m', planWritten(''));
  const changed = git(wt, 'rev-parse', 'HEAD').trim();
  assert.equal(reviewBase(wt, T), changed);
  said.length = 0;
  start(c, {action: 'delivery-review', name: 'p1'});
  assert.ok(said.some(l => /project's check/.test(l)), 'the project check was asked to run');
  const rerun = JSON.parse(read(join(draftsIn(wt), '.start.json'))).deliverCheck;
  assert.notEqual(rerun.inputs.project, before.inputs.project);
  assert.equal(read(trace).trim().split('\n').length, 2, 'the project check ran again');
}));

for (const [risk, fresh] of [['high', true], ['middle', false]]) test(`a delivery of work rated ${risk} risk is reviewed ${fresh ? 'by a fresh session, and the planner may not in context' : 'in the planning session'}`, () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = openAndPlan(repo, {plan: RATED(risk)});
  independentFirst(wt); passPlanReview(wt); execute(wt);
  const out = start(ctx(wt), {action: 'delivery-review', name: 'p1'}).output;
  assert.match(out, fresh ? /by a fresh session, because the work's risk is rated high \(REASON-OF-RISK\)[\s\S]*govkit hand p1 --unit delivery-review/ : /Who reviews: you, the planning session, in your own context/);
  fill(draftOf(wt));
  if (fresh) { refused('needs-independent', () => route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed'}), 'stop'); assert.throws(() => route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed'}), /the work's risk is rated high \(REASON-OF-RISK\); this review is independent/); }
  else assert.match(route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed'}).output, /^commit: /);
}));

for (const [text, noChange] of [['an item that changes a requirement', false], ['an item with no requirement text', true]]) test(`the delivery review of simple work, ${text}: the entry holds the simple path's question and the one on tests and documents, and the question on scenarios only for requirement text`, () => inRepo(repo => {
  seed(repo); approveIntent(repo, {items: {alpha: {noChange}}});
  const wt = openAndPlan(repo, {plan: SIMPLE(noChange).replace(...(noChange ? [/## How each scenario is shown[\s\S]*?\n(?=## )/, ''] : ['', '']))});
  execute(wt);
  const out = start(ctx(wt), {action: 'delivery-review', name: 'p1'}).output, draft = read(draftOf(wt));
  assert.ok(draft.includes(QUESTION) && draft.includes(TESTS), draft);
  assert.equal(draft.includes(SCENARIOS), !noChange);
  assert.match(out, /Does the result stay within its listed parts/);
  assert.equal(/Is each scenario shown by evidence/.test(out.slice(out.indexOf('Procedure'))), !noChange, 'the card shows the step on scenarios only for requirement text');
  assert.match(out, /Check the planned tests and documents\./);
  fill(draftOf(wt));
  assert.match(route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed', owner: 'test: the planner reviews it'}).output, /^commit: /);
  assert.deepEqual(validateEntry(kitRoot, parseLedger(read(join(wt, 'plans/p1/ledger.md'))).entries.at(-1), {simple: true, beyond: false, open: false, 'requirement-text': !noChange}).filter(m => /question|section/i.test(m)), []);
}));

test('the delivery review of work beyond the simple path holds the question on tests and documents and the one on scenarios, and not the simple path\'s', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = openAndPlan(repo, {plan: RATED('middle')});
  independentFirst(wt); passPlanReview(wt); execute(wt);
  start(ctx(wt), {action: 'delivery-review', name: 'p1'});
  const draft = read(draftOf(wt));
  assert.ok(draft.includes(TESTS) && draft.includes(SCENARIOS) && !draft.includes(QUESTION), draft);
}));

test('backgroundCheck: the prior check is forwarded, so a background run reuses unchanged proofs and the project check', () => inRepo(repo => {
  const wt = delivered(repo, {proof: '`echo proof >> "${GOVKIT_FIXTURE_TRACE:-/dev/null}"; test -f search.txt` shows the file'});
  writeFileSync(join(wt, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "echo project >> ${GOVKIT_FIXTURE_TRACE:-/dev/null}; test -f search.txt"]\n  timeout: 20\n');
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'declare a check');
  writeFileSync(join(repo, 'govkit.yaml'), read(join(wt, 'govkit.yaml'))); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'trusted check');
  const trace = join(git(wt, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim(), 'background.trace');
  const was = process.env.GOVKIT_FIXTURE_TRACE;
  writeFileSync(trace, ''); process.env.GOVKIT_FIXTURE_TRACE = trace;
  try {
    const first = check(wt);
    assert.equal(first.state, 'passed');
    assert.deepEqual(read(trace).split('\n').filter(Boolean), ['proof', 'project'], 'the first check runs the proof and the project check');
    writeFileSync(trace, '');
    const claim = beginRun(wt, {name: 'p1', inputs: first.inputs, ceiling: 600});
    assert.equal(claim.started, true);
    // The clear proof of the forwarding: with every result reused nothing runs again, and the run still ends as passed.
    const dc = backgroundCheck({repo: wt, name: 'p1', base: reviewedPlan(wt, T).commit, runId: claim.id, prior: first});
    assert.equal(dc.state, 'passed');
    assert.equal(dc.reused, true);
    assert.deepEqual(read(trace).split('\n').filter(Boolean), [], 'no proof or project check ran again');
    assert.equal(readRun(wt, 'p1').state, 'passed', 'the reuse publishes the generation as passed');
    assert.equal(dc.inputs.project, first.inputs.project);
  } finally { if (was === undefined) delete process.env.GOVKIT_FIXTURE_TRACE; else process.env.GOVKIT_FIXTURE_TRACE = was; }
}));

// ---- exact file attribution (plan delivery-check-coordination, task 1): a named file stays one file, and a file of the same
// name elsewhere belongs to the task that grants its folder. Read through `deliveredTasks`, the one attribution decision.
const SECOND = (write, step) => `
### 2. Document it

Realizes: Notes can be searched
Write: ${write}
Read: \`README.md\`
Mechanical: ineligible: the wording is a judgment
- 2.1 ${step}: the documentation is written
Proof: the docs read well
Where: a worker
`;
test('coordination: exact attribution — a later task\'s folder grant covers its own file, and an identically named file elsewhere is not the first task\'s', () => inRepo(repo => {
  const wt = delivered(repo), planPath = join(wt, 'plans/p1/plan.md'), search = join(wt, 'search.txt');
  const commit = m => { git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', m); };
  assert.deepEqual([...deliveredTasks(wt, 'p1')], [[1, 3]], 'the first task is delivered');
  // A second task that may edit its own folder, under which a file has the very name the first task writes.
  writeFileSync(planPath, read(planPath).replace(/\n*$/, '\n') + SECOND('`docs/`', 'new: docs/search.txt'));
  commit('the second task');
  assert.deepEqual([...deliveredTasks(wt, 'p1')], [[1, 3]], 'a plan change outside the first task leaves it delivered');
  mkdirSync(join(wt, 'docs'), {recursive: true});
  writeFileSync(join(wt, 'docs/search.txt'), 'the docs\n'); commit('the second task\'s own file');
  assert.deepEqual([...deliveredTasks(wt, 'p1')], [[1, 3]], 'the file of the same name elsewhere belongs to the second task, not the first');
  writeFileSync(search, 'CHANGED\n'); commit('a change to the first task\'s own file');
  assert.deepEqual([...deliveredTasks(wt, 'p1')], [], 'a change to the exact file the first task names breaks its evidence');
}));

// ---- complete outcomes only (plan delivery-check-coordination, task 8): the latest incomplete result is not a delivery.
test('coordination: task outcome — the latest incomplete task outcome cannot be taken as delivered', () => inRepo(repo => {
  const wt = delivered(repo), ledger = join(wt, 'plans/p1/ledger.md'), commit = m => { git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', m); };
  assert.deepEqual([...deliveredTasks(wt, 'p1')], [[1, 3]], 'the complete evidence delivers the task');
  // A later entry of the same task records the same work as only partly done, and the terms and code it read still hold.
  const text = read(ledger), last = parseLedger(text).entries.findLast(e => e.header.some(h => h.key === 'kind' && h.value === 'evidence'));
  const partial = last.raw.replace(/^outcome: .*$/m, 'outcome: partly done');
  assert.notEqual(partial, last.raw, 'the incomplete outcome is recorded');
  writeFileSync(ledger, appendEntry(text, partial));
  commit('a later partly done outcome');
  assert.deepEqual([...deliveredTasks(wt, 'p1')], [], 'an incomplete latest outcome is not delivered, whatever the earlier pass said');
}));

// ---- one proof where there is genuine equivalence (plan delivery-check-coordination, task 9): a task's Proof that is the
// project's check itself needs no second run, and a different command, selection or expectation still runs its own.
const CHECK_CMD = 'echo run >> "$GOVKIT_FIXTURE_TRACE"; grep -qx DELIVERED-FILE search.txt';
function buildEquivalent(repo, {proof} = {}) {
  seed(repo);
  writeFileSync(join(repo, 'govkit.yaml'), `check:\n  command: ["sh", "-c", ${JSON.stringify(CHECK_CMD)}]\n  timeout: 20\n`);
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'a project check');
  approveIntent(repo);
  const wt = openAndPlan(repo, {plan: PLAN().replace(/^Proof: .*/m, `Proof: ${proof ?? `\`${CHECK_CMD}\` exits 0`}`)});
  passPlanReview(wt); execute(wt, 'p1');
  return wt;
}
// The shell commands record each execution outside the candidate, so the runs are counted, not inferred.
function countRuns(wt) {
  const file = join(git(wt, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim(), 'coordination.trace'), old = process.env.GOVKIT_FIXTURE_TRACE;
  writeFileSync(file, ''); process.env.GOVKIT_FIXTURE_TRACE = file;
  try { const dc = check(wt); return {dc, runs: readFileSync(file, 'utf8').split('\n').filter(Boolean).length}; }
  finally { if (old === undefined) delete process.env.GOVKIT_FIXTURE_TRACE; else process.env.GOVKIT_FIXTURE_TRACE = old; }
}
test('coordination: proof reuse — a proof that is the project check itself runs once, while another command or expectation runs its own', () => {
  // Controls first: a different command, and the same command with a stated output the check does not state, are not equivalent.
  for (const [why, proof] of [
    ['another command', '`echo run >> "$GOVKIT_FIXTURE_TRACE"; grep -q DELIVERED-FILE search.txt` exits 0'],
    ['the same command with a stated output the check does not state', `\`${CHECK_CMD}\` exits 0 and prints \`DELIVERED-FILE\``],
  ]) {
    const r = inRepo(repo => countRuns(buildEquivalent(repo, {proof})));
    assert.equal(r.dc.state, 'passed', `${why}: the check still passes`);
    assert.equal(r.runs, 2, `${why} is not equivalent, so it runs its own: ${r.runs}`);
  }
  const once = inRepo(repo => countRuns(buildEquivalent(repo)));
  assert.equal(once.dc.state, 'passed');
  assert.equal(once.runs, 1, `the equivalent proof and project check ran once: ${once.runs}`);
});
