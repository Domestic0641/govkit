## ADDED Requirements

### Requirement: Terminal installation preparation reconciles eligible local residue
Because `prepareInstall()` creates retained isolated `osgk/install-*` branch/worktree state and uses the updater's preparation/publication lifecycle, the updater or one bounded shared maintenance operation SHALL reconcile it under the same conservative local predicates as upgrade residue. Terminal integration SHALL be proved either by containment of the exact prepared commit in qualified integration or by an exact verified merged-pull-request record whose repository, head ref, recorded head SHA, qualified base, and merged state agree with the expected preparation and whose integration result is present in qualified base history. After every destructive predicate is rechecked, the clean, unoccupied, nondivergent, unchanged-tip local worktree and branch MAY be removed. Prepared or unpublished recovery state, open pull requests, closed-unmerged unique work, dirt, divergence, occupancy, ambiguity, dependencies, and recovery value SHALL be retained. Failure SHALL remain nonblocking and remote deletion separately qualified.

#### Scenario: Merged installation residue converges
- **WHEN** exact commit containment or an exact verified merged-pull-request record proves qualified integration and every local cleanup predicate still holds
- **THEN** the temporary local worktree and branch are removed idempotently

#### Scenario: Closed installation pull request is not treated as merged
- **WHEN** an installation pull request is closed without an exact verified merged state and qualified integration result
- **THEN** reconciliation retains its local state and does not infer integration from closure

#### Scenario: Installation recovery state is retained
- **WHEN** the install state is unpublished, open, unique, dirty, divergent, occupied, ambiguous, dependency-bearing, or recovery-bearing
- **THEN** reconciliation preserves it with the reason

#### Scenario: Installation cleanup failure is nonblocking
- **WHEN** eligible local cleanup fails
- **THEN** installation and unrelated current work receive the diagnostic without being governed by that historical residue
