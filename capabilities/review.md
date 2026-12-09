# review

## Requirements

### Requirement: Everything written is checked at least once, and the ledger attests to it (R1)
Every part of a plan and every part of a delivery is checked before it is relied on, and the plan's ledger holds an entry that says so.

#### Scenario: A plan is written
- WHEN the tasks of work beyond the simple path are written
- THEN the plan is reviewed, and the review is recorded in the ledger, before any task is carried out

#### Scenario: A delivery is made
- WHEN the tasks are delivered
- THEN the delivery is checked, and the check is recorded in the ledger, before the owner is asked to accept it, or on the simple path before it is merged

#### Scenario: Tasks on the simple path
- WHEN the tasks of simple work are written
- THEN no separate review of them is made and they are not put to the owner; the check of the delivery reads the result against the item and against them

#### Scenario: Work done in place
- WHEN simple work is done in place by the session that took the request
- THEN its check of the delivery is this: that session runs the look or the command that shows it right and the project's check, the kit compares the change with the test for work done in place, and the change and the results are recorded before the merge; no reviewer is started, and the report shows the owner the change itself

#### Scenario: A correction after a review
- WHEN a plan or a delivery is corrected after a review and the meaning is unchanged
- THEN the planner writes what was corrected on the finding's own line, no separate review entry is written, and the correction is read by the next review of the delivery

#### Scenario: A correction that replaces most of the plan
- WHEN a correction replaces more than half of the approved meaning
- THEN the plan is new: planning starts again in a fresh context, and its review is a first review

#### Scenario: A correction that changes most of the delivery
- WHEN a correction changes again more than half of the delivered lines
- THEN the delivery is reviewed as if for the first time

(plan `simple-work-approved-by-its-item`)

### Requirement: A plan beyond the simple path is reviewed by a fresh reviewer (R2)
A fresh reviewer reviews every plan beyond the simple path, and on an open problem also asks whether a better way exists.

#### Scenario: What every plan review reads
- WHEN a plan is reviewed, at any level
- THEN the reviewer reads together the capabilities the change touches and their requirements, the wanted items, the research and the repository surfaces it lists, the plan's meaning, approved or still to be approved, and the tasks, and the review's record says what was read

#### Scenario: What the review judges
- WHEN a plan is reviewed
- THEN a fresh reviewer judges whether the tasks carry the whole meaning and nothing more, whether the planned tests and documents are sound, whether the plan lists every part of the project the work affects, what the stated risks and assumptions leave out, whether the tasks can deliver the meaning and keep the capabilities' requirements true, and whether the ratings are right

#### Scenario: An open problem
- WHEN the work's openness is rated middle or high
- THEN the reviewer also judges whether the research is enough to support the approach, and whether a better way exists that the plan did not list

#### Scenario: A revised meaning
- WHEN the approved meaning is revised after a plan review, and the owner approves the revision
- THEN the planner checks the revision in its own context against the findings that caused it; a fresh reviewer reviews it again only when more than half of the meaning is replaced, when the revision goes beyond what the findings asked for, or when the owner says so

#### Scenario: The ask for a revised meaning
- WHEN the owner is asked to approve a revised meaning
- THEN the ask says whether a new fresh review will follow, with the planner's recommendation and its reason, and the owner may change that with a word

#### Scenario: A plan corrected before the owner's yes
- WHEN a plan reviewed before the owner approved it is corrected for the review's findings
- THEN the planner checks the correction in its own context, a fresh reviewer reviews it again only when more than half of the plan's meaning is replaced, and the ask to the owner says what the review found and what was corrected

(plan `simple-work-approved-by-its-item`)

### Requirement: Review is in proportion (R3) (removed)
(plan `levels`)

### Requirement: The delivery is checked mechanically, then reviewed against the plan (R4)
Before anyone judges a delivery, a command runs its proofs and compares what changed with what was planned; the review then judges the delivery task by task.

#### Scenario: The mechanical check
- WHEN a delivery review begins
- THEN a command runs each task's proof once, compares the files that changed with the files the plan named, runs the project's check, and writes what it observed into the review's record

#### Scenario: A proof that fails
- WHEN a proof fails
- THEN the check says so against that task, and the review writes a finding

#### Scenario: A proof or a check that runs long
- WHEN a proof or the project's check runs past its expected time
- THEN it is left to finish, the record says how long it took against what was expected, and a follow-up is offered; it is stopped only at a ceiling several times longer, which is recorded as a hang and is a finding

#### Scenario: One check at a time
- WHEN the project's check is to run while another run of it is under way
- THEN it waits its turn and says so, and the wait counts against no time; a project may share its turn with every project on the machine

#### Scenario: A worker's account of a proof
- WHEN a worker's evidence says a proof passed
- THEN it is read as the worker's account, and the command's own run is the proof of record

#### Scenario: A correction is checked again
- WHEN a corrected delivery is checked again
- THEN only the proofs of the corrected tasks, and of tasks whose proof was reworded, are run again; the project's check is run again only when the code has changed

#### Scenario: The project's check runs once
- WHEN the project's check has passed on the code as it stands
- THEN it is not run again at acceptance or at the merge, unless the code or the default branch has changed since

#### Scenario: Who reviews the delivery
- WHEN a delivery is to be reviewed
- THEN the planning session reviews it in its own context; a fresh session reviews it instead when the work's risk is rated high, when the planning session carried out the tasks itself, when the mechanical check raises a doubt, or when the change is too large to read without crowding the planning session's context; work done in place has no tasks and is checked as its own scenario says, with no reviewer

#### Scenario: A reviewed delivery is corrected
- WHEN a delivery that a fresh session has reviewed is corrected
- THEN the planning session checks only what changed since that review, and no second fresh session is started

#### Scenario: What the review judges
- WHEN the delivery is reviewed
- THEN the reviewer judges whether each task is delivered as planned, whether anything unplanned changed, whether the planned tests and documents were made, and whether each scenario is shown by evidence

#### Scenario: The owner overrides who reviews
- WHEN the owner says who is to review a delivery
- THEN that is done, and the owner's words are recorded with the review

(plan `simple-work-approved-by-its-item`)

### Requirement: A fresh reviewer sees the work, not the author's account of it (R5)
A fresh reviewer works in a separate context from whoever wrote the work.

#### Scenario: A review is handed over
- WHEN a review is handed to a fresh reviewer
- THEN the reviewer receives the work, its evidence and the record to fill, and no summary or opinion from the author

(plan `direct-20261205`)

### Requirement: Findings are settled where they are raised (R6)
The planner decides each finding once, on the finding's own line, and the work does not go on while a finding is open.

#### Scenario: A finding is raised
- WHEN a review, a worker or the owner raises a finding
- THEN the planner accepts, narrows or rejects it, and writes the reason on the finding's line

#### Scenario: An open finding
- WHEN a finding is still open
- THEN no approval and no write goes ahead on that plan until it is settled

#### Scenario: A note
- WHEN a finding does not touch the meaning and is harmless if left to the executor
- THEN it is recorded as a note, and the review may still pass

#### Scenario: A finding outside a worker's task
- WHEN a worker finds something wrong outside its own task
- THEN it corrects nothing there and returns the finding to the planner

(plan `direct-20261205`)

### Requirement: A correction goes only as far back as it must (R7)
The planning session settles what each review finding touches, and each correction goes back only to the step that must redo it.

#### Scenario: A finding is written
- WHEN a review writes a finding
- THEN the planning session settles whether it touches the meaning, the tasks or only the delivery, and writes why on the finding's line, saying so when it differs from the reviewer's reading

#### Scenario: A correction within the meaning
- WHEN a finding needs a planning record corrected and the correction leaves the protected meaning unchanged, being an implementation or wording detail
- THEN the planner corrects it, writes why the meaning is unchanged, and the work goes on from the step that raised the finding, with no second review of the plan and no stop for the owner

#### Scenario: A correction that changed the meaning
- WHEN a re-review finds that such a correction did change the protected meaning
- THEN it is a finding, and the owner is asked

#### Scenario: A delivery-only finding
- WHEN a delivery review's finding needs only the delivery corrected
- THEN it goes to the execute step, with no plan review and no stop for the owner, and the fix is made in the planner's context if it is a small, bounded, low-risk edit, otherwise by a worker

#### Scenario: A finding that changes the meaning
- WHEN a finding needs the approved meaning changed
- THEN the planning session stops and asks the owner

(plan `direct-20261206`)

### Requirement: After two rounds of findings the owner is asked (R8)
A change is not sent back for another try a third time without the owner, and the kit refuses it whether or not the agent remembers the rule.

#### Scenario: A third round
- WHEN the change has been sent back twice since the owner last answered on it, and it would be sent back again
- THEN the kit refuses to send the work back until the owner answers
- THEN the planning session shows the owner what keeps failing and why, and asks how to go on

#### Scenario: Every unsupervised retry counts
- WHEN a review of the plan or of the delivery sends the change back with findings, or an action is blocked and the work is tried again
- THEN each is one round, and they count together

#### Scenario: The owner answers
- WHEN the owner answers at a stop on the change, and the answer is recorded with the change
- THEN the count starts again from that answer

#### Scenario: Owner words recorded for another reason
- WHEN words of the owner are recorded with the change for another reason than an answer at a stop
- THEN the count does not start again

#### Scenario: No separate counter
- WHEN the kit needs the count
- THEN it reads it from the change's own records, and keeps no count of its own

(plan `direct-20261206`)

### Requirement: The delivery check shows what the tests cost (R9)
The delivery check reports the project's check time and each test file over its limit, and a new or changed test file over its limit is settled at review.

#### Scenario: Each file is timed
- WHEN the project's check runs at a delivery and the project's test runner reports each file's time
- THEN the record gives each file over its limit with its time, and the check's time against the project's target

#### Scenario: The change's cost is shown
- WHEN the owner is asked to accept a change or is given the report of simple work
- THEN the text shows the check's time and how many seconds the change added or saved against the default branch

#### Scenario: A new test file over its limit
- WHEN a test file the change added or changed is over its limit
- THEN it is a finding of the delivery review, settled by trimming it or by the owner allowing it

#### Scenario: An old file over its limit
- WHEN a file the change did not touch is over its limit
- THEN the change is not held for it, and a follow-up is offered naming the file and its time

#### Scenario: No times reported
- WHEN the project's test runner gives no time per file, or the project sets no limit
- THEN the check's whole time is reported against its expected time, as today

(plan `small-tests-by-default`)

### Requirement: The testing standard binds at review (R10)
The testing standard says which of its paragraphs bind, and a planned, new or changed test that breaks one is a finding of the review that reads it.

#### Scenario: A test breaks the standard
- WHEN the plan review or the delivery review finds a planned, new or changed test that breaks a paragraph the testing standard marks as binding
- THEN it is a finding, settled as any other, naming the test and the paragraph

#### Scenario: The project's level adds its rules
- WHEN the project's settings name its level
- THEN the base rules and the rules of that level and those below it bind, and no higher level's

#### Scenario: A move up is recommended
- WHEN the everyday run is over the figure for the project's level (the Start figure at Start, the project's target above it) in three recorded changes in a row
- THEN the text the owner is shown recommends moving up a level, with the times, and a follow-up is offered once, not again while it is open

#### Scenario: Simple work's tests are checked too
- WHEN simple work adds or changes a test
- THEN its delivery review checks the test against the testing standard's binding paragraphs

(plan `small-tests-by-default`)
