## MODIFIED Requirements

### Requirement: Explicit multi-phase approval
Planning-correction authority and execution authority SHALL remain distinct,
but the owner MAY grant them together through one exact declared sequence.
Execution or review MAY automatically invoke read-only `change-update`
qualification and proposal generation to consolidate exceptional execution
discoveries or review findings without entering a state-changing subordinate
Update workflow. That proposal step SHALL NOT edit planning or implementation
and SHALL NOT itself grant delivery authority.

A proposal spanning planning reconciliation and implementation or remediation
SHALL declare its disposition, name every affected surface and material
consequence, define validation and return behavior, and state whether it
retains an existing execution phase or authorizes a bounded transition. The
owner SHALL receive one consolidated approval request rather than being
required to invoke each internal workflow manually.

Approval SHALL authorize the complete declared sequence without another
routine handoff after planning reconciliation. The action SHALL continue until
the sequence completes or a canonical stop arises. It SHALL NOT infer
state-changing authority from automatic proposal generation, skill invocation,
repository state, or an unfinished phase; expand beyond the approved sequence;
treat remediation as independent review; or suppress a new decision when
planning validation, scope, risk, permissions, destructive or external
effects, or another material consequence changes.

#### Scenario: Material learning automatically produces a correction proposal
- **WHEN** an exceptional execution discovery or review finding may require planning changes
- **THEN** it may use Update's read-only qualification to produce one exact proposal without editing planning or requiring a separate Update command

#### Scenario: One approval covers planning and execution
- **WHEN** an exact proposal declares plan-and-execute disposition and the owner approves it
- **THEN** the action reconciles and validates planning and continues through the listed implementation and evidence without a redundant approval

#### Scenario: One approval covers planning and remediation
- **WHEN** an exact review proposal declares plan-and-remediate disposition and the owner approves it
- **THEN** the action reconciles planning, continues through bounded remediation and validation, and returns for independent review without a redundant approval

#### Scenario: Approval covers planning only
- **WHEN** the proposal declares plan-only disposition or the owner narrows approval to planning
- **THEN** the action stops after planning reconciliation and validation without editing implementation

#### Scenario: Combined sequence changes materially
- **WHEN** reconciliation reveals material scope, risk, validation, permission, destructive, or external-effect consequences outside the approved sequence
- **THEN** the action leaves the new consequence unapplied and returns for another owner decision

### Requirement: Governed actions run to a canonical stop
The governance contract SHALL require an approved governed-skill phase to
continue through its complete approved scope. Every handoff SHALL state
`**Control returned because:**` with exactly one category—`Complete`,
`Approval required`, or `Blocked`—and a concrete reason. Completing only some
tasks or pausing for convenience SHALL NOT be a stopping condition.

`Approval required` SHALL mean that a named owner permission or material
decision is the remaining condition for progress. `Blocked` SHALL mean that a
concrete safety, access, external-state, or inseparable-work condition prevents
progress and no safe action within current authority can resolve it. A
material planning correction SHALL be analyzed into an exact proposal before
handoff when possible and SHALL then use `Approval required`; a blocker is not
made valid by calling it approved.

The handoff SHALL report completed results, artifacts and visible support
records, validation and real-use evidence, project-owned changed paths,
unresolved decisions, acceptance status, checkpoint state, and exactly one
recommended next governed phase with the authority it requires. It SHALL end
with one Markdown thematic break, then the canonical state fields and
control-return line. The divider SHALL visually separate the footer from the
preceding outcome, action request, or acceptance observation without changing
the footer fields or semantics. A phase-specific skill SHALL define its own
stop boundary but SHALL reference this shared contract rather than duplicate
it.

#### Scenario: Work remains within the approved action
- **WHEN** incomplete approved tasks remain and no canonical stop applies
- **THEN** the agent continues rather than stopping after an arbitrary subset or transitioning to a different governed action

#### Scenario: Authorized action is complete
- **WHEN** the full approved scope is finished and no in-scope work remains
- **THEN** the handoff states `Complete` and identifies the completed action

