# Commands that could carry more of the rule text

The owner asked, while this plan was being written (2026-11-20), that commands which could let the rules be slimmed further be made part of this change. This list is that part. Each entry names text that this change kept only because no command holds the boundary, and the command or check that could hold it.

**This change builds none of them.** Its confirmed boundary is that no command's behaviour changes. Each entry is a candidate for the owner and the roadmap to decide. The byte figures are the kept text in the reduced rules, and they are estimates from reading. None of the entries was checked against the code for cost or for edge cases.

## Candidates

1. **A closing route that refuses an incomplete close.** The route command of a close (an idea's disposition, `change.complete`'s archive) would refuse when the trace table has an empty cell, when a follow-up the target raised is `unconfirmed`, or when a follow-up for the target is `open`.
   - Frees: `routing.close-with-a-trace` ("Empty cells", "Other open items"), `routing.follow-up-outcomes` ("The closing rule"), and "Before a close" in preambles `open-items` and `follow-ups`. About 1.8 KB, of which 0.6 KB is in the static text.
   - Each rule would keep one sentence saying what to do when the route refuses.
2. **A guard on writes in a session.** A harness hook would refuse a repository write in a session with no label, and a write outside the label's target. It is already a condition on roadmap item Sb.
   - Frees: `routing.focus` ("No label", "Check before acting", the last bullet of "Switches"). About 1.6 KB of static text.
3. **`osgk follow-up add` checks the note.** The command would refuse a note that lacks one of the nine headings, and print them.
   - Frees: the list of headings in preamble `follow-ups`. About 0.5 KB of static text. A worker still needs the headings in its own card, since it does not run the command.
4. **`osgk session start` prints the approval table when it refuses.** The command already refuses a launch that no approval covers. Its refusal would show which owner act covers which launch.
   - Frees: the table in `sessions.launches` ("Who approves which launch"). About 1.0 KB.
5. **`review.dispose`'s route command counts the rounds.** Helper `ledger-query` already reports rounds. The route command would refuse to route on the third round that has no owner direction.
   - Frees: `review.correction-routing` ("The round count", "The limit stops for the owner"). About 0.9 KB.
6. **`branch-cleanup` takes the whole inventory.** Its read-only run would list every leftover that `sessions.cleanup` names (merged branches, stale worktrees, open sessions of closed targets, orphaned follow-ups, proposed ideas nothing took up), each with a recommendation.
   - Frees: `sessions.cleanup` ("Listed with a recommendation", "Never removed"). About 0.9 KB.
7. **The record command checks an entry's required values.** `osgk record` would refuse a review entry whose first line lacks a rigor and a coverage value, and an evidence entry whose obligations lack one of the four terminal results.
   - Frees: part of `review.rigor` ("Record rigor and coverage first") and of `verification.observable-completion` ("One honest terminal result"). About 0.6 KB. The meanings of the values stay in the rules.
8. **`osgk session-label set` for DIRECT asks for the scope.** The command would refuse a DIRECT label without a scope, and print the reminder to say the scope back first.
   - Frees: little, about 0.3 KB of `routing.working-mode` ("DIRECT"). It cannot check that the agent spoke to the owner first, so the order of the steps stays in text.

## What no command can carry

Most of what stays is judgment: what counts as authority, when a change is one outcome, how much evidence a claim needs, how to write to the owner. No candidate above touches it. Together the eight candidates would free about 7.6 KB of 132 KB, so further reduction of the rule text depends more on M2's work on the steps, and on what Sb, C4, C5 and C6 show in use, than on new commands.
