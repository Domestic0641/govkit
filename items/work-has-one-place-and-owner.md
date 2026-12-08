# Every piece of work has one place and one owning session

## Why
Today a change's planner sits in the main workspace while its workers sit in the change's, and nothing says which session owns what. You have to look for where to go to steer a piece of work.

## Contributes to
- sessions: each piece of work has one place and one session that owns it, named so that you can find it.
- model-selection: the planner of a change is started on the profile its ratings call for, in place of a session being asked to switch.
- owner-approvals: your yes to what is wanted is also the moment the work moves to its planner.
- execution: a change has its own folder from the moment its planner starts.
- research: a session that plans has the repository read by a research worker, within a set limit on what it reads itself.
- Objective: Owner's time: you know where to go for each piece of work and do not have to watch sessions to keep them apart. Cost: the session you talk to stays small, and the plan is written on the cheapest profile that is safe for it.

## What changes
- A session in the project's main workspace is a main session, for any purpose. It is named `main`, then a keyword for its topic, which changes as the topic changes; while it scopes a change the kit sets the keyword to that change.
- A main session takes in a request, has a research worker gather the facts, and shows you the item: what is wanted. It does not write the plan.
- At your yes the work moves to one planner session, started by the kit in a workspace named for the change, on the profile the ratings call for. That planner owns the change to its end, you hear from it there, and the kit refuses the main session's writes for that change while the planner is there.
- The item ask says which model the planner will be started on and why, beside the choice whether to begin planning. The first look is part of working out the item and is never a stop of its own.
- Simple work, the smallest edits included, stays as today: the main session plans it, asks you once for the item and its plan together, and carries it to its end. Moving simple work to its own planner comes with `simple-work-approved-by-its-item`.
- Any session that plans reads only a small, set amount of the repository by itself (three files unless the project sets another number) and hands the rest to a research worker, unless the question needs judgment or is too small to be worth handing on. The first look is given without reading code.
- Every session of a change sits in that change's workspace, named by its role and then the change.
- When a change ends, its workers are closed and its folder removed, and an empty folder is put back in its place so that its planner can still answer you; the planner and its workspace stay for you to read, talk to and close, since closing the workspace would cut the planner off mid-reply.
- A host without workspaces or session names works as it does today.

## Why this is the least
One owner per change and one place per change is the least that tells you where to go. Leaving the planner in the main workspace, as today, keeps two places for one change; moving a running session is not something the host can do, so the planner has to be started where it belongs.

## You will see
- In Paseo: your main session in the main workspace, and for each change one workspace named for it that holds `planning · <change>` and its workers.
- After your yes to what is wanted, the main session says where the planner is and steps back.

## Not included
- Deciding what to work on and in which order (the strategy capability); a main session is only where requests come in.
- An inbox of what waits for you, and escalation from a planner to a main session: kept as the open follow-up, for the strategy work.
- A limit on how many main sessions are open; two on the same topic carry the same name.
- Moving a running session between workspaces.
- A notice to the main session when a change is merged; you hear from the planner in the change's workspace.
- Counting what a session read before it handed research on.

## Depends on
- `sessions-run-themselves`: a main session can only stay free for you while its worker runs once results come back by themselves.

## Capability: sessions
### Added requirements
#### Requirement: A session is named by its role and what it works on
Every session the kit starts or runs in carries a name that begins with its role and then says what it works on.

##### Scenario: A main session
- WHEN a session on the default branch, outside any change, first runs the kit
- THEN it is named `main`, then a keyword for its topic; while it scopes a change the kit sets the keyword to that change, and otherwise the agent sets it and updates it when the topic changes

##### Scenario: A session of a change
- WHEN the kit starts a session for a change
- THEN its name is its role (planning, research, plan review, execution, delivery review), then the change

##### Scenario: A finished change
- WHEN the owner has accepted a change
- THEN its planner session is named `done`, then the change

##### Scenario: A host without session names
- WHEN the host cannot name a session
- THEN nothing is named and the work goes on

#### Requirement: A change's sessions sit in the change's own workspace
The planner of a change and every worker of that change are started in one workspace named for the change.

##### Scenario: The planner of a change
- WHEN the kit starts a change's planner
- THEN the planner runs in a workspace named for the change, in the change's own folder

##### Scenario: A worker of a change
- WHEN work is handed to a worker for a change that has a workspace
- THEN the worker's session is started in that workspace

##### Scenario: Research before the change exists
- WHEN a main session hands research on a request before the owner has directed work on a change
- THEN the research worker's session sits beside the main session, and no workspace is made for it

##### Scenario: A host without workspaces
- WHEN the host has no workspaces
- THEN sessions are started as they are today, and the command says no workspace was made

#### Requirement: One session owns a piece of work at a time
The session that takes in a request owns it until the owner directs work on a change; from then on one session owns the change to its end.

##### Scenario: The owner approves what is wanted and says to plan now
- WHEN the owner approves what is wanted and says to go on
- THEN the kit starts the change's planner at that yes, the planner works from the approved records, and the main session says where the planner is and writes nothing more for that change

##### Scenario: The owner approves and stops
- WHEN the owner approves what is wanted and says to stop there
- THEN no planner is started and the items stay wanted

##### Scenario: An item that is already wanted
- WHEN the owner tells a main session to work on an item that is already wanted
- THEN the planner for it is started at once, as at a yes to what is wanted

##### Scenario: Simple work
- WHEN the ratings put the work on the simple path, the smallest edits included
- THEN no planner is started: the session that took in the request plans it, asks the owner once for the item and its plan together, and owns it to its end, as today

##### Scenario: The session that handed the change on
- WHEN the session that took in the request tries to write for a change whose planner it handed it to
- THEN the kit refuses it and names the planner, while the planner's session is there; once that session is closed, gone or never came up, the refusal lifts

##### Scenario: A host that cannot start a session
- WHEN the host cannot start a session
- THEN the session that took in the request carries on as the planner, as today

### Changed requirements
#### Requirement: A finished session is closed (R4)
The kit closes each session it started when that session's work is done.

##### Scenario: A result is filed
- WHEN a worker's result has been filed
- THEN the worker's session is closed, its log can still be read, and it can be brought back for a second review

##### Scenario: A failed worker
- WHEN a hand-over failed
- THEN the worker's session stays open until the work is handed again or the change ends

##### Scenario: A change ends
- WHEN the owner accepts a change or withdraws it
- THEN every worker session of the change is closed and the change's folder is removed, then made again empty so that the planner's session can still take a turn; the planner's session and the change's workspace are kept for the owner to read, talk to and close

## Capability: model-selection
### Changed requirements
#### Requirement: The ratings pick each role's profile (R2)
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
- THEN the session that took in the request writes what is wanted, and one planner, started on the profile the ratings call for, writes the plan and owns the change from then on; the session that took in the request is not compared with the planner's profile; simple work has no separate planner and is planned by the session that took it in

##### Scenario: The planner at the item ask
- WHEN the owner is asked to approve what is wanted for work beyond simple, on a host that can start a planner
- THEN the ask names the profile the planner will be started on, the model and effort it names, and the ratings that picked it, beside the choice whether to begin planning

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

## Capability: owner-approvals
### Changed requirements
#### Requirement: Planning stops only where a decision is needed (R4)
Planning stops for the owner only to settle something unclear or to approve, and proposes only the capabilities the request needs.

##### Scenario: A clear request
- WHEN the owner's request is clear
- THEN planning goes to its proposal with no stop to say the request back

##### Scenario: An unclear request
- WHEN the request is truly unclear
- THEN planning asks what is unclear, and nothing more, before it proposes

##### Scenario: Approve and plan now
- WHEN the owner chooses "approve and plan now"
- THEN the intent is recorded and the plan's meaning is worked out next with no second ask to begin: by the change's planner, which the kit starts at that yes, or in the same session where the host cannot start one

## Capability: execution
### Changed requirements
#### Requirement: A change's work is kept on its own branch (R5)
From the owner's approval of the plan until the owner accepts the change, its work is kept on a branch of its own.

##### Scenario: The owner approves the plan
- WHEN the owner approves a plan's meaning
- THEN the change gets its own branch, and its work, its plan and the plan's ledger are committed there

##### Scenario: A planner is started before the plan is approved
- WHEN a change's planner is started at the owner's yes to what is wanted
- THEN the change has its own branch and folder from that moment, nothing is committed there before the owner approves the plan, and a no removes them

## Capability: research
### Added requirements
#### Requirement: A session that plans reads little of the repository itself
A session that takes in a request or plans a change hands fact-finding to a research worker and works from the report, and reads by itself only a small, set amount.

##### Scenario: Facts are needed
- WHEN a session that plans needs facts from the repository beyond the limit
- THEN it hands the questions to a research worker and works from the report

##### Scenario: The limit
- WHEN a session that plans reads the repository itself before it hands research on
- THEN it reads only what the request and the records name, up to three files unless the project sets another number

##### Scenario: The first look
- WHEN a session gives the first-look ratings
- THEN it gives them from the request, the records and the follow-ups, without reading code

##### Scenario: Research that needs judgment
- WHEN a question can only be answered with the judgment of the session that plans
- THEN that session answers it itself and says why in its note

##### Scenario: Too small to hand on
- WHEN the reading is within the limit and a hand-over would cost more than the reading
- THEN the session reads it itself and no worker is started

## Follow-ups taken up
- session-orchestration-one-strategy-sessi-20261207
- when-the-session-that-takes-in-a-request-20261207
- a-planner-reads-only-a-very-small-amount-20261208

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-08
- session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
- authority: i think first look is just the asessement at the item stage. its not different. approve and begin
- base: b96a74c88c6a576a7915d02f957fb828cf19baa8
- summary: Every piece of work has one place and one owning session
- status: wanted
- note:
