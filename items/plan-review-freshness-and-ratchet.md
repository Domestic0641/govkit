# Enforce plan-review freshness and Phase 1 rating ratchet

## Why
Today, raising a plan's openness after a pre-approval review or approving a changed Meaning after a pre-approval review fails to trigger a fresh challenge review, while a planner can still hand out unnecessary isolated plan reviews when an in-context re-check is due. In addition, Phase 1 ratings live only in the intake session's start record, allowing a new planner worktree to lower a Phase 1 rating without owner approval.

## What changes
- A fresh independent plan review is required whenever the review level rises above prior independent reviews (for example, from `review` to `challenge`), or when a plan receives its first Meaning approval after a pre-approval review changed the Meaning without an approved in-context re-check.
- Handing a plan review to an isolated reviewer is refused when no fresh review is due, directing the planner to re-review in context unless the owner explicitly requested a fresh review.
- Phase 1 ratings are persisted onto the change branch when planning starts in a change worktree and seed the monotonic rating ratchet, so no Phase 1 rating can be lowered without the owner's words.

## You will see
- Raising `openness` from `low` to `middle` after a `review`-level plan review triggers a full fresh `challenge` plan review automatically, matching the approval text.
- Attempting to hand out an isolated plan review when only an in-context re-check is due fails cleanly with guidance to re-review in context.
- Attempting to lower a Phase 1 rating in a newly opened planner worktree without `--owner` is refused by the ratchet.

## Not included
- Changes to delivery-review freshness rules or task execution loop behavior.
- Changes to card, rule, or template prose (enforced purely in kit commands and evaluators).
- Retroactive migration of already-open or completed change branches.

## Depends on
none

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

##### Scenario: Review level raised after an earlier independent review
- WHEN an earlier independent plan review ran at a lower level (such as `review`) and the plan's current ratings require a higher level (such as `challenge`)
- THEN the next plan review requires a full fresh reviewer at the higher level rather than an in-context or bounded re-review

##### Scenario: First approval after a pre-approval review changed the meaning
- WHEN a plan was reviewed before owner approval, its meaning changed after that review, and the owner then approves the meaning for the first time
- THEN the next plan review requires a fresh reviewer unless the approval explicitly authorizes an in-context re-check

##### Scenario: No unnecessary isolated plan review hand-over
- WHEN a plan review does not require a fresh reviewer
- THEN handing the plan review to an isolated reviewer is refused with guidance to re-review in context, unless the owner explicitly requested a fresh reviewer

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

##### Scenario: Phase 1 ratings seed the monotonic ratchet
- WHEN planning starts in a change worktree after Gate 0
- THEN the Phase 1 ratings are persisted on the change branch and seed the monotonic ratchet floor, so no Phase 1 rating can be lowered on the first plan draft or later without the owner's words

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-18
- session: 52ada0b9-de70-4d4e-8b59-af3bf1ce0172
- authority: yes
- base: cf07866460eb964ec8e81c1add89c2b440eed141
- summary: Enforce level-aware and post-review-approval plan-review freshness, refuse unnecessary isolated plan-review hand-overs, and seed Phase 1 ratings into the monotonic ratchet.
- status: wanted
- note:
