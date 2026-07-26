## ADDED Requirements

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
approved Apply scope without reapproving it. A changed plan, completed Apply,
missing dependency, unsafe overlap, or other ineligible state SHALL be
redirected before state-changing execution entry.

#### Scenario: Fresh pending plan enters execution
- **WHEN** the owner invokes execution for a complete unchanged dependency-ready pending plan
- **THEN** execution records approval, declares its exact Apply scope, and begins implementation without a separate approval response

#### Scenario: Partial approved execution resumes
- **WHEN** the owner invokes execution for an unchanged approved plan with incomplete Apply work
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
stop applies. Completing a task group SHALL NOT by itself return control.

Execution SHALL use the narrowest risk-justified checks first, record commands
or observations, results, relevant paths, and limitations, update task status
as work is proved, and create the shared explicit-path checkpoint at a safe
terminal handoff. It SHALL stop before independent review and SHALL NOT infer
push, publication, deployment, destructive recovery, or unrelated-path
authority.

#### Scenario: Approved work remains
- **WHEN** incomplete approved work remains and no missing decision, safety issue, or out-of-scope consequence prevents progress
- **THEN** execution continues through the remaining work rather than pausing for convenience

#### Scenario: Execution completes
- **WHEN** all approved implementation and proof obligations are complete
- **THEN** execution checkpoints only its reviewed paths and asks for a separately authorized fresh review

### Requirement: Execution finding classification
When execution discovers a problem, it SHALL classify the finding before
choosing a route. Implementation-only defects against an adequate plan MAY be
remediated within retained Apply authority when the fix is already in scope.
Material plan defects SHALL use the `change-update` correction-proposal
contract. Strategy changes SHALL route to `roadmap-develop`; independent
outcomes and optional improvements SHALL remain outside execution.

Execution SHALL NOT silently stretch tasks or treat every defect as a planning
change. When new authority is required, it SHALL present one consolidated
bounded proposal rather than requiring separate manual workflow invocations.

#### Scenario: Implementation defect is already in scope
- **WHEN** implementation violates an adequate approved requirement and its correction is within the approved Apply scope
- **THEN** execution fixes and validates it without manufacturing a planning update

#### Scenario: Learning invalidates the plan
- **WHEN** execution discovers a false assumption, unintended consequence, material risk, complexity increase, or proof defect in the approved plan
- **THEN** it automatically obtains an exact Update proposal and requests only the approval required for that declared correction sequence
