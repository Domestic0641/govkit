## sessions.planner-session

**Where planner actions run.** Every action of the target whose Profile is `planner` and whose Context is `same` runs in the target's planner session, even when another session took the route that leads to the action. The planner session works in the project's primary checkout, for an idea and for a change alike, for the whole life of its target. It never moves into a change's worktree, and no second planner session is started for a target.

**A change's commands run in its worktree.** Once a change has its worktree, run every command that reads or writes the change inside that worktree, and name the change's files by their paths there. The change's records are written only there: no planning action writes the change on the default branch.

**Which session it is.** A target's planner session is the one `osgk session find` names for the target. No title, display or memory of yours is the record.

**How a session becomes one.** A session becomes a target's planner session only when the owner directs it to the target, when a planner session's route leads to a target that has none open, or when a route's command starts a fresh one: because none is open, or because the context is reset for a planner action, which happens only once the older planner session may be closed ("Taking over or replacing"). A session the owner opens by hand has no label (`routing.focus`, "No label") and becomes one only in these ways. When the owner opens a fresh session so that an action runs with a fresh context, the action runs there: start no further session for the same purpose.

**Taking over or replacing.** A planner session is closed in favour of another only on the owner's explicit yes that names it, whether this session is to take the target over or a fresh session or a branch is to replace the older one. A plain "continue here" does not name the other session: ask once, and give its name. Said in the session that is to be replaced, "this session" names it. Until the yes, do not start the work in the new session, and start no replacement.

**Only the planner session talks with the owner.** A worker, a reviewer or an executor never asks the owner anything. What they need and what they produce reaches the owner through the planner session (`sessions.owner-questions`).

**A long session.** A planner session lasts as long as its target, and the harness shortens its conversation along the way. Keep every decision in the records and read it from the repository (preamble `context-rules`). Never rely on the conversation to carry one.

## sessions.route-kinds

**Three kinds.** When a route is taken, its command does exactly one of three things: the target action continues here; the work is handed to another session, which returns to its caller; or the work returns to the target's planner session. The command settles the kind from the target action's Profile and Context and from the session that takes the route. You do not choose it, and the owner carries nothing between sessions.

**Which session the work is handed to.** `sessions.context` settles which session receives handed work: the one that already holds it, a branch of that session, or a fresh one.

**A new planner session.** When the context is reset for a planner action, the new session takes the planner's work over. It is started only once the owner's explicit yes names the older planner session (`sessions.planner-session`, "Taking over or replacing"). The owner's yes to an effectively new correction is that yes when its question named the session. Nothing returns to the older session.

**Return to the planner session.** The route's command delivers the packet once and tells you the result. When the packet could not be delivered now, the result stays in the records and the planner session picks it up (`sessions.waiting`, "Picking up a result"). After a return, do not wait for a reply: your turn ends.

**What a packet holds.** A packet tells a session what to enter, and explains nothing more. The receiving session reads everything else from the repository, and takes its authority from its own action and the records (preamble `context-rules`).

**When a session has finished.** A session that has returned, or that has taken its route, stays open and idle, because the work may come back to it. It has finished when its work needs it no more: a reviewer, once its result is read; a worker, once its unit is verified; an executor, once its change is integrated; and any session, once another has taken its work over. The session that started it closes it then (`osgk session close`). No route closes a planner session by itself: a planner session is closed only on the owner's explicit yes that names it.

## sessions.context

**Resume is the default.** At every route where the target action could run either in a session that already holds the work's context or in a new one, the work continues in the session that holds it, after a question, a review or a correction and at an ordinary next step alike. A planner action runs in the target's planner session, and work that goes back to an executor or a worker goes to that session while it is open (`osgk session send`). This holds also when a delegate step hands a unit back to the worker that did it.

**A reset needs a technical constraint or an issue.** Start a new session only for one of these reasons:

1. the target action needs another profile or other permissions, as a read-only reviewer does;
2. the action must be independent of the earlier conversation, as an isolated review is;
3. another model is named for it;
4. the session is closed or cannot be reached, or nothing can be delivered into it;
5. its context is spent;
6. it was off track;
7. several units run at once.

Nothing else is a reason.

**Two ways to reset.** Fresh is the usual reset: a new session starts from the records alone (`osgk session start`). A branch starts from a copy of an idle session's conversation (`osgk session branch`). Use a branch only when the conversation itself is needed and the same session cannot continue.

**A branch carries the work on.** A branch is never a way to turn one session into several that do the same work. When a branch takes over the work of the session it copies, that session does no more of it and is closed once the branch has started; a planner session is closed in this way only on the owner's explicit yes that names it.

**Who settles it.** The route's command settles what the records and the sessions show. You judge the rest when you take the route: whether the session's context is spent, whether it was off track, and whether the conversation itself is needed. When you judge that a reset is needed, name it to the route's command, as fresh or as a branch, with its reason. Read the considerations shown with the route before you choose.

**Record a reset.** A choice that is not the default is recorded in one line with its reason. The route's command writes it from what you named. For a unit that a delegate step hands back, write the line in the entry that records the unit.

**Two contexts are fixed.** Execution runs in a session of its own and never in the planner session; when work comes back to it, that session is resumed like any other. An isolated review is always fresh. Do not choose otherwise for either.

**Changing the model partway.** A branch may run on another model than the session it copies. Take the model for each step from the default pattern or from an agreed orchestration (`sessions.orchestration`), never from this rule.

**When neither can be done.** When a session can be neither resumed nor branched, start a fresh one, which reads the records. Every action can be entered in that way.

## sessions.owner-questions

**A worker never asks the owner.** A session that is not the target's planner session never asks the owner anything. When it needs a decision, permission or direction that it cannot give itself, it first finishes whatever it safely can without the answer. Then it writes its exact question into the records, with what the question is about and what was tried: a worker returns it with its result, and a session that runs a whole action takes the blocked route, where its blocker entry gives the same exact question and names the session that asks (preamble `blocked-route`). Its turn ends there.

**A worker's question becomes its caller's.** The session that receives a worker's question handles it as its own. An executor answers what the plan and the records already settle, and puts anything else in its own blocker entry, unchanged, naming the worker's session.

**Settle it yourself when you may.** In the planner session, settle a question without the owner when the answer lies inside what the owner has already approved and inside your own authority as the planner (`owner.authority`). Record your answer, the approval it rests on, and that the planner gave it and not the owner, in the entry you commit.

**What goes to the owner.** A question that needs the owner's authority goes to the owner: an approval, a change of meaning, an effect outside the approved envelope, or a choice that is the owner's to make. Never settle one of these yourself.

**Bring it in your own words.** Ask the owner at the stop of the action the question is routed to, in your own words, with the context the worker may lack: what is being asked, what it implies and what it means in practice. You may recommend, and you may correct an assumption of the worker's if you say that you do.

**Never change the issue or the facts.** Present the core issue and the facts as they are, completely, clearly and accurately. The worker's exact question stays in the records, with the session that asked.

**Record the answer in the owner's words.** The action that asked writes the owner's exact answer in the `authority` line of the entry it commits. You may brief the session that does the work in your own words, but the recorded answer stays the authority: that session reads it from the records, as an open item (preamble `open-items`).

## sessions.launches

**Only through the interface.** Start, reach, read and close sessions only through `osgk session`. Never start a session in any other way, and never send anything to an existing session except through `return` and `send`. When a limit stops a start, report the limit and give the owner the packet, so that they can start the session by hand.

**The model.** A profile never fixes a model. The model and reasoning pair comes from the plan, from an agreed orchestration (`sessions.orchestration`) or from the owner's words, and from the role of the session's profile only when none of them names one. A launch from a route does not ask the owner about the model. A session outside a route takes a pair the owner names, or a role; ask once if the owner's choice is missing or unclear. A pair that is unavailable stops the launch and is never substituted. A stronger pair than the one named is an escalation, and needs the owner's approval under every setting.

**Who approves which launch.** A launch rests on one owner act, and each act covers only the launches listed for it:

| Owner act | Launches it covers |
|---|---|
| The approved meaning of a change | a fresh planner session for the change, when a route needs one. A planner session that it would replace is closed only on the owner's yes that names it |
| The approved meaning of a change, once its plan has passed review; or, after "plan only", the owner's word to start the plan | every launch the plan names: execution, its workers, its reviews and the returns to the planner session |
| An approved orchestration | every launch it names |
| Entering an action, or approving a route into one | that action's session, and the workers and reviewers its steps start |
| A request to start a session ("start a session for X") | that launch, with the task text the agent writes from the request |
| A yes to a stated launch, or an approved escalation | that launch |

A session outside any route needs the owner's request or yes, or a plan or an orchestration that names it. Entering an action, or approving a route into one, never covers such a session.

**The launch setting.** The project's `launch-approval` setting applies to every launch:

- `always-ask`: state the launch and its pair, and start only on the owner's yes. The owner's original request alone is not that yes.
- `ask-on-escalation`: start a launch that an owner act above covers, without asking. Ask only before an escalation.
- `always-external`: start nothing, and give the owner the packet.

No setting covers authority: a launch setting never implies an approval of meaning, an acceptance or a publication.

**Record the approval once.** Pass the owner's words to `osgk session` once, as they were said. Ask the owner for a launch yes only when no act in the table covers the launch.

**No second session for the same work.** When the command refuses a start that would overlap an open session, use that session or wait for it. Units that a plan or an agreed orchestration runs at once are the exception: name the unit in the call.

**A session outside a route.** The owner may ask for a session that no route starts, and you may offer one when it would help the owner's request. State where it will run, what it will do, the task text it will receive and its pair, with a recommendation, and ask. One offer may list several sessions. Start only what the owner approves, exactly as stated. More work for a session that you started goes to that session (`osgk session send`).

**The new session's label.** The new session runs its own admission and inherits no authority. A session for work that is not governed has no label until it gets its own (`routing.focus`).

**Where a session runs.** A planner session runs in the project's primary checkout (`sessions.planner-session`, "Where planner actions run"). Every other session of a change runs in the change's worktree, and the sessions of an idea run in the primary checkout. Name any other place in the launch. A display of sessions is never the record: read what a session did from the commits and the target's records.

**A refused or uncertain start.** When the result shows that nothing started, correct the call and run it again under the same approval, with at most three calls for one approved launch. When a start may have happened, look for the session first (`osgk session read`), and run the call again only when there is none. A correction never changes the pair, the place, the task, the approval or a review's values. After three calls, report the cause and give the owner the packet.

**Limits.** A session on another host is a limit: report it with the packet, and never reach that host through other tools. A place that does not exist yet, a host with too little memory and a pair that is not installed are limits too.

## sessions.from-a-follow-up

**One step.** When the owner answers "now" to a follow-up (preamble `follow-ups`, "Start now"), do not switch this session to the follow-up's target. Run one call, `osgk session start --from-follow-up <id>`, which starts a fresh planner session for the follow-up's destination. This session carries on with its own target and stays open.

**Fresh, or a branch.** Start it fresh, from the follow-up's note. Start it as a branch of this session (`osgk session branch --from-follow-up <id>`) only when the conversation itself is what the new session needs and the note cannot carry it.

**Before the call.** Make sure the follow-up's note says what the new session needs, because a fresh session receives the follow-up and nothing of this conversation. The owner's "now" also confirms a follow-up that is still `unconfirmed`: run `osgk follow-up point` with their words first.

**The owner's "now" is the approval.** Ask for no second yes. Under `always-ask`, state the launch and its pair first (`sessions.launches`, "The launch setting").

**After the call.** Tell the owner the new session's name, or the name of the planner session the destination already has when the call starts nothing. Nothing returns from the new session to this one.

## sessions.waiting

**A short session: wait in your turn.** For a session that a delegate step started, such as a review or research, wait in the same turn with `osgk session wait`, and call it again while it returns `running`. Waiting sends the session nothing and is not a retry. Never start another session for the same unit while one is running. Change nothing in the worktree of a running review until its final result.

**When a short wait ends badly.** A `stalled` or `failed` session gives no partial result. Close the session, so that it does not run on (`osgk session close`), and then do what the step that started the session says for a failure (`reviewer-dispatch`; `recovery.bounded`). Close a session in the same way when you give its wait up before it has ended.

**Read what the session did.** Before you act on any result, read what the session actually did (`osgk session read`). Do this for a normal return too, because a session's reply can misstate what it did.

**A long session: end your turn.** For a session started for a whole action, such as execution, do not wait. Tell the owner in a few lines what was launched: the session's name, its model, what it will do and what will come back. Then end the turn. The session's result is the commit of the route it takes, so it is in the records whether or not anything is delivered.

**Picking up a result.** The harness may deliver the return, and the planner session then starts the target action from the packet. Never count on it: at the owner's next message, read what the target's sessions have committed since your own last commit (`osgk session find`, then the records), and start the action that the newest route names before you answer anything that depends on the result. Do not start an action that the records show has already started.

**A session that stops without returning.** A session that you started may end its turn without taking a route or returning. The notice you then receive is not a result. Read what the session did. Then carry its work on in that session (`send`), take its question to the owner through the planner (`sessions.owner-questions`), or close it and do what the step that started it says for a failure. Never start a second session for the same work.

**Say what is running, and how far it is.** When the owner writes while another session is working on the target, report that session's progress before you answer: its name, the tasks done and still open in the task ledger (fact `plan.progress`), and its last commit. For a change, read both in the change's worktree. Report only what the session has recorded.

**A session with no owner.** A session that runs a whole action and starts workers, such as an executor, waits for them in its turn with repeated `wait` calls, however long they take.

## sessions.orchestration

**A default pattern.** The routes, the profiles and the models of the actions are a default pattern, which applies wherever the owner and an agreed orchestration say nothing.

**The owner prescribes.** The owner may prescribe who does the work, in any detail. Their words are the approval: ask nothing more, unless something they prescribed is unclear or cannot be done.

**The owner asks for a design.** When the owner asks you to design the sequence, propose it: each part, the session it runs in, its model and reasoning, the order, what each part receives and what it returns. Set it beside the default pattern, and say what it costs and what it saves. You may also propose one unasked, when the work is clearly better served by it.

**Four limits.**

1. The owner approves an orchestration that the agent designed before it is used.
2. The agreed orchestration is recorded with the target: in the plan's design when it is agreed while a change is planned, and otherwise, with the owner's words, in the entry that the current action commits. Nothing else stores it.
3. A departure from it returns to the owner: a different model, session, order or number of parts is proposed and approved before it is used. Repeating a part after a failure is not a departure when the orchestration says how a failure is handled; when it does not, `recovery.bounded` applies.
4. An orchestration changes who does the work and with which model. It never changes which records are written, which approvals are asked or which reviews run. A proposal that would change those is a change to the actions: say so, and route it as one.

**An unavailable model stops the work.** When a model that the orchestration names cannot be used, stop and tell the owner. Never substitute another.

**Running it.** Start each session of the orchestration with `osgk session start`, with the pair and the task that the orchestration names; the approved orchestration covers those launches. Where it names a part's session, that settles the part's context; where it says nothing, `sessions.context` applies. Commit each part's result before the next part starts, so that the sequence can be followed from the records.

**A project's own sessions.** A project that orchestrates work of its own, outside the actions, uses the same interface, and its planner session is labelled OPERATE with the operation's name.

## sessions.cleanup

**When.** Every route that integrates a branch into the default branch ends with cleanup, whatever its target. Cleanup runs after the integration is verified, never before. A cleanup that fails, or that is unsure, keeps what it could not remove and reports it. It never undoes the integration or makes it fail.

**From where.** The target's planner session runs the integration and the cleanup from the project's primary checkout. Run no command of the cleanup inside the worktree that it removes.

**Removed without asking.** The operation removes what the integration has finished with: the integrated branch, local and remote, whichever session created it; that branch's worktree; the operation's own scratch folders; and the operation's own finished worker sessions, which are closed. No other session is closed without the owner's answer that names it: not a session of another target, and not a planner session. Before the worktree is removed, close the change's finished sessions that are still open there (`sessions.route-kinds`, "When a session has finished"); a session still in a turn there is not closed, and the worktree is then kept and reported.

**Listed with a recommendation.** List every other leftover for the owner, with what it is, why it looks finished and one recommendation: remove it, or keep it, with the reason. The leftovers are other branches already merged into the default branch; worktrees whose branch is gone or merged; open sessions of closed targets; orphaned follow-ups (`osgk follow-up list --orphaned`); and proposed ideas whose origin has closed and that nothing took up. Each is removed only on the owner's answer, which releases exactly what it names: a branch by its name, a session by its name, a follow-up by its id. A plain yes releases the items that were listed and nothing else.

**The target's own planner session.** The list also names the planner session of the target that the integration finishes, with the recommendation to close it once the cleanup has reported. It is closed only on the owner's answer that names it. Without that answer it stays open.

**Never removed.** An unmerged branch, which is listed with no removal recommended; a session's files, because closing a session stops it and its record stays; untracked files; and anything outside this repository.

**When the list is shown.** If the action that integrates stops for the owner before its route, as `change.complete` does at its acceptance stop, take the inventory before that stop and show the list with the stop's own question. The stop does not wait for these answers: an item the owner leaves unanswered stays, and is listed again at the next cleanup. When the action has no owner stop, the closing message carries the whole list.

**A later answer.** The owner's reply to a list in a closing message is an ordinary owner message. Apply each answer through the same commands: `branch-cleanup` for a branch or a worktree, with the owner's words as the release; `osgk session close` for a session; `osgk follow-up drop` or `point` for a follow-up or a proposed idea.

**Report.** The closing message reports every candidate as removed, or as kept with the command's own reason, and says what became of the local default branch.

## sessions.another-repository

**Only after the owner's yes.** Start a session in another repository only when the owner has said yes to that session, for that repository. The owner's own request for such a session is the yes.

**Remove sensitive detail first.** Before anything leaves this project, remove sensitive detail from the text the new session will receive (`records.privacy`). When what you removed changes what the text says, show the owner the text before the call.

**A qualified checkout on this host.** The session starts only in a checkout on this host that is verified, from Git, to be that repository. Run that repository's own `osgk session start`, from its primary checkout. The new session starts fresh, never as a branch, and takes no authority, label or rule from this session.

**Nothing returns here.** Do not wait for the new session, read it or close it. Tell the owner its name and where it runs.

**No qualified checkout.** When this host has no qualified checkout of that repository, start nothing. Give the owner the text, with the sensitive detail removed, to take there themselves.

**Do not switch.** Do not switch this session to the other repository to do the work there.
