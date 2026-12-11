# Plan ledger: review-first-plan-commits

---

entry: 1
kind: approval
record: plan-ledger
plan: review-first-plan-commits
action: planning
route: plan written
date: 2026-12-11
session: 01a2653a-60f8-7576-9cad-b731630bb474
authority: Yes use solmlow for planning , sol medium for review and terra medium for execution
base: de8ab7657
summary: Let the planning card drive planner handoffs
approved: what is wanted
checked: 2026-12-11T13:11:41.536Z
recorded: 2026-12-11T13:11:48.672Z

## Approved
What is wanted: the item review-first-plan-commits, as shown below, on the simple path. The owner was not shown this plan; their yes is not an approval of its Meaning or its tasks, which the planner recorded under it with no second ask.
## Shown to the owner
### Ratings for what starts now

- Risk: low: Reversible wording fix, checked at the outgoing prompt; no guard changes.
- Openness: low: The owner named the card as the source of stops and routes.
- Reach: middle: One handoff path and its focused checks.

### Item 1 of 1: Let the planning card drive planner handoffs

- Capability: sessions (existing)
- Depends on: nothing

**Contributes to**

- sessions: starts the planner with consistent instructions.
- Objective: Owner's time: avoids an unnecessary approval stop.

**Why**

The handoff wrongly says nothing can be committed before plan approval, causing a review-first planner to stop and ask for permission it does not need.

**What changes**

- The receiving planner reads the brief and runs the command that shows the planning card.
- The brief carries scope and explicit owner restrictions; the card gives the stops and routes.
- Review-first work can record the draft and review before the approval ask, but implementation still waits for the owner's yes.

**Why this is the least that does it**

Remove competing workflow instructions rather than maintain another description of each path.

**You will see**

- A focused check of the outgoing planner handoff.

**Not included**

- Changes to approval or review rules, or to notices outside the handoff.

Planner: when you say yes, it starts on the normal-planner (pi · openai-codex/gpt-6.2-sol · low), picked by the ratings: openness low, reach middle (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Let the planning card drive planner handoffs (review-first-plan-commits).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Plan this item now; it has no dependencies.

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
plan: review-first-plan-commits
action: execute
route: delivered
date: 2026-12-11
session: 01a2653a-60f8-7576-9cad-b731630bb474
authority: none needed
base: 270042e81
summary: Deferred planner workflow instructions to the planning card.
task: 1
outcome: done
worker: tasks-20261211131157 · openai-codex/gpt-5.6-terra

## Done
Removed generated planner-brief route and commit instructions in `govkit/bin/lib/hand.mjs`, leaving the planner to read the brief and start the planning card. Updated the focused fake-launcher assertions in `tests/govkit/hand-packets.test.mjs` to preserve scope, owner words, Phase 1 ratings and the planning-card command without pinning replacement workflow prose.

## Proof observed
`node --test --test-name-pattern='planner: (at the yes|simple work gets)' tests/govkit/hand-packets.test.mjs` passed both outgoing-handoff cases without starting real sessions: passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none
