## MODIFIED Requirements

### Requirement: Update interprets input and intended result

Change Update SHALL verify the target, qualified authority, exact correction
packet, protected-plan boundary, and return route before mutation. Question or
Feedback that has not been assessed and dispositioned by the presiding Stage 2
SHALL return there without mutation. Ambiguous material input SHALL be
clarified by its lifecycle owner.

The correction packet SHALL already classify `no change`, `local correction`,
`plan correction`, `strategic correction`, or `separate outcome` and
separately identify any change to intended result or protected approved-plan
meaning. For an authorized material plan change that remains one coherent
change, Update SHALL reconcile every affected planning, proof, acceptance,
dependency, risk, record, and roadmap-trace surface while preserving stable
labels and unaffected decisions.

For a roadmap-linked initiated change, the OpenSpec artifacts SHALL remain
canonical for detailed change-layer outcome, requirements, design, tasks,
documentation plan, evidence, and acceptance. Change Update SHALL NOT edit the
roadmap merely to mirror corrected plan detail and SHALL NOT independently
discover, classify, recommend, or disposition roadmap consequences. It SHALL
apply only the exact correction packet already dispositioned by Plan Review
Stage 2, preserve the roadmap trace, and return the complete corrected plan to
Plan Review. Plan Review Stage 1 SHALL identify current plan-to-roadmap
misalignment or uncertainty; Stage 2 SHALL assess the response's complete
impact, including roadmap impact, and own any Roadmap Develop recommendation
and update-now or defer/skip choice.

After any plan mutation, Update SHALL return the run base, working commit,
implemented findings, affected-surface set, invalidated and preserved claims,
affected evidence and assumptions, limitations, and unresolved uncertainty
automatically to Plan Review. Preflight alone SHALL classify the returned plan
as `new`, `bounded`, `effectively new`, or `unbounded` and select the review scope. A no-
change or implementation-only assessment SHALL NOT start Change Update or
create a checkpoint or review trigger. Plan Review, rather than Update or a
separately invoked arbitrary next action, SHALL determine whether the corrected
plan is stable. Later execution remains separately qualified and may resume
only when the stable plan and applicable authority cover it.

Successive Change Update mutations and Plan Review records for the same plan
SHALL remain in one governed run and SHALL amend one unpublished working commit
through stability. Change Update SHALL NOT create a new intermediate commit for
each returned correction. When the current checkpoint is published, depended
on, or otherwise unsafe to amend, Update SHALL preserve it and consolidate the
remaining authorized correction batch in one explicitly linked successor.

For a post-execution source, Change Update SHALL NOT treat stable Plan Review
as a delivery-review result. Stable Plan Review gates Change Execute
remediation, which then returns automatically to the originating Change Review.

#### Scenario: Feedback identifies an apparent defect
- **WHEN** the owner or a review workflow supplies an observation without a qualified correction packet
- **THEN** Update returns it to Stage 2 for assessment and recommendation before editing planning artifacts

#### Scenario: Direction corrects expression within existing plan meaning
- **WHEN** authorized Direction improves clarity or accuracy without changing protected plan meaning
- **THEN** Update applies the smallest correction and automatically hands its checkpoint to Plan Review

#### Scenario: Review sends successive corrections
- **WHEN** Plan Review sends another authorized correction for the same plan and its working commit remains unpublished and safe to amend
- **THEN** Change Update amends that working commit and returns it without creating an additional durable commit

#### Scenario: Direction changes intended result
- **WHEN** owner input changes the intended result while it remains one coherent change and authority covers it
- **THEN** Update reconciles the complete affected planning set and returns the correction automatically to Plan Review before implementation aligns

#### Scenario: Approach changes without changing intended result
- **WHEN** a mechanism change preserves the intended result but changes protected plan meaning or adds an uncovered consequence
- **THEN** Update completes impact reconciliation and obtains the required authority before mutation and automatic Plan Review

#### Scenario: Reliable frame is inherited
- **WHEN** Update receives a complete reliable frame from its lifecycle parent or an exact direct route
- **THEN** it preserves those facts, performs its own gate, and returns every mutation automatically to Plan Review with the exact next-action boundary

#### Scenario: Plan detail changes after initiation
- **WHEN** an authorized correction refines change-layer outcome, requirements, design, tasks, evidence, or acceptance without changing roadmap-layer truth
- **THEN** Change Update changes only the OpenSpec plan and does not synchronize the detail into the roadmap item

#### Scenario: Roadmap-layer alignment changes or is uncertain
- **WHEN** a proposed correction may change the roadmap objective, item identity/link, sequence, dependency, lifecycle status, inter-item boundary, or later-item relationship
- **THEN** Change Update applies only its qualified correction packet and Plan Review Stage 1 identifies the resulting alignment issue for Stage 2 impact assessment

#### Scenario: Owner skips roadmap update during correction
- **WHEN** Plan Review Stage 2 presents a roadmap-layer effect after an Update return and the owner chooses later or skip
- **THEN** Plan Review records standalone divergence and may stabilize the corrected plan only without a roadmap-fit claim or roadmap lifecycle effect
