# Plan Review

## Plan Review Preflight

- **Entry provenance:** Human. The owner supplied an External Governed Work Packet containing owner-operated external Stage 1 work under Operations' external-advisory procedure and continued the presiding Plan Review workflow.
- **Target:** The complete `spec-driven` plan for standalone change `prevent-paseo-change-mutation-in-the-local-checkout` at checkpoint `1d3235d904036d597c1b6cb5d14faa36843d509a`.
- **Review baseline:** None. This is the first plan; no prior independently reviewed Plan Review checkpoint exists. Coverage is `new`.
- **Roadmap relationship:** Standalone and change-driven. The only active roadmap (`deterministic-governance-action-packets`) is bound to the Plan Review CLI experiment and is excluded by the owner-approved disclosure in the proposal; this review creates no roadmap effect.
- **Immutable run base / trusted base:** `3931912765bce07a2e81e6aac1f61decaffd491f` (`origin/main`).
- **Bound branch and workspace:** `change/prevent-paseo-change-mutation-in-the-local-checkout` in the Paseo-owned linked worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/prevent-paseo-change-mutation-in-the-local-1`; clean at entry; local `HEAD` and `origin/change/prevent-paseo-change-mutation-in-the-local-checkout` both resolve to the target checkpoint.
- **Checkpoint consequence:** The target checkpoint is published and was used as the external review baseline, so it is not amendment-safe. It is preserved unamended; any authorized plan correction must produce one explicitly linked successor. This record is committed as the human record-only `review:` checkpoint permitted for an owner-supplied external Stage 1 review.
- **Changed paths:** `.openspec.yaml`, `proposal.md`, `design.md`, `tasks.md`, `specs/governed-work/spec.md`, and `specs/openspec-runtime-integration/spec.md` under `openspec/changes/prevent-paseo-change-mutation-in-the-local-checkout/`, plus the adopted improvement archive under `improvements/archive/2026-09-19-prevent-paseo-change-mutation-in-the-local-checkout/`.
- **Direct effects:** refuse a Local change mutation in the shared admission decision; add a fail-safe applicability probe on the admission command; gate ordinary preflight on an admitted placement; make the kernel admission step unconditional; extend existing focused and integration tests; prove one real Paseo-hosted initiation.
- **Preserved claims:** native Codex and Pi routes; the tested CLI/daemon/iOS baseline; provider/session qualification; archive semantics; the accepted one-branch lifecycle; no registry, marker file, or session store; no Paseo modification, host hook, or `paseo.json` change; no `PATH` or environment rewriting; no forced worktree removal; no Windows or cross-platform claim.
- **Invalidated claims:** the assumption that the delivering change's `governed-publication-policy` coverage protected the current-match Local case (that case was never exercised); and, from this review, the assumption that the added preflight requirement's phrase “established through the canonical shared admission decision” accurately describes a gate that reuses only the placement comparison.
- **Evidence dependencies:** the accepted requirements in `openspec/specs/governed-work/spec.md` and `openspec/specs/openspec-runtime-integration/spec.md`; the current admission decision and entry point (`.openspec-kit/lib/paseo-workspace-admission.mjs`, `.openspec-kit/bin/paseo-workspace-admission.mjs`); `openspec-preflight.mjs`; `tests/governed-publication-policy.test.mjs` and `tests/openspec-preflight.test.mjs`; the adopted improvement packet; OpenSpec `1.8.0` status, show, and strict validation; the current Paseo host environment.
- **Overlap:** no other active change touches the admission CLI, the kernel sentence, or preflight; the two active improvement packets are recorded as untouched.
- **Limitations:** the external Stage 1 packet could not inspect the unpublished local Paseo session state, private transcripts, or supported host runtime; producer-reported live observations are treated as committed supporting evidence; the exact host-environment contract for the probe was locally confirmable only for this host and session; no runtime behavior of the planned probe or gate was executed because the plan is unimplemented.

## Complete-plan Readiness Result

**Result: ready.** OpenSpec `1.8.0` reports every schema-required artifact complete in the repository-local action context (`isPlanningComplete: true`).

- **Artifacts and task ledger:** `proposal.md`, `specs/governed-work/spec.md`, `specs/openspec-runtime-integration/spec.md`, `design.md`, and `tasks.md` at their schema-reported paths. The ledger has 7 delivery groups and 14 CLI-tracked checkboxes; each is a delivery-only unit, and no review, finding disposition, acceptance, completion, archive, or roadmap transition appears in it.
- **Canonical placement:** exactly one Evidence and Acceptance Plan in `proposal.md` with sequential `Automated Evidence 1`–`Automated Evidence 5` and `Human Acceptance 1`; exactly one Documentation Plan in `design.md` with owner, consumer, action or reasoned `NONE`, and proof for every affected scope element.
- **Delta applicability:** `openspec show … --json --deltas-only` reports three operations. The `MODIFIED` `governed-work` requirement retains all 13 accepted scenarios verbatim and adds 3; the two `ADDED` requirements have no accepted counterpart; no `REMOVED` or `RENAMED` operation is needed.
- **Specification marker:** `skip_specs` is absent, correctly, because accepted governed behavior changes.
- **Validation:** `openspec validate … --strict` passes; the kit compatibility preflight is ready with Doctor healthy; `git diff --check` passes.

## Coverage and Rigor

- **Coverage:** `new`; no prior independently reviewed plan baseline.
- **Scope:** one coherent enforcement correction to the existing Paseo admission decision plus its probe, preflight gate, guidance, and bounded proof.
- **Risk:** the change alters a rule every Paseo-hosted run follows; a probe or gate defect could stop legitimate native runs or let Local mutation continue.
- **Complexity:** three small runtime surfaces plus guidance and existing test groups; no new subsystem.
- **Uncertainty:** the probe's supported-host evidence contract and the gate's authoritative identity source are not yet established in the plan.
- **Reversibility:** the plan is an ordinary reversible Git change; no external effect is planned.
- **Invalidated claims:** as recorded under Preflight.
- **Credible alternatives:** sharpen the kernel wording only; probe without a gate; host hook through `paseo.json`; remove Local isolation; persist an admission record; add a required preflight argument. The adopted packet and design record why each is rejected or excluded.
- **Direct provability:** existing pure-decision tests, existing integration fixtures over the real preflight utility, and one bounded real Paseo-hosted observation.
- **Rigor:** Deep challenge. The change governs enforcement across every Paseo-hosted lifecycle run, has several credible alternatives, and carries an unresolved meaning question about what the gate proves.
- **Stage 1 mode and source:** owner-operated external Stage 1 supplied through human entry; no internal isolated reviewer was dispatched, and the presiding context repeated the local diagnostics and verified the material local gaps without repeating the external semantic review.

## Stage 1 Source and Applicability

- **Workflow and basis:** Plan Review Stage 1 under Operations' external-advisory procedure; root `AGENTS.md`, the `osgk-plan-review` skill, and the applicable review, planning, evidence, boundary, and operations standards were named as inspected.
- **Target binding:** the packet names this workflow, repository, change, and checkpoint `1d3235d9…`. Git confirms that checkpoint as local `HEAD` and `git ls-remote` confirms `origin/change/prevent-paseo-change-mutation-in-the-local-checkout` at the same object. The packet claims only read-only work and no mutation, lifecycle effect, acceptance, or publication.
- **Local diagnostics repeated at Stage 2:** OpenSpec `1.8.0`; kit compatibility preflight ready (Doctor healthy, contracts and templates resolved); `status` reports `isPlanningComplete: true`; `show --deltas-only` reports 3 operations; `validate --strict` passes; `git diff --check` passes.
- **Direct archive-applicability comparison:** every accepted scenario of the `MODIFIED` `governed-work` requirement is present verbatim (13 of 13), the three added scenarios are new, and the two `ADDED` requirements do not replace an accepted scenario set. Strict validation agrees. No accepted-scenario-loss defect exists in the delta operations, as the external packet also found.
- **Live environment facts recorded:** this Paseo-hosted Pi session exports `PASEO_AGENT_ID` and `PASEO_AGENT_CWD`; `PASEO_AGENT_CWD` equals the process working directory; `paseo` resolves on `PATH` at version `0.8.0`. The canonical admission command returned `admitted-here` for this review record mutation (workspace match and current, not Local, clean).
- **Supporting Stage 1 conclusions with no change requested:** the defect basis is materially supported by the committed sources (`localCheckout` computed and unread; the claimed test covering only `current: false` and no-match states; no Paseo reference in preflight; the `--live` `TypeError` path without a Paseo binary); the overall architecture is appropriately small (repair the decision, add a pure probe, reuse an existing mandatory boundary, extend existing tests, one bounded real journey); no registry, host hook, controller, or new framework is justified; and the Documentation Plan is proportionate.

## Review Findings and Stage 2 Dispositions

The external packet's three findings are preserved as `RF-1`–`RF-3`; its traceability note is `TR-1` and its scope-confirmation item is `SC-1`. `RF-1`–`RF-3` were reconfirmed against the plan and primary source.

### RF-1 — The gate proves placement, not that canonical admission ran

- **Source and claim:** External Stage 1 at `1d3235d9…`; reconfirmed locally against `design.md` D4, the added `openspec-runtime-integration` requirement, and the accepted `governed-work` requirement. D4 requires the current workspace to be the one Paseo-owned workspace for the change at the required checkpoint, and explicitly omits compatibility, provider, and cleanliness qualification. Correct placement is necessary for a successful admission but does not establish that the admission operation occurred or that its other qualifications passed. The plan also does not name the authoritative source of the “required checkpoint” the gate must compare against, so a decision-critical input is unspecified.
- **Consequence:** a Paseo-hosted run that never invoked admission could pass preflight if it happens to occupy the expected workspace, branch, and checkpoint. The observed defect — a skipped admission step — is stopped only in its Local form.
- **Stage 2 disposition:** `accept` the factual gap; it is blocking for an exact plan. The evidence basis is an unresolved protected-meaning question: the owner-approved proposal says the gate stops when “the run holds no admission”, while the adopted advisory packet says “no admission result is recorded”, and the approved boundaries forbid the only persistent proof mechanisms. One exact owner decision is required before correction: confirm that the gate's evidence is the recomputed admitted placement (recommended), or direct that the gate must prove the canonical admission operation ran, which would require revisiting the approved non-goals.
- **Response class and route:** Plan correction through Change Update, then bounded Plan Review, after the owner decision. The correction must make the requirement, design, and evidence state the confirmed evidence basis exactly, and must name the authoritative source of the expected change, branch, checkpoint, and workspace identity without deriving it from the state being validated. If admission-run proof is directed, stop before Change Update and requalify the affected boundaries.
- **Protected meaning:** preserved under the recommended option; the confirmed outcome, the Local refusal, the fail-safe polarity, and every non-goal remain unchanged. A different owner direction changes protected meaning and restarts the correction route.

### RF-2 — The pre-scaffold boundary is left without the executable tripwire

- **Source and claim:** External Stage 1; reconfirmed locally against `design.md` D5, the `osgk-change-initiate` skill, and the plan's own Workspace Admission Record. Change Initiate requires canonical admission before scaffold creation, and this change's own record shows the exact change branch, checkpoint, and Paseo workspace already exist before the scaffold. D5 instead lets bootstrap preflight report the probe and continue, so a Paseo-hosted run that skips admission can still create its first protected change files in Local and is stopped only at the later ordinary preflight.
- **Feasibility check:** the proposed change name, expected `change/<name>` branch, qualified base/checkpoint, and current Paseo workspace are available to the initiation flow before the scaffold. The pre-scaffold check can consume those facts without a registry, marker file, session store, or new required caller argument.
- **Consequence:** the confirmed outcome “stopped before its first protected write” is not delivered at initiation; the first protected mutation can already have occurred.
- **Stage 2 disposition:** `accept`; blocking now. Response class: plan correction (part of the consolidated correction batch). The correction must make the pre-scaffold path enforce the same protection when Paseo evidence is present — using the proposed change identity already available to initiation — or establish another executable boundary that demonstrably runs before `openspec new change`. Prose alone does not satisfy the confirmed outcome because the motivating failure demonstrates the rule can be read and skipped.
- **Protected meaning:** unchanged. The correction restores the confirmed outcome; it changes no confirmed behavior, non-goal, or architecture.
- **Affected surfaces:** `design.md` D5; the bootstrap clause of the added `openspec-runtime-integration` requirement and its scenarios; `proposal.md` What Changes, `Automated Evidence 3` and `Automated Evidence 5`, and `Human Acceptance 1` as needed; `tasks.md` 3.1 and 5.2; the guidance that presents ordinary preflight as the complete tripwire.

### RF-3 — The probe's evidence contract is not yet grounded in observed host facts

- **Source and claim:** External Stage 1; reconfirmed locally. `design.md` D3 gives examples (“a reported agent working directory that differs from the actual one”) but does not identify the exact environment fields consumed, which host component supplies them, whether they are guaranteed for the supported CLI/daemon/iOS journey, their lifetime or inheritance semantics, or how stale or inherited values are interpreted. The current tree consumes `PASEO_AGENT_ID`; this session exports `PASEO_AGENT_ID` and `PASEO_AGENT_CWD`, and richer facts come from Paseo observations.
- **Consequence:** the three-state classification is still an implementation assumption; a run whose Paseo evidence is absent or unrecognized would be classified `not-paseo` and continue, which is the principal residual failure mode.
- **Stage 2 disposition:** `accept`; blocking-now bounded factual correction. Response class: plan correction. The correction must define the exact fields and their absence, mismatch, stale, and inheritance handling; state explicitly where a read-only Paseo observation is required rather than implied by pure environment inspection; and record the supported-host limitation. This review's local observation (`PASEO_AGENT_ID`, `PASEO_AGENT_CWD` equal to the working directory, Paseo `0.8.0` on `PATH`, this host and session only) is available as input but does not by itself establish the supported journey.
- **Protected meaning:** unchanged. The fail-safe default, the three outcomes, the always-exit-`0` property, and the no-side-effect contract remain.

### TR-1 — Automated Evidence 4 names a check the task ledger does not schedule

- **Source and claim:** External Stage 1; reconfirmed locally. `Automated Evidence 4` and the Documentation Plan name `documentation-target-review`, but task 5.3 runs only `governed-publication-policy`, `distribution-boundary`, and `openspec-preflight`, and task 6.2 covers evidence recording generally.
- **Consequence:** a planned evidence claim is not directly traceable to a delivery task.
- **Stage 2 disposition:** `accept`; minor plan correction in the same batch. Response class: plan correction. Add `documentation-target-review` to the affected verification task or make the evidence-to-task linkage explicit. No new test group or apparatus is justified.
- **Protected meaning:** unchanged.

### SC-1 — `paseo-present-unusable` triggers the stop gate

- **Source and claim:** External Stage 1 asks for explicit owner confirmation because the fail-closed treatment is broader than the assignment's phrase “Paseo is active”.
- **Local verification:** the owner-approved proposal already states the trigger as “when Paseo evidence is present”, and the added requirement states it the same way. `paseo-present-unusable` is one of the three probe outcomes for present evidence, so stopping on it is the approved meaning, not an expansion beyond it.
- **Stage 2 disposition:** `no change`. The trigger polarity is preserved and remains owner-visible in the proposal and the requirement. It is carried into the owner briefing below so the owner can correct it if the durable approval is not what they intended.

## Minimum-sufficiency reconciliation

- **Objective and baseline:** make the accepted Paseo admission rule enforceable where mutation is already gated, without adding persistent state or owner administration. Baseline: correct the decision's Local admission, self-detect applicability fail-safely, use an existing mandatory boundary as the tripwire, and prove the behavior with existing test groups plus one real journey.
- **Material difference:** the accepted correction (a) states the gate's evidence basis exactly and names the identity source under the owner's chosen meaning, (b) extends the same executable protection to the pre-scaffold boundary, and (c) grounds the probe's evidence contract. It changes no architecture and adds no surface.
- **Removed or routed work:** no registry, marker, session store, host hook, generalized workspace controller, new preflight argument, or new test framework. Optional broader enforcement that would require persisted admission proof is not silently absorbed; it routes through the owner decision under RF-1.
- **Retained complexity:** the Local refusal correction, the pure probe, the preflight tripwire, the unconditional kernel step, the existing test groups, and one bounded real Paseo-hosted journey each remain necessary for the confirmed outcome, the deliverable boundary, or truthful proof.
- **Roadmap:** no correction and no lifecycle effect; the standalone relationship and disclosure are preserved.

## Archive applicability and evidence preview

- **Delta applicability:** as recorded under Complete-plan Readiness and Stage 1 Source; no accepted-scenario loss. The presiding process will repeat the comparison after any authorized correction.
- **Automated Evidence 1:** Ready. Existing decision-level cases can prove the Local current-match refusal and both correction states.
- **Automated Evidence 2:** Ready after RF-3. The probe cases must be defined from the corrected evidence contract, including absence, mismatch/unusable, and the no-side-effect and always-exit-`0` properties.
- **Automated Evidence 3:** Ready after RF-1 and RF-2. It must cover the gate's evidence basis and the pre-scaffold boundary, not only the existing-change boundary.
- **Automated Evidence 4:** Ready after TR-1. The task ledger will schedule the named check.
- **Automated Evidence 5:** Ready after RF-2. The real Paseo-hosted initiation must show Local on its default branch and the change stopped before its first protected write, including the pre-scaffold boundary.
- **Human Acceptance 1:** Ready. No acceptance is inferred here; the owner-visible observation remains future evidence.
- **Method:** existing pure-decision fixtures and the existing integration fixtures over the real preflight utility remain the cheapest faithful methods; one bounded real-use observation remains justified because the delivering change proved only the command's effects. No new apparatus is warranted.

## External-advisory source preservation decision

The normal owning records preserve the packet's useful source reasoning, so no separate packet file is retained. This record keeps each material finding, its evidence basis and local verification, the affected surfaces, the correction direction, the owner decision, and the minimum-sufficiency, archive-applicability, evidence, and limitation conclusions, plus the identified transport and authority boundaries. The packet remains advisory and grants no lifecycle, mutation, stability, acceptance, or implementation authority. Its locator is the owner-supplied inbound packet bound to checkpoint `1d3235d9…`; it is not independently locatable outside this record. The owner-facing Stage 2 assessment was rewritten through the same-context rewrite before presentation; reconciliation is not reproduced in the plan artifacts.

## Result

The plan at `1d3235d9…` is not stable. `RF-2`, `RF-3`, and `TR-1` are accepted as one blocking correction batch, and `RF-1` exposes one unresolved protected-meaning question. One exact owner decision and confirmation remains before Change Update. No implementation, acceptance, completion, archive, publication, or roadmap effect is authorized by this review.
