## MODIFIED Requirements

### Requirement: Migrated Kit text readers accept LF and CR LF equally
The Kit readers that parse or compare `framework.md`, the rule block in `AGENTS.md`, templates, YAML, the install manifest, and Git-derived facts and targets SHALL give the same result for LF and CR LF input under one shared line-ending rule. Safety checks that reject CR or LF inside a single value SHALL keep rejecting them.

#### Scenario: Same file with either ending
- **WHEN** one of these readers receives the same text once with LF and once with CR LF line endings
- **THEN** it returns identical parsed values, lines or comparison results

#### Scenario: Command path containing CR
- **WHEN** a command path or command value contains CR or LF
- **THEN** the existing safety check still rejects it
