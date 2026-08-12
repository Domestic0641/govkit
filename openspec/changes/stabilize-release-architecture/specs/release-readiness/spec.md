## ADDED Requirements

### Requirement: Each supported source release has one immutable Git selector

Each supported Governance Kit source release SHALL be identified for humans by
one documented, human-readable annotated Git tag that resolves to the exact
supported source commit. The tag SHALL be an orientation and release-selection
primitive; the resolved commit and tree SHALL remain the authoritative source
identity for qualification, installation, already-current recognition,
upgrade, evidence, and compatibility. Once documented as supported, the tag
SHALL NOT be moved or deleted. Tag signing SHALL NOT be required as a source
trust or compatibility prerequisite.

#### Scenario: Owner resolves a supported release
- **WHEN** an owner resolves the documented supported release tag in a normal full canonical clone
- **THEN** it identifies one exact source commit and tree that source qualification can verify

#### Scenario: Development continues after release
- **WHEN** `main` advances after a supported release is identified
- **THEN** the documented release tag continues to select the same exact supported commit and tree and current `main` is not represented as that release

#### Scenario: A supported tag would be moved or deleted
- **WHEN** a release operation proposes to move or delete a tag already documented as supported
- **THEN** the operation is outside the supported release contract and SHALL stop rather than silently changing released source identity

### Requirement: Release documentation distinguishes supported source from development

Product-facing and maintainer release documentation SHALL name the supported
release selector without inventing a conflicting version identity, explain
that `main` is the moving development line, and identify the exact tagged
commit/tree as the source identity used by the product. A GitHub Release,
package registry, release service, stable branch, update service, generated
release manifest, or duplicate source identity SHALL NOT be required to select
or use the supported source release.

#### Scenario: Ordinary owner follows release guidance
- **WHEN** an ordinary owner begins from the canonical repository instructions
- **THEN** the instructions lead through a normal full clone and exact supported tag selection before `./osgk`, without implying that arbitrary current `main` is stable

#### Scenario: Maintainer documents a later release
- **WHEN** a later accepted source checkpoint becomes a supported release
- **THEN** maintainers can document a later immutable annotated tag under the same selector-to-exact-commit/tree model without introducing package or service infrastructure

