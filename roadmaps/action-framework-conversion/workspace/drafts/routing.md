# Drafts: routing

Drafts for routing, follow-ups, related ideas and focus (roadmap item A6a), in `framework.md`'s format. Drafted by S1 of change `design-routing-follow-ups-and-focus` (Claude Fable 5.2 high, 2026-11-15) from the rows the conversion ledgers hold as `routing-layer:<topic>` (`conversion/routing/held-rows.md`), the owner's decisions of 2026-11-15 (roadmap source direction) and the change's confirmed meaning. The row-to-item mapping is `drafts/routing.mapping.md`. R1 of the same change (the same model and thinking, 2026-11-15) corrected the drafts for the audit's items AR-1 to AR-5 and AR-7 to AR-9 (`conversion/routing/audit.md`; `conversion/routing/progress.md` lists each fix). Plan Review escalation E1 (2026-11-16) added the last bullet of `routing.focus` › "Switches" (the label written in a step of its own). R2 of the same change (the same model and thinking, 2026-11-16) redrafted the follow-up text for Change Review correction CR-R2, the owner's decision of 2026-11-16 (the change's design D9): a follow-up is one line that its destination finds by reference, and nothing is copied into another target's ledger. R2 changed no Statement of a rule marked `Applies: always`, and neither the Definition of `session-label` nor the status line of `routing.focus-reminder`. It replaced the clause that Change Review correction CR4 (2026-11-16) had added to `routing.primary-idea-first` › Intent, which described a copy that no longer exists. R2f of the same change (the same model and thinking, 2026-11-16) fixed the seven items of the audit after CR-R2, AR2-1 to AR2-7 (`conversion/routing/audit.md`, "Audit after CR-R2"; `conversion/routing/progress.md` lists each fix), under the same limit. Nothing here is accepted design; every item is `draft`, and A4b adopts.

**What the routing layer is.** It is not an action and has no card. It is the agent applying the `routing.*` rules below to an owner message, in whatever session the message arrives. Adopted routes and rules name two destinations in it. `governance.routing` is `routing.target`, then `routing.primary-idea-first` when several ideas are touched, then `routing.entry-action`. `feedback.routing` is `routing.feedback`.

**What is drafted.** Two preamble topics (`follow-ups`, new; `open-items`, five paragraphs added). The changed elements of one action, `idea.intent`. Ten rules: the four `routing.*` rules of `framework.md` made final, and `routing.feedback`, `routing.primary-idea-first`, `routing.close-with-a-trace`, `routing.follow-up-outcomes`, `routing.focus` and the held `routing.focus-reminder`. The `follow-up` entry of both ledgers and the trace table of the disposition entry. One fact, `follow-ups-for`. One command, `session-label`. The adapter list. No item of `framework.md`, `drafts/execute.md` or `drafts/review.md` is edited: each change to them is a held item `H-R<n>` in the mapping, with its exact text.

**The focus rules, for the live check (design D7).** The text a session needs in its instruction file is the Statement of each rule marked `Applies: always` below (`routing.owner-messages`, `routing.feedback`, `routing.working-mode`, `routing.target`, `routing.entry-action`, `routing.primary-idea-first`, `routing.focus`), the Definition of `session-label`, and the status line of `routing.focus-reminder`.

# Preamble

## follow-ups · Follow-ups

**Status:**
draft

**Summary:**
Anything noticed that belongs to another target is written as one line in this target's ledger, raised with "later or now?", decided once by the owner, and found by its destination by reference.

**Statement:**
**The line.** Every action may write a follow-up: one line saying what was noticed, where the evidence is (a commit, file, entry or session) and its destination. The destination is an existing idea, an existing change, or a new idea with a working name. The line is a `follow-up` entry in the ledger of the target the action is working on, and the action's ordinary route commits it. Writing it switches no target and runs no other action.

**By reference.** The line stays where it was written. Nothing is copied into the destination's ledger, and no route's command writes into another target's ledger. The destination's actions find the line by reading the ledgers (fact `follow-ups-for`, preamble `open-items`).

**No approval.** A follow-up is evidence and a pointer, never meaning. Writing it needs no approval, changes no other target and adds nothing to this target's scope.

**Later or now.** The agent raises follow-ups itself: from its own findings, from a review finding that belongs to another target, and from the owner's feedback. Each time it says so in one sentence and asks "later or now?". Later is the default, and it is the owner's decision on the line: *for its destination* when the destination exists, and *create idea*, asked at the close, when the line names a new idea (`routing.follow-up-outcomes`). Now is *start now*, and the work at hand continues or pauses as the owner says.

**Decided once.** The owner decides each line once. A line stays undecided only when no owner was present as it was written, as with a line from a worker's return. It waits for the list at the next approval stop (`routing.follow-up-outcomes`, "At each approval stop"). A destination finds only lines the owner has decided.

**Workers.** A worker has no records. It puts each follow-up in its return, in the same line format, and the action that receives the return writes the entries. A worker does not read the lines addressed to its target: the action that launches it passes it what it needs.

**Outside GOVERNED.** Work in DIRECT, OPERATE or READ-ONLY has no target ledger, and none is created outside a target. An item noticed there is offered to the owner, with the note that it is lost as project context unless recorded. With the owner's yes, the agent enters the `idea.intent` of the idea the item belongs to, or creates that idea through "approve and leave for now". That action writes the item as a line in the idea's own ledger, decided *for its destination* by the owner's yes.

**In OPERATE.** An operation that is the project's own way of capturing such items follows its own procedure (`routing.working-mode`, "OPERATE"). A defect or an enhancement noticed in the capability being operated belongs to the project that owns the capability, as a new or an existing idea. It is offered to the owner as "Outside GOVERNED" says.

**Another repository.** No line crosses repositories. An item that belongs to another repository, such as a defect of the Governance Kit noticed in a project (`routing.target`, "The repository"), is offered to the owner and is recorded only by an action run in that repository. Carrying a line across repositories is held (mapping, held item H-X1).

**Excluded work.** Useful work the current target leaves out (optional, deferred or unrelated) is written as a follow-up. An observation or finding never adds itself to the active scope, and it becomes an idea only through `idea.intent` and the owner's approval there.

**Common purpose.** When several ideas or changes share one larger purpose, the agent recommends one idea with a sequence (a roadmap) in their place, and names the cost: one trace table for each idea absorbed. This paragraph is pasted with every action and is not in the instruction file, so it applies inside actions. For a bare owner message, `routing.target`, "Overlapping targets", already has the agent raise the overlap. Moving an active change under a new sequence is not designed (mapping, open question O12). On the owner's yes the agent goes in this order:

1. **Where the roadmap lives.** The agent chooses the idea that will hold the roadmap and says which. If that is the idea being worked on, the work proceeds there. If not, the agent writes a follow-up line addressed to that idea, saying that this idea and the named others are to be merged into it, and asks at once to switch. The owner's yes to the recommendation is that line's decision, *for its destination*. When the idea being worked on has no committed records, it has no ledger and no line is written: the roadmap idea is the primary, and its action is entered with what was said (`routing.primary-idea-first`; Adapter A4).
2. **The roadmap idea's action merges.** Its start reads that line (fact `follow-ups-for`), or takes what was said when none was written. It writes one line for each other idea to be merged, merges their content and creates the sequence.
3. **The other ideas close.** Each is closed as absorbed, with its trace table, by that idea's own action (`routing.close-with-a-trace`). The content moves first and each idea closes after, because an idea closed before the switch could not fill its trace table.

**At the close.** Nothing closes while a line it wrote is undecided (`routing.follow-up-outcomes`, "The closing rule").

**A standing record.** The follow-up entry is a conditional record of every action, written when something was noticed. It is stated once here and not repeated in each action's Records, as the blocker entry of the default blocked route is not. The same holds for the entry that records a decision given before the close, and for the entry that records the owner's answer on an orphaned line (`routing.follow-up-outcomes`, "Orphaned lines"). Each is written in the ledger of the target the action is working on, and in no other.

**Kit source:**
Owner, 2026-11-15 (roadmap source direction, "Follow-ups"; the change's confirmed meaning, outcome 2), as the owner changed it on 2026-11-16 (Change Review correction CR-R2; the change's design D9, items 1, 2, 7, 8 and 9, with the owner's answers O-a and O-e); `evidence/2026-11-15-simplest-design-review.md` Q1. Held rows: `drafts/routing.mapping.md`, "Rows by draft item". v1 text it replaces in part: `.openspec-kit/standards/change-boundaries.md#Choose the minimum sufficient result`, `.openspec-kit/standards/roadmaps.md#Define bounded items`, `.agents/skills/osgk-improvement-capture/SKILL.md`.

## open-items · Open items addressed to this action

**Status:**
draft

**Summary:**
The paragraphs added to the adopted topic: the follow-up lines addressed to this target, found by reference.

**Statement:**
**Lines addressed to this target.** The fact also holds what fact `follow-ups-for` returns for the action's target: the follow-up lines, in any ledger of the repository, that the owner decided *for its destination* and that name this idea or change. Each is pasted with its line, the target that wrote it and the link to its evidence in that target's records. The command pastes them at the start of every action on the idea or the change, under their own header line, apart from the lines `review.dispose` routed here. Nothing is written in this target's ledger to hold them: they are read again each time. The three workers (`research.execute`, `execute.worker`, `review.worker`) are not shown them, and the action that launches a worker passes it what it needs.

**What the action does with one.** A line addressed to this target is input to verify, not a finding to apply. The action takes it up within its own procedure and its own approval (evidence becomes a supplied report; a change to the objective, the sequence or the plan is developed and approved here), or leaves it open and says so. It records what it did in its review entry's line for the incoming item, which names the line in `of`: applied, overtaken with the reason, or left open. Applied or overtaken resolves the line, and it is not pasted again. A line left open is pasted at the target's next action. Dropping one needs the owner's yes: a `follow-up` entry in this target's ledger names the line in `of` and records `dropped`, with the owner's words.

**In an executing change.** A line that touches the plan of a change in execution is not taken up by the action that reads it. It is kept as owner feedback is, as an open line of a review entry that names the line and the target that wrote it, and it goes to `review.dispose` (`routing.feedback`, "During execution"). Execution continues with what the line does not touch. `review.dispose` verifies the line as it verifies a finding, and its review disposition entry resolves it. Accepted or narrowed resolves the line as applied, because the correction is routed. Rejected as overtaken resolves it as overtaken, with the disposition's reason. Any other rejection is a drop: it resolves nothing until the owner says yes in their words, and a `follow-up` entry records `dropped`. The action that reads a line routes it once: a line whose review line is open or already disposed is not routed again, and a resolved line is not pasted again.

**Orphaned lines.** The same read identifies the repository's orphaned lines, and the command pastes them under a second header line. They are cleanup items for the owner, listed at the action's approval stop when it is one of four: `approve-and-pursue-now`, `approve-sequence`, `approve-meaning` or `change.complete`'s `owner-acceptance`. An action without one of these stops pastes them and lists nothing. They are not input to this action unless the owner has it adopt one (`routing.follow-up-outcomes`, "Orphaned lines").

**At the close.** When an idea closes, its disposition entry records each line it received and has not acted on (`routing.close-with-a-trace`, "Other open items"). A change is not archived while a line addressed to it is still open (`routing.follow-up-outcomes`, "The closing rule").

**Kit source:**
Owner revision, 2026-11-15 (confirmed meaning, outcome 4), as the owner changed it on 2026-11-16 (Change Review correction CR-R2; the change's design D9, items 3, 4 and 6): a line is found by reference, and nothing is written in the destination's ledger. The adopted topic is `framework.md` `open-items`; held item H-R2 of the mapping gives the exact text A4b adds to it.

# Actions

Only the elements of `idea.intent` that change. Every other element of the adopted card stands. Held item H-R1 of the mapping gives each change as exact text against `framework.md`.

## idea.intent · Define the objective

**Procedure:**
4. judge `approve-and-pursue-now` · the step's text gains: "The owner may approve the entry and leave the idea at its intent for now: the entry is written and committed exactly as for pursuing it, and the action ends there. For an idea that already has committed records, the two escapes close it: route elsewhere, when another idea takes or replaces its content, and withdraw. Either needs the trace table of `routing.close-with-a-trace`, shown here with every cell filled, a decision for every follow-up line the idea wrote and a record for every line it received and has not acted on. With its question the stop lists the idea's undecided follow-up lines whose destination exists, each with one recommended decision, and the orphaned lines the start of the action identified, each with a recommendation to adopt it or to drop it (`routing.follow-up-outcomes`, 'At each approval stop' and 'Orphaned lines')."
   - Options: approve and pursue now / approve and leave for now / revise / route elsewhere / withdraw
   - Ref: adds rules `routing.close-with-a-trace`, `routing.follow-up-outcomes`
   - Ask: adds "or approve it and leave the idea at its intent for now", and at the end "; and decide the follow-up lines listed, each shown with its recommendation"
5. act `write-intent` · the step's text gains: "When the idea is created for follow-up lines, the entry's Evidence at hand links each line, by the target that wrote it and its entry (`routing.follow-up-outcomes`, 'New idea')."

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
    - writes `idea-ledger`: disposition entry (absorbed or superseded: the target and the commit that took the content), with the trace table and the record of every other open item (the decision for each line the idea wrote that was undecided; applied, followed or dropped for each line it received and has not acted on), when the idea has committed records and the table is complete; nothing when nothing was written or the content has not moved yet
- **withdraw** → withdrawn
  - Kind: end
  - Decided by:
    - `approve-and-pursue-now` → withdraw
  - Information:
    - writes `idea-ledger`: disposition entry (withdrawn: why, and what was learned), with the trace table and the record of every other open item (the decision for each line the idea wrote that was undecided; applied or dropped for each line it received and has not acted on), when the idea has committed records; nothing when nothing was written

**Notes:**
"Approve and leave for now" is a route that ends after the commit (owner, 2026-11-15). It commits what pursue now commits, the intent and any supplied report, and writes no parked state, no disposition and no resume entry: the idea's state stays derived from its records, and the owner returns to it through the routing layer when they choose (owner, 2026-10-27, unchanged in substance). The two escapes are the adopted ones. Before anything is written they record nothing, as adopted. For an idea with committed records they are how the idea is closed, and the route's command commits the disposition entry once the trace table is complete (`routing.close-with-a-trace`). A route elsewhere that writes the disposition has nothing left to route, because the other target already holds the content: routing reports the close, names that target and the commit, and enters no action (Adapter A4). The adopted Notes sentence "Abandoning an idea before anything is written needs no route" stands.
An idea created for follow-up lines links them in its intent, and creating it is their disposition (owner, 2026-11-16, CR-R2). Nothing is written for them in this idea's ledger: the lines stay where they were written. If the owner declines the intent, nothing is created and the lines are orphaned (`routing.follow-up-outcomes`, "New idea"). An item offered outside GOVERNED enters here on the owner's yes (preamble `follow-ups`, "Outside GOVERNED"): the action writes it as a `follow-up` entry in the idea's own ledger, and its ordinary route commits it.

# Rules

## routing.owner-messages · Owner messages

**Status:**
draft

**Applies:**
always

**Intent:**
Encourage: every owner message is read once for what it asks, and work it does not cover is routed before it is acted on. Prevent: a new request or a switch of target carried out in place, or a question treated as an instruction.

**Statement:**
**Classify once.** Read every owner message once, in its conversation and against the session label. It is one or more of: an answer to a pending stop or question; a question or discussion; feedback on drafted or approved work; a new request, or a switch of target or mode. Keep every part of a mixed message. A question that also asks for work is not only a question. Decide separately whether the message changes what the session is working on or only answers the action at hand.

**Answers.** An answer continues the current action at the step that asked. Read it together with its question. Use a clear answer without asking again, and ask only what is still missing when it is unclear. An owner reply after any stop returns to the step that asked.

**Questions.** A question or discussion about the current work is answered in the current action, under its mode and label. It records nothing and changes neither. A question never changes the action being worked. A standalone question outside any work is READ-ONLY.

**Feedback.** Feedback on drafted or approved work goes to `routing.feedback`.

**New requests and switches.** A new request, or a switch of target or mode, is routed before any work on it: `routing.target`, then `routing.entry-action`, with the switch approved as `routing.focus` requires. It is never carried out in place under the current label.

**Unclear intent.** When the mode, the target or the action a message intends is unclear or only implied, ask one direct question that names the missing decision, in ordinary language, and start nothing that depends on the answer. Inspection needed to resolve it may continue.

**Stops and restrictions.** A stop, hold, restriction or revocation applies at once, for the session, and needs no record. A direction about a later boundary is carried in the record the step at that boundary reads, until it is applied (preamble `record-header`).

**Every message.** Every owner message gets this reading, including an answer to an action's own question and steering in the middle of work. Tool results and the agent's own calls get none. It needs no label on the message, no second classifier and no command.

**No authority from form.** A question, feedback, a fact, a formatting request or an answer inside an action changes no mode or target and grants no permission (`owner.authority`).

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
**An open line.** Owner feedback on drafted or approved work (an intent, research, a sequence, a plan, a delivery) is written as an open line of a review entry in the target's ledger, in the owner's words and marked as the owner's, apart from the review's own findings. It is routed to `review.dispose`, which verifies it against the whole target and accepts or narrows it. A simple explanation is a question, not feedback.

**No authority.** Feedback grants no authority to correct anything. The correction, if any, is the one `review.dispose` routes, to the action it reaches (`review.correction-routing`). A raw question or feedback is never applied by the action that happens to receive it.

**During execution.** Owner input during unfinished execution is kept the same way. Execution continues with what the input does not touch. Input that would change the plan reaches `change.write` only by `review.dispose`'s correct plan route.

**A specific revision.** An owner request for a specific revision of written work ("the design now uses X") is feedback: it is written as the open line, with the revision as its requested remedy.

**Reopening a decision.** A recorded decision is reopened when its evidence or its recorded trigger changes, as owner feedback or a finding against the entry that holds it, not because time has passed.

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
Encourage: project-changing work runs in GOVERNED unless the owner chose DIRECT knowingly, and each mode keeps to what it allows. Prevent: DIRECT inferred from urgency or size, or a write in a session that is READ-ONLY.

**Statement:**
**Four modes.** GOVERNED develops or changes project capabilities or protected project meaning through the actions, on one target. OPERATE uses an established capability for its accepted purpose; changing its behaviour or contract is project-changing work. DIRECT develops or changes capabilities or protected meaning outside the actions. READ-ONLY is standalone information or inspection, with no mutation and no operational effect, outside work already under way in another mode. Only GOVERNED has a target.

**Protected meaning.** Project capabilities are what the project enables users to do. Protected project meaning is the agreed requirements, behaviour, architecture, policies and workflow rules that define or govern them. A substantive change to it is project-changing work even when made only in documentation.

**Recommend GOVERNED.** For project-changing work recommend GOVERNED unless the owner explicitly asks for DIRECT for that work. Never infer DIRECT from urgency, small scope or "just fix it". When the intent is unclear, recommend GOVERNED and clarify the work or the target; do not offer DIRECT unprompted. Once the owner has chosen DIRECT, do not repeat the recommendation.

**DIRECT.** DIRECT needs the owner's informed yes to an exact scope:

- Before any change, state the scope back to the owner: what will change, where, and what is left out, with what working outside the actions means for the project.
- Get the owner's yes to exactly that, unless they already gave it, and write the label with the scope in their words before the first edit.
- Work on the default branch or in a checkout the owner names, never in a governed change's worktree or on its branch.
- Work that grows past the approved scope pauses: recommend GOVERNED, and continue only on a new decision.

**OPERATE.** The mode authorizes no operation by itself. The operation named in the label and its scope need the owner's direction or approval, and the operation follows its own procedures, permissions and safety rules.

**READ-ONLY.** Answer or inspect. Write nothing in the repository and cause no operational effect.

**Questions keep the mode.** A question related to work under way is answered in that work's mode. Do not switch to READ-ONLY to explain, and do not treat an explanation as a change of mode.

**Safeguards remain.** In every mode the placement, overlap, security, publication and artifact-owner safeguards still apply, and an earlier request authorizes no unrelated later edit.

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

**Target kinds.** A target is an idea or a change, new or existing. An idea with a sequence is what today's kit calls a roadmap; an idea left at its intent is what it calls an improvement.

**One target.** Each action works on exactly one target. A change belongs to one idea, as its single change or as one item of its sequence. Several changes may be active when their outcomes do not conflict.

**Resolving a reference.** A named target is used. Otherwise take it from the conversation, or from the repository when only one candidate exists. When it is still ambiguous, ask: list the few most recently changed candidates, each with its name, its status and when it last changed, and recommend one. Always say which target is being used and how to choose another.

**Evidence on demand.** Read the project inventory and the ideas' summaries (facts `project.inventory`, `idea.summary`) when evidence is needed to identify a target or tell candidates apart, not for every message or every named target. Facts are evidence, never permission.

**Existing target first.** When the intent matches or closely relates to an existing idea or change, suggest working on that target and the route to it, and never write a competing one. A name that already exists is continued or renamed on the owner's choice. Several ideas touched at once are `routing.primary-idea-first`.

**Overlapping targets.** When the target overlaps another active idea or change, in outcome, write set, decisions, proof or dependencies, say so before entering. The owner sequences, combines or separates them (`planning.unique-meaning`), and what belongs to the other target is a follow-up.

**Before creating a target.** A new idea or change identity needs a fresh read-only duplicate observation before its first creation effect (helper `target-creation-check`). An exact collision, active or archived, stops creation until the owner decides to reuse or rename. A related target with a different name is reported for the owner's judgment. Work on an existing target runs no such scan, and a clear result grants nothing else.

**The repository.** Decide which repository owns the target before naming a path or writing: the project's own, or the Governance Kit's for the kit's own behaviour. When ownership or the kit repository's identity cannot be resolved, stop with a sanitized manual handoff and create no local fallback. A target found in the wrong repository is corrected by moving it under its own approval, never by a second copy.

**Strategy.** Strategy (priorities, order, dependencies across changes) goes to an idea with a sequence, never into a change. A strategic request made during other work is a follow-up or a switch, and it leaves the current target as it is.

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
Encourage: work enters the action the target's records admit, on the owner's direction, and continues where it stands. Prevent: work started by repository state or by the agent's own choice, or an action restarted because its name was recorded at entry.

**Statement:**
**Latest admitted action.** Enter the latest admitted action of the target's workflow; enter another admitted action only when the owner asks. Choose the action from what the owner wants to do with the target (Adapter A2). When several items of a sequence are admitted, offer the earliest and let the owner pick another. A closed idea admits nothing: new work is a new idea, and an idea that became a change is routed as that change.

**Say it before starting.** State the action about to be entered and its scope, and wait for the owner, unless their request named that action and target.

**Entry is not progress.** The action a session entered by is where it started, not where the work is. Continuing work resumes the current step, and a route moves the work to its next action without new owner direction and without confirming anything again. The action command rewrites the label's action at each admission. A later action need not be the one entered.

**Unclear position.** When the current position is unclear, rebuild it from the target's records, the predecessor's result and the owner's current direction, never from the entry alone. Stop the affected work if it cannot be resolved safely.

**Admission is the action's.** Choosing an action admits nothing and authorizes no effect. The action command checks admission from the records, and the action keeps its own prerequisites, approvals and stops. Routing does not repeat them, and it is not repeated unless the action exposes a contradiction. There is no entry without an action: standalone discussion is READ-ONLY.

**Wrong action for the state.** A request for an action the target's records do not admit goes to the action they do admit: incomplete planning to its planning action, unfinished execution to `change.execute`, a completed delivery to `review.delivery`. It creates no competing state.

**Not owner entries.** `review.dispose`, the three workers and a correction's re-entry of `change.write` are reached only by a route. An owner request to correct written work is feedback (`routing.feedback`).

**Owner-requested review.** The owner may ask for a review of an eligible sequence, complete plan or completed delivery at any time, whether or not a change caused it. It runs the same review action under the same rules, and the request grants authority to review only.

**Direction that is also an approval.** An owner direction that names an action is also the answer to the stop that guards it when it covers exactly what that stop presents (preamble `record-header`). Asking to execute a reviewed plan is the execution approval once `review.planning` has passed it.

**Separate requests.** A separately requested strategy correction or independent outcome enters its own target. It is never forced into the current one, and the current target's plan is corrected only for what the request actually changes in it.

**Nothing starts itself.** Feedback grants no correction authority, and repository state alone never starts work. An action is never entered because the agent selected it. A conversation that creates no target records nothing.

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
Encourage: a request that touches several ideas is worked in one of them, named aloud, with every other side written down for its own idea. Prevent: one action writing into several ideas, or another idea's content used and left as it was. A follow-up addressed to another idea is a line in this target's own ledger, which that idea's action finds by reading: nothing is written into the other idea.

**Statement:**
**Reading related ideas.** Read every idea's summary and each sequence's item status (facts `idea.summary`, `sequence.item-status`) and the active changes. Open in full only what plausibly overlaps, and leave the rest unread and unchanged. Judge each as overlapping, related but separate, or unrelated, and record the candidates compared and the reason for each judgment in the action's review entry. Nothing about the relationships is stored anywhere else.

**Primary idea first.** When a request touches several ideas, pick the primary: for a merge, the idea that keeps the content; for anything that creates a new idea, the new one. Say which it is and why, and enter its ordinary action. There is no separate action for related ideas.

**The other sides.** Each other side is a follow-up addressed to the idea it affects: what that idea gains, loses or is closed for, with the evidence. Raise each with "later or now?". The affected idea's own action carries it out, under its own approval, when the line reaches it (preamble `open-items`).

**Using another idea's substance.** Content taken from another idea is named in the approval of the action that takes it. The idea it came from never stays as it was: a follow-up addressed to it says what was taken, and that idea is rewritten to what remains or closed with a trace (`routing.close-with-a-trace`). Evidence is reused by link, not copied.

**Unclear primary.** When more than one idea could own the request, or the overlap is unclear or split between owners, stop for the owner with the candidates compared, the reasons and one recommendation, and write nothing.

**Outside a sequence.** Work that an existing sequence covers, or that contributes to its objective, is entered as that sequence's item. It is treated as standalone only on the owner's explicit decision, made after they have seen the relationship, order, dependencies, overlap and risks. The decision is recorded in the change's origin entry and changes nothing else.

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
**What closing is.** An idea is closed by a disposition entry in its ledger: absorbed (another idea or a change took its content), withdrawn, or superseded (one or more ideas replace it). The idea's own action writes it, by the withdraw or route elsewhere escape at its approval stop (`idea.intent`, `change.propose`), and the route's command commits it.

**Primary first, then close.** The table can be filled only after the target that takes the content has committed it. So the content moves first, in the primary idea's own action, and the closing comes to this idea as a follow-up line addressed to it, which its own action finds at its start and carries out (preamble `open-items`). The owner's "later" decides that line *for its destination*, so it does not wait for the primary's close. Once the primary's route has committed the content and the decision, the agent offers this idea's action as the next step. A route elsewhere taken before the content has moved writes no disposition. One taken afterwards writes it and ends there: routing enters no action (Adapter A4).

**The trace table.** Closing needs a filled trace table in that entry. It has one row for every part of the idea, taken from the headings of the idea's templates: the objective, the boundaries, each done item, each measure of success, each open question, the evidence at hand and each research report; and for a sequence its objective, its evidence and constraints, the simpler alternative considered, each item, its decisions and rejected paths, and its revision triggers. A part the idea does not have gets no row: an idea without a sequence has no sequence rows, and evidence at hand that reads "none" has none. The sequence's "Owner approval" heading has no row either, because it records an approval, which stays in the idea's history, and holds no content to move. Against each row the table gives where the part now lives, as a target and a commit, or "dropped, owner approved".

**Empty cells.** Any empty cell keeps the idea open: the closing route is not taken. "Dropped, owner approved" is written only for a part the owner approved dropping at this stop, where the whole table is shown.

**Other open items.** Every other open item of the idea is settled before it closes, and the disposition entry records each one. A line the idea wrote that is still undecided gets the owner's decision, and so does an open review line, which becomes a follow-up line (`routing.follow-up-outcomes`, "At the close"). A line the idea received and has not acted on is recorded as one of three: *applied*, when the close itself carries it out, as it does the line that asked for this close; *followed*, to the idea or change that took the content, as every remaining line is when the idea is absorbed; or *dropped*, with the owner's words. This holds for every closing outcome. An idea that becomes a change, or whose sequence is realized, needs no trace, because the change or the delivered sequence carries its content. Its open items are still settled the same way, at the stop that closes it.

**Fully used.** An idea whose whole content another target took is closed this way, as absorbed. An idea used in part stays open and is rewritten to what remains.

The trace table, as the disposition template carries it (held item H-R5 of the mapping):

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
Each line this idea wrote that was undecided, and each open review line, with the owner's decision: for its destination, started, created, or dropped with the owner's words. Each line this idea received and has not acted on, named by the target that wrote it and its entry: applied, followed (the target it follows to), or dropped with the owner's words. "none" when there are none. Required for every closing outcome.
```

**Kit source:**
Owner revision, 2026-11-15 (confirmed meaning, outcome 5, *close with a trace*); "Primary first, then close" and "Other open items" as the owner changed them on 2026-11-16 (Change Review correction CR-R2; the change's design D9, item 6); `evidence/2026-11-15-simplest-design-review.md` Q2 ("Content-trace rule, made checkable"). `templates/idea/intent.md`, `templates/idea/sequence.md` and the research report entry give the rows: every heading of the two templates except the sequence's "Owner approval". Cited by `idea.intent` (`approve-and-pursue-now`) and, by held item H-R6, `change.propose` (`approve-meaning`). Held rows: `drafts/routing.mapping.md`.

## routing.follow-up-outcomes · Follow-up outcomes

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: the owner decides every follow-up once, its destination finds it without a copy, and a close takes one answer. Prevent: a change or an idea closed with a line nobody decided, or a line lost because its destination closed.

**Statement:**
**The decisions.** The owner decides every follow-up line once, as one of:

- *For its destination*: the line stays in this target's ledger, and the next action on its destination finds it there, with the link to its evidence (fact `follow-ups-for`, preamble `open-items`). The destination is an existing idea or an existing change. Nothing is copied.
- *Start now*: a fresh planner session for the destination, with the line as its input, in parallel or pausing this work.
- *Start after closing*: this target closes first, and the item is the first numbered next step in the closing message.
- *Create idea*: for the lines that name a new idea ("New idea").
- *Drop*: recorded, with the owner's yes in their words.

**Later or now.** A line raised while the owner is present is decided by their answer to "later or now?" (preamble `follow-ups`). "Later" is the decision itself: *for its destination* when the destination exists, and *create idea*, asked at the close, when the line names a new idea. "Now" is *start now*. A line stays undecided only when no owner was present, as with a line a worker wrote. It waits for the next stop's list.

**At each approval stop.** The approval stop of each action on an idea (`approve-and-pursue-now`, `approve-sequence`, `approve-meaning`) lists the idea's undecided lines whose destination exists, with the stop's own question. Each has one recommended decision, and *for its destination* is the default. One yes takes the recommendations, and the owner may answer any line differently. A line already decided is not listed again. A change's undecided lines are listed with the acceptance at `change.complete` ("At the close").

**New idea.** For the lines that name a new idea the agent asks "create idea X for these?", once for each working name. It asks at the stop that closes this target: the acceptance stop of `change.complete`, or the stop that closes an idea. It asks earlier when the owner answers "now", which is *start now* for the new idea.

- A yes creates the idea through `idea.intent`'s "approve and leave for now", right after the close and in the same session. Its intent links the lines, and creating it is their disposition.
- A no is a drop, recorded in the owner's words.
- If the owner then declines the intent at `idea.intent`, nothing is created and the lines are orphaned ("Orphaned lines").

**The closing rule.** Nothing archives or closes, a change or an idea, while a line it wrote is undecided. `change.complete` also does not archive while a line addressed to the change is neither applied, overtaken nor decided by the owner.

**At the close.** The agent lists the lines still undecided, each with one recommended decision. "Later" has already decided the rest. *For its destination* is the default where the destination exists, and "create idea X for these?" is asked for the lines that name a new idea, so one yes from the owner settles the list. The closing message gives the follow-ups numbered, the next steps first. The owner's reply to a closing message is an ordinary owner message, and each step taken enters its ordinary action.

- **A change.** The list is asked with the acceptance at `change.complete`, and `record-completion` records each decision. A line addressed to the change that is still open is listed there too. The owner decides it: the delivery is not accepted and the line goes to `review.dispose` with that answer, or the line is dropped, in their words. A follow-up first written after `change.complete` has checked the list (`ready-to-archive`) stops the close: the action leaves by its blocked route, and the decision is asked at the acceptance stop on re-entry.
- **An idea.** The list is asked at the stop that closes it, whatever the closing outcome, and recorded in its disposition entry: at the escape that withdraws it or routes it elsewhere, at `change.propose`'s approval when the idea becomes a change, and with `change.complete`'s realized question when its sequence is realized. No line is left undecided at such a stop, and the lines the idea received are recorded there too (`routing.close-with-a-trace`, "Other open items").

**At the destination.** The destination's action treats a line as input to verify under its own procedure and approval, never as a finding to apply, and records what it did with it (preamble `open-items`). The target that wrote the line records only the owner's decision. It is not updated when the destination acts.

**Closed destinations.** A line follows a destination that closed and passed its content on. A line that names an idea absorbed, or superseded by one idea, follows the disposition to the idea or change that took the content, and so does a line the disposition entry records as followed. A line that names an idea that became a change follows it to that change (`routing.entry-action`, "Latest admitted action"). A line that has followed to a change is a line addressed to that change, and it is orphaned once that change is archived ("Orphaned lines"). No line is rewritten: the fact follows the disposition entries on each read.

**Orphaned lines.** A line is orphaned when no action will reach its destination. That is so when the destination is an idea withdrawn or realized, an idea superseded by several ideas, an archived change, a target renamed since, or a new idea that was never created. Orphaned lines are cleanup items, like leftover branches. The read that each action makes at its start identifies them, with no separate scan. The action lists them at its approval stop, each with a recommendation: adopt it into this target, or drop it. Four stops carry the list: `approve-and-pursue-now` (`idea.intent`), `approve-sequence` (`idea.propose-sequence`), `approve-meaning` (`change.propose`) and `owner-acceptance` (`change.complete`). An action without one of these stops pastes the orphaned lines and lists nothing. The owner may leave them for later, and they are then listed again.

**A cleanup answer.** The owner's answer on an orphaned line is a `follow-up` entry in the ledger of the target that action works on. It names the line in `of`, with `adopted` or with `dropped` and the owner's words. The fact then skips the line. `adopted` means this target now carries it: the adopting entry is from then on a line addressed to this target (preamble `open-items`, "What the action does with one").

**Recording a decision.** The `outcome` of an entry takes `none`, `destination`, `started`, `created`, `adopted` or `dropped`:

- `none`: undecided. It is also the record of a line that names a new idea after the owner's "later": no entry is written, the line is not listed at a stop before the close, and "create idea X for these?" is asked at the stop that closes this target ("New idea");
- `destination`: *for its destination*;
- `started`: *start now*, with the session started, or *start after closing*;
- `created`: *create idea*, with the owner's yes;
- `adopted`: an orphaned line that this target now carries;
- `dropped`: a drop, always with the owner's words, by the target that wrote the line, by its destination, or as cleanup.

**Where it is written.** A decision made before a close is a `follow-up` entry that names the line in `of`, and the action's ordinary route commits it. A decision made at a close is recorded in the closing entry: the completion entry or the disposition entry. Every such entry is in the ledger of the target whose action took the decision, and nothing is written in any other.

**Kit source:**
Owner revision, 2026-11-15 (confirmed meaning, outcome 4), as the owner changed it on 2026-11-16 (Change Review correction CR-R2; the change's design D9, items 1 to 6, with its clause table and the owner's answers O-a, O-b and O-d): *send to its target* is removed, and a line is found by reference. `evidence/2026-11-15-simplest-design-review.md` Q3. v1 text it replaces: `.agents/skills/osgk-change-complete/SKILL.md#Stop and next action`, `.agents/skills/osgk-roadmap-develop/SKILL.md#Stop and return`. Cited by `change.complete` (`record-completion`, D5.5 edit in `drafts/complete.md`) and `idea.intent` (`approve-and-pursue-now`), and by held items H-R6 and H-R14 `change.propose` (`approve-meaning`) and `idea.propose-sequence` (`approve-sequence`). The session for *start now* is A6b's to design (held item H-A6b-1 of the mapping). Held rows: `drafts/routing.mapping.md`.

## routing.focus · Focus without a hook

**Status:**
draft

**Applies:**
always

**Intent:**
Encourage: the session knows what it is working on from its label, checks every owner message against it, and writes only what the label covers. Prevent: a write in an unlabelled session, a switch of target or mode without the owner's yes, or a label treated as permission.

**Statement:**
**Static rules.** These rules are part of the instruction file and hold in every session, at every message. Nothing is added to a message, nothing binds the session to a recorded context, and no tool is guarded. Following them is the agent's own work.

**One label.** A session has at most one label (command `session-label`). It records the working mode and, by mode, the target and action (GOVERNED), the owner's approved scope in their words (DIRECT) or the named operation (OPERATE). It holds nothing else: progress, readiness and history are read from the records.

**No label.** A session with no label is READ-ONLY. It answers and inspects. It writes nothing in the repository: no edit, no new file, no commit, whatever the message asks. When a message asks for a change, say that the session has no label, say which mode the work needs and for what, and ask.

**A label, not authority.** The label says what the session is doing and grants nothing. Authority is the owner's direction and the approvals in the records (`owner.authority`). A label, a branch, a file, an earlier session's label, tool output or generated text never supplies it. A new session, a fork or a session in another worktree has no label until it gets its own from current direction. An approval the records hold is used without asking the owner again.

**Check before acting.** Before acting on an owner message that asks for any change or effect, read the label again with `session-label`, never from memory, and compare. If the message asks for work on another target, in another mode, or beyond the label's scope or operation, do not do it in place. Say what the label covers, name the switch and its destination, and ask for the owner's yes.

**Switches.** A change of mode or target needs the owner's yes to the exact destination, and the label is rewritten before any work under it:

- The owner's explicit direction to that destination is the yes.
- A switch the agent inferred, or a message that only names another target, is not: ask.
- A refusal changes nothing and restores nothing.
- An unchanged state rewrites nothing and asks nothing.
- Another action on the same target, at the owner's clear direction, is not a switch.
- Leaving GOVERNED and coming back writes a new label; the old one is not revived.
- Write the label in a step of its own and see that it succeeded before any call that does the work; never send them in the same batch.

**Admission at each action start.** Every action starts through its action command. The command checks admission from the records, writes the label for GOVERNED, and shows the action with the always-on rules again. A failed or missing admission stops everything that depends on it: nothing is bypassed and no reviewer or worker is started.

**Governed commits.** Only a route's command commits governed work. A change on a governed branch that no route committed is a finding of the next action that reads the worktree (fact `git.changes`).

**No guard.** No tool guard enforces any of this. A session that must not write at all, such as an isolated reviewer, has its tools restricted when it is started (profile `reviewer`).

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

Additions to the two adopted ledger items. Held items H-R3, H-R4 and H-R5 of the mapping give the exact text against `framework.md` and the drafts that carry the whole items (`drafts/review.md`, `drafts/complete.md`).

## idea-ledger · Idea ledger

**Write rules:**
Follow-up entry. Written by any action working on this idea, without approval, and committed by that action's ordinary route. One entry per line: what was noticed, where the evidence is and the destination, which is an existing idea, an existing change or a new idea with a working name. The line stays in this ledger: nothing is copied to its destination, and no entry is written here for a line that another target addressed to this idea. An entry that names a follow-up in `of` records the owner's decision on it. For a line this idea wrote, given before the idea's close, the decision is `destination`, `started` with the session, or `dropped` with the owner's words. For a line addressed to this idea it is `dropped` with the owner's words. For an orphaned line it is `adopted`, or `dropped` with the owner's words. `of` names a line by the target that wrote it and its entry number, so it can name a line in another ledger. A line this idea wrote is undecided until such an entry or the disposition entry records its decision.
Disposition entry, added. The `outcome` is one of withdrawn, became, absorbed, superseded, realized. Every disposition entry records every other open item of the idea (`routing.close-with-a-trace`, "Other open items"): the decision for each line the idea wrote that was undecided, and applied, followed or dropped for each line it received and has not acted on. A withdrawn, absorbed or superseded entry also carries the trace table (`routing.close-with-a-trace`) and is written by the withdraw or route elsewhere route of the idea's own action. A became entry and a realized entry are written by the routes the adopted text gives them (`change.propose`'s meaning written, `change.complete`'s archived) and need no trace.

**Entries:**
- **follow-up**
  - Write: append
  - Template: `templates/idea-ledger/follow-up.md`
  - Properties: destination, evidence, of, outcome

## change-ledger · Change ledger

**Write rules:**
Follow-up entry. Written by any action working on this change, without approval, and committed by that action's ordinary route; a worker's follow-ups are written by the action that receives its return. One entry per line: what was noticed, where the evidence is and the destination, which is an existing idea, an existing change or a new idea with a working name. The line stays in this ledger, before and after the archive: nothing is copied to its destination, and no entry is written here for a line that another target addressed to this change. An entry that names a follow-up in `of` records the owner's decision on it, as the idea ledger's Write rules say. The completion entry records the decision for every line the change wrote that was still undecided at the acceptance stop, and the owner's decision on any line addressed to the change that was still open there.

**Entries:**
- **follow-up**
  - Write: append
  - Template: `templates/change-ledger/follow-up.md`
  - Properties: destination, evidence, of, outcome

The follow-up template, the same for both ledgers after the record header (held item H-R4). One entry kind carries a line and a decision on a line. A line has `of: none` and `outcome: none`. A decision names its line in `of` and repeats the line's `destination` and `evidence`; an `adopted` entry names this target as its destination:

```markdown
destination: new idea "<working name>" | idea <slug> | change <name>
evidence: <commit, file, entry or session where it can be read>
of: none | <kind> <name>, entry <n> (the follow-up line this entry decides)
outcome: none | destination | started | created | adopted | dropped

<A line: what was noticed, in one line. A decision: the session started, or the owner's words for a drop.>
```

# Facts

One new fact. Held item H-R15 of the mapping adds it to `framework.md`, and held item H-A1d-1 leaves the naming of its helper to roadmap item A1d.

## follow-ups-for · Follow-up lines for a target

**Status:**
draft

**Definition:**
**What it is.** `follow-ups-for <target>` is a read-only fact. For one idea or change it gives the follow-up lines that are addressed to it and that the owner has decided, and with them the repository's orphaned lines. It is derived on each read: it has no stored index and it writes nothing.

**Inputs.** The target's kind and name, and every idea ledger and change ledger of the repository: the ideas' ledgers on the `ideas` branch, the ledgers of active changes on the default branch and on unmerged change branches, and the ledgers of archived changes. It reads their `follow-up` entries, the lines of their review entries that name a follow-up in `of`, the review disposition entries that dispose those lines, and their completion and disposition entries. It also reads the intent entries on the `ideas` branch, for the lines an idea was created for.

**Identity.** A line is identified by the target that wrote it and its entry number in that target's ledger, never by a path. Archiving a change moves its folder and leaves that identity as it was. Evidence that names a file inside the folder of the change that wrote the line is read at that folder's archive location once the change is archived. Evidence that names a commit, an entry or a session does not move.

**What it returns.** It returns every line decided *for its destination* that names the target, less any line that a later entry resolves ("Later entries"). With each it gives the line, the target that wrote it and the link to its evidence in that target's records. A line is decided *for its destination* by a `follow-up` entry that names it in `of` with `destination`, or by the closing entry of the target that wrote it.

**Later entries.** A later entry resolves the line, and takes it out of the result, when it names the line, in `of` or in a disposition entry's "Other open items", and records one of these: applied or overtaken, in a review entry's line; `dropped` or `adopted`, in a `follow-up` entry; applied or dropped, in a disposition entry. A review disposition entry also resolves the line when it disposes the review line that names it: as applied when that line is accepted or narrowed, and as overtaken when it is rejected as overtaken. A review line that records the line left open takes nothing out, and neither does any other rejection. An `adopted` entry is itself returned for the target that wrote it, as a line addressed to that target, until a later entry there names it in `of`.

**Closed destinations.** A line follows a destination that closed and passed its content on. A line that names an idea whose disposition is absorbed, or superseded by one idea, is returned for the idea or change that took the content. A line that the disposition entry records as followed is returned for the idea or change it followed to. A line that names an idea that became a change is returned for that change. Once a change that a line has followed to is archived, the line is orphaned ("Orphaned lines"). The disposition entries are followed on each read, through as many closes as there are, and no line is rewritten.

**Orphaned lines.** Beside the lines for the target, the same read returns every decided line that no action will reach, each with the reason. A line is orphaned when its destination, named or followed to, is an idea withdrawn or realized, an idea superseded by several ideas, an archived change, a name that matches no idea or change (a renamed target), or a new idea that was never created (a line recorded `created` that no idea's intent links). An orphaned line that a later entry records `adopted` or `dropped` is not returned again.

**Who reads it.** The action command of each action on an idea or a change observes it at the action's start and pastes the result (preamble `open-items`). The three workers do not read it: the action that launches a worker passes it what it needs.

**The helper.** One helper makes the read. Naming it is roadmap item A1d's (mapping, held item H-A1d-1). Until then "Observed by" names the entry properties the fact is derived from.

**Observed by:**
`idea-ledger` › follow-up.outcome; `change-ledger` › follow-up.outcome

**Use:**
always

**Kit source:**
Owner, 2026-11-16 (Change Review correction CR-R2 of change `design-routing-follow-ups-and-focus`; its design D9, items 3 and 4, and the owner's answer O-b, "identified through normal processes"). Precedent for the read: helper `target-creation-check`, which reads every branch head, and helper `sequence-status`, which derives a status from ledger entries and stores nothing.

# Commands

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

**Who writes it.** An action command writes the GOVERNED label when admission passes, and rewrites `action` at each later admission. For DIRECT and OPERATE the agent runs `set` after the owner's yes, and again after the owner's yes to any switch. `clear` returns the session to READ-ONLY. The command checks only the shape of the label; it interprets no intent and grants nothing.

**Where it is kept.** The label belongs to the session, not to the repository, and is never committed. How a harness stores and shows it is the harness adapter's (roadmap item A6b). Where the command does not exist yet, as in the live check of this design, the label is the file `.osgk-session-label` at the root of the session's checkout, with the same lines, and the agent reads and writes that file in the command's place.

**Effects:**
Writes or removes the session's label. No repository write and no commit.

**Kit source:**
Owner, 2026-11-15 (confirmed meaning, outcome 6: "one session label written by an `osgk` command"). It takes the place of `./osgk governance.confirm-frame` and the frame's fields at cutover (`.openspec-kit/templates/agents-block.md#GOVERNED frame`, `#Submission`); the frame's provenance field is not carried (mapping, departure D3).

# Adapter

What today's Governance routing must be given at cutover so that the thirteen actions run under it. Each item names the draft text that carries it. Until cutover, today's working modes, frame confirmation and footer stay as they are in v1.

## A1 · Target kinds

The target kinds are **idea** and **change**. Today's roadmap target is an idea with a sequence, and today's improvement target is an idea left at its intent (`routing.target`, "Target kinds"). Each action's admission requires its own kind and the exact identity: the planning actions an idea, the others a change (helper `admission`).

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

Not entered on owner direction (`routing.entry-action`, "Not owner entries"): `change.write`, `review.dispose`, `research.execute`, `execute.worker`, `review.worker`. Today's `osgk-change-update` has no entry: a plan correction reaches `change.write` by `review.dispose`'s correct plan route.

## A3 · Owner feedback

Owner feedback on drafted or approved work is written as an open review line and sent to `review.dispose` (`routing.feedback`). This is the `feedback.routing` the adopted text names.

## A4 · Route elsewhere

The route elsewhere escape of `idea.intent` and `change.propose` arrives at `governance.routing` with the idea's intent and research. It is carried out by `routing.primary-idea-first`: the existing target is the primary, and its ordinary action is entered with what was passed. The idea that was routed is the other side. When it has committed records, its closing is a follow-up addressed to it, and its own action closes it with a trace once the primary has committed what it took (`routing.close-with-a-trace`). When the routed idea then takes route elsewhere again, with its trace complete, the route writes the disposition. That is the closing case: the primary already holds the content, so routing reports the close, naming the target and the commit, and enters no action. When nothing was written, nothing is recorded.

## A5 · Withdraw

The withdraw escape closes the idea as withdrawn, with a trace when it has committed records (`routing.close-with-a-trace`). Before anything is written it records nothing, as adopted. For an overlap with an item of another idea's sequence, the split the owner approves is carried out as `routing.primary-idea-first` says: each side is a follow-up to the idea it affects.

## A6 · The label in place of the frame

At cutover the session label takes the place of the confirmed frame and its submission (`routing.focus`, command `session-label`). The per-message delivery of instructions, the within-turn reminder and the session binding are not carried (owner, 2026-11-15 and 2026-10-28).

## A7 · Launches

Session launches, the planner session and new sessions are today's helper's until roadmap item A6b designs them. The outcome *start now* depends on that design (mapping, held item H-A6b-1).
