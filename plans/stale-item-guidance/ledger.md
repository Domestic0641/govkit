# Plan ledger: stale-item-guidance

---

entry: 1
kind: approval
record: plan-ledger
plan: stale-item-guidance
action: planning
route: plan written
date: 2026-12-13
session: 7ee50523-af54-4f3b-929f-208738dbac43
authority: Yes
base: f79edbb25
summary: Stale-item refusal tells planners how to refresh in place
approved: what is wanted
checked: 2026-12-13T04:51:44.587Z
recorded: 2026-12-13T04:51:53.135Z

## Approved
What is wanted: the item stale-item-guidance, as shown below, on the simple path. The owner was not shown this plan; their yes is not an approval of its Meaning or its tasks, which the planner recorded under it with no second ask.
## Shown to the owner
### Ratings for what starts now

- Risk: low: Only changes error message wording in item-stale refusals and adds tests; reverting undoes all of it, tests show any mistake immediately, and no check or guard is weakened.
- Openness: low: One obvious answer: tell the planner to draft and submit the refreshed item and, at meaning stage, approve it with the plan.
- Reach: low: Touches only the item-stale refusal messages in govkit/bin/lib/action.mjs and their tests.

### Item 1 of 1: Stale-item refusal tells planners how to refresh in place

- Capability: planning (existing)
- Depends on: nothing

**Contributes to**

- planning: Gives planners accurate next-step guidance when refreshing a stale item during planning.
- Objective: Owner's time — stops planners from getting stuck or creating stray intake topics when an item goes stale.

**Why**

When a wanted item becomes stale after its change place exists, the refusal tells the planner to re-draft it and have the owner approve it, without mentioning submission or that approval happens with the plan. Planners then try an impossible intent route and work around session ownership.

**What changes**

- When a stale item blocks plan drafting or checking, the refusal tells the planner to draft and submit the refreshed item.
- At the meaning stage (when the change place already exists), the refusal states that the refreshed item is approved with the plan rather than through a separate intent-approval route.
- At the intent stage (before the change place exists), the refusal still directs the planner to draft, submit, and have the owner approve the item.
- Automated tests verify the stale-item refusal guidance at both intent and meaning stages.

**Why this is the least that does it**

Only the stale-item refusal messages and their tests change; a smaller edit that omitted submitting the draft or distinguishing the meaning stage would still leave planners stuck on `not-at-intent`.

**You will see**

- Running plan drafting on a stale item at the meaning stage prints the draft-and-submit command and explains that approval happens with the plan.
- The affected unit tests pass.

**Not included**

- Changing how staleness is detected or how `intent.overlay` works.
- Changing session ownership rules or cleaning up existing stray drafts.

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach low (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Stale-item refusal tells planners how to refresh in place (stale-item-guidance).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Build `stale-item-guidance` immediately as simple work. It depends on nothing, and the owner asked to build it now.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## What changed
first approval
## Follow-ups read
- catch-plan-tasks-that-hand-edit-requirem-20261212 · Catch plan tasks that hand-edit requirements applied by completion (open when the Meaning was checked)
- allow-a-plan-revision-to-cite-paths-alre-20261212 · Allow a plan revision to cite paths already removed by completed tasks (open when the Meaning was checked)
- parseparts-in-govkit-bin-lib-plan-mjs-tr-20261210 · parseParts in govkit/bin/lib/plan.mjs treats backticked CLI commands in Parts affected as repository folder paths (open when the Meaning was checked)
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
plan: stale-item-guidance
action: execute
route: delivered
date: 2026-12-13
session: 7ee50523-af54-4f3b-929f-208738dbac43
authority: none needed
base: 6bde3bfec
summary: task 1: Update item-stale refusal guidance and verify both stages
task: 1
outcome: done
worker: tasks-20261213045212

## Done
- `govkit/bin/lib/action.mjs`: added helper `staleItemMessage` that includes both `govkit draft <name> item <id>` and `govkit record submit <name> item --id <id>`, and distinguishes `stage === 'intent'` (owner approves against current requirements) from meaning/open stages (approved with the plan rather than through a separate intent-approval route); used it in both `checkPlanWritten` and `readyToPlan`.
- `tests/govkit/open.test.mjs`: updated the intent-stage and open-stage `item-stale` assertions to verify the draft-and-submit commands and stage-specific approval guidance.

## Proof observed
Ran `node --test tests/govkit/open.test.mjs`: 33 tests, 33 passed, 0 failed (exit code 0). passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none
