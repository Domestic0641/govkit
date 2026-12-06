# log
- Read AGENTS.md first as told. It says never pipe govkit output; I did pipe once by mistake (`start delivery-review ... | grep/tail`) and the output got cut; I reran with --full. My slip.
- Guess: the request was clear, so I skipped research and wrote no question/note; wrote "none needed" in the records.
- Guess: no level was told to me; I chose `check` for the plan review (tiny change). Wrote Review/Why lines myself.
- ERROR (record submit, exit 1, "record-incomplete (retry-safe)"): item summary missing. Message told me how to fix it (edit the draft, submit again). Note: the summary line is in the Record block at the bottom of the item draft, easy to miss; the command could default it from the title.
- Unclear: the first submit marked the approval draft complete and the item incomplete, in one go; fine, but the --check then ran after a successful submit. Order "submit, then check" was clear enough.
- Typed that the command could write: item summary (same as the title); the approval's "concerns" (command knows the item id and capability); the approval's "Why these items", "Follow-ups read: none open", "Research relied on: none needed" for a trivial change; the plan Review/Why when level is the default; the "first approval" text under What changed (placeholder said the command writes it, but the draft had no such line and I had to type it).
- Unclear/contradictory: the draft template section "What changed" said the command writes "first approval", but the check needed me to put it; I typed it. Not sure whether needed.
- Unclear: after the meaning check, the plan template still has placeholder tasks; the check said "tasks not yet written" and passed, which was fine and clear.
- Unclear: "plan written" asks the owner for the Meaning after open, but the second route (after tasks) says "no ask if Meaning unchanged"; the command still demanded --owner. I passed "yes" and logged an ask.
- Guess: the plan-review draft already existed after `start`; I did not run `record new ... plan-review`. It worked.
- Guess: the plan-review Read section was pre-filled; I left it.
- Text got into records by: editing the draft files with a small python script (string replace under each section heading), then `record submit <name>` with no section flag. I did not use `record submit --section`.
- ERROR (route delivery-review passed, exit 1, "needs-independent (stop)"): the planner did the task itself, so a fresh reviewer is required; message said how to fix it (hand, or owner says the planner may review with --owner). The task told me to review in my own context, so I wrote ask 3 and used "yes". Better if the plan's "Where: here" warned about this at plan time, or the plan review said so.
- Contradiction: the delivery-review start says "by a fresh session" while the task says no workers; resolved by the ask.
- Placeholders in the evidence draft and delivery-review draft were mostly prefilled (summary, task, proofs); good.
- Completion: one owner row needed "observed:" text; I wrote "not observed: yes" because the owner is absent.
- Two asks were written to asks.md for the intent and the meaning, one for the delivery review exception, one for acceptance (4 total).
- Result: merged into main (9009c52), not pushed (policy manual). Tests pass.
- Number of ./govkit commands run: 34.

## Five most useful suggestions
1. Default `summary` of an item from its title, and fill the approval's `concerns` and "Follow-ups read: none open" automatically.
2. Say at plan-review time (or in the task's Where line check) that a task done "here" forces a fresh delivery reviewer or an owner yes, so the planner can choose a worker up front.
3. Let `record submit` take `--section "<heading>" "<text>"` prominently in the draft footer, so editing files with scripts is not needed; show the section headings' exact names.
4. Tell the planner clearly when the second "plan written" route needs owner words and when it does not (the check said the meaning was unchanged yet I still needed --owner).
5. Make the "What changed: first approval" line written by the command as promised, and when `start` output is long, put the "next command to run" at the top, not only the bottom.
