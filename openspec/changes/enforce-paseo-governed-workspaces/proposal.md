## Why

When Paseo is the active outer harness, governed changes can still begin or resume in the wrong checkout, create duplicate branches and worktrees, or leave the owner to repair routine workspace placement. The project needs one shared Paseo admission rule that keeps Local on `main`, binds each active OpenSpec change to one Paseo-owned `change/<change-name>` workspace, and places both Codex and Pi there before change-relative work without removing the supported native Codex and Pi routes.

## What Changes

- Make Governance require shared Paseo workspace admission before any change-relative scaffold, planning write, execution, presiding review record, acceptance record, or completion mutation performed through Paseo; preserve native Codex and Pi admission through their existing adapters.
- Keep the repository's Local checkout on `main`; allow read-only qualification and roadmap work there, but never active-change mutation.
- Move Paseo-hosted Change Initiate branch/workspace creation before the OpenSpec scaffold: branch an independent change from the fetched published default checkpoint, or use an exact qualified prerequisite checkpoint for a dependent change, create exactly one Paseo-owned workspace, and start the selected Codex or Pi provider there. For OSGK-managed Paseo workspace creation, OSGK supplies the deterministic governed branch/workspace identity and does not delegate it to Paseo metadata generation: it creates the workspace without first-agent naming context, verifies the exact branch, required checkpoint, qualified-base relationship, cleanliness and workspace identity, and only then starts the selected provider in that existing workspace and delivers the governed handoff.
- Reuse the same workspace throughout Update, Execute, presiding Plan Review and Change Review, and Complete. If the current agent is elsewhere, automatically start a replacement agent in the exact qualified workspace instead of asking the owner to move manually.
- Recreate a missing workspace with `checkout-branch` only from the qualified established branch and checkpoint. Refuse ambiguous, dirty, divergent, unpublished-unavailable, or conflicting lineage and workspace state.
- Carry one separately qualified comparison base, using the published default ref for an independent change or the qualified prerequisite ref for a dependent change. Verify cumulative files and commits from one Git merge base even when Paseo cannot expose or preserve the same comparison base.
- Keep internal isolated Stage 1 checkout-free through the existing sanctioned frozen-packet harness mechanism. Use exact verified remote publication only for genuinely cross-machine or owner-operated external review.
- Archive the Paseo workspace after verified integration and existing cleanup guards pass, while retaining unsafe or recovery-bearing state with an exact reason.
- Add provider-neutral compatibility observations, a tested CLI/daemon/iOS baseline that warns rather than blocks on version differences, an observed owner-facing replacement-tab feasibility gate, and real Codex-through-Paseo and Pi-through-Paseo acceptance journeys in a bounded disposable project.
- Adopt and disposition the archived [continue-in-existing-qualified-worktree](../../../improvements/archive/2026-09-16-continue-in-existing-qualified-worktree/improvement.md) and [make-pi-paseo-resumption-bind-established-change-worktrees](../../../improvements/archive/2026-09-16-make-pi-paseo-resumption-bind-established-change-worktrees/improvement.md) packets. Use [enforce-change-origins-and-preserve-workspaces-on-cleanup](../../../improvements/bugs/enforce-change-origins-and-preserve-workspaces-on-cleanup/improvement.md) as supporting evidence while leaving it active for native-harness, cross-platform, and broader restoration scope this change does not deliver.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: Add the canonical conditional Paseo workspace-admission and provider-placement contract shared by Governance, Operations, harness adapters, and lifecycle consumers; preserve native routes, keep OSGK's independently verified Git comparison authoritative, and treat an unverifiable Paseo Changes/Commits panel as presentation evidence only.
- `change-initiation`: Establish the governed Paseo branch and workspace before scaffolding or first-plan mutation.
- `change-update`: Resume or reconstruct the one qualified Paseo workspace without creating another lineage.
- `change-execution`: Place Codex or Pi in the exact existing workspace before delivery and refuse command-directory workarounds.
- `plan-review`: Keep independent Stage 1 checkout-free and perform presiding review in the canonical workspace.
- `change-review`: Keep independent Stage 1 checkout-free and perform presiding delivery review in the canonical workspace.
- `change-completion`: Archive the eligible Paseo workspace through the host-owned lifecycle after verified integration.

## Impact

- Shared behavior: root `AGENTS.md` managed kernel, `.openspec-kit/GOVERNANCE.md`, Operations, harness workspace adapters, and the installed-user governed Git/workspace guide.
- Consumer behavior: Change Initiate, Update, Execute, Plan Review, Change Review, and Complete skills plus their accepted specifications.
- Runtime surface: a thin OSGK/Paseo admission and placement command or library that composes Git, OpenSpec, and installed Paseo APIs without creating another registry or controller, and that keeps workspace creation separate from provider launch.
- Metadata boundary: this change does not disable Paseo metadata generation globally, alter the owner's configured providers or credentials, modify Paseo, or govern metadata generation outside OSGK-managed workspace creation.
- Comparison surface: the same thin helper accepts `--comparison-base <ref>` and reports the qualified ref, computed merge base, cumulative file result, and complete cumulative commit list without storing them in another registry.
- Verification: extend the existing `governed-publication-policy` family and its executable inventory entry with focused Git/Paseo fixtures and provider-neutral placement tests; run one real Codex-through-Paseo journey, one real Pi-through-Paseo journey, and guarded cleanup/recovery checks in a bounded disposable project.
- Improvement disposition: archive the two adopted bug packets intact with links to this change; leave the broader origin/cleanup packet active and explicitly partially satisfied.
- Roadmap: no lifecycle effect. The active CLI-experiment roadmap excludes this broader workspace topology, so this is an owner-approved standalone correction.

## Evidence and Acceptance Plan

### Automated Evidence 1: Admission inventory

Fixture tests prove deterministic repository, Local, branch, checkpoint, worktree, Paseo project/workspace, cleanliness, publication, and provider-support classification, including fail-closed ambiguity.

### Automated Evidence 2: New-change ordering

Tests prove an independent Change Initiate uses the qualified published default checkpoint, a dependency-bearing initiation uses its exact trusted prerequisite checkpoint, Paseo-hosted initiation creates `change/<change-name>` and its workspace before the scaffold, and native Codex/Pi initiation remains supported without Paseo. They also prove that OSGK-managed creation receives the exact `change/<change-name>` branch and qualified base; that the workspace-create request carries no first-agent naming context, `nameContext`, or prompt-derived naming payload; that provider launch cannot occur until the returned workspace's exact ID and path, deterministic branch, required checkpoint and qualified-base relationship, and cleanliness are verified; that a simulated unexpected branch or checkpoint result blocks provider launch; that missing-workspace reconstruction follows create -> verify -> launch; and that the correction mutates no global metadata or provider configuration and introduces no registry, controller, or other persistent state.

### Automated Evidence 3: Existing-change reuse

Tests prove Update, Execute, presiding reviews, and Complete reuse the single qualified workspace; a missing workspace uses existing-branch checkout semantics; no duplicate branch or nested worktree is created.

### Automated Evidence 4: Provider placement

Installed-version tests prove version or client differences produce warnings while observed required capabilities permit admission; concrete incompatible evidence and missing capabilities still block. They also prove Codex and Pi start with the canonical workspace as their actual process directory and command-only rebinding is rejected. CLI `0.8.0`, daemon `0.8.0`, and iOS `0.8.0` remain the tested baseline rather than a version gate. One bounded installed-Paseo observation on a disposable project records the installed CLI/daemon/client tuple, the exact branch/base/workspace inputs, the workspace-create and provider-start commands and results, the branch and any workspace title before and after provider start, and the daemon-log interval around the operation. It passes only when the workspace keeps the OSGK-supplied identity, the provider starts afterward with the real governed handoff, and no `BranchName` or equivalent automatic branch/workspace structured-generation event attributable to that workspace occurs during the OSGK creation transition.

### Automated Evidence 5: Review isolation

Tests prove internal isolated Stage 1 consumes the exact frozen packet through the sanctioned harness mechanism without another durable checkout, while genuinely cross-machine or owner-operated external review uses exact verified remote publication and blocks when required access is unavailable.

### Automated Evidence 6: Guarded retirement

Tests prove Paseo archive is requested only after completion guards pass, active resources retain the workspace with a recovery reason, and Local remains on the default branch.

### Automated Evidence 7: Distribution integrity

Managed-block, payload-boundary, documentation-link, exact-version, and installed-copy checks prove every consumer receives and references the same shared rule.

### Automated Evidence 8: Authoritative cumulative comparison

Focused tests prove an independent change carries `origin/main`, a dependent
change carries its qualified prerequisite, an existing or reconstructed
workspace produces the same OSGK comparison, and an older same-named remote
topic branch cannot become the comparison base. Both cumulative file and
commit results derive from one merge-base SHA. An unverifiable Paseo panel is
not promoted into governance evidence or treated as failed workspace
admission.

### Human Acceptance 1: Codex through Paseo

In a bounded disposable project, start from Local on `main`, initiate a disposable governed change, observe one new Paseo workspace on the deterministic change branch, and confirm the replacement Codex session opens as a visible, interactable destination-workspace tab that reports that workspace, branch, and checkpoint before any artifact write.

### Human Acceptance 2: Pi through Paseo

In the same bounded disposable project, resume an established change from the wrong visible workspace, observe automatic Pi placement in the one existing canonical workspace and an unambiguous owner-facing transition, and confirm no duplicate branch, worktree, or workspace appears.

### Human Acceptance 3: Completion and history

Complete the disposable journey, confirm Paseo archives the eligible workspace and releases its owned worktree while retaining supported session/history access, and confirm reopening history grants no governance authority.

The implementation records exact commands, observed CLI/daemon/client identities, capability results, checkpoints, workspace identifiers, observed results, and cleanup outcomes for each applicable label. The first observation uses the iOS `0.8.0` client with CLI and daemon `0.8.0`; those values remain the tested baseline. Other versions or clients warn but do not block when required capabilities pass and no concrete incompatibility is known. A failed or unavailable real-provider journey blocks acceptance unless the plan is explicitly updated and re-reviewed; a mocked journey is not a substitute.

## Confirmed Outcome and Authority

The owner approved a standalone plan that, when Paseo is the active outer harness, keeps Local predictably on `main`, gives each active governed change one reusable Paseo workspace on its OSGK-supplied deterministic branch, creates that workspace without first-agent naming context and verifies its identity before automatically placing Codex or Pi in it, and retires the workspace safely after completion. The plan also keeps the qualified comparison base distinct from the governed branch and publication destination, with OSGK's cumulative Git proof authoritative when Paseo's panel cannot prove the same base. Native Codex and Pi routes remain supported. Internal isolated review stays checkout-free through the sanctioned frozen-packet mechanism; external review uses verified remote publication when actually required. Roadmap work may remain in Local. Routine exact placement is system work; the owner is asked only for a consequential ambiguity or recovery decision. The two named improvement packets are adopted as advisory evidence and the broader origin/cleanup packet remains active.

This planning authority includes the complete proposal, delta specifications, design, delivery task ledger, support records, improvement dispositions, one `initiate:` checkpoint, and Plan Review correction sequence. It grants no implementation, acceptance, completion, roadmap lifecycle, merge, deletion, or unrelated publication authority. Delivery directly replaces the stale root declaration with `Policy: balanced`; it adds no legacy-policy compatibility. That policy governs only publication separately required and authorized by the applicable route.

## Complete-plan Readiness Result

**Result: ready for Plan Review after bounded correction.** The spec-driven proposal, seven existing full-path delta-specification files, design, and task ledger remain complete under the repository-local action context. The proposal contains one Evidence and Acceptance Plan with sequential Automated Evidence 1–8 and Human Acceptance 1–3 labels. The design contains one Documentation Plan.

OpenSpec reports eight delta operations. The corrected archive-applicability comparison covers four `ADDED` requirements and four `MODIFIED` requirements owned by `change-initiation`, `plan-review`, and `change-review`. Modified blocks retain applicable accepted scenarios, preserve the separate accepted local-isolated-review rule, and add only conditional Paseo placement, qualified prerequisite-base, or true external-review behavior. Strict validation must pass after correction. `skip_specs` remains absent because governed behavior changes.

The CLI-tracked ledger remains delivery-only implementation, documentation, test, validation, evidence-preparation, and cleanup work. It prepares but does not request or record Human Acceptance, perform Plan Review, accept or complete the change, alter roadmap state, or treat improvement adoption as implementation authority. Task 1.1 makes reconciliation with the active `confirm-governed-frame` checkpoint a prerequisite before shared-surface edits.
