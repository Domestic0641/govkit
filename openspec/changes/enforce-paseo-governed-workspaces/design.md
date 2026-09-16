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

## Decisions

### 1. One shared admission contract has separated owners

The canonical conditional contract will live in the harness workspace standard and be referenced from Governance, Operations, the governed Git/workspace guide, and lifecycle consumers. It activates only when Paseo is the selected outer harness; otherwise the existing native Codex or Pi adapter remains authoritative. Operations supplies repository, ref, checkpoint, publication, cleanliness, and Git-operation facts. The Paseo adapter supplies project/workspace identity, supported creation mode, provider placement, archive, and restore facts. The consumer supplies its phase, intended effect, required checkpoint, and phase-specific consequence.

The result is a typed outcome rather than a hidden registry: `admitted-here`, `replacement-started`, `workspace-created`, `read-only-remote`, or `blocked`, accompanied by exact observed identities and reasons. Consumers may not reinterpret a blocked outcome.

Alternative: embed complete logic in each skill. Rejected because it already produces drift and cannot enforce the same behavior for Codex and Pi. Alternative: create a persistent controller database. Rejected because Git, OpenSpec, and Paseo already own the necessary records and another registry creates reconciliation risk.

### 2. Local has a branch invariant, while synchronization is action-sensitive

When Paseo is the outer harness, the repository Local checkout must be attached to the qualified default branch, currently `main`, at every governed-change mutation boundary. It may be ahead of `origin/main` during authorized roadmap or prerequisite work; therefore equality with the remote tip is not a global invariant. An independent new change uses the fetched published default checkpoint. A dependency-bearing change uses its exact qualified trusted prerequisite checkpoint; publishing that prerequisite first occurs only when separately authorized and required.

Read-only questions, feedback assessment, qualification, and independent remote review do not force a placement change. Roadmap mutation may occur in Local under roadmap authority. Active-change mutation may not.

Alternative: require Local to equal `origin/main` continuously. Rejected because legitimate roadmap commits can exist before publication. Alternative: permit Local to follow the latest active change. Rejected because it makes the UI's Local choice nondeterministic and occupies the change branch outside Paseo ownership.

### 3. Change Initiate performs creation before scaffolding

After bootstrap preflight validates the unused name and exact OpenSpec contract, Paseo-hosted initiation resolves either the fetched published default checkpoint for an independent change or the exact qualified trusted prerequisite checkpoint for a dependent change, asks Paseo to create exactly one workspace with `branch-off --base <qualified-checkpoint>`, and starts the selected provider there. Only the replacement process creates the OpenSpec scaffold and runs ordinary preflight before proposal mutation. Native Codex and Pi initiation continue through their existing adapters when Paseo is not the outer harness.

The proposal and handoff record the repository, remote base checkpoint, deterministic branch, Paseo project/workspace ID, worktree path, provider, and current tip. If provider startup or ordinary preflight fails, the owned empty/scaffold-only state is retained and reported; it is not silently renamed or recreated.

Alternative: scaffold in Local and move later. Rejected because the first protected write would occur in the wrong checkout. Alternative: create a Git worktree directly and register it afterward. Rejected because Paseo would not own the workspace lifecycle.

### 4. Existing changes use exact branch checkout, never branch-off

For Update, Execute, presiding Plan Review, presiding Change Review, and Complete, admission first resolves the qualified established branch and required checkpoint. If exactly one matching Paseo workspace exists, it is reused. If the workspace is missing but the unambiguous branch exists and its required checkpoint is available, Paseo uses `checkout-branch`. It never branches again from `main` for an established change.

Dirty, divergent, multiply registered, unexpectedly detached, or unpublished-unavailable state returns `blocked` with the exact evidence and recovery decision. Missing lineage in a later phase does not authorize reconstruction from the default branch.

Alternative: always create a fresh worktree for a new session. Rejected because sessions belong inside a stable workspace and duplicate worktrees obscure authority and cleanup.

### 5. Wrong-place sessions are replaced, not rebound

