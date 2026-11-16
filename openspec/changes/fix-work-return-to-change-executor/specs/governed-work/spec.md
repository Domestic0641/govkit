## MODIFIED Requirements

### Requirement: Only close-source and return address sessions the helper did not start
Only `close-source` and `return` SHALL address a session the helper did not start: `close-source` the one executor named by a received packet, and `return` only the one planner registered for the given work identity in the current Git repository. Adding a planner label to the calling agent itself (`start --work --work-id`, `mark-planner`) is not addressing another session.

#### Scenario: Return addresses only the labelled planner
- **WHEN** `return --work-id <id>` runs
- **THEN** the only existing session it may send to is the one live agent labelled `osgk-work-planner-<id>=yes`, or `osgk-work=<id>` and `osgk-role=planner`, counting only agents whose cwd shares the current worktree's Git common directory and an agent with both labels once

### Requirement: Work identities label work sessions and their planner
A work session started with `--work-id <id>` SHALL carry `osgk-work=<id>` and `osgk-role=<role>` (`--role`, or `worker`), never `osgk-change`. Before launching one with a role other than `planner`, the helper SHALL ensure a registered planner, labelling the caller `osgk-work-planner-<id>=yes` if needed, or start nothing. `mark-planner --work-id <id>` SHALL add that label to the calling agent in the current worktree. It SHALL refuse `--work-id` on lifecycle, review and non-change starts.

#### Scenario: Labelled work session
- **WHEN** the helper launches `start --work --work-id job-1 --role reviewer`
- **THEN** the session carries `osgk-work=job-1` and `osgk-role=reviewer` and no `osgk-change` label

#### Scenario: Launcher becomes the planner
- **WHEN** a Paseo agent runs `start --work --work-id job-1`, no planner is registered for `job-1` in the target workspace's repository, and the caller runs in that repository
- **THEN** just before launching, the helper labels the calling agent `osgk-work-planner-job-1=yes`, confirms it, keeps the caller's other labels, including planner labels for other ids, and then launches the worker

#### Scenario: Existing planner is kept
- **WHEN** a planner is already registered for the identity in the target workspace's repository
- **THEN** the helper labels nothing more and launches the worker

#### Scenario: No planner can be registered
- **WHEN** no planner is registered and the caller has no Paseo agent identity or runs outside the target workspace's repository, the label cannot be confirmed, or the planner lookup fails
- **THEN** the helper starts no session and refuses with `work-planner-not-registered` and `manualHandoff`

#### Scenario: Starting a work planner
- **WHEN** the start uses `--role planner`
- **THEN** the helper does not label the caller and launches the planner session

#### Scenario: Work planner marked off a change branch
- **WHEN** `mark-planner --work-id job-1` runs in a non-archived agent whose cwd is the current worktree, on any branch
- **THEN** it adds `osgk-work-planner-job-1=yes` to that agent

#### Scenario: Change session asked to become a work planner
- **WHEN** `mark-planner --work-id <id>` runs in this change's labelled executor or planner
- **THEN** it adds `osgk-work-planner-<id>=yes` and the agent keeps its `osgk-change` and `osgk-role` labels

#### Scenario: Work id on a lifecycle start
- **WHEN** a lifecycle or review start passes `--work-id`, or any start passes an invalid id
- **THEN** the helper refuses before any Paseo command

### Requirement: Work sessions return to their work identity's planner
The helper SHALL provide `return --work-id <id> --packet-file <f> [--approval "<owner words>"]`, which composes a work-return packet around the file text and delivers it to the identity's one registered planner in any worktree of the current Git repository. It SHALL otherwise apply the change return route's planner checks, approval rules and single send through one shared function, and SHALL NOT wait, poll, retry or store session state.

#### Scenario: Planner is available
- **WHEN** exactly one live, idle `pi` planner registered for the identity runs in a worktree of the current repository
- **THEN** the helper sends the packet to it once, starts no session, and reports `returned`

#### Scenario: Planner in a sibling worktree
- **WHEN** the planner runs in a different worktree of the same Git repository as the returning session
- **THEN** the helper delivers the packet as for the same worktree

#### Scenario: Planner in another repository
- **WHEN** the only registered planner's cwd is not in the current Git repository, or its repository cannot be read
- **THEN** that agent is not counted, and the helper proceeds as for a missing planner

#### Scenario: Planner is gone and approval is given
- **WHEN** no live registered planner for the identity exists and `--approval` is given
- **THEN** the helper starts one fresh work session labelled `osgk-work=<id>` and `osgk-role=planner` through `--role planner`, whose packet is the return packet with one line naming the fallback, and reports `plannerFallback: planner-not-found`

#### Scenario: Planner is gone without approval
- **WHEN** no live registered planner exists and no `--approval` is given
- **THEN** the helper starts no session and returns `fallback`, `planner-not-found` and `manualHandoff`

#### Scenario: Planner exists but cannot take the packet
- **WHEN** the planner is ambiguous, busy or under another provider, or the lookup fails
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
