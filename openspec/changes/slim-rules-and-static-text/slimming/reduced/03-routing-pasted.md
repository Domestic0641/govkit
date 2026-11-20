## routing.close-with-a-trace

**What closing is.** An idea is closed by a disposition entry in its ledger: absorbed (another idea or a change deliberately took its content), withdrawn (the owner dropped it), or superseded (other work covered its content or made it no longer matter). The idea's own action writes it when the owner chooses **withdraw** or **route elsewhere** at its approval stop. These two options are called the escapes.

**Primary first, then close.** The trace table can be filled only after the target that takes the content has committed it. So the content moves first, in the primary idea's own action, and the closing comes to this idea as a follow-up for it. A **route elsewhere** taken before the content has moved writes no disposition.

**The trace table.** Closing needs the trace table of the disposition template, filled: one row for every part the idea has, and against each row where the part now lives, as a target and a commit, or "dropped, owner approved".

**Empty cells.** Any empty cell keeps the idea open: the closing route is not taken. "Dropped, owner approved" is written only for a part the owner approved dropping at this stop, where the whole table is shown.

**Other open items.** Settle every other open item of the idea before it closes, and record each one in the "Other open items" of the disposition entry:

- each open follow-up for the idea: `done`, `drop` with the owner's words, or `point` to the idea or change that took the content (`routing.follow-up-outcomes`, "Closing an idea");
- each unconfirmed follow-up the idea raised: confirmed or dropped by the owner (`routing.follow-up-outcomes`, "The closing rule");
- each open review line: added as a follow-up for the target it now belongs to, or dropped with the owner's words.

This holds for every closing outcome. An idea that becomes a change, or whose sequence is realized, needs no trace, because the change or the delivered sequence carries its content; its open items are still settled at the stop that closes it.

**Fully used.** An idea whose whole content another target took is closed this way, as absorbed. An idea used in part stays open and is rewritten to what remains.

## routing.follow-up-outcomes

**At a stop.** With the stop's own question, list the unconfirmed follow-ups this target raised (`osgk follow-up list --origin <target>`), grouped by the target each is for, and ask one question: "May I note these for X?" One yes confirms them all: run `osgk follow-up point` for each. The owner may answer any one differently: `point` it at the target they name, or `drop` it with their words. A follow-up that is already `open` is not asked about again.

**The closing rule.** Do not archive a change or close an idea while a follow-up it raised is `unconfirmed`: the stop that closes it asks about them, and none is left when the stop is passed. `change.complete` also does not archive while a follow-up for the change is `open`.

**Follow-ups for a closing change.** At `change.complete`'s acceptance stop, list each follow-up for the change that is still `open`. The owner answers each one: drop it, in their words; point it at another idea or change; or "not accepted", which sends the follow-up to `review.dispose` with that answer. A follow-up that appears after `ready-to-archive` has checked stops the close by the blocked route, and the owner is asked at the acceptance stop on re-entry.

**An idea that becomes a change.** At `change.propose`'s approval stop, list every open follow-up for the idea and settle each one there, with the owner's yes. Once the change is written, run `done` for each one the change's proposal and design take, naming the change; the design names the id of each one it takes, as a link. Point one that belongs elsewhere at that target, and drop one that is not needed, with the owner's words. None is passed on to the change. The one exception: a follow-up that belongs to a later item of the idea's sequence, or to the sequence itself, stays with the idea, and the stop names the item or the sequence.

**Closing an idea.** An idea that closes, as absorbed, superseded or withdrawn, or whose sequence is realized, settles every open follow-up for it at the stop that closes it: `done`, when the close itself carries it out; `drop`, with the owner's words; or `point`, to the idea or change that took the content. Record each in the "Other open items" section of the disposition entry (`routing.close-with-a-trace`).

**Orphaned follow-ups.** A follow-up is orphaned when it is `open` and its destination will never be worked on (`osgk follow-up list --orphaned` finds them). A follow-up left for a closed idea is orphaned even when another target took that idea's content: it does not move to that target by itself.

**Cleanup.** List the orphaned follow-ups for the owner at three moments only: at `change.complete`'s acceptance stop, before the archive; at the stop that closes an idea or confirms its sequence realized; and in the cleanup that ends any other route that integrates a branch into the default branch (`sessions.cleanup`). Show each with a recommendation: drop it, or point it at a target that will take it. Apply the answer to the follow-up itself, and write nothing about it in this target's ledger. One the owner leaves unanswered stays `open` and is listed at the next cleanup.

**Proposed ideas.** A proposed idea is an open follow-up whose primary target is a new idea not yet created (`osgk follow-up list --new-idea`). Bring one forward only when it aligns with the work, and only where an action already compares the work with related targets. Do not list or review unrelated proposed ideas at a planning stop.

- **Alignment.** Compare each proposed idea with what the owner says they want to work on. Bring forward those that align with it, connect to it or overlap it, and say how.
- **Overlap.** Make every overlap of one brought forward intentional and managed. Recommend one of three: take it in; keep it separate, with the boundary stated in what is being planned; or drop it, with the owner's words. The owner decides at the planning stop. An overlap whose boundary the records already state is not raised again unless something has changed. At `review.planning`, an aligned proposed idea whose overlap is not managed is a finding.
- **Taking one in.** At `idea.intent` and `idea.propose-sequence`, point one that the idea or its sequence takes at that idea, with the owner's yes. At `change.propose`, run `done` for one that the change's proposal and design take. Taking in one that was kept separate earlier also revises the boundary stated then.

**At the close.** The closing message of a change or an idea lists every follow-up it raised, numbered, each with the target it is for (`osgk follow-up list --origin <target>`). Put first, as next steps, those the owner said to take up once this closes, each with the action that would take it. Then propose one next step for each proposed idea that this target raised: "Create idea <working name>?" The proposal does not hold the close, and each next step the owner chooses is started through its ordinary action.
