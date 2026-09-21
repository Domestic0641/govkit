# Plan Review

## Review frame

- **Entry provenance:** Human. The owner supplied an owner-operated external Plan Review Stage 1 packet.
- **Target:** `prevent-change-initiate-paseo-provisioning-bypass` at `82b6c28eb50919d8b04c340b14810d4270be90e8`.
- **Trusted base:** `f7fa425edcf944a435a512d867264cbcec7bc605`.
- **Mode and relationship:** Change-driven standalone change; no roadmap correction is implicated.
- **Coverage:** `new` because the complete plan has no earlier independent review baseline.
- **Rigor:** Deep challenge. The result has consequential cross-document workflow, permission, and evidence interactions, several credible proof methods, and a material owner handoff, while remaining reversible planning work.
- **Stage 1 composition:** Owner-operated external Stage 1 supplied under the External Advisory standard; local Plan Review retained Preflight and Stage 2. No internal reviewer was dispatched.
- **Plan readiness:** OpenSpec 1.8.0 reported the schema-selected proposal, delta specification, design, and task ledger complete. Strict validation passed. The plan is not stable because the findings below require correction.
- **Placement:** The reviewed checkpoint was the clean registered non-primary worktree on `change/prevent-change-initiate-paseo-provisioning-bypass`.

## Review Finding 1 — continuation presentation conflicts with canonical Governance

**Source and evidence.** External Stage 1, verified against the reviewed design, task 5.5, the modified `change-initiation` requirement, canonical Governance, the managed root entry point, and Operations. The plan requires a footerless whole-response continuation, but canonical Governance grants that presentation exception only to a qualified owner-operated outbound External Advisory handoff. The current Documentation Plan incorrectly predicts no root-kernel change.

**Stage 2 disposition.** Accept as blocking now; response class `plan correction`; pending owner decision. Without correction, implementation cannot satisfy both the planned response envelope and canonical presentation policy.

**Accepted realization.** Add one narrow canonical presentation exception for a terminal Paseo-hosted `Governed Change Initiate Continuation`. The response then consists only of the prescribed continuation envelope; the exception changes presentation only, carries the destination's exact frame facts, grants no authority, and leaves all nonqualifying Change Initiate responses and the existing External Advisory exception unchanged. Plan Governance, the canonical managed `AGENTS.md` source and projection, Operations' footer instruction, the design Documentation Plan and session-transfer decision, tasks, and the existing delta requirement coherently. No new capability is needed.

**Route.** Change Update followed by Plan Review.

## Review Finding 2 — branch preparation is not explicitly bound to helper mutation mode

**Source and evidence.** External Stage 1, verified against the current helper contract and reviewed plan. The helper's established seam is read-only without `--apply` and mutating with `--apply`, while the plan neither binds new ref creation to that seam nor reconciles its proposed new base input with the existing required `--checkpoint` identity.

**Stage 2 disposition.** Accept as blocking now; response class `plan correction`; pending owner decision. The unresolved choice affects permission and correctness: a read-only destination invocation must not create or move a ref, and two independent checkpoint identities must not be allowed to disagree.

**Accepted realization.** Keep `--apply` as the sole mutation gate and use the existing `--checkpoint` as the expected pre-scaffold branch tip unless implementation inspection proves a second input necessary. Under `--apply`, the helper may atomically create an absent canonical ref at that checkpoint with an expected-old-value-zero guard, accept only exact bounded recovery, and continue into the existing provisioning path. Without `--apply`, it never creates or moves a ref. Recovery uses exact tip plus worktree/workspace occupancy and reconciliation; it does not add OpenSpec scaffold inspection to the helper. If a separate base input is retained after inspection, require `base == checkpoint` and fail closed otherwise. Update the design, delta, tasks 2.1–2.3, and deterministic negative proof accordingly.

**Route.** Change Update followed by Plan Review.

## Review Finding 3 — evidence claims exceed the planned executable boundary

**Source and evidence.** External Stage 1, verified against proposal Automated Evidence 5 and 6, tasks 8.1–8.4, and the testing standard. The architecture intentionally creates no response generator, consumer parser, or agent-transition runtime. Automated assertions cannot faithfully prove that an assistant emits one exact whole response, consumes its advisory substance, or refuses authoring when the packet is absent. Ordinary prose checks are not behavioral proof.

**Stage 2 disposition.** Accept as blocking now; response class `plan correction`; pending owner decision. Retaining these claims would either create unnecessary apparatus, use an invalid proxy, or overstate completion evidence.

**Accepted realization.** Keep deterministic automation on executable seams: ref preparation, read-only behavior, helper reconciliation, one-shot provisioning, exact destination predicates, supported scaffold/preflight composition where an executable seam exists, native-route non-regression, and distribution synchronization. Do not add an agent-response harness solely for this change. Prove the whole-response behavior through independent Change Review of the canonical instructions plus one bounded real source-to-destination observation; observe the missing-packet stop through one bounded continuation attempt or another existing faithful agent path before writes. Exact-text checks remain limited to stable machine-consumed fields and generated or synchronized templates. Correct the proposal evidence labels, Documentation Plan, tasks 8.1–8.4, and task 9.4 without weakening the substantive requirements.

**Route.** Change Update followed by Plan Review.

## Review Finding 4 — prior automatic helper creation remains inconclusive

**Source and evidence.** External Stage 1, verified against the plan's evidence-reuse claims and the predecessor change's recorded limitation. The predecessor established launcher, fallback, reconciliation, placement, and platform/provider evidence, but did not demonstrate real automatic workspace creation through `paseo-workspace.mjs --apply`. This plan makes that exact path central, so the inconclusive result cannot be reused as passing evidence.

**Stage 2 disposition.** Accept as blocking now; response class `plan correction`; pending owner decision. Without one installed observation, the plan could claim delivery while its central integration path remains unproved.

**Accepted realization.** Reuse the predecessor's unchanged Windows/Linux launcher, manual fallback, title/isolation/path/branch/checkpoint reconciliation, ambiguity, placement, provider, and iOS evidence. Require focused temporary-repository ref-preparation/read-only tests on Windows and Linux when those hosts are available, plus one installed Linux automatic-helper `--apply` source-transition smoke: absent canonical ref, exact creation checkpoint, unchanged primary `HEAD`, exactly one public Paseo create attempt, exact reconciled workspace/worktree, and no source-side scaffold or planning writes. Keep the later whole-response/iOS observation distinct. Do not require duplicate Windows or Pi end-to-end runs unless implementation becomes platform- or provider-specific or contradictory evidence appears. Correct the design risk, proposal Automated Evidence 1 and 4, tasks 9.3 and 10.1–10.3.

**Route.** Change Update followed by Plan Review.

## Nonblocking observations

The proposed destination workspace predicates plus the terminal source rule are sufficient; do not add process ancestry, provider tokens, a session registry, a persistent receipt, or a daemon to prove session freshness. Existing environment facts may be recorded diagnostically during real use but must not become admission state.

After the blocking corrections, consolidate the evidence ledger: deterministic tests for executable seams, delegated predecessor evidence for unchanged behavior, one installed automatic-helper smoke, one bounded continuation observation, and one post-review Human Acceptance journey. An earlier materially unchanged real-use observation may later be presented as evidence, but it does not become Human Acceptance without the owner's post-review decision.

## Minimum-sufficiency and protected meaning

The correction preserves the confirmed standalone outcome and the minimum complete architecture:

`bootstrap -> existing paseo-workspace.mjs boundary -> canonical ref preparation -> existing Paseo provisioning -> terminal whole-response owner handoff -> fresh destination -> exact Paseo verification plus generic Git placement -> scaffold once -> ordinary preflight`.

It retains the existing helper, terminal source session, exact destination gate, full advisory continuity, missing-input stop, native route, generic later placement, and direct-command limitation. It adds no CLI, registry, state file, generalized runtime, provider controller, global Paseo admission, or Paseo-dependent generic preflight. Compared with the reviewed plan, it changes only the canonical presentation ownership, helper mutation identity, and proof method/evidence obligations needed to make the same outcome implementable and truthfully provable. The credible simpler alternative is therefore this consolidated correction, not broader enforcement or new test machinery.

## Delta archive applicability

OpenSpec 1.8.0 reports one `MODIFIED` requirement, `New-change initiation qualifies runtime then provisions the canonical branch`. Direct comparison with the accepted specification confirmed that all nine accepted scenarios remain represented without material weakening: primary checkout, verified provisioning stop, exact manual fallback, fresh destination scaffold, scaffold rejection, qualified dependency base, Plan Review lineage, disagreeing provisioned identity, and generated identity. The added scenarios are coherent with the intended replacement. Strict validation passed. The correction must preserve this result and add only the explicit mutation-mode and qualified-presentation clarity described above.

## Source preservation

The supplied external Stage 1 packet was checked against the reviewed checkpoint and current canonical sources. Its four findings, accepted realization, limitations, evidence boundaries, and two nonblocking observations are preserved in this review record. The archived improvement packet remains intact and its existing disposition remains substantively supportable. No additional permanent copy of the complete external packet is required unless Change Update discovers material reasoning that this record and the corrected canonical artifacts cannot preserve.

## Evidence and acceptance preview

The corrected plan must retain stable sequential Automated Evidence and Human Acceptance labels. Deterministic evidence is feasible for the helper/ref/workspace/scaffold boundaries and non-regression. Whole-response agent conduct requires review plus bounded real-use observation, not invented automation. One installed automatic-helper create smoke is mandatory because predecessor evidence is explicitly inconclusive for that claim. Human Acceptance 1 remains a post-review owner-visible Paseo iOS copy/paste journey; no acceptance is inferred here.

## Owner decision and correction route

The four accepted findings change protected plan meaning and therefore require explicit owner confirmation before planning artifacts may be edited. The requested sequence is one consolidated Change Update applying the accepted realization above, followed automatically by bounded Plan Review. This confirmation would authorize only the planning correction and review record/checkpoint effects. It would not authorize implementation, publication, Human Acceptance, completion, archive, external effects, or cleanup of unrelated work.

**Current result:** Plan not stable; exact consolidated correction pending owner confirmation.
