---
entry: 1
kind: review
record: idea-ledger
idea: optimize-harness-context-compaction
action: idea.intent
route: pursue now
date: 2026-10-29
session: f8d576a4-2c74-4cf4-bd4b-8e59ff7b8fab
source: the developed objective (step develop-objective) and the written intent entry version 1; improvements/features/optimize-harness-context-compaction/improvement.md and support-brief.md; openspec list, list --specs, and the compaction-related requirements of agent-action-runtime, governed-work, change-execution and roadmap-development (OpenSpec CLI 1.8.0); the idea inventory
purpose: check the objective before approval (review-objective) and prove the written intent says exactly what the owner approved (review-intent)
authority: none needed (review-owned self-check); the intent it checks rests on owner, 2026-10-29: "Approve and pursue now"
base: 8c8726d0c765428c074aef93467166d4de5a42af
summary: Objective sound and unique, with two in-session corrections; the written intent matches the approval after one fidelity correction; no open lines.
subject: intent
coverage: new
rigor: Focused
result: corrected
---

## Coverage and rigor
Reviewed: the working tree at base 8c8726d0c765428c074aef93467166d4de5a42af, with the new files under `ideas/optimize-harness-context-compaction/`. No baseline exists, because this is the idea's first record, so coverage is `new`.

The rigor is Focused:
- **Scope:** narrow. It covers harness configuration for two harnesses.
- **Risk:** moderate. It could affect continuity in every long session, but only in configuration that can be reverted.
- **Uncertainty:** real. Savings are modelled, not measured.
- **Credible alternatives:** several, including harness defaults, an OSGK controller, the Pi extension trigger and `pi-blackhole`.
- **Reversibility:** high, since this is configuration only.
- **Direct provability:** partial. Mechanics and continuity can be checked directly, but savings show only in paired runs.

Deep rigor is not warranted. The premise is supported by external documentation, and approval of the intent authorizes no effect.

Round 1 of count 1.

## Isolation
None. These are the producing action's self-check review steps. They ran in the presiding session, and the owner asked for no isolated review.

## Lines

### review-objective
- **Step and product:** develop-objective. The developed objective, as presented for approval at base 8c8726d0.
- **Reference:** the supplied evidence (the research report is not yet written; entry 1 records that evidence), the idea inventory, the specs list and the compaction-related requirements, and rules planning.minimum-sufficiency, planning.protected-meaning and review.rigor.
- **Result:** corrected (attempt 1). Two findings were corrected in place before presentation:
  1. The supplied packet carries a full solution: the 150,000 value, the Codex keys, Pi `modelOverrides` and the setup behaviour. Recording it as the objective would have fixed design choices that belong to change.propose. *Correction:* the objective states the outcome in harness-neutral terms. 150,000 is kept as the first candidate only, and the mechanism choices become open questions 1, 2 and 6.
  2. "Materially lower" in the measures had no threshold. *Correction:* it is kept as the owner's wording, and open question 5 asks research to define what counts as material.

  Checked and passed:
  - **Uniqueness.** No overlap with the three other ideas or with any active change. Accepted specs govern how compacted state is qualified and recovered (agent-action-runtime "Compaction does not by itself disqualify the current state"; change-execution "Execution records progress so a resumed session can continue"; governed-work "Compaction or resume loses necessary context"), not when compaction happens. The boundaries keep those rules unchanged. The ban in roadmap-development on a "compaction framework" covers roadmap review records only.
  - **Minimum sufficiency.**
    - Baseline "keep harness defaults": it does not address the problem.
    - Smaller candidate "Codex only": it leaves Pi, the harness this kit runs in, compacting near exhaustion, so it is incomplete.
    - Removed or routed: an OSGK controller (rejected); `pi-blackhole`, a per-role threshold and a different compaction model (deferred questions 7–9); a custom Codex prompt (out of scope).
    - Retained complexity: Windows setup verification (the kit supports Windows setup) and paired runs (the only direct proof of the outcome).
  - **Done items and measures:** each is an observable claim that names who observes it.
  - **Sensitive content:** none.

  Carried into the approval and disclosed to the owner, not open:
  - two choices of shape, each with a recommended default: paired runs in done, and `pi-blackhole` deferred;
  - two limitations. The action-framework and owner-configured-models roadmaps and the OSGK Pi extension cited by the evidence are absent from this checkout, so the cutover-timing and planning-session assumptions rest on the packet. The external sources date from 2026-09-21 (open question 3).

### review-intent
- **Step and product:** write-intent. `ideas/optimize-harness-context-compaction/idea.md` version 1, against develop-objective as presented.
- **Reference:** the owner's approval of 2026-10-29, "Approve and pursue now", given to the entry as presented, including its recommended defaults (A: paired runs in done; B: `pi-blackhole` deferred).
- **Result:** corrected (attempt 1).
  - *Found:* the first write added boundary items not shown to the owner: daemon, session controller, usage database, context-window declarations, and a bullet on allowance claims. It also stated likely affected capabilities (toolkit-installation, toolkit-upgrade) in the summary as certain.
  - *Changed:* the boundaries were trimmed to the presented list, and the capability names in the summary were marked "likely". This is a covered correction: it restores the exact approved content and widens nothing.
  - *Recheck:* the objective, the boundaries, the two assumptions, done items 1–7, measures 1–3 with their confirmation timing, open questions 1–6 (now) and 7–9 (deferred, with reopen conditions), the no-change and no-effect statement, and the evidence pointer all match the presentation. No residual difference.

## Limitations
- The full texts of agent-action-runtime, governed-work, change-execution and roadmap-development were obtained through `openspec show`. Only their compaction-related requirements were read in detail. The other requirements were judged unrelated to when compaction is triggered.
- The roadmaps and the Pi extension cited by the evidence are not in this checkout and were not inspected.
- No external source was re-fetched. Reverification belongs to idea.research (open question 3).
