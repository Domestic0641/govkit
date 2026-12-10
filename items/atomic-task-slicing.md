# Small, self-contained tasks for cheap executors

## Why
Cheap executors currently stop halfway or return partial results when handed wide multi-file tasks or test-only units that hit bugs outside their allowed files. Each partial return wakes the expensive planning agent to re-slice and re-dispatch.

## Contributes to
- planning: Ensures tasks are scoped as small, self-contained behaviors with explicit write boundaries and direct proofs so cheap executors succeed on the first try.
- Objective: Cost and Owner's time — lowers execution cost and eliminates unnecessary planner wake-ups by making tasks fit cheap models cleanly.

## What changes
- Tasks that change behavior with a direct test pair the code change and its direct test in the same unit unless the plan states why they must stay separate.
- Each task lists the exact files the worker is allowed to edit separately from the files it only reads, so write boundaries can be checked mechanically.
- Tasks scoped to one small behavior with a short command proof and no judgment or final wording are marked eligible for cheap mechanical execution; exceptions state why they are excluded.

## Why this is the least
Slicing tasks with paired tests, separate write/read lists, and clear eligibility is the minimum needed to make cheap executors reliable and to give a mechanical execution loop a strict contract. A smaller version would leave cheap workers hitting cross-file friction and waking the planner.

## You will see
- New plans list allowed edit files separately from read files on each task and pair code changes with their direct tests by default.
- Eligible tasks are clearly marked for cheap mechanical execution, while tasks needing judgment or wider scope state their reason.

## Not included
- A hard-coded numerical file-count cap per task (to be evaluated after piloting).
- The mechanical execution loop runner itself (covered by the dependent item `mechanical-execution-loop`).
- Changes to how delivery review or owner acceptance work.

## Depends on
- `two-phase-path-driven-planning`: Both items touch the planning card, task templates, and planning code; waiting avoids merge conflicts.

## Capability: planning

### Added requirements

#### Requirement: Tasks are sliced for cheap execution with clear edit boundaries
Each task in a plan is scoped to one small behavior with its direct test paired where practical, separates allowed edit files from read-only files, and states whether it is eligible for cheap mechanical execution.

##### Scenario: Code and direct test paired by default
- WHEN a task changes behavior that has a direct test
- THEN the task includes both the code change and its direct test in the same unit, unless the plan states why they must stay separate

##### Scenario: Allowed edit files separated from read files
- WHEN a task is written in a plan
- THEN it lists the exact files the worker may edit separately from the files it only reads, so a check can verify the worker stayed inside its write boundary

##### Scenario: Eligibility for cheap mechanical execution stated
- WHEN a task covers one small behavior with a short command proof and requires no judgment or final wording
- THEN it is marked eligible for cheap mechanical execution
- THEN any task excluded because it needs judgment, wide cross-cutting changes, or manual checks states why it is excluded

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved
- date: 2026-12-10
- session: a3ff4e65-e517-40f3-a2bc-f8826a00db7e
- authority: a
- base: 781201562f13a05d3c34860db3270472ef81db2b
- summary: (written by the command)
- status: wanted
