## MODIFIED Requirements

### Requirement: Guarded completion qualification
`change-complete` SHALL check that one named active change is eligible for
completion. It SHALL inspect completed delivery tasks, strict OpenSpec
validation, independent review, blocking findings, post-review human
acceptance, dependencies, Git state, and exact permission to update
specifications, archive the change, and make applicable roadmap changes. These
results SHALL be present in the change's reviewed `evidence.md`.

By default, completion SHALL require an honest recorded result for every
applicable check and SHALL require blocking delivery defects to be resolved. A
review or acceptance obligation MAY be `passed`, `delegated`, `not
applicable`, or `waived` as permitted by shared governance. Completion SHALL
apply that shared waiver policy without redefining it, record every waived
check and known limitation in `evidence.md`, and SHALL NOT describe a waiver
as passing evidence.

When the stable plan contains an owner-confirmed outcome invariant, completion
SHALL verify that Change Review mapped every material terminal branch to the
parent outcome, resolved every applicable design-counterevidence trigger, and
left no safely repairable prerequisite disguised as completed or `not
applicable` work. Missing mapping, an unresolved contradiction, or a safely
repairable unfinished prerequisite SHALL block completion unless the owner
explicitly confirmed a different bounded outcome through the applicable
planning route or exactly waived that repository prerequisite under the
existing override contract. A waiver SHALL record the unresolved result, exact
authority, risk, and limitation and SHALL NOT be represented as parent-outcome
satisfaction. Completion SHALL NOT infer that outcome from task progress,
component evidence, a subordinate stop, a waiver, or acceptance alone.

Before honoring an exact override, completion SHALL state which
repository-required prerequisites will be skipped and any known risk. It SHALL
then proceed without asking the owner to confirm the same exact override again.

Completion SHALL compare the proposal's Evidence and Acceptance Plan with
`evidence.md`. Every full stable `Automated Evidence` and `Human Acceptance`
label SHALL have an actual terminal result. `not applicable` SHALL include a
reason; `waived` SHALL include the exact owner waiver and known limitation. A
missing label or unexplained disposition SHALL block completion.

Completion SHALL also inspect the linked `findings.md` when one exists. Every
blocking `Feedback Item` or `Review Finding` SHALL have a final status and
resolution evidence or an exact accepted disposition. Completion SHALL not
depend on coded identifiers or require historical archived labels to be
renamed.

Completion SHALL NOT implement or silently fix delivery work. It MAY perform
only the authorized specification updates, archive, roadmap, link, validation,
and checkpoint work. A waiver changes a check's recorded result, not whether
an operation succeeded. A failed check that was not waived, or a failed
completion operation, SHALL leave or report the exact recoverable state.

After each successful or failed completion operation, completion SHALL append
the actual specification update, archive, roadmap transition, validation, and
checkpoint result to `evidence.md` at the active or archived change path. A
chat handoff SHALL NOT be the only durable completion record.

#### Scenario: Default acceptance is missing
- **WHEN** completion is invoked without a final recorded acceptance result and
  no exact owner waiver applies
- **THEN** it reports the remaining acceptance work and makes no completion
  change

#### Scenario: A planned evidence ID is missing
- **WHEN** a full label in the proposal's Evidence and Acceptance Plan has no
  corresponding terminal result in `evidence.md`
- **THEN** completion reports that exact missing label and makes no completion
  change

#### Scenario: Default review has a blocking finding
- **WHEN** an unresolved blocking Feedback Item or Review Finding exists and no
  exact owner waiver applies
- **THEN** completion redirects to the applicable correction route without
  editing implementation

#### Scenario: One exact check is waived
- **WHEN** the owner names one change, requests completion, and explicitly
  waives its missing independent review
- **THEN** completion records `review: waived`, preserves the known
  limitation, and continues the other applicable completion operations without
  inventing a pass

#### Scenario: All remaining repository prerequisites are waived
- **WHEN** the owner explicitly requests completion of one named change and
  waives all remaining repository-required prerequisites for that result
- **THEN** completion lists each prerequisite as honestly waived, states any
  known risk, and attempts the authorized specification update, archive,
  roadmap, and checkpoint work without another confirmation

#### Scenario: Every default check passes
- **WHEN** delivery, validation, review, findings, acceptance, dependency, Git,
  and permission checks pass
- **THEN** completion begins its ordered work with passing results

#### Scenario: A completion operation fails after a waiver
- **WHEN** applicable checks are waived but specification update, archive,
  roadmap, validation, or checkpoint work fails
- **THEN** completion reports the exact partial state and recovery need rather
  than claiming the change completed

#### Scenario: Archive and roadmap transition succeed
- **WHEN** completion archives the change and applies an authorized roadmap
  transition
- **THEN** the archived `evidence.md` records the actual archive path, roadmap
  before-and-after state, validation result, and completion checkpoint

#### Scenario: Acceptance is missing
- **WHEN** completion is invoked without explicit acceptance of the reviewed
  result
- **THEN** it reports the exact remaining Human Acceptance labels and performs
  no lifecycle mutation

#### Scenario: Finding or work remains
- **WHEN** incomplete work or an unresolved blocking Feedback Item or Review
  Finding exists
- **THEN** completion redirects to execution or review correction without
  editing the result

#### Scenario: Every guard passes
- **WHEN** implementation, validation, review, findings, acceptance,
  dependency, Git, and authority guards pass
- **THEN** completion may begin its ordered lifecycle mutation

#### Scenario: Terminal branch lacks parent-outcome mapping
- **WHEN** review records a technical stop but does not map it to the confirmed
  parent outcome
- **THEN** completion reports the missing mapping and performs no lifecycle
  mutation

#### Scenario: Repairable prerequisite was marked not applicable
- **WHEN** evidence shows a safely repairable prerequisite remains and the
  owner did not confirm a different bounded outcome
- **THEN** completion routes the unfinished work to its lifecycle owner rather
  than archiving the change

#### Scenario: Owner exactly waives unresolved outcome mapping
- **WHEN** the owner exactly waives the missing mapping or repairable
  prerequisite as a repository requirement while requesting completion
- **THEN** completion records the unresolved outcome, exact waiver, risk, and
  limitation, continues only the other authorized guards and operations, and
  does not claim the parent outcome passed
