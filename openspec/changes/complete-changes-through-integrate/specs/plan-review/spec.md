## MODIFIED Requirements

### Requirement: Plan Review rehearses the archive on every round
In every Preflight round, Plan Review SHALL rehearse archive against the qualified default ref using Completion's full-tree whitespace policy. Unresolved whitespace findings without a helper label, and strict-validation, archive-blocked and archive-warning failures, SHALL be plan defects. Verified preserved-evidence findings SHALL be recorded as non-blocking, not clean checks or waivers. Merge conflicts SHALL be report-only; setup failure SHALL block stability.

#### Scenario: Rehearsal passes
- **WHEN** the rehearsal returns `passed`
- **THEN** Plan Review records the result and continues

#### Scenario: Projected specs or archive are defective
- **WHEN** the rehearsal returns `specs-invalid`, `archive-blocked` or `archive-warning`, or `whitespace-failed` with at least one unlabelled finding
- **THEN** Plan Review records a plan defect with the returned paths and detail and routes it through the existing correction route

#### Scenario: Projected specs conflict with the default branch
- **WHEN** the rehearsal returns `merge-conflict`
- **THEN** Plan Review reports the conflicting paths without recording a plan defect or blocking stability

#### Scenario: Rehearsal cannot run
- **WHEN** the rehearsal returns `setup-failed`
- **THEN** Plan Review stops before stability and reports the exact prerequisite to resolve

#### Scenario: Preserved evidence is explicitly qualified
- **WHEN** the full-tree rehearsal reports only qualified byte-identical preserved-evidence whitespace findings
- **THEN** Plan Review records the raw diagnostics and integrity proof and continues without inventing a plan defect or a clean raw check

#### Scenario: Evidence exemption lacks proof
- **WHEN** a claimed preserved-evidence exception lacks its exact role, source, destination or byte-identity proof
- **THEN** Plan Review keeps the finding blocking and routes the defect through the existing correction route

#### Scenario: Whitespace findings carry a helper label
- **WHEN** the rehearsal returns `whitespace-failed` and every blocking finding is labelled `preserved-evidence-candidate` or `completion-correctable`
- **THEN** Plan Review records the labelled findings and continues without a plan defect, qualifying any captured evidence with `--preserved-evidence` and never trimming it
