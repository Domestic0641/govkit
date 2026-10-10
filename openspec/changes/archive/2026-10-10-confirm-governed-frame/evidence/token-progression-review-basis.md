# Token progression and external-review basis

The owner requested independent review of token progression, latest uncached-input growth, comparison validity and the smallest useful response. This records the evidence behind the conversational explanation; it is not an outbound advisory handoff or permission to run another test.

## Observed B progression

| Observation | Uncached input | Cache read | Output | Native total | Assistant attempts |
| --- | ---: | ---: | ---: | ---: | ---: |
| First completed original four-prompt pair, instruction-pair-v2 | 31,161 | 386,560 | 1,174 | 418,895 | 18 |
| First five-prompt pair, cgf-matched-five-v2 | 27,080 | 398,208 | 1,639 | 426,927 | 26 |
| cgf-matched-five-v3, two failed useful outcomes | 82,182 | 213,632 | 1,480 | 297,294 | 21 |
| cgf-matched-five-v5 | 54,445 | 163,840 | 1,041 | 219,326 | 16 |
| bounded-repair-live, five prompts plus steering | 44,440 | 114,944 | 1,046 | 160,430 | 14 |
| footer-parity-live, five prompts plus steering | 33,481 | 146,688 | 1,489 | 181,658 | 12 |
| aligned-historical-ab-v1 B, five prompts plus steering | 77,727 | 135,168 | 1,504 | 214,399 | 14 |

Sources: [original four-prompt assessment](instruction-pair-v2/assessment.json), [first five-prompt assessment](cgf-matched-five-v2/assessment.md), [failed v3 assessment](cgf-matched-five-v3/assessment.md), [v5 native totals](cgf-matched-five-v5/metrics.json), [repair live summary](bounded-repair-live/live-summary.json), [footer live native transcript](footer-parity-live/native-transcript.json), [latest native totals](aligned-historical-ab-v1/observed-totals.json). Cache-write is zero. The earlier instruction-pair-v1 never dispatched a model prompt; it supplies no token observation. This list is a progression of decision-relevant captures, not an exhaustive list of every pilot or interrupted test.

Protocol, source, instruction/policy, caching and compliance differences prevent treating the rows as a controlled longitudinal experiment. v3 failed two outcomes; its smaller counters cannot count as improvement. The B-only live checks are not paired comparisons. Preserve each owning assessment's original admission and limitations.

## Why latest uncached input rose versus v5

Latest minus v5: uncached input +23,282 (+42.8%); cached input -28,672; combined input -5,390; output +463; total -4,927 (-2.2%). Thus more of slightly less aggregate input was uncached. These sums describe native accounting, not provider billing or unique context.

Two corresponding requests account for +31,992 uncached tokens before other requests offset -8,710:

- Acceptance-gate question: v5 664 uncached / 18,176 cached; latest 17,062 uncached / 4,096 cached.
- Request immediately after OPERATE establishment: v5 345 uncached / 21,888 cached; latest 15,939 uncached / 4,096 cached.

Source: unique assistant usage entries in [v5 B native session](cgf-matched-five-v5/native-session-B.jsonl) and [latest B native transcript](aligned-historical-ab-v1/B/native-transcript.json). The additional latest steering user is not a sixth scenario: align by original prompt/tool sequence, not raw user-entry number.

Latest B additionally read workflow-rules.md and osgk-same-context-rewrite/SKILL.md: approximately 18 KB combined tool-result text. That is serialized visible-result size, not exact request tokens. The roadmap and Change Review skill results had the same recorded sizes in both runs.

[Latest context capture](aligned-historical-ab-v1/B/injected-context.jsonl) shows continuing-turn entry instructions around 8.5 KB versus roughly 1.7 KB in [v5 capture](cgf-matched-five-v5/injected-B.jsonl). This is not uniform growth: initial establishment was about 7.8 KB latest versus 16.5 KB v5, and latest's work-context fragment was about 1.6 KB. Delivery stage/content/lifetime changes are plausible cache-affecting inputs, not proof of the provider's cache-key behavior.

The traces directly establish lower cache reuse on two requests and changed request content. They do not expose provider cache keys, prefix identity at the provider, eviction, routing, billing or an exact causal attribution. Do not claim that the larger fragment, restored instructions or steering individually caused the misses.

## Questions requiring independent challenge

1. Are all native sums, request alignments, context sizes and comparisons correct, and are excluded/failed generations labelled honestly?
2. Is the prospectively aligned historical A faithful? Inspect its historical core, shared footer/schema adaptation, Governance-only skill edits, common metadata, source bindings and extra old-field assumptions. Do not require A to emit current typed CGF records.
3. Is the latest finding of unproven historical frame qualification warranted? Earlier original A used prompt-driven read-only Questions intentionally. Distinguish missing-frame triggers/visible target preservation from merely different mode labels or an incompatibility introduced by alignment.
4. Does the source/capture support the intended entry-to-work context lifetime, including steering? Why do full entry instructions remain at the observed request boundaries? Identify only source-supported defects; do not infer a persistent cache controller is needed.
5. Which answer/frame/footer duties were genuinely improved or lost? Renderer invocation is now optional; preserve the original then-current verdict for footer-parity-live rather than rescoring it.
6. What is the minimum complete correction, if any? Prefer existing-trace analysis and source inspection. State exact affected/preserved files, meaning, evidence and host dependencies. A further model run, architectural change or default promotion is not authorized.

Local Change Review retains admission, Stage 2, host qualification, owner acceptance and all effects. Whole delivery remains incomplete; this is a bounded repair/evidence review, not an acceptance recommendation. Main injection remains suspended.
