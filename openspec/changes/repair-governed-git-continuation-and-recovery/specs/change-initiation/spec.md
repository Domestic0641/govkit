## ADDED Requirements

### Requirement: Change Initiate presents publication choices as owner outcomes

When no repository publication policy is recorded, Change Initiate SHALL explain the practical collaboration outcomes in plain language, recommend the proportional choice, and ask the owner whether the selection should be remembered for the repository. It SHALL keep policy tokens, remote names, ref mappings, credentials, and branch-tracking mechanics in supporting technical detail unless one unresolved fact changes the owner's decision. Once a standing policy exists, Initiate SHALL reuse it without asking again and SHALL leave routine first-publication destination resolution to Operations.

#### Scenario: Repository policy is absent
- **WHEN** a qualified repository has no durable publication policy
- **THEN** Initiate asks whether the change should stay on one machine, publish only when another environment needs it, or use pull-request collaboration, and separately asks whether to remember that choice

#### Scenario: Standing policy already exists
- **WHEN** the project-owned root instructions contain a valid repository publication policy
- **THEN** Initiate applies that policy without asking the owner to select it again or decode remote tracking configuration
