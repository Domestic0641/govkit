## MODIFIED Requirements

### Requirement: Governed change work passes one shared workspace admission

When Paseo is the active outer harness, Governance SHALL require the canonical shared Paseo workspace-admission procedure before any change-relative scaffold, protected planning write, implementation, presiding review record, acceptance record, or completion mutation. Admission SHALL qualify the declared capability contract for the selected provider/session against provider availability; those capabilities are a declared baseline rather than an independent runtime probe, and a failed declared capability or concrete incompatible evidence SHALL block before mutation with exact diagnostics. CLI `0.8.0`, daemon `0.8.0`, and iOS `0.8.0` SHALL remain the tested baseline, while different or absent version identities SHALL produce warnings rather than block admission. Admission SHALL assume compatibility when required capabilities pass and no concrete incompatible behavior is known; a failed capability or concrete incompatible evidence SHALL block before mutation with exact diagnostics. Command availability alone SHALL NOT establish compatibility. Provider qualification SHALL evaluate the selected Codex or Pi provider/session and the required capabilities; model identity SHALL NOT be a universal admission gate, and concluding that a specific model is unsupported SHALL require model-specific incompatible evidence. A recorded installed-default model failure with an explicit known-working fallback SHALL remain bounded tested-journey evidence rather than a general allowlist. When Paseo is not the active outer harness, Governance SHALL preserve the supported native Codex or Pi adapter and SHALL NOT require Paseo installation or placement. Operations SHALL own Git identity, branch, checkpoint, worktree, cleanliness, publication, and ambiguity checks. The harness workspace adapter SHALL own Paseo project/workspace identity, compatibility and capability qualification, creation, reuse, manual handoff, archive, and restore behavior. Lifecycle consumers SHALL reference those owners and retain only their phase-specific trigger and consequence. When the governance adapter supplies an exact governed workspace and branch identity, harness placement SHALL preserve that identity and SHALL NOT request automatic naming of it as part of OSGK-managed creation. After workspace identity postconditions pass, OSGK SHALL return a copyable manual fresh-session handoff for Codex and Pi on every platform and SHALL NOT automatically start, resume, configure, or monitor a replacement provider agent.

While Paseo hosts governed change work, the repository Local checkout SHALL remain on its qualified default branch. Questions, Feedback, read-only qualification, and roadmap work MAY use Local under their existing authority, but Paseo-hosted active-change mutation SHALL use exactly one canonical Paseo-owned workspace on `change/<change-name>`. A change-relative mutation requested while the current workspace is the matching, current repository Local checkout SHALL NOT receive an admitting admission outcome. For that state admission SHALL return a placement correction onto the same branch and checkpoint: the exact existing Paseo-owned workspace when one exists, workspace creation with existing-branch semantics when it does not and the established branch and required checkpoint are available, and a blocking result that preserves state when they are not. Admission SHALL NOT admit the Local workspace and SHALL NOT shift routine placement back to the owner. An internal isolated Stage 1 reviewer SHALL consume the frozen contained packet through the sanctioned harness mechanism without creating another durable branch, worktree, or Paseo workspace. A genuinely cross-machine or owner-operated external reviewer SHALL use an exact verified remote checkpoint when that route requires publication.

#### Scenario: Current agent is already correctly placed
- **WHEN** Paseo is the active outer harness and workspace admission verifies that the current agent belongs to the one canonical Paseo workspace at the qualified branch and checkpoint
- **THEN** the consumer continues without creating or moving any workspace

#### Scenario: Native provider route remains supported
- **WHEN** Codex or Pi is operating through its supported native harness rather than through Paseo
- **THEN** Governance uses that native adapter and does not require a Paseo project, workspace, replacement agent, or archive operation

#### Scenario: Paseo version differs from the tested baseline
- **WHEN** the installed CLI, daemon/server, or active-client identity is absent or differs from the tested baseline while required capabilities pass and no concrete incompatibility is known
- **THEN** workspace admission reports a compatibility warning and continues

#### Scenario: Paseo behavior is incompatible
- **WHEN** a required capability fails or concrete incompatible behavior is recorded
- **THEN** workspace admission stops before mutation with the observed evidence and recovery route

#### Scenario: Pi model differs from the tested journey
- **WHEN** the selected Pi provider/session is available and every required capability passes, the model differs from the explicit model used in the tested journey, and no model-specific incompatibility is recorded
- **THEN** admission continues with a compatibility note instead of blocking on model identity

#### Scenario: Model-specific incompatibility is recorded
- **WHEN** concrete evidence shows that one specific provider model cannot perform a required capability
- **THEN** admission blocks that exact model with the observed evidence while other models remain subject to provider/session and capability qualification

#### Scenario: Exact workspace exists elsewhere
- **WHEN** the requested governed action is authorized, the current agent is elsewhere, and exactly one clean registered Paseo workspace matches the qualified branch and checkpoint
- **THEN** the harness verifies that workspace and returns an exact manual fresh-session handoff without starting, resuming, configuring, or monitoring another agent

#### Scenario: Established branch lacks a workspace
- **WHEN** exactly one qualified established local or published change branch exists but its Paseo workspace is absent
- **THEN** the harness creates one workspace with existing-branch checkout semantics, verifies it, returns the manual handoff, and does not create another durable branch or launch a provider

#### Scenario: Later phase lacks the established lineage
- **WHEN** a post-initiation consumer cannot resolve the qualified branch or an unpublished required checkpoint is unavailable
- **THEN** it stops without recreating the change from the default branch

#### Scenario: Placement is ambiguous or unsafe
- **WHEN** repository, branch, checkpoint, workspace, ownership, dirt, divergence, provider support, or Git operation state is missing, conflicting, or ambiguous
- **THEN** the workflow preserves state and returns only the exact consequential owner decision or concrete blocker instead of guessing, moving refs, deleting state, or asking the owner to perform routine workspace administration

#### Scenario: Read-only question begins outside the change workspace
- **WHEN** a Question or Feedback requires no authoritative change-relative mutation
- **THEN** Governance may answer from Local or another qualified read-only source without launching a replacement agent

#### Scenario: Internal isolated reviewer consumes the frozen packet
- **WHEN** internal isolated Stage 1 is selected and the sanctioned harness mechanism can consume the exact frozen contained packet
- **THEN** the reviewer writes nothing and creates no durable branch, worktree, or Paseo workspace while the presiding agent retains the canonical workspace

#### Scenario: External reviewer requires remote access
- **WHEN** genuinely cross-machine or owner-operated external review is selected and exact publication and access are separately authorized and verified
- **THEN** the reviewer reads the exact remote checkpoint and bounded packet without creating a repository resource controlled by the presiding workflow

#### Scenario: Local current-match change mutation is refused
- **WHEN** Paseo is the active outer harness, a change-relative mutation is requested, and the current workspace is the repository Local checkout whose branch and checkpoint match the requested change
- **THEN** admission returns a placement correction for that same branch and checkpoint and never returns an admitting outcome for the Local workspace

#### Scenario: Local refusal corrects placement without routine owner administration
- **WHEN** change mutation is refused from the current matching Local workspace and exactly one qualified Paseo-owned workspace exists for the same branch and checkpoint
- **THEN** admission directs the run to that exact workspace instead of admitting Local or asking the owner to perform routine placement

#### Scenario: Local refusal without a qualified checkpoint preserves state
- **WHEN** change mutation is refused from the current matching Local workspace, no qualified Paseo-owned workspace exists, and the established branch lacks an available qualified checkpoint
- **THEN** admission blocks with the observed facts and preserves state rather than mutating Local or recreating the change from the default branch

## ADDED Requirements

### Requirement: Paseo applicability is self-detected by a fail-safe probe

The Paseo admission command SHALL expose a fail-safe applicability probe that requires no Paseo executable on `PATH`, has no side effects on repository, workspace, environment, or Paseo state, always exits `0`, and returns exactly one of `not-paseo`, `paseo-active`, or `paseo-present-unusable`. Launcher resolution SHALL prefer a nonempty host-supplied `PASEO_CLI` after validating that it names a launchable file and SHALL otherwise fall back to resolving `paseo` on `PATH`; every later Paseo invocation SHALL use that resolved launcher. It SHALL hard-code no installation directory and SHALL report invalid explicit launchers separately from absent fallback resolution. The probe SHALL derive its evidence from the Paseo harness environment the host exports and from that launcher resolution, SHALL report the fields it observed and the reason for its outcome, and SHALL treat absent, mismatched, inherited, or stale observations conservatively. When no Paseo harness evidence is present, the probe SHALL return `not-paseo` as its fail-safe default. The probe SHALL NOT require caller-supplied client, client-version, provider, change, or checkpoint inputs, SHALL NOT depend on OpenSpec state, and SHALL NOT invoke Paseo or require the launcher to execute successfully.

#### Scenario: No Paseo evidence is fail-safe
- **WHEN** the probe runs with no Paseo harness evidence and no Paseo executable available
- **THEN** it exits `0` with `not-paseo` and records the absent evidence instead of failing the run

#### Scenario: An active Paseo harness is detected
- **WHEN** Paseo harness evidence is present and consistent with a validated `PASEO_CLI` launcher or, when that variable is absent, a Paseo executable resolvable on `PATH`
- **THEN** the probe returns `paseo-active`, records the selected launcher and its source, and later Paseo calls use that launcher

#### Scenario: Present but unusable Paseo state is reported
- **WHEN** Paseo harness evidence is present but the observation cannot be used, such as when no Paseo executable resolves or the reported agent working directory differs from the actual one
- **THEN** the probe returns `paseo-present-unusable`, exits `0`, and records the failed observation

#### Scenario: Inherited or stale evidence stops rather than bypasses
- **WHEN** Paseo harness evidence is present through inheritance or a stale value and the observation is inconsistent
- **THEN** the probe reports the present evidence with the failed observation so the gate can stop, and the probe itself still exits `0` without changing state

#### Scenario: The probe has no side effects
- **WHEN** the probe runs in any of its outcome states
- **THEN** no repository, workspace, environment, Paseo, or OpenSpec state changes and no Paseo operation is invoked

#### Scenario: Explicit launcher is invalid
- **WHEN** `PASEO_CLI` is nonempty but does not name a launchable file
- **THEN** the probe reports `paseo-present-unusable` with the invalid explicit launcher and does not silently substitute a hard-coded installation path

#### Scenario: Manual handoff leaves one owner-selected continuation
- **WHEN** OSGK creates or recovers the qualified workspace for Codex or Pi
- **THEN** it returns the verified path, branch, checkpoint, next action, and continuation prompt, starts no replacement agent, and performs no predecessor monitoring


### Requirement: Completed Paseo workspaces are retained until explicitly archived

OpenSpec change archival SHALL remain an ordinary Change Complete responsibility and SHALL be independent of Paseo workspace archival. After successful integration, a Paseo workspace SHALL be retained by default even when every existing archive-safety predicate passes. Passing those predicates SHALL establish only that archival would be safe; it SHALL NOT authorize or select archival. Archival SHALL require later exact owner Direction for the named retained workspace after the owner is told that the operation releases/removes the backing worktree and may terminate the hosted agent session. The later route SHALL freshly requalify every existing archive guard, archive only that exact workspace, verify inactive state, worktree release, and retained history, and then perform any remaining eligible merged-branch cleanup. Ordinary Git cleanup SHALL NOT independently remove the backing worktree of an intentionally retained Paseo workspace.

#### Scenario: Completed workspace is retained by default
- **WHEN** integration succeeds and every workspace archive-safety predicate passes but no exact owner archive Direction exists
- **THEN** Change Complete archives the OpenSpec change, retains the Paseo workspace and its backing worktree, and produces no Paseo archive operation

#### Scenario: Archive eligibility does not grant authority
- **WHEN** the retained workspace is safe to archive
- **THEN** the workflow returns an owner decision for that exact workspace instead of treating passing guards as archive authority

#### Scenario: Owner sees the archive consequence
- **WHEN** archival of a retained workspace is proposed
- **THEN** the owner is told that archival releases or removes the backing worktree and may terminate the hosted agent session before Direction is requested

#### Scenario: Explicit archive direction still requires fresh safety qualification
- **WHEN** the owner directs archival of the exact retained workspace
- **THEN** every existing archive-safety predicate is freshly qualified and any failed predicate retains the workspace without archival

#### Scenario: Retained workspace can be archived later
- **WHEN** a completed retained workspace is later requalified and exact archive Direction is present
- **THEN** only that workspace is archived, inactive state and worktree release are verified, history remains retained, and any remaining eligible merged-branch cleanup follows without reopening or changing OpenSpec archive state


## MODIFIED Requirements

### Requirement: Governed integration cleans only verified safe local state

Integration of a governed change branch SHALL preserve its relied-upon commit identities and create a verified no-fast-forward merge boundary when the qualified integration target permits merge commits. A permitted direct route SHALL create and verify that boundary locally before publication. A required-PR route SHALL require an allowed merge-commit method and SHALL verify the resulting remote merge identity, exact parents, and preserved checkpoints before cleanup. Squash, rebase, an incompatible linear-history rule, or a merge result whose parents cannot be verified SHALL NOT satisfy this checkpoint-preserving integration contract. The workflow SHALL scope the rule to governed change integration and SHALL NOT change repository settings, mandate a pull request, bypass a rule, or impose the method on unrelated branches.

Local cleanup SHALL occur only after verifying the integrated completion tip **C** and preserved accepted checkpoint **A** are present in the actual local or remote integration result; the integration target and parents are exact; the worktree is clean; no untracked recovery artifacts exist; no other active workspace needs the branch; and no unresolved or ambiguous Git operation remains. When the worktree is not an intentionally retained completed Paseo workspace, it SHALL then update the qualified local target to the verified integration result when necessary and safe, and use ordinary Git worktree removal and merged local-branch deletion without force. When the worktree belongs to a completed Paseo workspace retained by default, ordinary completion SHALL preserve that worktree and local branch until exact later owner archive Direction, successful Paseo archive, and verified worktree release make the remaining merged-branch cleanup eligible. Failure or uncertainty SHALL retain the branch and worktree and report exact branch, tip, cleanliness, publication state, failed operation, and recovery owner.

