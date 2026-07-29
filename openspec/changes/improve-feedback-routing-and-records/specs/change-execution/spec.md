## ADDED Requirements

### Requirement: Owner-selected immediate feedback implementation
After execution has completed and material owner feedback is received, the
execution workflow SHALL begin correction only when the owner chooses
implement-now or gives an equivalent exact correction instruction.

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

## MODIFIED Requirements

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
