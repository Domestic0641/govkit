# review

## Requirements

### Requirement: Everything written is checked at least once, and the ledger attests to it (R1)
Every plan and delivery that Gate 3 or Gate 6 requires to be reviewed is checked before it is relied on, and the ledger or gate trailer attests to it.

#### Scenario: Gate 3 plan review
- WHEN Gate 3 returns `isolated`
- THEN an isolated reviewer reviews the plan, and the review is recorded, before any task is carried out

#### Scenario: Gate 6 delivery review
- WHEN tasks are delivered
- THEN `deliver-check` runs and Gate 6 runs any required `same-context` or `isolated` review before Gate 7 completion

#### Scenario: Gate 3 returns none
- WHEN Gate 3 returns `none`
- THEN no plan review is run and Gate 6 checks the delivery against `change.md`

#### Scenario: Gate 6 returns none
- WHEN Gate 6 returns `none` for a small, low-risk, clean in-context edit
- THEN `deliver-check` and its proof results are recorded before Gate 7 and no separate reviewer is started

#### Scenario: A correction after a review
- WHEN a plan or a delivery is corrected after a review and the meaning is unchanged
- THEN the planner writes what was corrected on the finding's own line, no separate review entry is written, and the correction is read by the next review of the delivery

#### Scenario: A correction that replaces most of the plan
- WHEN a correction replaces more than half of the approved meaning
- THEN the plan is new: planning starts again in a fresh context, and its review is a first review

#### Scenario: A correction that changes most of the delivery
- WHEN a correction changes again more than half of the delivered lines
- THEN the delivery is reviewed as if for the first time

(plan `mechanical-gates-and-advance`)

### Requirement: A plan beyond the simple path is reviewed by a fresh reviewer (R2)
A fresh reviewer reviews every plan beyond the simple path, and on an open problem also asks whether a better way exists.

#### Scenario: What every plan review reads
- WHEN a plan is reviewed, at any level
- THEN the reviewer reads together the capabilities the change touches and their requirements, the wanted items, the research and the repository surfaces it lists, the plan's meaning, approved or still to be approved, and the tasks, and records the review in an exception-only entry (`Checked`, `Judgment`, `Findings`)

#### Scenario: What the review judges
- WHEN a plan is reviewed
- THEN a fresh reviewer judges whether the tasks carry the whole meaning and nothing more, whether the planned tests and documents are sound, whether the plan lists every part of the project the work affects, what the stated risks and assumptions leave out, whether the tasks can deliver the meaning and keep the capabilities' requirements true, and whether the ratings are right, stating the verdict in `Judgment` and writing detail only for exceptions or findings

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

#### Scenario: Review level raised after an earlier independent review
- WHEN an earlier independent plan review ran at a lower level (such as `review`) and the plan's current ratings require a higher level (such as `challenge`)
- THEN the next plan review requires a full fresh reviewer at the higher level rather than an in-context or bounded re-review

#### Scenario: First approval after a pre-approval review changed the meaning
- WHEN a plan was reviewed before owner approval, its meaning changed after that review, and the owner then approves the meaning for the first time
- THEN the next plan review requires a fresh reviewer unless the approval explicitly authorizes an in-context re-check

#### Scenario: No unnecessary isolated plan review hand-over
- WHEN a plan review does not require a fresh reviewer
- THEN handing the plan review to an isolated reviewer is refused with guidance to re-review in context, unless the owner explicitly requested a fresh reviewer

(plan `plan-review-freshness-and-ratchet`)

### Requirement: Review is in proportion (R3) (removed)
(plan `levels`)

### Requirement: The delivery passes only after mechanical checks and review against the plan (R4)
The review judges the delivery task by task using independently checked evidence before giving a verdict.

#### Scenario: The mechanical check
- WHEN a delivery review begins
- THEN a command checks each required proof once unless valid evidence is reused, compares the files that changed with the files the plan named, runs the project's check, and writes what it observed into the review's record without duplicating full research reports or redundant proof prose in the packet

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
- THEN it is read as the worker's account, and the independent check is the proof of record

#### Scenario: A correction is checked again
- WHEN a corrected delivery is checked again
- THEN only corrected, reworded or invalidated proofs are checked again; repeat the project check only when its inputs have changed or its result is invalid

