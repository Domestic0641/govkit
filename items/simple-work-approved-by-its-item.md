# The ratings decide where you are asked and who plans the work

## Why
Today simple work is put to you with a task list you do not need, and larger work with a plan no reviewer has read, which the review then often changes. The session you talk to, the costliest one, plans all simple work, and even a two-line edit goes through a plan, a worker and a review.

## Contributes to
- proportion: the ratings give one of four ways through, each with its own stops, planner and check.
- owner-approvals: the first ask says which way the work will go and what follows your yes; an ask on a plan leads with the decisions that are yours.
- review: tasks of simple work are judged by the check of the delivery; work done in place is checked by the session that did it and by the kit; a plan with no design choice is reviewed before you see it.
- sessions: simple work gets a planner of its own, and only work done in place stays with the session you talk to.
- model-selection: the planner of simple work runs on the cheaper profile its ratings pick.
- execution: the plan of simple work is committed on your yes to what is wanted, and a plan reviewed before your yes is committed for its review.
- planning: a no to a plan removes everything written for it, its branch included.
- Objective: Owner's time: one stop for simple work and no second look at a plan the review then changes. Cost: the cheaper planner plans simple work, and the smallest work starts no other session at all.

## What changes
- **Every piece of work starts with one ask about what is wanted**: the item or items, their order, and for the one to begin on, which of the four ways below its ratings give and when you will next hear of it.
- **Work small enough to do in place** (all three ratings low; it changes only wording in a document or the value of a setting, in one or two files of the kinds the project lists as safe to edit in place; it changes no requirement and no code, and not the list itself, the project's check or its publishing setting; one look or one command shows it is right): after your yes the session you are talking to makes the edit itself, checks it, merges it and reports, showing you the change itself. No planner, no tasks, no worker, no reviewer.
- **Other simple work** (risk and openness low, reach low or middle): at your yes the kit starts a planner on the cheaper profile. It lists the parts affected, sets the ratings firm, writes the tasks, hands them to a worker, checks the delivery itself, merges and reports. You are not shown the tasks and not asked again unless the work is blocked.
- **Work beyond simple that has a design choice** (openness middle or high): the planner asks you before the plan is reviewed, and the ask starts with the decisions that are yours, each with its options and a recommendation. After your yes the plan is reviewed and built, and you are asked again only if the review changes what you approved, and to accept the change at the end.
- **Work beyond simple with no design choice** (openness low; its risk or reach is what puts it beyond simple): the planner writes the plan and its tasks and a fresh reviewer reviews it first. You are asked once, on the reviewed plan, and told what the review found and what was corrected. You accept the change at the end.
- **A plan of simple work that goes outside its item comes back to you**: if the planner finds the work needs something the item does not say, or something it lists as not included, nothing is built and the plan is put to you for approval.
- **Work that turns out bigger than it was rated** moves up: work in place that needs a third file, code or a requirement goes to a planner as simple work, and you are told; simple work whose ratings rise takes the way its new ratings give, so you are asked about its plan before anything more is built.
- The kit itself checks the edit before it merges it as "done in place": a change that touches a requirement, a file outside the project's list, or more than two files is refused and goes to a planner.

## Why this is the least
Each of the four ways removes one thing you were asked or one session that was started, and adds no new stop. The test for work done in place is a short list of safe kinds of edit that the kit checks itself, because no second session reads that work. The first ask stays the same for all work, so there is one thing to learn.

## You will see
- The first ask names the way the work will go ("done here", "planned and built with no further ask", "you are asked about its design before the review", "you are asked once on the reviewed plan").
- For a small fix: no task list in the ask, and a report at the end that names the tasks done.
- For a two-line edit: the report shows the change itself and the result of its check.
- For larger work with no design choice: one ask on a plan that says what the review found.

## Not included
- Any change to the acceptance at the end of work beyond simple.
- Any change to how work is rated, or to the three ratings themselves.
- A list of the parts affected in the ask for simple work: the planner lists them after your yes, and the ratings and what the item says are what bound the work.
- A second pair of eyes on work done in place: its narrow test and the report that shows the change stand in for one.
- Skipping the item for the smallest work: it still has one, so every change can be traced to your yes.

## Depends on
- `work-has-one-place-and-owner`: delivered; the planner that takes simple work at your yes is started as that item built it.

## Capability: proportion
### Changed requirements
#### Requirement: A rating follows the facts (R2)
The ratings are a first guess when planning begins, firm once the parts the work affects are listed, and after the owner's yes are raised by the agent and lowered only by the owner.

##### Scenario: The first look
- WHEN planning begins for a request
- THEN the work is rated from the owner's intent, as far as it can be surmised, and from what the repository, its history and its follow-ups show; the ratings are marked as a first guess, and the owner is told them in one line

##### Scenario: The ask about what is wanted
- WHEN the owner is asked about what is wanted before a plan exists
- THEN the ask shows the first-look ratings in one line, marked as a first guess

##### Scenario: At the ask
- WHEN the owner is asked to approve a plan
- THEN the parts the work affects have been listed, reach is rated from that list and risk from the way chosen, and the ask shows the three ratings, a line of reason for each, and what follows from them after a yes; the owner's yes covers the ratings

##### Scenario: Simple work after the yes
- WHEN the planner of simple work has listed the parts the work affects
- THEN it sets the three ratings firm from that list and the way chosen, with a line of reason for each; ratings that still fit the simple path need no ask, and the report at the end gives them

##### Scenario: A new fact
- WHEN a fact shows after the owner's yes that a rating is too low
- THEN the agent raises it and records why, the steps the higher rating calls for are done before the work goes on, and the owner is told at the next ask or report

##### Scenario: A rating that looks too high
- WHEN the agent finds after the owner's yes that a rating is too high
- THEN it says so and why, and the rating stays until the owner lowers it

##### Scenario: Cost alone
- WHEN the only reason for a lower rating is that the work would be cheaper
- THEN the rating stays as it is

##### Scenario: The owner names the simple path
- WHEN the owner says that a piece of work is to take the simple path
- THEN it does, their words are recorded as the reason for the path, and the ratings stay as they were rated

##### Scenario: The owner sets a rating
- WHEN the owner says to raise or lower a rating
- THEN it is changed at once, the owner's words are recorded with it, and nothing already approved is approved again

#### Requirement: The ratings decide which steps are done (R3)
Which steps a piece of work goes through, who plans and checks it, how far its research goes and where the owner is asked follow from its ratings.

##### Scenario: Simple work
- WHEN risk and openness are rated low and reach is rated low or middle
- THEN the work takes the simple path: one ask, about what is wanted; at the owner's yes a planner lists the parts affected and writes the tasks, which are not put to the owner and are not reviewed; the planner checks the delivery, and the work is merged and reported with no further stop unless it is blocked

##### Scenario: Simple work small enough to do in place
- WHEN simple work is rated low on all three, changes only wording in a document or the value of a setting, in one or two files of the kinds the project lists as safe to edit in place, changes no requirement and no code, and one look or one command shows that it is right
- THEN after the owner's yes the session that took the request makes the edit itself, with no planner, no tasks and no worker, checks it, merges it and reports

##### Scenario: Work in place turns out larger
- WHEN work being done in place needs a third file, a file outside the project's list, a change to code or to a requirement, or more than one look or one command to show it right
- THEN the session stops before it goes further, the work goes to a planner as simple work or by the path its ratings then give, and the owner is told

##### Scenario: The kit checks what was done in place
- WHEN work done in place is to be merged
- THEN the kit compares the change with the test, reading the project's list as it stood before the change, and refuses to merge as done in place a change that touches a requirement, a file outside that list or more than two files, or that changes the list itself, the project's check or its publishing setting

##### Scenario: A plan of simple work outside its item
- WHEN the plan of simple work would do something its item does not say, or something the item lists as not included
- THEN nothing is built, and the plan is put to the owner for approval

##### Scenario: Other work
- WHEN any rating is higher than the simple path allows
- THEN the owner approves what is wanted and its plan, a fresh reviewer reviews the plan before any task is carried out, and the owner accepts the change at the end

##### Scenario: A plan with a design choice
- WHEN work is beyond the simple path and its openness is rated middle or high
- THEN the owner is asked to approve the plan before its review, the tasks are written and the plan reviewed after the yes, and the owner is not asked again before acceptance unless the review changes what they approved

##### Scenario: A plan with no design choice
- WHEN work is beyond the simple path and its openness is rated low
- THEN the tasks are written and a fresh reviewer reviews the plan first, its findings are settled, and the owner is then asked once to approve the reviewed plan

##### Scenario: An item on every path
- WHEN a piece of work is planned, on any path
- THEN it has a wanted item, and the path follows the ratings alone

##### Scenario: Nothing is built before a yes
- WHEN work is on any path
- THEN nothing is built before the owner's yes: on the simple path the yes to what is wanted, beyond it the yes to the plan

##### Scenario: Research beyond the repository
- WHEN research is planned
- THEN the lower of the ratings for openness and risk decides it: at low, none; at middle, a short look for established practice; at high, the alternatives are compared from outside sources, or new evidence is gathered

##### Scenario: A rating rises on the simple path
- WHEN a rating rises so that the work no longer fits the simple path
- THEN the work leaves it and takes the path its ratings now give: nothing more is built until its plan is reviewed and the owner has approved it

#### Requirement: Every path leaves the same trace (R4)
On every path the records hold the owner's words, the ratings, the parts affected, the tasks, the evidence, the check of the delivery and the cost, and nothing the ratings do not call for; work done in place has no tasks, and its record holds the change made instead.

##### Scenario: The record of simple work
- WHEN work is done on the simple path
- THEN its item says what is wanted, with the exact text of any requirement it adds, changes or removes and why this is the least that does it, and its plan lists the parts affected and the tasks; with the evidence, the check and the cost that is its whole record

##### Scenario: The record of work done in place
- WHEN simple work is done in place
- THEN its item says what is wanted and why this is the least that does it, and its record holds the owner's words, the ratings, the files changed, what the look or the command and the project's check showed, and the cost; no tasks are written for it, and that is its whole record

##### Scenario: A step that is not due
- WHEN the ratings do not call for a step, such as research beyond the repository, a comparison of alternatives or a review of the plan
- THEN the agent is not shown that step, and no record carries a section for it

##### Scenario: What a record must hold
- WHEN an action's record is checked before the action may go on
- THEN it is checked against the sections the work's ratings call for: every one of those must be answered, and no other is asked for

##### Scenario: A worker on the simple path
- WHEN a task of simple work is handed to a worker
- THEN the worker is started through the kit, as for any other work: the owner can see its session, named by its role, and its cost is measured

## Capability: owner-approvals
### Changed requirements
#### Requirement: An approval is a plain summary (R1)
Every approval planning asks of the owner is a plain summary under plain headings, composed by the command from the records, and the summary is what is recorded as approved.

##### Scenario: An intent to approve
- WHEN the owner is asked to approve an intent
- THEN the command composes the ask from the items, after one line with the first-look ratings: for each item a block headed with its number and title, giving its capability marked new or existing, what it depends on, its Why, What changes and Not included; and last, what a yes does: the items recorded, their order, the recommendation of what comes next, and for the item to begin on, the path its ratings give and when the owner is next asked or told

##### Scenario: A new capability
- WHEN the intent proposes a new capability
- THEN it is explained once, before the items, with what it is

##### Scenario: A meaning to approve
- WHEN the owner is asked to approve a meaning
- THEN the ask gives the plan's summary bullets, what changes where, the simpler alternatives considered, the risks and assumptions, the work's three ratings with a line of reason each, what follows from them after a yes, and the actions that need the owner's yes, and ends with what a yes does and the choice

##### Scenario: The decisions that are the owner's
- WHEN a plan put to the owner before its review rests on design decisions
- THEN the ask begins with them: each decision with its options, the one recommended and why

##### Scenario: A reviewed plan to approve
- WHEN the owner is asked to approve a plan that was reviewed first
- THEN the ask is that of a meaning, and says before the choice what the review found and what was corrected

##### Scenario: One small item with its plan
- WHEN one small item is asked together with its plan
- THEN the item comes first, then how it will be built, then what a yes does, once, at the end

##### Scenario: Simple work to approve
- WHEN the owner is asked to approve what is wanted and the item to begin on is simple work
- THEN the ask gives that item whole (what is wanted, why this is the least that does it, what is not included, and the exact text of any requirement added, changed or removed), the first-look ratings and each action needing the owner's yes that is known; it holds no plan and no tasks, and what a yes does says that the work is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported; for work small enough to do in place it says instead that the session makes the edit itself

##### Scenario: The actions that need a yes
- WHEN a plan is put to the owner
- THEN the ask has a numbered block of the actions on the list that the work needs, one line each with what, where and why, or one line saying there are none, and what a yes does says that only those are taken

##### Scenario: The choice at the end
- WHEN a plan is put to the owner
- THEN the ask ends with one recommended choice, approve and begin, that a yes takes, and lists the others: approve and hold, revise and withdraw, each with what it does

##### Scenario: No record names in the ask
- WHEN the ask is printed
- THEN it holds no record file names and no section names such as "Executive summary"

##### Scenario: A summary written by hand
- WHEN the agent has written its own text where the summary goes
- THEN the command replaces it with the composed text, and that is what the check prints and the approval records as shown

##### Scenario: The full text is not shown
- WHEN the owner is not shown the full record text
- THEN the summary is recorded with the approval; the owner may ask to see the full text

#### Requirement: Approved work can be held (R10)
The owner may approve a plan and hold it, and nothing is built until the owner says to go ahead.

##### Scenario: Work beyond the simple path is held
- WHEN the owner chooses approve and hold for work beyond the simple path
- THEN its tasks are written and the plan is reviewed, and the work waits before anything is built

##### Scenario: Simple work is held
- WHEN the owner approves what is wanted for simple work and says to stop there
- THEN the item is recorded as wanted and nothing is planned or built

##### Scenario: The owner says to go ahead
- WHEN the owner says to go ahead with held work
- THEN their words are recorded and the build starts

##### Scenario: Where things stand
- WHEN the state of the work is shown
- THEN held work is shown as held

## Capability: review
### Changed requirements
#### Requirement: Everything written is checked at least once, and the ledger attests to it (R1)
Every part of a plan and every part of a delivery is checked before it is relied on, and the plan's ledger holds an entry that says so.

##### Scenario: A plan is written
- WHEN the tasks of work beyond the simple path are written
- THEN the plan is reviewed, and the review is recorded in the ledger, before any task is carried out

##### Scenario: A delivery is made
- WHEN the tasks are delivered
- THEN the delivery is checked, and the check is recorded in the ledger, before the owner is asked to accept it, or on the simple path before it is merged

##### Scenario: Tasks on the simple path
- WHEN the tasks of simple work are written
- THEN no separate review of them is made and they are not put to the owner; the check of the delivery reads the result against the item and against them

##### Scenario: Work done in place
- WHEN simple work is done in place by the session that took the request
- THEN its check of the delivery is this: that session runs the look or the command that shows it right and the project's check, the kit compares the change with the test for work done in place, and the change and the results are recorded before the merge; no reviewer is started, and the report shows the owner the change itself

##### Scenario: A correction after a review
- WHEN a plan or a delivery is corrected after a review and the meaning is unchanged
- THEN the planner writes what was corrected on the finding's own line, no separate review entry is written, and the correction is read by the next review of the delivery

##### Scenario: A correction that replaces most of the plan
- WHEN a correction replaces more than half of the approved meaning
- THEN the plan is new: planning starts again in a fresh context, and its review is a first review

##### Scenario: A correction that changes most of the delivery
- WHEN a correction changes again more than half of the delivered lines
- THEN the delivery is reviewed as if for the first time

#### Requirement: A plan beyond the simple path is reviewed by a fresh reviewer (R2)
A fresh reviewer reviews every plan beyond the simple path, and on an open problem also asks whether a better way exists.

##### Scenario: What every plan review reads
- WHEN a plan is reviewed, at any level
- THEN the reviewer reads together the capabilities the change touches and their requirements, the wanted items, the research and the repository surfaces it lists, the plan's meaning, approved or still to be approved, and the tasks, and the review's record says what was read

##### Scenario: What the review judges
- WHEN a plan is reviewed
- THEN a fresh reviewer judges whether the tasks carry the whole meaning and nothing more, whether the planned tests and documents are sound, whether the plan lists every part of the project the work affects, what the stated risks and assumptions leave out, whether the tasks can deliver the meaning and keep the capabilities' requirements true, and whether the ratings are right

##### Scenario: An open problem
- WHEN the work's openness is rated middle or high
- THEN the reviewer also judges whether the research is enough to support the approach, and whether a better way exists that the plan did not list

##### Scenario: A revised meaning
- WHEN the approved meaning is revised after a plan review, and the owner approves the revision
- THEN the planner checks the revision in its own context against the findings that caused it; a fresh reviewer reviews it again only when more than half of the meaning is replaced, when the revision goes beyond what the findings asked for, or when the owner says so

##### Scenario: The ask for a revised meaning
- WHEN the owner is asked to approve a revised meaning
- THEN the ask says whether a new fresh review will follow, with the planner's recommendation and its reason, and the owner may change that with a word

##### Scenario: A plan corrected before the owner's yes
- WHEN a plan reviewed before the owner approved it is corrected for the review's findings
- THEN the planner checks the correction in its own context, a fresh reviewer reviews it again only when more than half of the plan's meaning is replaced, and the ask to the owner says what the review found and what was corrected

#### Requirement: The delivery is checked mechanically, then reviewed against the plan (R4)
Before anyone judges a delivery, a command runs its proofs and compares what changed with what was planned; the review then judges the delivery task by task.

##### Scenario: The mechanical check
- WHEN a delivery review begins
- THEN a command runs each task's proof once, compares the files that changed with the files the plan named, runs the project's check, and writes what it observed into the review's record

##### Scenario: A proof that fails
- WHEN a proof fails
- THEN the check says so against that task, and the review writes a finding

##### Scenario: A proof or a check that runs long
- WHEN a proof or the project's check runs past its expected time
- THEN it is left to finish, the record says how long it took against what was expected, and a follow-up is offered; it is stopped only at a ceiling several times longer, which is recorded as a hang and is a finding

##### Scenario: One check at a time
- WHEN the project's check is to run while another run of it is under way
- THEN it waits its turn and says so, and the wait counts against no time; a project may share its turn with every project on the machine

##### Scenario: A worker's account of a proof
- WHEN a worker's evidence says a proof passed
- THEN it is read as the worker's account, and the command's own run is the proof of record

##### Scenario: A correction is checked again
- WHEN a corrected delivery is checked again
- THEN only the proofs of the corrected tasks, and of tasks whose proof was reworded, are run again; the project's check is run again only when the code has changed

##### Scenario: The project's check runs once
- WHEN the project's check has passed on the code as it stands
- THEN it is not run again at acceptance or at the merge, unless the code or the default branch has changed since

##### Scenario: Who reviews the delivery
- WHEN a delivery is to be reviewed
- THEN the planning session reviews it in its own context; a fresh session reviews it instead when the work's risk is rated high, when the planning session carried out the tasks itself, when the mechanical check raises a doubt, or when the change is too large to read without crowding the planning session's context; work done in place has no tasks and is checked as its own scenario says, with no reviewer

##### Scenario: A reviewed delivery is corrected
- WHEN a delivery that a fresh session has reviewed is corrected
- THEN the planning session checks only what changed since that review, and no second fresh session is started

##### Scenario: What the review judges
- WHEN the delivery is reviewed
- THEN the reviewer judges whether each task is delivered as planned, whether anything unplanned changed, whether the planned tests and documents were made, and whether each scenario is shown by evidence

##### Scenario: The owner overrides who reviews
- WHEN the owner says who is to review a delivery
- THEN that is done, and the owner's words are recorded with the review

## Capability: sessions
### Changed requirements
#### Requirement: One session owns a piece of work at a time (R9)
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
- THEN the session that took in the request writes what is wanted, and one planner, started on the profile the ratings call for, writes the plan and owns the change from then on; the session that took in the request is not compared with the planner's profile; simple work small enough to do in place has no planner and is done by the session that took it in

##### Scenario: The planner at the item ask
- WHEN the owner is asked to approve what is wanted for work that will go to a planner, on a host that can start one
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
- THEN the check runs on the planner's profile, whether in the planner's own context or in a fresh session; a fresh session for it is never on a weaker profile than the strong planner; work done in place is checked by the session that did it, on the profile it is on

##### Scenario: A task
- WHEN a task is handed to a worker
- THEN it runs on the executor, on the cheap executor when the plan marks the task as mechanical, and on the normal planner when the plan marks it as needing judgment; the plan may name any other profile for a task, with a line of reason

##### Scenario: The owner's own choice
- WHEN the owner has named a model for a role, for the change or for one hand-over
- THEN that choice is used, and no pick replaces it

##### Scenario: Which profile applies
- WHEN the owner asks which models a change uses
- THEN the kit names each role's profile, the model and effort it names, and the rating or the choice that picked it

## Capability: execution
### Changed requirements
#### Requirement: A change's work is kept on its own branch (R5)
A change's work is kept on a branch of its own until it is merged, and nothing is built there before the owner's yes that the work's path calls for.

##### Scenario: The owner approves the plan
- WHEN the owner approves a plan's meaning
- THEN the change gets its own branch, and its work, its plan and the plan's ledger are committed there

##### Scenario: A planner is started before the plan is approved
- WHEN a change's planner is started at the owner's yes to what is wanted
- THEN the change has its own branch and folder from that moment, and a no removes them; nothing is committed there before the owner approves the plan, except as the next two scenarios say

##### Scenario: The plan of simple work
- WHEN the planner of simple work has written its tasks
- THEN the plan and its ledger are committed on the change's branch on the owner's yes to what is wanted, with no second yes

##### Scenario: A plan reviewed before the owner's yes
- WHEN a plan with no design choice is reviewed before the owner approves it
- THEN nothing but the plan, its tasks and its review is committed on the change's branch before that yes, nothing is built, and a no removes all of it

##### Scenario: Work done in place
- WHEN simple work is done in place
- THEN the edit is made on a branch of its own and merged from there, as for any change

## Capability: planning
### Changed requirements
#### Requirement: A plan is only a draft until the owner approves it (R8)
Until the owner's yes that the work's path calls for, nothing of a plan is built or merged, so a no costs nothing to undo.

##### Scenario: A plan is being drafted
- WHEN a plan is being drafted and the owner has not yet given the yes its path calls for: for simple work the yes to what is wanted, beyond it the yes to the plan
- THEN nothing is built and nothing is merged; what exists is the plan's draft and, where the kit has made the change's place, its branch, which holds nothing but what the plan's path has committed for its review

##### Scenario: The owner says no
- WHEN the owner does not approve the plan
- THEN the drafts are deleted, and the change's branch with them where one was made

## Follow-ups taken up
- planning-takes-one-of-two-paths-an-optio-20261208

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-08
- session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
- authority: approve.
- base: cfa6b6118029b62df994f0ed8ac17e23d12080b7
- summary: The ratings decide where you are asked and who plans the work
- status: wanted
- note:
