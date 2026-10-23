## ADDED Requirements

### Requirement: Kit launches pass host memory admission
Before starting any session, on both the lifecycle/work path and the isolated-review path, the helper's Paseo implementation SHALL refuse with `host-memory-insufficient` when available memory minus the expected cost of one session is below the reserve, when or when memory-pressure `some avg10` is above the limit. Admission SHALL depend on memory capacity only; the helper SHALL NOT limit or count the number of sessions. A refusal SHALL start no session.

#### Scenario: Reserve would be breached
- **WHEN** available memory minus the session cost is below the reserve
- **THEN** the helper refuses with `host-memory-insufficient`, reports the measured values and thresholds with the manual handoff, and starts no session

#### Scenario: Many sessions open but memory sufficient
- **WHEN** many Paseo agents are open on the host but available memory minus the session cost is at or above the reserve and pressure is at or below the limit
- **THEN** the helper admits the launch without counting agents

#### Scenario: Memory pressure high
- **WHEN** the memory-pressure `some avg10` value is above the limit
- **THEN** the helper refuses and starts no session

#### Scenario: Isolated review is gated too
- **WHEN** an isolated reviewer launch passes the review guard but memory is short
- **THEN** the helper refuses before starting the reviewer

### Requirement: Admission refusals are explained and not queued
An admission refusal SHALL report every failed trigger, the measured values and the thresholds, and SHALL return the manual handoff. An unreadable measurement SHALL be refused rather than assumed admissible. The helper SHALL add no queue, lock or retry.

#### Scenario: Available memory unreadable
- **WHEN** `MemAvailable` cannot be read
- **THEN** the helper refuses with `host-memory-insufficient`, reports the value as unreadable with the manual handoff, and starts no session

### Requirement: Admission thresholds are configurable per host
The admission thresholds SHALL come from the Kit file `.openspec-kit/config/session-admission.yaml`, overridden per host by `OSGK_SESSION_*` environment variables. A malformed or missing value SHALL be refused, never ignored. On a platform other than Linux the check SHALL be skipped and the result SHALL say so.

#### Scenario: Host override
- **WHEN** `OSGK_SESSION_RESERVE_MIB` is set on the host
- **THEN** its value replaces the Kit default reserve for that launch

#### Scenario: Malformed override
- **WHEN** an `OSGK_SESSION_*` value is not a valid number
- **THEN** the helper refuses with `session-admission-config-invalid` and starts no session

#### Scenario: Non-Linux platform
- **WHEN** the helper runs on a platform other than Linux
- **THEN** the admission check is skipped and the result reports the skip

### Requirement: Lifecycle packets mark only a finished executor for closing
A lifecycle launch packet SHALL include a "Source session close" section only when the source agent is known, inspectable and non-archived, carries the helper's Change Execute title for this change, and runs in this change's worktree. The change's planner, Initiate sources, hand-started sessions, and work and review packets SHALL NOT get the section, so a planner stays open until the change completes.

#### Scenario: Executor hands off
- **WHEN** this change's helper-launched executor launches a fresh planner or Change Complete
- **THEN** the packet includes the "Source session close" section naming that executor

#### Scenario: Planner launches Execute
- **WHEN** the change's planner launches Change Execute
- **THEN** the packet has no "Source session close" section and the receiving session closes no session

### Requirement: A receiving session closes a handed-off source session
After its placement check passes, a receiving session whose packet has a "Source session close" section SHALL run the helper's `close-source` operation once for that agent. `close-source` SHALL itself refuse the calling agent, an unknown or archived agent, a non-executor of this change and worktree, and an agent not idle within a bounded wait; otherwise it SHALL stop, archive and verify that one agent. It SHALL never send, delete or persist state; a refusal SHALL NOT stop the workflow.

#### Scenario: Source finished its work
- **WHEN** a receiving session's packet has a "Source session close" section and its placement check passes
- **THEN** it runs `close-source` once, the source agent is stopped and archived, and the result is reported

#### Scenario: Source still busy
- **WHEN** the named source does not become idle within the bounded wait
- **THEN** `close-source` refuses with `close-source-still-running`, the source stays open, and the receiving workflow continues

#### Scenario: Target is not an executor
- **WHEN** `close-source` names a planner, an agent of another change, or an agent in another working directory
- **THEN** it refuses with `close-source-not-executor` and runs no stop or archive

#### Scenario: Agent names itself
- **WHEN** `close-source` is asked to close the calling agent
- **THEN** it refuses with `close-source-self` and runs no stop or archive

## RENAMED Requirements

- FROM: `### Requirement: The Paseo implementation exposes only start`
- TO: `### Requirement: The Paseo implementation exposes only start and close-source`

## MODIFIED Requirements

### Requirement: One harness-neutral session-handoff helper performs launches
Launches SHALL go through the single supported session-handoff helper named in `harness-workspaces.md`. It SHALL be harness-neutral, with the operations start (a new session in the resolved workspace, then delivery of a packet), wait, collect, end, detach and close-source, plus the read-only `profile` operation. Its manual implementation SHALL be the copyable handoff.

#### Scenario: Manual implementation returns the handoff
- **WHEN** the helper runs with its manual implementation
- **THEN** it returns the complete copyable handoff and runs no Paseo command

### Requirement: The Paseo implementation exposes only start and close-source
The helper's Paseo implementation SHALL expose only start and `close-source`, composing the other operations for the session that call started: a review start waits, collects and ends; a lifecycle start detaches. Separate Paseo wait, collect, end and detach calls SHALL be refused. Only `close-source` MAY address a session the helper did not start: the one executor named by a received packet. The read-only `profile` operation, which reads only the provider inventory, SHALL be allowed.

#### Scenario: Separate Paseo operation is requested
- **WHEN** the helper receives a Paseo wait, collect, end or detach call
- **THEN** it refuses with the manual handoff and runs no Paseo command

#### Scenario: Close-source is requested
- **WHEN** the helper receives a Paseo `close-source` call for one named agent
- **THEN** it addresses only that agent, with inspect, a bounded wait, stop and archive, and never sends to or deletes it

### Requirement: A launch packet only routes the session
The helper SHALL compose every lifecycle launch packet from structured fields: the approval header, then one line naming the skill to invoke and the target, and, when applicable, the "Source session close" section naming the source agent. The packet SHALL NOT restate scope, files, tasks, procedure or plan content, which the receiving Governance and skill take from the repository. Free caller text SHALL be refused. The manual handoff SHALL carry the same packet.

#### Scenario: Caller supplies extra instructions
- **WHEN** a lifecycle launch request carries free packet text
- **THEN** the helper refuses before any Paseo command and launches nothing

#### Scenario: Source is this change's executor
- **WHEN** a lifecycle launch runs in this change's helper-launched executor
- **THEN** the packet adds the "Source session close" section, with that agent ID and the one close-source command, to its other structured parts and restates no plan content
