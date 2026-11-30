# 1 · review · idea.research / research complete

<!-- Corrected by change change-write-and-planning-review (roadmap item C4, design D14; finding F5 of change adopt-outcome-cards): this file held change.propose's review entry, of steps that item M3 removed. It is now the idea ledger's one review entry, idea.research's research review, entry 1 of the idea-ledger run, word for word. Its lines are one per research question. -->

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
