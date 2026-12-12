# Resolve related failures together and avoid needless delivery retries

## Why
Repeated reviews uncovered failures one at a time, reopened timing decisions and sent unchanged work back for execution. Completion then caught a problem a passed review had missed.

## Contributes to
- review: Judge corrections against complete evidence and stop unproductive retries.
- completion: Detect predictable refusals before asking for acceptance.
- sessions: Keep long checks visible and recover their results without owner intervention.
- Objective: Cost and owner's time fall without giving up independent checks or the intended outcome; recurring causes guide improvement.

## What changes
- Show all reported failures together, distinguish observation from commands and diagnose related causes before fixing them.
- Carry forward valid evidence and approvals, explain reopened issues and skip execution when only a decision or evidence is missing.
- Count every real retry, show progress across owner answers and require a different recovery approach when work stalls.
- Separate ordinary timing variation within explicit owner allowances from regressions and catch predictable completion problems before review passes.
- Let long checks run in the background with visible progress and automatic return, without passing unfinished or stale work.

## Why this is the least
These decisions use the same evidence from first failure through acceptance. Fixing reporting alone still lets late checks, timing variation or a lost result restart the cycle.

## You will see
- A replay of the completed-session case shows related failures together, counts consecutive retries and catches duplicate requirement edits before a pass.
- An allowed timing change needs no new execution; a genuine regression or stale result still stops delivery.
- A long check shows its status and returns without prompting, even after recovery.

## Not included
- Automating worker retries, splitting tasks, rewriting slow tests, changing current budgets or reorganising the general follow-up queue.
- Relaxing approval, independent review, functional checks or final merge safeguards.

## Depends on
none

## Capability: review
### Changed requirements
#### Requirement: The delivery passes only after mechanical checks and review against the plan (R4)
The review judges the delivery task by task using independently checked evidence before giving a verdict.

##### Scenario: The mechanical check
- WHEN a delivery review begins
- THEN a command checks each required proof once unless valid evidence is reused, compares the files that changed with the files the plan named, runs the project's check, and writes what it observed into the review's record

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
- THEN it is read as the worker's account, and the independent check is the proof of record

##### Scenario: A correction is checked again
- WHEN a corrected delivery is checked again
- THEN only corrected, reworded or invalidated proofs are checked again; repeat the project check only when its inputs have changed or its result is invalid

##### Scenario: The project's check runs once
- WHEN the project's check has passed on the code as it stands
- THEN it is not run again at acceptance or at the merge, unless relevant inputs including code or the default branch have changed since

##### Scenario: Who reviews the delivery
- WHEN a delivery is to be reviewed
- THEN the planning session reviews it in its own context; a fresh session reviews it instead when the work's risk is rated high, when the planning session carried out the tasks itself, when the mechanical check raises a doubt, or when the change is too large to read without crowding the planning session's context; work done in place has no tasks and is checked as its own scenario says, with no reviewer

##### Scenario: A reviewed delivery is corrected
- WHEN a delivery that a fresh session has reviewed is corrected
- THEN the planning session checks what changed and all conclusions it could invalidate, and no second fresh session is started

##### Scenario: What the review judges
- WHEN the delivery is reviewed
- THEN the reviewer judges whether each task is delivered as planned, whether anything unplanned changed, whether the planned tests and documents were made, and whether each scenario is shown by evidence

##### Scenario: The owner overrides who reviews
- WHEN the owner says who is to review a delivery
- THEN that is done, and the owner's words are recorded with the review

##### Scenario: All failures remain visible
- WHEN a check reports ten failures across four files, including early failures in either supported test format
- THEN all ten remain individually retrievable with file and diagnostics despite summary limits, and incomplete, truncated or unrecognised output is identified rather than presented as complete

##### Scenario: A proof states an expected result
- WHEN evidence includes observations, quoted examples or commands with explicit exit and output expectations
- THEN only commands are run, observations need independent verification, each result names the right task and tests, and ambiguous or unexpected results cannot pass, including for older proofs

##### Scenario: Review overlaps a check
- WHEN independent reading can begin while checks run
- THEN the reviewer may read but no verdict is given before all required current results and doubts are available and the required reviewer is confirmed

##### Scenario: Trustworthy cumulative checks
- WHEN a correction is assessed
- THEN compare the full delivery and the correction against their respective baselines, retaining attributable judgments only while their inputs hold; recheck affected conclusions and explain any reopening with new evidence
- THEN use trusted default project settings, never a branch's weaker substitute, and reuse matching results across stages only for the same relevant code, base, checks, proofs and settings; stale or uncertain results cannot pass
- THEN distinguish actual deviations from explanatory wording and judge the complete outcome against the approval

