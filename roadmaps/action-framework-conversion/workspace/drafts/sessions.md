# Drafts: sessions

Drafts for the planner session, the three route kinds, the session context, questions through the planner, launches, a new planner session from a follow-up, waiting, flexible orchestration, cleanup at every integration and a session in another repository, with the one new command, the session interface, and its adapter tables (roadmap item A6b), in `framework.md`'s format. Drafted by S1 of change `design-planner-session-and-launches` (Claude Fable 5.2 high, 2026-11-16) from the 34 launch and session rows A6a held for this item and the 13 statements found in the drift (`conversion/sessions/rows.md`, `conversion/sessions/drift.md`), the change's confirmed meaning with its eight decisions (owner, "approve", 2026-11-16), the roadmap's source direction of 2026-11-15 and 2026-11-16, and the design review of 2026-11-15 (Q4). Changed by F1 of the same change (Claude Fable 5.2 high, 2026-11-16) for the owner's answers at the early read, as the change's design D5 settles them ("Owner corrections at the early read"): questions in the planner's words, one rule for the session context with two additions to the interface, execution that follows the approval of the meaning, a profile that never fixes a model, and four smaller changes. Changed by F2 of the same change (Claude Fable 5.2 high, 2026-11-16) for the items that the audit of the same day listed (`conversion/sessions/audit.md`, part 10; each fix is in `drafts/sessions.mapping.md`, "Items F2 changed"). Nothing here is built or was run live, and every item is `draft`. No item of `framework.md`, of `schema/action-schema.md` or of another draft is edited: the replacement text for each passage that names Paseo or `session-launch`, with its clause table, the route table, the settlement of A6a's held items and the reason for each drafting choice are in `drafts/sessions.mapping.md`. Harness names (Pi, Claude Code, Paseo) appear only in this paragraph, in Kit source fields and under `# Harness adapters`.

# Rules

## sessions.planner · One planner session per target

**Status:**
draft

**Applies:**
always

**Intent:**
Encourage: the owner works on a target in one session, and that session knows what the target's other sessions have done. Prevent: two sessions planning the same target, another session closed without the owner's word, or a finished result that nobody reads.

**Statement:**
**One session.** Each idea and each change has at most one planner session at a time: the session in which the owner works on that target. It is the open session whose label names the target and whose profile is `planner`.

**Never two.** When the owner asks you to work on a target, and another open session is already that target's planner session, do not start the work here. Tell the owner that session's name, so that they can open it from the harness's list of sessions. Take the work over only on the owner's explicit yes that names that session (`sessions.planner-session`, "Taking over or replacing"). Until then, do not start the work here.

**At each owner message.** When another session is working on your target, do this before you answer. Read what the target's sessions have recorded since your own last commit (`osgk session find`, then the records). If a result has come back, start the action that its route names (`sessions.waiting`, "Picking up a result"). If the session is still running, tell the owner in one line how far it is: its name, the tasks done and still open in the task ledger, and its last commit. There is no live feed.

**No state line.** Write no line of state at the end of a reply. The session's label is its name in the harness's own list of sessions (command `session`, `label`).

**Kit source:**
Owner, 2026-11-15 (roadmap source direction: one owner-facing session per target); the change's confirmed meaning (owner, "approve", 2026-11-16: outcome part 1 and decision 1). Split by F1 on the owner's answer at the early read (owner, 2026-11-16: keep always-on only what is essential, and show the rest when needed): only the four paragraphs that apply outside any action stay here, and the rest is `sessions.planner-session`. "Never two" carries the owner's answer of the same day that another session is closed only with explicit approval; "At each owner message" carries the owner's wish to see the status of a long execution from the task ledger. Baseline it replaces at cutover: `.openspec-kit/standards/harness-workspaces.md#Return to the planner` (the planner and executor labels kept in the local Paseo daemon, `mark-planner`) and `#Host memory admission` (the latest planner stays open and older ones close). Held rows: `drafts/sessions.mapping.md`.

## sessions.planner-session · Finding, becoming and replacing the planner session

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: every planner action of a target runs in the one session that holds the owner's conversation about it, and that session is found without a list. Prevent: a planner action run in another session, a decision that lives only in a conversation, or a planner session closed without the owner's explicit word.

**Statement:**
**Where planner actions run.** Every action of the target whose Profile is `planner` and whose Context is `same` runs in the target's planner session, even when another session took the route that leads to the action.

**Which session it is.** A target's planner session is the open session whose label names the target and whose profile is `planner`. It is found from the target's commits: each commit records the session that made it. The session's own label then confirms it (command `session`, `find`). Nothing else records it.

**An idea has one too.** An idea's planner session is labelled `target: idea <slug>`, as a change's is labelled `target: change <name>`. An idea has no worktree, so its planner session runs in the project's primary checkout.

**How a session becomes one.** A session becomes a target's planner session in one of four ways:

- The owner directs a session to the target, and the action command writes its label (`routing.focus`, "Switches").
- A planner session takes a route to a target that has no planner session open, such as the change that its idea has just become, or the idea that a correction goes back to. The session continues, and the action command rewrites its label for that target.
- A route or a return finds no planner session open for the target, and starts a fresh one (`sessions.route-kinds`, "Return to the planner session").
- The session context is reset for a planner action, as for a correction classed effectively new: a fresh session, or a branch of the planner session, takes the work over (`sessions.context`). It is started only once the older planner session may be closed ("Taking over or replacing").

**Before a label is written.** Before an action command writes a label for a target, it looks for the target's planner session. If another open session is already the target's planner session, the work is not started here (`sessions.planner`, "Never two").

**Taking over or replacing.** A planner session is closed in favour of another only on the owner's explicit yes that names it. This holds in two cases: the owner wants this session to take the target over from another planner session, or a fresh session or a branch is to replace the older planner session. A plain "continue here" does not name the other session: ask once, and give its name. Said in the session that is to be replaced, "this session" names it. Until the yes, do not start the work in the new session, and start no replacement. After the yes, the new session becomes the planner session and the older one is closed (command `session`, `close`).

**A session the owner opens by hand.** It is a new session with no label (`routing.focus`, "No label"), and it becomes a planner session only in one of the four ways above. When the owner opens a fresh session so that an action runs with a fresh context, the action runs there, in that session. It starts no further session for the same purpose.

**Only the planner session talks with the owner.** A worker, a reviewer or an executor never asks the owner anything. What they need and what they produce reaches the owner through the planner session (`sessions.owner-questions`).

**A long session.** A planner session lasts as long as its target. Along the way the harness shortens its conversation (compaction), and detail is lost. Keep every decision in the records and read it from the repository (preamble `context-rules`). Never rely on the conversation to carry one.

**Kit source:**
Owner, 2026-11-15 (roadmap source direction: one owner-facing session per target); the change's confirmed meaning (owner, "approve", 2026-11-16: outcome part 1); `evidence/2026-11-15-simplest-design-review.md` Q4, rule 1 and its table, and section 3, item 2. These paragraphs were part of `sessions.planner` until F1 split that rule (owner, 2026-11-16, at the early read). "Taking over or replacing" is the owner's answer of the same day: another session is closed only cautiously, with explicit approval. Baseline it replaces at cutover: `.openspec-kit/standards/harness-workspaces.md#Return to the planner` (the planner and executor labels kept in the local Paseo daemon, `mark-planner`), `#Work sessions` (the work identity, which the design review names as the label for an idea's planner) and `#Host memory admission` (the latest planner stays open and older ones close); `openspec/specs/roadmap-development/spec.md` (a fresh session the owner opens by hand). "A long session" takes the improvement packet `improvements/features/optimize-harness-context-compaction/` as input: the harness's own compaction is used and the kit adds none. Held rows: `drafts/sessions.mapping.md`.

## sessions.route-kinds · Three route kinds

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: every route moves the work to the session it belongs in, and the owner carries nothing between sessions. Prevent: a planner action run in an executor's session, a second planner session for one target, or a session left waiting for a reply that will not come.

**Statement:**
**Three kinds.** When a route is taken, its command does exactly one of three things:

1. **Continue here.** The target action runs in this session.
2. **Hand the work to another session, which returns to its caller.** The target action runs in a session other than this one, which receives a packet. When that session has finished, its result returns to its caller.
3. **Return to the target's planner session.** The target action runs in the target's planner session, which receives a packet.

**How the kind is settled.** The route's command settles the kind when the route is taken, from the target action's Profile and Context and from the session that takes the route. The agent does not choose the kind.

| The target action | Kind |
|---|---|
| Profile `planner`, Context `same`, and this session is the target's planner session | continue here |
| Profile `planner`, Context `same`, and this session is a planner session while the target has none open | continue here; this session becomes the target's planner session |
| Profile `planner`, Context `same`, taken from any other session | return to the target's planner session |
| Any other Profile, such as `executor`, `worker` or `reviewer`; or Context `fresh` or `fork` | hand the work to another session |
| No target action: the route ends in an outcome, or goes to the routing layer | continue here |

**Which session the work is handed to.** The kind says only that the work moves. `sessions.context` settles which session receives it: the session that already holds the work, which is the default; a branch of that session; or a fresh one. The same rule may also reset the context of a planner action. The route is then of the third kind, whatever the table gives: the target action runs in the target's planner session, which is now a new one ("A new planner session").

**A session returns to its caller.** A session that was handed work returns in one of two ways:

- A worker started by a delegate step has one route, its return. It returns its drafts to the session that started it, which is waiting for them (`sessions.waiting`).
- A session that runs a whole action, such as execution, has that action's routes. The commit of the route it takes is its result, and that route returns to the target's planner session, which started it.

**A new planner session.** When the context is reset for a planner action, as for a correction classed effectively new, the new session takes the planner's work over. It is started only once the owner's explicit yes names the older planner session, which is then closed (`sessions.planner-session`, "Taking over or replacing"). The owner's yes to an effectively new correction is that yes when its question named the session. Otherwise the route's command asks for it, as part of the transition. Nothing returns to the older session.

**Return to the planner session.** The route's command finds the target's planner session and delivers the packet once (command `session`, `return`). Then one of three things is true:

- The packet was delivered, and the planner session starts the target action.
- No planner session was open. The command started a fresh one with the same packet, and that session is now the target's planner session.
- The planner session is open but the packet could not be delivered now. The result stays in the records, and the planner session picks it up (`sessions.waiting`, "Picking up a result").

The session that returned does not wait for a reply: its turn ends.

**What a packet holds.** A packet tells a session what to enter, and explains nothing more. It names the target, the action, the route's commit and the approval the start rests on (command `session`, "The packet"). The receiving session reads everything else from the repository, and takes its authority from its own action and the records (preamble `context-rules`).

**When a session has finished.** A session that has returned, or that has taken its route, stays open and idle, because the work may come back to it (`sessions.context`). It has finished when its work needs it no more: a reviewer, once its result is read; a worker, once its unit is verified; an executor, once its change is integrated; and any session, once another session has taken its work over. The session that started it closes it then (command `session`, `close`), and the cleanup at an integration closes those that are left (`sessions.cleanup`). No route closes a planner session by itself: a planner session is closed only on the owner's explicit yes that names it.

**Kit source:**
Owner, 2026-11-15 (roadmap source direction); the change's confirmed meaning (outcome part 2); roadmap item A6b ("Every route says one of three things"); `evidence/2026-11-15-simplest-design-review.md` Q4, rule 2 and its table. The second kind was reworded by F1 from "start a fresh session" on the owner's correction at the early read (owner, 2026-11-16; design D5, C2, item 8), and "A new planner session" and "When a session has finished" carry the owner's answer of the same day on closing other sessions. F2 made a reset of a planner action's context a case of the third kind, where the text had it follow the second, which returns to its caller (audit item SA-10). Schema §6 (routes carry no context or profile) and §6a (Context and Profile; the reworded `same` is held item H-S1 of the mapping). Baseline it replaces at cutover: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch`, `#Return to the planner` (one send to the labelled planner through `paseo send`, with a fresh planner as the reported fallback) and `#Host memory admission` (`close-source`). The improvement packets `improvements/bugs/kit-work-return-across-worktrees/` (a return that crosses worktrees, and a return to oneself) and `improvements/features/title-close-and-resume-job-workers/` (K2: a replaced worker is closed) are inputs. Every route's kind and default: `drafts/sessions.mapping.md`, "Route table".

## sessions.context · Resume, branch or fresh

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: work carries on in the session that already holds its context, so that nothing is read or worked out twice, and a session is reset only for a reason that can be named. Prevent: a fresh session started out of habit, a session that went off track carried on, or one session turned into several that do the same work.

**Statement:**
**Where it applies.** At every route between actions where the session context could be reset: wherever the target action could run either in a session that already holds the work's context, or in a new one. It applies after a question, a review or a correction, and at an ordinary next step alike. It applies in the same way when a delegate step hands a unit back to the worker that did it.

**Resume is the default.** The work continues in the session that already holds its context:

- a planner action runs in the target's planner session (`sessions.planner-session`);
- work that goes back to an executor or to a worker goes to that session, when it is still open (command `session`, `send`).

**A reset needs a technical constraint or an issue.** Start a new session only for one of these reasons:

1. the target action needs another profile or other permissions, as a read-only reviewer does;
2. the action must be independent of the earlier conversation, as an isolated review is;
3. another model is named for it;
4. the session is closed or cannot be reached, or nothing can be delivered into it;
5. its context is spent;
6. it was off track;
7. several units run at once.

Nothing else is a reason.

**Two ways to reset.**

- **Fresh.** A new session starts from the records alone (command `session`, `start`). This is the usual reset.
- **Branch.** A new session starts from a copy of an idle session's conversation, and the original's conversation is left as it was (command `session`, `branch`). Use a branch only when the conversation itself is needed and the same session cannot continue, for example because another model is named.

**A branch carries the work on.** A branch is never a way to turn one session into several that do the same work. When a branch takes over the work of the session it copies, that session does no more of it, and is closed once the branch has started. A planner session is closed in this way only on the owner's explicit yes that names it (`sessions.planner-session`, "Taking over or replacing").

**Who settles it.** The route's command settles what the records and the sessions show: the target action's Profile and Context, a model that the plan or an agreed orchestration names, whether the session is open and can be reached, and units that run at once. You judge the rest when you take the route: whether the session's context is spent, whether it was off track, and whether the conversation itself is needed. When you judge that a reset is needed, name it to the route's command, as fresh or as a branch, with its reason.

**Each action's considerations.** An action whose incoming routes carry this choice adds its own short considerations to this rule. They are shown with every route that leads to the action. Read them before you choose.

**Record a reset.** When the choice is not the default, the choice and its reason are recorded in one line. The route's command writes the line in the route's commit, from what it settled or from what you named. For a unit that a delegate step hands back, write the line in the entry that records the unit. A reset that the target action's own Profile or Context requires needs no line: the action's fields are the record.

**Two contexts are fixed.** Execution runs in a session of its own and never in the planner session, because it has another profile and its own model. When the work comes back to it, that session is resumed like any other. An isolated review is always fresh, because it must be independent of the earlier conversation. Do not choose otherwise for either.

**Changing the model partway.** A branch may run on another model than the session it copies. That carries one conversation on with a different model. Take the model for each step from the default pattern or from an agreed orchestration (`sessions.orchestration`), never from this rule.

**When neither can be done.** Resuming and branching both depend on the harness. When a session can be neither resumed nor branched, start a fresh one, which reads the records. Every action can be entered in that way, because every decision is in the records (preamble `context-rules`).

**Kit source:**
Owner, 2026-11-16, at the early read of this design, in three messages (change `design-planner-session-and-launches`, `plan-review.md`, "Execute escalation: owner's read (design D6)"): the choice between a fresh and a resumed session is about what makes the work most effective and cheapest in tokens; one shared rule with considerations for each action, and branching an idle session as a further mechanism, which also allows a change of model partway; the rule holds at every routing between actions where the session context could be reset, resuming is better in general unless there is a technical constraint or an issue, and one session is not forked into several. Design D5, "Owner corrections at the early read", C2, items 1 to 11. The list of seven reasons is the planner's reading of "a technical constraint or issue", and the owner's sheet says so. Earlier decisions it keeps: execution runs in a session of its own (owner, 2026-11-09; `drafts/execute.mapping.md`, Q7, point 1), and an isolated review is fresh (`review.isolation`). Schema §6a (Context: `same`, `fresh`, `fork`) and §7 (the trailers of a route's commit), as held items H-S1 and H-S2 of the mapping reword and extend them. It reverses the line of roadmap item A6b that Pi's context-carrying fork is added only if a real case shows the need (mapping, departure D5). Baseline: today's kit starts a fresh session at every lifecycle handoff (`.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch`). The improvement packet `improvements/features/title-close-and-resume-job-workers/` (K3: resuming an existing worker) is an input, now taken. Resuming and branching are documented for Pi and not proven here: `# Harness adapters` below. Each action's considerations: `drafts/sessions.mapping.md`, held item H-S30.

## sessions.owner-questions · Questions come through the planner

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: a question that the planner can settle never reaches the owner; a question that needs the owner reaches them in one place, with what they need to decide it; and the answer is kept in the owner's own words. Prevent: a worker that asks the owner, a question whose issue or facts changed on the way, a decision of the owner's taken by the planner, or an answer that lives only in a briefing.

**Statement:**
**A worker never asks the owner.** A session that is not the target's planner session never asks the owner anything. When it needs a decision, permission or direction that it cannot give itself, it first finishes whatever it safely can without the answer. Then it writes its exact question into the records, with what it returns:

- A worker returns the need with its result. It writes the question exactly as it means it, with what the question is about and what was tried.
- A session that runs a whole action, such as an executor, takes the blocked route. Its blocker entry gives the same exact question as what would unblock it, and names the session that asks (preamble `blocked-route`).

Its turn ends there. `sessions.context` settles whether it carries on later with the answer.

**A worker's question becomes its caller's.** The session that receives a worker's question handles it as its own. An executor answers what the plan and the records already settle. It puts anything else in its own blocker entry, unchanged, and names the worker's session.

**Settle it yourself when you may.** In the planner session, first decide whether the question needs the owner. Settle it yourself, without the owner, when the answer lies inside what the owner has already approved and inside your own authority as the planner (`owner.authority`). Record your answer, the approval it rests on, and that the planner gave it and not the owner, in the entry you commit.

**What goes to the owner.** A question that needs the owner's authority goes to the owner: an approval, a change of meaning, an effect outside the approved envelope, or a choice that is the owner's to make. Never settle one of these yourself.

**Bring it in your own words.** Ask the owner in the target's planner session, at the stop of the action the question is routed to (schema §4, "Where a step may stop"). Present the question in your own words. Add the context and perspective that the worker may lack: what is being asked, what it implies and what it means in practice. You may recommend. You may correct an assumption of the worker's, and you say that you do. When several questions are waiting, ask them at one stop (`owner.requests`).

**Never change the issue or the facts.** Present the core issue and the facts as they are, in the most complete, clear, accurate and actionable way. The worker's exact question stays in the records, with the session that asked.

**Record the answer in the owner's words.** The action that asked writes the owner's exact answer, in the owner's words, in the `authority` line of the entry it commits.

**Briefing the worker.** You may brief the session that does the work in your own words. The recorded answer stays the authority: that session reads it from the records, as an open item that its action command pastes (preamble `open-items`).

**After the answer.** `sessions.context` settles whether the session that asked carries on or another takes over. A session that was on track and needed only the answer resumes with it. A fresh one takes over when the session that asked was off track, when its context is spent, or when it can no longer be reached.

**Kit source:**
Owner, 2026-11-15 (roadmap source direction: questions come through the planner); the change's confirmed meaning (outcome part 3), as the owner corrected it at the early read (owner, 2026-11-16, three messages; change `design-planner-session-and-launches`, `plan-review.md`, "Execute escalation: owner's read (design D6)"; design D5, "Owner corrections at the early read", C1, items 1 to 6): the planner need not quote, may add its own view and is accountable for accurate communication; it shares the context and perspective that the worker may lack, may recommend and may correct the source agent's assumptions, and does not modify the core issue or the facts; and it may dispose of the question itself without the owner, which the owner calls a key pathway. The line between what the planner settles and what goes to the owner is the planner's reading, and the owner's sheet says so; today's kit lets Plan Review settle an Execute escalation in the same way (`.agents/skills/osgk-plan-review/SKILL.md`). `evidence/2026-11-15-simplest-design-review.md` Q4, rule 3, and section 3, items 7 and 8. Schema §4 ("Where a step may stop": a worker returns the need with its result, and `review.dispose` routes a blocker to the earliest action whose stop can ask it); preamble `blocked-route`; preamble `record-header` (`authority`). Settles A6a's held items H-A6b-5 and H-A6b-6 (`drafts/routing.mapping.md`). The two sentences of `drafts/execute.md` that name `review.dispose`'s stop are held item H-S14 of the mapping. Baseline: workers never talk to the owner (`framework.md`, profile `worker`; `drafts/execute.md`, `execute.worker`).

## sessions.launches · Launches

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: a session the work needs starts by itself, in the right place, with the model that was agreed, under an approval the owner has already given. Prevent: a manual step the owner did not need to take, a session started around the interface, a substituted model, or an approval stretched to a launch it does not cover.

**Statement:**
**Only through the interface.** Start, reach, read and close sessions only through `osgk session` (command `session`). Never start a session in any other way. Never send anything to an existing session except through `return` and `send`. When a limit stops a start, report the limit and give the owner the packet, so that they can start the session by hand.

**A route's launch asks nothing of the owner.** A route that hands the work to another session, or returns to one, does so in the route's command. The owner copies nothing, opens nothing and names no session.

**The model.** A profile says what a session is for and what it may do. It never fixes a model. The model and reasoning pair comes from the plan, from an agreed orchestration (`sessions.orchestration`) or from the owner's words, and from the role of the session's profile (`model-roles`) only when none of them names one. A launch from a route does not ask the owner about the model. A session outside a route takes a pair the owner names, or a role. If the owner's choice is missing or unclear, ask once. A pair that is unavailable stops the launch and is never substituted. A stronger pair than the one named is an escalation, and needs the owner's approval under every setting.

**Who approves which launch.** A launch rests on one owner act. Each act covers only the launches listed for it:

| Owner act | Launches it covers |
|---|---|
| The approved meaning of a change | a fresh planner session for the change, when a route needs one. A planner session that it would replace is closed only on the owner's yes that names it |
| The approved meaning of a change, once its plan has passed review; or, after "plan only", the owner's word to start the plan | every launch the plan names: execution, its workers, its reviews and the returns to the planner session |
| An approved orchestration | every launch it names |
| Entering an action, or approving a route into one | that action's session, and the workers and reviewers its steps start |
| A request to start a session ("start a session for X") | that launch, with the task text the agent writes from the request |
| A yes to a stated launch, or an approved escalation | that launch |

A session outside any route needs the owner's request or yes, or a plan or an orchestration that names it. Entering an action, or approving a route into one, never covers such a session: that act covers only the sessions listed for it above.

**Execution follows the approval of the meaning.** The owner's approval of a change's meaning also approves its execution, inside the approved effects. So the launch of execution asks nothing more once the plan has passed review. It waits only while the owner's "plan only" holds the plan (`review.planning`, `execute-now-or-hold`).

**The launch setting.** The project's `launch-approval` setting applies to every launch:

- `always-ask`: state the launch and its pair, and start only on the owner's yes. The owner's original request alone is not that yes.
- `ask-on-escalation`: start a launch that an owner act above covers, without asking. Ask only before an escalation.
- `always-external`: start nothing, and give the owner the packet.

No setting covers authority. A launch setting never implies an approval of meaning, an acceptance or a publication.

**Record the approval once.** Pass the owner's words to `start` once, as they were said. Where the setting needs no words for a covered launch, the packet says so and names the owner act that covers it. Ask the owner for a launch yes only when no act in the table covers the launch.

**No second session for the same work.** Before it starts a session, `start` looks for an open session with the same target, action and profile. When it finds one, it starts nothing and names that session. Use that session, or wait for it. Units that a plan or an agreed orchestration runs at once are the exception: name the unit in the call.

**A session outside a route.** The owner may ask for a session that no route starts: for other work on the same change, for an idea, or for work that is not governed. Offer one yourself when it would help the owner's request. State where it will run, what it will do, the task text it will receive and its pair, with a recommendation, and ask. One offer may list several sessions. Start only what the owner approves, exactly as stated. Show the owner the task text before the launch only when they did not ask for that session. The packet marks a task text that the agent wrote as the agent's. Such a session starts fresh, because no session holds its work yet. More work for a session that you started goes to that session (command `session`, `send`), under `sessions.context`.

**The new session's label.** A session for governed work is labelled at its start with its target and action. A session for work that is not governed has no label until it gets its own (`routing.focus`). Either way, the new session runs its own admission and inherits no authority.

**Where a session runs.** A session for a change runs in the change's worktree. A session for an idea runs in the project's primary checkout, and only while that checkout is on the default branch. Any other place is named in the launch, and is checked before the packet is delivered (command `session`, "What `start` does").

**A refused or uncertain start.** When the result shows that nothing started, correct the call and run it again under the same approval. Make at most three calls for one approved launch. When a start may have happened, look for the session first (command `session`, `read`), and run the call again only when there is none. A correction never changes the pair, the place, the task, the approval or a review's values. When the host has too little memory, close one of your own finished sessions and try again within the same three calls; if you have none to close, report the limit at once. After three calls, report the cause and give the owner the packet.

**Limits.** A session on another host is a limit: report it with the packet, and never reach that host through other tools. A place that does not exist yet, a host with too little memory and a pair that is not installed are limits too.

**Kit source:**
Owner, 2026-11-15 and 2026-11-16 (roadmap source direction; roadmap item A6b: "Route launches without manual owner steps … under `launch-approval`"); the change's confirmed meaning (outcome part 4). Baseline the launches match: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch`, `#Who approves which launch`, `#Confirm the launch`, `#Bounded launch recovery`, `#Work transitions inside a stage`, `#Helper limits`; `.openspec-kit/templates/agents-block.md` (the managed block's session bullet: today every session starts through `session-handoff.mjs`, never by a direct `paseo run`, and `paseo send` is used only by the helper's return routes); `openspec/specs/governed-work/spec.md` (the launch requirements `conversion/sessions/drift.md` lists). The escalation rules are those of the roadmap `owner-configured-models-toward-automated-lifecycle-handoffs` ("No setting covers authority"; an escalation is never automatic); its `never-ask` setting and escalation ladder are its item 5, after cutover. `model-roles` (the pair, the tiers, no substitution) is adopted and is not redrafted. "The model" carries the owner's answer at the early read that a profile never fixes a model; the second row of the table and "Execution follows the approval of the meaning" carry the owner's direction that execution starts by itself after the approval of the meaning, as in today's kit (`.openspec-kit/standards/planning-and-exploration.md#Add requirements for protected planning meaning`); and "No second session for the same work" carries the owner's wish for a safeguard against overlapping sessions (owner, 2026-11-16; design D5, "Owner corrections at the early read", Q1, C3 and A8). The sentence after the table that entering an action or approving a route never covers a session outside any route keeps today's exclusion (`openspec/specs/governed-work/spec.md#Requirement: Non-change launches need an explicit owner request or offer yes`: "Lifecycle-transition approval SHALL NOT approve it"; frame rows R2311h and R2362), added by F2 (audit item SA-6). Held rows and drift rows: `drafts/sessions.mapping.md`, "Rows by draft item".

## sessions.from-a-follow-up · A new planner session from a follow-up

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: a follow-up the owner wants started now gets its own planner session in one step, while this session keeps its own target. Prevent: this session switched away from its work, a second planner session for the follow-up's target, or a new session that starts with nothing to read.

**Statement:**
**One step.** When the owner answers "now" to a follow-up (preamble `follow-ups`, "Start now"), do not switch this session to the follow-up's target. Run one call, `osgk session start --from-follow-up <id>`. It starts a fresh planner session for the follow-up's destination, with the follow-up as its input. This session carries on with its own target.

**Fresh, or a branch.** The new session works on another target, so this session cannot carry that work on itself. Start it fresh, from the follow-up's note: that is the usual reset (`sessions.context`). Start it as a branch of this session only when the conversation itself is what the new session needs and the note cannot carry it (`osgk session branch --from-follow-up <id>`). Either way this session keeps its own target and stays open.

**Before the call.** Make sure the follow-up's note says what the new session needs, because a fresh session receives the follow-up and nothing of this conversation. The owner's "now" also confirms a follow-up that is still `unconfirmed`: run `osgk follow-up point` with their words first.

**What the call does.** It reads the follow-up and takes from it the target and the entry action: `idea.intent` for a new or an existing idea, and for a change the latest action its records allow to start (`routing.entry-action`). It starts a planner session labelled for that target, in the place where that target's sessions run. The packet carries the follow-up: its id, its summary, the owner's words and its analysis note.

**If the destination already has a planner session.** The call starts nothing and returns that session's name. Tell the owner the name. The follow-up is shown there at the start of the target's next action (preamble `open-items`).

**The owner's "now" is the approval.** It is a request to start that session, so ask for no second yes. Under `always-ask`, state the launch and its pair first (`sessions.launches`, "The launch setting").

**Found later.** Nothing returns from the new session to this one. Tell the owner the new session's name, so that they can open it. Later it is found as its target's planner session, from the target's commits (`sessions.planner-session`, "Which session it is").

**Kit source:**
Owner, 2026-11-15 (roadmap source direction); the change's confirmed meaning (outcome part 5); roadmap item A6b ("A new session from a follow-up": one step, a fresh planner session, found later from the idea's commits and their trailers; Pi's context-carrying fork only if a real case shows that the conversation itself was the needed input). The owner reversed that last line at the early read (owner, 2026-11-16; design D5, C2): a branch is designed now, and "Fresh, or a branch" says when it is used (mapping, departure D5). Settles A6a's held item H-A6b-1 (`drafts/routing.mapping.md`); the changed sentence of preamble `follow-ups`, "Start now", is held item H-S18 of the mapping. Baseline: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch` (today an owner-requested session through the helper's non-change form, into the default Paseo workspace). The lookup from commits rests on the runtime's B3 spike (`openspec/changes/archive/2026-10-28-runtime-git-pi-spike/report.md`).

## sessions.waiting · Waiting for a session's result

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: a short result is collected in the same turn, a long one never holds a turn open, and no result depends on a message arriving. Prevent: a planner session kept busy for hours, a second reviewer started while one is running, a partial result used as a result, or a finished result that nobody reads.

**Statement:**
**A short session: wait in your turn.** For a session that a delegate step started, such as a review or research, wait in the same turn with `osgk session wait`. Each call waits up to ten minutes and returns `finished`, `running`, `stalled` or `failed`. While it returns `running`, call it again. Waiting sends the session nothing and is not a retry. Never start another session for the same unit while one is running. Change nothing in the worktree of a running review until its final result.

**When a short wait ends badly.** A session is `stalled` when its record has not grown for five minutes. It is `failed` when it ended in an error, cannot be found, or is still running at its ceiling, which is sixty minutes for a review. Neither gives a partial result. Close the session, so that it does not run on (command `session`, `close`), and then do what the step that started the session says for a failure (`reviewer-dispatch`; `recovery.bounded`). Close a session in the same way when you give its wait up before it has ended.

**Read what the session did.** Before you act on any result, read what the session actually did (command `session`, `read`). Do this for a normal return too, because a session's reply can misstate what it did.

**A long session: end your turn.** For a session started for a whole action, such as execution, do not wait. Tell the owner in a few lines what was launched: the session's name, its model, what it will do and what will come back. Then end the turn. The session's result is the commit of the route it takes, so it is in the records whether or not anything is delivered.

**Picking up a result.** The planner session picks the result up in one of two ways. Never count on the first:

1. The harness delivers the return, and the planner session starts the target action from the packet.
2. At the owner's next message, the planner session reads what the target's sessions have committed since its own last commit (`osgk session find`, then the records). It starts the action that the newest route names before it answers anything that depends on the result.

Both ways lead to the same commit. Do not start an action that the records show has already started.

**Say what is running, and how far it is.** When the owner writes while another session is working on the target, report that session's progress before you answer: its name, the tasks done and still open in the task ledger (fact `plan.progress`), and its last commit. Report only what the session has recorded. There is no live feed.

**A session with no owner.** A session that runs a whole action and starts workers, such as an executor, waits for them in its turn with repeated `wait` calls, however long they take. It has no owner message to wait for.

**Kit source:**
The change's confirmed meaning, decision 5 (owner, "approve", 2026-11-16: for short sessions the planner waits in its turn; for long ones it ends its turn and the result is committed to the records; "The design must work without live delivery") and "What is uncertain" (waking an idle planner session from outside is unproven in Pi). Baseline: `.openspec-kit/standards/review-and-response.md#Freeze a contained packet`, `.openspec-kit/standards/isolated-agent-profiles.md` and `openspec/specs/governed-review/spec.md` (a running local review is polled with `review-poll` until it ends: ten minutes a call, a five-minute stall, sixty minutes in all, no partial result); `.openspec-kit/standards/harness-workspaces.md#Work sessions` ("The planner must end its turn after launching work and wait for the return without polling"). "Read what the session did" is the owner's general rule of 2026-11-09 in `drafts/execute.md` (`delegate-tasks`), restated here for every waiting session. "Say what is running, and how far it is" carries the owner's wish at the early read to see a status update from the task ledger during a long execution (owner, 2026-11-16; design D5, A3). Drift row SD7; the changed sentence of `reviewer-dispatch` is held item H-S12 of the mapping. The close after a wait that ended badly or was given up carries SD7's last sentence, on a review that nobody polls any more: today's helper ends a reviewer at every exit of a call, and one that no call waits for runs on (`.openspec-kit/standards/review-and-response.md#Freeze a contained packet`; `.openspec-kit/lib/session-handoff/review.mjs`). Added by F2 (audit item SA-8).

## sessions.orchestration · Flexible orchestration

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: the owner gets the sequence of sessions and models that suits the work, by prescribing it or by asking for one. Prevent: an orchestration that drops a record, an approval or a review; a sequence the owner never saw; a quiet departure from what was agreed; or a substituted model.

**Statement:**
**A default pattern.** The routes, the profiles and the models of the actions are a default pattern, not a fixed one. The model the plan names, the model tiers, the executor levels and the default of `sessions.context` are parts of it. The default applies wherever the owner and an agreed orchestration say nothing.

**The owner prescribes.** The owner may prescribe who does the work, in any detail: from naming one model for one session to laying out every part, with its session, its model and its order. Their words are the approval. Ask nothing more, unless something they prescribed is unclear or cannot be done.

**The owner asks for a design.** When the owner asks you to design the sequence, propose it: each part, the session it runs in, its model and reasoning, the order, what each part receives and what it returns. Set it beside the default pattern, and say what it costs and what it saves. You may also propose one unasked, when the work is clearly better served by it than by the default.

**Four limits.**

1. The owner approves an orchestration that the agent designed before it is used.
2. The agreed orchestration is recorded with the target. When it is agreed while a change is planned, it is part of the plan's design. Otherwise it is written, with the owner's words, in the entry that the current action commits. Nothing else stores it.
3. A departure from it returns to the owner. A different model, session, order or number of parts than was agreed is proposed and approved before it is used. Repeating a part after a failure is not a departure when the orchestration says how a failure is handled; when it does not, `recovery.bounded` applies.
4. An orchestration changes who does the work and with which model. It never changes which records are written, which approvals are asked or which reviews run. A proposal that would change those is a change to the actions, not an orchestration: say so, and route it as one.

**An unavailable model stops the work.** When a model that the orchestration names cannot be used, stop and tell the owner. Never substitute another.

**Running it.** Start each session of the orchestration with `osgk session start`, with the pair and the task that the orchestration names. The approved orchestration covers those launches (`sessions.launches`, "Who approves which launch"). Where the orchestration names a part's session, that settles its context. Where it says nothing, `sessions.context` applies. A part that carries one conversation on with another model starts as a branch (`sessions.context`, "Changing the model partway"). Wait as `sessions.waiting` says: a part that takes long is a long session. Commit each part's result before the next part starts, so that the sequence can be followed from the records.

**A project's own sessions.** A project that orchestrates work of its own, outside the actions, uses the same interface. Its planner session is labelled OPERATE with the operation's name. It starts its work sessions with `start`, sends more work to one of them with `send`, and each of them returns to it with `return`, which goes to the session that started it.

**Kit source:**
Owner, 2026-11-16 (roadmap source direction, the three directions set while A6b was being started; roadmap item A6b, "Flexible orchestration"); the change's confirmed meaning, decision 4 (the four limits, with the two clarifications: "when you prescribe something in chat, your words are the approval; and an unavailable model stops the work and is never substituted"). The example the roadmap names is A6a's sittings table (`openspec/changes/archive/2026-11-16-design-routing-follow-ups-and-focus/`). Parts of the default pattern: `model-roles` (tiers; no substitution), the owner's Q7 answer on executor levels (`drafts/execute.mapping.md`, Q7, held for A4b and C1). Baseline for "A project's own sessions": `.openspec-kit/standards/harness-workspaces.md#Work sessions` and `#Work transitions inside a stage` (the work identity, `mark-planner --work-id`, `return --work-id`), drift rows DR7 and DR8.

## sessions.cleanup · Cleanup at every integration

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: every integration leaves the repository and the list of sessions tidy, and the owner decides about everything that was not the operation's own. Prevent: leftovers that build up unseen, anything removed that the owner did not release, or work lost to a cleanup.

**Statement:**
**When.** Every route that integrates a branch into the default branch ends with cleanup, whatever its target. Cleanup runs after the integration is verified, never before. A cleanup that fails, or that is unsure, keeps what it could not remove and reports it. It never undoes the integration or makes it fail.

**Removed without asking.** The operation removes what the integration has finished with:

- the integrated branch, local and remote, whichever session created it;
- that branch's worktree;
- the operation's own scratch folders;
- the operation's own finished worker sessions, which are closed.

No other session is closed without the owner's answer that names it: not a session of another target, and not a planner session.

**Listed with a recommendation.** The operation also looks for other leftovers. It lists each one for the owner, with what it is, why it looks finished and one recommendation: remove it, or keep it, with the reason. The leftovers it looks for are:

- other branches already merged into the default branch;
- worktrees whose branch is gone or merged;
- open sessions of closed targets;
- orphaned follow-ups (`osgk follow-up list --orphaned`);
- proposed ideas whose origin has closed and that nothing took up.

Each one is removed only on the owner's answer. The answer releases exactly what it names: a branch by its name, a session by its name, a follow-up by its id. A plain yes releases the items that were listed and nothing else.

**Never removed.**

- An unmerged branch. It is listed, and no removal is recommended.
- A session's files. Closing a session stops it and marks it closed; its record stays.
- Untracked files.
- Anything outside this repository.

**When the list is shown.** If the action that integrates stops for the owner before its route, as `change.complete` does at its acceptance stop, take the inventory before that stop. Show the list with the stop's own question. The answers are recorded there, and the cleanup applies them after the integration is verified. The stop does not wait for these answers: an item the owner leaves unanswered stays. The closing message lists anything that is found only afterwards. When the action has no owner stop, the closing message carries the whole list.

**A later answer.** The owner's reply to a list in a closing message is an ordinary owner message. Apply each answer through the same commands: `branch-cleanup` for a branch or a worktree, with the owner's words as the release; `osgk session close` for a session; `osgk follow-up drop` or `point` for a follow-up or a proposed idea. An item the owner does not answer stays, and is listed again at the next cleanup.

**Every removal is guarded.** Each removal is checked again when it is made (`branch-cleanup`). Whatever the owner released, nothing is removed that is unmerged, has uncommitted changes, is in use by another worktree or by a running session, or is in the middle of a Git operation. It is kept, and reported with the reason. A branch's remote copy is deleted only when the published default branch contains it. On a route that publishes nothing, as `change.complete`'s local-only route, the cleanup makes no remote query and changes nothing remote: the remote copy stays, and is reported as kept.

**Report.** The closing message reports every candidate as removed, or as kept with the command's own reason, and says what became of the local default branch.

**Kit source:**
Owner, 2026-11-16 (roadmap item A6b, "Cleanup at every integration", A6a's held item H-L1 as the owner widened it); the change's confirmed meaning, decision 2 (the three classes, word for word). Baseline it starts from: today's `osgk branch-cleanup` and its release rules (`.openspec-kit/standards/operations-and-handoffs.md#Assess and clean integrated residue`: creator release for what the same operation created and finished with, owner release by exact branch); `.agents/skills/osgk-roadmap-develop/SKILL.md` (the entry inventory, the release question and the return's report: today the sweep of other leftovers runs only there; drift rows SD10 and SD11); `.openspec-kit/standards/harness-workspaces.md#Completion and retained workspaces`. It is a third moment for `osgk follow-up list --orphaned`: the amended paragraph of `routing.follow-up-outcomes`, "Cleanup", is held item H-S16 of the mapping. The replacement Definition and Effects of `branch-cleanup` are held items H-S9 and H-S10. "Removed without asking" carries the owner's answer at the early read that other sessions are closed only cautiously, with explicit approval (owner, 2026-11-16; design D5, A10). Two changes by F2: the integrated branch and its worktree are removed whichever session created them, as decision 2 has it, where today's creator release covers only what the same operation created (audit item SA-3); and the local-only route's rule of no remote query and no remote change is kept (the same standard, step 5; ledger rows complete R90b and frame R515; audit item SA-2). Settles A6a's held item H-L1 (`drafts/routing.mapping.md`).

## sessions.another-repository · A session in another repository

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: something that belongs to another repository is raised there, under that repository's own rules, with the owner's knowledge. Prevent: sensitive detail leaving this project, work in a checkout that is not verified, or this session acting under another repository's authority.

**Statement:**
**Only after the owner's yes.** Start a session in another repository only when the owner has said yes to that session, for that repository. Ask when you notice the item (preamble `follow-ups`, "Another repository"). The owner's own request for such a session is the yes.

**Remove sensitive detail first.** Before anything leaves this project, remove sensitive detail from the text the new session will receive (`records.privacy`). When what you removed changes what the text says, show the owner the text before the call.

**A qualified checkout on this host.** The session starts only in a checkout on this host that is verified, from Git, to be that repository (a qualified checkout). Run that repository's own `osgk session start`, from its primary checkout. That repository's rules then place, label and admit the session.

**It is a planner session there.** The new session is a planner session of the other repository, for the idea it is given, and it enters that repository's own `idea.intent`. It takes no authority, label or rule from this session. It starts fresh, from the cleaned text and nothing of this conversation, and is never started as a branch. Nothing returns here: this session does not wait for it, read it or close it. Tell the owner its name and where it runs.

**No qualified checkout.** When this host has no qualified checkout of that repository, start nothing. Give the owner the text, with the sensitive detail removed, to take there themselves.

**Do not switch.** Do not switch this session to the other repository to do the work there.

**Kit source:**
The change's confirmed meaning, decision 3 (owner, "approve", 2026-11-16, word for word); roadmap item A6b. Settles A6a's held item H-A6b-8 (`drafts/routing.mapping.md`); step 3 of preamble `follow-ups`, "Another repository", is held item H-S18 of the mapping. Baseline: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch` ("To open such a session in another OSGK-governed project … run that project's own helper from that project's primary checkout"; frame rows R2317 and R2319); `.openspec-kit/standards/improvement-proposals.md#Choose the repository before capture` (today the agent switches checkout itself where one is qualified, or gives a sanitized manual handoff); drift row SD5 (a session in a named place, checked before the packet).

# Commands

## session · Session interface

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is.** `osgk session` is the one way the kit starts, reaches, reads and closes agent sessions. It has nine operations: `start`, `branch`, `send`, `return`, `wait`, `read`, `find`, `label` and `close`. Route commands, delegate steps and the agent run it. Everything that depends on the harness is behind it, in an adapter. No operation, option or result names a harness.

**No list of sessions.** The interface keeps no list or index of sessions. A target's sessions are found from the target's commits. What a session is (its label, its profile and the session that started it) is stored with the session itself.

**A session's reference.** Each session has one reference, a text that the adapter issues and that only the adapter interprets. `start` and `branch` issue it for a session they start. A session that the owner opened by hand gets its reference when its label is first written. Every other operation takes a reference. The record header's `session` field holds it, and so does a trailer of each commit the session makes (schema §7).

**A session's state.** `running`: the session is in a turn. `idle`: it is open and waiting. `closed`: it was stopped and marked closed, and its files are kept. `missing`: the adapter cannot find it.

**`start`.** `osgk session start` starts one session and delivers its packet. It takes:

- the profile (`planner`, `executor`, `worker`, `reviewer` or another profile of the catalogue);
- the target and the action, for governed work, which become the session's label; or a short title, for a session that is not governed, which gets no label;
- the model and reasoning pair, with where it comes from: the plan, an agreed orchestration, the owner's words or the profile's role. `model-roles` resolves and checks it;
- the approval: the owner's words, once, or the owner act that covers the launch (`sessions.launches`, "Who approves which launch");
- the place, only when it is not the target's own;
- the task text, for a session outside a route, with who wrote it;
- `--from-follow-up <id>`, in place of the target, the action and the task (`sessions.from-a-follow-up`);
- `--replaces <reference>`, for a session that the new one replaces;
- `--unit <name>`, when a plan or an agreed orchestration runs several units of one action at once;
- the reason, when the start resets a session context (`sessions.context`, "Record a reset"). It is stored with the session;
- `--wait`, to wait for the result in the same call, and `--ceiling <minutes>`, the longest the session may run.

**What `start` checks first.** It checks the whole call before it does anything. A refusal starts nothing, and lists every problem with its fix and a corrected call. It refuses:

- an option or a target name that is unknown or badly formed;
- a pair that is unavailable, which is never substituted;
- a launch that no approval covers under the project's setting;
- a caller that is working on a different change from the one named;
- a session that would overlap: an open session already has the same target, action and profile, and the call names no unit of its own. The refusal names the session it found. For the profile `planner` the action is not compared, because a target has one planner session. The check looks among the target's sessions as `find` lists them;
- a place that does not exist, that is not a registered worktree or checkout of the expected repository, or that matches more than one;
- a caller whose own reference cannot be read, because the new session records it as the session that started it;
- a host with too little free memory for one more session. It measures memory only, and sets no limit on the number of sessions.

It derives the repository, the branch, the commit and the default branch from Git. The caller never supplies them, and the command guesses no value that it cannot prove. When `origin/HEAD` is not set locally and the remote advertises its default branch, the command records it (`git remote set-head origin --auto`) and uses it.

**What `start` does.** In this order, it:

1. issues the reference;
2. creates the session in the place, with its profile's tools (a reviewer's are read-only);
3. stores the label, the profile and the starting session's reference with it;
4. names it (see `label`);
5. checks that the session exists in the intended place;
6. delivers the packet.

If the check of the place fails, it closes the session, delivers nothing and reports the mismatch. The new session runs on its own and outlives the session that started it. When `--replaces` is given, the replaced session is closed once the new one has started, under the conditions of `close`.

**The packet.** `start`, `branch`, `send` and `return` compose the packet from structured fields. The caller writes none of it, except a task text. It holds:

- the target and the action to enter;
- the repository, the branch and the commit;
- the approval: the owner's words, or a note that the setting needed none, with the owner act that covers the launch;
- the pair and where it came from;
- the reference of the session that sent it;
- for a session outside a route, the task text, marked as the owner's or the agent's.

It restates no scope, tasks, procedure or plan content. The identity of the handoff is derived from the action, the target, the branch and the commit, never from the caller's text.

**What `start` returns.** One of:

- `started`, with the reference, the name, the place and the pair. With `--wait`, it also gives the result, as `wait` returns it.
- `refused`, with every problem.
- `uncertain`, when a start may have happened. It gives the reference it issued, so that `read` can settle whether the session exists.

Whenever nothing started, it also returns the packet as text that the owner can use to start the session by hand.

**`branch`.** `osgk session branch` starts one session from a copy of another session's conversation, and delivers its packet. The conversation of the session it copies is left as it was. It takes:

- the reference of the session to copy. That session is the caller itself, or a session that the caller started and that is `idle`. A copy of the caller is taken when the caller's turn ends;
- everything that `start` takes, except the profile, which is that of the session it copies. The pair may differ from that session's;
- `--replaces <reference>`, naming the session it copies, when the branch takes that session's work over.

It checks everything that `start` checks and refuses in the same way. A branch that would do the same work as the session it copies, without replacing it, is an overlap and is refused. It stores with the new session the reference of the session it copied. It returns what `start` returns, and one result more: `cannot-branch`, with the reason, when the harness cannot copy the session. Nothing has started then, and the caller starts a fresh session (`sessions.context`, "When neither can be done").

**`send`.** `osgk session send` sends one message to a session that the caller started, so that the session carries its work on (`sessions.context`). It takes the session's reference, and one of two things:

- a route's packet, when a route hands the work back to that session. The command composes it as `start` does;
- a text, such as a correction to a unit or a briefing on an answer, marked as the owner's words or the agent's.

With `--wait`, it waits for the result in the same call. It sends once. It changes nothing of the session: its profile, its pair, its place and its label stay as they are. It returns one of:

- `delivered`: the session received the message and started a turn. With `--wait`, it also gives the result, as `wait` returns it.
- `not-delivered`, with the reason: the session is in a turn, is closed or missing, or the harness cannot deliver into it. Nothing was sent, and the caller resets the context (`sessions.context`).
- `refused`: the caller did not start that session, or the call is badly formed.

**`return`.** `osgk session return` sends one packet back up: to the target's planner session, or to the session that started the caller. `send` is the only other operation that sends to a session that already exists, and it goes the other way. With a target, it goes to that target's planner session. With no target, it goes to the session that started the caller; this is for a session outside the actions. The packet names the route's commit, which holds the result. It finds the session from the target's commits, wherever that session's worktree is, and not from the caller's directory. It sends once and waits for no reply. It returns one of:

- `delivered`: the session received the packet.
- `started-fresh`: no planner session was open, so it started a fresh one with the packet, as `start` does, with the planner's role.
- `left-in-records`, with the reason: the session is in a turn, the packet cannot be delivered into an open session, or more than one session claims the target. Nothing was sent, and the result waits in the records.
- `self`: the caller is itself the session the return would go to. Nothing was sent.

**`wait`.** `osgk session wait` waits for a session's turn to end. It takes one or more references. Each call waits at most ten minutes. For each session it returns one of:

- `finished`, with the session's last reply;
- `running`;
- `stalled`: the session's record has not grown for five minutes;
- `failed`: the session ended in an error, is missing, or was still running at its ceiling. At the ceiling, `wait` stops the session.

It sends the session nothing. A call that was interrupted is run again, and continues the same wait.

**`read`.** `osgk session read` reads one session without changing it. It takes a reference. It returns the state, the label, the profile, the name, the place, the session that started it, the pair and, when the turn has ended, the last reply. It also returns where the session's own record is, so that the caller can see what the session actually did.

**`find`.** `osgk session find` lists a target's sessions. It takes a target. It reads the session trailers of the target's commits, and asks the adapter for each session's state and label as they are now. It returns each session with its profile, the actions and commits it made, its state and its label. It names the target's planner session: the open session whose label names the target and whose profile is `planner`. When there is none, or more than one, it says so. A session that has committed nothing yet is listed only when the adapter can list sessions by their stored label. When it cannot, only the session that started it knows it.

**`label`.** `osgk session label` reads and writes the label of the calling session. `osgk session-label` (command `session-label`) runs through it:

- `show` returns the label.
- `set` writes the label, and returns two blocks: the label it replaced, or "no label", and the label as it is now.
- `clear` removes the label, and returns the label it replaced.

The label is stored with the session, never in the repository. Each write also sets the session's name in the harness's own list of sessions:

```
<target> · <action> · <profile>
DIRECT · <scope>
OPERATE · <operation>
```

A session with no label keeps the name the harness gave it, or the title it was started with. The name is built only from the label, the profile and the title. It carries no approval words and no note. The name is where the owner sees what a session is working on.

**`close`.** `osgk session close` stops a session and marks it closed: its state becomes `closed`, and its name gains `closed · ` at the front. It never deletes a session's files. It takes a reference. With none, it closes the calling session once its turn ends. It closes a session only when one of these is true:

- the caller started it, and it has finished (`sessions.route-kinds`, "When a session has finished"), or the wait for it ended badly or was given up (`sessions.waiting`, "When a short wait ends badly");
- it is a finished worker's or executor's session of the caller's own target, named by that target's commits;
- it is a planner session, and the owner's explicit yes names it (`sessions.planner-session`, "Taking over or replacing");
- the owner's answer at a cleanup names it (`sessions.cleanup`).

The call passes the owner's words for the last two.

It does not close a `running` session, with two exceptions: a route's command that stops a live execution (`execution-stop`), and a caller that closes a session it started for a delegate step, when the wait for it ended badly or was given up. It returns `closed`, `already-closed`, `left` with the reason, or `refused`.

**Effects:**
`start` starts one session, and closes the session it replaces. `branch` starts one session from a copy of another's conversation, and closes the session it replaces. `send` sends one message to a session that the caller started. `return` sends one packet, or starts one fresh planner session. `label` writes the calling session's label and name. `close` stops one session and marks it closed. `wait` stops a session that is still running at its ceiling, and is otherwise read-only. `read` and `find` are read-only. `start` and `branch` may record the remote's default branch locally when `origin/HEAD` is not set. No operation otherwise writes to the repository, commits, pushes or deletes a session's files.

**Kit source:**
Owner, 2026-11-15 and 2026-11-16 (roadmap item A6b, "A harness-neutral session interface": start a session with its profile, model and label; send a return; wait for or read a result; find a target's sessions; read or write the label; and close; "No stored session index"; "Nothing in the design depends on Paseo"); the change's confirmed meaning (outcome part 6, and decision 1 for `label`: the label is stored with the session and shown as its name in the harness's own session list). `label` settles A6a's held items H-A6b-2 and H-A6b-7, and returns the label it replaces as H-A4b-4 asks (`drafts/routing.mapping.md`). Baseline it replaces at cutover: `.openspec-kit/bin/session-handoff.mjs` and `.openspec-kit/lib/session-handoff/` (`start`, `close-source`, `mark-planner`, `return`, `review-poll`, with the Paseo CLI behind them); `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch`, `#Bounded launch recovery`, `#Host memory admission`, `#Return to the planner`, `#Work sessions`; `openspec/specs/governed-work/spec.md` (the helper validates the whole call before any effect; it derives only values it can prove; only `close-source` and `return` address sessions the helper did not start; session titles are helper-built). The lookup from commits and the stored parent link rest on the runtime's B3 spike (`openspec/changes/archive/2026-10-28-runtime-git-pi-spike/report.md`); the session trailer is held item H-S2 of the mapping. The improvement packets `improvements/features/title-close-and-resume-job-workers/` (K1: the profile in the name; K2: `--replaces`) and `improvements/bugs/kit-work-return-across-worktrees/` (`self`; a return found from commits, across worktrees) are inputs. `branch` and `send` were added by F1 for the session context (owner, 2026-11-16, at the early read; design D5, "Owner corrections at the early read", C2, item 10), the overlap check of `start` carries the owner's wish for a safeguard against overlapping sessions (A8), and the third condition of `close` carries the owner's answer that another session is closed only with explicit approval (A10). Two additions by F2: the recovery of an unset `origin/HEAD` (drift row SD8, its third sentence; `openspec/specs/governed-work/spec.md`, scenario "origin/HEAD is unset"; audit item SA-7), and the close of a session whose wait ended badly or was given up (drift row SD7, its last sentence; audit item SA-8). How each operation maps to Pi, and what a Claude Code adapter would need: `# Harness adapters` below.

# Harness adapters

An adapter is the part of `osgk session` that speaks to one harness. The operations above are the same for every harness; only the adapter differs. Pi is the first adapter and the only one designed in full. Nothing below is built, and nothing was run for this design.

## Pi

Pi 1.5.2. The files named are in Pi's installed documentation, `~/.local/share/node-runtime/lib/node_modules/@earendil-works/pi-coding-agent/docs/`. "Proven by B3" means the runtime's B3 spike showed it (`openspec/changes/archive/2026-10-28-runtime-git-pi-spike/report.md`; Pi 1.2.0, with no model called). Everything else is "documented, not proven here": the runtime proves it live when it builds the adapter, and a gap found then comes back to this design as a correction.

| Operation | What it needs | What Pi provides | Where Pi documents it | Status |
|---|---|---|---|---|
| `start` | Create a session with a chosen reference, in a chosen directory | The SDK's `createAgentSession()` with a `SessionManager` and `cwd`; or `pi --session-id <id>` run in that directory | `sdk.md` › "Session lifecycle", "Session storage"; `cli.md` › "Sessions" | Creating a session through the SDK: proven by B3. A chosen id through `--session-id`: documented, not proven here |
| `start` | Set the model and reasoning pair | `--model <provider/id>` and `--thinking <level>` | `cli.md` › "Models" | Documented, not proven here (B3 called no model) |
| `start` | Give the session its profile's tools, read-only for a reviewer | `--tools <list>`, `--exclude-tools <list>` | `cli.md` › "Tools" | Documented, not proven here |
| `start` | Store the label, the profile and the starting session with the session | The session header's `parentSession`, and a custom entry, which is not sent to the model | `session-format.md` › "SessionHeader", "CustomEntry" | Proven by B3: a parent link and a custom entry were written through the SDK and read back |
| `start` | Read the caller's own reference | `PI_SESSION_ID` and `PI_SESSION_FILE`, which Pi gives to every command its shell tool runs | `environment-variables.md` › "Shell Tool Session Environment" | Documented, not proven here |
| `start` | Check that the session exists in the intended place | The session header's `id` and `cwd`, read from the session file | `session-format.md` › "File Location", "SessionHeader"; `json.md` › "Session header" | Finding a session's file by its id and reading its header: proven by B3. Comparing `cwd`: documented, not proven here |
| `start` | Deliver the packet as the first message, in a process that outlives the caller | `pi -p "<packet>"`, which runs the prompt and exits; or `--mode rpc`, a long-lived process that takes more prompts; or the SDK's `session.prompt()` | `cli.md` › "Invocation and output"; `cli-integration.md` › "Print to stdout", "Control Pi with RPC"; `sdk.md` › "Prompting" | Documented, not proven here. Pi writes nothing to disk until the first message (B3) |
| `start` | Refuse when the host has too little memory | Nothing. The adapter measures memory itself, as today's helper does | none | The adapter's own; not Pi's |
| `start`, `branch` | Look for an open session with the same target, action and profile | As for `find`: the target's commits, then each session's stored label; and the SDK's session listing, for a session that has committed nothing | none (Git); `sdk.md` › "Session storage" | As for `find`: the lookup from commits is proven by B3; the listing is documented, not proven here |
| `branch` | Start a session from a copy of an idle session's conversation, with a chosen reference, and leave the original as it was | `pi --fork <path\|id>`, which forks a session into a new session in the current directory, with `--session-id <id>` to choose the new id and `-p "<packet>"` to deliver the packet. The new session's header records the session it came from (`parentSession`) | `cli.md` › "Sessions" (`--fork`; "Combine it with `--fork` to choose the new ID"); `sessions.md` › "Continue or switch sessions" (the table of working directories; "The original stays unchanged") and "Choose how to branch"; `session-format.md` › "SessionHeader" | Documented, not proven here. B3 forked no session |
| `branch` | Run the branch on another model and reasoning pair | `--model <provider/id>` and `--thinking <level>`, given at the start with `--fork`. For a session that the adapter's own process holds: the RPC command `clone`, then `set_model` and `set_thinking_level` | `cli.md` › "Models", "Sessions"; `rpc-commands.md` › "clone", "set_model", "set_thinking_level" | Documented, not proven here. `cli.md` lists what `--fork` cannot be combined with, and `--model` is not among them; it does not show the two together |
| `send` | Deliver a message to an idle session that the caller started, so that it runs another turn | Open the session again and prompt it: `pi --session <path\|id> -p "<message>"`, which resumes the session in its working directory. For a session that the adapter's own process holds: the RPC command `prompt` | `cli.md` › "Sessions" (`--session`), "Invocation and output"; `rpc-commands.md` › "prompt" | Documented, not proven here. B3 did not continue a session |
| `send` | Refuse to send into a session that is in a turn | For a session in the adapter's own process: the RPC command `get_state` (`isStreaming`); and `prompt` returns an error while the agent is streaming, unless a `streamingBehavior` is given. Otherwise the adapter's own knowledge of the process it started | `rpc-commands.md` › "get_state", "prompt" ("During streaming") | Documented, not proven here. For a session in a process the adapter did not start, Pi documents no way, and the operation returns `not-delivered` |
| `return` | Deliver a packet to a session that no process has open | Open the session again and prompt it: `pi --session <id> -p "<packet>"`, or the SDK's `SessionManager` and `session.prompt()` | `cli.md` › "Sessions"; `sdk.md` › "Session storage", "Prompting" | Documented, not proven here. B3 did not continue a session |
| `return` | Deliver a packet to a session that the adapter's own process holds | The RPC commands `prompt` and, while the session is in a turn, `follow_up` | `rpc.md` › "Run lifecycle"; `rpc-commands.md` › "prompt", "follow_up" | Documented, not proven here |
| `return` | Deliver a packet to a session that the owner has open in a terminal | Only from inside that process: an extension calls `pi.sendUserMessage(content, { deliverAs: "followUp" })`. Pi documents no way to do it from outside the process, and no way to tell from outside whether a process has the session open | `extensions.md` › "pi.sendUserMessage(content, options?)" | Documented, not proven here. Without the extension the operation returns `left-in-records`, which the design allows for |
| `wait` | Know when a turn has ended | `session.prompt()` resolves when the run finishes; `--mode json` and `--mode rpc` emit `agent_settled`; `pi -p` exits | `sdk.md` › "Prompting"; `json.md` › "Event sequence"; `cli-integration.md` › "Print to stdout" | Documented, not proven here |
| `wait` | See that a session has stalled | The session file, one JSONL file for each session, grows as the session works | `session-format.md` › "File Location" | Documented, not proven here |
| `wait`, `read` | Read the last reply | `session.getLastAssistantText()`; the RPC command `get_last_assistant_text`; the last assistant message in the session file | `sdk.md` › "SDK" (its opening example); `rpc-commands.md` › "get_last_assistant_text"; `session-format.md` › "SessionMessageEntry" | Documented, not proven here |
| `read` | Read a session's label, profile, starting session, name and place | The session file: its header, its custom entries and its name entry | `session-format.md` › "SessionHeader", "CustomEntry", "SessionInfoEntry" | Reading the header and a custom entry back: proven by B3. The name entry: documented, not proven here |
| `read` | Tell `running` from `idle` | The RPC command `get_state` (`isStreaming`), for a session in the adapter's own process; otherwise the adapter's own knowledge of the process it started | `rpc-commands.md` › "get_state" | Documented, not proven here. For a session in a process the adapter did not start, Pi documents no way |
| `find` | Find the sessions that made a target's commits | Git only: `git log --grep` on the commit trailers, then the session file found by its id | none (Git) | Proven by B3, with the trailer names it used, which are provisional. The pattern must be anchored (`^…$`) |
| `find` | List sessions that have committed nothing, by their stored label | The SDK's session listing, then each session's custom entry | `sdk.md` › "Session storage" (its sessions example lists sessions) | Documented, not proven here. The design does not depend on it |
| `label` | Write the label and the name from inside the session | A command or tool that a kit extension registers, which calls `pi.appendEntry` and `pi.setSessionName` | `extensions.md` › "pi.appendEntry(customType, data?)", "pi.setSessionName(name)", "pi.getSessionName()", "pi.registerCommand(name, options)" | Documented, not proven here |
| `label` | Show the name in the harness's own list of sessions | The session selector shows a session's name in place of its first message. A name can also be given at the start with `--name` | `session-format.md` › "SessionInfoEntry"; `sessions.md` › "Continue or switch sessions"; `cli.md` › "Sessions" | Documented, not proven here |
| `close` | Stop a session | End its process: close the RPC process's input, or call `ctx.shutdown()` from an extension, or `session.dispose()` in the SDK | `rpc.md` › "Shutdown"; `extensions.md` › "ctx.shutdown()"; `sdk.md` › "Session storage" | Documented, not proven here |
| `close` | Mark a session closed and keep its files | Pi has no closed state. The adapter writes a custom entry and puts `closed · ` at the front of the name. It never uses file deletion | `session-format.md` › "CustomEntry", "SessionInfoEntry"; `session-format.md` › "Deleting Sessions" (described there, and not used) | Documented, not proven here |

## Claude Code

Claude Code 2.1.321. Not built: no Claude Code adapter is part of this design or of the runtime's work. The table says what such an adapter would need for each operation, from `claude --help`. "Gap" marks something `claude --help` does not show.

| Operation | What it needs | What a Claude Code adapter would use | Status |
|---|---|---|---|
| `start` | Create a session with a chosen reference, in a chosen directory, and deliver the packet | `claude -p "<packet>" --session-id <uuid>` run in that directory; `--bg` to run it in the background, so that it outlives the caller | Not built |
| `start` | Set the model and reasoning pair | `--model <model>` and `--effort <level>` | Not built |
| `start` | Give the session its profile's tools, read-only for a reviewer | `--tools`, `--allowedTools`, `--permission-mode plan` | Not built |
| `start` | Store the label, the profile and the starting session with the session | Gap: `claude --help` shows a display name (`-n`, `--name`) and no other data stored with a session. The adapter would need a documented place for them, or would carry them in the name | Not built; gap |
| `start` | Read the caller's own reference | Gap: `claude --help` shows no way for a command the session runs to learn its own session id. The adapter would need one from Claude Code's documentation | Not built; gap |
| `start` | Check that the session exists in the intended place | `claude agents`, which lists background sessions; `--output-format json` on the first run | Not built |
| `start`, `branch` | Look for an open session with the same target, action and profile | Git, as for every adapter, and `claude agents`, which lists background sessions. The stored label has the gap named above | Not built; gap as for the stored label |
| `branch` | Start a session from a copy of another session's conversation, on a chosen model | `claude --resume <id> --fork-session -p "<packet>"`, which creates a new session id when it resumes, with `--model <model>` and `--effort <level>`. Gap: `claude --help` does not say whether `--session-id` chooses the id of the copy | Not built; gap |
| `send` | Deliver a message to an idle session that the caller started | `claude --resume <id> -p "<message>"`; with `--bg`, the session continues in the background under the same id. Gap: when the session is already running, `--bg` starts a copy and says so, which the adapter would have to refuse | Not built; gap for a session that is in a turn, where the operation returns `not-delivered` |
| `return` | Deliver a packet to a session that already exists | `claude --resume <id> -p "<packet>"`; with `--bg`, the session continues in the background. For a session open in a terminal, `claude --help` shows no way to deliver from outside | Not built; a gap for an open session, where the operation returns `left-in-records` |
| `wait` | Know when a turn has ended, and read the last reply | `claude -p --output-format json` returns one result when the run ends; `--output-format stream-json` streams it; `claude logs <id>` prints a background session's recent output | Not built |
| `wait` | See that a session has stalled | For a run that the adapter itself holds, the events of `--output-format stream-json`: none for five minutes. For a background session, `claude logs <id>`, read twice and compared. Gap: `claude --help` shows no record of a session that can be measured from outside, as a file that grows can | Not built; gap |
| `read` | Read a session's state, name and last reply | `claude agents` and `claude logs <id>` | Not built |
| `find` | Find the sessions that made a target's commits | Git only, as for every adapter; then `claude --resume <id>` or `claude attach <id>` opens one | Not built |
| `label` | Write the name, and show it in the harness's own list | `-n`, `--name` at the start; the name is shown in the prompt box, the `/resume` picker and the terminal title. Gap: `claude --help` shows no way to rename a running session from a command it runs | Not built; gap |
| `close` | Stop a session and keep its files | `claude stop <id>`, which keeps the conversation. `claude rm <id>` deletes, and is never used | Not built |
