# model-selection

## Requirements

### Requirement: The owner chooses which model each role uses (R1)
Each role's provider, model and effort are the owner's choice, made for the host, a project, one change or one hand-over, the narrowest choice winning over the profile the ratings pick.

#### Scenario: Nothing chosen
- WHEN no host, project or change choice names a role
- THEN its work runs on the profile the ratings pick for that role, and on the kit's default profile for that role when the work has no ratings

#### Scenario: Provider chosen or defaulted
- WHEN a role or profile choice at any level names a provider
- THEN that provider is used for the role, the narrowest level winning independently of model and effort; when no level names a provider, `pi` is used so existing Pi settings keep working unchanged

#### Scenario: Chosen for the host
- WHEN the host's settings name a provider, model or effort for a role
- THEN every project on that host uses it for that role, unless the project or the change names another

#### Scenario: Chosen for a project
- WHEN a project's settings name a provider, model or effort for a role
- THEN that project uses it for that role, unless the change names another
- THEN an update of the kit keeps that choice

#### Scenario: Chosen for one change
- WHEN the owner names a provider, model or effort for a role for one change
- THEN every later hand-over of that role in that change runs on it
- THEN the change's records keep the choice with the owner's words

#### Scenario: Chosen for one hand-over
- WHEN the owner names a provider, model or effort for a single hand-over
- THEN that hand-over runs on it, and no other choice changes

#### Scenario: Which model applies
- WHEN the owner asks which models a project or a change uses
- THEN the kit names each role's provider, model and effort and where each was chosen

#### Scenario: A model the host does not offer
- WHEN the chosen model is not offered by the chosen provider on the host
- THEN the hand-over is refused, naming the provider, the model and where it was chosen, and no other model is used in its place

#### Scenario: A choice that cannot be read
- WHEN a choice at any level is malformed or names a role the kit does not have
- THEN the hand-over is refused, naming the place and what is wrong

(plan `antigravity-paseo-support`)

### Requirement: The ratings pick each role's profile (R2)
Each role in a piece of work runs on the model and effort named for its difficulty tier or worker tier, picked from the work's ratings, and the owner sets the provider, model and effort each slot names.

#### Scenario: The tiers and worker profiles
- WHEN the kit is used in a project
- THEN it offers three difficulty tiers (`low`, `medium`, `high`), each naming a `planner` and a `reviewer`, and three worker profiles (`executor`, `strong-executor`, and `researcher`), each naming a provider (defaulting to `pi`), a model and an effort that the owner can set for the host or for the project

#### Scenario: Named profile sets
- WHEN the host or project settings define `profile_sets` and name an `active_set`
- THEN the active set's difficulty tiers and worker profiles apply at that level (with any top-level tier or worker entries at that level layered on top), `govkit models` names the active set, and an `active_set` that names no defined set is refused

#### Scenario: Switching the active profile set
- WHEN the owner runs `govkit models use <set>` (or `govkit models use default` to clear it)
- THEN the host's `model-roles.yaml` is updated to that `active_set` (or cleared on `default`) and the new active set is reported; an unknown set name is refused and the file is left unchanged

#### Scenario: Intake
- WHEN a session takes in a new request
- THEN it runs on whatever session the owner starts without requiring or comparing an `intake` profile setting, and it rates what is starting now at the end of Phase 1

#### Scenario: The planner
- WHEN the Phase 1 ratings are given for what is starting now
- THEN the higher of openness and reach picks the difficulty tier (`low` when both are low, `medium` when the higher is middle, `high` when either is high); the planner runs on that tier's `planner`, and unrated work defaults to the `low` tier; an executor profile never plans

#### Scenario: One planner
- WHEN a piece of work is planned
- THEN the session that took in the request writes what is wanted, and one planner, started on the tier's `planner` the ratings call for, writes the plan and owns the change from then on; the session that took in the request is not compared with the planner's slot; simple work small enough to do in place has no planner and is done by the session that took it in

#### Scenario: The planner at the item ask
- WHEN the owner is asked to approve what is wanted for work that will go to a planner, on a host that can start one
- THEN the ask names the difficulty tier and its `planner` slot, the provider, model and effort it names, and the ratings that picked it, beside the choice whether to begin planning

#### Scenario: A session on a weaker or different model
- WHEN the session at work does not match the tier's `planner` slot at that slot's effort or higher
- THEN the kit says so and the agent stops and asks the owner: change the session's model, hand the work to a new session on the slot called for, or carry on; the owner's choice is recorded
- THEN that choice holds for the slot the ratings called for when it was made; when a rating is raised and a higher tier is called for, the owner is asked again

#### Scenario: Where a session stands
- WHEN the kit compares the session at work with a called-for slot
- THEN it reads the session's provider, model and effort (from Paseo when running under Paseo, else from Pi's environment with provider `pi`); a session counts as matching when both its provider and its model match that slot's provider and model at that slot's effort, stronger when on the same provider and model at a strictly higher effort, and weaker otherwise; a session whose model cannot be read is told which slot is called for and is not stopped

#### Scenario: Changing the session's model
- WHEN the owner chooses to change the session's model
- THEN the agent changes it itself where the host lets it, the session carries on with what it has learned, and the kit says which slot the session matches afterwards

#### Scenario: A session on a stronger effort
- WHEN the session at work is on the same provider and model as the called-for slot at a strictly higher effort
- THEN the kit says which effort the work can go to, the work does not stop for it, and the next ask put to the owner also offers to change the session's model or to hand the work to a new session on that slot