#### Requirement: A fresh reviewer sees the work, not the author's account of it (R5)
A fresh reviewer works in a separate context from whoever wrote the work.

##### Scenario: A review is handed over
- WHEN a review is handed to a fresh reviewer
- THEN the reviewer receives the work, its evidence and the record to fill, and no summary or opinion from the author

##### Scenario: A bounded review receives its authority
- WHEN a reviewer receives a limited first or repeat review packet
- THEN the actual recorded approval, applicable project rules, all cited research and relevant prior findings and evidence are accessible without relying on the author's account

#### Requirement: A correction goes only as far back as it must (R7)
The planning session settles what each review finding touches, and each correction goes back only to the step that must redo it.

##### Scenario: A finding is written
- WHEN a review writes a finding
- THEN the planning session settles whether it touches the meaning, the tasks or only the delivery, and writes why on the finding's line, saying so when it differs from the reviewer's reading

##### Scenario: A correction within the meaning
- WHEN a finding needs a planning record corrected and the correction leaves the protected meaning unchanged, being an implementation or wording detail
- THEN the planner corrects it, writes why the meaning is unchanged, and the work goes on from the step that raised the finding, with no second review of the plan and no stop for the owner

##### Scenario: A correction that changed the meaning
- WHEN a re-review finds that such a correction did change the protected meaning
- THEN it is a finding, and the owner is asked

##### Scenario: A delivery-only finding
- WHEN a delivery review's finding needs only the delivery corrected
- THEN it goes to the execute step, with no plan review and no stop for the owner, and the fix is made in the planner's context if it is a small, bounded, low-risk edit, otherwise by a worker

##### Scenario: A finding that changes the meaning
- WHEN a finding needs the approved meaning changed
- THEN the planning session stops and asks the owner

##### Scenario: Related symptoms appear
- WHEN a delivery needs correction
- THEN before execution assess the complete available set and related assumptions together, distinguish demonstrated failures from possible cases, separate product, fixture, verification and unrelated causes and coordinate in-scope repairs without weakening assertions or merging individual settlements

##### Scenario: No implementation remains
- WHEN settlement needs only an owner decision or evidence and no work remains to execute
- THEN obtain required decisions and verify the evidence directly at the affected review without a token execution, bypassing no outstanding work or approval

#### Requirement: After two rounds of findings the owner is asked (R8)
A change is not sent back for another try a third time without the owner, and the kit refuses it whether or not the agent remembers the rule.

##### Scenario: A third round
- WHEN the change has been sent back twice since the owner last answered on it, and it would be sent back again
- THEN the kit refuses to send the work back until the owner answers
- THEN the planning session shows the owner what keeps failing and why, and asks how to go on

##### Scenario: Every unsupervised retry counts
- WHEN a review of the plan or of the delivery sends the change back with findings, or an action is blocked and the work is tried again
- THEN each is one round, and they count together

##### Scenario: The owner answers
- WHEN the owner answers at a stop on the change, and the answer is recorded with the change
- THEN the count starts again from that answer

##### Scenario: Owner words recorded for another reason
- WHEN words of the owner are recorded with the change for another reason than an answer at a stop
- THEN the count does not start again

##### Scenario: No separate counter
- WHEN the kit needs the count
- THEN it reads it from the change's own records, and keeps no count of its own

##### Scenario: Consecutive execution retries
- WHEN successive execution findings or blocks cause distinct retries without an intervening review
- THEN each counts separately toward the same stop, but duplicate reports of one attempt do not count twice

##### Scenario: Progress survives an answer
- WHEN another correction is proposed after the first
- THEN show what changed, what recurred and why the earlier correction fell short, retaining that history across answers and restarts
- THEN before a third correction or any stalled repeat require a recorded cause assessment and a changed recovery approach or stop for direction; an answer resets only the applicable owner counter

#### Requirement: The delivery check shows what the tests cost (R9)
The delivery check reports the project's check time and each test file over its limit, and a new or changed test file over its limit is settled at review.

##### Scenario: Each file is timed
- WHEN the project's check runs at a delivery and the project's test runner reports each file's time
- THEN the record gives each file over its limit with its time, and the check's time against the project's target

##### Scenario: The change's cost is shown
- WHEN the owner is asked to accept a change or is given the report of simple work
- THEN the text shows the check's time and how many seconds the change added or saved against the default branch

##### Scenario: A new test file over its limit
- WHEN a test file the change added or changed is over its limit
- THEN unless covered by a valid allowance it is a finding of the delivery review, settled by trimming it or by the owner allowing it

