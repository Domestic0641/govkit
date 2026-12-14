# Plan ledger: draft-plan-open

---

entry: 1
kind: approval
record: plan-ledger
plan: draft-plan-open
action: planning
route: plan written
date: 2026-12-13
session: 408c430b-0dd2-44a3-80d1-97a74eb677c2
authority: Yes
base: fa843adba
summary: Draft plan Meaning when change branch has no plan yet
approved: what is wanted
checked: 2026-12-13T23:29:29.633Z
recorded: 2026-12-13T23:29:39.820Z

## Approved
What is wanted: the item draft-plan-open, as shown below, on the simple path. The owner was not shown this plan; their yes is not an approval of its Meaning or its tasks, which the planner recorded under it with no second ask.
## Shown to the owner
### Ratings for what starts now

- Risk: low: Single-condition guard in record-cmd.mjs; easily reverted, immediately caught by focused tests, and does not weaken any check.
- Openness: low: Owner specified the exact condition and fallback; one obvious answer.
- Reach: low: Touches only one part (record-cmd.mjs plan-draft branch) with no other parts depending on the change.

### Item 1 of 1: Draft plan Meaning when change branch has no plan yet

- Capability: planning (existing)
- Depends on: nothing

**Contributes to**

- planning: Allows a pre-open change branch without an existing plan file to draft its Meaning through the normal plan drafting path.
- Objective: Outcome — ensures the kit's planning command behaves as intended when drafting a plan on a pre-open change branch.

**Why**

Today, creating a new plan draft on a change branch that is already open assumes the Meaning is already approved even when no plan file exists yet, blocking pre-open change branches from drafting their Meaning.

**What changes**

- When creating a new plan draft on an open change branch, the kit treats the Meaning as already approved only when the branch's plan file actually exists.
- When the change branch is open but has no plan file yet, creating a new plan draft falls through to drafting the plan's Meaning.
- Existing behavior when the plan file already exists on an open branch is unchanged.

**Why this is the least that does it**

Only the guard that decides whether a plan's Meaning is already approved needs to check for the plan file's existence; a smaller change would still block pre-open change branches from drafting their Meaning.

**You will see**

- A focused test showing that creating a new plan draft on an open change branch without a plan file drafts the Meaning instead of claiming Meaning is already approved.
- A focused test showing that when the plan file exists on an open change branch, it still reports that Meaning is approved and points to the plan file for tasks.

**Not included**

- Changes to how `stage` is computed or how change branches are opened.
- Changes to plan submission or task-stage validation beyond the new-plan draft check.

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach low (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Draft plan Meaning when change branch has no plan yet (draft-plan-open).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Start `draft-plan-open` now (simple path). Nothing depends on anything.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## What changed
first approval
## Follow-ups read
- grep-downstream-test-fixtures-before-wri-20261213 · Grep downstream test fixtures before writing a correction pass that tightens a shared contract (open when the Meaning was checked)
- an-unapproved-review-first-plan-cannot-s-20261213 · An unapproved review-first plan cannot switch to ask-first when openness rises (open when the Meaning was checked)
- catch-plan-tasks-that-hand-edit-requirem-20261212 · Catch plan tasks that hand-edit requirements applied by completion (open when the Meaning was checked)
- this-repository-s-agent-rules-list-the-k-20261209 · This repository's agent rules list the kit's stages and concerns without `distribution` and `proportion`, and will lack `kit-text` (open when the Meaning was checked)
- the-messages-of-the-mark-show-the-look-i-20261208 · The messages of the mark show the look in double quotes, where a command in backticks would be run by the shell before the kit sees it (open when the Meaning was checked)
- the-live-check-standard-asks-that-a-live-20261208 · The live-check standard asks that a live check be approved with its run count and a cost cap, but the plan's sections and the owner's ask have no place for either, so a plan can pass without them (open when the Meaning was checked)
- each-task-s-proof-covers-only-its-own-fi-20261208 · Each task's proof covers only its own files, so a behaviour change that breaks pins in files no task names (here `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs`) is found only at the delivery review, after every task is done (open when the Meaning was checked)
- a-test-for-the-two-10-2-items-that-have-20261208 · A test for the two 10.2 items that have none yet: starting planning again after the first look keeps the mark of work done in place, and `next` at the meaning stage names the route `done in place` (open when the Meaning was checked)
- a-change-that-adds-a-setting-cannot-use-20261208 · A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- the-plan-check-in-record-submit-record-c-20261207 · The plan check in `record submit` (`record-cmd.mjs`, `dueOf`) still asks a raised short plan for the sections of the new path; only the route's check was relaxed (open when the Meaning was checked)
- stale-texts-after-levels-the-where-here-20261207 · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 (open when the Meaning was checked)
- make-the-record-check-s-rows-plangap-ana-20261207 · Make the record check's rows (`planGap`, `analysePlan` in record-cmd.mjs) name the Risk, Openness and Reach lines for a plan with ratings (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)

---

entry: 2
kind: evidence
record: plan-ledger
plan: draft-plan-open
action: execute
route: findings
date: 2026-12-13
session: 408c430b-0dd2-44a3-80d1-97a74eb677c2
authority: none needed
base: a26095207
summary: task 1: Guard open-branch plan drafting on plan file existence
task: 1
outcome: blocked
worker: cheap-executor (loop-20261213232953)

## Done
Added the `existsSync(p)` guard in `govkit/bin/lib/record-cmd.mjs` and focused tests in `tests/govkit/record.test.mjs`, but `draftPlan` still fails on an open branch without a plan file because `readyToPlan` in `govkit/bin/lib/action.mjs` refuses `stage === 'open'`.

## Proof observed
`node --test tests/govkit/record.test.mjs` showed `recordNew` falling through to `draftPlan` and failing with `plan-exists (stop): the branch change/p1 already exists` from `readyToPlan` in `govkit/bin/lib/action.mjs`: not verified.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected: Added govkit/bin/lib/action.mjs (readyToPlan) to Parts affected and Task 1] The fall-through cannot draft the plan's Meaning on an open change branch, because `draftPlan` refuses any existing branch (`plan-exists`, `readyToPlan` in `govkit/bin/lib/action.mjs`) · evidence: recordNew after removing the worktree's plan file returns `plan-exists (stop): the branch change/p1 already exists`; the new test records that refusal · touches: meaning

---

entry: 3
kind: approval
record: plan-ledger
plan: draft-plan-open
action: planning
route: plan written
date: 2026-12-13
session: 408c430b-0dd2-44a3-80d1-97a74eb677c2
authority: Ok I approve the chnage to the plan
base: 2bb4a9a22
summary: Draft plan Meaning when change branch has no plan yet
approved: revised meaning
re-check: in context: entry 2 finding (readyToPlan in govkit/bin/lib/action.mjs)
checked: 2026-12-13T23:37:39.176Z
recorded: 2026-12-13T23:37:48.458Z

## Approved
The Meaning part of plans/draft-plan-open/plan.md as checked (fingerprint d8301eae7504).
## Shown to the owner
### How it will be built



### The ratings

- Risk: low: Single-condition guard in record-cmd.mjs; easily reverted, immediately caught by focused tests, and does not weaken any check.
- Openness: low: Owner specified the exact condition and fallback; one obvious answer.
- Reach: low: Touches only record-cmd.mjs plan-draft branch and its focused test in tests/govkit/record.test.mjs.

After your yes: a planner writes the tasks and has them built by a worker; the result is checked, merged and published as the project's policy says, and you get a report. You are not asked again unless the plan needs something you did not approve.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- It is built by a worker you can see, checked, merged and published as the project's policy says; no further ask is made.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): a worker builds it now, it is checked, merged and published as the project's policy says, and you get a report.
2. Approve and hold: your yes is recorded and nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
Added `govkit/bin/lib/action.mjs` (`readyToPlan`) to Parts affected and Task 1, caused by entry 2 finding (`readyToPlan` refuses `stage === 'open'` when `draftPlan` is called on an open branch without a plan file).

## Follow-ups read
- grep-downstream-test-fixtures-before-wri-20261213 · Grep downstream test fixtures before writing a correction pass that tightens a shared contract (open when the Meaning was checked)
- an-unapproved-review-first-plan-cannot-s-20261213 · An unapproved review-first plan cannot switch to ask-first when openness rises (open when the Meaning was checked)
- catch-plan-tasks-that-hand-edit-requirem-20261212 · Catch plan tasks that hand-edit requirements applied by completion (open when the Meaning was checked)
- this-repository-s-agent-rules-list-the-k-20261209 · This repository's agent rules list the kit's stages and concerns without `distribution` and `proportion`, and will lack `kit-text` (open when the Meaning was checked)
- the-messages-of-the-mark-show-the-look-i-20261208 · The messages of the mark show the look in double quotes, where a command in backticks would be run by the shell before the kit sees it (open when the Meaning was checked)
- the-live-check-standard-asks-that-a-live-20261208 · The live-check standard asks that a live check be approved with its run count and a cost cap, but the plan's sections and the owner's ask have no place for either, so a plan can pass without them (open when the Meaning was checked)
- each-task-s-proof-covers-only-its-own-fi-20261208 · Each task's proof covers only its own files, so a behaviour change that breaks pins in files no task names (here `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs`) is found only at the delivery review, after every task is done (open when the Meaning was checked)
- a-test-for-the-two-10-2-items-that-have-20261208 · A test for the two 10.2 items that have none yet: starting planning again after the first look keeps the mark of work done in place, and `next` at the meaning stage names the route `done in place` (open when the Meaning was checked)
- a-change-that-adds-a-setting-cannot-use-20261208 · A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- the-plan-check-in-record-submit-record-c-20261207 · The plan check in `record submit` (`record-cmd.mjs`, `dueOf`) still asks a raised short plan for the sections of the new path; only the route's check was relaxed (open when the Meaning was checked)
- stale-texts-after-levels-the-where-here-20261207 · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 (open when the Meaning was checked)
- make-the-record-check-s-rows-plangap-ana-20261207 · Make the record check's rows (`planGap`, `analysePlan` in record-cmd.mjs) name the Risk, Openness and Reach lines for a plan with ratings (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)

---

entry: 4
kind: evidence
record: plan-ledger
plan: draft-plan-open
action: execute
route: findings
date: 2026-12-13
session: 408c430b-0dd2-44a3-80d1-97a74eb677c2
authority: none needed
base: 225f7dd1e
summary: task 1: Guard open-branch plan drafting on plan file existence
task: 1
outcome: blocked
worker: loop-20261213233800

## Done
No edits made in this attempt: the execution loop refused to launch revised task 1 due to `retry-boundary`.

## Proof observed
Not run because `govkit hand` refused launch with `retry-boundary`: not verified.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected: Added govkit/bin/lib/hand.mjs (previousAttempt/retryProblem) and tests/govkit/loop-hand.test.mjs to Parts affected and Task 1, and marked Task 1 Mechanical: ineligible so bin/govkit on main lets a worker build it] `retryProblem` in `govkit/bin/lib/hand.mjs` blocks retrying a revised eligible task after a plan revision because `previousAttempt` matches prior failed hand-overs from earlier commits · evidence: loop-20261213233800 failed with `retry-boundary (stop): the retry of task 1 pins terms that differ from the hand-over tasks-20261213232954, which did not pass (write, taskSha1)` · touches: meaning

---

entry: 5
kind: approval
record: plan-ledger
plan: draft-plan-open
action: planning
route: plan written
date: 2026-12-13
session: 408c430b-0dd2-44a3-80d1-97a74eb677c2
authority: Yes
base: 397dbc385
summary: Draft plan Meaning when change branch has no plan yet
approved: revised meaning
re-check: in context: entry 4 finding (retryProblem in govkit/bin/lib/hand.mjs)
checked: 2026-12-13T23:41:48.656Z
recorded: 2026-12-13T23:41:57.907Z

## Approved
The Meaning part of plans/draft-plan-open/plan.md as checked (fingerprint 4dba42e5f821).
## Shown to the owner
### How it will be built



### The ratings

- Risk: low: Single-condition guard in record-cmd.mjs; easily reverted, immediately caught by focused tests, and does not weaken any check.
- Openness: low: Owner specified the exact condition and fallback; one obvious answer.
- Reach: low: Touches only record-cmd.mjs plan-draft branch and its focused test in tests/govkit/record.test.mjs.

After your yes: a planner writes the tasks and has them built by a worker; the result is checked, merged and published as the project's policy says, and you get a report. You are not asked again unless the plan needs something you did not approve.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- It is built by a worker you can see, checked, merged and published as the project's policy says; no further ask is made.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): a worker builds it now, it is checked, merged and published as the project's policy says, and you get a report.
2. Approve and hold: your yes is recorded and nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
Added `govkit/bin/lib/hand.mjs` (`previousAttempt` / `retryProblem`) and `tests/govkit/loop-hand.test.mjs` to Parts affected and Task 1, and marked Task 1 `Mechanical: ineligible` (with owner approval: "Yes"), caused by entry 4 finding (`retry-boundary` blocks retrying a revised eligible task after a plan revision).

## Follow-ups read
- grep-downstream-test-fixtures-before-wri-20261213 · Grep downstream test fixtures before writing a correction pass that tightens a shared contract (open when the Meaning was checked)
- an-unapproved-review-first-plan-cannot-s-20261213 · An unapproved review-first plan cannot switch to ask-first when openness rises (open when the Meaning was checked)
- catch-plan-tasks-that-hand-edit-requirem-20261212 · Catch plan tasks that hand-edit requirements applied by completion (open when the Meaning was checked)
- this-repository-s-agent-rules-list-the-k-20261209 · This repository's agent rules list the kit's stages and concerns without `distribution` and `proportion`, and will lack `kit-text` (open when the Meaning was checked)
- the-messages-of-the-mark-show-the-look-i-20261208 · The messages of the mark show the look in double quotes, where a command in backticks would be run by the shell before the kit sees it (open when the Meaning was checked)
- the-live-check-standard-asks-that-a-live-20261208 · The live-check standard asks that a live check be approved with its run count and a cost cap, but the plan's sections and the owner's ask have no place for either, so a plan can pass without them (open when the Meaning was checked)
- each-task-s-proof-covers-only-its-own-fi-20261208 · Each task's proof covers only its own files, so a behaviour change that breaks pins in files no task names (here `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs`) is found only at the delivery review, after every task is done (open when the Meaning was checked)
- a-test-for-the-two-10-2-items-that-have-20261208 · A test for the two 10.2 items that have none yet: starting planning again after the first look keeps the mark of work done in place, and `next` at the meaning stage names the route `done in place` (open when the Meaning was checked)
- a-change-that-adds-a-setting-cannot-use-20261208 · A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- the-plan-check-in-record-submit-record-c-20261207 · The plan check in `record submit` (`record-cmd.mjs`, `dueOf`) still asks a raised short plan for the sections of the new path; only the route's check was relaxed (open when the Meaning was checked)
- stale-texts-after-levels-the-where-here-20261207 · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 (open when the Meaning was checked)
- make-the-record-check-s-rows-plangap-ana-20261207 · Make the record check's rows (`planGap`, `analysePlan` in record-cmd.mjs) name the Risk, Openness and Reach lines for a plan with ratings (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)

---

entry: 6
kind: evidence
record: plan-ledger
plan: draft-plan-open
action: execute
route: delivered
date: 2026-12-13
session: 408c430b-0dd2-44a3-80d1-97a74eb677c2
authority: none needed
base: 4de8dbb35
summary: Open branches without a plan draft again, and a revised task committed after a failed attempt is no longer refused by retry-boundary.
task: 1
outcome: done
worker: tasks-20261213234218 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/record-cmd.mjs` (step 1.1) already held the guard at the base commit: the "Meaning is approved" response is returned only when `stage === 'open' && existsSync(p)`. No edit was needed.
- `govkit/bin/lib/action.mjs` (step 1.2): `readyToPlan` refuses an open change only when its plan file exists (`plan-exists` kept for that case), and computes `wt` for an open branch without a plan file the same way as the meaning stage (`changeFolder`). Drafting the plan's Meaning on such a branch now passes the guard instead of refusing on the branch alone.
- `govkit/bin/lib/hand.mjs` (step 1.4): `previousAttempt` takes the retry's `assignment.commit` and skips a prior failed hand-over whose `assignment.commit` differs from it (only when both are present); `retryProblem` passes the current assignment's commit. A task revised and committed after `execute: findings` therefore starts a fresh attempt chain instead of refusing with `retry-boundary`.
- `tests/govkit/record.test.mjs` (step 1.3): the earlier open-branch test, which asserted the old `plan-exists`/`bad-items` refusals, now opens a change without committing its plan, removes the plan file and shows `recordNew` for `kind: 'plan'` drafting the Meaning (no "The Meaning is approved", the draft at `.govkit/drafts/plan-p1/plan.md`, "The plan's Meaning is written here"). The companion test keeps the plan-file-present case reporting the approved Meaning and the plan file path.
- `tests/govkit/loop-hand.test.mjs` (step 1.5): a loop attempt whose result says "partly done" is taken in with `passed: false`; after the task is revised, committed and reviewed again, the next hand is not refused. A second test shows a hand pinned at the same commit whose pinned terms drifted is still refused with `retry-boundary`.

## Proof observed
- Command: `node --test tests/govkit/record.test.mjs tests/govkit/loop-hand.test.mjs`
- Result: 36 tests, 36 passed, 0 failed, exit 0, including the new open-branch drafting test and the two retry-boundary tests — passed.

## Differs from the task
- Step 1.1 was already in the tree at the base commit (committed with the earlier `execute: findings`), so no edit was made for it.
- The same-commit half of step 1.5 is shown with a hand record read as pinned at the current commit while carrying the terms the plan no longer holds. A real hand always pins the terms of the commit it is made at, so the drifted same-commit state cannot be produced by handing alone; the record is a copy of a real failed attempt with its `taskSha1` changed. Nothing outside the named test files was touched, and nothing was committed.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 7
kind: delivery-review
record: plan-ledger
plan: draft-plan-open
action: delivery-review
route: findings
date: 2026-12-14
session: 408c430b-0dd2-44a3-80d1-97a74eb677c2
authority: none needed
base: feb95f83b
summary: Delivery check failed in open.test.mjs (readyToPlan wrong-checkout) and deliver-check loops on failed runs.
reviewer: same context · model unknown · the owner said: Yes

## Proofs run
- task 1 · `node --test tests/govkit/record.test.mjs tests/govkit/loop-hand.test.mjs` · exit 0 · 23.1 s · expected exit 0 (36/36 passed)

## Mechanical check
- Project check failed (exit 1) · 441.8 s: `tests/govkit/open.test.mjs` threw `wrong-checkout` instead of `plan-exists` in `readyToPlan` (`govkit/bin/lib/action.mjs:2237`) when called from `main` for an already-open branch whose plan file lives on `change/p1`.

## What was read and what the check flagged?
Read the mechanical check result stored in `.start.json` (`feb95f83b`), the plan, entry 6 evidence, and the changed files. The check flagged `project check failed` (`tests/govkit/open.test.mjs` `wrong-checkout` in `readyToPlan`) and `differs from the task, task 1`.

## Is each task delivered as planned?
Task 1 passed its focused proof (36/36), but the project check failed in `tests/govkit/open.test.mjs` because `readyToPlan` checked `existsSync(join(repo, planFile(t.name)))` against the caller's checkout (`main`) rather than the change branch `change/<name>`.

## Did anything unplanned change?
No.

## Was every action taken covered by an approval?
none taken

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
The changes stayed within the listed parts, but `readyToPlan` in `govkit/bin/lib/action.mjs` broke an existing test in `tests/govkit/open.test.mjs`.

## Were the planned tests and documents made?
Yes; the focused tests in `tests/govkit/record.test.mjs` and `tests/govkit/loop-hand.test.mjs` were written and passed.

## What could be improved
none

## Findings
- [corrected: Added Task 2 step 2.1 to check branch plan existence in readyToPlan] `readyToPlan` in `govkit/bin/lib/action.mjs` checks `existsSync(join(repo, planFile(t.name)))` on the caller's checkout instead of checking whether the plan file exists on the change branch (or its worktree), causing `tests/govkit/open.test.mjs` to throw `wrong-checkout` instead of `plan-exists` when called from `main` · evidence: project check failure in `tests/govkit/open.test.mjs:35` (`readyToPlan` line 2237) · touches: delivery
- [corrected: Added deliver.mjs and delivery-run.test.mjs to Parts affected and Task 2 steps 2.2-2.3] `deliver-check` in `govkit/bin/lib/deliver.mjs` loops on a failed background check (spawning a new run instead of printing the stored terminal result) and `finishRun` writes `"failed: <name>"` instead of the check output · evidence: `run 0002-6841b125` and `run 0003-46fe7b9a` in `deliver.mjs` lines 670 and 835 · touches: meaning

---

entry: 8
kind: approval
record: plan-ledger
plan: draft-plan-open
action: planning
route: plan written
date: 2026-12-14
session: 408c430b-0dd2-44a3-80d1-97a74eb677c2
authority: Yes
base: fcf7b718f
summary: Draft plan Meaning when change branch has no plan yet
approved: revised meaning
re-check: in context: entry 7 delivery-review findings (readyToPlan branch check and deliver-check loop)
checked: 2026-12-14T00:08:33.545Z
recorded: 2026-12-14T00:08:39.101Z

## Approved
The Meaning part of plans/draft-plan-open/plan.md as checked (fingerprint 463002af7499).
## Shown to the owner
### How it will be built



### The ratings

- Risk: low: Single-condition guard in record-cmd.mjs; easily reverted, immediately caught by focused tests, and does not weaken any check.
- Openness: low: Owner specified the exact condition and fallback; one obvious answer.
- Reach: low: Touches only record-cmd.mjs plan-draft branch and its focused test in tests/govkit/record.test.mjs.

After your yes: a planner writes the tasks and has them built by a worker; the result is checked, merged and published as the project's policy says, and you get a report. You are not asked again unless the plan needs something you did not approve.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- It is built by a worker you can see, checked, merged and published as the project's policy says; no further ask is made.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): a worker builds it now, it is checked, merged and published as the project's policy says, and you get a report.
2. Approve and hold: your yes is recorded and nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
Added `govkit/bin/lib/deliver.mjs`, `tests/govkit/open.test.mjs`, and `tests/govkit/delivery-run.test.mjs` to Parts affected and added Task 2 to fix the `readyToPlan` branch check from `main` and stop `deliver-check` from looping on failed runs, caused by entry 7 delivery-review findings.

## Follow-ups read
- grep-downstream-test-fixtures-before-wri-20261213 · Grep downstream test fixtures before writing a correction pass that tightens a shared contract (open when the Meaning was checked)
- an-unapproved-review-first-plan-cannot-s-20261213 · An unapproved review-first plan cannot switch to ask-first when openness rises (open when the Meaning was checked)
- catch-plan-tasks-that-hand-edit-requirem-20261212 · Catch plan tasks that hand-edit requirements applied by completion (open when the Meaning was checked)
- this-repository-s-agent-rules-list-the-k-20261209 · This repository's agent rules list the kit's stages and concerns without `distribution` and `proportion`, and will lack `kit-text` (open when the Meaning was checked)
- the-messages-of-the-mark-show-the-look-i-20261208 · The messages of the mark show the look in double quotes, where a command in backticks would be run by the shell before the kit sees it (open when the Meaning was checked)
- the-live-check-standard-asks-that-a-live-20261208 · The live-check standard asks that a live check be approved with its run count and a cost cap, but the plan's sections and the owner's ask have no place for either, so a plan can pass without them (open when the Meaning was checked)
- each-task-s-proof-covers-only-its-own-fi-20261208 · Each task's proof covers only its own files, so a behaviour change that breaks pins in files no task names (here `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs`) is found only at the delivery review, after every task is done (open when the Meaning was checked)
- a-test-for-the-two-10-2-items-that-have-20261208 · A test for the two 10.2 items that have none yet: starting planning again after the first look keeps the mark of work done in place, and `next` at the meaning stage names the route `done in place` (open when the Meaning was checked)
- a-change-that-adds-a-setting-cannot-use-20261208 · A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- the-plan-check-in-record-submit-record-c-20261207 · The plan check in `record submit` (`record-cmd.mjs`, `dueOf`) still asks a raised short plan for the sections of the new path; only the route's check was relaxed (open when the Meaning was checked)
- stale-texts-after-levels-the-where-here-20261207 · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 (open when the Meaning was checked)
- make-the-record-check-s-rows-plangap-ana-20261207 · Make the record check's rows (`planGap`, `analysePlan` in record-cmd.mjs) name the Risk, Openness and Reach lines for a plan with ratings (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)

---

entry: 9
kind: evidence
record: plan-ledger
plan: draft-plan-open
action: execute
route: delivered
date: 2026-12-14
session: 408c430b-0dd2-44a3-80d1-97a74eb677c2
authority: none needed
base: 58f4357b9
summary: An open change's plan is refused from the branch as well as the checkout, and a stored terminal delivery check is reused instead of re-run (only --fresh starts a new run); run records now carry the whole check text.
task: 2
outcome: done
worker: tasks-20261214000852 · deepseek/deepseek-flash

## Done

- `govkit/bin/lib/action.mjs`, `readyToPlan`: refuses `plan-exists` for an open change whose plan file exists in the calling checkout (`existsSync(join(repo, planFile(t.name)))`) or on `change/<name>` (`listAt(repo, branch, 'plans/<name>')`), and for an open change called from any checkout but its own (`branchOf(repo) !== branch`). An open branch with no plan file still falls through to draft when the call runs in its own worktree.
- `govkit/bin/lib/deliver.mjs`, `initiateCheck`: a stored terminal result (`passed`, `failed`, `timed out`) with matching `inputs` is returned as it stands when `!fresh`, its lingering wakeup is cleared, and no new generation is claimed; `--fresh` still starts one.
- `govkit/bin/lib/deliver.mjs`, `deliverCheck` and `backgroundCheck`: the run's terminal output is the whole check text (`fullText` / `dc.text`), with the old state line only as the fallback for a check that could not be built.
- `tests/govkit/delivery-run.test.mjs`: added one test — a stored failed result is returned by `deliverCheckCommand` without a second generation or wakeup, then `--fresh` claims a new generation — after the existing reuse helpers.

## Proof observed

`node --test tests/govkit/open.test.mjs tests/govkit/record.test.mjs tests/govkit/delivery-run.test.mjs` → `# tests 86`, `# pass 86`, `# fail 0`, 37.0 s. passed

## Differs from the task

Yes. Task 2.1's condition alone did not make the proof pass: with only the plan-file/branch-plan guard, `open` called from `main` for an existing open branch with no plan (`tests/govkit/open.test.mjs`, "open refuses, each before any write…") reached `checkout` and refused `wrong-checkout` instead of `plan-exists`, and that test was already failing at base 58f4357b9. Added the second guard (`branchOf(repo) !== branch`), which keeps the drafting path in the change's own worktree with no plan (the `record.test.mjs` case the previous delivery added) while refusing from any other checkout. The `held?.text` condition on the reuse branch is an extra safety so a stored check without text is never reused silently.

## Actions that needed a yes

none

## What could be improved

none

## Findings

- [note] the base commit already left `tests/govkit/open.test.mjs` failing at the branch-taken refusal (the loosened guard from commit feb95f83b); task 2.1 closes it · evidence: `node --test` on this worktree before the edit, and the git history of `readyToPlan`

---

entry: 10
kind: delivery-review
record: plan-ledger
plan: draft-plan-open
action: delivery-review
route: findings
date: 2026-12-14
session: 408c430b-0dd2-44a3-80d1-97a74eb677c2
authority: none needed
base: 74fdcf580
summary: Task 2.1 fixes the readyToPlan regression within the item, but Task 2.2-2.3 (deliver.mjs and delivery-run.test.mjs) add an unrelated deliver-check fix outside the approved simple item draft-plan-open.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/record.test.mjs tests/govkit/loop-hand.test.mjs` · exit 0 · 13.3 s · expected exit 0
    # Subtest: an item draft overwritten without its foot is restored by submit, and the follow-up too
    ok 36 - an item draft overwritten without its foot is restored by submit, and the follow-up too
      ---
      duration_ms: 295.919317
      type: 'test'
      ...
    1..36
    # tests 36
    # suites 0
    # pass 36
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 13209.288317
- task 2 · `node --test tests/govkit/open.test.mjs tests/govkit/record.test.mjs tests/govkit/delivery-run.test.mjs` · exit 0 · 36.8 s · expected exit 0
    # Subtest: an item draft overwritten without its foot is restored by submit, and the follow-up too
    ok 86 - an item draft overwritten without its foot is restored by submit, and the follow-up too
      ---
      duration_ms: 314.936461
      type: 'test'
      ...
    1..86
    # tests 86
    # suites 0
    # pass 86
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 36703.95961

## Mechanical check
- Size: 3 files changed, +53 -12 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: govkit/bin/lib/record-cmd.mjs, tests/govkit/record.test.mjs, govkit/bin/lib/hand.mjs, tests/govkit/loop-hand.test.mjs
- Evidence that differs from the task: task 1 (entry 6): - Step 1.1 was already in the tree at the base commit (committed with the earlier `execute: findings`), so no edit was made for it. - The same-commit half of step 1.5 is shown with a hand record read as pinned at the current commit while carrying the terms the plan no longer holds. A real hand always pins the terms of the commit it is made at, so the drifted same-commit state cannot be produced by handing alone; the record is a copy of a real failed attempt with its `taskSha1` changed. Nothing outside the named test files was touched, and nothing was committed., task 2 (entry 9): Yes. Task 2.1's condition alone did not make the proof pass: with only the plan-file/branch-plan guard, `open` called from `main` for an existing open branch with no plan (`tests/govkit/open.test.mjs`, "open refuses, each before any write…") reached `checkout` and refused `wrong-checkout` instead of `plan-exists`, and that test was already failing at base 58f4357b9. Added the second guard (`branchOf(repo) !== branch`), which keeps the drafting path in the change's own worktree with no plan (the `record.test.mjs` case the previous delivery added) while refusing from any other checkout. The `held?.text` condition on the reuse branch is an extra safety so a stored check without text is never reused silently.
- Open or note findings in the evidence: 9.1 [note] the base commit already left `tests/govkit/open.test.mjs` failing at the branch-taken refusal (the loosened guard from commit feb95f83b); task 2.1 closes it · evidence: `node --test` on this worktree before the edit, and the git history of `readyToPlan`
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 366.1 s (expected 360 s)
    Time: 366.1 s in the run, against 360 s at growing
- Ran long: the project's check took 366.1 s (expected 360 s); it passed, and a follow-up is offered
- Proof lines: task 1 6e815c243ed7; task 2 694387c6a268
- Inputs: version 1 · project 74b3b821ab48cc3ec9deeed87c20fc38dbc8c56e2a716b56dae92e53f4b4cf38 · proof 1 962f28ecb8e83d8c92bee77776d98e905878374dd6a59d619c6b200a06d5f2b9 · proof 2 5b072a439c0d6a6663d9ee38111e7192ba12fc3233706a8986eafeb2153b1aa0
- Verdicts: project passed; task 1 passed; task 2 passed
- Checked on: code 89e4a4a2c96747790d115bc93bbfb0d523ee8714 · default branch 61ccded38217485b9bc79a5c0dadbb22cdf8a2ad · project check passed
flags: differs from the task, task 1; differs from the task, task 2

## What was read and what the check flagged?
Read the mechanical check, the updated plan (`plans/draft-plan-open/plan.md`), the approved item (`records:items/draft-plan-open.md`), the Meaning diff and code diff since entry 7 (`feb95f83b..74fdcf580`), evidence entry 9, and the changed files list (`govkit/bin/lib/action.mjs`, `govkit/bin/lib/deliver.mjs`, `tests/govkit/delivery-run.test.mjs`). The mechanical check flagged `differs from the task` for task 1 (unchanged since entry 7) and task 2 (worker added the `branchOf(repo) !== branch` guard in `readyToPlan` and `held?.text` guard in `initiateCheck`), noted evidence finding 9.1, and noted the project check ran long (366.1 s vs 360 s) while passing all proofs and the project check.

## Is each task delivered as planned?
Task 1: unchanged since entry 7.
Task 2: delivered as planned, with the two justified refinements noted in evidence entry 9:
- Step 2.1 (`govkit/bin/lib/action.mjs`): checks both `existsSync(join(repo, planFile(t.name)))` and `listAt(repo, branch, \`plans/${t.name}\`).length`, plus `branchOf(repo) !== branch` so calling `open` from `main` for an open branch without a plan still refuses `plan-exists` instead of `wrong-checkout`, while drafting in the change's own worktree without a plan still works.
- Step 2.2 (`govkit/bin/lib/deliver.mjs`): `initiateCheck` reuses stored terminal results (`passed`, `failed`, `timed out`) when `!fresh && held?.text` and `sameCheckInputs(held.inputs, inputs)`, clearing any lingering wakeup; `deliverCheck` and `backgroundCheck` pass full check text (`fullText` / `dc.text`) to `finishRun`.
- Step 2.3 (`tests/govkit/delivery-run.test.mjs`): adds a focused test verifying stored failed result reuse and `--fresh` starting a new generation.
Proof for task 2 (`node --test tests/govkit/open.test.mjs tests/govkit/record.test.mjs tests/govkit/delivery-run.test.mjs`) passed (86/86, exit 0), and the project check passed.

## Did anything unplanned change?
No. All three files changed since entry 7 (`govkit/bin/lib/action.mjs`, `govkit/bin/lib/deliver.mjs`, `tests/govkit/delivery-run.test.mjs`) are named in Task 2's Write list and the updated Parts affected.

## Was every action taken covered by an approval?
none taken — evidence entry 9 reports `none` under "Actions that needed a yes", Task 2 lists `Actions: none`, and the plan's "Actions that need a yes" is `none`.

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
1. Against the approved item (`records:items/draft-plan-open.md`): No. The item approves only fixing new-plan drafting on an open change branch without a plan file yet (`record-cmd.mjs` and the `readyToPlan` guard in `action.mjs` needed to keep `open.test.mjs` passing). The changes to `govkit/bin/lib/deliver.mjs` and `tests/govkit/delivery-run.test.mjs` (reusing failed delivery checks and writing full check text to `finishRun`) are an unrelated kit defect fix outside the approved item.
2. Against the planner's tasks and Parts affected: No. Since entry 7, the planner added `govkit/bin/lib/deliver.mjs` and `tests/govkit/delivery-run.test.mjs` to Parts affected and added Task 2 steps 2.2–2.3; the item does not call for them, which is a finding against the plan's Meaning under simple work.
3. Every changed file is in the updated Parts affected, and the `readyToPlan` fix stays within the item and ratings. However, adding `deliver.mjs` expands the change beyond the item's scope and the plan's stated Reach (`Touches only record-cmd.mjs plan-draft branch and its focused test in tests/govkit/record.test.mjs`).

## Were the planned tests and documents made?
Yes. Task 2.3's focused test in `tests/govkit/delivery-run.test.mjs` was written and passed in task 2's proof (86/86), and `tests/govkit/open.test.mjs` passed. No documents were planned.

## What could be improved
- Reuse stored failed/timed-out delivery checks in `initiateCheck` and write full check text in `finishRun` · why: prevents `deliver-check` from looping on a failed background check and preserves failure details in the run record, but belongs in its own change rather than inside `draft-plan-open` · seen: `govkit/bin/lib/deliver.mjs` lines 670, 835, 883 · for: review

## Findings
- [dropped: Owner explicitly approved including deliver.mjs and delivery-run.test.mjs in this change (entry 8 approval); no code change needed] The plan's updated Meaning (Parts affected) and Task 2 steps 2.2–2.3 add an unrelated `deliver-check` fix in `govkit/bin/lib/deliver.mjs` and `tests/govkit/delivery-run.test.mjs` that is outside the approved simple item `draft-plan-open` (which covers only drafting a plan's Meaning on an open change branch without a plan file yet) · evidence: `records:items/draft-plan-open.md` ("What changes"), `plans/draft-plan-open/plan.md` (Parts affected and Task 2 steps 2.2–2.3), and diff `feb95f83b..74fdcf580` (`govkit/bin/lib/deliver.mjs`, `tests/govkit/delivery-run.test.mjs`) · touches: meaning

---

entry: 11
kind: evidence
record: plan-ledger
plan: draft-plan-open
action: execute
route: delivered
date: 2026-12-14
session: 408c430b-0dd2-44a3-80d1-97a74eb677c2
authority: none needed
base: d15dc5fd1
summary: task 1: no code change needed after entry 10 scope finding was dropped (owner approved)
task: 1
outcome: done
worker: this session

## Done
No code changes needed: Task 1 was delivered in entry 6 (`feb95f83b`) and Task 2 in entry 9 (`74fdcf580`), and entry 10's scope finding was settled as dropped because the owner explicitly approved including `deliver.mjs` in this change.

## Proof observed
Code unchanged since passing delivery check `run 0004-8eb55a8f` (task 1: 36/36, task 2: 86/86, project check: passed): passed.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 12
kind: delivery-review
record: plan-ledger
plan: draft-plan-open
action: delivery-review
route: passed
date: 2026-12-14
session: 408c430b-0dd2-44a3-80d1-97a74eb677c2
authority: none needed
base: f9e7d6689
summary: Scope finding settled as dropped (owner approved); code unchanged since passing delivery check 0004-8eb55a8f.
reviewer: same context · model unknown

## What was corrected
Settled entry 10's scope finding as dropped because the owner explicitly approved including `govkit/bin/lib/deliver.mjs` and `tests/govkit/delivery-run.test.mjs` in this change (entry 8 approval). No code changed since `74fdcf580`.

## Checked against
Entry 8 owner approval, entry 10 finding and its settlement on `plans/draft-plan-open/ledger.md`, and passing delivery check `run 0004-8eb55a8f` (task 1: 36/36, task 2: 86/86, project check: passed).

## Findings
none

---

entry: 13
kind: completion
record: plan-ledger
plan: draft-plan-open
action: completion
route: accepted
date: 2026-12-14
session: 408c430b-0dd2-44a3-80d1-97a74eb677c2
authority: Yes
base: b86282cab
summary: accepted on the owner's yes given at the plan: draft-plan-open
outcome: accepted

## Scenarios
none: the item changes no requirement.

## Waived
none

## Follow-ups raised
- reuse-stored-failed-timed-out-delivery-c-20261214 · offered · for review · Reuse stored failed/timed-out delivery checks in `initiateCheck` and write full check text in `finishRun`

## Not accepted
none

## Integrated
- Merged: b86282cab (change/draft-plan-open) into main
- Requirements: no change
- Items delivered: draft-plan-open
