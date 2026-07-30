## ADDED Requirements

### Requirement: Proportional independent change-plan review

Change Initiate SHALL autonomously classify independent review after the first
complete Apply-ready plan exists and before the approval boundary. It SHALL
classify review as `required`, `recommended`, or `not needed` from
consequences, uncertainty, reversibility, and decision cost rather than count
or document length. It SHALL record the classification and reasons.

Review SHALL be required when unresolved defects could materially affect
outcome, architecture, permissions, data, public contracts, external systems,
migration, operations, strategic sequence, dependencies, risk, proof,
acceptance, or another difficult-to-recover boundary. Review SHALL be
recommended when material benefit is credible but residual risk is bounded.
Review MAY be not needed only for simple, reversible, established-pattern work
with direct proof and no consequential boundary or unresolved alternative.

#### Scenario: Consequential plan requires review

- **WHEN** the complete plan contains a consequential architecture, permission, data, public, external, migration, operational, dependency, risk, proof, or acceptance decision
- **THEN** Change Initiate records `required` with the concrete triggers and runs independent review before Apply readiness

#### Scenario: Borderline plan recommends review

- **WHEN** independent challenge has credible material benefit but the residual risk of proceeding without it is bounded
- **THEN** Change Initiate records `recommended` with reasons and follows the shared recommendation path

#### Scenario: Simple plan skips review

- **WHEN** the plan is simple, reversible, follows an established pattern, has direct proof, and has no consequential boundary or unresolved alternative
- **THEN** Change Initiate records `not needed` with a concise reason and proceeds through its ordinary quality gate

#### Scenario: Size alone does not trigger review

- **WHEN** a plan is long or has many files or tasks but no consequential trigger
- **THEN** Change Initiate does not classify review solely from those counts

### Requirement: Initiation uses one advisory review round

When review runs, Change Initiate SHALL select an isolated reviewer before
building the shared packet containing the complete plan, challenge
instructions, relevant evidence, and output contract. The reviewer SHALL
remain read-only and advisory. Initiation SHALL disposition the findings,
resolve evidence, obtain any required owner judgment, and reconcile the plan,
but SHALL NOT launch a second independent reviewer because corrections changed
a reviewed surface.

#### Scenario: Reviewer challenges the first complete plan

- **WHEN** required or accepted recommended review runs
- **THEN** one isolated reviewer returns prioritized findings, evidence or confidence, suggested remedies, and a verdict without editing artifacts

#### Scenario: Initiation reconciles reviewer findings

- **WHEN** the review returns actionable findings
- **THEN** Initiation records governing dispositions and applies only authorized corrections without another independent-review round

#### Scenario: Reviewer flags possible human judgment

- **WHEN** the reviewer labels a possible consequential choice
- **THEN** Initiation applies the governing-agent test and asks the owner only if evidence and existing authority do not determine one response

#### Scenario: Manual review is required

- **WHEN** required review cannot run automatically
- **THEN** Initiation checkpoints the current plan, records pending review, and supplies the same packet for manual independent review in a fresh task

#### Scenario: Self-review is available

- **WHEN** no isolated reviewer is available but the planning agent can inspect its own work
- **THEN** any self-review is labeled advisory and does not satisfy independent review

### Requirement: Initiation creates the first complete plan and delegates later edits

Change Initiate SHALL explicitly select and follow the applicable installed
upstream workflow: `openspec-explore`, `openspec-propose`,
`openspec-new-change`, `openspec-continue-change`, or `openspec-ff-change`.
Those upstream workflows SHALL own their planning-artifact mechanics.
Initiation SHALL own target qualification, initial planning authority,
standards, autonomous review, validation, checkpoint, and handoff. Once the
first complete plan exists, any later planning-artifact edit SHALL use
Governance Kit Change Update and upstream `openspec-update-change`, including
feedback received in the same session.

#### Scenario: Initial artifacts do not exist

- **WHEN** the authorized change lacks its first complete Apply-ready plan
- **THEN** Initiation selects the suitable upstream creation workflow and remains responsible through first-plan completion

#### Scenario: Human feedback arrives after completion

- **WHEN** a complete Apply-ready plan exists and the owner supplies feedback or correction direction before execution
- **THEN** Initiation routes any planning-artifact edit through Change Update rather than reopening direct artifact authorship

#### Scenario: Direct Plan Review is requested

- **WHEN** the owner invokes Plan Review for the eligible completed plan
- **THEN** the direct skill runs independently of Initiation's earlier autonomous classification and any resulting planning edit uses Change Update

## MODIFIED Requirements

### Requirement: Apply-readiness quality gate

Before inviting `change-execute`, the planning workflow SHALL confirm that the
proposal, design when applicable, delta specifications, tasks, documentation
plan, evidence plan, research, roadmap trace, and affected capability set are
complete, internally consistent, and strictly valid; no unresolved planning
decision remains; autonomous independent review has been classified and, when
required or accepted, completed once; findings have governing dispositions;
human decisions are resolved; and the exact current checkpoint and limitations
are recorded. It SHALL NOT begin implementation.

#### Scenario: First complete plan passes

- **WHEN** all required artifacts are coherent, strict validation passes, the review requirement is satisfied, and no owner decision remains
- **THEN** Change Initiate checkpoints the unchanged Apply-ready plan and returns control for execution approval

#### Scenario: Owner correction follows completion

- **WHEN** owner feedback requires a planning-artifact edit after the first complete plan exists
- **THEN** Change Initiate composes Change Update and re-evaluates readiness from the corrected checkpoint without directly editing the artifacts

#### Scenario: Evidence resolves a possible decision

- **WHEN** repository evidence, applicable standards, and accepted owner decisions determine one response
- **THEN** the workflow records the resolution and does not request redundant human judgment

#### Scenario: Important decision remains

- **WHEN** more than one credible response remains and the choice materially changes a consequential boundary
- **THEN** the workflow presents the exact decision, options, consequences, evidence, recommendation, and blocked effect before readiness

#### Scenario: Wrapper behavior exists upstream

- **WHEN** the selected upstream workflow already owns an artifact or exploration mechanic
- **THEN** Initiation follows that workflow and adds only Governance Kit qualification, authority, standards, review, validation, checkpoint, and handoff behavior
