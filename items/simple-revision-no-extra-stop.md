# Separate implementation details from meaning and avoid extra stops

## Why
Implementation file lists and kit-text proof tables sit inside the approved meaning slice, so adding a single test fixture or fix-up file during execution forces an owner re-approval—even on simple plans whose plan was never shown to the owner. Counting every task in one execution-findings cycle as a separate round also triggers spurious owner stops.

## Contributes to
- planning: Draws a clear boundary between observable protected meaning and implementation listings, catches tasks that hand-edit requirements, and fixes plan-revision path parsing and ask-first switching.
- owner-approvals: Keeps simple-plan in-scope revisions to one owner stop, preserves recorded approvals across restarts, shows only what changed on a revised ask, and aligns check text with actual review routing.
- review: Counts one execution-findings cycle as a single round instead of one per task and lets the kit decide revised-plan re-checks consistently.
- Objective: Owner's time and Outcome — stops routine implementation escalations from interrupting the owner while keeping real meaning and scope boundaries strictly protected.

## What changes
- Affected file lists and kit-text proof tables are treated as implementation listings outside owner-approved meaning, so amending them without changing observable behavior, items, scenarios, exclusions, owner decisions, or restricted actions requires no owner stop.
- In-scope revisions to a simple plan's affected parts or tasks proceed without a second owner approval, while revisions that raise ratings, add a restricted action, hand-edit requirements, or step outside the approved item still stop and ask the owner.
- One execution-findings cycle counts as one round toward the two-round owner stop regardless of how many tasks it returned, while distinct unsupervised retries still count together.
- Revised-meaning asks show only what changed and match the actual re-check decision, unapproved review-first plans can switch to ask-first when openness rises, restarting an action preserves the recorded yes, and plan-revision checks handle backticked commands, already-deleted paths, and raised simple plans cleanly.

## Why this is the least
Simple-plan stops, protected-meaning boundaries, and execution-findings round inflation all stem from the same blurred line between owner-approved meaning and implementation details; settling them together removes the spurious stops in one coherent change.

## You will see
- Adding a fix-up task or test fixture file to affected parts during execution commits and continues without asking the owner again on both simple and beyond-simple plans, while changing observable behavior, ratings, or restricted actions still stops.
- Returning several tasks in one execution-findings route counts as one round, revised asks show only the delta, and focused planning, approval, and round-count tests pass.

## Not included
- Automatically selecting done-in-place work or scoped owner waivers (covered by `automatic-in-place`).
- Changing fresh delivery-reviewer rules for task differences or re-reviews (covered by `verification-integrity`).

## Depends on
none

## Capability: planning
### Changed requirements

#### Requirement: The meaning is measured by what the owner will observe (R9)
The meaning says, for each scenario, what the owner will see or be able to do, not which test runs.

##### Scenario: How a scenario is shown
- WHEN the meaning says how a scenario will be shown
- THEN it names what the owner will observe, and no test, file or command

##### Scenario: A test detail changes
- WHEN a test or other implementation detail has to change during the work
- THEN it is corrected as implementation and is not put to the owner as a change of meaning

##### Scenario: Implementation listings stay outside meaning
- WHEN a plan revision only updates implementation listings such as affected file lists or kit-text proof rows without changing observable behavior, items, scenarios, exclusions, owner decisions, or restricted actions
- THEN it is corrected as implementation and is not put to the owner as a change of meaning

## Capability: owner-approvals
No requirement changes: aligns simple-path revision routing, approval preservation on restart, revised-ask deltas, and check wording with existing R6 and R8 while keeping every guard on ratings, restricted actions, and item scope.

## Capability: review
### Changed requirements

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
- THEN each distinct cycle counts once toward the same stop regardless of how many tasks were returned in one execution-findings route, and duplicate reports of one attempt do not count twice

##### Scenario: Progress survives an answer
- WHEN another correction is proposed after the first
- THEN show what changed, what recurred and why the earlier correction fell short, retaining that history across answers and restarts
- THEN before a third correction or any stalled repeat require a recorded cause assessment and a changed recovery approach or stop for direction; an answer resets only the applicable owner counter

## Follow-ups taken up
- allow-a-plan-revision-to-cite-paths-alre-20261212
- parseparts-in-govkit-bin-lib-plan-mjs-tr-20261210
- count-one-execute-findings-route-as-one-20261213
- the-kit-should-decide-the-re-check-of-a-20261208
- the-owner-text-for-a-revised-meaning-say-20261209
- a-revised-meaning-s-ask-shows-only-what-20261208
- an-unapproved-review-first-plan-cannot-s-20261213
- catch-plan-tasks-that-hand-edit-requirem-20261212
- restarting-an-action-on-an-open-change-d-20261207
- the-plan-check-in-record-submit-record-c-20261207
- a-plan-in-govkit-whose-simple-path-was-r-20261207
- have-plan-written-check-refuse-to-call-t-20261209

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-14
- session: e8803a24-6f6b-4a7c-9e8e-d322ff9e781b
- authority: Yes
- base: 6c2158e58ac98393d39a149a8b1ddc3f7af5bce0
- summary: Separate implementation details from meaning and avoid extra stops
- status: wanted
- note:
