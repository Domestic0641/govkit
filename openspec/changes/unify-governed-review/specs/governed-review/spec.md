## ADDED Requirements

### Requirement: Every governed result mutation enters review automatically

Every completed mutation produced by Roadmap Develop, Change Initiate, Change
Update, or Change Execute SHALL enter its owning review process automatically
before the roadmap, complete plan, or completed delivery is represented as
stable. Roadmap Develop SHALL own roadmap review internally, Plan Review SHALL
own complete-plan review, and Change Review SHALL own completed-delivery
review.

Review-owned record and checkpoint writes SHALL NOT trigger review unless they
change evidence supporting a reviewed claim. Repository state alone SHALL NOT
activate a review workflow.

#### Scenario: New roadmap is written
- **WHEN** Roadmap Develop checkpoints an owner-approved new roadmap
- **THEN** Roadmap Develop automatically reviews that roadmap before representing it as stable

#### Scenario: First complete plan is frozen
- **WHEN** Change Initiate checkpoints the first complete Apply-ready plan
- **THEN** it automatically hands the result to Plan Review before execution readiness

#### Scenario: Complete plan is updated
- **WHEN** Change Update checkpoints an authorized complete-plan correction
- **THEN** it automatically hands the result to Plan Review with its correction identity

#### Scenario: Delivery mutation completes
- **WHEN** Change Execute checkpoints first delivery or a later correction
- **THEN** it automatically hands the result to Change Review with its impact identity

#### Scenario: Review record changes
- **WHEN** a review wrapper writes only its record or checkpoint without changing reviewed evidence
- **THEN** the write does not recursively trigger another review

### Requirement: Review mode follows result identity and episode boundaries

A new roadmap, first complete plan, and first completed delivery SHALL receive
fresh context-independent review with one isolated read-only reviewer. A later
mutation MAY receive bounded same-context review only when the mutation
workflow returns a reliable correction identity whose changed and directly
affected surfaces remain bounded.

When an authorized correction is widespread, unbounded, or substantively
recreates the roadmap, plan, or delivery result, the governing workflow SHALL
close the prior review episode, freeze the recreated result, and start one new
fresh independent-review episode. A reviewer finding SHALL NOT directly start
another reviewer. Repeated reframing that cannot converge SHALL stop for
lifecycle requalification or owner judgment.

#### Scenario: First result reaches review
- **WHEN** a new roadmap, first complete plan, or first completed delivery enters review
- **THEN** the owning workflow creates a fresh independent-review episode with one context-isolated reviewer

#### Scenario: Reliable bounded correction returns
- **WHEN** a mutation returns exact changed and directly affected surfaces that preserve protected meaning and remain reliably bounded
- **THEN** the review owner continues the current episode with bounded same-context review

#### Scenario: Correction substantively recreates the result
- **WHEN** the authorized mutation changes the result so widely that the prior review is no longer an honest baseline
- **THEN** the governing workflow records episode closure and starts one fresh episode over the frozen recreated result

#### Scenario: Reviewer finding warrants broad correction
- **WHEN** a reviewer finding leads to a correction that may substantively recreate the result
- **THEN** the finding returns to Stage 2 and cannot itself launch a reviewer

### Requirement: Plan Review rigor is proportional in every mode

Every Plan Review SHALL record a rigor assessment based on scope, risk,
complexity, uncertainty, reversibility, invalidated claims, and the potential
value of credible alternative approaches. It SHALL select Verification,
Focused challenge, Deep challenge, or Adversarial premise review without using
file count, task count, or context independence alone as the determinant.

Adversarial premise review MAY compose `openspec-explore` as a read-only probe
of premises, counterexamples, alternatives, and trade-offs. That composition
SHALL NOT create artifacts, implement work, auto-capture ideas, receive the
authoring conversation or private reasoning, disposition findings, or mutate
the plan.

#### Scenario: Bounded correction has low residual risk
- **WHEN** a later plan correction is narrow, reversible, directly provable, and has no credible alternative with material value
- **THEN** bounded Plan Review may select Verification and records why that rigor is sufficient

#### Scenario: Fresh plan has several credible approaches
- **WHEN** a first plan has material alternative approaches or premise uncertainty
- **THEN** fresh Plan Review selects deep or adversarial rigor independently of the mandatory fresh mode

#### Scenario: Adversarial review explores alternatives
- **WHEN** Plan Review selects Adversarial premise review
- **THEN** it may use read-only OpenSpec Explore and receives only evidence and alternatives back into Stage 1

### Requirement: Plan and Change Review use parallel two-stage finding handling

Plan Review and Change Review SHALL each use two explicit stages. Stage 1
SHALL receive human review input and agent-led findings, preserve a stable
label, source, claim, evidence, confidence or limitation, suggested remedy,
and affected surface, and SHALL NOT collapse Feedback into Direction. Plan
Review SHALL obtain agent findings through its proportional review process.
Change Review SHALL compose upstream `openspec-verify-change` and SHALL add an
isolated reviewer when fresh mode requires one.

Stage 2 SHALL assess, evaluate, and disposition every item against evidence,
protected meaning, consequence, and authority. It SHALL record one governing
disposition and route a stable result, bounded correction, exact owner
decision, missing authority, or lifecycle requalification.

#### Scenario: Human and agent findings concern the same defect
- **WHEN** Stage 1 receives human Feedback and an agent finding about the same surface
- **THEN** the wrapper preserves both sources and may record one evidence-backed disposition without treating either source as mutation authority

#### Scenario: Verify Change reports an implementation defect
- **WHEN** Change Review Stage 1 receives an upstream verification finding
- **THEN** it preserves that agent source and Stage 2 dispositions it with any human or isolated-review input

#### Scenario: Qualified human Direction is supplied
- **WHEN** Stage 1 receives Direction that exactly authorizes one correction
- **THEN** Stage 2 still verifies scope, protected meaning, consequences, and safety before routing mutation

### Requirement: Bounded corrections may use existing presiding-workflow authority

A review finding SHALL remain advisory and SHALL NOT itself grant authority.
Stage 2 MAY automatically route a warranted bounded correction through Change
Update or Change Execute only when the correction preserves protected meaning,
falls within exact scope, paths, permissions, external and destructive
effects, risk, and acceptance consequences already qualified for the
presiding workflow, leaves no consequential human choice, and will return for
review.

If those conditions do not hold, the wrapper SHALL stop for the exact missing
authority, human decision, strategic route, or independent outcome. Reviewers
and review wrappers SHALL remain read-only, and mutation workflows SHALL NOT
certify their own corrections.

#### Scenario: Review finds a bounded accuracy defect
- **WHEN** Stage 2 verifies an error whose exact correction preserves the authorized plan and remains within presiding-workflow authority
- **THEN** it routes the owning mutation workflow automatically and reviews the returned correction identity

#### Scenario: Review proposes a materially different approach
- **WHEN** a correction would change protected intent, architecture, risk, external effect, or another consequential decision outside existing authority
- **THEN** Stage 2 stops with an impact assessment, recommendation, and exact authority or human decision required

#### Scenario: Agent finding suggests a fix
- **WHEN** an AI reviewer supplies a suggested remedy
- **THEN** Stage 2 treats the remedy as advice and relies only on separately qualified authority before routing mutation

### Requirement: Mutation returns identify impact and convergence

After a reviewed plan or delivery is mutated, the owning mutation workflow
SHALL return the prior review and mutation checkpoints, correction checkpoint,
changed surfaces, directly affected context, invalidated and preserved review
claims, limitations, unresolved uncertainty, and one justified identity:
`bounded episode continuation`, `substantively recreated result`, or
`unbounded - requalification required`.

The review owner SHALL verify that identity against Git and durable records.
It SHALL repeat review after every returned mutation until the result is stable
or one exact owner decision, authority gap, or requalification remains.

#### Scenario: Mutation claims a bounded continuation
- **WHEN** Update or Execute returns `bounded episode continuation`
- **THEN** the review owner verifies the boundary before limiting review to changed and directly affected context

#### Scenario: Mutation cannot bound its consequences
- **WHEN** the return records unresolved or unbounded impact
- **THEN** the review owner refuses a bounded pass and routes requalification

#### Scenario: Bounded review finds another defect
- **WHEN** Stage 2 routes another authorized bounded correction
- **THEN** the correction returns through the mutation workflow and receives another review without reviewer-triggered recursion

### Requirement: Stops re-enter authority qualification before mutation

When a review wrapper stops for authority, correction, or owner judgment, a
later owner response SHALL re-enter shared assessment or Governance authority
qualification before mutation. Exact approval or decision SHALL re-enter
authority qualification; changed Direction, decline, or deferral SHALL
re-enter assessment; unresolved input SHALL remain stopped.

#### Scenario: Owner approves the recommended correction
- **WHEN** the owner supplies exact approval after a review stop
- **THEN** Governance rechecks target, scope, authority, and effects before the mutation workflow acts

#### Scenario: Owner changes direction
- **WHEN** the owner responds with a materially changed result
- **THEN** the input returns to assessment and lifecycle routing rather than jumping directly to mutation
