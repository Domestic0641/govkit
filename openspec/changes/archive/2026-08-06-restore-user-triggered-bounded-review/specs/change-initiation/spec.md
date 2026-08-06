## MODIFIED Requirements

### Requirement: Proportional independent change-plan review

Change Initiate SHALL identify the first complete Apply-ready plan, freeze its
run base, working tree, roadmap trace when one exists, and scope-packet
dependencies, and automatically hand it to Plan Review. Plan Review SHALL
calibrate proportional rigor from scope, risk, complexity, uncertainty,
reversibility, invalidated claims, and credible alternative value before
selecting Stage 1 mode. Verification-tier first-plan review SHALL remain
bounded in the presiding context. Focused, Deep, or Adversarial first-plan
review MAY use isolated read-only Stage 1 under the shared automatic-entry
criteria.

Initiation SHALL NOT classify review as `required`, `recommended`, or `not
needed`, select a reviewer, disposition findings, or correct the plan after
handoff.

#### Scenario: Consequential first plan is complete
- **WHEN** a complete plan contains consequential architecture, permission, data, public, external, migration, operational, dependency, risk, proof, or acceptance decisions and proportional rigor exceeds Verification
- **THEN** Initiation freezes it and Plan Review may select appropriately deep isolated first-plan review

#### Scenario: Simple first plan is complete
- **WHEN** a plan is simple, low risk, low complexity, reversible, established-pattern, low uncertainty, and directly provable
- **THEN** it receives bounded Verification-tier Stage 1 in the presiding context

#### Scenario: Size alone does not determine rigor
- **WHEN** a first plan is long or has many tasks but little consequential uncertainty
- **THEN** Plan Review does not select review rigor or isolation solely from those counts

## ADDED Requirements

### Requirement: Initiation establishes canonical change-layer ownership

Before initiation, the roadmap item SHALL be canonical for the candidate
outcome and its position in the roadmap objective. Once Change Initiate creates
the OpenSpec change identity and first planning artifacts, the change SHALL be
canonical for detailed change-layer outcome, requirements, design, tasks,
documentation plan, evidence, and acceptance. Initiation SHALL preserve a
durable roadmap link and SHALL NOT edit the roadmap merely to mirror planning
detail.

The roadmap SHALL remain canonical for objective, item identity and link,
sequence, dependencies, lifecycle status, inter-item boundaries, and later-
item relationships. Initiation SHALL preserve those facts and the source trace
in the complete plan but SHALL NOT independently assess or disposition roadmap
impact. It SHALL hand the plan to Plan Review, whose Stage 1 detects any changed
or uncertain roadmap-layer fact and whose Stage 2 owns the Roadmap Develop
recommendation and update-now or defer/skip choice.
Separately authorized mechanical item-status or next-action transitions SHALL
remain roadmap-layer effects and SHALL NOT make the roadmap canonical for plan
detail.

#### Scenario: Initiation refines candidate detail
- **WHEN** Change Initiate turns one roadmap item into an OpenSpec change and makes its detailed outcome, requirements, design, proof, or acceptance more precise without changing roadmap-layer truth
- **THEN** the OpenSpec change becomes canonical for that detail and Initiation does not synchronize the refined wording into the roadmap item

#### Scenario: Initiated plan still fits the roadmap layer
- **WHEN** the first complete plan preserves the roadmap objective, item identity/link, sequence, dependencies, status, inter-item boundaries, and later-item relationships
- **THEN** Initiation freezes the plan and Plan Review verifies fit without requiring mirrored roadmap text

#### Scenario: Planning changes roadmap-layer truth
- **WHEN** planning changes or leaves uncertainty about the roadmap objective, identity/link, sequence, dependency, status, inter-item boundary, or later-item relationship
- **THEN** Initiation freezes the complete plan and trace, and Plan Review Stage 1 detects the effect for Stage 2 disposition

#### Scenario: Owner defers roadmap alignment
- **WHEN** Plan Review Stage 2 presents a roadmap-layer effect and the owner chooses later or skip
- **THEN** Plan Review records the divergence and may stabilize the change only as standalone with no roadmap lifecycle effect

#### Scenario: Mechanical activation remains authorized
- **WHEN** the roadmap standard and exact authority permit a mechanical item-status or next-action transition during initiation
- **THEN** Initiation may apply only that roadmap-layer effect without copying change-layer plan detail into the roadmap
