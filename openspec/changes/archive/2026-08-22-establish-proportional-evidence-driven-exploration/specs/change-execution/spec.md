## ADDED Requirements

### Requirement: Execution preserves the meaning and authority of planned evidence
Change Execute SHALL perform only research, prototypes, experiments, or other
observations authorized by the stable plan and current permission. It SHALL
record actual conditions, provenance, observations, limitations, evidence reuse,
and result meaning without redefining frozen claims after results are known or
inferring value, causality, production fitness, or generality beyond the
observed conditions.

When executing planned source research or local validation, it SHALL preserve
the inspected source and external claim separately from applicability reasoning,
local reproduction, and local observation, and SHALL NOT upgrade an unresolved
external claim because it supports the selected approach.

#### Scenario: Execution produces an unexpected observation
- **WHEN** authorized evidence contradicts or falls outside the frozen claim
- **THEN** execution preserves the observation and limitation and routes any new hypothesis as exploratory rather than rewriting the original prediction

#### Scenario: Planned evidence requires new authority
- **WHEN** an evidence task needs data access, human participation, telemetry, worker dispatch, or external effects not currently authorized
- **THEN** execution stops for the exact authority instead of treating the plan or evidentiary value as permission

#### Scenario: Experiment reaches its declared stop condition
- **WHEN** the decision is resolved or no plausible next result can repay further effort
- **THEN** execution stops the evidence sequence and records the result without continuing because of sunk cost

#### Scenario: External failure report cannot be reproduced locally
- **WHEN** authorized execution inspects a relevant practitioner report but the planned local check does not reproduce its reported failure
- **THEN** execution records the report and local observation separately without declaring the report false or the local risk resolved beyond tested conditions
