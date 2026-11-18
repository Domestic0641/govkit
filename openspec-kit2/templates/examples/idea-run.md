# Idea artifact · idea export-footnotes · `ideas/export-footnotes/idea.md`

<!-- Example run (templates sitting, 2026-10-27, at the owner's request). The idea artifact of the imagined idea export-footnotes as it stood after each commit that rewrote it. An artifact entry is rewritten in place (write mode update), so the file holds one intent and, while the work is a sequence, one sequence; this run shows every version in order so the changes can be seen. Three versions: the intent of 2026-11-03, the sequence of 2026-11-04 added beside it, the intent rewritten on 2026-12-01 after another change delivered item 2. Between versions 2 and 3 the idea rested for a month with no record saying so (owner, 2026-10-27: no parked state and no resumption); the owner's return rewrote the intent, and every action re-read the records on entry. The summary line names the capability the objective concerns (the `export` spec), so other ideas and the routing layer find overlap from the front matter alone. -->

---

# version 1 · intent · idea.intent / pursue now

version: 1
kind: intent
record: idea
idea: export-footnotes
action: idea.intent
route: pursue now
date: 2026-11-03
session: planner-20261103-1
source: the problem as the owner described it and the supplied evidence; the project's specs and active changes
purpose: state the objective, its boundaries, the definition of done and the open questions, as approved
authority: owner, 2026-11-03, "Approved as written; pursue now."
base: 7c2e4a1
summary: Keep Markdown footnotes in the HTML export of the notebook CLI and warn before publishing when a note uses syntax the export will not carry; concerns the export capability (spec `export`); touches the shared renderer configuration in notebook/export.py and the export command; for the owner's weekly publish to a static site; intent approved, research next

## Objective
`notebook export --format html` keeps the footnotes of a note, and the owner knows before publishing when a note uses syntax the export will not carry. For the owner, who publishes a weekly reading note to a static site with `publish.sh`, and for anyone exporting notes that cite sources.

## Boundaries
Out: the plain-text format, which drops footnotes by design; the PDF format, which renders the HTML and so follows the footnote fix without work of its own; any change to how footnotes are written in notes; fixing the constructs a pre-export check would report. Constraints: the renderer configuration in `notebook/export.py` is shared by every export format, so nothing may change the output of notes without footnotes. Assumption: the project keeps Python-Markdown as its renderer.

## Definition of done
1. Done 1: exporting a note that contains footnote references and definitions to HTML produces a page in which every reference is a link to its footnote and the footnote definitions appear once, at the end — observed by: check (a test the task names)
2. Done 2: the owner's weekly publish of the reading note of 30 October 2026 shows its two footnotes on the published page — observed by: owner
3. Done 3: a note without footnotes exports to HTML byte for byte as before the change — observed by: check (a test the task names)
4. Done 4: `notebook export --check` lists, per note, the Markdown constructs the chosen format will not carry and exits non-zero when there are any — observed by: check (a test the task names)

## Measures of success
1. Success 1: exported notes with footnotes pass the site's HTML validation step in `publish.sh` — confirmed: at completion
2. Success 2: no footnote loss noticed in the weekly publish for four weeks after completion — confirmed: in real use
3. Success 3: the owner is warned by the check at least once before a note with unsupported syntax is published — confirmed: in real use

## Open questions
1. Question 1: which Markdown library renders the HTML export, and does it support footnotes without a new dependency? — now
2. Question 2: should the plain-text format carry footnotes as endnotes? — deferred (reopen when: the owner exports a note to text for a reader who needs the sources)

## Evidence at hand
The supplied report of 2026-11-03 in `ideas/export-footnotes/research.md`: the owner's observation of the lost footnotes in the 30 October reading note, with the input and the exported HTML.

---

*The intent is unchanged from version 1; the sequence entry is added beside it.*

# version 2 · sequence · idea.propose-sequence / sequence written

version: 2
kind: sequence
record: idea
idea: export-footnotes
action: idea.propose-sequence
route: sequence written
date: 2026-11-04
session: planner-20261104-1
source: the approved intent and the research report for question 1
purpose: record the minimum viable sequence of changes that reaches the objective, in dependency order
authority: owner, 2026-11-04, "Two items in that order, start with the footnotes. Go on to propose."
base: 7c2e4a1
summary: two items, footnotes first; item 1 chosen to start

## Roadmap objective
For the owner publishing notes to a static site: HTML export that neither loses what a note says nor surprises the author, starting with footnotes. Out: the plain-text format, changes to the note syntax, the site generator itself.

## Evidence and constraints
From the supplied report of 2026-11-03: the 30 October reading note loses both footnotes in HTML; the references stay as literal text. From the answered report of 2026-11-04 (question 1): the renderer is Python-Markdown 3.7 with the extensions `tables` and `fenced_code` enabled in `notebook/export.py`; the library ships a `footnotes` extension, so no new dependency is needed. Constraint: the renderer configuration is shared by every format. Decision approved with the objective: the plain-text format stays as it is.

## Simpler alternative considered
One change that enables the footnotes extension and nothing else. Rejected as the whole sequence because the owner also wants to know, before publishing, when a note uses syntax the export does not carry; that is a different outcome with its own proof, and it needs the construct inventory the footnote work produces.

## Items

### 1. Footnotes in HTML export
result: a note with footnotes exports to HTML with linked references and a footnotes section at the end; notes without footnotes export unchanged.
scope: in: the renderer configuration and its tests, the export documentation. Out: the text format, the PDF format's own code (it renders the HTML).
real-use-scenario: the owner runs `publish.sh` on the 30 October reading note and sees both footnotes on the page.
depends-on: none. It comes first because it fixes the reported loss and establishes the list of constructs the export supports.
key-research-findings: report of 2026-11-04, question 1: the `footnotes` extension is built in and configurable; the shared configuration means a regression test for footnote-free notes is needed.
decisions: enable the built-in extension rather than pre-processing footnotes in the project's own code.
open-questions: the heading text of the footnotes section, to be settled at propose.

### 2. Pre-export check for unsupported syntax
result: `notebook export --check` lists, per note, the Markdown constructs the chosen format will not carry, and exits non-zero when there are any.
scope: in: the check command, the construct inventory per format, its documentation. Out: fixing the constructs it reports.
real-use-scenario: `publish.sh` runs the check before exporting and the owner sees a warning for a note that uses a definition list.
depends-on: item 1, for the inventory of constructs the HTML export supports. It comes second because the check is only truthful once the HTML export's supported set is settled.
key-research-findings: report of 2026-11-04, question 1: Python-Markdown exposes the enabled extensions, from which the supported set can be read rather than maintained by hand.
decisions: the check reads the supported set from the renderer configuration; no second list.
open-questions: whether the check runs by default in `publish.sh` or only when asked.

## Decisions and rejected paths
Enable the built-in extension rather than write a footnote pre-processor: the library's extension is maintained upstream and the project has no rendering code of its own to keep. Rejected: switching renderer to one with footnotes on by default, because every existing export would change.

## Revision triggers
A change of renderer; the owner exporting to text for readers who need the sources; the site generator rejecting the footnote markup the extension produces.

## Owner approval
"Two items in that order, start with the footnotes. Go on to propose." The owner chose to start with item 1.

---

*The intent is rewritten whole: the objective, boundaries, done item 4 and success measure 3 that concerned the pre-export check are gone, since change `export-check` delivered it on 2026-11-27. No dated section is appended. The sequence entry of version 2 is replaced: the artifact carries no sequence entry for a single change, the commits keep version 2, and the sequencing decision of the same day in the ledger says the work is now a single change and why.*

# version 3 · intent · idea.intent / pursue now

version: 3
kind: intent
record: idea
idea: export-footnotes
action: idea.intent
route: pursue now
date: 2026-12-01
session: planner-20261201-1
source: the intent of version 1, the sequence of 2026-11-04 and the archived change export-check
purpose: rewrite the objective to what remains after another change delivered the check
authority: owner, 2026-12-01, "Yes, that is what is left. Pursue now."
base: e5f3a02
summary: Keep Markdown footnotes in the HTML export of the notebook CLI (linked references, a Notes section at the end, footnote-free notes unchanged); concerns the export capability (spec `export`); touches the shared renderer configuration in notebook/export.py, its tests and docs/export.md; the pre-export check is delivered by change export-check and is out; for the owner's weekly publish; narrowed on the owner's return, about to be proposed as one change

## Objective
`notebook export --format html` keeps the footnotes of a note: each reference in the text links to its footnote and the footnotes appear at the end of the page. For the owner, who publishes a weekly reading note to a static site with `publish.sh`, and for anyone exporting notes that cite sources.

## Boundaries
Out: the plain-text format, which drops footnotes by design; the PDF format, which renders the HTML and so follows this change without work of its own; any change to how footnotes are written in notes. The pre-export syntax check that was item 2 of this idea's sequence is out: change `export-check` delivered it on 2026-11-27. Constraints: the renderer configuration in `notebook/export.py` is shared by every export format, so nothing may change the output of notes without footnotes. Assumption: the project keeps Python-Markdown as its renderer.

## Definition of done
1. Done 1: exporting a note that contains footnote references and definitions to HTML produces a page in which every reference is a link to its footnote and the footnote definitions appear once, at the end — observed by: check (a test the task names)
2. Done 2: the owner's weekly publish of the reading note of 30 October 2026 shows its two footnotes on the published page — observed by: owner
3. Done 3: a note without footnotes exports to HTML byte for byte as before the change — observed by: check (a test the task names)

## Measures of success
1. Success 1: exported notes with footnotes pass the site's HTML validation step in `publish.sh` — confirmed: at completion
2. Success 2: no footnote loss noticed in the weekly publish for four weeks after completion — confirmed: in real use

## Open questions
1. Question 1: which Markdown library renders the HTML export, and does it support footnotes without a new dependency? — now
2. Question 2: should the plain-text format carry footnotes as endnotes? — deferred (reopen when: the owner exports a note to text for a reader who needs the sources)

## Evidence at hand
The supplied report of 2026-11-03 in `ideas/export-footnotes/research.md`: the owner's observation of the lost footnotes in the 30 October reading note, with the input and the exported HTML.

*No later version: on 2026-12-02 the idea became change `export-footnotes` (ledger disposition, `target: change export-footnotes @ 2f7d8c4`). The artifact stays here unchanged and the change's origin entry links back to it at `a6c91d2`.*
