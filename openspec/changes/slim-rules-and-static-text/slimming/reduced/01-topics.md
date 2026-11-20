## blocked-route

**One default route.** Every action has one default `blocked` route to `review.dispose`. Blocked means that a concrete safety, access, external-state or inseparable-work condition prevents progress, and no safe action within the action's current authority can resolve it. Calling a blocker approved does not make it valid.

**When to take it.** Take it when required input is missing, truncated, inaccessible or inconsistent: reconstruct nothing, summarize nothing and ask nothing. A missing prerequisite artifact that the action reads is such a cause. Take it also when the target or the authorized entry contradicts the records; when git, identity, validation or the commit fails; when an overlap cannot be separated; when a written entry cannot be reconciled with its approval; when an interrupted write left an artifact partly written (on re-entry the procedure runs from its first step and writes only what is missing); when the command finds an incomplete correction packet; and when review coverage is unbounded or baseline facts are missing or untrusted. An isolated review that fails is not a cause (`reviewer-dispatch`). Otherwise finish the action.

**Owner questions.** An owner decision, permission or direction is asked only at a step whose `Stop` permits it. At any other step it is a blocker, and the blocker entry gives the question exactly as you mean it, as what would unblock the action, and names the session that asks (`sessions.owner-questions`).

**The entry.** The route writes the blocker entry to the target's ledger: what stopped, at which step, and what would unblock it. Where possible, analyse a material planning correction into an exact proposal first, so that `review.dispose` receives a decision to make and not a symptom.

## context-rules

**Read from the repository.** Read every artifact and record from the repository at the commit the command observed, never from conversation memory. Read a dependency artifact again from disk before you use it, because it may have changed.

**What a route carries.** A route passes only what its Information names: the owner's actual words where the receiver needs them, the handoff point and, where the receiving action accepts them, specific questions, issues or initial ideas. It carries none of the sending action's limits, gates or disclaimers, and no scope, files, tasks, procedure or plan content. The receiving action takes those, with its authority and restrictions, from its own definition, the recorded approvals and the records.

**Isolated review.** An isolated reviewer receives no summary, claim map, risk list or conversation from the presiding agent: it reads the products, the diff from the baseline and the evidence itself. `review.isolation` decides whether a review is isolated. No review step, no choice of model and no agent decides it.

## record-header

**The command writes it.** Every entry starts with the record header, a block of `key: value` lines that the command writes (helper `record-header`). Never compose or edit the header by hand: write the body under the template's headings.

**The approval is in the entry.** The approval an entry rests on is kept in the entry itself, as the owner's words and the sequence they authorized. No separate confirmation artifact exists. Reuse an earlier owner message as the approval only when it covers the exact explanation and sequence.

**Base and checkpoint.** The `base` an entry carries is the commit the command observed at entry. It is not the checkpoint the route committed.

**A direction for a later point.** An owner direction about what must happen at a later boundary is recorded as the approval on the entry that the boundary's step reads, such as the review entry's `execution-approved` property. It is applied and discharged when that boundary is reached, and it is never copied into a route. A stop, hold or no-write direction for the current session lives in the session and needs no record. A receiving action checks the exact result of its predecessor and its own gate, under the unchanged originating authority, even when the entry names differ.

## findings-route

**One default route.** Every action has one default `findings` route, a re-route to `review.dispose`. An `open` line in the action's review entry stops the procedure at the first non-review step after it, and the route leaves there. Never carry a known open finding into an approval or a write, and take no terminal route while a line is open.

**Local findings.** A local finding does not interrupt: correct it in place and mark its line `corrected`.

**Not a finding.** An owner decision, permission or direction needed at a step whose `Stop` does not permit a stop is a blocker, and it takes the `blocked` route.

## open-items

**What they are.** Every action starts with the open items addressed to it, which the action command pastes: the lines `review.dispose` accepted and routed here, any blocker that stopped this action, the lines the command derives from inputs that changed since this action's last records, and the open follow-ups for the target. Take them from that block, never from the conversation.

**Apply, do not assess.** Treat each line routed here as a finding of this action. Apply only those lines, and never assess, dispose or confirm them again. Apply them together, in the one commit the route makes. The list of other open lines on the same change is shown for information: do not act on it.

**Run the whole procedure.** The open items are the action's input, not a start marker. On every entry, run the procedure from its first step: each step confirms the record the items do not touch, or remakes the one they do. Preserve the unaffected meaning, decisions, documentation entries and evidence.

**Approval stops.** Do not ask again at an approval stop when what was approved is unchanged, unless an open item routed to that stop is an owner question for it.

**Follow-ups for this target.** A follow-up for this target is input to verify, not a finding to apply. Take it up within this action's own procedure and approval: check its analysis note and its evidence as claims, and write no copy of them. A change to the objective, the sequence or the plan is developed and approved here. An `unconfirmed` follow-up is not shown. The three workers are shown none: the action that launches a worker tells it what it needs to know from them.

**What to do with one.** Then settle it with the helper:

- run `osgk follow-up done` with what took it, when this action has carried it out; at `change.propose`, when the change's proposal and design take it; or at `change.write`, when the change's plan takes it;
- run `osgk follow-up drop` with the owner's words, when the owner agrees that it is not needed;
- or leave it `open` and say so. It is shown again at the target's next action.

**During execution.** `change.execute` does not take up a follow-up for its change. A new one goes to `review.dispose` by the blocked route (preamble `follow-ups`, "During execution"). When a follow-up changes the plan, the plan is corrected before execution resumes, and the action that makes the correction runs `done`. One that concerns only the delivery stays `open` for `review.delivery`, which runs `osgk follow-up done` with the change and the delivery commit when the delivery carried it out. One the delivery did not carry out stays `open` for the acceptance stop.

**Before a close.** A change is not archived while a follow-up for it is `open`. An idea settles every open follow-up for it when a change is proposed from it, except one that belongs to a later item of its sequence or to the sequence itself, and before it closes (`routing.follow-up-outcomes`, "The closing rule", "An idea that becomes a change" and "Closing an idea").

## follow-ups

**What a follow-up is.** A follow-up is something noticed during work that belongs to another target. It has one primary target, its destination, which receives it: an existing idea, an existing change, or a new idea with a working name. An open follow-up for a new idea not yet created is a proposed idea. Noting a follow-up switches no target, runs no other action and adds nothing to this target's scope.

**Choose the primary target.** Decide the primary target before you add a follow-up, and never leave it undecided. Check the existing ideas and the active changes (fact `idea.summary`, helper `active-changes`) and the proposed ideas (`osgk follow-up list --new-idea`). If one of them covers the item, it is the primary target. If none does, the primary target is a new idea, unless the item belongs to another repository ("Another repository"). Other targets the item touches are related targets: they are context only and do not receive it.

**Write it at the time.** Add the follow-up when you notice the item, with `osgk follow-up add`. Write its analysis note yourself, from what you saw, so that a reader at the destination sees at once why it matters, what the owner wanted and what the evidence shows. The note has nine headings: the primary target, and why it is this target; why it matters; the owner's intent, in their words when they raised it; what happened; the evidence, as links to a commit, file or entry and never as copies; related targets, for context only; the likely cause; a possible fix, or a new idea's outline; and what you did not check. Write "not applicable" under a heading that does not fit.

**The owner raised it.** When the owner's message contains the item, or the owner has told this session to note such items for that target, add the follow-up with the owner's words. Tell the owner in one sentence, "Noted for X: …", and carry on. If the owner names another target, run `osgk follow-up point` to it with their words. If the owner answers "drop", run `osgk follow-up drop` with their words. If the owner answers "now", do as "Start now" says. An instruction to note such items holds for this session and the named target only.

**You raised it.** When the item comes from your own work, or from a review finding that belongs to another target, add the follow-up without the owner's words. It is `unconfirmed`, and its destination does not see it yet.

**Asking.** At this action's next stop, ask about every unconfirmed follow-up in one list with one question: "May I note these for X?" Name each one's primary target, and whether it is a new idea, so that the owner's yes confirms it. Ask at once only when the item cannot wait. For a yes, run `osgk follow-up point` with the destination. For a no, run `osgk follow-up drop` with the owner's words.

**A new idea.** A follow-up for a new idea needs the owner's yes that it is for a new idea, whoever raised the item. Unless the owner's message already asks for a new idea, add it as `unconfirmed` and ask in the same reply, naming the working name and whether it joins an existing proposed idea. Once confirmed it is a proposed idea, and it waits until planning finds it aligned with the work (`routing.follow-up-outcomes`, "Proposed ideas").

**Start now.** Ask "start now?" only when waiting would cost work, as when ideas are to be merged into one sequence. The owner's "now" is a request to work on the follow-up's target now: start a planner session for that target (`sessions.from-a-follow-up`). This session keeps its own target.

**No owner present.** A session with no owner to ask, such as an executor, adds each follow-up as `unconfirmed`. The owner is asked at the next stop where they are present.

**Workers.** A worker does not run the helper and never reads follow-ups. It puts each item in its return: the summary, the primary target it suggests and the analysis note under the same nine headings, with "not checked" where it cannot see the list. The action that receives the return decides the primary target, completes the note and adds the follow-ups as `unconfirmed`. The action that launches a worker tells it what it needs to know from the follow-ups.

**At the destination.** Each action on an idea or a change starts with the open follow-ups for its target and treats each one as input to verify (preamble `open-items`).

**During execution.** While a change is being executed, the session that runs `change.execute` checks for a new follow-up for the change at each task boundary: before it hands out the first unit, and each time it has verified the units in hand. When there is one, it finishes the unit in hand and takes the blocked route to `review.dispose`, which decides what the follow-up touches. The executing session does not judge it.

**Outside GOVERNED.** Work in DIRECT, OPERATE or READ-ONLY runs no action, so no route can commit a follow-up. Offer the item to the owner, and say that it is lost as project context unless it is recorded. With the owner's yes, enter the `idea.intent` of the idea the item belongs to, or create that idea through "approve and leave for now". That action adds the follow-up.

**In OPERATE.** When the operation you are running is itself the project's way of capturing such items, follow that operation's own procedure (`routing.working-mode`, "OPERATE"). A defect or an enhancement noticed in the capability being operated belongs to the project that owns the capability: offer it as "Outside GOVERNED" says.

**Another repository.** An item that belongs to another repository, such as a defect of the Governance Kit noticed in a project (`routing.target`, "The repository"), is never a file in this project's list. Ask the owner whether to raise it in that repository. On a yes, remove sensitive detail from the note and start a planner session in a qualified checkout of that repository on this host (`sessions.another-repository`). It enters that repository's own `idea.intent`; until the Governance Kit runs these actions, it uses the kit's Improvement Capture workflow (`osgk-improvement-capture`). If there is no such checkout, give the owner the sanitized note to take there by hand.

**Excluded work.** Useful work the current target leaves out (optional, deferred or unrelated) is noted as a follow-up. An observation or finding never adds itself to the active scope, and it becomes an idea only through `idea.intent` and the owner's approval there.

**Common purpose.** When several ideas or changes share one larger purpose, recommend one idea with a sequence in their place, and name the cost: one trace table for each idea absorbed (`routing.close-with-a-trace`). The merge takes in ideas only: an active change stays under the idea its origin entry names. On the owner's yes:

1. **Where the sequence lives.** Choose the idea that will hold the sequence and say which. If it is not the idea being worked on, add a follow-up for that idea naming the ideas to merge, and ask at once to switch. If the idea being worked on has nothing committed yet, add no follow-up and enter that idea's action with what was said (`routing.primary-idea-first`).
2. **That idea's action merges.** It adds one follow-up for each other idea to be merged, merges their content and creates the sequence.
3. **The other ideas close.** Each is closed as absorbed, with its trace table, by its own action (`routing.close-with-a-trace`). Move the content first: an idea closed before its content has moved cannot fill its trace table.

**Cleanup.** A follow-up whose destination will never be worked on is listed for the owner at three cleanup moments only (`routing.follow-up-outcomes`, "Cleanup").

**Before a close.** Do not archive a change or close an idea while a follow-up it raised is `unconfirmed` (`routing.follow-up-outcomes`, "The closing rule").

**In every action.** Any action may add or change a follow-up, when there is something to note or to settle. The helper commits nothing: the action's route commits the file. A follow-up file left uncommitted is a finding of the next action, and the owner decides what to do with it.
