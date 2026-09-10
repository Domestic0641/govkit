## ADDED Requirements

### Requirement: Execution applies an approved repository-wide verification cleanup
When an approved plan requires repository-wide verification cleanup, Change Execute SHALL reconcile every in-scope test family with current source and accepted behavior, apply the approved retention criteria, and deliver concrete simplification, consolidation, re-tiering, or removal wherever retained cost no longer earns distinct protection. It SHALL preserve risk-justified coverage and SHALL record the before-and-after family result, affected evidence, and limitations. Repository-wide scope SHALL NOT require every family to change.

#### Scenario: A family has distinct high-value protection
- **WHEN** current evidence shows that a test family is the cheapest faithful protection for a credible safety, permission, privacy, migration, recovery, integration, platform, or release risk
- **THEN** execution retains the family and records its value, trigger, burden, and reconsideration condition

#### Scenario: A family contains removable decision apparatus
- **WHEN** current evidence shows that test machinery serves a completed investigation and no longer uniquely protects accepted behavior
- **THEN** execution simplifies, consolidates, re-tiers, or removes it while preserving any focused checks that still earn retention

#### Scenario: The inventory finds no justified change in one family
- **WHEN** one assessed family already has proportionate cost and distinct regression value
- **THEN** execution may retain it unchanged while continuing the repository-wide assessment and delivering justified cleanup elsewhere
