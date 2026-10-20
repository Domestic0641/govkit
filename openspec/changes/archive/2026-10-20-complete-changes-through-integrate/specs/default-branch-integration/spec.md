## ADDED Requirements

### Requirement: Integration accepts a qualified completion lineage
`./osgk integrate` SHALL integrate a Change Complete lineage whose tip **C**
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

### Requirement: Integration reports its checked paths read-only
`./osgk integrate-paths --tip <C> --base <B> --expected-default <T> --json`
SHALL report exactly the paths `./osgk integrate` checks for those commits,
computed by the same function. It SHALL NOT fetch, write or publish, and SHALL
return `stopped` with a reason whenever `./osgk integrate` would refuse the
ancestry or a path.

#### Scenario: Path report matches the check
- **WHEN** `./osgk integrate-paths` returns `ok` for an archived completion lineage
- **THEN** its paths are exactly the set `./osgk integrate` accepts for that lineage

#### Scenario: Path report refuses ambiguous ancestry
- **WHEN** `./osgk integrate-paths` is asked about a lineage whose merge parents or merge base are ambiguous
- **THEN** it returns `stopped` with a reason, reports no paths, and leaves the repository unchanged
