# Drafts: routing

Drafts for routing, follow-ups, related ideas and focus (roadmap item A6a), in `framework.md`'s format. Drafted by S1 of change `design-routing-follow-ups-and-focus` (Claude Fable 5.2 high, 2026-11-15) from the rows the conversion ledgers hold as `routing-layer:<topic>` (`conversion/routing/held-rows.md`), the owner's decisions of 2026-11-15 (roadmap source direction) and the change's confirmed meaning. The row-to-item mapping is `drafts/routing.mapping.md`. R1 of the same change (the same model and thinking, 2026-11-15) corrected the drafts for the audit's items AR-1 to AR-5 and AR-7 to AR-9 (`conversion/routing/audit.md`; `conversion/routing/progress.md` lists each fix). Plan Review escalation E1 (2026-11-16) added the last bullet of `routing.focus` › "Switches" (the label written in a step of its own). R2 and R2f of the same change (the same model and thinking, 2026-11-16) redrafted the follow-up text for Change Review correction CR-R2 (the change's design D9: follow-ups by reference) and fixed the seven items of the audit after it. R3 of the same change (the same model and thinking, 2026-11-16) replaced that follow-up text for the owner's decision of 2026-11-16 after Change Review round 3 (the change's design D10): each follow-up is one file in the project's follow-up list on the `ideas` branch, written and changed through the helper `osgk follow-up`, and no ledger holds a follow-up. R3 also rewrote in plain instructions the rule text the owner could not follow (`conversion/routing/progress.md` lists each change). R3f of the same change (the same model and thinking, 2026-11-16) fixed the items of the audit after round 3 and of the plain-language check (`conversion/routing/audit.md`; `conversion/routing/plain-language.md`), and redrafted nothing else. R2, R2f, R3 and R3f changed no Statement of a rule marked `Applies: always`, and neither the Definition of `session-label` nor the status line of `routing.focus-reminder`, nor any of their heading lines. Nothing here is accepted design; every item is `draft`, and A4b adopts.

**What the routing layer is.** It is not an action and has no card. It is the agent applying the `routing.*` rules below to an owner message, in whatever session the message arrives. Adopted routes and rules name two destinations in it. `governance.routing` is `routing.target`, then `routing.primary-idea-first` when several ideas are touched, then `routing.entry-action`. `feedback.routing` is `routing.feedback`.

**What is drafted.** Two preamble topics (`follow-ups`, new; `open-items`, four paragraphs added). The changed elements of one action, `idea.intent`. Ten rules: the four `routing.*` rules of `framework.md` made final, and `routing.feedback`, `routing.primary-idea-first`, `routing.close-with-a-trace`, `routing.follow-up-outcomes`, `routing.focus` and the held `routing.focus-reminder`. One new information item, `follow-ups` (the project's follow-up list), and the idea ledger's disposition entry with its trace table. One fact, `follow-ups.open`. Two commands, the helpers `follow-up` and `session-label`. The adapter list. No item of `framework.md`, `drafts/execute.md` or `drafts/review.md` is edited: each change to them is a held item `H-R<n>` in the mapping, with its exact text.

**The focus rules, for the live check (design D7).** The text a session needs in its instruction file is the Statement of each rule marked `Applies: always` below (`routing.owner-messages`, `routing.feedback`, `routing.working-mode`, `routing.target`, `routing.entry-action`, `routing.primary-idea-first`, `routing.focus`), the Definition of `session-label`, and the status line of `routing.focus-reminder`.

# Preamble

## follow-ups · Follow-ups

**Status:**
draft

**Summary:**
Anything noticed that belongs to another target is noted as a follow-up: one small file in the project's follow-up list, written through `osgk follow-up`, confirmed by the owner, and shown to its destination at the start of that target's next action.

**Statement:**
**What a follow-up is.** A follow-up is something noticed during work that belongs to another target. Each follow-up has one primary target, the target that receives it: an existing idea, an existing change, or a new idea with a working name. Each follow-up is one file in the project's follow-up list (information `follow-ups`). It has a one-line summary, where it came from, its primary target, a status and an analysis note. The primary target is also called its destination. An open follow-up whose primary target is a new idea not yet created is a proposed idea. Noting a follow-up switches no target, runs no other action and adds nothing to this target's scope.

**Choose the primary target.** Before you add a follow-up, decide its primary target, and never leave it undecided. Check the existing ideas and changes (each idea's summary, fact `idea.summary`) and the proposed ideas (`osgk follow-up list --new-idea`). If one of them already covers the item, that one is the primary target. For a proposed idea, name it by its working name (`new idea: <its working name>`), so that the item joins it. If none does, the primary target is a new idea, unless the item belongs to another repository ("Another repository"). The owner confirms the choice when asked about the follow-up ("Asking" and "A new idea"). Other targets the item touches are its related targets: they are context only, and they do not receive it.

**Write it at the time.** Add the follow-up when you notice the item, with `osgk follow-up add`, and write its analysis note yourself, from what you saw, so that whoever reads it at its destination sees at once why it matters, what the owner wanted and what the evidence shows. A follow-up for an existing target and a proposed idea use the same note, with nine headings (information `follow-ups`, its template):

- the primary target: whether it is a new idea, an existing idea or an existing change, its name, and in one line why it is this target and not one of the related targets;
- why it matters: to the target it is for, or, for a new idea, what the idea would achieve, for whom, and why no existing idea or change covers it;
- the owner's intent: what the owner was trying to do when the item came up, in the owner's words when the owner raised it;
- what happened;
- the evidence, as links to a commit, file or entry and never as copies, each with one line on what it shows and why it is relevant;
- related targets, for context only: the other existing ideas and changes and the proposed ideas that it touches, and how;
- the likely cause;
- a possible fix, or, for a new idea, its outline;
- what you did not check.

Write "not applicable" under a heading that does not fit, such as the likely cause of a new idea that fixes no defect. The helper writes the file, and the route this action leaves by commits it.

**The owner raised it.** When the owner's message contains the item, or the owner has told this session to note such items for that target, add the follow-up with the owner's words. It is `open` at once. Tell the owner in one sentence, "Noted for X: …", and carry on. If the owner names another target, run `osgk follow-up point` to it with their words. If the owner answers "drop", run `osgk follow-up drop` with their words. If the owner answers "now", do as "Start now" says. An instruction to note such items holds for this session and for the target the owner named. It is not stored.

**You raised it.** When the item comes from your own work, or from a review finding that belongs to another target, add the follow-up without the owner's words. It is `unconfirmed`, and its destination does not see it yet.

**Asking.** At this action's next stop, ask about every unconfirmed follow-up in one list with one question: "May I note these for X?" Name each one's primary target, and whether it is a new idea, so that the owner's yes confirms it. Ask at once only when the item cannot wait. For a yes, run `osgk follow-up point` with the destination, which makes the follow-up `open`. For a no, run `osgk follow-up drop` with the owner's words.

**A new idea.** When you write a follow-up for a new idea, get the owner's yes that it is for a new idea, whoever raised the item. Unless the owner's message already asks for a new idea, add the follow-up as `unconfirmed` and ask in the same reply: "This looks like a new idea, <working name>. May I note it for that?" When the item joins an existing proposed idea, ask instead: "This joins the proposed idea <working name>. May I note it for that?" Once confirmed, it is `open`, and it is a proposed idea. It waits in the list until planning finds it aligned with the work (`routing.follow-up-outcomes`, "Proposed ideas").

**Start now.** Ask "start now?" only when waiting would cost work, as when ideas are to be merged into one sequence. When the owner answers "now", that is a request to work on the follow-up's target now. Start a planner session for that target in one step: fresh from the follow-up's note, or as a branch of this session when the conversation itself is needed (`sessions.from-a-follow-up`). This session keeps its own target.

**No owner present.** A session with no owner to ask, such as an executor, adds each follow-up as `unconfirmed`. The owner is asked about it at the next stop where they are present.

**Workers.** A worker does not run the helper and never reads follow-ups. It puts each item in its return: the one-line summary, the primary target it suggests and the analysis note under the same nine headings. It cannot see the list, so it writes "not checked" under "Related targets" and, for a new idea, for why no existing idea or change covers it. The action that receives the return decides the primary target, as "Choose the primary target" says, completes those headings and adds the follow-ups, as `unconfirmed`. The action that launches a worker tells it what it needs to know from the follow-ups. An isolated `review.planning` passes its worker the aligned proposed ideas, with their analysis notes (`routing.follow-up-outcomes`, "Proposed ideas").

**At the destination.** Each action on an idea or a change starts with the open follow-ups for its target and treats each one as input to verify (preamble `open-items`).

**During execution.** While a change is being executed, the orchestrator (the session that runs `change.execute`) checks for a new follow-up for the change at each task boundary: before it hands out the first unit, and each time it has verified the units in hand. Step `plan-executable` of `change.execute` says which follow-ups are new. When there is one, it finishes the unit in hand and takes the blocked route to `review.dispose`. `review.dispose` decides what the follow-up touches. The orchestrator does not judge it.

**Outside GOVERNED.** Work in DIRECT, OPERATE or READ-ONLY runs no action, so no route can commit a follow-up. Offer the item to the owner, and say that it is lost as project context unless it is recorded. With the owner's yes, enter the `idea.intent` of the idea the item belongs to, or create that idea through "approve and leave for now". That action adds the follow-up for the idea, as `open`, with the session and the mode in which the item was noticed, and its route commits it.

**In OPERATE.** When the operation you are running is itself the project's way of capturing such items, follow that operation's own procedure (`routing.working-mode`, "OPERATE"). A defect or an enhancement noticed in the capability being operated belongs to the project that owns the capability, as a new or an existing idea. Offer it to the owner as "Outside GOVERNED" says.

**Another repository.** An item that belongs to another repository, such as a defect of the Governance Kit noticed in a project (`routing.target`, "The repository"), is never a file in this project's list. Instead:

1. When you notice the item, ask the owner whether to raise it in that repository.
2. On a yes, remove sensitive detail from the analysis note.
3. Start a planner session in a checkout on this host that is verified to be the other repository (a qualified checkout), with the note. It enters that repository's own `idea.intent`, and nothing returns here (`sessions.another-repository`). Until the Governance Kit runs these actions, that session uses its Improvement Capture workflow (`osgk-improvement-capture`).
4. If there is no such checkout, give the owner the note, with the sensitive detail removed, to take there by hand (a sanitized manual handoff).

**Excluded work.** Useful work the current target leaves out (optional, deferred or unrelated) is noted as a follow-up. An observation or finding never adds itself to the active scope, and it becomes an idea only through `idea.intent` and the owner's approval there.

**Common purpose.** When several ideas or changes share one larger purpose, recommend one idea with a sequence in their place, and name the cost: one trace table for each idea absorbed (`routing.close-with-a-trace`). The merge takes in ideas only. An active change stays under the idea its origin entry names. On the owner's yes, go in this order:

1. **Where the sequence lives.** Choose the idea that will hold the sequence and say which. If it is the idea being worked on, the work proceeds there. If not, add a follow-up for that idea, saying that this idea and the named others are to be merged into it. The owner's yes to the recommendation makes it `open`. Then ask at once to switch, because waiting costs work. If the idea being worked on has nothing committed yet, add no follow-up: enter that idea's action with what you and the owner said about the merge (`routing.primary-idea-first`).
2. **That idea's action merges.** It starts with that follow-up among its open items, or with what you and the owner said when none was added. It adds one follow-up for each other idea to be merged, merges their content and creates the sequence.
3. **The other ideas close.** Each is closed as absorbed, with its trace table, by that idea's own action (`routing.close-with-a-trace`). Move the content first and close each idea after. An idea closed before its content has moved cannot fill its trace table.

**Cleanup.** A follow-up whose destination will never be worked on is listed for the owner at three cleanup moments only (`routing.follow-up-outcomes`, "Cleanup").

**Before a close.** Do not archive a change or close an idea while a follow-up it raised is `unconfirmed` (`routing.follow-up-outcomes`, "The closing rule").

**In every action.** Any action may add or change a follow-up, when there is something to note or to settle. The helper writes the file, and the route the action leaves by commits it to the `ideas` branch, even though the action's Records do not name it. If an action ends without a route's commit, its follow-ups stay uncommitted: the next action reports them as a finding (`routing.focus`, "Governed commits"), and the owner decides what to do with them.

**What carries it.** This rule reads and writes through command `follow-up` and fact `idea.summary`; its writes are the record template's and the route's.

**Kit source:**
Owner, 2026-11-15 (roadmap source direction, "Follow-ups"; the change's confirmed meaning, outcome 2), as the owner changed it on 2026-11-16: by Change Review correction CR-R2 (the change's design D9, of which items 7 to 9 stand) and then after Change Review round 3 (design D10, items 1 to 6, 8 and 11; the owner's comments and questions are Parts A and C of the change's `evidence/2026-11-16-cr3-owner-comments-packet.md`). The note's headings are the owner's answers after Change Review round 4 (design D11). The primary target and the proposed ideas are the owner's direction after the review of D11 (design D12). Like the blocker entry of the default blocked route, the record is stated once here and is listed in no action's Records (mapping, held item H-R13). Two paragraphs that made a rule every session carries agree with design D10 inside an action were removed at adoption, because `routing.primary-idea-first` and `routing.feedback` now say it themselves (mapping, "Reconciling sentences"); the last two sentences of "During execution" stay, as the rule for a follow-up. The common-purpose paragraph is pasted with every action and is not in the instruction file; moving an active change under a new sequence is not designed (mapping, held item H-X2 and open question O12). Item A4 of `docs/cutover-adapter.md` describes the route elsewhere path ("Common purpose", step 1). How a session is started in another repository is roadmap item A6b's (mapping, held item H-A6b-8). `evidence/2026-11-15-simplest-design-review.md` Q1. Held rows: `drafts/routing.mapping.md`, "Rows by draft item". v1 text it replaces in part: `.openspec-kit/standards/change-boundaries.md#Choose the minimum sufficient result`, `.openspec-kit/standards/roadmaps.md#Define bounded items`, `.agents/skills/osgk-improvement-capture/SKILL.md`.

## open-items · Open items addressed to this action

**Status:**
draft

**Summary:**
The open follow-ups for this target, shown at the start of each action and treated as input to verify.

**Statement:**
**Follow-ups for this target.** The open items also hold the open follow-ups for the action's target (fact `follow-ups.open`): each with its id, its one-line summary, where it came from and its analysis note. The command pastes them at the start of every action on the idea or the change, under a heading of their own, separate from the review lines that `review.dispose` routed here. A follow-up that is `unconfirmed` is not shown. The three workers (`research.execute`, `execute.worker`, `review.worker`) are shown none: the action that launches a worker tells it what it needs to know from them.

**What to do with one.** Treat a follow-up for this target as input to verify, not as a finding to apply. Take it up within this action's own procedure and approval: check its analysis note and its evidence as claims, and write no copy of them, because the follow-up's file stays the record. A change to the objective, the sequence or the plan is developed and approved here. Then settle it with the helper:

- run `osgk follow-up done` with what took it, when this action has carried it out; at `change.propose`, when the change's proposal and design take it; or at `change.write`, when the change's plan takes it;
- run `osgk follow-up drop` with the owner's words, when the owner agrees that it is not needed;
- or leave it `open` and say so. It is shown again at the target's next action.

**During execution.** `change.execute` does not take up a follow-up for its change. A new one goes to `review.dispose` by the blocked route (preamble `follow-ups`, "During execution"). `review.dispose` verifies it as it verifies a finding. When a follow-up changes the plan, the plan is corrected before execution resumes, and the action that makes the correction runs `done`. One that concerns only the delivery stays `open` for `review.delivery`, and execution resumes. `review.delivery` verifies it with the delivery: when the delivery carried it out, run `osgk follow-up done`, naming the change and the delivery commit. One the delivery did not carry out stays `open` for the acceptance stop.

**Before a close.** A change is not archived while a follow-up for it is `open`. An idea settles every open follow-up for it when a change is proposed from it, except one that belongs to a later item of its sequence or to the sequence itself, and before it closes (`routing.follow-up-outcomes`, "The closing rule", "An idea that becomes a change" and "Closing an idea").

**Kit source:**
Owner revision, 2026-11-15 (confirmed meaning, outcome 4), as the owner changed it on 2026-11-16 after Change Review round 3 (the change's design D10, items 4 and 5): a target's actions start with the follow-ups that are for it. Changed by the owner's answers after Change Review round 4 (design D11): the evidence is checked and not copied (for-owner Q13); an idea's follow-ups are settled when a change is proposed from it (Q12); `review.delivery` marks a delivered follow-up done (round 4 Review Finding 2). Changed by design D12: at `change.propose` the proposal and design take a follow-up, and at `change.write` the plan does (the review of D11, Review Findings 1 and 4). The adopted topic is `framework.md` `open-items`; held item H-R2 of the mapping gives the exact text A4b adds to it.

# Actions

Only the elements of `idea.intent` that change. Every other element of the adopted card stands. Held item H-R1 of the mapping gives each change as exact text against `framework.md`.

## idea.intent · Define the objective

**Procedure:**
1. observe `read-context` · the step's text gains: "Read also the proposed ideas (`osgk follow-up list --new-idea`), and compare each with what the owner says they want to work on. Bring forward only those that align with it, connect to it or overlap it, and say how. Leave the others unmentioned (`routing.follow-up-outcomes`, 'Proposed ideas')."
   - Ref: adds helpers `follow-up`
3. review `review-objective` · the step's text gains, after "unique among existing ideas and related targets;": "every overlap with a proposed idea brought forward stated, with how it is managed;"
4. judge `approve-and-pursue-now` · the step's text gains: "The owner may approve the entry and leave the idea at its intent for now: the entry is written and committed exactly as for pursuing it, and the action ends there. For an idea that already has committed records, the two escapes close it: route elsewhere, when another idea takes or replaces its content, and withdraw. Either needs the trace table of `routing.close-with-a-trace`, shown here with every cell filled, and every open follow-up for the idea settled. With its question the stop lists the unconfirmed follow-ups this idea raised, as one list with one question, and the proposed ideas brought forward: those this idea would take and, for each other one that overlaps it, how the overlap is managed. A stop that closes the idea also lists the orphaned follow-ups, each with a recommendation (`routing.follow-up-outcomes`, 'At a stop', 'Proposed ideas', 'Closing an idea' and 'Cleanup')."
   - Options: approve and pursue now / approve and leave for now / revise / route elsewhere / withdraw
   - Ref: adds rules `routing.close-with-a-trace`, `routing.follow-up-outcomes`
   - Ask: adds "or approve it and leave the idea at its intent for now", and at the end "; and answer the follow-ups listed"
5. act `write-intent` · the step's text gains: "Then point at this idea each proposed idea that the owner said it takes (`osgk follow-up point <id> idea <slug>`)."
   - Ref: adds helpers `follow-up`

**Routes:**
- **left for now** → left at its intent
  - Kind: end
  - Decided by:
    - `approve-and-pursue-now` → approve and leave for now
    - `write-intent`
- **route elsewhere** → governance.routing
  - Kind: re-route
  - Decided by:
    - `approve-and-pursue-now` → route elsewhere
  - Information:
    - writes `idea-ledger`: disposition entry (absorbed: the target and the commit that took the content; superseded: the target and the commit of the work that overtook it), with the trace table and its "Other open items", when the idea has committed records and the table is complete; nothing when nothing was written or the content has not moved yet
- **withdraw** → withdrawn
  - Kind: end
  - Decided by:
    - `approve-and-pursue-now` → withdraw
  - Information:
    - writes `idea-ledger`: disposition entry (withdrawn: why, and what was learned), with the trace table and its "Other open items", when the idea has committed records; nothing when nothing was written

**Notes:**
"Approve and leave for now" is a route that ends after the commit (owner, 2026-11-15). It commits what pursue now commits, the intent and any supplied report, and writes no parked state, no disposition and no resume entry: the idea's state stays derived from its records, and the owner returns to it through the routing layer when they choose (owner, 2026-10-27, unchanged in substance). The two escapes are the adopted ones. Before anything is written they record nothing, as adopted. For an idea with committed records they are how the idea is closed, and the route's command commits the disposition entry once the trace table is complete (`routing.close-with-a-trace`). A route elsewhere that writes the disposition has nothing left to route, because the other target already holds the content: routing reports the close, names that target and the commit, and enters no action (Adapter A4). The adopted Notes sentence "Abandoning an idea before anything is written needs no route" stands.
A proposed idea is pointed at this idea once its intent is written, on the owner's yes at the stop, and from then on it is among the idea's open items (owner, 2026-11-16, design D10 of change `design-routing-follow-ups-and-focus`). Nothing is written for it in this idea's ledger. If the owner declines the intent, nothing is created and the follow-up stays a proposed idea. The comparison with the proposed ideas, which brings forward only those that align with what the owner wants to work on, is the owner's direction of 2026-11-16 (designs D11 and D12). An item offered outside GOVERNED enters here on the owner's yes (preamble `follow-ups`, "Outside GOVERNED"): the action adds it as an open follow-up for this idea, and its ordinary route commits it.

# Rules

## routing.owner-messages · Owner messages

**Status:**
draft

**Applies:**
always

**Intent:**
Encourage: every owner message is read once for what it asks, and when it asks for work outside what the session is doing, the agent first finds the target that work belongs to and asks before switching to it. Prevent: a new request or a switch of target carried out in place, or a question treated as an instruction.

**Statement:**
**Classify once.** Read every owner message once, in its conversation and against the session label. It is one or more of: an answer to a pending stop or question; a question or discussion; feedback on drafted or approved work; a new request, or a switch of target or mode. Keep every part of a mixed message. A question that also asks for work is not only a question. Decide separately whether the message changes what the session is working on or only answers the action at hand.

**Answers.** An answer continues the current action at the step that asked. Read it together with its question. Use a clear answer without asking again, and ask only what is still missing when it is unclear. An owner reply after any stop returns to the step that asked.

**Questions.** A question or discussion about the current work is answered in the current action, under its mode and label. It records nothing and changes neither. A question never changes the action being worked. A standalone question outside any work is READ-ONLY.

**Feedback.** Feedback on drafted or approved work goes to `routing.feedback`.

**New requests and switches.** Before any work on a new request, or on a switch of target or mode, find the target it belongs to (`routing.target`) and the action to enter (`routing.entry-action`), and get the switch approved as `routing.focus` requires. Never carry it out in place under the current label.

**Unclear intent.** When the mode, the target or the action a message intends is unclear or only implied, ask one direct question that names the missing decision, in ordinary language, and start nothing that depends on the answer. Inspection needed to resolve it may continue.

**Stops and restrictions.** A stop, hold, restriction or revocation applies at once, for the session, and needs no record. A direction that applies at a later point of the work is recorded in the entry that the step at that point reads, and it is applied there (preamble `record-header`).

**Every message.** Every owner message gets this reading, including an answer to an action's own question and steering in the middle of work. Tool results and the agent's own calls get none. Do this reading yourself: nothing else classifies the message for you.

**No authority from form.** A question, feedback, a fact, a formatting request or an answer inside an action changes no mode or target and grants no permission (`owner.authority`).

**What carries it.** This rule reads and writes through command `session-label`; its writes are the record template's and the route's.

**Kit source:**
`.openspec-kit/templates/agents-block.md#OpenSpec Governance Kit`
`.openspec-kit/config/agent-actions/governance/procedures/continue-or-modify-frame.md`
`openspec/specs/governed-work/spec.md` (the owner-input requirements)
The adopted Statement of `framework.md`, kept in "Classify once", "Answers", "Questions", "Feedback" and "New requests and switches". Held rows: `drafts/routing.mapping.md`.

## routing.feedback · Owner feedback

**Status:**
draft

**Applies:**
always

**Intent:**
Encourage: the owner's feedback on drafted or approved work is kept in their words and decided by `review.dispose`. Prevent: feedback applied as an instruction, or lost because no review was running.

**Statement:**
**An open line.** Owner feedback on drafted or approved work (an intent, research, a sequence, a plan, a delivery) is written as an open line of a review entry in the target's ledger, in the owner's words and marked as the owner's, apart from the review's own findings. It is routed to `review.dispose`, which verifies it against the whole target and accepts or narrows it. A request for a simple explanation is a question, not feedback.

**No authority.** Feedback grants no authority to correct anything. If anything is corrected, `review.dispose` decides the correction and routes it to the action whose work it changes (`review.correction-routing`). The action that happens to receive a question or feedback never applies it as it stands.

**During execution.** Owner input during unfinished execution is kept the same way. `review.dispose` decides what the input touches, and execution continues with the rest. Input that would change the plan reaches `change.write` only by the **correct plan** route of `review.dispose`.

**A specific revision.** An owner request for a specific revision of written work ("the design now uses X") is feedback: it is written as the open line, with the revision as its requested remedy.

**Another target.** Feedback about a target other than the one being worked on is noted as a follow-up for that target, and the owner is told. Only a request to work on that target now is a switch (`routing.owner-messages`, "New requests and switches").

**Reopening a decision.** A recorded decision is reopened when its evidence or its recorded trigger changes, as owner feedback or a finding against the entry that holds it, not because time has passed.

**What carries it.** This rule's writes are the record template's and the route's.

**Kit source:**
`.openspec-kit/standards/review-and-response.md#Enter the owning review`
`openspec/specs/governed-work/spec.md#Requirement: Reviewed-target input enters Stage 2 while explanations may stay read-only`
`openspec/specs/change-execution/spec.md#Requirement: Unfinished-delivery feedback is preserved and routed by its effect`
New item: the `feedback.routing` that `framework.md`'s `routing.owner-messages` and `review.dispose` name. Held rows: `drafts/routing.mapping.md`.

## routing.working-mode · Working mode

**Status:**
draft

**Applies:**
always

**Intent:**
Encourage: project-changing work runs in GOVERNED unless the owner chose DIRECT knowingly, an established capability is used in OPERATE for its accepted purpose, questions and inspection stay READ-ONLY, and each mode keeps to what it allows. Prevent: DIRECT inferred from urgency or size, an operation that changes the capability it uses, or a write in a session that is READ-ONLY.

**Statement:**
**Protected meaning.** Project capabilities are what the project enables users to do. Protected project meaning is the agreed requirements, behaviour, architecture, policies and workflow rules that define or govern them. A substantive change to it is project-changing work even when made only in documentation.

**Four modes.** GOVERNED develops or changes project capabilities or protected project meaning through the actions, on one target. OPERATE uses an established capability for its accepted purpose; changing its behaviour or contract is project-changing work. DIRECT develops or changes capabilities or protected meaning outside the actions. READ-ONLY is standalone information or inspection, with no mutation and no operational effect, outside work already under way in another mode. Only GOVERNED has a target.

**Recommend GOVERNED.** For project-changing work recommend GOVERNED unless the owner explicitly asks for DIRECT for that work. Never infer DIRECT from urgency, small scope or "just fix it". When the intent is unclear, recommend GOVERNED and clarify the work or the target; do not offer DIRECT unprompted. Once the owner has chosen DIRECT, do not repeat the recommendation.

**DIRECT.** DIRECT needs the owner's informed yes to an exact scope. Take these steps in this order:

1. Say the scope back. Before any tool call that writes, the label write included, tell the owner what will change, where, what is left out, and what working outside the actions means for the project. Do this also when the owner's message already gives the scope and the yes.
2. If the owner has already said yes to exactly that scope, go on without waiting. If not, stop and wait for the yes.
3. Write the label with the scope in the owner's words, and only then make the first edit.

Work on the default branch or in a checkout the owner names, never in a governed change's worktree or on its branch. Work that grows past the approved scope pauses: recommend GOVERNED, and continue only on a new decision.

**OPERATE.** The mode authorizes no operation by itself. The operation named in the label and its scope need the owner's direction or approval, and the operation follows its own procedures, permissions and safety rules.

**READ-ONLY.** Answer or inspect. Write nothing in the repository and cause no operational effect.

**Questions keep the mode.** A question related to work under way is answered in that work's mode. Do not switch to READ-ONLY to explain, and do not treat an explanation as a change of mode.

**Safeguards remain.** In every mode the placement, overlap, security, publication and artifact-owner safeguards still apply, and an earlier request authorizes no unrelated later edit.

**What carries it.** This rule reads and writes through command `session-label`.

**Kit source:**
`.openspec-kit/templates/agents-block.md#Working mode`
`.openspec-kit/templates/agents-block.md#Working mode guidance`
`.openspec-kit/templates/agents-block.md#OPERATE working mode`
`.openspec-kit/templates/agents-block.md#DIRECT working mode`
`.openspec-kit/templates/agents-block.md#READ-ONLY working mode`
The adopted Statement of `framework.md`, kept in "Recommend GOVERNED" and "DIRECT". Held rows: `drafts/routing.mapping.md`.

## routing.target · Target

**Status:**
draft

**Applies:**
always

**Intent:**
Encourage: the agent works on the target the owner means, says which it is, and finds an existing target before creating one. Prevent: a target taken from the branch, a duplicate target, or strategy written into a change.

**Statement:**
**From the owner's direction.** Identify the target, its kind and the repository it belongs to from the owner's direction. Branch and repository state can help read a reference such as "the current change"; they never establish intent or permission.

**Target kinds.** A target is an idea or a change, new or existing.

**One target.** Each action works on exactly one target. A change belongs to one idea, as its single change or as one item of its sequence. Several changes may be active when their outcomes do not conflict.

**Resolving a reference.** A named target is used. Otherwise take it from the conversation, or from the repository when only one candidate exists. When it is still ambiguous, ask: list the few most recently changed candidates, each with its name, its status and when it last changed, and recommend one. Always say which target is being used and how to choose another.

**Evidence on demand.** Read the project inventory and the ideas' summaries (facts `project.inventory`, `idea.summary`) when evidence is needed to identify a target or tell candidates apart, not for every message or every named target. Facts are evidence, never permission.

**Existing target first.** When the intent matches or closely relates to an existing idea or change, suggest working on that target and the route to it, and never write a competing one. A name that already exists is continued or renamed on the owner's choice. When a request touches several ideas at once, follow `routing.primary-idea-first`.

**Overlapping targets.** When the target overlaps another active idea or change, in outcome, the files it writes, decisions, proof or dependencies, say so before entering. The owner sequences, combines or separates them (`planning.unique-meaning`), and what belongs to the other target is a follow-up.

**Before creating a target.** Before you create anything for a new idea or change, check afresh, without writing, that no target already has its name (helper `target-creation-check`). An exact collision, active or archived, stops creation until the owner decides to reuse or rename. A related target with a different name is reported for the owner's judgment. Do not run this check for work on an existing target, and a clear result grants nothing else.

**The repository.** Decide which repository owns the target before naming a path or writing: the project's own, or the Governance Kit's for the kit's own behaviour. When ownership or the kit repository's identity cannot be resolved, stop, give the owner the item with sensitive detail removed to take there by hand (a sanitized manual handoff), and do not record it in this repository instead. A target found in the wrong repository is corrected by moving it, with an approval for that move, never by a second copy.

**Strategy.** Strategy (priorities, order, dependencies across changes) goes to an idea with a sequence, never into a change. A strategic request made during other work is a follow-up or a switch, and it leaves the current target as it is.

**What carries it.** This rule reads and writes through command `target-creation-check`.

**Kit source:**
`.openspec-kit/templates/agents-block.md#Target`
`.openspec-kit/standards/improvement-proposals.md#Choose the repository before capture`
`.openspec-kit/standards/roadmaps.md#Develop strategy separately`
`.openspec-kit/standards/roadmaps.md#Decide whether a review response changes the roadmap`
`.openspec-kit/standards/operations-and-handoffs.md#Check duplication before creating a target`
The intro of each generated `openspec-*` skill (which change a request targets)
The adopted Statement of `framework.md`, kept in "From the owner's direction", "Existing target first" and "Strategy". Held rows: `drafts/routing.mapping.md`.

## routing.entry-action · Entry action

**Status:**
draft

**Applies:**
always

**Intent:**
Encourage: on the owner's direction, work enters the latest admitted action and continues where it stands; "latest" means the action furthest along the target's workflow that its records admit now. Prevent: work started by repository state or by the agent's own choice, an action chosen because it was the one run most recently, or an action restarted because its name was recorded at entry.

**Statement:**
**Latest admitted action.** Enter the latest admitted action of the target's workflow: the action furthest along the workflow that the target's records allow to start now, not the action run most recently. Enter another admitted action only when the owner asks. Choose the action from what the owner wants to do with the target (`docs/cutover-adapter.md`, A2). When several items of a sequence are admitted, offer the earliest and let the owner pick another. A closed idea admits nothing: new work is a new idea, and an idea that became a change is routed as that change.

**Say it before starting.** State the action about to be entered and its scope, and wait for the owner, unless their request named that action and target.

**Entry is not progress.** The action a session entered by is where it started, not where the work is. Continuing work resumes the current step, and a route moves the work to its next action without new owner direction and without confirming anything again. The action command rewrites the label's action at each admission. A later action need not be the one entered.

**Unclear position.** When the current position is unclear, rebuild it from the target's records, the predecessor's result and the owner's current direction, never from the entry alone. Stop the affected work if it cannot be resolved safely.

**The action checks admission.** Choosing an action admits nothing and authorizes no effect. The action command checks admission from the records, and the action keeps its own prerequisites, approvals and stops. Routing does not repeat those checks. Routing itself is done again only when the action exposes a contradiction. There is no entry without an action: standalone discussion is READ-ONLY.

**Wrong action for the state.** A request for an action the target's records do not admit goes to the action they do admit: incomplete planning to its planning action, unfinished execution to `change.execute`, a completed delivery to `review.delivery`. It creates no competing state.

**Not owner entries.** `review.dispose`, the three workers (`research.execute`, `execute.worker`, `review.worker`) and a correction's re-entry of `change.write` are reached only by a route. An owner request to correct written work is feedback (`routing.feedback`).

**Owner-requested review.** The owner may ask for a review of an eligible sequence, complete plan or completed delivery at any time, whether or not a change caused it. It runs the same review action under the same rules, and the request grants authority to review only.

**Direction that is also an approval.** An owner direction that names an action is also the answer to the stop that guards it when it covers exactly what that stop presents (preamble `record-header`). Asking to execute a reviewed plan that is held as "plan only" is the owner's word to start it. `review.planning` is entered again, and the review entry that it commits records the owner's words as its authority. When the plan is unchanged since it passed, repeat no check: the recorded results of the review steps stand, and the last step answers execute now.

**Separate requests.** A separately requested strategy correction or independent outcome enters its own target. It is never forced into the current one, and the current target's plan is corrected only for what the request actually changes in it.

**Nothing starts itself.** Feedback grants no correction authority, and repository state alone never starts work. An action is never entered because the agent selected it. A conversation that creates no target records nothing.

**What carries it.** This rule reads and writes through command `session-label` and command `admission`.

**Kit source:**
`.openspec-kit/templates/agents-block.md#Authorized entry`
`.openspec-kit/templates/agents-block.md#Entry routes`
`.openspec-kit/standards/review-and-response.md#Enter the owning review`
`.openspec-kit/templates/agents-block.md#GOVERNED working mode`
`docs/routing-table-draft.md` (the owner's entry list of 2026-10-21 and 2026-10-22: the latest admitted action, the earliest admitted item, closed ideas, and confirmation before work; its admission evidence is the helper `admission`'s, not this rule's)
The adopted Statement of `framework.md`, kept in "Latest admitted action" and "Nothing starts itself". Held rows: `drafts/routing.mapping.md`.

## routing.primary-idea-first · Primary idea first

**Status:**
draft

**Applies:**
always

**Intent:**
Encourage: a request that touches several ideas is worked in one of them, which the agent names, and what the request means for each other idea is noted as a follow-up for that idea. Prevent: one action writing into several ideas, or content taken from another idea while that idea is left unchanged.

**Statement:**
**Reading related ideas.** Read every idea's summary and each sequence's item status (facts `idea.summary`, `sequence.item-status`) and the active changes. Open in full only what plausibly overlaps, and leave the rest unread and unchanged. Judge each as overlapping, related but separate, or unrelated, and record the candidates compared and the reason for each judgment in the action's review entry. Store nothing about the relationships anywhere else.

**Primary idea first.** When a request touches several ideas, pick the primary: for a merge, the idea that keeps the content; for anything that creates a new idea, the new one. Say which it is and why, and enter its ordinary action.

**The other sides.** Each other side is a follow-up for the idea it affects: what that idea gains, loses or is closed for, with the evidence. Note each one as any follow-up is noted (preamble `follow-ups`). The affected idea's own action starts with the follow-up, verifies it and settles it under its own approval (preamble `open-items`).

**Using another idea's substance.** Content taken from another idea is named in the approval of the action that takes it. The idea it came from never stays as it was: a follow-up addressed to it says what was taken, and that idea is rewritten to what remains or closed with a trace (`routing.close-with-a-trace`). Evidence is reused by link, not copied.

**Unclear primary.** When more than one idea could own the request, or the overlap is unclear or split between ideas, stop for the owner with the candidates compared, the reasons and one recommendation, and write nothing.

**Outside a sequence.** Work that an existing sequence covers, or that contributes to its objective, is entered as that sequence's item. It is treated as standalone only on the owner's explicit decision, made after they have seen the relationship, order, dependencies, overlap and risks. The decision is recorded in the change's origin entry and changes nothing else.

**What carries it.** This rule's writes are the record template's and the route's.

**Kit source:**
Owner revision, 2026-11-15 (confirmed meaning, outcome 5: no separate related-ideas action). It departs from the published roadmap text of A6a ("one small planner action"); the mapping records the departure.
`.openspec-kit/standards/improvement-proposals.md#Inspect relevant proposals and roadmaps`
`.openspec-kit/standards/improvement-proposals.md#Disposition packets used in planning`
`.agents/skills/osgk-change-initiate/SKILL.md#Qualify the roadmap relationship`
Held rows: `drafts/routing.mapping.md`.

## routing.close-with-a-trace · Closing an idea: close with a trace

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: an idea is closed only when every part of it is shown to live somewhere or to be dropped with the owner's approval. Prevent: content lost because the idea that held it was absorbed, withdrawn or superseded.

**Statement:**
**What closing is.** An idea is closed by a disposition entry in its ledger: absorbed (another idea or a change deliberately took its content), withdrawn (the owner dropped it for its own reasons), or superseded (other work overtook it: that work covered its content after the fact, or made it no longer matter). The idea's own action writes it when the owner chooses **withdraw** or **route elsewhere** at its approval stop (`idea.intent`, `change.propose`). These two options are called the escapes. The route's command commits it.

**Primary first, then close.** The trace table (next paragraph) can be filled only after the target that takes the content has committed it. So the content moves first, in the primary idea's own action, and the closing comes to this idea as a follow-up for it. This idea's own action shows that follow-up at its start and carries out the close (preamble `open-items`). Once the primary's route has committed the content, offer this idea's action as the next step. A **route elsewhere** taken before the content has moved writes no disposition. One taken afterwards writes it and ends there: nothing is left to route, so no other action is entered.

**The trace table.** Closing needs a filled trace table in that entry. The table has one row for every part of the idea. The parts are the headings of the idea's templates:

- for the intent and the research: the objective, the boundaries, each done item, each measure of success, each open question, the evidence at hand and each research report;
- for a sequence: its objective, its evidence and constraints, the simpler alternative considered, each item, its decisions and rejected paths, and its revision triggers.

A part the idea does not have gets no row. An idea without a sequence has no sequence rows, and evidence at hand that reads "none" has no row. The sequence's "Owner approval" heading gets no row either: it records an approval, which stays in the idea's history, and holds no content to move.

Against each row, write where the part now lives, as a target and a commit, or "dropped, owner approved".

**Empty cells.** Any empty cell keeps the idea open: the closing route is not taken. "Dropped, owner approved" is written only for a part the owner approved dropping at this stop, where the whole table is shown.

**Other open items.** Settle every other open item of the idea before it closes, and record each one in the "Other open items" of the disposition entry:

- each open follow-up for the idea: `done`, `drop` with the owner's words, or `point` to the idea or change that took the content (`routing.follow-up-outcomes`, "Closing an idea");
- each unconfirmed follow-up the idea raised: confirmed or dropped by the owner (`routing.follow-up-outcomes`, "The closing rule");
- each open review line: added as a follow-up for the target it now belongs to, or dropped with the owner's words.

This holds for every closing outcome. An idea that becomes a change, or whose sequence is realized, needs no trace, because the change or the delivered sequence carries its content. Its open items are still settled at the stop that closes it, and an idea that becomes a change points none at that change (`routing.follow-up-outcomes`, "An idea that becomes a change").

**Fully used.** An idea whose whole content another target took is closed this way, as absorbed. An idea used in part stays open and is rewritten to what remains.

- The trace table, as the disposition template carries it:

  ```markdown
  ## Trace
  One row per part of the idea, from the headings of its intent, its research and its sequence. A part the idea does not have gets no row. No cell is left empty.

  | Part | Where it now lives |
  |---|---|
  | Objective | <target> @ <commit>, or "dropped, owner approved" |
  | Boundaries | |
  | Done 1: <claim> | |
  | Success 1: <measure> | |
  | Question 1: <question> | |
  | Evidence at hand | |
  | Research report <n>: <title> | |
  | Sequence objective | |
  | Sequence evidence and constraints | |
  | Simpler alternative considered | |
  | Item <n>: <short name> | |
  | Sequence decisions and rejected paths | |
  | Revision triggers | |

  ## Other open items
  Each open follow-up for this idea, by its id: done (what took it), pointed (the idea or change it is now for), or dropped with the owner's words. Each unconfirmed follow-up this idea raised, by its id: confirmed (the target it is for) or dropped with the owner's words. Each open review line: the id of the follow-up it became, or dropped with the owner's words. "none" when there are none. Required for every closing outcome.
  ```

**What carries it.** This rule's writes are the record template's and the route's.

**Kit source:**
Owner revision, 2026-11-15 (confirmed meaning, outcome 5, *close with a trace*); "Primary first, then close" and "Other open items" as the owner changed them on 2026-11-16 after Change Review round 3 (the change's design D10, item 4); `evidence/2026-11-15-simplest-design-review.md` Q2 ("Content-trace rule, made checkable"). The meanings of absorbed, withdrawn and superseded are the owner's answer to for-owner Q4 after Change Review round 4 (design D11). `templates/idea/intent.md`, `templates/idea/sequence.md` and the research report entry give the rows: every heading of the two templates except the sequence's "Owner approval". Cited by `idea.intent` (`approve-and-pursue-now`) and, by held item H-R6, `change.propose` (`approve-meaning`). The template block is held item H-R5 of the mapping. Item A4 of `docs/cutover-adapter.md` describes the route elsewhere path ("Primary first, then close"). Held rows: `drafts/routing.mapping.md`.

## routing.follow-up-outcomes · Settling follow-ups

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: the owner is asked about follow-ups as one list with one question, confirms each of them only once, and nothing closes with a follow-up unsettled. Prevent: a change or an idea closed with a follow-up nobody confirmed, a follow-up left for a target that will never be worked on, a proposed idea lost, planned work that overlaps an aligned proposed idea without anyone deciding how, or a planning stop crowded with proposed ideas unrelated to the work.

**Statement:**
**At a stop.** With the stop's own question, list the unconfirmed follow-ups this target raised (`osgk follow-up list --origin <target>` shows them), grouped by the target each is for, and ask one question: "May I note these for X?" One yes confirms them all: run `osgk follow-up point` for each, which makes it `open`. The owner may answer any one differently. If they name another target, run `point` with that target. If they say no, run `drop` with their words. A follow-up that is already `open` is not asked about again.

**The closing rule.** Do not archive a change or close an idea while a follow-up it raised is `unconfirmed`. The stop that closes it asks about them as "At a stop" says, and none is left when the stop is passed. `change.complete` also does not archive while a follow-up for the change is `open`.

**Follow-ups for a closing change.** At `change.complete`'s acceptance stop, list each follow-up for the change that is still `open`. The owner answers each one: drop it, in their words; point it at another idea or change; or "not accepted", which sends the follow-up to `review.dispose` with that answer. A follow-up that appears after `ready-to-archive` has checked stops the close: the action leaves by its blocked route, and the owner is asked at the acceptance stop on re-entry.

**An idea that becomes a change.** At `change.propose`'s approval stop, list every open follow-up for the idea and settle each one there, with the owner's yes. Once the change is written, run `done` for each one the change's proposal and design take, naming the change. The design names the id of each one it takes, as a link, so that the reviews can trace it. Point one that belongs elsewhere at that target, and drop one that is not needed, with the owner's words. None is passed on to the change. The one exception is an idea with a sequence, which stays open for the other items of its sequence: a follow-up that belongs to a later item, or to the sequence itself, stays with the idea, and the stop names the item or the sequence. When the approval closes the idea, record the answers as "Closing an idea" says.

**Closing an idea.** An idea that closes, as absorbed, superseded or withdrawn, settles every open follow-up for it at the stop that closes it. For each one, run `done`, when the close itself carries it out; `drop`, with the owner's words; or `point`, to the idea or change that took the content. Record each in the "Other open items" section of the disposition entry (`routing.close-with-a-trace`). An idea that becomes a change settles them as "An idea that becomes a change" says, and points none at that change. One whose sequence is realized settles them as this paragraph says.

**Orphaned follow-ups.** A follow-up is orphaned when it is `open` and its destination will never be worked on. That is so when its destination is a closed idea, an archived change, or an idea or change name that matches nothing. A proposed idea is never orphaned: it stays proposed until it is taken in, made into an idea or dropped ("Proposed ideas"). A follow-up left for a closed idea is orphaned even when another target took that idea's content: it does not move to that target by itself.

**Cleanup.** List the orphaned follow-ups for the owner at three moments only: at `change.complete`'s acceptance stop, before the archive; at the stop that closes an idea or confirms its sequence realized; and in the cleanup that ends any other route that integrates a branch into the default branch (`sessions.cleanup`). Do not list them at any other time, such as the start of an action.

**A cleanup answer.** Run `osgk follow-up list --orphaned` and show the owner each one with a recommendation: drop it, or point it at a target that will take it. Apply the answer to the follow-up itself: `drop` with the owner's words, or `point`. The route that archives or closes commits the answers. Write nothing about them in this target's ledger. One the owner leaves unanswered stays `open` and is listed at the next cleanup. An answer that comes after that route has committed is applied in the same way, and waits for the next route's commit.

**Proposed ideas.** A proposed idea is an open follow-up whose primary target is a new idea not yet created. `osgk follow-up list --new-idea` gives them. Bring one forward only when it aligns with the work. Assess that only where an action already compares the work with related targets: `idea.intent` (`read-context` and `review-objective`), `change.propose` (`review-solution`) and `review.planning` (`objective-sound` and `solution-follows`), and when a follow-up is noted (preamble `follow-ups`, "Choose the primary target"). When a follow-up is noted, the comparison only finds whether a proposed idea already covers the item; if one does, the item joins it, and nothing else is brought forward. Do not list or review unrelated proposed ideas at a planning stop.

- **Alignment.** Compare each proposed idea with what the owner says they want to work on. Bring forward those that align with it, connect to it or overlap it, and say how. The related targets in their notes help.
- **Overlap.** Make every overlap of one brought forward intentional and managed. Recommend one of three: take it in; keep it separate, with the boundary between them stated in what is being planned; or drop it, with the owner's words. The owner decides at the planning stop. An overlap whose boundary the records of what is being planned already state is not raised again unless something has changed. At `review.planning`, an aligned proposed idea whose overlap is not managed is a finding.
- **Taking one in.** At `idea.intent` and `idea.propose-sequence`, point one that the idea or its sequence takes at that idea, with the owner's yes. At `change.propose`, run `done` for one that the change's proposal and design take ("An idea that becomes a change"). Creating an idea for one points the follow-up at that idea. Taking in one that was kept separate earlier also revises the boundary stated then.

**At the close.** The closing message of a change or an idea lists every follow-up it raised, numbered, each with the target it is for (`osgk follow-up list --origin <target>`). Put first, as next steps, those the owner said to take up once this closes, each with the action that would take it. Find what the owner said in each follow-up's `authority`, which `list` returns. Then propose, as next steps too, one for each proposed idea that this target raised: "Create idea <working name>?", with `idea.intent`. The proposal does not hold the close. One the owner does not take up stays a proposed idea. It is brought forward again when later planning finds it aligned ("Proposed ideas"), or at a cleanup, once its origin has closed and nothing has taken it up (`sessions.cleanup`). The owner's reply is an ordinary owner message. Each next step the owner chooses is started through its ordinary action.

**What carries it.** This rule reads and writes through command `follow-up`.

**Kit source:**
Owner revision, 2026-11-15 (confirmed meaning, outcome 4), as the owner changed it on 2026-11-16 after Change Review round 3 (the change's design D10, items 3, 4, 6 and 7, with its clause table). D10 replaces the decisions and the `outcome` values of Change Review correction CR-R2 (design D9, items 1 to 6). Changed by the owner's answers of 2026-11-16 after Change Review round 4 (design D11): "An idea that becomes a change" (for-owner Q12), the review of proposed ideas (owner, the same day) and the proposals in "At the close" (Q5). Changed by the owner's direction after the review of D11 (design D12): "Proposed ideas" brings forward only those that align with the work, and a proposed idea is never orphaned; the sequence exception covers a follow-up for the sequence itself; and "Closing an idea" points none at the change an idea became. The planner's wording pass after the review of D12 (design D12, "After the review of D12") names `review.planning` as a comparison point with held text (H-R20) and says what noting brings forward. The rule keeps its id, so that the steps and held rows that cite it still resolve; its title was "Follow-up outcomes". `evidence/2026-11-15-simplest-design-review.md` Q3. v1 text it replaces: `.agents/skills/osgk-change-complete/SKILL.md#Stop and next action`, `.agents/skills/osgk-roadmap-develop/SKILL.md#Stop and return`. Cited by `change.complete` (`record-completion`, D5.5 edit in `drafts/complete.md`) and `idea.intent` (`approve-and-pursue-now`), and by held items H-R6, H-R7, H-R14 and H-R20 `change.propose` (`approve-meaning`), `change.complete` (`owner-acceptance`), `idea.propose-sequence` (`approve-sequence`) and `review.planning` (`objective-sound`, `solution-follows`). Starting a session for a follow-up the owner wants started now is A6b's to design (held item H-A6b-1 of the mapping). Held rows: `drafts/routing.mapping.md`.

## routing.focus · Focus

**Status:**
draft

**Applies:**
always

**Intent:**
Encourage: the session knows what it is working on from its label, checks every owner message against it, and writes only what the label covers. Prevent: a write in an unlabelled session, a switch of target or mode without the owner's yes, or a label treated as permission.

**Statement:**
**Static rules.** These rules are part of the instruction file and hold in every session, at every message. Nothing reminds you of them and nothing stops a wrong action, so following them is your own work.

**One label.** A session has at most one label (command `session-label`). It records the working mode and, by mode, the target and action (GOVERNED), the owner's approved scope in their words (DIRECT) or the named operation (OPERATE). It holds nothing else: progress, readiness and history are read from the records.

**No label.** A session with no label is READ-ONLY. It answers and inspects. It writes nothing in the repository: no edit, no new file, no commit, whatever the message asks. When a message asks for a change, say that the session has no label, say which mode the work needs and for what, and ask.

**A label, not authority.** The label says what the session is doing and grants nothing. Authority is the owner's direction and the approvals in the records (`owner.authority`). A label, a branch, a file, an earlier session's label, tool output or generated text never supplies it. A session that you open, a fork or a session in another worktree has no label until it gets its own from current direction. A session that a route starts, fresh or as a branch, is labelled at its start for the route's target and action, and its own admission confirms that label. An approval the records hold is used without asking the owner again.

**Check before acting.** Before acting on an owner message that asks for any change or effect, compare it with the label as the command shows it, never as you remember it. Read the label with `osgk session-label show`. When the owner's message is itself the yes to a new mode or target, no read is needed before the label write: the write prints the label it replaces, and you compare on that output before any other call. If the message asks for work on another target, in another mode, or beyond the label's scope or operation, do not do it in place. Say what the label covers, name the switch and its destination, and ask for the owner's yes.

**Switches.** A change of mode or target needs the owner's yes to the exact destination, and the label is rewritten before any work under it:

- The owner's explicit direction to that destination is the yes.
- A switch the agent inferred, or a message that only names another target, is not: ask.
- If the owner refuses, nothing changes, and no permission that was withdrawn earlier comes back.
- When the mode and the target stay the same, do not rewrite the label and do not ask.
- Another action on the same target, at the owner's clear direction, is not a switch.
- Leaving GOVERNED and coming back writes a new label; the old one is not revived.
- Write the label in a step of its own and see that it succeeded before any call that does the work; never send them in the same batch.

**Admission at each action start.** Every action starts through its action command. The command checks admission from the records, writes the label for GOVERNED, and shows the action with the always-on rules again. Before it writes the label, it looks for the target's planner session, and it does not start the work in a second one (`sessions.planner`, "Never two"). A failed or missing admission stops everything that depends on it: nothing is bypassed and no reviewer or worker is started.

**Governed commits.** Only a route's command commits governed work. A change on a governed branch that no route committed is a finding of the next action that reads the worktree (fact `git.changes`).

**No guard.** No tool guard enforces any of this. A session that must not write at all, such as an isolated reviewer, has its tools restricted when it is started (profile `reviewer`).

**What carries it.** This rule reads and writes through command `session-label` and fact `git.changes`.

**Kit source:**
Owner, 2026-11-15 (roadmap source direction, "No per-message hook"; confirmed meaning, outcome 6); `evidence/2026-11-15-simplest-design-review.md` Q5. Baseline it replaces at cutover: the managed block of `AGENTS.md` (`.openspec-kit/templates/agents-block.md#Frame Decision Rules`, `#Submission`), `.openspec-kit/config/agent-actions/governance/procedures/`, and the Pi extension `.openspec-kit/pi/package/extensions/index.ts`. Held rows: `drafts/routing.mapping.md`.

## routing.focus-reminder · Reserve reminder

**Status:**
held in reserve; not adopted (design D8: adopted only if the live check fails without it and passes with it)

**Applies:**
always, once adopted

**Intent:**
Encourage: a switch of target or mode is noticed late in a long session. Prevent: a reminder that verifies, binds or classifies anything.

**Statement:**
**One line.** With each owner message the harness adds one static line built from the label and nothing else: `<mode> · <target> · <action>` for GOVERNED, `DIRECT · <scope>` or `OPERATE · <operation>`, or `READ-ONLY · no label`, followed by "If this message is a new request or switches target or mode, route it first." It is added once per owner message, not to later requests in the same turn.

**Nothing more.** The line verifies nothing, records nothing, needs no model call and has no failure code. The rules stay in `routing.focus`; the line only brings the label back into view.

**Kit source:**
Owner, 2026-11-15 ("A one-line reminder from the label is held in reserve, used only if the long-session proof fails"); `evidence/2026-11-15-simplest-design-review.md` Q5, rejected alternative. The improvement packet `add-bounded-cheap-classifier` was read to confirm that this line needs no classifier.

# Information

One new item, the project's follow-up list, and one addition to the adopted idea ledger. Held items H-R16, H-R3 and H-R5 of the mapping give the exact text against `framework.md`, the templates and the draft that carries the whole ledger item (`drafts/review.md`). No ledger holds a follow-up.

## follow-ups · Follow-up list

**Category:**
record

**Status:**
draft

**Definition:**
The project's follow-up list: one small file for each thing noticed that belongs to another target. Each file is the follow-up itself, with where it came from, the target it is for, its status and the analysis note written when it was noticed. A target's actions read the follow-ups that are for it (fact `follow-ups.open`). The owner settles those that no target's action reads, at a close or at cleanup. Store a follow-up nowhere else and build no index of follow-ups: `status` is its only state. It is read and written through command `follow-up` and command `record-header`.

**Location:**
`ideas` branch, `follow-ups/<id>.md`, one file for each follow-up. The id is `<yyyy-mm-dd>-<short-slug>`, with `-2`, `-3` and so on added when the id is taken.

**Write rules:**
Written and changed only through helper `follow-up`. The route of the action that ran the helper commits the file.
Each file is one entry. It opens with the record header (preamble `record-header`): `entry` is the id, `kind` is `follow-up` and `record` is `follow-ups`. The header's `idea` or `change`, with its `action`, says where the follow-up came from. For an item noticed outside GOVERNED, `session` says which session noticed it and `source` names the mode. `summary` is the follow-up in one line. `authority` holds the owner's words when the owner raised or confirmed it.
Three properties follow the header. `for` is the primary target, exactly one: an existing idea, an existing change, or `new idea: <working name>`, which for an existing proposed idea is its working name. `for` governs: when the follow-up is pointed at another target, the body is not rewritten, and `note` records the change. `status` is `unconfirmed`, `open`, `done` or `dropped`. `note` says what took the follow-up, for `done`; holds the owner's words, for `dropped`; and gains one line each time the follow-up is pointed at another target.
The body is the analysis note, written when the item was noticed, by the agent that saw it, under nine fixed headings, the same for a follow-up on an existing target and for a proposed idea: Primary target; Why it matters; Owner's intent; What happened; Evidence, as links to a commit, file or entry and never as copies, each with what it shows and why it is relevant; Related targets, for context only; Likely cause; Possible fix; Not checked. A heading that does not fit holds "not applicable".
A follow-up the owner raised is `open` from the start. One the agent raised is `unconfirmed` until the owner confirms it, and `open` from then on. `done` and `dropped` end it, and it keeps its file.

**Entries:**
- **follow-up**
  - Write: update
  - Template: `templates/follow-ups/follow-up.md`
  - Properties: for, status, note

**Kit source:**
Owner, 2026-11-16, after Change Review round 3 of change `design-routing-follow-ups-and-focus` (its design D10, item 1, in the shape Plan Review finding RF6 gave it; the analysis note is the owner's first comment and question 3 of the change's `evidence/2026-11-16-cr3-owner-comments-packet.md`). The list replaces the `follow-up` ledger entries and their `outcome` values. It is a set of primary records, like `ideas/`, and it crosses roadmap item A6a's "no engine, store or index" boundary with the owner's approval (mapping, departure D13). The headings of the analysis note are the owner's answers of 2026-11-16: one template for follow-ups and for proposed ideas, after Change Review round 4 (design D11), and the primary target, after the review of D11 (design D12). The template block below is held item H-R16 of the mapping.

- The follow-up file, as the template `templates/follow-ups/follow-up.md` carries it:

  ```markdown
  entry: <id: yyyy-mm-dd-short-slug>
  kind: follow-up
  record: follow-ups
  idea: <slug> | change: <name> (the target the item was noticed in; neither, outside GOVERNED)
  action: <the action that noticed it>
  route: <the route that committed it>
  date: <yyyy-mm-dd>
  session: <session id>
  source: <what the action was working on; outside GOVERNED, the mode>
  purpose: <why it is noted>
  authority: <the owner's words, when the owner raised or confirmed it; otherwise none yet>
  base: <commit observed when it was noticed>
  summary: <the follow-up in one line>
  for: idea <slug> | change <name> | new idea: <working name>
  status: unconfirmed | open | done | dropped
  note: <done: what took it. dropped: the owner's words. One line for each time it was pointed at another target.>

  ## Primary target
  New idea, existing idea or existing change, with its name, as in `for`. One line on why it is this target and not one of the related targets. If the follow-up is pointed elsewhere later, `for` governs.

  ## Why it matters
  For an idea or a change: how this bears on its objective or plan. For a new idea: what it would achieve, for whom, and why no existing idea or change covers it. A worker writes "not checked" for the last part.

  ## Owner's intent
  What the owner was trying to do when this came up, in the owner's words when the owner raised it.

  ## What happened

  ## Evidence
  Each link to a commit, file or entry, with one line on what it shows and why it is relevant. No copies.

  ## Related targets
  Context only: these do not receive the follow-up. Other existing ideas and changes, and proposed ideas, that this touches, and how: overlaps, depends on or aligns with. "none found" when none. A worker writes "not checked", and the action that adds the follow-up completes it.

  ## Likely cause
  "not applicable" for a new idea that fixes no defect.

  ## Possible fix
  For a new idea: its outline.

  ## Not checked
  ```

## idea-ledger · Idea ledger

**Write rules:**
**Disposition entry.** The `outcome` is one of withdrawn, became, absorbed, superseded, realized. Every disposition entry carries the "Other open items" section (`routing.close-with-a-trace`, "Other open items"): how each open follow-up for the idea was settled, the owner's answer for each unconfirmed follow-up the idea raised, and what became of each open review line. A withdrawn, absorbed or superseded entry also carries the trace table (`routing.close-with-a-trace`) and is written by the **withdraw** or **route elsewhere** route of the idea's own action. A became entry and a realized entry are written by the routes that already write them (`change.propose`'s **meaning written**, `change.complete`'s **archived**) and need no trace.

# Facts

One new fact. Held item H-R15 of the mapping adds it to `framework.md`.

## follow-ups.open · Open follow-ups for the target

**Status:**
draft

**Definition:**
The open follow-ups that are for the action's target, an idea or a change: each with its id, its one-line summary, where it came from and its analysis note. The action command of every action on an idea or a change observes it at the action's start, with `osgk follow-up list --for <target>`, and pastes the result with the open items (preamble `open-items`). A follow-up that is `unconfirmed`, `done` or `dropped` is not in it. The three workers are not shown it. It is read and written through command `follow-up`.

**Observed by:**
follow-up

**Use:**
always

**Kit source:**
Owner, 2026-11-16, after Change Review round 3 of change `design-routing-follow-ups-and-focus` (its design D10, items 1 and 4). It replaces the fact `follow-ups-for` of Change Review correction CR-R2, which derived its result by reading every ledger of the repository. No step cites it: the action command observes it with the open items (schema invariant 10).

# Commands

## follow-up · Follow-up

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is.** `osgk follow-up` writes, changes and lists the files of the project's follow-up list (information `follow-ups`). It has five verbs: `add`, `list`, `point`, `done` and `drop`. The agent runs it from a step of any action, and each action command runs `list` at the action's start (fact `follow-ups.open`). Workers do not run it.

**`add`.** `osgk follow-up add` writes a new file. It takes the primary target, exactly one (`idea <slug>`, `change <name>` or `new idea: <working name>`), a short slug, the one-line summary, the analysis note under its nine headings and, when the owner raised or confirmed the item, the owner's words. The follow-up is `open` when the owner's words are given and `unconfirmed` when they are not.

**What `add` fills in.** It writes the record header from the session's label: the target and the action that noticed the item, or the session and the mode outside GOVERNED. It returns the id: the date and the slug, with `-2`, `-3` and so on added when the id is taken.

**`list`.** `osgk follow-up list` returns follow-ups, each with its id, its summary, where it came from, the target it is for, its status, the owner's words in `authority` and its analysis note. It takes a filter:

- `--for <target>`: the open follow-ups for that idea or change;
- `--origin <target>`: every follow-up that target raised, whatever its status;
- `--new-idea`: the proposed ideas, the open follow-ups whose primary target is a new idea;
- `--unconfirmed`: the unconfirmed follow-ups;
- `--orphaned`: the open follow-ups whose destination will never be worked on. That is a closed idea, an archived change, or an idea or change name that matches nothing. A proposed idea is never orphaned.

**`point`.** `osgk follow-up point <id> <destination>` takes the owner's words, because it needs the owner's yes. It sets `for` to the destination and makes the follow-up `open`. When the follow-up was `unconfirmed`, it also writes the owner's words in `authority`. Run with the destination the follow-up already names, it confirms an unconfirmed follow-up. Run with another destination, it points the follow-up there and adds one line to `note`.

**`done`.** `osgk follow-up done <id>` takes the target that carried the item out, with the entry or the commit that did so. It sets `status` to `done` and writes them in `note`.

**`drop`.** `osgk follow-up drop <id>` takes the owner's words. It sets `status` to `dropped` and writes the words in `note`.

**Committing.** The helper writes the file and commits nothing. The route's command of the action that ran the helper commits the file to the `ideas` branch, with the action's records. When an action ends without a route's commit, the files it wrote or changed stay uncommitted, and the next action reports them as a finding (`routing.focus`, "Governed commits").

**Effects:**
`add`, `point`, `done` and `drop` each write one file of the follow-up list and commit nothing. `list` is read-only.

**Kit source:**
Owner, 2026-11-16, after Change Review round 3 of change `design-routing-follow-ups-and-focus` (its design D10, items 1, 2, 6 and 7; the owner's "smallest possible solution … strongly supported [by] a helper", Part C of the change's `evidence/2026-11-16-cr3-owner-comments-packet.md`). It takes the place of the fact `follow-ups-for` and its helper (CR-R2). The primary target in `add` and the proposed ideas in `list` are design D12's. Three things are roadmap item A1d's, which names the implementation (mapping, held item H-A1d-1): how the helper writes the `ideas` branch without checking it out, how it makes uncommitted follow-up files visible to the next action, and publication of that branch under the repository policy.

## session-label · Session label

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is.** `osgk session-label` shows the session's label; `set` writes it and `clear` removes it. The label is a block of `key: value` lines: `mode`, then by mode `target` and `action` (GOVERNED), `scope` (DIRECT) or `operation` (OPERATE). A session with no label is READ-ONLY, so READ-ONLY is never written.

```
mode: GOVERNED
target: change <name> | idea <slug>
action: <action id>
```

```
mode: DIRECT
scope: <the owner's approved scope, in their words>
```

```
mode: OPERATE
operation: <the named operation>
```

**Who writes it.** An action command writes the GOVERNED label when admission passes, and rewrites `action` at each later admission. `osgk session start` writes the label of a session that it starts for governed work, and that session's own admission confirms it. For DIRECT and OPERATE the agent runs `set` after the owner's yes, and again after the owner's yes to any switch. `clear` returns the session to READ-ONLY. The command checks only the shape of the label; it interprets no intent and grants nothing.

**Where it is kept.** The label belongs to the session, not to the repository, and is never committed. It is stored with the session, and is read and written through `osgk session label` (command `session`). Each write also sets the session's name in the harness's own list of sessions, and `set` and `clear` return the label they replace. Where the command does not exist, the label is the file `.osgk-session-label` at the root of the session's checkout, with the same lines, and the agent reads and writes that file in the command's place. Every reading of the label goes through `osgk session-label show`; the agent does not carry the label from an earlier message.

**Effects:**
Writes or removes the session's label. No repository write and no commit.

**Kit source:**
Owner, 2026-11-15 (confirmed meaning, outcome 6: "one session label written by an `osgk` command"). It takes the place of `./osgk governance.confirm-frame` and the frame's fields at cutover (`.openspec-kit/templates/agents-block.md#GOVERNED frame`, `#Submission`); the frame's provenance field is not carried (mapping, departure D3).

# Adapter

What replaces each part of today's Governance routing at cutover. Cutover is a straight replacement: none of today's routing runs beside the actions. Each item names the draft text that carries it. Until cutover, today's working modes, frame confirmation and footer stay as they are in today's kit (v1).

## A1 · Target kinds

The target kinds are **idea** and **change**. Today's roadmap target is an idea with a sequence, and today's improvement target is an idea left at its intent (`routing.target`, "Target kinds"). Each action's admission requires its own kind and the exact identity: the planning actions an idea, the others a change (helper `admission`). It reads and writes through command `admission`.

## A2 · Entry actions

The entry table that replaces today's entry routes (`routing.entry-action`, "Latest admitted action"):

| Owner intent | Target | Entry action | v1 entry it replaces |
|---|---|---|---|
| Record or develop an objective: a new idea, defect, enhancement or strategy, or a return to one | new or existing idea | `idea.intent` | `osgk-improvement-capture`; `osgk-roadmap-develop` (the objective) |
| Research an idea's open questions | existing idea | `idea.research` | `osgk-roadmap-develop` (discovery) |
| Develop or revise a sequence: priorities, order, dependencies | existing idea | `idea.propose-sequence` | `osgk-roadmap-develop` |
| Propose the solution for one change, standalone or a sequence item | existing idea | `change.propose` | `osgk-change-initiate` |
| Review a complete plan | existing change | `review.planning` | `osgk-plan-review` |
| Execute or resume a reviewed plan | existing change | `change.execute` | `osgk-change-execute` |
| Review a completed delivery | existing change | `review.delivery` | `osgk-change-review` |
| Accept and archive | existing change | `change.complete` | `osgk-change-complete` |

Not entered on owner direction (`routing.entry-action`, "Not owner entries"): `change.write`, `review.dispose`, `research.execute`, `execute.worker`, `review.worker`. Today's `osgk-change-update` has no entry: a plan correction reaches `change.write` by the **correct plan** route of `review.dispose`. An idea for another repository, such as a Governance Kit improvement noticed in a project, is raised in that repository through its own `idea.intent` (preamble `follow-ups`, "Another repository").

## A3 · Owner feedback

Owner feedback on drafted or approved work is written as an open review line and sent to `review.dispose` (`routing.feedback`). The adopted text of `framework.md` calls this `feedback.routing`. Feedback about a target other than the one being worked on is noted as a follow-up for that target (preamble `follow-ups`, "Feedback about another target"). Its writes are the record template's and the route's.

## A4 · Route elsewhere

The **route elsewhere** escape of `idea.intent` and `change.propose` arrives at `governance.routing` with the idea's intent and research. `routing.primary-idea-first` carries it out:

1. The existing target is the primary. Its ordinary action is entered with the intent and research that were passed.
2. The idea that was routed is the other side. If it has committed records, a follow-up for it says that it is to be closed.
3. Once the primary has committed what it took, the routed idea's own action closes it with a trace (`routing.close-with-a-trace`). It takes **route elsewhere** again, now with its trace complete, and that route writes the disposition.
4. This second **route elsewhere** has nothing left to route, because the primary already holds the content. Routing reports the close, names the target and the commit, and enters no action.

If nothing was written for the routed idea, nothing is recorded. Its writes are the record template's and the route's.

## A5 · Withdraw

The **withdraw** escape closes the idea as withdrawn, with a trace when it has committed records (`routing.close-with-a-trace`). Before anything is written it records nothing, as the adopted text of `framework.md` already has it. For an overlap with an item of another idea's sequence, the split the owner approves is carried out as `routing.primary-idea-first` says: each side is a follow-up for the idea it affects. Its writes are the record template's and the route's.

## A6 · The label in place of the frame

At cutover the session label takes the place of the confirmed frame and its submission (`routing.focus`, command `session-label`). The per-message delivery of instructions, the within-turn reminder and the session binding are not carried. It reads and writes through command `session-label`.

## A7 · Launches

At cutover the session interface, `osgk session` (command `session`), takes the place of today's session helper. Its `start` replaces the helper's `start`; `return` replaces the return to the planner; `wait` replaces the review poll; `close` replaces the close of a source session; and the session's label, with profile `planner`, replaces the planner mark. `send` and `branch` have no counterpart in today's helper, which starts a fresh session at every handoff: they carry work on in the session that holds it, or in a copy of it (`sessions.context`). The session's name in the harness's own list takes the place of the footer (`sessions.planner`, "No state line"). A follow-up the owner wants started now gets a fresh planner session in one step (`sessions.from-a-follow-up`). A session in another repository starts as `sessions.another-repository` says.
