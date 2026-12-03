<!-- draft (agent), 2026-10-25, from the earlier Contents text and the owner's decision that the intent defines acceptance. Header written by the helper as front matter (owner, 2026-10-27): the lines from entry or version to summary; the entry's declared properties follow in the same block, so the whole block is one queryable record. Written by idea.intent's write step exactly as the owner approved it. 2026-10-26 (templates sitting): Properties: none declared; write mode update (the whole entry is rewritten in place when the owner returns to the idea or a correction reaches the objective; the ledger holds the history; no state is written on it, owner 2026-10-27). The `summary` line is the idea's current summary for every other action and the routing layer: the one place an agent reads to find related targets or overlapping work without opening the body (owner, 2026-10-27). Replace each instruction line with the content. -->

version: <number, each rewrite of this entry>
kind: intent
record: idea
idea: <slug>
action: <the action that wrote it>
route: <the route it left by>
date: <yyyy-mm-dd>
session: <session id>
source: <what the action read or worked on>
purpose: <what it set out to do, and why>
authority: <the owner's words it rests on, or none needed>
base: <commit observed at entry>
summary: <the idea as it stands now, in one paragraph: what it is for, which capabilities or specs the objective concerns, what it touches, what state it is in; rewritten with every version; read by other actions and the routing layer, as the fact idea.summary, to find related targets and overlapping work>

## Objective
The outcome the owner wants, in their terms, and who it is for. One or two sentences.

## Boundaries
What is deliberately out, non-goals, and the constraints and assumptions the objective rests on.

## Definition of done
Numbered. Each item one observable claim about what will be true when the change is complete, and who observes it: the owner, or a check that a task will name. Each item is marked must-have or nice-to-have. Only the owner adds to or changes this list, through this entry.

1. Done 1 (must-have | nice-to-have): <claim> — observed by: owner | check | lifecycle

## Measures of success
Numbered. How we will know the objective was achieved. Say for each whether it can be confirmed at completion or only in real use afterwards; the latter are recorded pending at completion and confirmed or reopened later.

1. Success 1: <measure> — confirmed: at completion | in real use

## Open questions
Numbered. What research should settle before a solution is proposed. The owner approves these with the objective and may mark any as deferred; idea.research decides, with any supplied evidence in front of it, whether to answer them now, not at all, or later.

1. Question 1: <question> — now | deferred (reopen when: <condition>)

## Evidence at hand
"none", or a pointer to the supplied research report entry recorded with this intent.

## Owner answers
`approval: answered: "<words>"`; other lines `answered: "<words>"` or `dropped`; or `none`.

## Self-check
Written after the entry, in three short parts. Checked: the list "A sound objective" on the card, item by item, and the ideas, changes and proposed ideas compared for overlap, with the judgment on each. Uncertain: what could not be established, or none. Differs from the approval: how the written entry differs from what the owner approved, or no difference. When nothing is uncertain and nothing differs, one line is enough: `clean: <what you checked>`.
