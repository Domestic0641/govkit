## ADDED Requirements

### Requirement: Execution-approved initiation boundary

The pending plan SHALL NOT authorize implementation until automatic Plan
Review has returned a stable result and the owner invokes `change-execute` for
that current complete unchanged checkpoint or explicitly requests plan-only
approval. Execution invocation SHALL constitute plan-and-execute approval only
after the Plan Review and Change Execute gates pass.

After Change Initiate creates one unpublished governed-workflow-run working commit and
automatically hands off the first complete plan, initiation SHALL be terminal
for that change. Plan Review Stage 2 MAY fold its review record
into that commit and finalize one durable commit, but SHALL NOT fold any plan
mutation into the Initiation-owned run. If Plan Review routes Change Update, it
SHALL first finalize the Initiation-owned
predecessor run; Change Update SHALL open a linked `update:` successor run, and the
presiding review owner MAY bounded-review that successor without
resuming the isolated reviewer. Later planning
revision SHALL use `change-update` and return automatically to Plan Review.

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

### Requirement: Proportional independent change-plan review

Change Initiate SHALL identify the first complete Apply-ready plan, freeze its
run base, working tree, roadmap trace, and scope-packet dependencies, and automatically hand it
to Plan Review. Plan Review SHALL always select isolated read-only Stage 1 for
that first plan and SHALL select proportional rigor from scope, risk,
complexity, uncertainty, reversibility, invalidated claims, and credible
alternative value.

Initiation SHALL NOT classify review as `required`, `recommended`, or `not
needed`, select a reviewer, disposition findings, or correct the plan after
handoff.

#### Scenario: Consequential first plan is complete
- **WHEN** a complete plan contains consequential architecture, permission, data, public, external, migration, operational, dependency, risk, proof, or acceptance decisions
- **THEN** Initiation freezes it and Plan Review selects appropriately deep isolated first-plan review

#### Scenario: Simple first plan is complete
- **WHEN** a plan is simple, reversible, established-pattern, and directly provable
- **THEN** it still receives isolated first-plan Stage 1 while proportional rigor may remain at Verification

#### Scenario: Size alone does not determine rigor
- **WHEN** a first plan is long or has many tasks but little consequential uncertainty
- **THEN** Plan Review does not select review rigor solely from those counts

### Requirement: Initiation creates the first complete plan and delegates later edits

Change Initiate SHALL explicitly select and follow the applicable installed
upstream planning workflow: `openspec-explore` for required pre-authoring
exploration; `openspec-propose` by default for a new one-pass complete plan;
`openspec-continue-change` for an existing incomplete artifact set;
or item-by-item `openspec-new-change` followed by
`openspec-continue-change` only when the owner explicitly requests that route
or confirms it after the agent explains why material uncertainty makes
intermediate artifact review useful. Those upstream
workflows SHALL own their artifact mechanics. Initiation SHALL own target qualification, initial planning
authority, standards, validation, freeze, working commit, and handoff, but SHALL
NOT own or perform independent review. Once the first complete plan exists,
Initiation SHALL automatically hand its frozen provisional tree to Plan Review
and become terminal for that change. Any later planning-artifact edit SHALL
use Change Update, including feedback received in the same session.

#### Scenario: Initial artifacts do not exist
- **WHEN** the authorized change lacks its first complete Apply-ready plan
- **THEN** Initiation uses `openspec-propose` unless the owner has explicitly requested or confirmed item-by-item New plus Continue and remains responsible through first-plan completion and checkpoint

#### Scenario: Ambiguity may benefit from intermediate owner review
- **WHEN** material uncertainty makes review of one artifact useful before later artifacts are created
- **THEN** Initiation explains why, asks the owner to confirm item-by-item planning, and uses Propose if that exceptional route is not confirmed

#### Scenario: Human feedback arrives after completion
- **WHEN** a complete Apply-ready plan exists and the owner supplies feedback or correction direction before execution
- **THEN** the input enters Plan Review Stage 2 directly and any authorized planning-artifact edit uses Change Update before returning automatically to Plan Review

