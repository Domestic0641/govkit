## Why

Governed changes can still begin or resume in the wrong Paseo checkout, create duplicate branches and worktrees, or leave the owner to repair routine workspace placement. The project needs one shared admission rule that keeps Local on `main`, binds each active OpenSpec change to one Paseo-owned `change/<change-name>` workspace, and places both Codex and Pi there before change-relative work.

## What Changes

- Make Governance require shared workspace admission before any change-relative scaffold, planning write, execution, presiding review record, acceptance record, or completion mutation.
- Keep the repository's Local checkout on `main`; allow read-only qualification and roadmap work there, but never active-change mutation.
- Move Change Initiate's branch/workspace creation before the OpenSpec scaffold: branch off the fetched published default branch, create exactly one Paseo-owned workspace, and start the selected Codex or Pi provider there.
- Reuse the same workspace throughout Update, Execute, presiding Plan Review and Change Review, and Complete. If the current agent is elsewhere, automatically start a replacement agent in the exact qualified workspace instead of asking the owner to move manually.
- Recreate a missing workspace with `checkout-branch` only from the qualified established branch and checkpoint. Refuse ambiguous, dirty, occupied, divergent, unpublished-unavailable, or conflicting state.
- Keep independent Stage 1 review checkout-free by consuming the exact published checkpoint remotely; do not create another durable branch, worktree, or Paseo workspace for review.
- Archive the Paseo workspace after verified integration and existing cleanup guards pass, while retaining unsafe or recovery-bearing state with an exact reason.
- Add provider-neutral installed-version checks and real Codex-through-Paseo and Pi-through-Paseo acceptance journeys.
- Adopt and disposition the archived [continue-in-existing-qualified-worktree](../../../improvements/archive/2026-09-16-continue-in-existing-qualified-worktree/improvement.md) and [make-pi-paseo-resumption-bind-established-change-worktrees](../../../improvements/archive/2026-09-16-make-pi-paseo-resumption-bind-established-change-worktrees/improvement.md) packets. Use [enforce-change-origins-and-preserve-workspaces-on-cleanup](../../../improvements/bugs/enforce-change-origins-and-preserve-workspaces-on-cleanup/improvement.md) as supporting evidence while leaving it active for native-harness, cross-platform, and broader restoration scope this change does not deliver.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: Add the canonical workspace-admission and provider-placement contract shared by Governance, Operations, harness adapters, and lifecycle consumers.
- `change-initiation`: Establish the governed Paseo branch and workspace before scaffolding or first-plan mutation.
- `change-update`: Resume or reconstruct the one qualified Paseo workspace without creating another lineage.
- `change-execution`: Place Codex or Pi in the exact existing workspace before delivery and refuse command-directory workarounds.
- `plan-review`: Keep independent Stage 1 checkout-free and perform presiding review in the canonical workspace.
- `change-review`: Keep independent Stage 1 checkout-free and perform presiding delivery review in the canonical workspace.
- `change-completion`: Archive the eligible Paseo workspace through the host-owned lifecycle after verified integration.

## Impact

- Shared behavior: root `AGENTS.md` managed kernel, `.openspec-kit/GOVERNANCE.md`, Operations, harness workspace adapters, and the installed-user governed Git/workspace guide.
- Consumer behavior: Change Initiate, Update, Execute, Plan Review, Change Review, and Complete skills plus their accepted specifications.
- Runtime surface: a thin OSGK/Paseo admission and placement command or library that composes Git, OpenSpec, and installed Paseo APIs without creating another registry or controller.
- Verification: focused Git/Paseo fixtures, provider-neutral placement tests, one real Codex-through-Paseo journey, one real Pi-through-Paseo journey, and guarded cleanup/recovery checks.
- Improvement disposition: archive the two adopted bug packets intact with links to this change; leave the broader origin/cleanup packet active and explicitly partially satisfied.
- Roadmap: no lifecycle effect. The active CLI-experiment roadmap excludes this broader workspace topology, so this is an owner-approved standalone correction.

## Evidence and Acceptance Plan

### Automated Evidence 1: Admission inventory

Fixture tests prove deterministic repository, Local, branch, checkpoint, worktree, Paseo project/workspace, occupancy, cleanliness, publication, and provider-support classification, including fail-closed ambiguity.

### Automated Evidence 2: New-change ordering

Tests prove Change Initiate fetches the qualified published default branch, creates `change/<change-name>` and its Paseo workspace before the scaffold, runs the selected provider there, and leaves Local on the default branch.

### Automated Evidence 3: Existing-change reuse

Tests prove Update, Execute, presiding reviews, and Complete reuse the single qualified workspace; a missing workspace uses existing-branch checkout semantics; no duplicate branch or nested worktree is created.

### Automated Evidence 4: Provider placement

Supported installed-version tests prove both Codex and Pi start with the canonical workspace as their actual process directory and reject command-only rebinding or unverifiable transfer.

### Automated Evidence 5: Review isolation

Tests prove isolated Stage 1 consumes only the exact verified published checkpoint and frozen packet remotely, creates no local checkout, and blocks when the checkpoint is unavailable.

### Automated Evidence 6: Guarded retirement

Tests prove Paseo archive is requested only after completion guards pass, active resources retain the workspace with a recovery reason, and Local remains on the default branch.

### Automated Evidence 7: Distribution integrity

Managed-block, payload-boundary, documentation-link, exact-version, and installed-copy checks prove every consumer receives and references the same shared rule.

### Human Acceptance 1: Codex through Paseo

From Local on `main`, initiate a disposable governed change, observe one new Paseo workspace on the deterministic change branch, and confirm the replacement Codex session reports that workspace, branch, and checkpoint before any artifact write.

### Human Acceptance 2: Pi through Paseo

Resume a disposable established change from the wrong visible workspace, observe automatic Pi placement in the one existing canonical workspace, and confirm no duplicate branch, worktree, or workspace appears.

### Human Acceptance 3: Completion and history

Complete the disposable journey, confirm Paseo archives the eligible workspace and releases its owned worktree while retaining supported session/history access, and confirm reopening history grants no governance authority.

The implementation records exact commands, installed versions, checkpoints, workspace identifiers, observed results, and cleanup outcomes for each applicable label. A failed or unavailable real-provider journey blocks acceptance unless the plan is explicitly updated and re-reviewed; a mocked journey is not a substitute.

## Confirmed Outcome and Authority

The owner approved a standalone first plan that makes Local predictably remain on `main`, gives each active governed change one reusable Paseo workspace on its deterministic branch, automatically places Codex or Pi in that workspace, keeps independent review checkout-free, and retires the workspace safely after completion. Roadmap work may remain in Local. Routine exact placement is system work; the owner is asked only for a consequential ambiguity or recovery decision. The two named improvement packets are adopted as advisory evidence and the broader origin/cleanup packet remains active.

This planning authority includes the complete proposal, delta specifications, design, delivery task ledger, support records, improvement dispositions, one `initiate:` checkpoint, and automatic Plan Review handoff. It grants no implementation, acceptance, completion, roadmap lifecycle, merge, deletion, or unrelated publication authority. The repository's standing `balanced` publication policy governs only a checkpoint that a qualified remote review actually requires.

## Complete-plan Readiness Result

**Result: ready for Plan Review.** OpenSpec 1.8.0 reports the spec-driven proposal, seven full-path delta-specification files, design, and 28-task ledger complete under the repository-local action context. The proposal contains one Evidence and Acceptance Plan with sequential Automated Evidence 1–7 and Human Acceptance 1–3 labels. The design contains one Documentation Plan.

OpenSpec reports eight delta operations. Direct archive-applicability comparison finds four `ADDED` requirements with no accepted owner replacement and four `MODIFIED` requirements owned by `change-initiation`, `plan-review`, and `change-review`. Each modified block retains every accepted scenario name and adds only the planned workspace-ordering or remote-review scenario; strict validation passes. `skip_specs` is absent because governed behavior changes.

The CLI-tracked ledger contains 28 delivery-only implementation, documentation, test, validation, evidence-preparation, and cleanup units. It prepares but does not request or record Human Acceptance, perform Plan Review, accept or complete the change, alter roadmap state, or treat improvement adoption as implementation authority. Task 1.1 makes reconciliation with the active `confirm-governed-frame` checkpoint a prerequisite before shared-surface edits.
