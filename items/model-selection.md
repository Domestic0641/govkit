# The owner chooses each role's model for host, project or change

## Why
Every worker and reviewer runs on the model the kit's own file names, the same in every project; a project that edits that file is refused its next update. The owner cannot pick a model for one project or one change, or switch mid-change, without editing the kit.

## Contributes to
- model-selection: says which model each piece of work runs on in every phase, and lets the owner choose it.
- execution: its sentence on models moves to model-selection, so it is said once.
- Objective: Outcome and Cost: the owner puts the right model on each job for the project's risk and budget, without the agent guessing.

## What changes
- The owner can name a model and effort for any role (worker, plan reviewer, delivery reviewer, live check, planner) for every project on this host, for one project, or for one change.
- The narrower choice wins: one change over the project, the project over the host, the host over the kit's defaults.
- At any time the owner can say "use this model for this one" and that one hand-over runs on it, or "for the rest of this change", and every later hand-over of that role in the change does.
- A project's choice lives in its own settings, so updating the kit keeps it.
- The owner can ask which model each role will use and be told where each choice came from.

## You will see
- Asking which models apply lists each role with its model, effort and where it was set.
- After naming a different model for a review, the review's record shows that model.
- A project that sets its own worker model is updated to a later release without a refusal.

## Not included
- Choosing a model automatically by how hard or risky the work is.
- The model of the planning session itself: it is the owner's own session, which the kit does not start.
- What stays in the planning session's context and what goes to a fresh worker (kept as a follow-up).
- Carrying old-kit model files of hosted projects into govkit (the move from the old kit, as a follow-up).
- The old kit's three tiers per role (first-line, extraordinary): each role has one model and effort.

## Depends on
none

## Capability: model-selection
### Added requirements
#### Requirement: The owner chooses which model each role uses
Each role's model and effort are the owner's choice, made for the host, a project, one change or one hand-over, the narrowest choice winning over the kit's default.

##### Scenario: Nothing chosen
- WHEN no host, project or change choice names a role
- THEN its work runs on the kit's default model and effort for that role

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

## Capability: execution
### Changed requirements
#### Requirement: Tasks go to a fresh worker unless the work is small (R1)
A task goes to a fresh worker, unless it is a small, bounded, low-risk edit that is cheaper to do in the planning session; the test is what it costs in money and in the planning session's context.

##### Scenario: The tasks of a change
- WHEN a change has tasks to carry out
- THEN they are handed to a fresh worker, and each task's Where line says so

##### Scenario: One small piece of work
- WHEN a task is a small, bounded, low-risk edit, such as a single correction after a review, and starting a separate worker would cost more than the work
- THEN the planning session may do it in its own context, and its Where line says why it is small enough

## Follow-ups taken up
- a-project-cannot-choose-its-own-models-w-20261206
- model-selection-at-host-project-and-chan-20261206
- a-later-item-on-model-selection-and-cont-20261204 (only which model each role uses; what stays in the planning session's context stays open)

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-06
- session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
- authority: Approve
- base: d052768de7b424f787790726e6b1240ea0e23488
- summary: The owner chooses the model for each role on this host, in a project, for one change or for one hand-over.
- status: wanted
- note:
