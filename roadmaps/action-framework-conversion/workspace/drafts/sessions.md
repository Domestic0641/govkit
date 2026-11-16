# Drafts: sessions

Drafts for the planner session, the three route kinds, questions through the planner, launches, a new planner session from a follow-up, waiting, flexible orchestration, cleanup at every integration and a session in another repository, with the one new command, the session interface, and its adapter tables (roadmap item A6b), in `framework.md`'s format. Drafted by S1 of change `design-planner-session-and-launches` (Claude Fable 5.2 high, 2026-11-16) from the 34 launch and session rows A6a held for this item and the 13 statements found in the drift (`conversion/sessions/rows.md`, `conversion/sessions/drift.md`), the change's confirmed meaning with its eight decisions (owner, "approve", 2026-11-16), the roadmap's source direction of 2026-11-15 and 2026-11-16, and the design review of 2026-11-15 (Q4). Nothing here is built or was run live, and every item is `draft`. No item of `framework.md`, of `schema/action-schema.md` or of another draft is edited: the replacement text for each passage that names Paseo or `session-launch`, with its clause table, the route table, the settlement of A6a's held items and the reason for each drafting choice are in `drafts/sessions.mapping.md`. Harness names (Pi, Claude Code, Paseo) appear only in this paragraph, in Kit source fields and under `# Harness adapters`.

# Rules

## sessions.planner · One planner session per target

**Status:**
draft

**Applies:**
always

**Intent:**
Encourage: the owner works on a target in one session, which holds the conversation and asks every question. Prevent: two sessions planning the same target, a decision that lives only in a conversation, or a finished result that nobody reads.

**Statement:**
**One session.** Each idea and each change has at most one planner session at a time. It is the session in which the owner works on that target. Every action of the target whose Profile is `planner` and whose Context is `same` runs in it, even when another session took the route that leads to the action.

**Which session it is.** A target's planner session is the open session whose label names the target and whose profile is `planner`. It is found from the target's commits: each commit records the session that made it. The session's own label then confirms it (command `session`, `find`). Nothing else records it.

**An idea has one too.** An idea's planner session is labelled `target: idea <slug>`, as a change's is labelled `target: change <name>`. An idea has no worktree, so its planner session runs in the project's primary checkout.

**How a session becomes one.** A session becomes a target's planner session in one of four ways:

- The owner directs a session to the target, and the action command writes its label (`routing.focus`, "Switches").
- A planner session takes a route to a target that has no planner session open, such as the change that its idea has just become, or the idea that a correction goes back to. The session continues, and the action command rewrites its label for that target.
- A route or a return finds no planner session open for the target, and starts a fresh one (`sessions.route-kinds`, "Return to the planner session").
- A route starts a fresh session for a planner action, as for a correction classed effectively new. The fresh session becomes the planner session, and the older one is closed.

**Never two.** Before an action command writes a label for a target, it looks for the target's planner session. If another open session is already the target's planner session, do not start the work here. Tell the owner that session's name, so that they can open it from the harness's list of sessions. If the owner says to continue here, this session becomes the planner session and the other one is closed.

**A session the owner opens by hand.** It is a new session with no label (`routing.focus`, "No label"), and it becomes a planner session only in one of the four ways above. When the owner opens a fresh session so that an action runs with a fresh context, the action runs there, in that session. It starts no further session for the same purpose.

**Only the planner session talks with the owner.** A worker, a reviewer or an executor never asks the owner anything. What they need and what they produce reaches the owner through the planner session (`sessions.owner-questions`).

**At each owner message.** When another session is working on the target, do this before you answer: read what the target's sessions have committed since your own last commit (`sessions.waiting`, "Picking up a result").

**A long session.** A planner session lasts as long as its target. Along the way the harness shortens its conversation (compaction), and detail is lost. Keep every decision in the records and read it from the repository (preamble `context-rules`). Never rely on the conversation to carry one.

**No state line.** Write no line of state at the end of a reply. The session's label is its name in the harness's own list of sessions (command `session`, `label`).

**Kit source:**
Owner, 2026-11-15 (roadmap source direction: one owner-facing session per target); the change's confirmed meaning (owner, "approve", 2026-11-16: outcome part 1 and decision 1); `evidence/2026-11-15-simplest-design-review.md` Q4, rule 1 and its table, and section 3, item 2. Baseline it replaces at cutover: `.openspec-kit/standards/harness-workspaces.md#Return to the planner` (the planner and executor labels kept in the local Paseo daemon, `mark-planner`), `#Work sessions` (the work identity, which the design review names as the label for an idea's planner) and `#Host memory admission` (the latest planner stays open and older ones close); `openspec/specs/roadmap-development/spec.md` (a fresh session the owner opens by hand). "A long session" takes the improvement packet `improvements/features/optimize-harness-context-compaction/` as input: the harness's own compaction is used and the kit adds none. Held rows: `drafts/sessions.mapping.md`.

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
2. **Start a fresh session.** The target action runs in a new session, which receives a packet and nothing of this conversation. When it has finished, its result returns to its caller.
3. **Return to the target's planner session.** The target action runs in the target's planner session, which receives a packet.

**How the kind is settled.** The route's command settles the kind when the route is taken, from the target action's Context and Profile. The agent does not choose it.

| The target action | Kind |
|---|---|
| Context `fresh` | start a fresh session |
| Context `same`, Profile `planner`, and this session is the target's planner session | continue here |
| Context `same`, Profile `planner`, and this session is a planner session while the target has none open | continue here; this session becomes the target's planner session |
| Context `same`, Profile `planner`, taken from any other session | return to the target's planner session |
| No target action: the route ends in an outcome, or goes to the routing layer | continue here |

**A fresh session returns to its caller.** A fresh session returns in one of two ways:

- A worker started by a delegate step has one route, its return. It returns its drafts to the session that started it, which is waiting for them (`sessions.waiting`).
- A session started for a whole action, such as execution, has that action's routes. The commit of the route it takes is its result, and that route returns to the target's planner session, which started it.

**A fresh planner.** When the target action's Profile is `planner` and its Context is `fresh`, as for a correction classed effectively new, the fresh session becomes the target's planner session. The route's command closes the older one once the fresh one has started. Nothing returns to the older session.

**Return to the planner session.** The route's command finds the target's planner session and delivers the packet once (command `session`, `return`). Then one of three things is true:

- The packet was delivered, and the planner session starts the target action.
- No planner session was open. The command started a fresh one with the same packet, and that session is now the target's planner session.
- The planner session is open but the packet could not be delivered now. The result stays in the records, and the planner session picks it up (`sessions.waiting`, "Picking up a result").

The session that returned never waits for a reply.

**What a packet holds.** A packet tells a session what to enter, and explains nothing more. It names the target, the action, the route's commit and the approval the start rests on (command `session`, "The packet"). The receiving session reads everything else from the repository, and takes its authority from its own action and the records (preamble `context-rules`).

**When a session has finished.** A session that has returned, or that has taken its route, has finished. A worker is closed by the session that started it, once that session has read the result. Any other fresh session closes itself as its last act (command `session`, `close`). No route closes a planner session, except the older one that a fresh planner replaces.

**Kit source:**
Owner, 2026-11-15 (roadmap source direction); the change's confirmed meaning (outcome part 2); roadmap item A6b ("Every route says one of three things"); `evidence/2026-11-15-simplest-design-review.md` Q4, rule 2 and its table. Schema §6 (routes carry no context or profile) and §6a (Context and Profile; the reworded `same` is held item H-S1 of the mapping). Baseline it replaces at cutover: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch`, `#Return to the planner` (one send to the labelled planner through `paseo send`, with a fresh planner as the reported fallback) and `#Host memory admission` (`close-source`). The improvement packets `improvements/bugs/kit-work-return-across-worktrees/` (a return that crosses worktrees, and a return to oneself) and `improvements/features/title-close-and-resume-job-workers/` (K2: a replaced worker is closed) are inputs. Every route's kind: `drafts/sessions.mapping.md`, "Route table".

## sessions.owner-questions · Questions come through the planner

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: the owner answers every question in one place, sees exactly what was asked and by which session, and the answer reaches the work in the owner's own words. Prevent: a worker that waits for the owner, a question retold from memory, or an answer passed on in the planner's words.

**Statement:**
**Do not ask, and do not wait.** A session that is not the target's planner session never asks the owner anything and never waits for an answer. When it needs the owner's decision, permission or direction, it first finishes whatever it safely can without the answer. Then:

- A worker returns the need with its result. It writes the exact question, word for word as the owner should read it, with what the question is about and what was tried.
- A session that runs a whole action, such as an executor, takes the blocked route. Its blocker entry gives the same exact question as what would unblock it, and names the session that asks (preamble `blocked-route`).

**A worker's question becomes its caller's.** The session that receives a worker's question handles it as its own. The planner session asks it at a step that may stop for the owner. Any other caller puts it in its own blocker entry, unchanged, and names the worker's session.

**Quote it.** The question is asked in the target's planner session, at the stop of the action it is routed to (schema §4, "Where a step may stop"). That stop quotes the question exactly as the records hold it, and names the session that asked: its profile, its action and its name. Put your own recommendation after the quotation, never inside it. When several questions are waiting, ask them at one stop (`owner.requests`).

**Record the answer in the owner's words.** The action that asked writes the answer in the owner's words, in the `authority` line of the entry it commits.

**The answer reaches the next worker from the records.** The session that asked has finished, and nothing is sent to it. The next session that does the work receives the answer as an open item, which its action command pastes from the records (preamble `open-items`). Do not retell the answer in a packet or in a task text.

**Kit source:**
Owner, 2026-11-15 (roadmap source direction: questions come through the planner); the change's confirmed meaning (outcome part 3); `evidence/2026-11-15-simplest-design-review.md` Q4, rule 3 ("Text implied": "an owner question in a blocker is quoted exactly at the stop that asks it, with the session it came from"), and section 3, items 7 and 8. Schema §4 ("Where a step may stop": a worker returns the need with its result, and `review.dispose` routes a blocker to the earliest action whose stop can ask it); preamble `blocked-route`; preamble `record-header` (`authority`). Settles A6a's held items H-A6b-5 and H-A6b-6 (`drafts/routing.mapping.md`). The two sentences of `drafts/execute.md` that name `review.dispose`'s stop are held item H-S14 of the mapping. Baseline: workers never talk to the owner (`framework.md`, profile `worker`; `drafts/execute.md`, `execute.worker`).

## sessions.launches · Launches

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: a session the work needs starts by itself, in the right place, with the model that was agreed, under an approval the owner has already given. Prevent: a manual step the owner did not need to take, a session started around the interface, a substituted model, or an approval stretched to a launch it does not cover.

**Statement:**
**Only through the interface.** Start, reach, read and close sessions only through `osgk session` (command `session`). Never start a session in any other way. Never send anything to an existing session except through `return`. When a limit stops a start, report the limit and give the owner the packet, so that they can start the session by hand.

**A route's launch asks nothing of the owner.** A route whose kind starts a session, or returns to one, does so in the route's command. The owner copies nothing, opens nothing and names no session.

**The model.** A session runs with the model and reasoning pair that the plan names for it, or that the agreed orchestration names (`sessions.orchestration`). Where neither names one, it runs with the pair of its profile's role (`model-roles`). A launch from a route does not ask the owner about the model. A session outside a route takes a pair the owner names, or a role. If the owner's choice is missing or unclear, ask once. A pair that is unavailable stops the launch and is never substituted. A stronger pair than the one named is an escalation, and needs the owner's approval under every setting.

**Who approves which launch.** A launch rests on one owner act. Each act covers only the launches listed for it:

| Owner act | Launches it covers |
|---|---|
| The approved meaning of a change | a fresh planner session for the change, when a route needs one |
| The approved plan, or the execution approval | every launch the plan names: execution, its workers, its reviews and the returns to the planner session |
| An approved orchestration | every launch it names |
| Entering an action, or approving a route into one | that action's session, and the workers and reviewers its steps start |
| A request to start a session ("start a session for X") | that launch, with the task text the agent writes from the request |
| A yes to a stated launch, or an approved escalation | that launch |

A session outside any route needs the owner's request or yes, or a plan or an orchestration that names it.

**The launch setting.** The project's `launch-approval` setting applies to every launch:

- `always-ask`: state the launch and its pair, and start only on the owner's yes. The owner's original request alone is not that yes.
- `ask-on-escalation`: start a launch that an owner act above covers, without asking. Ask only before an escalation.
- `always-external`: start nothing, and give the owner the packet.

No setting covers authority. A launch setting never implies an approval of meaning, an acceptance or a publication.

**Record the approval once.** Pass the owner's words to `start` once, as they were said. Where the setting needs no words for a covered launch, the packet says so and names the owner act that covers it. Ask the owner for a launch yes only when no act in the table covers the launch.

**A session outside a route.** The owner may ask for a session that no route starts: for other work on the same change, for an idea, or for work that is not governed. Offer one yourself when it would help the owner's request. State where it will run, what it will do, the task text it will receive and its pair, with a recommendation, and ask. One offer may list several sessions. Start only what the owner approves, exactly as stated. Show the owner the task text before the launch only when they did not ask for that session. The packet marks a task text that the agent wrote as the agent's.

**The new session's label.** A session for governed work is labelled at its start with its target and action. A session for work that is not governed has no label until it gets its own (`routing.focus`). Either way, the new session runs its own admission and inherits no authority.

**Where a session runs.** A session for a change runs in the change's worktree. A session for an idea runs in the project's primary checkout, and only while that checkout is on the default branch. Any other place is named in the launch, and is checked before the packet is delivered (command `session`, "What `start` does").

**A refused or uncertain start.** When the result shows that nothing started, correct the call and run it again under the same approval. Make at most three calls for one approved launch. When a start may have happened, look for the session first (command `session`, `read`), and run the call again only when there is none. A correction never changes the pair, the place, the task, the approval or a review's values. When the host has too little memory, close one of your own finished sessions and try again within the same three calls; if you have none to close, report the limit at once. After three calls, report the cause and give the owner the packet.

**Limits.** A session on another host is a limit: report it with the packet, and never reach that host through other tools. A place that does not exist yet, a host with too little memory and a pair that is not installed are limits too.

**Kit source:**
Owner, 2026-11-15 and 2026-11-16 (roadmap source direction; roadmap item A6b: "Route launches without manual owner steps … under `launch-approval`"); the change's confirmed meaning (outcome part 4). Baseline the launches match: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch`, `#Who approves which launch`, `#Confirm the launch`, `#Bounded launch recovery`, `#Work transitions inside a stage`, `#Helper limits`; `.openspec-kit/templates/agents-block.md` (the managed block's session bullet: today every session starts through `session-handoff.mjs`, never by a direct `paseo run`, and `paseo send` is used only by the helper's return routes); `openspec/specs/governed-work/spec.md` (the launch requirements `conversion/sessions/drift.md` lists). The escalation rules are those of the roadmap `owner-configured-models-toward-automated-lifecycle-handoffs` ("No setting covers authority"; an escalation is never automatic); its `never-ask` setting and escalation ladder are its item 5, after cutover. `model-roles` (the pair, the tiers, no substitution) is adopted and is not redrafted. Held rows and drift rows: `drafts/sessions.mapping.md`, "Rows by draft item".

## sessions.from-a-follow-up · A new planner session from a follow-up

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: a follow-up the owner wants started now gets its own planner session in one step, while this session keeps its own target. Prevent: this session switched away from its work, a second planner session for the follow-up's target, or a new session that starts with nothing to read.

**Statement:**
**One step.** When the owner answers "now" to a follow-up (preamble `follow-ups`, "Start now"), do not switch this session to the follow-up's target. Run one call, `osgk session start --from-follow-up <id>`. It starts a fresh planner session for the follow-up's destination, with the follow-up as its input. This session carries on with its own target.

**Before the call.** Make sure the follow-up's note says what the new session needs, because the new session receives the follow-up and nothing of this conversation. The owner's "now" also confirms a follow-up that is still `unconfirmed`: run `osgk follow-up point` with their words first.

**What the call does.** It reads the follow-up and takes from it the target and the entry action: `idea.intent` for a new or an existing idea, and for a change the latest action its records allow to start (`routing.entry-action`). It starts a planner session labelled for that target, in the place where that target's sessions run. The packet carries the follow-up: its id, its summary, the owner's words and its analysis note.

**If the destination already has a planner session.** The call starts nothing and returns that session's name. Tell the owner the name. The follow-up is shown there at the start of the target's next action (preamble `open-items`).

**The owner's "now" is the approval.** It is a request to start that session, so ask for no second yes. Under `always-ask`, state the launch and its pair first (`sessions.launches`, "The launch setting").

**Found later.** Nothing returns from the new session to this one. Tell the owner the new session's name, so that they can open it. Later it is found as its target's planner session, from the target's commits (`sessions.planner`, "Which session it is").

**Kit source:**
Owner, 2026-11-15 (roadmap source direction); the change's confirmed meaning (outcome part 5); roadmap item A6b ("A new session from a follow-up": one step, a fresh planner session, found later from the idea's commits and their trailers; Pi's context-carrying fork only if a real case shows that the conversation itself was the needed input). Settles A6a's held item H-A6b-1 (`drafts/routing.mapping.md`); the changed sentence of preamble `follow-ups`, "Start now", is held item H-S18 of the mapping. Baseline: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch` (today an owner-requested session through the helper's non-change form, into the default Paseo workspace). The lookup from commits rests on the runtime's B3 spike (`openspec/changes/archive/2026-10-28-runtime-git-pi-spike/report.md`).

## sessions.waiting · Waiting for a session's result

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: a short result is collected in the same turn, a long one never holds a turn open, and no result depends on a message arriving. Prevent: a planner session kept busy for hours, a second reviewer started while one is running, a partial result used as a result, or a finished result that nobody reads.

**Statement:**
**A short session: wait in your turn.** For a session that a delegate step started, such as a review or research, wait in the same turn with `osgk session wait`. Each call waits up to ten minutes and returns `finished`, `running`, `stalled` or `failed`. While it returns `running`, call it again. Waiting sends the session nothing and is not a retry. Never start another session for the same unit while one is running. Change nothing in the worktree of a running review until its final result.

**When a short wait ends badly.** A session is `stalled` when its record has not grown for five minutes. It is `failed` when it ended in an error, cannot be found, or is still running at its ceiling, which is sixty minutes for a review. Neither gives a partial result. Then do what the step that started the session says for a failure (`reviewer-dispatch`; `recovery.bounded`).

**Read what the session did.** Before you act on any result, read what the session actually did (command `session`, `read`). Do this for a normal return too, because a session's reply can misstate what it did.

**A long session: end your turn.** For a session started for a whole action, such as execution, do not wait. Tell the owner in a few lines what was launched: the session's name, its model, what it will do and what will come back. Then end the turn. The session's result is the commit of the route it takes, so it is in the records whether or not anything is delivered.

**Picking up a result.** The planner session picks the result up in one of two ways. Never count on the first:

1. The harness delivers the return, and the planner session starts the target action from the packet.
2. At the owner's next message, the planner session reads what the target's sessions have committed since its own last commit (`osgk session find`, then the records). It starts the action that the newest route names before it answers anything that depends on the result.

Both ways lead to the same commit. Do not start an action that the records show has already started.

**Say what is running.** While another session is working on the target, say so in one line when the owner writes, with that session's name. Then answer.

**A session with no owner.** A session that runs a whole action and starts workers, such as an executor, waits for them in its turn with repeated `wait` calls, however long they take. It has no owner message to wait for.

**Kit source:**
The change's confirmed meaning, decision 5 (owner, "approve", 2026-11-16: for short sessions the planner waits in its turn; for long ones it ends its turn and the result is committed to the records; "The design must work without live delivery") and "What is uncertain" (waking an idle planner session from outside is unproven in Pi). Baseline: `.openspec-kit/standards/review-and-response.md#Freeze a contained packet`, `.openspec-kit/standards/isolated-agent-profiles.md` and `openspec/specs/governed-review/spec.md` (a running local review is polled with `review-poll` until it ends: ten minutes a call, a five-minute stall, sixty minutes in all, no partial result); `.openspec-kit/standards/harness-workspaces.md#Work sessions` ("The planner must end its turn after launching work and wait for the return without polling"). "Read what the session did" is the owner's general rule of 2026-11-09 in `drafts/execute.md` (`delegate-tasks`), restated here for every waiting session. Drift row SD7; the changed sentence of `reviewer-dispatch` is held item H-S12 of the mapping.

## sessions.orchestration · Flexible orchestration

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: the owner gets the sequence of sessions and models that suits the work, by prescribing it or by asking for one. Prevent: an orchestration that drops a record, an approval or a review; a sequence the owner never saw; a quiet departure from what was agreed; or a substituted model.

**Statement:**
**A default pattern.** The routes, the profiles and the models of the actions are a default pattern, not a fixed one. The model the plan names, the model tiers and the executor levels are parts of it. The default applies wherever the owner and an agreed orchestration say nothing.

**The owner prescribes.** The owner may prescribe who does the work, in any detail: from naming one model for one session to laying out every part, with its session, its model and its order. Their words are the approval. Ask nothing more, unless something they prescribed is unclear or cannot be done.

**The owner asks for a design.** When the owner asks you to design the sequence, propose it: each part, the session it runs in, its model and reasoning, the order, what each part receives and what it returns. Set it beside the default pattern, and say what it costs and what it saves. You may also propose one unasked, when the work is clearly better served by it than by the default.

**Four limits.**

1. The owner approves an orchestration that the agent designed before it is used.
2. The agreed orchestration is recorded with the target. When it is agreed while a change is planned, it is part of the plan's design. Otherwise it is written, with the owner's words, in the entry that the current action commits. Nothing else stores it.
3. A departure from it returns to the owner. A different model, session, order or number of parts than was agreed is proposed and approved before it is used. Repeating a part after a failure is not a departure when the orchestration says how a failure is handled; when it does not, `recovery.bounded` applies.
4. An orchestration changes who does the work and with which model. It never changes which records are written, which approvals are asked or which reviews run. A proposal that would change those is a change to the actions, not an orchestration: say so, and route it as one.

**An unavailable model stops the work.** When a model that the orchestration names cannot be used, stop and tell the owner. Never substitute another.

**Running it.** Start each session of the orchestration with `osgk session start`, with the pair and the task that the orchestration names. The approved orchestration covers those launches (`sessions.launches`, "Who approves which launch"). Wait as `sessions.waiting` says: a part that takes long is a long session. Commit each part's result before the next part starts, so that the sequence can be followed from the records.

**A project's own sessions.** A project that orchestrates work of its own, outside the actions, uses the same interface. Its planner session is labelled OPERATE with the operation's name. It starts its work sessions with `start`, and each of them returns to it with `return`, which goes to the session that started it.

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

**Removed without asking.** The operation removes what it created itself and has finished with:

- the integrated branch, local and remote;
- that branch's worktree;
- the operation's own scratch folders;
- the operation's own finished worker sessions, which are closed.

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

**Every removal is guarded.** Each removal is checked again when it is made (`branch-cleanup`). Whatever the owner released, nothing is removed that is unmerged, has uncommitted changes, is in use by another worktree or by a running session, or is in the middle of a Git operation. It is kept, and reported with the reason.

**Report.** The closing message reports every candidate as removed, or as kept with the command's own reason, and says what became of the local default branch.

**Kit source:**
Owner, 2026-11-16 (roadmap item A6b, "Cleanup at every integration", A6a's held item H-L1 as the owner widened it); the change's confirmed meaning, decision 2 (the three classes, word for word). Baseline it starts from: today's `osgk branch-cleanup` and its release rules (`.openspec-kit/standards/operations-and-handoffs.md#Assess and clean integrated residue`: creator release for what the same operation created and finished with, owner release by exact branch); `.agents/skills/osgk-roadmap-develop/SKILL.md` (the entry inventory, the release question and the return's report: today the sweep of other leftovers runs only there; drift rows SD10 and SD11); `.openspec-kit/standards/harness-workspaces.md#Completion and retained workspaces`. It is a third moment for `osgk follow-up list --orphaned`: the amended paragraph of `routing.follow-up-outcomes`, "Cleanup", is held item H-S16 of the mapping. The replacement Definition and Effects of `branch-cleanup` are held items H-S9 and H-S10. Settles A6a's held item H-L1 (`drafts/routing.mapping.md`).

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

**It is a planner session there.** The new session is a planner session of the other repository, for the idea it is given, and it enters that repository's own `idea.intent`. It takes no authority, label or rule from this session. Nothing returns here: this session does not wait for it, read it or close it. Tell the owner its name and where it runs.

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
**What it is.** `osgk session` is the one way the kit starts, reaches, reads and closes agent sessions. It has seven operations: `start`, `return`, `wait`, `read`, `find`, `label` and `close`. Route commands, delegate steps and the agent run it. Everything that depends on the harness is behind it, in an adapter. No operation, option or result names a harness.

**No list of sessions.** The interface keeps no list or index of sessions. A target's sessions are found from the target's commits. What a session is (its label, its profile and the session that started it) is stored with the session itself.

**A session's reference.** Each session has one reference, a text that the adapter issues and that only the adapter interprets. `start` issues it for a session it starts. A session that the owner opened by hand gets its reference when its label is first written. Every other operation takes a reference. The record header's `session` field holds it, and so does a trailer of each commit the session makes (schema §7).

**A session's state.** `running`: the session is in a turn. `idle`: it is open and waiting. `closed`: it was stopped and marked closed, and its files are kept. `missing`: the adapter cannot find it.

**`start`.** `osgk session start` starts one session and delivers its packet. It takes:

- the profile (`planner`, `worker`, `reviewer` or another profile of the catalogue);
- the target and the action, for governed work, which become the session's label; or a short title, for a session that is not governed, which gets no label;
- the model and reasoning pair, with where it comes from: the plan, an agreed orchestration, the owner's words or the profile's role. `model-roles` resolves and checks it;
- the approval: the owner's words, once, or the owner act that covers the launch (`sessions.launches`, "Who approves which launch");
- the place, only when it is not the target's own;
- the task text, for a session outside a route, with who wrote it;
- `--from-follow-up <id>`, in place of the target, the action and the task (`sessions.from-a-follow-up`);
- `--replaces <reference>`, for a session that the new one replaces;
- `--wait`, to wait for the result in the same call, and `--ceiling <minutes>`, the longest the session may run.

**What `start` checks first.** It checks the whole call before it does anything. A refusal starts nothing, and lists every problem with its fix and a corrected call. It refuses:

- an option or a target name that is unknown or badly formed;
- a pair that is unavailable, which is never substituted;
- a launch that no approval covers under the project's setting;
- a caller that is working on a different change from the one named;
- a place that does not exist, that is not a registered worktree or checkout of the expected repository, or that matches more than one;
- a caller whose own reference cannot be read, because the new session records it as the session that started it;
- a host with too little free memory for one more session. It measures memory only, and sets no limit on the number of sessions.

It derives the repository, the branch, the commit and the default branch from Git. The caller never supplies them, and the command guesses no value that it cannot prove.

**What `start` does.** In this order, it:

1. issues the reference;
2. creates the session in the place, with its profile's tools (a reviewer's are read-only);
3. stores the label, the profile and the starting session's reference with it;
4. names it (see `label`);
5. checks that the session exists in the intended place;
6. delivers the packet.

If the check of the place fails, it closes the session, delivers nothing and reports the mismatch. The new session runs on its own and outlives the session that started it. When `--replaces` is given, the replaced session is closed once the new one has started, under the conditions of `close`.

**The packet.** `start` and `return` compose the packet from structured fields. The caller writes none of it, except a task text. It holds:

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

**`return`.** `osgk session return` sends one packet to a session that already exists. No other operation does that. With a target, it goes to that target's planner session. With no target, it goes to the session that started the caller; this is for a session outside the actions. The packet names the route's commit, which holds the result. It finds the session from the target's commits, wherever that session's worktree is, and not from the caller's directory. It sends once and waits for no reply. It returns one of:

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

- the caller started it;
- it is a worker's or an executor's session of the caller's own target, named by that target's commits;
- it is the older planner session that a fresh planner session of the same target replaces;
- the owner's answer at a cleanup names it (`sessions.cleanup`).

It does not close a `running` session. The one exception is a route's command that stops a live execution (`execution-stop`). It returns `closed`, `already-closed`, `left` with the reason, or `refused`.

**Effects:**
`start` starts one session, and closes the session it replaces. `return` sends one packet, or starts one fresh planner session. `label` writes the calling session's label and name. `close` stops one session and marks it closed. `wait` stops a session that is still running at its ceiling, and is otherwise read-only. `read` and `find` are read-only. No operation writes to the repository, commits, pushes or deletes a session's files.

**Kit source:**
Owner, 2026-11-15 and 2026-11-16 (roadmap item A6b, "A harness-neutral session interface": start a session with its profile, model and label; send a return; wait for or read a result; find a target's sessions; read or write the label; and close; "No stored session index"; "Nothing in the design depends on Paseo"); the change's confirmed meaning (outcome part 6, and decision 1 for `label`: the label is stored with the session and shown as its name in the harness's own session list). `label` settles A6a's held items H-A6b-2 and H-A6b-7, and returns the label it replaces as H-A4b-4 asks (`drafts/routing.mapping.md`). Baseline it replaces at cutover: `.openspec-kit/bin/session-handoff.mjs` and `.openspec-kit/lib/session-handoff/` (`start`, `close-source`, `mark-planner`, `return`, `review-poll`, with the Paseo CLI behind them); `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch`, `#Bounded launch recovery`, `#Host memory admission`, `#Return to the planner`, `#Work sessions`; `openspec/specs/governed-work/spec.md` (the helper validates the whole call before any effect; it derives only values it can prove; only `close-source` and `return` address sessions the helper did not start; session titles are helper-built). The lookup from commits and the stored parent link rest on the runtime's B3 spike (`openspec/changes/archive/2026-10-28-runtime-git-pi-spike/report.md`); the session trailer is held item H-S2 of the mapping. The improvement packets `improvements/features/title-close-and-resume-job-workers/` (K1: the profile in the name; K2: `--replaces`) and `improvements/bugs/kit-work-return-across-worktrees/` (`self`; a return found from commits, across worktrees) are inputs. How each operation maps to Pi, and what a Claude Code adapter would need: `# Harness adapters` below.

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
| `return` | Deliver a packet to a session that already exists | `claude --resume <id> -p "<packet>"`; with `--bg`, the session continues in the background. For a session open in a terminal, `claude --help` shows no way to deliver from outside | Not built; a gap for an open session, where the operation returns `left-in-records` |
| `wait` | Know when a turn has ended, and read the last reply | `claude -p --output-format json` returns one result when the run ends; `--output-format stream-json` streams it; `claude logs <id>` prints a background session's recent output | Not built |
| `read` | Read a session's state, name and last reply | `claude agents` and `claude logs <id>` | Not built |
| `find` | Find the sessions that made a target's commits | Git only, as for every adapter; then `claude --resume <id>` or `claude attach <id>` opens one | Not built |
| `label` | Write the name, and show it in the harness's own list | `-n`, `--name` at the start; the name is shown in the prompt box, the `/resume` picker and the terminal title. Gap: `claude --help` shows no way to rename a running session from a command it runs | Not built; gap |
| `close` | Stop a session and keep its files | `claude stop <id>`, which keeps the conversation. `claude rm <id>` deletes, and is never used | Not built |
