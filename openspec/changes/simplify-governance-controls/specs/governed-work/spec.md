## ADDED Requirements

### Requirement: Explicit owner override precedence
An exact owner instruction SHALL take precedence over any
repository-governance barrier for the named target and requested effect. The
instruction SHALL either name the protection being waived or explicitly waive
all remaining repository-governance protections for that target and effect.
The action SHALL inspect and report each affected protection but SHALL NOT
require another routine confirmation.

Every bypassed obligation SHALL be recorded as `waived`, never `passed`.
Owner override SHALL NOT bypass platform or system controls, truthfulness,
authority over external systems or third parties, or the need for an operation
to succeed before success is reported. Silence, repository status, a vague
request to finish, or an ordinary phase invocation SHALL NOT imply an
override.

#### Scenario: Owner waives one named guard
- **WHEN** the owner names one change, the requested completion effect, and the independent-review guard to waive
- **THEN** completion records review as waived and proceeds through every other applicable in-scope step without fabricating a review pass

#### Scenario: Owner waives every remaining repository barrier for one effect
- **WHEN** the owner explicitly directs the agent to complete one named change and waive all remaining repository-governance barriers for that completion
- **THEN** the action enumerates the waived protections, applies the requested completion as far as the underlying operations succeed, and does not request another repository-governance confirmation

#### Scenario: Finish request is not an override
- **WHEN** the owner asks to finish work without explicit waiver language
- **THEN** the action follows the default protections and does not infer authority to bypass them

#### Scenario: Override cannot create a false fact
- **WHEN** the owner waives validation or review but an archive operation fails
- **THEN** the action records the waived validation or review and reports the archive failure rather than claiming completion

### Requirement: Outcome-scoped approval authority
An approval SHALL authorize every correction necessary to achieve the exact
approved outcome within the declared surfaces and their mechanically necessary
consumers. That authority SHALL include implementation fixes, artifact
coherence corrections, and revalidation invalidated by those corrections
without a repeated owner gate.

The action SHALL request a new decision only when a correction introduces a
new outcome, expands beyond the declared or mechanically necessary surface,
materially changes architecture, public behavior, permissions, risk,
destructive effects, or external effects, or otherwise changes the approved
consequence.

#### Scenario: Correction preserves the approved outcome
- **WHEN** execution or review identifies a defect whose correction is necessary for the approved outcome and remains within the declared surfaces or their required consumers
- **THEN** the current authority covers planning coherence, remediation, and affected proof without another routine approval

#### Scenario: Correction changes the consequence
- **WHEN** a proposed correction adds a new user-visible outcome, permission, destructive effect, external effect, or materially different risk
- **THEN** the action leaves that consequence unapplied and requests an exact owner decision

### Requirement: Proof-aware overlap
Every governed action SHALL resolve both its write set and its
proof-dependency set. The proof-dependency set SHALL contain only repository
paths or state whose change could invalidate a named validation, review,
acceptance, or completion claim.

Material overlap SHALL exist when concurrent work changes either set. The
action SHALL check overlap before planning generation, Apply, independent
review, and completion or archive. A changed dependency SHALL trigger only the
affected revalidation when ownership and truth remain clear; inseparable or
ambiguous overlap SHALL be sequenced or returned for an owner decision.

#### Scenario: Concurrent work changes proof but not implementation
- **WHEN** another action changes a roadmap, specification, fixture, or workflow state on which the selected change's completion claim depends without editing its implementation files
- **THEN** the selected action treats the change as overlap and revalidates or sequences the affected proof before claiming completion

#### Scenario: Proof dependency remains immaterial
- **WHEN** an inspected concurrent change cannot affect any named claim
- **THEN** the action records that boundary and continues without creating a global concurrency lock

### Requirement: Delivery tasks and lifecycle dispositions
`tasks.md` SHALL track only implementation, required documentation, cleanup,
validation, evidence collection, and concise proof status or links. It SHALL
NOT encode independent review, acceptance, completion, archive, or roadmap
successor effects as incomplete delivery tasks.

Lifecycle phases and proportionate visible support records SHALL own those
duties. Every applicable review or acceptance obligation SHALL end with one
truthful disposition: `passed`, `delegated`, `not applicable`, or `waived`.

#### Scenario: Implementation is complete before review
- **WHEN** every implementation, documentation, cleanup, validation, and evidence task is proved but review has not begun
- **THEN** `tasks.md` is complete and the handoff reports review as the next lifecycle state rather than leaving ceremonial unchecked tasks

#### Scenario: Owner waives an obligation
- **WHEN** an exact owner override waives a review or acceptance obligation
- **THEN** the phase-owned record marks it `waived` with the known limitation and does not add a fake completed task
