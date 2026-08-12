## ADDED Requirements

### Requirement: Supported tagged checkpoints compose with recognized-current upgrade

A later supported Governance Kit release SHALL use its documented annotated
tag to select one exact incoming source commit and tree. Recognized-current
upgrade SHALL continue to compare that exact incoming identity with the
installed source commit/tree and SHALL accept only a supported predecessor
whose committed evidence and required predecessor object closure satisfy the
existing contract. The tag name SHALL NOT replace, broaden, or infer those
identity and compatibility facts.

#### Scenario: Supported predecessor upgrades to a later release
- **WHEN** an owner selects a later supported tag and invokes `./osgk` for a valid recognized-current installation from a supported predecessor retained in the incoming source object closure
- **THEN** upgrade binds the plan and result to the exact incoming and predecessor commit/tree facts and may produce the existing recognized-current upgrade route

#### Scenario: Exact supported release is already installed
- **WHEN** the installed valid current source commit and tree equal the exact commit and tree selected by the incoming supported tag
- **THEN** the existing `already-current` result remains a successful no-op without relying on tag-name equality

#### Scenario: Tag exists without supported predecessor proof
- **WHEN** an incoming tag resolves successfully but installed evidence, predecessor support, or required object closure does not satisfy the existing recognized-current contract
- **THEN** upgrade remains unsupported and the tag grants no compatibility or mutation authority

