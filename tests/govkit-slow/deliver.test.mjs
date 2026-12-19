// The mechanical delivery check (deliver.mjs): the proofs it runs, the files it compares, the draft it fills, and who reviews the delivery.
// On scratch repositories; no test starts a session.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, readFileSync, rmSync, mkdirSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {execFileSync, spawn, spawnSync} from 'node:child_process';
import {withCheckLock} from '../../govkit/bin/lib/check-lock.mjs';
import {followUpsOf} from '../../govkit/bin/lib/follow-up-state.mjs';
import {level as setLevel} from '../../govkit/bin/lib/level.mjs';
import {start} from '../../govkit/bin/lib/action.mjs';
import {reviewedPlan} from '../../govkit/bin/lib/plan-state.mjs';
import {recordNew, recordSubmit} from '../../govkit/bin/lib/record-cmd.mjs';
import {codeId, codeTree} from '../../govkit/bin/lib/git-store.mjs';
import {BEGIN, END} from '../../govkit/bin/lib/install.mjs';
import {next} from '../../govkit/bin/lib/action.mjs';
import {changedLines, deliverCheck, deliverCheckCommand, backgroundCheck, needsFresh, filesSince, deliveredTasks, reviewBase, worktreeProof, reviewReadiness, repairTasks, pendingTaskList, refreshStaleProofs} from '../../govkit/bin/lib/deliver.mjs';
import {whoReviews, reuseSentence, mechanicalCheck, mechanicalCheckDocument, verdictFlag, freshDecision, chooseProof, expectedMatches, proofCoveredByCheck, kept, proofsByTask, verdictsOfMech, sameInputs, scopeOf, sameScope, checkWakeDelay, termsOf, completedProofState, isCommandFreeVerify} from '../../govkit/bin/lib/deliver-core.mjs';
import {readGatesConfigFromText} from '../../govkit/bin/lib/gates-config.mjs';
import {draftPlan} from '../../govkit/bin/lib/place-state.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {hold} from '../../govkit/bin/lib/level.mjs';
import {commandsOf, commandsFor} from '../../govkit/bin/lib/proof-results.mjs';
import {parsePlan, assignmentOf} from '../../govkit/bin/lib/plan.mjs';
import {begin as beginRun, finish as finishRun, readRun} from '../../govkit/bin/lib/verification-run.mjs';
import {validateEntry, parseLedger, appendEntry} from '../../govkit/bin/lib/records.mjs';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';
import {git, inRepo, ctx, refused, fill, read, seed, PURPOSE, approveIntent, PLAN, CHANGE_PLAN, kitRoot, KIT, NOLAUNCH, route, built} from '../govkit/fixtures.mjs';
import {openAndPlan, planSimple, passPlanReview, execute, draftsIn} from '../govkit/flow.mjs';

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

