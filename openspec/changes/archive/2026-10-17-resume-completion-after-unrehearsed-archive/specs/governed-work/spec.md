## MODIFIED Requirements

### Requirement: Topic branches preserve checkpoints when taking default updates
An authorized update of a topic branch from default SHALL merge qualified default history rather than rebase, squash or force-rewrite relied-upon checkpoints. Drift affecting meaning or evidence SHALL return to its owning workflow; conflicts SHALL remain recoverable rather than automatically resolved, except that Change Complete MAY resolve a conflict a script verifies as mechanical under its completion rules.

#### Scenario: Topic needs newer default
- **WHEN** the default advances and an authorized update is needed
- **THEN** the topic merges the qualified default while preserving prior checkpoint identities

#### Scenario: Conflict needs a choice
- **WHEN** the update cannot preserve the approved result without a decision
- **THEN** the workflow stops with exact retained state and the required decision

#### Scenario: Completion resolves a mechanical conflict
- **WHEN** Change Complete merges the default and every conflicting path is verified as eligible whitespace, regenerated generated output or rehearsal-restored spec bytes
- **THEN** it resolves those paths by their class, verifies the result, records it as a completion effect, and every other conflict still stops
