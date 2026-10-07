# Complete visible native A/B session logs

These logs supplement the successful `cgf-matched-five-v2` comparison. The owner requested their commit and availability to the external reviewer. All native records appear in original order, including every user prompt, final answer, tool call and complete tool output, plus native model/reasoning and CGF action records. Large retrieved outputs omitted from the earlier selected `result.json` are included here.

- `A-native-visible.jsonl`: 27 records; 5 prompts, 12 model attempts, 7 tool calls/results.
- `B-native-visible.jsonl`: 63 records; 5 prompts, 26 model attempts, 21 tool calls/results, 8 CGF records.
- `manifest.json`: original and export hashes, counts, exact transformations and independent fidelity/aggregation checks.

“Complete visible” is not a byte-for-byte raw export. One A and two B private-reasoning content blocks and their contained signatures are excluded. The exact temporary staging root is replaced by `[private-staging]`. No record or tool-output content is otherwise removed or truncated. Original native files remain private and unchanged. Embedded capture hashes refer to original values, not redacted paths.

These are complete records retained by the native logger, not independently captured assembled system prompts or provider request bodies. Usage remains exactly as recorded, including output accounting that may include reasoning; it is not recomputed from visible text. Native total includes cache-read/repeated context, not unique-content or actual billing.

The public logs now permit direct review of previously omitted large retrieved context. They add no new model observation or experiment and change no terminal disposition, measured result, source pin, task fixture or acceptance gate. Earlier generations and frozen selected exports remain unchanged.

Start with `../cgf-matched-five-v2/assessment.md`, then inspect both full-visible logs and the governing plan. Recheck per-turn semantics, states, tool necessity, protocol admission, token arithmetic and hypotheses in `../../evidence.md` under “Matched evaluation interpretation and external-review scope.” Private-reasoning exclusion is not a reason to infer unobserved intent or causal certainty. Any remaining host-only claim needs its named local check.
