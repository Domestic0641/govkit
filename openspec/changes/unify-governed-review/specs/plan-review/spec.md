## ADDED Requirements

### Requirement: Plan Review owns every complete-plan mutation gate

Plan Review SHALL automatically receive the first complete plan from Change
Initiate and every later complete-plan mutation from Change Update. It SHALL
run shared-context pre-flight from the result and its verified review-scope
packet, select isolated or bounded Stage 1, apply proportional rigor, complete both review
stages, and return only a stable plan, exact correction route, owner decision,
or requalification.

The first complete plan and every new plan review version SHALL use one fresh
context-isolated read-only Stage 1 selected through the shared
`stage-1-reviewer` profile. A new review version exists whenever changed
protected meaning invalidates a relied-upon independent judgment. Shared-main-
context Stage 2 SHALL own dispositions and `plan-review.md`. A reliable bounded
correction MAY use bounded Stage 1 in the presiding main-agent context.
Plan Review SHALL keep planning and implementation read-only and SHALL allow
at most one fresh context for its lifecycle target and review version in a top-level
session. Its recorded budget key SHALL be distinct from roadmap and delivery
review targets. The isolated Stage 1 invocation SHALL be terminal after it
returns one labeled advisory packet. It
SHALL NOT be resumed or followed up. The presiding main-agent context SHALL
perform every bounded Plan Review recheck without dispatching a reviewer.
The initial complete-plan mutation, Plan Review record, same-owner correction
batch, bounded recheck, and permitted follow-up SHALL share one unpublished
working commit and SHALL finalize one durable governed-workflow-run commit
when stable or stopped. Before Plan Review routes Change Update, it SHALL
finalize the predecessor; Change Update SHALL own a linked successor commit,
and the presiding main-agent context MAY bounded-review the reliable successor
without dispatching a reviewer.

#### Scenario: First complete plan arrives
- **WHEN** Change Initiate checkpoints its first complete Apply-ready plan
- **THEN** Plan Review pre-flight selects isolated read-only Stage 1 and records proportional rigor

#### Scenario: Bounded Update returns
- **WHEN** Change Update returns a verified bounded-run-continuation identity and scope packet
- **THEN** Plan Review assesses only changed and directly affected context with proportional rigor

#### Scenario: Update creates a new review version
- **WHEN** Change Update changes protected meaning enough to invalidate prior independent judgment
- **THEN** Plan Review pre-flight selects isolated Stage 1 for the new review version

#### Scenario: Plan becomes stable
- **WHEN** both stages leave no blocking finding, required correction, stale claim, or owner decision
- **THEN** Plan Review records the stable plan checkpoint and returns control without editing the plan or authorizing execution

### Requirement: Every Plan Review records proportional rigor

Plan Review SHALL calibrate every fresh and bounded review from scope, risk,
complexity, uncertainty, reversibility, invalidated claims, and credible
alternative value. It SHALL record Verification, Focused challenge, Deep
challenge, or Adversarial premise review and the reasons the selected depth is
sufficient.

Deep challenge and Adversarial premise review SHALL compose read-only
`openspec-explore` to examine
premises and alternative approaches. Explore SHALL receive the frozen review
packet without the authoring conversation, create no artifact, perform no
implementation or auto-capture, and return only advisory evidence and options
to Stage 1.

The selected rigor SHALL drive the profile's proportional reasoning
escalation but SHALL remain distinct from model availability and context
independence. Under the initial Codex mapping, Verification and Focused
challenge SHALL request `gpt-5.6-sol` with medium reasoning, while Deep
challenge and Adversarial premise review SHALL request high reasoning. A
different effective selector or fallback SHALL be recorded without weakening
the declared review tier.

#### Scenario: Small bounded correction is directly provable
- **WHEN** the changed and affected surfaces are narrow, reversible, and have direct proof
- **THEN** Plan Review may select Verification even though review remains mandatory

#### Scenario: Plan is high risk and alternative-rich
- **WHEN** failure is hard to reverse and several credible approaches could improve the result
- **THEN** Plan Review selects Adversarial premise review and composes read-only Explore

#### Scenario: Plan length is high but risk is low
- **WHEN** a plan has many files or tasks but little uncertainty or consequential alternative value
- **THEN** Plan Review does not select rigor from size alone

#### Scenario: Deep challenge selects a stronger reasoning setting
- **WHEN** Plan Review selects Deep challenge under the Codex mapping
- **THEN** it requests the `stage-1-reviewer` profile with high reasoning and records requested and actual settings when known

#### Scenario: Host substitutes the requested review model
- **WHEN** Codex cannot provide the mapped model or reasoning setting
- **THEN** Plan Review preserves its declared rigor, uses the best suitable isolated fallback, and records the substitution and confidence limitation

### Requirement: Plan Review owns shared-context correction disposition

In Stage 1, Plan Review SHALL receive human review input and form workflow
findings, preserve their distinct sources and stable labels, and record the
claim, evidence, confidence or limitation, remedy, and affected surface. In
Stage 2 in the shared main context SHALL apply the complete shared impact-assessment method, record
the governing recommendation and disposition, produce the exact affected-
surface set, and determine authority and lifecycle route.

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

#### Scenario: Manual review has no correction authority
- **WHEN** an owner-requested Plan Review identifies a warranted correction and the request did not separately authorize mutation
- **THEN** Plan Review records the impact assessment and recommendation and stops for exact owner approval before Change Update

### Requirement: Plan Review previews planned evidence and acceptance gates

Plan Review SHALL assess every planned Automated Evidence and Human Acceptance
label for a clear claim, proportional and feasible method, expected result,
timing, stable identity, relationship to material risk, and coverage without
duplication. It SHALL treat those entries as planned proof, not observed
results.

Before returning a stable plan, Plan Review SHALL give the owner a concise
acceptance preview that distinguishes what execution must prove automatically
from what the owner will later observe or decide, explains why each human gate
remains necessary, and invites feedback or a request for more detail. Feedback
on the preview SHALL enter Stage 1 and Stage 2. Plan Review SHALL NOT perform,
infer, waive, or record Human Acceptance before delivery.

#### Scenario: Evidence and acceptance plan is ready
- **WHEN** every planned evidence and acceptance label is coherent, proportional, feasible, and sufficient
- **THEN** Plan Review summarizes the automatic proof and later owner obligations and invites feedback before returning the stable plan

#### Scenario: Owner requests more acceptance detail
- **WHEN** the owner asks how a planned Human Acceptance gate will work
- **THEN** Plan Review explains its claim, requested observation or decision, expected result, timing, and safe alternatives without treating the question as acceptance

#### Scenario: Owner proposes a different acceptance gate
- **WHEN** feedback would materially add, remove, or change an acceptance claim
- **THEN** Plan Review performs impact assessment and routes an authorized Change Update before reviewing the corrected plan

#### Scenario: Owner agrees with the preview
- **WHEN** the owner confirms that the planned acceptance approach is understandable and appropriate
- **THEN** Plan Review may record that feedback but records no acceptance result

## MODIFIED Requirements

### Requirement: Direct owner-requested plan review always runs for an eligible target

`plan-review` SHALL review one named, complete, Apply-ready OpenSpec change
plan before execution. An eligible direct owner request SHALL always run and
SHALL use the same mode, proportional-rigor, two-stage, authority, correction,
and convergence contract as an automatic entry. It SHALL NOT create competing
phase state or bypass required pre-flight. The request authorizes review-owned
findings, recommendations, records, and governed-workflow-run checkpointing only; it SHALL NOT by
itself authorize Change Update or execution.

Incomplete, executing, and executed targets SHALL return to their owning
lifecycle workflow.

#### Scenario: Owner requests review of an eligible complete plan
- **WHEN** the owner invokes Plan Review for a complete Apply-ready change whose execution has not begun
- **THEN** the skill freezes the checkpoint and runs the applicable proportional review

#### Scenario: Plan already has a bounded review baseline
- **WHEN** the owner directly requests review of a reliably bounded corrected plan
- **THEN** Plan Review may continue the bounded governed workflow run but still recalibrates rigor

#### Scenario: Plan is incomplete
- **WHEN** the named change lacks a required complete planning artifact
- **THEN** Plan Review returns the target to Change Initiate and creates no review state

#### Scenario: Execution has begun
- **WHEN** the named change is executing or executed
- **THEN** Plan Review returns the request to Change Execute or Change Review as applicable

### Requirement: Plan review uses the pre-execution feedback record

Shared-context Stage 2 SHALL write `plan-review.md` with each governed workflow
run, Stage 1 selection, rigor assessment, run base and working commit, scope-packet manifest, review
profile, harness, requested and actual configuration when known, overrides,
fallback and limitations, Stage 1 human and agent inputs, Stage 2
dispositions, authority results, correction identities, evidence, verdict,
and status. It SHALL preserve prior feedback, decisions, and revision history.
Explore and isolated Stage 1 SHALL NOT write repository files. Shared-context
Stage 2 SHALL write only its review record, MAY amend that record into the
scope-clean unpublished working commit through the operations standard, and
SHALL NOT mutate planning or delivery.

#### Scenario: Existing human feedback is recorded
- **WHEN** Plan Review receives or resumes after pre-execution human input
- **THEN** it preserves the input, source, disposition, decision, revision, and related agent findings in one record

#### Scenario: Manual independent review is pending
- **WHEN** mandatory fresh isolation must be carried to a fresh task
- **THEN** Plan Review records the frozen packet identity and pending status before output returns

### Requirement: Direct review returns findings without recursive review

Plan Review SHALL disposition all review findings in shared-context Stage 2. It SHALL route
only an authorized warranted correction to Change Update after completing
Stage 1 and consolidating all dispositions into one batch. It SHALL review the
returned plan in bounded main-context mode and MAY route one further batch only
for a defect newly introduced or exposed by the first batch. A finding SHALL
NOT directly launch another review context, and Change Update SHALL NOT certify
the correction. Another blocking cycle SHALL stop with an exact packet for
owner judgment or requalification. A new review version is classified by the
next pre-flight.

#### Scenario: Review is ready
- **WHEN** Stage 2 has no actionable finding or unresolved material input
- **THEN** Stage 2 records any supplied nonblocking items, completes scoped validation and the acceptance preview, and returns the stable plan without invoking Update

#### Scenario: Optional advice remains informational
- **WHEN** review returns optional advice whose non-pursuit does not block the plan
- **THEN** Plan Review records the disposition and returns the stable plan

#### Scenario: Review dispositions an actionable finding
- **WHEN** Plan Review verifies a warranted correction
- **THEN** it records the disposition and routes only a qualified Change Update

#### Scenario: Update return requires a new review version
- **WHEN** the correction identity cannot honestly continue the current review version
- **THEN** the next shared-context pre-flight selects isolated Stage 1 from the frozen scope packet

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
- **THEN** it uses its internal Review procedure without invoking Plan Review

## REMOVED Requirements

### Requirement: Direct review uses the shared advisory method

**Reason:** The complete shared method now includes automatic and direct
entry, mode selection, proportional rigor, two stages, correction authority,
and governed-workflow-run convergence rather than a direct-entry-only advisory round.

**Migration:** Plan Review uses the shared `governed-review` contract for every
eligible complete-plan review.