Before integration, the completion tip SHALL contain or descend from every recovery checkpoint whose content remains necessary to the completed result. A recovery checkpoint left outside the proposed integration ancestry SHALL block cleanup until it is incorporated through an authorized descendant or retained through an explicitly qualified continuing branch.

The final no-fast-forward merge commit SHALL be the integration boundary for the governed change. On a direct route, before that merge identity becomes relied upon or published, Completion MAY finalize its message without changing its tree or parents after verified local cleanup so the durable Git record can name the actual local integration and cleanup result. On a PR route, the host creates the merge identity, so OSGK SHALL verify rather than amend it. Completion SHALL NOT bypass the qualified route merely to record facts learned after the merge.

After successful integration and eligible local cleanup, `balanced` and `always` SHALL publish and verify the exact integrated default-branch result through the permitted direct or pull-request route and SHALL reconcile the exact remote governed branch when it exists, is fully contained in the published integration result, matches the expected tip, and no retained recovery state depends on it. `Manual` SHALL require separate exact authority for OSGK-issued remote operations. Any failed predicate SHALL retain the remote ref and report the exact recovery condition; no policy SHALL authorize force deletion. A configured GitHub merge may itself remove the head branch after an authorized merge, so that possible effect SHALL be disclosed and recovery-qualified before merge under every cadence.

The verified merge/default ref and independently verified topic-ref presence or absence SHALL establish the successful remote completion result. Completion SHALL create no post-merge evidence successor, second default publication, tag, note, side branch, registry, or hidden state for those observations. When an effective rule requires a pull request, the durable GitHub pull-request and merge record plus independently verified refs SHALL carry the result. A partial remote failure SHALL preserve the safe publication, retain and report the exact remote ref and recovery condition, and perform no force operation, automatic retry, or rollback.

Git and OpenSpec SHALL remain the live operational and lifecycle sources. Operations SHALL durably record only the initial binding, relied-upon checkpoints, consequential publication, integration, and cleanup results, and exact facts required to recover from an abnormal stop. It SHALL NOT maintain a parallel disposition state machine in prose.

Historical cleanup SHALL be an explicitly invoked Operations maintenance procedure and SHALL NOT be a prerequisite, stage, proof obligation, or acceptance condition of ordinary Change Complete. It SHALL begin with an exact read-only inventory and remove only a clean worktree contained in the intended repository and a local branch already merged into the selected local target, using ordinary worktree removal followed by merged branch deletion. A worktree backing an intentionally retained completed Paseo workspace SHALL remain ineligible until exact owner Direction authorizes archive of that workspace and the Paseo archive route verifies worktree release. Remote deletion SHALL additionally require exact or standing authority, current remote inspection, and proof that the remote branch tip is contained in the published default branch. Dirty, occupied, unmerged, divergent, missing, or ambiguous state SHALL be retained and reported. `git worktree prune` SHALL be limited to inspected administrative records for already-missing directories, use a dry-run before mutation, and SHALL NOT substitute for worktree removal or branch deletion.

#### Scenario: Recovery checkpoint is outside the integration tip
- **WHEN** a recovery checkpoint contains necessary facts or changes but is not an ancestor of proposed completion tip **C**
- **THEN** Completion blocks integration or cleanup until the result uses an authorized descendant that preserves it or records an exact continuing recovery branch

#### Scenario: Integration and cleanup facts become known after merge
- **WHEN** local integration and cleanup succeed and the provisional merge commit remains unpublished, dependency-free `HEAD`
- **THEN** Completion finalizes that merge commit's message with the actual integration and cleanup result, re-verifies its unchanged tree and exact parents, and creates no follow-up lifecycle commit on the integration branch

#### Scenario: Clean local integration completes
- **WHEN** a direct route is permitted and accepted checkpoint **A**, completion tip **C**, authorized **A..C** effects, exact no-fast-forward merge parents **T** and **C**, clean worktree, absence of recovery artifacts, inactive workspace status, and resolved Git state are all verified
- **THEN** the workflow retains a completed Paseo workspace and its backing worktree absent exact archive Direction; otherwise it removes the temporary worktree through ordinary Git and deletes the merged local governed branch

#### Scenario: Pull-request integration preserves governed checkpoints
- **WHEN** a pull request is required, merge commits are allowed, every OSGK and repository gate passes, and the host reports an integrated result with exact parents **T** and **C**
- **THEN** the workflow verifies preserved checkpoint **A**, merge identity and parents, updates the qualified local target safely, retains any completed Paseo workspace absent exact archive Direction, and only then performs other eligible local cleanup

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