#### Scenario: The project's check runs once
- WHEN the project's check has passed on the code as it stands
- THEN it is not run again at acceptance or at the merge, unless relevant inputs including code or the default branch have changed since

#### Scenario: Who reviews the delivery
- WHEN a delivery is checked at Gate 6
- THEN `deliver-check` runs first; Gate 6 requires an `isolated` fresh reviewer when risk is high, `deliver-check` raises flags, a protected spec/policy surface (`capabilities/`, `govkit/cards/`, `govkit/rules/`, `govkit/config/gates.yaml`, `govkit.yaml`) is touched, or the diff exceeds threshold (`>50` lines or `>2` files for in-context edits; `>150` lines or `>5` files for worker/loop deliveries); `same-context` review runs only when an isolated worker or loop wrote the code within threshold; and `none` is permitted only for small (`<=50` lines and `<=2` files), low-risk, non-protected in-context edits with clean `deliver-check` and affirmative current proof of every scenario and intent fit

#### Scenario: A reviewed delivery is corrected
- WHEN a delivery that a fresh session has reviewed is corrected
- THEN the planning session checks what changed and all conclusions it could invalidate, and no second fresh session is started

#### Scenario: What the review judges
- WHEN the delivery is reviewed
- THEN the reviewer judges whether each task is delivered as planned, whether anything unplanned changed, whether the planned tests and documents were made, and whether each scenario is shown by evidence, recording an exception-only entry (`Checked`, `Judgment`, `Findings`)

#### Scenario: The owner overrides who reviews
- WHEN the owner says who is to review a delivery
- THEN that is done, and the owner's words are recorded with the review

#### Scenario: All failures remain visible
- WHEN a check reports ten failures across four files, including early failures in either supported test format
- THEN all ten remain individually retrievable with file and diagnostics despite summary limits, and incomplete, truncated or unrecognised output is identified rather than presented as complete

#### Scenario: A proof states an expected result
- WHEN evidence includes observations, quoted examples or commands with explicit exit and output expectations
- THEN only commands are run, observations need independent verification, each result names the right task and tests, and ambiguous or unexpected results cannot pass, including for older proofs

#### Scenario: Review overlaps a check
- WHEN independent reading can begin while checks run
- THEN the reviewer may read but no verdict is given before all required current results and doubts are available and the required reviewer is confirmed

#### Scenario: Trustworthy cumulative checks
- WHEN a correction is assessed
- THEN compare the full delivery and the correction against their respective baselines, retaining attributable judgments only while their inputs hold; recheck affected conclusions and explain any reopening with new evidence
- THEN use trusted default project settings, never a branch's weaker substitute, and reuse matching results across stages only for the same relevant code, base, checks, proofs and settings; stale or uncertain results cannot pass
- THEN distinguish actual deviations from explanatory wording and judge the complete outcome against the approval

(plan `mechanical-gates-and-advance`)

### Requirement: A fresh reviewer sees the work, not the author's account of it (R5)
A fresh reviewer works in a separate context from whoever wrote the work.

#### Scenario: A review is handed over
- WHEN a review is handed to a fresh reviewer
- THEN the reviewer receives the work, its evidence and the record to fill, and no summary or opinion from the author

#### Scenario: A bounded review receives its authority
- WHEN a reviewer receives a limited first or repeat review packet
- THEN the actual recorded approval, applicable project rules, all cited research and relevant prior findings and evidence are accessible without relying on the author's account

(plan `delivery-convergence`)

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

#### Scenario: Grouped remediation task for delivery findings
- WHEN a delivery review raises one or more delivery findings across completed tasks
- THEN the planner dispatches the coordinated fixes as one new remediation task with per-finding traceability and independent proof rather than reopening the completed original tasks

#### Scenario: A finding that changes the meaning
- WHEN a finding needs the approved meaning changed
- THEN the planning session stops and asks the owner

#### Scenario: Related symptoms appear
- WHEN a delivery needs correction
- THEN before execution assess the complete available set and related assumptions together, distinguish demonstrated failures from possible cases, separate product, fixture, verification and unrelated causes and coordinate in-scope repairs without weakening assertions or merging individual settlements

