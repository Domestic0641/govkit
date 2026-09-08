## ADDED Requirements

### Requirement: Change Review independently challenges delivered complexity
Change Review SHALL compare the delivered result with both the confirmed objective and approved plan and SHALL determine whether material lasting complexity is justified by either. It SHALL consider a credible simpler complete delivered architecture when material added complexity exists, preserve complexity required for correctness, security, permission, recovery, compatibility, migration, documentation, or truthful proof, and route unjustified complexity through the existing correction workflow without remediating delivery itself.

#### Scenario: Mechanically complete delivery contains overbuild
- **WHEN** all tasks and tests pass but delivery adds lasting architecture not required by the objective or approved plan and a credible simpler complete implementation exists
- **THEN** Change Review records a blocking implementation, plan, or roadmap defect according to the source of the excess and routes its correction

#### Scenario: Delivery complexity is necessary
- **WHEN** a concrete approved requirement or safeguard makes the credible smaller architecture incomplete
- **THEN** Change Review accepts the necessary complexity rather than preferring fewer components simplistically

#### Scenario: Valuable excess work is a separate outcome
- **WHEN** delivered or proposed machinery is independently valuable but unnecessary for the current objective and plan
- **THEN** Change Review excludes it from acceptance of the current delivery and routes it for a separate outcome decision
