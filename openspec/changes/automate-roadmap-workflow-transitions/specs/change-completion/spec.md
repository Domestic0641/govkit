## MODIFIED Requirements

### Requirement: Completion performs one separate strategic reconciliation
Change Complete SHALL retain accepted change truth, explicit Human Acceptance,
independent review, actual prerequisite, archive/spec synchronization and safe
Git guards. For an exactly identified roadmap origin item, Change Complete
SHALL set only that item's Status line to `Done` with the archived-change link
in C, and SHALL NOT write other roadmap content, successor status, command
pointers or objective archives.

#### Scenario: No strategic difference
- **WHEN** accepted completed outcome introduces no material difference from current published strategy
- **THEN** completion records no strategic follow-up and makes no roadmap write other than the origin item's Done status line

#### Scenario: Ordinary completed item
- **WHEN** a roadmap-origin change completes, its item is exactly identified at T, and the accepted outcome adds no changed priority, sequence or dependency decision
- **THEN** C sets that item's Status to Done with the archive link, and no other roadmap byte changes

#### Scenario: Standalone change
- **WHEN** the completed change records no roadmap origin item
- **THEN** completion records no-op and makes no roadmap write

#### Scenario: Origin item missing or ambiguous
- **WHEN** the recorded item is absent at T, ambiguous, or lacks exactly one Status line
- **THEN** completion writes no roadmap bytes and routes the mismatch to Roadmap Develop as a material consequence

#### Scenario: Material strategic consequence
- **WHEN** accepted outcome warrants changed strategy or final-objective reconciliation
- **THEN** completion supplies exact accepted-result evidence and continues automatically into Roadmap Develop without transporting strategy edits beyond the status line in C

#### Scenario: Publication pending
- **WHEN** separate strategy work lacks authority, eligible placement or safe integration
- **THEN** the pending effect is explicit and does not reverse accepted change truth

#### Scenario: True completion prerequisite fails
- **WHEN** acceptance, reviewed outcome, actual dependency or Git safety fails
- **THEN** completion stops that effect under its existing guards

### Requirement: Completion consults the published roadmap once and supplies retrospective input
At or after the accepted completed result Change Complete SHALL consult the
latest qualified published roadmap once and compare actual accepted outcome
with current strategy; the origin item's Done status is not itself material.
A material consequence SHALL cause completion, after its own safe effects, to
continue in the same run into Roadmap Develop with exact retrospective input,
without a manual owner start. Roadmap Develop keeps its own approvals.

#### Scenario: No strategic difference
- **WHEN** accepted completed outcome introduces no material difference beyond the item's Done status
- **THEN** completion records no strategic follow-up and makes no roadmap write other than that status line

#### Scenario: Material strategic consequence
- **WHEN** accepted outcome warrants changed strategy or final-objective reconciliation
- **THEN** completion supplies exact accepted-result evidence and continues automatically into Roadmap Develop without transporting strategy edits beyond the status line in C

#### Scenario: Objective fully completed or origin item unresolved
- **WHEN** every item of the objective is now Done, or the origin item is missing or ambiguous at T
- **THEN** the consequence is material and completion continues automatically into Roadmap Develop with exact input

#### Scenario: Roadmap Develop cannot proceed
- **WHEN** the owner declines the strategy update or the roadmap lane cannot be placed safely
- **THEN** Roadmap Develop's own placement, confirmation, review and publication approval still govern, completion reports the exact pending input, and accepted change truth stands
