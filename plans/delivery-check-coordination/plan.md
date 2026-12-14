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
- `govkit/bin/lib/inputs.mjs`: have the changed-files report use the same exact-file and explicit-folder ownership rule as the delivery check; no new write authority · used by: delivery-review start and fresh reviewer packets.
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
| Scope and cost | Snapshot proofs and project check | Reuse independent proof of the same command and inputs, or exact equivalent project-check evidence with the same selection and expected result. Credit full paths only, exclude incomplete outcomes, and retain deliberate pre-implementation red evidence only with its original terms, provenance and independently proven final behavior. Preserve same-run per-file timings through reuse; absent or untrusted timings remain unknown. Run the full configured project check when its relevant inputs change or prior coverage cannot be trusted. Do not select or skip project tests by changed path. |
| Worker write scope | Plan validation, frozen hand, loop, and delivery attribution | A file entry stays one file. An explicit folder entry is a named subtree grant, including new files, and is pinned without widening it at hand-over or return. One rule matches path components across stages, including the reviewer’s changed-files report; read-only mentions and matching basenames grant no ownership. Demonstrate a valid child, a sibling or lookalike refused, and an exact file that does not turn into a folder grant. Unsafe or ambiguous targets and read/write overlap cannot expand authority. |

## Kit text proof
not applicable: no kit text changes

## Simpler alternatives considered
- Keep exact-file writes only: simpler and narrower, but it leaves explicit folder targets undelivered and would need revising the wanted item. The recommended choice keeps them opt-in instead.
- Wait only before the delivery verdict: cheaper to code but still spends a fresh review on a packet with missing proof, as the landed loop ledger shows.
- Key everything on the latest commit or always run the full check again: easy to explain but repeats work on hold, release and records-only commits and does not distinguish a changed merge candidate from the same check.

## Decisions
### Make the review report agree with the check
- **Ask:** May this change also update `govkit/bin/lib/inputs.mjs` so the reviewer’s changed-files report uses the same write boundary as the mechanical check?
- **Choice:** Add that file only for shared, exact write-scope attribution. Align the existing affected test expectations and keep the single checkpoint already made. Use the regular executor for runtime edits; reserve stronger review and final wording for their own tasks.
- **Why:** The worker’s five focused cases passed, but the reviewer’s report still credits read-only paths and same-name files to a task. Leaving it unchanged would give the reviewer conflicting evidence about what was authorized.
- **Rejected:** Leave the report as is, or add a second matcher just for the report. Neither gives the reviewer and the check one account of write scope.

### Keep path-based test selection separate
- **Choice:** Keep file-based selection out of this change. Still reuse a trustworthy result for unchanged inputs, and do not run a separate task proof when independent evidence already proves it.
- **Why:** The kit has no trusted source for which tests read a file, directly or indirectly. The owner said “Yes” to leaving that work out and revising the plan.
- **Rejected:** Add a new way for projects to declare and prove affected test coverage now; that is a larger change and its safety is not yet shown.

### Explicit folders change what a worker may edit
- **Choice:** Yes: exact files remain the default. Enable this wider grant only for explicit folder entries, with the same boundary validated in planning, pinned and displayed at hand-over, and checked by the loop and delivery. Existing exact-file tasks grant nothing more.
- **Why:** This delivers the wanted folder-or-file wording without silently treating an exact path, a read-only path or a matching basename as permission.
- **Rejected:** Exact files only: narrower, but it requires revising the wanted item before this plan proceeds.

### Pin the planned regressions before changing runtime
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
- Risk: looking at changed paths can miss indirect readers → keep the full configured check for changed or unknown inputs and leave path-based selection out.
- Risk: folder scope can permit unwanted writes or be bypassed with similarly named paths, traversal, symlinks or ambiguity → keep exact paths default, validate/pin the explicit subtree, enforce the same boundary at each stage and prove denial at its edges.

## How each scenario is shown
| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| delivery-check-coordination | Tasks are sliced for cheap execution with clear edit boundaries | Code and direct test paired by default | A small change and its direct proof are assigned together unless a reason is recorded for separating them. | proof |
| delivery-check-coordination | Tasks are sliced for cheap execution with clear edit boundaries | Allowed edit files separated from read files | Exact files stay exact; a worker may edit a whole folder only when the assignment grants that folder explicitly, and read-only paths do not grant writes. | proof |
| delivery-check-coordination | Tasks are sliced for cheap execution with clear edit boundaries | Eligibility for cheap mechanical execution stated | A small assignment with a quick proof can use the inexpensive worker; work needing judgment says why it does not. | proof |
| delivery-check-coordination | Tasks are sliced for cheap execution with clear edit boundaries | A worker weakens a check | The worker cannot pass by changing its proof, claiming a wider scope or substituting a different assignment. | proof |

## Not included
- Leave project test selection or skipping by changed path for separate work under its existing follow-up; do not claim or close it as delivered here. Keep general suite runtime reduction, testing and live-check standards, independent re-review policy, and review treatment of benign differences with `verification-integrity`.
- Leave execution worker overlap, permission waits, session closure, launch-edge classification, Windows placement and general refactoring standards separate. Check process recovery is not worker launch recovery.
- No redesign of completion preflight or merge policy. Only the reuse guard for matching evidence is shared; a different candidate is a separate check. Keep implementation listings versus protected meaning and simple-path stops with `simple-revision-no-extra-stop`.
- No new follow-up state writes in planning. Fold `start-independent-delivery-review-only-w-20261214` into `wait-for-mechanical-delivery-check-to-fi-20261213` for scope and proof, not as a second claim. `a-governed-plan-cannot-carry-a-folder-wr-20261214` is evidence of the validation gap; its status is not changed here.

## Research relied on
- The write-boundary worker’s findings in plan ledger entry 27 identified an old directory assertion and the second attribution consumer; this correction changes only the exposed report and affected tests.
- #208 and #212: check inputs and candidate merge evidence need a common match without accepting stale or weaker results.
- #222 and #226: historical repeated runs were a background adoption failure; terminal adoption now exists and must be preserved rather than rebuilt.
- #249, #250, #251 and #254: capability, follow-up and matcher boundaries; the targeted seam fixes do not require a wider refactor.
- #257: landed-commit delta identifies the reviewer admission gap, PID mismatch, result and timing gaps and the exact-file validation versus subtree hand-off conflict.
- #258: external practice supports input-keyed reuse and distinguishing missing processes from permission failures; the explicit folder grant remains an owner choice.

## Tasks

### Tests

- The read-only packet assertion, latest-outcome predicate and pure timing parser are separate, exact-file tasks with one named proof each, suitable for the loop. No new checkpoint. The remaining tasks still span dependent production boundaries or require a judgment or final wording; they use a direct hand.

- Write-scope correction: update the existing plan-format table, reader-only attribution case and two old mechanical report labels; the same focused proof checks the already-pinned boundary and those compatibility cases. No second checkpoint and no unrelated test changes.

- Keep decisions in memory: plain inputs and outputs for policy, with Git, clocks, process state and writes at the edge. The named checks below use fake clocks and counted adapters by default. Use one controlled child only to prove process-reference/stop wiring, and copy existing `built` states only where real plan, hand, ledger or merge behavior is the claim. No sleeps, text pins, duplicate claims or additional broad runs.
- The named baseline tasks below each own one pre-fix observation and their exact test writes. Commit all reviewed tests once, before runtime work. The paired runtime task carries the green proof; baseline observations are not standalone commands to rerun at delivery. Record selected and failed case names, cause and check invocation counts, not only an exit code. Do not rerun a failing case unchanged.
- Task-to-requirement trace is in the baseline proof or first runtime step alongside the behavior. The kit's Realizes field only accepts the requirement changed by the item; it cannot name the other capabilities' unchanged requirements. Keep the changed planning scenario on the folder-boundary task and use the adjacent explicit trace for what each task actually serves.
- Pin exact-file and explicit-folder boundaries · the baseline assignment and paired final proof cover one bounded interface without another project run · tests in task 1, runtime in tasks 12 and 13.
- Pin controlled process status and ownership · the baseline assignment and paired final proof cover one bounded interface without another project run · tests in task 2, runtime in task 16.
- Pin current terminal-result adoption · the baseline assignment and paired final proof cover one bounded interface without another project run · tests in task 3, runtime in task 17.
- Replace the pending-packet assertion with one admission proof · the baseline assignment and paired final proof cover one bounded interface without another project run · tests in task 4, runtime in task 18.
- Pin hold and release continuity · the baseline assignment and paired final proof cover one bounded interface without another project run · tests in task 5, runtime in task 18.
- Pin check coverage at the actual merge boundary · the baseline assignment and paired final proof cover one bounded interface without another project run · tests in task 6, runtime in task 19.
- Pin one measured wake and deferred cleanup · the baseline assignment and paired final proof cover one bounded interface without another project run · tests in task 7, runtime in task 20.
- Pin complete outcomes and authentic historical red proof · the baseline assignment and paired final proof cover one bounded interface without another project run · tests in task 8, runtime in tasks 14 and 21.
- Pin reuse of equivalent proof and the full-check fallback · the baseline assignment and paired final proof cover one bounded interface without another project run · tests in task 9, runtime in task 22.
- Pin timing provenance and preservation · the baseline assignment and paired final proof cover one bounded interface without another project run · tests in task 10, runtime in tasks 15 and 23.
- The only everyday project verification is the delivery check. For changed or uncertain relevant inputs it runs the configured check in full; for authenticated unchanged inputs it uses the current result. No selector, suite budget or independent re-review policy changes.
- Ask Astra to check whether any mechanism, real fixture or invocation can be removed without weakening proof, and to verify the single pending-to-terminal admission case and the one local test checkpoint in task 11.

### Documentation

- `govkit/docs/action-command.md` · command users · user documentation · where the candidate snapshot is checked, when a fresh reviewer can start, and what an explicit folder grant means · task 24.

### 1. Pin exact-file and explicit-folder boundaries
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `tests/govkit/plan.test.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/loop-hand.test.mjs`, `tests/govkit/deliver.test.mjs`
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/deliver.mjs`
Mechanical: ineligible: observes an intentional pre-fix regression
Actions: none
- 1.1 tests/govkit/plan.test.mjs: Use pure path rows for explicit child, sibling/lookalike, exact bare path, traversal and read-only conflict; use a repository only for the validated path type.
- 1.2 tests/govkit/loop.test.mjs: Replace the existing implicit-folder table: bare src is exact, src/ is a grant, and both dirty ownership and return checks still refuse lookalikes.
- 1.3 tests/govkit/loop-hand.test.mjs: Extend the existing governed hand fixture for a folder entry passing planning and hand pinning, with a child allowed and sibling refused.
- 1.4 tests/govkit/deliver.test.mjs: Pin exact-path delivery attribution for a named file and an identically named file elsewhere.
Proof: Observe one run of node --test --test-name-pattern="coordination: (write scope|exact attribution)" tests/govkit/plan.test.mjs tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/deliver.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves planning R16 (Allowed edit files separated from read files and A worker weakens a check), execution R7 (serial loop write boundary), and review R4 (The mechanical check).
Where: a worker
Profile: executor: focused named pre-fix proof under the reviewed contract

### 2. Pin controlled process status and ownership
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `tests/govkit/delivery-run.test.mjs`
Read: `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/verification-run.mjs`, `govkit/bin/lib/deliver.mjs`
Mechanical: ineligible: observes an intentional pre-fix regression
Actions: none
- 2.1 tests/govkit/delivery-run.test.mjs: Repair the existing baseline through the production check start and recovery boundary, with one controlled child, an injected clock where a duration is judged, and no assertion that depends on a new export. Observe the actual wrong state for the launched child before the fix; independently clean it up on any failure. Pin live, proved stopped, and unknown or unowned separately, including denied probes and lost ownership via supplied state. Do not stop a process unless the fixture owns it.
Proof: Observe one run of node --test --test-name-pattern="coordination: (process reference)" tests/govkit/delivery-run.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves sessions R12 (Long verification returns without the owner chasing it) and review R4 (A proof or a check that runs long).
Where: a worker
Profile: executor: focused named pre-fix proof under the reviewed contract

### 3. Pin current terminal-result adoption
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `tests/govkit/delivery-run.test.mjs`
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/verification-run.mjs`
Mechanical: ineligible: observes an intentional pre-fix regression
Actions: none
- 3.1 tests/govkit/delivery-run.test.mjs: Use the existing check boundary for genuine reuse, changed inputs or scope, forged or incomplete result, and late child. Test value-only identity cases in memory, with counters at the adapter for actual reuse.
Proof: Observe one run of node --test --test-name-pattern="coordination: (current result)" tests/govkit/delivery-run.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves review R4 (Trustworthy cumulative checks and The project’s check runs once).
Where: a worker
Profile: executor: focused named pre-fix proof under the reviewed contract

### 4. Replace the pending-packet assertion with one admission proof
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `tests/govkit/delivery-run.test.mjs`
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/verification-run.mjs`
Mechanical: ineligible: observes an intentional pre-fix regression
Actions: none
- 4.1 tests/govkit/delivery-run.test.mjs: Repair the existing case so the governed delivery route plus terminal recovery, not a subsequent manual hand, admits the reviewer. Count one actual check on the same claimed generation; do not first run a check and copy its text to a second generation. Use controlled host facts and no sleeps. Verify record-only reads and direct premature refusal, none selected or handed while pending, then exactly one automatically due hand with its own completed result, run identity and doubts. Stop the baseline at the actual early-launch defect; final coverage must reach the recovery branch.
Proof: Observe one run of node --test --test-name-pattern="coordination: (review admission)" tests/govkit/delivery-run.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves review R4 (Who reviews the delivery and The mechanical check), review R5 (fresh reviewer packet), and owner-approvals R10 (Approved work can be held).
Where: a worker
Profile: executor: focused named pre-fix proof under the reviewed contract

### 5. Pin hold and release continuity
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `tests/govkit/hand-rereview.test.mjs`
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/hand.mjs`
Mechanical: ineligible: observes an intentional pre-fix regression
Actions: none
- 5.1 tests/govkit/hand-rereview.test.mjs: Extend the current review state: hold and release alone retain the completed check and passing independent review; a substantive input change still invalidates it. Do not duplicate the admission fixture.
Proof: Observe one run of node --test --test-name-pattern="coordination: (hold continuity)" tests/govkit/hand-rereview.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves review R4 (Who reviews the delivery and The mechanical check), review R5 (fresh reviewer packet), and owner-approvals R10 (Approved work can be held).
Where: a worker
Profile: executor: focused named pre-fix proof under the reviewed contract

### 6. Pin check coverage at the actual merge boundary
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `tests/govkit/complete-clones-and-checks.test.mjs`
Read: `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/integrate.mjs`, `govkit/bin/lib/deliver.mjs`
Mechanical: ineligible: observes an intentional pre-fix regression
Actions: none
- 6.1 tests/govkit/complete-clones-and-checks.test.mjs: In the existing candidate-merge fixture count one cheap check. Match full coverage only for the current candidate; changes to code, base, trusted settings or scope must not reuse a stale pass.
Proof: Observe one run of node --test --test-name-pattern="coordination: (merge coverage)" tests/govkit/complete-clones-and-checks.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves review R4 (The project’s check runs once) and completion R6 (Predictable completion refusals are visible before delivery passes).
Where: a worker
Profile: executor: focused named pre-fix proof under the reviewed contract

### 7. Pin one measured wake and deferred cleanup
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `tests/govkit/delivery-run.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/verification-run.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/action.mjs`
Mechanical: ineligible: observes an intentional pre-fix regression
Actions: none
- 7.1 tests/govkit/delivery-run.test.mjs: Replace the wake case’s poll and adoption-only failure with a fake-clock test of the first wake against a known check duration and the configured bounds. Verify one timer for the live generation, no premature wake on ordinary progress, and cancellation once terminal. Reuse the existing host boundary, not a second repeat-check regression.
- 7.2 tests/govkit/complete-clones-and-checks.test.mjs: Extend the existing completion fixture to show both positive cleanup of the retained generation on the later named retry after proved stop and retention of a live or newer generation. Exercise the planned retry entry point, not a repeated forced removal standing in for it.
Proof: Observe one run of node --test --test-name-pattern="coordination: (check wake|deferred cleanup)" tests/govkit/delivery-run.test.mjs tests/govkit/complete-clones-and-checks.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves sessions R12 (Long verification returns without the owner chasing it) and completion R6 (Predictable completion refusals are visible before delivery passes).
Where: a worker
Profile: executor: focused named pre-fix proof under the reviewed contract

### 8. Pin complete outcomes and authentic historical red proof
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `tests/govkit/deliver.test.mjs`, `tests/govkit/delivery-gates.test.mjs`
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/action.mjs`
Mechanical: ineligible: observes an intentional pre-fix regression
Actions: none
- 8.1 tests/govkit/deliver.test.mjs: Check that the latest incomplete task outcome cannot be taken as delivered.
- 8.2 tests/govkit/delivery-gates.test.mjs: Use the existing verdict fixture for a genuine deliberately red test-only baseline surviving a narrow re-review; forged, changed or non-test evidence remains refused.
Proof: Observe one run of node --test --test-name-pattern="coordination: (task outcome|red baseline)" tests/govkit/deliver.test.mjs tests/govkit/delivery-gates.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves review R4 (Trustworthy cumulative checks and A proof states an expected result) and execution R7 (settled task evidence).
Where: a worker
Profile: executor: focused named pre-fix proof under the reviewed contract

### 9. Pin reuse of equivalent proof and the full-check fallback
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `tests/govkit/deliver.test.mjs`
Read: `govkit/bin/lib/deliver.mjs`
Mechanical: ineligible: observes an intentional pre-fix regression
Actions: none
- 9.1 tests/govkit/deliver.test.mjs: Test the decision over plain input data and count invocations at the existing check edge. A verified equivalent result may avoid a separate proof; a scope, selection, command, expectation or provenance mismatch cannot. Changed or uncertain project inputs use the full configured check; there is no changed-path selector.
Proof: Observe one run of node --test --test-name-pattern="coordination: (proof reuse)" tests/govkit/deliver.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves review R4 (The mechanical check and Trustworthy cumulative checks).
Where: a worker
Profile: executor: focused named pre-fix proof under the reviewed contract

### 10. Pin timing provenance and preservation
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `tests/govkit/test-times.test.mjs`, `tests/govkit/deliver-times.test.mjs`
Read: `govkit/bin/lib/test-times.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/action.mjs`
Mechanical: ineligible: observes an intentional pre-fix regression
Actions: none
- 10.1 tests/govkit/test-times.test.mjs: Use plain data for valid, bad and conflicting rows; independent data cannot manufacture a time.
- 10.2 tests/govkit/deliver-times.test.mjs: Extend the existing copied delivery fixture so the reporter emits an absolute path from the actual snapshot, not the source worktree. Assert the ordinary delivery route files the measured row and verified reuse retains it without a second invocation. Missing or unrelated same-run evidence stays unknown.
Proof: Observe one run of node --test --test-name-pattern="coordination: (timing recovery)" tests/govkit/test-times.test.mjs tests/govkit/deliver-times.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves review R9 (The delivery check shows what the tests cost).
Where: a worker
Profile: executor: focused named pre-fix proof under the reviewed contract

### 11. Checkpoint the reviewed tests before runtime changes
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: none
Read: `tests/govkit/plan.test.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/loop-hand.test.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/delivery-run.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`, `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/test-times.test.mjs`, `tests/govkit/deliver-times.test.mjs`
Mechanical: ineligible: the planner alone may make this authorized local commit
Actions: One local test-only checkpoint after plan review and before runtime changes on `change/delivery-check-coordination`, committed by the planner from the reviewed worker-written tests only, so independent review can see the original regression tests predate the fix. No worker commits, history rewriting or push.
- 11.1 (no file): After the two test-writing tasks have returned, inspect the complete diff and make the single authorized local commit of reviewed regression tests only. Record the commit and baseline observations before handing any runtime task. Do not alter reviewed assertions later except through a governed plan correction.
Proof: Observe the named local commit in the actual change checkout: its parent has unchanged runtime, its diff contains only the reviewed regression tests, its ancestry precedes every runtime edit, and the relevant baseline observations are filed. Delivery review verifies the observation; no Git command in the snapshot can substitute.
Where: here: one local test-only checkpoint in the change branch, with exact files supplied by reviewed worker returns
Profile: strong-planner: verify test-only contents and record the checkpoint

### 12. Use the same explicit write scope across plan, hand, loop and delivery
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/inputs.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/deliver.test.mjs`
Read: `tests/govkit/loop.test.mjs`, `tests/govkit/loop-hand.test.mjs`
Mechanical: ineligible: shared authority semantics across approval, hand and check
Actions: none
- 12.1 govkit/bin/lib/plan.mjs: Keep ordinary paths exact and enable only expressly written subtree paths. Use one in-memory path matcher for validation and step coverage; keep repository path type and safety observations at the edge. Treat protected, ambiguous, escaping or read-only overlaps as invalid rather than deriving broader authority. Serves planning R16 (Allowed edit files separated from read files and A worker weakens a check), execution R7 (serial loop write boundary), and review R4 (The mechanical check).
- 12.2 govkit/bin/lib/hand.mjs: Pin and display the literal approved file or subtree grant; apply the shared matcher on return and retry without widening an exact path or dropping the approved boundary.
- 12.3 govkit/bin/lib/loop.mjs: Use the shared matcher for pinned writes and compare explicit dirty-file ownership without silently converting a file path to a subtree. Do not change worker lifecycle.
- 12.4 govkit/bin/lib/deliver.mjs: Use that same write scope for changed-file attribution and later-task ownership; read-only paths and same basenames grant nothing. Preserve compatibility only where it cannot widen a pinned assignment.
- 12.5 govkit/bin/lib/inputs.mjs: Have the changed-files report consume the same approved path projection and matcher as the mechanical check. A Read line or matching basename is not ownership. Keep the presentation and legacy exact-step fallback; do not add a second authority or attribution rule.
- 12.6 tests/govkit/plan.test.mjs: Replace the old blanket refusal of directories with the approved distinction: explicitly written subtree grants are valid, and ambiguous or widening entries are still refused. Use the existing negative table and the pinned scope proof.
- 12.7 tests/govkit/action-intent.test.mjs: Update the existing Read attribution case so both reports agree that a file written by the task is credited and an edit to a read-only path is not. Preserve the distinction between naming a file for reading and granting writes.
- 12.8 tests/govkit/deliver.test.mjs: Align the affected old report-label expectations while keeping their unplanned-file and unrelated-default-branch claims unchanged.
Proof: `node --test --test-name-pattern="coordination: (write scope|exact attribution)|atomic task format: an ambiguous|atomic Read reporting|deliver-check: (an unplanned file|a file a merge)" tests/govkit/plan.test.mjs tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` passes the named cases within two minutes, with at least one case selected in each named file.
Where: a worker
Profile: executor: implement the already approved path rule at named boundaries and run the pinned proof; stop for the planner on any authority choice

### 13. Align the changed-files packet test with approved writes
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `tests/govkit/hand-packets.test.mjs`
Read: `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/plan.mjs`
Mechanical: eligible
Actions: none
- 13.1 tests/govkit/hand-packets.test.mjs: Update the existing changed-files assertion: naming alpha.txt in prose alone must leave it unassigned and explicitly naming that exact file as a writable step must credit it. Preserve the rest of the packet case. Serves review R4 (The mechanical check) and review R5 (fresh reviewer evidence).
Proof: `node --test --test-name-pattern="B packet plan-review and delivery-review" tests/govkit/hand-packets.test.mjs` exits 0; the existing packet case passes and at least one case is selected.
Where: a worker
Profile: cheap-executor: one exact test file with a pinned assertion and named proof

### 14. Exclude incomplete outcomes from delivered-task reuse
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/bin/lib/deliver.mjs`
Read: `tests/govkit/deliver.test.mjs`
Mechanical: eligible
Actions: none
- 14.1 govkit/bin/lib/deliver.mjs: In deliveredTasks, keep the latest evidence per task and accept only an outcome of done. If the latest outcome is incomplete, do not fall back to an older result. Leave terms, code identity, and red-baseline handling unchanged. Serves review R4 (Trustworthy cumulative checks) and execution R7 (settled task evidence).
Proof: `node --test --test-name-pattern="coordination: task outcome" tests/govkit/deliver.test.mjs` exits 0; the named latest-outcome case passes and at least one case is selected.
Where: a worker
Profile: cheap-executor: one outcome predicate and one directly mapped proof

### 15. Reject malformed or conflicting rows in the timing parser
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/bin/lib/test-times.mjs`
Read: `tests/govkit/test-times.test.mjs`
Mechanical: eligible
Actions: none
- 15.1 govkit/bin/lib/test-times.mjs: Normalize one supported reporter record into exact relative paths using the existing pure parser. Conflicting normalized rows and malformed or unrelated paths leave that file unknown, without affecting unrelated valid rows. Do not read files, run checks, or change delivery filing. Serves review R9 (The delivery check shows what the tests cost).
Proof: `node --test --test-name-pattern="coordination: timing recovery" tests/govkit/test-times.test.mjs` exits 0; the named parser case passes and at least one case is selected.
Where: a worker
Profile: cheap-executor: one pure parser with an in-memory proof

### 16. Give each verification child one safe process reference
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/verification-run.mjs`, `govkit/bin/lib/deliver.mjs`, `tests/govkit/delivery-run.test.mjs`
Read: `govkit/bin/lib/check-lock.mjs`
Mechanical: ineligible: process ownership and timeout stop require judgment
Actions: none
- 16.1 govkit/bin/lib/launch.mjs: Use one representation and validation for process references needed by the check host; leave worker service-launch policy alone. A PID or parse success is not proof of run ownership. A stop authority must be tied to this launched generation; a stale, reused, denied or unreadable reference is not that authority. Serves sessions R12 (Long verification returns without the owner chasing it) and review R4 (A proof or a check that runs long).
- 16.2 govkit/bin/lib/verification-run.mjs: Keep lifecycle classification pure over observed host facts and use the same host adapter/ref at claim, status, recovery and timeout. Distinguish live, proved stopped/timeout, lost and unknown; an older or unowned ref cannot be killed or treated as success.
- 16.3 govkit/bin/lib/deliver.mjs: Route routine detached recovery and timeout through the same ownership-aware adapter as launch, not the foreground host. Stop only a group still proved to belong to that generation and require a confirmed stop before retry; never send a signal on a PID alone. Keep effects at the edge, preserve the one generation and timer, and keep foreground ownership separate from a detached child.
- 16.4 tests/govkit/delivery-run.test.mjs: Keep the checkpointed live-child regression. Extend the named process-reference proof to exercise the production adapter’s stop decision with a controlled owned child or injected effects at that boundary. Prove the actual owned timeout path and prove that reused, unowned or untrustworthy observations send no signal and do not report stopped or permit replacement. Use the existing fixture, fake time and no second checkpoint.
Proof: `node --test --test-name-pattern="coordination: process reference" tests/govkit/delivery-run.test.mjs` passes the named cases within two minutes, with at least one case selected in each named file.
Where: a worker
Profile: executor: implement the pinned behavior and run its named proof; return any design or authority decision to the planner

### 17. Adopt one authenticated terminal check for current inputs
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/verification-run.mjs`
Read: `tests/govkit/delivery-run.test.mjs`
Mechanical: ineligible: terminal result provenance and its failure modes require judgment
Actions: none
- 17.1 govkit/bin/lib/deliver.mjs: Make the existing initiator the only decision/entry point for foreground, detached and explicit checks. Reuse one input projection and reject wrong run identity, mutable or missing evidence, different project mode or selection, or stale input even if a headline says passed. Respect an explicit fresh request only after the previous run is known terminal. Serves review R4 (Trustworthy cumulative checks and The project’s check runs once).
- 17.2 govkit/bin/lib/verification-run.mjs: Use the current generation’s published result as the authority; use the existing claim and terminal storage rather than a second store. Tie publication and adoption to the same identity; late or incomplete results cannot be promoted. Leave missing/unproved-stop states blocked.
- 17.3 govkit/bin/lib/deliver.mjs: Keep pure reuse decisions separate from Git, snapshots and runner calls. Pass the pinned request including task/scope and trusted inputs through the detached boundary, and do no checkout, spawn or full check on an authenticated cache hit. When an authenticated stored check already exists for the published result, return it as it stands without overwriting its fields.
Proof: `node --test --test-name-pattern="coordination: current result|reuse: a second delivery start" tests/govkit/delivery-run.test.mjs` passes the named cases within two minutes, with at least one case selected in each named file.
Where: a worker
Profile: executor: implement the pinned behavior and run its named proof; return any design or authority decision to the planner

### 18. Require the completed check before choosing or handing a reviewer
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit/delivery-run.test.mjs`
Read: `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/hand-packets.test.mjs`
Mechanical: ineligible: review and approval hand-off needs judgment
Actions: none
- 18.1 govkit/bin/lib/deliver.mjs: Decide reviewer readiness from the current terminal result before applying the existing reviewer-selection policy; return a wait or refusal without picking a reviewer if it is not ready. The current failing result remains a failure with its doubts. Serves review R4 (Who reviews the delivery and The mechanical check), review R5 (fresh reviewer packet), and owner-approvals R10 (Approved work can be held).
- 18.2 govkit/bin/lib/action.mjs: Use the readiness outcome at review start, automatic route and terminal recovery, and verdict/timing filing; retain a passing fresh review over hold and release only while the reviewed inputs and approval still hold.
- 18.3 govkit/bin/lib/hand.mjs: Apply the same readiness gate to a direct hand and reuse at the last boundary before launching; assemble the packet from this current result only, with no pending or unrelated ledger fallback. Never start a new check from packet assembly.
- 18.4 tests/govkit/delivery-run.test.mjs: Fix the admission fixture so `GATED_PROOF` records its expected trace (finding 41.1) and the fixture's plan/evidence requires a fresh reviewer under the existing reviewer policy (finding 41.2).
Proof: `node --test --test-name-pattern="coordination: (review admission|hold continuity)" tests/govkit/delivery-run.test.mjs tests/govkit/hand-rereview.test.mjs` passes the named cases within two minutes, with at least one case selected in each named file.
Where: a worker
Profile: executor: implement the pinned behavior and run its named proof; return any design or authority decision to the planner

### 19. Reuse full check coverage only on the matching merge candidate
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/integrate.mjs`, `govkit/bin/lib/deliver.mjs`, `tests/govkit/complete-merge.test.mjs`
Read: `tests/govkit/complete-clones-and-checks.test.mjs`
Mechanical: ineligible: merge coverage and trusted settings require judgment
Actions: none
- 19.1 govkit/bin/lib/deliver.mjs: Expose the same typed, scoped validation for a reusable project-check component; a partial run or mutable text is not coverage for a full candidate. Serves review R4 (The project’s check runs once) and completion R6 (Predictable completion refusals are visible before delivery passes).
- 19.2 govkit/bin/lib/complete.mjs: Use the validated coverage for existing completion readiness and final acceptance instead of trusting matching labels alone.
- 19.3 govkit/bin/lib/integrate.mjs: Compare the actual candidate and effective trusted settings at the existing merge boundary. Keep the full fallback for changed or unknown inputs; do not redesign completion preflight.
- 19.4 tests/govkit/complete-merge.test.mjs: Update `default-moved: the default branch moved while the merge was built` (finding 54.1) so its `check.command` moves `main` only during the merge check (not during `delivery-review`).
Proof: `node --test --test-name-pattern="coordination: merge coverage|default-moved: the default branch moved while the merge was built" tests/govkit/complete-clones-and-checks.test.mjs tests/govkit/complete-merge.test.mjs` passes the named cases within two minutes, with at least one case selected in each named file.
Where: a worker
Profile: executor: implement the pinned behavior and run its named proof; return any design or authority decision to the planner

### 20. Use one appropriately timed wake and retry deferred cleanup
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/verification-run.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/action.mjs`
Read: `tests/govkit/delivery-run.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`, `govkit/bin/lib/launch.mjs`
Mechanical: ineligible: balances notification cost, cleanup safety and generation ordering
Actions: none
- 20.1 govkit/bin/lib/deliver.mjs: Derive one check recovery wake from matching recent run durations and configured time bounds; separate pure delay choice from schedule effects and do not reschedule an ended generation. Serves sessions R12 (Long verification returns without the owner chasing it) and completion R6 (Predictable completion refusals are visible before delivery passes).
- 20.2 govkit/bin/lib/verification-run.mjs: Keep run and timer evidence for a possibly live check, then make deferred cleanup idempotent as soon as its own stop is proved.
- 20.3 govkit/bin/lib/complete.mjs: Record cleanup retained for that ended change and use the same generation guard on a later retry; never delete a live or replacement generation.
- 20.4 govkit/bin/lib/action.mjs: Let a named next/terminal recovery invoke the same cleanup path; avoid extra polling or a scan of unrelated runs.
Proof: `node --test --test-name-pattern="coordination: (check wake|deferred cleanup)" tests/govkit/delivery-run.test.mjs tests/govkit/complete-clones-and-checks.test.mjs` passes the named cases within two minutes, with at least one case selected in each named file.
Where: a worker
Profile: executor: implement the pinned behavior and run its named proof; return any design or authority decision to the planner

### 21. Retain genuine red baselines without accepting stale evidence
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/bin/lib/action.mjs`
Read: `govkit/bin/lib/deliver.mjs`, `tests/govkit/delivery-gates.test.mjs`
Mechanical: ineligible: evidence provenance and deliberate red expectation require judgment
Actions: none
- 21.1 govkit/bin/lib/action.mjs: Keep the original red expectation, eligible test-only scope and provenance pinned to its task. Accept that historical observation after later implementation or plan-only re-review only with independently checked current proof of the final behavior; keep the existing refusals for forgery, outdated terms and non-test changes.
Proof: `node --test --test-name-pattern="coordination: red baseline" tests/govkit/delivery-gates.test.mjs` passes the named cases within two minutes, with at least one case selected in each named file.
Where: a worker
Profile: executor: implement the pinned behavior and run its named proof; return any design or authority decision to the planner

### 22. Avoid overlapping proof runs without adding test selection
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/bin/lib/deliver.mjs`
Read: `tests/govkit/deliver.test.mjs`, `govkit/bin/lib/test-times.mjs`, `govkit/bin/lib/config.mjs`
Mechanical: ineligible: proof equivalence and safe execution ordering require judgment
Actions: none
- 22.1 govkit/bin/lib/deliver.mjs: Separate the pure choice of run or reuse and the evidence’s scope from execution. Prefer independently recorded proof, then attributable equivalent successful project coverage, otherwise run the pinned command. Same filenames alone never establish equivalence; filters, expected status/output, settings or missing results cannot be ignored. Serves review R4 (The mechanical check and Trustworthy cumulative checks).
- 22.2 govkit/bin/lib/deliver.mjs: Use the configured full project check for changed, uncertain or untrustworthy inputs. Do not add path-based selection, a new coverage contract, file-type heuristics, or a public config knob.
Proof: `node --test --test-name-pattern="coordination: proof reuse" tests/govkit/deliver.test.mjs` passes the named cases within two minutes, with at least one case selected in each named file.
Where: a worker
Profile: executor: implement the pinned behavior and run its named proof; return any design or authority decision to the planner

### 23. Keep trustworthy per-file timing evidence through reuse
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/action.mjs`
Read: `govkit/bin/lib/test-times.mjs`, `tests/govkit/deliver-times.test.mjs`
Mechanical: ineligible: timing trust, scope and provenance need judgment
Actions: none
- 23.1 govkit/bin/lib/deliver.mjs: Read the reporter from the actual snapshot root and recover missing times only from authoritative, same-run diagnostics. Preserve captured rows, over-limit entries (`over`) and run identity during verified reuse without rereading or rerunning a suite unnecessarily.
- 23.2 govkit/bin/lib/action.mjs: File the valid current result into the existing timing record even when reused; do not mark incomplete or unavailable data as measured.
Proof: `node --test --test-name-pattern="coordination: timing recovery|an old file over the limit gives one offered follow-up" tests/govkit/deliver-times.test.mjs` passes the named cases within two minutes, with at least one case selected in each named file.
Where: a worker
Profile: executor: implement the pinned behavior and run its named proof; return any design or authority decision to the planner

### 24. Correct the delivery-check user guide
Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Write: `govkit/docs/action-command.md`
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/hand.mjs`
Mechanical: ineligible: final wording
Actions: none
- 24.1 govkit/docs/action-command.md: Correct the user-facing account of candidate snapshot checks and waiting for completion; explain exact-file default and an expressly approved subtree without duplicating the governing policy. Serves review R4 (The mechanical check) and planning R16 (Allowed edit files separated from read files).
Proof: Inspect the changed passage against the checked command and the folder/hand proof; it tells users where the check runs, what to wait for and what they must expressly authorize.
Where: a worker
Profile: strong-architect: plain wording and one maintained account
