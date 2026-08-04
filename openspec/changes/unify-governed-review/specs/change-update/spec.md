## MODIFIED Requirements

### Requirement: Complete-plan updates use one lifecycle-aware wrapper

The Governance Kit SHALL use `change-update` for every authorized edit to an
existing complete OpenSpec plan, regardless of whether execution has begun or
feedback arrives in the same session. It SHALL leave incomplete artifact
creation with Change Initiate and the selected upstream creation workflow,
retain the active parent phase when embedded, edit no implementation, authorize
no delivery, and review or certify no correction.

Every complete-plan mutation SHALL return the episode base, current unpublished
provisional tree, changed planning surfaces, directly affected context,
invalidated and preserved claims, limitations, unresolved uncertainty, and
one justified identity: `bounded episode continuation`, `new-session fresh
renewal required`, or `unbounded - requalification required`. It SHALL amend
the scope-clean provisional plan-episode tip when safe and hand
the result automatically to Plan Review. When invoked from another lifecycle
review, Change Update SHALL begin only after that predecessor episode is
finalized, SHALL own one linked `update:` successor episode commit, and SHALL
return its final commit and successor link without amending the predecessor.

#### Scenario: Complete pre-execution plan needs correction
- **WHEN** an authorized response requires an existing complete plan to change before execution
- **THEN** Change Update owns the revision and automatically returns its correction identity to Plan Review

#### Scenario: Incomplete plan needs another artifact
- **WHEN** a required Apply-ready artifact is missing or incomplete
- **THEN** the request remains with Change Initiate unless an exact owner override waives that prerequisite for a named path

#### Scenario: Active execution needs a plan correction
- **WHEN** execution is active and an authorized response requires a planning-artifact edit
- **THEN** execution retains parent identity, embeds Change Update, and resumes only after Plan Review returns a stable corrected plan and applicable authority

#### Scenario: Update creates a new target generation during review
- **WHEN** a correction during active fresh Plan Review changes a generation criterion enough to invalidate prior judgment
- **THEN** Change Update records new-session fresh renewal and Plan Review stops with a frozen successor packet

#### Scenario: Delivery needs only implementation alignment
- **WHEN** correction aligns delivery to unchanged protected plan meaning
- **THEN** the correction routes directly to Change Execute without invoking Change Update

#### Scenario: Assessment requires no plan mutation
- **WHEN** qualification recommends no plan change or an implementation-only correction
- **THEN** Change Update returns that recommendation without inventing a correction checkpoint or triggering Plan Review

### Requirement: Seamless correction proposal and approval

The governance workflow SHALL permit execution or review to invoke Update's
read-only qualification and proposal generation without a separate owner
command when an exceptional execution discovery or review finding may require
planning changes. This proposal step SHALL consolidate the material input,
affected artifacts, delivery consequence, validation, risk, authority, and
recommended disposition without mutating planning or implementation.

Every proposal SHALL declare exactly one disposition: `Plan only`,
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

Change Update SHALL apply the shared Question, Feedback, Direction, protected-
plan, and impact-reconciliation rules. A Question SHALL remain read-only.
Feedback SHALL receive assessment and a governing recommendation before
mutation. Clear Direction SHALL authorize only its smallest qualified result.
Ambiguous material input SHALL be clarified.

The governing agent SHALL classify a requested correction as no change, a
within-plan correction, a material plan change, a strategic change, or an
independent outcome and separately identify any change to intended result or
protected approved-plan meaning. For an authorized material plan change that
remains one coherent change, Update SHALL reconcile every affected planning,
proof, acceptance, dependency, risk, record, and roadmap-trace surface while
preserving stable labels and unaffected decisions.

After any plan mutation, Update SHALL return the episode base, provisional
tree, affected-surface set, invalidated and preserved claims, and exact
correction identity automatically to Plan Review. A no-change or
implementation-only assessment SHALL return its recommendation without a
checkpoint or review trigger. Plan Review, rather than Update or a separately
invoked arbitrary next action, SHALL determine whether the corrected plan is
stable. Later execution remains separately qualified and may resume only when
the stable plan and applicable authority cover it.

#### Scenario: Feedback identifies an apparent defect
- **WHEN** the owner or a review workflow supplies an observation without directing correction
- **THEN** Update assesses the affected surfaces read-only and recommends no change or one exact correction before editing planning artifacts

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

### Requirement: Update uses lifecycle-specific records

Before execution, Change Update SHALL use `plan-review.md` to preserve material
human and agent review input, Stage 2 dispositions, authority, owner decisions,
revisions, correction identity, validation, and status. Once execution begins,
it SHALL record material feedback and findings in `findings.md` and proof in
`evidence.md`. The governing workflow SHALL write records; advisory inputs SHALL
remain read-only.

#### Scenario: Human feedback changes a pre-execution plan
- **WHEN** Change Update applies a qualified correction derived from human input before execution
- **THEN** it records source, disposition, authority, affected artifacts, correction identity, and result in `plan-review.md`

#### Scenario: Agent finding changes a pre-execution plan
- **WHEN** Plan Review routes a bounded correction derived from an agent finding under existing authority
- **THEN** Change Update preserves the finding label and records the separately qualified authority and returned impact

#### Scenario: Plan correction occurs after execution begins
- **WHEN** Change Update is embedded during or after execution
- **THEN** it preserves correction and routing in `findings.md` and revision proof in `evidence.md`

## REMOVED Requirements

### Requirement: Update permits one nonrecursive independent-review round

**Reason:** Change Update is a mutation workflow and may not launch or certify
review. Every complete-plan mutation now returns automatically to Plan Review,
whose presiding main agent selects bounded review without dispatching a
reviewer or stops with a new-session renewal
packet and applies proportional rigor.

**Migration:** Human or agent input is dispositioned by the active Plan Review
or Change Review wrapper. Change Update applies only an authorized plan
correction and returns an exact correction identity.
