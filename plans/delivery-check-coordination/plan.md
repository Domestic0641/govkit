# Plan: delivery-check-coordination

Items: delivery-check-coordination
Risk: high: A stale or forged check pass can silently clear delivery or a merge for hosted projects; a wrongly widened worker boundary can authorize unintended edits.
Openness: middle: There are a few workable choices for precise folder authority and for carrying a terminal check into review and merge; the owner’s outcome is already fixed.
Reach: high: The parts list spans plan validation, hand-over, the execution boundary, check lifecycle, review admission and verdict, and completion coverage used across governed deliveries.

## Executive summary
- Run the mechanical check once for unchanged relevant inputs, and choose or launch a fresh reviewer only when its packet can include the completed current result and all doubts.
- Report whether the background check is running, stopped or still uncertain, and retry cleanup once its stop is known.
- Reuse only verified evidence, avoid running work the project check already proves, and keep the timing and exact file attribution that justify the result.
- Keep a passing independent review through a hold and release when nothing reviewed has changed.
- Keep exact-file writes as the default and allow a subtree only where the approved task expressly names it as writable.

## Parts affected
- `govkit/bin/lib/deliver.mjs`: shared check admission and adoption, scoped proof reuse, exact file attribution and snapshot timings · used by: explicit checks, delivery review and verification evidence.
- `govkit/bin/lib/verification-run.mjs`: process references, terminal evidence, recovery, wake-ups and deferred cleanup · used by: check commands, status, review and completion.
- `govkit/bin/lib/action.mjs`: current evidence and reviewer gates, hold and release continuity, eligible red baselines and route filing · used by: delivery starts and verdicts.
- `govkit/bin/lib/hand.mjs`: gate manual reviewer hands and packet production; preserve and show the approved write boundary · used by: fresh reviewers and task workers.
- `govkit/bin/lib/loop.mjs`: use the same path rule for the approved write scope, without reopening worker lifecycle · used by: loop scope and return checks.
- `govkit/bin/lib/plan.mjs`: validate explicit folder syntax and the files named in steps against the authorized boundary · used by: planning and plan review.
- `govkit/bin/lib/complete.mjs`: retry deferred check cleanup and use only current trustworthy project-check evidence at acceptance · used by: completion and withdrawal.
- `govkit/bin/lib/integrate.mjs`: retain the separate candidate merge guard, sharing trustworthy coverage only when the candidate inputs actually match · used by: acceptance and merge.
- `govkit/bin/lib/launch.mjs`: reuse the host process-reference and wake-up primitives where the check adapters need them · used by: background status, bounded stop and notices.
- `govkit/bin/lib/test-times.mjs`: preserve or recover validated per-file timings from current run evidence without inventing rows · used by: delivery ledger and timing report.
- `govkit/docs/action-command.md`: explain snapshot checks, the completed result and exact versus explicit-folder write scope · used by: command users.
- `tests/govkit/`: focused regressions across delivery runs and verdicts, reviewer hands and packets, plan and loop scope, process recovery, timing and merge coverage · used by: task proof and independent delivery review.
- Evidence read: `plans/execution-loop-fixes/ledger.md`, Phase 1 records and wanted item, the wait-for-check and explicit-folder follow-ups, the repeated-check incident and current-commit inventory. The independent loop review (entry 11) had a running packet and later read the terminal failure; the passing re-check (entry 27) cites a different run against corrected code. The process-reference mismatch explains why active versus stopped can be uncertain; that inference is distinct from the packet incident. The separate completion preflight exercises the merge candidate; its run time and exact reuse disposition are not recorded in that ledger.

## Actions that need a yes
- One local test-only checkpoint after plan review and before runtime changes on `change/delivery-check-coordination`, committed by the planner from the reviewed worker-written tests only, so independent review can see the original regression tests predate the fix. No worker commits, history rewriting or push.

## What changes where
| Part | Where | What changes |
|---|---|---|
| One current check | Manual check, delivery start, route and direct reviewer hand | Attach to a current in-flight check or take its authenticated terminal result; do not select or start a fresh reviewer from pending or uncertain evidence. Prove one actual check across repeated unchanged requests and inspect the completed result, run identity and doubts in the launched packet. A current terminal failure may be reviewed as a failure, never as success. The same proof covers the later early-packet follow-up. |
| Current evidence | Delivery, hold and release, and completion coverage | Match the effective snapshot, trusted default base and settings, checker identity, proof terms and covered scope; validate the recorded result itself. Changed inputs invalidate affected evidence; unknown inputs, unclear status or untrustworthy results cannot admit a packet as current or clear a verdict. Hold and release alone do not invalidate a passing review; show that a substantive change does. Check the actual candidate at merge when it differs; a narrowed result is not a full pass for a different scope. |
| Background lifecycle | Status, timeout, notices and cleanup | Check launch, state and stop share one process reference. Prove running, completed and stopped states with a controlled child; exercise invalid, permission-denied, lost and uncertain references without calling them stopped or killing a process not proved to belong to the run. Check-specific wake-ups follow observed durations and the configured limits; terminal cleanup removes the wake-up and retries any deferred run cleanup without removing possibly live storage. |
| Scope and cost | Snapshot proofs and project check | Reuse independent proof of the same command and inputs, or exact equivalent project-check evidence with the same selection and expected result. Credit full paths only, exclude incomplete outcomes, and retain deliberate pre-implementation red evidence only with its original terms, provenance and independently proven final behavior. Preserve same-run per-file timings through reuse; absent or untrusted timings remain unknown. Narrow the project check only on trustworthy coverage demonstrated against real affected paths; skip test execution only when that evidence establishes none can be affected. Otherwise run the configured check in full. |
| Worker write scope | Plan validation, frozen hand, loop, and delivery attribution | A file entry stays one file. An explicit folder entry is a named subtree grant, including new files, and is pinned without widening it at hand-over or return. One rule matches path components across stages; demonstrate a valid child, a sibling or lookalike refused, and an exact file that does not turn into a folder grant. Unsafe or ambiguous targets and read/write overlap cannot expand authority. |

## Kit text proof
not applicable: no kit text changes

## Simpler alternatives considered
- Keep exact-file writes only: simpler and narrower, but it leaves explicit folder targets undelivered and would need revising the wanted item. The recommended choice keeps them opt-in instead.
- Wait only before the delivery verdict: cheaper to code but still spends a fresh review on a packet with missing proof, as the landed loop ledger shows.
- Key everything on the latest commit or always run the full check again: easy to explain but repeats work on hold, release and records-only commits and does not distinguish a changed merge candidate from the same check.

## Decisions
### Explicit folders change what a worker may edit
- **Ask:** May a task grant writes to a whole named folder and its descendants, including new files there, only when that folder is expressly named in the approved task?
- **Choice:** Yes: exact files remain the default. Enable this wider grant only for explicit folder entries, with the same boundary validated in planning, pinned and displayed at hand-over, and checked by the loop and delivery. Existing exact-file tasks grant nothing more.
- **Why:** This delivers the wanted folder-or-file wording without silently treating an exact path, a read-only path or a matching basename as permission.
- **Rejected:** Exact files only: narrower, but it requires revising the wanted item before this plan proceeds.

### Pin the planned regressions before changing runtime
- **Ask:** May the planner make one local test-only checkpoint after plan review and before runtime changes?
- **Choice:** Yes: one checkpoint on this change branch, containing only the reviewed regression tests. The worker does not commit and nothing is pushed.
- **Why:** This proves the tests were fixed before the behavior they judge, without the test-order waiver the landed loop change needed.
- **Rejected:** One combined delivery commit; it cannot establish which tests came first.

### Use one current result before independent review
- **Choice:** Use the existing authenticated check identity and one admission decision for all review entry points. An unfinished result never authorizes choosing or launching a reviewer and cannot stand in for a completed result in a packet.
- **Why:** It removes the observed premature launch without changing when independent re-review is required or trusting the worker's own proof report.
- **Rejected:** Run another suite just to get fresh-looking evidence; attach a pending notice and let the reviewer wait; or presume the separately built merge candidate has identical inputs.

## Risks and assumptions
- Assumes: the execution loop dependency and its hand/loop matcher landed (checked: `c1d6325a5` and the execution-loop-fixes review ledger).
- Assumes: the existing expected-time scheme for task hands is not proof that mechanical-check wake-ups are correctly timed (checked: the follow-up reports premature wakes, and check and hand paths differ).
- Risk: a stale or forged pass could clear a delivery or merge in every hosted project → require authenticated current evidence, prove the mismatch and uncertainty paths, and retain the merge guard for different candidate inputs.
- Risk: test selection can miss indirect readers → use full checks when coverage is not established for the exact candidate, including uncertain changes to tests, check settings or dependencies; do not turn the general suite optimization into this work.
- Risk: folder scope can permit unwanted writes or be bypassed with similarly named paths, traversal, symlinks or ambiguity → keep exact paths default, validate/pin the explicit subtree, enforce the same boundary at each stage and prove denial at its edges.

## How each scenario is shown
| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| delivery-check-coordination | Tasks are sliced for cheap execution with clear edit boundaries | Code and direct test paired by default | A small change and its direct proof are assigned together unless a reason is recorded for separating them. | proof |
| delivery-check-coordination | Tasks are sliced for cheap execution with clear edit boundaries | Allowed edit files separated from read files | Exact files stay exact; a worker may edit a whole folder only when the assignment grants that folder explicitly, and read-only paths do not grant writes. | proof |
| delivery-check-coordination | Tasks are sliced for cheap execution with clear edit boundaries | Eligibility for cheap mechanical execution stated | A small assignment with a quick proof can use the inexpensive worker; work needing judgment says why it does not. | proof |
| delivery-check-coordination | Tasks are sliced for cheap execution with clear edit boundaries | A worker weakens a check | The worker cannot pass by changing its proof, claiming a wider scope or substituting a different assignment. | proof |

## Not included
- Keep suite runtime reduction, testing and live-check standards, independent re-review policy, and review treatment of benign differences with `verification-integrity`.
- Leave execution worker overlap, permission waits, session closure, launch-edge classification, Windows placement and general refactoring standards separate. Check process recovery is not worker launch recovery.
- No redesign of completion preflight or merge policy. Only the reuse guard for matching evidence is shared; a different candidate is a separate check. Keep implementation listings versus protected meaning and simple-path stops with `simple-revision-no-extra-stop`.
- No new follow-up state writes in planning. Fold `start-independent-delivery-review-only-w-20261214` into `wait-for-mechanical-delivery-check-to-fi-20261213` for scope and proof, not as a second claim. `a-governed-plan-cannot-carry-a-folder-wr-20261214` is evidence of the validation gap; its status is not changed here.

## Research relied on
- #208 and #212: check inputs and candidate merge evidence need a common match without accepting stale or weaker results.
- #222 and #226: historical repeated runs were a background adoption failure; terminal adoption now exists and must be preserved rather than rebuilt.
- #249, #250, #251 and #254: capability, follow-up and matcher boundaries; the targeted seam fixes do not require a wider refactor.
- #257: landed-commit delta identifies the reviewer admission gap, PID mismatch, result and timing gaps and the exact-file validation versus subtree hand-off conflict.
- #258: external practice supports input-keyed reuse and distinguishing missing processes from permission failures; the explicit folder grant remains an owner choice.

## Tasks

### Tests

- One test claim per behavior, with plain in-memory inputs for decisions and explicit adapters for effects. Use fake clocks and supplied observations, not real waits. Use one bounded real child only to prove process-reference and stop wiring; use existing `built` states for the handful of Git/packet/merge seams that cannot be trusted to a mock. Keep setups and cleanup small. Do not add tests that only search prose, invent a second suite lane, or run unaffected cases for reassurance.
- The check-lifecycle and reviewer tests and the scope/evidence tests are paired with their runtime tasks by the proof commands below. They are written and observed first and separated into the one test-only checkpoint to make their pre-fix history inspectable (tasks 1–3). Their names use the `coordination:` prefixes in the proof commands. An intended red names the broken behavior; an import or fixture error is not evidence. Leave the pinned assertions unchanged after that commit except by governed correction.
- Exact path, folder authority and two similar path cases · a return or delivery could widen one file into a subtree · pure path cases plus one governed hand in an existing copied repo · tests authored in task 2, runtime task 4.
- Process status, ownership and stop · a false terminal report could reuse stale success or stop the wrong process · pure classification plus one local controlled child confirmed by the real adapter, with cleanup on failure · tests authored in task 1, runtime task 5.
- Current result adoption · a mutated result or late child can bypass the intended input and scope gate · small identity table plus existing check-generation fixture with adapter counters, no real suite · tests authored in task 1, runtime task 6.
- One launched check and terminal review packet including doubts, with hold/release and substantive-change controls · separate starts can choose a reviewer early or unnecessarily repeat work · one routed-flow fixture with fake host and counted check, plus direct no-hand refusal; the packet and check count are the same proof for both wait follow-ups · tests authored in task 1, runtime task 7.
- Merge candidate coverage · a preflight might repeat unchanged work or pass a different candidate with stale success · real scratch merge of the minimal fixture, using a counted cheap check, not the project suite · tests authored in task 1, runtime task 8.
- Wake-up timing and deferred cleanup · ordinary progress can wake the planner early, or a kept active run can be forgotten or deleted incorrectly · fake clock and host at the decision edge plus the existing completion fixture for retry · tests authored in task 1, runtime task 9.
- Latest complete outcome and a genuine red baseline · incomplete or forged evidence could clear a task or make an authentic historical red stale · focused existing evidence and verdict fixtures, no long project check · tests authored in task 2, runtime task 10.
- Proof and project-check selection · equivalent work can repeat, or a false match can hide a needed test · in-memory matrix of commands, scope, provenance and fallback, with existing fake-run counts only where needed · tests authored in task 2, runtime task 11.
- Per-file timing recovery · timing can disappear at the snapshot or filing boundary, or accidentally come from another run · pure parser cases plus an existing copied delivery fixture for terminal adoption and ledger filing · tests authored in task 2, runtime task 12.
- The delivery check is the one everyday project verification; do not run the suite separately from workers, the planner, or reviewers. On unchanged inputs, use the same completed verification; record command counts in the boundary fixture and time already reported by ordinary delivery. No suite-wide performance work, budget changes, production launch trial, or Windows action.
- Ask the fresh plan reviewer to check for the simplest solution before anything is built: one policy decision per boundary, no I/O inside decisions that can be modeled in memory, no duplicate regression claim, and a clear reason for each real process or Git fixture and each remaining check invocation. Ask it to identify machinery or tests that can be dropped without weakening the proof, and whether the task order preserves the single test-only checkpoint.

### Documentation

- `govkit/docs/action-command.md` · command users · user documentation · where a candidate snapshot is checked, when a fresh reviewer can start, and what an explicit folder grant means · task 13.

### 1. Pin check lifecycle and reviewer regressions
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `tests/govkit/delivery-run.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`
Read: `govkit/bin/lib/verification-run.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/integrate.mjs`, `govkit/bin/lib/launch.mjs`
Mechanical: ineligible: regression authoring observes a deliberate red baseline
Actions: none
- 1.1 tests/govkit/delivery-run.test.mjs: Pin the current-run evidence matrix and the process-reference/status/timeout and wake-up decisions; use table-driven data and fake time for branches and one controlled child only for adapter agreement and actual stop. Exercise the stale child and forged start record through the existing check boundary.
- 1.2 tests/govkit/hand-rereview.test.mjs: Extend the routed-review fixture once: start and hand attempts while pending must not admit or select a reviewer; repeated unchanged requests must execute one check; each new independent packet contains the completed current result, identity and doubts. Add the hold/release continuity and a substantive invalidation case using the existing review state; do not add a second terminal-proof test for the duplicate follow-up.
- 1.3 tests/govkit/complete-clones-and-checks.test.mjs: Pin one real candidate merge fixture with a counted cheap check: current full coverage avoids another run; a change to base, trusted settings, candidate code or scope does not reuse stale success. Cover deferred cleanup with a fake host and a controlled terminal transition using the existing completion fixture.
Proof: Observe one name-filtered baseline run per affected proof group on the unchanged runtime; record each intended red, the actual check invocation count and any unexpected fault. Do not mark setup errors as red proof. These reviewed tests are pinned before runtime; final proofs are attached to their runtime tasks.
Where: a worker
Profile: strong-architect: cross-entry-point proof judgment and smallest faithful fixtures

### 2. Pin scope, task evidence and timing regressions
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `tests/govkit/plan.test.mjs`, `tests/govkit/loop-hand.test.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/test-times.test.mjs`, `tests/govkit/deliver-times.test.mjs`
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/test-times.mjs`
Mechanical: ineligible: regression authoring observes a deliberate red baseline
Actions: none
- 2.1 tests/govkit/plan.test.mjs: Pin exact-file versus explicit-folder validation, valid descendants, read/write conflict and unsafe path cases as pure inputs; only repository-type validation needs an existing Git fixture.
- 2.2 tests/govkit/loop-hand.test.mjs: Exercise the governed folder Write through the validated assignment and the pinned hand plus actual return gate; prove the sibling or exact-file grant stays outside, without another loop fixture if the existing one shows it.
- 2.3 tests/govkit/deliver.test.mjs: Pin exact path attribution and incomplete latest outcome, and table-test proof overlap and coverage selection: unsupported command, filter/expected result mismatch, failed/missing run, changed dependencies and incomplete coverage keep the necessary proof/check. Include equivalent coverage and an independently established empty selection.
- 2.4 tests/govkit/delivery-gates.test.mjs: Pin intentional red-baseline reuse after a narrow plan re-review, alongside a forged/moved base or non-test change that still fails.
- 2.5 tests/govkit/test-times.test.mjs: Pin timing recovery and normalization over plain data; bad or conflicting rows and unknown sources must not make a time or pass.
- 2.6 tests/govkit/deliver-times.test.mjs: Extend one existing delivery route fixture for reporter-to-ledger timing through current terminal reuse, and invalid or absent same-run timing evidence.
Proof: Observe one name-filtered baseline run per affected proof group on the unchanged runtime; record the intended failing assertions, not fixture failures. The runtime tasks carry the green commands. Use one case per distinct regression and keep the same tests for the checkpoint.
Where: a worker
Profile: strong-architect: test coverage and fixture judgments across shared boundaries

### 3. Checkpoint the reviewed tests before runtime changes
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: none
Read: `tests/govkit/delivery-run.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/loop-hand.test.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/test-times.test.mjs`, `tests/govkit/deliver-times.test.mjs`
Mechanical: ineligible: the planner alone may make this authorized local commit
Actions: One local test-only checkpoint after plan review and before runtime changes on `change/delivery-check-coordination`, committed by the planner from the reviewed worker-written tests only, so independent review can see the original regression tests predate the fix. No worker commits, history rewriting or push.
- 3.1 (no file): After the two test-writing tasks have returned, inspect the complete diff and make the single authorized local commit of reviewed regression tests only. Record the commit and baseline observations before handing any runtime task. Do not alter reviewed assertions later except through a governed plan correction.
Proof: Observe the named local commit in the actual change checkout: its parent has unchanged runtime, its diff contains only the reviewed regression tests, its ancestry precedes every runtime edit, and the relevant baseline observations are filed. Delivery review verifies the observation; no Git command in the snapshot can substitute.
Where: here: one local test-only checkpoint in the change branch, with exact files supplied by reviewed worker returns
Profile: strong-planner: verify test-only contents and record the checkpoint

### 4. Use the same explicit write scope across plan, hand, loop and delivery
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/deliver.mjs`
Read: `tests/govkit/plan.test.mjs`, `tests/govkit/loop-hand.test.mjs`, `tests/govkit/deliver.test.mjs`
Mechanical: ineligible: shared authority semantics across approval, hand and check
Actions: none
- 4.1 govkit/bin/lib/plan.mjs: Keep ordinary paths exact and enable only expressly written subtree paths. Use one in-memory path matcher for validation and step coverage; keep repository path type and safety observations at the edge. Treat protected, ambiguous, escaping or read-only overlaps as invalid rather than deriving broader authority.
- 4.2 govkit/bin/lib/hand.mjs: Pin and display the literal approved file or subtree grant; apply the shared matcher on return and retry without widening an exact path or dropping the approved boundary.
- 4.3 govkit/bin/lib/loop.mjs: Use the shared matcher for pinned writes and compare explicit dirty-file ownership without silently converting a file path to a subtree. Do not change worker lifecycle.
- 4.4 govkit/bin/lib/deliver.mjs: Use that same write scope for changed-file attribution and later-task ownership; read-only paths and same basenames grant nothing. Preserve compatibility only where it cannot widen a pinned assignment.
Proof: `node --test --test-name-pattern="coordination: (write scope|exact attribution)" tests/govkit/plan.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/deliver.test.mjs` passes the named cases within two minutes, with at least one case selected in each named file.
Where: a worker
Profile: strong-architect: preserve scope and review trace across all consumers

### 5. Give each verification child one safe process reference
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/verification-run.mjs`, `govkit/bin/lib/deliver.mjs`
Read: `tests/govkit/delivery-run.test.mjs`, `govkit/bin/lib/check-lock.mjs`
Mechanical: ineligible: process ownership and timeout stop require judgment
Actions: none
- 5.1 govkit/bin/lib/launch.mjs: Use one representation and validation for process references needed by the check host; leave worker service-launch policy alone. A pid or parse success is not proof of run ownership.
- 5.2 govkit/bin/lib/verification-run.mjs: Keep lifecycle classification pure over observed host facts and use the same host adapter/ref at claim, status, recovery and timeout. Distinguish live, proved stopped/timeout, lost and unknown; an older or unowned ref cannot be killed or treated as success.
- 5.3 govkit/bin/lib/deliver.mjs: Use that adapter for the detached child and foreground check identity, keeping effects at the edge and no duplicate timer or generation.
Proof: `node --test --test-name-pattern="coordination: process reference" tests/govkit/delivery-run.test.mjs` passes the named cases within two minutes, with at least one case selected in each named file.
Where: a worker
Profile: strong-architect: review the liveness and safe stop boundary

### 6. Adopt one authenticated terminal check for current inputs
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/verification-run.mjs`
Read: `tests/govkit/delivery-run.test.mjs`
Mechanical: ineligible: terminal result provenance and its failure modes require judgment
Actions: none
- 6.1 govkit/bin/lib/deliver.mjs: Make the existing initiator the only decision/entry point for foreground, detached and explicit checks. Reuse one input projection and reject wrong run identity, mutable or missing evidence, different project mode or selection, or stale input even if a headline says passed. Respect an explicit fresh request only after the previous run is known terminal.
- 6.2 govkit/bin/lib/verification-run.mjs: Use the current generation’s published result as the authority; use the existing claim and terminal storage rather than a second store. Tie publication and adoption to the same identity; late or incomplete results cannot be promoted. Leave missing/unproved-stop states blocked.
- 6.3 govkit/bin/lib/deliver.mjs: Keep pure reuse decisions separate from Git, snapshots and runner calls. Pass the pinned request including task/scope and trusted inputs through the detached boundary, and do no checkout, spawn or full check on an authenticated cache hit.
Proof: `node --test --test-name-pattern="coordination: current result" tests/govkit/delivery-run.test.mjs` passes the named cases within two minutes, with at least one case selected in each named file.
Where: a worker
Profile: strong-architect: shared evidence identity and concurrency boundary

### 7. Require the completed check before choosing or handing a reviewer
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`
Read: `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/hand-packets.test.mjs`
Mechanical: ineligible: review and approval hand-off needs judgment
Actions: none
- 7.1 govkit/bin/lib/deliver.mjs: Decide reviewer readiness from the current terminal result before applying the existing reviewer-selection policy; return a wait or refusal without picking a reviewer if it is not ready. The current failing result remains a failure with its doubts.
- 7.2 govkit/bin/lib/action.mjs: Use the readiness outcome at review start, automatic route/wake and verdict/timing filing; retain a passing fresh review over hold and release only while the reviewed inputs and approval still hold.
- 7.3 govkit/bin/lib/hand.mjs: Apply the same readiness gate to a direct hand and reuse at the last boundary before launching; assemble the packet from this current result only, with no pending or unrelated ledger fallback. Never start a new check from packet assembly.
Proof: `node --test --test-name-pattern="coordination: (review admission|hold continuity)" tests/govkit/hand-rereview.test.mjs` passes the named cases within two minutes, with at least one case selected in each named file.
Where: a worker
Profile: strong-architect: one admission decision without changing re-review policy

### 8. Reuse full check coverage only on the matching merge candidate
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/integrate.mjs`, `govkit/bin/lib/deliver.mjs`
Read: `tests/govkit/complete-clones-and-checks.test.mjs`
Mechanical: ineligible: merge coverage and trusted settings require judgment
Actions: none
- 8.1 govkit/bin/lib/deliver.mjs: Expose the same typed, scoped validation for a reusable project-check component; a partial run or mutable text is not coverage for a full candidate.
- 8.2 govkit/bin/lib/complete.mjs: Use the validated coverage for existing completion readiness and final acceptance instead of trusting matching labels alone.
- 8.3 govkit/bin/lib/integrate.mjs: Compare the actual candidate and effective trusted settings at the existing merge boundary. Keep the full fallback for changed or unknown inputs; do not redesign completion preflight.
Proof: `node --test --test-name-pattern="coordination: merge coverage" tests/govkit/complete-clones-and-checks.test.mjs` passes the named cases within two minutes, with at least one case selected in each named file.
Where: a worker
Profile: strong-architect: check that changed candidates still receive their real guard

### 9. Use one appropriately timed wake and retry deferred cleanup
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/verification-run.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/action.mjs`
Read: `tests/govkit/delivery-run.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`, `govkit/bin/lib/launch.mjs`
Mechanical: ineligible: balances notification cost, cleanup safety and generation ordering
Actions: none
- 9.1 govkit/bin/lib/deliver.mjs: Derive one check recovery wake from matching recent run durations and configured time bounds; separate pure delay choice from schedule effects and do not reschedule an ended generation.
- 9.2 govkit/bin/lib/verification-run.mjs: Keep run and timer evidence for a possibly live check, then make deferred cleanup idempotent as soon as its own stop is proved.
- 9.3 govkit/bin/lib/complete.mjs: Record cleanup retained for that ended change and use the same generation guard on a later retry; never delete a live or replacement generation.
- 9.4 govkit/bin/lib/action.mjs: Let a named next/terminal recovery invoke the same cleanup path; avoid extra polling or a scan of unrelated runs.
Proof: `node --test --test-name-pattern="coordination: (check wake|deferred cleanup)" tests/govkit/delivery-run.test.mjs tests/govkit/complete-clones-and-checks.test.mjs` passes the named cases within two minutes, with at least one case selected in each named file.
Where: a worker
Profile: strong-architect: distinguish run bounds from schedule policy

### 10. Reuse only completed task evidence and genuine red baselines
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/action.mjs`
Read: `tests/govkit/deliver.test.mjs`, `tests/govkit/delivery-gates.test.mjs`
Mechanical: ineligible: evidence provenance and deliberate red expectation require judgment
Actions: none
- 10.1 govkit/bin/lib/deliver.mjs: Expose only the latest complete task outcome for reuse; incomplete or newly reopened evidence cannot skip a hand or settle a task.
- 10.2 govkit/bin/lib/action.mjs: Keep the original red expectation, eligible test-only scope and provenance pinned to its task. Accept that historical observation after later implementation or plan-only re-review only with independently checked current proof of the final behavior; keep the existing refusals for forgery, outdated terms and non-test changes.
Proof: `node --test --test-name-pattern="coordination: (task outcome|red baseline)" tests/govkit/deliver.test.mjs tests/govkit/delivery-gates.test.mjs` passes the named cases within two minutes, with at least one case selected in each named file.
Where: a worker
Profile: strong-architect: no bypass of current verification

### 11. Avoid overlapping proof runs and choose the smallest proven check
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/bin/lib/deliver.mjs`
Read: `tests/govkit/deliver.test.mjs`, `govkit/bin/lib/test-times.mjs`, `govkit/bin/lib/config.mjs`
Mechanical: ineligible: coverage proof and safe execution ordering require judgment
Actions: none
- 11.1 govkit/bin/lib/deliver.mjs: Separate the pure choice of run/reuse/narrow/skip and scope identity from execution. Prefer independently recorded proof, then attributable equivalent successful project coverage, otherwise run the pinned command. Same filenames alone never establish equivalence; filters, expected status/output, settings or missing results cannot be ignored.
- 11.2 govkit/bin/lib/deliver.mjs: Use an existing trusted runner declaration or independently established coverage only if it proves every affected input is covered, including indirect readers. An established empty selection may save the suite invocation, not required independent proofs. With no trustworthy coverage contract—including the kit’s current unproven changed-path selection—keep the full configured check. Do not add a generic selector, heuristics over docs or a public config knob for an unproven project.
Proof: `node --test --test-name-pattern="coordination: proof and check selection" tests/govkit/deliver.test.mjs` passes the named cases within two minutes, with at least one case selected in each named file.
Where: a worker
Profile: strong-architect: smallest supported selection, not a generic scheduler

### 12. Keep trustworthy per-file timing evidence through reuse
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/bin/lib/test-times.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/action.mjs`
Read: `tests/govkit/test-times.test.mjs`, `tests/govkit/deliver-times.test.mjs`
Mechanical: ineligible: timing trust, scope and provenance need judgment
Actions: none
- 12.1 govkit/bin/lib/test-times.mjs: Use one pure parser and normalization decision for supported reporter records; invalid, ambiguous, incomplete or unrelated times stay unknown, never fabricated.
- 12.2 govkit/bin/lib/deliver.mjs: Read the reporter from the actual snapshot root and recover missing times only from authoritative, same-run diagnostics. Preserve captured rows and run identity during verified reuse without rereading or rerunning a suite unnecessarily.
- 12.3 govkit/bin/lib/action.mjs: File the valid current result into the existing timing record even when reused; do not mark incomplete or unavailable data as measured.
Proof: `node --test --test-name-pattern="coordination: timing recovery" tests/govkit/test-times.test.mjs tests/govkit/deliver-times.test.mjs` passes the named cases within two minutes, with at least one case selected in each named file.
Where: a worker
Profile: strong-architect: concise error handling and one source of timing data

### 13. Correct the delivery-check user guide
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/docs/action-command.md`
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/hand.mjs`
Mechanical: ineligible: final wording
Actions: none
- 13.1 govkit/docs/action-command.md: Correct the user-facing account of candidate snapshot checks and waiting for completion; explain exact-file default and an expressly approved subtree without duplicating the governing policy.
Proof: Inspect the changed passage against the checked command and the folder/hand proof; it tells users where the check runs, what to wait for and what they must expressly authorize.
Where: a worker
Profile: strong-architect: plain wording and one maintained account
