# For the owner: sessions, launches and cleanup (A6b)

Written by the drafting session (Claude Fable 5.2, high) on 2026-11-16, in change `design-planner-session-and-launches`, as the short read you asked for before the audit. Brought up to date with your answers by the session that applied them (the same model, the same day). An independent audit then listed twelve items. A fix session (the same model, the same day) fixed eleven of them. The twelfth needed your choice. You gave it the same day, with your direction on Paseo, and a further session (the same model, the same day) applied both and brought this sheet into line. An independent review of the finished delivery then made four findings. The planner put four points to you, and you answered them with "approve." the same day. One more session (the same model, the same day) applied that answer and corrected this sheet. Everything above "Owner answers" describes the design as it stands now. The full text is in `drafts/sessions.md`, and the reasons are in `drafts/sessions.mapping.md`. Nothing is built, and nothing here was run live.

Three things are for you:

- **Three readings by the planner.** Two are in "What changed after your read", and one in "What changed after the audit". Your words did not spell them out. Say so if any is wrong. A fourth, the layout of the workspaces, is no longer a reading: you confirmed it.
- **Two parts that are not yet proven in Paseo.** They are in "What changed after the audit", with what you would see if the second one fails.
- **The steps that stay with you.** "What the design still asks of you", near the end, lists every one. One more step belongs to this change and not to the design: a roadmap update, which you start. It is at the end of "Questions for the owner", with the departures.

No question is waiting for your answer. N1 and N2 are answered, and so are your six earlier questions and the four points after the review of the delivery. One matter is left undecided on purpose, for a later step: what holds when several sessions work in the main checkout at the same time. It is in "What changed after the review of the delivery".

Four words used below. **A4b** is the later step that adopts this design into the framework's text; until then this is draft text. **Held text** is replacement wording that this change writes for A4b to apply, because this change may not edit the framework itself. **The runtime** is the later work that builds the software for this design. An **adapter** is the part of that software that speaks to one harness: Pi, Claude Code or Paseo. The rules are the same whichever adapter is used.

## What changed after your read

You answered in three messages. They are kept word for word under "Owner answers". The table gives each of your points and what was done. The labels A1 to A12 are the planner's, from its record of your read.

| | Your point | What was done |
|---|---|---|
| A1 | The planner need not quote a worker's question. It may paraphrase and add its view, and it is accountable for accurate communication. It may also settle a question itself | The rule on questions is rewritten: see "Questions" below, and scenario 2 |
| A2 | Whether a session resumes or a fresh one starts should depend on what makes the work effective and cheap. Resume is better in general. Branching an idle session is a further way, and it allows a change of model | One new rule for the session context: see "Resume, branch or fresh" below |
| A3 | You want a status update during a long execution | When you write while an executor is running, the planner session tells you how far it is: the tasks done and still open, and the last commit. There is no live feed (scenario 5) |
| A4 | Future idea: the planner assigns a model from how much judgment and detail a task needs | Not designed here, as you said. It is recorded in your words in the mapping, under "Held for others". Nothing in this design blocks it |
| A5 | Execution should start by itself after you approve the meaning, as in today's kit | Done: see "Execution" below, and scenario 5 |
| A6 | Should the executor have its own profile? You asked for a plainer explanation, and want the choice of model kept apart from the profile | You said yes. The explanation is under "The executor's profile" below. The launch rule now says that a profile never fixes a model |
| A7 | A result that the planner session cannot take at once waits in the records: agreed | Stays as drafted |
| A8 | Safeguards against several sessions doing the same work | Before any session starts, the start operation looks for an open session with the same target, step and profile. If it finds one, it starts nothing and names it. Units that a plan or an agreed sequence runs in parallel are the exception |
| A9 | The list of leftovers comes with the acceptance question: agreed | Stays as drafted |
| A10 | Other sessions are closed only cautiously, with explicit approval | A session closes without asking only its own finished worker sessions. Taking a target over from another planner session, or replacing a planner session, needs your explicit yes that names that session. Until then the work is not started in the new session (scenario 1) |
| A11 | Keep always-on only what is essential | The planner rule is split. Four short paragraphs stay in the text that every session always carries: one planner session for each target; never two; what to do when you write while another session is working; and no state line. The rest is shown only with the steps that need it |
| A12 | The sentence of the execute draft, and the two departures: agreed | Stays as drafted |

### Questions

- **Before:** the planner quoted the worker's question word for word, and the answer reached the next worker only from the records.
- **Now:** the worker still writes its exact question into the records. The planner first decides whether it can settle the question itself. If it can, it answers, records that the planner gave the answer, and you are not asked. If the question needs you, the planner puts it to you in its own words: what is being asked, what it implies and what it means in practice, with its recommendation. It may correct an assumption of the worker's, and says that it does. It never changes the core issue or the facts. Your answer is recorded in your words. The planner may then brief the worker in its own words, and your recorded answer stays the authority.
- **A reading by the planner: when the planner may answer itself.** It may when the answer lies inside what you have already approved and inside the planner's own authority. A question still comes to you when it needs your authority: an approval, a change of meaning, an effect outside what you approved, or a choice that is yours to make. Your words say that the planner may dispose of a question without you. They do not say where that line lies. This is a reading.

