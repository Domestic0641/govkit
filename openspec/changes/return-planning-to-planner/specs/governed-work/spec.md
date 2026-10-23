## ADDED Requirements

### Requirement: Helper launches label planners and executors
The helper SHALL label each lifecycle session it launches with `osgk-change=<change>` and a role: `osgk-role=planner` for Change Initiate, Plan Review and Change Update entries, and `osgk-role=executor` for Change Execute. Other lifecycle, work and review sessions SHALL get no role label. A `mark-planner` operation SHALL label only the calling agent, and only when it runs non-archived in this change's worktree.

#### Scenario: Planner identity is not stored
- **WHEN** a planner is labelled
- **THEN** its identity lives only in the local Paseo daemon's labels and nothing is written to the repository, `.git` or a file

#### Scenario: Execute is launched
- **WHEN** the helper launches Change Execute for a change
- **THEN** the new session carries `osgk-change=<change>` and `osgk-role=executor`

#### Scenario: Hand-started Initiate session writes the first plan
- **WHEN** a Change Initiate session not launched by the helper reaches its `initiate:` checkpoint
- **THEN** it runs `mark-planner` once, which labels that session as the change's planner and writes nothing to the repository

#### Scenario: Mark-planner from another worktree
- **WHEN** `mark-planner` runs in an agent whose cwd is not this change's worktree
- **THEN** it refuses with `mark-planner-wrong-worktree` and labels nothing

### Requirement: Escalations return to the change's planner
When this change's labelled executor starts Plan Review without `--fresh-planner`, and exactly one non-archived, idle, labelled planner of this change runs in this worktree under provider `pi`, the helper SHALL send the composed lifecycle packet to it once, start no session, and report `returned`. Otherwise it SHALL launch a fresh labelled planner and report the fallback reason. A failed send SHALL NOT be retried.

#### Scenario: Return is checked like a launch
- **WHEN** the helper considers a return
- **THEN** it first passes the same identity, checkpoint, worktree and workspace checks as a launch; under `always-external` it does not return, and under `always-ask` the return needs the owner's launch-statement yes

#### Scenario: Planner in another worktree
- **WHEN** the only labelled planner of the change runs in a different worktree
- **THEN** the helper launches a fresh planner and reports `planner-wrong-worktree`

#### Scenario: Context size is not checked
- **WHEN** the helper evaluates the planner
- **THEN** it does not measure context size; context is managed by the host harness settings

#### Scenario: Planner is available
- **WHEN** an executor escalates and the change has one idle labelled planner in this worktree
- **THEN** the packet is sent to that planner, no session starts, and the result is `returned`

#### Scenario: Planner is gone
- **WHEN** no live labelled planner of the change exists
- **THEN** the helper launches a fresh labelled planner and reports `planner-not-found`

#### Scenario: Planner is busy
- **WHEN** the labelled planner is not idle
- **THEN** the helper launches a fresh planner and reports `planner-busy` without waiting

#### Scenario: Owner asks for a fresh planner
- **WHEN** the start includes `--fresh-planner owner-request`
- **THEN** the helper launches a fresh planner and reports `fresh-planner-owner-request`

#### Scenario: Send fails
- **WHEN** the `paseo send` to the planner fails
- **THEN** the result is `ambiguous` with the manual packet and no second send or launch is attempted

### Requirement: An effectively new correction runs in a fresh planner after the owner's yes
When Plan Review Stage 2 routes a correction to Change Update, it SHALL record the expected coverage, `bounded` or `effectively new`, under the review standard's definitions. A `bounded` correction SHALL stay in the current planner. An `effectively new` one SHALL need the owner's yes before a fresh planner starts; a protected-meaning approval serves as that yes. After yes it SHALL record the decision, checkpoint and start the fresh planner for Change Update.

#### Scenario: Owner says yes
- **WHEN** the owner approves a fresh planner for an effectively new correction
- **THEN** Stage 2 records the decision, checkpoints and starts `--entry osgk-change-update --fresh-planner effectively-new`

#### Scenario: Effectively new correction without a meaning change
- **WHEN** Stage 2 expects a correction to be effectively new and protected meaning does not change
- **THEN** it asks the owner whether to start a fresh planner for Change Update and starts nothing before yes

#### Scenario: Bounded correction
- **WHEN** Stage 2 records a correction as `bounded`
- **THEN** Change Update and the follow-up Plan Review run in the current planner

#### Scenario: Change Update entry without the flag
- **WHEN** a start names `--entry osgk-change-update` without `--fresh-planner effectively-new`
- **THEN** the helper refuses with `change-update-fresh-planner-required`

## RENAMED Requirements

- FROM: `### Requirement: The Paseo implementation exposes only start and close-source`
- TO: `### Requirement: The Paseo implementation exposes only start, close-source and mark-planner`

- FROM: `### Requirement: Lifecycle packets mark only a finished executor for closing`
- TO: `### Requirement: Lifecycle packets mark only finished role sessions for closing`

## MODIFIED Requirements

### Requirement: Agents use the helper first and offer approved direct launches
An agent SHALL use the helper whenever a lifecycle or work launch fits and SHALL NOT use direct Paseo commands to get around it. When a needed session cannot be started by the helper, the agent SHALL proactively offer an owner-approved direct `paseo run`, run only approved launches, and otherwise return the prompt. `paseo send` to an existing session remains prohibited, except through the helper's return route to the change's labelled planner.

#### Scenario: Helper launch fits
- **WHEN** a lifecycle or work launch covers the needed session
- **THEN** the agent uses the helper and offers no direct launch

#### Scenario: No helper launch fits
- **WHEN** a new session is requested or would help the owner's request, and no helper launch covers it
- **THEN** the agent offers the session without waiting to be asked, stating exactly what it will do, the full prompt it will receive, and its provider, model and thinking level, and asks for approval
- **AND** the raw command need not be shown, and one offer may list several sessions
- **AND** it runs `paseo run` only after approval, exactly as described

#### Scenario: Offer declined or unanswered
- **WHEN** the owner declines the offer or does not approve it
- **THEN** the agent runs no direct Paseo command and returns the prompt for the owner to start

#### Scenario: Existing session
- **WHEN** work would require messaging an existing session
- **THEN** the agent does not use `paseo send`; only the helper's return route sends to the change's planner

### Requirement: The Paseo implementation exposes only start, close-source and mark-planner
The helper's Paseo implementation SHALL expose only start, `close-source` and `mark-planner`; a review start waits, collects and ends, and a lifecycle start detaches. Separate Paseo wait, collect, end and detach calls SHALL be refused. Only `close-source`, `mark-planner` and the return route MAY address a session the helper did not start. The read-only `profile` operation SHALL be allowed.

#### Scenario: Helper addresses a session it did not start
- **WHEN** the helper acts on a session it did not start
- **THEN** it is a labelled executor or planner of this change for `close-source`, the calling agent for `mark-planner`, or the change's labelled planner for the return route

#### Scenario: Separate Paseo operation is requested
- **WHEN** the helper receives a Paseo wait, collect, end or detach call
- **THEN** it refuses with the manual handoff and runs no Paseo command

#### Scenario: Close-source is requested
- **WHEN** the helper receives a Paseo `close-source` call for one named agent
- **THEN** it addresses only that agent, with inspect, a label check, a bounded wait, stop and archive, and never sends to or deletes it

### Requirement: The session-handoff helper is not an orchestration framework
The helper SHALL NOT use Paseo MCP agent tools, launch without approval, schedule, poll in a monitoring loop, persist session registries or state, or act as a delegated executor. Paseo agent labels set on sessions are the daemon's own metadata, not Kit state. Its only retries SHALL be the bounded start retries allowed after reconciliation and classification; it SHALL never retry a packet send.

#### Scenario: Ambiguous start is not retried
- **WHEN** the start call times out or returns an ambiguous result
- **THEN** no second start is attempted before reconciliation against the session list; a found session is adopted, a retry follows only the bounded reconciliation rules, and any observed session identity is reported with the manual handoff when the helper stops

### Requirement: Lifecycle packets mark only finished role sessions for closing
A lifecycle launch or return packet SHALL include a "Source session close" section only for non-archived agents labelled as this change's executor or planner and running in this change's worktree. It SHALL name the executor source, and, when the packet starts a planner, every other live planner of the change. Titles SHALL NOT decide closability. Unlabelled sessions and work and review packets SHALL NOT get the section.

#### Scenario: Executor hands off
- **WHEN** this change's labelled executor launches or returns to a planner, or launches Change Complete
- **THEN** the packet includes the "Source session close" section naming that executor, whatever its title format

#### Scenario: Planner launches Execute
- **WHEN** the change's planner launches Change Execute
- **THEN** the packet has no "Source session close" section and the receiving session closes no session

#### Scenario: A fresh planner replaces a live one
- **WHEN** the helper launches a new planner while another live labelled planner of the change exists
- **THEN** the packet names that previous planner for closing

### Requirement: A receiving session closes a handed-off source session
After its placement check passes, a receiving session SHALL run `close-source` once for each agent named in its packet's "Source session close" section. `close-source` SHALL refuse the caller, an unknown or archived agent, an agent not labelled as this change's executor or planner in this worktree, and an agent not idle within a bounded wait; otherwise it SHALL stop, archive and verify that agent. It SHALL never send, delete or persist state, and a refusal SHALL NOT stop the workflow.

#### Scenario: Close the change's planner
- **WHEN** `close-source --planner` runs
- **THEN** it applies the same checks to every live labelled planner of the change except the caller and reports each result

#### Scenario: Source finished its work
- **WHEN** a receiving session's packet has a "Source session close" section and its placement check passes
- **THEN** it runs `close-source` once per named agent, each is stopped and archived, and the results are reported

#### Scenario: Source still busy
- **WHEN** the named source does not become idle within the bounded wait
- **THEN** `close-source` refuses with `close-source-still-running`, the source stays open, and the receiving workflow continues

#### Scenario: Target is not an executor
- **WHEN** `close-source` names an unlabelled agent, an agent of another change, or an agent in another working directory
- **THEN** it refuses with `close-source-not-role` and runs no stop or archive

#### Scenario: Agent names itself
- **WHEN** `close-source` is asked to close the calling agent
- **THEN** it refuses with `close-source-self` and runs no stop or archive

### Requirement: Fresh sessions are offered only at workflow entries that benefit
The agent SHALL apply the `launch-approval` policy first and SHALL use a fresh session on entry into Change Initiate, Change Execute, and Change Complete from Change Review. Plan Review from Change Execute SHALL go to the change's planner, returned or fresh, and the resumed Change Execute SHALL start fresh, both under the plan's confirmed execution authority without an offer. Plan Review after Change Initiate SHALL continue in the planning session; only an isolated Stage 1 SHALL leave it.

#### Scenario: Initiate hands the plan to Plan Review
- **WHEN** Change Initiate checkpoints the first complete plan
- **THEN** Plan Review runs in the same session without a fresh-session offer, and only an isolated Stage 1 that Preflight selects leaves it

#### Scenario: Accepted change hands off to Change Complete
- **WHEN** the owner approves Change Complete for accepted work and `launch-approval` is `ask-on-escalation`
- **THEN** the agent starts a fresh session with the configured worker-role pair without asking a separate launch question

#### Scenario: Acceptance without a completion direction
- **WHEN** the owner accepts the work but does not approve Change Complete
- **THEN** the agent offers the Change Complete session and does not launch it

#### Scenario: Plan-changing feedback during Change Execute
- **WHEN** feedback or an escalation during Change Execute needs a plan correction
- **THEN** the escalation returns to the change's planner, or a fresh planner when the return falls back, its Stage 2 runs Change Update and the follow-up Plan Review there, and a fresh Change Execute session starts to resume

#### Scenario: The project always asks
- **WHEN** the project's `launch-approval` setting is `always-ask`
- **THEN** each of these starts or returns asks its launch question instead

### Requirement: A planner session continues the recorded review
Before a Change Review in the Execute session hands a possible plan change to the change's planner, the Execute session SHALL checkpoint the review records durably. The planner, whether returned to or freshly launched, SHALL preside over Plan Review Stage 2 for the recorded possible plan change, continue the automatic provenance, and SHALL NOT treat the handoff as human entry.

#### Scenario: Planner session receives an isolated review
- **WHEN** the change's planner receives a Change Review whose isolated Stage 1 findings include a possible plan change
- **THEN** it presides over Plan Review Stage 2 for that finding, dispatches no reviewer, and does not reclassify the handoff as human entry

### Requirement: Change Update stays in the confirming session
Change Update SHALL run in the Plan Review session whose Stage 2 confirmed the correction. The helper SHALL refuse `osgk-change-update` as a launch entry except with `--fresh-planner effectively-new` for an owner-approved effectively new correction. Plan Review after Change Update SHALL continue in the session that ran it unless Plan Review Preflight selects isolated Stage 1, which SHALL use the isolated Stage 1 route.

#### Scenario: Change Review sends a correction to Change Update
- **WHEN** a bounded plan correction passed from Change Review is confirmed by Plan Review Stage 2 in the planner session
- **THEN** Change Update and the following Plan Review run in that planner session and no further fresh-session offer is made

#### Scenario: Change Update launch is requested
- **WHEN** the helper receives `osgk-change-update` as a lifecycle entry without `--fresh-planner effectively-new`
- **THEN** it refuses with the manual handoff and runs no Paseo command

### Requirement: Change Review after Execute moves to a planner session only for plan changes
Change Review SHALL run in the Execute session after its checkpoint. When Preflight selects isolated Stage 1, that session SHALL dispatch it and receive the findings for Stage 2. Corrections within existing protected meaning SHALL stay there for Change Execute. Only a possible plan change, never isolation, SHALL go to the change's planner, under the plan's confirmed execution authority, through the helper's return route or a fresh planner when it falls back.

#### Scenario: Bounded review stays with the executor
- **WHEN** Preflight keeps Stage 1 in context and Stage 2 finds only delivery defects
- **THEN** review and the delivery corrections stay in the Execute session and no fresh session starts

#### Scenario: Isolated Stage 1 after Execute
- **WHEN** Preflight in the Execute session selects isolated Stage 1
- **THEN** that session dispatches one contained or external reviewer, receives its findings and presides over Stage 2

#### Scenario: Finding has a planning consequence
- **WHEN** Stage 2 in the Execute session finds a possible plan change
- **THEN** the review records are checkpointed and the finding goes to the change's planner, which presides over Plan Review Stage 2, runs Change Update and Plan Review, and then starts a fresh Change Execute session
