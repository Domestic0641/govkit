## MODIFIED Requirements

### Requirement: Destination placement is verified and foreign checkouts are not attached
The owner-started or `governed-work`-launched destination session verifies generic Git placement, actual startup cwd and canonical `PASEO_AGENT_CWD` before completion mutation. Completion SHALL NOT automatically attach an occupied foreign checkout without a reusable workspace; it stays native or reports the exact Paseo-bound limitation. A command-specific cwd SHALL NOT replace session placement. Native operation needs no Paseo; only an approved `governed-work` launch starts a provider or agent.

#### Scenario: Foreign checkout lacks a reusable workspace
- **WHEN** an occupied foreign checkout has no reusable Paseo workspace
- **THEN** completion does not attach it automatically and remains native or reports the exact Paseo-bound limitation
