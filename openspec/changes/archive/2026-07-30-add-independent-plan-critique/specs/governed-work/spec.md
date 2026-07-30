## MODIFIED Requirements

### Requirement: Owner controls post-execution feedback handling

The governance contract SHALL distinguish feedback from direction for owner
input about complete plans and executed work. Feedback SHALL request
assessment and a governing recommendation without mutation authority. Clear
direction SHALL authorize the smallest bounded correction it identifies,
subject to ordinary scope, consequence, safety, and lifecycle rules. Material
input that could reasonably be either SHALL be clarified before mutation.

The governing agent SHALL classify the requested correction as within the
existing intended result or as a substantive change to that result. For
planning, a correction within existing intent improves expression without
changing what is planned; for execution, it aligns delivery to the approved
plan. A substantive change of intent changes what the plan is intended to
achieve and SHALL revise the plan before delivery aligns to the new result.
Intent classification SHALL NOT replace separate consequence and authority
assessment.

The governing agent SHALL request human judgment only when evidence,
applicable requirements and standards, and existing owner decisions do not
determine one authorized response; more than one credible response remains;
and the choice materially affects a consequential boundary. The request SHALL
state the exact decision, credible options, material consequences, evidence
and uncertainty, the recommended option and reason, and what remains blocked.

Before execution, the governing workflow SHALL record material feedback,
independent review, dispositions, decisions, and revisions in
`plan-review.md`. Once execution begins, it SHALL record material feedback and
findings in `findings.md` and proof in `evidence.md`.

#### Scenario: Owner requests assessment

- **WHEN** the owner presents an observation, concern, or suggestion without directing a correction
- **THEN** the governing agent investigates as needed and recommends no change or the smallest correction without treating the feedback as mutation authority

#### Scenario: Owner directs correction within existing intent

- **WHEN** the owner clearly directs a correction that preserves the intended result and no unresolved consequential choice remains
- **THEN** the governing workflow takes the smallest authorized lifecycle route without asking whether the owner wanted assessment instead

#### Scenario: Owner changes intended result

- **WHEN** direction changes the result or product the plan is intended to achieve
- **THEN** the governing workflow routes planning through Change Update before execution aligns delivery to the revised intent

#### Scenario: Material input is ambiguous

- **WHEN** the input could reasonably be feedback or direction and the alternatives would produce materially different action
- **THEN** the governing agent explains the ambiguity and obtains clarification before mutation

#### Scenario: Within-intent approach has a new consequence

- **WHEN** an approach correction preserves the intended result but introduces a consequential effect outside existing authority
- **THEN** the agent requests the required human judgment rather than treating intent preservation as sufficient authority

#### Scenario: Evidence resolves possible human judgment

- **WHEN** focused investigation determines one response from evidence, requirements, standards, and existing owner decisions
- **THEN** the agent resolves and records the item without asking the owner to decide it again

#### Scenario: Human judgment remains necessary

- **WHEN** more than one credible response remains and the choice materially affects a consequential boundary
- **THEN** the agent presents the exact decision, options, consequences, evidence, recommendation, and blocked effect

#### Scenario: Feedback arrives before execution

- **WHEN** material human feedback or independent review concerns a complete pre-execution plan
- **THEN** the governing workflow records it and its disposition in `plan-review.md`

#### Scenario: Feedback arrives after execution begins

- **WHEN** material human feedback or review findings concern executing or executed work
- **THEN** the governing workflow records the items in `findings.md` and the resulting proof in `evidence.md`

#### Scenario: Completed execution receives no feedback

- **WHEN** no owner feedback is supplied after completion
- **THEN** the ordinary independent Change Review and owner-acceptance gates continue unchanged
