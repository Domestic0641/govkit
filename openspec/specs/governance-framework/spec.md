# governance-framework Specification

## Purpose
Make `.openspec-kit/framework.md` the single normative text for how governed work runs in this repository, and say how changes to it are reviewed and checked.

## Requirements

### Requirement: The framework text is normative for the workflows
The workflows of governed work (ideas, changes, planning, execution, review, completion, sessions and records) SHALL be defined by the rules in `.openspec-kit/framework.md`; the cards and the `AGENTS.md` rule block SHALL be rendered from it, and no accepted spec SHALL restate those rules.

#### Scenario: A workflow rule is needed
- **WHEN** a reader asks what a workflow requires
- **THEN** the answer is the rule's Statement in `framework.md`, and the rendered card or rule block agrees with it

### Requirement: A rule change is reviewed as a change of meaning
A change that adds, removes or alters a rule's Statement in `framework.md` SHALL state the old and new meaning in its plan, and its review SHALL compare the delivery with the new Statement.

#### Scenario: Rule edited
- **WHEN** a change edits a rule's Statement
- **THEN** the plan lists the rule with its old and new meaning and review checks the delivery against the new one

### Requirement: The kit's checks hold the framework's structure
The kit's no-model checks SHALL pass before any change to `framework.md` is integrated, covering its structure, the rendering of cards and the rule block, and the card budgets.

#### Scenario: Broken framework
- **WHEN** an edit breaks a rule's structure or a rendered card
- **THEN** the checks fail and integration does not proceed

### Requirement: The v1 kit stays readable at one tag
Before the change that removes the v1 kit is integrated, the default branch's tip SHALL be tagged `v1-final`, and the tag SHALL be published with that integration. Every `Kit source` pointer in `framework.md` that names a v1 path SHALL be read at that tag.

#### Scenario: Old source pointer
- **WHEN** a reader follows a `Kit source` pointer naming a v1 `.openspec-kit/...` or `openspec/specs/...` path
- **THEN** the kit README's note on the cutover tells them to read it at `v1-final`, where it exists

#### Scenario: Completion records the tag
- **WHEN** the completion command integrates the change that removes v1
- **THEN** its result records `v1-final`, the commit it names (the default branch's tip before integration) and that the remote holds the tag
