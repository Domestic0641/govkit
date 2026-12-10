# Planning runs in two code-rendered phases driven by ratings

## Why
The planning card has grown to 21 steps full of path-branching prose, opens with a blind first-look rating before reading context, and hides item shaping and ordering on simple work. As a result, agents skip sequencing items cleanly and must interpret path rules by hand instead of having the kit enforce them.

## Contributes to
- planning: establishes a clear two-phase planning workflow where item shaping and ordering happen on every path before path-specific planning begins.
- proportion: removes upfront first-look guessing and makes code enforce all four paths, including re-rendering the card whenever ratings change the path.
- model-selection: shifts intake rating to the end of Phase 1, right before the planner is picked and started.
- research: removes the upfront first-look rule while keeping the reading limit before research hand-over.
- owner-approvals: updates the intent and simple-work ask summaries to show the end-of-Phase-1 ratings for what starts now (each with its reason) instead of upfront first-look ratings.
- Objective: Owner's time and Outcome: every change starts with well-situated, ordered items and only the stops and steps its ratings actually call for.

## What changes
- Planning splits into two code-rendered phases in one concise card: Phase 1 (situate the request, research proportionally, shape and order items, rate what starts now, and stop for owner approval) runs on every path, with no upfront first-look step.
- Phase 2 renders only the steps, routes, and record sections for the recorded path (in-place, simple, review-first, or ask-first), and removes path-branching prose from the card's purpose and steps.
- When a rating changes during planning and switches the path, the rating command immediately prints the re-rendered Phase 2 card for the new path and updates the required plan sections.
- A planner in Phase 2 can revise its own item draft without leaving the Phase 2 card, and the record check validates the plan against the drafted item revision.
- When the owner approves a sequence of items and picks the first to work on now, the whole sequence is recorded as wanted items.

## Why this is the least
Dropping first-look, fixing path gating on steps and templates, and rendering the two phases in code are one coherent planning flow; changing only one part would leave broken step gating or stale prose in the same card.

## You will see
- Starting planning shows a short Phase 1 card with no first-look step, and item shaping and ordering appear even for simple work.
- Approving items on the in-place path prints only the single edit-and-close step; simple work never sees the in-place step; beyond-simple paths see only their own stop order.
- Raising a rating mid-planning prints the re-rendered Phase 2 card for the new path immediately.

## Not included
- Follow-up merging, duplicate warnings, and Phase 1 follow-up cleanup commands (separate item: `phase-one-follow-up-hygiene`).
- Running Phase 1 planning from a completed change's leftover session (separate item: `completed-session-starts-planning`).
- Trimming the other five cards and the remaining templates from the kit-text audit (`cards-trimmed`, `templates-trimmed`).

## Depends on
none

## Capability: planning

### Added requirements

#### Requirement: Planning runs in two code-rendered phases
Planning is one card rendered in two phases: Phase 1 works out and approves what is wanted on every path, and Phase 2 renders only the steps, routes and record sections that the recorded path requires.

##### Scenario: Phase 1 runs on every path
- WHEN planning begins for a request
- THEN the card shows only Phase 1 steps (read context, clarify, research proportionally, shape and order items, rate what starts now, and ask for approval), with no upfront first-look step and no Phase 2 steps

##### Scenario: Approving a sequence of items
- WHEN the owner approves a proposed sequence of items and chooses what to work on now
- THEN the whole sequence is recorded as wanted items with its dependencies, not only the item starting now

##### Scenario: Phase 2 is shaped by the path
- WHEN Phase 1 ends with approval to work on an item
- THEN Phase 2 renders only the steps, routes and record sections for that item's path: in-place shows only edit, verify and close (printed directly at approval); simple shows parts affected, item-fit check and tasks without the in-place step; review-first and ask-first show only their own stop order

##### Scenario: Revising an item during Phase 2
- WHEN a planner in Phase 2 revises its own item draft
- THEN it stays in the Phase 2 card, the record check validates the plan against the drafted item revision, and the next owner ask includes the item change with the plan

##### Scenario: Findings step only on re-entry
- WHEN planning starts with no open findings on the change
- THEN the settle-findings step is not shown

## Capability: proportion

### Changed requirements

#### Requirement: A rating follows the facts (R2)
The ratings for what is starting now are given at the end of Phase 1 once items are shaped, made firm once the parts the work affects are listed, and after the owner's yes are raised by the agent and lowered only by the owner.

##### Scenario: Rating at the end of Phase 1
- WHEN Phase 1 has situated the request and shaped the items
- THEN the item or items recommended to start now are rated for risk, openness and reach, each with its own line of reason, before the owner is asked to approve what is wanted; future queued items need not be rated yet

##### Scenario: The ask about what is wanted
- WHEN the owner is asked to approve what is wanted before a plan exists
- THEN the ask shows the ratings for what is starting now, each with its reason, and what follows from them after a yes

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
Which steps a piece of work goes through, who plans and checks it, how far its research goes and where the owner is asked follow from its ratings and are enforced by code in the rendered card, templates and route checks.

##### Scenario: Simple work
- WHEN risk and openness are rated low and reach is rated low or middle
- THEN the work takes the simple path: one ask, about what is wanted; at the owner's yes a planner lists the parts affected and writes the tasks, which are not put to the owner and are not reviewed; the planner checks the delivery, and the work is merged and reported with no further stop unless it is blocked

##### Scenario: Simple work small enough to do in place
- WHEN simple work is rated low on all three, changes only wording in a document or the value of a setting, in one or two files of the kinds the project lists as safe to edit in place, changes no requirement and no code, and one look or one command shows that it is right
- THEN after the owner's yes the session that took the request makes the edit itself, with no planner, no tasks and no worker, checks it, merges it and reports; the in-place mark is re-checked against the drafted item before the ask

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

##### Scenario: A rating changes the path
- WHEN a rating change during planning switches the work to a different path
- THEN the rating command immediately prints the re-rendered Phase 2 card for the new path and updates the required plan sections; nothing more is built until any newly required review and owner approval are done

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

## Capability: research

### Changed requirements

#### Requirement: A session that plans reads little of the repository itself (R4)
A session that takes in a request or plans a change hands fact-finding to a research worker and works from the report, and reads by itself only a small, set amount.

##### Scenario: Facts are needed
- WHEN a session that plans needs facts from the repository beyond the limit
- THEN it hands the questions to a research worker and works from the report

##### Scenario: The limit
- WHEN a session that plans reads the repository itself before it hands research on
- THEN it reads only what the request and the records name, up to three files unless the project sets another number

##### Scenario: Research that needs judgment
- WHEN a question can only be answered with the judgment of the session that plans
- THEN that session answers it itself and says why in its note

##### Scenario: Too small to hand on
- WHEN the reading is within the limit and a hand-over would cost more than the reading
- THEN the session reads it itself and no worker is started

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
- THEN the ask gives that item whole (what is wanted, why this is the least that does it, what is not included, and the exact text of any requirement added, changed or removed), the ratings for what starts now (each with its reason) and each action needing the owner's yes that is known; it holds no plan and no tasks, and what a yes does says that the work is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported; for work small enough to do in place it says instead that the session makes the edit itself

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

## Follow-ups taken up
- the-first-look-only-asks-whether-the-req-20261208
- addition-to-the-first-look-follow-up-the-20261208
- the-first-look-takes-one-reason-for-all-20261207
- the-mark-of-work-done-in-place-is-not-ch-20261209
- after-the-first-look-two-outputs-still-n-20261207
- planning-takes-one-of-two-paths-an-optio-20261208
- on-the-simple-path-the-plan-draft-s-task-20261207
- record-submit-checks-a-plan-s-scenario-t-20261208
- at-meaning-the-planning-card-s-route-lis-20261208
- when-the-owner-approves-the-first-item-o-20261209

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-10
- session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
- authority: approve.
- base: 781201562f13a05d3c34860db3270472ef81db2b
- summary: Planning runs in two code-rendered phases driven by ratings
- status: wanted
- note:
