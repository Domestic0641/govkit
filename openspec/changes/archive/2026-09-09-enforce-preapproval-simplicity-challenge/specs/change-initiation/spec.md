## MODIFIED Requirements

### Requirement: Initiation compares the objective, proposed outcome, and plan
Before asking the owner to approve a plan, Change Initiate SHALL identify the governing roadmap or standalone objective, the current item/change boundary, and the result required now. It SHALL establish the smallest credible complete outcome that advances that objective and the smallest credible complete plan that safely and truthfully delivers that outcome. It SHALL compare the proposal with both baselines and reconcile each material addition as necessary now, owned elsewhere, optional and deferred, or a separate consequential outcome requiring the existing decision route.

Incomplete partial controls and obviously oversized services, databases, frameworks, registries, or platforms SHALL NOT satisfy the baseline comparison. Initiation SHALL remove unsupported machinery before confirmation and SHALL identify the concrete requirement, safeguard, delivery need, or evidence that makes retained material complexity necessary. When feedback or new evidence materially expands proof, compatibility, infrastructure, state, recovery, environment coverage, operating burden, roadmap allocation, lasting maintenance, or the practical outcome, initiation SHALL reapply the affected comparison and resolve the expansion through the existing consequence and confirmation rules.

Before requesting protected confirmation, initiation SHALL emit a brief reviewable result. The result SHALL identify the credible outcome and plan baselines, material differences, work removed or routed, and concrete reasons for retained complexity. It MAY omit categories with no material result. A bare assertion that the procedure ran or that the plan is minimal SHALL NOT satisfy this requirement.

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

#### Scenario: Accepted behavior needs a narrow implementation correction
- **WHEN** accepted requirements already state the desired behavior but the implementation violates them and a candidate plan proposes unnecessary specification or documentation effects
- **THEN** initiation classifies the outcome as restoration, removes the unsupported specification and documentation effects, and retains the required implementation and focused proof without waiting for an owner simplicity prompt

#### Scenario: Candidate plan absorbs later roadmap outcomes
- **WHEN** a candidate plan adds material state, recovery, compatibility, environment, or proof work owned by a later roadmap item while a credible smaller complete current-item plan exists
- **THEN** initiation compares against that plan, returns later-item work to its owner, and does not satisfy the comparison by citing only incomplete controls or an obviously larger architecture

#### Scenario: Complete outcome requires material complexity
- **WHEN** removing a material mechanism would make the current outcome unsafe, incorrect, undeliverable, or unprovable
- **THEN** initiation retains the smallest sufficient form of that mechanism and identifies the concrete reason the smaller route is incomplete

#### Scenario: Planning expands materially after the comparison
- **WHEN** feedback or new evidence materially expands proof, compatibility, infrastructure, state, recovery, environment coverage, operating burden, roadmap allocation, lasting maintenance, or the practical outcome
- **THEN** initiation reapplies the affected outcome or plan comparison and resolves the expansion through the existing consequence and confirmation rules

#### Scenario: Confirmation preview exposes the reconciliation
- **WHEN** initiation is ready to request protected confirmation
- **THEN** its preview briefly states the credible baselines, material differences, removed or routed work, and reasons for retained complexity instead of reporting only a minimality conclusion
