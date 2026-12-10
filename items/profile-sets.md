# Named profile sets and one-command switching

## Why
Today the host and project settings hold only one flat `profiles:` table, so switching between providers (for example from Anthropic/Pi to Antigravity when usage runs out, and back) requires overwriting or commenting out `~/.config/govkit/model-roles.yaml` by hand.

## Contributes to
- model-selection: Lets the owner keep named profile sets (such as `anthropic` and `antigravity`) side by side and switch the active set in one command without losing either configuration.
- Objective: Owner's time and Cost — makes switching providers when usage limits hit a one-command operation instead of manual YAML editing.

## What changes
- Host and project settings can define named profile sets (under `profile_sets:`), each mapping any of the six profiles to a provider, model and effort, plus an `active_set:` setting that chooses which set is active (leaving plain `profiles:` working unchanged when no active set is named, or letting `profiles:` layer on top).
- One command (`govkit models use <set>` or `govkit models use default` to clear the active set) updates `active_set` in the host's model-roles file and confirms the new active set, refusing an unknown set name.
- Listing models (`govkit models`) shows the active profile set when one is in use, and refuses a malformed `profile_sets` block or an `active_set` that names a set not defined at that level.

## Why this is the least
Named `profile_sets`, an `active_set` selector, and `govkit models use <set>` are the minimum needed to keep multiple provider tables side by side and flip between them in one command; omitting the switch command would still force hand-editing YAML.

## You will see
- Defining `profile_sets` (e.g. `antigravity` and `anthropic`) in `~/.config/govkit/model-roles.yaml` and running `govkit models use antigravity` switches every project on the host to that set, shown in `govkit models`.
- Running `govkit models use default` (or `govkit models use anthropic`) switches back immediately, and passing an unknown set name is refused without changing the file.

## Not included
- Automatic fallback when a provider hits a rate limit or quota error at runtime.
- Per-change `active_set` overrides on the records branch (`govkit models set` already covers per-change role overrides).

## Depends on
none

## Capability: model-selection

### Changed requirements

#### Requirement: The ratings pick each role's profile (R2)
Each role in a piece of work runs on one of six named profiles, picked by the work's ratings, and the owner sets the provider, model and effort each profile names.

##### Scenario: The profiles
- WHEN the kit is used in a project
- THEN it offers six profiles, from weakest to strongest: cheap executor, executor, normal planner, strong planner, normal architect and strong architect, each naming a provider (defaulting to `pi`), a model and an effort that the owner can set for the host or for the project

##### Scenario: Named profile sets
- WHEN the host or project settings define `profile_sets` and name an `active_set`
- THEN the active set's profiles apply at that level (with any top-level `profiles` entries at that level layered on top), `govkit models` names the active set, and an `active_set` that names no defined set is refused

##### Scenario: Switching the active profile set
- WHEN the owner runs `govkit models use <set>` (or `govkit models use default` to clear it)
- THEN the host's `model-roles.yaml` is updated to that `active_set` (or cleared on `default`) and the new active set is reported; an unknown set name is refused and the file is left unchanged

##### Scenario: Intake
- WHEN a session takes in a new request
- THEN the kit tells it which profile the project names for intake, the strong planner unless the project names another, and the session gives the first-look ratings

##### Scenario: The planner
- WHEN the first-look ratings are given
- THEN the planner is picked from the ratings for openness and reach: the normal planner when both are low or when one is middle and the other low, the strong architect when both are high, and the strong planner otherwise; an executor profile never plans

##### Scenario: One planner
- WHEN a piece of work is planned
- THEN the session that took in the request writes what is wanted, and one planner, started on the profile the ratings call for, writes the plan and owns the change from then on; the session that took in the request is not compared with the planner's profile; simple work small enough to do in place has no planner and is done by the session that took it in

##### Scenario: The planner at the item ask
- WHEN the owner is asked to approve what is wanted for work that will go to a planner, on a host that can start one
- THEN the ask names the profile the planner will be started on, the provider, model and effort it names, and the ratings that picked it, beside the choice whether to begin planning

##### Scenario: A session on a weaker profile
- WHEN the session at work is on a weaker profile than the ratings call for
- THEN the kit says so and the agent stops and asks the owner: change the session's model, hand the work to a new session on the profile called for, or carry on; the owner's choice is recorded
- THEN that choice holds for the profile the ratings called for when it was made; when a rating is raised and a stronger profile is called for, the owner is asked again

##### Scenario: Where a session stands
- WHEN the kit compares the session at work with a profile
- THEN it reads the session's provider, model and effort (from Paseo when running under Paseo, else from Pi's environment with provider `pi`); a session counts as at least a profile only when both its provider and its model match that profile's provider and model at that profile's effort or a higher one; a session whose provider and model no profile names counts as weaker; a session whose model cannot be read is told which profile is called for and is not stopped

##### Scenario: Changing the session's model
- WHEN the owner chooses to change the session's model
- THEN the agent changes it itself where the host lets it, the session carries on with what it has learned, and the kit says which profile the session is on afterwards

##### Scenario: A session on a stronger profile
- WHEN the session at work is on a stronger profile than the ratings call for
- THEN the kit says which profile the work can go to, the work does not stop for it, and the next ask put to the owner also offers to change the session's model or to hand the work to a new session on that profile

##### Scenario: The plan's reviewer
- WHEN a plan is reviewed
- THEN the reviewer is a fresh session on the strong planner for a plan the ratings give to the normal planner, and on the strong architect for every other plan

##### Scenario: The check of the delivery
- WHEN a delivery is checked
- THEN the check runs on the planner's profile, whether in the planner's own context or in a fresh session; a fresh session for it is never on a weaker profile than the strong planner; work done in place is checked by the session that did it, on the profile it is on

##### Scenario: A task
- WHEN a task is handed to a worker
- THEN it runs on the executor, on the cheap executor when the plan marks the task as mechanical, and on the normal planner when the plan marks it as needing judgment; the plan may name any other profile for a task, with a line of reason

##### Scenario: The owner's own choice
- WHEN the owner has named a provider, model or effort for a role, for the change or for one hand-over
- THEN that choice is used, and no pick replaces it

##### Scenario: Which profile applies
- WHEN the owner asks which models a change uses
- THEN the kit names each role's profile, the provider, model and effort it names, and the rating or the choice that picked it

## Follow-ups taken up
- support-per-provider-profile-sets-and-an-20261210

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-10
- session: d8259f38-e420-4b7f-9075-28332328839f
- authority: Yes
- base: 5bf23eda15b69b0ee45975dcfc6881f8b3c9caa8
- summary: Named profile sets (`profile_sets` and `active_set`) in host/project config and `govkit models use` for one-command switching.
- status: wanted
- note: none
