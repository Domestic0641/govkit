# Entry 1 · report · idea.intent · pursue now

entry: 1
kind: report
record: research
idea: optimize-harness-context-compaction
action: idea.intent
route: pursue now
date: 2026-10-29
session: 84fe3b10-50e4-4cbe-ba5b-c7dcba4ea22c
source: improvements/features/optimize-harness-context-compaction/improvement.md and support-brief.md at the base commit; local inspection of this checkout; the specs agent-action-runtime and toolkit-installation (OpenSpec CLI 1.8.0)
purpose: record the evidence that arrived with the idea, what it shows and what it does not, so research starts from it rather than from the conversation
authority: none needed
base: 8c8726d0c765428c074aef93467166d4de5a42af
summary: The supplied packet shows both harnesses expose native early-compaction settings and models a useful knee near 150,000 tokens; it does not show any measured saving, and some of its local and external facts could not be re-verified here.
kind: supplied

## Answers

### What was supplied
An advisory improvement packet and its support brief, preserved in the repository at `improvements/features/optimize-harness-context-compaction/` (both files present at the base commit). They were owner-supplied analysis consolidated into the packet; the packet says no separate verbatim source artifact was kept. The brief records external sources inspected on 2026-09-21 and local project evidence inspected on the same date.

### What the evidence shows (as reported by the packet, with its sources)
- Usage is token-sensitive. OpenAI's ChatGPT Work and Codex pricing page (https://learn.chatgpt.com/docs/pricing, accessed 2026-09-21 per the brief) lists GPT-5.6 Sol flexible rates of 100 input, 10 cached-input and 500 output credits per million tokens, and says message estimates are not fixed limits. External fact; it bounds flexible-credit billing only.
- GPT-5.6 Sol has a 1.05-million-token context window, and API pricing applies a long-context multiplier above 272,000 input tokens (https://developers.openai.com/api/docs/models/gpt-5.6-sol, accessed 2026-09-21). External fact for the API pricing surface.
- Codex documents `model_auto_compact_token_limit` with `model_auto_compact_token_limit_scope = "total"` and supports a project-local `.codex/config.toml` in trusted projects (https://learn.chatgpt.com/docs/config-file/config-sample, accessed 2026-09-21).
- Pi compacts automatically when `contextTokens > contextWindow - reserveTokens` (default reserve 16,384, recent tokens kept 20,000), and `reserveTokens` also bounds summary output (https://pi.dev/docs/latest/compaction, accessed 2026-09-21). The packet adds that Pi now supports per-model overrides (`compaction.modelOverrides`), with the output effect capped by the model's maximum output; that statement carries no access date.
- Pi exposes `ctx.getContextUsage()`, `ctx.compact()` and compaction lifecycle events to extensions (https://pi.dev/docs/latest/extensions, accessed 2026-09-21).
- A sensitivity model (35,000 tokens after compaction, 10,000 growth per continuation, 4,000-token summary) estimates that, relative to a 250,000 trigger, 150,000 reduces the repeated-context and compaction component by about 25% when compaction input is cache-efficient and about 10% when it is fresh, with diminishing or negative returns below that.
- An upstream pi-blackhole demonstration (README at commit 4eabb7fe49f9ef2006b7d192f888af5b93fe1261, inspected 2026-09-22) reduces about 143,000 conversation tokens to a 6,300-token summary.

### What it does not show
- No measured saving. The 5–15% and 10–25% total-consumption figures and the 5–20% more-work range are hypotheses; the sensitivity table is a decision model, not a forecast; the pi-blackhole figure is a demonstration on summarized material, not a net session saving or a saving over native compaction.
- No mapping from credits or tokens to included-plan allowance deductions; crossing 272,000 is not shown to double an allowance deduction.
- No proof that summaries preserve governed meaning, or that Governance state keeps qualifying under more frequent compaction.

### Observed here versus inferred
- Observed at the base commit: both packet files exist; there is no `.codex/` or `.pi/` directory at the repository root; the spec `agent-action-runtime` holds the requirement "Compaction does not by itself disqualify the current state" and names Pi through Paseo as the sole initial qualification target with no Codex parity matrix; the spec `toolkit-installation` requires installation to preserve unrelated `.pi/settings.json` content and to authorize no global, session or trust configuration changes.
- Not verifiable here: the packet's local claims about `.openspec-kit/pi/package/extensions/index.ts` (compatible-project gate, `openai-codex` provider, `noExtensions: true` for Stage 1 children) and its links to the action-framework and owner-configured-models roadmaps; this checkout contains neither `.openspec-kit/` nor those roadmaps.
- Inferred, not observed: that earlier compaction will exercise the runtime's compaction-qualification path more often (open question 3 in the intent).

### Confidence and limits
External facts are as of 2026-09-21 and version-sensitive; research should re-verify them (intent open question 1). No external source was re-fetched by this action.

Support files kept beside this report under `ideas/optimize-harness-context-compaction/evidence/`: none; the supplied files remain at their repository path.

## Supersedes
none
