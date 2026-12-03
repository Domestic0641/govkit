<!-- draft (agent); corrected 2026-10-25 (owner, planning Q3 and Q9); properties above the body 2026-10-26 (templates sitting, owner request 3: the "Outcome" and "Target" headings became the `outcome` and `target` properties); parked removed 2026-10-27 (owner: no parked state, no resumption, no state property; an idea's state is derived from its records, and an idea with an intent and no change naming it is not started on). Written by change.propose's "meaning written" route (became) and "withdraw" route (withdrawn), by the route elsewhere route of the idea's own action when another target has taken its content (absorbed, superseded), and by change.complete's archived route when the owner confirms a sequence's objective is realized (realized). "became": the same transition created the change folder (change.propose's write step, once the meaning is approved); the idea's records stay on the `ideas` branch and the change's origin entry links back to them; nothing moves. "absorbed": into an existing target, through that target's own update path. "realized": the owner confirms the sequence's objective is achieved, at the last item's completion (owner, 2026-10-25). Header written by the helper as front matter (owner, 2026-10-27): the lines from entry or version to summary; the entry's declared properties follow in the same block, so the whole block is one queryable record. Properties: outcome, target (became or absorbed: the target kind and name, and the commit that created or linked it; otherwise none). Replace each instruction line with the content. -->

entry: <number, chronological in this ledger>
kind: disposition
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
outcome: withdrawn | became | absorbed | superseded | realized
target: none | <kind> <name> @ <commit>

## Why
The owner's reason, or the decision that led here.

## How far it got
withdrawn: the last entry written (intent, research, sequence), what was still open, and what was learned. became, absorbed, superseded, realized: not applicable.

## Trace
The rows are written by record-header, one per part the idea has, with each cell empty for you to fill. withdrawn, absorbed, superseded: required, with no empty cell. became, realized: not applicable. One row per part of the idea, from the headings of its intent, its research and its sequence. A part the idea does not have gets no row. No cell is left empty.

| Part | Where it now lives |
|---|---|
| Objective | <target> @ <commit>, or dropped: "<the owner's words>" |
| Boundaries | |
| Done 1: <claim> | |
| Success 1: <measure> | |
| Question 1: <question> | |
| Evidence at hand | |
| Research report <n>: <title> | |
| Sequence objective | |
| Sequence evidence and constraints | |
| Simpler alternative considered | |
| Item <n>: <short name> | |
| Sequence decisions and rejected paths | |
| Revision triggers | |

## Other open items
Each open follow-up for this idea, by its id: done (what took it), pointed (the idea or change it is now for), or dropped with the owner's words. Each unconfirmed follow-up this idea raised, by its id: confirmed (the target it is for) or dropped with the owner's words. Each open review line: the id of the follow-up it became, or dropped with the owner's words. "none" when there are none. Required for every closing outcome.
