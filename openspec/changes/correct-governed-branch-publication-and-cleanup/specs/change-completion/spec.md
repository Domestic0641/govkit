## MODIFIED Requirements

### Requirement: Change Complete integrates and cleans the governed lineage safely

Change Complete SHALL preserve reviewed-and-accepted delivery checkpoint **A** and, only after every available integration-policy, target, overlap, authority, dependency, and evidence guard passes, produce authorized completion checkpoint **C** as a descendant of **A** on the governed branch. Immediately before integration it SHALL recheck current facts against qualified target **T** and verify **A**, **C**, the authorized **A..C** completion effects, the proposed result, applicable repository merge and publication policies, changed-base semantic and evidence effects, cleanliness, recovery artifacts, active workspaces, and Git operation state. A permitted direct route SHALL create and verify no-fast-forward merge **M** whose first parent is **T** and second parent is **C**. A required-PR route SHALL require an allowed merge-commit method and verify that the host-created **M** has those exact parents and preserves **A**. Only after the actual integration result passes SHALL Completion update the qualified local target when necessary and safely remove the clean temporary worktree and merged local branch.

Before integration, Change Complete SHALL resolve the effective integration rule for the qualified repository and default branch. For GitHub it SHALL consume repository merge-strategy settings, active rules for the branch including applicable organization rulesets and allowed merge methods, and classic branch protection when it may apply. A required-pull-request rule SHALL select the pull-request integration route; incomplete, unavailable, contradictory, or identity-ambiguous evidence SHALL stop direct integration. A required-PR route SHALL stop if merge commits are disabled or disallowed. Repository rules SHALL constrain the route without granting Human Acceptance, publication, pull-request, merge, bypass, deletion, or setting-change authority.

After successful integration and eligible local cleanup, `balanced` and `always` SHALL require Change Complete to publish and verify the exact integrated default-branch result through the permitted route, then reconcile the exact remote governed branch only when its expected identity, containment, protection, and recovery predicates pass. `Manual` SHALL leave OSGK-issued publication and deletion dependent on separate exact authority. A required-PR route SHALL use the authorized PR and SHALL NOT issue a direct default-branch or bypass push.

Before an authorized GitHub PR merge, Change Complete SHALL inspect `delete_branch_on_merge` and ensure that no recovery state still depends on the topic ref. After merge it SHALL verify the actual remote ref. It SHALL record a verified already-absent ref without a duplicate deletion, apply ordinary cleanup authority and safety checks to a remaining ref, and retain an unsafe or unverifiable ref. The setting SHALL neither prove deletion nor grant OSGK cleanup authority.

On a direct-integration route, when remote completion effects are attempted, Change Complete SHALL create exactly one successor whose only tree change is the durable completion evidence recording the verified default publication and remote deletion or retained-ref result. It SHALL publish and independently verify that successor as the final default-branch tip. On a required-PR route, Change Complete SHALL create no bypassing direct successor or second change-specific PR; it SHALL use the durable GitHub pull-request and merge record plus independently verified refs for post-merge facts. Failure after safe integration publication SHALL preserve that result and exact recovery state without force, automatic retry, rollback, or another lifecycle record.

Conflicts, overlapping or semantic drift, prohibited merge commits, dirty or untracked state, failed integration, another active workspace, remote divergence, failed publication or verification, retained recovery dependency, or ambiguity SHALL stop the affected cleanup and retain exact recovery state. No policy SHALL authorize force push, force deletion, automatic conflict resolution, or repository-setting changes.

#### Scenario: Accepted lineage integrates locally
- **WHEN** direct local integration is permitted and authorized and every base, semantic, evidence, parent, policy, and cleanup predicate passes
- **THEN** Change Complete preserves **A**, verifies authorized descendant **C**, creates and verifies **M** with parents **T** and **C**, removes the clean temporary worktree, and deletes the merged local governed branch without force

#### Scenario: Completion effects descend from acceptance
- **WHEN** specification synchronization, archive, roadmap, link, validation, evidence, or checkpoint work is authorized after acceptance
- **THEN** Change Complete records those exact **A..C** effects, keeps **C** on the governed branch, and never treats **A** and **C** as interchangeable

#### Scenario: Balanced completion publishes and cleans the remote lineage
- **WHEN** `balanced` is selected, direct integration is permitted, and local integration and cleanup have succeeded
- **THEN** Change Complete publishes and verifies the integrated default-branch tip, deletes and verifies only an eligible contained remote governed branch, records the actual remote result in one evidence-only successor, and publishes and verifies that final default tip

#### Scenario: Always completion publishes and cleans the remote lineage
- **WHEN** `always` is selected, direct integration is permitted, and local integration and cleanup have succeeded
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
- **THEN** Change Complete follows the separately authorized pull-request and merge contract without changing the policy's checkpoint cadence, sends no direct default-branch or evidence-successor push, and verifies the resulting merge and refs

#### Scenario: Required pull request preserves the governed merge boundary
- **WHEN** a required PR is authorized, merge commits are allowed, and the host reports merge **M** with exact parents **T** and **C**
- **THEN** Change Complete verifies **A**, **C**, **M**, and the published default tip before eligible local or remote cleanup

#### Scenario: Required route cannot preserve the merge boundary
- **WHEN** effective rules allow only squash, rebase, linear history, or an unverifiable merge result
- **THEN** Change Complete stops without merging, bypassing the rule, changing settings, or cleaning the governed lineage

#### Scenario: GitHub automatically deletes the PR head
- **WHEN** the pre-merge recovery check passes, an authorized PR merge completes, and the expected head ref is absent afterward
- **THEN** Change Complete records the verified GitHub deletion and sends no duplicate deletion request

#### Scenario: GitHub setting or result is uncertain
- **WHEN** `delete_branch_on_merge`, effective protection, or the actual post-merge ref state cannot be resolved reliably
- **THEN** Change Complete retains the affected ref or stops before merge as applicable and reports the exact uncertainty without force or bypass

#### Scenario: Remote branch cleanup is governed
- **WHEN** local cleanup is eligible and a published governed branch remains
- **THEN** Change Complete deletes and verifies the exact remote ref under `balanced`, `always`, or separate explicit authority only after the integrated default branch is published and every expected-tip, containment, and recovery predicate passes; otherwise it records the ref as retained