#### Scenario: No implementation remains
- WHEN settlement needs only an owner decision or evidence and no work remains to execute
- THEN obtain required decisions and verify the evidence directly at the affected review without a token execution, bypassing no outstanding work or approval

(plan `loop-correctness-and-recovery`)

### Requirement: After two rounds of findings the owner is asked (R8)
A change is not sent back for another try a third time without the owner, and the kit refuses it whether or not the agent remembers the rule.

#### Scenario: A third round
- WHEN the change has been sent back twice in the same active cycle (or twice on the same task during execution) since the owner last answered on it, and it would be sent back again
- THEN the kit refuses to send the work back until the owner answers
- THEN the planning session shows the owner what keeps failing and why, and asks how to go on

#### Scenario: Every unsupervised retry counts
- WHEN plan-review findings, delivery-review findings, or execution blocks/replans send the work back
- THEN plan-review failure rounds, delivery-review failure rounds, and execution recovery rounds are each counted separately from the owner's last answer at a stop (so a first delivery review is round 1), and any cycle reaching a third unsupervised retry stops for the owner

#### Scenario: Execution round count resets on task completion or phase advance
- WHEN a task that blocked once succeeds and execution moves on to a new task, or when execution finishes and the change advances into review
- THEN the execution recovery round counter resets so an earlier resolved task block does not trigger an owner stop on a later unrelated task
- THEN passing task evidence committed alongside a later task's block retains its passing outcome and is not counted as a blocked round

#### Scenario: The owner answers
- WHEN the owner answers at a stop on the change, and the answer is recorded with the change
- THEN the count starts again from that answer

#### Scenario: Owner words recorded for another reason
- WHEN words of the owner are recorded with the change for another reason than an answer at a stop
- THEN the count does not start again

#### Scenario: No separate counter
- WHEN the kit needs the count
- THEN it reads it from the change's own records, and keeps no count of its own

#### Scenario: Consecutive execution retries
- WHEN successive execution findings or blocks recur on the same task without completing it or advancing phase
- THEN each distinct retry cycle on that task counts once toward the stop, and duplicate reports of one attempt do not count twice

#### Scenario: Progress survives an answer
- WHEN another correction is proposed after the first
- THEN show what changed, what recurred and why the earlier correction fell short, retaining that history across answers and restarts
- THEN before a third correction or any stalled repeat require a recorded cause assessment and a changed recovery approach or stop for direction; an answer resets only the applicable owner counter

(plan `loop-correctness-and-recovery`)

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
- THEN unless covered by a valid allowance it is a finding of the delivery review, settled by trimming it or by the owner allowing it

#### Scenario: An old file over its limit
- WHEN a file the change did not touch is over its limit
- THEN the change is not held for it, and a follow-up is offered naming the file and its time

#### Scenario: No times reported
- WHEN the project's test runner gives no time per file, or the project sets no limit
- THEN the check's whole time is reported against its expected time, as today

#### Scenario: An allowance is still valid
- WHEN the owner allows a named file a stated timing range for this change or explicitly across changes
- THEN report measurements within that scope without a repeated finding, but require fresh settlement for an uncovered overrun, expiry or material regression; never excuse functional failure or a hang

#### Scenario: Measurements are not comparable
- WHEN comparing with the trusted default baseline or deciding an allowance under differing load
- THEN show contention and uncertainty, use comparable evidence or disclose its absence without guessing a range or rerunning a failure to obtain a pass
- THEN consolidate repeated whole-check warnings for the same cause with their measurements rather than offering duplicate work

(plan `delivery-convergence`)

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

### Requirement: Code and tests follow the code-design and test-separation standard (R11)
Plan and delivery reviews check that new and changed code keeps one owner per boundary with pure decisions separated from I/O, and that tests assert only the contract they own.

#### Scenario: Duplicated boundary or mixed concerns
- WHEN a plan or delivery introduces a second owner for an existing state, format, or decision boundary, or mixes new decision logic directly into I/O code without a stated reason
- THEN the review raises it as a finding to settle before proceeding

#### Scenario: Integration test pins another module's prose or layout
- WHEN a new or changed integration test asserts exact prose or incidental formatting owned by another module rather than its own workflow contract
- THEN the review raises it as a finding so the assertion is narrowed to the test's own contract

(plan `code-design-and-test-separation-standard`)
