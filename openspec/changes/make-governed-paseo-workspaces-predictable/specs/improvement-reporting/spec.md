## ADDED Requirements

### Requirement: Improvement intake reconciles terminal local residue conservatively
Improvement Capture or one bounded shared maintenance operation SHALL derive current local state on demand and may remove an OSGK-created improvement worktree and local branch only when its exact head is merged into qualified integration, the expected tip remains unchanged, and the worktree and branch are clean, unoccupied, unambiguous, nondivergent, and carry no unique, dependency, or recovery value. Open draft pull requests, closed-unmerged unique work, and any unsafe or uncertain state SHALL be retained. This standing local-hygiene authority SHALL NOT authorize remote deletion, and reconciliation failure SHALL NOT block unrelated intake or development.

#### Scenario: Exact merged intake converges
- **WHEN** an OSGK-created improvement branch's exact head is contained in qualified integration and every local cleanup predicate still holds
- **THEN** its local worktree and branch may be removed safely and rerunning reconciliation reports no further effect

#### Scenario: Active or unique intake is retained
- **WHEN** the draft pull request remains open or the closed-unmerged head contains unique work
- **THEN** reconciliation retains the worktree and branch with the reason

#### Scenario: Cleanup race cancels removal
- **WHEN** the branch tip or another qualifying fact changes after inspection
- **THEN** destructive cleanup is cancelled and the state is retained
