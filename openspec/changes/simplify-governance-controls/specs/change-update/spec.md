## ADDED Requirements

### Requirement: Existing approval covers required plan wording
Update SHALL distinguish an important new planning decision from a wording
change needed to keep the plan consistent with an already authorized
correction. An embedded Update SHALL make the required wording change without
creating a new approval stop and SHALL return directly to the execution or
review-correction workflow that invoked it.

A correction that changes the result, expands the approved files or areas, or
importantly changes architecture, public behavior, permissions, risk,
destructive effects, or external effects SHALL require an exact new owner
decision or the workflow that owns that change.

Adding, removing, or materially changing a claim in the proposal's Evidence
and Acceptance Plan SHALL be an explicit plan reconciliation. Update SHALL
preserve stable IDs for unchanged claims and SHALL keep the proposal, tasks,
specifications, and expected `evidence.md` records coherent.

#### Scenario: Existing approval covers a matching wording change
- **WHEN** an authorized correction makes one or more planning artifacts
  inaccurate but does not change the approved result or add an important
  effect or risk
- **THEN** embedded Update fixes and validates the affected artifacts, then
  returns to the approved workflow without another confirmation

#### Scenario: Consistent planning requires a new decision
- **WHEN** keeping the plan accurate would require an important effect or risk
  that was not approved
- **THEN** Update leaves that change unapplied and requests or routes the new
  decision

#### Scenario: Review discovers a missing acceptance claim
- **WHEN** review identifies a material owner-visible claim that the approved
  Evidence and Acceptance Plan omitted
- **THEN** Update adds and validates the claim with a stable ID under the
  applicable correction approval rather than letting review add it silently
