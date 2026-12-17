# Pick the difficulty tier from the higher of openness and reach

## Why
Today, low openness with middle reach gets the low tier and middle openness with high reach gets the medium tier. Evidence from 62 rated plans shows both of those combinations carry much higher review and retry churn than their current tiers assume, so the higher of openness and reach should pick the tier directly.

## What changes
- A change gets the `low` difficulty tier only when both openness and reach are `low`.
- A change gets the `medium` difficulty tier when the higher of openness and reach is `middle` (low/middle, middle/low, or middle/middle).
- A change gets the `high` difficulty tier when either openness or reach is `high` (including middle/high, high/middle, low/high, high/low, and high/high).
- Unrated work still defaults to the `low` tier, risk still governs ceremony rather than model strength, and owner model overrides still take precedence.

## You will see
- Rating a change as `openness: low, reach: middle` picks the `medium` tier (`medium.planner` / `medium.reviewer`) instead of `low`.
- Rating a change as `openness: middle, reach: high` (or any combination with `high`) picks the `high` tier (`high.planner` / `high.reviewer`) instead of `medium`.
- Rating a change as `openness: low, reach: low` still picks the `low` tier.

## Not included
- Changing host or project model-role mappings (`model-roles.yaml` or `govkit.yaml`).
- Including `risk` in difficulty tier selection or changing how risk governs reviews and acceptance.
- Changing worker profile selection (`cheap-executor` / `executor`) or task `Profile:` overrides.

## Depends on
none

## Capability: model-selection

### Changed requirements

#### Requirement: The ratings pick each role's profile (R2)
Each role in a piece of work runs on the model and effort named for its difficulty tier or worker tier, picked from the work's ratings, and the owner sets the provider, model and effort each slot names.

##### Scenario: The tiers and worker profiles
- WHEN the kit is used in a project
- THEN it offers three difficulty tiers (`low`, `medium`, `high`), each naming a `planner` and a `reviewer`, and two worker profiles (`cheap-executor` and `executor`), each naming a provider (defaulting to `pi`), a model and an effort that the owner can set for the host or for the project

##### Scenario: Named profile sets
- WHEN the host or project settings define `profile_sets` and name an `active_set`
- THEN the active set's difficulty tiers and worker profiles apply at that level (with any top-level tier or worker entries at that level layered on top), `govkit models` names the active set, and an `active_set` that names no defined set is refused

##### Scenario: Switching the active profile set
- WHEN the owner runs `govkit models use <set>` (or `govkit models use default` to clear it)
- THEN the host's `model-roles.yaml` is updated to that `active_set` (or cleared on `default`) and the new active set is reported; an unknown set name is refused and the file is left unchanged

##### Scenario: Intake
- WHEN a session takes in a new request
- THEN it runs on whatever session the owner starts without requiring or comparing an `intake` profile setting, and it rates what is starting now at the end of Phase 1

##### Scenario: The planner
- WHEN the Phase 1 ratings are given for what is starting now
- THEN the higher of openness and reach picks the difficulty tier (`low` when both are low, `medium` when the higher is middle, `high` when either is high); the planner runs on that tier's `planner`, and unrated work defaults to the `low` tier; an executor profile never plans

##### Scenario: One planner
- WHEN a piece of work is planned
- THEN the session that took in the request writes what is wanted, and one planner, started on the tier's `planner` the ratings call for, writes the plan and owns the change from then on; the session that took in the request is not compared with the planner's slot; simple work small enough to do in place has no planner and is done by the session that took it in

##### Scenario: The planner at the item ask
- WHEN the owner is asked to approve what is wanted for work that will go to a planner, on a host that can start one
- THEN the ask names the difficulty tier and its `planner` slot, the provider, model and effort it names, and the ratings that picked it, beside the choice whether to begin planning

##### Scenario: A session on a weaker or different model
- WHEN the session at work does not match the tier's `planner` slot at that slot's effort or higher
- THEN the kit says so and the agent stops and asks the owner: change the session's model, hand the work to a new session on the slot called for, or carry on; the owner's choice is recorded
- THEN that choice holds for the slot the ratings called for when it was made; when a rating is raised and a higher tier is called for, the owner is asked again

##### Scenario: Where a session stands
- WHEN the kit compares the session at work with a called-for slot
- THEN it reads the session's provider, model and effort (from Paseo when running under Paseo, else from Pi's environment with provider `pi`); a session counts as matching when both its provider and its model match that slot's provider and model at that slot's effort, stronger when on the same provider and model at a strictly higher effort, and weaker otherwise; a session whose model cannot be read is told which slot is called for and is not stopped

##### Scenario: Changing the session's model
- WHEN the owner chooses to change the session's model
- THEN the agent changes it itself where the host lets it, the session carries on with what it has learned, and the kit says which slot the session matches afterwards

##### Scenario: A session on a stronger effort
- WHEN the session at work is on the same provider and model as the called-for slot at a strictly higher effort
- THEN the kit says which effort the work can go to, the work does not stop for it, and the next ask put to the owner also offers to change the session's model or to hand the work to a new session on that slot

##### Scenario: The plan's reviewer
- WHEN a plan is reviewed
- THEN the reviewer is a fresh session on the difficulty tier's `reviewer` (`low.reviewer` for low or unrated work, `medium.reviewer` for medium, and `high.reviewer` for high)

##### Scenario: The check of the delivery
- WHEN a delivery is checked
- THEN the check runs on the selected difficulty tier's `planner` (`low.planner` when unrated), whether in the planner's own context or in a fresh session; work done in place is checked by the session that did it, on the model it is on

##### Scenario: A task
- WHEN a task is handed to a worker
- THEN it runs on `executor` by default, on `cheap-executor` when the plan marks the task as mechanical with command-run proof, or on any worker profile or tier slot (`low.planner`, `low.reviewer`, `medium.planner`, `medium.reviewer`, `high.planner`, `high.reviewer`) named on the task with a line of reason

##### Scenario: The owner's own choice
- WHEN the owner has named a provider, model or effort for a role, for the change or for one hand-over
- THEN that choice is used, and no pick replaces it

##### Scenario: Which profile applies
- WHEN the owner asks which models a change uses
- THEN the kit names each role's tier or worker slot, the provider, model and effort it names, and the rating or choice that picked it

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-17
- session: d7bae854-651c-4591-92a5-45a8676af95e
- authority: Yes
- base: 3b583e9396617db6023d623d2d423708cdfafb6e
- summary: Pick the difficulty tier from the higher of openness and reach
- status: wanted
- note:
