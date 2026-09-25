## Context

See `proposal.md` for the two observed failures. The completed `make-governed-paseo-workspaces-predictable` change intentionally separated generic Git placement from optional harness provisioning. That architecture remains correct: a worktree can be valid Git placement without proving that a Paseo-hosted Change Initiate crossed its required lifecycle transition.

Current `main` supplies a bounded `.openspec-kit/bin/paseo-workspace.mjs` helper and reusable governed-workspace library behavior for public exact existing-branch checkout, title and worktree-isolation verification, one-shot creation, ambiguous-result reconciliation, exact manual fallback, and Windows/Linux launcher handling. The helper currently assumes the canonical branch already exists. Change Initiate still expresses branch creation, helper use, owner handoff, and destination scaffold as separately executable prose, which enabled the observed substitution.

The same transition occurs before the first plan exists. A fresh owner-started destination session does not inherit the source conversation, while External Advisory can supply detailed artifact-ready planning content. Paseo iOS makes copying one complete assistant response practical but selecting a large fragment from a multipart answer impractical. Immediate continuity across that boundary is distinct from the later decision about permanent packet retention.

The adopted improvement packet is archived intact with this plan. Its evidence, this design, the proposal, specification, and task ledger preserve the useful external reasoning, so no additional permanent copy of the External Governed Work Packet is required.

## Goals / Non-Goals

**Goals:**

- Make the existing Paseo helper the single supported executable preparation boundary for a Paseo-hosted new change.
- Add atomic, exact-base canonical branch-ref preparation without switching the primary checkout or directly creating a worktree.
- Make every source provisioning outcome terminal before scaffold.
- Require generic Git placement plus one-time equality between canonical `PASEO_AGENT_CWD` and the current governed worktree in the destination before scaffold, without a Paseo CLI/daemon call.
- Carry all non-repository planning input in one whole-response continuation and fail closed when required advisory material is absent.
- Preserve existing provisioning, generic placement, OpenSpec preflight, native initiation, and later lifecycle architecture.

**Non-Goals:**

- Global Paseo admission; daemon, provider, model, version, or agent-health gates; automatic provider launch; ordinary OSGK-owned Paseo worktrees.
- Another Change Initiate CLI, generalized action/transition framework, persistent receipt, marker file, workspace or packet registry, watcher, or new lifecycle phase.
- Transient packet files, advisory-only transport commits, automatic conversation transfer, or universal packet storage.
- OS-level interception of arbitrary direct Git/OpenSpec commands, changes to later lifecycle workflows, or cleanup of the incident's partial `reconcile-checkpoint-amendment-rules` state.

## Decisions

### Use the existing Paseo helper as the source transition

For first-change preparation, use the helper's existing required `--checkpoint` as the expected pre-scaffold branch tip. The helper verifies repository and canonical branch identity, prepares the ref if needed only under `--apply`, and then calls its existing provisioning behavior. It consumes authority and exact checkpoint selection from Change Initiate; it does not choose a roadmap, dependency, base, publication target, provider, model, or lifecycle action. Do not add a second helper-level base identity unless implementation inspection proves it necessary; if one is retained, require it to equal `--checkpoint` in this source-preparation state and fail closed on disagreement.

This is preferred over a new `change-initiate-transition` CLI because the current helper already owns the mutation/read-only seam and all difficult platform provisioning behavior. A second executable would duplicate orchestration and state naming without adding a necessary boundary.

### Prepare the branch atomically and without a worktree

When `refs/heads/change/<name>` is absent and the helper was invoked with `--apply`, use an expected-absence atomic ref update equivalent to `git update-ref <ref> <checkpoint> <zero-old-value>`. Verify the supplied checkpoint and repository first. Without `--apply`, the helper never creates or moves a ref. Do not switch the primary checkout, call `git worktree add`, create a suffix branch, or force-move an existing ref.

An already-existing ref is eligible only when its tip equals `--checkpoint` and worktree/workspace occupancy reconciles to the exact expected state. A different tip, a competing worktree, or ambiguous workspace/worktree ownership stops. An exact ready Paseo workspace is reused. Bootstrap admission already proves the target identity was unused at the qualified base, so the helper does not become OpenSpec-aware or inspect scaffold state. This preserves bounded recovery without turning the helper into a repair engine.

### Treat every provisioning result as terminal in the source session

Verified automatic/reused provisioning yields the owner continuation. Eligible manual fallback yields the exact command and continuation requirements. Unresolved or conflicting state yields an exact stop. None permits the producing agent to `cd`, use `git -C`, scaffold remotely, or start a provider.

This enforces the important invariant—source provisioning result means stop—without inventing a new status vocabulary where current `ready`, `absent`, `conflict`, `unresolved`, `manualEligible`, and `createAttempts` fields already suffice.

### Add one daemon-independent destination mode to the existing helper

The destination invokes the same helper in a dedicated session-verification mode. That mode performs exact generic Git placement, canonicalizes the host-supplied `PASEO_AGENT_CWD`, and requires it to equal the current governed worktree. It performs no Paseo inventory, daemon, provider, model, or version call.

This is the only new runtime mechanism and applies once, immediately before first scaffold. The source-side provisioning architecture remains unchanged, while the helper also receives bounded corrections for truthful residual-ref reporting and the already-promised safe manual fallback. After scaffold and ordinary existing-change preflight, generic Git placement again governs normal mutation without consulting `PASEO_AGENT_CWD`.

### Keep scaffold ownership in the destination

After both destination checks pass, invoke `openspec new change <name> --schema <schema>` once and immediately run ordinary existing-change preflight. A scaffold rejection preserves the branch/workspace identity. If ordinary preflight fails after scaffold creation, preserve the scaffold and stop before planning writes; do not perform destructive rollback.

### Use the complete final response as the session-transfer mechanism

The source final response is one `Governed Change Initiate Continuation` envelope containing exact workflow/repository/change/branch/base/checkpoint/workspace identity, lifecycle position, destination steps, and—when material—the full applicable External Governed Work Packet. A narrow canonical Governance presentation exception makes that envelope the whole final response: it has no introduction, trailing commentary, Governance footer, or instruction to extract only part of the response. The exception changes presentation only; it omits no qualification, transfers no authority, and does not authorize destination mutation before the destination's own checks. All nonqualifying Change Initiate responses retain the ordinary Governance footer, and the existing outbound External Advisory exception remains unchanged. Runtime-required transient progress may precede the final transfer.

This directly matches the required iOS owner journey and avoids a file, registry, transport service, or pre-scaffold commit. If an unusually large packet cannot fit the receiving harness, the workflow stops and uses an already-approved, verified destination-accessible support locator rather than silently truncating it or inventing infrastructure.

### Treat the attached packet as prior work and fail closed when it is missing

The continuation labels the packet as inbound prior advisory work. The destination does not redispatch, reconstruct, or redesign it; it performs only host-dependent validation and materializes applicable substance. If the continuation says a packet governs the plan but the packet is missing, incomplete, inaccessible, or inconsistent with identity, Git/workspace qualification may be reported but first-plan authoring stops.

### Separate immediate continuity from durable preservation

Inline transport answers whether the destination can plan now. Durable preservation answers whether the original packet must remain in the repository afterward. This plan adopts and archives the improvement packet intact and carries the packet's material architecture, alternatives, boundaries, limitations, evidence, and revisit conditions into normal planning artifacts. Those records are sufficient, so the complete External Governed Work Packet need not be stored separately.

### Preserve the direct-command limitation

An agent with shell authority can still ignore the supported lifecycle and run lower-level commands. The change makes the governed path deterministic, observable, and fail-closed; it does not claim universal model compliance or sandbox the shell. Another prose warning is insufficient, while global admission, hooks, or controllers would reopen architecture intentionally retired by the prior change.

## Risks / Trade-offs

- **[Atomic branch preparation expands the helper's mutation scope]** → Keep it limited to an exact canonical ref, caller-supplied qualified checkpoint, `--apply` as the sole mutation gate, expected-absence update, and exact tip/occupancy recovery checks; retain all authority decisions in Change Initiate.
- **[A whole response can be large]** → Preserve the complete packet by default because it is required planning input; if actual transport limits intervene, stop and use an existing verified support boundary rather than summarize silently.
- **[Structured output can become a new state framework]** → Reuse current result fields and add only a genuinely missing machine-consumed fact required for the handoff.
- **[Tests could overclaim universal compliance]** → Automate deterministic helper/workflow seams, inspect canonical agent instructions in Change Review, and use bounded real-use observation for whole-response behavior; do not build a response-compliance harness or treat prose searches as behavioral proof.
- **[Existing platform evidence could be duplicated expensively]** → Reuse accepted launcher, fallback, reconciliation, ambiguity, placement, platform/provider, and iOS evidence from `make-governed-paseo-workspaces-predictable`. Its real automatic `paseo-workspace.mjs --apply` creation result was explicitly inconclusive, so require one installed Linux automatic-helper source-transition smoke while repeating no unaffected matrix arm.
- **[Documentation can duplicate canonical algorithms]** → Keep executable mechanics with the helper and workflow sequencing with Change Initiate; other standards receive narrow ownership clarifications and links.

## Documentation Plan

| Audience / need | Canonical owner | Planned treatment | Verification |
| --- | --- | --- | --- |
| Change Initiate agents need the exact supported transition | `.agents/skills/osgk-change-initiate/SKILL.md` | Replace the Paseo command-by-command sequence with bootstrap → existing helper → whole-response stop → destination verification → scaffold; preserve the native route. | Executable-boundary tests, independent instruction review, and bounded real-use observation |
| All governed agents need one authoritative presentation rule | `.openspec-kit/GOVERNANCE.md` and the canonical managed `AGENTS.md` source/projection | Add the narrow terminal `Governed Change Initiate Continuation` exception alongside the existing External Advisory exception; keep ordinary footers unchanged. | Documentation relationship, link, and distribution verification plus independent consumer review |
| Harness maintainers need the initiation-specific boundary | `.openspec-kit/standards/harness-workspaces.md` | Add a short Change Initiate-specific subsection linking to the existing helper while preserving general provisioning ownership. | Documentation/consumer check |
| External advisory producers and consumers need pre-incorporation continuity | `.openspec-kit/standards/external-advisory.md` | Clarify narrowly that a session boundary before durable incorporation carries the complete applicable packet or one verified destination-accessible locator; source conversation context is never presumed to transfer. | Independent consumer review and bounded real-use observation |
| Git-operation readers need the lifecycle narrowing and presentation precedence | `.openspec-kit/standards/operations-and-handoffs.md` | Clarify that generic workspace mechanics do not authorize bypass of a lifecycle-selected harness transition and make its generic footer instruction defer to Governance's qualified whole-response exceptions. | Focused documentation/consumer review |
| Maintainers need the owner journey | `.openspec-kit/docs/governed-git-lineage.md` | Show `default → helper provision → whole-response handoff → open/paste → verify → scaffold`. | Documentation check |
| OpenSpec preflight maintainers | `.openspec-kit/docs/openspec-integration.md` | Update only if needed to clarify source bootstrap and destination ordering; retain Paseo-independent generic preflight. | Diff review |
| Later lifecycle skills | Existing canonical owners | No change; the new presentation exception is limited to the terminal Paseo-hosted Change Initiate continuation. | Search/diff and consumer review |

## Migration Plan

No persisted data migration is required. Deliver the helper/library extension, tests, Change Initiate procedure, and narrow documentation updates together through existing distribution projections. Existing native initiation and already-scaffolded changes retain their current paths. Rollback is a normal source revert before acceptance; no registry, marker, or stored receipt requires cleanup.
