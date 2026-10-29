---
version: 1
kind: supplied
record: research
idea: optimize-harness-context-compaction
action: idea.intent
route: pursue now
date: 2026-10-29
session: c7fdc83c-ba4c-41b3-89bd-7d99cd7c8976
source: improvements/features/optimize-harness-context-compaction/improvement.md; improvements/features/optimize-harness-context-compaction/support-brief.md
purpose: Record the evidence that arrived with the idea, sanitized, with observed facts kept apart from inference, so later actions read it from the repository.
authority: none needed
base: aec8565bc23fb5c1481d67a0e50d875203da547a
summary: Supplied packet and brief support a contained experiment with native early compaction at a 150,000-token candidate; all savings figures are modelled hypotheses.
---

# Supplied research: harness context compaction

Both files are advisory. They grant no roadmap, change, experiment or
configuration authority. Their external sources were inspected by the
packet's author on 2026-09-21 (pi-blackhole on 2026-09-22) and were not fetched
again here.

## Answers

### Observed: documented upstream facts, as reported by the evidence

- OpenAI documents Codex and ChatGPT Work usage as token-sensitive: prompts,
  files, history, tool results and responses all use tokens, and model,
  context, reasoning, tools, retrieval and caching affect consumption. Message
  estimates per period are not fixed limits.
- GPT-5.6 Sol flexible rates are 100 credits per million input tokens, 10 per
  million cached-input tokens and 500 per million output tokens. The model has
  a 1.05-million-token context window, and API pricing applies a long-context
  multiplier above 272,000 input tokens.
- OpenAI publishes no formula mapping context size to included-plan
  deductions.
- Codex supports `model_auto_compact_token_limit` and
  `model_auto_compact_token_limit_scope` (`total` counts the full active
  context; `body_after_prefix` measures growth after the retained prefix).
  When unset, model defaults apply. A project-local `.codex/config.toml` is
  read in trusted projects.
- Pi compacts automatically when
  `contextTokens > contextWindow - reserveTokens`, with defaults of 16,384
  reserved tokens and 20,000 recent tokens kept. `reserveTokens` also
  influences the summary's output limit, capped by the model's maximum output
  tokens.
- Pi supports per-model `compaction.modelOverrides` in user or project
  settings, documented for this early-trigger case.
- Pi extensions expose `ctx.getContextUsage()`, `ctx.compact()` (not awaited,
  with completion and error callbacks) and compaction lifecycle events.
- pi-blackhole (upstream commit `4eabb7fe`) demonstrates about 143,000
  conversation tokens reduced to a 6,300-token summary. Its memory workers are
  enabled by default and can be disabled, and its documentation is
  inconsistent about its default session fallback.

### Observed in this repository at the base commit

- The archived `review-context-optimization`,
  `persistent-delegated-change-execute-sessions` and
  `establish-cross-agent-observability-and-provenance` packets exist under
  `improvements/archive/`.
- The `action-framework` and `owner-configured-models…` roadmaps the packet
  links to are not present; `roadmaps/` holds only `archive/`.
- `.openspec-kit/pi/package/extensions/`, which the brief says it inspected
  locally, is not present in this checkout, so its claims about the extension's
  compatible-project gate and Stage 1 `noExtensions: true` could not be
  confirmed here.
- No `.codex/` or `.pi/` project configuration exists.

### Inferred: the evidence's analysis and recommendation

- A sensitivity model (35,000 tokens after compaction, 10,000 growth per
  continuation, 4,000-token summary, mostly cache-readable history) places a
  knee near 150,000. Compared with a 250,000 trigger, it estimates about 25%
  less repeated-context and compaction cost when compaction input is
  cache-efficient and about 10% when it is fresh. Going down to 100,000 can do
  worse.
- Expected total effect (hypothesis): none for sessions below the threshold,
  about 5–15% lower consumption on many long mixed workloads, 10–25% where
  repeated context dominates, and roughly 5–20% more useful long-session work.
- Recommended route: native Codex keys and native Pi per-model overrides; the
  OSGK extension trigger only as fallback; no OSGK CLI or service; no required
  third-party extension.
- pi-blackhole is an optional later comparison at the same trigger with memory
  off. Its illustrative 10.8% reduction in repeated context is an assumption
  and must not be added to the ranges above.
- Proposed proof: threshold mechanics, a continuity canary, a comparison of
  summary quality, cross-platform setup, and three to five paired
  250,000-versus-150,000 runs. Keep, lower, raise or revert the threshold on
  measured results.

### Limits

- The credit rates are a proxy for cost, not proof of how included-plan
  allowances are counted.
- Every savings figure is modelled, not measured.
- Version-sensitive harness facts need reverification at research or planning.

## Supersedes

Nothing. This is the idea's first research entry.
