## ADDED Requirements

### Requirement: Terminal upgrade preparation reconciles eligible local residue
The updater or one bounded shared maintenance operation SHALL derive current state on demand for OSGK-created `osgk/upgrade-*` worktrees and branches. An exact prepared commit contained in qualified integration MAY have its clean, unoccupied, nondivergent, unchanged-tip local worktree and branch removed. Prepared but unpublished recovery state, open pull requests, closed-unmerged unique work, dirty or divergent state, occupancy, ambiguity, dependencies, and recovery-bearing objects SHALL be retained. Failure SHALL be reported but SHALL NOT block unrelated work, and remote deletion SHALL remain separately qualified.

#### Scenario: Merged upgrade residue converges
- **WHEN** the exact prepared upgrade commit is contained in qualified integration and every local cleanup predicate holds at removal time
- **THEN** the temporary local worktree and branch are removed idempotently

#### Scenario: Upgrade recovery state is retained
- **WHEN** the preparation is unpublished, open, unique, dirty, divergent, occupied, ambiguous, dependency-bearing, or recovery-bearing
- **THEN** reconciliation preserves it and reports the reason

#### Scenario: Upgrade cleanup failure is nonblocking
- **WHEN** eligible cleanup cannot complete
- **THEN** the result reports the local residue without preventing unrelated upgrade or development work
