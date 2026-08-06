## ADDED Requirements

### Requirement: Every completed execution mutation returns exact review impact

Change Execute SHALL automatically hand first delivery or any later authorized
delivery correction to Change Review through the current governed-workflow-run
working commit. For a later correction it SHALL return the run base,
current unpublished working commit, completed tasks or implemented finding
labels, exact changed delivery surfaces, directly
affected requirements and decisions, invalidated and preserved validation,
evidence, acceptance, failure, recovery, security, permission, external-effect,
and risk claims, affected evidence and assumptions, limitations, and unresolved
uncertainty.

Change Execute SHALL check its work but SHALL NOT select the review scope,
perform Change Review, decide stability, or represent delivery as reviewed.
When delivery resumes after a finalized delivery stop or linked roadmap or
plan correction, Change Execute SHALL open a successor `execute:` governed workflow run from
the latest dependency commit and SHALL record the predecessor, successor,
base, working tree, final commit, and preserved and invalidated claims. It
SHALL NOT amend the finalized predecessor.

#### Scenario: First delivery completes
- **WHEN** Change Execute checkpoints the first completed delivery
- **THEN** it automatically hands the frozen result to Change Review for isolated first-delivery Stage 1

#### Scenario: Bounded remediation completes
- **WHEN** Change Execute completes a correction whose effects remain reliably bounded
- **THEN** it returns a bounded continuation identity and impact set for Change Review verification

#### Scenario: Remediation makes delivery effectively new
- **WHEN** an authorized correction is replacement-level, extensively interacting, or cumulatively unbounded relative to the delivery baseline
- **THEN** it returns an effectively-new identity rather than launching a reviewer

#### Scenario: Consequences cannot be bounded
- **WHEN** execution cannot determine a reliable affected-surface set
- **THEN** it returns an unbounded identity and Change Review cannot claim a bounded pass

### Requirement: Uninterrupted approved execution

Execution SHALL complete all approved implementation, documentation, cleanup,
validation, evidence, and task work while no canonical stop applies. It SHALL
explicitly compose `openspec-apply-change` for installed task discovery and
implementation mechanics. It SHALL
continue as far as safely possible, use risk-justified checks, update task
status only as work is proved, and create one explicit-path provisional
working commit at its safe terminal handoff.

Execution authority and same-session continuation SHALL be recorded and
checked separately. A stable Plan Review result SHALL NOT itself authorize
execution or override an instruction to return control before delivery.

After that checkpoint, Execute SHALL end execution work and automatically hand
the frozen result and exact scope packet to Change Review Preflight. Execute
SHALL NOT perform, launch, or certify Change Review itself, treat
review as execution work, or infer push, publication, deployment, destructive
recovery, or unrelated-path authority. A genuine blocker SHALL leave affected
surfaces unchanged until the proper owner or workflow resolves it; normal task
progress SHALL NOT create a partial-review route.

#### Scenario: Approved work remains
- **WHEN** incomplete approved work remains and no canonical stop prevents progress
- **THEN** execution continues through the remaining work rather than pausing for convenience

#### Scenario: A genuine blocker limits progress
- **WHEN** a concrete safety, access, external-state, or inseparable-work condition prevents part of execution
- **THEN** execution completes other safe in-scope work and returns the exact blocker without entering partial review

#### Scenario: Execution completes
- **WHEN** all approved implementation and proof obligations are complete
- **THEN** execution checkpoints only its owned paths and automatically hands the frozen result to Change Review Preflight without selecting review itself

#### Scenario: Plan is stable but continuation is deferred
- **WHEN** Plan Review returns a stable plan with execution permission retained for a later invocation but same-session continuation is not authorized
- **THEN** control returns without starting Change Execute

### Requirement: Execution preserves the governed frame and material plan boundary

Change Execute SHALL remain the parent phase for related Questions, Feedback,
and Direction while approved execution is unfinished. While its frame remains
reliable, Execute SHALL handle related read-only input and authorized delivery
without rereading full Governance. A clear within-plan correction MAY be
applied only when current scope and authority cover it; every required
planning edit SHALL use Change Update and automatic Plan Review before
execution resumes.

Execute SHALL preserve unfinished-delivery Feedback without treating it as
mutation authority. If assessment shows the complete plan must change, Execute
SHALL route the supplied input to Plan Review Stage 2, which determines any
qualified Change Update. Delivery feedback that does not require a plan change
SHALL remain preserved until a completed reviewable result exists, then enter
Change Review Stage 2 directly.

After Execute checkpoints complete delivery, Change Review SHALL inherit the
reliable target, protected plan meaning, evidence dependencies, authority
evidence, checkpoint, and exact factual return automatically and SHALL run
its own eligibility, authority, mode, and review gates. Execute SHALL end
its mutation phase before that handoff and SHALL NOT perform review
or treat its footer as review authority.

#### Scenario: Related input arrives during unfinished execution
- **WHEN** a related Question or Feedback arrives while approved execution remains
- **THEN** Execute answers or assesses it without mutation solely from Feedback and continues authorized work when no stop applies

#### Scenario: Direction fixes delivery already required by the plan
- **WHEN** Direction identifies an authorized correction that aligns delivery to unchanged protected plan meaning
- **THEN** Execute applies the smallest correction and includes its exact impact in the later review handoff

#### Scenario: Direction replaces a settled mechanism
- **WHEN** Direction changes protected plan meaning
- **THEN** Execute stops the affected mutation and uses Change Update and automatic Plan Review before any authorized delivery resumes

#### Scenario: Feedback may require a plan correction during execution
- **WHEN** unfinished execution receives Feedback that could make the complete plan inaccurate
- **THEN** Execute preserves the input and routes it to Plan Review Stage 2 before any Change Update

#### Scenario: Delivery feedback awaits a reviewable result
- **WHEN** unfinished execution receives delivery Feedback that requires no immediate plan correction
- **THEN** Execute preserves it until completed delivery exists and then hands it to Change Review Stage 2

#### Scenario: Exact review handoff inherits the execution frame
- **WHEN** Execute has checkpointed complete delivery
- **THEN** Change Review receives the reliable frame and frozen impact packet automatically and enters review only after its own exact gate passes

### Requirement: Owner-selected immediate feedback implementation

After completed execution, material owner Feedback and qualified Direction
SHALL enter Change Review Stage 2 directly, while Verify and review-workflow
findings SHALL originate in Stage 1 and remain advisory. Qualified owner
Direction or the presiding execution workflow's existing authority MAY permit
correction only after Change Review Stage 2 verifies the exact scope,
protected-plan effect, consequence, and authority.

Change Review SHALL route implementation-only correction through Change
Execute, plan-changing correction through Change Update and automatic Plan
Review before Change Execute, and strategic or independent outcomes to their
owners. Change Execute SHALL preserve stable `Feedback Item` and `Review
Finding` labels and SHALL return every delivery mutation automatically to
Change Review with exact changed paths, effects, affected claims and evidence,
limitations, and uncertainty. Change Review Preflight alone SHALL classify the
delivery as bounded, effectively new, or unbounded and select Stage 1.

The agent SHALL NOT require another workflow-choice question when exact
Direction or existing qualified authority covers the route. It SHALL request
any consequential decision or expanded authority that cannot be inferred.

#### Scenario: Feedback fits the approved plan and authority exists
- **WHEN** Change Review dispositions an implementation defect whose exact correction aligns delivery to the stable plan and remains within qualified execution authority
- **THEN** it routes Change Execute automatically and reviews the returned impact

#### Scenario: Direct remediation follows first review
- **WHEN** remediation implements the consolidated finding dispositions after the first Change Review pass
- **THEN** execution amends the safe unpublished working commit and records the base, exact remediation, invalidated claims, affected evidence, and limitations for Change Review Preflight

#### Scenario: Feedback makes the plan inaccurate
- **WHEN** required delivery correction materially changes approved planning while preserving the broader result
- **THEN** Change Update returns the plan to automatic proportional Plan Review and Change Execute resumes only with a stable corrected plan and authority

#### Scenario: Feedback introduces an undecided consequence
- **WHEN** correction leaves an important scope, architecture, permission, risk, destructive effect, or external effect unresolved
- **THEN** Change Execute leaves it unapplied while Change Review and Governance obtain the exact missing decision

## RENAMED Requirements

- FROM: `### Requirement: Uninterrupted approved execution`
- TO: `### Requirement: Superseded uninterrupted approved execution`
- FROM: `### Requirement: Execution preserves the governed frame and material plan boundary`
- TO: `### Requirement: Superseded execution preserves the governed frame and material plan boundary`
- FROM: `### Requirement: Owner-selected immediate feedback implementation`
- TO: `### Requirement: Superseded owner-selected immediate feedback implementation`

## REMOVED Requirements

### Requirement: Superseded uninterrupted approved execution

### Requirement: Superseded execution preserves the governed frame and material plan boundary

### Requirement: Superseded owner-selected immediate feedback implementation
