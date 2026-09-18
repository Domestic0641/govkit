## Why

The ordinary main Pi agent loses its bounded web tools whenever the chat
session itself does not run one of the allowlisted `openai-codex` models. In a
session on another provider, `web_search` and `web_read` fail with
`main-web-model-unavailable` even when a qualified `openai-codex` search
credential is present. The current gate confuses the chat model with the search
credential: web search runs through the Codex-auth OpenAI hosted-search path, so
the capability depends on that credential, not on the session's selected model.

## What Changes

- Resolve one supported `openai-codex` search model and its credential
  independently of the session's selected provider and model, and use it for
  the bounded main-agent `web_search` and result-scoped `web_read` tools.
- Preserve the existing Codex-only contract: no other search provider, no
  provider fallback or substitution, no new configuration surface, and no
  input that can select a provider, model, endpoint, credential, header, or
  direct URL.
- Fail with an explicit actionable error when no supported Codex model or
  credential is resolvable, instead of the current opaque model error.
- Record the model that actually performed each search in the tool result so
  provenance stays truthful.
- Update the accepted `governed-review` scenario that binds each request to the
  session's current supported model, so it binds to the resolved qualified
  Codex model instead.
- Update the Pi package README to describe availability by qualified Codex
  credential rather than by the session's model.
- Keep unchanged: web call/query/excerpt budgets, per-run state reset, citation
  allowlisting, untrusted-evidence labeling, the project compatibility guard,
  isolated Stage 1 reviewer model qualification and dispatch, the
  `openai-codex`-only provider contract, the compatibility preflight, and
  release identity binding.

Not in scope: supporting non-Codex search providers (for example Brave or Exa),
capability-based isolated-reviewer model selection, any release or Pi package
mutation, and any protocol tag change.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-review`: the requirement "Isolated review roles use one
  harness-extensible profile interface" changes the "Main Pi agent receives
  sanctioned web tools" scenario: each request binds to a resolved qualified
  `openai-codex` model rather than to the session's current model, so the
  ordinary main agent retains bounded web access when its chat session uses
  another provider but a qualified Codex credential exists.

## Impact

- `.openspec-kit/pi/package/extensions/index.ts` — main-agent web-tool
  resolution and error behavior.
- `tests/pi-isolated-review.test.mjs` — focused main-agent web evidence.
- `.openspec-kit/pi/package/README.md` — user-facing description.
- `openspec/specs/governed-review/spec.md` — one modified scenario.
- No dependency, protocol, compatibility-generation, or release-identity
  change. The installed released extension does not change; users receive the
  behavior only after a later OSGK release is prepared and they install it.

## Evidence and Acceptance Plan

### Automated Evidence 1: Main-agent web tools work without a Codex session model

With the session model on a non-`openai-codex` provider and a qualified
`openai-codex` model and credential resolvable, `web_search` returns bounded
provenance-bearing results and result-scoped `web_read` admits only a URL
returned by that run's search. The result records the Codex model that
performed the search.

### Automated Evidence 2: Unavailable Codex search fails closed and actionably

With no resolvable supported Codex model or credential, the main-agent web
tools fail with an explicit actionable error, admit no result, perform no
provider fallback or substitution, and leave unrelated governed work
unaffected.

### Automated Evidence 3: Existing bounds and the isolated-review contract are unchanged

Web call/query/excerpt limits, per-agent-run state reset, citation
allowlisting, untrusted-evidence labeling, the compatibility guard, and the
isolated Stage 1 provider/model/reasoning qualification and failure behavior
remain as accepted.

### Human Acceptance 1: A real non-Codex Pi session gains working web research

In a trusted Pi session on a non-`openai-codex` model in this repository, with
`openai-codex` OAuth available, the ordinary main agent directly uses
`web_search` and `web_read` and records source provenance. If the required
environment cannot be produced honestly, the limitation is recorded instead of
building artificial apparatus.

## Confirmed Outcome and Authority

The owner confirmed the standalone route and the recommended outcome: the
compatible ordinary main Pi agent can use bounded `web_search` and `web_read`
whenever the qualified `openai-codex` search credential is available,
regardless of the chat session's provider or model, while search still uses
only the Codex path. The owner explicitly deferred the alternatives of
non-Codex search providers and capability-based isolated-reviewer model
selection.

This is a standalone owner-directed change with no active roadmap relationship;
the `deterministic-governance-action-packets` roadmap and its Item 8 are
unaffected. Planning grants no implementation, release, tag, Pi package
mutation, push, merge, acceptance, or completion authority.

## Complete-plan Readiness Result

**Result: ready for Plan Review.** OpenSpec 1.8.0 reports the spec-driven
proposal, one full-path delta specification, design, and delivery-only task
ledger present under the repository-local action context. One Documentation
Plan is recorded in the design artifact and this Evidence and Acceptance Plan is
recorded once in the proposal.

The delta operation reconciles against one accepted requirement owner:

- `governed-review` / `Isolated review roles use one harness-extensible profile
  interface` (MODIFIED): the direct comparison of the complete accepted
  requirement block against the delta differs in exactly one line, the "Main Pi
  agent receives sanctioned web tools" scenario. Every other accepted scenario
  is preserved verbatim, no scenario is omitted, and strict validation passed
  with OpenSpec 1.8.0.

The task ledger contains four delivery-only groups: extension resolution,
focused tests, affected documentation, and validation. It contains no review,
Human Acceptance, completion, archive, or roadmap-transition work. All required
sections are in their canonical artifacts and the evidence labels are
sequential (`Automated Evidence 1`–`3`, `Human Acceptance 1`).
