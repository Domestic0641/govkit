# Evidence

Execution record for `keep-compatible-pi-extensions-working`. Labels are the
stable IDs from the proposal's Evidence and Acceptance Plan. Independent review
and Human Acceptance remain pending; no acceptance is claimed here.

Execution base: `1cbc3ccc3f8df11edb6c3c76f364e9058e7f3197` (branch
`change/keep-compatible-pi-extensions-working`), clean at entry. OpenSpec
1.8.0 admission preflight passed before the first governed mutation
(`node .openspec-kit/bin/openspec-preflight.mjs --change
keep-compatible-pi-extensions-working`, `ok: true`, Doctor healthy).

## Automated Evidence 1: Compatibility classification separates readiness from recommendation

- **Claim:** The read-only Pi preflight reports status and recommendation
  separately across the whole compatibility range, and its human-readable
  output distinguishes a required upgrade from an advisory one.
- **Method:** `node --test tests/pi-isolated-review.test.mjs`. Two tests cover
  the claim:
  `Pi compatibility preflight reports one human-readable action without global
  mutation` (canonical protocol: absent, below-floor, exact-current,
  unavailable, broken Pi, unreadable, prefixed, malformed, duplicate) and
  `Pi compatibility preflight separates readiness from recommendation across
  the compatibility range` (synthetic protocol with floor `v1.12.0` and
  recommendation `v1.13.0`: below-floor `v1.11.0`, compatible-older `v1.12.0`,
  exact `v1.13.0`, newer-than-known `v1.14.0`).
- **Observed result:** 21 tests passed, 0 failed. The range test observed:
  below floor → `action-required` + `upgrade` with `pi install` printed and the
  text "upgrade required"; compatible older → `ready` + `upgrade` with the
  exact user-run command and no "required" wording; exact → `ready` + `none`
  with no instruction; newer than known → `indeterminate` with no
  `pi install` instruction.
- **Paths:** `.openspec-kit/bin/pi-compatibility-preflight.mjs`,
  `tests/pi-isolated-review.test.mjs`, `tests/osgk-updater.test.mjs` (shared
  renderer wording assertion updated to "upgrade required").
- **Limitation:** Classification is proven with controlled `pi` command output
  and synthetic protocol roots; it does not exercise a live Pi package list
  beyond the real observation below.

## Automated Evidence 2: The existing runtime guard accepts the compatible floor and rejects another generation

- **Claim:** The unchanged runtime equality guard accepts a compatibility-floor
  extension against a same-generation protocol that recommends a newer
  extension, and still fails closed for a different generation.
- **Method:** `node --test tests/pi-isolated-review.test.mjs`, tests
  `Pi accepts a same-generation protocol that recommends a newer extension and
  fails closed on another generation` and `Pi fails closed for a mixed or stale
  isolated-review protocol`. The harness calls the extension's
  `assertCompatibleProject` through `before_agent_start`.
- **Observed result:** A protocol with `plugin.tag` `v1.12.0` (equal to the
  compiled `PLUGIN_TAG`) and `installSpec` naming `@v1.13.0` appends progress
  guidance without error; a protocol with `plugin.tag` `v1.11.0` throws
  `incompatible-osgk-protocol`.
- **Paths:** `.openspec-kit/pi/package/extensions/index.ts`,
  `.openspec-kit/config/pi-isolated-review-protocol.json`,
  `tests/pi-isolated-review.test.mjs`.
- **Limitation:** The guard was exercised through the extension entry point,
  not by launching a live Pi child.

## Automated Evidence 3: Release binding separates compatibility identity from candidate identity

- **Claim:** A candidate may retain the prior compatibility generation when its
  recommended install specification names the candidate; a stale recommendation
  or a protocol/extension generation disagreement fails closed.
- **Method:** `node --test tests/osgk-release-bundle.test.mjs`, tests
  `release builder separates the compatibility generation from the candidate
  release` (bounded disposable canary repository, needed because the predicate
  reads committed blobs and tags) and `release builder enforces Pi surface
  identity only when that surface changed` (real `v1.10.0`/`v1.10.1` tags).
- **Observed result:** 11 tests passed, 0 failed. Candidate `v1.13.0` with
  generation `v1.12.0` and `installSpec @v1.13.0` returned `changed: true`; a
  candidate that still recommended `@v1.12.0` and a candidate whose protocol
  tag disagreed with the extension `PLUGIN_TAG` both threw
  `pi-release-binding-mismatch`.
- **Paths:** `scripts/osgk-release-bundle.mjs`,
  `tests/osgk-release-bundle.test.mjs`.
- **Limitation:** The canary repository is a minimal fixture; it proves the
  binding predicate, not full bundle construction for a real release.

## Automated Evidence 4: Existing safety boundaries are unchanged

- **Claim:** The correction preserves the canonical package source,
  `openai-codex` provider requirement, Stage 1 model/reasoning sets, web-call
  bounds, result-scoped reads, isolated-session containment, timeout and
  cancellation cleanup, and the absence of user-global package mutation.
- **Method:** The remaining `tests/pi-isolated-review.test.mjs` cases run
  unchanged: provider/tool/session/timeout fixes, selector matrix, bounded
  hosted search, uncited-source refusal, web-failure invalidation, timeout and
  cancellation cleanup, and malformed-output refusal.
- **Observed result:** All passed with the corrected protocol. No production
  code outside the compatibility tag, preflight classification and rendering,
  and release-binding predicate changed.
- **Paths:** `.openspec-kit/pi/package/extensions/index.ts` (tag constant only),
  `tests/pi-isolated-review.test.mjs`.
- **Limitation:** This is regression evidence for the named boundaries, not a
  live Pi runtime exercise.

## Supporting real-use observation

On this machine Pi 0.84.4 is installed with the canonical OSGK extension
`git:github.com/Domestic0641/openspec-governance-kit@v1.12.0`
(`pi list --no-approve`). Running the pre-fix code and protocol extracted from
the execution base against that installed package printed "Pi extension upgrade
recommended. Installed package does not match required v1.10.1. Run: pi install
git:github.com/Domestic0641/openspec-governance-kit@v1.10.1" and exited 1.
Running the corrected preflight against the same installed package printed "Pi
extension is current. No action required." and exited 0. This is a read-only
before/after observation of the reported failure; it is supporting evidence for
Automated Evidence 1, not a substitute for it.

## Human Acceptance 1: A newer Kit no longer blocks a compatible installed extension

- **Status:** Accepted by the owner on 2026-09-17, after independent review.
- **Required observation:** With a currently installed supported Pi extension
  and a newer Kit protocol in the same compatibility generation, one ordinary
  guarded Pi capability operates without failing merely because the Kit is
  newer; any upgrade advice is advisory.
- **Observed result:** In `/home/ubuntu/Dev/openspec-governance-kit` on branch
  `change/keep-compatible-pi-extensions-working` at `e75c0c78`, Pi `0.84.4`
  started with the installed canonical extension `@v1.12.0` and the corrected
  protocol compatibility generation `v1.12.0`. The extension's
  `before_agent_start` guard passed; the agent ran an ordinary turn and replied
  normally instead of raising `incompatible-osgk-protocol`, and reported the
  expected branch and checkpoint. The pre-fix state on `main` pins `v1.10.1`
  and would fail this same launch.
- **Environment note:** one model call was rejected by an OpenRouter provider
  guardrail (`404 … guardrail`); the session completed on another model. This
  is a provider-policy condition, not the OSGK compatibility failure under
  test.
- **Limit preserved:** only Pi `0.84.4` and the `v1.12.0` extension were
  observed; no Pi package was installed, updated, downgraded, or removed, and
  no credential, trust, or global Pi configuration changed.

## Delivery safety and external effects

- No Pi package was installed, upgraded, downgraded, removed, configured,
  authenticated, or trusted. Only read-only inspection (`pi --version`,
  `pi list --no-approve`, and the read-only preflight) ran against user-global
  Pi state.
- No credential, trust, provider, or other user-global state was read beyond
  the package list or changed.
- No release, tag, push, merge, or publication occurred.

## Broader check reuse

- Affected groups rerun: `pi-isolated-review`, `osgk-release-bundle`,
  `osgk-updater` (the shared preflight renderer's wording changed),
  `distribution-boundary`, and `documentation-target-review` (the last two
  because distributed payload and documentation changed).
  `improvement-organization`, `roadmap-organization`, and
  `governed-publication-policy` were rerun as the remaining cheap fast-tier
  files; 65 tests passed, 0 failed (51 in the first combined run, plus 14 in
  the `osgk-updater` group).
- Reused without rerun: the remaining integration groups
  (`governance-qualification`, `guidance-evaluation-harness`,
  `openspec-feature-policy`, `openspec-archive-transaction`,
  `openspec-preflight`) whose code basis, assumptions, and covered claims are
  unchanged by this correction. `openspec-preflight` was still exercised
  directly as the change admission check above.
- `openspec validate keep-compatible-pi-extensions-working --strict` passes;
  `git diff --check` passes.

## Same-context rewrite reconciliation

Each materially revised durable target was rewritten in the producing
conversation before it was treated as ready.

- `.openspec-kit/docs/install-or-upgrade.md` — simplified: the "required Pi and
  extension versions" sentence became an explicit five-outcome list that leads
  with the user's action.
- `.openspec-kit/docs/openspec-integration.md` — simplified: replaced "required
  by the compatible project protocol" with the compatibility-generation
  statement and one plain sentence about compatible-older extensions.
- `.openspec-kit/pi/package/README.md` — simplified: "recommends it" became
  "recommends installation or upgrade", with the generation rule stated once.
- `.openspec-kit/standards/isolated-agent-profiles.md` — simplified: "exact
  user-installed ... required by the compatible project protocol" became "in
  the project's compatibility generation"; "extension identity" became
  "extension outside the compatibility generation".
- `docs/release-readiness.md` — simplified: the single equality sentence became
  a two-item predicate plus the breaking-generation rule. No condition,
  permission, or stop was removed.

## Change Review Preflight

- **Entry provenance:** Automatic handoff from Change Execute after its one
  `execute:` working commit. No separate owner invocation.
- **Target:** Corrected completed delivery for
  `keep-compatible-pi-extensions-working` after the approved Change Review
  correction cycle.
- **Roadmap relationship:** Standalone, change-driven. The active
  `deterministic-governance-action-packets` roadmap is unrelated; delivery
  created no roadmap mutation.
- **Review baseline:** Stable Plan-Reviewed plan at
  `0c458ffec1430ab4a158e9a396fae6d42e022755` (the corrected plan; its
  predecessor is `1cbc3ccc3f8df11edb6c3c76f364e9058e7f3197`).
- **Delivery checkpoint:** the reviewed content delivery is
  `0fe6e92def761df671a4da9398a1e3b17fc53dec`; the corrected plan and review
  records are `0c458ffec1430ab4a158e9a396fae6d42e022755`; the final `execute:`
  working commit is that commit's child and its exact hash is reported in the
  governing handoff. The runtime and documentation content is unchanged from
  `0fe6e92…`; the correction changed only the delta scenario, Plan Review and
  review records, and the remediation record. The earlier
  `20b476d3a099d73ed54be65920618fe4183ae420` (tree
  `820d97ec66a1419be78a342c9af699199a0e3017`) was that run's pre-amend draft
  and is superseded.
- **Bound branch and workspace:**
  `change/keep-compatible-pi-extensions-working` in
  `/home/ubuntu/Dev/openspec-governance-kit`, clean at Preflight. `origin`
  resolves the branch to the earlier published delivery `0fe6e92…`; the
  corrected tip is the unpublished `execute:` HEAD child of `0c458ffe…`, so
  review records are amended into that safe `execute:` working commit.
- **Changed paths:** `.openspec-kit/config/pi-isolated-review-protocol.json`;
  `.openspec-kit/pi/package/extensions/index.ts`;
  `.openspec-kit/bin/pi-compatibility-preflight.mjs`;
  `scripts/osgk-release-bundle.mjs`; `tests/pi-isolated-review.test.mjs`;
  `tests/osgk-release-bundle.test.mjs`; `tests/osgk-updater.test.mjs`;
  `.openspec-kit/docs/install-or-upgrade.md`;
  `.openspec-kit/docs/openspec-integration.md`;
  `.openspec-kit/pi/package/README.md`;
  `.openspec-kit/standards/isolated-agent-profiles.md`;
  `docs/release-readiness.md`; and the change-root `tasks.md`, `evidence.md`,
  and `findings.md`.
- **Direct effects:** `plugin.tag` and compiled `PLUGIN_TAG` now name the
  compatibility generation `v1.12.0`, `installSpec` names the recommended
  `v1.12.0` release, the read-only preflight classifies the full range, and the
  release-binding predicate requires matching compatibility identity plus the
  candidate in the recommended install specification.
- **Preserved claims:** The fail-closed runtime equality guard; every other
  compatibility-bearing protocol field; provider, model, reasoning, web, read,
  isolation, timeout, and cleanup limits; the narrow separately-installed
  plugin boundary; and the absence of user-global package mutation.
- **Invalidated claims:** That `plugin.tag`/`PLUGIN_TAG` equal the current
  extension release; that a version difference implies incompatibility; and
  that changed Pi surfaces must bind the compatibility tag to the candidate.
- **Evidence dependencies:** The three delta owners; the plan checkpoint;
  current protocol, extension, preflight, and release-builder source; the
  released `v1.12.0` extension; and the recorded test results in this file.
- **Overlap:** No other active change exists. Delivery paths are isolated to
  the named surfaces; document and test paths are inspected and clean.
- **Coverage:** New — first delivery of a new change.
- **Provenance:** Automatic.
- **`skip_specs`:** No marker; schema-reported deltas exist and delivery
  changes accepted behavior, so the classification is consistent.
- **Archive applicability (re-run):** All accepted scenarios remain present in
  the three `MODIFIED`/`RENAMED` deltas: `openspec-runtime-integration`
  (absent, other-tag, exact, indeterminate), `distribution-boundary`
  (installed, absent/incompatible), and `release-readiness` (stale pin,
  candidate agreement, no Pi delta). Strict validation agrees with the direct
  comparison.
- **Diagnostics:** OpenSpec `1.8.0` admission preflight passed with Doctor
  healthy; `status --change … --json` reports planning complete; Apply
  instructions report `25/25` complete and `0` remaining; `validate --strict`
  passes; `git diff --check` passes.
- **Limitations and uncertainty:** Pi Stage 1 was not launched for the real-use
  Human Acceptance observation; the pre-fix/corrected preflight comparison is
  the closest safe real-use evidence. The Plan Review record's named successor
  hash differs from the actual reviewed-plan tip (findings.md,
  `EXEC-FINDING-001`). No acceptance is inferred.
- **Stage 1:** Owner-operated external advisory Stage 1 under Operations'
  external-advisory procedure; no internally isolated OSGK reviewer was
  dispatched. Preflight, coverage and rigor, Stage 2, records, corrections,
  acceptance, and checkpointing remain with this governing review.

## External Stage 1 source and result

- **Source:** Owner-operated external advisory agent under Operations'
  external-advisory procedure. The returned packet names Change Review Stage
  1, this repository, this change, and inspected checkpoint `0fe6e92…`. It
  claims read-only advisory work only and records no repository or user-scoped
  Pi mutation.
- **Applicability check:** `git rev-parse HEAD` and `git ls-remote origin`
  both resolve to `0fe6e92def761df671a4da9398a1e3b17fc53dec`, whose parent is
  the reviewed plan base `1cbc3ccc…`. The packet's core findings were
  independently reconfirmed against the delta, the accepted specification, the
  runtime source, and Git object data.
- **Source-preservation decision:** the owning records preserve each material
  finding, its evidence basis, the bounded remedy, affected surfaces, the
  minimum-sufficiency conclusion, and the limitation that Pi was not launched
  externally. The packet remains advisory and grants no lifecycle, mutation,
  stability, acceptance, or implementation authority.

## Local diagnostics and validation

- OpenSpec `1.8.0`; `status --change keep-compatible-pi-extensions-working
  --json` reports `isPlanningComplete: true` and `isComplete: true`.
- `instructions apply --change … --json` reports `25/25` complete, `0`
  remaining.
- `show --deltas-only` reports four delta operations across
  `distribution-boundary`, `openspec-runtime-integration`, and
  `release-readiness`.
- `validate --strict` passes; `git diff --check` passes.

## Change Review Stage 2 assessment

### CR-S1-001 — distribution-boundary delta weakens the fail-closed scenario

- **Disposition:** Accept — blocking now. **Response class:** plan correction.
- **Reason:** the delta's `Pi plugin is absent or incompatible` scenario says
  governed review "fails closed or recommends explicit installation", while
  the accepted requirement and the delta's own "fail-closed interface" text
  require that review fails closed. Archiving the delta as written would
  replace the accepted consequence. The runtime is not defective.
- **Route:** Change Update -> Plan Review -> Change Execute -> this Change
  Review.

### EXEC-FINDING-001 — plan-review record identity

- **Disposition:** Accept — record correction; no delivery-behavior defect.
  Confirmed: `plan-review.md` names `ffec5f99…` as the consolidated successor
  while the reviewed plan base is `1cbc3ccc…`; both are children of `31ccdbc2…`
  and their trees differ only in `plan-review.md`. `ffec5f99…` has no ref and
  is not on `origin`.
- **Route:** include the `plan-review.md` record correction in the Change
  Update correction packet.

### CR-RECORD-001 — Change Review Preflight recorded the superseded delivery draft

- **Disposition:** Accept — local correction under Change Review's record
  authority; corrected above.
- Confirmed: the delivery tip is `0fe6e92…` (parent `1cbc3ccc…`), and `origin`
  resolves the branch to `0fe6e92…`. `20b476d3…` was the pre-amend draft.

### CR-S1-NB-001 — stale Stage 1 model list

- **Disposition:** Defer — no change to this change. **Response class:** no
  change (nonblocking).
- `.openspec-kit/docs/openspec-integration.md` still says Pi Stage 1 accepts
  only "Luna/Terra/Sol", while the canonical profile standard supports Luna,
  Terra, Sol, and Astra (sixteen combinations). The text is pre-existing at the
  reviewed plan base and is outside this change's Pi-compatibility guidance
  scope; a one-line correction belongs to a separate documentation route and
  must not expand this change.

## Archive-applicability result

- `openspec-runtime-integration`: applicable; retained scenarios are present
  and the reviewed contradictions are corrected.
- `release-readiness`: applicable; a stale recommendation or generation
  disagreement fails without forbidding a compatible retained generation.
- `distribution-boundary`: archive-ready after the correction; the accepted
  fail-closed consequence is preserved alongside the explicit user-run
  instruction (`CR-S1-001` resolved).
- Strict validation passing does not substitute for this semantic comparison.

## Correction cycle result and acceptance readiness

The owner approved the two-item correction packet, and the sequence completed:

- **Change Update** — `0c458ffe…` restored the fail-closed consequence in the
  `Pi plugin is absent or incompatible` scenario and corrected the
  `plan-review.md` successor identity (resolving `CR-S1-001` and
  `EXEC-FINDING-001`).
- **Plan Review** — the corrected plan is stable and Apply-ready; the bounded
  re-review is recorded in `findings.md`.
- **Change Execute** — the `execute:` remediation commit (child of
  `0c458ffe…`) confirms the delivered implementation already satisfies the
  corrected scenario; the runtime source did not change and Automated Evidence
  1–4 remain valid with fresh confirmation runs.
- **Change Review (this entry)** — the corrected delivery is rechecked, and
  `CR-RECORD-001` is corrected in this file.

`CR-S1-001`, `EXEC-FINDING-001`, and `CR-RECORD-001` are resolved.
`CR-S1-NB-001` remains a deferred, nonblocking documentation observation
outside this change. No new defect was introduced, and no plan or delivery
meaning changed beyond the approved correction.

The delivery is **acceptance-ready and accepted**. The owner explicitly
accepted Human Acceptance 1 on 2026-09-17 after the guarded Pi observation on
the branch; acceptance is not inferred. `CR-S1-NB-001` remains a deferred,
nonblocking documentation observation outside this change. The change is ready
for Change Complete.

## Resolved review inputs

- The plan-review successor identity discrepancy is confirmed and dispositioned
  as `EXEC-FINDING-001`; its correction routes through the authorized Change
  Update packet. See `findings.md`.

## Plan-correction remediation

- **Entry:** Owner-approved sequence from Change Review Stage 2
  (`CR-S1-001`, `EXEC-FINDING-001`), after stable Plan Review of the corrected
  plan at `0c458ffe…`. No implementation task changed.
- **Corrected requirement:** the `distribution-boundary` scenario
  `Pi plugin is absent or incompatible` again requires governed review to fail
  closed and to provide the supported explicit user-run installation or update
  instruction.
- **Delivery check:** the delivered implementation already satisfies it.
  `.openspec-kit/pi/package/extensions/index.ts` registers the governed Pi tool
  only when the user-installed extension is present, and
  `assertCompatibleProject` throws `compatible-osgk-protocol-unavailable` when
  the protocol cannot be read and `incompatible-osgk-protocol` when the
  compatibility generation disagrees.
  `.openspec-kit/bin/pi-compatibility-preflight.mjs` reports the absent package
  as action-required with the exact user-run command. No runtime or preflight
  source changed for this correction.
- **Reused evidence:** Automated Evidence 1–4 keep their code basis,
  assumptions, and claims; the correction changed scenario wording only. Fresh
  confirmation runs: `node --test tests/pi-isolated-review.test.mjs` (21 passed,
  0 failed), `node --test tests/osgk-release-bundle.test.mjs` (11 passed, 0
  failed), `node --test tests/osgk-updater.test.mjs` (14 passed, 0 failed).
- **Validation:** `openspec validate keep-compatible-pi-extensions-working
  --strict` passes; `git diff --check` passes.
- **Safety:** no Pi package, credential, trust, or user-global state changed;
  no release, tag, push, or publication occurred.
- **Limitations:** Pi was not launched; Human Acceptance 1 remains pending.

## Change Complete result

- **Entry:** owner instruction "Update the policy to balanced. Complete." after
  explicit Human Acceptance 1.
- **Accepted checkpoint A:** `b2da11b5c13d8727c5f5dd9b5df074aec5ee76ee`.
- **Target T:** `main` at `cd25161674b7541bf38c50a7c3c952388273947f`.
- **Archive:** `openspec archive keep-compatible-pi-extensions-working --json
  --yes` succeeded on OpenSpec `1.8.0`; archived as
  `openspec/changes/archive/2026-09-17-keep-compatible-pi-extensions-working`
  (`specsUpdated: true`; totals added 0, modified 3, removed 0, renamed 1). A
  structured success with no warnings; the active change path no longer exists.
- **Accepted-spec sync:** the three deltas merged into
  `openspec/specs/distribution-boundary`,
  `openspec/specs/openspec-runtime-integration`, and
  `openspec/specs/release-readiness`; `openspec validate --all --strict` passes
  21/21.
- **Link inventory:** the archived `plan-review.md` relative link
  `../../../../.openspec-kit/standards/operations-and-handoffs.md` resolves from
  the archived location; the intra-change `design.md -> proposal.md` link moved
  with the change. No incoming references or executable dependencies pointed at
  the retired active-change path.
- **Roadmap effect:** none — standalone change.
- **Publication policy:** root `AGENTS.md` migrated from the legacy
  `publish-on-reliance` to `Policy: balanced` under the owner's instruction.
  The GitHub report returned `direct-eligible`, merge-commit compatible, no
  pull request required, `deleteBranchOnMerge: false`.
- **Completion checkpoint C:** this commit (child of A).
- **Integration M:** planned as a no-fast-forward merge of C into T with parents
  T then C; the verified result is reported in the governing handoff.
- **Safety:** no Pi package, credential, trust, or user-global state changed.
