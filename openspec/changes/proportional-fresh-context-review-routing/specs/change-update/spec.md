

## MODIFIED Requirements

### Requirement: Seamless correction proposal and approval
The presiding review workflow's Stage 2 SHALL consolidate the material input,
affected artifacts, delivery consequence, validation, risk, authority, and
governing disposition before it routes Change Update. Change Update SHALL
receive only a qualified correction packet and SHALL NOT repeat Stage 2
assessment, disposition, or proposal ownership.

#### Scenario: Review finds a planning defect
- **WHEN** review finds a coherent defect set that requires approved planning artifacts to change
- **THEN** it obtains one exact Update proposal and the required authority for the declared correction sequence

#### Scenario: Owner approves plan and remediation
- **WHEN** the owner approves the exact combined proposal
- **THEN** Update reconciles planning, Plan Review reviews the correction, and execution performs remediation only after a stable result without a redundant approval

#### Scenario: Owner approves plan and execute
- **WHEN** a fresh planning session presents an exact plan-and-execute correction for a problem found during execution and the owner approves it
- **THEN** Update reconciles planning in that session and a new Execute context resumes only after Plan Review returns a stable corrected plan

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

### Requirement: Existing approval covers plan updates required by a correction
Update SHALL distinguish an important new planning decision from edits that
make the plan accurately describe an already authorized correction. Update SHALL make those accuracy edits without a new approval stop, only in the Plan Review or Change Review session whose Stage 2 confirmed the correction, and SHALL return to that review. Execute SHALL NOT invoke Update; it records a method difference in evidence instead.

#### Scenario: Existing approval covers an accuracy update
- **WHEN** an authorized correction makes one or more planning artifacts
  inaccurate but does not change the approved result or add an important
  effect or risk
- **THEN** Update corrects and validates the affected artifacts in that review session, then returns to the review without another confirmation

#### Scenario: Consistent planning requires a new decision
- **WHEN** keeping the plan accurate would require an important effect or risk
  that was not approved
- **THEN** Update leaves that change unapplied and requests or routes the new
  decision

#### Scenario: Review discovers a missing acceptance claim
- **WHEN** review identifies a material owner-visible claim that the approved
  Evidence and Acceptance Plan omitted
- **THEN** Update adds and validates the claim with the next full stable Human
  Acceptance label under the applicable correction approval rather than
  letting review add it silently

#### Scenario: Correction preserves a feedback label
- **WHEN** Update revises planning because of a durable Feedback Item or Review
  Finding
- **THEN** every affected task and expected evidence entry refers to that
  unchanged full label

### Requirement: Implement-now feedback reconciliation
Update SHALL reconcile planning only for feedback items whose required
correction makes the approved plan materially inaccurate when the owner chooses immediate implementation of post-execution feedback. It SHALL run in the Change Review session whose Stage 2 confirmed the correction. It SHALL preserve
the full stable `Feedback Item` or `Review Finding` label, affected artifacts,
implementation consequence, validation, acceptance impact, and evidence
relationship.

#### Scenario: Implement-now requires planning changes
- **WHEN** an authorized Feedback Item requires an outcome-preserving
  correction that makes the plan materially inaccurate
- **THEN** Update in the Change Review session reconciles the affected planning set and preserves the full label, and the review launches a new Execute context for the remediation

#### Scenario: Implement-now needs no planning change
- **WHEN** the approved plan already describes the result required by the
  Feedback Item
- **THEN** Update is not invoked and execution performs direct remediation

#### Scenario: Feedback does not decide an important consequence
- **WHEN** accurate planning would require an important result or risk not
  resolved by the owner's feedback and implement-now choice
- **THEN** Update leaves it unapplied and requests the exact missing decision

### Requirement: Update stays subordinate during implement-now remediation
Update SHALL remain subordinate to the review that routed the remediation. It SHALL NOT ask the
owner to choose internal wrapper mechanics after implement-now is selected. It
SHALL request another owner decision only when the feedback does not resolve
an important result, scope, architecture, behavior, permission, risk,
destructive effect, or external effect.

#### Scenario: Feedback does not decide an important consequence
- **WHEN** accurate planning would require an important result or risk not
  resolved by the owner's feedback and implement-now choice
- **THEN** Update leaves it unapplied and requests the exact missing decision

#### Scenario: Implement-now needs no planning change
- **WHEN** the approved plan already describes the result required by the
  Feedback Item
- **THEN** Update is not invoked and execution performs direct remediation

### Requirement: Correction packets identify their source review and return route
The qualified correction packet SHALL identify its source review: Plan Review
for a pre-execution complete plan, or Change Review when completed delivery
exposes a plan defect. Every plan mutation SHALL return first to Plan Review.
For a Change Review source, the packet SHALL also preserve the onward route to a new Execute context after Plan Review stabilizes the corrected plan; that context's Preflight places the re-review by the chart, and no session returns to the source review.

#### Scenario: Complete pre-execution plan needs correction
- **WHEN** an authorized response requires an existing complete plan to change before execution
- **THEN** Change Update owns the revision and automatically returns its factual scope packet to Plan Review Preflight

#### Scenario: Active execution needs a plan correction
- **WHEN** execution is active and an authorized response requires a planning-artifact edit
- **THEN** execution leaves the plan unchanged and launches one fresh planning session; a new Execute context resumes only after Plan Review returns a stable corrected plan and applicable authority


### Requirement: Complete-plan updates use one lifecycle-aware wrapper
The Governance Kit SHALL use `change-update` for every authorized edit to an
existing complete OpenSpec plan, regardless of whether execution has begun or
feedback arrives in the same session. Change Update SHALL invoke
`openspec-update-change` and follow its artifact discovery and revision
instructions.

#### Scenario: Complete pre-execution plan needs correction
- **WHEN** an authorized response requires an existing complete plan to change before execution
- **THEN** Change Update owns the revision and automatically returns its factual scope packet to Plan Review Preflight

#### Scenario: Incomplete plan needs another artifact
- **WHEN** a required Apply-ready artifact is missing or incomplete
- **THEN** the request remains with Change Initiate unless an exact owner override waives that prerequisite for a named path

#### Scenario: Active execution needs a plan correction
- **WHEN** execution is active and an authorized response requires a planning-artifact edit
- **THEN** execution leaves the plan unchanged and launches one fresh planning session; a new Execute context resumes only after Plan Review returns a stable corrected plan and applicable authority

#### Scenario: Update makes the plan effectively new
- **WHEN** a correction is replacement-level, extensively interacting, or cumulatively unbounded relative to the prior plan baseline
- **THEN** Change Update records invalidated coverage and Plan Review Preflight, run in the producing session, places the review by the chart

#### Scenario: Delivery needs only implementation alignment
- **WHEN** correction aligns delivery to unchanged protected plan meaning
- **THEN** the correction routes directly to Change Execute without invoking Change Update

#### Scenario: Assessment requires no plan mutation
- **WHEN** qualification recommends no plan change or an implementation-only correction
- **THEN** the owning Stage 2 does not start Change Update or trigger Plan Review

#### Scenario: Update verifies archive-applicable delta coverage
- **WHEN** Change Update changes a `MODIFIED` requirement in a delta specification
- **THEN** it applies Operations' canonical archive-applicability protocol before checkpointing and returns the result to Plan Review

#### Scenario: Same-context review correction carries an authorized record
- **WHEN** an already-authorized correction arrives in the same qualified context with only identified Review-owned record changes
- **THEN** Update verifies their provenance, ownership, and combined checkpoint scope, edits only its planning surfaces, and commits the corrected review target without a procedural record-only checkpoint

#### Scenario: Durable transfer requires a recoverable predecessor
- **WHEN** another session or environment needs the exact intermediate review state
- **THEN** Operations preserves and supplies the applicable checkpoint before transfer and Update does not bypass that boundary by combining unqualified changes

### Requirement: Complete-plan mutations return one factual scope packet
Every complete-plan mutation SHALL return the governed-workflow-run base,
current unpublished working commit, implemented finding labels, changed
planning surfaces, directly affected context, invalidated and preserved
claims, limitations, unresolved uncertainty, and one factual packet containing
changed paths, direct effects, affected claims, evidence and assumptions,
limitations, and unresolved uncertainty.

#### Scenario: Complete pre-execution plan needs correction
- **WHEN** an authorized response requires an existing complete plan to change before execution
- **THEN** Change Update owns the revision and automatically returns its factual scope packet to Plan Review Preflight

#### Scenario: Update makes the plan effectively new
- **WHEN** a correction is replacement-level, extensively interacting, or cumulatively unbounded relative to the prior plan baseline
- **THEN** Change Update records invalidated coverage and Plan Review Preflight, run in the producing session, places the review by the chart

## ADDED Requirements

### Requirement: Post-execution plan corrections continue through a new Execute context
For a post-execution source, Change Update SHALL NOT treat stable Plan Review as a delivery-review result. Stable Plan Review SHALL gate a new Execute context for the remediation. That context's Change Review Preflight SHALL place the re-review by the chart, and no session SHALL return to the originating Change Review.

#### Scenario: Change Review exposes a plan defect
- **WHEN** Change Update corrects a plan defect exposed by Change Review
- **THEN** stable Plan Review is not treated as a delivery-review result, and a new Execute context performs the remediation and places its re-review by the chart

## REMOVED Requirements

### Requirement: Post-execution plan corrections return through Execute to the originating Change Review
**Reason**: Sessions never return to an earlier session.
**Migration**: Use *Post-execution plan corrections continue through a new Execute context*.
