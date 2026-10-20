## MODIFIED Requirements

### Requirement: Exceptional execution discovery routing
Upstream Apply progress SHALL NOT be described as producing governed findings.
Ordinary execution observations, task progress, and proof SHALL be recorded as
evidence. When execution instead discovers an implementation defect, false
plan assumption, unforeseen barrier, new consequence, or genuine blocker, it
SHALL classify that exceptional discovery before choosing a route.

#### Scenario: Implementation defect is already in scope
- **WHEN** implementation violates an adequate approved requirement and its correction is within the approved execution scope
- **THEN** execution fixes and validates it without manufacturing a planning update

#### Scenario: Learning invalidates the plan
- **WHEN** execution discovers a false assumption, unintended consequence, material risk, complexity increase, or proof defect in the approved plan
- **THEN** if the planned outcome can still be met, it records the difference and its reason in `evidence.md` for Change Review to judge; if meeting it would change the meaningful outcome, it stops the affected work and launches one fresh planning session for it, without editing the plan

### Requirement: Existing approval covers corrections for the same result
Execution SHALL use the existing approval for the approved result, the listed delivery files or areas, and directly related rules or files that keep the result consistent. Within it, execution SHALL fix implementation defects, record in `evidence.md` any other method it uses to meet the plan's intent, and repeat only evidence the correction made unreliable, without routine approval. It SHALL NOT edit the plan; checking off or splitting tracked tasks is ledger upkeep.

#### Scenario: A correction makes the plan inaccurate
- **WHEN** an in-scope implementation correction makes an approved design
  sentence, task, or evidence description inaccurate without changing the
  approved result or adding an important effect or risk
- **THEN** execution leaves the planning artifacts unchanged, records the difference and its reason in `evidence.md`, and continues under the existing approval; Change Review decides whether the delivery meets the plan's outcome

#### Scenario: A task is split without new obligations
- **WHEN** a tracked task proves to contain separately verifiable parts and splitting it adds no requirement, effect or proof obligation
- **THEN** execution keeps the original task line and label, adds nested subtasks labelled from it that together carry its check and pass condition, checks the parent only after every subtask is checked, records the split in `evidence.md`, and continues under the existing approval

#### Scenario: A correction exceeds the existing approval
- **WHEN** a correction would introduce a new capability, external effect,
  permission, destructive operation, or importantly different risk
- **THEN** execution preserves safe in-scope progress and returns for an exact
  owner decision before making that change

### Requirement: Execution preserves the governed frame and material plan boundary
Change Execute SHALL remain the parent phase for related Questions, Feedback, and Direction while approved execution is unfinished, and SHALL handle related read-only input and authorized delivery without rereading full Governance while its frame is reliable. It MAY apply a within-plan correction that current scope and authority cover. A change in meaningful outcome SHALL go to a fresh planning session; a new Execute context then resumes delivery.

#### Scenario: Related input arrives during unfinished execution
- **WHEN** a related Question or Feedback arrives while approved execution remains
- **THEN** Execute answers or assesses it without mutation solely from Feedback and continues authorized work when no stop applies

#### Scenario: Direction fixes delivery already required by the plan
- **WHEN** Direction identifies an authorized correction that aligns delivery to unchanged protected plan meaning
- **THEN** Execute applies the smallest correction and includes its exact impact in the later review handoff

#### Scenario: Direction replaces a settled mechanism
- **WHEN** Direction changes protected plan meaning
- **THEN** Execute stops the affected mutation and launches one fresh planning session; a new Execute context resumes delivery after Plan Review returns a stable plan

#### Scenario: Feedback may require a plan correction during execution
- **WHEN** unfinished execution receives Feedback that could make the complete plan inaccurate
- **THEN** Execute records the input without dispositioning it and launches one fresh planning session, whose Plan Review Stage 2 dispositions it before any Change Update

#### Scenario: Delivery feedback awaits a reviewable result
- **WHEN** unfinished execution receives delivery Feedback that requires no immediate plan correction
- **THEN** Execute preserves it until completed delivery exists and then hands it to Change Review Stage 2

#### Scenario: Exact review handoff inherits the execution frame
- **WHEN** Execute has checkpointed complete delivery
- **THEN** Change Review receives the reliable frame and frozen impact packet automatically and enters review only after its own exact gate passes

#### Scenario: Planned workflow check exposes missing system work
- **WHEN** the planned check starting where a real user starts finds work the
  system can safely derive or restore
- **THEN** Execute finishes it when the approved plan already requires it, or
  routes a possible plan change before asking the user to reproduce that work

#### Scenario: Non-workflow delivery preserves its outcome
- **WHEN** a governed change has no material workflow or burden promise
- **THEN** Execute preserves its confirmed intended outcome and result mappings
  without manufacturing a user-workflow check

#### Scenario: Subordinate technical stop remains narrower evidence
- **WHEN** an apparatus or diagnostic arm stops honestly without producing the
  confirmed parent outcome
- **THEN** Execute preserves the narrower result and keeps parent-outcome work
  unfinished unless the stable plan explicitly establishes that result as the
  outcome

### Requirement: Execution routes exceptional discoveries by their effect
Implementation-only defects MAY be remediated within retained execution authority when the fix is in scope. A different method that still meets the planned outcome SHALL be recorded as evidence for Change Review. A defect that changes the meaningful outcome SHALL go to a fresh planning session. Strategy changes SHALL route to `roadmap-develop`; independent outcomes and optional improvements SHALL remain outside execution.

#### Scenario: Implementation defect is already in scope
- **WHEN** implementation violates an adequate approved requirement and its correction is within the approved execution scope
- **THEN** execution fixes and validates it without manufacturing a planning update

#### Scenario: Learning invalidates the plan
- **WHEN** execution discovers a false assumption, unintended consequence, material risk, complexity increase, or proof defect in the approved plan
- **THEN** if the planned outcome can still be met, it records the difference and its reason in `evidence.md` for Change Review to judge; if meeting it would change the meaningful outcome, it stops the affected work and launches one fresh planning session for it, without editing the plan

### Requirement: Execution neither stretches tasks nor fragments new-authority requests
Execution SHALL NOT silently stretch tasks or treat every defect as a planning
change. When new authority is required, it SHALL present one consolidated
bounded proposal rather than requiring separate manual workflow invocations.

#### Scenario: Learning invalidates the plan
- **WHEN** execution discovers a false assumption, unintended consequence, material risk, complexity increase, or proof defect in the approved plan
- **THEN** if the planned outcome can still be met, it records the difference and its reason in `evidence.md` for Change Review to judge; if meeting it would change the meaningful outcome, it stops the affected work and launches one fresh planning session for it, without editing the plan


### Requirement: Later delivery corrections return a complete impact packet
For a later correction Change Execute SHALL return the run base, current
unpublished working commit, completed tasks or implemented finding labels,
exact changed delivery surfaces, directly affected requirements and decisions,
invalidated and preserved validation, evidence, acceptance, failure, recovery,
security, permission, external-effect, and risk claims, affected evidence and
assumptions, limitations, and unresolved uncertainty.

#### Scenario: Bounded remediation completes
- **WHEN** Change Execute completes a correction whose effects remain reliably bounded
- **THEN** it returns a bounded continuation identity and impact set for Change Review verification

#### Scenario: Remediation makes delivery effectively new
- **WHEN** an authorized correction is replacement-level, extensively interacting, or cumulatively unbounded relative to the delivery baseline
- **THEN** it returns an effectively-new identity, and the producing session's Preflight places the review by the chart

#### Scenario: Consequences cannot be bounded
- **WHEN** execution cannot determine a reliable affected-surface set
- **THEN** it returns an unbounded identity and Change Review cannot claim a bounded pass


### Requirement: Every completed execution mutation returns exact review impact
Change Execute SHALL hand first delivery or any later authorized delivery correction to Change Review through the current governed-workflow-run working commit, with Preflight recorded by Execute under the placement chart.

#### Scenario: First delivery completes
- **WHEN** Change Execute checkpoints the first completed delivery
- **THEN** it records Preflight with `new` coverage and launches one fresh Change Review session

#### Scenario: Bounded remediation completes
- **WHEN** Change Execute completes a correction whose effects remain reliably bounded
- **THEN** it records a bounded continuation identity and impact set and places the review by the chart

#### Scenario: Remediation makes delivery effectively new
- **WHEN** an authorized correction is replacement-level, extensively interacting, or cumulatively unbounded relative to the delivery baseline
- **THEN** it records an effectively-new identity and launches one fresh Change Review session rather than reviewing in place

#### Scenario: Consequences cannot be bounded
- **WHEN** execution cannot determine a reliable affected-surface set
- **THEN** it records an unbounded identity, claims no bounded pass, and stops for requalification

## ADDED Requirements

### Requirement: Execute hands its checkpoint to Change Review Preflight run in the producing session
After the scoped delivery checkpoint, Execute SHALL end execution work and run Change Review Preflight, which is Change Review work performed in the producing session. It SHALL then review in place when the chart allows, make the one fresh review launch, or stop. Execute SHALL NOT certify a review it did not perform, edit the plan its delivery is judged against, or infer push, publication, deployment, destructive recovery or unrelated-path authority.

#### Scenario: Execution completes
- **WHEN** all approved implementation and proof obligations are complete
- **THEN** execution checkpoints only its owned paths, plus any separately qualified incoming Review-owned record content for an authorized same-context remediation, records Preflight, and reviews in place, launches one fresh Change Review session, or stops as the chart requires

#### Scenario: Planning problem found during execution
- **WHEN** same-context review or owner feedback in Execute identifies a planning problem
- **THEN** Execute leaves the plan unchanged and launches one fresh planning session for it

### Requirement: Execute checks its work and reviews only through Change Review placement
Change Execute SHALL check its work but SHALL NOT select review scope outside Change Review Preflight, decide stability, or represent delivery as reviewed. Any review performed in the producing session SHALL be Change Review placed there by the chart.

#### Scenario: Execute-produced delivery is reviewed in place
- **WHEN** the chart places a bounded delivery recheck in the producing session
- **THEN** the review is recorded as Change Review with its placement, not as execution work

## REMOVED Requirements

### Requirement: Execute hands its checkpoint to Change Review Preflight without performing review
**Reason**: Retitled. Execute runs Change Review Preflight, so "without performing review" was misleading.
**Migration**: Use *Execute hands its checkpoint to Change Review Preflight run in the producing session*.

### Requirement: Execute checks its work but never selects scope or reviews
**Reason**: Review placed in the producing session is Change Review work there.
**Migration**: Use *Execute checks its work and reviews only through Change Review placement* and *Every completed execution mutation returns exact review impact*.
