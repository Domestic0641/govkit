## ADDED Requirements

### Requirement: Distinct delivery authority and durable reconstruction
Execution, independent review, and completion SHALL be separately invoked
governed phases with mutually bounded authority. Each SHALL reconstruct its
target, roadmap relationship, plan, findings, evidence, approval state, and
allowed paths from visible durable artifacts plus the current owner
instruction. One phase SHALL NOT infer authority to begin another.

#### Scenario: Execution stops with review recommended
- **WHEN** execution completes its full approved scope
- **THEN** its handoff recommends a separately authorized fresh review and does not activate that phase

#### Scenario: Review passes with completion recommended
- **WHEN** independent review passes
- **THEN** its handoff reports acceptance readiness and recommends completion only after its separate guards and authority are satisfied

### Requirement: Findings-led independent remediation
Review findings SHALL distinguish blocking defects, non-blocking risks, and
optional observations; SHALL identify evidence and consequence; and SHALL
remain durable and visible to later actions. Review SHALL NOT mutate
implementation.

One exact owner-approved plan-and-remediate disposition MAY compose planning
reconciliation, bounded implementation correction, validation, and return for
fresh independent re-review. Remediation SHALL NOT count as independent review
evidence.

#### Scenario: Finding requires implementation correction
- **WHEN** independent review records a coherent actionable defect set
- **THEN** the owner may approve one bounded remediation sequence, but a fresh independent review is still required afterward

#### Scenario: Finding is unresolved
- **WHEN** a blocking finding has no verified disposition
- **THEN** completion remains ineligible

### Requirement: Human acceptance is separate from automated evidence
For workflow, integration, or user-facing outcomes, the owner SHALL explicitly
confirm the named human-acceptance facts after inspecting the real-use
evidence. Automated checks, completed tasks, implementation evidence, and
passing review SHALL support but SHALL NOT replace that decision.

#### Scenario: Automation cannot judge usability
- **WHEN** structural and runtime checks pass but discovery, authority clarity, communication quality, or usability requires human judgment
- **THEN** the action records the remaining acceptance facts and does not infer owner approval

### Requirement: Recoverable completion failure
A lifecycle action that performs ordered specification, archive, evidence, or
roadmap mutations SHALL validate all available guards before writing. If a
later step fails, it SHALL preserve the recoverable partial state, report every
completed and incomplete mutation, and stop for exact remediation authority.
It SHALL NOT perform destructive rollback or fabricate success.

#### Scenario: Ordered lifecycle mutation partially fails
- **WHEN** one completion step succeeds and a later authorized step fails
- **THEN** the handoff identifies the partial state and exact recovery decision required without erasing or concealing the successful mutation
