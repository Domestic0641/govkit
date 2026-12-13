# Plan: atomic-task-slicing

Items: atomic-task-slicing
Risk: high: A weak task boundary could accept unauthorized tracked edits or evidence for a different proof without making the mistake visible.
Openness: middle: There is a real choice between recording only the handed task and also measuring its net edit boundary at return.
Reach: high: The contract links all task-writing approval paths, plan validation, worker selection, hand-over records and return evidence.

## Executive summary
- Make each task one small job. List the files they can edit, the files they only need to read, and how to tell when the job is done.
- Keep a code change and its direct test in the same task unless the planner explains why they need to be split.
- Send simple, checkable jobs to a low-cost worker. Send jobs that need judgment or final wording to a worker suited to that work, with the same clear limits.
- For each low-cost mechanical job, govkit saves a structured record of the assignment before work starts and checks the return against it. The existing approval and review steps stay the same.

## Parts affected
- `govkit/records/plan.md`: write/read lists, direct-test exceptions and explicit mechanical eligibility · used by: planners and plan reviewers
- `govkit/cards/execute.md`: defer grouping and dispatch instructions to the command · used by: the execution session
- `govkit/bin/lib/plan.mjs`: parse exact path lists, explicit eligibility and the fixed criteria; check file steps, proof shape and exclusions · used by: plan submission, review and handing
- `govkit/bin/lib/record-cmd.mjs`: enforce the new format when tasks are submitted · used by: all paths that write tasks
- `govkit/bin/lib/action.mjs`: retain the plan's format decision and existing approval and review gates, check task format at routes, and recommend one eligible task per hand · used by: planning and execution
- `govkit/bin/lib/hand.mjs`: pin and verify a single eligible assignment, and prevent an invalid or unverifiable return from counting as evidence · used by: the existing dispatch, retry and return commands
- `govkit/bin/lib/deliver.mjs`: expose or reuse existing Git snapshot primitives without changing delivery check policy · used by: return boundary comparison and existing consumers
- `govkit/text-limits.txt`: recalculate changed kit text and rendered card sizes · used by: repository check and acceptance
- `tests/govkit/`: focused format, path, batch, dispatch and return regression proofs · used by: delivery verification
- `new: govkit/audit/atomic-task-slicing-trial.md`: retain observed local trial evidence · used by: the delivery reviewer
- Evidence read: the earlier task-slicing and execution-loop research, the current planning follow-up inventory, and the committed planning-redesign, small-tests and profile-sets ledger evidence sampled there.

## Actions that need a yes
- Create and use a disposable test project inside this change's folder, then remove only that test project and the test files created for it. No other projects, Windows hosts, installation, publishing, or live systems.

## What changes where
| Part | Where | What changes |
|---|---|---|
| Simple job | Low-cost worker | Fix blank search so it returns no results. Edit the search code and its test. Run one short check with a stated result. |
| Job that needs judgment | Worker suited to the job | Rewrite the setup section so a new user knows when they need an account. Edit only the guide. A reviewer compares it with what a new user sees. The strong architect writes final wording. |
| Hand-off | One record per mechanical task | Govkit saves the task, the file lists, the check, the expected result, and the starting file state. That record is the manifest; there's no separate one for the whole plan. |
| Return | Before counting a pass | If the task terms changed, the worker left an edit outside the list, or govkit can't check, keep the work and flag the problem. No automatic retry or cleanup. |
| Trial | Disposable local project | Check whether a low-cost worker can return code and a passing direct test without planner repair. One pilot, then three counted runs if setup works. At most six launches and US$2 in total. |

## Kit text proof
| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/records/plan.md` | remove | A task states outcomes. | template | Replace with the judgment about the one behavior and its paired test. |
| `govkit/records/plan.md` | add | A task states one small outcome and includes its direct test, or records why they must stay separate. | template | The planner must judge pairing and record exceptions. |
| `govkit/records/plan.md` | remove | Read: the files read to write the task: the code, the tests and the texts it changes, and any test, card or rule that today says the opposite. | template | Read no longer includes writable files. |
| `govkit/records/plan.md` | remove | the file is written the same way as in Read, or `(no file)`. | template | Steps that write use the Write list. |
| `govkit/records/plan.md` | add | Use eligible for a small task with one short command, no judgment or final wording, and the cheap-executor profile. | template | The author records the eligibility judgment before assignment. |
| `govkit/records/plan.md` | remove | Read: <the files read to write the task: … and any test, card or rule that today says the opposite> | template | Replace the draft field with the two lists. |
| `govkit/records/plan.md` | add | Write: <backticked edit files, or none> | template | Field for the edit boundary. |
| `govkit/records/plan.md` | add | Read: <backticked read-only files, or none> | template | Field for context that confers no edit authority. |
| `govkit/records/plan.md` | add | Mechanical: <eligible, or ineligible: reason> | template | Field for checking the eligibility decision. |
| `govkit/records/plan.md` | remove | The test is what it costs in money and in the planning session's context: will the tasks crowd that context, or is starting a worker for one small correction wasteful. | template | The preceding field already asks which is cheaper for a small bounded edit. |
| `govkit/cards/execute.md` | remove | Use the fewest workers. | command | The command picks the appropriate grouping without overriding an eligible task's boundary. |
| `govkit/cards/execute.md` | remove | Hand tasks sequentially … and hand the next group when the last one is back. | command | The command chooses the grouping; the card keeps the order of work. |
| `govkit/cards/execute.md` | add | Hand the next task or group the command names when the last one is back. | card | Only execution needs the order; the command supplies the grouping. |

## Simpler alternatives considered
- We could check only that the assignment wording stayed the same. That would miss edits outside the allowed files.
- We could just name files in the instructions. That would leave it unclear which files the worker may edit and which are there for context.

## Decisions
### What should govkit check when a worker returns?
- **Ask:** Should govkit check both that the assignment stayed the same and that the worker stuck to the edit list, or just check the assignment?
- **Choice:** Check both. Save the terms and starting file state before sending one mechanical task. If the terms change or the worker leaves an edit outside the list, keep the work but don't count it as a pass.
- **Why:** Govkit catches the problem at the hand-off without asking you for another approval.
- **Rejected:** Checking the assignment alone can't tell us whether an edit was left outside the list.

### Details for writing and checking the tasks
- **Choice:** Use exact repository-relative files; read and write lists cannot overlap and each edit must fit both its task and plan. Have the planner record why a direct test is separate or a task is not mechanical. Send each eligible task on its own only after the usual approvals and checks; work on hold stays on hold and work done in place has no hand-off. Pin any approved special actions as well as the task and Git baseline. Compare the index and worktree as needed to detect masking; include newly untracked non-ignored files, deletions and both sides of renames. Keep prior retry edits only if attributable to the same task and within scope, and change scope or proof only through the ordinary correction path. Preserve the old rules for pre-existing plans and outstanding hands, but never let missing fields select them for a new plan. In the live trial allow at most two setup fixes and report reached runs and passes, not a general success rate.
- **Why:** These details keep the check honest across the existing ways of working without adding a new approval or storage system.
- **Rejected:** Treating missing information as permission to proceed.

### Two exceptions for this change only
- **Choice:** The owner chose “1” to approve and begin, then answered “Yes” to both named exceptions. The planned tests may be committed with the code through the regular route, but a separate test-only hand must establish the expected old-code result before implementation. The planner alone may set up and run the approved local scratch trial, including local fixture commits inside the disposable project. Its real task worker still commits nothing. Neither exception permits work outside the change folder, installation, publication, change-branch trial commits, or any increase to the trial caps. Record both exceptions with the owner's words as waived, not passed.
- **Why:** There is no task checkpoint, and handing fixture commits to a worker would conflict with the no-commit rule. The approval, scope, and fresh review of the actual change are unchanged.
- **Rejected:** A manual change-branch checkpoint or letting a trial worker commit.

## Risks and assumptions
- Assumes: the existing hand-off can save and check these terms without changing delivery review (checked: read the current hand-off and approval code; still to be tested in use).
- Risk: a worker can make and undo an edit before the check → govkit checks the changes left behind; this isn't a sandbox or a record of every edit.
- Risk: a worker can weaken what a test covers without changing its command → keep the expected result fixed, reject a substitute check, and still have the reviewer judge whether the evidence shows the right behavior.
- Risk: a direct test can pass while something else breaks → keep the normal project checks and independent review.
- Risk: the new instructions make the kit longer → cut repeated wording first and show any increase when asking you to accept the change.

## How each scenario is shown
| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| atomic-task-slicing | Tasks are sliced for cheap execution with clear edit boundaries | Code and direct test paired by default | A small code change and the test that shows it works appear in the same task, or the plan says why they are separate. | owner |
| atomic-task-slicing | Tasks are sliced for cheap execution with clear edit boundaries | Allowed edit files separated from read files | Each task shows which files the worker can edit and which are there only for context. | owner |
| atomic-task-slicing | Tasks are sliced for cheap execution with clear edit boundaries | Eligibility for cheap mechanical execution stated | Each task says whether a low-cost worker can do it with a short check, and gives a reason when it cannot. | owner |
| atomic-task-slicing | Tasks are sliced for cheap execution with clear edit boundaries | A worker weakens a check | A return that substitutes weaker criteria or leaves an edit outside its approved list cannot count as a pass. | proof |

## Not included
- No hard file-count cap, general test-discovery feature, or new task-editing command.
- The dependent mechanical execution loop owns automatic proof execution, retries, escalation, background progress and notifications. No agent sandbox, audit of transient edits, or change to delivery review or acceptance.
- Leave research completeness and the rules trim separate; the rules trim shares the size list, not task policy. No planning follow-ups are taken up by this item.

## Research relied on
- #131 — historical ledgers support direct pairing and bounded tasks, not a numerical cap or a controlled success-rate claim; the established practice supports fixed terms and a baseline.
- #198 — planning follow-ups are adjacent, not implicit scope; the approval paths authorize tasks at different points.
- #205 — completed the source trace for format provenance, current approval and model resolution, return filing and correction reuse, shared test builders, and the trial record. This replaces reliance on the earlier budget-stopped trace, which was not separately disclosed at the first approval. Use content-aware Git snapshots, not the suggested name-list comparison: modifying an already-dirty file can leave all three name lists unchanged. The new report is source evidence, not runtime proof.

## Tasks

### Tests

- Before any implementation, return the four test-only tasks together. Inspect the uncommitted test-only diff and record the old-code results. A deliberate assertion showing the old behavior is the expected baseline; unrelated failure, an unexecuted assertion, or a silently skipped case is a blocker. Reuse the identical assertions for the green proofs. Do not commit early: the owner's test ordering exception covers only the timing of the commit.
- Exact task boundaries and eligibility · loose path parsing or an omitted field silently widens the write list · table-driven in-process parser and validator cases · task 1, used by task 5.
- New format stays required and eligible tasks are sent singly after normal authority checks · editing a task could opt out, batch contracts or bypass a path gate · pure grouping and format decisions with just enough existing lifecycle fixtures to check the commands carry them · task 2, used by tasks 6 and 7.
- Dispatch pins committed criteria and a baseline · missing pins at launch or an indeterminate start would leave no trustworthy return check · existing fake launcher and scratch repo, no real sessions · task 3, used by task 8.
- Return rejects changed criteria or changes outside the write list without filing a pass; eligible retry cannot bless unattributed edits · staged, unstaged, newly untracked, deleted or renamed files can otherwise be missed · test comparisons in memory and use one bounded Git fixture for actual index, tree and intake behavior · task 4, used by task 9.
- Correction reuse · a boundary-only change must not skip a new hand when code is unchanged · use the existing corrected-route fixture and check the next action, not a copy of the fingerprint function · task 2, used by task 12.
- Rendered guidance and measured size · schema validation alone misses wrong fields, wrong dispatch guidance or changed byte ceilings · inspect a filled rendered task through the parser and compare the rendered card, grouping and measured limits · tasks 1–2, used by tasks 10–11.
- Real low-cost worker completes the small paired task inside the edit boundary · synthetic returns cannot show whether the worker follows the actual hand-off · one-off trial, slow lane only, retire the scratch fixture when done · task 13.
- Use the project's `tests/TESTING.md` budgets. Worker proofs run named cases only, not the suite. The ordinary project check is separate.

- Correction after the build pause: the owner answered “Yes” to fix the empty edit list and durable format checks. First hand back the corrected boundary and lifecycle regressions (tasks 1–2 only). Run only the new correction selectors against the current partial implementation and record the intended failures; the checks for the rest of the plan keep their existing baseline. Then correct tasks 5–6. No early test commit, no work outside the named files, and no new trial permission.

- Proof-material correction: the dispatched fixture must not list the same file on Read and Write, and the return test must read the verdict field as actually printed. Tasks 8–9 repair only those two test-material defects and then run the same pending proofs against the real files. No criteria are weakened and no extra test run is needed.

- Delivery correction: first return only the changed regression cases in tasks 1–4 before touching implementation. Keep their intended failures and the existing positive controls. Use the existing test-order waiver, not another early commit. Then hand only the repair steps named by the findings; no repeat of the blocked live trial and no new authority. Keep the broader project check for the next delivery review.

- Delivery re-check correction: first hand the new compatibility and safety assertions in tasks 1–4 only. They must observe the precise current gaps before the associated repairs, within the already recorded test-order exception. No new scratch trial. Keep the full failed project result and the same old packet checks.

### Documentation

- `govkit/records/plan.md` · planner · user guidance · fields for exact file boundaries, pairing exceptions and eligibility · task 10.
- `govkit/cards/execute.md` · execution session · user guidance · hand the next task or group named by the command · task 11.

### 1. Prove that task parsing preserves Read text for existing callers

Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Read: `govkit/bin/lib/plan.mjs`, `tests/govkit/plan.test.mjs`
Actions: none
- 1.1 `tests/govkit/plan.test.mjs`: Add focused “atomic task format” cases through plan parsing and refs: exact Read and Write lists, explicit new files and none, duplicates, directories, globs, traversal, overlap, step containment, missing labels, short command proof and expected result, and a reason for an exclusion. Require a worker with `cheap-executor` for the eligible path: reject absent or conflicting Profile and Where here; test direct proof syntax. Assert observable decisions, not prose. Add an “atomic rendered task” case that fills the rendered task template and verifies that the real parser finds the declared fields; before implementation its old template must fail the new contract assertion.
- 1.2 `tests/govkit/plan.test.mjs`: Add an “atomic exact lists” pure case: only literal none is empty; reject trailing paths after none and dot-slash aliases. Exercise structured assignment paths without replacing the public Read text. Keep the empty Write/file-step and valid no-file controls.
- 1.3 `tests/govkit/plan.test.mjs`: Add an “atomic Read compatibility” case that uses the public Read field as text and separately inspects the assignment paths. Bring the planned new format unit and rendered tests into line with that interface: assert structured paths from the assignment, not the Read field; keep all exact-path behavior assertions.
Proof: `node --test --test-name-pattern="atomic Read compatibility" tests/govkit/plan.test.mjs`; the public-field mismatch is observed before the repair and the same assertion passes afterward.
Where: a worker
Profile: executor: pre-code contract tests need careful distinction between permitted path names and ambiguous ones

### 2. Prove new-format Read paths appear in the existing file reports

Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/fixtures.mjs`, `tests/govkit/hand-shared.mjs`, `tests/govkit/render.test.mjs`, `govkit/bin/lib/text-size.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/deliver.mjs`
Actions: none
- 2.1 `tests/govkit/action-intent.test.mjs`: Add “atomic task lifecycle” checks of the new format across item-approved simple, meaning-first and review-first planning; omission does not downgrade a new plan and a committed legacy plan keeps its existing treatment. Exercise one successful fresh plan through the real check without the fallback that manufactures a receipt, and separately seed an already-committed legacy history. Verify authority checks at their due stage. Add an “atomic task correction reuse” case: with unchanged code and otherwise reusable evidence, correct only the Write boundary and prove the route returns to execute. For this correction only: add “atomic format persistence” cases that first commit a new plan, pass a later review/action that replaces the start draft, then remove both new fields and check that the correction route and receipt refuse. For the legacy control seed an already committed pre-format plan and prove its ordinary migration-free behavior; do not fake legacy by deleting the marker from a fresh start. Do not touch implementation.
- 2.2 `tests/govkit/hand-rereview.test.mjs`: Add “atomic task lifecycle” cases for next-task grouping: individual eligible task, ordinary same-profile batch, and a task done by the planner.
- 2.3 `tests/govkit/render.test.mjs`: Add an “atomic execution guidance” case comparing the rendered instruction with the real grouping for a mechanical task and checking the touched file and rendered sizes against the list. On the old code the hand-off contract should fail; the size assertion still measures actual bytes, not prose.
- 2.4 `tests/govkit/action-intent.test.mjs`: Add “atomic exact route” cases proving Read: none passes the actual plan receipt and route and a Git directory on an explicit file list or none with a trailing path is refused; add “atomic reuse regression” cases for changed legacy Read and a changed later proof command on a new ineligible task, with unchanged code, asserting old evidence does not skip the hand.
- 2.5 `tests/govkit/hand-rereview.test.mjs`: Add an “atomic mixed execute” command-level case. The next eligible worker task is recommended in the full execute view alongside a later planner-only task. Cover the opposite order too: respect earlier planner work and do not group across it. Keep the existing mixed full-card contract.
- 2.6 `tests/govkit/action-intent.test.mjs`: Add an “atomic Read reporting” case on real Git state using changedFilesLines and the recorded delivery file check: a path named only as Read by a new-format task is attributed just as it was before. Keep Write authority separate; do not count Read-only edits as permitted by the assignment check.
Proof: `node --test --test-name-pattern="atomic Read reporting" tests/govkit/action-intent.test.mjs`; the existing report misses the task before repair and the same control passes afterward.
Where: a worker
Profile: executor: contract tests must distinguish approval paths without changing their rules

### 3. Prove a launch intent is visible and cannot be cleared prematurely

Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Read: `govkit/bin/lib/hand.mjs`, `tests/govkit/hand-packets.test.mjs`
Actions: none
- 3.1 `tests/govkit/hand-packets.test.mjs`: Add “atomic task dispatch” cases for a committed task, explicit contract including action references and baseline, rejection of a mixed batch before launch, a failed snapshot before launch, and retention of the same contract on an uncertain start. Prove the eligible hand selects cheap-executor by default, and the existing authorized model override takes precedence. Keep legacy dispatch unchanged; reuse the fake launcher.
- 3.2 `tests/govkit/hand-packets.test.mjs`: Add an “atomic prelaunch pin” observation at the fake launcher boundary proving the saved assignment, immutable terms and original baseline are already visible before the start call can act; keep the existing uncertain-start case. Do not fix the independent kit-text fixture in this test-only hand.
- 3.3 `tests/govkit/hand-packets.test.mjs`: Add an “atomic unresolved launch” lifecycle case using the fake launcher. Preserve the prelaunch intent, then wait without a worker result and try a second hand. A missing result leaves the first launch unresolved and visible, and the second hand refuses without invoking the launcher. Keep the known failure and existing non-eligible behavior.
- 3.4 `tests/govkit/hand-packets.test.mjs`: Add an “atomic launch intent guard” case for launching before the first wait. Check the action’s out-hand guard and visibility before conversion, and verify stop with no verified worker reference leaves the pin and relaunch fence intact. Run this new case against the current code before the repair.
Proof: `node --test --test-name-pattern="atomic launch intent guard" tests/govkit/hand-packets.test.mjs`; before repair the saved launch is invisible to the shared out-hand guard, then the same test passes.
Where: a worker
Profile: executor: the test must pin the hand-over contract, not the packet prose

