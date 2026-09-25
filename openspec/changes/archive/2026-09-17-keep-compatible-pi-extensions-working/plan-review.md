## Plan Review Preflight

- **Entry provenance:** Automatic handoff from Change Initiate after its `initiate:` plan checkpoint.
- **Target:** Complete spec-driven plan for `keep-compatible-pi-extensions-working`.
- **Roadmap relationship:** Standalone, change-driven. The active `deterministic-governance-action-packets` roadmap is unrelated and explicitly excluded by the owner assignment; this review creates no roadmap effect.
- **Immutable run base:** `cd25161674b7541bf38c50a7c3c952388273947f`.
- **Working plan checkpoint (corrected at Stage 2):** `31ccdbc2ca3d8a0f2ca46d1250569b4fffadf795` (parent `cd25161674b7541bf38c50a7c3c952388273947f`), tree `562ae60b7c04b3905483315752acad4b114c7c55`. The earlier `0e4371cd` (tree `b9ddfd9f904f2c90b1bd6f2e8c875a1b9ecf686d`) was a superseded local draft of the same initiate run and is not the review target.
- **Prior plan-review baseline:** None. This is the first review of the new plan.
- **Bound branch and workspace:** `change/keep-compatible-pi-extensions-working` in `/home/ubuntu/Dev/openspec-governance-kit` at the working checkpoint; clean at entry. Corrected at Stage 2: the branch is published — `origin/change/keep-compatible-pi-extensions-working` resolves to `31ccdbc2…`. Because the review target is published, it cannot be amended safely; an authorized correction must be consolidated into one explicitly linked successor that preserves `31ccdbc2…`.
- **Changed paths:** `.openspec.yaml`, `proposal.md`, `design.md`, `tasks.md`, and full-path deltas for `openspec-runtime-integration`, `distribution-boundary`, and `release-readiness`, all under the change root.
- **Direct effects:** Plan reinterprets the Pi compatibility tag as the compatibility-generation floor; keeps the recommended extension in `installSpec`; separates readiness from recommendation in the read-only preflight; adds a compatible-older-extensions-ready outcome; reports an extension newer than the recommendation as indeterminate; and changes release binding to require matching compatibility identity plus candidate-recommended identity.
- **Preserved claims:** The existing runtime equality guard stays fail-closed; every other compatibility-bearing protocol field (schema, contract revision, plugin source, provider, profiles), the canonical package source, the `openai-codex` provider, supported Stage 1 model/reasoning sets, web bounds, result-scoped reads, isolated-session containment, timeout and cleanup, the narrow plugin boundary, and the absence of user-global package mutation remain unchanged.
- **Invalidated claims:** The assumptions that `plugin.tag`/`PLUGIN_TAG` equal the current extension release, that a version difference implies incompatibility, and that changed Pi surfaces must bind the compatibility tag to the candidate release are replaced.
- **Evidence dependencies:** Accepted requirements in the three delta owners; the archived `qualify-pi-harness-compatibility`, `bind-pi-extension-upgrades-to-releases`, and `correct-pi-release-predecessor-binding` changes; current protocol, extension, preflight, and release-builder source; the released `v1.12.0` and canonical `v1.10.1` protocol/extension evidence; OpenSpec 1.8.0 status, show, and strict validation; and the advisory `make-release-preparation-self-contained` improvement (not adopted).
- **Overlap:** Planning writes are isolated in the new change root. Delivery will touch shared Pi source, the release builder, focused tests, and Pi documentation and must recheck active changes before execution; no present overlap invalidates this checkpoint.
- **Limitations and uncertainty:** The released-extension Human Acceptance environment may be unavailable; the plan preserves that limitation rather than building an apparatus. No Pi package, credential, trust, or other user-global state was inspected or mutated during planning. The repository publication policy remains the legacy `publish-on-reliance` value and needs a separate owner migration before any OSGK-issued remote action; no remote action is planned or claimed here.

## Complete-plan Readiness Result

**Result: ready.** OpenSpec 1.8.0 reports every schema-required artifact complete in the repository-local action context. The Documentation Plan appears once in `design.md`; the Evidence and Acceptance Plan appears once in `proposal.md` with sequential stable labels `Automated Evidence 1`–`4` and `Human Acceptance 1`. All CLI-tracked checkboxes are coherent delivery-only units and exclude review, Human Acceptance, completion, archive, and roadmap transitions.

Delta operations reconcile against three accepted requirement owners, and strict validation passes:

- `openspec-runtime-integration` / `Pi compatibility reports the exact user action` (MODIFIED): accepted scenarios `Compatible package is absent`, `Another package tag is installed`, `Exact package is installed`, and `Compatibility cannot be established` are all present; `Compatible older extension`, `Extension below compatibility floor`, and `Extension newer than known recommendation` are added.
- `distribution-boundary` / `Pi review support remains one separately installed narrow plugin` (MODIFIED): accepted scenarios `Compatible Pi plugin is already installed` and `Pi plugin is absent or incompatible` are present; `Compatible older Pi extension is installed`, `Recommended extension is installed`, and `Extension belongs to incompatible generation` are added.
- `release-readiness` / `Releases bind changed Pi surfaces to the candidate tag` (RENAMED to `changed Pi surfaces bind compatibility and recommended release consistently`, then MODIFIED): accepted scenarios `Extension changes under a stale pin`, `Changed Pi surfaces agree on the candidate`, and `Release has no Pi-owned delta` are present; `Compatibility identities disagree`, `Recommended extension identity is stale`, and `Breaking Pi compatibility` are added.

`git diff --check` passes. The proposal records the confirmed owner outcome, boundaries, evidence, acceptance, and exact planning authority.

## Coverage and Rigor

- **Coverage: New.** No prior independently reviewed plan checkpoint exists.
- **Scope:** Bounded to one coherent Pi compatibility-semantics correction and its direct preflight, release-binding, and documentation consumers.
- **Risk:** Changing compatibility and release-binding semantics could wrongly admit an incompatible extension or wrongly reject a compatible one. The plan keeps the runtime equality guard fail-closed and makes an actual incompatibility still stop.
- **Complexity:** Three accepted capability owners and four source surfaces, all small. No new field, registry, negotiation, service, or lifecycle step is proposed.
- **Uncertainty:** The `v1.12.0` floor is directly evidenced; the runtime acceptance of a corrected newer protocol and the preflight matrix remain planned tests.
- **Reversibility:** Planning and the correction are ordinary reversible Git changes; no external effect is planned.
- **Invalidated claims:** Extension-release equality as compatibility, and candidate equality as a release-binding requirement, are replaced; runtime fail-closed behavior and all user-global non-mutation rules are preserved.
- **Credible alternatives:** Add a `recommendedTag` field, build a compatibility registry, replace the equality guard with semver negotiation, or automate the Pi package update. The design explains why each is unnecessary, incomplete, or excluded.
- **Direct provability:** Existing focused Pi and release-bound tests can prove the classification matrix, the runtime acceptance/failure cases, and the binding predicate without new apparatus.
- **Rigor: Focused challenge.** The change has bounded compatibility and release risks, a few credible alternatives, and directly supported evidence, while exact safeguards make adversarial premise review unnecessary.
- **Stage 1 mode:** Isolated, read-only, because automatic Plan Review combines `new` coverage with Focused rigor.

## Isolated Stage 1 Configuration

The controlling plan contains no `Isolated Stage 1 reviewer` choice, and the owner direction selected no supported model/reasoning pair. Dispatch is stopped before packet freeze until the owner selects one of `gpt-5.6-luna`, `gpt-5.6-terra`, `gpt-5.6-sol`, or `gpt-6-astra` with `low`, `medium`, `high`, or `xhigh` reasoning. No default or producer configuration may be inferred.

## Frozen Review Inputs Pending Configuration

After a valid selection, the isolated reviewer packet will contain only root `AGENTS.md`; the Plan Review skill and required review, planning, research, boundary, documentation, evidence, operations, and profile standards; the exact plan artifacts at checkpoint `0e4371cd`; the three current accepted requirement owners; the predecessor Pi compatibility and release-binding archive records needed to assess the correction; the roadmap exclusion; this Preflight claim map; and current OpenSpec status, parsed-delta inventory, and strict-validation result. It will exclude the authoring conversation, unrelated roadmaps and changes, improvement packets not adopted by this plan, credentials, and repeated deterministic output.

## Stage 1 Source and Result

- **Stage 1 source:** Owner-operated external advisory agent under Operations' [external-advisory procedure](../../../../.openspec-kit/standards/operations-and-handoffs.md#reuse-owner-operated-external-advisory-work). No OSGK isolated reviewer was dispatched. The pre-freeze stop recorded above is superseded by the owner's external Stage 1 route, not by an owner model/reasoning selection.
- **Applicability check:** The returned packet names Plan Review Stage 1, this repository, this change, and inspected checkpoint `31ccdbc2…`. Git and `git ls-remote` confirm that checkpoint as local `HEAD` and as the published `origin/change/keep-compatible-pi-extensions-working` ref. The packet claims only read-only advisory work and records no repository or external mutation.
- **Local diagnostics repeated at Stage 2:** OpenSpec `1.8.0`; kit compatibility preflight `doctor --json` healthy; `status --change keep-compatible-pi-extensions-working --json` reports `isPlanningComplete: true`; `show --deltas-only` reports four delta operations across `distribution-boundary`, `openspec-runtime-integration`, and `release-readiness`; `validate --strict` passes; `git diff --check` passes.
- **Direct archive-applicability comparison:** every accepted scenario is present in the three `MODIFIED`/`RENAMED` deltas. The defect is not omission: two retained scenarios contradict the delta requirement text they sit under, and one evidence claim has a coverage gap. This is why strict validation passes while the plan is still not exact.
- **Supporting Stage 1 conclusions (no change requested):** the two-identity architecture (`plugin.tag`/`PLUGIN_TAG` as compatibility generation, `installSpec` as recommendation) passes the minimum-sufficiency challenge; no registry, new protocol field, negotiation, service, or lifecycle step is warranted; the Documentation Plan is proportionate; the Evidence and Acceptance Plan is well proportioned apart from `PI-PLAN-S1-003`; and the plan is tighter than recent OSGK first plans on scope and architecture discipline while weaker on inherited-delta reconciliation precision.
- **Limitation:** the external analysis did not execute Pi. Runtime conclusions rely on repository source, released-extension source, accepted specifications, and the plan's own planned tests. The real-use Human Acceptance remains future evidence, as the plan already states.

### PI-PLAN-S1-001: A retained preflight scenario contradicts the newer-than-known rule

- **Source:** Owner-operated external Plan Review Stage 1 at `31ccdbc2…`; reconfirmed locally against the delta and the accepted owner.
- **Claim:** The `openspec-runtime-integration` requirement correctly classifies extension `> recommended` as `indeterminate` with no downgrade, and adds a dedicated `Extension newer than known recommendation` scenario. The retained accepted scenario `Another package tag is installed` instead says any tag other than the recommended tag is `ready + upgrade` when at or above the floor, which includes a tag newer than the recommendation.
- **Consequence:** the retained scenario would make the preflight recommend an upgrade command that is actually a downgrade in exactly the case the requirement protects. The two statements cannot both be normative.
- **Affected surface:** `specs/openspec-runtime-integration/spec.md`, scenario `Another package tag is installed`; the corresponding delta-reconciliation claim in this record and in `proposal.md`.
- **Suggested remedy (bounded):** keep the accepted scenario title and make its branches explicit: `installed < floor` → `action-required + upgrade`; `floor ≤ installed < recommended` → `ready + upgrade`; `installed > recommended` → `indeterminate`, no downgrade instruction.

### PI-PLAN-S1-002: A retained release scenario forbids the plan's central valid case

- **Source:** Owner-operated external Plan Review Stage 1 at `31ccdbc2…`; reconfirmed locally.
- **Claim:** The revised `release-readiness` requirement states the compatibility tag need not equal the candidate release, and the `Changed Pi surfaces agree on the candidate` scenario passes when protocol and extension retain generation `v1.12.0` for candidate `v1.13.0`. The retained accepted scenario `Extension changes under a stale pin` instead fails any candidate that "retains a predecessor compatibility tag".
- **Consequence:** the retained scenario forbids the compatible successor release the plan exists to permit, and is the clearest remaining trace of the superseded identity model.
- **Affected surface:** `specs/release-readiness/spec.md`, scenario `Extension changes under a stale pin`; the associated archive-applicability and reconciliation claims.
- **Suggested remedy (bounded):** redefine "stale" around what is actually invalid — the protocol and extension compatibility tags disagree, or `installSpec` still names the predecessor rather than the candidate. Retaining the previous compatibility-generation tag must not fail. The dedicated scenarios `Compatibility identities disagree` and `Recommended extension identity is stale` already express these failure modes, so the retained scenario can be a concise combined case without new meaning.

### PI-PLAN-S1-003: The focused proof can miss the user-visible distinction

- **Source:** Owner-operated external Plan Review Stage 1 at `31ccdbc2…`; the renderer behavior was reconfirmed locally in `.openspec-kit/bin/pi-compatibility-preflight.mjs`.
- **Claim:** the requirement already mandates concise human-readable output, and the user outcome is a message meaning "your extension is compatible; a newer one is available" rather than "does not match the required version". The current renderer emits the same `Pi extension upgrade recommended. Installed package does not match required …` text for every upgrade recommendation, so a correct structured result could coexist with misleading human output.
- **Consequence:** `Automated Evidence 1` proves status, recommendation, and exact command but not that the human-readable output distinguishes advisory upgrade (`ready + upgrade`) from required upgrade (`action-required + upgrade`), or that `> recommended` gives no downgrade instruction.
- **Affected surfaces:** `proposal.md` Evidence and Acceptance Plan (`Automated Evidence 1`), `tasks.md` Section 6 wording, and the existing focused preflight cases in `tests/pi-isolated-review.test.mjs` (which already assert human-readable text patterns).
- **Suggested remedy (bounded):** add cases to the existing focused preflight tests — compatible older → human output says compatible/ready with an update available and must not call the newer extension required; below floor → may state upgrade required; newer-than-known → no downgrade instruction. No new test family or apparatus.

### PI-REVIEW-LOCAL-001: Review record carried a superseded checkpoint identity

- **Source:** Owner-operated external Plan Review Stage 1 at `31ccdbc2…`; reconfirmed locally.
- **Claim:** the Preflight record named working checkpoint `0e4371cd` and said the branch was unpublished. The actual review target is the published `31ccdbc2…`, whose parent is `cd251616…` and tree is `562ae60b…`; `0e4371cd` is a superseded draft, not an ancestor of the target.
- **Consequence:** the Stage 1 target was never ambiguous because the external handoff bound it to `31ccdbc2…`, but the durable review record misstated the checkpoint and publication facts.
- **Affected surface:** this review record only.
- **Treatment:** corrected above under Plan Review's record authority and checkpoint-preservation rules; no plan meaning changes.

## Stage 2 Assessment

Each item is assessed under Review and Response's complete impact procedure. The three plan items are accepted as blocking within-plan coherence corrections; `PI-REVIEW-LOCAL-001` is accepted and already handled as a local record correction.

### PI-PLAN-S1-001

- **Disposition:** Accept — blocking now.
- **Response class:** Plan correction (route `Change Update -> Plan Review`).
- **Reason:** the retained scenario directly contradicts the requirement text and the dedicated scenario it sits under, and would issue a downgrade instruction the design forbids. Correctness is required before the plan can be stable.
- **Protected meaning:** unchanged. The confirmed outcome already defines `> recommended` as indeterminate with no inferred compatibility and no downgrade; the correction makes the scenario state that, and changes no behavior, scope, architecture, or evidence method.
- **Authority:** the confirmed owner outcome covers the behavior. Because the correction rewrites normative scenario text inside an accepted delta owner, Stage 2 stops for one exact owner confirmation before `Change Update` (below).

### PI-PLAN-S1-002

- **Disposition:** Accept — blocking now.
- **Response class:** Plan correction (route `Change Update -> Plan Review`).
- **Reason:** the retained scenario forbids the compatible predecessor-generation release that the revised requirement and the `Changed Pi surfaces agree on the candidate` scenario explicitly permit. Leaving it makes the release gate self-contradictory.
- **Protected meaning:** unchanged. The revised requirement already states that the compatibility tag need not equal the candidate when the generation is unchanged; the correction aligns the scenario with that settled meaning and with the two dedicated failure scenarios.
- **Authority:** as above; included in the single requested owner confirmation.

### PI-PLAN-S1-003

- **Disposition:** Accept — blocking now.
- **Response class:** Plan correction (route `Change Update -> Plan Review`).
- **Reason:** the plan's central user outcome is a human-readable distinction, and the current evidence claim can pass while the rendered message remains misleading. The testing standard requires the cheapest faithful evidence for the actual claim.
- **Minimum-sufficiency note:** the remedy adds cases to an existing focused test family and an evidence expectation; it creates no new apparatus, owner, or requirement. The architecture and task shape are unchanged.
- **Protected meaning:** unchanged. The normative requirement already mandates concise human-readable output and the design table already defines the statuses; the correction adds proof coverage, not new behavior.
- **Authority:** as above; included in the single requested owner confirmation.

### PI-REVIEW-LOCAL-001

- **Disposition:** Accept — local correction, completed in this record.
- **Response class:** Local correction (Plan Review record authority).
- **Reason and treatment:** see above. No plan surface is affected; no owner decision is required.

### Minimum-sufficiency reconciliation

No objective, outcome, or plan-meaning change is selected, so the protected-planning reapplication gate is not triggered. The corrections make two inherited scenario blocks match the requirement text and add one focused proof case. The smallest complete result is still the two existing identities, the existing runtime equality guard, a finite preflight classification, a one-predicate release-binding change, extended existing tests, and corrected documentation. No registry, new protocol field, additional spec owner, negotiation, service, migration, or evidence regime is warranted.

### Owner decision required before correction

One exact decision remains: confirm this correction packet and authorize the sequence `Change Update -> Plan Review` for the three accepted plan corrections. The packet's exact scope is:

1. `specs/openspec-runtime-integration/spec.md` — repair `Another package tag is installed` (`PI-PLAN-S1-001`).
2. `specs/release-readiness/spec.md` — repair `Extension changes under a stale pin` (`PI-PLAN-S1-002`).
3. `proposal.md` Evidence and Acceptance Plan, `tasks.md` Section 6, and existing focused preflight cases in `tests/pi-isolated-review.test.mjs` — add the human-output distinction (`PI-PLAN-S1-003`).

Preserved without change: all three accepted requirement owners, the `installSpec`/compatibility-generation model, the runtime fail-closed equality guard, every user-global non-mutation rule, the standalone roadmap relationship, and the `proposal.md`, `design.md`, and `tasks.md` structure. `PI-REVIEW-LOCAL-001` needs no further action. After the corrections, only the affected delta and evidence surfaces need bounded re-review.

## External-Advisory Source Preservation Decision

The normal owning records preserve the packet's useful source reasoning, so no separate permanent packet is retained. This record keeps each material finding, its evidence basis, the suggested bounded remedy, affected surfaces, the minimum-sufficiency, documentation, evidence, and comparative conclusions, the confirmed limitation that Pi was not executed externally, and the correction route. The packet remains advisory and grants no lifecycle, mutation, stability, acceptance, or implementation authority. The producing Stage 2 assessment for the owner was rewritten through the same-context rewrite before presentation; reconciliation is not reproduced in the plan artifacts.

## Evidence and Acceptance Preview

- **Automated Evidence 1:** Ready. Focused existing preflight cases prove the full classification matrix and now the human-readable advisory-versus-required distinction from `PI-PLAN-S1-003`, including no downgrade instruction above the known recommendation.
- **Automated Evidence 2:** Ready. The existing Pi harness proves the corrected protocol accepts a same-generation extension while recommending a newer one and still fails closed on a different generation.
- **Automated Evidence 3:** Ready. The existing release-bundle test proves a candidate may retain the prior compatibility generation when the recommended install specification names the candidate, and that a mismatched generation or stale recommendation fails with `pi-release-binding-mismatch`.
- **Automated Evidence 4:** Ready. The focused existing safety tests remain applicable and unchanged.
- **Human Acceptance 1:** Ready. One real-use observation remains, with its released-extension-environment limitation preserved.

No acceptance is inferred here.

## Bounded Re-Review After Change Update

- **Entry:** Automatic return from owner-authorized Change Update, verified in the presiding context.
- **Externally reviewed predecessor:** `31ccdbc2ca3d8a0f2ca46d1250569b4fffadf795` (published; preserved unamended).
- **Consolidated successor work commit:** `1cbc3ccc3f8df11edb6c3c76f364e9058e7f3197` (parent `31ccdbc2…`), tree `c97ddfac953b614aad4f63cec8905a2bfefe010d`. This is the single successor required because the predecessor is published and unsafe to amend. Its unreferenced pre-finalization draft was `ffec5f9961dc91c07472ae92d8ab9f6b7aa8d0d9` (tree `cbbdab8748faa7f1d589bf645ef780ba5da912e3`), which differed only in this record and never carried a ref.
- **Coverage:** Bounded. The corrections touched only two retained delta scenarios, the `proposal.md` evidence plan, `tasks.md` Section 6, and this record. No new surface, owner, dependency, or risk was introduced.
- **Stage 1 mode:** Context-integrated verification in the presiding context; no isolated reviewer was dispatched. The human-entry rule and the bounded-correction rule both select context-integrated Stage 1.
- **Implemented finding labels:** `PI-PLAN-S1-001`, `PI-PLAN-S1-002`, `PI-PLAN-S1-003`, `PI-REVIEW-LOCAL-001`.
- **Changed paths:**
  - `specs/openspec-runtime-integration/spec.md` — scenario `Another package tag is installed` now states the three compatibility-generation branches explicitly and prints the exact command only where the requirement allows it.
  - `specs/release-readiness/spec.md` — scenario `Extension changes under a stale pin` now fails only on a compatibility-tag disagreement or a recommended install specification that still names the predecessor; retaining the prior generation is no longer a failure.
  - `proposal.md` — `Automated Evidence 1` now requires proof of the human-readable advisory-versus-required distinction.
  - `tasks.md` — new task `6.7` delivers that proof.
  - `plan-review.md` — corrected checkpoint/publication facts, Stage 1 source and findings, Stage 2 dispositions, external-advisory preservation decision, and this re-review.
- **Invalidated and preserved claims:** `PI-PLAN-S1-003` invalidated the earlier evidence wording only; it is replaced. Automated Evidence 2–4, Human Acceptance 1, the runtime fail-closed guard, all user-global non-mutation rules, the roadmap exclusion, and the architecture are preserved with their earlier support intact.
- **Archive applicability (re-run):** every accepted scenario in the three changed requirement owners remains present; the two corrections change scenario meaning without removing an accepted scenario, and the `release-readiness` `RENAMED` plus `MODIFIED` operation remains coherent. Strict validation agrees with the direct comparison.
- **`skip_specs`:** unchanged — no marker, because behavior changes and schema-reported deltas exist. Prior classification `NONE (omitted)`; new classification `NONE (omitted)`.
- **Validation:** fresh kit compatibility preflight passed (`@fission-ai/openspec@1.8.0`, doctor healthy) immediately before the Change Update mutation; `openspec status --change … --json` reports `isPlanningComplete: true`; `openspec validate … --strict` passes; the residual-contradiction search is clean; `git diff --check` passes.
- **Limitations:** Pi was not executed; runtime conclusions remain source- and specification-based. Human Acceptance 1 remains future evidence.

## Stability Decision

The plan is stable and Apply-ready. Findings `PI-PLAN-S1-001`, `PI-PLAN-S1-002`, and `PI-PLAN-S1-003` are resolved, and `PI-REVIEW-LOCAL-001` is resolved by the corrected record. The plan keeps the owner-confirmed outcome, the two-identity architecture, the fail-closed runtime guard, every user-global non-mutation rule, the standalone roadmap relationship, and all exclusions. The evidence plan now proves the user-visible distinction with existing test families only.

`31ccdbc2…` remains the externally reviewed predecessor and is preserved unamended. This review record finalizes into the single successor named above as the run's final checkpoint.

Plan stability grants no execution authority. A separate owner Direction is required to invoke `change-execute keep-compatible-pi-extensions-working`.
