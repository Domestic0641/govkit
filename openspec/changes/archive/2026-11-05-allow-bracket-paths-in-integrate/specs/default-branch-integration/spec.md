## ADDED Requirements

### Requirement: Integration compares paths literally and accepts brackets
`./osgk integrate` and `./osgk integrate-paths` SHALL treat every integration
path as an exact repository-relative string. They SHALL compare paths only as
strings and SHALL NOT pass them to Git as pathspecs. Path validation SHALL
accept `[` and `]`, and SHALL keep refusing `*`, `?`, backslash, control
characters, a leading `-` or `/`, drive prefixes, empty, `.` or `..` segments
and paths that are not normalised.

#### Scenario: Bracket path in a lineage is reported and accepted
- **WHEN** a change lineage commits a file such as `jobs/Table[Column].json` and `./osgk integrate-paths` is asked about it
- **THEN** it returns `ok` and lists that exact path, and `./osgk integrate --path jobs/Table[Column].json` accepts it as that literal file

#### Scenario: Pattern and unsafe characters stay refused
- **WHEN** an integration path contains `*`, `?`, a backslash or a control character
- **THEN** validation refuses it as an unsafe integration path before any effect
