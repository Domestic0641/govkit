## ADDED Requirements

### Requirement: Proportional independent plan critique
After every Apply-required artifact is complete, `change-initiate` SHALL
classify independent plan critique as `required`, `recommended`, or `not
needed` before declaring the plan apply-ready. It SHALL base that
classification on material consequences, reversibility, uncertainty, system
and responsibility boundaries, failure and recovery risk, and evidence
strength. File count, task count, token size, or another size measure SHALL
NOT determine the result by itself.

Critique SHALL be required for material security, trust, permission, safety,
destructive data, migration, compatibility, public-interface, external,
deployment, publication, installation, upgrade, distribution, recovery,
governance, or lifecycle consequences; nontrivial state, data, control, retry,
or failure behavior across several boundaries; consequential unresolved
architecture or dependency assumptions; or failure with material data,
security, availability, operational, financial, or owner-authority effects.

Critique SHALL be recommended when none of those required conditions applies
but a fresh challenge has material expected value because of credible design
alternatives, a new abstraction or dependency, unfamiliar or unusually broad
scope, several evidence dependencies, subtle sequencing, uncertainty, or
removable complexity. Critique SHALL be `not needed` only when the change is
locally bounded, established-pattern, reversible, directly provable, free of
important permission, data, public, external, deployment, operational, and
compatibility consequences, and has no consequential assumption, boundary, or
design choice needing independent challenge.

The planning record SHALL state the classification and concrete reasons.

#### Scenario: Consequential plan requires critique
- **WHEN** a completed plan materially changes a required risk surface or contains nontrivial cross-boundary behavior, consequential uncertainty, or difficult recovery
- **THEN** initiation records `required`, obtains independent critique before Apply readiness, and does not treat small file or task count as an exemption

#### Scenario: Borderline plan recommends critique
- **WHEN** a completed plan has material expected review value but no required trigger
- **THEN** initiation records `recommended`, identifies the reasons, and runs critique autonomously when a context-isolated reviewer is available

#### Scenario: Simple plan skips critique
- **WHEN** a completed plan meets every `not needed` condition
- **THEN** initiation records the skip reasons, performs its existing internal quality gate, and proceeds without autonomous independent critique

#### Scenario: Size alone does not trigger critique
- **WHEN** file count, task count, or plan size is the only apparent complexity signal
- **THEN** initiation evaluates actual consequences, uncertainty, boundaries, reversibility, and proof instead of assigning a critique category from that count

### Requirement: Context-isolated critique and planning-owned reconciliation
When independent critique runs, `change-initiate` SHALL use one read-only
reviewer with no inherited planning conversation. It SHALL provide the
completed artifacts, applicable accepted requirements and standards, focused
repository and history evidence, declared implementation paths, and minimum
evidence dependencies. It SHALL exclude brainstorming transcripts, private
planner reasoning, unrelated context, and non-durable owner facts.

The reviewer SHALL assess outcome and requirement coverage, architecture,
ownership, interfaces, state and data flow, unnecessary complexity,
assumptions, compatibility, dependencies, sequencing, rollback, failure and
recovery behavior, security and permissions, validation, real-use evidence,
human acceptance, contradictions, ambiguity, and unauthorized scope. It SHALL
return `Blocking`, `Should fix`, `Optional`, and `Human judgment` findings as
applicable plus a `clear`, `clear after corrections`, or `replan` verdict. It
SHALL NOT edit planning, implementation, roadmap, or documentation.

The governing planning agent SHALL record the classification, reviewer
isolation, findings, accepted and rejected recommendations, resulting changes,
final result, and limitations in `design.md` for a `spec-driven` change or in
one existing planning artifact when the selected schema has no design
artifact. It SHALL own every plan edit, reconcile accepted findings across
affected artifacts, repeat the complete quality gate and strict validation,
and re-run critique only when a correction or new evidence materially
invalidates the earlier result. Unresolved blocking findings and required
human decisions SHALL prevent Apply readiness.

#### Scenario: Isolated reviewer challenges the completed plan
- **WHEN** critique is required or recommended and a context-isolated reviewer is available
- **THEN** one read-only reviewer receives the bounded packet, reports prioritized findings and a verdict, and makes no repository edit

#### Scenario: Planner reconciles critique
- **WHEN** the reviewer returns findings
- **THEN** the governing planning agent records dispositions, updates every affected artifact, repeats validation, and preserves unresolved blocking or human decisions as Apply-readiness blockers

#### Scenario: Preference does not block readiness
- **WHEN** a reviewer supplies only an optional preference with no material requirement, risk, or proof effect
- **THEN** initiation may reject it with a concise reason and SHALL NOT present preference alone as blocking

#### Scenario: Material correction invalidates critique
- **WHEN** reconciliation materially changes the architecture, boundary, risk, proof, or affected plan surface that the reviewer assessed
- **THEN** initiation obtains a focused fresh critique of the invalidated surface rather than relying on a fixed revision count or repeating unchanged review

### Requirement: Honest continuation without an isolated reviewer
When critique is required and no context-isolated reviewer is available,
`change-initiate` SHALL finish and internally validate the complete plan,
record the critique as pending, create the ordinary exact-path planning
checkpoint, and return an exact instruction for the owner to invoke
`change-initiate` for the named change and checkpoint in a fresh task. The
fresh owner invocation SHALL re-establish planning authority. The fresh agent
SHALL qualify the unfinished plan, form its critique from the bounded packet
before editing, then record dispositions, reconcile artifacts, validate, and
checkpoint the result.

A same-context self-review MAY be recorded as advisory but SHALL NOT satisfy
independence. Repository state alone SHALL NOT resume planning. If the owner
does not use a fresh task, only an exact governance override MAY waive required
critique.

When critique is recommended and no isolated reviewer is available,
initiation SHALL record the limitation and return the useful plan with the
fresh-task option and the option to proceed without the recommendation. The
owner's choice to proceed SHALL be recorded as declining a recommendation,
not as waiving a prerequisite.

#### Scenario: Required critique waits for a fresh task
- **WHEN** critique is required and no context-isolated reviewer is available
- **THEN** initiation checkpoints the complete plan as critique-pending, returns the exact fresh-task invocation, and does not declare the plan apply-ready

#### Scenario: Fresh task completes pending critique
- **WHEN** the owner invokes initiation for the named pending plan and checkpoint in a fresh task
- **THEN** the fresh agent establishes authority, produces findings before editing, reconciles the plan, validates it, and checkpoints the completed initiation

#### Scenario: Self-review is not independent
- **WHEN** the same planning context performs another internal review
- **THEN** initiation may record it as advisory but leaves required independent critique pending

#### Scenario: Recommended critique is unavailable
- **WHEN** critique is recommended but no isolated reviewer is available
- **THEN** initiation records the limitation and asks the owner to choose fresh-task critique or proceeding without the recommendation

#### Scenario: Owner waives required critique
- **WHEN** the owner gives an exact override naming the change, result, and independent plan-critique prerequisite
- **THEN** initiation records the critique as waived with its known limitation and SHALL NOT describe it as passed

## MODIFIED Requirements

### Requirement: Apply-readiness quality gate
Before presenting a pending plan, initiation SHALL verify that all required
artifacts agree with the selected outcome; define one coherent and safely
deliverable change with dependency closure and explicit non-goals; contain
scenario-backed requirements and the simplest credible design; map
implementation and documentation tasks; select validation and the minimum
risk-justified real-world acceptance tasks; account for relevant past,
current, and future context; and remain feasible in one governed execution.
It SHALL complete the proportional independent plan-critique classification,
perform and reconcile any required critique, resolve every blocking finding
and required human decision, and durably record the critique result,
recommended-critique result or owner disposition, or valid `not needed`
disposition before declaring Apply readiness.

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
- **WHEN** all artifacts are coherent, complete, strictly valid, apply-ready, and every required or recommended critique obligation has a truthful terminal result or owner disposition
- **THEN** initiation checkpoints the plan and invites feedback or `change-execute`

#### Scenario: Owner refines the pending plan
- **WHEN** the owner provides feedback before initiation completes
- **THEN** initiation reconciles every affected artifact, re-evaluates critique classification and invalidated review surfaces, and repeats the quality gate

#### Scenario: Plan is incomplete or incoherent
- **WHEN** an artifact, trace, requirement, task, proof, documentation, dependency, critique obligation, or safe-delivery obligation is missing or contradictory
- **THEN** initiation reconciles it within scope or reports the exact blocker instead of declaring Apply readiness

#### Scenario: Wrapper behavior already exists upstream
- **WHEN** current OpenSpec skills or instructions already provide a planned wrapper function
- **THEN** initiation requires delegation to upstream and removes the duplicate custom implementation from the plan

#### Scenario: Upstream gap requires custom behavior
- **WHEN** inspected upstream behavior cannot satisfy a required governed outcome through composition
- **THEN** initiation records the gap, rejected composition route, bounded exception, maintenance risk, proof, reconsideration trigger, and exact owner approval needed
