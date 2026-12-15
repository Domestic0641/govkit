# Research must be complete before decisions rely on it

## Why
A worker can skip checks or stop at a time limit and still submit an apparently complete answer. Reviewers can miss the evidence, and a replacement worker can repeat finished work.

## Contributes to
- research: Decisions rest on complete, checked evidence and unfinished investigations resume at the gaps.
- sessions: Time estimates monitor progress without ending research.
- review: Reviewers receive the right research for the work they judge.
- Objective: Outcome and cost improve when omissions cannot silently shape decisions and completed checks are not repeated.

## What changes
- For each decision the planner sets out the questions, sources, evidence needed and what counts as done, splitting large investigations into separately checkable pieces.
- The kit rejects detectable omissions and mismatches. The planner must judge whether the evidence supports the decision before recommending it, even on short paths.
- Research has no arbitrary deadline. Estimates guide monitoring only; a real obstacle needs evidence of what failed and what would unblock it.
- Progress survives interruption or restart. Only gaps and invalidated evidence go back for work, not checks already verified.
- Plan and delivery reviewers get all relevant research, including corrections and task evidence, linked to the decision it supports. The same code that coordinates execution assigns research checks, validates returns and recovers gaps without waking the planner for routine work.

## Why this is the least
Checking only the form lets thin answers pass. Without recovery and complete review evidence, a retry can lose good work and a reviewer can miss the gap.

## You will see
- A plausible answer that skips a required check stops approval and names the gap.
- A worker making progress continues past the estimate; after interruption the next worker receives the evidence and only outstanding checks.
- A reviewer can trace every relevant conclusion, even when citations span several bullets.

## Not included
- Changing model selection, general worker policy, test time limits or who reviews.
- Requiring fresh research where existing evidence settles the decision, or widening outside research beyond what the risk and choices warrant.

## Depends on
- `mechanical-execution-loop`: Reuse the proven dispatch and recovery machinery with research evidence rules.
- `unified-execution-loop`: Build research dispatch and recovery on the unified loop contract rather than the retiring mechanical-only loop interface.

## Capability: research

### Added requirements

#### Requirement: Every required check is settled before reliance
The planner may rely on research only after coverage checks and a recorded judgment that the evidence settles the decision.

##### Scenario: A broad decision
- WHEN the planner commissions research
- THEN each question names its decision, required checks, sources to cover, evidence needed and completion criteria; large investigations are split into separately checkable assignments
- THEN the planner challenges omissions in the questions themselves and adds checks for relevant evidence discovered along the way

##### Scenario: A convincing but incomplete return
- WHEN a worker returns or any path checks or records a recommendation, approval or plan relying on research
- THEN the kit rejects completion or reliance for detectable gaps including missing checks, unresolved or mismatched references, unsupported statuses, absent evidence or missing planner judgment before reliance, and names what remains
- THEN neither disclosure nor an answered label waives a gap; receiving partial evidence does not make it complete

##### Scenario: A full checklist with weak evidence
- WHEN all required checks have entries
- THEN before reliance the planner records whether the sources, method, scope, contradictions and findings support each decision, sending back unsupported points even if the form passes
- THEN a negative result counts only with evidence of what was checked; existing answers or planner notes may settle a check with reasons under the same standard

##### Scenario: A real obstacle
- WHEN a check cannot proceed
- THEN only a demonstrated obstacle with attempts, affected checks and needed input counts as blocked; the dependent decision waits while independent checks may continue
- THEN unfinished accessible work continues rather than being declared blocked

#### Requirement: Research resumes at the remaining gaps
Each check retains its identity, evidence and state across workers, recording and restarts.

##### Scenario: A partial return or interruption
- WHEN a check produces evidence or a worker stops before completing an assignment
- THEN progress is saved incrementally with its question, sources and version, distinguishing verified results, unverified work, gaps and obstacles without waiting for the final report
- THEN a restart recovers valid results for the right assignment without trusting unrelated or unfinished results

##### Scenario: Several questions and workers
- WHEN answers arrive out of order, records are numbered concurrently or research resumes
- THEN answers stay linked to the right checks and only verified coverage closes them; the next assignment carries prior evidence and requests only unresolved or invalidated checks
- THEN changed sources reopen only affected checks and earlier evidence remains traceable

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
- THEN the affected parts list records what was read and the planner’s evidence judgment, with links to any assigned checks and results rather than a second account

##### Scenario: Beyond the repository
- WHEN the work's ratings call for outside sources or for new evidence
- THEN research reports the established practice or the options it found, with its sources, and what each new piece of evidence showed

## Capability: sessions

### Changed requirements

#### Requirement: A worker's result comes back without the owner acting (R2)
Worker results return automatically to the handing session or, for work dispatched by the mechanical loop, to that loop.

##### Scenario: A loop worker returns
- WHEN the mechanical loop dispatches a worker
- THEN the loop handles notices, checks, filing, monitoring and recovery in place of the handing session in the scenarios below, retaining their safeguards and waking the planner only at completion or when intervention is needed
- THEN duplicate notices or an uncertain launch never trigger duplicate assignments; unresolved uncertainty is escalated rather than guessed

