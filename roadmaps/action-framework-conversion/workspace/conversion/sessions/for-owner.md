# For the owner: sessions, launches and cleanup (A6b)

Written by S1 (Claude Fable 5.2, high) on 2026-11-16, in change `design-planner-session-and-launches`. This is the short read you asked for before the audit. The full text is in `drafts/sessions.md`, and the reasons are in `drafts/sessions.mapping.md`. Nothing is built, and nothing here was run live.

Six questions are at the end. Each is drafted as recommended, so a yes to all changes nothing in the drafts.

## How it works for you

### 1. You start work on an idea or a change

- **You** open a session and say what you want to work on. Or you open the session that already works on it, from your harness's list of sessions.
- **The agent** makes that session the planner session for that idea or change: the one session you talk to about it. If another open session is already its planner session, the agent does not start a second. It tells you that session's name.
- **You see** one session for each idea or change. Its name in the list says what it is working on, for example `change add-export · review.planning · planner`. Replies no longer end with a state line.

### 2. A worker needs something from you

- **You** do nothing until the planner session asks you.
- **The agent** that needs your answer stops and hands back its exact question. It does not wait. The planner session asks you at its next stop. It quotes the question word for word, says which session asked, and gives its own recommendation after the quotation.
- **You see** every question in one place. Your answer is recorded in your words. The next worker reads your words from the records, not a retelling. The worker that asked does not resume: a new one takes over and reads the records.

### 3. A plan or a delivery gets a fresh review

- **You** do nothing.
- **The agent** starts a reviewer session that can read but not write, waits for it in the same turn, checks what it actually did, closes it and carries on with its findings. A review usually takes minutes. It is stopped after an hour.
- **You see** the review's result in the same reply. If your launch setting is `always-ask`, you are asked for a yes first.

### 4. You say "now" to a follow-up

- **You** answer "now" when a follow-up is noted.
- **The agent** starts a new planner session for that follow-up's idea or change, in one step, with the follow-up as what it reads first. The session you are in keeps its own work. If the follow-up's idea or change already has a planner session, nothing is started, and you are told its name.
- **You see** the new session's name, and you open it from the list when you want. Your "now" is the approval, so you are not asked again, except under `always-ask`.

### 5. An execution takes hours

- **You** approve the execution.
- **The agent** starts the executor's session, tells you in a few lines what was started, and ends its turn. The executor hands tasks to workers, checks their results and commits. When it has finished, its result is in the records.
- **You see** one of two things. If your harness can deliver the result to the planner session, that session carries on by itself to the review of the delivery. If it cannot, the planner session reads the result when you next write to it, and carries on then. If you write while the executor is still running, the planner session tells you so in one line and then answers.

### 6. You want a particular sequence of sessions and models

- **You** either lay it out yourself ("draft with this model, then audit in a fresh session with that one"), or you ask the agent to design one.
- **The agent** treats what you lay out as approved, and runs it. When you ask for a design, it proposes each part with its session, its model and its order, sets it beside the usual pattern, and waits for your yes. The agreed sequence is written into the target's records. If it must depart from the sequence, it comes back to you first. If a model it names cannot be used, the work stops; no other model is used in its place.
- **You see** the same records, approvals and reviews as always. Only who does the work, and with which model, changes.

### 7. A change is accepted and integrated

- **You** accept the change. With that question you also get a short list of other leftovers, each with a recommendation. You answer the ones you want to.
- **The agent**, once the integration is verified, removes what the change itself made: its branch (local and remote), its worktree and its own scratch folders. It closes the change's finished worker sessions. From the list, it removes only what you named. The list covers other merged branches, worktrees whose branch is gone or merged, open sessions of closed targets, orphaned follow-ups, and proposed ideas that nothing took up.
- **You see** a closing message that says, for each item, whether it was removed or kept, and why. What you did not answer stays and is listed again next time. An unmerged branch is only listed. No session's files are deleted: a closed session is stopped and marked closed. Untracked files and anything outside the repository are not touched.

### 8. Something belongs to another repository

- **You** say yes when the agent asks whether to raise it there.
- **The agent** removes sensitive detail from the text. If this machine has a verified checkout of that repository, it starts a planner session there, under that repository's own rules. Nothing comes back from it to the session you are in. If there is no such checkout, it gives you the cleaned text to take there yourself.
- **You see** the new session's name and where it runs, or the text. If removing the sensitive detail changed what the text says, you see the text first.

