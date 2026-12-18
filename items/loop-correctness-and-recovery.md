# Make the execution loop recover cleanly without reopening completed tasks

## Why
Today the execution loop re-dispatches fresh worker sessions for already-completed tasks whenever a later task edits a shared file, reopens multiple original tasks for delivery-review fixes, trips the two-round owner stop across unrelated tasks, and hard-blocks on small non-protected write-list or metadata omissions. This wastes tokens, multiplies worker sessions, and interrupts the owner for routine recoverable issues.

## What changes
- Completed, verified tasks stay immutable: when a later task touches a shared file or appends new tasks, stale proofs on unchanged earlier tasks are re-run directly in code instead of spawning a new worker session; only a failing proof triggers a new fix task.
- Post-review delivery findings are dispatched as one new grouped remediation task with per-finding traceability rather than reopening completed original tasks.
- The two-round owner-stop counter for execution resets whenever a task completes and moves to the next task or when the change advances to a new phase, and already-passing task evidence is never stamped as blocked when a later task stops the loop.
- Workers may declare extra non-protected files with a reason in their return: if the extra files do not overlap any remaining task's `Write:`/`Read:` and are directly verified by the task's `Proof:`, the loop accepts them on passing proof and surfaces them once for consolidated planner review at loop end (and delivery review); if an extra non-protected file is uncovered production code, overlaps a later task, or is undeclared, the loop leaves work intact and pauses before accepting so the planner can review and accept without re-running the worker (no plan review or blocked round); protected/unsafe/`Write: none` edits remain hard stops, successful retry edits carry into the next task's authorized paths, and non-protected plan metadata edits stay outside the protected meaning hash.

## You will see
- A multi-task loop run where later tasks touch shared files finishes without re-spawning worker sessions for already-completed tasks; stale proofs are refreshed directly in code.
- After a delivery review with findings, one new remediation task fixes the findings while earlier task history stays intact.
- Blocking once on task 1 and succeeding on retry resets the execution stop counter going into task 2; safe non-overlapping `Proof:`-verified write-list extensions continue without pausing and are reviewed at loop end, while uncovered, overlapping, or undeclared non-protected misses pause cleanly before accepting (work intact, no worker re-run if approved, no plan review or blocked round).

## Not included
- Closing non-filed/blocked loop worker sessions and prior loop terminals, running the loop detached with a status log, and slimming task-worker packets (planned next as `loop-hygiene-and-lean-packets`).
- Verification hardening, research `answers:` validation, and cost measurement updates (planned separately after the parallel research-outside-planning change lands).
- Compact owner-ask formatting and visual explorer UI (independent follow-up item).
- Any weakening of protected-surface walls, independent proof checks, or owner-authority stops.

## Depends on
none

## Priority
Priority 1a of the new execution-loop sequence (runs before `loop-hygiene-and-lean-packets`; independent of the parallel research-outside-planning change).

## Capability: execution

### Changed requirements

#### Requirement: Worker tasks run through a serial, code-owned execution loop (R7)
All worker tasks (`Where: a worker`) are dispatched serially as isolated single-task units by deterministic code, with uniform pre-launch snapshots, write-boundary enforcement, explicit verification modes, immutable completed tasks with in-code proof refresh, safe non-protected recovery, and profile-bounded cold retries.

##### Scenario: Dispatching a worker task
- WHEN the loop dispatches a worker task
- THEN code captures a pre-launch index and worktree snapshot, pins the task's assignment terms (`Write`, `Read`, profile, and verification mode), and sends a minimal single-task packet with no multi-task batching
- THEN a task with `Write: none` is enforced as read-only

##### Scenario: Verifying a worker task return
- WHEN a worker finishes a task attempt
- THEN code checks the returned diff against the pre-launch snapshot and pinned `Write` boundary before accepting the result
- THEN for `command` verification, code runs the pinned proof command itself rather than trusting the worker's claim; for `structural` or `observation` verification, code runs boundary and schema/limit checks and leaves semantic quality to delivery review

##### Scenario: Completed tasks stay immutable and stale proofs refresh in code
- WHEN a previously completed and verified task's proof becomes stale because a later task edited a shared file or appended new tasks
- THEN the kit re-runs that task's pinned proof command directly in code rather than spawning a fresh worker session to redo the completed task
- THEN if the proof passes, the task stays completed with refreshed evidence; if the proof fails, a new fix task or finding is raised rather than silently reopening the original task

##### Scenario: Recoverable non-protected write-list miss and retry continuity
- WHEN a worker attempt on a writable task (`Write` is not `none`) edits non-protected, safe files outside the task's pinned `Write` list
- THEN if every extra non-protected path is explicitly declared with a reason in the return, does not overlap any remaining pending task's `Write:` or `Read:` list, is directly verified by the task's `Proof:` command, and the independent proof passes, the loop accepts the task, records the added paths and reasons in ledger evidence, authorizes them for subsequent tasks, and surfaces a consolidated list for planner review at the end of the loop (and delivery review) without pausing mid-loop
- THEN if any non-protected outside-`Write` path is uncovered by `Proof:`, overlaps a remaining pending task's `Write:` or `Read:` list, or is undeclared, the loop leaves uncommitted work intact and pauses before accepting so the planner can review the extra file(s) and reason, run any needed check, and accept or amend `Write:` without re-running the worker, triggering a plan review, or counting an owner-stop round; protected-surface, owner-only, `Write: none`, mixed, unsafe, or uncertain edits remain hard stops
- THEN passing in-bound edits produced across a retry remain authorized for the next task in the run so the loop does not falsely block on its own work

