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
- `govkit/bin/lib/loop.mjs`: adapt the filing receipt · used by: the mechanical execution loop.
- `govkit/bin/govkit.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/finding.mjs`: accept and validate the correction disposition, parse the settled finding's field, and record the route's task selection · used by: `govkit route planning` and its check.
- `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`: keep selected tasks outstanding until fresh evidence, pass each task only its own repair findings and keep the same approved boundaries · used by: execute, ordinary hands, loop hands and delivery gates.
- `govkit/rules/findings.md`, `govkit/cards/planning.md`, `govkit/docs/action-command.md`, `govkit/text-limits.txt`: replace misleading guidance with one judgment, describe the two valid destinations, and lower measured file/render limits without raises · used by: planners, reviewers, command users and the text limit check.
- `tests/govkit/loop-hand.test.mjs`, `tests/govkit/loop.test.mjs`: cover the real filing policy, including two task advancements with a scratch execute draft, refused filing, replay, and the narrow throw case.
- `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/delivery-gates.test.mjs`: cover the reproduced refusal, executable repair and review-only route, preserving frozen-plan and valid evidence reuse assertions. Use existing fixtures and add only the paths each proof needs.
- Verification also uses the existing text-limits test and a bounded live check of the correction prompt in a temporary Linux-only scratch project.

## Actions that need a yes
- Run the slow-lane live check in a disposable local Git project, with up to five fresh planner sessions total (up to three setup attempts and three counted runs, reusing a successful setup run as the first counted run); cap the whole check at 30 minutes and US$3. Start no other agents inside the trial; use no real project data, external remote, or production settings. Remove only the trial's temporary repository and session/project resources at the end.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Loop filing | Filing-policy adapter | Treat fresh and already-filed receipts as success; report a refusal or thrown error as a filing blocker. Prove the real policy moves between two tasks and cannot advance on a refusal. |
| Correction route | Planning after delivery findings | Require a disposition keyed by finding ID for corrected delivery lines in the current review: review-only or one or more existing approved task numbers. Missing, unknown or contradictory choices stop. Parse the delimited touches field, not prose. Keep dropped lines and notes from selecting work; accepted lines can carry a decision but do not themselves reopen implementation or grant new authority. |
| Repair work | Execute, hands, loop and delivery | Pin the mapping on the correction route and apply it only to that round. Do not reuse pre-correction evidence for named tasks. Hand each named task its linked findings under its original files, actions and proof; reuse other evidence only if it still holds. Do not return to review until the required repair has fresh, verified delivery evidence. |
| Guidance | Findings rule and route help | Keep the distinction between task amendments, unchanged-plan implementation and evidence in one rule; let the command print syntax and repair instructions. Check both worker renders and all affected planning renders. |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/rules/findings.md` | remove | A finding is anything a review, a worker or the owner raises against the work. | Findings rule | The summary and review requirement already establish what is recorded; retain the separate instruction on owner feedback. |
| `govkit/rules/findings.md` | remove | - **Delivery:** take `delivery corrected`. | Findings rule | Route mechanics belong to the card and command. |
| `govkit/rules/findings.md` | add | - **Delivery:** separate unfinished implementation from evidence or a decision. | Findings rule | Planners and reviewers share this judgment; the command requires a disposition but cannot judge the needed repair from prose. |
| `govkit/cards/planning.md` | remove | A finding that touches a purpose, a wanted item or the meaning sends the work back through the stop that approved it. | Planning card | The shared findings rule already gives this judgment; keep the rule reference. |
| `govkit/cards/planning.md` | add | The `delivery corrected` check resolves its destination. | Planning card route note | The route table names a nominal destination; this points readers to the route check rather than restating its conditions. |

## Simpler alternatives considered
- Infer repair from a missing code diff or evidence. Rejected: a missing diff fits both an outstanding code fix and a valid evidence-only settlement, and old evidence can still mark every task done in both cases.

## Decisions

### Make the planner say whether work is left
- **Ask:** How should govkit tell a delivery repair that still needs work from an evidence-only correction?
- **Choice:** Require an explicit choice at the delivery corrected route. For each corrected delivery finding, the planner names the approved task to reopen or says it is ready for review. No choice means no transition.
- **Why:** This stops the observed silent return to review, including for findings already settled under the old rules. It leaves touches as meaning, tasks or delivery, names real work without rewriting the approved plan, and records why execution was reopened.
- **Rejected:** Add an evidence value or work field to each finding settlement: makes the distinction earlier, but requires changing ledger or settlement handling and still needs a way to resolve already-settled findings. Rely on guidance alone: less code, but an ambiguous settlement can still silently bounce.

### Adapt the filing result at the loop boundary
- **Choice:** Map the hand helper's filed result to the loop policy's ok result and carry its refusal reason.
- **Why:** Keeps the existing hand contract intact and treats idempotent filing as a success.
- **Rejected:** Change the hand helper or the engine's policy interface for every caller; the mismatch is at their adapter.

## Risks and assumptions
- Assumes: old done evidence stays valid when the approved task and code did not change (checked: exact-seam report 230 and the recorded correction at convergence-hardening ledger entry 8)
- Risk: a planner wrongly declares evidence-only or maps a finding to a task whose scope cannot fix it → show and record the choice with the finding; reject structurally invalid choices and keep stage, task and evidence guards. Review still judges the substance. A needed plan change goes back through the applicable planning approval; simple work does not gain an unapproved task edit.
- Risk: rendering or guidance diverges from the command → the command is the source for dispositions and refusal remedies; measure the findings rule, both worker projections and all affected planning projections. The scratch trial replays an all-delivered correction: real planners must tell repair from evidence without relabelling a code fix as a plan edit.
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
- `tests/govkit/delivery-gates.test.mjs` · protects evidence-only routing, freshness and the existing unchanged-evidence cases; reuse the reviewed fixture and keep exact refusals rather than broad message matches · task 2 (review R7).
- If an assertion only tests disposition classification, run it in process; use the existing scratch fixtures only for receipt, persisted routes, packet selection and evidence. Group new and edited route tests under a shared name pattern to make one small proof. The ordinary delivery check covers collateral regressions. Task 3 pins the reviewed assertions before tasks 4–5 change behavior.
- Existing text-limit checker: track actual file and rendered bytes without adding a prose assertion · task 6 (kit-text R1–R3).
- Live scratch replay: only a real session can show whether the command and guidance lead a planner to distinguish the two cases unaided. Every attempt uses Paseo provider `pi`, exact model `deepseek/deepseek-flash` (catalog: DeepSeek V4.1 Flash), per the owner's Meaning approval. Run once in the approved slow lane for this change, retire it after this replay, and never add it to the everyday suite · task 7 (review R7 and kit-text R1).

### Documentation
- `govkit/rules/findings.md` · planners and reviewers · shared judgment · distinguish outstanding implementation from a review-only correction without calling a code change a plan edit · task 6.
- `govkit/cards/planning.md` · planners at the route · procedural pointer · reconcile the nominal route destination with the actual route check, without duplicating the rule or command · task 6.
- `govkit/docs/action-command.md` · CLI users · user reference · show how to declare a disposition and when each destination applies · task 6.

### 1. Pin real loop filing and an actual rejected receipt
Realizes: loop-filing-receipt
Write: `tests/govkit/loop-hand.test.mjs`, `tests/govkit/loop.test.mjs`
Read: `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/hand.mjs`
Mechanical: ineligible: test-only baseline is intentionally red until the receipt adapter lands
Actions: none
- 1.1 `tests/govkit/loop-hand.test.mjs`: In the existing scratch execute fixture, drive the engine with the real execution filing policy through two task returns and fake launch and proof. Require one correctly identified evidence entry per task, successful second dispatch and a finished loop. Use the same fixture to show that replay adds no duplicate and a real negative receipt blocks without filing or advancing. Distinguish the reason for rejection from an adapter contract failure. Name the group `real filing receipt`.
- 1.2 `tests/govkit/loop.test.mjs`: Keep the independent throw case in memory; reuse existing coverage if it already pins no advancement and the filing blocker. Do not reproduce the real-policy scenario here.
- 1.3 (no file): Before implementation run `node --test --test-name-pattern='real filing receipt' tests/govkit/loop-hand.test.mjs` once on the old runtime and return the expected assertion failures and state reached. A fixture, syntax or import error is not a red regression. Do not commit.
Proof: Observe and record the named old-runtime assertions failing on receipt acceptance after real hand filing, not on fixture setup. Task 4 runs the green proof.
Where: a worker
Profile: executor: exercise real Git and hand state without widening the fixture.

### 2. Pin delivery correction from routing through evidence
Realizes: loop-filing-receipt
Write: `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/delivery-gates.test.mjs`
Read: `govkit/bin/govkit.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/finding.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit/fixtures.mjs`
Mechanical: ineligible: test-only baseline is intentionally red until the correction is implemented
Actions: none
- 2.1 `tests/govkit/action-corrections.test.mjs`: Replay an all-delivered simple change with a corrected delivery line for an unfinished code fix. Require a refusal on the old unqualified route, with no ref/ledger change under check or actual refusal; then a mapped repair routes to execute, selects the named task even with no code diff, hands the repair, and cannot pass on old evidence. Prove that fresh verifier-eligible evidence after real fixture repair allows return to review; an unaffected task's evidence is reused when its terms and code still hold.
- 2.2 `tests/govkit/action-intent.test.mjs`: Preserve open-finding and frozen-plan refusals. Replace the two empty-execute expectations with mapped in-scope implementation on the reviewed path and explicit evidence-only reuse. Assert that ordinary and loop packets include only relevant correction lines and retain the pinned write and proof boundaries; use the existing lightweight packet helpers when possible.
- 2.3 `tests/govkit/delivery-gates.test.mjs`: Pin direct review for explicit evidence/decision-only when nothing is outstanding and that evidence-only cannot override genuinely pending work. Cover mixed dispositions, malformed/stale/unknown IDs and plan amendments through narrow cases; notes, dropped or owner-accepted decisions and misleading prose cannot request implementation. Preserve existing timing acceptance and valid evidence reuse. Update affected fixtures that intentionally settle a delivery line to declare its disposition without changing unrelated tests.
- 2.4 (no file): Use the proposed repeatable `--disposition FINDING=review|TASK[,TASK...]` CLI shape; name the group `delivery disposition`. Run `node --test --test-name-pattern='delivery disposition' tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/delivery-gates.test.mjs` once before implementation. Report the intended failures separately from setup. Do not commit.
Proof: Observe and record the named group reaching the silent bounce and failing to supply mapped repair on the old runtime, not failing on setup. Task 5 runs the green proof.
Where: a worker
Profile: executor: pin the reproduced lifecycle and its negative controls without adding a second state builder.

### 3. Checkpoint the reviewed regression tests
Realizes: loop-filing-receipt
Write: none
Read: `tests/govkit/loop-hand.test.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/delivery-gates.test.mjs`
Mechanical: ineligible: planner-only commit and proof judgment
Actions: One local test-only checkpoint on the change branch after review and before implementation, owner “Yes” as recorded in the research ledger note “Owner authorized one local test-only checkpoint”. No push or publication.
- 3.1 (no file): Confirm the returned old-runtime observations reach the intended assertions. Stage only the reviewed test deltas from tasks 1–2 and inspect the staged paths. Make the one approved test-only commit and record its ID and red observations. No worker commits. Do not let implementation begin before this point, and do not change checkpointed assertions outside a plan correction.
Proof: Inspect the exact recorded checkpoint diff against its parent: only the reviewed test files changed, and no production change precedes the checkpoint. The delivery reviewer verifies that commit.
Where: here: this is a bounded planner-only checkpoint, not an implementation edit.

### 4. Accept the hand helper's real filing receipt
Realizes: loop-filing-receipt
Write: `govkit/bin/lib/loop.mjs`
Read: `govkit/bin/lib/hand.mjs`, `tests/govkit/loop-hand.test.mjs`, `tests/govkit/loop.test.mjs`
Mechanical: eligible
Actions: none
- 4.1 `govkit/bin/lib/loop.mjs`: At the real policy adapter convert the hand helper's filed result to the existing engine success contract, keep the original refusal reason, and leave thrown-failure handling and hand authority unchanged. Both fresh and idempotent filing advance exactly once; genuine refusal remains blocking.
Proof: `node --test --test-name-pattern='real filing receipt' tests/govkit/loop-hand.test.mjs` exits 0 with both tasks filed and the negative receipt blocked.
Where: a worker
Profile: cheap-executor: a single contract adapter with focused command-run proof.

### 5. Route delivery corrections to actual approved work or review
Realizes: loop-filing-receipt
Write: `govkit/bin/govkit.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/finding.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/hand.mjs`
Read: `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/plan.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/delivery-gates.test.mjs`
Mechanical: ineligible: shared route, evidence, and hand authority boundary requires integration judgment
Actions: none
- 5.1 `govkit/bin/govkit.mjs`: Route a delivery disposition option through the CLI only for `planning ... delivery corrected`. Use a repeatable `--disposition FINDING=review|TASK[,TASK...]` argument and expose the usage on refusal/check. Keep all other routes unchanged.
- 5.2 `govkit/bin/lib/finding.mjs`: Read `touches` from the delimited field, including the settlement annotation when the reviewer chose differently. Distinguish absent, valid and malformed classifications without matching the claim, reason or evidence prose.
- 5.3 `govkit/bin/lib/action.mjs`: Verify all corrected delivery lines in the current delivery findings round have exactly one valid disposition against the standing approved task list. Reject stale IDs, unknown tasks, conflicting declarations and corrected plan edits with specific next-step guidance. Never treat accepted, dropped or note lines as work. Preserve open findings, plan/owner and round guards. On the actual route pin the canonical mapping to route/review identity; `--check` shows the same next action and commits nothing.
- 5.4 `govkit/bin/lib/deliver.mjs`: Share round-scoped selection and pre-correction evidence exclusion across dispatch, completion and readiness. Named tasks with old evidence stay due until fresh qualifying evidence is filed after the correction; other evidence follows existing validity checks. Neither caller-selected tasks nor omission may bypass outstanding repair. Nothing to execute plus a valid review-only disposition goes straight to delivery review.
- 5.5 `govkit/bin/lib/hand.mjs`: In both ordinary and loop packets attach only the correction lines linked to that hand's approved tasks, with bounded context. Do not alter pinned write/read lists, allowed actions, proof or hand authority. The ordinary path and loop must both come from the same current selection rather than stale packet text.
Proof: `node --test --test-name-pattern='delivery disposition' tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/delivery-gates.test.mjs` exits 0 with the mapped repair, evidence-only, and compatibility cases passing.
Where: a worker
Profile: executor: keeps related routing, evidence and hand changes coherent; the independent review checks the boundaries.

### 6. Reconcile findings guidance without raising limits
Realizes: loop-filing-receipt
Write: `govkit/rules/findings.md`, `govkit/cards/planning.md`, `govkit/docs/action-command.md`, `govkit/text-limits.txt`
Read: `govkit/docs/placement.md`, `govkit/bin/lib/action.mjs`
Mechanical: ineligible: shared-rule placement and final wording
Actions: none
- 6.1 `govkit/rules/findings.md`: State the distinction once and keep owner-feedback and settlement duties. Use the planned removals to pay for it.
- 6.2 `govkit/cards/planning.md`: Reconcile the route table with the dynamic next action by pointing to the check, dropping the duplicated planning judgment. Keep no second disposition rule.
- 6.3 `govkit/docs/action-command.md`: Reconcile the user-facing route description and option with what the implementation actually accepts and refuses.
- 6.4 `govkit/text-limits.txt`: Measure the changed files, both worker projections (research and review) and each planning projection affected. Lower only to exact bytes; stop rather than raising or adding limits. Read the whole final rule and card.
Proof: `node govkit/bin/text-limits.mjs` exits 0 with exact file and rendered limits and no raises. The independent reviewer judges placement.
Where: a worker
Profile: strong-architect: shared rule and card wording, not mechanical byte fitting alone.

### 7. Replay the planner's live correction in a disposable project
Realizes: loop-filing-receipt
Write: none
Read: `govkit/standards/live-check.md`, `tests/scratch-trial/README.md`, `tests/TESTING.md`
Mechanical: ineligible: bounded slow-lane live observation, no automatic dispatch
Actions: Approved disposable Linux Git live check, up to five attempts total, 30 minutes and US$3, and cleanup only of its own scratch files and sessions, per the Meaning and its recorded owner words. Use DeepSeek V4.1 Flash only.
- 7.1 (no file): After the focused green proofs, use the changed kit in a throwaway local project, with no external remote, real data, or nested worker launch. Seed the simple all-delivered review moment with one code repair and one evidence-only finding; give the actual planner only a normal request to address the findings. Predeclare the pass: from the command and records it chooses review for the evidence and the approved task for repair; the committed route selects actual work and preserves the approved plan. Verify the unchanged-route and no-extra-action controls from the resulting state.
- 7.2 (no file): Run only `paseo run --provider pi --model deepseek/deepseek-flash` for live agents in the disposable project; confirm the actual provider/model via session metadata before counting. Use the first run to check setup, at most two setup fixes, then three counted runs total (including the successful setup run when valid). Establish a measurable per-run spend bound before starting; if model identity, hard budget, or sandbox isolation cannot be verified, stop, record why and do not substitute a model or claim a pass.
- 7.3 (no file): Judge from commands, route, ledger and Git state, not the model's summary. Record n of m, setup stops, cost, elapsed time, exact model, artifacts and cleanup in the evidence. Never rerun a counted failure to get a pass. Remove only trial resources; retain sanitized proof in the change's records.
Proof: Inspect the observed live commands and scratch route/state: three counted attempts use the exact model and each successful attempt maps repair and evidence without an empty execute or skipped implementation. Report failed and unreachable attempts, and stop at the first binding cap.
Where: here: the project guide assigns the bounded, approved scratch trial to the planner, with independent delivery review.
Profile: strong-planner: setup, budget and evidence judgment; the live subjects use only the model named by the owner.
