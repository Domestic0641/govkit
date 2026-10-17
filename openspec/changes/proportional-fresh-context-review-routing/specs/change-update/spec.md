

## MODIFIED Requirements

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
- **THEN** execution retains parent identity, embeds Change Update, and resumes only after Plan Review returns a stable corrected plan and applicable authority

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
