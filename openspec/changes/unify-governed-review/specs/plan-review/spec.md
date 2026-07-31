## ADDED Requirements

### Requirement: Plan Review owns every complete-plan mutation gate

Plan Review SHALL automatically receive the first complete plan from Change
Initiate and every later complete-plan mutation from Change Update. It SHALL
select fresh independent or bounded same-context mode from the result and its
verified correction identity, apply proportional rigor, complete both review
stages, and return only a stable plan, exact correction route, owner decision,
or requalification.

The first complete plan and every substantively recreated or unbounded plan
SHALL use one fresh context-isolated reviewer. A reliable bounded correction
MAY remain in the current context. Plan Review SHALL keep planning and
implementation read-only.

#### Scenario: First complete plan arrives
- **WHEN** Change Initiate checkpoints its first complete Apply-ready plan
- **THEN** Plan Review automatically begins one fresh independent episode and records proportional rigor

#### Scenario: Bounded Update returns
- **WHEN** Change Update returns a verified bounded episode-continuation identity
- **THEN** Plan Review assesses only changed and directly affected context with proportional rigor

#### Scenario: Update recreates the plan
- **WHEN** Change Update returns a substantively recreated plan
- **THEN** Plan Review closes the prior episode and starts one fresh independent episode

#### Scenario: Plan becomes stable
- **WHEN** both stages leave no blocking finding, required correction, stale claim, or owner decision
- **THEN** Plan Review records the stable plan checkpoint and returns control without editing the plan or authorizing execution

### Requirement: Every Plan Review records proportional rigor

Plan Review SHALL calibrate every fresh and bounded review from scope, risk,
complexity, uncertainty, reversibility, invalidated claims, and credible
alternative value. It SHALL record Verification, Focused challenge, Deep
challenge, or Adversarial premise review and the reasons the selected depth is
sufficient.

Adversarial premise review MAY compose read-only `openspec-explore` to examine
premises and alternative approaches. Explore SHALL receive the frozen review
packet without the authoring conversation, create no artifact, perform no
implementation or auto-capture, and return only advisory evidence and options
to Stage 1.

#### Scenario: Small bounded correction is directly provable
- **WHEN** the changed and affected surfaces are narrow, reversible, and have direct proof
- **THEN** Plan Review may select Verification even though review remains mandatory

#### Scenario: Plan is high risk and alternative-rich
- **WHEN** failure is hard to reverse and several credible approaches could improve the result
- **THEN** Plan Review selects Adversarial premise review and may compose read-only Explore

#### Scenario: Plan length is high but risk is low
- **WHEN** a plan has many files or tasks but little uncertainty or consequential alternative value
- **THEN** Plan Review does not select rigor from size alone

### Requirement: Plan Review owns both finding stages and correction disposition

In Stage 1, Plan Review SHALL receive human review input and agent-led review
findings, preserve their distinct sources and stable labels, and record the
claim, evidence, confidence or limitation, remedy, and affected surface. In
Stage 2, it SHALL assess and disposition every item against protected meaning,
consequence, and authority.

Plan Review MAY route a bounded Change Update automatically when existing
qualified planning authority covers the exact correction and no consequential
choice remains. Otherwise it SHALL stop for authority, human judgment, or
requalification. Findings SHALL NOT grant authority and Plan Review SHALL NOT
mutate planning artifacts.

#### Scenario: AI finding identifies a plan inaccuracy
- **WHEN** Stage 2 verifies a bounded inaccuracy already covered by qualified planning authority
- **THEN** Plan Review routes Change Update automatically and reviews its returned correction identity

#### Scenario: Human feedback suggests a different architecture
- **WHEN** the suggested correction changes protected meaning or leaves a consequential choice
- **THEN** Plan Review records impact and recommendation and stops for exact owner authority or judgment

#### Scenario: No correction is warranted
- **WHEN** evidence shows a finding is already satisfied, mistaken, optional, declined, or deferred without blocking stability
- **THEN** Plan Review records the disposition and preserves the stable plan

## MODIFIED Requirements

### Requirement: Direct owner-requested plan review always runs for an eligible target

