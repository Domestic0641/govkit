# Converge on govkit advance and tighten rendered cards

## Why
Agents never succeed with `govkit advance` in practice because it refuses pre-open Gate 0 work and uncommitted plan drafts, while start and next hints still steer them to `govkit route`. Rendered cards also show unavailable routes, duplicate record lists, and full Phase-1 intent instructions after Gate 0 is locked.

## What changes
- `govkit advance` works end-to-end from Gate 0 through Gate 7, including Gate 0 intent checking/approval/opening, initial plan submission, and resuming after findings are settled.
- Action start banners, hints, next-step guidance, and hand-over tails point agents to `govkit advance` instead of `govkit route` and manual draft submission, leaving `route` only as an escape hatch for exceptional stops.
- Rendered cards omit unavailable routes, stop injecting `findings` at Gate 0 or `done in place` on normal changes, and drop duplicate `# Records` sections where `Drafts` already lists the exact drafts.
- Expanded View after Gate 0 shows only the unlocked planning steps with a one-line locked-Intent reminder, never repeating Phase-1 intent steps or intent notes in a fresh workspace planner.
- Gate 0 Intent View stays active until Gate 0 is actually approved, rather than flipping to Expanded View whenever items are drafted.

## You will see
- Agents complete governed changes using `govkit advance` from Gate 0 to Gate 7 with `Govkit-Gate:` trailers on commits instead of dozens of `govkit route` calls.
- Starting planning before Gate 0 shows only Intent steps and `govkit advance` without unavailable routes; starting planning after Gate 0 in a workspace shows a much smaller card without repeated Phase-1 steps.
- Kit-text byte limits drop for rendered planning and stage cards.

## Not included
- Changing gate thresholds, mechanical review floors, rating dimensions, or approval authority rules.
- Compacting owner-ask diff formatting, multi-item sequence saving, or the visual framework explorer (`owner-ux-and-visual-explorer`).
- Removing `govkit route` as an internal compatibility or escape-hatch command for exceptional transitions (`withdrawn`, `blocked`, `not accepted`).

## Depends on
none

## Priority
High priority: enables the mechanical gate workflow and lean card surface intended by `mechanical-gates-and-advance`.

## Capability: planning

### Changed requirements

#### Requirement: Planning runs in two code-rendered phases (R15)
Planning uses one compact additive-reveal card and one transition command (`govkit advance <name>`): before Gate 0 approval it reveals only Intent instructions, and after Gate 0 it unlocks Plan and execution-prep instructions with `# Intent` locked by default and without repeating Phase-1 steps or unavailable routes.

##### Scenario: Intent View before Gate 0 approval
- WHEN planning begins before Gate 0 approval (even after items are drafted)
- THEN the card shows only `# Intent` instructions and `govkit advance <name>`, omitting unavailable routes and route-based hints, preventing premature design or task slicing

##### Scenario: Approving a sequence of items
- WHEN the owner approves a proposed sequence of items and chooses what to work on now
- THEN the whole sequence is recorded as lightweight wanted items with its dependencies, and the starting item becomes `change.md`

##### Scenario: Expanded View after Gate 0 approval
- WHEN Gate 0 is approved
- THEN planning unlocks `# Plan` and execution-prep instructions with a one-line locked-Intent note, without repeating Phase-1 Intent instructions, Phase-1 notes, or unavailable routes in either the same session or a fresh workspace session

##### Scenario: Single transition command
- WHEN the agent finishes a step at any gate from Gate 0 through Gate 7 and runs `govkit advance <name>`
- THEN the command validates, commits, evaluates the seven gates from top to bottom (including Gate 0 intent approval/opening, plan submission, and post-findings resume), auto-skips `none`/`skip` gates, dispatches due reviewers or execution loops, and prints a one-line gate trace (`record submit` is optional on the happy path, and CLI guidance points to `govkit advance`)

##### Scenario: Revising Intent after Gate 0
- WHEN `# Intent` in `change.md` is edited after Gate 0 approval
- THEN its hash change automatically invalidates Gate 0 on the next `govkit advance` and triggers a targeted re-approval

##### Scenario: Findings stop work
- WHEN an open finding exists
- THEN `govkit advance` surfaces findings resolution before allowing approval or build gates to pass

## Capability: kit-text

### Changed requirements

#### Requirement: An action is shown only what its stage needs (R5)
The start of an action shows only the inputs, steps, records, and transitions its stage reads or can legally take; other relevant records are counted and can be fetched by one command.

##### Scenario: Other open follow-ups
- WHEN planning starts and shows the follow-ups due under planning’s lookup or pre-scoped rule
- THEN the start counts open follow-ups not shown and names the command that lists them

##### Scenario: Research of other work
- WHEN planning starts
- THEN the start shows the research entries that concern the capabilities the work touches, and the number of the others with the command that shows them

##### Scenario: An input the stage does not read
- WHEN an action starts at a stage that does not read an input
- THEN that input is named in one line and not printed

##### Scenario: Only legal transitions and non-duplicate sections
- WHEN an action card renders for a stage
- THEN it omits unavailable routes, omits legacy `govkit route` hints where `govkit advance` governs, and omits duplicate record lists when the drafts section already prints those drafts

## Capability: proportion
No requirement changes: converging CLI transitions and guidance onto `govkit advance` fulfills existing `proportion` R3 and R4 without changing gate rules or thresholds.

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-19
- session: 35a2a692-48e9-4ae6-ad44-05afec27755b
- authority: Yes and please make sure that there is a live test done where the way the cards are actually rendered and shown to the agent and how the agent responds are observed . Please consider how the original change was approved despite that the solution didn’t work at all
- base: 86de2d9ef5c779c94a3096203eb43a59101af392
- summary: Converge on govkit advance across Gates 0-7 and tighten rendered cards and CLI guidance
- status: wanted
- note:
