## ADDED Requirements

### Requirement: Human and agent review input share disposition but not authority

Review input SHALL use the same source-preserving handling method at an active
Roadmap, Plan, or Change Review gate. Eligible human Feedback and qualified
human Direction SHALL enter Stage 2 directly. Upstream verification output and
review-workflow findings SHALL originate in Stage 1. The method SHALL preserve
source, stable label, evidence, confidence or limitation, and suggested remedy.

Stage 2 SHALL use one evidence, protected-meaning, consequence, and disposition
method while keeping authority distinct. That method SHALL include the full
impact assessment, response classification, governing response,
affected-surface set, disposition, authority determination, and lifecycle
route. Feedback and agent findings SHALL be advisory; qualified Direction MAY
supply exact authority; and the presiding workflow MAY already possess
authority for a bounded correction. No source or recommendation SHALL be
converted into a broader authority class for convenience.

A human request to perform review SHALL authorize review-owned inspection,
findings, recommendations, dispositions, records, and exact governed-workflow-
run checkpointing only. It
SHALL NOT imply permission for roadmap, planning, implementation, acceptance,
or completion mutation unless the same Direction separately grants that exact
qualified authority.

#### Scenario: Human and review workflow suggest the same optimization
- **WHEN** both sources propose a bounded improvement
- **THEN** the review workflow preserves both sources, records one disposition, and relies only on separately qualified authority for mutation

#### Scenario: Human Direction authorizes an exact correction
- **WHEN** the owner clearly directs one correction within the current lifecycle target
- **THEN** Governance qualifies its scope and effects before Stage 2 routes mutation

#### Scenario: AI finding proposes a material replan
- **WHEN** an agent finding recommends a substantively different plan
- **THEN** the review workflow records impact and recommendation and stops for human authority or judgment

#### Scenario: Human triggers review without correction authority
- **WHEN** the owner requests review but does not direct implementation of its recommendations
- **THEN** the owning wrapper may generate findings and recommendations but every correction waits for qualified owner approval

### Requirement: State declarations use the canonical point-form presentation

Every pre-mutation state declaration SHALL render the complete canonical
declaration as one Markdown bulleted list in canonical field order. Every field
SHALL occupy its own bullet, use its canonical label in bold followed by a
colon, and place its lifecycle-specific value on that same line. A skill SHALL
link this shared schema and supply exact values rather than restating the
fields as prose or a comma-separated instruction.

The declaration SHALL contain `Phase`, `Lifecycle position / gate`, `Approval
evidence`, `Mode`, `Change / roadmap`, `Approved scope`, and `Checkpoint /
commit`, in that order. The final footer SHALL use the same point-form
presentation and order for its shared fields, omit `Approved scope`, add `Next
recommended action`, and retain the separate `Control returned because` line.

#### Scenario: A governed phase begins mutation
- **WHEN** a lifecycle skill has qualified exact mutation authority and is ready to change state
- **THEN** it emits every declaration field as one bold-labeled Markdown bullet in canonical order before the mutation

#### Scenario: A prompt-driven documentation write begins
- **WHEN** a bounded documentation-only write uses `Phase: None`
- **THEN** its declaration uses the same point-form schema with exact prompt-driven values

#### Scenario: Control returns from a governed action
- **WHEN** a final response reports the current frame
- **THEN** its footer preserves the same bullet-and-label presentation while applying the footer-specific field set

### Requirement: Shared rules have one operational owner

Cross-cutting operational rules SHALL have one canonical owner and SHALL be
linked rather than copied. The shared review-and-response standard SHALL own
only the common procedure library: automatic governed-mutation and eligible
human-triggered review, Preflight, target-specific review baselines, isolated
or bounded Stage 1, Stage 2, contained packets, no-item fast path, stop/re-entry
and convergence, proportional Roadmap and Plan Review rigor, response classes,
complete impact assessment, governing responses, source and authority
preservation, scoped acceptance responsibility, correction returns, and owner-
response re-entry. It SHALL have no independent operational entry. Governance
and the owning skill SHALL qualify entry, target, authority, records, and
lifecycle-specific behavior. The operations standard SHALL own governed-workflow-
run checkpoint mechanics and linked cross-owner successors. A neutral isolated-
agent profile standard and declarative configuration SHALL own shared profile
semantics and harness-specific model and reasoning mappings. Documentation SHALL retain ownership of the fresh-reader
rubric, packet, triggers, timing, and comment handling outside lifecycle review.

Every delivered skill SHALL keep an early `Required context` section naming
root instructions, conditional Governance loading, target-specific artifacts,
and the current packet that must always be established. It SHALL follow with
`Consult when applicable`, retaining exact anchored standard sections and
installed upstream workflows with the trigger for each. These references SHALL
remain visible near the procedure rather than moving to a detached appendix,
and detailed shared procedure SHALL stay in the standards. In particular,
Roadmap Develop SHALL name
`openspec-explore`; Change Initiate SHALL name `openspec-explore`,
`openspec-propose`, `openspec-new-change`, and `openspec-continue-change` while
stating that Propose is the default and item-by-item planning requires explicit
owner request or confirmation; Change Update SHALL say to invoke
`openspec-update-change` and follow its artifact discovery and revision
instructions; Change Execute SHALL name `openspec-apply-change`; and Change
Review SHALL name `openspec-verify-change`.

The Operations standard SHALL own one canonical archive-applicability
protocol for any governed workflow that plans or reviews changed delta
specifications. The protocol SHALL record the OpenSpec version, compare changed
`MODIFIED` requirements with current accepted requirements, preserve still-
valid scenarios, require explicit supported replacement operations for
intentional scenario-set replacement, and fail closed when validator and
archive guards disagree. Change Update, Plan Review, and Change Review SHALL
link and invoke that protocol at their local gates without copying its shared
procedure.

Governance SHALL own lifecycle qualification, input meaning, authority, scope,
routing, transitions, declarations, and stops. Roadmap Develop, Plan Review,
and Change Review SHALL own review and Stage 2 dispositions for their eligible
stable targets. Change Update and Change Execute SHALL own authorized mutation
and impact return. Owners SHALL retain material choices, expanded authority,
acceptance, and overrides.

#### Scenario: Review behavior is needed by several skills
- **WHEN** Roadmap Develop, Plan Review, and Change Review require the same mode, stage, authority, or convergence rule
- **THEN** the shared standard owns the rule and each skill links it with only local entry, write, record, and stop behavior

#### Scenario: A skill relies on a shared or upstream rule
- **WHEN** an affected skill needs a standard section or installed OpenSpec action
- **THEN** `Consult when applicable` names the exact path or workflow, trigger, and purpose without copying the shared procedure or requiring unrelated rules up front

#### Scenario: Several lifecycle gates need archive-applicability proof
- **WHEN** changed delta specifications pass through Update, Plan Review, or Change Review
- **THEN** Operations owns the complete protocol and each skill links it while stating only its local trigger, consequence, and route

#### Scenario: Two isolated roles need model and reasoning selection
- **WHEN** a lifecycle review owner and a fresh reader run in the same harness
- **THEN** each workflow selects its semantic profile through the shared interface while role-owned standards retain task and packet meaning

#### Scenario: Raw owner input arrives
- **WHEN** a message must be classified and routed before a review target is eligible
- **THEN** Governance remains the router and the review standard does not create a competing controller

#### Scenario: Bounded correction is warranted
- **WHEN** Stage 2 proves an exact correction fits existing authority
- **THEN** the review owner routes the mutation workflow, receives its factual result, and retains the decisions about review scope and stability

### Requirement: Owner controls post-execution feedback handling

After completed delivery, Change Review SHALL receive human input directly in
Stage 2 and Stage 1 agent findings separately, then SHALL disposition them
before mutation or acceptance. The owner SHALL retain every consequential decision and authority
expansion but SHALL NOT be asked for redundant approval when an exact bounded
correction is already covered by qualified presiding-workflow authority.

Feedback SHALL remain assessment-only. Qualified Direction SHALL be applied
only after Governance rechecks exact target, scope, effects, and safety. A
materially changed result SHALL require impact assessment and applicable owner
authority before mutation.

#### Scenario: Feedback requests assessment only
- **WHEN** the owner comments on completed delivery without directing a correction
- **THEN** Change Review assesses and recommends without mutation

#### Scenario: Bounded defect is already within authority
- **WHEN** review verifies an implementation error whose correction is required by the stable plan and covered by execution authority
- **THEN** Stage 2 routes Change Execute automatically and reviews its return

#### Scenario: Feedback changes intended result
- **WHEN** owner input would change protected plan meaning or introduce a consequential unresolved effect
- **THEN** Change Review records impact and requests exact authority or judgment before mutation

#### Scenario: Owner responds after a stop
- **WHEN** the owner supplies approval, decision, changed Direction, decline, or deferral
- **THEN** the response re-enters Governance qualification or shared assessment rather than jumping directly to mutation

## RENAMED Requirements

- FROM: `### Requirement: Shared rules have one operational owner`
- TO: `### Requirement: Superseded shared rules have one operational owner`
- FROM: `### Requirement: Owner controls post-execution feedback handling`
- TO: `### Requirement: Superseded owner controls post-execution feedback handling`

## REMOVED Requirements

### Requirement: Superseded shared rules have one operational owner

### Requirement: Superseded owner controls post-execution feedback handling
