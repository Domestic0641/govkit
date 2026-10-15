## ADDED Requirements

### Requirement: Execution narrates task progress in plain language
Execution SHALL follow each task-start, task-completion and pause, reassessment
or blocked status line with at least one plain sentence describing the actual
work: what it will do and why, what it completed, or what is blocked and why.
It SHALL give additional regular, timely updates where needed, especially
during long runs or complex work. Narration SHALL NOT replace or change the
status line.

#### Scenario: A task starts
- **WHEN** execution begins a task
- **THEN** its start line is followed by at least one plain sentence saying what it will work on and why

#### Scenario: A task completes
- **WHEN** execution posts a task's completion line
- **THEN** at least one plain sentence directly below it says what was completed

#### Scenario: Work is blocked or paused
- **WHEN** execution pauses, reassesses or reports a blocked task
- **THEN** its status line is followed by a plain statement of what is blocked and why

#### Scenario: Long or complex work continues
- **WHEN** a task involves a long run or complex work between its start and completion reports
- **THEN** execution gives additional timely updates where needed so the owner can follow progress without reading tool output
