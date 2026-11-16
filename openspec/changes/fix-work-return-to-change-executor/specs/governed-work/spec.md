## MODIFIED Requirements

### Requirement: Only close-source and return address sessions the helper did not start
Only `close-source` and `return` SHALL address a session the helper did not start: `close-source` the one executor named by a received packet, and `return` only the one planner registered for the given work identity in the current Git repository.

#### Scenario: Return addresses only the labelled planner
- **WHEN** `return --work-id <id>` runs
- **THEN** the only existing session it may send to is the one live agent labelled `osgk-work-planner=<id>`, or `osgk-work=<id>` and `osgk-role=planner`, whose cwd is in the same Git repository as the current worktree

### Requirement: Work identities label work sessions and their planner
A work session started with `--work-id <id>` SHALL carry `osgk-work=<id>` and `osgk-role=<role>` (`--role`, or `worker`) and never `osgk-change`. Before launching a work session with `--work-id <id>` and any role other than `planner`, the helper SHALL ensure a planner is registered for the identity: when no live agent carries `osgk-work-planner=<id>`, or `osgk-work=<id>` and `osgk-role=planner`, it SHALL label the calling agent `osgk-work-planner=<id>` and confirm the label; when the calling agent cannot be identified, labelled or confirmed, or the lookup fails, it SHALL start nothing and refuse with `work-planner-not-registered` and `manualHandoff`. `mark-planner --work-id <id>` SHALL label only the calling agent, non-archived in the current worktree on any branch, `osgk-work-planner=<id>`, leaving its other labels unchanged, including a change role label. `--work-id` SHALL be refused on lifecycle, review and non-change starts, and an invalid id before any Paseo command.

#### Scenario: Labelled work session
- **WHEN** the helper launches `start --work --work-id job-1 --role reviewer`
- **THEN** the session carries `osgk-work=job-1` and `osgk-role=reviewer` and no `osgk-change` label

#### Scenario: Launcher becomes the planner
- **WHEN** a Paseo agent runs `start --work --work-id job-1` and no planner is registered for `job-1`
- **THEN** the helper labels the calling agent `osgk-work-planner=job-1`, confirms it, keeps the caller's other labels, and then launches the worker

#### Scenario: Existing planner is kept
- **WHEN** a planner is already registered for the identity
- **THEN** the helper labels nothing more and launches the worker

#### Scenario: No planner can be registered
- **WHEN** no planner is registered and the caller has no Paseo agent identity, the label cannot be confirmed, or the planner lookup fails
- **THEN** the helper starts no session and refuses with `work-planner-not-registered` and `manualHandoff`

#### Scenario: Starting a work planner
- **WHEN** the start uses `--role planner`
- **THEN** the helper does not label the caller and launches the planner session

#### Scenario: Work planner marked off a change branch
- **WHEN** `mark-planner --work-id job-1` runs in a non-archived agent whose cwd is the current worktree, on any branch
- **THEN** it labels that agent `osgk-work-planner=job-1`

#### Scenario: Change session asked to become a work planner
- **WHEN** `mark-planner --work-id <id>` runs in this change's labelled executor or planner
- **THEN** it adds `osgk-work-planner=<id>` and the agent keeps its `osgk-change` and `osgk-role` labels

#### Scenario: Work id on a lifecycle start
- **WHEN** a lifecycle or review start passes `--work-id`
- **THEN** the helper refuses before any Paseo command

### Requirement: Work sessions return to their work identity's planner
The helper SHALL provide `return --work-id <id> --packet-file <f> [--approval "<owner words>"]`, which composes a work-return packet around the file text and delivers it to the one live agent labelled `osgk-work-planner=<id>`, or `osgk-work=<id>` and `osgk-role=planner`, counting an agent with both labels once. The planner's cwd SHALL be in the same Git repository as the current worktree (the same Git common directory); any worktree of that repository qualifies. It SHALL otherwise apply the change return route's planner checks, approval rules and single send through one shared function, and SHALL NOT wait, poll, retry or store session state.

#### Scenario: Planner is available
- **WHEN** exactly one live, idle `pi` planner registered for the identity runs in a worktree of the current repository
- **THEN** the helper sends the packet to it once, starts no session, and reports `returned`

#### Scenario: Planner in a sibling worktree
- **WHEN** the planner runs in a different worktree of the same Git repository as the returning session
- **THEN** the helper delivers the packet as for the same worktree

#### Scenario: Planner in another repository
- **WHEN** the planner's cwd is not in the current Git repository, or its repository cannot be read
- **THEN** the helper starts no session and returns `fallback`, `planner-wrong-worktree` and `manualHandoff`

#### Scenario: Planner is gone and approval is given
- **WHEN** no live registered planner for the identity exists and `--approval` is given
- **THEN** the helper starts one fresh work session labelled `osgk-work=<id>` and `osgk-role=planner` through `--role planner`, whose packet is the return packet with one line naming the fallback, and reports `plannerFallback: planner-not-found`

#### Scenario: Planner is gone without approval
- **WHEN** no live registered planner exists and no `--approval` is given
- **THEN** the helper starts no session and returns `fallback`, `planner-not-found` and `manualHandoff`

#### Scenario: Planner exists but cannot take the packet
- **WHEN** the planner is ambiguous, busy, in another repository or under another provider, or the lookup fails
- **THEN** the helper starts no session, even with `--approval`, and returns `fallback` with that reason and `manualHandoff`

#### Scenario: Launch-approval settings
- **WHEN** `launch-approval` is `always-external`, or `always-ask` without `--approval`
- **THEN** the helper sends nothing; under `always-external` it returns `fallback` with `manualHandoff`, and under `always-ask` it refuses with `launch-confirmation-required`

#### Scenario: Send fails
- **WHEN** the single send to the planner fails
- **THEN** the helper reports `ambiguous`, does not retry, and returns the manual packet

#### Scenario: Change route unchanged
- **WHEN** this change's labelled executor starts Plan Review or Change Review
- **THEN** the change return route behaves exactly as before, including its exact-worktree check, and work-labelled sessions are never considered
