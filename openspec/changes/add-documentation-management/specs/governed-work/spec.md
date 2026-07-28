## REMOVED Requirements

### Requirement: Documentation ownership routing
**Reason:** The new `documentation-management` capability is the canonical
owner of documentation classification, ownership, placement, project-specific
documentation maps, and non-duplication behavior. Retaining this older
requirement would leave a second accepted owner with broader and conflicting
project-map rules.

**Migration:** The listed legacy scenarios remain governed by the named
`documentation-management` requirements and scenarios; removing the old
requirement does not discard their intended outcomes:

- `Reusable kit behavior is documented` maps to `Canonical ownership and
  placement`, including `Governed work changes the kit itself` and `Project
  work reaches an installed kit file`.
- `Project-specific behavior is documented` maps to `Canonical ownership and
  placement`, including `Ordinary project uses the default`.
- `Planning or strategy knowledge is documented` maps to `Canonical ownership
  and placement`, including `Documentation reveals a governance artifact
  issue`.
- `Project defines another documentation map` maps to `Canonical ownership and
  placement`, including `Project adopts a new documentation root`.
- `Project documentation architecture grows` maps to `Canonical ownership and
  placement`, including `Project needs local navigation`, and to `Effective
  documentation system` for deciding when content should be split between
  canonical owners and connected with links.
- `One change serves both audiences` maps to `Canonical ownership and
  placement`, including `One concept has several consumers` and `Governed work
  changes the kit itself`.
