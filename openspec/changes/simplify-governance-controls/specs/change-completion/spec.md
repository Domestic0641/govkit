## MODIFIED Requirements

### Requirement: Guarded completion qualification
`change-complete` SHALL check that one named active change is eligible for
completion. It SHALL inspect completed
delivery tasks, strict OpenSpec validation, independent review, blocking
findings, post-review human acceptance, dependencies, Git state, and exact
permission to update specifications, archive the change, and make applicable
roadmap changes.

By default, completion SHALL require an honest recorded result for every
applicable check and SHALL require blocking delivery defects to be resolved. A
review or acceptance obligation MAY be `passed`, `delegated`,
`not applicable`, or `waived` as permitted by shared governance. An exact
owner instruction MAY waive one named repository check or all remaining
repository-governance checks for the named completion result. Completion SHALL
record every waived check and known limitation, SHALL NOT describe it as
passing evidence, and SHALL proceed without another repository-governance
confirmation.

Completion SHALL NOT implement or silently fix delivery work. It MAY perform only the
authorized specification updates, archive, roadmap, link, validation, and
checkpoint work. An owner waiver SHALL NOT make a failed operation successful,
bypass platform or system controls, fabricate facts, or grant external
authority. A failed check that was not waived, or a failed completion
operation, SHALL leave or report the exact recoverable state.

#### Scenario: Default acceptance is missing
- **WHEN** completion is invoked without a final recorded acceptance result and
  no exact owner waiver applies
- **THEN** it reports the remaining acceptance work and makes no completion
  change

#### Scenario: Default review has a blocking finding
- **WHEN** an unresolved blocking finding exists and no exact owner waiver applies
- **THEN** completion redirects to the smallest correction route without editing implementation

#### Scenario: One exact check is waived
- **WHEN** the owner names one change, requests completion, and explicitly waives its missing independent review
- **THEN** completion records `review: waived`, preserves the known limitation, and continues through the other applicable completion operations without fabricating a pass

#### Scenario: All remaining repository checks are waived
- **WHEN** the owner explicitly requests completion of one named change and
  waives all remaining repository-governance checks for that result
- **THEN** completion lists each check as honestly waived and attempts the
  authorized specification update, archive, roadmap, and checkpoint work
  without another governance confirmation

#### Scenario: Every default check passes
- **WHEN** delivery, validation, review, findings, acceptance, dependency, Git,
  and permission checks pass
- **THEN** completion begins its ordered work with passing results

#### Scenario: A completion operation fails after a waiver
- **WHEN** applicable checks are waived but specification update, archive,
  roadmap, validation, or checkpoint work fails
- **THEN** completion reports the exact partial state and recovery need rather than claiming the change completed
