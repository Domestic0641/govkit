## ADDED Requirements

### Requirement: Shared runtime payload contains source and metadata only
The release bundle SHALL distribute the narrow runtime resolver, preparation entry and qualified manifests/locks/descriptors as OSGK-managed files. User-scoped installed package trees, host receipts, writer/staging state and caches SHALL remain outside the bundle and project install-state inventory. Generated skills and application dependencies SHALL retain their existing ownership.

#### Scenario: Runtime support is packaged
- **WHEN** a candidate bundle containing shared-runtime support is assembled
- **THEN** managed source and qualified metadata are inventoried while node_modules, host state, caches and generated upstream skills are excluded

#### Scenario: Installer records runtime support
- **WHEN** runtime source and descriptors are installed into a project
- **THEN** project state records those managed files but not external host paths, runtime trees or preparation history
