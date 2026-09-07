## ADDED Requirements

### Requirement: Execution minimizes implementation without redefining the stable plan
Change Execute SHALL choose the smallest implementation that satisfies every stable reviewed-plan obligation. It SHALL NOT silently delete a reviewed safeguard, redefine the outcome, or call an incomplete implementation simpler.

When cumulative non-proof correction materially enlarges architecture, infrastructure, privilege, authority, operational burden, or maintenance in a plan-changing way, Execute SHALL stop affected hardening and use the existing Plan Review Stage 2 to Change Update to Plan Review route.

#### Scenario: Smaller implementation omits a stable obligation
- **WHEN** a proposed implementation is smaller only because it omits a stable-plan requirement or safeguard
- **THEN** Execute rejects it or routes a genuine contradiction through the existing correction process

#### Scenario: Corrections materially enlarge the route
- **WHEN** successive non-proof corrections make the total implementation materially larger than the reviewed route
- **THEN** Execute stops the affected work and requests existing plan reconsideration rather than assuming added scope
