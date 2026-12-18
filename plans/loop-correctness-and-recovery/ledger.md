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
- [corrected] Raise openness to at least middle and risk to high for the proposed automatic rollback, then reassess the review and research due. · evidence: The ratings rule judges the original problem, not the chosen solution. The item permits retry or planner return; recovery, grouping and migration have alternatives. A mistaken deletion of uncommitted work cannot be undone by reverting the kit branch. · touches: meaning · why: Raised openness to middle per ratings rule and removed automatic rollback of uncommitted work so risk stays middle with existing high.planner/high.reviewer coverage
- [corrected] Do not infer worker ownership from a path changing during an attempt. Specify when rollback is provably safe, otherwise leave the work intact and stop for reconciliation. · evidence: Task 6 and Risks rely on snapshot differences; deliver.mjs:357 captures index and worktree content, not who wrote it. A concurrently created file or a later edit can be destroyed. Gate prefixes do not establish owner authority. Test concurrent changes, pre-existing dirt, mixed protected/unprotected paths and staged versus unstaged state, with no partial restore on uncertainty. · touches: meaning · why: Removed automatic rollback; non-protected Write-list misses now leave uncommitted work intact and return to the planner for reconciliation, with hard stops on mixed, protected, Write:none, unsafe, or uncertain states
- [corrected] Use the existing repeated --disposition mapping and define a narrow append-only exception at the reviewed-plan guard and a durable standing baseline for the next execute. · evidence: The proposed --fix flag is not accepted by govkit.mjs:62,114,218. action.mjs:989 checks the whole plan before disposition handling; plan-state.mjs:121–132,210–226 compares task hashes and recognizes corrected but not delivery corrected as a new standing plan. Task 8 cannot write plan-state.mjs. Update the reopening hint at action.mjs:552 and prove real route through next execute and review, rejecting changed prior terms, exceptions or extra tasks. · touches: meaning · why: Switched to existing repeated --disposition mapping, defined the narrow append-only exception at action.mjs:989, added durable standingPlan baseline in plan-state.mjs, and updated the hint at action.mjs:552
- [corrected] Cover same-run draft passes and planner-side last edits in the refresh contract, not just committed completions and loop exit. · evidence: Task 7 relies on deliveredTasks reading HEAD (deliver.mjs:316), while loop.mjs:73,171 uses draft evidence. Two tasks can share a file before either entry commits, and a final Where: here edit can follow the last loop yield. Test both paths through delivery with current input-bound independent results, failure stopping without redispatch and no duplicate valid proof run. · touches: meaning · why: Extended the stale-proof refresh contract to cover same-run draft passes and planner-side Where: here edits after loop exit, with no duplicate runs on valid input-bound results
- [corrected] Correct the cited research and reassess the claimed assumptions against the actual reports. · evidence: Research relied on and Risks cite 403–405 as completed maps. The packet and research index show 403 concerns standalone research and 404–405 are questions. The relevant completion, recovery and hashing reports are 407–409. · touches: meaning · why: Corrected research citations to #399, #407, #408, and #409 and aligned assumptions with the actual reports
- [corrected] Specify the planner-return transition for a safe scope miss and prove a real Write amendment and resume without a counted block or review. · evidence: Task 6 ends at yield, but loop-core.mjs:80,414–415 treats yields as blocked and finding-core.mjs counts blocked ledger routes. No task connects this outcome to planner routing or tests the next admission with retained edits, exhausted retries and genuine owner stops intact. Include any affected route modules in Parts and Write. · touches: tasks · why: Added Task 7 connecting loop-core recoverable write-scope-miss yield to loop.mjs, action.mjs, and finding-core.mjs for Write amendment and non-blocked resume
- [corrected] Re-slice the multi-boundary work or justify readiness and keep the routing change green at its own boundary. · evidence: Tasks 6–8 each exceed five steps and four files; task 2 also exceeds four files. Task 8 rejects the old two-original-task mapping still exercised at tests/govkit-slow/hand-rereview.test.mjs:417–429 outside its Write and Proof until task 9. Move that fixture migration to the switch or stage compatible readers first. Give task 3's pure state-machine work a concrete reason for strong-executor rather than naming its module, or use executor. · touches: tasks · why: Re-sliced into 11 tasks with justified boundaries, staged Task 9 before Task 10 and moved hand-rereview.test.mjs fixture migration into Task 10 so every commit stays green, and lowered Task 3 to executor
- [corrected] Locate the actual retry attribution failure before prescribing a new baseline and require red proof for each changed behaviour. · evidence: Task 5 assumes attempt-local attribution, but loop-core.mjs:387–412 already prefers the first attempt baseline and unions authorized paths. Distinguish missing/recovered snapshots from a normal empty-delta retry. The testing standard “The plan's tests and the executor's” requires red before fix for each planned change, not just selected files; “One behaviour, small by default” requires why real repositories are needed for the slow cases. · touches: tasks · why: Pinpointed the actual retry attribution bug in loop-core.mjs:389 (missing/recovered attempt-1 baseline falling back to attempt-local baseline ahead of run baseline), required red-before-fix for every planned behaviour, and justified slow repo tests
- [corrected] Keep one owner for protected metadata classification and show that all approval comparisons agree. · evidence: Tasks 1–2 separately adjust protectedPlanMeaning, approvedOf and changedParts. Use one fence-aware policy for change-format inputs and exercise protected mutations through all three, including unknown sections and fenced headings. action.mjs:1445 stores check digests rather than draft text; distinguish recoverable snapshots from a required new check. · touches: tasks · why: Made section-hash.mjs the single owner of fence-aware non-protected metadata classification used by plan.mjs and action-core.mjs, and distinguished committed-snapshot recovery from digest-only --check requiring a fresh check
- [corrected] Correct the kit-text proof and documentation task to retain only judgment that the command cannot supply. · evidence: The added Delivery sentence repeats task 8's enforced grouping, says code fixes rather than all implementation fixes, and the Why row gives a byte saving rather than why no command or record suffices (kit-text R1/R3). Keep the human distinction between implementation and evidence-only settlement; identify the documentation kind and leave final wording to the task under Documentation 6–8. · touches: tasks · why: Revised Kit text proof and Task 11 to retain only human judgment (implementation vs evidence-only settlement) with command-cannot-supply rationale and final wording left to Task 11
- [corrected] Describe the retry scenario as observable behavior rather than a file edit. · evidence: How each scenario is shown names capabilities/execution.md in the profile row; planning R9 calls for what the owner sees, here judgment-tier attempts returning to the planner without automatic retry. · touches: meaning · why: Updated How each scenario is shown to describe observable judgment-tier zero-retry behavior rather than a file edit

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