test('pure: freshDecision chooses the reviewer from plain check, evidence, line facts, and gates.yaml', () => {
  const gatesCfg = readGatesConfigFromText(readFileSync(join(kitRoot, 'config', 'gates.yaml'), 'utf8')).config;
  const ev = worker => [{header: [{key: 'kind', value: 'evidence'}, {key: 'task', value: '1'}, {key: 'worker', value: worker}]}];
  const rated = (risk, write = '`README.md`') => parsePlan(`# Plan: p1\n\nItems: alpha\nRisk: ${risk}: REASON-OF-RISK\nOpenness: low: one way\nReach: low: one file\n\n## Meaning\n\nA thing.\n\n## Tasks\n\n### 1. T\n\nRealizes: Notes can be searched\nWrite: ${write}\nRead: \`README.md\`\nVerify: command\n- 1.1 ${write}: change\nProof: \`test -f README.md\` passes\nWhere: a worker\n`);
  assert.deepEqual(freshDecision({name: 'p1', plan: null, es: [], dc: {state: 'running', runId: 'r1'}, current: false, wait: 'the delivery check of p1 is running (run r1)'}),
    {missing: true, wait: 'the delivery check of p1 is running (run r1)'});
  const recheck = freshDecision({name: 'p1', plan: rated('middle'), es: ev('w1'), dc: {flags: ['new doubt']}, current: true, lines: 32, was: {number: 4}, since: 'abcdef1234567890', moved: 7, gatesConfig: gatesCfg});
  assert.equal(recheck.mode, 'isolated');
  const sameCtx = freshDecision({name: 'p1', plan: rated('middle'), es: ev('w1 · model'), dc: {flags: []}, current: true, lines: 5, fileCount: 1, files: ['README.md'], gatesConfig: gatesCfg});
  assert.equal(sameCtx.fresh, false); assert.equal(sameCtx.mode, 'same-context');
  const highRisk = freshDecision({name: 'p1', plan: rated('high'), es: ev('w1 · model'), dc: {flags: []}, current: true, lines: 5, fileCount: 1, files: ['README.md'], gatesConfig: gatesCfg});
  assert.equal(highRisk.fresh, true); assert.equal(highRisk.mode, 'isolated');
  assert.match(highRisk.why, /the work's risk is rated high \(REASON-OF-RISK\)/);
  const flagged = freshDecision({name: 'p1', plan: rated('middle'), es: ev('w1'), dc: {flags: ['unplanned file (1)']}, current: true, lines: 5, fileCount: 1, files: ['README.md'], gatesConfig: gatesCfg});
  assert.equal(flagged.fresh, true); assert.equal(flagged.mode, 'isolated');
  assert.match(flagged.why, /the mechanical check flagged: unplanned file \(1\)/);
  const tooBig = freshDecision({name: 'p1', plan: rated('middle'), es: ev('w1'), dc: {flags: []}, current: true, lines: 151, fileCount: 1, files: ['README.md'], gatesConfig: gatesCfg});
  assert.equal(tooBig.fresh, true); assert.equal(tooBig.mode, 'isolated');
  assert.match(tooBig.why, /the change exceeds same-context review bounds/);
  const both = freshDecision({name: 'p1', plan: rated('high'), es: ev('w1'), dc: {flags: ['unplanned file (1)']}, current: true, lines: 5, fileCount: 1, files: ['README.md'], gatesConfig: gatesCfg});
  assert.equal(both.fresh, true); assert.equal(both.mode, 'isolated');
  assert.match(both.why, /the work's risk is rated high \(REASON-OF-RISK\); and the mechanical check flagged: unplanned file \(1\)/);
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
  assert.match(mechanicalCheck({project: 'not run', state: 'not run'}), /\nflags: none$/);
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

test('who reviews: a flag needs a fresh reviewer; the owner may say the planner reviews in context, and the entry records the words', () => inRepo(repo => {
  const wt = delivered(repo, {files: {'search.txt': 'a\n', 'extra.txt': 'b\n'}});
  start(ctx(wt), {action: 'delivery-review', name: 'p1'});
  fill(draftOf(wt));
  refused('needs-independent', () => route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed'}), 'stop');
  assert.throws(() => route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed'}), /the mechanical check flagged: unplanned file \(1\); this review is independent: run govkit hand p1 --unit delivery-review, or, if the owner says the planner may review it, route again with --owner/);
  route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed', owner: 'I read the flag; extra.txt is fine'});
  assert.match(git(wt, 'show', 'HEAD:plans/p1/ledger.md'), /\nreviewer: same context · model unknown · the owner said: I read the flag; extra\.txt is fine\n/);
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

test('change.md: editing # Delivery on the simple path keeps reviewBase unchanged; editing # Plan invalidates it', () => inRepo(repo => {
  const {wt} = planSimple(repo, {format: 'change.md', plan: CHANGE_PLAN('p1', ['alpha'], 'Items: alpha\n\n## Ratings & models\nRisk: low: small\nOpenness: low: clear\nReach: low: one file\n', SIMPLE())}), first = reviewedPlan(wt, T).commit;
  const itemsTrailer = /^Govkit-Items: .*$/m.exec(git(wt, 'log', '-1', '--format=%B', first))[0];
  const planWritten = `planning: plan written (plan p1)\n\nGovkit-Action: planning\nGovkit-Route: plan written\nGovkit-Target: plan p1\nGovkit-To: execute\nGovkit-Session: s1\n${itemsTrailer}\n`;
  const changePath = join(wt, 'plans/p1/change.md');
  writeFileSync(changePath, read(changePath).trimEnd() + '\n\n# Delivery\n\n## Diff summary\n- `search.txt`\n');
  git(wt, 'add', 'plans/p1/change.md');
  git(wt, 'commit', '-q', '-m', planWritten);
  assert.notEqual(git(wt, 'rev-parse', 'HEAD').trim(), first);
  assert.equal(reviewBase(wt, T), first, '# Delivery edit does not invalidate reviewBase');
  writeFileSync(changePath, read(changePath).replace('- sync.', '- sync, later.'));
  git(wt, 'add', 'plans/p1/change.md');
  git(wt, 'commit', '-q', '-m', planWritten);
  const changed = git(wt, 'rev-parse', 'HEAD').trim();
  assert.equal(reviewBase(wt, T), changed, 'editing # Plan moves reviewBase');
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
test('coordination: proof reuse — a proof that is the project check itself runs once', () => {
  const once = inRepo(repo => countRuns(buildEquivalent(repo)));
  assert.equal(once.dc.state, 'passed');
  assert.equal(once.runs, 1, `the equivalent proof and project check ran once: ${once.runs}`);
});


test('unified-1 terms bind the assignment projection and Verify mode while legacy terms stay unchanged', () => {
  const task = {n: 1, title: 'Do', realizes: 'r', stepsText: '- 1.1 f: x', proof: 'none', readText: 'r', readPaths: [], write: [{path: 'f'}], mechanical: null,
    verify: 'structural', verifyText: 'structural', actions: [], where: 'a worker', profile: {name: 'executor', reason: 'w'}, fresh: true};
  const base = JSON.parse(termsOf(task));
  assert.equal(base.verify, 'structural'); assert.equal(base.mechanical, null);
  assert.equal(base.proof.command, null);
  assert.notEqual(termsOf({...task, verify: 'observation'}), termsOf(task), 'changing Verify invalidates the terms');
  const legacy = {fresh: false, title: 'Old', realizes: 'r', stepsText: 's', proof: '`test -f f` passes', read: 'raw', where: 'a worker', verify: 'observation'};
  assert.equal(termsOf(legacy), ['Old', 'r', 's', '`test -f f` passes', 'raw', 'a worker'].join('\n'), 'a legacy task keeps its old term text');
});

test('worktreeProof reads the assignment Verify mode: observation and command-free structural run no command, command tasks run the proof', () => inRepo(repo => {
  writeFileSync(join(repo, 'f.txt'), 'one\n');
  const obs = worktreeProof(repo, {name: 'p1', assignment: assignmentOf({n: 1, write: [{path: 'f.txt'}], read: [], proof: 'a reviewer reads it', proofCommand: '', proofExpected: 'a reviewer reads it', verify: 'observation'})});
  assert.equal(obs.ok, true); assert.equal(obs.verdict, 'observation'); assert.equal(obs.command, null);
  const struct = worktreeProof(repo, {name: 'p1', assignment: assignmentOf({n: 1, write: [{path: 'f.txt'}], read: [], proof: 'none', proofCommand: '', proofExpected: 'none', verify: 'structural'})});
  assert.equal(struct.ok, true); assert.equal(struct.verdict, 'structural'); assert.equal(struct.command, null);
  const cmd = worktreeProof(repo, {name: 'p1', assignment: assignmentOf({n: 1, write: [{path: 'f.txt'}], read: [], proof: '`test -f f.txt` shows it', proofCommand: 'test -f f.txt', proofExpected: 'shows it', verify: 'command'})});
  assert.equal(cmd.ok, true); assert.equal(cmd.verdict, 'passed'); assert.equal(cmd.command, 'test -f f.txt');
  // Legacy callers passing only a proof object keep the command proof path.
  const old = worktreeProof(repo, {name: 'p1', proof: {command: 'test -f f.txt', expected: 'shows it'}});
  assert.equal(old.ok, true); assert.equal(old.command, 'test -f f.txt');
}));

test('Gate 6 reviewer choice follows trusted gates.yaml (protected low -> isolated, clean small in-context -> none, worker within 150L/5F -> same-context)', () => {
  const gatesCfg = readGatesConfigFromText(readFileSync(join(kitRoot, 'config', 'gates.yaml'), 'utf8')).config;
  const ev = worker => [{header: [{key: 'kind', value: 'evidence'}, {key: 'task', value: '1'}, {key: 'worker', value: worker}]}];
  const planWith = ({risk = 'low', write = '`README.md`', where = 'a worker'} = {}) => parsePlan(`# Plan: p1\n\nItems: alpha\nRisk: ${risk}: REASON-OF-RISK\nOpenness: low: one way\nReach: low: one file\n\n## Tasks\n\n### 1. T\n\nRealizes: Notes can be searched\nWrite: ${write}\nRead: \`README.md\`\nVerify: command\n- 1.1 ${write}: change\nProof: \`test -f README.md\` passes\nWhere: ${where}\n`);
  const prot = freshDecision({name: 'p1', plan: planWith({risk: 'low', write: '`govkit/bin/x.mjs`'}), es: ev('w1'), dc: {flags: []}, current: true, lines: 5, fileCount: 1, files: ['govkit/bin/x.mjs'], gatesConfig: gatesCfg});
  assert.equal(prot.fresh, true); assert.equal(prot.mode, 'isolated');
  const inCtx = freshDecision({name: 'p1', plan: planWith({risk: 'low', write: '`README.md`', where: 'here: README.md'}), es: ev('this session'), dc: {flags: []}, current: true, lines: 12, fileCount: 1, files: ['README.md'], gatesConfig: gatesCfg});
  assert.equal(inCtx.fresh, false); assert.equal(inCtx.none, true); assert.equal(inCtx.mode, 'none');
  const workerOk = freshDecision({name: 'p1', plan: planWith({risk: 'middle', write: '`src/a.js`'}), es: ev('w1 · model'), dc: {flags: []}, current: true, lines: 120, fileCount: 4, files: ['src/a.js', 'src/b.js', 'src/c.js', 'src/d.js'], gatesConfig: gatesCfg});
  assert.equal(workerOk.fresh, false); assert.equal(workerOk.mode, 'same-context');
  const workerOverLines = freshDecision({name: 'p1', plan: planWith({risk: 'middle', write: '`src/a.js`'}), es: ev('w1 · model'), dc: {flags: []}, current: true, lines: 151, fileCount: 4, files: ['src/a.js', 'src/b.js', 'src/c.js', 'src/d.js'], gatesConfig: gatesCfg});
  assert.equal(workerOverLines.fresh, true); assert.equal(workerOverLines.mode, 'isolated');
});

test('reviewReadiness rejects running or non-current checks and trusted gates.yaml policy change invalidates prior reused check results', () => inRepo(repo => {
  const gatesText = readFileSync(join(kitRoot, 'config', 'gates.yaml'), 'utf8');
  mkdirSync(join(repo, 'govkit', 'config'), {recursive: true});
  writeFileSync(join(repo, 'govkit', 'config', 'gates.yaml'), gatesText);
  writeFileSync(join(repo, 'govkit.yaml'), 'check:\n  command: ["true"]\n  timeout: 20\n');
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'seed trusted gates.yaml and govkit.yaml');
  const wt = delivered(repo);
  const base = reviewBase(wt, T);
  const dc1 = deliverCheck(wt, {name: 'p1', base});
  assert.equal(dc1.state, 'passed');
  const ready1 = reviewReadiness(wt, T, {base, held: dc1});
  assert.equal(ready1.ready, true);
  // Running check is rejected
  const runningClaim = beginRun(wt, {name: 'p1', inputs: {version: 1, project: 'a'.repeat(64), proofs: {1: 'b'.repeat(64)}}, request: {project: true, tasks: null, limit: 120}, ceiling: 60});
  assert.equal(runningClaim.started, true);
  const whileRunning = reviewReadiness(wt, T, {base});
  assert.equal(whileRunning.ready, false);
  assert.equal(whileRunning.state, 'running');
  finishRun(wt, {name: 'p1', id: runningClaim.id, state: 'failed', output: 'failed'});
  // Non-current check (code moved) is rejected
  writeFileSync(join(wt, 'search.txt'), 'moved\n'); git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'move code');
  const nonCurrent = reviewReadiness(wt, T, {base, held: dc1});
  assert.equal(nonCurrent.ready, false);
  // Trusted gates.yaml policy change on main invalidates prior reused check results
  const dc2 = deliverCheck(wt, {name: 'p1', base});
  assert.equal(dc2.state, 'passed');
  assert.ok(dc2.inputs.policyDigest, 'check inputs bind trusted gates.yaml policyDigest');
  writeFileSync(join(repo, 'govkit', 'config', 'gates.yaml'), gatesText.replace('in_context_max_lines: 50', 'in_context_max_lines: 40'));
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'tighten trusted gates.yaml');
  const afterPolicy = reviewReadiness(wt, T, {base, held: dc2});
  assert.equal(afterPolicy.ready, false, 'trusted policy change invalidates prior held check');
  const dc3 = deliverCheck(wt, {name: 'p1', base, prior: [dc2]});
  assert.equal(dc3.reused, false, 'trusted policy change prevents reusing prior check results');
}));

test('deliver, hand, place-state, and record agree on gate verdicts while preserving hold, planner ownership, and pre-approval guards', () => inRepo(repo => {
  const gatesText = readFileSync(join(kitRoot, 'config', 'gates.yaml'), 'utf8');
  mkdirSync(join(repo, 'govkit', 'config'), {recursive: true});
  writeFileSync(join(repo, 'govkit', 'config', 'gates.yaml'), gatesText);
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'seed trusted gates.yaml');
  seed(repo); approveIntent(repo);
  start(ctx(repo), {action: 'planning', name: 'p0'});
  setLevel(ctx(repo), {name: 'p0', words: ['risk', 'low', 'openness', 'low', 'reach', 'low'],
    why: ['one file', 'one way', 'one file']});
  const drafted = read(draftPlan(ctx(repo), {name: 'p0', items: 'alpha'}).path);
  assert.match(drafted, /^Where: a worker$/m, 'Gate 5 protected capability delta selects Where: a worker in drafted plan');
  const wt = openAndPlan(repo, {plan: PLAN()});
  passPlanReview(wt);
  // Pre-approval / hold preservation
  hold(ctx(wt), {name: 'p1', owner: 'wait for owner check'});
  refused('held', () => hand(ctx(wt), {name: 'p1', unit: 'tasks'}), 'stop');
  hold(ctx(wt), {name: 'p1', go: true, owner: 'resume'});
  // Pre-delivery check guard: hand refuses delivery-review when no current check is ready
  execute(wt, 'p1');
  start(ctx(wt), {action: 'delivery-review', name: 'p1'});
  beginRun(wt, {name: 'p1', inputs: {version: 1, project: 'a'.repeat(64), proofs: {1: 'b'.repeat(64)}}, request: {project: true, tasks: null, limit: 120}, ceiling: 60});
  const startFile = join(draftsIn(wt), '.start.json'), st = JSON.parse(read(startFile));
  delete st.deliverCheck; writeFileSync(startFile, JSON.stringify(st));
  refused('check-not-ready', () => hand({...ctx(wt), launcher: {kind: 'cli'}}, {name: 'p1', unit: 'delivery-review'}), 'stop');
}));

test('post-hoc diff hunk escalation and warm-anchor escalation in freshDecision', () => {
  const gatesCfg = readGatesConfigFromText(readFileSync(join(kitRoot, 'config', 'gates.yaml'), 'utf8')).config;
  const ev = worker => [{header: [{key: 'kind', value: 'evidence'}, {key: 'task', value: '1'}, {key: 'worker', value: worker}]}];
  const lowPlan = parsePlan('# Plan: p1\n\nItems: alpha\nRisk: low: one file\nOpenness: low: one way\nReach: low: one file\n\n## Tasks\n\n### 1. T\n\nRealizes: Notes can be searched\nWrite: `README.md`\nRead: `README.md`\nVerify: command\n- 1.1 `README.md`: change\nProof: `test -f README.md` passes\nWhere: here: README.md\n');
  const hunkEsc = freshDecision({
    name: 'p1', plan: lowPlan, es: ev('this session'), dc: {flags: []}, current: true,
    lines: 10, fileCount: 1, files: ['README.md'], diffHunks: 4, was: {number: 2}, since: 'abcdef1234567890', moved: 2, gatesConfig: gatesCfg,
  });
  assert.equal(hunkEsc.fresh, true);
  assert.equal(hunkEsc.mode, 'isolated');
  assert.equal(hunkEsc.gates.byGate[5].isolated, true);
  assert.equal(hunkEsc.gates.byGate[6].reviewerMode, 'isolated');

  const warmEsc = freshDecision({
    name: 'p1', plan: lowPlan, es: ev('this session'), dc: {flags: []}, current: true,
    lines: 5, fileCount: 1, files: ['README.md'], diffHunks: 1, warmAnchor: 'middle', gatesConfig: gatesCfg,
  });
  assert.equal(warmEsc.fresh, true);
  assert.equal(warmEsc.mode, 'isolated');
  assert.equal(warmEsc.gates.byGate[5].isolated, true);
  assert.equal(warmEsc.gates.byGate[6].reviewerMode, 'isolated');
});

test('deliverCheck unconditionally records run evidence even when Gate 6 reviewerMode is none', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const plan = PLAN().replace(/^Proof: .*/m, 'Proof: a reviewer reads it').replace(/^Where: .*/m, 'Where: here: search.txt');
  const wt = openAndPlan(repo, {plan});
  passPlanReview(wt);
  execute(wt, 'p1', undefined, undefined, 'this session');
  const base = reviewBase(wt, T);
  const dc = deliverCheck(wt, {name: 'p1', base, project: false});
  assert.equal(dc.state, 'not run');
  const rec = readRun(wt, 'p1');
  assert.ok(rec, 'deliverCheck writes a verification run record even with no commands or project check');
  assert.equal(rec.state, 'passed');
  const ready = reviewReadiness(wt, T, {base, project: false});
  assert.equal(ready.ready, true);
  assert.equal(ready.state, 'passed');
}));

test('repairTasks and pendingTaskList annotate reopened tasks with executionDecision and warmAnchorFresh', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const plan = PLAN().replace(/^Where: .*/m, 'Where: here: search.txt');
  const wt = openAndPlan(repo, {plan});
  passPlanReview(wt);
  execute(wt, 'p1');
  const ledgerPath = join(wt, 'plans/p1/ledger.md');
  const nextNum = parseLedger(read(ledgerPath)).entries.at(-1).number + 1;
  const reviewRaw = `entry: ${nextNum}\nkind: delivery-review\nrecord: plan-ledger\nplan: p1\naction: delivery-review\nroute: findings\ndate: 2026-12-18\nsession: s1\nauthority: none needed\nbase: ${git(wt, 'rev-parse', 'HEAD').trim().slice(0, 9)}\nsummary: reopen task 1\nreviewer: independent\n\n## Findings\n- [open] [F1] fix search.txt · evidence: missing · touches: delivery\n`;
  writeFileSync(ledgerPath, appendEntry(read(ledgerPath), reviewRaw));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'delivery-review: findings');

  // Pin disposition without refreshing the warm anchor
  const dispCommitMsg = `planning: delivery corrected (plan p1)\n\nGovkit-Action: planning\nGovkit-Route: delivery corrected\nGovkit-Target: plan p1\nGovkit-Review-Entry: ${nextNum}\nGovkit-Disposition: ${nextNum}.1=1`;
  git(wt, 'commit', '--allow-empty', '-q', '-m', dispCommitMsg);

  const reopenedNums = repairTasks(wt, 'p1');
  assert.deepEqual(reopenedNums, [1]);
  const detailed = repairTasks(wt, 'p1', null, {detailed: true});
  assert.equal(detailed[0].warmAnchorFresh, false, 'pre-finding warm anchor is marked stale');
  assert.equal(detailed[0].executionDecision.mode, 'worker');
  const pending = pendingTaskList(wt, 'p1');
  assert.equal(pending.length, 1);
  assert.equal(pending[0].warmAnchorFresh, false);
  assert.ok(pending[0].executionDecision);

  // Record a fresh warm anchor after the finding
  const planPath = join(wt, 'plans/p1/plan.md');
  writeFileSync(planPath, read(planPath).replace('Where: here: search.txt', 'Where: here: search.txt (re-anchored)'));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'planning: refresh warm anchor');

  const pendingFresh = pendingTaskList(wt, 'p1');
  assert.equal(pendingFresh[0].warmAnchorFresh, true, 'warm anchor updated after finding is marked fresh');
  assert.equal(pendingFresh[0].executionDecision.mode, 'worker');
}));

test('pure: completedProofState decouples immutable completion from proof freshness', () => {
  assert.equal(isCommandFreeVerify('observation'), true);
  assert.equal(isCommandFreeVerify('structural'), true);
  assert.equal(isCommandFreeVerify('command'), false);
  assert.deepEqual(completedProofState({completed: false}), {completed: false, drafted: false, proofState: 'incomplete', needsRefresh: false});
  assert.deepEqual(completedProofState({completed: true, verify: 'observation'}), {completed: true, drafted: false, proofState: 'command-free', needsRefresh: false});
  assert.deepEqual(completedProofState({completed: true, drafted: true, verify: 'structural'}), {completed: true, drafted: true, proofState: 'command-free', needsRefresh: false});
  assert.deepEqual(completedProofState({completed: true, verify: 'command', currentProofId: 'abc', recordedProofId: 'abc'}), {completed: true, drafted: false, proofState: 'valid', needsRefresh: false});
  assert.deepEqual(completedProofState({completed: true, verify: 'command', codeMatches: true}), {completed: true, drafted: false, proofState: 'valid', needsRefresh: false});
  assert.deepEqual(completedProofState({completed: true, drafted: true, verify: 'command', currentProofId: 'def', recordedProofId: 'abc'}), {completed: true, drafted: true, proofState: 'stale', needsRefresh: true});
});

test('deliveredTasks and pendingTaskList keep completed tasks across shared Write edits, appended tasks, and candidate plan/tree forwarding', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const twoTaskPlan = `${PLAN().trimEnd()}\n\n### 2. Second\nRealizes: Notes can be searched\nWrite: \`README.md\`\nRead: none\n- 2.1 \`README.md\`: edit again\nVerify: command\nProof: \`test -f README.md\` exists\nWhere: here\nProfile: executor: small edit\n`;
  const wt = openAndPlan(repo, {plan: twoTaskPlan});
  const planPath = join(wt, 'plans/p1/plan.md');
  const ledgerPath = join(wt, 'plans/p1/ledger.md');
  writeFileSync(join(wt, 'shared.txt'), 'v1\n');
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'task 1 work');
  const evNum = parseLedger(read(ledgerPath)).entries.at(-1).number + 1;
  const ev1 = `entry: ${evNum}\nkind: evidence\nrecord: plan-ledger\nplan: p1\naction: execute\nroute: pending\ndate: 2026-12-18\nsession: s1\nauthority: none needed\nbase: ${git(wt, 'rev-parse', 'HEAD').trim().slice(0, 9)}\nsummary: task 1 done\ntask: 1\noutcome: done\nworker: executor\n\n## Proof observed\n- \`test -f shared.txt\` passed\n`;
  writeFileSync(ledgerPath, appendEntry(read(ledgerPath), ev1));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'task 1 evidence');

  // Task 2 (Where: here) edits the shared file
  writeFileSync(join(wt, 'README.md'), 'v2\n');
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'task 2 shared edit');
  assert.ok(deliveredTasks(wt, 'p1').has(1), 'task 1 stays delivered when task 2 edits README.md');
  const pending = pendingTaskList(wt, 'p1');
  assert.deepEqual(pending.map(t => t.n), [2], 'task 1 is not re-queued');

  // Candidate plan with a newly appended task 3 forwarded via pendingTaskList
  const appendedPlan = `${read(planPath).trimEnd()}\n\n### 3. Appended\nRealizes: Notes can be searched\nWrite: \`new: extra.txt\`\nRead: none\n- 3.1 new: \`extra.txt\`: add extra file\nVerify: observation\nProof: observed\nWhere: a worker\nProfile: executor\n`;
  const pendingWithAppended = pendingTaskList(wt, 'p1', null, {plan: appendedPlan, tree: 'HEAD'});
  assert.deepEqual(pendingWithAppended.map(t => t.n), [2, 3], 'forwarded candidate plan keeps task 1 delivered and queues task 2 and appended task 3');
}));

test('refreshStaleProofs skips valid/command-free proofs, refreshes stale command proofs, and stops on failure without reopening', () => inRepo(repo => {
  const wt = delivered(repo, {proof: '`test -f README.md` shows it'});
  let calls = 0;
  const runFake = (r, args) => { calls++; return {ok: true, verdict: 'passed', command: args.assignment?.proof?.command ?? 'cmd', boundedOutput: 'ok', inputs: {id: 'refreshed-id'}}; };

  // Code matches committed evidence: no duplicate run
  const validRes = refreshStaleProofs(wt, 'p1', {runProof: runFake});
  assert.equal(validRes.ok, true);
  assert.equal(calls, 0, 'does not re-run when code matches committed proof');
  assert.equal(validRes.results[0].status, 'skipped-valid');

  // Same-run draft pass with matching recorded proof id: no duplicate run
  const draftEntry = {number: 99, header: [{key: 'kind', value: 'evidence'}, {key: 'task', value: '1'}, {key: 'outcome', value: 'done'}], body: '## Proof observed\nok', raw: ''};
  const draftValid = refreshStaleProofs(wt, 'p1', {extra: [draftEntry], recordedProofs: {1: validRes.refreshedProofs[1]}, runProof: runFake});
  assert.equal(draftValid.ok, true);
  assert.equal(calls, 0, 'does not re-run when recordedProofs matches currentProofId');

  // Stale proof refresh failure stops cleanly with finding and reopened: false
  const planPath = join(wt, 'plans/p1/plan.md');
  writeFileSync(planPath, `${read(planPath).trimEnd()}\n\n### 2. Shared\nRealizes: Notes can be searched\nWrite: \`README.md\`\nRead: none\n- 2.1 \`README.md\`: edit README\nVerify: command\nProof: \`true\` ok\nWhere: here\nProfile: executor\n`);
  writeFileSync(join(wt, 'README.md'), 'changed by task 2\n');
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'shared edit');

  const failRes = refreshStaleProofs(wt, 'p1', {runProof: () => ({ok: false, verdict: 'failed', command: 'test', boundedOutput: 'boom'})});
  assert.equal(failRes.ok, false);
  assert.equal(failRes.failedTask, 1);
  assert.equal(failRes.reopened, false);
  assert.match(failRes.finding, /stale proof refresh failed for task 1/);

  // Command-free observation task skips runProof
  const obsPlan = read(planPath).replace(/^Proof: .*$/m, 'Verify: observation\nProof: observed');
  const obsRes = refreshStaleProofs(wt, 'p1', {plan: obsPlan, extra: [draftEntry], runProof: () => { throw new Error('should not run'); }});
  assert.equal(obsRes.ok, true);
  assert.equal(obsRes.results[0].status, 'skipped-command-free');
}));

