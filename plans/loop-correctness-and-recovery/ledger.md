# Plan ledger: loop-correctness-and-recovery

---

entry: 1
kind: plan-review
record: plan-ledger
plan: loop-correctness-and-recovery
action: plan-review
route: findings
date: 2026-12-18
session: 8d32181c-b725-442b-82b4-7d5da1ca8ce8
authority: none needed
base: 49a3ea12a
summary: Correct unsafe rollback assumptions, remediation admission, proof refresh coverage, ratings and supporting evidence before approval.
reviewer: independent · openai-codex/gpt-6.3-astra
level: review
meaning-unchanged: yes

## Checked
49a3ea12a: packet parts 1–5, item, purposes, execution/review/planning and kit-text requirements, standards, plan and tasks, research 399 and 403–405, research index and relevant passages of 407–409, ratings rule, CLI flags, gate policy, approval, action, loop, delivery and round-counting paths and affected regression pins. Static review; no tests run.

## Judgment
Findings; not ready for approval. High reach is justified. The item supports the intended outcomes and exclusions, but the recovery authority, execution path and proofs below are not settled. Snapshot-bound compatibility is preferable to trusting current text; a missing snapshot must require a fresh check, not a claim of seamless compatibility.

## Findings
- [open] Raise openness to at least middle and risk to high for the proposed automatic rollback, then reassess the review and research due. · evidence: The ratings rule judges the original problem, not the chosen solution. The item permits retry or planner return; recovery, grouping and migration have alternatives. A mistaken deletion of uncommitted work cannot be undone by reverting the kit branch. · touches: meaning
- [open] Do not infer worker ownership from a path changing during an attempt. Specify when rollback is provably safe, otherwise leave the work intact and stop for reconciliation. · evidence: Task 6 and Risks rely on snapshot differences; deliver.mjs:357 captures index and worktree content, not who wrote it. A concurrently created file or a later edit can be destroyed. Gate prefixes do not establish owner authority. Test concurrent changes, pre-existing dirt, mixed protected/unprotected paths and staged versus unstaged state, with no partial restore on uncertainty. · touches: meaning
- [open] Use the existing repeated --disposition mapping and define a narrow append-only exception at the reviewed-plan guard and a durable standing baseline for the next execute. · evidence: The proposed --fix flag is not accepted by govkit.mjs:62,114,218. action.mjs:989 checks the whole plan before disposition handling; plan-state.mjs:121–132,210–226 compares task hashes and recognizes corrected but not delivery corrected as a new standing plan. Task 8 cannot write plan-state.mjs. Update the reopening hint at action.mjs:552 and prove real route through next execute and review, rejecting changed prior terms, exceptions or extra tasks. · touches: meaning
- [open] Cover same-run draft passes and planner-side last edits in the refresh contract, not just committed completions and loop exit. · evidence: Task 7 relies on deliveredTasks reading HEAD (deliver.mjs:316), while loop.mjs:73,171 uses draft evidence. Two tasks can share a file before either entry commits, and a final Where: here edit can follow the last loop yield. Test both paths through delivery with current input-bound independent results, failure stopping without redispatch and no duplicate valid proof run. · touches: meaning
- [open] Correct the cited research and reassess the claimed assumptions against the actual reports. · evidence: Research relied on and Risks cite 403–405 as completed maps. The packet and research index show 403 concerns standalone research and 404–405 are questions. The relevant completion, recovery and hashing reports are 407–409. · touches: meaning
- [open] Specify the planner-return transition for a safe scope miss and prove a real Write amendment and resume without a counted block or review. · evidence: Task 6 ends at yield, but loop-core.mjs:80,414–415 treats yields as blocked and finding-core.mjs counts blocked ledger routes. No task connects this outcome to planner routing or tests the next admission with retained edits, exhausted retries and genuine owner stops intact. Include any affected route modules in Parts and Write. · touches: tasks
- [open] Re-slice the multi-boundary work or justify readiness and keep the routing change green at its own boundary. · evidence: Tasks 6–8 each exceed five steps and four files; task 2 also exceeds four files. Task 8 rejects the old two-original-task mapping still exercised at tests/govkit-slow/hand-rereview.test.mjs:417–429 outside its Write and Proof until task 9. Move that fixture migration to the switch or stage compatible readers first. Give task 3's pure state-machine work a concrete reason for strong-executor rather than naming its module, or use executor. · touches: tasks
- [open] Locate the actual retry attribution failure before prescribing a new baseline and require red proof for each changed behaviour. · evidence: Task 5 assumes attempt-local attribution, but loop-core.mjs:387–412 already prefers the first attempt baseline and unions authorized paths. Distinguish missing/recovered snapshots from a normal empty-delta retry. The testing standard “The plan's tests and the executor's” requires red before fix for each planned change, not just selected files; “One behaviour, small by default” requires why real repositories are needed for the slow cases. · touches: tasks
- [open] Keep one owner for protected metadata classification and show that all approval comparisons agree. · evidence: Tasks 1–2 separately adjust protectedPlanMeaning, approvedOf and changedParts. Use one fence-aware policy for change-format inputs and exercise protected mutations through all three, including unknown sections and fenced headings. action.mjs:1445 stores check digests rather than draft text; distinguish recoverable snapshots from a required new check. · touches: tasks
- [open] Correct the kit-text proof and documentation task to retain only judgment that the command cannot supply. · evidence: The added Delivery sentence repeats task 8's enforced grouping, says code fixes rather than all implementation fixes, and the Why row gives a byte saving rather than why no command or record suffices (kit-text R1/R3). Keep the human distinction between implementation and evidence-only settlement; identify the documentation kind and leave final wording to the task under Documentation 6–8. · touches: tasks
- [open] Describe the retry scenario as observable behavior rather than a file edit. · evidence: How each scenario is shown names capabilities/execution.md in the profile row; planning R9 calls for what the owner sees, here judgment-tier attempts returning to the planner without automatic retry. · touches: meaning

---

entry: 2
kind: owner-answer
record: plan-ledger
plan: loop-correctness-and-recovery
action: level
route: raised
date: 2026-12-18
session: 8d32181c-b725-442b-82b4-7d5da1ca8ce8
authority: none needed
base: 63e8d1ff3
summary: level: openness middle (plan loop-correctness-and-recovery)


## Rounds answered
- openness middle · raised: openness: The original problem permits retry or planner return, and recovery, grouped remediation, and section-hash migration have genuine design alternatives settled in planning
- ratings: sha256:1118557f0de7fe8b4eba4058700243d3fbf15a6d6be1d775bdcffc63f4629761
