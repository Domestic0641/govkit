## MODIFIED Requirements

### Requirement: Complete-plan updates use one lifecycle-aware wrapper

The Governance Kit SHALL use `change-update` for every authorized edit to an
existing complete OpenSpec plan, regardless of whether execution has begun or
whether feedback arrives in the same session. It SHALL leave incomplete
artifact creation with `change-initiate` and its selected upstream creation
workflow. It SHALL retain the active parent phase when embedded, SHALL NOT edit
implementation or authorize delivery, and SHALL NOT review or certify its own
correction.

Every correction SHALL return an exact checkpoint, changed planning surfaces,
affected-surface set, invalidated review and evidence claims, and limitations.
When the plan already has a review checkpoint, the result SHALL return to
bounded Plan Review. Without a prior review checkpoint, it SHALL return to the
initial Plan Review gate.

#### Scenario: Complete pre-execution plan needs correction
- **WHEN** Plan Review dispositions and authorizes an edit to an existing complete plan before execution
- **THEN** Change Update owns the planning revision and returns its exact correction identity to the applicable Plan Review path without beginning execution

#### Scenario: Incomplete plan needs another artifact
- **WHEN** a required Apply-ready planning artifact is missing or incomplete
- **THEN** the request remains with Change Initiate and its upstream artifact-creation workflow rather than entering Change Update

#### Scenario: Active execution needs a plan correction
- **WHEN** execution is active and an authorized response requires a planning-artifact edit
- **THEN** execution retains parent-phase identity, embeds Change Update, and resumes only after Plan Review returns a stable corrected plan and authority covers remaining delivery

#### Scenario: Completed delivery needs a plan correction
- **WHEN** Change Review dispositions remediation that requires an existing planning artifact to change
- **THEN** Change Update returns the correction to initial Plan Review when no applicable plan-review checkpoint exists or bounded Plan Review when one does before any Change Execute remediation resumes

#### Scenario: Delivery needs only implementation alignment
- **WHEN** an execution correction aligns delivery to the unchanged approved plan
- **THEN** the correction routes directly to Change Execute without invoking Change Update

### Requirement: Update uses lifecycle-specific records

Before execution, Change Update SHALL use `plan-review.md` to record material
human feedback, supplied independent-review output, governing dispositions,
owner decisions, revisions, correction checkpoint, affected-surface set,
validation, and return status. Once execution begins, it SHALL record material
feedback and findings in `findings.md`, proof in `evidence.md`, and the exact
plan-correction identity needed by initial or bounded Plan Review. The
governing workflow SHALL write these records; an independent reviewer SHALL
remain read-only.

#### Scenario: Human feedback changes a pre-execution plan
- **WHEN** Plan Review routes authorized human feedback to Change Update before execution
- **THEN** Update records the input, disposition, decision, changed artifacts, correction checkpoint, impact set, and Plan Review return in `plan-review.md`

#### Scenario: Plan correction occurs during or after execution
- **WHEN** Change Update is embedded after execution has begun
- **THEN** it preserves the correction and routing in `findings.md`, records revision and validation proof in `evidence.md`, and returns the exact correction identity to Plan Review

## REMOVED Requirements

### Requirement: Update permits one nonrecursive independent-review round

**Reason:** Change Update is a mutation workflow and may not select or launch a
reviewer or certify its own correction under the unified review architecture.

**Migration:** Material owner feedback about a complete plan is dispositioned
by Plan Review. Initial independent review runs only in Plan Review, and every
returned post-review Update receives bounded non-independent Plan Review.
