---
entry: 1
kind: report
record: research
idea: optimize-harness-context-compaction
action: idea.intent
route: pursue now
date: 2026-10-29
session: f8d576a4-2c74-4cf4-bd4b-8e59ff7b8fab
source: improvements/features/optimize-harness-context-compaction/improvement.md and support-brief.md, as they stand at base 8c8726d0
purpose: record the evidence that arrived with the idea, what it shows and what it does not, so idea.research starts from it
authority: none needed (evidence is not meaning)
base: 8c8726d0c765428c074aef93467166d4de5a42af
summary: Supplied packet shows that context costs usage and that Codex and Pi expose native early-compaction controls; the savings figures are a model, not measurements.
kind: supplied
---

## Answers

**What was supplied, and its provenance.** An advisory improvement packet and its support brief at `improvements/features/optimize-harness-context-compaction/`, present at base 8c8726d0. The owner supplied the initial analysis. The packet records external sources inspected on 2026-09-21, local OSGK inspection on 2026-09-21, an upstream `pi-blackhole` inspection on 2026-09-22 at a pinned commit, and an owner direction of 2026-10-28 ("move things upstream") that favours Pi's native settings over extension code. Nothing was re-fetched for this report.

**What it shows (observed in the cited sources, per the packet):**
- **Usage is token-sensitive.** OpenAI's ChatGPT Work and Codex pricing documentation says usage depends on context, model, reasoning, tools, retrieval and caching. Message estimates are not fixed limits. GPT-5.6 Sol's flexible rates are 100 credits per million input tokens, 10 per million cached-input tokens and 500 per million output tokens.
  - Source: <https://learn.chatgpt.com/docs/pricing>, accessed 2026-09-21.
- **Context window and pricing boundary.** GPT-5.6 Sol has a 1.05-million-token context window, and API pricing applies a long-context multiplier above 272,000 input tokens.
  - Source: <https://developers.openai.com/api/docs/models/gpt-5.6-sol>, accessed 2026-09-21.
- **Codex native control.** Codex documents `model_auto_compact_token_limit` and `model_auto_compact_token_limit_scope` (`total` counts the full active context) in project-local `.codex/config.toml` for trusted projects.
  - Source: <https://learn.chatgpt.com/docs/config-file/config-sample>, accessed 2026-09-21.
- **Pi native control.** Pi compacts when `contextTokens > contextWindow - reserveTokens`. The defaults are 16,384 reserved tokens and 20,000 recent tokens kept. `reserveTokens` also bounds summary output, capped by the model's maximum output. Per-model `compaction.modelOverrides` are documented for this early-trigger case. Extensions can read usage and trigger compaction (`ctx.getContextUsage()`, `ctx.compact()`), and compaction lifecycle events are available.
  - Sources: <https://pi.dev/docs/latest/compaction> and <https://pi.dev/docs/latest/extensions>, accessed 2026-09-21. The per-model override is reported as a later addition, without its own access date.
- **Local OSGK facts (inspected 2026-09-21 in another checkout).** The OSGK Pi extension gates on a compatible project, uses the `openai-codex` provider, and builds contained Stage 1 children with `noExtensions: true`.

**Inferred, not observed:**
- A sensitivity model, built on stated assumptions, places a useful threshold around 150,000. Compared with 250,000, it estimates about 25% (cache-efficient) or 10% (fresh) less in the repeated-context-plus-compaction component.
- Its total-session ranges (5–15%, 10–25%, 5–20% more work) are hypotheses.
- The `pi-blackhole` 95.6% compression is an upstream demonstration on one sample. It is not a session saving, and not a saving over native compaction.

**What it does not show:**
- any local measurement of usage, savings or continuity under an earlier threshold;
- how included-plan allowances are deducted;
- whether a large Pi reserve degrades summaries;
- the exact Codex version's precedence, trust or clamping behaviour;
- that the facts dated 2026-09-21 still hold.

**Applicability limit.** The cited OSGK Pi extension (`.openspec-kit/pi/package/extensions/index.ts`) and the action-framework and owner-configured-models roadmaps are absent from this checkout at base 8c8726d0. The local claims above therefore could not be rechecked here.

**Confidence.** High that the native controls existed as documented at the access dates. Low for any savings figure until paired runs are done. Open: intent questions 1–6.

**Sanitization.** The report contains no credentials, personal data or private paths.

Support files kept beside this report under `ideas/optimize-harness-context-compaction/evidence/`: none. The supplied packet stays at its own path.

## Supersedes
none
