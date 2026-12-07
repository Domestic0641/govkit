# Each role runs on a profile the ratings pick

## Why
Each role runs on one model whatever the work: an obvious fix and a rewrite of the rules get the same planner and the same reviewer. Most direct work was planned on the strongest model, though by its ratings only a quarter of it needed that.

## Contributes to
- model-selection: the model a role runs on follows the work's ratings, through profiles the owner sets.
- Objective: Cost: each piece of work is planned, reviewed and carried out on the cheapest profile that is safe for it. Outcome: the strongest profiles go to the work whose ratings call for them.

## What changes
- The kit names six profiles, weakest to strongest: cheap executor, executor, normal planner, strong planner, normal architect, strong architect. Each is a model and an effort that you set for the host or for a project; the kit ships defaults.
- Each project sets the profile that takes in new requests, by how complex the project is. This repository sets an architect; the kit's default is the strong planner.
- Intake gives the first-look ratings, and the work then goes to the planner they call for, picked from openness and reach: the normal planner for the simplest work, the strong architect when both are high, the strong planner in between. An executor never plans. One planner writes what is wanted and the plan; when the ratings call for the intake's own profile, the same session carries on.
- A plan is reviewed in a fresh session that is never at low effort by default: the strong planner reviews the normal planner's plan, and the strong architect reviews every other plan. The normal architect takes in and plans work; it reviews nothing.
- The delivery is checked on the planner's profile; a fresh session that checks it is at least on the strong planner. Each task runs on the executor, on the cheap executor when the plan marks it as mechanical, and on the normal planner when the plan marks it as needing judgment; the plan may name another profile for a task, with its reason. A model you name yourself still wins over every pick.
- The requirement that you choose each role's model now says what happens when you chose nothing: the role runs on the profile the ratings pick, and on the kit's default for the role only when the work has no ratings.
- The always-on rule that the session that starts planning owns the change to the end gets one exception: planning handed on with the kit's command, after which the new session owns the change.

## Why this is the least
Six profiles and one rule that picks among them is the least that lets cheap work run cheaply without an agent choosing its own model. Fewer profiles would put simple and open work on the same planner again; no rule would leave the choice to each session.

## You will see
- Asking which models a change uses names each role's profile, its model and what picked it.
- A session that is on a weaker profile than the ratings call for is told so and stops to ask you; one on a stronger profile is told that the work can go to a cheaper planner, goes on, and offers you the cheaper planner at its next ask. In both cases the first thing offered is to change the model of the session you are in, which the agent does itself where the host lets it, so nothing learned is lost.
- If a rating is raised after you answered, and the work then calls for a stronger profile than the one you answered for, you are asked again.

## Not included
- Risk picking the planner: risk decides how the plan and the result are checked, not who writes the plan.
- A separate writer for what is wanted and for the plan.
- Profiles for work a person reads or uses, such as documentation and interfaces: stronger models, models that can see, and a person's review of mock-ups or drafts are kept as a follow-up.
- Any change to how you choose a model for a host, a project, a change or one hand-over: only what happens when you chose nothing changes.

## Depends on
- `work-is-rated`: the profiles are picked from its ratings.

## Capability: model-selection
### Added requirements
#### Requirement: The ratings pick each role's profile
Each role in a piece of work runs on one of six named profiles, picked by the work's ratings, and the owner sets the model and effort each profile names.

##### Scenario: The profiles
- WHEN the kit is used in a project
- THEN it offers six profiles, from weakest to strongest: cheap executor, executor, normal planner, strong planner, normal architect and strong architect, each naming a model and an effort that the owner can set for the host or for the project

##### Scenario: Intake
- WHEN a session takes in a new request
- THEN the kit tells it which profile the project names for intake, the strong planner unless the project names another, and the session gives the first-look ratings

##### Scenario: The planner
- WHEN the first-look ratings are given
- THEN the planner is picked from the ratings for openness and reach: the normal planner when both are low or when one is middle and the other low, the strong architect when both are high, and the strong planner otherwise; an executor profile never plans

##### Scenario: One planner
- WHEN a piece of work is planned
- THEN one planner writes what is wanted and the plan; when the ratings call for the profile the intake session is on, that session carries on as the planner

##### Scenario: A session on a weaker profile
- WHEN the session at work is on a weaker profile than the ratings call for
- THEN the kit says so and the agent stops and asks the owner: change the session's model, hand the work to a new session on the profile called for, or carry on; the owner's choice is recorded
- THEN that choice holds for the profile the ratings called for when it was made; when a rating is raised and a stronger profile is called for, the owner is asked again

##### Scenario: Where a session stands
- WHEN the kit compares the session at work with a profile
- THEN a session on a profile's model at that profile's effort or a higher one counts as at least that profile; a session whose model no profile names counts as weaker; a session whose model cannot be read is told which profile is called for and is not stopped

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
- THEN the check runs on the planner's profile, whether in the planner's own context or in a fresh session; a fresh session for it is never on a weaker profile than the strong planner

##### Scenario: A task
- WHEN a task is handed to a worker
- THEN it runs on the executor, on the cheap executor when the plan marks the task as mechanical, and on the normal planner when the plan marks it as needing judgment; the plan may name any other profile for a task, with a line of reason

##### Scenario: The owner's own choice
- WHEN the owner has named a model for a role, for the change or for one hand-over
- THEN that choice is used, and no pick replaces it

##### Scenario: Which profile applies
- WHEN the owner asks which models a change uses
- THEN the kit names each role's profile, the model and effort it names, and the rating or the choice that picked it

### Changed requirements
#### Requirement: The owner chooses which model each role uses (R1)
Each role's model and effort are the owner's choice, made for the host, a project, one change or one hand-over, the narrowest choice winning over the profile the ratings pick.

##### Scenario: Nothing chosen
- WHEN no host, project or change choice names a role
- THEN its work runs on the profile the ratings pick for that role, and on the kit's default profile for that role when the work has no ratings

##### Scenario: Chosen for the host
- WHEN the host's settings name a model for a role
- THEN every project on that host uses it for that role, unless the project or the change names another

##### Scenario: Chosen for a project
- WHEN a project's settings name a model for a role
- THEN that project uses it for that role, unless the change names another
- THEN an update of the kit keeps that choice

##### Scenario: Chosen for one change
- WHEN the owner names a model for a role for one change
- THEN every later hand-over of that role in that change runs on it
- THEN the change's records keep the choice with the owner's words

##### Scenario: Chosen for one hand-over
- WHEN the owner names a model for a single hand-over
- THEN that hand-over runs on it, and no other choice changes

##### Scenario: Which model applies
- WHEN the owner asks which models a project or a change uses
- THEN the kit names each role's model and effort and where each was chosen

##### Scenario: A model the host does not offer
- WHEN the chosen model is not offered on the host
- THEN the hand-over is refused, naming the model and where it was chosen, and no other model is used in its place

##### Scenario: A choice that cannot be read
- WHEN a choice at any level is malformed or names a role the kit does not have
- THEN the hand-over is refused, naming the place and what is wrong

## Follow-ups taken up
- when-the-session-that-takes-in-a-request-20261207
- setting-a-model-for-one-task-takes-the-p-20261207

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-07
- session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
- authority: yes [to: approve the item and plan shown before, with the changes described: changing the session's model offered first, no plan review at low effort, the changed model-selection requirement, the exception to the ownership rule, where a session stands, the answer holding for the profile called for, and the planner's own fixes; a fresh review on Fable 5.2 medium follows]
- base: ee6aa10012293c6abafc803ee148b3d0e7437c3c
- summary: Each role runs on a profile picked by the work's ratings.
- status: wanted
- note:
