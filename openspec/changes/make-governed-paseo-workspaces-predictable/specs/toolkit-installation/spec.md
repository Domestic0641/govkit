## ADDED Requirements

### Requirement: Terminal installation preparation reconciles eligible local residue
Because `prepareInstall()` creates retained isolated `osgk/install-*` branch/worktree state and uses the updater's preparation/publication lifecycle, the updater or one bounded shared maintenance operation SHALL reconcile it under the same conservative local predicates as upgrade residue. An exact prepared install commit contained in qualified integration MAY have its clean, unoccupied, nondivergent, unchanged-tip local worktree and branch removed. Prepared or unpublished recovery state, open pull requests, closed-unmerged unique work, dirt, divergence, occupancy, ambiguity, dependencies, and recovery value SHALL be retained. Failure SHALL remain nonblocking and remote deletion separately qualified.

#### Scenario: Merged installation residue converges
- **WHEN** the exact prepared installation commit is contained in qualified integration and every local cleanup predicate still holds
- **THEN** the temporary local worktree and branch are removed idempotently

#### Scenario: Installation recovery state is retained
- **WHEN** the install state is unpublished, open, unique, dirty, divergent, occupied, ambiguous, dependency-bearing, or recovery-bearing
- **THEN** reconciliation preserves it with the reason

#### Scenario: Installation cleanup failure is nonblocking
- **WHEN** eligible local cleanup fails
- **THEN** installation and unrelated current work receive the diagnostic without being governed by that historical residue
