## MODIFIED Requirements

### Requirement: Complete-plan updates use one lifecycle-aware wrapper

The Governance Kit SHALL use `change-update` for every authorized edit to an
existing complete OpenSpec plan, regardless of whether execution has begun or
feedback arrives in the same session. It SHALL leave incomplete artifact
creation with Change Initiate and the selected upstream creation workflow,
retain the active parent phase when embedded, edit no implementation, authorize
no delivery, and review or certify no correction.

Every completed update SHALL return the prior plan and review checkpoints,
correction checkpoint, changed planning surfaces, directly affected context,
invalidated and preserved claims, limitations, unresolved uncertainty, and
one justified identity: `bounded episode continuation`, `substantively
recreated result`, or `unbounded - requalification required`. It SHALL hand
the result automatically to Plan Review.

#### Scenario: Complete pre-execution plan needs correction
- **WHEN** an authorized response requires an existing complete plan to change before execution
- **THEN** Change Update owns the revision and automatically returns its correction identity to Plan Review

#### Scenario: Incomplete plan needs another artifact
- **WHEN** a required Apply-ready artifact is missing or incomplete
- **THEN** the request remains with Change Initiate unless an exact owner override waives that prerequisite for a named path

#### Scenario: Active execution needs a plan correction
- **WHEN** execution is active and an authorized response requires a planning-artifact edit
- **THEN** execution retains parent identity, embeds Change Update, and resumes only after Plan Review returns a stable corrected plan and applicable authority

#### Scenario: Update is widespread
- **WHEN** a correction substantively recreates the complete plan
- **THEN** Change Update records that identity and Plan Review starts a fresh independent episode

#### Scenario: Delivery needs only implementation alignment
- **WHEN** correction aligns delivery to unchanged protected plan meaning
- **THEN** the correction routes directly to Change Execute without invoking Change Update

### Requirement: Update uses lifecycle-specific records

Before execution, Change Update SHALL use `plan-review.md` to preserve material
human and agent review input, Stage 2 dispositions, authority, owner decisions,
revisions, correction identity, validation, and status. Once execution begins,
it SHALL record material feedback and findings in `findings.md` and proof in
`evidence.md`. The governing workflow SHALL write records; reviewers SHALL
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
which selects bounded or renewed-independent mode and proportional rigor.

**Migration:** Human or agent input is dispositioned by the active Plan Review
or Change Review wrapper. Change Update applies only an authorized plan
correction and returns an exact correction identity.