### 4. Prove unusable-baseline and partial-result protections on a copied fixture

Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Read: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/deliver.mjs`, `tests/govkit/hand-return.test.mjs`
Actions: none
- 4.1 `tests/govkit/hand-return.test.mjs`: Add “atomic task return” checks for an in-scope pass and a finding that files no successful evidence after changed criteria, unusable metadata, a changed HEAD or plan, read-only edits, staging masked by worktree content, untracked files, deletions or either side of a rename. Include restaging or editing an already-dirty out-of-scope path, so a changed-name-list comparison cannot pass. With the manifest, HEAD and files unchanged, separately change the returned Command, change its Expected result, or omit either while claiming passed: all must refuse. Use exactly the packet-generated fields `Command:` and `Expected:` in `Proof observed`, followed by observation and verdict. Prove an eligible retry carries attributable edits only with the same terms, and a repeated refusal does not add the same finding twice. Use fake returns and table-drive comparisons rather than multiplying complete repositories.
- 4.2 `tests/govkit/hand-return.test.mjs`: Add “atomic retry boundary” and “atomic tracked ignored path” cases: leave an outside edit after a refused first attempt and refuse the re-hand without launching; track a file before excluding it, then edit or delete it only in the worktree and refuse its return. Retain positive retry control. Isolate path comparison in memory where faithful and use an existing built/copied reviewed Git starting state for the real snapshot and take-in cases rather than rebuilding it per row. Keep the existing assertions and mechanical cleanup.
- 4.3 `tests/govkit/hand-return.test.mjs`: Before code changes, add “atomic unusable baseline” and “atomic partial retry” cases: absent or malformed snapshot maps must be refused explicitly, and a taken partial result must not silently open a new clean chain if an unattributed edit appears before re-hand. Preserve the positive in-scope retry. Complete the fixture work now: build through review and execute start once with the existing scratch state builder and copy that exact state into each test, verifying the clone locations and cleanup. Keep the original assertions.
Proof: `node --test --test-name-pattern="atomic unusable baseline|atomic partial retry" tests/govkit/hand-return.test.mjs`; observe the intended refusal gaps before repairs and keep the same assertions for the green run.
Where: a worker
Profile: executor: prove refusal without erasing the returned work

### 5. Check the fields of a small task

Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Read: `govkit/bin/lib/plan.mjs`, `tests/govkit/plan.test.mjs`, `govkit/records/plan.md`
Actions: none
- 5.1 `govkit/bin/lib/plan.mjs`: Expose the structured task fields and pure checks for the new format, including exact canonical path lists and a single command plus expected result for eligible tasks, which must name a worker on `cheap-executor`. Provide a shared canonical assignment projection with all fixed fields for pinning and freshness. Reject ambiguous paths and duplicates rather than silently normalizing. Keep legacy parsing and the existing meaning and authority checks. Reject a file step even when Write is empty, and require every allowed write path to fit the plan parts. Keep the existing Read text available to legacy consumers and put the structured list alongside it; do not edit inputs.mjs or deliver.mjs in this hand. Use the staged tests.
- 5.2 `govkit/bin/lib/plan.mjs`: Enforce exact list syntax and canonical file paths: literal none only, no extra path after it, no dot-slash alias, and keep the public Read text unchanged. Keep the structured list in the assignment projection separately; preserve old text consumers and exercise the original and new parser cases.
- 5.3 `govkit/bin/lib/plan.mjs`: Use exact allowed-file checks for the new reference validator with the file predicate the command supplies. Accept no Read inputs, reject directories on exact lists, and keep the old reference rules separate.
- 5.4 `govkit/bin/lib/plan.mjs`: Keep Read as the existing raw text, with exact parsed paths in a separate field used only by the new validator and assignment projection. The changed-files view and delivery check obtain the original kind of field; no edits in their reporting policy or in inputs.mjs.
Proof: `node --test --test-name-pattern="atomic task format|atomic exact lists|atomic boundary correction|atomic Read compatibility|atomic Read reporting|atomic rendered task" tests/govkit/plan.test.mjs tests/govkit/action-intent.test.mjs` passes.
Where: a worker
Profile: executor: format and authority checks are security-sensitive

### 6. Keep the new format required after planning starts

Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/plan.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/fixtures.mjs`, `tests/govkit/hand-shared.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/hold.test.mjs`
Actions: none
- 6.1 `govkit/bin/lib/action.mjs`: Establish the new task format in a fresh planning draft and persist it in kit-written first-plan history at the first plan write, such as a route commit trailer. Restore from committed provenance after a review, execute or correction replaces the draft; never classify a plan by the presence of the task labels. Use the same due-stage rules and keep already committed pre-format plans legacy.
- 6.2 `govkit/bin/lib/record-cmd.mjs`: Use the same format decision for the plan receipt so a new plan with missing labels reports them instead of silently becoming legacy.
- 6.3 `tests/govkit/fixtures.mjs`: Migrate fresh shared plans and their affected variants using this builder to explicit non-overlapping lists and eligibility fields. No fallback receipt may hide a fresh-format check failure. Keep explicitly pre-existing legacy histories separate.
- 6.4 `tests/govkit/hand-shared.mjs`: Migrate the fresh hand-over task builder and its variants to the same contract. Keep the direct lifecycle assertions written in the test-only hand.
- 6.5 `tests/govkit/open.test.mjs`: Migrate the independent fresh simple plan and fix the affected literal substitutions and expected validation in the existing task-reference check. Keep the same refusal and repaired-plan coverage.
- 6.6 `tests/govkit/hold.test.mjs`: Migrate the independent simple hold plan without changing hold expectations or altering legacy fixtures.
- 6.7 `govkit/bin/lib/action.mjs`: Pass an exact Git file predicate for the new format to the route checks; a tree is not a file. The receipt and route must accept Read: none and agree about malformed or invalid lists. Keep old path and hold behavior.
- 6.8 `govkit/bin/lib/record-cmd.mjs`: Apply the same new-format list/path checks at the open plan receipt; no new check or section for old plans.
Proof: `node --test --test-name-pattern="atomic exact route|atomic task lifecycle|atomic format persistence" tests/govkit/action-intent.test.mjs` passes.
Where: a worker
Profile: executor: preserve path-specific approval and legacy boundaries

