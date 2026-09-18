# Evidence

Delivery evidence for `decouple-pi-web-access-from-session-model`. Human
Acceptance remains pending Change Review and is not claimed here.

## Automated Evidence 1: Main-agent web tools work without a Codex session model

- **Claim:** With the session on a non-`openai-codex` provider and a qualified
  Codex model and credential resolvable, bounded search and result-scoped read
  succeed, citation scoping holds, and the result records the Codex model that
  performed the search.
- **Method:** Focused test
  `tests/pi-isolated-review.test.mjs` — "Pi registers bounded main-agent web
  tools and isolated review". The harness simulates a session on
  `anthropic/claude`, a model registry exposing the four supported
  `openai-codex` models, and a valid Codex credential.
- **Command:** `node --test tests/pi-isolated-review.test.mjs`
- **Result:** Pass. `web_search` succeeds and records `gpt-5.6-luna`, the first
  supported model in the declared order; the following `web_read` succeeds for
  the URL returned by that search and rejects an uncited URL with
  `uncited-source`. A supported Codex session still binds to its own model
  (`gpt-5.6-sol`), preserving prior behavior.
- **Resolution order:** The supported model is chosen deterministically by the
  `STAGE_1_MODELS` declaration order, and the performing model is recorded in
  the tool result, resolving Plan Review item `PI-PLAN-S1-002`.

## Automated Evidence 2: Unavailable Codex search fails closed and actionably

- **Claim:** With no supported Codex model or no Codex credential, the tools
  fail with an explicit actionable error, admit no result, and use no other
  provider.
- **Method:** Focused tests in the same family: an empty Codex model registry
  and a null auth result.
- **Result:** Pass. The model case fails with
  `main-web-model-unavailable: no supported openai-codex model is available`;
  the credential case fails with
  `main-web-auth-unavailable: no openai-codex credential is available`. No
  fallback or substitution path exists in the extension.

## Automated Evidence 3: Existing bounds and the isolated-review contract are unchanged

- **Claim:** Web call/query/excerpt limits, per-agent-run state reset, citation
  allowlisting, untrusted-evidence labeling, the compatibility guard, and the
  isolated Stage 1 provider/model/reasoning qualification and failure behavior
  remain as accepted.
- **Method:** The focused Pi family exercises the budget and scoping paths,
  per-run reset, compatibility failure, the sixteen supported Stage 1 pairs,
  web-failure invalidation, timeout, cancellation, and cleanup. The
  release-bundle family checks the Pi identity binding surface.
- **Command:** `node --test tests/osgk-release-bundle.test.mjs tests/pi-isolated-review.test.mjs`
  (32 tests) and the fast tier via `./osgk-test` (exit 0).
- **Result:** Pass. No assertion for the superseded session-model rejection
  remains; Plan Review item `PI-PLAN-S1-001` is resolved in the focused test
  family.

## Human Acceptance 1: A real non-Codex Pi session gains working web research

- **Status:** Pending. Not yet independently observed; Change Review owns the
  acceptance request and the owner observation.
- **Required observation:** In a trusted Pi session on a non-`openai-codex`
  model in this repository, with `openai-codex` OAuth available, the ordinary
  main agent directly uses `web_search` and `web_read` and records source
  provenance.
- **Limitation:** The installed user-level extension remains the released
  `v1.12.0`, whose main-agent path retains the prior session-model
  restriction until a later OSGK release is prepared and installed. If that
  environment cannot be produced honestly before completion, the limitation is
  recorded and the check is not converted into a pass.

## Limitations

- The search model may differ from the session model; each result records the
  model that performed the search.
- This delivery changes source only. Users receive the behavior after a later
  OSGK release binds the changed Pi surface and they install it.
- No Pi package, credential, trust, or other user-global state was inspected or
  mutated during execution.

## Change Review Preflight and Stage 1

- **Entry provenance:** Human — the owner directed an in-context delivery
  review after inspecting the completed delivery.
- **Delivery checkpoint:** `40f439ea81c2c6ac9d9d4e0d20118473c4193aa9`, parent
  `d71fb9b23ca165255ef212876e4f91065b0fc5c8` (stable reviewed plan), branch
  `change/decouple-pi-web-access-from-session-model`, clean.
- **Coverage: New.** First delivery; no prior delivery-review baseline.
- **Rigor: Focused challenge.** Bounded, reversible delivery with one
  security-adjacent resolution change and directly provable evidence.
- **Stage 1 mode:** Context-integrated (human entry). No isolated reviewer was
  dispatched.
- **Checks performed:** direct delivery diff inspection; verification that
  plan-protected artifacts are unchanged by execution; SDK source inspection
  of `ModelRuntime.getModel`; re-run of the focused and related test families;
  fast-tier run; strict OpenSpec validation; status and task-ledger check;
  archive-applicability recheck; Documentation Plan conformity; and
  minimum-sufficiency review of the delivered implementation.
- **Stage 1 result:** No blocking defect. The delivered change is the smallest
  complete implementation of the approved plan, adds no configuration,
  dependency, or state, and changes no accepted behavior beyond the one
  reviewed scenario.
- **Review notes (nonblocking):**
  - `CR-REVIEW-NOTE-001`: `ModelRuntime.getModel(provider, id)` returns
    `undefined` for an unknown model rather than throwing (verified in the
    pinned SDK bundle), so the resolution loop is safe and the actionable
    model error is reachable.
  - `CR-REVIEW-NOTE-002`: Human Acceptance 1 may require a locally installed
    changed extension; the released `v1.12.0` package retains the prior
    behavior. The acceptance request records the safe alternatives.
- **Archive applicability:** the `governed-review` delta is unchanged since
  stable Plan Review; the direct comparison remains one changed scenario with
  all other accepted scenarios preserved; strict validation passes.
- **Evidence verification:** `node --test tests/osgk-release-bundle.test.mjs
  tests/pi-isolated-review.test.mjs` → 32 pass, 0 fail; `./osgk-test` → exit 0;
  `openspec validate --strict` passes; `openspec status` reports
  `isComplete: true`.
- **Outcome preservation:** the confirmed source-level outcome is delivered.
  The release dependency and the pending real-use acceptance remain recorded,
  not converted into passes.

## Change Review Stage 2

- **Assessment:** No item requires correction. The two review notes are
  nonblocking and are recorded as limitations and verification facts. No
  protected plan meaning changes, so no Change Update is required.
- **Acceptance readiness:** Ready to present Human Acceptance 1. Delivery is
  stable; completion requires the owner's explicit acceptance decision.

### Human Acceptance 1 request and result

- **Evidence:** Automated Evidence 1–3 passed; the source delivery and its
  focused tests are at `40f439ea`, amended by the delivery review record to
  `8a14fc6c`.
- **Requested observation or decision:** In a trusted Pi session on a
  non-`openai-codex` model in this repository, with `openai-codex` OAuth
  available, the ordinary main agent uses `web_search` and `web_read` and
  records source provenance.
- **Expected result:** `web_search` returns bounded provenance-bearing results;
  `web_read` admits only a URL returned by that run's search; the result
  records the resolved Codex model.
- **Result: Accepted by the owner on 2026-09-18.** The owner installed the
  local checkout package for one session and observed a live search and a
  result-scoped read. Verified against the local session record
  `2026-09-18T18-12-05-797Z_01a0b5b7…`: that session ran
  `openrouter / deepseek-v4.1-flash` (a non-`openai-codex` model) with the
  repaired extension installed at `8a14fc6c`, and its tool calls included
  `web_search` followed by `web_read`. The reported outcome included
  provenance-bearing public sources and a bounded read of one cited URL, with
  its evidence limits stated.
- **Limitation:** the observation covers one session and one search/read pair;
  the result is supported within those tested conditions.

## Change Complete

- **Archive transaction:** `openspec archive decouple-pi-web-access-from-session-model --json --yes`
  returned structured success with no warnings: `archivedAs:
  2026-09-18-decouple-pi-web-access-from-session-model`, `specsUpdated: true`,
  one modified requirement.
- **Accepted specification:** `openspec/specs/governed-review/spec.md` now
  carries the modified "Main Pi agent receives sanctioned web tools" scenario
  binding each request to one resolved supported `openai-codex` model,
  independent of the session's provider and model.
- **Archive-link inventory:** the active change contained no supported Markdown
  links or images, and no Markdown link outside the change referenced its
  active path; no archive-link rewrites were required.
- **Roadmap effect:** none. The change is standalone; no roadmap item, status,
  or pointer changed.
- **Validation:** `openspec validate --all --strict` reports 21 passed, 0
  failed.
- **Completion checkpoint:** the `complete:` commit on this branch is the
  completion descendant of accepted delivery `8a14fc6c`.
- **Integration and publication:** direct no-fast-forward integration into
  `main` under the recorded `balanced` repository policy; the exact merge,
  publication, and cleanup result is reported in the completion handoff.
