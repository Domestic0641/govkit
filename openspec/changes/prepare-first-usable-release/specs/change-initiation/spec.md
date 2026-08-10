## ADDED Requirements

### Requirement: Initiation admits durable work against its applicable parent and minimizes the plan

Before creating or continuing a first plan, Change Initiate SHALL determine
whether an active roadmap applies by comparing the requested durable outcome
with the roadmap objective, next usable state, items, order, dependencies,
boundaries, and material overlap. Work covered by an item, requiring an item
correction, or independently contributing to that objective SHALL use the
roadmap-driven route unless the owner makes an informed standalone decision.
When no roadmap applies, initiation SHALL permit the ordinary change-driven
route without inventing one.

For the qualified parent, initiation SHALL challenge whether the proposed
change outcome is the minimum sufficient outcome that advances the roadmap
item or legitimate standalone objective. It SHALL then include only the
requirements, design choices, tasks, safeguards, documents, proof, and
acceptance obligations necessary to deliver that settled outcome safely and
honestly. It SHALL retain required dependency closure and SHALL exclude
optional generality or future work that lacks a current requirement or
evidence-backed near-term consumer.

#### Scenario: Applicable roadmap covers the request
- **WHEN** proposed durable work matches or independently advances an active roadmap objective and its sequence
- **THEN** initiation presents and uses the roadmap relationship rather than silently creating a standalone change

#### Scenario: No active roadmap applies
- **WHEN** no active roadmap objective or item materially covers the requested durable outcome
- **THEN** initiation may qualify one coherent change-driven outcome without requiring or inventing roadmap work

#### Scenario: Outcome is broader than its roadmap item
- **WHEN** the candidate outcome contains independently deferrable behavior not required by the selected roadmap item
- **THEN** initiation removes or separately routes that behavior before composing the complete plan

#### Scenario: Plan element has no necessary contribution
- **WHEN** a requirement, design choice, task, safeguard, document, proof, or acceptance obligation does not materially support the settled outcome or required delivery closure
- **THEN** initiation omits it from the plan and records a future route only when preservation is authorized and useful

### Requirement: Standalone roadmap bypass is explicit and informed

When an applicable roadmap exists and the owner may legitimately proceed
standalone, Change Initiate SHALL disclose the material relationship,
sequencing, dependencies, overlap, divergence, risks, and roadmap lifecycle
effects that the standalone change will not receive. It SHALL require an
explicit owner decision accepting standalone treatment before scaffolding or
mutating that plan. The decision SHALL authorize only the qualified
change-driven planning result and SHALL NOT alter the roadmap or waive another
lifecycle gate.

#### Scenario: Owner chooses standalone treatment knowingly
- **WHEN** the owner explicitly accepts standalone treatment after receiving the required roadmap-fit disclosure
- **THEN** initiation records the decision and its consequences in the proposal and proceeds without claiming roadmap status or effects

#### Scenario: Standalone choice is not informed
- **WHEN** an applicable roadmap exists but the owner has not received or accepted the material sequencing, dependency, overlap, divergence, and lifecycle consequences
- **THEN** initiation stops before scaffold or artifact mutation and asks for the exact route decision
