import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {parseGatesConfig, evaluateMilestones, isAllLowUnprotected, evaluateTaskExecution, countDiffHunks, describeGates, milestoneLine} from '../../govkit/bin/lib/gates-core.mjs';
import {readGatesConfigFromText} from '../../govkit/bin/lib/gates-config.mjs';

const VALID_YAML = readFileSync(new URL('../../govkit/config/gates.yaml', import.meta.url), 'utf8');

function baseSnapshot(overrides = {}) {
  return {
    policyDigest: 'sha256:trusted-1',
    ratings: {risk: 'low', openness: 'low', reach: 'low'},
    files: ['src/a.js'],
    taskCount: 1,
    diffLines: 12,
    diffHunks: 1,
    mixedAuthorship: false,
    capabilityDeltas: [],
    verify: 'command',
    sections: ['intent', 'plan.meaning', 'plan.tasks'],
    records: {
      intentApproval: true,
      planReview: true,
      planApproval: true,
      ownerApprovalForProtected: false,
      deliveryReview: true,
      waiverRequested: false,
      ownerAccepted: false,
    },
    taskProofs: [{task: 1, status: 'passed'}],
    projectCheck: {status: 'passed'},
    ...overrides,
  };
}

test('parseGatesConfig validates updated schema and fails closed on invalid or version-1 configs', () => {
  const repoYaml = readFileSync(new URL('../../govkit/config/gates.yaml', import.meta.url), 'utf8');
  const shipped = readGatesConfigFromText(repoYaml, 'govkit/config/gates.yaml');
  assert.match(shipped.digest, /^sha256:[0-9a-f]{64}$/);
  assert.equal(shipped.config.version, 2);
  assert.deepEqual(shipped.config.milestoneOrder, ['intent_agreed', 'plan_approved', 'delivered', 'accepted']);
  assert.equal(shipped.config.milestones.accepted.name, 'Accepted');

  const cfg = parseGatesConfig(VALID_YAML);
  assert.ok(cfg.protectedSurfaces.prefixes.includes('govkit/config/gates.yaml'));

  assert.throws(() => parseGatesConfig('version: 1\n'), /version/i);
  assert.throws(() => parseGatesConfig('version: 2\nprotected_surfaces:\n  capability_deltas_always_protected: true\n'), /protected_surfaces|prefixes/i);
  assert.throws(() => parseGatesConfig(VALID_YAML.replace('max_lines: 4000', 'max_lines: -1')), /max_lines/i);
  assert.throws(() => parseGatesConfig(VALID_YAML.replace('in_context_max_hunks: 30', 'in_context_max_hunks: -1')), /in_context_max_hunks/i);
  assert.throws(() => parseGatesConfig('version: 2\ngates: {0: {name: x}}\n'), /inline/i);
});

test('evaluateMilestones invalidates prior checked results when the trusted policy digest changes', () => {
  const cfg = parseGatesConfig(VALID_YAML);
  assert.equal(evaluateMilestones(baseSnapshot(), cfg).passed, true);
  const res = evaluateMilestones(baseSnapshot({policyDigest: 'sha256:new-policy', priorPolicyDigest: 'sha256:old-policy'}), cfg);
  assert.equal(res.milestones.delivered.status, 'fail');
  assert.ok(res.milestones.delivered.reasons.includes('policy-digest-mismatch:prior-results-invalidated'));
  assert.equal(res.milestones.accepted.status, 'fail');
  assert.equal(res.passed, false);
});

test('Intent agreed and Plan approved need the recorded yes; all-low unprotected plans are approved without one', () => {
  const cfg = parseGatesConfig(VALID_YAML), records = baseSnapshot().records;
  assert.deepEqual(evaluateMilestones(baseSnapshot({records: {...records, intentApproval: false}}), cfg).milestones.intent_agreed.reasons, ['missing-record:intentApproval']);
  assert.equal(evaluateMilestones(baseSnapshot({records: {...records, planApproval: false}}), cfg).milestones.plan_approved.status, 'pass');
  const middle = evaluateMilestones(baseSnapshot({ratings: {risk: 'middle', openness: 'low', reach: 'low'}, records: {...records, planApproval: false}}), cfg);
  assert.deepEqual(middle.milestones.plan_approved.reasons, ['missing-record:planApproval']);
  const prot = evaluateMilestones(baseSnapshot({files: ['capabilities/workflow.md'], records: {...records, planReview: false}}), cfg).milestones.plan_approved;
  assert.deepEqual(prot.reasons, ['missing-record:planReview', 'protected-floor:missing-owner-approval']);
});

