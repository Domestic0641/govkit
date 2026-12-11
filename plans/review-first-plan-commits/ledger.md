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

---

entry: 3
kind: delivery-review
record: plan-ledger
plan: review-first-plan-commits
action: delivery-review
route: findings
date: 2026-12-11
session: 01a2653a-60f8-7576-9cad-b731630bb474
authority: none needed
base: 1e57e6a5e
summary: The planner handoff matches the approved item and its checks passed; the changed test file exceeded its time limit.
reviewer: independent · openai-codex/gpt-6.2-sol

## Proofs run
- task 1 · `node --test --test-name-pattern='planner: (at the yes|simple work gets)' tests/govkit/hand-packets.test.mjs` · exit 0 · 2.8 s
    # Subtest: planner: simple work gets its place and its planner at the yes to its item, told that yes covers the plan; a host that cannot start a session carries on as today; intent approved starts nothing
    ok 2 - planner: simple work gets its place and its planner at the yes to its item, told that yes covers the plan; a host that cannot start a session carries on as today; intent approved starts nothing
      ---
      duration_ms: 1697.846432
      type: 'test'
      ...
    1..2
    # tests 2
    # suites 0
    # pass 2
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2788.657925

## Mechanical check
- Size: 2 files changed, +8 -7 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: none
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 266.3 s (expected 180 s)
    Time: 266.3 s in the run, against 180 s at growing; 874 tests
    Test files over 60 s: tests/govkit/action-corrections.test.mjs 66.8 s in the run (old); tests/govkit/complete-clones-and-checks.test.mjs 63.8 s in the run (old); tests/govkit/complete-merge.test.mjs 117.6 s in the run (old); tests/govkit/hand-packets.test.mjs 71.4 s in the run (changed)
- Ran long: the project's check took 266.3 s (expected 180 s); it passed, and a follow-up is offered
- Proof lines: task 1 54df608b59f8
- Checked on: code d8a3ad2cd80cb898b4458074c8c04dfb1330c592 · default branch de8ab76575f1bdcacd9868770c8c8f302730a6d1 · project check passed
flags: none

## What was read and what the check flagged?
Read the approved item, plan, evidence, ledger, mechanical check and changed-file list against the delivery diff. Both delivery files match the checked code. The recorded proof passed both cases in 2.8 s; all 874 tests passed in 266.3 s against 180 s expected. Three unchanged files and one changed file exceeded the 60 s per-file limit. The draft flags the changed file. No tests were rerun.

## Is each task delivered as planned?
The handoff task keeps the item, owner words, Phase 1 ratings and workspace boundary, and tells the receiver to read the brief and run `govkit start planning`. It removes the duplicated route prose and blanket commit restriction, leaving the supplied-brief path untouched. The fake launcher captures the actual outgoing message in both cases. The mechanical proof passed both, and the new review-first assertion would reject the old blanket wording.

## Did anything unplanned change?
No. Both delivery files are in the task. The only other change in the delivery range is the ledger append recording the task and its proof.

## Was every action taken covered by an approval?
None taken. The evidence reports none, matching the task and plan action lists. The ledger has no later yes granting an additional action, and the recorded focused checks use the fake launcher.

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
Yes. The generated brief carries the approved scope and recorded owner words, but gets stops and routes from the planning card. Removing the misleading sentence no longer implies that review-first recording has to wait for approval; implementation still waits for the applicable yes because the approval and review guards are unchanged. Other notices and supplied briefs are unchanged. The task and both listed parts stay inside the item. The change remains low risk, low openness and middle reach; no existing requirement is made untrue.

## Were the planned tests and documents made?
Both planned fake-launcher checks were updated and passed in the recorded proof. They reuse the launch boundary without starting real sessions or adding fixtures, check the carried inputs and runnable command without pinning replacement prose, and catch the old blanket ban. The assertions and code are first recorded in the same commit rather than tests first. The changed file exceeds its time limit, as recorded below. No separate document was planned; the generated brief points its reader to the card.

Scenario evidence is not applicable: no requirement or scenario changed, no Delivered text was proposed and no owner verification was planned. The recorded proof covers the outgoing prompt on both paths.

## What could be improved
None additional. The mechanical check already offers a follow-up for the overall runtime; the changed file over budget is a finding on this delivery.

## Findings
- [accepted] the test file `tests/govkit/hand-packets.test.mjs` is changed and took 71.4 s in the run, over its 60 s limit: trim it, or let it stand and the owner allows it at acceptance · evidence: the project check in the mechanical check · touches: delivery · why: Yes
- [note] The planned regression assertions and implementation were first committed together rather than recording the assertions first; inspection still shows the review-first assertion rejects the old handoff · evidence: the delivered commit (1e57e6a5e) and its parent (270042e81).

---

entry: 4
kind: plan-review
record: plan-ledger
plan: review-first-plan-commits
action: plan-review
route: findings
date: 2026-12-11
session: 01a2653a-60f8-7576-9cad-b731630bb474
authority: none needed
base: 275e9d6e9
summary: The handoff task matches the item; the reviewed-plan ask must show what was built and what the one-time exception would allow.
reviewer: independent · openai-codex/gpt-6.2-sol
level: review
meaning-unchanged: yes

## Read
At `275e9d6e9`, read the sessions purpose and requirements, wanted item and its two source follow-ups, current plan (ratings, parts, scope and tasks), original plan and delivery ledger, and recorded timing. Cross-checked the planning card, ratings and testing rules, plan template, generated and supplied brief paths, fake-launcher checks, project check settings, and reviewed-plan approval rendering. The item was approved; the plan was not. The rating change did not change the task or scope.

## Do the tasks carry the whole meaning and nothing more?
Yes. The one bounded worker task names both affected files, which exist, and accounts for both paths: preserve the item, owner words, ratings and workspace; direct the planner to the card; remove the conflicting workflow prose. Both changed code/test files are listed; the ledger and timings are governance records, not extra task surfaces. A worker can follow the steps from the repository. The filtered proof selects two existing checks, captures the actual outgoing prompt at the fake launcher, would reject the old ban and does not start real sessions. The ledger records 2.8 s for both. No tests run in this review.

## Are the Tests and Documentation sections sound?
No separate blocks were due for the original simple plan, and `checkPlanWritten` explicitly permits the raised short plan to remain short. The task nevertheless explains the two regression checks and the least-cost faithful launch boundary: use existing fixtures and test the command and carried inputs, not replacement prose. No separate documentation is needed: the receiving planner is the reader of the brief, and the card remains the workflow reference. The measured 71.4 s for the whole changed file in the everyday check is distinct from the focused proof and is not a new budget; it needs the recorded one-time exception at acceptance. The prior delivery review already notes that the assertions and implementation were first committed together rather than recording the assertions first.

## Are the stated risks true, and what was left out?
The brief-only edit is reversible, and the boundary checks would notice the old wording or missing inputs. The planning card really does distinguish committing a draft for independent review from approval to build; the diff changes neither guards nor supplied briefs. The measured file overrun is real (`govkit.yaml` sets 60 s); the recorded exception changes no check, lane or limit. The short plan omits the risk specific to this late raise: the ordinary approval rendering has no executive-summary content to show for this plan and describes building as next, though the delivery and check were already recorded. That can make the owner unclear about what their yes covers. See the finding.

## Can the tasks deliver the meaning and serve the purposes?
Yes. The task removes the conflicting source rather than teach a second procedure, avoiding a needless owner stop without widening scope. Its changes leave launch, ownership, workspaces, titles, failure reporting, review and other session behaviour intact; no sessions requirement changes. In particular, recording a plan can still start its required fresh reviewer, and the card still controls when implementation may begin. Notices to the sending session are expressly excluded.

## Is the plan's level right?
Risk: the wording edit alone is low (easy to undo and directly checked, with guards untouched); middle stands on the owner's recorded word after the measured overrun. Nothing supports a higher rating. Openness: low; the request itself names the card as the workflow source, so there is no unresolved design choice. Reach: middle; the generated handoff is used by both planning paths and has one test file changed, with no wider workflow changes. The raised ratings call for a fresh review then approval of the reviewed plan before more is built, followed by acceptance. The original item's yes covered the initial simple-path build, not approval of this plan.

## What could be improved
- Correct the separate branch-created notices that still say no commit precedes plan approval · why: on review-first work the notice can repeat the same misleading claim to the handing session even when the receiving planner's brief is correct; those notices are outside this item · seen: `govkit/bin/lib/action.mjs` (place made at approval), `govkit/bin/lib/hand.mjs` (place made for a wanted item) · for: sessions

## Findings
- [corrected] The reviewed-plan ask does not show the actual handoff change and implies implementation is next even though it is already delivered. Put a concise account in the plan for the owner: what the handoff now does, what stays unchanged, what already ran under the simple-path approval, and that the measured exception is for this file on this change only and still goes to acceptance. Make clear no further implementation is planned · evidence: `plans/review-first-plan-commits/plan.md` has no Executive summary; `govkit/bin/lib/plan.mjs` (`planHow`, `reviewedShown`) uses that summary and the standard future-build language; delivery and timing are already recorded in `plans/review-first-plan-commits/ledger.md` · touches: meaning · why: Added the delivered scope, unchanged boundaries, observed checks and one-time exception to the owner-facing summary; no new implementation.
