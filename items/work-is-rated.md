# The process a piece of work gets follows three ratings

## Why
Work today is either "governed", carrying every stop and review even when little is at stake, or "direct", which leaves no record and runs out of the owner's sight. Which of the two a piece of work gets is decided by habit, and how hard it is reviewed and researched by a separate guess each time.

## Contributes to
- proportion: gives the kit its one way of rating work and says what the ratings decide.
- authority: direct work becomes the simple path inside the kit, so all directed work is rated and recorded.
- review: a plan is reviewed because of its ratings, not at a level chosen apart; simple work has no plan review.
- research: the repository and the project's own evidence are always covered in full; anything beyond follows the ratings.
- owner-approvals: the owner is asked once before anything is built, after the plan's review, and earlier only when what is wanted is not settled.
- completion: simple work is merged on the yes to its one ask and ends with a report.
- Objective: Cost and the owner's time: simple work carries no step that finds nothing, and the owner approves a plan once, after its review. Outcome: care goes where a mistake would cost most.

## What changes
- Every piece of work is rated low, middle or high for risk (can it be undone, would we know at once, who and what is affected), uncertainty (how much is still to be decided) and reach (how many parts in use it touches that depend on each other). You see the ratings and their reasons in the first ask.
- Work that is low on risk and uncertainty, and low or middle on reach, takes the simple path: one ask with what is wanted and the tasks, no plan review, a check of the result, and a report at the end. This replaces direct work, and it leaves a record: your words, the ratings, the parts affected, the tasks, the evidence, the check and the cost.
- All other work has its plan reviewed by a fresh reviewer before you are asked. You approve what is wanted and the reviewed plan in one ask, and accept the change at the end. You are asked earlier only when what is wanted needs settling first.
- The affected parts of the repository are always found and listed, and the evidence the project already holds (logs, measurements, check results) is always read. Outside sources and new experiments are used only when both uncertainty and risk are middle or high.
- The agent raises a rating when a fact calls for it and tells you; only you lower one. The agent is shown only the steps and record sections that the ratings call for.

## You will see
- The first ask about any work shows three ratings with a line of reason each, and the path it will take.
- A simple piece of work goes from your one yes to a report, with its worker visible and its cost counted, and no plan review or acceptance ask in between.
- For other work, the first ask for approval already holds what the plan's review found.

## Not included
- Which model each role runs on: the item `profiles-follow-the-ratings`.
- A yes for particular risky actions (deleting, publishing, writing into another project, host actions): kept as the follow-up on risky effects.
- Work whose result a person reads or uses, and its proof: kept as a follow-up.
- The strategy layer and the self-improvement loop.
- How many tests a project runs for a change.

## Depends on
none

## Capability: proportion
### Added requirements
#### Requirement: Work is rated for risk, uncertainty and reach before it is planned
Every piece of work is rated low, middle or high on three factors by the session that works out with the owner what is wanted, and the owner sees the ratings with their reasons in the first ask.

##### Scenario: Risk
- WHEN risk is rated
- THEN three questions are answered: can the work be undone, would a mistake be noticed at once, and who and what is affected if it is wrong; the worst answer is the rating

##### Scenario: A guard or a rule
- WHEN the work changes a check, a guard, a requirement or a rule
- THEN its risk is at least middle

##### Scenario: Harm that cannot be undone or falls outside the project
- WHEN the work cannot be undone, or a mistake in it would affect other people, other projects, live data, money or anything published
- THEN its risk is high

##### Scenario: Uncertainty
- WHEN uncertainty is rated
- THEN it is low when there is one obvious way to do the work, middle when real choices remain, and high when the ground is new to the project or the work is wording that carries meaning, such as a requirement, a rule or a strategy

##### Scenario: Reach
- WHEN reach is rated
- THEN it counts the parts of the project the work touches that are in use and depend on each other: low for one part, middle for a few or for one part that others depend on, high for many or for a part that everything uses; removing what nothing uses adds no reach

##### Scenario: Who rates
- WHEN work is rated
- THEN the session that works out with the owner what is wanted rates it, never the worker that will carry it out

##### Scenario: The first ask
- WHEN the owner is first asked about a piece of work
- THEN the ask shows the three ratings, each with one line of reason, and the path the work will take

#### Requirement: A rating follows the facts
The agent raises a rating when a fact calls for it, and a rating is lowered only with the owner's yes.

##### Scenario: After the repository is explored
- WHEN the parts the work affects have been listed
- THEN reach is rated again from that list

##### Scenario: After what is wanted is settled
- WHEN the owner is asked to settle what is wanted
- THEN the ask shows the uncertainty of what is left to decide, and the owner's yes covers that rating

##### Scenario: A new fact
- WHEN a fact shows that a rating is too low
- THEN the agent raises it and records why, the steps the higher rating calls for are done before the work goes on, and the owner is told at the next ask or report

##### Scenario: A rating that looks too high
- WHEN the agent finds a rating too high
- THEN it says so and why, and the rating stays until the owner lowers it

##### Scenario: Cost alone
- WHEN the only reason for a lower rating is that the work would be cheaper
- THEN the rating stays as it is

##### Scenario: The owner sets a rating
- WHEN the owner says to raise or lower a rating
- THEN it is changed at once, the owner's words are recorded with it, and nothing already approved is approved again

#### Requirement: The ratings decide which steps are done
Which steps a piece of work goes through, how far its research goes and where the owner is asked follow from its ratings.

##### Scenario: Simple work
- WHEN risk and uncertainty are rated low and reach is rated low or middle
- THEN the work takes the simple path: one ask that holds what is wanted and the tasks, no review of the plan, a check of the delivery, and a report at the end

##### Scenario: Other work
- WHEN any rating is higher than the simple path allows
- THEN the plan is reviewed by a fresh reviewer before the owner is asked to approve it, and the owner accepts the change at the end

##### Scenario: Nothing is built before a yes
- WHEN work is on either path
- THEN nothing is built before the owner's yes to what is wanted and to how it will be built

##### Scenario: Research beyond the repository
- WHEN research is planned
- THEN the lower of the ratings for uncertainty and risk decides it: at low, none; at middle, a short look for established practice; at high, the alternatives are compared from outside sources, or new evidence is gathered

##### Scenario: A rating rises on the simple path
- WHEN a rating rises so that the work no longer fits the simple path
- THEN the work leaves it: the plan is reviewed and put to the owner before anything more is built

#### Requirement: Every path leaves the same trace
On either path the records hold the owner's words, the ratings, the parts affected, the tasks, the evidence, the check of the delivery and the cost, and nothing the ratings do not call for.

##### Scenario: The record of simple work
- WHEN work is done on the simple path
- THEN its record holds those seven things and no other section

##### Scenario: A step that is not due
- WHEN the ratings do not call for a step, such as research beyond the repository, a comparison of alternatives or a review of the plan
- THEN the agent is not shown that step, and no record carries a section for it

##### Scenario: What a record must hold
- WHEN an action's record is checked before the action may go on
- THEN it is checked against the sections the work's ratings call for: every one of those must be answered, and no other is asked for

##### Scenario: A worker on the simple path
- WHEN a task of simple work is handed to a worker
- THEN the worker is started through the kit, as on the other path: the owner can see its session, named by its role, and its cost is measured

## Capability: authority
### Changed requirements
#### Requirement: All work the owner directs goes through the kit (R4)
Every piece of work the owner directs is rated and takes the path its ratings give; none is done outside the kit.

##### Scenario: Work that changes what the project must do
- WHEN a request would change the project's requirements, behaviour, architecture, policies or workflow rules
- THEN it begins with planning, which works out with the owner what is wanted

##### Scenario: The owner names the path
- WHEN the owner says that a piece of work is to take the simple path
- THEN it does, for the scope the owner named and no further, and the owner's words are recorded with its ratings

##### Scenario: Simple work would make a requirement untrue
- WHEN work on the simple path turns out to make one of a capability's requirements untrue
- THEN the agent stops, says so, and the work goes on only with the owner's yes to the edit of that requirement

##### Scenario: Urgency or small size
- WHEN work is urgent or small
- THEN it is still rated, and neither urgency nor size lowers a rating

##### Scenario: No direction from the owner
- WHEN a session has no direction from the owner
- THEN it writes nothing

## Capability: review
### Changed requirements
#### Requirement: Everything written is checked at least once, and the ledger attests to it (R1)
Every part of a plan and every part of a delivery is checked before it is relied on, and the plan's ledger holds an entry that says so.

##### Scenario: A plan is written
- WHEN a plan is written for work beyond the simple path
- THEN the plan is reviewed, and the review is recorded in the ledger, before the owner is asked to approve it and before any task is carried out

##### Scenario: A delivery is made
- WHEN the tasks are delivered
- THEN the delivery is checked, and the check is recorded in the ledger, before the owner is asked to accept it, or on the simple path before it is merged

##### Scenario: Tasks on the simple path
- WHEN the tasks of simple work are written
- THEN no separate review of them is made; the owner sees them in the one ask, and the check of the delivery reads the result against them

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
A fresh reviewer reviews every plan beyond the simple path, and asks more of it when its uncertainty is high.

##### Scenario: What every plan review reads
- WHEN a plan is reviewed, at any level
- THEN the reviewer reads together the capabilities the change touches and their requirements, the wanted items, the research and the repository surfaces it lists, the approved meaning and the tasks, and the review's record says what was read

##### Scenario: What the review judges
- WHEN a plan is reviewed
- THEN a fresh reviewer judges whether the tasks carry the whole meaning and nothing more, whether the planned tests and documents are sound, whether the plan lists every part of the project the work affects, what the stated risks and assumptions leave out, whether the tasks can deliver the meaning and keep the capabilities' requirements true, and whether the ratings are right

##### Scenario: High uncertainty
- WHEN the work's uncertainty is rated high
- THEN the reviewer also judges whether the research is enough to support the approach, and whether a better way exists that the plan did not list

##### Scenario: A revised meaning
- WHEN the meaning is revised after a plan review
- THEN the planner checks the revision in its own context against the findings that caused it; a fresh reviewer reviews it again only when more than half of the meaning is replaced, when the revision goes beyond what the findings asked for, or when the owner says so

##### Scenario: The ask for a revised meaning
- WHEN the owner is asked to approve a meaning that was revised after they approved it
- THEN the ask says whether a new fresh review will follow, with the planner's recommendation and its reason, and the owner may change that with a word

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
- THEN the planning session reviews it in its own context; a fresh session reviews it instead when the work's risk is rated high, when the planning session carried out the tasks itself, when the mechanical check raises a doubt, or when the change is too large to read without crowding the planning session's context

##### Scenario: A reviewed delivery is corrected
- WHEN a delivery that a fresh session has reviewed is corrected
- THEN the planning session checks only what changed since that review, and no second fresh session is started

##### Scenario: What the review judges
- WHEN the delivery is reviewed
- THEN the reviewer judges whether each task is delivered as planned, whether anything unplanned changed, whether the planned tests and documents were made, and whether each scenario is shown by evidence

##### Scenario: The owner overrides who reviews
- WHEN the owner says who is to review a delivery
- THEN that is done, and the owner's words are recorded with the review

### Removed requirements
#### Requirement: Review is in proportion (R3)
Because how hard a plan is reviewed now follows the work's ratings, and how a rating is raised, lowered or set by the owner is said once, in proportion.

## Capability: research
### Changed requirements
#### Requirement: Research is in proportion to the task (R3)
The repository and the evidence the project already holds are always covered in full; research goes beyond them only as far as the work's ratings call for.

##### Scenario: The parts affected
- WHEN work is planned, on any path
- THEN every part of the repository the work affects is found and listed before the tasks are written, and the list is kept with the plan

##### Scenario: Evidence the project holds
- WHEN the project already holds evidence that bears on the work, such as session logs, measurements, results of its checks and its own records
- THEN that evidence is read as part of covering the repository

##### Scenario: Simple work
- WHEN work is on the simple path
- THEN the list of affected parts, with what was read, is all the research it records

##### Scenario: Beyond the repository
- WHEN the work's ratings call for outside sources or for new evidence
- THEN research reports the established practice or the options it found, with its sources, and what each new piece of evidence showed

## Capability: owner-approvals
### Changed requirements
#### Requirement: An approval is a plain summary (R1)
Every approval planning asks of the owner is a plain summary under plain headings, composed by the command from the records, and the summary is what is recorded as approved.

