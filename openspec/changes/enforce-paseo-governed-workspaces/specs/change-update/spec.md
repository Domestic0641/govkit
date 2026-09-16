## ADDED Requirements

### Requirement: Change Update uses shared workspace admission

When Paseo is the active outer harness, before reading or mutating the complete plan as authoritative, Change Update SHALL pass the shared workspace-admission rule and operate through the one Paseo workspace bound to the existing governed branch and checkpoint. It SHALL also supply and independently verify the qualified comparison ref and its Git relationship to the governed tip. It SHALL automatically place a replacement Codex or Pi agent there through the installed-version-supported owner transition when the current agent is elsewhere, reconstruct one missing workspace only from the qualified established branch, and SHALL NOT ask the owner to move manually, create a phase-specific branch or workspace, or repair Paseo presentation by mutating private metadata. When Paseo is not the active outer harness, Change Update SHALL retain the supported native Codex or Pi adapter and SHALL NOT require Paseo state.

#### Scenario: Update starts in Local
- **WHEN** an authorized Change Update begins from Local while one exact governed workspace exists
- **THEN** the harness starts the replacement agent in that workspace and Local remains on the default branch

#### Scenario: Update workspace is missing
- **WHEN** the exact qualified branch and checkpoint exist but no registered Paseo workspace exists
- **THEN** the harness creates one existing-branch workspace and the replacement agent re-verifies the branch, checkpoint, qualified comparison ref, Git relationship, and complete plan before correction