##### Scenario: A worker finishes
- WHEN a worker has written its result and its session ends its turn
- THEN the host tells the handing session at once, with nothing asked of the worker, and the one command that session then runs files the result in its records, closes the worker's session and prints what the worker found, without the owner prompting it

##### Scenario: A worker fails or is stopped
- WHEN a worker's session errors or is interrupted before it has a result
- THEN the host tells the handing session at once, and its command records the hand-over as failed with the worker's last words and leaves the worker's session open

##### Scenario: No result by the expected time
- WHEN twice the expected time has passed and no result has been filed
- THEN the host wakes the handing session and it checks the worker with one command: a finished result is filed; a worker that stopped without a result is recorded as failed; for a worker still running the session is shown how long it has run and its last lines, and either says when to check again or stops it

##### Scenario: The session does not say when to check again
- WHEN a check finds the worker still running and the session sets no time
- THEN a next check lies ahead whenever a check finds a worker out, and when a worker other than a research worker has been out an hour past the first check the command offers only to stop the worker or to tell the owner

##### Scenario: The handing session is busy
- WHEN the notice comes while the handing session is in a turn, with the owner or otherwise
- THEN the turn is not ended or restarted by it, and the session acts on the notice when what it was doing is done

##### Scenario: A check meets a running turn
- WHEN the host's wake-up falls while the handing session is in a turn
- THEN it comes again, any kit command the session runs for the change shows the worker's state first, and that command makes sure a wake-up lies ahead

##### Scenario: An ask is open
- WHEN a notice or a check reaches a session that has a question to the owner open
- THEN the session files the result, does only what does not depend on the owner's answer, puts no new ask and repeats the open one

##### Scenario: The handing session cannot be reached
- WHEN the handing session is closed or gone
- THEN the result is kept, and the session that next runs a kit command for that change takes the hand-over as its own, files the result and says so first

##### Scenario: A command from outside the handing session
- WHEN a kit command for the change is run from a terminal, or from another session while the handing session is still open
- THEN it shows the worker's state and files nothing

##### Scenario: A notice arrives twice
- WHEN the notice and a check both arrive, or either arrives twice
- THEN nothing is filed or handed a second time

##### Scenario: How it came back is recorded
- WHEN a worker's result is filed or its failure recorded
- THEN the record says, from what happened and not from the clock, whether it came by the host's notice, by a timed check or by a later command, and how long the worker ran

##### Scenario: Research takes longer than expected
- WHEN research is assigned or monitored, including an hour past the first check
- THEN no arbitrary deadline is imposed and estimates serve monitoring only; time alone never forces a stop, escalation, blocker or acceptance
- THEN progressing research continues with another check scheduled; demonstrated stalls, failures and owner withdrawal still permit intervention

## Capability: review

### Added requirements

#### Requirement: Reviewers receive complete and attributable research
Plan and delivery reviewers receive every relevant research result for their review scope and can trace it to the decision it supports.

##### Scenario: Evidence is spread across records
- WHEN a review is prepared
- THEN the reviewer receives all relevant findings, limitations and corrections across citations and task research, including justified reuse from another change
- THEN missing, unreadable or wrongly linked evidence prevents review from passing and identifies the gap, even if a cited number exists

##### Scenario: A bounded repeat review
- WHEN a correction or its dependencies rely on new or changed research, even under unchanged citations
- THEN the reviewer receives that evidence and can trace retained results without reopening unrelated work

##### Scenario: Routine recovery without a planner turn
- WHEN a research worker misses a required check or returns a malformed result
- THEN the shared loop preserves usable evidence and sends only the outstanding checks and exact errors for correction without letting workers change the criteria
- THEN progress is visible and routine dispatch and recovery do not wake the planner; mechanical completion, a genuine obstacle or a need for judgment returns the evidence once for planner appraisal
- THEN repeated identical failures with no progress require a change of approach or planner judgment, never automatic acceptance or a time-based cutoff

## Follow-ups taken up
- the-planner-sets-a-research-scope-in-pro-20261208
- the-packet-of-a-plan-review-prints-the-r-20261208
- the-delivery-review-packet-gives-the-rev-20261208
- high-priority-the-owner-s-ranking-superf-20261208
- a-research-worker-said-it-saw-only-the-f-20261208
- a-research-hand-over-packs-every-questio-20261208
- research-entries-are-numbered-when-writt-20261206
- a-research-report-does-not-close-the-que-20261206
- a-research-worker-s-valid-result-is-refu-20261208
- a-plan-review-packet-carried-one-of-the-20261209
- the-packet-for-a-plan-review-printed-onl-20261208
- the-packet-for-a-plan-review-prints-a-re-20261206

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-15
- session: 4f01422b-d379-4812-bdd3-a5bb6cabf221
- authority: yes
- base: f27dde47b813208aebfdbea1a0f0eec09731b490
- summary: Research must be complete before decisions rely on it
- status: wanted
- note:
