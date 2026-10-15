## ADDED Requirements

### Requirement: Execution narrates task progress in plain language
Execution SHALL explain each task start (what and why) and each pause,
reassessment or blocked status (what is blocked and why) in at least one plain
sentence below its status line. It SHALL explain a completion only after long
or complex work or when issues arose, omitting that explanation for routine tasks.
It SHALL give additional regular, timely updates where needed, especially
during long runs or complex work. Narration SHALL NOT replace or change the
status line.

#### Scenario: A task starts
- **WHEN** execution begins a task
- **THEN** its start line is followed by at least one plain sentence saying what it will work on and why

#### Scenario: Routine work completes
- **WHEN** a routine task completes without long or complex work or issues
- **THEN** execution posts its completion status line without an extra completion explanation

#### Scenario: Long, complex or problematic work completes
- **WHEN** a task completes after long or complex work or issues arose
- **THEN** its completion status line is followed by a plain explanation of what was completed

#### Scenario: Work is blocked or paused
- **WHEN** execution pauses, reassesses or reports a blocked task
- **THEN** its status line is followed by a plain statement of what is blocked and why

#### Scenario: Long or complex work continues
- **WHEN** a task involves a long run or complex work between its start and completion reports
- **THEN** execution gives additional timely updates where needed so the owner can follow progress without reading tool output
