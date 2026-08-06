## MODIFIED Requirements

### Requirement: Complete-plan updates use one lifecycle-aware wrapper

The Governance Kit SHALL use `change-update` for every authorized edit to an
existing complete OpenSpec plan, regardless of whether execution has begun or
feedback arrives in the same session. Change Update SHALL invoke
`openspec-update-change` and follow its artifact discovery and revision
instructions. It SHALL leave incomplete artifact
creation with Change Initiate and the selected upstream creation workflow,
retain the active parent phase when embedded, edit no implementation, authorize
no delivery, and review or certify no correction.

The qualified correction packet SHALL identify its source review: Plan Review
for a pre-execution complete plan, or Change Review when completed delivery
exposes a plan defect. Every plan mutation SHALL return first to Plan Review.
For a Change Review source, the packet SHALL also preserve the ultimate route
through Change Execute remediation and back to that Change Review after Plan
Review stabilizes the corrected plan.

Every complete-plan mutation SHALL return the governed-workflow-run base,
current unpublished working commit, the implemented finding labels, changed
planning surfaces, directly affected context,
invalidated and preserved claims, limitations, unresolved uncertainty, and
one factual packet containing changed paths, direct effects, affected claims,
evidence and assumptions, limitations, and unresolved uncertainty. It SHALL
amend the scope-clean working commit when safe and hand
the result automatically to Plan Review. When invoked from another lifecycle
review, Change Update SHALL begin only after that predecessor governed workflow
run is finalized, SHALL own one linked `update:` successor run commit, and SHALL
return its final commit and successor link without amending the predecessor.

When a correction changes a delta specification, Change Update SHALL compare
each `MODIFIED` requirement with the current accepted requirement before
checkpointing. It SHALL preserve every still-valid scenario and SHALL use
explicit supported replacement operations when the correction intentionally
supersedes scenarios. Passing strict validation alone SHALL NOT establish
archive applicability when the installed OpenSpec version does not check this
condition.

#### Scenario: Complete pre-execution plan needs correction
- **WHEN** an authorized response requires an existing complete plan to change before execution
- **THEN** Change Update owns the revision and automatically returns its factual scope packet to Plan Review Preflight

#### Scenario: Incomplete plan needs another artifact
- **WHEN** a required Apply-ready artifact is missing or incomplete
- **THEN** the request remains with Change Initiate unless an exact owner override waives that prerequisite for a named path

#### Scenario: Active execution needs a plan correction
- **WHEN** execution is active and an authorized response requires a planning-artifact edit
- **THEN** execution retains parent identity, embeds Change Update, and resumes only after Plan Review returns a stable corrected plan and applicable authority

#### Scenario: Update makes the plan effectively new
- **WHEN** a correction is replacement-level, extensively interacting, or cumulatively unbounded relative to the prior plan baseline
- **THEN** Change Update records invalidated coverage and Plan Review Preflight selects isolated Stage 1

#### Scenario: Delivery needs only implementation alignment
- **WHEN** correction aligns delivery to unchanged protected plan meaning
- **THEN** the correction routes directly to Change Execute without invoking Change Update

#### Scenario: Assessment requires no plan mutation
- **WHEN** qualification recommends no plan change or an implementation-only correction
- **THEN** the owning Stage 2 does not start Change Update or trigger Plan Review

#### Scenario: Update verifies archive-applicable delta coverage
- **WHEN** Change Update changes a `MODIFIED` requirement in a delta specification
- **THEN** it compares that block with the current accepted requirement, preserves every still-valid scenario, and uses explicit supported replacement operations for intentionally superseded scenarios before returning to Plan Review

## ADDED Requirements

### Requirement: Seamless correction proposal and approval

The presiding review workflow's Stage 2 SHALL consolidate the
material input, affected artifacts, delivery consequence, validation, risk,
authority, and governing disposition before it routes Change Update. Change
Update SHALL receive only a qualified correction packet and SHALL NOT repeat
Stage 2 assessment, disposition, or proposal ownership.

Every qualified correction packet SHALL declare exactly one disposition: `Plan only`,
`Implementation only`, `Plan and execute`, or `Plan and remediate`. Every
authorized plan mutation SHALL be reconciled, validated, checkpointed, and
handed automatically to Plan Review before Update stops or execution resumes.
Implementation-only dispositions SHALL leave the adequate plan unchanged and
SHALL NOT trigger Plan Review. A combined authorization MAY cover the named
plan and delivery sequence, but execution SHALL resume only after Plan Review
returns a stable corrected plan and the retained or amended authority remains
applicable. New material scope, risk, external effects, or changed
consequences SHALL require another owner decision.

#### Scenario: Review finds a planning defect
- **WHEN** review finds a coherent defect set that requires approved planning artifacts to change
- **THEN** it obtains one exact Update proposal and the required authority for the declared correction sequence

#### Scenario: Owner approves plan and remediation
- **WHEN** the owner approves the exact combined proposal
- **THEN** Update reconciles planning, Plan Review reviews the correction, and execution performs remediation only after a stable result without a redundant approval

#### Scenario: Owner approves plan and execute
- **WHEN** execution presents an exact plan-and-execute correction and the owner approves it
- **THEN** Update reconciles planning and execution resumes only after automatic Plan Review returns a stable corrected plan

#### Scenario: Owner approves plan only
- **WHEN** the exact proposal declares plan-only and the owner approves it
- **THEN** Update reconciles and validates only the listed planning and support records, automatically hands the checkpoint to Plan Review, and stops after the review returns a stable result

#### Scenario: Incomplete implementation receives plan-only approval
- **WHEN** Apply is unfinished but the owner approves only planning reconciliation
- **THEN** Update leaves implementation unchanged and later execution requires its own applicable authority after Plan Review

#### Scenario: Combined approval amends unfinished execution scope
- **WHEN** an exact required implementation delta is outside retained execution authority and the combined proposal names that amendment
- **THEN** approval covers only the listed planning correction and amended execution scope, with execution gated by stable Plan Review

#### Scenario: Proposal generation finds uncertainty
- **WHEN** material ambiguity, architecture choice, destructive or external effect, or unbounded consequence prevents an exact execution proposal
- **THEN** Update recommends plan-only or requests the material decision rather than implying implementation authority

### Requirement: Update interprets input and intended result

Change Update SHALL verify the target, qualified authority, exact correction
packet, protected-plan boundary, and return route before mutation. Question or
Feedback that has not been assessed and dispositioned by the presiding Stage 2
SHALL return there without mutation. Ambiguous material input
SHALL be clarified by its lifecycle owner.

The correction packet SHALL already classify `no change`, `local correction`,
`plan correction`, `strategic correction`, or `separate outcome` and separately
identify any change to intended result or protected approved-plan meaning. For
an authorized material plan change that
remains one coherent change, Update SHALL reconcile every affected planning,
proof, acceptance, dependency, risk, record, and roadmap-trace surface while
preserving stable labels and unaffected decisions.

A qualified `current-item roadmap update` packet MAY include the explicitly
authorized existing canonical roadmap path and exact current item update in
the same Update run only when
objective, functional outcome, sequence, dependencies, boundaries, status, and
later items remain unchanged. Change Update SHALL edit no noncanonical support
snapshot merely for synchronization. Plan Review SHALL inspect and verify the
bundled roadmap alignment. Any uncertainty or strategic roadmap change SHALL stop and
route to Roadmap Develop before the plan depends on it.

After any plan mutation, Update SHALL return the run base, working commit,
implemented findings, affected-surface set, invalidated and preserved claims,
affected evidence and assumptions, limitations, and unresolved uncertainty
automatically to Plan Review. Preflight alone SHALL classify the returned plan
as bounded, effectively new, or unbounded and select the review scope. A no-change or
implementation-only assessment SHALL NOT start Change Update or create a
checkpoint or review trigger. Plan Review, rather than Update or a separately
invoked arbitrary next action, SHALL determine whether the corrected plan is
stable. Later execution remains separately qualified and may resume only when
the stable plan and applicable authority cover it.

For a post-execution source, Change Update SHALL NOT treat stable Plan Review
as a delivery-review result. Stable Plan Review gates Change Execute
remediation, which then returns automatically to the originating Change Review.

#### Scenario: Feedback identifies an apparent defect
- **WHEN** the owner or a review workflow supplies an observation without a qualified correction packet
- **THEN** Update returns it to Stage 2 for assessment and recommendation before editing planning artifacts

#### Scenario: Direction corrects expression within existing plan meaning
- **WHEN** authorized Direction improves clarity or accuracy without changing protected plan meaning
- **THEN** Update applies the smallest correction and automatically hands its checkpoint to Plan Review

#### Scenario: Direction changes intended result
- **WHEN** owner input changes the intended result while it remains one coherent change and authority covers it
- **THEN** Update reconciles the complete affected planning set and returns the correction automatically to Plan Review before implementation aligns

#### Scenario: Approach changes without changing intended result
- **WHEN** a mechanism change preserves the intended result but changes protected plan meaning or adds an uncovered consequence
- **THEN** Update completes impact reconciliation and obtains the required authority before mutation and automatic Plan Review

#### Scenario: Reliable frame is inherited
- **WHEN** Update receives a complete reliable frame from its lifecycle parent or an exact direct route
- **THEN** it preserves those facts, performs its own gate, and returns every mutation automatically to Plan Review with the exact next-action boundary

#### Scenario: Current-item roadmap update is bundled
- **WHEN** the qualified correction packet proves an exact current-item projection preserves every protected roadmap relationship
- **THEN** Change Update may edit the explicitly authorized roadmap path with the plan and Plan Review verifies both in one review package

#### Scenario: Roadmap alignment is strategic or uncertain
- **WHEN** a proposed roadmap edit may change the objective, outcome, sequence, dependencies, boundaries, status, or later items
- **THEN** Change Update stops without editing the roadmap and routes the strategic correction to Roadmap Develop

### Requirement: Update uses lifecycle-specific records

Before execution, Change Update SHALL use `plan-review.md` to preserve material
human and agent review input, Stage 2 dispositions, authority, owner decisions,
revisions, factual return, validation, and status. Once execution begins,
it SHALL record material feedback and findings in `findings.md` and proof in
`evidence.md`. The governing workflow SHALL write records; advisory inputs SHALL
remain read-only.

#### Scenario: Human feedback changes a pre-execution plan
- **WHEN** Change Update applies a qualified correction derived from human input before execution
- **THEN** it records source, disposition, authority, affected artifacts, factual return, and result in `plan-review.md`

#### Scenario: Agent finding changes a pre-execution plan
- **WHEN** Plan Review routes a bounded correction derived from an agent finding under existing authority
- **THEN** Change Update preserves the finding label and records the separately qualified authority and returned impact

#### Scenario: Plan correction occurs after execution begins
- **WHEN** Change Update is embedded during or after execution
- **THEN** it preserves correction and routing in `findings.md` and revision proof in `evidence.md`

## RENAMED Requirements

- FROM: `### Requirement: Seamless correction proposal and approval`
- TO: `### Requirement: Superseded seamless correction proposal and approval`
- FROM: `### Requirement: Update interprets input and intended result`
- TO: `### Requirement: Superseded update interprets input and intended result`
- FROM: `### Requirement: Update uses lifecycle-specific records`
- TO: `### Requirement: Superseded update uses lifecycle-specific records`

## REMOVED Requirements

### Requirement: Superseded seamless correction proposal and approval

### Requirement: Superseded update interprets input and intended result

### Requirement: Superseded update uses lifecycle-specific records

### Requirement: Update permits one nonrecursive independent-review round

**Reason:** Change Update is a mutation workflow and may not launch or certify
review. Every complete-plan mutation now returns automatically to Plan Review,
whose Preflight selects bounded review without dispatching a reviewer or
isolated Stage 1 for an effectively new plan and applies proportional rigor.

**Migration:** Human or agent input is dispositioned by the active Plan Review
or Change Review wrapper. Change Update applies only an authorized plan
correction and returns the exact facts Preflight needs to classify review
scope.
