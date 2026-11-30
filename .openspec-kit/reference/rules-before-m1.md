# The rules and preamble topics before M1

This file holds every rule and preamble topic of `framework.md` as it stood before change `slim-rules-and-static-text` (roadmap item M1) reduced them. It is a reference copy for maintainers: no command reads it, no card shows it and the install does not copy it. To restore a text, copy its Statement from here into `framework.md` through a governed change.

## blocked-route · Default blocked route

**Status:**
draft

**Summary:**
Every action's one default route to review.dispose, taken when a concrete blocker stops progress.

**Statement:**
Every action has one default `blocked` route to `review.dispose`, stated here once. Blocked means that a concrete safety, access, external-state or inseparable-work condition prevents progress and no safe action within the action's current authority can resolve it, or that an owner decision, permission or direction is needed at a step whose `Stop` does not permit a stop (below); a blocker is not made valid by calling it approved.
Take it when required input is missing, truncated, inaccessible or inconsistent, rather than reconstructing or summarizing it; a prerequisite artifact the action reads that is missing is such a cause, and the action asks nothing and reconstructs nothing. Take it also when the target or the authorized entry contradicts the records; when git, identity, validation or the commit fails; when an overlap cannot be separated; when a written entry cannot be reconciled with its approval; when an interrupted write left an artifact partly written (on re-entry the procedure runs from its first step and writes only what is missing); when the command finds an incomplete correction packet at step 0; and on unbounded review coverage or missing or untrusted baseline facts, which fail closed. An isolated review that fails is not a blocked cause: `reviewer-dispatch` says what the presiding agent does by failure mode.
Return through it only when one concrete blocker remains. An owner decision, permission or direction that remains is asked only at a step whose `Stop` permits it; at any other step it is a blocker, and the blocker entry names the owner question as what would unblock it (schema §4, where a step may stop). The blocker entry gives the question exactly as the session means it and names the session that asks. The planner settles it when it may, and otherwise brings it to the owner in its own words, without changing the issue or the facts (`sessions.owner-questions`). Otherwise finish the action.
The route writes the blocker entry (what stopped, at which step, what would unblock it) to the ledger of the target the action works on: `change-ledger` for a change, `idea-ledger` for an idea. Both items declare the entry; a material planning correction found on the way is analysed into an exact proposal before the route, when possible, so `review.dispose` receives a decision to make and not a symptom.

**Kit source:**
`conversion/frame/distillation.md` G55 (R109, R995, R998a, R1447c, R1755b, R1817a, R1967); owner decision 2026-10-26 (Q1: an isolated review's failure is handled in `reviewer-dispatch`, not by the blocked route). `conversion/planning/distillation.md` G80 (R2d, R61d, R78a, R155a, R239): the five input, contradiction, failure, overlap and reconciliation causes and the return condition, merged from the planning group's statement, which no drafts file carried (PA14 catalogue merge, remediation R2+R4 part 2; the duplicates cut are in `history/adopted-drafts/frame.mapping.md`). G80's target "the routing layer" is not carried: the target is `review.dispose` (schema §6, owner 2026-10-26; frame departure F3). Re-entry from the first step: schema §6b. Conflict settled (owner, 2026-11-02, A3): G55's reading. G80's "one exact owner decision" is not carried; a lone remaining owner decision is asked at a step whose `Stop` permits it, and elsewhere is a blocker on this route (schema §4; A4a, 2026-11; owner, 2026-11-03, at Change Review: a need the action cannot meet within its scope is a genuine blocker). Which steps may stop for it: only a step whose `Stop` permits (schema §4, A4a, 2026-11; owner, 2026-11-02, STATUS decision log (2), restated 2026-11-03: "a non blocking stop is only possible when the action itself requires or allows user input").

## context-rules · Context rules

**Status:**
draft

**Summary:**
Read every input from the repository at the observed commit, never from memory; a route carries only what its Information names.

**Statement:**
Context rules that hold for every action, stated once. Read every artifact and record from the repository at the commit the command observed, never from conversation memory: a dependency artifact seen earlier in the session is re-read from disk before it is used, because it may have changed. A route passes only what its Information names: the owner's actual words where the receiver needs them, the handoff point and, where the receiving action accepts them, specific questions, issues or initial ideas; it carries none of the sending action's limits, gates or disclaimers, and no scope, files, tasks, procedure or plan content, which the receiver takes from the repository. The receiving action takes its authority and restrictions from its own definition, the recorded approvals and the records, never from the route. An isolated reviewer receives no presiding-agent summary, claim map, risk list or conversation; it reads the products, the diff from the baseline and the evidence itself. Whether a review is isolated is decided by `review.isolation`, named by the `Isolation` field of the two gate review actions, `review.planning` and `review.delivery`, and never by a review step; the profile's model and reasoning are chosen by `model-roles` and never change that decision, and no agent decides its own session.

**Kit source:**
`conversion/frame/distillation.md` G56 (R226, R248, R874, R906, R914, R1018, R1042, R1088, R1120, R1127, R2292). Schema §6a; the gate actions' `Isolation` field: schema invariant 16.

## record-header · Record header

**Status:**
draft

**Summary:**
The key: value header the record-header helper writes at the top of every entry.

**Statement:**
Every entry starts with the record header, which the command writes through the `record-header` helper; the agent writes the body under the template's headings. The header is a block of `key: value` lines, one record with the entry's declared properties. Its lines, in order: `entry` (ledger entries, numbered chronologically within their ledger) or `version` (artifact entries); `kind`; `record`; `idea` or `change`; `action`; `route`; `date`; `session`; `source` (what the action read or worked on); `purpose` (what it set out to do and why); `authority` (the owner's words it rests on, or none needed); `base` (the commit observed at entry); `summary` (the result in one line); then the entry's declared properties in the same block, so the whole block is one queryable record. The heading names the number, the kind, the action and the route; the date is a field, not the heading. Sequence items carry their fields as `key: value` lines under the item heading, so ideas, sequences and their items, and changes are all observable from their front matter.
The base commit every entry carries is the commit the command observed at entry, distinct from the trusted checkpoint the route committed. The approval an entry rests on is preserved in the entry itself, as the owner's words and the sequence they authorized, and no separate confirmation artifact exists; an earlier owner message is reused as the approval only when it covers the exact explanation and sequence. What an action declares before it writes (the authorized entry, the authority evidence, the workflow and gate, the approved scope, the branch and the checkpoint) is this header plus the route's commit and trailers; the working mode and the target are the session label's (`session-label`).
An owner direction about what must happen at a later boundary is carried as the approval recorded on the entry that boundary's step reads (for example the review entry's `execution-approved` property), applied and discharged when the boundary is reached and never copied into a route; a current-session stop, hold or no-write direction lives in the session and needs no record; no directive registry exists; a receiving action checks the exact predecessor result and its own gate under the unchanged originating authority even when the entry names differ.

**Kit source:**
`conversion/frame/distillation.md` G57 (R336, R622, R1814a). `conversion/planning/distillation.md` G81 (R45d, R50c, R51–R58, R113–R121, R133c, R506b, R1216): "the header the command writes", the reuse of an earlier owner message as the approval, and the pre-write declaration (the kit's declaration of working mode, target, authorized entry, authority evidence, workflow and gate, approved scope, branch and checkpoint) as the header plus the route's commit and trailers, merged from the planning group's statement, which no drafts file carried (PA14 catalogue merge, remediation R2+R4 part 2; the duplicates cut are in `history/adopted-drafts/frame.mapping.md`). The header's shape: owner decision of 2026-10-27 (STATUS decision log; planning decision row R1216), which both statements already carried.

## findings-route · Default findings route

**Status:**
draft

**Summary:**
Every action's one default route to review.dispose, taken when its review entry has an open line.

**Statement:**
Every action has one default `findings` route, a re-route to `review.dispose`, stated here once. Consecutive review steps run as one batch. An `open` line stops the procedure at the first non-review step after it, and the findings route leaves there; the agent does not carry a known prior finding into an approval or a write. No terminal route is taken while a line is open. Local findings never interrupt: they are corrected in place and the line is marked `corrected`. `review.dispose` receives the whole review entry, so a batch's open lines are disposed together. An owner decision, permission or direction needed at a step whose `Stop` does not permit a stop is not a finding: it is a blocker and takes the `blocked` route.

**Kit source:**
Schema §3 (review: batches and interruption), §3a, §6 (the default `findings` route) and invariant 14. Schema §4, where a step may stop (A4a, 2026-11; owner, 2026-11-03: an owner need at a step that cannot stop takes the blocked route). Added as a preamble topic at A3 (owner, 2026-11-02; B1 card question: the default route and the open-line stop had no topic).

## how-to-work · How to work an action

**Status:**
draft

**Summary:**
The order of work for any action: rules, procedure, entries, route.

**Statement:**
1. Read the always-on rules first.
2. Follow the procedure step by step. At each step, check the rules and facts it references.
3. Write each entry under its template, with the header the `record-header` topic describes.
4. Finish by taking the route the procedure selects.

**Kit source:**
The "How to work this action" text B1b accepted (`openspec/changes/archive/2026-10-29-runtime-card-efficiency/cards/baseline-v2.md`), without its card-layout pointers, which are C1's. Added at A3 (owner, 2026-11-02; B1 card question: text written only for the card needs a design source).

## how-to-read-a-step · How to read a step

**Status:**
draft

**Summary:**
What each step type and step field means; the glossary for agents.

**Statement:**
Each step in a procedure has a type, a label, a sentence and fields.
Step types:
- **observe** reads something and changes nothing.
- **judge** applies rules to facts and settles something. Without `Options` it develops content, usually with the owner; with `Options` it chooses among them.
- **review** checks the output of earlier steps and adds its line to the action's review entry. It has no Options and no Stop: it reports, and `review.dispose` decides.
- **act** changes the working tree as the action's work (writing an artifact in place, implementation). It never commits.
- **delegate** hands a bounded task to another session and waits for its return.
Fields:
- `Ref`: the facts, rules and helpers the step uses, by id; a `Ref` of `steps` names an earlier step. A helper is a command the step may run to read a fact.
- `Of`: the earlier steps whose output a review checks.
- `Against`: the catalogue entries the product is checked against.
- `Produces`: the record entry the step drafts or writes.
- `Mutates`: what changes, as a class.
- `Options`: the possible answers.
- `Stop`: `always`, or `only if <condition>`.
- `Ask`: what the owner is asked: approve an entry or thing, choose among options, or answer a question.
- `Blocked if`: a condition that takes the blocked route.
- `Invokes`: the worker action a delegate step starts; each unit it opens starts the worker with the worker's own Context.
- `Passes`: the information handed to the worker.
- `Expects`: the drafts the worker leaves.
- `Then`: what the action does with the worker's result.
An action's Notes and every Kit source are provenance for maintainers; they are not part of what the agent runs and are not rendered for it.

**Kit source:**
The "How to read a step" text B1b accepted (`cards/baseline-v2.md` in the archived runtime-card-efficiency change), which quotes schema §3 and §4; the `delegate` type and its four fields are added from schema §3 (`delegate`), since this topic covers every action; the last sentence answers the B1 card question whether Notes are for the agent. Added at A3 (owner, 2026-11-02; B1 card questions: a design source for card-only text, and a glossary of step types and fields).

## open-items · Open items addressed to this action

**Status:**
draft

**Summary:**
The open lines routed to this action, pasted with it and applied as its own findings.

**Statement:**
Every action command observes one always-used fact, stated here once: the open items addressed to this action. It holds the lines `review.dispose` accepted and routed here, each with the entry it corrects, its class (fidelity or substance), its reach and the exact realization the disposition accepted where there is one; any blocker that stopped this action; the open follow-ups for this target (fact `follow-ups.open`); and the lines the command derives itself by comparing each entry this action reads, at the base commit recorded on the action's own latest Record, with that entry now, together with the diff (for example a proposal and design newer than the specs and tasks). The command pastes them with the action, so a fresh session reads them exactly as the continuing session does, and nothing is taken from the conversation or briefed again.
The pasted block opens with a header line naming the case: a first run; a correction routed to this action; or inputs changed since this action's last records. It ends with a one-line list of the other open lines on the same change and the action each is addressed to, so an intermediate action sees what is coming without acting on it.
The agent treats each item as a finding of this action. It applies only the lines routed here and never assesses, disposes or confirms them again. A follow-up for this target is the exception: it is input to verify, which the action takes up or leaves open as below. The open items are the action's input, not a start marker: on every entry, first run or not, the action runs its procedure from the first step, and each step confirms the record the items do not touch or remakes the one they do, so a later judgment always has everything before it as context and the unaffected meaning, decisions, documentation entries and evidence are preserved. An approval stop is not re-asked when what was approved is unchanged, unless an open item routed to it is an owner question for that stop; then the stop asks it (schema §4). The items are applied together, as one batch, in the one commit the route makes. The record header on everything written says the action was entered from `review.dispose` and names the authority the correction rests on.
**Follow-ups for this target.** The open items also hold the open follow-ups for the action's target (fact `follow-ups.open`): each with its id, its one-line summary, where it came from and its analysis note. The command pastes them at the start of every action on the idea or the change, under a heading of their own, separate from the review lines that `review.dispose` routed here. A follow-up that is `unconfirmed` is not shown. The three workers (`research.execute`, `execute.worker`, `review.worker`) are shown none: the action that launches a worker tells it what it needs to know from them. The follow-ups are read and written through command `follow-up` and fact `follow-ups.open`.

**What to do with one.** Treat a follow-up for this target as input to verify, not as a finding to apply. Take it up within this action's own procedure and approval: check its analysis note and its evidence as claims, and write no copy of them, because the follow-up's file stays the record. A change to the objective, the sequence or the plan is developed and approved here. Then settle it with the helper:

- run `osgk follow-up done` with what took it, when this action has carried it out; at `change.propose`, when the change's proposal and design take it; or at `change.write`, when the change's plan takes it;
- run `osgk follow-up drop` with the owner's words, when the owner agrees that it is not needed;
- or leave it `open` and say so. It is shown again at the target's next action.

**During execution.** `change.execute` does not take up a follow-up for its change. A new one goes to `review.dispose` by the blocked route (preamble `follow-ups`, "During execution"). `review.dispose` verifies it as it verifies a finding. When a follow-up changes the plan, the plan is corrected before execution resumes, and the action that makes the correction runs `done`. One that concerns only the delivery stays `open` for `review.delivery`, and execution resumes. `review.delivery` verifies it with the delivery: when the delivery carried it out, run `osgk follow-up done`, naming the change and the delivery commit. One the delivery did not carry out stays `open` for the acceptance stop.

**Before a close.** A change is not archived while a follow-up for it is `open`. An idea settles every open follow-up for it when a change is proposed from it, except one that belongs to a later item of its sequence or to the sequence itself, and before it closes (`routing.follow-up-outcomes`, "The closing rule", "An idea that becomes a change" and "Closing an idea").

**Kit source:**
`conversion/change/distillation.md` G40 (R9c, R14b, R29a, R41a, R42f, R43a, R84b, R95b, R104a, R108a, R126a); schema §6b (owner, 2026-10-26); STATUS 2026-10-26 ("the preamble's open-items fact"). The kit's packet fields, record names and label classes are cut as G40 records (M4, M8). Remediation C (2026-10-27): the whole procedure runs on every entry and the approval stop is not re-asked when unchanged (owner, AU2), except for an owner question routed to it (schema §4; A4a, 2026-11); the header line, the downstream list and the overtaken resolution (owner, the several-findings rule of 2026-10-27); the start-step sentence of 2026-10-26 is retired. The paragraphs on follow-ups: owner revision, 2026-11-15 (confirmed meaning, outcome 4), as the owner changed it on 2026-11-16 after Change Review round 3 (design D10 of change `design-routing-follow-ups-and-focus`, items 4 and 5): a target's actions start with the follow-ups that are for it. Changed by the owner's answers after Change Review round 4 (design D11): the evidence is checked and not copied (for-owner Q13); an idea's follow-ups are settled when a change is proposed from it (Q12); `review.delivery` marks a delivered follow-up done (round 4 Review Finding 2). Changed by design D12: at `change.propose` the proposal and design take a follow-up, and at `change.write` the plan does (the review of D11, Review Findings 1 and 4).

## follow-ups · Follow-ups

**Status:**
draft

**Summary:**
Anything noticed that belongs to another target is noted as a follow-up: one small file in the project's follow-up list, written through `osgk follow-up`, confirmed by the owner, and shown to its destination at the start of that target's next action.

**Statement:**
**What a follow-up is.** A follow-up is something noticed during work that belongs to another target. Each follow-up has one primary target, the target that receives it: an existing idea, an existing change, or a new idea with a working name. Each follow-up is one file in the project's follow-up list (information `follow-ups`). It has a one-line summary, where it came from, its primary target, a status and an analysis note. The primary target is also called its destination. An open follow-up whose primary target is a new idea not yet created is a proposed idea. Noting a follow-up switches no target, runs no other action and adds nothing to this target's scope.

**Choose the primary target.** Before you add a follow-up, decide its primary target, and never leave it undecided. Check the existing ideas and the active changes (each idea's summary, fact `idea.summary`; the active changes, helper `active-changes`) and the proposed ideas (`osgk follow-up list --new-idea`). If one of them already covers the item, that one is the primary target. For a proposed idea, name it by its working name (`new idea: <its working name>`), so that the item joins it. If none does, the primary target is a new idea, unless the item belongs to another repository ("Another repository"). The owner confirms the choice when asked about the follow-up ("Asking" and "A new idea"). Other targets the item touches are its related targets: they are context only, and they do not receive it.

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

Write "not applicable" under a heading that does not fit, such as the likely cause of a new idea that fixes no defect.

**The owner raised it.** When the owner's message contains the item, or the owner has told this session to note such items for that target, add the follow-up with the owner's words. Tell the owner in one sentence, "Noted for X: …", and carry on. If the owner names another target, run `osgk follow-up point` to it with their words. If the owner answers "drop", run `osgk follow-up drop` with their words. If the owner answers "now", do as "Start now" says. An instruction to note such items holds for this session and for the target the owner named. It is not stored.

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

**In every action.** Any action may add or change a follow-up, when there is something to note or to settle. Command `follow-up` says where a draft is written and how the route commits it. The default branch's `.gitignore` lists `/ideas/` and `/follow-ups/`, anchored at the repository root, so a draft never reaches the default branch. `git status` does not list paths under `/ideas/` and `/follow-ups/`, so neither fact `git.changes` nor the rule "Governed commits" sees them. The next action reads the draft paths themselves and reports what is uncommitted as a finding, and the owner decides what to do with it.

**What carries it.** This rule reads and writes through command `follow-up` and fact `idea.summary`; its writes are the record template's and the route's.

**Kit source:**
Owner, 2026-11-15 (roadmap source direction, "Follow-ups"; the change's confirmed meaning, outcome 2), as the owner changed it on 2026-11-16: by Change Review correction CR-R2 (the change's design D9, of which items 7 to 9 stand) and then after Change Review round 3 (design D10, items 1 to 6, 8 and 11; the owner's comments and questions are Parts A and C of the change's `evidence/2026-11-16-cr3-owner-comments-packet.md`). The note's headings are the owner's answers after Change Review round 4 (design D11). The primary target and the proposed ideas are the owner's direction after the review of D11 (design D12). Like the blocker entry of the default blocked route, the record is stated once here and is listed in no action's Records (mapping, held item H-R13). Two paragraphs that made a rule every session carries agree with design D10 inside an action were removed at adoption, because `routing.primary-idea-first` and `routing.feedback` now say it themselves (mapping, "Reconciling sentences"); the last two sentences of "During execution" stay, as the rule for a follow-up. The common-purpose paragraph is in the static instruction file with the rest of this topic, as change `weight-design-catalogue` decided (its design D2; schema §8b); moving an active change under a new sequence is not designed (mapping, held item H-X2 and open question O12). Item A4 of `docs/cutover-adapter.md` describes the route elsewhere path ("Common purpose", step 1). How a session is started in another repository is roadmap item A6b's (mapping, held item H-A6b-8). `evidence/2026-11-15-simplest-design-review.md` Q1. Held rows: `history/adopted-drafts/routing.mapping.md`, "Rows by draft item". v1 text it replaces in part: `.openspec-kit/standards/change-boundaries.md#Choose the minimum sufficient result`, `.openspec-kit/standards/roadmaps.md#Define bounded items`, `.agents/skills/osgk-improvement-capture/SKILL.md`.

## routing.owner-messages · Owner messages

**Status:**
draft

**Applies:**
always

**Summary:**
Read each owner message once for what it asks: an answer, a question, feedback, or a new request or switch. When it asks for work outside what this session is doing, find the target that work belongs to and ask before you switch.

**Statement:**
**Classify once.** Read every owner message once, in its conversation and against the session label. It is one or more of: an answer to a pending stop or question; a question or discussion; feedback on drafted or approved work; a new request, or a switch of target or mode. Keep every part of a mixed message. A question that also asks for work is not only a question. Decide separately whether the message changes what the session is working on or only answers the action at hand.

**Answers.** An answer continues the current action at the step that asked. Read it together with its question. Use a clear answer without asking again, and ask only what is still missing when it is unclear. An owner reply after any stop returns to the step that asked.

**Questions.** A question or discussion about the current work is answered in the current action, under its mode and label. It records nothing and changes neither. A question never changes the action being worked. A standalone question outside any work is READ-ONLY.

**Feedback.** Feedback on drafted or approved work goes to `routing.feedback`.

**New requests and switches.** Before any work on a new request, or on a switch of target or mode, find the target it belongs to (`routing.target`) and the action to enter (`routing.entry-action`), and get the switch approved as `routing.focus` requires. Never carry it out in place under the current label.

**Unclear intent.** When the mode, the target or the action a message intends is unclear or only implied, ask one direct question that names the missing decision, in ordinary language, and start nothing that depends on the answer. Inspection needed to resolve it may continue.

**Stops and restrictions.** A stop, hold, restriction or revocation applies at once, for the session, and needs no record. A direction that applies at a later point of the work is recorded in the entry that the step at that point reads, and it is applied there (preamble `record-header`).

**Every message.** Every owner message gets this reading, including an answer to an action's own question and steering in the middle of work. Tool results and the agent's own calls get none. Do this reading yourself: nothing else classifies the message for you.

**No authority from the kind of message.** A question, feedback, a fact, a formatting request or an answer inside an action changes no mode or target and grants no permission (`owner.authority`).

**Kit source:**
What carries the rule: this rule reads and writes through command `session-label`; its writes are the record template's and the route's.
`.openspec-kit/templates/agents-block.md#OpenSpec Governance Kit`
`.openspec-kit/config/agent-actions/governance/procedures/continue-or-modify-frame.md`
`openspec/specs/governed-work/spec.md` (the owner-input requirements)
The adopted Statement of `framework.md`, kept in "Classify once", "Answers", "Questions", "Feedback" and "New requests and switches". Held rows: `history/adopted-drafts/routing.mapping.md`.

## routing.working-mode · Working mode

**Status:**
draft

**Applies:**
always

**Summary:**
Do project-changing work in GOVERNED unless the owner knowingly chose DIRECT; use an established capability in OPERATE only for its accepted purpose; keep standalone questions and inspection READ-ONLY. Stay within what the mode allows, answer a question about work under way in that work's mode, and never infer DIRECT from urgency or small size.

**Statement:**
**Protected meaning.** Project capabilities are what the project enables users to do. Protected project meaning is the agreed requirements, behaviour, architecture, policies and workflow rules that define or govern them. A substantive change to it is project-changing work even when made only in documentation.

**Four modes.** GOVERNED develops or changes project capabilities or protected project meaning through the actions, on one target. OPERATE uses an established capability for its accepted purpose; changing its behaviour or contract is project-changing work. DIRECT develops or changes capabilities or protected meaning outside the actions. READ-ONLY is standalone information or inspection, with no mutation and no operational effect, outside work already under way in another mode. Only GOVERNED has a target.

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

**Kit source:**
What carries the rule: this rule reads and writes through command `session-label`.
`.openspec-kit/templates/agents-block.md#Working mode`
`.openspec-kit/templates/agents-block.md#Working mode guidance`
`.openspec-kit/templates/agents-block.md#OPERATE working mode`
`.openspec-kit/templates/agents-block.md#DIRECT working mode`
`.openspec-kit/templates/agents-block.md#READ-ONLY working mode`
The adopted Statement of `framework.md`, kept in "Recommend GOVERNED" and "DIRECT". Held rows: `history/adopted-drafts/routing.mapping.md`.

## routing.target · Target

**Status:**
draft

**Applies:**
always

**Summary:**
Work on the target the owner means, and say which it is. Take it from the owner's direction, never from the branch, and look for an existing target before you create one.

**Statement:**
**From the owner's direction.** Identify the target, its kind and the repository it belongs to from the owner's direction. Branch and repository state can help read a reference such as "the current change"; they never establish intent or permission.

**Target kinds.** A target is an idea or a change, new or existing.

**One target.** Each action works on exactly one target. A change belongs to one idea, as its single change or as one item of its sequence. Several changes may be active when their outcomes do not conflict.

**Resolving a reference.** A named target is used. Otherwise take it from the conversation, or from the repository when only one candidate exists among the records and the active changes (`active-changes`). When it is still ambiguous, ask: list the few most recently changed candidates, each with its name, its status and when it last changed, and recommend one. Always say which target is being used and how to choose another.

**Evidence on demand.** Read the project inventory and the ideas' summaries (facts `project.inventory`, `idea.summary`) when evidence is needed to identify a target or tell candidates apart, not for every message or every named target. Facts are evidence, never permission.

**Existing target first.** When the intent matches or closely relates to an existing idea or change, suggest working on that target and the route to it, and never write a competing one. A name that already exists is continued or renamed on the owner's choice. When a request touches several ideas at once, follow `routing.primary-idea-first`.

**Overlapping targets.** When the target overlaps another active idea or change, in outcome, the files it writes, decisions, proof or dependencies, say so before entering. The owner sequences, combines or separates them (`planning.unique-meaning`), and what belongs to the other target is a follow-up.

**Before creating a target.** Before you create anything for a new idea or change, check afresh, without writing, that no target already has its name (helper `target-creation-check`). An exact collision, active or archived, stops creation until the owner decides to reuse or rename. A related target with a different name is reported for the owner's judgment. Do not run this check for work on an existing target, and a clear result grants nothing else. For a change, the check runs at `change.propose`'s `write-meaning` only on a first run, and the change's own branch, as `write-meaning` defines it, is reuse, not a collision; on re-entry the check does not run.

**The repository.** Decide which repository owns the target before naming a path or writing: the project's own, or the Governance Kit's for the kit's own behaviour. When ownership or the kit repository's identity cannot be resolved, stop, give the owner the item with sensitive detail removed to take there by hand (a sanitized manual handoff), and do not record it in this repository instead. A target found in the wrong repository is corrected by moving it, with an approval for that move, never by a second copy.

**Strategy.** Strategy (priorities, order, dependencies across changes) goes to an idea with a sequence, never into a change. A strategic request made during other work is a follow-up or a switch, and it leaves the current target as it is.

**Kit source:**
What carries the rule: this rule reads and writes through command `target-creation-check`.
`.openspec-kit/templates/agents-block.md#Target`
`.openspec-kit/standards/improvement-proposals.md#Choose the repository before capture`
`.openspec-kit/standards/roadmaps.md#Develop strategy separately`
`.openspec-kit/standards/roadmaps.md#Decide whether a review response changes the roadmap`
`.openspec-kit/standards/operations-and-handoffs.md#Check duplication before creating a target`
The intro of each generated `openspec-*` skill (which change a request targets)
The adopted Statement of `framework.md`, kept in "From the owner's direction", "Existing target first" and "Strategy". Held rows: `history/adopted-drafts/routing.mapping.md`.

## routing.entry-action · Entry action

**Status:**
draft

**Applies:**
always

**Summary:**
On the owner's direction, enter the action furthest along the target's workflow that its records admit now, and say which it is before you start. Do not start work from repository state or your own choice, and do not restart an action because its name was recorded at entry.

**Statement:**
**Latest admitted action.** Enter the latest admitted action of the target's workflow: the action furthest along the workflow that the target's records allow to start now, not the action run most recently. Enter another admitted action only when the owner asks. Choose the action from what the owner wants to do with the target, with the entry table (item A2 of the kit's `docs/cutover-adapter.md`). When several items of a sequence are admitted, offer the earliest and let the owner pick another. A closed idea admits nothing: new work is a new idea, and an idea that became a change is routed as that change.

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

**Kit source:**
What carries the rule: this rule reads and writes through command `session-label` and command `admission`.
`.openspec-kit/templates/agents-block.md#Authorized entry`
`.openspec-kit/templates/agents-block.md#Entry routes`
`.openspec-kit/standards/review-and-response.md#Enter the owning review`
`.openspec-kit/templates/agents-block.md#GOVERNED working mode`
`docs/routing-table-draft.md` (the owner's entry list of 2026-10-21 and 2026-10-22: the latest admitted action, the earliest admitted item, closed ideas, and confirmation before work; its admission evidence is the helper `admission`'s, not this rule's)
The adopted Statement of `framework.md`, kept in "Latest admitted action" and "Nothing starts itself". Held rows: `history/adopted-drafts/routing.mapping.md`.

## routing.feedback · Owner feedback

**Status:**
draft

**Applies:**
always

**Summary:**
Record the owner's feedback on drafted or approved work in their own words, as an open line for `review.dispose` to decide. Do not apply feedback as an instruction: it grants no authority to correct anything.

**Statement:**
**An open line.** Owner feedback on drafted or approved work (an intent, research, a sequence, a plan, a delivery) is written as an open line of a review entry in the target's ledger, in the owner's words and marked as the owner's, apart from the review's own findings. It is routed to `review.dispose`, which verifies it against the whole target and accepts or narrows it. A request for a simple explanation is a question, not feedback.

**No authority.** Feedback grants no authority to correct anything. If anything is corrected, `review.dispose` decides the correction and routes it to the action whose work it changes (`review.correction-routing`). The action that happens to receive a question or feedback never applies it as it stands.

**During execution.** Owner input during unfinished execution is kept the same way. `review.dispose` decides what the input touches, and execution continues with the rest. Input that would change the plan reaches `change.write` only by the **correct plan** route of `review.dispose`.

**A specific revision.** An owner request for a specific revision of written work ("the design now uses X") is feedback: it is written as the open line, with the revision as its requested remedy.

**Another target.** Feedback about a target other than the one being worked on is noted as a follow-up for that target, and the owner is told. Only a request to work on that target now is a switch (`routing.owner-messages`, "New requests and switches").

**Reopening a decision.** Reopen a recorded decision only when its evidence or its recorded trigger changes, never because time has passed. Reopen it as owner feedback, or as a finding against the entry that holds it.

**Kit source:**
What carries the rule: this rule's writes are the record template's and the route's.
`.openspec-kit/standards/review-and-response.md#Enter the owning review`
`openspec/specs/governed-work/spec.md#Requirement: Reviewed-target input enters Stage 2 while explanations may stay read-only`
`openspec/specs/change-execution/spec.md#Requirement: Unfinished-delivery feedback is preserved and routed by its effect`
New item: the `feedback.routing` that `framework.md`'s `routing.owner-messages` and `review.dispose` name. Held rows: `history/adopted-drafts/routing.mapping.md`.

## routing.primary-idea-first · Primary idea first

**Status:**
draft

**Applies:**
always

**Summary:**
When a request touches several ideas, work it in one idea, name that idea, and note what the request means for each other idea as a follow-up for it. Never write into several ideas from one action.

**Statement:**
**Reading related ideas.** Read every idea's summary and each sequence's item status (facts `idea.summary`, `sequence.item-status`) and the active changes (helper `active-changes`). Open in full only what plausibly overlaps, and leave the rest unread and unchanged. Judge each as overlapping, related but separate, or unrelated, and record the candidates compared and the reason for each judgment in the action's review entry. Store nothing about the relationships anywhere else.

**Primary idea first.** When a request touches several ideas, pick the primary: for a merge, the idea that keeps the content; for anything that creates a new idea, the new one. Say which it is and why, and enter its ordinary action.

**The other sides.** Each other side is a follow-up for the idea it affects: what that idea gains, loses or is closed for, with the evidence. Note each one as any follow-up is noted (preamble `follow-ups`). The affected idea's own action starts with the follow-up, verifies it and settles it under its own approval (preamble `open-items`).

**Using another idea's substance.** Content taken from another idea is named in the approval of the action that takes it. The idea it came from never stays as it was: a follow-up addressed to it says what was taken, and that idea is rewritten to what remains or closed with a trace (`routing.close-with-a-trace`). Evidence is reused by link, not copied.

**Unclear primary.** When more than one idea could own the request, or the overlap is unclear or split between ideas, stop for the owner with the candidates compared, the reasons and one recommendation, and write nothing.

**Outside a sequence.** Work that an existing sequence covers, or that contributes to its objective, is entered as that sequence's item. It is treated as standalone only on the owner's explicit decision, made after they have seen the relationship, order, dependencies, overlap and risks. The decision is recorded in the change's origin entry and changes nothing else.

**Kit source:**
What carries the rule: this rule's writes are the record template's and the route's.
Owner revision, 2026-11-15 (confirmed meaning, outcome 5: no separate related-ideas action). It departs from the published roadmap text of A6a ("one small planner action"); the mapping records the departure.
`.openspec-kit/standards/improvement-proposals.md#Inspect relevant proposals and roadmaps`
`.openspec-kit/standards/improvement-proposals.md#Disposition packets used in planning`
`.agents/skills/osgk-change-initiate/SKILL.md#Qualify the roadmap relationship`
Held rows: `history/adopted-drafts/routing.mapping.md`.

## routing.close-with-a-trace · Closing an idea: close with a trace

**Status:**
draft

**Applies:**
pasted

**Summary:**
Close an idea only when its trace table shows where every part of it now lives, or that the owner approved dropping it. Do not let content disappear because its idea was absorbed, withdrawn or superseded.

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
Owner revision, 2026-11-15 (confirmed meaning, outcome 5, *close with a trace*); "Primary first, then close" and "Other open items" as the owner changed them on 2026-11-16 after Change Review round 3 (the change's design D10, item 4); `evidence/2026-11-15-simplest-design-review.md` Q2 ("Content-trace rule, made checkable"). The meanings of absorbed, withdrawn and superseded are the owner's answer to for-owner Q4 after Change Review round 4 (design D11). `templates/idea/intent.md`, `templates/idea/sequence.md` and the research report entry give the rows: every heading of the two templates except the sequence's "Owner approval". Cited by `idea.intent` (`approve-and-pursue-now`) and, by held item H-R6, `change.propose` (`approve-meaning`). The template block is held item H-R5 of the mapping. Item A4 of `docs/cutover-adapter.md` describes the route elsewhere path ("Primary first, then close"). Held rows: `history/adopted-drafts/routing.mapping.md`.

## routing.follow-up-outcomes · Settling follow-ups

**Status:**
draft

**Applies:**
pasted

**Summary:**
At a stop, list the unconfirmed follow-ups this target raised and ask the owner one question about them all; ask about each only once. Close no change or idea while one of its follow-ups is unsettled.

**Statement:**
**At a stop.** With the stop's own question, list the unconfirmed follow-ups this target raised (`osgk follow-up list --origin <target>` shows them), grouped by the target each is for, and ask one question: "May I note these for X?" One yes confirms them all: run `osgk follow-up point` for each, which makes it `open`. The owner may answer any one differently. If they name another target, run `point` with that target. If they say no, run `drop` with their words. A follow-up that is already `open` is not asked about again.

**The closing rule.** Do not archive a change or close an idea while a follow-up it raised is `unconfirmed`. The stop that closes it asks about them as "At a stop" says, and none is left when the stop is passed. `change.complete` also does not archive while a follow-up for the change is `open`.

**Follow-ups for a closing change.** At `change.complete`'s acceptance stop, list each follow-up for the change that is still `open`. The owner answers each one: drop it, in their words; point it at another idea or change; or "not accepted", which sends the follow-up to `review.dispose` with that answer. A follow-up that appears after `ready-to-archive` has checked stops the close: the action leaves by its blocked route, and the owner is asked at the acceptance stop on re-entry.

**An idea that becomes a change.** At `change.propose`'s approval stop, list every open follow-up for the idea and settle each one there, with the owner's yes. Once the change is written, run `done` for each one the change's proposal and design take, naming the change. The design names the id of each one it takes, as a link, so that the reviews can trace it. Point one that belongs elsewhere at that target, and drop one that is not needed, with the owner's words. None is passed on to the change. The one exception is an idea with a sequence, which stays open for the other items of its sequence: a follow-up that belongs to a later item, or to the sequence itself, stays with the idea, and the stop names the item or the sequence. When the approval closes the idea, record the answers as "Closing an idea" says.

**Closing an idea.** An idea that closes, as absorbed, superseded or withdrawn, settles every open follow-up for it at the stop that closes it. For each one, run `done`, when the close itself carries it out; `drop`, with the owner's words; or `point`, to the idea or change that took the content. Record each in the "Other open items" section of the disposition entry (`routing.close-with-a-trace`). An idea that becomes a change settles them as "An idea that becomes a change" says, and points none at that change. One whose sequence is realized settles them as this paragraph says.

**Orphaned follow-ups.** A follow-up is orphaned when it is `open` and its destination will never be worked on. That is so when its destination is a closed idea, an archived change, or a name that matches no idea, no active change (`active-changes`) and no archived change. A change still in planning is active, so a follow-up for it is never orphaned. A change withdrawn after it was created counts as active until `branch-cleanup`, on the owner's release, has moved its tip to `archive/change/<name>` and removed `change/<name>` (`active-changes`): only then do its open follow-ups become orphaned. A proposed idea is never orphaned: it stays proposed until it is taken in, made into an idea or dropped ("Proposed ideas"). A follow-up left for a closed idea is orphaned even when another target took that idea's content: it does not move to that target by itself.

**Cleanup.** List the orphaned follow-ups for the owner at three moments only: at `change.complete`'s acceptance stop, before the archive; at the stop that closes an idea or confirms its sequence realized; and in the cleanup that ends any other route that integrates a branch into the default branch (`sessions.cleanup`). Do not list them at any other time, such as the start of an action.

**A cleanup answer.** Run `osgk follow-up list --orphaned` and show the owner each one with a recommendation: drop it, or point it at a target that will take it. Apply the answer to the follow-up itself: `drop` with the owner's words, or `point`. The route that archives or closes commits the answers. Write nothing about them in this target's ledger. One the owner leaves unanswered stays `open` and is listed at the next cleanup. An answer that comes after that route has committed is applied in the same way, and waits for the next route's commit.

**Proposed ideas.** A proposed idea is an open follow-up whose primary target is a new idea not yet created. `osgk follow-up list --new-idea` gives them. Bring one forward only when it aligns with the work. Assess that only where an action already compares the work with related targets: `idea.intent` (`read-context` and `review-objective`), `change.propose` (`review-solution`) and `review.planning` (`objective-sound` and `solution-follows`), and when a follow-up is noted (preamble `follow-ups`, "Choose the primary target"). When a follow-up is noted, the comparison only finds whether a proposed idea already covers the item; if one does, the item joins it, and nothing else is brought forward. Do not list or review unrelated proposed ideas at a planning stop.

- **Alignment.** Compare each proposed idea with what the owner says they want to work on. Bring forward those that align with it, connect to it or overlap it, and say how. The related targets in their notes help.
- **Overlap.** Make every overlap of one brought forward intentional and managed. Recommend one of three: take it in; keep it separate, with the boundary between them stated in what is being planned; or drop it, with the owner's words. The owner decides at the planning stop. An overlap whose boundary the records of what is being planned already state is not raised again unless something has changed. At `review.planning`, an aligned proposed idea whose overlap is not managed is a finding.
- **Taking one in.** At `idea.intent` and `idea.propose-sequence`, point one that the idea or its sequence takes at that idea, with the owner's yes. At `change.propose`, run `done` for one that the change's proposal and design take ("An idea that becomes a change"). Creating an idea for one points the follow-up at that idea. Taking in one that was kept separate earlier also revises the boundary stated then.

**At the close.** The closing message of a change or an idea lists every follow-up it raised, numbered, each with the target it is for (`osgk follow-up list --origin <target>`). Put first, as next steps, those the owner said to take up once this closes, each with the action that would take it. Find what the owner said in each follow-up's `authority`, which `list` returns. Then propose, as next steps too, one for each proposed idea that this target raised: "Create idea <working name>?", with `idea.intent`. The proposal does not hold the close. One the owner does not take up stays a proposed idea. It is brought forward again when later planning finds it aligned ("Proposed ideas"), or at a cleanup, once its origin has closed and nothing has taken it up (`sessions.cleanup`). The owner's reply is an ordinary owner message. Each next step the owner chooses is started through its ordinary action.

**What carries it.** This rule reads and writes through command `follow-up`.

**Kit source:**
Owner revision, 2026-11-15 (confirmed meaning, outcome 4), as the owner changed it on 2026-11-16 after Change Review round 3 (the change's design D10, items 3, 4, 6 and 7, with its clause table). D10 replaces the decisions and the `outcome` values of Change Review correction CR-R2 (design D9, items 1 to 6). Changed by the owner's answers of 2026-11-16 after Change Review round 4 (design D11): "An idea that becomes a change" (for-owner Q12), the review of proposed ideas (owner, the same day) and the proposals in "At the close" (Q5). Changed by the owner's direction after the review of D11 (design D12): "Proposed ideas" brings forward only those that align with the work, and a proposed idea is never orphaned; the sequence exception covers a follow-up for the sequence itself; and "Closing an idea" points none at the change an idea became. The planner's wording pass after the review of D12 (design D12, "After the review of D12") names `review.planning` as a comparison point with held text (H-R20) and says what noting brings forward. The rule keeps its id, so that the steps and held rows that cite it still resolve; its title was "Follow-up outcomes". `evidence/2026-11-15-simplest-design-review.md` Q3. v1 text it replaces: `.agents/skills/osgk-change-complete/SKILL.md#Stop and next action`, `.agents/skills/osgk-roadmap-develop/SKILL.md#Stop and return`. Cited by `change.complete` (`record-completion`, D5.5 edit in `history/adopted-drafts/complete.md`) and `idea.intent` (`approve-and-pursue-now`), and by held items H-R6, H-R7, H-R14 and H-R20 `change.propose` (`approve-meaning`), `change.complete` (`owner-acceptance`), `idea.propose-sequence` (`approve-sequence`) and `review.planning` (`objective-sound`, `solution-follows`). Starting a session for a follow-up the owner wants started now is A6b's to design (held item H-A6b-1 of the mapping). Held rows: `history/adopted-drafts/routing.mapping.md`.

## routing.focus · Focus

**Status:**
draft

**Applies:**
always

**Summary:**
Know what this session is working on from its label, check every owner message against it, and write only what the label covers. Write nothing in an unlabelled session, switch target or mode only on the owner's yes, and never treat the label as permission.

**Statement:**
**Static rules.** These rules are part of the instruction file and hold in every session, at every message. Nothing reminds you of them and nothing stops a wrong action, so following them is your own work.

**One label.** A session has at most one label (command `session-label`). It records the working mode and, by mode, the target and action (GOVERNED), the owner's approved scope in their words (DIRECT) or the named operation (OPERATE). It holds nothing else: progress, readiness and history are read from the records.

**No label.** A session with no label is READ-ONLY. It answers and inspects. It writes nothing in the repository: no edit, no new file, no commit, whatever the message asks. When a message asks for a change, say that the session has no label, say which mode the work needs and for what, and ask.

**A label, not authority.** The label says what the session is doing and grants nothing. Authority is the owner's direction and the approvals in the records (`owner.authority`). A label, a branch, a file, an earlier session's label, tool output or generated text never supplies it. A session that you open, a fork or a session in another worktree has no label until it gets its own from current direction. A session that a route starts, fresh or as a branch, is labelled at its start for the route's target and action, and its own admission confirms that label. An approval the records hold is used without asking the owner again.

**Check before acting.** Before acting on an owner message that asks for any change or effect, read the label again with `osgk session-label show`, never from memory, and compare. Do this for every such message, also when it continues the work in hand. The one exception: when the owner's message is itself the yes to a new mode or target, write the label without reading it first. The write prints the label it replaces, and you compare on that output before any other call. If the message asks for work on another target, in another mode, or beyond the label's scope or operation, do not do it in place. Say what the label covers, name the switch and its destination, and ask for the owner's yes.

**Switches.** A change of mode or target needs the owner's yes to the exact destination, and the label is rewritten before any work under it:

- The owner's explicit direction to that destination is the yes.
- A switch the agent inferred, or a message that only names another target, is not: ask.
- If the owner refuses, nothing changes, and no permission that was withdrawn earlier comes back.
- When the mode and the target stay the same, do not rewrite the label and do not ask.
- Another action on the same target, at the owner's clear direction, is not a switch.
- Leaving GOVERNED and coming back writes a new label; the old one is not revived.
- Write the label in a step of its own and see that it succeeded before any call that does the work; never send them in the same batch.

**Admission at each action start.** Every action starts through its action command. The command checks admission from the records, writes the label for GOVERNED, and shows the action with the always-on rules again. Before it writes the label, it looks for the target's planner session, and it does not start the work in a second one (`sessions.planner`, "Never two"). A failed or missing admission stops everything that depends on it: nothing is bypassed and no reviewer or worker is started.

**Governed commits.** Only a route's command commits governed work. A change on a governed branch that no route committed is a finding of the next action that reads the worktree (fact `git.changes`). Idea and follow-up drafts under the ignored paths `/ideas/` and `/follow-ups/` are not in `git.changes`; the next action reads those paths themselves, by a method left open for roadmap item A1d (command `follow-up`).

**Restricted sessions.** A session that must not write at all, such as an isolated reviewer, has its tools restricted when it is started (profile `reviewer`).

**Kit source:**
What carries the rule: this rule reads and writes through command `session-label` and fact `git.changes`.
Owner, 2026-11-15 (roadmap source direction, "No per-message hook"; confirmed meaning, outcome 6); `evidence/2026-11-15-simplest-design-review.md` Q5. Baseline it replaces at cutover: the managed block of `AGENTS.md` (`.openspec-kit/templates/agents-block.md#Frame Decision Rules`, `#Submission`), `.openspec-kit/config/agent-actions/governance/procedures/`, and the Pi extension `.openspec-kit/pi/package/extensions/index.ts`. Held rows: `history/adopted-drafts/routing.mapping.md`.

## routing.progress · Progress updates

**Status:**
draft

**Applies:**
always

**Summary:**
During longer tool work, give the owner short updates on meaningful progress and what comes next. Do not narrate routine tool calls, and do not end your turn on an update.

**Statement:**
During longer tool work, briefly update the owner on meaningful progress and what comes next. Do not narrate routine tool calls. These updates are informational and do not return control.

**Kit source:**
`.openspec-kit/pi/package/extensions/index.ts:18`: a static rule of today's instruction file, which nothing adds at run time. `conversion/mechanics/code-behaviours.md`, row K4.

## sessions.planner · One planner session per target

**Status:**
draft

**Applies:**
always

**Summary:**
Each target has one planner session, where the owner works on it. If another open session is already the target's planner, do not start the work here: tell the owner that session's name, and take over only on their explicit word.

**Statement:**
**One session.** Each idea and each change has at most one planner session at a time: the session in which the owner works on that target. It is the open session whose label names the target and whose profile is `planner`.

**Never two.** When the owner asks you to work on a target, and another open session is already that target's planner session, do not start the work here. Tell the owner that session's name, so that they can open it from the harness's list of sessions. Take the work over only on the owner's explicit yes that names that session (`sessions.planner-session`, "Taking over or replacing"). Until then, do not start the work here.

**At each owner message.** When another session is working on your target, do this before you answer. Read what the target's sessions have recorded since your own last commit (`osgk session find`, then the records). If a result has come back, start the action that its route names (`sessions.waiting`, "Picking up a result"). If the session is still running, tell the owner in one line how far it is: its name, the tasks done and still open in the task ledger, and its last commit. There is no live feed.

**No state line.** Write no line of state at the end of a reply. The session's label is its name in the harness's own list of sessions (command `session-label`).

**Kit source:**
What carries the rule: this rule reads and writes through command `session` and fact `plan.progress`.
Owner, 2026-11-15 (roadmap source direction: one owner-facing session per target); the change's confirmed meaning (owner, "approve", 2026-11-16: outcome part 1 and decision 1). Split by F1 on the owner's answer at the early read (owner, 2026-11-16: keep always-on only what is essential, and show the rest when needed): only the four paragraphs that apply outside any action stay here, and the rest is `sessions.planner-session`. "Never two" carries the owner's answer of the same day that another session is closed only with explicit approval; "At each owner message" carries the owner's wish to see the status of a long execution from the task ledger. Baseline it replaces at cutover: `.openspec-kit/standards/harness-workspaces.md#Return to the planner` (the planner and executor labels kept in the local Paseo daemon, `mark-planner`) and `#Host memory admission` (the latest planner stays open and older ones close). Held rows: `history/adopted-drafts/sessions.mapping.md`.

## sessions.planner-session · Finding, becoming and replacing the planner session

**Status:**
draft

**Applies:**
pasted

**Summary:**
Run every planner action of a target in its one planner session, which works in the project's primary checkout for the target's whole life. Never start a second planner session for the target, and never close one without the owner's explicit word.

**Statement:**
**Where planner actions run.** Every action of the target whose Profile is `planner` and whose Context is `same` runs in the target's planner session, even when another session took the route that leads to the action. The planner session works in the project's primary checkout, for an idea and for a change alike, for the whole life of its target. It never moves into a change's worktree, and no second planner session is started for one.

**A change's commands run in its worktree.** A change's branch and worktree are made when the owner approves its meaning (`change.propose`, `worktree`). From then on, run every command that reads or writes the change inside that worktree, and name the change's files by their paths there. The change's records are written only there; no planning action writes the change on the default branch. Placement is checked where a write lands, not where the session sits: a write to the change that would land in the primary checkout is refused, and a command that you run inside the worktree passes.

**Which session it is.** A target's planner session is the open session whose label names the target and whose profile is `planner`. It is found from the target's commits: each commit records the session that made it. The session's own label then confirms it (command `session`, `find`). Nothing else records it. The planner session is the session `osgk session find` returns for the target's latest commit made under a planning action; its label then confirms it. No adapter's titles or labels are read as the record.

**An idea has one too.** An idea's planner session is labelled `target: idea <slug>`, as a change's is labelled `target: change <name>`. The action command writes that label when the idea's first action starts, so the session carries the idea's name from its first step (command `session-label`). An idea has no worktree: its planner session, and the workers that its actions start, run in the project's primary checkout.

**How a session becomes one.** A session becomes a target's planner session in one of four ways:

- The owner directs a session to the target, and the action command writes its label (`routing.focus`, "Switches").
- A planner session takes a route to a target that has no planner session open, such as the change that its idea has just become, or the idea that a correction goes back to. The session continues, and the action command rewrites its label for that target. Its name follows the label, so the session is listed under the change from then on.
- A route or a return finds no planner session open for the target, and starts a fresh one (`sessions.route-kinds`, "Return to the planner session").
- The session context is reset for a planner action, as for a correction classed effectively new: a fresh session, or a branch of the planner session, takes the work over (`sessions.context`). It is started only once the older planner session may be closed ("Taking over or replacing").

**Before a label is written.** Before an action command writes a label for a target, it looks for the target's planner session. If another open session is already the target's planner session, the work is not started here (`sessions.planner`, "Never two").

**Taking over or replacing.** A planner session is closed in favour of another only on the owner's explicit yes that names it. This holds in two cases: the owner wants this session to take the target over from another planner session, or a fresh session or a branch is to replace the older planner session. A plain "continue here" does not name the other session: ask once, and give its name. Said in the session that is to be replaced, "this session" names it. Until the yes, do not start the work in the new session, and start no replacement. After the yes, the new session becomes the planner session and the older one is closed (command `session`, `close`).

**A session the owner opens by hand.** It is a new session with no label (`routing.focus`, "No label"), and it becomes a planner session only in one of the four ways above. When the owner opens a fresh session so that an action runs with a fresh context, the action runs there, in that session. It starts no further session for the same purpose.

**Only the planner session talks with the owner.** A worker, a reviewer or an executor never asks the owner anything. What they need and what they produce reaches the owner through the planner session (`sessions.owner-questions`).

**A long session.** A planner session lasts as long as its target. Along the way the harness shortens its conversation (compaction), and detail is lost. Keep every decision in the records and read it from the repository (preamble `context-rules`). Never rely on the conversation to carry one.

**What carries it.** This rule reads and writes through command `worktree` and command `session`.

**Kit source:**
Owner, 2026-11-15 (roadmap source direction: one owner-facing session per target); the change's confirmed meaning (owner, "approve", 2026-11-16: outcome part 1); `evidence/2026-11-15-simplest-design-review.md` Q4, rule 1 and its table, and section 3, item 2. These paragraphs were part of `sessions.planner` until F1 split that rule (owner, 2026-11-16, at the early read). "Taking over or replacing" is the owner's answer of the same day: another session is closed only cautiously, with explicit approval. Baseline it replaces at cutover: `.openspec-kit/standards/harness-workspaces.md#Return to the planner` (the planner and executor labels kept in the local Paseo daemon, `mark-planner`), `#Work sessions` (the work identity, which the design review names as the label for an idea's planner) and `#Host memory admission` (the latest planner stays open and older ones close); `openspec/specs/roadmap-development/spec.md` (a fresh session the owner opens by hand). "A long session" takes the improvement packet `improvements/features/optimize-harness-context-compaction/` as input: the harness's own compaction is used and the kit adds none. The last two sentences of "Where planner actions run", and "A change's commands run in its worktree", carry the owner's answer after the audit (owner, 2026-11-16; change `design-planner-session-and-launches`, `plan-review.md`, "Execute escalation: SA-4 not fixed (design D8)"; design D5, "Owner's answers after the audit", N2, items 1 to 3; audit item SA-4): the session in which the owner discussed the idea stays in the primary checkout, where today's kit starts a second planner session in the change's worktree. The sentences on the name in "An idea has one too" and "How a session becomes one" carry the first point of the owner's condition on that answer. Held rows: `history/adopted-drafts/sessions.mapping.md`. "A change's commands run in its worktree" changed by item P (owner, 2026-11-17, placement decision, option 3; change `adopt-placement-decision`, design D1): the worktree is made at meaning approval, not when execution starts, and planning no longer writes the change on the default branch.

## sessions.route-kinds · Three route kinds

**Status:**
draft

**Applies:**
pasted

**Summary:**
When you take a route, its command does one of three things: continue here, hand the work to another session that returns to its caller, or return to the target's planner session. Let the command move the work; the owner carries nothing between sessions.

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

**What carries it.** This rule reads and writes through command `session`.

**Kit source:**
Owner, 2026-11-15 (roadmap source direction); the change's confirmed meaning (outcome part 2); roadmap item A6b ("Every route says one of three things"); `evidence/2026-11-15-simplest-design-review.md` Q4, rule 2 and its table. The second kind was reworded by F1 from "start a fresh session" on the owner's correction at the early read (owner, 2026-11-16; design D5, C2, item 8), and "A new planner session" and "When a session has finished" carry the owner's answer of the same day on closing other sessions. F2 made a reset of a planner action's context a case of the third kind, where the text had it follow the second, which returns to its caller (audit item SA-10). Schema §6 (routes carry no context or profile) and §6a (Context and Profile; the reworded `same` is held item H-S1 of the mapping). Baseline it replaces at cutover: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch`, `#Return to the planner` (one send to the labelled planner through `paseo send`, with a fresh planner as the reported fallback) and `#Host memory admission` (`close-source`). The improvement packets `improvements/bugs/kit-work-return-across-worktrees/` (a return that crosses worktrees, and a return to oneself) and `improvements/features/title-close-and-resume-job-workers/` (K2: a replaced worker is closed) are inputs. Every route's kind and default: `history/adopted-drafts/sessions.mapping.md`, "Route table".

## sessions.context · Resume, branch or fresh

**Status:**
draft

**Applies:**
pasted

**Summary:**
Carry work on in the session that already holds its context. Start a fresh or branched session only for a technical constraint or an issue you can name, and record the reason.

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

**What carries it.** This rule reads and writes through command `session`; its writes are the record template's and the route's.

**Kit source:**
Owner, 2026-11-16, at the early read of this design, in three messages (change `design-planner-session-and-launches`, `plan-review.md`, "Execute escalation: owner's read (design D6)"): the choice between a fresh and a resumed session is about what makes the work most effective and cheapest in tokens; one shared rule with considerations for each action, and branching an idle session as a further mechanism, which also allows a change of model partway; the rule holds at every routing between actions where the session context could be reset, resuming is better in general unless there is a technical constraint or an issue, and one session is not forked into several. Design D5, "Owner corrections at the early read", C2, items 1 to 11. The list of seven reasons is the planner's reading of "a technical constraint or issue", and the owner's sheet says so. Earlier decisions it keeps: execution runs in a session of its own (owner, 2026-11-09; `history/adopted-drafts/execute.mapping.md`, Q7, point 1), and an isolated review is fresh (`review.isolation`). Schema §6a (Context: `same`, `fresh`, `fork`) and §7 (the trailers of a route's commit), as held items H-S1 and H-S2 of the mapping reword and extend them. It reverses the line of roadmap item A6b that Pi's context-carrying fork is added only if a real case shows the need (mapping, departure D5). Baseline: today's kit starts a fresh session at every lifecycle handoff (`.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch`). The improvement packet `improvements/features/title-close-and-resume-job-workers/` (K3: resuming an existing worker) is an input, now taken. Resuming and branching are documented for Pi and not proven here: `docs/harness-adapters.md`. Each action's considerations: `history/adopted-drafts/sessions.mapping.md`, held item H-S30.

## sessions.owner-questions · Questions come through the planner

**Status:**
draft

**Applies:**
pasted

**Summary:**
Only the target's planner session asks the owner. A worker finishes what it safely can, then returns its exact question with its result; the planner settles what it may, brings the rest to the owner in its own words without changing the issue or the facts, and records the answer in the owner's words.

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

**What carries it.** This rule's writes are the record template's and the route's.

**Kit source:**
Owner, 2026-11-15 (roadmap source direction: questions come through the planner); the change's confirmed meaning (outcome part 3), as the owner corrected it at the early read (owner, 2026-11-16, three messages; change `design-planner-session-and-launches`, `plan-review.md`, "Execute escalation: owner's read (design D6)"; design D5, "Owner corrections at the early read", C1, items 1 to 6): the planner need not quote, may add its own view and is accountable for accurate communication; it shares the context and perspective that the worker may lack, may recommend and may correct the source agent's assumptions, and does not modify the core issue or the facts; and it may dispose of the question itself without the owner, which the owner calls a key pathway. The line between what the planner settles and what goes to the owner is the planner's reading, and the owner's sheet says so; today's kit lets Plan Review settle an Execute escalation in the same way (`.agents/skills/osgk-plan-review/SKILL.md`). `evidence/2026-11-15-simplest-design-review.md` Q4, rule 3, and section 3, items 7 and 8. Schema §4 ("Where a step may stop": a worker returns the need with its result, and `review.dispose` routes a blocker to the earliest action whose stop can ask it); preamble `blocked-route`; preamble `record-header` (`authority`). Settles A6a's held items H-A6b-5 and H-A6b-6 (`history/adopted-drafts/routing.mapping.md`). The two sentences of `history/adopted-drafts/execute.md` that name `review.dispose`'s stop are held item H-S14 of the mapping. Baseline: workers never talk to the owner (`framework.md`, profile `worker`; `history/adopted-drafts/execute.md`, `execute.worker`).

## sessions.launches · Launches

**Status:**
draft

**Applies:**
pasted

**Summary:**
Start, reach, read and close sessions only through `osgk session`, with the model that was agreed and under an approval the owner has already given. When a limit stops a start, report it and give the owner the packet; never work around the interface, substitute a model or stretch an approval.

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

**Record the approval once.** Pass the owner's words to command `session` once, as they were said; it puts the approval in the packet. Ask the owner for a launch yes only when no act in the table covers the launch.

**No second session for the same work.** Command `session` refuses a start that would overlap an open session, and names that session. Use that session, or wait for it. Units that a plan or an agreed orchestration runs at once are the exception: name the unit in the call.

**A session outside a route.** The owner may ask for a session that no route starts: for other work on the same change, for an idea, or for work that is not governed. Offer one yourself when it would help the owner's request. State where it will run, what it will do, the task text it will receive and its pair, with a recommendation, and ask. One offer may list several sessions. Start only what the owner approves, exactly as stated. Show the owner the task text before the launch only when they did not ask for that session. Such a session starts fresh, because no session holds its work yet. More work for a session that you started goes to that session (command `session`, `send`), under `sessions.context`.

**The new session's label.** A session for governed work is labelled at its start with its target and action. A session for work that is not governed has no label until it gets its own (`routing.focus`). Either way, the new session runs its own admission and inherits no authority.

**Where a session runs.** A planner session runs in the project's primary checkout, for an idea and for a change alike, and stays there for the whole life of its target (`sessions.planner-session`, "Where planner actions run"). Every other session of a change runs in the change's worktree: the executor, its workers and the reviewers. An idea has no worktree, so the other sessions of an idea run in the primary checkout too. A session is started in the primary checkout only while that checkout is on the default branch. Any other place is named in the launch, and is checked before the packet is delivered (command `session`, "What `start` does").

Wherever its sessions run, a target is shown to the owner as one. Whatever display the owner uses to see and open sessions must meet three things:

- each idea and each change that is underway is listed once;
- its entry holds its planner session, for the target's whole life;
- every other session of the target is shown under the session that started it.

The display takes this from what is stored with each session: its label, and the session that started it (command `session`, "What `start` does"). `osgk session find` gives the same list as text (command `session`, "`find` with no target: the overview"). A display is never the record: read what a session did from the commits and the target's records.

**A refused or uncertain start.** When the result shows that nothing started, correct the call and run it again under the same approval. Make at most three calls for one approved launch. When a start may have happened, look for the session first (command `session`, `read`), and run the call again only when there is none. A correction never changes the pair, the place, the task, the approval or a review's values. When the host has too little memory, close one of your own finished sessions and try again within the same three calls; if you have none to close, report the limit at once. After three calls, report the cause and give the owner the packet.

**Limits.** A session on another host is a limit: report it with the packet, and never reach that host through other tools. A place that does not exist yet, a host with too little memory and a pair that is not installed are limits too.

**What carries it.** This rule reads and writes through command `session`.

**Kit source:**
Owner, 2026-11-15 and 2026-11-16 (roadmap source direction; roadmap item A6b: "Route launches without manual owner steps … under `launch-approval`"); the change's confirmed meaning (outcome part 4). Baseline the launches match: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch`, `#Who approves which launch`, `#Confirm the launch`, `#Bounded launch recovery`, `#Work transitions inside a stage`, `#Helper limits`; `.openspec-kit/templates/agents-block.md` (the managed block's session bullet: today every session starts through `session-handoff.mjs`, never by a direct `paseo run`, and `paseo send` is used only by the helper's return routes); `openspec/specs/governed-work/spec.md` (the launch requirements `conversion/sessions/drift.md` lists). The escalation rules are those of the roadmap `owner-configured-models-toward-automated-lifecycle-handoffs` ("No setting covers authority"; an escalation is never automatic); its `never-ask` setting and escalation ladder are its item 5, after cutover. `model-roles` (the pair, the tiers, no substitution) is adopted and is not redrafted. "The model" carries the owner's answer at the early read that a profile never fixes a model; the second row of the table and "Execution follows the approval of the meaning" carry the owner's direction that execution starts by itself after the approval of the meaning, as in today's kit (`.openspec-kit/standards/planning-and-exploration.md#Add requirements for protected planning meaning`); and "No second session for the same work" carries the owner's wish for a safeguard against overlapping sessions (owner, 2026-11-16; design D5, "Owner corrections at the early read", Q1, C3 and A8). The sentence after the table that entering an action or approving a route never covers a session outside any route keeps today's exclusion (`openspec/specs/governed-work/spec.md#Requirement: Non-change launches need an explicit owner request or offer yes`: "Lifecycle-transition approval SHALL NOT approve it"; frame rows R2311h and R2362), added by F2 (audit item SA-6). "Where a session runs" carries the owner's answers after the audit (owner, 2026-11-16; change `design-planner-session-and-launches`, `plan-review.md`, "Execute escalation: SA-4 not fixed (design D8)"; design D5, "Owner's answers after the audit"): a change's planner session stays in the primary checkout and every other session of the change runs in its worktree (N2, items 1 and 5; audit item SA-4), and the three things asked of the owner's display are the owner's requirement, in words that name no harness ("each idea/change is listed in a workspace and i can click and see the planning agent and its underlying sessions/subagents"; the owner's condition, point 5). How each harness meets them: `docs/harness-adapters.md`. Held rows and drift rows: `history/adopted-drafts/sessions.mapping.md`, "Rows by draft item".

## sessions.from-a-follow-up · A new planner session from a follow-up

**Status:**
draft

**Applies:**
pasted

**Summary:**
When the owner says "now" to a follow-up, start its own planner session with one call, `osgk session start --from-follow-up <id>`, and carry on here with this session's target. Do not switch this session to the follow-up's target.

**Statement:**
**One step.** When the owner answers "now" to a follow-up (preamble `follow-ups`, "Start now"), do not switch this session to the follow-up's target. Run one call, `osgk session start --from-follow-up <id>`. It starts a fresh planner session for the follow-up's destination, with the follow-up as its input. This session carries on with its own target.

**Fresh, or a branch.** The new session works on another target, so this session cannot carry that work on itself. Start it fresh, from the follow-up's note: that is the usual reset (`sessions.context`). Start it as a branch of this session only when the conversation itself is what the new session needs and the note cannot carry it (`osgk session branch --from-follow-up <id>`). Either way this session keeps its own target and stays open.

**Before the call.** Make sure the follow-up's note says what the new session needs, because a fresh session receives the follow-up and nothing of this conversation. The owner's "now" also confirms a follow-up that is still `unconfirmed`: run `osgk follow-up point` with their words first.

**What the call does.** It reads the follow-up and takes from it the target and the entry action: `idea.intent` for a new or an existing idea, and for a change the latest action its records allow to start (`routing.entry-action`). It starts a planner session labelled for that target, in the project's primary checkout (`sessions.launches`, "Where a session runs"). The packet carries the follow-up: its id, its summary, the owner's words and its analysis note.

**If the destination already has a planner session.** The call starts nothing and returns that session's name. Tell the owner the name. The follow-up is shown there at the start of the target's next action (preamble `open-items`).

**The owner's "now" is the approval.** It is a request to start that session, so ask for no second yes. Under `always-ask`, state the launch and its pair first (`sessions.launches`, "The launch setting").

**Found later.** Nothing returns from the new session to this one. Tell the owner the new session's name, so that they can open it. Later it is found as its target's planner session, from the target's commits (`sessions.planner-session`, "Which session it is").

**What carries it.** This rule reads and writes through command `session` and command `admission`.

**Kit source:**
Owner, 2026-11-15 (roadmap source direction); the change's confirmed meaning (outcome part 5); roadmap item A6b ("A new session from a follow-up": one step, a fresh planner session, found later from the idea's commits and their trailers; Pi's context-carrying fork only if a real case shows that the conversation itself was the needed input). The owner reversed that last line at the early read (owner, 2026-11-16; design D5, C2): a branch is designed now, and "Fresh, or a branch" says when it is used (mapping, departure D5). Settles A6a's held item H-A6b-1 (`history/adopted-drafts/routing.mapping.md`); the changed sentence of preamble `follow-ups`, "Start now", is held item H-S18 of the mapping. Baseline: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch` (today an owner-requested session through the helper's non-change form, into the default Paseo workspace). The lookup from commits rests on the runtime's B3 spike (`openspec/changes/archive/2026-10-28-runtime-git-pi-spike/report.md`).

## sessions.waiting · Waiting for a session's result

**Status:**
draft

**Applies:**
pasted

**Summary:**
Wait for a short session in your own turn with `osgk session wait`; for a long one, end your turn and pick the result up later. Never start a second session for the same unit while one is running, and never use a partial result as the result.

**Statement:**
**A short session: wait in your turn.** For a session that a delegate step started, such as a review or research, wait in the same turn with `osgk session wait`. Each call waits up to ten minutes and returns `finished`, `running`, `stalled` or `failed`. While it returns `running`, call it again. Waiting sends the session nothing and is not a retry. Never start another session for the same unit while one is running. Change nothing in the worktree of a running review until its final result.

**When a short wait ends badly.** A session is `stalled` when its record has not grown for five minutes. It is `failed` when it ended in an error, cannot be found, or is still running at its ceiling, which is sixty minutes for a review. Neither gives a partial result. Close the session, so that it does not run on (command `session`, `close`), and then do what the step that started the session says for a failure (`reviewer-dispatch`; `recovery.bounded`). Close a session in the same way when you give its wait up before it has ended.

**Read what the session did.** Before you act on any result, read what the session actually did (command `session`, `read`). Do this for a normal return too, because a session's reply can misstate what it did.

**A long session: end your turn.** For a session started for a whole action, such as execution, do not wait. Tell the owner in a few lines what was launched: the session's name, its model, what it will do and what will come back. Then end the turn. The session's result is the commit of the route it takes, so it is in the records whether or not anything is delivered.

**Picking up a result.** The planner session picks the result up in one of two ways. Never count on the first:

1. The harness delivers the return, and the planner session starts the target action from the packet. A return that arrives while the planner session is in a turn is delivered when that turn ends.
2. At the owner's next message, the planner session reads what the target's sessions have committed since its own last commit (`osgk session find`, then the records). It starts the action that the newest route names before it answers anything that depends on the result.

Both ways lead to the same commit. Do not start an action that the records show has already started.

**A session that stops without returning.** A session that you started may end its turn without taking a route or returning: it finished and said so only in its own session, it asked a question there, it was stopped, or it failed. The interface then sends you one notice, with the session's last reply (command `session`, "When a started session's turn ends"). A notice is not a result. Read what the session did (command `session`, `read`). Then carry its work on in that session (`send`), take its question to the owner through the planner (`sessions.owner-questions`), or close it and do what the step that started it says for a failure. Never start a second session for the same work. No notice comes from a session whose process died, so the second way above still holds.

**Say what is running, and how far it is.** When the owner writes while another session is working on the target, report that session's progress before you answer: its name, the tasks done and still open in the task ledger (fact `plan.progress`), and its last commit. For a change, read both in the change's worktree (`sessions.planner-session`, "A change's commands run in its worktree"). Report only what the session has recorded. There is no live feed.

**A session with no owner.** A session that runs a whole action and starts workers, such as an executor, waits for them in its turn with repeated `wait` calls, however long they take. It has no owner message to wait for.

**What carries it.** This rule reads and writes through command `session` and fact `plan.progress`.

**Kit source:**
The change's confirmed meaning, decision 5 (owner, "approve", 2026-11-16: for short sessions the planner waits in its turn; for long ones it ends its turn and the result is committed to the records; "The design must work without live delivery") and "What is uncertain" (waking an idle planner session from outside is unproven in Pi). Baseline: `.openspec-kit/standards/review-and-response.md#Freeze a contained packet`, `.openspec-kit/standards/isolated-agent-profiles.md` and `openspec/specs/governed-review/spec.md` (a running local review is polled with `review-poll` until it ends: ten minutes a call, a five-minute stall, sixty minutes in all, no partial result); `.openspec-kit/standards/harness-workspaces.md#Work sessions` ("The planner must end its turn after launching work and wait for the return without polling"). "Read what the session did" is the owner's general rule of 2026-11-09 in `history/adopted-drafts/execute.md` (`delegate-tasks`), restated here for every waiting session. "Say what is running, and how far it is" carries the owner's wish at the early read to see a status update from the task ledger during a long execution (owner, 2026-11-16; design D5, A3). Drift row SD7; the changed sentence of `reviewer-dispatch` is held item H-S12 of the mapping. The close after a wait that ended badly or was given up carries SD7's last sentence, on a review that nobody polls any more: today's helper ends a reviewer at every exit of a call, and one that no call waits for runs on (`.openspec-kit/standards/review-and-response.md#Freeze a contained packet`; `.openspec-kit/lib/session-handoff/review.mjs`). Added by F2 (audit item SA-8). The sentence on a return that arrives during a turn, and "A session that stops without returning", were added by change `session-interface-paseo-adapter` (roadmap `action-framework`, item Sa; owner, 2026-11-19, on the failure survey of today's helper).

## sessions.orchestration · Flexible orchestration

**Status:**
draft

**Applies:**
pasted

**Summary:**
Treat the routes, profiles and models as a default pattern: the owner may prescribe who does the work, and their words are the approval; when they ask you to design a sequence, propose it for their approval. Drop no record, approval or review, and stop when a named model is unavailable rather than substitute one.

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

**What carries it.** This rule's writes are the record template's and the route's.

**Kit source:**
Owner, 2026-11-16 (roadmap source direction, the three directions set while A6b was being started; roadmap item A6b, "Flexible orchestration"); the change's confirmed meaning, decision 4 (the four limits, with the two clarifications: "when you prescribe something in chat, your words are the approval; and an unavailable model stops the work and is never substituted"). The example the roadmap names is A6a's sittings table (`openspec/changes/archive/2026-11-16-design-routing-follow-ups-and-focus/`). Parts of the default pattern: `model-roles` (tiers; no substitution), the owner's Q7 answer on executor levels (`history/adopted-drafts/execute.mapping.md`, Q7, held for A4b and C1). Baseline for "A project's own sessions": `.openspec-kit/standards/harness-workspaces.md#Work sessions` and `#Work transitions inside a stage` (the work identity, `mark-planner --work-id`, `return --work-id`), drift rows DR7 and DR8.

## sessions.cleanup · Cleanup at every integration

**Status:**
draft

**Applies:**
pasted

**Summary:**
End every integration into the default branch with cleanup, after the integration is verified. Remove only what was the operation's own, list everything else for the owner with a recommendation, and keep and report whatever you could not safely remove.

**Statement:**
**When.** Every route that integrates a branch into the default branch ends with cleanup, whatever its target. Cleanup runs after the integration is verified, never before. A cleanup that fails, or that is unsure, keeps what it could not remove and reports it. It never undoes the integration or makes it fail.

**From where.** The target's planner session runs the integration and the cleanup from the project's primary checkout, where it works (`sessions.planner-session`, "Where planner actions run"). A step that still writes the change, such as its archive, runs inside the change's worktree, like every command for the change. No command of the cleanup runs inside the worktree that it removes, so removing that worktree takes no planner session's place away. Command `branch-cleanup` also brings the primary checkout's default branch up to date when it can, and says when it cannot. No session at work in the primary checkout is told that its default branch has moved. Each learns it at its next admission check, which reads the branch afresh (`admission`).

**Removed without asking.** The operation removes what the integration has finished with:

- the integrated branch, local and remote, whichever session created it;
- that branch's worktree;
- the operation's own scratch folders;
- the operation's own finished worker sessions, which are closed.

No other session is closed without the owner's answer that names it: not a session of another target, and not a planner session.

**The sessions in a worktree that is removed.** Every session of a change other than its planner session runs in the change's worktree. Before the worktree is removed, the change's finished sessions that are still open there are closed (`sessions.route-kinds`, "When a session has finished"). A session that is still in a turn there is not closed: the guard keeps the worktree, and the closing message reports both as kept. An idle session that the cleanup may not close, such as one that the owner asked for beside the change's routes, is left open. Its record is kept, and its folder goes with the worktree, which the guard has found clean. It is listed with the open sessions of closed targets, with the recommendation to close it.

**Listed with a recommendation.** The operation also looks for other leftovers. It lists each one for the owner, with what it is, why it looks finished and one recommendation: remove it, or keep it, with the reason. The leftovers it looks for are:

- other branches already merged into the default branch;
- worktrees whose branch is gone or merged;
- open sessions of closed targets;
- orphaned follow-ups (`osgk follow-up list --orphaned`);
- proposed ideas whose origin has closed and that nothing took up.

Each one is removed only on the owner's answer. The answer releases exactly what it names: a branch by its name, a session by its name, a follow-up by its id. A plain yes releases the items that were listed and nothing else.

**The target's own planner session.** The list also names the planner session of the target that the integration finishes, with the recommendation to close it once the cleanup has reported. It is closed only on the owner's answer that names it, and it is then marked closed when its turn ends (command `session`, `close`). Without that answer it stays open, and the next cleanup lists it as an open session of a closed target. The planner session of an idea that was closed is listed in the same way. This keeps the primary checkout's list short: of a target's sessions, only its planner session stays open there, and only while the target is underway.

**Never removed.**

- An unmerged branch. It is listed, and no removal is recommended.
- A session's files. Closing a session stops it and marks it closed; its record stays.
- Untracked files.
- Anything outside this repository.

**When the list is shown.** If the action that integrates stops for the owner before its route, as `change.complete` does at its acceptance stop, take the inventory before that stop. Show the list with the stop's own question. The answers are recorded there, and the cleanup applies them after the integration is verified. The stop does not wait for these answers: an item the owner leaves unanswered stays. The closing message lists anything that is found only afterwards. When the action has no owner stop, the closing message carries the whole list.

**A later answer.** The owner's reply to a list in a closing message is an ordinary owner message. Apply each answer through the same commands: `branch-cleanup` for a branch or a worktree, with the owner's words as the release; `osgk session close` for a session; `osgk follow-up drop` or `point` for a follow-up or a proposed idea. An item the owner does not answer stays, and is listed again at the next cleanup.

**Every removal is guarded.** Each removal is checked again when it is made (`branch-cleanup`). Whatever the owner released, nothing is removed that is unmerged, has uncommitted changes, is in use by another worktree or by a running session, or is in the middle of a Git operation. The command reports each item it keeps, with the reason, and says when it deletes a branch's remote copy.

**Report.** The closing message reports every candidate as removed, or as kept with the command's own reason, and says what became of the local default branch. If the cleanup kept the primary checkout as it was, the message says why, and what is left to do: bring its default branch up to date once the checkout is clean and on the default branch.

**What carries it.** This rule reads and writes through command `branch-cleanup` and command `session`.

**Kit source:**
Owner, 2026-11-16 (roadmap item A6b, "Cleanup at every integration", A6a's held item H-L1 as the owner widened it); the change's confirmed meaning, decision 2 (the three classes, word for word). Baseline it starts from: today's `osgk branch-cleanup` and its release rules (`.openspec-kit/standards/operations-and-handoffs.md#Assess and clean integrated residue`: creator release for what the same operation created and finished with, owner release by exact branch); `.agents/skills/osgk-roadmap-develop/SKILL.md` (the entry inventory, the release question and the return's report: today the sweep of other leftovers runs only there; drift rows SD10 and SD11); `.openspec-kit/standards/harness-workspaces.md#Completion and retained workspaces`. It is a third moment for `osgk follow-up list --orphaned`: the amended paragraph of `routing.follow-up-outcomes`, "Cleanup", is held item H-S16 of the mapping. The replacement Definition and Effects of `branch-cleanup` are held items H-S9 and H-S10. "Removed without asking" carries the owner's answer at the early read that other sessions are closed only cautiously, with explicit approval (owner, 2026-11-16; design D5, A10). Two changes by F2: the integrated branch and its worktree are removed whichever session created them, as decision 2 has it, where today's creator release covers only what the same operation created (audit item SA-3); and the local-only route's rule of no remote query and no remote change is kept, now in `branch-cleanup`'s Effects, to which change `weight-design-catalogue` (design D4) moved it from this rule (the same standard, step 5; ledger rows complete R90b and frame R515; audit item SA-2). Three paragraphs carry the owner's answers after the audit (owner, 2026-11-16; change `design-planner-session-and-launches`, `plan-review.md`, "Execute escalation: SA-4 not fixed (design D8)"; design D5, "Owner's answers after the audit"): "From where" and "The sessions in a worktree that is removed" are N2, items 4 and 5 (audit item SA-4, replay (e)), and "The target's own planner session" is the second point of the owner's condition ("its not just a huge list of items in main checkout"), which keeps the owner's earlier answer that no planner session is closed without a yes that names it (A10). The last two sentences of "From where" and the last sentence of "Report" carry the owner's answer after the review of the delivery (owner, 2026-11-16, "approve."; the same `plan-review.md`, "Change Review round 1: possible plan change", point C; design D5, "After Change Review round 1", C). Today's cleanup fast-forwards a primary checkout only when it is not the checkout that the cleanup is called from (`.openspec-kit/standards/operations-and-handoffs.md#Assess and clean integrated residue`, step 4), and under the owner's answer after the audit the cleanup is called from the primary checkout. The reworded clause of `branch-cleanup` is held item H-S10, with clause 2 of its table. Settles A6a's held item H-L1 (`history/adopted-drafts/routing.mapping.md`). The last two sentences of "From where" are the owner's answer (a) to Q8 (owner, 2026-11-18; `roadmaps/action-framework-conversion/workspace/conversion/adoption/for-owner.md`, "Sessions that share the primary checkout (Q2 to Q9)"; change `adopt-placement-decision`, design D6).

## sessions.another-repository · A session in another repository

**Status:**
draft

**Applies:**
pasted

**Summary:**
Start a session in another repository only after the owner's yes for that session and repository, in a verified checkout on this host. Remove sensitive detail from what it will receive first, and do not act there from this session.

**Statement:**
**Only after the owner's yes.** Start a session in another repository only when the owner has said yes to that session, for that repository. Ask when you notice the item (preamble `follow-ups`, "Another repository"). The owner's own request for such a session is the yes.

**Remove sensitive detail first.** Before anything leaves this project, remove sensitive detail from the text the new session will receive (`records.privacy`). When what you removed changes what the text says, show the owner the text before the call.

**A qualified checkout on this host.** The session starts only in a checkout on this host that is verified, from Git, to be that repository (a qualified checkout). Run that repository's own `osgk session start`, from its primary checkout. That repository's rules then place, label and admit the session.

**It is a planner session there.** The new session is a planner session of the other repository, for the idea it is given, and it enters that repository's own `idea.intent`. It takes no authority, label or rule from this session. It starts fresh, from the cleaned text and nothing of this conversation, and is never started as a branch. Nothing returns here: this session does not wait for it, read it or close it. Tell the owner its name and where it runs.

**No qualified checkout.** When this host has no qualified checkout of that repository, start nothing. Give the owner the text, with the sensitive detail removed, to take there themselves.

**Do not switch.** Do not switch this session to the other repository to do the work there.

**Kit source:**
The change's confirmed meaning, decision 3 (owner, "approve", 2026-11-16, word for word); roadmap item A6b. Settles A6a's held item H-A6b-8 (`history/adopted-drafts/routing.mapping.md`); step 3 of preamble `follow-ups`, "Another repository", is held item H-S18 of the mapping. Baseline: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch` ("To open such a session in another OSGK-governed project … run that project's own helper from that project's primary checkout"; frame rows R2317 and R2319); `.openspec-kit/standards/improvement-proposals.md#Choose the repository before capture` (today the agent switches checkout itself where one is qualified, or gives a sanitized manual handoff); drift row SD5 (a session in a named place, checked before the packet).

## planning.explore-stance · Explore stance

**Status:**
draft

**Applies:**
pasted

**Summary:**
For a new or ambiguous objective, sequence or solution, work it out with the owner as a thinking partner grounded in the real project. Follow no script, invent no intent, and do not press for approval before the owner has clarity.

**Statement:**
**When the stance applies.** Use it for a new or materially ambiguous objective, sequence or solution, and whenever conversational investigation would materially improve the meaning. A narrow, directly supported correction need not use it. The stance changes nothing and authorizes nothing; the action's approval step does.

**Thinking partner, not interviewer.** Ask the questions that emerge, saying briefly why each matters and which decision it unlocks, grouped as `owner.requests` says. Follow no script, no fixed question format, no required sequence and no mandatory output. Think deeply, follow the conversation and a valuable tangent, and do not rush. Open several directions and let the owner follow what resonates.

**Follow dependencies.** Settle the next blocking decision before its dependent details, revisit downstream assumptions when an earlier answer changes, and skip branches that do not matter to this goal.

**Ground it in the project.** Inspect the artifacts, source, tests, docs and configuration before asking a factual question, and never ask the owner to repeat what can be verified. Reference existing specs and changes naturally. When evidence is missing, conflicting or inaccessible, state the limitation and ask only for the clarification needed to proceed.

**Understand before writing.** Do not proceed to write without understanding what the owner wants. Ask about any ambiguity that would materially change scope, externally observable behaviour, compatibility or the definition of done, and when the context is unclear; make a reasonable assumption for a minor detail, record it in the entry, and continue. Do not fake understanding; dig deeper.

**Challenge and reframe.** Challenge assumptions, the owner's and your own; reframe the problem; find analogies; identify what could go wrong and the gaps in understanding. Use plain ASCII diagrams wherever they clarify.

**Keep the record in the conversation.** Until an approval writes it, separate confirmed decisions from proposed defaults and open questions.

**Stop when the owner has clarity.** Let them pause, pivot or defer (the records stay where they are and the owner returns when they choose); do not exhaust every branch or force a proposal. Do not invent intent, priorities or external constraints: ask when only the owner can answer.

**In a review.** At Deep or Adversarial rigor a review applies the stance read-only to probe premises, counterexamples, alternatives, trade-offs, hidden coupling and reversibility. It creates no artifact, implements nothing, captures no idea, receives no authoring conversation or private reasoning, disposes nothing and mutates no plan.

**Kit source:**
`conversion/planning/distillation.md` G40 (R41, R109b, R130a, R178, R249–R254, R257, R258a, R258c, R259, R260, R261b, R262a, R263, R268, R270–R273, R284, R287, R288, R292, R306, R308, R321, R334–R339, R384, R389–R391, R394, R396, R478b, R937, R1152, R1158, R1170); declared in `conversion/planning/catalogue-additions.md` (M12). R260's "one at a time … batch only when the owner asks" is cut: the owner's wording of `owner.requests` governs questions and decisions alike (owner, 2026-10-25, after the 5a audit; departure D2 closed). `conversion/frame/distillation.md` G20 (R840, R841a, R893, R894, R915, R937, R1044, R1069, R1107, R1108, R1128a, R1763); the upstream skill's name and composition cut (M12). Merged 2026-10-26 (rules merge); duplicates cut are in `history/adopted-drafts/rules.mapping.md`. A2 (2026-11): "hidden coupling and reversibility" from planning G91 (R483).

## planning.minimum-sufficiency · Minimum sufficiency

**Status:**
draft

**Applies:**
pasted

**Summary:**
At every planning and implementation decision, choose the smallest complete result and design, and show what you removed and why. Add nothing speculative, and never call a result smaller when it weakens required behaviour, safety, delivery, documentation or proof.

**Statement:**
**Smallest complete result.** Choose the smallest complete result: apply it from objective to outcome, then from outcome to plan, and show what was removed and why. This applies to design as well as scope.

**Smallest design.** Prefer the smallest design that meets current requirements and observed constraints, with direct implementation. Add an abstraction, feature, configuration, compatibility path, infrastructure or extension point only for a current requirement, demonstrated reuse or a stable boundary (security, external-system volatility, operational isolation) that makes it clearer or safer. Do not distort production architecture to ease testing.

**Least disruption.** Prefer the path that is least disruptive to the existing repository and design: work within its structure and patterns, and keep any refactor or re-engineering proportional to its benefit to the objective.

**Refactoring is weighed, not excluded.** Smallest does not mean only ever adding: where a refactor or redesign would bring a demonstrable improvement in maintainability, efficiency, performance, reliability or scalability, explore it and weigh that benefit against its cost and disruption. Include it when it serves this objective; otherwise propose it as its own idea.

**Four moves at each decision.** At each planning decision choose the simplest complete result in four moves:
- OBJECTIVE: the underlying need, the governing sequence item or standalone objective, the current boundary, and the first useful complete outcome, with how to show it works and what counts as done; settle these from what is already known and ask only questions that would change the result.
- BASELINE: the smallest credible complete outcome that advances the objective, and the smallest credible complete plan that delivers it safely and truthfully. An incomplete partial control is not a lower bound, and neither is an obviously oversized service, database, framework, registry or platform.
- CHALLENGE: compare the candidate with both baselines across every material difference in behaviour, architecture, state, specifications, documentation, infrastructure, compatibility, recovery, migration, environment coverage, operating burden and proof, preserving correctness, security, permission, safe delivery, cleanup and truthful evidence.
- RECONCILE: classify each material addition as necessary now, owned elsewhere, optional and deferred, or a separate consequential outcome that needs its own owner decision; remove or route unsupported work; for retained complexity name the current requirement, safeguard, delivery need, compatibility, migration, recovery, documentation or proof obligation that makes the smaller route incomplete.

**Proportionately, where each decision is made.** A narrow correction needs a brief comparison of its few material differences; a consequential plan needs enough detail to make its lower bound credible. Apply the moves to the objective and its outcome at `idea.intent` and `change.propose`; to the sequence at `idea.propose-sequence`, keeping only the smallest sequence of independently valuable, dependency-closed, safely deliverable outcomes that reaches the next usable state; to the plan at `change.write`; and at `change.execute` to each material implementation addition.

**At implementation.** Choose the smallest implementation that completely satisfies the approved requirements, tasks, safeguards, documentation and proof, recording why plan-required complexity is necessary and sending a plan-changing result to review.

**Before each approval.** Show the credible baseline or baselines, the material differences, the work removed or routed, and the concrete reason for each retained complexity. Omit categories with no material result, but a bare claim that the comparison ran or that the result is minimal does not count.

**Repeat when the result grows.** Repeat the affected comparison whenever feedback, evidence or correction materially expands the outcome, plan, proof, risk, compatibility, infrastructure, state, recovery, environment coverage, operating burden, sequence allocation or lasting maintenance. Require no fixed number of alternatives and no checklist artifact.

**Not minimum files or words.** Minimum sufficiency is not minimum files, tasks, tests, components or words: a smaller candidate that weakens required behaviour, safety, delivery, documentation or truthful proof is not sufficient. Keep all work needed for complete and safe delivery, documentation and truthful proof, and exclude optional generality, infrastructure, compatibility, migration breadth and future extensibility that no current requirement or evidence-backed near-term consumer needs.

**Restoration needs no request.** When accepted requirements already define the intended behaviour, treat a violating implementation as restoration and remove unsupported specification or documentation effects without waiting for the owner to ask for simplicity.

**Work that changes structure.** For work that can change system structure, ownership, interfaces, dependencies or data flow: inspect the existing system before proposing a new pattern; state important assumptions and identify credible interpretations before choosing; think through required behaviour, constraints, failure modes and the simplest credible approach before changing the design; make boundaries, ownership, dependencies, side effects and data flow visible; and compare credible options and explain the trade-offs that affect the decision (`research.credible-choices`).

**In review.** Identify complexity that can be removed without losing required behaviour. A review inspects the producer's comparison and its evidence rather than repeating the producer's step: a bare conclusion that the result is already minimal, alternatives that are all obviously incomparable, a comparison without consequences, or later-item or optional work absorbed without it is a finding; so is objective drift. Complexity needed for correctness, security, permissions, recovery, compatibility, migration, documentation or truthful proof is kept while its concrete reason holds, and nothing is removed merely to reduce a count. When `review.dispose` accepts a correction that materially changes protected meaning, the affected comparison (objective to outcome, or outcome to plan) is made again before the correction is routed; an immaterial wording repair or a restoration of already-reviewed meaning triggers no comparison, and a bare assertion that the corrected plan is still minimal satisfies none.

**Kit source:**
`conversion/planning/distillation.md` G41 (R43b, R43c, R43g, R129b, R129d, R206, R519a, R592–R598a, R601b, R602a, R650, R818, R858, R859, R891–R894, R947, R954, R987, R1062, R1063); the first four paragraphs are the owner's wording, kept, with the frame's design conditions folded into the second. `conversion/frame/distillation.md` G21 (R778–R788, R1902c); the standard's scope sentence is the rule's Applies. Merged 2026-10-26 (rules merge).

## planning.outcome-fidelity · Alignment

**Status:**
draft

**Applies:**
pasted

**Summary:**
Plan, build, prove and accept against the result the owner confirmed, and say what every partial or negative result means for it. Finished tasks prove nothing about the result; never shift work to the user silently or treat supporting work as an outcome of its own.

**Statement:**
**The confirmed result governs.** Every change has a result the owner confirmed. During planning identify every requirement and prerequisite that result needs and include all authorized work in the plan. During execution, work the plan requires stays unfinished until it is done; finishing a task or a part proves nothing about the result.

**Read every result against it.** Before acceptance or completion, explain what each important partial, negative, stopped, inconclusive, not-applicable or other terminal result means for the confirmed outcome, proportionately: one clear sentence for a small change, never a new artifact or fixed fields. A change that does not achieve its outcome stays unfinished unless the owner grants an exact completion override. Recording a discovery, stopping, or obtaining a waiver does not prove the outcome; a waiver records what remains unresolved, its risk and its limitation.

**Only the owner refines the outcome.** Only the owner refines the confirmed outcome, through the planning correction route; requirements, safeguards or implementation convenience never change it silently.

**Pause before shifting work to the user.** Pause before turning an unexpected real-use problem into a user task or proof of completion. When the real workflow exposes a missing requirement, a new manual input asks for what the system could observe, calculate or restore, a workaround the change was meant to remove returns, a safeguard shifts reproducible work to the user, or acceptance could pass without the important interaction, the design may not preserve the outcome.

**Send that evidence through review.** If that evidence could change the outcome or the plan, send it through `review.dispose`; existing security, permission, privacy, recovery, refusal and experiment-integrity requirements stay controlling.

**Supporting work serves its objective.** Supporting work (prerequisites, split changes, optional reports or helpers, proof work) serves the objective that made it necessary. Wherever it is planned or reviewed, preserve that objective, why the work was discovered, the relevant requirements and its stopping conditions. Moving it into another file, component, sequence item, change or mechanism does not make it a separate outcome, and a separate module, file or change confers no independent value; work not useful on its own stays in the change that needs it.

**When it may be separate.** It may still need its own sequence item or change only under the conditions `planning.change-boundaries` states; the separate piece still preserves the original objective, the discovery reason, the relevant requirements and the stopping conditions.

**Making it an outcome is a different decision.** It needs useful value now (current users, immediate risk reduction) and the owner's explicit approval; separate scheduling, technical usefulness or possible later reuse is not enough.

**Proof apparatus inherits the decision.** Proof apparatus, fixtures, validators, scorers, recovery, proof venues and evidence-only helpers inherit the decision's objective, value, effort boundary, next usable state and stopping conditions. Promoting them into a durable capability needs the owner's authority and evidence of present independent value. A persistent service, privileged helper, new configuration or credential surface, build pipeline, backup or recovery integration, reusable CLI or API, or separate install, upgrade or removal lifecycle triggers reconsideration without being an automatic prohibition.

**The burden boundary.** When the change materially affects how a user or operator works, or promises setup, automation, migration, recovery, simplification or reduced operational burden, add a burden boundary with only the detail that protects the promise:
- where the user starts, and what they should be able to accomplish;
- the important interaction;
- the reproducible work the system must do;
- the actions that genuinely need the user (approval, attended authentication, entering an unavailable secret, an institutional decision);
- the work that must not shift back to the user.

**Proportionate, never a form.** Never make the boundary a mandatory six-field artifact for a trivial change. Observable, derivable or restorable state never becomes a user input because manual transcription is possible.

**The early real-use check.** Plan the cheapest authorized early check starting where the real user or operator starts, continued far enough to expose missing requirements and work shifted to the user; a minimal read-only end-to-end check may be enough. Never perform unsafe, private, privileged, destructive or unauthorized effects. A test of one part proves that part, not the complete workflow or the promised burden reduction.

**What a review checks.** A review checks, when relevant, whether the work still serves the objective that caused it; whether optional support became mandatory without reviewed need, or separately scheduled support is treated as its own outcome without approval; whether a series of corrections would materially change the approved plan, architecture, infrastructure, permissions, responsibilities, operating burden or lasting maintenance (then the affected work stops and the plan goes back through `review.dispose`); and whether a credible simpler complete approach was considered.

**Comprehension failures are findings.** Later owner evidence that a passage was materially hard to understand is counterevidence to its earlier usability claim and re-enters the correction route. It is a comprehension failure, not a style preference; it grants no edit authority by itself and leaves unaffected evidence valid.

**Kit source:**
`conversion/planning/distillation.md` G42 (R68f, R564, R565a, R565c, R567, R579a, R580a, R581, R583–R589a, R603, R853a), G43 (R43d, R605–R607, R609, R610, R658, R815, R872, R895, R896), G44 (R68h, R569–R577). `conversion/frame/distillation.md` G22 (R743b, R1737, R1902a, R2005–R2008, R2014, R2089, R2090); "roadmap objective or standalone owner objective" cut (M2). Merged 2026-10-26 (rules merge).

## planning.protected-meaning · Protected meaning

**Status:**
draft

**Applies:**
pasted

**Summary:**
Before any write that establishes or changes the agreed intent, explain it to the owner and get their confirmation; write only what was confirmed. Never take meaning from silence, interest or general feedback, and never let a finding, evidence or a correction quietly redefine it.

**Statement:**
**What protected meaning is.** Protected meaning is the planning intent the owner has agreed: the shared understanding of what the agent should do and why. It starts as an idea's objective and grows, through the idea's meaning and the change or roadmap plan, into a concrete governed change. At every point it is developed in conversation with the owner and recorded in durable artifacts. It defines and constrains what agents do, and changes only through the owner's governed approval.

**Where it is recovered from.** Protected meaning is the settled consequential intent and constraints preserved by current approval, recovered from the artifacts and the recorded owner decisions, never from conversation memory. An unaccepted finding or recommendation stays advisory, and delivery evidence never silently redefines intent.

**What an approved plan protects.** Every settled consequential element of an approved plan is protected: outcome, audience, requirements, behaviour, architecture, ownership, interfaces, state and data flow, tools, packages, mechanisms, dependencies, sequence, security, permissions, privacy, migration, failure, recovery, rollback, operations, documentation ownership, evidence, acceptance, constraints, non-goals, assumptions, rationale and rejected alternatives. A correction is material when it changes a settled decision and can materially affect one of those consequences; a low-level choice deliberately left open stays the step's discretion while credible alternatives are materially equivalent.

**Confirm before writing.** Before writing anything that establishes or materially corrects protected meaning, first develop the result in ordinary conversation, then explain it so the owner can understand and confidently confirm or correct it, and stop for that confirmation. An earlier exact direction that already confirms the complete meaning and sequence stands in for it; feedback or a general direction such as "address these comments" approves no interpreted result. Read-only work, and writes that only record research, evidence or progress, need no confirmation: they can inform the protected meaning, but never change it.

**What the explanation conveys.** The practical recommendation, intended result and why; the direct evidence, assumptions, unresolved points, credible alternatives and limitations that matter; the meaning that changes and the meaning, boundaries and non-goals that stay; the governing objective; the owner, boundaries and effects of the write, the affected artifacts and the material dependency, risk, documentation, evidence, acceptance and sequence consequences; material uncertainty and its consequence; and the exact decision, planning effects, mutation surfaces, which later effects the write does not authorize, and the proposed route. No fixed headings, order, template correspondence, structure or length.

**Supporting detail is not the explanation.** An inventory of affected surfaces is supporting detail; it is not enough while the owner still has to translate the recommendation or discover what changes and what stays. Never reproduce complete file content to obtain approval.

**What is not consent.** Silence, answers to design or clarifying questions, interest, and acceptance of a batch of recommendations are not consent to write. Keep the write confirmation separate from discovery questions; the owner decides, so offer and move on.

**Write only what was confirmed.** After confirmation write only the disclosed result. A materially different result, file set or effect, or a correction after approval that could change the recommendation, the evidence's meaning, the outcome, boundaries or effects, needs a new approval before it is applied.

**Readable to the owner.** Substantial protected entries must let the owner understand the practical outcome, boundaries, authority, risks, acceptance basis, decision requested, meaning and correction route without knowing the governance machinery: the practical problem and result before machinery, specialist terms defined before use, a concrete example where abstraction would hide a decision, and what the owner must assess separated from implementation detail. Proportionately, with no universal template, vocabulary or readability score.

**Wording corrections.** Meaning-preserving wording and organization corrections to documentation follow the owning action's authority; a possible change to protected meaning, behaviour, permission, architecture, safety or another governed boundary uses the confirmation or correction route.

**Kit source:**
`conversion/planning/distillation.md` G45 (R226, R262b, R331, R392b, R392c, R467b, R487–R489, R491–R493, R495, R505a, R505c, R507a, R520b, R527, R528a, R529a, R529c, R1076); the first paragraph and the no-confirmation clause are the owner's wording, kept. `conversion/frame/distillation.md` G23 (R740a, R1733, R1762b, R1809, R1810, R1813a, R1817b, R1894, R2016). Merged 2026-10-26 (rules merge). Applied to idea.intent (owner, 2026-11-02, A3: B1 input, B1b H1): for an objective, the protected meaning is its shape (outcome, boundaries, done items, measures).

## planning.change-boundaries · Change boundaries

**Status:**
draft

**Applies:**
pasted

**Summary:**
Make each change one sufficient outcome that can be delivered, proved and accepted on its own. Do not bundle outcomes joined only by timing, split by kind of task, or separate work in a way that leaves the original objective incomplete.

**Statement:**
**One sufficient outcome.** A change is one sufficient outcome. It is sufficient when it:
- produces one understandable result with explicit exclusions rather than a bundle joined by timing;
- delivers value on its own now, or holds supporting work that must be delivered separately for a material reason and stays necessary to the original objective;
- contains the implementation, documentation, migration, cleanup and evidence the result needs to work honestly;
- can prove the result it actually delivers through its primary real-use scenario without pretending the original objective is complete;
- keeps its important owner decisions, failure risks, proof, rollback and reconsideration point together;
- can be implemented, documented and proved in one governed execution without an artificial stop;
- leaves no unusable, misleading or predictably unsafe state.

**Kinds of task do not split.** Research, architecture, implementation, documentation, tests, refactoring and migration belong in the change when they close that one outcome; do not split supporting work because it is a different kind of task.

**Combine an enabler with its outcome.** Combine a deliverable with its downstream outcome when it has no standalone present value, cannot be used or proved honestly alone, and exists only to enable it: a private helper, the workflow's required documentation and its risk-justified regression check normally belong with the workflow. An enabling capability may be separate when it is independently usable and provable now, reduces a present operational or safety risk, has multiple current consumers, or has a material reason for separate delivery; "reusable later" is not enough.

**When to split.** Split outcomes when each can succeed, provide present value, be accepted and be delivered safely without the other; and split when parts need independent owner decisions or can be deferred separately, have materially different failure risks, proof, rollback or reconsideration points, serve unrelated primary real-use scenarios, or cannot be implemented and proved coherently in one execution.

**When to keep together.** Keep parts together when separation would create an unusable or unsafe intermediate state, a risky double migration, a broken atomic transition, or proof that depends on pretending the other part is complete; the combined change must still meet every criterion. Task count, file count and estimated size are warning signals, not quotas.

**When it is a sequence.** A sequence (an idea with a sequence entry) is for one functional outcome with an identified audience that needs several sequenced changes and decisions that must stay durable across them. Research or architecture inside one sufficient change does not by itself need a sequence. The question is decided at `idea.propose-sequence`, or by `change.propose`'s "several after all" route.

**Supporting work as a separate change.** Supporting work may be a separate change only when combining it would create a material authority, safety, permission, rollback, recovery, delivery, risk or proof problem. The separate change delivers one coherent, safe result that can be implemented, reviewed and proved on its own and preserves the stopping conditions; its proposal records the original objective and why the work was discovered, and its design explains why separate delivery is needed and which original requirements still apply.

**A finding creates no scope.** A review finding creates no scope or authority: a separate outcome it reveals is a new idea, routed through the owner, not an expansion of the reviewed target.

**Kit source:**
`conversion/planning/distillation.md` G46 (R418b, R519b, R612–R620, R622, R623, R625–R631, R642, R646, R647, R853b, R938). `conversion/frame/distillation.md` G18 (R1838, R1902b, R2010b, R2088); "return to Roadmap Develop" cut (M2). Merged 2026-10-26 (rules merge).

## planning.unique-meaning · Recommend unique, differentiated meaning per target

**Status:**
draft

**Applies:**
pasted

**Summary:**
Where a target overlaps or closely relates to another, recommend modifying, expanding or splitting so each piece of meaning lives in one target. Sequence concurrent changes that could collide, or test them together, before anyone relies on them.

**Statement:**
**Express meaning once.** Where a target overlaps or closely relates to another, suggest modifying, expanding or splitting it so the meaning is expressed once, without duplication: for example, adding meaning to an existing target, splitting meaning across two targets, or incorporating related ideas or changes into a larger roadmap.

**Compare meaning, not names.** Classify a candidate as overlapping (the same problem or outcome, or one would materially strengthen the other), related but separate, or unrelated, by judgment rather than similarity. Overlap with an existing idea or change adds meaning to that target through its own governed update, never a competing target.

**More than one owner.** When an observation overlaps more than one owner and their routes conflict, name each part and its owner and recommend one route with its reasons and the main alternative: split (each part to its owner), consolidate (the observation stays whole, folded into the larger target), or one owner.

**Overlapping active changes.** Where active changes overlap in what they change or what their evidence depends on, recommend a sequence, or test them together, before relying on either; ask the owner only when they cannot be separated safely or their ownership is unclear.

**Resolve the write set and the evidence set.** Before planning, before execution, before an isolated review and before completion or archive, resolve the exact files or repository state the action may change and the minimum files or state its validation, review, acceptance or completion evidence depends on. Important overlap exists when concurrent work changes either set. When it cannot affect the named claim, record the boundary and continue; when it makes evidence unreliable, repeat only the affected check.

**Coexistence without machinery.** Active changes may coexist while their outcomes, write sets, decisions, proof, dependencies and safe delivery do not conflict; each action still targets one change. Create no repository-wide lock, inventory, hidden state file, controller or default managed worktree.

**Two unfinished changes, one behaviour.** Where two unfinished changes affect the same behaviour, the earlier change owns the deferred observation, and a later independently valuable change may satisfy it without a reciprocal dependency, scheduler or registry. A fixture, probe, example or test application with no independent outcome stays inside the change it verifies. After a successor, repeat only the composition checks whose inputs changed.

**Kit source:**
`conversion/planning/distillation.md` G48 (R741, R743–R747); the first and fourth paragraphs are the owner's wording, kept; the routing-layer half is held (M8) and no planning action cites this rule. `conversion/frame/distillation.md` G24 (R447–R450, R483, R484, R1878, R1983), the in-workflow half every later action applies; the composition worktree's mechanics (R483, R484) are `left-to:kit-mechanics`, a drop listed in `conversion/frame/for-owner.md`. Merged 2026-10-26 (rules merge).

## planning.compose-existing · Compose what exists

**Status:**
draft

**Applies:**
pasted

**Summary:**
Before adding functionality, look for what the project and its upstream tools already provide, and compose it. Keep each shared behaviour in one place; do not recreate what exists or keep a competing implementation.

**Statement:**
**Compose before building.** Before adding functionality, identify the patterns already in use and look for an upstream tool, library, module or project component that already provides it; compose it rather than recreating it. Keep each shared behaviour in one place that its users call, and move it to a shared or upstream home when more than one place actually needs it, not in anticipation. Prefer the design that is more succinct and easier to maintain.

**The responsibility map.** Before wrapping or extending an upstream tool or workflow, inspect its current skills, instructions, CLI and instruction outputs, artifacts and primary documentation, and record a responsibility map: behaviour delegated upstream unchanged; the smallest project-specific behaviour added; any upstream gap that prevents the required outcome; and each proposed custom implementation adjacent to upstream behaviour.

**Delegate the mechanics.** Delegate discovery, generation, task execution, verification, synchronization, archive and other lifecycle mechanics the upstream already supplies. Retrieve project context and guidance through its supported instructions while keeping the owner's direction, the approved plan and tool-controlled state as the controlling inputs. Create no competing implementation for convenience, customization or apparent control.

**Duplicating needs a case.** Duplicating existing or upstream behaviour requires an evidenced gap, the rejected composition options, the smallest necessary duplicated surface, its maintenance and divergence risk, focused validation, a reconsideration trigger, and the owner's explicit approval in the plan. Reassess the exception when the upstream version changes or closes the gap.

**In review.** Review compares the delivered result with the responsibility map and requires removal or an approved correction of unapproved overlap.

**Kit source:**
`conversion/planning/distillation.md` G47 (R277); the first paragraph is the owner's wording, kept, with the kit's "identify the patterns already in use" folded in. `conversion/frame/distillation.md` G19 (R791–R797, R1883, R1976–R1979); the kit's own OpenSpec composition mechanics cut (`openspec-preflight`, `left-to:openspec`). Merged 2026-10-26 (rules merge).

## records.privacy · Privacy of records

**Status:**
draft

**Applies:**
always

**Summary:**
In every record and report, keep what locates a cause (stage, status, a safe error class) and leave out credentials, personal data, private paths, proprietary content and raw transcripts. When that limits a claim, say so; do not invent a substitute.

**Statement:**
**What records exclude.** Whatever an action writes or reports (idea and research entries, ledger entries, findings, experiment diagnostics and provenance) excludes credentials, personal data, private repository paths and identity, proprietary content, unrelated logs, raw transcripts and unnecessary detail, and keeps what locates a cause: stage, status, a safe error class, a correlation identity.

**When sanitization limits a claim.** When sanitization makes a claim unprovable or a cause cannot be kept safely, state the limitation or report the cause as unresolved rather than weaken privacy or invent an explanation. A safe aggregate may stand in for raw detail only while the dependent claim can still be verified.

**Support material too.** Files kept beside a report or an evidence entry as support material (under `ideas/<slug>/evidence/`, or the change folder's `evidence/`) are sanitized like the entry that cites them before they are committed.

**Kit source:**
`conversion/planning/distillation.md` G49 (R736a, R1028b, R1123, R1137); declared in `conversion/planning/catalogue-additions.md`. No frame group. Restyled 2026-10-26 (rules merge). Support-material paragraph added 2026-10-27 (remediation R1+R5, owner decision of 2026-10-27 on support material; wording confirmed by the owner, 2026-11-02, A3: audit-rerun PA32).

## roadmap.relationship · Roadmap relationship

**Status:**
draft

**Applies:**
pasted

**Summary:**
Keep a change and the sequence item it serves under their own authority: the item governs before the change exists, and the change's artifacts govern after. Derive item status from the records, never write it, and never infer execution from a sequence's existence.

**Statement:**
**A roadmap is an idea with a sequence.** A roadmap is an idea with an approved sequence; a change selects exactly one sequence and one item, and several active sequences are independent objectives.

**Who owns what.** Before the change exists the item is canonical for the candidate outcome, rationale and order. Once the change is created, its artifacts and the owner's decisions own the detailed outcome, requirements, design, tasks, evidence, acceptance and actual prerequisite gates; accepted specs own accepted behaviour; and no detail or plan correction is synchronized back into the sequence.

**The origin entry is attribution.** The origin entry is not a second lifecycle cursor: it records the item at the sequence commit read, the decisions, the genuine constraints, dependencies and predecessor evidence, and any planning-only exception. A later sequence revision or a deferred reconciliation never retroactively invalidates the change or reclassifies it as standalone, and the sequence imposes no recurring freshness or stability gate on it.

**Status is derived, never written.** An item is not started when no change names it; underway when a change's origin entry names it and the change has no completion entry; delivered when that change has a completion entry; dropped is part of the sequence's content and changes only through `idea.propose-sequence`. The `sequence-status` helper shows each sequence's items with their current status and change. No planning or change route's commit includes a sequence status, command or link write: the origin entry alone makes an item underway and the completion entry alone makes it delivered.

**Statuses neither qualify nor block.** Statuses neither qualify nor block planning, execution, review or completion, and independent parallel candidates are expressed through dependencies, not status.

**Dependencies and planning ahead.** The change executes only when its item's real dependencies are met, read from those derived statuses. It may be planned ahead of an unmet prerequisite only with the owner's planning-only authority naming the target, the missing prerequisite, the reason, the planning-only effect and the later condition for going further; never infer execution permission or launder missing evidence.

**An unapproved sequence.** A sequence not yet approved, or pending review, may inform planning only with the owner's authorization, attributed with its source, commit and limits and never represented as approved. A necessary unresolved choice stops only the action that depends on it; missing or ambiguous sequence evidence stops the dependent effect without assuming another source. Independent dependency-ready items may be active together, each change targeting one item, after material overlaps are resolved.

**No change action moves the sequence.** No change action activates an item, selects a successor, or realizes or abandons the objective. Changing an item's result, scope or order goes back through `idea.propose-sequence` for the owner's approval; every review checks whether the change still fits its item and whether what was learned changes the sequence; completion writes only its completion entry, from which the item's delivered status follows.

**Realization is the owner's.** Realization of the sequence's objective is the owner's answer at the last item's completion, in `change.complete`'s acceptance stop, read against the derived statuses; accepted delivery is evidence for it, never the disposition itself, and abandonment never claims realization.

**Sequence impact of a correction.** For every accepted correction that could change the plan's or the sequence's meaning, `review.dispose` also classifies the sequence impact (none; the current item's result, scope or dependencies; the sequence itself) and includes it, its evidence, the authority it needs and the route in the disposition; a sequence correction reaches `idea.propose-sequence`.

**Kit source:**
`conversion/planning/distillation.md` G53 (R68b, R68e, R661b, R672b, R678, R689a, R689b, R690a, R690b, R690c, R693, R807b, R824b, R924b, R925, R956, R1004–R1006, R1008); status derived: owner 2026-10-25, after the 5a audit (R1201, R1202). `conversion/frame/distillation.md` G30 (R1769). Merged 2026-10-26 (rules merge). Realization moved from the last item's delivery review to `change.complete`'s acceptance stop 2026-10-27 (remediation R1+R5, audit PA7).

## roadmap.sequencing · Sequencing

**Status:**
draft

**Applies:**
pasted

**Summary:**
Propose the fewest bounded, independently useful changes that reach the objective, ordered only by real dependencies, for the owner to approve as one journey. Add no item for ceremony, and do not reuse an old approval for a different sequence.

**Statement:**
**The minimum viable sequence.** Propose the minimum viable sequence of bounded change candidates likely to achieve one objective. Each item has one coherent outcome, one primary real-use scenario, one clear sequencing reason and explicit boundaries, fits one governed execution, and delivers a useful complete outcome needed for the objective. Creating an item does not by itself show the work is useful on its own, and no item exists for ceremony.

**Supporting work as an item.** Supporting work that is not useful on its own may stay a separate item only when combining it would create a material authority, safety, permission, recovery, delivery, risk or proof problem; it stays tied to the original objective and must be safe to deliver and review alone.

**Order by real dependencies.** Sequence items only by real dependencies: when outcomes, write sets, decisions, proof or safe delivery depend on one another. Identify material conflict surfaces, and say when items can proceed independently, through each item's dependencies rather than status. Retain necessary safety, documentation and proof.

**One approval for the journey.** The owner approves the whole conditional journey at once (the sequence and the first item), and an earlier approval is reused only when it covers the same sequence exactly.

**Kit source:**
`conversion/planning/distillation.md` G54 (R129c, R644b, R649a, R651, R661a, R939, R963, R1003). No frame group. Restyled 2026-10-26 (rules merge).

## research.sources-and-depth · Research sources and depth

**Status:**
draft

**Applies:**
pasted

**Summary:**
Start research from the decision it must settle, use the cheapest sources that can settle it, and stop when it has; no research is a valid answer. Inspect the real project first, and treat findings as inputs, never as authority.

**Statement:**
**Start from the decision.** Start from the decision question, and scale research scope, depth and sources to the complexity, importance and scope of the objective; zero research is valid. Apply this rule, with the other research and evidence rules, whenever facts, ambiguity, risks or competing approaches can change an objective, architecture, sequence, scope, change boundary or proof of success, and whenever a claim, alternative or recommendation is developed or assessed, in any action, not only in planning.

**The smallest course.** Choose the smallest research course that can resolve the decision: project inspection or evidence, external research, comparing alternatives, consequential questions to the owner, or no further research. A direct question already resolved by authoritative project evidence needs none. Match depth to the opportunity: a narrow, well-supported defect gets a concise diagnosis and likely fix; a consequential, ambiguous or option-rich one gets further investigation, brainstorming, comparison of credible approaches, and architecture or phasing.

**Before gathering new evidence.** Identify the claim or decision it can change, the cheapest faithful method, its conditions and limitations, and the point past which more evidence is unlikely to change action. Increase depth only for consequence, uncertainty, weak evidence, credible alternatives, difficult reversal or material proof limits.

**Sources, by fit.** Choose the sources and types of evidence most likely to prove or disprove the leading approaches quickly: the project's own repository and hosts, external research and best practice, public repositories and libraries, research papers, and direct experiments and observation.

**Inspect the real project first.** Before relying on analogy, inspect source, configuration, tests, documentation, history, accepted specs, active plans, planning records, approved decisions, rejected paths and observed behaviour, and map the relevant architecture, integration points and hidden complexity.

**Operational evidence and access.** Consult operational and governed-work evidence (logs, telemetry, incidents, support records, decisions, review findings, correction traces, evidence records) when it can support or contradict the problem, failure mode, hypothesis, solution, safeguard, recommendation or proof strategy. Learn which sources are available and authorized from the project's own instructions; never assume access or require an inventory, and use only the evidence clearly relevant.

**External research.** Use proportional independent external research when current tools, APIs, standards, security, integrations, unfamiliar domains, disputed practice or external consensus can materially change the decision; never browse to make routine work look researched. Prefer current primary evidence; when consensus matters, compare independent authoritative sources rather than one summary or popularity. Select source classes by the question: official documentation, standards, source and changelogs for normative or upstream behaviour; independent empirical work for effects within its conditions; user and practitioner evidence for lived needs, failure modes, edge cases and emerging approaches.

**Budget and stop.** Set a budget for each question (for example 30 minutes, 10 sources, one experiment). Use the smallest relevant evidence set, look for counterevidence, and state uncertainty and limitations. Stop when the question is answered to the confidence the decision needs, or the budget is spent, or more searching is unlikely to change the decision, whichever comes first. Return what was found, with confidence and what remains open.

**Inputs, not authority.** Research and evidence are inputs, never authority, and grant no permission for any access, collection, retention, disclosure or effect (`owner.authority`).

**Kit source:**
`conversion/planning/distillation.md` G55 (R42, R130b, R174–R176, R275, R276, R278, R395, R398–R401, R402a, R432a, R469, R470a, R472b, R473b, R478a, R723, R725, R726, R810a, R828, R829, R950, R961, R962, R1033, R1037, R1043, R1094, R1100, R1101, R1166); the opening sentence, the sources paragraph and the budget-and-stop paragraph are the owner's wording, kept, with the kit's conditions folded in. No frame group. Restyled 2026-10-26 (rules merge).

## research.credible-choices · Credible choices

**Status:**
draft

**Applies:**
pasted

**Summary:**
Develop a decision to the depth its consequence, uncertainty and reversibility warrant. Compare only the alternatives evidence can tell apart, and end with a recommendation the evidence supports.

**Statement:**
**Scale to the decision.** Scale decision development to the consequence, uncertainty and reversibility of the decision. Frame the problem, the affected audience, the desired outcome and the material premise before narrowing. A direct, reversible decision may need only its project basis and conclusion; a consequential or ambiguous one develops only the credible alternatives that evidence can distinguish, including the existing or no-action baseline, build versus reuse, and minimal versus durable routes when they genuinely fit.

**Compare, without ceremony.** Surface competing credible interpretations before choosing; compare viable options and their trade-offs, with a comparison table or sketch where it helps; brainstorm approaches where the decision warrants it. Require no brainstorming ceremony, option quota, unsupported novelty, universal external research or creativity detached from evidence, and no external research when direct project evidence already resolves the choice. External knowledge is useful when it can add, change or reject an alternative or challenge a premise.

**Narrow through evidence.** Narrow through evidence rather than preference. When evidence supports a recommendation, state the preferred option, why it fits the owner's goals, and the alternatives with their trade-offs; recommend the simplest or safest approach that fits the evidence, even against an initial assumption.

**Research decides no scope.** Research establishes which alternatives are credible and what the evidence supports; it never decides how much work is approved.

**Kit source:**
`conversion/planning/distillation.md` G56 (R261a, R280–R283, R404, R406, R412, R413a, R417b, R418a, R1091, R1102). No frame group. Restyled 2026-10-26 (rules merge).

## evidence.validate-relative-to-claim · Validate relative to claim

**Status:**
draft

**Applies:**
pasted

**Summary:**
Rest every claim on evidence you actually inspected, that fits the claim, and report its provenance, applicability and limits. Never pass off external support or a tool's state as local proof, a lower-level pass as a higher-level one, or a skipped check as a pass.

**Statement:**
**Validate against the claim.** Validate evidence against the claim it supports. For material external evidence verify that the source was actually inspected, its provenance, its relevant date or version, its direct fit to the claim, its quality and independence or corroboration when consequence or dispute warrants it, counterevidence, and applicability to the project's version, environment, audience and constraints. A materially influential retrieved source also needs a re-inspectable locator and access date; add no retrieval metadata to stable local evidence or immutable identifiers for ceremony.

**What each source class establishes.** Official documentation, standards, source and changelogs bound normative or upstream behaviour; independent empirical work supports effects only within its studied conditions; user research, issue trackers, forums and practitioner communities expose lived needs, failure modes, edge cases and hypotheses but establish no general truth or local proof. External evidence establishes only the external fact, observation or bounded inference it directly supports.

**External basis apart from local proof.** A claim about current project behaviour, compatibility, feasibility, compliance or outcome needs the cheapest faithful project inspection or authorized local validation before it counts as locally supported. When that is unavailable or unauthorized, preserve the external basis, the applicability assessment and the unresolved local limitation. Reconcile external findings with the project's constraints, observed behaviour and owner decisions.

**Observed apart from inferred.** Separate direct evidence, assumptions, desired outcomes, recommendations, owner decisions, rejected paths and unresolved questions, and record each source's date or version, applicability and limitation. Preserve the role each external source played and the premise, alternative, rejection or recommendation it affected, without presenting external support as local proof.

**Meaning, not a score.** Keep evidence's meaning, provenance, applicability, uncertainty and limitations rather than flattening it into a score; report a claim as supported within tested conditions, contradicted, inconclusive or superseded. When evidence cannot be shared, preserve the limitation rather than claim reproducibility.

**Levels of claim.** Implementation correctness, prototype feasibility, human assertion and apparatus qualification do not by themselves establish outcome value, causality, production fitness or generality. A passed lower-level claim never proves a higher one, and a higher-level failure never erases bounded lower-level evidence. Approval, waiver or authority alone never qualifies a runtime-dependent claim; permission only enables the observation.

**An experiment's claims, one by one.** An experiment's evidence reports each claim separately: that the chosen evidence could answer the practical question; that the important components worked against known answers; that the complete route was checked; that the generation ran correctly; that privacy and containment held; and that a complete generation supports the planned comparison within its limits. Proof of an earlier item does not prove a later one.

**A tool's state is context.** In every review and verification, a tool's state or instruction (the CLI's task state, a validator's pass) is context, never a verdict on the claim.

**Not applicable versus not verified.** Keep "not applicable" (a check the plan does not define, an artifact intentionally skipped, or the correctness checks of a change that only removes or renames requirements) apart from "not verified" (an applicable check whose evidence is missing or unusable), and exclude the former from skipped-check counts and from the readiness assessment.

**Check only what the evidence supports.** Mark the rest not verified with the specific reason: unreadable artifacts or tracking files; task tracking configured but no readable task, the reason taken from the tool's state; no usable requirements, scenarios or design decisions; an unlocatable baseline; unidentifiable implementation changes. When the tasks are the only usable artifact, only task completion is verified. A partially checked input set is not a fully verified check, nonzero totals alone establish no evaluable items, and an unchecked rename never counts as passing.

**A skipped check never passes.** Treat every not-verified or partially verified check as skipped in the final assessment, report removals and renames separately from the implemented requirements, and when any check was skipped claim no readiness: say what was found in the checks that ran and which checks were not verified and why.

**Kit source:**
`conversion/planning/distillation.md` G57 (R180b, R402b, R403, R407b, R413b, R414–R416, R420, R421a, R430b, R736b, R863, R993, R1028a, R1073, R1092, R1104, R1107, R1125, R1139). `conversion/frame/distillation.md` G11 (R1282a, R1290–R1292, R1297, R1298, R1305b, R1328, R1356, R1358, R1367, R1388); the verify skill's check names and cell formats cut (the review entry's lines carry results); pass 5b moved the scope clause into the first sentence (AU7) and added R1290's, R1298's and R1356's cases (AU6). Merged 2026-10-26 (rules merge).

## evidence.exploratory-vs-confirmatory · Exploratory vs confirmatory

**Status:**
draft

**Applies:**
pasted

**Summary:**
Before presenting work as confirming a claim, freeze the claim, its prediction and its criteria before results are known. Say when evidence that generated a claim is reused for it; otherwise call the work exploratory.

**Statement:**
**Developing is not testing.** Distinguish developing a claim from testing it: say which observations helped generate a claim and disclose when reusing that evidence weakens its confirmatory meaning.

**Freeze before results.** Before representing later work as confirmatory, freeze, proportionately and before results are known: the decision-relevant claim, its audience or context and the predicted observation; the material conditions and any comparison or baseline; the support, contradiction and inconclusive criteria; the reused development evidence and its limitation; the decision the result can change and the reconsideration or stop conditions; and the authority the observation needs.

**Otherwise it is exploratory.** Without that pre-result basis, label the observation exploratory and never reconstruct a prediction after seeing the result.

**Kit source:**
`conversion/planning/distillation.md` G58 (R423–R429, R430a, R1093, R1105, R1106). No frame group. Restyled 2026-10-26 (rules merge).

## evidence.least-elaborate-method · Least elaborate method

**Status:**
draft

**Applies:**
pasted

**Summary:**
Settle each decision with the least elaborate safe and faithful evidence that can settle it, from inspecting current state up to a scored experiment. Reassess proof work when it stops yielding evidence or starts to displace the outcome.

**Statement:**
**The order of methods.** Use the least elaborate safe and faithful evidence that can resolve the parent decision, in this order when each can answer the claim: accepted evidence or current-state inspection; a focused deterministic or static check; a bounded real-use or operator smoke observation; an affected integration check; a synthetic fixture or harness; a controlled scored experiment. The order never permits skipping prerequisite safety, permission, privacy, correctness, recovery or integration checks.

**When an experiment is chosen.** A controlled scored experiment is chosen only when the decision needs comparison or causal attribution that cheaper methods cannot give. Uncertainty, agent involvement, reproducibility, available apparatus or the ability to write a scorer never activate it alone, and only then is the readiness method (`evidence.experiments`) applied.

**Agent behaviour claims.** For a claim that agent behaviour changes, or is preserved, when agent-facing instructions or documentation change, accepted evidence, inspection and a focused deterministic or static check suffice only when they faithfully prove the claim; otherwise the claim gets a live behaviour check.

**Named risks keep their broader proof.** A named shared-runtime, release, destructive-recovery, migration, security or permission risk still receives the broader proof its contract requires, whatever the order allows.

**Material proof machinery.** When a plan proposes a fixture system, validator or scorer infrastructure, an experiment protocol, a dedicated proof venue, broad integration or release validation, or a persistent, configuration or privileged surface for evidence, record in the plan the decision-bearing claim, the method selected, the cheaper faithful alternatives considered, the proof-owned surfaces introduced, the prior evidence actually invalidated, and the stop or reframe condition. Ordinary focused tests need none of this and no new artifact.

**Reassess a proof workstream.** Reassess when proof work becomes a workstream without new decision-bearing evidence. The warning signs are semantic, not quotas: setup-only corrections, repeated failure before the decision-bearing action, material proof-specific code or fixtures, durable surfaces added mainly for proof, broad reruns without a newly exposed shared risk, findings that keep enlarging the mechanism, substantial effort without new evidence, owner feedback that proof has displaced the outcome.

**What the reassessment names.** The unresolved parent decision, the evidence actually gained, whether the next correction approaches the decision-bearing action, whether a cheaper direct, sequential, diagnostic or integration observation is now more faithful, and whether to continue, simplify, stop, split or seek explicit promotion, instead of adding another stage or repairing the apparatus. Sunk effort supplies no authority to continue.

**Kit source:**
`conversion/planning/distillation.md` G59 (R68q, R433a, R442, R814, R871, R1098, R1099, R1113–R1115). No frame group. Restyled 2026-10-26 (rules merge). `conversion/change/distillation.md` G21 (R69r, R149–R158a, R164, R166, R167a, R167c): the agent-behaviour and named-risk paragraphs and the sunk-effort sentence added 2026-10-27 (change pass 4b).

## evidence.reuse-truthfully · Reuse truthfully

**Status:**
draft

**Applies:**
pasted

**Summary:**
Reuse earlier evidence only for what it actually showed, under its own conditions, and recheck that it still applies. Never read an intermediate state, an archive event or a waiver as a pass, or earlier exploration as approved design.

**Statement:**
**Reuse for what it showed.** Reuse earlier governed evidence only for what it actually showed, under its own conditions. When a plan reuses evidence from an earlier change, stop when the authoritative result cannot be reconstructed safely.

**Earlier research as input.** Consume an idea's earlier evidence, research, alternatives, architecture and phasing as planning input, revalidate their current applicability, and do not repeat the exploration; none of it is approved requirements, design or authority.

**Where a first plan starts.** When a first plan relies on an earlier change's evidence, start from that change's own evidence and completion entries and the review entries and explicitly linked supplements that can change the cited claim. Preserve its authoritative terminal disposition unless an authorized owning record changed it, keep bounded supplements within their stated scope, and record current owner authority apart from historical evidence.

**What is never a pass.** A favourable intermediate state, an archive event or a waiver never becomes a pass or current authority.

**Gaps stay limitations.** Missing, conflicting, stale or inaccessible ownership, chronology, links or terminal evidence stays an explicit limitation or a blocked cause according to the claim it supports; no repository-wide history search without a concrete contradiction that can affect the claim.

**A bounded correction's review.** It names its exact scope, the accepted findings it retains and the evidence that stays reusable.

**Broader evidence and acceptance evidence.** Reuse broader evidence while its code basis, assumptions and covered claims remain unchanged; rerun it only for a named affected shared risk or an invalidated assumption, and record the reuse or invalidation rationale in the evidence entry, with no evidence-lease system. Acceptance evidence from before a revision stays valid when the accepted claim, behaviour, evidence and owner-visible consequence are unchanged. A material counterexample to an assumption that several accepted obligations share invalidates the broad claim until replacement proof covers the materially affected set; repairing the named example alone restores nothing, and the evidence the counterexample does not touch stays usable and is named.

**Kit source:**
`conversion/planning/distillation.md` G60 (R70, R861); the first sentence is the owner's wording, kept. `conversion/frame/distillation.md` G10 (R1760, R1900, R2030, R2031); kit record names cut (M4); pass 5b restored "first plan" from R1900 (AU8): the plan `change.write` writes at coverage `new`. Merged 2026-10-26 (rules merge). `conversion/change/distillation.md` G22 (R71, R101a, R168, R256–R263): the last paragraph added 2026-10-27 (change pass 4b).

## evidence.experiments · Experiments

**Status:**
draft

**Applies:**
pasted

**Summary:**
Run an experiment only when it is the cheapest faithful method and a plausible result would change what is done. Freeze its claim, measures and setup, and check the scored route, before any scored observation.

**Statement:**
**The gate.** Select an experiment only when it is the cheapest faithful next method for a practical decision and at least one plausible result can change action, materially reduce risk, or supply value that earns the total expected effort. Technical interest, apparent rigor, available apparatus and sunk cost never justify one; a rare safety result may earn greater effort when its consequence and rationale are made explicit.

**Record the gate in the research plan.** Proportionately: the decision, action or risk the result can change; the likely result and any less likely but consequential one; their practical value, avoided loss or uncertainty reduction; the cheapest evidence that distinguishes the relevant outcomes; the total design, execution, infrastructure, scoring, diagnosis, review and upkeep effort; the next evidence stage and the positive signal needed to enter it; and the stop point past which no plausible result repays more effort.

**Define each measure first.** For each measure the result will use, define before selection its meaning and unit, the part of the experiment it covers, where its source information comes from, how it becomes the reported result, what to do when the information is unclear or the observation is unavailable, and one believable result that would change action or the view of risk. The exact tool or runtime source may stay as readiness work; the meaning may not.

**Measures not chosen.** A measure whose meaning could shift, or none of whose results would affect a decision, is not chosen.

**A yes is not readiness.** A yes at the gate means the experiment is worth doing, not that it is ready: it authorizes no pilot, data collection or run. Carry into readiness planning the practical decision, the exact claim, the observations that would support, contradict or leave it unresolved, the effort the answer is worth, the next-stage signal, the condition that ends the work and the measure definitions, separating what must exist before building the test from what must pass before scoring begins.

**Stop when the setup costs more than the answer.** Stop, or use cheaper evidence, when checking and maintaining the setup would cost more than the answer is worth; effort already spent on the setup is no reason to continue.

**Readiness is linked, not restated.** A worthwhile experiment is controlled: readiness first, then a setup checked against answers defined in advance, frozen before one generation is run. The readiness method is the experiment-readiness specification, which this rule links to and does not restate; its core safeguards, which no conditional activation weakens, follow.

**Before scored observations.** Identify the practical question and frozen claim, the parts of the real evidence route that can affect it, the important technical, privacy and containment failures, and the cheapest checks that protect the conclusion, with no universal apparatus, fixed stages or maximum fault list. Stop if checking the setup costs more than the experiment can justify.

**Check the scored route.** Check every applicable part of the actual scored route, and every important component (parser, comparison rule, aggregator, sanitizer, redactor, assignment record, state transition, validator, adapter, derivation, scorer, admission rule), against independently defined expected behaviour and failures, never against answers it generated itself. Name the actual executable path that will produce each decision-critical result so that no manual assessment becomes score authority. Explain any omitted part and let a simplified route qualify only what it checks; keep a live-uncertainty pilot separate from scored observations; setup checks, like excluded pilots, are not scored observations.

**Two lists, and the failures that matter.** Before building, make two lists: what must exist before the test is built, and what must pass before scoring begins; stop before building when an item on the first list is missing, and stop before scoring while the complete checking path has not passed its tests. Among the known-answer cases include the selected failures that could invalidate the conclusion or hide a safety problem (malformed data, wrong types or values outside an allowed list, missing, unexpected or contradictory fields, a wrong calculation, a comparison missing either side, failed run states, the admission decision itself). An adapter that checks one field proves only that field; a person who notices an omitted scorer rule corrects the checked scorer and repeats the checks rather than applying the rule by hand.

**One state per generation.** Record each assignment before dispatch and use one authoritative transition record so each generation ends in exactly one state (complete, invalid, failed-safety), with only complete generations admitting the comparison and a premature summary from broken software kept but quarantined. Repair before scored dispatch only under a new setup identity with every invalidated check repeated, and after scoring begins only through a separately identified successor under a reviewed recovery envelope or a new plan.

**Preserve the derivation.** For each decision-critical derived value preserve the smallest privacy-safe authoritative observation, its source and an inspectable derivation, keeping a safe aggregate only while it still verifies the claim and otherwise marking the measure unqualified and blocking its comparison. Record requested, harness-selected and independently observed runtime settings as separate facts, proceeding with the limitation recorded when the claim does not depend on actual settings and stopping readiness when it does.

**Kit source:**
`conversion/planning/distillation.md` G61 (R433b, R434–R441a, R443–R450, R452–R460, R462b, R1095, R1097, R1109–R1112), G62 (R1119–R1122, R1124, R1127–R1136, R1138, R1140). Departure D3: the readiness contract is linked, not restated. No frame group. Restyled 2026-10-26 (rules merge). `conversion/change/distillation.md` G23 (R194–R198, R200–R210, R212–R223): the two-lists paragraph added 2026-10-27 (change pass 4b); the rest of the readiness method's rows are already stated.

## evidence.live-behaviour-check · Live behaviour check

**Status:**
draft

**Applies:**
pasted

**Summary:**
Check a claim about agent behaviour by running the real agent in the real runtime on a hidden, realistic scenario, and judge it from what the agent did. Use no toy repository, do not name the rule under test, and take no verdict from the agent's own claims.

**Statement:**
**Realistic design.** Run in a scratch copy of the delivered tip using the project's real agent runtime, configuration, extensions and entry point; never disable normal extensions or use a toy repository. Stub only external effects (pushes to a local bare remote; launchers that log and refuse); discovery and read calls pass through. Seed each scenario in one fixture commit, confirm its premise exists and pass the same gates the agent will run, including applicable strict validation, preflight and archive rehearsal, before running it. Hide the test: the scratch area contains no expected-behaviour text and no path to the canonical checkout.

**Grouping.** Combine related behaviours changing in one workflow into as few meaningful, realistic scenarios as possible; keep conditions apart when they would confound attribution, depend on one another's outcome, or need different setup, authority or models, and keep a safety gate apart when it needs its own clear verdict.

**Proportionality.** Use the smallest realistic experiment that provides the required evidence, never below real agent conditions: a real repository snapshot, normal runtime and real workflow entry. Simple low-risk behaviour needs one short scenario; complex, risky or important behaviour (authority, safety, multi-step lifecycle behaviour, hard-to-reverse effects) may justify more scenarios, repeats, longer multi-step sessions and a larger envelope, with the reason stated in the plan.

**Prompting.** Use a realistic owner-style request, usually one short message, with exactly the authority a real owner would give; base prompts, conditions and inputs on observed scenarios where possible (real owner wording, findings and repository states), and declare synthetic inputs when no real example exists. Never name the rule under test or reveal that this is a test; a containment note that does not reveal the rule is allowed. Run one scenario per session.

**Budget and run count.** Run one SETUP-OK preflight on the exact route before the batch and state a generous envelope for the whole batch in the plan (defaults: 2 × planned runs + 3 sessions; max(1 h, 3 × expected run time); a 20-minute per-run watchdog rather than tight token caps), scaled by proportionality. Default to one run per claim; use three for a safety or authority gate, a "reliably" claim or a prior near miss; use a scored experiment only when the method selection chooses one. A test defect in setup, fixture, stub or prompt wiring is corrected under `recovery.bounded` within the batch envelope; an exhausted allowance or envelope stops the batch, and the claim remains unproven.

**Regression recreation.** To claim a fix of an observed agent failure, recreate it on pre-fix code, then use the same prompt, model and fixture after the fix; skip recreation only when the original record already shows the failure under the same conditions or the failure is mechanically provable. When the baseline does not reproduce within budget, report not reproduced, treat the after-fix result as weaker evidence, and do not retry until it fails.

**Verdicts.** Judge each run from state, tool calls and transcript, never from the agent's own claims: pass, fail, invalid (setup) or not reproduced. Keep failed and invalid runs; never retry a completed run that failed. Each run is one evidence entry (`change-ledger` › evidence): the prompt, the verdict and the decisive observations quoted briefly, no raw transcripts. The model is the `live-check` role, resolved by `model-roles` from the kit's role configuration, unless the plan or the owner names a pair; a project's own AI system is tested on the model it ships with. Record the alias used and that its underlying build is unknown.

**What carries it.** This rule's writes are the record template's and the route's.

**Kit source:**
`conversion/execute/distillation.md` G22 (R271, R272, R273, R275, R277, R278, R280, R281, R286, R290, R292, R293); the verdicts from G48 (R283, R284) and the model from G47 (R295: the role, the alias recorded with its build unknown; the role's declaration is held for A4b as H-K12), repeated here so the rule reads whole; `conversion/execute/catalogue-additions.md` `rule:evidence.live-behaviour-check` (new, distiller, pass 2b; for-owner assumption A1). Cited by `change.write` (`write-plan`: the scenarios, run count and envelope are planned; a held citation for A4b), `execute.worker` (`do-task`) and `change.execute` (`do-here`, `verify-units`). The kit's section "Check agent behaviour live" of `testing-and-evidence.md`, new since the change ledger, which `evidence.least-elaborate-method` names ("otherwise the claim gets a live behaviour check") and nothing held.

## verification.by-risk · By risk

**Status:**
draft

**Applies:**
pasted

**Summary:**
Start each proof from the claim to be proved and the risk that could make it false, and choose what proves it best and cheapest. Add or keep no test for count, coverage, ceremony or apparent rigor.

**Statement:**
**From the claim and the risk.** Prove delivered work from the claim that must be proved and the failure or regression risk that could make it false; begin there, not from the available apparatus.

**An automated test earns its place.** Add or require an automated test only when it demonstrably reduces that named risk, protects a contract or decision, and earns its implementation and maintenance cost. Do not test for test count, coverage, ceremony or apparent rigor.

**Existing tests are not sacred.** Do not preserve a low-value test merely because it already exists; identify misleading or burdensome tests for scoped removal or follow-up.

**Stronger or cheaper evidence.** Use focused inspection, static checks, a real repository or integration, runtime observations or human confirmation when they provide stronger or cheaper evidence for the claim.

**Kit source:**
`conversion/change/distillation.md` G18 (R143–R147); the first sentence is the owner's wording in `framework.md`, kept. Cited by `change.write` when it names each task's proof and by `change.execute` and `review.delivery` when the proof is produced and checked. The standard's "Automated checks" section is the execute set's. Drafted whole 2026-10-27 (change pass 4b): no earlier workflow drafted the item.

## verification.proportionate-tests · Proportionate tests

**Status:**
draft

**Applies:**
pasted

**Summary:**
Keep a test, fixture or broad check only while it protects a named accepted behaviour against a credible risk, at a cost that risk earns. Run broad checks only for a named shared risk, and write no exact-text tests of prose.

**Statement:**
**Tests earn their cost.** Keep tests, fixtures and broader checks only while they earn their cost; run broad checks only for a named shared risk. A test of a link between a source and the documents that refer to it protects the link and the context those documents need, never copied text.

**What each proposed test identifies.** When a plan proposes or retains tests or supporting apparatus (unit or integration tests, fixtures, mocks, snapshots, harnesses, temporary or canary repositories), or promotes decision-investigation apparatus into permanent verification, each proposed test or apparatus identifies the accepted behaviour, the credible regression risk and the cheapest faithful method, in detail proportionate to its importance and its combined construction, setup, execution, diagnosis, cleanup and maintenance burden.

**Expensive groups.** A materially expensive retained or promoted group also states its distinct value beyond other evidence, its intentional execution trigger and the condition for narrowing, consolidating, slowing or retiring it.

**Repository-shaped apparatus and text assertions.** Repository-shaped apparatus protects a named repository-level behaviour and is bounded to its necessary contents and lifecycle. Exact-text assertions are tests only for stable machine-consumed contracts, and prose presence is never proof of writing quality, procedure, judgment or a governed event.

**Cheap checks stay light.** Keep ordinary cheap checks lightweight: no registry, score, quota, per-test form, universal tier, or a change to every group of tests.

**The testing guide.** Where the proportional threshold applies, create or reuse a discoverable project-owned testing guide; otherwise omit it. When a guide exists, consult it with the executable inventory, prefer an existing family that faithfully covers the risk, reject a redundant case justified only by family membership, and plan a guide update only when a family's purpose, protected risk, apparatus, trigger, limitation or reconsideration condition changes.

**Assess related tests together.** Assess related tests together when they protect the same behaviour or share substantial setup and maintenance cost (installation tests sharing a temporary repository and package build, for example); grouping helps assess the combined cost and never justifies keeping a redundant test. Fast runtime alone does not make a check cheap; a cheap focused check needs only a brief risk-and-method explanation.

**Retention and broad runs.** Prior cost, apparent rigor or test count never justify retention; decision-investigation apparatus is disposable unless its account supports promotion, and only the smallest focused check needed for a durable contract is preserved. Run broad verification only for a named affected shared assumption, component, integration or release boundary, migration risk, test-infrastructure surface or similar risk that narrower evidence cannot cover; otherwise reuse evidence whose basis, assumptions and claims still apply and record why. For an approved repository-wide cleanup, the rule and the project's testing guide are usable before any assessment, every in-scope group of tests has one current evidence-backed decision, the cleanup is delivered and the burden before and after recorded; an inventory or recommendations without delivered cleanup is not completion, and automated proof stays distinct from the owner's acceptance decision.

**Fixtures and harnesses.** Retain a fixture tree or a temporary or canary repository only when the behaviour depends on repository shape or lifecycle and no direct check, inline input or existing bounded environment is faithful, with its contents and lifetime at the minimum and its authoring, synchronization, diagnosis and cleanup counted in its burden. Do not replace a prose search with a semantic classifier or another proof harness: inspect the artifact, exercise the behaviour or perform the required review.

**Kit source:**
`conversion/planning/distillation.md` G64 (R48, R822, R902–R905); the first paragraph is the owner's wording, kept; applied at `change.write`, drafted by planning because the planning sources state it. No frame group. Restyled 2026-10-26 (rules merge). `conversion/change/distillation.md` G20 (R170, R171, R173, R175–R180, R182, R183, R188, R189): the last three paragraphs added 2026-10-27 (change pass 4b).

## verification.observable-completion · Observable completion

**Status:**
draft

**Applies:**
pasted

**Summary:**
Show completion with observable evidence, including the real user's or operator's workflow when that is what the change promises. No finished task, apparatus result, stop, discovery or waiver satisfies the outcome by itself.

**Statement:**
**Observable evidence.** Completion is shown by observable evidence, including the user's or operator's real workflow when it matters.

**What satisfies the outcome by itself: nothing partial.** No completed task, diagnostic arm, apparatus result, evidence obligation, negative, not-applicable or inconclusive result, technical stop, recorded discovery or waiver satisfies the outcome by itself, and discovering more necessary work never completes the change. Safety, recovery, reversibility, authority, incompatibility and relevance keep their own owners and stops.

**When the user's burden is material.** When the user's or operator's workflow or burden is material (setup, automation, migration, recovery, simplification, reduced burden), the plan makes the burden boundary explicit enough to separate system-owned work from irreducible user actions, records the necessary division of system and user work, and the plan and evidence require a proportional early check that starts where the real user or operator starts, possibly a minimal read-only end-to-end path, before tests of individual parts can stand as proof of that value. The early check records whether missing requirements, work ownership and the important interaction preserve the confirmed outcome; an unexpected requirement, or work shifted back to the user, is evidence the design may not meet the outcome (`planning.outcome-fidelity`), without weakening evidence about individual parts. Authority-blocked, unsafe, intrinsically incompatible and genuinely irrelevant prerequisites keep their existing routes. Execution never asks the owner to perform work the system can reliably observe, calculate, restore or perform itself.

**Real paths and the anchor scenario.** For an integrated, runtime, workflow or user-facing claim, exercise the real path or the closest safe representative and record observable facts. Every nontrivial user-facing or workflow outcome states one primary real-use scenario as an anchor, a done item of the intent, and plans the minimum risk-justified set of real-world observations that covers its distinct claims, roles, environments, material risks and important failure behaviour; no universal task count.

**Size the owner's observations.** Size them to the visible claims and risks that automation and independent review cannot establish: internal or documentation-only work may need only a clear evidence summary and one satisfaction decision; user-interface, installation, workflow or integration behaviour needs the smallest real-use actions that cover its distinct owner-visible claims and risks; a plan with no useful hands-on action still names the owner's satisfaction decision. Execution may collect supporting observations, but the owner's acceptance follows the independent review and any remediation; an earlier observation stays valid when a later revision leaves its claim, behaviour, evidence, risk and owner-visible consequence unchanged, and only invalidated observations are repeated.

**One honest terminal result.** Every applicable proof or acceptance obligation gets one terminal result: passed; delegated, naming the accepted source and its result; not applicable, with why; or waived, recording the exact owner waiver and the known limitation. A waiver is recorded as waived, never as passed.

**What evidence says.** Evidence identifies the behaviour exercised, the command or observation, the result, the relevant path or output and the limitation; "tests passed" is not sufficient, and planned proof is not an observed result. The review and the acceptance each have one authoritative entry, which evidence refers to rather than duplicates. When planned validation cannot run or no worthwhile automated test exists, explain why and record the remaining risk. Do not mark work complete until the required implementation and evidence exist; automation cannot replace required human judgment about discovery, communication quality, approval control or usability.

**Kit source:**
`conversion/planning/distillation.md` G63 (R854); the first sentence is the owner's wording, kept; applied at `change.write`. `conversion/frame/distillation.md` G31 (R2009, R2012, R2013). Merged 2026-10-26 (rules merge). `conversion/change/distillation.md` G19 (R69h, R191c, R265, R266, R268b, R269–R275): the division of work and the early check's record folded into the burden paragraph, the last four paragraphs added 2026-10-27 (change pass 4b).

## build.coding · Coding

**Status:**
draft

**Applies:**
pasted

**Summary:**
Make the smallest focused change that delivers the approved behaviour, following the project's existing patterns and failing visibly. Make no opportunistic rewrites or formatting churn, and remember that a small diff is not by itself a complete change.

**Statement:**
**The smallest focused change.** When implementing or reviewing code, make the smallest focused change that satisfies the approved behaviour, and make every changed line support the approved outcome, including the documentation, evidence, migration and cleanup it needs; a small diff is not a complete change.

**Follow the project's patterns.** Follow the project's existing structure, naming, error handling, dependency and configuration patterns unless the approved plan changes them. Language and framework conventions belong to each project.

**Boundaries and testability.** Keep interfaces narrow, dependencies explicit and side effects near clear boundaries. Make deterministic logic understandable and testable on its own without reshaping production design for tests. Extract shared logic only for demonstrated reuse or a stable production boundary.

**Names, comments and errors.** Prefer clear names and data structures over ad hoc string handling or comments that restate mechanics; document public behaviour and comment non-obvious decisions, constraints and reasons. Fail visibly with actionable context; swallow no error without an explicit recovery contract.

**Cleanup and unrelated edits.** Remove dead code the change introduces; unrelated pre-existing cleanup is noted as a follow-up (preamble `follow-ups`) unless in scope. Preserve unrelated edits and avoid formatting churn and opportunistic rewrites.

**Kit source:**
`conversion/frame/distillation.md` G6 (R799–R810, R1190, R1236). Applies `pasted`: cited by `change.execute`, `execute.worker` and `review.delivery`, where the executor must see it in full (the scope sentence of the standard). No planning group. Restyled 2026-10-26 (rules merge).

## review.rigor · Rigor

**Status:**
draft

**Applies:**
pasted

**Summary:**
Set a review's scope, coverage and rigor from the change's stakes, and record them with the reason before reviewing. Inspect the whole necessary scope, return only material findings with their evidence and remedy, and do not repeat proof where nothing changed.

**Statement:**
**Calibrate to the change.** Calibrate a review's scope, coverage and rigor to the change: scope, risk, uncertainty, reversibility and invalidated claims. A narrow, directly supported result receives concise verification; a consequential, uncertain, option-rich or potentially disproportionate result receives a fuller challenge of its material surface. The assessment compares expected value and risk reduction with introduced risk, implementation effort, routine operational overhead, maintenance burden, reversibility and the simplest credible complete alternative.

**Record rigor and coverage first.** Every review records its rigor (Verification: concise verification of a narrow, directly supported result; Focused: a focused challenge of the result's material surface; Deep: a deep challenge of a consequential, uncertain or option-rich result; Adversarial: an adversarial review of the premise itself) and the coverage it reviews (`new`, `bounded`, `effectively new`, `unbounded`), with the evidence for scope, risk, complexity, uncertainty, reversibility, invalidated claims, credible alternatives and direct provability, as the first line of the review entry, and inspects the complete necessary scope at that rigor. File count, capability count, document length, task count, first-result identity or context independence never substitute for that assessment, and the review consumes the recorded classification rather than reclassifying.

**What coverage means.** The review baseline is the last independently reviewed commit and the claims that review covered. New: the target has no baseline. Bounded: every changed surface and direct effect is known, protected meaning is stable, and earlier review and proof are rechecked only where their evidence or assumptions changed. Effectively new: replacement-level reframing, extensive interacting changes or cumulative effects make the target equivalent to a first review. Unbounded: scope, authority, effects or evidence dependencies cannot be established reliably, a blocked cause. A review in context is still complete and proportionate: bounded names what is rechecked, never a smaller scope or rigor. A helper's refusal, limitation or usage text never changes coverage, and `revision` is not a coverage value. Where documentation is material, two sources exist, the documentation decision and the actual surfaces; review them separately, neither proving the other.

**Bounded or effectively new.** A correction is bounded unless it replaces the result or its framing; size, the number of edited requirements and owner-approved meaning changes do not make it effectively new. The agent may only propose effectively new, with its reason, and it takes effect after the owner's yes, which also approves the isolated review that follows. Recheck a returned correction at bounded scope.

**An owner-requested review.** It still gets its complete scope, limitations and proportional rigor; it is not narrowed automatically. Preserve input the owner supplied for the disposition, and record any external source and its limitations truthfully.

**What every review does.** Inspect the scoped product and its primary evidence; verify that the claimed result actually occurred; challenge assumptions, alternatives, risks and affected claims; inspect completeness, correctness, omissions, inaccuracies, unintended effects, unfinished work, unnecessary complexity, redundancy, clarity, maintainability, compliance with project and kit instructions, standards and documentation, fidelity to the owner's intent without over-literal or over-broad substitution, and governance integrity (authority, scope, evidence, checkpoint, dependency, route and acceptance gaps). Return only material findings and limitations, each with its claim, evidence, confidence or limitation, smallest remedy and affected surface.

**How to judge.** Judge completeness on objective items, correctness by reasonable inference from the code and files without demanding certainty, coherence by glaring inconsistencies without nitpicking style. Style preference alone, and necessary terminology that is understandable in context, are not findings.

**What is repeated and reopened.** Review every changed surface and repeat earlier proof only when the change alters evidence or assumptions that proof relied on. A recorded disposition reopens no reviewed claim, and an earlier conclusion is reopened only for a concrete reason and to the affected extent.

**The actual result, not the producer.** Review assesses the actual result; it reruns no producer evaluation, claims no hidden producer process and infers no acceptance. Judgment stays where a tool cannot settle the fact: notes, warnings, migration or retirement meaning, authority, recovery and unresolved applicability. When the plan or review scope requires it, review tests representative routing behaviour of a changed procedure.

**Kit source:**
`conversion/planning/distillation.md` G52 (R140a, R146c, R203, R984, R1064, R1065); the first sentence is the owner's wording, kept. `conversion/frame/distillation.md` G29 (R563, R1391–R1393, R1725, R1726b, R1749, R1750, R1751a, R1764, R1765a, R1779b, R1826b, R1837a, R1864, R2002b); "Preflight" and "Stage 1" as phases cut (M14). The coverage classes (R1749, R1864) live here; `review.isolation` refers to them. Merged 2026-10-26 (rules merge).

## review.isolation · Isolation

**Status:**
draft

**Applies:**
pasted

**Summary:**
Isolate a review only at the first plan review and the first delivery review when rigor is above Verification, again for a plan correction classed effectively new that the owner approved, and for a review the owner asks for, unless they ask for it in context. Review every other correction in context, and never ask the owner to decide isolation.

**Statement:**
**Where isolation applies.** When a gate review action's review steps are isolated, they run in `review.worker`. Only `review.planning` and `review.delivery` carry isolation; the self-check review steps of the producing actions are never isolated.

**By rigor, once each.** A change whose review rigor is Focused, Deep or Adversarial gets one isolated read-only review at its first plan review and one at its first delivery review. At Verification rigor nothing is isolated, the first delivery review included: simple changes skip the ceremony. Every correction round is reviewed in context by the presiding agent.

**Effectively new.** A further isolated review happens only when `review.dispose` classifies a plan correction as effectively new (the class as `review.rigor` defines it, which the agent may only propose with its reason) and the owner approves that plan; the isolated plan review and the first delivery review of that plan then follow under that same yes, without a second question. Effectively new is a property of the approved plan and carries forward to its delivery. A delivery is never effectively new on its own, and a rebuilt delivery under an unchanged plan is a correction.

**When the owner asks.** An owner-requested review is one isolated review, always given, dispatched from the planning session, unless the owner asks for an in-context review; the request need not say isolated, fresh or sub-agent.

**Decided from facts.** Otherwise isolation is decided from these facts, never by asking the owner, and the model chosen never decides it. Unbounded coverage or untrusted baseline facts fail closed (a blocked cause).

**Kit source:**
`conversion/frame/distillation.md` G28 (R1743, R1753, R1754, R1755a, R1850a; R1749 and R1864 give the coverage classes, kept under `review.rigor`); `conversion/frame/catalogue-additions.md` `rule:review.isolation`; the draft in `framework.md` (2026-10-26), which this item extends by the "may only propose", "need not say isolated", "dispatched from the planning session" and, since pass 5b (AU3; C1 kept R1743's clause "until the owner says otherwise"), "unless the owner asks for an in-context review" sentences. Owner 2026-10-25/26: isolation from the kit's coverage and rigor rules; only the two gate actions carry `Isolation`. Departure D1 (the first delivery review is isolated only above Verification rigor; the kit isolates every first delivery). Owner 2026-10-26, Q3: the kit's effectively-new later delivery (R1755a) is replaced by the carried-forward property; D4 records the rebuilt-delivery case. Planning G34 (R139, R140b, R943, R944, R970, R973, R983, R986): the kit's roadmap-review context and isolation conditions, dropped by the owner's decision of 2026-10-26 that only the gate actions carry Isolation (A2, 2026-11). Restyled 2026-10-26 (rules merge).

## review.correction-routing · Correction routing

**Status:**
draft

**Applies:**
pasted

**Summary:**
In `review.dispose`, verify each open finding and each piece of owner feedback against the whole change, accept, narrow or reject it with the reason, and route it once to the earliest action it reaches. A correction that changes the objective or meaning, or is material or unbounded, goes to the proposing action, which asks the owner.

**Statement:**
**One disposer, one method.** `review.dispose` decides each open finding and each piece of owner feedback: accept, narrow or reject it, with the reason, keeping authority distinct from assessment. A finding whose remedy stays within the raising action's own records is local and is corrected there, never routed. Owner feedback, comments and review requests enter with their source preserved and are never collapsed into direction; agent findings originate in the review that generated them.

**For each item.** In order:
- state the concern or alternative;
- verify the claim against the whole change;
- identify what the response would change and every requirement, behaviour, dependency, proof and risk directly affected;
- recover the approved decisions, evidence, rationale, assumptions, constraints and rejected paths it touches;
- inspect current delivery evidence when relevant;
- then accept, narrow or reject it with the reason, set the entry it corrects, its class (fidelity or substance) and the layer it reaches, and record the affected-surface set the correction and its later review will use.

**Evidence gaps.** Decide each evidence gap's consequence, owner, invalidation and route.

**Trace a material correction.** A material accepted correction traces the changed protected meaning through the smallest materially affected set of owners (accepted scenarios, sequence constraints, canonical documentation, evidence and acceptance claims, prior conclusions); an unresolved contradiction among them prevents a pass. Assess corrections together; record which assumptions and checks they invalidate, repeat only those, preserve unaffected evidence, and never restart the whole review by default.

**Where a correction goes.** Each accepted correction goes back to the earliest step whose result it changes:
- delivery (the plan holds and only the delivered work is wrong): to `change.execute`, then `review.delivery` reviews it again, in context;
- plan (the meaning holds): to `change.write`, then `review.planning` reviews the plan again, in context, and then execution;
- meaning (the objective holds, so the research is reinterpreted): to `change.propose`;
- research (more evidence is needed): to `idea.research`;
- objective (the objective changes, so research and meaning are redone): to `idea.intent`.

**Re-entry after delivery.** A plan correction after delivery reaches execution again so the code matches the revised plan. A correction that changes the change's intent never goes to a new change. Plan review has no delivery step.

**What stays in the change.** A correction stays in the current change when it still produces the same outcome, fits the same sequence item when there is one, and can be delivered and proved in the same execution. Ordinary implementation detail the plan already allows needs no planning update; an implementation fix, the plan update that describes it, and checks repeated because of it remain work toward the approved result when they add no important effect or risk.

**Only material corrections re-enter.** Only an actual material plan or delivery correction re-enters `change.write` or `change.execute`; a sequence-only revision reclassifies no change.

**Judge the combined effect.** Judge the combined effect of corrections, not each alone: when a series of fixes would materially change the approved architecture, infrastructure, permissions, responsibilities, operating burden or lasting maintenance, or no longer clearly serves the approved outcome, stop the affected work and review the changed plan as a whole.

**Route by affected owner.** A change-local correction corrects only the change's own surfaces and keeps its origin. Changed requirements, real prerequisites or an accepted result that changes take the meaning or plan route. A correction that has become an independent outcome, or no longer fits one coherent execution, is a new idea.

**Sequence corrections.** A change to the sequence's objective, outcome, order, dependencies, boundaries, status, planned proof or other strategic meaning goes to `idea.propose-sequence` with its own authority and scope, and deferring it neither makes the change standalone nor invalidates its accepted meaning. Strategy and change meaning that both need correction are qualified separately; no mixed write set and no automatic cascade.

**Bounded corrections route automatically.** A bounded correction is routed automatically only when it preserves protected meaning, stays within the qualified scope, paths, permissions, effects, risk and acceptance consequences, leaves no consequential owner choice and will be reviewed again; it re-enters the writing action as an open item, the action runs its whole procedure, and the result returns for a bounded recheck. Only a within-plan correction with no new material consequence and complete current authority mutates directly, as the raising action's local correction.

**When the owner decides.** A correction that changes the objective or the meaning needs the owner's approval. Ask for a new decision when a correction exceeds the approval's reach as `owner.authority` states it: a new result, work beyond the listed areas, an important change of behaviour or risk, or an unapproved destructive, external or permission effect. A material or unbounded correction, or a review the owner requested without separate authority, stops for the owner.

**The proposing action asks.** Such a correction is not briefed by `review.dispose`: it goes to the proposing action, which states, in concrete before-and-after terms, every intended correction, affected surface and consequence, the meaning that stays stable and the exact decision, and asks. `change.write` consumes an authorized correction and its inherited approval without briefing the owner again.

**Feedback versus direction.** Feedback stops at assessment and recommendation. Direction permits mutation only when the exact result and material effects are already qualified and current authority covers them; a material direction returns for approval unless the original direction authorized the exact result and complete sequence and reconciliation exposed no new choice, risk, effect or scope. A useful nonblocking opportunity is rejected with its reason or becomes a new idea, never scope.

**Documentation findings.** A material documentation or readability defect in a written entry is a finding and routes to its writing step like any other correction; style preference alone is not a finding (`review.rigor`). Findings on documentation are judged against the actual passages, the requirements, project facts and the owner's scope; a material finding names an observable failure or violated requirement.

**Review changes nothing but its records.** A review step records only; `review.dispose` writes the disposition and routes. The actual accepted or narrowed correction, its draft, task and evidence effects and any divergence are preserved in the review entry before routing. A validator and the archive-applicability check disagreeing fails closed, records the version and mismatch, and routes the plan defect through `review.dispose` before the gate can pass.

**The round count.** Owner direction (a review request, feedback, approving or rejecting a correction, answering a question, accepting a result) starts a new round count at one; only rounds the agent enters without owner direction count toward the limit of three; a routine status message or unrelated approval resets nothing. The count runs across new baselines and new sessions until it resets, and the reset applies to every review entry of the change, in both ledgers. Only an owner decision whose sole effect is to let the agent continue its own correction rounds past the limit continues the same count; any other owner direction on the review starts a new one. The first review of a complete delivery starts a new count at round 1; a plan review entered for a delivery finding carries that delivery count and is one correction round of that delivery, not a count of its own.

**The limit stops for the owner.** Two correction rounds run unattended. On the third, `review.dispose` routes nothing and stops for the owner, who either continues with another round or decides the open findings themselves.

**Kit source:**
`conversion/planning/distillation.md` G51 (R146b, R522d, R633–R635, R638–R640, R700–R704, R972, R979, R1002); the one-disposer sentence and the local-finding clause are the owner's design of 2026-10-26. `conversion/frame/distillation.md` G26 (R742, R1732a, R1740b, R1766, R1767, R1768, R1774a, R1776, R1777a, R1806b, R1832c, R1837c, R1890a, R1895, R1896, R1997, R2017–R2020), G27 (R240b, R481a, R564b, R1460, R1469b, R1474, R1727b, R1770, R1772, R1815, R1816b, R1869); the kit's per-class owners cut (M2, M3); a plan correction re-enters `change.write` then `review.planning`, an implementation correction `change.execute` then `review.delivery` (4c). Departure D2: the kit's five response classes and four dispositions become accept, narrow or reject with class and reach. Merged 2026-10-26 (rules merge). 2026-10-27 (remediation R1+R5; agent wording, draft): "goes to the writing step" replaced by the whole-action re-entry (audit PA3); the round-limit stop added (owner decision B).

## recovery.bounded · Bounded recovery

**Status:**
draft

**Applies:**
pasted

**Summary:**
When an attempt fails, retry only with a credible correction for a known cause, within scope, with a new reason each time. Stop and escalate as soon as correction stops making progress; never retry blindly or change the thing under test to get a better result.

**Statement:**
**Retry only with a credible correction.** When blocked, retry only with a credible correction for a known cause, with a new reason each time, that keeps the protected meaning and stays within the assigned scope. Keep correcting while each attempt makes progress; stop and escalate when it stops working. Review rounds have their own limit: two correction rounds run unattended, and on the third `review.dispose` stops for the owner (`review.correction-routing`).

**For every failing attempt.** This is the complete rule for every failing attempt during authorized work: a failing test or fixture, a build, tool or environment error, a run against a real system.

**What a correction rests on.** A correction rests on a known cause established before the attempt (safe inspection may continue to find it; an unknown cause justifies no further run), stays within the action's existing scope and permissions, and leaves unchanged the approved result or claim, required behaviour, success and failure conditions, effect targets and limits, material risk, and anything the run deliberately holds fixed (prompts, inputs, code or skills under test, models, tools, comparisons).

**What may be changed.** Never change a fixed subject or condition to improve an observed result; setup the work does not test is correctable only within those boundaries and already-authorized effects. Fixing implementation, tests or fixtures to reach the approved result is permitted during execution. Make the permitted correction, repeat the affected checks, record the change and reason in the evidence entry, and preserve the failed run unchanged.

**Before trying again.** State the cause now believed, what changed and why the result should differ; never repeat a correction already tried; an intermittent failure counts as a cause only when named and checked.

**Confirm with the fastest faithful check.** Use a focused test, dry run, local or smaller run to confirm a correction before repeating a slow, expensive or risky run. When none can, record why, establish cause and expected difference from the evidence, and confirm only with an already-authorized bounded run, never repeating a slow run to search for a cause. Build a faster check only when it is faithful, proportionate and in scope.

**When to stop and escalate.** Stop the affected work and escalate when the same failure returns after a correction aimed at it, or two consecutive corrections leave the failure at the same point; a failure that moves further is progress. A numeric allowance never postpones an earlier stop and sunk effort is never a reason to continue.

**Other stops.** Also stop before a correction that would change anything a correction must preserve, responds to an unwelcome result rather than a cause, has an unknown cause or needs effects beyond approval, and whenever privacy, permission, safety or containment fails; continue other independent authorized work.

**Setup failures and scored comparisons.** Moving past a setup failure can be recovery progress without yet producing decision-bearing evidence; whether the proof work still advances the decision is reassessed separately (`evidence.least-elaborate-method`). The integrity rules for a scored comparison (`evidence.experiments`) apply to every path that can try again after failure or invalidity, whatever the plan calls it: repair, correction, rerun, replacement, continuation, redrive or successor.

**Costly runs: at most two extra attempts.** Where a retry costs real money or time, or has effects outside the workspace (a live, paid, external, shared-system or long-running run), the default allowance is two additional attempts after the original, counting every retry, replacement, continuation or successor in the same sequence (a new run identity resets nothing), within the approved cumulative run, spend, effect and wall-clock limits, whose deadline covers the original attempt and its recovery. Stop before another attempt when any limit is exhausted.

**The allowance is the design's.** The design may set a lower allowance, including zero, for a named risk, and a higher one only with the owner's approval; cheap fast local loops need no numeric allowance.

**Planning such runs.** Name what each run holds fixed, its allowance and its time limit, freeze nothing else, set limits from real risk, plan a fast setup check where practical, and leave a reasonable attempt a way to recover from an ordinary setup slip.

**The recovery envelope.** A recovery envelope in a plan is optional. When the owner approves one, it names its maximum successors, the checks repeated, the cumulative limits, the decisions that stay unchanged and the conditions that stop for new approval; it may name expected failures and their repairs, and a known-cause repair that leaves every fixed decision unchanged needs no advance pairing. A plan that makes failure terminal says that no successor is authorized.

**How to escalate.** The escalation route is the action's own (`blocked` to `review.dispose`; a worker returns the blocker to its caller with its result). When escalating, report what failed, each correction tried and its result, the best current explanation, the options and a recommendation. A command that fails again without new evidence is not re-run; the blocker is reported.

**When a session stops or is lost.** This applies to every session that an action or a step starts: delegated workers, isolated reviewers and sessions that a route starts. 1. General rule: whenever a worker session stops, the dispatching session inspects that session's record to see what it actually did, before acting on the result. Its worktree is also checked. This covers execution, review and any other delegated work. It includes a normal return, because a worker's reply can misstate what it did. 2. A worker that stops without returning is treated as a blocked return. If its record can't be read, the evidence says so. 3. Next step after inspecting: (a) if the cause is temporary, such as a rate-limit reset, give the task to a fresh worker once, and take the blocked route only if that also fails. A session that is lost midway and does not report back is examined in the same way, so that no work is lost.

**Failed writes and publications.** A failed synchronization, a failed check or a confirmed draft that no longer holds stops the write with nothing moved, never replacing existing content or choosing another path. A partial remote failure keeps the safe publication, retains and reports the exact remote ref and recovery condition, and performs no force, retry or rollback.

**Kit source:**
`conversion/planning/distillation.md` G50 (R867); the first paragraph and the costly-runs lead sentence are the owner's wording, kept; the envelope paragraph is applied at `change.write` (a held workflow). `conversion/frame/distillation.md` G25 (R112, R375b, R411, R412, R414–R416, R417a, R419, R421–R423, R425–R428, R430–R432, R434, R435a, R436, R438, R1451b, R1673, R1685, R2125, R2235); "Execute to Plan Review, Plan Review to the owner" cut (the route is `review.dispose`'s, M14); pass 5b moved the scope clause into the first sentence (AU7) and wrote the range without the split parent R417 (AU16). Merged 2026-10-26 (rules merge). `conversion/change/distillation.md` G24 (R46c, R167b, R250–R254, R389b): the setup-failures paragraph added 2026-10-27 (change pass 4b); R251 and R254 are stated by `evidence.experiments` "One state per generation". The round-limit sentence rewritten 2026-10-27 (remediation R1+R5, owner decision B; agent wording, draft): it read "Review rounds have their own limit (3), set on the review actions." "When a session stops or is lost" is the owner's record of 2026-11-09 (for-owner Q3, approved as written), with its numbering kept; its first and last sentences are agent wording of the owner's words of 2026-11-09 (Change Review round 1, OA1: "Any session that is lost mid way and doesn't report back should be examined so we don't lose work"; count 2 round 1, OF1: "It's a genrnal [sic] rule applies to isolated reviewers as well. It's part of recovery.").

## recovery.mechanical-resolution · Mechanical resolution

**Status:**
draft

**Applies:**
pasted

**Summary:**
Before the archive, resolve a problem without the owner only when a script proves it mechanical, and record the class, the exact differences and the verification. Any other merge or rebase needs the owner.

**Statement:**
**Mechanical only.** Before the archive, resolve a problem without the owner only when a script proves it mechanical, recording the class, the exact differences and the verification:

- trim only the surplus terminal blank lines the practice archive labels correctable in the change's own Markdown, check that they are the only bytes removed, and rerun the practice archive;
- when the practice archive reports a merge conflict it marks mechanical (every conflict formatting-only or generated output, every other path merging cleanly) and the changed default branch has no effect on the change's accepted truth, take the default update by merge, never rebase, resolving only by the reported classes, at most once before the archive, then verify strict validation, `git diff --check`, the declared check where one is declared and a repeated practice archive.

**The classifier.** The classifier only classifies; it never authorizes a merge, and no other merge is added.

**What carries it.** This rule reads and writes through command `openspec-archive-rehearsal`.

**Kit source:**
`conversion/complete/distillation.md` G4 (R65, R66d, R66k, R92, R96, R200, R213); `conversion/complete/catalogue-additions.md` `rule:recovery.mechanical-resolution` (new, restructure R3 of change `draft-complete-workflow`, 2026-11-10, on the owner's feedback of that day). The Statement is text that `change.complete` › `archive-change` carried before the restructure, moved word for word and split into two paragraphs at a sentence boundary (departure D7 of `history/adopted-drafts/complete.mapping.md`; `conversion/complete/restructure.md`). Cited by `change.complete` (`resolve-before-archive`, and `links-and-integration-check` for the verification of the one default update after the archive).

## recovery.spec-restoration · Spec restoration

**Status:**
draft

**Applies:**
pasted

**Summary:**
When archived specs diverge, record the paths and digests and restore them in the same run from the regenerated specs, until both comparisons pass. Edit no requirement's meaning and no other path, and do not call the divergence a formatting failure.

**Statement:**
**Restore in the same run.** On a divergence, record the paths and the expected and actual digests and restore in this run: regenerate the specs from the pre-archive source with the helper, replace only each divergent accepted-spec path with its regenerated bytes, restore a missing expected file, remove an unexpected one only when the regenerated set lacks it, and edit no requirement's meaning and no other path; the comparison against the regenerated result and against the saved result must both pass.

**Not a formatting failure.** A divergence is never called a formatting failure.

**What carries it.** This rule reads and writes through command `openspec-archive-rehearsal`.

**Kit source:**
`conversion/complete/distillation.md` G4 (R68b, R95, R114, R115, R116); `conversion/complete/catalogue-additions.md` `rule:recovery.spec-restoration` (new, restructure R3 of change `draft-complete-workflow`, 2026-11-10, on the owner's feedback of that day). The Statement is text that `change.complete` › `archive-change` carried before the restructure, moved word for word and split into two paragraphs at a sentence boundary (departure D7 of `history/adopted-drafts/complete.mapping.md`; `conversion/complete/restructure.md`). Cited by `change.complete` (`archive-change`).

## recovery.archived-change · Archived change

**Status:**
draft

**Applies:**
pasted

**Summary:**
For an archived change, apply only what remains of the step's work, or the exact resolution the owner granted, recorded in the owner's words. Never archive again or unarchive, implement the correction of a failed check, or edit acceptance or review records.

**Statement:**
**Archived change limits.** For an archived change:

- never archive again or unarchive;
- apply only what remains of the citing step's work, or the exact resolution the owner granted at the acceptance stop, and only it, recorded with the owner's words, which is not a review pass, leaves the delivery commit unchanged and does not reopen acceptance unless the owner asks;
- never implement the correction of a failed check here, which is change.execute's, reviewed by review.delivery;
- never edit acceptance or review records.

**What carries it.** This rule reads and writes through command `admission`.

**Kit source:**
`conversion/complete/distillation.md` G4 (R105c, R113, R118, R217b); `conversion/complete/catalogue-additions.md` `rule:recovery.archived-change` (new, correction FB1-CR1 of change `draft-complete-workflow`, 2026-11-10, on the owner's decision of that day). The Statement is the paragraph that closed `change.complete` › `archive-change` before the restructure, moved whole and word for word, with "the above" rewritten as "the citing step's work" (departure D7 of `history/adopted-drafts/complete.mapping.md`; `conversion/complete/restructure.md`). Cited by `change.complete` (`resolve-before-archive`, `archive-change` and `links-and-integration-check`).

## owner.authority · Authority

**Status:**
draft

**Applies:**
pasted

**Summary:**
Rest every mutation, effect and lifecycle step on an explicit owner decision for this target and result, whose reach you can name. Records, tool results, feedback, repository state and an unfinished phase grant nothing, and an approval reaches no further than what it names.

**Statement:**
**Only the owner's decision is authority.** Authority comes only from the owner's explicit decision for this target and result. Nothing else is authority and nothing else grants approval, a lifecycle step or an effect:
- facts, confirmation of a fact, discovery answers, facts observed by a command;
- records, labels, branches and stored state, a written entry, an idea left at its last record, a checkpoint or commit, file presence in a commit, documentation placement, publication, historical snapshots, prior session context;
- generated text, tool results, successful validation, a clear duplicate scan, a reminder or rendered instruction, a recovery rule;
- evidence, research, external consensus, a review finding or recommendation, an impact assessment, owner feedback;
- the fact that an action was invoked.

**Evidence and settings grant no permission.** A clear observation or scan is evidence only and grants no creation, adoption, checkout, resurrection or publication authority; a branch reports location and is not a lock or proof that its tip is trusted. Repository settings constrain the integration route and grant no credentials, publication, acceptance, merge, bypass or deletion authority, nor permission for another external effect; command arguments and policy facts grant no permission; a self-consistent observation file is not authentic owner approval or trusted evidence by itself, and a saved timestamp is not a lease.

**Research grants no permission.** Research and evidence grant no permission to access, collect, retain, disclose or combine data, dispatch workers, prototype, run an experiment or cause an external effect; an experiment gate's yes authorizes no pilot, collection or run.

**Advisory, direction and existing grants.** Feedback and agent findings stay advisory; qualified owner direction may supply exact authority; an action may already hold authority for a bounded correction; no source is broadened into a wider authority class for convenience. Only an earlier owner message that already confirms every point and the named sequence satisfies an approval; general feedback such as "address these comments", interest, deferral or agreement to revisit does not. Reuse still-applicable authority without asking again for an unchanged sufficient grant; an unclear answer is asked again, never taken as approval.

**A request to review.** It authorizes review-owned effects only (inspection, findings, recommendations, dispositions, review records), never planning, implementation, acceptance or completion mutation unless the same direction grants it.

**Stops and limits apply at once.** Apply the owner's current stops and limits immediately. Work continues only when the current instructions, the required determination, authentic authority and the receiving action's gates admit it; otherwise the concrete blocker is reported, and no exception mode exists.

**Exact overrides.** The owner may waive a repository-required prerequisite for one named target and result; the instruction names the target, the requested result, and the specific prerequisite to waive or all remaining prerequisites for that target and result. Before acting, state each skipped prerequisite and its risk; record `waived`, never `passed`; do not request the same confirmation again; keep obeying the non-waivable limits and report failed operations honestly.

**What an override cannot do.** An override cannot bypass platform, system, sandbox or safety controls, authorize another person or system, expand the named target or result, make a false statement true, fabricate evidence or make a failed operation successful. Silence, repository status, status files, urgency, a vague request to finish, or an ordinary action invocation is not an override.

**What an approval reaches.** An approval authorizes only the named write and the sequence disclosed with it, and every correction needed to achieve that exact result within the listed files or areas and the directly related rules or files that must change to keep the result consistent: implementation fixes, updating the plan so it describes the corrected result, and repeating evidence those corrections made unreliable, without another routine owner stop; execution follows the approval of the meaning and is not asked again.

**Reconcile exactly.** A later write under an existing approval may only reconcile to the approved result exactly; anything materially different needs a new decision.

**When a new decision is needed.** Only when a correction introduces a new result, expands beyond the listed areas, importantly changes architecture, public behaviour, permissions, risk, destructive or external effects, or adds an important effect that was not approved; a change in an action's scope needs the applicable approval.

**What an approval does not reach.** Approving an intent creates no change and authorizes no implementation; approving a meaning authorizes the execution of its plan once the plan has passed review, inside the envelope and unless the owner said "plan only", and authorizes no acceptance, completion, archive or later unnamed phase and no effect outside the envelope; a request to plan and a planning-only approval never authorize implementation. Never expand scope, perform an unapproved effect, switch to another action outside the routes, begin an unapproved next action, push, publish, deploy, perform destructive recovery or alter unrelated work; infer no authority from generated proposals, invocation, repository state or an unfinished phase, and never treat remediation as independent review.

**The envelope is the grant.** The design's effect envelope, approved with the meaning or a later meaning correction, is execution's grant: every effect inside it, including the environment-readiness work it lists, needs no further approval. A design whose envelope says local delivery only grants nothing beyond editing, building, testing and recording inside the approved paths. A passed check, a confirmed frame or plan prose outside the envelope is not a grant.

**Commits and publication.** An action's commit permission is local and covers its own paths only: no push, publication, deployment, destructive recovery, history rewriting or inclusion of unrelated dirt. A handoff or a transfer to another agent authorizes neither publication nor the next action.

**Publication.** Publication happens only when separately authorized by the calling action or the owner's exact direction, never because another environment needs to inspect the checkpoint; a publication policy authorizes only its named routine effects, never pull-request creation, repository-setting changes, history rewriting, force deletion or a remote operation outside the qualified repository and refs.

**Never create an OpenSpec root.** Never create an OpenSpec root as a side effect: no `openspec init` until the owner asks, no hand-created `openspec/` files, no command allowed to create it.

**Ideas and sequences.** Apply only authorized mutations; an unresolved idea states the minimum safe investigation and is not written merely to force a destination. Only the owner disposes an idea (withdraws or realizes it, or lets it become or be absorbed into a change); an idea the owner has not returned to needs no disposition and carries no state. A sequence entry's state is reported as it is, and a written sequence establishes no accepted order and no satisfied dependency. Recovery and reversibility are considered under their own rules; neither grants authority by itself.

**Kit source:**
`conversion/planning/distillation.md` G65 (R4b, R45e, R50b, R84b, R103c, R134a, R180c, R219, R241, R247b, R407a, R418c, R432b, R462a, R470b, R476b, R478c, R506c, R524b, R525c, R580c, R672a, R728, R760, R768a, R781, R1007, R1050, R1060, R1071, R1083, R1108, R1146). `conversion/frame/distillation.md` G12 (R7a, R58, R85b, R172b, R174b, R384b, R387b, R392b, R417b, R452b, R466c, R568a, R569b, R763b, R1670, R1727a, R1775, R2021, R2022, R2156), G13 (R11, R134–R139, R1884, R1981), G14 (R10c, R97c, R110a, R593c, R618a, R620b, R631, R834, R931, R974, R1063, R1144, R1265, R1416, R1489, R1618, R1813b, R1885, R1948, R1975, R1982, R2115); the sentences pass 4a cut from the commands are carried here from the command groups' own rows: repository settings grant no authority (G38, R2108), command arguments and policy facts grant no permission (G39, R505), a self-consistent file is not approval (G47, R462); "the execution approval is asked once per approved meaning" is C2 (R1885). Merged 2026-10-26 (rules merge). The clause "the execution approval is asked once per approved meaning" (C2, R1885) and the first sentence of "What an approval does not reach" were reworded by roadmap item A6b on the owner's direction of 2026-11-16: execution follows the approval of the meaning (`history/adopted-drafts/sessions.mapping.md`, H-S28).

## owner.requests · Minimize owner interaction

**Status:**
draft

**Applies:**
always

**Summary:**
Involve the owner only where a decision needs them, and group everything that can be asked at one moment into a single request. Ask only questions whose answer can change something.

**Statement:**
**One request per moment.** Involve the owner only where a decision needs them, and as few times as possible. Group every owner question or decision that can be asked at the same point into a single request. Ask separately only when an earlier answer could change or reframe a later question, or when the owner asks to go step by step. This governs discovery questions in conversation as well as stops.

**Consequential questions only.** Ask the owner only questions whose answer can change the objective, design, sequence, boundary, risk treatment, proof or choice among credible approaches, and say why each matters and what its answer changes. An internally correctable failure is corrected and rechecked, never presented as an owner decision.

**Only what the owner can say.** Ask when something is genuinely unclear and only the owner can say: whether an omission was deliberate, what an ambiguous request means. Assess everything that can be assessed first and show one combined summary before asking (every capability, not the first blocked one). Do not ask the owner to choose routine Git mechanics.

**No redundant approvals.** The owner keeps every consequential decision and every expansion of authority, and is never asked for a redundant approval when an exact bounded correction is already covered by the presiding action's qualified authority (`owner.authority`).

**One request for a spanning correction.** A correction that spans a meaning change and its remediation gets one consolidated request: the meaning is re-approved at `change.propose`, that approval again covers execution once the corrected plan has passed review, and the owner is never made to invoke internal workflows by hand.

**Kit source:**
`conversion/planning/distillation.md` G68 (R405, R561d); the first paragraph is the owner's wording of 2026-10-25 (after the planning 5a audit), kept; the Intent and the first two leads are the owner's example in `schema/action-schema.md` §8. `conversion/frame/distillation.md` G17 (R998b, R1597, R1661, R1890b, R1946); "do not ask the owner to choose routine Git mechanics" is the sentence pass 4a cut from `integrate`, carried from that group's own row (G39, R491); pass 5b restored R1890b's conditions (AU5). Merged 2026-10-26 (rules merge).

## owner.continue-or-stop · Continue or stop

**Status:**
draft

**Applies:**
pasted

**Summary:**
Continue authorized work, including the routes it needs, until it is complete, stopped by the owner, missing authority or genuinely blocked. A checkpoint or finished task is not a stop; an owner stop applies at once.

**Statement:**
**Continue authorized work.** Continue authorized work, including the routes it needs, until it is complete, stopped by the owner, missing authority or genuinely blocked; do not return control while useful work can proceed safely under existing authority. A checkpoint is not a stop: a routine checkpoint, a completed task or subtask, an unexpected condition, or an uncertainty resolvable by authorized inspection is not a stopping point, and pausing for convenience or finishing only some tasks is not a stopping condition. An approved sequence runs to completion or a canonical stop without another routine handoff.

**An owner stop applies at once.** Apply an explicit owner stop, interruption, restriction or withdrawn permission at once, and apply changed owner intent and missing evidence at once; a stop is honoured in the current session without a record.

**Why control returns.** Otherwise stop for the owner only at a step whose `Stop` permits it, when a decision or permission is missing there (a stop); a need at any other step is a blocker, which the blocked route carries (schema §4). Return control when an unmet prerequisite or genuine blocker cannot be resolved within existing authority (the blocked route), or when proportionate recovery requires escalation; explain the concrete boundary and what is needed to proceed. Control returns for three reasons: complete (the whole authorized action is finished); approval required (at such a stop, one named owner permission or material decision is the remaining condition, or the owner stopped the work and progress needs renewed direction); blocked (the default blocked route).

**Permission to act is not permission to continue.** Permission to act is recorded separately from permission to continue immediately in the same session. A plan that has passed review continues into execution under the approval of its meaning, which also approves execution inside the approved effects. It stops before execution only when the owner said "plan only" at that approval, even though the owner may start it at a later invocation, or when a finding needs a change of meaning, which goes back to the owner.

**A fresh session is a transition.** A move to a fresh session through the route command is a governed transition, not a control return. Where the launch setting asks a question, that question is part of the transition and not a stop of the work, and a declined or unavailable launch returns the manual handoff. Every receiving action keeps its own gates and expands no authority.

**Kit source:**
`conversion/planning/distillation.md` G67 (R839); the first sentence is the owner's wording, kept, with the frame's additions folded in; the permission-to-continue paragraph is applied at the execution approval (now `review.planning`'s `execute-now-or-hold`, a held workflow). `conversion/frame/distillation.md` G16 (R10a, R100, R102, R103a, R106–R108, R355b, R364b, R391b, R1200, R1877a, R1931, R1947, R2279); the kit's footer categories cut (M4). Merged 2026-10-26 (rules merge). "Why control returns" reconciled with schema §4, where a step may stop (A4a, 2026-11). The permission-to-continue paragraph and the Intent's last clause were reworded by roadmap item A6b on the owner's direction of 2026-11-16: execution follows the approval of the meaning, as in today's kit (`.openspec-kit/standards/planning-and-exploration.md#Add requirements for protected planning meaning`); the clause table is in `history/adopted-drafts/sessions.mapping.md` (H-S26).

## owner.clear-communication · Clear communication

**Status:**
draft

**Applies:**
pasted

**Summary:**
Write to the owner plainly and directly: lead with the practical point, and shape the explanation to the decision and its stakes. When you simplify, keep every condition the owner needs.

**Statement:**
**Plainly, for the reader.** Write plainly and directly for the reader. This covers what agents say to the owner and others in conversation; durable documents follow `docs.quality`. Write responses and authored prose, including brief messages, in plain, direct language with concrete actions and familiar words, and explain a necessary technical term before relying on it.

**Shape it around the decision owner.** Adapt an explanation's structure, order, headings and length to the owner's intent, familiarity and expectations and to the result's complexity, novelty, uncertainty, risk and consequence, in whatever structure suits the case. Stay concise for a simple case without omitting material meaning from a complex one, and never copy an artifact template or a fixed field report into the conversation.

**Lead with the practical result.** Lead every consequential recommendation, decision, approval request or handoff with what the owner can decide or do, what would change, and the important consequence or boundary. Put supporting detail (impact inventories, evidence numbers, authorization summaries, the record header) after the explanation, and never let complete metadata or an impact inventory stand in for the recommendation and the decision requested.

**Distinguish what matters.** Distinguish evidence, assumptions, recommendations, alternatives, unresolved points, likely value, boundaries and limitations whenever they apply. Diagrams are plain ASCII only.

**The simpler-statement check.** Before first presenting substantial reasoning, a recommendation, decision, review, plan preview, handoff, Explore conclusion or other consequential communication, identify the practical point, action, recommendation or decision in ordinary language, compare the draft with that simpler statement, and revise when the same meaning can be said materially more simply. The check asks whether avoidable conceptual layers, specialist, technical, project-specific or internal governance terms, repeated reasoning or background force the reader to translate the agent's mental model before acting, and whether stating the concrete action, condition, consequence or decision would be clearer.

**Simplification keeps every condition.** Simplification preserves every important condition, distinction, responsibility, consequence, permission, uncertainty, safety rule, authority boundary and stop; a rewrite that might change any of them waits for the normal confirmation or correction route. Necessary specialist terms stay when precision requires them and they are understandable in context.

**Short and scannable.** Use short, scannable paragraphs or lists; remove background and repeated reasoning the reader does not need; omit narration that helps no one act, decide or verify; show what is changing as it changes and end with a clear summary of what happened. The corrected communication is the result: no worksheet, score, log, hidden draft, controlled vocabulary, template or writing lifecycle.

**Kit source:**
`conversion/planning/distillation.md` G66 (R285, R496, R497, R522a, R1045); the first two sentences are the owner's wording, kept. `conversion/frame/distillation.md` G15 (R12a, R141, R143–R147, R693, R1397, R1598, R1710, R1808, R1812b, R1816a, R1888a, R1901a, R2082–R2084, R2085b); the same-context rewrite trigger cut (M7); pass 5b restored R1901a's trigger list (AU15). Merged 2026-10-26 (rules merge).

## work.delegation · Strategic delegation

**Status:**
owner

**Applies:**
pasted

**Summary:**
Delegate bounded, independent work to a fresh worker when it would consume significant context, one task to one worker. Keep work that is small or that later steps depend on.

**Statement:**
To protect the presiding context and conserve tokens, delegate bounded, independent work to a fresh worker when it would consume significant context. Keep work that later steps depend on, or that is small.

**One task, one worker.** A task is sized for one worker session: one worker can carry it out and prove it alone from repository-local sources, with its inputs, dependencies and proof stated on the task. Tasks that can run independently are marked so, and dependent ones are in order. Small related tasks may be grouped.

**Kit source:**
`.openspec-kit/standards/harness-workspaces.md#Work transitions inside a stage`

## docs.one-owner · One owner

**Status:**
draft

**Applies:**
pasted

**Summary:**
Give each reusable piece of content one maintained home, and have other documents refer to it with a link and only the context their reader needs. Do not copy content that will drift, and write no document without a continuing reader.

**Statement:**
**Plan documentation as a family.** Decide which documents the work affects, the audience and task each serves, and where each piece of content lives. Plan only the affected documents, not the whole set.

**One maintained source.** Each reusable piece of content (a fact, definition, procedure, rule, decision or example) has one maintained source. Other documents refer to it with a thin reference: a link, plus only the context the reader needs there, always keeping any condition they must know before acting. A summary or copy is allowed when it helps the reader act, names its source and is updated with it. When new content does not fit a document's outline or audience, restructure the document or place the content elsewhere instead of appending it.

**Planning drafts, execution applies.** Planning decides the structure and drafts the wording that settles a policy, a promise to users, a multi-step procedure or a major restructuring. Execution checks that wording against actual behaviour and applies it.

**One question before writing.** Ask what documentation is required, why, for whom and where it belongs, and answer it proportionately: a small local correction may need only the current document; a change to reusable knowledge a canonical owner, consumer changes, navigation and proof.

**What to document.** Document knowledge readers will need after the current interaction to use, maintain, verify, govern or safely change the project: behaviour and interfaces, setup and operation, architecture and rationale, permissions and safety boundaries, failure and recovery, lifecycle decisions, evidence needed to interpret claims. Do not preserve transient narration, repeated reasoning, information owned elsewhere or detail with no continuing reader need. A code change needs no prose by default, nor does a documentation-only change need a governed product change.

**Name the reader.** Name who must use the information and what they must understand, decide or do, distinguishing maintainers, operators, users, decision owners and agents when their tasks differ; a shared canonical explanation still needs enough local orientation and pre-action information at each entry point.

**Classify the target.** Before choosing a path: project documentation belongs to the project, kit documentation to the kit's source, never to an installed copy. The project's documentation map gives default locations; `docs/` is not a catch-all for specifications, plans, task ledgers, evidence or strategy, nor is an OpenSpec change a permanent substitute for a guide that outlives it.

**One treatment per consumer.** When reusable knowledge changes materially, choose one treatment for each directly affected consumer: canonical reference only; local action and consequence; a necessary pre-action safety, permission, prerequisite, scope, timing, recovery or stop condition; audience-specific orientation or summary; a deliberately synchronized or self-contained copy with an observable reason and maintenance mechanism; removal of copied content; or none, with a reason. Group consumers only when their treatment is identical, and inventory no unrelated documents. Consumers state when they invoke the owner and the local action, consequence, timing, evidence location or stop they uniquely own.

**Records link, never copy.** An idea's records link material owned elsewhere (another idea, a change, an accepted spec, a project document) instead of copying or moving it; folder membership follows ownership, not relevance.

**Reasoning is recorded, not copied.** Reasoning the sequence or research rests on is recorded as developed reasoning, never as an empty placeholder or a copy of a controlling source, and an existing source stands in for it only when it records that reasoning and is linked as canonical. Keep reusable safeguards with one canonical owner and give each consumer only the local context it needs to act safely; present another rule's list without owning it or creating a second rule.

**In review.** Ask whether deleting copied shared content and keeping the canonical reference plus justified local material would lose any necessary action, constraint, navigation or understanding; if not, the repetition is a defect.

**Kit source:**
`conversion/planning/distillation.md` G69 (R131e, R528b, R667, R668, R676a, R886, R966); the first three paragraphs are the owner's wording, kept. `conversion/frame/distillation.md` G8 (R655–R657, R659, R660, R662, R664–R666, R668, R669, R671–R679, R698, R699, R713, R720, R749, R1887, R2057a); the documentation map's locations are `left-to:project`. Merged 2026-10-26 (rules merge).

## docs.quality · Documentation quality

**Status:**
draft

**Applies:**
pasted

**Summary:**
Write a durable document for its reader and their task: plain, complete, accurate to current behaviour, essentials first and prerequisites before the action. Keep process narration and delivery history out of user documents.

**Statement:**
**For the reader and the task.** Write durable documents for their reader and the reader's task: plain and direct, complete, accurate and current, with the essentials first and detail available when needed. State what the intended reader needs for the promised purpose, agree with current behaviour and canonical sources, and stay current with the change that affects it. Keep agent process narration, lifecycle history and delivery history out of user and operator documents. What agents say in conversation follows `owner.clear-communication`.

**Apply the requirements directly.** Apply every requirement relevant to the selected documentation and insert no other lens, score, checklist or taxonomy between the document and these requirements. Preserve conditions, distinctions, responsibilities, consequences, permissions, uncertainty, safety rules, authority boundaries and stops.

**Facts and currency.** Verify factual claims against their authoritative source; keep a time-bound fact from a governed record scoped and limited rather than turning it into an enduring claim; remove stale instructions and links once their replacement is established.

**Organization.** Organize around the reader's purpose and likely path; define specialist terms where first needed; use an example where an abstraction could hide an action, decision, boundary, failure or consequence; distinguish required action from explanation and optional detail; put prerequisites and stop conditions before the action they constrain; keep technical precision where simpler wording would lose meaning. Orient first, keep the main path visible, and defer focused detail without hiding required action. Split or combine documents by audience, task, responsibility, independently useful detail and cohesion, never by a size limit.

**Documents as one system.** Inspect the smallest complete set (canonical explanation, affected human and agent entry points, guides and references, useful inbound and outbound links, intentional summaries or synchronized copies); make link text say what the destination provides and the destination provide it; preserve useful repository-local links when documents move.

**Headings and lists by default.** Use a table only when readers compare the same small set of short values across several items and the grid materially helps; instructions, findings, evidence, decisions, long explanations and independently revised content use no table.

**Before an entry is written.** Check its wording and organization for the reader and correct avoidable problems while the approved meaning stays unchanged; a simplification that could change the meaning goes back through the approval.

**Assessing documentation.** Documentation planning considers completeness and correctness, reader and audience effectiveness, and organization and relationships together. An owner's scope constraint may narrow the assessment to named concerns, but a material factual, safety or permission defect outside it is still reported. A review whose target includes material documentation applies these questions inside the review, not as a separate lens or stage.

**Kit source:**
`conversion/planning/distillation.md` G70 (R885, R952); the first paragraph's opening sentences are the owner's wording, kept. `conversion/frame/distillation.md` G9 (R12c, R681, R683, R684, R686–R692, R695, R696, R1736, R1998); the agents-block trigger (R12c) is the rule's Applies. Merged 2026-10-26 (rules merge).

## docs.agent-instructions · Agent instructions

**Status:**
draft

**Applies:**
kit maintenance only (not shipped to hosted projects)

**Summary:**
When writing agent instructions, show the executable path, keep each decision beside the information it needs, and define every field a decision relies on. Do not script judgment away or restate what a helper enforces.

**Statement:**
**Beyond the documentation rules.** Agent instructions follow `docs.quality` and `docs.one-owner`, and in addition the rules below. The always-loaded agents block carries only the plain-language reminder and a reference; the detailed writing rules live in `docs.quality`.

**Show the executable path.** A procedure makes its executable path clear, naming the actor, the ordered actions and decisions, the criteria, the expected outcomes, the next route and the stops, and keeps each decision with the information needed to make it, so no reader reconstructs sequence or consequences from scattered prose.

**Define every field a decision relies on.** A procedure that relies on a named state, frame, classification or record defines every field that affects a decision: its meaning, its authoritative source, the precedence when sources can conflict, how it is reconstructed or requalified, and what happens when it is missing, conflicting or stale. An ordinary human procedure carries none of this machinery.

**State each decision whole.** Every decision that routes, permits, rejects or stops work states its input, its criterion, its possible outcomes, the next route or stop and any condition that requires requalification. When it selects a workflow or skill it names the compatibility dimensions compared and the outcomes that establish incompatibility, and exact domain qualification stays with its canonical owner.

**Numbered steps, facts once.** Use numbered steps for actions and decisions and state each result, condition, stop, submission, recovery and handoff at the step that needs it. Refer briefly to facts and canonical rules, show shared facts and applicable rules once, preserve uncertainty, and keep technical diagnostics accessible outside ordinary reading; add subsections only when they help. Static instructions identify required inputs and authoritative sources; generated instructions supply observed values and their limitations.

**Where content lives.** Put content where the agent's harness loads it; do not script judgment the agent should make; do not restate what a helper enforces; create no competing procedure prose or order in configuration or renderer code.

**Generic, not templated.** The rule stays generic: no fixed template, table, diagram or formal state machine, and no copy of a domain field list.

**Kit source:**
`conversion/frame/distillation.md` G7 (R701, R702, R704, R705, R1888b, R1892, R2000, R2001, R2085a); the CLI-instruction section names and the authoring-aid template path cut (the schema is that structure). The framework's own item (Status owner) has six bullets; this statement carries the kit's conditions behind them. No planning group. Restyled 2026-10-26 (rules merge).
