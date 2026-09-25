## MODIFIED Requirements

### Requirement: Apply-readiness quality gate
Before freezing or handing off a first plan, Change Initiate SHALL reconcile
the actual schema-reported artifacts rather than relying on artifact existence
or strict validation alone. It SHALL confirm that the proposal, design when
applicable, delta specifications, tasks, documentation plan, evidence plan,
research, roadmap trace, and affected capability set are complete and
internally consistent. It SHALL verify exactly one Documentation Plan in the
canonical design artifact, exactly one Evidence and Acceptance Plan in the
proposal, and sequential full stable Automated Evidence and Human Acceptance
labels.

For every planned delta requirement, Initiation SHALL invoke the canonical
archive-applicability protocol before the first-plan checkpoint. It SHALL
identify the accepted requirement owner and complete scenario set, select
`ADDED`, `MODIFIED`, supported retirement or rename operations, or no delta
from the intended archive effect, preserve every still-valid accepted
scenario, and fail closed when direct comparison and validation disagree.

This pre-review gate SHALL also require strict validation and no unresolved
planning decision. When it passes, Change Initiate SHALL checkpoint the first
complete plan and hand it automatically to Plan Review; it SHALL NOT claim
post-review Apply readiness or invite execution.

After Plan Review returns a stable result and before the plan can be presented
for separate execution approval, the planning workflow SHALL confirm that
independent review is complete, findings have governing dispositions, every
planning-stage owner decision is resolved, and the exact current checkpoint
and limitations are recorded. Neither gate SHALL begin implementation.


Initiation SHALL reconcile material planned behavior to relevant accepted owners as well as each proposed delta to its accepted owner. An affected owner missing from the delta set without a supported unchanged-compatible conclusion SHALL leave the first plan incomplete.

#### Scenario: First complete plan passes
- **WHEN** every schema-reported artifact and required governance object is
  reconciled, each planned delta operation preserves its intended accepted-spec
  effect, strict validation passes, and no planning decision remains
- **THEN** Change Initiate checkpoints the complete first plan and hands it
  automatically to Plan Review without inviting execution

#### Scenario: Reviewed plan reaches the execution-approval boundary
- **WHEN** Plan Review returns a stable plan whose findings are dispositioned,
  planning-stage owner decisions are resolved, and current checkpoint and
  limitations are recorded
- **THEN** the planning workflow may return the unchanged Apply-ready plan for
  separate execution approval without beginning implementation

#### Scenario: Required planning object is misplaced
- **WHEN** the required Documentation Plan or Evidence and Acceptance Plan is
  missing, duplicated, unreadable, placed outside its canonical artifact, or
  uses non-stable shorthand labels
- **THEN** Change Initiate leaves the first plan incomplete and corrects the
  schema-reported artifacts before checkpointing or review handoff

#### Scenario: Delta operation conflicts with accepted ownership
- **WHEN** a planned delta operation does not match its accepted requirement
  owner, complete scenario set, or intended archive effect
- **THEN** Change Initiate corrects the delta before checkpointing and does not
  treat strict validator success as semantic proof

#### Scenario: Owner correction follows completion
- **WHEN** owner feedback requires a planning-artifact edit after the first complete plan exists
- **THEN** Change Initiate composes Change Update and re-evaluates readiness from the corrected checkpoint without directly editing the artifacts

#### Scenario: Evidence resolves a possible decision
- **WHEN** repository evidence, applicable standards, and accepted owner decisions determine one response
- **THEN** the workflow records the resolution and does not request redundant human judgment

#### Scenario: Important decision remains
- **WHEN** more than one credible response remains and the choice materially changes a consequential boundary
- **THEN** the workflow presents the exact decision, options, consequences, evidence, recommendation, and blocked effect before readiness

#### Scenario: Wrapper behavior exists upstream
- **WHEN** the selected upstream workflow already owns an artifact or exploration mechanic
- **THEN** Initiation follows that workflow and adds only Governance Kit qualification, authority, standards, review, validation, checkpoint, and handoff behavior

#### Scenario: First plan omits a materially affected accepted owner
- **WHEN** all listed deltas are valid but planned behavior affects an unrepresented accepted requirement
- **THEN** Initiation identifies the owner and withholds the first-plan checkpoint and Plan Review handoff
