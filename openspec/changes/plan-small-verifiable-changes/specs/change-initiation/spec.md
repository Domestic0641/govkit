## MODIFIED Requirements

### Requirement: Initiation compares the objective, proposed outcome, and plan
Before asking the owner to approve a plan, Change Initiate SHALL identify the
underlying need, the governing roadmap or standalone objective, the current
item/change boundary, and the first useful complete outcome required now,
including how to show that it works and what counts as done. When these are
unclear, it SHALL help the owner settle them from known context and ask only
questions that would change the plan. It SHALL establish the smallest credible
complete outcome that advances that objective and the smallest credible
complete plan that safely and truthfully delivers that outcome.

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
#### Scenario: Ambitious solution arrives before its outcome is clear
- **WHEN** the owner proposes a broad solution but the underlying need, first useful outcome, or completion evidence is unclear
- **THEN** initiation helps the owner name a first useful complete outcome and how to show it works before treating the broad solution as the change outcome, using known context and asking only consequential questions

## ADDED Requirements

### Requirement: Task ledgers use result-named groups and small checkable tasks
Change Initiate SHALL author a multi-step `tasks.md` as numbered groups named
for checkable working results, with each group's tests and documentation
inside it. Each tracked checkbox SHALL own one small, independently
completable and verifiable result and state its simplest faithful check and
expected result, or link the design or evidence that does. It SHALL impose no
fixed task size, count or nesting depth. Task groups SHALL NOT act as gates.

#### Scenario: One result needs several checks
- **WHEN** one coherent result needs complementary checks
- **THEN** initiation keeps it as one task rather than splitting it per check

#### Scenario: Routine small change stays simple
- **WHEN** a change is one coherent small edit with one check
- **THEN** its ledger uses one group or task without added groups, hierarchy, or ceremony

#### Scenario: Group is named for an activity
- **WHEN** a draft ledger has groups such as "Implementation" and "Testing" with all tests and documentation at the end
- **THEN** initiation regroups the work into result-named groups that each carry their own tests and documentation

### Requirement: Task ledgers order cheap feedback loops before expensive checks
Change Initiate SHALL order delivery so a thin working path is checked early
through cheap build–check–fix loops. Slow or costly checks SHALL follow once
the parts they cover are ready, unless an early expensive check could change
the design or expose a safety or permission problem. The plan SHALL identify
required proof and its simplest faithful check without prescribing incidental
test, fixture or debugging methods, unless a particular method is necessary
for correctness.

#### Scenario: Plan orders cheap loops before expensive checks
- **WHEN** a change needs both focused checks and a slow end-to-end suite
- **THEN** its tasks build and check a thin working path with focused checks first and place the full suite where the parts it covers are ready

#### Scenario: Early expensive check can change the design
- **WHEN** an expensive check could reveal an integration, safety, or permission problem that changes the design
- **THEN** the plan places that check early instead of deferring it

### Requirement: Plans name anticipated effects and cross-host steps
Change Initiate SHALL list foreseeable external effects, such as downloads,
paid model calls, private data access or publication, and any step that must
run on another host or environment, with purpose, targets, limits, safeguards
and stop conditions. It SHALL distinguish effects suitable for bounded approval
at Execute entry from consequential decisions requiring later approval.
Planning SHALL NOT grant permission for them.

#### Scenario: Delivery needs another host
- **WHEN** a required test or operation must run on a different host or environment
- **THEN** the plan names that step, its host, purpose, and limits in its tasks and evidence plan, and execution asks the owner before using any available remote access for it
