## Why

The accepted Change Initiate workflow already requires a Paseo-hosted new change to create only its canonical branch ref in the primary checkout, provision that exact branch through the shared Paseo workspace operation, stop for the owner to open the workspace and start a fresh agent, and scaffold only from that destination session. A real run bypassed that transition by creating a plain Git worktree directly and then scaffolding and planning in the producing session; generic Git placement correctly passed because the resulting Git state was valid even though no governed Paseo workspace existed.

A later use of the intended fresh-session route exposed the companion continuity defect: the destination agent could not access the detailed External Governed Work Packet needed to author the first plan because conversation context does not transfer to a newly started Paseo Codex/Pi session. The correction must therefore bind the existing provisioning operation to Change Initiate and carry all required advisory input across the mandatory fresh-session boundary without restoring global admission or adding another transition system.

This standalone change adopts the owner-confirmed improvement packet `prevent-change-initiate-paseo-provisioning-bypass`. The active deterministic-governance-action-packets roadmap has a different objective and sequence, so no roadmap item is promoted or changed.

## What Changes

- Make the existing `.openspec-kit/bin/paseo-workspace.mjs` operation the executable Paseo-hosted Change Initiate transition instead of introducing another CLI.
- Extend that helper only as needed to atomically establish `change/<name>` at the exact already-qualified `--checkpoint` when absent and `--apply` is present, leaving the primary checkout on default and never creating a plain Git worktree directly. The same invocation without `--apply` remains read-only.
- Reuse the helper's current exact-branch provisioning, title/isolation verification, one-shot creation, ambiguity reconciliation, and exact manual fallback.
- Require every source provisioning result—verified, manual, unresolved, or conflicting—to end the producing session before scaffold or protected planning writes.
- In the fresh destination session, use one daemon-independent mode on the same helper to require ordinary generic Git placement and canonical `PASEO_AGENT_CWD` equality with the current governed worktree before the supported scaffold may run. This mode makes zero Paseo CLI/daemon calls and applies only at the first-scaffold boundary.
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

In repository-shaped disposable fixtures on Windows and Linux when those hosts are available, prove the existing helper uses the qualified `--checkpoint`, atomically creates only the canonical branch ref under `--apply`, leaves primary `HEAD` unchanged, never calls `git worktree add`, composes the current Paseo provisioning path, creates no scaffold, and returns the exact terminal handoff state. Prove that the identical invocation without `--apply` performs no ref mutation.

### Automated Evidence 2: The observed plain-Git-worktree bypass is rejected

Reproduce the source/default session targeting a correct canonical change worktree. Prove generic placement independently passes while the destination session gate refuses because canonical `PASEO_AGENT_CWD` still identifies the source worktree, and prove the gate makes zero Paseo CLI/daemon calls.

### Automated Evidence 3: An exact destination reaches scaffold once

With generic placement exact and canonical `PASEO_AGENT_CWD` equal to the current governed worktree, prove the destination-only helper mode allows the supported scaffold exactly once and immediately runs ordinary preflight. Wrong path, branch, checkpoint, or session cwd must refuse before artifact creation.

### Automated Evidence 4: Recovery and manual fallback preserve the boundary

Delegate unchanged launcher, manual-fallback, reconciliation, ambiguity, placement, and platform/provider claims to the still-applicable evidence from `make-governed-paseo-workspaces-predictable`. Focus new automation on the Change Initiate composition and prove that eligible manual fallback, unresolved automatic/manual outcomes, and conflicts stop the source without a second create attempt.

### Automated Evidence 5: Native and later lifecycle routes remain unchanged

Run focused structural and existing suites to prove native initiation and post-scaffold placement remain Paseo-independent; later lifecycle skills acquire no new transition dependency; and no admission type, registry, marker, provider gate, transient-file protocol, packet store, or generalized runtime is introduced. Use exact-text checks only for machine-consumed fields and generated or synchronized templates, not as proof of agent conduct.

### Review and Real-use Evidence 1: Whole-response advisory continuity is complete

Independent Change Review will inspect whether the delivered canonical instructions prescribe one complete continuation with exact identity and the full packet, without silent summarization or excluded surrounding material. One bounded real source-to-destination observation will demonstrate that the packet crosses the session boundary and materially informs first-plan authoring.

### Review and Real-use Evidence 2: Missing required advisory input fails closed

One bounded continuation attempt, or another existing faithful agent path, will demonstrate that a missing, truncated, inaccessible, or inconsistent required packet stops before proposal, specification, design, or task writes without redispatch or reconstruction. No response generator, parser, or agent-compliance harness will be introduced solely for this proof.

### Installed Evidence 1: Automatic helper creation completes the source transition

On one installed Linux Paseo host, start from an eligible primary `default` checkout with the target ref absent and run the actual supported helper path with `--apply`. Observe the canonical ref at the qualified checkpoint, unchanged primary `HEAD`, exactly one helper-triggered public Paseo create attempt, one reconciled exact workspace/worktree, and no source-side scaffold or planning writes. This closes the predecessor change's explicitly inconclusive automatic-helper result; it does not require duplicate Windows or Pi end-to-end runs unless the implementation or new evidence becomes platform- or provider-specific.

### Human Acceptance 1: One clean Paseo iOS handoff

After implementation and independent review, begin in Paseo `default`, initiate an eligible externally advised change, observe that no scaffold exists when the source returns one complete response, copy the whole response on iOS, open the exact change workspace, start Codex or Pi, paste once, and confirm the destination recognizes continuation, verifies both gates, scaffolds there, and materially uses the attached packet without Git repair or selective multi-paragraph copying.
