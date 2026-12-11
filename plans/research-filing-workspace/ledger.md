# Plan ledger: research-filing-workspace

---

entry: 1
kind: approval
record: plan-ledger
plan: research-filing-workspace
action: planning
route: plan written
date: 2026-12-11
session: c95ca915-ac26-4b4a-ab13-51d51ab84cac
authority: Yes
base: 13ff716d5
summary: File research in the planner’s change workspace
approved: what is wanted
checked: 2026-12-11T04:15:58.326Z
recorded: 2026-12-11T04:16:06.827Z

## Approved
What is wanted: the item research-filing-workspace, as shown below, on the simple path. The owner was not shown this plan; their yes is not an approval of its Meaning or its tasks, which the planner recorded under it with no second ask.
## Shown to the owner
### Ratings for what starts now

- Risk: low: Localized checkout lookup repair, preserving the matching-action guard; test with isolated drafts.
- Openness: low: The hand-over must use the same started action location as planning; no new behavior to choose.
- Reach: low: One local hand-over lookup and a targeted regression test.

### Item 1 of 1: File research in the planner’s change workspace

- Capability: sessions (existing)
- Depends on: nothing

**Contributes to**

- sessions: returns research to the change workspace where its planner is already working.
- Objective: Owner's time — prevents planning from getting stuck waiting for a report that already arrived.

**Why**

Before a plan is approved, Govkit can reject a valid worker report because it looks for the planning record in the main checkout rather than the change workspace. Restarting planning does not fix this.

**What changes**

- A valid research report for a change whose planner has started work before plan approval is taken into that change's planning drafts.
- Research started from the main checkout before a change exists continues to file as before.
- Filing still refuses a report if the matching action really is not started.

**Why this is the least that does it**

Correct where Govkit looks for the started action without changing how workers launch or which reports it accepts.

**You will see**

- A targeted regression check shows a finished report being taken into the change workspace before plan approval, without restarting planning.

**Not included**

- Changing session placement, relaxing report validation, or editing the blocked change's drafts manually.

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach low (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, File research in the planner’s change workspace (research-filing-workspace).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Fix report filing first, then return to the blocked finished-conversation change. This fix has no dependencies.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## What changed
first approval
## Follow-ups read
- the-thrown-error-for-a-refused-start-rea-20261209 · The thrown error for a refused start reads "Error: Error: Model … not found" when printed with its type, since Paseo's own line already begins `Error:` (open when the Meaning was checked)
- the-start-of-a-delivery-review-runs-ever-20261209 · The start of a delivery review runs every task's proof and the project's check inside one command, for half an hour on a large change, and nothing wakes the session when it ends, so the work stands still until the owner asks (open when the Meaning was checked)
- tests-govkit-move-from-old-kit-test-mjs-20261209 · tests/govkit/move-from-old-kit.test.mjs fails under GOVKIT_LAUNCHER=none (open when the Meaning was checked)
- when-govkit-open-and-the-route-that-star-20261208 · When `govkit open` and the route that starts the plan reviewer run for one change, Paseo ends up with two workspaces for the change's worktree (open when the Meaning was checked)
- the-kit-omits-the-background-mark-so-a-w-20261208 · The kit omits the background mark, so a worker inherits it from its planner and is hidden when the planner runs in a hidden workspace; the kit could say so at the hand-over or set the mark explicitly (open when the Meaning was checked)
- status-shows-whole-minutes-only-a-hand-o-20261208 · Status shows whole minutes only; a hand-over filed by another session's takeover is not marked in the status list (open when the Meaning was checked)
- govkit-design-md-what-the-kit-does-not-g-20261208 · `govkit/design.md`, "What the kit does not guarantee", still says "The mechanics of sessions … Commands own them" beside a new capability named `sessions`; the line is true of the mechanics, but a reader may take it to mean that nothing about sessions is guaranteed (open when the Meaning was checked)
- ask-paseo-s-makers-for-a-finish-notice-o-20261208 · Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools (open when the Meaning was checked)
- a-service-call-that-fails-with-no-error-20261208 · A service call that fails with no error code (Node's "bad port") is read as an uncertain start, not as "nothing was made", so the hand-over is recorded failed and the planner went to `blocked` (open when the Meaning was checked)
- a-research-worker-s-valid-result-is-refu-20261208 · A research worker's valid result is refused as not-started by govkit next after planning was started again (open when the Meaning was checked)
- a-planner-whose-change-was-withdrawn-is-20261208 · A planner whose change was withdrawn is renamed too (for example `withdrawn (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)
- a-later-kit-command-closes-the-workspace-20261208 · A later kit command closes the workspace of a change whose planner is named done and whose turn is over, so the owner closes nothing by hand (open when the Meaning was checked)

---

entry: 2
kind: evidence
record: plan-ledger
plan: research-filing-workspace
action: execute
route: delivered
date: 2026-12-11
session: c95ca915-ac26-4b4a-ab13-51d51ab84cac
authority: none needed
base: 4f8c05697
summary: Correct research return lookup at meaning stage and cover filing and refusal
task: 1
outcome: done
worker: tasks-20261211041621 · openai-codex/gpt-6.1-terra

## Done
Updated `govkit/bin/lib/hand.mjs` to locate drafts in the change worktree at meaning and open, retaining the matching-action guard. Added a meaning-stage research return regression in `tests/govkit/hand-return.test.mjs`, including refusal for a mismatched action.

## Proof observed
`node --test tests/govkit/hand-return.test.mjs`: 29 tests passed, 0 failed; passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 3
kind: delivery-review
record: plan-ledger
plan: research-filing-workspace
action: delivery-review
route: passed
date: 2026-12-11
session: c95ca915-ac26-4b4a-ab13-51d51ab84cac
authority: none needed
base: d286d33b4
summary: Meaning-stage research filing fix and regression test delivered as planned with no findings
reviewer: same context · model unknown

## Proofs run
- task 1 · `node --test tests/govkit/hand-return.test.mjs` · exit 0 · 24.1 s
    # Subtest: research returned at meaning is filed in the started change workspace, and a mismatched action is refused
    ok 29 - research returned at meaning is filed in the started change workspace, and a mismatched action is refused
      ---
      duration_ms: 1081.727655
      type: 'test'
      ...
    1..29
    # tests 29
    # suites 0
    # pass 29
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 24023.439673

## Mechanical check
- Reused: the code is unchanged since the check at d286d33b4; not run again: the proofs of task 1 and the project's check (--fresh runs everything again).
- Size: 2 files changed, +23 -5 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: none
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 246.4 s (expected 180 s)
    Time: 246.4 s in the run, against 180 s at growing; 874 tests
    Test files over 60 s: tests/govkit/action-corrections.test.mjs 65 s in the run (old); tests/govkit/complete-merge.test.mjs 102.1 s in the run (old); tests/govkit/hand-packets.test.mjs 67.9 s in the run (old)
- Proof lines: task 1 b0985996f8d8
- Checked on: code dff426def4df89fcc78be0db71ea36f26db99d95 · default branch 13ff716d57eb8e31ea6942df92e3ec1568219e64 · project check passed
flags: none

## What was read and what the check flagged?
Read the mechanical check (reused from d286d33b4), the plan, the item `research-filing-workspace`, task 1's evidence entry, and the full git diff (`4f8c05697..d286d33b4`) for `govkit/bin/lib/hand.mjs` and `tests/govkit/hand-return.test.mjs`. The mechanical check flagged nothing (`flags: none`); task 1's proof passed (29/29 tests in 24.1 s) and the project check passed (874 tests in 246.4 s).

## Is each task delivered as planned?
Yes. Task 1 updated `draftsOf` in `govkit/bin/lib/hand.mjs` so that `stageOf(repo, t) !== 'intent'` resolves to the change's worktree while preserving the matching-action `live` guard and primary-checkout lookup for `intent`, and added the meaning-stage regression test in `tests/govkit/hand-return.test.mjs` covering both filing without restarting planning and `not-started` refusal on a mismatched action. The mechanical check shows task 1's proof passed (`node --test tests/govkit/hand-return.test.mjs`, 29 passed, 0 failed).

## Did anything unplanned change?
No. Only `govkit/bin/lib/hand.mjs` and `tests/govkit/hand-return.test.mjs` changed (+23 -5 lines), both named in task 1 and Parts affected.

## Was every action taken covered by an approval?
None taken. Task 1's evidence reports `Actions that needed a yes: none`, matching the task's `Actions: none` and the plan's `Actions that need a yes: none`.

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
1. Item: the result changes only where `draftsOf` looks for started drafts at `meaning` and adds the targeted regression test, staying clear of everything in Not included (no session placement change, no relaxed report validation, no manual draft edits).
2. Plan: Parts affected and task 1 stay strictly inside the item.
3. Files, ratings and requirements: only the two listed files changed; risk, openness and reach remain low; no unnamed requirement of `sessions` or any other capability is made untrue.

## Were the planned tests and documents made?
Yes. The planned regression test in `tests/govkit/hand-return.test.mjs` was written and passed (1.08 s, isolated via `inRepo` and `toMeaning`, cleans up via the file's harness). No documents were planned.

## What could be improved
none

## Findings
none

---

entry: 4
kind: completion
record: plan-ledger
plan: research-filing-workspace
action: completion
route: accepted
date: 2026-12-11
session: c95ca915-ac26-4b4a-ab13-51d51ab84cac
authority: Yes
base: eb3ceb08c
summary: accepted on the owner's yes to what is wanted: research-filing-workspace
outcome: accepted

## Scenarios
none: the item changes no requirement.

## Waived
none

## Follow-ups raised
- the-project-s-check-ran-long-in-plan-res-20261211 · offered · for review · the project's check ran long in plan research-filing-workspace: 246.4 s, expected 180 s

## Not accepted
none

## Integrated
- Merged: eb3ceb08c (change/research-filing-workspace) into main
- Requirements: no change
- Items delivered: research-filing-workspace
