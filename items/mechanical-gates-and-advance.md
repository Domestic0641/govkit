# Replace four named paths with stateless mechanical gates and advance

## Why
Four named paths (`in-place`, `simple`, `ask-first`, `review-first`), a 12.7 KB 4-way projected `planning.md`, and manual `record submit` + `route` transitions create path-jump bugs and heavy prompt ceremony. Pure mechanical gate functions with mechanical floors and one `govkit advance` command remove the branching while preserving verification rigor.

## Contributes to
- proportion: replaces the four named paths with seven stateless mechanical gates, mechanical floors, a one-way ratchet, and compact commit trailers.
- planning: replaces the 4-way projected planning card and multi-step transitions with `govkit advance <name>` and an additive-reveal planning card.
- completion: allows Gate 7 auto-merge for low-risk, localized, proof-only changes with no manual owner scenarios, waivers, or text-limit raises.
- owner-approvals: aligns owner stops with Gates 0, 2, 4, and 7.
- review: aligns plan and delivery review triggers with Gates 3 and 6 instead of named paths.
- kit-text: shrinks `planning.md` into a compact additive-reveal card under existing size limits.
- Objective: improves Outcome reliability via mechanical floors while cutting Cost and Owner's time.

## What changes
- Before locking the final gate-input schema, planning audits completed `plans/` ledgers and review findings to verify whether the three rating dimensions (`risk`, `openness`, `reach`) and their decision rules are still empirically predictive alongside mechanical observed signals, simplifying the rating dimensions if evidence warrants.
- Seven stateless mechanical gates (0. Intent, 1. Research, 2. Design Stop, 3. Plan Review, 4. Pre-Build Stop, 5. Execution, 6. Delivery Review, 7. Completion) declared in a configurable, schema-validated `govkit/config/gates.yaml` object and evaluated from `change.md` section hashes and observed repository state replace the four named paths (`in-place`, `simple`, `ask-first`, `review-first`).
- Mechanical floors force isolated review whenever a change touches `capabilities/`, `govkit/cards/`, `govkit/rules/`, `govkit/config/gates.yaml`, `govkit.yaml`, or exceeds diff thresholds regardless of self-ratings; a one-way ratchet lets an agent escalate rigor post-Intent but never relax a gate without owner words.
- One transition command (`govkit advance <name>`) validates, commits, evaluates gates from `govkit/config/gates.yaml`, auto-skips `none`/`skip` gates, dispatches reviewers or `loop.mjs`, and records compact `Govkit-Gate:` commit trailers instead of new prose templates; `record submit` is optional on the happy path.
- A human-readable inspector (`govkit framework [gates|cards|rules|records|profiles]`) renders the declarative `# Gates` schema alongside cards, rules, records, and profiles so owners can inspect and modify gate rules without editing source code.
- One compact additive-reveal planning card replaces the 4-way projected `planning.md` (Intent View before Gate 0 approval, unlocking Expanded View after Gate 0 while keeping Intent as a locked-by-default reference).
- Gate 7 auto-merges low-risk, localized, proof-only changes that have no manual owner scenarios, waivers, or kit-text limit raises (printing the diff and proof report), while keeping owner acceptance for all other changes.

## Why this is the least
Retiring the named paths, adding the pure gate functions with mechanical floors, and unifying transitions behind `govkit advance` and the additive-reveal card must land together so no half-migrated path-vs-gate state machine exists.

## You will see
- Planning includes an evidence-based audit of completed `plans/` ledgers and review findings validating the rating dimensions and gate decision rules before locking the gate schema.
- Running `govkit advance <name>` prints a 1-line gate trace, auto-skips unneeded gates, stops only at due owner gates (0, 2, 4, or 7), and writes `Govkit-Gate:` commit trailers.
- Touching `capabilities/`, `govkit/cards/`, `govkit/rules/`, `govkit/config/gates.yaml`, or `govkit.yaml` always triggers isolated review at Gates 3 and 6 even with low self-ratings.
- Running `govkit framework [gates|cards|rules|records|profiles]` prints a readable Markdown view of the declarative gate schema (`govkit/config/gates.yaml`), cards, rules, records, and profiles.
- A low-risk, localized, proof-only change with no manual scenarios or waivers auto-merges at Gate 7 and prints its diff and proof report.

## Not included
- Keeping the initial session as active planner/executor instead of spawning a second planner, or replacing `read_limit` with a read-only budget (covered by `unified-planner-and-fast-execution`).
- Modifying or withdrawing queued item `automatic-in-place` (kept untouched on the queue).
- Periodic strategy-triage commands (`triage-digest`, batch `follow-up apply`).