#### Scenario: First plan becomes complete
- **WHEN** the first complete Apply-ready plan passes Initiation's validation gate
- **THEN** Initiation freezes it in the working commit and hands it automatically to Plan Review Preflight; Preflight owns mode selection and must select isolated Stage 1 for that first-plan identity

### Requirement: Initiation preserves the governed frame and protected plan meaning

Change Initiation SHALL remain the planning owner while the first complete
Apply-ready plan is incomplete. It SHALL preserve related Questions and
Feedback in that frame, use its selected upstream artifact-creation workflow
for authorized planning input, and SHALL NOT redirect incomplete-plan
Feedback to Plan Review or Change Update.

While that frame remains reliable, Initiation SHALL handle related read-only
input and continue already-authorized planning without rereading full
Governance. It SHALL reconcile consequential planning input across every
affected requirement, decision, task, documentation action, evidence and
acceptance claim, dependency, risk, and roadmap trace before mutation. After
Initiation checkpoints the complete plan, Plan Review SHALL inherit the
reliable target, roadmap relationship, protected plan meaning, authority
evidence, dependencies, and checkpoint and run its own exact gate. Initiation
SHALL NOT review the plan, invoke execution, or treat its footer as review or
execution authority.

#### Scenario: Question arrives while the plan is incomplete
- **WHEN** the owner asks a related Question before every Apply-required artifact is complete
- **THEN** Initiation answers read-only, preserves the planning frame, and continues authorized planning when work remains

#### Scenario: Feedback arrives while the plan is incomplete
- **WHEN** the owner supplies Feedback about an incomplete first plan
- **THEN** Initiation assesses it as planning input and applies only an authorized correction without invoking Plan Review or Change Update

#### Scenario: Planning direction changes a settled mechanism
- **WHEN** Direction during Initiation replaces a settled mechanism already recorded in the incomplete plan
- **THEN** Initiation reconciles all affected planning surfaces and obtains any missing decision before changing the artifacts

#### Scenario: First complete plan reaches its gate
- **WHEN** every Apply-required artifact is complete, coherent, and strictly valid
- **THEN** Initiation checkpoints and freezes the plan and automatically hands it to Plan Review, which owns isolated first-plan Stage 1, Stage 2, and stability

#### Scenario: Execution is requested after stable review
- **WHEN** Plan Review has returned a stable unchanged plan and the owner invokes Change Execute
- **THEN** Execute inherits the reliable frame and runs its own eligibility, authority, overlap, and safety gate

## RENAMED Requirements

- FROM: `### Requirement: Execution-approved initiation boundary`
- TO: `### Requirement: Superseded execution-approved initiation boundary`
- FROM: `### Requirement: Proportional independent change-plan review`
- TO: `### Requirement: Superseded proportional independent change-plan review`
- FROM: `### Requirement: Initiation creates the first complete plan and delegates later edits`
- TO: `### Requirement: Superseded initiation creates the first complete plan and delegates later edits`
- FROM: `### Requirement: Initiation preserves the governed frame and protected plan meaning`
- TO: `### Requirement: Superseded initiation preserves the governed frame and protected plan meaning`

## REMOVED Requirements

### Requirement: Superseded execution-approved initiation boundary

### Requirement: Superseded proportional independent change-plan review

### Requirement: Superseded initiation creates the first complete plan and delegates later edits

### Requirement: Superseded initiation preserves the governed frame and protected plan meaning

### Requirement: Initiation uses one advisory review round

**Reason:** Plan Review now owns automatic first-plan isolated review, proportional rigor,
both finding stages, correction routing, and every later review of a complete
plan.

**Migration:** Change Initiate creates and freezes the first complete plan and
automatically hands it to Plan Review without selecting a reviewer,
dispositioning findings, or editing after handoff.
