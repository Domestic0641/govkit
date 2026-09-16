## Context

See [proposal.md](proposal.md#why) for motivation. OSGK already owns Git lineage qualification in Operations and version-sensitive provider guidance in the harness workspace standard, but consumers can interpret those rules independently and Paseo currently exposes Local, new-worktree, and branch selections without a repository policy layer. The result is a gap between governance authority and the checkout in which a Codex or Pi process actually starts.

Paseo 0.8.0 distinguishes its existing Local checkout from managed worktree workspaces. Its supported CLI offers `branch-off` from an explicit base for a new branch, `checkout-branch` for an established branch, provider selection, and workspace archive. Git still owns branch attachment and one-branch-per-worktree truth. OpenSpec 1.8.0 requires the change scaffold to exist before ordinary change-specific preflight, so initiation needs a bootstrap preflight before workspace creation and a normal preflight immediately after scaffold creation.

This plan overlaps files likely touched by the active `confirm-governed-frame` change. Implementation must re-inventory that change's accepted or current checkpoint before editing shared Governance, Operations, harness, and lifecycle surfaces, preserve its protected meaning, and route any semantic collision through Change Update rather than silently choosing an order.

The current plan was necessarily bootstrapped under the old ordering: its scaffold was created in Local after bootstrap preflight and the checkout was then placed on `change/enforce-paseo-governed-workspaces`. That is transition evidence, not precedent. Before Plan Review, Local is restored to `main` and this branch is attached to one Paseo-owned workspace so the remainder of the lifecycle exercises the intended topology.

## Goals / Non-Goals

**Goals:**

- Give every lifecycle consumer one normative admission result instead of duplicating Git and Paseo decisions.
- Make process startup placement verifiable for Codex and Pi while keeping Git and Paseo ownership boundaries explicit.
- Make routine creation, reuse, provider launch, and retirement automatic under existing governed-action authority.
- Preserve exact recovery evidence and ask the owner only when a consequential ambiguity cannot be resolved safely.

**Non-Goals:**

- Changing Paseo's mobile UI or hiding Local/new-worktree controls upstream.
- Creating a persistent OSGK workspace registry, daemon, scheduler, or second source of truth.
- Guaranteeing cross-platform Paseo behavior that the installed version cannot demonstrate.
- Closing the broader native-harness, arbitrary-origin, or general restoration scope in [enforce-change-origins-and-preserve-workspaces-on-cleanup](../../../improvements/bugs/enforce-change-origins-and-preserve-workspaces-on-cleanup/improvement.md).
- Moving independent read-only reviewers into local workspaces.

## Decisions

### 1. One shared admission contract has separated owners

The canonical contract will live in the harness workspace standard and be referenced from Governance, Operations, the governed Git/workspace guide, and lifecycle consumers. Operations supplies repository, ref, checkpoint, publication, cleanliness, and Git-operation facts. The harness adapter supplies Paseo project/workspace identity, supported creation mode, occupancy, provider placement, archive, and restore facts. The consumer supplies its phase, intended effect, required checkpoint, and phase-specific consequence.

The result is a typed outcome rather than a hidden registry: `admitted-here`, `replacement-started`, `workspace-created`, `read-only-remote`, or `blocked`, accompanied by exact observed identities and reasons. Consumers may not reinterpret a blocked outcome.

Alternative: embed complete logic in each skill. Rejected because it already produces drift and cannot enforce the same behavior for Codex and Pi. Alternative: create a persistent controller database. Rejected because Git, OpenSpec, and Paseo already own the necessary records and another registry creates reconciliation risk.

### 2. Local has a branch invariant, while synchronization is action-sensitive

The repository Local checkout must be attached to the qualified default branch, currently `main`, at every governed-change mutation boundary. It may be ahead of `origin/main` during authorized roadmap work; therefore equality with the remote tip is not a global invariant. New change bases are resolved only after fetching and verifying the explicit published default branch.

Read-only questions, feedback assessment, qualification, and independent remote review do not force a placement change. Roadmap mutation may occur in Local under roadmap authority. Active-change mutation may not.

Alternative: require Local to equal `origin/main` continuously. Rejected because legitimate roadmap commits can exist before publication. Alternative: permit Local to follow the latest active change. Rejected because it makes the UI's Local choice nondeterministic and occupies the change branch outside Paseo ownership.

### 3. Change Initiate performs creation before scaffolding

After bootstrap preflight validates the unused name and exact OpenSpec contract, initiation fetches the qualified remote, asks Paseo to create exactly one workspace with `branch-off --base origin/<default>`, and starts the selected provider there. Only the replacement process creates the OpenSpec scaffold and runs ordinary preflight before proposal mutation.

The proposal and handoff record the repository, remote base checkpoint, deterministic branch, Paseo project/workspace ID, worktree path, provider, and current tip. If provider startup or ordinary preflight fails, the owned empty/scaffold-only state is retained and reported; it is not silently renamed or recreated.

Alternative: scaffold in Local and move later. Rejected because the first protected write would occur in the wrong checkout. Alternative: create a Git worktree directly and register it afterward. Rejected because Paseo would not own the workspace lifecycle.

### 4. Existing changes use exact branch checkout, never branch-off

For Update, Execute, presiding Plan Review, presiding Change Review, and Complete, admission first resolves the qualified established branch and required checkpoint. If exactly one matching Paseo workspace exists, it is reused. If the workspace is missing but the unambiguous branch exists and its required checkpoint is available, Paseo uses `checkout-branch`. It never branches again from `main` for an established change.

Dirty, divergent, occupied, multiply registered, unexpectedly detached, or unpublished-unavailable state returns `blocked` with the exact evidence and recovery decision. Missing lineage in a later phase does not authorize reconstruction from the default branch.

Alternative: always create a fresh worktree for a new session. Rejected because sessions belong inside a stable workspace and duplicate worktrees obscure authority and cleanup.

### 5. Wrong-place sessions are replaced, not rebound

Once an action is authorized and an exact destination is known, the adapter starts or resumes the selected Codex or Pi provider through Paseo with the canonical worktree as its startup directory. It sends a bounded handoff containing governed frame and admission facts. The replacement re-verifies them before effects; the old process performs no target work.

`cd`, `git -C`, shell working-directory mutation, or claims based only on a prompt path cannot establish session ownership. These commands remain valid inside an already admitted process for ordinary subordinate operations.

Alternative: ask the owner to open the workspace manually. Rejected for routine exact placement because it exposes harness administration as an owner decision. Alternative: change the old process directory. Rejected because provider context, tool roots, and session ownership may remain stale even if a shell command runs elsewhere.

### 6. The runtime helper is thin, inspectable, and version-qualified

Implementation will add a distributable Node command/library under `.openspec-kit/bin/` that reads live Git and Paseo state, normalizes supported CLI JSON, computes admission, and invokes only the selected supported Paseo operation. It stores no durable state. Command output is machine-readable and includes installed versions, intent, observations, result, created resource identifiers, and recovery information. Skills remain responsible for authority and phase routing.

Paseo commands and response fields are capability-detected against the installed version before mutation. Unsupported or changed behavior blocks with a version diagnostic. Tests use injected command runners and isolated repositories; real-provider journeys validate the integration boundary.

Alternative: prescribe commands only in prose. Rejected because safe identity matching and provider-neutral startup need deterministic parsing and tests. Alternative: automate through undocumented Paseo storage. Rejected because internal schemas are not a supported lifecycle API.

### 7. Independent Stage 1 review is a remote reader

When an isolated profile is selected, the presiding agent publishes and verifies the exact immutable checkpoint under publication policy, then sends the reviewer a bounded packet with repository identity, commit, comparison base, artifact paths, and review standard. The reviewer uses remote repository content and creates no branch, checkout, Git worktree, or Paseo workspace. All findings return to the presiding workspace; only the presiding workflow records decisions or routes corrections.

If the exact checkpoint cannot be published or fetched by the reviewer, review stops. It does not fall back to local reviewer checkout.

Alternative: temporary reviewer worktrees. Rejected because read-only review does not need mutation isolation and would recreate the clutter this change removes.

### 8. Completion delegates retirement to Paseo

After integration and the existing cleanup guards pass, Change Complete verifies no agent, terminal, service, shared workspace reference, filesystem lock, dirt, unpublished commit, or recovery state needs the checkout. It then archives the exact Paseo workspace through the supported CLI and verifies inactive state plus owned-worktree release. Nested agents never delete the backing directory directly.

If retirement cannot complete, the completion record names the retained workspace, resource, retry predicate, and owner. Restoring archived history does not restore lifecycle authority.

Alternative: direct `git worktree remove`. Rejected for Paseo-owned paths because it bypasses workspace/session lifecycle and can strand metadata.

### 9. Improvement adoption is bounded to delivered behavior

The [continue-in-existing-qualified-worktree](../../../improvements/archive/2026-09-16-continue-in-existing-qualified-worktree/improvement.md) and [make-pi-paseo-resumption-bind-established-change-worktrees](../../../improvements/archive/2026-09-16-make-pi-paseo-resumption-bind-established-change-worktrees/improvement.md) packets moved intact to dated archive paths with dispositions linking this canonical plan. Their routine manual-move recommendation is superseded by automatic exact placement. The active [enforce-change-origins-and-preserve-workspaces-on-cleanup](../../../improvements/bugs/enforce-change-origins-and-preserve-workspaces-on-cleanup/improvement.md) packet remains active and is cited only as supporting evidence because native harnesses, cross-platform behavior, and broader restoration remain outside this design.

## Risks / Trade-offs

- **[Paseo CLI changes across versions]** → Capability-detect the installed CLI and JSON contract, pin evidence to exact versions, and fail before mutation when unsupported.
- **[Automatic replacement duplicates a live provider]** → Inspect occupancy first, resume when supported, start only one exact replacement, and make the old process stop target work after handoff.
- **[Workspace archive destroys recovery state]** → Reuse existing publication, cleanliness, occupancy, and recovery guards and retain on any uncertainty.
- **[Remote review cannot access an unpublished or private checkpoint]** → Verify publication and reviewer access before dispatch; return a concrete blocker without local-checkout fallback.
- **[Local roadmap work diverges from the remote base]** → Separate Local's branch invariant from initiation's explicit fetched remote-base selection.
- **[Active changes modify the same governance surfaces]** → Re-inventory `confirm-governed-frame` immediately before implementation and route semantic overlap through reviewed correction.
- **[Mobile UI still permits an invalid choice]** → Treat the UI as an entry point, not authority; admission automatically transfers exact cases and blocks unsafe ones.

## Migration Plan

1. Land the shared normative contract and accepted spec changes without changing existing lifecycle authority.
2. Add the thin admission helper and isolated fixtures for inventory, decision, creation, placement, remote review, and retirement.
3. Update Change Initiate first so new changes acquire correct topology before scaffolding; then update existing-change consumers to reference the shared result.
4. Update managed kernel, Operations, harness standard, installed-user guide, distribution payload, and generated/source consistency checks.
5. Run focused and full automated suites, then perform the disposable Codex and Pi Paseo journeys and preserve labeled evidence.
6. Adopt and archive the two fully satisfied improvement packets only after the complete plan links their destinations.

Rollback reverts the consumer and helper changes together and restores the prior documented manual behavior. It does not delete any workspace created during evaluation; those remain subject to inspected cleanup. Improvement packets remain archived with a superseding disposition if implementation is abandoned after adoption.

## Documentation Plan

- Revise `.openspec-kit/standards/harness-workspaces.md` as the canonical admission and provider-placement contract.
- Revise `.openspec-kit/standards/operations-and-handoffs.md` for the Git fact boundary and admission handoff.
- Revise `.openspec-kit/docs/governed-git-lineage.md` with owner-facing Local/new-worktree/existing-branch guidance, automatic replacement behavior, remote review, and guarded archive.
- Update `.openspec-kit/GOVERNANCE.md`, the managed root `AGENTS.md` block, lifecycle skill instructions, and accepted specs with references and phase-specific consequences rather than duplicated algorithms.
- Update `.openspec-kit/README.md` and any command reference needed to expose the supported helper surface.
- Preserve `.openspec-kit/distribution.txt` coverage and verify installed copies receive identical managed text and executable assets.
