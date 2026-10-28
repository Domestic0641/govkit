# rule.review-placement

## Purpose
Where a review runs: coverage and rigor decide.

### Requirement: Placement follows the chart
Coverage (new / effectively new / bounded / unbounded) and rigor (Verification / Focused / Deep / Adversarial) SHALL together decide placement: new or effectively new → fresh at every rigor; bounded → same at Verification/Focused, fresh at Deep/Adversarial; unbounded → stop and rescope.

#### Scenario: New plan
- **WHEN** a first plan is complete
- **THEN** it is reviewed in one fresh session that runs both stages, with no rigor set at launch

### Requirement: One launch per review, no reviewer dispatch
A review SHALL take at most one session launch; no session dispatches a separate reviewer and waits.

### Requirement: No return to old sessions
Each session works from the repository and its handoff; an earlier session reference is the exception.

### Requirement: Owner requests follow coverage; owner feedback goes to Stage 2 in place
A general review request is total coverage → fresh; a targeted question is placed by the chart; feedback enters Stage 2 in the current session.
