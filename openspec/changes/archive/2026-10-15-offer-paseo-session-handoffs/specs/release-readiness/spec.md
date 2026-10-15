## MODIFIED Requirements

### Requirement: Release binds bundled Pi source and protocol coherently
Candidate construction SHALL bind the project's bundled extension source and
local entry to the same immutable Kit asset and exact managed inventory. It
SHALL verify agreement of extension source identity, minimum stable Pi version,
shared version-check support and distributed source identity before
publication. No Pi protocol file is part of the contract. Candidate
construction and validation SHALL grant no publication authority.

#### Scenario: Pi extension changes in a candidate
- **WHEN** a candidate changes extension source or its local entry
- **THEN** the manifest contains the candidate's exact bytes and the coherent bundled source without depending on a stale source package recommendation

#### Scenario: Protocol identities disagree
- **WHEN** the extension source and the distributed managed source disagree
- **THEN** candidate construction fails before publication

#### Scenario: Bundled entry is missing
- **WHEN** a candidate omits the promised local entry or its intended source
- **THEN** release qualification refuses the incomplete payload

#### Scenario: Breaking Pi compatibility
- **WHEN** a release intentionally changes the runtime contract incompatibly
- **THEN** its reviewed change ships the extension and its shared libraries together and raises the minimum Pi version only when required, rather than relying on release numbering alone

#### Scenario: Release has no Pi-owned delta
- **WHEN** candidate Pi behavior and supported contract are unchanged
- **THEN** the same-release asset remains coherent without independent extension tag selection or advancement

### Requirement: Pi protocol and extension compatibility advance together
A change to the extension's runtime contract SHALL ship the extension source and its shared libraries in one managed inventory, SHALL advance the minimum Pi version only when the extension needs a newer Pi, and SHALL preserve actual runtime-version reporting.

#### Scenario: Breaking Pi compatibility
- **WHEN** a release intentionally changes the runtime contract incompatibly
- **THEN** its reviewed change ships the extension and its shared libraries together and raises the minimum Pi version only when required, rather than relying on release numbering alone
