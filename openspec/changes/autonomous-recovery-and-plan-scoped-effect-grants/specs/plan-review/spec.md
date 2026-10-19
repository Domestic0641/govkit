## MODIFIED Requirements

### Requirement: Plan corrections are limited to two cycles without recursive review
Plan Review SHALL review the returned plan through bounded Stage 1 and Stage 2
and SHALL allow at most two correction cycles per blocker, counted in
`plan-review.md`. A finding SHALL NOT launch another review context, and Change
Update SHALL NOT certify the correction. A blocker that returns after its
second correction SHALL stop with an exact packet for owner judgment or
requalification.

#### Scenario: Review dispositions an actionable finding
- **WHEN** Plan Review verifies a warranted correction
- **THEN** it records the disposition and routes only a qualified Change Update

#### Scenario: Update return is effectively new
- **WHEN** Preflight cannot bound the returned facts reliably against the current plan baseline
- **THEN** the next Preflight selects isolated Stage 1 from the contained frozen packet

#### Scenario: Automatic bounded return
- **WHEN** an automatic Update return is classified `bounded`
- **THEN** Stage 1 stays context-integrated and no reviewer is dispatched

### Requirement: Plan Review records execution permission separately from stability
Plan Review SHALL record execution permission and same-session continuation
policy separately and SHALL NOT infer either from plan stability. When the
plan is stable and its recorded protected-meaning confirmation includes
execution, Plan Review SHALL launch Change Execute in a fresh session without
another owner question.

#### Scenario: Plan becomes stable under confirmed execution authority
- **WHEN** both stages leave no blocking finding, required correction, stale claim, or owner decision, and the recorded confirmation includes execution
- **THEN** Plan Review records the stable plan checkpoint and launches Change Execute without editing the plan or asking the owner

#### Scenario: Plan becomes stable
- **WHEN** the plan is stable and the recorded confirmation withheld execution or a recorded dependency is unmet
- **THEN** Plan Review records the stable checkpoint and returns control without starting execution

### Requirement: Plan Review routes a bounded Update only with existing authority
Plan Review MAY route a Change Update automatically when the correction
preserves the plan's confirmed protected meaning, including its effect
envelope, and no consequential owner choice remains; the confirmed plan SHALL
be that authority. Otherwise it SHALL stop for authority, human judgment, or
requalification. Findings SHALL NOT grant authority and Plan Review SHALL NOT
mutate planning artifacts.

#### Scenario: AI finding identifies a plan inaccuracy
- **WHEN** Stage 2 verifies a bounded inaccuracy that preserves protected meaning
- **THEN** Plan Review routes Change Update automatically and sends its factual return through Preflight before reviewing the correction

#### Scenario: A setup step is missing
- **WHEN** an escalation shows a remote host lacked a dependency that the envelope's environment setup covers but no task prepared
- **THEN** Plan Review routes Change Update to add the readiness task without asking the owner

#### Scenario: Human feedback suggests a different architecture
- **WHEN** the suggested correction changes protected meaning or leaves a consequential choice
- **THEN** Plan Review records impact and recommendation and stops for exact owner authority or judgment

#### Scenario: The fix needs a larger envelope
- **WHEN** the correction needs a host, effect kind, target or limit the confirmed envelope does not include
- **THEN** Plan Review proposes the envelope change to the owner as a protected-meaning change before Change Update

#### Scenario: Manual review has no correction authority
- **WHEN** an owner-requested Plan Review identifies a warranted correction and the request did not separately authorize mutation
- **THEN** Plan Review records the impact assessment and recommendation and stops for exact owner approval before Change Update

## ADDED Requirements

### Requirement: Plan Review receives Execute escalations in Stage 2
An escalation from Change Execute SHALL enter Plan Review Stage 2 in a fresh
session. Stage 2 SHALL read the escalation record, add a round section to
`plan-review.md` naming it, and disposition it like any Plan Review item. Plan
Review SHALL be the only workflow that returns an execution problem to the
owner, and only when the fix would change protected meaning or a true blocker
remains after its correction cycles.

#### Scenario: Escalation is fixable within protected meaning
- **WHEN** Execute escalates a failure whose fix is a task or setup correction inside the envelope
- **THEN** Plan Review corrects through Change Update and bounded Plan Review, then starts Change Execute, without asking the owner

#### Scenario: A safety escalation arrives
- **WHEN** Execute escalates a privacy, safety, containment or permission failure
- **THEN** Stage 2 first decides whether it is a real safety issue; it treats a non-issue as an ordinary blocker, corrects a real one within protected meaning when a safe fix exists, and otherwise returns it to the owner promptly with the evidence

#### Scenario: Escalation needs protected meaning to change
- **WHEN** the only credible fix changes a requirement, boundary, acceptance criterion or the envelope
- **THEN** Plan Review proposes that change to the owner with the escalation evidence

### Requirement: Plan Review checks the effect envelope and environment readiness
Stage 1 SHALL block a plan whose delivery needs an effect no envelope entry
covers; whose entries are so narrow that an ordinary rerun or setup fix falls
outside them; that covers a production, destructive, private-data or
permission effect only by kind; or that runs a task on another host without
environment-readiness work before it. An envelope larger than the one the
owner confirmed SHALL be treated as a protected-meaning change.

#### Scenario: A remote task lacks readiness work
- **WHEN** a task runs on an RDP host and no earlier task checks or prepares that host's interpreter, dependencies or files
- **THEN** Stage 1 records a blocking finding

#### Scenario: A production effect is covered only by kind
- **WHEN** the envelope's "remote commands" entry would cover a production deployment that is not named
- **THEN** Stage 1 records a blocking finding

### Requirement: Plan correction cycles are justified under the recovery standard
Each Plan Review correction cycle SHALL rest on a stated cause and a new
correction with a credible chance of working, under the recovery standard.
Stage 2 SHALL read the review record and earlier escalations and record
whether each blocker is genuinely new or a recurrence; a recurrence SHALL
continue that blocker's count and a genuinely new blocker SHALL start a new
one. The stop packet SHALL show the evidence from every attempt.

#### Scenario: The same blocker keeps returning
- **WHEN** a blocker returns after its second correction, whether found in review or escalated again by Execute
- **THEN** Plan Review makes no further cycle and returns the exact packet with every attempt's evidence to the owner

#### Scenario: A genuinely new blocker appears
- **WHEN** an escalation's blocker differs in cause from every blocker in the record
- **THEN** Stage 2 records it as new and it gets its own two cycles

### Requirement: In-envelope plan mechanics are corrections within protected meaning
Corrections to tasks, setup or environment-readiness steps, a test method
whose replacement proves the same obligation, ordering, and retry or time
limits inside the confirmed envelope SHALL be treated as preserving protected
meaning. An Execute escalation under confirmed execution authority SHALL NOT be
an owner-requested manual review.

#### Scenario: A rerun limit is too tight
- **WHEN** an escalation shows a retry limit inside the envelope left no room for an ordinary setup fix
- **THEN** Plan Review routes Change Update to adjust it without asking the owner
