import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, mkdtempSync, mkdirSync, writeFileSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {execFileSync} from 'node:child_process';
import {
  parseGatesConfig,
  evaluateGates,
  protectedSurfaceTouched,
  effectiveRatchet,
  isAllLowUnprotected,
  workspaceDecision,
  effectiveReadBudget,
  evaluateTaskExecution,
  countDiffHunks,
  describeGates,
  formatGateTrace,
  formatGateTrailer,
  parseGateTrailers,
  smokeInput,
} from '../../govkit/bin/lib/gates-core.mjs';
import {loadGatesConfig, readGatesConfigFromText} from '../../govkit/bin/lib/gates-config.mjs';

const VALID_YAML = `version: 1
protected_surfaces:
  prefixes:
    - govkit/
    - bin/govkit
    - .github/
    - capabilities/
    - AGENTS.md
    - govkit.yaml
    - govkit/config/gates.yaml
  capability_deltas_always_protected: true
thresholds:
  research:
    inline_read_budget:
      max_lines: 400
      tools:
        - rg
        - read_file
        - git
    inline_max_min_risk_openness: low
  execution:
    in_context_max_tasks: 1
    in_context_max_files: 2
    in_context_risk: low
    in_context_verify: command
    in_context_require_unprotected: true
    worker_max_tasks: 2
    loop_min_tasks: 3
  diff_isolation:
    in_context_max_lines: 50
    in_context_max_files: 2
    in_context_max_hunks: 3
    worker_max_lines: 150
    worker_max_files: 5
    worker_max_hunks: 12
    isolate_on_mixed_authorship: true
    isolate_on_middle_risk: true
    isolate_on_non_low_warm_anchor: true
    isolate_on_protected: true
ratchet:
  monotonic: true
  shrink_does_not_downgrade: true
  tier_order:
    - low
    - middle
    - high
  escalation_order:
    - in-context
    - worker
    - loop
    - isolated
gates:
  0:
    name: Intent
  1:
    name: Research
  2:
    name: Planning
  3:
    name: Plan Review
  4:
    name: Build Approval
  5:
    name: Execution
  6:
    name: Verification
  7:
    name: Completion
    auto_merge_requires:
      risk: low
      reach: low
      require_all_prior_gates_pass: true
      require_no_protected_surface: true
`;

function baseSnapshot(overrides = {}) {
  return {
    policyDigest: 'sha256:trusted-1',
    ratings: {risk: 'low', openness: 'low', reach: 'low'},
    files: ['src/a.js'],
    taskCount: 1,
    diffLines: 12,
    diffHunks: 1,
    readLinesPlanned: 120,
    mixedAuthorship: false,
    capabilityDeltas: [],
    verify: 'command',
    simple: false,
    sections: ['intent', 'plan.meaning', 'plan.tasks', 'delivery'],
    records: {
      changeArtifact: true,
      planReview: true,
      planApproval: true,
      ownerApprovalForProtected: false,
      waiverRequested: false,
      limitRaiseRequested: false,
      ownerAccepted: false,
    },
    scenarios: [{id: 'R1.1', proofStatus: 'passed', task: 1, command: 'node --test'}],
    taskProofs: [{task: 1, status: 'passed', command: 'node --test'}],
    projectCheck: {status: 'passed'},
    allowedEdits: [{file: 'src/a.js', withinScope: true, excludedEdit: false}],
    history: [],
    ...overrides,
  };
}

function git(repo, args) {
  return execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe']}).trim();
}

