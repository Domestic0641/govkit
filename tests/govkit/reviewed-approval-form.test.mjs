import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {start} from '../../govkit/bin/lib/action.mjs';
import {appendEntry, parseLedger} from '../../govkit/bin/lib/records.mjs';
import {level} from '../../govkit/bin/lib/level.mjs';
import {parsePlan, intentShown, planShown, revisedShown, completionShown} from '../../govkit/bin/lib/plan.mjs';
import {PLAN, ctx, fill, git, inRepo, read, route} from './fixtures.mjs';
import {draftsIn, execute, passPlanReview, planSimple} from './flow.mjs';

const RATED = () => PLAN().replace(/^Review: .*\nWhy: .*/m, 'Risk: low: nothing is published\nOpenness: low: one clear way\nReach: low: one file')
  .replace('## Simpler alternatives considered', '## Parts affected\n\n- `README.md`: the find command is described · used by: readers\n- `new: search.txt`: the search file · used by: the find command\n- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n## Simpler alternatives considered').replaceAll('Where: here', 'Where: a worker')
  ;
const SIMPLE = () => RATED().replace(/## Executive summary\n\n- A sample\.\n\n/, '');
const raise = (wt, words, why = 'a new fact') => level(ctx(wt), {name: 'p1', words, why});
const independentFirst = (wt, note) => {
  start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true});
  const file = join(draftsIn(wt), 'plan-ledger.plan-review.md'), ledger = join(wt, 'plans/p1/ledger.md'); fill(file);
  let entry = read(file).replace(/^reviewer:.*$/m, 'reviewer: independent · test').replace(/^route:.*$/m, 'route: findings');
  if (note) entry = entry.replace('## Findings\nFilled in.', `## Findings\n- [note] ${note} · evidence: plan`);
  writeFileSync(ledger, appendEntry(read(ledger), entry));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'an independent review');
};
const approvals = wt => parseLedger(read(join(wt, 'plans/p1/ledger.md'))).entries.filter(e => /^kind: approval$/m.test(e.raw));
const yesArgs = {action: 'planning', name: 'p1', route: 'plan approved'};

