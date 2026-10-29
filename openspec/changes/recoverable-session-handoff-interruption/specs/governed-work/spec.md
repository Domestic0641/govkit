## MODIFIED Requirements

### Requirement: The Paseo implementation exposes only start, close-source and mark-planner
The helper's Paseo implementation SHALL expose only start, `close-source`, `mark-planner` and review-only `reconcile`, composing the other operations for the session that call started: a review start waits, collects and ends; a lifecycle start detaches. Separate Paseo wait, collect, end and detach calls SHALL be refused. Only `close-source` MAY address a session the helper did not start: the one executor named by a received packet. The read-only `profile` operation SHALL be allowed.

#### Scenario: Separate Paseo operation is requested
- **WHEN** the helper receives a Paseo wait, collect, end or detach call
- **THEN** it refuses with the manual handoff and runs no Paseo command

#### Scenario: Close-source is requested
- **WHEN** the helper receives a Paseo `close-source` call for one named agent
- **THEN** it addresses only that agent, with inspect, a bounded wait, stop and archive, and never sends to or deletes it

#### Scenario: Reconcile is requested without a review kind
- **WHEN** the helper receives `reconcile` without `--kind plan|change`
- **THEN** it refuses with `reconcile-review-only` and runs no Paseo command

## ADDED Requirements

### Requirement: Review starts use a marker a later process can rebuild
For an isolated review start, the helper SHALL derive the title's launch marker deterministically from the review kind, change, round, the checkpoint derived from the worktree, coverage, owner decision and owner request, as the first 8 hex digits of a sha256 digest. Lifecycle and `--work` starts SHALL keep a random marker. The helper SHALL NOT persist markers.

#### Scenario: Same review identity yields the same marker
- **WHEN** a review start and a later process use the same review options and worktree checkpoint
- **THEN** both compute the same 8-hex marker, and the started session's title contains it

#### Scenario: Any identity field differs
- **WHEN** any of those inputs differs, including an owner-approved repeat dispatch with a different owner decision
- **THEN** the marker differs

### Requirement: Reconcile makes only read-only Paseo calls
`session-handoff.mjs reconcile` SHALL accept the same review identity options as a review start, rebuild its marker and resolve its reviewer pair the same way. Its only Paseo calls SHALL be project and workspace inventory, session listing including archived sessions, inspection and the provider inventory. It SHALL never run, send to, wait on, collect from, stop, archive, detach, label or delete a session.

#### Scenario: Reconcile makes no state-changing call
- **WHEN** reconcile runs to any result
- **THEN** every Paseo call it made is one of the allowed read-only calls

### Requirement: Reconcile reports one launch result with recovery
Reconcile SHALL match sessions by the marker and the resolved workspace cwd, inspect a unique candidate, and report exactly one of `launched` (with session ID and state `running`, `idle` or `archived`, after verifying provider `pi-reviewer`, model, thinking and cwd), `not-launched`, `duplicate` or `ambiguous`. Each result SHALL carry recovery text that never allows restarting a round that was launched.

#### Scenario: Reviewer was started before the kill
- **WHEN** one session with the marker exists in the workspace and inspection verifies its identity
- **THEN** reconcile reports `launched` with its ID and state, and its recovery says not to restart the round and to tell the owner that the result and post-check were lost

#### Scenario: Reviewer was never started
- **WHEN** no session with the marker and no other non-archived `pi-reviewer` session exists in the workspace
- **THEN** reconcile reports `not-launched`, and its recovery allows one rerun of the same start

#### Scenario: Unmatched reviewer is present
- **WHEN** no session has the marker but a non-archived `pi-reviewer` session exists in the workspace
- **THEN** reconcile reports `ambiguous` with those sessions and does not allow a rerun

#### Scenario: Several or unverifiable candidates
- **WHEN** more than one candidate exists, or the single candidate cannot be inspected or does not match
- **THEN** reconcile reports `duplicate` or `ambiguous`, starts nothing, and its recovery says to stop and tell the owner
