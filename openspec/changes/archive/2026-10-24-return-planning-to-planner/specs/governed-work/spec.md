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

#### Scenario: One yes covers the review after the correction
- **WHEN** the owner says yes to an effectively new correction in Stage 2
- **THEN** that yes also approves the isolated Plan Review of the corrected plan, recorded once and referenced as its owner decision, and no second question is asked

#### Scenario: Effectively new correction without a meaning change
- **WHEN** Stage 2 expects a correction to be effectively new and protected meaning does not change
- **THEN** it asks the owner whether to start a fresh planner for Change Update and starts nothing before yes

#### Scenario: Bounded correction
- **WHEN** Stage 2 records a correction as `bounded`
- **THEN** Change Update and the follow-up Plan Review run in the current planner

#### Scenario: Prediction missed
- **WHEN** a correction recorded as `bounded` is classified `effectively new` by the following Preflight
- **THEN** Plan Review stops for the owner before Stage 1 and does not continue unattended

#### Scenario: Change Update entry without the flag
- **WHEN** a start names `--entry osgk-change-update` without `--fresh-planner effectively-new`
- **THEN** the helper refuses with `change-update-fresh-planner-required`

### Requirement: A returned planner treats the packet as an automatic handoff
A planner that receives a packet through the return route SHALL treat it as an automatic lifecycle handoff, not as owner input. It SHALL run the same placement and Governance checks as a launched receiver before acting, and SHALL take authority only from that handoff's recorded approval, not from its earlier frame or conversation.

#### Scenario: Packet arrives in an existing planner
- **WHEN** a returned packet arrives as a turn in the planner's conversation
- **THEN** the planner qualifies placement and Governance for Plan Review Stage 2 under automatic provenance and does not record the packet as owner feedback or direction

## RENAMED Requirements

- FROM: `### Requirement: The Paseo implementation exposes only start and close-source`
- TO: `### Requirement: The Paseo implementation exposes only start, close-source and mark-planner`

- FROM: `### Requirement: Lifecycle packets mark only a finished executor for closing`
- TO: `### Requirement: Lifecycle packets mark only finished role sessions for closing
The Kit SHALL keep the latest planner and the latest executor of a change open and close only older ones. A lifecycle launch packet SHALL include a "Source session close" section only for non-archived agents labelled as this change's executor or planner, running in this change's worktree and idle at lookup: when it starts a planner, every other planner of the change; when it starts an executor, every other executor of the change. A return packet and a handoff SHALL NOT name the latest executor or planner. Titles SHALL NOT decide closability. Unlabelled sessions and work and review packets SHALL NOT get the section.

#### Scenario: Executor hands off to the planner
- **WHEN** this change's labelled executor returns an escalation or a completed delivery to the planner
- **THEN** the packet has no "Source session close" section and the executor stays open

#### Scenario: Planner launches a new executor
- **WHEN** the change's planner launches Change Execute while an older idle labelled executor of the change exists
- **THEN** the packet names that older executor for closing

#### Scenario: Older session is not idle
- **WHEN** an older planner or executor of the change was not idle at lookup
- **THEN** the packet does not name it for closing and it stays open

#### Scenario: A fresh planner replaces a live one
- **WHEN** the helper launches a new planner while another live labelled planner of the change exists
- **THEN** the packet names that previous planner for closing

### Requirement: A receiving session closes a handed-off source session
After its placement check passes, a receiving session SHALL run `close-source` once for each agent named in its packet's "Source session close" section. `close-source` SHALL refuse the caller, an unknown or archived agent, an agent not labelled as this change's executor or planner in this worktree, and an agent not idle within a bounded wait; otherwise it SHALL stop, archive and verify that agent. It SHALL never send, delete or persist state, and a refusal SHALL NOT stop the workflow.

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
The agent SHALL apply the `launch-approval` policy first and SHALL use a fresh session on entry into Change Initiate, Change Execute, and Change Complete, which the planner starts after Change Review only once the owner approves completion. Plan Review and Change Review from Change Execute SHALL go to the change's planner, returned or fresh, and the resumed Change Execute SHALL start fresh, both under the plan's confirmed execution authority without an offer. Plan Review after Change Initiate SHALL continue in the planning session; only an isolated Stage 1 SHALL leave it.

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
Before Change Execute hands an escalation or a completed delivery to the change's planner, the Execute session SHALL checkpoint its records durably. The planner, whether returned to or freshly launched, SHALL preside over the receiving Plan Review or Change Review, continue the automatic provenance, and SHALL NOT treat the handoff as human entry.

#### Scenario: Planner receives a completed delivery
- **WHEN** the change's planner receives a completed delivery for Change Review
- **THEN** it runs Change Review Preflight and Stage 2 itself, dispatches any isolated Stage 1 that Preflight selects, and does not reclassify the handoff as human entry

### Requirement: Change Update stays in the confirming session
Change Update SHALL run in the Plan Review session whose Stage 2 confirmed the correction. The helper SHALL refuse `osgk-change-update` as a launch entry except with `--fresh-planner effectively-new` for an owner-approved effectively new correction. Plan Review after Change Update SHALL continue in the session that ran it unless Plan Review Preflight selects isolated Stage 1, which SHALL use the isolated Stage 1 route.

#### Scenario: Change Review sends a correction to Change Update
- **WHEN** a bounded plan correction passed from Change Review is confirmed by Plan Review Stage 2 in the planner session
- **THEN** Change Update and the following Plan Review run in that planner session and no further fresh-session offer is made

#### Scenario: Change Update launch is requested
- **WHEN** the helper receives `osgk-change-update` as a lifecycle entry without `--fresh-planner effectively-new`
- **THEN** it refuses with the manual handoff and runs no Paseo command

### Requirement: Change Review runs in the change's planner
After its delivery checkpoint, Change Execute SHALL hand the result to the change's planner with entry `osgk-change-review` through the helper's return route, or a fresh planner when it falls back. The planner SHALL run Change Review Preflight and Stage 2. When Preflight selects isolated Stage 1, the planner SHALL dispatch it and receive its result in the same session for Stage 2. From Stage 2 the planner SHALL route a plan correction to Change Update, Plan Review and a new executor; an implementation correction to a new executor; and accepted work to the owner's completion approval. An executor SHALL NOT run Change Review.

#### Scenario: Delivery returns to the planner
- **WHEN** Change Execute checkpoints a completed delivery and the change's planner is available
- **THEN** the helper returns it to that planner with entry `osgk-change-review` and starts no session

#### Scenario: Isolated Stage 1 from the planner
- **WHEN** Preflight in the planner selects isolated Stage 1
- **THEN** the planner dispatches one contained or external reviewer and its result returns to the same planner for Stage 2

#### Scenario: Implementation correction
- **WHEN** Stage 2 in the planner finds a correction within protected meaning
- **THEN** the planner records it and starts a new executor, which returns the corrected delivery to the planner for Change Review

#### Scenario: Accepted delivery
- **WHEN** Stage 2 in the planner finds the delivery ready for acceptance
- **THEN** the planner asks the owner to approve completion, with Human Acceptance, and starts Change Complete in a fresh session only after yes

### Requirement: A launched handoff ends with a short launch report
After a successful launch or `returned` result the source session SHALL end with a short report (session, workspace, status) and SHALL NOT also return the copyable continuation, including Change Initiate's whole-response continuation, or restate the meaning. The copyable continuation SHALL be returned only when no session was launched or returned to.

#### Scenario: Initiate launch succeeds
- **WHEN** an approved Change Initiate launch reports `launched`
- **THEN** the source session ends with the launch report only

#### Scenario: Escalation returned to the planner
- **WHEN** the helper reports `returned`
- **THEN** the result carries no manual handoff and the source session ends with the short report

#### Scenario: No launch
- **WHEN** the launch is declined, unavailable or falls back without a launch
- **THEN** the complete copyable continuation is returned as before

### Requirement: A launch packet only routes the session
The helper SHALL compose every lifecycle launch or return packet from structured fields: the `Launch approval:` or `Return approval:` header, one line naming the skill and target, and, when applicable, the "Source session close" section listing each named agent with its role and one close-source command. The packet SHALL NOT restate scope, files, tasks, procedure or plan content. Free caller text SHALL be refused. The manual handoff SHALL carry the same packet.

#### Scenario: Caller supplies extra instructions
- **WHEN** a lifecycle launch request carries free packet text
- **THEN** the helper refuses before any Paseo command and launches nothing

#### Scenario: Source is this change's executor
- **WHEN** a lifecycle launch or return runs in this change's labelled executor
- **THEN** the packet adds the "Source session close" section, with that agent ID, its role and its close-source command, and restates no plan content

### Requirement: One harness-neutral session-handoff helper performs launches
Launches SHALL go through the single supported session-handoff helper named in `harness-workspaces.md`. It SHALL be harness-neutral, with the operations start (a new session in the resolved workspace, or the return route, then delivery of a packet), wait, collect, end, detach, close-source and mark-planner, plus the read-only `profile` operation. Its manual implementation SHALL be the copyable handoff.

#### Scenario: Manual implementation returns the handoff
- **WHEN** the helper runs with its manual implementation
- **THEN** it returns the complete copyable handoff and runs no Paseo command

#### Scenario: Manual implementation and role operations
- **WHEN** `mark-planner` or `close-source` runs with the manual implementation
- **THEN** it reports `manual-unsupported`, labels or closes nothing, and the workflow continues

### Requirement: A governed session transition is not a control return
Continuing an automatic handoff without stopping SHALL NOT require staying in the same session. Moving to a fresh session or returning to the change's planner through the session-handoff helper SHALL count as a governed transition, not a control return. When `launch-approval` requires a yes, the agent SHALL ask only for that launch or return and SHALL NOT treat the question as completion or a stop; a declined or unavailable handoff SHALL return the manual handoff.

#### Scenario: Launch yes is required at a transition
- **WHEN** an automatic handoff moves to a fresh session or returns to the planner under `always-ask`
- **THEN** the agent asks only for that yes, does not report the work as complete or stopped, and on no or silence returns the manual handoff