test('reviewed first: the ask on the reviewed plan says no further build is planned when all tasks were delivered before a rating was raised', () => inRepo(repo => {
  const {wt} = planSimple(repo, {plan: SIMPLE()}), c = ctx(wt);
  execute(wt);
  raise(wt, ['reach', 'high']);
  independentFirst(wt, 'Keep the search file short'); passPlanReview(wt);
  start(c, {action: 'planning', name: 'p1'});
  const chk = route(c, {...yesArgs, check: true}).output;
  assert.match(chk, /^### How it was built$/m);
  assert.match(chk, /After your yes: the work is already built and no further build is planned/);
  assert.match(chk, /It also left one note, which changes nothing you are asked to approve/);
  assert.match(chk, /### If you say yes\n\n- The work is already built and no further build is planned; it is checked and moves toward your final acceptance\. This approval does not merge the change or grant a timing exception\./);
  assert.match(chk, /Approve and begin \(recommended\): no further build is planned/);
  assert.match(chk, /Approve and hold: your yes is recorded and nothing moves forward/);
  assert.match(chk, /Say yes to approve and begin\./);
  assert.match(chk, /hold it before moving forward: govkit hold/);
  const futureBuild = /will be built|it is built (?:and checked|next|now)|for the build|anything is built|nothing is built/i;
  assert.doesNotMatch(chk, futureBuild);

  const main = git(repo, 'rev-parse', 'main');
  const out = route(c, {...yesArgs, owner: 'yes, continue'}).output;
  assert.match(out, /hold it now, before moving forward: govkit hold/);
  assert.equal(git(repo, 'rev-parse', 'main'), main, 'plan approval does not merge');
  const approval = approvals(wt).at(-1).raw;
  assert.match(approval, /## Shown to the owner\n[\s\S]*### How it was built/);
  assert.doesNotMatch(approval, futureBuild);
  assert.match(start(c, {action: 'execute', name: 'p1'}).output, /nothing: every task is already delivered/);
  assert.match(route(c, {action: 'execute', name: 'p1', route: 'delivered'}).output, /^next: delivery-review for plan p1$/m);
}));

for (const outcome of ['absent', 'partly done', 'blocked']) {
  test(`reviewed approval keeps future-build wording with ${outcome} evidence`, () => inRepo(repo => {
    const {wt} = planSimple(repo, {plan: SIMPLE()}), c = ctx(wt);
    if (outcome !== 'absent') {
      execute(wt);
      const ledger = join(wt, 'plans/p1/ledger.md');
      const evidence = read(ledger);
      assert.match(evidence, /^outcome: done$/m);
      writeFileSync(ledger, evidence.replace(/^outcome: done$/m, `outcome: ${outcome}`));
      git(wt, 'commit', '-qm', `fixture: ${outcome} evidence`, '--', ledger);
    }
    raise(wt, ['reach', 'high']);
    independentFirst(wt); passPlanReview(wt);
    start(c, {action: 'planning', name: 'p1'});
    const shown = route(c, {...yesArgs, check: true}).output;
    assert.match(shown, /### If you say yes\n\n- It is built next, then checked/);
    assert.doesNotMatch(shown, /no further build is planned/i);
  }));
}

test('above-the-line vs below-the-line: intent, plan, revised, and completion asks enforce the boundary', () => {
  // Intent: Purpose, Definition of Done, Ratings & models, Not included; omits ordering when single-item.
  const intentSingle = intentShown({
    items: [{
      id: 'item-a', title: 'Single item', capabilities: ['notes'], dependsOn: [],
      purpose: 'notes: keep user notes across restarts.',
      definitionOfDone: '- Running `list` after restart shows the note.',
      notIncluded: '- Cloud sync.',
      ratingsAndModels: 'Risk: low · Models: executor',
    }],
    ordering: '1. item-a (ready)',
  });
  assert.match(intentSingle, /\*\*Purpose\*\*\n\nnotes: keep user notes/);
  assert.match(intentSingle, /\*\*Definition of Done\*\*/);
  assert.match(intentSingle, /\*\*Ratings & models\*\*/);
  assert.match(intentSingle, /\*\*Not included\*\*\n\n- Cloud sync\./);
  assert.doesNotMatch(intentSingle, /### Ordering/, 'single-item intent omits ordering');

  // Plan: keeps Executive summary, Not included, Execution exceptions, kit-text growth above the line;
  // keeps Parts affected, What changes where, Tasks, Kit text proof sentence dumps, Research relied on below the line.
  const planText = `# Plan: boundary-check

Items: item-a
Risk: low: isolated
Openness: low: clear
Reach: low: one file

## Executive summary
- Ship the feature.
- Keep it small.

## Simpler alternatives considered
- Do nothing: leaves bug open.

## Risks and assumptions
- Assumes: file exists (checked: read)

## Execution exceptions
- task 1: medium.planner — wording judgment

## Actions that need a yes
- none: branch-only

## Not included
- Cloud sync.

## Parts affected
- \`src/app.mjs\`: core logic · used by: cli
- Evidence read: none

## What changes where
| Part | Where | What changes |
|---|---|---|
| app | src/app.mjs | add handler |

## Kit text proof
| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| govkit/cards/a.md | add | Exact sentence dump. | card | rule |

## Research relied on
- #1 internal note.

## Tasks

### Tests
- Unit test · regression · fast · task 1

### Documentation
- none, because internal.

### 1. Implement
Realizes: Executive summary
Write: \`src/app.mjs\`
Read: none
Verify: command
Actions: none
- 1.1 \`src/app.mjs\`: add handler
Proof: \`echo ok\` prints ok
Where: a worker
`;
  const p = parsePlan(planText);
  const shown = planShown(p, {sizes: {files: [{file: 'govkit/cards/a.md', wordsBefore: 10, wordsAfter: 13, wordsChange: 3}], kit: {wordsBefore: 10, wordsAfter: 13, wordsChange: 3}, removed: []}});
  assert.match(shown, /Ship the feature/);
  assert.match(shown, /### Not included\n\n- Cloud sync\./);
  assert.match(shown, /### Execution exceptions\n\n- task 1: medium\.planner/);
  assert.match(shown, /### What this does to the size of kit text/);
  assert.doesNotMatch(shown, /Parts affected|src\/app\.mjs/);
  assert.doesNotMatch(shown, /What changes where/);
  assert.doesNotMatch(shown, /Exact sentence dump/);
  assert.doesNotMatch(shown, /Research relied on|#1 internal note/);
  assert.doesNotMatch(shown, /### 1\. Implement/);

  // Revised: diff-only prints only changed bullet and omits unchanged bullet in the same section.
  const revised = revisedShown(planText, planText.replace('- Ship the feature.', '- Ship the feature safely.'));
  assert.match(revised, /- Ship the feature safely\./);
  assert.doesNotMatch(revised, /- Keep it small\./, 'unchanged bullet in changed section is omitted');
  assert.match(revised, /Unchanged protected sections:/);

  // Completion: What the agent proved (real vs mocked) + numbered Human acceptance (owner-only, no proof-only rows) + change-raised follow-ups only.
  const completion = completionShown({
    diffSummary: '- Added handler.',
    proved: '- Real run: `node --test tests/app.test.mjs` passed (no mocks).',
    humanAcceptance: [
      {scenario: 'User runs list', expected: 'sees saved note', confirmedBy: 'owner'},
      {scenario: 'Internal parser check', expected: 'unit test passes', confirmedBy: 'proof'},
    ],
    followUpsRaised: [
      {id: 'f-1', summary: 'Raised by this change'},
      {id: 'f-2', summary: 'Unrelated backlog item', unrelated: true},
    ],
    whatAcceptanceDoes: '- Merges to main.',
  });
  assert.match(completion, /### What the agent proved\n\n- Real run:/);
  assert.match(completion, /### Human acceptance\n\n1\. User runs list — sees saved note/);
  assert.doesNotMatch(completion, /Internal parser check/, 'proof-only rows stay below the line');
  assert.match(completion, /### Follow-ups raised\n\n- f-1 · Raised by this change/);
  assert.doesNotMatch(completion, /Unrelated backlog item/, 'unrelated follow-ups stay below the line');
});
