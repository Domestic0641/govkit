## Why

Mandatory Paseo admission addressed a real wrong-workspace risk, but it accumulated launcher, daemon, provider, model, session-transfer, workspace-creation, and lifecycle responsibilities that can turn unrelated Paseo health into false production blockers. Later advisory-admission and OSGK-owned-worktree proposals retained too much machinery; Paseo 0.8 instead exposes the smaller seam needed here: its mobile branch picker uses branch-off semantics, while its public CLI separately supports checking out an exact existing branch.

The smallest complete correction is to let generic Git facts govern mutation placement and use a tiny Paseo integration only to provision a visible workspace on the already-created canonical branch. The owner then opens that workspace and starts Codex or Pi, without choosing or repairing Git state.

## What Changes

- **BREAKING**: retire the dedicated Paseo admission and applicability-probe architecture, including daemon, provider, model, version, inventory, and agent-environment facts as normal development authority.
- Retain only minimal cross-platform launcher resolution: a validated explicit `PASEO_CLI`, then the normal platform `PATH`, including native Windows `.cmd` handling.
- Create one canonical `change/<change-name>` ref at the exact governed base without switching the primary/default checkout, and never create a suffixed retry identity.
- Provision one Paseo-owned worktree/workspace by asking the public Paseo interface to check out that exact existing branch; precheck current state, attempt creation once, and reconcile ambiguous results read-only for up to 120 seconds without blind retry.
- When automatic provisioning is unavailable before a create attempt, or remains unresolved after bounded reconciliation, return an exact platform-appropriate manual command for the same public existing-branch checkout contract whenever supported syntax and a usable launcher form are validated. The owner may run it once only after a fresh precheck proves no exact workspace/worktree exists and no earlier create remains ambiguous; otherwise return the exact incompatibility rather than invent a command.
- Present the primary checkout workspace as `default` and each governed change workspace as its exact branch while keeping titles separate from Git identity; late bounded migration preserves one safe canonical primary record and archives only redundant inactive records through Paseo's public lifecycle.
- Stop provisioning before provider launch. Return the workspace, path, branch, checkpoint, owner action, and continuation prompt so the owner can open it and manually start Codex or Pi.
- Gate governed mutation on generic repository, branch, registered-worktree, cwd, ambiguity, active-operation, checkpoint, and independently required cleanliness facts.
- Retain completed Paseo workspaces until the owner archives them through Paseo; do not make ordinary Change Complete archive them.
- Add bounded, producer-aware, rerunnable local reconciliation for terminal improvement, upgrade, and installation residue. Terminal proof accepts exact commit containment or an exact verified merged-PR record so supported merge modes can converge. Cleanup failure remains local and nonblocking; remote deletion remains separately governed.
- Perform a one-time, late historical reconciliation only after the replacement behavior has passed, preserving every unique, dirty, divergent, occupied, ambiguous, dependency-bearing, or recovery-bearing object.

## Capabilities

### New Capabilities

None. Paseo provisioning, Git placement, and producer cleanup remain responsibilities of existing capability owners.

### Modified Capabilities

- `governed-work`: replace shared Paseo admission and fail-safe applicability probing with generic Git placement, bounded Paseo provisioning, and retained completed workspaces.
- `openspec-runtime-integration`: replace Paseo admission in ordinary/bootstrap preflight with generic root, placement, ordering, and pre-scaffold rules.
- `change-initiation`: bind the canonical branch without switching the primary checkout, provision that existing branch, stop for manual provider start, and scaffold only in verified destination placement.
- `change-update`: resume or provision the established canonical branch through the shared bounded primitive, then use generic placement.
- `change-execution`: execute only in the already-open correct worktree without admission or automatic provider launch.
- `plan-review`: preserve checkpoint and branch placement without presiding Paseo admission.
- `change-review`: preserve all unrelated review and acceptance behavior while using generic placement and no provider/admission behavior.
- `change-completion`: retain the Paseo workspace by default and leave later archive/worktree lifecycle to Paseo.
- `improvement-reporting`: replace separate approval for cleanup of exactly terminal local improvement-intake residue with standing conservative local-hygiene authority; every remote or nonterminal effect remains separately qualified.
- `toolkit-upgrade`: reconcile exactly terminal merged `osgk/upgrade-*` local residue without blocking unrelated work.
- `toolkit-installation`: apply the same definite terminal reconciliation to retained `osgk/install-*` branch/worktree state created by `prepareInstall()`.

## Impact

Likely delivery surfaces are the old Paseo admission executable/library and callers; OpenSpec preflight; a minimal new or replacement Paseo provisioning helper; Governance and the managed `AGENTS.md` block; the harness-workspaces and Operations standards; the governed Git lineage and OpenSpec integration guides; affected `osgk-*` lifecycle skills; Improvement Capture; the updater; the root `osgk` CLI only if no existing operation provides a clear bounded reconciliation entry; focused tests; and distribution manifests/projections.

The predecessor `make-paseo-placement-advisory-and-manual` is planning/review evidence only and is superseded before implementation. This plan independently owns its outcome and does not adopt the predecessor's proposal, design, deltas, task ledger, or review result.

Four active advisory packets are adopted intact as bounded support and archived without being marked implemented:

- [`enforce-change-origins-and-preserve-workspaces-on-cleanup`](../../../../improvements/archive/2026-09-21-enforce-change-origins-and-preserve-workspaces-on-cleanup/improvement.md)
- [`prevent-paseo-initiation-postcondition-false-failure`](../../../../improvements/archive/2026-09-21-prevent-paseo-initiation-postcondition-false-failure/improvement.md)
- [`prioritize-paseo-placement-before-openspec-context-diagnostics`](../../../../improvements/archive/2026-09-21-prioritize-paseo-placement-before-openspec-context-diagnostics/improvement.md)
- [`reconcile-terminal-osgk-upgrade-worktrees`](../../../../improvements/archive/2026-09-21-reconcile-terminal-osgk-upgrade-worktrees/improvement.md)

Only independently applicable evidence and outcomes enter this plan. Admission-specific, automatic-provider, OSGK-owned-normal-worktree, and automatic-completion-archive mechanisms are superseded. `target-upgrade-pull-requests-to-default-branch` remains an active, separate proposal.

Planning is bound to repository `Domestic0641/openspec-governance-kit`, canonical branch `change/make-governed-paseo-workspaces-predictable`, trusted base `origin/main` at `69125e98083bbf19108766f8480d4534f1bb43bb`, and the unique registered worktree for that branch. The scaffold and first plan were created at that same initial tip. The owner-authorized transition waiver applies only to planning and Plan Review of this successor; implementation must qualify its own route.

## Evidence and Verification Plan

### Automated Evidence 1: exact-branch provisioning

Prove that the canonical branch is created at the qualified base without switching the default checkout; public existing-branch checkout creates a Paseo-owned worktree on that exact branch; no generated or suffixed alias appears; and the returned workspace, path, branch, and checkpoint agree.

### Automated Evidence 2: idempotent and ambiguous creation

Prove exact reuse, pre-create refusal for an unexpectedly occupied branch, exactly one automatic create attempt, read-only reconciliation after timeout or ambiguity, delayed-success recognition, unresolved-without-duplicate behavior, and no suffix retry. Also prove that an unavailable or unresolved automatic path returns the exact validated manual command and expected postconditions when constructible; manual execution remains one-shot and is permitted only after a fresh duplicate-safe precheck, while unsupported syntax or launcher resolution returns an exact incompatibility.

### Automated Evidence 3: default and change workspace naming

Prove that the primary Git branch stays unchanged; its unique canonical Paseo workspace becomes or remains `default`; one exact change workspace is titled `change/<name>`; title mutation does not alter branch identity; duplicate primary records remain distinguishable until qualified; redundant inactive records archive through the public Paseo lifecycle without touching the primary checkout; and simultaneously useful ambiguous records remain for owner selection.

### Automated Evidence 4: generic placement without admission

Prove that correct branch/worktree placement proceeds; protected Local/default, wrong, and ambiguous placement refuse; ordinary dirt is neutral unless the lifecycle independently requires cleanliness; post-provisioning governance needs no Paseo binary, daemon, provider, model, version, or inventory fact; and old admission/probe callers are absent.

### Automated Evidence 5: producer-owned cleanup

Prove that improvement, upgrade, and installation residue can converge locally after either exact commit containment or exact verified merged-PR evidence, including one valid squash/rebase case; a closed-unmerged PR never qualifies; open, unique, dirty, divergent, occupied, ambiguous, dependency-bearing, and recovery-bearing state is retained; expected-tip changes cancel destructive cleanup; cleanup failure does not block unrelated work; and remote deletion remains separately qualified.

### Automated Evidence 6: supported host/provider matrix

Use real installed paths for Windows + Codex, Windows + Pi, Linux + Codex, and Linux + Pi. For each, prove only the relevant seam: start from the primary/default checkout, create the canonical branch, invoke the same provisioning interface automatically or through its exact manual fallback, observe the workspace in Paseo, begin an owner-selected provider session in the exact worktree, pass generic Git placement, and involve no admission subsystem. Exercise the manual fallback on at least one Windows and one Linux journey. The owner may postpone a journey while other separable execution continues. Every host/provider cell remains required within this change, but an explicit owner decision may carry the automatic-wrapper end-to-end creation observation into Post-completion Verification 1 when faithful proof requires the completed, integrated implementation. Do not repeat a complete artificial change lifecycle four times, and record host-specific limitations without universalizing them.

### Post-completion Verification 1: normal owner provisioning journey

After this change is completed and integrated, confirm from the resulting default-branch installation that the owner sees one primary `default` workspace; requesting a governed change produces a visible `change/<name>` workspace without branch repair; when automation cannot finish, the owner receives one exact copyable command rather than Git repair instructions; the owner opens the workspace in mobile Paseo and starts Codex or Pi; and the agent works without admission errors or Git administration. This verification is not a prerequisite for acceptance or completion, and no pre-completion observation may be promoted into its result.

### Post-completion Verification 2: cleanup remains understandable and nonblocking

After this change is completed and integrated, use naturally representative terminal producer state to confirm that active work stays visible; eligible stale local residue disappears or is reported as safely eligible; unsafe residue remains with a reason; the owner need not diagnose commits or divergence; and historical cleanup failure does not block ordinary current work. This verification is not a prerequisite for acceptance or completion, and it does not authorize manufactured destructive cleanup.
