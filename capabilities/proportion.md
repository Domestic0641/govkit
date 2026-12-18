# proportion

## Requirements

### Requirement: Work is rated for risk, openness and reach (R1)
Every piece of work is rated low, middle or high on three factors, and the owner sees the ratings with their reasons in every ask.

#### Scenario: Risk
- WHEN risk is rated
- THEN three questions are answered: can the work be undone, would a mistake be noticed at once, and how much do the project's objectives stand to gain or lose on the work being done well; the worst answer is the rating

#### Scenario: A check or a guard is weakened
- WHEN the work weakens or removes a check or a guard
- THEN its risk is at least middle

#### Scenario: Harm that cannot be undone or falls outside the project
- WHEN the work cannot be undone, or a mistake in it would affect other people, other projects, live data, money or anything published
- THEN its risk is high

#### Scenario: Openness
- WHEN openness is rated
- THEN it is rated for the problem as the owner brings it: low when the problem allows one obvious answer, middle when it allows a few, high when it allows many or the problem itself is still to be defined; choosing an answer does not lower it

#### Scenario: Reach
- WHEN reach is rated
- THEN it counts the parts of the project the work touches that are in use and depend on each other: low for one part, middle for a few or for one part that others depend on, high for many or for a part that everything uses; removing what nothing uses adds no reach

#### Scenario: A requirement change
- WHEN the work adds, changes or removes a requirement
- THEN it is rated by the same questions as any other work, asked of what that requirement governs

#### Scenario: Who rates
- WHEN work is rated
- THEN the session that plans it rates it, never the worker that will carry it out

(plan `levels`)

### Requirement: A rating follows the facts (R2)
The ratings for what is starting now are given before Gate 0 approval, made firm once the parts the work affects are listed, and after Gate 0 follow a one-way ratchet: the agent may escalate rigor or ratings on new facts, and only the owner may relax a gate or lower a rating.

#### Scenario: Rating before Gate 0
- WHEN `# Intent` is drafted for work starting now
- THEN the starting item is rated for risk, openness and reach, each with its own line of reason, before Gate 0 approval; future queued items need not be rated yet

#### Scenario: The ask at Gate 0
- WHEN the owner is asked to approve `# Intent` at Gate 0
- THEN the ask shows the ratings for what starts now, each with its reason, and a one-line projection of the gates that follow

#### Scenario: Firm ratings from parts affected
- WHEN `# Plan` lists the parts affected
- THEN reach is rated from that list and risk from the chosen approach, with a line of reason for each; any owner stop at Gate 2 or Gate 4 shows the firm ratings

#### Scenario: One-way ratchet on new facts
- WHEN a fact shows after Gate 0 that a rating or gate rigor is too low
- THEN the agent escalates it and records why, the newly required gate runs before work goes on, and the owner is told at the next stop or report

#### Scenario: A rating that looks too high
- WHEN the agent finds after Gate 0 that a rating is too high
- THEN it says so and why, and the gate rigor stays until the owner relaxes it

#### Scenario: Cost alone
- WHEN the only reason to relax a rating or gate is that the work would be cheaper
- THEN the rating and gate stay as they are

#### Scenario: Rating dimensions validated by project evidence
- WHEN the gate-input schema is finalized in planning for this item
- THEN the rating dimensions and gate decision rules are audited against completed `plans/` ledgers and diffs, distinguishing measured patterns from policy choices where retrospective review exposure confounds statistical separation, and the owner confirms the retained dimensions and mechanical floors

#### Scenario: The owner overrides a rating or gate
- WHEN the owner says to raise or lower a rating or override a gate
- THEN it is changed at once, the owner's words are recorded with it, and nothing already approved is approved again

#### Scenario: Phase 1 ratings seed the monotonic ratchet
- WHEN planning starts in a change worktree after Gate 0
- THEN the Phase 1 ratings are persisted on the change branch and seed the monotonic ratchet floor, so no Phase 1 rating can be lowered on the first plan draft or later without the owner's words

(plan `plan-review-freshness-and-ratchet`)

### Requirement: The ratings decide which steps are done (R3)
Which steps a piece of work goes through—workspace creation, planning depth, plan review, build approval, research mode, execution mode, verification review, and completion—follow from its ratings (`risk`, `openness`, `reach`), protected surfaces, and mechanical gate criteria in `gates.yaml` without arbitrary file-count cutoffs; every gate has a plain-English name (`Intent`, `Research`, `Planning`, `Plan Review`, `Build Approval`, `Execution`, `Verification`, `Completion`), and `govkit framework gates` generates a plain-English overview of each gate's criteria, logic, decision, and consequences directly from the live policy.

#### Scenario: Ultra-light in-context planning
- WHEN `risk = low`, `openness = low`, `reach = low`, and no protected surface is touched
- THEN the initial session stays active, Planning uses an ultra-light `# Plan` (brief task and proof), Plan Review is skipped, and Intent approval satisfies Build Approval with no second owner stop before execution

#### Scenario: Full planning and review
- WHEN `risk >= middle`, `openness >= middle`, `reach >= middle`, or a protected surface is touched
- THEN a dedicated workspace is opened, Planning writes a full plan, Plan Review is required, and Build Approval stops for the owner's yes before execution

#### Scenario: Plain-English gate overview generated from framework
- WHEN the owner or an agent runs `govkit framework gates`
- THEN the command outputs each named gate in plain English—its name, the criteria and logic it uses, the decision it makes, and its consequences—generated directly from the active gate policy and evaluator

(plan `unified-planner-and-fast-execution`)

### Requirement: Every path leaves the same trace (R4)
Every change leaves the same core trace in `change.md`, its records, and compact `Govkit-Gate:` commit trailers, without creating new per-gate prose templates or sections for skipped gates.

#### Scenario: Compact gate trailers
- WHEN `govkit advance` evaluates and completes a gate
- THEN the gate outcome is recorded as a compact `Govkit-Gate:` commit trailer rather than a separate prose template

#### Scenario: A gate that is skipped
- WHEN a gate returns `none` or `skip`
- THEN `govkit advance` auto-skips it and no record carries a section for it

#### Scenario: What a record must hold
- WHEN `govkit advance` checks records before moving on
- THEN it validates only the sections due for the current gate and active `change.md` state

#### Scenario: A worker dispatched by a gate
- WHEN a gate dispatches a worker or reviewer
- THEN it is started through the kit, named by its role, and its cost is measured

(plan `mechanical-gates-and-advance`)
