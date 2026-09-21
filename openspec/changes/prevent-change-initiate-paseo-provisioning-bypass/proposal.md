## Why

The accepted Change Initiate workflow already requires a Paseo-hosted new change to create only its canonical branch ref in the primary checkout, provision that exact branch through the shared Paseo workspace operation, stop for the owner to open the workspace and start a fresh agent, and scaffold only from that destination session. A real run bypassed that transition by creating a plain Git worktree directly and then scaffolding and planning in the producing session; generic Git placement correctly passed because the resulting Git state was valid even though no governed Paseo workspace existed.

A later use of the intended fresh-session route exposed the companion continuity defect: the destination agent could not access the detailed External Governed Work Packet needed to author the first plan because conversation context does not transfer to a newly started Paseo Codex/Pi session. The correction must therefore bind the existing provisioning operation to Change Initiate and carry all required advisory input across the mandatory fresh-session boundary without restoring global admission or adding another transition system.

This standalone change adopts the owner-confirmed improvement packet `prevent-change-initiate-paseo-provisioning-bypass`. The active deterministic-governance-action-packets roadmap has a different objective and sequence, so no roadmap item is promoted or changed.

## What Changes

- Make the existing `.openspec-kit/bin/paseo-workspace.mjs` operation the executable Paseo-hosted Change Initiate transition instead of introducing another CLI.
- Extend that helper only as needed to atomically establish `change/<name>` at an exact already-qualified base when absent, leaving the primary checkout on default and never creating a plain Git worktree directly.
- Reuse the helper's current exact-branch provisioning, title/isolation verification, one-shot creation, ambiguity reconciliation, and exact manual fallback.
- Require every source provisioning result—verified, manual, unresolved, or conflicting—to end the producing session before scaffold or protected planning writes.
- In the fresh destination session, require both read-only verification through the same helper and ordinary generic Git placement before the supported scaffold may run; a correct plain Git worktree alone is insufficient for this lifecycle transition.
- Make the source session's entire final response one self-contained Change Initiate continuation. When applicable external advisory work materially informs the plan, include the complete packet so an iOS owner can copy the whole response, open the new workspace, start an agent, and paste once.
- Treat the attached packet as prior inbound work. Missing, truncated, inaccessible, or materially inconsistent required advisory input stops first-plan authoring rather than triggering reconstruction or redispatch.
- Keep immediate packet transport separate from the later durable source-preservation decision; normal owning artifacts and the intact archived improvement packet are expected to preserve this packet's useful reasoning without an additional permanent copy.
- Preserve native non-Paseo initiation and ordinary post-handoff generic Git placement. Direct arbitrary shell-command bypass remains an explicit limitation rather than motivating hooks, registries, provider gates, or a generalized workflow runtime.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-initiation`: make the accepted Paseo branch → exact workspace → whole-response owner handoff → fresh destination verification → scaffold sequence executable, and preserve artifact-ready external advisory input across that mandatory session boundary.

## Impact

Likely delivery surfaces are the existing `paseo-workspace.mjs` helper and the minimum reusable library function needed for atomic branch-ref preparation; the Change Initiate skill; narrow harness, Operations, External Advisory, and governed Git lineage documentation; focused transition/handoff tests; and existing distribution/install projections. Generic OpenSpec preflight, generic Git placement, later lifecycle skills, provider orchestration, workspace retention, and cleanup architecture are not redesign targets.

The trusted planning base is `f7fa425edcf944a435a512d867264cbcec7bc605` on `change/prevent-change-initiate-paseo-provisioning-bypass`. The protected meaning and minimum-sufficiency decisions come from the owner-supplied External Governed Work Packet and the owner's direction to continue this exact initiation. Planning authority does not authorize implementation or publication.

## Evidence and Acceptance Plan

### Automated Evidence 1: Source transition owns branch preparation and provisioning

In a repository-shaped disposable fixture, prove the existing helper receives the qualified base, atomically creates only the canonical branch ref, leaves primary `HEAD` unchanged, never calls `git worktree add`, composes the current Paseo provisioning path, creates no scaffold, and returns the exact terminal handoff state.

### Automated Evidence 2: The observed plain-Git-worktree bypass is rejected

Reproduce a correct canonical Git worktree with no matching Paseo workspace. Prove generic placement can independently pass while destination Change Initiate refuses before scaffold or planning writes specifically because the lifecycle transition is incomplete.

### Automated Evidence 3: An exact destination reaches scaffold once

With one exact Paseo workspace record, prove read-only helper verification plus generic placement allows the supported scaffold exactly once and immediately runs ordinary preflight. Wrong title, path, isolation, checkpoint, or duplicate records must refuse before artifact creation.

### Automated Evidence 4: Recovery and manual fallback preserve the boundary

Reuse existing provisioning evidence and prove only the Change Initiate composition: eligible manual fallback, unresolved automatic/manual outcomes, and conflicts all stop the source; verified owner-run provisioning returns through the same destination gate; no second create attempt is introduced.

### Automated Evidence 5: Whole-response advisory continuity is complete

Using a representative artifact-ready packet, prove the source produces exactly one final continuation response containing exact identity and the full packet without silent summarization, introduction, or trailing footer; the destination recognizes prior inbound work and makes its proposal, design, specification, task, evidence, documentation, and host-validation substance available to authoring.

### Automated Evidence 6: Missing required advisory input fails closed

Prove a missing, truncated, inaccessible, or inconsistent required packet prevents proposal/specification/design/task authoring without redispatch or reconstruction, even though destination Git/workspace facts may still be inspected and reported.

### Automated Evidence 7: Native and later lifecycle routes remain unchanged

Run focused structural and existing suites to prove native initiation and post-scaffold placement remain Paseo-independent; later lifecycle skills acquire no new transition dependency; and no admission type, registry, marker, provider gate, transient-file protocol, packet store, or generalized runtime is introduced.

### Human Acceptance 1: One clean Paseo iOS handoff

After implementation and independent review, begin in Paseo `default`, initiate an eligible externally advised change, observe that no scaffold exists when the source returns one complete response, copy the whole response on iOS, open the exact change workspace, start Codex or Pi, paste once, and confirm the destination recognizes continuation, verifies both gates, scaffolds there, and materially uses the attached packet without Git repair or selective multi-paragraph copying.
