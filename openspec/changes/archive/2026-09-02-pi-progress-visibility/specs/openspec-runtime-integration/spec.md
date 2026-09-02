## ADDED Requirements

### Requirement: Compatible ordinary Pi reports meaningful progress during sustained work

When the installed Governance Kit Pi package runs in a compatible project for
the ordinary main agent, it SHALL add concise behavioral guidance directing
the agent during longer tool work to report meaningful progress and what comes
next. The guidance SHALL distinguish these informational updates from control
return and SHALL direct the agent not to narrate routine tool calls.

The adaptation SHALL remain local to the compatible ordinary Pi main-agent
path. It SHALL NOT alter shared Governance or Codex instructions, require a
project-local Pi prompt file, add elapsed-time or tool-count thresholds, create
progress state or polling infrastructure, or change the fixed isolated Stage
1 and Fresh Reader prompts.

#### Scenario: Sustained ordinary Pi work includes a useful interim update
- **WHEN** a compatible ordinary Pi main agent performs longer heterogeneous tool work for one request
- **THEN** it provides a concise informational update about meaningful progress and what comes next before its ordinary final control return without narrating each routine tool call

#### Scenario: Short or routine work does not require mechanical narration
- **WHEN** a compatible ordinary Pi main agent performs only short or routine tool work with no meaningful progress insight to report
- **THEN** the progress guidance does not require a timer-driven, tool-count-driven, or per-call update

#### Scenario: Isolated Pi roles keep their fixed prompts
- **WHEN** the package creates an isolated Stage 1 or Fresh Reader session with extensions and project context discovery disabled
- **THEN** that session receives only its fixed role-specific system prompt and does not inherit the ordinary main-agent progress guidance

#### Scenario: Incompatible project state gains no prompt adaptation
- **WHEN** the installed Pi package cannot validate the compatible project-owned protocol state for the ordinary main-agent turn
- **THEN** it fails closed without adding the Governance Kit progress guidance
