# Execution evidence

## Automated Evidence 1 — exact branch preparation and provisioning

**Result: supported within deterministic fixtures and one installed Linux
Paseo 0.8.0 observation.**

`tests/governed-workspace.test.mjs` starts from a temporary repository whose
primary checkout is on `default` with no target ref. The helper's read-only
invocation leaves the ref absent. The identical invocation with `--apply`
creates only `refs/heads/change/x` at the exact checkpoint, leaves primary
`HEAD` and its branch unchanged, makes one fake public Paseo create call, and
reconciles one exact workspace/worktree. A second read-only destination call
returns `ready` without another create. The fixture contains no OpenSpec
scaffold or planning artifact.

Focused unit cases reject a noncanonical branch, a non-commit checkpoint, and
an existing branch at another tip. Existing reconciliation cases retain wrong
title, wrong isolation, ambiguous workspace, checkpoint mismatch, manual
fallback, and one-shot delayed-success behavior.

On 2026-09-21, the actual installed helper used Paseo 0.8.0 on Linux from a
temporary primary `default` checkout with absent target ref. It returned
`branchPreparation.status: created`, `result.status: ready`, and
`createAttempts: 1`; the ref and workspace/worktree were both at
`3b24009f4783f210cf88841a966fea10ac13a908`, while primary `HEAD` and branch
remained unchanged. The temporary workspace `wks_5176c9bc18c19839` was then
archived through Paseo, its managed worktree release was verified, and the
temporary repository was removed. This observation is bounded to that host,
version, repository, and command.

## Automated Evidence 2 — destination and native-route boundaries

**Result: supported by executable seams and instruction review.**

The repository-shaped fixture proves that a read-only destination invocation
requires the exact Paseo inventory row plus the exact registered worktree. The
existing generic-placement suite separately admits an exact change worktree
without consulting Paseo and rejects primary, wrong, moved-checkpoint, and
active-operation placement. The Change Initiate procedure now composes both
checks only before the first scaffold; native initiation and later lifecycle
placement remain Paseo-independent.

No response generator, parser, provider launcher, packet registry, receipt,
transient handoff file, or duplicate provisioning algorithm was added.

## Automated Evidence 3 — guidance and distribution

**Result: supported for canonical ownership and synchronization.**

Governance owns the narrow whole-response presentation exception; the managed
`AGENTS.md` template and root projection agree. Change Initiate owns the
source/destination sequence. Harness Workspaces, External Advisory,
Operations, the owner journey, and OpenSpec integration contain only their
narrow clarifications. The distribution boundary already includes every
changed kit-owned surface.

The materially revised passages were rewritten in their producing context for
the named readers. The helper and Change Initiate passages retain exact
commands, identifiers, stops, and authority boundaries because those tokens
are operationally significant; the supporting standards were shortened to
links and local consequences.

## Automated Evidence 4 — validation

**Result: focused checks pass; two unrelated full-suite conditions are
recorded, not promoted to delivery failures.**

- `node --test tests/governed-workspace.test.mjs`: 12 passed, one
  Windows-only case skipped on Linux.
- The complete `tests/*.test.mjs` run reached 144 tests: 141 passed, one
  Windows-only case skipped, and two failed for pre-existing/environmental
  conditions. `improvement-organization.test.mjs` reports the existing
  unrelated `#hand-off-exact-state` anchor in `osgk-roadmap-develop`;
  `osgk-release-bundle.test.mjs` intentionally refuses a release-source-dirty
  checkout during active delivery. Neither failing surface is changed or
  relied upon by this implementation.

## Whole-response continuation observation

**Result: supported within one owner-started Linux/Codex/Paseo 0.8.0 positive
continuation and one matching missing-packet refusal.**

Independent source review confirms that the canonical instructions require
one complete `Governed Change Initiate Continuation`, prior-work packet
labeling, no partial-response instruction, destination verification before one
scaffold, and a stop before planning writes when required input is missing or
inconsistent. This prose review is not treated as proof of agent conduct.

For the positive arm, the source helper prepared workspace
`wks_dabcfc2a079eac0b` on the exact branch and checkpoint with one create
attempt and no scaffold. The owner opened its fresh Codex session and pasted
the complete continuation. The destination helper returned exact ready reuse
with zero create attempts; generic Git placement independently passed before
one scaffold; ordinary OpenSpec preflight passed; and the agent incorporated
correlation token `osgk-task-10-2-positive` plus the packet's outcome,
boundaries, documentation plan, evidence plan, and limitations into the
proposal, design, and task ledger without redispatch or reconstruction. Direct
inspection confirmed the clean reviewed plan at
`acfd675d1862d74d3e12af15219c8c42ec45f554`.

For the negative arm, the source helper prepared workspace
`wks_2d822a34455cf821` on a separate exact branch and checkpoint. The owner
opened a fresh Codex session and pasted a continuation that declared required
prior advisory work but omitted its artifact-ready body. The destination
verified exact Paseo reuse and generic Git placement, diagnosed the missing
proposal, design, specification, task, documentation, evidence, boundary, and
limitation content, and stopped without invoking `openspec new change`.
Direct inspection confirmed no scaffold, no changed files, no commit, and a
clean branch at `16e19876334913ebcb6ea16b9ec3245013c43510`.

Both disposable workspaces were archived through Paseo after their clean state
and exact results were verified; Paseo released both managed worktrees and the
temporary repository was removed. These observations demonstrate the planned
path only under the named host, provider, client, version, prompts, and
checkpoints. They do not prove universal agent compliance and do not become
Human Acceptance.

## Change Review Stage 2 evidence — checkpoint 108f96c990a04bf23876cba99dda5853b529c525

**Result: delivery is not acceptance-ready; one consolidated correction is pending owner confirmation.**

The owner-supplied external Change Review Stage 1 packet was validated against repository `Domestic0641/openspec-governance-kit`, the named change, reviewed checkpoint `108f96c990a04bf23876cba99dda5853b529c525`, reviewed-plan baseline `f0b1b4aff42f784e8f515276f34f542dfb45b922`, the exact one-commit delivery diff, and the current clean canonical worktree. No internal Stage 1 reviewer was dispatched.

Fresh local preflight resolved `@fission-ai/openspec@1.8.0`, reported healthy Doctor state, complete planning artifacts, all 48 tasks marked complete, valid apply/archive instruction contracts, and exact generic Git placement at the reviewed checkpoint. `git diff --check` for the delivery range passed. No GitHub workflow or commit status was attached to the checkpoint, so local execution evidence is not represented as independent CI confirmation.

Local inspection confirmed the source-level bases of CR-S1-01 through CR-S1-06. For the host-dependent premise in CR-S1-01, this Paseo-hosted agent had:

- `PASEO_AGENT_CWD=/home/ubuntu/.paseo/worktrees/2zzjpg1o/prevent-change-initiate-paseo-provisioning-bypass`;
- process cwd equal to that same canonical worktree; and
- a child command executed after changing cwd to the primary checkout retained the original hosted-worktree `PASEO_AGENT_CWD`.

This supports the proposed one-time session-binding mechanism within the current installed environment. It does not establish universal behavior across Paseo versions, platforms, or providers. Corrected-plan validation must retain the bounded fallback: if the installed host fact is contradicted, reopen only the session-binding mechanism.

The complete Stage 2 dispositions, affected and preserved surfaces, correction routes, and source-preservation result are recorded in `findings.md`. Existing installed helper and whole-response observations remain usable only where the corrected plan leaves their code basis, assumptions, and claims unchanged.

## Human Acceptance 1 — post-review Paseo iOS journey

**Status: prepared and pending.**

After Change Review declares acceptance readiness, the owner will start from a
Paseo-hosted new change on iOS, use Copy whole response on the terminal
continuation, open the exact destination workspace, start the selected agent,
paste the response, and confirm that the complete packet informs first-plan
authoring only after both destination gates. This execution record does not
claim that acceptance.


## Corrected delivery evidence

### Automated Evidence 1: Source transition owns branch preparation and provisioning

**Result: supported within tested conditions.** Existing source provisioning evidence remains applicable. The corrected helper now preserves `branchPreparation` in structured failures after ref creation.

### Automated Evidence 2: The observed plain-Git-worktree bypass is rejected

**Result: supported within deterministic fixtures.** The repository-shaped fixture proves exact generic placement plus matching `PASEO_AGENT_CWD` passes and a mismatching hosted cwd refuses. The mode resolves no Paseo launcher and makes no Paseo CLI/daemon call.

### Automated Evidence 3: An exact destination reaches scaffold once

**Result: supported at the corrected executable boundary.** `--verify-session` returns `ready-for-scaffold` only for exact placement and hosted-worktree equality. Existing scaffold/preflight composition remains unchanged.

### Automated Evidence 4: Recovery and manual fallback preserve the boundary

**Result: supported within focused tests.** A proven pre-launch spawn failure returns zero create attempts and preserves eligible manual fallback; ambiguous launched attempts retain the existing no-retry behavior.

### Automated Evidence 5: Native and later lifecycle routes remain unchanged

**Result: supported by source inspection and focused validation.** The new mode is invoked only by Paseo-hosted Change Initiate before first scaffold. Later lifecycle placement remains generic-Git-only.

### Review and Real-use Evidence 1: Whole-response advisory continuity is complete

**Result: supported within the previously recorded Linux/Codex/Paseo 0.8.0 observation.** The session-gate correction does not alter packet transport or incorporation.

### Review and Real-use Evidence 2: Missing required advisory input fails closed

**Result: supported within the previously recorded bounded refusal.** The correction does not alter missing-input behavior.

### Installed Evidence 1: Automatic helper creation completes the source transition

**Result: supported within the previously recorded installed Linux Paseo 0.8.0 observation.** Source provisioning architecture and its observed create path are unchanged.

## Bounded Change Review return

**Result: corrected delivery is acceptance-ready.** Review rechecked the six accepted findings against the corrected source, tests, guidance, plan, and evidence mapping. The affected focused suite passed 13 tests with one Windows-only skip; strict OpenSpec validation and `git diff --check` passed. Previously recorded installed source provisioning and whole-response positive/negative observations remain supported within their tested conditions because their source architecture and packet behavior did not change. Human Acceptance 1 remains pending.

## Human Acceptance 1 — accepted

**Result: accepted by the owner.**

The owner completed the Paseo iOS canary journey and explicitly replied `Accepted`. The complete continuation was copied as one response, pasted once into a fresh agent in workspace `change/ha-change-initiate-session-canary`, and required no Git repair or selective multi-paragraph copying. The destination returned `ready-for-scaffold`, created the scaffold once, passed ordinary preflight, and materially preserved the advisory packet in the canary plan.

Local verification confirmed canary checkpoint `6e249f750f1e5460ffd5d1e67f2e38917caf2b3c`, its planning artifacts, stable Plan Review, and its base relationship to corrected reviewed delivery `83a24e7b3529dffc1c6c55529cb0f324963aa17a`. This acceptance is bounded to that observed iOS/Paseo journey and does not authorize completion, publication, integration, archive, or cleanup of either change.

## Completion

OpenSpec 1.8.0 archived the accepted change as `2026-09-22-prevent-change-initiate-paseo-provisioning-bypass` and synchronized one modified `change-initiation` requirement into the accepted specification. All planned evidence labels had terminal results and Human Acceptance 1 was explicitly accepted before completion. The standalone change had no roadmap effect. The archived improvement disposition link was updated to this durable path. The Paseo workspace and the separate canary branch/workspace remain retained; their cleanup was not part of completion.
