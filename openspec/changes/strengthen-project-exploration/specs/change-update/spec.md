## MODIFIED Requirements

### Requirement: Outcome-preserving planning revision
`change-update` SHALL own material corrections to an approved plan when new
information, owner feedback, observed behavior, false assumptions, unintended
consequences, unanticipated difficulty, changed risk or complexity, inadequate
proof, or changed owner intent means the approved artifacts no longer
truthfully authorize or describe the work.

The correction MAY revise scope, requirements, decisions, tasks, research,
validation, documentation, evidence, acceptance, or approach while preserving
the same ultimate outcome, roadmap fit, and one coherent execution. Ordinary
implementation detail already permitted by the plan SHALL NOT require Update.
A changed roadmap objective, item, sequence, boundary, or proof strategy SHALL
route to `roadmap-develop`; an independent outcome SHALL route to a new or
split change.

For an otherwise eligible outcome-preserving correction, Update SHALL apply
the shared exploration classification at its correction-proposal decision
point. When that classification selects exploration, Update SHALL compose
`explore-develop` at the selected depth before producing an exact correction
proposal. Embedded exploration SHALL remain read-only, retain the parent
`update`, `execution`, or `review` phase, and preserve its applicable research
and rationale in the correction's canonical planning artifacts after the
correction is approved. Update SHALL NOT define a competing local selection
threshold, risk list, or depth method.

Update SHALL NOT invoke exploration for a clear, already bounded correction.
If exploration indicates that the roadmap strategy, change boundary, proof
strategy, ultimate outcome, or an independent outcome must change, Update
SHALL stop and route to `roadmap-develop` or a separate change.

Before state-changing entry, Update SHALL qualify one exact change, confirm its
approved plan and required artifacts, apply the materiality and boundary tests,
and identify exact planning and support paths. Update SHALL NOT edit
implementation.

#### Scenario: Learning invalidates a plan assumption
- **WHEN** execution or review discovers that an approved assumption or consequence is materially wrong
- **THEN** Update may propose an outcome-preserving revision rather than stretching implementation authority

#### Scenario: Owner feedback changes an approved detail
- **WHEN** the owner changes a preference or clarifies intent after reviewing approved artifacts or behavior
- **THEN** Update may reconcile the approved correction when outcome, roadmap fit, and coherent execution remain intact

#### Scenario: Clear correction needs no exploration
- **WHEN** the affected planning surfaces, approach, consequences, and proof are already known and bounded
- **THEN** Update produces the exact correction proposal without invoking `explore-develop`

#### Scenario: Bounded correction has consequential design uncertainty
- **WHEN** the shared standard classifies uncertainty inside an eligible outcome-preserving correction as requiring exploration
- **THEN** Update uses embedded read-only exploration at the selected depth before proposing the correction

#### Scenario: Exploration changes the correction boundary
- **WHEN** exploration indicates that roadmap strategy, change boundary, proof strategy, ultimate outcome, or an independent outcome must change
- **THEN** Update leaves the plan unchanged and routes to roadmap development or a separate change

#### Scenario: No planning revision is required
- **WHEN** a finding is an implementation defect against an adequate plan or an implementation detail already permitted by it
- **THEN** Update leaves the plan unchanged and routes any remediation to execution

#### Scenario: Strategy or outcome changes
- **WHEN** the correction changes roadmap strategy or introduces an independent outcome
- **THEN** Update redirects to roadmap development or a new change before editing the approved plan

#### Scenario: Revision changes local intent but preserves the outcome
- **WHEN** learning changes local scope, requirements, decisions, or approach without changing the ultimate outcome or roadmap fit
- **THEN** Update may reconcile that material revision within the existing change

#### Scenario: Update target is ineligible
- **WHEN** no approved plan exists, required artifacts are missing, the issue is immaterial, strategy changes, or the work is independent
- **THEN** Update redirects before state-changing entry
