## MODIFIED Requirements

### Requirement: Execution-approved initiation boundary

The pending plan SHALL NOT authorize implementation until automatic Plan
Review has returned a stable result and the owner invokes `change-execute` for
that current complete unchanged checkpoint or explicitly requests plan-only
approval. Execution invocation SHALL constitute plan-and-execute approval only
after the Plan Review and Change Execute gates pass.

After Change Initiate creates one unpublished governed-workflow-run working
commit and automatically hands off the first complete plan, initiation SHALL
be terminal for that change. Plan Review Stage 2 MAY fold its review record
into that commit when Operations' safety checks permit, but SHALL NOT fold plan
mutation into the Initiation-owned run. Later planning revision SHALL use
`change-update` and return automatically to Plan Review. Passing control from
Plan Review to an authorized same-context correction SHALL NOT by itself
require a new record-only checkpoint. Operations SHALL determine whether
reliance, transfer, recovery, or another safety boundary instead requires a
durable checkpoint; every previously relied-upon identity SHALL remain
immutable. The presiding review owner MAY bounded-review a corrected successor
without resuming an isolated reviewer when Preflight qualifies that mode.

Any authorization covering a sequence through execution SHALL record action
permission separately from whether work may continue immediately in the same
session. A stable plan SHALL stop before execution when continuation is not
explicitly authorized, even if execution permission will otherwise remain
available for a later invocation.

#### Scenario: Owner invokes execution
- **WHEN** the owner invokes execution for a stable Plan-Reviewed, complete, unchanged, dependency-ready plan
- **THEN** execution records approval and proceeds into Apply without a separate routine approval response

#### Scenario: First plan awaits review
- **WHEN** an Apply-ready first plan passes Initiation's completeness and validation gate
- **THEN** Initiation creates the working commit, hands it automatically to Plan Review Preflight, and does not invite execution or implement

#### Scenario: Owner requests plan-only approval
- **WHEN** the owner approves the current stable plan after Plan Review without execution
- **THEN** the applicable planning record checkpoints that decision and stops before Apply

#### Scenario: Unfinished initial planning continues
- **WHEN** artifacts remain incomplete or owner input arrives before the first complete plan exists
- **THEN** Initiation continues the same planning action without invoking Update or Plan Review

#### Scenario: Completed initiation receives later feedback
- **WHEN** the first complete plan exists and a planning artifact needs revision
- **THEN** Initiation refuses re-entry and the applicable review or Update route owns the correction

#### Scenario: Implementation is requested before review stabilizes
- **WHEN** the owner asks to implement a plan that has not reached a stable Plan Review result
- **THEN** the request returns to Plan Review instead of bypassing the gate

#### Scenario: Qualified same-context correction follows initiation
- **WHEN** Plan Review routes an authorized correction in the same qualified context without an identity-bearing transfer
- **THEN** Initiation remains terminal, Update owns the plan edit, and Operations may combine the identified Review record with the correction checkpoint without a procedural record-only predecessor

#### Scenario: Review state needs a durable transfer
- **WHEN** another session or environment must recover the exact review state before Update
- **THEN** Operations preserves the applicable checkpoint and supplies it before transfer without reopening Initiation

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
