# sessions

## Requirements

### Requirement: One session owns a change in its own workspace (R1)
A non-trivial change runs in its own git worktree owned by one planner session, and on a host with workspaces every session handed out for it shares one workspace named for the change, except research before Intent approval; all-low unprotected work may stay in the current session, and work with nothing handed out gets no workspace.

#### Scenario: Worktree isolation for non-trivial changes
- WHEN a change is above all-low or touches a protected surface
- THEN it runs in a dedicated worktree and branch owned by one planner session, and its planner, even when handed on before Intent approval, its task workers and its reviewers all start in the one workspace named for it, made at the first hand and reused after

#### Scenario: Session recovery from repository records
- WHEN a planner session is lost or restarted
- THEN `govkit next <name>` recovers its exact state from committed records

(plan `one-workspace-per-change`)

### Requirement: Unattended worker dispatch through one mechanism (R2)
Every provider starts workers and reviewers through one uniform mechanism in unattended mode, without blocking the calling session, and each session gets only the access its job needs; this holds for any harness the host uses, on Linux and on Windows without administrator rights.

#### Scenario: Asynchronous hand-over
- WHEN the planner hands a task, research question, or review via `govkit hand` or `govkit research`
- THEN the worker launches unattended in the background and the planner's command returns immediately

#### Scenario: Host refusal reported clearly
- WHEN the host refuses to start a worker session
- THEN the kit reports the host's exact reason and writes no partial hand-over state

#### Scenario: Access follows the job
- WHEN the kit starts a reviewer or a worker
- THEN a reviewer's change to the project is blocked, or found when the review returns and the review refused; a worker cannot push with an ordinary Git push; and a limit the harness cannot hold is named at the hand-over

(plan `access-by-role`)

### Requirement: Watcher wakes the planner and closes finished workers (R3)
A lightweight watcher notifies the planner when a worker ends and closes finished worker sessions cleanly.

#### Scenario: Completion wakeup
- WHEN a handed worker or a whole build finishes
- THEN the watcher wakes the planner session at once, or as soon as its running turn ends, and closes the worker session while keeping its log readable

#### Scenario: Visible active workers and clean cancellation
- WHEN workers are running or a change is cancelled
- THEN active workers can be listed and cancellation closes or accounts for every running worker

(plan `trustworthy-gates-and-placed-prose`)

### Requirement: Worker packets include needed context (R4)
Every worker packet gives the worker its assignment, relevant plan sections (including referenced Decisions and Documentation), and a short policy-driven card (~20 lines).

#### Scenario: A packet is complete and short
- WHEN an agent starts an action or receives a hand-over
- THEN the plan decisions and documentation notes its task names are included automatically, and its card is ~15–20 lines generated from the four-milestone policy, with no framework wiring or legacy route lists

(plan `access-by-role`)

### Requirement: Research is proportional, inline-first, and parallelizable (R5)
Research reads the repository directly by default, scales external investigation to `risk` and `openness`, records the distilled design basis inside `# Plan`, and offloads to parallel research workers only when broad sweeps or noisy external comparisons would clutter the planner's context.

#### Scenario: Inline-first repo research and parallel sweeps when needed
- WHEN planning investigates affected surfaces or external options
- THEN the planner reads repository files directly (or via read-only native lookups) by default, and uses `govkit research` only for broad parallel sweeps or external comparisons where context isolation helps

(plan `phase-b-reset`)

### Requirement: The kit knows whether it runs in a contained place (R6)
The kit tests the boundary around it by trying what must fail, whatever makes that boundary, with any harness, on Linux without administrator rights, and the host's settings say whether an open boundary stops work.

#### Scenario: The boundary is tested, not declared
- WHEN the kit is asked whether it runs in a contained place
- THEN it tries each listed route to private files, machine control, publishing credentials and outside sessions, keeps nothing it finds, and names each route that is open and each it could not test

#### Scenario: An open boundary stops work where the host requires one
- WHEN a hand-over is made on a host that requires a contained place while a listed route is open or could not be tested
- THEN it is refused; on any other host a hand-over does not run the test

(plan `kit-cleanup`)
