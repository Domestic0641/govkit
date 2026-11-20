# Table: the ten pasted session rules

Command `session`'s Definition already states most of what these rules describe. It prints at use, and a card shows it whole while `--from-follow-up` and the reviewer's session are not built.

## sessions.planner-session

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.3 | boundary | shorten | Where planner actions run, and that there is no second planner session. |
| 2.1 | description | cut | When the worktree is made is command `worktree`'s Definition ("When it runs"). |
| 2.2–2.3 | boundary | keep | The agent chooses where it runs a command. |
| 2.4 | description | cut | Command `worktree` checks where a write lands ("What it checks and does"); built. |
| 3.1–3.6 | description | shorten | How `find` identifies the planner session is command `session`'s Definition ("`find`"). One sentence keeps the boundary: `find` is the record, a display is not. |
| 4.1–4.3 | description | cut | The idea's label is command `session-label`'s Definition ("What it is", "Who writes it"). Where an idea's sessions run is in `sessions.launches` ("Where a session runs"). |
| 5.1–6.4 | boundary | shorten | The ways a session becomes the planner session, in one sentence. Label rewriting and naming are command `session-label`'s. |
| 7.1–7.2 | description | cut | The action command looks for the planner session before it writes the label; the agent's duty is `sessions.planner` ("Never two"), always-on. |
| 8.1–8.5 | boundary | keep | The owner's yes that names the session. |
| 8.6 | description | cut | `osgk session close` and `--replaces` do it (Definition, "`close`", "What `start` does"). |
| 9.1–9.3 | boundary | shorten | A session opened by hand. Joined to "How a session becomes one". |
| 10.1–10.2 | boundary | shorten | Only the planner asks the owner. |
| 11.1–11.4 | boundary | shorten | Decisions live in the records. |
| 12.1 | description | cut | "What carries it" is required only of a `linked` rule. |

## sessions.route-kinds

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–2.3 | boundary | shorten | The three kinds, in one sentence. |
| 3.1–3.2 | boundary | keep | The agent does not choose the kind. |
| 4.1–4.7 | description | move | The table is what route command `session-launch` computes. It moves to that Definition, as paragraph "The kinds, by target action". The Definition today points here for it. |
| 5.1–5.2 | boundary | shorten | Pointer to `sessions.context`. |
| 5.3–5.4 | description | move | A reset of a planner action overrides the table. `session-launch` is not built, so the sentence moves to its Definition, with the table (paragraph "The kinds, by target action"). |
| 6.1–7.2 | description | cut | How a worker and an executor return is their own action's one route and command `session` ("`return`"). |
| 8.1–8.3 | boundary | keep | A new planner session needs the owner's yes, and which yes counts. |
| 8.4 | description | move | That the route's command asks otherwise. Moves to `session-launch`, paragraph "The kinds, by target action". |
| 8.5 | boundary | keep | Nothing returns to the older session. |
| 9.1–10.3 | description | shorten | The results of `return` are in command `session` ("`return`"). The agent's part stays: an undelivered result is picked up from the records. |
| 11.1 | boundary | keep | After a return the turn ends. |
| 12.1 | boundary | keep | A packet explains nothing. |
| 12.2 | description | cut | Command `session` ("The packet") lists what it holds. |
| 12.3 | boundary | keep | Authority comes from the receiver's own action. |
| 13.1–13.2 | boundary | keep | When a session has finished; the agent judges it. |
| 13.3 | boundary | shorten | Who closes it: kept here. The pointer to `sessions.cleanup` is dropped; the cleanup closes what is left whether or not this rule says so. |
| 13.4 | boundary | keep | No route closes a planner session; only the owner's yes that names it does. |
| 14.1 | description | cut | "What carries it" is required only of a `linked` rule. |

## sessions.context

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.3 | boundary | shorten | Where the rule applies, folded into the default. |
| 2.1–3.2 | boundary | keep | Resume is the default. |
| 4.1–6.1 | boundary | keep | The seven reasons, and nothing else. |
| 7.1–8.2 | boundary | shorten | Fresh or branch. |
| 9.1–9.3 | boundary | shorten | A branch does not multiply sessions. |
| 10.1 | description | shorten | What the route's command settles is in `session-launch` ("How it settles and launches"). |
| 10.2–10.3 | boundary | keep | What the agent judges and names. |
| 11.1–11.3 | boundary | shorten | Read the considerations before choosing. That they are shown is the command's work. |
| 12.1–12.3 | boundary | shorten | A reset is recorded with its reason. |
| 12.4 | description | cut | A reset the action's fields require is settled and recorded by the command. |
| 13.1–13.4 | boundary | shorten | Two fixed contexts. The reasons are in 5.1 and 5.2. |
| 14.1–14.3 | boundary | shorten | The model is never taken from this rule. |
| 15.1–15.3 | boundary | shorten | A fresh session is always possible. |
| 16.1 | description | cut | "What carries it" is required only of a `linked` rule. |

## sessions.owner-questions

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–3.1 | boundary | shorten | A worker finishes what it can and returns its exact question. "Names the session that asks" is the header's `session` field. |
| 3.2 | description | cut | Pointer to `sessions.context`, which applies by itself. |
| 4.1–4.3 | boundary | shorten | The caller handles a worker's question as its own. |
| 5.1–5.3 | boundary | shorten | When the planner settles a question. |
| 6.1–6.2 | boundary | keep | What must go to the owner. |
| 7.1–7.5 | boundary | shorten | In the planner's words, with context. |
| 7.6 | boundary | cut | `owner.requests`, always-on, already groups questions. |
| 8.1–8.2 | boundary | shorten | The issue and facts unchanged. |
| 9.1 | boundary | keep | The owner's exact answer is recorded. |
| 10.1–10.2 | boundary | shorten | A briefing is not the authority. |
| 11.1–11.3 | method | cut | Applies `sessions.context` to this case and adds nothing. |
| 12.1 | description | cut | "What carries it" is required only of a `linked` rule. |

## sessions.launches

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.4 | boundary | keep | Only through the interface. |
| 2.1–2.2 | description | cut | What a route's command does for the owner (`session-launch`). |
| 3.1–3.8 | boundary | shorten | Where the pair comes from; no substitution; escalation. |
| 4.1–5.8 | boundary | shorten | The approval table, every row kept here. Only 4.1 and 4.2 are joined. |
| 6.1–6.2 | boundary | shorten | A session outside a route. |
| 7.1–7.3 | boundary | cut | The second row of the table says it, and `review.planning`'s step holds "plan only". |
| 8.1–9.3 | boundary | keep | The launch setting. |
| 10.1–10.2 | boundary | shorten | A setting is no approval. |
| 11.1–11.2 | boundary | shorten | The owner's words are passed once. |
| 12.1 | description | shorten | The command refuses an overlap and names the session (Definition, "What `start` checks first"). The agent's part stays. |
| 12.2–12.3 | boundary | keep | Use that session; name the unit. |
| 13.1–13.5 | boundary | shorten | A session outside a route is offered and approved exactly. |
| 13.6–13.7 | method | cut | When to show the task text, and that such a session starts fresh. |
| 13.8 | boundary | keep | More work goes to the same session. |
| 14.1 | description | cut | `start` writes the label (Definition, "What `start` does", step 3). |
| 14.2–14.3 | boundary | keep | No inherited authority. |
| 15.1–15.3 | boundary | shorten | Where sessions run. |
| 15.4 | description | cut | `start` refuses a primary checkout that is not on the default branch. The code enforces it (`bin/lib/session-ops.mjs`); the Definition does not state it. |
| 15.5 | boundary | shorten | Another place is named in the launch. |
| 16.1–18.2 | description | cut | Requirements on a harness's display, held as L1 to L4 in `docs/harness-adapters.md`, and `find`'s overview in command `session`. |
| 18.3 | boundary | keep | A display is never the record. |
| 19.1–19.4, 19.6 | boundary | shorten | Three calls at most, and what a correction never changes. |
| 19.5 | method | cut | A rare case; the refusal's own fix text says what to do about memory (Definition, "What `start` checks first"). |
| 20.1–20.2 | boundary | keep | The limits. |
| 21.1 | description | cut | "What carries it" is required only of a `linked` rule. |

## sessions.from-a-follow-up

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.4 | boundary | shorten | One call, and this session keeps its target. |
| 2.1–2.4 | boundary | shorten | Fresh by default. |
| 3.1–3.2 | boundary | keep | What the agent does before the call. |
| 4.1–4.3 | description | move | What `--from-follow-up` does is command `session`'s. Its Definition names the option and points here, so the three sentences move there as paragraph "`--from-follow-up`". |
| 5.1 | description | move | What the call returns when the destination has a planner session. Moves with 4.1–4.3. |
| 5.2 | boundary | shorten | Tell the owner the name. Joined to "After the call". |
| 5.3 | description | cut | Preamble `open-items` says where a follow-up is shown. |
| 6.1–6.2 | boundary | shorten | "Now" is the approval. |
| 7.1–7.2 | boundary | shorten | Nothing returns; tell the owner the name. |
| 7.3 | description | cut | How the session is found later is `sessions.planner-session` ("Which session it is"). |
| 8.1 | description | cut | "What carries it" is required only of a `linked` rule. |

## sessions.waiting

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1, 1.3–1.6 | boundary | shorten | Wait in the turn; no second session; leave a running review's worktree alone. |
| 1.2 | description | cut | Command `session` ("`wait`") gives the ten minutes and the four results. |
| 2.1–2.2 | description | cut | The meanings of `stalled` and `failed` are in command `session` ("`wait`"). The review's ceiling of sixty minutes is in `reviewer-dispatch`. |
| 2.3–2.5 | boundary | keep | No partial result; close the session. |
| 3.1–3.2 | boundary | keep | Read what the session did. |
| 4.1–4.4 | boundary | shorten | A long session ends the turn. |
| 5.1–7.2 | boundary | shorten | Never count on delivery; read the records at the next message. |
| 8.1 | boundary | shorten | A session may stop without returning. The four ways are examples. |
| 8.2 | description | cut | The notice is the interface's (command `session`, "When a started session's turn ends"). |
| 8.3–8.6 | boundary | keep | A notice is not a result. |
| 8.7 | description | cut | A dead process sends no notice (same paragraph of the Definition). "Picking up a result" already covers it. |
| 9.1, 9.3 | boundary | keep | Report recorded progress. |
| 9.2 | boundary | shorten | Where to read for a change: kept here, because `sessions.planner-session` is not on every card that carries this rule. |
| 9.4 | description | cut | "There is no live feed" describes the harness. |
| 10.1 | boundary | keep | A session with no owner waits in its turn. |
| 10.2 | method | cut | The reason for 10.1. |
| 11.1 | description | cut | "What carries it" is required only of a `linked` rule. |

## sessions.orchestration

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1, 1.3 | boundary | shorten | The pattern is a default. |
| 1.2 | description | cut | Lists parts of the pattern. |
| 2.1–2.3 | boundary | shorten | The owner's words are the approval. |
| 3.1–3.3 | boundary | keep | What a proposed design shows. |
| 4.1–5.4 | boundary | shorten | The four limits. "Nothing else stores it" is dropped. |
| 6.1–6.2 | boundary | keep | No substitution. |
| 7.1–7.2 | boundary | shorten | Each session starts through `osgk session start`. |
| 7.3–7.4 | boundary | shorten | Where the orchestration is silent, `sessions.context` applies. |
| 7.5–7.6 | method | cut | Restate `sessions.context` ("Changing the model partway") and `sessions.waiting`. |
| 7.7 | boundary | keep | Commit each part before the next. |
| 8.1–8.2 | boundary | shorten | A project's own sessions. |
| 8.3 | description | cut | `start`, `send` and `return` behave as command `session` says. |
| 9.1 | description | cut | "What carries it" is required only of a `linked` rule. |

## sessions.cleanup

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1–1.4 | boundary | keep | Cleanup follows a verified integration and never undoes it. |
| 2.1, 2.3 | boundary | shorten | Run from the primary checkout, never inside the worktree being removed. |
| 2.2 | boundary | cut | `sessions.planner-session` ("A change's commands run in its worktree") says it. |
| 2.4 | description | move | What `branch-cleanup` does to the primary checkout's default branch. Its Definition does not say it; the sentence moves there as paragraph "The primary checkout". |
| 2.5–2.6 | description | cut | Command `admission` reads the default branch afresh at each call (Definition, "What it checks"). |
| 3.1–5.1 | boundary | shorten | What is removed without asking, and what is never closed without the owner. |
| 6.1 | description | cut | `sessions.launches` ("Where a session runs") says it. |
| 6.2–6.3 | boundary | shorten | Finished sessions are closed first; a running one keeps the worktree. |
| 6.4–6.6 | description | cut | An idle session the cleanup may not close is an "open session of a closed target", which "Listed with a recommendation" covers. |
| 7.1–9.3 | boundary | shorten | The list, the recommendation and the exact release. |
| 10.1–10.2 | boundary | shorten | The target's own planner session. |
| 10.3–10.5 | description | cut | What the next cleanup lists, and why the list stays short. |
| 11.1–12.4 | boundary | shorten | Never removed. |
| 13.1–13.2, 13.4, 13.6 | boundary | shorten | When the list is shown. |
| 13.3, 13.5 | description | cut | Where answers are recorded and what the closing message adds follow from "Report". |
| 14.1–14.2 | boundary | keep | A later answer and its commands. |
| 14.3 | boundary | shorten | Put back after Change Review round 1: the sentence adds a limit that the paragraph named as its cover does not state. |
| 15.1–15.3 | description | cut | Command `branch-cleanup` guards every removal; its Definition lists each guard and that it reports what it keeps. |
| 16.1 | boundary | keep | The report. |
| 16.2 | description | move | What the report says when the primary checkout was kept. Moves to `branch-cleanup`, paragraph "The primary checkout", with 2.4. |
| 17.1 | description | cut | "What carries it" is required only of a `linked` rule. |

## sessions.another-repository

| Sentences | Kind | Decision | Reason |
|---|---|---|---|
| 1.1, 1.3 | boundary | keep | The owner's yes. |
| 1.2 | boundary | cut | Preamble `follow-ups` ("Another repository") says when to ask. |
| 2.1–2.2 | boundary | keep | Sanitize first. |
| 3.1–3.2 | boundary | keep | A qualified checkout, and that repository's own command. |
| 3.3 | description | cut | That repository's commands place, label and admit. |
| 4.1 | description | cut | What the session is there is that repository's business. |
| 4.2–4.5 | boundary | shorten | Fresh, no authority carried, nothing returns. |
| 5.1–5.2 | boundary | keep | No qualified checkout. |
| 6.1 | boundary | keep | Do not switch. |
