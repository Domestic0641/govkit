## MODIFIED Requirements

### Requirement: Governing workflows share the method without invoking the direct entry point

Change Initiate SHALL hand its first complete frozen plan automatically to Plan
Review and SHALL NOT review or disposition it internally. Preflight SHALL
record `new` coverage, calibrate proportional rigor, keep Verification-tier
Stage 1 context-integrated, and select isolated read-only Stage 1 only for
Focused, Deep, or Adversarial rigor. Roadmap Develop SHALL apply the shared
review architecture internally at its own strategic boundary and SHALL NOT
invoke the owner-facing Plan Review entry point.

#### Scenario: Initiation completes its first plan
- **WHEN** Change Initiate checkpoints a complete Apply-ready plan
- **THEN** it automatically hands off to Plan Review, which selects context-integrated Verification or isolated higher-rigor Stage 1 from the recorded Preflight result

#### Scenario: Roadmap mutation completes
- **WHEN** Roadmap Develop checkpoints an authorized roadmap mutation
- **THEN** it uses its internal Review procedure without invoking Plan Review

### Requirement: Plan Review owns every complete-plan mutation gate

Plan Review SHALL automatically receive the first complete plan from Change
Initiate and every later complete-plan mutation from Change Update. It SHALL
run Preflight from the result and its verified review-scope packet, establish
the plan-specific review baseline, calibrate proportional rigor, select
isolated or bounded Stage 1, complete both review stages, and return only a
stable plan, exact correction route, owner decision, or requalification.

Eligible human Feedback, Direction, comments, or a review request concerning a
complete plan SHALL be an explicit Plan Review entry and SHALL enter Stage 2
directly after Preflight preserves source and authority.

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

The initial complete-plan mutation, Plan Review record, every successive Change
Update correction, bounded recheck, and permitted follow-up for the same plan
SHALL share one governed run and one unpublished working commit. Plan Review
SHALL NOT finalize an intermediate commit merely to route an authorized
correction to Change Update. While amendment remains safe, Change Update SHALL
amend that working commit and return it to Plan Review; the loop SHALL finalize
one durable commit only when stable or stopped. If publication, a dependent
commit, or another verified safety condition prevents amendment, the workflows
SHALL preserve the predecessor and consolidate all remaining corrections in
one explicitly linked successor. Plan Review SHALL record execution permission
and same-session continuation policy separately and SHALL NOT infer either from
plan stability.

#### Scenario: Successive plan corrections remain one commit
- **WHEN** Plan Review routes multiple authorized corrections through Change Update while the working commit remains unpublished and safe to amend
- **THEN** every Update return and review record amends the same working commit and stability finalizes exactly one durable commit

#### Scenario: Published plan checkpoint cannot be amended
- **WHEN** a correction loop starts from a published or depended-on plan checkpoint
- **THEN** the checkpoint remains unchanged and all remaining corrections converge in one explicitly linked successor commit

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
- **WHEN** Change Initiate automatically hands off its first complete Apply-ready plan, Preflight records `new` coverage, and proportional factors select Verification
- **THEN** Plan Review Preflight selects bounded Stage 1 and dispatches no reviewer

#### Scenario: Higher-rigor first complete plan arrives
- **WHEN** Change Initiate or Change Update automatically hands off a plan with `new` or `effectively new` coverage and proportional factors select Focused, Deep, or Adversarial rigor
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

## ADDED Requirements

### Requirement: Human Plan Review entry is always bounded

Plan Review SHALL treat eligible Feedback, Direction, comments, and direct
owner invocation as human entry. Human entry SHALL always run Stage 1 in the
presiding context and SHALL NOT dispatch `stage-1-reviewer`, regardless of
whether the target is a first complete plan, lacks a prior review baseline, or
would otherwise be effectively new, unless that same invocation explicitly
requests isolated, fresh, or sub-agent review. Plan Review SHALL still calibrate
proportional rigor, inspect the complete necessary scope, preserve supplied
human input for Stage 2, and record that the result is bounded rather than
independent.

Only automatic entry from a frozen Change Initiate or Change Update mutation
handoff MAY select isolated Stage 1 under the shared Preflight criteria, and
automatic Verification-tier review SHALL remain bounded.

#### Scenario: Owner directly requests first-plan review
- **WHEN** the owner invokes Plan Review for an eligible first complete Apply-ready plan
- **THEN** Plan Review selects bounded Stage 1 in the presiding context and dispatches no isolated reviewer

#### Scenario: Human input concerns an effectively new plan
- **WHEN** eligible human entry concerns a complete plan whose coverage would be effectively new under automatic entry
- **THEN** Plan Review expands bounded inspection and rigor as required without enabling isolation

#### Scenario: Initiation hands off the first plan automatically
- **WHEN** Change Initiate freezes its first complete plan and enters Plan Review automatically
- **THEN** Plan Review records `new` coverage, keeps Verification bounded, and may select isolated Stage 1 only for Focused, Deep, or Adversarial rigor under the shared criteria

#### Scenario: Owner explicitly requests fresh plan review
- **WHEN** the direct human invocation instructs Plan Review to use isolated, fresh, or sub-agent review
- **THEN** Plan Review dispatches isolated read-only Stage 1 and gains no Change Update or execution authority

### Requirement: Plan Review verifies roadmap fit without mirrored plan detail

For an initiated roadmap-linked change, Plan Review SHALL treat the OpenSpec
artifacts as canonical for detailed change-layer outcome, requirements, design,
tasks, documentation plan, evidence, and acceptance. It SHALL compare that
meaning with roadmap-layer objective, item identity/link, sequence,
dependencies, lifecycle status, inter-item boundaries, and later-item
relationships without requiring the roadmap item to mirror plan wording.

A plan refinement that preserves every roadmap-layer fact SHALL require no
roadmap mutation. Stage 1 SHALL report current mismatch or uncertainty. Stage 2
SHALL determine whether the proposed response has a strategic roadmap effect
and, when it does, produce an exact Roadmap Develop recommendation plus
update-now or defer/skip choice. An owner-
chosen deferral SHALL permit standalone plan stability only when the plan and
review record state the exact divergence, claim no current roadmap fit, and
exclude roadmap lifecycle effects.

#### Scenario: Detailed plan remains within the roadmap boundary
- **WHEN** a complete plan adds or changes detailed change-layer meaning while preserving every roadmap-layer fact
- **THEN** Plan Review verifies fit from the authoritative layers and does not require a roadmap synchronization edit

#### Scenario: Plan changes a roadmap-layer fact
- **WHEN** review finds that the plan changes or conflicts with objective, identity/link, sequence, dependency, status, inter-item boundary, or later-item relationship
- **THEN** Plan Review recommends Roadmap Develop and asks whether to update now or defer/skip the roadmap effect

#### Scenario: Owner accepts standalone divergence
- **WHEN** the owner defers or skips a recommended roadmap update and the plan records the exact divergence and prohibited roadmap effects
- **THEN** Plan Review may assess standalone stability without representing the change as roadmap-aligned
