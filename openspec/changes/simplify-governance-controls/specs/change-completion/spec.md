## MODIFIED Requirements

### Requirement: Guarded completion qualification
`change-complete` SHALL qualify one exact active change and inspect completed
delivery tasks, strict OpenSpec validation, independent review, blocking
findings, post-review human acceptance, dependencies, Git state, and exact
authority for specification synchronization, change archive, and applicable
roadmap effects.

By default, completion SHALL require every applicable guard to have a truthful
terminal disposition and SHALL require blocking delivery defects to be
resolved. A review or acceptance obligation MAY be `passed`, `delegated`,
`not applicable`, or `waived` as permitted by shared governance. An exact
owner instruction MAY waive one named repository guard or all remaining
repository-governance guards for the named completion effect. Completion SHALL
record every waived protection and known limitation, SHALL NOT describe it as
passing evidence, and SHALL proceed without another repository-governance
confirmation.

Completion SHALL NOT implement or silently remediate. It MAY perform only the
authorized synchronization, archive, roadmap, link, validation, and checkpoint
effects. Owner override SHALL NOT make a failed operation successful, bypass
platform or system controls, fabricate facts, or grant external authority. A
failed unwaived guard or failed lifecycle operation SHALL leave or report the
exact recoverable state.

#### Scenario: Default acceptance is missing
- **WHEN** completion is invoked without a terminal acceptance disposition and no exact owner override applies
- **THEN** it reports the remaining proportionate acceptance and performs no lifecycle mutation

#### Scenario: Default review has a blocking finding
- **WHEN** an unresolved blocking finding exists and no exact owner override applies
- **THEN** completion redirects to the smallest correction route without editing implementation

#### Scenario: Exact guard is waived
- **WHEN** the owner names one change, requests completion, and explicitly waives its missing independent review
- **THEN** completion records `review: waived`, preserves the known limitation, and continues through the other applicable completion operations without fabricating a pass

#### Scenario: All remaining repository guards are waived
- **WHEN** the owner explicitly requests completion of one named change and waives all remaining repository-governance barriers for that effect
- **THEN** completion enumerates their truthful waived dispositions and attempts the authorized synchronization, archive, roadmap, and checkpoint sequence without another governance confirmation

#### Scenario: Every default guard passes
- **WHEN** delivery, validation, review, findings, acceptance, dependency, Git, and authority guards pass
- **THEN** completion begins its ordered lifecycle mutation with passing dispositions

#### Scenario: Lifecycle operation fails after waiver
- **WHEN** applicable guards are waived but synchronization, archive, roadmap, validation, or checkpoint work fails
- **THEN** completion reports the exact partial state and recovery need rather than claiming the change completed
