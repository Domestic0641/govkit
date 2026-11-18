# Idea ledger · idea export-footnotes · `ideas/export-footnotes/ledger.md`

<!-- Replacement drafted by the review workflow (S2, change draft-review-workflow): every review entry carries the `of` property and every line opens with its own `of:` line (HANDOFF §c item 7); the delivery review's one line became three, for its three review steps. Otherwise the templates sitting's example, unchanged. -->
<!-- Example run (templates sitting, 2026-10-26; rewritten in the propagation sitting, 2026-10-27, under the owner's decisions of that day: no parked state, no resumption, no re-scope or meaning reconfirmed entries, the research assessment as the research review's lines, the ledger renamed idea-ledger). The whole idea ledger of the imagined idea export-footnotes in the project notebook, every entry kind in the order the actions wrote it: idea.intent, idea.research, idea.propose-sequence (a two-item sequence); the idea then rests, with no entry saying so, until the owner returns a month later; idea.intent again (the intent rewritten to what remains after another change delivered item 2), idea.research (no research: no ledger entry), idea.propose-sequence (single change) and change.propose (reviewed, became). Each entry carries the header the helper writes, then its properties, then its body in the template's shape. The single examples under templates/examples/idea-ledger/ are these entries where the kinds coincide. -->

---

# 1 · review · idea.intent / pursue now

entry: 1
kind: review
record: idea-ledger
idea: export-footnotes
action: idea.intent
route: pursue now
date: 2026-11-03
session: planner-20261103-1
source: the objective developed with the owner; the intent written at 3a9e77b; the supplied report
purpose: check the objective before the owner approves it and the written intent after, so the intent says exactly what was approved
authority: owner, 2026-11-03, "Approved as written; pursue now."
base: 7c2e4a1
summary: both lines pass; the intent is approved and written
subject: intent
coverage: new
rigor: Focused
result: pass
of: idea › intent v1; research › report 1

## Coverage and rigor
Reviewed: the objective as developed in conversation, then the intent entry written at `3a9e77b` on the `ideas` branch, against the owner's approval of 2026-11-03. Coverage new: the first review of this idea. Rigor Focused: scope is one export format of a small tool; risk is that the renderer configuration is shared by three formats; reversibility easy; invalidated claims none; credible alternatives not yet developed (they wait for change.propose); direct provability of done items 1 and 3 by tests the plan will name, of done item 2 by the owner's publish. Focused rather than Verification because the single supplied observation is the only evidence of the problem and the shared configuration can affect every export. Round 1.

## Isolation
none. idea.intent carries no Isolation.

## Lines

### review-objective · the developed objective, before approval
of: the objective as developed; research › report 1
Checked at `7c2e4a1`, in conversation. Reference: the supplied report of 2026-11-03, the project's specs (`export` spec, which says nothing about footnotes), every other idea's summary and the list of active changes (none concerns the export capability), rules `planning.minimum-sufficiency`, `planning.unique-meaning`. Result: pass. The objective is sound for the owner's publishing use and unique at the objective layer: no other idea's summary names the export capability; the evidence and its limits are stated (one note, cause unknown); every done item and measure is an observable claim with its observer; two open questions are named, one deferred by the owner with a reopening condition.

### review-intent · the written intent
of: idea › intent v1
Checked at `3a9e77b`. Reference: the approval of 2026-11-03. Result: pass. The entry says what the owner approved: the objective and audience, the boundaries (text format out; no change to note syntax), done items 1 to 4, measures 1 to 3, questions 1 (now) and 2 (deferred), the pointer to the supplied report, and a summary line that names the `export` capability.

## Limitations
No later review covers the intent; this line is its fidelity proof. The supplied evidence was read, not reproduced.

---

# 2 · review · idea.research / research complete

entry: 2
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

# 3 · review · idea.propose-sequence / sequence written

entry: 3
kind: review
record: idea-ledger
idea: export-footnotes
action: idea.propose-sequence
route: sequence written
date: 2026-11-04
session: planner-20261104-1
source: the sequence written at 8e21f6a, against the owner's approval
purpose: check the written sequence says what the owner approved
authority: owner, 2026-11-04, "Two items in that order, start with the footnotes. Go on to propose."
base: 7c2e4a1
summary: corrected once (item 2's dependency line); pass after the correction
subject: sequence
coverage: new
rigor: Focused
result: corrected
of: idea › sequence v2; idea › intent v1; research › report 3

## Coverage and rigor
Reviewed: the sequence entry written at `8e21f6a` on the `ideas` branch, against the owner's approval of 2026-11-04. Coverage new. Rigor Focused, as recorded: two items, the second depending on the first's construct inventory; the risk of a wrong order is small and reversible, the shared-configuration risk of item 1 stands. Round 1.

## Isolation
none. idea.propose-sequence carries no Isolation.

## Lines

### review-sequence · the written sequence
of: idea › sequence v2; idea › intent v1; research › report 3
Checked at `8e21f6a`. Reference: the approval of 2026-11-04, the research report for question 1, rules `roadmap.sequencing`, `planning.change-boundaries`. Result: corrected, attempt 1. Found: item 2's `depends-on` line said "none", while the conversation and the approved order rest on item 2 needing item 1's construct inventory; a fidelity defect in the written entry, not a change of the sequence. Changed: the line now reads "item 1, for the inventory of constructs the HTML export supports", with the reason it comes second. Rechecked: every item has a result, scope, real-use scenario, dependencies and at least one key research finding; the order follows the real dependency; the simpler alternative (one change) is recorded with why it was not chosen; item 1 is marked as the owner's start.

## Limitations
None beyond the research's: the sequence rests on one answered question.

---

*The idea now rests. Nothing records that: its intent, research and sequence are committed on `ideas`, no change names it, and the owner's attention is written nowhere. When the owner returns on 2026-12-01 ("Look at what is left of export-footnotes: the check command is done"), the routing layer reads the records and takes the message to idea.intent, because another change has delivered part of the objective; every action re-reads the idea's records on entry.*

---

# 4 · review · idea.intent / pursue now

entry: 4
kind: review
record: idea-ledger
idea: export-footnotes
action: idea.intent
route: pursue now
date: 2026-12-01
session: planner-20261201-1
source: the intent of 2026-11-03, the sequence of 2026-11-04 and the archived change export-check; the narrowed objective; the intent rewritten at f02b7e4
purpose: check the narrowed objective before approval and the rewritten intent after
authority: owner, 2026-12-01, "Yes, that is what is left. Pursue now."
base: e5f3a02
summary: both lines pass; the intent is rewritten to what remains after export-check delivered item 2
subject: intent
coverage: bounded
rigor: Focused
result: pass
of: idea › intent v3; idea › sequence v2

## Coverage and rigor
Reviewed: the objective as narrowed in conversation, then the intent rewritten at `f02b7e4` on the `ideas` branch, against the owner's approval of 2026-12-01. Coverage bounded: the objective is the approved one of 2026-11-03 with the pre-export check removed, since change `export-check` (idea `export-check`, completed 2026-11-27, `main` at `b91d0f3`) delivered it; the result and framing of what remains are unchanged. Rigor Focused, unchanged: the shared configuration and the absence of export tests still hold at `e5f3a02`. Round 1 of a new count, opened by the owner's direction.

## Isolation
none.

## Lines

### review-objective · the narrowed objective, before approval
of: the objective as narrowed; idea › intent v1; idea › sequence v2
Checked at `e5f3a02`, in conversation. Reference: the intent of 2026-11-03, the sequence of 2026-11-04 (item 2's result and scope), the archived change `export-check` (its specs and completion entry), every other idea's summary, rule `planning.minimum-sufficiency`. Result: pass. What `export-check` took on is item 2 of the sequence, "Pre-export check for unsupported syntax": the `notebook export --check` command, the construct inventory per format read from the renderer configuration, and its documentation; it built the inventory from the configuration directly, so the dependency on item 1 no longer exists and nothing of item 2 is left to deliver here. What remains is sound and still unique: no other idea's summary names footnotes or the export capability; done items 1 to 3 and measures 1 and 2 concern the footnotes only; done item 4 and measure 3 are delivered elsewhere and go; question 2 stays deferred; the boundaries now name the check as out.

### review-intent · the rewritten intent
of: idea › intent v3
Checked at `f02b7e4`. Reference: the approval of 2026-12-01. Result: pass. The entry is the whole statement rewritten in place, no dated addendum; it says exactly what the owner approved, keeps the slug and path, and its summary line says the check is delivered elsewhere and names the `export` capability.

## Limitations
None. (No ledger entry follows from idea.research on this pass: it takes the "no research" route, writing a plan entry that says the evidence at hand and the answered report of 2026-11-04 resolve the decision and question 2 stays deferred; that route leaves before the review step.)

---

# 5 · sequencing decision · idea.propose-sequence / single change

entry: 5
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

# 6 · review · change.propose / meaning written

entry: 6
kind: review
record: idea-ledger
idea: export-footnotes
action: change.propose
route: meaning written
date: 2026-12-02
session: planner-20261202-1
source: the intent, the reports and the sequencing decision at 9b3e5f1; the solution as presented; the proposal and design written at 2f7d8c4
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

---

# 7 · disposition · change.propose / meaning written

entry: 7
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
The owner approved the meaning and chose "start now". The same transition created the branch `change/export-footnotes` from `main` at `e5f3a02`, its worktree, and the change folder `openspec/changes/export-footnotes/` there at `2f7d8c4` with the proposal and design, and wrote the change ledger's origin entry, which links back to this idea at `9b3e5f1`. The idea's records stay on the `ideas` branch; nothing moves.

## How far it got
Not applicable: the idea became the change.
