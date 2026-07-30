## ADDED Requirements

### Requirement: Proportional independent change-plan review
After every Apply-required artifact is complete, `change-initiate` SHALL apply
the independent-review section of the shared planning-and-exploration standard
and record review as `required`, `recommended`, or `not needed` before
declaring the plan apply-ready. It SHALL
provide the completed artifacts, applicable accepted requirements and
standards, focused repository and history evidence, declared implementation
paths, and minimum evidence dependencies as the change-specific review packet.
The packet SHALL bound the outcome and write authority rather than prohibit
directly relevant read-only investigation. It SHALL allow the reviewer to
verify plan claims against relevant code, tests, dependencies, configuration,
documentation, and history and to consult current primary sources when a
package, framework, service, protocol, or external behavior materially affects
the design.

It SHALL require review for every shared-standard required condition, including
material security, permission, data, migration, public-interface, external,
deployment, installation, upgrade, distribution, recovery, governance,
lifecycle, architectural, cross-boundary, difficult-recovery, or consequential
evidence risk. It SHALL skip review only when every shared-standard `not
needed` condition is established. File count, task count, token size, or
another size measure SHALL NOT determine the result by itself.
It SHALL record `recommended` only when independent review is likely to
materially improve the plan or reduce meaningful uncertainty or defect risk,
its expected benefit exceeds its cost, and residual consequences remain
bounded and reversible enough that proceeding without review is reasonable.

#### Scenario: Consequential change plan requires review
- **WHEN** a completed change plan meets a shared-standard required condition
- **THEN** initiation records `required`, obtains independent review before Apply readiness, and does not treat small file or task count as an exemption

#### Scenario: Borderline change plan recommends review
- **WHEN** a completed change plan has no required trigger but review's expected material benefit exceeds its cost and unreviewed residual risk remains bounded
- **THEN** initiation records `recommended`, states the expected benefit and bounded risk, and runs review autonomously when a context-isolated reviewer is available

#### Scenario: Simple change plan skips review
- **WHEN** a completed change plan meets every shared-standard `not needed` condition
- **THEN** initiation records the skip reasons, performs its existing internal quality gate, and proceeds without autonomous independent review

#### Scenario: Size alone does not trigger review
- **WHEN** file count, task count, or plan size is the only apparent complexity signal
- **THEN** initiation applies the shared consequence, uncertainty, boundary, reversibility, decision-cost, and proof criteria instead of assigning a category from that count

### Requirement: Change-plan review reconciliation
When independent review runs, `change-initiate` SHALL use the shared standard's
bounded packet, context isolation, review dimensions, prioritized findings,
verdict, and read-only boundary. The governing planning agent SHALL own every
plan edit and disposition. When review runs, is owner-requested, remains
pending, is declined, or is waived, it SHALL record the reviewed checkpoint,
packet manifest, classification, reviewer isolation and model configuration,
prioritized findings and evidence, verdict, accepted and rejected
recommendations, resulting artifact changes, fresh-review history, final
result, and limitations in `plan-review.md` under the change root.
`findings.md` SHALL remain reserved for post-execution review. A `not needed`
classification SHALL be recorded concisely in `design.md` or one existing
planning artifact without creating an empty `plan-review.md`.

It SHALL apply the shared plan-feedback response, distinguish reviewer advice
from its own dispositions, reconcile findings within its existing planning
authority, repeat the complete quality gate and strict validation, and apply
the shared model and reasoning guidance. The reviewer SHALL challenge the selected approach,
identify existing behavior that may already solve the problem, inspect
relevant built-ins and dependency choices, and compare credible alternative
designs. Unresolved blocking findings and required human decisions SHALL
prevent Apply readiness. Optional preference alone SHALL NOT block the plan.

#### Scenario: Isolated reviewer challenges the completed change plan
- **WHEN** review is required or recommended and a context-isolated reviewer is available
- **THEN** one read-only reviewer receives the bounded change packet, reports prioritized findings and a verdict, and makes no repository edit

#### Scenario: Planning agent reconciles review
- **WHEN** the reviewer returns findings
- **THEN** the governing planning agent verifies the supplied evidence as needed, records dispositions and its governing recommendation without repeating the open-ended critique, updates every affected artifact, repeats validation, and preserves unresolved blocking or human decisions as Apply-readiness blockers

#### Scenario: Preference does not block readiness
- **WHEN** a reviewer supplies only an optional preference with no material requirement, risk, decision, or proof effect
- **THEN** initiation may reject it with a concise reason and SHALL NOT present preference alone as blocking

#### Scenario: Material correction invalidates review
- **WHEN** reconciliation materially changes the objective, scope, requirement, architecture, interface, state or data flow, dependency or package choice, security, migration, compatibility, sequence, distribution, rollback, proof, acceptance, risk, or another reviewed surface
- **THEN** initiation obtains a newly isolated focused review of the invalidated surface, or a full fresh review for a fundamental reframe or several interacting invalidations

#### Scenario: Exact correction preserves the review baseline
- **WHEN** owner feedback makes only an editorial clarification or exact correction that introduces no new consequential choice or affected surface
- **THEN** initiation records why the prior review remains valid and MAY ask the prior reviewer to verify only that correction

#### Scenario: Reviewer compares better designs
- **WHEN** a completed plan contains a consequential architecture, package, framework, service, or reuse decision with a credible alternative
- **THEN** the reviewer compares the selected route with materially distinct alternatives, including minimal and durable routes where they differ, and supports dependency findings with repository evidence or current primary sources

#### Scenario: Advanced reviewer configuration
- **WHEN** the host permits reviewer model selection
- **THEN** initiation prefers a reviewer more capable than the planner, recommends Codex `gpt-5.6-sol` with at least medium reasoning, uses high reasoning for highly complex or high-risk work, and records the actual configuration or limitation

### Requirement: Internal review of a pending plan
Before initial planning becomes terminal, initiation SHALL allow the owner to
request independent review through the current planning workflow for a named
change and checkpoint. Initiation SHALL treat that request as sufficient reason
to run the shared method even if autonomous classification was previously
`not needed`. It SHALL preserve the risk classification, separately record the
owner-requested trigger, and apply the same shared feedback-assessment
procedure used by Update. The fresh reviewer SHALL form findings before the
planning agent edits any artifact.

A separately invoked owner-facing `plan-review` SHALL conduct its own
review-only route and SHALL NOT re-enter initiation. If that direct review
returns actionable feedback, assessment-only Update owns the governing
recommendation and later authorized correction.

#### Scenario: Owner requests review inside initial planning
- **WHEN** the owner asks the current initiation workflow to independently review its complete pending plan
- **THEN** initiation applies the ordinary internal review and feedback-assessment boundary, reconciles authorized findings, and repeats its readiness gate

#### Scenario: Owner invokes the direct review skill
- **WHEN** the owner separately invokes `plan-review` for the same complete pending plan
- **THEN** initiation is not reopened; the supporting skill returns non-actionable results directly or sends actionable findings to assessment-only Update

### Requirement: Honest initiation continuation without an isolated reviewer
When required review lacks an isolated reviewer, `change-initiate` SHALL finish
and internally validate the complete plan,
record review as pending, create the ordinary exact-path planning checkpoint,
write the pending state to `plan-review.md`, and return the shared
self-contained review input packet and copyable prompt. The fresh reviewer
SHALL operate in prompt-driven mode with `Phase: None`, inherit no planning
conversation, make no write or disposition, and return the shared review
output packet.

The owner SHALL return that output to the paused initiation workflow, or invoke
initiation with both packets when the original context cannot continue.
Initiation SHALL verify the change, checkpoint, and manifest before recording
dispositions, reconciling artifacts, validating, and checkpointing the
result. Same-context self-review MAY be advisory but SHALL NOT satisfy
independence. Repository state alone SHALL NOT resume planning. Only an exact
governance override MAY waive required review.

When review is recommended and no isolated reviewer is available, initiation
SHALL record the limitation and return the useful plan with the manual packet
review option and the option to proceed without the recommendation.
Proceeding SHALL be recorded as declining a recommendation, not waiving a
prerequisite.

#### Scenario: Required change review waits for manual review
- **WHEN** review is required and no context-isolated reviewer is available
- **THEN** initiation checkpoints the complete plan as review-pending, returns the review input packet and prompt, and does not declare the plan apply-ready

#### Scenario: Manual review output returns to initiation
- **WHEN** the owner returns a prompt-driven read-only review output packet for the named plan and checkpoint
- **THEN** initiation verifies packet identity, records and dispositions the result, reconciles the plan, validates it, and checkpoints completed initiation

#### Scenario: Self-review is not independent
- **WHEN** the same planning context performs another internal review
- **THEN** initiation may record it as advisory but leaves required independent review pending

#### Scenario: Recommended change review is unavailable
- **WHEN** review is recommended but no isolated reviewer is available
- **THEN** initiation records the limitation and asks the owner to choose manual input/output packet review or proceeding without the recommendation

#### Scenario: Owner waives required change review
- **WHEN** the owner gives an exact override naming the change, result, and independent plan-review prerequisite
- **THEN** initiation records the review as waived with its known limitation and SHALL NOT describe it as passed

## MODIFIED Requirements

### Requirement: Apply-readiness quality gate
Before presenting a pending plan, initiation SHALL verify that all required
artifacts agree with the selected outcome; define one coherent and safely
deliverable change with dependency closure and explicit non-goals; contain
scenario-backed requirements and the simplest credible design; map
implementation and documentation tasks; select validation and the minimum
risk-justified real-world acceptance tasks; account for relevant past,
current, and future context; and remain feasible in one governed execution.
It SHALL apply the independent-review section of the shared
planning-and-exploration standard, perform and reconcile required review,
resolve every blocking finding and required human
decision, and durably record the review result, recommended-review result or
owner disposition, or valid `not needed` disposition before declaring Apply
readiness.

Initiation SHALL treat the reviewer's `Human judgment` label as advisory.
After focused investigation, it SHALL request an owner decision only when
evidence, applicable requirements and standards, and existing owner decisions
do not determine one authorized response and the remaining choice can
materially affect the outcome, scope, architecture, behavior, permissions,
risk treatment, external effects, proof, acceptance, or another consequential
boundary. The request SHALL distinguish the reviewer's recommendation from
initiation's governing recommendation and record the owner's answer before
declaring readiness.

When the change creates or revises a toolkit wrapper around OpenSpec,
initiation SHALL inspect the current applicable upstream skills and
instructions and map upstream-owned behavior, the kit-specific governance
delta, any genuine gap, and every proposed custom implementation. The plan
SHALL reject duplicated upstream functionality unless an evidenced gap,
composition alternatives, smallest necessary exception, maintenance risk,
validation, and reconsideration trigger are explicit and owner-approved.

Initiation SHALL run strict OpenSpec validation, report evidence and
limitations, checkpoint each coherent pending version, and reconcile initial
owner feedback directly without invoking Update.

#### Scenario: Pending plan passes
- **WHEN** all artifacts are coherent, complete, strictly valid, apply-ready, and every required or recommended review obligation has a truthful terminal result or owner disposition
- **THEN** initiation checkpoints the plan and invites feedback or `change-execute`

#### Scenario: Owner refines the pending plan
- **WHEN** the owner provides feedback before initiation completes
- **THEN** initiation reconciles every affected artifact directly, runs first review on the resulting current plan or re-evaluates the existing review baseline, and repeats only materially invalidated independent-review surfaces plus the complete quality gate

#### Scenario: Review exposes a consequential owner choice
- **WHEN** a review finding requires owner preference, authority, or acceptance of a material trade-off that evidence cannot settle
- **THEN** initiation presents the exact decision, credible options, material consequences, evidence and uncertainty, its recommendation, and readiness effect, records the owner decision separately from the reviewer's recommendation, and keeps the plan unready until the decision is resolved

#### Scenario: Evidence resolves a possible human decision
- **WHEN** focused investigation, an applicable requirement or standard, or an existing owner decision determines one authorized response
- **THEN** initiation records the governing disposition and does not transfer that factual or already-decided question to the owner

#### Scenario: Plan is incomplete or incoherent
- **WHEN** an artifact, trace, requirement, task, proof, documentation, dependency, review obligation, or safe-delivery obligation is missing or contradictory
- **THEN** initiation reconciles it within scope or reports the exact blocker instead of declaring Apply readiness

#### Scenario: Wrapper behavior already exists upstream
- **WHEN** current OpenSpec skills or instructions already provide a planned wrapper function
- **THEN** initiation requires delegation to upstream and removes the duplicate custom implementation from the plan

#### Scenario: Upstream gap requires custom behavior
- **WHEN** inspected upstream behavior cannot satisfy a required governed outcome through composition
- **THEN** initiation records the gap, rejected composition route, bounded exception, maintenance risk, proof, reconsideration trigger, and exact owner approval needed