### Resume, branch or fresh

- **Before:** a worker that asked a question never resumed. A new one took over and read the records.
- **Now:** one rule holds wherever work moves from one step to the next and the session could be reset, and not only after a question. **Resume is the default:** the work continues in the session that already holds its context. A new session needs a technical constraint or an issue.
- **Two ways to reset.** A *fresh* session starts from the records alone. This is the usual reset. A *branch* starts from a copy of the idle session's conversation and leaves the original conversation as it was. It is for the case where the conversation itself is needed and the same session cannot continue, for example because another model is named. A branch carries the work on. It is not a way to turn one session into several that do the same work.
- **Changing the model partway.** A branch on another model carries one conversation on with a different model. This design gives the mechanism only. Which model runs which step is still set by the usual pattern, or by a sequence that you prescribe or approve.
- **Each step adds its own considerations.** Thirteen steps can be reached with this choice open, and each has a few sentences of its own: for example, when an executor that gets work back should carry on, and when a fresh one is better.
- **The record.** When the choice is not the default, it is recorded in one line with its reason.
- **A reading by the planner: what counts as "a technical constraint or an issue".** Seven reasons: the next step needs another profile or other permissions, as a read-only reviewer does; the step must be independent of the earlier conversation, as an isolated review is; another model is named for it; the session is closed or cannot be reached; its context is spent; it was off track; or several units run at once. Your words give the principle and not the list. This is a reading.
- **Two things you decided earlier stay.** Execution runs in a session of its own. An isolated review is always fresh.
- **One consequence.** An executor that gets work back, after a question was answered or after a review asked for rework, now carries on in its own session when that session is still open and was on track. Your earlier answer on execution had it start fresh each time.
- **Not proven.** Under Paseo, sending more work to a waiting session uses the command that today's kit already uses to deliver a task, and branching is one of the two parts that are not yet proven ("What changed after the audit"). For Pi alone, both are documented and neither was run here. When neither can be done, a fresh session reads the records. The design works with that alone.

### Execution

