## ADDED Requirements

### Requirement: Assessment-only response to planning feedback
`change-update` SHALL accept actionable findings from a direct `plan-review`
and direct owner feedback about a complete change plan. For plan-review input,
Update SHALL consume the complete review output packet rather than rerun the
open-ended independent critique. It SHALL verify material claims only as
needed, apply the shared feedback-assessment procedure, and record its
dispositions separately from reviewer advice.

Update SHALL return one governing recommendation that identifies the exact
correction or no-change result, affected planning and support artifacts,
implementation consequence, validation and acceptance effect, risks, and
focused or full re-review requirement. It MAY write or update
`plan-review.md`, but SHALL leave proposal, design, specifications, tasks,
roadmap, readiness, implementation, and delivery unchanged until the owner
authorizes an exact correction.

Update SHALL treat a reviewer's `Human judgment` label as advisory. It SHALL
request an owner decision only after focused investigation shows that
evidence, applicable requirements and standards, and existing owner decisions
do not determine one authorized response and the remaining choice can
materially affect the outcome, scope, architecture, behavior, permissions,
risk treatment, external effects, proof, acceptance, or another consequential
boundary. It SHALL distinguish the reviewer's suggested remedy, Update's
governing recommendation, and the owner's decision.

#### Scenario: Direct review supplies actionable feedback
- **WHEN** `plan-review` returns a Blocking, Should fix, or Human judgment finding for a complete plan
- **THEN** Update assesses the supplied finding and returns an exact governing recommendation without repeating the complete review or editing planning or implementation

#### Scenario: Owner requests assessment of optional review advice
- **WHEN** the owner asks to have an Optional finding assessed
- **THEN** Update assesses it through the same feedback procedure rather than treating the reviewer suggestion as an approved correction

#### Scenario: Owner supplies feedback directly
- **WHEN** the owner gives feedback about a complete plan without first invoking plan review
- **THEN** Update investigates and assesses that feedback, proposes the smallest justified correction or no-change result, and preserves the same approval boundary

#### Scenario: Owner gives correction direction
- **WHEN** the owner clearly identifies the plan correction or result to apply
- **THEN** Update treats that direction as bounded correction authority, verifies its eligibility and consequences, and does not ask whether to assess or implement it

#### Scenario: Material owner input is ambiguous
- **WHEN** owner input could reasonably be feedback or direction and either interpretation could materially change planning or implementation
- **THEN** Update explains the two interpretations and asks which result is intended before editing

#### Scenario: Governing execution composes assessment
- **WHEN** an unfinished execution or review phase receives actionable plan feedback
- **THEN** that phase composes assessment-only Update, preserves its own phase identity, and does not edit the plan until the applicable correction decision is authorized

#### Scenario: Assessment requires an owner decision
- **WHEN** a review finding requires owner preference, authority, or acceptance of a material trade-off that evidence cannot settle
- **THEN** Update presents the exact decision, credible options, material consequences, evidence and uncertainty, its recommendation, and blocked effect, records the owner's answer separately from reviewer and governing-workflow recommendations, and leaves planning and delivery blocked until the applicable correction is authorized

#### Scenario: Possible human judgment is factually resolved
- **WHEN** focused investigation, an applicable requirement or standard, or an existing owner decision determines one authorized response
- **THEN** Update records its disposition and recommendation without asking the owner to decide the resolved question

### Requirement: Update investigates feedback proportionately
Update SHALL use the same applicable repository inspection, accepted
requirements, architecture, research, testing, documentation, decision, and
upstream OpenSpec Explore resources available to initial planning when they
are needed to assess feedback. It SHALL use focused evidence for a clear,
bounded correction and deepen read-only investigation or exploration only
when uncertainty, alternatives, stakes, or weak evidence can change the
recommendation.

This access SHALL NOT expand Update's authority. Exploration SHALL remain
inside an otherwise eligible outcome-preserving correction. A changed roadmap
strategy, ultimate outcome, change boundary, proof strategy, destructive or
external effect, or independent outcome SHALL stop Update and route to its
owning workflow. The later `strengthen-project-exploration` change MAY replace
this direct upstream composition with the shared wrapper and depth method
without changing this authority boundary.

#### Scenario: Clear feedback needs focused assessment
- **WHEN** the feedback, affected artifacts, consequences, and proof are already known and bounded
- **THEN** Update forms the correction recommendation without ceremonial Explore or repeated broad research

#### Scenario: Consequential feedback needs exploration
- **WHEN** credible alternatives, unfamiliar behavior, architecture, dependencies, or weak evidence can materially change the correction recommendation
- **THEN** Update may compose read-only upstream OpenSpec Explore and preserve the decision-relevant result in its correction proposal

#### Scenario: Exploration exceeds Update authority
- **WHEN** investigation shows that the correction changes roadmap strategy, ultimate outcome, change boundary, proof strategy, destructive or external effects, or creates an independent outcome
- **THEN** Update leaves the plan unchanged and routes the result to roadmap development, initiation of a separate change, or another applicable owner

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
