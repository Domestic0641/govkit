## MODIFIED Requirements

### Requirement: Execution-approved initiation boundary

The pending plan SHALL NOT authorize implementation until automatic Plan
Review has returned a stable result and the owner invokes `change-execute` for
that current complete unchanged checkpoint or explicitly requests plan-only
approval. Execution invocation SHALL constitute plan-and-execute approval only
after the Plan Review and Change Execute gates pass.

After Change Initiate checkpoints and automatically hands off the first
complete plan, initiation SHALL be terminal for that change. Later planning
revision SHALL use `change-update` and return automatically to Plan Review.

#### Scenario: Owner invokes execution
- **WHEN** the owner invokes execution for a stable Plan-Reviewed, complete, unchanged, dependency-ready plan
- **THEN** execution records approval and proceeds into Apply without a separate routine approval response

#### Scenario: First plan awaits review
- **WHEN** an Apply-ready first plan passes Initiation's completeness and validation gate
- **THEN** Initiation checkpoints it, hands it automatically to fresh Plan Review, and does not invite execution or implement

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
checkpoint, roadmap trace, and packet dependencies, and automatically hand it
to Plan Review. Plan Review SHALL always use fresh context-independent mode for
that first plan and SHALL select proportional rigor from scope, risk,
complexity, uncertainty, reversibility, invalidated claims, and credible
alternative value.

Initiation SHALL NOT classify review as `required`, `recommended`, or `not
needed`, select a reviewer, disposition findings, or correct the plan after
handoff.

#### Scenario: Consequential first plan is complete
- **WHEN** a complete plan contains consequential architecture, permission, data, public, external, migration, operational, dependency, risk, proof, or acceptance decisions
- **THEN** Initiation freezes it and Plan Review selects appropriately deep fresh review

#### Scenario: Simple first plan is complete
- **WHEN** a plan is simple, reversible, established-pattern, and directly provable
- **THEN** it still receives fresh Plan Review while proportional rigor may remain at Verification

#### Scenario: Size alone does not determine rigor
- **WHEN** a first plan is long or has many tasks but little consequential uncertainty
- **THEN** Plan Review does not select review rigor solely from those counts

## REMOVED Requirements

### Requirement: Initiation uses one advisory review round

**Reason:** Plan Review now owns automatic fresh review, proportional rigor,
both finding stages, correction routing, and every later review of a complete
plan.

**Migration:** Change Initiate creates and freezes the first complete plan and
automatically hands it to Plan Review without selecting a reviewer,
dispositioning findings, or editing after handoff.
