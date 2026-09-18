## Context

See `proposal.md` — Why. Two facts shape the approach.

First, the accepted contract already fixes the provider boundary: OSGK's Pi
support qualifies and invokes only `openai-codex` and never substitutes or
falls back to another provider (`openspec/specs/openspec-runtime-integration/spec.md`).
The web capability itself is the pinned upstream `pi-web-access@0.27.0`
current-model OpenAI search implementation, which resolves an
`openai-codex` credential and calls the official hosted-search endpoint.

Second, the current implementation binds that capability to the chat session.
`registerMainWebTools` in `.openspec-kit/pi/package/extensions/index.ts`
rejects any session whose provider is not `openai-codex` or whose model is not
one of the four supported reviewer models, then passes the session model to
`searchWithCurrentModelOpenAI`. On this machine `openai-codex` OAuth is
present alongside an OpenRouter session, and `web_search` still fails with
`main-web-model-unavailable`. The same upstream package can resolve the Codex
credential through the model registry without the session model.

## Goals / Non-Goals

**Goals:**

- Make the bounded main-agent web tools available whenever one supported
  `openai-codex` model and its credential are resolvable, regardless of the
  session's selected provider and model.
- Keep the Codex-only search path, every existing web bound, and truthful
  provenance of the model that performed each search.
- Fail closed with an explicit, actionable error when the qualified Codex
  model or credential is unavailable.

**Non-Goals:**

- Non-Codex search providers, provider fallback, or substitution.
- Capability-based or widened isolated-reviewer model selection.
- Any new configuration surface, dependency, protocol value, compatibility
  generation, or release identity change.

## Decisions

### 1. Resolve the search model independently of the session model

The main agent uses this order: keep the session model when it is already one
of the supported `openai-codex` models, so Codex sessions keep today's
binding; otherwise pick a supported `openai-codex` model from the model
registry and check the `openai-codex` credential once. Either way, call the
pinned `searchWithCurrentModelOpenAI` with the chosen model and the registry
context. The search still uses exactly one Codex credential and one official
endpoint; only the choice of model no longer depends on the chat session.

Alternative considered: keep requiring the user to switch the session to a
Codex model. Rejected — it defeats the owner's outcome and the capability does
not depend on the session model.

Alternative considered: test the session model with the upstream
`isCurrentModelHostedSearchEligible` helper. Rejected as insufficient — it
still inspects only the session model.

### 2. Keep the qualification boundary at the provider, not the session

Replace the session provider/model rejection with a check that a supported
Codex model and credential are resolvable. Do not use upstream
`searchWithOpenAI` or its configured provider list, because that path can
resolve providers outside the qualified `openai-codex` contract.

### 3. Fail closed with an actionable error

When no supported Codex model or credential resolves, throw a distinct error
that names the missing `openai-codex` credential, admit no result, and perform
no fallback. Unrelated governed work continues unchanged.

### 4. Record the actual search model

The tool result records the resolved Codex model that performed the search, so
provenance remains truthful even when it differs from the session model.

### 5. Leave the isolated review path unchanged

Isolated Stage 1 dispatch, its exact supported model and reasoning
qualification, its separate web context, and its failure behavior are
untouched. Only the ordinary main-agent resolution changes.

## Risks / Trade-offs

- [A reader could be confused when the recorded search model differs from the
  session model] → The result records the model that performed the search, and
  the documentation states availability by credential, not by session model.
- [A user session on another provider may expect web to always work] → When
  Codex auth is absent, the tool returns an explicit actionable error rather
  than an opaque model error.
- [Security posture could widen] → No new inputs; the same endpoint, the same
  single credential, the same citation allowlist, budgets, and untrusted
  labeling; no provider fallback.
- [The installed released extension keeps the old behavior until a later
  release] → Recorded as a delivery limitation; evidence covers source-level
  behavior and the release dependency stays with the release workflow.

## Migration Plan

No data, dependency, or configuration migration. Source-only behavior change
inside the existing compatibility generation; the next OSGK release binds the
changed Pi surface by its normal release procedure. Rollback is reverting the
extension change.

## Documentation Plan

Audience: Pi users, Kit maintainers.

- **Pi package entry point:** Update `.openspec-kit/pi/package/README.md` so
  the main-agent web description states availability through the qualified
  `openai-codex` model and credential rather than the chat session's model,
  while preserving the security model text.
- **Integration and profile guidance:** Inspect
  `.openspec-kit/docs/openspec-integration.md` and
  `.openspec-kit/standards/isolated-agent-profiles.md`; update only if they
  state session-model binding for the ordinary main agent. The Stage 1 web
  description remains accurate and unchanged.
- **Specification:** The `governed-review` delta in this change owns the
  changed scenario.
- **Proof:** Extend the existing focused Pi test family in
  `tests/pi-isolated-review.test.mjs`. No new testing guide is created because
  the family's purpose, risk, and trigger do not change.
