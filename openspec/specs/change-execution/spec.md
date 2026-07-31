# Change Execution Specification

## Purpose

Define uninterrupted implementation, evidence, acceptance preparation, and checkpoint behavior for one approved governed change.
## Requirements
### Requirement: Execution qualification and approval
`change-execute` SHALL qualify exactly one OpenSpec change before execution
entry. It SHALL use the shared governance entry rule and inspect the owner
instruction, approved plan and checkpoint, roadmap relationship, dependencies,
artifact status, task progress, relevant findings and evidence, Git baseline,
and exact implementation, documentation, validation, evidence, and checkpoint
paths.

For a complete unchanged pending plan, explicit execution invocation SHALL
constitute plan-and-execute approval. For an already approved partially
executed plan, explicit invocation SHALL authorize resumption of the unchanged
approved execution scope without reapproving it. A changed plan, completed execution,
missing dependency, unsafe overlap, or other ineligible state SHALL be
redirected before state-changing execution entry.

#### Scenario: Fresh pending plan enters execution
- **WHEN** the owner invokes execution for a complete unchanged dependency-ready pending plan
- **THEN** execution records approval, declares its exact execution scope, and begins implementation without a separate approval response

#### Scenario: Partial approved execution resumes
- **WHEN** the owner invokes execution for an unchanged approved plan with incomplete execution work
- **THEN** execution reconstructs progress and resumes only the remaining approved scope without treating the invocation as approval of new work

#### Scenario: Files show status but do not grant authority
- **WHEN** tasks, implementation, or evidence exist but execution is not invoked or directly continued
- **THEN** those files inform later qualification but do not authorize an execution phase

### Requirement: Proportionate reconstruction of earlier work
On a fresh continuation, execution SHALL use upstream Apply instructions for
context and task progress and SHALL compare claimed completion with the
approved plan, relevant implementation, documentation, findings, evidence, and
action-owned Git history sufficiently to establish a trustworthy remaining
scope.

Execution SHALL NOT duplicate a full independent review when these sources
agree. When task status conflicts with implementation or evidence, prior work
is materially ambiguous, ownership cannot be established, or risk warrants
stronger proof, execution SHALL use focused inspection or upstream Verify
analysis to determine what is actually complete. It SHALL correct task status
only when evidence supports the correction.

#### Scenario: Progress evidence agrees
- **WHEN** task status, implementation, Git evidence, and recorded validation coherently establish completed and remaining work
- **THEN** execution resumes the remaining tasks without rerunning a full verification report

#### Scenario: Earlier completion is ambiguous
- **WHEN** checked tasks conflict with code, evidence, or Git history
- **THEN** execution performs focused verification, records the resolved or unresolved state, and does not blindly trust the ledger

### Requirement: Uninterrupted approved execution
Execution SHALL read every schema-reported context artifact and applicable
repository guidance, then complete all approved implementation,
documentation, cleanup, validation, evidence, and task work while no canonical
stop applies. It SHALL continue as far as safely possible. Completing a task
group, reaching a routine checkpoint, or encountering uncertainty resolvable
through authorized inspection SHALL NOT by itself return control.

Execution SHALL use the narrowest risk-justified checks first, record commands
or observations, results, relevant paths, and limitations, update task status
as work is proved, and create the shared explicit-path checkpoint at a safe
terminal handoff. It SHALL stop before independent review and SHALL NOT infer
push, publication, deployment, destructive recovery, or unrelated-path
authority.

Execution SHALL NOT create a normal partial-review route. When a genuine
blocker prevents affected implementation, execution SHALL leave those surfaces
unchanged until an owner decision, embedded Update, access restoration,
external-state change, or another appropriate action resolves the blocker.
Execution SHALL then resume and continue to its normal terminal checkpoint.

#### Scenario: Approved work remains
- **WHEN** incomplete approved work remains and no missing decision, safety
  issue, or out-of-scope consequence prevents progress
- **THEN** execution continues through the remaining work rather than pausing
  for convenience

#### Scenario: A genuine blocker limits progress
- **WHEN** a concrete safety, access, external-state, or inseparable-work
  condition prevents one part of execution
- **THEN** execution completes every other safe in-scope action, leaves
  affected surfaces unchanged, and returns `Blocked` with the exact remaining
  condition

#### Scenario: Blocker is resolved
- **WHEN** the identified owner decision, Update, access, external state, or
  other condition resolves an execution blocker
- **THEN** execution resumes its remaining approved work without entering
  partial review

#### Scenario: Execution completes
- **WHEN** all approved implementation and proof obligations are complete
- **THEN** execution checkpoints only its reviewed paths and asks for a
  separately authorized fresh review

### Requirement: Exceptional execution discovery routing
Upstream Apply progress SHALL NOT be described as producing governed findings.
Ordinary execution observations, task progress, and proof SHALL be recorded as
evidence. When execution instead discovers an implementation defect, false
plan assumption, unforeseen barrier, new consequence, or genuine blocker, it
SHALL classify that exceptional discovery before choosing a route.

Implementation-only defects against an adequate plan MAY be remediated within
retained execution authority when the fix is already in scope. Material plan
defects SHALL use the `change-update` correction-proposal contract. Strategy
changes SHALL route to `roadmap-develop`; independent outcomes and optional
improvements SHALL remain outside execution.

Execution SHALL NOT silently stretch tasks or treat every defect as a planning
change. When new authority is required, it SHALL present one consolidated
bounded proposal rather than requiring separate manual workflow invocations.

#### Scenario: Implementation defect is already in scope
- **WHEN** implementation violates an adequate approved requirement and its correction is within the approved execution scope
- **THEN** execution fixes and validates it without manufacturing a planning update

#### Scenario: Learning invalidates the plan
- **WHEN** execution discovers a false assumption, unintended consequence, material risk, complexity increase, or proof defect in the approved plan
- **THEN** it automatically obtains an exact Update proposal and requests only the approval required for that declared correction sequence

### Requirement: Existing approval covers corrections for the same result
Execution SHALL use the existing approval for the approved result, the listed
delivery files or areas, and directly related rules or files that must change
to keep the result consistent. Within that boundary it SHALL fix implementation
defects, use an embedded Update when planning artifacts must be changed to
describe the corrected result accurately, and repeat only the evidence made
unreliable by the correction without requesting routine approval.

Execution SHALL stop for an owner decision when a correction creates a new
result, expands beyond the listed files or directly related rules, or
importantly changes architecture, public behavior, permissions, risk,
destructive effects, or external effects.

#### Scenario: A correction makes the plan inaccurate
- **WHEN** an in-scope implementation correction makes an approved design
  sentence, task, or evidence description inaccurate without changing the
  approved result or adding an important effect or risk
- **THEN** execution updates the affected planning artifacts and continues the
  correction and validation under the existing approval

#### Scenario: A correction exceeds the existing approval
- **WHEN** a correction would introduce a new capability, external effect,
  permission, destructive operation, or importantly different risk
- **THEN** execution preserves safe in-scope progress and returns for an exact
  owner decision before making that change

### Requirement: Execution maintains the durable evidence record
Once execution begins, execution SHALL create or continue the change-local
`evidence.md`. It SHALL record the approved result and scope, implementation
checkpoint, automated commands and observations, actual results, relevant
paths or commits, and limitations. Each planned automated or human obligation
SHALL retain the full stable numbered label assigned in the proposal's
Evidence and Acceptance Plan. Execution SHALL distinguish completed evidence
from planned review, human acceptance, completion, archive, and roadmap work.

When execution implements material owner feedback or resolves an
agent-produced finding, it SHALL preserve the full `Feedback Item` or `Review
Finding` label and link the corresponding task and evidence instead of copying
the findings record.

`tasks.md` MAY link to concise evidence entries but SHALL NOT copy later
lifecycle work. Execution SHALL NOT create `acceptance.md` or infer human
acceptance from automated results.

#### Scenario: Automated validation runs
- **WHEN** execution runs an approved validation or real-use check
- **THEN** it records the full Automated Evidence label, claim, command or
  observation, result, relevant path or commit, and limitation in
  `evidence.md`

#### Scenario: Feedback correction is implemented
- **WHEN** execution performs an authorized correction for a durable Feedback
  Item or Review Finding
- **THEN** tasks and evidence link that full label and record the actual
  correction without copying the complete assessment

#### Scenario: Human acceptance is still pending
- **WHEN** automated checks pass but owner-visible judgment remains
- **THEN** execution records the remaining full Human Acceptance label without
  marking it passed or adding it as an incomplete delivery task

### Requirement: Documentation plan delivery
Execution SHALL complete documentation in the same task-ledger loop as
implementation, validation, and cleanup. Each documentation task SHALL point
to the approved plan entry that supplies its audience, owning document,
affected links, and proof. Execution SHALL consult that entry while completing
the task; it SHALL NOT create a separate documentation pass after the task
ledger is complete.

Execution SHALL keep the plan accurate as delivery reveals the actual result,
maintain the owning document and affected links, remove superseded or
contradictory guidance, and record focused proof plus justified `NONE`
results. The existing correction rules SHALL decide whether a discovery can be
fixed during execution or needs Update. For example, clearer wording within
the planned document remains execution work, while discovering that a
different document should own the instruction requires Update.

Execution SHALL apply the shared project-documentation editorial rubric as an
author self-check. For every substantively new or rewritten documentation
surface, it SHALL invoke the documentation standard's canonical fresh-reader
check before validation. The execution skill SHALL link to that complete
procedure rather than restating it.

#### Scenario: Approved documentation actions are delivered
- **WHEN** execution completes implementation whose plan contains add, update, delete, and no-op documentation entries
- **THEN** it completes and validates the associated documentation tasks in the normal task loop, records the justified no-op, and records the task evidence

#### Scenario: Actual implementation changes the documentation plan
- **WHEN** execution discovers that the approved canonical owner or audience is materially wrong
- **THEN** it obtains the bounded Update disposition before applying the changed documentation plan

#### Scenario: Documentation detail remains within plan
- **WHEN** execution discovers a clearer heading, link target, or wording choice that preserves the approved audience, owner, action, and consequence
- **THEN** it applies and validates that detail without requiring a planning update

#### Scenario: Planned reference is stale
- **WHEN** a canonical document changes and an approved direct link or copy still points to obsolete or contradictory guidance
- **THEN** execution reconciles that reference or records the exact blocker before declaring documentation work complete

#### Scenario: Execution completes a substantive writing check
- **WHEN** execution materially rewrites an instruction
- **THEN** it applies the shared editorial rubric, obtains one fresh-reader check before validation, incorporates in-scope corrections, records the result and limitations, and later stops for fresh independent review

#### Scenario: Fresh-reader recommendation expands scope
- **WHEN** the reader recommends a behavior, permission, workflow, or documentation-system change outside the approved plan
- **THEN** execution records the recommendation and follows the normal correction route without applying it under editorial authority

### Requirement: Owner-selected immediate feedback implementation
The execution workflow SHALL begin correction after completed execution and
material owner feedback only when the owner chooses implement-now or gives an
equivalent exact correction instruction.

The agent SHALL classify each feedback item against the approved plan and
change boundary. It SHALL use direct remediation when the plan remains
adequate, embedded `change-update` followed by remediation when planning must
change, and the owning workflow when the feedback requires a material owner
decision, roadmap change, or independent outcome. It SHALL preserve each
durable `Feedback Item` label through tasks, evidence, remediation, and fresh
review.

The agent SHALL NOT require the owner to choose between execution and Update
after implement-now is selected. It SHALL still request a consequential
decision that cannot be inferred from the feedback.

When direct remediation follows a completed full change review, execution
SHALL record that review as the baseline and identify the exact remediation
items and requirements, paths, risks, tests, or evidence made unreliable by
the correction so a fresh independent review can remain focused.

#### Scenario: Feedback fits the approved plan
- **WHEN** the owner chooses implement-now and a feedback item identifies an
  implementation defect against an adequate plan
- **THEN** execution performs and validates direct remediation under the exact
  correction authority

#### Scenario: Direct remediation follows completed full review
- **WHEN** direct remediation implements feedback produced by a completed full
  change review
- **THEN** execution records the completed review baseline and the exact
  remediation items and evidence dependencies that the correction invalidates
  for focused fresh independent review

#### Scenario: Feedback makes the plan inaccurate
- **WHEN** the owner chooses implement-now and the required correction
  materially changes approved planning while preserving the result
- **THEN** execution uses embedded `change-update`, continues through the
  bounded remediation, and preserves the Feedback Item label without another
  workflow-choice question

#### Scenario: Feedback introduces an undecided consequence
- **WHEN** the owner chooses implement-now but the feedback leaves an important
  result, scope, architecture, permission, risk, destructive effect, or
  external effect unresolved
- **THEN** execution leaves that consequence unapplied and requests the exact
  missing decision

### Requirement: Execution preserves the governed frame and material plan boundary
Change Execute SHALL remain the parent phase for related Questions, Feedback,
and Direction while approved execution is unfinished. A related Question SHALL
receive a read-only answer without rerouting. Feedback SHALL receive assessment
against the approved plan and current delivery without mutation authority.

While the execution frame remains reliable, Execute SHALL handle related
read-only input and perform already-authorized remaining delivery without
rereading full Governance. After Execute checkpoints complete delivery, a
separately invoked Change Review SHALL inherit the reliable target, protected
plan meaning, evidence dependencies, authority evidence, and checkpoint,
perform its own exact gate, and update the lifecycle position only if that gate
passes. Execute SHALL NOT invoke review or treat its footer as review authority.

Execution MAY apply a clear within-plan correction directly only when it aligns
delivery to unchanged protected plan meaning, adds no material consequence, and
the qualified execution scope and authority cover the exact result. When input
or an implementation discovery may change protected plan meaning, Execution
SHALL perform or compose read-only impact reconciliation, stop the affected
mutation, and use Change Update for every required planning edit. Execution
SHALL resume only after the plan is coherent and current authority covers the
corrected plan and remaining delivery.

#### Scenario: Related question arrives during unfinished execution
- **WHEN** the owner asks a Question about current progress without directing a
  change
- **THEN** Execution answers read-only, preserves the execution frame, and
  continues approved work when no stop applies

#### Scenario: Feedback arrives during unfinished execution
- **WHEN** the owner supplies Feedback about current delivery
- **THEN** Execution assesses it against the approved plan and implementation
  and performs no mutation solely because the owner supplied the Feedback

#### Scenario: Authorized execution continues in the established frame
- **WHEN** Execution has a reliable frame and remaining delivery stays within
  approved plan meaning, authority, scope, risk, consequences, evidence
  dependencies, and checkpoint
- **THEN** it continues the authorized delivery without rereading full
  Governance

#### Scenario: Direction fixes delivery already required by the plan
- **WHEN** Direction identifies an implementation correction that aligns
  delivery to unchanged protected plan meaning and introduces no material
  consequence
- **THEN** Execution applies the smallest correction when its current scope,
  authority, overlap, and safety checks pass

#### Scenario: Direction replaces a settled mechanism
- **WHEN** Direction replaces a settled package, protocol, component, or
  mechanism while keeping the high-level outcome
- **THEN** Execution stops that mutation, reconciles the complete affected-
  surface set, and uses Change Update before delivery aligns to the new plan

#### Scenario: Reconciled correction is not yet authorized
- **WHEN** impact reconciliation identifies a material plan change or
  consequence outside current authority
- **THEN** Execution leaves the affected implementation unchanged and returns
  for the exact owner decision

#### Scenario: Corrected plan returns to execution
- **WHEN** Change Update returns a coherent correction checkpoint and affected-
  surface set and applicable authority covers the corrected plan and remaining
  delivery
- **THEN** Execution verifies the current checkpoint and resumes only the
  authorized implementation, documentation, validation, and evidence scope

#### Scenario: Exact review request inherits the execution frame
- **WHEN** Execution has checkpointed complete delivery and the owner
  separately invokes Change Review as the recorded exact next action
- **THEN** Review inherits the reliable frame without rereading full
  Governance, runs its exact eligibility and authority gate, and enters review
  only if that gate passes
