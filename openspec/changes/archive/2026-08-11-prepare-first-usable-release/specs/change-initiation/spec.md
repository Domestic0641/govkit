## ADDED Requirements

### Requirement: Initiation admits durable work against its governing objective and minimizes the plan

Before its authority declaration and before creating or continuing a first
plan, Change Initiate SHALL compare the requested durable outcome with every
active roadmap that could materially apply, including objective, next usable
state, items, order, dependencies, boundaries, and overlap. Multiple active
roadmaps are permitted only as independent strategic objectives; one change
SHALL select exactly one roadmap and item. If more than one materially applies
and one exact governing relationship cannot be established, initiation SHALL
stop for owner or Roadmap Develop resolution.

Work covered by an item, requiring an item correction, or independently
contributing to that objective SHALL use the roadmap-driven route unless the
owner makes an informed standalone decision. When no roadmap applies,
initiation SHALL permit the ordinary change-driven route without inventing one.

For the qualified roadmap objective/item or standalone owner objective,
initiation SHALL challenge whether the proposed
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
- **THEN** initiation omits it from the plan and records an improvement packet only when preservation is authorized and useful

#### Scenario: More than one roadmap could govern the outcome
- **WHEN** two active roadmaps materially cover the requested outcome and one exact roadmap/item relationship is not established
- **THEN** initiation stops before its authority declaration and requests owner or Roadmap Develop resolution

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

### Requirement: Initiation reuses linked or clearly relevant improvement support

After settling its governing objective and before composing the plan, Change
Initiate SHALL inspect active improvement packets only when the request links
them or their ownership and subject are clearly relevant to the settled
outcome. It SHALL also inspect a linked archived packet adopted by the selected
roadmap item. It SHALL consume applicable inline or split evidence, research,
brainstorming, background, alternatives, architecture, and phasing as planning
input, revalidate current applicability, and avoid duplicate exploration. It
SHALL NOT treat advisory packet content as approved requirements, design, or
authority. If the owner adopts a packet directly into an authorized standalone
change, initiation SHALL archive the intact packet with a disposition and
change locator in the same planning workflow and SHALL link that archived
support from the change. Roadmap-owned adoption SHALL route through Roadmap
Develop rather than silently altering strategy.

#### Scenario: Linked project proposal supports a standalone change
- **WHEN** the owner authorizes a standalone change from a linked active project improvement packet
- **THEN** initiation archives the intact packet with its disposition and links it from the new change plan

#### Scenario: Packet is neither linked nor clearly relevant
- **WHEN** an active improvement packet has no clear relationship to the settled change outcome
- **THEN** initiation does not load or mutate it as routine planning overhead

#### Scenario: Linked adopted packet prevents duplicate exploration
- **WHEN** a roadmap-linked archived proposal contains relevant evidence, research, brainstorming, or architectural recommendations
- **THEN** initiation reuses and revalidates that support while keeping the change artifacts authoritative for the resulting plan
