## MODIFIED Requirements

### Requirement: Escalations return to the change's planner
When this change's labelled executor starts Plan Review without `--fresh-planner`, and exactly one non-archived, labelled `pi` planner of this change runs in this worktree, the helper SHALL deliver the composed lifecycle packet to it and start no session: in one send when idle (`returned`), or through one detached waiter when busy (`queued`). Otherwise it SHALL launch a fresh labelled planner and report the fallback reason. A failed send SHALL NOT be retried.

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
- **WHEN** the one labelled planner is not idle
- **THEN** the helper starts a detached waiter, starts no session, and reports `queued` with the waiter's result-file path

#### Scenario: Waiter cannot start
- **WHEN** the planner is busy and the detached waiter cannot be started
- **THEN** the helper launches a fresh planner and reports `planner-busy`

#### Scenario: Queued delivery fails
- **WHEN** a queued change-route return's waiter finishes without delivering
- **THEN** the waiter reruns the original start once, which skips the return, launches a fresh labelled planner under every launch check, and reports the waiter's reason as `plannerFallback`

#### Scenario: Planner is the executor itself
- **WHEN** the only labelled planner of the change is the calling agent
- **THEN** the helper launches a fresh planner and reports `planner-is-sender`

#### Scenario: Owner asks for a fresh planner
- **WHEN** the start includes `--fresh-planner owner-request`
- **THEN** the helper launches a fresh planner and reports `fresh-planner-owner-request`

#### Scenario: Send fails
- **WHEN** the `paseo send` to the planner fails
- **THEN** the result is `ambiguous` with the manual packet and no second send or launch is attempted

### Requirement: Work identities label work sessions and their planner
A work session started with `--work-id <id>` SHALL carry `osgk-work=<id>` and `osgk-role=<role>` (`--role`, or `worker`), never `osgk-change`. Before launching one with a role other than `planner`, the helper SHALL ensure exactly one registered planner, labelling the caller when none is registered, or start nothing. `mark-planner --work-id <id>` SHALL label the caller only when no other live planner is registered, unless `--replace` is given. Other starts SHALL refuse `--work-id`.

#### Scenario: Labelled work session
- **WHEN** the helper launches `start --work --work-id job-1 --role reviewer`
- **THEN** the session carries `osgk-work=job-1` and `osgk-role=reviewer` and no `osgk-change` label

#### Scenario: Launcher becomes the planner
- **WHEN** a Paseo agent runs `start --work --work-id job-1`, no planner is registered for `job-1` in the target workspace's repository, and the caller runs in that repository
- **THEN** just before launching, the helper labels the calling agent `osgk-work-planner-job-1=yes`, confirms it, keeps the caller's other labels, including planner labels for other ids, and then launches the worker

#### Scenario: Existing planner is kept
- **WHEN** exactly one planner is already registered for the identity in the target workspace's repository
- **THEN** the helper labels nothing more and launches the worker

#### Scenario: Several planners are registered
- **WHEN** more than one live planner is registered for the identity in the target workspace's repository
- **THEN** the helper starts no session and refuses with `work-planner-ambiguous`, naming the planner ids

#### Scenario: No planner can be registered
- **WHEN** no planner is registered and the caller has no Paseo agent identity or runs outside the target workspace's repository, the label cannot be confirmed, or the planner lookup fails
- **THEN** the helper starts no session and refuses with `work-planner-not-registered` and `manualHandoff`

#### Scenario: Starting a work planner
- **WHEN** the start uses `--role planner`
- **THEN** the helper does not label the caller and launches the planner session

#### Scenario: Work planner marked off a change branch
- **WHEN** `mark-planner --work-id job-1` runs in a non-archived agent whose cwd is the current worktree, on any branch, and no other live planner is registered for `job-1` in the repository
- **THEN** it adds `osgk-work-planner-job-1=yes` to that agent

#### Scenario: Another planner is registered
- **WHEN** `mark-planner --work-id job-1` runs without `--replace` and another live planner is registered for `job-1` in the repository
- **THEN** it refuses with `mark-planner-other-planner`, naming the planner ids, and labels nothing

#### Scenario: Moving the planner role
- **WHEN** `mark-planner --work-id job-1 --replace` runs and other live planners are registered
- **THEN** it labels and confirms the caller first, then overwrites each other agent's registration so it no longer counts as a planner for `job-1`, and reports `marked` with the replaced ids, or `mark-planner-replace-incomplete` if any other is still registered

#### Scenario: Change session asked to become a work planner
- **WHEN** `mark-planner --work-id <id>` runs in this change's labelled executor or planner
- **THEN** it adds `osgk-work-planner-<id>=yes` and the agent keeps its `osgk-change` and `osgk-role` labels

#### Scenario: Work id on a lifecycle start
- **WHEN** a lifecycle or review start passes `--work-id`, or any start passes an invalid id
- **THEN** the helper refuses before any Paseo command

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
- **WHEN** no live registered planner for the identity exists and `--approval` is given
- **THEN** the helper starts one fresh work session labelled `osgk-work=<id>` and `osgk-role=planner` through `--role planner`, whose packet is the return packet with one line naming the fallback, and reports `plannerFallback: planner-not-found`

#### Scenario: Planner is gone without approval
- **WHEN** no live registered planner exists and no `--approval` is given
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

## ADDED Requirements

### Requirement: A queued return is delivered once by a detached waiter
For a queued return the helper SHALL start one detached process and return without waiting. The process SHALL wait for the planner to be idle, up to 24 hours by default, and SHALL send each packet at most once. Before sending, it SHALL hold the planner's delivery lock and check that exactly one planner is found, with the same id, provider `pi`, the change route's worktree and idle status. It SHALL write every outcome to the reported result file.

#### Scenario: Planner becomes idle
- **WHEN** the waited planner becomes idle and the recheck passes
- **THEN** the waiter sends the packet once and the result file records `returned`

#### Scenario: Several returns to one busy planner
- **WHEN** several queued returns wait on the same planner
- **THEN** only the waiter holding that planner's lock rechecks and sends; a waiter that finds the same planner busy again releases the lock and waits again until its deadline, and every packet is sent at most once

#### Scenario: Wait limit reached
- **WHEN** the planner is not idle before the deadline, or the wait fails
- **THEN** the waiter sends nothing and the result file records `planner-wait-timeout` or `planner-wait-failed` with the manual handoff

#### Scenario: Recheck fails
- **WHEN** after the wait the planner is gone or not the only planner, or its id, provider or worktree differs
- **THEN** the waiter sends nothing and the result file records `planner-recheck-failed` with the manual handoff

#### Scenario: Work route failure
- **WHEN** a work-route waiter finishes without delivering
- **THEN** it starts no session; the result file is the only record, and its path was already in the sender's report

#### Scenario: Result file while waiting
- **WHEN** the helper reports `queued`
- **THEN** the reported result file already exists in the per-user state directory, records `waiting`, and is readable only by the OS user running the helper