#### Scenario: The plan's reviewer
- WHEN a plan is reviewed
- THEN the reviewer is a fresh session on the difficulty tier's `reviewer` (`low.reviewer` for low or unrated work, `medium.reviewer` for medium, and `high.reviewer` for high)

#### Scenario: The check of the delivery
- WHEN a delivery is checked
- THEN the check runs on the selected difficulty tier's `planner` (`low.planner` when unrated), whether in the planner's own context or in a fresh session; work done in place is checked by the session that did it, on the model it is on

#### Scenario: A task
- WHEN a task is handed to a worker
- THEN it runs on `executor` by default, on `strong-executor` when named on the task with a line of reason, or on any tier slot (`low.planner`, `low.reviewer`, `medium.planner`, `medium.reviewer`, `high.planner`, `high.reviewer`) named on the task with a line of reason and an approved exception; tasks cannot select `researcher`

#### Scenario: A research hand-over
- WHEN a research question is handed to a worker with no override
- THEN it runs on `researcher` by default (never inheriting a stronger model or effort from the planner)

#### Scenario: The owner's own choice
- WHEN the owner has named a provider, model or effort for a role, for the change or for one hand-over
- THEN that choice is used, and no pick replaces it

#### Scenario: Which profile applies
- WHEN the owner asks which models a change uses
- THEN the kit names each role's tier or worker slot, the provider, model and effort it names, and the rating or choice that picked it

(plan `researcher-profile`)

### Requirement: Worker launches enforce the approved ceiling and scoped exceptions (R3)
Worker profiles are `executor` (task default), `strong-executor` (sparingly used on tasks with a stated reason), and `researcher` (research default); task launches stay at or below `strong-executor` and research launches stay at or below `researcher` unless the owner explicitly approves a scoped exception, and the loop stops rather than repeating an unchanged no-return assignment.

#### Scenario: Ordinary worker and research launches
- WHEN a task has no `Profile:` or resolves to `executor` (the default) or `strong-executor` (with a mechanically required stated reason why `executor` is not enough; legacy `cheap-executor` config entries map cleanly to `executor`), OR a research hand-over resolves to `researcher` (the default)
- THEN it launches without a separate exception, never inherits a stronger model or effort from the planner, and `Profile: strong-executor` without a reason or `Profile: researcher` on a task is refused at plan check

#### Scenario: Oversized task review trigger
- WHEN a plan has a task with more than 4 `Write:` files or more than 5 steps
- THEN plan checking emits a visible review-trigger warning (without a hard refusal) so planning and plan review verify bounded reads and total delivery cost

#### Scenario: Unapproved stronger worker or effort
- WHEN any task launch resolves outside `executor`/`strong-executor` (or at a strictly higher effort than the matching slot), or any research launch resolves outside `researcher` (or at a strictly higher effort than `researcher`) — via a plan profile, a `hand` override, a retry, or a fallback — without a scoped owner exception covering that task or hand-over
- THEN the launch is refused before starting a worker, naming the resolved model/effort and the missing approval, and no silent downgrade or alternate launch runs

#### Scenario: Worker mix and scoped exceptions shown
- WHEN a plan is put to the owner for approval
- THEN the plan ask summarizes the `executor` and `strong-executor` counts (showing why `strong-executor` is needed where used) and lists each proposed exception above `strong-executor` with its resolved model, effort, and reason, and the owner's approval of an exception covers only the named scope without transferring to other tasks or hand-overs

#### Scenario: Unchanged no-return assignment
- WHEN a loop worker ends without a usable result on an assignment (distinct from a transient launcher or provider error)
- THEN the loop stops and reports the assignment for re-slicing rather than retrying the same unchanged assignment

(plan `researcher-profile`)

### Requirement: Providers define a model matrix selectable by group or profile (R4)
The owner can define each provider's model and effort for the profiles and choose the active provider for all planners, all reviewers, all workers, or any individual profile.

#### Scenario: Resolving from a provider matrix
- WHEN host or project settings define named providers mapping profiles (`executor`, `strong-executor`, `low`/`medium`/`high` `planner`/`reviewer`, and optionally `researcher`) to a model and effort, and name an active provider selection by role group (planners, reviewers, workers) and/or individual profile
- THEN each selected slot resolves to that provider's model and effort for the slot (with `researcher` falling back to that provider's `executor` when `researcher` is omitted), individual profile selections override group selections, and direct top-level slot overrides at the same level win over the matrix

#### Scenario: Switching active providers from the CLI
- WHEN the owner runs the `govkit models` provider-switching command to set the active provider for all planners, all reviewers, all workers, or an individual profile (or to clear an active selection)
- THEN the host's `model-roles.yaml` is updated and the new active selection is reported; naming an unknown provider, an unknown group or profile, or a provider that has no entry for a targeted profile (other than `researcher` falling back to `executor`) is refused without changing the file

#### Scenario: Invalid or incomplete provider selection
- WHEN an active provider selection at host or project level names an undefined provider, an unknown group or profile, or a provider missing an entry for a targeted profile (other than `researcher` falling back to `executor`)
- THEN model resolution refuses, naming the file, the invalid selection, and what is missing, without silently substituting another provider or model

#### Scenario: Displaying the active matrix and keeping profile sets working
- WHEN the owner runs `govkit models`
- THEN the output names the active provider selections (group and per-profile) alongside each resolved slot's provider, model, and effort, and existing `profile_sets` and `active_set` configurations continue to work unchanged

(plan `provider-model-matrix`)
