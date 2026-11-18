# 9 · review disposition · review.dispose / correct plan

<!-- Example drafted by the review workflow (S2, change draft-review-workflow, 2026-11-09) for the new `review disposition` entry. Imagined continuation of the change export-footnotes after the templates sitting's run: the first review of the complete delivery (entry 8, not the run's entry 8) found that the drafted documentation named a configuration option the delivered code does not expose, a plan defect, so review.dispose routed one correction to change.write. Shows the one route, the coverage set, the execution-stop line and the lines that wait. -->

entry: 9
kind: review disposition
record: change-ledger
change: export-footnotes
action: review.dispose
route: correct plan
date: 2026-12-04
session: planner-20261203-1
source: review entry 8 (review.delivery, round 1), its open line documents-match-plan; change › drafts v1, tasks v1, design v1; the delivery at d8e4f21
purpose: decide the one open line of the delivery review and route the correction as far back as it reaches
authority: none needed (the correction stays within the approved meaning; the approval of the meaning of 2026-12-02 stands for the corrected plan and covers its execution)
base: 0b7a6e3
summary: one line accepted as a plan defect (substance, reach plan); routed to change.write, coverage bounded; no execution was live, so none was stopped
of: review 8 line 2
reach: plan
coverage: bounded
round: 1 of the current count; stopped at the limit: no

## Round
Round 1 of the count opened by the first review of the complete delivery (entry 8): the plan reviews' count ended with the plan, and this is the first correction round of this delivery; the limit is not reached.

## Lines

### review 8 line 2 · documents-match-plan
of: review 8 line 2
- **Source**: review.delivery's `documents-match-plan` step, round 1, at `d8e4f21`; not owner feedback.
- **Assessment**: the drafted section of `docs/export.md` (`change › drafts v1`) tells the writer to set `footnotes_title`, an option the delivered `notebook/export.py` does not expose; the delivered document carries the draft faithfully, so the delivery matches the plan and the plan is wrong. Verified against the design (`change › design v1`: the section is headed "Notes", no option named) and the code at `d8e4f21`. The response changes the drafted section and task 3's proof; no requirement, scenario, test or other document is affected; the owner-visible result (footnotes rendered under "Notes") is unchanged.
- **Disposition**: accepted. The draft contradicts the approved design; a reader following it would set an option that does nothing.
- **Class and reach**: substance (the drafted content is wrong, not a transcription slip); plan; addressed to `change.write`. Realization accepted: remove the option sentence from the drafted section and re-prove task 3 by the docs build and a read of the section.
- **Affected surfaces and authority**: `change › drafts` (the one section), `change › tasks` (task 3's proof, re-proved by a new task since task 3 is ticked); within the approved meaning, whose approval covers execution (`execution-approved: yes`), so no owner question.
- **Sequence impact**: none (no sequence item).

## Route
Correct plan → change.write: the earliest layer reached is the plan (the design holds; the drafted document is wrong). Coverage bounded: the correction replaces one sentence of one drafted section and nothing of the result or its framing. The route's command stopped nothing: no execution was live (the delivery had completed at `d8e4f21`); change.execute will run the unwind and re-prove task after review.planning passes the corrected plan, and the delivery returns to review.delivery in context. No other open line waits on this change.

## Limitations
The option's absence was verified by reading `notebook/export.py` at `d8e4f21`, not by running the export with the option set.