test('parseGatesConfig validates updated schema and fails closed on invalid or retired fields', () => {
  const repoYaml = readFileSync(new URL('../../govkit/config/gates.yaml', import.meta.url), 'utf8');
  const shipped = readGatesConfigFromText(repoYaml, 'govkit/config/gates.yaml');
  assert.match(shipped.digest, /^sha256:[0-9a-f]{64}$/);
  assert.equal(shipped.config.version, 1);
  assert.equal(shipped.config.gates[0].name, 'Intent');
  assert.equal(shipped.config.gates[7].name, 'Completion');

  const cfg = parseGatesConfig(VALID_YAML);
  assert.equal(cfg.version, 1);
  assert.equal(cfg.thresholds.research.inlineReadBudget.maxLines, 400);
  assert.deepEqual(cfg.thresholds.research.inlineReadBudget.tools, ['rg', 'read_file', 'git']);
  assert.equal(cfg.thresholds.diffIsolation.inContextMaxHunks, 3);
  assert.equal(cfg.thresholds.diffIsolation.workerMaxHunks, 12);
  assert.equal(cfg.thresholds.diffIsolation.isolateOnMiddleRisk, true);
  assert.equal(cfg.thresholds.diffIsolation.isolateOnNonLowWarmAnchor, true);
  assert.ok(cfg.protectedSurfaces.prefixes.includes('govkit/config/gates.yaml'));
  assert.equal(cfg.thresholds.localized, undefined);

  assert.throws(() => parseGatesConfig('version: 2\n'), /version/i);
  assert.throws(() => parseGatesConfig('version: 1\nprotected_surfaces:\n  capability_deltas_always_protected: true\n'), /protected_surfaces|prefixes/i);
  assert.throws(() => parseGatesConfig(VALID_YAML.replace('max_lines: 400', 'max_lines: -1')), /max_lines/i);
  assert.throws(() => parseGatesConfig(VALID_YAML.replace('in_context_max_hunks: 3', 'in_context_max_hunks: -1')), /in_context_max_hunks/i);
  assert.throws(() => parseGatesConfig(VALID_YAML.replace('  7:\n', '  8:\n')), /gate/i);
  assert.throws(() => parseGatesConfig('version: 1\ngates: {0: {name: x}}\n'), /inline/i);

  const withRetiredLocalized = VALID_YAML.replace('thresholds:\n', 'thresholds:\n  localized:\n    max_files: 5\n    max_tasks: 3\n');
  assert.throws(() => parseGatesConfig(withRetiredLocalized), /localized/i);
});

test('loadGatesConfig reads trusted default revision with SHA-256 digest and ignores weaker branch edits', () => {
  const repo = mkdtempSync(join(tmpdir(), 'gates-cfg-'));
  try {
    git(repo, ['init', '-b', 'main']);
    git(repo, ['config', 'user.email', 'test@example.com']);
    git(repo, ['config', 'user.name', 'Test']);
    mkdirSync(join(repo, 'govkit', 'config'), {recursive: true});
    writeFileSync(join(repo, 'govkit', 'config', 'gates.yaml'), VALID_YAML);
    git(repo, ['add', '.']);
    git(repo, ['commit', '-m', 'init main']);

    git(repo, ['checkout', '-b', 'change/weaken']);
    const weaker = VALID_YAML.replace('max_lines: 400', 'max_lines: 9999').replace('reach: low', 'reach: high');
    writeFileSync(join(repo, 'govkit', 'config', 'gates.yaml'), weaker);
    git(repo, ['commit', '-am', 'weaken on branch']);

    const loaded = loadGatesConfig(repo, {defaultRef: 'main'});
    assert.match(loaded.digest, /^sha256:[0-9a-f]{64}$/);
    assert.equal(loaded.config.thresholds.research.inlineReadBudget.maxLines, 400);
    assert.equal(loaded.config.gates[7].autoMergeRequires.reach, 'low');

    git(repo, ['checkout', 'main']);
    writeFileSync(join(repo, 'govkit', 'config', 'gates.yaml'), 'version: 99\n');
    git(repo, ['commit', '-am', 'break main config']);
    assert.throws(() => loadGatesConfig(repo, {defaultRef: 'main'}), /version/i);
  } finally {
    rmSync(repo, {recursive: true, force: true});
  }
});

test('evaluateGates invalidates prior checked/reused results when trusted policy digest changes', () => {
  const cfg = parseGatesConfig(VALID_YAML);
  const res = evaluateGates(baseSnapshot({
    policyDigest: 'sha256:new-policy',
    priorPolicyDigest: 'sha256:old-policy',
    reusedProofs: true,
  }), cfg);
  assert.equal(res.byGate[6].status, 'fail');
  assert.ok(res.byGate[6].reasons.some(r => /policy-digest-mismatch|stale/i.test(r)));
  assert.equal(res.byGate[7].status, 'fail');
  assert.equal(res.passed, false);
});

test('retired localized is absent from Gate 0 and effectiveRatchet', () => {
  const cfg = parseGatesConfig(VALID_YAML);
  const res = evaluateGates(baseSnapshot({files: ['a', 'b', 'c', 'd', 'e', 'f'], taskCount: 4}), cfg);
  assert.equal('localized' in res.byGate[0], false);
  assert.equal('localized' in res.ratchet, false);

  const r = effectiveRatchet([{risk: 'middle'}], {risk: 'low'});
  assert.equal('localized' in r, false);
  assert.equal(r.risk, 'middle');
});

test('isAllLowUnprotected checks all-low ratings and unprotected surface', () => {
  const cfg = parseGatesConfig(VALID_YAML);
  assert.equal(isAllLowUnprotected({ratings: {risk: 'low', openness: 'low', reach: 'low'}, files: ['src/a.js']}, cfg), true);
  assert.equal(isAllLowUnprotected({ratings: {risk: 'middle', openness: 'low', reach: 'low'}, files: ['src/a.js']}, cfg), false);
  assert.equal(isAllLowUnprotected({ratings: {risk: 'low', openness: 'low', reach: 'middle'}, files: ['src/a.js']}, cfg), false);
  assert.equal(isAllLowUnprotected({ratings: {risk: 'low', openness: 'low', reach: 'low'}, files: ['govkit/x.js']}, cfg), false);
  assert.equal(isAllLowUnprotected({ratings: {risk: 'low', openness: 'low', reach: 'low'}, files: ['src/a.js'], capabilityDeltas: ['R1']}, cfg), false);
});

test('workspaceDecision fails closed on unknown/empty paths, protected surface, capability deltas, or rating > low', () => {
  const cfg = parseGatesConfig(VALID_YAML);
  const ok = workspaceDecision({files: ['src/a.js'], ratings: {risk: 'low', openness: 'low', reach: 'low'}}, cfg);
  assert.equal(ok.isolated, false);
  assert.equal(ok.workspace, 'in-context');

  for (const bad of [
    {files: [], ratings: {risk: 'low', openness: 'low', reach: 'low'}},
    {files: [''], ratings: {risk: 'low', openness: 'low', reach: 'low'}},
    {ratings: {risk: 'low', openness: 'low', reach: 'low'}},
    {files: ['govkit/bin/govkit.mjs'], ratings: {risk: 'low', openness: 'low', reach: 'low'}},
    {files: ['src/a.js'], capabilityDeltas: ['cap1'], ratings: {risk: 'low', openness: 'low', reach: 'low'}},
    {files: ['src/a.js'], ratings: {risk: 'middle', openness: 'low', reach: 'low'}},
    {files: ['src/a.js'], ratings: {risk: 'low', openness: 'low', reach: 'middle'}},
    {files: ['src/a.js'], ratings: {risk: 'low', openness: 'low', reach: 'low'}, warmAnchor: 'middle'},
  ]) {
    const d = workspaceDecision(bad, cfg);
    assert.equal(d.isolated, true, `expected isolated for ${JSON.stringify(bad)}`);
    assert.equal(d.workspace, 'isolated');
    assert.ok(d.reasons.length > 0);
  }
});

test('effectiveReadBudget supports projectConfig override', () => {
  const cfg = parseGatesConfig(VALID_YAML);
  const def = effectiveReadBudget(cfg);
  assert.equal(def.maxLines, 400);
  assert.deepEqual(def.tools, ['rg', 'read_file', 'git']);
  assert.equal(def.from, 'gates');

  const ov = effectiveReadBudget(cfg, {research: {inlineReadBudget: {maxLines: 250, tools: ['rg']}}});
  assert.equal(ov.maxLines, 250);
  assert.deepEqual(ov.tools, ['rg']);
  assert.equal(ov.from, 'project');
});