##### Scenario: Profile-bounded cold retries and escalation
- WHEN a worker task fails verification
- THEN retry and escalation ceilings follow the task's profile and verification mode, using cold retries with a compact bounded failure-and-diff envelope
- THEN judgment and planner/reviewer tier profiles (`low.planner` through `high.reviewer`) take zero automatic retries and stop straight to the planner; timeouts and repeated identical failures also stop immediately

##### Scenario: Yielding to the planner
- WHEN the next pending task is marked `Where: here`, or a worker task blocks, or all worker tasks finish
- THEN the loop stops cleanly, records its state for recovery, and wakes the planner

## Capability: review

### Changed requirements

#### Requirement: A correction goes only as far back as it must (R7)
The planning session settles what each review finding touches, and each correction goes back only to the step that must redo it.

##### Scenario: A finding is written
- WHEN a review writes a finding
- THEN the planning session settles whether it touches the meaning, the tasks or only the delivery, and writes why on the finding's line, saying so when it differs from the reviewer's reading

##### Scenario: A correction within the meaning
- WHEN a finding needs a planning record corrected and the correction leaves the protected meaning unchanged, being an implementation or wording detail
- THEN the planner corrects it, writes why the meaning is unchanged, and the work goes on from the step that raised the finding, with no second review of the plan and no stop for the owner

##### Scenario: A correction that changed the meaning
- WHEN a re-review finds that such a correction did change the protected meaning
- THEN it is a finding, and the owner is asked

##### Scenario: A delivery-only finding
- WHEN a delivery review's finding needs only the delivery corrected
- THEN it goes to the execute step, with no plan review and no stop for the owner, and the fix is made in the planner's context if it is a small, bounded, low-risk edit, otherwise by a worker

##### Scenario: Grouped remediation task for delivery findings
- WHEN a delivery review raises one or more delivery findings across completed tasks
- THEN the planner dispatches the coordinated fixes as one new remediation task with per-finding traceability and independent proof rather than reopening the completed original tasks

##### Scenario: A finding that changes the meaning
- WHEN a finding needs the approved meaning changed
- THEN the planning session stops and asks the owner

##### Scenario: Related symptoms appear
- WHEN a delivery needs correction
- THEN before execution assess the complete available set and related assumptions together, distinguish demonstrated failures from possible cases, separate product, fixture, verification and unrelated causes and coordinate in-scope repairs without weakening assertions or merging individual settlements

##### Scenario: No implementation remains
- WHEN settlement needs only an owner decision or evidence and no work remains to execute
- THEN obtain required decisions and verify the evidence directly at the affected review without a token execution, bypassing no outstanding work or approval

#### Requirement: After two rounds of findings the owner is asked (R8)
A change is not sent back for another try a third time without the owner, and the kit refuses it whether or not the agent remembers the rule.

##### Scenario: A third round
- WHEN the change has been sent back twice in the same active cycle (or twice on the same task during execution) since the owner last answered on it, and it would be sent back again
- THEN the kit refuses to send the work back until the owner answers
- THEN the planning session shows the owner what keeps failing and why, and asks how to go on

##### Scenario: Every unsupervised retry counts
- WHEN plan-review findings, delivery-review findings, or execution blocks/replans send the work back
- THEN plan-review failure rounds, delivery-review failure rounds, and execution recovery rounds are each counted separately from the owner's last answer at a stop (so a first delivery review is round 1), and any cycle reaching a third unsupervised retry stops for the owner

##### Scenario: Execution round count resets on task completion or phase advance
- WHEN a task that blocked once succeeds and execution moves on to a new task, or when execution finishes and the change advances into review
- THEN the execution recovery round counter resets so an earlier resolved task block does not trigger an owner stop on a later unrelated task
- THEN passing task evidence committed alongside a later task's block retains its passing outcome and is not counted as a blocked round

##### Scenario: The owner answers
- WHEN the owner answers at a stop on the change, and the answer is recorded with the change
- THEN the count starts again from that answer

##### Scenario: Owner words recorded for another reason
- WHEN words of the owner are recorded with the change for another reason than an answer at a stop
- THEN the count does not start again

##### Scenario: No separate counter
- WHEN the kit needs the count
- THEN it reads it from the change's own records, and keeps no count of its own

##### Scenario: Consecutive execution retries
- WHEN successive execution findings or blocks recur on the same task without completing it or advancing phase
- THEN each distinct retry cycle on that task counts once toward the stop, and duplicate reports of one attempt do not count twice

##### Scenario: Progress survives an answer
- WHEN another correction is proposed after the first
- THEN show what changed, what recurred and why the earlier correction fell short, retaining that history across answers and restarts
- THEN before a third correction or any stalled repeat require a recorded cause assessment and a changed recovery approach or stop for direction; an answer resets only the applicable owner counter

## Capability: planning
No requirement changes: `planning` R9 (*Implementation listings stay outside meaning*) already excludes implementation listings such as affected file lists and kit-text proof rows from protected meaning; this item brings section hashing into alignment with R9.

## Follow-ups taken up
- reset-the-2-round-owner-stop-counter-per-20261218
- re-run-stale-task-proof-commands-directl-20261217
- do-not-mark-unchanged-earlier-tasks-evid-20261215
- group-post-review-finding-corrections-in-20261217
- dispatch-delivery-review-remediation-as-20261217
- make-loop-write-list-misses-recoverable-20261217
- exclude-non-protected-plan-metadata-part-20261217
- carry-successful-retry-edits-into-the-ne-20261216
- update-stale-profile-names-in-capabiliti-20261217

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-18
- session: 8d32181c-b725-442b-82b4-7d5da1ca8ce8
- authority: approve.
- base: 7420b9fa7d71f9ecec705630117fa5386be53448
- summary: Make the execution loop recover cleanly without reopening completed tasks
- status: wanted
- note:
