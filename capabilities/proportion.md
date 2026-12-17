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

(plan `mechanical-gates-and-advance`)

### Requirement: The ratings decide which steps are done (R3)
Seven stateless mechanical gates (0. Intent, 1. Research, 2. Design Stop, 3. Plan Review, 4. Pre-Build Stop, 5. Execution, 6. Delivery Review, 7. Completion) evaluate committed `change.md` section hashes, observed repository state, and recorded ratings to decide each step, with mechanical floors that cannot be bypassed by self-ratings.

#### Scenario: Gate 0 — Intent
- WHEN `# Intent` is new or its hash changed since the last approved commit
- THEN Gate 0 stops for owner approval and prints the one-line projected gates; if `# Intent` is unchanged, Gate 0 is satisfied

#### Scenario: Gate 1 — Research
- WHEN research is needed
- THEN Gate 1 runs inline for bounded checks or dispatches a research worker for broad cross-module audits or external sources (with outside sources proportional to the lower of openness and risk)

#### Scenario: Gate 2 — Design Stop
- WHEN `# Plan` contains `Ask:` design tradeoffs or unapproved always-ask actions, or openness is middle or high
- THEN Gate 2 stops for owner approval; otherwise Gate 2 skips

#### Scenario: Gate 3 — Plan Review
- WHEN risk and openness are low, the change is localized, and no protected spec/policy surface (`capabilities/`, `govkit/cards/`, `govkit/rules/`, `govkit/config/gates.yaml`, `govkit.yaml`) is touched
- THEN Gate 3 returns `none`; otherwise Gate 3 dispatches an isolated plan reviewer (no same-context plan review)

#### Scenario: Gate 4 — Pre-Build Stop
- WHEN Gate 2 was skipped and Gate 3 ran `isolated`, or Gate 3 altered approved meaning or scope
- THEN Gate 4 stops for owner approval before building; otherwise Gate 4 auto-proceeds (mutually exclusive with Gate 2 on the happy path)

#### Scenario: Gate 5 — Execution
- WHEN tasks are ready to build
- THEN nothing is built before the required pre-build gate passes, and Gate 5 routes execution to in-context, worker, or `loop.mjs` based on task count, file count, verification kind, and complexity

#### Scenario: Gate 6 — Delivery Review
- WHEN delivery is checked
- THEN `deliver-check` always runs first; Gate 6 returns `isolated` when risk is high, `deliver-check` raises flags, a protected spec/policy surface is touched, or the diff exceeds threshold (tighter when executed in-context), `same-context` only when an isolated worker/loop wrote the code, and `none` only for small, low-risk, clean in-context edits

#### Scenario: Gate 7 — Completion
- WHEN delivery passes Gate 6
- THEN Gate 7 returns `owner-accept` when risk or reach is middle or high, manual `owner`-confirmed scenarios exist, or waivers or text-limit raises are present; otherwise Gate 7 returns `auto-merge`

#### Scenario: Mechanical floors cannot be bypassed
- WHEN a change touches `capabilities/`, `govkit/cards/`, `govkit/rules/`, `govkit/config/gates.yaml`, `govkit.yaml`, or exceeds diff thresholds
- THEN Gates 3 and 6 force `isolated` review regardless of low agent self-ratings

#### Scenario: Declarative gate config and human inspection
- WHEN the owner inspects or updates gate rules, thresholds, protected surfaces, or recordkeeping requirements
- THEN those rules live in `govkit/config/gates.yaml` (validated fail-closed on load, not hardcoded in JS) and `govkit framework [gates|cards|rules|records|profiles]` prints them readably alongside cards, rules, records, and profiles

(plan `mechanical-gates-and-advance`)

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
