# Change Review Specification

## Purpose

Define independent verification, durable findings, correction routing, and acceptance readiness for a completed governed change.

## Requirements

### Requirement: Independent review qualification
`change-review` SHALL run only after execution stops and SHALL independently
qualify one exact change from durable artifacts and the current owner
instruction. It SHALL inspect the approved plan, roadmap trace, task and
implementation state, execution evidence and limitations, prior findings, Git
scope, applicable standards, and exact review-owned paths. Repository status
alone SHALL NOT activate review, and review SHALL NOT inherit implementation
mutation authority.

#### Scenario: Completed execution enters fresh review
- **WHEN** the owner invokes review after execution has completed and checkpointed its scope
- **THEN** review reconstructs the result independently and declares only findings, evidence, and review-status write authority

#### Scenario: Implementation is incomplete
- **WHEN** qualification finds incomplete required execution work
- **THEN** review reports the unmet prerequisite and redirects to execution without pretending to pass

### Requirement: Standards-aligned verification
Review SHALL use upstream Verify as the baseline assessment of completeness,
correctness, and coherence. It SHALL additionally assess roadmap and proposal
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

### Requirement: Findings and low-ceremony correction routing
Review SHALL record each actionable finding with severity, affected
requirement, standard, or path, evidence, consequence, classification, and
exact disposition. Blocking findings SHALL prevent a pass. Review SHALL NOT
edit implementation or approved planning.

Review SHALL consolidate related findings and automatically choose the
smallest correction route:

- implementation-only remediation for defects against an adequate plan;
- a read-only `change-update` proposal for material planning defects;
- one plan-and-remediate proposal when both are required; or
- roadmap development or a separate change when the correction exceeds the
  current outcome.

The owner SHALL receive one exact approval request. Approved remediation SHALL
use Update and/or execution as applicable and SHALL return for fresh
independent review. The remediating context SHALL NOT certify its own work.

#### Scenario: Verify identifies implementation-only issues
- **WHEN** findings show the approved plan remains adequate but implementation does not conform
- **THEN** review presents one bounded execution-remediation proposal without invoking Update

#### Scenario: Findings expose a plan defect
- **WHEN** findings require approved planning artifacts to change
- **THEN** review automatically obtains an exact Update proposal and presents one consolidated plan-and-remediate approval request

#### Scenario: Remediation completes
- **WHEN** approved remediation and its focused validation finish
- **THEN** the findings are marked addressed but the change remains review-pending until a fresh independent review passes

### Requirement: Post-review human acceptance and completion invitation
Review SHALL assess whether the planned real-world acceptance tasks are the
minimum sufficient set for the change's distinct user-visible claims and
material risks, whether their evidence is observable, and whether any earlier
observations remain valid after revisions. Review SHALL NOT infer human
acceptance.

After review passes, it SHALL guide the owner through only the remaining
acceptance tasks, one at a time. For each task it SHALL state the claim being
tested, exact real-world actions, expected result, evidence or answer to
return, what the agent can verify, and a safe alternative when the preferred
action is unavailable. It SHALL then ask the owner directly whether they want
to record acceptance when satisfied and run `change-complete`. Guidance or a
request to run completion SHALL NOT itself count as acceptance unless the
owner explicitly confirms the named observations.

#### Scenario: Review passes before acceptance
- **WHEN** independent review passes and acceptance is still absent
- **THEN** review guides the owner through the minimum remaining observations step by step and directly asks whether the owner wants to accept them when satisfied and run completion

#### Scenario: Owner needs help obtaining real-world evidence
- **WHEN** a remaining acceptance task requires an owner-visible action or observation
- **THEN** review presents one actionable step with its expected result and requested evidence, helps interpret the response, and proceeds to the next task only when the current result is understood

#### Scenario: Earlier observation remains valid
- **WHEN** remediation did not change the accepted claim, behavior, evidence, risk, or owner-visible consequence
- **THEN** review preserves that observation and does not require ceremonial repetition

#### Scenario: Review invalidates an observation
- **WHEN** remediation materially changes behavior or evidence covered by an earlier acceptance task
- **THEN** review requires renewed confirmation only for the affected task
