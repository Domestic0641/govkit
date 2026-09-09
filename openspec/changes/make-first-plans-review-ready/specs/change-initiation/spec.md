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

### Requirement: Delivery-only tasks and evidence dependencies
Initiation SHALL map only implementation, required documentation, cleanup,
validation, and evidence work into `tasks.md`. Each tracked checkbox SHALL
represent one coherent delivery unit that can be completed and proved without
leaving a materially independent part unfinished. When independently
executable or provable work would otherwise be hidden, Initiation SHALL split
it into separate tracked tasks or selective OpenSpec subtasks. A parent
checkbox SHALL represent real integration or closure work rather than merely
labeling its children.

Initiation SHALL keep independent review, decisions about findings, human
acceptance, completion, archive, and roadmap changes with the workflows that
perform them rather than presenting them as unfinished Apply work. It SHALL
NOT require hierarchy, a fixed task size or count, or subtasks where one
coherent task remains truthful.

Every proposal SHALL contain an `Evidence and Acceptance Plan` section with
one readable section per full stable numbered label rather than a Markdown
table. Automated evidence sections SHALL use headings such as `Automated
Evidence 1: <claim>`, followed by the planned check and expected result. Human
acceptance sections SHALL use headings such as `Human Acceptance 1:
<owner-visible claim>`, followed by the required observation or decision,
expected result, and timing. A change with no useful hands-on acceptance
action SHALL still list the required human satisfaction decision.

Initiation SHALL add this section from the distributed governance-kit proposal
template fragment while still following the selected upstream schema's
artifact instructions. It SHALL NOT require a fork of the upstream
`spec-driven` schema solely to add this governance section.

The specifications and tasks SHALL support those claims without copying the
lists into a second tracker. Initiation SHALL NOT create a separate
`acceptance.md` or present planned evidence as an observed result. The
execution workflow SHALL create the change's durable `evidence.md`.

The plan SHALL list the implementation files or state it may change. It SHALL
also list the minimum files or state that its evidence relies on when a
concurrent change could invalidate a named validation or acceptance claim.
Before the plan is ready for Apply, it SHALL identify important overlap, the
safe execution order, and the checks that must be repeated if that state
changes.

#### Scenario: Plan separates delivery from lifecycle
- **WHEN** a change requires implementation, independent review, human
  satisfaction, and archive
- **THEN** its tasks end with delivery evidence while the proposal and handoff
  describe later review, acceptance, completion, and archive work without
  adding review or archive checkboxes

#### Scenario: Composite checkbox hides independent work
- **WHEN** parts of one proposed checkbox can be implemented or proved
  independently and completing one part would leave materially distinct work
  unfinished
- **THEN** initiation represents those parts as separate tracked tasks or
  selective subtasks and uses a parent checkbox only for genuine integration
  or closure work

#### Scenario: One task is already coherent
- **WHEN** one delivery action and its proof form a coherent unit without
  materially independent unfinished work
- **THEN** initiation keeps one checkbox without adding ceremonial hierarchy

#### Scenario: Evidence depends on state another action may change
- **WHEN** the primary real-use scenario depends on an active roadmap,
  specification, shared workflow, fixture, or other state another action may
  change
- **THEN** initiation records that dependency and says exactly when the
  affected evidence must be checked again

#### Scenario: Plan identifies machine and human evidence
- **WHEN** a change needs automated validation and owner-visible acceptance
- **THEN** initiation assigns every obligation a full stable `Automated
  Evidence` or `Human Acceptance` numbered label in readable proposal sections
  and leaves actual results for later workflows to record in `evidence.md`

#### Scenario: No separate hands-on action adds value
- **WHEN** a change has no owner-visible behavior that benefits from a
  separate acceptance action
- **THEN** the Human Acceptance list contains the evidence-based satisfaction
  decision instead of being empty or omitted
