# Decouple Phase 1 backlog triage and slim owner and review ceremony

## Why
Every change currently reads and triages unrelated open follow-ups in Phase 1, authors repetitive boilerplate in items and owner asks, and writes multi-section review essays. Worker follow-ups with empty `why` or `seen` silently file placeholders, and `govkit follow-up merge` refuses to merge duplicates into `taken` follow-ups.

## Contributes to
- planning: finds candidates for new requests without making Phase 1 triage the backlog, allows merging duplicates into taken follow-ups, and blocks empty worker follow-ups.
- owner-approvals: shortens owner asks by removing repetitive boilerplate that adds reading load without aiding decisions.
- review: switches plan and delivery reviews to exception-only records so reviewers report findings instead of repeating prose.
- kit-text: lowers template and card byte limits as boilerplate is removed.
- Objective: cuts Cost and Owner's time on every change while keeping Self-improvement backlog triage clean.

## What changes
- For an ad-hoc request, Phase 1 shows a short list of potentially relevant open follow-ups. For a wanted item or an explicit follow-up scope, it shows only the linked or named records. The planner can take up directly related matches and ignore the rest without accounting for them.
- Plan and delivery reviews use an exception-only record (`Checked`, `Judgment`, `Findings`) without duplicating research reports or command-run proof prose.
- Owner asks and item templates drop `Why this is the least`, `Contributes to`, and repetitive boilerplate while keeping `Not included`, `Simpler alternatives considered` (on plans), and the Definition of Done (`You will see`, changed requirement scenarios, `owner`-confirmed observations, `### Tests`, and per-task `Verify:`/`Proof:`).
- `govkit follow-up merge` allows merging a duplicate follow-up into one already marked `taken`.
- Worker-originated follow-ups with empty `why` or `seen` are rejected rather than filed with placeholder text.

## Why this is the least
These five small, independent ceremony fixes carry no state-machine risk and immediately cut token spend, review churn, and owner reading load on every subsequent change. Dropping any one leaves either Phase 1 discovery or backlog drag, verbose asks/reviews, or broken follow-up hygiene behind.

## You will see
- Starting Phase 1 on a new request shows a short list of open matches, owner-raised first, with a count and a way to list the rest; starting with a wanted item or explicit follow-up scope shows only its links. No accounting for ignored matches is required.
- Composed owner asks omit `Contributes to` and `Why this is the least`, and plan/delivery reviews record only `Checked`, `Judgment`, and `Findings`.
- `govkit follow-up merge` succeeds when the kept follow-up is `taken`, and worker improvements without `why` or `seen` are rejected.

## Not included
- Collapsing `item` and `plan` into `change.md` (covered by `single-change-artifact`).
- Replacing the four named paths with stateless mechanical gates (covered by `mechanical-gates-and-advance`).
- Changing planner session spawning or read limits (covered by `unified-planner-and-fast-execution`).
- Full backlog auditing, deduplication and prioritization, and periodic strategy-triage commands (`triage-digest`, batch `follow-up apply`).
- How follow-ups raised during a change are settled at completion.
- Automatic in-place selection or owner waivers (remains with `automatic-in-place`).

## Depends on
none

## Capability: planning
### Changed requirements
#### Requirement: Every opportunity to improve is offered as a follow-up (R5)
The agent looks for what could improve the project or the way it works, and offers each thing it finds to the owner as a follow-up; none joins the work in hand by itself.

##### Scenario: Something is noticed
- WHEN the agent notices a bug, or a way the project or its way of working could be better, that belongs to other work
- THEN it offers a follow-up for the capability it belongs to, saying what was seen and why it matters, and carries on with what it was doing; if a similar open follow-up exists, the command warns and names it

##### Scenario: The agent is asked
- WHEN a task's evidence or a review is recorded
- THEN the record asks what could be improved, and each answer with both why it matters and what was seen is offered as a follow-up

##### Scenario: A worker's follow-up omits why or what was seen
- WHEN a worker returns a follow-up with an empty `why` or `seen`
- THEN the kit refuses to file it instead of substituting placeholder text

##### Scenario: The owner decides
- WHEN a follow-up is offered
- THEN it is kept only if the owner agrees, and the owner's words are recorded with it; a follow-up raised by the owner is marked as coming from the owner and keeps that mark

##### Scenario: An ad-hoc request is planned
- WHEN Phase 1 starts without an existing wanted item or an explicit list of follow-up IDs as the complete scope
- THEN the command shows a bounded shortlist of open follow-ups matching the touched capabilities, named files or request terms, owner-raised matches first, and the planner may add matches that address the same work to the item’s `Follow-ups taken up` and ignore the rest without accounting for them

##### Scenario: Pre-scoped work is planned
- WHEN Phase 1 starts from an existing wanted item or an explicit list of follow-up IDs as the complete scope
- THEN the command shows only the linked or named follow-ups and skips the broader lookup

##### Scenario: A follow-up is taken up
- WHEN the owner approves an item that takes up a follow-up
- THEN the follow-up is marked taken and names the item

