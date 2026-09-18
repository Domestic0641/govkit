# Plan Review

## Plan Review Preflight

- **Entry provenance:** Human. The owner personally reviewed the plan and
  reported "review passed", then explicitly requested a second in-context
  review followed by execution.
- **Target:** Complete spec-driven plan for
  `decouple-pi-web-access-from-session-model`.
- **Roadmap relationship:** Standalone, change-driven. The active
  `deterministic-governance-action-packets` roadmap is unrelated and unaffected;
  the owner approved the standalone route.
- **Immutable run base:** `965cde87eb5d7fe1172a8621ce69d0c6dac55782`.
- **Working plan checkpoint at entry:** `6dc4c27e32f01a255c34221737c39964bca0f9a9`
  (parent `965cde87…`), clean.
- **Bound branch and workspace:** `change/decouple-pi-web-access-from-session-model`
  in `/home/ubuntu/Dev/openspec-governance-kit`.
- **Prior plan-review baseline:** None; this is the first review of the plan.
  The owner's personal review is recorded as owner input at Stage 2.
- **Changed paths:** `.openspec.yaml`, `proposal.md`, `design.md`, `tasks.md`,
  and the full-path `governed-review` delta, all under the change root.
- **Direct effects:** The ordinary main-agent web tools resolve one supported
  `openai-codex` model and its credential independently of the session's
  selected provider and model; an unresolvable credential produces an
  actionable fail-closed error; the performing model is recorded in the tool
  result; one accepted `governed-review` scenario changes accordingly.
- **Preserved claims:** `openai-codex`-only search with no provider fallback or
  substitution; call, query, and excerpt budgets; per-agent-run state reset;
  citation allowlisting; untrusted-evidence labeling; the compatibility guard;
  isolated Stage 1 model qualification, dispatch, and failure behavior; and the
  absence of new configuration, protocol, compatibility-generation, or release
  identity.
- **Invalidated claims:** The assumption that a main-agent web request must
  bind to the session's current supported `openai-codex` model is replaced.
- **Evidence dependencies:** The accepted `governed-review` requirement and
  scenario set; the accepted `openspec-runtime-integration` provider
  qualification; pinned `pi-web-access@0.27.0` source; current extension
  source; the focused Pi test family; OpenSpec 1.8.0 status, show, and strict
  validation.
- **Overlap:** No active change modifies the Pi extension or the affected
  documentation. The `change/enforce-paseo-governed-workspaces` branch changes
  Paseo workspace admission and unrelated surfaces.
- **Limitations and uncertainty:** The Human Acceptance environment may not be
  reproducible before a later release installs the changed extension; the plan
  permits recording that limitation instead of building apparatus. The
  supported-model resolution order among the four qualified models was not
  fixed at planning time.

## Complete-plan Readiness Result

**Result: ready.** OpenSpec 1.8.0 reports all four schema-required artifacts
complete in the repository-local action context, `isPlanningComplete: true`.
The Documentation Plan appears once in `design.md`; the Evidence and Acceptance
Plan appears once in `proposal.md` with sequential stable labels `Automated
Evidence 1`–`3` and `Human Acceptance 1`. All CLI-tracked checkboxes are
coherent delivery-only units and exclude review, Human Acceptance, completion,
archive, and roadmap transitions.

The single delta operation reconciles against one accepted requirement owner:

- `governed-review` / `Isolated review roles use one harness-extensible profile
  interface` (MODIFIED): the direct comparison of the complete accepted
  requirement block (299 lines, 45 scenarios) with the delta (45 scenarios)
  differs in exactly one normative line — the "Main Pi agent receives
  sanctioned web tools" scenario. Every other accepted scenario is preserved
  verbatim; no scenario is omitted or reordered. Strict validation passes and
  `git diff --check` passes.

## Coverage and Rigor

- **Coverage: New.** No prior independently reviewed plan checkpoint exists.
- **Scope:** One coherent resolution change in the main-agent web path plus its
  focused tests, Pi package documentation, and one accepted scenario.
- **Risk:** Web access is security-adjacent. The plan keeps the Codex-only
  provider boundary, the single credential, the citation allowlist, the
  budgets, and the untrusted-evidence labeling, and adds no input-controlled
  selection.
- **Complexity:** One resolution order in one function, plus bounded test and
  documentation updates. No new configuration, dependency, registry, or
  lifecycle step.
- **Uncertainty:** Registry availability of each supported Codex model and the
  pre-release Human Acceptance environment remain runtime facts; both are
  handled by fail-closed behavior and recorded limitations.
- **Reversibility:** Source-only and fully reversible.
- **Invalidated claims:** Session-model binding for main-agent web access is
  replaced; all other accepted web behavior is preserved.
- **Credible alternatives:** Switching the user's session to a Codex model,
  using the upstream configured-provider search path, or testing only the
  session model for eligibility. The design explains why each is rejected as
  incomplete or outside the accepted provider contract.
- **Direct provability:** The existing focused Pi test family already simulates
  model registry, auth, and hosted search, so the new cases are directly
  provable without new apparatus.
