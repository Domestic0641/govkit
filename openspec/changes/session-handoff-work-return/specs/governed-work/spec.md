## RENAMED Requirements

- FROM: `### Requirement: The Paseo implementation exposes only start, close-source and mark-planner`
- TO: `### Requirement: The Paseo implementation exposes only its named operations`

## MODIFIED Requirements

### Requirement: The Paseo implementation exposes only its named operations
The helper's Paseo implementation SHALL expose only start, `close-source`, `mark-planner` and `return`, composing the other operations for the session that call started: a review start waits, collects and ends; a lifecycle start detaches. Separate Paseo wait, collect, end and detach calls SHALL be refused. The read-only `profile` operation, which reads only the provider inventory, SHALL be allowed.

#### Scenario: Separate Paseo operation is requested
- **WHEN** the helper receives a Paseo wait, collect, end or detach call
- **THEN** it refuses with the manual handoff and runs no Paseo command

#### Scenario: Close-source is requested
- **WHEN** the helper receives a Paseo `close-source` call for one named agent
- **THEN** it addresses only that agent, with inspect, a bounded wait, stop and archive, and never sends to or deletes it

#### Scenario: Return is requested without Paseo
- **WHEN** the helper receives `return` with the manual implementation
- **THEN** it reports `manual-unsupported` with the packet and runs no Paseo command

### Requirement: Helper launches label planners and executors
The helper SHALL label each lifecycle session it launches with `osgk-change=<change>` and a role: `osgk-role=planner` for Change Initiate, Plan Review and Change Update entries, and `osgk-role=executor` for Change Execute. Other lifecycle and review sessions, and work sessions without `--work-id`, SHALL get no role label. A `mark-planner` operation SHALL label only the calling agent, and only when it runs non-archived in this change's worktree.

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

### Requirement: Every session launches through the helper
An agent SHALL start every session through the helper and SHALL NOT run `paseo run` directly. When a launch hits a documented limit, the agent SHALL report the limit and return the manual packet. `paseo send` to an existing session SHALL remain prohibited except through the helper's return routes: to the change's planner, or `return` to a work identity's planner.

#### Scenario: Owner asks for a session in another workspace
- **WHEN** the owner asks for a session in an existing workspace that no lifecycle or non-change form covers
- **THEN** the agent runs `start --work --workspace <path>` and runs no direct `paseo run`

#### Scenario: Existing session
- **WHEN** work would require messaging an existing session other than through a helper return route
- **THEN** the agent does not use `paseo send`

### Requirement: Work launches take an owner-named pair or role
Governed workflow launches SHALL use the workflow's configured role without asking about the model. A work launch SHALL take either an owner-named model and reasoning level or a role name through `--role`, which resolves that role's default tier. Supplying both, neither, or an unknown role SHALL be refused as `model-choice-required` with both fixes, and `--role` SHALL be refused on lifecycle and review starts. When the owner's choice is missing or unclear, the agent SHALL ask once.

#### Scenario: Work launch from a named role
- **WHEN** the owner asks for a work session "as the worker"
- **THEN** the helper launches with the worker role's default-tier pair and no model question is asked

#### Scenario: Work launch with nothing named
- **WHEN** a work launch is prepared with neither a pair nor a role from the owner
- **THEN** the agent asks the owner once for a pair or a role

#### Scenario: Role on a lifecycle start
- **WHEN** a lifecycle or review start passes `--role`
- **THEN** the helper refuses before any Paseo command

#### Scenario: Unusable profile still needs a pair
- **WHEN** the merged profile is unusable or no role covers the workflow
- **THEN** the helper refuses with `model-choice-required` and the agent asks the owner for a pair

#### Scenario: Governed launch does not ask
- **WHEN** a lifecycle launch's workflow has a usable configured role
- **THEN** the agent launches with that role and asks no model question

#### Scenario: Project-defined roles
- **WHEN** the project overlay `.osgk/model-roles.yaml` defines `planner`, `reviewer` and `worker` with default tiers and `workflows: []`
- **THEN** `start --work --role reviewer` launches with the overlay's reviewer pair

## ADDED Requirements

### Requirement: Only close-source and return address sessions the helper did not start
Only `close-source` and `return` SHALL address a session the helper did not start: `close-source` the one executor named by a received packet, and `return` only the one planner labelled for the given work identity in the current worktree.

#### Scenario: Return addresses only the labelled planner
- **WHEN** `return --work-id <id>` runs
- **THEN** the only existing session it may send to is the one live agent labelled `osgk-work=<id>` and `osgk-role=planner` in the current worktree

### Requirement: Work identities label work sessions and their planner
A work session started with `--work-id <id>` SHALL carry `osgk-work=<id>` and `osgk-role=<role>` (`--role`, or `worker`) and never `osgk-change`. `mark-planner --work-id <id>` SHALL label only the calling agent, non-archived in the current worktree on any branch, as that identity's planner, and SHALL refuse an agent carrying a change role label. `--work-id` SHALL be refused on lifecycle, review and non-change starts, and an invalid id before any Paseo command.

#### Scenario: Labelled work session
- **WHEN** the helper launches `start --work --work-id job-1 --role reviewer`
- **THEN** the session carries `osgk-work=job-1` and `osgk-role=reviewer` and no `osgk-change` label

#### Scenario: Work planner marked off a change branch
- **WHEN** `mark-planner --work-id job-1` runs in a non-archived agent whose cwd is the current worktree, on any branch
- **THEN** it labels that agent `osgk-work=job-1` and `osgk-role=planner`

#### Scenario: Change session asked to become a work planner
- **WHEN** `mark-planner --work-id <id>` runs in this change's labelled executor or planner
- **THEN** it refuses with `mark-planner-role-conflict` and labels nothing

#### Scenario: Work id on a lifecycle start
- **WHEN** a lifecycle or review start passes `--work-id`
- **THEN** the helper refuses before any Paseo command

### Requirement: Work sessions return to their work identity's planner
The helper SHALL provide `return --work-id <id> --packet-file <f> [--approval "<owner words>"]`, which composes a work-return packet around the file text and delivers it to the planner labelled `osgk-work=<id>` and `osgk-role=planner` in the current worktree. It SHALL apply the change return route's planner checks, approval rules and single send through one shared function, and SHALL NOT wait, poll, retry or store session state.

#### Scenario: Planner is available
- **WHEN** exactly one live, idle `pi` agent labelled `osgk-work=<id>` and `osgk-role=planner` runs in the current worktree
- **THEN** the helper sends the packet to it once, starts no session, and reports `returned`

#### Scenario: Planner is gone and approval is given
- **WHEN** no live labelled planner for the identity exists and `--approval` is given
- **THEN** the helper starts one fresh work session labelled `osgk-work=<id>` and `osgk-role=planner` through `--role planner`, whose packet is the return packet with one line naming the fallback, and reports `plannerFallback: planner-not-found`

#### Scenario: Planner is gone without approval
- **WHEN** no live labelled planner exists and no `--approval` is given
- **THEN** the helper starts no session and returns `fallback`, `planner-not-found` and `manualHandoff`

#### Scenario: Planner exists but cannot take the packet
- **WHEN** the planner is ambiguous, busy, in another worktree or under another provider, or the lookup fails
- **THEN** the helper starts no session, even with `--approval`, and returns `fallback` with that reason and `manualHandoff`

#### Scenario: Launch-approval settings
- **WHEN** `launch-approval` is `always-external`, or `always-ask` without `--approval`
- **THEN** the helper sends nothing; under `always-external` it returns `fallback` with `manualHandoff`, and under `always-ask` it refuses with `launch-confirmation-required`

#### Scenario: Send fails
- **WHEN** the single send to the planner fails
- **THEN** the helper reports `ambiguous`, does not retry, and returns the manual packet

#### Scenario: Change route unchanged
- **WHEN** this change's labelled executor starts Plan Review or Change Review
- **THEN** the change return route behaves exactly as before, and work-labelled sessions are never considered
