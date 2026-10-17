## MODIFIED Requirements

### Requirement: Proportional independent change-plan review
Change Initiate SHALL identify the first complete Apply-ready plan, freeze its run base, working tree, roadmap trace when one exists, and scope-packet dependencies, record Plan Review Preflight, and launch one fresh Plan Review session for it.

#### Scenario: Consequential first plan is complete
- **WHEN** a complete plan contains consequential architecture, permission, data, public, external, migration, operational, dependency, risk, proof, or acceptance decisions
- **THEN** Initiation freezes it, records the calibrated rigor, and launches one fresh Plan Review session

#### Scenario: Simple first plan is complete
- **WHEN** a plan is simple, low risk, low complexity, reversible, established-pattern, low uncertainty, and directly provable
- **THEN** it still receives one fresh Plan Review session, at Verification rigor

#### Scenario: Size alone does not determine rigor
- **WHEN** a first plan is long or has many tasks but little consequential uncertainty
- **THEN** Preflight does not select review rigor solely from those counts

### Requirement: Plan Review calibrates first-plan rigor before selecting Stage 1
Preflight SHALL calibrate proportional rigor from scope, risk, complexity, uncertainty, reversibility, invalidated claims, and credible alternative value. A first plan SHALL be reviewed in one fresh Plan Review session at every rigor; rigor sets the depth of that review and the agent's escalation recommendation.

#### Scenario: Consequential first plan is complete
- **WHEN** a complete plan contains consequential decisions and proportional rigor exceeds Verification
- **THEN** the fresh Plan Review session applies that deeper rigor

#### Scenario: Simple first plan is complete
- **WHEN** a plan is simple, low risk, low complexity, reversible, established-pattern, low uncertainty, and directly provable
- **THEN** the fresh Plan Review session applies Verification rigor

#### Scenario: Size alone does not determine rigor
- **WHEN** a first plan is long or has many tasks but little consequential uncertainty
- **THEN** Preflight does not select review rigor solely from those counts

### Requirement: Initiation hands off the first complete plan and later edits use Change Update
Once the first complete plan exists, Initiation SHALL record Plan Review Preflight, launch one fresh Plan Review session for its frozen provisional tree, and become terminal for that change. Any later planning-artifact edit SHALL use Change Update, including feedback received in the same session.

#### Scenario: First plan becomes complete
- **WHEN** the first complete Apply-ready plan passes Initiation's validation gate
- **THEN** Initiation freezes it in the working commit, records Preflight with `new` coverage, and launches one fresh Plan Review session under `launch-approval`

#### Scenario: Human feedback arrives after completion
- **WHEN** a complete Apply-ready plan exists and the owner supplies feedback or correction direction before execution
- **THEN** the input enters Plan Review Stage 2 directly and any authorized planning-artifact edit uses Change Update, with re-review placed by the chart