test('isAllLowUnprotected checks all-low ratings and unprotected surface', () => {
  const cfg = parseGatesConfig(VALID_YAML);
  assert.equal(isAllLowUnprotected({ratings: {risk: 'low', openness: 'low', reach: 'low'}, files: ['src/a.js']}, cfg), true);
  assert.equal(isAllLowUnprotected({ratings: {risk: 'middle', openness: 'low', reach: 'low'}, files: ['src/a.js']}, cfg), false);
  assert.equal(isAllLowUnprotected({ratings: {risk: 'low', openness: 'low', reach: 'middle'}, files: ['src/a.js']}, cfg), false);
  assert.equal(isAllLowUnprotected({ratings: {risk: 'low', openness: 'low', reach: 'low'}, files: ['govkit/x.js']}, cfg), true);
  assert.equal(isAllLowUnprotected({ratings: {risk: 'low', openness: 'low', reach: 'low'}, files: ['capabilities/workflow.md']}, cfg), false);
  assert.equal(isAllLowUnprotected({ratings: {risk: 'low', openness: 'low', reach: 'low'}, files: ['src/a.js'], capabilityDeltas: ['R1']}, cfg), false);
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
    diffHunks: 31,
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
});

test('Delivered: the reviewer mode follows worker hunk bounds; the project check, task proofs and due review must pass', () => {
  const cfg = parseGatesConfig(VALID_YAML);
  const delivered = patch => evaluateMilestones(baseSnapshot(patch), cfg).milestones.delivered;

  const hunksOk = evaluateMilestones(baseSnapshot({files: ['a.js'], taskCount: 2, diffLines: 40, diffHunks: 40, hasWorker: true}), cfg);
  assert.equal(hunksOk.milestones.delivered.reviewerMode, 'same-context');
  assert.equal(hunksOk.execution.exceedsWorkerBounds, false);

  const hunksOver = evaluateMilestones(baseSnapshot({files: ['a.js'], taskCount: 2, diffLines: 40, diffHunks: 41, hasWorker: true}), cfg);
  assert.equal(hunksOver.milestones.delivered.reviewerMode, 'isolated');
  assert.equal(hunksOver.execution.exceedsWorkerBounds, true);

  for (const bad of ['missing', 'stale', 'failed', 'unknown']) assert.equal(delivered({taskProofs: [{task: 1, status: bad}]}).status, 'fail', `expected fail on ${bad}`);
  assert.equal(delivered({taskProofs: [{task: 1, status: 'observation'}]}).status, 'pass', 'an observation proof judged by the check passes');
  assert.equal(delivered({taskProofs: []}).status, 'fail');
  assert.equal(delivered({projectCheck: {status: 'missing'}}).status, 'fail');
  assert.deepEqual(delivered({records: {...baseSnapshot().records, deliveryReview: false}}).reasons, ['missing-record:deliveryReview']);
  assert.equal(delivered({where: 'here: the entry', records: {...baseSnapshot().records, deliveryReview: false}}).reviewerMode, 'none');
  assert.equal(delivered({where: 'here: the entry', records: {...baseSnapshot().records, deliveryReview: false}}).status, 'pass', 'no review is due when the reviewer mode is none');
  assert.deepEqual(delivered({unplannedEdits: ['src/z.js']}).reasons, ['unplanned-edit:src/z.js']);

  const ownerShown = evaluateMilestones(baseSnapshot({ownerShown: true}), cfg).milestones;
  assert.equal(ownerShown.delivered.status, 'pass', 'owner-shown scenarios do not hold delivery');
});

