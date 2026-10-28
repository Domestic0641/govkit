entry: 1
kind: report
record: research
idea: optimize-harness-context-compaction
action: idea.intent
route: pursue now
date: 2026-10-28
session: c207c1c0-3460-4c7d-9268-bc02eea97b88
source: improvements/features/optimize-harness-context-compaction/improvement.md and support-brief.md, at base 4e092416
purpose: record the evidence that arrived with the idea, separating what it shows from what it does not
authority: none needed
base: 4e09241630c21ea497401112ea1979fa19fc4e60
summary: Supplied packet: documented native compaction settings exist in Codex and Pi and context has a token cost; the saving size, the 150k threshold and continuity under compaction are unproven hypotheses.
kind: supplied

## Answers

**Provenance.** The evidence is an owner-supplied improvement packet and its support brief, preserved in the repository at the paths in `source`. Their external sources were inspected by the packet's author on 2026-09-21 (OpenAI, Codex and Pi documentation) and 2026-09-22 (pi-blackhole at commit `4eabb7fe49f9ef2006b7d192f888af5b93fe1261`). Its local inspection dates from 2026-09-21. This action did not re-fetch the external sources.

**What it reports as observed (from the documentation it cites):**
- Codex and ChatGPT Work usage depends on tokens. Model, context, reasoning, tools, retrieval and caching affect it, and message estimates are not fixed limits. Source: https://learn.chatgpt.com/docs/pricing, accessed by the packet 2026-09-21.
- GPT-5.6 Sol flexible rates are 100 input, 10 cached-input and 500 output credits per million tokens. The context window is 1.05M tokens, and a long-context price multiplier applies above 272,000 input tokens. Source: https://developers.openai.com/api/docs/models/gpt-5.6-sol, accessed 2026-09-21.
- Codex has `model_auto_compact_token_limit` and `model_auto_compact_token_limit_scope` (`total` counts the full active context), and supports a project-local `.codex/config.toml` in trusted projects. Source: https://learn.chatgpt.com/docs/config-file/config-sample, accessed 2026-09-21.
- Pi compacts automatically when `contextTokens > contextWindow - reserveTokens` (defaults: 16,384 reserve, 20,000 recent tokens kept). The reserve also bounds the summary's output, capped at the model's maximum output. Per-model `compaction.modelOverrides` is documented for early triggering. Extensions expose `ctx.getContextUsage()`, `ctx.compact()` and compaction lifecycle events. Sources: https://pi.dev/docs/latest/compaction and https://pi.dev/docs/latest/extensions, accessed 2026-09-21.
- pi-blackhole's upstream demonstration compresses about 143,000 conversation tokens to a 6,300-token summary. Its memory workers are on by default, and its README and configuration reference disagree about the default fallback.

**What it infers (not observed):**
- An illustrative sensitivity model, based on assumed growth, post-compaction size and cache behaviour, places a useful knee near 150,000 tokens. It estimates about 25% (cache-efficient) or 10% (fresh compaction input) lower repeated-context and compaction cost than at 250,000.
- Hypothesised total-session effects: about 5–15% for long mixed work and 10–25% where repeated context dominates. These are planning ranges, not measurements.

**What it does not show:**
- Any measured total-session saving, or any effect on plan allowances (no published formula maps context to included-plan deductions).
- That native compaction preserves governed distinctions (pending against completed, proposed against authorized, and so on).
- That the larger Pi reserve keeps summary quality.
- That the documented settings behave the same in the harness versions OSGK supports today.
- Any saving from pi-blackhole over native compaction.

**Local limits at this commit.** The packet's local evidence (the Pi extension at `.openspec-kit/pi/package/extensions/index.ts`, the action-framework and owner-configured-models roadmaps) is absent from this checkout and could not be re-inspected. Its claims about the extension's compatible-project gate, provider and Stage 1 isolation are carried as reported, not verified.

**Confidence.** The external facts are documented but version-sensitive and about five weeks old; reverifying them is open question 1. All numbers about savings are hypotheses.

Support files kept beside this report under `ideas/optimize-harness-context-compaction/evidence/`: none. The packet files stay at their existing repository paths.

## Supersedes
none
