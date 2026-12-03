<!-- draft (agent), 2026-10-25 (owner decision after the planning 5a audit); properties above the body 2026-10-26 (templates sitting: the "Decision" heading became the `decision` property). Written by idea.propose-sequence's "single change" route when the work is one change; no approval needed (the owner sees the decision at change.propose and can send it back through "several after all"). When the work is a sequence, no sequencing decision entry is written: the sequence entry itself records the decision. Header written by the helper as front matter (owner, 2026-10-27): the lines from entry or version to summary; the entry's declared properties follow in the same block, so the whole block is one queryable record. Properties: decision. Replace each instruction line with the content. -->

entry: <number, chronological in this ledger>
kind: sequencing decision
record: idea-ledger
idea: <slug>
action: <the action that wrote it>
route: <the route it left by>
date: <yyyy-mm-dd>
session: <session id>
source: <what the action read or worked on>
purpose: <what it set out to do, and why>
authority: <the owner's words it rests on, or none needed>
base: <commit observed at entry>
summary: <the result, in one line>
decision: single change
of: <the review entry and line this decision resolves, or none>

## Why
Why one change is sufficient: the one outcome it delivers, and why no part needs separate delivery (rules `planning.change-boundaries`, `roadmap.sequencing`). Name any alternative sequencing considered and why it was not taken.

## Revisit
What would make this several changes after all, if anything is already foreseeable; otherwise none.

## Self-check
In two short parts. Checked: the objective and the research against `planning.change-boundaries`, and what was compared. Uncertain: what could not be established, or none. When nothing is uncertain, one line is enough: `clean: <what you checked>`.
