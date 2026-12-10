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
Each role in a piece of work runs on one of six named profiles, picked by the work's ratings, and the owner sets the provider, model and effort each profile names.

#### Scenario: The profiles
- WHEN the kit is used in a project
- THEN it offers six profiles, from weakest to strongest: cheap executor, executor, normal planner, strong planner, normal architect and strong architect, each naming a provider (defaulting to `pi`), a model and an effort that the owner can set for the host or for the project

#### Scenario: Named profile sets
- WHEN the host or project settings define `profile_sets` and name an `active_set`
- THEN the active set's profiles apply at that level (with any top-level `profiles` entries at that level layered on top), `govkit models` names the active set, and an `active_set` that names no defined set is refused

#### Scenario: Switching the active profile set
- WHEN the owner runs `govkit models use <set>` (or `govkit models use default` to clear it)
- THEN the host's `model-roles.yaml` is updated to that `active_set` (or cleared on `default`) and the new active set is reported; an unknown set name is refused and the file is left unchanged

#### Scenario: Intake
- WHEN a session takes in a new request
- THEN the kit tells it which profile the project names for intake, the strong planner unless the project names another, and the session rates what is starting now at the end of Phase 1

#### Scenario: The planner
- WHEN the Phase 1 ratings are given for what is starting now
- THEN the planner is picked from the ratings for openness and reach: the normal planner when both are low or when one is middle and the other low, the strong architect when both are high, and the strong planner otherwise; an executor profile never plans

#### Scenario: One planner
- WHEN a piece of work is planned
- THEN the session that took in the request writes what is wanted, and one planner, started on the profile the ratings call for, writes the plan and owns the change from then on; the session that took in the request is not compared with the planner's profile; simple work small enough to do in place has no planner and is done by the session that took it in

#### Scenario: The planner at the item ask
- WHEN the owner is asked to approve what is wanted for work that will go to a planner, on a host that can start one
- THEN the ask names the profile the planner will be started on, the provider, model and effort it names, and the ratings that picked it, beside the choice whether to begin planning

#### Scenario: A session on a weaker profile
- WHEN the session at work is on a weaker profile than the ratings call for
- THEN the kit says so and the agent stops and asks the owner: change the session's model, hand the work to a new session on the profile called for, or carry on; the owner's choice is recorded
- THEN that choice holds for the profile the ratings called for when it was made; when a rating is raised and a stronger profile is called for, the owner is asked again

#### Scenario: Where a session stands
- WHEN the kit compares the session at work with a profile
- THEN it reads the session's provider, model and effort (from Paseo when running under Paseo, else from Pi's environment with provider `pi`); a session counts as at least a profile only when both its provider and its model match that profile's provider and model at that profile's effort or a higher one; a session whose provider and model no profile names counts as weaker; a session whose model cannot be read is told which profile is called for and is not stopped

#### Scenario: Changing the session's model
- WHEN the owner chooses to change the session's model
- THEN the agent changes it itself where the host lets it, the session carries on with what it has learned, and the kit says which profile the session is on afterwards

#### Scenario: A session on a stronger profile
- WHEN the session at work is on a stronger profile than the ratings call for
- THEN the kit says which profile the work can go to, the work does not stop for it, and the next ask put to the owner also offers to change the session's model or to hand the work to a new session on that profile

#### Scenario: The plan's reviewer
- WHEN a plan is reviewed
- THEN the reviewer is a fresh session on the strong planner for a plan the ratings give to the normal planner, and on the strong architect for every other plan

#### Scenario: The check of the delivery
- WHEN a delivery is checked
- THEN the check runs on the planner's profile, whether in the planner's own context or in a fresh session; a fresh session for it is never on a weaker profile than the strong planner; work done in place is checked by the session that did it, on the profile it is on

#### Scenario: A task
- WHEN a task is handed to a worker
- THEN it runs on the executor, on the cheap executor when the plan marks the task as mechanical, and on the normal planner when the plan marks it as needing judgment; the plan may name any other profile for a task, with a line of reason

#### Scenario: The owner's own choice
- WHEN the owner has named a provider, model or effort for a role, for the change or for one hand-over
- THEN that choice is used, and no pick replaces it

#### Scenario: Which profile applies
- WHEN the owner asks which models a change uses
- THEN the kit names each role's profile, the provider, model and effort it names, and the rating or the choice that picked it

(plan `planning-redesign`)
