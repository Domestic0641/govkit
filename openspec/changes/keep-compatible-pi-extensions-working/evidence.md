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

- **Status:** Pending. Requires independent review first.
- **Required observation:** With a currently installed supported Pi extension
  and a newer Kit protocol in the same compatibility generation, one ordinary
  guarded Pi capability operates without failing merely because the Kit is
  newer; any upgrade advice is advisory.
- **Limit preserved:** A live released-extension Pi capability run may be
  unavailable. The pre-fix and corrected preflight observations above are the
  closest safe real-use evidence collected here. If the released-extension
  environment remains unavailable, record that limitation rather than building
  an artificial apparatus.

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
- **Target:** Completed first delivery for `keep-compatible-pi-extensions-working`.
- **Roadmap relationship:** Standalone, change-driven. The active
  `deterministic-governance-action-packets` roadmap is unrelated; delivery
  created no roadmap mutation.
- **Review baseline:** Stable Plan-Reviewed plan at
  `1cbc3ccc3f8df11edb6c3c76f364e9058e7f3197`.
- **Delivery checkpoint:** `20b476d3a099d73ed54be65920618fe4183ae420`, tree
  `820d97ec66a1419be78a342c9af699199a0e3017`, parent
  `1cbc3ccc3f8df11edb6c3c76f364e9058e7f3197`.
- **Bound branch and workspace:**
  `change/keep-compatible-pi-extensions-working` in
  `/home/ubuntu/Dev/openspec-governance-kit`, clean at Preflight. `origin`
  currently resolves the branch to `31ccdbc2…`, so the delivery tip is
  unpublished and amendment-safe.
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
- **Stage 1:** Pending one owner decision—no isolated Stage 1 reviewer
  model/reasoning pair is recorded in the controlling plan or owner direction.
  Per the isolated-agent profile standard, dispatch is stopped before packet
  freeze until the owner selects one supported pair (or chooses another
  eligible Stage 1 route).

## Pending review inputs

- Plan Review record names `ffec5f9961dc91c07472ae92d8ab9f6b7aa8d0d9` as the
  consolidated successor while the actual reviewed-plan tip is
  `1cbc3ccc3f8df11edb6c3c76f364e9058e7f3197`; both are children of the
  externally reviewed `31ccdbc2…`, and the plan artifacts are identical apart
  from the review record itself. See `findings.md`.
