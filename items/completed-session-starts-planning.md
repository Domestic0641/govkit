# A completed change session can plan the next item

## Why
After a change finishes, its session is stranded in an emptied folder and cannot rename itself or hand off research cleanly, forcing the owner to switch back to a main workspace session to plan the next item.

## Contributes to
- sessions: lets a finished change's session run Phase 1 planning and hand off the chosen item to a new planning workspace.
- Objective: Owner's time: the owner can roll straight from completing one item into planning the next in the same conversation.

## What changes
- A session that just completed a change can run Phase 1 planning (taking in a new request, researching, and getting item and sequence approval) without switching back to a main workspace session.
- Research workers started during Phase 1 from a completed change's session run in the project's primary checkout rather than the emptied folder of the finished change.
- Once the owner approves an item and chooses to work on it now, the kit hands Phase 2 off to a fresh planner in the new change's own workspace (or runs in-place from the primary checkout when rated in-place).
- The leftover session's name updates cleanly to reflect the new Phase 1 planning topic.

## Why this is the least
Fixing only the session rename or only the research worker's folder would still break the end-to-end flow of starting Phase 1 from a finished change session and handing off to the new change's workspace.

## You will see
- In a session whose change was just accepted, starting planning for a new request or the next wanted item works directly without asking you to switch to the main workspace.
- Any Phase 1 research worker starts cleanly against the repository, and approving an item to build opens a new planning workspace for that change.

## Not included
- Allowing an active, unfinished change's session to take in unrelated requests while its own change is still in progress.
- Automatic closing of idle finished workspaces (`a-later-kit-command-closes-the-workspace-20261208`).

## Depends on
none

## Capability: sessions

### Changed requirements

#### Requirement: A session is named by its role and what it works on (R7)
Every session the kit starts or runs in carries a name that begins with its role and then says what it works on.

##### Scenario: A main session
- WHEN a session outside any active change (on the default branch or after its change has ended) first runs the kit or starts Phase 1 planning
- THEN it is named `main`, then a keyword for its topic; while it scopes a change the kit sets the keyword to that change, and otherwise the agent sets it and updates it when the topic changes

##### Scenario: A session of a change
- WHEN the kit starts a session for a change
- THEN its name is its role (planning, research, plan review, execution, delivery review), then the change

##### Scenario: A finished change
- WHEN the owner has accepted a change
- THEN its planner session is named `done`, then the change, until it takes up a new topic or starts Phase 1 planning for another change

##### Scenario: A host without session names
- WHEN the host cannot name a session
- THEN nothing is named and the work goes on

#### Requirement: A change's sessions sit in the change's own workspace (R8)
The planner of a change and every worker of that change are started in one workspace named for the change.

##### Scenario: The planner of a change
- WHEN the kit starts a change's planner
- THEN the planner runs in a workspace named for the change, in the change's own folder

##### Scenario: A worker of a change
- WHEN work is handed to a worker for a change that has a workspace
- THEN the worker's session is started in that workspace

##### Scenario: Research before the change exists
- WHEN a session running Phase 1 (a main session or a finished change's session) hands research on a request before the owner has directed work on a change
- THEN the research worker's session runs in the project's primary checkout, and no workspace is made for the change yet

##### Scenario: A host without workspaces
- WHEN the host has no workspaces
- THEN sessions are started as they are today, and the command says no workspace was made

#### Requirement: One session owns a piece of work at a time (R9)
The session that takes in a request owns Phase 1 until the owner directs work on a change; from then on one session owns the change to its end.

##### Scenario: The owner approves what is wanted and says to plan now
- WHEN the owner approves what is wanted and says to go on, from a main session or from a finished change's session
- THEN the kit starts the change's planner in the new change's own workspace at that yes, the planner works from the approved records, and the Phase 1 session says where the planner is and writes nothing more for that change

##### Scenario: The owner approves and stops
- WHEN the owner approves what is wanted and says to stop there
- THEN no planner is started and the items stay wanted

##### Scenario: An item that is already wanted
- WHEN the owner tells a main session or a finished change's session to work on an item that is already wanted
- THEN the planner for it is started at once in its own workspace, as at a yes to what is wanted

##### Scenario: Simple work
- WHEN the ratings put the work on the simple path
- THEN its planner is started at the owner's yes to what is wanted, as for other work, and owns it to its end

##### Scenario: Work done in place
- WHEN simple work is small enough to do in place
- THEN no planner is started: the session that took in the request does it and owns it to its end

##### Scenario: The session that handed the change on
- WHEN the session that took in the request tries to write for a change whose planner it handed it to
- THEN the kit refuses it and names the planner, while the planner's session is there; once that session is closed, gone or never came up, the refusal lifts

##### Scenario: A host that cannot start a session
- WHEN the host cannot start a session
- THEN the session that took in the request carries on as the planner, as today

## Follow-ups taken up
- any-session-can-start-the-planning-of-th-20261209
- after-completion-the-done-planner-cannot-20261209
- when-a-hand-run-paseo-run-is-made-from-i-20261209

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-10
- session: 7c7d76a9-2881-4e5f-b00d-41a038202192
- authority: i approve this. use deepseek provider but sounds good.
- base: 781201562f13a05d3c34860db3270472ef81db2b
- summary: A completed change session can plan the next item
- status: wanted
- note:
