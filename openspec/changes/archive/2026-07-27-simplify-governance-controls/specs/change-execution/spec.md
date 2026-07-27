## ADDED Requirements

### Requirement: Existing approval covers corrections for the same result
Execution SHALL use the existing approval for the approved result, the listed
delivery files or areas, and directly related rules or files that must change
to keep the result consistent. Within that boundary it SHALL fix implementation
defects, use an embedded Update when planning artifacts must be changed to
describe the corrected result accurately, and repeat only the evidence made
unreliable by the correction without requesting routine approval.

Execution SHALL stop for an owner decision when a correction creates a new
result, expands beyond the listed files or directly related rules, or
importantly changes architecture, public behavior, permissions, risk,
destructive effects, or external effects.

#### Scenario: A correction makes the plan inaccurate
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

### Requirement: Execution maintains the durable evidence record
Once execution begins, execution SHALL create or continue the change-local
`evidence.md`. It SHALL record the approved result and scope, implementation
checkpoint, automated commands and observations, actual results, relevant
paths or commits, and limitations. Each planned automated or human obligation
SHALL retain the stable ID assigned in the proposal's Evidence and Acceptance
Plan. Execution SHALL distinguish completed evidence from planned review,
human acceptance, completion, archive, and roadmap work.

`tasks.md` MAY link to concise evidence entries but SHALL NOT copy later
lifecycle work. Execution SHALL NOT create `acceptance.md` or infer human
acceptance from automated results.

#### Scenario: Automated validation runs
- **WHEN** execution runs an approved validation or real-use check
- **THEN** it records the planned ID, claim, command or observation, result,
  relevant path or commit, and limitation in `evidence.md`

#### Scenario: Human acceptance is still pending
- **WHEN** automated checks pass but owner-visible judgment remains
- **THEN** execution records the remaining obligation without marking it
  passed or adding it as an incomplete delivery task
