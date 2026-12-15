# Run all worker tasks through one loop as verifiable units

## Why
Today only `cheap-executor` tasks marked mechanically eligible use the execution loop; every other worker task loses pre-launch snapshots, write-boundary checks, and code-run proof verification, and wakes the planner between tasks. Meanwhile, splitting tests, contract callers, or limit updates into separate tasks produces units that cannot pass proof on their own.

## Contributes to
- execution: Every worker task runs serially through one code-owned loop with uniform isolation, write-boundary enforcement, and code-run verification.
- planning: Tasks are sliced as independently verifiable units parameterized by profile, scope, and verification mode rather than a binary mechanical-eligibility switch.
- sessions: The execution loop runs as a visible background task for all worker tasks and wakes the planner only at `Where: here` tasks, blockers, or completion.
- Objective: Outcome, cost, and owner's time improve when preventable regressions are caught at every task boundary without waking the planner for routine hand-offs.

## What changes
- One serial, code-owned execution loop dispatches every worker task (`Where: a worker`) as an isolated single-task unit, replacing the split between mechanical loop tasks and batched ordinary worker hands.
- Each task is parameterized by three orthogonal dimensions instead of `Mechanical: eligible | ineligible`: starting profile with bounded retry/escalation ceilings by profile (zero automatic retries on expensive judgment/architect tasks), uniform pre-launch snapshot and write-boundary enforcement (`Write: none` for read-only), and explicit verification mode (`command`, `structural`, or `observation`).
- Every worker task uses cold retries with a compact bounded failure-and-diff envelope when its profile and verification mode allow retries; `Where: here` tasks remain explicit loop-yield points back to the planner.
- Every task must be an independently verifiable unit whose `Write` list includes all files needed to keep the repository self-consistent and green at that task boundary (production code, direct tests, affected callers, and ratcheted limit files), using expand-and-contract slicing for high-fan-out refactors.
- Conflicting guidance in the testing and refactoring standards, plan template, and execute card is reconciled (dropping the separate-commit test-first rule in favour of red-before-green within the same task where needed, and aligning retry/dispatch wording with the unified loop).

## Why this is the least
Unifying the loop without fixing task slicing leaves tasks unable to pass proof on their own; fixing slicing without unifying the loop leaves non-cheap tasks without snapshots, write-boundary checks, or automated hand-off.

## You will see
- A plan with mixed-profile worker tasks (`cheap-executor`, `executor`, `normal-planner`, `strong-architect`) runs through one loop without waking the planner between worker tasks, stopping only at `Where: here` tasks, blockers, or completion.
- Every worker task return is checked against its pre-launch snapshot, pinned `Write` list, and declared verification mode before advancing.
- Tasks that change code, direct tests, contract callers, or limit files stay green at each task boundary, and `research-completeness` is ordered after this item.

## Not included
- Adopting external orchestration stacks (such as Python/`uv`/SQLite) or weakening approvals, `delivery-review`, or independent review gates.
- In-session Paseo repair turns (`paseo send` correction loops) — deferred; v1 keeps cold retries with a bounded failure-and-diff envelope.
- A heuristic test-weakening assertion-diff flag in `deliver-check` — deferred to a follow-up to avoid language-specific false positives.
- Changing how `research-completeness` implements research evidence rules (only ordering it after this item).

## Depends on
none

## Capability: execution

### Changed requirements

#### Requirement: Worker tasks run through a serial, code-owned execution loop (R7)
All worker tasks (`Where: a worker`) are dispatched serially as isolated single-task units by deterministic code, with uniform pre-launch snapshots, write-boundary enforcement, explicit verification modes, and profile-bounded cold retries.

##### Scenario: Dispatching a worker task
- WHEN the loop dispatches a worker task
- THEN code captures a pre-launch index and worktree snapshot, pins the task's assignment terms (`Write`, `Read`, profile, and verification mode), and sends a minimal single-task packet with no multi-task batching
- THEN a task with `Write: none` is enforced as read-only

##### Scenario: Verifying a worker task return
- WHEN a worker finishes a task attempt
- THEN code checks the returned diff against the pre-launch snapshot and pinned `Write` boundary before accepting the result
- THEN for `command` verification, code runs the pinned proof command itself rather than trusting the worker's claim; for `structural` or `observation` verification, code runs boundary and schema/limit checks and leaves semantic quality to delivery review

##### Scenario: Profile-bounded cold retries and escalation
- WHEN a worker task fails verification
- THEN retry and escalation ceilings follow the task's profile and verification mode, using cold retries with a compact bounded failure-and-diff envelope
- THEN expensive judgment or architect profiles (`normal-planner`, `strong-architect`) take zero automatic retries and stop straight to the planner; timeouts and repeated identical failures also stop immediately

##### Scenario: Yielding to the planner
- WHEN the next pending task is marked `Where: here`, or a worker task blocks, or all worker tasks finish
- THEN the loop stops cleanly, records its state for recovery, and wakes the planner

## Capability: planning

### Changed requirements

#### Requirement: Tasks are sliced as independently verifiable units with clear edit boundaries (R16)
Every worker task is an independently verifiable unit whose `Write` list keeps the repository self-consistent and green at its boundary, with explicit profile, scope, and verification mode.

##### Scenario: Self-consistent task boundary
- WHEN a plan slices work into tasks
- THEN each task's `Write` list names every file needed to keep the repository self-consistent and green at that task boundary, including production code, direct tests, affected callers, and ratcheted limit files
- THEN high-fan-out refactors use expand-and-contract slicing rather than broken intermediate states, and red-before-green test verification happens within the same task rather than a separate pre-fix test commit

##### Scenario: Orthogonal task parameters
- WHEN a worker task is written in a plan
- THEN it states its starting `Profile`, exact `Write` and `Read` boundaries, and explicit verification mode (`command`, `structural`, or `observation`), without a binary `Mechanical: eligible | ineligible` gate

##### Scenario: A worker weakens a check
- WHEN a worker returns edits for any dispatched task assignment
- THEN the pinned assignment identity, `Write` boundary, and proof terms are checked against the committed task so a worker cannot silently widen scope or alter its proof

## Capability: sessions

### Changed requirements

#### Requirement: Task execution runs as a visible background loop that wakes the planner only at boundaries (R13)
The unified task execution loop runs as a visible background task for all worker tasks and wakes the planning session only at `Where: here` tasks, blockers, or completion.

##### Scenario: Worker finishes a task attempt inside the loop
- WHEN a worker finishes a task attempt and the loop advances to the next worker task, retries, or escalates
- THEN the planning session is not woken

##### Scenario: Loop reaches a planner boundary
- WHEN the loop finishes all worker tasks, reaches a `Where: here` task, or stops on a blocker
- THEN the loop wakes the planning session once with the recorded state

## Follow-ups taken up
- `a-handed-worker-commits-nothing-and-a-ro-20261204`
- `decompose-multi-guard-tasks-into-smalles-20261214`
- `workers-of-one-plan-that-name-the-same-f-20261214`

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-15
- session: 4f01422b-d379-4812-bdd3-a5bb6cabf221
- authority: yes
- base: f27dde47b813208aebfdbea1a0f0eec09731b490
- summary: Run all worker tasks through one loop as verifiable units
- status: wanted
