## ADDED Requirements

### Requirement: Explicit recommendation and fast-lane authorization
`change-fast` SHALL begin state-changing work only from an exact approved
recommendation. The recommendation SHALL name one outcome and change and SHALL
define every Specific Change with its target or canonical owner, current
behavior, required result, implementation boundary and necessary consumers,
exclusions, and proof. It SHALL also identify write and proof dependencies,
material risk, delta capabilities, and owner-visible satisfaction claims.

Authorization SHALL be either an explicit `change-fast` invocation containing
that complete contract or direct owner approval of an agent's exact
`change-fast` offer. A vague invocation MAY use upstream Explore to develop the
recommendation but SHALL NOT authorize planning writes or implementation. If
artifact generation introduces material work or a decision not implied by the
approved recommendation, the phase SHALL stop for owner approval.

#### Scenario: Exact invocation enters the fast lane
- **WHEN** the owner invokes `change-fast` with one complete recommendation contract
- **THEN** the skill qualifies the target, declares `Phase: fast change`, and continues through the authorized stages without another routine entry approval

#### Scenario: Exploration culminates in direct approval
- **WHEN** upstream Explore produces an exact `change-fast` recommendation and the owner directly approves executing it
- **THEN** that approval authorizes phase entry for only the named recommendation

#### Scenario: Vague invocation needs a contract
- **WHEN** the owner invokes `change-fast` with unresolved targets, behavior, boundaries, or proof
- **THEN** the action remains read-only exploration and requests approval of the completed recommendation before writing or implementing

#### Scenario: Artifact generation expands the recommendation
- **WHEN** the OpenSpec artifact graph requires material work or a decision not implied by the approved Specific Changes
- **THEN** `change-fast` leaves that expansion unapplied and returns for an exact owner decision

### Requirement: Fast-change eligibility and mode
A new fast-lane target SHALL have one coherent safely deliverable spec-bearing
outcome, resolved material design and risk decisions, closed or explicitly
ordered dependencies, resolvable write and proof overlap, and honest proof
achievable in one continuous action. Material architecture, security,
migration, data, public-API, acceptance, or other consequential uncertainty
SHALL route to the normal lifecycle.

The default mode SHALL be `change-driven`. A roadmap-linked change SHALL be
ineligible by default. An exact global owner override MAY waive that
protection, in which case the phase SHALL be `roadmap-driven`, SHALL record the
waived normal lifecycle and exact roadmap consequence, and SHALL NOT mutate
roadmap state unless the override separately authorizes that exact effect.
Pure non-spec maintenance SHALL remain prompt-driven unless a later approved
schema explicitly supports it.

#### Scenario: Resolved standalone change qualifies
- **WHEN** a standalone spec-bearing recommendation closes its decisions, dependencies, overlap, risk, and proof
- **THEN** `change-fast` may enter in change-driven mode

#### Scenario: Material design remains
- **WHEN** two credible architectures or another consequential unresolved decision could change the plan
- **THEN** the skill routes to exploration and the normal lifecycle rather than manufacturing a compact plan

#### Scenario: Ordinary roadmap change is requested
- **WHEN** a target is durably linked to a roadmap and no exact override applies
- **THEN** `change-fast` refuses fast-lane entry and routes to the roadmap-owned lifecycle

#### Scenario: Roadmap ineligibility is explicitly waived
- **WHEN** the owner exactly waives the normal roadmap lifecycle for one named change-fast effect
- **THEN** the phase records roadmap-driven mode and the waived or separately authorized roadmap consequence without inferring a roadmap mutation

### Requirement: Compact fast-change artifact contract
New fast-lane changes SHALL use the project-local `fast-change` schema with the
artifact graph `proposal -> specs -> tasks`. The proposal SHALL durably record
Why, Outcome, Specific Changes, Capabilities, Non-Goals, and Verification and
Owner Satisfaction. The schema SHALL omit `design`; unresolved material design
SHALL make the target ineligible rather than create a hidden design artifact.

Each task SHALL be a direct executable transcription of an approved Specific
Change or its mechanically necessary documentation, cleanup, validation, or
evidence. Tasks SHALL NOT include review, acceptance, synchronization,
archive, or roadmap lifecycle duties. The project default schema SHALL remain
`spec-driven`.

#### Scenario: Recommendation becomes an apply-ready compact plan
- **WHEN** a new target qualifies and the owner approves its exact recommendation
- **THEN** OpenSpec creates proposal, delta specs, and delivery tasks that are equivalent to the recommendation and strictly valid

#### Scenario: Task requires new planning
- **WHEN** a generated task cannot trace to an approved Specific Change or necessary delivery closure
- **THEN** the plan fails equivalence and returns for a decision before Apply

#### Scenario: Non-spec work has no honest delta
- **WHEN** a proposed surgical edit changes no normative capability
- **THEN** `change-fast` does not create a fake spec and routes the bounded maintenance to prompt-driven governance

### Requirement: Upstream-only OpenSpec composition
`change-fast` SHALL use installed upstream OpenSpec functions for artifact
discovery and creation, task application, planning reconciliation,
verification, accepted-spec synchronization, and archive. It SHALL NOT invoke
or restate the governed `change-initiate`, `change-execute`, `change-update`,
`change-review`, or `change-complete` wrappers.

For OpenSpec 1.6.0, a new compact change SHALL use New with
`--schema fast-change` and Continue until Apply-ready because Propose does not
pass a custom schema. The skill SHALL reconsider and prefer Propose when the
installed upstream version supports explicit schema selection. Existing
changes SHALL use their current schema and schema-reported context.

#### Scenario: Current upstream lacks Propose schema selection
- **WHEN** the installed Propose workflow cannot select `fast-change`
- **THEN** the skill composes upstream New and Continue without implementing a local artifact generator

#### Scenario: Upstream closes the gap
- **WHEN** installed Propose can select the compact schema and preserve recommendation equivalence
- **THEN** the skill delegates new compact plan generation to Propose and removes the temporary New-plus-Continue route

#### Scenario: Existing change uses another schema
- **WHEN** an eligible active change enters the fast lane with completed artifacts
- **THEN** the skill preserves its `.openspec.yaml` and follows the schema-reported artifacts and context rather than converting it

### Requirement: Continuous stages and stable checkpoints
After entry, `change-fast` SHALL remain one composite governed phase with
visible `planning`, `execution`, `review`, `owner satisfaction`, and
`completion` stages. It SHALL continue automatically while safe authorized work
remains and SHALL return only for a material new decision, genuine blocker,
final satisfaction/archive authority, or the completed requested disposition.

The phase SHALL create an explicit-path plan checkpoint after artifact
equivalence and strict validation, an execution checkpoint after Apply and
evidence, a review checkpoint after the independent result, and a completion
checkpoint after authorized Sync and Archive. It SHALL create one additional
remediation checkpoint only when a correction needs fresh review and SHALL NOT
commit each artifact wording edit.

#### Scenario: Normal fast change reaches owner satisfaction
- **WHEN** planning, Apply, execution evidence, and independent review succeed without a material stop
- **THEN** the phase creates the plan, execution, and review checkpoints and returns once for the satisfaction/archive decision

#### Scenario: Routine stage boundary is reached
- **WHEN** plan or execution checkpointing succeeds and safe authorized work remains
- **THEN** the composite phase advances to the next stage without requiring a new invocation

#### Scenario: Material consequence appears
- **WHEN** an in-progress correction changes outcome, boundary, architecture, public behavior, permission, material risk, destructive effect, or external effect
- **THEN** the phase preserves safe progress and returns for the exact new decision

### Requirement: Fresh subagent verification and bounded remediation
After the execution checkpoint, `change-fast` SHALL dispatch a fresh read-only
Codex subagent to assess the exact implementation commit with upstream Verify
and applicable standards. The reviewer SHALL NOT edit planning or
implementation and SHALL return findings, evidence, limitations, and pass
readiness to the parent.

The parent SHALL record the result in a proportionate visible change-local
record. Outcome-preserving findings SHALL return to the parent for upstream
Update and/or Apply under retained authority. Every remediation checkpoint
SHALL be verified by a fresh subagent. If subagent review is unavailable, the
phase SHALL stop at review unless the owner explicitly waives that protection;
a waiver SHALL NOT be recorded as a pass.

#### Scenario: Fresh review passes
- **WHEN** a new read-only subagent verifies the pinned execution commit with no blocking findings
- **THEN** the parent records the pass and limitations in the review checkpoint and advances to owner satisfaction

#### Scenario: Review finds an in-scope defect
- **WHEN** the reviewer reports a blocking correction within the approved outcome and boundary
- **THEN** the parent reconciles and remediates it, checkpoints the correction, and dispatches a different fresh reviewer without a routine owner gate

#### Scenario: Reviewer is unavailable
- **WHEN** the runtime cannot dispatch an independent subagent
- **THEN** the phase stops with review pending unless an exact owner override records `review: waived`

### Requirement: Owner satisfaction and archive control
After passing review, `change-fast` SHALL present the result and remaining
proportional observations and ask one direct question whether the owner is
satisfied and whether accepted specifications should be synchronized and the
change archived. It SHALL NOT archive before that decision.

A yes SHALL record satisfaction and authorize upstream Sync, Archive, final
validation, and the completion checkpoint. Feedback SHALL return to bounded
remediation and fresh review. The owner MAY be satisfied and leave the change
active. An exact override MAY waive a finding or observation under shared
governance, with a truthful disposition and limitation.

#### Scenario: Owner authorizes archive
- **WHEN** the reviewed result is presented and the owner confirms satisfaction and archive
- **THEN** the phase synchronizes delta specs, archives the change, validates the result, checkpoints completion, and returns complete

#### Scenario: Owner requests remediation
- **WHEN** the owner is not satisfied and gives feedback within the approved outcome
- **THEN** the parent applies bounded correction and sends the new checkpoint to fresh independent review before asking again

#### Scenario: Owner leaves the change active
- **WHEN** the owner confirms satisfaction but declines archive
- **THEN** the phase preserves the durable passing review and active change and returns with no synchronization or archive mutation

### Requirement: Existing-change fast-lane entry
`change-fast <existing-change>` SHALL preserve the existing schema and
reconstruct a trustworthy entry stage from OpenSpec status, artifacts,
delivery tasks, visible support records, Git checkpoints, current
implementation, and overlap. It SHALL enter at incomplete planning, Apply,
partial execution, independent review, remediation, owner satisfaction, or
authorized completion as the evidence supports.

The skill SHALL NOT rewrite the existing schema, regenerate completed
artifacts, infer missing approval, or certify ambiguous moving state. A
materially contradictory record, unverifiable checkpoint, or inseparable
overlap SHALL stop for an exact decision.

#### Scenario: Existing change is apply-ready
- **WHEN** an eligible active change has a coherent approved apply-ready plan and no implementation
- **THEN** the fast phase preserves its schema and begins with Apply after recording exact fast-lane authorization

#### Scenario: Existing implementation awaits review
- **WHEN** delivery tasks and an immutable execution checkpoint are complete but independent review is absent
- **THEN** the fast phase starts at fresh subagent verification

#### Scenario: Existing state is ambiguous
- **WHEN** task status, artifacts, implementation, evidence, or Git checkpoints materially disagree
- **THEN** the skill does not guess a stage and returns the exact reconciliation decision required
