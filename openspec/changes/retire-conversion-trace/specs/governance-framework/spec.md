## MODIFIED Requirements

### Requirement: The v1 kit stays readable at one tag
Before the change that removes the v1 kit is integrated, the default branch's tip SHALL be tagged `v1-final`, and the tag SHALL be published with that integration. Every `Kit source` pointer in `framework.md` that names a v1 path SHALL be read at that tag.

#### Scenario: Old source pointer
- **WHEN** a reader follows a `Kit source` pointer naming a v1 `.openspec-kit/...` or `openspec/specs/...` path
- **THEN** the kit README's note on the cutover tells them to read it at `v1-final`, where it exists

#### Scenario: Completion records the tag
- **WHEN** the completion command integrates the change that removes v1
- **THEN** its result records `v1-final`, the commit it names (the default branch's tip before integration) and that the remote holds the tag
