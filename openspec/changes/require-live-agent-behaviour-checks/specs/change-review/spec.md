# Spec Delta

## ADDED Requirements

### Requirement: Change Review confirms live behaviour observations
For each planned behaviour claim, Change Review SHALL confirm from recorded state, tool calls and transcript that the observation ran as planned and its verdict follows from them, that failed and invalid runs are kept, and that waived claims are recorded as "waived".

#### Scenario: Verdict rests on the agent's claim
- **WHEN** a recorded pass is supported only by the agent's own report
- **THEN** Change Review records a finding and the claim is not accepted as passed

#### Scenario: Failed run omitted
- **WHEN** the evidence omits a run that failed or was invalid
- **THEN** Change Review records a finding
