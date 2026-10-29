---
entry: 1
kind: report
record: research
idea: optimize-harness-context-compaction
action: idea.intent
route: pursue now
date: 2026-10-29
session: acc76199-8183-4d20-a55e-e186c690cf8a
source: improvements/features/optimize-harness-context-compaction/improvement.md and support-brief.md at base
purpose: Record the evidence that arrived with the idea, apart from its meaning, so research can use it
authority: none needed
base: cd12c4b72fdd2c3840e5eff202bd289da32de4cd
summary: The supplied packet documents a token-sensitive cost model and native Codex and Pi compaction controls, and models 150k as a candidate trigger; it measures no savings and its local references are absent from this checkout
kind: supplied
---

## Answers
**What arrived.** An advisory improvement packet and its support brief, preserved at `improvements/features/optimize-harness-context-compaction/` (packet status active). The owner supplied the original analysis; the packet incorporated it. External sources were inspected by the packet's author on 2026-09-21 (Pi `modelOverrides` added later; the owner direction "move things upstream" is dated 2026-10-28). Recorded here on 2026-10-29 at the base commit.

**What the evidence states (observed in the sources the packet cites; not reverified in this action):**
- OpenAI's ChatGPT Work and Codex pricing documentation (https://learn.chatgpt.com/docs/pricing) describes usage as token-sensitive and varying with model, context, reasoning, tools, retrieval and caching; GPT-5.6 Sol flexible rates of 100 input, 10 cached-input and 500 output credits per million tokens.
- The GPT-5.6 Sol model page (https://developers.openai.com/api/docs/models/gpt-5.6-sol) gives a 1.05-million-token context window and a long-context pricing multiplier above 272,000 input tokens.
- The Codex sample configuration (https://learn.chatgpt.com/docs/config-file/config-sample) documents `model_auto_compact_token_limit` and `model_auto_compact_token_limit_scope` (`total` counts the full active context), and project-local `.codex/config.toml` in trusted projects.
- Pi's compaction documentation (https://pi.dev/docs/latest/compaction) triggers at `contextTokens > contextWindow - reserveTokens`, defaults 16,384 reserve and 20,000 recent tokens, with `reserveTokens` also bounding summary output (capped at the model's maximum output); per-model `compaction.modelOverrides` are documented for early triggering. Pi's extension documentation (https://pi.dev/docs/latest/extensions) documents `ctx.getContextUsage()`, `ctx.compact()` and compaction lifecycle events.
- `pi-blackhole` upstream (commit `4eabb7fe49f9ef2006b7d192f888af5b93fe1261`, inspected 2026-09-22) demonstrates about 143,000 conversation tokens compressed to about 6,300; memory workers on by default.

**What is inferred, not observed:**
- A sensitivity model (35k post-compaction, 10k growth per turn, 4k summary, Sol-like rates) places a knee near 150,000 tokens: about 25% (cache-efficient) or 10% (fresh) lower repeated-context-plus-compaction cost against a 250,000 trigger. It is a decision model, not a forecast.
- Total-session savings of 5–15% (long mixed work) or 10–25% (repeated-context-dominated work) are hypotheses.

**What the evidence does not show:**
- No measured savings in real sessions, at any threshold, and no included-plan (Plus or Pro) allowance formula; credit rates are a proxy for flexible billing only.
- Nothing about continuity or summary quality at an earlier trigger, or with Pi's larger reserve.
- The upstream `pi-blackhole` figure is a demonstration on summarized material, not net session savings or savings over native compaction.
- The packet's local evidence (`.openspec-kit/pi/package/extensions/index.ts`, `.openspec-kit/distribution.txt`, the action-framework and owner-configured-models roadmaps) is not present in this checkout at the base commit, so its local applicability claims (compatible-project gate, `openai-codex` provider, Stage 1 `noExtensions: true`) are unconfirmed here.
- Version-sensitive harness facts date from 2026-09-21 and need reverifying against the supported versions.

Confidence: the upstream facts are as stated by the cited primary sources at their inspection date; the savings figures are low-confidence hypotheses.

Support files kept beside this report under `ideas/optimize-harness-context-compaction/evidence/`: none (the evidence stays readable in the preserved packet).

## Supersedes
none