test('Gate 1 evaluates from effectiveReadBudget and research-plan inputs', () => {
  const cfg = parseGatesConfig(VALID_YAML);
  const inlineOk = evaluateGates(baseSnapshot({
    readLinesPlanned: 400,
    unknownSurface: false,
    broadSweep: false,
    externalSources: false,
    ratings: {risk: 'low', openness: 'high', reach: 'low'},
  }), cfg);
  assert.equal(inlineOk.byGate[1].mode, 'inline');

  assert.equal(evaluateGates(baseSnapshot({readLinesPlanned: 401}), cfg).byGate[1].mode, 'worker');
  assert.equal(evaluateGates(baseSnapshot({readLinesPlanned: 100, unknownSurface: true}), cfg).byGate[1].mode, 'worker');
  assert.equal(evaluateGates(baseSnapshot({readLinesPlanned: 100, broadSweep: true}), cfg).byGate[1].mode, 'worker');
  assert.equal(evaluateGates(baseSnapshot({readLinesPlanned: 100, externalSources: true}), cfg).byGate[1].mode, 'worker');
  assert.equal(evaluateGates(baseSnapshot({readLinesPlanned: undefined}), cfg).byGate[1].mode, 'worker');

  const projTight = evaluateGates(baseSnapshot({
    readLinesPlanned: 300,
    projectConfig: {research: {inlineReadBudget: {maxLines: 200}}},
  }), cfg);
  assert.equal(projTight.byGate[1].mode, 'worker');
});

test('evaluateTaskExecution and countDiffHunks enforce hunk, risk, and warm-anchor bounds', () => {
  const cfg = parseGatesConfig(VALID_YAML);
  const diff = [
    'diff --git a/src/a.js b/src/a.js',
    '@@ -1,3 +1,4 @@',
    ' line',
    '@@ -10,2 +11,3 @@',
    ' line2',
    'diff --git a/src/b.js b/src/b.js',
    '@@ -5,2 +5,2 @@',
    ' line3',
  ].join('\n');
  assert.equal(countDiffHunks(diff), 3);
  assert.equal(countDiffHunks(''), 0);

  const inCtx = evaluateTaskExecution({
    where: 'here: small boundary',
    files: ['src/a.js', 'src/b.js'],
    diffLines: 20,
    diffHunks: 3,
    verify: 'command',
    ratings: {risk: 'low', openness: 'low', reach: 'low'},
  }, cfg);
  assert.equal(inCtx.mode, 'in-context');
  assert.equal(inCtx.isolated, false);

  const hunkIso = evaluateTaskExecution({
    files: ['src/a.js'],
    diffLines: 20,
    diffHunks: 4,
    verify: 'command',
    ratings: {risk: 'low', openness: 'low', reach: 'low'},
  }, cfg);
  assert.equal(hunkIso.isolated, true);
  assert.equal(hunkIso.mode, 'worker');

  const warmIso = evaluateTaskExecution({
    files: ['src/a.js'],
    diffLines: 10,
    diffHunks: 1,
    verify: 'command',
    warmAnchor: 'middle',
    ratings: {risk: 'low', openness: 'low', reach: 'low'},
  }, cfg);
  assert.equal(warmIso.isolated, true);

  const overWorker = evaluateTaskExecution({
    files: ['src/a.js'],
    taskCount: 2,
    diffLines: 40,
    diffHunks: 13,
    verify: 'command',
    ratings: {risk: 'low', openness: 'low', reach: 'low'},
  }, cfg);
  assert.equal(overWorker.exceedsWorkerBounds, true);
  assert.equal(overWorker.isolated, true);
});