test('refreshStaleProofs honors task.proof line (including exits N) and skips non-command prose after a Where: here edit', () => inRepo((wt) => {
  const planPath = join(wt, 'plans/p1/plan.md');
  writeFileSync(join(wt, 'ok.mjs'), 'export const v = 1;\n');
  mkdirSync(join(wt, 'plans/p1'), {recursive: true});
  const planText = [
    '# Intent', '', 'Test plan.', '', '# Plan', '', '## Tasks', '',
    '### 1. Check exit code',
    'Realizes: exit code check',
    'Write: `ok.mjs`',
    'Read: none',
    '- 1.1 `ok.mjs`: add v',
    'Verify: command',
    'Proof: `node -e "process.exit(2)"` exits 2',
    'Where: here',
    'Profile: executor', '',
  ].join('\n');
  writeFileSync(planPath, planText);
  git(wt, 'add', '.');
  git(wt, 'commit', '-q', '-m', 'add plan');

  const draftEntry = {
    number: 1,
    header: [
      {key: 'kind', value: 'evidence'},
      {key: 'task', value: '1'},
      {key: 'outcome', value: 'done'},
    ],
    body: '## Proof observed\nok',
    raw: '',
  };

  const res = refreshStaleProofs(wt, 'p1', {plan: planText, extra: [draftEntry]});
  assert.equal(res.ok, true);
  assert.equal(res.results[0].status, 'refreshed');
  assert.equal(res.results[0].verdict, 'passed');
}));

// ---- Smoke: the plan's `## Smoke` declaration against the trusted smoke paths, as Gate 6 of `advance` judges it.
const SMOKE_CMD = 'test -f bin/tool.mjs';
const smokePlan = (smoke, write = 'bin/tool.mjs') => parsePlan(`# Plan: p1\n\nItems: alpha\nRisk: low: small\nOpenness: low: one way\nReach: low: one file\n\n## Meaning\n\nA thing.\n\n${smoke === null ? '' : `## Smoke\n\n${smoke}\n\n`}## Tasks\n\n### 1. T\n\nRealizes: Notes can be searched\nWrite: \`${write}\`\nRead: \`README.md\`\nVerify: command\n- 1.1 \`${write}\`: change\nProof: \`${SMOKE_CMD}\` passes\nWhere: here: the tool entry\n`);
const SMOKE_OK = `\`${SMOKE_CMD}\` (Task 1) runs the real tool file`;
const TRUSTED = {paths: ['bin/', 'cli/'], weaker: []};
const smokeFresh = (plan, {file = 'bin/tool.mjs', verdict = 'passed', trusted = TRUSTED, es = [], dc = {}} = {}) => {
  const cfg = readGatesConfigFromText(readFileSync(join(kitRoot, 'config', 'gates.yaml'), 'utf8')).config;
  return freshDecision({name: 'p1', plan, es, dc: {flags: [], verdicts: {project: 'passed', tasks: {1: verdict}}, inputs: {proofs: {1: 'a'.repeat(64)}}, ...dc}, current: true, lines: 5, fileCount: 1, files: [file], gatesConfig: cfg, smokeTrusted: trusted});
};

test('pure: freshDecision refuses an applicable CLI change that is undeclared, exempted without cause, stale, failed or mocked-only, and accepts current passing smoke evidence', () => {
  const refused = (plan, o) => {
    const need = smokeFresh(plan, o);
    assert.equal(need.mode, 'isolated');
    assert.equal(need.gates.byGate[6].status, 'fail');
    return need.gates.byGate[6].reasons.filter(r => r.startsWith('smoke:'));
  };
  assert.deepEqual(refused(smokePlan(null)), ['smoke:undeclared']);
  assert.deepEqual(refused(smokePlan('not applicable: the edit is small')), ['smoke:unjustified-exemption']);
  assert.deepEqual(refused(smokePlan('works')), ['smoke:malformed-declaration']);
  assert.deepEqual(refused(smokePlan('`node other.mjs` (Task 1) runs it')), ['smoke:unbound-proof']);
  assert.deepEqual(refused(smokePlan(SMOKE_OK), {verdict: 'failed'}), ['smoke:failed-proof']);
  assert.deepEqual(refused(smokePlan(SMOKE_OK), {verdict: 'stale'}), ['smoke:stale-proof']);
  assert.deepEqual(refused(smokePlan(`\`${SMOKE_CMD}\` (Task 1) with the tool mocked`)), ['smoke:mocked-only-proof']);
  assert.deepEqual(refused(smokePlan(SMOKE_OK), {trusted: {...TRUSTED, weaker: ['cli/']}}), ['smoke:branch-weakens-smoke-paths:cli/']);
  const ok = smokeFresh(smokePlan(SMOKE_OK));
  assert.equal(ok.gates.byGate[6].status, 'pass');
  assert.deepEqual(ok.gates.byGate[6].reasons, []);
  assert.equal(ok.mode, 'same-context', 'the real changed path is still reviewed');
  assert.equal(ok.none, undefined);
  const elsewhere = smokeFresh(smokePlan(null, 'docs/a.md'), {file: 'docs/a.md'});
  assert.equal(elsewhere.none, true);
});
