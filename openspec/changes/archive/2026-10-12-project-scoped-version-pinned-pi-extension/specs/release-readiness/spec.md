## REMOVED Requirements

### Requirement: changed Pi surfaces bind compatibility and recommended release consistently
**Reason**: A bundled extension has no independent consumer package recommendation. Tag-floor and recommended-installSpec scenarios are explicitly retired; protocol compatibility and immutable manifest consistency remain required below.
**Migration**: Reconcile release binding, protocol and extension guard together. Stop creating a separate recommended Git-package pin; older hosts follow the bounded transition.

## ADDED Requirements

### Requirement: Release binds bundled Pi source and protocol coherently
Candidate construction SHALL bind the project's bundled extension source, local entry and protocol to the same immutable Kit asset and exact managed inventory. It SHALL verify agreement of extension/runtime protocol revision, minimum stable Pi/profile contract, shared version-check support and distributed source identity before publication. A change from exact-version to minimum-version semantics SHALL advance protocol and extension revision together and preserve actual runtime-version reporting. It SHALL NOT prepare or require a second recommended OSGK Git-package release. A breaking runtime contract SHALL advance coordinated protocol/extension compatibility together. Unchanged Pi behavior SHALL require no independent package-tag advancement. Candidate construction and validation SHALL grant no publication authority.

#### Scenario: Pi extension changes in a candidate
- **WHEN** a candidate changes extension source or its local entry
- **THEN** the manifest contains the candidate's exact bytes and the coherent bundled protocol without depending on a stale source package recommendation

#### Scenario: Protocol identities disagree
- **WHEN** extension/runtime and distributed protocol identify incompatible contracts
- **THEN** candidate construction fails before publication

#### Scenario: Bundled entry is missing
- **WHEN** a candidate omits the promised local entry or its intended source
- **THEN** release qualification refuses the incomplete payload

#### Scenario: Breaking Pi compatibility
- **WHEN** a release intentionally changes the runtime contract incompatibly
- **THEN** its reviewed change advances protocol and extension compatibility together rather than relying on release numbering alone

#### Scenario: Release has no Pi-owned delta
- **WHEN** candidate Pi behavior and supported contract are unchanged
- **THEN** the same-release asset remains coherent without independent extension tag selection or advancement
