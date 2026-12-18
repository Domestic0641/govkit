# Choose quick edits automatically and honour a scoped owner waiver

## Why
Changing two test limits needed a planner and worker. The kit relies on an agent remembering to choose the faster path and treats a timeout change like replacing the tests.

## Contributes to
- proportion: Choose the shortest eligible path without guessing.
- authority: Keep an explicit exception within the owner's words.
- owner-approvals: Show the exception and its scope before approval.
- review: Keep verification without a separate reviewer.
- sessions: Keep the edit with the session that took it.
- model-selection: Avoid starting a planner for waived work.
- Objective: Cost: avoid planning and handovers that add nothing to a quick edit.

## What changes
- The kit chooses in-place edits automatically when the facts qualify, before asking you.
- You can raise or lower time limits and warning thresholds without changing which checks run.
- Say “Do this in place” for an exact edit, even code, higher-risk work or files outside the safe list. The same session does it without a planner or reviewer.
- Verification, the project check, the change record and separate permissions stay. Work stops if the waiver would have to stretch.

## Why this is the least
Automatic selection alone would still reject the timeout change. The waiver covers exceptions without relaxing the default for everyone.

## You will see
- A low-rated change to both test limits goes straight to editing after your approval.
- A named code edit can take the same route only on your express direction. The report shows the edit and checks.
- A wider edit stops; a failed check prevents merging.

## Not included
- No shortcut for requirement, publication, safe-list or test selection changes, disabling checks or removing limits.
- No standing waiver, extra permissions or changes to current test limits.

## Depends on
none

## Capability: proportion

### Changed requirements

#### Requirement: The ratings decide which steps are done (R3)
Which steps a piece of work goes through, who plans and checks it, how far its research goes and where the owner is asked follow from its ratings, eligibility and any explicit owner direction and are enforced by code in the rendered card, templates and route checks.

##### Scenario: Simple work
- WHEN risk and openness are rated low and reach is rated low or middle and the work is not selected for editing in place
- THEN the work takes the simple path: one ask, about what is wanted; at the owner's yes a planner lists the parts affected and writes the tasks, which are not put to the owner and are not reviewed; the planner checks the delivery, and the work is merged and reported with no further stop unless it is blocked

##### Scenario: Automatic choice before approval
- WHEN the selected item has three low ratings, only wording or setting values in one or two files on the existing safe list, no code or requirement change, and one look or command shows it right
- THEN the kit selects in-place work before the ask without an agent choosing the path, subject to the protections below; after approval the intake session edits, checks, merges and reports without tasks, planner, worker or reviewer

##### Scenario: Insufficient facts
- WHEN the proposed files, kind of edit, protected settings or proof do not establish eligibility and no valid owner direction applies
- THEN the normal rated path applies without guessing or asking for a waiver

##### Scenario: Timing only
- WHEN a valid positive timeout, overall time limit or warning threshold increases or decreases, including a ceiling derived from the timeout, with the same checks and coverage
- THEN that adjustment alone does not bar in-place work; the same risk rules apply and the report shows old and new values

##### Scenario: Owner directs an exception
- WHEN the owner expressly directs a named edit in place and the ask identifies its scope and verification
- THEN it takes the in-place form of simple work without lowering ratings, even for code, higher risk, more files, unlisted files or multiple verification steps; only that edit is covered

##### Scenario: Protections on both routes
- WHEN either kind of in-place work would touch requirements, publication rules, the safe list, remove a limit, disable a check or change the check beyond permitted timing adjustments including changing command or coverage
- THEN the normal process is required instead; no waiver bypasses a separate permission

##### Scenario: Recheck the edit
- WHEN the kit shows the ask, applies approval, resumes or closes work in place
- THEN it checks eligibility or the exact waiver against the selected scope and the original protections, comparing actual changes before merge; a mismatch cannot merge and added scope under a waiver stops for the owner

##### Scenario: Ordinary work outgrows eligibility
- WHEN an automatic edit outgrows the test
- THEN the session stops, tells the owner and sends it to the planner on the applicable path, retaining approval only where still valid

##### Scenario: A plan of simple work outside its item
- WHEN the plan of simple work would do something its item does not say, or something the item lists as not included
- THEN nothing is built, and the plan is put to the owner for approval

##### Scenario: Other work
- WHEN any rating is higher than the simple path allows and the owner has not directed an allowed exception
- THEN the owner approves what is wanted and its plan, a fresh reviewer reviews the plan before any task is carried out, and the owner accepts the change at the end

##### Scenario: A plan with a design choice
- WHEN work is beyond the simple path and its openness is rated middle or high
- THEN the owner is asked to approve the plan before its review, the tasks are written and the plan reviewed after the yes, and the owner is not asked again before acceptance unless the review changes what they approved

##### Scenario: A plan with no design choice
- WHEN work is beyond the simple path and its openness is rated low
- THEN the tasks are written and a fresh reviewer reviews the plan first, its findings are settled, and the owner is then asked once to approve the reviewed plan

##### Scenario: An item on every path
- WHEN a piece of work is planned, on any path
- THEN it has a wanted item, and the kit applies the ratings, eligibility and any scoped owner direction

##### Scenario: Nothing is built before a yes
- WHEN work is on any path
- THEN nothing is built before the owner's yes: on the simple path the yes to what is wanted, beyond it the yes to the plan

##### Scenario: Research beyond the repository
- WHEN research is planned
- THEN the lower of the ratings for openness and risk decides it: at low, none; at middle, a short look for established practice; at high, the alternatives are compared from outside sources, or new evidence is gathered

##### Scenario: A rating changes the path
- WHEN a rating change during planning switches the work to a different path
- THEN the rating command immediately prints the re-rendered Phase 2 card for the new path and updates the required plan sections; nothing more is built until any newly required review and owner approval are done

#### Requirement: Every path leaves the same trace (R4)
On every path the records hold the owner's words, the ratings, the parts affected, the tasks, the evidence, the check of the delivery and the cost, and nothing the ratings do not call for; work done in place has no tasks, and its record holds the change made instead.

##### Scenario: The record of simple work
- WHEN work is done on the simple path with a planner
- THEN its item says what is wanted, with the exact text of any requirement it adds, changes or removes and why this is the least that does it, and its plan lists the parts affected and the tasks; with the evidence, the check and the cost that is its whole record

##### Scenario: The record of work done in place
- WHEN simple work is done in place
- THEN its item says what is wanted and why this is the least that does it, and its record holds the owner's words, the ratings, the files changed, the exact scope and words of any waiver, what verification and the project's check showed, and the cost; no tasks are written for it, and that is its whole record

##### Scenario: A step that is not due
- WHEN the ratings do not call for a step, such as research beyond the repository, a comparison of alternatives or a review of the plan
- THEN the agent is not shown that step, and no record carries a section for it

##### Scenario: What a record must hold
- WHEN an action's record is checked before the action may go on
- THEN it is checked against the sections the work's ratings call for: every one of those must be answered, and no other is asked for

##### Scenario: A worker on the simple path
- WHEN a task of simple work is handed to a worker
- THEN the worker is started through the kit, as for any other work: the owner can see its session, named by its role, and its cost is measured

## Capability: authority

### Changed requirements

#### Requirement: Work that changes the project goes through the kit (R4)
Every piece of work the owner directs that changes the project is rated and takes the path its ratings and eligibility give unless the owner expressly directs a permitted path; none is done outside the kit.

##### Scenario: Work that changes what the project must do
- WHEN a request would change the project's requirements, behaviour, architecture, policies or workflow rules
- THEN it begins with planning, which works out with the owner what is wanted

##### Scenario: Operational work
- WHEN the owner directs work that uses what the project can already do and changes none of it, such as cutting a release or moving a project with an existing command
- THEN it is done on the owner's word, with no item and no plan

##### Scenario: Read-only work
- WHEN the owner directs work that reads, analyses or answers a question and changes nothing
- THEN it is done on the owner's word, with no item and no plan

##### Scenario: The owner names the path
- WHEN the owner says that a piece of work is to take the simple path
- THEN it does, for the scope the owner named and no further, and the owner's words are recorded with its ratings

##### Scenario: Simple work would make a requirement untrue
- WHEN work on the simple path turns out to make untrue a requirement that its item did not name
- THEN the agent stops, says so, and the work goes on only with the owner's yes to the edit of that requirement

##### Scenario: Urgency or small size
- WHEN work is urgent or small
- THEN it is still rated, and neither urgency nor size lowers a rating

##### Scenario: No direction from the owner
- WHEN a session has no direction from the owner
- THEN it writes nothing

##### Scenario: Only an express in-place direction counts
- WHEN the owner directs a specific edit in place
- THEN the kit records those words with the scope and unchanged ratings; this waives ordinary path eligibility only, not a requirement or separate permission

##### Scenario: No implied waiver
- WHEN there is only a general yes, a simple-path request or a waiver for another edit
- THEN none gives permission to override in-place eligibility

## Capability: owner-approvals

### Changed requirements

#### Requirement: An approval is a plain summary (R1)
Every approval planning asks of the owner is a plain summary under plain headings, composed by the command from the records, and the summary is what is recorded as approved.

##### Scenario: An intent to approve
- WHEN the owner is asked to approve an intent
- THEN the command composes the ask from the items, with the ratings for what starts now (each with its reason): for each item a block headed with its number and title, giving its capability marked new or existing, what it depends on, its Why, What changes and Not included; and last, what a yes does: the items recorded, their order, the recommendation of what comes next, and for the item or items to begin on, the path their ratings give and when the owner is next asked or told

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
- THEN the ask gives that item whole (what is wanted, why this is the least that does it, what is not included, and the exact text of any requirement added, changed or removed), the ratings for what starts now (each with its reason) and each action needing the owner's yes that is known; it holds no plan and no tasks, and what a yes does says that the work is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported; for work selected in place it instead names the session making the edit, the verification and any waiver with its exact scope and skipped planning and review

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
- THEN its check of the delivery is this: that session must complete and pass the verification for the entire edit and the project's check, the kit compares the change with the test for work done in place, and the change and the results are recorded before the merge; no reviewer is started, and the report shows the owner the change itself

##### Scenario: A correction after a review
- WHEN a plan or a delivery is corrected after a review and the meaning is unchanged
- THEN the planner writes what was corrected on the finding's own line, no separate review entry is written, and the correction is read by the next review of the delivery

##### Scenario: A correction that replaces most of the plan
- WHEN a correction replaces more than half of the approved meaning
- THEN the plan is new: planning starts again in a fresh context, and its review is a first review

##### Scenario: A correction that changes most of the delivery
- WHEN a correction changes again more than half of the delivered lines
- THEN the delivery is reviewed as if for the first time

## Capability: sessions

### Changed requirements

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
- WHEN work is selected to be done in place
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
- THEN the kit tells it which profile the project names for intake, the strong planner unless the project names another, and the session rates what is starting now at the end of Phase 1

##### Scenario: The planner
- WHEN the Phase 1 ratings are given for what is starting now
- THEN the planner is picked from the ratings for openness and reach: the normal planner when both are low or when one is middle and the other low, the strong architect when both are high, and the strong planner otherwise; an executor profile never plans

##### Scenario: One planner
- WHEN a piece of work is planned
- THEN the session that took in the request writes what is wanted, and one planner, started on the profile the ratings call for, writes the plan and owns the change from then on; the session that took in the request is not compared with the planner's profile; work selected to be done in place has no planner and is done by the session that took it in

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
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved
- date: 2026-12-12
- session: 01a2682a-7ab2-70eb-a6bd-51bb2a947fd0
- authority: Approve and hold.
- base: 47cfcb7650098f27c77d6f22efb70058689e7102
- summary: Choose quick edits automatically and honour a scoped owner waiver
- status: dropped
- note: dropped: approve ALL (drop stale automatic-in-place, superseded by mechanical-gates-and-advance and unified-planner-and-fast-execution)
