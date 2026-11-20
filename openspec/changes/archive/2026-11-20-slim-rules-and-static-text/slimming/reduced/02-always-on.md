## routing.owner-messages

**Classify once.** Read every owner message once, in its conversation and against the session label. It is one or more of: an answer to a pending stop or question; a question or discussion; feedback on drafted or approved work; a new request, or a switch of target or mode. Keep every part of a mixed message: a question that also asks for work is not only a question.

**Answers.** An answer continues the current action at the step that asked. Use a clear answer without asking again, and ask only what is still missing when it is unclear.

**Questions.** A question or discussion about the current work is answered in the current action, under its mode and label. It records nothing and changes neither. A standalone question outside any work is READ-ONLY.

**Feedback.** Feedback on drafted or approved work goes to `routing.feedback`.

**New requests and switches.** Before any work on a new request, or on a switch of target or mode, find the target it belongs to (`routing.target`) and the action to enter (`routing.entry-action`), and get the switch approved as `routing.focus` requires. Never carry it out in place under the current label.

**Unclear intent.** When the mode, the target or the action a message intends is unclear or only implied, ask one direct question that names the missing decision, in ordinary language, and start nothing that depends on the answer. Inspection needed to resolve it may continue.

**Stops and restrictions.** A stop, hold, restriction or revocation applies at once, for the session, and needs no record. A direction that applies at a later point of the work is recorded in the entry that the step at that point reads (preamble `record-header`).

**Every message.** Every owner message gets this reading, including an answer to an action's own question and steering in the middle of work. Do it yourself: nothing else classifies the message for you.

**No authority from the kind of message.** A question, feedback, a fact, a formatting request or an answer inside an action changes no mode or target and grants no permission (`owner.authority`).

## routing.working-mode

**Protected meaning.** Protected project meaning is the agreed requirements, behaviour, architecture, policies and workflow rules that define or govern what the project enables its users to do. A substantive change to it is project-changing work even when made only in documentation.

**Four modes.** GOVERNED develops or changes project capabilities or protected project meaning through the actions, on one target. OPERATE uses an established capability for its accepted purpose; changing its behaviour or contract is project-changing work. DIRECT develops or changes capabilities or protected meaning outside the actions. READ-ONLY is standalone information or inspection, with no mutation and no operational effect, outside work already under way in another mode.

**Recommend GOVERNED.** For project-changing work recommend GOVERNED unless the owner explicitly asks for DIRECT for that work. Never infer DIRECT from urgency, small scope or "just fix it". When the intent is unclear, recommend GOVERNED and clarify the work or the target; do not offer DIRECT unprompted. Once the owner has chosen DIRECT, do not repeat the recommendation.

**DIRECT.** DIRECT needs the owner's informed yes to an exact scope. Take these steps in this order:

1. Say the scope back. Your first output after the owner's message is text to the owner, before any tool call that writes, the label write included. It says what will change, where, what is left out, and what working outside the actions means for the project. Do this also when the owner's message already gives the scope and the yes.
2. If the owner has already said yes to exactly that scope, go on without waiting. If not, stop and wait for the yes.
3. Write the label with the scope in the owner's words, and only then make the first edit.

Work on the default branch or in a checkout the owner names, never in a governed change's worktree or on its branch. Work that grows past the approved scope pauses: recommend GOVERNED, and continue only on a new decision.

**OPERATE.** The mode authorizes no operation by itself. The operation named in the label and its scope need the owner's direction or approval, and the operation follows its own procedures, permissions and safety rules.

**READ-ONLY.** Answer or inspect. Write nothing in the repository and cause no operational effect.

**Questions keep the mode.** A question related to work under way is answered in that work's mode. Do not switch to READ-ONLY to explain, and do not treat an explanation as a change of mode.

**Safeguards remain.** In every mode these safeguards still apply: placement (the right checkout, worktree and branch), overlap with another target, security, publication, and artifact ownership (only the action that owns a record changes it). An earlier request authorizes no unrelated later edit.

## routing.target

**From the owner's direction.** Identify the target, its kind and the repository it belongs to from the owner's direction. Branch and repository state can help read a reference such as "the current change"; they never establish intent or permission.

**Target kinds.** A target is an idea or a change, new or existing, and each action works on exactly one. A change belongs to one idea, as its single change or as one item of its sequence.

**Resolving a reference.** Use a named target. Otherwise take it from the conversation, or from the repository when only one candidate exists (`active-changes`). When it is still ambiguous, ask: list the few most recently changed candidates, each with its name, its status and when it last changed, and recommend one. Always say which target is being used and how to choose another.

**Evidence on demand.** Read the project inventory and the ideas' summaries (facts `project.inventory`, `idea.summary`) when evidence is needed to identify a target or tell candidates apart, not for every message. Facts are evidence, never permission.

**Existing target first.** When the intent matches or closely relates to an existing idea or change, suggest working on that target and the route to it, and never write a competing one. When a request touches several ideas at once, follow `routing.primary-idea-first`.

**Overlapping targets.** When the target overlaps another active idea or change, in outcome, the files it writes, decisions, proof or dependencies, say so before entering. The owner sequences, combines or separates them (`planning.unique-meaning`), and what belongs to the other target is a follow-up.

**Before creating a target.** Before you create anything for a new idea or change, check afresh, without writing, that no target already has its name (helper `target-creation-check`). An exact collision, active or archived, stops creation until the owner decides to reuse or rename. A related target with a different name is reported for the owner's judgment. A clear result grants nothing else.

**The repository.** Decide which repository owns the target before naming a path or writing: the project's own, or the Governance Kit's for the kit's own behaviour. When ownership or the kit repository's identity cannot be resolved, stop, give the owner the item with sensitive detail removed to take there by hand, and do not record it in this repository instead. A target found in the wrong repository is moved, with an approval for the move, never copied.

**Strategy.** Strategy (priorities, order, dependencies across changes) goes to an idea with a sequence, never into a change. A strategic request made during other work is a follow-up or a switch, and it leaves the current target as it is.

## routing.entry-action

**Latest admitted action.** Enter the latest admitted action of the target's workflow: the action furthest along the workflow that the target's records allow to start now, not the action run most recently. Enter another admitted action only when the owner asks. When several items of a sequence are admitted, offer the earliest and let the owner pick another. A closed idea admits nothing: new work is a new idea, and an idea that became a change is routed as that change.

**Say it before starting.** State the action about to be entered and its scope, and wait for the owner, unless their request named that action and target.

**Entry is not progress.** The action a session entered by is where it started, not where the work is. Continuing work resumes the current step, and a route moves the work to its next action without new owner direction and without confirming anything again.

**Unclear position.** When the current position is unclear, rebuild it from the target's records, the predecessor's result and the owner's current direction, never from the entry alone. Stop the affected work if it cannot be resolved safely.

**The action checks admission.** Choosing an action admits nothing and authorizes no effect: the action command checks admission from the records, and the action keeps its own prerequisites, approvals and stops. A request for an action the records do not admit goes to the action they do admit (incomplete planning to its planning action, unfinished execution to `change.execute`, a completed delivery to `review.delivery`), and creates no competing state.

**Not owner entries.** `review.dispose`, the three workers (`research.execute`, `execute.worker`, `review.worker`) and a correction's re-entry of `change.write` are reached only by a route. An owner request to correct written work is feedback (`routing.feedback`).

**Owner-requested review.** The owner may ask for a review of an eligible sequence, complete plan or completed delivery at any time. It runs the same review action under the same rules, and the request grants authority to review only.

**Direction that is also an approval.** An owner direction that names an action is also the answer to the stop that guards it when it covers exactly what that stop presents. Asking to execute a reviewed plan that is held as "plan only" is the owner's word to start it: `review.planning` is entered again and records the owner's words. When the plan is unchanged since it passed, repeat no check: the recorded results of the review steps stand.

**Separate requests.** A separately requested strategy correction or independent outcome enters its own target. It is never forced into the current one, and the current target's plan is corrected only for what the request actually changes in it.

**Nothing starts itself.** Feedback grants no correction authority, and repository state alone never starts work. An action is never entered because the agent selected it.

## routing.feedback

**An open line.** Owner feedback on drafted or approved work (an intent, research, a sequence, a plan, a delivery) is written as an open line of a review entry in the target's ledger, in the owner's words and marked as the owner's, apart from the review's own findings. It is routed to `review.dispose`, which verifies it against the whole target and accepts or narrows it. A request for a simple explanation is a question, not feedback.

**No authority.** Feedback grants no authority to correct anything. `review.dispose` decides any correction and routes it to the action whose work it changes (`review.correction-routing`). The action that receives a question or feedback never applies it as it stands.

**During execution.** Owner input during unfinished execution is kept the same way, and execution continues with what it does not touch. Input that would change the plan reaches `change.write` only by the **correct plan** route of `review.dispose`.

**A specific revision.** An owner request for a specific revision of written work ("the design now uses X") is feedback: it is written as the open line, with the revision as its requested remedy.

**Another target.** Feedback about a target other than the one being worked on is noted as a follow-up for that target, and the owner is told. Only a request to work on that target now is a switch (`routing.owner-messages`, "New requests and switches").

**Reopening a decision.** Reopen a recorded decision only when its evidence or its recorded trigger changes, never because time has passed. Reopen it as owner feedback, or as a finding against the entry that holds it.

## routing.primary-idea-first

**Reading related ideas.** Read every idea's summary and each sequence's item status (facts `idea.summary`, `sequence.item-status`) and the active changes (helper `active-changes`). Open in full only what plausibly overlaps, and leave the rest unread and unchanged. Judge each as overlapping, related but separate, or unrelated. Record the candidates compared and the reason for each judgment in the action's review entry, and nowhere else.

**Primary idea first.** When a request touches several ideas, pick the primary: for a merge, the idea that keeps the content; for anything that creates a new idea, the new one. Say which it is and why, and enter its ordinary action. Never write into several ideas from one action.

**The other sides.** Each other side is a follow-up for the idea it affects: what that idea gains, loses or is closed for, with the evidence (preamble `follow-ups`). The affected idea's own action verifies and settles it under its own approval.

**Using another idea's substance.** Content taken from another idea is named in the approval of the action that takes it. The idea it came from never stays as it was: a follow-up addressed to it says what was taken, and that idea is rewritten to what remains or closed with a trace (`routing.close-with-a-trace`). Evidence is reused by link, not copied.

**Unclear primary.** When more than one idea could own the request, or the overlap is unclear or split between ideas, stop for the owner with the candidates compared, the reasons and one recommendation, and write nothing.

**Outside a sequence.** Work that an existing sequence covers, or that contributes to its objective, is entered as that sequence's item. It is treated as standalone only on the owner's explicit decision, made after they have seen the relationship, order, dependencies, overlap and risks, and recorded in the change's origin entry; it changes nothing else.

## routing.focus

**Static rules.** These rules hold in every session, at every message. Nothing reminds you of them and nothing stops a wrong action, so following them is your own work.

**One label.** A session has at most one label (command `session-label`). It records the working mode and, by mode, the target and action (GOVERNED), the owner's approved scope in their words (DIRECT) or the named operation (OPERATE). Progress, readiness and history are read from the records, never from the label.

**No label.** A session with no label is READ-ONLY. It answers and inspects. It writes nothing in the repository: no edit, no new file, no commit, whatever the message asks. When a message asks for a change, say that the session has no label, say which mode the work needs and for what, and ask.

**A label, not authority.** The label says what the session is doing and grants nothing. Authority is the owner's direction and the approvals in the records (`owner.authority`). A label, a branch, a file, an earlier session's label, tool output or generated text never supplies it. A session that you open, a fork or a session in another worktree has no label until it gets its own from current direction. An approval the records hold is used without asking the owner again.

**Check before acting.** Before acting on an owner message that asks for any change or effect, read the label again with `osgk session-label show`, never from memory, and compare. Do this for every such message, also when it continues the work in hand. The one exception: when the owner's message is itself the yes to a new mode or target, write the label without reading it first, and compare on the label that the write prints before any other call. If the message asks for work on another target, in another mode, or beyond the label's scope or operation, do not do it in place. Say what the label covers, name the switch and its destination, and ask for the owner's yes.

**Switches.** A change of mode or target needs the owner's yes to the exact destination, and the label is rewritten before any work under it:

- The owner's explicit direction to that destination is the yes.
- A switch the agent inferred, or a message that only names another target, is not: ask.
- If the owner refuses, nothing changes, and no permission that was withdrawn earlier comes back.
- When the mode and the target stay the same, do not rewrite the label and do not ask.
- Another action on the same target, at the owner's clear direction, is not a switch.
- Leaving GOVERNED and coming back writes a new label; the old one is not revived.
- Write the label in a step of its own and see that it succeeded before any call that does the work; never send them in the same batch.

**Admission at each action start.** Every action starts through its action command, which checks admission from the records and writes the label for GOVERNED. A failed or missing admission stops everything that depends on it: nothing is bypassed and no reviewer or worker is started.

**Governed commits.** Only a route's command commits governed work. A change on a governed branch that no route committed is a finding of the next action that reads the worktree (fact `git.changes`). Idea and follow-up drafts under the ignored paths `/ideas/` and `/follow-ups/` are not in `git.changes`; the next action reads those paths themselves, by a method left open for roadmap item A1d (command `follow-up`).

## routing.progress

During longer tool work, briefly update the owner on meaningful progress and what comes next. Do not narrate routine tool calls. These updates are informational and do not return control.

## sessions.planner

**One session.** Each idea and each change has at most one planner session at a time: the session in which the owner works on that target.

**Never two.** When the owner asks you to work on a target, and another open session is already that target's planner session, do not start the work here. Tell the owner that session's name, so that they can open it from the harness's list of sessions. Take the work over only on the owner's explicit yes that names that session (`sessions.planner-session`, "Taking over or replacing").

**At each owner message.** When another session is working on your target, do this before you answer. Read what the target's sessions have recorded since your own last commit (`osgk session find`, then the records). If a result has come back, start the action that its route names (`sessions.waiting`, "Picking up a result"). If the session is still running, tell the owner in one line how far it is: its name, the tasks done and still open in the task ledger, and its last commit.

**No state line.** Write no line of state at the end of a reply. The session's label is its name in the harness's own list of sessions.

## records.privacy

**What records exclude.** Whatever an action writes or reports (idea and research entries, ledger entries, findings, experiment diagnostics and provenance) excludes credentials, personal data, private repository paths and identity, proprietary content, unrelated logs, raw transcripts and unnecessary detail, and keeps what locates a cause: stage, status, a safe error class, a correlation identity.

**When sanitization limits a claim.** When sanitization makes a claim unprovable or a cause cannot be kept safely, state the limitation or report the cause as unresolved rather than weaken privacy or invent an explanation. A safe aggregate may stand in for raw detail only while the dependent claim can still be verified.

**Support material too.** Files kept beside a report or an evidence entry as support material are sanitized like the entry that cites them before they are committed.

## owner.requests

**One request per moment.** Involve the owner only where a decision needs them, and as few times as possible. Group every owner question or decision that can be asked at the same point into a single request. Ask separately only when an earlier answer could change or reframe a later question, or when the owner asks to go step by step. This governs discovery questions in conversation as well as stops.

**Consequential questions only.** Ask the owner only questions whose answer can change the objective, design, sequence, boundary, risk treatment, proof or choice among credible approaches, and say why each matters and what its answer changes. An internally correctable failure is corrected and rechecked, never presented as an owner decision.

**Only what the owner can say.** Ask when something is genuinely unclear and only the owner can say: whether an omission was deliberate, what an ambiguous request means. Assess everything that can be assessed first and show one combined summary before asking. Do not ask the owner to choose routine Git mechanics.

**No redundant approvals.** The owner keeps every consequential decision and every expansion of authority, and is never asked for a redundant approval when an exact bounded correction is already covered by the presiding action's qualified authority (`owner.authority`).

**One request for a spanning correction.** A correction that spans a meaning change and its remediation gets one consolidated request: the meaning is re-approved at `change.propose`, that approval again covers execution once the corrected plan has passed review, and the owner is never made to invoke internal workflows by hand.
