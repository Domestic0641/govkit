## REMOVED Requirements

### Requirement: Pull-request collaboration is independent of the publication cadence
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use the direct-only integration, human-managed Paseo and external manual-capture requirements below and default-branch-integration; no new PR or ordinary agent-owned workspace teardown route remains; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

### Requirement: Required pull-request integration verifies a merge-commit boundary
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use the direct-only integration, human-managed Paseo and external manual-capture requirements below and default-branch-integration; no new PR or ordinary agent-owned workspace teardown route remains; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

### Requirement: Pull-request merges are verified rather than amended
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use the direct-only integration, human-managed Paseo and external manual-capture requirements below and default-branch-integration; no new PR or ordinary agent-owned workspace teardown route remains; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

### Requirement: GitHub automatic head deletion is inspected before merge and never relied on as authority
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use the direct-only integration, human-managed Paseo and external manual-capture requirements below and default-branch-integration; no new PR or ordinary agent-owned workspace teardown route remains; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

### Requirement: The topic ref is inspected after merge
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use the direct-only integration, human-managed Paseo and external manual-capture requirements below and default-branch-integration; no new PR or ordinary agent-owned workspace teardown route remains; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

### Requirement: Automatic GitHub head deletion is disclosed before merge
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use the direct-only integration, human-managed Paseo and external manual-capture requirements below and default-branch-integration; no new PR or ordinary agent-owned workspace teardown route remains; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

### Requirement: Completed Paseo workspaces are retained until explicitly archived
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use the direct-only integration, human-managed Paseo and external manual-capture requirements below and default-branch-integration; no new PR or ordinary agent-owned workspace teardown route remains; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

### Requirement: Retained Paseo workspaces keep their worktree until archive
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use the direct-only integration, human-managed Paseo and external manual-capture requirements below and default-branch-integration; no new PR or ordinary agent-owned workspace teardown route remains; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

### Requirement: Retained Paseo worktrees and remote branches need exact cleanup authority
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use the direct-only integration, human-managed Paseo and external manual-capture requirements below and default-branch-integration; no new PR or ordinary agent-owned workspace teardown route remains; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

### Requirement: Workspace archive is freshly requalified and ordinary cleanup never removes it
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use the direct-only integration, human-managed Paseo and external manual-capture requirements below and default-branch-integration; no new PR or ordinary agent-owned workspace teardown route remains; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

### Requirement: Only an authorized Improvement Capture intake uses the packet route and published returns match the preview
**Reason**: The former route is replaced by the approved direct-only integration and cleanup contract.
**Migration**: Use the direct-only integration, human-managed Paseo and external manual-capture requirements below and default-branch-integration; no new PR or ordinary agent-owned workspace teardown route remains; preserve the unaffected safety and lifecycle obligations described in contract-reconciliation.md.

### Requirement: Workspace archive needs exact Direction after its consequences are disclosed
**Reason**: Ordinary Paseo workspace lifecycle is human-managed, not an agent-proposed archival decision.
**Migration**: Retain and report ordinary workspaces; the owner manages their later lifecycle through Paseo. Preserve the separately qualified creation-recorded temporary-test exception and fresh Git cleanup guards after release.

## MODIFIED Requirements

### Requirement: Governed publication uses a qualified repository policy
Operations SHALL support `manual`, `balanced`, and `always` publication
policies. The selected policy SHALL be recorded under `Repository publication
policy` in the project-owned portion of root `AGENTS.md`, outside the managed
OSGK block, or explicitly scoped to one change when the owner declines
persistence. `Balanced` SHALL be the recommended policy for a new selection,
but the recommendation SHALL NOT act as a default, establish credentials, or
supply authority before the owner selects it.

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
- **WHEN** repository rules or owner intent require a pull request
- **THEN** the workflow reports that the direct-only route cannot proceed, without changing cadence or creating a PR

#### Scenario: Effective GitHub rule requires a pull request
- **WHEN** active rules or classic protection require pull-request integration
- **THEN** the workflow stops integration with the policy reason and performs no PR fallback, direct default push or bypass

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
Integration of a governed change branch SHALL preserve its relied-upon commit
identities and create a verified no-fast-forward merge boundary when the
qualified integration target permits merge commits. A permitted direct route
SHALL create and verify that boundary locally before publication.

#### Scenario: Recovery checkpoint is outside the integration tip
- **WHEN** a recovery checkpoint contains necessary facts or changes but is not an ancestor of proposed completion tip **C**
- **THEN** Completion blocks integration or cleanup until the result uses an authorized descendant that preserves it or records an exact continuing recovery branch

#### Scenario: Integration and cleanup facts become known after merge
- **WHEN** local integration and cleanup succeed and the provisional merge commit remains unpublished, dependency-free `HEAD`
- **THEN** Completion finalizes that merge commit's message with the actual integration and cleanup result, re-verifies its unchanged tree and exact parents, and creates no follow-up lifecycle commit on the integration branch

#### Scenario: Clean local integration completes
- **WHEN** a direct route is permitted and accepted checkpoint **A**, completion tip **C**, authorized **A..C** effects, exact no-fast-forward merge parents **T** and **C**, clean worktree, absence of recovery artifacts, inactive workspace status, and resolved Git state are all verified
- **THEN** the workflow retains every Paseo workspace, backing worktree and held branch; it invokes shared cleanup only for independently eligible plain Git state

#### Scenario: Pull-request integration preserves governed checkpoints
- **WHEN** the repository requires a pull-request route even if merge commits could preserve checkpoints
- **THEN** the workflow retains the governed lineage and stops because PR integration is unsupported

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
- **WHEN** a historical or owner-performed merge has already removed the expected remote topic ref
- **THEN** cleanup verifies actual absence without issuing duplicate deletion or granting authority for an OSGK PR merge

#### Scenario: GitHub automatic deletion is configured but prevented
- **WHEN** a topic ref remains after an independently performed historical merge
- **THEN** cleanup applies actual expected-tip, containment, ownership and authority checks rather than relying on the setting

#### Scenario: Recovery needs the topic ref before merge
- **WHEN** retained recovery state still depends on a topic ref proposed for removal
- **THEN** cleanup stops until the dependency is preserved in a separately qualified recovery container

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
### Requirement: Required pull-request rules and unresolved protection evidence constrain the route
A ruleset `pull_request` rule or classic required-PR protection SHALL stop integration without a PR fallback. Empty rulesets or HTTP 404 SHALL NOT prove classic protection absent for a protected branch. Unavailable, contradictory, incomplete or identity-ambiguous evidence SHALL remain unresolved. Missing classic constraints affecting merge-commit compatibility SHALL stop integration, not imply permission.

#### Scenario: Effective GitHub rule requires a pull request
- **WHEN** active rules or classic protection require pull-request integration
- **THEN** the workflow stops integration with the policy reason and performs no PR fallback, direct default push or bypass

#### Scenario: Classic protection cannot be distinguished from missing access
- **WHEN** branch metadata reports the qualified branch protected, active rules are visible, and classic-protection inspection returns HTTP 404 without an authoritative absence discriminator
- **THEN** the workflow reports the integration route unresolved and does not infer that classic protection is absent
### Requirement: The integration rule stays scoped to governed change integration
The workflow SHALL scope the shared direct integration rule to approved capture, roadmap publication, installation and upgrade, while Completion retains its own merge procedure and uses shared cleanup and SHALL NOT
change repository settings, mandate a pull request, bypass a rule, or impose
the method on unrelated branches.

#### Scenario: Repository merge method is incompatible
- **WHEN** the effective repository rules permit only squash, rebase, linear history, or another result that cannot preserve and verify the governed checkpoints and merge parents
- **THEN** the workflow reports the incompatibility and performs no merge, bypass, setting change, or cleanup
### Requirement: Local cleanup follows verified integration predicates
Local cleanup SHALL occur only after verifying the integrated completion tip
**C** and preserved accepted checkpoint **A** are present in the actual local
or remote integration result; the integration target and parents are exact;
the worktree is clean; no untracked recovery artifacts exist; no other active
workspace needs the branch; and no unresolved or ambiguous Git operation
remains.

#### Scenario: Clean local integration completes
- **WHEN** a direct route is permitted and accepted checkpoint **A**, completion tip **C**, authorized **A..C** effects, exact no-fast-forward merge parents **T** and **C**, clean worktree, absence of recovery artifacts, inactive workspace status, and resolved Git state are all verified
- **THEN** the workflow retains every Paseo workspace, backing worktree and held branch; it invokes shared cleanup only for independently eligible plain Git state

#### Scenario: Dirty worktree blocks cleanup
- **WHEN** the worktree contains modified, deleted, staged, or untracked recovery state
- **THEN** cleanup retains the branch and worktree and reports their exact recovery facts without force deletion
### Requirement: Recovery checkpoints are contained before integration
Before integration, the completion tip SHALL contain or descend from every
recovery checkpoint whose content remains necessary to the completed result. A
recovery checkpoint left outside the proposed integration ancestry SHALL block
cleanup until it is incorporated through an authorized descendant or retained
through an explicitly qualified continuing branch.

#### Scenario: Recovery checkpoint is outside the integration tip
- **WHEN** a recovery checkpoint contains necessary facts or changes but is not an ancestor of proposed completion tip **C**
- **THEN** Completion blocks integration or cleanup until the result uses an authorized descendant that preserves it or records an exact continuing recovery branch

#### Scenario: Recovery needs the topic ref before merge
- **WHEN** retained recovery state still depends on a topic ref proposed for removal
- **THEN** cleanup stops until the dependency is preserved in a separately qualified recovery container

### Requirement: Balanced and always publish the integrated result and reconcile the remote branch
After successful integration and eligible local cleanup, `balanced` and
`always` SHALL publish and verify the exact integrated default-branch result
through the permitted direct route and SHALL reconcile the
exact remote governed branch when it exists, is fully contained in the
published integration result, matches the expected tip, and no retained
recovery state depends on it.

#### Scenario: Balanced completion advances the remote base
- **WHEN** `balanced` is selected, the direct-integration route is permitted, and local integration and cleanup succeed
- **THEN** Completion publishes and verifies the integrated default-branch tip, deletes and verifies an eligible contained remote governed branch, and creates no post-merge evidence successor or second default publication

#### Scenario: Always completion advances the remote base
- **WHEN** `always` is selected, the direct-integration route is permitted, and local integration and cleanup succeed
- **THEN** Completion publishes and verifies the integrated default-branch tip, deletes and verifies an eligible contained remote governed branch, and creates no post-merge evidence successor or second default publication
### Requirement: Verified refs establish the remote result without extra records
The verified merge/default ref and independently verified topic-ref presence
or absence SHALL establish the successful remote completion result. Completion
SHALL create no post-merge evidence successor, second default publication,
tag, note, side branch, registry, or hidden state for those observations. When an effective rule requires a pull request, integration SHALL stop without a PR fallback.

#### Scenario: Qualified automatic remote deletion applies
- **WHEN** verified integration and cleanup predicates pass and `balanced` or `always` authorizes deletion of the exact expected remote governed branch contained in the published default branch
- **THEN** the workflow deletes that remote ref, independently verifies its absence, and records its cleaned disposition

#### Scenario: GitHub automatically deletes the merged head branch
- **WHEN** a historical or owner-performed merge has already removed the expected remote topic ref
- **THEN** cleanup verifies actual absence without issuing duplicate deletion or granting authority for an OSGK PR merge

### Requirement: Historical cleanup is an explicit maintenance procedure
Historical cleanup SHALL use explicitly authorized branch-cleanup invocation or the qualified Capture/Roadmap entry sweep and SHALL NOT be a prerequisite, stage, proof obligation, or
acceptance condition of ordinary Change Complete. It SHALL begin with an exact
read-only inventory and remove only a clean worktree contained in the intended
repository and a local branch already merged into the selected local target,
using ordinary worktree removal followed by merged branch deletion.

#### Scenario: Historical clean merged container is eligible
- **WHEN** an authorized historical-cleanup run verifies a contained clean worktree and its branch is already merged into the selected local target
- **THEN** it removes that exact worktree and deletes that exact local branch through ordinary non-force operations
### Requirement: New governed target creation requires fresh GitHub duplicate evidence
Before a permitted actor performs first creation effects for a new canonical change, improvement or roadmap identity, the owning workflow SHALL resolve exact kind/slug and owning GitHub repository and obtain a fresh read-only duplicate observation. First effects include branch/worktree provisioning, scaffold, packet or collection writes; GitHub-only Improvement Capture SHALL return a manual packet and perform no preparatory Git-object or branch-ref creation.

#### Scenario: Remote-only exact identity in draft PR or branch
- **WHEN** a proposed new identity collides with an accessible live GitHub branch or open draft PR source
- **THEN** creation stops before effects and the actual remote match is identified for owner reuse/checkout/disposition

#### Scenario: Archived identity on default
- **WHEN** default branch contains the exact archived identity
- **THEN** creation is blocked without silently reopening or recreating the identity

#### Scenario: Complete scope has no demonstrated collision
- **WHEN** fresh complete agreed repository/ref/PR coverage shows no exact same-kind identity
- **THEN** only the duplicate prerequisite passes and all other creation gates remain required

#### Scenario: Necessary remote coverage is unavailable or stale
- **WHEN** access, pagination, head availability, freshness or repository identity cannot be qualified
- **THEN** new creation stops with the missing check identified while existing checked-out work remains independently usable offline

#### Scenario: Existing target continuation
- **WHEN** work only inspects or continues an existing checked-out target
- **THEN** no creation-scan network request or automatic fetch occurs

#### Scenario: Equivalent GitHub-only intake observation
- **WHEN** a GitHub-only external Capture actor develops a new candidate
- **THEN** it returns a complete manual packet without preparatory Git objects or refs; the local receiver applies its own duplicate admission

#### Scenario: Equivalent observation unavailable
- **WHEN** the creating actor cannot obtain necessary qualified API evidence
- **THEN** only that creation stops before effects with the exact capability or coverage limitation

#### Scenario: Earlier clean observation changes before first effect
- **WHEN** retained clean evidence has changed branch membership, PR membership/state/head or unverified applicable revisions at the creation boundary
- **THEN** dependent clearance is invalidated and creation waits for reinspection or stops; a clean timestamp does not override the change
### Requirement: Equivalent duplicate evidence supports remote-only creation or stops it
The transport-independent fresh duplicate-observation contract SHALL be satisfied through the shared local CLI adapter or an equivalent supported direct GitHub API observation by the remote-only creating actor. Missing equivalent capability SHALL stop the actor’s creation, not silently retire the supported route or bypass admission.

#### Scenario: Equivalent GitHub-only intake observation
- **WHEN** a GitHub-only external Capture actor develops a new candidate
- **THEN** it returns a complete manual packet without preparatory Git objects or refs; the local receiver applies its own duplicate admission

#### Scenario: Equivalent observation unavailable
- **WHEN** the creating actor cannot obtain necessary qualified API evidence
- **THEN** only that creation stops before effects with the exact capability or coverage limitation
### Requirement: Owner-operated external advisory work is reusable prior work
OSGK SHALL support equal governed-agent-first and
external-advisory-agent-first entry for eligible read-only cognitive work
named by Improvement Capture, Roadmap Develop, Change Initiate, Plan Review
Stage 1, or Change Review Stage 1. No other workflow SHALL be eligible under
this requirement.

#### Scenario: Presiding governed agent prepares a transferable handoff
- **WHEN** the owner gives a clear, qualified Direction to the presiding governed agent to use an external owner-operated advisory agent for an eligible workflow and the qualified checkpoint can be safely published
- **THEN** the presiding governed agent non-force pushes and verifies the exact checkpoint at the qualified remote ref before returning a final response intended only for the external advisory agent and containing the brief canonical handoff; only higher-priority-required transient progress updates may precede it

#### Scenario: Every eligible outbound assignment identifies both jobs
- **WHEN** the presiding governed agent prepares an external outbound assignment for Improvement Capture, Roadmap Develop, Change Initiate, Plan Review Stage 1, or Change Review Stage 1
- **THEN** the concise handoff names the exact lifecycle work and its canonical skill and applicable shared procedure, names External Advisory as an additional read-only cognitive extension, directs the advisor to complete both before return without copying those procedures, and grants no write authority; external Improvement Capture returns its candidate manually and grants no repository-write exception

#### Scenario: External advisor has remote access only
- **WHEN** ChatGPT or another chatbot or agent serves as external advisor through either entry source
- **THEN** it inspects an exact remotely accessible repository checkpoint and receives no direct local-checkout path as its source

#### Scenario: Manual return does not grant local inspection
- **WHEN** Issue transport is unavailable or unsafe and the external advisor returns the complete packet manually
- **THEN** the packet may be consumed under normal qualification without treating manual transport as authority to inspect a local checkout

#### Scenario: Outbound checkpoint cannot be published safely
- **WHEN** the publishing destination is absent or ambiguous, the remote update is unsafe, unintended committed history would be exposed, authentication or push fails, or the exact remote result cannot be verified
- **THEN** the presiding governed agent returns no external-agent handoff and reports the exact blocking publication condition to the owner

#### Scenario: Advisory direction is unclear
- **WHEN** the owner requests an external advisory handoff or packet without making clear whether work is outbound to an external advisory agent or inbound to a governed agent
- **THEN** the presiding governed agent asks the owner to confirm the direction before producing or consuming a packet

#### Scenario: Advisory direction is explicit
- **WHEN** the request or supplied External Governed Work Packet unambiguously establishes outbound or inbound direction
- **THEN** the presiding governed agent follows that route without asking the owner to repeat the direction

#### Scenario: Owner starts with the external agent
- **WHEN** the owner directly asks an external advisory agent to perform one eligible OSGK external-advisory workflow
- **THEN** the agent discovers the shared route through root `AGENTS.md`, follows the actual skill, self-checks, and returns the packet without a prior governed-agent session or automatic push

#### Scenario: External-first idea has no target artifact
- **WHEN** external-first Improvement Capture, Roadmap Develop, or Change Initiate begins from a new idea absent from the repository
- **THEN** the packet binds the developed result to its context checkpoint and proposed target without requiring a pre-existing artifact

#### Scenario: Local qualification selects another eligible route
- **WHEN** current repository facts show that the packet's proposed route should be another of the five eligible workflows
- **THEN** the presiding governed agent corrects affected routing or content and preserves unaffected external analysis

#### Scenario: Applicable packet returns from either route
- **WHEN** the owner supplies a complete packet for the repository, target or proposed target, and still-applicable checkpoint and directs continuation
- **THEN** the presiding governed agent checks observable admissibility and material current or local gaps, preserves applicable decisions, and continues without reconstructing completed cognitive work

#### Scenario: One packet element is defective
- **WHEN** one required element is missing or contradicts current evidence in an otherwise applicable packet
- **THEN** the presiding governed agent reopens only that element and preserves unaffected work

#### Scenario: Concise incorporation would lose substantial source reasoning
- **WHEN** a durable canonical result cannot retain substantial useful packet reasoning without becoming difficult to use
- **THEN** the presiding governed agent puts current constraints in their canonical owner, retains the missing useful reasoning in an existing local support or reference boundary with attribution and checkpoint, records the preservation result and locator, and only then completes durable incorporation

#### Scenario: Normal records fully preserve a simple result
- **WHEN** the useful content of a routine external result is fully represented in its owning records
- **THEN** the presiding governed agent records that normal owning records are sufficient and only then completes incorporation without creating a redundant permanent packet

#### Scenario: Preservation decision is absent
- **WHEN** an eligible consumer reaches its durable incorporation boundary without a recorded preservation result
- **THEN** the workflow remains incomplete until it records either that repository-local owning records are sufficient or the local support locator that supplies the missing useful reasoning

#### Scenario: Remote Issue is the only source of needed reasoning
- **WHEN** a receiving workflow plans to close the return Issue but a later agent would need it to recover material rationale, detailed work, or proof
- **THEN** the workflow preserves that substance locally and withholds closure-ready preservation status until the local record is sufficient

#### Scenario: Current evidence changes one external conclusion
- **WHEN** current evidence, Governance, or an owner decision changes one conclusion in an otherwise useful packet
- **THEN** the presiding governed agent makes that divergence visible and preserves unaffected reasoning

#### Scenario: Packet claims unavailable authority
- **WHEN** the packet claims Stage 2, lifecycle, mutation, acceptance, publication, or another authority the external role does not have
- **THEN** the presiding governed agent rejects that claim while preserving separable advisory work and obtains any required authority through its normal owner

#### Scenario: Review target is not externally inspectable
- **WHEN** formal review requires repository state that the external advisory agent cannot inspect and the qualified checkpoint cannot be published safely to the selected remote ref
- **THEN** the presiding governed agent stops before returning the handoff and reports the publication blocker without versioning or publishing the outbound prompt

#### Scenario: Unlisted workflow is proposed
- **WHEN** external advisory execution is requested for a workflow outside the five named workflows
- **THEN** this requirement grants no eligibility

#### Scenario: External work reaches the host-validation boundary
- **WHEN** repository-visible and proportionate external evidence supports a material conclusion without a current host fact
- **THEN** the external advisory agent completes that reasoning and its applicable realization rather than delegating it to the receiving agent

#### Scenario: Artifact realization is locally applicable
- **WHEN** an external packet supplies applicable native-artifact or correction realization and current qualification finds no substantive contradiction
- **THEN** the receiving agent treats that realization as completed prior work and faithfully materializes it without independently redesigning it

#### Scenario: Mechanical host fact differs
- **WHEN** a current schema path, supported syntax, accepted-spec operation, file location, command, test invocation, or required formatting differs from the packet's assumption
- **THEN** the receiving agent adapts that mechanic and preserves unaffected substantive advisory meaning

#### Scenario: Substantive host fact contradicts one advisory assumption
- **WHEN** a current host fact contradicts one substantive assumption in an otherwise applicable external result
- **THEN** the receiving agent reopens only the dependent conclusion, preserves unaffected realization, and routes any new consequential choice through the owning workflow

#### Scenario: Consequential host check identifies dependent conclusion
- **WHEN** an external conclusion depends on a host-only fact whose result could change the realization
- **THEN** the packet identifies the fact, local check, dependent conclusion, expected result when supportable, preserved meaning, and contradiction consequence in ordinary workflow-native language

#### Scenario: Behavioral compatibility requires host observation
- **WHEN** a current behavioral or compatibility fact can materially change otherwise applicable realization
- **THEN** the receiving governed agent performs the least elaborate faithful fact, command, smoke, integration, generated-artifact, runtime, or visual observation and reopens only material affected by its result

#### Scenario: Concise confirmation precedes canonical writing
- **WHEN** the owner confirms protected meaning through a concise presentation after detailed advisory realization was validated
- **THEN** the writer materializes from the confirmed meaning, validated realization, host results, and explicit divergences together rather than reconstructing detail from the confirmation alone

#### Scenario: Prospective work precedes a local authority gate
- **WHEN** the external advisor has enough evidence for detailed realization but the local workflow awaits protected-meaning confirmation, capture approval, or Stage 2
- **THEN** the advisor may develop conditional prescriptions read-only and the local gate retains all authority

#### Scenario: Accepted realization survives
- **WHEN** the owner or Stage 2 accepts the underlying result and host checks preserve its assumptions
- **THEN** the downstream writer consumes applicable realization as prior work rather than redesigning it

#### Scenario: Rejected or narrowed result
- **WHEN** the authority decision rejects or narrows the candidate result
- **THEN** dependent realization is not materialized or is limited to the accepted portion

#### Scenario: Remote credential is transport-only
- **WHEN** an advisor can technically update a GitHub advisory return surface
- **THEN** that credential grants no authority to edit governed files, branches, lifecycle records, or release state

#### Scenario: Issue-backed receiver has later owner comments
- **WHEN** a governed receiver is given an advisory return Issue locator whose body contains the published packet and whose comment pages contain later owner addenda
- **THEN** it retrieves the complete body and all comments with identities, authors, timestamps, and order, qualifies addenda separately, and records the exact source set consumed before dependent disposition

#### Scenario: Issue comment retrieval is incomplete
- **WHEN** one comment page, identity, or retrieval-completeness result is missing or uncertain
- **THEN** the receiver reports the gap and withholds any dependent disposition or closure-ready claim

#### Scenario: Owner comment arrives before disposition write
- **WHEN** the pre-write comment-set recheck finds a new material comment
- **THEN** the receiver qualifies that comment before the first disposition write and records the updated consumed set

#### Scenario: Outbound advisory routing without an Issue
- **WHEN** the governed agent prepares a qualified outbound assignment and the remote return is not yet ready
- **THEN** the handoff may proceed through its ordinary exact-state transfer without creating an Issue

#### Scenario: Displayed return awaits publication Direction
- **WHEN** the advisor shows a complete return but the owner has not authorized the disclosed repository and Issue effect
- **THEN** the advisor asks directly whether to publish the exact displayed payload to that destination, and no GitHub Issue is created or changed without subsequent qualified Direction

#### Scenario: Complete review packet still awaits publication decision
- **WHEN** an external Plan or Change Review has completed its summary and packet for an eligible remote return but has not surfaced the exact destination and direct publication question
- **THEN** the owner interaction remains incomplete until the advisor shows that destination and asks the question without publishing before Direction

#### Scenario: Owner briefing stays out of published packet
- **WHEN** an external Plan or Change Review return is previewed for publication
- **THEN** the owner sees a faithful Executive Summary and the entire exact packet payload, while the Issue response contains the complete packet and minimal provenance without owner-only negotiation or stale preview-state text

#### Scenario: Dedicated return Issue is created after preview
- **WHEN** the owner authorizes the displayed return and creation of one dedicated Issue in a named repository
- **THEN** the advisor may create that Issue, verify its identity and response boundary, publish the authorized return, and verify its full content

#### Scenario: Dedicated Issue creation excludes incidental effects
- **WHEN** the owner authorizes one dedicated return Issue with a disclosed title and initial body
- **THEN** the advisor creates that object without optional labels, assignees, milestone, PR, or other effects unless separately authorized

#### Scenario: Designated return Issue is reused
- **WHEN** the owner authorizes the displayed return to one existing identified Issue
- **THEN** the advisor verifies that exact Issue and its safe response boundary before publication

#### Scenario: Changed preview requires renewed direction
- **WHEN** the substantive return changes after the owner authorized an earlier displayed version
- **THEN** the changed version is displayed and qualified publication Direction is renewed before any write of that version

#### Scenario: Published response differs from preview
- **WHEN** post-write read-back is truncated, altered, or fails whole-response comparison with the authorized preview
- **THEN** the advisor reports the exact observed state, does not claim successful delivery, and retains the complete manual return

#### Scenario: Creation or update result is ambiguous
- **WHEN** a transport action returns without a reliable result
- **THEN** the advisor inspects the exact intended object before considering a separately authorized retry and does not blindly create another Issue or overwrite unexpected text

#### Scenario: Partial transport effect remains visible
- **WHEN** Issue creation or update partly succeeds or leaves an uncertain residual state
- **THEN** the advisor reports and preserves that object and state without unauthorized closing, deletion, replacement, or duplicate creation

#### Scenario: Concurrent body editing is credible
- **WHEN** coordinated single-writer ownership cannot be established for whole-body replacement
- **THEN** the advisor stops before replacement and uses manual return or another separately supported non-overwriting method

#### Scenario: Production return remains open
- **WHEN** the advisor has published and verified the complete authorized response
- **THEN** the advisor automatically supplies a compact receiver handoff with the exact locator, inspected checkpoint, owning workflow, and canonical placement direction, while leaving the complete packet in the open production Issue

#### Scenario: Qualified receiver closes consumed transport
- **WHEN** the receiver has qualified the workflow, recorded consumption and necessary source preservation, and has separate authority to close that Issue
- **THEN** it may perform a state-only closure, read back retained content, and report the closure without treating it as acceptance

#### Scenario: Disclosed conditional close follows stable governed work
- **WHEN** the exact publication approval disclosed later state-only closure of that Issue and the receiver has recorded consumption, sufficient local preservation, and the applicable stable terminal gate for authorized resulting work
- **THEN** the receiver verifies the exact Issue and retained content, closes only its state, reads back closed state and content, and records the result without treating closure as acceptance or completion

#### Scenario: No resulting mutation has no automatic close event
- **WHEN** advice is rejected, superseded, or partly adopted without authorized resulting mutation
- **THEN** the Issue remains subject to separate qualified closure authority after disposition and sufficient local preservation

#### Scenario: Closure result is ambiguous or fails
- **WHEN** a state-only close or its read-back cannot verify the exact Issue and retained content
- **THEN** the receiver reports the actual observed state without a blind retry or a claim of verified closure

#### Scenario: Rejected advice completes transport consumption
- **WHEN** the qualified receiver assesses an applicable packet, records a rejected or superseded result, and completes required source preservation
- **THEN** the packet can be consumed for transport purposes and the Issue can be separately closed without implying that its advice was accepted

#### Scenario: Missing GitHub capability uses manual return
- **WHEN** the required Issue operation, permission, safe ownership, or complete read-back is unavailable
- **THEN** the advisor returns the complete packet manually and states that no verified remote publication occurred

#### Scenario: Packet does not create workflow entry
- **WHEN** an external packet names an OSGK workflow
- **THEN** the receiving agent applies that workflow's ordinary qualification and admission before consuming the packet as prior work

#### Scenario: Packet names an ineligible review target
- **WHEN** a packet contains Plan Review advice but the current target is not a complete review-eligible plan
- **THEN** the agent does not enter Plan Review because of the packet and returns reusable advice to the qualified lifecycle owner

#### Scenario: Qualified wrapper admits the packet
- **WHEN** normal qualification admits the named workflow and packet applicability succeeds
- **THEN** the wrapper consumes the external result as prior advisory work without repeating it

### Requirement: External Advisory Operations and skills each own their part of the advisory route
The External Advisory standard SHALL own one shared advisory procedure and use
`external advisory agent` as the common actor name. Operations SHALL own the
generic checkpoint, publication, exact-state transfer, and recovery mechanics
used by that procedure. The named `osgk-*` skill SHALL remain the semantic
workflow owner. Consumer skills and the managed root `AGENTS.md` block SHALL
contain only the local action and references to the applicable canonical
owners.

