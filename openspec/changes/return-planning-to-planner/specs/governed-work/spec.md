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

### Requirement: The Paseo implementation exposes only start and close-source
The helper's Paseo implementation SHALL expose only start, `close-source` and `mark-planner`, composing the other operations for the session that call started: a review start waits, collects and ends; a lifecycle start detaches. Separate Paseo wait, collect, end and detach calls SHALL be refused. Only `close-source`, `mark-planner` and the return route MAY address a session the helper did not start: `close-source` addresses labelled executors and planners of this change, `mark-planner` the calling agent, and the return route the change's labelled planner. The read-only `profile` operation, which reads only the provider inventory, SHALL be allowed.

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

### Requirement: Lifecycle packets mark only a finished executor for closing
A lifecycle launch or return packet SHALL include a "Source session close" section only for agents that are known, inspectable, non-archived, labelled as this change's executor or planner, and running in this change's worktree. It SHALL name the executor source when the sender is one, and, when the packet starts a new planner, every other live planner of the change. Titles SHALL NOT decide closability. Initiate sources, unlabelled sessions, and work and review packets SHALL NOT get the section; a planner stays open until a newer planner replaces it or the change completes.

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
After its placement check passes, a receiving session whose packet has a "Source session close" section SHALL run the helper's `close-source` operation once for each agent named there. `close-source` SHALL itself refuse the calling agent, an unknown or archived agent, an agent not labelled as this change's executor or planner in this worktree, and an agent not idle within a bounded wait; otherwise it SHALL stop, archive and verify that one agent. `close-source --planner` SHALL apply the same checks to every live labelled planner of the change except the caller. It SHALL never send, delete or persist state; a refusal SHALL NOT stop the workflow.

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
