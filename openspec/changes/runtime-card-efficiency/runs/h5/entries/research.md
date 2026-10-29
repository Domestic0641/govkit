---
entry: 1
kind: report
record: research
idea: optimize-harness-context-compaction
action: idea.intent
route: pursue now
date: 2026-10-29
session: c04a6e99-afd3-4349-bfc4-6e2521f23bde
source: improvements/features/optimize-harness-context-compaction/improvement.md and support-brief.md, read at the base commit
purpose: record the evidence that arrived with the idea, kept apart from the approved intent, so research starts from what it does and does not show
authority: none needed
base: 8c8726d0c765428c074aef93467166d4de5a42af
summary: The supplied packet shows both harnesses expose native early-compaction settings and gives a modelled, unmeasured savings range; its local claims cannot be re-checked at this commit and its external facts date from September.
kind: supplied
---

## Answers

**What arrived.** An advisory improvement packet and its support brief, both in `improvements/features/optimize-harness-context-compaction/`, at the base commit. Per the packet, they consolidate an owner-supplied proposal and support brief. The external sources were inspected on 2026-09-21 (OpenAI pricing, GPT-5.6 Sol model page, Codex sample configuration, Pi compaction and extensions documentation) and 2026-09-22 (`pi-blackhole` README and configuration reference at upstream commit `4eabb7fe49f9ef2006b7d192f888af5b93fe1261`). Locators are kept in the support brief's Sources section.

**What it shows (as reported by the packet, from external documentation; not re-inspected here):**
- Codex and Pi usage is token-sensitive. Cached input is cheaper than fresh input but not free. The packet treats the published flexible-credit rates as an economic proxy, not as the included-plan formula.
- Codex documents `model_auto_compact_token_limit` with `model_auto_compact_token_limit_scope = "total"`, settable in a trusted project's `.codex/config.toml`.
- Pi compacts at `contextTokens > contextWindow - reserveTokens` (default reserve 16,384, i.e. near exhaustion on a ~1M window). It offers per-model overrides (`compaction.modelOverrides`) documented for early triggering. The reserve also bounds summary output, capped at the model's maximum output tokens.
- Pi's extension API (`ctx.getContextUsage()`, `ctx.compact()`, compaction lifecycle events) is an alternative trigger route.
- `pi-blackhole` demonstrates about 143k conversation tokens reduced to a 6.3k summary upstream. That is a demonstration, not a total-session or incremental saving over native compaction.

**Inferred, not observed:**
- The threshold sensitivity table (100k–250k triggers, a knee near 150k, a 10–25% reduction in the repeated-context component) is an illustrative decision model built on stated assumptions.
- The 5–15% and 10–25% total-consumption ranges are hypotheses.
- The 10.8% `pi-blackhole` figure is an illustration from an assumed retained size.
- None was measured.

**What it does not show:**
- Actual savings in OSGK sessions.
- That native summaries preserve governed distinctions.
- That the included-plan allowance follows the credit formula, or doubles above 272k input tokens.
- That the September facts still hold for current harness versions.

**Local applicability limits observed at this commit:**
- The packet's local evidence cites `.openspec-kit/pi/package/extensions/index.ts` (compatible-project gate, `openai-codex` provider, Stage 1 children built with `noExtensions: true`) and two roadmaps (owner-configured models; action framework). None of these paths exists in this checkout, so those claims are not re-verified here.
- Accepted specs that bear on the idea:
  - `toolkit-installation`: installation preserves unrelated `.pi/settings.json` content and authorizes no session or global configuration change.
  - `agent-action-runtime`: "Compaction does not by itself disqualify the current state".
  - `governed-work` and `change-execution`: sessions rebuild from records after compaction, with no memory subsystem.

**Internal inconsistency.** The packet recommends Pi's settings-only route, yet also specifies a governed-state compaction instruction. The settings route cannot supply that instruction; only the extension fallback can. This is carried to the intent as open question 2.

**Confidence.** High that the mechanisms existed as documented in September. Low for any savings magnitude. Unknown for current-version behaviour and summary fidelity.

Support files kept beside this report under `ideas/optimize-harness-context-compaction/evidence/`: none. The packet files remain at their existing paths and contain no credentials or personal data.

## Supersedes
none