test('Gate 6 escalates on worker hunk bounds, scenario failures, and zero-scenario fallback', () => {
  const cfg = parseGatesConfig(VALID_YAML);

  const hunksOk = evaluateGates(baseSnapshot({files: ['a.js'], taskCount: 2, diffLines: 40, diffHunks: 12, hasWorker: true}), cfg);
  assert.equal(hunksOk.byGate[6].reviewerMode, 'same-context');
  assert.equal(hunksOk.byGate[6].exceedsWorkerBounds, false);

  const hunksOver = evaluateGates(baseSnapshot({files: ['a.js'], taskCount: 2, diffLines: 40, diffHunks: 13, hasWorker: true}), cfg);
  assert.equal(hunksOver.byGate[6].reviewerMode, 'isolated');
  assert.equal(hunksOver.byGate[6].exceedsWorkerBounds, true);

  for (const bad of ['missing', 'stale', 'unknown', 'human-only']) {
    const r = evaluateGates(baseSnapshot({scenarios: [{id: 'R1.1', proofStatus: bad, task: 1}]}), cfg);
    assert.equal(r.byGate[6].status, 'fail', `expected fail on ${bad}`);
  }

  assert.equal(evaluateGates(baseSnapshot({scenarios: []}), cfg).byGate[6].status, 'pass');
  assert.equal(evaluateGates(baseSnapshot({scenarios: [], taskProofs: []}), cfg).byGate[6].status, 'fail');
  assert.equal(evaluateGates(baseSnapshot({scenarios: [], projectCheck: {status: 'missing'}}), cfg).byGate[6].status, 'fail');
});

test('Gate 7 enforces independent vetoes: manual scenarios, waivers, text-limit raises, open findings, stale proof, HEAD drift', () => {
  const cfg = parseGatesConfig(VALID_YAML);

  const auto = evaluateGates(baseSnapshot(), cfg);
  assert.equal(auto.byGate[7].mode, 'auto-merge');
  assert.equal(auto.byGate[7].status, 'pass');

  const vetoCases = [
    ['manual-scenario', {scenarios: [{id: 'R1.1', proofStatus: 'passed', manual: true}]}],
    ['waiver', {records: {...baseSnapshot().records, waiverRequested: true, ownerAccepted: true}}],
    ['text-limit-raise', {records: {...baseSnapshot().records, limitRaiseRequested: true, ownerAccepted: true}}],
    ['open-findings', {openFindings: ['unsettled finding'], records: {...baseSnapshot().records, ownerAccepted: true}}],
    ['stale-proof', {staleProof: true, records: {...baseSnapshot().records, ownerAccepted: true}}],
    ['head-drift', {expectedHead: 'abc111', actualHead: 'def222', records: {...baseSnapshot().records, ownerAccepted: true}}],
  ];
  for (const [label, patch] of vetoCases) {
    const res = evaluateGates(baseSnapshot(patch), cfg);
    assert.equal(res.byGate[7].status, 'fail', `expected Gate 7 fail on ${label}`);
    assert.equal(res.byGate[7].mode, 'owner-accept', `expected Gate 7 not auto-merge on ${label}`);
  }
});

test('describeGates and trailers reflect renamed gates 0-7', () => {
  const cfg = parseGatesConfig(VALID_YAML);
  const desc = describeGates(cfg, {research: {inlineReadBudget: {maxLines: 300}}});
  assert.equal(desc.gates[0].name, 'Intent');
  assert.equal(desc.gates[7].name, 'Completion');
  assert.equal(desc.researchReadBudget.maxLines, 300);

  const res = evaluateGates(baseSnapshot(), cfg);
  const trace = formatGateTrace(res.gates);
  assert.match(trace, /G0 Intent: pass/);
  assert.match(trace, /G7 Completion: pass/);

  const trailer = formatGateTrailer({
    gate: 5,
    status: 'pass',
    mode: 'worker',
    isolated: true,
    ratchet: false,
    digest: 'sha256:abc123',
  });
  const parsed = parseGateTrailers(`feat: something\n\n${trailer}\n`);
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].gate, 5);
  assert.throws(() => parseGateTrailers('Govkit-Gate: gate=9 status=pass\n'), /gate/i);
});

