## Context

See [proposal.md](proposal.md#why) for motivation. OSGK already owns Git lineage qualification in Operations and version-sensitive provider guidance in the harness workspace standard, but consumers can interpret those rules independently and Paseo currently exposes Local, new-worktree, and branch selections without a repository policy layer. The result is a gap between governance authority and the checkout in which a Codex or Pi process actually starts.

Paseo 0.8.0 distinguishes its existing Local checkout from managed worktree workspaces. Its supported CLI offers `branch-off` from an explicit base for a new branch, `checkout-branch` for an established branch, provider selection, and workspace archive. Git still owns branch attachment and one-branch-per-worktree truth. OpenSpec 1.8.0 requires the change scaffold to exist before ordinary change-specific preflight, so initiation needs a bootstrap preflight before workspace creation and a normal preflight immediately after scaffold creation.

This plan overlaps files likely touched by the active `confirm-governed-frame` change. Implementation must re-inventory that change's accepted or current checkpoint before editing shared Governance, Operations, harness, and lifecycle surfaces, preserve its protected meaning, and route any semantic collision through Change Update rather than silently choosing an order.

The current plan was necessarily bootstrapped under the old ordering: its scaffold was created in Local after bootstrap preflight and the checkout was then placed on `change/enforce-paseo-governed-workspaces`. That is transition evidence, not precedent. Before Plan Review, Local is restored to `main` and this branch is attached to one Paseo-owned workspace so the remainder of the lifecycle exercises the intended topology.

## Goals / Non-Goals

**Goals:**

- When Paseo is the active outer harness, give every lifecycle consumer one normative Paseo admission result instead of duplicating Git and Paseo decisions.
- Make process startup placement verifiable for Codex and Pi while keeping Git and Paseo ownership boundaries explicit.
- Make routine creation, reuse, provider launch, and retirement automatic under existing governed-action authority.
- Preserve the supported native Codex and Pi routes when Paseo is not the outer harness.
- Preserve exact recovery evidence and ask the owner only when a consequential ambiguity cannot be resolved safely.
- Preserve one qualified comparison base independently of branch tracking or Paseo presentation, and use it for authoritative cumulative review evidence.

**Non-Goals:**

- Changing Paseo's mobile UI or hiding Local/new-worktree controls upstream.
- Creating a persistent OSGK workspace registry, daemon, scheduler, or second source of truth.
- Guaranteeing cross-platform Paseo behavior that the installed version cannot demonstrate.
- Making Paseo a universal prerequisite for governed change mutation.
- Closing the broader native-harness, arbitrary-origin, or general restoration scope in [enforce-change-origins-and-preserve-workspaces-on-cleanup](../../../improvements/bugs/enforce-change-origins-and-preserve-workspaces-on-cleanup/improvement.md).
- Moving independent read-only reviewers into local workspaces.
- Forking or privately modifying Paseo, editing undocumented Paseo metadata, renaming or rewriting the governed branch, or adding a persistent comparison-base registry or controller.
- Disabling Paseo metadata generation globally, altering the owner's configured providers or credentials, or governing metadata generation outside OSGK-managed workspace creation.

## Decisions

### 1. One shared admission contract has separated owners

The canonical conditional contract will live in the harness workspace standard and be referenced from Governance, Operations, the governed Git/workspace guide, and lifecycle consumers. It activates only when Paseo is the selected outer harness; otherwise the existing native Codex or Pi adapter remains authoritative. Operations supplies repository, ref, checkpoint, publication, cleanliness, and Git-operation facts. The Paseo adapter supplies project/workspace identity, supported creation mode, provider placement, archive, and restore facts. The consumer supplies its phase, intended effect, required checkpoint, and phase-specific consequence.

The result is a typed outcome rather than a hidden registry: `admitted-here`, `replacement-started`, `workspace-created`, `read-only-remote`, or `blocked`, accompanied by exact observed identities and reasons. Consumers may not reinterpret a blocked outcome.

Alternative: embed complete logic in each skill. Rejected because it already produces drift and cannot enforce the same behavior for Codex and Pi. Alternative: create a persistent controller database. Rejected because Git, OpenSpec, and Paseo already own the necessary records and another registry creates reconciliation risk.

### 2. Local has a branch invariant, while synchronization is action-sensitive

When Paseo is the outer harness, the repository Local checkout must be attached to the qualified default branch, currently `main`, at every governed-change mutation boundary. It may be ahead of `origin/main` during authorized roadmap or prerequisite work; therefore equality with the remote tip is not a global invariant. An independent new change uses the fetched published default checkpoint. A dependency-bearing change uses its exact qualified trusted prerequisite checkpoint; publishing that prerequisite first occurs only when separately authorized and required.

Read-only questions, feedback assessment, qualification, and independent remote review do not force a placement change. Roadmap mutation may occur in Local under roadmap authority. Active-change mutation may not.

Alternative: require Local to equal `origin/main` continuously. Rejected because legitimate roadmap commits can exist before publication. Alternative: permit Local to follow the latest active change. Rejected because it makes the UI's Local choice nondeterministic and occupies the change branch outside Paseo ownership.

### 3. Change Initiate creates the OSGK-supplied workspace before provider launch and scaffolding

After bootstrap preflight validates the unused name and exact OpenSpec contract, Paseo-hosted initiation qualifies the governed identity and then follows one explicit sequence. Native Codex and Pi initiation continue through their existing adapters when Paseo is not the outer harness.

**Step A - qualify identity.** Resolve the repository, the qualified base (the fetched published default ref for an independent change or the exact trusted prerequisite ref for a dependent change), the deterministic branch `change/<change-name>`, the deterministic workspace slug and title, the provider, and the exact required Paseo compatibility contract.

**Step B - create the workspace only.** Ask Paseo to create exactly one workspace with `branch-off --base <qualified-checkpoint>`. The request must not carry the governed handoff as a first-agent context, a `nameContext`, prompt-derived branch-naming context, or any prompt or attachment whose only purpose is to let Paseo auto-name the workspace. Keep only the information Paseo needs for creation itself: the deterministic branch, slug/title, and qualified base.

**Step C - verify creation postconditions.** Before starting the provider, confirm that the returned workspace is the newly selected exact workspace and that its worktree path is within the expected Paseo-owned location. Confirm that the branch is exactly `change/<change-name>` and has not been renamed, that the required checkpoint and qualified-base relationship match the qualified creation result, and that the worktree is clean except for explicitly planned bootstrap state. Confirm that no duplicate governed lineage or workspace exists. The already reviewed independent comparison-base verification supplies the base check rather than a second mechanism.

**Step D - launch the provider separately.** Only after Step C passes, start or resume the selected provider against the existing verified workspace ID and supply the real OSGK continuation or handoff at that point. The launch must not request another new workspace, worktree, or branch.

**Step E - reverify admission.** The new or replacement provider reverifies the canonical workspace, branch, and checkpoint before any scaffold or protected plan mutation. Only the provider process creates the OpenSpec scaffold and runs ordinary preflight before proposal mutation.

The proposal and handoff record the repository, remote base checkpoint, deterministic branch, Paseo project/workspace ID, worktree path, provider, and current tip. If creation verification, provider startup, or ordinary preflight fails, the owned empty/scaffold-only state is retained and reported; it is not silently renamed or recreated.

Missing-workspace reconstruction applies the same separation: when an existing governed branch lacks its Paseo workspace, create or reconstruct the workspace, verify its identity and required checkpoint/comparison relationship, and then start the provider in that existing workspace. Do not combine reconstruction with prompt-bearing provider creation in a way that reactivates auto-naming. `checkout-branch` semantics change only as the comparison-base correction already requires.

When the canonical workspace already exists, create nothing merely to suppress naming. Start or resume the provider in that existing workspace under the existing exact-agent and postcondition rules.

Failure behavior: if the installed supported Paseo version still invokes branch/workspace structured-generation naming or changes the OSGK-supplied identity after creation and provider launch are separated as specified, preserve the observation and return through Plan Review and Change Update. Do not silently disable providers, alter user credentials or configuration, modify Paseo internals, retry through another workspace mode, or invent a naming controller. Execution receives one bounded conformance observation; it does not receive authority to keep redesigning around Paseo.

Alternative: scaffold in Local and move later. Rejected because the first protected write would occur in the wrong checkout. Alternative: create a Git worktree directly and register it afterward. Rejected because Paseo would not own the workspace lifecycle. Alternative: supply the governed handoff as first-agent context during workspace creation. Rejected because it delegates OSGK's deterministic identity to Paseo metadata generation and can spend owner-funded provider credits on a replacement name.

### 4. Existing changes use exact branch checkout, never branch-off

For Update, Execute, presiding Plan Review, presiding Change Review, and Complete, admission first resolves the qualified established branch and required checkpoint. If exactly one matching Paseo workspace exists, it is reused. If the workspace is missing but the unambiguous branch exists and its required checkpoint is available, Paseo uses `checkout-branch`. It never branches again from `main` for an established change. Missing-workspace reconstruction follows decision 3's create -> verify -> launch separation: create the workspace with `checkout-branch`, verify its identity and required checkpoint/comparison relationship, and only then start the provider in that existing workspace.

Dirty, divergent, multiply registered, unexpectedly detached, or unpublished-unavailable state returns `blocked` with the exact evidence and recovery decision. Missing lineage in a later phase does not authorize reconstruction from the default branch.

Alternative: always create a fresh worktree for a new session. Rejected because sessions belong inside a stable workspace and duplicate worktrees obscure authority and cleanup.

### 5. Wrong-place sessions are replaced, not rebound

Once an action is authorized and an exact destination is known, the Paseo adapter starts or resumes the selected Codex or Pi provider with the canonical worktree as its startup directory. When the canonical workspace already exists, replacement creates no new workspace; it starts or resumes the provider in that existing workspace. Before implementation finalizes this transition, one bounded installed-version smoke observation must prove that the replacement can be created in the other workspace, opened as a visible destination-workspace tab in the active client, used normally by the owner, and kept in the verified repository, branch, and checkpoint while the old process performs no target work. The first observation uses iOS `0.8.0` with CLI and daemon `0.8.0`; Desktop is qualified separately later. Each observation permits no retry or workaround. If one fails or its installed CLI, daemon, and client contract is incompatible, delivery stops, preserves the exact observation, and returns through Plan Review and Change Update to select the smallest supported unambiguous transition; execution does not invent a session router or change the contract itself.

`cd`, `git -C`, shell working-directory mutation, or claims based only on a prompt path cannot establish session ownership. These commands remain valid inside an already admitted process for ordinary subordinate operations.

Alternative: ask the owner to open the workspace manually. Rejected for routine exact placement because it exposes harness administration as an owner decision. Alternative: change the old process directory. Rejected because provider context, tool roots, and session ownership may remain stale even if a shell command runs elsewhere.

### 6. The runtime helper is thin, inspectable, and compatibility-qualified

Implementation will add a distributable Node command/library under `.openspec-kit/bin/` that reads live Git and Paseo state, normalizes supported CLI JSON, computes admission, and invokes only the selected supported Paseo operation. It stores no durable state. Command output is machine-readable and includes the CLI, daemon/server, active client kind and version or build identity, Desktop-management state when Desktop is the client, required capability observations, intent, result, created resource identifiers, and recovery information. Skills remain responsible for authority and phase routing.

The adapter contains a small declared compatibility baseline, not runtime state. CLI `0.8.0`, daemon `0.8.0`, and iOS `0.8.0` record the combination used for the completed Codex, Pi, archive, and history journeys. Different or missing version identities produce warnings rather than blocking admission. The contract declares required capabilities for workspace creation and reuse, provider placement, agent opening, owner interaction, identity reporting, archive, and retained history. Admission assumes compatibility when those capabilities pass and no concrete incompatible behavior is known. A failed capability or recorded incompatibility blocks before mutation with exact diagnostics.

Alternative: block every version not explicitly tested. Rejected because it would prevent routine Paseo upgrades without evidence of a defect. Alternative: trust command availability alone. Rejected because a reachable command does not prove the required behavior.

Alternative: prescribe commands only in prose. Rejected because safe identity matching and provider-neutral startup need deterministic parsing and tests. Alternative: automate through undocumented Paseo storage. Rejected because internal schemas are not a supported lifecycle API.

### 7. Independent Stage 1 review stays checkout-free without forcing remote publication

When an internal isolated profile is selected, the presiding agent freezes the contained packet and dispatches it through the existing sanctioned harness mechanism. The reviewer creates no durable branch, Git worktree, or Paseo workspace. For genuinely cross-machine or owner-operated external review, the presiding workflow publishes and verifies the exact immutable checkpoint only under applicable authority and `balanced` policy, and the reviewer uses that remote source. All findings return to the presiding workflow; only it records decisions or routes corrections.

If a route genuinely requires remote publication and the exact checkpoint cannot be published or fetched, review stops. Internal review does not gain a remote dependency merely to avoid a durable reviewer checkout.

Alternative: temporary reviewer worktrees. Rejected because read-only review does not need mutation isolation and would recreate the clutter this change removes.

### 8. Completion delegates retirement to Paseo

After integration and the existing cleanup guards pass, Change Complete verifies no agent, terminal, service, shared workspace reference, filesystem lock, dirt, unpublished commit, or recovery state needs the checkout. It then archives the exact Paseo workspace through the supported CLI and verifies inactive state plus owned-worktree release. Nested agents never delete the backing directory directly.

If retirement cannot complete, the completion record names the retained workspace, resource, retry predicate, and owner. Restoring archived history does not restore lifecycle authority.

Alternative: direct `git worktree remove`. Rejected for Paseo-owned paths because it bypasses workspace/session lifecycle and can strand metadata.

### 9. Improvement adoption is bounded to delivered behavior

The [continue-in-existing-qualified-worktree](../../../improvements/archive/2026-09-16-continue-in-existing-qualified-worktree/improvement.md) and [make-pi-paseo-resumption-bind-established-change-worktrees](../../../improvements/archive/2026-09-16-make-pi-paseo-resumption-bind-established-change-worktrees/improvement.md) packets moved intact to dated archive paths with dispositions linking this canonical plan. Their routine manual-move recommendation is superseded by automatic exact placement. The active [enforce-change-origins-and-preserve-workspaces-on-cleanup](../../../improvements/bugs/enforce-change-origins-and-preserve-workspaces-on-cleanup/improvement.md) packet remains active and is cited only as supporting evidence because native harnesses, cross-platform behavior, and broader restoration remain outside this design.

### 10. OSGK owns the qualified comparison independently of Paseo presentation

The existing admission helper gains one explicit input,
`--comparison-base <ref>`. For an independent new change, Change Initiate uses
the already-qualified published default ref, such as `origin/main`, both as
the `branch-off --base` source and the recorded comparison base. For a
dependency-bearing change, it uses the already-qualified prerequisite ref
instead. The governed local branch and same-named remote publication branch
remain lineage and destination identities; tracking configuration,
`pushRemote`, or an older remote topic tip never selects the comparison base.

An existing correct workspace is not recreated or modified for presentation.
If it is missing, admission continues to use Paseo 0.8.0's supported
`checkout-branch` operation, then independently verifies the governed branch,
required checkpoint, qualified comparison ref, and Git relationship. At a
review or acceptance boundary, OSGK computes one merge-base SHA from the
qualified comparison ref and governed tip, then derives both the cumulative
file diff and complete commit list from that SHA.

Paseo's Changes/Commits panel may support a decision only when its effective
comparison base is shown to agree with OSGK's qualified base. Otherwise it is
unverified presentation evidence and does not fail admission or ordinary
execution. Paseo's acknowledged existing-branch comparison defect and proposed
upstream correction are external evidence, not a dependency or implementation
surface for this change.

Alternative: repair the panel by forking Paseo or mutating its private
metadata. Rejected because OSGK can establish the governed comparison from Git
without assuming ownership of Paseo internals. Alternative: persist comparison
bases in a new registry. Rejected because the qualified lifecycle input and
live Git refs already supply the required facts.

## Risks / Trade-offs

- **[Paseo components and clients change independently]** → Record their identities, warn when they differ from the tested baseline, verify required capabilities, and fail only on a missing capability or concrete incompatible behavior.
- **[Workspace archive destroys recovery state]** → Reuse existing publication, cleanliness, occupancy, and recovery guards and retain on any uncertainty.
- **[External review cannot access an unpublished or private checkpoint]** → Verify publication and reviewer access before external dispatch; return a concrete blocker without local-checkout fallback. Internal isolated review keeps the sanctioned frozen-packet path.
- **[Local prerequisite work diverges from the remote base]** → Distinguish an independent fetched-default base from an exact qualified prerequisite checkpoint and publish only under separate authority when required.
- **[Installed Paseo cannot provide an interactable destination tab]** → Run one bounded smoke observation before finalizing the transition contract, allow no retry or workaround, and return a failure through Plan Review and Change Update before selecting the smallest supported unambiguous alternative.
- **[Active changes modify the same governance surfaces]** → Re-inventory `confirm-governed-frame` immediately before implementation and route semantic overlap through reviewed correction.
- **[Mobile UI still permits an invalid choice]** → Treat the UI as an entry point, not authority; admission automatically transfers exact cases and blocks unsafe ones.
- **[Paseo presents a different or opaque comparison base]** → Keep the workspace usable, label the panel unverified, and derive cumulative files and commits from one OSGK-computed merge base.

## Migration Plan

1. Land the shared normative contract and delta-spec implementation without changing existing lifecycle authority; Change Complete synchronizes accepted specs only after review and explicit acceptance.
2. Add the thin admission helper and extend the existing `governed-publication-policy` test family and executable inventory for inventory, decision, creation, placement, internal/external review, and retirement.
3. Update Change Initiate first so new changes acquire correct topology before scaffolding; then update existing-change consumers to reference the shared result.
4. Update managed kernel, Operations, harness standard, installed-user guide, distribution payload, and generated/source consistency checks.
5. Run focused and full automated suites, then perform the installed-version replacement-tab feasibility observation and the Codex and Pi Paseo journeys in a bounded disposable project with explicit setup and supported-owner cleanup.
6. Adopt and archive the two fully satisfied improvement packets only after the complete plan links their destinations.
7. Extend the existing admission helper and focused test family with the qualified comparison-base input and authoritative cumulative Git proof; do not add a Paseo fork or durable state owner.

Rollback reverts the consumer and helper changes together and restores the prior documented manual behavior. It does not delete any workspace created during evaluation; those remain subject to inspected cleanup. Improvement packets remain archived with a superseding disposition if implementation is abandoned after adoption.

## Documentation Plan

- Revise `.openspec-kit/standards/harness-workspaces.md` as the canonical admission and provider-placement contract. State that when OSGK supplies the governed branch/workspace identity, the workspace is established without first-agent auto-naming context, the resulting identity is verified, and only then is the provider started in that existing workspace with the governed handoff; OSGK-owned identity is not delegated to harness metadata generation.
- Revise `.openspec-kit/standards/operations-and-handoffs.md` for the Git fact boundary and admission handoff.
- Revise `.openspec-kit/docs/governed-git-lineage.md` with owner-facing Local/new-worktree/existing-branch guidance, conditional Paseo behavior, native-route preservation, internal versus external review, and guarded archive. Explain plainly that OSGK chooses the governed branch/workspace name, Paseo hosts it rather than choosing a replacement, and workspace placement completes before the governed agent prompt is delivered.
- Replace the stale root repository declaration with `Policy: balanced` directly; add no compatibility or migration machinery for `publish-on-reliance`.
- Update `docs/testing.md` only if extending `governed-publication-policy` materially changes its recorded purpose, risk, apparatus, trigger, limitation, or reconsideration condition, and keep executable membership solely in `scripts/test-inventory.mjs`.
- Update `.openspec-kit/GOVERNANCE.md`, the managed root `AGENTS.md` block, lifecycle skill instructions, and delta specs with references and phase-specific consequences rather than duplicated algorithms. Reserve accepted-spec synchronization for Change Complete.
- Update `.openspec-kit/README.md` and any command reference needed to expose the supported helper surface.
- Document the tested Paseo compatibility baseline, required capabilities, nonblocking version warnings, and blocking concrete incompatibility diagnostics.
- Document the qualified comparison-base input, authoritative merge-base proof, distinct remote-topic role, and limitation of an unverifiable Paseo Changes/Commits panel.
- Preserve `.openspec-kit/distribution.txt` coverage and verify installed copies receive identical managed text and executable assets.
