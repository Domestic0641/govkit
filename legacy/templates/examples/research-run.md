# Research artifact · idea export-footnotes · `ideas/export-footnotes/research.md`

<!-- Example run (templates sitting, 2026-10-27, at the owner's request). The research artifact of the imagined idea export-footnotes, every entry in the order it was written: the supplied report recorded with the intent (idea.intent, no plan, no approval), the plan of the one research round and the answered report for its question (idea.research, the plan's question ticked when the report answered it), and the second plan written on the owner's return a month later, which says no research is needed (the idea rested in between, with no record saying so; owner, 2026-10-27). The verdict on a round is the research review's lines in the idea ledger, one per question, not a separate entry. Reports are appended and never edited; a plan is ticked (write mode tick). -->

---

# 1 · report · idea.intent / pursue now

entry: 1
kind: report
record: research
idea: export-footnotes
action: idea.intent
route: pursue now
date: 2026-11-03
session: planner-20261103-1
source: the note and the exported HTML the owner supplied
purpose: preserve the evidence that arrived with the idea, saying what it shows and does not
authority: none needed (evidence is not meaning)
base: 7c2e4a1
summary: the HTML export drops footnotes; the cause is open
basis: supplied

## Answers
The owner observed, on 2026-11-02 after the weekly publish, that the reading note of 30 October 2026 (`notes/2026-10-30-reading.md`) lost both of its footnotes in the HTML export. The note contains two references, `[^1]` and `[^2]`, and two definitions at the end of the file. The exported page, produced by `publish.sh` running `notebook export --format html --out site/notes/`, shows the reference markers as literal text and contains no footnote section. The owner supplied the note and the exported HTML; both are kept beside this report as `evidence/2026-11-03-reading-note.md` and `evidence/2026-11-03-reading-note.html`.

Observed: the two files above, and the command `publish.sh` ran, taken from the script. Inferred, not observed: that every note with footnotes is affected; the owner has published one such note so far.

What the evidence shows: the HTML export, as run on 2026-11-02 on the owner's machine, does not render Markdown footnotes. What it does not show: which component drops them (the renderer, its configuration, or a step in `publish.sh`), whether the PDF and text formats are affected, and whether the behaviour is new; the owner did not use footnotes before October. Confidence that the loss is real: high, from the files. Open: the cause, which research question 1 of the intent is for.

Sanitized: the note's text is the owner's own and contains no personal data; the site's path on the owner's machine is not recorded.

## Supersedes
none

---

# 2 · plan · idea.research / research complete

entry: 2
kind: plan
record: research
idea: export-footnotes
action: idea.research
route: research complete
date: 2026-11-03
session: planner-20261103-2
source: the intent's open questions and the supplied report (entry 1)
purpose: plan the smallest research that settles the decision each question serves
authority: owner, 2026-11-03, "Approved as written; pursue now." (the open questions, approved with the objective)
base: 7c2e4a1
summary: one question answered here within 30 minutes; one deferred

*As committed on 2026-11-04 by the "research complete" route, with question 1 ticked by the report below; it was drafted the day before with the box empty.*

## Questions
- [x] Question 1: which Markdown library renders the HTML export, and does it support footnotes without a new dependency? Decision served: whether the fix is a configuration change or new rendering code, which decides the size of the change and whether a sequence is needed. Sources and methods: inspect `notebook/export.py`, `pyproject.toml` and the lock file; the library's documentation for its footnote support and configuration, with version pinned to the one installed. Budget: 30 minutes, the project files and one external source. Stop condition: the library and version are known and its footnote support is confirmed or ruled out from its own documentation. Answered here.
- [ ] Question 2: should the plain-text format carry footnotes as endnotes? Deferred by the owner; reopen when the owner exports a note to text for a reader who needs the sources.

---

# 3 · report · idea.research / research complete

entry: 3
kind: report
record: research
idea: export-footnotes
action: idea.research
route: research complete
date: 2026-11-04
session: planner-20261103-2
source: the project files and the renderer's documentation, for question 1 of entry 2
purpose: answer which library renders the export and whether it supports footnotes
authority: none needed (evidence is not meaning; the question was approved with the objective)
base: 7c2e4a1
summary: Python-Markdown 3.7; built-in footnotes extension; a configuration change
basis: answered
outcome: answered

## Answers
Question 1. The HTML export is rendered by Python-Markdown, pinned at version 3.7 in `pyproject.toml` (`markdown = "3.7"`) and the lock file at `7c2e4a1`. `notebook/export.py` line 14 builds one renderer for every format with `extensions=["tables", "fenced_code"]`; the PDF format passes the HTML this renderer produces to an external tool, and the text format strips markup after rendering. The library ships a `footnotes` extension, enabled by name in the same list, which renders `[^n]` references as links and the definitions as a section at the end, with a configurable section title (library documentation for 3.7, section "Footnotes", accessed 2026-11-04). No new dependency is needed; the fix is a configuration change.

Observed: the version pin, the configuration line and the library documentation. Inferred: that enabling the extension renders the owner's note correctly; not tried in this round, left to the plan's test. Counterevidence looked for: none found; the library's changelog shows the extension present since 2.x. Applicability: the project's version is the one documented. Confidence: high for the cause and the method. Remaining open: the heading text of the footnotes section, a decision for propose, and the PDF format's output, which was not exported in this round.

Spent: 20 of 30 minutes; sources: the three project files and one external page.

## Supersedes
none

---

# 4 · plan · idea.research / no research

entry: 4
kind: plan
record: research
idea: export-footnotes
action: idea.research
route: no research
date: 2026-12-01
session: planner-20261201-1
source: the rewritten intent and entry 3, rechecked at e5f3a02
purpose: decide whether the idea, on the owner's return, needs more research
authority: owner, 2026-12-01, "Yes, that is what is left. Pursue now." (the open questions, re-approved with the rewritten intent)
base: e5f3a02
summary: no research needed; question 2 stays deferred

## Questions
No research needed. Question 1 is answered by the report of 2026-11-04 and the answer still holds at `e5f3a02` (the version pin and the configuration line are unchanged; change `export-check` reads the configuration and did not alter it). Question 2 stays deferred by the owner, with the same reopening condition. The rewrite of the intent the same day removed nothing that research had answered and added no question.

- [x] Question 1: answered by the report of 2026-11-04; rechecked at `e5f3a02`.
- [ ] Question 2: deferred; reopen when the owner exports a note to text for a reader who needs the sources.
