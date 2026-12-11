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
