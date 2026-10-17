## MODIFIED Requirements

### Requirement: Compatible ordinary Pi reports meaningful progress during sustained work
When the installed Governance Kit Pi package runs in a compatible project for the ordinary main agent, it SHALL add concise behavioral guidance directing the agent during longer tool work to report meaningful progress and what comes next. The guidance SHALL distinguish these informational updates from control return and SHALL direct the agent not to narrate routine tool calls.

#### Scenario: Sustained ordinary Pi work includes a useful interim update
- **WHEN** a compatible ordinary Pi main agent performs longer heterogeneous tool work for one request
- **THEN** it provides a concise informational update about meaningful progress and what comes next before its ordinary final control return without narrating each routine tool call

#### Scenario: Short or routine work does not require mechanical narration
- **WHEN** a compatible ordinary Pi main agent performs only short or routine tool work with no meaningful progress insight to report
- **THEN** the progress guidance does not require a timer-driven, tool-count-driven, or per-call update

#### Scenario: Isolated Pi roles keep their fixed prompts
- **WHEN** a Pi session starts with extension discovery and context files disabled
- **THEN** it receives no OSGK progress guidance or Governance context

#### Scenario: Incompatible project state gains no prompt adaptation
- **WHEN** the installed Pi package cannot verify that it loaded the project's own bundled source on a supported Pi version for the ordinary main-agent turn
- **THEN** it fails closed without adding the Governance Kit progress guidance

### Requirement: Web research is optional and independently selected
OSGK SHALL register no web-search or web-reading tools and require no web-access extension as its runtime dependency. Documentation SHALL recommend optional trusted project-selected web access where external research would materially improve work, without mandating or installing a package/provider or overriding project research configuration. Existing evidence and authority obligations SHALL remain binding when research is unavailable.

#### Scenario: No web extension is installed
- **WHEN** a compatible project loads OSGK alone
- **THEN** ordinary Governance remains available without OSGK web tools or a web dependency

#### Scenario: A project chooses research tooling
- **WHEN** the owner independently selects a supported web extension
- **THEN** OSGK leaves that provider, tools and configuration project-owned

#### Scenario: External evidence is required but unavailable
- **WHEN** a workflow needs material current external evidence and has no approved available route
- **THEN** it discloses the gap and follows eligible research/advisory handling rather than fabricating findings

### Requirement: Pi progress guidance stays local to the ordinary main agent
The adaptation SHALL remain local to the compatible ordinary Pi main-agent path. It SHALL NOT alter shared Governance or Codex instructions, require a project-local Pi prompt file, add elapsed-time or tool-count thresholds, or create progress state or polling infrastructure.

#### Scenario: Isolated Pi roles keep their fixed prompts
- **WHEN** a Pi session starts with extension discovery and context files disabled
- **THEN** it receives no OSGK progress guidance or Governance context

#### Scenario: Short or routine work does not require mechanical narration
- **WHEN** a compatible ordinary Pi main agent performs only short or routine tool work with no meaningful progress insight to report
- **THEN** the progress guidance does not require a timer-driven, tool-count-driven, or per-call update

#### Scenario: Incompatible project state gains no prompt adaptation
- **WHEN** the installed Pi package cannot verify that it loaded the project's own bundled source on a supported Pi version for the ordinary main-agent turn
- **THEN** it fails closed without adding the Governance Kit progress guidance
