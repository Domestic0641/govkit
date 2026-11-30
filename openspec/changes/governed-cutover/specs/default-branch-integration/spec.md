## MODIFIED Requirements

### Requirement: Integration accepts a qualified completion lineage
`./osgk integrate` SHALL integrate a completion lineage whose tip **C**
descends from planning base **B** and may contain merges of qualified default
history, when the approved paths cover the net diff from the last merged
default to **C** and each topic commit's diff against its default-side or
only parent. Paths deleted by the archive SHALL need approval like any other
path.

#### Scenario: Archived completion lineage
- **WHEN** a change branch from **B** creates a change directory, merges a moved default, and **C** archives that directory, and the call binds **B**, **C**, current **T** and every path reported by `./osgk integrate-paths`
- **THEN** the command returns `integrated` and the published **M** has parents **T** and **C**

#### Scenario: Only net paths are approved
- **WHEN** the same lineage is passed with only the net diff paths, or with any one reported path removed
- **THEN** the command stops before publication with a scope reason