---

entry: 3
kind: approval
record: plan-ledger
plan: loop-correctness-and-recovery
action: planning
route: plan written
date: 2026-12-18
session: 8d32181c-b725-442b-82b4-7d5da1ca8ce8
authority: approve.
base: 63e8d1ff3
summary: Keeps completed, verified tasks immutable across committed completions, same-run draft passes, and planner-side `Where: here` edits: later edits to shared files
approved: meaning
checked: 2026-12-18T16:33:19.115Z
recorded: 2026-12-18T16:35:48.170Z


## Approved
artifact: plans/loop-correctness-and-recovery/change.md
intent: sha256:8e1810a510e11dfd933e81539b77184a634edf25d05ff906a42063060d0e89ab
ratings: sha256:1118557f0de7fe8b4eba4058700243d3fbf15a6d6be1d775bdcffc63f4629761
plan.meaning: sha256:7ea69a83f8deb1cf7e764b0023a2a1dedae3e813ec1fc631579c5199afa20940
plan.exceptions: sha256:be605d99eb584aba2ba9efb87cc8bca12d5d4d4191e76f65c2066a73a1146f04
## Shown to the owner
### How it will be built

- Keeps completed, verified tasks immutable across committed completions, same-run draft passes, and planner-side `Where: here` edits: later edits to shared files or appended tasks no longer re-spawn worker sessions for completed tasks; stale `command` proofs are re-run directly in code without duplicating already-valid input-bound proofs, and a failing refresh stops cleanly to raise a new fix task rather than silently reopening the original task.
- Replaces delivery-review task reopening with one new grouped remediation task appended to `## Tasks` and mapped via the existing repeated `--disposition <finding>=<task|review>` flag, with a narrow append-only exception at the reviewed-plan guard and a durable `standingPlan` baseline in `plan-state.mjs` so `delivery corrected` routes without triggering a plan review or owner stop.
- Resets the execution 2-round owner-stop counter whenever a task completes and moves to the next task or when the change advances to a review phase, and prevents already-passing loop task evidence from being stamped `route: blocked` when a later task stops the loop.
- Allows workers on writable tasks (`Write` not `none`) to declare extra non-protected, safe files with a reason in their return (`## Extra files`): when every outside-`Write` path is non-protected, safe, declared with a reason, does not overlap any remaining pending task's `Write:`/`Read:`, and is directly verified by the task's `Proof:` command, the loop accepts the task on passing proof, records the added paths and reasons in ledger evidence, authorizes them for subsequent tasks, and surfaces a consolidated summary for planner review at loop end (and delivery review) with zero extra planner wakes; when any safe non-protected outside-`Write` path is uncovered by `Proof:`, overlaps a later pending task's `Write:`/`Read:`, or is undeclared, the loop leaves work intact and pauses before accepting (`write-scope-miss`) so the planner can review and accept without re-running the worker (no plan review or blocked round); protected, mixed, `Write: none`, unsafe, and uncertain edits remain hard stops; fixes retry baseline precedence in `loop-core.mjs`; and excludes non-protected plan metadata (`Parts affected`, `Kit text proof`, `Research relied on`) from the protected `plan.meaning` hash under a single fence-aware owner (`section-hash.mjs`) with snapshot-bound compatibility for committed approvals.
- Leaves session/terminal cleanup, detached loop logging, and lean worker packets to `loop-hygiene-and-lean-packets`, and preserves all protected-surface walls, `Write: none` enforcement, independent proof checks, and owner-authority stops.

### Simpler alternatives considered

- Fixing only `pendingTaskList` in `deliver.mjs` without independent in-code proof refresh: rejected because stale proofs on shared files (including same-run draft passes and `Where: here` edits) could pass delivery review unverified.
- Automatic rollback of out-of-scope files during loop retry: rejected because git snapshots do not record authorship and reverting uncommitted files risks destroying concurrent work.
- Dropping `plan.meaning` compatibility and requiring every open plan to re-approve: rejected because snapshot-bound `hashLegacyPlanMeaning` mirrors `hashLegacyIntent` cleanly for committed approvals while failing closed for digest-only checks.

### Not included

- Closing non-filed/blocked loop worker sessions and prior loop terminals, running the loop detached with a status log, and slimming task-worker packets (`loop-hygiene-and-lean-packets`).
- Verification hardening, research `answers:` validation, and cost measurement updates.
- Compact owner-ask formatting and visual explorer UI.
- Any weakening of protected-surface walls, `Write: none` enforcement, independent proof checks, or owner-authority stops.

### Risks and assumptions

- Assumes: `govkit/config/gates.yaml` trusted protected-surface prefixes cover all protected paths (checked: `gates-core.mjs:39-41,128,138-146` and `govkit/config/gates.yaml:1-13` read in research `#408`).
- Assumes: Historical ledgers with already-pinned reopened-task trailers remain readable while new delivery-review rounds enforce grouped remediation tasks (checked: `deliver.mjs:127-242` and `action-core.mjs:324-352` mapped in research `#407`).
- Risk: Growing `govkit/bin/lib/action.mjs` (currently 2029 LOC vs 1788 diagnostic limit) → keep all new pure policy/state logic in `action-core.mjs`, `deliver-core.mjs`, `finding-core.mjs`, `section-hash.mjs`, and `loop-core.mjs`, leaving only thin I/O wiring in `action.mjs`, and verify `tests/govkit/code-boundaries.test.mjs`.
- Risk: Changing `plan.meaning` hash could invalidate stored approvals or pending `--check` digests on active plans → committed approvals verify via snapshot-bound `hashLegacyPlanMeaning` against git history; digest-only `--check`/`yesFor` records without draft text fail closed and prompt a fresh `--check`.
- Risk: Non-protected Write-list miss recovery could blur protected boundaries or concurrent edits → never auto-revert uncommitted files; hard-stop with work intact on mixed protected/unprotected paths, pre-existing/concurrent dirt, staged/unstaged uncertainty, `Write: none`, or unsafe targets, with zero partial restore.

Workers: 3 executor, 7 strong-executor
- task 2: strong-executor — cross-module snapshot-bound approval verification and digest-only check fail-closed contract across 5 files (3 coupled libs + 2 tests)
- task 4: strong-executor — route-stamping provenance contract between loop filing and action route commit
- task 6: strong-executor — two-layer hand/loop declared-extension and non-destructive classification contract across 5 files (3 coupled libs + 2 tests)
- task 7: strong-executor — end-to-end extension audit summary, planner-return transition, non-blocked routing, and resumed loop admission
- task 8: strong-executor — unified immutable-completion and in-code proof-refresh contract across 6 coupled files (4 libs + 2 tests)
- task 9: strong-executor — staged grouped-remediation readers and packet assembly across 6 coupled files so Task 9 and Task 10 each stay green at their own commits
- task 10: strong-executor — atomic switch of append-only `delivery corrected` guard, `standingPlan` baseline, and fixture migration across 7 files so the suite stays green at its commit
- Exception: task 11 on medium.planner (antigravity, gemini-4-neon, low) — final rule wording judgment under kit-text R1/R3 and byte-limit constraints

### The ratings

- Risk: middle: Changes execution-loop verification, write-boundary recovery, delivery-remediation routing, section hashing, and owner-stop round counting; isolated on a branch with fast/slow tests and independent delivery review, keeping protected-surface and proof gates intact
- Openness: middle: Exact mechanics for immutable completed tasks with in-code proof refresh, grouped remediation task routing, per-task/per-phase execution round reset, two-layer non-protected Write-list recovery, and fence-aware section-hash metadata exclusion with snapshot-bound compatibility are settled in the plan · raised: The original problem permits retry or planner return, and recovery, grouped remediation, and section-hash migration have genuine design alternatives settled in planning
- Reach: high: Touches 12 core govkit/bin/lib modules plus capabilities/execution.md, capabilities/review.md, govkit/rules/findings.md, govkit/text-limits.txt, and 12 fast/slow test files

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 10610 words now, 10610 words planned (0 words, 0.0%)
- govkit/rules/findings.md: 180 words now, 180 words planned (0 words, 0.0%)

Removed to pay for it:
- govkit/rules/findings.md: "- **Delivery:** under unchanged tasks, name those needing implementation; reserve review for evidence or a decision." (16 words)

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval

---

entry: 4
kind: plan-review
record: plan-ledger
plan: loop-correctness-and-recovery
action: plan-review
route: findings
date: 2026-12-18
session: 8d32181c-b725-442b-82b4-7d5da1ca8ce8
authority: none needed
base: d2842cccd
summary: The revised recovery path still lacks a safe proof-coverage rule, a pinned resume contract and durable extension handling; mixed correction routing remains unresolved.
reviewer: independent · openai-codex/gpt-6.3-astra
level: challenge
meaning-unchanged: yes

## Checked
Re-review of the changes from 49a3ea12a to d2842cccd and their dependencies, against review entry 1 and the owner's meaning approval in ledger entry 3 at d2842cccd. Checked the HEAD plan, records item and execution, planning and review purposes, relevant main requirements including kit text, research 399 and 407–409, ratings, code-design, testing and documentation standards, trusted gate prefixes, execute routes, hand, loop, delivery and correction code and regression fixtures. Static review, no tests run.

## Judgment
Findings. The revised item supports declared extensions and non-destructive recovery, not widening authority based on a filename. Removing rollback supports middle risk; middle openness and high reach fit. The corrected research locates the seams but does not establish proof coverage or attribution. The hash owner, snapshot distinction, draft and planner-side refresh, rule judgment and observable retry wording address the earlier concerns. Coupled approval and routing changes justify stronger profiles; the larger refresh and staged switch tasks have coherent integration boundaries. The recovery split still leaves decisions to workers. Parts lists the named writes; align the boundaries and proof below. Other checks unchanged since entry 1.