##### Scenario: An intent to approve
- WHEN the owner is asked to approve an intent
- THEN the command composes the ask from the items: for each item a block headed with its number and title, giving its capability marked new or existing, what it depends on, its Why, What changes and Not included; and last, what a yes does: the items recorded, their order and the recommendation of what comes next

##### Scenario: A new capability
- WHEN the intent proposes a new capability
- THEN it is explained once, before the items, with what it is

##### Scenario: A meaning to approve
- WHEN the owner is asked to approve a meaning
- THEN the ask gives the plan's summary bullets, what changes where, the simpler alternatives considered, the risks and assumptions, the work's three ratings and what they decide, and what the plan's review found, and ends with what a yes does

##### Scenario: What is wanted asked together with its plan
- WHEN what is wanted is asked together with its plan
- THEN the item comes first, then how it will be built, then what a yes does, once, at the end

##### Scenario: No record names in the ask
- WHEN the ask is printed
- THEN it holds no record file names and no section names such as "Executive summary"

##### Scenario: A summary written by hand
- WHEN the agent has written its own text where the summary goes
- THEN the command replaces it with the composed text, and that is what the check prints and the approval records as shown

##### Scenario: The full text is not shown
- WHEN the owner is not shown the full record text
- THEN the summary is recorded with the approval; the owner may ask to see the full text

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
- THEN the intent is recorded and planning carries on to the meaning in the same session, with no second start

##### Scenario: What is wanted and the plan are both clear
- WHEN what is wanted and how it will be built are both clear
- THEN they are approved in one stop

#### Requirement: The owner is stopped only to settle what is wanted, to approve and to accept (R8)
Work stops for the owner to approve it before anything is built and to accept it at the end, before that only when what is wanted is not yet settled, and at no other point unless only the owner can settle it.

##### Scenario: Simple work
- WHEN work on the simple path runs from request to merge
- THEN the owner is asked once, before anything is built, and is given a report at the end

##### Scenario: A change with nothing unusual
- WHEN work beyond the simple path runs from request to merge, what is wanted was clear from the start, and no finding touches what the owner approved
- THEN the owner is asked twice: once to approve what is wanted together with its reviewed plan, and once to accept the change

##### Scenario: What is wanted is not yet settled
- WHEN what is wanted is not clear at the start
- THEN the owner is asked first to settle it, and the plan is put to them once it has been reviewed

##### Scenario: What is wanted is worked out in conversation
- WHEN planning works out what is wanted
- THEN the agent may talk it through with the owner for as long as it takes, and the result is approved once, at the end

##### Scenario: Several things to ask in one action
- WHEN an action needs more than one answer from the owner
- THEN the agent works out all of them first and asks them in one stop, each with its own recommendation, and a yes is taken only for the decision it answers

##### Scenario: A question the agent can settle
- WHEN a question's answer would not change the outcome, or the repository answers it
- THEN the owner is not asked

##### Scenario: A question only the owner can answer
- WHEN the work cannot go on truthfully without something only the owner knows or decides
- THEN the agent stops and asks that one question

## Capability: completion
### Changed requirements
#### Requirement: A change reaches the default branch only on the owner's yes (R1)
Nothing of a change is merged into the default branch without the owner's yes: their acceptance, or on the simple path their yes to its one ask.

##### Scenario: The owner accepts
- WHEN the owner accepts the change
- THEN the change is merged into the default branch only if the project's check has passed on the code being merged

##### Scenario: A change is withdrawn
- WHEN the owner withdraws a change
- THEN its drafts, and its branch when nothing was built on it, are removed, and the withdrawal is recorded with the owner's words

##### Scenario: Simple work is finished
- WHEN work on the simple path is delivered, the check of the delivery has no open finding and the project's check has passed on the code being merged
- THEN it is merged on the owner's yes to its one ask, and the owner is given a report of what was done, what the check found and what it cost

##### Scenario: Simple work with a finding left
- WHEN the check of simple work leaves a finding the agent cannot settle within what the owner approved
- THEN nothing is merged, and the owner is asked

## Follow-ups taken up
- two-tracks-in-one-framework-governed-wor-20261206
- direct-work-and-strategy-work-start-thei-20261206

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
- summary: The process a piece of work gets follows three ratings: risk, uncertainty and reach.
- status: wanted
- note:
