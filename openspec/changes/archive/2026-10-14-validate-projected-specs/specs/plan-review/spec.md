## ADDED Requirements

### Requirement: Plan Review rehearses the archive on every round
In Preflight of every review round, Plan Review SHALL run the archive rehearsal for the change against the qualified default-branch ref and record the result. Strict-validation, blocked-archive, archive-warning and whitespace failures SHALL be plan defects. A merge conflict SHALL be reported only. A setup failure SHALL block the review until resolved.

#### Scenario: Rehearsal passes
- **WHEN** the rehearsal returns `passed`
- **THEN** Plan Review records the result and continues

#### Scenario: Projected specs or archive are defective
- **WHEN** the rehearsal returns `specs-invalid`, `archive-blocked`, `archive-warning` or `whitespace-failed`
- **THEN** Plan Review records a plan defect with the returned paths and detail and routes it through the existing correction route

#### Scenario: Projected specs conflict with the default branch
- **WHEN** the rehearsal returns `merge-conflict`
- **THEN** Plan Review reports the conflicting paths without recording a plan defect or blocking stability

#### Scenario: Rehearsal cannot run
- **WHEN** the rehearsal returns `setup-failed`
- **THEN** Plan Review stops before stability and reports the exact prerequisite to resolve