test('evaluateTaskExecution Gate 5 admission: pending threshold, escalation triggers, and warm anchors', () => {
  const cfg = parseGatesConfig(VALID_YAML);
  const base = {
    where: 'here: parser boundary',
    verify: 'command',
    files: ['src/a.js', 'src/b.js', 'src/c.js'],
    capabilityDeltas: [],
    ratings: {risk: 'low', openness: 'low', reach: 'low'},
    pendingCount: 2,
    reopened: false,
    freshWarmAnchor: false,
  };

  assert.equal(evaluateTaskExecution(base, cfg).mode, 'in-context', '<3 pending with valid warm anchor and >2 files allows in-context');
  assert.equal(evaluateTaskExecution({...base, ratings: {risk: 'middle', openness: 'low', reach: 'low'}}, cfg).mode, 'in-context', 'middle risk with valid warm anchor allows in-context');
  assert.equal(evaluateTaskExecution({...base, pendingCount: 3}, cfg).mode, 'loop', '>=3 pending forces loop even with valid warm anchor');
  assert.equal(evaluateTaskExecution({...base, files: ['govkit/bin/lib/loop.mjs']}, cfg).mode, 'worker', 'protected surface forces worker');
  assert.equal(evaluateTaskExecution({...base, capabilityDeltas: ['delta']}, cfg).mode, 'worker', 'capability deltas force worker');
  assert.equal(evaluateTaskExecution({...base, ratings: {risk: 'high', openness: 'low', reach: 'low'}}, cfg).mode, 'worker', 'risk=high forces worker');
  assert.equal(evaluateTaskExecution({...base, verify: 'structural'}, cfg).mode, 'worker', 'non-command verify=structural forces worker');
  assert.equal(evaluateTaskExecution({...base, verify: 'observation'}, cfg).mode, 'worker', 'non-command verify=observation forces worker');

  for (const badWhere of ['here', 'here: ', 'here: <boundary>', 'a worker']) {
    assert.equal(evaluateTaskExecution({...base, where: badWhere}, cfg).mode, 'worker', `bare/placeholder/worker "${badWhere}" forces worker`);
  }

  assert.equal(evaluateTaskExecution({...base, reopened: true, freshWarmAnchor: false}, cfg).mode, 'worker', 'stale warm anchor on reopened task forces worker');
  assert.equal(evaluateTaskExecution({...base, reopened: true, freshWarmAnchor: true}, cfg).mode, 'in-context', 'fresh warm anchor on reopened task allows in-context');
});

// ---- Smoke: a change under the trusted smoke paths needs a declared, bound, passing, current proof, and a review of the real changed path.
const SMOKE_TRUSTED = {paths: ['bin/', 'govkit/bin/'], weaker: []};
const SMOKE_CMD = 'node bin/tool.mjs --check';
const smokeTask = {n: 2, proof: `Proof: \`${SMOKE_CMD}\` prints ok.`};
const smokeSnap = ({declaration, status = 'passed', ids = {2: 'a'}, reviewed = null, files = ['bin/tool.mjs'], trusted = SMOKE_TRUSTED, tasks = [smokeTask], results = [{task: 2, command: SMOKE_CMD, verdict: status === 'passed' ? 'passed' : 'failed'}], ...rest} = {}) =>
  baseSnapshot({files, where: 'here: the tool entry', allowedEdits: files.map(file => ({file, withinScope: true, excludedEdit: false})), hasWorker: false, smoke: smokeInput({declaration, tasks, taskProofs: [{task: 2, status}], proofResults: results, proofIds: ids, reviewedProofIds: reviewed, trusted}), ...rest});
const PROOF_DECL = {present: true, kind: 'proof', task: 2, command: SMOKE_CMD, text: `\`${SMOKE_CMD}\` (Task 2) runs the real tool`};
const g6 = (snap, cfg = parseGatesConfig(VALID_YAML)) => evaluateGates(snap, cfg).byGate[6];

