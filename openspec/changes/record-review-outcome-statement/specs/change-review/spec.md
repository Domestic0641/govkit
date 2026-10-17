## ADDED Requirements

### Requirement: Change Review records its execution and finding once
Change Review SHALL record that it ran, the delivery checkpoint and its
finding in one authoritative existing change-local review or evidence record.
Other records MAY reference that entry. Review SHALL NOT require a duplicate
success judgment, a separate outcome-success statement or a new record format.

#### Scenario: Review has no blocking finding
- **WHEN** Change Review finishes for a delivery checkpoint with no blocking finding
- **THEN** its authoritative entry records execution, checkpoint and finding without another success statement in a second file

#### Scenario: Review reports blockers
- **WHEN** Change Review finds unresolved blocking issues
- **THEN** it records its finding and applicable risks honestly without falsely declaring acceptance readiness

#### Scenario: Completion consumes the review record
- **WHEN** Change Complete checks review coverage for the same delivery
- **THEN** it can identify that Review ran and what it found from the authoritative entry without reassessing the finding or demanding duplicate proof

#### Scenario: Delivery changes
- **WHEN** substantive delivery changes after Review
- **THEN** the old record does not qualify review of the new delivery and Review records the new execution and finding

## MODIFIED Requirements

### Requirement: Each acceptance obligation has one honest result recorded in evidence.md
Each Human Acceptance obligation SHALL have one recorded result: `passed`, `delegated`, `not applicable`, or `waived`. Review SHALL NOT infer a result or describe a waiver as a pass. The remaining observations and their eventual results SHALL have one authoritative change-local entry; `evidence.md` MAY reference that entry instead of duplicating it. Review SHALL NOT create `acceptance.md`.

#### Scenario: Owner delegates or waives an observation
- **WHEN** the owner explicitly delegates a named observation to an accepted source or waives it for the selected change
- **THEN** review records `delegated` with the named source and result or
  `waived` with the limitation, without claiming that the owner performed or
  passed the observation

#### Scenario: Review passes without findings
- **WHEN** independent review passes and identifies no actionable finding
- **THEN** review records the reviewed commit and passing result once in an existing change-local review or evidence record; another record may reference it without duplication, and Review does not create an empty `findings.md`
