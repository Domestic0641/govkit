## ADDED Requirements

### Requirement: Stable results use initial and bounded review modes

The Governance Kit SHALL review a stable complete plan or completed delivery
through exactly one of two explicit modes. An initial review of a frozen result
MAY use one isolated read-only reviewer. Every mutation after a review
checkpoint that changes the reviewed plan, delivery, or an evidence dependency
and thereby invalidates an affected review claim SHALL receive bounded
non-independent review of the changed surfaces and directly imported context
before the result becomes stable again. Ordinary review-owned record and
checkpoint writes SHALL NOT trigger correction review unless they change
reviewed evidence.

Plan Review SHALL apply the initial mode to a complete pre-execution plan when
the trigger is `required`, accepted `recommended`, or `owner-requested`;
`not needed` SHALL record its reason and launch no reviewer. Change Review
SHALL apply the initial mode to first completed delivery. A bounded review
SHALL remain in the main governance context and SHALL NOT be described as
independent.

#### Scenario: Initial plan review runs
- **WHEN** a complete frozen plan reaches Plan Review with trigger `required`, accepted `recommended`, or `owner-requested`
- **THEN** Plan Review launches at most one isolated read-only reviewer for that initial review episode

#### Scenario: Plan review is not needed
- **WHEN** autonomous Plan Review classifies a complete plan as `not needed`
- **THEN** it records the reason, launches no reviewer, and continues through the stable-plan gate

#### Scenario: Recommended review is declined
- **WHEN** autonomous Plan Review classifies review as `recommended` and the owner declines it
- **THEN** Plan Review records `declined` as a nonblocking owner choice, launches no reviewer, and continues through the stable-plan gate without relabeling the result `not needed`

#### Scenario: First completed delivery reaches review
- **WHEN** Change Execute freezes completed delivery that has no Change Review checkpoint
- **THEN** Change Review uses one isolated read-only reviewer for the initial delivery review

#### Scenario: Reviewed result is mutated
- **WHEN** a plan or delivery mutation occurs after its applicable review checkpoint
- **THEN** the owning review wrapper invalidates the affected claims and performs bounded non-independent review before treating the result as stable

#### Scenario: Correction cannot remain bounded
- **WHEN** changed surfaces and required imported context cannot be determined reliably or expose a new material result
- **THEN** the review wrapper leaves bounded review and requalifies the plan, strategy, or independent outcome

### Requirement: Review owners preserve input source while sharing assessment

Material owner Feedback and fresh isolated-review findings about the same
stable target SHALL use one evidence recovery, consequence assessment,
disposition, recommendation, authority, and correction-routing method. Plan
Review SHALL own dispositions while a complete pre-execution plan is at its
review gate. Change Review SHALL own dispositions while completed delivery is
at its review gate.

The review owner SHALL preserve the source and authority of every item.
Reviewer findings SHALL remain advisory Feedback. Owner Feedback SHALL request
assessment without mutation authority. Owner Direction SHALL use the same
consequence assessment but MAY authorize only its exact qualified result.
Input about an incomplete initial plan, active unfinished execution, roadmap,
prompt-driven target, reviewed or completed change, or another target SHALL
remain with its current eligible lifecycle owner.

#### Scenario: Reviewer finding returns to its active wrapper
- **WHEN** an isolated reviewer reports a finding about the frozen plan or delivery it received
- **THEN** the finding returns as advisory Feedback to that active Plan Review or Change Review wrapper for governing disposition

#### Scenario: Owner feedback concerns the reviewed target
- **WHEN** material owner Feedback concerns the complete plan or completed delivery at the active review gate
- **THEN** the review owner uses the shared assessment while preserving that the input supplied no mutation authority

#### Scenario: Owner direction authorizes an exact correction
- **WHEN** owner Direction names a correction whose complete effects and scope are qualified
- **THEN** the review owner records the Direction separately from its governing disposition and routes only the authorized result

#### Scenario: Input belongs to another lifecycle owner
- **WHEN** feedback concerns an incomplete initial plan, active unfinished execution, roadmap, prompt-driven target, or another lifecycle position
- **THEN** the current eligible workflow retains it instead of creating a Plan Review or Change Review disposition

### Requirement: Initial reviewers are isolated, read-only, and advisory

Before building an initial-review packet, the review owner SHALL select one
context-isolated read-only reviewer. The packet SHALL identify the exact target
and frozen checkpoint, intended result and audience, applicable plan,
requirements and standards, relevant implementation and evidence, owner
decisions, limitations, challenge, output contract, permitted investigation,
and prohibited writes. It SHALL exclude planning or execution conversation,
private reasoning, advocacy, and mutation authority.

The reviewer SHALL return categorized findings with affected claims, evidence
or confidence, consequences, smallest credible remedies, and one verdict:
`Ready`, `Ready after corrections`, `Decision required`, or
`Reframe required`. The reviewer SHALL NOT disposition, approve, authorize,
mutate, or write records. The review owner MAY select a stronger model or
reasoning level than planning or execution. Same-context self-review SHALL NOT
satisfy initial independent review.

#### Scenario: Isolated reviewer is available
- **WHEN** the host can launch a suitable context-isolated reviewer
- **THEN** the review owner sends the frozen bounded packet and verifies the returned target, checkpoint, and supplied material

#### Scenario: Initial review needs stronger reasoning
- **WHEN** architecture, security, permissions, data, migration, distribution, recovery, weak evidence, or costly reversal increases review risk
- **THEN** the review owner selects a proportionately stronger available reviewer configuration and records it

#### Scenario: Reviewer recommends a remedy
- **WHEN** the reviewer suggests a correction or possible human decision
- **THEN** the review owner records it as advisory output without treating it as disposition, Direction, approval, or mutation authority

#### Scenario: Isolation is unavailable
- **WHEN** required initial review cannot run in an isolated task
- **THEN** the review owner checkpoints the pending packet for manual review in a fresh task or stops unless an exact governance override waives that prerequisite

### Requirement: Mutation workflows return corrections for bounded review

Change Update and Change Execute SHALL apply only authorized mutations and
SHALL return the exact correction checkpoint, changed surfaces, affected-
surface set, evidence invalidated by the correction, and relevant limitations
to the active review owner. A mutation workflow SHALL NOT certify its own
correction or launch an isolated correction reviewer.

The bounded review SHALL inspect only the changed surfaces and directly
imported requirements, decisions, dependencies, documentation, validation,
evidence, acceptance, failure, recovery, and risk context needed to assess the
affected claims honestly. Every additional mutation SHALL receive another
bounded review.

#### Scenario: Plan correction returns after review
- **WHEN** Change Update changes a plan that already has a review checkpoint
- **THEN** it returns the correction checkpoint and affected-surface set to bounded Plan Review without launching another independent reviewer

#### Scenario: Delivery correction returns after review
- **WHEN** Change Execute changes delivery after a Change Review checkpoint
- **THEN** it returns the delivery checkpoint and impact set to bounded Change Review without certifying the correction

#### Scenario: Bounded review finds another correction
- **WHEN** bounded Plan Review or Change Review dispositions another warranted correction
- **THEN** the exact authorized mutation route runs and the returned result receives another bounded review

#### Scenario: Delivery correction changes the plan
- **WHEN** remediation after completed delivery requires a planning change
- **THEN** Change Update returns to initial Plan Review when no applicable plan-review checkpoint exists or bounded Plan Review when one does, and Change Execute resumes only after a stable corrected plan and applicable execution authority exist

### Requirement: Stops re-enter authority qualification before mutation

When review identifies a pending owner decision, required correction, missing
authority, or unbounded result, it SHALL stop the affected route. An owner
response SHALL re-enter Governance consequence, scope, and authority
qualification before any mutation. Exact approval or decision MAY continue to
the qualified correction route; changed Direction, decline, or deferral SHALL
return to shared assessment; unresolved input SHALL remain stopped.

Before execution, Plan Review SHALL preserve material feedback, findings,
dispositions, decisions, correction checkpoints, bounded-review results, and
limitations in `plan-review.md`. After execution begins, Change Review SHALL
preserve material items in `findings.md` and actual review, correction,
acceptance, and lifecycle proof in `evidence.md`. Stable labels and source
identity SHALL survive every correction loop.

#### Scenario: Owner approves after a review stop
- **WHEN** the owner supplies the exact requested approval or decision
- **THEN** Governance rechecks the scope and authority before the review owner routes mutation

#### Scenario: Owner changes direction after a stop
- **WHEN** the owner supplies materially different Direction
- **THEN** the review owner reassesses consequences and route instead of entering the previously proposed mutation

#### Scenario: Plan review records a correction loop
- **WHEN** a pre-execution plan receives feedback, correction, and bounded review
- **THEN** `plan-review.md` preserves the source, disposition, decision, correction checkpoint, affected-surface set, bounded-review result, status, and limitation

#### Scenario: Change review records a correction loop
- **WHEN** completed delivery receives a finding, remediation, and bounded review
- **THEN** `findings.md` preserves the material item and disposition while `evidence.md` records the actual correction and bounded-review proof
