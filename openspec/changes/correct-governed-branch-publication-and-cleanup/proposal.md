## Why

Paseo compares a governed branch with the published default branch, but the current `publish-on-reliance` policy can leave accepted integrations only on local `main`. A later branch then appears to contain earlier changes, while completed remote topic branches and historical local workspaces can accumulate without a clear owner-facing cleanup policy.

This is a standalone correction to the accepted behavior delivered by [`preserve-reviewed-checkpoints-and-trial-isolated-change-work`](../archive/2026-09-09-preserve-reviewed-checkpoints-and-trial-isolated-change-work/proposal.md) and [`repair-governed-git-continuation-and-recovery`](../archive/2026-09-10-repair-governed-git-continuation-and-recovery/proposal.md). Those archives remain unchanged historical evidence. The active deterministic-governance-action-packets roadmap has completed its governed-Git item and expressly leaves broader publication and cleanup topology outside its objective, so this change has no roadmap lifecycle effect.

## What Changes

- **BREAKING** Replace `local-only | publish-on-reliance | pull-request` with the plain-language repository publication policies `manual | balanced | always`; recommend `balanced` for new selections and require existing repositories to migrate explicitly rather than silently changing their remote authority.
- Define `manual` to perform no remote push, pull request, merge, setting change, or remote deletion without exact authority for that action; comparison reliability remains an observed ancestry fact, not a consequence of choosing `manual`.
- Define `balanced` to keep speculative checkpoints local, publish exact governed checkpoints when Paseo or another remote consumer relies on them, and after successful completion push and verify the integrated repository default branch, delete a verified integrated remote change branch when one exists, durably record those results in one completion-record successor, and verify that final default tip.
- Define `always` to publish and verify each durable governed checkpoint, then perform the same completion publication, remote topic-branch cleanup, durable result recording, and final verification as `balanced`.
- Separate pull-request collaboration from publication cadence so any policy can use a pull request when separately requested or required by repository rules.
- Treat a remote-aware Paseo view or review as remote reliance. Refuse to describe a later branch as cleanly bounded when its remote comparison base is stale, and make completion publication keep that base current under `balanced` and `always`.
- Keep ordinary safe local worktree and merged-branch cleanup mandatory after successful integration. Add an inspected, non-force migration procedure for historical containers, but do not authorize bulk cleanup, force deletion, remote mutation, or cleanup based only on age.
- Preserve exact destination resolution, predecessor checks, non-force updates, independent remote-tip verification, ambiguity stops, retained recovery state, and immutable relied-upon checkpoints.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: Replace publication-policy semantics, define remote-aware comparison-base reliability, completion publication, remote topic-branch cleanup, explicit migration, and bounded legacy-container reconciliation.
- `change-initiation`: Present and record the three new owner-facing publication choices, recommend `balanced`, and refuse implicit migration from an older declaration.
- `change-execution`: Apply `manual`, `balanced`, or `always` to checkpoint publication and remote-aware harness use without rewriting history.
- `change-completion`: Under `balanced` and `always`, publish and verify the integrated default branch and remove the verified integrated remote change branch after local integration and cleanup; retain safe stops and exact reporting.

## Impact

- Affected policy and guidance: the root `AGENTS.md` policy contract and examples, but not this repository's live policy selection without a later owner decision; Operations and handoffs; harness workspace guidance; the governed Git owner guide; Change Initiate, Execute, Review, and Complete where they consume publication authority.
- Affected accepted specifications: `governed-work`, `change-initiation`, `change-execution`, and `change-completion`.
- Affected proof: focused bounded temporary-Git fixtures for all three policy modes, stale and current Paseo-style comparison bases, completion push verification, remote cleanup, migration refusal, and retained unsafe state. The existing repository-shaped Git/OpenSpec test guidance will be reused and updated only if its group purpose or trigger changes.
- External effects during planning and delivery: none. Tests use disposable local remotes. Applying the new policy to this repository, pushing `main`, or deleting current branches and worktrees remains outside this change's implementation authority.

## Evidence and Acceptance Plan

### Automated Evidence 1: Policy names have distinct and safe remote effects

Focused temporary-repository fixtures will show that `manual` performs no unapproved remote mutation, `balanced` keeps speculative work local but publishes a remotely relied-upon checkpoint, and `always` publishes every durable checkpoint. Each allowed update must use an exact non-force ref mapping, verify its expected predecessor and resulting remote tip, and stop on ambiguity or divergence.

### Automated Evidence 2: Completion leaves the remote comparison base and topic inventory coherent

A bounded end-to-end Git fixture will create two sequential governed changes against a disposable remote. Under `balanced` and `always`, completing the first change must publish and verify the integrated default branch, delete only its verified integrated remote topic branch, record the actual remote result in one completion-record successor, verify that final default tip, and make the second branch's remote-base diff contain only its own work. Under `manual`, a current base must remain truthfully current; an actually stale or unknown base must be reported as unable to establish a bounded comparison unless a separately authorized update succeeds.

### Automated Evidence 3: Migration and historical cleanup fail safely

Focused cases will reject undeclared or legacy policy values as authority for the new completion effects, require explicit migration, remove only clean worktrees and branches already merged into the selected local target, and require separate standing or exact authority plus remote reachability checks before remote deletion. Dirty, occupied, unmerged, divergent, missing, or ambiguous state must be retained and reported without force.

### Human Acceptance 1: The policy choices and Paseo result are understandable

After independent Change Review, present the owner with the three policy descriptions and the observed outcome of the sequential-change fixture. The owner should be able to select a policy; explain when checkpoint and default-branch publication occurs; identify that `balanced` and `always` automatically delete an eligible integrated remote topic branch; and confirm that `balanced` produces a later Paseo view containing only the later change without translating the former policy names or Git internals.

## Confirmed Outcome and Authority

The owner selected a standalone correction to the two named archived governed-Git changes, proposed the `manual | balanced | always` model, agreed with that nomenclature, and directed Change Initiate to create the complete plan. During Plan Review, the owner approved one post-merge completion-record successor for facts learned from remote completion, corrected `manual` comparison semantics, and full disclosure of automatic eligible-topic deletion. The confirmed outcome includes explicit migration, `balanced` as the recommendation, completion-time publication of the integrated default branch, verified cleanup of an integrated remote topic branch under `balanced` and `always`, durable recording and final publication of those results, Paseo remote-base correctness, and a bounded legacy-cleanup procedure. Planning grants no implementation, push, deletion, cleanup, acceptance, or completion authority.

## Complete-plan Readiness Result

**Result: ready.** OpenSpec 1.8.0 reports the spec-driven proposal, four full-path delta specifications, design, and task ledger complete under the repository-local action context. The Documentation Plan appears once in `design.md`; the Evidence and Acceptance Plan appears once in `proposal.md` with sequential stable labels `Automated Evidence 1` through `Automated Evidence 3` and `Human Acceptance 1`.

Direct archive-applicability comparison covers five `MODIFIED` requirements against their accepted owners: `Governed publication uses a qualified repository policy`, `Governed integration cleans only verified safe local state`, `Change Initiate presents publication choices as owner outcomes`, `Change Execute resumes the bound isolated workspace`, and `Change Complete integrates and cleans the governed lineage safely`. Every accepted scenario remains present by its existing title or is explicitly supplemented. After the owner-approved Plan Review correction added the one completion-record successor, separated `manual` authority from comparison reliability, and disclosed remote deletion, OpenSpec 1.8.0 strict validation agrees with the intended replacement behavior.

The CLI-tracked ledger contains delivery-only implementation, documentation, fixture, validation, and evidence-preparation units. It does not request or record Human Acceptance, migrate this repository's live declaration, push a live remote, delete current containers, perform review, complete, archive, or alter roadmap state. No unresolved design question changes the specifications, approach, or tasks.
