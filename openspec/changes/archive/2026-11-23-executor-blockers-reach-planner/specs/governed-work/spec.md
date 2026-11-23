## MODIFIED Requirements

### Requirement: Work sessions return to their work identity's planner
The helper SHALL provide `return --work-id <id> --packet-file <f> [--approval "<owner words>"]`, which composes a work-return packet around the file text and delivers it to the identity's one registered planner in any worktree of the current Git repository. It SHALL otherwise apply the change return route's planner checks, approval rules, queued delivery and single send through one shared function. The sender SHALL NOT wait, poll or retry; only the one detached waiter of a queued return waits.

#### Scenario: Planner is available
- **WHEN** exactly one live, idle `pi` planner registered for the identity runs in a worktree of the current repository
- **THEN** the helper sends the packet to it once, starts no session, and reports `returned`

#### Scenario: Planner is busy
- **WHEN** exactly one live `pi` planner registered for the identity is not idle and is not the sender
- **THEN** the helper starts one detached waiter, starts no session, and reports `queued` with the result-file path and `manualHandoff`, and the sender includes that path in its final report

#### Scenario: Planner is the sender
- **WHEN** the only registered planner is the returning agent itself
- **THEN** the helper starts no session and no waiter, and returns `fallback`, `planner-is-sender` and `manualHandoff`

#### Scenario: Planner in a sibling worktree
- **WHEN** the planner runs in a different worktree of the same Git repository as the returning session
- **THEN** the helper delivers the packet as for the same worktree

#### Scenario: Planner in another repository
- **WHEN** the only registered planner's cwd is not in the current Git repository, or its repository cannot be read
- **THEN** that agent is not counted, and the helper proceeds as for a missing planner

#### Scenario: Planner is gone and approval is given
- **WHEN** no live registered planner for the identity exists and `--approval` is given, and the caller is not this change's labelled executor
- **THEN** the helper starts one fresh work session labelled `osgk-work=<id>` and `osgk-role=planner` through `--role planner`, whose packet is the return packet with one line naming the fallback, and reports `plannerFallback: planner-not-found`

#### Scenario: Planner is gone without approval
- **WHEN** no live registered planner exists and no `--approval` is given, and the caller is not this change's labelled executor
- **THEN** the helper starts no session and returns `fallback`, `planner-not-found` and `manualHandoff`

#### Scenario: Planner exists but cannot take the packet
- **WHEN** the planner is ambiguous or under another provider, the lookup fails, or it is busy and the waiter cannot start
- **THEN** the helper starts no session, even with `--approval`, and returns `fallback` with that reason and `manualHandoff`

#### Scenario: Launch-approval settings
- **WHEN** `launch-approval` is `always-external`, or `always-ask` without `--approval`
- **THEN** the helper sends nothing and starts no waiter; under `always-external` it returns `fallback` with `manualHandoff`, and under `always-ask` it refuses with `launch-confirmation-required`

#### Scenario: Send fails
- **WHEN** the single send to the planner fails
- **THEN** the helper reports `ambiguous`, does not retry, and returns the manual packet

#### Scenario: Change route unchanged
- **WHEN** this change's labelled executor starts Plan Review or Change Review
- **THEN** the change return route keeps its exact-worktree check and never considers work-labelled sessions; its queued delivery and failure launch follow its own requirement

#### Scenario: A change executor returns and no work planner exists
- **WHEN** the caller is this change's labelled executor, it runs `return --work-id`, and the planner lookup finds no live registered planner for the identity
- **THEN** the helper refuses with `return-from-change-executor`, with or without `--approval`; it starts no session, sends nothing and returns no manual packet, and its fix names `start --entry osgk-plan-review` for a blocker and `start --entry osgk-change-review` for a delivery; exits before the lookup (`always-external`, an unavailable launcher, invalid input) keep their own results

#### Scenario: A change executor returns to an existing work planner
- **WHEN** the caller is this change's labelled executor and exactly one live registered planner for the identity exists
- **THEN** the helper delivers the return as for any other caller
