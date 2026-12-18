# execution

## Requirements

### Requirement: Tasks go to a fresh worker unless the work is small (R1)
One consistent per-task rule in `gates.yaml` and `gates-core.mjs` decides Execution (`Where: here`, `worker`, or `loop`) identically for initial tasks and post-review fixes without file-count cutoffs or pre-execution diff-line guesses: mechanical pre-execution rules force `worker`/`loop` when required, warm-context `Where: here` is declared primarily at the end of planning (especially when Plan Review is skipped) or right after reading a targeted finding, and post-execution Verification mechanically checks the actual `git diff` (lines, hunks, files) and escalates when thresholds are exceeded.

#### Scenario: Task runs in-context via warm-context declaration
- WHEN a task (initial or post-review fix) passes all mechanical worker-forcing checks (fewer than 3 pending tasks, `verify = command`, no protected policy/spec files, `risk != high`) and declares a warm-context `Where: here` boundary (exact known edit spots, 1–3 localized hunks or one uniform mechanical transform) right after planning or reading a targeted finding
- THEN Execution allows the active session to carry it out in-context (`Where: here`)

#### Scenario: Task mechanically forced to fresh worker or loop
- WHEN a change has 3 or more pending tasks, or a task lacks a fast automated command proof (`verify != command`), touches protected policy/spec files, is `risk = high`, or is not warm in the planner's context
- THEN Execution dispatches it to a fresh worker or `loop.mjs`, and its `Where` line says so

#### Scenario: Post-execution diff or risk escalates verification
- WHEN an in-context edit's actual `git diff` exceeds the post-hoc line or hunk threshold in `gates.yaml`, touches an unplanned or protected file, is `risk >= middle`, or used the warm-context anchor on non-low-risk work
- THEN Verification automatically escalates delivery review to an isolated fresh reviewer

(plan `unified-planner-and-fast-execution`)

### Requirement: A correction goes only as far back as it must (R2) (removed)
Moved to `review`, "A correction goes only as far back as it must".

(plan `direct-20261205`)

### Requirement: Tasks are written from the code they change (R3) (removed)
Moved to `planning`, "Tasks are written from the code they change".

(plan `direct-20261205`)

### Requirement: The delivery review observes each proof (R4) (removed)
Because a command now runs each proof before the delivery review; see `review`, "The delivery is checked mechanically, then reviewed against the plan".

(plan `direct-20261205`)

### Requirement: A change's work is kept on its own branch (R5)
A change's work is kept on a branch of its own until it is merged, and nothing is built there before the owner's yes that the work's path calls for.

#### Scenario: The owner approves the plan
- WHEN the owner approves a plan's meaning
- THEN the change gets its own branch, and its work, its plan and the plan's ledger are committed there

#### Scenario: A planner is started before the plan is approved
- WHEN a change's planner is started at the owner's yes to what is wanted
- THEN the change has its own branch and folder from that moment, and a no removes them; nothing is committed there before the owner approves the plan, except as the next two scenarios say

#### Scenario: The plan of simple work
- WHEN the planner of simple work has written its tasks
- THEN the plan and its ledger are committed on the change's branch on the owner's yes to what is wanted, with no second yes

#### Scenario: A plan reviewed before the owner's yes
- WHEN a plan with no design choice is reviewed before the owner approves it
- THEN nothing but the plan, its tasks and its review is committed on the change's branch before that yes, nothing is built, and a no removes all of it

#### Scenario: Work done in place
- WHEN simple work is done in place
- THEN the edit is made on a branch of its own and merged from there, as for any change

(plan `simple-work-approved-by-its-item`)

### Requirement: A worker returns its result and commits nothing (R6)
Workers return evidence to the planner directly or through the mechanical loop without committing anything.

#### Scenario: A worker has finished
- WHEN a worker has finished
- THEN it returns its result and its evidence, not its working detail, and commits nothing itself

#### Scenario: A worker is blocked
- WHEN a worker cannot go on
- THEN it reports the obstacle; outside the loop the planner decides, and inside it only authorized recovery runs before unresolved blockers return to the planner
- THEN recovery cannot bypass a required finding, correction limit or owner decision

(plan `mechanical-execution-loop`)

### Requirement: Worker tasks run through a serial, code-owned execution loop (R7)
All worker tasks (`Where: a worker`) are dispatched serially as isolated single-task units by deterministic code, with uniform pre-launch snapshots, write-boundary enforcement, explicit verification modes, immutable completed tasks with in-code proof refresh, safe non-protected recovery, and profile-bounded cold retries.

#### Scenario: Dispatching a worker task
- WHEN the loop dispatches a worker task
- THEN code captures a pre-launch index and worktree snapshot, pins the task's assignment terms (`Write`, `Read`, profile, and verification mode), and sends a minimal single-task packet with no multi-task batching
- THEN a task with `Write: none` is enforced as read-only

#### Scenario: Verifying a worker task return
- WHEN a worker finishes a task attempt
- THEN code checks the returned diff against the pre-launch snapshot and pinned `Write` boundary before accepting the result
- THEN for `command` verification, code runs the pinned proof command itself rather than trusting the worker's claim; for `structural` or `observation` verification, code runs boundary and schema/limit checks and leaves semantic quality to delivery review

#### Scenario: Completed tasks stay immutable and stale proofs refresh in code
- WHEN a previously completed and verified task's proof becomes stale because a later task edited a shared file or appended new tasks
- THEN the kit re-runs that task's pinned proof command directly in code rather than spawning a fresh worker session to redo the completed task
- THEN if the proof passes, the task stays completed with refreshed evidence; if the proof fails, a new fix task or finding is raised rather than silently reopening the original task

#### Scenario: Recoverable non-protected write-list miss and retry continuity
- WHEN a worker attempt on a writable task (`Write` is not `none`) edits non-protected, safe files outside the task's pinned `Write` list
- THEN if every extra non-protected path is explicitly declared with a reason in the return, does not overlap any remaining pending task's `Write:` or `Read:` list, is directly verified by the task's `Proof:` command, and the independent proof passes, the loop accepts the task, records the added paths and reasons in ledger evidence, authorizes them for subsequent tasks, and surfaces a consolidated list for planner review at the end of the loop (and delivery review) without pausing mid-loop
- THEN if any non-protected outside-`Write` path is uncovered by `Proof:`, overlaps a remaining pending task's `Write:` or `Read:` list, or is undeclared, the loop leaves uncommitted work intact and pauses before accepting so the planner can review the extra file(s) and reason, run any needed check, and accept or amend `Write:` without re-running the worker, triggering a plan review, or counting an owner-stop round; protected-surface, owner-only, `Write: none`, mixed, unsafe, or uncertain edits remain hard stops
- THEN passing in-bound edits produced across a retry remain authorized for the next task in the run so the loop does not falsely block on its own work

#### Scenario: Profile-bounded cold retries and escalation
- WHEN a worker task fails verification
- THEN retry and escalation ceilings follow the task's profile and verification mode, using cold retries with a compact bounded failure-and-diff envelope
- THEN judgment and planner/reviewer tier profiles (`low.planner` through `high.reviewer`) take zero automatic retries and stop straight to the planner; timeouts and repeated identical failures also stop immediately

#### Scenario: Yielding to the planner
- WHEN the next pending task is marked `Where: here`, or a worker task blocks, or all worker tasks finish
- THEN the loop stops cleanly, records its state for recovery, and wakes the planner

(plan `loop-correctness-and-recovery`)
