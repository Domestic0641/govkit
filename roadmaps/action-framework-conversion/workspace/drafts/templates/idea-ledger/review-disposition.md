<!-- draft (agent), drafted by the review workflow (S2 of change draft-review-workflow, 2026-11-09; HANDOFF §c items 7, 11, 14 and 30). One entry per run of review.dispose whose lines were raised against the idea (a review entry of idea.intent, idea.research, idea.propose-sequence or change.propose in this ledger), drafted as the procedure runs and committed by the one route it takes. It records how the open lines of one or more review entries, and any blocker, were disposed; the review entries themselves are never edited (item 11), and the action a line is addressed to records the resolution in its own review entry. The name is `review disposition`, not `disposition`: that entry of this ledger records the idea's outcome (withdrawn, became, absorbed, realized) and is never used for a finding (for-owner Q1). Header written by the helper as front matter: the lines from entry to summary; the declared properties follow in the same block. Properties: of (the review entries and line numbers disposed, and any blocker: `review 3 lines 2, 4; blocker 5`), reach (the earliest layer any accepted line reaches: objective | research | sequence | meaning | plan | delivery | none), coverage (bounded | effectively new, the coverage set for the correction; `effectively new` is a proposal until the owner's yes at the proposing action), round (the round number within the current count, and whether this run stopped at the limit), route (the one route taken, as the header's `route` also names it). No execution is live while an idea is planned, so no execution-stop line applies. Replace each instruction line with the content. -->

entry: <number, chronological in this ledger>
kind: review disposition
record: idea-ledger
idea: <slug>
action: review.dispose
route: <the one route taken: revise objective | more research | revise sequence | revise meaning | resume>
date: <yyyy-mm-dd>
session: <session id>
source: <the review entries and lines, and any blocker, read; the records they concern>
purpose: <what it set out to decide, and why>
authority: <the owner's words it rests on, or none needed>
base: <commit observed at entry>
summary: <the result, in one line>
of: <the review entries and line numbers disposed, and any blocker, for example `review 3 lines 2, 4; blocker 5`>
reach: objective | research | sequence | meaning | none
coverage: bounded | effectively new
round: <n> of the current count; stopped at the limit: yes | no

## Round
The round number within the current count and what opened the count (the first review, or the owner's direction that reset it, quoted or referenced); whether this run reached the limit and stopped for the owner, and, when it did, the owner's decision: continue with another round, or the owner's own decisions on the open lines.

## Lines
One section per line disposed, in the order of the review entries, each a readable section and never a table. Each section opens with `of:` naming the review entry and line (or the blocker) it disposes, then:
- **Source**: the review step that raised it, the owner's feedback, or the blocker's action and step; kept apart from this entry's own assessment.
- **Assessment**: the concern or alternative stated; the claim verified against the records; what the response would change and every requirement, behaviour, dependency, proof and risk directly affected; the approved decisions, evidence and rejected paths it touches.
- **Disposition**: accepted, narrowed (what is accepted and what is not) or rejected, with the reason; a rejected separate outcome names the idea it becomes through the owner.
- **Class and reach**: fidelity | substance; objective | research | sequence | meaning; the action addressed, and the exact realization accepted where there is one.
- **Affected surfaces and authority**: the exact affected-surface set the correction and its later review will use; the authority the correction rests on (the recorded approval it stays within, or the approval the proposing action must ask).
- **Sequence impact** (when the line could change the plan's or the sequence's meaning): none; the current item's result, scope or dependencies; the sequence itself.

## Route
The one route taken, to the earliest action any accepted line reaches, and why that layer; the coverage set for the correction and, for effectively new, the reason and the owner question the proposing action will ask; for a line reaching the sequence that idea.propose-sequence resolves as a single change, the sequencing decision entry that records the resolution; the other open lines of this idea still waiting in their review entries and the action each is addressed to.

## Limitations
What was not verified and why.