Once an action is authorized and an exact destination is known, the Paseo adapter starts or resumes the selected Codex or Pi provider with the canonical worktree as its startup directory. Before implementation finalizes this transition, one bounded installed-version smoke observation must prove that the replacement can be created in the other workspace, opened as a visible destination-workspace tab in the active client, used normally by the owner, and kept in the verified repository, branch, and checkpoint while the old process performs no target work. The first observation uses iOS `0.8.0` with CLI and daemon `0.8.0`; Desktop is qualified separately later. Each observation permits no retry or workaround. If one fails or its installed CLI, daemon, and client contract is incompatible, delivery stops, preserves the exact observation, and returns through Plan Review and Change Update to select the smallest supported unambiguous transition; execution does not invent a session router or change the contract itself.

`cd`, `git -C`, shell working-directory mutation, or claims based only on a prompt path cannot establish session ownership. These commands remain valid inside an already admitted process for ordinary subordinate operations.

Alternative: ask the owner to open the workspace manually. Rejected for routine exact placement because it exposes harness administration as an owner decision. Alternative: change the old process directory. Rejected because provider context, tool roots, and session ownership may remain stale even if a shell command runs elsewhere.

### 6. The runtime helper is thin, inspectable, and compatibility-qualified

Implementation will add a distributable Node command/library under `.openspec-kit/bin/` that reads live Git and Paseo state, normalizes supported CLI JSON, computes admission, and invokes only the selected supported Paseo operation. It stores no durable state. Command output is machine-readable and includes the CLI, daemon/server, active client kind and version or build identity, Desktop-management state when Desktop is the client, required capability observations, intent, result, created resource identifiers, and recovery information. Skills remain responsible for authority and phase routing.

The adapter contains a small declared compatibility contract, not runtime state. The first bounded smoke observation establishes one exact candidate CLI/daemon/iOS tuple for implementation. A tuple becomes supported only after the real Codex, Pi, archive, and history journeys pass through that client. Desktop requires its own observed identity and equivalent conformance evidence before it is supported; an iOS result is not transferred to Desktop. The contract declares required capabilities for workspace creation and reuse, provider placement, agent opening, owner interaction, identity reporting, archive, and retained history. Admission requires both a supported active-client tuple and successful capability checks; independent component minimums never imply combination compatibility. A lower bound or semver range may replace an exact component only after the oldest claimed combination passes the same cross-component conformance evidence. Untested clients or mixtures, absent identity, version skew outside the declared tuple, and missing or changed capabilities block before mutation with exact diagnostics.

Alternative: trust capability probes without a version contract. Rejected because a reachable command does not prove compatible cross-component semantics. Alternative: require only independent minimum CLI and daemon versions. Rejected because independently sufficient versions can still form an untested or incompatible pair.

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

- **[Paseo components and clients change independently]** → Record and check the complete CLI/daemon/active-client tuple plus required capabilities, begin with one exact iOS tuple, qualify Desktop separately, widen only from equivalent conformance evidence, and fail before mutation on unsupported skew or an untested client.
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

- Revise `.openspec-kit/standards/harness-workspaces.md` as the canonical admission and provider-placement contract.
- Revise `.openspec-kit/standards/operations-and-handoffs.md` for the Git fact boundary and admission handoff.
- Revise `.openspec-kit/docs/governed-git-lineage.md` with owner-facing Local/new-worktree/existing-branch guidance, conditional Paseo behavior, native-route preservation, internal versus external review, and guarded archive.
- Replace the stale root repository declaration with `Policy: balanced` directly; add no compatibility or migration machinery for `publish-on-reliance`.
- Update `docs/testing.md` only if extending `governed-publication-policy` materially changes its recorded purpose, risk, apparatus, trigger, limitation, or reconsideration condition, and keep executable membership solely in `scripts/test-inventory.mjs`.
- Update `.openspec-kit/GOVERNANCE.md`, the managed root `AGENTS.md` block, lifecycle skill instructions, and delta specs with references and phase-specific consequences rather than duplicated algorithms. Reserve accepted-spec synchronization for Change Complete.
- Update `.openspec-kit/README.md` and any command reference needed to expose the supported helper surface.
- Document the supported Paseo compatibility tuple, how its evidence was obtained, required capabilities, fail-closed diagnostics, and the rule for widening exact versions into tested minimums or ranges.
- Document the qualified comparison-base input, authoritative merge-base proof, distinct remote-topic role, and limitation of an unverifiable Paseo Changes/Commits panel.
- Preserve `.openspec-kit/distribution.txt` coverage and verify installed copies receive identical managed text and executable assets.
