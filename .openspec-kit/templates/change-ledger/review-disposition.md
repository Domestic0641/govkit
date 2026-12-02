<!-- draft (agent), drafted by the review workflow (S2 of change draft-review-workflow, 2026-11-09; HANDOFF §c items 7, 11, 14 and 30). One entry per run of review.dispose, drafted as the procedure runs and committed by the one route it takes. It records how the open lines of one or more review entries, and any blocker, were disposed; the review entries themselves are never edited (item 11), and the action a line is addressed to records the resolution in its own review entry. The name is `review disposition`, not `disposition`, which in the idea ledger records an idea's outcome (for-owner Q1). Header written by the helper as front matter: the lines from entry to summary; the declared properties follow in the same block. Properties: of (the review entries and line numbers disposed, and any blocker: `review 3 lines 2, 4; blocker 5`), reach (written by the route from the route taken: the earliest layer any accepted line reaches), authority (written by record-header: it points to this entry's Owner direction section, where the owner's words are), coverage (bounded | effectively new, the coverage set for the correction; `effectively new` is a proposal until the owner's yes at the proposing action), round (written by the route: the round the kit counted, rule review.correction-routing; read it as this correction's place in the count, 1 after any owner turn), route (the one route taken, as the header's `route` also names it). The disposition's execution-stop line says whether a live execution was stopped. Replace each instruction line with the content. -->

entry: <number, chronological in this ledger>
kind: review disposition
record: change-ledger
change: <name>
action: review.dispose
route: <the one route taken: revise objective | more research | revise sequence | revise meaning | correct plan | rework | resume>
date: <yyyy-mm-dd>
session: <session id>
source: <the review entries and lines, and any blocker, read; the records they concern>
purpose: <what it set out to decide, and why>
authority: the Owner direction section of this entry (written by record-header)
base: <commit observed at entry>
summary: <the result, in one line>
of: <the review entries and line numbers disposed, and any blocker, for example `review 3 lines 2, 4; blocker 5`; written by record-header from the `of:` line of each section under Lines, so give the section lines and leave this option out (written by record-header)>
reach: <written by the route from the route taken>
coverage: bounded | effectively new
round: <n> (written by the route)

## Lines
One section per line disposed, in the order of the review entries, each a readable section and never a table. Each section opens with `of:` naming the review entry and line (or the blocker) it disposes, then:
- **Source**: the review step that raised it, the owner's feedback, or the blocker's action and step; kept apart from this entry's own assessment.
- **Assessment**: the concern or alternative stated; the claim verified against the records; what the response would change and every requirement, behaviour, dependency, proof and risk directly affected; the approved decisions, evidence and rejected paths it touches.
- **Disposition**: accepted, narrowed (what is accepted and what is not) or rejected, with the reason; a rejected separate outcome names the idea it becomes through the owner; a wrong proof item replaced by one that proves the same claim, as `` Replaced proof: `old` → `new` ``.
- **Class and reach**: fidelity | substance; objective | research | sequence | meaning | plan | delivery; the action addressed, and the exact realization accepted where there is one.
- **Affected surfaces and authority**: the exact affected-surface set the correction and its later review will use; the authority the correction rests on (the recorded approval it stays within, or the approval the proposing action must ask).
- **Sequence impact** (when the line could change the plan's or the sequence's meaning): none; the current item's result, scope or dependencies; the sequence itself.

## Owner direction
Optional: left out means none.
Any direction the owner gave during this correction, in the owner's words, each citing the message it came in; or none.

## Route
The one route taken, to the earliest action any accepted line reaches, and why that layer; the coverage set for the correction and, for effectively new, the reason and the owner question the proposing action will ask; whether a live execution was stopped by the route's command, and at which commit; the other open lines of this change still waiting in their review entries and the action each is addressed to.

## Limitations
Optional: left out means none.
What was not verified and why.
