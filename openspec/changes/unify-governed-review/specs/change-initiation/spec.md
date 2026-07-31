## MODIFIED Requirements

### Requirement: Execution-approved initiation boundary

The pending plan SHALL NOT authorize implementation until it has reached a
stable result through the Plan Review gate and the owner invokes
`change-execute` for that current complete unchanged checkpoint or explicitly
requests plan-only approval. Execution invocation SHALL constitute
plan-and-execute approval only after both the Plan Review and Change Execute
gates pass.

After Plan Review receives the frozen first plan, initiation SHALL be terminal
for that change. Later material planning revision SHALL use `change-update`
and return through the applicable Plan Review path.

#### Scenario: Owner invokes execution
- **WHEN** the owner invokes execution for a stable Plan-Reviewed, complete, unchanged, dependency-ready plan
- **THEN** execution records approval and proceeds into Apply without a separate routine approval response

#### Scenario: Plan awaits Plan Review
- **WHEN** an Apply-ready first plan passes Initiation's completeness and validation gate
- **THEN** Initiation checkpoints it, hands it to Plan Review, and does not invite direct execution or implement

#### Scenario: Owner requests plan-only approval
- **WHEN** the owner approves the current stable plan after Plan Review without execution
- **THEN** the applicable planning record checkpoints that decision and stops before Apply

#### Scenario: Unfinished initial planning continues
- **WHEN** artifacts remain incomplete or owner input arrives before the first complete plan exists
- **THEN** Initiation continues the same planning action without invoking Update or Plan Review

#### Scenario: Completed initiation receives later feedback
- **WHEN** the first complete plan exists and a planning artifact needs revision
- **THEN** Initiation refuses re-entry and Plan Review dispositions the feedback before any authorized Change Update

#### Scenario: Completed initiation receives implementation request
- **WHEN** Initiation is terminal and the owner asks to implement a plan that has not reached a stable Plan Review result
- **THEN** the request returns to Plan Review instead of bypassing its retained gate

#### Scenario: Question concerns completed initiation
- **WHEN** the owner asks a read-only question without invoking another workflow
- **THEN** the response remains read-only in the current governed frame and uses the durable plan only as evidence

### Requirement: Proportional independent change-plan review

Change Initiate SHALL identify that the first complete Apply-ready plan is
ready for the Plan Review gate and SHALL freeze its checkpoint, roadmap trace,
and packet dependencies. Plan Review SHALL classify autonomous review as
`required`, `recommended`, or `not needed` from consequences, uncertainty,
reversibility, and decision cost rather than count or document length, and
SHALL record the classification and reasons.

Review SHALL be required when unresolved defects could materially affect
outcome, architecture, permissions, data, public contracts, external systems,
migration, operations, strategic sequence, dependencies, risk, proof,
acceptance, or another difficult-to-recover boundary. Review SHALL be
recommended when material benefit is credible but residual risk is bounded.
Review MAY be not needed only for simple, reversible, established-pattern work
with direct proof and no consequential boundary or unresolved alternative.

#### Scenario: Consequential plan reaches required review
- **WHEN** the complete plan contains a consequential architecture, permission, data, public, external, migration, operational, dependency, risk, proof, or acceptance decision
- **THEN** Initiation freezes the plan and Plan Review records `required` with the concrete triggers before execution readiness

#### Scenario: Borderline plan reaches recommended review
- **WHEN** independent challenge has credible material benefit but the residual risk of proceeding without it is bounded
- **THEN** Plan Review records `recommended` with reasons and follows the shared recommendation path

#### Scenario: Simple plan skips isolated review
- **WHEN** the plan is simple, reversible, follows an established pattern, has direct proof, and has no consequential boundary or unresolved alternative
- **THEN** Plan Review records `not needed`, launches no reviewer, and processes the stable-plan gate

#### Scenario: Size alone does not trigger review
- **WHEN** a plan is long or has many files or tasks but no consequential trigger
- **THEN** Plan Review does not classify review solely from those counts

## REMOVED Requirements

### Requirement: Initiation uses one advisory review round

**Reason:** The review-owning Plan Review wrapper now owns autonomous initial
plan review, source-specific dispositions, and bounded review after plan
corrections.

**Migration:** Change Initiate creates and freezes the first complete plan,
then stops at Plan Review without selecting a reviewer, dispositioning a
finding, or editing the plan after the handoff.
