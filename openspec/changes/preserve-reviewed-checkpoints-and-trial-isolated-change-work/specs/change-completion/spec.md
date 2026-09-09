## ADDED Requirements

### Requirement: Change Complete integrates and cleans the governed lineage safely

Change Complete SHALL keep the completion checkpoint on the governed branch,
then qualify integration against the verified current default branch. It SHALL
verify the accepted tip, integration target, proposed result, exact merge
parents, applicable repository merge policy, changed-base semantic and
evidence effects, cleanliness, recovery artifacts, active workspaces, and Git
operation state. When eligible, it SHALL create a no-fast-forward integration
boundary that preserves relied-upon identities, verify the integrated result,
and remove only the clean temporary local worktree and merged local branch.

Conflicts, overlapping or semantic drift, prohibited merge commits, dirty or
untracked state, failed integration, another active workspace, or ambiguity
SHALL stop cleanup and retain exact recovery state. Pull-request merge,
publication, remote deletion, and repository settings SHALL remain separate
external effects requiring their applicable authority.

#### Scenario: Accepted lineage integrates locally
- **WHEN** local integration is authorized and every base, semantic, evidence, parent, policy, and cleanup predicate passes
- **THEN** Change Complete creates and verifies the no-fast-forward merge, removes the clean temporary worktree, and deletes the merged local governed branch without force

#### Scenario: Changed base can affect accepted truth
- **WHEN** the default branch advanced in a way that changes a dependency, accepted requirement, assumption, evidence basis, roadmap relationship, or owner-visible result
- **THEN** Change Complete retains the branch and worktree and routes only affected reconciliation and proof through existing lifecycle owners before integration

#### Scenario: Cleanup is ambiguous or fails
- **WHEN** any integration or cleanup predicate is absent, contradictory, unresolved, or fails
- **THEN** Change Complete reports the exact branch, tip, cleanliness, publication state, failed operation, and recovery owner and performs no force deletion

#### Scenario: Acceptance-evidence dependency remains outstanding
- **WHEN** a later suitable change has not yet supplied passing evidence for the change's bounded deferred-acceptance observation
- **THEN** Change Complete does not integrate, complete, or clean up the earlier change and preserves its governed branch and recovery state

#### Scenario: Remote branch cleanup is governed
- **WHEN** local cleanup is eligible and a published governed branch remains
- **THEN** Change Complete deletes and verifies the exact remote ref only under explicit authority or an accepted repository policy and otherwise records it as retained