#### Scenario: Every eligible outbound assignment identifies both jobs
- **WHEN** the presiding governed agent prepares an external outbound assignment for Improvement Capture, Roadmap Develop, Change Initiate, Plan Review Stage 1, or Change Review Stage 1
- **THEN** the concise handoff names the exact lifecycle work and its canonical skill and applicable shared procedure, names External Advisory as an additional read-only cognitive extension, directs the advisor to complete both before return without copying those procedures, and grants no write authority; external Improvement Capture returns its candidate manually and grants no repository-write exception

### Requirement: The brief handoff identifies workflow checkpoint target and authority
The brief handoff SHALL identify the workflow, repository, applicable
inspectable ref, exact repository checkpoint, target, root `AGENTS.md`, the
read-only cognitive assignment and lack of write authority from the handoff
itself, and the required External Governed Work Packet. For Improvement
Capture, it SHALL require complete manual candidate return and qualified local
receipt, without an external repository-write exception.

#### Scenario: Every eligible outbound assignment identifies both jobs
- **WHEN** the presiding governed agent prepares an external outbound assignment for Improvement Capture, Roadmap Develop, Change Initiate, Plan Review Stage 1, or Change Review Stage 1
- **THEN** the concise handoff names the exact lifecycle work and its canonical skill and applicable shared procedure, names External Advisory as an additional read-only cognitive extension, directs the advisor to complete both before return without copying those procedures, and grants no write authority; external Improvement Capture returns its candidate manually and grants no repository-write exception

### Requirement: Every outbound assignment names the lifecycle work its skill and External Advisory
For every outbound assignment to an external advisor—Improvement Capture,
Roadmap Develop, Change Initiate, Plan Review Stage 1, or Change Review Stage
1—the brief handoff SHALL identify the exact lifecycle work or stage, its
owning `osgk-*` skill, the applicable shared lifecycle procedure, and the
External Advisory standard.

#### Scenario: Every eligible outbound assignment identifies both jobs
- **WHEN** the presiding governed agent prepares an external outbound assignment for Improvement Capture, Roadmap Develop, Change Initiate, Plan Review Stage 1, or Change Review Stage 1
- **THEN** the concise handoff names the exact lifecycle work and its canonical skill and applicable shared procedure, names External Advisory as an additional read-only cognitive extension, directs the advisor to complete both before return without copying those procedures, and grants no write authority; external Improvement Capture returns its candidate manually and grants no repository-write exception

### Requirement: The handoff directs both jobs and points to canonical procedures
The brief handoff SHALL direct the advisor to complete the eligible read-only
work of the named lifecycle phase, including methods and references materially
triggered by its owning skill, and then apply the External Advisory cognitive
extension to that work. It SHALL say that the packet is not complete until
both jobs are complete. It SHALL point to canonical procedures without copying
their rules or the workflow skill.

#### Scenario: Every eligible outbound assignment identifies both jobs
- **WHEN** the presiding governed agent prepares an external outbound assignment for Improvement Capture, Roadmap Develop, Change Initiate, Plan Review Stage 1, or Change Review Stage 1
- **THEN** the concise handoff names the exact lifecycle work and its canonical skill and applicable shared procedure, names External Advisory as an additional read-only cognitive extension, directs the advisor to complete both before return without copying those procedures, and grants no write authority; external Improvement Capture returns its candidate manually and grants no repository-write exception

### Requirement: The external advisor self-checks scope before return
Before return, the external advisory agent SHALL re-read the shared
requirements and the named skill's applicable work and correct observable
defects: omitted assigned work; work outside the eligible read-only cognitive
role with no external Improvement Capture repository-write exception.

#### Scenario: Owner starts with the external agent
- **WHEN** the owner directly asks an external advisory agent to perform one eligible OSGK external-advisory workflow
- **THEN** the agent discovers the shared route through root `AGENTS.md`, follows the actual skill, self-checks, and returns the packet without a prior governed-agent session or automatic push

### Requirement: External Advisory and lifecycle skills own their advisory composition
The External Advisory standard SHALL own common advisory composition, both
entry routes, assignment, execution, host-only dependencies, significant
drafting, packet return, generic receipt, downstream fidelity, and authority
boundaries. Each eligible lifecycle skill SHALL own the exact advisor task,
outbound lifecycle facts, receiving point, and translation risks in a
first-class `## External Advisory` section.

#### Scenario: Every eligible outbound assignment identifies both jobs
- **WHEN** the presiding governed agent prepares an external outbound assignment for Improvement Capture, Roadmap Develop, Change Initiate, Plan Review Stage 1, or Change Review Stage 1
- **THEN** the concise handoff names the exact lifecycle work and its canonical skill and applicable shared procedure, names External Advisory as an additional read-only cognitive extension, directs the advisor to complete both before return without copying those procedures, and grants no write authority; external Improvement Capture returns its candidate manually and grants no repository-write exception

### Requirement: Non-retained worktrees are removed after verified integration
When the worktree is qualified as plain Git state, not a Paseo workspace,
it SHALL then update the qualified local target to the verified integration
result when necessary and safe, and use ordinary Git worktree removal and
merged local-branch deletion without force.

#### Scenario: Clean local integration completes
- **WHEN** a direct route is permitted and accepted checkpoint **A**, completion tip **C**, authorized **A..C** effects, exact no-fast-forward merge parents **T** and **C**, clean worktree, absence of recovery artifacts, inactive workspace status, and resolved Git state are all verified
- **THEN** the workflow retains every Paseo workspace, backing worktree and held branch; otherwise shared cleanup removes only qualified plain Git residue

## ADDED Requirements

### Requirement: OSGK integration is direct only and retains cadence boundaries
OSGK SHALL use only direct integration when the bound repository policy is direct-eligible. Every other policy result SHALL stop with a reason, not select a PR route. Manual, balanced and always SHALL retain their publication cadences; one exact disclosed conditional approval MAY cover a sequence of effects without granting unrelated standing authority.

#### Scenario: Protected repository refuses route
- **WHEN** policy requires PRs or is incompatible or unresolved
- **THEN** no PR is created or merged and no protection is bypassed or changed

#### Scenario: One approved sequence includes publication
- **WHEN** the owner approves exact write/checkpoint/integration/push/cleanup effects
- **THEN** the caller reuses that authority while meaning and effect scope remain unchanged, including under manual cadence

#### Scenario: Speculative work is local
- **WHEN** balanced applies and no remote reliance or authorized integration requires publication
- **THEN** the speculative checkpoint remains local

### Requirement: Shared integration and cleanup have one procedural owner
Operations SHALL own Integrate approved work directly and compose osgk integrate plus branch-cleanup for approved Capture, roadmap publication, installation and upgrade. Completion SHALL retain its own merge procedure and invoke shared cleanup. Consumers SHALL retain their review, acceptance, authority and scope gates rather than duplicate Git procedures.

#### Scenario: Consumer integrates approved work
- **WHEN** its exact workflow gates and approval pass
- **THEN** it invokes the shared route with bound base, tip and approved paths and reports verified integration and cleanup separately

#### Scenario: Completion integrates a change
- **WHEN** Completion has qualified A, C, T and its own merge procedure
- **THEN** it preserves that procedure and uses branch-cleanup at its eligible final cleanup boundary, without migrating onto integrate

### Requirement: Topic branches preserve checkpoints when taking default updates
An authorized update of a topic branch from default SHALL merge qualified default history rather than rebase, squash or force-rewrite relied-upon checkpoints. Drift affecting meaning or evidence SHALL return to its owning workflow; conflicts SHALL remain recoverable rather than automatically resolved.

#### Scenario: Topic needs newer default
- **WHEN** the default advances and an authorized update is needed
- **THEN** the topic merges the qualified default while preserving prior checkpoint identities

#### Scenario: Conflict needs a choice
- **WHEN** the update cannot preserve the approved result without a decision
- **THEN** the workflow stops with exact retained state and the required decision

### Requirement: Human-managed Paseo workspaces are not ordinary cleanup targets
OSGK SHALL report and preserve human-managed Paseo workspaces and their backing worktrees/held branches. The owner SHALL manage their later lifecycle through Paseo; ordinary agent cleanup SHALL not archive them even when safe. The creation-recorded temporary test exception SHALL remain narrowly governed by default-branch-integration.

#### Scenario: Completed workspace is safe
- **WHEN** all safety predicates pass for an ordinary completed workspace
- **THEN** OSGK reports retention and does not request or perform automatic archival

#### Scenario: Owner later releases workspace
- **WHEN** the owner independently releases the workspace through Paseo
- **THEN** OSGK may reconcile remaining Git residue only after fresh release, containment and exact cleanup authority checks

#### Scenario: Temporary test workspace finishes
- **WHEN** its creator recorded it as temporary at creation and exact safety/teardown authority passes
- **THEN** the creator performs only that test teardown through the public harness route

### Requirement: External Capture has no repository-write exception
External Capture SHALL return complete candidate substance by manual handoff without packet, Git-object, branch, commit or PR effects. The local receiver SHALL qualify its own admission and approval. Existing separately authorized advisory Issue transport, whole-return verification and manual fallback SHALL remain unchanged.

#### Scenario: External capture approval arrives
- **WHEN** a GitHub-only advisor receives approval of candidate substance
- **THEN** it returns the complete manual packet without creating canonical repository state

#### Scenario: Published advisory response differs
- **WHEN** an independently authorized Issue response fails whole-response read-back
- **THEN** the existing transport failure rule preserves observed state and the complete manual return

### Requirement: Shared cleanup protects canonical identity and active callers
Workflows SHALL bind release to canonical repository/common-directory and exact current operation/candidate facts. Original caller and primary paths SHALL remain protected through neutral cleanup. Native release SHALL use the reliable absence rule; provider uncertainty or contradictions SHALL retain state.

#### Scenario: Neutral cleanup receives caller release
- **WHEN** release includes the original active caller checkout
- **THEN** cleanup retains that checkout despite running from a different neutral worktree
