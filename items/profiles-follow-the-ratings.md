# Each role runs on a profile the ratings pick

## Why
Each role runs on one model whatever the work: an obvious fix and a rewrite of the rules get the same planner and the same reviewer. Most direct work was planned on the strongest model, though by its ratings only a quarter of it needed that.

## Contributes to
- model-selection: the model a role runs on follows the work's ratings, through profiles the owner sets.
- Objective: Cost: each piece of work is planned, reviewed and carried out on the cheapest profile that is safe for it. Outcome: the strongest profiles go to the work whose ratings call for them.

## What changes
- The kit names six profiles, weakest to strongest: cheap executor, executor, normal planner, strong planner, normal architect, strong architect. Each is a model and an effort that you set for the host or for a project; the kit ships defaults.
- A project says which profile leads its work, that is, rates it and works out with you what is wanted. The kit's default is the strong planner, and no project may set an executor profile. This repository sets an architect.
- The planner of each piece of work is picked from its uncertainty and reach once what is wanted is settled: an executor when both are low, up to the strong architect when both are high or the work is wording that carries meaning.
- A plan is reviewed on the normal architect, or on the strong architect when any rating is high, and never on a weaker profile than its planner's. The delivery is checked on the planner's profile.
- Each task runs on the executor, on the cheap executor when the plan marks it as mechanical, and on the normal planner when the plan marks it as needing judgment. A model you name yourself still wins over every pick.

## You will see
- Asking which models a change uses names each role's profile, its model and the rating that picked it.
- Simple, low-reach work is planned and carried out by one executor session, and work on the rules is planned on the strong architect, without your saying so each time.

## Not included
- The kit starting the leading session itself: it stays the session you open, and the kit says which profile the project asks for it.
- Choosing a model by the kind of file a task writes.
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

##### Scenario: The lead
- WHEN a session rates work and works out with the owner what is wanted
- THEN the kit tells it which profile the project names for that, the strong planner unless the project names another

##### Scenario: A lead set too low
- WHEN a project names an executor profile for its lead
- THEN the setting is refused, naming it

##### Scenario: The planner
- WHEN what is wanted is settled and the plan is to be written
- THEN its planner is picked from the ratings for uncertainty and reach: the executor when both are low, the normal planner when one is middle and the other low, the strong architect when both are high, and the strong planner otherwise

##### Scenario: Wording that carries meaning
- WHEN the work is the wording of requirements, rules or strategy
- THEN it is planned on the strong architect

##### Scenario: The plan's reviewer
- WHEN a plan is reviewed
- THEN the reviewer runs on the normal architect, or on the strong architect when any rating is high, and never on a weaker profile than the planner's

##### Scenario: The check of the delivery
- WHEN a delivery is checked
- THEN the check runs on the planner's profile, whether in the planner's own context or in a fresh session

##### Scenario: A task
- WHEN a task is handed to a worker
- THEN it runs on the executor, on the cheap executor when the plan marks the task as mechanical, and on the normal planner when the plan marks it as needing judgment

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
- route: intent approved and planning
- date: 2026-12-07
- session: 01a242a3-a700-74e7-a63f-316b45176722
- authority: Ok yes
- base: fd81684ecb3fe39288426d5f51c4447bd0254594
- summary: Each role runs on a profile picked by the work's ratings.
- status: wanted
- note:
