# Plan ledger: completion-item-blob

---

entry: 1
kind: approval
record: plan-ledger
plan: completion-item-blob
action: planning
route: plan written
date: 2026-12-17
session: bba08d01-7922-4a37-9c7a-f9541b2e92bd
authority: Yes , and skip review , execute in context, and then go right to checks and complete
base: 667875bca
summary: Accept reviewed item revisions at completion
approved: what is wanted
checked: 2026-12-17T04:23:21.327Z
recorded: 2026-12-17T04:23:36.486Z


## Approved
What is wanted: the item completion-item-blob, as shown below, on the simple path. The owner was not shown this plan; their yes is not an approval of its Meaning or its tasks, which the planner recorded under it with no second ask.
## Shown to the owner
### Ratings for what starts now

- Risk: low: Pure bug fix restoring parity with checkReviewedPlan; still refuses any item change after plan approved.
- Openness: low: Exact 2-line pattern already exists in plan-state.mjs.
- Reach: low: Touches only complete.mjs and one regression test in complete-merge.test.mjs.

### Item 1 of 1: Accept reviewed item revisions at completion

- Capability: completion (existing)
- Depends on: nothing

**Contributes to**

- completion: Aligns completion's item-change check with execute and delivery review so an approved, reviewed item revision can be accepted and merged.
- Objective: Outcome and Owner's time — unblocks accepting completed review-first changes without redundant plan re-review cycles.

**Why**

When a review-first change revises its item before review and commits that reviewed revision at plan approval, completion still compares against the pre-approval item version and falsely refuses with plan-moved.

**What changes**

- Completion checks whether an item changed since the owner approved the plan's reviewed item version, matching what execute and delivery review already check.
- Any item change made after plan approval (or after review when no later plan approval recorded item versions) is still refused at completion.
- A dropped item is still refused at completion.

**Why this is the least that does it**

Only completion's item-version lookup differs from the rest of the lifecycle; fixing that single check unblocks review-first completion without altering any other gate.

**You will see**

- A review-first change whose item was revised before review and committed on plan approval passes completion's check and merges on acceptance, while an item edited after plan approval is still refused.

**Not included**

- Changing how plan reviews record item drafts or how execute and delivery review check them.
- Any other completion follow-ups or workflow changes.

### Follow-ups

These follow-ups are settled in this same ask: say keep, merge or drop for any you want settled now.

What I propose for the others:

- when-main-moves-while-the-project-s-chec-20261209: left (done-in-place check reuse, unrelated)
- the-route-not-accepted-wrote-none-under-20261209: left (not-accepted route bug, unrelated)
- the-ask-to-accept-a-change-is-written-by-20261209: left (completion ask recording, unrelated)
- a-route-done-in-place-that-is-killed-dur-20261209: left (killed done-in-place recovery, unrelated)
- completion-s-record-can-say-follow-ups-r-20261207: left (follow-ups raised line, unrelated)
- a-host-level-publication-setting-that-pr-20261207: left (host publication setting, unrelated)

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach low (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Accept reviewed item revisions at completion (completion-item-blob).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Plan, build through a worker, verify, and merge completion-item-blob on the simple path, then immediately complete and merge slim-ceremony-and-triage.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## What changed
first approval
## Follow-ups read
- when-main-moves-while-the-project-s-chec-20261209 · When main moves while the project's check runs, done in place throws away a passing check and runs the whole suite again, though the new main only touched other files (open when the Meaning was checked)
- the-route-not-accepted-wrote-none-under-20261209 · The route 'not accepted' wrote 'none' under Not accepted, dropping the [open] reason written in the completion draft, so the owner's reason is no finding (open when the Meaning was checked)
- the-ask-to-accept-a-change-is-written-by-20261209 · The ask to accept a change is written by the agent and its text is recorded nowhere, unlike the asks about what is wanted and on the plan (open when the Meaning was checked)
- a-route-done-in-place-that-is-killed-dur-20261209 · A route done in place that is killed during its check leaves its commit on the change's branch; govkit next then says a rating was raised and sends the work to a plan review, and the route refuses not-in-place (open when the Meaning was checked)
- completion-s-record-can-say-follow-ups-r-20261207 · Completion's record can say 'Follow-ups raised: none' when the change raised one, and a follow-up named to the owner can be missing from the list (open when the Meaning was checked)
- a-host-level-publication-setting-that-pr-20261207 · A host-level publication setting that projects inherit, so each project need not set its own (open when the Meaning was checked)

---

entry: 2
kind: evidence
record: plan-ledger
plan: completion-item-blob
action: execute
route: delivered
date: 2026-12-17
session: bba08d01-7922-4a37-9c7a-f9541b2e92bd
authority: none needed
base: b2ec67c7e
summary: Aligned completion's item-version lookup with plan-state and added the review-first item-revision regression test.
task: 1
outcome: done
worker: tasks-20261217042444 · gemini-4-hydrogen

## Done
- `govkit/bin/lib/complete.mjs`: in `acceptedRun`, resolved `itemsAt` from the latest `Govkit-Route: plan approved` commit after `reviewed` that records `items` (falling back to `reviewed`) and passed `itemsAt` to `itemsMoved` and `itemsDropped`.
- `tests/govkit/complete-merge.test.mjs`: added a regression test for a review-first plan whose item is revised before review and committed at `plan approved`, verifying it failed with `plan-moved` before the fix, passes after the fix, and still refuses with `plan-moved` when the item is edited after `plan approved`.

## Proof observed
- Command: `node --test tests/govkit/complete-merge.test.mjs`
- Expected: exits 0 with the new review-first item-revision regression test passing.
- Observed: exited 0 with 29/29 tests passing, including `review-first plan with an item revised before review and committed at plan approved completes, and still refuses with plan-moved if edited after plan approved` (6455.90ms) — passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none
