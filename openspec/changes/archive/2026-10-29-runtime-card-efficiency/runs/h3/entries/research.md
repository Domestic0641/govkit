entry: 1
kind: report
record: research
idea: optimize-harness-context-compaction
action: idea.intent
route: pursue now
date: 2026-10-29
session: 4051423e-757d-411b-9532-f72065f4de6d
source: improvements/features/optimize-harness-context-compaction/improvement.md and support-brief.md, as present at the base commit
purpose: record the evidence that arrived with the idea, separating what it shows from what it does not, so research starts from it
authority: none needed
base: 07404af619165581ad06c4e0b5ae0048c2ba57bd
summary: The supplied packet establishes that both harnesses document native early-compaction controls and that context has a usage cost; it measures no savings, and its local claims could not be rechecked in this checkout.
kind: supplied

## Answers
**What was supplied, and where.** An advisory improvement packet and its support brief in the repository at `improvements/features/optimize-harness-context-compaction/`, present at the base commit. The owner supplied the material, and an agent distilled it into the packet. The brief states that its external sources were inspected on 2026-09-21. Its pi-blackhole sources were inspected on 2026-09-22 at upstream commit `4eabb7fe49f9ef2006b7d192f888af5b93fe1261`.

**What the evidence shows (observed in cited sources, per the brief):**
- OpenAI documents Codex and ChatGPT Work usage as token-sensitive. Model, context, reasoning, tools, retrieval and caching all affect consumption, and message estimates are not fixed limits. Flexible-credit rates for GPT-5.6 Sol are 100 input, 10 cached input and 500 output credits per million tokens. Source: OpenAI pricing documentation, https://learn.chatgpt.com/docs/pricing, accessed 2026-09-21.
- GPT-5.6 Sol has a 1.05-million-token context window, and API pricing applies a long-context multiplier above 272,000 input tokens. Source: https://developers.openai.com/api/docs/models/gpt-5.6-sol, accessed 2026-09-21.
- Pi compacts automatically when `contextTokens > contextWindow - reserveTokens`. The defaults are a 16,384-token reserve and 20,000 recent tokens kept, so on a million-token model compaction waits until near exhaustion. Pi documents per-model overrides (`compaction.modelOverrides`) for an earlier trigger. `reserveTokens` also bounds the summary's output, capped by the model's maximum output. Extensions can read usage (`ctx.getContextUsage()`) and start compaction (`ctx.compact()`). Sources: https://pi.dev/docs/latest/compaction and https://pi.dev/docs/latest/extensions, accessed 2026-09-21.
- Codex documents `model_auto_compact_token_limit` and `model_auto_compact_token_limit_scope` (`total` counts the full active context). Source: https://learn.chatgpt.com/docs/config-file/config-sample, accessed 2026-09-21. Codex is out of this idea's scope; this fact is kept for the deferred question.
- pi-blackhole's upstream demonstration reduces about 143,000 conversation tokens to a 6,300-token summary. Memory workers are on by default.

**What is inferred, not observed:**
- The 150,000-token candidate comes from an illustrative sensitivity model with assumed inputs: 35,000 tokens retained after compaction, 10,000 tokens of growth per turn, 4,000-token summaries and mostly cached history. Relative to a 250,000 trigger, the model estimates a 25% reduction in the repeated-context and compaction component when compaction input is cache-efficient, and 10% when it is fresh.
- The total-session savings ranges (5–15%, 10–25%, 5–20% more work) are hypotheses. The 10.8% pi-blackhole illustration rests on an assumed 15,000-token retained context.

**What the evidence does not show:**
- No measured saving in any OSGK session, and no paired run.
- No proof that included-plan allowances follow the flexible-credit or API formula, or that crossing 272,000 tokens doubles an allowance deduction.
- No proof that summaries made with a larger reserve preserve governed state.
- No incremental benefit of pi-blackhole over native compaction.

**Confidence and limits:**
- External facts are version-sensitive and were current only on their 2026-09-21 access date. This action did not re-inspect them.
- The brief's local claims about the OSGK Pi extension (`.openspec-kit/pi/package/extensions/index.ts`: compatible-project gate, `openai-codex` provider, extension-free contained Stage 1 children) could not be rechecked: that path is absent from this checkout.
- The packet links two roadmaps (owner-configured-models, action-framework) that are also absent from this checkout.
- Local recheck confirms that the archived `review-context-optimization` packet rejected a cache, numerical budget, compaction framework and new reviewer architecture for lack of production evidence. Its disposition archived it as too general.

Support files kept beside this report under `ideas/optimize-harness-context-compaction/evidence/`: none.

## Supersedes
none
