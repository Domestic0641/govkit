## ADDED Requirements

### Requirement: Execution challenges material implementation additions within the reviewed plan
Before committing to a material implementation architecture or mechanism not already fixed by the stable reviewed plan, Change Execute SHALL compare it with the smallest credible implementation that completely satisfies the plan. The proportional challenge SHALL cover additions such as infrastructure, durable state, persistence, configuration, services, dependencies, interfaces, abstraction layers, compatibility breadth, recovery machinery, background processes, privileged helpers, proof systems, or lasting operating burden. Execute MAY remove unnecessary implementation complexity but SHALL NOT omit or redefine approved requirements, safeguards, documentation, tasks, or proof.

#### Scenario: Existing boundary satisfies the reviewed plan
- **WHEN** a small existing boundary and a new generalized abstraction or service can both satisfy the reviewed plan without a material safety or proof difference
- **THEN** Execute chooses the existing boundary and does not add the generalized mechanism

#### Scenario: Additional coordination is required
- **WHEN** the reviewed plan's correctness or recovery requirements cannot be satisfied without additional state or coordination
- **THEN** Execute retains the smallest sufficient mechanism and records the plan-relative reason the simpler implementation is incomplete

#### Scenario: Claimed implementation need changes the plan
- **WHEN** supposedly necessary complexity would materially change reviewed architecture, risk, scope, proof, or operating burden
- **THEN** Execute stops and routes the issue through Plan Review Stage 2, Change Update, and Plan Review instead of silently expanding delivery

#### Scenario: Corrections accumulate complexity
- **WHEN** accumulated execution corrections materially increase implementation complexity
- **THEN** Execute reapplies the implementation comparison to their combined effect
