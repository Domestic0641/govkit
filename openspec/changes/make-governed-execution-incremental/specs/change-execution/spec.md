## ADDED Requirements

### Requirement: Execute supervises Apply pauses
Execution SHALL act as the guidance that OpenSpec Apply waits for when Apply
pauses. It SHALL classify each pause before returning control, resume after
an ordinary correctable defect or a question an approved source answers, and
stop only the work affected by any other cause. It SHALL NOT bypass a
CLI-reported `blocked` state or mark partial work done.

#### Scenario: An ordinary check fails
- **WHEN** a focused check fails because implementation, test or fixture code is defective and the plan and authority cover the fix
- **THEN** execution fixes it, reruns the affected check and continues without asking the owner

#### Scenario: An approved source answers the question
- **WHEN** Apply pauses on a question that an approved proposal, design, spec or draft answers
- **THEN** execution reads that source and continues

#### Scenario: A pause affects only some tasks
- **WHEN** a missing prerequisite, plan contradiction, unauthorized effect or external blocker affects one task
- **THEN** execution records the exact unmet condition, continues independent authorized tasks, and returns that condition only when no safe work remains

#### Scenario: The CLI reports a blocked state
- **WHEN** OpenSpec Apply instructions report `state: blocked`
- **THEN** execution does not implement past it and routes the missing or invalid planning artifact to its owner

### Requirement: Stalled methods are reassessed in the same context
When a correction does not advance the same problem, or confidence in the
diagnosis is low, execution SHALL reassess before another attempt: restate the
required result, what the attempts established, and the simplest faithful
in-scope alternative. It SHALL keep valid earlier evidence and rerun only
affected proof. A same-context reassessment SHALL NOT be described as
independent review and SHALL NOT launch another agent.

#### Scenario: A brittle fixture is replaced
- **WHEN** a fixture repeatedly fails before exercising the required behavior
- **THEN** execution replaces the method with one that proves the same obligation and records the change in `evidence.md`, without narrowing the claim

#### Scenario: No in-scope path remains
- **WHEN** reassessment finds no justified in-scope next step for a problem
- **THEN** execution escalates that exact decision and continues independent authorized work

### Requirement: Execution qualifies one bounded effect envelope at entry
At execution entry, execution SHALL compare the plan's anticipated effects with
the owner's existing grants. It SHALL reuse sufficient approval and, for any
uncovered effect, SHALL request one bounded envelope naming targets, purpose,
limits and stop conditions. It SHALL NOT request approval again for an
unchanged covered operation. A plan, passed check or confirmed frame SHALL NOT
supply that approval.

#### Scenario: A covered effect recurs
- **WHEN** a later task repeats an operation already inside the approved envelope
- **THEN** execution performs it without another approval request

#### Scenario: A new effect appears mid-execution
- **WHEN** a task needs an external, private, destructive or permission effect outside the envelope
- **THEN** execution stops before that effect, requests the exact missing grant, and continues independent authorized work

### Requirement: Execution records progress so a resumed session can continue
Execution SHALL record each completed task's proof in `evidence.md` when the
task is completed, and SHALL list each blocked task with its exact unmet
condition. It SHALL keep `evidence.md` concise and SHALL attach bulky
verbatim source material as linked change-local files. A resumed or compacted session SHALL rebuild its position from the
CLI-tracked task ledger, `evidence.md` and Git without owner reconstruction.

#### Scenario: Bulky source material is worth keeping
- **WHEN** a log, transcript or output must be retained verbatim as evidence
- **THEN** execution saves it under the change's `evidence/` folder and links it from a concise `evidence.md` entry instead of pasting it inline

#### Scenario: A session is interrupted mid-delivery
- **WHEN** a new session resumes an unchanged plan with some tasks complete
- **THEN** it identifies completed, blocked and remaining tasks from the ledger, `evidence.md` and Git and continues the remaining work

### Requirement: Execution reports progress from the tracked ledger
Execution SHALL post one short status line in the conversation when it starts a
task, completes a task, pauses or reassesses, and returns control. Each line
SHALL name the current task identifier, completed and total task counts from
the OpenSpec CLI, and any blocked tasks. The control-return report SHALL list
all remaining and blocked tasks. Progress reports SHALL NOT be stored in a
separate status file.

#### Scenario: A task completes
- **WHEN** execution marks a task complete and refreshes Apply instructions
- **THEN** it posts a status line whose counts match the CLI-reported progress

#### Scenario: Execution returns control early
- **WHEN** execution returns control before delivery is complete
- **THEN** its report lists every remaining and blocked task with the blocking condition

### Requirement: Control return is checked against remaining scope
Before returning control, execution SHALL state the remaining authorized scope,
whether any safe in-scope work remains, and the exact completion, owner
decision or blocker condition. A checkpoint, a completed task or group, or a
blocker affecting only some tasks SHALL NOT end execution while safe authorized
work remains.

#### Scenario: A group completes with work remaining
- **WHEN** a task group completes and later authorized tasks are unblocked
- **THEN** execution continues to the next task without returning control

## MODIFIED Requirements

### Requirement: Existing approval covers corrections for the same result
Execution SHALL use the existing approval for the approved result, the listed
delivery files or areas, and directly related rules or files that must change
to keep the result consistent. Within that boundary it SHALL fix
implementation defects, use an embedded Update when planning artifacts must be
changed to describe the corrected result accurately, and repeat only the
evidence made unreliable by the correction without requesting routine
approval.

#### Scenario: A correction makes the plan inaccurate
- **WHEN** an in-scope implementation correction makes an approved design
  sentence, task, or evidence description inaccurate without changing the
  approved result or adding an important effect or risk
- **THEN** execution updates the affected planning artifacts and continues the
  correction and validation under the existing approval

#### Scenario: A task is split without new obligations
- **WHEN** a tracked task proves to contain separately verifiable parts and splitting it adds no requirement, effect or proof obligation
- **THEN** execution adds subtasks under the existing task identity, records the split in `evidence.md`, and continues under the existing approval

#### Scenario: A correction exceeds the existing approval
- **WHEN** a correction would introduce a new capability, external effect,
  permission, destructive operation, or importantly different risk
- **THEN** execution preserves safe in-scope progress and returns for an exact
  owner decision before making that change
