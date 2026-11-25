<!-- draft (agent), from the earlier Contents text. 2026-10-26 (templates sitting): Properties: none declared; write mode tick (a question is ticked when its report answers it). Written by idea.research (research-needed, plan-questions); units read by research.execute (Sb). Header written by the helper as front matter (owner, 2026-10-27): the lines from entry or version to summary; the entry's declared properties follow in the same block, so the whole block is one queryable record. Replace each instruction line with the content. -->

entry: <number, chronological in this artifact>
kind: plan
record: research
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

## Execution direction
The owner's direction on how the research is done (who answers which unit, how many sessions run, on which model and reasoning, and constraints given for the work), quoted in the owner's words and citing the entry that holds them, kept apart from the planner's realisation of them. Every unit's packet carries this section. With no direction: none.

## Questions
For each unit of questions, a section `### Unit <name>` (lowercase words joined by hyphens), which is the unit's packet as `osgk research.execute <slug> --unit <name>` prints it: a line `Where: here, <reason>` or `Where: fresh, <reason>` (the hand-on choice and its reason, as "Where each question is answered" decides it); each question as a tick item with the decision it serves; sources and methods; budget and stop condition; and a last line `What to return: …`. A unit's report entries are drafted in `ideas/<slug>/research/<name>.md` and folded into this artifact by idea.research's route `research complete`. A question the owner deferred: deferred, with the condition that reopens it.
Or: "no research needed" and why (the evidence at hand resolves the decision, or the open questions are deferred).
When the plan admits an experiment, the gate record, as the experiment gate asks for it: the decision, action or risk the result can change; the likely and the consequential results and their value; the cheapest evidence that distinguishes the outcomes; the total effort; the next evidence stage and its signal; the stop point; and each measure's definition before selection.
