## ADDED Requirements

### Requirement: Execution records its unambiguous roadmap lifecycle consequence

When Change Execute completes delivery for a roadmap-linked change, it SHALL
keep the selected roadmap item Active and advance only that item's canonical
next-action pointer to `change-review <change>` in the same delivery
checkpoint. This mechanical synchronization SHALL NOT require a separate
Roadmap Develop action and SHALL NOT change roadmap strategy, sequence,
dependencies, scope, or another item's state.

If the applicable roadmap, selected item, required status, pointer, or
consequence is absent, conflicting, or strategically ambiguous, Change Execute
SHALL stop the mechanical mutation and route the decision through Roadmap
Develop. Standalone changes SHALL receive no roadmap mutation. Change Complete
continues to own accepted completion and successor selection.

#### Scenario: Roadmap-linked execution completes
- **WHEN** a roadmap-linked change completes delivery with one unambiguous selected Active item
- **THEN** Change Execute records that item as Active with `change-review <change>` as its canonical next action in the same delivery checkpoint

#### Scenario: Standalone execution completes
- **WHEN** a qualified standalone change completes delivery
- **THEN** Change Execute performs no roadmap mutation

#### Scenario: Mechanical transition is ambiguous
- **WHEN** the roadmap relationship, selected item, status, pointer, or consequence is missing or conflicting
- **THEN** Change Execute stops before roadmap mutation and routes the exact decision through Roadmap Develop
