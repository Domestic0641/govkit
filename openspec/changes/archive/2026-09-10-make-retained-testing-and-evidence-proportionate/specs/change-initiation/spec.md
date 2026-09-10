## ADDED Requirements

### Requirement: Initiation plans proportionate proposed and retained tests and verification
When a plan proposes or retains tests or supporting apparatus—including unit or integration tests, fixtures, mocks, snapshots, harnesses, or temporary or canary repositories—or promotes decision-investigation apparatus into permanent product verification, Change Initiate SHALL require its Evidence and Acceptance Plan to apply the canonical proportional tests-and-verification rule. When that rule's proportional threshold requires current project test-family guidance, Change Initiate SHALL require the plan to create or reuse a discoverable project-owned guide; otherwise it SHALL permit the guide to be omitted. When guidance exists, Change Initiate SHALL consult it and the executable inventory, decide whether an existing family faithfully covers the risk, and plan a guidance update only when family purpose, protected risk, apparatus, trigger, limitation, or reconsideration condition changes. Existing family membership SHALL NOT justify a redundant test. A proposed test or apparatus SHALL identify the accepted behavior, credible regression risk, and cheapest faithful method with detail proportionate to its importance and combined construction, setup, execution, diagnosis, cleanup, and maintenance burden. A materially expensive retained or promoted family SHALL also identify its distinct value beyond other evidence, intentional execution trigger, and condition for narrowing, consolidation, slower placement, or retirement. Repository-shaped apparatus SHALL protect a named repository-level behavior and be bounded to its necessary contents and lifecycle. Change Initiate SHALL keep ordinary cheap checks lightweight, SHALL accept exact-text assertions as tests only for stable machine-consumed contracts, and SHALL NOT accept ordinary prose presence as proof of writing quality, procedural compliance, judgment, or a governed event. It SHALL NOT require a registry, score, quota, or per-test form.

#### Scenario: A plan proposes new automated verification
- **WHEN** a plan proposes building a new test or verification family
- **THEN** its Evidence and Acceptance Plan ties that verification to accepted behavior and a credible risk, selects the cheapest faithful method, and sizes the explanation to its importance and recurring burden

#### Scenario: A costly family remains in the plan
- **WHEN** a proposed plan retains a materially expensive test family
- **THEN** its Evidence and Acceptance Plan records the complete family justification and reconsideration condition before the first plan is frozen

#### Scenario: Decision apparatus is proposed as permanent verification
- **WHEN** a plan would retain experiment-specific fixtures, validators, scorers, or runtime simulation after their decision is resolved
- **THEN** initiation requires an explicit promotion justification tied to accepted product behavior and recurring risk

#### Scenario: A fixture or canary repository is proposed
- **WHEN** a plan proposes repository-shaped test apparatus
- **THEN** initiation requires a named repository-level behavior, rejects a cheaper faithful direct or inline method, and bounds the apparatus contents and lifecycle

#### Scenario: A plan proposes prose presence as proof
- **WHEN** a proposed check only finds prescribed words or phrases in ordinary human-authored guidance
- **THEN** initiation rejects it as proof of compliance unless the exact text is a stable machine-consumed contract

#### Scenario: Ordinary focused verification is sufficient
- **WHEN** a cheap focused check faithfully protects a named regression risk without material recurring burden
- **THEN** initiation permits a brief risk-and-method explanation without imposing the expensive-family account

#### Scenario: Current project guidance already covers the risk

- **WHEN** a proposed check belongs to an existing family whose documented purpose and trigger faithfully cover the regression risk
- **THEN** initiation permits the ordinary lightweight case and requires a guidance update only if the family’s meaning or apparatus changes
