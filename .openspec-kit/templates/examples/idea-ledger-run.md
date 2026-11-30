# Idea ledger · idea export-footnotes · `ideas/export-footnotes/ledger.md`

<!-- Corrected by change change-write-and-planning-review (roadmap item C4, design D14; finding F5 of change adopt-outcome-cards): the four review entries of steps that item M3 removed are gone (the review entries of idea.intent, idea.propose-sequence and change.propose), and the run is renumbered: entry 2 is now 1, 5 is 2, 7 is 3. No other entry changed. -->

<!-- Replacement drafted by the review workflow (S2, change draft-review-workflow): every review entry carries the `of` property and every line opens with its own `of:` line (HANDOFF §c item 7); the delivery review's one line became three, for its three review steps. Otherwise the templates sitting's example, unchanged. -->
<!-- Example run (templates sitting, 2026-10-26; rewritten in the propagation sitting, 2026-10-27, under the owner's decisions of that day: no parked state, no resumption, no re-scope or meaning reconfirmed entries, the research assessment as the research review's lines, the ledger renamed idea-ledger). The whole idea ledger of the imagined idea export-footnotes in the project notebook, every entry kind in the order the actions wrote it: idea.intent, idea.research, idea.propose-sequence (a two-item sequence); the idea then rests, with no entry saying so, until the owner returns a month later; idea.intent again (the intent rewritten to what remains after another change delivered item 2), idea.research (no research: no ledger entry), idea.propose-sequence (single change) and change.propose (became). Each entry carries the header the helper writes, then its properties, then its body in the template's shape. The single examples under templates/examples/idea-ledger/ are these entries where the kinds coincide. -->

---

# 1 · review · idea.research / research complete

entry: 1
kind: review
record: idea-ledger
idea: export-footnotes
action: idea.research
route: research complete
date: 2026-11-04
session: planner-20261103-2
source: the research plan of 2026-11-03 and the answered report for question 1, at 5d04c1e
purpose: judge, one line per question, whether the round answered the decision each question serves, before a sequence is proposed
authority: owner, 2026-11-03, "Approved as written; pursue now." (the questions, approved with the objective)
base: 7c2e4a1
summary: pass; question 1 answered, question 2 deferred; one contradiction flagged
subject: research
coverage: new
rigor: Focused
result: pass
of: research › plan 2, report 3; idea › intent v1

## Coverage and rigor
Reviewed: the research plan and the answered report for question 1, drafted at `5d04c1e` on the `ideas` branch, against the intent's open questions. Coverage new. Rigor Focused, as recorded at the intent review: the same scope, risk and provability; the one question was cheap to answer from the project files and one external source, which does not lower the rigor the change needs. Round 1: the round came back complete, so no corrected line and no second round.

## Isolation
none. idea.research carries no Isolation.

## Lines

### review-research · question 1 (which library renders the HTML export, and does it support footnotes without a new dependency?)
of: research › plan 2, report 3
Checked at `5d04c1e`. Reference: the plan's budget and stop condition for question 1, the report's sources, rules `research.sources-and-depth`, `evidence.validate-relative-to-claim`. Result: pass. Answered within its budget (20 of 30 minutes; the project files and the library's documentation at version 3.7, accessed 2026-11-04) to the confidence the decision needs: the fix is a configuration change, not new rendering code. Spot checks: the claim that the renderer is Python-Markdown 3.7, against `pyproject.toml` (`markdown = "3.7"`) and the lock file at `7c2e4a1`; the claim that the `footnotes` extension is built in and takes a configurable section heading, against the library's own documentation for 3.7; the claim that `notebook/export.py` enables only `tables` and `fenced_code`, read in the file at `7c2e4a1`, line 14. Observed (the configuration line, the pinned version) is kept apart from inferred (that enabling the extension renders the owner's note correctly, to be shown by the plan's test).

### review-research · question 2 (should the plain-text format carry footnotes as endnotes?)
of: research › plan 2; idea › intent v1
Checked at `5d04c1e`. Reference: the intent's open questions and the plan. Result: pass. Deferred by the owner with the objective, with its reopening condition recorded in the plan (the owner exports a note to text for a reader who needs the sources); nothing the decision rests on depends on it. No material gap for the decision, which is whether the fix is configuration or code; nothing puts the objective in question.

## Limitations
The extension was not tried on the owner's note during research; the plan's test will do that. One contradiction flagged, not treated as evidence: the owner recalled footnotes working "a year ago"; the repository history shows the renderer configuration unchanged since the first commit and no earlier note with footnotes, so the recollection is most likely of another tool.

---

*The idea now rests. Nothing records that: its intent, research and sequence are committed on `ideas`, no change names it, and the owner's attention is written nowhere. When the owner returns on 2026-12-01 ("Look at what is left of export-footnotes: the check command is done"), the routing layer reads the records and takes the message to idea.intent, because another change has delivered part of the objective; every action re-reads the idea's records on entry.*

---

# 2 · sequencing decision · idea.propose-sequence / single change

entry: 2
kind: sequencing decision
record: idea-ledger
idea: export-footnotes
action: idea.propose-sequence
route: single change
date: 2026-12-01
session: planner-20261201-1
source: the rewritten intent, the research, the sequence of 2026-11-04
purpose: record that the remaining work is one change, and why
authority: none needed
base: e5f3a02
summary: single change
decision: single change

## Why
One outcome remains: footnotes rendered in the HTML export, with notes without footnotes unchanged. It is one coherent result with one real-use proof (the owner's weekly publish), fits one governed execution and needs no part delivered separately; the regression test and the documentation are supporting work for the same outcome, not outcomes of their own. The sequence approved on 2026-11-04 had a second item, the pre-export check; change `export-check` delivered it on 2026-11-27 under its own idea, so no sequencing remains. Considered and not taken: keeping the sequence with item 2 shown as delivered, so that the roadmap would show the pair; rejected because the sequence's objective is now this one change's and a sequence of one item would exist for ceremony.

## Revisit
none foreseeable. Reopening question 2 of the intent (footnotes in the text format) would be a new idea, not a second item of this one.

---

# 3 · disposition · change.propose / meaning written

entry: 3
kind: disposition
record: idea-ledger
idea: export-footnotes
action: change.propose
route: meaning written
date: 2026-12-02
session: planner-20261202-1
source: the owner's approval and the change folder created at 2f7d8c4
purpose: record that the idea became a change, and where
authority: owner, 2026-12-02, "Approve the meaning as presented. Start now."
base: e5f3a02
summary: became change export-footnotes @ 2f7d8c4
outcome: became
target: change export-footnotes @ 2f7d8c4

## Why
The owner approved the meaning and chose "start now". The same transition created the branch `change/export-footnotes` from `main` at `e5f3a02`, its worktree, and the change folder `openspec/changes/export-footnotes/` there at `2f7d8c4` with the proposal and design, and wrote the change ledger's origin entry, which links back to this idea at `a6c91d2`. The idea's records stay on the `ideas` branch; nothing moves.

## How far it got
Not applicable: the idea became the change.
