## REMOVED Requirements

### Requirement: GitHub automatic head deletion is verified without duplicate deletion
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use shared cleanup verifies actual ref absence and retains uncertain state; Completion creates no PR merge; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

## MODIFIED Requirements

### Requirement: Change Complete integrates and cleans the governed lineage safely
Change Complete SHALL preserve reviewed-and-accepted delivery checkpoint **A**
and, only after every available integration-policy, target, overlap,
authority, dependency, and evidence guard passes, produce authorized
completion checkpoint **C** as a descendant of **A** on the governed branch.

#### Scenario: Accepted lineage integrates locally
- **WHEN** direct local integration is permitted and authorized and every base, semantic, evidence, parent, policy, and cleanup predicate passes
- **THEN** Change Complete preserves **A**, verifies authorized descendant **C**, creates and verifies **M** with parents **T** and **C**, removes the clean temporary worktree, and deletes the merged local governed branch without force

#### Scenario: Completion effects descend from acceptance
- **WHEN** specification synchronization, archive, change-local link, validation, evidence, or checkpoint work is authorized after acceptance
- **THEN** Change Complete records those exact **A..C** effects, keeps **C** on the governed branch, and never treats **A** and **C** as interchangeable

#### Scenario: Balanced completion publishes and cleans the remote lineage
- **WHEN** `balanced` is selected, direct integration is permitted, and local integration and cleanup have succeeded
- **THEN** Change Complete publishes and verifies the integrated default-branch tip, deletes and verifies only an eligible contained remote governed branch, and creates no post-merge evidence successor or second default publication

#### Scenario: Always completion publishes and cleans the remote lineage
- **WHEN** `always` is selected, direct integration is permitted, and local integration and cleanup have succeeded
- **THEN** Change Complete publishes and verifies the integrated default-branch tip, deletes and verifies only an eligible contained remote governed branch, and creates no post-merge evidence successor or second default publication

#### Scenario: Manual completion has no standing remote effect
- **WHEN** `manual` is selected and no exact completion push or remote-deletion authority exists
- **THEN** Change Complete performs no remote mutation and records the retained remote state and its comparison-base consequence

#### Scenario: Changed base can affect accepted truth
- **WHEN** the latest default branch changes a genuine change-owned prerequisite, accepted requirement, source/API compatibility, approved effect, evidence premise or owner-visible accepted result
- **THEN** Change Complete preserves A and the unfinished lineage, retains the branch and worktree, and requalifies only affected accepted meaning and proof through existing lifecycle owners before integration; an unrelated or later roadmap-only status, pointer, item-link or strategic revision is not by itself a completion stop

#### Scenario: Remote completion predicate fails
- **WHEN** the integrated default update diverges, cannot be verified, or the remote governed branch is not the expected contained tip
- **THEN** Change Complete performs no force operation, preserves the safely published default result, and retains and reports the exact local and remote recovery identities without automatic retry or another publication

#### Scenario: Cleanup is ambiguous or fails
- **WHEN** any integration or cleanup predicate is absent, contradictory, unresolved, or fails
- **THEN** Change Complete reports the exact branch, tip, cleanliness, publication state, failed operation, and recovery owner and performs no force deletion

#### Scenario: Acceptance-evidence dependency remains outstanding
- **WHEN** a later suitable change has not yet supplied passing evidence for the change's bounded deferred-acceptance observation
- **THEN** Change Complete does not integrate, complete, or clean up the earlier change and preserves its governed branch and recovery state

#### Scenario: Pull-request collaboration remains independent
- **WHEN** repository rules require pull-request integration under any cadence
- **THEN** Completion stops with the restriction and no PR fallback or bypassing default push

#### Scenario: Required pull request preserves the governed merge boundary
- **WHEN** a required PR could preserve A/C but policy is not direct-eligible
- **THEN** Completion retains A and the unfinished lineage and performs no PR merge or cleanup dependent on it

#### Scenario: Required route cannot preserve the merge boundary
- **WHEN** effective rules allow only squash, rebase, linear history, or an unverifiable merge result
- **THEN** Change Complete stops without merging, bypassing the rule, changing settings, or cleaning the governed lineage

#### Scenario: GitHub automatically deletes the PR head
- **WHEN** a historical independently performed merge has already removed the expected topic ref
- **THEN** cleanup verifies absence without duplicate deletion and without granting a PR route

#### Scenario: GitHub setting or result is uncertain
- **WHEN** effective protection or the actual ref state cannot be resolved reliably
- **THEN** Completion stops the affected integration or cleanup and reports uncertainty without force or bypass

#### Scenario: Remote branch cleanup is governed
- **WHEN** local cleanup is eligible and a published governed branch remains
- **THEN** Change Complete deletes and verifies the exact remote ref under `balanced`, `always`, or separate explicit authority only after the integrated default branch is published and every expected-tip, containment, and recovery predicate passes; otherwise it records the ref as retained
### Requirement: Completion verifies merge parents on direct and required-PR routes
A permitted direct route SHALL create and verify no-fast-forward merge **M**
whose first parent is **T** and second parent is **C**. A required-PR policy result SHALL stop without a fallback; Completion retains its own direct merge procedure.

#### Scenario: Accepted lineage integrates locally
- **WHEN** direct local integration is permitted and authorized and every base, semantic, evidence, parent, policy, and cleanup predicate passes
- **THEN** Change Complete preserves **A**, verifies authorized descendant **C**, creates and verifies **M** with parents **T** and **C**, removes the clean temporary worktree, and deletes the merged local governed branch without force

#### Scenario: Required pull request preserves the governed merge boundary
- **WHEN** a required PR could preserve A/C but policy is not direct-eligible
- **THEN** Completion retains A and the unfinished lineage and performs no PR merge or cleanup dependent on it

### Requirement: Integration consumes the bounded Operations route result
Before integration, Change Complete SHALL consume Operations' bounded
integration-route result for the qualified repository and default branch. For
GitHub that result SHALL be limited to `direct-eligible`, `pull-request`,
`incompatible`, or `unresolved` and SHALL use repository merge-strategy
settings, active rules for the branch including applicable organization
rulesets and allowed merge methods, and classic branch protection when it may
apply.

#### Scenario: Required pull request preserves the governed merge boundary
- **WHEN** a required PR could preserve A/C but policy is not direct-eligible
- **THEN** Completion retains A and the unfinished lineage and performs no PR merge or cleanup dependent on it

#### Scenario: Required route cannot preserve the merge boundary
- **WHEN** effective rules allow only squash, rebase, linear history, or an unverifiable merge result
- **THEN** Change Complete stops without merging, bypassing the rule, changing settings, or cleaning the governed lineage
### Requirement: Unresolved protection evidence stops integration and rules grant no authority
Missing classic-protection evidence for a protected branch, including an HTTP
404 without an authoritative absence discriminator, SHALL remain unresolved. A
required-pull-request, incompatible or unresolved result SHALL stop integration without a PR fallback. Repository rules SHALL
constrain the route without granting Human Acceptance, publication,
pull-request, merge, bypass, deletion, or setting-change authority.

#### Scenario: Required route cannot preserve the merge boundary
- **WHEN** effective rules allow only squash, rebase, linear history, or an unverifiable merge result
- **THEN** Change Complete stops without merging, bypassing the rule, changing settings, or cleaning the governed lineage

#### Scenario: GitHub setting or result is uncertain
- **WHEN** effective protection or the actual ref state cannot be resolved reliably
- **THEN** Completion stops the affected integration or cleanup and reports uncertainty without force or bypass

### Requirement: Manual policy and required-PR routes limit remote effects
`Manual` SHALL leave OSGK-issued publication and deletion dependent on
separate exact authority. A required-PR policy result SHALL stop without a PR, direct default-branch or bypass push.

#### Scenario: Manual completion has no standing remote effect
- **WHEN** `manual` is selected and no exact completion push or remote-deletion authority exists
- **THEN** Change Complete performs no remote mutation and records the retained remote state and its comparison-base consequence

#### Scenario: Required pull request preserves the governed merge boundary
- **WHEN** a required PR could preserve A/C but policy is not direct-eligible
- **THEN** Completion retains A and the unfinished lineage and performs no PR merge or cleanup dependent on it

### Requirement: Verified refs establish remote completion without extra evidence commits
The verified merge/default ref and independently verified topic-ref presence
or absence SHALL establish the successful remote completion result. Change
Complete SHALL create no post-merge evidence successor, second default
publication, tag, note, side branch, registry, or hidden state for those
observations. A required-PR policy result SHALL stop rather than produce an integration result.

#### Scenario: Remote branch cleanup is governed
- **WHEN** local cleanup is eligible and a published governed branch remains
- **THEN** Change Complete deletes and verifies the exact remote ref under `balanced`, `always`, or separate explicit authority only after the integrated default branch is published and every expected-tip, containment, and recovery predicate passes; otherwise it records the ref as retained

#### Scenario: Required pull request preserves the governed merge boundary
- **WHEN** a required PR could preserve A/C but policy is not direct-eligible
- **THEN** Completion retains A and the unfinished lineage and performs no PR merge or cleanup dependent on it

## ADDED Requirements

### Requirement: Completion invokes shared cleanup without replacing its merge procedure
After its independently qualified integration, Completion SHALL invoke osgk branch-cleanup for the exact change branch at the final eligible cleanup boundary. It SHALL retain A/C/T/M, archive and historical-roadmap safeguards and its existing merge procedure. It SHALL report retained Paseo or unsafe state and preserve verified publication on cleanup failure.

#### Scenario: Direct completion succeeds
- **WHEN** Completion verifies its own integration and applicable publication result
- **THEN** it invokes shared cleanup, verifies eligible removals and records all retained state without using osgk integrate

#### Scenario: Manual completion lacks remote authority
- **WHEN** local completion is qualified but remote mutation is not authorized
- **THEN** the command performs no remote deletion and the result reports that limitation

#### Scenario: Paseo holds the branch
- **WHEN** the completed change workspace remains human-managed
- **THEN** cleanup retains the workspace, backing worktree and held branch

#### Scenario: Cleanup fails
- **WHEN** verified publication is followed by removal failure or uncertainty
- **THEN** Completion preserves publication and reports exact residue without force, rollback or another default publication

### Requirement: Local completion supplies its qualified default explicitly
Completion SHALL supply its already-qualified local default branch and M to local-only cleanup, which SHALL verify that ref equals M without remote access. It SHALL NOT infer default from origin or primary's current branch, and SHALL preserve canonical release and caller/primary protection.

#### Scenario: Local result uses a non-origin topology
- **WHEN** Completion has a qualified local default/M independent of remote naming
- **THEN** it supplies that exact branch and cleanup performs no remote operation
