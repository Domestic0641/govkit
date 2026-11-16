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

