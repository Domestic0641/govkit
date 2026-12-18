# Close kit verification blind spots in reviews, tests, and live trials

## Why
Broken execution-loop code passed tests, live trials, and delivery reviews repeatedly because unit tests mocked entire seams, final re-reviews ran in the planner's own context after incomplete or substantive independent findings, live trials skipped the real session topology, and the everyday test suite outgrew its budget.

## Contributes to
- review: Requires independent re-review after incomplete or substantive independent findings, requires real-topology and seam-test evidence for orchestration changes, stops benign task-difference notes from forcing fresh reviews, and brings the testing standard, guide, and slow test suite back under budget.
- planning: Aligns live-check planning fields (model, run count, cost cap) and research-citation packets so reviewers receive complete evidence.
- Objective: Self-improvement and Outcome — prevents broken kit changes from passing verification and keeps the everyday check fast enough to trust.

## What changes
- When an independent delivery review could not observe completed mechanical checks or raised substantive code or behavior findings, the passing re-review remains independent rather than falling back to the planner's own context unless the owner waives it.
- Benign implementation or proof adjustments recorded as differences from a task do not by themselves force a fresh delivery reviewer.
- The binding testing and live-check standards require un-stubbed cross-module seam tests for orchestration changes and real production-topology evidence (including model, run count, and cost cap) with no unexplained counted-run failures for live trials.
- Review packets automatically include the answering research report when a plan cites a research question, and the everyday project check, testing guide figures, slow test files, clock seams, and CI runtime version are brought back into alignment.

## Why this is the least
Closing only one blind spot (for example testing standards without independent re-review, or live-check rules without fixing the slow test suite and guide drift) still lets broken wiring slip past verification.

## You will see
- A delivery whose independent review lacked completed checks or raised substantive findings requires an independent re-review to pass.
- The testing and live-check standards state binding seam-test and production-topology rules, the testing guide matches active settings, and the everyday project check finishes within its target budget.

## Not included
- Changing research completeness requirements (kept apart in `research-completeness`; this item only fixes packet inclusion of already-filed answers for cited questions).
- Refactoring the remaining non-defective kit modules into pure in-memory cores (left for `kit-logic-testable-in-memory` after these items).

## Depends on
- `delivery-check-coordination`: needs reliable completed mechanical checks before enforcing completed-check independent re-reviews.

## Capability: review
### Changed requirements

#### Requirement: The delivery passes only after mechanical checks and review against the plan (R4)
The review judges the delivery task by task using independently checked evidence before giving a verdict.

##### Scenario: The mechanical check
- WHEN a delivery review begins
- THEN a command checks each required proof once unless valid evidence is reused, compares the files that changed with the files the plan named, runs the project's check, and writes what it observed into the review's record

##### Scenario: A proof that fails
- WHEN a proof fails
- THEN the check says so against that task, and the review writes a finding

##### Scenario: A proof or a check that runs long
- WHEN a proof or the project's check runs past its expected time
- THEN it is left to finish, the record says how long it took against what was expected, and a follow-up is offered; it is stopped only at a ceiling several times longer, which is recorded as a hang and is a finding

##### Scenario: One check at a time
- WHEN the project's check is to run while another run of it is under way
- THEN it waits its turn and says so, and the wait counts against no time; a project may share its turn with every project on the machine

##### Scenario: A worker's account of a proof
- WHEN a worker's evidence says a proof passed
- THEN it is read as the worker's account, and the independent check is the proof of record

##### Scenario: A correction is checked again
- WHEN a corrected delivery is checked again
- THEN only corrected, reworded or invalidated proofs are checked again; repeat the project check only when its inputs have changed or its result is invalid

##### Scenario: The project's check runs once
- WHEN the project's check has passed on the code as it stands
- THEN it is not run again at acceptance or at the merge, unless relevant inputs including code or the default branch have changed since

##### Scenario: Who reviews the delivery
- WHEN a delivery is to be reviewed
- THEN the planning session reviews it in its own context; a fresh session reviews it instead when the work's risk is rated high, when the planning session carried out the tasks itself, when the mechanical check raises a doubt other than a benign implementation difference from a task, or when the change is too large to read without crowding the planning session's context; work done in place has no tasks and is checked as its own scenario says, with no reviewer

##### Scenario: A reviewed delivery is corrected
- WHEN a delivery that a fresh session has reviewed is corrected
- THEN the planning session checks what changed and all conclusions it could invalidate, and no second fresh session is started, unless the prior independent review lacked completed mechanical checks or raised substantive code or behavior findings, in which case the re-review remains independent unless the owner says otherwise

##### Scenario: What the review judges
- WHEN the delivery is reviewed
- THEN the reviewer judges whether each task is delivered as planned, whether anything unplanned changed, whether the planned tests and documents were made, and whether each scenario is shown by evidence

##### Scenario: The owner overrides who reviews
- WHEN the owner says who is to review a delivery
- THEN that is done, and the owner's words are recorded with the review

##### Scenario: All failures remain visible
- WHEN a check reports ten failures across four files, including early failures in either supported test format
- THEN all ten remain individually retrievable with file and diagnostics despite summary limits, and incomplete, truncated or unrecognised output is identified rather than presented as complete

##### Scenario: A proof states an expected result
- WHEN evidence includes observations, quoted examples or commands with explicit exit and output expectations
- THEN only commands are run, observations need independent verification, each result names the right task and tests, and ambiguous or unexpected results cannot pass, including for older proofs

##### Scenario: Review overlaps a check
- WHEN independent reading can begin while checks run
- THEN the reviewer may read but no verdict is given before all required current results and doubts are available and the required reviewer is confirmed

##### Scenario: Trustworthy cumulative checks
- WHEN a correction is assessed
- THEN compare the full delivery and the correction against their respective baselines, retaining attributable judgments only while their inputs hold; recheck affected conclusions and explain any reopening with new evidence
- THEN use trusted default project settings, never a branch's weaker substitute, and reuse matching results across stages only for the same relevant code, base, checks, proofs and settings; stale or uncertain results cannot pass
- THEN distinguish actual deviations from explanatory wording and judge the complete outcome against the approval

##### Scenario: Real-topology evidence for orchestration changes
- WHEN a change alters orchestration, hand-overs, or background verification
- THEN delivery verification requires un-stubbed cross-module seam test coverage, and any planned live trial must run in the real production topology with no unexplained counted-run failures

## Capability: planning
No requirement changes: aligns live-check planning fields (model, run count, cost cap) and cited research report inclusion with existing planning and review standards.

## Follow-ups taken up
- include-a-real-code-edit-repair-case-in-20261213
- the-testing-standard-says-agents-never-r-20261208
- the-live-check-standard-says-the-real-ag-20261208
- the-live-check-standard-asks-that-a-live-20261208
- the-testing-standard-s-paragraph-label-f-20261209
- bring-the-testing-guide-template-s-openi-20261209
- reconcile-the-testing-guide-s-repeated-t-20261212
- trim-or-investigate-the-everyday-project-20261213
- consider-moving-the-project-s-testing-le-20261210
- the-test-file-tests-govkit-deliver-test-20261212
- tests-govkit-complete-clones-and-checks-20261209
- tests-govkit-complete-merge-test-mjs-110-20261209
- tests-govkit-hand-packets-test-mjs-68-0-20261209
- offer-a-follow-up-for-each-old-test-file-20261209
- a-test-for-the-simple-work-refusal-of-a-20261209
- the-lifecycle-tests-take-several-seconds-20261212
- let-the-delivery-check-take-its-run-time-20261209
- the-project-check-s-expected-time-and-ce-20261209
- the-copy-helper-keys-its-cache-by-the-bu-20261209
- ci-runs-the-kit-s-check-on-node-20-11-wh-20261209
- when-a-plan-s-research-relied-on-cites-a-20261213

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-14
- session: e8803a24-6f6b-4a7c-9e8e-d322ff9e781b
- authority: Yes
- base: 6c2158e58ac98393d39a149a8b1ddc3f7af5bce0
- summary: Close kit verification blind spots in reviews, tests, and live trials
- status: dropped
- note: dropped: approve ALL (drop stale verification-integrity, surviving gaps folded into verification-hardening-and-research-citations)