## Depends on
- single-change-artifact: stateless gates and `govkit advance` evaluate independent `# Intent`, `# Plan`, and `# Delivery` section hashes in `change.md`.

## Capability: proportion
### Changed requirements
#### Requirement: A rating follows the facts (R2)
The ratings for what is starting now are given before Gate 0 approval, made firm once the parts the work affects are listed, and after Gate 0 follow a one-way ratchet: the agent may escalate rigor or ratings on new facts, and only the owner may relax a gate or lower a rating.

##### Scenario: Rating before Gate 0
- WHEN `# Intent` is drafted for work starting now
- THEN the starting item is rated for risk, openness and reach, each with its own line of reason, before Gate 0 approval; future queued items need not be rated yet

##### Scenario: The ask at Gate 0
- WHEN the owner is asked to approve `# Intent` at Gate 0
- THEN the ask shows the ratings for what starts now, each with its reason, and a one-line projection of the gates that follow

##### Scenario: Firm ratings from parts affected
- WHEN `# Plan` lists the parts affected
- THEN reach is rated from that list and risk from the chosen approach, with a line of reason for each; any owner stop at Gate 2 or Gate 4 shows the firm ratings

##### Scenario: One-way ratchet on new facts
- WHEN a fact shows after Gate 0 that a rating or gate rigor is too low
- THEN the agent escalates it and records why, the newly required gate runs before work goes on, and the owner is told at the next stop or report

##### Scenario: A rating that looks too high
- WHEN the agent finds after Gate 0 that a rating is too high
- THEN it says so and why, and the gate rigor stays until the owner relaxes it

##### Scenario: Cost alone
- WHEN the only reason to relax a rating or gate is that the work would be cheaper
- THEN the rating and gate stay as they are

##### Scenario: Rating dimensions validated by project evidence
- WHEN the gate-input schema is finalized in planning for this item
- THEN the rating dimensions and gate decision rules are audited against completed `plans/` ledgers and diffs, distinguishing measured patterns from policy choices where retrospective review exposure confounds statistical separation, and the owner confirms the retained dimensions and mechanical floors

##### Scenario: The owner overrides a rating or gate
- WHEN the owner says to raise or lower a rating or override a gate
- THEN it is changed at once, the owner's words are recorded with it, and nothing already approved is approved again

#### Requirement: The ratings decide which steps are done (R3)
Seven stateless mechanical gates (0. Intent, 1. Research, 2. Design Stop, 3. Plan Review, 4. Pre-Build Stop, 5. Execution, 6. Delivery Review, 7. Completion) evaluate committed `change.md` section hashes, observed repository state, and recorded ratings to decide each step, with mechanical floors that cannot be bypassed by self-ratings.

##### Scenario: Gate 0 — Intent
- WHEN `# Intent` is new or its hash changed since the last approved commit
- THEN Gate 0 stops for owner approval and prints the one-line projected gates; if `# Intent` is unchanged, Gate 0 is satisfied

##### Scenario: Gate 1 — Research
- WHEN research is needed
- THEN Gate 1 runs inline for bounded checks or dispatches a research worker for broad cross-module audits or external sources (with outside sources proportional to the lower of openness and risk)

##### Scenario: Gate 2 — Design Stop
- WHEN `# Plan` contains `Ask:` design tradeoffs or unapproved always-ask actions, or openness is middle or high
- THEN Gate 2 stops for owner approval; otherwise Gate 2 skips

##### Scenario: Gate 3 — Plan Review
- WHEN risk and openness are low, the change is localized, and no protected spec/policy surface (`capabilities/`, `govkit/cards/`, `govkit/rules/`, `govkit/config/gates.yaml`, `govkit.yaml`) is touched
- THEN Gate 3 returns `none`; otherwise Gate 3 dispatches an isolated plan reviewer (no same-context plan review)

##### Scenario: Gate 4 — Pre-Build Stop
- WHEN Gate 2 was skipped and Gate 3 ran `isolated`, or Gate 3 altered approved meaning or scope
- THEN Gate 4 stops for owner approval before building; otherwise Gate 4 auto-proceeds (mutually exclusive with Gate 2 on the happy path)

##### Scenario: Gate 5 — Execution
- WHEN tasks are ready to build
- THEN nothing is built before the required pre-build gate passes, and Gate 5 routes execution to in-context, worker, or `loop.mjs` based on task count, file count, verification kind, and complexity

##### Scenario: Gate 6 — Delivery Review
- WHEN delivery is checked
- THEN `deliver-check` always runs first; Gate 6 returns `isolated` when risk is high, `deliver-check` raises flags, a protected spec/policy surface is touched, or the diff exceeds threshold (tighter when executed in-context), `same-context` only when an isolated worker/loop wrote the code, and `none` only for small, low-risk, clean in-context edits

##### Scenario: Gate 7 — Completion
- WHEN delivery passes Gate 6
- THEN Gate 7 returns `owner-accept` when risk or reach is middle or high, manual `owner`-confirmed scenarios exist, or waivers or text-limit raises are present; otherwise Gate 7 returns `auto-merge`

##### Scenario: Mechanical floors cannot be bypassed
- WHEN a change touches `capabilities/`, `govkit/cards/`, `govkit/rules/`, `govkit/config/gates.yaml`, `govkit.yaml`, or exceeds diff thresholds
- THEN Gates 3 and 6 force `isolated` review regardless of low agent self-ratings

##### Scenario: Declarative gate config and human inspection
- WHEN the owner inspects or updates gate rules, thresholds, protected surfaces, or recordkeeping requirements
- THEN those rules live in `govkit/config/gates.yaml` (validated fail-closed on load, not hardcoded in JS) and `govkit framework [gates|cards|rules|records|profiles]` prints them readably alongside cards, rules, records, and profiles

#### Requirement: Every path leaves the same trace (R4)
Every change leaves the same core trace in `change.md`, its records, and compact `Govkit-Gate:` commit trailers, without creating new per-gate prose templates or sections for skipped gates.

##### Scenario: Compact gate trailers
- WHEN `govkit advance` evaluates and completes a gate
- THEN the gate outcome is recorded as a compact `Govkit-Gate:` commit trailer rather than a separate prose template

##### Scenario: A gate that is skipped
- WHEN a gate returns `none` or `skip`
- THEN `govkit advance` auto-skips it and no record carries a section for it

##### Scenario: What a record must hold
- WHEN `govkit advance` checks records before moving on
- THEN it validates only the sections due for the current gate and active `change.md` state

##### Scenario: A worker dispatched by a gate
- WHEN a gate dispatches a worker or reviewer
- THEN it is started through the kit, named by its role, and its cost is measured

## Capability: planning
### Changed requirements
#### Requirement: Planning runs in two code-rendered phases (R15)
Planning uses one compact additive-reveal card and one transition command (`govkit advance <name>`): before Gate 0 approval it reveals only Intent instructions, and after Gate 0 it unlocks Plan and execution-prep instructions while keeping Intent visible as a locked-by-default reference.

##### Scenario: Intent View before Gate 0 approval
- WHEN planning begins before Gate 0 approval
- THEN the card shows only `# Intent` instructions and `govkit advance <name>`, preventing premature design or task slicing

##### Scenario: Approving a sequence of items
- WHEN the owner approves a proposed sequence of items and chooses what to work on now
- THEN the whole sequence is recorded as lightweight wanted items with its dependencies, and the starting item becomes `change.md`

##### Scenario: Expanded View after Gate 0 approval
- WHEN Gate 0 is approved
- THEN planning unlocks `# Plan` and execution-prep instructions while keeping Intent visible as a locked-by-default reference (printing only the newly unlocked block when the same session continues, or the full combined card once for a fresh session)

##### Scenario: Single transition command
- WHEN the agent finishes a step and runs `govkit advance <name>`
- THEN the command validates, commits, evaluates the seven gates from top to bottom, auto-skips `none`/`skip` gates, dispatches due reviewers or execution loops, and prints a one-line gate trace (`record submit` is optional on the happy path)

##### Scenario: Revising Intent after Gate 0
- WHEN `# Intent` in `change.md` is edited after Gate 0 approval
- THEN its hash change automatically invalidates Gate 0 on the next `govkit advance` and triggers a targeted re-approval

##### Scenario: Findings stop work
- WHEN an open finding exists
- THEN `govkit advance` surfaces findings resolution before allowing approval or build gates to pass

## Capability: completion
### Changed requirements
#### Requirement: A change reaches the default branch only on the owner's yes (R1)
Nothing of a change is merged into the default branch without the owner's yes: their Gate 7 acceptance, or their Gate 0 intent approval when Gate 7 qualifies for auto-merge.

##### Scenario: The owner accepts
- WHEN Gate 7 requires owner acceptance and the owner accepts the change
- THEN the change is merged into the default branch only if the project's check has passed on the code being merged

##### Scenario: A change is withdrawn
- WHEN the owner withdraws a change
- THEN its drafts, and its branch when nothing was built on it, are removed, and the withdrawal is recorded with the owner's words

##### Scenario: Gate 7 auto-merge
- WHEN a change passes Gate 6 with no open finding, the project's check has passed on the code being merged, and Gate 7 returns `auto-merge` (low risk and reach, no manual `owner`-confirmed scenarios, no waivers, and no kit-text limit raises)
- THEN it is merged on the owner's Gate 0 approval, any requirement text its item holds is applied to the capability as approved, and the owner is given a diff and proof report with cost

##### Scenario: Auto-merge blocked by finding
- WHEN a change otherwise eligible for Gate 7 auto-merge has an open finding the agent cannot settle within approved intent
- THEN nothing is merged, and the owner is asked

#### Requirement: The owner accepts what they can observe (R2)
When Gate 7 requires owner acceptance, the owner accepts the change against its scenarios on evidence they can see; when Gate 7 auto-merges, Gate 6 mechanical proofs and review judge them.

##### Scenario: The owner is asked to accept
- WHEN Gate 7 returns `owner-accept`
- THEN the ask says what was delivered, which scenarios a proof has shown, and what is left for the owner to look at, with how to look

##### Scenario: A scenario shown by a proof
- WHEN a scenario was shown by a proof the kit ran
- THEN its line names the proof

##### Scenario: A scenario the owner checks
- WHEN a scenario is for the owner to confirm
- THEN its line records what the owner said they saw, or, when the owner accepts without looking, says "not observed" with their words

##### Scenario: Ticked tasks
- WHEN every task is marked done on a change where Gate 7 returns `owner-accept`
- THEN the change is still put to the owner on its scenarios

##### Scenario: Proof-only change at Gate 7 auto-merge
- WHEN a change qualifies for Gate 7 auto-merge
- THEN Gate 6 verifies every scenario is shown by proof before the merge and prints the diff and proof report

##### Scenario: Part of a change is not accepted
- WHEN the owner does not accept part of a change
- THEN the change is not merged, and what the owner did not accept is recorded as findings

## Capability: owner-approvals
### Changed requirements
#### Requirement: The owner is stopped only to approve what is wanted, to approve the plan and to accept the change (R8)
A change stops for the owner only at the gates that return `owner-stop` or `owner-accept` (Gate 0 Intent, Gate 2 Design Stop or Gate 4 Pre-Build Stop, and Gate 7 Completion when not auto-merged), and never at any other point unless only the owner can settle it or an unapproved always-ask action is needed.

##### Scenario: Auto-merged low-risk change
- WHEN a change passes with Gate 2 skipped, Gate 4 auto-proceeding, and Gate 7 returning `auto-merge`
- THEN the owner is asked once at Gate 0 before anything is built and given a diff and proof report at the end

##### Scenario: Change with design or pre-build stop and acceptance
- WHEN a change triggers Gate 2 or Gate 4 and Gate 7 returns `owner-accept`
- THEN the owner is stopped only at those due gates (at most three stops on the happy path, since Gate 2 and Gate 4 are mutually exclusive)

##### Scenario: What is wanted is worked out in conversation
- WHEN planning works out what is wanted before Gate 0
- THEN the agent may talk it through with the owner for as long as it takes, and the result is approved once at Gate 0

##### Scenario: Several things to ask in one action
- WHEN a gate needs more than one answer from the owner
- THEN the agent works out all of them first and asks them in one stop, each with its own recommendation, and a yes is taken only for the decision it answers

##### Scenario: A question the agent can settle
- WHEN a question's answer would not change the outcome, or the repository answers it
- THEN the owner is not asked

##### Scenario: A question only the owner can answer
- WHEN the work cannot go on truthfully without something only the owner knows or decides
- THEN the agent stops and asks that one question

## Capability: review
### Changed requirements
#### Requirement: Everything written is checked at least once, and the ledger attests to it (R1)
Every plan and delivery that Gate 3 or Gate 6 requires to be reviewed is checked before it is relied on, and the ledger or gate trailer attests to it.

##### Scenario: Gate 3 plan review
- WHEN Gate 3 returns `isolated`
- THEN an isolated reviewer reviews the plan, and the review is recorded, before any task is carried out

##### Scenario: Gate 6 delivery review
- WHEN tasks are delivered
- THEN `deliver-check` runs and Gate 6 runs any required `same-context` or `isolated` review before Gate 7 completion

##### Scenario: Gate 3 returns none
- WHEN Gate 3 returns `none`
- THEN no plan review is run and Gate 6 checks the delivery against `change.md`

##### Scenario: Gate 6 returns none
- WHEN Gate 6 returns `none` for a small, low-risk, clean in-context edit
- THEN `deliver-check` and its proof results are recorded before Gate 7 and no separate reviewer is started

##### Scenario: A correction after a review
- WHEN a plan or a delivery is corrected after a review and the meaning is unchanged
- THEN the planner writes what was corrected on the finding's own line, no separate review entry is written, and the correction is read by the next review of the delivery

##### Scenario: A correction that replaces most of the plan
- WHEN a correction replaces more than half of the approved meaning
- THEN the plan is new: planning starts again in a fresh context, and its review is a first review

##### Scenario: A correction that changes most of the delivery
- WHEN a correction changes again more than half of the delivered lines
- THEN the delivery is reviewed as if for the first time

#### Requirement: The delivery passes only after mechanical checks and review against the plan (R4)
The review judges the delivery task by task using independently checked evidence before giving a verdict.

##### Scenario: The mechanical check
- WHEN a delivery review begins
- THEN a command checks each required proof once unless valid evidence is reused, compares the files that changed with the files the plan named, runs the project's check, and writes what it observed into the review's record without duplicating full research reports or redundant proof prose in the packet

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
- WHEN a delivery is checked at Gate 6
- THEN `deliver-check` runs first; Gate 6 requires an `isolated` fresh reviewer when risk is high, `deliver-check` raises flags, a protected spec/policy surface (`capabilities/`, `govkit/cards/`, `govkit/rules/`, `govkit/config/gates.yaml`, `govkit.yaml`) is touched, or the diff exceeds threshold (`>50` lines or `>2` files for in-context edits; `>150` lines or `>5` files for worker/loop deliveries); `same-context` review runs only when an isolated worker or loop wrote the code within threshold; and `none` is permitted only for small (`<=50` lines and `<=2` files), low-risk, non-protected in-context edits with clean `deliver-check` and affirmative current proof of every scenario and intent fit

##### Scenario: A reviewed delivery is corrected
- WHEN a delivery that a fresh session has reviewed is corrected
- THEN the planning session checks what changed and all conclusions it could invalidate, and no second fresh session is started

##### Scenario: What the review judges
- WHEN the delivery is reviewed
- THEN the reviewer judges whether each task is delivered as planned, whether anything unplanned changed, whether the planned tests and documents were made, and whether each scenario is shown by evidence, recording an exception-only entry (`Checked`, `Judgment`, `Findings`)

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

#### Requirement: After two rounds of findings the owner is asked (R8)
A change is not sent back for another try a third time without the owner, and the kit refuses it whether or not the agent remembers the rule.

##### Scenario: A third round
- WHEN the change has been sent back twice since the owner last answered on it, and it would be sent back again
- THEN the kit refuses to send the work back until the owner answers
- THEN the planning session shows the owner what keeps failing and why, and asks how to go on

##### Scenario: Every unsupervised retry counts
- WHEN plan-review findings, delivery-review findings, or execution blocks/replans send the work back
- THEN plan-review failure rounds, delivery-review failure rounds, and execution recovery rounds are each counted separately from the owner's last answer at a stop (so a first delivery review is round 1), and any cycle reaching a third unsupervised retry stops for the owner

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
- THEN each distinct cycle counts once toward the same stop regardless of how many tasks were returned in one execution-findings route, and duplicate reports of one attempt do not count twice

##### Scenario: Progress survives an answer
- WHEN another correction is proposed after the first
- THEN show what changed, what recurred and why the earlier correction fell short, retaining that history across answers and restarts
- THEN before a third correction or any stalled repeat require a recorded cause assessment and a changed recovery approach or stop for direction; an answer resets only the applicable owner counter

## Capability: kit-text
No requirement changes: replacing `planning.md` with the compact additive-reveal card lowers existing limits under R2, R3, and R5.

## Follow-ups taken up
- stale-texts-after-levels-the-where-here-20261207
- add-a-check-mode-to-govkit-bin-text-limi-20261215
- add-a-failing-check-flag-to-govkit-bin-t-20261217
- fix-changesbetween-in-govkit-bin-lib-tex-20261214
- start-independent-delivery-review-only-w-20261214
- count-review-failure-rounds-separately-f-20261217
- require-necessity-before-escalating-a-fi-20261217
- calibrate-task-readiness-on-accepted-del-20261217
- the-route-not-accepted-wrote-none-under-20261209
- the-rating-criteria-do-not-see-that-work-20261208
- the-ratings-rule-gives-no-anchor-for-mid-20261207

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-17
- session: 903bbf9a-b599-4173-a11b-7296a1211999
- authority: yes
- base: 7d92e95cf8e918840fade9db6595fb4e34e584db
- summary: Replace four named paths with stateless mechanical gates and advance
- status: wanted
- note:
