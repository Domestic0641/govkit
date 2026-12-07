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
- A plan is reviewed one step above its planner, in a fresh session: the strong planner reviews the normal planner's plan, the normal architect the strong planner's, and the strong architect an architect's.
- The delivery is checked on the planner's profile; a fresh session that checks it is at least on the strong planner. Each task runs on the executor, on the cheap executor when the plan marks it as mechanical, and on the normal planner when the plan marks it as needing judgment; the plan may name another profile for a task, with its reason. A model you name yourself still wins over every pick.

## Why this is the least
Six profiles and one rule that picks among them is the least that lets cheap work run cheaply without an agent choosing its own model. Fewer profiles would put simple and open work on the same planner again; no rule would leave the choice to each session.

## You will see
- Asking which models a change uses names each role's profile, its model and what picked it.
- A session that is on a weaker profile than the ratings call for is told so and stops to ask you; one on a stronger profile is told that the work can go to a cheaper planner, goes on, and offers you the cheaper planner at its next ask.

## Not included
- Risk picking the planner: risk decides how the plan and the result are checked, not who writes the plan.
- A separate writer for what is wanted and for the plan.
- Profiles for work a person reads or uses, such as documentation and interfaces: stronger models, models that can see, and a person's review of mock-ups or drafts are kept as a follow-up.
- Any change to how you choose a model for a host, a project, a change or one hand-over.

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

##### Scenario: A session on a stronger profile
- WHEN the session at work is on a stronger profile than the ratings call for
- THEN the kit says which profile the work can go to, the work does not stop for it, and the next ask put to the owner also offers to change the session's model or to hand the work to a new session on that profile

##### Scenario: The plan's reviewer
- WHEN a plan is reviewed
- THEN the reviewer is a fresh session one profile above the planner's: the strong planner for a normal planner's plan, the normal architect for a strong planner's, and the strong architect for a plan written on either architect profile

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

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-07
- session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
- authority: approve. [to: the item and plan shown above, with the two changed scenarios, the strong planner at Opus medium, this repository's intake at Fable 5.2 low, and the Haiku against Sonnet comparison] (given at govkit open on 2026-12-07; the recorded yes was lost by a restart of planning, and the owner said to reuse these words: "yes to both. this is a series defect.")
- base: ee6aa10012293c6abafc803ee148b3d0e7437c3c
- summary: Each role runs on a profile picked by the work's ratings.
- status: wanted
- note:
