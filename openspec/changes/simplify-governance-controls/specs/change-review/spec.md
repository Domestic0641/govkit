## MODIFIED Requirements

### Requirement: Findings and low-ceremony correction routing
Review SHALL record each actionable finding with severity, affected
requirement, standard, or path, evidence, consequence, classification, and
exact disposition. Blocking findings SHALL prevent a pass. Review SHALL NOT
edit implementation or approved planning.

Review SHALL consolidate related findings and automatically choose the
smallest correction route:

- implementation-only remediation for defects against an adequate plan;
- embedded `change-update` reconciliation for material planning defects;
- one combined correction when both are required; or
- roadmap development or a separate change when the correction exceeds the
  current outcome.

When the required correction preserves the approved outcome, declared
surfaces, and material consequences, existing outcome-scoped authority SHALL
cover planning reconciliation, remediation, and affected proof without another
routine approval. Review SHALL request a new decision only for a new outcome,
expanded boundary, material architecture, behavior, permission, risk,
destructive effect, or external effect. Remediation SHALL return for fresh
independent review unless the owner explicitly waives that repository
protection, and the remediating context SHALL NOT certify its own work.

#### Scenario: Verify identifies implementation-only issues
- **WHEN** findings show the approved plan remains adequate and correction stays within the approved outcome and surfaces
- **THEN** review routes bounded execution remediation under retained authority without invoking Update or requesting another routine approval

#### Scenario: Findings expose an in-scope plan defect
- **WHEN** findings require approved planning artifacts to change but preserve the approved outcome, boundary, and material consequences
- **THEN** review embeds Update reconciliation and remediation in the retained sequence without another routine owner gate

#### Scenario: Finding changes the consequence
- **WHEN** a proposed correction introduces a new outcome, expanded boundary, or materially different architecture, behavior, permission, risk, destructive effect, or external effect
- **THEN** review presents one exact decision request and leaves that consequence unapplied

#### Scenario: Remediation completes
- **WHEN** authorized remediation and focused validation finish
- **THEN** findings are marked addressed and the change returns for fresh independent review unless that protection has been explicitly waived

### Requirement: Post-review proportional acceptance and completion invitation
Review SHALL identify only the owner-visible claims and material risks that
automation and independent verification cannot establish. It SHALL plan the
minimum real-world observations needed to cover those distinct claims without
imposing a fixed task count. Internal or documentation-only work MAY be
accepted from a clear evidence summary and satisfaction decision when no
separate owner action adds material proof.

Review SHALL preserve earlier observations whose claim, behavior, evidence,
risk, and owner-visible consequence remain unchanged. After review passes, it
SHALL present the remaining observations together with their expected results
and evidence, then ask one direct question that records owner satisfaction and
whether completion should proceed. Each obligation SHALL be recorded as
`passed`, `delegated`, `not applicable`, or `waived`; review SHALL NOT infer a
disposition or describe a waiver as a pass.

#### Scenario: Evidence summary is proportionate
- **WHEN** an internal or documentation change has no owner-visible behavior that requires a separate real-use action
- **THEN** review presents the verified evidence and asks once whether the owner is satisfied and wants completion

#### Scenario: Observable actions remain
- **WHEN** a user-interface, installation, workflow, or integration claim requires owner-visible use to establish it
- **THEN** review presents the smallest set of actions covering the distinct claims and risks before the consolidated satisfaction and completion question

#### Scenario: Earlier observation remains valid
- **WHEN** remediation did not change the accepted claim, behavior, evidence, risk, or owner-visible consequence
- **THEN** review preserves that observation and does not require ceremonial repetition

#### Scenario: Owner delegates or waives an observation
- **WHEN** the owner explicitly delegates a named observation to an accepted source or waives it for the selected change
- **THEN** review records `delegated` with the named source and result or `waived` with the limitation, without claiming that the owner performed or passed the observation
