## ADDED Requirements

### Requirement: Change Update uses shared workspace admission

Before reading or mutating the complete plan as authoritative, Change Update SHALL pass the shared workspace-admission rule and operate through the one Paseo workspace bound to the existing governed branch and checkpoint. It SHALL automatically place a replacement Codex or Pi agent there when the current agent is elsewhere, reconstruct one missing workspace only from the qualified established branch, and SHALL NOT ask the owner to move manually or create a phase-specific branch or workspace.

#### Scenario: Update starts in Local
- **WHEN** an authorized Change Update begins from Local while one exact governed workspace exists
- **THEN** the harness starts the replacement agent in that workspace and Local remains on the default branch

#### Scenario: Update workspace is missing
- **WHEN** the exact qualified branch and checkpoint exist but no registered Paseo workspace exists
- **THEN** the harness creates one existing-branch workspace and the replacement agent re-verifies the complete plan before correction
