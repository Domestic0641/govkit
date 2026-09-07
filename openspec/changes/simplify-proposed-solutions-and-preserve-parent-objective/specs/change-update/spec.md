## ADDED Requirements

### Requirement: Change Update preserves confirmed objective and simplicity decisions
When a correction packet supplies a fully confirmed objective, promotion decision, or selected smaller complete route, Change Update SHALL preserve and apply that meaning without independently restarting Explore, research, or owner briefing. Missing or newly consequential meaning SHALL return to the originating review owner rather than being invented during rewriting.

#### Scenario: Confirmed correction selects a smaller route
- **WHEN** review returns a fully confirmed correction containing the governing objective and chosen smaller complete route
- **THEN** Change Update revises the plan to that decision without reopening its settled evidence or confirmation

#### Scenario: Correction lacks consequential objective meaning
- **WHEN** the requested rewrite would require a new objective, promotion, safeguard, or cumulative-growth decision
- **THEN** Change Update stops and returns that decision to the originating review owner
