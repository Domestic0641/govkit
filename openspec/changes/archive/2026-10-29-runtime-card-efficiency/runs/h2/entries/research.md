---
entry: 1
kind: report
record: research
idea: optimize-harness-context-compaction
action: idea.intent
route: pursue now
date: 2026-10-29
session: d2337bc3-39fd-4307-9900-1e21a20d7748
source: improvements/features/optimize-harness-context-compaction/improvement.md and support-brief.md, as committed at base
purpose: record the evidence that arrived with the idea, apart from the approved meaning
authority: none needed
base: 3a1a4b977631eae7fbcab7d9efe0be59c4d46fa6
summary: The supplied packet documents native compaction controls in Codex and Pi and a modelled case for a 150k trigger; it measures no savings, and its local claims are unverifiable in this checkout.
kind: supplied
---

## Answers
**What arrived, and its provenance.** An owner-supplied improvement packet and support brief, preserved in the repository at `improvements/features/optimize-harness-context-compaction/` at base 3a1a4b97. The brief says its external sources were inspected on 2026-09-21 and the `pi-blackhole` upstream on 2026-09-22 at commit `4eabb7fe49f9ef2006b7d192f888af5b93fe1261`. Those sources were not re-inspected for this report.

**What it shows (as reported by the packet, from official sources):**
- Codex documents `model_auto_compact_token_limit` with `model_auto_compact_token_limit_scope = "total"` in project `.codex/config.toml` for trusted projects.
- Pi compacts at `contextTokens > contextWindow - reserveTokens` (defaults: 16,384 reserved, 20,000 recent kept) and supports per-model `compaction.modelOverrides`. Its documentation uses an early trigger on a 1M-token model as the example. `reserveTokens` also bounds summary output, capped at the model's maximum output.
- Pi extensions can read context usage and trigger native compaction (`ctx.getContextUsage()`, `ctx.compact()`), which is the packet's fallback route.
- OpenAI documents token-sensitive Codex usage, with flexible rates of 100 input, 10 cached input and 500 output credits per million tokens for GPT-5.6 Sol. It reports a 1.05M-token window and a long-context price multiplier above 272,000 input tokens.

**Inferred, not observed:**
- An illustrative sensitivity model places a knee around a 150k trigger: about 25% lower repeated-context-plus-compaction cost against 250k when compaction input is cache-efficient, and about 10% when it is fresh.
- Total-session savings of 5–15% (mixed) or 10–25% (context-dominated) are the packet's hypotheses.

**What it does not show:**
- No measured saving in real sessions.
- No mapping from credits to included-plan allowance.
- No evidence that summaries keep governed state at the larger Pi reserve.
- No measured incremental benefit of `pi-blackhole` over native compaction. Its 95.6% figure is an upstream demonstration on summarized material only.

**Local applicability.**
- The packet's local claims are unverifiable at this base: the Pi extension at `.openspec-kit/pi/package/extensions/index.ts` with its compatible-project gate, `openai-codex` provider and Stage 1 `noExtensions: true`. This checkout has no `.openspec-kit/` and no `.pi/settings.json`, and the two roadmaps the packet links are not under `roadmaps/`.
- The accepted spec agent-action-runtime already requires that compaction alone not disqualify Governance state.
- The accepted spec toolkit-installation requires preserving unrelated `.pi/settings.json` content and no global configuration change.

**Confidence.** Moderate for the upstream configuration facts, which are version-sensitive and to be reverified. Low for savings magnitudes, which are modelled only.

Support files kept beside this report under `ideas/optimize-harness-context-compaction/evidence/`: none. The supplied material stays at its committed path above.

## Supersedes
none
