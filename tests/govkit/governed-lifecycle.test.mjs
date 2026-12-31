// Everyday (in-memory) tests for governed lifecycle rules: cards by stage, plan review due and archive config.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {load} from '../../govkit/bin/lib/framework.mjs';
import {renderCard} from '../../govkit/bin/lib/render.mjs';
import {parseGatesConfig, evaluateMilestones} from '../../govkit/bin/lib/gates-core.mjs';
import {parseConfig} from '../../govkit/bin/lib/config.mjs';
import {kitRoot} from './fixtures.mjs';

const REAL_GATES = parseGatesConfig(readFileSync(join(kitRoot, 'config', 'gates.yaml'), 'utf8'));

test('the worker card stays minimal even asked whole, and planning serves the intent or the plan card by stage', () => {
  const doc = load(kitRoot);
  const workerCard = renderCard(doc, 'worker', kitRoot, {whole: true, standards: ['code-design', 'testing']});
  assert.match(workerCard, /## worker · Complete one handed unit/);
  assert.match(workerCard, /# Standards/);

  const intentCard = renderCard(doc, 'planning', kitRoot, {planning: {view: 'intent'}});
  assert.match(intentCard, /## intent · Shape what is wanted/);
  const planCard = renderCard(doc, 'planning', kitRoot, {planning: {view: 'expanded'}});
  assert.match(planCard, /## planning · Write the Plan from approved Intent/);
});

test('Plan approved skips plan review only for all-low unprotected work', () => {
  const snap = (ratings, files = ['src/a.mjs'], capabilityDeltas = []) => ({
    ratings, files, capabilityDeltas, sections: ['intent', 'plan.meaning', 'plan.tasks'],
    records: {changeArtifact: true, planReview: false, planApproval: true, ownerApprovalForProtected: true},
    taskCount: 1, policyDigest: 'sha256:test',
  });
  const low = {risk: 'low', openness: 'low', reach: 'low'};
  const review = (ratings, files, capabilityDeltas = []) => evaluateMilestones(snap(ratings, files, capabilityDeltas), REAL_GATES).milestones.plan_approved;
  assert.equal(review(low).review, 'skipped');
  assert.equal(review(low).status, 'pass', 'a skipped review does not hold the plan');
  for (const raised of [{risk: 'middle'}, {openness: 'middle'}, {reach: 'middle'}, {reach: 'high'}]) {
    assert.equal(review({...low, ...raised}).review, 'required', JSON.stringify(raised));
    assert.ok(review({...low, ...raised}).reasons.includes('missing-record:planReview'));
  }
  assert.equal(review(low, ['capabilities/workflow.md']).review, 'required');
  const withDelta = evaluateMilestones(snap(low, ['src/a.mjs'], ['capabilities/notes.md']), REAL_GATES);
  assert.equal(withDelta.milestones.plan_approved.review, 'required');
  assert.equal(withDelta.allLowUnprotected, false);
  const cleanAccepted = evaluateMilestones({
    ...snap(low),
    records: {intentApproval: true, changeArtifact: true, planReview: false, planApproval: true, ownerApprovalForProtected: true},
    projectCheck: {status: 'passed'},
    taskProofs: [{task: 1, status: 'passed'}],
    where: 'here: low',
    verify: 'command',
  }, REAL_GATES).milestones.accepted;
  assert.equal(cleanAccepted.mode, 'auto-merge');
  assert.equal(cleanAccepted.status, 'pass');
});

test('records archive: config refuses a non-boolean and other keys under records', () => {
  assert.equal(parseConfig('records:\n  archive_plans: true\n').records.archivePlans, true);
  assert.equal(parseConfig('').records.archivePlans, false);
  assert.equal(parseConfig('').records.remote, undefined);
  assert.throws(() => parseConfig('records:\n  archive_plans: yes please\n'), /records\.archive_plans is not true or false/);
  assert.throws(() => parseConfig('records:\n  other: true\n'), /records\.other is not a setting/);
  // V1: records.remote
  assert.deepEqual(parseConfig('records:\n  remote: private\n').records, {archivePlans: true, remote: 'private'});
  assert.deepEqual(parseConfig('records:\n  remote: none\n').records, {archivePlans: true, remote: 'none'});
  assert.deepEqual(parseConfig('records:\n  archive_plans: true\n  remote: private\n').records, {archivePlans: true, remote: 'private'});
  assert.throws(() => parseConfig('records:\n  remote: origin\n'), /cannot be origin/);
  assert.throws(() => parseConfig('records:\n  remote: ""\n'), /not a remote name or none/);
  assert.throws(() => parseConfig('records:\n  remote: "   "\n'), /not a remote name or none/);
  assert.throws(() => parseConfig('records:\n  remote: true\n'), /not a remote name or none/);
  assert.throws(() => parseConfig('records:\n  remote: 123\n'), /not a remote name or none/);
  assert.throws(() => parseConfig('records:\n  remote: private\n  archive_plans: false\n'), /cannot be false beside records\.remote/);
});
