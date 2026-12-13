# Plan: loop-filing-and-timeout

Items: loop-filing-receipt
Risk: high: Touches execution loop filing contract, simple-path delivery-corrected routing, and kit text; owner requested an independent plan review against the end-to-end convergence objective. · raised: The approved paid live trial spends money that reverting cannot recover; delivery needs a fresh reviewer.
Openness: middle: Each defect has a direct seam verified by research against main e21c10531. · raised: Distinguishing outstanding implementation from evidence-only work on delivery corrected admits materially different designs (new touches value vs route flag vs guidance).
Reach: middle: Changes the loop receipt, delivery-correction routing, evidence selection and hand inputs, plus focused tests and guidance.

## Executive summary
- Accept real filing receipts in the mechanical loop. A successful filing advances to the next task; a refused filing still blocks without advancing.
- Make the planner explicitly say what each corrected delivery finding still needs. Reopen only the named approved tasks for an implementation repair, even if old evidence says they are done. Return straight to review for evidence or a decision only if there is no work left. Apply the same distinction on simple and beyond-simple work.
- Keep the approved plan and the worker's write and proof limits intact. A real plan amendment still belongs in planning. Missing or contradictory repair instructions stop with a next step rather than going through an empty execution or review.

## Parts affected
- `govkit/bin/lib/loop.mjs`: adapt the filing receipt and use the pending queue selected at admission · used by: mechanical execution and recovery.
- `govkit/bin/govkit.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/finding.mjs`: accept and validate the correction disposition, parse the settled finding's field, and record the route's task selection · used by: `govkit route planning` and its check.
- `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`: keep selected tasks outstanding until fresh evidence, pass each task only its own repair findings and keep the same approved boundaries · used by: execute, ordinary hands, loop hands and delivery gates.
- `govkit/rules/findings.md`, `govkit/cards/planning.md`, `govkit/docs/action-command.md`, `govkit/text-limits.txt`: replace misleading guidance with one judgment, describe the two valid destinations, and lower measured file/render limits without raises · used by: planners, reviewers, command users and the text limit check.
- `tests/govkit/loop-hand.test.mjs`, `tests/govkit/loop.test.mjs`: cover the real filing policy, including two task advancements with a scratch execute draft, refused filing, replay, and the narrow throw case.
- `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/hand-shared.mjs`, `tests/govkit/hand-packets.test.mjs`: cover the reproduced refusal, executable repair and review-only route, preserving frozen-plan and valid evidence reuse assertions, and align synthetic worker-handed fixtures with the planner-only hand boundary. Use existing fixtures and add only the paths each proof needs.
- `govkit/audit/loop-filing-and-timeout-trial.md`: record the sanitized scratch result, source identity, session model, spend, command counts, refusals and cleanup. Also use the existing text-limits proof.

## Actions that need a yes
- Run the slow-lane live check in a disposable local Git project, with up to five fresh planner sessions total (up to three setup attempts and three counted runs, reusing a successful setup run as the first counted run); enforce a 30-minute wall-clock deadline for the whole trial, stopping any live session at that deadline; there is no dollar cap. Start no other agents inside the trial; use no real project data, external remote, or production settings. Remove only the trial's temporary repository and session/project resources at the end. The planner alone may orchestrate this one trial as an exception to the slow-lane and planner-local work rules; no exception applies to any other work. Every live session must use DeepSeek V4.1 Flash with no substitution.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Loop filing | Filing-policy adapter | Treat fresh and already-filed receipts as success; report a refusal or thrown error as a filing blocker. Prove two real filings advance, a refusal blocks, and a repair run dispatches and recovers only the pending queue, not the full plan. |
| Correction route | Planning after delivery findings | Require a disposition keyed by finding ID for corrected delivery lines in the current review: review-only or one or more existing approved task numbers. Missing, unknown or contradictory choices stop on either correction route. If a reviewed change has both a task amendment and a delivery repair, its planning correction must carry the repair mapping as well. Use only the delimited field and corrected lines to select work. |
| Repair work | Execute, hands, loop and delivery | Pin the mapping on the correction route and apply it only to that round. Do not reuse pre-correction evidence for named tasks. Hand each named task its linked findings under its original files, actions and proof; reuse other evidence only if it still holds. Reject partial repair, incomplete outcomes and pre-round evidence at both the delivered route and the passing verdict. Do not reuse the mapping in a later round. |
| Guidance | Findings rule and route help | Keep the distinction between task amendments, unchanged-plan implementation and evidence in one rule; let the command print syntax and repair instructions. Print the actual next action from the command, and check both worker renders and all affected planning renders. |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/rules/findings.md` | remove | A finding is anything a review, a worker or the owner raises against the work. | Findings rule | The summary and review requirement already establish what is recorded; retain the separate instruction on owner feedback. |
| `govkit/rules/findings.md` | remove | - **Delivery:** take `delivery corrected`. | Findings rule | Route mechanics belong to the card and command. |
| `govkit/rules/findings.md` | add | - **Delivery:** distinguish code repair under unchanged tasks from evidence or a decision. | Findings rule | Planners and reviewers share this judgment; the command cannot decide from prose. |
| `govkit/rules/findings.md` | remove | - **Tasks:** correct them in planning and take `corrected`. | Findings rule | Replace with the amendment judgment; the command owns route syntax. |
| `govkit/rules/findings.md` | remove | Use `plan written --unchanged` with a reason for wording-only edits to the Meaning. | Findings rule | The existing command already checks and prints that option. |
| `govkit/rules/findings.md` | add | - **Tasks:** amend in planning; stop for the owner if the path bars amendment. | Findings rule | Only the planner can judge that the authorized scope must change; the applicable planning route remains a command decision. |
| `govkit/cards/planning.md` | remove | A finding that touches a purpose, a wanted item or the meaning sends the work back through the stop that approved it. | Planning card | The shared findings rule already gives this judgment; keep the rule reference. |

## Simpler alternatives considered
- Infer repair from a missing code diff or evidence. Rejected: a missing diff fits both an outstanding code fix and a valid evidence-only settlement, and old evidence can still mark every task done in both cases.

## Decisions

### Make the planner say whether work is left
- **Choice:** Require an explicit choice at the delivery corrected route. For each corrected delivery finding, the planner names the approved task to reopen or says it is ready for review. No choice means no transition.
- **Why:** This stops the observed silent return to review, including for findings already settled under the old rules. It leaves touches as meaning, tasks or delivery, names real work without rewriting the approved plan, and records why execution was reopened.
- **Rejected:** Add an evidence value or work field to each finding settlement: makes the distinction earlier, but requires changing ledger or settlement handling and still needs a way to resolve already-settled findings. Rely on guidance alone: less code, but an ambiguous settlement can still silently bounce.

### Adapt the filing result at the loop boundary
- **Choice:** Map the hand helper's filed result to the loop policy's ok result and carry its refusal reason.
- **Why:** Keeps the existing hand contract intact and treats idempotent filing as a success.
- **Rejected:** Change the hand helper or the engine's policy interface for every caller; the mismatch is at their adapter.

### Who runs the approved live trial
- **Ask:** May the planner run this one paid DeepSeek V4.1 Flash trial, despite the general rule that agents do not run the slow lane and planner-local tasks must be low risk?
- **Choice:** Allow only the planner to set up, run and clean up the already approved Linux scratch trial. Verify the exact model, the changed candidate snapshot and the wall-clock stop before launch. A fresh delivery reviewer checks the observed result. No model substitution or extra authority. The owner directed a 30-minute timeout in place of the dollar cap.
- **Why:** The project guide assigns this trial to the planner, but the binding standards and fresh-worker rule would otherwise prevent that. A one-trial exception resolves the conflict without changing any standing rule.
- **Rejected:** Have you run the trial under the same time and attempt limits and return the evidence for independent review. This avoids an exception but requires your time and access to the scratch setup.

## Risks and assumptions
- Assumes: old done evidence stays valid when the approved task and code did not change (checked: exact-seam report 230 and the recorded correction at convergence-hardening ledger entry 8)
- Risk: a planner wrongly declares evidence-only or maps a finding to a task whose scope cannot fix it → show and record the choice with the finding; reject structurally invalid choices and keep stage, task and evidence guards. Review still judges the substance. A needed plan change goes back through the applicable planning approval; simple work does not gain an unapproved task edit.
- Risk: rendering or guidance diverges from the command → the command is the source for dispositions and refusal remedies; measure the findings rule, both worker projections and all affected planning projections. The scratch trial replays an all-delivered correction: real planners must tell repair from evidence without relabelling a code fix as a plan edit.
- Risk: a wrong launch spends money that a revert cannot recover → risk is high, verify the exact model, isolation and the wall-clock stop before any launch, report observed spend, and require independent delivery review. Elapsed time is not a dollar guarantee.
- Risk: a previously blocked loop stays blocked → no automatic recovery of old runs is promised; the fix applies to a fresh run.

## How each scenario is shown
not applicable: loop-filing-receipt changes no capability scenario. The focused proofs exercise the existing execution loop (execution R7), finding settlement and correction distance (review R6–R7), and plan proofs (planning R11).

## Not included
- Closing or reimplementing the already merged wait-timeout fix.
- Changing requirements, running a Windows action, rewriting the test suite for speed, or recovering per-file timing output.

## Research relied on
- Execution and convergence investigation (#228): confirmed the live filing failure, the bounce recorded in `plans/convergence-hardening/ledger.md`, and that the wait-timeout fix is already on main.
- Exact-seam report (#230): confirmed receipt shapes, route and hand seams, test pins, taken-up follow-ups, and the file/render budgets. The independent review of the first plan further exposed the empty execute path and contradictory tests.

## Tasks

### Tests
- `tests/govkit/loop-hand.test.mjs` · protects the real loop-to-hand filing boundary, including advancement, replay and refusal · a fake host with the existing temporary Git/hand fixture is the cheapest way to use the real draft store · task 1, green proof in task 4 (execution R7).
- `tests/govkit/loop.test.mjs` · retain the separate thrown-filing blocker check and keep its fake host; use or narrow the existing in-memory coverage instead of cloning the scratch fixture · task 1 (execution R7).
- `tests/govkit/action-corrections.test.mjs` · protects the recorded simple-path bounce and real simple-path repair selection; a copied all-delivered fixture is needed for Git history, saved routing and evidence · task 2, green proof in task 5 (review R6–R7).
- `tests/govkit/action-intent.test.mjs` · protects the frozen plan and real reviewed-path repair dispatch; replace the old expectation that execute starts with no work, without removing the plan-moved refusal or proof that unchanged evidence can be reused · task 2 (review R7).
- `tests/govkit/delivery-gates.test.mjs` · protects evidence-only routing, current-round completion and passing verdict, and valid unchanged-evidence reuse; use the existing fixture and keep exact refusals · task 2 (review R7).
- `tests/govkit/hand-rereview.test.mjs` · supplies the explicit mapping to the existing correction fixture and keeps its earlier-review packet assertion; no new scratch repo · task 2 (review R5–R7).
- If an assertion only tests disposition classification, run it in process; use the existing scratch fixtures only for receipt, persisted routes, packet selection and evidence. Group new and edited route tests under a shared name pattern to make one small proof. The ordinary delivery check covers collateral regressions. Task 3 pins the reviewed assertions before tasks 4–5 change behavior.
- Existing text-limit checker: track actual file and rendered bytes without adding a prose assertion · task 6 (kit-text R1–R3).
- Live scratch replay: only a real session can show whether the command and guidance lead a planner to distinguish the two cases unaided. Every attempt uses Paseo provider `pi`, exact model `deepseek/deepseek-flash` (catalog: DeepSeek V4.1 Flash), per the owner's Meaning approval. Run once in the approved slow lane for this change, retire it after this replay, and never add it to the everyday suite · task 7 (review R7 and kit-text R1).

- Delivery review correction: extend the already listed disposition tests with compact route, hand and evidence cases, using copied approved fixtures. Preserve the three failed suite cases rather than dropping their controls. The focused corrective tests are observed on the currently delivered runtime before any corrective code is written; the full delivery run follows changed code, not a retry of the same candidate. Tasks 8–11.

### Documentation
- `govkit/rules/findings.md` · planners and reviewers · shared judgment · distinguish outstanding implementation from a review-only correction without calling a code change a plan edit · task 6.
- `govkit/cards/planning.md` · planners at the route · procedural pointer · remove duplicated judgment; command output is the source of the computed destination · task 6.
- `govkit/docs/action-command.md` · CLI users · user reference · show how to declare a disposition and when each destination applies · task 6.

### 1. Pin real loop filing and an actual rejected receipt
Realizes: loop-filing-receipt
Write: `tests/govkit/loop-hand.test.mjs`, `tests/govkit/loop.test.mjs`
Read: `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/hand.mjs`
Mechanical: ineligible: test-only baseline is intentionally red until the receipt adapter lands
Actions: none
- 1.1 `tests/govkit/loop-hand.test.mjs`: In the existing scratch execute fixture, drive the engine with the real execution filing policy through two eligible task returns and fake launch and proof. Require one correctly identified evidence entry per task, successful second dispatch and a finished loop. Use the same fixture to show that replay adds no duplicate and a real negative receipt blocks without filing or advancing. Distinguish the reason for rejection from an adapter contract failure. Name the group `real filing receipt`.
- 1.2 `tests/govkit/loop.test.mjs`: Keep the independent throw case in memory; reuse existing coverage if it already pins no advancement and the filing blocker. Do not reproduce the real-policy scenario here.
- 1.3 (no file): Before implementation run `node --test --test-name-pattern='real filing receipt' tests/govkit/loop-hand.test.mjs` once on the old runtime and return the expected assertion failures and state reached. A fixture, syntax or import error is not a red regression. Do not commit.
Proof: Observe and record the named old-runtime assertions failing on receipt acceptance after real hand filing, not on fixture setup. Task 4 runs the green proof.
Where: a worker
Profile: executor: exercise real Git and hand state without widening the fixture.

### 2. Pin delivery correction from routing through evidence
Realizes: loop-filing-receipt
Write: `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/hand-rereview.test.mjs`
Read: `govkit/bin/govkit.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/finding.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/fixtures.mjs`
Mechanical: ineligible: test-only baseline is intentionally red until the correction is implemented
Actions: none
- 2.1 `tests/govkit/action-corrections.test.mjs`: Replay an all-delivered simple change with a corrected delivery line for an unfinished code fix. Require a refusal on the old unqualified route, with no ref/ledger change under check or actual refusal; then a mapped repair routes to execute, selects the named task even with no code diff, hands the repair, and cannot pass on old evidence. Prove that fresh verifier-eligible evidence after real fixture repair allows return to review; an unaffected task's evidence is reused when its terms and code still hold. Drive actual loop start and recovery with a fake host: only the second eligible task is due and dispatches, adoption keeps exactly the saved task, and an already-delivered ineligible predecessor cannot make the reopened queue empty.
- 2.2 `tests/govkit/action-intent.test.mjs`: Preserve open-finding and frozen-plan refusals. Replace the two empty-execute expectations with mapped in-scope implementation on the reviewed path and explicit evidence-only reuse. Assert ordinary and loop packet boundaries. Try plain `corrected` as a bypass on an unchanged plan; then prove `corrected` with a real reviewed task amendment and another unchanged delivery repair must carry the repair mapping before it can proceed.
- 2.3 `tests/govkit/delivery-gates.test.mjs`: Pin direct review when nothing is outstanding, and that review-only cannot override pending work. At execute delivered and the passing verdict, submit one of two repairs, a fresh-looking entry with a pre-round base, and an incomplete result; all must leave the repair outstanding. Complete with genuine current-round evidence and prove no inherited mapping in the next review round. Keep timing acceptance, valid unrelated evidence reuse, and narrow invalid-map cases.
- 2.4 `tests/govkit/hand-rereview.test.mjs`: Declare the actual disposition for the existing delivery correction fixture, keep the earlier-review packet assertion under the focused group, and avoid adding a new fixture.
- 2.5 `tests/govkit/action-corrections.test.mjs`: Include the existing third-round owner-answer fixture in the focused group. Keep both unqualified route and check refusals before the owner answers, prove that owner words alone do not substitute for a disposition, and supply explicit review-only for the settled delivery finding on the successful route. Preserve the recorded answer and count reset assertions.
- 2.6 (no file): Use the proposed repeatable `--disposition FINDING=review|TASK[,TASK...]` CLI shape; name the group `delivery disposition`. Run `node --test --test-name-pattern='delivery disposition' tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/delivery-gates.test.mjs tests/govkit/hand-rereview.test.mjs` once before implementation. Report the intended failures separately from setup. Do not commit.
Proof: Observe and record the named group reaching the silent bounce and failing to supply mapped repair on the old runtime, not failing on setup. Task 5 runs the green proof.
Where: a worker
Profile: executor: pin the reproduced lifecycle and its negative controls without adding a second state builder.

### 3. Checkpoint the reviewed regression tests
Realizes: loop-filing-receipt
Write: none
Read: `tests/govkit/loop-hand.test.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/hand-rereview.test.mjs`
Mechanical: ineligible: planner-only commit and proof judgment
Actions: One local test-only checkpoint on the change branch after review and before implementation, owner “Yes” as recorded in the research ledger note “Owner authorized one local test-only checkpoint”. No push or publication.
- 3.1 (no file): Confirm the returned old-runtime observations reach the intended assertions. Stage only the reviewed test deltas from tasks 1–2 and inspect the staged paths. Make the one approved test-only commit and record its ID and red observations. No worker commits. Do not let implementation begin before this point, and do not change checkpointed assertions outside a plan correction.
Proof: Inspect the exact recorded checkpoint diff against its parent: only the reviewed test files changed, and no production change precedes the checkpoint. The delivery reviewer verifies that commit.
Where: here: this is a bounded planner-only checkpoint, not an implementation edit.

### 4. Accept the hand helper's real filing receipt
Realizes: loop-filing-receipt
Write: `govkit/bin/lib/loop.mjs`
Read: `govkit/bin/lib/hand.mjs`, `tests/govkit/loop-hand.test.mjs`, `tests/govkit/loop.test.mjs`
Mechanical: ineligible: narrow 3-test fixture alignment done in planner session
Actions: none
- 4.1 `govkit/bin/lib/loop.mjs`: At the real policy adapter convert the hand helper's filed result to the existing engine success contract, keep the original refusal reason, and leave thrown-failure handling and hand authority unchanged. Both fresh and idempotent filing advance exactly once; genuine refusal remains blocking.
Proof: `node --test --test-name-pattern='real filing receipt' tests/govkit/loop-hand.test.mjs` exits 0 with both tasks filed and the negative receipt blocked.
Where: a worker
Profile: cheap-executor: a single contract adapter with focused command-run proof.

### 5. Route delivery corrections to actual approved work or review
Realizes: loop-filing-receipt
Write: `govkit/bin/govkit.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/finding.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/delivery-gates.test.mjs`
Read: `govkit/bin/lib/plan.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/hand-rereview.test.mjs`
Mechanical: ineligible: shared route, evidence, and hand authority boundary requires integration judgment
Actions: none
- 5.1 `govkit/bin/govkit.mjs`: Support the repeatable `--disposition FINDING=review|TASK[,TASK...]` argument on `delivery corrected` and on reviewed `corrected` when there is a real mixed correction within the approved Meaning. All other routes reject the option and retain existing guards.
- 5.2 `govkit/bin/lib/finding.mjs`: Read `touches` from the delimited field, including the settlement annotation when the reviewer chose differently. Distinguish absent, valid and malformed classifications without matching the claim, reason or evidence prose.
- 5.3 `govkit/bin/lib/action.mjs`: Verify all corrected delivery lines in the current delivery findings round have exactly one valid disposition against the standing approved task list. Reject stale IDs, unknown tasks, conflicting declarations and corrected plan edits with specific next-step guidance. Refuse the plain `corrected` bypass for unchanged-plan delivery findings and require the same mapping on a mixed correction. Keep the ordinary pure task-amendment route. Never treat accepted, dropped or note lines as work. Preserve open findings and plan guards; at the third round require the owner answer before reporting a missing disposition or wrong correction route, without treating their words as a disposition. Pin the canonical mapping on the route commit and bind it to the review round; print the actual destination during check and routing. Display conditional destinations in start/route output, not as a fixed execute promise.
- 5.4 `govkit/bin/lib/deliver.mjs`: Share round-scoped selection and pre-correction evidence exclusion across dispatch, completion and readiness. Named repairs need a genuine evidence entry added after this route with a base at or after the correction commit, a done outcome and existing proof/terms/code/authority checks. A partial submission, pre-round base, or incomplete outcome cannot clear a named repair. The two delivery gates use the same rule, and a later review correction must derive a fresh map. Other evidence follows existing validity checks.
- 5.5 `govkit/bin/lib/hand.mjs`: In both ordinary and loop packets attach only the correction lines linked to that hand's approved tasks, with bounded context. Do not alter pinned write/read lists, allowed actions, proof or hand authority. The ordinary path and loop must both come from the same current selection rather than stale packet text.
- 5.6 `govkit/bin/lib/action.mjs`: At real loop admission pass the computed pending task queue into the engine and check repair freshness on execute delivered and the passing verdict. Check-only refusal may not write.
- 5.7 `govkit/bin/lib/loop.mjs`: Seed the actual queue from admission, preserving the eligible prefix of pending work (not the full plan prefix) and the pinned plan/terms for each task. Persist and adopt the same pending queue; do not revive an already-delivered task, silently drop a selected task, or continue through an outstanding ineligible task.
- 5.8 `tests/govkit/action-corrections.test.mjs`: Remove the undefined assertion message that prevents the unqualified delivered-route assertion from running. Keep the refusal and validator exactly as checkpointed.
- 5.9 `tests/govkit/delivery-gates.test.mjs`: Count only delivery-review verdicts in the two delivery assertions, not the plan review’s verdict. Keep the expected counts and scenarios exactly as checkpointed. For this correction, retain the previously filed implementation and do not change any other test or source; the two fixture repairs and the same focused proof are the remaining work.
Proof: `node --test --test-name-pattern='delivery disposition' tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/delivery-gates.test.mjs tests/govkit/hand-rereview.test.mjs` exits 0 with the mapped repair, evidence-only, and compatibility cases passing.
Where: a worker
Profile: executor: keeps related routing, evidence and hand changes coherent; the independent review checks the boundaries.

### 6. Reconcile findings guidance without raising limits
Realizes: loop-filing-receipt
Write: `govkit/rules/findings.md`, `govkit/cards/planning.md`, `govkit/docs/action-command.md`, `govkit/text-limits.txt`
Read: `govkit/docs/placement.md`, `govkit/bin/lib/action.mjs`
Mechanical: ineligible: shared-rule placement and final wording
Actions: none
- 6.1 `govkit/rules/findings.md`: State the distinction between plan amendment, unchanged-plan implementation and review-only work once, including stopping for the owner if the simple path cannot amend the plan. Keep owner-feedback and settlement duties.
- 6.2 `govkit/cards/planning.md`: Remove the duplicated judgment named in the kit-text proof; do not add a sentence to describe what the command already checks or prints.
- 6.3 `govkit/docs/action-command.md`: Reconcile the user-facing route description and option with what the implementation actually accepts and refuses.
- 6.4 `govkit/text-limits.txt`: Measure the changed files, both worker projections (research and review) and each planning projection affected. Lower only to exact bytes; stop rather than raising or adding limits. Read the whole final rule and card.
Proof: `node govkit/bin/text-limits.mjs` exits 0 with exact file and rendered limits and no raises. The independent reviewer judges placement.
Where: a worker
Profile: strong-architect: shared rule and card wording, not mechanical byte fitting alone.

### 7. Replay the planner's live correction in a disposable project
Realizes: loop-filing-receipt
Write: `govkit/audit/loop-filing-and-timeout-trial.md`
Read: `govkit/standards/live-check.md`, `tests/scratch-trial/README.md`, `tests/TESTING.md`
Mechanical: ineligible: bounded slow-lane live observation, no automatic dispatch
Actions: Approved disposable Linux Git live check, up to five attempts total and one 30-minute wall-clock deadline with no dollar cap, and cleanup only of its own scratch files and sessions, per the revised Meaning and its approval. Planner-only orchestration is waived for this trial alone, with no broader rule exception. Use DeepSeek V4.1 Flash only.
- 7.1 (no file): After the focused green proofs, materialize the changed candidate sources in a throwaway local project, with no external remote, real data, or nested worker launch. Pin a digest of the tracked source candidate including approved implementation edits in the worktree and compare it mechanically with the copied kit before launch; do not run from the test-only checkpoint or commit implementation early. Seed the simple all-delivered review moment with one code repair and one evidence-only finding; give the actual planner only a normal request to address the findings. Predeclare the pass: from the command and records it chooses review for the evidence and the approved task for repair; the committed route selects actual work and preserves the approved plan. Verify the unchanged-route and no-extra-action controls from the resulting state.
- 7.2 (no file): Run only `paseo run --provider pi --model deepseek/deepseek-flash` for live agents in the disposable project; confirm the actual provider/model via session metadata before counting. Use the first run to check setup, at most two setup fixes, then three counted runs total (including the successful setup run when valid). Start one monotonic 30-minute wall deadline at setup and watch the actual agent independently of the CLI wait. Stop any active trial session at the deadline and verify it stopped; no further launches after the deadline. If identity, isolation or the ability to stop the agent cannot be verified, stop and record why. Observe spend if available; do not substitute a model or claim a pass.
- 7.3 `govkit/audit/loop-filing-and-timeout-trial.md`: Judge from commands, route, ledger and Git state, not the model's summary. Record source identity, n of m, setup stops, cost, elapsed time, model, command counts, refusals and mechanically confirmed cleanup of owned resources or a truthful gap. Never rerun a counted failure to get a pass. Keep no raw transcripts. File independent trial issues as follow-ups.
Proof: Inspect the observed live commands and scratch route/state: three counted attempts use the exact model and each successful attempt maps repair and evidence without an empty execute or skipped implementation. Report failed and unreachable attempts, and stop at the first binding cap.
Where: here: the revised Meaning expressly authorizes planner-only orchestration for this capped trial; fresh delivery review reads the record and independently judges what was observed.
Profile: strong-planner: setup, deadline and evidence judgment; the live subjects use only the model named by the owner.

### 8. Pin delivery-review corrections and restore compatibility fixtures
Realizes: loop-filing-receipt
Write: `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/hand-rereview.test.mjs`
Read: `tests/govkit/fixtures.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop.mjs`
Mechanical: ineligible: pre-correction fixture and red baseline judgment
Actions: none
- 8.1 `tests/govkit/delivery-gates.test.mjs`: Fix both failed full-suite fixtures without losing distinct retry, deduplication, recovery or timing-only assertions. Do not pass a map for a pure execution retry. In the grouped correction replay map only the corrected delivery lines to their actual work or review; use the legitimate planning amendment route if it really changes tasks. Preserve the findings themselves and the actual two send-backs.
- 8.2 `tests/govkit/action-corrections.test.mjs`: Put new route guards in `correction routing guard` cases: exact refusal of unrelated disposition options, frozen task and Meaning edits, fake mixed amendments, and malformed supplied declarations at the owner stop. Compare branch, plan, ledger, draft and index state under check-only handling; pin actual conditional destinations from the start and route. Include the third-round control; do not relax it.
- 8.3 `tests/govkit/action-intent.test.mjs`: Use the standing plan after an earlier approved task correction as the mixed-route baseline. Prove a change outside task terms and an unchanged standing task cannot count as a task amendment; preserve pure planning corrections and genuine mixed repairs. Prefer in-memory checks where commit history is not involved.
- 8.4 `tests/govkit/delivery-gates.test.mjs`: Use a copied, reusable approved repair fixture and `correction evidence guard` cases. At execute delivered and a reachable passing verdict, distinguish a committed pre-round entry, a forged or pre-round base, incomplete/latest outcomes, and genuine evidence for one of two repairs. Pin the exact repair refusal or successful next route, prove no duplicate dispatch with genuine evidence and retain the no-inherited-map behavior. Include a case where an earlier valid-looking entry is replaced by an incomplete result even in a passing-verdict state.
- 8.5 `tests/govkit/hand-rereview.test.mjs`: Keep the original ordinary mixed execution direct-hand assertion. Use two repair tasks in actual ordinary and fake-host loop hand calls, with distinct finding markers: each permitted worker packet contains only that task’s own findings, keeps its assignment, and cannot take a planner-only task. Use `correction evidence guard` for the new evidence and hand controls and `correction compatibility` for the three corrected full-suite fixtures.
- 8.6 (no file): Run each newly affected test once against the still-unmodified correction runtime with the focused pattern `correction routing guard|correction evidence guard|correction compatibility`. Report the intended assertions reached; fixture/import errors block. Change no source or existing assertion’s requirement and do not commit.
Proof: Record observed red assertions against the delivered candidate and retain positive compatibility baselines; implementation tasks rerun the fixed cases on their changed candidate, never just rerun a failure.
Where: a worker
Profile: executor: scoped test fixtures and red proof before corrective implementation.

### 9. Checkpoint the delivery-review regression corrections
Realizes: loop-filing-receipt
Write: none
Read: `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/hand-rereview.test.mjs`
Mechanical: ineligible: planner-only checkpoint and evidence inspection
Actions: One additional local test-only checkpoint after the reviewer’s findings and before corrective implementation, only if the owner authorizes it in this change’s ledger. No push or publication.
- 9.1 (no file): Verify the corrective red observations and the staged paths. Commit only the approved test changes once, record its exact parent and diff, and authorize no worker commits, assertion weakening, or early source change. If the owner has not authorized the additional checkpoint, do not take it or start implementation.
Proof: Inspect the committed diff and preceding observations. Only the four permitted test files can have changed and the corrective implementation is still absent from the parent and checkpoint.
Where: here: scoped planner-only checkpoint; no source edit.

### 10. Close disposition route and owner-stop bypasses
Realizes: loop-filing-receipt
Write: `govkit/bin/govkit.mjs`, `govkit/bin/lib/action.mjs`
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/finding.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/delivery-gates.test.mjs`
Mechanical: ineligible: route sequencing and standing-plan guards
Actions: none
- 10.1 `govkit/bin/govkit.mjs`: Keep the repeatable option transport intact. No unrelated route may consume a disposition silently; enforce the same rule in the underlying route function used by CLI and direct callers.
- 10.2 `govkit/bin/lib/action.mjs`: Admit dispositions only at the authorized planning routes and only against current corrected delivery lines. A genuine execution retry or pure task correction takes no delivery mapping. A fixed plan with task or Meaning amendments is refused on delivery corrected before it can promise execute. For mixed corrected compare protected task terms to the standing plan, not arbitrary text changes against the old review. Do not relax any standing plan gate or open-finding refusal.
- 10.3 `govkit/bin/lib/action.mjs`: Run the required third-round owner stop before parsing, accepting or rejecting the supplied disposition on the two correction routes. After an answer, still refuse malformed or missing mappings as applicable. Keep check-only non-mutating.
- 10.4 `govkit/bin/lib/action.mjs`: Replace the static destination promise in actual planning-start and relevant refusal output with the conditional destinations; checked or taken routes name the exact computed destination. Do not add guidance or edit rendered size ceilings to cover command output.
Proof: `node --test --test-name-pattern='correction routing guard' tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs` exits 0 with exact guards, owner ordering, and check-only control.
Where: a worker
Profile: executor: bounded route sequence with one direct proof.

### 11. Require genuine repair evidence and preserve hand boundaries
Realizes: loop-filing-receipt
Write: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop.mjs`
Read: `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/action-intent.test.mjs`
Mechanical: ineligible: shared evidence and delegation authority boundary
Actions: none
- 11.1 `govkit/bin/lib/deliver.mjs`: For a named repair, require the latest qualifying evidence entry, located by its first committed addition after the correction. Check that a draft intends a new addition on the current candidate, and bind base at or after the correction and at or before its actual parent or current snapshot as applicable. Require done, the existing proof and authority requirements, and standing task terms and code that still hold. Keep unaffected reuse unchanged. Persist no proof of work that did not run.
- 11.2 `govkit/bin/lib/action.mjs`: Use that one repair-freshness decision for execute delivered, the passing verdict, status and pending task selection. A refused route writes nothing. When valid evidence is already committed, do not reopen that named task on the next admission merely because the round still exists. Block incomplete or forged replacements.
- 11.3 `govkit/bin/lib/hand.mjs`: Keep an approved planner-only task with the planner. Explicit ordinary or loop hand may not bypass that Where boundary. Actual ordinary and loop hands receive only their linked lines without changing assignment terms or authority.
- 11.4 `govkit/bin/lib/action.mjs`: Restore direct hand recommendation for ordinary mixed execution by its approved shape; a later planner task is not a reason to start the mechanical loop. Use the existing repaired pending queue for correction admission, keeping already delivered predecessors excluded.
- 11.5 `govkit/bin/lib/loop.mjs`: Preserve the round queue and filing adapter; if a queue needs a correction, use the shared eligible pending selection and leave completed or planner-only work out of dispatch, without changing stored task scope.
Proof: `node --test --test-name-pattern='correction evidence guard|correction compatibility' tests/govkit/delivery-gates.test.mjs tests/govkit/hand-rereview.test.mjs` exits 0 with the repair gates, actual hand boundaries and all three previously failing cases passing.
Where: a worker
Profile: executor: keep evidence and assignment checks consistent across actual consumers.

### 12. Update synthetic hand fixture for planner-only refusal
Realizes: loop-filing-receipt
Write: `tests/govkit/hand-shared.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-rereview.test.mjs`
Read: `tests/govkit/hand-end.test.mjs`, `tests/govkit/hold.test.mjs`, `govkit/bin/lib/hand.mjs`
Mechanical: ineligible: narrow 3-test fixture alignment done in planner session
Actions: none
- 12.1 `tests/govkit/hand-shared.mjs`: Update the synthetic `HPLAN` fixture so tasks that tests intentionally hand to workers use `Where: a worker` instead of `Where: here`.
- 12.2 `tests/govkit/hand-packets.test.mjs`: Update any affected worker-handed test setup to match the planner-only hand refusal while keeping any explicit planner-only refusal test intact.
- 12.3 `tests/govkit/hand-rereview.test.mjs`: Keep the explicit planner-only tests (`REPAIR_MIXED` and `start: an execute with a task done here prints as before`) explicitly using `Where: here` for their planner-only task(s) after `HPLAN` switches to `Where: a worker`.
Proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/hand-end.test.mjs tests/govkit/hand-rereview.test.mjs tests/govkit/hold.test.mjs` exits 0.
Where: a worker
Profile: cheap-executor: narrow test-fixture compatibility edit with command-run proof.

### 13. Align 3 delivery-disposition test fixtures with task 11 rules
Realizes: loop-filing-receipt
Write: `tests/govkit/action-intent.test.mjs`, `tests/govkit/action-corrections.test.mjs`
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/deliver.mjs`
Mechanical: ineligible: narrow 3-test fixture alignment done in planner session
Actions: none
- 13.1 `tests/govkit/action-intent.test.mjs`: Update the two `delivery disposition` tests at lines 560 and 1364 so tasks expected to be handed to a worker use `Where: a worker` instead of `Where: here`.
- 13.2 `tests/govkit/action-corrections.test.mjs`: Update the `delivery disposition` test at line 837 so its repair evidence entry uses a current-round `base` at or after the correction commit, matching task 11.1's `repairFreshness` requirement.
Proof: `node --test --test-name-pattern='delivery disposition' tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs` exits 0.
Where: here: narrow 3-test fixture alignment with direct command proof.