- **Before** (the new framework's adopted text): after the plan passed review, you were asked once more to approve execution or to hold.
- **Now** (as in today's kit): your approval of a change's meaning also approves its execution, inside the effects you approved. Execution starts by itself once the plan has passed review, when every review finding was fixed inside the approved meaning. Say "plan only" when you approve the meaning, and the reviewed plan is held until you start it. A finding that needs a change of meaning comes back to you, and your approval of that correction again covers execution.
- **What stays.** The preview of what you will later check at acceptance is still shown to you, when execution starts. It asks nothing. You can stop a running execution at any time.
- **What was written.** Held text for the five passages of the framework that asked for the second approval, and for one more rule and eighteen smaller passages that a search found. Five of the eighteen were added after the audit: they are a second copy of the example files, which the first search had left out. Each larger passage has a table that shows what became of every clause.
- **Beyond the roadmap.** This held text is outside the roadmap's A6b item. It is recorded as a departure, on your direction.

### The executor's profile

A profile says what a session is for and what it may do: a planner talks with you and decides, a reviewer may only read, a worker carries out one bounded task. The design tells your planner session apart from every other session by its profile. Execution now runs in a session of its own. If that session were also called a planner, the design would take it for a second planner session for your change and would want to replace yours. So the executor gets its own profile: it hands tasks to workers, checks their results, and never talks with you.

A profile never fixes a model. The model comes from the plan, from a sequence that you prescribe or approve, or from your own words. The profile's usual model is used only when none of them names one. So an ordinary change can execute on a cheaper model, and for a complex one you can name a stronger model for execution and another for planning. You said that separating the choice of model from the profile can come later: this sentence keeps the way open, and nothing more is designed.

## What changed after the audit

The audit left one item for you: where your planner session for a change works once execution has started (N2). You answered it, with a condition, and then settled what part Paseo plays. Your eight messages are kept word for word under "Owner answers", as messages 4 to 11. You also approved the other open question (N1).

### Where your planner session works

- **Your answer:** it stays where it is.
- **Now:** the session in which you discussed the idea is the change's planner session for the whole life of the change. It works in the project's main checkout and never moves. No second planner session starts when you approve a change or when execution starts.
- **The change's own folder** (its worktree) is made when execution starts. From then on, your planner session runs every command for the change inside that folder, and the change's records are written only there. The check on where a write lands still refuses a write to the change that would land in the main checkout.
- **Every other session of a change** works in the change's folder: the executor, its workers and the reviewers.
- **An idea has no folder of its own.** So the short-lived helpers of an idea's steps, such as research workers, also work in the main checkout. Each is closed when its result has been read.
- **At the end,** the integration and the cleanup run from the main checkout, so removing the change's folder takes nothing away from your session. The change's finished sessions in that folder are closed first. A session that is still working there keeps the folder, and you are told.
- **One consequence to know.** Today's cleanup does not update the checkout that it is run from, and in this design it is run from the main checkout. So the main checkout's own default branch, the project's main line, would stay behind after every integration. You decided what happens (2026-11-16). The cleanup brings it up to date itself when two things hold: the main checkout is clean, which means that it holds no uncommitted changes, and it is on the default branch. When either fails, the cleanup leaves the main checkout as it is. The closing message then says so, with the reason and what is left to do, and bringing the main checkout up to date is left to you.

### How you see which idea or change a session is for

Your condition, in your words: "as long we can visually see wich changes/ideas a given session relates to. and its not just a huge list of items in main checkout." Your requirement: "each idea/change is listed in a workspace and i can click and see the planning agent and its underlying sessions/subagents, to track everyhting happening."

- **Paseo keeps running your sessions.** Nothing that you rely on in Paseo is lost: the live view, the approvals, voice, the app, and the relay that your remote Windows commands use.
- **Each idea and each change is one workspace,** in the project of its repository, with the idea's or the change's name as its title. A click on it shows its planning session and, under that, the sessions that it started.
- **Every session's name starts with what it is for:** the idea or the change, then the step, then the profile. For example `idea export-formats · idea.research · planner`, and later `change add-export · review.planning · planner`. The name is set at an idea's first step. It follows the session when the idea becomes a change, and so does the workspace's title. Two sessions in the main checkout are told apart by their names alone.
- **The list stays short.** There is one workspace for each idea or change that is underway. Finished workers, reviewers and executors are closed by the session that started them, or by the cleanup. When a change is finished, the list of leftovers that comes with the acceptance question names the change's planning session and proposes to close it. It is closed only on your yes. A closed session leaves Paseo's list, and its record is kept.
- **The overview.** One command, `osgk session find` with no idea or change named, lists the ideas and changes that are underway in the repository. Each entry shows: the repository; the name, and whether it is an idea or a change; its status, which is the step it has reached; and its planning session's name, whether it is working or waiting, and its last reply. With an idea or a change named, the command lists the sessions under it. The list is put together afresh each time, from the commits, the records and the sessions' labels, and nothing stores it. In Paseo you see the same thing as the list of workspaces, so you do not need to run the command.
- **The difference from today.** Today a change's sessions are grouped under the change's worktree: when you approve a change, a second planner session starts there, and the workspace is the worktree. In the design, your planner session never leaves the main checkout, and the planner sessions there are told apart by their names. The workspace belongs to the idea or the change and not to a folder, and it exists from the idea's first step, before any worktree.

### What the design changes in how Paseo is used

- **No rule and no command names Paseo.** Paseo is one of three adapters of the session interface, beside Pi and Claude Code, and it is the one that your installation uses. Which adapter an installation uses is a setting. The kit can run without Paseo.
- **The record is never in Paseo.** What a session did is read from the commits and the change's records. Paseo's titles and labels only show it.
- **The rules of this design hold under Paseo as under any adapter:** one planner session for each idea or change; a session that is resumed, where today a fresh one starts at every handoff; and execution that follows your approval of the meaning.
- **The session tree is kept.** Today's kit cuts the link between a session and the session that started it, right after the start. The design keeps it, so that you see a change's sessions under its planning session.
- **Your remark** that Paseo's orchestration feels "clunky and error prone" is recorded for the runtime. It builds the adapter from today's helper, keeps today's recovery rules, and says what it improves.

### Two parts are not yet proven

- **Copying a conversation into a new session (a branch).** Paseo's help text shows no command for it. Until a way is proven, a session is carried on by resuming it, and a reset starts fresh from the records. What you lose until then is the change of model in the middle of one conversation.
- **Showing a change's other sessions in the change's workspace while they work in the change's folder.** Paseo's command line has both options, and its code places a session that way. Nobody has run it. **If it fails,** the executor, the workers and the reviewers show in the workspace of the change's worktree, as today, and the title of the planning workspace names it. The change then has two entries in your list, and its folder is kept after the integration, as today. You are told which of the two holds.

Every other line of the Paseo tables is a command that today's kit already runs, or one that Paseo's help text shows. The runtime builds the adapter and proves these parts before cutover. One smaller point: archiving a finished idea's or change's workspace is in Paseo's help text and not proven, so until it is, you archive that workspace yourself.

### Without Paseo

If a harness's own list were all you had, your condition would be met only in part:

- **Pi's own list** shows each session by its name, and can search, sort and show named sessions only. It does not group sessions by idea or change, it does not show a session under the one that started it, and it shows no state. It keeps closed sessions in the list, marked `closed`. So the names would tell you what each session is for, and the list would still grow.
- **Claude Code's own list** shows names and can search. Its help text shows no grouping, and no way to rename a running session, so a name could not follow an idea into its change. No Claude Code adapter is built.

### The full control panel

It stays with its later item, after cutover, and is not designed here. Until then, Paseo's list of workspaces is your list. Your messages on the panel are recorded word for word for that item and for the roadmap, with three notes:

- the roadmap's "After cutover the kit does not use Paseo" becomes "no rule depends on Paseo; it is one adapter";
- the runtime builds the Paseo adapter first, and proves the two parts above;
- the runtime carries today's recovery rules, and says what it improves.

### One reading by the planner, and one that you confirmed

- **How your condition is read.** As five points: the name says what a session is for; the main checkout's list stays short; one overview by idea and change; where a harness falls short, this sheet says so; and Paseo runs your sessions as one adapter, with a workspace for each idea and each change. Your words gave the condition and the requirement, and not these five points. One limit: only planning sessions stay open in the main checkout, but an idea's short-lived helpers also work there while they run, because an idea has no folder of its own. This is a reading, and you may change it. Its fifth point is no longer one: you confirmed it, with the layout below.
- **How your requirement is met: confirmed.** One workspace for each idea and each change; the planning session in it for the whole life of the idea or change; every other session under the session that started it; and the fallback above if that last part fails. This was the planner's reading of your requirement. You confirmed it on 2026-11-16, so it is now part of the meaning that you approved.

## What changed after the review of the delivery

An independent review of the finished delivery made four findings. The planner then put four points to you, lettered A to D. You answered all four with one word, "approve.", which is kept under "Owner answers" as message 12.

- **A. You confirmed the meaning as it was corrected after the audit.** It has four parts: where your planner session works; Paseo as one adapter; the layout of the workspaces; and that your approval of the meaning covers the plan's choice of model for each task. The planner had written this correction into the plan after your last message, without showing it back to you for an explicit yes. It now has that yes.
- **The layout is confirmed, and is no longer a reading.** One workspace for each idea and each change, titled with it. Its planning session is in it. Every other session of the idea or change is shown in the same workspace, under the session that started it. If that last part fails its live test, the other sessions show in the workspace of the change's worktree, as today.
- **B. You confirmed the fifth work session,** after it had run. It is the session that applied your answers after the audit. The planner had started it on your choice of option A, because you had not said "hold".
- **C. The cleanup brings the main checkout up to date itself,** when it runs from there and the main checkout is clean and on the default branch. Otherwise it leaves the main checkout as it is and tells you why, and the step is yours ("Where your planner session works", "One consequence to know"). This rewords one clause of the cleanup command, which until now updated the main checkout only when the cleanup ran from another folder. Every other safeguard of the cleanup stays.
- **D. A sixth work session** applied these points and corrected this sheet.
- **One matter is left undecided, on purpose.** Several sessions can work in the main checkout at the same time: the planning session of every open idea and change, an idea's short-lived helpers, and each integration and cleanup. Planning sessions already shared the main checkout before your answers. The design does not yet say what holds in two cases: two sessions record their work there at the same moment; or an integration or a cleanup finds another session's unsaved work there. Both cases are written down for A4b, with what the adopted text already says about each (`drafts/sessions.mapping.md`, "Held for others"). Nothing is asked of you now.

## How it works for you

### 1. You start work on an idea or a change

- **You** open a session and say what you want to work on. Or you open the idea's or the change's workspace in Paseo, which holds the session that already works on it.
- **The agent** makes that session the planner session for that idea or change: the one session you talk to about it. If another open session is already its planner session, the agent does not start the work. It tells you that session's name. It takes the work over only when you say so and name the session to close.
- **You see** one workspace for each idea or change, with its planning session in it. The session's name says what it is working on, for example `change add-export · review.planning · planner`. Replies no longer end with a state line.

### 2. A worker needs something from you

- **You** do nothing until the planner session asks you. Often it will not ask.
- **The agent** that has the question stops and writes its exact question into the records. The planner session first tries to settle it: if the answer lies inside what you already approved, it answers and records that it did. If the question needs you, it asks you at its next stop, in its own words, with the context and its recommendation, and without changing the issue or the facts.
- **You see** every question that needs you in one place. Your answer is recorded in your words. The session that asked then carries on with your answer, when it is still open and was on track. A fresh one takes over only when there is a reason, such as a session that had gone off track.

### 3. A plan or a delivery gets a fresh review

- **You** do nothing.
- **The agent** starts a reviewer session that can read but not write, waits for it in the same turn, checks what it actually did, closes it and carries on with its findings. A review is always a fresh session, so that it is independent of the conversation it reviews. A review usually takes minutes. It is stopped after an hour. A review that stalls or fails is closed too, and nothing of its partial result is used.
- **You see** the review's result in the same reply. If your launch setting is `always-ask`, you are asked for a yes first.

### 4. You say "now" to a follow-up

- **You** answer "now" when a follow-up is noted.
- **The agent** starts a new planner session for that follow-up's idea or change, in one step. Usually it starts fresh, with the follow-up's note as what it reads first. When the conversation itself is what the new session needs, it starts as a branch: a copy of this conversation. The session you are in keeps its own work either way. If the follow-up's idea or change already has a planner session, nothing is started, and you are told its name.
- **You see** the new session's name. It has a workspace of its own, which you open when you want. Your "now" is the approval, so you are not asked again, except under `always-ask`.

### 5. An execution takes hours

- **You** approved the change's meaning. That also approved its execution, so you are not asked again. To see the plan first, say "plan only" when you approve the meaning. The reviewed plan then waits until you say to start it, and it is not reviewed a second time if it has not changed.
- **The agent** starts the executor's session once the plan has passed review. Your planner session stays where it is. The executor works in the change's own folder, and shows under your planning session. It tells you in a few lines what was started, shows you the preview of what you will later check, and ends its turn. The executor hands tasks to workers, checks their results and commits. When it has finished, its result is in the records.
- **You see** one of two things. If your harness can deliver the result to the planner session, that session carries on by itself to the review of the delivery. If it cannot, the planner session reads the result when you next write to it, and carries on then. If you write while the executor is still running, the planner session first tells you how far it is: the tasks done and still open, and the last commit.

### 6. You want a particular sequence of sessions and models

- **You** either lay it out yourself ("draft with this model, then audit in a fresh session with that one"), or you ask the agent to design one.
- **The agent** treats what you lay out as approved, and runs it. When you ask for a design, it proposes each part with its session, its model and its order, sets it beside the usual pattern, and waits for your yes. The agreed sequence is written into the target's records. If it must depart from the sequence, it comes back to you first. If a model it names cannot be used, the work stops; no other model is used in its place. When a part should carry one conversation on with another model, that part starts as a branch.
- **You see** the same records, approvals and reviews as always. Only who does the work, and with which model, changes.

### 7. A change is accepted and integrated

- **You** accept the change. With that question you also get a short list of other leftovers, each with a recommendation. The list also names this change's planning session and proposes to close it, now that the change is finished. You answer the ones you want to.
- **The agent**, once the integration is verified, removes the change's branch (local and remote) and its worktree, whichever session made them, and its own scratch folders. When a completion publishes nothing, the remote copy of the branch is left as it is, and reported. It closes the change's own finished worker sessions, and no other session without your answer. From the list, it removes only what you named. The list covers other merged branches, worktrees whose branch is gone or merged, open sessions of closed targets, orphaned follow-ups, and proposed ideas that nothing took up.
- **You see** a closing message that says, for each item, whether it was removed or kept, and why. What you did not answer stays and is listed again next time. An unmerged branch is only listed. Anything that a running session still uses is kept and reported. The message also says whether the main checkout was brought up to date. If it had to be left as it was, the message says why, and what is left to do. Your own session is not affected: it works in the main checkout, and the cleanup runs from there. It is closed only if you said yes to that. No session's files are deleted: a closed session is stopped and marked closed. Untracked files and anything outside the repository are not touched.

### 8. Something belongs to another repository

- **You** say yes when the agent asks whether to raise it there.
- **The agent** removes sensitive detail from the text. If this machine has a verified checkout of that repository, it starts a planner session there, under that repository's own rules. That session always starts fresh, with the cleaned text and nothing of this conversation. Nothing comes back from it to the session you are in. If there is no such checkout, it gives you the cleaned text to take there yourself.
- **You see** the new session's name and where it runs, or the text. If removing the sensitive detail changed what the text says, you see the text first.

## What you no longer do by hand

- **Copy a handoff between sessions.** A route moves the work to the right session, or returns to the planner session, by itself. You get the text to start a session by hand only when a start is refused or impossible.
- **Carry a worker's question to the planner, or your answer back.** The planner session settles the question or brings it to you, and carries your answer to the session that does the work. Your answer is also in the records, in your words.
- **Approve execution a second time.** Your approval of the meaning covers it, unless you said "plan only".
- **Tell sessions apart by "Plan #3" and "Work #2".** Each session's name says its target, its action and its profile.
- **Move to a second planner session when you approve a change.** The session in which you discussed the idea carries on.
- **Open a session for a follow-up and paste the context in.** One step does it.
- **Read a state line at the end of every reply.**
- **Start Roadmap Develop to sweep old branches.** The list of leftovers comes with every integration.
- **Close finished worker sessions.** The session that started them closes them.
- **Switch checkout to raise something in another repository,** when this machine has a verified checkout of it. Without one, you get the cleaned text to take there yourself.

**What the design still asks of you.** Every step that this sheet leaves to you is in one of the two lists below.

Your decisions, as now:

- Your approvals: the meaning, which also starts execution once the plan has passed review, and the acceptance. No launch setting replaces them.
- Your word to start the reviewed plan, if you said "plan only" when you approved the meaning.
- Your answers to the questions that the planner brings you.
- A yes that names the session, before a planner session is closed or replaced by another. This includes the planning session of a finished idea or change, which the list of leftovers proposes to close.
- A yes before an orchestration that the agent designed is used, and a yes to any departure from it.
- A yes before a session is started in another repository.
- A yes to each launch, if your setting is `always-ask`.
- Your "now", when you want a follow-up started at once.
- Your answers to the list of leftovers, for whatever you want removed.

Steps that you take yourself:

- Opening an idea's or a change's workspace in Paseo, to work in its planning session. The full control panel comes later.
- **A message to the planner session after a long execution, when the result could not be delivered.** Under Paseo, today's kit already delivers a result to a planner session that is waiting. When that session is busy, or the delivery fails, it picks the result up when you next write to it. For Pi alone, delivery is not yet proven.
- Starting a session by hand, from the text that you are given, when a start was refused or is impossible.
- Taking the cleaned text to another repository yourself, when this machine has no verified checkout of it.
- **Bringing the main checkout up to date, when the cleanup had to leave it as it was.** That happens when the main checkout was not clean, or was not on the default branch. The closing message tells you so, with the reason.
- **Archiving the workspace of a finished idea or change in Paseo yourself,** until archiving it from the kit is proven.
- **Removing a change's folder that was kept after the integration, only if the fallback for the layout holds.** A workspace of its own then holds the folder, so the cleanup keeps it and reports it, and removing it is left to you, as today ("Two parts are not yet proven").

## Questions for the owner

### Open

None is waiting for your answer. One matter is left undecided for a later step, A4b, and is not asked of you now: what holds when several sessions work in the main checkout at the same time ("What changed after the review of the delivery").

### Answered after the review of the delivery (2026-11-16)

The planner put four points to you, lettered A to D, and asked for "approve" or for what to change. *Your answer:* "approve." (message 12 under "Owner answers"). The four points, and what was done for each, are in "What changed after the review of the delivery": A, the meaning as it was corrected after the audit; B, the fifth work session; C, how the main checkout is brought up to date after an integration; and D, a sixth work session to apply them.

### Answered after the audit (2026-11-16)

**N1. After execution follows your approval of the meaning, what covers the plan's choice of model for each task?**
In your earlier answer on how execution chooses its models, the plan marks each task with its context and its executor level, and "the owner's execution approval covers them". There is no separate execution approval now.
*Your answer: approved as recommended* ("approve second question"). Your approval of the meaning covers the marks, like the rest of the reviewed plan. Plan Review checks them. The preview that you get when execution starts shows them, so you can stop the execution if a level is not what you want. A stronger model than the one the meaning names still needs your approval.
*Done:* the draft already read it this way, and no passage says otherwise (`sessions.launches`, "Who approves which launch" and "The model"). The marks themselves are added to the plan by later steps, A4b and the change that designs the executor levels. The note held for those steps now says that the preview must show each task's mark.

**N2. Where does your planner session for a change work once execution has started?** *(Added by the audit.)*
The design keeps one planner session for each change, in the project's main checkout. The change's worktree is made when execution starts, and from then on the change's records may be written only inside it. The draft did not say how your session works there, or what happens to a session in a worktree that the integration removes.
*Your answer: it stays where it is,* "as long we can visually see wich changes/ideas a given session relates to. and its not just a huge list of items in main checkout." You then chose to keep Paseo as what runs your sessions, with one workspace for each idea and each change.
*Done:* "What changed after the audit", above. The rules say where each kind of session works, how your planner session reaches the change's folder, from where the cleanup runs and what becomes of the sessions in a folder that is removed (`sessions.planner-session`, "Where planner actions run" and "A change's commands run in its worktree"; `sessions.launches`, "Where a session runs"; `sessions.cleanup`; held item H-S7). The audit's last open item, SA-4, is closed with this.

### Answered at your read (2026-11-16)

**Q1. Should the session that executes a change have its own profile, `executor`?**
*Your answer: yes,* and the choice of model is kept apart from the profile. *Done:* the profile is held text for A4b, and the launch rule and the profile both say that a profile never fixes a model ("The executor's profile" above).

**Q2. When a result returns and your planner session cannot take it at that moment, should it wait in the records?**
*Your answer: agreed,* with a safeguard against overlapping sessions. *Done:* drafted as recommended. The safeguard is the check before every start (A8 in the table above).

**Q3. Should the list of leftovers come with the acceptance question?**
*Your answer: agreed.* *Done:* drafted as recommended.

**Q4. When you ask a session to work on a target that already has an open planner session elsewhere, what should happen?**
*Your answer: agreed with the recommendation,* and other sessions are closed only cautiously, with explicit approval. *Done:* the agent tells you the other session's name and does not start the work. It takes over only on your explicit yes that names that session. A plain "continue here" is not enough: the agent asks once, with the name.

**Q5. May one new rule join the rules that every session always carries?**
*Your answer:* keep always-on only what is essential, and show the rest when needed. *Done:* four short paragraphs stay always-on, where the first draft had ten. The rest is a second rule, shown only with the steps that need it. A4b proves the always-on text live before cutover.

**Q6. May one sentence of the execute draft's purpose be changed?**
*Your answer: fine.* *Done:* it stays held text for A4b.

**Conflicts with the confirmed meaning.** One line of it is corrected by your choice after the audit. *Before:* "After cutover you open sessions from the harness's own list, by label. There is no multi-session panel until the after-cutover item." *After:* after cutover you see and work in the sessions in Paseo, one workspace for each idea and each change. Paseo is one adapter of the engine, and no rule depends on it. You confirmed the corrected line on 2026-11-16 (message 12). No other conflict was found. Seven departures from the roadmap's words or from today's kit are listed in `drafts/sessions.mapping.md`, "Departures":

- **A return that waits in the records** (Q2) and **an executor profile** (Q1): you agreed to both.
- **A session for an idea gets a label**, and **the command `session-launch` keeps its name** while its text is replaced: you agreed to both ("D3, agree. D4, fine").
- **A branch is designed now.** The roadmap's item said that a context-carrying fork is added only if a real case shows the need. Your second and third messages reverse that.
- **The held text for execution lies outside the roadmap's A6b item.** It is there on your direction.
- **Paseo stays, as one adapter.** The roadmap said "After cutover the kit does not use Paseo", and its A6b item had Pi as the only adapter designed in full. Your messages 8 to 11 change that.

The roadmap's item for this design is brought into line when this change completes. The last departure also changes sentences in three roadmaps: this one, the runtime roadmap, and item 7 of the roadmap on owner-configured models, which is the control panel. This change edits no roadmap. The route is a roadmap update (Roadmap Develop), which you start. The planner recommends it right after this change, before the runtime builds its session work.

## Owner answers

**Message 1, 2026-11-16,** from "Owner's answers" in `C/plan-review.md`, section "Execute escalation: owner's read (design D6)":

~~~~text
It quotes the question word for word, says which session asked, and gives its own recommendation after the quotation.=> we dont need to be so strict. teh planner is free to paraphrase and editorialize. it is accountable  and can use judgment in how to manage up on bhealf of its subagents. of course priority would be to preserve accurate effective communication.
The worker that asked does not resume: a new one takes over and reads the records.=> Is this always the best practice. The decision about contex freshness should be about what context does the executor to be most efective and token efficient. if the executor is reay to rpoceed pending a small question then starting fresh culd be hugely wasteful. but if the executor was going on a tangent and was off base, maybe fresh context makes sense.
An execution takes hours=> would be great to be able to see status update (task ledger update that the executor is supposed to be emitteing anyway).

FUTURE IDEA- I will want to develop a planner capability to assess the nuance and complexity of a task to assign the right model... eg tasks requirement highly nuananced judgment + but low detail/compelxity may be fable low. OR tasks requiring nuanced judgment + average detail /complexity may be opus medium.... tasks with nuanced ugment and extremy detail - opus high ,,, thats a future idea that i want to impleemnt but will come later.,

i actually liketo seee execution happen automatically after meaning approval as slong as plan review findings can be impleemnted within the scope of approved meaning. i want to revert that to reflect current kit behaviour.Yeah, so we need, regarding question one, I think we need to decouple the profiles from the model selection because, and context, because what if, like normally I would want the executor to be like a Sonnet medium, and maybe it will delegate to either delegate within context to itself, like as the execution worker, or it could delegate to a fresh context haiku worker. But if it's an exceptionally complex change, and I ask it to use Opus low for execution and Opus medium or high for planning, like that should be possible. So, and that kind of speaks to my idea of separating the model selection criteria from the profile. But I really don't want to overcomplicate things out of the gate. I think that can be a later addition. So tell me how to. So what maybe just tell me more about your recommendation. I don't know what A4B is, or Q7 and so on. You're just using codes. Agree Q2, agree with recommendation Q3. And by the way, Q2, like we should have some safeguards so that we don't have multiple overlapping sessions doing the same things, which I've seen happen. Q3, I agree, yes. Q4, agree with the recommendation. We should only close other sessions very cautiously with explicit approval. Q5, Q5, I agree that we should... Focus the always on on only what's essential and the rest should be only shown when needed. Q6, fine. D3, agree. D4, fine.
~~~~

**Message 2, 2026-11-16,** from "Owner's reply to the proposed correction" in `C/plan-review.md`, section "Execute escalation: owner's read (design D6)":

~~~~text
1. I like the "after" version but also adding some additional thinoughts:  yes becuase the planner has context and perspective tha the woker may lack that is important to share with the owner in order to help them understand what is being asked, its implications, and practical meaning; it may also be in a posiiton to recommend or correct assumptions from the source agent. the core issue, facts should not be modified by the planner; but should be presented by the planner in the most complete, clearest, accurate and actionble way.

2- yes we need some rules around when to start a session fresh vs resume. for actions that have this dilemma a rule will be important. i imagaine a shared rule with a action-specific considerations. also, alternative mechanism to explore is "branching" an existing idle session.  that is possible in pi for sure.
also noting that "branching" allows me to change models partway through a session. for example, what if i decide in the future that for "idea objective, and propsoe meaning" i want fable, but for research and paln writing i want opus. that oculd enable that.

3.
~~~~

**Message 3, 2026-11-16,** from "Owner's confirmation" in `C/plan-review.md`, section "Execute escalation: owner's read (design D6)":

~~~~text
1 also the planner may dispose of the question itself without consultation with the owner. thats a KEY pathway as well.
2 - this is not just after a stop. this is any time there is a routing between actions where there is a decision related to session context reset.  i imagine resuming is better in general, unless there is a technical cosntraint or issue . generally we dont need to fork one session in to mulitples.
3. yes
approve.
~~~~

**Message 4, 2026-11-16,** from "Owner's answer (2026-11-16)" in `C/plan-review.md`, section "Execute escalation: SA-4 not fixed (design D8)":

~~~~text
ok 1 - as long we can visually see wich changes/ideas a given session relates to. and its not just a huge list of items in main checkout. this is a big change from teh paseo system though.
approve second question.
~~~~

**Message 5, 2026-11-16,** from "Owner's further direction (2026-11-16)" in `C/plan-review.md`, section "Execute escalation: SA-4 not fixed (design D8)":

~~~~text
ideally i just see a list of the ideas/changes underway, with its current satus, and the agent's attus/latest state, and then i can click into any one that i want to interact with.. i also want to be able to see the underlying sessions/agents as well if i want.
~~~~

**Message 6, 2026-11-16,** from "Owner's further direction (2026-11-16)" in `C/plan-review.md`, section "Execute escalation: SA-4 not fixed (design D8)":

~~~~text
to be clear: this would be a paseo plugin or something to provide this control panel.
~~~~

**Message 7, 2026-11-16,** from "Owner's third message on the panel (2026-11-16)" in `C/plan-review.md`, section "Execute escalation: SA-4 not fixed (design D8)":

~~~~text
and this would be organized by REPO - > TARGET -> Planner session + drillthrough to other sessions.
~~~~

**Message 8, 2026-11-16,** from "Owner's fourth message: Paseo is how the owner works (2026-11-16)" in `C/plan-review.md`, section "Execute escalation: SA-4 not fixed (design D8)":

~~~~text
but i can't use this tool without some kind of control panel. i dont use CLI tools directly. i use paseo so i would need at least to see the sessions in paseo workspaces.
~~~~

**Message 9, 2026-11-16,** from "Owner's direction on Paseo (2026-11-16)" in `C/plan-review.md`, section "Execute escalation: SA-4 not fixed (design D8)":

~~~~text
No, my direction, that's not my direction, um or that set of context. My direction is actually that um. To the passio is not the driver of session orchestration like it currently is, where we use passio CLI to orchestrate sessions, but we use The underlying harness to orchestrate the sessions, but then there would be a passio projection or controller. layer on top that the user uses to interact with the underlying session orchestration engine which is adapted for Py and Claude.
~~~~

**Message 10, 2026-11-16,** from "Owner's question: keep Paseo as the engine? (2026-11-16)" in `C/plan-review.md`, section "Execute escalation: SA-4 not fixed (design D8)":

~~~~text
OR is it better to keep paseo as the orchestration engine? but optimize it to work as per the specs? My concern is that i rely on paseo as my development environment and i dont want to lose functionality. for example i use paseo plugin as mcp server for remote command execution on windows hosts.
~~~~

**Message 11, 2026-11-16,** from "Owner's choice: A, with a requirement (2026-11-16)" in `C/plan-review.md`, section "Execute escalation: SA-4 not fixed (design D8)":

~~~~text
my requierment is that each idea/change is listed in a workspace and i can click and see the planning agent and its underlying sessions/subagents, to track everyhting happening. hoping we can adapt paseo to meet this requirement. sounds like A is the best option. I do find paseo orhcestratino clunky and error prone but maybe thats just the current implementaiton, although it has improved slowly as we worked on it.
~~~~

**Message 12, 2026-11-16,** from "Owner's answer (2026-11-16)" in `C/plan-review.md`, section "Change Review round 1: possible plan change". It answers the planner's question: "Reply 'approve' to say yes to A, B, C as recommended and D. Otherwise tell me which to change. I will not start anything on a partial or unclear answer this time." The four points, as the planner put them: A, the meaning as corrected after the audit; B, the fifth work session; C, the main checkout after an integration, as recommended; D, one more fix session, the sixth work session.

~~~~text
approve.
~~~~
