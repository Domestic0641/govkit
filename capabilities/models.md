# models

## Requirements

### Requirement: Two files choose every role's model (R1)
Model resolution reads only the host's `~/.config/govkit/model-roles.yaml` and the project's `govkit.yaml`, with clear provider/model/effort matrices and no hidden defaults.

#### Scenario: Host and project overrides
- WHEN the kit resolves a role's model
- THEN it reads the project's `govkit.yaml` over the host's `~/.config/govkit/model-roles.yaml`, and refuses clearly if a required role is unset

#### Scenario: Inspecting active models
- WHEN the owner runs `govkit models`
- THEN it prints every role's provider, model, effort, and source file

(plan `phase-b-reset`)

### Requirement: Ratings pick tier slots, and slice kinds pick worker slots (R2)
The higher of openness and reach picks the difficulty tier (`low`, `medium`, `high`), assigning planners to `<tier>.planner` and both plan and delivery reviewers to `<tier>.reviewer` (ideally cross-provider for independent review); risk drives the review steps, never the model; delegated slices map deterministically by slice kind rather than free-form model picking.

#### Scenario: Tier mapping for planning and review
- WHEN the higher of a change's openness and reach is `low`, `middle`, or `high`
- THEN planning uses `<tier>.planner` and both plan review and delivery review use `<tier>.reviewer`, with the tier `low`, `medium` or `high` to match

#### Scenario: High risk alone does not raise the tier
- WHEN a change is rated high for risk and low for openness and reach
- THEN its planner and reviewers come from the `low` tier, and the reviews that high risk calls for are still due

#### Scenario: Slice kinds choose the worker slot
- WHEN slices are classified in `# Plan`
- THEN `mechanical` slices use `executor`, `standard` slices (the default for delegated work) use `strong-executor`, and `complex` slices run in-context with the planner (or planner tier with a one-line reason)

(plan `settle-suite-follow-ups`)

### Requirement: Worker ceiling with owner exceptions (R3)
Delegated workers default to `strong-executor`, and a failed task returns to the planner; assigning a delegated task above `strong-executor` up front uses a one-line reason visible in `# Plan` and an owner-approved exception where enforced, which survives minor task wording edits.

#### Scenario: Approved exception survives task wording tweaks
- WHEN the owner approves a task to run on a specific model above `strong-executor`
- THEN refining the task's instructions does not invalidate the exception as long as the task number and approved model match

#### Scenario: Agent instructions go to a planner-tier model
- WHEN a delegated task writes only agent-facing instructions
- THEN it runs on the change's planner tier by default with no `Profile:` line or separate exception needed, the Plan ask shows that default to the owner, and it never runs on the executor slots

(plan `smoother-records`)
