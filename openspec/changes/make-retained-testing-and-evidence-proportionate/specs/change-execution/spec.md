## ADDED Requirements

### Requirement: Execution applies proportionate tests and verification and an approved repository-wide cleanup
When the shared rule requires current project test-family guidance, Change Execute SHALL create or reuse a discoverable project-owned guide before relying on it.
Change Execute SHALL apply the canonical proportional tests-and-verification rule when building approved tests or supporting apparatus, including unit or integration tests, fixtures, mocks, snapshots, harnesses, and temporary or canary repositories. Their implementation and combined construction, setup, execution, diagnosis, cleanup, and maintenance burden SHALL remain proportionate to the importance of the accepted behavior and its credible regression risk. When current project test-family guidance exists, Change Execute SHALL use it with the executable inventory and update the guidance when delivery changes a family’s purpose, protected risk, apparatus, trigger, limitation, or reconsideration condition. The executable inventory SHALL remain the sole owner of file and tier membership. Repository-shaped apparatus SHALL protect a named repository-level behavior and remain bounded to its necessary contents and lifecycle. Exact-text assertions SHALL be retained only for stable machine-consumed contracts; checks whose only claim is that ordinary prose contains prescribed wording SHALL be removed or replaced with evidence of the actual artifact, behavior, record, or review. When an approved plan requires repository-wide cleanup, Change Execute SHALL first make the shared rule and its thin lifecycle invocations usable, then reconcile every in-scope family with current source and accepted behavior, apply the approved retention criteria, and deliver concrete simplification, consolidation, re-tiering, or removal wherever retained cost no longer earns distinct protection. It SHALL preserve risk-justified coverage and SHALL record the before-and-after family result, affected evidence, and limitations. Repository-wide scope SHALL NOT require every family to change.

#### Scenario: Execution builds approved verification
- **WHEN** delivery adds or materially revises an approved automated check
- **THEN** execution uses the cheapest faithful implementation for its accepted behavior and credible regression risk and avoids test machinery whose recurring burden exceeds its distinct protection

#### Scenario: A family has distinct high-value protection
- **WHEN** current evidence shows that a test family is the cheapest faithful protection for a credible safety, permission, privacy, migration, recovery, integration, platform, or release risk
- **THEN** execution retains the family and records its value, trigger, burden, and reconsideration condition

#### Scenario: A family contains removable decision apparatus
- **WHEN** current evidence shows that test machinery serves a completed investigation and no longer uniquely protects accepted behavior
- **THEN** execution simplifies, consolidates, re-tiers, or removes it while preserving any focused checks that still earn retention

#### Scenario: A test only asserts ordinary prose wording
- **WHEN** a retained check searches a human-authored document for prescribed words or phrases without a stable machine consumer
- **THEN** execution removes or replaces it and uses inspection, behavioral evidence, or the required review for the underlying claim

#### Scenario: Repository-shaped apparatus is retained
- **WHEN** a fixture or temporary or canary repository is the cheapest faithful protection for discovery, installation, upgrade, migration, recovery, or another named repository-level behavior
- **THEN** execution retains only the necessary contents and lifecycle and records its total burden and reconsideration condition

#### Scenario: The inventory finds no justified change in one family
- **WHEN** one assessed family already has proportionate cost and distinct regression value
- **THEN** execution may retain it unchanged while continuing the repository-wide assessment and delivering justified cleanup elsewhere

#### Scenario: Delivery changes a family’s role

- **WHEN** an approved implementation changes a family’s protected risk, apparatus, trigger, limitation, or reconsideration condition
- **THEN** execution updates the maintained project guidance while leaving file and tier membership in the executable inventory