### 7. Name one eligible task at a time

Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan.mjs`, `tests/govkit/hand-rereview.test.mjs`, `govkit/cards/execute.md`, `tests/govkit/command-reminders.test.mjs`
Actions: none
- 7.1 `govkit/bin/lib/action.mjs`: Select an eligible task alone and end an ordinary contiguous same-profile group before the next eligible task. Print the next task or group in both the usual and mixed worker/planner cases without changing which planner-only work may be done here. Use the staged grouping checks.
- 7.2 `govkit/bin/lib/action.mjs`: Fix the command that prints the next hand, not only the grouping helper. Mixed work keeps the full card and shows the next eligible worker task when due; do not skip pending earlier planner work or group across it. In start rendering, distinguish a recommendation from eligibility for a shortened card. Only all-worker execution can use the existing short view. For mixed work, display the recommendation in the full view and record its inputs as shown; keep the existing short review/worker-only behavior. The owner answered “Yes” to this repair and continuing the existing delivery repairs.
- 7.3 `govkit/bin/lib/action.mjs`: Treat an absent Where on a caller-provided task as ordinary worker work instead of throwing before grouping. Keep the original leading contiguous profile test unchanged; both mixed orders remain covered.
Proof: `node --test --test-name-pattern="atomic task lifecycle|atomic mixed execute|execute batches only the leading contiguous profile" tests/govkit/hand-rereview.test.mjs tests/govkit/command-reminders.test.mjs` passes.
Where: a worker
Profile: cheap-executor: bounded grouping with a focused command proof

### 8. Pin the assignment at dispatch

Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Read: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/git-store.mjs`, `govkit/bin/lib/plan.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-shared.mjs`
Actions: none
- 8.1 `govkit/bin/lib/deliver.mjs`: Expose a reusable snapshot primitive if needed that captures content identity for both the index and the worktree, including paths already dirty at dispatch, without modifying the real index. Compare indexed and working trees independently to catch masked changes. Fail closed for an unusable or ambiguous snapshot; do not change the delivery check.
- 8.2 `govkit/bin/lib/hand.mjs`: After normal approval, review and hold checks, require a single eligible task and create its kit-owned assignment from the committed task and actual pre-hand state. Tie it to the full commit, task identity, fixed terms, exact boundaries, proof and authority references. Save it for both known and uncertain starts; missing metadata is not a legacy downgrade. Derive the packet from the same terms, generating the `Command:` and `Expected:` fields in `Proof observed` for eligible results. Use existing profile resolution without weakening owner overrides. Use the staged dispatch case for baseline and pin evidence.
- 8.3 `tests/govkit/hand-packets.test.mjs`: Correct only the second task fixture: keep its Write list, and put the existing other context file `capabilities/notes.md` on Read instead of the same `README.md` that it edits. Run the original focused cases without changing their assertions.
- 8.4 `govkit/bin/lib/deliver.mjs`: Capture all tracked paths in the worktree comparison even if now ignored, including a tracked deletion; keep staged comparison independent and include only non-ignored untracked files. Fail closed for unusable state and leave the existing project delivery check unchanged.
- 8.5 `govkit/bin/lib/hand.mjs`: Save durable launch intent plus the complete assignment before invoking the launcher, and carry it forward for a successful or uncertain start. An interruption may not allow a second launch over an unresolved intent; keep definite pre-launch failures recoverable under the existing hand rules.
- 8.6 `tests/govkit/hand-packets.test.mjs`: Repair KIT_PLAN so both kit-text packet cases use a Write list matching the new-card step while preserving the original packet assertions and the exact path guard.
- 8.7 `govkit/bin/lib/hand.mjs`: Treat an interrupted eligible launch as unresolved until verified disposition, not failed because there is no result file yet. Keep the original assignment and fence a duplicate hand, keep the worker visible to next and status, and use the existing safe unsupported-host refusal rather than assuming no worker. Include the saved launching state in the shared out-hand guard and status before any wait transforms it. In both unresolved states, do not let hand stop without a verified worker reference clear the guard. A definite launch failure still follows the old path; do not change non-eligible launch semantics.
- 8.8 `tests/govkit/hand-shared.mjs`: Restore the original observation for the second shared task’s Proof while keeping its new-format file lists and eligibility. The existing delivery packet case must still display the observation correctly.
Proof: `node --test --test-name-pattern="atomic task dispatch|atomic prelaunch pin|atomic unresolved launch|atomic launch intent guard|B packet kit text|B packet plan-review and delivery-review" tests/govkit/hand-packets.test.mjs` passes.
Where: a worker
Profile: executor: pinning and Git baseline require care across start states

### 9. Refuse invalid returns and preserve the work

Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Read: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/git-store.mjs`, `tests/govkit/hand-return.test.mjs`
Actions: none
- 9.1 `govkit/bin/lib/hand.mjs`: On return verify the pinned terms against the current committed task and check both staged and worktree changes as needed, including non-ignored new files, deletions and both sides of renames. Compare both returned proof fields exactly with the pinned ones before accepting a pass; missing, duplicate or substituted fields cannot count. Keep the ordinary evidence record for other tasks. Treat task edits, proof substitutions and uncheckable state as open findings; store the returned material and comparison, never file successful evidence, reset the edits or retry automatically. Keep filing idempotent and do not admit a retry with changed terms or unattributed edits. Use the direct checks staged in the return test hand.
- 9.2 `tests/govkit/hand-return.test.mjs`: Correct only the verdict reader in the test helper to match the returned field’s actual `- Verdict: passed` syntax; keep all assertions about which returns count as evidence. Run the original focused cases.
- 9.3 `govkit/bin/lib/hand.mjs`: Check eligible retries against the previous fixed assignment and original attempt baseline, not just the newly captured tree. Refuse before launch if prior edits remaining are outside the list, attribution cannot be checked, or the retry terms differ; never adopt a rejected dirty tree as authorized. Preserve possible legitimate earlier work, do not reset anything, and keep valid in-scope retry edits supported.
- 9.4 `govkit/bin/lib/hand.mjs`: Validate that both stored snapshot sides are well-formed before comparing at return or retry. Determine the latest attempted disposition even for a taken partial or blocked entry and stop on unverifiable history rather than assuming a fresh chain. Keep the original-baseline boundary check for retries, preserve legitimate allowed edits, and allow changed terms only through the existing confirmed correction path without adopting unattributed edits.
Proof: `node --test --test-name-pattern="atomic task return|atomic retry boundary|atomic tracked ignored path|atomic unusable baseline|atomic partial retry" tests/govkit/hand-return.test.mjs` passes.
Where: a worker
Profile: executor: retain diagnostic state and preserve authority on every intake path

### 10. Write concise task instructions

Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Read: `govkit/records/plan.md`, `govkit/bin/lib/plan.mjs`, `govkit/docs/placement.md`, `tests/govkit/plan.test.mjs`
Actions: none
- 10.1 `govkit/records/plan.md`: Make the new fields and pairing exception understandable in the task template without duplicating what a command can say. Use the kit text proof rows and keep list syntax in the draft fields, not separate prose. Use the already written rendered-task proof.
Proof: `node --test --test-name-pattern="atomic rendered task" tests/govkit/plan.test.mjs` passes.
Where: a worker
Profile: strong-architect: final wording for agents

### 11. Make execution instructions use the next task from the command

Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Read: `govkit/cards/execute.md`, `govkit/bin/lib/action.mjs`, `govkit/text-limits.txt`, `govkit/docs/placement.md`, `govkit/bin/lib/text-size.mjs`, `tests/govkit/render.test.mjs`
Actions: none
- 11.1 `govkit/cards/execute.md`: Replace duplicate grouping advice with the short action step in the kit text proof while keeping existing approval, correction and return duties.
- 11.2 `govkit/text-limits.txt`: Reconcile the edited template, card and rendered sizes to the measured values. Do not create unrelated size changes or treat a needed raise as already approved. Use the already written rendering and size proof.
Proof: `node --test --test-name-pattern="atomic execution guidance" tests/govkit/render.test.mjs` passes.
Where: a worker
Profile: strong-architect: final wording and accurate text-placement proof

### 12. Require new evidence after a task boundary changes

Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/action-intent.test.mjs`
Actions: none
- 12.1 `govkit/bin/lib/deliver.mjs`: Use the same canonical assignment terms as the hand record when deciding whether a new-format task is already delivered after a correction. A changed Write, Read, scope, approval reference, profile, eligibility or proof invalidates previous evidence even if code did not change. Preserve legacy reuse and the existing delivery review policy. Use the staged boundary-only correction route test.
- 12.2 `tests/govkit/action-intent.test.mjs`: Repair only the reuse test input. Change its Write-only correction to add a valid file not on Read, leaving Read and code unchanged and preserving the existing assertion that the task must be handed again.
- 12.3 `govkit/bin/lib/deliver.mjs`: Preserve the legacy text comparison, including its raw Read and whole Proof. New-format reuse must include the full proof (including later commands for ineligible work) in addition to the canonical assignment fields. Do not change project or delivery review policy.
Proof: `node --test --test-name-pattern="atomic task correction reuse|atomic reuse regression" tests/govkit/action-intent.test.mjs` passes.
Where: a worker
Profile: executor: reuse must cover exactly the fixed assignment fields without broadening delivery policy

### 13. Observe one real small assignment

Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Read: `tests/scratch-trial/README.md`, `tests/TESTING.md`, `govkit/standards/live-check.md`, `govkit/bin/lib/hand.mjs`
Actions: Create and use a disposable test project inside this change's folder, then remove only that test project and the test files created for it. No other projects, Windows hosts, installation, publishing, or live systems.
- 13.1 (no file): Use the planner setup exception only in a unique ignored disposable Git project in this change folder. Use the changed sources directly without installation or publishing. Before launch verify the fixture path and workspace and strip inherited routing values; never reuse the actual change workspace. Local fixture commits only, no worker commits. Classify pass from actual edits, the manifest, return and observed command result, not the worker narrative. Start with one pilot then three counted runs if reachable; at most two setup fixes, six launches and US$2 total. Remove only approved disposable file resources and leave every other project untouched. Mechanically check on success and failure that the exact fixture paths are gone and the change diff outside its pre-trial state is only the trial log.
- 13.2 `new: govkit/audit/atomic-task-slicing-trial.md`: Keep the changed code identity, cost, command count, refusals, capped runs reached and passed, failed results or setup failures, and the cleanup check; do not copy raw transcripts or personal data.
Proof: The trial record shows reached runs, pass counts and cost, based on the saved hand-off, allowed diff, intake and observed proof, or reports the precise setup blocker.
Where: here: the owner expressly approved only the outer planner setup and orchestration exception for this one disposable trial. A real low-cost worker performs the fixture task without commits.

### 14. Restore the existing packet observation case

Realizes: Tasks are sliced for cheap execution with clear edit boundaries
Read: `tests/govkit/hand-shared.mjs`, `tests/govkit/hand-packets.test.mjs`
Actions: none
- 14.1 `tests/govkit/hand-shared.mjs`: In HPLAN task 2 change only its Proof line from the backticked README command back to `Proof: passes`, the original observation-only proof present immediately before the delivery commit that reversed it. Keep all task fields and other shared fixtures unchanged.
- 14.2 `tests/govkit/hand-packets.test.mjs`: In the existing “B packet plan-review and delivery-review” case restore only its original `assert.match(skeleton(q), …)` assertion that checks `observation: not run by the command` between the task 1 command result and the mechanical check. Remove only the substitute task 2 command assertion and its comment. The delivery commit that reversed the observation shows the exact lines to undo. Do not edit the new launch-intent test, any other assertion, or product code. The owner answered “Yes” to this restoration and continuing the existing delivery.
Proof: `node --test --test-name-pattern="B packet plan-review and delivery-review|atomic task dispatch|atomic prelaunch pin|atomic unresolved launch|atomic launch intent guard|B packet kit text" tests/govkit/hand-packets.test.mjs` passes, including the restored observation assertion and both launch guards.
Where: a worker
Profile: cheap-executor: two exact test-only reversals with one focused proof
