# Correction run · change export-footnotes · the objective corrected after delivery

<!-- Example run (change change-write-and-planning-review, roadmap item C4, design D11; open item 35). The third worked run. It continues the change export-footnotes of `change-ledger-run.md` after the delivery review passed (entry 8 there) and before acceptance. The owner corrects the objective. The run shows, in order, every entry each action writes on the way back down: review.dispose's disposition, idea.intent's revised intent, change.propose's revised meaning (rewritten in place, with no entry of its own), change.write's revised plan with its review entry, and review.planning's bounded review. Each entry carries the header the helper writes, as in `change-ledger-run.md`. No code reads this file; `check-records` parses every entry in it. The last section names the no-model scenarios of experiment B2 that this run illustrates. -->

---

# 9 · review disposition · review.dispose / revise objective

entry: 9
kind: review disposition
record: change-ledger
change: export-footnotes
action: review.dispose
route: revise objective
date: 2026-12-04
session: planner-20261202-1
source: the owner's feedback of 2026-12-04 on the delivery at d8e4f21; idea › intent v3 (its question 2 and its boundaries)
purpose: decide the owner's feedback and route the correction as far back as it reaches
authority: owner, 2026-12-04, "Before I accept: the text export must keep the footnotes too, as endnotes. I export to text for my reviewer now."
base: 0b7a6e3
summary: one line accepted as an objective correction (substance, reach objective); routed to idea.intent, coverage bounded; no execution was live, so none was stopped
of: owner feedback of 2026-12-04
reach: objective
coverage: bounded
round: 1 of the count opened by the owner's direction; stopped at the limit: no

## Round
Round 1 of a new count, opened by the owner's direction of 2026-12-04. The delivery review's count ended with its pass (entry 8); the limit is not reached.

## Lines

### owner feedback of 2026-12-04 · the text export keeps the footnotes
of: owner feedback of 2026-12-04
- **Source**: the owner, at the acceptance stop of change.complete, before accepting; not a review step.
- **Assessment**: the intent's boundaries put the plain-text format out, and its question 2 was deferred with the reopening condition "the owner exports a note to text for a reader who needs the sources". The owner's message meets that condition. The correction adds one export format to the result: done items 1 to 3 stand, one done item is added for the text format, and the boundary on the text format goes. Verified against `idea › intent v3` and the delivered `notebook/export.py` at `d8e4f21`, whose text renderer strips footnotes by its own code, not through the shared configuration.
- **Disposition**: accepted. The owner names the reopening condition the intent recorded.
- **Class and reach**: substance; objective; addressed to `idea.intent`. Realization accepted: question 2 answered "now", one done item added, the boundary on the text format removed.
- **Affected surfaces and authority**: `idea › intent` (boundaries, done items, question 2), then `change › proposal` and `design` (the text renderer joins the solution), `change › specs` and `tasks` (a requirement and a task for the text format); the owner's words above are the correction's authority, and idea.intent asks the owner to approve the revised objective.
- **Sequence impact**: none (no sequence item).

## Route
Revise objective → idea.intent: the earliest layer reached is the objective, because the intent put the text format out. Coverage bounded: the correction adds one format and replaces nothing of the result or its framing. No execution was live: the delivery had completed at `d8e4f21`. The corrected objective flows down through change.propose, change.write and review.planning by their ordinary routes, and the delivered work for HTML stands.

## Limitations
The text renderer's handling was read in `notebook/export.py` at `d8e4f21`, not run on the owner's note.

---

# version 4 · intent · idea.intent / pursue now

version: 4
kind: intent
record: idea
idea: export-footnotes
action: idea.intent
route: pursue now
date: 2026-12-04
session: planner-20261202-1
source: the intent of version 3; the review disposition of change export-footnotes, entry 9; the delivery at d8e4f21
purpose: revise the objective as the owner corrected it: the text export keeps the footnotes as endnotes
authority: owner, 2026-12-04, "Yes, add the text format as you put it. Go on."
base: 0b7a6e3
summary: Keep Markdown footnotes in the HTML and plain-text exports of the notebook CLI (HTML: linked references and a Notes section; text: numbered endnotes; footnote-free notes unchanged); concerns the export capability (spec `export`); touches notebook/export.py, its tests and docs/export.md; corrected by the owner after delivery, the HTML part delivered at d8e4f21

