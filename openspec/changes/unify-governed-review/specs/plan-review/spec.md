## ADDED Requirements

### Requirement: Plan Review owns the complete pre-execution review gate

Plan Review SHALL own review classification, initial review, source-specific
dispositions, bounded plan correction review, and stable-plan return for one
complete frozen pre-execution plan. It SHALL support autonomous triggers from
Change Initiate and direct `owner-requested` review without creating another
lifecycle phase.

For an autonomous trigger, Plan Review SHALL classify `required`,
`recommended`, or `not needed` from consequences, uncertainty, reversibility,
and decision cost. Direct eligible owner-requested Plan Review SHALL always run
and SHALL retain trigger `owner-requested`. Plan Review SHALL keep planning
artifacts and implementation read-only.

#### Scenario: Initiation reaches the Plan Review gate
- **WHEN** Change Initiate checkpoints the first complete Apply-ready plan
- **THEN** Plan Review classifies and processes that frozen plan before execution can be approved

#### Scenario: Direct owner review is requested
- **WHEN** the owner invokes Plan Review for an eligible complete frozen plan
- **THEN** Plan Review records `owner-requested` and runs initial isolated review regardless of an earlier autonomous `not needed` result

#### Scenario: Recommended review is declined
- **WHEN** autonomous Plan Review records `recommended` and the owner declines the recommendation
- **THEN** Plan Review records `declined` separately from `not needed`, launches no reviewer, and returns the unchanged plan through the stable-plan gate

#### Scenario: Plan Review has no correction
- **WHEN** review and material feedback leave no blocking finding or unresolved decision
- **THEN** Plan Review returns a stable plan to the plan approval or execution boundary

#### Scenario: Plan Review cannot edit the plan
- **WHEN** Plan Review dispositions a warranted correction
- **THEN** it routes authorized planning mutation to Change Update and remains read-only

## MODIFIED Requirements

### Requirement: Plan review uses the pre-execution feedback record

The governing Plan Review workflow SHALL write `plan-review.md` with the
trigger, checkpoint, packet manifest, reviewer configuration and limitations,
findings, evidence, verdict, and status. It SHALL preserve material human
feedback, governing dispositions, owner decisions, correction checkpoints,
affected-surface sets, bounded correction-review results, and revision and
validation history in that same pre-execution record. The reviewer SHALL NOT
write repository files.

#### Scenario: Existing human feedback is already recorded
- **WHEN** Plan Review runs after pre-execution human feedback was assessed
- **THEN** it appends the applicable initial or bounded review result without replacing the feedback, disposition, decision, or revision history

#### Scenario: Manual review is pending
- **WHEN** an initial review packet must be carried to a fresh task
- **THEN** Plan Review may record the pending packet and status before reviewer output arrives

#### Scenario: Corrected plan returns
- **WHEN** Change Update returns a correction checkpoint and affected-surface set
- **THEN** Plan Review records their identity and the bounded review result before declaring the plan stable

### Requirement: Direct review returns findings without recursive review

Plan Review SHALL record and disposition `Ready` results, optional advice,
actionable reviewer findings, and material owner Feedback through the shared
review-and-response method. It SHALL route an authorized warranted correction
to Change Update and SHALL review the returned correction over its changed
surfaces and directly imported context.

Plan Review SHALL launch at most one isolated reviewer for an initial review
episode. Findings, Change Update, or bounded correction review SHALL NOT cause
another isolated reviewer. When a correction occurs before any review
checkpoint, the corrected plan SHALL return to the initial Plan Review gate;
when a checkpoint already exists, it SHALL receive bounded non-independent
Plan Review.

#### Scenario: Review is ready
- **WHEN** initial or bounded review has no actionable finding or unresolved material feedback
- **THEN** Plan Review records the stable result and returns control without invoking Update

#### Scenario: Optional advice remains informational
- **WHEN** review returns only optional advice and the owner has not asked to pursue it
- **THEN** Plan Review records `not pursued` and returns the stable plan without mutation

#### Scenario: Review dispositions an actionable finding
- **WHEN** the reviewer returns a Blocking, Should fix, or possible Human judgment finding
- **THEN** Plan Review verifies the material claim, records its governing disposition, and routes only an authorized warranted correction to Change Update

#### Scenario: Update returns after initial review
- **WHEN** Change Update mutates a plan with an existing Plan Review checkpoint
- **THEN** Plan Review performs bounded non-independent review without launching another isolated reviewer

#### Scenario: Update returns before any review checkpoint
- **WHEN** a complete plan is corrected before initial review has produced a checkpoint
- **THEN** the corrected frozen plan re-enters the initial Plan Review gate

### Requirement: Governing workflows share the method without invoking the direct entry point

Change Initiate SHALL hand its first complete frozen plan to the Plan Review
gate rather than run or disposition review internally. Roadmap Develop SHALL
continue to apply one internal independent challenge at its own approval
boundary and SHALL NOT invoke the owner-facing Plan Review entry point.

#### Scenario: Initiation completes its first plan
- **WHEN** Change Initiate checkpoints a complete Apply-ready plan
- **THEN** it stops at Plan Review with no internal reviewer, finding disposition, or plan correction

#### Scenario: Roadmap development recommends review
- **WHEN** Roadmap Develop autonomously classifies a strategic recommendation as `recommended`
- **THEN** it follows its own owner-choice and no-write boundary while using the shared initial-review packet and output contract

## REMOVED Requirements

### Requirement: Direct review uses the shared advisory method

**Reason:** Initial-review mechanics now belong to the shared
`governed-review` capability and Plan Review gate, which also owns autonomous
plan review and bounded correction review.

**Migration:** Plan Review applies the shared review-and-response standard for
initial isolated review and uses bounded same-context review after a plan
mutation.
