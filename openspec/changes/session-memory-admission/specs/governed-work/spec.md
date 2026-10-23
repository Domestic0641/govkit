## ADDED Requirements

### Requirement: Kit launches pass host memory admission
Before starting any session, on both the lifecycle/work path and the isolated-review path, the helper's Paseo implementation SHALL refuse with `host-memory-insufficient` when available memory minus the expected cost of one session is below the reserve, when memory-pressure `some avg10` is above the limit, or when the open, non-archived Paseo agents on the host have reached the cap. A refusal SHALL start no session.

#### Scenario: Reserve would be breached
- **WHEN** available memory minus the session cost is below the reserve
- **THEN** the helper refuses with `host-memory-insufficient`, reports the measured values and thresholds with the manual handoff, and starts no session

#### Scenario: Session cap reached
- **WHEN** the number of open Paseo agents on the host, including long-lived planners, equals the cap
- **THEN** the helper refuses with `host-memory-insufficient` naming the cap trigger and starts no session

#### Scenario: Memory pressure high
- **WHEN** the memory-pressure `some avg10` value is above the limit
- **THEN** the helper refuses and starts no session

#### Scenario: Isolated review is gated too
- **WHEN** an isolated reviewer launch passes the review guard but memory is short
- **THEN** the helper refuses before starting the reviewer

### Requirement: Admission refusals are explained and not queued
An admission refusal SHALL report every failed trigger, the measured values and the thresholds, and SHALL return the manual handoff. An unreadable measurement SHALL be refused rather than assumed admissible. The helper SHALL add no queue, lock or retry.

#### Scenario: Agent list unreadable
- **WHEN** the open-agent count cannot be read
- **THEN** the helper refuses with `host-memory-insufficient`, reports the count as unreadable with the manual handoff, and starts no session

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

### Requirement: Lifecycle packets mark a source session that has finished
A lifecycle launch packet SHALL include a "Source session close" section naming the source Paseo agent when the source's work ended at that handoff and the agent is known. Work and review packets SHALL NOT include it, nor SHALL a launch whose source still owes work, such as a planner awaiting a return.

#### Scenario: Planner awaiting a return
- **WHEN** a launch packet has no "Source session close" section
- **THEN** the receiving session closes no session

### Requirement: A receiving session closes a handed-off source session
After its placement check passes, a receiving session whose packet has a "Source session close" section SHALL run the helper's `close-source` operation once for that agent. `close-source` SHALL refuse the calling agent, an unknown or archived agent, and an agent not idle within a bounded wait; otherwise it SHALL stop, archive and verify that one agent. It SHALL never send to or delete a session or persist state. A refusal SHALL NOT stop the receiving workflow.

#### Scenario: Source finished its work
- **WHEN** a receiving session's packet has a "Source session close" section and its placement check passes
- **THEN** it runs `close-source` once, the source agent is stopped and archived, and the result is reported

#### Scenario: Source still busy
- **WHEN** the named source does not become idle within the bounded wait
- **THEN** `close-source` refuses with `close-source-still-running`, the source stays open, and the receiving workflow continues

#### Scenario: Agent names itself
- **WHEN** `close-source` is asked to close the calling agent
- **THEN** it refuses with `close-source-self` and runs no stop or archive

## MODIFIED Requirements

### Requirement: The Paseo implementation exposes only start
The helper's Paseo implementation SHALL expose only start and `close-source`, composing the other operations for the session that call started: a review start waits, collects and ends; a lifecycle start detaches. Separate Paseo wait, collect, end and detach calls SHALL be refused, so the helper never addresses a session it did not start, except that `close-source` MAY stop and archive the one source agent named by a received launch packet's "Source session close" section. The read-only `profile` operation, which reads only the provider inventory, SHALL be allowed.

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

#### Scenario: Source agent is known
- **WHEN** a lifecycle launch runs in a source session whose Paseo agent ID is known
- **THEN** the packet adds only the "Source session close" section with that agent ID and the one close-source command
