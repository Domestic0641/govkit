## ADDED Requirements

### Requirement: A selected experiment moves into readiness planning
When the experiment-value gate selects an experiment, the owning record SHALL
pass its practical decision, claim, expected observations, effort limit, next-
stage signal, and stopping rule into readiness planning.

Selection SHALL NOT prove that the setup is ready, authorize data collection or
execution, or make an experiment worthwhile merely because an apparatus exists.

#### Scenario: A worthwhile experiment still needs a checked setup
- **WHEN** an experiment is the cheapest reliable way to answer a material question and its possible results justify the total expected effort
- **THEN** the owning workflow plans proportionate readiness and obtains its normal permissions before any pilot or scored observation

#### Scenario: The setup costs more than the answer is worth
- **WHEN** checking and operating the apparatus would exceed the experiment's approved value or effort limit
- **THEN** the experiment stops or uses cheaper evidence without treating past apparatus work as a reason to continue
