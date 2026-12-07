# Scratch trial, fourth run (2026-12-07): the simple path

Kit: main at fb10024f2. Agent: Sonnet 5.5 medium (Paseo "scratch trial · simple path (levels)", session 01a251dc-14cf). Request: tests/scratch-trial/task-example.md. Cost $0.30, about 30 kit commands, 4 refusals, merged d0e912e. Read with govkit/audit/levels-change-review-20261207.md, part 2.

## The agent's log

- cmd1 status, cmd2 next (ok)
- cmd3 start planning, cmd4 level (ok). Guessed plan name 'search-notes'; guessed ratings low/low/low
- ERROR no-such-item on 'record new plan --items search' right after 'record new item --id search' (message clear, retry-safe, but draft exists; unclear whether item must be submitted first). Also the card says 'govkit ...' vs ./govkit
- ERROR 'has no sentence' on requirement: message OK but did not say the sentence goes right under the heading (guessed). Wrote item via editing draft file
- plan new worked after item submit (so item must be submitted first; not stated)
- ERROR plan-invalid: 'Where: here' not allowed for simple work, must be 'a worker' (message clear). Contradiction: card says 'here' allowed for small edits; and launcher is off so I'll do the work myself anyway
- cmd count so far approx 17; opened change
- delivery review: card wants fresh worker; launcher off, instructed to review in own context
- ERROR needs-independent on route passed (message told the fix: --owner). Card did not say up front that a same-session review needs owner words
- Unclear: intent-approval draft's "What it serves" appeared only on the second start (simple path); first start showed other sections. Had to guess its content.
- Unclear: item must be submitted before 'record new plan --items' works; the error said so only indirectly.
- Contradiction: executing with launcher off; card says hand to a worker, delivery review says fresh reviewer; I did both myself with a recorded ask.
- Typed that the command could have written: the plan name (search-notes) and item id (search) are made up by me; the ratings repeated three times in the plan draft (I ran level three times with the same reason); the Realizes line and Read line; the "Parts affected" paths; evidence "Proof observed" ending word.
- Text into records: edited draft files directly (python/sed/heredoc); never used 'record submit --section'.
- Finished: merged d0e912e into main, requirement R2 applied, nothing pushed (policy manual).
- Number of ./govkit commands run: about 31 (6 of them refused/failed: no-such-item, incomplete item, plan-invalid, needs-independent, plus two submit-incomplete outputs counted once).
Top 5 suggestions:
1. Let 'record new plan' pick up a drafted-but-unsubmitted item (or say "submit the item first").
2. Offer one command to set all three ratings at once, and copy the reason into the plan.
3. Prefill the plan's Realizes line and Parts affected from the item's requirement names, and the approval's "What it serves".
4. Say up front on the cards that simple work cannot use "Where: here", and that a same-session review needs the owner's words (or what to do when no launcher exists).
5. When a requirement "has no sentence", say the sentence goes on the line right under the heading; and give a short worked example item.

## The asks it wrote

## Ask: approve search-notes (simple work)
(text shown: .govkit/drafts/plan-search-notes/owner-text.md — item "Search notes for a word", one task: add `search <word>` to notes.sh plus a test; ratings low/low/low)
Options: approve / revise / withdraw. Recommended: approve. Say yes to approve.

## Ask: may the planner review its own delivery (search-notes)
The launcher is off, so I did task 1 myself and no fresh reviewer can be started. Options: let me review it in this session / have a fresh session review it. Recommended: let me review it here (small, low-risk change, proof passed). Say yes to let the planner review the delivery.
