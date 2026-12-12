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
| `govkit/records/plan.md` | add | Write: exact files the task may edit; Read: exact files it uses without editing. | template | The author supplies two distinct lists that the command cannot infer. |
| `govkit/records/plan.md` | remove | the file is written the same way as in Read, or `(no file)`. | template | Steps that write use the Write list. |
| `govkit/records/plan.md` | add | the file is from Write, or `(no file)`. | template | Explains the authoring relationship between steps and the record's Write field. |
| `govkit/records/plan.md` | add | Mechanical: eligible with one short command in Proof and no judgment or final wording; otherwise give an ineligibility reason. | template | The author records the eligibility judgment before assignment. |
| `govkit/records/plan.md` | remove | Read: <the files read to write the task: … and any test, card or rule that today says the opposite> | template | Replace the draft field with the two lists. |
| `govkit/records/plan.md` | add | Write: <exact edit files, or none> | template | Field for the edit boundary. |
| `govkit/records/plan.md` | add | Read: <exact read-only files, or none> | template | Field for context that confers no edit authority. |
| `govkit/records/plan.md` | add | Mechanical: <eligible, or ineligible with reason> | template | Field for checking the eligibility decision. |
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
- #201 — current trace establishes the difference between proving what was assigned and detecting net changes outside it. It stopped at the trace budget; it did not run tests, verify legacy fixtures or prove runtime compatibility. Use its inspected dispatch/return guards as design evidence, not its inferred safe defaults for eligibility, retry state or compatibility.

## Tasks

### Tests

- <"none", with the reason: what proves the change instead>
- or, for each test added or changed: <the behaviour it protects> · <the risk that could break it> · <why this is the cheapest test that shows it> · <the task that writes it>

### Documentation

- <"none", with the reason>
- or, for each document added or changed: <the file> · <its reader> · <which of the two kinds> · <the point to make> · <the task that writes it>

### <n>. <task>
Realizes: <the names of the requirements it realizes, separated by semicolons>
Read: <the files read to write the task: the code, the tests and the texts it changes, and any test, card or rule that today says the opposite>
Actions: <the approved actions the task takes, separated by semicolons, or none>
- <n>.1 <file>: <what becomes true there>
- <n>.2 (no file): <what becomes true>
Proof: <one named test or one short check, and its expected result>
Where: <a worker, or here: why it is small enough to do in the planning session>
Profile: <optional: a profile, and why this task is on it>
