// What acceptance refuses or notes for a change, decided by `acceptanceProblems` from plain facts with no repository.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {acceptanceProblems, pushLines, simpleReport, simpleReportLines} from '../../govkit/bin/lib/complete-core.mjs';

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
});

test('V7: the report of an automatic merge ends with what is said of the shape, when something is', () => {
  const said = simpleReport([], {ratings: [], check: 'passed', offered: [], yes: 'auto-merge', where: 'under auto-merge'});
  const lines = shape => simpleReportLines({...said, shape}, null, 'cost').join('\n');
  assert.match(lines('Shape: nobody judged it.'), /Follow-ups the work offered:\n- none\n\nShape: nobody judged it\.$/);
  assert.match(lines(''), /- none$/);
});
