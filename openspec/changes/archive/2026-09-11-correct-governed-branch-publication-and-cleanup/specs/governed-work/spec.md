## MODIFIED Requirements

### Requirement: Governed publication uses a qualified repository policy

Operations SHALL support `manual`, `balanced`, and `always` publication policies. The selected policy SHALL be recorded under `Repository publication policy` in the project-owned portion of root `AGENTS.md`, outside the managed OSGK block, or explicitly scoped to one change when the owner declines persistence. `Balanced` SHALL be the recommended policy for a new selection, but the recommendation SHALL NOT act as a default, establish credentials, or supply authority before the owner selects it.

`Manual` SHALL perform no push, pull request, merge, repository-setting change, or remote deletion without exact authority for that action. It SHALL NOT determine whether a remote comparison base is current. `Balanced` SHALL keep speculative working commits local, publish and verify an exact governed checkpoint when Paseo or another remote consumer needs it, and after successful completion publish and verify the integrated repository default branch and reconcile a verified integrated remote change branch when one exists. `Always` SHALL publish and verify every durable governed checkpoint and SHALL perform the same completion publication and cleanup as `balanced`. Pull-request collaboration SHALL be an independent repository requirement or owner choice rather than a publication-policy value, while an effective repository rule SHALL constrain the permitted integration route.

For a qualified GitHub repository, Operations SHALL return only `direct-eligible`, `pull-request`, `incompatible`, or `unresolved` after resolving the repository and default branch and inspecting the minimum inputs needed to preserve the governed merge contract: repository merge-strategy settings, all active rules returned for the branch including applicable organization rulesets and allowed merge methods, and classic branch protection when it may apply. A ruleset `pull_request` rule or classic required-pull-request protection SHALL require the pull-request route. An empty ruleset listing or HTTP 404 from classic-protection inspection SHALL NOT establish that classic protection is absent when the branch is protected. Unavailable, contradictory, incomplete, or identity-ambiguous evidence SHALL remain unresolved; unavailable classic constraints that could affect merge-commit compatibility SHALL stop integration rather than infer permission. A known active rule that restricts updates to bypass actors or requires an unsupported integration route SHALL return `incompatible` or `unresolved` rather than `direct-eligible`; this change SHALL NOT add merge-queue support. A required-PR route SHALL be incompatible when merge commits are disabled or disallowed. Repository settings SHALL NOT grant credentials, publication authority, Human Acceptance, merge authority, bypass authority, or permission for another external effect.

Operations SHALL treat GitHub's `delete_branch_on_merge` as optional observable automation. Before an authorized pull-request merge, it SHALL inspect the setting and verify that no retained recovery dependency requires the topic ref. After merge it SHALL inspect the actual ref: verified absence attributable to the merge SHALL be recorded without a duplicate deletion; a remaining ref SHALL receive the ordinary expected-tip, containment, protection, recovery, and authority checks; and an unknown or unsafe result SHALL retain the ref. The setting alone SHALL NOT prove that deletion occurred or authorize OSGK deletion.

The legacy values `local-only`, `publish-on-reliance`, and `pull-request` SHALL NOT be interpreted as any new policy or as authority for the new completion effects. An existing repository using one of those values SHALL require explicit owner migration. An absent declaration SHALL cause Change Initiate to explain the three practical outcomes, recommend `balanced`, ask which policy applies to the current change, and separately ask whether to persist it. A declined persistence request SHALL leave the selection change-scoped and cause a later Initiate to ask again while no valid declaration exists.

A Paseo or other remote-aware comparison, view, or review that derives change identity from a published default branch SHALL count as remote reliance. Before representing a governed branch as bounded to its own change, the workflow SHALL verify that the consumer's comparison base contains the qualified local base. Under `balanced` or `always`, the workflow SHALL publish the exact authorized checkpoint needed to make the view truthful. Under `manual`, it SHALL perform an exact publication only when separately authorized. Under every policy, a verified sufficient relationship SHALL be reported as current; only an insufficient or unknown relationship that cannot be corrected safely SHALL be reported as unable to establish a bounded diff.

Operations SHALL own one canonical publishing-destination rule used by outbound handoff, Execute, Review publication, amendment safety, Completion, and every other publisher: `branch.<name>.pushRemote`, then `remote.pushDefault`, then `branch.<name>.remote`, otherwise the sole compatible remote for the already-qualified repository, always using the same-named remote branch. Every push SHALL use that result, require one qualified repository and destination, use explicit local and remote refs without force, verify the expected remote predecessor and exact resulting remote tip, and stop on ambiguity, divergence, missing authority, or failed verification. Consumers SHALL reference this rule rather than independently restating variants. A policy SHALL authorize only its named routine effects. It SHALL NOT authorize pull-request creation, repository-setting changes, history rewriting, force deletion, or a remote operation outside the qualified repository and refs.

#### Scenario: Manual leaves speculative and completion state local
- **WHEN** `manual` is selected and no exact remote action is separately authorized
- **THEN** the workflow performs no remote mutation and reports an insufficient or unknown remote-aware comparison relationship without mislabeling a verified current base

#### Scenario: Manual separately authorizes publication
- **WHEN** `manual` is selected and the owner supplies exact authority for one safe publication
- **THEN** the workflow performs and verifies only that publication without treating the policy as standing authority for another remote effect

#### Scenario: Local speculative work continues
- **WHEN** `balanced` is selected and a working commit has no remote consumer or durable-checkpoint publication requirement
- **THEN** the workflow leaves it local and creates no remote branch merely because the governed branch exists

#### Scenario: Balanced publishes on remote reliance
- **WHEN** `balanced` is selected and an exact checkpoint is needed for Paseo, cross-machine review or handoff, remote-cited evidence, downstream work, a pull request, or remote integration
- **THEN** the workflow publishes and verifies that checkpoint without publishing earlier speculative commits as separate remote tips

#### Scenario: Checkpoint needs remote reliance
- **WHEN** an exact checkpoint will be used by a qualified remote-aware consumer, cross-machine review or handoff, remote-cited evidence, downstream work, a pull request, or remote integration
- **THEN** `balanced` or `always` publishes and verifies the bound ref according to its cadence, while `manual` requires separate exact authority

#### Scenario: Always publishes each durable checkpoint
- **WHEN** `always` is selected and a governed workflow creates a durable checkpoint
- **THEN** the workflow publishes and verifies that exact checkpoint before a remote consumer or later lifecycle action relies on it

#### Scenario: New selection recommends balanced
- **WHEN** Change Initiate finds no valid repository publication declaration
- **THEN** it explains `manual`, `balanced`, and `always`, recommends `balanced`, and asks separately whether the owner's selection should be persisted

#### Scenario: Change has no repository publication declaration
- **WHEN** Change Initiate runs and root `AGENTS.md` contains no valid project-owned `Repository publication policy` declaration
- **THEN** the workflow asks for the owner's policy selection for that change and separately asks whether to preserve it in the named declaration without treating either answer as credentials or broader external-effect authority

#### Scenario: Owner declines repository persistence
- **WHEN** the owner selects a publication policy for the current change but declines to record it in root `AGENTS.md`
- **THEN** the workflow keeps the selection scoped to that change and asks again on a later Change Initiate while the declaration remains absent or invalid

#### Scenario: Local review needs no remote availability
- **WHEN** `balanced` is selected, a substantive reviewer can inspect the exact local checkpoint in the same repository, and no remote-aware or other declared remote consumer exists
- **THEN** the checkpoint becomes immutable through review reliance but the policy performs no push

#### Scenario: Legacy declaration requires explicit migration
- **WHEN** Change Initiate finds `local-only`, `publish-on-reliance`, or `pull-request` in the repository publication declaration
- **THEN** it treats the value as migration input rather than new remote authority and obtains an explicit `manual`, `balanced`, or `always` selection before relying on the policy

#### Scenario: Pull request is independent
- **WHEN** a repository rule or owner decision requires a pull request
- **THEN** the workflow applies that collaboration requirement alongside the selected publication cadence without changing the cadence's other effects

#### Scenario: Effective GitHub rule requires a pull request
- **WHEN** active rules for the qualified default branch or applicable classic branch protection require pull-request integration
- **THEN** the workflow publishes the governed topic checkpoint according to its cadence and uses the authorized pull-request route without a direct default-branch push or bypass

#### Scenario: GitHub integration rule is unresolved
- **WHEN** effective rules cannot be tied reliably to the qualified repository and default branch or protected-branch evidence is incomplete or contradictory
- **THEN** the workflow stops direct integration and reports the unresolved rule without treating an empty repository-ruleset list as permission

#### Scenario: Classic protection cannot be distinguished from missing access
- **WHEN** branch metadata reports the qualified branch protected, active rules are visible, and classic-protection inspection returns HTTP 404 without an authoritative absence discriminator
- **THEN** the workflow reports the integration route unresolved and does not infer that classic protection is absent

#### Scenario: Active rule requires bypass or an unsupported route
- **WHEN** an active rule such as `update` restricts updates to bypass actors or `merge_queue` requires an integration route OSGK does not support
- **THEN** the workflow reports the route incompatible or unresolved and performs no direct update, bypass, setting change, or unsupported integration

#### Scenario: GitHub required PR disallows merge commits
- **WHEN** a pull request is required and repository metadata or an effective rule disables or disallows the merge-commit method needed to preserve governed checkpoints
- **THEN** the workflow reports the incompatible setting and performs no merge, bypass, setting change, or cleanup

#### Scenario: First publication has no upstream
- **WHEN** publication is authorized, the governed branch has no tracking configuration, the repository identity is qualified, and exactly one compatible publishing remote exists
- **THEN** the workflow resolves the same-named remote branch, performs the exact-ref push and verification, and does not ask the owner to choose routine Git mechanics

#### Scenario: Remote branch diverged
- **WHEN** the remote ref does not have the expected predecessor or cannot be reconciled with the bound lineage
- **THEN** the agent performs no force push or automatic reconciliation and retains and reports both tips for qualified recovery

### Requirement: Governed integration cleans only verified safe local state

Integration of a governed change branch SHALL preserve its relied-upon commit identities and create a verified no-fast-forward merge boundary when the qualified integration target permits merge commits. A permitted direct route SHALL create and verify that boundary locally before publication. A required-PR route SHALL require an allowed merge-commit method and SHALL verify the resulting remote merge identity, exact parents, and preserved checkpoints before cleanup. Squash, rebase, an incompatible linear-history rule, or a merge result whose parents cannot be verified SHALL NOT satisfy this checkpoint-preserving integration contract. The workflow SHALL scope the rule to governed change integration and SHALL NOT change repository settings, mandate a pull request, bypass a rule, or impose the method on unrelated branches.

Local cleanup SHALL occur only after verifying the integrated completion tip **C** and preserved accepted checkpoint **A** are present in the actual local or remote integration result; the integration target and parents are exact; the worktree is clean; no untracked recovery artifacts exist; no other active workspace needs the branch; and no unresolved or ambiguous Git operation remains. It SHALL then update the qualified local target to the verified integration result when necessary and safe, and use ordinary Git worktree removal and merged local-branch deletion without force. Failure or uncertainty SHALL retain the branch and worktree and report exact branch, tip, cleanliness, publication state, failed operation, and recovery owner.

Before integration, the completion tip SHALL contain or descend from every recovery checkpoint whose content remains necessary to the completed result. A recovery checkpoint left outside the proposed integration ancestry SHALL block cleanup until it is incorporated through an authorized descendant or retained through an explicitly qualified continuing branch.

The final no-fast-forward merge commit SHALL be the integration boundary for the governed change. On a direct route, before that merge identity becomes relied upon or published, Completion MAY finalize its message without changing its tree or parents after verified local cleanup so the durable Git record can name the actual local integration and cleanup result. On a PR route, the host creates the merge identity, so OSGK SHALL verify rather than amend it. Completion SHALL NOT bypass the qualified route merely to record facts learned after the merge.

After successful integration and eligible local cleanup, `balanced` and `always` SHALL publish and verify the exact integrated default-branch result through the permitted direct or pull-request route and SHALL reconcile the exact remote governed branch when it exists, is fully contained in the published integration result, matches the expected tip, and no retained recovery state depends on it. `Manual` SHALL require separate exact authority for OSGK-issued remote operations. Any failed predicate SHALL retain the remote ref and report the exact recovery condition; no policy SHALL authorize force deletion. A configured GitHub merge may itself remove the head branch after an authorized merge, so that possible effect SHALL be disclosed and recovery-qualified before merge under every cadence.

The verified merge/default ref and independently verified topic-ref presence or absence SHALL establish the successful remote completion result. Completion SHALL create no post-merge evidence successor, second default publication, tag, note, side branch, registry, or hidden state for those observations. When an effective rule requires a pull request, the durable GitHub pull-request and merge record plus independently verified refs SHALL carry the result. A partial remote failure SHALL preserve the safe publication, retain and report the exact remote ref and recovery condition, and perform no force operation, automatic retry, or rollback.

Git and OpenSpec SHALL remain the live operational and lifecycle sources. Operations SHALL durably record only the initial binding, relied-upon checkpoints, consequential publication, integration, and cleanup results, and exact facts required to recover from an abnormal stop. It SHALL NOT maintain a parallel disposition state machine in prose.

Historical cleanup SHALL be an explicitly invoked Operations maintenance procedure and SHALL NOT be a prerequisite, stage, proof obligation, or acceptance condition of ordinary Change Complete. It SHALL begin with an exact read-only inventory and remove only a clean worktree contained in the intended repository and a local branch already merged into the selected local target, using ordinary worktree removal followed by merged branch deletion. Remote deletion SHALL additionally require exact or standing authority, current remote inspection, and proof that the remote branch tip is contained in the published default branch. Dirty, occupied, unmerged, divergent, missing, or ambiguous state SHALL be retained and reported. `git worktree prune` SHALL be limited to inspected administrative records for already-missing directories, use a dry-run before mutation, and SHALL NOT substitute for worktree removal or branch deletion.

#### Scenario: Recovery checkpoint is outside the integration tip
- **WHEN** a recovery checkpoint contains necessary facts or changes but is not an ancestor of proposed completion tip **C**
- **THEN** Completion blocks integration or cleanup until the result uses an authorized descendant that preserves it or records an exact continuing recovery branch

#### Scenario: Integration and cleanup facts become known after merge
- **WHEN** local integration and cleanup succeed and the provisional merge commit remains unpublished, dependency-free `HEAD`
- **THEN** Completion finalizes that merge commit's message with the actual integration and cleanup result, re-verifies its unchanged tree and exact parents, and creates no follow-up lifecycle commit on the integration branch

#### Scenario: Clean local integration completes
- **WHEN** a direct route is permitted and accepted checkpoint **A**, completion tip **C**, authorized **A..C** effects, exact no-fast-forward merge parents **T** and **C**, clean worktree, absence of recovery artifacts, inactive workspace status, and resolved Git state are all verified
- **THEN** the workflow removes the temporary worktree through ordinary Git and deletes the merged local governed branch

#### Scenario: Pull-request integration preserves governed checkpoints
- **WHEN** a pull request is required, merge commits are allowed, every OSGK and repository gate passes, and the host reports an integrated result with exact parents **T** and **C**
- **THEN** the workflow verifies preserved checkpoint **A**, merge identity and parents, updates the qualified local target safely, and only then performs eligible local cleanup

#### Scenario: Repository merge method is incompatible
- **WHEN** the effective repository rules permit only squash, rebase, linear history, or another result that cannot preserve and verify the governed checkpoints and merge parents
- **THEN** the workflow reports the incompatibility and performs no merge, bypass, setting change, or cleanup

#### Scenario: Balanced completion advances the remote base
- **WHEN** `balanced` is selected, the direct-integration route is permitted, and local integration and cleanup succeed
- **THEN** Completion publishes and verifies the integrated default-branch tip, deletes and verifies an eligible contained remote governed branch, and creates no post-merge evidence successor or second default publication

#### Scenario: Always completion advances the remote base
- **WHEN** `always` is selected, the direct-integration route is permitted, and local integration and cleanup succeed
- **THEN** Completion publishes and verifies the integrated default-branch tip, deletes and verifies an eligible contained remote governed branch, and creates no post-merge evidence successor or second default publication

#### Scenario: Remote topic deletion fails after default publication
- **WHEN** the integrated default branch is published but eligible remote topic deletion fails or cannot be verified
- **THEN** Completion preserves the safe default publication, retains and reports the exact remote ref and recovery condition, and performs no force deletion, automatic retry, or another publication

#### Scenario: Manual completion lacks remote authority
- **WHEN** `manual` is selected and no exact completion push or remote-deletion authority exists
- **THEN** local completion performs no remote mutation and reports the retained remote state and any stale remote-aware comparison consequence

#### Scenario: Remote branch exists without deletion authority
- **WHEN** local cleanup is eligible, a published branch exists, and `manual` supplies no exact remote-deletion authority
- **THEN** the local result may complete while the remote branch is retained and reported

#### Scenario: Qualified automatic remote deletion applies
- **WHEN** verified integration and cleanup predicates pass and `balanced` or `always` authorizes deletion of the exact expected remote governed branch contained in the published default branch
- **THEN** the workflow deletes that remote ref, independently verifies its absence, and records its cleaned disposition

#### Scenario: GitHub automatically deletes the merged head branch
- **WHEN** an authorized pull-request merge occurs after recovery eligibility is verified and the expected remote topic ref is absent afterward
- **THEN** the workflow verifies and records the absent ref from the GitHub merge result and sends no duplicate deletion

#### Scenario: GitHub automatic deletion is configured but prevented
- **WHEN** `delete_branch_on_merge` is enabled but a repository rule or another observable condition leaves the topic ref present
- **THEN** the workflow treats the ref as present and applies normal cleanup authority and safety checks without claiming that configuration proves deletion

#### Scenario: Recovery needs the topic ref before merge
- **WHEN** GitHub may automatically delete the PR head branch and retained recovery state still depends on that ref
- **THEN** the workflow blocks merge until the dependency is preserved in another qualified recovery container

#### Scenario: Dirty worktree blocks cleanup
- **WHEN** the worktree contains modified, deleted, staged, or untracked recovery state
- **THEN** cleanup retains the branch and worktree and reports their exact recovery facts without force deletion

#### Scenario: Historical clean merged container is eligible
- **WHEN** an authorized historical-cleanup run verifies a contained clean worktree and its branch is already merged into the selected local target
- **THEN** it removes that exact worktree and deletes that exact local branch through ordinary non-force operations

#### Scenario: Historical remote branch is eligible
- **WHEN** an authorized historical-cleanup run verifies the expected remote branch tip is contained in the published default branch
- **THEN** it deletes and verifies only that exact remote ref under applicable standing or explicit authority

#### Scenario: Historical state is unsafe or ambiguous
- **WHEN** a historical worktree or branch is dirty, occupied, unmerged, divergent, missing, or ambiguous
- **THEN** cleanup preserves it and reports the exact unresolved state without force or an age-based deletion decision

#### Scenario: Stale worktree metadata is reported
- **WHEN** read-only inventory finds a missing worktree directory whose administrative record is reported as prunable
- **THEN** Operations distinguishes it from an active workspace or branch, inspects a prune dry-run, and prunes only under exact cleanup authority