test('Gate 6 smoke: an applicable change is refused when undeclared, exempted without cause, malformed, unbound, failed, stale or mocked-only', () => {
  const reasons = snap => g6(snap).reasons.filter(r => r.startsWith('smoke:'));
  assert.deepEqual(reasons(smokeSnap({declaration: {present: false, kind: 'none'}})), ['smoke:undeclared']);
  assert.deepEqual(reasons(smokeSnap({declaration: {present: true, kind: 'not-applicable', reason: 'it is small', text: ''}})), ['smoke:unjustified-exemption']);
  assert.deepEqual(reasons(smokeSnap({declaration: {present: true, kind: 'invalid', text: 'works'}})), ['smoke:malformed-declaration']);
  assert.deepEqual(reasons(smokeSnap({declaration: {...PROOF_DECL, command: 'node other.mjs'}})), ['smoke:unbound-proof']);
  assert.deepEqual(reasons(smokeSnap({declaration: {...PROOF_DECL, task: 9}})), ['smoke:unbound-proof']);
  assert.deepEqual(reasons(smokeSnap({declaration: PROOF_DECL, status: 'failed'})), ['smoke:failed-proof']);
  assert.deepEqual(reasons(smokeSnap({declaration: PROOF_DECL, status: 'stale', results: []})), ['smoke:stale-proof']);
  assert.deepEqual(reasons(smokeSnap({declaration: PROOF_DECL, status: 'missing', results: []})), ['smoke:missing-proof']);
  assert.deepEqual(reasons(smokeSnap({declaration: {...PROOF_DECL, text: 'the mocked runner stands in for the tool (Task 2)'}})), ['smoke:mocked-only-proof']);
  assert.deepEqual(reasons(smokeSnap({declaration: PROOF_DECL, trusted: {...SMOKE_TRUSTED, weaker: ['bin/']}})), ['smoke:branch-weakens-smoke-paths:bin/']);
  assert.equal(g6(smokeSnap({declaration: {present: false, kind: 'none'}})).status, 'fail');
});

test('Gate 6 smoke: a change outside the smoke paths is not asked for one, and an exemption there is fine', () => {
  for (const declaration of [{present: false, kind: 'none'}, {present: true, kind: 'not-applicable', reason: 'docs only', text: ''}]) {
    const g = g6(smokeSnap({declaration, files: ['docs/a.md']}));
    assert.deepEqual(g.reasons, []);
    assert.equal(g.reviewerMode, 'none');
    assert.equal(g.smoke.applicable, false);
  }
  assert.equal(g6(baseSnapshot({where: 'here: the entry'})).reviewerMode, 'none');
});

test('Gate 6 smoke: a passing smoke proof still needs a review of the real path, where Gate 6 alone would choose none', () => {
  assert.equal(g6(smokeSnap({declaration: {present: true, kind: 'not-applicable', reason: 'x', text: ''}, files: ['docs/a.md']})).reviewerMode, 'none');
  const g = g6(smokeSnap({declaration: PROOF_DECL}));
  assert.deepEqual(g.reasons, []);
  assert.equal(g.status, 'pass');
  assert.equal(g.reviewerMode, 'same-context');
  assert.equal(g.smoke.requiresReview, true);
});

test('Gate 6 smoke: a review that read another smoke binding is not reusable', () => {
  const same = g6(smokeSnap({declaration: PROOF_DECL, reviewed: {2: 'a'}}));
  assert.equal(same.smoke.reviewReusable, true);
  assert.deepEqual(same.reasons, []);
  const moved = g6(smokeSnap({declaration: PROOF_DECL, reviewed: {2: 'b'}}));
  assert.equal(moved.smoke.reviewReusable, false);
  assert.deepEqual(moved.reasons, ['smoke:binding-changed:prior-review-invalidated']);
  assert.equal(moved.reviewerMode, 'isolated');
});


test('Gate 6 smoke: negated mock wording passes, but actual mocks still fail', () => {
  for (const text of ['real, non-mocked', 'real tool, no mocks', 'real tool, no mock', 'real tool without mocks']) {
    assert.deepEqual(g6(smokeSnap({declaration: {...PROOF_DECL, text}})).reasons.filter(r => r.startsWith('smoke:')), [], text);
  }
  for (const text of ['mocked runner', 'no mocks but a stubbed runner']) {
    assert.deepEqual(g6(smokeSnap({declaration: {...PROOF_DECL, text}})).reasons.filter(r => r.startsWith('smoke:')), ['smoke:mocked-only-proof'], text);
  }
});
