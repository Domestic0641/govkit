## ADDED Requirements

### Requirement: Delivery target qualification and phase authority
Each delivery wrapper SHALL qualify one exact OpenSpec change before phase
entry. Qualification SHALL inspect the owner instruction, current-session
phase, durable plan and approval, roadmap relationship, dependency state,
artifact status, relevant findings and evidence, Git baseline, and exact
allowed paths. Repository status SHALL remain evidence only.

An eligible wrapper SHALL emit the canonical state block before any write. An
ineligible target SHALL be redirected without entering the requested phase.
Execution, review, and completion authority SHALL remain distinct and SHALL NOT
be inferred from one another.

#### Scenario: Execution invocation approves the pending plan
- **WHEN** the owner invokes execution for a complete unchanged checkpointed pending plan whose validation passes and dependencies are closed
- **THEN** `change-execute` records plan-and-execute approval, performs the authorized planning transition and checkpoint, declares change execution with its exact Apply scope, and begins no review or completion work

#### Scenario: Pending plan is not executable
- **WHEN** the pending plan changed after its checkpoint, fails validation, has unresolved feedback, or has an open dependency
- **THEN** execution does not infer approval and reports the exact initiation or dependency work required

#### Scenario: Repository state does not activate delivery
- **WHEN** a change has completed tasks or review records but the current request does not invoke or directly continue the applicable delivery wrapper
- **THEN** the agent does not infer execution, review, or completion authority from those files

#### Scenario: Wrong delivery action is requested
- **WHEN** qualification shows that implementation is incomplete for review or that review and acceptance are incomplete for completion
- **THEN** the wrapper reports the unmet prerequisite and does not enter the requested phase

### Requirement: Uninterrupted approved execution
`change-execute` SHALL read the complete checkpointed plan, accepted specifications,
linked support records, applicable repository guidance, current implementation,
and installed OpenSpec apply instructions. After recording invocation-based
approval and the planning checkpoint, it SHALL complete all in-scope
implementation, documentation, cleanup, validation, evidence, and task updates
through one governed Apply action while a canonical stop does not apply.

Execution SHALL use risk-driven validation, record observable facts and
limitations, perform the automatic explicit-path checkpoint, commit only its
reviewed action-owned paths at a safe handoff, and stop before independent
review. Completing a task group SHALL NOT by itself return control. Checkpoint
authority SHALL NOT imply push, publication, deployment, destructive recovery,
or inclusion of unrelated dirt.

#### Scenario: Apply work remains
- **WHEN** approved implementation tasks remain and no material plan defect, permission issue, safety issue, or missing decision blocks progress
- **THEN** execution continues through the remaining tasks rather than pausing at an arbitrary subset

#### Scenario: Execution completes
- **WHEN** all approved implementation, documentation, validation, evidence, and task work is complete
- **THEN** execution creates the action-scoped local checkpoint commit, reports evidence and limitations, and stops without starting review or pushing

#### Scenario: Unapproved work is discovered
- **WHEN** execution discovers useful work that is not required by the approved outcome
- **THEN** it leaves that work unchanged and records or recommends it only through an owner-authorized applicable surface

### Requirement: Material planning correction during execution
When implementation learning makes the approved plan materially inaccurate,
execution SHALL record the finding, why revision is required, and one exact
correction set before changing planning artifacts. It SHALL apply the
change-boundary and roadmap-fit tests and obtain plan-only or
plan-and-execute authority through `change-update`.

An exact plan-and-execute approval MAY authorize planning reconciliation,
validation, and the declared retained or amended Apply scope without a
redundant intermediate approval. Any newly material consequence outside that
set SHALL stop for another owner decision.

#### Scenario: Existing combined authority covers the correction
- **WHEN** the owner approves one exact plan-and-execute set that preserves the outcome and names the resulting Apply scope
- **THEN** planning is reconciled and validated as an internal checkpoint and execution resumes only that approved scope

#### Scenario: Correction changes the roadmap strategy
- **WHEN** the required revision changes the objective, selected item, sequence, boundary, or proof strategy
- **THEN** execution stops and routes the decision to roadmap development instead of stretching `change-update`

### Requirement: Independent non-mutating review
`change-review` SHALL run as a fresh independently qualified phase after
execution stops. It SHALL reconstruct the target from durable artifacts and
assess roadmap and proposal fidelity, every requirement and scenario,
implementation and failure behavior, architecture simplicity, documentation,
validation, real-use evidence, human-acceptance readiness, unresolved findings,
and Git scope.

Review SHALL NOT edit implementation. It SHALL record each actionable finding
with severity, affected requirement or path, evidence, consequence, and exact
disposition. A passing review SHALL require no unresolved blocking finding.
At a safe state-changing review handoff, it SHALL automatically commit only
review-owned findings, evidence, and status paths without including
implementation or pushing.

#### Scenario: Review finds no blocking defect
- **WHEN** independent review finds the implementation coherent with the approved plan and evidence sufficient for its stated claims
- **THEN** it records a passing review, remaining limitations, and human-acceptance readiness without changing implementation

#### Scenario: Review finds a blocking defect
- **WHEN** review finds a requirement violation, unsafe behavior, material plan drift, missing required documentation, or inadequate proof
- **THEN** it records a blocking finding and completion remains ineligible

#### Scenario: Review notices a non-actionable preference
- **WHEN** review identifies a stylistic preference or optional improvement that does not affect the approved outcome, safety, maintainability, or proof
- **THEN** it does not manufacture a blocking finding or expand remediation scope

### Requirement: Bounded review remediation and re-review
Review MAY propose one coherent exact plan-and-remediate sequence for actionable
findings. Owner approval MAY authorize planning reconciliation, bounded
implementation remediation, validation, and return for independent re-review
without a redundant approval between those listed steps.

The remediating context SHALL NOT mark its own work reviewed. A fresh
`change-review` invocation SHALL reassess the complete resulting change.
Newly material findings or scope outside the approved set SHALL require another
owner decision.

#### Scenario: Owner approves bounded remediation
- **WHEN** the owner approves the exact planning and implementation correction set proposed by review
- **THEN** the set is reconciled and remediated through its authorized workflows and returns for fresh independent re-review

#### Scenario: Remediation succeeds
- **WHEN** remediation validation passes
- **THEN** the prior finding is recorded as addressed but review remains pending until a fresh independent review passes

### Requirement: Explicit human acceptance
Every nontrivial delivery change SHALL identify one primary real-use scenario
and one to three observable facts requiring owner judgment. Review SHALL assess
whether the evidence makes those facts observable, but only an explicit owner
decision SHALL satisfy human acceptance.

Acceptance evidence SHALL identify the scenario, observation, decision,
relevant record, and limitation. Automation, task completion, or a passing
review SHALL NOT infer acceptance.

#### Scenario: Review passes before owner acceptance
- **WHEN** independent review passes but the required owner acceptance decision is absent
- **THEN** completion remains blocked and identifies the exact facts the owner must confirm

#### Scenario: Owner accepts the real-use outcome
- **WHEN** the owner explicitly confirms the named observable facts after reviewing the real-use evidence
- **THEN** the decision is recorded durably and completion may treat human acceptance as satisfied

### Requirement: Guarded change completion
`change-complete` SHALL require complete implementation tasks, strict OpenSpec
validation, a fresh passing independent review, resolved blocking findings,
explicit human acceptance, closed dependencies, a safe Git checkpoint, and
exact owner authority for synchronization, archive, and linked roadmap
transition before any lifecycle mutation.

Completion SHALL NOT implement or remediate work. A failed guard SHALL leave
specifications, active change location, and roadmap status unchanged.

#### Scenario: Acceptance is missing
- **WHEN** completion is invoked without the required explicit owner acceptance
- **THEN** it records or reports the acceptance block and performs no specification synchronization, archive, or roadmap transition

#### Scenario: Blocking finding remains
- **WHEN** completion qualification finds an unresolved blocking review finding
- **THEN** it refuses completion and identifies the required review-remediation route

#### Scenario: Every guard passes
- **WHEN** implementation, validation, review, findings, acceptance, dependency, Git, and authority guards all pass
- **THEN** completion may begin the ordered lifecycle mutation

### Requirement: Ordered synchronization, archive, and roadmap transition
After all completion guards pass, `change-complete` SHALL use the installed
OpenSpec workflow to synchronize accepted delta specifications and archive the
change, verify the resulting accepted specs and archived artifacts, perform
only the approved mechanical roadmap status transition, validate the final
state, create the automatic local checkpoint commit containing only
completion-owned paths, and stop before any successor action or push.

The roadmap transition SHALL mark the completed item Done and MAY mark only the
declared dependency-ready next item Ready or Active as authorized by the
approved roadmap. Completion SHALL NOT reshape roadmap strategy.

If an ordered step fails after an earlier mutation, completion SHALL preserve
and report the exact partial state and require owner-approved remediation. It
SHALL NOT hide failure with destructive Git operations or invented records.

#### Scenario: Completion succeeds
- **WHEN** OpenSpec synchronization and archive, artifact verification, mechanical roadmap transition, final validation, and checkpoint review all succeed
- **THEN** the change is archived, accepted specs reflect it, the roadmap reflects only the authorized transition, and no next action begins

#### Scenario: Archive succeeds but roadmap update fails
- **WHEN** the change archives but the authorized roadmap mutation cannot be completed safely
- **THEN** completion reports the archived change and unchanged or partial roadmap state and stops for bounded owner-approved remediation

#### Scenario: Next roadmap item exists
- **WHEN** completion makes a successor dependency-ready
- **THEN** it reports the recommended next governed action but does not invoke it

### Requirement: Real self-hosted delivery acceptance
This change SHALL remain incomplete until the delivery actions are exercised on
the actual `add-change-delivery-actions` change. Evidence SHALL include
uninterrupted execution and its stop before review, a fresh independent review,
any genuine approved correction and re-review, an observed completion block
before human acceptance, explicit owner acceptance, successful specification
synchronization and archive, the mechanical roadmap transition, and a stop
before documentation management.

Structural validation SHALL distinguish the contracts it proves from
discovery, communication quality, independent judgment, owner control,
usability, integration, and acceptance that require the real scenario.

#### Scenario: Structural checks pass
- **WHEN** skill files, links, distribution contracts, specifications, strict OpenSpec validation, and whitespace checks pass
- **THEN** evidence records those limited structural claims without asserting the complete delivery workflow is accepted

#### Scenario: Real delivery lifecycle completes
- **WHEN** the owner observes and accepts the required execution, independent review, acceptance gate, completion, archive, roadmap, and stop behavior on this change
- **THEN** the evidence records the observations and the change may satisfy its real-use acceptance requirement