##### Scenario: A follow-up is merged into another
- WHEN a duplicate or overlapping follow-up is merged into another follow-up (including one already marked `taken`) with the owner's approval
- THEN the merged follow-up records a disposition naming the kept follow-up, and the kept follow-up keeps its status and carries what the merged one added

## Capability: owner-approvals
### Changed requirements
#### Requirement: An approval is a plain summary (R1)
Every approval planning asks of the owner is a plain summary under plain headings, composed by the command from the records, and the summary is what is recorded as approved.

##### Scenario: An intent to approve
- WHEN the owner is asked to approve an intent
- THEN the command composes a slim ask from the items, with the ratings for what starts now (each with its reason): for each item a block headed with its number and title, giving its capability marked new or existing, what it depends on, its Why, What changes and Not included (omitting `Contributes to`, `Why this is the least`, and repetitive boilerplate); and last, what a yes does: the items recorded, their order, the recommendation of what comes next, and for the item or items to begin on, the path their ratings give and when the owner is next asked or told
- THEN the ask names the follow-ups the items take up, but does not require a `Follow-ups read` accounting or keep, merge or drop decisions for unabsorbed or unrelated follow-ups

##### Scenario: A new capability
- WHEN the intent proposes a new capability
- THEN it is explained once, before the items, with what it is

##### Scenario: A meaning to approve
- WHEN the owner is asked to approve a meaning
- THEN the ask gives the plan's summary bullets, the simpler alternatives considered, the risks and assumptions, the work's three ratings with a line of reason each, what follows from them after a yes, and the actions that need the owner's yes, and ends with what a yes does and the choice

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
- THEN the ask gives that item slimmed (what is wanted, what is not included, and only the added, changed or removed requirement scenarios), the ratings for what starts now (each with its reason) and each action needing the owner's yes that is known; it holds no plan and no tasks, and what a yes does says that the work is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported; for work small enough to do in place it says instead that the session makes the edit itself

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

#### Requirement: The minimum is shown before the approval (R3)
Before an intent or a meaning is approved, the owner is shown what was left out (`Not included` at intent) and what simpler alternatives were weighed and rejected (`Simpler alternatives considered` at plan meaning), without requiring a separate `Why this is the least` item essay.

##### Scenario: An intent or meaning put to the owner
- WHEN an intent or a meaning is put to the owner
- THEN an intent shows `Not included` and a meaning shows `Simpler alternatives considered` and `Not included`, guarding against overengineering without a separate `Why this is the least` paragraph on items

## Capability: review
### Changed requirements
#### Requirement: A plan beyond the simple path is reviewed by a fresh reviewer (R2)
A fresh reviewer reviews every plan beyond the simple path, and on an open problem also asks whether a better way exists.

##### Scenario: What every plan review reads
- WHEN a plan is reviewed, at any level
- THEN the reviewer reads together the capabilities the change touches and their requirements, the wanted items, the research and the repository surfaces it lists, the plan's meaning, approved or still to be approved, and the tasks, and records the review in an exception-only entry (`Checked`, `Judgment`, `Findings`)

##### Scenario: What the review judges
- WHEN a plan is reviewed
- THEN a fresh reviewer judges whether the tasks carry the whole meaning and nothing more, whether the planned tests and documents are sound, whether the plan lists every part of the project the work affects, what the stated risks and assumptions leave out, whether the tasks can deliver the meaning and keep the capabilities' requirements true, and whether the ratings are right, stating the verdict in `Judgment` and writing detail only for exceptions or findings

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
- WHEN a delivery is to be reviewed
- THEN the planning session reviews it in its own context; a fresh session reviews it instead when the work's risk is rated high, when the planning session carried out the tasks itself, when the mechanical check raises a doubt, or when the change is too large to read without crowding the planning session's context; work done in place has no tasks and is checked as its own scenario says, with no reviewer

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

## Capability: kit-text
### Changed requirements
#### Requirement: An action is shown only what its stage needs (R5)
The start of an action shows only the inputs its stage reads; other relevant records are counted and can be fetched by one command.

##### Scenario: Other open follow-ups
- WHEN planning starts and shows the follow-ups due under planning’s lookup or pre-scoped rule
- THEN the start counts open follow-ups not shown and names the command that lists them

##### Scenario: Research of other work
- WHEN planning starts
- THEN the start shows the research entries that concern the capabilities the work touches, and the number of the others with the command that shows them

##### Scenario: An input the stage does not read
- WHEN an action starts at a stage that does not read an input
- THEN that input is named in one line and not printed

## Follow-ups taken up
- allow-govkit-follow-up-merge-to-merge-a-20261214
- reduce-information-shown-to-the-owner-at-20261214
- the-one-ask-for-simple-work-is-long-for-20261207
- when-an-item-changes-a-requirement-the-t-20261208
- a-plan-s-scenario-table-needs-a-row-for-20261207
- omit-full-research-reports-and-duplicate-20261214

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan approved
- date: 2026-12-16
- session: 01a27d1f-0d91-7776-82a2-e202f6ada3ee
- authority: Yes
- base: 667875bca147a139740995dc13b77d2d3d1a8933
- summary: Decouple Phase 1 backlog triage and slim owner and review ceremony
- status: wanted
- note:
