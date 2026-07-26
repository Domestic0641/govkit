## ADDED Requirements

### Requirement: Exact owner waivers override repository checks
Governed actions SHALL apply the owner-waiver policy defined in governance.
When an exact instruction satisfies that policy for one named target and
result, the action SHALL honor the named or all-remaining-checks waiver without
another routine confirmation.

Every skipped obligation SHALL be recorded as `waived`, never `passed`.
The action SHALL continue to obey governance's non-waivable limits and SHALL
report failed operations honestly. Silence, repository status, a vague request
to finish, or an ordinary lifecycle-skill invocation SHALL NOT imply a waiver.

#### Scenario: Owner waives one named check
- **WHEN** the owner names one change, the requested completion result, and the
  independent-review check to waive
- **THEN** completion records review as waived and performs every other
  applicable in-scope step without inventing a review pass

#### Scenario: Owner waives every remaining repository check for one result
- **WHEN** the owner explicitly directs the agent to complete one named change
  and waive all remaining repository-governance checks for that completion
- **THEN** the action lists the waived checks, performs the requested
  completion as far as the underlying operations succeed, and does not request
  another repository-governance confirmation

#### Scenario: Finish request is not a waiver
- **WHEN** the owner asks to finish work without explicit waiver language
- **THEN** the action follows the default checks and does not infer permission
  to skip them

#### Scenario: A waiver cannot create a false fact
- **WHEN** the owner waives validation or review but an archive operation fails
- **THEN** the action records the waived validation or review and reports the
  archive failure rather than claiming completion

### Requirement: Approval covers corrections needed for the same result
An approval SHALL authorize every correction needed to achieve the exact
approved result within the listed files or areas and directly related rules or
files that must change to keep the result consistent. That authority SHALL
include implementation fixes, matching plan wording, and repetition of
evidence made unreliable by those corrections without another routine owner
stop.

The action SHALL request a new decision only when a correction introduces a
new result, expands beyond the listed files or directly related rules,
importantly changes architecture, public behavior, permissions, risk,
destructive effects, or external effects, or otherwise adds an important
effect that was not approved.

#### Scenario: Correction preserves the approved result
- **WHEN** execution or review identifies a defect whose correction is needed
  for the approved result and stays within the listed files or directly related
  rules
- **THEN** the existing approval covers matching plan wording, implementation
  correction, and affected evidence without another routine approval

#### Scenario: Correction adds an important new effect
- **WHEN** a proposed correction adds a new user-visible result, permission,
  destructive effect, external effect, or importantly different risk
- **THEN** the action leaves that change unapplied and requests an exact owner
  decision

### Requirement: Overlap that can invalidate evidence
Every governed action SHALL list both the files or state it may change and the
minimum repository files or state that its evidence relies on. Evidence
dependencies SHALL include only state whose change could invalidate a named
validation, review, acceptance, or completion claim.

Important overlap SHALL exist when concurrent work changes either the action's
permitted files or its evidence dependencies. The action SHALL check this
before planning, Apply, independent review, and completion or archive. When
ownership and facts remain clear, a changed dependency SHALL trigger only the
affected evidence check. Work that cannot be separated safely, or whose
ownership is unclear, SHALL be put in sequence or returned for an owner
decision.

#### Scenario: Concurrent work changes evidence but not implementation
- **WHEN** another action changes a roadmap, specification, fixture, or
  workflow state used by the selected change's completion evidence without
  editing its implementation files
- **THEN** the selected action treats the work as overlap and repeats or
  sequences the affected evidence check before claiming completion

#### Scenario: A possible dependency cannot affect the evidence
- **WHEN** an inspected concurrent change cannot affect any named claim
- **THEN** the action records that boundary and continues without creating a global concurrency lock

### Requirement: Shared rules have one operational owner
Each shared governance rule SHALL have one operational source. Exact
owner-waiver eligibility, wording, limits, and non-waivable controls SHALL be
defined only in governance. Shared roadmap readiness, missed-transition,
early-planning, and successor classification SHALL be defined only in the
roadmap standard.

Root instructions, other standards, and lifecycle skills SHALL link to the
shared source and state only their local trigger, record, or workflow effect.
Specifications MAY define observable behavior but SHALL NOT become a second
operational procedure.

#### Scenario: A lifecycle skill applies an owner waiver
- **WHEN** a lifecycle skill needs to decide whether an owner waiver is valid
- **THEN** it applies the governance rule and records only its phase-specific
  result instead of restating the waiver policy

#### Scenario: Initiation and completion classify a roadmap transition
- **WHEN** initiation or completion must classify readiness, recovery, early
  planning, or a successor transition
- **THEN** it applies the roadmap standard and states only the planning or
  completion action that follows

### Requirement: Delivery tasks and review or acceptance results
`tasks.md` SHALL track only implementation, required documentation, cleanup,
validation, evidence collection, and concise evidence status or links. It
SHALL NOT encode independent review, acceptance, completion, archive, or
roadmap successor transitions as incomplete delivery tasks.

Once execution begins, every change SHALL maintain one change-local
`evidence.md`. Every proposal SHALL define what must be proved in an
`Evidence and Acceptance Plan`, using a short descriptive stable ID rather
than a category abbreviation or sequence number for each automated-evidence
and human-acceptance obligation. The kit SHALL supply that structure as a
distributed proposal template fragment without requiring an upstream schema
fork. `evidence.md` SHALL preserve those IDs and record actual automated
checks, real-use observations, independent review, human acceptance,
completion, archive, roadmap-transition results, relevant paths or commits,
and limitations. It SHALL remain with the change after archive.

Actionable review findings MAY use a linked `findings.md`. A separate
`acceptance.md` SHALL NOT be created because acceptance judges the same
evidence and belongs in its durable history. Every applicable review or
acceptance obligation SHALL end with one honest recorded result: `passed`,
`delegated`, `not applicable`, or `waived`. Completion SHALL reconcile every
planned ID and SHALL reject a missing result, an unexplained `not applicable`,
or a `waived` result without the exact owner waiver and known limitation.

#### Scenario: Implementation is complete before review
- **WHEN** every implementation, documentation, cleanup, validation, and
  evidence task has supporting evidence but review has not begun
- **THEN** `tasks.md` is complete and the handoff reports review as the next
  action rather than leaving unrelated unchecked tasks

#### Scenario: Owner waives an obligation
- **WHEN** an exact owner waiver skips a review or acceptance obligation
- **THEN** the workflow record marks it `waived` with the known limitation and
  does not add a fake completed task

#### Scenario: Execution begins
- **WHEN** an approved change enters execution
- **THEN** execution creates or continues `evidence.md` and records results
  there rather than adding lifecycle checkboxes to `tasks.md`

#### Scenario: Acceptance is recorded
- **WHEN** review identifies a human observation and the owner supplies its
  result
- **THEN** the stable ID, claim, observation, result, actor or accepted source,
  and limitation are recorded in `evidence.md` without creating
  `acceptance.md`

#### Scenario: Completion checks the planned list
- **WHEN** completion compares the proposal with `evidence.md`
- **THEN** every planned ID must have an actual terminal result or completion
  stops and names the missing or incomplete entry
