<!-- draft (agent), from the earlier Contents text. 2026-10-26 (templates sitting): instruction lines brought in line with what change.propose's "meaning written" route writes (drafts/planning.md): the idea, and for a sequence item the item at the sequence commit read with the decisions, constraints, dependencies and predecessor evidence the change inherits and the sequence's review state. Properties (owner, 2026-10-27, change for-owner Q5; declared by the frame draft's origin entry): change and summary are the header's own lines, idea (the idea's slug on the `ideas` branch), item (the sequence item, or none for a single change), planning-only (the owner's 'plan only' or a planning-only exception, or none). First entry of the change ledger; attribution, not a second lifecycle cursor (rule roadmap.relationship): this entry alone makes a sequence item underway. Header written by the helper as front matter (owner, 2026-10-27): the lines from entry or version to summary; the entry's declared properties follow in the same block, so the whole block is one queryable record. Replace each instruction line with the content. -->

entry: <number, chronological in this ledger>
kind: origin
record: change-ledger
change: <name>
action: <the action that wrote it>
route: <the route it left by>
date: <yyyy-mm-dd>
session: <session id>
source: <what the action read or worked on>
purpose: <what it set out to do, and why>
authority: <the owner's words it rests on, or none needed>
base: <commit observed at entry>
summary: <the result, in one line>
idea: <the idea's slug on the `ideas` branch>
item: <the sequence item, or none for a single change>
planning-only: <the owner's 'plan only', in the owner's words; or a planning-only exception ahead of an unmet prerequisite, naming the prerequisite, the reason, the planning-only effect and the later condition for going further; or none>

## Idea
(written by record-header) The idea (its slug on the `ideas` branch) and the commit of its records this change was created from: the intent, the research and the sequencing decision or sequence read.

## Roadmap item
(written by record-header) The origin item at the sequence commit it was read at, or none (a single change: name the sequencing decision entry). For an item: the decisions, the genuine constraints and dependencies and the predecessor evidence the change inherits, and the sequence's actual review state as recorded.
