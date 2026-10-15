## MODIFIED Requirements

### Requirement: Execution reports progress from the tracked ledger
Execution SHALL post one short status line in the conversation when it starts a
task, completes a task, pauses or reassesses, and returns control. Each line
SHALL name the task by its `tasks.md` label, give completed and total counts
from the `progress` field of the latest Apply instructions, and name any blocked
tasks. The control-return report SHALL list all remaining and blocked tasks.
Progress reports SHALL NOT be stored in a separate status file.

Directly below each task-start line, execution SHALL give at least one plain
sentence saying what it will work on and why the task is needed. Directly
below each task-completion line, it SHALL give at least one plain sentence
saying what it completed. A pause, reassessment or blocked report SHALL say in
plain language what is blocked and why. These sentences SHALL describe the
actual task, plan and work rather than invented content. Beyond this minimum,
execution SHALL give additional regular, timely updates where needed,
especially during long runs or complex work. Narration SHALL NOT replace the
status line, change its required information or authorize an early stop.

#### Scenario: A task completes
- **WHEN** execution marks a task complete and refreshes Apply instructions
- **THEN** it posts a status line whose counts equal the refreshed Apply instructions `progress`
- **AND** at least one plain sentence directly below it says what was completed

#### Scenario: A task starts
- **WHEN** execution begins a task
- **THEN** it posts the task's start line followed by at least one plain sentence saying what it will work on and why

#### Scenario: Work is blocked or paused
- **WHEN** execution pauses, reassesses or reports a blocked task
- **THEN** its status line is followed by a plain statement of what is blocked and why

#### Scenario: Long or complex work continues
- **WHEN** a task involves a long run or complex work between its start and completion reports
- **THEN** execution gives additional timely updates where needed so the owner can follow progress without reading tool output

#### Scenario: Execution returns control early
- **WHEN** execution returns control before delivery is complete
- **THEN** its report lists every remaining and blocked task with the blocking condition
