# 6 · review · change.propose / meaning written

<!-- Replacement drafted by the review workflow (S2, change draft-review-workflow; comment corrected in R1, audit AF-6): every review entry carries the `of` property and every line opens with its own `of:` line (HANDOFF §c item 7). This entry is change.propose's self-check review of the idea export-footnotes, with its two lines (review-solution, review-meaning); no delivery review is involved. Otherwise the templates sitting's example, unchanged. -->
<!-- Example (templates sitting, 2026-10-26; renumbered and reworded 2026-10-27): the review entry of change.propose's run for the idea export-footnotes, after the owner returned and narrowed the idea. Its two lines are the self-check before the approval (review-solution, which includes the solution-layer overlap check) and the fidelity check after the write (review-meaning). The research review's entry, with one line per question, is in the idea-ledger run (entry 2). -->

entry: 6
kind: review
record: idea-ledger
idea: export-footnotes
action: change.propose
route: meaning written
date: 2026-12-02
session: planner-20261202-1
source: the intent, the reports and the sequencing decision at a6c91d2; the solution as presented; the proposal and design written at 2f7d8c4
purpose: check the solution before approval and the written proposal and design after
authority: owner, 2026-12-02, "Approve the meaning as presented. Start now."
base: e5f3a02
summary: review-meaning corrected once (file list); pass after the correction
subject: proposal and design
coverage: new
rigor: Focused
result: corrected
of: idea › intent v3; research › reports 1, 3; entry 5; change › proposal v1, design v1

## Coverage and rigor
Reviewed: the solution as presented to the owner, then the proposal and design written at `2f7d8c4` on `change/export-footnotes`, against the owner's approval of 2026-12-02. Coverage new: the first solution of this idea; no meaning was developed before (the idea rested after its sequence). Rigor Focused: scope is one module, its tests and one document; risk is that the renderer configuration is shared by all three export formats, so a wrong option changes every export; reversibility is one line, easily reverted; invalidated claims none; credible alternatives compared in research (a pre-processor, rejected); direct provability is not yet given, since the project has no export tests, so the plan's tests are the first proof. A narrow result with one shared risk and no existing proof: Focused rather than Verification. Round 1.

## Isolation
none. change.propose carries no Isolation; its review steps are self-checks run by the presiding agent.

## Lines

### review-solution · the solution as presented, before approval
of: the solution as presented; idea › intent v3; research › reports 1, 3; entry 5
Checked at `e5f3a02`, before anything was written. Reference: the intent as rewritten on 2026-12-01 (done items 1 to 3, measures 1 and 2), the supplied report of 2026-11-03, the answered report of 2026-11-04, the sequencing decision of 2026-12-01, the designs of the active changes (none; `active-changes` lists no change branch), the ideas whose summaries name the export capability (none besides this one), rules `planning.minimum-sufficiency` and `research.credible-choices`. Result: pass. The solution enables the built-in `footnotes` extension in the shared renderer configuration of `notebook/export.py`, with the footnotes section headed "Notes", and adds the tests and the documentation; the simpler baseline (enable the extension, no regression test) was considered and the regression test kept because the configuration is shared; the pre-processor and the renderer switch are rejected on evidence; every done item is reached by a named check or the owner's publish; no overlap at the solution layer, since no active change's design touches the export module and `export-check`, completed, reads the configuration without changing it; the effect envelope is "Local delivery only" and no sensitive effect exists; the proposal and design will read to the owner as the recommendation, the decisions and the file list.

### review-meaning · the written proposal and design
of: change › proposal v1, design v1
Checked at `2f7d8c4`. Reference: the approval of 2026-12-02 and the solution as presented. Result: corrected, attempt 1. Found: the design's list of files the change may change included `notebook/cli.py`, which the solution does not touch; the file came from the sequence's item 2, where the check would have needed it. Changed: the file removed from the list; nothing else. Rechecked: the proposal and design now say exactly what was approved, the proposal pure OpenSpec, the design carrying the decisions, the file list and the effect envelope; the change folder exists under the approved name.

## Limitations
The design's claim that the PDF format follows the HTML fix without work was not checked against a PDF export in this review; it rests on the research report's reading of `notebook/export.py`, and the delivery review will see the actual PDF output if the owner asks for it.
