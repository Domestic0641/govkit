# Single-session planner with unified named gates, fast execution and research

## Why
Spawning a second planner session at Intent approval wastes time on cold starts while `gates.yaml` relies on brittle file-count cutoffs and opaque gate numbers (`Gate 0`–`Gate 7`). Planners also lack one consistent per-task execution rule and must hand-draft `research.question` entries to dispatch research.

## Contributes to
- sessions: makes one mechanical Intent-phase workspace decision (`all three ratings low + unprotected` stays in the initial session; anything else opens a dedicated change workspace with the planner living there).
- proportion: retires the brittle `localized` file/task-count proxy in favor of `reach = low`, aligns workspace/planning/review/build-approval/auto-merge on one boundary, gives every gate a plain-English name, and generates a plain-English gate overview from `govkit framework gates`.
- execution: replaces file-count cutoffs with one consistent per-task rule in `gates.yaml`/`gates-core.mjs` (mechanical worker-forcing checks pre-execution, structured warm-context `Where: here` declaration decided at the end of planning—especially when Plan Review is skipped—or on a just-read finding fix, and mechanical post-hoc `git diff` lines/hunks/files escalation at Verification).
- research: lets the planner decide inline vs. worker after making its research plan using a bounded read-volume budget instead of the arbitrary 3-file cap, and adds one-command `govkit research <name> "<q>"`.
- kit-text: updates cards, templates, and static rules to match single-session ownership, plain-English gate names, unified execution rules, and one-command research.
- Objective: balances cost, quality, and owner time pragmatically from one consistent, inspectable gate policy while keeping automatic post-execution safety escalations intact.

## What changes
- **Single Intent-phase workspace/session decision:** Evaluated mechanically at Intent (Gate 0) from already-known facts: when `risk = low`, `openness = low`, `reach = low`, and no protected surface is touched, the initial session stays active without spawning a second planner or separate workspace; otherwise (`risk/openness/reach >= middle` or protected surface), the kit opens a dedicated workspace with the planner living there. (If an in-context change later needs a worker or isolated review, a workspace can be created lazily for that worker.)
- **Ultra-light planning aligned on `reach = low`:** Retire the `localized` file/task-count proxy. When `risk = low`, `openness = low`, `reach = low`, and no protected surface is touched (the same boundary already used for Completion auto-merge), the same session writes an ultra-light `# Plan` (brief task + proof), Plan Review is skipped, and Intent approval satisfies Build Approval (no second stop before execution).
- **Research after planning scope:** Replace the arbitrary `inline_max_files: 3` rule with a bounded read-volume budget (`rg`, `git log`, `wc -l`, targeted line-range reads). After drafting its research plan, the planner runs targeted lookups inline within the read-volume guardrail and dispatches broad sweeps, unknown-surface discovery, large reads, or external sources (`min(risk, openness) >= middle`) to a fresh worker via one-command `govkit research <name> "<question>" --where "<paths>"`.
- **One unified per-task execution rule (same for initial tasks and post-review fixes):** Evaluated in `gates.yaml` / `gates-core.mjs` without file counts or pre-execution diff-line guesses:
  - **Mechanical worker-forcing checks (pre-execution):** `>= 3` pending tasks forces `loop`; `verify != command`, protected policy/spec files (`capabilities/`, `AGENTS.md`, `govkit/config/gates.yaml`), or `risk = high` forces `worker`.
  - **Warm-context `Where: here` declaration:** Decided primarily once at the end of planning (especially when Plan Review is skipped and execution follows immediately while context is warm, or right after reading a targeted review finding), declaring the exact known edit boundary and warm anchor (1–3 localized hunks or one uniform mechanical transform) with fast command proof.
  - **Mechanical post-hoc Verification (Gate 6):** Inspects the actual `git diff` (lines, hunks, files, unplanned files, protected surfaces) and proof command; automatically escalates to an isolated fresh reviewer whenever the diff exceeds post-hoc thresholds, touches a protected surface, is `risk >= middle`, or used the warm-context anchor on non-low-risk work.
- **Plain-English gate names and generated overview:** Name all eight gates in plain English (`Intent`, `Research`, `Planning`, `Plan Review`, `Build Approval`, `Execution`, `Verification`, `Completion`) and update `govkit framework gates` to generate a plain-English overview of each gate's name, criteria and logic, decision, and consequences directly from the live gate policy.

## Why this is the least
Keeping `# Plan` ultra-light (rather than ripping `# Plan` out of `change.md`, `deliver`, and `complete`) preserves the existing verification and completion machinery while aligning every fast-path gate onto one clean boundary and one inspectable source of truth.

