## Plan Review Preflight

- **Entry provenance:** Automatic handoff from Change Initiate after its `initiate:` plan checkpoint.
- **Target:** Complete spec-driven plan for `keep-compatible-pi-extensions-working`.
- **Roadmap relationship:** Standalone, change-driven. The active `deterministic-governance-action-packets` roadmap is unrelated and explicitly excluded by the owner assignment; this review creates no roadmap effect.
- **Immutable run base:** `cd25161674b7541bf38c50a7c3c952388273947f`.
- **Working plan checkpoint:** `0e4371cd` (parent `cd25161674b7541bf38c50a7c3c952388273947f`), tree `b9ddfd9f904f2c90b1bd6f2e8c875a1b9ecf686d`.
- **Prior plan-review baseline:** None. This is the first review of the new plan.
- **Bound branch and workspace:** `change/keep-compatible-pi-extensions-working` in `/home/ubuntu/Dev/openspec-governance-kit` at the working checkpoint; clean at entry; branch unpublished and not contained in any remote-tracking branch.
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
