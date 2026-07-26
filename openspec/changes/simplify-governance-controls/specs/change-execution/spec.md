## ADDED Requirements

### Requirement: Existing approval covers corrections for the same result
Execution SHALL use the existing approval for the approved result, the listed
delivery files or areas, and directly related rules or files that must change
to keep the result consistent. Within that boundary it SHALL fix implementation
defects, use an embedded Update when matching plan wording must change, and
repeat only the evidence made unreliable by the correction without requesting
routine approval.

Execution SHALL stop for an owner decision when a correction creates a new
result, expands beyond the listed files or directly related rules, or
importantly changes architecture, public behavior, permissions, risk,
destructive effects, or external effects.

#### Scenario: A correction requires matching plan wording
- **WHEN** an in-scope implementation correction makes an approved design
  sentence, task, or evidence description inaccurate without changing the
  approved result or adding an important effect or risk
- **THEN** execution updates the affected planning artifacts and continues the
  correction and validation under the existing approval

#### Scenario: A correction exceeds the existing approval
- **WHEN** a correction would introduce a new capability, external effect,
  permission, destructive operation, or importantly different risk
- **THEN** execution preserves safe in-scope progress and returns for an exact
  owner decision before making that change
