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

### Requirement: Post-review human acceptance and completion invitation
Review SHALL identify only the owner-visible claims and important risks that
automation and independent verification cannot establish. It SHALL plan the
minimum real-world observations needed to cover those distinct claims without
imposing a fixed task count. Internal or documentation-only work MAY be
accepted from a clear evidence summary and satisfaction decision when no
separate owner action adds useful evidence.

Review SHALL begin with the stable human-acceptance IDs in the proposal's
Evidence and Acceptance Plan. It MAY refine how a planned observation is
performed, but SHALL NOT silently add or remove a claim. A material addition
or removal SHALL be reconciled through `change-update`.

Review SHALL preserve earlier observations when their claim, behavior,
evidence, risk, and owner-visible effect remain unchanged. After review passes,
it SHALL start with a concise combined overview of every remaining ID. For
each ID, the overview SHALL state the claim, high-level relevant evidence,
expected result, and safe alternatives. It SHALL let the owner answer every
remaining ID together or request a guided one-requirement-at-a-time
walkthrough.

For a guided walkthrough, review SHALL bring forward each requirement's claim,
relevant artifact evidence, requested observation or decision, expected
result, and safe alternatives before asking for that requirement's result. It
SHALL help interpret the response and record the result before advancing.
The owner SHALL NOT need to open the planning or evidence artifacts merely to
understand the requirement.

For a combined response, review SHALL accept the owner's results directly from
the initial overview or present more detail when requested. After every
requirement has a result, review SHALL ask for overall satisfaction and
whether completion should proceed; the combined route MAY include those
decisions in the same question. Each obligation SHALL have one recorded
result: `passed`, `delegated`, `not applicable`, or `waived`. Review SHALL NOT
infer a result or describe a waiver as a pass.

The remaining observations and their eventual results SHALL be recorded in
`evidence.md`. Review SHALL NOT create `acceptance.md`.

#### Scenario: An evidence summary is enough
- **WHEN** an internal or documentation change has no owner-visible behavior that requires a separate real-use action
- **THEN** review presents the verified evidence and asks once whether the
  owner is satisfied and wants completion

#### Scenario: Observable actions remain
- **WHEN** a user-interface, installation, workflow, or integration claim requires owner-visible use to establish it
- **THEN** review presents the smallest set of actions covering the distinct
  claims and risks before the combined satisfaction and completion question

#### Scenario: Review opens acceptance
- **WHEN** independent review passes and acceptance requirements remain
- **THEN** review immediately presents every remaining ID with its claim,
  high-level relevant evidence, expected result, and safe alternatives, then
  lets the owner answer them together or request guided handling

#### Scenario: Owner chooses a guided walkthrough
- **WHEN** the owner requests help after the combined overview
- **THEN** review explains and resolves one stable ID at a time from the
  relevant artifact evidence without requiring the owner to open those
  artifacts, then asks once for overall satisfaction and completion direction

#### Scenario: Owner chooses a combined response
- **WHEN** the owner decides the remaining acceptance requirements from the
  initial overview
- **THEN** review accepts one combined result, satisfaction, and completion
  response without requiring another route-selection turn

#### Scenario: Review refines an observation
- **WHEN** independent review finds that a planned human observation needs
  clearer steps without changing its claim
- **THEN** review keeps the same stable ID, records the refined steps, and does
  not silently add or remove an acceptance claim

#### Scenario: Owner delegates or waives an observation
- **WHEN** the owner explicitly delegates a named observation to an accepted source or waives it for the selected change
- **THEN** review records `delegated` with the named source and result or
  `waived` with the limitation, without claiming that the owner performed or
  passed the observation

#### Scenario: Review passes without findings
- **WHEN** independent review passes and identifies no actionable finding
- **THEN** review records the reviewed commit and passing result in
  `evidence.md` without creating an empty `findings.md`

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

### Requirement: Independent documentation audit
Review SHALL independently compare the approved documentation plan, delivered
implementation, affected canonical documentation, direct links and copies, and
execution evidence under the universal documentation standard, default map,
and applicable project map.

For every plan entry it SHALL assess completeness, factual and behavioral
accuracy, canonical ownership, placement, audience fit, clarity, concision,
coherence, link integrity, progressive disclosure, stale or contradictory
content, and material duplication. It SHALL verify that reasoned `NONE`
entries and deferrals remain truthful and that documentation management did
not mutate lifecycle artifacts outside their owners.

For changed instructions, review SHALL apply the shared project-documentation
editorial rubric to actual passages and record its own independent result. For
substantively new or rewritten documentation, review SHALL verify the
delivered passages and execution's fresh-reader evidence and SHALL NOT
delegate another reader.

Review SHALL record findings and evidence only. It SHALL NOT edit planning,
implementation, or documentation, and a documentation defect SHALL follow the
same implementation, Update, roadmap, or separate-change routing as any other
finding.

#### Scenario: Documentation result passes
- **WHEN** every scope element is covered and the delivered canonical content and affected references satisfy the applicable standards and plan
- **THEN** review records a documentation pass, evidence, limitations, and acceptance readiness without editing the result

#### Scenario: Content is complete but duplicated
- **WHEN** two apparent canonical surfaces repeat the same durable instruction
- **THEN** review records a finding identifying the proper owner, duplicated copies, effect, and smallest correction route

#### Scenario: Plan claims no documentation impact incorrectly
- **WHEN** implementation creates durable user or agent knowledge but its plan entry says `NONE`
- **THEN** review treats the plan as materially defective and routes an exact Update and remediation proposal

#### Scenario: Review finds a writing defect
- **WHEN** documentation is inaccurate, unclear, verbose, misplaced, stale, incoherent, or missing a required consumer link
- **THEN** review records the affected standard and evidence and does not self-remediate

#### Scenario: A passage needs hidden context
- **WHEN** an unfamiliar intended reader cannot explain the purpose, actor, action, or next step without reading unrelated planning records
- **THEN** review records a writing defect with the unclear passage and the missing explanation

#### Scenario: A shared rule is copied
- **WHEN** several surfaces restate a reusable rule instead of keeping one owner and local links
- **THEN** review records the duplication, canonical owner, affected copies, and smallest correction route

### Requirement: Findings and owner-controlled correction routing
After execution, Change Review SHALL independently verify the completed change
through upstream `openspec-verify-change`, preserve every owner-feedback and
review item in `findings.md`, and record proof in `evidence.md`. It SHALL
interpret feedback and direction through the shared
feedback-and-corrections standard and SHALL keep reviewer findings advisory.

For each accepted correction, the governing workflow SHALL classify whether
the intended result is preserved or changed and SHALL separately assess
consequence and authority:

- an implementation-only correction within existing intent SHALL route
  directly to Change Execute;
- a correction requiring planning-artifact revision SHALL route through
  Change Update and then Change Execute; and
- a substantive change of intended result SHALL require an exact governing
  recommendation and applicable owner authority before Change Update and
  subsequent execution.

Change Review findings SHALL NOT cause Change Update to launch another
independent plan reviewer. Later post-remediation Change Review SHALL be a
separate delivery-lifecycle verification, not recursive plan review.

#### Scenario: Owner requests assessment
- **WHEN** completed execution receives owner feedback without correction direction
- **THEN** Change Review records the feedback, assesses it with verification evidence, and recommends no change or one exact correction

#### Scenario: Supplied feedback is already satisfied
- **WHEN** verification shows that the approved plan and implementation already satisfy the feedback
- **THEN** Change Review records the evidence and recommends no correction

#### Scenario: Review discovers an implementation defect
- **WHEN** upstream Verify or repository evidence finds delivery that does not match the approved plan
- **THEN** Change Review records the finding and routes an authorized implementation-only correction to Change Execute

#### Scenario: Correction requires a planning edit
- **WHEN** an accepted response requires one or more existing planning artifacts to change
- **THEN** Change Review records the finding and routes the exact authorized plan correction through Change Update before Change Execute

#### Scenario: Feedback changes intended result
- **WHEN** owner feedback would change what the plan is intended to achieve
- **THEN** Change Review presents the revised intent, affected planning and delivery surfaces, consequences, evidence, recommendation, and blocked effect before mutation

#### Scenario: Approach correction preserves intent but changes consequence
- **WHEN** a proposed remediation preserves the intended result but introduces an unresolved consequential architecture, permission, risk, or external effect
- **THEN** Change Review requests human judgment under the shared test before routing correction

#### Scenario: Evidence resolves possible human judgment
- **WHEN** verification evidence, standards, and existing owner decisions determine one authorized response
- **THEN** Change Review resolves and records the item without requesting another owner choice

#### Scenario: Owner authorizes implementation-only remediation
- **WHEN** the owner directs or approves an exact correction that aligns delivery to the unchanged plan
- **THEN** Change Review composes Change Execute without invoking Change Update

#### Scenario: Owner authorizes a changed plan and delivery
- **WHEN** the owner authorizes an exact correction that changes planning artifacts and subsequent implementation
- **THEN** Change Review composes Change Update, preserves review as parent until planning returns, and then composes Change Execute for the authorized delivery

#### Scenario: Update receives review findings
- **WHEN** Change Update receives an independent Change Review finding
- **THEN** it assesses and reconciles the authorized plan correction without launching another independent plan review

#### Scenario: Remediation completes
- **WHEN** correction execution reaches its local checkpoint
- **THEN** a later Change Review independently verifies the remediated delivery and updates the existing findings and evidence without being treated as recursive planning review
