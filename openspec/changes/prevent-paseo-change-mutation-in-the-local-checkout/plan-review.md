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

## Owner confirmation and Change Update admission

- **Confirmation:** the owner replied `Approve A`, confirming Option A — the gate's required evidence is the recomputed admitted placement — and the presented correction batch and `Change Update -> Plan Review` sequence.
- **Authority:** planning correction only, for the recorded changed and preserved meaning, affected planning surfaces, evidence dependencies, and return route. No implementation, acceptance, completion, archive, publication, or roadmap effect is authorized.
- **Admission:** canonical Paseo admission returned `admitted-here` for the review worktree, and a fresh kit compatibility preflight passed (`@fission-ai/openspec@1.8.0`, Doctor healthy) immediately before the correction mutation.
- **Disposition:** `RF-1` states the admitted-placement evidence basis and the authoritative identity source; `RF-2` extends the gate to the bootstrap boundary before the scaffold; `RF-3` grounds the probe contract in observed Paseo harness fields; `TR-1` schedules the promised `documentation-target-review` check.

## Change Update correction report

- **Changed paths:** `design.md` (D3 probe contract, D4 evidence basis and identity source, D5 bootstrap gate, Goals, Documentation Plan rows, Risks), `specs/openspec-runtime-integration/spec.md` (requirement body and scenario set), `specs/governed-work/spec.md` (probe requirement and one added scenario), `proposal.md` (What Changes, Impact, Evidence 2, 3, and 5, Human Acceptance 1, confirmed meaning, owner decision), `tasks.md` (2.1, 3.1, 5.2, 5.3, 6.1), and this record.
- **Invalidated and preserved claims:** the earlier “established through the canonical shared admission decision” wording and the “bootstrap requires no change-bound admission” clause are invalidated and replaced; the confirmed outcome, the Local refusal, the fail-safe probe, the admitted-placement evidence basis, every non-goal, the native routes, the tested baseline, and the standalone roadmap relationship are preserved with their support.
- **Same-context rewrite:** the materially revised planning passages were written through the same-context rewrite; the final text is presented in the artifacts and the reconciliation is not reproduced there.
- **Validation:** strict validation passes; `isPlanningComplete: true`; `git diff --check` passes. Archive applicability re-checked: all 13 accepted `governed-work` scenarios remain present verbatim and the three added scenarios remain; the two `ADDED` requirements have no accepted counterpart.
- **`skip_specs`:** unchanged — absent, because accepted behavior changes and schema-reported deltas exist (prior classification `absent`; new classification `absent`).
- **Successor:** the correction is applied in one `update:` commit linked to record checkpoint `8f89ecde`, preserving the published predecessor `1d3235d9`.
- **Limitations:** runtime behavior is still unexecuted; the probe fields were observed on one host and session only; Human Acceptance remains future evidence.

## Archive applicability and evidence preview

- **Delta applicability:** all 13 accepted `governed-work` scenarios are preserved verbatim after the correction, the three added scenarios remain, and the two `ADDED` requirements still have no accepted counterpart. Strict validation agrees.
- **Automated Evidence 1:** Ready. Existing decision-level cases can prove the Local current-match refusal and both correction states; unchanged by the correction.
- **Automated Evidence 2:** Ready. The probe contract now names the observed Paseo harness fields and their absence, mismatch, inheritance, and staleness handling; the cases prove the three outcomes and the no-side-effect and always-exit-`0` properties.
- **Automated Evidence 3:** Ready. It now covers the ordinary boundary, the mismatched or unavailable checkpoint, the exact correction, and both bootstrap outcomes before the scaffold.
- **Automated Evidence 4:** Ready. Task 5.3 now schedules `documentation-target-review` with the other promised checks.
- **Automated Evidence 5:** Ready. The real Paseo-hosted initiation must show Local on its default branch and an unplaced run stopped before its first protected change write, including before the scaffold.
- **Human Acceptance 1:** Ready. No acceptance is inferred here; the owner-visible observation remains future evidence.
- **Method:** existing pure-decision fixtures and the existing integration fixtures over the real preflight utility remain the cheapest faithful methods; one bounded real-use observation remains justified because the delivering change proved only the command's effects. No new apparatus is warranted.

## External-advisory source preservation decision

The normal owning records preserve the packet's useful source reasoning, so no separate packet file is retained. This record keeps each material finding, its evidence basis and local verification, the affected surfaces, the correction direction, the owner decision, and the minimum-sufficiency, archive-applicability, evidence, and limitation conclusions, plus the identified transport and authority boundaries. The packet remains advisory and grants no lifecycle, mutation, stability, acceptance, or implementation authority. Its locator is the owner-supplied inbound packet bound to checkpoint `1d3235d9…`; it is not independently locatable outside this record. The owner-facing Stage 2 assessment was rewritten through the same-context rewrite before presentation; reconciliation is not reproduced in the plan artifacts.

## Bounded re-review after Change Update

- **Entry:** automatic return from the owner-authorized correction batch, verified in the presiding context.
- **Coverage:** `bounded`. Every changed surface and direct effect is known; protected meaning stayed stable under the owner-approved Option A; earlier proof is reused except where the correction changed a requirement or evidence assumption.
- **Stage 1 mode:** context-integrated in the presiding context; no isolated reviewer was dispatched.
- **Implemented finding labels:** `RF-1`, `RF-2`, `RF-3`, and `TR-1`; `SC-1` unchanged.
- **Local verification of the corrected target:** strict validation passes; `status` reports `isPlanningComplete: true`; `show --deltas-only` reports `ADDED governed-work` (5 scenarios), `MODIFIED governed-work` (16 scenarios), and `ADDED openspec-runtime-integration` (9 scenarios); the direct archive-applicability comparison preserves all 13 accepted `governed-work` scenarios verbatim; `git diff --check` passes.
- **Newly exposed defects:** none found in the corrected surfaces. The correction changes requirement wording, design decisions, task and evidence wording, and this record only; no implementation, architecture, dependency, risk, or apparatus change was introduced.
- **Invalidated and preserved proof:** `Automated Evidence 2` and `Automated Evidence 3` wording is replaced with the grounded probe contract and the bootstrap boundary; `Automated Evidence 1` and `Automated Evidence 4` are preserved; `Automated Evidence 5` and `Human Acceptance 1` are reworded to include the pre-scaffold stop. No test group, fixture, or method was added or removed.
- **`skip_specs`:** unchanged — absent, because accepted behavior changes and schema-reported delta artifacts exist (prior and new classification `absent`).
- **Limitations:** runtime behavior remains unexecuted; the probe fields were observed on one host and session, and the bounded real-use observation must confirm the supported journey; Human Acceptance remains future evidence.

## Stability decision

The plan is stable and Apply-ready. `RF-1`, `RF-2`, `RF-3`, and `TR-1` are resolved; `SC-1` was recorded as no change under the owner-approved trigger. The confirmed outcome, the Local refusal, the fail-safe probe, the admitted-placement evidence basis confirmed by the owner, every non-goal, the standalone roadmap relationship, and the bounded proof shape are preserved. The published predecessor `1d3235d9…` remains unamended, and this review record finalizes into the linked `update:` successor named above.

Plan stability grants no execution authority. A separate owner Direction is required to invoke `change-execute prevent-paseo-change-mutation-in-the-local-checkout`.

## Post-delivery scope expansion: native Windows evidence

- **Source and authority:** after the corrected delivery passed bounded Change Review at `d6eca118e60182d6fcdb876a476c1852538211dc`, the owner directed: “add [Windows testing] to the scope then pause before execution.” This authorizes planning correction and Plan Review only; no execution, acceptance, completion, archive, publication, or roadmap mutation.
- **Protected-meaning effect:** the existing Local-refusal and admitted-workspace behavior is unchanged. The correction adds one required native Windows proof obligation before Human Acceptance 1 and removes the prior exclusion of all Windows claims. The retained boundary is narrower: this change supports only the exact tested Paseo-hosted initiation workflow on native Windows, not general cross-platform behavior.
- **Minimum-sufficiency reconciliation:** Linux unit, integration, and real-use evidence cannot prove native Windows executable resolution, path handling, or the same pre-scaffold boundary on a Windows host. One bounded disposable Windows journey is the smallest faithful addition. A new fixture framework, general Windows compatibility matrix, or broader native-harness scope is not justified.
- **Changed planning paths:** `proposal.md` (scope, compatibility, Automated Evidence 5 and 6, Proof Method Gate, acceptance timing, confirmed boundaries), `design.md` (goals, non-goals, risks, Documentation Plan), `tasks.md` (unchecked tasks 5.4 and 6.3), and this review record. Delta specifications are unchanged because the required behavior was already platform-neutral; `skip_specs` remains absent.
- **Evidence and acceptance consequence:** Automated Evidence 1–5 remain applicable. Automated Evidence 6 must run on native Windows, not a Linux compatibility layer, and must record environment, launcher, structured results, Local/workspace state, scaffold placement, cleanup, and limitations. Missing access blocks acceptance rather than producing a skip. Human Acceptance 1 follows only after that evidence is independently reviewed.
- **Failure and recovery:** an unavailable qualifying Windows host blocks execution evidence and acceptance. A Windows-specific product failure returns to Change Review for disposition and, when needed, one bounded correction route; it is not normalized as an expected limitation.
- **Planning-text reconciliation:** the revised owner-facing passages lead with the required Windows result, distinguish the exact supported workflow from broader cross-platform support, and preserve the blocker and correction routes. Commands, evidence labels, identifiers, and historical review sections remain precise and unchanged where their original checkpoint meaning is required.
- **Roadmap:** no roadmap change. Broader cross-platform and native-harness behavior remains outside this standalone change.
- **Return route:** Change Update → bounded Plan Review, then stop before Change Execute as the owner directed.

## Bounded Plan Review of the Windows scope expansion

- **Entry and coverage:** automatic return from Change Update checkpoint `f7eca8721a11f52fa99d47d038fb7e1f3ff73637`, against the prior review-stable delivery `d6eca118e60182d6fcdb876a476c1852538211dc`. Coverage is `bounded`: the changed meaning is one native Windows proof obligation; behavior, specifications, architecture, and roadmap relationship are preserved. Focused, context-integrated Stage 1 inspected the changed proposal, design, task ledger, evidence and acceptance timing, overlap, and failure route.
- **Preflight:** branch and Paseo workspace identities match; the tree was clean; probe `paseo-active`; live review admission `admitted-here`; kit preflight `ready`; OpenSpec `1.8.0` reports all four artifacts done and `isPlanningComplete: true`; strict validation and `git diff --check` pass. The ledger has 16 tasks, 14 complete and two Windows-evidence tasks pending. Delta applicability is unchanged: all 13 accepted `governed-work` scenarios remain, with the same three additions.
- **`PR-WIN-1` — exact delivery binding for cross-machine proof:** Stage 1 found that Automated Evidence 6 said to copy the corrected payload but did not require the Windows observation to identify and verify the exact reviewed source checkpoint. A different or stale payload could therefore produce evidence that was not applicable to the reviewed delivery. Stage 2 accepts this as a blocking-now plan defect and routes one bounded correction: require a qualified same-named remote ref or verified commit-bound archive, record the source checkpoint and transfer, and verify the relevant Kit payload hashes on Windows. No publication is performed or authorized by this plan correction.
- **Protected meaning and minimum sufficiency:** the correction adds only evidence provenance required for truthful cross-machine proof. It does not change runtime behavior, add a fixture framework, broaden platform support, or add a second owner-visible acceptance action. Existing Linux evidence remains applicable.
- **Correction return:** Automated Evidence 6 and task 6.3 now carry the checkpoint and payload-verification requirement. Strict validation and `git diff --check` pass. No newly introduced defect was found in that bounded correction.
- **Stability and stop:** the corrected plan is stable and Apply-ready. Automated Evidence 6 is feasible and proportionate; unavailable native Windows access remains an explicit blocker, not a skip. Execution has no authority and must not begin until separately directed by the owner.

## Post-execution Windows defect correction

- **Entry provenance and authority:** Human. During authorized native-Windows evidence work, the owner supplied direct observations from sessions `01a0bb31-de25-7942-9800-2c735e6cf60f`, `01a0bb92-c3ef-7705-ad7e-bad96597ff37`, and `01a0bb93-5960-728c-8a19-3859864b48eb`; required all accepted remedies in this change; selected manual handoff for Codex and Pi on every platform; authorized Change Update through automatic Plan Review; and required a stop before execution. The owner explicitly waived Paseo admission for this plan-update-and-review sequence only. Admission is `waived`, not passed.
- **Target and baseline:** the complete plan at `0d8297b94219904d348cacbd52737cdaf90dcb0c`, preserving the prior independently reviewed Local-refusal and Windows-evidence meaning while correcting defects exposed before tasks 5.4 and 6.3 could pass.
- **Correction packet:** `WIN-1` through `WIN-7` in `findings.md`. Changed protected meaning: launcher selection, placement/inspection ordering, published-branch reconstruction, degraded-status interpretation, and workspace transfer. Preserved meaning: Local remains on the default branch; change mutation uses the exact qualified workspace; native mutation semantics, one-branch lineage, fail-safe gate, archive rules, roadmap relationship, and Human Acceptance remain unchanged.
- **Minimum sufficiency:** validated `PASEO_CLI` with `PATH` fallback is smaller and safer than installation-directory search or environment rewriting. Placement-before-inspection and exact published-ref reconstruction remove the bootstrap cycle without a registry. One manual handoff for both providers and all platforms is simpler than provider-specific launch, model preservation, predecessor retirement, or supervision machinery. A future automatic transfer is a separate reviewed outcome.
- **Affected paths:** `proposal.md`, `design.md`, `tasks.md`, `specs/governed-work/spec.md`, `specs/openspec-runtime-integration/spec.md`, `findings.md`, `evidence.md`, and this record. No implementation, accepted specification, roadmap, archive, or publication path changed.
- **Evidence consequence:** prior Linux delivery evidence remains historical and applicable to unchanged claims. Automated Evidence 6 is expanded and remains incomplete. Tasks 5.4 and 6.3 remain open; new tasks 8.1–10.2 describe implementation and proof. The current Windows observations establish the correction basis but are not post-fix proof.
- **OpenSpec preflight:** exact runtime `1.8.0` and `openspec.cmd` resolution passed. The combined preflight stopped only on the explicitly waived Paseo placement requirement because the producer session remained rooted in Local while operating on the verified correction worktree.

## Bounded Plan Review after the Windows defect correction

- **Coverage and mode:** `bounded`, human-entry, context-integrated Stage 1. All changed planning surfaces and direct effects are known. No isolated reviewer was dispatched.
- **Review assessment:** the corrected plan directly addresses all seven observations without hard-coded host paths, automatic provider launch, model-selection machinery, predecessor monitoring, new persistent state, or broader cross-platform claims. The requirements now make launcher provenance, placement ordering, exact lineage reconstruction, degraded-status semantics, and manual handoff observable. The task ledger separates implementation from post-fix Windows proof.
- **Documentation and owner readability:** the revised proposal leads with the practical behavior; D7–D10 explain why each remedy exists; requirements preserve machine-testable outcomes; the findings retain source sessions and limitations. The same-context rewrite simplified the owner-facing correction while preserving conditions, authority, identifiers, and stops.
- **Delta applicability:** the existing `MODIFIED governed-work` requirement remains the owner of workspace admission and handoff; its accepted scenarios remain present except where the previously planned automatic-transfer outcomes are deliberately replaced by the owner-approved manual-handoff behavior. The two `ADDED` requirements remain the correct owners for probe and preflight behavior. No `REMOVED` or `RENAMED` operation is required.
- **Validation:** OpenSpec `1.8.0` reports all artifacts complete and `isPlanningComplete: true`; strict validation passes; `openspec show --deltas-only` reports the expected three operations; `git diff --check` passes.
- **Limitations:** runtime implementation and post-fix Windows evidence have not run. The current session remains rooted in Local, and admission was waived only for this planning sequence. No Human Acceptance is inferred.
- **Stability decision:** stable and Apply-ready. `WIN-1` through `WIN-7` are fully represented in requirements, design, tasks, and proof. Stop before Change Execute as directed; execution requires separate authority.