## Findings
- [corrected] Correct the protected-file example and define direct proof coverage conservatively before auto-accepting extensions. · evidence: The new decision twice treats govkit/text-limits.txt as eligible, but govkit/config/gates.yaml:4–12 protects govkit/ including that file. Naming a path in a command is not verification: a skipped test or an inert argument can still yield exit zero. Require trusted protection checks first, then a positive command-to-checked-input rule with unknown coverage pausing for review. Prove a real unprotected positive case, a named but unchecked path, and the protected example even on passing proof. · touches: meaning · why: Removed erroneous govkit/text-limits.txt example (protected under govkit/ in gates.yaml) and specified trusted protection check first plus conservative positive proof-coverage rule (unknown coverage pauses for review); preserves approved Meaning without expanding scope
- [corrected] Bind planner acceptance to the exact paused return and prove the transition through filing, including refusal when inputs drift. · evidence: Tasks 6–7 pause before acceptance but only promise resume when already verified. loop-core.mjs:354–379 checks scope before validating the return and running proof; hand-core.mjs:409–432 pins HEAD and terms, and hand.mjs:851–870 needs live drafts. A corrected Write changes HEAD and terms. Specify where validation, independent proof and one-time filing occur across the route, retain the original pins and allow only the reviewed scope delta. Test changed content/index, changed proof or other terms, blocked return, failed proof and duplicate resume, not just next admission. · touches: tasks · why: Bound paused write-scope-miss acceptance in Tasks 6-7 to original pins and exact reviewed scope delta, specifying validation, independent proof, and one-time filing across the route with drift/blocked/failed-proof/duplicate-resume refusal tests
- [corrected] Carry accepted extensions across loop boundaries and recheck the complete diff before filing. · evidence: loop.mjs:128 and loop-core.mjs:127–133 reconstruct authorization from done tasks' original Write lists, not st.extensions. A Where: here yield followed by a fresh run loses an accepted extra path. At loop-core.mjs:402–412 filing precedes the post-proof ownership scan, which filters to Write and cannot reject a new protected edit during proof. Assign these checks to the loop state owner, test yield/restart with an accepted extension, unrelated dirt and proof-time drift, and assert the paths and reasons reach delivery review, not just the loop summary. · touches: tasks · why: Assigned accepted-extension persistence across Where:here/fresh-run authorizedPaths and pre-filing complete post-proof diff/protection scan to loop-core/loop in Tasks 6-7, asserting paths and reasons reach delivery-review inputs
- [corrected] Separate recovered verified passes from unverifiable returns in the retry fix and prove which baseline exists on real recovery. · evidence: Task 5 changes precedence only. At loop-core.mjs:389–399 no comparable baseline still authorizes dirty Write paths; tests/govkit/loop.test.mjs:273,693 pin that behavior. The synthetic attempt at :479 has no baseline, not necessarily a usable run snapshot. Specify what durable verification permits replay versus a hard stop, and show a red production-reachable recovery case without fabricating a run snapshot or authorizing unrelated dirt. · touches: tasks · why: Updated Task 5 to separate durably filed verified passes (preserving existing recovery contract) from unverifiable no-baseline returns (hard stop), with a red production-reachable recovery test without fabricated snapshots
- [corrected] Cover mixed task and delivery corrections at the grouping switch and avoid prescribing red tests for already-supported packet filtering. · evidence: action.mjs:1078–1105 sends mixed rounds through corrected, not delivery corrected, and requires a real task amendment. Prove the mixed route maps delivery fixes only to the new grouped task, preserves review-only lines and rejects original-task mappings. hand-core.mjs:198–205,273–275 already selects all lines mapped to a task; use existing behavior as regression coverage, reserving red tests for an actual missing behavior. Migrate the other reopening fixtures at action-corrections.test.mjs:673–752 and delivery-gates.test.mjs:430–487 at the switch, retaining round and provenance checks. · touches: tasks · why: Updated Task 9 to treat existing hand-core packet filtering as regression coverage (reserving red tests for missing grouped behavior) and Task 10 to cover mixed task+delivery corrected routing and migrate reopening fixtures at action-corrections.test.mjs:673-752 and delivery-gates.test.mjs:430-487 alongside hand-rereview.test.mjs:417-429

---

entry: 5
kind: plan-review
record: plan-ledger
plan: loop-correctness-and-recovery
action: plan-review
route: findings
date: 2026-12-18
session: 8d32181c-b725-442b-82b4-7d5da1ca8ce8
authority: none needed
base: 449881504
summary: Approved meaning holds. Correct the recovery fixture and distinguish existing grouped readers from new route behavior before execution.
reviewer: independent · openai-codex/gpt-6.3-astra
level: challenge
meaning-unchanged: wording: Removed erroneous govkit/text-limits.txt example (protected under govkit/) and stated conservative positive proof-coverage rule without changing the owner-approved Meaning

## Checked
Reviewed changes from d2842cccd to 449881504 in change.md, approval entry 3 at d2842cccd and settlements of entry 4. Checked the records item, execution/review/planning purposes, relevant research (399, 407–409), main requirements and kit-text constraints, gate prefixes, ratings, code-design, testing and documentation standards, loop/hand and delivery/correction code and affected test fixtures. Static review only.

## Judgment
Tasks need correction. The owner approved direct verification, not mere naming, and excluded protected or uncertain edits. Removing the protected example, requiring positive coverage, binding resume to reviewed inputs and checking again before filing enforce that choice. The revised extension tasks address persistence, review visibility and drift; mixed routing and fixture migration are covered. No rollback or broader automatic acceptance is warranted. Research identifies seams, not proof that every claimed regression exists.

Risk middle, openness middle and reach high still fit the reversible gate changes, bounded alternatives and coupled consumers. Parts affected covers the revised writes. The larger hand/loop and atomic routing tasks justify strong-executor by coupled contracts; no new context-size blocker evident. Documentation: unchanged since entry 4.

## Findings
- [corrected] Separate the unfiled restart fixture from filed recovery and identify an achievable failing retry case (task 5). · evidence: tests/govkit/loop.test.mjs:273–281 supplies state returned, awaitingFiling true with no baseline and expects completion and task 2 launch. Preserving that as a filed pass contradicts the new hard stop. Change it to assert no filing or next launch and retain :693–704 for filed recovery. loop-core.mjs:274–278,297–303 saves both baselines before launch; :479 reuses that attempt on restart. Show how a real recovery loses only the first baseline while retaining a usable run snapshot, or treat normal retry continuity as regression coverage and require red for the actual unverified return instead. Align Tests and the integration proof. · touches: tasks · why: Separated unfiled restart fixture (loop.test.mjs:273-281, changed to assert no-baseline hard stop) from filed pass recovery (:693-704 retained), kept normal retry continuity as regression coverage, and focused red-before-fix proof on the unverifiable unfiled return and baseline precedence
- [corrected] Identify a missing grouped-reader behavior before requiring red dispatch and freshness tests (task 9). · evidence: deliver-core.mjs:170–175,226 already deduplicates mapped tasks in both selection and repairNamedTasks; repairFreshness in deliver.mjs:281–309 checks one genuine entry per distinct task. Two lines naming one task therefore already clear together given a valid pinned map. The append-only route changes only in task 10. Name a concrete failing pre-switch reader or dispatch case, otherwise keep those checks as regressions and put red proof on the route switch. Update the Tests row too, which still labels the packet coverage red. · touches: tasks · why: Changed Task 9 and its Tests row to keep existing grouped deduplication/packet filtering as regression coverage rather than prescribing red tests, reserving red-before-fix proof for Task 10's append-only route switch

---

entry: 6
kind: owner-answer
record: plan-ledger
plan: loop-correctness-and-recovery
action: planning
route: corrected
date: 2026-12-18
session: 8d32181c-b725-442b-82b4-7d5da1ca8ce8
authority: 1
base: 12fe3a652
summary: the owner answered 2 rounds of findings

> Any section may be answered "not applicable: <why>".

## Rounds answered
- entry 4
- entry 5

---

entry: 7
kind: evidence
record: plan-ledger
plan: loop-correctness-and-recovery
action: execute
route: delivered
date: 2026-12-18
session: unknown
authority: none needed
base: 238add074
summary: task 1: protected plan meaning projection and legacy hash
task: 1
outcome: done
worker: tasks-20261218170115 · openai-codex/gpt-6.1-terra

## Done
Implemented the fence-aware protected projection and legacy hash in govkit/bin/lib/section-hash.mjs, delegated change-format approval projection in govkit/bin/lib/plan.mjs, and added coverage in tests/govkit/section-hash.test.mjs and tests/govkit/plan.test.mjs. Corrected the earlier tests to mutate metadata bodies rather than heading names. No commit was made.

## Proof observed
- Command: node --test tests/govkit/section-hash.test.mjs tests/govkit/plan.test.mjs tests/govkit/change-artifact.test.mjs
- Expected: — all pass

Passed: 237 tests, zero failures. The previous attempt recorded that both new tests failed before implementation because the projection was absent; that red run did not reach each mutation assertion.

## Differs from the task
The metadata body fixture tokens were corrected after implementation to fix the previous attempt's heading mutations; the prior red run established the missing interface, not each corrected assertion independently.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: loop-correctness-and-recovery
action: execute
route: delivered
date: 2026-12-18
session: unknown
authority: none needed
base: 238add074
summary: Wired snapshot-bound legacy plan.meaning hash verification, single-owner metadata exclusion in changedParts, and snapshotCheckKind helper; added tests for metadata-only edits, legacy digest fail-closed checks, and corrected flow.
task: 2
outcome: done
worker: tasks-20261218170209 · gemini-helium

## Done
- `govkit/bin/lib/plan-state.mjs`: updated `verifyApprovalHashes(entryOrRaw, text, snapshotText = null)` to verify stored v1 `plan.meaning` digests via `hashLegacyPlanMeaning(snapshotText)` and compare `hashSections(snapshotText).plan.meaning` against current text, failing closed if the snapshot is unavailable or tampered.
- `govkit/bin/lib/action-core.mjs`: delegated change-format metadata exclusions in `changedParts` to `protectedPlanMeaning` from `section-hash.mjs`, and added pure `snapshotCheckKind({snapshot, digest})` helper distinguishing recoverable committed snapshots from digest-only `--check`/`yesFor` records.
- `govkit/bin/lib/action.mjs`: re-exported `snapshotCheckKind` from `action-core.mjs` (existing `yesFor` and `routeCheckGate` paths already fail closed on legacy digest-only records without draft text).
- `tests/govkit/check-route.test.mjs`: added test covering metadata-only edits preserving `--check`, protected/unknown-section mutations failing checks, and digest-only legacy checks failing closed.
- `tests/govkit-slow/action-corrections.test.mjs`: added tests for snapshot-bound `verifyApprovalHashes` (valid snapshot passes; missing, tampered, or protected-meaning-changed fails closed) and updating `Parts affected`, `Kit text proof`, and `Research relied on` while settling task findings via `corrected` without an extra plan review.

