import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {parseChangeSections, hashSections, hashExecutionExceptions} from '../../govkit/bin/lib/section-hash.mjs';
import {verifyApprovalHashes} from '../../govkit/bin/lib/plan-state.mjs';

const diffSectionHashes = (a, b) => ['intent', 'ratings', 'plan.meaning', 'plan.exceptions', 'plan.tasks', 'delivery'].filter(key => {
  const get = obj => key.split('.').reduce((v, k) => v?.[k], obj);
  return get(a) !== get(b);
});

const source = `# Intent
Aim
# Plan
Meaning
## Execution exceptions
None
## Tasks
Do it
# Delivery
Done
`;
test('line endings and trailing newlines canonicalize', () => {
  assert.deepEqual(hashSections(source), hashSections(source.replace(/\n/g, '\r\n') + '\r\n'));
  assert.deepEqual(hashSections(source), hashSections(source.replace(/\n/g, '\r')));
});
test('tasks and delivery are independent of intent and meaning', () => {
  const a = hashSections(source), b = hashSections(source.replace('Do it', 'Other').replace('Done', 'Later'));
  assert.equal(a.intent, b.intent); assert.equal(a.plan.meaning, b.plan.meaning);
  assert.notEqual(a.plan.tasks, b.plan.tasks); assert.notEqual(a.delivery, b.delivery);
  assert.deepEqual(diffSectionHashes(a, b), ['plan.tasks', 'delivery']);
  const c = hashSections(source.replace('None', 'Allowed'));
  assert.equal(a.intent, c.intent); assert.equal(a.plan.meaning, c.plan.meaning);
  assert.notEqual(a.plan.exceptions, c.plan.exceptions);
  assert.equal(a.plan.exceptions, hashExecutionExceptions(parseChangeSections(source).plan.exceptions));
});
test('grammar rejects duplicate or unknown headings and unclosed fences', () => {
  for (const s of ['# Intent\n# Plan\n## Tasks\na\n## Tasks\nb\n', '# Intent\na\n# Intent\nb', '# Intent\n# Unknown\n', '# Plan\nx', '# Intent\n```\nx', '# Intent\n~~~\nx']) assert.throws(() => parseChangeSections(s));
});
test('digest uses UTF-8 byte length and section domain', () => {
  const body = '## Execution exceptions\né\n';
  const expected = createHash('sha256').update(`v1\0plan.exceptions\0${Buffer.byteLength(body)}\0${body}`).digest('hex');
  assert.equal(hashExecutionExceptions(body), `sha256:${expected}`);
});

test('fenced headings do not split sections: fences respect marker, length, indentation and trailing text', () => {
  const sections = parseChangeSections('# Intent\n```md\n# Plan\n```\n~~~\n# Delivery\n~~~\n# Plan\nreal\n');
  assert.match(sections.intent, /# Plan/);
  assert.match(sections.intent, /# Delivery/);
  assert.match(sections.plan.meaning, /real/);
  const text = '# Intent\n   ````js\n# Plan\n```\n~~~~\n````\n# Plan\nmeaning\n';
  assert.match(parseChangeSections(text).intent, /# Plan/);
  assert.throws(() => parseChangeSections('# Intent\n~~~\n~~~ not a close\n'));
  assert.throws(() => parseChangeSections('# Intent\n# constructor\n'));
});
const ratedChange = ({risk = 'low', openness = 'low', reach = 'low', models = 'planner=low.planner', scope = 'Add feature A', pathLine = ''} = {}) => `# Intent

Items: alpha

## Ratings & models
Risk: ${risk}: small
Openness: ${openness}: clear
Reach: ${reach}: one file
${pathLine ? `${pathLine}\n` : ''}Models: ${models}

## What changes
${scope}

# Plan

## Executive summary
- Fixed summary

## Execution exceptions
None

## Tasks
1. Do it

# Delivery
Done
`;

test('Ratings & models hashes separately from Intent scope and diffs independently', () => {
  const base = ratedChange();
  const editedRating = ratedChange({risk: 'middle'});
  const editedModels = ratedChange({models: 'planner=high.planner'});
  const editedScope = ratedChange({scope: 'Add feature B'});

  const hBase = hashSections(base);
  const hRating = hashSections(editedRating);
  const hModels = hashSections(editedModels);
  const hScope = hashSections(editedScope);

  assert.ok(hBase.ratings);
  assert.equal(hBase.intent, hRating.intent);
  assert.notEqual(hBase.ratings, hRating.ratings);
  assert.deepEqual(diffSectionHashes(hBase, hRating), ['ratings']);

  assert.equal(hBase.intent, hModels.intent);
  assert.notEqual(hBase.ratings, hModels.ratings);
  assert.deepEqual(diffSectionHashes(hBase, hModels), ['ratings']);

  assert.notEqual(hBase.intent, hScope.intent);
  assert.equal(hBase.ratings, hScope.ratings);
  assert.deepEqual(diffSectionHashes(hBase, hScope), ['intent']);

  assert.throws(() => parseChangeSections('# Intent\n## Ratings & models\nRisk: low\n## Ratings & models\nRisk: middle\n'));
});

test('a legacy-format approval (one intent hash over the whole Intent, no ratings line) is refused; the current hash-bound approval is strict', () => {
  const base = ratedChange();
  const whole = parseChangeSections(base).intent.replace(/\n*$/, '\n');
  const legacyDigest = 'sha256:' + createHash('sha256').update(`v1\0intent\0${Buffer.byteLength(whole)}\0${whole}`).digest('hex');
  const hBase = hashSections(base);
  const drifted = ratedChange({scope: 'Drifted scope'});

  // Legacy persisted approval entry (like entry 3: `intent:` only, no `ratings:` line).
  const legacyEntry = `entry: 3
kind: approval
record: plan-ledger
plan: p1
action: planning
route: plan written
date: 2026-12-17
session: s1
authority: yes
base: abc1234
summary: Legacy approval
approved: revised meaning

## Approved
artifact: plans/p1/change.md
intent: ${legacyDigest}
plan.meaning: ${hBase.plan.meaning}
plan.exceptions: ${hBase.plan.exceptions}
`;
  assert.notEqual(legacyDigest, hBase.intent, 'the legacy digest covers the ratings too');
  assert.equal(verifyApprovalHashes(legacyEntry, base).ok, false, 'a legacy-format approval no longer binds the text');
  assert.deepEqual(verifyApprovalHashes(legacyEntry, base).changed, ['intent', 'ratings']);
  assert.deepEqual(verifyApprovalHashes(legacyEntry.replace(legacyDigest, hBase.intent), base).changed, ['ratings'], 'an approval with no ratings hash is refused');
  assert.equal(verifyApprovalHashes(legacyEntry, drifted).ok, false);

  // Split persisted approval entry (with both `intent:` and `ratings:`).
  const splitEntry = `entry: 4
kind: approval
record: plan-ledger
plan: p1
action: planning
route: plan written
date: 2026-12-17
session: s1
authority: yes
base: abc1234
summary: Split approval
approved: meaning

## Approved
artifact: plans/p1/change.md
intent: ${hBase.intent}
ratings: ${hBase.ratings}
plan.meaning: ${hBase.plan.meaning}
plan.exceptions: ${hBase.plan.exceptions}
`;
  assert.equal(verifyApprovalHashes(splitEntry, base).ok, true);
  assert.deepEqual(verifyApprovalHashes(splitEntry, drifted).changed, ['intent']);
  assert.deepEqual(verifyApprovalHashes(splitEntry, ratedChange({models: 'planner=high.planner'})).changed, ['ratings']);
});


test('protected meaning excludes only metadata outside fences and retains preamble and unknown sections', async () => {
  const {protectedPlanMeaning} = await import('../../govkit/bin/lib/section-hash.mjs');
  const doc = '# Intent\na\n# Plan\npreamble\n## Parts affected\nfiles\n## Kit text proof\nproof-body\n## Research relied on\nresearch-body\n## Unknown\nsecret\n```md\n## Parts affected\nfenced\n```\n## Decisions\nchoice\n';
  const full = parseChangeSections(doc).plan.meaning;
  const protectedText = protectedPlanMeaning(full);
  assert.match(full, /files/);
  assert.doesNotMatch(protectedText, /files|proof-body|research-body/);
  assert.match(protectedText, /# Plan\npreamble/);
  assert.match(protectedText, /## Unknown\nsecret/);
  const listed = bullet => hashSections(`# Intent\n\n# Plan\n\n## Not included\n\n${bullet}\n`).plan.meaning;
  assert.notEqual(listed('- syncing.'), listed('- sharing.'), 'an edit to a bullet of a protected section moves the meaning');
  assert.match(protectedText, /## Parts affected\nfenced/);
  for (const word of ['files', 'proof-body', 'research-body']) assert.equal(hashSections(doc).plan.meaning, hashSections(doc.replace(word, word + ' changed')).plan.meaning);
  for (const word of ['preamble', 'secret', 'fenced', 'choice']) assert.notEqual(hashSections(doc).plan.meaning, hashSections(doc.replace(word, word + ' changed')).plan.meaning);
});
