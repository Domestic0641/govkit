## ADDED Requirements

### Requirement: Initiation compares the objective, proposed outcome, and plan
Before asking the owner to approve a plan, Change Initiate SHALL make two checks. First, it SHALL compare the proposed change outcome with the roadmap objective or standalone owner objective. Second, it SHALL compare the proposed plan with that change outcome. When a credible simpler approach can still deliver the complete outcome, initiation SHALL show that comparison to the owner and SHALL exclude optional machinery that the outcome does not need.

When supporting work needs its own change because combining it with the rest would create a material authority, safety, permission, recovery, delivery, risk, or proof problem, initiation SHALL record the original objective and why the supporting work was discovered in the proposal. The design SHALL explain why a separate change is necessary and which requirements from the original objective still constrain it. A separate change still serves the original objective unless the owner explicitly approves it as its own outcome based on value it provides now.

#### Scenario: Proposed plan is materially overbroad
- **WHEN** the proposed outcome can be delivered through a simpler approach without omitting work or safeguards needed for it to succeed
- **THEN** initiation shows that approach before asking for approval and recommends the simplest complete plan

#### Scenario: Prerequisite is separated for execution
- **WHEN** supporting work needs a separate change but does not provide useful value on its own
- **THEN** initiation records the original objective and discovery reason and keeps the work tied to that objective

#### Scenario: Simpler approach omits necessary work
- **WHEN** a simpler candidate omits correctness, security, recovery, compatibility, migration, documentation, or evidence needed for the outcome to succeed
- **THEN** initiation rejects that candidate as incomplete