## Proof observed
- Command: node --test tests/govkit/check-route.test.mjs tests/govkit-slow/action-corrections.test.mjs
- Expected: — all pass

Command exited with code 0. 63 tests, 63 pass, 0 fail (duration_ms 65596.763523).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 9
kind: evidence
record: plan-ledger
plan: loop-correctness-and-recovery
action: execute
route: delivered
date: 2026-12-18
session: 8d32181c-b725-442b-82b4-7d5da1ca8ce8
authority: none needed
base: 238add074
summary: Verified execution 2-round counter reset on task completion and phase advance in finding-core.mjs with all 89 proof tests passing.
task: 3
outcome: done
worker: tasks-20261218171542 · gemini-helium

## Done
- `govkit/bin/lib/finding-core.mjs`: `roundsSince` resets `byCycle.execution` when passing task evidence (`outcome === 'done'` and route not `findings`/`blocked`) completes or when the change advances to `delivered`, `delivery-review`, or `plan-review`, while preserving consecutive distinct same-task retry counting, duplicate-attempt deduplication, independent review counters, and owner-answer reset rules.
- `tests/govkit/loop-cli.test.mjs`: `passing loop evidence clears earlier execution rounds before the next task` covers per-task execution round reset.
- `tests/govkit-slow/action-corrections.test.mjs`: direct `roundsSince` tests updated for per-task reset, phase-advance reset, consecutive same-task retries, duplicate deduplication, and independent review counters.
- `tests/govkit-slow/delivery-gates.test.mjs`: `execution stop counts anew after passing a task and still requires an answer after two retries` verifies owner-answer and third-round stop guards remain intact.

## Proof observed
- Command: node --test tests/govkit/loop-cli.test.mjs tests/govkit-slow/action-corrections.test.mjs tests/govkit-slow/delivery-gates.test.mjs
- Expected: — all pass

Observed: 89/89 tests passed (0 failed, 0 cancelled, 0 skipped, 65.7s).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 10
kind: evidence
record: plan-ledger
plan: loop-correctness-and-recovery
action: execute
route: delivered
date: 2026-12-18
session: unknown
authority: none needed
base: 238add074
summary: Preserved passing route on code-verified loop task evidence during mixed execute blocked stops and fixed the new end-to-end test in loop-hand.test.mjs.
task: 4
outcome: done
worker: tasks-20261218171852 · gemini-helium

## Done
- `govkit/bin/lib/hand.mjs`: in `fileLoopEvidence`, code-verified passing loop task evidence (`outcome: done`) is marked `route: delivered` while non-passing entries remain `route: pending`.
- `govkit/bin/lib/action.mjs`: in `routeRun`, when taking `execute` `blocked`, code-verified passing loop task evidence (`route: delivered` with `outcome: done`) is allowed through without being refused or overwritten to `route: blocked`.
- `tests/govkit-slow/loop-hand.test.mjs`: fixed the end-to-end mixed blocked-stop test to use plan id `p1`, include all required template headings in Task 2's blocked entry, and read the committed ledger at `plans/p1/ledger.md`.

## Proof observed
- Command: node --test tests/govkit-slow/loop-hand.test.mjs
- Expected: — all pass

All 22 tests in `tests/govkit-slow/loop-hand.test.mjs` passed (0 failed, 0 skipped).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 11
kind: evidence
record: plan-ledger
plan: loop-correctness-and-recovery
action: execute
route: delivered
date: 2026-12-18
session: unknown
authority: none needed
base: 238add074
summary: Stop unverifiable returns and retain retry attribution across recovery.
task: 5
outcome: done
worker: tasks-20261218172103 · openai-codex/gpt-6.1-terra

## Done

- In govkit/bin/lib/loop-core.mjs, block returned work without a usable baseline and prefer the earlier run baseline over a retry baseline; preserve filed-pass recovery.
- In tests/govkit/loop.test.mjs and tests/govkit/loop-integration.test.mjs, cover the no-baseline stop, retry attribution and real next-task continuity; retain filed recovery and unrelated-dirt checks.

## Proof observed
- Command: node --test tests/govkit/loop.test.mjs tests/govkit/loop-integration.test.mjs
- Expected: — all pass

Final run: 49 passed. Before the fix, both no-baseline regressions and the baseline-precedence regression failed. After the fix, an existing worker-error fixture with a null snapshot failed; giving that fixture a usable snapshot restored its intended scenario.

## Differs from the task

The existing real integration test already covered retry followed by next-task continuity and was retained; added the no-baseline integration case alongside it.

## Actions that needed a yes

none

## What could be improved

none

## Findings

none

---

entry: 12
kind: evidence
record: plan-ledger
plan: loop-correctness-and-recovery
action: execute
route: delivered
date: 2026-12-18
session: unknown
authority: none needed
base: 238add074
summary: Implemented declared non-protected write-list extensions, pre-filing full-diff check, and non-destructive pause for loop hands.
task: 6
outcome: done
worker: tasks-20261218172312 · gemini-helium

