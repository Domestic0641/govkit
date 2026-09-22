# Change Review findings

## Review frame

- **Entry provenance:** Human inbound continuation carrying owner-operated external Change Review Stage 1.
- **Target:** Complete delivery for `prevent-change-initiate-paseo-provisioning-bypass` at `108f96c990a04bf23876cba99dda5853b529c525`.
- **Reviewed-plan baseline:** `f0b1b4aff42f784e8f515276f34f542dfb45b922`.
- **Original qualified base:** `f7fa425edcf944a435a512d867264cbcec7bc605`.
- **Mode and relationship:** Change-driven standalone change; no roadmap effect identified.
- **Coverage:** Effectively new complete delivery. The supplied Stage 1 inspected the full delivered result and exact one-commit delivery diff.
- **Stage 1 composition:** Owner-operated external Stage 1 under the External Advisory standard. Local Change Review retained Preflight, host validation, Stage 2, records, correction routing, and acceptance authority. No internal reviewer was dispatched.
- **Placement and runtime:** Exact clean registered non-primary worktree on the canonical branch. OpenSpec 1.8.0 preflight passed at the reviewed checkpoint.
- **Remote automation limitation:** No GitHub workflow or commit-status result was attached to the reviewed checkpoint; automated claims rely on the recorded local evidence.

## CR-S1-01 — destination gate does not prove the fresh hosted session

**Source and evidence.** External Stage 1. Direct local inspection confirmed that destination read-only mode calls `paseo workspace ls --json` and compares workspace/worktree state but does not identify the calling hosted session. Local host validation also found `PASEO_AGENT_CWD` equal to this exact Paseo-hosted worktree. A child command run from the primary checkout retained that hosted-worktree value while its process cwd changed, supporting the proposed distinction within this installed environment.

**Stage 2 assessment.** The finding is verified and blocking now. The current gate can admit an old source process that targets the destination cwd after provisioning, while a legitimate destination can be blocked by a transient inventory RPC. This contradicts the confirmed fresh-session boundary and the promised reduction in Paseo admission friction. It also supersedes Plan Review's earlier nonblocking conclusion that inventory predicates plus the prose terminal rule were sufficient.

**Disposition and response.** `accept`; response class `plan correction`; pending owner decision. Adopt the proposed bounded realization: add a one-time, daemon-independent destination/session verification mode to the existing helper; combine exact generic Git placement with canonical `PASEO_AGENT_CWD == current governed worktree`; make no Paseo CLI, daemon, provider, model, or version call in that mode; and stop consulting the variable after the first scaffold boundary. Preserve source provisioning, native initiation, later generic placement, manual recovery, workspace retention, and whole-response continuity. If corrected-plan validation disproves this host fact, reopen only the session-binding mechanism rather than restoring global admission or persistent receipts.

**Affected surfaces and proof.** Correct the proposal, design, delta specification, dependent tasks, Change Initiate, Harness Workspaces, OpenSpec Integration, helper/library, focused tests, and evidence claims. Repeat only source-provisioning reuse, same-session negative, fresh-session positive, zero-Paseo-call verification, ordinary post-scaffold independence, strict validation, and archive applicability.

**Route.** Owner confirmation is required for `Change Update -> Plan Review -> Change Execute -> originating Change Review`. No roadmap change.

## CR-S1-02 — post-ref-creation failure hides residual branch state

**Source and evidence.** External Stage 1, confirmed directly in `.openspec-kit/bin/paseo-workspace.mjs`. `prepareCanonicalBranch()` can create the ref before inventory failure, while the outer error object omits `branchPreparation`.

**Stage 2 assessment.** Verified and blocking now because recovery output can falsely omit a completed mutation and leave the exact owner action unclear.

**Disposition and response.** `accept`; response class `local correction`. Preserve the safe ref; move safely fallible read-only qualification before mutation where possible; retain branch-preparation state across the operation; and on later failure independently report the exact retained ref state and recovery instruction. Add a deterministic create-ref-then-inventory-failure regression. This preserves protected plan meaning and adds no rollback or extra mutation.

**Route.** Include in the consolidated Change Execute correction after the corrected plan is stable and execution authority is granted.

## CR-S1-03 — mandatory source apply path cannot return eligible manual fallback

**Source and evidence.** External Stage 1, confirmed from the helper and current tests. `--apply` either attempts provisioning, making `manualEligible` false, or throws before producing the normal structured fallback. The only tested eligible fallback uses `attempted: false` outside the mandatory source path.

**Stage 2 assessment.** Verified and blocking now. The accepted exact-manual-fallback scenario and completed task claim are not delivered by the prescribed source operation.

**Disposition and response.** `accept`; response class `local correction`, contingent only on ordinary implementation inspection. Node process results can distinguish a proven pre-launch spawn failure from a process that ran or may have produced an effect. Return an eligible exact command only when zero create effect is provable and absence remains exact; keep all launched, timed-out, interrupted, nonzero, or ambiguous attempts ineligible; return exact incompatibility when no usable launcher exists. Add focused tests for all three outcomes. If implementation cannot make that distinction truthfully, return this item to Stage 2 for a dependent plan correction rather than weakening the no-retry rule.

**Route.** Include in the consolidated Change Execute correction after the corrected plan is stable and execution authority is granted.

## CR-S1-04 — exact bypass regression is absent

**Source and evidence.** External Stage 1, confirmed by complete inspection of `tests/governed-workspace.test.mjs`. No test combines correct generic placement with the lifecycle gate's refusal for the original bypass. The recorded missing-packet real-use observation proves a different claim.

**Stage 2 assessment.** Verified and blocking now because task 7.4 and the corresponding evidence claim are marked complete without their decision-bearing regression.

**Disposition and response.** `accept`; response class `local correction`. After CR-S1-01, add one repository-shaped negative with primary/default `PASEO_AGENT_CWD`, destination Git placement, and refused first-scaffold eligibility; add the matching destination-session positive; and assert zero Paseo executable calls. Correct dependent task and evidence claims.

**Route.** Include in the consolidated Change Execute correction after corrected plan stability and execution authority.

## CR-S1-05 — planned Operations clarification is missing

**Source and evidence.** External Stage 1, confirmed by direct comparison of task 6.2, the design Documentation Plan, and Operations. Operations changed footer handling but did not state that a lifecycle-selected harness route may narrow its generic worktree creation mechanics.

**Stage 2 assessment.** Verified and blocking now because a specifically planned root-cause documentation correction is absent while its task is complete.

**Disposition and response.** `accept`; response class `local correction`. Add one narrow paragraph after generic worktree creation/adoption stating that a new Paseo-hosted Change Initiate leaves destination worktree creation/reuse to Harness Workspaces and must not substitute direct `git worktree add`. Preserve generic Operations behavior elsewhere.

**Route.** Include in the consolidated Change Execute correction after corrected plan stability and execution authority.

## CR-S1-06 — evidence ledger does not close stable labels

**Source and evidence.** External Stage 1, confirmed by comparison of proposal evidence labels with `evidence.md` headings and statuses.

**Stage 2 assessment.** Verified and blocking for acceptance readiness, not for implementation correctness. Existing observations substantively cover most claims, but the durable terminal mapping is ambiguous.

**Disposition and response.** `accept`; response class `local correction`. After dependent corrections stabilize, record terminal results under every exact proposal label, including method, source/checkpoint, claim, limitation, and whether later correction invalidated earlier proof. Reuse the installed and real-use observations without rerunning them when assumptions remain unchanged; obtain genuinely new proof only for corrected executable claims.

**Route.** Reconcile in the consolidated correction and originating Change Review evidence return.

## Consolidated Stage 2 result

All six findings are accepted as one correction batch. CR-S1-01 changes protected plan meaning and therefore requires explicit owner confirmation before Change Update. CR-S1-02 through CR-S1-06 are exact dependent delivery/evidence corrections and should be consolidated rather than committed per finding. The practical result remains the same: source provisioning stays automatic and terminal, the owner opens a fresh destination, only that hosted destination may scaffold, and ordinary work after scaffold remains independent of Paseo session state.

No roadmap-layer effect is identified. Human Acceptance 1 remains pending and must not open until the corrected delivery returns through Change Review.

## Source preservation

The external packet was validated against the repository, workflow, target, checkpoint, baseline, inspected sources, limitations, and current authority. Its six findings, remediation realization, preserved behavior, host limitations, proof obligations, minimum-sufficiency rationale, and source-preservation recommendation are preserved in this record and the corresponding evidence entry. Normal owning records are sufficient; no separate permanent copy of the complete packet is needed.

## Corrected delivery return — 9fc0fb9c9bbb79aa311fd749a4d003cac6bd7a59

Bounded Change Review inspected the corrected plan and delivery surfaces.

- **CR-S1-01: resolved.** The same helper now has a destination-only `--verify-session` mode using exact generic Git placement plus canonical `PASEO_AGENT_CWD` equality. It resolves no Paseo launcher and makes no inventory/daemon call. Change Initiate invokes it only before first scaffold; later work remains generic-Git-only.
- **CR-S1-02: resolved.** Structured error output preserves available `branchPreparation`, so a created canonical ref is no longer hidden by a later failure.
- **CR-S1-03: resolved.** A proven pre-launch spawn failure returns zero create attempts and retains eligible manual fallback; launched or ambiguous attempts retain the no-retry contract.
- **CR-S1-04: resolved.** The repository-shaped test now covers matching and mismatching hosted-session cwd while the worktree itself is exact, and uses an invalid `PASEO_CLI` value to prove the mode does not invoke Paseo.
- **CR-S1-05: resolved.** Operations now states that lifecycle-selected Harness Workspaces ownership forbids substituting direct `git worktree add`.
- **CR-S1-06: resolved.** `evidence.md` maps terminal results to every exact proposal evidence label and identifies reused bounded observations.

Focused tests passed: 13 passed and one Windows-only case skipped. OpenSpec 1.8.0 strict validation and `git diff --check` passed. No new executable, registry, receipt, daemon gate, provider logic, persistent state, or generalized transition framework was introduced.

**Review result:** corrected delivery is stable and ready for Human Acceptance 1. No acceptance is inferred.
