## ADDED Requirements

### Requirement: Protected-meaning previews support informed confirmation

Before asking an owner to confirm a recommendation that would establish or
change protected roadmap or plan meaning, the presenting workflow SHALL explain
in understandable language:

- the practical recommendation and intended outcome;
- the approved meaning that would change and the meaning and boundaries that
  would remain stable;
- directly affected surfaces and material consequences;
- material evidence, uncertainty, alternatives, and limitations when they
  affect the decision;
- the exact decision requested from the owner; and
- the proposed planning, correction, and review route.

The explanation SHALL precede and remain distinct from the required
authorization summary, state declaration, or footer. The shared planning and
review standards SHALL own the complete method; lifecycle consumers SHALL keep
only their local timing, emphasis, and return route.

#### Scenario: Review recommends a protected-plan correction
- **WHEN** Plan Review or Change Review determines that owner input warrants a correction that changes protected plan meaning
- **THEN** Stage 2 explains the recommendation, before-and-after meaning, stable boundaries, consequences, owner decision, and correction-and-review route before requesting confirmation

#### Scenario: Roadmap recommendation changes strategy
- **WHEN** Roadmap Develop proposes a new or revised objective, sequence, dependency, or strategic boundary
- **THEN** its preview makes the practical objective, changed strategy, preserved boundaries, consequences, owner decision, and roadmap review route understandable before confirmation

#### Scenario: Owner corrects the preview
- **WHEN** the owner says that a preview misstates the desired outcome, changed meaning, stable boundary, consequence, or route
- **THEN** the workflow revises the explanation and seeks confirmation of the corrected meaning before any protected write

#### Scenario: Complete impact inventory lacks a governing explanation
- **WHEN** a preview lists every affected requirement and file but does not explain the practical recommendation or owner decision
- **THEN** the inventory is supporting detail and cannot by itself satisfy the confirmation requirement
