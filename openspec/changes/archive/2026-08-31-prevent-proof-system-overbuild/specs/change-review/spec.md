## ADDED Requirements

### Requirement: Review reuses valid evidence and reruns broadly only for named risk
Change Review SHALL reuse prior evidence when its code basis, assumptions, and
covered claims remain unchanged. A broader suite or qualification SHALL be
rerun only when the current delta introduces a named shared-surface or
integration risk or invalidates an assumption on which the earlier evidence
relied. Ordinary evidence records SHALL be sufficient; the workflow SHALL NOT
require an evidence-lease subsystem.

#### Scenario: Local documentation correction leaves runtime evidence intact
- **WHEN** a correction changes neither the exercised runtime code nor the assumptions and claims supported by prior integration evidence
- **THEN** review reuses that evidence and records why it remains applicable instead of rerunning the broader suite

#### Scenario: Shared runtime assumption changes
- **WHEN** the delta changes a shared runtime surface on which prior qualification relied
- **THEN** review names the invalidated assumption and reruns the affected integrated proof
