# 2 · plan · idea.research / research complete

<!-- Example (templates sitting, 2026-10-26): the one research round of the idea export-footnotes. The supplied report settled nothing about the renderer, so question 1 was answered in this context; question 2 stays deferred as the owner marked it. -->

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

## Questions
- [x] Question 1: which Markdown library renders the HTML export, and does it support footnotes without a new dependency? Decision served: whether the fix is a configuration change or new rendering code, which decides the size of the change and whether a sequence is needed. Sources and methods: inspect `notebook/export.py`, `pyproject.toml` and the lock file; the library's documentation for its footnote support and configuration, with version pinned to the one installed. Budget: 30 minutes, the project files and one external source. Stop condition: the library and version are known and its footnote support is confirmed or ruled out from its own documentation. Answered here.
- [ ] Question 2: should the plain-text format carry footnotes as endnotes? Deferred by the owner; reopen when the owner exports a note to text for a reader who needs the sources.