`plan-review` SHALL review one named, complete, Apply-ready OpenSpec change
plan before execution. An eligible direct owner request SHALL always run and
SHALL use the same mode, proportional-rigor, two-stage, authority, correction,
and convergence contract as an automatic entry. It SHALL NOT create competing
phase state or bypass a required fresh episode.

Incomplete, executing, and executed targets SHALL return to their owning
lifecycle workflow.

#### Scenario: Owner requests review of an eligible complete plan
- **WHEN** the owner invokes Plan Review for a complete Apply-ready change whose execution has not begun
- **THEN** the skill freezes the checkpoint and runs the applicable proportional review

#### Scenario: Plan already has a bounded review baseline
- **WHEN** the owner directly requests review of a reliably bounded corrected plan
- **THEN** Plan Review may continue the bounded episode but still recalibrates rigor

#### Scenario: Plan is incomplete
- **WHEN** the named change lacks a required complete planning artifact
- **THEN** Plan Review returns the target to Change Initiate and creates no review state

#### Scenario: Execution has begun
- **WHEN** the named change is executing or executed
- **THEN** Plan Review returns the request to Change Execute or Change Review as applicable

### Requirement: Plan review uses the pre-execution feedback record

The governing Plan Review workflow SHALL write `plan-review.md` with each
episode, mode, rigor assessment, checkpoint, packet manifest, reviewer
configuration and limitations, Stage 1 human and agent inputs, Stage 2
dispositions, authority results, correction identities, evidence, verdict,
and status. It SHALL preserve prior feedback, decisions, and revision history.
The reviewer and Explore probe SHALL NOT write repository files.

#### Scenario: Existing human feedback is recorded
- **WHEN** Plan Review receives or resumes after pre-execution human input
- **THEN** it preserves the input, source, disposition, decision, revision, and related agent findings in one record

#### Scenario: Manual independent review is pending
- **WHEN** mandatory fresh isolation must be carried to a fresh task
- **THEN** Plan Review records the frozen packet identity and pending status before output returns

### Requirement: Direct review returns findings without recursive review

Plan Review SHALL disposition all review findings in Stage 2. It SHALL route
only an authorized warranted correction to Change Update and SHALL review the
returned plan in bounded or renewed-independent mode as its correction identity
requires. A finding SHALL NOT directly launch another reviewer, and Change
Update SHALL NOT certify the correction.

#### Scenario: Review is ready
- **WHEN** Stage 2 has no actionable finding or unresolved material input
- **THEN** Plan Review records the stable result without invoking Update

#### Scenario: Optional advice remains informational
- **WHEN** review returns optional advice whose non-pursuit does not block the plan
- **THEN** Plan Review records the disposition and returns the stable plan

#### Scenario: Review dispositions an actionable finding
- **WHEN** Plan Review verifies a warranted correction
- **THEN** it records the disposition and routes only a qualified Change Update

#### Scenario: Update returns a substantively recreated plan
- **WHEN** the correction identity cannot honestly continue the current episode
- **THEN** the governing workflow starts one new independent episode rather than a reviewer-triggered recursive round

### Requirement: Governing workflows share the method without invoking the direct entry point

Change Initiate SHALL hand its first complete frozen plan to Plan Review and
SHALL NOT review or disposition it internally. Roadmap Develop SHALL apply the
shared review architecture internally at its own strategic boundary and SHALL
NOT invoke the owner-facing Plan Review entry point.

#### Scenario: Initiation completes its first plan
- **WHEN** Change Initiate checkpoints a complete Apply-ready plan
- **THEN** it automatically hands off to fresh Plan Review with no internal review or correction

#### Scenario: Roadmap mutation completes
- **WHEN** Roadmap Develop checkpoints an authorized roadmap mutation
- **THEN** it uses its internal fresh-or-bounded review path without invoking Plan Review or a roadmap-review skill

## REMOVED Requirements

### Requirement: Direct review uses the shared advisory method

**Reason:** The complete shared method now includes automatic and direct
entry, mode selection, proportional rigor, two stages, correction authority,
and episode convergence rather than a direct-entry-only advisory round.

**Migration:** Plan Review uses the shared `governed-review` contract for every
eligible complete-plan review.
