## ADDED Requirements

### Requirement: Direct review of an existing change plan
The kit SHALL provide `plan-review` as a supporting skill for an owner to
request independent review of one named existing OpenSpec change without
first selecting a planning workflow. The skill SHALL confirm that every
Apply-required planning artifact is complete and coherent, confirm that
execution has not begun, freeze the reviewed checkpoint, and apply the shared
independent-review method directly.

The skill MAY write or update only `plan-review.md`. It SHALL NOT edit planning
artifacts, roadmap state, approval or readiness state, implementation, or
delivery evidence. An incomplete plan SHALL return to its planning workflow.
An executing or executed change SHALL return to its current lifecycle
workflow or post-execution `change-review` rather than opening a competing
direct plan-review route.

#### Scenario: Complete plan receives one direct route
- **WHEN** the owner invokes `plan-review` for a named complete Apply-ready plan before execution
- **THEN** the skill reviews the frozen checkpoint without first routing through initiation or Update based on plan state

#### Scenario: Execution owns later plan questions
- **WHEN** the named change is executing or has completed execution
- **THEN** the skill declines direct plan review and routes the request to the current lifecycle workflow or post-execution `change-review`

#### Scenario: Ineligible target does not create state
- **WHEN** the named change is missing, ambiguous, incomplete, or otherwise ineligible for independent plan review
- **THEN** the skill reports the exact target issue and applicable planning route with `Phase: None` unless a current governing phase already exists

### Requirement: Direct review separates discovery from feedback assessment
`plan-review` SHALL apply the independent-review section of the shared
planning-and-exploration standard. It SHALL return prioritized findings,
evidence or confidence, consequences, the smallest credible suggested remedy
or decision, and a verdict. Suggested remedies SHALL remain reviewer advice;
the skill SHALL NOT own a finding disposition, exact correction decision,
planning or implementation edit, delivery approval, post-execution review,
acceptance, completion, archive, push, or publication.

An explicit request SHALL trigger review even when autonomous classification
was `not needed`, while preserving that truthful classification separately
from the owner-requested trigger. `Ready` with no actionable finding and
optional advice the owner does not ask to have assessed SHALL return directly.
Every `Blocking`, `Should fix`, or possible `Human judgment` finding SHALL flow
immediately to assessment-only `change-update`; optional advice SHALL use the
same route only when the owner asks to have it assessed.

#### Scenario: Direct request preserves the risk classification
- **WHEN** the owner invokes `plan-review` for a plan whose autonomous classification is `not needed`
- **THEN** the skill runs review, records `not needed — owner-requested review`, and does not relabel the plan `required`

#### Scenario: Ready verdict avoids duplicate assessment
- **WHEN** direct review returns `Ready` with no actionable finding
- **THEN** the skill records and returns the result without invoking Update or inferring plan approval or execution

#### Scenario: Optional advice remains optional
- **WHEN** direct review returns only optional advice and the owner has not asked to have it assessed
- **THEN** the skill returns that advice without invoking Update

#### Scenario: Actionable feedback enters Update assessment
- **WHEN** direct review returns a Blocking, Should fix, or possible Human judgment finding
- **THEN** the skill composes assessment-only `change-update` with the complete review output and no correction authority

#### Scenario: Owner requests assessment of optional advice
- **WHEN** the owner asks to have optional review advice assessed
- **THEN** the skill sends that advice to assessment-only Update rather than treating the reviewer's suggestion as an approved correction

### Requirement: Planning workflows share the method without the public route
`change-initiate` and `roadmap-develop` SHALL continue applying the shared
review and feedback-assessment rules internally at their ordinary approval
boundaries. They SHALL NOT invoke the owner-facing `plan-review` entry point.
The shared standard SHALL own plan-feedback assessment, dispositions, human
decision recommendations, and re-review rules so initiation and Update do not
define competing procedures. The governance contract SHALL own the shared
distinction among feedback, direction, and ambiguous material input.

#### Scenario: Initiation reconciles internal review
- **WHEN** initiation's internal independent reviewer returns findings
- **THEN** initiation applies the shared feedback-assessment rules and reconciles authorized planning artifacts within its existing planning phase

#### Scenario: User-requested review uses Update
- **WHEN** a separately invoked plan review returns actionable feedback
- **THEN** assessment-only Update applies the same shared feedback-assessment rules and returns its governing recommendation before any planning or delivery edit