- **Rigor: Focused challenge.** Bounded, reversible, one protected-meaning
  change, directly supported evidence, with credible alternatives already
  assessed and deferred by the owner.
- **Stage 1 mode:** Context-integrated, because entry is human and the owner
  asked for the second review in this context. No isolated reviewer was
  dispatched.

## Stage 1 Source and Result

- **Stage 1 source:** Context-integrated review by the presiding agent in this
  conversation, at owner request, against working checkpoint `6dc4c27e…`.
- **Checks performed:** current extension and `pi-web-access@0.27.0` source
  inspection (`searchWithCurrentModelOpenAI`, `resolveCurrentModelAuth`,
  `resolvePiAuth`, default provider list); direct accepted-requirement
  comparison; documentation surface inspection; focused test-harness
  inspection; contract coherence against the accepted provider-qualification
  requirement; and minimum-sufficiency challenge of the outcome and plan.
- **Supporting conclusions (no change requested):** The change keeps the
  `openai-codex`-only invocation and does not infer a provider from defaults or
  model names, so it stays within the accepted provider contract. The
  Documentation Plan covers the only documentation surface that states
  main-agent web behavior; the Stage 1 profile guidance remains accurate. The
  evidence plan is proportionate and the task ledger is coherent.

### PI-PLAN-S1-001: The focused test family encodes the superseded rejection

- **Source:** Context-integrated Stage 1 at `6dc4c27e…`.
- **Observation:** `tests/pi-isolated-review.test.mjs` currently asserts that a
  non-`openai-codex` session is rejected with `main-web-model-unavailable`.
  That expectation contradicts Automated Evidence 1.
- **Assessment:** Implementation-only. The plan's evidence case requires the
  new behavior; the old assertion must be replaced, not merely supplemented.
- **Disposition:** Accept as nonblocking implementation guidance. No plan
  change; protected meaning is unaffected.

### PI-PLAN-S1-002: Supported-model resolution order is not fixed

- **Source:** Context-integrated Stage 1 at `6dc4c27e…`.
- **Observation:** The design requires picking a supported Codex model when the
  session model is not one, but does not fix the order among the four.
- **Assessment:** Any supported Codex model satisfies the scenario; the choice
  affects only provenance and determinism.
- **Disposition:** Accept as nonblocking implementation guidance. Execute must
  choose deterministically and record the performing model in the result.

### PI-PLAN-S1-003: Pre-release Human Acceptance observability

- **Source:** Context-integrated Stage 1 at `6dc4c27e…`.
- **Observation:** The changed extension is not the installed released
  artifact, so the real-use acceptance may be unobservable until a later
  release.
- **Assessment:** The plan already permits recording the limitation. This is
  not a delivery defect.
- **Disposition:** Accept as a recorded limitation for Change Review.

## Stage 2 Assessment

- **Owner input:** The owner personally reviewed the plan and reported
  "review passed". This is recorded as owner review input and creates no
  additional implementation scope.
- **PI-PLAN-S1-001:** Accepted as implementation guidance. Execute replaces the
  superseded assertion and proves the new behavior.
- **PI-PLAN-S1-002:** Accepted as implementation guidance. Execute selects
  deterministically and records the performing model.
- **PI-PLAN-S1-003:** Accepted as a limitation. Change Review will record it if
  the environment is unavailable.
- **Minimum-sufficiency reconciliation:** The outcome baseline (resolve one
  supported Codex model and credential independently of the session) is the
  smallest complete result. Switching the user's session is not a repair; the
  configured-provider search path would violate the accepted no-fallback
  provider contract; an eligibility test on the session model does not restore
  the capability. No retained complexity lacks a current requirement, and no
  work is removed or routed.
- **Correction route:** None. No item changes protected plan meaning; no
  Change Update is required.

## Evidence and Acceptance Preview

- **Automated Evidence 1:** Pending execution. Focused test: non-Codex session
  with a qualified Codex credential succeeds, with citation scoping and the
  resolved Codex model recorded.
- **Automated Evidence 2:** Pending execution. Focused test: unresolvable
  Codex model or credential fails closed with an actionable error and no
  fallback.
- **Automated Evidence 3:** Pending execution. Focused checks: budgets, state
  reset, labeling, compatibility guard, and isolated-review qualification
  unchanged.
- **Human Acceptance 1:** Pending execution and later owner observation. If the
  released-extension environment is unavailable, the limitation is recorded
  rather than converted into a pass.

## Stability Decision

**Stable.** The plan is complete, Apply-ready, internally coherent, and
proportionate; the delta is exact; no blocking finding or correction remains.
Owner review is recorded, and the owner's instruction to execute supplies the
Change Execute authority for this change.

## Limitations

- The search model may differ from the session model; the tool result records
  the model that performed the search.
- The installed released extension keeps the current behavior until a later
  OSGK release is prepared and installed; this plan delivers source-level
  behavior only.
- The repository publication policy is `balanced`; this stage performed no
  remote action.
