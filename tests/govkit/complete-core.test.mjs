// What acceptance refuses or notes for a change, decided by `acceptanceProblems` from plain facts with no repository.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {acceptanceProblems, overbudgetSection, pushLines, simpleReport, simpleReportLines, deliveryReviewNotes} from '../../govkit/bin/lib/complete-core.mjs';
import {budgetOverruns, overbudgetReasons, tightenOffers} from '../../govkit/bin/lib/test-times.mjs';
import {parseShape, shapeShown} from '../../govkit/bin/lib/shape-core.mjs';
import {parseLedger} from '../../govkit/bin/lib/records-core.mjs';

const base = (o = {}) => ({
  name: 'p1', branch: 'change/p1', def: 'main', primary: '/repo',
  last: {action: 'delivery-review', route: 'passed'},
  reviewMissing: false, dirty: [], openFinding: null, diverged: null,
  remoteError: null, preview: false, defaultBehind: false,
  merged: false, reviewed: true, staleProof: false, partialCheck: false,
  edits: [], drift: [], conflict: false, conflictFiles: [], mainMoved: false,
  ...o,
});

const cases = [
  ['ready with no problems or notes', {}, [], []],
  ['reviewMissing with last entry', {reviewMissing: true, last: {action: 'execute', route: 'delivered'}},
    [/completion follows delivery-review: passed, and the last route on change\/p1 is execute: delivered/], []],
  ['reviewMissing with no last entry', {reviewMissing: true, last: null},
    [/completion follows delivery-review: passed, and the last route on change\/p1 is none/], []],
  ['dirty files (under five)', {dirty: ['a.txt', 'b.txt']},
    [/the worktree has uncommitted changes: a\.txt, b\.txt$/], []],
  ['dirty files (more than five truncated)', {dirty: ['a', 'b', 'c', 'd', 'e', 'f']},
    [/the worktree has uncommitted changes: a, b, c, d, e, …$/], []],
  ['open finding', {openFinding: {text: 'missing test'}},
    [/open finding: missing test/], []],
  ['diverged suppresses defaultBehind', {diverged: 'local and origin diverged', defaultBehind: true},
    [/local and origin diverged/], []],
  ['remoteError in preview is a note', {remoteError: 'offline', preview: true},
    [], [/offline: origin could not be reached \(offline\); acceptance will fetch and refuse if offline/]],
  ['remoteError at acceptance is a problem', {remoteError: 'offline', preview: false},
    [/the policy publishes at completion and origin cannot be reached/], []],
  ['defaultBehind without diverged', {defaultBehind: true},
    [/origin\/main has commits the local main does not; bring local main up to date \(git pull --ff-only in \/repo\)/], []],
  ['plan not reviewed', {reviewed: false},
    [/no review of this plan has passed on its branch; review the plan again: govkit advance p1/], []],
  ['stale proof', {staleProof: true},
    [/stale proof: run the delivery check again: govkit deliver-check p1/], []],
  ['partial check', {partialCheck: true},
    [/a full check is still due after a partial one; run: govkit deliver-check p1/], []],
  ['direct requirements edit', {edits: ['capabilities/notes.md']},
    [/the change's branch edits capabilities\/notes\.md directly; requirements change only through the change's Capability blocks/], []],
  ['changed requirement drift', {drift: ['notes: R1 changed']},
    [/the change is stale: notes: R1 changed; revise its Capability blocks and have the owner approve the Intent again/], []],
  ['merge conflict with files', {conflict: true, conflictFiles: ['search.txt', 'other.txt']},
    [/the merge conflicts with main: search\.txt, other\.txt/], []],
  ['merge conflict without file list', {conflict: true, conflictFiles: []},
    [/the merge conflicts with main$/], []],
  ['main moved is a note', {mainMoved: true},
    [], [/main moved since the check; the check will run again at merge/]],
  ['already merged skips merge-only checks', {merged: true, reviewed: false, staleProof: true, partialCheck: true, edits: ['capabilities/notes.md'], drift: ['d'], conflict: true, mainMoved: true},
    [], []],
  ['already merged still reports worktree and finding checks', {merged: true, dirty: ['a.txt'], openFinding: {text: 'still open'}},
    [/uncommitted changes: a\.txt/, /open finding: still open/], []],
  ['several merge problems are all reported, in order', {dirty: ['search.txt'], staleProof: true, partialCheck: true, conflict: true, conflictFiles: ['search.txt'], mainMoved: true},
    [/uncommitted changes/, /stale proof/, /a full check is still due/, /merge conflicts with main: search\.txt/], [/main moved since the check/]],
  ['V3: missed length is a note in preview', {preview: true, missed: [{path: 'lib/a.mjs', expected: 100, actual: 200, waiver: 'lib/a.mjs at 200 lines'}]},
    [], [/`lib\/a\.mjs` was expected to end at about 100 lines and has 200 \(100 over\)\. Ask the owner whether to accept that length or go on with the work\. To accept, first run: govkit advance p1 --waive "lib\/a\.mjs at 200 lines" --owner "<their words>"/]],
  ['V3: missed length is a problem at acceptance', {preview: false, missed: [{path: 'lib/a.mjs', expected: 100, actual: 200, waiver: 'lib/a.mjs at 200 lines'}]},
    [/`lib\/a\.mjs` was expected to end at about 100 lines and has 200 \(100 over\)\. Ask the owner whether to accept that length or go on with the work\. To accept, first run: govkit advance p1 --waive "lib\/a\.mjs at 200 lines" --owner "<their words>"/], []],
  ['V3: missed length is ignored once merged', {merged: true, missed: [{path: 'lib/a.mjs', expected: 100, actual: 200, waiver: 'lib/a.mjs at 200 lines'}]},
    [], []],
  ['V2: unjustified overrun blocks acceptance and preview with slowest tests and guidance', {preview: true, unjustifiedOverruns: [{set: 'tests/feature/a', took: 15, budget: 10, slowest: 'tests/feature/a.test.mjs · slow 12 s'}]},
    [/`tests\/feature\/a` took 15 s, budget 10 s \(over budget without justification\)\. Slowest: tests\/feature\/a\.test\.mjs · slow 12 s\. Run `govkit deliver-check p1 --fresh` when the machine is quiet, trim the slowest tests automatically, or—only if unavoidable—justify why in `# Delivery > ## Over-budget sets`/], []],
  ['V2: unjustified overrun is ignored once merged', {merged: true, unjustifiedOverruns: [{set: 'tests/feature/a', took: 15, budget: 10}]},
    [], []],
  ['V2: simplify tighten offers are non-blocking notes naming the setting', {tighten: [{setting: 'check.timeout', current: 60, took: 10, suggested: 15}, {setting: 'check.feature.timeout', current: 100, took: 20, suggested: 30}]},
    [], [/check\.timeout is 60 s, but tests took 10 s; consider lowering `check\.timeout` to 15 s/, /check\.feature\.timeout is 100 s, but tests took 20 s; consider lowering `check\.feature\.timeout` to 30 s/]],
];

test('acceptanceProblems: each missing condition produces the same problem or note for preview and acceptance', () => {
  for (const [label, override, wantProblems, wantNotes] of cases) {
    const {problems, notes} = acceptanceProblems(base(override));
    assert.equal(problems.length, wantProblems.length, `${label}: problems count (${problems.join(' | ')})`);
    assert.equal(notes.length, wantNotes.length, `${label}: notes count (${notes.join(' | ')})`);
    wantProblems.forEach((re, i) => assert.match(problems[i], re, `${label}: problem ${i}`));
    wantNotes.forEach((re, i) => assert.match(notes[i], re, `${label}: note ${i}`));
  }
});

test('V2: pushLines never tells the owner to push records to origin when records are private or local-only', () => {
  const manual = {pushed: [], failed: [], deleted: [], skipped: 'the policy is manual'};
  const failedRec = {pushed: [], failed: [{branch: 'records', why: 'unreachable'}], deleted: [], skipped: null};
  const failedPriv = {pushed: [], failed: [{branch: 'records', why: 'refused: private.md is on records; never pushed to origin'}], deleted: [], skipped: null};
  const lines = (pub, opts) => pushLines(pub, opts).join('\n');

  // named remote: main hint omits records; records hint names the private remote
  const namedMain = lines(manual, {def: 'main', change: 'change/p1', hasRemote: true, recordsRemote: 'private', recordsPrivate: true});
  assert.match(namedMain, /git push origin main && git push origin --delete change\/p1/);
  assert.doesNotMatch(namedMain, /records/);
  assert.match(lines(manual, {recordsOnly: true, hasRemote: true, recordsRemote: 'private', recordsPrivate: true}), /git push private records/);
  assert.match(lines(failedRec, {recordsOnly: true, recordsRemote: 'private', recordsPrivate: true}), /run: git push private records/);

  // none: no records hint at all
  const noneMain = lines(manual, {def: 'main', change: 'change/p1', hasRemote: true, recordsRemote: null, recordsPrivate: true});
  assert.match(noneMain, /git push origin main && git push origin --delete change\/p1/);
  assert.doesNotMatch(noneMain, /records/);
  assert.doesNotMatch(lines(manual, {recordsOnly: true, hasRemote: true, recordsRemote: null, recordsPrivate: true}), /git push/);
  assert.doesNotMatch(lines(failedRec, {recordsOnly: true, recordsRemote: null, recordsPrivate: true}), /git push/);

  // no setting, no private.md: today's hints
  assert.match(lines(manual, {def: 'main', change: 'change/p1', hasRemote: true, recordsRemote: 'origin', recordsPrivate: false}), /git push origin main records && git push origin --delete change\/p1/);
  assert.match(lines(manual, {recordsOnly: true, hasRemote: true, recordsRemote: 'origin', recordsPrivate: false}), /git push origin records/);
  assert.match(lines(failedRec, {recordsOnly: true, recordsRemote: 'origin', recordsPrivate: false}), /run: git push origin records/);

  // no setting, private.md on branch: never suggest pushing records to origin
  const privMain = lines(manual, {def: 'main', change: 'change/p1', hasRemote: true, recordsRemote: 'origin', recordsPrivate: true});
  assert.match(privMain, /git push origin main && git push origin --delete change\/p1/);
  assert.doesNotMatch(privMain, /records/);
  assert.doesNotMatch(lines(manual, {recordsOnly: true, hasRemote: true, recordsRemote: 'origin', recordsPrivate: true}), /git push/);
  assert.doesNotMatch(lines(failedPriv, {recordsOnly: true, recordsRemote: 'origin', recordsPrivate: true}), /git push/);

  // non-manual pub.skipped reasons: print the reason and never suggest git push
  for (const [skipped, opts] of [
    ['records stay on this machine (records.remote is none)', {recordsOnly: true, hasRemote: true, recordsRemote: null, recordsPrivate: true}],
    ['records stay on this machine (private.md is on the branch; never pushed to origin)', {recordsOnly: true, hasRemote: true, recordsRemote: 'origin', recordsPrivate: true}],
    ['remote private has the same address as origin; records were not pushed', {recordsOnly: true, hasRemote: true, recordsRemote: 'private', recordsPrivate: true}],
    ['remote private has 2 push addresses; records were not pushed', {recordsOnly: true, hasRemote: true, recordsRemote: 'private', recordsPrivate: true}],
    ['remote manual-backup has the same address as origin; records were not pushed', {recordsOnly: true, hasRemote: true, recordsRemote: 'manual-backup', recordsPrivate: true}],
    ['there is no remote private', {recordsOnly: true, hasRemote: true, recordsRemote: 'private', recordsPrivate: true}],
  ]) {
    const out = lines({pushed: [], failed: [], deleted: [], skipped}, opts);
    assert.match(out, new RegExp(`not pushed: ${skipped.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`), skipped);
    assert.doesNotMatch(out, /git push/, skipped);
  }
});

test('V7: the report of an automatic merge ends with what is said of the shape, when something is', () => {
  const said = simpleReport([], {ratings: [], check: 'passed', offered: [], yes: 'auto-merge', where: 'under auto-merge'});
  const lines = shape => simpleReportLines({...said, shape}, null, 'cost').join('\n');
  assert.match(lines('Shape: nobody judged it.'), /Follow-ups the work offered:\n- none\n\nShape: nobody judged it\.$/);
  assert.match(lines(''), /- none$/);
});

test('deliveryReviewNotes lists owner-accepted known limits across standing reviews and lists each ## Findings note in full', () => {
  assert.deepEqual(deliveryReviewNotes([]), []);
  const ledger = parseLedger(`# L

---

entry: 1
kind: delivery-review
reviewer: independent · m
route: findings

## Findings
- [dropped] result: a.mjs:0 stale dropped · in use: wrong output · instead: fix · why: stale
- [note] stale remark before plan review

---

entry: 2
kind: plan-review
reviewer: independent · m
route: passed

## Findings
none

---

entry: 3
kind: delivery-review
reviewer: independent · m
route: findings

## Shape
- [dropped] \`a.mjs\` · pure decisions, thin I/O: not met · \`a.mjs:1\` · shape drop · why: agreed both
- [note] \`a.mjs\` · pure decisions, thin I/O: not met · \`a.mjs:1\` · agreed both

## Findings
- [accepted] result: a.mjs:1 edge case · instead: guard · touches: delivery · why: rare · owner: "leave as limit"
- [accepted] design: a.mjs:2 no owner · instead: split · touches: delivery · why: ignored
- [dropped] design: a.mjs:3 needless wrapper · in use: wrong output · instead: inline · why: required by caller
- [note] round 1 note
- [corrected] proof: a.mjs:4 weak test · instead: tighten · touches: delivery · why: tightened · elsewhere: checked complete.mjs, none found

---

entry: 4
kind: delivery-review
reviewer: independent · m
route: passed

## Findings
- [note] round 2 note
`).entries;
  const out = deliveryReviewNotes(ledger);
  assert.equal(out.length, 3);
  assert.equal(out[0], 'Known limits the owner accepted:\n3.3: result: a.mjs:1 edge case · instead: guard · touches: delivery · why: rare · owner: "leave as limit"');
  assert.equal(out[1], 'Blocking findings turned down:\n3.5: design: a.mjs:3 needless wrapper · in use: wrong output · instead: inline · why: required by caller');
  assert.equal(out[2], 'Notes from the delivery reviews, which stop nothing:\n3.6: round 1 note\n4.1: round 2 note');
  for (const line of out.join('\n').split('\n')) assert.doesNotMatch(line, /^- \[/);
});

test('Note 1 & Finding 7: simpleReport keeps standing-review dropped findings and notes, and joined Shape note retains distinct owner agreements', () => {
  const ledger = parseLedger(`# L

---

entry: 1
kind: delivery-review
reviewer: independent · m
route: findings

## Findings
- [dropped] design: a.mjs:1 stale drop · in use: wrong output · instead: inline · why: stale

---

entry: 2
kind: plan-review
reviewer: independent · m
route: passed

## Findings
none

---

entry: 3
kind: delivery-review
reviewer: independent · m
route: findings

## Shape
- [dropped] \`a.mjs\` · one owner: not met · \`a.mjs:1\` · shape drop · why: agreed

## Findings
- [dropped] design: a.mjs:2 turned down · in use: wrong output · instead: inline · why: caller needs it
- [note] round 1 note

---

entry: 4
kind: delivery-review
reviewer: independent · m
route: passed

## Findings
none
`).entries;
  const rep = simpleReport(ledger, {ratings: [], check: 'passed', offered: [], yes: 'auto', where: 'auto'});
  assert.ok(rep.found.some(l => l.includes('round 1 note')), 'round 1 note kept after clean round 2 check');
  assert.ok(rep.found.some(l => l.includes('turned down') && l.includes('why: caller needs it')), 'dropped finding and why kept after clean round 2 check');
  assert.ok(!rep.found.some(l => l.includes('stale drop')), 'stale review dropped finding excluded');
  assert.ok(!rep.found.some(l => l.includes('shape drop')), 'shape dropped finding excluded');

  const shape = parseShape('- `a.mjs` · pure · decides a\n- `b.mjs` · pure · decides b');
  const shapeLedger = parseLedger(`# L

---

entry: 1
kind: delivery-review
reviewer: independent · m
route: findings

## Shape
- [accepted] \`a.mjs\` · one owner: not met · \`a.mjs:1\` · shared · why: ok · owner: "yes A"
- [accepted] \`b.mjs\` · one owner: not met · \`b.mjs:1\` · shared · why: ok · owner: "yes B"

## Findings
none

---

entry: 2
kind: delivery-review
reviewer: independent · m
route: passed

## Shape
- [note] \`a.mjs\`, \`b.mjs\` · one owner: not met · \`a.mjs:1\` · same fault (left by the owner)

## Findings
none
`).entries;
  const shown = shapeShown(shape, shapeLedger);
  assert.match(shown, /owner's yes: "yes A" \(`a\.mjs` one owner\); left with the owner's yes: "yes B" \(`b\.mjs` one owner\)/);
  // A pair the owner's words do not cover is never shown under them.
  const both = parseShape('- `a.mjs` · pure · decides a\n- `b.mjs` · both: small · decides b'), rule = 'pure decisions, thin I/O';
  const part = parseLedger(`# L\n\n---\n\nentry: 1\nkind: delivery-review\n\n## Shape\n- [accepted] \`a.mjs\` · ${rule}: not met · \`a.mjs:1\` · mixed · why: ok · owner: "yes A"\n\n---\n\nentry: 2\nkind: delivery-review\n\n## Shape\n- [note] \`a.mjs\`, \`b.mjs\` · ${rule}: not met · \`a.mjs:1\` · mixed\n`).entries;
  assert.match(shapeShown(both, part), /"yes A" \(`a\.mjs` pure decisions, thin I\/O\); agreed in the Intent as doing both \(`b\.mjs` pure decisions, thin I\/O\)/);
});

test('V2: quiet same-code run lifts overrun, justified overrun formats ask section, and tightenOffers shares feature budget', () => {
  const busy = 'Set tests/feature/a: 15 s, budget 10 s, last none';
  const quiet = 'Set tests/feature/a: 8 s, budget 10 s, last none';
  assert.deepEqual(budgetOverruns([busy]).length, 1);
  assert.deepEqual(budgetOverruns([busy, quiet]), []);
  assert.deepEqual(acceptanceProblems(base({unjustifiedOverruns: budgetOverruns([busy, quiet])})), {problems: [], notes: []});

  const planText = '# Delivery\n\n## Over-budget sets\n- `tests/feature/a`: unavoidable integration fixture\n';
  const reasons = overbudgetReasons(planText);
  const overruns = budgetOverruns([busy]);
  assert.deepEqual(overruns.filter(o => !reasons[o.set]), []);
  const justified = overruns.filter(o => reasons[o.set]).map(o => ({...o, reason: reasons[o.set]}));
  assert.equal(overbudgetSection(justified), '### Over-budget test sets\n\n- `tests/feature/a`: 15 s, budget 10 s — unavoidable integration fixture');
  assert.equal(overbudgetSection([]), '');

  const offers = tightenOffers({
    check: {timeout: 60, feature: {timeout: 100, sets: {'tests/feature/a': ['a'], 'tests/feature/b': ['b']}}},
    current: {everyday: 10, 'tests/feature/a': 20},
    prior: {'tests/feature/b': 30},
  });
  assert.deepEqual(offers, [
    {setting: 'check.timeout', current: 60, took: 10, suggested: 15},
    {setting: 'check.feature.timeout', current: 100, took: 30, suggested: 45},
  ]);
  const {problems, notes} = acceptanceProblems(base({tighten: offers}));
  assert.deepEqual(problems, []);
  assert.equal(notes.length, 2);
});
