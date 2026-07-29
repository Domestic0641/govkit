## ADDED Requirements

### Requirement: Direct review of an existing change plan
The kit SHALL provide `plan-review` as a supporting skill for an owner to
request independent review of one named existing OpenSpec change without
first selecting its owning planning workflow. The skill SHALL inspect the
change status, current conversation phase, planning checkpoint, and durable
records read-only, then compose the workflow that already owns review,
dispositions, planning artifacts, validation, and handoff.

It SHALL compose `change-initiate` for a complete plan still inside unfinished
initial planning, assessment-only `change-update` for an approved or otherwise
terminal plan, and the current execution or review phase when the request
directly continues that phase. When no current phase exists, repository state
alone SHALL NOT resume one; the skill SHALL use the applicable standalone
initiation or Update route. A missing, ambiguous, incomplete, or ineligible
target SHALL return the exact route or blocker without entering a phase.

Every direct invocation SHALL carry review-only authority into the selected
workflow. That workflow MAY write or update `plan-review.md`, but SHALL NOT
edit planning artifacts, roadmap state, approval or readiness state,
implementation, or delivery evidence from the review request. It SHALL always
return control after the review with the verdict, findings, recommendation,
and explicit owner choices to leave the plan unchanged, investigate further,
authorize exact plan-only corrections, or authorize an exact bounded
plan-and-delivery correction when eligible.

#### Scenario: Pending plan routes to initiation
- **WHEN** the owner invokes `plan-review` for a named complete plan whose initial planning is still unfinished
- **THEN** the skill composes `change-initiate` for assessment and advisory checkpointing, but initiation does not reconcile findings or change readiness until the owner makes a later exact choice

#### Scenario: Approved plan routes to assessment-only Update
- **WHEN** the owner invokes `plan-review` for a named approved or terminal plan outside an unfinished governing phase
- **THEN** the skill composes assessment-only `change-update`, which may write `plan-review.md` but leaves planning and implementation unchanged until an exact correction is authorized

#### Scenario: Current governing phase retains authority
- **WHEN** the owner invokes `plan-review` during an unfinished execution or post-execution review phase for that change
- **THEN** the supporting skill preserves the parent phase identity but attenuates the action to read-only Update and advisory-record authority until the owner makes a later exact choice

#### Scenario: Ineligible target does not create state
- **WHEN** the named change is missing, ambiguous, incomplete, or otherwise ineligible for independent plan review
- **THEN** the skill reports the exact target issue and applicable owning route with `Phase: None` unless a current governing phase already exists

### Requirement: Supporting entry point preserves one review method and owner
`plan-review` SHALL apply the independent-review section of the shared
planning-and-exploration standard through the selected owning workflow. It
SHALL NOT duplicate the classification, packet, reviewer-selection, finding,
owner-decision, re-review, or durable-record method. It SHALL NOT own a
lifecycle phase, finding disposition, planning or implementation edit,
checkpoint, delivery approval, post-execution review, acceptance, completion,
archive, push, or publication.

`change-initiate`, `change-update`, and `roadmap-develop` SHALL continue
applying the shared standard directly and SHALL NOT invoke `plan-review` as a
nested common workflow. An explicit `plan-review` request SHALL trigger review
even when the owning workflow's autonomous risk classification is `not
needed`, while preserving that truthful risk classification separately from
the owner-requested trigger.

#### Scenario: Direct request preserves the risk classification
- **WHEN** the owner invokes `plan-review` for a plan whose autonomous classification is `not needed`
- **THEN** the owning workflow runs review, records `not needed — owner-requested review`, and does not relabel the plan `required`

#### Scenario: Planning consumers use the standard directly
- **WHEN** initiation, Update, or roadmap development reaches its ordinary independent-review decision point
- **THEN** that workflow applies the shared standard directly without invoking the supporting `plan-review` skill

#### Scenario: Review finding requires a correction
- **WHEN** a direct plan review returns a finding that warrants a planning or implementation correction
- **THEN** the owning workflow returns the finding and one exact recommended correction set without editing planning or implementation and asks the owner how to proceed

#### Scenario: Ready verdict still returns control
- **WHEN** a direct plan review returns `Ready` with no recommended correction
- **THEN** the owning workflow makes no approval or execution inference and asks whether to leave the plan unchanged, approve it plan-only when eligible, or invoke execution separately