## You will see
- Running `govkit framework gates` prints a plain-English overview of every named gate (`Intent` through `Completion`), its criteria/logic, the decision it makes, and its consequences—generated directly from the live framework.
- Low-risk, low-openness, low-reach, unprotected changes stay in one session, write an ultra-light plan with no plan review or second stop, run in-context right after planning, and verify via command proof + delivery ledger entry; anything `middle`/`high` or protected opens a dedicated workspace and runs full planning and review.
- Every task (initial or post-review fix) uses the same mechanical pre-execution worker-forcing checks, structured warm-context declaration, and automatic post-hoc `git diff` (lines/hunks/files) escalation at Verification.
- Running `govkit research <name> "<question>" --where "<paths>"` dispatches a research worker in one command, and planners decide inline vs. worker from their research plan and read-volume budget.

## Not included
- Ripping `# Plan` out of `change.md`, `deliver`, or `complete` (ultra-light `# Plan` preserves compatibility with much lower risk).
- Grouping post-review finding corrections into a single correction task instead of reopening multiple original tasks (filed as follow-up `group-post-review-finding-corrections-in-20261217`).
- Removing the owner's explicit `direct` change override.
- External non-plan worker hand-over (`general-hand-over`), scratch-run cleanup (`scratch-runs-leave-nothing`), or research completeness rules (`research-completeness`).

## Depends on
- mechanical-gates-and-advance: Unified gate evaluation, `govkit framework gates`, and automatic Verification diff-size escalation build directly on the stateless mechanical gates and `govkit advance`.

## Capability: sessions
### Changed requirements
#### Requirement: A change's sessions sit in the change's own workspace (R8)
At Intent approval, a single mechanical check decides workspace creation: when `risk = low`, `openness = low`, `reach = low`, and no protected surface is touched, the initial session continues as active planner/executor without spawning a separate workspace or second planner; otherwise, the kit creates a dedicated workspace named for the change with the planner, workers, and reviewers living there.

##### Scenario: Low-low-low unprotected change stays in initial session
- WHEN Intent is approved with `risk = low`, `openness = low`, `reach = low`, and no protected surface
- THEN the initial session stays the active planner/executor on the change's branch without spawning a second planner session or separate workspace

##### Scenario: Higher-rated or protected change gets its own workspace
- WHEN Intent is approved with any rating `middle` or `high`, or touching a protected surface
- THEN the kit creates a dedicated workspace for the change with the planner living there, and any worker or reviewer started for the change runs in that workspace

##### Scenario: Research before the change exists
- WHEN a session running Phase 1 hands research on a request before the owner has directed work on a change
- THEN the research worker's session runs in the project's primary checkout, and no workspace is made for the change yet

##### Scenario: A host without workspaces
- WHEN the host has no workspaces
- THEN sessions are started as they are today, and the command says no workspace was made

#### Requirement: One session owns a piece of work at a time (R9)
The initial session owns an all-low unprotected change from intake through completion by default; ownership passes to a fresh planner in the change's workspace when Intent's mechanical check calls for a workspace or on explicit hand-over (`govkit hand <name> --unit planning`), and while a handed-over planner is alive the prior session writes nothing more for that change.

##### Scenario: The owner approves what is wanted and says to go on
- WHEN the owner approves Intent and says to go on for an all-low unprotected change
- THEN the initial session stays the active planner/executor and continues directly from the approved records without spawning a second planner session

##### Scenario: The owner approves and stops
- WHEN the owner approves Intent and says to stop there
- THEN no change worktree is opened and the items stay wanted

##### Scenario: An item that is already wanted
- WHEN the owner tells a main session or a finished change's session to work on an item that is already wanted
- THEN that session stays active for an all-low unprotected change or opens the change's workspace and planner when any rating is `middle`/`high` or a protected surface is touched

##### Scenario: Explicit hand-over to a fresh planner
- WHEN a session hands a change to a fresh planner with `govkit hand <name> --unit planning`
- THEN the new planner owns the change in its workspace and the kit refuses writes from the prior session while the new planner is alive; once that session is closed, gone or never came up, the refusal lifts

##### Scenario: A host that cannot start a session
- WHEN the host cannot start a session for a planner hand-over
- THEN the current session carries on as the planner

## Capability: proportion
### Changed requirements
#### Requirement: The ratings decide which steps are done (R3)
Which steps a piece of work goes through—workspace creation, planning depth, plan review, build approval, research mode, execution mode, verification review, and completion—follow from its ratings (`risk`, `openness`, `reach`), protected surfaces, and mechanical gate criteria in `gates.yaml` without arbitrary file-count cutoffs; every gate has a plain-English name (`Intent`, `Research`, `Planning`, `Plan Review`, `Build Approval`, `Execution`, `Verification`, `Completion`), and `govkit framework gates` generates a plain-English overview of each gate's criteria, logic, decision, and consequences directly from the live policy.

##### Scenario: Ultra-light in-context planning
- WHEN `risk = low`, `openness = low`, `reach = low`, and no protected surface is touched
- THEN the initial session stays active, Planning uses an ultra-light `# Plan` (brief task and proof), Plan Review is skipped, and Intent approval satisfies Build Approval with no second owner stop before execution

##### Scenario: Full planning and review
- WHEN `risk >= middle`, `openness >= middle`, `reach >= middle`, or a protected surface is touched
- THEN a dedicated workspace is opened, Planning writes a full plan, Plan Review is required, and Build Approval stops for the owner's yes before execution

##### Scenario: Plain-English gate overview generated from framework
- WHEN the owner or an agent runs `govkit framework gates`
- THEN the command outputs each named gate in plain English—its name, the criteria and logic it uses, the decision it makes, and its consequences—generated directly from the active gate policy and evaluator

## Capability: execution
### Changed requirements
#### Requirement: Tasks go to a fresh worker unless the work is small (R1)
One consistent per-task rule in `gates.yaml` and `gates-core.mjs` decides Execution (`Where: here`, `worker`, or `loop`) identically for initial tasks and post-review fixes without file-count cutoffs or pre-execution diff-line guesses: mechanical pre-execution rules force `worker`/`loop` when required, warm-context `Where: here` is declared primarily at the end of planning (especially when Plan Review is skipped) or right after reading a targeted finding, and post-execution Verification mechanically checks the actual `git diff` (lines, hunks, files) and escalates when thresholds are exceeded.

##### Scenario: Task runs in-context via warm-context declaration
- WHEN a task (initial or post-review fix) passes all mechanical worker-forcing checks (fewer than 3 pending tasks, `verify = command`, no protected policy/spec files, `risk != high`) and declares a warm-context `Where: here` boundary (exact known edit spots, 1–3 localized hunks or one uniform mechanical transform) right after planning or reading a targeted finding
- THEN Execution allows the active session to carry it out in-context (`Where: here`)

##### Scenario: Task mechanically forced to fresh worker or loop
- WHEN a change has 3 or more pending tasks, or a task lacks a fast automated command proof (`verify != command`), touches protected policy/spec files, is `risk = high`, or is not warm in the planner's context
- THEN Execution dispatches it to a fresh worker or `loop.mjs`, and its `Where` line says so

##### Scenario: Post-execution diff or risk escalates verification
- WHEN an in-context edit's actual `git diff` exceeds the post-hoc line or hunk threshold in `gates.yaml`, touches an unplanned or protected file, is `risk >= middle`, or used the warm-context anchor on non-low-risk work
- THEN Verification automatically escalates delivery review to an isolated fresh reviewer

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
After drafting its research plan, a planning session decides inline vs. worker using a bounded read-volume budget (`rg`, `git log`, `wc -l`, targeted line-range reads) rather than an arbitrary file-count cap, and hands broad cross-module sweeps, unknown-surface discovery, large reads, or external sources (`min(risk, openness) >= middle`) to a research worker via `govkit research`.

##### Scenario: Quick read-only checks inline
- WHEN a planning session's research plan calls for targeted repository facts within the read-volume budget
- THEN it checks them inline without hitting an arbitrary 3-file cap or spawning a worker

##### Scenario: Broad audit or external sources
- WHEN a planning session's research plan requires a broad cross-module sweep, unknown-surface discovery, large reads beyond the inline budget, or external sources
- THEN it hands the question to a research worker via `govkit research` and works from the report

##### Scenario: Research that needs judgment
- WHEN a question can only be answered with the judgment of the session that plans
- THEN that session answers it itself and says why in its note

## Capability: kit-text
No requirement changes: updating cards, templates, and static rules for single-session ownership, plain-English gate names, unified execution rules, and one-command research follows R1–R5.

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
- route: intent approved and planning
- date: 2026-12-17
- session: 4efcafe7-23fa-47d5-8619-e16c817776b9
- authority: Yes
- base: 1c60b9765b678616a7f2abe570a3de3732636476
- summary: Keep initial session as planner with unified gate rules, plain-English gate overview, and fast in-context execution and research
- status: wanted
- note:
