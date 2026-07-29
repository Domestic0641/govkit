## ADDED Requirements

### Requirement: Proportional independent change-plan review
After every Apply-required artifact is complete, `change-initiate` SHALL apply
the shared independent-plan-review standard and record review as `required`,
`recommended`, or `not needed` before declaring the plan apply-ready. It SHALL
provide the completed artifacts, applicable accepted requirements and
standards, focused repository and history evidence, declared implementation
paths, and minimum evidence dependencies as the change-specific review packet.

It SHALL require review for every shared-standard required condition, including
material security, permission, data, migration, public-interface, external,
deployment, installation, upgrade, distribution, recovery, governance,
lifecycle, architectural, cross-boundary, difficult-recovery, or consequential
evidence risk. It SHALL skip review only when every shared-standard `not
needed` condition is established. File count, task count, token size, or
another size measure SHALL NOT determine the result by itself.

#### Scenario: Consequential change plan requires review
- **WHEN** a completed change plan meets a shared-standard required condition
- **THEN** initiation records `required`, obtains independent review before Apply readiness, and does not treat small file or task count as an exemption

#### Scenario: Borderline change plan recommends review
- **WHEN** a completed change plan has material expected review value but no required trigger
- **THEN** initiation records `recommended`, identifies the reasons, and runs review autonomously when a context-isolated reviewer is available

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
plan edit and disposition. It SHALL record the classification, reviewer
isolation, findings, accepted and rejected recommendations, resulting changes,
final result, and limitations in `design.md` for a `spec-driven` change or in
one existing planning artifact when the selected schema has no design
artifact.

It SHALL reconcile accepted findings across affected artifacts, repeat the
complete quality gate and strict validation, and re-run only review surfaces
materially invalidated by correction or new evidence. Unresolved blocking
findings and required human decisions SHALL prevent Apply readiness. Optional
preference alone SHALL NOT block the plan.

#### Scenario: Isolated reviewer challenges the completed change plan
- **WHEN** review is required or recommended and a context-isolated reviewer is available
- **THEN** one read-only reviewer receives the bounded change packet, reports prioritized findings and a verdict, and makes no repository edit

#### Scenario: Planning agent reconciles review
- **WHEN** the reviewer returns findings
- **THEN** the governing planning agent records dispositions, updates every affected artifact, repeats validation, and preserves unresolved blocking or human decisions as Apply-readiness blockers

#### Scenario: Preference does not block readiness
- **WHEN** a reviewer supplies only an optional preference with no material requirement, risk, decision, or proof effect
- **THEN** initiation may reject it with a concise reason and SHALL NOT present preference alone as blocking

#### Scenario: Material correction invalidates review
- **WHEN** reconciliation materially changes the architecture, boundary, risk, proof, or affected plan surface the reviewer assessed
- **THEN** initiation obtains a focused fresh review of the invalidated surface rather than relying on a fixed revision count or repeating unchanged review

### Requirement: Honest initiation continuation without an isolated reviewer
When review is required and no context-isolated reviewer is available,
`change-initiate` SHALL finish and internally validate the complete plan,
record review as pending, create the ordinary exact-path planning checkpoint,
and return an exact instruction for the owner to invoke `change-initiate` for
the named change and checkpoint in a fresh task.

The fresh owner invocation SHALL re-establish planning authority. The fresh
agent SHALL qualify the unfinished plan, form its review from the bounded
packet before editing, then record dispositions, reconcile artifacts,
validate, and checkpoint the result. Same-context self-review MAY be advisory
but SHALL NOT satisfy independence. Repository state alone SHALL NOT resume
planning. Only an exact governance override MAY waive required review.

When review is recommended and no isolated reviewer is available, initiation
SHALL record the limitation and return the useful plan with the fresh-task
option and the option to proceed without the recommendation. Proceeding SHALL
be recorded as declining a recommendation, not waiving a prerequisite.

#### Scenario: Required change review waits for a fresh task
- **WHEN** review is required and no context-isolated reviewer is available
- **THEN** initiation checkpoints the complete plan as review-pending, returns the exact fresh-task invocation, and does not declare the plan apply-ready

#### Scenario: Fresh task completes pending change review
- **WHEN** the owner invokes initiation for the named pending plan and checkpoint in a fresh task
- **THEN** the fresh agent establishes authority, produces findings before editing, reconciles the plan, validates it, and checkpoints the completed initiation

#### Scenario: Self-review is not independent
- **WHEN** the same planning context performs another internal review
- **THEN** initiation may record it as advisory but leaves required independent review pending

#### Scenario: Recommended change review is unavailable
- **WHEN** review is recommended but no isolated reviewer is available
- **THEN** initiation records the limitation and asks the owner to choose fresh-task review or proceeding without the recommendation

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
It SHALL apply the shared independent-plan-review standard, perform and
reconcile required review, resolve every blocking finding and required human
decision, and durably record the review result, recommended-review result or
owner disposition, or valid `not needed` disposition before declaring Apply
readiness.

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
- **THEN** initiation reconciles every affected artifact, re-evaluates review classification and invalidated review surfaces, and repeats the quality gate

#### Scenario: Plan is incomplete or incoherent
- **WHEN** an artifact, trace, requirement, task, proof, documentation, dependency, review obligation, or safe-delivery obligation is missing or contradictory
- **THEN** initiation reconciles it within scope or reports the exact blocker instead of declaring Apply readiness

#### Scenario: Wrapper behavior already exists upstream
- **WHEN** current OpenSpec skills or instructions already provide a planned wrapper function
- **THEN** initiation requires delegation to upstream and removes the duplicate custom implementation from the plan

#### Scenario: Upstream gap requires custom behavior
- **WHEN** inspected upstream behavior cannot satisfy a required governed outcome through composition
- **THEN** initiation records the gap, rejected composition route, bounded exception, maintenance risk, proof, reconsideration trigger, and exact owner approval needed