test('Accepted enforces independent vetoes: owner-shown scenarios, waivers, open findings, stale proof, ratings and protected surfaces', () => {
  const cfg = parseGatesConfig(VALID_YAML);

  const auto = evaluateMilestones(baseSnapshot(), cfg).milestones.accepted;
  assert.equal(auto.mode, 'auto-merge');
  assert.equal(auto.status, 'pass');

  const owner = {...baseSnapshot().records, ownerAccepted: true};
  const vetoCases = [
    ['owner-shown', {ownerShown: true}],
    ['waiver', {records: {...baseSnapshot().records, waiverRequested: true}}],
    ['open-findings', {openFindings: ['unsettled finding'], records: owner}],
    ['stale-proof', {staleProof: true, records: owner}],
  ];
  for (const [label, patch] of vetoCases) {
    const res = evaluateMilestones(baseSnapshot(patch), cfg).milestones.accepted;
    assert.equal(res.status, 'fail', `expected Accepted to fail on ${label}`);
    assert.equal(res.mode, 'owner-accept', `expected no auto-merge on ${label}`);
  }
  const waivedOwner = evaluateMilestones(baseSnapshot({records: {...owner, waiverRequested: true}}), cfg).milestones;
  assert.equal(waivedOwner.delivered.status, 'pass', 'waiver does not fail delivery');
  assert.equal(waivedOwner.accepted.status, 'pass', 'waiver passes when owner accepts');
  assert.equal(waivedOwner.accepted.mode, 'owner-accept');
  for (const patch of [{ratings: {risk: 'middle', openness: 'low', reach: 'low'}}, {ratings: {risk: 'low', openness: 'low', reach: 'middle'}}, {files: ['capabilities/workflow.md'], records: {...owner, ownerApprovalForProtected: true}}]) {
    const res = evaluateMilestones(baseSnapshot(patch), cfg).milestones.accepted;
    assert.equal(res.mode, 'owner-accept');
    assert.equal(evaluateMilestones(baseSnapshot({...patch, records: {...(patch.records ?? baseSnapshot().records), ownerAccepted: true}}), cfg).milestones.accepted.status, 'pass', 'the owner\'s yes accepts');
  }
});

test('describeGates names the four milestones and milestoneLine shows each state', () => {
  const cfg = parseGatesConfig(VALID_YAML);
  const desc = describeGates(cfg, {planning: {readBudgetLines: 300}});
  assert.equal(desc.milestones.intent_agreed.name, 'Intent agreed');
  assert.equal('gates' in desc, false);
  assert.equal(desc.researchReadBudget.maxLines, 300);
  const raised = describeGates(cfg, {planning: {readBudgetLines: cfg.thresholds.research.inlineReadBudget.maxLines + 100}});
  assert.equal(raised.researchReadBudget.maxLines, cfg.thresholds.research.inlineReadBudget.maxLines, 'a project cannot raise the read budget above the kit\'s');
  assert.equal(raised.researchReadBudget.from, 'gates');
  const line = milestoneLine(evaluateMilestones(baseSnapshot(), cfg), 'sha256:abc123');
  assert.equal(line, 'Milestones [sha256:abc123]: intent agreed pass · plan approved pass · delivered pass · accepted pass (auto-merge)');
});

test('evaluateTaskExecution task admission: pending threshold, escalation triggers, and warm anchors', () => {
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

  assert.equal(evaluateTaskExecution(base, cfg).mode, 'in-context', '<4 pending with valid warm anchor and >2 files allows in-context');
  assert.equal(evaluateTaskExecution({...base, ratings: {risk: 'middle', openness: 'low', reach: 'low'}}, cfg).mode, 'in-context', 'middle risk with valid warm anchor allows in-context');
  assert.equal(evaluateTaskExecution({...base, pendingCount: 3}, cfg).mode, 'in-context', '3 pending cohesive slices with valid warm anchor allows in-context');
  assert.equal(evaluateTaskExecution({...base, pendingCount: 4}, cfg).mode, 'loop', '>=4 pending forces loop even with valid warm anchor');
  assert.equal(evaluateTaskExecution({...base, files: ['govkit/bin/lib/loop.mjs']}, cfg).mode, 'in-context', 'ordinary govkit/bin code can take the fast path');
  assert.equal(evaluateTaskExecution({...base, files: ['capabilities/workflow.md']}, cfg).mode, 'worker', 'protected surface forces worker');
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

test('V8: an [owner] proof in Tests stops an automatic merge', async () => {
  const {plannedProofs} = await import('../../govkit/bin/lib/change-artifact.mjs');
  const cfg = parseGatesConfig(VALID_YAML);
  const ownerShown = plannedProofs('- V1 [owner] Owner confirms layout · wrong layout · visual check · task 1').items.some(x => x.kind === 'owner');
  assert.equal(ownerShown, true);
  const res = evaluateMilestones(baseSnapshot({ownerShown}), cfg).milestones.accepted;
  assert.equal(res.mode, 'owner-accept');
  assert.equal(res.status, 'fail');
});

test('only all-low work built in the session skips review', () => {
  const cfg = parseGatesConfig(VALID_YAML);
  const mode = reach => evaluateMilestones(baseSnapshot({ratings: {risk: 'low', openness: 'low', reach}, where: 'here: this session'}), cfg).milestones.delivered.reviewerMode;
  assert.equal(mode('high'), 'isolated');
  assert.equal(mode('low'), 'none');
});