## What you no longer do by hand

- **Copy a handoff between sessions.** A route starts the next session, or returns to the planner session, by itself. You get the text to start a session by hand only when a start is refused or impossible.
- **Carry a worker's question to the planner, or your answer back.** Both go through the records, word for word.
- **Tell sessions apart by "Plan #3" and "Work #2".** Each session's name says its target, its action and its role.
- **Open a session for a follow-up and paste the context in.** One step does it.
- **Read a state line at the end of every reply.**
- **Start Roadmap Develop to sweep old branches.** The list of leftovers comes with every integration.
- **Close finished worker sessions.** The session that started them closes them.
- **Switch checkout to raise something in another repository.**

**What the design still asks of you:**

- Your approvals, as now: the meaning, the execution, the acceptance. No launch setting replaces them.
- A yes before an orchestration that the agent designed is used, and a yes to any departure from it.
- A yes before a session is started in another repository.
- A yes to each launch, if your setting is `always-ask`.
- Your answers to the list of leftovers, for whatever you want removed.
- Opening a session from your harness's own list, by its name. There is no panel that shows all sessions together.
- **A message to the planner session after a long execution, unless your harness delivers the result.** This is not yet proven in Pi. Until it is, the planner session picks the result up when you next write to it.

## Questions for the owner

Each question gives a recommendation, and the drafts follow it.

**Q1. Should the session that executes a change have its own profile, `executor`?**
The design tells the planner session apart from other sessions by the profile `planner`. Your earlier answer (Q7 of the execute draft) makes execution run in a fresh session at the level the plan names. If that session kept the profile `planner`, it would count as a new planner session and replace yours.
*Recommendation: yes.* A4b adds the profile when it applies your Q7 answer. The alternative is an exception written into the rule by name.
*Where:* `drafts/sessions.mapping.md`, H-S21. This goes beyond the roadmap's words (departure D2).

**Q2. When a result returns and your planner session cannot take it at that moment, should it wait in the records?**
This happens when the planner session is in the middle of a turn, or when the harness cannot deliver into an open session. Today's kit starts a second planner in that case.
*Recommendation: yes, it waits.* The result is already committed, and the planner session reads it when you next write. A new planner session is started only when none is open. This keeps one planner session for each target.
*Where:* `sessions.route-kinds`, "Return to the planner session". This changes what "return to the planner session" means when that session is busy (departure D1).

**Q3. Should the list of leftovers come with the acceptance question?**
*Recommendation: yes.* You get one question in place of two, and your answers about follow-ups are saved in the same commit. The acceptance does not wait for the list: anything you leave unanswered stays. An integration that has no question for you puts the list in its closing message.
The alternative is to show the list only after the integration, in the closing message.
*Where:* `sessions.cleanup`, "When the list is shown".

**Q4. When you ask a session to work on a target that already has an open planner session elsewhere, what should happen?**
*Recommendation:* the agent tells you the other session's name and does not start the work. If you then say "continue here", the session you are in takes over and the other one is closed.
The alternative is to take over at once, without asking.
*Where:* `sessions.planner`, "Never two".

**Q5. May one new rule join the rules that every session always carries?**
Eight of the nine new rules are shown only with the actions that need them. One short rule, about the planner session, has to hold in every session, because three of its parts apply outside any action: never two planner sessions, picking up a result when you write, and no state line.
*Recommendation: yes.* It adds ten short paragraphs to the always-on text. A4b proves it live with the rest of that text before cutover.
*Where:* `sessions.planner`.

**Q6. May one sentence of the execute draft's purpose be changed?**
It says that what you decide "at review.dispose's stop" comes back as an open item. `review.dispose` stops only at the round limit, so that is not where you are asked.
*Recommendation: yes.* A4b changes it to "what the owner decides, at the stop the question is routed to, comes back as an open item".
*Where:* `drafts/sessions.mapping.md`, H-S14.

**Conflicts with the confirmed meaning.** None was found. Four departures from the roadmap's words or from today's kit are listed in `drafts/sessions.mapping.md`, "Departures". Two are Q1 and Q2 above. The other two need no answer unless one is wrong:

- **D3.** Today a Roadmap Develop or Improvement Capture session gets no label. Here a session for an idea is that idea's planner session and has a label, as the settled design requires.
- **D4.** The command `session-launch` keeps its name and its heading. Its text is replaced, and 85 ledger rows that name it still resolve.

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
