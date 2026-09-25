## MODIFIED Requirements

### Requirement: Plan Review owns every complete-plan mutation gate

Plan Review SHALL automatically receive the first complete plan from Change
Initiate and every later complete-plan mutation from Change Update. Presiding
Preflight SHALL independently apply and record the canonical complete-plan
readiness result before substantive assessment, rigor selection,
isolated-reviewer configuration, packet freeze, or dispatch. A failed result
SHALL block stability and isolated dispatch; an incomplete first plan SHALL
return to Change Initiate, while a defect introduced by a later Change Update
SHALL return through Change Update.

If an isolated reviewer nevertheless returns a missed eligibility defect, Plan
Review SHALL preserve the defect evidence and the fact that substantive Stage
1 coverage did not begin. It SHALL route an already authorized correction
through the current planning owner and repeat Preflight without presenting the
internal correction as an owner decision. A first-plan producer defect SHALL
return to Change Initiate; a defect introduced by a later Change Update SHALL
return through Change Update.

After that reconciliation, Plan Review SHALL establish the plan-specific
review baseline, calibrate proportional rigor, select isolated or bounded
Stage 1, complete both review stages, and return only a stable plan, exact
correction route, owner decision, or requalification.

Eligible human Feedback, Direction, comments, or a review request concerning a
complete plan SHALL be an explicit Plan Review entry and SHALL enter Stage 2
directly after Preflight preserves its source and authority.

For automatic entry, a plan with `new` coverage and every later plan classified
`effectively new` by replacement-level reframing, extensive interacting
modifications, or cumulative effects SHALL remain bounded when proportional
rigor is Verification and MAY use one context-isolated read-only Stage 1 only
when rigor is Focused, Deep, or Adversarial. Stage 2 SHALL own dispositions and
`plan-review.md`. A reliable later correction SHALL use bounded Stage 1. Human
entry SHALL follow the explicit human-entry rule and exception.

Plan Review SHALL keep planning and implementation read-only and SHALL allow at
most one isolated Stage 1 for the same target and review baseline in one
governed run. The isolated Stage 1 invocation SHALL be terminal after it
returns one labeled advisory packet and SHALL NOT be resumed or followed up.
The presiding main-agent context SHALL perform every bounded Plan Review
without dispatching a reviewer.

Before substantive review or another meaningful dependency fixes a checkpoint
as its baseline or result, the initial complete-plan mutation, Plan Review
record, every successive Change Update correction, bounded recheck, and
permitted follow-up for the same plan SHALL share one governed run and one
unpublished working commit when every amendment-safety predicate passes. Plan
Review SHALL NOT finalize an intermediate commit merely to route an authorized
correction to Change Update. Mere narration of a provisional hash SHALL NOT by
itself create reliance. Once substantive review uses the identity as its
baseline or result, or another meaningful reliance boundary is crossed, the
workflows SHALL preserve that checkpoint regardless of whether it remains
unpublished, dependency-free `HEAD`. The current coherent authorized
correction batch SHALL use one explicitly linked successor. That successor MAY
be amended while it remains provisional and every amendment-safety predicate
passes. If the successor later becomes meaningfully relied upon, the workflows
SHALL preserve it; a later independently authorized coherent batch MAY use the
next linked successor. Successor mechanics SHALL NOT grant correction or
lifecycle authority, create one commit per finding, or turn an unresolved
non-reliance safety failure into automatic permission for another commit.
Plan Review SHALL record execution permission and same-session continuation
policy separately and SHALL NOT infer either from plan stability. When
reconciliation finds repeated scenario names, it SHALL compare those blocks
and require the final accepted result to retain the reviewed occurrence of
each repeated scenario exactly once. It SHALL reject unresolved repeated names
even when strict schema validation passes, except when the current OpenSpec
runtime demonstrably requires temporary pre-archive multiplicity and the
stable plan contains one exact Completion-owned post-synchronization
normalization with direct final-inventory proof.

#### Scenario: Modified requirement contains duplicate scenario meaning
- **WHEN** delta reconciliation finds repeated scenario names whose blocks differ
- **THEN** Plan Review blocks stability until the plan identifies the reviewed occurrence to retain and any runtime-required temporary multiplicity has one exact normalization and final-inventory proof

#### Scenario: Successive plan corrections remain one commit
- **WHEN** Plan Review routes authorized corrections before substantive review or another meaningful reliance fixes the working identity and every amendment-safety predicate passes
- **THEN** every Update return and review record in the current coherent batch amends the same working commit

#### Scenario: Published plan checkpoint cannot be amended
- **WHEN** a correction follows substantive review, publication, dependency, or another meaningful reliance on the plan checkpoint
- **THEN** Plan Review preserves that checkpoint and routes the current coherent authorized correction batch through one explicitly linked successor

#### Scenario: A reviewed successor needs a later correction
- **WHEN** a plan-correction successor has itself become a substantive Plan Review baseline or result and a later correction batch is independently authorized
- **THEN** Plan Review preserves that relied-upon successor, routes the later batch through the next linked successor, and repeats only checks invalidated by that later batch

#### Scenario: First-plan boundary is incomplete
- **WHEN** a first plan has a missing, duplicate, misplaced, unreadable, or
  shorthand-labeled required planning object, an unreconciled delta operation,
  a materially composite task checkbox, or later lifecycle work such as
  requesting, inferring, or recording Human Acceptance in `tasks.md`
- **THEN** Plan Review blocks substantive review and isolated dispatch and
  returns the incomplete plan to Change Initiate

#### Scenario: Complete-plan boundary fails after initiation
- **WHEN** a later complete plan fails the same reconciliation
- **THEN** Plan Review records the defect and routes the exact correction
  through Change Update before selecting or dispatching Stage 1

#### Scenario: Preflight fails before reviewer selection
- **WHEN** the presiding complete-plan reconciliation finds an eligibility defect
- **THEN** Plan Review records the failed observation, dispatches no isolated reviewer, and returns the exact defect to the applicable planning owner for correction and repeated Preflight

#### Scenario: Isolated reviewer exposes a missed eligibility defect
- **WHEN** an isolated reviewer finds a complete-plan boundary defect that presiding Preflight should have detected
- **THEN** Plan Review preserves the evidence and incomplete-coverage limitation, routes the authorized correction through the applicable planning owner, and does not require an owner decision solely to resume Preflight

Plan Review Stage 1 SHALL compare every roadmap-linked complete plan with the
roadmap layer and identify current misalignment, uncertainty, or defects while
treating the initiated OpenSpec change as canonical for change-layer detail.
Initiate SHALL supply the first plan and trace without disposition; Update SHALL
apply only a Stage-2-qualified correction packet and return the complete plan
without independent roadmap assessment. For every Stage 1 issue, Stage 2 SHALL
assess the proposed response's complete impact, including roadmap impact,
classify the response, and present the owner with Roadmap Develop `now` or
`defer/skip` when warranted. A recorded deferral MAY yield standalone
stability only when the plan claims no current roadmap fit and applies no
roadmap lifecycle effect.

When the reviewed plan contains changed delta specifications, Stage 1 SHALL
independently invoke Operations' canonical archive-applicability protocol and
block plan stability on any defect. Plan Review SHALL link that shared
procedure rather than copy it into the skill.

#### Scenario: Simple first complete plan arrives
- **WHEN** Change Initiate automatically hands off a reconciled first complete Apply-ready plan, Preflight records `new` coverage, and proportional factors select Verification
- **THEN** Plan Review Preflight selects bounded Stage 1 and dispatches no reviewer

#### Scenario: Higher-rigor first complete plan arrives
- **WHEN** Change Initiate or Change Update automatically hands off a reconciled plan with `new` or `effectively new` coverage and proportional factors select Focused, Deep, or Adversarial rigor
- **THEN** Plan Review Preflight selects isolated read-only Stage 1 and records proportional rigor

#### Scenario: Bounded Update returns
- **WHEN** Change Update returns a complete factual scope packet and Preflight classifies it as bounded against the plan baseline
- **THEN** Plan Review assesses changed and directly affected context with proportional rigor

#### Scenario: Update makes the plan effectively new
- **WHEN** Change Update returns replacement-level, extensively interacting, or cumulative changes relative to the plan baseline
- **THEN** Plan Review calibrates rigor and selects bounded Verification or isolated higher-rigor Stage 1

#### Scenario: Plan becomes stable
- **WHEN** both stages leave no blocking finding, required correction, stale claim, or owner decision
- **THEN** Plan Review records the stable plan checkpoint and returns control without editing the plan or authorizing execution

#### Scenario: Delta validation and archive applicability disagree
- **WHEN** strict validation passes but a changed `MODIFIED` requirement would omit a current accepted scenario during archive
- **THEN** the Operations protocol exposes the mismatch and Plan Review records a blocking plan defect and routes the exact delta correction before declaring the plan stable

#### Scenario: First complete plan arrives
- **WHEN** Change Initiate checkpoints a reconciled first complete Apply-ready plan
- **THEN** Plan Review Preflight verifies the producer boundary before selecting
  context-integrated or isolated Stage 1 from the recorded proportional rigor