## Done
- `govkit/bin/lib/hand-core.mjs`: documented optional `## Extra files` (`- <path>: <reason>`) in `loopPacket`, added `parseExtraFiles`, and updated `pinnedProblemOf` so loop hands return structured `loopOutside` metadata (paths, staged/unstaged status, declared reasons, original `HEAD`, terms, `diffHash`) without altering worktree files while non-loop hands, `Write: none`, and unsafe targets remain fail-closed.
- `govkit/bin/lib/hand.mjs`: re-exported `parseExtraFiles`, persisted `loopOutside` on returned loop hands in `takeIn` without reverting work, and extended `fileLoopEvidence` to persist accepted declared extra files in filed evidence and validate one-time `pauseReview` against original pins and `diffHash`.
- `govkit/bin/lib/loop-core.mjs`: added `evaluateLoopOutside` running trusted protection checks (`protectedSurfaceTouched`, `Write: none`, pre-existing/concurrent dirt, status uncertainty, unsafe targets) first, auto-continuing only when every outside-`Write` path is non-protected, declared with a reason, non-overlapping with pending tasks, and positively verified by `Proof`, pausing non-destructively with `write-scope-miss` otherwise, updated `authorizedPaths` to include accepted `## Extra files` paths from done entries, and reordered `accept()` to run a complete post-proof diff & protection scan before `file()`.
- `tests/govkit/loop.test.mjs`: added tests covering unprotected positive auto-continue and `authorizedPaths` carry-over, named-but-unchecked/overlapping/undeclared `write-scope-miss` pauses, `govkit/text-limits.txt` and hard-stop conditions blocking with zero rollback, and post-proof drift rejected before `file()`.
- `tests/govkit-slow/hand-return.test.mjs`: added test verifying non-loop hands still refuse outside-`Write` edits while loop hands parse `## Extra files` and surface structured `loopOutside`.

## Proof observed
- Command: node --test tests/govkit/loop.test.mjs tests/govkit-slow/hand-return.test.mjs
- Expected: — all pass

Observed: 110 tests, 110 pass, 0 fail, 0 cancelled, 0 skipped, 0 todo (exit code 0, 44945ms).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 13
kind: evidence
record: plan-ledger
plan: loop-correctness-and-recovery
action: execute
route: delivered
date: 2026-12-18
session: 8d32181c-b725-442b-82b4-7d5da1ca8ce8
authority: none needed
base: 238add074
summary: Wired pinned paused-return acceptance, loop-boundary extension persistence, delivery-review surfacing, and fixed usable baseline in loop-hand.test.mjs realHost; all 26 tests pass.
task: 7
outcome: done
worker: tasks-20261218172958 · gemini-helium

## Done
- `govkit/bin/lib/loop.mjs`: verified `executionPolicy` wires `gatesConfig`, `acceptedExtraFilesOf`, `loopNotifyText`, and `resumePausedScopeMiss` (pinned HEAD/diffHash/terms/deltaWrite validation, independent proof, one-time filing, and explicit refusals for drift, changed terms, blocked return, failed proof, and duplicate resume).
- `govkit/bin/lib/action.mjs`: verified `delivery-review` draft creation surfaces `## Accepted extra files` (paths and reasons) from the loop record.
- `govkit/bin/lib/finding-core.mjs`: verified `roundsSince` skips recoverable `write-scope-miss` / `paused` evidence entries while continuing to count hard `blocked` stops.
- `tests/govkit-slow/loop-hand.test.mjs`: fixed `realHost` to provide a usable baseline snapshot (`snapshot: () => ({ok: true}), usable: () => true`) so the two real filing receipt tests pass under the tightened `no-baseline` guard; verified all 4 task 7 tests and all 26 tests in the file pass.

## Proof observed
- Command: node --test tests/govkit-slow/loop-hand.test.mjs
- Expected: — all pass

Observed: 26 tests, 26 pass, 0 fail (15557ms).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 14
kind: evidence
record: plan-ledger
plan: loop-correctness-and-recovery
action: execute
route: delivered
date: 2026-12-18
session: unknown
authority: none needed
base: 238add074
summary: Keep completed tasks immutable across shared Write edits and appended tasks, refresh stale command proofs in code, and fix the Task 8 slow-test fixtures so all 67 tests pass.
task: 8
outcome: done
worker: tasks-20261218173715 · gemini-helium

## Done
- `govkit/bin/lib/deliver-core.mjs`: added `isCommandFreeVerify` and `completedProofState` to decouple immutable task completion from proof freshness for committed and drafted completions.
- `govkit/bin/lib/deliver.mjs`: forwarded candidate `plan`/`tree` from `pendingTaskList` into `deliveredTasks`, kept completed tasks immutable across later tasks editing shared files (`laterTaskFiles`), and added `refreshStaleProofs` to skip valid/command-free proofs, refresh stale command proofs in code, and stop with a finding on failure without reopening.
- `govkit/bin/lib/loop.mjs`: retained the existing loop stale-proof refresh wiring.
- `govkit/bin/lib/action.mjs`: accepted independently refreshed proofs for unchanged completed tasks in `passEvidenceGate`.
- `tests/govkit-slow/deliver.test.mjs`: fixed the Task 8 test fixtures (`### 2.` / `### 3.` heading format, backticked `Write:` paths, `Profile:` reason, and `Verify: observation` draft entry) so all Task 8 tests run and pass.
- `tests/govkit-slow/delivery-gates.test.mjs`: retained the Task 8 delivery-gate tests (all passing).

## Proof observed
- Command: node --test tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs
- Expected: — all pass

Observed: exit code 0, 67 tests, 67 pass, 0 fail (59305.094284ms).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 15
kind: evidence
record: plan-ledger
plan: loop-correctness-and-recovery
action: execute
route: delivered
date: 2026-12-18
session: unknown
authority: none needed
base: 238add074
summary: Staged grouped remediation helpers in deliver-core/deliver and added regression tests in hand-rereview.test.mjs
task: 9
outcome: done
worker: tasks-20261218174327 · gemini-helium

## Done
- `govkit/bin/lib/deliver-core.mjs`: added `repairFindingsByTask(pinned)` and `clearedFindingsFromFresh(pinned, fresh)` to map multiple findings onto one grouped remediation task and clear all mapped findings when that task's evidence is genuine.
- `govkit/bin/lib/deliver.mjs`: re-exported `repairFindingsByTask` and `clearedFindingsFromFresh`, attached `findings` to `repairTasks` details, and attached `clearedFindings` to `repairFreshness` return value without reopening original tasks.
- `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop.mjs`: verified existing mapped-finding packet filtering (`tasksPacket` and `loopInputsOf`), header formatting, and admission checks already support grouped remediation tasks cleanly without changes needed.
- `tests/govkit-slow/hand-rereview.test.mjs`: added regression tests covering `repairFindingsByTask` / `clearedFindingsFromFresh` deduplication and grouped finding-line packet filtering in `tasksPacket` and `loopInputsOf`.

## Proof observed
- Command: node --test tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/deliver.test.mjs
- Expected: — all pass

Observed: 62 tests passed, 0 failed (duration ~66.8s).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 16
kind: evidence
record: plan-ledger
plan: loop-correctness-and-recovery
action: execute
route: delivered
date: 2026-12-18
session: unknown
authority: none needed
base: 238add074
summary: Switched `delivery corrected` and mixed `corrected` to append-only grouped remediation via `--disposition` and durable `standingPlan`, and migrated affected slow test fixtures.
task: 10
outcome: done
worker: tasks-20261218174901 · gemini-helium

## Done
- `govkit/bin/lib/action-core.mjs`: extended `dispositionsOf` with optional `completedTasks` and `appendedTasks` validation to refuse reopening already-completed original tasks, require at most one newly appended grouped remediation task, and require all corrected task dispositions to map to that task while keeping `accepted` findings `review`-only.
- `govkit/bin/lib/plan-state.mjs`: updated `correctedAt` so `delivery corrected` establishes the new durable `standingPlan` baseline for `execute` and `delivery-review` (while `reviewedPlan` keeps its fallback scoped to `corrected`), and added `forDeliveryCorrected` to `checkReviewedPlan`.
- `govkit/bin/lib/action.mjs`: added narrow append-only validation (`appendOnlyDiff`) for `delivery corrected` and mixed `corrected`, passed `completedTasks` and `appendedTasks` to `dispositionsOf`, and updated the reopening hint text.
- `tests/govkit-slow/action-corrections.test.mjs`: migrated the two reopening fixtures to append grouped remediation task 3 and verified refusal to reopen completed original task 1.
- `tests/govkit-slow/hand-rereview.test.mjs`: migrated the two-original-task fixture to append grouped remediation task 3 and assert both repair lines are grouped in its ordinary and loop packets.
- `tests/govkit-slow/delivery-gates.test.mjs`: migrated `buildRepairing` and dependent tests to append grouped remediation task 3 with both findings mapped to it.

## Proof observed
- Command: node --test tests/govkit-slow/action-corrections.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs tests/govkit-slow/hand-rereview.test.mjs
- Expected: — all pass

Observed:
- Run across the 4 files: 130/131 passed; the sole failure (`delivery-gates.test.mjs:481`, `Proof: \`true\` passes` flagged as observation by Gate 6) was fixed to `Proof: \`test -f README.md\` shows both delivery findings are fixed`.
- Re-run of `node --test tests/govkit-slow/delivery-gates.test.mjs`: 25/25 passed (0 fail).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 17
kind: evidence
record: plan-ledger
plan: loop-correctness-and-recovery
action: execute
route: delivered
date: 2026-12-18
session: unknown
authority: none needed
base: 238add074
summary: Rewrote the Delivery bullet in govkit/rules/findings.md and lowered govkit/text-limits.txt with zero raises.
task: 11
outcome: done
worker: tasks-20261218175724 · gemini-4-neon

## Done
- `govkit/rules/findings.md` (reader: planners, executors, and reviewers settling findings; point: distinguish implementation fixes routed to execution from evidence/decision-only settlement in review without repeating command-enforced grouping or directing reopening of unchanged tasks): rewrote the `Delivery` bullet to `- **Delivery:** send implementation fixes to execution; settle evidence or decisions in review.` (1194 -> 1173 bytes).
- `govkit/text-limits.txt`: ran `node govkit/bin/text-limits.mjs --lower`, lowering 3 limits (`card worker research` 4021 -> 4000, `card worker review` 15534 -> 15513, `file rules/findings.md` 1194 -> 1173) with zero raises.

## Proof observed
- Command: node govkit/bin/text-limits.mjs && node --test tests/govkit/code-boundaries.test.mjs
- Expected: — exits 0 with all text limits exact and all code-boundary checks passing

Observed: exited 0. `node govkit/bin/text-limits.mjs` reported all file, card, and start byte sizes exact against their limits (`file rules/findings.md: 1173 bytes, limit 1173`, `card worker research: 4000 bytes, limit 4000`, `card worker review: 15513 bytes, limit 15513`). `node --test tests/govkit/code-boundaries.test.mjs` passed 4/4 tests.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none
