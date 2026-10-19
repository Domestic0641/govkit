## ADDED Requirements

### Requirement: Integration accepts a qualified completion lineage
`./osgk integrate` SHALL integrate a Change Complete lineage whose tip **C**
descends from planning base **B** and may contain one or more merges of
qualified default history, when the approved paths equal the change's net
paths against the last merged default. Approval of only the completion
commits' paths SHALL NOT pass the tree-scope check.

#### Scenario: Completion lineage with a default merge
- **WHEN** a change branch from **B** has accepted **A**, a merge of a moved default and completion commit **C**, and the call binds **B**, **C**, current **T** and the net paths
- **THEN** the command returns `integrated` and the published **M** has parents **T** and **C**

#### Scenario: Only completion paths are approved
- **WHEN** the same lineage is passed with only the **A..C** paths
- **THEN** the command stops before publication with a scope reason