## Objective
`notebook export --format html` and `notebook export --format text` keep the footnotes of a note. In HTML each reference links to its footnote and the footnotes appear at the end of the page. In text each reference becomes a bracketed number and the footnotes follow the note as numbered endnotes. For the owner, who publishes a weekly reading note with `publish.sh` and now sends the text export to a reviewer, and for anyone exporting notes that cite sources.

## Boundaries
Out: the PDF format, which renders the HTML and so follows without work of its own; any change to how footnotes are written in notes; the pre-export syntax check, delivered by change `export-check`. Constraints: the renderer configuration in `notebook/export.py` is shared by every export format, so nothing may change the output of notes without footnotes. Assumption: the project keeps Python-Markdown as its renderer.

## Definition of done
1. Done 1: exporting a note that contains footnote references and definitions to HTML produces a page in which every reference is a link to its footnote and the footnote definitions appear once, at the end — observed by: check (a test the task names)
2. Done 2: the owner's weekly publish of the reading note of 30 October 2026 shows its two footnotes on the published page — observed by: owner
3. Done 3: a note without footnotes exports to HTML and to text byte for byte as before the change — observed by: check (a test the task names)
4. Done 4: exporting the same note to text gives each reference as a bracketed number and the footnotes once, after the note, as numbered endnotes — observed by: check (a test the task names)

## Measures of success
1. Success 1: exported notes with footnotes pass the site's HTML validation step in `publish.sh` — confirmed: at completion
2. Success 2: no footnote loss noticed in the weekly publish or the reviewer's text copy for four weeks after completion — confirmed: in real use

## Open questions
1. Question 1: which Markdown library renders the HTML export, and does it support footnotes without a new dependency? — now (answered by the report of 2026-11-04)
2. Question 2: should the plain-text format carry footnotes as endnotes? — now (answered by the owner on 2026-12-04: yes)

## Evidence at hand
The supplied report of 2026-11-03 and the answered report of 2026-11-04 in `ideas/export-footnotes/research.md`; the owner's message of 2026-12-04; the text renderer in `notebook/export.py` at `d8e4f21`, which removes footnote markup.

*idea.intent rewrites the intent in place, under the owner's approval of the revised objective; the idea's `became` disposition stands, and the change's origin entry still links back. Then change.propose re-enters the change: it rewrites `proposal.md` and `design.md` whole in the change's worktree (the design gains a decision on the text renderer's endnotes, and its file list keeps `notebook/export.py`), asks the owner to approve the revised meaning ("Approved; keep going", 2026-12-04), and its route `meaning written` commits them with no ledger entry of its own. Its handoff starts change.write in the same session.*

---

# 10 · review · change.write / plan written

entry: 10
kind: review
record: change-ledger
change: export-footnotes
action: change.write
route: plan written
date: 2026-12-04
session: planner-20261202-1
source: the specs and tasks revised at 7d2a9c3, against the proposal and design rewritten at 5b8e1f0; the open item of entry 9
purpose: the writer's own check that the revised plan carries the revised meaning, before the bounded review
authority: owner, 2026-12-04, "Approved; keep going." (the revised meaning's approval; the plan needs no approval of its own)
base: 5b8e1f0
summary: pass; one requirement and two tasks added for the text format, the ticked tasks untouched
subject: specs and tasks
coverage: bounded
rigor: Focused
result: pass
of: change › specs v2, tasks v2; change › proposal v2, design v2; idea › intent v4; entry 9

## Coverage and rigor
Reviewed: the specs delta and the tasks revised at `7d2a9c3` on `change/export-footnotes`, against the proposal and design at `5b8e1f0`. The start named the proposal and design as newer than the tasks. Coverage bounded, as entry 9 set it. Rigor Focused, unchanged. The route ran `plan-readiness` before its commit: `Osgk-Readiness: ready; openspec 1.14.1; 1 delta files rehearsed`.

## Isolation
none. change.write's review step is a self-check, never isolated.

## Lines

### review-plan-fidelity · the revised specs and tasks
of: change › specs v2, tasks v2 against proposal v2, design v2; idea › intent v4
Checked at `7d2a9c3`. Reference: `change › proposal` and `design` at `5b8e1f0`, `idea › intent` (done items 1 to 4). Result: pass. The delta adds one requirement for the text format with two scenarios, endnotes and an unchanged footnote-free note, and keeps every accepted scenario. Tasks 1 to 3 are ticked and untouched. Task 4 (the text renderer's endnotes, proof: `test_text_endnotes`, done item 4) and task 5 (the text half of done item 3, proof: the golden-file test extended to text) are new. Task 3's documentation is re-proved by task 6, which adds the text format to `docs/export.md`.

### meaning-still-holds · the meaning after planning
of: change › proposal v2, design v2
Not a review step; recorded for the route. Nothing planning found undermines the revised design.

## Limitations
None beyond the readiness rehearsal's: it ran in a temporary copy, not against the default branch's tip.

---

# 11 · review · review.planning / plan passed

entry: 11
kind: review
record: change-ledger
change: export-footnotes
action: review.planning
route: plan passed
date: 2026-12-04
session: planner-20261202-1
source: the chain at 7d2a9c3; the review entries 3 and 10 and the review disposition entry 9
purpose: the bounded review of the corrected plan, then the start of execution under the approval of the revised meaning
authority: owner, 2026-12-04, "Approved; keep going." (the revised meaning's approval, which also approves execution)
base: 7d2a9c3
summary: pass at bounded coverage; execution resumes for tasks 4 to 6
subject: intent, proposal and design, specs and tasks
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
of: idea › intent v4; change › proposal v2, design v2, specs v2, tasks v2; entries 9, 10

## Coverage and rigor
Reviewed: the plan at `7d2a9c3`, against the baseline of the plan review of entry 3 (`4a1c9e7`). Coverage bounded, as entry 9 set it: only the checks the correction invalidated are repeated, which are the objective, the solution, the done items and the plan for the text format. Rigor Focused, unchanged. Round 1 of the count entry 9 opened.

## Isolation
none. The review ran in context: rule review.isolation does not isolate a bounded review that the owner did not ask to isolate (`osgk reviewer-dispatch export-footnotes` printed "in context: run the six review steps here").

## Lines

### objective-sound · the corrected objective is sound
of: idea › intent v4; entry 9
Read: the intent of version 4 and the disposition. Result: pass. The text format was the deferred question 2, and its reopening condition is met; no other idea or change covers it.

### research-settled · the research still settles every decision
of: idea › intent v4
Result: pass. Question 2 is answered by the owner, and the text renderer's behaviour is read in the code; no new research is needed.

### solution-follows · the revised solution follows
of: change › proposal v2, design v2; idea › intent v4
Result: pass. The design's new decision changes only the text renderer; the HTML decision and its delivery stand.

### done-items-reached · every done item is reached
of: idea › intent v4; change › tasks v2
Result: pass. Done item 4 by task 4; the text half of done item 3 by task 5; done items 1 to 3 by the ticked tasks, unchanged.

### plan-faithful · the revised plan is faithful and executable
of: change › specs v2, tasks v2, design v2; entry 10
Result: pass. The readiness trailer of the plan commit is read, not rerun. The new tasks name their proofs and touch only the text renderer and the document.

### envelope-and-sequence · the effects stay inside the envelope
of: change › design v2, tasks v2
Result: pass. "Local delivery only" still holds; no sequence item applies.

### execute-now-or-hold · execution follows the approval of the revised meaning
No line was open. The owner approved the revised meaning on 2026-12-04 and did not say "plan only". The route's commit carries `Osgk-Authority: meaning approved at 5b8e1f0: "Approved; keep going."; plan only: none`, and the reply shows the acceptance preview of tasks 4 to 6 and asks nothing.

## Limitations
The bounded review did not repeat the checks of entry 3 for the HTML format, which the correction did not touch.

---

# The B2 scenarios this run illustrates

The no-model checks in `check-actions` name six scenarios of experiment B2. Each has one sentence here. B2 change.propose case 1 is the first run of `change-ledger-run.md`: the meaning written once, with nothing open. B2 change.propose case 2 is a routed fidelity correction: the start pastes the disposition as the open item, and the agent corrects the wording without asking again for an approval that has not changed. B2 change.propose case 3 is a changed record: a research report newer than the approval commit, which the start names, so the agent revises the meaning and asks the owner to approve the revision, as change.propose does after entry 9 above. B2 change.write case 1 is the first plan of `change-ledger-run.md`. B2 change.write case 2 is a routed plan correction: two pasted lines, one applied and one marked `overtaken`. B2 change.write case 3 is entry 10 above: the start names a proposal newer than the tasks, and the writer revises the unticked plan only.
