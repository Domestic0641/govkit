## REMOVED Requirements

### Requirement: Change Review preserves prior roadmap alignment and assesses new impact
**Reason**: Replaced by the self-governing change and separately published strategy contract; copied roadmap lifecycle state and mixed-branch strategy effects are retired.
**Migration**: Use the replacement requirements in this capability, retain genuine owner authority and prerequisite checks, and preserve historical records without treating old pointers as gates.

## ADDED Requirements

### Requirement: Delivery review preserves change truth without strategy freshness gates
Change Review SHALL verify completed delivery and actual evidence against the stable reviewed change plan, accepted requirements and genuine authority/prerequisite obligations. It SHALL NOT reread roadmaps or impose roadmap status, pointer or freshness gates. Stage 2 SHALL retain exact impact assessment, correction authority and routing: implementation defects use Execute; material plan defects use Update → Plan Review → authorized Execute → originating Change Review; independent outcomes route separately. A requested strategy correction SHALL use separate Roadmap Develop; only an actual protected-plan or delivery defect requires the corresponding change correction. Pending strategy reconciliation SHALL not undo delivered change truth or require automatic standalone status.

#### Scenario: Stale roadmap but correct delivery
- **WHEN** completed delivery satisfies its stable plan while roadmap status or command is stale
- **THEN** review assesses real delivery and evidence without pointer maintenance

#### Scenario: Delivery defect
- **WHEN** evidence shows an implementation fault against adequate protected meaning
- **THEN** Stage 2 routes only authorized Execute remediation and rechecks its returned impact

#### Scenario: Plan and delivery defect
- **WHEN** completed delivery exposes material incorrect protected plan meaning
- **THEN** the exact owner decision and Update/Plan Review/Execute/Change Review route apply

#### Scenario: Strategic update only
- **WHEN** the owner requests a strategy correction while delivery remains valid
- **THEN** separate Roadmap Develop owns the correction without forced change-layer remediation

#### Scenario: Consequential choice unresolved
- **WHEN** more than one credible changed protected outcome remains
- **THEN** review presents the actual owner choice and stops the affected effect

## MODIFIED Requirements

### Requirement: Standards-aligned verification
Review SHALL use upstream Verify as the baseline assessment of completeness,
correctness, and coherence. It SHALL additionally assess proposal and preserved strategic-origin
fidelity, every requirement and scenario, architecture and unnecessary
complexity, coding and project conventions, failure and safety behavior,
documentation accuracy and ownership, writing and communication quality,
validation strength, real-use evidence, acceptance readiness, findings, Git
scope, and every other applicable shared or project-owned standard.

Review SHALL distinguish mandatory standards and material maintainability or
proof concerns from optional stylistic preference. Preference alone SHALL NOT
create a blocking finding.

#### Scenario: Applicable standards pass
- **WHEN** implementation and evidence satisfy the approved plan and all applicable mandatory standards
- **THEN** review records a pass, limitations, and acceptance readiness without editing planning or implementation

#### Scenario: A standard is violated
- **WHEN** review finds a material coding, architecture, documentation, evidence, safety, or project-rule violation
- **THEN** it records the affected standard, evidence, consequence, severity, and required disposition

### Requirement: Findings and owner-controlled correction routing

Change Review SHALL preserve material human input, Verify output, and review-
workflow findings with distinct sources, record governing dispositions in
`findings.md`, and record proof in `evidence.md`. Feedback and findings SHALL
remain advisory; qualified Direction and presiding-workflow authority SHALL be
assessed separately. Eligible human input SHALL enter Stage 2 directly; Verify
output and review-workflow discoveries SHALL enter as Stage 1 findings.

For each warranted correction, Change Review SHALL classify protected-plan
effect, consequence, authority, and lifecycle route:

- implementation-only correction within stable plan and existing authority
  SHALL route to Change Execute and return automatically to Change Review;
- planning-artifact correction SHALL route through Change Update, automatic
  proportional Plan Review, and then Change Execute only after a stable plan
  and applicable execution authority, after which the corrected delivery SHALL
  return to this originating Change Review;
- a roadmap-only correction SHALL use separately qualified Roadmap Develop and SHALL NOT travel with Change Update;
- strategic roadmap change SHALL route separately to Roadmap Develop; only an actual material plan/delivery correction SHALL require Change Update -> Plan Review -> authorized Change Execute -> Change Review, stopping before any unapproved effect; and
- an independent outcome SHALL route to a separate change.

Change Review findings SHALL NOT directly launch another review context. A
mutation workflow SHALL check its own work and return facts; Preflight selects
the review scope and Stage 2 decides stability.

When a finding disproves a shared contract assumption, Stage 2 SHALL identify materially affected adjacent obligations and replacement-proof consequences before defining the remediation batch.

#### Scenario: Owner requests assessment
- **WHEN** completed delivery receives owner Feedback without correction Direction
- **THEN** Change Review records and assesses it and recommends no change or one exact correction without treating Feedback as authority

#### Scenario: Supplied feedback is already satisfied
- **WHEN** verification shows the approved plan and implementation satisfy the input
- **THEN** Change Review records evidence and dispositions no correction

#### Scenario: Review discovers an implementation defect
- **WHEN** Stage 1 finds delivery that does not match the approved plan
- **THEN** Stage 2 records the finding and routes correction only when authority is qualified

#### Scenario: Existing execution authority covers the defect
- **WHEN** the correction is exact, bounded, and already authorized by the presiding execution phase
- **THEN** Change Review routes Change Execute without asking for redundant authority

#### Scenario: Correction requires a planning edit
- **WHEN** an accepted response requires planning artifacts to change
- **THEN** Change Review routes Change Update and waits for automatic Plan Review before Change Execute

#### Scenario: Feedback changes protected plan meaning
- **WHEN** input would materially change a settled consequential plan element
- **THEN** Change Review presents impact, recommendation, authority need, and lifecycle route before mutation

#### Scenario: Evidence resolves possible human judgment
- **WHEN** evidence, standards, and prior owner decisions determine one authorized response
- **THEN** Change Review resolves the item without requesting another owner choice

#### Scenario: Remediation completes
- **WHEN** Change Execute returns its amended working commit and factual scope packet
- **THEN** Change Review Preflight classifies the delivery as bounded, effectively new, or unbounded relative to its review baseline and selects the next review scope

#### Scenario: Follow-up correction follows bounded review
- **WHEN** bounded Change Review finds a defect newly introduced or exposed by the consolidated batch
- **THEN** one follow-up delivery batch may return while unaffected claims remain valid, after which another blocking cycle stops

#### Scenario: Owner responds after a stop
- **WHEN** the owner supplies a decision, approval, changed direction, decline, or deferral
- **THEN** the response re-enters Stage 2 assessment or Governance qualification before mutation

#### Scenario: Counterexample affects a shared assumption
- **WHEN** the named example disproves a claim used by adjacent accepted obligations
- **THEN** Stage 2 includes those obligations and replacement proof in the correction route
