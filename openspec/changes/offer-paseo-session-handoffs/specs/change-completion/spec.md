## MODIFIED Requirements

### Requirement: Destination placement is verified and foreign checkouts are not attached
The destination session, started by the owner or by an owner-approved session-handoff launch defined by `governed-work`, then verifies generic Git placement, actual startup cwd and canonical `PASEO_AGENT_CWD` before completion mutation. An occupied foreign checkout without a reusable workspace remains native or reports the exact Paseo-bound limitation; completion SHALL NOT automatically attach it. A command-specific cwd SHALL NOT replace session placement. Native operation remains independent of Paseo; no provider or replacement agent is launched except through an owner-approved session-handoff launch.

#### Scenario: Foreign checkout lacks a reusable workspace
- **WHEN** an occupied foreign checkout has no reusable Paseo workspace
- **THEN** completion does not attach it automatically and remains native or reports the exact Paseo-bound limitation
