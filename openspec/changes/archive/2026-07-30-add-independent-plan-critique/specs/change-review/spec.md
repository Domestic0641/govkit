## MODIFIED Requirements

### Requirement: Findings and owner-controlled correction routing

After execution, Change Review SHALL independently verify the completed change
through upstream `openspec-verify-change`, preserve every owner-feedback and
review item in `findings.md`, and record proof in `evidence.md`. It SHALL
interpret feedback and direction through the shared
feedback-and-corrections standard and SHALL keep reviewer findings advisory.

For each accepted correction, the governing workflow SHALL classify whether
the intended result is preserved or changed and SHALL separately assess
consequence and authority:

- an implementation-only correction within existing intent SHALL route
  directly to Change Execute;
- a correction requiring planning-artifact revision SHALL route through
  Change Update and then Change Execute; and
- a substantive change of intended result SHALL require an exact governing
  recommendation and applicable owner authority before Change Update and
  subsequent execution.

Change Review findings SHALL NOT cause Change Update to launch another
independent plan reviewer. Later post-remediation Change Review SHALL be a
separate delivery-lifecycle verification, not recursive plan review.

#### Scenario: Owner requests assessment

- **WHEN** completed execution receives owner feedback without correction direction
- **THEN** Change Review records the feedback, assesses it with verification evidence, and recommends no change or one exact correction

#### Scenario: Supplied feedback is already satisfied

- **WHEN** verification shows that the approved plan and implementation already satisfy the feedback
- **THEN** Change Review records the evidence and recommends no correction

#### Scenario: Review discovers an implementation defect

- **WHEN** upstream Verify or repository evidence finds delivery that does not match the approved plan
- **THEN** Change Review records the finding and routes an authorized implementation-only correction to Change Execute

#### Scenario: Correction requires a planning edit

- **WHEN** an accepted response requires one or more existing planning artifacts to change
- **THEN** Change Review records the finding and routes the exact authorized plan correction through Change Update before Change Execute

#### Scenario: Feedback changes intended result

- **WHEN** owner feedback would change what the plan is intended to achieve
- **THEN** Change Review presents the revised intent, affected planning and delivery surfaces, consequences, evidence, recommendation, and blocked effect before mutation

#### Scenario: Approach correction preserves intent but changes consequence

- **WHEN** a proposed remediation preserves the intended result but introduces an unresolved consequential architecture, permission, risk, or external effect
- **THEN** Change Review requests human judgment under the shared test before routing correction

#### Scenario: Evidence resolves possible human judgment

- **WHEN** verification evidence, standards, and existing owner decisions determine one authorized response
- **THEN** Change Review resolves and records the item without requesting another owner choice

#### Scenario: Owner authorizes implementation-only remediation

- **WHEN** the owner directs or approves an exact correction that aligns delivery to the unchanged plan
- **THEN** Change Review composes Change Execute without invoking Change Update

#### Scenario: Owner authorizes a changed plan and delivery

- **WHEN** the owner authorizes an exact correction that changes planning artifacts and subsequent implementation
- **THEN** Change Review composes Change Update, preserves review as parent until planning returns, and then composes Change Execute for the authorized delivery

#### Scenario: Update receives review findings

- **WHEN** Change Update receives an independent Change Review finding
- **THEN** it assesses and reconciles the authorized plan correction without launching another independent plan review

#### Scenario: Remediation completes

- **WHEN** correction execution reaches its local checkpoint
- **THEN** a later Change Review independently verifies the remediated delivery and updates the existing findings and evidence without being treated as recursive planning review