##### Scenario: An old file over its limit
- WHEN a file the change did not touch is over its limit
- THEN the change is not held for it, and a follow-up is offered naming the file and its time

##### Scenario: No times reported
- WHEN the project's test runner gives no time per file, or the project sets no limit
- THEN the check's whole time is reported against its expected time, as today

##### Scenario: An allowance is still valid
- WHEN the owner allows a named file a stated timing range for this change or explicitly across changes
- THEN report measurements within that scope without a repeated finding, but require fresh settlement for an uncovered overrun, expiry or material regression; never excuse functional failure or a hang

##### Scenario: Measurements are not comparable
- WHEN comparing with the trusted default baseline or deciding an allowance under differing load
- THEN show contention and uncertainty, use comparable evidence or disclose its absence without guessing a range or rerunning a failure to obtain a pass
- THEN consolidate repeated whole-check warnings for the same cause with their measurements rather than offering duplicate work

## Capability: completion
### Added requirements
#### Requirement: Predictable completion refusals are visible before delivery passes
A delivery cannot pass with a known obstacle to applying the approved change.

##### Scenario: The proposed result cannot be accepted
- WHEN delivery is checked before a pass
- THEN check merge compatibility, exact requirement application including duplicates and stale items, approval coverage, exceptions and evidence without changing project state or consuming acceptance, and report all discoverable blockers together

##### Scenario: The default branch moves
- WHEN completion acts after a readiness check
- THEN revalidate final safeguards against the actual merge inputs and invalidate affected evidence without discarding unrelated valid results

## Capability: sessions
### Added requirements
#### Requirement: Long verification returns without the owner chasing it
Long proofs and project checks remain visible and recoverable until their results reach the responsible session.

##### Scenario: A check is running
- WHEN a host supports background work
- THEN the session can continue independent work while a single identifiable run checks a fixed snapshot, showing waiting, running, reused, invalidated or finished status and preserving exclusive access and timeout rules
- THEN on a host without background support give a visible safe foreground path

##### Scenario: Notification is interrupted
- WHEN a run finishes, times out, is interrupted or a session restarts
- THEN recover the result and notify the responsible session without duplicate work or reliance on a single notice, and never treat a pending, stale or lost result as success

## Follow-ups taken up
- a-task-proof-that-passes-by-printing-0-f-20261209
- deliver-check-writes-a-stored-result-int-20261208
- execute-says-nothing-is-left-to-hand-whe-20261206
- parseplan-reads-only-the-first-bullet-of-20261210
- proofs-that-are-observations-a-described-20261209
- remember-the-owner-s-allowing-of-a-test-20261209
- run-the-project-s-full-check-in-the-back-20261209
- the-delivery-check-reads-the-check-setti-20261209
- the-delivery-check-reports-a-proof-as-fa-20261209
- the-delivery-route-runs-the-mechanical-c-20261208
- the-mechanical-check-flags-a-proof-as-fa-20261208
- the-mechanical-check-flags-a-task-as-dif-20261208
- the-mechanical-check-marks-a-proof-as-fa-20261208
- the-mechanical-check-of-a-delivery-does-20261209
- the-mechanical-check-runs-every-backtick-20261208
- the-mechanical-check-s-size-and-named-by-20261208
- the-packet-of-a-re-review-carries-only-t-20261209
- the-project-check-and-long-proofs-run-in-20261209
- the-project-s-check-ran-long-in-plan-app-20261211
- the-project-s-check-ran-long-in-plan-car-20261211
- the-project-s-check-ran-long-in-plan-com-20261212
- the-project-s-check-ran-long-in-plan-kit-20261209
- the-project-s-check-ran-long-in-plan-kit-20261209-2
- the-project-s-check-ran-long-in-plan-par-20261209
- the-project-s-check-ran-long-in-plan-pla-20261210
- the-project-s-check-ran-long-in-plan-rev-20261211
- the-project-s-check-ran-long-in-plan-sma-20261209
- the-project-s-check-ran-long-in-plan-tes-20261209
- the-project-s-own-rules-in-govkit-yaml-d-20261209
- the-reporter-measures-a-file-s-time-in-t-20261209
- the-start-of-a-delivery-review-runs-ever-20261209
- the-summary-of-a-proof-that-names-two-te-20261208
- time-each-test-file-on-a-quiet-host-or-t-20261209
- use-the-recorded-approval-in-bounded-rev-20261211

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved
- date: 2026-12-12
- session: 01a26819-c9cc-7766-a0f3-e113c8fde0cb
- authority: Approve and hold
- base: 47cfcb7650098f27c77d6f22efb70058689e7102
- summary: Resolve related failures together and avoid needless delivery retries
- status: wanted
- note:
