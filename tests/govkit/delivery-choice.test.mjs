// In-memory unit tests for delivery check choice rules (reuse guards, coverage, deferred proofs, feature sets, point 9).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {decideRuns, deferredAction, ceilingOf} from '../../govkit/bin/lib/delivery-choice-core.mjs';
import {passesRun, selectedProjectRun, fixOutcome, reuseAttribution, reusedProofNode, coveredProofNode, projectResult, diffFromPlan, assembleReport} from '../../govkit/bin/lib/delivery-report-core.mjs';
import {VERSION, chooseProof} from '../../govkit/bin/lib/deliver-core.mjs';

const CODE = 'a'.repeat(40);
const OTHER_CODE = 'b'.repeat(40);
const ONTO = 'c'.repeat(40);
const OTHER_ONTO = 'd'.repeat(40);
const POLICY = 'sha256:1111111111111111111111111111111111111111111111111111111111111111';
const OTHER_POLICY = 'sha256:2222222222222222222222222222222222222222222222222222222222222222';
const CHECK = {command: ['sh', '-c', 'echo ok'], timeout: 60, ceiling: 120};
const TASK = {n: 1, verify: 'command', proof: "`sh -c 'echo ok'` prints ok"};

function makeInputs(over = {}) {
  return {
    version: VERSION,
    project: 'proj-id-1',
    policyDigest: POLICY,
    proofs: {1: 'proof-id-1'},
    ...over,
  };
}

function makePrior({inputs = makeInputs(), verdicts = {project: 'passed', tasks: {1: 'passed'}}, state = verdicts.project, code = CODE, onto = ONTO} = {}) {
  return {inputs, verdicts, state, code, onto};
}

function runDecide(over = {}) {
  return decideRuns({
    chosen: [TASK],
    inputs: makeInputs(),
    prior: [makePrior()],
    fixSpec: {ids: [], proofs: [], id: null},
    project: true,
    check: CHECK,
    bad: null,
    code: CODE,
    onto: ONTO,
    limit: 30,
    changed: ['a.js'],
    ownFiles: ['a.js'],
    ...over,
  });
}

test('base case: matching project result and proof are reused with nothing to run', () => {
  const out = runDecide();
  assert.ok(out.projectPrior);
  assert.equal(out.runCheck, false);
  assert.equal(out.choices.get(1).kind, 'reuse');
  assert.equal(out.toRun, 0);
  assert.equal(out.message, null);
  assert.equal(ceilingOf(30), 120);
});

test('guard 1: project result is not reused when project inputs differ', () => {
  const out = runDecide({prior: [makePrior({inputs: makeInputs({project: 'other-proj'})})]});
  assert.equal(out.projectPrior, null);
  assert.equal(out.runCheck, true);
  assert.equal(out.choices.get(1).kind, 'reuse');
});

test('guard 2: project result is not reused when policyDigest differs', () => {
  const out = runDecide({
    prior: [makePrior({inputs: makeInputs({policyDigest: OTHER_POLICY}), verdicts: {project: 'passed', tasks: {}}})],
  });
  assert.equal(out.projectPrior, null);
  assert.equal(out.runCheck, true);
});

test('guard 3: project result is not reused when its verdict is timed out', () => {
  const out = runDecide({
    prior: [makePrior({verdicts: {project: 'timed out', tasks: {1: 'passed'}}})],
  });
  assert.equal(out.projectPrior, null);
  assert.equal(out.runCheck, true);
});

test('guard 4: proof result is not reused when proof inputs differ', () => {
  const out = runDecide({
    prior: [makePrior({inputs: makeInputs({proofs: {1: 'other-proof'}})})],
  });
  assert.ok(out.projectPrior);
  assert.equal(out.runCheck, false);
  assert.equal(out.choices.get(1).kind, 'commands');
});

test('guard 5: proof result is not reused when policyDigest differs', () => {
  const out = runDecide({
    prior: [makePrior({inputs: makeInputs({policyDigest: OTHER_POLICY})})],
  });
  assert.equal(out.choices.get(1).kind, 'commands');
});

test('guard 6: reused project pass does not cover a proof when code or default branch differs', () => {
  const coverable = {n: 1, verify: 'command', proof: '`test -s search.txt` exits 0'};
  const check = {command: ['sh', '-c', 'test -s search.txt'], timeout: 60, ceiling: 120};
  const matching = runDecide({
    chosen: [coverable],
    prior: [makePrior({inputs: makeInputs({proofs: {1: 'old'}})})],
    check,
  });
  assert.equal(matching.choices.get(1).commands[0].action, 'covered');

  const diffCode = runDecide({
    chosen: [coverable],
    prior: [makePrior({inputs: makeInputs({proofs: {1: 'old'}}), code: OTHER_CODE})],
    check,
  });
  assert.ok(diffCode.projectPrior);
  assert.equal(diffCode.choices.get(1).kind, 'commands');
  assert.equal(diffCode.choices.get(1).commands[0].action, 'run');

  const diffOnto = runDecide({
    chosen: [coverable],
    prior: [makePrior({inputs: makeInputs({proofs: {1: 'old'}}), onto: OTHER_ONTO})],
    check,
  });
  assert.ok(diffOnto.projectPrior);
  assert.equal(diffOnto.choices.get(1).kind, 'commands');
  assert.equal(diffOnto.choices.get(1).commands[0].action, 'run');
});

test('deferred proof counts as covered only when the project check passed', () => {
  assert.equal(deferredAction('passed'), 'covered');
  assert.equal(deferredAction('failed'), 'run');
  assert.equal(deferredAction('timed out'), 'run');
});

test('feature sets follow ownFiles when wider than changed since the base', () => {
  const check = {
    command: ['sh', '-c', 'exit 0'],
    timeout: 60,
    ceiling: 120,
    feature: {
      timeout: 30,
      ceiling: 60,
      sets: {
        'tests/feature/a.test.mjs': ['a.js'],
        'tests/feature/b.test.mjs': ['b.js'],
      },
    },
  };
  const out = runDecide({
    prior: [],
    check,
    changed: ['a.js'],
    ownFiles: ['a.js', 'b.js'],
  });
  assert.equal(out.runCheck, true);
  assert.deepEqual(out.picked.run, ['tests/feature/a.test.mjs', 'tests/feature/b.test.mjs']);
});

test('point 9: unreadable govkit.yaml or --no-project-check blocks reuse and runs a coverable proof', () => {
  const task = {n: 1, verify: 'command', proof: '`test -s search.txt` exits 0'};
  const check = {command: ['sh', '-c', 'test -s search.txt'], timeout: 60, ceiling: 120};
  const prior = [makePrior({inputs: makeInputs({proofs: {1: 'old'}})})];

  const badYaml = runDecide({chosen: [task], check: null, prior, bad: 'bad yaml'});
  assert.equal(badYaml.projectPrior, null);
  assert.equal(badYaml.runCheck, false);
  assert.equal(badYaml.choices.get(1).commands[0].action, 'run');

  const noProject = runDecide({chosen: [task], check, prior, project: false});
  assert.equal(noProject.projectPrior, null);
  assert.equal(noProject.runCheck, false);
  assert.equal(noProject.choices.get(1).commands[0].action, 'run');
});

test('reused project failure and timed-out proof keep their flags', () => {
  const timedOutTask = {n: 1, verify: 'command', proof: '`test -s a` exits 0'};
  const timedOutPrior = makePrior({
    verdicts: {project: 'failed', tasks: {1: 'timed out'}},
    inputs: makeInputs(),
  });
  timedOutPrior.project = '- Project check: `npm test` failed';
  timedOutPrior.proofs = '- task 1 · `test -s a` · hang: stopped at 120 s · 120 s';
  timedOutPrior.mech = '- Proof lines: task 1 0123456789ab';
  const decided = runDecide({chosen: [timedOutTask], prior: [timedOutPrior]});
  assert.ok(decided.projectPrior);
  assert.equal(decided.choices.get(1).kind, 'reuse');

  const projFail = projectResult({
    project: true,
    check: CHECK,
    bad: null,
    projectPrior: decided.projectPrior,
    runData: null,
  });
  assert.equal(projFail.state, 'failed');
  assert.equal(projFail.flag, 'project check failed');

  const badYaml = projectResult({project: true, check: null, bad: 'bad yaml', projectPrior: null, runData: null});
  assert.equal(badYaml.flag, 'project check not run: govkit.yaml is malformed');

  const timedOutProof = reusedProofNode(timedOutTask, decided.choices.get(1).prior);
  assert.equal(timedOutProof.flag, 'proof timed out, task 1');
});

test('shared pure helpers agree on project success, selected run, fix outcome, and reuse attribution', () => {
  assert.equal(passesRun({timedOut: false, code: 0}), true);
  assert.equal(passesRun({timedOut: false, code: 1}), false);
  assert.equal(passesRun({timedOut: true, code: 0}), false);

  const main = {timedOut: false, code: 0, text: 'main ok'};
  const featBad = {timedOut: false, code: 1, text: 'feat fail', ok: false};
  assert.equal(selectedProjectRun(main, [{r: {ok: true, code: 0}}, {r: featBad}]), featBad);
  assert.equal(selectedProjectRun(main, [{r: {ok: true, code: 0}}]), main);

  const refused = fixOutcome({name: 'demo', fixSpec: {proofs: [{id: 'R1', test: 't'}]}, fixPrior: null, tried: [{id: 'R1', ok: false, text: 'R1 failed'}]});
  assert.equal(refused.fullText, 'failed: demo\nR1 failed');
  assert.match(refused.error.message, /^fix-unproven \(retry-safe\): R1 failed/);
  assert.deepEqual(fixOutcome({name: 'demo', fixSpec: {proofs: []}, fixPrior: {fixLines: ['kept']}, tried: []}), {fixLines: ['kept']});

  const priorA = {ranAt: '2026-01-01T00:00:00Z', head: CODE, runId: 'run-a'};
  const priorB = {head: OTHER_CODE, runId: 'run-b'};
  const reuseA = reuseAttribution({
    chosen: [{n: 1}, {n: 2}, {n: 3}],
    choices: new Map([
      [1, {kind: 'reuse', prior: priorA}],
      [2, {kind: 'commands', commands: [{action: 'covered'}]}],
      [3, {kind: 'observation'}],
    ]),
    projectPrior: priorB,
    head: ONTO,
  });
  assert.deepEqual(reuseA.reusedTasks, [1, 2]);
  assert.equal(reuseA.reused, true);
  assert.equal(reuseA.ranAt, '2026-01-01T00:00:00Z');
  assert.equal(reuseA.runId, 'run-a');

  const reuseB = reuseAttribution({chosen: [{n: 1}], choices: new Map([[1, {kind: 'commands', commands: [{action: 'run'}]}]]), projectPrior: priorB, head: ONTO});
  assert.equal(reuseB.ranAt, OTHER_CODE);
  assert.equal(reuseB.runId, 'run-b');
});

test('assembleReport orders flags: proofs, unplanned, differs, project, waiting proofs', () => {
  const all = [
    {n: 1, fresh: false, steps: [{file: 'a.js'}], proof: '`false`'},
    {n: 2, fresh: false, steps: [{file: 'b.js'}, {file: 'missing.js'}], proof: '`true`'},
    {n: 3, fresh: false, steps: [{file: 'c.js'}], proof: '`false`'},
  ];
  const entries = [{
    number: 1,
    header: [{key: 'entry', value: '1'}, {key: 'kind', value: 'evidence'}, {key: 'task', value: '2'}],
    raw: 'entry: 1\nkind: evidence\ntask: 2\n\n## Differs from the task\nadjusted helper\n\n## Findings\n- [note] small follow-up\n',
    body: '## Differs from the task\nadjusted helper\n\n## Findings\n- [note] small follow-up\n',
  }];
  const diff = diffFromPlan({all, chosen: all, changed: ['a.js', 'extra.js'], entries});
  assert.deepEqual(diff.unplanned, ['extra.js']);
  assert.deepEqual(diff.untouched, ['b.js', 'missing.js', 'c.js']);
  assert.deepEqual(diff.differsFlags, ['differs from the task, task 2']);
  assert.equal(diff.found.length, 1);

  const proofNodes = [
    {text: '- task 1 · slow waiting', results: [{task: 1, kind: 'command', verdict: 'passed'}], flag: null, ran: {what: 'proof `a` of task 1', seconds: 5, expected: 1}, afterProject: true},
    {text: '- task 2 · failed', results: [{task: 2, kind: 'command', verdict: 'failed'}], flag: 'proof failed, task 2', ran: null},
    {text: '- task 3 · slow before', results: [{task: 3, kind: 'command', verdict: 'passed'}], flag: null, ran: {what: 'proof `b` of task 3', seconds: 6, expected: 1}},
    {text: '- task 4 · failed waiting', results: [{task: 4, kind: 'command', verdict: 'failed'}], flag: 'proof failed, task 4', ran: null, afterProject: true},
  ];
  const projRes = projectResult({
    project: true,
    check: CHECK,
    bad: null,
    projectPrior: {project: '- Project check: `npm test` failed', verdicts: {project: 'failed', tasks: {}}},
    runData: null,
  });
  const built = assembleReport({
    name: 'demo', tasks: null, chosen: all, base: CODE, head: CODE, code: CODE, onto: ONTO, project: true,
    inputs: makeInputs(), keys: ['task 1 0123456789ab'], fixLines: [], report: [], codeSize: '',
    proofNodes, diff, projRes, reuse: {reused: false, ranAt: CODE, runId: null, reusedTasks: []}, projectPrior: null,
  });
  assert.deepEqual(built.flags, [
    'proof failed, task 2',
    'unplanned file (1)',
    'differs from the task, task 2',
    'project check failed',
    'proof failed, task 4',
  ]);
  assert.deepEqual(built.ran.map(x => x.what), ['proof `b` of task 3', 'proof `a` of task 1']);
  assert.equal(built.state, 'failed');
});

test('V1: proof equal to a due set waits for it, is covered only when that set passed, and follows reuse guards', () => {
  const setA = 'tests/feature/a.test.mjs';
  const setB = 'tests/feature/b.test.mjs';
  const cmdA = `feature ${setA}`;
  const check = {
    command: ['everyday'],
    timeout: 60,
    ceiling: 120,
    feature: {command: ['feature'], timeout: 30, ceiling: 60, sets: {[setA]: ['a.js'], [setB]: ['b.js']}},
  };
  const task = {n: 1, verify: 'command', proof: `\`${cmdA}\` exits 0`};
  const opts = {chosen: [task], check, changed: ['a.js'], ownFiles: ['a.js']};

  const pending = runDecide({...opts, prior: []});
  assert.equal(pending.runCheck, true);
  assert.equal(pending.choices.get(1).commands[0].action, 'defer');
  assert.equal(pending.choices.get(1).commands[0].set, cmdA);
  assert.match(pending.message, /1 feature set/);

  // Everyday check is compared first when both match.
  const everydayAlso = runDecide({...opts, prior: [], check: {...check, command: ['feature', setA]}});
  assert.equal(everydayAlso.choices.get(1).commands[0].action, 'defer');
  assert.equal(everydayAlso.choices.get(1).commands[0].set, undefined);

  // deferredAction checks the very set that was waited for; projectState does not count.
  assert.equal(deferredAction('passed', cmdA, [{command: cmdA, r: {ok: true}}]), 'covered');
  assert.equal(deferredAction('failed', cmdA, [{command: cmdA, r: {ok: true}}, {command: `feature ${setB}`, r: {ok: false}}]), 'covered');
  assert.equal(deferredAction('failed', cmdA, [{command: cmdA, r: {ok: false}}]), 'run');
  assert.equal(deferredAction('timed out', cmdA, [{command: cmdA, r: {ok: false, timedOut: true}}]), 'run');
  assert.equal(deferredAction('failed', cmdA, [{command: cmdA, r: {ok: false, signal: 'SIGTERM', code: null}}]), 'run');
  assert.equal(deferredAction('failed', cmdA, [{command: `feature ${setB}`, r: {ok: true}}]), 'run');
  assert.equal(deferredAction('failed', cmdA, []), 'run');
  assert.equal(deferredAction('passed', cmdA, []), 'run');
  assert.equal(deferredAction('passed', cmdA, [{command: `feature ${setB}`, r: {ok: true}}]), 'run');

  // chooseProof called directly with projectState 'passed' never covers via setCommands.
  const direct = chooseProof({commands: [{command: cmdA, expected: null, exit: 0}], setCommands: [['feature', setA]], projectState: 'passed'});
  assert.equal(direct.commands[0].action, 'run');
  assert.equal(direct.commands[0].set, undefined);

  // Reused passing project check runs the proof; an earlier result of the proof itself is still reused.
  const reusedPass = runDecide({...opts, prior: [makePrior({inputs: makeInputs({proofs: {1: 'old'}})})]});
  assert.equal(reusedPass.runCheck, false);
  assert.equal(reusedPass.choices.get(1).commands[0].action, 'run');
  assert.equal(reusedPass.toRun, 1);

  const reusedProof = runDecide({...opts, prior: [makePrior({inputs: makeInputs({proofs: {1: makeInputs().proofs[1]}}), verdicts: {project: 'passed', tasks: {1: 'passed'}}})]});
  assert.equal(reusedProof.choices.get(1).kind, 'reuse');

  // Report names the set and does not attribute a waiting choice to reuse.
  assert.match(coveredProofNode(task, {command: cmdA, expected: null, exit: 0}, cmdA).text, /covered by `feature tests\/feature\/a\.test\.mjs`$/);
  assert.match(coveredProofNode(task, {command: cmdA, expected: null, exit: 0}).text, /covered by the project's check$/);
  const waitingReuse = reuseAttribution({chosen: [task], choices: pending.choices, projectPrior: null, head: CODE});
  assert.deepEqual(waitingReuse.reusedTasks, []);
  assert.equal(waitingReuse.reused, false);
});

test('V2: one changed word, a stated output, or a non-zero expected exit runs the proof', () => {
  const check = {
    command: ['everyday'],
    timeout: 60,
    ceiling: 120,
    feature: {command: ['feature'], timeout: 30, ceiling: 60, sets: {'tests/feature/a.test.mjs': ['a.js'], 'tests/feature/*.test.mjs': ['g.js']}},
  };
  const base = {prior: [], check, changed: ['a.js'], ownFiles: ['a.js']};
  const changedWord = runDecide({...base, chosen: [{n: 1, verify: 'command', proof: '`feature tests/feature/b.test.mjs` exits 0'}]});
  assert.equal(changedWord.choices.get(1).commands[0].action, 'run');
  const statedOut = runDecide({...base, chosen: [{n: 1, verify: 'command', proof: '`feature tests/feature/a.test.mjs` prints `ok`'}]});
  assert.equal(statedOut.choices.get(1).commands[0].action, 'run');
  const nonzeroExit = runDecide({...base, chosen: [{n: 1, verify: 'command', proof: '`feature tests/feature/a.test.mjs` exits 2'}]});
  assert.equal(nonzeroExit.choices.get(1).commands[0].action, 'run');
  const globSet = runDecide({prior: [], check, changed: ['g.js'], ownFiles: ['g.js'], chosen: [{n: 1, verify: 'command', proof: '`feature tests/feature/*.test.mjs` exits 0'}]});
  assert.equal(globSet.choices.get(1).commands[0].action, 'run');
});

test('V9: a proof of several commands is not covered by a set', () => {
  const setA = 'tests/feature/a.test.mjs', cmdA = `feature ${setA}`;
  const check = {command: ['everyday'], timeout: 60, ceiling: 120, feature: {command: ['feature'], timeout: 30, ceiling: 60, sets: {[setA]: ['a.js']}}};
  const multiProof = {n: 1, verify: 'command', proof: `\`${cmdA}\` exits 0; \`touch ready\` exits 0`};
  const base = {chosen: [multiProof], check, changed: ['a.js'], ownFiles: ['a.js']};
  assert.deepEqual(runDecide({...base, prior: []}).choices.get(1).commands.map(c => c.action), ['run', 'run']);
  assert.deepEqual(runDecide({...base, prior: [makePrior({inputs: makeInputs({proofs: {1: 'old'}})})]}).choices.get(1).commands.map(c => c.action), ['run', 'run']);
});

test('V10: the everyday check covers a proof only when the proof is that one command', () => {
  const check = {command: ['everyday', '--all'], timeout: 60, ceiling: 120};
  const single = {n: 1, verify: 'command', proof: '`everyday --all` exits 0'};
  const multi = {n: 1, verify: 'command', proof: '`everyday --all` exits 0; `touch ready` exits 0'};
  const prior = [makePrior({inputs: makeInputs({proofs: {1: 'old'}})})];
  assert.deepEqual(runDecide({chosen: [single], check, prior: []}).choices.get(1).commands.map(c => c.action), ['defer']);
  assert.deepEqual(runDecide({chosen: [single], check, prior}).choices.get(1).commands.map(c => c.action), ['covered']);
  assert.deepEqual(runDecide({chosen: [multi], check, prior: []}).choices.get(1).commands.map(c => c.action), ['run', 'run']);
  assert.deepEqual(runDecide({chosen: [multi], check, prior}).choices.get(1).commands.map(c => c.action), ['run', 'run']);
});
