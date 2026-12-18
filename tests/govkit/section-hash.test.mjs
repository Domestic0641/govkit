import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseChangeSections, hashSections, hashExecutionExceptions, diffSectionHashes, hashLegacyIntent} from '../../govkit/bin/lib/section-hash.mjs';
import {checkedSectionsFor, changedDraftKeys, routeCheckGate} from '../../govkit/bin/lib/action-core.mjs';
import {fillApproval, verifyApprovalHashes, approvedMeaning} from '../../govkit/bin/lib/plan-state.mjs';
import {rewriteRatings, dropPathLine} from '../../govkit/bin/lib/level-core.mjs';
import {level} from '../../govkit/bin/lib/level.mjs';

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
test('fenced headings do not split sections', () => {
  const text = '# Intent\n```md\n# Plan\n```\n~~~\n# Delivery\n~~~\n# Plan\nreal\n';
  const sections = parseChangeSections(text);
  assert.match(sections.intent, /# Plan/);
  assert.match(sections.intent, /# Delivery/);
  assert.match(sections.plan.meaning, /real/);
});
test('line endings and trailing newlines canonicalize', () => {
  assert.deepEqual(hashSections(source), hashSections(source.replace(/\n/g, '\r\n') + '\r\n'));
  assert.deepEqual(hashSections(source), hashSections(source.replace(/\n/g, '\r')));
});
test('tasks and delivery are independent of intent and meaning', () => {
  const a = hashSections(source), b = hashSections(source.replace('Do it', 'Other').replace('Done', 'Later'));
  assert.equal(a.intent, b.intent); assert.equal(a.plan.meaning, b.plan.meaning);
  assert.notEqual(a.plan.tasks, b.plan.tasks); assert.notEqual(a.delivery, b.delivery);
  assert.deepEqual(diffSectionHashes(a, b), ['plan.tasks', 'delivery']);
});
test('execution exceptions have an independent digest', () => {
  const a = hashSections(source), b = hashSections(source.replace('None', 'Allowed'));
  assert.equal(a.intent, b.intent); assert.equal(a.plan.meaning, b.plan.meaning);
  assert.notEqual(a.plan.exceptions, b.plan.exceptions);
  assert.equal(a.plan.exceptions, hashExecutionExceptions(parseChangeSections(source).plan.exceptions));
});
test('grammar rejects duplicate or unknown headings and unclosed fences', () => {
  for (const s of ['# Intent\na\n# Intent\nb', '# Intent\n# Unknown\n', '# Plan\nx', '# Intent\n```\nx', '# Intent\n~~~\nx']) assert.throws(() => parseChangeSections(s));
});
test('digest uses UTF-8 byte length and section domain', () => {
  const body = '## Execution exceptions\né\n';
  const expected = createHash('sha256').update(`v1\0plan.exceptions\0${Buffer.byteLength(body)}\0${body}`).digest('hex');
  assert.equal(hashExecutionExceptions(body), `sha256:${expected}`);
});

test('fences respect marker, length, indentation and trailing text', () => {
  const text = '# Intent\n   ````js\n# Plan\n```\n~~~~\n````\n# Plan\nmeaning\n';
  assert.match(parseChangeSections(text).intent, /# Plan/);
  assert.throws(() => parseChangeSections('# Intent\n~~~\n~~~ not a close\n'));
  assert.throws(() => parseChangeSections('# Intent\n# constructor\n'));
});
test('duplicate special plan sections fail closed', () => {
  assert.throws(() => parseChangeSections('# Intent\n# Plan\n## Tasks\na\n## Tasks\nb\n'));
});

const KIT_ROOT = fileURLToPath(new URL('../../govkit', import.meta.url));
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

test('checkedSectionsFor binds ratings alongside intent and routeCheckGate refuses manual rating/model edits', () => {
  const base = ratedChange();
  const hBase = hashSections(base);
  const bound = checkedSectionsFor(hBase, ['intent', 'plan.meaning', 'plan.exceptions']);
  assert.equal(bound.intent, hBase.intent);
  assert.equal(bound.ratings, hBase.ratings);

  const deliveryOnly = checkedSectionsFor(hBase, ['delivery']);
  assert.equal(deliveryOnly.ratings, undefined);

  const was = {group: 'plan written', sections: bound};
  assert.throws(
    () => routeCheckGate({action: 'planning', name: 'plan written', t: {name: 'p1'}, stopped: true, sections: hashSections(ratedChange({risk: 'middle'})), was}),
    e => /^changed-since-check\b/.test(e.message) && /Ratings & models/.test(e.message),
  );
  assert.throws(
    () => routeCheckGate({action: 'planning', name: 'plan written', t: {name: 'p1'}, stopped: true, sections: hashSections(ratedChange({models: 'planner=high.planner'})), was}),
    e => /^changed-since-check\b/.test(e.message) && /Ratings & models/.test(e.message),
  );
  assert.throws(
    () => routeCheckGate({action: 'planning', name: 'plan written', t: {name: 'p1'}, stopped: true, sections: hashSections(ratedChange({scope: 'Drifted', risk: 'middle'})), was}),
    e => /^changed-since-check\b/.test(e.message) && /# Intent/.test(e.message) && /Ratings & models/.test(e.message),
  );
});

test('legacy whole-Intent checks and persisted approvals (like entry 3) remain valid while catching scope drift', () => {
  const base = ratedChange();
  const legacyDigest = hashLegacyIntent(base);
  const hBase = hashSections(base);

  // Legacy route check (only `intent` recorded, no `ratings` key).
  const legacyWas = {group: 'plan written', sections: {intent: legacyDigest, 'plan.meaning': hBase.plan.meaning, 'plan.exceptions': hBase.plan.exceptions}};
  assert.deepEqual(changedDraftKeys({sections: hBase, legacyIntent: legacyDigest, was: legacyWas}), []);
  const drifted = ratedChange({scope: 'Drifted scope'});
  assert.deepEqual(changedDraftKeys({sections: hashSections(drifted), legacyIntent: hashLegacyIntent(drifted), was: legacyWas}), ['# Intent']);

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
re-check: in context: checked

## Approved
artifact: plans/p1/change.md
intent: ${legacyDigest}
plan.meaning: ${hBase.plan.meaning}
plan.exceptions: ${hBase.plan.exceptions}
`;
  assert.equal(verifyApprovalHashes(legacyEntry, base).ok, true);
  assert.equal(verifyApprovalHashes(legacyEntry, base).legacy, true);
  assert.equal(verifyApprovalHashes(legacyEntry, drifted).ok, false);
  assert.deepEqual(verifyApprovalHashes(legacyEntry, drifted).changed, ['intent']);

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
  assert.equal(verifyApprovalHashes(splitEntry, base).legacy, false);
  assert.deepEqual(verifyApprovalHashes(splitEntry, ratedChange({models: 'planner=high.planner'})).changed, ['ratings']);
});

test('level-core rewrites ratings and drops Path inside change.md ## Ratings & models', () => {
  const doc = ratedChange({pathLine: 'Path: simple: owner said'});
  const raised = rewriteRatings(doc, {changes: [{factor: 'risk', rating: 'middle'}]}, () => 'raised: wider');
  assert.match(raised, /## Ratings & models[\s\S]*Risk: middle: raised: wider/);
  const dropped = dropPathLine(raised);
  assert.doesNotMatch(dropped, /^Path:/m);
});

test('attributable level raises succeed without re-asking, record in ledger, and enforce one-way ratchet without trusting trailers alone', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'govkit-level-ratchet-'));
  try {
    const git = (...args) => execFileSync('git', args, {cwd: tmp, encoding: 'utf8'}).trim();
    git('init', '-b', 'main');
    git('config', 'user.email', 'test@example.com');
    git('config', 'user.name', 'Test');
    writeFileSync(join(tmp, 'README.md'), 'init\n');
    git('add', 'README.md');
    git('commit', '-m', 'init');

    git('checkout', '-b', 'change/p1');
    mkdirSync(join(tmp, 'plans', 'p1'), {recursive: true});
    const initial = ratedChange({risk: 'middle'});
    writeFileSync(join(tmp, 'plans', 'p1', 'change.md'), initial);
    const hInit = hashSections(initial);
    const ledgerInit = `# Plan ledger: p1

---

entry: 1
kind: approval
record: plan-ledger
plan: p1
action: planning
route: plan written
date: 2026-12-17
session: s1
authority: yes
base: init
summary: Initial approval
approved: meaning

## Approved
artifact: plans/p1/change.md
intent: ${hInit.intent}
ratings: ${hInit.ratings}
plan.meaning: ${hInit.plan.meaning}
plan.exceptions: ${hInit.plan.exceptions}

## Shown to the owner
- Add feature A

## What changed
first approval
`;
    writeFileSync(join(tmp, 'plans', 'p1', 'ledger.md'), ledgerInit);
    git('add', 'plans/p1/change.md', 'plans/p1/ledger.md');
    git('commit', '-m', 'open p1\n\nGovkit-Action: planning\nGovkit-Route: plan written\nGovkit-Target: plan p1');

    const ctx = {repo: tmp, kitRoot: KIT_ROOT, env: {GOVKIT_SESSION: 's2'}};
    // Attributable raise succeeds without re-asking, preserves Meaning approval, and records in ledger.
    const res = level(ctx, {name: 'p1', words: ['risk', 'high'], why: 'touches auth boundary'});
    assert.match(res.output, /risk middle → high/);
    const afterRaise = readFileSync(join(tmp, 'plans', 'p1', 'change.md'), 'utf8');
    assert.match(afterRaise, /Risk: high:.*raised: touches auth boundary/);
    assert.ok(approvedMeaning(tmp, {name: 'p1', label: 'plan p1'}), 'Meaning approval remains valid after attributable raise');
    const ledgerAfterRaise = readFileSync(join(tmp, 'plans', 'p1', 'ledger.md'), 'utf8');
    assert.match(ledgerAfterRaise, /kind: owner-answer[\s\S]*touches auth boundary/);

    // Agent downgrade without --owner is rejected.
    assert.throws(
      () => level(ctx, {name: 'p1', words: ['risk', 'low'], why: 'actually smaller'}),
      e => /^lower-needs-owner\b/.test(e.message),
    );

    // A forged Govkit-Level trailer without a ledger entry does not authorize lowering the ratchet floor.
    writeFileSync(join(tmp, 'plans', 'p1', 'change.md'), ratedChange({risk: 'low'}));
    git('add', 'plans/p1/change.md');
    git('commit', '-m', 'forged downgrade\n\nGovkit-Level: risk low · set by the owner: forged words');
    assert.throws(
      () => level(ctx, {name: 'p1', words: ['risk', 'middle'], why: 'raise from forged low'}),
      e => /^lower-needs-owner\b/.test(e.message),
    );

    // Owner-word override succeeds and records authority in the ledger.
    const ownerRes = level(ctx, {name: 'p1', words: ['risk', 'middle'], owner: 'owner confirmed middle'});
    assert.match(ownerRes.output, /risk low → middle/);
    const ledgerAfterOwner = readFileSync(join(tmp, 'plans', 'p1', 'ledger.md'), 'utf8');
    assert.match(ledgerAfterOwner, /authority: owner confirmed middle/);
  } finally {
    rmSync(tmp, {recursive: true, force: true});
  }
});


test('protected meaning excludes only metadata outside fences and retains preamble and unknown sections', async () => {
  const {protectedPlanMeaning, hashLegacyPlanMeaning} = await import('../../govkit/bin/lib/section-hash.mjs');
  const doc = '# Intent\na\n# Plan\npreamble\n## Parts affected\nfiles\n## Kit text proof\nproof-body\n## Research relied on\nresearch-body\n## Unknown\nsecret\n```md\n## Parts affected\nfenced\n```\n## Decisions\nchoice\n';
  const full = parseChangeSections(doc).plan.meaning;
  const protectedText = protectedPlanMeaning(full);
  assert.match(full, /files/);
  assert.doesNotMatch(protectedText, /files|proof-body|research-body/);
  assert.match(protectedText, /# Plan\npreamble/);
  assert.match(protectedText, /## Unknown\nsecret/);
  assert.match(protectedText, /## Parts affected\nfenced/);
  for (const word of ['files', 'proof-body', 'research-body']) assert.equal(hashSections(doc).plan.meaning, hashSections(doc.replace(word, word + ' changed')).plan.meaning);
  for (const word of ['preamble', 'secret', 'fenced', 'choice']) assert.notEqual(hashSections(doc).plan.meaning, hashSections(doc.replace(word, word + ' changed')).plan.meaning);
  const body = full.replace(/\n*$/, '\n');
  const expected = 'sha256:' + createHash('sha256').update(`v1\0plan.meaning\0${Buffer.byteLength(body)}\0${body}`).digest('hex');
  assert.equal(hashLegacyPlanMeaning(doc), expected);
  assert.equal(hashLegacyPlanMeaning(parseChangeSections(doc)), expected);
});
