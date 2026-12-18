# Clean up loop sessions, run detached, and slim task packets

## Why
Failed, retried, or blocked loop workers and prior loop terminals accumulate in the host workspace, the loop opens a blank terminal tab that prints nothing until it exits, and every task worker receives ~60% irrelevant planner-only rules and standards. This clutters workspaces and wastes tokens on every task.

## What changes
- Non-filed, failed, retried, partly-done, or blocked loop worker sessions (once safely terminal) and prior ended loop terminals are closed automatically while retaining their readable logs and preserving unresolved-worker safeguards.
- The execution loop runs as a detached background process by default instead of opening a blank terminal tab, streaming live per-task progress to a durable status log readable via `govkit loop status` and `govkit status`.
- Task workers receive a lean, unit-specific packet containing only the task, pinned terms, worker-relevant rules/standards, and result contract—stripping planner-only rules, multi-unit route descriptions, and irrelevant standards.

## You will see
- After a multi-task loop run with retries or blocks, no stale worker sessions or old loop terminal tabs remain open in your workspace, and logs remain readable.
- Running a loop creates no blank terminal tab; `govkit loop status` and `govkit status` show live task progress, attempts, and blockers.
- Task worker packets shrink substantially by removing planner-only rules and irrelevant standards while keeping all task authority and proof terms intact.

## Not included
- Task immutability, in-code stale proof refresh, grouped post-review remediation, 2-round counter resets, or Write-list recovery (handled in `loop-correctness-and-recovery`).
- Visual explorer UI or compact owner-ask stops (handled in `owner-ux-and-visual-explorer`).
- Verification hardening, research `answers:` validation, or cost measurement updates (handled in `verification-hardening-and-research-citations`).

## Depends on
- loop-correctness-and-recovery: shares loop and hand seams; sequencing after 1a avoids merge conflicts on `loop.mjs` and `hand.mjs`.

## Priority
Priority 1b of the execution-loop sequence (runs right after `loop-correctness-and-recovery`; independent of the parallel research-outside-planning change).

## Capability: sessions

### Changed requirements

#### Requirement: A finished session is closed (R4)
The kit closes each session it started when that session's work is done.

##### Scenario: A result is filed
- WHEN a worker's result has been filed
- THEN the worker's session is closed, its log can still be read, and it can be brought back for a second review

##### Scenario: A failed worker
- WHEN a non-loop hand-over failed
- THEN the worker's session stays open until the work is handed again or the change ends

##### Scenario: A terminal loop worker or ended loop terminal
- WHEN a loop worker attempt finishes without being filed (failed, retried, escalated, partly done, or blocked) and is confirmed terminal, or when a new loop starts after an earlier loop ended
- THEN the kit closes that terminal loop worker session and any prior ended loop terminal automatically while keeping its log readable and never killing an active or uncertain worker

##### Scenario: A change ends
- WHEN the owner accepts a change or withdraws it
- THEN every worker session of the change is closed and the change's folder is removed, then made again empty so that the planner's session can still take a turn; the planner's session and the change's workspace are kept for the owner to read, talk to and close

#### Requirement: Task execution runs as a visible background loop that wakes the planner only at boundaries (R13)
The unified task execution loop runs as a background process with accessible live status (detached by default, without requiring an interactive terminal tab) for all worker tasks and wakes the planning session only at `Where: here` tasks, blockers, or completion.

##### Scenario: Worker finishes a task attempt inside the loop
- WHEN a worker finishes a task attempt and the loop advances to the next worker task, retries, or escalates
- THEN the planning session is not woken and live progress is written to the loop's status record and log

##### Scenario: Loop reaches a planner boundary
- WHEN the loop finishes all worker tasks, reaches a `Where: here` task, or stops on a blocker
- THEN the loop wakes the planning session once with the recorded state

## Capability: execution
No requirement changes: `execution` R7 (*Dispatching a worker task*) already requires a minimal single-task packet with pinned terms and bounded retry envelope; slimming task-worker packets removes irrelevant planner-only overhead under R7.

## Capability: kit-text
No requirement changes: any worker card or packet-template trimming stays at or under existing limits under `kit-text` R1–R5.

## Follow-ups taken up
- close-non-filed-partly-done-blocked-loop-20261217

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved
- date: 2026-12-18
- session: d6e4c587-db82-4ce4-905b-22fde8428f7b
- authority: yes
- base: 7420b9fa7d71f9ecec705630117fa5386be53448
- summary: Clean up loop sessions, run detached, and slim task packets
- status: wanted
- note:
