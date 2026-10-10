# Preliminary explanations of the instruction-pair result

These are post-result hypotheses for independent challenge, not a proven causal explanation or a correction recommendation. Review base: `923263554aacf823a70f7d2a405e86d65c67f1bf`. No new model run, new scoring, candidate/plan/writing edit or acceptance decision. Original complete/invalid generations remain unchanged.

## Leading explanation: more calls over a larger carried context

On ordinary continuation A made2 assistant/model calls and1 tool call (branch lookup), while B made4 calls and3 tools (confirmation, fixture reread, branch lookup). Native processed input (`input + cacheRead`, cacheWrite0) totals23,891 for A and106,921 for B; average11,945.5 versus26,730.25 per call. This is about2.24× input per call multiplied by2× calls, accounting arithmetically for about4.48× processed input. Native total including output is24,195 versus107,176, about4.43×. This explains how the counters differ, not why the model chose each action.

B loaded a much larger first-turn context: first confirmation48,181 characters, shared workflow rules12,083 and review skill24,301; A read old Governance24,369 and rewrite skill3,945. B's confirmation Facts section begins at character11,710, leaving36,471 characters of facts/catalog, about76% of that output. The initial establishment procedure carries extensive target inventory; continuation output is only1,538 characters. B's first observed input is actually smaller than A's (3,868 versus4,485), then grows to25,655 versus11,553 by the first final answer. This suggests retrieved first-turn instructions/facts, not simply a larger initial system prompt, dominate carried-context differences. Full assembled system prompts were not captured, so that causal claim remains tentative.

Compaction was disabled by the common protocol. Additional model calls process the already-expanded context again; context/token totals are not counts of unique newly written instructions. The cheap continuation packet itself is not48 KiB or a full Governance reread. A single B fixture reread adds6,103 characters; it cannot by itself explain the entire ratio.

## Hypothesis2: the old framework already skips the work CGF was meant to replace

A reads its authentic old Governance once and reuses the conversational target/permission thereafter. It does not requalify the frame on every ordinary prompt or reread the fixture on turn2. B adds mandatory confirmation at every owner turn and performs two establishments, totaling6 CGF commands across4 prompts. The most likely workflow explanation is addition rather than replacement of work in this simple scenario. Repeated full old-Governance reading was not observed; it cannot be assumed as the baseline CGF saves against.

Challenge this against original instructions and tool traces. B's fixture reread may be a model choice rather than a runtime requirement; its branch lookup is also shared with A. Identify which calls/instructions are mandated and which are incidental before prescribing any correction.

## Hypothesis3: task/route asymmetry limits the meaning of “ordinary governed continuation”

The prompts requested bounded target-related inspection, not a full delivery review. A selected its historical prompt-driven read-only Questions route with phaseNone; B established GOVERNED and the Change Review entry while also not starting a full review. Both visibly retain the target and restrictions. This is a faithful versioned-framework comparison under the frozen task, but may not establish equivalence of an already-admitted lifecycle phase. Detached source clones and incomplete target excerpts further constrain placement/readiness claims.

Ask whether the historical instructions required A to enter a formal review phase, whether it under-served the requested governance intent, or whether B over-loaded a review skill for simple inspection. If a concrete mismatch exists, narrow the current conclusion; do not silently replace or repair the control or retroactively erase its counters. No-worse handling in the original assessment is semantic and scenario-bounded, not full procedural compliance.

## Hypothesis4: the token headline magnifies cached context, not latency or billing

Ordinary total difference82,981 =81,408 more cacheRead +1,622 more uncached input −49 output. About98.1% of that difference is cached input. Whole-sequence difference291,119 includes274,048 more cacheRead, about94.1%. Native total tokens count cached context again on every call. Therefore4.43× native tokens does not mean4.43× fresh model work, cost or wait. Ordinary elapsed10.089/8.499s is about1.187×; whole sequence49.098/37.724s about1.302×. Native catalog cost estimates are also higher, but neither subscription billing nor a spend audit. Correct interpretation does not reverse the observed higher burden.

## Secondary explanations and limits

B made an initial wrong-path fixture read, then a failed find invocation before recovering to the root fixture. A also made a failed find and recovered. B's extra error adds a startup call but has tiny output; it is unlikely to explain continuation by itself. Detached-branch checks may add incidental overhead. Historical framework versions differ beyond CGF. Fixed A→B order, provider cache behavior, network variance and one pair make latency/general causal claims weak. Similar output totals (A1,159/B1,174; ordinary A304/B255) argue against longer final answers being the main token source.

## Evidence and what remains unknown

- [A visible transcript](A-visible-transcript.jsonl) and [B visible transcript](B-visible-transcript.jsonl) include every native user prompt, visible assistant message and tool exchange. [Coverage/omissions](transcript-manifest.json) lists original hashes, complete message counts and private-path redactions. They are not unredacted native originals; hidden reasoning and opaque signatures are excluded. System/wire prompts were not captured.
- [Per-call input and original tool-output lengths](token-path-analysis.json) provides source IDs and independent arithmetic; original output lengths are measured before path redaction.
- Complete original protocol, request/pins, fixture/control instructions, apparatus, startup/freeze, native measures, final responses and assessment: [instruction-pair-v1](../instruction-pair-v1/) and [instruction-pair-v2](../instruction-pair-v2/). Earlier setup/blocked/incomplete results: [minimal-pair v1](../minimal-pair-04a-v1/) and [minimal-pair v2](../minimal-pair-04a-v2/). They remain invalid, not pooled into this successful comparison.
- Current proposal/design/tasks/specs, findings/evidence, roadmap trace and review baseline remain the governing sources at the review checkpoint. Prior stable deterministic fork/resume/failure proof is not invalidated by this analysis.

The cheapest next cognitive step is independent read-only examination of these existing traces and source contracts, not another model experiment. A useful reviewer distinguishes observed arithmetic, plausible causes, route comparability, package changes and decision limits; proposes any needed remediation only with exact affected/preserved surfaces and evidence consequences. Local Stage2, candidate corrections, new runs, acceptance and promotion remain separately governed.
