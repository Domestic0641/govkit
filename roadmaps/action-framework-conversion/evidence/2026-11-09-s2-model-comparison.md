# S2 model comparison: Fable 5.1 high against Opus 5.5 high (2026-11-09)

This records a blind comparison of the two models the
[model table](../conversion-process.md#models-for-each-operation) allowed for
the distiller sitting. It is the evidence for the table's 2026-11-09 change.
It was an owner-approved scratch experiment, not a change. Its replay branch
was never merged.

## Question

Does Claude Opus 5.5 at high produce S2 output as good as Claude Fable 5.1 at
high, at lower cost? S2 is the distiller sitting: passes 2b, 3, 4a and 4b.

## Method

1. **Same input.** Opus replayed A1a's S2 sitting from commit `e034962e` (S1
   done), the input Fable's S2 had. Fable's output is A1a's original S2
   result, `3210ae0c`. Opus finished at `2fbdfb0b`.
2. **Blind copies.** Both outputs were exported without Git history. Every
   model name (1,974 mentions) became `[model]`, and `STATUS.md` was reset to
   its `e034962e` text. The candidates were labelled X (Fable) and Y (Opus).
   The key was kept outside the assessors' reach.
3. **Two assessors, in reversed order.** One Fable 5.1 high session read X
   first, and one Opus 5.5 high session read Y first. Each model therefore
   judged its own output once, which exposes self-preference.
4. **Lean checks.** Each assessor ran the same tasks on both candidates:
   - a sample of 65 ledger rows (seed 20261109), checked rows to drafts;
   - drafts back to rows (unsupported elements);
   - conditions lost;
   - required items and internal consistency (templates, examples, actions
     and Write rules agree);
   - one replay round;
   - the owner sheet's quality.
5. **Mechanical checks.** The kit's checkers gave identical counts for X and
   Y, so they did not separate the candidates.

The two reports are kept unedited:
[assessor 1 (Fable)](2026-11-09-s2-model-comparison/assessor-1-report.md) and
[assessor 2 (Opus)](2026-11-09-s2-model-comparison/assessor-2-report.md).

## Results

| Assessor | Verdict | Confidence |
|---|---|---|
| Fable 5.1 high | X (Fable) better | medium |
| Opus 5.5 high | X (Fable) better | low (about 60%) |

The Opus assessor judged against its own model's output, so self-preference
did not decide the result.

**Found in the Opus output by both assessors:**
- the plan review's check of planned recovery terms was lost (R255; material
  for the Opus assessor);
- the delivery review lacked the authority and prerequisite check (R154a);
- the adopted `reviewer-dispatch` behaviour changed without a held item, so
  A4b could adopt the change unnoticed.

**Found by one assessor only:**
- Fable assessor (material): a route sends an owner question to
  `change.write`, which has no stop that can ask it.
- Opus assessor: item 7 settled per entry, not per line; `reach: none` had no
  route.

**Found in the Fable output:** mostly omissions and minor issues. Both
assessors caught the self-contradicting disposition example. A1a's Change
Review later found it as CR3. A1a's S3 audit had missed it.

**Where the Opus output was judged better:** the Opus assessor found it the
more faithful replay of the real round, with cleaner template naming and
idea-ledger wording. The Fable assessor found its item 43 (a) went further,
with a sequencing-decision template drafted.

**The one direct disagreement: the round count.** Opus followed the old kit:
a plan review entered for a delivery finding starts its own count. Fable
counted it within the delivery's count. The owner later chose Fable's reading
(for-owner question 2, option (a); H-R1).

## Cost

Weighted tokens = cache read × 0.1 + cache write × 1.25 + output × 5 + input.

| Sitting | Turns | Cache read | Peak context | Compactions | Weighted |
|---|---|---|---|---|---|
| A1a S2, Fable high | 126 | 40.6M | 596k | 0 | 5.85M |
| Replay S2, Opus high (compacts at about 190k) | 264 | 29.6M | 191k | 7 | 5.86M |
| Assessor 1, Fable high | 61 | 10.3M | 360k | 0 | 1.86M |
| Assessor 2, Opus high | 138 | 14.7M | 191k | 2 | 2.55M |

The two S2 sittings cost the same. Opus took twice the turns with a smaller
context. Cost follows turns × context size, not the model. The two assessments
together cost about 16% of A1a's whole item (about 26.75M).

**Early figures for the Fable compaction limit.** After the experiment began,
the host set Fable to compact at about 400k context. A1b's S2 was the first
Fable sitting under it: 175 turns, peak 401k, 2 compactions, 5.58M weighted,
which is 0.032M per turn against A1a's 0.046M. The workloads differ, so this
suggests the limit works but does not prove it. A1b's audit gives the first
quality reading.

## Limits

- One run per model. The result suggests, and does not prove, that Fable is
  better at this synthesis work. It does show that Opus is not cheaper here.
- The assessments were shallower than an S3 audit (61 and 138 turns against
  A1a S3's 293). Treat their counts as indicative.
- Only the distiller sitting was tested. Nothing here bears on the audit,
  converter, adoption or lifecycle-review rows.

## What changed

[`conversion-process.md`](../conversion-process.md) on 2026-11-09:
- the distiller row names Fable 5.1 at high, with Opus 5.5 at high only when
  Fable is unavailable;
- a fifth adjustment makes the consistency check standing in the distiller
  sitting and the audit;
- a short evidence paragraph links here.

A1b needed no change: its S2 ran on Fable high, and its S3 prompt already
repeats the consistency check.