#### Scenario: Further progress needs owner authority
- **WHEN** a specific owner approval or material decision would permit progress
- **THEN** the handoff states `Approval required` and identifies that exact approval or decision

#### Scenario: Progress is genuinely blocked
- **WHEN** safety, inaccessible required state, unavailable external state, or inseparable overlapping work prevents any safe in-scope progress
- **THEN** the handoff states `Blocked` and identifies the concrete condition and attempted safe alternatives

#### Scenario: Plan requires a material revision
- **WHEN** learning shows that approved planning artifacts must change materially
- **THEN** the action produces the exact applicable correction proposal and returns `Approval required` before changing planning or unapproved implementation

#### Scenario: Footer follows an owner action
- **WHEN** a final response presents an outcome, approval request, or acceptance observation before its governance metadata
- **THEN** one Markdown thematic break separates that content from the canonical state block and control-return line

## ADDED Requirements

### Requirement: Canonical change-lifecycle phase names
Governed change-lifecycle state declarations SHALL use `planning`, `update`,
`execution`, `review`, and `completion`, matching the focused wrapper skill
purposes. `Apply` SHALL name the composed upstream OpenSpec mechanism, not a
governed phase. When Update is invoked within execution or review, the parent
phase SHALL remain the reported governing phase.

#### Scenario: Standalone wrapper enters its phase
- **WHEN** a focused change wrapper enters formal state-changing work
- **THEN** its state declaration uses the corresponding canonical phase name

#### Scenario: Update is embedded in another wrapper
- **WHEN** execution or review invokes Update as an approved subordinate correction
- **THEN** the state declaration continues to report `execution` or `review` respectively

### Requirement: Upstream workflow composition and non-duplication
Toolkit workflows that wrap or extend OpenSpec SHALL inspect the current
applicable upstream skills, CLI instructions, artifacts, and primary
documentation during planning. They SHALL maintain an explicit responsibility
map that distinguishes:

- behavior delegated to upstream unchanged;
- the smallest governance-specific behavior added by the kit;
- any upstream gap that prevents the approved outcome; and
- every proposed custom implementation of behavior adjacent to an upstream
  workflow.

During implementation, a wrapper SHALL invoke, reference, or compose upstream
artifact discovery, generation, task progress and execution, verification,
specification synchronization, archive, and other lifecycle functionality when
upstream already satisfies the requirement. It SHALL NOT copy or create a
competing implementation merely for convenience, customization, or apparent
control.

Custom duplication SHALL require an evidenced upstream gap, the rejected
composition alternatives, the smallest necessary duplicated surface, its
maintenance and divergence risk, focused validation, a reconsideration
trigger, and explicit owner approval in the plan. Review SHALL compare the
result against the responsibility map and applicable upstream version, identify
unapproved overlap, and require removal or an approved correction. An upstream
version change that can close a recorded gap SHALL trigger reassessment.

This behavioral rule SHALL complement, not duplicate, the documentation
standard's canonical instruction-ownership rule.

#### Scenario: Upstream already owns the function
- **WHEN** a planned wrapper function is provided by current applicable OpenSpec behavior
- **THEN** the wrapper delegates that function and implements only its approved governance-specific delta

#### Scenario: Composition exposes a genuine gap
- **WHEN** upstream behavior cannot satisfy a required governed outcome through configuration, invocation, or composition
- **THEN** the plan records and obtains approval for the smallest evidenced exception before custom implementation

#### Scenario: Implementation duplicates upstream behavior
- **WHEN** review finds copied or competing upstream mechanics without an approved gap exception
- **THEN** the duplication is an actionable finding and the implementation is simplified to composition or routed through an exact planning correction

#### Scenario: Upstream closes an approved gap
- **WHEN** a later applicable OpenSpec version supplies behavior previously implemented under an exception
- **THEN** planning reassesses and removes the custom path when migration is safe and proportionate
