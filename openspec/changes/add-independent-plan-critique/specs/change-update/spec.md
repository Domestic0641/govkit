## ADDED Requirements

### Requirement: Assessment-only review of an existing approved plan
For an owner-requested assessment-only review, `change-update` SHALL qualify
the named change and enter an assessment-only Update action whether the request
arrives directly or through the supporting `plan-review` entry point. The
supporting entry point SHALL compose Update rather than owning the phase or
artifacts. Update SHALL apply the independent-review section of the shared
planning-and-exploration standard, use the current approved checkpoint as its
target, write or update `plan-review.md`, and leave the proposal,
design, specifications, tasks, implementation, and roadmap unchanged.

The review SHALL run even when prior autonomous classification was `not
needed`. It SHALL return prioritized findings, evidence, verdict, limitations,
and one consolidated recommended correction set when correction is warranted.
No planning edit or delivery permission SHALL arise until the owner approves
an exact correction and disposition under Update's existing contract.

When assessment exposes a consequential choice that evidence and existing
authority cannot settle, Update SHALL use the shared owner-decision procedure.
It SHALL present the focused choice and correction consequence without
treating either the reviewer recommendation or its own recommendation as
owner approval.

For a plan still inside unfinished initial planning, Update SHALL route the
request to a fresh `change-initiate` task. During unfinished execution or
review, the governing phase MAY compose assessment-only Update read-only and
SHALL retain its phase and authority.

#### Scenario: Owner reviews an approved plan before correction
- **WHEN** the owner invokes `change-update` directly or through `plan-review` for a named approved plan and requests independent assessment without authorizing edits
- **THEN** Update records the review in `plan-review.md`, edits no planning or implementation artifact, and returns findings plus an exact correction proposal or a `Ready` verdict

#### Scenario: Direct review always returns an owner choice
- **WHEN** assessment was entered through `plan-review`
- **THEN** Update returns after any verdict and asks the owner whether to leave the plan unchanged, investigate further, authorize plan-only correction, or authorize an exact bounded plan-and-delivery correction when eligible

#### Scenario: Pending initial plan stays with initiation
- **WHEN** the requested target is a complete but nonterminal initial plan
- **THEN** Update directs the owner to invoke `change-initiate` in a fresh task for the named change and checkpoint

#### Scenario: Governing execution composes assessment
- **WHEN** an unfinished execution or review phase receives an owner request to independently assess its approved plan
- **THEN** that phase composes read-only Update, preserves its own phase authority, and does not edit the plan until the applicable correction decision is authorized

#### Scenario: Assessment requires an owner decision
- **WHEN** a review finding requires owner preference, authority, or acceptance of a material trade-off that evidence cannot settle
- **THEN** Update presents the shared decision request, records the owner's answer separately from reviewer and governing-workflow recommendations, and leaves planning and delivery blocked until the applicable correction is authorized

### Requirement: Later corrections preserve or invalidate planning review
Whenever `change-update` changes a reviewed plan, it SHALL compare the
authorized delta with the reviewed checkpoint and surfaces.

Editorial clarification, link repair, formatting, or an exact correction that
introduces no new consequential choice MAY preserve the review baseline when
Update records why. A material change to objective, scope, requirements,
architecture, ownership, interfaces, state or data flow, dependency or package
selection, security or permissions, migration or compatibility, sequence,
distribution, rollback, proof, acceptance, or risk SHALL mark the affected
review surfaces stale.

Before an execution or remediation action continues, Update SHALL obtain a
newly isolated focused review of stale surfaces. A fundamental reframe or
several interacting invalidations SHALL receive a full fresh plan review.
The same prior reviewer MAY verify an exact correction; a materially new
design or owner-directed alternative SHALL use a newly isolated reviewer.
Post-execution `change-review` SHALL NOT substitute for required plan review
before remediation.

#### Scenario: Nonmaterial correction preserves review
- **WHEN** Update applies an exact correction that creates no new consequential choice and changes no reviewed decision surface
- **THEN** it records the unchanged review baseline and proceeds under its existing plan-only or embedded return contract

#### Scenario: Material correction makes review stale
- **WHEN** Update materially changes one or more reviewed planning surfaces
- **THEN** it marks those surfaces stale in `plan-review.md` and obtains focused fresh review before delivery resumes

#### Scenario: Fundamental redesign receives full review
- **WHEN** the correction reframes the outcome or introduces several interacting architectural, dependency, data, security, sequence, or proof decisions
- **THEN** Update requires a full newly isolated plan review of the current checkpoint

#### Scenario: Required reviewer is unavailable during Update
- **WHEN** required focused or full review cannot obtain an isolated reviewer
- **THEN** Update checkpoints the authorized revised plan as review-pending, returns the shared review input packet and prompt, and does not resume execution or remediation until it verifies and dispositions the returned read-only output packet

### Requirement: Update uses the shared reviewer and record contract
Update SHALL use the shared packet scope, alternative-design challenge,
read-only boundary, finding categories, verdicts, model guidance,
`plan-review.md` structure, manual input/output packet protocol, and truthful
limitation rules.
For Codex, it SHALL recommend `gpt-5.6-sol` with medium reasoning as the
minimum useful reviewer configuration and high reasoning for highly complex
or high-risk work when model control is available.

#### Scenario: Updated package choice receives grounded challenge
- **WHEN** an approved correction introduces or replaces a package, framework facility, service, or custom implementation
- **THEN** the reviewer compares credible reuse and design alternatives and supports its recommendation with repository evidence and current primary documentation

#### Scenario: Host cannot select the preferred reviewer
- **WHEN** the host exposes no model or reasoning selection
- **THEN** Update uses the strongest available isolated reviewer, records the limitation, and does not claim that the preferred configuration ran
