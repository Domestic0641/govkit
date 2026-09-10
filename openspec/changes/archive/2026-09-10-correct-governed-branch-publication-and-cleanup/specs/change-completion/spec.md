## MODIFIED Requirements

### Requirement: Change Complete integrates and cleans the governed lineage safely

Change Complete SHALL preserve reviewed-and-accepted delivery checkpoint **A** and, only after every available integration-policy, target, overlap, authority, dependency, and evidence guard passes, produce authorized completion checkpoint **C** as a descendant of **A** on the governed branch. Immediately before integration it SHALL recheck current facts against qualified target **T** and verify **A**, **C**, the authorized **A..C** completion effects, the proposed result, exact merge parents, applicable repository merge and publication policies, changed-base semantic and evidence effects, cleanliness, recovery artifacts, active workspaces, and Git operation state. When eligible, it SHALL create no-fast-forward merge **M** whose first parent is **T** and second parent is **C**, preserve **A** unchanged, verify the integrated result and durable completion evidence, and remove only the clean temporary local worktree and merged local branch.

After successful integration and local cleanup, `balanced` and `always` SHALL require Change Complete to push the exact integrated default-branch tip through an explicit non-force ref mapping, verify its expected remote predecessor and exact resulting tip, then delete and verify the exact remote governed branch only when it exists, matches the expected governed tip, is contained in the published integration result, and is not needed for retained recovery. `Manual` SHALL leave both actions dependent on separate exact authority. A pull request or repository merge rule SHALL compose independently with these publication policies.

When remote completion effects are attempted, Change Complete SHALL create exactly one successor whose only tree change is the durable completion evidence recording the verified default publication and remote deletion or retained-ref result. It SHALL publish and independently verify that successor as the final default-branch tip. The no-fast-forward merge SHALL remain the integration boundary, while this successor SHALL be the terminal governed completion checkpoint. Failure after the initial default publication SHALL preserve that safe result, record the exact recovery state in the successor, and SHALL NOT force, automatically retry, roll back the publication, or create another lifecycle record.

Conflicts, overlapping or semantic drift, prohibited merge commits, dirty or untracked state, failed integration, another active workspace, remote divergence, failed publication or verification, retained recovery dependency, or ambiguity SHALL stop the affected cleanup and retain exact recovery state. No policy SHALL authorize force push, force deletion, automatic conflict resolution, or repository-setting changes.

#### Scenario: Accepted lineage integrates locally
- **WHEN** local integration is authorized and every base, semantic, evidence, parent, policy, and cleanup predicate passes
- **THEN** Change Complete preserves **A**, verifies authorized descendant **C**, creates and verifies **M** with parents **T** and **C**, removes the clean temporary worktree, and deletes the merged local governed branch without force

#### Scenario: Completion effects descend from acceptance
- **WHEN** specification synchronization, archive, roadmap, link, validation, evidence, or checkpoint work is authorized after acceptance
- **THEN** Change Complete records those exact **A..C** effects, keeps **C** on the governed branch, and never treats **A** and **C** as interchangeable

#### Scenario: Balanced completion publishes and cleans the remote lineage
- **WHEN** `balanced` is selected and local integration and cleanup have succeeded
- **THEN** Change Complete publishes and verifies the integrated default-branch tip, deletes and verifies only an eligible contained remote governed branch, records the actual remote result in one evidence-only successor, and publishes and verifies that final default tip

#### Scenario: Always completion publishes and cleans the remote lineage
- **WHEN** `always` is selected and local integration and cleanup have succeeded
- **THEN** Change Complete publishes and verifies the integrated default-branch tip, deletes and verifies only an eligible contained remote governed branch, records the actual remote result in one evidence-only successor, and publishes and verifies that final default tip

#### Scenario: Manual completion has no standing remote effect
- **WHEN** `manual` is selected and no exact completion push or remote-deletion authority exists
- **THEN** Change Complete performs no remote mutation and records the retained remote state and its comparison-base consequence

#### Scenario: Changed base can affect accepted truth
- **WHEN** the default branch advanced in a way that changes a dependency, accepted requirement, assumption, evidence basis, roadmap relationship, or owner-visible result
- **THEN** Change Complete retains the branch and worktree and routes only affected reconciliation and proof through existing lifecycle owners before integration

#### Scenario: Remote completion predicate fails
- **WHEN** the integrated default update diverges, cannot be verified, or the remote governed branch is not the expected contained tip
- **THEN** Change Complete performs no force operation, retains the affected remote ref, records the exact local and remote recovery identities in the one completion-record successor when the default integration is already safely published, and publishes that result without automatic retry

#### Scenario: Cleanup is ambiguous or fails
- **WHEN** any integration or cleanup predicate is absent, contradictory, unresolved, or fails
- **THEN** Change Complete reports the exact branch, tip, cleanliness, publication state, failed operation, and recovery owner and performs no force deletion

#### Scenario: Acceptance-evidence dependency remains outstanding
- **WHEN** a later suitable change has not yet supplied passing evidence for the change's bounded deferred-acceptance observation
- **THEN** Change Complete does not integrate, complete, or clean up the earlier change and preserves its governed branch and recovery state

#### Scenario: Pull-request collaboration remains independent
- **WHEN** repository rules require pull-request integration under any selected publication policy
- **THEN** Change Complete follows the separately qualified pull-request and merge contract without changing the policy's checkpoint cadence or safety checks

#### Scenario: Remote branch cleanup is governed
- **WHEN** local cleanup is eligible and a published governed branch remains
- **THEN** Change Complete deletes and verifies the exact remote ref under `balanced`, `always`, or separate explicit authority only after the integrated default branch is published and every expected-tip, containment, and recovery predicate passes; otherwise it records the ref as retained
