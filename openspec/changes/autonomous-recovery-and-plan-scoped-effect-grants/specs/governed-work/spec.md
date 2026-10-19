## MODIFIED Requirements

### Requirement: Fresh sessions are offered only at workflow entries that benefit
The agent SHALL offer a fresh session on entry into Change Initiate, Change Execute, and Change Complete from Change Review. Plan Review from Change Execute, and the resumed Change Execute after it, SHALL start in a fresh session under the plan's confirmed execution authority without an offer. Change Complete SHALL map to the worker role. Plan Review after Change Initiate SHALL continue in the planning session; only Stage 1 SHALL leave it, when Plan Review Preflight selects isolation.

#### Scenario: Initiate hands the plan to Plan Review
- **WHEN** Change Initiate checkpoints the first complete plan
- **THEN** Plan Review runs in the same session without a fresh-session offer, and only an isolated Stage 1 that Preflight selects leaves it

#### Scenario: Accepted change hands off to Change Complete
- **WHEN** Change Review hands accepted work to Change Complete
- **THEN** the agent offers a fresh session selected from the worker role

#### Scenario: Plan-changing feedback during Change Execute
- **WHEN** feedback or an escalation during Change Execute needs a plan correction
- **THEN** a fresh planner session starts for Plan Review under the confirmed execution authority, its Stage 2 runs Change Update and the follow-up Plan Review in that session, and a fresh Change Execute session starts to resume

#### Scenario: The project always asks
- **WHEN** the project's `launch-approval` setting is `always-ask`
- **THEN** each of these starts asks its launch question instead

### Requirement: Change Review after Execute moves to a planner session only for plan changes
Change Review SHALL run in the Execute session after its checkpoint. When Preflight selects isolated Stage 1, that session SHALL dispatch it and receive the findings for Stage 2. Corrections within existing protected meaning SHALL stay there for Change Execute. A fresh planner session SHALL start, under the plan's confirmed execution authority, only for a possible plan change, never for isolation.

#### Scenario: Bounded review stays with the executor
- **WHEN** Preflight keeps Stage 1 in context and Stage 2 finds only delivery defects
- **THEN** review and the delivery corrections stay in the Execute session and no fresh session starts

#### Scenario: Isolated Stage 1 after Execute
- **WHEN** Preflight in the Execute session selects isolated Stage 1
- **THEN** that session dispatches one contained or external reviewer, receives its findings and presides over Stage 2

#### Scenario: Finding has a planning consequence
- **WHEN** Stage 2 in the Execute session finds a possible plan change
- **THEN** the review records are checkpointed and a fresh planner session starts to preside over Plan Review Stage 2, run Change Update and Plan Review, and then start a fresh Change Execute session
