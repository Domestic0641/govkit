## ADDED Requirements

### Requirement: Terminal upgrade preparation reconciles eligible local residue
The updater or one bounded shared maintenance operation SHALL derive current state on demand for OSGK-created `osgk/upgrade-*` worktrees and branches. Terminal integration SHALL be proved either by containment of the exact prepared commit in qualified integration or by an exact verified merged-pull-request record whose repository, head ref, recorded head SHA, qualified base, and merged state agree with the expected preparation and whose integration result is present in qualified base history. After every destructive predicate is rechecked, the clean, unoccupied, nondivergent, unchanged-tip local worktree and branch MAY be removed. Prepared but unpublished recovery state, open pull requests, closed-unmerged unique work, dirty or divergent state, occupancy, ambiguity, dependencies, and recovery-bearing objects SHALL be retained. Failure SHALL be reported but SHALL NOT block unrelated work, and remote deletion SHALL remain separately qualified.

#### Scenario: Merged upgrade residue converges
- **WHEN** exact commit containment or an exact verified merged-pull-request record proves qualified integration and every local cleanup predicate holds at removal time
- **THEN** the temporary local worktree and branch are removed idempotently

#### Scenario: Closed upgrade pull request is not treated as merged
- **WHEN** an upgrade pull request is closed without an exact verified merged state and qualified integration result
- **THEN** reconciliation retains its local state and does not infer integration from closure

#### Scenario: Upgrade recovery state is retained
- **WHEN** the preparation is unpublished, open, unique, dirty, divergent, occupied, ambiguous, dependency-bearing, or recovery-bearing
- **THEN** reconciliation preserves it and reports the reason

#### Scenario: Upgrade cleanup failure is nonblocking
- **WHEN** eligible cleanup cannot complete
- **THEN** the result reports the local residue without preventing unrelated upgrade or development work
