## MODIFIED Requirements

### Requirement: Findings and low-ceremony correction routing
Review SHALL record each actionable finding in a linked `findings.md` with its
severity, affected requirement, standard, or path, evidence, effect, correction
type, and final result. Blocking findings SHALL prevent a pass. Review SHALL
NOT edit implementation or approved planning.

Review SHALL record the reviewed commit, overall result, and a link to any
`findings.md` in `evidence.md`. When there are no actionable findings, it
SHALL NOT create an empty findings file.

Review SHALL consolidate related findings and automatically choose the
smallest correction route:

- an implementation-only correction for defects against an adequate plan;
- an embedded `change-update` for important planning defects;
- one combined correction when both are required; or
- roadmap development or a separate change when the correction exceeds the
  approved result.

When the required correction preserves the approved result, stays within the
listed files or directly related rules, and adds no important effect or risk,
the existing approval SHALL cover matching plan updates, implementation
correction, and affected evidence without another routine approval. Review
SHALL request a new decision only for a new result, an expanded boundary, or an
important change to architecture, behavior, permissions, risk, destructive
effects, or external effects. Corrected work SHALL return for fresh independent
review unless the owner explicitly waives that check, and the correcting agent
SHALL NOT certify its own work.

#### Scenario: Verify identifies implementation-only issues
- **WHEN** findings show the approved plan remains adequate and correction
  stays within the approved result and listed files or directly related rules
- **THEN** review routes the bounded implementation correction under the
  existing approval without invoking Update or requesting another routine
  approval

#### Scenario: Findings expose an in-scope plan defect
- **WHEN** findings require approved planning artifacts to change but preserve
  the approved result and boundary and add no important effect or risk
- **THEN** review includes the Update and implementation correction in the
  existing approved sequence without another routine owner stop

#### Scenario: A finding requires an important new effect
- **WHEN** a proposed correction introduces a new result, expanded boundary, or
  importantly different architecture, behavior, permission, risk, destructive
  effect, or external effect
- **THEN** review presents one exact decision request and leaves that change
  unapplied

#### Scenario: A correction finishes
- **WHEN** the authorized correction and focused validation finish
- **THEN** findings are marked addressed and the change returns for fresh
  independent review unless that check has been explicitly waived

### Requirement: Post-review human acceptance and completion invitation
Review SHALL identify only the owner-visible claims and important risks that
automation and independent verification cannot establish. It SHALL plan the
minimum real-world observations needed to cover those distinct claims without
imposing a fixed task count. Internal or documentation-only work MAY be
accepted from a clear evidence summary and satisfaction decision when no
separate owner action adds useful evidence.

Review SHALL begin with the stable human-acceptance IDs in the proposal's
Evidence and Acceptance Plan. It MAY refine how a planned observation is
performed, but SHALL NOT silently add or remove a claim. A material addition
or removal SHALL be reconciled through `change-update`.

Review SHALL preserve earlier observations when their claim, behavior,
evidence, risk, and owner-visible effect remain unchanged. After review passes,
it SHALL start with a concise combined overview of every remaining ID. For
each ID, the overview SHALL state the claim, high-level relevant evidence,
expected result, and safe alternatives. It SHALL let the owner answer every
remaining ID together or request a guided one-requirement-at-a-time
walkthrough.

For a guided walkthrough, review SHALL bring forward each requirement's claim,
relevant artifact evidence, requested observation or decision, expected
result, and safe alternatives before asking for that requirement's result. It
SHALL help interpret the response and record the result before advancing.
The owner SHALL NOT need to open the planning or evidence artifacts merely to
understand the requirement.

For a combined response, review SHALL accept the owner's results directly from
the initial overview or present more detail when requested. After every
requirement has a result, review SHALL ask for overall satisfaction and
whether completion should proceed; the combined route MAY include those
decisions in the same question. Each obligation SHALL have one recorded
result: `passed`, `delegated`, `not applicable`, or `waived`. Review SHALL NOT
infer a result or describe a waiver as a pass.

The remaining observations and their eventual results SHALL be recorded in
`evidence.md`. Review SHALL NOT create `acceptance.md`.

#### Scenario: An evidence summary is enough
- **WHEN** an internal or documentation change has no owner-visible behavior that requires a separate real-use action
- **THEN** review presents the verified evidence and asks once whether the
  owner is satisfied and wants completion

#### Scenario: Observable actions remain
- **WHEN** a user-interface, installation, workflow, or integration claim requires owner-visible use to establish it
- **THEN** review presents the smallest set of actions covering the distinct
  claims and risks before the combined satisfaction and completion question

#### Scenario: Review opens acceptance
- **WHEN** independent review passes and acceptance requirements remain
- **THEN** review immediately presents every remaining ID with its claim,
  high-level relevant evidence, expected result, and safe alternatives, then
  lets the owner answer them together or request guided handling

#### Scenario: Owner chooses a guided walkthrough
- **WHEN** the owner requests help after the combined overview
- **THEN** review explains and resolves one stable ID at a time from the
  relevant artifact evidence without requiring the owner to open those
  artifacts, then asks once for overall satisfaction and completion direction

#### Scenario: Owner chooses a combined response
- **WHEN** the owner decides the remaining acceptance requirements from the
  initial overview
- **THEN** review accepts one combined result, satisfaction, and completion
  response without requiring another route-selection turn

#### Scenario: Review refines an observation
- **WHEN** independent review finds that a planned human observation needs
  clearer steps without changing its claim
- **THEN** review keeps the same stable ID, records the refined steps, and does
  not silently add or remove an acceptance claim

#### Scenario: Earlier observation remains valid
- **WHEN** the correction did not change the accepted claim, behavior,
  evidence, risk, or owner-visible effect
- **THEN** review preserves that observation and does not require ceremonial repetition

#### Scenario: Owner delegates or waives an observation
- **WHEN** the owner explicitly delegates a named observation to an accepted source or waives it for the selected change
- **THEN** review records `delegated` with the named source and result or
  `waived` with the limitation, without claiming that the owner performed or
  passed the observation

#### Scenario: Review passes without findings
- **WHEN** independent review passes and identifies no actionable finding
- **THEN** review records the reviewed commit and passing result in
  `evidence.md` without creating an empty `findings.md`
