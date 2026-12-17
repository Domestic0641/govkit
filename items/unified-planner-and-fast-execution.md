# Keep initial session as planner with fast in-context execution and research

## Why
Spawning a second planner session at Intent approval creates cold-cache wake-ups and redundant context rebuilding on routine changes. Meanwhile, `read_limit: 3` is prose-only and asking a research worker requires drafting a multi-section `research.question` ledger entry first.

## Contributes to
- sessions: keeps the initial session as the active planner and executor on the change's worktree instead of spawning a second planner at Intent approval.
- execution: enables Gate 5 in-context execution on `Where: here` for bounded 1–3 file low-risk edits with automatic Gate 6 diff-size escalation.
- research: replaces the 3-file prose read limit with a read-only bash/file budget and adds one-command `govkit research <name> "<q>"`.
- kit-text: updates cards and static rules to match single-session ownership and one-command research.
- Objective: eliminates cold-cache wake-up overhead and cuts Cost and Owner's time on routine changes while keeping Gate 6 safety escalations intact.

## What changes
- After Gate 0 approval, the initial session stays the active planner/executor on the change's worktree/branch by default instead of spawning a second planner session; explicit hand-over (`govkit hand --unit planning`) remains available for high-reach work or session transfer.
- Gate 5 runs small, bounded, low-risk code edits (1–3 files, fast proof) in-context (building on `Where: here`), while Gate 6 automatically escalates to isolated delivery review if the actual diff exceeds the in-context threshold.
- The `read_limit: 3` rule is replaced by a read-only bash/file query budget (`rg`, `git log`, `wc -l`, bounded file reads) for planners, reserving research workers for broad cross-module audits or external sources.
- One command (`govkit research <name> "<question>" --where "<paths>"`) records the question and dispatches a research worker directly without hand-drafting `research.question.md`.

## Why this is the least
Once mechanical gates from `mechanical-gates-and-advance` guard scope creep and diff sizes, keeping the initial session warm, running tiny edits in-context, and cutting research dispatch friction directly removes the biggest remaining token and latency overhead.

## You will see
- Approving Gate 0 moves the current session onto the change's worktree without spawning a second planner session.
- A bounded 1–3 file low-risk edit runs in-context via Gate 5 and automatically escalates to isolated review at Gate 6 if the diff grows past the threshold.
- Running `govkit research <name> "<question>" --where "<paths>"` dispatches a research worker in one command, and planners can run read-only repo queries without hitting an arbitrary 3-file rule.

## Not included
- Replacing the four named paths with stateless mechanical gates (covered by `mechanical-gates-and-advance`).
- External non-plan worker hand-over (`general-hand-over`) or scratch-run cleanup (`scratch-runs-leave-nothing`).
- Research completeness and review-packet citation rules (remains with `research-completeness`).
- Periodic strategy-triage commands (`triage-digest`, batch `follow-up apply`).

## Depends on
- mechanical-gates-and-advance: Gate 5 in-context execution and automatic Gate 6 diff-size escalation rely on the stateless mechanical gates and `govkit advance`.

## Capability: sessions
### Changed requirements
#### Requirement: A change's sessions sit in the change's own workspace (R8)
A change's worktree and any workers or reviewers started for it sit in one workspace named for the change, while the initial session continues as the active planner/executor on that worktree by default.

##### Scenario: The active planner of a change
- WHEN Gate 0 is approved and work begins on a change
- THEN the kit creates the change's branch and worktree and keeps the initial session as active planner/executor on that worktree without spawning a second planner session

##### Scenario: A worker of a change
- WHEN work is handed to a worker or reviewer for a change that has a workspace
- THEN the worker's session is started in that workspace

##### Scenario: Research before the change exists
- WHEN a session running Phase 1 hands research on a request before the owner has directed work on a change
- THEN the research worker's session runs in the project's primary checkout, and no workspace is made for the change yet

##### Scenario: A host without workspaces
- WHEN the host has no workspaces
- THEN sessions are started as they are today, and the command says no workspace was made

#### Requirement: One session owns a piece of work at a time (R9)
The initial session owns the change from intake through completion by default; ownership passes to a new planner only on explicit hand-over (`govkit hand <name> --unit planning`), and while a handed-over planner is alive the prior session writes nothing more for that change.

##### Scenario: The owner approves what is wanted and says to plan now
- WHEN the owner approves Gate 0 and says to go on
- THEN the initial session stays the active planner/executor on the new change's worktree and continues directly from the approved records without spawning a second planner session

##### Scenario: The owner approves and stops
- WHEN the owner approves Gate 0 and says to stop there
- THEN no change worktree is opened and the items stay wanted

##### Scenario: An item that is already wanted
- WHEN the owner tells a main session or a finished change's session to work on an item that is already wanted
- THEN that session opens the change's worktree and becomes its active planner/executor directly

##### Scenario: Explicit hand-over to a fresh planner
- WHEN a session explicitly hands a change to a fresh planner with `govkit hand <name> --unit planning`
- THEN the new planner owns the change in its workspace and the kit refuses writes from the prior session while the new planner is alive; once that session is closed, gone or never came up, the refusal lifts

##### Scenario: A host that cannot start a session
- WHEN the host cannot start a session for an explicit hand-over
- THEN the current session carries on as the planner

## Capability: execution
### Changed requirements
#### Requirement: Tasks go to a fresh worker unless the work is small (R1)
Gate 5 runs small, bounded, low-risk edits (1–3 files, fast proof) in-context in the active planning session (`Where: here`), while larger, judgment-heavy, or multi-task batches go to fresh workers or `loop.mjs`; if an in-context edit exceeds the diff-size threshold, Gate 6 automatically escalates delivery review to an isolated reviewer.

##### Scenario: Small bounded edit runs in-context
- WHEN a task is a small, bounded, low-risk edit (1–3 files with a fast proof) and touches no protected spec/policy surface requiring worker isolation
- THEN Gate 5 allows the active session to carry it out in-context (`Where: here`)

##### Scenario: Larger or batch tasks go to workers or loop
- WHEN a change has multiple tasks, touches more than three files, or requires isolated execution
- THEN Gate 5 dispatches tasks to fresh workers or `loop.mjs`, and each task's `Where` line says so

##### Scenario: In-context edit grows past threshold
- WHEN an in-context edit's actual `git diff` exceeds the in-context threshold
- THEN Gate 6 automatically escalates delivery review to an isolated reviewer

## Capability: research
### Changed requirements
#### Requirement: Research is kept in one growing record (R2)
The project has one record of research, which holds each question and the reports that answer it, and a one-command dispatch (`govkit research <name> "<question>"`) records and hands off a question without a hand-drafted `research.question` entry.

##### Scenario: A question is asked
- WHEN a research question is recorded (either via draft or via `govkit research <name> "<question>" --where "<paths>"`)
- THEN it records the question, target paths, and concerns in the research record and, for the one-command form, dispatches the research worker directly

##### Scenario: A question already answered
- WHEN a question the record already answers comes up again
- THEN the earlier entry is cited, and the question is not researched again

#### Requirement: A session that plans reads little of the repository itself (R4)
A planning session may use a bounded read-only bash and file query budget (`rg`, `git log`, `wc -l`, targeted file reads) for quick checks, and hands broad cross-module audits or external-source research to a research worker.

##### Scenario: Quick read-only checks inline
- WHEN a planning session needs targeted repository facts within the read-only bash/file budget
- THEN it checks them inline without hitting a hard 3-file cap or spawning a worker

##### Scenario: Broad audit or external sources
- WHEN a planning session needs a broad cross-module audit or external sources beyond the inline budget
- THEN it hands the question to a research worker via `govkit research` and works from the report

##### Scenario: Research that needs judgment
- WHEN a question can only be answered with the judgment of the session that plans
- THEN that session answers it itself and says why in its note

## Capability: kit-text
No requirement changes: updating cards and static rules for single-session ownership and one-command research follows R1–R5.

## Follow-ups taken up
- for-simple-work-of-a-few-lines-with-a-co-20261207
- the-limit-on-what-a-planning-session-rea-20261208
- ensure-planners-use-govkit-hand-unit-res-20261215
- optimize-whole-delivery-cost-with-warm-c-20261217
- grep-downstream-test-fixtures-before-wri-20261213
- open-ended-exploration-needs-its-own-way-20261208

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved
- date: 2026-12-17
- session: 9876f297-0e80-4367-a1bf-15856cd4f39d
- authority: Okay, that's approved.
- base: 9d44ad349aaa7c1274d3eb73aaf0d3d30851c55a
- summary: Keep initial session as planner with fast in-context execution and research
- status: wanted
- note:
