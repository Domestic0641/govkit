# Action framework

The actions, then the catalogues they reference. How this file came to its present shape is in
`docs/framework-history.md`, not here: the text below states only what holds now.

Catalogues: actions reference rules, artifacts and records by id and can
add how each applies. Status `owner` means the wording is the owner's,
`draft` means the agent wrote it for the owner to replace.

Commands: every `osgk` command that refuses returns its code and one recovery class, `retry-safe`, `re-establish`, `new-session`, `owner-action` or `stop`, with its fix text. The runtime refuses an action whose sources fail to load or validate, renders only declared fields, and records each invocation; each refusal has a code and a recovery class. A command prints, at use, the part of its Definition that a card does not show and the text of each rule it delivers (schema §8, "A command's first paragraph"; §8b).

What belongs in Decisions: a judge step is a *deciding* step, with Options, only if at least
one of these holds: (1) it selects a route (a route's "Decided by" names it with
an answer); (2) the owner may need to weigh in (it has a Stop, even "only if …");
(3) it commits protected meaning by choosing among alternatives (solution,
single change or sequence, target name). Everything else the agent reasons over
is a step without Options, or text inside a step. Content developed with the
owner rather than chosen (an objective) is not a decision: it is an entry the
action Records, and the decision is the owner's approval of that entry, whose
Ask names it. The tool flags a deciding step with none of the three.

What the routing layer is: it is not an action and has no card. It is the agent applying the `routing.*` rules to an owner message, in whatever session the message arrives. Routes and rules name two destinations in it. `governance.routing` is `routing.target`, then `routing.primary-idea-first` when several ideas are touched, then `routing.entry-action`. `feedback.routing` is `routing.feedback`.

The preamble topics below are stated once for every action and never per action. Each carries Status, Summary, Statement and Kit source.

## blocked-route · Default blocked route

**Status:**
draft

**Summary:**
Every action's one default route to review.dispose, taken when a concrete blocker stops progress.

**Statement:**
**One default route.** Every action has one default `blocked` route to `review.dispose`. Blocked means that a concrete safety, access, external-state or inseparable-work condition prevents progress, and no safe action within the action's current authority can resolve it. Calling a blocker approved does not make it valid.

**When to take it.** Take it when required input is missing, truncated, inaccessible or inconsistent: reconstruct nothing, summarize nothing and ask nothing. A missing prerequisite artifact that the action reads is such a cause. Take it also when the target or the authorized entry contradicts the records; when git, identity, validation or the commit fails; when an overlap cannot be separated; when a written entry cannot be reconciled with its approval; when an interrupted write left an artifact partly written (on re-entry the procedure runs from its first step and writes only what is missing); when the command finds an incomplete correction packet; and when review coverage is unbounded or baseline facts are missing or untrusted. An isolated review that fails is not a cause (`reviewer-dispatch`). Otherwise finish the action.

**Owner questions.** An owner decision, permission or direction is asked only at a step whose `Stop` permits it. At any other step it is a blocker, and the blocker entry gives the question exactly as you mean it, as what would unblock the action, and names the session that asks (`sessions.owner-questions`).

**The entry.** The route writes the blocker entry to the target's ledger: what stopped, at which step, and what would unblock it. Where possible, analyse a material planning correction into an exact proposal first, so that `review.dispose` receives a decision to make and not a symptom.

**Kit source:**
`conversion/frame/distillation.md` G55 (R109, R995, R998a, R1447c, R1755b, R1817a, R1967); owner decision 2026-10-26 (Q1: an isolated review's failure is handled in `reviewer-dispatch`, not by the blocked route). `conversion/planning/distillation.md` G80 (R2d, R61d, R78a, R155a, R239): the five input, contradiction, failure, overlap and reconciliation causes and the return condition, merged from the planning group's statement, which no drafts file carried (PA14 catalogue merge, remediation R2+R4 part 2; the duplicates cut are in `history/adopted-drafts/frame.mapping.md`). G80's target "the routing layer" is not carried: the target is `review.dispose` (schema §6, owner 2026-10-26; frame departure F3). Re-entry from the first step: schema §6b. Conflict settled (owner, 2026-11-02, A3): G55's reading. G80's "one exact owner decision" is not carried; a lone remaining owner decision is asked at a step whose `Stop` permits it, and elsewhere is a blocker on this route (schema §4; A4a, 2026-11; owner, 2026-11-03, at Change Review: a need the action cannot meet within its scope is a genuine blocker). Which steps may stop for it: only a step whose `Stop` permits (schema §4, A4a, 2026-11; owner, 2026-11-02, STATUS decision log (2), restated 2026-11-03: "a non blocking stop is only possible when the action itself requires or allows user input").
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `blocked-route`.

## context-rules · Context rules

**Status:**
draft

**Summary:**
Read every input from the repository at the observed commit, never from memory; a route carries only what its Information names.

**Statement:**
**Read from the repository.** Read every artifact and record from the repository at the commit the command observed, never from conversation memory. Read a dependency artifact again from disk before you use it, because it may have changed.

**What a route carries.** A route passes only what its Information names: the owner's actual words where the receiver needs them, the handoff point and, where the receiving action accepts them, specific questions, issues or initial ideas. It carries none of the sending action's limits, gates or disclaimers, and no scope, files, tasks, procedure or plan content. The receiving action takes those, with its authority and restrictions, from its own definition, the recorded approvals and the records.

**Isolated review.** An isolated reviewer receives no summary, claim map, risk list or conversation from the presiding agent: it reads the products, the diff from the baseline and the evidence itself. `review.isolation` decides whether a review is isolated. No review step, no choice of model and no agent decides it.

**Kit source:**
`conversion/frame/distillation.md` G56 (R226, R248, R874, R906, R914, R1018, R1042, R1088, R1120, R1127, R2292). Schema §6a; the gate actions' `Isolation` field: schema invariant 16.
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `context-rules`.

## record-header · Record header

**Status:**
draft

**Summary:**
The key: value header the record-header helper writes at the top of every entry.

**Statement:**
**The command writes it.** Every entry starts with the record header, a block of `key: value` lines that the command writes (helper `record-header`). Never compose or edit the header by hand: write the body under the template's headings. A command writes what it measures (commits, counts, times, owner turns); no template asks an agent for it.

**The approval is in the entry.** The approval an entry rests on is kept in the entry itself, as the owner's words and the sequence they authorized. No separate confirmation artifact exists. Reuse an earlier owner message as `owner.authority` says ("In the record").

**Base and checkpoint.** The `base` an entry carries is the commit the command observed at entry. It is not the checkpoint the route committed.

**In a labelled session.** `--help` shows only the session form of the command, with each kind's required level-2 body headings in order; an `--idea`, `--change` or `--action` equal to the label's value is accepted and ignored, and the output says so, and a different value is refused.

**A direction for a later point.** An owner direction about what must happen at a later boundary is recorded as the approval on the entry that the boundary's step reads, such as the review entry's `execution-approved` property. It is applied and discharged when that boundary is reached, and it is never copied into a route. A stop, hold or no-write direction for the current session lives in the session and needs no record. A receiving action checks the exact result of its predecessor and its own gate, under the unchanged originating authority, even when the entry names differ.

**Kit source:**
`conversion/frame/distillation.md` G57 (R336, R622, R1814a). `conversion/planning/distillation.md` G81 (R45d, R50c, R51–R58, R113–R121, R133c, R506b, R1216): "the header the command writes", the reuse of an earlier owner message as the approval, and the pre-write declaration (the kit's declaration of working mode, target, authorized entry, authority evidence, workflow and gate, approved scope, branch and checkpoint) as the header plus the route's commit and trailers, merged from the planning group's statement, which no drafts file carried (PA14 catalogue merge, remediation R2+R4 part 2; the duplicates cut are in `history/adopted-drafts/frame.mapping.md`). The header's shape: owner decision of 2026-10-27 (STATUS decision log; planning decision row R1216), which both statements already carried.
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `record-header`.

## findings-route · Default findings route

**Status:**
draft

**Summary:**
Every action's one default route to review.dispose, taken when its review entry has an open line.

**Statement:**
**One default route.** Every action has one default `findings` route, a re-route to `review.dispose`. An `open` line in the action's review entry stops the procedure at the first non-review step after it, and the route leaves there. Never carry a known open finding into an approval or a write, and take no terminal route while a line is open.

**Local findings.** A local finding does not interrupt: correct it in place and mark its line `corrected`.

**Research unit files.** Taken from `idea.research` while research unit files exist, the route folds them into `research.md` first, in its own commit, and then re-routes.

**Not a finding.** An owner decision, permission or direction needed at a step whose `Stop` does not permit a stop is a blocker, and it takes the `blocked` route.

**Kit source:**
Schema §3 (review: batches and interruption), §3a, §6 (the default `findings` route) and invariant 14. Schema §4, where a step may stop (A4a, 2026-11; owner, 2026-11-03: an owner need at a step that cannot stop takes the blocked route). Added as a preamble topic at A3 (owner, 2026-11-02; B1 card question: the default route and the open-line stop had no topic).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `findings-route`.

## how-to-work · How to work an action

**Status:**
draft

**Summary:**
The order of work for any action: rules, procedure, entries, route.

**Statement:**
1. The always-on rules are in your instruction file, and they apply to every step.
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
**What they are.** Every action starts with the open items addressed to it, which the action command pastes: the lines `review.dispose` accepted and routed here, any blocker that stopped this action, the lines the command derives from inputs that changed since this action's last records, and the open follow-ups for the target. Take them from that block, never from the conversation.

**Apply, do not assess.** Treat each line routed here as a finding of this action. Apply only those lines, and never assess, dispose or confirm them again. Apply them together, in the one commit the route makes. The list of other open lines on the same change is shown for information: do not act on it.

**Run the whole procedure.** The open items are the action's input, not a start marker. On every entry, run the procedure from its first step: each step confirms the record the items do not touch, or remakes the one they do. Preserve the unaffected meaning, decisions, documentation entries and evidence.

**Approval stops.** Do not ask again at an approval stop when what was approved is unchanged, unless an open item routed to that stop is an owner question for it.

**Follow-ups for this target.** A follow-up for this target is input to verify, not a finding to apply. Take it up within this action's own procedure and approval: check its analysis note and its evidence as claims, and write no copy of them. A change to the objective, the sequence or the plan is developed and approved here. An `unconfirmed` follow-up is not shown. The three workers are shown none: the action that launches a worker tells it what it needs to know from them.

**What to do with one.** Then settle it with the helper:

- run `osgk follow-up done` with what took it, when this action has carried it out; at `change.propose`, when the change's proposal and design take it; or at `change.write`, when the change's plan takes it;
- run `osgk follow-up drop` with the owner's words, when the owner agrees that it is not needed;
- or leave it `open` and say so. It is shown again at the target's next action.

**During execution.** `change.execute` does not take up a follow-up for its change. A new one goes to `review.dispose` by the blocked route, which the session that runs `change.execute` takes when its one check before `tasks done` finds it. When a follow-up changes the plan, the plan is corrected before execution resumes, and the action that makes the correction runs `done`. One that concerns only the delivery stays `open` for `review.delivery`, which runs `osgk follow-up done` with the change and the delivery commit when the delivery carried it out. One the delivery did not carry out stays `open` for the acceptance stop.

**Before a close.** A change is not archived while a follow-up for it is `open`. An idea settles every open follow-up for it when a change is proposed from it, except one that belongs to a later item of its sequence or to the sequence itself, and before it closes (`routing.open-items-at-a-close`, "The closing rule" and "Closing an idea"; the card of `change.propose` for a change proposed from it).

**Kit source:**
`conversion/change/distillation.md` G40 (R9c, R14b, R29a, R41a, R42f, R43a, R84b, R95b, R104a, R108a, R126a); schema §6b (owner, 2026-10-26); STATUS 2026-10-26 ("the preamble's open-items fact"). The kit's packet fields, record names and label classes are cut as G40 records (M4, M8). Remediation C (2026-10-27): the whole procedure runs on every entry and the approval stop is not re-asked when unchanged (owner, AU2), except for an owner question routed to it (schema §4; A4a, 2026-11); the header line, the downstream list and the overtaken resolution (owner, the several-findings rule of 2026-10-27); the start-step sentence of 2026-10-26 is retired. The paragraphs on follow-ups: owner revision, 2026-11-15 (confirmed meaning, outcome 4), as the owner changed it on 2026-11-16 after Change Review round 3 (design D10 of change `design-routing-follow-ups-and-focus`, items 4 and 5): a target's actions start with the follow-ups that are for it. Changed by the owner's answers after Change Review round 4 (design D11): the evidence is checked and not copied (for-owner Q13); an idea's follow-ups are settled when a change is proposed from it (Q12); `review.delivery` marks a delivered follow-up done (round 4 Review Finding 2). Changed by design D12: at `change.propose` the proposal and design take a follow-up, and at `change.write` the plan does (the review of D11, Review Findings 1 and 4).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `open-items`.

## follow-ups · Follow-ups

**Status:**
draft

**Summary:**
Anything noticed that belongs to another target is noted as a follow-up: one small file in the project's follow-up list, written through `osgk follow-up`, confirmed by the owner, and shown to its destination at the start of that target's next action.

**Statement:**
**What a follow-up is.** A follow-up is something noticed during work that belongs to another target. It has one primary target, its destination, which receives it: an existing idea, an existing change, or a new idea with a working name. An open follow-up for a new idea not yet created is a proposed idea. Noting a follow-up switches no target, runs no other action and adds nothing to this target's scope.

**Choose the primary target.** Decide the primary target before you add a follow-up, and never leave it undecided. Check the existing ideas and the active changes (fact `idea.summary`, helper `active-changes`) and the proposed ideas (`osgk follow-up list --new-idea`). If one of them covers the item, it is the primary target. If none does, the primary target is a new idea, unless the item belongs to another repository ("Another repository"). Other targets the item touches are related targets: they are context only and do not receive it.

**Write it at the time.** Add the follow-up when you notice the item, with `osgk follow-up add`. Write its analysis note yourself, from what you saw, so that a reader at the destination sees at once why it matters, what the owner wanted and what the evidence shows. The note has nine headings: the primary target, and why it is this target; why it matters; the owner's intent, in their words when they raised it; what happened; the evidence, as links to a commit, file or entry and never as copies; related targets, for context only; the likely cause; a possible fix, or a new idea's outline; and what you did not check. Write "not applicable" under a heading that does not fit.

**The owner raised it.** When the owner's message contains the item, or the owner has told this session to note such items for that target, add the follow-up with the owner's words. Tell the owner in one sentence, "Noted for X: …", and carry on. If the owner names another target, run `osgk follow-up point` to it with their words. If the owner answers "drop", run `osgk follow-up drop` with their words. If the owner answers "now", do as "Start now" says. An instruction to note such items holds for this session and the named target only.

**You raised it.** When the item comes from your own work, or from a review finding that belongs to another target, add the follow-up without the owner's words. It is `unconfirmed`, and its destination does not see it yet.

**Asking.** At this action's next stop, ask about every unconfirmed follow-up in one list with one question: "May I note these for X?" Name each one's primary target, and whether it is a new idea, so that the owner's yes confirms it. Ask at once only when the item cannot wait. For a yes, run `osgk follow-up point` with the destination. For a no, run `osgk follow-up drop` with the owner's words.

**A new idea.** A follow-up for a new idea needs the owner's yes that it is for a new idea, whoever raised the item. Unless the owner's message already asks for a new idea, add it as `unconfirmed` and ask in the same reply, naming the working name and whether it joins an existing proposed idea. Once confirmed it is a proposed idea, and it waits until planning finds it aligned with the work (`routing.follow-up-outcomes`, "Proposed ideas").

**Start now.** Ask "start now?" only when waiting would cost work, as when ideas are to be merged into one sequence. The owner's "now" is a request to work on the follow-up's target now: print `./osgk rule sessions.from-a-follow-up` before you start its planner session. This session keeps its own target.

**No owner present.** A session with no owner to ask, such as an executor, adds each follow-up as `unconfirmed`. The owner is asked at the next stop where they are present.

**Workers.** A worker does not run the helper and never reads follow-ups. It puts each item in its return: the summary, the primary target it suggests and the analysis note under the same nine headings, with "not checked" where it cannot see the list. The action that receives the return decides the primary target, completes the note and adds the follow-ups as `unconfirmed`. The action that launches a worker tells it what it needs to know from the follow-ups.

**At the destination.** Each action on an idea or a change starts with the open follow-ups for its target and treats each one as input to verify (preamble `open-items`).

**Outside GOVERNED.** Work in DIRECT, OPERATE or READ-ONLY runs no action, so no route can commit a follow-up. When you notice an item there that belongs to a target, print `./osgk rule follow-ups.outside-governed` before you offer it to the owner.

**Another repository.** An item that belongs to another repository, such as a defect of the Governance Kit noticed in a project (`routing.target`, "The repository"), is never a file in this project's list. When you notice the item, ask the owner whether to raise it in that repository. On a yes, print `./osgk rule sessions.another-repository` before you start anything there.

**Excluded work.** Useful work the current target leaves out (optional, deferred or unrelated) is noted as a follow-up. An observation or finding never adds itself to the active scope, and it becomes an idea only through `idea.intent` and the owner's approval there.

**Common purpose.** When several ideas or changes share one larger purpose, recommend one idea with a sequence in their place, and name the cost: one trace table for each idea absorbed (`routing.close-with-a-trace`). Before you recommend it, print `./osgk rule follow-ups.common-purpose`.

**Cleanup.** A follow-up whose destination will never be worked on is listed for the owner at three cleanup moments only (`routing.open-items-at-a-close`, "Cleanup").

**Before a close.** Do not archive a change or close an idea while a follow-up it raised is `unconfirmed` (`routing.open-items-at-a-close`, "The closing rule").

**In every action.** Any action may add or change a follow-up, when there is something to note or to settle. The helper commits nothing: the action's route commits the file. The route also commits each follow-up draft whose origin or destination is the route's target and whose writing session is closed or no longer known, from any checkout of the repository, and names each draft it leaves with its session. A follow-up file still left uncommitted is a finding of the next action, and the owner decides what to do with it.

**Kit source:**
Owner, 2026-11-15 (roadmap source direction, "Follow-ups"; the change's confirmed meaning, outcome 2), as the owner changed it on 2026-11-16: by Change Review correction CR-R2 (the change's design D9, of which items 7 to 9 stand) and then after Change Review round 3 (design D10, items 1 to 6, 8 and 11; the owner's comments and questions are Parts A and C of the change's `evidence/2026-11-16-cr3-owner-comments-packet.md`). The note's headings are the owner's answers after Change Review round 4 (design D11). The primary target and the proposed ideas are the owner's direction after the review of D11 (design D12). Like the blocker entry of the default blocked route, the record is stated once here and is listed in no action's Records (mapping, held item H-R13). Two paragraphs that made a rule every session carries agree with design D10 inside an action were removed at adoption, because `routing.primary-idea-first` and `routing.feedback` now say it themselves (mapping, "Reconciling sentences"); the last two sentences of "During execution" stay, as the rule for a follow-up. The common-purpose paragraph is in the static instruction file with the rest of this topic, as change `weight-design-catalogue` decided (its design D2; schema §8b); moving an active change under a new sequence is not designed (mapping, held item H-X2 and open question O12). Item A4 of `docs/cutover-adapter.md` describes the route elsewhere path ("Common purpose", step 1). How a session is started in another repository is roadmap item A6b's (mapping, held item H-A6b-8). `evidence/2026-11-15-simplest-design-review.md` Q1. Held rows: `history/adopted-drafts/routing.mapping.md`, "Rows by draft item". v1 text it replaces in part: `.openspec-kit/standards/change-boundaries.md#Choose the minimum sufficient result`, `.openspec-kit/standards/roadmaps.md#Define bounded items`, `.agents/skills/osgk-improvement-capture/SKILL.md`.
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `follow-ups`.

# Actions

## idea.intent · Define the objective

**Workflow:**
Planning

**Purpose:**
Explore and define with the owner, in conversation, their concrete practical objective: the problem or opportunity, the owner-visible outcome and who it is for, the numbered definition of done and the measures of success. Approve it, write it as the intent entry, and send it to research or leave it at its intent for now. The same action takes in a defect, a documentation or usability finding, an enhancement or a capability idea, with whatever evidence arrived with it, and leaves it approved and recorded: no change created, no implementation authorized, no external effect.

**Context:**
by `idea-ledger` or `change-ledger` › review disposition.coverage → effectively new: fresh | new: same | bounded: same | unbounded: same

**Profile:**
planner

**Procedure:**
1. judge `develop-objective` · Work with the owner in ordinary conversation to draw out their objective, and define it as clearly as you can, at a depth proportional to the idea's uncertainty and consequence. The headings of the intent template are its parts.
   - **Read before you ask.** The Facts section holds what the start observed: the active changes and specs (`project.inventory`), the project's context (`project.context`), every idea's summary (`idea.summary`) and the proposed ideas (`follow-ups.new-ideas`). Read in full, with their scenarios, the specs and changes the objective rests on, not the inventory line: `./osgk openspec-show <name>` prints one. For a very large spec, read the requirements that match the objective with their scenarios, and say so.
   - **Must-haves and nice-to-haves.** Separate them with the owner. A done item is a must-have when the objective is not achieved without it. Every other done item is a nice-to-have, which a solution may leave out for a stated reason. Mark each done item as one or the other. Leave out any addition the owner's words do not name.
   - **Overlap, found up front.** Compare the objective with every idea's summary, the active changes and the proposed ideas. Bring forward only those that align with it, connect to it or overlap it, and say how. Leave the others unmentioned (`routing.follow-up-outcomes`, 'Proposed ideas'). For each overlap, recommend how it is managed; for an existing idea or change, the always-on rule `routing.primary-idea-first` applies.
   - **What you decide.** Decide everything inside the owner's stated outcome and recommend a default for it; ask the owner only about choices that would change the objective's shape: its outcome, boundaries, done items or measures.
   - **An idea left at its intent.** For an idea the owner leaves at its intent for now, settle the objective, the evidence and its limits, the likely value, the boundaries and the open points; alternatives and a recommendation wait for change.propose.
   - **A sound objective.** Before the stop, check the objective against this list. Correct what falls short when the correction stays inside what the owner has said, and raise the rest at the stop.
     - (a) It states the actual problem or opportunity, the owner-visible outcome and the audience it serves.
     - (b) It states the boundaries and non-goals, and the constraints and assumptions it rests on.
     - (c) Every done item and every measure of success is one observable claim that says who observes it (owner, check or `lifecycle`), and every done item is marked must-have or nice-to-have.
     - (d) It is the smallest complete objective (`planning.minimum-sufficiency`).
     - (e) It is unique among the existing ideas and targets, and every overlap is stated with how it is managed.
     - (f) The evidence at hand, the assumptions, and any alternatives and costs already developed are stated, with the limits of the evidence and what it does not show.
     - (g) The open questions are what research should settle, each marked now or deferred.
     - (h) The owner can read it without knowing the kit.
   - Ref: rules `planning.explore-stance`, `planning.minimum-sufficiency`, `planning.protected-meaning`, `routing.follow-up-outcomes`, `planning.project-context`; facts `project.inventory`, `project.context`, `project.spec-text`, `idea.summary`, `follow-ups.new-ideas`; helpers `openspec-show`
   - Produces: `idea` › intent
2. judge `approve-and-pursue-now` · Approve and pursue now?
   - **What to present.** Present one finished objective, with the recommended defaults, as the intent entry would record it, with its likely value, and say that approval creates no change and authorizes no implementation or external effect. Show it in prose adapted to the owner and the idea, never as files.
   - **The pattern.** The stop follows the pattern of `planning.protected-meaning`. For an objective, the meaning `planning.protected-meaning` protects is this shape; its wording and the other details are the agent's under the approval, and the rule's new approval is needed for a change to the shape.
   - **Leave for now.** The owner may approve the entry and leave the idea at its intent for now: the entry is written and committed exactly as for pursuing it, and the action ends there.
   - **Follow-ups to confirm.** `follow-ups.raised` lists the follow-ups this idea raised, as the start saw them. Ask about those still `unconfirmed`, and any you added since, in one list with one question (always-on topic `follow-ups`, "Asking").
   - **Rare paths.** Three paths are rare: route the idea to an existing idea or target that it overlaps, withdraw it, or split the work with an item of another idea's sequence. When the owner weighs or chooses route elsewhere or withdraw for an idea that has committed records, or before you propose a split, print `./osgk rule routing.close-with-a-trace routing.open-items-at-a-close` (run plainly: no pipe, head, tail or redirect) and show the trace table at this stop, before the choice is final. The withdraw route refuses a close that lacks its disposition entry.
   - Options: approve and pursue now / approve and leave for now / revise / route elsewhere / withdraw
   - Ref: rules `owner.authority`, `owner.clear-communication`, `sessions.context`; facts `follow-ups.raised`; steps `develop-objective`
   - Stop: always
   - Ask: approve the intent entry as it would be written, including its open questions and which are deferred, or approve it and leave the idea at its intent for now, or route the idea to an existing target instead of writing; for an overlap with an item of another idea's sequence, withdraw this idea or split the work.; and answer the follow-ups listed. Recommend one.
3. act `write-intent` · Write the intent entry exactly as approved; its Open questions name what research should settle and which the owner deferred.
   - **Compare.** Then compare the written entry with what the owner approved: content, boundaries and effects. A material difference stops everything that would follow; repair it where the repair stays inside the approved outcome, boundaries, done items and measures; otherwise return to `approve-and-pursue-now` for a new decision, then compare again.
   - **Self-check.** Fill the entry's Self-check section: no later review covers the intent, so this section is its fidelity proof, and the route refuses the entry while the section is empty. When nothing is uncertain and nothing differs, one line is enough: `clean: <what you checked>`.
   - **Proposed ideas.** Then point at this idea each proposed idea that the owner said it takes (`osgk follow-up point <id> idea <slug>`).
   - Ref: helpers `follow-up`
   - Mutates: the idea artifact's intent entry
   - Produces: `idea` › intent
   - Blocked if: the written entry and the approval cannot be reconciled by a correction inside the approved shape or a new owner decision
4. act `record-evidence` · When evidence arrived with the idea (a bug report, logs, a transcript, something the owner observed), draft a supplied report entry for it in the research artifact, never in the conversation alone. Evidence is not meaning: it needs no approval and is committed with the intent by the pursue now route or the left for now route. Skip when nothing was supplied.
   - Mutates: the research artifact: a report entry with basis supplied
   - Produces: `research` › report

**Records:**
- `idea` › intent — `develop-objective`, `write-intent` · when: the intent is approved
- `research` › report — `record-evidence` · when: evidence was supplied

**Routes:**
- **pursue now** → idea.research
  - Kind: next
  - Decided by:
    - `approve-and-pursue-now` → approve and pursue now
    - `write-intent`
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
**Original and placement.** The text of this action before roadmap item M3 is `reference/framework-before-m3.md`, section `## idea.intent`. `trace/table/actions.md`, section `## idea.intent`, says where each of its sentences is now.
Context same: `develop-objective` checks the objective against its list "A sound objective" in this session before the approval; findings that change what is presented are raised at the approval. It dispatches no reviewer unless rule review.isolation says so (the owner asked) and never calls its result independent assurance; isolation never depends on the idea's size or novelty alone. Investigation in the Explore stance is input to the objective, not a review. The Self-check section of the intent entry is the intent's fidelity proof, committed with the entry by the pursue now route.
Context is `same` except for a correction that review.dispose classified effectively new and the owner approved, which gets a fresh planner: the contingency reads the coverage on the review entry whose line was routed here, in the idea ledger or, for a line raised against the change, in the change ledger, pasted with the open items (owner, 2026-11-02, A3: audit-rerun PA20). The Context field names `idea-ledger` only because the parser reads one record in a contingency; the schema's form names the routed entry in either ledger, by `idea-ledger` or `change-ledger` › review.coverage (schema §6a; A4a, 2026-11), and the field takes that form once the parser reads it (roadmap item C1); a first run has no such line, and a missing entry behind a Context contingency reads `same` (schema §6a, owner 2026-10-27). The owner's yes at the approval covers the fresh planner and the isolated review after it.
"revise" at `approve-and-pursue-now` returns to `develop-objective`; it is not a route. There is no park and no resumption (owner, 2026-10-27): the pursue now route and the left for now route (owner, 2026-11-15) each commit the written intent and any supplied report, and left for now ends there and writes no state; an idea with an intent and no change naming it is not started on, however far its planning got, and planning never adopts or promotes it; the owner returns to it when they choose, through the routing layer, at whichever action its records call for, and every action re-reads the idea's records on entry, so no state is written. Carrying a relationship to other ideas (related targets, merging, splitting, folding) is the routing layer's (owner, 2026-10-24), and the owner disposes an overlap with another idea's sequence at the approval stop (owner, 2026-11-02, A3): a withdrawal drops the idea and records nothing, and a split's planning operations are approved there; a split and every overlap scenario follow `routing.primary-idea-first` and `routing.close-with-a-trace`; this action covers one idea's own path, with one escape (owner, 2026-10-25): at the approval stop the owner may route the idea to an existing target it overlaps, before the intent is written; the route commits nothing then but a follow-up for this idea, when it has committed records, and `routing.primary-idea-first` takes it from there: the route is taken with `--to "<idea <slug> | change <name>>" --entry <action id>`, which names the existing target and its entry action, and the route starts that action's session or sends the work to its planner session. A route elsewhere that writes the disposition has nothing left to route, because the other target already holds the content: routing reports the close, names that target and the commit, and enters no action. Abandoning an idea before anything is written needs no route.
Drafted in pass 4b (distiller, 2026-10-25) from `conversion/planning/distillation.md` G1–G12 and G83; element-by-element trace in `history/adopted-drafts/planning.mapping.md`. Context contingency added by the change workflow's remediation C (distiller, 2026-10-27, owner decision AU5 and leave Q4; frame row 267, change rows R28b, R28d; a missing entry reads `same` by schema §6a, owner 2026-10-27, change for-owner Q1). The research report's conditional record on the Records line follows schema §11. A3 (owner, 2026-11-02): the decision boundary in `develop-objective` and `approve-and-pursue-now` (B1 input, tested as B1b's H1, which kept it); proportional spec reading in `develop-objective` (B1b report §6); the objective-layer overlap dispositions at `approve-and-pursue-now` (walkthrough #4 as amended at A3's plan confirmation); PA20 above.
A proposed idea is pointed at this idea once its intent is written, on the owner's yes at the stop, and from then on it is among the idea's open items (owner, 2026-11-16, design D10 of change `design-routing-follow-ups-and-focus`). Nothing is written for it in this idea's ledger. If the owner declines the intent, nothing is created and the follow-up stays a proposed idea. The comparison with the proposed ideas, which brings forward only those that align with what the owner wants to work on, is the owner's direction of 2026-11-16 (designs D11 and D12). An item offered outside GOVERNED enters here on the owner's yes (preamble `follow-ups`, "Outside GOVERNED"): the action adds it as an open follow-up for this idea, and its ordinary route commits it.
**Session context.** Resume: the owner's conversation is the input, so this action runs in the idea's planner session. A correction that comes back here from a change resumes that session too, when it is still the idea's planner session. Fresh only for a correction classed effectively new, on the owner's yes. A follow-up taken "now" starts the planner session of another target: fresh from the follow-up's note, or a branch when the conversation itself is needed (`sessions.from-a-follow-up`).

## idea.research · Plan and assess research

**Workflow:**
Planning

**Purpose:**
Identify the research questions, sources and methods most likely to prove or disprove how best to achieve the owner's objective, and record them as the research plan; answer them in this session or hand them to research.execute in fresh sessions and wait; assess the returned reports against the plan and plan further rounds until the plan is answered.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. judge `research-needed` · Is research needed, and how much?
   - **Read first.** Read the intent's open questions and any report supplied with the idea first.
   - **Three honest answers:**
     - none, because the evidence at hand resolves the decision;
     - some now, with questions, budgets and stop conditions;
     - none now, with the open questions recorded in the plan entry as deferred and the condition that would reopen them (deferred questions return through the dispose actions' "more research" routes or the owner's feedback).
   - **A defect.** For a defect against an accepted spec, confirming the spec and the failure is usually the whole research.
   - **Spikes and experiments.** A spike or investigation the conversation suggested is a research question with its budget and stop condition; a proposed experiment first passes the experiment gate. Before you propose an experiment, print the gate: `./osgk rule evidence.experiments` (run plainly: no pipe, head, tail or redirect).
   - Options: some now / none, the evidence resolves it / none now, questions deferred
   - Ref: rules `research.sources-and-depth`, `sessions.context`
   - Produces: `research` › plan
2. judge `plan-questions` · For each question, first fix the decision it serves, its scope, the authority and evidence permitted, and which record will own the result; then choose the smallest course that resolves it, with a budget and a stop condition.
   - **Alternatives and experiments.** Credible alternatives are developed only where evidence can distinguish them; a controlled experiment is chosen only when cheaper methods cannot answer the decision and the gate admits it, and its gate record goes in the plan.
   - **Where each question is answered.** Then decide where each question is answered. Same context only for small questions, or questions whose answers the next steps depend on, with little output; otherwise a fresh session, because search output in this context pushes the planner's own instructions back; several in parallel for independent questions. Record the choice per question in the plan.
   - **The execution direction.** Write the owner's direction on how the research is done in the plan's `## Execution direction` section, as `change.write` writes a design's: the owner's words quoted, citing the entry that holds them, kept apart from your realisation of them; with no direction the section reads "none". Every unit's packet carries it.
   - Ref: rules `research.sources-and-depth`, `research.credible-choices`, `evidence.least-elaborate-method`, `work.delegation`, `work.handed-on`
   - Stop: only if the cost or time of the planned research is significant (an experiment, paid runs, external access, or many fresh sessions)
   - Ask: approve the research plan: its questions, budgets and stop conditions, and any experiment the gate admitted
   - Produces: `research` › plan
3. delegate `delegate-research` · Hand on each unit.
   - **Here.** `./osgk research.execute <slug> --unit <name>`, then `return`. A simple plan has no worker.
   - **Apart.** Start one worker per unit, then wait: `./osgk session start --profile worker --target "idea <slug>" --action research.execute --unit <name> --covered-by "idea.research entered for idea <slug>, step delegate-research"`.
   - **Before the first launch.** Before the first launch, print how sessions are started, waited for and read: `./osgk session help`, and `./osgk rule sessions.launches sessions.waiting sessions.owner-questions sessions.orchestration sessions.context sessions.route-kinds` (run plainly: no pipe, head, tail or redirect).
   - **The packet.** Each unit receives its packet from the plan: the question, sources and methods, budget and stop condition, and what to return.
   - **The worker.** The worker never reframes the question and never talks to the owner.
   - Invokes: `research.execute`
   - Passes: `research`: the plan entry's packets for this unit
   - Expects: `research`: report entries, one per question, each answered, stopped at the budget or blocked; `follow-ups`: the follow-ups the worker drafted, if any
   - Then: `review-research`
   - Blocked if: a unit returns nothing usable
4. review `review-research` · the research is complete for the decision it serves, one line per question of the plan: each answered to the confidence the decision needs within its budget, or deferred with its reopening condition; key claims spot-checked against their sources, observed kept apart from inferred, contradictions resolved or flagged; no material gap.
   - **Incomplete.** A question that came back incomplete is a corrected line: another round is planned at `plan-questions` with what is still open and why the last round did not settle it, within the round limit; repeating a round the same way is not a new round.
   - **At the limit.** At the round limit, or when the cost passes the plan's threshold, the line stays open.
   - **The objective in question.** A result that puts the objective itself in question is an open line whose reach is the objective, recorded with what the evidence showed: the default findings route takes it to review.dispose, which routes it to idea.intent (this action has no backward route).
   - Of: `delegate-research`
   - Against: `research` › plan; `research` › report; `idea` › intent
   - Ref: rules `review.rigor`, `research.sources-and-depth`, `evidence.validate-relative-to-claim`, `evidence.exploratory-vs-confirmatory`, `sessions.context`
   - Produces: `idea-ledger` › review

**Records:**
- `research` › plan — `research-needed`, `plan-questions`
- `idea-ledger` › review — `review-research` · when: research was conducted; the no-research route leaves before it

**Routes:**
- **no research** → idea.propose-sequence
  - Kind: next
  - Decided by:
    - `research-needed` → none
  - Information:
    - passes `idea`: intent
    - passes `research`: the supplied report, when there is one
- **research complete** → idea.propose-sequence
  - Kind: next
  - Decided by:
    - `review-research`
  - Information:
    - writes `research`: report entries returned by research.execute
    - passes `idea`: intent

**Notes:**
**Original and placement.** The text of this action before roadmap item M3 is `reference/framework-before-m3.md`, section `## idea.research`. `trace/table/actions.md`, section `## idea.research`, says where each of its sentences is now.
The plan is the action's Record because every completion leaves one: questions with their course and packets, "no research needed" and why, or the deferred questions and what would reopen them (owner, 2026-10-21/25). It is drafted before any delegation and committed by the terminal route, with the reports and the review entry. A corrected line at `review-research` (the round came back incomplete) returns to `plan-questions` for the next round inside this action, within the round limit; it is not a route. The framework's `conduct` and `another round` routes to research.execute are carried as the delegate step: a return route's caller is a delegate step and the planner's session waits (schema §3, §6; owner, 2026-10-21). The research assessment is the lines of `review-research`, one per question (owner, 2026-10-27; it was a separate `assess` step and assessment entry). "Objective in question" is an open line whose reach is the objective: the default findings route takes it to review.dispose, which routes it to idea.intent; it no longer travels forward to change.propose (owner, 2026-10-27, revising Q1 of 2026-10-25). There is no unproductive stop and no park (owner, 2026-10-27, revising Q2 of 2026-10-25): at the round limit, or when the cost passes the plan's threshold, the line stays open and review.dispose stops for the owner, who chooses another round with a changed plan or to proceed on the evidence at hand with the limitation recorded as the line's resolution.
Drafted in pass 4b (distiller, 2026-10-25) from G13–G15 and G84.
**Session context.** Resume: it runs in the planner session, which holds the objective that was just approved. The research itself goes to fresh workers when it is large, so that search output stays out of the planner's context (`research.execute`). Under the pattern for work handed on, the research runs in `research.execute` in either form: here, this session runs the command and its route gives the label back to this action; apart, fresh workers run it and return.

## research.execute · Conduct research

**Workflow:**
Planning

**Purpose:**
Answer the research questions that `idea.research` hands over, each within its budget and stop condition, and draft a report entry for each, saying whether it was answered, stopped at the budget or blocked. Then return to `idea.research`, which assesses the reports and commits them. This action changes nothing and reframes nothing, and it has no stop: a decision that only the owner can make goes back with the report, as a blocked question.

**Context:**
either

**Profile:**
worker

**Procedure:**
1. observe `investigate` · Answer each question in the packet, within its budget and stop condition.
   - **Operational evidence.** Consult operational and governed-work evidence when it can support or contradict the claim.
   - **An experiment.** Run an experiment only when the plan passed it through the gate and readiness, and only within the packet's limits. Before you run one, print `./osgk rule evidence.experiments` (run plainly: no pipe, head, tail or redirect).
   - Ref: rules `research.sources-and-depth`, `evidence.validate-relative-to-claim`, `evidence.exploratory-vs-confirmatory`, `evidence.least-elaborate-method`
   - Produces: `research` › report
   - Blocked if: the packet is missing, truncated or inconsistent (never reconstruct the question from context)
2. judge `what-is-established` · What is established, and how confidently?
   - **One report entry for each question.** Draft it under the report template, with its outcome: answered, stopped at the budget, or blocked.
   - **Beyond this session's permission.** When validating a claim would need access, people, data, systems, collection or effects outside this session's permission, stop at the external basis that can be established, report the question as blocked (what was tried, what is needed) with the local limitation unresolved, and never obtain the permission yourself.
   - **What to record.** Record what the planner needs to decide, not every search or note, sanitized.
   - Ref: rules `evidence.validate-relative-to-claim`; steps `investigate`
   - Produces: `research` › report

**Records:**

**Routes:**
- **return** → caller
  - Kind: return
  - Decided by:
    - `what-is-established`
  - Information:
    - drafts `research`: report entries with basis answered, one per question, each with its outcome: answered, stopped at the budget, or blocked (what was tried, what is needed)
    - drafts `follow-ups`: one follow-up for each thing noticed that belongs to another target, with its one-line summary, the primary target it suggests and the analysis note under the nine headings, with "not checked" where it cannot see the list; idea.research adds them with `osgk follow-up add`, as unconfirmed

**Notes:**
**Original and placement.** The text of this action before roadmap item M3 is `reference/framework-before-m3.md`, section `## research.execute`. `trace/table/actions.md`, section `## research.execute`, says where each of its sentences is now.
A returning action has no Records: its drafts are committed by idea.research's next route. Drafted in pass 4b (distiller, 2026-10-25) from G13, G16 and G85.
**Session context.** `either`: `idea.research` chooses when it hands the questions over. Here, when the questions are small or the next steps depend on their answers: the planner session runs `./osgk research.execute <slug> --unit <name>`, keeps its profile, and the route `return` gives its label back to `idea.research`. Apart, in fresh workers, when search output would crowd the planner's context or independent questions can run at once. A follow-up on the same question resumes the worker that did it, when its session is still open. A worker whose result was off track is replaced by a fresh one.

## idea.propose-sequence · Propose the sequence

**Workflow:**
Planning

**Purpose:**
Decide, from the approved objective and the research, whether the work is one change or a sequence of changes. For a single change, record that decision and why as a sequencing decision in the idea ledger and go to change.propose, where the owner sees it. For a sequence, develop with the owner the evidence-led sequence that reaches one tangible multi-change objective, have it approved, and write it as the sequence entry. Nothing here starts implementation.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. judge `single-change-or-sequence` · Single change or sequence?
   - **One sufficient outcome.** A change is one sufficient outcome. An objective that needs several sequenced changes, with decisions that must stay durable across them, becomes a sequence here, before any solution is proposed; research or architecture inside one sufficient change does not by itself need a sequence.
   - **A single change.** A single change routes straight to change.propose, where the owner sees the decision; the route records the decision and its reason as a sequencing decision entry, which needs no approval, and the choice is not revisited there except through its "several after all" route. For a single change, write the sequencing decision entry and fill its Self-check section; the route refuses the entry while the section is empty.
   - Options: single change / sequence
   - Ref: rules `planning.change-boundaries`, `planning.minimum-sufficiency`, `sessions.context`
2. judge `what-sequence` · Develop the sequence with the owner, from the approved objective and the research: the minimum viable sequence of bounded candidate changes that reaches one owner-visible functional outcome for its audience.
   - **The project's context.** The Facts section holds the project's own context (`project.context`). Hold the sequence to its conventions and constraints.
   - **Verify.** Verify each item's result, the order and the real dependencies, the strategic boundaries, the important architecture, each item's primary real-use proof, the current evidence and the work already active.
   - **Keep from the research.** Keep from the research the source-shaped alternatives, the material external influence with its external-versus-local limits, and the narrowing rationale; consume earlier evidence as input and revalidate it.
   - **Compare.** Compare with the simplest credible sequence and record why this one is recommended.
   - **Keep each item short:** enough to understand what it will do, never its proposal, requirements, design or tasks. Give each item a `done-items:` line: the intent's done items it delivers, by number. The sequence entry is the only canonical sequence; a brief or diagram elsewhere is a snapshot.
   - **A sound sequence.** Before the stop, check the sequence against this list. Correct what falls short when the correction stays inside the approved objective, and raise the rest at the stop.
     - (a) Every item has a result, a scope, a real-use scenario and its dependencies, and at least one key research finding.
     - (b) The order follows real dependencies.
     - (c) The simplest credible sequence was considered.
     - (d) Every proposed idea that aligns with the sequence is brought forward, with how its overlap is managed (`routing.follow-up-outcomes`, "Proposed ideas").
     - (e) The entry is readable to the owner, and material that another record owns is linked, not copied.
   - Ref: rules `planning.explore-stance`, `roadmap.sequencing`, `planning.minimum-sufficiency`, `planning.change-boundaries`, `planning.outcome-fidelity`, `planning.protected-meaning`, `evidence.reuse-truthfully`, `routing.follow-up-outcomes`, `planning.project-context`; facts `project.context`
   - Produces: `idea` › sequence
3. judge `approve-sequence` · Approve the sequence?
   - **What to present.** Present the whole conditional journey as the sequence entry would record it, so the objective, the sequencing rationale, the dependencies, the boundaries and each next usable state are easy to understand: each item with its result, scope, real-use scenario and dependencies; the simpler sequence considered and why this one is recommended; which item to start with.
   - **The pattern.** The stop follows the pattern of `planning.protected-meaning`.
   - Options: approve and start now / revise
   - Ref: rules `owner.authority`, `owner.clear-communication`, `sessions.context`; steps `what-sequence`
   - Stop: always
   - Ask: approve the sequence entry as it would be written; choose the first item.; and answer the follow-ups listed. Recommend one.
4. act `write-sequence` · Write the sequence entry exactly as approved, with the first item marked as the owner chose.
   - **No status.** Items carry no status: an item's status is derived from the changes that name it.
   - **Findings.** A fidelity finding on the written entry is corrected here without a new approval; a finding that changes the sequence re-enters `what-sequence` and is approved again.
   - **Self-check.** Fill the entry's Self-check section; the route refuses the entry while the section is empty. When nothing is uncertain and nothing differs, one line is enough: `clean: <what you checked>`.
   - **Proposed ideas.** Then point at this idea each proposed idea that the owner said the sequence takes (`osgk follow-up point <id> idea <slug>`).
   - Ref: helpers `follow-up`
   - Mutates: the idea artifact's sequence entry
   - Produces: `idea` › sequence

**Records:**
- `idea` › sequence — `what-sequence`, `write-sequence` · when: the work is a sequence

**Routes:**
- **sequence written** → change.propose
  - Kind: next
  - Decided by:
    - `single-change-or-sequence` → sequence
    - `approve-sequence` → approve and start now
    - `write-sequence`
  - Information:
    - passes `idea`: intent; sequence, with the first item the owner chose
    - passes `research`: report
- **single change** → change.propose
  - Kind: next
  - Decided by:
    - `single-change-or-sequence` → single change
  - Information:
    - writes `idea-ledger`: sequencing decision entry (single change, and why; on a correction that left the sequence with one item, which sequence it replaces and the commit that last carried it; no approval needed)
    - writes `idea`: on a correction that left the sequence with one item, the artifact rewritten without the sequence it carried (write: update); it carries none for a single change, and the commits keep the earlier one
    - passes `idea`: intent
    - passes `research`: report

**Notes:**
**Original and placement.** The text of this action before roadmap item M3 is `reference/framework-before-m3.md`, section `## idea.propose-sequence`. `trace/table/actions.md`, section `## idea.propose-sequence`, says where each of its sentences is now.
An item's status is never written: it is derived from the records (not started when no change names it; underway when a change's origin entry names it and the change has no completion entry; delivered when that change has a completion entry) and shown by the `sequence-status` helper; dropping an item, or changing an item's result, scope or order, is a governed update that re-enters this action for the owner's approval, and every review checks whether the change still fits its item (rule `roadmap.relationship`). A single change leaves no sequence entry: the sequencing decision entry records the choice, and change.propose's "several after all" route comes back here. "revise" at `approve-sequence` returns to `what-sequence`; it is not a route. Feedback on the sequence, the research or the objective goes to review.dispose (one Stage 2, 2026-10-26).
Drafted in pass 4b (distiller, 2026-10-25) from G17–G21 and G86. The sequence's conditional record on the Records line follows schema §11.
A2 (2026-11): the readability and link clause, now in the list "A sound sequence" of `what-sequence`, and Refs `planning.explore-stance`, `planning.protected-meaning`, `docs.one-owner` (G91: R140c, R143, R144, R480, R483, R484, R953, R975, R1001).
A3 (owner, 2026-11-02): on a correction that leaves one item, the single change route also replaces the sequence entry (`idea` Write rules). A4a (2026-11): the replacement is that route's own write on `idea`, stated in its Information beside the sequencing decision entry, which names the sequence it replaces (schema §5, route writes; invariant 5a: removing a conditional record's earlier version is the route's write, not the record). On that path the route commits the sequencing decision entry and the rewritten artifact and no sequence record, since `what-sequence` and `write-sequence` did not run (invariant 4); no step mutates the artifact, so no step carries a Mutates for it.
**Session context.** Resume: the planner session holds the objective and the research that the sequence is built from. Fresh only for a correction classed effectively new.

## change.propose · Propose the protected meaning

**Workflow:**
Planning

**Purpose:**
Develop, from the approved objective and the research, the solution that achieves it: recommend it, discuss it, fix the target name, have the meaning approved, then create the change folder on the change's own branch and write it whole as the change's OpenSpec proposal and design. For a sequence, one item at a time, within the approved sequence. Nothing here starts implementation: a request that asks to build or fix authorizes planning only, and no project code is edited.

**Context:**
by `change-ledger` › review disposition.coverage → effectively new: fresh | new: same | bounded: same | unbounded: same

**Profile:**
planner

**Procedure:**
1. judge `what-solution` · Develop the solution with the owner in conversation, distinguishing direct evidence, assumptions, recommendations, uncertainty and the decisions only the owner can make.
   - **Read first.** Before deciding what is already covered or what should change, read each relevant spec in full with its scenarios and the artifacts of any existing change the solution touches: `./osgk openspec-show <name>` prints one; the inventory is only an overview. Hold the solution to the project's own context, which the Facts section gives (`project.context`). A conflict between what the project does and what an accepted spec says is surfaced for the owner, never settled silently.
   - **Specification impact.** From that reading, settle the specification impact as part of the design: whether the change preserves every accepted behaviour contract, so no delta is written, or which capabilities change behaviour, so a delta per capability will be written; a marker or a bare assertion is not the statement, its rationale against the accepted requirements and scenarios is.
   - **A sequence item.** For a sequence item, stay inside the item's result and scope and the sequence's boundaries.
   - **Compose before building.** Before adding functionality, look for what the project and its upstream tools already provide, and compose it rather than recreating it. Keep each shared behaviour in one place that its users call, and move it to a shared home when more than one place actually needs it, not in anticipation.
     - **The responsibility map.** Before wrapping or extending an upstream tool or workflow, inspect what it currently does, from its skills, instructions, commands, outputs, artifacts and primary documentation, and record a responsibility map: behaviour delegated upstream unchanged; the smallest project-specific behaviour added; any upstream gap that prevents the required outcome; and each proposed custom implementation adjacent to upstream behaviour. Delegate the lifecycle mechanics the upstream already supplies.
     - **Duplicating needs a case.** Duplicating existing or upstream behaviour requires an evidenced gap, the rejected composition options, the smallest necessary duplicated surface, its maintenance and divergence risk, focused validation, a reconsideration trigger, and the owner's explicit approval in the plan. Create no competing implementation for convenience, customization or apparent control.
     - **In review.** Review compares the delivered result with the responsibility map and requires removal or an approved correction of unapproved overlap.
   - **Who does the work.** When the owner prescribes who does the work and with which model, or asks you to design that, print `./osgk rule sessions.orchestration` (run plainly: no pipe, head, tail or redirect) before you act on it.
   - **Overlap of the solution.** Compare the files and state the solution may change with every active change's (`./osgk active-change-paths`), and with the ideas whose summaries (fact `idea.summary`) name the same capabilities. Compare the proposed ideas (`./osgk follow-up list --new-idea`) with what the owner wants this change to do, and bring forward only those that align with it, connect to it or overlap it (`routing.follow-up-outcomes`, "Proposed ideas").
   - **The name.** Fix the target name: the change's name, as the change folder will carry it, naming the outcome. It is approved with the meaning.
   - **A sound solution.** Before the stop, check the solution against this list. Correct what falls short when the correction stays inside the approved objective, and raise the rest at the stop.
     - (a) It is justified by the objective and the research, with no material research gap.
     - (b) A simpler solution was considered, with the credible baseline and the material differences, and no work is absorbed from a later sequence item (`planning.minimum-sufficiency`).
     - (c) It is unique: related ideas and changes are identified, absorption or routing elsewhere is explored or ruled out, and every overlap is stated with how it is managed.
     - (d) Every must-have done item and every measure of success in the intent is reached and observable, and each nice-to-have is either reached or left out for a stated reason.
     - (e) Supporting work and proof are tied to the objective.
     - (f) It is one change, not several.
     - (g) The effect envelope is complete, with each sensitive effect named.
     - (h) The owner can read the proposal and the design without knowing the kit.
   - Ref: rules `planning.explore-stance`, `planning.minimum-sufficiency`, `planning.outcome-fidelity`, `research.credible-choices`, `planning.protected-meaning`, `evidence.reuse-truthfully`, `planning.change-boundaries`, `routing.follow-up-outcomes`, `planning.project-context`; facts `project.spec-text`, `project.context`, `idea.summary`; helpers `openspec-show`, `follow-up`, `active-changes`, `active-change-paths`
   - Produces: `change` › proposal; `change` › design
2. judge `single-change-or-sequence` · Single change or sequence item?
   - **Several after all.** If developing the solution shows that the objective needs several sequenced changes, route to idea.propose-sequence ("several after all") instead of proposing one change; the sequence question is otherwise decided before this action and recorded in the ledger's sequencing decision.
   - **A sequence item.** For a sequence item: the meaning stays inside the item's result and scope and the sequence's boundaries, its real dependencies are met, read from the derived item statuses that the Facts section gives (`sequence.item-status`) (or the owner's planning-only authority names the unmet prerequisite and the later condition), and its open questions are settled. For a sequence item, first print `./osgk rule roadmap.relationship roadmap.sequencing` (run plainly: no pipe, head, tail or redirect).
   - Options: single change / sequence item / several after all
   - Ref: rules `sessions.context`; facts `sequence.item-status`; helpers `sequence-status`
3. judge `approve-meaning` · Approve the meaning?
   - **What to present.** Present the solution as the proposal and design will record it, in prose and shaped around what the owner must decide. The stop follows the pattern of `planning.protected-meaning`. Include each of these:
     - concrete before-and-after meaning for each intended change;
     - the problem, the explored direction and the important design decisions with the alternatives rejected;
     - the governing sequence item or the standalone objective;
     - the specification impact: `none` (every accepted behaviour contract preserved, which includes a change that only tightens what an accepted requirement already allows, such as refusing more inputs; OpenSpec's "no spec-level behavior changes" means the accepted requirements, not the code), or the capabilities whose accepted requirements change;
     - how each must-have done item in the intent will be reached, and which nice-to-haves are left out;
     - the credible baseline and what was removed or routed;
     - and the effect envelope, which is protected meaning: every effect delivery may need beyond editing, building, testing and recording inside the approved paths, per host or environment, with production, destructive, private-data and permission-changing effects named one by one for the owner's explicit approval.
   - **What approval does.** State what approval does: the change's branch and worktree are created, the change folder is created there and the proposal and design written, review follows, and execution starts by itself once the plan passes review, inside the effect envelope, when every review finding was fixed inside the approved meaning; the owner may say "plan only" with the approval, which holds the reviewed plan until the owner starts it; a finding that needs a change of meaning comes back to the owner; approval authorizes no implementation before the plan has passed review and no effect outside the envelope.
   - **Follow-ups at this stop.** Every open follow-up for the idea is settled here: taken into the change's proposal and design, pointed at another target, or dropped in the owner's words. Where the proposal or design cites a follow-up, cite it by its id in code format, never as a file link. None is passed on to the change. Only an idea with a sequence, which stays open until the sequence is realized, keeps a follow-up that belongs to a later item or to the sequence itself, and the stop names the item or the sequence.
   - **Proposed ideas.** List also the proposed ideas brought forward: those the change would take and, for each other one that overlaps the solution, how the overlap is managed.
   - **The close.** Approving closes the idea, with the disposition became: the answers are recorded in its "Other open items", and the orphaned follow-ups (`./osgk follow-up list --orphaned`) are listed, each with a recommendation to drop it or to point it at a target that will take it.
   - **Rare paths.** Two paths are rare: the owner routes the idea to an existing target that the solution overlaps, or withdraws it because the objective or its solutions are unwise or unjustified. When the owner weighs or chooses either, or for an overlap with an item of another idea's sequence, print `./osgk rule routing.close-with-a-trace` (run plainly: no pipe, head, tail or redirect) and show its trace table at this stop, before the choice is final. The withdraw route refuses a close that lacks its disposition entry.
   - Options: approve and start now / revise / route elsewhere / withdraw
   - Ref: rules `owner.authority`, `owner.clear-communication`, `routing.open-items-at-a-close`, `sessions.context`; steps `what-solution`
   - Stop: always
   - Ask: approve the proposal and design as they would be written, including the effect envelope, and the target name; or, before anything is written, route the idea to an existing target the solution overlaps, or withdraw it because the objective or its solutions are unwise or unjustified; for an overlap the solution review found, the owner's disposition of it.; and answer the follow-ups listed. Recommend one.
4. act `write-meaning` · Once the owner has approved:
   - **run helper `worktree`**, which creates the change's branch `change/<name>` from the qualified default at the commit this action observed, with its one worktree, or reuses them;
   - **then write the proposal and the design whole** in the change folder that `worktree create` made, exactly as approved: the proposal pure OpenSpec; the design with its Decisions, the specification impact on one line of its own, exactly `Specification impact: none` or `Specification impact: <capability>, …`, the files and state it may change, the documentation result where material, and the Effect envelope.
   - **Self-check.** End the design with a section `## Self-check`: what you checked against the list in `what-solution`, what is uncertain, and how the written proposal and design differ from what the owner approved. The route refuses the change while that section is empty. When nothing is uncertain and nothing differs, one line is enough: `clean: <what you checked>`; a separate full self-check review entry is needed only when a line is corrected or open.
   - **Owner answers.** Before `## Self-check`, add `## Owner answers`: first the main approval, `approval: answered: "<owner's words>"`, then a line per other question or addition, ending `answered: "<owner's words>"` (the approval's own words when the approval accepted that line's recommendation) or `dropped`; else `none`. A line about a done item starts `done item <n>`; `dropped` means removed from the done list, and each nice-to-have has its own `answered` line.
   - **Records.** Nothing is written to the sequence entry: for a sequence item, the change ledger's origin entry is what makes the item underway. `worktree create` drafts that entry in the worktree and the idea's `became` disposition in the primary checkout (helper `worktree`, "The change folder and its first records"); write their remaining sections. The route commits what this step wrote, fills in the commit of the disposition's `target`, and writes no entry itself.
   - **Frozen.** Both artifacts are frozen until a review routes a meaning correction back; a fidelity finding re-enters here without a new approval.
   - **Re-entry.** On re-entry (a fidelity finding, or a correction from review.dispose) the branch and worktree are reused and the proposal and design are rewritten whole. A branch `change/<name>` with no commit of its own, left at the observed default commit by a first run that stopped before its route, is reused the same way, and drafts left uncommitted in its worktree are rewritten whole. The branch is this change's own when its change ledger's origin entry names this idea, or when it is that empty branch. Helper `target-creation-check` runs here only on a first run, before `worktree`, and treats this change's own branch as reuse, not a collision; a rerun after an interrupted first run still checks for every other collision. On re-entry it does not run: that is work on an existing target.
   - **The calls.** `./osgk target-creation-check change <name> --idea <slug>`, then `./osgk worktree create <name> --idea <slug> --item <the item, or none> --approval "<the owner's words>" --planning-only "<the owner's 'plan only' words, or none>"`, with `--spec-impact none` when the approved specification impact is `none`; on re-entry only the second. `worktree create` repeats the check on every call and knows the change's own branch only from `--idea <slug>`: without the flag a re-entry is refused as a collision.
   - **Work in the worktree.** Once a change has its worktree, run every command that reads or writes the change inside that worktree, and name the change's files by their paths there. The change's records are written only there: no planning action writes the change on the default branch.
   - **Follow-ups.** Then settle the follow-ups as the owner answered at `approve-meaning`: run `osgk follow-up done <id>`, naming the new change and its change ledger's origin entry, which carries the follow-up out because the change's commit does not exist yet, for each one the change's proposal and design take, whether it was for the idea or a proposed idea; the design names the id of each one, as a link. `point` or `drop` the others as answered. The route refuses the `became` close with `follow-up-unconfirmed` while a follow-up the idea raised is `unconfirmed`: confirm it for a target with `osgk follow-up point` or drop it in the owner's words first.
   - **Where the idea's drafts go.** The idea's drafts (its `became` disposition and the follow-ups it settles) are written in the primary checkout, the idea's place, even when `osgk follow-up done` runs from the change's worktree; the route's command reads each draft from the checkout it was written in.
   - Ref: helpers `target-creation-check`, `worktree`, `follow-up`
   - Mutates: the change's branch and worktree, created or reused, and the change folder in it: proposal and design
   - Produces: `change` › proposal; `change` › design
   - Blocked if: a branch `archive/change/<name>` exists, or a branch `change/<name>` or a change folder of the approved name exists that is not this change's own

**Records:**
- `change` › proposal — `what-solution`, `write-meaning` · when: the meaning is approved; the escapes commit nothing
- `change` › design — `what-solution`, `write-meaning` · when: the meaning is approved

**Routes:**
- **meaning written** → change.write
  - Kind: next
  - Decided by:
    - `single-change-or-sequence` → single change
    - `single-change-or-sequence` → sequence item
    - `approve-meaning` → approve and start now
    - `write-meaning`
  - Information:
    - writes `change-ledger`: origin entry, in the change's worktree on `change/<name>`: the idea and, for a sequence item, the item at the sequence commit it was read at, with the decisions, the genuine constraints and dependencies and the predecessor evidence the change inherits, and the sequence's actual review state as recorded; and, in its `planning-only` property, the owner's "plan only" in the owner's words, or any planning-only exception, or none
    - writes `idea-ledger`: disposition entry (outcome became: the new change and the commit on `change/<name>` that created it; the records stay on the `ideas` branch, committed there without a checkout (schema §7), and the change links back), with its 'Other open items' (`routing.open-items-at-a-close`); written in the primary checkout, with the idea's other drafts, even when `osgk follow-up done` runs from the change's worktree, and the route's command reads it there (`write-meaning`)
    - passes `idea`: intent
    - passes `research`: report
- **several after all** → idea.propose-sequence
  - Kind: re-route
  - Decided by:
    - `single-change-or-sequence` → several after all
- **route elsewhere** → governance.routing
  - Kind: re-route
  - Decided by:
    - `approve-meaning` → route elsewhere
  - Information:
    - writes `idea-ledger`: disposition entry (absorbed: the target and the commit that took the content; superseded: the target and the commit of the work that overtook it), with the trace table and its 'Other open items', when the table is complete
    - passes `idea`: intent
    - passes `research`: report
- **withdraw** → withdrawn
  - Kind: end
  - Decided by:
    - `approve-meaning` → withdraw
  - Information:
    - writes `idea-ledger`: disposition entry (outcome withdrawn: why the objective or its solutions are unjustified, and what was learned; no change branch, worktree or folder is created), with the trace table and its 'Other open items'

**Notes:**
**Original and placement.** The text of this action before roadmap item M3 is `reference/framework-before-m3.md`, section `## change.propose`. `trace/table/actions.md`, section `## change.propose`, says where each of its sentences is now.
Two escapes at `approve-meaning`, before anything is written (owner, 2026-10-25): "route elsewhere" when developing the solution shows the idea overlaps an existing idea or change, so the owner sends it there; the route, taken with `--to "<idea <slug> | change <name>>" --entry <action id>`, passes the intent and research as evidence, `routing.primary-idea-first` enters the existing target's action, with a follow-up for this idea that says it is to be closed when it has committed records, and this idea is closed as absorbed, with its trace, once that target has committed what it took (owner, 2026-10-21/24, M8). A route elsewhere that writes the disposition has nothing left to route: routing reports the close, names the target and the commit, and enters no action. "withdraw" when the solution shows the objective or its solutions unwise or unjustified; the withdrawn disposition records why and what was learned. Review comes after the proposal is written and cannot prevent the write; these escapes can. "revise" at `approve-meaning` returns to `what-solution`; it is not a route. A correction from review.dispose re-enters with the open items as input and the procedure runs whole: a fidelity line is a rewrite under the existing approval, which `approve-meaning` does not re-ask when what was approved is unchanged; a meaning line is developed again and approved again (schema §6b). Context is `same` except for a correction review.dispose classified effectively new and the owner approved, which gets a fresh planner: the contingency reads the coverage of the change ledger's review entry whose line was routed here, pasted with the open items; a first run has no such entry and the absent entry means `same`, never a block at step 0. The owner's yes at the approval covers the fresh planner and the isolated review after it. The specification impact (every accepted behaviour contract preserved, or the capabilities whose deltas will be written) is part of the design and approved with the meaning; change.write writes the specs accordingly and raises a line reaching the meaning when writing them shows the statement wrong. A written sequence alone supplies no approval and proves no prerequisite met; the origin entry is attribution, not a second lifecycle cursor (rule `roadmap.relationship`). The effect envelope's fields are in the design (Information `change`, Write rules); the Ask names what the owner must weigh. "several after all" leaves mid-procedure, before anything is written. There is no park (owner, 2026-10-27; Q3 of 2026-10-25 closed as "no home"): the owner either approves, and the proposal and design are written, or does not, and nothing is written; no approved meaning is carried outside the change folder, and when the owner returns to an idea whose meaning was never written the solution is developed and approved here again from the current records. A research review line that put the objective in question has already reached idea.intent through review.dispose by its reach, so this action does not raise it (owner, 2026-10-27, revising Q1 of 2026-10-25). The owner disposes overlap introduced by the solution at `approve-meaning` (owner, 2026-11-02, A3); routing to an existing target, every write to another idea's records, and routing for every overlap scenario, including a change already written that a new idea then affects, are the routing layer's (owner, 2026-10-21/24; roadmap item A6).
Drafted in pass 4b (distiller, 2026-10-25) from G22–G26 and G87. Context contingency and the specification-impact statement added by the change workflow's remediation C (distiller, 2026-10-27, owner decision AU5 and leave Q4; frame row 267, change rows R28b, R28d, R44, R69m; a missing entry reads `same` by schema §6a, owner 2026-10-27, change for-owner Q1). The proposal's and design's conditional records on the Records lines follow schema §5.
A2 (2026-11): Refs `planning.minimum-sufficiency` and `planning.explore-stance` and the later-item clause (R601c), now in the list "A sound solution" of `what-solution`; `what-solution` the spec-conflict sentence (frame rows 877, 1091); the Purpose the planning-only sentence (frame rows 819a, 912a); the design's Self-check section rests on decision row R1221.
A3 (owner, 2026-11-02): the solution-layer overlap dispositions at `approve-meaning` (walkthrough #4: "If decision to split then both should be updated or the sequenced idea should be marked withdrawn and superseded by two standalone ideas/changes").
Item P (owner, 2026-11-17, placement decision, option 3: `roadmaps/archive/2026-11-30-action-framework/placement-decision.md`; change `adopt-placement-decision`, design D1): the change forks when its meaning is approved. `write-meaning` runs helper `worktree` and writes the folder in the change's own worktree, and the route commits there; before P the folder was created on the default branch and the branch and worktree came at execution. The step creates them, not the route's command, because the folder is written before the route commits it (schema §1, §3). Re-entry and an interrupted first run reuse the change's own branch.
**Session context.** Resume: the conversation that developed the objective is the input to the meaning. Fresh only for a correction classed effectively new, where the earlier reasoning must not be inherited. The older planner session is then closed only on the owner's yes that names it.

## change.write · Write the plan

**Workflow:**
Change

**Purpose:**
Write the faithful representation of the approved meaning, so that a cheap executor can implement it task by task, the decomposition being the writer's: from the frozen proposal and design, write the specs, the tasks with each task's proof, and the documents the plan drafts in full, so the executor is not tasked with writing. Make no new decision about the meaning. When the change already exists (a correction routed back by review.dispose, before or after execution began), revise the plan in place from the current records rather than starting again; one action writes the first plan and every later revision. Hand the plan to the independent review; this action decides neither that the plan is stable nor that it is executed.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. observe `read-approved-meaning` · Read what the plan is written from: the approved meaning and, on re-entry, the plan as it stands.
   - **What the command printed.** The run block, the open items and the facts `project.context` and `plan.progress` (each task with its tick) are what the plan is written from: read them in full before writing.
   - **A correction.** Read the artifact a correction touches and the change's other artifacts, not only the touched one.
   - **Only what the plan needs.** Investigate in the repository only what the plan needs: the code, the interfaces, where the change fits; record what the plan rests on in the specs or tasks, never in the design.
   - Ref: rules `research.sources-and-depth`, `sessions.planner-session`, `planning.project-context`; facts `project.context`, `plan.progress`; helpers `openspec-show`, `chain-reader`
2. act `plan-documentation` · Decide the documentation, and draft in full every document the decision names.
   - **The decision.** Decide the documentation (what is required, why, for whom, where it belongs; the owner, the affected consumers and the treatment of each; the action or none; the proof), and remake the decision on re-entry when a correction changes a scope element's audience, durable need, canonical owner, location, action, references to update, proof, deferral or required acceptance.
   - **Inspect before writing.** Before writing, inspect the smallest complete related-document set the decision selects: confirm current facts, ownership, placement, entry points, references, affected consumers and any synchronized-copy mechanism; expand only when concrete evidence shows a broader relationship or risk, and record a useful unrelated finding through its normal route (an idea), not here.
   - **Draft from the execution path.** Then draft each new or materially revised procedural or technical document from its execution path: establish the reader, the starting condition, the intended outcome, the authority boundaries and the canonical sources; derive the smallest complete execution path before drafting prose and organize around it rather than historical source order; separate orientation from execution; use headings for phases or actors, numbered steps for ordered actions, bullets for criteria or boundaries and prose for rationale or invariants; define shared requirements once when several routes use them; keep prerequisites, evidence, authority, stops and failure consequences with the step they constrain; separate actor and lifecycle responsibilities; when composing only part of another procedure, identify the exact start, stop and remaining owner boundary; for a significant structural problem rewrite a coherent document or section rather than patching sentences; use concrete procedural language; test the finished procedure from the intended reader's starting point.
   - **The canonical owner first.** Write or revise the canonical owner first, then the affected consumers and navigation, applying the documentation requirements before the draft is presented as ready.
   - **The testing guide.** When the plan sets the project's level or changes what its testing guide declares, draft the guide in the form of `.openspec-kit/templates/project/testing-guide.md`.
   - **The target.** The target is the smallest complete document that does not require the reader to reconstruct sequence, ownership or consequences.
   - **Preserve every draft.** Preserve every draft in the change folder as the drafts entry, whole and in the target's form, and state in the task that applies it whether it is a complete replacement, a section replacement or a supporting draft; a draft that exists only in the conversation when the tasks are written is not preserved, and the plan is not complete. Write sentence replacements in `drafts/framework-edits.md` in the layout helper `apply-edits` reads, and have the task that applies them run it.
   - Ref: rules `docs.one-owner`, `docs.quality`
   - Produces: `change` › drafts
   - Mutates: the change folder's drafts
3. act `write-plan` · Write the specs and the tasks so that the written plan says exactly what the approved meaning says, no more and no less, and produce one coherent plan; the proposal and design are frozen and are not edited here, and what undermines them leaves through the meaning check.
   - **The project's context.** Write the specs and the tasks under the project's own conventions and per-artifact rules, which the Facts section gives (`project.context`).
   - **The specification impact.** The specification impact is the design's `Specification impact:` line, approved with the meaning; readiness check 1 refuses a plan whose `skip_specs: true` marker disagrees with it: when the design states that every accepted behaviour contract is preserved, write no delta; when it names the capabilities whose behaviour changes, write the schema-reported delta per capability, reconcile each delta against its accepted owner and each material behaviour change against every relevant accepted owner, and record an applicable delta or an unchanged-compatible conclusion for each affected owner; a marker alone is not proof, and the writer does not reclassify. A change that writes no delta records it with `skip_specs: true` in the change's `.openspec.yaml`, so OpenSpec reports its planning complete.
   - **The tasks.** Structure the delivery tasks from the confirmed meaning and local sources so a fresh executor can follow them from repository-local sources. Each task is a bounded unit, sized, ordered and grouped as `work.task-size` says. Each task or group is marked with the executor level it needs, and for isolation when it must run in a fresh worker. Where a task settles something the design leaves open (the split, the order, the proof), the choice follows the design and the research and changes no meaning.
   - **The execution direction.** When the owner has given direction on how the work is done (who does it, how many sessions run, in what order, on which model and reasoning, and constraints given for execution), at the meaning's approval or while the plan is written, write it in an `## Execution direction` section of `design.md`, the one part of the design written here: the owner's words quoted, citing the entry that holds them, kept apart from the planner's realisation of them, which adds nothing that binds beyond those words. When the owner names the executor's model and reasoning, one line `Executor pair: <provider/model> <level>` starts the executor on that pair, and no other line does; when the owner names the reviewers', one line `Review pair: <provider/model> <level>` starts both gate reviews' isolated reviewers on it; a model named for workers is an agreed orchestration (`sessions.orchestration`), not the executor's pair. A task the direction sends to a fresh worker carries the `Isolated:` mark. With no direction the section reads "none". After a correction, the start writes the latest disposition entry's Owner direction into this section as its first paragraph (`The owner (change ledger entry <n>): <the words>`) and says so; you write only the plan's realisation of it.
   - **Proofs.** Each task names its proof (the planned check or observation and its expected result), and each numbered done item of the intent is named by a task's proof or marked for the owner's observation. When a task copies or applies material the plan holds (a draft, a quoted text, a list of values), check that the material as written passes the task's proof, and correct whichever of the two is wrong before the plan is written. A proof script, fixture or captured output a task uses is committed in the change folder under `evidence/`, never kept only in `/tmp` or elsewhere outside the repository; "no new test file" means no file in the project's test suite, not a proof script in the change folder.
   - **Tests.** Write tasks.md's `## Tests` section as `.openspec-kit/templates/change/tasks.md` gives it, applying rule `verification.testing-standard` at the project's level. A decision it asks of the owner that the approved design does not hold leaves through the meaning check.
   - **The readiness checks.** The route's command runs `plan-readiness`, which refuses the plan unless: (1) OpenSpec reports every required artifact present; (2) the proposal and design match their text at the approval commit, and the design has an "## Execution direction" section with text; (3) a Proof line on every task, with text, and a `## Tests` section in tasks.md with text; (4) every numbered done item of the intent (for a sequence item with a `done-items:` line, every one that line names) named by a task's `Proof:` or `Owner observes:`, except an item marked `observed by: lifecycle`, which an independent review or the owner's acceptance establishes, and (4b) no task with a `Proof after: <action>` line, which a task carries when its proof can only be seen after a later action (the delivery review, the owner's acceptance, `change.complete`); (5) OpenSpec's task count equal to the checkbox lines of tasks.md; (6) the archive rehearsal of every planned delta passing, (6a) no task's `Proof:` naming a path under `/tmp` or outside the repository, and (6b) after a `correct plan` disposition, no backticked `Proof:` item of the reviewed plan commit removed unless the disposition names its replacement (`review.dispose`, "Proof is not narrowed") and that task's `Proof:` holds the new item, or its `## Owner direction` quotes the owner naming the removal.
   - **An agent-facing surface.** When the change touches an agent-facing surface (a prompt, instruction, skill, standard, template or runtime message an agent reads to decide or act, including agents running the kit and systems the project builds), list each affected behaviour as a change claim or a preserve claim with its proof: a live check, a faithful mechanical proof or the owner's recorded waiver, with the runs of live checks inside the design's effect envelope; meaning-neutral rewording may record "no behaviour change expected".
   - **A live check.** Before you plan a live behaviour check, print `./osgk rule evidence.live-behaviour-check` (run plainly: no pipe, head, tail or redirect).
   - **Discovery now.** Do the repository discovery the plan needs now, while writing it: leave no generic "explore the codebase" or "make a plan" task for execution, and keep any follow-up investigation task specific to one unresolved question.
   - **The specification result.** State the specification result the deltas will leave, compared with the accepted requirements and their complete scenarios, including any planned removal of duplicate scenarios; the plan is not asked to predict results that depend on implementation or runtime state.
   - **Nothing absent counts.** A missing artifact, a task without a proof or a done item no proof names is never counted as assessed: the plan is incomplete until it is written.
   - **Material proof machinery.** When the plan proposes material proof machinery, write the gate's account with the task's proof or in the tasks: the decision-bearing claim and the selected method, the cheaper faithful alternatives considered, the proof-owned surfaces introduced, the prior evidence and assumptions actually invalidated, and the condition to stop or reframe the method.
   - **Wording.** Correct wording and organization only while the approved meaning stays unchanged.
   - **Trailing whitespace.** The route's commit removes trailing spaces and tabs and extra blank lines at the end of the change's Markdown files it includes, changes nothing else, and reports each corrected file with its line count.
   - **An experiment.** Before you plan an experiment, print the gate: `./osgk rule evidence.experiments` (run plainly: no pipe, head, tail or redirect).
   - **On re-entry.** On re-entry, apply only the open items addressed here, carrying each accepted line's realization into the specs and tasks at equal or greater fidelity, adapting only current OpenSpec mechanics, the confirmed meaning, host results and the explicit divergences the disposition records, never silently redesigning accepted realization; reconcile every affected requirement, scenario, task, documentation, evidence, acceptance, dependency and risk surface so the whole plan stays coherent, and note everything now inconsistent, missing or contradictory; a plan that is already coherent is confirmed, not rewritten.
     - **The specs.** Revise the specs in place. Remove an existing delta only under a meaning correction routed here in which the design, approved again with the meaning, newly states that the plan preserves the behaviour; the design's statement then carries the new classification and the correction's review line the prior one. Never remove a delta on your own reading.
     - **The tasks.** `plan.progress` shows which tasks are ticked. Revise or remove the unticked tasks the revision makes wrong; a ticked task is never edited or removed, and undoing its delivered work is a new task with its own proof: identify the proofs the revision invalidates and add the tasks that re-prove them, and when the design changed after delivery began, compare the current repository state with the new design, determine what delivered work must be unwound, and add the tasks that unwind it, each with its proof.
   - **Before the route.** An incomplete plan, a readiness failure or a defect the archive rehearsal finds is corrected here before the route is taken, first run or re-entry alike.
   - **A sound plan.** Work to this list; `review-plan-fidelity` checks the plan against it.
     - (a) The specs and tasks carry the proposal and design faithfully and completely, no more and no less.
     - (b) The proposal, specs, tasks, drafted documents and expected evidence are coherent with each other (no contradiction, gap or duplication).
     - (c) Every done item in the intent has a proof on a task or is marked for the owner's observation.
     - (d) Each task is observable, names its proof and can be followed by a fresh executor working from repository-local sources alone; it is a bounded unit, sized, ordered and grouped as `work.task-size` says; and a choice the design leaves open follows the design and the research.
     - (e) The drafted documents are complete.
   - Ref: rules `planning.protected-meaning`, `planning.minimum-sufficiency`, `planning.sufficiency-after-approval`, `planning.outcome-fidelity`, `planning.fidelity-in-delivery`, `verification.by-risk`, `verification.testing-standard`, `verification.observable-completion`, `evidence.least-elaborate-method`, `evidence.proof-work`, `evidence.reuse-truthfully`, `evidence.reuse-in-a-change`, `recovery.bounded`, `work.task-size`, `planning.project-context`; facts `project.context`, `plan.progress`; steps `read-approved-meaning`, `plan-documentation`
   - Produces: `change` › specs; `change` › tasks
   - Mutates: the change folder's specs and tasks
4. review `review-plan-fidelity` · The plan meets every item of the list "A sound plan" in `write-plan`, after re-reading every affected part of the plan, not only the edited files. A self-check: a local finding is corrected here and the line marked corrected; the independent review of the whole chain is review.planning's. A step with no finding is one `pass` line.
   - Of: `plan-documentation`, `write-plan`
   - Against: `change` › proposal; `change` › design; `change` › specs; `change` › tasks; `change` › drafts; `idea` › intent
   - Ref: rules `review.rigor`, `work.task-size`
   - Produces: `change-ledger` › review
5. judge `meaning-still-holds` · Does the approved meaning still hold, given what planning found?
   - **Only what the plan needs.** Investigate only what the plan needs; a new investigation or a new consequential choice is not this action's.
   - **Both directions.** Checking the written plan against the proposal and design runs in both directions: writing a later artifact may show that an earlier one must change, and the build order is a reading order, not a limit on which artifacts a correction may reach.
   - **A specification-impact statement shown wrong.** When writing the specs shows the design's specification-impact statement wrong (a preserved contract that the plan in fact changes, or a named capability whose deltas turn out empty or incomplete), the classification is a meaning the writer may not change: record it as an open line reaching the meaning.
   - **A failed meaning.** When what planning found undermines the design, or a consequence of a correction falls outside the lines accepted for it, do not redesign and do not stop for the owner here: write no plan element that depends on the failed meaning, record it as an open line in the review entry (the claim, the evidence, the smallest remedy and the affected surface, reaching the meaning or earlier), and answer no; the default findings route takes it to review.dispose.
   - **Otherwise.** Otherwise answer yes.
   - Options: yes / no
   - Ref: rules `planning.protected-meaning`, `research.sources-and-depth`, `sessions.context`; steps `read-approved-meaning`, `write-plan`
   - Produces: `change-ledger` › review

**Records:**
- `change` › specs — `write-plan`
- `change` › tasks — `write-plan`
- `change` › drafts — `plan-documentation` · when: the documentation decision names a document to draft
- `change-ledger` › review — `review-plan-fidelity`, `meaning-still-holds`

**Routes:**
- **plan written** → review.planning
  - Kind: next
  - Decided by:
    - `plan-documentation`
    - `write-plan`
    - `review-plan-fidelity`
    - `meaning-still-holds` → yes
  - Information:
    - passes `change`: proposal and design, unchanged since the approval commit, for fidelity
    - passes `idea`: intent, for the done items

**Notes:**
**Original and placement.** The text of this action before roadmap item M3 is `reference/framework-before-m3.md`, section `## change.write`. `trace/table/actions.md`, section `## change.write`, says where each of its sentences is now.
Every complete plan and every plan revision takes the plan written route and no other: first to the independent review, never to execution; the writer neither assesses nor disposes anything, including a sequence consequence (review.dispose's reach). The route commits the specs, the tasks, the drafts and the review entry, with the run base and the commit in the header and trailers; no scope packet, claim list or limitations are handed on, since review.planning settles coverage and rigor from the records. The route's command runs `plan-readiness` (owner 2026-10-26, route commands on any route) after the drafts are prepared and before any write: a change to the proposal or design refuses `meaning-edited`, except one inside the design's Execution direction section (C5 design D14); an unready plan refuses `plan-not-ready (retry-safe)` with each exact failure, says "go back to write-plan" and commits nothing; a ready plan is committed with the trailer `Osgk-Readiness: ready; openspec <version>; <n> delta files rehearsed`, which review.planning reads (C4 design D2). On re-entry, when the start pasted routed lines, the route refuses `lines-unresolved (retry-safe)` until an entry drafted in the change ledger resolves each line by its reference as applied, rejected with the reason or overtaken with the reason; change.propose's meaning written refuses the same, and refuses `plan-edited (stop)` when its commit would change any path of the change folder but the proposal, the design, `.openspec.yaml` and the change ledger (C4 design D16).
Context is `same`: the plan is written, and every correction to it made, in the planner's session that approved the meaning or confirmed the correction. A correction classified effectively new reaches the meaning or the objective, never the plan alone, so the fresh planner it may need is change.propose's or idea.intent's Context contingency; this action is then reached again by the meaning written route.
Re-entry: the open items pasted by the command (preamble `open-items`) are this action's input, not a start marker. The procedure runs from `read-approved-meaning` on every entry; `plan-documentation` remakes its decision and drafts only where an item touches them and otherwise confirms them; `write-plan` revises the specs in place, revises or removes the unticked tasks an item makes wrong and adds the tasks that re-prove or unwind, and confirms what no item touches; the fidelity review and the meaning check run again over the whole plan. The tasks entry's write kind `tick` covers both writers: change.write rewrites the body (unticked tasks only), change.execute adds the completion marks. A meaning or objective correction never re-enters here; it goes to change.propose or idea.intent. "no" at `meaning-still-holds` leaves an open substance line against the meaning, including a specification-impact statement the written specs show wrong; the finding may be recorded as soon as it appears, before the plan is finished, and no element that depends on the failed meaning is written.
The writing step is an act step, not the judge step of the owner's card: it changes the working tree, and its question (does the written plan say exactly what the approved meaning says) is the fidelity review's criterion. The drafted documents are the change artifact's drafts entry (D1); the documentation decision and the drafting are one step (D3).
Drafted in pass 4b (distiller, 2026-10-27, compressed-pass trial) from G1–G9. Remediation A (2026-10-27) added to `write-plan` the discovery-now, behaviour-claim, specification-result and absent-object sentences from the rows held in planning G29 and the frame (planning rows 49, 534, 933; frame rows 878, 1092, 2029, 2130; distillation Part E). Remediation C (2026-10-27) applied the owner's decisions after remediation A: re-entry runs the whole action (AU2), unticked tasks are the writer's (AU3), the specification impact is the design's and Context is plainly `same` (AU5; D2 and F1 retired).
**Session context.** Resume: it writes down what was just approved in this session. When the plan or an agreed orchestration names another model for writing the plan, start a branch, so that the conversation behind the approved meaning carries over.

## change.execute · Execute the plan

**Workflow:**
Change

**Purpose:**
Orchestrate delivery of the reviewed plan: hand tasks to execute.worker, in this context or in fresh sessions, and check each returned result against the plan and its evidence before ticking the task. Make no change to the plan: a blocker, or a plan that cannot be followed, goes by the blocked route to review.dispose, never to the owner directly. Runs whole on every entry, first and re-entry alike; what the owner decides, at the stop the question is routed to, comes back as an open item. The independent review of the delivery is review.delivery's and the owner's acceptance is change.complete's: this action prepares neither.

**Context:**
either

**Profile:**
executor

**Procedure:**
1. judge `are-the-tasks-done` · Are the tasks done and verified?
   - **What the command printed.** The run block (the chain at the plan commit and at the tip, `plan.progress`, `./osgk git-changes` for the fact `git.changes`, the follow-ups for the change, the re-entry reading with one state per task, the tasks' notes, and the change's executor and worker sessions), the open items and the facts are what this step reads first: read them in full, then whatever records each judgment needs.
   - **A first entry.** On a first entry the answer is no and every task is open.
   - **Return to the planner session.** The route's command delivers the packet once and tells you the result. After a return, do not wait for a reply: your turn ends.
   - **On re-entry.** On re-entry, verify claimed completion, do not redo it: compare the ticks with the evidence entries and the Git history only far enough to establish the remaining tasks, settling a conflict between a tick and its evidence by focused inspection; an unticked task whose evidence shows it done goes to `verify-units` to be verified and ticked; a ticked task whose evidence does not support completion is finished and proved under its own task number with the discrepancy recorded, since a tick is never removed; work with a drafted evidence entry and no passing verification is verified, not redone.
   - **A revised plan.** With a revised plan, read from the revised tasks entry what stays (the ticked tasks, frozen) and what is reverted (the unwind and re-proof tasks change.write added) and record it in the evidence entry. When execution was stopped for that revision, only the stopped units' own uncommitted edits were discarded; the delivered work, the ticks and the evidence entries stand as the transition commit recorded them. Each stopped unit's drafted evidence entry is kept with the outcome it had, its Result saying the plan revision superseded it where the revision changed or removed its task, and is never verified, since its edits are gone; drafted work that survived the stop (a unit that returned before it) is verified only against an unchanged task.
   - **After a default update.** After the branch has taken a qualified default update, requalify only the meaning, scope, proof and authority the update affects.
   - **An archived change.** For an archived change admitted under a recorded pre-integration-check stop, the plan and its records are frozen, `plan.progress` does not apply, and the one unit of work is the recorded check failure, read from the archived ledger's blocker entry.
   - **Earlier evidence.** Keep valid earlier evidence and rerun only the proof a correction invalidated.
   - **The tests entry, before `tasks done`.** `tasks done` first makes a trial merge of the qualified default into the delivery (`git merge-tree --write-tree`), which changes nothing on the branch, so that a clash with another change's history shows now and not at completion; a conflict refuses `tasks done` with the conflicting paths, as a blocked cause, and its resolution follows rule `recovery.mechanical-resolution`. Before you take `tasks done`, with the delivery staged, run the tests that cover what changed and write their `change-ledger` › evidence entry, the tests run before the commit; the route refuses without it.
   - **When the answer is yes.** The answer is yes only when every tracked task is ticked and verified, the delivered behaviour agrees with the design's specification-impact statement (a delta for every capability whose behaviour changed; an accepted behaviour changed while the design says every contract is preserved is a blocked cause, never a delta written here), and the delivered documents' relationships have been re-read against the plan with the focused factual, structural, link, generation and behaviour checks recorded, and no open item addressed here remains; execution never asks the owner to perform work the system can reliably observe, calculate, restore or perform itself.
   - **A unit file removed by hand.** The `tasks done` route refuses `unit-file-missing (stop)` when a unit handed to a worker session of this change has neither its unit file nor its entries in the committed change ledger; it names the unit, the worker session and the restore command, and commits nothing.
   - **Uncommitted work and scope.** At entry the run block saves every file already uncommitted outside the change folder. `--tick` and `tasks done` refuse `dirt-touched (stop)` when one of those files has changed, printing each one's restore command, and `out-of-scope (retry-safe)` when a changed path is named neither in the design's files and state, nor in `tasks.md`, nor in an evidence entry's "Path or commit"; name an intended path there with its reason, or restore the stray path. A file made dirty after entry is not saved. Never revert files in bulk.
   - **Trailing whitespace.** The `tasks done` route and `--tick` remove trailing spaces and tabs and extra blank lines at the end of the change's Markdown files they write, change nothing else, and report each corrected file with its line count.
   - Options: yes / no
   - Ref: rules `build.coding`, `verification.by-risk`, `verification.observable-completion`, `docs.one-owner`, `docs.quality`, `evidence.reuse-truthfully`, `evidence.reuse-in-a-change`, `sessions.context`; facts `plan.progress`, `git.changes`; helpers `ledger-query`, `chain-reader`, `git-changes`
   - Produces: `change-ledger` › evidence
2. observe `plan-executable` · Check that the plan can be executed as written.
   - **Classify first.** Run it before and while the loop runs, and classify each discovery before any route. recovery.bounded: retry while making progress; when the plan itself is wrong or a task cannot be done as written, stop: this is a blocked cause, and the blocked route takes the blocker entry to review.dispose, which routes it as far back as it reaches; it is a blocker, not a finding, since a finding is what a review produces.
   - **The effect envelope.** Read the design's effect envelope: it is the grant for every effect delivery needs, including its environment-readiness work; a missing prerequisite that readiness work covers is an ordinary defect to prepare and continue, as is a defect in implementation, test, fixture or method that the plan and the grant cover, corrected in the loop; an unclear task or design question an approved source answers is read and continued.
   - **Everything else.** Everything else stops the affected tasks only, while independent tasks continue, and the executor never implements past a CLI blocked state, guesses past an unsettled question, absorbs or narrows scope to finish a task, or edits the plan to make it fit: it records the difference in the evidence entry and takes the blocked route. The CLI's state is in `plan.progress`.
   - **A defect in the governing kit.** When the defect is in the kit that governs this change, print `./osgk rule build.kit-fixes` (run plainly: no pipe, head, tail or redirect) before you act on it.
   - **A safety failure.** A privacy, permission, safety or containment failure stops the affected work at once, with no retry, and is marked a safety escalation on the blocker.
   - **No exploring.** Explore is never activated; the observation is kept in the evidence entry.
   - **Follow-ups for the change:** once, when every task is ticked and before `tasks done`, run `osgk follow-up list --for <change>`; the `tasks done` route runs the same check and refuses with `follow-up-new (stop)`, committing nothing. An open follow-up is new unless a review disposition entry in the change ledger already names its id. Do not take up a new follow-up, do not judge what it touches, and pass none to a worker. When one is new, take the blocked route: `review.dispose` decides what the follow-up touches.
   - Ref: rules `recovery.bounded`, `owner.authority`, `sessions.owner-questions`; facts `plan.progress`; helpers `follow-up`
   - Blocked if: the plan is wrong or a task cannot be done as written: a prerequisite no in-envelope readiness work can supply; an unclear task or design issue no approved source settles; work beyond what the specs and tasks describe, or any narrowing, deferral or simplification needed to finish a task; an effect outside the envelope (another host, kind, target, budget or limit, or a named effect the envelope does not list), never performed; a CLI blocked state in `plan.progress`; a plan contradiction, a false plan assumption or a consequential redesign; a correction that would narrow a requirement, weaken or change what a required proof establishes, add an effect or risk, change a frozen experiment protocol, or create a new result; a series of corrections whose combined effect would materially change the approved architecture, infrastructure, permissions, responsibilities, operating burden or maintenance commitment; an accepted behaviour changed while the design says every contract is preserved; a correction to an archived change that would need the check declaration edited or accepted requirements, behaviour, design or policy changed; a documentation discovery that a different document should own the instruction; a pre-integration check failure that change.complete recorded and that cannot be fixed inside the plan; an exhausted retry allowance or envelope; a privacy, permission, safety or containment failure; a new open follow-up for the change, found by the check before `tasks done`
3. judge `next-tasks` · Which tasks next, and in this context, one fresh session, or several fresh sessions in parallel? work.delegation: independent tasks in parallel, dependent tasks in order; you decide which tasks you do in this context and which you hand to one or several fresh workers, by the size of the work and the plan's `Independent:` notes; a task the plan marks `Isolated:` runs in a fresh worker.
   - **Where the work runs.** You choose where each unit runs, and when (`work.handed-on`, "Here or apart"). `do-here` is the form in this context, and `delegate-tasks` is the form apart.
   - **A unit.** A unit is one task, or a small group of related tasks, sized for one worker session as the tasks entry marks them.
   - **The packet.** The run block prints each task's `Depends on:`, `Independent:` and `Isolated:` notes, which the units are formed from. `./osgk execute.worker <name> --unit <tasks>` composes a unit's packet from the plan for a fresh worker that `./osgk session start --profile worker --action execute.worker --unit <tasks>` starts; a unit kept here is carried out from the tasks the run block prints, with no packet. The session that carried a unit out is recorded on its evidence entries.
   - **An archived change.** For an archived change the one unit is the correction of the delivered implementation: implementation files only, never the archived plan, specs, tasks, acceptance or review records, never archive again or unarchive.
   - **The loop.** After `verify-units` the procedure returns here for the next tasks, until every task is done or the action is blocked.
   - **Who does the work.** When the run block shows an Execution direction, print `./osgk rule sessions.orchestration` (run plainly: no pipe, head, tail or redirect) and follow the direction; a departure from it returns to the owner through the planner before it is used.
   - Options: same context / fresh / several fresh, in parallel
   - Ref: rules `work.delegation`, `work.task-size`, `sessions.context`, `work.handed-on`
   - Produces: `change-ledger` › evidence
4. act `do-here` · Carry out each unit kept in this context under this card, then go on to `verify-units`: no `./osgk execute.worker` start, no worker card and no `return` route.
   - **Each task here.** For each task of the unit, in order: post its start line `▶ <number> <short title> (N/M): <a few words>` before its first tool call; resolve its repository-local source first; carry it out with short build, check and fix loops; and draft its evidence entry in `ledger.md`, under `change.execute`, with its `task` and its outcome (done, partly done, or blocked), in one call (`--body-file -`). Before you add or change a test, print `./osgk rule verification.testing-standard` (run plainly: no pipe, head, tail or redirect) and apply it; add no large test the plan's Tests section does not name, and change a planned test after its task only when a plan correction changes it. Before a task is done, add a test for each new behaviour no planned or existing test would catch if it broke, and list any you leave untested, with the reason, in the task's evidence entry. Quarantine a flaky test by skipping it and adding a follow-up that names it; a flaky planned test, or a test that is a task's proof, blocks the task.
   - **Stops and blocked conditions.** A failing attempt is corrected under `recovery.bounded` within the task's scope; anything else stops the task with its cause recorded in its evidence entry as blocked. A task text that is missing, truncated or inconsistent is never reconstructed from context: the task is blocked with that cause. A decision that only the owner can make is a blocked task for `plan-executable`, never decided here. Never change the plan, and never omit or redefine an approved requirement, task, safeguard, document or proof obligation.
   - **Follow-ups noticed.** A thing noticed that belongs to another target is drafted and added with `osgk follow-up add`, as unconfirmed, with its one-line summary, the primary target it suggests and the analysis note under the nine headings.
   - **Per unit.** The rule is per unit: on any pass of the loop some units can be done here and others handed to fresh workers at `delegate-tasks`, and a unit handed to a worker keeps the worker's start, card and return. Its tasks' entries are the worker's: `tasks done` refuses (`unit-taken-by-caller`) when another session drafts one, unless the worker stopped without returning and the unit is recorded blocked or handed to a replacement worker.
   - **An experiment.** Before you run an experiment, print `./osgk rule evidence.experiments` (run plainly: no pipe, head, tail or redirect).
   - **A live check.** Before you run a live behaviour check, print `./osgk rule evidence.live-behaviour-check` (run plainly: no pipe, head, tail or redirect).
   - Ref: rules `build.coding`, `docs.quality`, `recovery.bounded`
   - Mutates: worktree files per task, and the drafted evidence entries
5. delegate `delegate-tasks` · Hand each unit to a fresh execute.worker session and wait; several units run in parallel when `next-tasks` chose so.
   - **What the worker never does.** The worker never calls the CLI, ticks a task, changes the plan or talks to the owner.
   - **When a worker session stops.** General rule: whenever a worker session stops, the dispatching session inspects that session's record to see what it actually did, before acting on the result. Its worktree is also checked. This covers execution, review and any other delegated work. It includes a normal return, because a worker's reply can misstate what it did. A worker that stops without returning is treated as a blocked return. If its record can't be read, the evidence says so. Next step after inspecting: (a) if the cause is temporary, such as a rate-limit reset, give the task to a fresh worker once, and take the blocked route only if that also fails. `./osgk session read <reference>` reads the session and says where its record is, which is the fact `session.record`.
   - **The stopped unit's entry.** The stopped unit's evidence entry is drafted by this session from what the record and the worktree show, with its outcome blocked; the fresh delegation is the ordinary loop, `are-the-tasks-done` verifying what the stopped worker left and `next-tasks` handing the unit to a fresh worker once, after the stated reset.
   - **Before the first launch.** Before you start the first worker session, print `./osgk rule sessions.launches sessions.waiting sessions.route-kinds` (run plainly: no pipe, head, tail or redirect).
   - Ref: facts `session.record`; helpers `session`
   - Invokes: `execute.worker`
   - Passes: `change`: the unit's tasks and the plan they come from (the tasks' text and proofs, the drafted documents they apply, the envelope entries and recovery terms their effects run under)
   - Expects: `change-ledger`: evidence entries, one per task, each with its outcome: done, partly done, or blocked (what was tried, what is needed); `follow-ups`: the follow-ups the worker drafted, if any
   - Then: `verify-units`
   - Blocked if: a unit returns nothing usable, or a worker session stopped without returning and the one fresh delegation after a temporary cause also failed
6. review `verify-units` · Each unit returned, by this session or a worker, is verified against its task and the proof the task names before the task is ticked: behaviour, tests and documentation as the plan writes them, an evidence entry drafted.
   - **What is compared.** The delivered document is compared with its draft and each referring document with the treatment the plan chose for it (a correct link beside a duplicated procedure, or a thin reference that drops a condition the reader must know before acting, fails; a justified local summary or a required synchronized copy passes); the entry's claim, command or observation, result, path or commit and limitation are present; a live behaviour check is judged from state, tool calls and transcript, never from the agent's own claims; an experiment's claims are reported one by one.
   - **The result.** The result is the Verification section of that task's evidence entry, written in the same run and the same commit as the evidence: pass, or what failed and what was reworked.
   - **A self-check.** A self-check: local corrections are reworked in the loop and logged. A step with no finding is one `pass` line.
   - **Blocked or partly done.** A unit returned blocked or partly done keeps its entry and its cause goes to `plan-executable`.
   - **Tick and report.** Then the task is ticked in the worktree, `plan.progress` is refreshed, and the completion line is posted as text before any tool call for the next task: `✓ <number> (N/M): <the result in a few words>`, in one line of under 100 characters, with the task's number from the tasks entry and the refreshed counts, and with `· blocked: <number> (<condition>)` when any task is blocked, and after long or complex work or when issues arose one plain explanation of what was completed, omitted for routine tasks; one line per task, never a range or a group summary, and a ticked task without its completion line is unfinished work.
   - **Only then.** A task is ticked only after its implementation and required proof exist.
   - **The tick command.** Tick with `./osgk change.execute <change> --tick <number>`, never by editing `tasks.md`: `tasks done` refuses a box ticked since the last commit without a verified entry (`tick-unverified`). `./osgk change.execute <change> --status` prints the task state and the next task again, without the card.
   - **Not the delivery review.** The independent review of the delivery is review.delivery.
   - **A live check.** Before you judge the run of a live behaviour check, print `./osgk rule evidence.live-behaviour-check` (run plainly: no pipe, head, tail or redirect).
   - **One call.** Write the entry in one call, header and body: `./osgk record-header --file <ledger> --kind evidence --task <task> --outcome done --body-file -`, with the body under the template's headings on standard input (a here-document); the command refuses a body whose `##` headings are not the template's, in order, and writes nothing. The command takes the record and the change from the file, and writes the source, purpose, authority and summary of a task's entry from the task and the Claim, and `Path or commit` from the paths not yet claimed by an entry when you leave it empty; leave out `Path or commit` or `Limitation` when there is none.
   - **Done in one call.** For a task carried out in this context, `./osgk change.execute <change> --done <task> --body-file -` writes the evidence entry (outcome `done`, the header from the session's label) from the body on standard input, checks that its Verification section begins with "pass", and ticks the task as `--tick` does; when the body or the task is refused, nothing is written and nothing is ticked. A task of a unit handed to a worker session is ticked with `--tick`.
   - Of: `do-here`, `delegate-tasks`
   - Against: `change` › tasks; `change` › drafts; `change-ledger` › evidence
   - Ref: rules `review.rigor`, `review.gate-scope`, `verification.by-risk`, `verification.observable-completion`, `evidence.validate-relative-to-claim`, `evidence.skipped-checks`, `docs.one-owner`, `sessions.owner-questions`; facts `plan.progress`
   - Produces: `change-ledger` › evidence; `change-ledger` › review

**Records:**
- `change-ledger` › evidence — `are-the-tasks-done`, `next-tasks`, `verify-units` · when: a unit was carried out or verified in this run, or the re-entry reading recorded something (an entry that finds every task ticked and verified writes none)
- `change-ledger` › review — `verify-units` · when: a unit's verification leaves a line open: a defect of the delivered unit that bounded recovery did not clear and that is not a plan defect (a pass or corrected result is the evidence entry's Verification section, A3 answer 6, and a plan defect is a blocked cause)

**Routes:**
- **tasks done** → review.delivery
  - Kind: next
  - Decided by:
    - `are-the-tasks-done` → yes
    - `plan-executable`
  - Information:
    - writes `change`: tasks entry: tasks checked off (code, tests and documentation are committed to the repository)
    - writes `change-ledger`: the entry of the tests run before the commit (kind evidence). With the delivery or the correction staged, this session runs the tests that cover what was changed, chosen with the project's testing guidance where it exists, and records each command and its result. After a check failure that change.complete recorded, it reruns the failing part which that record names (its failing tests or step), together with the tests that cover what the correction changed. When the record names no failing part (a timeout, a start failure, or output that identifies nothing), it runs the tests that cover the correction and records that limitation. When the failing step the record names is the whole declared command, it reruns only the failing tests that the output names, and takes the same limited path when the output names none. A failing test is never checkpointed as complete delivery and never described as passing, and the route is not taken: the failure is a delivery defect corrected in the loop or a blocked cause. The project's full declared pre-integration check is never run here, in a first delivery or after a failure: change.complete runs it. The action's Records (the task entries with their Verification sections, which carry what the review needs: completed task numbers, exact paths and direct effects, invalidated and preserved proof claims, evidence dependencies, limitations and uncertainty) are committed by this route as by every terminal route; for an archived change they are appended to the archived ledger

**Notes:**
**Original and placement.** The text of this action before roadmap item M3 is `reference/framework-before-m3.md`, section `## change.execute`. `trace/table/actions.md`, section `## change.execute`, says where each of its sentences is now.
2026-10-26: the delivery's independent review is review.delivery; this action keeps the per-unit verification (`verify-units`); a plan that cannot be executed as written takes the blocked route to review.dispose (owner 2026-10-26, AU17). Like every action, change.execute runs its whole procedure on re-entry and takes the unticked tasks in order; there is no resume point. A follow-up that a review disposition entry already names is not new, so the check before `tasks done` does not stop for it again. The command observes `plan.progress` through `openspec instructions apply --json` (C3).
2026-10-27 (remediation R1, owner decision D and audit PA3, PA4, PA13; agent wording, draft): `plan-executable` is an observe step with `Blocked if`, no Options, and the preamble's blocked route applies (it was a judge step with yes / no; the tasks done route now names it as a precondition). "where to resume" and "the task ledger only moves forward" are replaced by the whole-action re-entry and the tasks entry's two writers. The agent's 2026-10-22 draft tag and the earlier OpenSpec skill field moved to docs/framework-history.md (PA20).
Drafted in pass 4b (distiller, 2026-11-09, change `draft-execute-workflow`) from G1 to G8 of `conversion/execute/distillation.md`. The 2026-10-26 Note's open re-entry step ("Open for the execute workflow's pass 0 …") is not added: D3 replaces it, since on entry with a revised plan `are-the-tasks-done` reads what stays and what is reverted from the revised tasks entry (schema §6b; for-owner A3). The owner confirmed A3 on 2026-11-09 (Change Review round 1 of change `draft-execute-workflow`, its `findings.md`, Owner decision), so that sentence is removed from the drafted Note; the K card keeps it until A4b adopts this draft. The supervising agent ticks the tasks entry after verifying each unit; workers never call the CLI or tick (C3; the `plan.progress` fact says the same). The card's delegate route is the delegate step `delegate-tasks` with the act step `do-here` for the same-context option, as idea.research carries its conduct routes (schema §3, invariant 7; departure D1). `verify-units`' result is the evidence entry's Verification section (owner, A3 answer 6; departure D2); its conditional review entry exists for an open line only (departure D9, for-owner Q2). The archived correction (KM-11) is a scope condition on `are-the-tasks-done`, `next-tasks` and the tasks done route, kept by A1c: the archived-change recovery remains (departure D4). The kit's task progress lines are the start line on the worker's `do-task`, the completion line here, and the blocked route (owner, 2026-10-28, register entry `2026-10-28-restore-execute-task-progress-reporting`; for-owner Q1). The blocked route repeats the preamble's default only so the drafts render clean while the tool reads topics from `framework.md` alone (tooling T4 of the review mapping); A4b drops it at adoption. The owner's wording of the card's Purpose, the first sentence of `plan-executable`, `next-tasks`' first sentence and Options, the tasks done route's first Information line and the 2026-10-26 and 2026-10-27 Notes (the second marked "agent wording, draft" in `framework.md`) is kept word for word, each Note whole (restored in R1, AF-1) except the 2026-10-26 Note's "Open for …" sentence, removed on the owner's A3 confirmation; so is the owner's record of 2026-11-09 on a stopped worker session in `delegate-tasks` (for-owner Q3; the general rule is held for `recovery.bounded`, H-R4, owner, 2026-11-09, Change Review count 2 round 1, OF1) and the accepted recommendation of the same day on a stopped unit under a revised plan in `are-the-tasks-done` (for-owner Q4; `execution-stop`'s part held as H-K13); the rest is agent wording, marked draft.
**Session context.** `either`: `review.planning` chooses when it hands the plan over (`work.handed-on`). Here, in the planner's session, only for a simple change. Apart, for any other change. At its first entry apart, fresh: execution runs in a session of its own, with the `executor` profile and the pair the owner's words or an agreed orchestration name, otherwise the `executor` role's default through `model-roles`, and the plan must be executable from the repository alone. When the work comes back, after a blocker was answered or a review asked for rework, resume the executor's session when it is still open and was on track: it knows the delivery, and it needed only the answer or the finding. Start fresh when a stop of the execution closed the session, when a long run has spent its context, when the blocker or the review shows that it misread the plan, or when the plan was corrected as effectively new. Use a branch only when the owner's words or an agreed orchestration name another pair for the remaining tasks and what the session learned is needed.
Changed by change `carry-v1-changes` (roadmap item K1), design D3 and D4.

## execute.worker · Carry out tasks

**Workflow:**
Change

**Purpose:**
Carry out the tasks that `change.execute` hands over, exactly as the plan writes them: code, tests and the drafted documentation, checked against actual behaviour. Draft an evidence entry for each task, saying whether it is done, partly done or blocked (what was tried, what is needed). Never change the plan. Then return to `change.execute`, which verifies each task and ticks it. Never omit or redefine an approved requirement, task, safeguard, document or proof obligation. This action never calls the CLI and never ticks a task, and it has no stop: a decision that only the owner can make goes back with the task's evidence entry, as a blocked task.

**Context:**
fresh

**Profile:**
worker

**Procedure:**
1. act `do-task` · Carry out each task in the packet, in order.
   - **A fresh worker only.** This action is started only in a fresh worker session; a unit that `change.execute` keeps in its own session is done under its `do-here`, with no `execute.worker` start. Started or returned in any other session it is refused (`worker-only`), and a return of entries that another session drafted is refused (`unit-elsewhere`).
   - **The start line.** For each task in the packet, in order: before the task's first tool call, post its start line as visible text, in one line of under 100 characters: `▶ <number> <short title> (N/M): <a few words on what the task will do and why>`, with the task's number from the tasks entry and the counts handed over. Keep the line short, because a harness may hide a longer note as a progress update; never begin a task's tool calls in a response that lacks it, and never run several tasks as one unbroken chain of tool calls.
   - **The source first.** Resolve the task's exact repository-local source first (the design, the spec delta, the drafted document, the earlier evidence or support material it names) and treat it as the task's reviewed meaning; an unclear task or design question such a source answers is read and continued.
   - **Carry it out.** Then carry the task out: implementation, documentation, cleanup, validation and evidence, through short build, check and fix loops with the cheapest useful checks; a documentation task in the same loop, from the plan entry that supplies its audience, owning document, affected links and proof, the drafted document applied with only the mechanical or editorial adaptation the task permits; an experiment, a live behaviour check or a run against a real system within the task's envelope entry and recovery terms, as the rules write them. Before you add or change a test, print `./osgk rule verification.testing-standard` (run plainly: no pipe, head, tail or redirect) and apply it; add no large test the plan's Tests section does not name, and change a planned test after its task only when a plan correction changes it. Before a task is done, add a test for each new behaviour no planned or existing test would catch if it broke, and list any you leave untested, with the reason, in your return. Quarantine a flaky test by skipping it and naming it in your return as a follow-up; a flaky planned test, or a test that is a task's proof, blocks the task.
   - **A failing attempt.** A failing attempt is corrected under `recovery.bounded` within the task's scope; anything else stops this task with its cause recorded.
   - **A broken packet.** A packet that is missing, truncated or inconsistent is never reconstructed from context: every task in it returns blocked with that cause, since a worker has only its return route.
   - **An experiment.** Before you run an experiment, print `./osgk rule evidence.experiments` (run plainly: no pipe, head, tail or redirect).
   - **A live check.** Before you run a live behaviour check, print `./osgk rule evidence.live-behaviour-check` (run plainly: no pipe, head, tail or redirect).
   - Ref: rules `build.coding`, `docs.quality`, `recovery.bounded`; helpers `session`
   - Mutates: worktree files per task
2. judge `is-each-task-done` · Is each task done and verified?
   - **One evidence entry for each task.** Draft it under the evidence template at the time the task is completed, not at the end, with the task's number as its `task` property and its outcome: done, partly done (what remains and why), or blocked (what was tried, what is needed), with the exact unmet condition.
   - **Done means done.** A task is done only when its specified behaviour is fully implemented and verified against its proof, never partial or deferred, and work the plan requires stays unfinished until done.
   - **What to record.** Record what the supervisor needs to verify, not every attempt, sanitized.
   - **One call.** Write the entry in one call, header and body: `./osgk record-header --file <ledger> --kind evidence --task <task> --outcome done --body-file -`, with the body under the template's headings on standard input (a here-document); the command refuses a body whose `##` headings are not the template's, in order, and writes nothing. The command takes the record and the change from the file, and writes the source, purpose, authority and summary of a task's entry from the task and the Claim, and `Path or commit` from the paths not yet claimed by an entry when you leave it empty; leave out `Path or commit` or `Limitation` when there is none.
   - Ref: rules `build.coding`, `verification.by-risk`, `verification.observable-completion`, `recovery.bounded`, `evidence.validate-relative-to-claim`, `evidence.skipped-checks`
   - Produces: `change-ledger` › evidence

**Records:**

**Routes:**
- **return** → caller
  - Kind: return
  - Decided by:
    - `is-each-task-done`
  - Information:
    - drafts `change-ledger`: evidence entries, each with its outcome: done, partly done, or blocked
    - drafts `follow-ups`: one follow-up for each thing noticed that belongs to another target, with its one-line summary, the primary target it suggests and the analysis note under the nine headings, with "not checked" where it cannot see the list; change.execute adds them with `osgk follow-up add`, as unconfirmed

**Notes:**
**Original and placement.** The text of this action before roadmap item M3 is `reference/framework-before-m3.md`, section `## execute.worker`. `trace/table/actions.md`, section `## execute.worker`, says where each of its sentences is now.
A returning action has no Records: its drafts are committed by change.execute's tasks done route after `verify-units`. Drafted in pass 4b (distiller, 2026-11-09, change `draft-execute-workflow`) from G9 to G12. The card's one step is now two: the act step `do-task` changes the working tree and carries the start line, the judge step `is-each-task-done` drafts the entry and decides the return (schema §3; departure D5). The card's Purpose and the route's Information are the owner's wording, kept word for word; the Purpose's last two sentences and the step text are agent wording, marked draft.
**Session context.** Apart only: `change.execute` chooses for each unit (`work.handed-on`). A unit kept here, when it is small or the next units depend on it, is done under `change.execute`'s own `do-here`, with no `execute.worker` start (change `pass-offs-proven-live`, design D4). Apart, a unit starts in a fresh worker: its assignment is bounded, and several units may run at once. A unit that `verify-units` hands back for a small correction resumes the worker that did it, when that session is still open. Start a fresh worker when the result shows that the worker was off track, or when the owner's words or an agreed orchestration name another pair for the unit.
Changed by change `carry-v1-changes` (roadmap item K1), design D4.

## change.complete · Complete the change

**Workflow:**
Change

**Purpose:**
Present the delivery review's evidence against the intent's done items, ask the owner to observe the items only they can and to approve completion, in one stop after independent review; then integrate and archive the change. Measures of success that need real use are recorded pending. After the archive, list the follow-ups the change raised, the next steps first. Acceptance is the planner session's; after the owner's yes the rest of the action runs in one fresh worker session for the change, which returns its result to the planner.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. judge `owner-acceptance` · Is every done item the intent marks for the owner's observation accepted, and completion approved?\
   Present the delivery review's evidence per done item; the owner observes the items marked for them; the done items are the intent's.\
   **What to read:** Read the delivery review's entry at the delivery commit and take the evidence for each done item from the evidence entries its `outcome-evidenced` line names in `of`; read the intent's done items and success measures, and the open items addressed here.\
   **The review as it stands:** Give the review's result as it stands, with the limitations, risks and waivers it recorded: do not reassess it, supply a judgment it left out or demand a separate statement of success, and never infer success from ticked tasks, passing tests, a waiver or an earlier stop.\
   **Presenting the items:** Present the remaining items together. Lead with the proof: for each item, what was checked and its result; then its claim, the observation or decision asked, the expected result and the safe alternatives; then the optional items and the follow-ups. Take one combined answer, or go item by item when the owner asks.\
   **One result per item:** Each done item gets one result, recorded once: accepted on the evidence; for an item marked for the owner's observation, what the owner observed; not accepted, with what and why; not applicable, with why; waived, with the owner's exact words and the known limitation, never passed. A delivered document gains no owner observation the intent does not mark.\
   **Earlier acceptance:** Keep the results an earlier acceptance entry records and ask again only for an observation a later correction invalidated; when nothing accepted has changed, the stop is not asked again.\
   **The owner's answer:** Acceptance is the owner's answer here and is never inferred. The same ask says what a yes sets going, as one sequence: the archive, the one commit, integration into the default branch, and publication and cleanup under the installed policy; a local-only policy stays local.\
   **Last item of a sequence:** When the change is the last item of its sequence that is not dropped, the realized question goes in the same ask. With the realized question, present the open items of the sequence's idea: each open follow-up for the idea, to be marked done, dropped in the owner's words or pointed at another target; each unconfirmed follow-up the idea raised; and each open review line. A yes to realized closes the idea, so none is left unsettled.\
   **Derived statuses:** Derived statuses are read only through `sequence-status`. Condition: a very easy projection of the latest statuses. One command (a kit helper) shows each sequence's items with their current derived status and the change behind each. It reads the active and archived changes and needs no agent judgment. Without the helper the derivation is not accepted. So when `sequence-status` cannot show them, the statuses are never worked out by reading the records: the fact cannot be observed and the action is blocked.\
   **The sequence:** The accepted delivery is evidence for the owner's answer, never the answer; a sequence impact the delivery review recorded is presented with the evidence, and nothing is written to the sequence.\
   **Routed owner questions:** An owner question that a blocker of this action raised and review.dispose routed here is asked in this stop, with the blocker's options, recommendation and risk: an exact waiver of a failed pre-integration check, which names the change, the failing result, the checked tree id and the risk and is recorded in the acceptance entry as `pre-integration-check: waived`, with the owner's words in its Approval section, never passed; a resolution of a default-branch conflict that leaves accepted meaning unchanged (keep the default branch's version, or keep the change's, for the named paths); or a project-configuration fault only the owner can clear; or the answer on a follow-up that appeared after `ready-to-archive`.\
   **Follow-ups:** With the same ask, present three lists. First, the unconfirmed follow-ups the change raised, as one list with one question (preamble `follow-ups`, 'Asking'). Second, each follow-up for the change that is still open: the owner drops it in their words, points it at another idea or change, or answers 'not accepted', which sends it to `review.dispose` (`routing.open-items-at-a-close`, 'Follow-ups for a closing change'). A 'not accepted' on a follow-up is a no to this ask: the action leaves by the not accepted route, and the open line that route writes names the follow-up's id. Third, the orphaned follow-ups (`osgk follow-up list --orphaned`), each with a recommendation to drop it or to point it at a target that will take it ('Cleanup'). Apply each answer with the helper. One yes takes every recommendation; the owner may answer any of them differently, and a drop is made only on the owner's yes, in their words.\
   **The acceptance entry:** The acceptance entry names in `of` the delivery review entry and the evidence entries read, and records each item's result, the delivery commit, the owner's answer in their words and, when asked, the realized answer.
   **Carried acceptance:** After a correction whose passing delivery review records `acceptance-invalidated: none`, the start has already carried the earlier acceptance to the new delivery commit and prints the entry it wrote: do not copy it and do not ask again; when the review names an invalidated item, ask for that item.\
   **What record-header writes:** In the acceptance entry, `of`, the `## Delivery commit` section and, for the last item of a sequence, the sequence's derived statuses under `## Realized`; you write the results, the owner's words and the realized answer.\
   - **A sequence item.** When the change is an item of a sequence, print `./osgk rule roadmap.relationship` (run plainly: no pipe, head, tail or redirect) before you present the acceptance.
   - **What is observed.** The Facts section gives each sequence's items with their derived status (`sequence.item-status`). `./osgk ledger-query acceptance` gives the results that an earlier acceptance entry records, and `./osgk project-context` the repository's publication policy, which says what a yes sets going.
   - **A remote that is not GitHub.** The start prints the sentence that a yes also grants a local-only integration into the local default branch, with nothing pushed: put it in the acceptance ask as written, never in your own words. On the yes, the acceptance entry records `local-only-grant: asked`.
   - **After the yes: the completion worker.** On the yes, draft the acceptance entry, then start one fresh worker session for the change in the primary checkout: `./osgk session start --profile worker --target "change <change>" --action change.complete --place <primary checkout> --covered-by "change.complete owner-acceptance yes"`. Tell the owner in a few lines what was launched and end your turn (`sessions.waiting`). The worker skips this stop on the acceptance entry, runs the other steps with one call, `./osgk change.complete <change> --run`, then the `archived` route, from the change's worktree, and returns its report with `osgk session return`; the planner session never runs them. `--run` runs the steps in order through the same code as `--step <label>`, waits inside the call, for up to about 100 seconds, for a pre-integration check running in the background, and stops at the first step that blocks or needs a decision (a failed guard row, a judgment row with something to judge, a correction to apply, a link divergence) and after `record-completion`. When the check is still running it says so: run `--run` again, and it resumes there. After judging every `needs judgment` row it stopped at, run `--run --judged`, which never passes a failed row. `--step <label>` runs one step again. `./osgk change.complete <change> --status` shows where completion stands, without the card. The worker never closes itself: after `osgk session return` it waits for the planner's answer or close. A stop the worker returns after the route's commit is asked here. On a remote that is not GitHub, when the acceptance entry records `local-only-grant: asked`, the route takes the grant from that entry's owner words, put first in quotes in its Approval section; nothing is relayed, and the route takes no `--approval`. Without that record the policy stops: ask the owner the start's sentence and, on the yes, draft a new acceptance entry recording `local-only-grant: asked` and their words; the worker's re-run of the route commits that entry on the change branch and integrates. A grant the ask did not name is never inferred. Any other answer goes back word for word to the same worker with `osgk session send`, or, when that worker is closed, to a fresh one started as above with the answer in its task text: write the file outside the primary checkout and pass `--task-file <file> --task-by owner`. When the worker has returned its report and no answer is due (its return says `close now:`), the planner closes the worker, then reports to the owner.
   - Options: yes / no
   - Ref: rules `owner.authority`, `verification.observable-completion`, `planning.outcome-fidelity`, `planning.fidelity-in-delivery`, `routing.follow-up-outcomes`, `routing.open-items-at-a-close`, `sessions.context`, `sessions.cleanup`; facts `sequence.item-status`, `change.acceptance-results`, `project.publication-policy`; helpers `sequence-status`, `follow-up`, `ledger-query`, `chain-reader`
   - Stop: always
   - Ask: confirm each done item marked for the owner's observation, and approve completion (integration and publication under the installed policy, and, on a remote that is not GitHub, the local-only grant the start names); for the last item of a sequence not dropped, read against the derived statuses (`sequence-status`), confirm that the sequence's objective is realized or say what remains; and answer the follow-ups listed, each shown with its recommendation
   - Produces: `change-ledger` › acceptance
2. observe `ready-to-archive` · Check, before anything is written, that the accepted change can be archived and integrated. No spec, archive or link changes until every guard here passes or the owner has exactly waived it.\
   **The review and the tasks:** the delivery review entry passed the delivery commit, and the branch differs from that commit only in records, or, for a change already archived on its own branch, only in records and in what this action's earlier run applied; a later commit that changes only records does not make the review stale; every tracked task, nested ones included, is done as `plan.progress` reports.\
   **The specs:** compare every delta with its accepted specification, each modified requirement's whole accepted scenario set and never titles or a passing validator alone; for a capability migration, map every removed requirement and scenario to its verified new owner before an empty superseded capability is deleted; the design's specification-impact statement still matches the delivery and the accepted behaviour, and a change without spec deltas is satisfied only by valid metadata and no conflicting delta files;\
   **Spec retirement, notes and warnings:** a capability is retired only for a planned and accepted retirement with migration or deletion proof, recovery evidence and the owner's exact authority; note-bearing content is preserved and every possible note loss or archive warning is dispositioned; use focused direct comparison when a warning, a changed runtime contract, a planned retirement or an unresolved applicability fact prevents relying on the structured inventory and strict validation.\
   **The practice archive:** run `openspec-archive-rehearsal` against the default branch with the pre-integration gate, which runs `integration-check` on the merged tree from the default branch's declaration and, when they differ, from the change's; every run must pass or be exactly waived. The pre-integration check runs in the background, because it can outlast a command's time limit: the step starts it, reports `running` with its log, and returns at once; `--run` waits for the result for up to about 100 seconds (`owner-acceptance`, "After the yes"), and a single `--step` is run again to read it; a pass lets the steps continue and a fail stops by the blocked route with its blocker entry; a check started for another tree or default commit is not reused, and the step starts a new one. An exact waiver is read from the acceptance entry, the same source the completion entry reads, and is recorded as waived, never as passed; the step keeps the last passing result outside every tracked tree, in the change's practice-result store (`<git common dir>/osgk/complete/<change>/`): the same result serves the comparison after the archive and the pre-integration check on the integrated tree, and the completion entry records its path once. A first formatting failure that a passing retry already handled is not a cause; the unresolved retry result is.\
   **Drift:** a default update that changed only sequence or strategy content is no veto; change-owned drift (a dependency, requirement, compatibility, effect, evidence premise or accepted result) requalifies only what it affects.\
   **The follow-ups:** no follow-up the change raised is `unconfirmed`, and no follow-up for the change is `open` (`osgk follow-up list`).\
   **After a recorded stop:** For an archived change admitted under a recorded stop, establish what the earlier run already applied and what remains: a link rewrite that already resolves to the archive and a result already recorded are skipped; after a pre-integration-check stop the correction's reviewed descendant is what completes, and nothing archived is reopened.
   - **What is observed.** The Facts section gives the task counts (`plan.progress`) and the follow-ups the change raised, with their status (`follow-ups.raised`). `./osgk review-baseline <change>` gives the review baseline, the delivery commit and whether the branch differs from that commit only in records. `./osgk integrate-paths` gives the default branch's tip and, with the tip recorded for the practice archive, the spec paths the change touched that changed on the default branch since. `./osgk integration-check` reads the project's declared pre-integration check. `./osgk change.complete <change> --step ready-to-archive` runs these with `link-inventory` and prints a guard table with the ambiguous links and the incoming dependencies for your judgment. List the tests the delivery added with `git diff --name-only --diff-filter=A $(git merge-base <default branch> <delivery commit>) <delivery commit>`, and read the large tests the plan's Tests section names; judge which added tests are large against the project's declared sizes.
   - Ref: rules `review.rigor`, `review.gate-scope`, `owner.authority`, `sessions.planner-session`; facts `plan.progress`, `git.default-tip`, `git.delivery-difference`, `git.spec-drift`, `review.baseline`, `follow-ups.status`, `follow-ups.raised`, `project.pre-integration-check`; helpers `openspec-archive-rehearsal`, `integration-check`, `openspec-show`, `follow-up`, `admission`, `link-inventory`, `review-baseline`, `integrate-paths`
   - Blocked if: no delivery review entry for this change, or one whose delivery commit the branch has changed since outside the records and this action's own earlier effects; a tracked task not done; the specification-impact statement, the delivered behaviour, the metadata or the delta inventory contradict one another, a plan defect never repaired here; a strict scenario loss; an unresolved or ambiguous link target, an archive-path collision, an unapproved rewrite, unsupported syntax the move could affect, or an overlap that cannot be separated; an incoming dependency with no durable replacement; a practice archive that fails for a cause no script proves mechanical, or that cannot be set up, the practice archive never being bypassed; a difference between the specs the practice archive produces on the merged tree and on the default branch's own specs, or a comparison that cannot be computed; a pre-integration gate result of `fail` or `invalid-declaration` that the owner has not exactly waived; change-owned drift that cannot be requalified within the accepted plan; a follow-up the change raised that is unconfirmed; an open follow-up for the change; an added large test that the plan's Tests section does not name
3. act `resolve-before-archive` · Before the archive, resolve a problem only as `recovery.mechanical-resolution` allows.
   For an archived change, as `recovery.archived-change` requires.
   - **What is observed.** `./osgk change.complete <change> --step resolve-before-archive` applies a default update only when every conflict is whitespace-only, and otherwise refuses `default-update-refused (stop)`; it prints what it applied and the proof.
   - Ref: rules `recovery.mechanical-resolution`, `recovery.archived-change`, `recovery.bounded`, `planning.protected-meaning`, `owner.authority`; helpers `openspec-archive-rehearsal`, `integration-check`
   - Mutates: the formatting corrections proved mechanical; at most one default update before the archive and one after it
   - Blocked if: a conflict or failed proof involving the default branch that is not mechanical; a resolution that would change accepted requirements, behaviour, design, policies or workflow rules, which is never applied here
4. act `archive-change` · Archive the change exactly as the guards qualified it, and prove the result.
   Call `openspec-archive` once, after every guard and the gate have passed or been exactly waived; skip the spec update only on an exact authorized decision, and never skip validation without the owner's exact override naming that prerequisite and its risk; never parse an interactive prompt or retry with broader flags.
   Only after a passing comparison: verify every accepted-spec addition, modification, removal, rename, migration and retirement, and that the change exists only at its archive location; disposition every warning before any link effect; apply the plan's exact normalization of duplicate scenarios where the plan has one, removing only those duplicates.
   For an archived change, as `recovery.archived-change` requires.
   - **What is observed.** `./osgk change.complete <change> --step archive-change` calls `openspec-archive` once, compares the real specs with the practice archive's saved result as soon as the archive succeeds and, on a divergence, restores them as `recovery.spec-restoration` requires; it prints the result class, the warnings, the comparison and any restoration result. It then regenerates the rule block of `AGENTS.md`, the `osgk` wrapper and the session extension from the branch's kit, so a change that edits a rule updates them before the checked tree is taken; the later guards cover them like any other file.
   - Ref: rules `recovery.spec-restoration`, `recovery.archived-change`, `recovery.bounded`, `planning.protected-meaning`, `owner.authority`; helpers `openspec-archive`, `openspec-archive-rehearsal`
   - Mutates: the accepted specs the deltas update; the change's folder, moved to its archive location; the three entry files, regenerated from the branch's kit
   - Blocked if: the archive returns a warning, a blocked or an error result, or rolled back (the exact result and the rerun command are recorded, the reported state is kept, and no link effect begins); a divergence whose restoration fails or is unavailable, or a comparison that cannot be set up, never treated as a pass; a resolution that would change accepted requirements, behaviour, design, policies or workflow rules, which is never applied here
5. act `links-and-integration-check` · Apply the link rewrites, check the archived result and run the pre-integration check on the tree integration will produce.\
   **After the comparison:** Only after `archive-change`'s passing comparison: apply only the precomputed link rewrites and verify the inventory from the archived locations, with incoming links and executable dependencies on durable sources; apply the formatting corrections the helper proves meaning-preserving and nothing else; run strict validation and the focused document checks, inspect the whole diff this action made, and check the final tree against the default branch.\
   **A moved default branch:** If the default branch moved and a conflict appears, check the final tree, never a raw merge; when it is mechanical and the accepted truth is unaffected, take one default update at this stage, verified as `recovery.mechanical-resolution` requires.\
   **The pre-integration check:** Then run `integration-check` on the tree integration will produce, as it stands before the completion entry is written: the default branch's declaration and, when the change holds a different or a new one, the change's. The check covers everything that will be integrated except the change's ledger; after it only that ledger changes before the route's commit, and any other change means the check is run again. Give the helper the practice archive's saved result. Only the helper decides whether the pass before the archive is reused; otherwise it runs the check. A saved result that is unavailable does not stop the step: the helper then runs the check. Every run must end `pass` or `reused`, and a waiver before the archive never carries over.\
   **Already archived:** For an archived change, as `recovery.archived-change` requires.
   - **What is observed.** `./osgk integrate-paths` says whether the default branch moved and which spec paths the change touched have changed on it since the practice archive, and `./osgk integration-check` reads the declared check and runs it. `./osgk change.complete <change> --step links-and-integration-check` runs these with the link rewrites and the archived checks, and prints the result of each.
   - Ref: rules `recovery.mechanical-resolution`, `recovery.archived-change`, `recovery.bounded`, `planning.protected-meaning`, `owner.authority`; facts `git.default-tip`, `git.spec-drift`, `project.pre-integration-check`; helpers `openspec-archive-rehearsal`, `integration-check`, `link-inventory`, `integrate-paths`
   - Mutates: the precomputed link rewrites; the formatting corrections proved mechanical; at most one default update before the archive and one after it
   - Blocked if: a failed validation or final-tree check after the archive that no proved formatting correction clears; a link rewrite or link verification that fails after the archive; a conflict or failed proof involving the default branch that is not mechanical; a spec path the change touched that changed on the default branch since the practice archive, which the practice archive cannot prove after the archive; a pre-integration check on the integrated tree that fails or has an invalid declaration; a resolution that would change accepted requirements, behaviour, design, policies or workflow rules, which is never applied here
6. act `record-completion` · Record completion: the completion entry, with success measures that need real use marked pending. Nothing is written to the sequence entry: for a sequence item, this completion entry is what makes the item delivered.
   The entry records what is true when the route's commit is made: the binding and the checkpoints relied on (the delivery commit accepted, the default branch's tip read for the practice archive and for the last check); the practice archive's result with its raw diagnostics, byte proofs and dispositions, a policy pass never written as a clean raw check; each correction proved mechanical, with its class, exact differences and verification; the archive location and what the synchronization did to each capability (requirements added, modified, removed or renamed; a capability retired, with its recovery guidance); the link results; each validation result and its limitation; each pre-integration check record with its checked tree id, the tree checked before the archive and the integrated tree each with every run's result, or `pre-integration check: none declared` once, or `pre-integration check: waived` with the tree id and the owner's words; a reused result as `pre-integration check: reused from <practice tree id>`, with the integrated tree id and the reason, never as a pass on the integrated tree, and any other result with the helper's reason why the reuse did not apply; the path of the saved practice result; both results of an invocation error that was corrected; what integration is given (the target and the installed policy's mode); and each success measure of the intent, confirmed with what confirmed it, or pending with what real use will show and when it is read, to be confirmed or reopened later. The integrated tree's record is the last check's, made before this entry was written: it covers everything that is integrated except the change's ledger, and this step changes nothing else. On re-entry after a blocked stop it also records the blocker entry it follows, what the earlier run had applied and what this run completed. Nothing is recorded after the commit: the integration, publication and cleanup results are the command's report and the verified refs.
   Record no follow-up in the entry (preamble `follow-ups`). By this step the owner has answered the follow-ups at the acceptance stop, as rule `routing.follow-up-outcomes` says. The unconfirmed follow-ups the change raised are each confirmed for their target or dropped. The open follow-ups for the change are each dropped in the owner's words, pointed at another idea or change, or answered "not accepted". The helper `osgk follow-up` has applied each answer to the follow-up's own file, and the archived route commits those files with the completion. `osgk change.complete <change> --route archived` refuses `follow-up-open (stop)` while a follow-up the change raised is unconfirmed or one for the change is open, and names the blocked route and the owner question on re-entry.
   - **What is observed.** `./osgk integrate-paths` returns the default branch's tip that the entry records. `./osgk change.complete <change> --step record-completion` drafts the completion entry from these results; fill in the success measures and the dispositions, and leave the drafted Pre-integration check line as written.
   - Ref: rules `verification.observable-completion`, `recovery.bounded`, `routing.follow-up-outcomes`, `routing.open-items-at-a-close`, `sessions.cleanup`; facts `git.default-tip`; helpers `follow-up`, `integrate-paths`
   - Mutates: the change ledger's completion entry
   - Produces: `change-ledger` › completion
   - Blocked if: a follow-up the change raised that is unconfirmed, or an open follow-up for the change, which appeared after `ready-to-archive`

**Records:**
- `change-ledger` › acceptance — `owner-acceptance`
- `change-ledger` › completion — `record-completion` · when: completion is approved

**Routes:**
- **archived** → archived
  - Kind: end
  - Decided by:
    - `owner-acceptance` → yes
    - `ready-to-archive`
    - `resolve-before-archive`
    - `archive-change`
    - `links-and-integration-check`
    - `record-completion`
  - Command: `integrate`
  - Information:
    - writes `change`: archived
    - writes `idea-ledger`: disposition entry (realized), when the owner confirms the sequence's objective is realized, with its 'Other open items' (`routing.open-items-at-a-close`)
- **not accepted** → review.dispose
  - Kind: re-route
  - Decided by:
    - `owner-acceptance` → no
  - Information:
    - writes `change-ledger`: review entry: an open line with what the owner did not accept and why, naming the id of each follow-up the owner answered 'not accepted' (owner feedback on the delivery, routed as far back as it reaches)

**Notes:**
**Original and placement.** The text of this action before roadmap item M3 is `reference/framework-before-m3.md`, section `## change.complete`. `trace/table/actions.md`, section `## change.complete`, says where each of its sentences is now.
The `archived` route is taken only when every guard and operation is satisfied or exactly waived and the resulting state is coherent, and only for a tree whose pre-integration runs all passed, were reused or are covered by a recorded waiver. Its one commit carries the archived change, the synchronized specs, the link rewrites and the action's Records; its command, `integrate`, then merges that commit into the default branch under the installed policy, publishing or local-only, and cleans up, before any other work; the action ends there. After `integrate` returns, the report to the owner leads with the practical result and states every completed and incomplete effect, the archive and spec paths, the validation result, the completion commit and the merge, the remote state and what remains. It then lists every follow-up the change raised, numbered, each with the target it is for: first, as next steps, those the owner said to take up once the change closes, each with the action that would take it, and a proposed "Create idea <working name>?" for each proposed idea that the change raised; then the rest, by target; then each one dropped. The owner's reply is an ordinary owner message. Each next step the owner chooses is started through its ordinary action (`routing.open-items-at-a-close`, "At the close"). The `idea-ledger` disposition is written only for a sequence whose objective the owner confirmed realized at the stop. A `not accepted` answer is owner feedback: review.dispose routes it as far back as it reaches, never straight to execution. Like every action, change.complete runs its whole procedure on re-entry: there is no resume point, each step confirms what stands and remakes what an open item touches, and for a change already archived on its own branch the archived state is a scope condition on `ready-to-archive`, `resolve-before-archive`, `archive-change` and `links-and-integration-check`.
Drafted in pass 4b (distiller, 2026-11-10, change `draft-complete-workflow`) from G1 to G8 of `conversion/complete/distillation.md`. The card's two steps are six (departures D1 and D7): the observe step `ready-to-archive` and the act steps `resolve-before-archive`, `archive-change` and `links-and-integration-check` carry the kit's guards, practice archive, archive and proof, which need the agent's judgment and change the working tree before the route's commit (schema §1, §3); the practice archive and the pre-integration check are called from those steps, the second run "before choosing the route" as the kit has it; that last check covers everything integrated except the change's ledger, which `record-completion` writes after it (owner, 2026-11-10). The three act steps and the three `pasted` rules they cite, `recovery.mechanical-resolution`, `recovery.spec-restoration` and `recovery.archived-change`, are the restructure R3 of 2026-11-10 on the owner's feedback, with its correction of the same day: layout only, every clause kept word for word (D7; `conversion/complete/restructure.md`). No `resume-archived` step (D2; schema §6b): the archived-change recovery remains, as the execute and review drafts already carry it (execute departure D4, review departure D5). The completion entry records nothing after the route's commit (D3). The owner's decision to complete past a recorded review blocker is review.dispose's round-limit stop (D4), and an owner need a blocker of this action raises is asked at `owner-acceptance` on re-entry (D5; schema §4). `owner-acceptance` states the `sequence-status` condition as step text: a judge step carries no `Blocked if`, and a fact that cannot be observed is already a blocked cause of the preamble's default route (schema §6; HANDOFF item 34: building the helper is C2's). The card's wording is kept word for word in the Purpose, in `owner-acceptance`'s sentence, first line, Options, Stop, Ask and Produces, in `record-completion`'s sentence, Mutates and Produces, in the Records, and in the `archived` and `not accepted` routes; so are the four sentences of the owner's decision of 2026-10-25 on the `sequence-status` condition in `owner-acceptance` (STATUS decision log; "Condition: … Without the helper the derivation is not accepted."; the label "M5" is dropped from their parenthesis on the owner's approval of 2026-11-10). The rest is agent wording, marked draft in `history/adopted-drafts/complete.mapping.md`.
**Session context.** Resume for acceptance: acceptance is the owner's, and the owner is asked in the planner session. A reset needs one of the shared reasons, such as a session whose context is spent. The work after the owner's yes runs in a fresh worker session, never in the planner session (`sessions.context`, "Three contexts are fixed"); it is mostly mechanical and needs no planning context.
Changed by change `carry-v1-changes` (roadmap item K1), design D3.
Changed by change `non-github-local-integration` (roadmap item K2), design D9 (owner, 2026-11-26: completion runs in a fresh worker session after the owner's yes, as in v1, shape B, with the simple-change exception dropped, "agre and approve"; audit rows 1, 2, 5, 6, 7 and 14; v1 `.agents/skills/osgk-change-review/SKILL.md:446-452` at `main@c2c5c5aa8`; conversion ledger row R240c): the Purpose's last sentence, `owner-acceptance`'s "After the yes: the completion worker" and this note's last sentence.

## review.planning · Review the planning

**Workflow:**
Review

**Purpose:**
The independent review of the whole planning chain once the plan is written, before execution: a series of judgments across the full shape of the plan, each reading whatever records it needs (the intent, the research, the proposal and design, the specs, tasks and drafted documents, read at the plan commit), not one step per record. Reached from the plan written route for a first plan and a corrected plan alike, or by the owner's request. Report findings and decide nothing about them; when nothing is open, settle from the approval of the meaning whether execution starts now or the plan is held, and present the acceptance preview; the owner is not asked again.

**Context:**
same

**Profile:**
planner

**Isolation:**
by review.isolation

**Procedure:**
1. observe `read-plan` · Read the chain at the plan commit, and settle the coverage and the rigor of this review.
   - **What the command printed.** The run block (the chain at the plan commit, with the plan commit's readiness trailer), the open items and the facts `review.coverage` (the earlier review and disposition entries, and the coverage the last disposition set) and `idea.summary` are what this review reads first: read them in full, then whatever records each judgment needs.
   - **Coverage and rigor.** Settle coverage from the records (first review: new; after a correction: bounded, or effectively new when the owner approved it so) and rigor from the change's scope, risk, uncertainty, reversibility and invalidated claims, and record both as the review entry's first line; `record-header` writes the baseline and the reviewed commit. `./osgk ledger-query --kind review --of <baseline>` shows whether a review entry for the baseline exists, and `./osgk ledger-query coverage <entry>` gives the coverage the last disposition set.
   - **Bounded coverage.** At bounded coverage repeat only the checks the correction invalidated.
   - **A readiness result.** The readiness result is the plan commit's `Osgk-Readiness` trailer; a plan commit without it is refused at admission.
   - **An isolated review.** When the review runs isolated (`review.isolation`), `./osgk reviewer-dispatch <name>` puts the aligned proposed ideas, with their analysis notes, into the worker's packet: the worker does not run the helper (preamble `follow-ups`, "Workers").
   - **The owner's request.** When the owner asked for a review, pass your reading of the request: `./osgk reviewer-dispatch <name> --owner-request isolated`, or `--owner-request in-context` when they asked for it in context (`review.isolation`, "When the owner asks"); write their words in the review entry's Isolation section. Without the flag the dispatch does not know of the request.
   - **One call.** Write the entry in one call, header and body: `./osgk record-header --file <ledger> --kind review --body-file -`, with the body under the template's headings on standard input (a here-document); the command refuses a body whose `##` headings are not the template's, in order, and writes nothing. The command takes the record and the change from the file. `reviewer-dispatch` writes the review lines the isolated reviewer gave, each as `<step> · pass|corrected|open`, and the header result; complete each open and corrected line (the route refuses a line still marked as incomplete). A step with no finding is one `pass` line; Limitations may be left out.
   - Ref: rules `review.rigor`, `review.gate-scope`, `review.isolation`, `sessions.planner-session`; facts `review.coverage`; helpers `ledger-query`, `chain-reader`
   - Produces: `change-ledger` › review
   - Blocked if: a correction classified bounded has replaced the result or its framing, since whether it is effectively new is the owner's to decide and no step here can ask
2. review `objective-sound` · The objective is sound, justified and sufficient for its audience:
   - (a) It is unique among existing ideas and active changes (every idea's summary, which is the fact `idea.summary`, the active changes through helper `active-changes`, and the accepted specs read).
   - (b) Every overlap with an aligned proposed idea (`osgk follow-up list --new-idea`) is managed: taken in, kept separate with the boundary stated, or dropped with the owner's words.
   - (c) Its done items and measures of success are observable claims.
   - (d) The intent as approved is the one the plan rests on.
   - Of: `read-plan`
   - Against: `idea` › intent
   - Ref: rules `review.rigor`, `review.gate-scope`, `planning.minimum-sufficiency`, `planning.sufficiency-after-approval`, `planning.unique-meaning`, `planning.protected-meaning`, `planning.explore-stance`, `planning.explore-in-review`, `routing.follow-up-outcomes`; facts `idea.summary`; helpers `follow-up`
   - Produces: `change-ledger` › review
3. review `research-settled` · The research settles every decision the plan rests on:
   - (a) Every open question of the intent is answered to the confidence the decision needs, or deferred with a reopening condition that nothing in the plan depends on.
   - (b) The material evidence is challenged as the claims it supports require: actual source inspection and claim fit, provenance and freshness, warranted independence and counterevidence, applicability and local proof, the limits of reused evidence, the sources' influence on the credible alternatives, and whether a cheaper faithful method exists.
   - (c) Each decision-critical measure has a clear decision meaning, unit, observation boundary, authoritative source and derivation before it is relied on.
   - (d) A planned experiment still justifies its practical value, total effort, cheaper faithful evidence, escalation signal and stop condition.
   - **An experiment.** When the research or the plan holds an experiment, print `./osgk rule evidence.experiments` (run plainly: no pipe, head, tail or redirect) before you judge this line.
   - Of: `read-plan`
   - Against: `research` › plan; `research` › report; `idea` › intent
   - Ref: rules `review.rigor`, `review.gate-scope`, `evidence.validate-relative-to-claim`, `evidence.skipped-checks`, `research.sources-and-depth`, `evidence.reuse-truthfully`, `evidence.reuse-in-a-change`, `evidence.least-elaborate-method`, `evidence.proof-work`, `planning.explore-stance`, `planning.explore-in-review`
   - Produces: `change-ledger` › review
4. review `solution-follows` · The proposal and design follow from the objective and the research:
   - (a) The outcome serves the objective, credible simpler alternatives were compared across behaviour, dependencies, risk, reversibility, documentation, proof and sequence effects, and the simplest sufficient one chosen without treating fewer files or tasks as sufficient.
   - (b) No other idea or change should absorb this one.
   - (c) No aligned proposed idea is left overlapping it unmanaged.
   - (d) Where the user's workflow or burden is material, work shifted to the user and the system-owned alternatives were weighed.
   - (e) The proposal and design are unchanged since their approval commit and, as planning artifacts, meet the documentation requirements and read to the owner as the recommendation, the decisions and the file list, a readable artifact proving nothing about the documentation decision.
   - Of: `read-plan`
   - Against: `change` › proposal; `change` › design; `idea` › intent; `research` › report
   - Ref: rules `review.rigor`, `review.gate-scope`, `planning.outcome-fidelity`, `planning.fidelity-in-delivery`, `planning.minimum-sufficiency`, `planning.sufficiency-after-approval`, `planning.unique-meaning`, `planning.protected-meaning`, `docs.quality`, `planning.explore-stance`, `planning.explore-in-review`, `routing.follow-up-outcomes`; helpers `follow-up`, `chain-reader`
   - Produces: `change-ledger` › review
5. review `done-items-reached` · The plan reaches every done item of the intent, and its planned proof is sound:
   - (a) Every done item in the intent is reached by the plan and has its proof on a task or is marked for the owner's observation, none dropped or weakened.
   - (b) The plan includes the requirements and prerequisites the confirmed outcome needs, and each material partial or terminal result maps honestly to it.
   - (c) The planned proof per task and the owner's own items are assessed as planned proof, never as observed results, for a clear claim, a proportional and feasible method, an expected result, timing, stable numbering, relationship to material risk and coverage without duplication (the whole plan at coverage new, the affected items at bounded).
   - (d) Where the user's burden is material, the planned check starts where the real user or operator starts and precedes any claim that tests of parts prove the whole.
   - (e) A planned change to agent-facing instructions whose claim, live-check plan, faithful mechanical proof or recorded waiver is missing is an evidence gap.
   - (f) An absent object or empty set satisfies no assessment, and nothing is marked passed or accepted before delivery.
   - Of: `read-plan`
   - Against: `idea` › intent; `change` › tasks; `change` › design
   - Ref: rules `review.rigor`, `review.gate-scope`, `planning.outcome-fidelity`, `planning.fidelity-in-delivery`, `verification.observable-completion`, `verification.testing-standard`, `evidence.least-elaborate-method`, `evidence.proof-work`, `evidence.reuse-truthfully`, `evidence.reuse-in-a-change`
   - Produces: `change-ledger` › review
6. review `plan-faithful` · The specs and tasks are a faithful, executable plan:
   - (a) They carry the proposal and design completely, no more and no less, re-reading the writer's own fidelity line rather than repeating it.
   - (b) The specs carry the design's specification-impact statement (no delta when every accepted contract is preserved, a delta per capability the design names), a conflict being an open line reaching the plan, or the meaning when the statement itself is wrong.
   - (c) Each task is observable, names its proof, carries the decision-bearing detail of every accepted finding (no vague task, no realization that lives only in a conversation or an external return, no missing draft, no proof obligation omitted, no consequential redesign left to execution) and can be followed by a cheap executor from repository-local sources.
   - (d) Each task is a bounded unit, sized, ordered and grouped as `work.task-size` says.
   - (e) Where a task settles something the design leaves open (the split, the order, the proof), the choice follows the design and the research and changes no meaning.
   - (f) A corrected plan is stable only when every materially affected accepted owner closes, not only the edited files.
   - (g) The documentation decision covers the right owner, every directly affected consumer, a justified treatment for each (need, audience, owner and location, structure and relationships, navigation, followability, synchronized copies, the actions and tasks, the proof) and reasoned "none" results, and the drafted documents are complete.
   - (h) The specs, tasks and drafts, as planning artifacts, meet the documentation requirements, neither assessment proving the other.
   - (i) A heading or label proves nothing about content.
   - (j) Every execution direction in the owner's words in the change's records, including the Owner direction sections of the disposition entries, and any given when execution is approved, appears in the Execution direction section of `design.md`, quoted and kept apart from the planner's realisation of it, which adds nothing that binds beyond the owner's words; the executor's pair is named only on its `Executor pair:` line, and the reviewers' only on its `Review pair:` line. When this review runs in the planner's own context, the line says that the check is the planner checking its own plan. A direction given at `plan passed` that the plan does not hold is an open line reaching the plan: nothing is executed from words outside the plan.
   - (k) Apply the project's testing guide to every test the plan adds or changes, and check the plan's Tests section against the design's claims and rule `verification.testing-standard` at the project's level. Each of these is a finding, corrected through `change.write`: a promise of the design with neither a test nor a reason; a planned test whose task does not come before the task that changes the code it proves; a large test the section does not name, or names without why no smaller test proves its claim. A decision the section asks of the owner that the approved design does not hold is an open line reaching the meaning.
   - Of: `read-plan`
   - Against: `change` › specs; `change` › tasks; `change` › drafts; `change` › design; `change` › proposal; `change-ledger` › review
   - Ref: rules `review.rigor`, `review.gate-scope`, `planning.protected-meaning`, `planning.minimum-sufficiency`, `planning.sufficiency-after-approval`, `work.task-size`, `docs.one-owner`, `docs.quality`, `planning.explore-stance`, `planning.explore-in-review`
   - Produces: `change-ledger` › review
7. review `envelope-and-sequence` · The effects the tasks need stay inside the envelope the approved design names:
   - (a) No effect delivery needs that no entry covers, no entry so narrow that an ordinary rerun or setup fix falls outside it, no production, destructive, private-data or permission effect covered only by its kind, no task on another host without environment-readiness work before it.
   - (b) The recovery terms of runs that touch real systems, cost money or take time are finite and not over-restrictive.
   - (c) An envelope larger than the one the owner confirmed is a meaning change.
   - (d) For a sequence item, the change still fits its item's result, scope, order and dependencies, and the plan's sequencing question, when the objective turns out to need several changes, reaches the sequence.
   - **A sequence item.** When the change is an item of a sequence, print `./osgk rule roadmap.relationship` (run plainly: no pipe, head, tail or redirect) before you judge this line.
   - Of: `read-plan`
   - Against: `change` › design; `change` › tasks; `idea` › sequence
   - Ref: rules `review.rigor`, `review.gate-scope`, `owner.authority`, `recovery.bounded`
   - Produces: `change-ledger` › review
8. judge `execute-now-or-hold` · Execute now, or hold?
   - **When.** Only when no line is open.
   - **No question.** Do not ask the owner: execution follows the approval of the meaning.
   - **Execute now.** Answer execute now when the owner approved the meaning that this plan carries and every finding of the reviews was fixed inside that meaning; execution then stays within the effects the approved design names.
   - **Hold.** Answer hold when the owner said "plan only" at that approval and has not since said to start the plan, or when a recorded dependency is unmet.
   - **The authority.** Plan stability alone supplies no execution authority: the authority is the approval of the meaning, and the answer is recorded with the approval it rests on.
   - **It persists.** The answer persists through fidelity and bounded plan corrections; a meaning correction goes back to the owner at `change.propose`, and the approval of the corrected meaning covers execution again.
   - **The acceptance preview.** Present the acceptance preview in the reply that reports the result: what execution must prove automatically (each task's proof) and what the owner will later observe or decide (the items marked for them), why each owner item remains necessary, and the task shape the plan takes, inviting feedback or a request for more detail; nothing here is recorded as acceptance, and the preview asks nothing.
   - **Where execution runs.** The route `plan passed` hands the plan to `change.execute` (`work.handed-on`). Execution runs here, in this session, only for a simple change. For any other change the route starts an executor apart. When that executor must be replaced under the same `plan passed`, start it again with `--covered-by "plan passed at <commit>"` and `--restart-reason "<text>"`; a revised plan needs a new `plan passed` instead.
   - **Before a launch.** Before you start a session for the execution, print `./osgk rule sessions.launches sessions.waiting sessions.route-kinds` (run plainly: no pipe, head, tail or redirect).
   - Options: execute now / hold
   - Ref: rules `owner.authority`, `owner.clear-communication`, `sessions.context`, `work.handed-on`
   - Produces: `change-ledger` › review

**Records:**
- `change-ledger` › review — `read-plan`, `objective-sound`, `research-settled`, `solution-follows`, `done-items-reached`, `plan-faithful`, `envelope-and-sequence`, `execute-now-or-hold`

**Routes:**
- **plan passed** → change.execute
  - Kind: next
  - Decided by:
    - `objective-sound`
    - `research-settled`
    - `solution-follows`
    - `done-items-reached`
    - `plan-faithful`
    - `envelope-and-sequence`
    - `execute-now-or-hold` → execute now
  - Information:
    - passes `change`: proposal, design, specs and tasks at the reviewed commit
    - passes `idea`: intent, for the done items
- **hold** → held
  - Kind: end
  - Decided by:
    - `objective-sound`
    - `research-settled`
    - `solution-follows`
    - `done-items-reached`
    - `plan-faithful`
    - `envelope-and-sequence`
    - `execute-now-or-hold` → hold

**Notes:**
**Original and placement.** The text of this action before roadmap item M3 is `reference/framework-before-m3.md`, section `## review.planning`. `trace/table/actions.md`, section `## review.planning`, says where each of its sentences is now.
The action leaves only by plan passed, hold, the default findings route (an open line) or the default blocked route. Nothing here is this action's own Record except the review entry, so every finding is prior: an open line takes the findings route to review.dispose before `execute-now-or-hold` is reached (schema invariant 14). With `Isolation: by review.isolation` the six review steps run as one batch through review.worker when the rule says isolate, dispatched by `reviewer-dispatch` with the steps' criteria and `Against` entries, the coverage and rigor from the first line and any owner feedback verbatim; otherwise the presiding agent runs them. A flagged result's usable-or-unusable decision and the reviewer's selection are recorded in the entry's Isolation section (`reviewer-dispatch`). A correction routed back by review.dispose re-enters change.write (plan) or earlier; the next pass here is a bounded correction review, in context. `osgk review.planning <name>` runs from the change's worktree: it refuses a plan without its plan commit, `no-readiness` when that commit lacks its `Osgk-Readiness` trailer, `plan-moved` when a later commit touches more than the change ledger, and `dirty-worktree` for any change but this action's drafted review entry, so a second start after compaction is admitted; it prints the chain at the plan commit, the readiness trailer, the earlier review and disposition entries, `review.coverage` and `idea.summary` (C4 design D5). The routes plan passed and hold refuse `plan-moved` when their commit would change anything but the change ledger, refuse `lines-open` until each of the seven steps after `read-plan` has a line and none is open, write `Osgk-Authority` from the change ledger's origin entry at the approval commit (its `authority` and `planning-only` properties, or the `Planning only:` line of an older origin entry; `no-approval` without them), and print the acceptance preview from `tasks.md` at the reviewed commit: each task's number, result and `Proof:`, with its `Independent:` and `Isolated:` notes where given (a `Level:` line a plan still has is shown as written), the `Owner observes:` items with their done items, and the group shape. The preview records nothing as acceptance (C4 design D9). The plan passed route takes `--where here` or `--where apart`, required there and refused on any other route (C5 design D9). Apart, it prints `./osgk rule sessions.launches sessions.waiting sessions.route-kinds` (run plainly: no pipe, head, tail or redirect) and then starts the executor with `session start --profile executor --action change.execute`, on the pair the `Executor pair:` line of the plan's Execution direction names (`--pair-source plan`), otherwise on the executor role's default (C5 design D14), and the planner's turn ends. Here, refused `simple-change-only` unless the plan's review entry records no isolated review (its Isolation section's first line says in context or none), it continues with `change.execute` in this session. After apart, and after hold, the route's last line tells the agent to relay the preview to the owner as printed, with the tasks' independence notes, and to end the reply with no question (C4 design D16, its item 2 revised by C5 design D6). Execution runs in the change's worktree, made at `change.propose`. Hold is the kit's plan-only choice, an unmet recorded dependency or a declined launch. The task standard at `plan-faithful` (each task a bounded unit one worker can carry out and prove alone from repository-local sources, sized for one worker session, its inputs, dependencies and proof stated; independent tasks marked, dependent ones in order; small related tasks may be grouped; a choice the design leaves open follows the design and the research and changes no meaning) is the owner's decision on HANDOFF §c item 29 (owner, 2026-11-09, for-owner question 1), replacing the distiller's recommendation that the writer's choices be judged only against the design and the tasks entry's rules. The writer's side is held for A4b: change.write's `write-plan` writes the tasks to the same standard and its Purpose stops handing decomposition to the executor, its self-check `review-plan-fidelity` checks the same, and the sizing criterion is stated once beside `work.delegation`, which this step, change.write and change.execute's `next-tasks` cite rather than repeat (review mapping H-K6, H-K7, H-K8). Owner feedback on the plan reaches review.dispose through the routing layer, not this action. Drafted in pass 4b (distiller, S2 of change draft-review-workflow) from G1–G12; the card's six judgments (owner, 2026-10-27) kept.
**Session context.** Resume: the action runs in the planner session, which knows exactly what was written. Its review steps run in a fresh reviewer when `review.isolation` says isolate, and that reviewer is never resumed.
Changed by change `carry-v1-changes` (roadmap item K1), design D3 and D4.

## review.delivery · Review the delivery

**Workflow:**
Review

**Purpose:**
The independent review of the delivered change against the plan, read at the delivery commit: the implementation against the tasks, specs and design; the delivered documents against the plan's documentation treatment; and the evidence per done item in the intent that completion will present to the owner. Reached after the first complete delivery and after every later correction through the tasks done route, or by the owner's request. Report findings; decide nothing; acceptance is change.complete's.

**Context:**
same

**Profile:**
planner

**Isolation:**
by review.isolation

**Procedure:**
1. observe `read-delivery` · Read the delivery at its commit against the review baseline, and settle the coverage, the rigor and the scope of this review.
   - **What the command printed.** The run block (the review baseline with the delivery commit and the paths changed between them, the chain at the delivery commit, `./osgk git-changes` for the fact `git.changes`, the earlier review and disposition entries with the fact `review.coverage`, the intent's done items, and who made the tasks done commit), the open items and the facts are what this review reads first: read them in full, then whatever records each judgment needs. The Facts section gives the task counts and the next task's state as the CLI reports them (`plan.progress`). `./osgk review-baseline <change>` returns the baseline, the delivery commit and the paths changed between them, and `./osgk git-changes` the changed and untracked paths of the worktree.
   - **The approved result.** Establish from them the approved result the delivery is held to, documentation included.
   - **Coverage and rigor.** Settle coverage (first complete delivery: new; a later correction: bounded, unless the owner approved the plan it delivers as effectively new, which carries forward) and rigor, and record them as the review entry's first line; security, permission or other high-rigor factors raise rigor, not coverage. `./osgk ledger-query --kind review --of <baseline>` shows whether a review entry for the baseline exists, and `./osgk ledger-query coverage <entry>` gives the coverage the last disposition set.
   - **Scope.** Scope the review to the whole delivery at new or effectively new coverage, and to the changed surfaces and the proof that depends on them at bounded.
   - **An archived change.** When the change is archived and the open item is an execution correction after a pre-integration check stop, the scope is that correction since the recovery checkpoint only: nothing archived is reopened and acceptance is not re-asked.
   - **In the session that executed.** When this session executed the delivery under review, which `work.handed-on` allows only for a simple change, the review is not independent: say so in the entry's Isolation section (`review.isolation`, "In the same context as the work").
   - **The owner's request.** When the owner asked for a review, pass your reading of the request: `./osgk reviewer-dispatch <name> --owner-request isolated`, or `--owner-request in-context` when they asked for it in context (`review.isolation`, "When the owner asks"); write their words in the review entry's Isolation section. Without the flag the dispatch does not know of the request.
   - **One call.** Write the entry in one call, header and body: `./osgk record-header --file <ledger> --kind review --body-file -`, with the body under the template's headings on standard input (a here-document); the command refuses a body whose `##` headings are not the template's, in order, and writes nothing. The command takes the record and the change from the file. `reviewer-dispatch` writes the review lines the isolated reviewer gave, each as `<step> · pass|corrected|open`, and the header result; complete each open and corrected line (the route refuses a line still marked as incomplete). A step with no finding is one `pass` line; Limitations may be left out. Record `acceptance-invalidated`: `none`, or the accepted done item numbers the findings invalidate.
   - Ref: rules `review.rigor`, `review.gate-scope`, `review.isolation`, `sessions.planner-session`; facts `plan.progress`, `git.changes`, `review.coverage`, `review.baseline`; helpers `ledger-query`, `review-baseline`, `git-changes`
   - Produces: `change-ledger` › review
   - Blocked if: a correction classified bounded has replaced the result or its framing, since whether it is effectively new is the owner's to decide and no step here can ask
2. review `review-delivery` · The delivery carries out the plan:
   - (a) Every task is done with evidence that it was done, each incomplete task as the CLI reports it a finding.
   - (b) Every accepted requirement and scenario of the specs is implemented as its delta section asks: an added or modified requirement by the delta's text, a removed requirement gone with no code path still delivering it (matches in artifacts, documents or code that serves only the migration note or an added requirement are not evidence of it), a renamed requirement by the unchanged behaviour under its new name without requiring symbols or files renamed.
   - (c) The behaviour and tests match the design's decisions.
   - (d) The code follows the project's patterns.
   - (e) The delivery holds to the reviewed meaning, its authority and its actual prerequisites, without recurring strategy-fit checks.
   - (f) A delivery that changes an accepted requirement or scenario the design said it preserves is an open line reaching the plan.
   - (g) The project's declared pre-integration check is never run here, and no record of a run is checked.
   - (h) For an archived change's correction, the diff since the recovery checkpoint touches implementation files only, and the evidence records a passing rerun of the failing part that change.complete's record names, or says that the record named none and records the tests run instead, with no test run here.
   - (i) In that correction, an edit to the project's integration-check declaration is an open line with the exact difference, unless the owner's approval of that edit is recorded.
   - (j) Intentional omissions (no delta where the design states every contract preserved, an optional design section) are respected, not invented.
   - (k) Apply the project's testing guide to every added or changed test. Each of these is a finding, and `review.dispose` routes it to `change.execute`: a large test the delivery adds that the plan's Tests section does not name; a planned test changed after the task that committed it with no plan correction; new behaviour no test would catch if it broke, unless the delivery lists it with a sound reason. From the level Growing, also record the changed lines no test runs, or that the project does not yet measure them, as a signal and not a finding by itself; and the cost review of each test the delivery added, or that a run reported as slow, over the threshold the project's testing guide sets: what the test costs and why no cheaper test proves its claim.
   - **Follow-ups for the change.** A follow-up for the change that the delivery carries out is verified with the delivery and settled with `osgk follow-up done`, naming the change and the delivery commit. One it does not carry out stays open for the acceptance stop.
   - **A sequence item.** When the change is an item of a sequence, print `./osgk rule roadmap.relationship` (run plainly: no pipe, head, tail or redirect) before you review the delivery.
   - Of: `read-delivery`
   - Against: `change` › tasks; `change` › specs; `change` › design; `change-ledger` › evidence
   - Ref: rules `review.rigor`, `review.gate-scope`, `verification.by-risk`, `verification.testing-standard`, `evidence.reuse-truthfully`, `evidence.reuse-in-a-change`, `owner.authority`, `planning.explore-stance`, `planning.explore-in-review`; helpers `follow-up`
   - Produces: `change-ledger` › review
3. review `documents-match-plan` · The delivered documents match the plan's documentation treatment:
   - (a) The canonical owner changed as the drafted document says.
   - (b) Each affected consumer carries the treatment the plan chose for it, a thin reference with only its justified local context, a justified summary that names its source, or a required synchronized copy.
   - (c) Every planned action, owner-consumer relationship, retained local prerequisite or constraint and reasoned "none" was delivered or remains truthful.
   - (d) No omission that delivery exposed is left unplanned.
   - **The actual surfaces.** Then the smallest complete set of actual surfaces (every new or materially revised document, affected consumer, changed human or agent entry point, guide, reference, navigation surface, summary, synchronized copy and generated document) meets the documentation requirements: completeness, accuracy and currency; the reader's purpose and next action; preserved conditions and boundaries; organization and progressive disclosure; navigation and links; canonical ownership with justified local content; no unnecessary duplication; followable procedures; consistency across related documents.
   - **What is not proof.** A checked task, a present link, a named owner, a passing test or conformity with a flawed plan is not proof.
   - **What fails and what passes.** A correct link beside a duplicated procedure fails, since deleting the copy and keeping the reference with its justified local content would lose nothing the reader needs; a thin reference that drops a condition the reader must know before acting fails; a justified local summary and a required synchronized copy pass.
   - **Divergence.** Material divergence from the drafted document is recorded; after delivery the canonical document owns the result.
   - Of: `read-delivery`
   - Against: `change` › drafts; `change` › tasks; `change` › design
   - Ref: rules `review.rigor`, `review.gate-scope`, `docs.one-owner`, `docs.quality`, `verification.observable-completion`
   - Produces: `change-ledger` › review
4. review `outcome-evidenced` · The confirmed outcome is evidenced:
   - (a) Each done item in the intent has evidence, independently verified against its task's proof (every item at new or effectively new coverage; at bounded, the affected items, repeating earlier proof only where a changed surface alters the evidence or assumptions it relied on), so completion can present it, the items marked for the owner's observation named (for an agent-behaviour claim, the per-run record shows the observation ran as planned and supports its verdict, failed and invalid runs kept, a waiver recorded as waived).
   - (b) What every material task, apparatus, negative, not-applicable, inconclusive or technical-stop result means for the outcome is explained.
   - (c) The delivery and the combined effect of its corrections serve the objective and the approved plan, each material difference classed as overbuild, a plan defect, a sequence defect, necessary complexity or a proposed separate outcome, and added features, responsibilities, dependencies or lasting complexity the plan did not justify are findings.
   - (d) The evidence per claim is read against the claim, external basis apart from local proof, and what it shows (supported within tested conditions, contradicted, inconclusive or superseded) is recorded apart from implementation correctness, never promoted into value proof or a next action.
   - (e) Where the user's burden is material, the recorded check that starts where the real user starts is verified, work shifted to the user is a finding and tests of parts do not prove the whole.
   - (f) A successor that relied on finite recovery stayed inside its envelope.
   - (g) A discovery that needed a plan, scope or authority change followed its route.
   - (h) For a sequence item, whether delivery changed the sequence (priority, order, dependency, boundary or objective) is recorded.
   - (i) Passing tests or ticked tasks justify no lasting complexity.
   - **An experiment.** When the evidence holds an experiment, print `./osgk rule evidence.experiments` (run plainly: no pipe, head, tail or redirect) before you judge this line.
   - Of: `read-delivery`
   - Against: `idea` › intent; `change-ledger` › evidence; `change` › tasks; `change` › design; `idea` › sequence
   - Ref: rules `review.rigor`, `review.gate-scope`, `planning.outcome-fidelity`, `planning.fidelity-in-delivery`, `planning.minimum-sufficiency`, `planning.sufficiency-after-approval`, `verification.observable-completion`, `evidence.validate-relative-to-claim`, `evidence.skipped-checks`, `evidence.least-elaborate-method`, `evidence.proof-work`, `recovery.bounded`, `planning.explore-stance`, `planning.explore-in-review`, `sessions.context`
   - Produces: `change-ledger` › review

**Records:**
- `change-ledger` › review — `read-delivery`, `review-delivery`, `documents-match-plan`, `outcome-evidenced`

**Routes:**
- **delivery passed** → change.complete
  - Kind: next
  - Decided by:
    - `review-delivery`
    - `documents-match-plan`
    - `outcome-evidenced`
  - Information:
    - passes `change-ledger`: the review entry's evidence per done item, for the acceptance ask
    - passes `idea`: intent, for the done items

**Notes:**
**Original and placement.** The text of this action before roadmap item M3 is `reference/framework-before-m3.md`, section `## review.delivery`. `trace/table/actions.md`, section `## review.delivery`, says where each of its sentences is now.
The action leaves only by delivery passed, the default findings route or the default blocked route. No owner stop: acceptance is change.complete's one ask, reading the evidence this review recorded by the entry numbers the `outcome-evidenced` line names in `of`; what the owner says there is feedback, written as open lines and routed by review.dispose. Every finding here is prior (the delivery is not this action's Record), so an open line takes the findings route to review.dispose: rework for the delivery, correct plan or earlier for what the delivery revealed. Delivery passed is taken only when every line is pass or corrected, so nothing blocks acceptance (no open finding, required correction, unresolved evidence that may invalidate the plan, unbounded return or stale affected claim), the evidence shows the confirmed outcome achieved and no system-owned work was shifted to the user; for an archived change's correction the passing review is what lets completion resume. The route refuses an entry whose `reviewed commit:` is not the delivery commit. With `Isolation: by review.isolation` the three review steps run as one batch through review.worker when the rule says isolate (the first complete delivery above Verification rigor, an owner-approved effectively new plan's first delivery, or the owner's request); corrections are reviewed in context. The command observes `plan.progress` through `openspec-apply-instructions` and reads the archive rehearsal's result; the tasks done route records the tests run before its commit and no pre-integration check. The kit's one delivery check is three review steps here (departure D1 of the review mapping): the implementation, the documentation family and the outcome, each with its own line and `Against` set; `read-delivery` and `review-delivery` keep the labels the frame ledger cites. Drafted in pass 4b (distiller, S2 of change draft-review-workflow) from G13–G20.
**Session context.** Resume: the action runs in the planner session, which holds the plan that the delivery is judged against. It never runs in a separate executor's session. When the planner's session executed a simple change itself (`work.handed-on`), the route `tasks done` continues there, and the review entry says that the review was not independent. Its review steps run in a fresh reviewer when `review.isolation` says isolate.
Changed by change `carry-v1-changes` (roadmap item K1), design D3 and D4.

## review.worker · Review in isolation

**Workflow:**
Review

**Purpose:**
The one isolated reviewer: review one product in a fresh read-only session against the references and criteria the calling action's review steps pass, at the recorded rigor, and return findings as drafts for that action's review entry. Report; decide nothing; never talk to the owner. One generic worker: the per-subject differences live in the calling steps' criteria.

**Context:**
fresh

**Profile:**
reviewer

**Procedure:**
1. observe `read-product` · Read the packet, then the named product, the references and the diff from the baseline at the checkpoint itself: the artifacts, the evidence, the accepted specs. Check the plan or the delivery against the idea's intent (the packet's part 3) as well as the design.
   - **Nothing else.** Nothing else arrives and nothing else is read: no summary, claim map, risk list, evidence index, conversation or return format from the calling session; the reviewer has no git access beyond the checkout it reads.
   - **An incomplete packet.** A packet that lacks the product, a reference or the criteria is returned unreviewed, as a failed result the dispatch handles.
   - Ref: helpers `reviewer-dispatch`
2. judge `inspect-and-challenge` · Judge each criterion as a claim with evidence: inspect the scoped product and its primary evidence; verify that the claimed result actually occurred; challenge assumptions, alternatives, risks and affected claims, and at Deep or Adversarial rigor apply the explore stance read-only to look for the counterexample.
   - **What to return.** Return only material findings and limitations, each as a numbered line for the calling action's review entry with its source, the target and checkpoint, the claim, the affected surface, the evidence, the confidence or limitation and the smallest remedy, and the limitations of the review (what was not checked and why).
   - **Nothing more.** Disposition, authorize, route, mutate, write records, stage and checkpoint nothing.
   - Ref: rules `review.rigor`, `review.gate-scope`, `evidence.validate-relative-to-claim`, `evidence.skipped-checks`, `planning.explore-stance`, `planning.explore-in-review`; steps `read-product`
   - Produces: `change-ledger` › review

**Records:**

**Routes:**
- **return** → caller
  - Kind: return
  - Decided by:
    - `inspect-and-challenge`
  - Information:
    - drafts `change-ledger`: review entry lines for the calling action's review steps, one numbered line per step and per finding; the worker writes nothing in the repository and returns one result within the dispatch's ceiling, and the session then ends

**Notes:**
**Original and placement.** The text of this action before roadmap item M3 is `reference/framework-before-m3.md`, section `## review.worker`. `trace/table/actions.md`, section `## review.worker`, says where each of its sentences is now.
A packet that lacks the product, a reference or the criteria is not reviewed: the worker returns no result and the dispatch handles the failure by its mode (`reviewer-dispatch`), since a worker has only its return route (departure D8). Invoked by the tool: review.planning and review.delivery carry `Isolation: by review.isolation`, and their review steps run here when rule review.isolation says isolate (the first plan review and the first delivery review above Verification rigor, an owner-approved effectively new plan and that plan's first delivery review, or the owner's request). `reviewer-dispatch` composes the packet from the calling action's review steps as defined (each criteria sentence and its `Against` entries), the coverage and rigor from the review entry's first line and any owner feedback verbatim; starts the contained session, waits within the ceiling, collects one result, post-checks the repository and ends the session; a result with format problems goes to the calling action's usable-or-unusable decision; no retry beyond the command's one corrected retry, no follow-up, no substitution. At most one isolated review per target and baseline; one dispatch serves all of the calling action's review steps; a finding starts no reviewer. The review entry it drafts for is the change ledger's in both gate actions (review.planning reads the planning chain too). `review.worker` is in the command's list of actions so that its card renders and its route is checked, but no command runs in the reviewer session, which has no shell: the card is the packet's first part, and `reviewer-dispatch` takes the return route on the worker's behalf when it collects the result. `osgk review.worker` run by hand refuses `reviewer-only (stop)` and names `reviewer-dispatch`. An incomplete packet cannot be sent: the helper refuses to start without each part (C4 design D7). Drafted in pass 4b (distiller, S2 of change draft-review-workflow) from G21–G24; the card kept, with `read-product`'s "nothing else arrives" and the return's "one result, then the session ends" from the kit's rows.
**Session context.** Always fresh, and never resumed or branched: the review must be independent of every earlier conversation, the presiding agent's and an earlier reviewer's alike. A later round that is isolated gets a new reviewer.

## review.dispose · Dispose of findings

**Workflow:**
Review

**Purpose:**
The one disposer: receive the open findings of any action (by its findings route), owner feedback (already written as open lines) and every blocker (by the blocked route); verify each against the whole change; accept, narrow or reject it; set its class, the layer it reaches and the correction's coverage in this action's own disposition entry; and take one route, to the earliest action any accepted line reaches. No owner stop on a finding's disposition: the owner approved before the write, and a substance correction is approved again in the proposing action. The round limit is the one stop (`review.correction-routing`).

**Context:**
same

**Profile:**
planner

**Procedure:**
1. observe `read-open-items` · Read every open line addressed here, with the records it concerns.
   - **What to read.** Read the open lines addressed here with their source kept apart (a review step's finding; owner feedback written as a line; a blocker, including an execution blocker that says the plan cannot be followed or that names a new follow-up for the change; an open follow-up for the target, with its id and its analysis note) and the records they concern: the intent and its done items, the research, the approvals in the entry headers, the proposal and design, the plan, the evidence, the review entries of this and earlier rounds and the earlier disposition entries (retained findings, the resolutions the addressed actions recorded, applied or overtaken, coverage, the round the route wrote). The open-items block of this card holds the open lines (`ledger.open-items`), and `./osgk ledger-query` finds the earlier entries.
   - **Before anything is decided.** Every open line of the run is read before anything is decided.
   - Ref: rules `review.rigor`, `review.gate-scope`; facts `ledger.open-items`; helpers `ledger-query`
2. judge `verify-each-finding` · Verify each line against the whole change, then accept, narrow or reject it.
   - **For each line.** For each line, in order: state the concern, request or alternative; verify its claim against the records; recover the settled decisions and protected meaning it may affect and the evidence, rationale, assumptions, constraints and rejected paths behind them; inspect the current implementation and primary evidence when they bear on it; state exactly what the response would change and every requirement, behaviour, architecture, documentation, dependency, operation, security, permission, migration, recovery, validation, evidence, acceptance, sequence and risk directly affected.
   - **Proof is not narrowed.** A disposition may add proof but may not remove or weaken a proof input the reviewed plan names; removing one needs the owner's words, recorded in the disposition. Replacing a wrong proof item with one that proves the same claim is not a removal: the line's Disposition names it as `` Replaced proof: `old` → `new` ``, the new item not already one of that task's proof items.
   - **Accept, narrow or reject.** Then accept, narrow or reject it with the reason, and record it on the disposition entry: a finding is accepted only for a concrete current consequence (a claim, safety, permission, correctness, recovery or terminal-evidence consequence that makes deferral unacceptable), technical usefulness alone making nothing a prerequisite; a separate valuable outcome is rejected here with its reason and noted as a follow-up for a new or an existing idea (preamble `follow-ups`); optional assurance and a non-useful opportunity are rejected with the reason; owner feedback is accepted or narrowed, never rejected; ambiguous input is clarified by the action that owns it, not guessed.
   - **A safety blocker.** A blocker that claims a safety, privacy, containment or permission problem is first verified as real; a real one is corrected within protected meaning where a safe correction exists, and otherwise goes to the owner at once, through the earliest action whose stop can ask it, without spending correction rounds.
   - **Overtaken.** When a line nothing in the plan or delivery needs any more (the upstream revision already made it moot) it is rejected as overtaken, with the reason.
   - **A contradiction.** An unresolved contradiction between authoritative owners prevents any pass.
   - **A follow-up for the target.** A follow-up for the target is verified as a finding is, and its analysis note is a claim to check, not a result. One that changes the plan is accepted or narrowed, and its correction is routed before execution resumes; the action that makes the correction runs `osgk follow-up done`. One that concerns only the delivery needs no correction here: it stays open for `review.delivery`, and execution resumes by the resume route. One that is wrong or no longer needed is rejected with the reason, and it stays open until the owner drops it.
   - **One call.** Write the entry in one call, header and body: `./osgk record-header --file <ledger> --kind "review disposition" --body-file -`, with the body under the template's headings on standard input (a here-document); the command refuses a body whose `##` headings are not the template's, in order, and writes nothing. The command writes `of` from the `of:` line of each section under Lines; an Owner direction is written into design.md's Execution direction by `change.write`, not by you.
   - Ref: rules `review.correction-routing`, `review.rigor`, `review.gate-scope`, `planning.protected-meaning`, `planning.unique-meaning`, `planning.minimum-sufficiency`, `planning.sufficiency-after-approval`, `planning.change-boundaries`, `evidence.validate-relative-to-claim`, `evidence.skipped-checks`, `evidence.reuse-truthfully`, `evidence.reuse-in-a-change`, `owner.authority`, `sessions.owner-questions`
   - Produces: `change-ledger` › review disposition; `idea-ledger` › review disposition
3. judge `correction-reach` · How far back does each accepted line reach?
   - **The layer.** The earliest layer whose result it changes: objective, research, sequence, meaning, plan, delivery; or none, when every line was rejected or overtaken.
   - **The class.** Class: fidelity (the artifact differs from what was approved; rewritten under the existing approval) or substance (the approved content is wrong; developed and approved again).
   - **What reaches what.** Ordinary implementation detail the plan already allows is execution's and reaches no plan; a correction within the plan's meaning (tasks, setup, a test method proving the same obligation, ordering, retry or time limits inside the envelope) reaches the plan and routes without the owner; a change to protected meaning reaches the meaning, where the proposing action asks.
   - **Coverage.** Coverage: bounded, or effectively new when the correction replaces the result or its framing, proposed here with its reason and taking effect only on the owner's yes at the proposing action, whose yes also covers the fresh planner and the isolated review that follows; a delivery is never effectively new on its own.
   - **The surface and the authority.** Produce the exact affected-surface set and the authority each correction rests on; the delivery route needs the plan it corrects to have passed review with `execution-approved: yes`, and without that the correction reaches the plan. `./osgk ledger-query execution-approval` gives the recorded execution approval of the plan a correction corrects.
   - **One route.** Every line is disposed before one route is taken, to the earliest action any accepted line reaches; the other lines wait in their committed entries and reach their actions through the ordinary routes, each addressed action recording the resolution, applied or overtaken with the reason, so a stale correction is never applied.
   - **What the owner must decide.** An owner decision, permission or direction a line or blocker needs goes, like any accepted item, to the earliest action whose stop can ask it, and that stop asks it even when its approval is otherwise unchanged; a line reaching the sequence that idea.propose-sequence resolves as a single change is resolved in the sequencing decision entry its single change route writes, since no review step runs on that path.
   - **Another target.** Another target: an overlap or duplicate needs merging, splitting or a boundary correction in another idea or change; fix this change's own side here, and note what the other target needs as a follow-up for it; the other target changes only through its own action.
   - **The sequence impact.** For every accepted line that could change the plan's or the sequence's meaning, classify the sequence impact too.
   - **The round.** When the route refuses at the round limit (`review.correction-routing`), stop for the owner with what is still blocking, the corrections tried with their evidence, the options and a recommendation. `./osgk ledger-query rounds` shows the round the next disposition would get, so ask at this stop without taking the route first.
   - **Completing past a line.** A line the owner decides to complete past at this stop is recorded on the disposition entry as waived, with the owner's exact words, the risk stated before the answer and the known limitation, never as passed; the review entry's finding and any unresolved outcome stay unchanged, the waiver clears no other guard, and change.complete conveys the finding and the waiver unchanged at its acceptance stop.
   - **A blocker of change.complete.** A blocker of change.complete whose only need is the owner's decision (an exact waiver of a failed pre-integration check, a resolution of a default-branch conflict that leaves accepted meaning unchanged, a project-configuration fault) reaches no earlier layer: it returns by `resume` to change.complete, whose acceptance stop asks it. Resume's target then is change.complete, as the action that raised the blocker.
   - **Before a launch.** Before you start a session for a correction, print `./osgk rule sessions.launches sessions.waiting sessions.route-kinds` (run plainly: no pipe, head, tail or redirect).
   - **A sequence item.** When the change is an item of a sequence, print `./osgk rule roadmap.relationship` (run plainly: no pipe, head, tail or redirect) before you classify the sequence impact.
   - **A delivery wording fix.** A correction that stays within the delivery and changes no protected meaning, such as a wording change the owner asks for, is made here, with no hand-over, whatever its class: `rework --where here`.
   - Options: objective / research / sequence / meaning / plan / delivery / none
   - Ref: rules `review.correction-routing`, `review.isolation`, `review.rigor`, `review.gate-scope`, `recovery.bounded`, `owner.continue-or-stop`, `owner.authority`, `sessions.context`, `sessions.planner-session`; facts `review.round-count`, `review.execution-approval`; helpers `ledger-query`
   - Stop: only if the route refuses at the round limit
   - Ask: choose: continue with another correction round, or decide the open lines yourself; what is still blocking, the corrections tried with their evidence, the options and a recommendation are presented
   - Produces: `change-ledger` › review disposition; `idea-ledger` › review disposition

**Records:**
- `change-ledger` › review disposition — `verify-each-finding`, `correction-reach` · when: the lines were raised against the change
- `idea-ledger` › review disposition — `verify-each-finding`, `correction-reach` · when: the lines were raised against the idea

**Routes:**
- **revise objective** → idea.intent
  - Kind: re-route
  - Decided by:
    - `correction-reach` → objective
  - Command: `execution-stop`
  - Information:
    - sets `idea-ledger`: review disposition: reach = objective, coverage = bounded or effectively new as proposed
    - sets `change-ledger`: review disposition: reach = objective, coverage = bounded or effectively new as proposed
- **more research** → idea.research
  - Kind: re-route
  - Decided by:
    - `correction-reach` → research
  - Command: `execution-stop`
  - Information:
    - sets `idea-ledger`: review disposition: reach = research, coverage = bounded
    - sets `change-ledger`: review disposition: reach = research, coverage = bounded
    - passes `research`: plan, with the open questions
- **revise sequence** → idea.propose-sequence
  - Kind: re-route
  - Decided by:
    - `correction-reach` → sequence
  - Command: `execution-stop`
  - Information:
    - sets `idea-ledger`: review disposition: reach = sequence, coverage = bounded or effectively new as proposed
    - sets `change-ledger`: review disposition: reach = sequence, coverage = bounded or effectively new as proposed
- **revise meaning** → change.propose
  - Kind: re-route
  - Decided by:
    - `correction-reach` → meaning
  - Command: `execution-stop`
  - Information:
    - sets `idea-ledger`: review disposition: reach = meaning, coverage = bounded or effectively new as proposed
    - sets `change-ledger`: review disposition: reach = meaning, coverage = bounded or effectively new as proposed
- **correct plan** → change.write
  - Kind: re-route
  - Decided by:
    - `correction-reach` → plan
  - Command: `execution-stop`
  - Information:
    - sets `change-ledger`: review disposition: reach = plan, coverage = bounded
- **rework** → change.execute
  - Kind: re-route
  - Decided by:
    - `correction-reach` → delivery
  - Information:
    - sets `change-ledger`: review disposition: reach = delivery, coverage = bounded
- **resume** → the raising action
  - Kind: re-route
  - Decided by:
    - `correction-reach` → none
  - Information:
    - sets `change-ledger`: review disposition: reach = none
    - sets `idea-ledger`: review disposition: reach = none

**Notes:**
**Original and placement.** The text of this action before roadmap item M3 is `reference/framework-before-m3.md`, section `## review.dispose`. `trace/table/actions.md`, section `## review.dispose`, says where each of its sentences is now.
The target action's command pastes the accepted lines as open items addressed to it; the action runs its whole procedure from the first step, each step confirming the records the items do not touch and remaking the ones they do (preamble `open-items`). The routes to the plan and earlier carry `execution-stop`, which stops a live execution and closes its worker sessions before the target action runs. The disposition is this action's own entry in the ledger of the layer the lines were raised against (the change ledger for a line raised against the change, the idea ledger for a line raised against the idea); the review entry it disposes is never edited, and the action a line is addressed to records the resolution in its own review entry. Resume goes to the action that raised the lines (review.planning, review.delivery or a producing action's self-check, or change.complete for an owner question its blocker raised), which runs again, records each rejected or overtaken line's resolution and takes its ordinary route; it is a re-route whose target is named by the lines' source, since the raising action varies. Rework needs the plan it corrects to have passed review with `execution-approved: yes`; the delivery then returns to review.delivery in context. The effectively-new question is asked by the proposing action's stop, which the correction route's coverage and reason prepare (for-owner Q2). This action carries no review step of its own: its output is dispositions, not protected content. Drafted in pass 4b (distiller, S2 of change draft-review-workflow) from G25–G31; departures D4 (the `resume` route and the `none` reach), D6 and D7 in `history/adopted-drafts/review.mapping.md`.
**Session context.** Resume: findings and blockers are disposed in the planner session, in planning context, whichever session raised them. When no planner session is open, a fresh one reads the records.

# Rules

## routing.owner-messages · Owner messages

**Status:**
draft

**Applies:**
always

**Summary:**
Read each owner message once for what it asks: an answer, a question, feedback, or a new request or switch. When it asks for work outside what this session is doing, find the target that work belongs to and ask before you switch.

**Statement:**
**Classify once.** Read every owner message once, in its conversation and against the session label. It is one or more of: an answer to a pending stop or question; a question or discussion; feedback on drafted or approved work; a new request, or a switch of target or mode. Keep every part of a mixed message: a question that also asks for work is not only a question.

**Answers.** An answer continues the current action at the step that asked. Use a clear answer without asking again, and ask only what is still missing when it is unclear.

**Questions.** A question or discussion about the current work is answered in the current action, under its mode and label. It records nothing and changes neither. A standalone question outside any work is READ-ONLY.

**Feedback.** Feedback on drafted or approved work goes to `routing.feedback`.

**New requests and switches.** Before any work on a new request, or on a switch of target or mode, find the target it belongs to (`routing.target`) and the action to enter (`routing.entry-action`), and get the switch approved as `routing.focus` requires. Never carry it out in place under the current label.

**Unclear intent.** When the mode, the target or the action a message intends is unclear or only implied, ask one direct question that names the missing decision, in ordinary language, and start nothing that depends on the answer. Inspection needed to resolve it may continue.

**Stops and restrictions.** A stop, hold, restriction or revocation applies at once, for the session, and needs no record. A direction that applies at a later point of the work is recorded in the entry that the step at that point reads (preamble `record-header`).

**Every message.** Every owner message gets this reading, including an answer to an action's own question and steering in the middle of work. Do it yourself: nothing else classifies the message for you.

**No authority from the kind of message.** A question, feedback, a fact, a formatting request or an answer inside an action changes no mode or target and grants no permission (`owner.authority`).

**Kit source:**
What carries the rule: this rule reads and writes through command `session-label`; its writes are the record template's and the route's.
`.openspec-kit/templates/agents-block.md#OpenSpec Governance Kit`
`.openspec-kit/config/agent-actions/governance/procedures/continue-or-modify-frame.md`
`openspec/specs/governed-work/spec.md` (the owner-input requirements)
The adopted Statement of `framework.md`, kept in "Classify once", "Answers", "Questions", "Feedback" and "New requests and switches". Held rows: `history/adopted-drafts/routing.mapping.md`.
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `routing.owner-messages`.

## routing.working-mode · Working mode

**Status:**
draft

**Applies:**
always

**Summary:**
Do project-changing work in GOVERNED unless the owner knowingly chose DIRECT; use an established capability in OPERATE only for its accepted purpose; keep standalone questions and inspection READ-ONLY. Stay within what the mode allows, answer a question about work under way in that work's mode, and never infer DIRECT from urgency or small size.

**Statement:**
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

**Kit source:**
What carries the rule: this rule reads and writes through command `session-label`.
`.openspec-kit/templates/agents-block.md#Working mode`
`.openspec-kit/templates/agents-block.md#Working mode guidance`
`.openspec-kit/templates/agents-block.md#OPERATE working mode`
`.openspec-kit/templates/agents-block.md#DIRECT working mode`
`.openspec-kit/templates/agents-block.md#READ-ONLY working mode`
The adopted Statement of `framework.md`, kept in "Recommend GOVERNED" and "DIRECT". Held rows: `history/adopted-drafts/routing.mapping.md`.
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `routing.working-mode`.

## routing.target · Target

**Status:**
draft

**Applies:**
always

**Summary:**
Work on the target the owner means, and say which it is. Take it from the owner's direction, never from the branch, and look for an existing target before you create one.

**Statement:**
**From the owner's direction.** Identify the target, its kind and the repository it belongs to from the owner's direction. Branch and repository state can help read a reference such as "the current change"; they never establish intent or permission.

**Target kinds.** A target is an idea or a change, new or existing, and each action works on exactly one. A change belongs to one idea, as its single change or as one item of its sequence.

**Resolving a reference.** Use a named target. Otherwise take it from the conversation, or from the repository when only one candidate exists (`active-changes`). When it is still ambiguous, ask: list the few most recently changed candidates, each with its name, its status and when it last changed, and recommend one. Always say which target is being used and how to choose another.

**Evidence on demand.** Read the project inventory and the ideas' summaries (facts `project.inventory`, `idea.summary`) when evidence is needed to identify a target or tell candidates apart, not for every message. Facts are evidence, never permission.

**Existing target first.** When the intent matches or closely relates to an existing idea or change, suggest working on that target and the route to it, and never write a competing one. When a request touches several ideas at once, follow `routing.primary-idea-first`.

**Overlapping targets.** When the target overlaps another active idea or change, in outcome, the files it writes, decisions, proof or dependencies, say so before entering. The owner sequences, combines or separates them (`planning.unique-meaning`), and what belongs to the other target is a follow-up.

**Before creating a target.** Before you create anything for a new idea or change, check afresh, without writing, that no target already has its name (helper `target-creation-check`). An exact collision, active or archived, stops creation until the owner decides to reuse or rename. A related target with a different name is reported for the owner's judgment. A clear result grants nothing else.

**The repository.** Decide which repository owns the target before naming a path or writing: the project's own, or the Governance Kit's for the kit's own behaviour. When ownership or the kit repository's identity cannot be resolved, stop, give the owner the item with sensitive detail removed to take there by hand, and do not record it in this repository instead. A target found in the wrong repository is moved, with an approval for the move, never copied.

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
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `routing.target`.

## routing.entry-action · Entry action

**Status:**
draft

**Applies:**
always

**Summary:**
On the owner's direction, enter the action furthest along the target's workflow that its records admit now, and say which it is before you start. Do not start work from repository state or your own choice, and do not restart an action because its name was recorded at entry.

**Statement:**
**Latest admitted action.** Enter the latest admitted action of the target's workflow: the action furthest along the workflow that the target's records allow to start now, not the action run most recently. Enter another admitted action only when the owner asks. When several items of a sequence are admitted, offer the earliest and let the owner pick another. A closed idea admits nothing: new work is a new idea, and an idea that became a change is routed as that change.

**The table.** Run `./osgk help` for the table of owner intent and entry action, with each action marked built or not built.

**Say it before starting.** State the action about to be entered and its scope, and wait for the owner, unless their request named that action and target.

**Entry is not progress.** The action a session entered by is where it started, not where the work is. Continuing work resumes the current step, and a route moves the work to its next action without new owner direction and without confirming anything again.

**Unclear position.** When the current position is unclear, rebuild it from the target's records, the predecessor's result and the owner's current direction, never from the entry alone. Stop the affected work if it cannot be resolved safely.

**The action checks admission.** Choosing an action admits nothing and authorizes no effect: the action command checks admission from the records, and the action keeps its own prerequisites, approvals and stops. There is no entry without an action: standalone discussion is READ-ONLY. A request for an action the records do not admit goes to the action they do admit (incomplete planning to its planning action, unfinished execution to `change.execute`, a completed delivery to `review.delivery`), and creates no competing state.

**Not owner entries.** `review.dispose`, the three workers (`research.execute`, `execute.worker`, `review.worker`) and a correction's re-entry of `change.write` are reached only by a route. An owner request to correct written work is feedback (`routing.feedback`).

**Owner-requested review.** The owner may ask for a review of an eligible sequence, complete plan or completed delivery at any time. It runs the same review action under the same rules, and the request grants authority to review only.

**Direction that is also an approval.** An owner direction that names an action is also the answer to the stop that guards it when it covers exactly what that stop presents (`owner.authority`, "In the record"). Asking to execute a reviewed plan that is held as "plan only" is the owner's word to start it: `review.planning` is entered again and records the owner's words. When the plan is unchanged since it passed, repeat no check: the recorded results of the review steps stand.

**Separate requests.** A separately requested strategy correction or independent outcome enters its own target. It is never forced into the current one, and the current target's plan is corrected only for what the request actually changes in it.

**Nothing starts itself.** Feedback grants no correction authority, and repository state alone never starts work. An action is never entered because the agent selected it.

**Kit source:**
What carries the rule: this rule reads and writes through command `session-label` and command `admission`.
`.openspec-kit/templates/agents-block.md#Authorized entry`
`.openspec-kit/templates/agents-block.md#Entry routes`
`.openspec-kit/standards/review-and-response.md#Enter the owning review`
`.openspec-kit/templates/agents-block.md#GOVERNED working mode`
`docs/routing-table-draft.md` (the owner's entry list of 2026-10-21 and 2026-10-22: the latest admitted action, the earliest admitted item, closed ideas, and confirmation before work; its admission evidence is the helper `admission`'s, not this rule's)
The adopted Statement of `framework.md`, kept in "Latest admitted action" and "Nothing starts itself". Held rows: `history/adopted-drafts/routing.mapping.md`.
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `routing.entry-action`.

## routing.feedback · Owner feedback

**Status:**
draft

**Applies:**
always

**Summary:**
Record the owner's feedback on drafted or approved work in their own words, as an open line for `review.dispose` to decide. Do not apply feedback as an instruction: it grants no authority to correct anything.

**Statement:**
**An open line.** Owner feedback on drafted or approved work (an intent, research, a sequence, a plan, a delivery) is written as an open line of a review entry in the target's ledger, in the owner's words and marked as the owner's, apart from the review's own findings. It is routed to `review.dispose`, which verifies it against the whole target and accepts or narrows it. A request for a simple explanation is a question, not feedback.

**No authority.** Feedback grants no authority to correct anything. `review.dispose` decides any correction and routes it to the action whose work it changes (`review.correction-routing`). The action that receives a question or feedback never applies it as it stands.

**During execution.** Owner input during unfinished execution is kept the same way: `review.dispose` decides what the input touches, and execution continues with what it does not touch. Input that would change the plan reaches `change.write` only by the **correct plan** route of `review.dispose`.

**A specific revision.** An owner request for a specific revision of written work ("the design now uses X") is feedback: it is written as the open line, with the revision as its requested remedy.

**Another target.** Feedback about a target other than the one being worked on is noted as a follow-up for that target, and the owner is told. Only a request to work on that target now is a switch (`routing.owner-messages`, "New requests and switches").

**Reopening a decision.** Reopen a recorded decision only when its evidence or its recorded trigger changes, never because time has passed. Reopen it as owner feedback, or as a finding against the entry that holds it.

**Kit source:**
What carries the rule: this rule's writes are the record template's and the route's.
`.openspec-kit/standards/review-and-response.md#Enter the owning review`
`openspec/specs/governed-work/spec.md#Requirement: Reviewed-target input enters Stage 2 while explanations may stay read-only`
`openspec/specs/change-execution/spec.md#Requirement: Unfinished-delivery feedback is preserved and routed by its effect`
New item: the `feedback.routing` that `framework.md`'s `routing.owner-messages` and `review.dispose` name. Held rows: `history/adopted-drafts/routing.mapping.md`.
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `routing.feedback`.

## routing.primary-idea-first · Primary idea first

**Status:**
draft

**Applies:**
always

**Summary:**
When a request touches several ideas, work it in one idea, name that idea, and note what the request means for each other idea as a follow-up for it. Never write into several ideas from one action.

**Statement:**
**Reading related ideas.** Read every idea's summary and each sequence's item status (facts `idea.summary`, `sequence.item-status`) and the active changes (helper `active-changes`). Open in full only what plausibly overlaps, and leave the rest unread and unchanged. Judge each as overlapping, related but separate, or unrelated. Record the candidates compared and the reason for each judgment in the Self-check section of the entry the action writes, or in the action's review entry where it writes one, and nowhere else.

**Primary idea first.** When a request touches several ideas, pick the primary: for a merge, the idea that keeps the content; for anything that creates a new idea, the new one. Say which it is and why, and enter its ordinary action. Never write into several ideas from one action.

**The other sides.** Each other side is a follow-up for the idea it affects: what that idea gains, loses or is closed for, with the evidence (preamble `follow-ups`). The affected idea's own action verifies and settles it under its own approval.

**Using another idea's substance.** Content taken from another idea is named in the approval of the action that takes it. The idea it came from never stays as it was: a follow-up addressed to it says what was taken, and that idea is rewritten to what remains or closed with a trace (`routing.close-with-a-trace`). Evidence is reused by link, not copied.

**Unclear primary.** When more than one idea could own the request, or the overlap is unclear or split between ideas, stop for the owner with the candidates compared, the reasons and one recommendation, and write nothing.

**Outside a sequence.** Work that an existing sequence covers, or that contributes to its objective, is entered as that sequence's item. It is treated as standalone only on the owner's explicit decision, made after they have seen the relationship, order, dependencies, overlap and risks, and recorded in the change's origin entry; it changes nothing else.

**Kit source:**
What carries the rule: this rule's writes are the record template's and the route's.
Owner revision, 2026-11-15 (confirmed meaning, outcome 5: no separate related-ideas action). It departs from the published roadmap text of A6a ("one small planner action"); the mapping records the departure.
`.openspec-kit/standards/improvement-proposals.md#Inspect relevant proposals and roadmaps`
`.openspec-kit/standards/improvement-proposals.md#Disposition packets used in planning`
`.agents/skills/osgk-change-initiate/SKILL.md#Qualify the roadmap relationship`
Held rows: `history/adopted-drafts/routing.mapping.md`.
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `routing.primary-idea-first`.

## routing.close-with-a-trace · Closing an idea: close with a trace

**Status:**
draft

**Applies:**
fetched

**Summary:**
Close an idea only when its trace table shows where every part of it now lives, or that the owner approved dropping it. Do not let content disappear because its idea was absorbed, withdrawn or superseded.

**Statement:**
**What closing is.** An idea is closed by a disposition entry in its ledger: absorbed (another idea or a change deliberately took its content), withdrawn (the owner dropped it), or superseded (other work covered its content or made it no longer matter). The idea's own action writes it when the owner chooses **withdraw** or **route elsewhere** at its approval stop. These two options are called the escapes. A `became` disposition, written when the idea became a change, closes it too, except to that change's own correction: `review.dispose`'s revise objective sends the change back to the idea, and `idea.intent` runs on it again in the same planner session.

**Primary first, then close.** The trace table can be filled only after the target that takes the content has committed it. So the content moves first, in the primary idea's own action, and the closing comes to this idea as a follow-up for it. A **route elsewhere** taken before the content has moved writes no disposition.

**The trace table.** Closing needs the trace table of the disposition template, filled: one row for every part the idea has, and against each row where the part now lives, as a target and a commit, or `dropped: "<the owner's words>"`.

**Empty cells.** Any empty cell keeps the idea open: the closing route is not taken. "Dropped, owner approved" is written only for a part the owner approved dropping at this stop, where the whole table is shown.

**Fully used.** An idea whose whole content another target took is closed this way, as absorbed. An idea used in part stays open and is rewritten to what remains.

**At the approval stop.** If the objective, once discussed, overlaps substantially with an existing idea or target, the owner may route the idea there instead; nothing is written here, and the existing target takes the substance through its own governed update. At `change.propose` the owner may also withdraw the idea because the objective or its solutions are unwise or unjustified. For an idea that already has committed records, the two escapes close it: route elsewhere, when another idea takes or replaces its content, and withdraw. Either needs the trace table, shown at the stop with every cell filled, and every open follow-up for the idea settled. A route elsewhere taken before the other target has the content writes no disposition: the closing comes back as a follow-up for this idea.

**Overlap with an item of another idea's sequence.** When the overlap is with an item of another idea's sequence, present it for the owner's disposition. Withdraw this idea, because the work is already sequenced there: the idea is dropped and nothing is recorded. Or split the work between them: the owner approves here the planning operations that achieve the split. A split is carried as `routing.primary-idea-first` says: each side is a follow-up for the idea it affects. At `change.propose`, for an overlap with an item of another idea's sequence, the dispositions are a split, so that both are updated, or withdrawal of the sequenced idea as superseded by standalone ideas or changes. How a disposition reaches the other work, and every other overlap scenario, are the routing layer's.

**Kit source:**
Owner revision, 2026-11-15 (confirmed meaning, outcome 5, *close with a trace*); "Primary first, then close" and "Other open items" as the owner changed them on 2026-11-16 after Change Review round 3 (the change's design D10, item 4); `evidence/2026-11-15-simplest-design-review.md` Q2 ("Content-trace rule, made checkable"). The meanings of absorbed, withdrawn and superseded are the owner's answer to for-owner Q4 after Change Review round 4 (design D11). `templates/idea/intent.md`, `templates/idea/sequence.md` and the research report entry give the rows: every heading of the two templates except the sequence's "Owner approval". Cited by `idea.intent` (`approve-and-pursue-now`) and, by held item H-R6, `change.propose` (`approve-meaning`). The template block is held item H-R5 of the mapping. Item A4 of `docs/cutover-adapter.md` describes the route elsewhere path ("Primary first, then close"). Held rows: `history/adopted-drafts/routing.mapping.md`.
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `routing.close-with-a-trace`.
Made `fetched` by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20): the steps that cited it name the situation and the command.
## routing.follow-up-outcomes · Settling follow-ups

**Status:**
draft

**Applies:**
pasted

**Summary:**
At a stop, list the unconfirmed follow-ups this target raised and ask the owner one question about them all; ask about each only once. Close no change or idea while one of its follow-ups is unsettled.

**Statement:**
**Proposed ideas.** A proposed idea is an open follow-up whose primary target is a new idea not yet created (`osgk follow-up list --new-idea`). Bring one forward only when it aligns with the work, and only where an action already compares the work with related targets. Do not list or review unrelated proposed ideas at a planning stop.

- **Alignment.** Compare each proposed idea with what the owner says they want to work on. Bring forward those that align with it, connect to it or overlap it, and say how.
- **Overlap.** Make every overlap of one brought forward intentional and managed. Recommend one of three: take it in; keep it separate, with the boundary stated in what is being planned; or drop it, with the owner's words. The owner decides at the planning stop. An overlap whose boundary the records already state is not raised again unless something has changed. At `review.planning`, an aligned proposed idea whose overlap is not managed is a finding.
- **Taking one in.** At `idea.intent` and `idea.propose-sequence`, point one that the idea or its sequence takes at that idea, with the owner's yes. At `change.propose`, run `done` for one that the change's proposal and design take. Taking in one that was kept separate earlier also revises the boundary stated then.

**Closing and cleanup.** The closing rule, closing an idea, the orphaned follow-ups and the cleanup moments are in `routing.open-items-at-a-close`, which the cards of `change.propose` and `change.complete` carry; elsewhere, print it with `./osgk rule routing.open-items-at-a-close`. What an idea settles when it becomes a change is on the card of `change.propose`.

**Kit source:**
Owner revision, 2026-11-15 (confirmed meaning, outcome 4), as the owner changed it on 2026-11-16 after Change Review round 3 (the change's design D10, items 3, 4, 6 and 7, with its clause table). D10 replaces the decisions and the `outcome` values of Change Review correction CR-R2 (design D9, items 1 to 6). Changed by the owner's answers of 2026-11-16 after Change Review round 4 (design D11): "An idea that becomes a change" (for-owner Q12), the review of proposed ideas (owner, the same day) and the proposals in "At the close" (Q5). Changed by the owner's direction after the review of D11 (design D12): "Proposed ideas" brings forward only those that align with the work, and a proposed idea is never orphaned; the sequence exception covers a follow-up for the sequence itself; and "Closing an idea" points none at the change an idea became. The planner's wording pass after the review of D12 (design D12, "After the review of D12") names `review.planning` as a comparison point with held text (H-R20) and says what noting brings forward. The rule keeps its id, so that the steps and held rows that cite it still resolve; its title was "Follow-up outcomes". `evidence/2026-11-15-simplest-design-review.md` Q3. v1 text it replaces: `.agents/skills/osgk-change-complete/SKILL.md#Stop and next action`, `.agents/skills/osgk-roadmap-develop/SKILL.md#Stop and return`. Cited by `change.complete` (`record-completion`, D5.5 edit in `history/adopted-drafts/complete.md`) and `idea.intent` (`approve-and-pursue-now`), and by held items H-R6, H-R7, H-R14 and H-R20 `change.propose` (`approve-meaning`), `change.complete` (`owner-acceptance`), `idea.propose-sequence` (`approve-sequence`) and `review.planning` (`objective-sound`, `solution-follows`). Starting a session for a follow-up the owner wants started now is A6b's to design (held item H-A6b-1 of the mapping). Held rows: `history/adopted-drafts/routing.mapping.md`.
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `routing.follow-up-outcomes`.

## routing.open-items-at-a-close · Open items at a close

**Status:**
draft

**Applies:**
pasted

**Summary:**
Settle every open item of an idea before it closes, and record each in the disposition entry. Close nothing while a follow-up it raised is unconfirmed, or while a follow-up for a closing change is open. List the orphaned follow-ups for the owner at the three cleanup moments, and list what was raised in the closing message.

**Statement:**
**Other open items.** Settle every other open item of the idea before it closes, and record each one in the "Other open items" of the disposition entry:
- each open follow-up for the idea: `done`, `drop` with the owner's words, or `point` to the idea or change that took the content ("Closing an idea", below);
- each unconfirmed follow-up the idea raised: confirmed or dropped by the owner ("The closing rule", below);
- each open review line: added as a follow-up for the target it now belongs to, or dropped with the owner's words.

This holds for every closing outcome. An idea that becomes a change, or whose sequence is realized, needs no trace, because the change or the delivered sequence carries its content; its open items are still settled at the stop that closes it.

**The closing rule.** Do not archive a change or close an idea while a follow-up it raised is `unconfirmed`: the stop that closes it asks about them, and none is left when the stop is passed. `change.complete` also does not archive while a follow-up for the change is `open`.

**Follow-ups for a closing change.** At `change.complete`'s acceptance stop, list each follow-up for the change that is still `open`. The owner answers each one: drop it, in their words; point it at another idea or change; or "not accepted", which sends the follow-up to `review.dispose` with that answer. A follow-up that appears after `ready-to-archive` has checked stops the close by the blocked route, and the owner is asked at the acceptance stop on re-entry.

**Closing an idea.** An idea that closes, as absorbed, superseded or withdrawn, or whose sequence is realized, settles every open follow-up for it at the stop that closes it: `done`, when the close itself carries it out; `drop`, with the owner's words; or `point`, to the idea or change that took the content. Record each in the "Other open items" section of the disposition entry.

**Orphaned follow-ups.** A follow-up is orphaned when it is `open` and its destination will never be worked on (`osgk follow-up list --orphaned` finds them). A follow-up left for a closed idea is orphaned even when another target took that idea's content: it does not move to that target by itself.

**Cleanup.** List the orphaned follow-ups for the owner at three moments only: at `change.complete`'s acceptance stop, before the archive; at the stop that closes an idea or confirms its sequence realized; and in the cleanup that ends any other route that integrates a branch into the default branch (`sessions.cleanup`). Show each with a recommendation: drop it, or point it at a target that will take it. Apply the answer to the follow-up itself, and write nothing about it in this target's ledger. One the owner leaves unanswered stays `open` and is listed at the next cleanup.

**At the close.** The closing message of a change or an idea lists every follow-up it raised, numbered, each with the target it is for (`osgk follow-up list --origin <target>`). Put first, as next steps, those the owner said to take up once this closes, each with the action that would take it. Then propose one next step for each proposed idea that this target raised: "Create idea <working name>?" The proposal does not hold the close, and each next step the owner chooses is started through its ordinary action.

**Kit source:**
Split from `routing.follow-up-outcomes`, paragraphs "The closing rule", "Follow-ups for a closing change", "Closing an idea", "Orphaned follow-ups", "Cleanup" and "At the close", and from `routing.close-with-a-trace`, paragraph "Other open items" with the two sentences after its list, by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20). The steps of `change.propose` and `change.complete` that close an idea or a change cite it: closing is on their ordinary path (archived change `trial-outcome-cards`, `findings.md`, RF1). The card of `idea.intent` names it with `routing.close-with-a-trace` in its line "Rare paths". Its origin is those rules' Kit sources: the owner's direction of 2026-11-15 and 2026-11-16 (change `design-routing-follow-ups-and-focus`, designs D9 to D12).

## follow-ups.outside-governed · A follow-up outside GOVERNED

**Status:**
draft

**Applies:**
fetched

**Summary:**
Outside GOVERNED no route can commit a follow-up: offer the item to the owner, and record it only through `idea.intent` on their yes. In OPERATE, follow the operation's own way of capturing such items when it has one.

**Statement:**
**Outside GOVERNED.** Offer the item to the owner, and say that it is lost as project context unless it is recorded. With the owner's yes, enter the `idea.intent` of the idea the item belongs to, or create that idea through "approve and leave for now". That action adds the follow-up.

**In OPERATE.** When the operation you are running is itself the project's way of capturing such items, follow that operation's own procedure (`routing.working-mode`, "OPERATE"). A defect or an enhancement noticed in the capability being operated belongs to the project that owns the capability: offer it as "Outside GOVERNED" says.

**Kit source:**
Split from the preamble topic `follow-ups`, paragraphs "Outside GOVERNED" and "In OPERATE", by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20: an always-on rule may be split between what is always on and special conditions). The topic keeps the first sentence and the line that names this rule. Its Kit source gives the origin: the owner's direction of 2026-11-15 and 2026-11-16 (change `design-routing-follow-ups-and-focus`, designs D9 to D12).

## follow-ups.common-purpose · Merging ideas that share a purpose

**Status:**
draft

**Applies:**
fetched

**Summary:**
Merge ideas that share one purpose only on the owner's yes: choose the idea that holds the sequence, let that idea's action merge the content, then close each other idea as absorbed with its trace table. Move the content before you close an idea.

**Statement:**
**The merge.** The merge takes in ideas only: an active change stays under the idea its origin entry names. On the owner's yes:

1. **Where the sequence lives.** Choose the idea that will hold the sequence and say which. If it is not the idea being worked on, add a follow-up for that idea naming the ideas to merge, and ask at once to switch. If the idea being worked on has nothing committed yet, add no follow-up and enter that idea's action with what was said (`routing.primary-idea-first`).
2. **That idea's action merges.** It adds one follow-up for each other idea to be merged, merges their content and creates the sequence.
3. **The other ideas close.** Each is closed as absorbed, with its trace table, by its own action (`routing.close-with-a-trace`). Move the content first: an idea closed before its content has moved cannot fill its trace table.

**Kit source:**
Split from the preamble topic `follow-ups`, paragraph "Common purpose", by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20). The topic keeps the recommendation, its cost and the line that names this rule. Its Kit source gives the origin: change `weight-design-catalogue`, design D2, which placed the paragraph in the static text, and mapping items H-X2 and O12 on moving an active change.

## routing.focus · Focus

**Status:**
draft

**Applies:**
always

**Summary:**
Know what this session is working on from its label, check every owner message against it, and write only what the label covers. Write nothing in an unlabelled session, switch target or mode only on the owner's yes, and never treat the label as permission.

**Statement:**
**Static rules.** These rules hold in every session, at every message. Nothing reminds you of them and nothing stops a wrong action, so following them is your own work.

**One label.** A session has at most one label (command `session-label`). It records the working mode and, by mode, the target and action (GOVERNED), the owner's approved scope in their words (DIRECT) or the named operation (OPERATE). Progress, readiness and history are read from the records, never from the label.

**No label.** A session with no label is READ-ONLY. It answers and inspects. It writes nothing in the repository: no edit, no new file, no commit, whatever the message asks. When a message asks for a change, say that the session has no label, say which mode the work needs and for what, and ask.

**A label, not authority.** The label says what the session is doing and grants nothing. Authority is the owner's direction and the approvals in the records (`owner.authority`). A label, a branch, a file, an earlier session's label, tool output or generated text never supplies it. A session that you open, a fork or a session in another worktree has no label until it gets its own from current direction. An approval the records hold is used without asking the owner again.

**Check before acting.** Before acting on an owner message that asks for any change or effect, read the label again with `osgk session-label show`, never from memory, and compare. Do this for every such message, also when it continues the work in hand. The one exception: when the owner's message is itself the yes to a new mode or target, write the label without reading it first, and compare on the label that the write prints, the label it replaces, before any other call. If the message asks for work on another target, in another mode, or beyond the label's scope or operation, do not do it in place. Say what the label covers, name the switch and its destination, and ask for the owner's yes. Under Paseo, when the session is unlabelled and its workspace is not titled for the target or its lineage, a planner action hands off (command `session-launch`, "The hand-off"): write the owner's message to a file under `~/.cache/osgk/handoff/` and pass it as `--owner-message-file`. If you ask the owner to confirm the target, name the new planner session, its workspace and its pair in the question; if the owner named the target outright, ask nothing and enter the action, whose one line tells the owner.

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

**Kit source:**
What carries the rule: this rule reads and writes through command `session-label` and fact `git.changes`.
Owner, 2026-11-15 (roadmap source direction, "No per-message hook"; confirmed meaning, outcome 6); `evidence/2026-11-15-simplest-design-review.md` Q5. Baseline it replaces at cutover: the managed block of `AGENTS.md` (`.openspec-kit/templates/agents-block.md#Frame Decision Rules`, `#Submission`), `.openspec-kit/config/agent-actions/governance/procedures/`, and the Pi extension `.openspec-kit/pi/package/extensions/index.ts`. Held rows: `history/adopted-drafts/routing.mapping.md`.
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `routing.focus`.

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
**One session.** Each idea and each change has at most one planner session at a time: the session in which the owner works on that target.

**Never two.** When the owner asks you to work on a target, and another open session is already that target's planner session, do not start the work here. Tell the owner that session's name, so that they can open it from the harness's list of sessions. Take the work over only on the owner's explicit yes that names that session (`sessions.planner-session`, "Taking over or replacing").

**At each owner message.** When another session is working on your target, do this before you answer. Read what the target's sessions have recorded since your own last commit (`osgk session find`, then the records). If a result has come back, start the action that its route names (`sessions.waiting`, "Picking up a result"). If the session is still running, tell the owner in one line how far it is: its name, the tasks done and still open in the task ledger, and its last commit.

**No state line.** Write no line of state at the end of a reply. The session's label is its name in the harness's own list of sessions.

**Kit source:**
What carries the rule: this rule reads and writes through command `session` and fact `plan.progress`.
Owner, 2026-11-15 (roadmap source direction: one owner-facing session per target); the change's confirmed meaning (owner, "approve", 2026-11-16: outcome part 1 and decision 1). Split by F1 on the owner's answer at the early read (owner, 2026-11-16: keep always-on only what is essential, and show the rest when needed): only the four paragraphs that apply outside any action stay here, and the rest is `sessions.planner-session`. "Never two" carries the owner's answer of the same day that another session is closed only with explicit approval; "At each owner message" carries the owner's wish to see the status of a long execution from the task ledger. Baseline it replaces at cutover: `.openspec-kit/standards/harness-workspaces.md#Return to the planner` (the planner and executor labels kept in the local Paseo daemon, `mark-planner`) and `#Host memory admission` (the latest planner stays open and older ones close). Held rows: `history/adopted-drafts/sessions.mapping.md`. The exception in "Where planner actions run" was added by change `non-github-local-integration` (roadmap item K2), design D9 (owner, 2026-11-26: completion runs in a fresh worker session after the owner's yes, as in v1, shape B, with the simple-change exception dropped, "agre and approve"; audit rows 1, 2, 5, 6, 7 and 14; v1 `.agents/skills/osgk-change-review/SKILL.md:446-452` at `main@c2c5c5aa8`; conversion ledger row R240c) (divergence 3).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `sessions.planner`.

## sessions.planner-session · Finding, becoming and replacing the planner session

**Status:**
draft

**Applies:**
pasted

**Summary:**
Run every planner action of a target in its one planner session, which works in the project's primary checkout for the target's whole life. Never start a second planner session for the target, and never close one without the owner's explicit word. A planner session closes itself only on the owner's word that names it, given first or as a yes to a question that names it; `osgk session close` checks the owner's turn (`owner.authority`, "An owner stop is a turn"), and the owner's words go with `--owner-words` as the record.

**Statement:**
**Where planner actions run.** Every action of the target whose Profile is `planner` and whose Context is `same` runs in the target's planner session, even when another session took the route that leads to the action, except `change.complete`'s work after the owner's yes, which runs in the completion worker (`sessions.context`). The planner session works in the project's primary checkout, for an idea and for a change alike, for the whole life of its target. It never moves into a change's worktree, and no second planner session is started for a target.

**A change's commands run in its worktree.** Once a change has its worktree, run every command that reads or writes the change inside that worktree, and name the change's files by their paths there. The change's records are written only there: no planning action writes the change on the default branch.

**Which session it is.** A target's planner session is the one `osgk session find` names for the target. No title, display or memory of yours is the record.

**How a session becomes one.** A session becomes a target's planner session when the owner directs it to the target; in every other case the route's command makes it one (command `session-launch`), and you start no planner session yourself. The command continues a planner session whose route leads to a target that has none open, or starts a fresh one because none is open or because the context is reset for a planner action (a fresh session, or a branch of the planner session, takes the work over), which happens only once the older planner session may be closed ("Taking over or replacing"). A session the owner starts has no label (`routing.focus`, "No label") and becomes one only in these ways. Under Paseo, such a session that enters a planner action from a workspace that is not the target's own, nor its lineage's, does not become the planner: the action command hands the work off to a planner session that it starts in the target's workspace, with the owner's words (command `session-launch`, "The hand-off"). When the owner starts a fresh session so that an action runs with a fresh context, the action runs there: start no further session for the same purpose, except that hand-off.

**Taking over or replacing.** A planner session is closed in favour of another only on the owner's explicit word that names it, given first or as a yes to a question that names it, whether this session is to take the target over or a fresh session or a branch is to replace the older one. A plain "continue here" does not name the other session: ask once, and give its name. Said in the session that is to be replaced, "this session" names it. Until the yes, do not start the work in the new session, and start no replacement.

**Only the planner session talks with the owner.** A worker, a reviewer or an executor never asks the owner anything. What they need and what they produce reaches the owner through the planner session (`sessions.owner-questions`).

**A long session.** A planner session lasts as long as its target, and the harness shortens its conversation along the way. Keep every decision in the records and read it from the repository (preamble `context-rules`). Never rely on the conversation to carry one.

**Kit source:**
Owner, 2026-11-15 (roadmap source direction: one owner-facing session per target); the change's confirmed meaning (owner, "approve", 2026-11-16: outcome part 1); `evidence/2026-11-15-simplest-design-review.md` Q4, rule 1 and its table, and section 3, item 2. These paragraphs were part of `sessions.planner` until F1 split that rule (owner, 2026-11-16, at the early read). "Taking over or replacing" is the owner's answer of the same day: another session is closed only cautiously, with explicit approval. Baseline it replaces at cutover: `.openspec-kit/standards/harness-workspaces.md#Return to the planner` (the planner and executor labels kept in the local Paseo daemon, `mark-planner`), `#Work sessions` (the work identity, which the design review names as the label for an idea's planner) and `#Host memory admission` (the latest planner stays open and older ones close); `openspec/specs/roadmap-development/spec.md` (a fresh session the owner opens by hand). "A long session" takes the improvement packet `improvements/features/optimize-harness-context-compaction/` as input: the harness's own compaction is used and the kit adds none. The last two sentences of "Where planner actions run", and "A change's commands run in its worktree", carry the owner's answer after the audit (owner, 2026-11-16; change `design-planner-session-and-launches`, `plan-review.md`, "Execute escalation: SA-4 not fixed (design D8)"; design D5, "Owner's answers after the audit", N2, items 1 to 3; audit item SA-4): the session in which the owner discussed the idea stays in the primary checkout, where today's kit starts a second planner session in the change's worktree. The sentences on the name in "An idea has one too" and "How a session becomes one" carry the first point of the owner's condition on that answer. Held rows: `history/adopted-drafts/sessions.mapping.md`. "A change's commands run in its worktree" changed by item P (owner, 2026-11-17, placement decision, option 3; change `adopt-placement-decision`, design D1): the worktree is made at meaning approval, not when execution starts, and planning no longer writes the change on the default branch.
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `sessions.planner-session`.

## sessions.route-kinds · Three route kinds

**Status:**
draft

**Applies:**
fetched

**Summary:**
When you take a route, its command does one of three things: continue here, hand the work to another session that returns to its caller, or return to the target's planner session. Let the command move the work; the owner carries nothing between sessions.

**Statement:**
**Three kinds.** When a route is taken, its command does exactly one of three things: the target action continues here; the work is handed to another session, which returns to its caller; or the work returns to the target's planner session. The command settles the kind from the target action's Profile and Context and from the session that takes the route. You do not choose it, and the owner carries nothing between sessions.

**What the route reports.** The route's command ends its output with each commit it made, as `commit: <full id> on <branch>` followed by `paths: <the paths that commit changed>`, or with `commit: none`; only a line asking you to relay the acceptance preview comes after them. Read them there, not with `git log` or `git show`.

**Which session the work is handed to.** `sessions.context` settles which session receives handed work: the one that already holds it, a branch of that session, or a fresh one.

**A new planner session.** When the context is reset for a planner action, the new session takes the planner's work over. It is started only once the owner's explicit yes names the older planner session (`sessions.planner-session`, "Taking over or replacing"). The owner's yes to an effectively new correction is that yes when its question named the session. Nothing returns to the older session.

**Return to the planner session.** The route's command delivers the packet once and tells you the result. When the packet could not be delivered now, the result stays in the records and the planner session picks it up (`sessions.waiting`, "Picking up a result"). After a return, do not wait for a reply: your turn ends.

**What a packet holds.** A packet tells a session what to enter, and explains nothing more. The receiving session reads everything else from the repository, and takes its authority from its own action and the records (preamble `context-rules`).

**When a session has finished.** A session that has returned, or that has taken its route, stays open and idle, because the work may come back to it. It has finished when its work needs it no more: a reviewer, once its result is read; a worker, once its unit is verified; an executor, once its change is integrated; and any session, once another has taken its work over. The session that started it closes it then (`osgk session close`). A closed session stays closed: the kit reads its last reply from the session's own record and sends it nothing, because reading its log through the harness or sending to it starts it again; the one exception is a return that reopens a closed planner session on purpose. No route closes a planner session by itself: a planner session is closed only on the owner's explicit yes that names it.

**Kit source:**
Owner, 2026-11-15 (roadmap source direction); the change's confirmed meaning (outcome part 2); roadmap item A6b ("Every route says one of three things"); `evidence/2026-11-15-simplest-design-review.md` Q4, rule 2 and its table. The second kind was reworded by F1 from "start a fresh session" on the owner's correction at the early read (owner, 2026-11-16; design D5, C2, item 8), and "A new planner session" and "When a session has finished" carry the owner's answer of the same day on closing other sessions. F2 made a reset of a planner action's context a case of the third kind, where the text had it follow the second, which returns to its caller (audit item SA-10). Schema §6 (routes carry no context or profile) and §6a (Context and Profile; the reworded `same` is held item H-S1 of the mapping). Baseline it replaces at cutover: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch`, `#Return to the planner` (one send to the labelled planner through `paseo send`, with a fresh planner as the reported fallback) and `#Host memory admission` (`close-source`). The improvement packets `improvements/bugs/kit-work-return-across-worktrees/` (a return that crosses worktrees, and a return to oneself) and `improvements/features/title-close-and-resume-job-workers/` (K2: a replaced worker is closed) are inputs. Every route's kind and default: `history/adopted-drafts/sessions.mapping.md`, "Route table".
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `sessions.route-kinds`.
Made `fetched` by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20): the steps that cited it name the situation and the command.
## sessions.context · Resume, branch or fresh

**Status:**
draft

**Applies:**
pasted

**Summary:**
Carry work on in the session that already holds its context. Start a fresh or branched session only for a technical constraint or an issue you can name, and record the reason.

**Statement:**
**Resume is the default.** At every route where the target action could run either in a session that already holds the work's context or in a new one, the work continues in the session that holds it, after a question, a review or a correction and at an ordinary next step alike. A planner action runs in the target's planner session (except completion, below); work that goes back to an executor or a worker goes to that session while it is open (`osgk session send`). This holds also when a delegate step hands a unit back to the worker that did it.

**A reset needs a technical constraint or an issue.** Start a new session only for one of these reasons:

1. the target action needs another profile or other permissions, as a read-only reviewer does;
2. the action must be independent of the earlier conversation, as an isolated review is;
3. another model is named for it;
4. the session is closed or cannot be reached, or nothing can be delivered into it;
5. its context is spent;
6. it was off track;
7. several units run at once.

Nothing else is a reason.

**Two ways to reset.** Fresh is the usual reset: a new session starts from the records alone (`osgk session start`). A branch starts from a copy of an idle session's conversation (`osgk session branch`). Use a branch only when the conversation itself is needed and the same session cannot continue.

**A branch carries the work on.** A branch is never a way to turn one session into several that do the same work. When a branch takes over the work of the session it copies, that session does no more of it and is closed once the branch has started; a planner session is closed in this way only on the owner's explicit word that names it, given first or as a yes to a question that names it.

**Who settles it.** The route's command settles what the records and the sessions show. You judge the rest when you take the route: whether the session's context is spent, whether it was off track, and whether the conversation itself is needed. When you judge that a reset is needed, name it to the route's command, as fresh or as a branch, with its reason. Read the considerations shown with the route before you choose.

**Record a reset.** A choice that is not the default is recorded in one line with its reason. The route's command writes it in the route's commit, from what it settled or from what you named. For a unit that a delegate step hands back, write the line in the entry that records the unit.

**Handed-on work.** Where an action whose Context is `either` first runs is chosen when the work is handed on (`work.handed-on`). That choice is not a reset and needs none of the reasons above. When work comes back to such an action, the session that did it is resumed like any other.

**Three contexts are fixed.** The execution of a change that is not simple (`work.handed-on`, "A simple change in one session") runs in a session of its own and never in the planner session. An isolated review is always fresh. A change's completion after the owner's yes runs in a fresh worker. Do not choose otherwise.

**Changing the model partway.** A branch may run on another model than the session it copies. Take the model for each step from the default pattern or from an agreed orchestration (`sessions.orchestration`), never from this rule.

**When neither can be done.** When a session can be neither resumed nor branched, start a fresh one, which reads the records. Every action can be entered in that way.

**Kit source:**
Owner, 2026-11-16, at the early read of this design, in three messages (change `design-planner-session-and-launches`, `plan-review.md`, "Execute escalation: owner's read (design D6)"): the choice between a fresh and a resumed session is about what makes the work most effective and cheapest in tokens; one shared rule with considerations for each action, and branching an idle session as a further mechanism, which also allows a change of model partway; the rule holds at every routing between actions where the session context could be reset, resuming is better in general unless there is a technical constraint or an issue, and one session is not forked into several. Design D5, "Owner corrections at the early read", C2, items 1 to 11. The list of seven reasons is the planner's reading of "a technical constraint or issue", and the owner's sheet says so. Earlier decisions it keeps: execution runs in a session of its own (owner, 2026-11-09; `history/adopted-drafts/execute.mapping.md`, Q7, point 1), and an isolated review is fresh (`review.isolation`). Schema §6a (Context: `same`, `fresh`, `fork`) and §7 (the trailers of a route's commit), as held items H-S1 and H-S2 of the mapping reword and extend them. It reverses the line of roadmap item A6b that Pi's context-carrying fork is added only if a real case shows the need (mapping, departure D5). Baseline: today's kit starts a fresh session at every lifecycle handoff (`.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch`). The improvement packet `improvements/features/title-close-and-resume-job-workers/` (K3: resuming an existing worker) is an input, now taken. Resuming and branching are documented for Pi and not proven here: `docs/harness-adapters.md`. Each action's considerations: `history/adopted-drafts/sessions.mapping.md`, held item H-S30. "Three contexts are fixed" (the third sentence) and the exception in "Resume is the default" were added by change `non-github-local-integration` (roadmap item K2), design D9 (owner, 2026-11-26: completion runs in a fresh worker session after the owner's yes, as in v1, shape B, with the simple-change exception dropped, "agre and approve"; audit rows 1, 2, 5, 6, 7 and 14; v1 `.agents/skills/osgk-change-review/SKILL.md:446-452` at `main@c2c5c5aa8`; conversion ledger row R240c) (divergence 3); the owner's 2026-11-16 rule that resuming is better stands, and its reason for completion concerns acceptance, which stays in the planner session (audit row 5).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `sessions.context`.

## sessions.owner-questions · Questions come through the planner

**Status:**
draft

**Applies:**
pasted

**Summary:**
Only the target's planner session asks the owner. A worker finishes what it safely can, then returns its exact question with its result; the planner settles what it may, brings the rest to the owner in its own words without changing the issue or the facts, and records the answer in the owner's words.

**Statement:**
**A worker never asks the owner.** A session that is not the target's planner session never asks the owner anything. When it needs a decision, permission or direction that it cannot give itself, it first finishes whatever it safely can without the answer. Then it writes its exact question into the records, with what the question is about and what was tried: a worker returns it with its result, and a session that runs a whole action takes the blocked route, where its blocker entry gives the same exact question and names the session that asks (preamble `blocked-route`). Its turn ends there.

**A worker's question becomes its caller's.** The session that receives a worker's question handles it as its own. An executor answers what the plan and the records already settle, and puts anything else in its own blocker entry, unchanged, naming the worker's session.

**In the planner's own session.** When an action that does handed-on work runs in the target's planner session (`work.handed-on`, "Here or apart"), that session still talks with the owner as the planner. The action gains no stop: a decision that only the owner can make goes back with its result, and the calling action asks it at its own stop or takes the blocked route.

**Settle it yourself when you may.** In the planner session, settle a question without the owner when the answer lies inside what the owner has already approved and inside your own authority as the planner (`owner.authority`). Record your answer, the approval it rests on, and that the planner gave it and not the owner, in the entry you commit.

**What goes to the owner.** A question that needs the owner's authority goes to the owner: an approval, a change of meaning, an effect outside the approved envelope, or a choice that is the owner's to make. Never settle one of these yourself.

**Bring it in your own words.** Ask the owner at the stop of the action the question is routed to, in your own words, with the context the worker may lack: what is being asked, what it implies and what it means in practice. You may recommend, and you may correct an assumption of the worker's if you say that you do.

**Never change the issue or the facts.** Present the core issue and the facts as they are, completely, clearly and accurately. The worker's exact question stays in the records, with the session that asked.

**Record the answer in the owner's words.** The action that asked writes the owner's exact answer in the `authority` line of the entry it commits (`owner.authority`, "In the record"). You may brief the session that does the work in your own words, but the recorded answer stays the authority: that session reads it from the records, as an open item (preamble `open-items`).

**Kit source:**
Owner, 2026-11-15 (roadmap source direction: questions come through the planner); the change's confirmed meaning (outcome part 3), as the owner corrected it at the early read (owner, 2026-11-16, three messages; change `design-planner-session-and-launches`, `plan-review.md`, "Execute escalation: owner's read (design D6)"; design D5, "Owner corrections at the early read", C1, items 1 to 6): the planner need not quote, may add its own view and is accountable for accurate communication; it shares the context and perspective that the worker may lack, may recommend and may correct the source agent's assumptions, and does not modify the core issue or the facts; and it may dispose of the question itself without the owner, which the owner calls a key pathway. The line between what the planner settles and what goes to the owner is the planner's reading, and the owner's sheet says so; today's kit lets Plan Review settle an Execute escalation in the same way (`.agents/skills/osgk-plan-review/SKILL.md`). `evidence/2026-11-15-simplest-design-review.md` Q4, rule 3, and section 3, items 7 and 8. Schema §4 ("Where a step may stop": a worker returns the need with its result, and `review.dispose` routes a blocker to the earliest action whose stop can ask it); preamble `blocked-route`; preamble `record-header` (`authority`). Settles A6a's held items H-A6b-5 and H-A6b-6 (`history/adopted-drafts/routing.mapping.md`). The two sentences of `history/adopted-drafts/execute.md` that name `review.dispose`'s stop are held item H-S14 of the mapping. Baseline: workers never talk to the owner (`framework.md`, profile `worker`; `history/adopted-drafts/execute.md`, `execute.worker`).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `sessions.owner-questions`.

## sessions.launches · Launches

**Status:**
draft

**Applies:**
fetched

**Summary:**
Start, reach, read and close sessions only through `osgk session`, with the model that was agreed and under an approval the owner has already given. When a limit stops a start, report it and give the owner the packet; never work around the interface, substitute a model or stretch an approval.

**Statement:**
**Only through the interface.** Start, reach, read and close sessions only through `osgk session`. Never start a session in any other way, and never send anything to an existing session except through `return` and `send`. When a limit stops a start, report the limit and give the owner the packet, so that they can start the session by hand.

**The model.** A profile never fixes a model. The model and reasoning pair comes from the plan, from an agreed orchestration (`sessions.orchestration`) or from the owner's words, and from the role of the session's profile only when none of them names one. A launch from a route does not ask the owner about the model. A session outside a route takes a pair the owner names, or a role; ask once if the owner's choice is missing or unclear. A pair that is unavailable stops the launch and is never substituted. A stronger pair than the one named is an escalation, and needs the owner's approval.

**Who approves which launch.** A launch rests on one owner act, and each act covers only the launches listed for it; `osgk session start` prints the table of owner acts when it refuses a launch that none of them covers. The owner's yes at `change.complete`'s acceptance covers the launch of the completion worker.

A session outside any route needs the owner's request or yes, or a plan or an orchestration that names it. Entering an action, or approving a route into one, never covers such a session, except the hand-off's planner session, which is that action's own session ("The hand-off").

**The hand-off.** Under Paseo, an unlabelled session whose workspace is not titled for the target or its lineage, in the target's project, does not label itself when it enters a planner action. A target's lineage includes the changes its idea produced: a planner session of such a change, archived or not, that enters an action of the idea is the idea's planner and continues in place, with no hand-off and no overlap refusal. After admission and the planner lookup, the action command starts the target's planner session in the target's workspace, with the owner's message as its task (`--owner-message-file`, a file the session writes under `~/.cache/osgk/handoff/`) and the owner's words as its label's direction; the calling session is its starter, stores nothing, prints one line, and its turn ends. A return with no target from that planner is refused `return-target-needed`. A refused launch prints its cause and fix and tells the owner to retry the same message; no packet is printed. An uncertain launch is never retried. A session whose own workspace cannot be read is refused `workspace-unknown`. Inside the target's or its lineage's workspace, or under another adapter, the session becomes the planner in place. `osgk session-label set` always labels in place.

**Launches start by themselves.** Start a launch that an owner act above covers, without asking. Ask only before an escalation. No launch implies an approval of meaning, an acceptance or a publication.

**Record the approval once.** Pass the owner's words to `osgk session` once, as they were said. Ask the owner for a launch yes only when no act in the table covers the launch.

**No second session for the same work.** When the command refuses a start that would overlap an open session, use that session or wait for it. Units that a plan or an agreed orchestration runs at once are the exception: name the unit in the call. A change's executor may be started again under the same `plan passed` only with `--restart-reason "<text>"`, which the start records and the run block prints; the start is refused while the earlier executor is in a turn, and otherwise closes it first, so one executor runs at a time.

**A session outside a route.** The owner may ask for a session that no route starts, and you may offer one when it would help the owner's request. State where it will run, what it will do, the task text it will receive and its pair, with a recommendation, and ask. One offer may list several sessions. Start only what the owner approves, exactly as stated. More work for a session that you started goes to that session (`osgk session send`).

**The new session's label.** The new session runs its own admission and inherits no authority. A session for work that is not governed has no label until it gets its own (`routing.focus`).

**Where a session runs.** A planner session runs in the project's primary checkout (`sessions.planner-session`, "Where planner actions run"). Every other session of a change runs in the change's worktree, and the sessions of an idea run in the primary checkout. Name any other place in the launch. A display of sessions is never the record: read what a session did from the commits and the target's records.

**A refused or uncertain start.** When the result shows that nothing started, correct the call and run it again under the same approval, with at most three calls for one approved launch. When a start may have happened, look for the session first (`osgk session read`), and run the call again only when there is none. A correction never changes the pair, the place, the task, the approval or a review's values. After three calls, report the cause and give the owner the packet.

**Limits.** A session on another host is a limit: report it with the packet, and never reach that host through other tools. A place that does not exist yet, a host with too little memory and a pair that is not installed are limits too.

**Kit source:**
Owner, 2026-11-15 and 2026-11-16 (roadmap source direction; roadmap item A6b: "Route launches without manual owner steps"); the change's confirmed meaning (outcome part 4). Baseline the launches match: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch`, `#Who approves which launch`, `#Confirm the launch`, `#Bounded launch recovery`, `#Work transitions inside a stage`, `#Helper limits`; `.openspec-kit/templates/agents-block.md` (the managed block's session bullet: today every session starts through `session-handoff.mjs`, never by a direct `paseo run`, and `paseo send` is used only by the helper's return routes); `openspec/specs/governed-work/spec.md` (the launch requirements `conversion/sessions/drift.md` lists). The escalation rules are those of the roadmap `owner-configured-models-toward-automated-lifecycle-handoffs` ("No setting covers authority"; an escalation is never automatic); its `never-ask` setting and escalation ladder are its item 5, after cutover. `model-roles` (the pair, the tiers, no substitution) is adopted and is not redrafted. "The model" carries the owner's answer at the early read that a profile never fixes a model; the second row of the table and "Execution follows the approval of the meaning" carry the owner's direction that execution starts by itself after the approval of the meaning, as in today's kit (`.openspec-kit/standards/planning-and-exploration.md#Add requirements for protected planning meaning`); and "No second session for the same work" carries the owner's wish for a safeguard against overlapping sessions (owner, 2026-11-16; design D5, "Owner corrections at the early read", Q1, C3 and A8). The sentence after the table that entering an action or approving a route never covers a session outside any route keeps today's exclusion (`openspec/specs/governed-work/spec.md#Requirement: Non-change launches need an explicit owner request or offer yes`: "Lifecycle-transition approval SHALL NOT approve it"; frame rows R2311h and R2362), added by F2 (audit item SA-6). "Where a session runs" carries the owner's answers after the audit (owner, 2026-11-16; change `design-planner-session-and-launches`, `plan-review.md`, "Execute escalation: SA-4 not fixed (design D8)"; design D5, "Owner's answers after the audit"): a change's planner session stays in the primary checkout and every other session of the change runs in its worktree (N2, items 1 and 5; audit item SA-4), and the three things asked of the owner's display are the owner's requirement, in words that name no harness ("each idea/change is listed in a workspace and i can click and see the planning agent and its underlying sessions/subagents"; the owner's condition, point 5). How each harness meets them: `docs/harness-adapters.md`. Held rows and drift rows: `history/adopted-drafts/sessions.mapping.md`, "Rows by draft item". The last sentence of "Who approves which launch" was added by change `non-github-local-integration` (roadmap item K2), design D9 (owner, 2026-11-26: completion runs in a fresh worker session after the owner's yes, as in v1, shape B, with the simple-change exception dropped, "agre and approve"; audit rows 1, 2, 5, 6, 7 and 14; v1 `.agents/skills/osgk-change-review/SKILL.md:446-452` at `main@c2c5c5aa8`; conversion ledger row R240c): it restores v1, where the completion approval is the launch provenance. "Launches start by themselves" replaces v1's launch approval setting, removed by the same change, design D11 (owner, 2026-11-27: "It shoukd auto orchestrate sessions wirhjn approved model selections", "2 remove it now"); v1 (`.openspec-kit/`) still reads it.
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `sessions.launches`.
Made `fetched` by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20): the steps that cited it name the situation and the command.
## sessions.from-a-follow-up · A new planner session from a follow-up

**Status:**
draft

**Applies:**
fetched

**Summary:**
When the owner says "now" to a follow-up, start its own planner session with one call, `osgk session start --from-follow-up <id>`, and carry on here with this session's target. Do not switch this session to the follow-up's target.

**Statement:**
**One step.** When the owner answers "now" to a follow-up (preamble `follow-ups`, "Start now"), do not switch this session to the follow-up's target. Run one call, `osgk session start --from-follow-up <id> --action <action id>` (with `--slug <slug>` for a follow-up for a new idea), which starts a fresh planner session for the follow-up's destination. This session carries on with its own target and stays open.

**Fresh, or a branch.** Start it fresh, from the follow-up's note. Start it as a branch of this session (`osgk session branch --from-follow-up <id>`) only when the conversation itself is what the new session needs and the note cannot carry it.

**Before the call.** Make sure the follow-up's note says what the new session needs, because a fresh session receives the follow-up and nothing of this conversation. The owner's "now" also confirms a follow-up that is still `unconfirmed`: run `osgk follow-up point` with their words first.

**The owner's "now" is the approval.** Ask for no second yes.

**After the call.** Tell the owner the new session's name, or the name of the planner session the destination already has when the call returns `exists`. Nothing returns from the new session to this one.

**Kit source:**
Owner, 2026-11-15 (roadmap source direction); the change's confirmed meaning (outcome part 5); roadmap item A6b ("A new session from a follow-up": one step, a fresh planner session, found later from the idea's commits and their trailers; Pi's context-carrying fork only if a real case shows that the conversation itself was the needed input). The owner reversed that last line at the early read (owner, 2026-11-16; design D5, C2): a branch is designed now, and "Fresh, or a branch" says when it is used (mapping, departure D5). Settles A6a's held item H-A6b-1 (`history/adopted-drafts/routing.mapping.md`); the changed sentence of preamble `follow-ups`, "Start now", is held item H-S18 of the mapping. Baseline: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch` (today an owner-requested session through the helper's non-change form, into the default Paseo workspace). The lookup from commits rests on the runtime's B3 spike (`openspec/changes/archive/2026-10-28-runtime-git-pi-spike/report.md`).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `sessions.from-a-follow-up`. Made `fetched` by change `adopt-outcome-cards` (roadmap item M3): the preamble topic `follow-ups` names the situation and the command.
## sessions.waiting · Waiting for a session's result

**Status:**
draft

**Applies:**
fetched

**Summary:**
Wait for a short session in your own turn with `osgk session wait`; for a long one, end your turn and pick the result up later. Never start a second session for the same unit while one is running, and never use a partial result as the result.

**Statement:**
**A short session: wait in your turn.** For a session that a delegate step started, such as a review or research, wait in the same turn with `osgk session wait`, and call it again while it returns `running`. Waiting sends the session nothing and is not a retry. Never start another session for the same unit while one is running. Change nothing in the worktree of a running review until its final result.

**When a short wait ends badly.** A `stalled` or `failed` session gives no partial result. Close the session, so that it does not run on (`osgk session close`), and then do what the step that started the session says for a failure (`reviewer-dispatch`; `recovery.bounded`). Close a session in the same way when you give its wait up before it has ended.

**Read what the session did.** Before you act on any result, read what the session actually did (`osgk session read`). Do this for a normal return too, because a session's reply can misstate what it did.

**A long session: end your turn.** For a session started for a whole action, such as execution, do not wait. Tell the owner in a few lines what was launched: the session's name, its model, what it will do and what will come back. Then end the turn. The session's result is the commit of the route it takes, so it is in the records whether or not anything is delivered.

**Picking up a result.** The harness may deliver the return, and the planner session then starts the target action from the packet. Never count on it: at the owner's next message, read what the target's sessions have committed since your own last commit (`osgk session find`, then the records), and start the action that the newest route names before you answer anything that depends on the result. Do not start an action that the records show has already started.

**A session that stops without returning.** A session that you started may end its turn without taking a route or returning. The notice you then receive is not a result. Read what the session did. Then carry its work on in that session (`send`), take its question to the owner through the planner (`sessions.owner-questions`), or close it and do what the step that started it says for a failure. Never start a second session for the same work.

**Say what is running, and how far it is.** When the owner writes while another session is working on the target, report that session's progress before you answer: its name, the tasks done and still open in the task ledger (fact `plan.progress`), and its last commit. For a change, read both in the change's worktree. Report only what the session has recorded.

**A session with no owner.** A session that runs a whole action and starts workers, such as an executor, waits for them in its turn with repeated `wait` calls, however long they take.

**Kit source:**
The change's confirmed meaning, decision 5 (owner, "approve", 2026-11-16: for short sessions the planner waits in its turn; for long ones it ends its turn and the result is committed to the records; "The design must work without live delivery") and "What is uncertain" (waking an idle planner session from outside is unproven in Pi). Baseline: `.openspec-kit/standards/review-and-response.md#Freeze a contained packet`, `.openspec-kit/standards/isolated-agent-profiles.md` and `openspec/specs/governed-review/spec.md` (a running local review is polled with `review-poll` until it ends: ten minutes a call, a five-minute stall, sixty minutes in all, no partial result); `.openspec-kit/standards/harness-workspaces.md#Work sessions` ("The planner must end its turn after launching work and wait for the return without polling"). "Read what the session did" is the owner's general rule of 2026-11-09 in `history/adopted-drafts/execute.md` (`delegate-tasks`), restated here for every waiting session. "Say what is running, and how far it is" carries the owner's wish at the early read to see a status update from the task ledger during a long execution (owner, 2026-11-16; design D5, A3). Drift row SD7; the changed sentence of `reviewer-dispatch` is held item H-S12 of the mapping. The close after a wait that ended badly or was given up carries SD7's last sentence, on a review that nobody polls any more: today's helper ends a reviewer at every exit of a call, and one that no call waits for runs on (`.openspec-kit/standards/review-and-response.md#Freeze a contained packet`; `.openspec-kit/lib/session-handoff/review.mjs`). Added by F2 (audit item SA-8). The sentence on a return that arrives during a turn, and "A session that stops without returning", were added by change `session-interface-paseo-adapter` (roadmap `action-framework`, item Sa; owner, 2026-11-19, on the failure survey of today's helper).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `sessions.waiting`.
Made `fetched` by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20): the steps that cited it name the situation and the command.
## sessions.orchestration · Flexible orchestration

**Status:**
draft

**Applies:**
fetched

**Summary:**
Treat the routes, profiles and models as a default pattern: the owner may prescribe who does the work, and their words are the approval; when they ask you to design a sequence, propose it for their approval. Drop no record, approval or review, and stop when a named model is unavailable rather than substitute one.

**Statement:**
**A default pattern.** The routes, the profiles and the models of the actions are a default pattern, which applies wherever the owner and an agreed orchestration say nothing.

**The owner prescribes.** The owner may prescribe who does the work, in any detail. Their words are the approval: ask nothing more, unless something they prescribed is unclear or cannot be done.

**The owner asks for a design.** When the owner asks you to design the sequence, propose it: each part, the session it runs in, its model and reasoning, the order, what each part receives and what it returns. Set it beside the default pattern, and say what it costs and what it saves. You may also propose one unasked, when the work is clearly better served by it.

**Four limits.**

1. The owner approves an orchestration that the agent designed before it is used.
2. The agreed orchestration is recorded with the target. For a change it is in the plan's design, in its Execution direction section; one given after the plan passed changes the plan through the revision route (`change.write`). Otherwise, for a target with no plan, it is in the entry that the current action commits, with the owner's words. Nothing else stores it.
3. A departure from it returns to the owner: a different model, session, order or number of parts is proposed and approved before it is used. Repeating a part after a failure is not a departure when the orchestration says how a failure is handled; when it does not, `recovery.bounded` applies.
4. An orchestration changes who does the work and with which model. It never changes which records are written, which approvals are asked or which reviews run. A proposal that would change those is a change to the actions: say so, and route it as one.

**An unavailable model stops the work.** When a model that the orchestration names cannot be used, stop and tell the owner. Never substitute another.

**Running it.** Start each session of the orchestration with `osgk session start`, with the pair and the task that the orchestration names; the approved orchestration covers those launches. Where it names a part's session, that settles the part's context; where it says nothing, `sessions.context` applies. Commit each part's result before the next part starts, so that the sequence can be followed from the records.

**A project's own sessions.** A project that orchestrates work of its own, outside the actions, uses the same interface, and its planner session is labelled OPERATE with the operation's name.

**Kit source:**
Owner, 2026-11-16 (roadmap source direction, the three directions set while A6b was being started; roadmap item A6b, "Flexible orchestration"); the change's confirmed meaning, decision 4 (the four limits, with the two clarifications: "when you prescribe something in chat, your words are the approval; and an unavailable model stops the work and is never substituted"). The example the roadmap names is A6a's sittings table (`openspec/changes/archive/2026-11-16-design-routing-follow-ups-and-focus/`). Parts of the default pattern: `model-roles` (tiers; no substitution), the owner's Q7 answer on executor levels (`history/adopted-drafts/execute.mapping.md`, Q7, held for A4b and C1). Baseline for "A project's own sessions": `.openspec-kit/standards/harness-workspaces.md#Work sessions` and `#Work transitions inside a stage` (the work identity, `mark-planner --work-id`, `return --work-id`), drift rows DR7 and DR8.
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `sessions.orchestration`.
Made `fetched` by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20): the steps that cited it name the situation and the command.
## sessions.cleanup · Cleanup at every integration

**Status:**
draft

**Applies:**
pasted

**Summary:**
End every integration into the default branch with cleanup, after the integration is verified. Remove only what was the operation's own, list everything else for the owner with a recommendation, and keep and report whatever you could not safely remove.

**Statement:**
**When.** Every route that integrates a branch into the default branch ends with cleanup, whatever its target. Cleanup runs after the integration is verified, never before. A cleanup that fails, or that is unsure, keeps what it could not remove and reports it. It never undoes the integration or makes it fail.

**From where.** For a change's completion, the completion worker runs the integration and the cleanup from the project's primary checkout; for another route that integrates, the target's planner session runs them from there. Run no command of the cleanup inside the worktree that it removes.

**Removed without asking.** The operation removes what the integration has finished with: the integrated branch, local and remote, whichever session created it; that branch's worktree; the operation's own scratch folders; and the operation's own finished worker sessions, which are closed. No other session is closed without the owner's answer that names it: not a session of another target, and not a planner session. Before the worktree is removed, close the change's finished sessions that are still open there (`sessions.route-kinds`, "When a session has finished"); a session still in a turn there is not closed, and the worktree is then kept and reported: the closing message reports both as kept.

**Listed with a recommendation.** List every other leftover for the owner, with what it is, why it looks finished and one recommendation: remove it, or keep it, with the reason. The leftovers are other branches already merged into the default branch; worktrees whose branch is gone or merged; open sessions of closed targets; orphaned follow-ups (`osgk follow-up list --orphaned`); and proposed ideas whose origin has closed and that nothing took up. Each is removed only on the owner's answer, which releases exactly what it names: a branch by its name, a session by its name, a follow-up by its id. A plain yes releases the items that were listed and nothing else.

**The target's own planner session.** The list also names the planner session of the target that the integration finishes, with the recommendation to close it once the cleanup has reported. It is closed only on the owner's word that names it: a yes to the list that names it, or a direction to close it. Without that word it stays open.

**Never removed.** An unmerged branch, which is listed with no removal recommended; a session's files, because closing a session stops it and its record stays; untracked files; and anything outside this repository.

**When the list is shown.** If the action that integrates stops for the owner before its route, as `change.complete` does at its acceptance stop, take the inventory before that stop and show the list with the stop's own question. The stop does not wait for these answers: an item the owner leaves unanswered stays, and is listed again at the next cleanup. When the action has no owner stop, the closing message carries the whole list.

**A later answer.** The owner's reply to a list in a closing message is an ordinary owner message. Apply each answer through the same commands: `branch-cleanup --release <branch>` for a branch or a worktree, with the owner's words as the record; `osgk session close` for a session; `osgk follow-up drop` or `point` for a follow-up or a proposed idea. An item the owner does not answer stays, and is listed again at the next cleanup.

**On request.** The owner may ask for the list at any time, outside an integration. Take the same inventory with `osgk cleanup list`, show it with one recommendation per item, and apply the answer as in "A later answer". Nothing is removed without that answer, and no background process watches for leftovers.

**Report.** The closing message reports every candidate as removed, or as kept with the command's own reason, and says what became of the local default branch.

**Kit source:**
Owner, 2026-11-16 (roadmap item A6b, "Cleanup at every integration", A6a's held item H-L1 as the owner widened it); the change's confirmed meaning, decision 2 (the three classes, word for word). Baseline it starts from: today's `osgk branch-cleanup` and its release rules (`.openspec-kit/standards/operations-and-handoffs.md#Assess and clean integrated residue`: creator release for what the same operation created and finished with, owner release by exact branch); `.agents/skills/osgk-roadmap-develop/SKILL.md` (the entry inventory, the release question and the return's report: today the sweep of other leftovers runs only there; drift rows SD10 and SD11); `.openspec-kit/standards/harness-workspaces.md#Completion and retained workspaces`. It is a third moment for `osgk follow-up list --orphaned`: the amended paragraph of `routing.follow-up-outcomes`, "Cleanup", is held item H-S16 of the mapping. The replacement Definition and Effects of `branch-cleanup` are held items H-S9 and H-S10. "Removed without asking" carries the owner's answer at the early read that other sessions are closed only cautiously, with explicit approval (owner, 2026-11-16; design D5, A10). Two changes by F2: the integrated branch and its worktree are removed whichever session created them, as decision 2 has it, where today's creator release covers only what the same operation created (audit item SA-3); and the local-only route's rule of no remote query and no remote change is kept, now in `branch-cleanup`'s Effects, to which change `weight-design-catalogue` (design D4) moved it from this rule (the same standard, step 5; ledger rows complete R90b and frame R515; audit item SA-2). Three paragraphs carry the owner's answers after the audit (owner, 2026-11-16; change `design-planner-session-and-launches`, `plan-review.md`, "Execute escalation: SA-4 not fixed (design D8)"; design D5, "Owner's answers after the audit"): "From where" and "The sessions in a worktree that is removed" are N2, items 4 and 5 (audit item SA-4, replay (e)), and "The target's own planner session" is the second point of the owner's condition ("its not just a huge list of items in main checkout"), which keeps the owner's earlier answer that no planner session is closed without a yes that names it (A10). The last two sentences of "From where" and the last sentence of "Report" carry the owner's answer after the review of the delivery (owner, 2026-11-16, "approve."; the same `plan-review.md`, "Change Review round 1: possible plan change", point C; design D5, "After Change Review round 1", C). Today's cleanup fast-forwards a primary checkout only when it is not the checkout that the cleanup is called from (`.openspec-kit/standards/operations-and-handoffs.md#Assess and clean integrated residue`, step 4), and under the owner's answer after the audit the cleanup is called from the primary checkout. The reworded clause of `branch-cleanup` is held item H-S10, with clause 2 of its table. Settles A6a's held item H-L1 (`history/adopted-drafts/routing.mapping.md`). The last two sentences of "From where" are the owner's answer (a) to Q8 (owner, 2026-11-18; `roadmaps/archive/2026-11-30-action-framework-conversion/workspace/conversion/adoption/for-owner.md`, "Sessions that share the primary checkout (Q2 to Q9)"; change `adopt-placement-decision`, design D6). The first sentence of "From where" was changed by change `non-github-local-integration` (roadmap item K2), design D9 (owner, 2026-11-26: completion runs in a fresh worker session after the owner's yes, as in v1, shape B, with the simple-change exception dropped, "agre and approve"; audit rows 1, 2, 5, 6, 7 and 14; v1 `.agents/skills/osgk-change-review/SKILL.md:446-452` at `main@c2c5c5aa8`; conversion ledger row R240c) (divergence 1): the completion worker, not the planner session, runs a change's integration and cleanup.
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `sessions.cleanup`.

## sessions.another-repository · A session in another repository

**Status:**
draft

**Applies:**
fetched

**Summary:**
Start a session in another repository only after the owner's yes for that session and repository, in a verified checkout on this host. Remove sensitive detail from what it will receive first, and do not act there from this session.

**Statement:**
**Only after the owner's yes.** Start a session in another repository only when the owner has said yes to that session, for that repository. The owner's own request for such a session is the yes.

**Remove sensitive detail first.** Before anything leaves this project, remove sensitive detail from the text the new session will receive (`records.privacy`). When what you removed changes what the text says, show the owner the text before the call.

**A qualified checkout on this host.** The session starts only in a checkout on this host that is verified, from Git, to be that repository. Run that repository's own `osgk session start`, from its primary checkout. The new session starts fresh, never as a branch, and takes no authority, label or rule from this session.

**What the new session enters.** It enters that repository's own `idea.intent`; until the Governance Kit runs these actions, it uses the kit's Improvement Capture workflow (`osgk-improvement-capture`).

**Nothing returns here.** Do not wait for the new session, read it or close it. Tell the owner its name and where it runs.

**No qualified checkout.** When this host has no qualified checkout of that repository, start nothing. Give the owner the text, with the sensitive detail removed, to take there themselves.

**Do not switch.** Do not switch this session to the other repository to do the work there.

**Kit source:**
The change's confirmed meaning, decision 3 (owner, "approve", 2026-11-16, word for word); roadmap item A6b. Settles A6a's held item H-A6b-8 (`history/adopted-drafts/routing.mapping.md`); step 3 of preamble `follow-ups`, "Another repository", is held item H-S18 of the mapping. Baseline: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch` ("To open such a session in another OSGK-governed project … run that project's own helper from that project's primary checkout"; frame rows R2317 and R2319); `.openspec-kit/standards/improvement-proposals.md#Choose the repository before capture` (today the agent switches checkout itself where one is qualified, or gives a sanitized manual handoff); drift row SD5 (a session in a named place, checked before the packet).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `sessions.another-repository`. Made `fetched` by change `adopt-outcome-cards` (roadmap item M3): the preamble topic `follow-ups` names the situation and the command.
## planning.explore-stance · Explore stance

**Status:**
draft

**Applies:**
pasted

**Summary:**
For a new or ambiguous objective, sequence or solution, work it out with the owner as a thinking partner grounded in the real project. Follow no script, invent no intent, and do not press for approval before the owner has clarity.

**Statement:**
**When the stance applies.** Use it for a new or materially ambiguous objective, sequence or solution, and whenever conversational investigation would materially improve the meaning. A narrow, directly supported correction need not use it. The stance changes nothing and authorizes nothing; the action's approval step does.

**Thinking partner, not interviewer.** Follow no script, no fixed question format, no required sequence and no mandatory output.

**Ground it in the project.** Inspect the artifacts, source, tests, docs and configuration before asking a factual question, and never ask the owner to repeat what can be verified.

**Understand before writing.** Do not proceed to write without understanding what the owner wants. Ask about any ambiguity that would materially change scope, externally observable behaviour, compatibility or the definition of done, and when the context is unclear; make a reasonable assumption for a minor detail, record it in the entry, and continue. Until an approval writes it, keep confirmed decisions apart from proposed defaults and open questions.

**Stop when the owner has clarity.** Let them pause, pivot or defer; do not exhaust every branch or force a proposal. Do not invent intent, priorities or external constraints: ask when only the owner can answer.

**Kit source:**
`conversion/planning/distillation.md` G40 (R41, R109b, R130a, R178, R249–R254, R257, R258a, R258c, R259, R260, R261b, R262a, R263, R268, R270–R273, R284, R287, R288, R292, R306, R308, R321, R334–R339, R384, R389–R391, R394, R396, R478b, R937, R1152, R1158, R1170); declared in `conversion/planning/catalogue-additions.md` (M12). R260's "one at a time … batch only when the owner asks" is cut: the owner's wording of `owner.requests` governs questions and decisions alike (owner, 2026-10-25, after the 5a audit; departure D2 closed). `conversion/frame/distillation.md` G20 (R840, R841a, R893, R894, R915, R937, R1044, R1069, R1107, R1108, R1128a, R1763); the upstream skill's name and composition cut (M12). Merged 2026-10-26 (rules merge); duplicates cut are in `history/adopted-drafts/rules.mapping.md`. A2 (2026-11): "hidden coupling and reversibility" from planning G91 (R483).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `planning.explore-stance`.

## planning.explore-in-review · Explore stance in a review

**Status:**
draft

**Applies:**
pasted

**Summary:**
A review at Deep or Adversarial rigor uses the explore stance read-only, to probe premises, alternatives and coupling. It creates, captures, disposes and changes nothing.

**Statement:**
**In a review.** At Deep or Adversarial rigor a review applies the stance read-only, to probe premises, counterexamples, alternatives, trade-offs, hidden coupling and reversibility. It creates no artifact, implements nothing, captures no idea, receives no authoring conversation or private reasoning, disposes nothing and mutates no plan.

**Kit source:**
Split from `planning.explore-stance`, paragraph "In a review", by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20: a card pastes a rule whole, and a part that only some actions need is its own rule). The steps that cited `planning.explore-stance` outside the four planning actions built first cite this rule too. Its origin is that rule's Kit source: `conversion/planning/distillation.md` G40 (R41, R109b, R130a, R178, R249–R254, R257, R258a, R258c, R259, R260, R261b, R262a, R263, R268, R270–R273, R284, R287, R288, R292, R306, R308, R321, R334–R339, R384, R389–R391, R394, R396, R478b, R937, R1152, R1158, R1170); declared in `conversion/planning/catalogue-additions.md` (M12). R260's "one at a time … batch only when the owner asks" is cut: the owner's wording of `owner.requests` governs questions and decisions alike (owner, 2026-10-25, after the 5a audit; departure D2 closed). `conversion/frame/distillation.md` G20 (R840, R841a, R893, R894, R915, R937, R1044, R1069, R1107, R1108, R1128a, R1763); the upstream skill's name and composition cut (M12). Merged 2026-10-26 (rules merge); duplicates cut are in `history/adopted-drafts/rules.mapping.md`. A2 (2026-11): "hidden coupling and reversibility" from planning G91 (R483).

## planning.minimum-sufficiency · Minimum sufficiency

**Status:**
draft

**Applies:**
pasted

**Summary:**
At every planning and implementation decision, choose the smallest complete result and design, and show what you removed and why. Add nothing speculative, and never call a result smaller when it weakens required behaviour, safety, delivery, documentation or proof.

**Statement:**
**Smallest complete result.** At every planning and implementation decision, choose the smallest complete result, from objective to outcome and then from outcome to plan, and the smallest design that meets current requirements and observed constraints, with direct implementation. Add an abstraction, feature, configuration, compatibility path, infrastructure or extension point only for a current requirement, demonstrated reuse or a stable boundary (security, external-system volatility, operational isolation) that makes it clearer or safer. Prefer the path least disruptive to the existing repository: work within its structure and patterns, and keep any refactor proportional to its benefit to the objective. Smallest does not mean only ever adding: where a refactor or redesign would bring a demonstrable improvement, weigh that benefit against its cost and disruption. Include it when it serves this objective, and otherwise propose it as its own idea.

**The comparison.** Name the underlying need and the first useful complete outcome. Set beside the candidate the smallest credible complete outcome and the smallest credible complete plan: an incomplete partial control is not a lower bound, and neither is an obviously oversized service, framework or platform. Classify each material addition as necessary now, owned elsewhere, optional and deferred, or a separate outcome that needs its own owner decision. Remove or route unsupported work.

**Before each approval.** Show the credible baseline or baselines, the material differences, the work removed or routed, and the concrete reason for each retained complexity. Omit categories with no material result, but a bare claim that the comparison ran or that the result is minimal does not count. Do this in proportion: a narrow correction needs a brief comparison of its few material differences, and a consequential plan needs enough detail to make its lower bound credible.

**Repeat when the result grows.** Repeat the affected comparison whenever feedback, evidence or correction materially expands the outcome, the plan, the proof, the risk, compatibility, the infrastructure, state, recovery, environment coverage, the sequence allocation or the lasting burden.

**Not minimum files or words.** Minimum sufficiency is not minimum files, tasks, tests, components or words. A smaller candidate that weakens required behaviour, safety, delivery, documentation or truthful proof is not sufficient. Keep all work needed for complete and safe delivery, documentation and truthful proof, and exclude optional generality, infrastructure, compatibility, migration breadth and extensibility that no current requirement or evidence-backed near-term consumer needs.

**Kit source:**
`conversion/planning/distillation.md` G41 (R43b, R43c, R43g, R129b, R129d, R206, R519a, R592–R598a, R601b, R602a, R650, R818, R858, R859, R891–R894, R947, R954, R987, R1062, R1063); the first four paragraphs are the owner's wording, kept, with the frame's design conditions folded into the second. `conversion/frame/distillation.md` G21 (R778–R788, R1902c); the standard's scope sentence is the rule's Applies. Merged 2026-10-26 (rules merge).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `planning.minimum-sufficiency`.

## planning.sufficiency-after-approval · Minimum sufficiency after approval

**Status:**
draft

**Applies:**
pasted

**Summary:**
Implement the smallest implementation that completely satisfies the approved plan, and restore accepted behaviour without being asked. A review inspects the producer's comparison, treats a bare claim of minimality as a finding, and keeps complexity whose concrete reason holds.

**Statement:**
**The smallest implementation.** At implementation, choose the smallest implementation that completely satisfies the approved requirements, tasks, safeguards, documentation and proof; record why complexity the plan requires is necessary, and send a result that would change the plan to review.

**Restoration needs no request.** When accepted requirements already define the intended behaviour, treat a violating implementation as restoration and remove unsupported specification or documentation effects without waiting for the owner to ask for simplicity.

**In review.** Identify complexity that can be removed without losing required behaviour. A review inspects the producer's comparison and its evidence rather than repeating it. A bare conclusion that the result is already minimal, alternatives that are all obviously incomparable, a comparison without consequences, later-item or optional work absorbed without a comparison, and objective drift are findings. Complexity needed for correctness, security, permissions, recovery, compatibility, migration, documentation or truthful proof is kept while its concrete reason holds, and nothing is removed merely to reduce a count. When `review.dispose` accepts a correction that materially changes protected meaning, the affected comparison is made again before the correction is routed. An immaterial wording repair, or a restoration of meaning already reviewed, triggers no comparison, and a bare assertion that the corrected plan is still minimal satisfies none.

**Kit source:**
Split from `planning.minimum-sufficiency`, paragraphs "The smallest implementation", "Restoration needs no request", "In review", by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20: a card pastes a rule whole, and a part that only some actions need is its own rule). The steps that cited `planning.minimum-sufficiency` outside the four planning actions built first cite this rule too. Its origin is that rule's Kit source: `conversion/planning/distillation.md` G41 (R43b, R43c, R43g, R129b, R129d, R206, R519a, R592–R598a, R601b, R602a, R650, R818, R858, R859, R891–R894, R947, R954, R987, R1062, R1063); the first four paragraphs are the owner's wording, kept, with the frame's design conditions folded into the second. `conversion/frame/distillation.md` G21 (R778–R788, R1902c); the standard's scope sentence is the rule's Applies. Merged 2026-10-26 (rules merge).

## planning.outcome-fidelity · Alignment

**Status:**
draft

**Applies:**
pasted

**Summary:**
Plan, build, prove and accept against the result the owner confirmed, and say what every partial or negative result means for it. Finished tasks prove nothing about the result; never shift work to the user silently or treat supporting work as an outcome of its own.

**Statement:**
**The confirmed result governs.** Every change has a result the owner confirmed. Plan every requirement and prerequisite that result needs, and include all authorized work in the plan.

**Only the owner refines the outcome.** Only the owner refines the confirmed outcome, through the planning correction route. Requirements, safeguards or implementation convenience never change it silently.

**Supporting work serves its objective.** Supporting work (prerequisites, split changes, helpers, proof work and apparatus) serves the objective that made it necessary. Wherever it is planned or reviewed, keep that objective, why the work was discovered, the relevant requirements and its stopping conditions. Moving it into another file, component, sequence item or change does not make it a separate outcome, and work that is not useful on its own stays in the change that needs it. It may be its own sequence item or change only under the conditions `planning.change-boundaries` states, and the separate piece still preserves the original objective, the discovery reason, the relevant requirements and the stopping conditions. Making it an outcome, or a durable capability, needs useful value now (current users, immediate risk reduction) and the owner's explicit approval; separate scheduling, technical usefulness or possible later reuse is not enough. Proof apparatus (fixtures, validators, scorers, recovery, proof venues and evidence-only helpers) inherits the objective, value, effort boundary, next usable state and stopping conditions of the decision it serves.

**The burden boundary.** When the change materially affects how a user or operator works, or promises setup, automation, migration, recovery, simplification or less operational burden, state with only the detail that protects the promise: where the user starts and what they should be able to accomplish, the important interaction, the reproducible work the system must do, the actions that genuinely need the user (approval, attended authentication, entering an unavailable secret, an institutional decision), and the work that must not shift back to them. Never make it a form for a trivial change. Observable, derivable or restorable state never becomes a user input because manual transcription is possible.

**The early real-use check.** Plan the cheapest authorized early check starting where the real user or operator starts, continued far enough to expose missing requirements and work shifted to the user; a minimal read-only check from end to end may be enough. Never perform unsafe, private, privileged, destructive or unauthorized effects for it. A test of one part proves that part, not the complete workflow or the promised reduction of burden.

**Kit source:**
`conversion/planning/distillation.md` G42 (R68f, R564, R565a, R565c, R567, R579a, R580a, R581, R583–R589a, R603, R853a), G43 (R43d, R605–R607, R609, R610, R658, R815, R872, R895, R896), G44 (R68h, R569–R577). `conversion/frame/distillation.md` G22 (R743b, R1737, R1902a, R2005–R2008, R2014, R2089, R2090); "roadmap objective or standalone owner objective" cut (M2). Merged 2026-10-26 (rules merge).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `planning.outcome-fidelity`.

## planning.fidelity-in-delivery · Alignment in delivery

**Status:**
draft

**Applies:**
pasted

**Summary:**
Work the plan requires stays unfinished until it is done, and every partial or negative result is read against the confirmed outcome before acceptance. Pause before an unexpected problem becomes a task for the user, and treat later owner evidence that a passage was hard to understand as a finding.

**Statement:**
**Unfinished until done.** During execution, work the plan requires stays unfinished until it is done: finishing a task or a part proves nothing about the result.

**Read every result against it.** Before acceptance or completion, say what each important partial, negative, stopped, inconclusive or not-applicable result, or other terminal result, means for the confirmed outcome, in proportion: one clear sentence for a small change, never a new artifact or fixed fields. A change that does not achieve its outcome stays unfinished unless the owner grants an exact completion override. Recording a discovery, stopping, or obtaining a waiver does not prove the outcome; a waiver records what remains unresolved, its risk and its limitation.

**Pause before shifting work to the user.** Pause before turning an unexpected real-use problem into a user task or proof of completion: a missing requirement, a new manual input for what the system could observe, calculate or restore, a returning workaround, a safeguard that shifts reproducible work to the user, or an acceptance that could pass without the important interaction. Any of these means the design may not preserve the outcome. If that evidence could change the outcome or the plan, send it through `review.dispose`; existing security, permission, privacy, recovery, refusal and experiment-integrity requirements stay controlling.

**Comprehension failures are findings.** Later owner evidence that a passage was materially hard to understand is counterevidence to its earlier usability claim and re-enters the correction route. It is a comprehension failure, not a style preference; it grants no edit authority by itself and leaves unaffected evidence valid.

**Kit source:**
Split from `planning.outcome-fidelity`, paragraphs "Unfinished until done", "Read every result against it", "Pause before shifting work to the user", "Comprehension failures are findings", by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20: a card pastes a rule whole, and a part that only some actions need is its own rule). The steps that cited `planning.outcome-fidelity` outside the four planning actions built first cite this rule too. Its origin is that rule's Kit source: `conversion/planning/distillation.md` G42 (R68f, R564, R565a, R565c, R567, R579a, R580a, R581, R583–R589a, R603, R853a), G43 (R43d, R605–R607, R609, R610, R658, R815, R872, R895, R896), G44 (R68h, R569–R577). `conversion/frame/distillation.md` G22 (R743b, R1737, R1902a, R2005–R2008, R2014, R2089, R2090); "roadmap objective or standalone owner objective" cut (M2). Merged 2026-10-26 (rules merge).

## planning.protected-meaning · Protected meaning

**Status:**
draft

**Applies:**
pasted

**Summary:**
Before any write that establishes or changes the agreed intent, explain it to the owner and get their confirmation; write only what was confirmed. Never take meaning from silence, interest or general feedback, and never let a finding, evidence or a correction quietly redefine it. An approval at a stop accepts every recommendation presented there, unless the owner excludes one; a point presented without a recommendation is asked again, alone, or dropped.

**Statement:**
**What protected meaning is.** Protected meaning is the planning intent the owner has agreed: the settled consequential intent and constraints preserved by current approval. It starts as an idea's objective and grows, through the idea's meaning and the plan, into a governed change. It defines and constrains what agents do. It is recovered from the artifacts and the recorded owner decisions, never from conversation memory, and it changes only through the owner's approval. An unaccepted finding or recommendation stays advisory, and delivery evidence never silently redefines intent.

**What an approved plan protects.** Every settled consequential element of an approved plan is protected, from its outcome, audience, requirements, behaviour, architecture, ownership, interfaces, state and data flow, tools, packages, mechanisms, dependencies and sequence to its security, permissions, privacy, migration, failure, recovery, rollback, operations, documentation ownership, evidence, acceptance, constraints, non-goals, assumptions, rationale and rejected alternatives. A correction is material when it changes a settled decision and can materially affect one of those consequences. A low-level choice deliberately left open stays the step's discretion while credible alternatives are materially equivalent.

**Confirm before writing.** Before writing anything that establishes or materially corrects protected meaning, develop the result in conversation, explain it so the owner can understand and confidently confirm or correct it, and stop for that confirmation. An earlier exact direction that already confirms the complete meaning and sequence stands in for it; feedback or a general direction such as "address these comments" approves no interpreted result. Read-only work, and writes that only record research, evidence or progress, need no confirmation: they can inform the protected meaning, but never change it.

**What the explanation conveys.** The practical recommendation, the intended result and why; the evidence, assumptions, unresolved points, alternatives and limitations that matter; the meaning that changes and the meaning, boundaries and non-goals that stay; the governing objective; the owner of the write; the affected artifacts and the material consequences for dependencies, risk, documentation, evidence, acceptance and sequence; material uncertainty and its consequence; the effects of the write, the planning effects and mutation surfaces, and what it does not authorize; and the exact decision asked and the proposed route. Use no fixed headings or length. An inventory of affected surfaces is not the explanation while the owner still has to translate the recommendation or discover what changes and what stays. Never reproduce complete file content to obtain approval.

**What is not consent.** Silence, answers to design or clarifying questions, interest, and acceptance of a batch of recommendations are not consent to write. Keep the write confirmation separate from discovery questions; the owner decides, so offer and move on.

**Write only what was confirmed.** After confirmation write only the disclosed result. A materially different result, file set or effect, or a correction after approval that could change the recommendation, the evidence's meaning, the outcome, boundaries or effects, needs a new approval before it is applied.

**Readable to the owner.** A substantial protected entry lets the owner understand the practical outcome, boundaries, authority, risks, acceptance basis, decision requested and correction route without knowing the governance machinery: the practical problem and result first, specialist terms defined before use, a concrete example where abstraction would hide a decision, and what the owner must assess kept apart from implementation detail. Proportionately, with no universal template, vocabulary or readability score.

**Wording corrections.** Meaning-preserving wording and organization corrections follow the owning action's authority. A possible change to protected meaning, behaviour, permission, architecture, safety or another governed boundary uses the confirmation or correction route.

**The pattern.** An objective, a sequence and the meaning of a change are each settled in the same way. Develop it with the owner, and check it against the list on the action's card. Stop, and explain it as this rule says. Approval is the owner's explicit yes to what was presented, in their own message. Write exactly what was approved. Then compare what was written with what was approved.

**The self-check.** The record of each of the three has a Self-check section. Fill it after the write: what you checked, what is uncertain, and how the result differs from what was approved. The route refuses the record while the section is empty.

**Kit source:**
`conversion/planning/distillation.md` G45 (R226, R262b, R331, R392b, R392c, R467b, R487–R489, R491–R493, R495, R505a, R505c, R507a, R520b, R527, R528a, R529a, R529c, R1076); the first paragraph and the no-confirmation clause are the owner's wording, kept. `conversion/frame/distillation.md` G23 (R740a, R1733, R1762b, R1809, R1810, R1813a, R1817b, R1894, R2016). Merged 2026-10-26 (rules merge). Applied to idea.intent (owner, 2026-11-02, A3: B1 input, B1b H1): for an objective, the protected meaning is its shape (outcome, boundaries, done items, measures).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `planning.protected-meaning`.
Changed by change `fix-and-prove-v2-gaps` (roadmap item K3), design D2; the owner's confirmation of 2026-11-27 and the K3 review record are the sources. It adds the sentence that a bare approval answers only the stop's main question.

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
- can prove the result it actually delivers through its primary real-use scenario, without pretending the original objective is complete;
- keeps its important owner decisions, failure risks, proof, rollback and reconsideration point together;
- can be implemented, documented and proved in one governed execution without an artificial stop;
- leaves no unusable, misleading or predictably unsafe state.

**Kinds of task do not split.** Research, architecture, implementation, documentation, tests, refactoring and migration belong in the change when they close that one outcome; do not split supporting work because it is a different kind of task. Combine a deliverable with its downstream outcome when it has no standalone present value, cannot be used or proved honestly alone, and exists only to enable it. An enabling capability may be separate when it is independently usable and provable now, reduces a present operational or safety risk, has several current consumers, or has a material reason for separate delivery; "reusable later" is not enough.

**When to split.** Split outcomes when each can succeed, provide present value, be accepted and be delivered safely without the other, or when parts need independent owner decisions, can be deferred separately, have materially different failure risks, proof or rollback, or reconsideration points, serve unrelated primary real-use scenarios, or cannot be implemented and proved coherently in one execution. Keep parts together when separation would create an unusable or unsafe intermediate state, a risky double migration, a broken atomic transition, or proof that depends on pretending the other part is complete; the combined change must still meet every criterion. Task count, file count and estimated size are warning signals, not quotas.

**When it is a sequence.** A sequence is for one functional outcome with an identified audience that needs several sequenced changes and decisions that must stay durable across them. Research or architecture inside one sufficient change does not by itself need one.

**Supporting work as a separate change.** Supporting work may be a separate change only when combining it would create a material authority, safety, permission, rollback, recovery, delivery, risk or proof problem. The separate change delivers one coherent, safe result that can be implemented, reviewed and proved on its own, and it preserves the stopping conditions. Its proposal records the original objective and why the work was discovered, and its design explains why separate delivery is needed and which original requirements still apply.

**A finding creates no scope.** A review finding creates no scope or authority: a separate outcome it reveals is a new idea, routed through the owner, not an expansion of the reviewed target.

**Kit source:**
`conversion/planning/distillation.md` G46 (R418b, R519b, R612–R620, R622, R623, R625–R631, R642, R646, R647, R853b, R938). `conversion/frame/distillation.md` G18 (R1838, R1902b, R2010b, R2088); "return to Roadmap Develop" cut (M2). Merged 2026-10-26 (rules merge).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `planning.change-boundaries`.

## planning.unique-meaning · Recommend unique, differentiated meaning per target

**Status:**
draft

**Applies:**
pasted

**Summary:**
Where a target overlaps or closely relates to another, recommend modifying, expanding or splitting so each piece of meaning lives in one target. Sequence concurrent changes that could collide, or test them together, before anyone relies on them.

**Statement:**
**Express meaning once.** Where a target overlaps or closely relates to another, recommend modifying, expanding or splitting so that each piece of meaning lives in one target. Compare meaning, not names: classify a candidate as overlapping (the same problem or outcome, or one would materially strengthen the other), related but separate, or unrelated. Overlap with an existing idea or change adds meaning to that target through its own governed update, never a competing target.

**More than one owner.** When an observation overlaps more than one owner and their routes conflict, name each part and its owner and recommend one route with its reasons and the main alternative: split each part to its owner, consolidate it whole into the larger target, or give it to one owner.

**Overlapping active changes.** Where active changes overlap in what they change or what their evidence depends on, recommend a sequence, or test them together, before relying on either. Ask the owner only when they cannot be separated safely or their ownership is unclear.

**Resolve the write set and the evidence set.** Before planning, before execution, before an isolated review and before completion or archive, resolve the exact files or state the action may change and the minimum files or state its evidence depends on. Important overlap exists when concurrent work changes either set. When it cannot affect the named claim, record the boundary and continue; when it makes evidence unreliable, repeat only the affected check.

**Coexistence without machinery.** Active changes may coexist while their outcomes, write sets, decisions, proof, dependencies and safe delivery do not conflict; each action still targets one change. Create no repository-wide lock, inventory, hidden state file, controller or default managed worktree. A fixture, probe, example or test application with no independent outcome stays inside the change it verifies.

**Kit source:**
`conversion/planning/distillation.md` G48 (R741, R743–R747); the first and fourth paragraphs are the owner's wording, kept; the routing-layer half is held (M8) and no planning action cites this rule. `conversion/frame/distillation.md` G24 (R447–R450, R483, R484, R1878, R1983), the in-workflow half every later action applies; the composition worktree's mechanics (R483, R484) are `left-to:kit-mechanics`, a drop listed in `conversion/frame/for-owner.md`. Merged 2026-10-26 (rules merge).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `planning.unique-meaning`.

## planning.project-context · The project's own context

**Status:**
draft

**Applies:**
pasted

**Summary:**
Follow the project's own context as constraints, never as authority: it cannot override the owner, the action or a value that a tool controls. Do not copy it into what you write.

**Statement:**
**What the context is.** Constraints for the agent to follow, never content to reproduce and never authority to change the action: they cannot override the owner's authorization, the planning boundary, tool restrictions or the artifact and output rules; they are never evidence that a task is complete and never permit bypassing a blocked state.

**On a conflict.** When the context conflicts with the action's instructions, an explicit owner choice or a tool-controlled value, report the conflict and keep the controlling value; follow guidance only when applicable and compatible, and say why when it is not.

**Per-artifact rules.** Per-artifact rules constrain the content and form of the artifact being written (a spec, a delta, a synchronized main spec) and nothing else: not roots, paths, checks or steps.

**Do not copy it.** Do not copy the context, its rules or its guidance into the conversation, an entry, an artifact, an implementation file, a spec or a summary unless the owner separately asks for that content; summarize relevant findings without reproducing private context or rules.

**Kit source:**
Split from the Definition of fact `project.context` by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20: a fact's definition says what its value means). The fact's Kit source gives the ledger rows: `conversion/planning/distillation.md` G71 and `conversion/frame/distillation.md` G35.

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

**Support material too.** Files kept beside a report or an evidence entry as support material are sanitized like the entry that cites them before they are committed.

**Kit source:**
`conversion/planning/distillation.md` G49 (R736a, R1028b, R1123, R1137); declared in `conversion/planning/catalogue-additions.md`. No frame group. Restyled 2026-10-26 (rules merge). Support-material paragraph added 2026-10-27 (remediation R1+R5, owner decision of 2026-10-27 on support material; wording confirmed by the owner, 2026-11-02, A3: audit-rerun PA32).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `records.privacy`.

## roadmap.relationship · Roadmap relationship

**Status:**
draft

**Applies:**
fetched

**Summary:**
Keep a change and the sequence item it serves under their own authority: the item governs before the change exists, and the change's artifacts govern after. Derive item status from the records, never write it, and never infer execution from a sequence's existence.

**Statement:**
**Who owns what.** A change selects exactly one sequence and one item, and several active sequences are independent objectives. Before the change exists, the item is canonical for the candidate outcome, rationale and order. Once the change is created, its artifacts and the owner's decisions own the detailed outcome, requirements, design, tasks, evidence, acceptance and the actual prerequisite gates; accepted specs own accepted behaviour; and no detail or plan correction is synchronized back into the sequence.

**The origin entry is attribution.** The origin entry records the item at the sequence commit read, the decisions, the genuine constraints, dependencies and predecessor evidence, and any planning-only exception. A later sequence revision or a deferred reconciliation never retroactively invalidates the change or reclassifies it as standalone, and the sequence imposes no recurring freshness or stability gate on it.

**Status is derived, never written.** An item's status follows from the records (`sequence-status`): the origin entry alone makes an item underway, and the completion entry alone makes it delivered, except that an item no origin entry names is delivered once the change its `change:` line names is archived without a ledger, as a change governed before origin entries existed is. Write no sequence status, command or link in any planning or change route, except an item's `change:` line, which only a governed sequence update writes, and only for a change archived without a ledger. Statuses neither qualify nor block planning, execution, review or completion; independent parallel candidates are expressed through dependencies, not status.

**Dependencies and planning ahead.** The change executes only when its item's real dependencies are met. It may be planned ahead of an unmet prerequisite only with the owner's planning-only authority, naming the target, the missing prerequisite, the reason, the planning-only effect and the later condition for going further. Never infer execution permission from a sequence's existence, and never treat missing evidence as supplied.

**An unapproved sequence.** A sequence not yet approved, or pending review, may inform planning only with the owner's authorization, attributed with its source, commit and limits and never represented as approved. A necessary unresolved choice stops only the action that depends on it. Missing or ambiguous sequence evidence stops the dependent effect without assuming another source. Independent dependency-ready items may be active together, each change targeting one item, after material overlaps are resolved.

**No change action moves the sequence.** No change action activates an item, selects a successor, or realizes or abandons the objective. Changing an item's result, scope or order goes back through `idea.propose-sequence` for the owner's approval. Every review checks whether the change still fits its item and whether what was learned changes the sequence. Completion writes only its completion entry.

**Realization is the owner's.** Realization of the sequence's objective is the owner's answer at the last item's completion, in `change.complete`'s acceptance stop, read against the derived statuses. Accepted delivery is evidence for it, never the disposition itself, and abandonment never claims realization.

**Sequence impact of a correction.** For every accepted correction that could change the plan's or the sequence's meaning, `review.dispose` also classifies the sequence impact: none; the current item's result, scope or dependencies; or the sequence itself. The disposition includes it, with its evidence, the authority it needs and the route. A sequence correction reaches `idea.propose-sequence`.

**Kit source:**
`conversion/planning/distillation.md` G53 (R68b, R68e, R661b, R672b, R678, R689a, R689b, R690a, R690b, R690c, R693, R807b, R824b, R924b, R925, R956, R1004–R1006, R1008); status derived: owner 2026-10-25, after the 5a audit (R1201, R1202). `conversion/frame/distillation.md` G30 (R1769). Merged 2026-10-26 (rules merge). Realization moved from the last item's delivery review to `change.complete`'s acceptance stop 2026-10-27 (remediation R1+R5, audit PA7).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `roadmap.relationship`.
Made `fetched` by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20): the steps that cited it name the situation and the command.
## roadmap.sequencing · Sequencing

**Status:**
draft

**Applies:**
pasted

**Summary:**
Propose the fewest bounded, independently useful changes that reach the objective, ordered only by real dependencies, for the owner to approve as one journey. Add no item for ceremony, and do not reuse an old approval for a different sequence.

**Statement:**
**The minimum viable sequence.** Propose the fewest bounded change candidates likely to achieve one objective. Each item has one coherent outcome, one primary real-use scenario, one clear sequencing reason and explicit boundaries, fits one governed execution, and delivers a useful complete outcome needed for the objective. Creating an item does not show that the work is useful on its own, and no item exists for ceremony.

**Supporting work as an item.** Supporting work that is not useful on its own may stay a separate item only when combining it would create a material authority, safety, permission, recovery, delivery, risk or proof problem. It stays tied to the original objective and must be safe to deliver and review alone.

**Order by real dependencies.** Sequence items only by real dependencies: when outcomes, write sets, decisions, proof or safe delivery depend on one another. Identify material conflict surfaces, and say when items can proceed independently, through each item's dependencies rather than status.

**One approval for the journey.** The owner approves the whole conditional journey at once (the sequence and the first item), and an earlier approval is reused only when it covers the same sequence exactly.

**Kit source:**
`conversion/planning/distillation.md` G54 (R129c, R644b, R649a, R651, R661a, R939, R963, R1003). No frame group. Restyled 2026-10-26 (rules merge).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `roadmap.sequencing`.

## research.sources-and-depth · Research sources and depth

**Status:**
draft

**Applies:**
pasted

**Summary:**
Start research from the decision it must settle, use the cheapest sources that can settle it, and stop when it has; no research is a valid answer. Inspect the real project first, and treat findings as inputs, never as authority.

**Statement:**
**Start from the decision.** Start from the decision the research must settle, and scale its scope, depth and sources to that decision and to the complexity, importance and scope of the objective. No research is a valid answer, and a question already resolved by authoritative project evidence needs none. This applies, with the other research and evidence rules, in any action where facts, ambiguity, risks or competing approaches can change the result, and whenever a claim, alternative or recommendation is developed or assessed, not only in planning.

**Inspect the real project first.** Before relying on analogy or external sources, inspect the project: source, configuration, tests, documentation, history, accepted specs, active plans, recorded decisions, rejected paths and observed behaviour, and map the relevant architecture, integration points and hidden complexity. Learn which operational sources are available and authorized from the project's own instructions; never assume access or require an inventory, and use only the evidence clearly relevant.

**External research.** Use external research when current tools, APIs, standards, security, integrations, unfamiliar domains, disputed practice or external consensus can materially change the decision; never browse to make routine work look researched. Prefer current primary evidence, and when consensus matters compare independent authoritative sources rather than one summary or popularity.

**Budget and stop.** Set a budget for each question (for example 30 minutes, 10 sources, one experiment). Use the smallest relevant evidence set, look for counterevidence, and state uncertainty and limitations. Stop when the question is answered to the confidence the decision needs, when the budget is spent, or when more searching is unlikely to change the decision. Return what was found, with confidence and what remains open.

**Inputs, not authority.** Research and evidence are inputs, never authority, and grant no permission for any access, collection, retention, disclosure or effect (`owner.authority`).

**Kit source:**
`conversion/planning/distillation.md` G55 (R42, R130b, R174–R176, R275, R276, R278, R395, R398–R401, R402a, R432a, R469, R470a, R472b, R473b, R478a, R723, R725, R726, R810a, R828, R829, R950, R961, R962, R1033, R1037, R1043, R1094, R1100, R1101, R1166); the opening sentence, the sources paragraph and the budget-and-stop paragraph are the owner's wording, kept, with the kit's conditions folded in. No frame group. Restyled 2026-10-26 (rules merge).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `research.sources-and-depth`.

## research.credible-choices · Credible choices

**Status:**
draft

**Applies:**
pasted

**Summary:**
Develop a decision to the depth its consequence, uncertainty and reversibility warrant. Compare only the alternatives evidence can tell apart, and end with a recommendation the evidence supports.

**Statement:**
**Scale to the decision.** Develop a decision to the depth its consequence, uncertainty and reversibility warrant. A direct, reversible decision may need only its project basis and conclusion. A consequential or ambiguous one compares only the credible alternatives that evidence can tell apart, including the existing or no-action baseline, build versus reuse, and minimal versus durable routes where they fit. Require no option quota, no brainstorming ceremony, no unsupported novelty, and no external research when direct project evidence already resolves the choice.

**Narrow through evidence.** Narrow through evidence rather than preference. State the preferred option, why it fits the owner's goals, and the alternatives with their trade-offs; recommend the simplest or safest approach that fits the evidence, even against an initial assumption.

**Research decides no scope.** Research establishes which alternatives are credible and what the evidence supports; it never decides how much work is approved.

**Kit source:**
`conversion/planning/distillation.md` G56 (R261a, R280–R283, R404, R406, R412, R413a, R417b, R418a, R1091, R1102). No frame group. Restyled 2026-10-26 (rules merge).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `research.credible-choices`.

## evidence.validate-relative-to-claim · Validate relative to claim

**Status:**
draft

**Applies:**
pasted

**Summary:**
Rest every claim on evidence you actually inspected, that fits the claim, and report its provenance, applicability and limits. Never pass off external support or a tool's state as local proof, a lower-level pass as a higher-level one, or a skipped check as a pass.

**Statement:**
**Validate against the claim.** Rest every claim on evidence you actually inspected and that fits the claim. For material external evidence, check its provenance, its date or version, its fit to the claim and its applicability to the project's version, environment, audience and constraints, and look for counterevidence. Check its quality and independence, or corroborate it, when the consequence or a dispute warrants it. External evidence establishes only the external fact or bounded inference it directly supports.

**External basis apart from local proof.** A claim about current project behaviour, compatibility, feasibility, compliance or outcome needs the cheapest faithful project inspection or authorized local validation before it counts as locally supported. When that is unavailable or unauthorized, keep the external basis and state the unresolved local limitation.

**Observed apart from inferred.** Keep direct evidence apart from assumptions, desired outcomes, recommendations, owner decisions, rejected paths and unresolved questions, and record each source's date or version, applicability and limitation. Keep evidence's meaning, provenance, uncertainty and limitations rather than flattening it into a score: report a claim as supported within tested conditions, contradicted, inconclusive or superseded. When evidence cannot be shared, preserve the limitation rather than claim reproducibility.

**Levels of claim.** Implementation correctness, prototype feasibility, human assertion and apparatus qualification do not by themselves establish outcome value, causality, production fitness or generality. A passed lower-level claim never proves a higher one, and a higher-level failure never erases bounded lower-level evidence. Approval, waiver or authority never qualifies a runtime-dependent claim; permission only enables the observation.

**A tool's state is context.** In every review and verification, a tool's state or instruction (the CLI's task state, a validator's pass) is context, never a verdict on the claim.

**Kit source:**
`conversion/planning/distillation.md` G57 (R180b, R402b, R403, R407b, R413b, R414–R416, R420, R421a, R430b, R736b, R863, R993, R1028a, R1073, R1092, R1104, R1107, R1125, R1139). `conversion/frame/distillation.md` G11 (R1282a, R1290–R1292, R1297, R1298, R1305b, R1328, R1356, R1358, R1367, R1388); the verify skill's check names and cell formats cut (the review entry's lines carry results); pass 5b moved the scope clause into the first sentence (AU7) and added R1290's, R1298's and R1356's cases (AU6). Merged 2026-10-26 (rules merge).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `evidence.validate-relative-to-claim`.

## evidence.skipped-checks · Skipped checks

**Status:**
draft

**Applies:**
pasted

**Summary:**
Keep "not applicable" apart from "not verified", and check only what the evidence supports. A check that was not verified, or only partly, counts as skipped, and no readiness is claimed while one is.

**Statement:**
**Not applicable versus not verified.** Keep "not applicable" (a check the plan does not define, an artifact intentionally skipped, or the correctness checks of a change that only removes or renames requirements) apart from "not verified" (an applicable check whose evidence is missing or unusable). Leave "not applicable" out of the count of skipped checks and out of the readiness assessment. Check only what the evidence supports, and mark the rest not verified with the specific reason. When the tasks are the only usable artifact, only task completion is verified. A partially checked input set is not a fully verified check, nonzero totals alone establish no evaluable items, and an unchecked rename never counts as passing.

**A skipped check never passes.** Treat every not-verified or partially verified check as skipped in the final assessment, and report removals and renames separately from the implemented requirements. When any check was skipped, claim no readiness: say what was found in the checks that ran, and which checks were not verified and why.

**Kit source:**
Split from `evidence.validate-relative-to-claim`, paragraphs "Not applicable versus not verified", "A skipped check never passes", by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20: a card pastes a rule whole, and a part that only some actions need is its own rule). The steps that cited `evidence.validate-relative-to-claim` outside the four planning actions built first cite this rule too. Its origin is that rule's Kit source: `conversion/planning/distillation.md` G57 (R180b, R402b, R403, R407b, R413b, R414–R416, R420, R421a, R430b, R736b, R863, R993, R1028a, R1073, R1092, R1104, R1107, R1125, R1139). `conversion/frame/distillation.md` G11 (R1282a, R1290–R1292, R1297, R1298, R1305b, R1328, R1356, R1358, R1367, R1388); the verify skill's check names and cell formats cut (the review entry's lines carry results); pass 5b moved the scope clause into the first sentence (AU7) and added R1290's, R1298's and R1356's cases (AU6). Merged 2026-10-26 (rules merge).

## evidence.exploratory-vs-confirmatory · Exploratory vs confirmatory

**Status:**
draft

**Applies:**
pasted

**Summary:**
Before presenting work as confirming a claim, freeze the claim, its prediction and its criteria before results are known. Say when evidence that generated a claim is reused for it; otherwise call the work exploratory.

**Statement:**
**Developing is not testing.** Distinguish developing a claim from testing it: say which observations helped generate a claim and disclose when reusing that evidence weakens its confirmatory meaning.

**Freeze before results.** Before representing later work as confirmatory, freeze, proportionately and before results are known: the claim, its audience or context and the predicted observation; the material conditions and any baseline; the criteria for support, contradiction and an inconclusive result; the development evidence reused and its limitation; the decision the result can change and the conditions to reconsider or stop; and the authority the observation needs.

**Otherwise it is exploratory.** Without that pre-result basis, label the observation exploratory and never reconstruct a prediction after seeing the result.

**Kit source:**
`conversion/planning/distillation.md` G58 (R423–R429, R430a, R1093, R1105, R1106). No frame group. Restyled 2026-10-26 (rules merge).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `evidence.exploratory-vs-confirmatory`.

## evidence.least-elaborate-method · Least elaborate method

**Status:**
draft

**Applies:**
pasted

**Summary:**
Settle each decision with the least elaborate safe and faithful evidence that can settle it, from inspecting current state up to a scored experiment. Reassess proof work when it stops yielding evidence or starts to displace the outcome.

**Statement:**
**The order of methods.** Use the least elaborate safe and faithful evidence that can resolve the decision, in this order when each can answer the claim: accepted evidence or current-state inspection; a focused deterministic or static check; a bounded real-use or operator smoke observation; an affected integration check; a synthetic fixture or harness; a controlled scored experiment. The order never permits skipping a prerequisite safety, permission, privacy, correctness, recovery or integration check, and a named shared-runtime, release, destructive-recovery, migration, security or permission risk still receives the broader proof its contract requires.

**When an experiment is chosen.** A controlled scored experiment is chosen only when the decision needs comparison or causal attribution that cheaper methods cannot give (`evidence.experiments`). Uncertainty, agent involvement, reproducibility, available apparatus or the ability to write a scorer never justify one alone.

**Kit source:**
`conversion/planning/distillation.md` G59 (R68q, R433a, R442, R814, R871, R1098, R1099, R1113–R1115). No frame group. Restyled 2026-10-26 (rules merge). `conversion/change/distillation.md` G21 (R69r, R149–R158a, R164, R166, R167a, R167c): the agent-behaviour and named-risk paragraphs and the sunk-effort sentence added 2026-10-27 (change pass 4b).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `evidence.least-elaborate-method`.

## evidence.proof-work · Proof work in a change

**Status:**
draft

**Applies:**
pasted

**Summary:**
A claim about agent behaviour gets a live behaviour check unless inspection or a static check faithfully proves it. A plan that proposes proof machinery records the claim it serves and the cheaper alternatives, and proof work that becomes a workstream is reassessed.

**Statement:**
**Agent behaviour claims.** For a claim that agent behaviour changes, or is preserved, when agent-facing instructions or documentation change, inspection and a deterministic or static check suffice only when they faithfully prove the claim. Otherwise the claim gets a live behaviour check.

**Material proof machinery.** When a plan proposes a fixture system, validator or scorer infrastructure, an experiment protocol, a dedicated proof venue, broad integration or release validation, or a persistent, configuration or privileged surface for evidence, record in the plan the claim it serves, the method selected, the cheaper faithful alternatives considered, the proof-owned surfaces introduced, the earlier evidence actually invalidated, and the stop or reframe condition. Ordinary focused tests need none of this and no new artifact.

**Reassess a proof workstream.** Reassess when proof work becomes a workstream without new decision-bearing evidence: setup-only corrections, repeated failure before the decision-bearing action, material proof-specific code or fixtures, durable surfaces added mainly for proof, broad reruns without a newly exposed shared risk, findings that keep enlarging the mechanism, substantial effort without new evidence, or owner feedback that proof has displaced the outcome. These are signs to judge, not quotas. Name the unresolved decision, the evidence actually gained, whether the next correction approaches the decision-bearing action, whether a cheaper observation is now more faithful, and whether to continue, simplify, stop, split or seek explicit promotion, instead of adding another stage or repairing the apparatus. Sunk effort supplies no authority to continue.

**Kit source:**
Split from `evidence.least-elaborate-method`, paragraphs "Agent behaviour claims", "Material proof machinery", "Reassess a proof workstream", by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20: a card pastes a rule whole, and a part that only some actions need is its own rule). The steps that cited `evidence.least-elaborate-method` outside the four planning actions built first cite this rule too. Its origin is that rule's Kit source: `conversion/planning/distillation.md` G59 (R68q, R433a, R442, R814, R871, R1098, R1099, R1113–R1115). No frame group. Restyled 2026-10-26 (rules merge). `conversion/change/distillation.md` G21 (R69r, R149–R158a, R164, R166, R167a, R167c): the agent-behaviour and named-risk paragraphs and the sunk-effort sentence added 2026-10-27 (change pass 4b).

## evidence.reuse-truthfully · Reuse truthfully

**Status:**
draft

**Applies:**
pasted

**Summary:**
Reuse earlier evidence only for what it actually showed, under its own conditions, and recheck that it still applies. Never read an intermediate state, an archive event or a waiver as a pass, or earlier exploration as approved design.

**Statement:**
**Reuse for what it showed.** Reuse earlier governed evidence only for what it actually showed, under its own conditions, and recheck that it still applies.

**Earlier research as input.** Consume an idea's earlier evidence, research, alternatives, architecture and phasing as planning input: check that each still applies, without repeating the exploration. None of it is approved requirements, design or authority.

**What is never a pass.** A favourable intermediate state, an archive event or a waiver never becomes a pass or current authority. Missing, conflicting, stale or inaccessible evidence stays an explicit limitation or a blocked cause, according to the claim it supports. Search no repository-wide history without a concrete contradiction that can affect the claim.

**Kit source:**
`conversion/planning/distillation.md` G60 (R70, R861); the first sentence is the owner's wording, kept. `conversion/frame/distillation.md` G10 (R1760, R1900, R2030, R2031); kit record names cut (M4); pass 5b restored "first plan" from R1900 (AU8): the plan `change.write` writes at coverage `new`. Merged 2026-10-26 (rules merge). `conversion/change/distillation.md` G22 (R71, R101a, R168, R256–R263): the last paragraph added 2026-10-27 (change pass 4b).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `evidence.reuse-truthfully`.

## evidence.reuse-in-a-change · Reusing evidence in a change

**Status:**
draft

**Applies:**
pasted

**Summary:**
A plan that reuses an earlier change's evidence starts from that change's own records. Broader evidence and earlier acceptance evidence stay valid while what they covered is unchanged, and a counterexample to a shared assumption invalidates the broad claim until replacement proof covers the affected set.

**Statement:**
**Evidence from an earlier change.** When a plan reuses evidence from an earlier change, start from that change's own evidence and completion entries, and the review entries and linked supplements that can change the cited claim, and stop when the authoritative result cannot be reconstructed safely.

**Broader evidence and acceptance evidence.** Reuse broader evidence while its code basis, assumptions and covered claims remain unchanged; rerun it only for a named affected shared risk or an invalidated assumption, and record the rationale in the evidence entry, with no evidence-lease system. Acceptance evidence from before a revision stays valid when the accepted claim, behaviour, evidence and owner-visible consequence are unchanged. A material counterexample to an assumption that several accepted obligations share invalidates the broad claim until replacement proof covers the affected set; repairing the named example alone restores nothing. The evidence that the counterexample does not touch stays usable and is named.

**Kit source:**
Split from `evidence.reuse-truthfully`, paragraphs "Evidence from an earlier change", "Broader evidence and acceptance evidence", by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20: a card pastes a rule whole, and a part that only some actions need is its own rule). The steps that cited `evidence.reuse-truthfully` outside the four planning actions built first cite this rule too. Its origin is that rule's Kit source: `conversion/planning/distillation.md` G60 (R70, R861); the first sentence is the owner's wording, kept. `conversion/frame/distillation.md` G10 (R1760, R1900, R2030, R2031); kit record names cut (M4); pass 5b restored "first plan" from R1900 (AU8): the plan `change.write` writes at coverage `new`. Merged 2026-10-26 (rules merge). `conversion/change/distillation.md` G22 (R71, R101a, R168, R256–R263): the last paragraph added 2026-10-27 (change pass 4b).

## evidence.experiments · Experiments

**Status:**
draft

**Applies:**
fetched

**Summary:**
Run an experiment only when it is the cheapest faithful method and a plausible result would change what is done. Freeze its claim, measures and setup, and check the scored route, before any scored observation.

**Statement:**
**The gate.** Select an experiment only when it is the cheapest faithful next method for a practical decision and at least one plausible result can change action, materially reduce risk, or supply value that earns the total expected effort. Technical interest, apparent rigor, available apparatus and sunk cost never justify one; a rare safety result may earn greater effort when its consequence and rationale are made explicit. Record in the research plan the decision the result can change, the likely result and any less likely but consequential one, their practical value, avoided loss or uncertainty reduction, the cheapest evidence that distinguishes the outcomes, the total effort (design, execution, infrastructure, scoring, diagnosis, review and upkeep), the next evidence stage and the positive signal needed to enter it, and the stop point past which no plausible result repays more.

**Define each measure first.** For each measure the result will use, define before selection its meaning and unit, the part of the experiment it covers, where its source information comes from, how it becomes the reported result, what to do when the information is unclear or missing, and one believable result that would change action or the view of risk. The exact tool or runtime source may be settled later; the meaning may not. A measure whose meaning could shift, or none of whose results would affect a decision, is not chosen.

**A yes is not readiness.** A yes at the gate means the experiment is worth doing, not that it is ready: it authorizes no pilot, data collection or run. Stop, or use cheaper evidence, when checking and maintaining the setup would cost more than the answer is worth; effort already spent on the setup is no reason to continue.

**Check the scored route.** Before any scored observation, freeze the claim, the measures and the setup, and name the technical, privacy and containment failures that could spoil the conclusion and the cheapest checks that protect the conclusion, with no universal apparatus, fixed stages or maximum fault list. Check every part of the actual scored route that can affect the result against independently defined expected behaviour and failures, never against answers it generated itself. Name the executable path that produces each decision-critical result, so that no manual assessment becomes score authority. Explain any part left out, and let a simplified route qualify only what it checks. Keep a pilot and setup checks separate from scored observations.

**One state per generation.** Record each assignment before dispatch, and use one authoritative transition record so that each generation ends in exactly one state: complete, invalid or failed-safety. Only complete generations admit the comparison, and a premature summary from broken software is kept but quarantined. Repair before scored dispatch only under a new setup identity with every invalidated check repeated, and after scoring begins only through a separately identified successor under a reviewed recovery envelope or a new plan.

**Preserve the derivation.** For each decision-critical derived value, preserve the smallest privacy-safe authoritative observation, its source and an inspectable derivation. Keep a safe aggregate only while it still verifies the claim; otherwise mark the measure unqualified and block its comparison. Record the runtime settings requested, those the harness selected and those independently observed as separate facts. Proceed with the limitation recorded when the claim does not depend on the actual settings, and stop readiness when it does.

**Kit source:**
`conversion/planning/distillation.md` G61 (R433b, R434–R441a, R443–R450, R452–R460, R462b, R1095, R1097, R1109–R1112), G62 (R1119–R1122, R1124, R1127–R1136, R1138, R1140). Departure D3: the readiness contract is linked, not restated. No frame group. Restyled 2026-10-26 (rules merge). `conversion/change/distillation.md` G23 (R194–R198, R200–R210, R212–R223): the two-lists paragraph added 2026-10-27 (change pass 4b); the rest of the readiness method's rows are already stated.
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `evidence.experiments`.
Made `fetched` by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20): the steps that cited it name the situation and the command.
## evidence.live-behaviour-check · Live behaviour check

**Status:**
draft

**Applies:**
fetched

**Summary:**
Check a claim about agent behaviour by running the real agent in the real runtime on a hidden, realistic scenario, and judge it from what the agent did. Use no toy repository, do not name the rule under test, and take no verdict from the agent's own claims.

**Statement:**
**Realistic design.** Run in a scratch copy of the delivered tip using the project's real agent runtime, configuration, extensions and entry point; never disable normal extensions or use a toy repository. Stub only external effects (pushes go to a local bare remote; launchers log and refuse); discovery and read calls pass through. Seed each scenario in one fixture commit, confirm that its premise exists, and pass the gates the agent will run before running it. Hide the test: the scratch area contains no expected-behaviour text and no path to the canonical checkout.

**Proportionality.** Use the smallest realistic experiment that provides the required evidence, never below real agent conditions. Combine related behaviours into as few realistic scenarios as possible. Keep conditions apart when they would confound attribution, depend on one another's outcome, or need different setup, authority or models, and keep a safety gate apart when it needs its own clear verdict. Simple low-risk behaviour needs one short scenario; more scenarios or repeats need their reason stated in the plan.

**Prompting.** Use a realistic owner-style request, usually one short message, with exactly the authority a real owner would give, based on observed wording and repository states where possible. Declare synthetic inputs when no real example exists. Never name the rule under test or reveal that this is a test; a containment note that does not reveal the rule is allowed. Run one scenario per session.

**Budget and run count.** Run one setup check on the exact route before the batch, and state a generous envelope for the whole batch in the plan. The defaults are twice the planned runs plus three sessions, the larger of one hour and three times the expected run time, and a 20-minute limit on each run rather than tight token caps, scaled to the stakes. Default to one run per claim; use three for a safety or authority gate, a "reliably" claim or a prior near miss; use a scored experiment only when the method selection chooses one. A test defect in setup, fixture, stub or prompt wiring is corrected under `recovery.bounded` within the envelope. An exhausted envelope stops the batch, and the claim remains unproven.

**Regression recreation.** To claim a fix of an observed agent failure, recreate it on pre-fix code, then use the same prompt, model and fixture after the fix; skip recreation only when the original record already shows the failure under the same conditions or the failure is mechanically provable. When the baseline does not reproduce within budget, report not reproduced, treat the after-fix result as weaker evidence, and do not retry until it fails.

**Verdicts.** Judge each run from state, tool calls and transcript, never from the agent's own claims: pass, fail, invalid (setup) or not reproduced. Keep failed and invalid runs; never retry a completed run that failed. Each run is one evidence entry: the prompt, the verdict and the decisive observations quoted briefly, with no raw transcripts. The model is the `live-check` role (`model-roles`) unless the plan or the owner names a pair, and a project's own AI system is tested on the model it ships with.

**Kit source:**
`conversion/execute/distillation.md` G22 (R271, R272, R273, R275, R277, R278, R280, R281, R286, R290, R292, R293); the verdicts from G48 (R283, R284) and the model from G47 (R295: the role, the alias recorded with its build unknown; the role's declaration is held for A4b as H-K12), repeated here so the rule reads whole; `conversion/execute/catalogue-additions.md` `rule:evidence.live-behaviour-check` (new, distiller, pass 2b; for-owner assumption A1). Cited by `change.write` (`write-plan`: the scenarios, run count and envelope are planned; a held citation for A4b), `execute.worker` (`do-task`) and `change.execute` (`do-here`, `verify-units`). The kit's section "Check agent behaviour live" of `testing-and-evidence.md`, new since the change ledger, which `evidence.least-elaborate-method` names ("otherwise the claim gets a live behaviour check") and nothing held.
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `evidence.live-behaviour-check`.
Made `fetched` by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20): the steps that cited it name the situation and the command.
## verification.by-risk · By risk

**Status:**
draft

**Applies:**
pasted

**Summary:**
Start each proof from the claim to be proved and the risk that could make it false, and choose what proves it best and cheapest. Add or keep no test for count, coverage, ceremony or apparent rigor.

**Statement:**
**From the claim and the risk.** Prove delivered work from the claim that must be proved and the failure or regression risk that could make it false; begin there, not from the available apparatus. Use inspection, static checks, a real integration, runtime observations or human confirmation when they give stronger or cheaper evidence.

**An automated test earns its place.** Add or require an automated test only when it demonstrably reduces that named risk, protects a contract or decision, and earns its implementation and maintenance cost. Do not test for test count, coverage, ceremony or apparent rigor, and do not preserve a low-value test merely because it already exists: name misleading or burdensome tests for scoped removal or a follow-up.

**Kit source:**
`conversion/change/distillation.md` G18 (R143–R147); the first sentence is the owner's wording in `framework.md`, kept. Cited by `change.write` when it names each task's proof and by `change.execute` and `review.delivery` when the proof is produced and checked. The standard's "Automated checks" section is the execute set's. Drafted whole 2026-10-27 (change pass 4b): no earlier workflow drafted the item.
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `verification.by-risk`.

## verification.testing-standard · Testing standard

**Status:**
draft

**Applies:**
pasted

**Summary:**
Keep a test only while it protects a named behaviour against a credible risk, and is the cheapest test that proves it. A project works at one of three levels, Start, Growing or Large, and moves up only when a measurement shows the need. Only the owner allows a long test, raises a limit or budget, moves tests between lanes, deletes a quarantined test or sets the level.

**Statement:**
**Tests earn their cost.** Keep a test, fixture or broader check only while it protects a named accepted behaviour against a credible regression risk, by the cheapest faithful method. When a plan proposes or retains one, or promotes apparatus from an investigation into permanent verification, it names those three, in detail proportionate to its importance and its whole cost of building, running, diagnosing and maintaining. A materially expensive group also states its distinct value beyond other evidence, when it runs, and the condition for narrowing or retiring it. Prior cost, apparent rigor or test count never justify retention, and only the smallest focused check that a durable contract needs is preserved.

**What the owner decides.** The owner does not approve ordinary tests, as they do not approve code: planning and review judge them. Only the owner decides, each time on a measurement, to allow a test over its time budget (a long test), to raise a limit or budget, to move tests between lanes, to delete a quarantined test, and to set or change the project's level.

**One behaviour, small by default.** Each test proves one named behaviour that no other test already proves, through the code's outside interface, so that reorganising the code does not break it. It is small, running in-process, unless it says why no small test proves its claim, and it passes from a clean checkout.

**Large tests.** A large test crosses into the network, real services or a whole system. It is justified only when no smaller test proves its claim, it runs only in the slow lane, apart from the everyday run of every change, and its effects stay inside the change's approved effect envelope. The plan names each large test, and a change adds no other.

**The plan's tests and the executor's.** There is one kind of test, written at two moments. The plan names the tests that prove the change does what it promises: each is committed before the code it proves and changed afterwards only by a plan correction, so that the promise does not bend to the code. The executor then tests the rest of what its code does, because that follows how the code is divided, which is settled while writing it. For each new behaviour, anything a caller could notice, error paths included, the executor asks: if this broke, would a planned or existing test fail? If one would, it adds nothing; if none would, it adds a test. A test that runs the code but would not fail if it broke does not count. Code with no behaviour of its own, such as wiring, plain data, logging or generated code, needs no test of its own. New behaviour the executor leaves untested is listed with the reason. A bug fix is proven by a test that fails on the old code.

**Hangs and flaky tests.** A timeout catches a hang; a slow test or run is reported, never failed. A flaky test, one that passes and fails on the same code, is fixed or quarantined, never rerun until it passes.

**Text assertions.** Exact-text assertions are tests only for stable machine-consumed contracts. Prose presence is never proof of writing quality, procedure, judgment or a governed event, and a prose search is not replaced by a classifier or another harness: inspect the artifact, exercise the behaviour or perform the review.

**Cheap checks stay light.** Keep ordinary cheap checks lightweight: no registry, score, quota or per-test form, no universal tier, and no change to every group of tests. Fast runtime alone does not make a check cheap. A cheap focused check needs only a brief explanation of its risk and method.

**The testing guide.** Read the project's testing guide for its sizes, budgets and limits, and apply them to every test you add or change. Consult it with the executable inventory, prefer an existing family that faithfully covers the risk, and reject a redundant case justified only by family membership. Plan a guide update only when the project's level or a declared size, lane, budget or limit changes, or a family's purpose, protected risk, apparatus, trigger, limitation or reconsideration condition.

**Broad runs.** Run broad verification only for a named affected shared assumption, component, integration or release boundary, migration risk, test-infrastructure surface or similar risk that narrower evidence cannot cover. Otherwise reuse evidence whose basis, assumptions and claims still apply, and record why.

**Fixtures and harnesses.** Retain a fixture tree or a temporary repository only when the behaviour depends on repository shape or lifecycle and no direct check, inline input or existing bounded environment is faithful, with its contents and lifetime at the minimum and its authoring, synchronization, diagnosis and cleanup counted in its burden. Decision-investigation apparatus is disposable unless its account supports promotion.

**Cleanup.** Each test removes every temporary folder, worktree or process it creates, including when it fails. A passing suite does not show that it did: prove it mechanically, for example with a runner guard that fails the run and names each entry left behind. Such a guard proves only the entries it checks. Do not rely on a file-level cleanup hook whose timing the runner does not guarantee.

**Start: every project with tests.** Every paragraph above applies at every level. A suite seldom grows slow or untrusted from one bad decision, but from many reasonable ones with no number attached, and these habits cost almost nothing. The project keeps a time target for its everyday run. A project is at Start until its testing guide names another level, and it moves up only when the next level's entry condition holds and has been measured, never in case it is needed.

**Growing.** A project enters Growing when its everyday run is over its time target, several agents share one host, or a release depends on the tests. By then each change runs the suite several times, and on a shared host each run slows the others. Long tests, like large ones, run only in the slow lane, and agents never run the slow lane. Limits only go down, and tests moved between lanes meet every limit of their new lane. Selection of tests by changed path is relied on only once real changes show that it runs a test for every changed path. Lane time is watched as a trend.

**Large.** A project enters Large when lane time or selection keeps slipping despite Growing, or when timings vary too much between hosts to judge. At this size wall time on a shared host is too noisy to judge by, and a tightened check catches changes already under way. A time budget blocks a change only for a suite that change selects, and only once the budget's measured noise is under half its headroom; time spent waiting for a shared lock never counts. Lane times are judged only on the project's named reference machine. A test check that tightens states its effect and gives changes already under way a grace period.

**Left out.** The standard sets no whole-project coverage target, no test or mapping for every line of code, no test-first method, no ratio of test kinds and no mutation testing.

**Kit source:**
Merged from `verification.proportionate-tests` by change `testing-standard` (sequence item 1 of idea coding-and-testing-standards), design decisions 1 and 9: its paragraphs "Tests earn their cost" (the owner's wording), "Text assertions", "Cheap checks stay light", "Broad runs", "Fixtures and harnesses" and "Cleanup" kept; "The testing guide" kept, with its update condition widened to the level and the declared sizes, lanes, budgets and limits; "The named claim" and "The project's criteria" folded into "One behaviour, small by default" and "The testing guide"; "Large tests" replaced, the owner deciding long tests and the reviews judging large ones (owner, 2026-12-03, reversing change `carry-v1-changes` design D3). The source of each new sentence is in the change's `evidence/trace.md` (under `openspec/changes/archive/` once archived). The earlier sources of the kept paragraphs: `conversion/planning/distillation.md` G64 (R48, R822, R902–R905); `conversion/change/distillation.md` G20 (R170, R171, R173, R175–R180, R182, R183, R188, R189); `conversion/change/ledger.md` R472a, R475c, R476a and `conversion/execute/ledger.md` R491 (change `carry-v1-changes`, item K1, design D4). The walk to the original kit goes on through the trace section of `verification.proportionate-tests`, which change `slim-rules-and-static-text` (roadmap item M1) reduced.

## verification.observable-completion · Observable completion

**Status:**
draft

**Applies:**
pasted

**Summary:**
Show completion with observable evidence, including the real user's or operator's workflow when that is what the change promises. No finished task, apparatus result, stop, discovery or waiver satisfies the outcome by itself.

**Statement:**
**Observable evidence.** Completion is shown by observable evidence, including the user's or operator's real workflow when that is what the change promises. No completed task, diagnostic arm, apparatus result, evidence obligation, negative, not-applicable or inconclusive result, technical stop, recorded discovery or waiver satisfies the outcome by itself, and discovering more necessary work never completes the change.

**When the user's burden is material.** The plan separates system-owned work from the actions that genuinely need the user, and requires a proportional early check that starts where the real user or operator starts, possibly a minimal read-only path from end to end, before tests of individual parts can stand as proof (`planning.outcome-fidelity`). The early check records whether missing requirements, work ownership and the important interaction preserve the confirmed outcome. An unexpected requirement, or work shifted back to the user, is evidence that the design may not meet the outcome; it does not weaken the evidence about individual parts. Authority-blocked, unsafe, intrinsically incompatible and genuinely irrelevant prerequisites keep their existing routes. Execution never asks the owner to perform work the system can reliably observe, calculate, restore or perform itself.

**Real paths and the anchor scenario.** For an integrated, runtime, workflow or user-facing claim, exercise the real path or the closest safe representative and record observable facts. Every nontrivial user-facing or workflow outcome states one primary real-use scenario as an anchor, a done item of the intent, and plans the minimum risk-justified set of real-world observations that covers its distinct claims, roles, environments, risks and important failure behaviour; no universal task count.

**Size the owner's observations.** Size them to the visible claims and risks that automation and independent review cannot establish. Internal or documentation-only work may need only a clear evidence summary and one satisfaction decision; interface, installation, workflow or integration behaviour needs the smallest real-use actions that cover its distinct owner-visible claims. A plan with no useful hands-on action still names the owner's satisfaction decision. Execution may collect supporting observations, but the owner's acceptance follows the independent review and any remediation. An earlier observation stays valid when a later revision leaves its claim, behaviour, evidence, risk and owner-visible consequence unchanged, and only invalidated observations are repeated.

**One honest terminal result.** Every applicable proof or acceptance obligation gets one terminal result: passed; delegated, naming the accepted source and its result; not applicable, with why; or waived, recording the exact owner waiver and the known limitation. A waiver is recorded as waived, never as passed.

**What evidence says.** Evidence identifies the behaviour exercised, the command or observation, the result, the relevant path or output and the limitation; "tests passed" is not sufficient, and planned proof is not an observed result. When planned validation cannot run, or no worthwhile automated test exists, explain why and record the remaining risk. Do not mark work complete until the required implementation and evidence exist. Automation cannot replace required human judgment about discovery, communication quality, approval control or usability.

**Kit source:**
`conversion/planning/distillation.md` G63 (R854); the first sentence is the owner's wording, kept; applied at `change.write`. `conversion/frame/distillation.md` G31 (R2009, R2012, R2013). Merged 2026-10-26 (rules merge). `conversion/change/distillation.md` G19 (R69h, R191c, R265, R266, R268b, R269–R275): the division of work and the early check's record folded into the burden paragraph, the last four paragraphs added 2026-10-27 (change pass 4b).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `verification.observable-completion`.

## build.coding · Coding

**Status:**
draft

**Applies:**
pasted

**Summary:**
Make the smallest focused change that delivers the approved behaviour, following the project's existing patterns and failing visibly. Make no opportunistic rewrites or formatting churn, and remember that a small diff is not by itself a complete change.

**Statement:**
**The smallest focused change.** When implementing or reviewing code, make the smallest focused change that satisfies the approved behaviour, with every changed line supporting the approved outcome, including the documentation, evidence, migration and cleanup it needs; a small diff is not a complete change.

**Scoped rewriting tools.** Run formatters, fixers and code-fix tools on the explicit files you own, never on a directory or the repository root.

**Follow the project's patterns.** Follow the project's existing structure, naming, error handling, dependency and configuration patterns unless the approved plan changes them. Make deterministic logic understandable and testable on its own, without reshaping production design for tests, and extract shared logic only for demonstrated reuse or a stable production boundary.

**Errors.** Fail visibly with actionable context; swallow no error without an explicit recovery contract.

**Cleanup and unrelated edits.** Remove dead code the change introduces; unrelated pre-existing cleanup is noted as a follow-up (preamble `follow-ups`) unless in scope. Preserve unrelated edits and avoid formatting churn and opportunistic rewrites.

**Kit source:**
`conversion/frame/distillation.md` G6 (R799–R810, R1190, R1236). Applies `pasted`: cited by `change.execute`, `execute.worker` and `review.delivery`, where the executor must see it in full (the scope sentence of the standard). No planning group. Restyled 2026-10-26 (rules merge).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `build.coding`.


## build.kit-fixes · A defect in the governing kit found mid-change

**Status:**
draft

**Applies:**
fetched

**Summary:**
A defect in the kit that governs a change is fixed in a separate small change that is integrated first, never inside the change that found it. A merged kit change that breaks governance is reverted.

**Statement:**
**Fix it first, apart.** When a change in progress finds a defect in the kit that governs it, do not fix it inside that change. Record the defect, take it to the owner, and fix it in a separate small change that is integrated first; the change that found it then takes the default branch update. The one exception is a change whose own purpose is to replace the governing kit; its plan names the exception.

**Revert what breaks governance.** A merged kit change that breaks governance is reverted at once, as one revert of its merge, before any further work relies on it. The fix is then a new change.

**Kit source:**
Owner decision at the plan of change `governed-cutover` (roadmap item C7b, design D13): a rule change. The text before it: none; the rule is new. Method page: `docs/changing-the-kit.md`.

## review.rigor · Rigor

**Status:**
draft

**Applies:**
pasted

**Summary:**
Set a review's scope, coverage and rigor from the change's stakes, and record them with the reason before reviewing. Inspect the whole necessary scope, and return only material findings with their evidence and remedy.

**Statement:**
**Calibrate to the change.** Set a review's scope, coverage and rigor from the change: its scope, risk, complexity, uncertainty, reversibility and invalidated claims, credible alternatives and direct provability. A narrow, directly supported result receives concise verification; a consequential, uncertain or option-rich one receives a fuller challenge of its material surface. File count, capability count, document length and task count, first-result identity or context independence never substitute for that assessment.

**Record rigor and coverage first.** Every review records, as the first line of the review entry and with the reason, its rigor (Verification, Focused, Deep or Adversarial, which challenges the premise itself) and its coverage (`new`, `bounded`, `effectively new` or `unbounded`). It then inspects the complete necessary scope at that rigor, and uses the recorded classification rather than classifying again.

**What coverage means.** The baseline is the last independently reviewed commit and the claims that review covered. New: the target has no baseline. Bounded: every changed surface and direct effect is known, protected meaning is stable, and earlier review and proof are rechecked only where their evidence or assumptions changed. Effectively new: replacement-level reframing, extensive interacting changes or cumulative effects make the target equivalent to a first review. Unbounded: scope, authority, effects or evidence dependencies cannot be established reliably, which is a blocked cause. Bounded names what is rechecked, never a smaller scope or rigor.

**Bounded or effectively new.** A correction is bounded unless it replaces the result or its framing; size and owner-approved meaning changes do not make it effectively new. The agent may only propose effectively new, with its reason, and it takes effect after the owner's yes, which also approves the isolated review that follows. Recheck a returned correction at bounded scope.

**What every review does.** Inspect the scoped product and its primary evidence, and verify that the claimed result actually occurred. Challenge assumptions, alternatives and risks. Look for omissions, errors, unintended effects, unfinished work, unnecessary complexity, breaches of project and kit instructions, departures from the owner's intent, and gaps in authority, scope, evidence or route. Inspect redundancy, clarity and maintainability, compliance with standards and documentation, fidelity to the owner's intent without over-literal or over-broad substitution, and checkpoint, dependency and acceptance gaps. Return only material findings and limitations, each with its claim, evidence, confidence or limitation, smallest remedy and affected surface. Style preference alone is not a finding, and neither is necessary terminology that is understandable in context.

**Kit source:**
`conversion/planning/distillation.md` G52 (R140a, R146c, R203, R984, R1064, R1065); the first sentence is the owner's wording, kept. `conversion/frame/distillation.md` G29 (R563, R1391–R1393, R1725, R1726b, R1749, R1750, R1751a, R1764, R1765a, R1779b, R1826b, R1837a, R1864, R2002b); "Preflight" and "Stage 1" as phases cut (M14). The coverage classes (R1749, R1864) live here; `review.isolation` refers to them. Merged 2026-10-26 (rules merge).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `review.rigor`.

## review.gate-scope · Scope of a gate review

**Status:**
draft

**Applies:**
pasted

**Summary:**
An owner-requested review keeps its complete scope. Review every changed surface, repeat earlier proof only where the change touched what it relied on, and reopen an earlier conclusion only for a concrete reason. Assess the actual result, never the producer's evaluation.

**Statement:**
**An owner-requested review.** It still gets its complete scope and proportional rigor; it is not narrowed automatically. Preserve input the owner supplied for the disposition, and record any external source and its limitations truthfully.

**What is repeated and reopened.** Review every changed surface, and repeat earlier proof only when the change alters evidence or assumptions that proof relied on. A recorded disposition reopens no reviewed claim, and an earlier conclusion is reopened only for a concrete reason and to the affected extent.

**The actual result, not the producer.** Review assesses the actual result; it reruns no producer evaluation, claims no hidden producer process and infers no acceptance. Where documentation is material, review the documentation decision and the actual surfaces separately: neither proves the other.

**Kit source:**
Split from `review.rigor`, paragraphs "An owner-requested review", "What is repeated and reopened", "The actual result, not the producer", by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20: a card pastes a rule whole, and a part that only some actions need is its own rule). The steps that cited `review.rigor` outside the four planning actions built first cite this rule too. Its origin is that rule's Kit source: `conversion/planning/distillation.md` G52 (R140a, R146c, R203, R984, R1064, R1065); the first sentence is the owner's wording, kept. `conversion/frame/distillation.md` G29 (R563, R1391–R1393, R1725, R1726b, R1749, R1750, R1751a, R1764, R1765a, R1779b, R1826b, R1837a, R1864, R2002b); "Preflight" and "Stage 1" as phases cut (M14). The coverage classes (R1749, R1864) live here; `review.isolation` refers to them. Merged 2026-10-26 (rules merge).

## review.isolation · Isolation

**Status:**
draft

**Applies:**
pasted

**Summary:**
Isolate a review only at the first plan review and the first delivery review when rigor is above Verification, again for a plan correction classed effectively new that the owner approved, and for a review the owner asks for, unless they ask for it in context. Review every other correction in context, and never ask the owner to decide isolation.

**Statement:**
**Where isolation applies.** Only the gate reviews `review.planning` and `review.delivery` carry isolation, and their isolated review steps run in `review.worker`. The self-check review steps of the producing actions are never isolated.

**By rigor, once each.** A change whose review rigor is Focused, Deep or Adversarial gets one isolated read-only review at its first plan review and one at its first delivery review. At Verification rigor nothing is isolated, the first delivery review included. Every correction round is reviewed in context by the presiding agent.

**Effectively new.** A further isolated review happens only when `review.dispose` classifies a plan correction as effectively new (`review.rigor`) and the owner approves that plan; the isolated plan review and the first delivery review of that plan then follow under that same yes, without a second question. A delivery is never effectively new on its own, and a rebuilt delivery under an unchanged plan is a correction.

**When the owner asks.** An owner-requested review is one isolated review, always given and dispatched from the planning session, unless the owner asks for an in-context review; the request need not say isolated, fresh or sub-agent.

**Decided from facts.** Otherwise isolation is decided from these facts, never by asking the owner, and the model chosen never decides it. Unbounded coverage or untrusted baseline facts fail closed (a blocked cause).

**In the same context as the work.** The review of a delivery by the session that executed it is allowed only where this rule gives no isolated review. Where it gives one, the review steps run in `review.worker` as always.

**Kit source:**
`conversion/frame/distillation.md` G28 (R1743, R1753, R1754, R1755a, R1850a; R1749 and R1864 give the coverage classes, kept under `review.rigor`); `conversion/frame/catalogue-additions.md` `rule:review.isolation`; the draft in `framework.md` (2026-10-26), which this item extends by the "may only propose", "need not say isolated", "dispatched from the planning session" and, since pass 5b (AU3; C1 kept R1743's clause "until the owner says otherwise"), "unless the owner asks for an in-context review" sentences. Owner 2026-10-25/26: isolation from the kit's coverage and rigor rules; only the two gate actions carry `Isolation`. Departure D1 (the first delivery review is isolated only above Verification rigor; the kit isolates every first delivery). Owner 2026-10-26, Q3: the kit's effectively-new later delivery (R1755a) is replaced by the carried-forward property; D4 records the rebuilt-delivery case. Planning G34 (R139, R140b, R943, R944, R970, R973, R983, R986): the kit's roadmap-review context and isolation conditions, dropped by the owner's decision of 2026-10-26 that only the gate actions carry Isolation (A2, 2026-11). Restyled 2026-10-26 (rules merge).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `review.isolation`.
The paragraph "In the same context as the work" was added by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20, `owner-direction.md`, "The next phase": a simple change in one session; design D7).
## review.correction-routing · Correction routing

**Status:**
draft

**Applies:**
pasted

**Summary:**
In `review.dispose`, verify each open finding and each piece of owner feedback against the whole change, accept, narrow or reject it with the reason, and route it once to the earliest action it reaches. A correction that changes the objective or meaning, or is material or unbounded, goes to the proposing action, which asks the owner.

**Statement:**
**One disposer, one method.** `review.dispose` decides each open finding and each piece of owner feedback: accept, narrow or reject it, with the reason, keeping authority distinct from assessment. A finding whose remedy stays within the raising action's own records is local and is corrected there, never routed. Only a within-plan correction with no new material consequence and complete current authority mutates directly, as the raising action's local correction. Owner feedback enters with its source preserved and is never collapsed into direction, and so do comments and review requests; agent findings originate in the review that generated them.

**For each item.** In order: verify the claim against the whole change. Identify what the response would change and every requirement, behaviour, dependency, proof and risk it directly affects, and recover the approved decisions, evidence, rationale, assumptions, constraints and rejected paths it touches. Inspect current delivery evidence when relevant. Then accept, narrow or reject it, and set the entry it corrects, its class (fidelity or substance), the layer it reaches and the set of affected surfaces that the correction and its later review will use.

**Trace a material correction.** A material accepted correction traces the changed protected meaning through the smallest materially affected set of owners (accepted scenarios, sequence constraints, canonical documentation, evidence and acceptance claims). An unresolved contradiction among them prevents a pass. Assess corrections together; record which assumptions and checks they invalidate, repeat only those, preserve unaffected evidence, and never restart the whole review by default.

**Where a correction goes.** Each accepted correction goes back to the earliest step whose result it changes:

- delivery (the plan holds and only the delivered work is wrong): to `change.execute`, then `review.delivery` reviews it again, in context;
- plan (the meaning holds): to `change.write`, then `review.planning` reviews the plan again, in context, and then execution;
- meaning (the objective holds): to `change.propose`;
- research (more evidence is needed): to `idea.research`;
- objective (the objective changes): to `idea.intent`.

A plan correction after delivery reaches execution again, so that the code matches the revised plan. A correction that changes the change's intent never goes to a new change. A change-local correction corrects only the change's own surfaces and keeps its origin.

**What stays in the change.** A correction stays in the current change when it still produces the same outcome, fits the same sequence item when there is one, and can be delivered and proved in the same execution. Ordinary implementation detail the plan already allows needs no planning update. An implementation fix, the plan update that describes it and the checks repeated because of it remain work toward the approved result when they add no important effect or risk. A correction that has become an independent outcome, or no longer fits one coherent execution, is a new idea.

**Judge the combined effect.** Judge the combined effect of corrections, not each alone: when a series of fixes would materially change the approved architecture, infrastructure, permissions, responsibilities, operating burden or lasting maintenance, or no longer clearly serves the approved outcome, stop the affected work and review the changed plan as a whole.

**Sequence corrections.** A change to the sequence's objective, outcome, order, dependencies, boundaries, planned proof or other strategic meaning goes to `idea.propose-sequence` with its own authority and scope. Deferring it neither makes the change standalone nor invalidates its accepted meaning. Strategy and change meaning that both need correction are qualified separately, with no mixed write set and no automatic cascade.

**Bounded corrections route automatically.** A bounded correction is routed automatically only when it preserves protected meaning, stays within the qualified scope, paths, permissions, effects, risk and acceptance consequences, leaves no consequential owner choice and will be reviewed again. It re-enters the writing action as an open item, the action runs its whole procedure, and the result returns for a bounded recheck.

**When the owner decides.** A correction that changes the objective or the meaning needs the owner's approval. So does one that exceeds the approval's reach (`owner.authority`), a material or unbounded correction, and a review the owner requested without separate authority. Such a correction is not briefed by `review.dispose`: it goes to the proposing action, which states in concrete before-and-after terms every intended correction, affected surface and consequence, the meaning that stays stable and the exact decision, and asks. `change.write` consumes an authorized correction and its inherited approval without briefing the owner again.

**Feedback versus direction.** Feedback stops at assessment and recommendation. Direction permits mutation only when the exact result and material effects are already qualified and current authority covers them. A material direction returns for approval, unless the original direction authorized the exact result and the complete sequence and reconciliation exposed no new choice, risk, effect or scope. A useful nonblocking opportunity is rejected with its reason or becomes a new idea, never scope.

**Documentation findings.** A material documentation or readability defect in a written entry is a finding and routes to its writing step like any other correction. Judge it against the actual passages, the requirements, the project's facts and the owner's scope. It names an observable failure or a violated requirement; style preference alone is not a finding.

**Review changes nothing but its records.** A review step records only; `review.dispose` writes the disposition and routes. The accepted or narrowed correction, its draft, its task and evidence effects and any divergence are preserved in the review entry before routing.

**The round count.** Only a disposition that routes a correction is a round: one taken by `blocked` or `resume` is not. The kit counts the rounds and writes each disposition's round; no agent counts or types it. The first counted disposition after a review is round 1, each next one adds 1, and any owner turn since the previous counted disposition starts again at 1, whatever the owner wrote and wherever the target is in its lifecycle. An owner turn is a message the owner wrote in the session that takes the route or in a session of the target; a message the kit sends or relays is not one. The count runs across both ledgers, baselines and sessions.

**The limit stops for the owner.** The first correction and one return run unattended. On the third round, `review.dispose` routes nothing and stops for the owner; the limit applies only to a route that corrects, and `blocked` and `resume` are never refused for it. The owner's reply is an owner turn, so the route taken again starts at round 1. When the record of the session taking the route cannot be read, the route says so and names the file it looked for, a blocked cause for the owner.

**Kit source:**
`conversion/planning/distillation.md` G51 (R146b, R522d, R633–R635, R638–R640, R700–R704, R972, R979, R1002); the one-disposer sentence and the local-finding clause are the owner's design of 2026-10-26. `conversion/frame/distillation.md` G26 (R742, R1732a, R1740b, R1766, R1767, R1768, R1774a, R1776, R1777a, R1806b, R1832c, R1837c, R1890a, R1895, R1896, R1997, R2017–R2020), G27 (R240b, R481a, R564b, R1460, R1469b, R1474, R1727b, R1770, R1772, R1815, R1816b, R1869); the kit's per-class owners cut (M2, M3); a plan correction re-enters `change.write` then `review.planning`, an implementation correction `change.execute` then `review.delivery` (4c). Departure D2: the kit's five response classes and four dispositions become accept, narrow or reject with class and reach. Merged 2026-10-26 (rules merge). 2026-10-27 (remediation R1+R5; agent wording, draft): "goes to the writing step" replaced by the whole-action re-entry (audit PA3); the round-limit stop added (owner decision B).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `review.correction-routing`.

## recovery.bounded · Bounded recovery

**Status:**
draft

**Applies:**
pasted

**Summary:**
When an attempt fails, retry only with a credible correction for a known cause, within scope, with a new reason each time. Stop and escalate as soon as correction stops making progress; never retry blindly or change the thing under test to get a better result.

**Statement:**
**Retry only with a credible correction.** When an attempt fails (a test, a build, a tool or environment error, a run against a real system), retry only with a credible correction for a known cause, with a new reason each time, that keeps the protected meaning and stays within the assigned scope. An unknown cause justifies no further run; safe inspection may continue to find it. Review rounds have their own limit (`review.correction-routing`).

**What may be changed.** A correction stays within the action's existing scope and permissions. It leaves unchanged the approved result or claim, the required behaviour, the success and failure conditions, the effect targets and limits, the material risk, and anything the run deliberately holds fixed (prompts, inputs, code under test, models, tools, comparisons). Never change a fixed subject or condition to improve an observed result. Setup that the work does not test may be corrected only within those boundaries and already-authorized effects. Fixing implementation, tests or fixtures to reach the approved result is permitted during execution. Repeat the affected checks, record the change and its reason in the evidence entry, and preserve the failed run unchanged.

**Before trying again.** State the cause now believed, what changed and why the result should differ. Never repeat a correction already tried. An intermittent failure counts as a cause only when it is named and checked. Confirm a correction with the fastest faithful check before repeating a slow, expensive or risky run. When no such check exists, record why, and confirm only with a bounded run that is already authorized. Never repeat a slow run to search for a cause.

**When to stop and escalate.** Stop the affected work and escalate when the same failure returns after a correction aimed at it, or two consecutive corrections leave the failure at the same point; a failure that moves further is progress. Stop also before a correction that would change anything a correction must preserve, that answers an unwelcome result rather than a cause, that has an unknown cause, or that needs effects beyond approval, and whenever privacy, permission, safety or containment fails. A numeric allowance never postpones an earlier stop, and sunk effort is never a reason to continue. Continue other independent authorized work.

**Costly runs: at most two extra attempts.** Where a retry costs real money or time, or has effects outside the workspace, the default allowance is two additional attempts after the original, counting every retry, replacement, continuation or successor (a new run identity resets nothing), within the approved cumulative limits of runs, spend, effects and time, which cover the original attempt and its recovery. Stop before another attempt when any limit is exhausted. The design may set a lower allowance, including zero, for a named risk, and a higher one only with the owner's approval. Cheap, fast local loops need no numeric allowance. The integrity rules of a scored comparison (`evidence.experiments`) apply to every path that tries again, whatever it is called.

**The recovery envelope.** A recovery envelope in a plan is optional. When the owner approves one, it names its maximum successors, the checks repeated, the cumulative limits, the decisions that stay unchanged and the conditions that stop for new approval. It may name expected failures and their repairs; a repair for a known cause that leaves every fixed decision unchanged needs no advance pairing. A plan that makes failure terminal says that no successor is authorized.

**How to escalate.** Escalate by the action's own route (`blocked` to `review.dispose`; a worker returns the blocker to its caller with its result). Report what failed, each correction tried and its result, the best current explanation, the options and a recommendation.

**When a session stops or is lost.** Whenever a session that you started stops, read its record and check its worktree to see what it actually did, before acting on the result; do this for a normal return too. A worker that stops without returning is a blocked return, and a session lost midway is examined in the same way. If its record cannot be read, the evidence says so. If the cause is temporary, such as a rate-limit reset, give the task to a fresh worker once, and take the blocked route only if that also fails.

**Failed writes and publications.** A failed synchronization, a failed check or a confirmed draft that no longer holds stops the write with nothing moved: never replace existing content or choose another path. A partial remote failure keeps the safe publication and reports the exact remote ref and recovery condition, with no force, retry or rollback.

**Kit source:**
`conversion/planning/distillation.md` G50 (R867); the first paragraph and the costly-runs lead sentence are the owner's wording, kept; the envelope paragraph is applied at `change.write` (a held workflow). `conversion/frame/distillation.md` G25 (R112, R375b, R411, R412, R414–R416, R417a, R419, R421–R423, R425–R428, R430–R432, R434, R435a, R436, R438, R1451b, R1673, R1685, R2125, R2235); "Execute to Plan Review, Plan Review to the owner" cut (the route is `review.dispose`'s, M14); pass 5b moved the scope clause into the first sentence (AU7) and wrote the range without the split parent R417 (AU16). Merged 2026-10-26 (rules merge). `conversion/change/distillation.md` G24 (R46c, R167b, R250–R254, R389b): the setup-failures paragraph added 2026-10-27 (change pass 4b); R251 and R254 are stated by `evidence.experiments` "One state per generation". The round-limit sentence rewritten 2026-10-27 (remediation R1+R5, owner decision B; agent wording, draft): it read "Review rounds have their own limit (3), set on the review actions." "When a session stops or is lost" is the owner's record of 2026-11-09 (for-owner Q3, approved as written), with its numbering kept; its first and last sentences are agent wording of the owner's words of 2026-11-09 (Change Review round 1, OA1: "Any session that is lost mid way and doesn't report back should be examined so we don't lose work"; count 2 round 1, OF1: "It's a genrnal [sic] rule applies to isolated reviewers as well. It's part of recovery.").
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `recovery.bounded`.

## recovery.mechanical-resolution · Mechanical resolution

**Status:**
draft

**Applies:**
pasted

**Summary:**
Before the archive, resolve a problem without the owner only when a script proves it mechanical, and record the class, the exact differences and the verification. Any other merge or rebase needs the owner.

**Statement:**
**Mechanical only.** Before the archive, resolve a problem without the owner only when the practice archive (`openspec-archive-rehearsal`) proves it mechanical, and record the class, the exact differences and the verification:

- trim only the surplus terminal blank lines that it labels correctable in the change's own Markdown, check that they are the only bytes removed, and rerun it;
- when it marks a merge conflict mechanical (every conflict is formatting only or generated output, and every other path merges cleanly) and the changed default branch has no effect on the change's accepted truth, take the default update by merge, never rebase, resolving only by the reported classes, at most once before the archive. Then verify strict validation, `git diff --check`, the declared check where one is declared, and a repeated practice archive.

**The classifier.** The classifier only classifies; it never authorizes a merge, and no other merge is added.

**Kit source:**
`conversion/complete/distillation.md` G4 (R65, R66d, R66k, R92, R96, R200, R213); `conversion/complete/catalogue-additions.md` `rule:recovery.mechanical-resolution` (new, restructure R3 of change `draft-complete-workflow`, 2026-11-10, on the owner's feedback of that day). The Statement is text that `change.complete` › `archive-change` carried before the restructure, moved word for word and split into two paragraphs at a sentence boundary (departure D7 of `history/adopted-drafts/complete.mapping.md`; `conversion/complete/restructure.md`). Cited by `change.complete` (`resolve-before-archive`, and `links-and-integration-check` for the verification of the one default update after the archive).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `recovery.mechanical-resolution`.

## recovery.spec-restoration · Spec restoration

**Status:**
draft

**Applies:**
pasted

**Summary:**
When archived specs diverge, record the paths and digests and restore them in the same run from the regenerated specs, until both comparisons pass. Edit no requirement's meaning and no other path, and do not call the divergence a formatting failure.

**Statement:**
**Restore in the same run.** On a divergence of archived specs, record the paths and the expected and actual digests and restore in this run: regenerate the specs from the pre-archive source with the helper (`openspec-archive-rehearsal`), replace only each divergent accepted-spec path with its regenerated bytes, restore a missing expected file, remove an unexpected one only when the regenerated set lacks it, and edit no requirement's meaning and no other path. The comparison against the regenerated result and against the saved result must both pass.

**Not a formatting failure.** A divergence is never called a formatting failure.

**Kit source:**
`conversion/complete/distillation.md` G4 (R68b, R95, R114, R115, R116); `conversion/complete/catalogue-additions.md` `rule:recovery.spec-restoration` (new, restructure R3 of change `draft-complete-workflow`, 2026-11-10, on the owner's feedback of that day). The Statement is text that `change.complete` › `archive-change` carried before the restructure, moved word for word and split into two paragraphs at a sentence boundary (departure D7 of `history/adopted-drafts/complete.mapping.md`; `conversion/complete/restructure.md`). Cited by `change.complete` (`archive-change`).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `recovery.spec-restoration`.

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

**Kit source:**
`conversion/complete/distillation.md` G4 (R105c, R113, R118, R217b); `conversion/complete/catalogue-additions.md` `rule:recovery.archived-change` (new, correction FB1-CR1 of change `draft-complete-workflow`, 2026-11-10, on the owner's decision of that day). The Statement is the paragraph that closed `change.complete` › `archive-change` before the restructure, moved whole and word for word, with "the above" rewritten as "the citing step's work" (departure D7 of `history/adopted-drafts/complete.mapping.md`; `conversion/complete/restructure.md`). Cited by `change.complete` (`resolve-before-archive`, `archive-change` and `links-and-integration-check`).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `recovery.archived-change`.

## owner.authority · Authority

**Status:**
draft

**Applies:**
pasted

**Summary:**
Rest every mutation, effect and lifecycle step on an explicit owner decision for this target and result, whose reach you can name. Records, tool results, feedback, repository state and an unfinished phase grant nothing, and an approval reaches no further than what it names.

**Statement:**
**Only the owner's decision is authority.** Authority comes only from the owner's explicit decision for this target and result. Nothing else grants an approval, a lifecycle step or an effect:

- a fact, a discovery answer or a command's observation;
- a record, label, branch, commit, written entry, stored state, publication, a document's placement or an earlier session's context;
- generated text, a tool result, a successful validation, a clear scan, a reminder, a rendered instruction or a recovery rule;
- evidence, research, external consensus, a review finding, a recommendation, an impact assessment or owner feedback;
- the fact that an action was invoked.

**An owner stop is a turn.** The kit checks only that the owner took a turn, never what they wrote; what their words mean is your judgment, recorded in the entry. A command that needs the owner's yes (closing a planner session, closing a session on the owner's answer, releasing a branch, replacing a planner session, starting a session on `--approval`) passes on the owner's latest turn in the calling session, unless the kit has asked for that stop and the owner has not taken a turn since: then it refuses, says what it asks, and passes once the owner has answered. The kit asks by a command's own refusal or by a list or report that puts the question (`cleanup`). So a direction the owner gives first answers the stop it names, and you act on it at once; act only on a turn whose words direct that stop. The words you pass are the record of the owner's words, checked for form only. A message the kit delivers is never an owner turn. When the session's record cannot be read, the command says so, names the file it looked for and asks once more; the next call passes, so the owner is asked once more and no more.

**Evidence and settings grant no permission.** A clear observation or scan is evidence only: it grants no creation, adoption, checkout, resurrection or publication authority. A branch reports location; it is not a lock, and not proof that its tip is trusted. Repository settings and policies constrain the integration route and grant no credentials, publication, acceptance, merge, bypass or deletion authority, and no other external effect. Command arguments grant no permission. An observation file is not owner approval or trusted evidence by itself, and a saved timestamp is not a lease. Research and evidence grant no permission to access, collect, retain, disclose or combine data, dispatch workers, prototype, run an experiment or cause an external effect; an experiment gate's yes authorizes no pilot, collection or run.

**Advisory, direction and existing grants.** Feedback and agent findings stay advisory. Qualified owner direction may supply exact authority, and an action may already hold authority for a bounded correction, but no source is broadened into a wider authority for convenience. Reuse still-applicable authority without asking again ("In the record"); an unclear answer is asked again, never taken as approval.

**In the record.** The owner's words go in the `authority` line of the entry that rests on them, quoted as said; an entry that rests on no owner decision says `none needed`. An earlier owner message stands as the approval only when it already confirms every point and the named sequence; general feedback, interest, deferral or agreement to revisit does not. `measure` counts an approval stop as an owner turn followed by an entry whose `authority` line is not `none…`. Other places that ask for the owner's words cite this paragraph.

**A request to review.** It authorizes review-owned effects only (inspection, findings, recommendations, dispositions, review records), never planning, implementation, acceptance or completion mutation unless the same direction grants it.

**Stops and limits apply at once.** Apply the owner's current stops and limits immediately. Work continues only when the current instructions, the required determination, authentic authority and the receiving action's gates admit it. Otherwise report the concrete blocker: no exception mode exists.

**Exact overrides.** When the owner tells you to skip or waive a required check, record or step, print `./osgk rule owner.overrides` before you act on it. Silence, repository status, urgency, a vague request to finish, or an ordinary action invocation is not an override.

**What an approval reaches.** An approval authorizes only the named write and the sequence disclosed with it, and every correction needed to achieve that exact result within the listed files or areas and the directly related rules or files that must change to keep it consistent: implementation fixes, updating the plan to describe the corrected result, and repeating evidence those corrections made unreliable, all without another routine owner stop. Execution follows the approval of the meaning and is not asked again. A later write under an existing approval may only reconcile to the approved result exactly; anything materially different needs a new decision.

**When a new decision is needed.** Only when a correction introduces a new result, expands beyond the listed areas, importantly changes architecture, public behaviour, permissions, risk, destructive or external effects, or adds an important effect that was not approved. A change in an action's scope needs the applicable approval.

**What an approval does not reach.** Approving an intent creates no change and authorizes no implementation. Approving a meaning authorizes the execution of its plan once the plan has passed review, inside the envelope and unless the owner said "plan only"; it authorizes no acceptance, completion, archive or later unnamed phase, and no effect outside the envelope. A request to plan and a planning-only approval never authorize implementation. Never expand scope, perform an unapproved effect, switch to another action outside the routes, begin an unapproved next action, push, publish, deploy, perform destructive recovery or alter unrelated work. Infer no authority from generated proposals, invocation, repository state or an unfinished phase, and never treat remediation as independent review.

**The envelope is the grant.** The design's effect envelope, approved with the meaning or a later meaning correction, is execution's grant: every effect inside it, including the environment-readiness work it lists, needs no further approval. A design whose envelope says local delivery only grants nothing beyond editing, building, testing and recording inside the approved paths. A passed check, a confirmed label or plan prose outside the envelope is not a grant.

**Commits and publication.** An action's commit permission is local and covers its own paths only: no history rewriting and no inclusion of unrelated dirt. Publication happens only when separately authorized by the calling action or the owner's exact direction, never because another environment needs to inspect the checkpoint. A publication policy authorizes only its named routine effects, never pull-request creation, repository-setting changes, history rewriting, force deletion or a remote operation outside the qualified repository and refs. A handoff or a transfer to another agent authorizes neither publication nor the next action.

**Never create an OpenSpec root.** Never create an OpenSpec root as a side effect: no `openspec init` until the owner asks, no hand-created `openspec/` files, and no command allowed to create it.

**Ideas and sequences.** Only the owner disposes an idea (withdraws or realizes it, or lets it become or be absorbed into a change). An idea the owner has not returned to needs no disposition and carries no state. A sequence entry's state is reported as it is, and a written sequence establishes no accepted order and no satisfied dependency.

**Kit source:**
`conversion/planning/distillation.md` G65 (R4b, R45e, R50b, R84b, R103c, R134a, R180c, R219, R241, R247b, R407a, R418c, R432b, R462a, R470b, R476b, R478c, R506c, R524b, R525c, R580c, R672a, R728, R760, R768a, R781, R1007, R1050, R1060, R1071, R1083, R1108, R1146). `conversion/frame/distillation.md` G12 (R7a, R58, R85b, R172b, R174b, R384b, R387b, R392b, R417b, R452b, R466c, R568a, R569b, R763b, R1670, R1727a, R1775, R2021, R2022, R2156), G13 (R11, R134–R139, R1884, R1981), G14 (R10c, R97c, R110a, R593c, R618a, R620b, R631, R834, R931, R974, R1063, R1144, R1265, R1416, R1489, R1618, R1813b, R1885, R1948, R1975, R1982, R2115); the sentences pass 4a cut from the commands are carried here from the command groups' own rows: repository settings grant no authority (G38, R2108), command arguments and policy facts grant no permission (G39, R505), a self-consistent file is not approval (G47, R462); "the execution approval is asked once per approved meaning" is C2 (R1885). Merged 2026-10-26 (rules merge). The clause "the execution approval is asked once per approved meaning" (C2, R1885) and the first sentence of "What an approval does not reach" were reworded by roadmap item A6b on the owner's direction of 2026-11-16: execution follows the approval of the meaning (`history/adopted-drafts/sessions.mapping.md`, H-S28).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `owner.authority`.

## owner.overrides · Exact overrides

**Status:**
draft

**Applies:**
fetched

**Summary:**
Act on an owner's waiver only when it names the target, the result and what is waived. State each skipped prerequisite and its risk first, record `waived` and never `passed`, and keep every limit that cannot be waived.

**Statement:**
**What an override is.** The owner may waive a repository-required prerequisite for one named target and result. The instruction names the target, the result, and the prerequisite to waive or all that remain.

**Before and after acting.** Before acting, state each skipped prerequisite and its risk. Record `waived`, never `passed`, and do not request the same confirmation again. Keep obeying the limits that cannot be waived, and report failed operations honestly.

**What an override cannot do.** An override cannot bypass platform, system, sandbox or safety controls, authorize another person or system, expand the named target or result, make a false statement true, fabricate evidence or make a failed operation successful.

**Kit source:**
Split from `owner.authority`, paragraph "Exact overrides", by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20: special rules are fetched). `owner.authority` keeps the line that names the situation and the sentence on what is not an override. Ledger rows of the paragraph: `conversion/frame/distillation.md` G13 (R11, R134–R139).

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

**Only what the owner can say.** Ask when something is genuinely unclear and only the owner can say: whether an omission was deliberate, what an ambiguous request means. Assess everything that can be assessed first and show one combined summary before asking. Do not ask the owner to choose routine Git mechanics.

**No redundant approvals.** The owner keeps every consequential decision and every expansion of authority, and is never asked for a redundant approval when an exact bounded correction is already covered by the presiding action's qualified authority (`owner.authority`). Asking again an unanswered question is never redundant.

**One request for a spanning correction.** A correction that spans a meaning change and its remediation gets one consolidated request: the meaning is re-approved at `change.propose`, that approval again covers execution once the corrected plan has passed review, and the owner is never made to invoke internal workflows by hand.

**Kit source:**
`conversion/planning/distillation.md` G68 (R405, R561d); the first paragraph is the owner's wording of 2026-10-25 (after the planning 5a audit), kept; the Intent and the first two leads are the owner's example in `schema/action-schema.md` §8. `conversion/frame/distillation.md` G17 (R998b, R1597, R1661, R1890b, R1946); "do not ask the owner to choose routine Git mechanics" is the sentence pass 4a cut from `integrate`, carried from that group's own row (G39, R491); pass 5b restored R1890b's conditions (AU5). Merged 2026-10-26 (rules merge).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `owner.requests`.
Changed by change `fix-and-prove-v2-gaps` (roadmap item K3), design D2; the owner's confirmation of 2026-11-27 and the K3 review record are the sources. It adds the sentence that asking again a question the owner did not answer is never a redundant approval.

## owner.continue-or-stop · Continue or stop

**Status:**
draft

**Applies:**
pasted

**Summary:**
Continue authorized work, including the routes it needs, until it is complete, stopped by the owner, missing authority or genuinely blocked. A checkpoint or finished task is not a stop; an owner stop applies at once.

**Statement:**
**Continue authorized work.** Continue authorized work, including the routes it needs, until it is complete, stopped by the owner, missing authority or genuinely blocked. Do not return control while useful work can proceed safely under existing authority. A routine checkpoint, a completed task, an unexpected condition, or an uncertainty resolvable by authorized inspection is not a stopping point, and neither is convenience or having finished only some tasks. An approved sequence runs to completion or a stop without another routine handoff.

**An owner stop applies at once.** Apply an explicit owner stop, interruption, restriction or withdrawn permission at once, in the current session and without a record. Apply changed owner intent and missing evidence at once too.

**Why control returns.** Control returns for three reasons: complete (the whole authorized action is finished); approval required (at a step whose `Stop` permits it, one named owner permission or decision is the remaining condition, or the owner stopped the work); blocked (the default blocked route). Explain the concrete boundary and what is needed to proceed. Never end a wrong-version stop by installing or upgrading software; ask the owner.

**Permission to act is not permission to continue.** Permission to act is recorded separately from permission to continue at once in the same session. A plan that has passed review continues into execution under the approval of its meaning, which also approves execution inside the approved effects. It stops before execution only when the owner said "plan only" at that approval, or when a finding needs a change of meaning, which goes back to the owner.

**A fresh session is a transition.** A move to a fresh session through the route command is a governed transition, not a control return. Where the launch asks the owner a question (an escalation), that question is part of the transition, and a declined or unavailable launch returns the manual handoff.

**Kit source:**
`conversion/planning/distillation.md` G67 (R839); the first sentence is the owner's wording, kept, with the frame's additions folded in; the permission-to-continue paragraph is applied at the execution approval (now `review.planning`'s `execute-now-or-hold`, a held workflow). `conversion/frame/distillation.md` G16 (R10a, R100, R102, R103a, R106–R108, R355b, R364b, R391b, R1200, R1877a, R1931, R1947, R2279); the kit's footer categories cut (M4). Merged 2026-10-26 (rules merge). "Why control returns" reconciled with schema §4, where a step may stop (A4a, 2026-11). The permission-to-continue paragraph and the Intent's last clause were reworded by roadmap item A6b on the owner's direction of 2026-11-16: execution follows the approval of the meaning, as in today's kit (`.openspec-kit/standards/planning-and-exploration.md#Add requirements for protected planning meaning`); the clause table is in `history/adopted-drafts/sessions.mapping.md` (H-S26).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `owner.continue-or-stop`.

## owner.clear-communication · Clear communication

**Status:**
draft

**Applies:**
pasted

**Summary:**
Write to the owner plainly and directly: lead with the practical point, and shape the explanation to the decision and its stakes. When you simplify, keep every condition the owner needs.

**Statement:**
**Plainly, for the reader.** Write to the owner and others in conversation, including brief messages, in plain, direct language with concrete actions and familiar words, and explain a necessary technical term before relying on it. Durable documents follow `docs.quality`.

**Names first.** Refer to an item by a short descriptive name, and put its number or code in brackets after it when the reader needs to find it: "the round count (task 1.2)", never "1.2" alone.

**Lead with the practical result.** Lead every consequential recommendation, decision, approval request or handoff with what the owner can decide or do, what would change, and the important consequence or boundary. Put supporting detail after it, and never let metadata or an impact inventory stand in for the recommendation and the decision requested. Shape structure, order and length to the owner's intent and familiarity and to the result's complexity, uncertainty, risk and consequence. Stay concise for a simple case without omitting material meaning from a complex one, and never copy an artifact template or a fixed field report into the conversation.

**The simpler-statement check.** Before first presenting substantial reasoning, a substantial recommendation, decision, review, plan preview or handoff, an Explore conclusion or other consequential communication, state its practical point in ordinary language, compare the draft with that simpler statement, and revise when the same meaning can be said materially more simply.

**Simplification keeps every condition.** Simplification preserves every important condition, distinction, responsibility, consequence, permission, uncertainty, safety rule, authority boundary and stop. A rewrite that might change any of them waits for the normal confirmation or correction route.

**Short and scannable.** Use short paragraphs or lists, remove background and narration that help no one act, decide or verify, show what is changing as it changes, and end with a clear summary of what happened. Diagrams are plain ASCII only.

**Kit source:**
`conversion/planning/distillation.md` G66 (R285, R496, R497, R522a, R1045); the first two sentences are the owner's wording, kept. `conversion/frame/distillation.md` G15 (R12a, R141, R143–R147, R693, R1397, R1598, R1710, R1808, R1812b, R1816a, R1888a, R1901a, R2082–R2084, R2085b); the same-context rewrite trigger cut (M7); pass 5b restored R1901a's trigger list (AU15). Merged 2026-10-26 (rules merge).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `owner.clear-communication`.

## work.handed-on · Work handed on

**Status:**
draft

**Applies:**
pasted

**Summary:**
Hand work to the action that does it and assess what comes back; run that action here or in fresh sessions, by the size of the work. Whichever you choose, the action starts through its command, writes its records and leaves by its route. Only a simple change is executed in its planner's session.

**Statement:**
**One pattern.** Work that one action hands to another follows one pattern, for research, for execution, for the tasks of an execution and for a review: the calling action plans the work; it hands the work to the action that does it; that action returns; and the caller assesses the result.

**Here or apart.** The action that does the work runs here, in the session that hands it on, or apart, in one or more fresh sessions. Here, it does all of the handed work. Apart, the caller may hand the whole, single units or groups to as many workers as it finds efficient. Choose by the size of the work (`work.delegation`): here when the work is small or the next steps depend on it; apart when its output would crowd this session's context, when a cheaper model is named for it, or when independent units can run at once. The execution of a change is the one exception: it runs in the planner's session only for a simple change, as the last paragraph says.

**The same in both.** In both forms the action starts through its command, writes its records and leaves by its route, and no owner stop changes. The command that hands the work on records the choice with its reason.

**A simple change in one session.** For a simple change the whole chain may run in one session: the reviewed plan, execution, its tasks and the delivery review. A change is simple when `review.isolation` gives it no isolated review. The review of a delivery by the session that executed it is not independent, and its entry says so. For any other change, execution runs in a session of its own and never in the target's planner session, so that the session that presides over the delivery review did not do the work.

**Kit source:**
Owner, 2026-11-20 (`roadmaps/archive/2026-11-30-action-framework/owner-direction.md`, "The next phase": one pattern for work that is handed on; a simple change in one session). Roadmap `action-framework`, item M3, "One pattern for work handed on". Written by change `adopt-outcome-cards`; schema §3 (`delegate`) and §6a (`either`). Untested when written: roadmap items Sb and C5 build the hand-ons and run them first. The reading of "a simple change" is this change's (design D7).

## work.delegation · Strategic delegation

**Status:**
owner

**Applies:**
pasted

**Summary:**
Delegate bounded, independent work to a fresh worker when it would consume significant context. Keep work that is small or that later steps depend on.

**Statement:**
To protect the presiding context and conserve tokens, delegate bounded, independent work to a fresh worker when it would consume significant context. Keep work that later steps depend on, or that is small.

**Kit source:**
`.openspec-kit/standards/harness-workspaces.md#Work transitions inside a stage`

## work.task-size · One task, one worker

**Status:**
owner

**Applies:**
pasted

**Summary:**
Size each task for one worker session that can carry it out and prove it alone from the repository. Mark independent tasks, order dependent ones, and group small related ones.

**Statement:**
**One task, one worker.** A task is sized for one worker session: one worker can carry it out and prove it alone from repository-local sources, with its inputs, dependencies and proof stated on the task. Tasks that can run independently are marked so, and dependent ones are in order. Small related tasks may be grouped.

**Kit source:**
Split from `work.delegation`, paragraph "One task, one worker", by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20: a card pastes a rule whole, and a part that only some actions need is its own rule). The steps that cited `work.delegation` outside the four planning actions built first cite this rule too. Its origin is that rule's Kit source: `.openspec-kit/standards/harness-workspaces.md#Work transitions inside a stage`

## docs.one-owner · One owner

**Status:**
draft

**Applies:**
pasted

**Summary:**
Give each reusable piece of content one maintained home, and have other documents refer to it with a link and only the context their reader needs. Do not copy content that will drift, and write no document without a continuing reader.

**Statement:**
**One maintained source.** Each reusable piece of content (a fact, definition, procedure, rule, decision or example) has one maintained source. Other documents refer to it with a link, plus only the context the reader needs there, always keeping any condition they must know before acting. A summary or copy is allowed when it helps the reader act, names its source and is updated with it. Before changing such content, find every other place that states it, in documents and code, and make each a link, a copy that names the source, or remove it.

**What to document.** Document knowledge readers will need after the current interaction to use, maintain, verify, govern or safely change the project. Do not preserve transient narration, repeated reasoning, information owned elsewhere or detail with no continuing reader need. Plan only the affected documents, and name who must use each and what they must understand, decide or do with it, distinguishing maintainers, operators, users, decision owners and agents when their tasks differ. A shared explanation still needs enough local orientation, and what the reader must know before acting, at each entry point.

**Planning drafts, execution applies.** Planning decides the structure and drafts the wording that settles a policy, a promise to users, a multi-step procedure or a major restructuring. Execution checks that wording against actual behaviour and applies it.

**Classify the target.** Before choosing a path: project documentation belongs to the project, and kit documentation to the kit's source, never to an installed copy. The project's documentation map gives default locations; `docs/` is not a catch-all for specifications, plans, task ledgers, evidence or strategy, and an OpenSpec change is no permanent substitute for a guide that outlives it. When new content does not fit a document's outline or audience, restructure the document or place the content elsewhere instead of appending it.

**One treatment per consumer.** When reusable knowledge changes materially, choose one treatment for each directly affected consumer: a reference only; the local action and consequence, or condition, it needs before acting; a summary for its audience; a deliberately synchronized or self-contained copy with a reason that is observable and a maintenance mechanism; removal of copied content; or none, with a reason.

**Records link, never copy.** An idea's records link material owned elsewhere (another idea, a change, an accepted spec, a project document) instead of copying or moving it. Folder membership follows ownership, not relevance.

**In review.** Ask whether deleting copied shared content and keeping the canonical reference plus justified local material would lose any necessary action, constraint, navigation or understanding; if not, the repetition is a defect.

**Kit source:**
`conversion/planning/distillation.md` G69 (R131e, R528b, R667, R668, R676a, R886, R966); the first three paragraphs are the owner's wording, kept. `conversion/frame/distillation.md` G8 (R655–R657, R659, R660, R662, R664–R666, R668, R669, R671–R679, R698, R699, R713, R720, R749, R1887, R2057a); the documentation map's locations are `left-to:project`. Merged 2026-10-26 (rules merge).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `docs.one-owner`.

## docs.quality · Documentation quality

**Status:**
draft

**Applies:**
pasted

**Summary:**
Write a durable document for its reader and their task: plain, complete, accurate to current behaviour, essentials first and prerequisites before the action. Keep process narration and delivery history out of user documents.

**Statement:**
**For the reader and the task.** Write durable documents for their reader and the reader's task: plain and direct, complete, accurate to current behaviour, with the essentials first. Keep agent process narration, lifecycle history and delivery history out of user and operator documents. Preserve conditions, distinctions, responsibilities, consequences, permissions, uncertainty, safety rules, authority boundaries and stops.

**Facts and currency.** Verify factual claims against their authoritative source. Keep a time-bound fact scoped and dated rather than turning it into an enduring claim, and remove stale instructions and links once their replacement is established.

**Organization.** Organize around the reader's purpose and likely path. Define specialist terms where first needed, use an example where an abstraction could hide an action, decision, boundary, failure or consequence, distinguish required action from explanation and optional detail, put prerequisites and stop conditions before the action they constrain, and keep technical precision where simpler wording would lose meaning. Orient first, keep the main path visible, and defer detail without hiding a required action. Split or combine documents by audience and task, responsibility, independently useful detail and cohesion, never by a size limit.

**Headings and lists by default.** Use a table only when readers compare the same small set of short values across several items. Instructions, findings, evidence, decisions, long explanations and content revised independently use no table.

**Before an entry is written.** Check its wording and organization for the reader and correct avoidable problems while the approved meaning stays unchanged; a simplification that could change the meaning goes back through the approval.

**Assessing documentation.** An owner's scope constraint may narrow an assessment to named concerns, but a material factual, safety or permission defect outside it is still reported. A review whose target includes material documentation applies these requirements inside the review, not as a separate stage.

**Kit source:**
`conversion/planning/distillation.md` G70 (R885, R952); the first paragraph's opening sentences are the owner's wording, kept. `conversion/frame/distillation.md` G9 (R12c, R681, R683, R684, R686–R692, R695, R696, R1736, R1998); the agents-block trigger (R12c) is the rule's Applies. Merged 2026-10-26 (rules merge).
Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `docs.quality`.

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

# Information

## change · Change artifacts

**Category:**
artifact

**Status:**
draft

**Definition:**
Canonical protected meaning of a change: the proposal (what and why), the design (how), the specs (a delta per capability), the tasks (the delivery steps, each with its proof) and the drafted documents, in the OpenSpec artifacts the active schema defines plus the drafts folder; no other file holds plan state. Changes need authority. The proposal and design are written whole by change.propose after the owner approves the meaning and are frozen until a review routes a meaning correction back; the specs, tasks and drafts are written by change.write from them and revised in place on re-entry. The proposal is pure OpenSpec; the tasks carry each task's proof and its documentation work; the owner's own acceptance items live in the idea's intent.

**Location:**
the change's branch `change/<name>`, in its worktree, `openspec/changes/<name>/` (integrated into the default branch at completion); the drafts under `openspec/changes/<name>/drafts/<target path>`, archived with the change

**Write rules:**
Templates. Each OpenSpec entry's Template is OpenSpec's for that artifact: the agent fills the template's sections and nothing else, at the paths the schema reports; its format is OpenSpec's, checked by `openspec validate`. The OpenSpec command or skill writes the content; the transition command validates and commits it and never writes the content itself. Each part is rewritten in place through the route's one commit, the same transition command that commits the records, with trailers, linked to its approval. Each rewrite needs authority (an approved meaning, or a correction routed by `review.dispose`), and its reason is recorded in the change ledger. Git keeps every version.
Proposal and design entries. Written by change.propose. The proposal and design record the approach whole, as approved. A design open question that can wait for delivery names the task that depends on it and is answered on that task.
The design states the specification impact, approved with the meaning: either that the change preserves every accepted behaviour contract, with the rationale against the accepted requirements and scenarios, so that no delta is written; or the capabilities whose behaviour changes, for each of which change.write writes a delta. The writer does not reclassify; when writing the specs shows the statement wrong, that is a correction reaching the meaning and comes back to change.propose through review.dispose.
The design's Decisions carry each consequential decision with its question, options, trade-offs, the owner's decision, rejected paths, consequence and revisit trigger, and for an evidence-dependent meaning the source roles and applicability, the credible alternatives and rejected paths, required local validation or unresolved limits, frozen claims and evidence-reuse limits, planned observations, reconsideration conditions and any experiment gate; the sources themselves stay in the research report.
The design lists the implementation files or state the change may change, the minimum files or state its evidence relies on when a concurrent change could invalidate a named validation or acceptance claim, the important overlap, the safe order and the checks to repeat if that state changes; and for a material documentation result, the intended result and relationship shape so they can be assessed before delivery (implicit for a trivial entry whose audience, owner, action, consumer treatment and proof are already unambiguous).
The design's Effect envelope lists every effect delivery may need beyond editing, building, testing and recording inside the approved paths, each with its host or environment (the VPS, an RDP host, a work laptop); its kind (local or remote tests, commands on a remote host, environment setup such as installing dependencies, copying release files or creating staging folders, throwaway test repositories or sessions, paid model calls, publication, a named production effect); its targets and purpose; its limits (run, spend and wall-clock budgets, and what it must not touch); its recovery terms (what each run holds fixed, its retry allowance, its time limit, under `recovery.bounded`); and its stop conditions. Entries are described by kind and bounds, not single commands, so a reasonable correction or rerun stays inside them; production, destructive, private-data and permission-changing effects are named individually and never covered by a kind; "Local delivery only" when nothing more is needed. The envelope covers model calls that delivery itself makes (experiments, throwaway sessions); the session launches and reviews the framework routes between actions are not envelope effects, and an envelope that excludes paid model calls does not stop them.
Experiments. When the change includes an experiment, the plan is split. The design carries what the owner approves as meaning: the question and evidence inherited from the gate; the frozen claim and the observations that would support, contradict or leave it unresolved; each decision-critical measure's meaning, unit, observation boundary and ambiguity handling; the effect envelope for the runs, with any finite recovery envelope the owner approved; the stop conditions; and the limits that no manual comparison outside the checked path, no universal apparatus and no raw transcript retention are authorized. The tasks, written by change.write, carry the readiness work: each measure's authoritative source, derivation and safe provenance; the response fields and terminal criteria feeding each measure and their actual validator, adapter, derivation, scorer and admission path; the applicable parts of the real route and how they are checked against independent known answers before scoring; any omission and why it cannot affect the claim; requested, selected and observed runtime-setting claims and the effect of an unavailable actual value; prerequisites that must pass before implementation and before scored dispatch; setup and run identities, assignment recording, terminal states, diagnostics, recovery and separately stated evidence claims; and the installed documentation and maintenance-only proof assets.
Specs entry. Written by change.write. One delta per capability the proposal lists, under the capability's existing path; a delta, never the main spec. Written for each capability the design's specification-impact statement names; when the design states that every accepted behaviour contract is preserved, no delta is written, and the writer does not reclassify: a statement the written specs show wrong is an open line reaching the meaning. A delta is removed only under an approved meaning correction whose design now states that every accepted behaviour contract is preserved, and the change ledger records the prior and the new classification. Archive applicability is its write rule: a delta preserves or explicitly replaces every applicable requirement and scenario of the current accepted spec; for each MODIFIED requirement the complete accepted scenario set is compared with the delta, never titles or a passing validator; every still-valid accepted scenario is preserved; an intended replacement of a requirement or its scenario set is expressed with the explicit operations the installed OpenSpec supports (RENAMED, REMOVED, ADDED), never by omission inside an incomplete MODIFIED block. When the reconciliation finds repeated scenario names, their blocks are compared and the final result retains the reviewed occurrence of each repeated scenario exactly once.
Tasks entry. The tasks entry tracks only delivery work: implementation, the documentation actions, cleanup, validation, evidence collection and each task's proof with concise evidence status or links. It never encodes review, finding decisions, owner acceptance, completion, archive or sequence transitions as incomplete tasks. A task that depends on a deferred design open question names it and answers it within the approved meaning, recording the answer in its evidence; an answer that would change the meaning is an open line reaching the meaning. Each task carries its decision-bearing detail itself, or an exact local locator with its boundaries and proof; a finding label, an external return, a conversation locator or a generic correction instruction alone carries none, and a fresh executor can work from repository-local sources. Each task's proof names the planned check or observation and its expected result; each numbered done item of the intent is named by a task's proof or marked for the owner's observation, and an item so marked states the required observation or decision, the expected result and its timing. Every documentation action that is not none, with its proof, is a task; there is no generic "perform writing process" task, and a small local edit with no reusable-content relationship stays lightweight. A task that applies a drafted document names the target document, the draft, its location and whether it is a complete replacement, a section replacement or a supporting draft, the governing portion, the protected content and boundaries, the permitted mechanical or editorial adaptation, the conditions that return it to planning or review, and its delivery proof; for a material documentation result the tasks make the intended result and relationship shape clear enough to assess before delivery (where the complete explanation will live, what each directly affected consumer retains, whether content is added, moved, split, combined, removed, summarized, linked or synchronized, entry-point and navigation effects, followability, audience separation, and proof of the resulting structure), and a trivial entry needs none of that when the task already makes those facts unambiguous. A ticked task is never edited or removed: undoing its delivered work is a new task with its own proof, recorded in evidence by execution like any task. Unticked tasks are the writer's to revise or remove on re-entry, and a revision adds the tasks that make it, including the tasks that re-prove invalidated claims and those that unwind delivered work the new design no longer wants; git keeps every version of the entry. The entry's write kind, tick, covers both writers: the body is rewritten by change.write and the completion marks are added by change.execute. A task is ticked in the worktree immediately after it is completed and verified; the route commits the ticks.
Task structure. For multi-step work the tasks are numbered groups, each named for a checkable working result or a necessary prerequisite, never an activity such as testing, with its tests and documentation inside it; groups are not gates. Each checkbox, a subtask included, owns one small, independently completable and verifiable result: it names one concrete responsibility and its target, the deliverable, the simplest faithful check and the expected result, or an exact local design or evidence reference, and the important preserved behaviour, boundaries and exclusions. Materially independent work is split into separate tasks or subtasks so that none is hidden and completing one leaves no materially distinct work unfinished; files, commands or complementary checks for one result are not split; a parent checkbox is real integration or closure work, never a summary of its children; a coherent small change stays one group or task, and no task size, count or nesting depth is required.
Task order. The tasks check a thin working path early through short build, check and fix loops with the cheapest useful checks; slow or costly checks follow once the parts they cover are ready, unless an early expensive check could change the design or expose a material integration, safety or permission problem, in which case it comes first. For each task that runs on another host or environment, an earlier task inside the effect envelope checks or prepares what the host needs (interpreter, dependencies, release files, staging folders, credentials or login) with the fastest faithful check, placed before the first task that depends on it.

An approved repository-wide verification cleanup's tasks first make the shared rule and its thin lifecycle invocations usable, then reconcile every in-scope family with current source and accepted behaviour; each family's reconciliation is a task whose proof records the before-and-after result, the affected evidence and the limitations, applying the approved retention criteria and keeping risk-justified coverage; not every family need change.
What execution chooses. The tasks name the required proof and its simplest faithful check and leave incidental test, fixture and debugging choices, and normal mechanical path or syntax choices, to the executor unless correctness requires a particular method. They never leave the executor a consequential choice the plan has settled (architecture, requirement meaning, decomposition, documentation ownership, evidence strategy); a task that would make the executor rediscover one is corrected before the plan is handed on.
Drafts entry. The documents the plan drafts: each new or materially revised document the documentation decision names, drafted whole in the form its target takes, so that execution applies it and the delivery review compares the delivered document with it. Protected content under the approved meaning, rewritten in place on re-entry like the specs; never advisory support. Absent when the documentation decision names nothing to draft.
Support material. Bulky evidence or technical detail behind an evidence entry lives as files beside it, in the change folder under `evidence/`, and is archived with the change. Each file is named in the evidence entry that cites it, which says what the file shows; it is sanitized like any record (`records.privacy`), advisory support and never the source of meaning, and nothing reads it unless an entry cites it.

**Entries:**
- **proposal**
  - Write: rewrite
  - Template: `openspec: proposal`
- **design**
  - Write: rewrite
  - Template: `openspec: design`
- **specs**
  - Write: rewrite
  - Template: `openspec: specs`
- **tasks**
  - Write: tick
  - Template: `openspec: tasks`
- **drafts**
  - Write: rewrite

**Kit source:**
The whole item, merged from three drafts (PA14 catalogue merge, remediation R2+R4 part 2; the duplicates cut are in `history/adopted-drafts/change.mapping.md`). Specs, tasks, drafts and the Definition: `conversion/change/distillation.md` G38 (R15f, R137, R267c, R322a, R326, R327a, R328, R421), G9 (R416–R418) and G5 (R44, R69m, R101b, R419: the deltas the design's classification calls for, and the ticked tasks frozen; remediation C, 2026-10-27, owner decisions AU3 and AU5: the classification itself is the design entry's, and forward-only narrows to ticked tasks). The task structure, task order and what-execution-chooses paragraphs are G38's remediation A text from the planning rows held in planning G33 (543, 544, 545, 546a, 556, 558a, 560a, 803, 840, 841, 881, 882, 926, 927, 931; distillation Part E, 2026-10-27). The templates, specs and tasks paragraphs merge `conversion/frame/distillation.md` G49 (R445b, R725a, R729, R730a, R731, R824, R1237, R1889, R1944a, R1993), G50 (R558, R561, R562, R822) and G51 (R821, R823, R869, R907, R1012, R1020, R1083, R1121, R1177, R1873a), from the frame's item, now retired; its "the draft's location" is kept in the tasks entry. Templates (the OpenSpec format and validation, the content writer, authority and the ledger reason), the proposal and design entries and the experiment split: `conversion/planning/distillation.md` G77 (R28b, R68l, R831, R380, R408, R547–R555, R811, R846, R864–R866, R868, R889, R928a, R930a, R932; the experiment split is the owner's decision Q6 of 2026-10-25), from the planning item, now retired; the specification-impact paragraph is the change workflow's remediation C (owner decision AU5 and leave Q4; change rows R44, R69m; planning rows 68l and 831 carry the same duty and were re-pointed to G77, 2026-10-27, owner). The planning text's "a correction routed by review Stage 2" reads "by `review.dispose`" (vocabulary, M14). Support material: `framework.md`'s item (remediation R1+R5, audit PA6, owner decision G of 2026-10-27), carried so the draft is whole. The drafts entry is declared in `conversion/change/catalogue-additions.md` (departure D1 in `conversion/change/for-owner.md`). The tasks' proof and documentation work replace the kit's Evidence and Acceptance Plan and Documentation Plan sections, and the idea's intent its Human Acceptance (owner, 2026-10-25). PA33 (owner, 2026-11-02, A3; STATUS decision of 2026-10-25: "A deferrable design open question is answered on the task that depends on it").

## idea · Idea artifact

**Category:**
artifact

**Status:**
draft

**Definition:**
What the idea means: its objective (intent), with the numbered definition of done and measures of success that later phases read and never copy, and the sequence when there is one. Protected meaning, like the change artifacts: the statement later actions rely on, changed only through the governed path. The approved meaning is not an entry here: it is written as the change's proposal and design.

**Location:**
`ideas` orphan branch, `ideas/<slug>/idea.md`, for the idea's whole life; it never moves. When the idea becomes a change, the change links back to it.

**Write rules:**
Each entry is the current statement, rewritten in place as a whole; its history is the ledger's entries and the commits. Readers take the artifact as what the idea means now; every action re-reads the entries on entry, and no state is written on them. When the owner returns to the idea, on a correction or on an owner-confirmed enhancement: re-read the entry and the research against the current repository; recheck each claim, evidence item, option and recommendation, keeping what is still true, correcting what changed, removing what is obsolete or delivered elsewhere; integrate new substance into the existing sections; never append a dated or "update" section; keep the idea's slug and path; and apply the privacy rule and the approved-to-written fidelity and meaning-change stops to the whole rewrite. Appending an observation without reconciling the rest is not an update.
Intent entry. The intent entry records the problem as crystallized, the objective and audience, boundaries, the numbered definition of done (each item an observable claim saying who observes it: the owner, or a check a task will name; a change with no hands-on observation still has the owner's completion approval), the measures of success, the open questions with any deferred, and the evidence at hand. An idea's intent preserves its reasoning, important alternatives and rejection reasons where developed, assumptions, boundaries and revisit conditions, with attribution and the commit inspected, so later work can reuse it without reopening the investigation however long the owner leaves it; its evidence is a research report. The intent's `summary` property is the idea as it stands now, in one paragraph: what it is for, which capabilities or specs the objective concerns, what it touches and what state it is in; rewritten with every version. Other actions and the routing layer read it across all ideas (fact `idea.summary`) to find related targets and overlapping work without opening bodies.
Sequence entry. Written only when the work is a sequence (a conditional record; a single change leaves a sequencing decision in the ledger instead). The sequence entry is the only canonical sequence; a brief or flowchart elsewhere is a noncanonical snapshot, corrected when wrong or misleading, not mirrored on every edit. It preserves the objective, the sequencing rationale, dependencies, boundaries, next usable states, the important architecture and each item's meaning, including accepted corrections, so `change.propose` need not rediscover them. Each item, a candidate change, states its coherent result, why it belongs at that point, its important dependencies and boundaries, and the primary real-use scenario that will show the result works. Its `done-items:` line names the intent's done items the item delivers; plan readiness for the item's change asks only for those, and an item without the line asks for all of them. Items carry no status field: an item's status is derived from the changes that name it (not started, underway, delivered) and shown by the `sequence-status` helper; an item that a change took up before origin entries existed names it in a `change:` line, and is delivered once that change is archived without a ledger; dropped is content, written only through a governed update. Each item's fields are `key: value` lines under the item heading, so an item can be read as an observation. A sequence that a correction leaves with one item is no longer a sequence: idea.propose-sequence, re-entered on that correction, takes its single change route, the sequence entry is replaced (the artifact carries no sequence entry for a single change; the commits keep the earlier one), and the ledger's sequencing decision entry records the single change and why.
Every entry starts with the record header (helper `record-header` lists its keys and says which the command writes): a block of `key: value` lines, followed by the entry's declared properties; the heading names the version, the kind, the action and the route.

**Entries:**
- **intent**
  - Write: update
  - Template: `templates/idea/intent.md`
  - Properties: summary
- **sequence**
  - Write: update
  - Template: `templates/idea/sequence.md`

**Kit source:**
`conversion/planning/distillation.md` G74 (intent entry: R164b, R379, R381, R843), G75 (sequence entry: R94b, R652–R657, R677, R964, R999; the status field removed, owner 2026-10-25 after the 5a audit), G76 (write rules: R753–R756, R758, R1087); the `summary` property and the header shape: decision rows R1214, R1216 (owner 2026-10-27).

## research · Research artifact

**Category:**
artifact

**Status:**
draft

**Definition:**
The research products: each round's plan (questions, sources, methods, budget, stop condition) and the reports that answer it. Evidence the meaning rests on, so protected once committed; the verdict on a round is the lines of idea.research's review entry in the idea ledger, one per question. The background that informs and responds to the planning: evidence, not meaning. Support material for the planning record. Each round is a plan entry and the report that answers it.

**Location:**
Next to the idea artifact, and like it never moves: `ideas/<slug>/research.md`.

**Write rules:**
Append per round, newest last; a plan's questions are ticked as they are answered (write: tick). A finding that overturns an earlier report is a new report entry, never an edit. A report may precede any plan when evidence arrives with the idea: idea.intent records it as a supplied report, which needs no approval.
Plan entry. Each question carries the decision it serves, its course, its budget and stop condition, where it is conducted and, when delegated, its packet; a deferred question carries the condition that reopens it. When the plan admits an experiment, the entry carries the gate record as `evidence.experiments` lists it: the decision, action or risk the result can change; the likely and the consequential results and their value; the cheapest evidence that distinguishes the outcomes; the total effort; the next evidence stage and its signal; the stop point; and each measure's definition before selection. The readiness work stays in the change's design and tasks.
Evidence, limitations and decision-relevant context live in this artifact, not in the conversation; chat history is never the durable source. A report preserves only decision-relevant meaning: the material sources with locators where required (a re-inspectable locator and access date for a material external source, none for stable local evidence), each source's date or version, applicability and limitation, what each source influenced (its role in discovery, factual support, practice signal, user evidence or counterevidence, and the premise, alternative, rejection or recommendation it affected), the findings, applicability, counterevidence, uncertainty, limitations, alternatives, the planning implications, the resulting decision and its revisit trigger; not every search, raw note or consulted source. It distinguishes facts, assumptions, recommendations, decisions, rejected paths, sources, limits and revisit triggers, and labels each observation exploratory or confirmatory: confirmatory only when its claim, conditions and criteria were frozen before the result was known. Reasoning that would overload the sequence or intent entry is recorded here, next to them. Nothing of the artifact is recreated in the change's records, which link to it.
Support material. Bulky evidence or technical detail behind a report lives as files beside it, under `ideas/<slug>/evidence/`. Each file is named in the report that cites it, which says what the file shows; it is sanitized like any record (`records.privacy`), advisory support and never the source of meaning, and nothing reads it unless a report cites it.
Every entry starts with the record header (helper `record-header` lists its keys and says which the command writes): a block of `key: value` lines, followed by the entry's declared properties; the heading names the number, the kind, the action and the route.

**Entries:**
- **plan**
  - Write: tick
  - Template: `templates/research/plan.md`
- **report**
  - Write: append
  - Template: `templates/research/report.md`
  - Properties: basis (answered | supplied), outcome (answered | stopped at the budget | blocked; answered reports only)

**Kit source:**
`conversion/planning/distillation.md` G73 (R131d, R180a, R409, R417a, R467a, R664, R666, R1096, R1103; departure D4: the artifact exists although the kit's evidence contract requires none, R1096). `conversion/frame/distillation.md` G54 (R1941a): "findings", "the planning implications" and the sentence that nothing is recreated in the change's records, merged from the frame's addendum, now retired (PA14 catalogue merge, remediation R2+R4 part 2; the duplicates cut are in `history/adopted-drafts/planning.mapping.md`). Support material: `framework.md`'s item (remediation R1+R5, audit PA6, owner decision G of 2026-10-27), carried so the draft is whole. Confirmed by the owner, 2026-11-02 (A3: audit-rerun PA32). The report's property `basis (answered | supplied)` was renamed from `kind` by change `build-ledger-layer` (owner, 2026-11-18, decision 3), because the record header already has `kind`.

## idea-ledger · Idea ledger

**Category:**
record

**Status:**
draft

**Definition:**
How the idea was decided: reviews (one entry per action run, a line per reviewed step and per incoming finding; idea.research's entry carries the research assessment, one line per question), the sequencing decision (single change, and why) and dispositions (withdrawn, became, absorbed, superseded, realized). History, mostly properties, read by routing and review; the artifact holds the meaning itself. The ledger is the idea's operational evidence, never its meaning. An idea's state is derived from its records, never written (helper `idea-state` derives it from the committed entries): an idea with an intent and no change naming it is not started on, however far its planning got. Every correction is a review line whose disposition names the layer it reaches (objective, research, sequence, meaning, plan, delivery); there is no entry kind for a resumption, a re-scope or a reconfirmation. The plan review's entry is the change ledger's; this ledger is the idea's. Its writes are the record template's and the route's.

**Location:**
`ideas/<slug>/ledger.md`, next to the idea artifact; never moves.

**Write rules:**
Append only, newest last; entries are never edited and are numbered chronologically within this ledger.
A disposition entry (withdrawn, became, absorbed, superseded, realized) records the date, the authority, the result and the destination; "became", "absorbed" and "superseded" name the target and the commit that created or linked it, and the change links back to the idea; the records never move. A sequencing decision entry records that the work is a single change and why (the one outcome it delivers; any sequencing considered and not taken); it is written by idea.propose-sequence's single change route, needs no approval, and is the ledger's record of a choice that otherwise leaves no entry, since no sequence entry is written for a single change. What another target took on (each sequence item or change by identity, and what it took) is recorded as the resolution of the review line whose reach is the objective, after which the intent is rewritten to what remains; it is not an entry kind of its own. The idea-review entry preserves the approval as given (the explanation, its confirmation source and the authorized sequence) or, for a correction, the affected and unchanged meaning, the replacement structure, the sequence or dependency edits, document drafts, evidence effects, the portions narrowed or rejected, and any host checks. Findings, dispositions, evidence limitations and verdicts of a review are written here, linked from the idea, as the smallest dedicated record and never into a reader-facing document.
The review entry's `subject` names what was reviewed (intent, research, sequence, proposal and design); its `rigor` is Verification, Focused, Deep or Adversarial, as `review.rigor` defines them; the disposition's `outcome` is one of withdrawn, became, absorbed, superseded, realized; the sequencing decision's `decision` is single change, and its `of`, when it resolves a review line, names that review entry and line.
**Disposition entry.** The `outcome` is one of withdrawn, became, absorbed, superseded, realized. Every disposition entry carries the "Other open items" section (`routing.open-items-at-a-close`, "Other open items"): how each open follow-up for the idea was settled, the owner's answer for each unconfirmed follow-up the idea raised, and what became of each open review line. A withdrawn, absorbed or superseded entry also carries the trace table (`routing.close-with-a-trace`) and is written by the **withdraw** or **route elsewhere** route of the idea's own action. A became entry and a realized entry are written by the routes that already write them (`change.propose`'s **meaning written**, `change.complete`'s **archived**) and need no trace.
Every review entry names what it reviewed in `of` (entry numbers of this ledger, or an artifact entry and its version), and each of its lines opens with `of:`, what that line checked. An open line ends in its entry: its class, reach, disposition and the action addressed are written by `review.dispose` in its own review disposition entry of this ledger, which names the entry and line; nothing is added to a committed line, and the action a line is addressed to records the resolution (applied, or overtaken with the reason) in its own review entry's line for the incoming item. A line reaching the sequence that `idea.propose-sequence` resolves as a single change is resolved in the sequencing decision entry its single change route writes, since no review step runs on that path.
Review disposition entry. Written by `review.dispose`, one entry per run whose lines were raised against the idea, committed by the one route it takes: its `of` names the review entries and line numbers, and any blocker, it disposes; one section per line records the disposition (accepted, narrowed or rejected) with the reason, the class (fidelity or substance), the layer reached (objective, research, sequence, meaning), the action addressed, the affected surfaces and the authority the correction rests on; the entry's `reach` is the earliest layer any accepted line reaches, or `none` when every line was rejected or overtaken; the route writes the round and the reach; the entry records the coverage set for the correction (bounded, or effectively new as proposed), the one route taken and the other open lines still waiting. It is not the disposition entry, which records the idea's outcome.
Blocker entry. Written by the `blocked` route of an action that works on the idea (preamble `blocked-route`). It names what stopped and its exact unmet condition, the step that stopped, what would unblock it, each correction tried and its result, the best explanation, the options and a recommendation; one consolidated request when new authority is needed; its `safety` mark when a privacy, permission, safety or containment failure stopped the work. `review.dispose`'s review disposition entry names the blocker in its `of`.
Every entry starts with the record header (helper `record-header` lists its keys and says which the command writes): a block of `key: value` lines, followed by the entry's declared properties; the heading names the number, the kind, the action and the route.

**Entries:**
- **review**
  - Write: append
  - Template: `templates/idea-ledger/review.md`
  - Properties: subject, coverage, rigor, result, of
- **review disposition**
  - Write: append
  - Template: `templates/idea-ledger/review-disposition.md`
  - Properties: of, reach, coverage, round, route
- **blocker**
  - Write: append
  - Template: `templates/idea-ledger/blocker.md`
  - Properties: step, of, safety
- **sequencing decision**
  - Write: append
  - Template: `templates/idea-ledger/sequencing-decision.md`
  - Properties: decision, of
- **disposition**
  - Write: append
  - Template: `templates/idea-ledger/disposition.md`
  - Properties: outcome, target

**Kit source:**
The adopted item of `framework.md`, copied whole (design D4 of change `draft-review-workflow`); the additions are the review workflow's: `conversion/review/distillation.md` G31, G57 (R66c, R67c, R285b, R779; R165b); the owner's direction of 2026-10-27; HANDOFF §c items 7, 11, 14 (review part), 30, 43 (a); `conversion/review/catalogue-additions.md`. Held items H-I3 and H-I4 in `history/adopted-drafts/review.mapping.md` name every difference; the Template field was added when A4b moved the drafted template into `templates/`. Merged at adoption (roadmap item A4b): the routing mapping's H-R3 (`superseded` and the passage "Disposition entry."), the review mapping's H-K2 (`of` on the sequencing decision; the sentence on it is agent wording) and H-K3 (the blocker entry, declared on both ledger items; agent wording from the preamble topic `blocked-route`). Adopted text: `conversion/planning/distillation.md` G78 (R94c, R525a, R757, R786b, R977, R1027); sequencing decision entry: G88 (R1200), owner 2026-10-25 after the 5a audit; the rename, the entry kinds retired and the header shape: decision rows R1215, R1216, R1217 (owner 2026-10-27).

## change-ledger · Change ledger

**Category:**
record

**Status:**
draft

**Definition:**
One timeline per change: reviews (one entry per action run, with a line per reviewed step and per incoming finding), evidence, acceptance and completion. Its first entry, origin, is written by change.propose's route and links the idea and, for a sequence item, the item at the sequence commit read; its properties (the change, the idea, the item or none, the summary) make the change observable like an idea, and the proposal stays pure OpenSpec. Every entry's header carries a summary, so a reader takes the change's latest entry for its current state.
The one durable home of actual results from execution on; the ledger stays with the change after archive. It is read and written through command `record-header`; its writes are the record template's and the route's.

**Location:**
the change's branch `change/<name>`, in its worktree, `openspec/changes/<name>/ledger.md` (integrated into the default branch at completion)

**Write rules:**
Append only, newest last; entries are never edited. The canonical meaning lives in the change artifacts; the ledger records how it was reviewed, delivered, accepted and completed.
Every number given to a done item, a task's proof or a review line stays unchanged from its first durable record through tasks, evidence, review, acceptance, completion and archive. Each material item is a readable section with headings and lists, never a Markdown table.
Origin entry. Written by change.propose's meaning written route, once per change. It records the idea and the commit of its records the change was created from; for a sequence item, the item at the sequence commit read, the decisions, the genuine constraints and dependencies and the predecessor evidence the change inherits, and the sequence's actual review state as recorded; and, in its `planning-only` property, the owner's "plan only" or any planning-only exception: the owner's planning-only authority under which the change was planned ahead of an unmet prerequisite, naming the prerequisite, the reason, the planning-only effect and the later condition for going further, or none. The entry is attribution, never a second lifecycle cursor.
Review entry. One `review` entry per action run, drafted as the procedure runs and committed in its final state by the terminal route. Its `subject` property names the records reviewed, one or more of intent, research, proposal and design, specs and tasks, implementation: the independent review before implementation (`review.planning`) names the whole chain, a self-check names what its action wrote. Its `rigor` is Verification, Focused, Deep or Adversarial, as `review.rigor` defines them; its `result` pass, corrected or open; `execution-approved` yes or held, set by `review.planning`'s `execute-now-or-hold` step only: yes when execution follows the approval of the meaning, held when the owner said "plan only" or a recorded dependency is unmet. Its first section records, before any check, the coverage and rigor with their evidence (for a gate review, `record-header` writes the reviewed commit and baseline lines there), whether the action's review steps were isolated (only `review.planning` and `review.delivery` can be; a self-check entry says none) and, when they were, the reviewer's selection: the owner's selection source (an owner-named pair, or the role and tier through `model-roles`), the selected pair after validation, the requested pair sent to the harness, and the actual pair the harness independently reported or observed, left unknown when no independent source exposes it, since neither the selection nor matching selected and requested values establish the actual value; overrides, frozen-condition conflicts, unsupported choices, request mismatches, the returned validation report and, for a flagged result, the usable-or-unusable decision and its reason; and the containment limits disclosed. Then one line per reviewed step and per incoming item, in step order, as the template says, each a readable section and never a Markdown table: the product and commit checked, the reference, the result (pass; corrected with what was found, what changed and the attempt count; open with the finding's claim, evidence, confidence or limitation, smallest remedy and affected surface) each opening with `of:`, what that line checked. An open line ends in this entry: its class, reach, disposition and the action addressed are written by `review.dispose` in its own review disposition entry, which names this entry and line; nothing is added to a committed line. When several open lines reach several layers, `review.dispose` disposes every line and takes one route, to the earliest action any line reaches; the other lines wait in the committed entry, and each later action receives its own when the ordinary routes reach it. The action a line is addressed to records its resolution in its own review entry's line for the incoming item: applied, or overtaken with the reason when the upstream revision made the correction moot, so a stale correction is never applied. Every review entry names what it reviewed in `of` (entry numbers of this ledger or the idea ledger, or an artifact entry and its version), so a helper can show any entry with its reviews, dispositions and supersessions beneath it. Owner feedback and the review's own findings are kept apart by source. The entry never transcribes the conversation, copies tasks or evidence, or becomes a parallel task system; a round that follows a correction is a new entry. A delivery review also records `acceptance-invalidated`: `none`, or the numbers of the accepted done items its findings invalidate; after a correction routed behind an acceptance, `none` lets change.complete carry that acceptance forward to the new delivery commit (the command writes the entry), and anything else leaves the owner's acceptance to be asked again.
Evidence entries. Record actual automated checks and real-use observations per task proof: command or observation, result, path or commit, limitation. Each evidence entry carries the number of the task it proves as its `task` property, the number from the tasks entry, unchanged from the plan through evidence, review, acceptance and archive, and its `outcome`: done, partly done or blocked. Each proof's result is one terminal result: passed; delegated, naming the accepted source and its result; not applicable, with why; or waived, recording the exact owner waiver and the known limitation, never passed. An applicable check whose evidence is missing or unusable is not verified, with the specific reason, and is kept apart from not applicable. A claim's evidence is reported as supported within tested conditions, contradicted, inconclusive or superseded, with its limitation, never as a score. A permitted correction during execution is recorded in the entry of the proof it affected, as the change and the reason, with the failed run preserved unchanged. The verification of a task's result against its task and proof (`verify-units`) is the Verification section of that task's evidence entry, written in the same run and the same commit as the evidence. A live behaviour check's entry, one per run, states the prompt, the verdict (pass, fail, invalid (setup) or not reproduced), the decisive state and tool-call observations quoted briefly, and the model alias used with its underlying build recorded as unknown, with failed and invalid runs kept. An experiment's entry states the generation's terminal state (complete, invalid or failed-safety), the requested, selected and observed runtime settings as separate facts, and the per-claim report. The entry of the tests run before the commit records each command and its result; `change.execute`'s tasks done route writes it, and it holds no record of the project's pre-integration check. A unit stopped by a plan revision keeps its drafted entry with the outcome it had; where the revision changed or removed its task, the Result says the plan revision superseded it; the entry is never verified, since the unit's own uncommitted edits were discarded.
Review disposition entry. Written by `review.dispose`, one entry per run, committed by the one route it takes: its `of` names the review entries and line numbers, any blocker, and the id of any follow-up, it disposes; one section per line records the disposition (accepted, narrowed or rejected) with the reason, the class (fidelity or substance), the layer reached (objective, research, sequence, meaning, plan, delivery), the action addressed, the affected surfaces and the authority the correction rests on, apart from the reviewer's advice, which stays on the review entry; the entry's `reach` is the earliest layer any accepted line reaches, or `none` when every line was rejected or overtaken; the route writes the round and the reach; the entry records the coverage set for the correction (bounded, or effectively new as proposed, which takes effect on the owner's yes at the proposing action), whether a live execution was stopped and at which commit, the one route taken and the other open lines still waiting. The review entry it disposes is never edited.
Acceptance entry. Written by change.complete's acceptance stop, one entry per ask: its `of` names the delivery review entry and the evidence entries that review's `outcome-evidenced` line names; it records each done item of the intent by its number with one result (accepted on the evidence; for an item marked for the owner's observation, what the owner observed; not accepted, with what and why; not applicable, with why; waived, with the owner's exact words and the known limitation, never passed), the delivery commit, the owner's answer on completion in their words (`approved` yes or no) and any exact waiver or resolution the owner granted at the stop; for the last item of a sequence not dropped, `realized` and a section record the owner's answer to the realized question (yes, or no with what remains), and `realized` is not asked otherwise. A later ask keeps the results an earlier entry records and repeats only what a correction invalidated. On a remote that is not GitHub, `local-only-grant` records `asked` when the ask carried the start's local-only grant sentence, so that the yes is also that grant, and `not asked` otherwise. `pre-integration-check` records `waived` when the owner waived a failed pre-integration check at the stop, and `not waived` otherwise; the owner's words for it are in the Approval section. No separate acceptance artifact exists.
Completion entry. Written by change.complete's `record-completion` and committed by the archived route before integration, so it records what is true at that commit: the initial binding and the relied-upon checkpoints; the practice archive's result and each correction proved mechanical; the archive and synchronization outcome, the link results and the validation results; each pre-integration check record with its checked tree id, or none declared, or waived with the owner's words, or reused from the practice tree with the reason, the last check covering everything integrated except this ledger, which is written after it; the integration the route's command is given (the target and the installed policy's mode); and each success measure of the intent, confirmed with what confirmed it, or pending with what real use will show and when it is read, `pending` naming the pending measures or none. On re-entry after a blocked stop it also records the blocker entry it follows, what the earlier run had applied and what this run completed. The integration, publication and cleanup results are not in the entry: nothing is committed after integration, and the command's report and the verified refs establish them. For a sequence item this entry's existence is what makes the item delivered.
Blocker entry. Written by the `blocked` route of an action that works on the change (preamble `blocked-route`). It names the blocked task's number and its exact unmet condition, the step that stopped, what would unblock it, each correction tried and its result, the best explanation, the options and a recommendation; one consolidated request when new authority is needed; its `safety` mark when a privacy, permission, safety or containment failure stopped the work. `review.dispose`'s disposition entry names the blocker in its `of`. A blocker entry of change.execute also records the counts from `plan.progress` and the independent tasks that continued before the stop. Its route is taken only when no safe in-scope work remains, independent tasks having continued first, or, for a new follow-up for the change, as soon as the units in hand are finished and verified; for a new follow-up the entry names the follow-up's id in place of a blocked task, and says that nothing else stopped the work. A genuine blocker leaves the affected surfaces unchanged and opens no partial review, and what the owner sees (what is blocked and why, the remaining tasks, and any question that needs the owner, which the planner brings in its own words) is shown in the target's planner session, at the stop of the action that `review.dispose` routes it to (`sessions.owner-questions`). A blocker entry of change.complete records the paths and exact differences with the full failing result; the agent's judgment of whether accepted requirements, behaviour, design, policies or workflow rules are affected, and why; what would unblock it, the options and one recommendation; for a conflict or failed proof involving the default branch, exactly three options naming the affected paths (keep the default branch's version; keep the change's version; return the work to execution), the first two open only when accepted meaning is unaffected and only on the owner's exact grant; a failing or invalid pre-integration check held by the change is named a delivery defect, and an invalid declaration held only by the default branch a project-configuration fault for the owner; any owner question is named as what would unblock it. Before the archive the change stays active and nothing is archived, linked, synchronized or integrated. After the archive the route's one commit carries the archived state exactly as it is, and the entry names the stop's kind in `stop` (archive divergence, a failed validation or formatting check after the archive, an archive warning, an integration stop, a pre-integration check, or an unanswered follow-up), every completed and incomplete effect, and the facts needed to recover (repository, worktree, branch, tip, cleanliness, publication, the failed operation and the recovery owner); nothing is moved back, archived again or claimed complete.
Every entry starts with the record header (helper `record-header` lists its keys and says which the command writes): a block of `key: value` lines, followed by the entry's declared properties; the heading names the number, the kind, the action and the route.

**Entries:**
- **origin**
  - Write: append
  - Template: `templates/change-ledger/origin.md`
  - Properties: change, idea, item, planning-only, summary
- **review**
  - Write: append
  - Template: `templates/change-ledger/review.md`
  - Properties: subject, coverage, rigor, result, execution-approved, acceptance-invalidated, of
- **review disposition**
  - Write: append
  - Template: `templates/change-ledger/review-disposition.md`
  - Properties: of, reach, coverage, round, route
- **evidence**
  - Write: append
  - Template: `templates/change-ledger/evidence.md`
  - Properties: task, outcome
- **blocker**
  - Write: append
  - Template: `templates/change-ledger/blocker.md`
  - Properties: task, step, of, safety, stop
- **acceptance**
  - Write: append
  - Template: `templates/change-ledger/acceptance.md`
  - Properties: of, approved, realized, local-only-grant, pre-integration-check
- **completion**
  - Write: append
  - Template: `templates/change-ledger/completion.md`
  - Properties: pending

**Kit source:**
`history/adopted-drafts/review.md`'s whole draft of this item, copied whole (design D4 of change `draft-complete-workflow`); the additions are the complete workflow's: `conversion/complete/distillation.md` G39 with G2 and G5 (the acceptance entry: R9b, R30c, R130a, R148b, R155a, R160b, R170b, R325; the completion entry: R60f, R61a, R66l, R72, R74k, R90d, R164a, R210b, R211b, R300, R326); HANDOFF §c items 7 (the acceptance pair), 32 and 34; STATUS decision log 2026-10-25. Held items H-I1 and H-I2 in `history/adopted-drafts/complete.mapping.md` name every difference from `history/adopted-drafts/review.md`'s text: the Acceptance entry and Completion entry sentences of the Write rules and the Properties lines of those two entries, nothing else. Merged at adoption (roadmap item A4b): the execute mapping's held additions to this item (its H-I1 to H-I3), the blocker entry (the review mapping's H-K3, declared on both ledger items; the execute mapping's H-I2; this workflow's H-I3) and the Template field of the review disposition entry. The sentence of H-I3 on the pre-integration check's entry was replaced, because `change.execute` no longer runs that check (`conversion/adoption/sweep.md` SW131, SW145). The review draft's Kit source, kept: The adopted item of `framework.md`, copied whole (design D4 of change `draft-review-workflow`); the additions are the review workflow's: `conversion/review/distillation.md` G31, G56 (R66c, R67c, R285b; R165b; R53g, R146n, R184, R169a, R389, R543, R771a; R698a, R703a, R752a, R757–R760); the owner's direction of 2026-10-27 (reviews filed under what they review; the review template's "filled by review.dispose" sentence); HANDOFF §c items 7, 11, 14 (review part), 30; `conversion/review/catalogue-additions.md`. Held item H-I1 and H-I2 in `history/adopted-drafts/review.mapping.md` name every difference from the adopted text; the Template field of the review disposition entry was added when A4b moved the drafted template into `templates/`. Adopted text: `conversion/frame/distillation.md` G52 (review entry: R316, R317, R318, R319, R320, R321, R444, R1724, R1843, R1865, R1941b, R1942, R1943, R1995a), G53 (evidence, acceptance and completion entries; write rules: R445a, R536, R1891, R1944b, R1994, R1995b; departure D3: the kit's label classes are not carried, the numbers' stability is). Definition, origin entry and the header line: `framework.md`. Remediation C of the change workflow (distiller, 2026-10-27; owner decisions of 2026-10-27, Q5 and the several-findings rule, leave Q4): the origin entry's four properties (change row R69i; reverses the proposal front-matter decision of the same day), the one-route rule and the `overtaken` resolution on the review entry's lines. The ledger replaces the kit's plan-review.md, findings.md and evidence.md (the clause moved here from the Definition, remediation R2+R4 part 1, audit PA19).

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

# Facts

## idea.summary · Idea summary

**Status:**
draft

**Definition:**
Every idea's current summary: the `summary` line of its latest intent entry, which says what the idea is for, what it touches and its state.

**Observed by:**
`idea` › intent.summary

**Use:**
always

**Kit source:**
decision row R1214 (owner 2026-10-27; STATUS decision log: the intent carries the idea's current summary; related targets and overlapping work are found at two layers). It also carries the ideas part of RM's candidate H4, "Target inventory" (decision J32: "the ideas part of H4 is `fact:idea.summary`"; change `weight-design-catalogue`, design D6; `catalogue-map.md`). Use is `always` since change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20: a fact is printed when every run of the action that cites it needs it); `trace/table/facts.md` gives the reason.
## project.inventory · Project inventory

**Status:**
draft

**Definition:**
The project's active changes, with their names and task status, and the list of its specs.

**Observed by:**
project-context

**Use:**
always

**Kit source:**
`conversion/planning/catalogue-additions.md` `fact:project.inventory`; `conversion/planning/distillation.md` G4 (R9b, R294, R296–R298, R299a). Item P (owner, 2026-11-17, placement decision, condition 1; change `adopt-placement-decision`, design D2): the active changes are read from their branches through helper `active-changes`.

## project.context · Project context

**Status:**
draft

**Definition:**
The project's own context from its OpenSpec configuration: tech stack, conventions, constraints and per-artifact rules. It is absent when the project has none, and the action continues without it.

**Observed by:**
project-context

**Use:**
always

**Kit source:**
`conversion/planning/distillation.md` G71 (R258b, R301, R302, R304); `conversion/planning/catalogue-additions.md` `fact:project.context`. `conversion/frame/distillation.md` G35 (R844, R845, R846, R867, R868, R881, R908, R909, R910, R1010, R1011, R1021, R1047, R1048, R1049, R1081, R1082, R1095, R1122, R1123, R1124, R1173, R1174a, R1174b, R1179, R1243, R1244, R1246, R1447b, R1518, R1604, R1631, R1632, R1714, R1717, R1718), merged from the frame's addendum, now retired (PA14 catalogue merge, remediation R2+R4 part 2; the duplicates cut are in `history/adopted-drafts/planning.mapping.md`). Conflict settled (owner, 2026-11-02, A3): one rule with the frame's exception; the owner's separate request permits copying, and nothing else does.

## project.spec-text · Spec text

**Status:**
draft

**Definition:**
The full text of one spec, with its scenarios, or the artifacts of one existing change.

**Observed by:**
openspec-show

**Use:**
selective

**Kit source:**
`conversion/planning/catalogue-additions.md` `fact:project.spec-text`; `conversion/planning/distillation.md` G4 and G22 (R300, R317).

## sequence.item-status · Sequence item status

**Status:**
draft

**Definition:**
Each sequence's items with derived status and change: not started (no change names it), underway (a change's origin entry names it, no completion entry), delivered (it has one, or no origin entry names it and the change its `change:` line names is archived without a ledger); dropped is in the entry.

**Observed by:**
sequence-status

**Use:**
always

**Kit source:**
`conversion/planning/catalogue-additions.md` `fact:sequence.item-status`; `conversion/planning/distillation.md` G88 (R1202). Use is `always` since change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20: a fact is printed when every run of the action that cites it needs it); `trace/table/facts.md` gives the reason.
## git.changes · Worktree changes

**Status:**
draft

**Definition:**
The worktree's changed and untracked paths.

**Observed by:**
git-changes

**Use:**
selective

**Kit source:**
`conversion/frame/distillation.md` G32 (R337); `conversion/frame/catalogue-additions.md` `fact:git.changes` and `command:git-changes`. Observer chosen in pass 4b under the owner's decision of 2026-10-26 (T4; `for-owner.md` A9): a selective fact needs a helper the step calls.

## plan.artifacts · Plan artifacts

**Status:**
draft

**Definition:**
The ordered inventory of the change's planning artifacts with their paths, as OpenSpec status reports them. Presence is structural only and says nothing about quality.

**Observed by:**
plan-readiness

**Use:**
always

**Kit source:**
`conversion/frame/distillation.md` G33 (R346); `conversion/frame/catalogue-additions.md` `fact:plan.artifacts`.

## plan.progress · Plan progress

**Status:**
draft

**Definition:**
The task ledger's total, complete and remaining tasks, the next task's place in the tasks entry, and its state (blocked, ready, all done) with the CLI's completion criteria. The counts include every nested checkbox; the agent never parses a task file. Task state is not proof, review or acceptance.

**Observed by:**
openspec-apply-instructions

**Use:**
always

**Kit source:**
`conversion/frame/distillation.md` G34 (R347, R1247); `conversion/frame/catalogue-additions.md` `fact:plan.progress` and `command:openspec-apply-instructions`. Observer chosen in pass 4b under the owner's decision of 2026-10-26 (T4; `for-owner.md` A9): an always fact is observed by the action command, which runs the helper and pastes the result. `change.write` added as a reader by the change workflow's remediation C (distiller, 2026-10-27; change for-owner A4, leave Q4).

## follow-ups.open · Open follow-ups for the target

**Status:**
draft

**Definition:**
The open follow-ups that are for the action's target, an idea or a change: each with its id, its one-line summary, where it came from and its analysis note. A follow-up that is `unconfirmed`, `done` or `dropped` is not in it.

**Observed by:**
follow-up

**Use:**
always

**Kit source:**
Owner, 2026-11-16, after Change Review round 3 of change `design-routing-follow-ups-and-focus` (its design D10, items 1 and 4). It replaces the fact `follow-ups-for` of Change Review correction CR-R2, which derived its result by reading every ledger of the repository. No step cites it: the action command observes it with the open items (schema invariant 10).

## git.branch · Current branch

**Status:**
draft

**Definition:**
The branch the checkout is on.

**Observed by:**
session

**Use:**
selective

**Kit source:**
Row FN10 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J27); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## git.head · Current commit

**Status:**
draft

**Definition:**
The commit the checkout is at (`HEAD`).

**Observed by:**
session

**Use:**
selective

**Kit source:**
Row FN11 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J27); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## git.default-branch · Default branch

**Status:**
draft

**Definition:**
The repository's default branch.

**Observed by:**
session

**Use:**
selective

**Kit source:**
Row FN12 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J27); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## git.default-tip · Default branch tip and ancestry

**Status:**
draft

**Definition:**
The default branch's tip, and whether the default is an ancestor of the completion tip.

**Observed by:**
integrate-paths

**Use:**
selective

**Kit source:**
Row FN14 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J27); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## git.removal-guards · Removal guards at cleanup

**Status:**
draft

**Definition:**
The guards on a removal at cleanup, checked again when it is made: nothing is removed that is unmerged, has uncommitted changes, is used by another worktree or a running session, or is in the middle of a Git operation, and a remote branch is deleted only if the published default branch contains it.

**Observed by:**
branch-cleanup

**Use:**
selective

**Kit source:**
Row FN40 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J27); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## git.write-placement · Where a write lands

**Status:**
draft

**Definition:**
The checkout or worktree a change-relative write lands in.

**Observed by:**
worktree

**Use:**
selective

**Kit source:**
Row FN41 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J27); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## git.same-repository · Whether a checkout is the named repository

**Status:**
draft

**Definition:**
Whether a checkout on this host is verified, from Git, to be a named repository (a qualified checkout).

**Observed by:**
session

**Use:**
selective

**Kit source:**
Row FN42 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J27); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## git.delivery-difference · Records-only difference since the delivery

**Status:**
draft

**Definition:**
Whether the branch differs from the delivery commit only in records.

**Observed by:**
review-baseline

**Use:**
selective

**Kit source:**
Row FN45 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision AU22); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## git.spec-drift · Spec drift since the practice archive

**Status:**
draft

**Definition:**
The spec paths the change touched that changed on the default branch since the practice archive.

**Observed by:**
integrate-paths

**Use:**
selective

**Kit source:**
Row FN46 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision AU23); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## git.archive-location · Change only at its archive location

**Status:**
draft

**Definition:**
Whether the change exists only at its archive location: exactly one archive location and no active folder.

**Observed by:**
admission

**Use:**
selective

**Kit source:**
Row FN48 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision AU25); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## ledger.target-admission · Target existence and entry compatibility

**Status:**
draft

**Definition:**
The target's existence, its archive conflicts and the entry's compatibility, from the target's markers in the current checkout and every registered worktree.

**Observed by:**
admission

**Use:**
always

**Kit source:**
Row FN15 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J28); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## ledger.latest-action · Latest admitted action

**Status:**
draft

**Definition:**
The target's latest admitted action: the action furthest along the target's workflow that its records admit now, read from the `action:` field of the header of the target's latest entry.

**Observed by:**
admission

**Use:**
always

**Kit source:**
Row FN16 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J28); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## change.archived-acceptance · Archived change's acceptance entry

**Status:**
draft

**Definition:**
For a change whose only local folder is its archive, the acceptance entry for the delivery the owner accepted, in the archived ledger.

**Observed by:**
admission

**Use:**
always

**Kit source:**
Row FN17 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J28); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## review.coverage · Earlier review entries and coverage

**Status:**
draft

**Definition:**
Whether a review entry for the baseline already exists, and the coverage the last review disposition entry set.

**Observed by:**
ledger-query

**Use:**
selective

**Kit source:**
Row FN25 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J28); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## review.baseline · Review baseline

**Status:**
draft

**Definition:**
The review baseline: the plan commit, or, for a correction, the delivery commit reviewed by the latest passed delivery review.

**Observed by:**
review-baseline

**Use:**
selective

**Kit source:**
Row FN26 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J28); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## review.round-count · Correction round count

**Status:**
draft

**Definition:**
The round the next correction disposition of the target would get (`review.correction-routing`, "The round count").

**Observed by:**
ledger-query

**Use:**
selective

**Kit source:**
Row FN27 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J28); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## ledger.open-items · Open items addressed to the action

**Status:**
draft

**Definition:**
The open lines of the target's ledgers addressed to the action, kept apart by source.

**Observed by:**
ledger-query

**Use:**
always

**Kit source:**
Row FN38 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J28); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## ledger.idea-state · Idea state

**Status:**
draft

**Definition:**
An idea's state, derived from its records, never written: for example, an idea with an intent and no change naming it is not started on, however far its planning got (information `idea-ledger`).

**Observed by:**
idea-state

**Use:**
selective

**Kit source:**
Row FN39 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J28); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## change.acceptance-results · Earlier acceptance results

**Status:**
draft

**Definition:**
The results an earlier acceptance entry of the change records.

**Observed by:**
ledger-query

**Use:**
selective

**Kit source:**
Row FN44 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision AU21); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## review.execution-approval · Recorded execution approval

**Status:**
draft

**Definition:**
The recorded execution approval of the plan a correction corrects, in the header of a review entry of the change's ledger, found by kind.

**Observed by:**
ledger-query

**Use:**
selective

**Kit source:**
Row FN47 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision AU24); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## session.reference · Session reference

**Status:**
draft

**Definition:**
A session's one reference, a text that the adapter issues and that only the adapter interprets. The record header's `session` field holds it, and so does a trailer of each commit the session makes.

**Observed by:**
session

**Use:**
selective

**Kit source:**
Row FN18 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J27); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## session.target-sessions · Sessions that made the target's commits

**Status:**
draft

**Definition:**
The sessions that made a target's commits, from the session trailers of the target's commits on its branch and the `ideas` branch, each session once with its last commit (`osgk session find`).

**Observed by:**
session

**Use:**
selective

**Kit source:**
Row FN19 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J33); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## session.planner · The target's planner session

**Status:**
draft

**Definition:**
The target's planner session: the open session whose label names the target and whose profile is `planner` (`osgk session find`).

**Observed by:**
session

**Use:**
selective

**Kit source:**
Row FN20 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J27); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## session.label · Session label

**Status:**
draft

**Definition:**
The session's label: `mode`, then by mode `target` and `action`, `scope` or `operation`; a session with no label is READ-ONLY.

**Observed by:**
session-label

**Use:**
selective

**Kit source:**
Row FN21 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J33); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## session.state · Session state

**Status:**
draft

**Definition:**
Each session's state and label as they are now, asked of the adapter: `running`, `idle`, `closed` or `missing` (`osgk session find` and `wait`).

**Observed by:**
session

**Use:**
selective

**Kit source:**
Row FN22 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J27); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## session.record · What a session did

**Status:**
draft

**Definition:**
What a session actually did, from its own record (`osgk session read` returns where that record is).

**Observed by:**
session

**Use:**
selective

**Kit source:**
Row FN23 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J27); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## session.live-execution · Live execution of the change

**Status:**
draft

**Definition:**
Whether the change is being executed as a route is taken: whether the change's worker sessions are live, read through `session` `find`.

**Observed by:**
execution-stop

**Use:**
selective

**Kit source:**
Row FN28 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J28); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## follow-ups.status · A follow-up's status

**Status:**
draft

**Definition:**
A follow-up's status: `unconfirmed`, `open`, `done` or `dropped`, in its own file on the `ideas` branch (information `follow-ups`), returned by `osgk follow-up list`.

**Observed by:**
follow-up

**Use:**
selective

**Kit source:**
Row FN33 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J33); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## follow-ups.raised · Follow-ups a target raised

**Status:**
draft

**Definition:**
The follow-ups a target raised, with their status, as the start of the action saw them.

**Observed by:**
follow-up

**Use:**
always

**Kit source:**
Row FN34 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J33); change `weight-design-catalogue`, design D6; `catalogue-map.md`. Use is `always` since change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20: a fact is printed when every run of the action that cites it needs it); `trace/table/facts.md` gives the reason.
## follow-ups.orphaned · Orphaned follow-ups

**Status:**
draft

**Definition:**
The open follow-ups whose destination will never be worked on: a closed idea, an archived change, or a name that matches no idea, no active change and no archived change (`osgk follow-up list --orphaned`).

**Observed by:**
follow-up

**Use:**
selective

**Kit source:**
Row FN35 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J33); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## follow-ups.new-ideas · Proposed ideas

**Status:**
draft

**Definition:**
The proposed ideas: the open follow-ups whose primary target is a new idea.

**Observed by:**
follow-up

**Use:**
always

**Kit source:**
Row FN36 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J33); change `weight-design-catalogue`, design D6; `catalogue-map.md`. Use is `always` since change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20: a fact is printed when every run of the action that cites it needs it); `trace/table/facts.md` gives the reason.
## follow-ups.uncommitted · Follow-up drafts not yet committed

**Status:**
draft

**Definition:**
The follow-up files written in a checkout and not yet committed onto the `ideas` branch.

**Observed by:**
follow-up

**Use:**
selective

**Kit source:**
Row FN37 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J28); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## project.publication-policy · Publication policy

**Status:**
draft

**Definition:**
The repository's publication policy, read with the project configuration.

**Observed by:**
project-context

**Use:**
selective

**Kit source:**
Row FN30 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J28); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## project.pre-integration-check · Declared pre-integration check

**Status:**
draft

**Definition:**
The project's declared pre-integration check, when the project declares one: the default's declaration and, when the change holds a different or a new one, the change's as well.

**Observed by:**
integration-check

**Use:**
selective

**Kit source:**
Row FN31 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J28); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

## project.openspec-version · OpenSpec version

**Status:**
draft

**Definition:**
The exact OpenSpec version of the kit's pinned runtime.

**Observed by:**
openspec-preflight

**Use:**
selective

**Kit source:**
Row FN43 of `conversion/mechanics/facts-needed.md`; its home in `conversion/mechanics/homes.md` (decision J27); change `weight-design-catalogue`, design D6; `catalogue-map.md`.

# Commands

## active-change-paths · Active change paths

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** `osgk active-change-paths [<path>…]` compares the paths a proposed solution would change with the paths the other active changes change or say they may change. `change.propose` calls it at `what-solution`, where the solution is checked for overlap with every active change.

**What it reads and returns.** For each active change (`active-changes`), the paths its branch changes against the qualified default, read with Git without a checkout, and the files and state its design says it may change. With paths given, it also returns each path that one or more active changes share with them, naming those changes. Whether an overlap matters stays the step's judgment (`planning.unique-meaning`).

**Effects:**
Read-only; none. Under a policy that permits remote reads, `active-changes` may fetch first.

**Kit source:**
Change `weight-design-catalogue` (roadmap `action-framework`, item W1), design D6, which defines it from RM's candidate H3 (`docs/rule-mechanics.md`, "Future helper candidates"; "Concurrent-work overlap"). Its state under decision J32 (`roadmaps/archive/2026-11-30-action-framework-conversion/workspace/conversion/mechanics/decisions.md`): "Still needed (M30)". The rows of `homes.md` that use it: M30. Built by change `planning-action-commands` (roadmap `action-framework`, item C3b) as `openspec-kit2/bin/active-change-paths.mjs`, which removed the "Not built yet" paragraph.

## active-changes · Active changes

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** Lists the active changes. It lists every branch named `change/<name>`, local and remote-tracking, that the qualified default does not contain. For each it gives the name, the tip, where the branch is (local, published or both, and whether the two tips differ), and the change's files read at the tip with `git show` (the proposal, design, tasks and ledger), without a checkout.

**Which changes count.** It ignores `archive/` branches: a withdrawn change kept on `archive/change/<name>` is not active (`branch-cleanup`). A change withdrawn after it was created counts as active until `branch-cleanup`, on the owner's release, has moved its tip to `archive/change/<name>` and removed `change/<name>`; until then it is listed like any other. How a change is withdrawn is the routing layer's, so there is no withdrawal record to read, and this window is a stated limit of the result. Under a policy that permits remote reads it fetches first. A change on another host is seen only once that host has published its branch; a host that cannot see another host's unpublished branch is a stated limit of the result, not an error. "The active changes" means what this helper returns, here and in `project.inventory`; every passage that reads the active changes reads them through it. A change becomes active with the first commit on its branch, made by `change.propose`'s route; until completion its folder exists only on that branch.

**Effects:**
No working-tree, record or branch write; under a policy that permits remote reads, its fetch updates remote-tracking refs.

**Kit source:**
Item P (owner, 2026-11-17, placement decision, condition 1: `roadmaps/archive/2026-11-30-action-framework/placement-decision.md`; change `adopt-placement-decision`, design D2): once a change lives on its own branch from meaning approval, the default branch no longer shows the changes in planning, so the readers of the active changes read them from the `change/*` branches through one small read helper. It also carries the changes part of RM's candidate H4, "Target inventory" (decision J32: renamed; change `weight-design-catalogue`, design D6; `catalogue-map.md`). Built by change `planning-action-commands` (roadmap `action-framework`, item C3b) as `openspec-kit2/bin/active-changes.mjs`, which removed the "Not built yet" paragraph. It does not fetch (the change's design D5).

## apply-edits · Apply edits

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** `osgk apply-edits <change> [--file <path>] [--check]` applies the sentence replacements a change's plan drafted in `openspec/changes/<change>/drafts/framework-edits.md`, so that no agent copies them by hand. Run it from the change's worktree.

**The layout.** Each `## Edit` section holds one or more pairs: a line that starts with `Before` (or a letter and `Before`, as `(a) Before`), then the old text as quoted lines (`> `), then a line that starts with `After`, then the new text as quoted lines. The quoted lines are joined with line breaks, a `>` line alone being an empty line; a quoted line that is one code span stands for the text inside it. An edit applies to the file its heading names in backticks, a path ending in `.md` read from the repository root or else under `.openspec-kit/`; otherwise to `--file`, by default `.openspec-kit/framework.md`. A pair whose `Before` line says `removed, with nothing in its place`, with no `After` before the next `Before`, heading or end, removes its old text, and the line break after it when the old text is whole lines; its old text must occur exactly once, and it is never reported as already applied. A section with no pair is listed and left alone.

**All or nothing.** A pair whose new text occurs exactly once in its file, and whose old text occurs nowhere outside that new text, is reported as already applied, so a second run changes nothing; the new text may also be in the form the draft's later edits of the same file give it. Every other pair's old text must occur exactly once. Otherwise, when an old text is missing or occurs more than once, or a pair cannot be read, it refuses `edit-not-applied (retry-safe)`, naming each such edit, and writes nothing. When all pass, it writes every file and prints each edit applied. `--check` reports the same and writes nothing.

**Effects:**
Writes the files the edits name, in the worktree it runs in; with `--check`, or on a refusal, nothing.

**Kit source:**
Change `fewer-mechanical-steps` (idea `action-framework`, sequence item 9), design decision 5; research entry 24, opportunity G.

## admission · Admission

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** Run by every action command and route command. It checks that the records admit the action and the write for the target the action is run for: the target, the owner's direction to enter and the approvals they rest on. No session label supplies admission, and neither does an entry that merely names the action. A label grants no effect beyond the action's own definition. When admission passes, the action command writes the session label (`session-label`) and renders the action with the always-on rules.

**What it checks.** It checks that the selected change's identity and its root agree, from OpenSpec status and apply instructions, fresh per invocation, a check that grants no authority. The facts admission reads (target existence, archive conflicts, entry compatibility, worktree and ancestry) are observed by the command, never asked of the agent. It observes the target's existence, its archive and the entry's compatibility from the current checkout and every registered worktree; the agent supplies none of them. It reads the target's markers in the current checkout and in every registered worktree of the repository: for a change, its active folder, its archive and its branch `change/<name>`; for an idea, `ideas/<slug>/idea.md` and the disposition entry of its ledger. It reads the target's latest admitted action from the `action:` field of the header of the target's latest entry. It reads the owner's direction that the session recorded, which is the owner's words from `--owner`, or the route commit or follow-up that started the session, and it checks a route's or follow-up's direction once, at the session's first labelled start. The owner's words are recorded in the label and in the first route commit's `Osgk-Direction` line, not verified: admission cannot tell the owner's words from words the agent wrote, so they are there for review. It refuses a target of unknown kind or with an invalid name, a source it could read only in part or not at all, a source that changed while it read, and an archived or conflicting target (except an archived change read on its own branch, for Complete, Execute or Review), and it then checks where the write lands against the branch. For a write it runs immediately before the admitted commit. A transfer to another session or environment verifies the exact accessible checkpoint before the action starts. Entry authority never waives it. A change whose only local folder is its archive is admitted to change.complete only when all of these hold: the archived ledger holds the acceptance entry for the delivery the owner accepted; the tip is a committed blocked-route commit of this action; or, after a blocker whose only need is the owner's decision, review.dispose's disposition commit with reach none whose `of` names that blocker entry and whose parent is that blocked-route commit; or, after a pre-integration-check stop, review.delivery's passing commit for the correction that descends from it; in each case with a clean worktree; the delivery commit is unchanged except by that correction; exactly one archive location exists and no active folder; the tip is not an ancestor of the freshly read default (an already integrated change is refused, changing nothing); and the archived ledger's blocker entry names the stop's kind. After a pre-integration-check stop it also requires the correction change.execute recorded and review.delivery's passing entry for it. Admission permits entry, not effects. change.execute and review.delivery are admitted to the same change only under a recorded pre-integration-check stop. A missing, ambiguous or false condition refuses with the exact state and the decision or evidence needed. Never agent-facing.

**Effects:**
None on the working tree or the records. A contradiction returns the action `blocked` before the procedure, by the default blocked route.

**Kit source:**
`conversion/frame/distillation.md` G36 (R8a, R103b, R172a, R345); `conversion/frame/catalogue-additions.md` `command:admission` (re-homed from planning). `conversion/planning/distillation.md` G72 (R2c, R4c, R84c, R524c, R1147; `conversion/planning/catalogue-additions.md` `command:admission`) and `conversion/change/distillation.md` G36 (R140b: the transfer checkpoint; change remediation B, owner leave 2026-10-27), merged from the planning copy, now retired (PA14 catalogue merge, remediation R2+R4 part 2; the duplicates cut are in `history/adopted-drafts/frame.mapping.md`). The planning copy's "to the routing layer" in Effects is not carried: the default blocked route goes to `review.dispose` (schema §6, owner 2026-10-26; frame departure F3). The helper replaces the kit's per-skill admission gates and "immediately before the write" checks. Built by change `planning-action-commands` (roadmap `action-framework`, item C3b) as `openspec-kit2/bin/lib/action-admission.mjs`, which removed the "Not built yet" paragraph. It is a library that the action commands run; it has no `osgk` entry. The owner's direction to enter (the change's `design-gaps.md`, G3) is recorded and reviewable, not verified, from item R2a: `--owner` on a start from no label, the `direction` key of the label and the `Osgk-Direction` line of the first route commit (`openspec-kit2/bin/lib/action-admission.mjs`, `directionCheck`).

## branch-cleanup · Branch cleanup

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by `integrate` after verified publication, or by `integrate` in its local-only mode; run read-only before an integrating action's last owner stop, to take the inventory; and run by the agent to apply the owner's answer to a cleanup list (`sessions.cleanup`). Except for a withdrawn change (below), acts only after verified integration: completion tip and accepted checkpoint present in the result, exact parents, clean worktree, no recovery artifacts, no other worktree or running session needing the branch, no unresolved Git operation. The clean worktree it asks for is the worktree of the branch it removes, never the checkout it runs from. It removes a branch only on one of two releases. The operation's own release covers the integrated branch and that branch's worktree, whichever session created them. The owner's release names each branch with `--release <branch>`, given once per branch, with the owner's words in `--owner-words` as the record; it checks the owner's turn (`owner.authority`, "An owner stop is a turn"), so a release asked by the list passes once the owner has answered it. A branch or a worktree that neither release covers is reported and preserved, and is never removed to satisfy cleanup. The other leftovers (other branches already merged, and worktrees whose branch is gone or merged) are listed for the owner at every integration, each with its tip, its worktree and one recommendation, and removed only on the owner's release (`sessions.cleanup`); listing or removing them is never a prerequisite or an acceptance condition of `change.complete`. An unmerged branch is listed and never removed, with one exception: a change withdrawn before completion. On the owner's release naming a withdrawn change, it first creates the branch `archive/change/<name>` at the observed tip of `change/<name>` and verifies it, so that the idea ledger's `became` link still resolves. Where the change branch was published, it publishes the archive branch too, under the publication policy, before the remote `change/<name>` is deleted. Only then does it remove `change/<name>` and its worktree. The guards that apply to a withdrawn change are: the archive branch verified at the observed tip, a clean worktree of that branch, no recovery artifacts, no other worktree or running session needing the branch, and no unresolved Git operation. The integration guards (completion tip, accepted checkpoint, exact parents) do not apply to it, since its branch is unmerged. `archive/` branches are never removed, and they are not active changes (`active-changes`). A caller may add branch families for one run (`--eligible-prefix <prefix/>`): `archive` prefixes are refused, the default branch is never selected, and every guard still applies; `integrate` passes the declared prefixes only to its cleanup after publication. It removes branches and worktrees only: sessions are closed by `osgk session close` and follow-ups are changed by `osgk follow-up`.

**The published mode.** On `integrate`'s publishing path this cleanup runs in published mode. For a merged `change/<name>` that a remote holds, it fetches the remote, deletes the remote branch only when its remote tip is an ancestor of the remote's default branch, and reads the deletion back with `git ls-remote`; otherwise it keeps the remote branch and reports why. For a withdrawn change it publishes `archive/change/<name>` at the kept tip and reads it back (the same commit) before it deletes the remote `change/<name>` and reads that back; a failure stops before any deletion, and nothing local is removed. An unreachable remote loses nothing remote, and is reported. `--local-only` and `--dry-run` query no remote.

**The primary checkout.** It also brings the primary checkout's default branch up to date when it can, and says when it cannot. If it kept the primary checkout as it was, it says why, and what is left to do: bring its default branch up to date once the checkout is clean and on the default branch.

**Effects:**
Removes the worktree and deletes the merged local branch without force; deletes the branch's remote copy when its tip is the one observed and the published default contains it, except on a route that publishes nothing, as `change.complete`'s local-only route, which makes no remote query and changes nothing remote; and may fast-forward an idle, clean primary checkout that is not the caller. Idle means that the checkout has no unfinished Git operation. Run from the primary checkout, it brings that checkout's default branch up to date itself, by a fast-forward, when the checkout is clean and on the default branch; a primary checkout that is not clean, or is on another branch, is kept as it is and reported with the reason. Clean means that no tracked file of the checkout has a change, staged or not, whichever session made it. An untracked file counts only when the update would write over it. A retained local default is a note for the owner, never a stop. Failure or uncertainty retains the branch and worktree and reports branch, tip, cleanliness, publication state, failed operation and recovery owner. On the owner's release of a withdrawn change, creates and verifies `archive/change/<name>` at the observed tip, publishes it first where the change branch was published, and only then removes the worktree and deletes `change/<name>`. The local branch is deleted with force, because it is unmerged, and only after the archive branch has been verified at the same tip; the remote copy is deleted only when its tip is the one observed; when the archive branch cannot be created, verified or published, the change branch and worktree are kept and reported. With `--local-only` or `--dry-run`, no remote copy is deleted and nothing is published: the remote copy is kept and reported, and a withdrawn change whose branch a remote holds is kept with `published-branch (stop)`. Every candidate is reported as removed, or as kept with the reason. The inventory run is read-only.

**Kit source:**
`conversion/frame/distillation.md` G37 (R280, R394, R515, R516, R533, R534, R2117, R2118, R2119, R2260); `conversion/frame/catalogue-additions.md` `command:branch-cleanup`. The withdrawn-change exception: item P (owner, 2026-11-17, placement decision, condition 3; change `adopt-placement-decision`, design D5), which keeps the tip on a branch so that other hosts fetch it. The sentences on what clean (Definition: Q7; Effects: Q2) and idle (Effects: Q9) mean are the owner's answers (a) to Q2, Q7 and Q9 (owner, 2026-11-18; `roadmaps/archive/2026-11-30-action-framework-conversion/workspace/conversion/adoption/for-owner.md`, "Sessions that share the primary checkout (Q2 to Q9)"; change `adopt-placement-decision`, design D6). Built by change `change-complete-and-review-dispose` (roadmap `action-framework`, item C6, design D5) as `openspec-kit2/bin/branch-cleanup.mjs`: today's Git guards ported, the two releases and the session guard rebuilt on the session interface, which removed the "Not built yet" paragraph; the withdrawn-change exception was built last (task 10.2), local-only. The published mode was built by change `cutover-proof` (roadmap `action-framework`, item C7a, design D11): `integrate`'s publishing route now runs the cleanup in published mode, and the paragraph "Not built yet: the published mode (C7)" and the Effects sentence beginning "Until the published mode is built" were replaced by the paragraph "The published mode" and the Effects sentence on the remote copy. Until then C6 had left the remote copy and the published mode unbuilt (design D4 and D5; Change Review round 1, FI4; owner confirmation 6, which moved the published mode to item C7).

## chain-reader · Chain reader

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** `osgk chain-reader <target> [--at <commit>]` reads a target's records at a named commit in one call, with the commit each was read at. A step calls it where it reads the chain: `change.write` at `read-approved-meaning`, `change.execute` at `are-the-tasks-done`, `change.complete` at `owner-acceptance`, and `review.planning` at `read-plan` and `solution-follows`.

**What it reads and returns.** The intent with its done items, measures and open questions; the research plan and reports; the proposal and design at their approval commit, and whether either has changed since; the specs, the tasks with their ticks and the drafted documents; and the ledger entries. After an execution stop it also reads the state the transition commit recorded: the delivered work, the ticks and the evidence entries. Each record comes with its path and the commit it was read at. It never checks a branch out.

**The approval commit.** A change's approval commit is the commit that the route `meaning written` of `change.propose` made on the change's branch. It is found by its trailers, `Osgk-From: change.propose`, `Osgk-Route: meaning written` and `Osgk-Target: change/<name>` for this change; the latest such commit counts. With no such commit the approval commit is unknown, and whether the proposal or the design has changed since is undetermined.

**Effects:**
Read-only; none.

**Kit source:**
Change `weight-design-catalogue` (roadmap `action-framework`, item W1), design D6, which defines it from RM's candidate H17 (`docs/rule-mechanics.md`, "Future helper candidates"; "Chain reader", added by the mechanics inventory). Its state under decision J32 (`roadmaps/archive/2026-11-30-action-framework-conversion/workspace/conversion/mechanics/decisions.md`): "Added (principle 4)". The rows of `homes.md` that use it: M37, M43, M47, M60, M76, M80. Built by change `build-ledger-layer` (roadmap `action-framework`, item C2) as `openspec-kit2/bin/chain-reader.mjs`, which removed the "Not built yet" paragraph (owner, 2026-11-18, Plan Review round 6, Q6-1). Change `planning-action-commands` (roadmap item C3b) defined the approval commit (`build-ledger-layer`, `design-gaps.md`, G17).

## change.write · Change write

**Kind:**
action

**Status:**
draft

**Definition:**
Runs before `change.write` renders, in the planner's session for the planner profile. It commits nothing: the preceding route (change.propose's meaning written, or review.dispose's correct plan) made its own commit. It runs `admission`: the change the route names exists under the approved name, on `change/<name>` in the change's worktree, and its proposal and design are present at their approval commit, and a missing entry blocks the action at step 0. It runs `openspec-preflight` as the ordinary existing-change preflight of the folder change.propose created (bootstrap preflight and the scaffold were change.propose's), resolves the schema-reported artifact paths from OpenSpec status and renders them with the action, so the agent writes to the paths the schema reports and never assumes filenames, branches on artifact names or creates a root. It observes and pastes the always facts: the open items addressed to this action (the preamble topic `open-items`, including a proposal and design newer than the specs and tasks), `project.context` and, on re-entry, `plan.progress` with the tasks' ticks.
**What it does not do.** It creates no branch or worktree (`change.propose` did) and opens no session: the action's Context is `same`, and the fresh planner an effectively new correction may need is settled by change.propose's or idea.intent's command. It validates nothing at its start: the route `plan written` runs `plan-readiness` before its own commit (`change.write`'s Notes).

**Admission, in order.** `no-change`: `change/<name>` is missing, or its change ledger has no origin entry. `no-approval`: no approval commit, or no `proposal.md` and `design.md` at it. `preflight-failed`: the ordinary `openspec-preflight` failed, with OpenSpec's own lines kept. `status-unreadable`: OpenSpec status gives no artifact paths. `wrong-checkout`: it runs outside the change's worktree, which the refusal names. A change and the idea its origin entry names are one lineage: the label check accepts either name, and the planner lookup and its lock use the idea's. Run by `change.propose`'s route `meaning written` too, which hands on to it in the same session and prints "run the next commands from <worktree>".

**Effects:**
Read-only, but for the session's label, which moves to `target: change <name>`, `action: change.write`. Stops with the cause when admission or preflight fails (the action is blocked at step 0 and the blocked route takes the cause to review.dispose).

**Kit source:**
`conversion/change/distillation.md` G32 (R11; planning G31, planning ledger rows 9a, 47, 60b, 61a, 61c, 62a, 75, 800), G34 (R14a, R61b, R63c: the placement of bootstrap and ordinary preflight), G36 (R4c, R6c, R40a, R91a, R98a, R140b: the change-side admission causes), G33 (R420: the route command); `conversion/change/catalogue-additions.md` `command:change.write`. Built by change `change-write-and-planning-review` (roadmap `action-framework`, item C4) in `openspec-kit2/bin/action.mjs`, which removed the "Not built yet" paragraph. It commits nothing at its start; the `meaning written` commit is `change.propose`'s route's (gap G4 of change `planning-action-commands`), and the label move settles its gap G8 (C4 design D1).

## checkpoint-publish · Checkpoint publish

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** `osgk checkpoint-publish <ref> [--receive]` publishes a topic checkpoint or the `ideas` branch under the repository's publication policy and verifies it; with `--receive` it fetches and verifies that a named commit is contained. Command `follow-up` and the cleanup at an integration (`sessions.cleanup`) call it when the `ideas` branch is to be published.

**What it does and returns.** It reads the publication policy (`project-context`). It pushes the ref once, without force, and reads the remote ref back; it returns `published` with the verified tip, or `not-published` with the reason. Under a policy that permits no remote effect it pushes nothing and says so. With `--receive` it fetches the ref and returns whether the named commit is contained.

**Effects:**
Pushes one ref without force, when the policy permits it; a fetch updates remote-tracking refs. Nothing else.

**Kit source:**
Change `weight-design-catalogue` (roadmap `action-framework`, item W1), design D6, which defines it from RM's candidate H14 (`docs/rule-mechanics.md`, "Future helper candidates"; "Checkpoint publish and receive"). Its state under decision J32 (`roadmaps/archive/2026-11-30-action-framework-conversion/workspace/conversion/mechanics/decisions.md`): "Still needed (M218, M221)". The rows of `homes.md` that use it: M218, M221. Built by change `change-complete-and-review-dispose` (roadmap `action-framework`, item C6, design D2) as `openspec-kit2/bin/checkpoint-publish.mjs`, publishing only, which removed the "Not built yet" paragraph; `--receive` is deferred, because nothing calls it.

## cleanup · Cleanup list

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** `osgk cleanup list [--for <name>] [--json]` takes the leftover inventory that rule `sessions.cleanup` lists for the owner: `change.complete`'s start and the archived route's report run it, and the agent runs it directly when the owner asks. It composes `branch-cleanup`'s inventory (merged branches, worktrees whose branch is gone, unmerged branches with no removal recommended), the open sessions of closed targets with the finished target's planner, `osgk follow-up list --orphaned`, the proposed ideas whose origin closed and that nothing took up, and the archived agents whose process still runs, with their memory use, which the list reports and never ends. With `--for <name>`, change `<name>`'s own branch is reported as removed by the operation's cleanup.

**What each item carries.** What it is, why it looks finished, one recommendation, and the exact command that applies a yes: `osgk branch-cleanup --local-only --release <branch> --owner-words "<words>"`, `osgk session close <ref> --owner-words "<words>"`, or `osgk follow-up drop|point`. The list is the kit's question for each branch and session it names: it notes that it asked, for the calling session and, in the archived route's report, for the planner session it names, so that one owner answer to the list lets each command pass (`owner.authority`, "An owner stop is a turn").

**Effects:**
Read-only; it changes no ref, file or session.

**Kit source:**
Change `change-complete-and-review-dispose` (roadmap `action-framework`, item C6), design D5, with the owner's confirmation of the "On request" paragraph of `sessions.cleanup`. Built by the same change as `openspec-kit2/bin/cleanup.mjs`, with its library `openspec-kit2/bin/lib/cleanup-list.mjs`.

## execution-stop · Execution stop

**Kind:**
route

**Status:**
draft

**Definition:**
**On a correction that reaches the plan or earlier.** Named by `review.dispose`'s routes revise objective, more research, revise sequence, revise meaning and correct plan. When the change is being executed as the route is taken, the transition stops the live execution before the target action's command runs: it ends the executor's worker sessions and leaves the delivered work and its evidence entries as they stand; a ticked task is never undone here, since the revised plan adds the tasks that unwind delivered work.

**A unit file removed by hand.** Before it closes anything, it refuses `unit-file-missing (stop)` for the unit of a worker session of this change whose unit file was committed and is now deleted, or that the worker's record shows it wrote, when the committed change ledger holds none of the unit's entries; it names the restore command and changes nothing. A session of the parent idea, such as a research worker, is never closed or checked.

**What it keeps.** It discards only the stopped units' own uncommitted edits, which are gone with their sessions; the delivered work, the ticks and the evidence entries, the stopped units' drafted entries included, stay as they stand, and the ordinary transition commit records them, each stopped unit's entry with the outcome it had and, where the revision changed or removed its task, a Result saying the plan revision superseded it; the disposition line names the stopped units. It reads whether the execution is live from the change's worker sessions, through `session` `find`. It has no effect when nothing is executing. The commit is the ordinary transition commit; this command adds only the stop.

**Effects:**
Ends the worker sessions of a live execution of the change; discards the stopped units' own uncommitted edits and nothing else, keeps the delivered work, the ticks and the evidence entries as they stand for the transition commit, and records on the review disposition entry that execution was stopped, at which commit and which units were stopped; nothing when no execution is live.

**Kit source:**
`conversion/review/catalogue-additions.md` `command:execution-stop`; `conversion/review/distillation.md` G30 (R735d, R72a, R732); STATUS decision log 2026-10-26 (night), route commands on any route (first use named by the owner); `framework.md` `review.dispose` Notes; HANDOFF §c item 30. Built by change `change-execute-and-delivery-review` (roadmap `action-framework`, item C5, design D5) as `openspec-kit2/bin/execution-stop.mjs` with its library `openspec-kit2/bin/lib/execution-stop.mjs`, which removed the "Not built yet" paragraph. It discards only the paths a stopped unit's record shows it wrote (write and edit calls) that no other unit's drafted entry claims; a path written through a shell command is kept and named on the disposition entry, and the transition commit records it. The executor's own in-progress unit in the planner's session (same-session execution) is not covered: C6's `review.dispose` takes that route. The refusal `unit-file-missing (stop)` for a unit file removed by hand was added by change `cutover-proof` (roadmap `action-framework`, item C7a, design D4; Change Review round 1, F7), which reads the unit's entries from the committed change ledger.

## experiment-runs · Experiment runs

**Kind:**
helper

**Status:**
draft

**Definition:**
**Not built yet.** Until it is built, record each assignment before dispatch and each generation's one terminal state by hand, in the experiment's evidence entry (`evidence.experiments`, "One state per generation.").

**What it is for.** `osgk experiment-runs <experiment> <verb> …` keeps an experiment's run record: the assignments, and the one terminal state each generation ends in. A step that runs a controlled experiment calls it, under `evidence.experiments`: to record an assignment before dispatch, to record a generation's state, and to read which generations are complete.

**What it reads and returns.** For each generation, its setup and generation identities, its assignment and its state: `complete`, `invalid` or `failed-safety`. A generation ends in exactly one state; a second terminal state is refused. Only `complete` generations are returned as admitted to the comparison.

**Effects:**
Writes the experiment's run record and commits nothing; the route's command commits it.

**Kit source:**
Change `weight-design-catalogue` (roadmap `action-framework`, item W1), design D6, which defines it from RM's candidate H11 (`docs/rule-mechanics.md`, "Future helper candidates"; "Experiment run record"). Its state under decision J32 (`roadmaps/archive/2026-11-30-action-framework-conversion/workspace/conversion/mechanics/decisions.md`): "Still listed. No row names it"; W1 defines it because a rule sentence of the adopted text needs the record kept and read by hand (`evidence.experiments`, "One state per generation."). The rows of `homes.md` that use it: none.

## follow-up · Follow-up

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is.** `osgk follow-up` writes, changes and lists the files of the project's follow-up list (information `follow-ups`). It has five verbs, each called as `osgk follow-up <verb> …`: `add`, `list`, `point`, `done` and `drop`. The agent runs it from a step of any action, and each action command runs `list` at the action's start (fact `follow-ups.open`). Workers do not run it.

**`add`.** `osgk follow-up add` writes a new file. It takes the primary target, exactly one (`idea <slug>`, `change <name>` or `new idea: <working name>`), a short slug, the one-line summary, the analysis note under its nine headings and, when the owner raised or confirmed the item, the owner's words. The follow-up is `open` when the owner's words are given and `unconfirmed` when they are not.

**What `add` fills in.** It writes the record header from the session's label: the target and the action that noticed the item, or the session and the mode outside GOVERNED. It returns the id: the date and the slug, with `-2`, `-3` and so on added when the id is taken. It writes `route: pending`. The route's command that commits the file writes the route's name there.

**`list`.** `osgk follow-up list` returns follow-ups, each with its id, its summary, where it came from, the target it is for, its status, the owner's words in `authority` and its analysis note. It takes a filter:

- `--for <target>`: the open follow-ups for that idea or change;
- `--origin <target>`: every follow-up that target raised, whatever its status;
- `--new-idea`: the proposed ideas, the open follow-ups whose primary target is a new idea;
- `--unconfirmed`: the unconfirmed follow-ups;
- `--orphaned`: the open follow-ups whose destination will never be worked on. That is a closed idea, an archived change, or a name that matches no idea, no active change (`active-changes`) and no archived change. A change withdrawn after it was created counts as active until `branch-cleanup`, on the owner's release, has moved its tip to `archive/change/<name>` and removed `change/<name>`, so its open follow-ups are listed only after that. A proposed idea is never orphaned.

`list` also gives the follow-up files written in this checkout and not yet committed onto the `ideas` branch, marked as drafts (fact `follow-ups.uncommitted`). It finds them by reading, without writing, the `follow-ups/` folder of the primary checkout and of every registered worktree of the repository on this host, and names the checkout each draft is in; a draft on another host, or in a clone that is not a worktree of the repository, is not seen, and `list` says so.

**`point`.** `osgk follow-up point <id> <destination>` takes the owner's words, because it needs the owner's yes. It sets `for` to the destination and makes the follow-up `open`. When the follow-up was `unconfirmed`, it also writes the owner's words in `authority`. Run with the destination the follow-up already names, it confirms an unconfirmed follow-up. Run with another destination, it points the follow-up there and adds one line to `note`.

**`done`.** `osgk follow-up done <id>` takes the target that carried the item out, with the entry or the commit that did so. It sets `status` to `done` and writes them in `note`.

**`drop`.** `osgk follow-up drop <id>` takes the owner's words. It sets `status` to `dropped` and writes the words in `note`.

**Committing.** The helper writes the file and commits nothing. The route's command of the action that ran the helper commits the file onto the `ideas` branch in the same route as the action's records, even though the action's Records do not name it. A draft is written in the checkout of the target it belongs to: the primary checkout for an idea's records and follow-ups, and the change's worktree for a change's follow-ups. It commits without a checkout, by the method of schema §7 ("Where a commit lands"): it rebuilds on a moved `ideas` tip only when the new commits touch none of its paths, and otherwise stops with nothing lost. When an action ends without a route's commit, the files it wrote or changed stay uncommitted. They are under an ignored path, so `git status` and fact `git.changes` do not show them: the next action reads the draft paths themselves and reports them as a finding. It reads them as `list` does: the `ideas/` and `follow-ups/` folders of the primary checkout and of every registered worktree on this host, without writing, with the same limit.

**A draft made from a committed file.** When `point`, `done` or `drop` changes a follow-up that is already committed, the draft it writes begins with one comment line that names the `ideas` commit it was made from and the session that made it. The route's command commits only the follow-up drafts of its own session. Before it commits such a draft, it checks that no later commit on `ideas` changed the file. If one did, it commits nothing and names the file, and the action reads the file again and applies its change again. Otherwise it removes the comment line and commits.

**Effects:**
`add`, `point`, `done` and `drop` each write one file of the follow-up list and commit nothing. `list` is read-only.

**Kit source:**
Owner, 2026-11-16, after Change Review round 3 of change `design-routing-follow-ups-and-focus` (its design D10, items 1, 2, 6 and 7; the owner's "smallest possible solution … strongly supported [by] a helper", Part C of the change's `evidence/2026-11-16-cr3-owner-comments-packet.md`). It takes the place of the fact `follow-ups-for` and its helper (CR-R2). The primary target in `add` and the proposed ideas in `list` are design D12's. Three things were left to roadmap item A1d, which names the implementation (mapping, held item H-A1d-1). The first, how the helper writes the `ideas` branch without checking it out, is settled by item P (owner, 2026-11-17, placement decision, option 3; change `adopt-placement-decision`, design D4): schema §7, "Where a commit lands". The other two stay A1d's: how the next action finds uncommitted drafts under the ignored paths, idea drafts as well as follow-up files (`git status` does not show them; change `adopt-placement-decision`, design D3, Change Review round 1, RF1), and publication of that branch under the repository policy. The first of those two, how the next action finds the uncommitted drafts, is settled by change `build-ledger-layer` (roadmap item C2, which the roadmap's reconciliation of P gave it; owner, 2026-11-18, Plan Review round 3, B, and round 6, Q6-1): every registered worktree on this host is read. Publication under the repository policy is not settled there (command `checkpoint-publish`). Built by change `build-ledger-layer` (roadmap `action-framework`, item C2) as `openspec-kit2/bin/follow-up.mjs`, which removed the "Not built yet" paragraph (owner, 2026-11-18, Plan Review round 6, Q6-1). Change `planning-action-commands` (roadmap item C3b) settled two cases that `build-ledger-layer` left open (its `design-gaps.md`, G3 and G8): who writes `route`, and a committed follow-up that changes after a draft was made from it.

## git-changes · Git changes

**Kind:**
helper

**Status:**
draft

**Definition:**
Called from a step: `review.delivery`'s `read-delivery` and `change.complete`'s cleanliness checks. Observes `git.changes`: runs `git status --porcelain=v1 --untracked-files=all` in the change's worktree and returns the changed and untracked paths with their status, fresh at each call.

**Effects:**
Read-only; none.

**Kit source:**
`conversion/frame/distillation.md` G32 (R337; R393 for the runtime that observes it today); `conversion/frame/catalogue-additions.md` `command:git-changes`, declared in pass 4b under the owner's decision of 2026-10-26 (T4). Built by change `change-execute-and-delivery-review` (roadmap `action-framework`, item C5) as `openspec-kit2/bin/git-changes.mjs`, which removed the "Not built yet" paragraph.

## github-repository-policy · GitHub repository policy

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by `integrate` before and immediately before integration. Read-only report of a GitHub repository's effective integration policy: default branch, merge strategies, every active rule for the branch including organization rulesets, classic protection and delete-on-merge. Returns only `direct-eligible`, `pull-request`, `incompatible` or `unresolved`; empty rulesets or a 404 never prove protection absent; a required pull request, disabled merge commits or an unsupported route is never `direct-eligible`. Settings constrain the route.

**Effects:**
Read-only; none.

**Kit source:**
`conversion/frame/distillation.md` G38 (R396, R493, R495, R2106, R2107, R2108); `conversion/frame/catalogue-additions.md` `command:github-repository-policy`. Built by change `change-complete-and-review-dispose` (roadmap `action-framework`, item C6, design D2) as `openspec-kit2/bin/github-repository-policy.mjs`, ported from today's `github-repository-policy`, which removed the "Not built yet" paragraph.

## idea-state · Idea state

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** `osgk idea-state <idea>` derives an idea's state from its committed records and returns it. An idea's state is never written. A step or a command calls it where it needs to know how far an idea has come, for example to choose the entry action (`routing.entry-action`).

**What it reads and returns.** The idea's records on the `ideas` branch, read without a checkout: its intent, research and sequence, the approvals in the entry headers and the dispositions, and the origin entries of the changes that name it. It returns the state those records give, by the rules of information `idea-ledger`: for example, an idea with an intent and no change naming it is not started on, however far its planning got.

**Effects:**
Read-only; none.

**Kit source:**
Change `weight-design-catalogue` (roadmap `action-framework`, item W1), design D6, which defines it from RM's candidate H6 (`docs/rule-mechanics.md`, "Future helper candidates"; "Target state"). Its state under decision J32 (`roadmaps/archive/2026-11-30-action-framework-conversion/workspace/conversion/mechanics/decisions.md`): "Renamed with H4 and H7, and still needed: an idea's derived state (M100, FN39)". The rows of `homes.md` that use it: M100, FN39. Built by change `build-ledger-layer` (roadmap `action-framework`, item C2) as `openspec-kit2/bin/idea-state.mjs`, which removed the "Not built yet" paragraph (owner, 2026-11-18, Plan Review round 6, Q6-1).

## integrate · Integrate

**Kind:**
route

**Status:**
draft

**Definition:**
**What it is for.** Run by `change.complete`'s `archived` route command after the acceptance stop. Integrates the accepted completion tip into the qualified default with a verified no-fast-forward merge whose parents are the target then the completion commit, preserving every relied-upon checkpoint; recovery checkpoints the result needs must be contained first.

**How it integrates.** Resolves one publishing destination from Git configuration; requires a direct-eligible repository policy, re-read immediately before integration (`github-repository-policy`); any other result stops with no pull-request fallback, bypass or settings change. When the remote is not a GitHub repository (its URL is not on github.com and `gh` names no repository), the policy stop names that cause and the owner's local-only grant; on the owner's yes, which is the acceptance yes when the acceptance entry records `local-only-grant: asked`, the archived route takes the owner's words from that entry, and the command integrates locally as on the local-only route, records those words in the merge's `Osgk-Local-Only-Grant` trailer and publishes nothing, while a `pull-request`, `incompatible` or other unresolved result still stops. A remote-aware view keeps three roles apart: the qualified published default or prerequisite ref is the comparison base, the local change branch is the governed lineage, the same-named remote topic branch is the publication destination; tracking configuration, push remotes and an older topic checkpoint never change the first. A bounded diff is reported as unavailable only when the relationship is insufficient or unknown and cannot be corrected safely. Fetches and compares the target before merging, verifies parents and tree scope, pushes once without force and reads the result back. Verified refs establish the result. Takes the paths from the read-only `integrate-paths` report and runs `branch-cleanup` once after verified publication. Updates from the default merge, never rebase: an active branch that must take a default update merges default history and never rebases or rewrites relied-upon checkpoints; drift that touches meaning or evidence returns to its owning action. Authority is the calling action's. Publication cadences are the install-time policy. Under a policy that permits no remote effect, or with no compatible remote, the command integrates locally: it creates and verifies the same merge on the local default, publishes nothing, claims no remote verification and runs `branch-cleanup` in its local-only mode with the default branch and the merge it was given. On this route it builds the merge outside the working tree of every checkout. It moves the local default branch to the merge only when the checkout that holds that branch is clean (`branch-cleanup`). Otherwise it stops with nothing merged and reports the reason, and the action runs again once the checkout is clean. Since no governed commit is made from the primary checkout's working tree, this stop is rare. It integrates only a completion commit whose completion entry records a passing pre-integration check on the tree it is about to produce, the change's ledger excluded, or the owner's recorded waiver for that tree, and stops when the default has moved past the tree that was checked, or when the tree it is about to produce differs from the checked tree outside that ledger, so that the action runs again. Every integration path is an exact repository-relative string, compared as a string and never passed to Git as a pathspec. A caller-declared branch-family prefix is passed only to the cleanup after publication and changes no integration check.

**Effects:**
Merges into the qualified default and pushes once without force, or, on the owner's local-only grant on a not-GitHub remote, makes the merge locally with the grant in its trailer and pushes nothing; no extra evidence commit, tag or note. `stopped` or `partial` is not success, a conflicted or unverified worktree is retained and reported, and nothing is rolled back.

**Kit source:**
`conversion/frame/distillation.md` G39 (R398, R475a, R489, R491, R492, R497, R499, R503, R504, R505, R527, R528, R530, R532, R1908, R2116, R2120, R2121, R2124, R2226, R2257, R2258, R2259); `conversion/frame/catalogue-additions.md` `command:integrate`. The local-only route's merge outside every working tree is the owner's answer (a) to Q3 (owner, 2026-11-18; `roadmaps/archive/2026-11-30-action-framework-conversion/workspace/conversion/adoption/for-owner.md`, "Sessions that share the primary checkout (Q2 to Q9)"; change `adopt-placement-decision`, design D6). Built by change `change-complete-and-review-dispose` (roadmap `action-framework`, item C6) as `openspec-kit2/bin/integrate.mjs`: its guards and its local-only route rebuilt, which removed the "Not built yet" paragraph; the publishing route is ported from today's `integrate` by the same change (task 10.1), proven only against a local bare repository as the remote and a stubbed `gh`. The not-GitHub local-only grant is roadmap item K2 (change `non-github-local-integration`), which carries v1's local-only route (`.agents/skills/osgk-change-complete/SKILL.md`, "**Local-only:**"; `.openspec-kit/standards/operations-and-handoffs.md`, both at `main@c2c5c5aa8`) to a remote that is not GitHub, on the owner's launch approval "1" (source session `01a21820`).

## integrate-paths · Integrate paths

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** Run read-only by `change.complete`'s completion and by `integrate`, and callable on its own. Reports the literal repository-relative paths integration checks for an accepted completion tip, from the planning base, the completion tip and the qualified default, including both sides of renames and deletions. The caller passes every reported path unchanged and computes no Git paths itself.

**What else it returns.** It also returns the qualified default's tip that it read, and whether the default is an ancestor of the completion tip (fact `git.default-tip`). Given the default tip recorded for the practice archive, it returns the spec paths the change touched that changed on the default since that tip (fact `git.spec-drift`).

**Effects:**
Read-only; none.

**Kit source:**
`conversion/frame/distillation.md` G39 (R398, R497, R499, R530); `conversion/frame/catalogue-additions.md` `command:integrate-paths`. Callable on its own (owner, 2026-11-02, A3; reverses mapping Q2's "kept as text"). Built by change `change-complete-and-review-dispose` (roadmap `action-framework`, item C6) as `openspec-kit2/bin/integrate-paths.mjs`, ported from today's `integrate-paths`, which removed the "Not built yet" paragraph.

## integration-check · Integration check

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** Called from `change.complete`'s steps and by no other action: `change.execute` and `review.delivery` never run it, and `review.delivery` checks no record of a run. Runs the project's declared pre-integration check, when the project declares one, in a clean checkout of one given tree, and returns one result record: the status (`pass`, `fail`, `invalid-declaration`, `none-declared` or `reused`), the checked tree id, the commit and digest of the declaration used, the command, the exit code, the duration and a sanitized tail of the output.

**Its result and calls.** The status is `pass` only on exit 0 within the timeout; a non-zero exit, a timeout, a start failure or a dirty checkout is `fail`. At `change.complete` it is called twice: before the archive, through the practice archive's gate (`openspec-archive-rehearsal`, from `ready-to-archive`), on the default merged with the change; and after the archive, from `links-and-integration-check`, on the tree integration will produce (the completion tree when the default is its ancestor, otherwise the conflict-free merge of the two) as it stands before the completion entry is written, built without creating a commit that any ref names. That last check covers everything that will be integrated except the change's ledger: the completion entry is written after it, so the integrated tree differs from the checked tree in that ledger and in nothing else. Each time it takes the default's declaration and, when the change holds a different or a new one, the change's as well, and every run must end `pass` or `reused`. The second call is given the practice archive's saved result, which holds the tree that the first call checked. The helper returns `reused`, and runs nothing, only when all four of these hold: the practice run passed, and its saved tree listing rebuilds its tree id; the default branch's commit is unchanged; the declaration digests are the same; and the integrated tree differs from the practice tree only in the change's ledger. Otherwise it runs the check on the integrated tree and states the first condition that failed. When the saved result is unavailable, it runs the check. A project turns the reuse off in its declaration (`reuse-practice-pass: false`) when its check reads the change's records, `HEAD`, the history, refs, the time or the environment. A `reused` result is never a pass on the integrated tree. Only a pass is reused: a waiver before the archive never carries over. A project-specific command runs only through the declaration. Before the completion entry is written, it builds the tree that integration will produce, the default branch merged with the completion when the default is not the completion's ancestor, and checks that tree; the agent does not build it by hand.

**Effects:**
Read-only on the repository: the check runs in a temporary checkout that is removed afterward, and no commit, ref or record is written. The caller records the result.

**Kit source:**
`conversion/complete/catalogue-additions.md` `command:integration-check` (redeclared; first declared by the frame, change, review and execute additions); `conversion/complete/distillation.md` G29 (R60d, R74j, R210a, R211a, R214, R216). The execute side (the tasks done route, `conversion/execute/distillation.md` G45 and the change mapping's KM-11) and `review.delivery`'s reading of the record are removed, and the reuse of a practice pass is added, because the kit changed after this item was drafted (archived changes `2026-11-17-execute-skips-full-check` and `2026-11-16-run-each-tree-once`; `conversion/adoption/sweep.md` SW147 to SW160, SW164 and SW168). Departure D1 of `history/adopted-drafts/complete.mapping.md`: at `change.complete` the helper is called from steps, not run by the route's command. Built by change `change-complete-and-review-dispose` (roadmap `action-framework`, item C6) as `openspec-kit2/bin/integration-check.mjs`, ported from today's `integration-check`, which removed the "Not built yet" paragraph. A run past its timeout is recorded as `fail` with the reason `timeout after <n> s` (owner, 2026-11-24).

## kit-update · Kit update

**Kind:**
helper

**Status:**
draft

**Definition:**
**Not built yet.** Until it is built, install or upgrade through today's repository-root `./osgk`, which does this work.

Installs or upgrades the kit, outside any action, from a published release or a verified candidate archive. Refuses a release that is a draft, a prerelease or not immutable, an archive whose digest or paths fail the checks, a change in the checkout outside the approved paths, and a base that differs from the approved one. Writes only the managed files, the managed block of `AGENTS.md`, the install state and the two lines `/ideas/` and `/follow-ups/` of the default branch's `.gitignore` (added when missing, anchored at the repository root so that no other directory of those names is ignored), which keep idea and follow-up drafts off the default branch; then runs the Pi adapter's compatibility check on the result.

**Effects:**
Writes and commits in a temporary worktree on its own branch, including the two `.gitignore` lines `/ideas/` and `/follow-ups/`, and integrates that commit into the default branch through `integrate`; with `--prepare` it stops before integration. Creates the host's model-roles file only when none exists.

**Kit source:**
`bin/osgk-updater.mjs`, `bin/osgk.mjs` and `bin/osgk-upgrade.mjs` (today's `osgk install` and `osgk upgrade`); `sh/profiles.mjs` for the host's model-roles file. The two `.gitignore` lines: item P (owner, 2026-11-17, placement decision, condition 3; change `adopt-placement-decision`, design D3).

## ledger-query · Ledger query

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** `osgk ledger-query <query> [--target <name>]` finds entries in a target's ledgers and answers the counts the review steps need. A step calls it where it reads earlier entries: `change.execute` at `are-the-tasks-done`, `change.complete` at `owner-acceptance`, `review.dispose` at `read-open-items` and `correction-reach`, `review.planning` at `read-plan` and `review.delivery` at `read-delivery`.

**At every action's start.** Every action command also runs it at the action's start for the open lines of the target's ledgers addressed to the action, which it pastes as the open items (fact `ledger.open-items`; preamble `open-items`).

**The queries.**

- `--kind <kind> [--of <entry or commit>]`: the entries of a kind, or those that are `of` a named entry or commit; for example `--kind review --of <baseline>`, whether a review entry for the baseline exists.
- `rounds`: the round the next correction disposition would get, the counted disposition it follows and the owner turns since it (`review.correction-routing`, "The round count").
- `next-finding`: the next finding number.
- `coverage <entry>`: the coverage recorded on a review disposition entry.
- `acceptance`: the change's earlier acceptance entry and the results it records.
- `execution-approval`: the recorded execution approval of the plan a correction corrects.
- `open-items --action <action>`: the open lines of the target's ledgers addressed to the action, and any blocker that stopped it, kept apart. This is the query every action command runs at the action's start.

**How entries are matched and ordered.** A commit named in `--of`, or in an entry's `of` or `base`, matches by prefix. The latest entry is the one with the latest date, then the highest entry number in its ledger. When entries of the two ledgers have the same date, the ledger that the later commit changed comes later. `next-finding` counts the lines of one review entry.

**What it returns.** Each entry with its header, its commit and its body, read with Git at the named commit or the tip, without a checkout; for an archived change, from its archived ledger. It refuses an unknown kind and a query that names no entry.

**Effects:**
Read-only; none.

**Kit source:**
Change `weight-design-catalogue` (roadmap `action-framework`, item W1), design D6, which defines it from RM's candidate H9 (`docs/rule-mechanics.md`, "Future helper candidates"; "Ledger query"). Its state under decision J32 (`roadmaps/archive/2026-11-30-action-framework-conversion/workspace/conversion/mechanics/decisions.md`): "Still needed". The rows of `homes.md` that use it: M46, M92, M94, M230, M231, M232, FN25, FN27, FN38, FN44, FN47. Built by change `build-ledger-layer` (roadmap `action-framework`, item C2) as `openspec-kit2/bin/ledger-query.mjs`, which removed the "Not built yet" paragraph (owner, 2026-11-18, Plan Review round 6, Q6-1). Change `planning-action-commands` (roadmap item C3b) made the interim rules of `build-ledger-layer` (its `design-gaps.md`, G14) the stated form.

## link-inventory · Link inventory

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** `osgk link-inventory <change> [--archived]` reads every Markdown link in a change's folder and the links into it, and computes the rewrites for the folder's archived location. `change.complete` calls it at `ready-to-archive`, and with `--archived` at `links-and-integration-check`, to verify the inventory from the archived locations.

**What it reads and returns.** Every inline and reference-style link and image destination in the folder, with its class: repository-local relative path, fragment-only, external or protocol-relative, root-relative, or unsupported or ambiguous. For a repository-local relative path: the source, the literal destination, the resolved target, the expected archived source and target, and the rewrite needed. It also returns the incoming links and the executable dependencies on the folder's path. It applies no rewrite; the step does.

**Effects:**
Read-only; none.

**Kit source:**
Change `weight-design-catalogue` (roadmap `action-framework`, item W1), design D6, which defines it from RM's candidate H19 (`docs/rule-mechanics.md`, "Future helper candidates"; "Link inventory", added by the mechanics inventory and widened by audit item A9). Its state under decision J32 (`roadmaps/archive/2026-11-30-action-framework-conversion/workspace/conversion/mechanics/decisions.md`): "Added (principle 4)". The rows of `homes.md` that use it: M65, M71, M237. Built by change `change-complete-and-review-dispose` (roadmap `action-framework`, item C6) as `openspec-kit2/bin/link-inventory.mjs`, which removed the "Not built yet" paragraph: a small CommonMark-subset scanner, byte-span rewrites of the destination's path, and `--save` to the practice store's `links.json`.

## measure · Measure

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** `osgk measure "change <name>"` and `osgk measure "idea <slug>"` report where a target's time, tokens, estimated cost and owner involvement went, from the target's records and its sessions' own records. The owner or an agent runs it to see what a change cost, and to compare changes before and after a saving is adopted (measurement before adoption). It writes nothing.

**What it counts.** Work is counted against the target it was done for. Each session's record is split into segments by its label (target and action) over time, and a segment counts for the target its label names. A change's report counts the change's segments. An idea's report counts the idea's own segments, split by action, then gives one summary line for each change the idea became (its `became` dispositions), and the total of both. Idea work done before a change existed is never shared out among changes, so nothing is counted twice.

**Which sessions.** The target's sessions are those whose records hold a label naming the target or a kit packet that starts a session for it, found among the session records of the project's primary checkout and of the change's worktree folder, and every session that one of them started (the "started by" link each session stores). An isolated reviewer, which stores no label, is found by the review packet it was sent, whose review part names the change; its work counts for that change, under the action the packet names (`review.delivery` or `review.planning`). A session that started the target's planner without a label of its own (a hand-off) is listed apart and not counted in the totals.

**What it prints.** One line per session (its reference, profile, model and reasoning, and the actions it worked on), then the totals, then the split by action:
- requests, and tokens by kind: input, output, cache read, cache write;
- estimated cost;
- elapsed time (first to last entry) and active time (model and tool time);
- context: the largest single request, and the number of compactions;
- owner involvement: owner messages, approval stops and other questions;
- tool calls by class, read from each call's command and result: kit command run, cards and rules read, records read, record written, git by hand, file mechanics, tests and checks run, refused command (a result that starts with a refusal code), and judgment work (every other call).

An owner message is a message to a session that the kit did not send (not a launch, packet, notice or review contract). An approval stop is an owner turn for the target that is the latest one before the commit of an entry whose `authority` line is not `none…`, counted once however many entries rest on it (`owner.authority`, "In the record"); the other owner messages count as questions, and a total's questions are its owner messages less its approval stops (never below zero). The smooth path is three approval stops for an idea with one change: the objective, then the change's meaning and its completion.

`--json` prints the same data as JSON. The output holds counts, session references and action names only: no message text and no paths.

**What a change's report adds.** For each change it reports, from the change's commits (its branch, or the commits its integration merged) and its ledger: its commits by kind, from the paths each changed (records only: the change folder, `ideas/` and `follow-ups/`; code only: none of those; mixed); for each review action, its review entries (the rounds) and the lines they mark open; and its size: code lines added and removed and files changed outside the change folder and the records, its tasks, its design decisions and its spec delta files, with the estimated cost per 100 code lines and per task. Size is counted, never judged: no difficulty is scored, and what caused a review finding is left to the reader.

**Cost is an estimate.** The harness may record cost as 0, so cost is estimated from the tokens and a dated price table: the kit's `config/prices.yaml`, replaced per model by the host file (`$XDG_CONFIG_HOME/osgk/prices.yaml` or `~/.config/osgk/prices.yaml`) and then by the project's `.osgk/prices.yaml`. The report prints the table's source and date. When a record carries a non-zero cost, it is shown beside the estimate. A model with no price shows its tokens and "no price" instead of a cost.

**Limits.** The report reads only what the records hold. A compaction's own request may carry no usage, so its tokens are missing. Owner time spent reading cannot be told apart from an agent waiting on another session. When the sessions' records cannot be read on the host, the report says so, and its counts are empty, not zero work. A part's questions can include approvals given while the session was labelled for another target (an idea's planner answers the change's approval stops before it takes the change's label), so a part's questions can read high and its stops low; the total reconciles them.

Refusals: a target that is neither `change <name>` nor `idea <slug>`, or that no record names, is refused and nothing is printed.

**Effects:**
Read-only: reads the repository's records and this host's session records; writes nothing.

**Kit source:**
Change `change-measurement-report` (idea `action-framework`, sequence item 2), design decisions 1 to 7; the method of idea research entry 5. Change `fewer-mechanical-steps` (sequence item 9), design decision 6, added the tool-call classes of research entry 22 and a change's commits, review counts and size.

## model-roles · Model roles

**Kind:**
helper

**Status:**
draft

**Definition:**
Run read-only by `osgk session start` (command `session`), which `session-launch` and `reviewer-dispatch` call, and by the presiding agent to compose a launch statement. Resolves the model and reasoning pair for a profile from the kit's role configuration and the project overlay: a role names its default, first-line and extraordinary tiers; the keys `stage-1-plan-review` and `stage-1-change-review` serve the `reviewer` profile. The `live-check` role serves a live behaviour check's agent (`evidence.live-behaviour-check`), its pair resolved like any role's from the kit's role configuration (`.openspec-kit/config/model-roles.yaml`, `live-check`) and the project overlay unless the plan or the owner names a pair. Roles choose only model and reasoning, never whether a review is isolated. An owner-named pair overrides the role and counts as approval (`user-selected`). A tier above default is a situational recommendation with reasons and needs the owner's recorded approval; no automatic criterion selects a tier. No usable profile (missing, malformed, cyclic, uncovered) refuses before any launch and asks the owner for one pair, recommending one with a short reason and listing the options; an in-context review asks no reviewer question, and nothing is inferred from the producer, provider defaults or earlier reviews. The producer's current harness, model and reasoning are resolved only after isolation is selected and only as a diagnostic record; an earlier configuration transition in the thread stays diagnostic and never replaces an unambiguous current value or selects the reviewer. The pair is validated against the live inventory by exact id and thinking option; an unavailable pair stops and is never substituted. A layer that still sets v1's launch approval key is read, and the key is ignored; `osgk model-roles` says so on standard error. A layer it cannot read refuses every launch (`roles-unreadable`). From the same layers it returns the installation's `session-adapter` setting, which says which adapter `osgk session` uses; with none set, the adapter is detected from the calling session.

**Effects:**
Read-only; none.

**Kit source:**
`conversion/frame/distillation.md` G40 (R217, R227, R231, R232, R289, R292, R293, R294, R1756, R1757a, R1758, R1840, R1850b, R1861, R1862, R2267, R2268, R2270, R2271, R2281); `conversion/frame/catalogue-additions.md` `command:model-roles`. Built by change `session-interface-paseo-adapter` (roadmap `action-framework`, item Sa) as `openspec-kit2/bin/model-roles.mjs`, which removed the "Not built yet" paragraph and settled where the adapter setting is kept (gap G1 of change `v2-session-and-test-environment`).

## openspec-apply-instructions · OpenSpec apply instructions

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** Run by the action commands of `change.execute`, `review.delivery` and `change.complete`, which paste the result with the action; a step may call it again after ticking a task. Observes `plan.progress`: runs `openspec instructions apply --change <name> --json` for the selected change and returns the task totals, the next task's location in the tasks entry and the CLI's state (blocked, ready, all done) with its completion criteria, unchanged.

**When a store applies.** When the owner names a store or the environment reliably detects one, verify first that the installed CLI supports store discovery and `--store` propagation; with a capable CLI, discover the store id and pass it to status, instructions and every applicable follow-up call. When a store is required and the CLI lacks the capability, fail closed and report it; never fall back to the nearest local root. When no store applies, record the local-root result and the exact capability limitation, and claim no store-handling proof. The CLI's own behaviour is OpenSpec's.

**Effects:**
Read-only; none.

**Kit source:**
`conversion/frame/distillation.md` G34 (R347, R1247; R1158 for the CLI command it runs); `conversion/frame/catalogue-additions.md` `command:openspec-apply-instructions`, declared in pass 4b under the owner's decision of 2026-10-26 (T4) and C3. Built by change `change-write-and-planning-review` (roadmap `action-framework`, item C4) as the wrapper `instructionsApply` in `openspec-kit2/bin/lib/openspec.mjs`, which removed the "Not built yet" paragraph. It has no `osgk` entry of its own: `plan-readiness` uses it to compare the CLI's `progress` with the checkbox lines of `tasks.md`. It returns the CLI's result or its exact failure; the store handling above is not built, and it runs the local root only.

## openspec-archive · OpenSpec archive

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** Called from `change.complete` › `archive-change`, once, after every guard and the pre-integration gate have passed or been exactly waived. Runs the pinned OpenSpec archive transaction for one named change through the kit's exact-version runtime entry, non-interactive and with a structured result: it merges the change's deltas into the accepted specs, retires a capability only under valid retirement metadata, validates the rebuilt specs, moves the change's folder to its dated archive location, and rolls back on failure.

**Options and result.** A change whose specs artifact is validly skipped archives without delta files. Skipping the spec update, or skipping validation, is an option the step passes only on the exact decision its text names. The result is success, success with warnings, blocked or error, with the archive location and the specs it touched. The transaction's own behaviour is OpenSpec's; the kit pins the version and the entry. The practice run in a temporary copy is `openspec-archive-rehearsal`.

**Effects:**
Changes the working tree only: the accepted specs the deltas update, and the change's folder, moved to its archive location. Commits nothing. A failed transaction rolls back and leaves the change active.

**Kit source:**
`conversion/complete/catalogue-additions.md` `command:openspec-archive`; `conversion/complete/distillation.md` G31 (R146). The step's conditions on the call are G4's (R67b, R67c); the transaction's internals are `left-to:openspec`. Built by change `change-complete-and-review-dispose` (roadmap `action-framework`, item C6) as `openspec-kit2/bin/openspec-archive.mjs`, thin: `openspec-preflight`, one call to `openspec archive <name> --json --yes`, never retried, which removed the "Not built yet" paragraph. A change that exists only at its archive location refuses `already-archived (stop)`.

## openspec-archive-rehearsal · OpenSpec archive rehearsal

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** Run by `plan-readiness`, by `review.delivery`, and from `change.complete`'s `ready-to-archive` before the archive and `archive-change` after it. Rehearses the pinned archive in a temporary copy: records the OpenSpec version, compares each `MODIFIED` requirement's complete accepted scenario set with the delta (never titles or a passing validator alone), requires explicit replacement operations for an intended scenario-set replacement, validates the specs strictly, checks the prospective tree and merge against the target, and fails closed when validator and archive guards disagree.

**What a run checks.** A rehearsal that cannot be set up fails readiness; merge conflicts it finds are reported and do not block. It adds evidence and never replaces the direct comparison; the judgment Show cannot establish (notes, migration meaning, authority, recovery) stays with the review. Every run, at readiness before the plan commit, at the delivery review and at completion, applies the full-tree whitespace policy to the prospective tree against the qualified default ref, not only the completion run. A finding on captured evidence proven byte-identical to its reviewed source is recorded as non-blocking with its raw diagnostics and byte proof, never as a clean result or a waiver; a finding without that proof, or without a helper label, blocks: a plan defect at readiness, a finding at the delivery review. The completion-owned formatting corrections stay completion's. At completion, under the same policy: preserved captured evidence proven byte-identical is non-blocking, the synchronized-spec end-of-file correction is rehearsed first, and the final prepared commit is checked against the target with the accepted checkpoint as baseline. Never ignore whitespace globally. Labelled findings are not review findings and never go to the owner. At change.complete the helper is called from `ready-to-archive` before the archive and from `archive-change` after it, not run by the route's command. Before the archive it can also run the pre-integration gate, running `integration-check` on the merged tree on top of the real default commit with no commit created; it compares each accepted spec the change touches in the prospective merge with the result of archiving the same delta onto the default's own specs, a difference or a comparison it cannot compute being a failure; and it records digests of the synchronized specs. After the archive it compares the real specs with a saved passing result, reporting a divergence with the paths and the expected and actual digests, and can regenerate the specs from a named pre-archive source into a directory outside the repository for restoration. It blocks on a file with mixed line endings, and reads CR LF as LF.

**Effects:**
Never mutates the active change or accepted specs. At completion, completion-owned output gets only the supported formatting corrections with the original failure and byte diff preserved, and the synchronized-spec end-of-file correction is applied only as recorded. The result is recorded in the completion entry.

**Kit source:**
`conversion/frame/distillation.md` G41 (R399, R543, R544, R545, R546, R547, R548, R549, R551, R564a, R1990); `conversion/frame/catalogue-additions.md` `command:openspec-archive-rehearsal`. Callers as G44 states them. `conversion/change/distillation.md` G35 (R141c: the setup failure and the merge conflicts; change remediation B, owner leave 2026-10-27). Built by change `change-write-and-planning-review` (roadmap `action-framework`, item C4) as the readiness subset inside `openspec-kit2/bin/lib/readiness.mjs`, which removed the "Not built yet" paragraph. What K's helper does: in a temporary copy of the repository's `openspec/` tree, with every change's `drafts/` left out, it runs `openspec validate <name> --strict` and `openspec archive <name> --yes`, compares each `MODIFIED` requirement's accepted scenario names with the delta's, fails on a scenario dropped without a `REMOVED` operation or a repeated scenario name, and removes the copy; a copy it cannot set up is a failure, and a change with no delta files records "no deltas". (C4 design D4). Ported in full by change `change-complete-and-review-dispose` (roadmap `action-framework`, item C6) from today's `.openspec-kit/bin/openspec-archive-rehearsal.mjs`, without `--roadmap-file`, as `openspec-kit2/bin/lib/rehearsal.mjs` with its command `openspec-kit2/bin/openspec-archive-rehearsal.mjs`: the whitespace policy, the pre-integration gate (`integration-check` on the default merged with the change), the spec-combination comparison, the digests, the supported end-of-file correction, the comparison after the archive and the regeneration for spec restoration. `plan-readiness` calls its readiness subset. A passing gated result is saved to the practice store, which names the change's ledger; captured-evidence files are not a K concept, so a claim of preserved evidence refuses. Built by change `change-complete-and-review-dispose` (roadmap `action-framework`, item C6, design D2) as `openspec-kit2/bin/openspec-archive-rehearsal.mjs` over `openspec-kit2/bin/lib/rehearsal.mjs`, ported from today's helper without `--roadmap-file`; `readiness.mjs` now calls that library for its subset.

## openspec-preflight · OpenSpec preflight

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by the action command of every action that writes OpenSpec artifacts or records, before the write. Compatibility preflight against the pinned OpenSpec contract: the kit pins one OpenSpec version and contract (supported tools, the commands the kit uses, the structured fields it reads, the skill roots). Resolves the exact runtime and consumes `doctor --json`; uses Status for the selected root and action context and `context --json` only when Status leaves the relationship ambiguous, stopping rather than inventing a root selector. When a store applies, it passes the discovered store id to Status, as `openspec-apply-instructions` states. Admits only that one mutation boundary; it is not reused as proof later in the run. Its three results (runtime version and compatibility, Doctor health, schema identity) are the command's own, never agent-facing: an action reads none of them. Runtime identity, health and schema agreement establish neither plan quality nor readiness. The selected change's identity agreement is checked by `admission`. The exact runtime lives in a private store prepared by `osgk runtime prepare`; on Windows the store is under the user's local data folder; every OpenSpec call that a kit command makes runs through it, and an `openspec` typed by hand in a shell is not redirected.

**Effects:**
Read-only. Stops on an unhealthy, error or conflicting result, preserving unfamiliar warnings exactly for the record.

**Kit source:**
`conversion/frame/distillation.md` G42 (R13a, R330, R342, R343, R344, R401, R554, R555); `conversion/frame/catalogue-additions.md` `command:openspec-preflight`. Built by change `change-write-and-planning-review` (roadmap `action-framework`, item C4) as `openspec-kit2/bin/openspec-preflight.mjs`, with its library `openspec-kit2/bin/lib/openspec.mjs`, which removed the "Not built yet" paragraph. What K's helper does: it checks that the OpenSpec command (`OSGK_OPENSPEC_CLI`, or `openspec` on the path) answers `--version` with K's pinned version, the value of `project.openspec-version`; with `--bootstrap --change <name>` it checks that the change folder does not exist yet and that `openspec list --json` runs, and `worktree create` runs it before it prints `openspec new change <name>` (gap G7 of change `planning-action-commands`); with `--change <name>` it reads `openspec status --change <name> --json` and returns `schemaName`, `artifactPaths` and `isPlanningComplete`, and `change.write`'s start and `change.propose`'s route `meaning written`, before its first commit, run it (gap G9). It writes nothing. What it does not do: the private runtime store, Doctor and context resolution above are today's kit's; a test checkout has no today's-kit runtime to use (C4 design D3).

## openspec-show · OpenSpec show

**Kind:**
helper

**Status:**
draft

**Definition:**
Called from a step. Shows one spec in full, with scenarios, or one existing change's artifacts, for `project.spec-text`, including the `--deltas-only` inventory of changed requirements and scenarios that the archive-applicability check preserves for `plan-readiness` and `review.delivery`, together with the exact CLI version used. The CLI's own behaviour is OpenSpec's.

**Effects:**
Read-only; none.

**Kit source:**
`conversion/frame/distillation.md` G43 (R560); `conversion/frame/catalogue-additions.md` `command:openspec-show` (re-homed from planning). `conversion/planning/distillation.md` G22 (R300, R317; `conversion/planning/catalogue-additions.md` `command:openspec-show`): "for `project.spec-text`", merged from the planning copy, now retired (PA14 catalogue merge, remediation R2+R4 part 2). Built by change `planning-action-commands` (roadmap `action-framework`, item C3b) as `openspec-kit2/bin/openspec-show.mjs`, which removed the "Not built yet" paragraph.

## plan-readiness · Plan readiness

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by `change.write`'s route command before the plan's commit and by `review.planning`'s command, whose `read-plan` reads the result; `review.delivery` and `change.complete`'s `ready-to-archive` re-run the archive rehearsal rather than the whole readiness check; an upstream pass waives neither. Complete-plan readiness check: from OpenSpec's status result, confirm every required artifact exists, the proposal and design are unchanged since the approval commit, every task names its proof, every numbered done item in the intent is named by a task's proof or marked for the owner's observation, the task ledger matches the plan, and every planned delta passes archive applicability (`openspec-archive-rehearsal`), comparing the plan's stated specification result with the actual accepted requirements, their complete scenarios and the proposed operations, including planned removals of duplicate scenarios, so a later phase is never the first to find a discrepancy already visible in the planning sources. Unresolved repeated scenario names are a failure even when strict validation passes, unless the current OpenSpec runtime demonstrably requires temporary pre-archive multiplicity and the plan contains one exact completion-owned post-synchronization normalization task with direct final-inventory proof. Content is `review.planning`'s business, not this helper's.

**Effects:**
Records one readiness result: ready, or the exact failure.

**Kit source:**
`conversion/frame/distillation.md` G44 (R559, R565, R1991, R2129); `conversion/frame/catalogue-additions.md` `command:plan-readiness` (re-homed from planning: R532, R533, R538a, R539, R561b, R821, R832). `conversion/change/distillation.md` G33 (R138: the repeated-name rejection and its runtime exception; change remediation B, owner leave 2026-10-27). It also carries RM's candidate H2, "Plan readiness check" (decision J32: covered; change `weight-design-catalogue`, design D6; `catalogue-map.md`). Built by change `change-write-and-planning-review` (roadmap `action-framework`, item C4) as `openspec-kit2/bin/plan-readiness.mjs <name> [--json]`, with its library `openspec-kit2/bin/lib/readiness.mjs`, which removed the "Not built yet" paragraph. It reads the worktree's files and the approval commit, and gives one exact line for each failed check: status complete with every artifact path present; the proposal and design byte-identical to the approval commit; a `Proof:` on every task line; every numbered done item of the idea's intent named by a task's `Proof:` or `Owner observes:` field; the CLI's task count equal to the checkbox lines; and, when the change has delta files, the archive rehearsal (`openspec-archive-rehearsal`), with `drafts/` ignored. The route `plan written` runs it before its commit and records the result as the `Osgk-Readiness` trailer; `review.planning`'s command reads the trailer and does not rerun it (C4 design D2, D4, D5).

## project-context · Project context

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by the action commands of idea.intent, idea.propose-sequence and change.propose. Observes `project.inventory` and `project.context` (the active changes, which it reads by running `active-changes`, OpenSpec's list of specs, and the project's configuration) and renders them with the action. It reads the repository's publication policy with the project configuration.

**Effects:**
Read-only; renders the two facts with the action. Stops with the limitation when the project has no OpenSpec root; what to do then is the routing layer's.

**Kit source:**
`conversion/planning/catalogue-additions.md` `command:project-context`; `conversion/planning/distillation.md` G4 (R294, R296–R298, R299a); R301, R302 (G71). Item P (owner, 2026-11-17, placement decision, condition 1; change `adopt-placement-decision`, design D2): the active changes are read from their branches through helper `active-changes`. Built by change `planning-action-commands` (roadmap `action-framework`, item C3b) as `openspec-kit2/bin/project-context.mjs`, which removed the "Not built yet" paragraph. With no remote, the default branch is the branch the primary checkout has checked out (the change's `design-gaps.md`).

## record-header · Record header

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by every action command and route command that writes an entry, before the agent writes the body. Writes the record header, the block of `key: value` lines the `record-header` preamble topic describes, from structured fields the command holds: the entry number or version, the kind, the record, the idea or change, the action, the route, the date, the session, the source, the purpose, the authority, the base commit observed at entry and the summary, followed by the entry's declared properties in the same block. Numbers ledger entries chronologically within their ledger. The agent never composes the header by hand.

**In a session.** In a session with a GOVERNED label the command takes the idea or change, the action, the session and the base commit from the label, the session's reference and Git, and refuses an option that the label supplies. It writes `route: pending` unless the route is given, and the route's command writes the route's name on each entry it commits. Outside a session, every field is given as an option. For a review entry of `review.planning` or `review.delivery` written with its body (`--body-file`), it writes the `reviewed commit:` and `baseline:` lines at the end of the body's Coverage and rigor section, from the plan commit and the review baseline, replacing any such lines the body has. Without the body, or without that section, it writes neither and says so. For a review disposition entry it writes `authority: the Owner direction section of this entry`, and it refuses `--authority`, `--reach` and `--round`: the route writes `reach` from the route taken and `round` from the count.

**The body in the same call.** With `--body-file <path|->` the command writes the header and the body in one call; `-` reads the body from standard input, so a here-document works. The body is the template's sections, in order, with their headings: its level-2 headings must be exactly the template's, in order, and deeper headings, such as a review entry's `###` line sections, are not compared. A missing, extra or misordered level-2 heading is refused as `body-form (form)`, naming the heading, and nothing is written. Properties stay options. Without `--body-file` the command writes the template's headings with empty sections, as before.

**What it derives.** The record and the idea or change come from the `--file` path (a different value is refused as `derived-differs`). For an evidence entry of a task it writes the source, purpose, authority and summary when they are not given, and `Path or commit` from the paths no earlier entry has claimed when the body leaves it empty. It writes a review disposition's `of` from the `of:` line of each section under Lines; an acceptance entry's `of`, `## Delivery commit` and, for the last item of a sequence, `## Realized` from the review entry and `sequence-status`; an origin entry's `## Idea` and `## Roadmap item` from the ideas branch; a closing idea disposition's trace table rows, with each judgment cell empty. A value you give that equals what it derives is accepted; one that differs is kept and is yours. What the template marks `(written by <command>)` is written by the command, and a section the template marks `Optional: left out means none.` may be left out.

**Effects:**
Writes the header block of one entry in the working tree, and with `--body-file` its body; commits nothing (the route commits the entry).

**Kit source:**
`conversion/frame/catalogue-additions.md` `command:record-header`; the `record-header` preamble topic and its Kit source (frame G57, planning G81); schema §8a "the helper". Declared by A2 (clean-planning-mapping, 2026-11), audit PA29. Built by change `build-ledger-layer` (roadmap `action-framework`, item C2) as `openspec-kit2/bin/record.mjs`, which removed the "Not built yet" paragraph (owner, 2026-11-18, Plan Review round 6, Q6-1). Change `planning-action-commands` (roadmap item C3b): the header from the label, as `follow-up add` has it since C3a, and `route` written at the commit, because an entry is often written before the route is chosen.

## review-baseline · Review baseline

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** `osgk review-baseline <change>` returns a change's review baseline and the Git facts for it. `review.delivery` calls it at `read-delivery`, before it reads the delivery against the baseline.

**What it reads and returns.** The baseline: the plan commit, or, for a correction, the delivery commit reviewed by the latest `review.delivery` review entry with route `delivery passed`, found from the change's ledger (`ledger-query`); the output names that entry. The delivery commit, the paths changed between the two, and whether the branch differs from the delivery commit only in records.

**Effects:**
Read-only; none.

**Kit source:**
Change `weight-design-catalogue` (roadmap `action-framework`, item W1), design D6, which defines it from RM's candidate H12 (`docs/rule-mechanics.md`, "Future helper candidates"; "Review preflight facts"). Its state under decision J32 (`roadmaps/archive/2026-11-30-action-framework-conversion/workspace/conversion/mechanics/decisions.md`): "Still needed (M85, FN26)". The rows of `homes.md` that use it: M85, FN26. Built by change `change-execute-and-delivery-review` (roadmap `action-framework`, item C5) as `openspec-kit2/bin/review-baseline.mjs`, which removed the "Not built yet" paragraph. For a first delivery the baseline is the plan commit the earliest `plan passed` reviewed, so work delivered before a mid-run plan revision stays in the diff (its design D7).

## reviewer-dispatch · Reviewer dispatch

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** Invoked by the tool for the review steps of `review.planning` and `review.delivery`, the actions whose `Isolation` is `by review.isolation`, when that rule says isolate; it starts `review.worker`, and the action waits for the drafts. The action's consecutive review steps are one batch, so one dispatch serves them all, as the one-reviewer-per-target-and-baseline rule below already requires. Starts exactly one fresh, contained, read-only reviewer session (the `reviewer` profile) in the change's workspace through `osgk session start`, delivers only the frozen packet, waits for the result in the same turn with `osgk session wait` (each call up to ten minutes, and sixty minutes in all; `sessions.waiting`), collects one labelled advisory result and closes the session.

**The packet and checks.** The packet is the shared review contract (inserted by the helper so the presiding agent cannot omit it), a review identity block built from structured fields (review kind, change, branch, checkpoint and, for a delivery review, the baseline), the calling action's review steps as defined (each step's criteria sentence and its `Against` entries, which are the product and the references `review.worker` reads), the coverage and rigor from the review entry's first line, and any owner feedback verbatim; it carries no presiding-agent summaries, claim maps, risk lists or conversation. The reviewer reads the artifacts, the diff from the baseline and the evidence at the checkpoint itself. Before dispatch the helper verifies the reviewer profile's command, binary and bridge entry against the documented snippet; it edits no host configuration. It starts when a reason in `review.isolation` holds, and never refuses a review for its round; unbounded coverage fails closed. It writes into the drafted review entry's Isolation section the facts it holds: the reasons, the selection source, the selected, requested and reported pairs, and the validation report. At most one isolated reviewer per target and baseline; a finding starts no reviewer. After collection the presiding agent's command compares the repository snapshot with the frozen baseline (HEAD, refs, index, working tree, worktree entry, shared configuration, apart from a versioned harness-residue allowlist); any change makes the result inadmissible. A result that follows the packet is returned with a validation report; format problems are warnings, returned with the decision text under Effects; an unlocated packet, empty or oversized text is refused. No follow-up, model substitution or send to an existing session; one retry only as the Effects say.

**The model.** The dispatch starts the reviewer with the review key of its kind, `stage-1-plan-review` for `review.planning` and `stage-1-change-review` for `review.delivery`, so `model-roles` resolves the pair configured for that key, including a change's own layer. A `Review pair: <provider/model> <level>` line in the design's Execution direction is used instead, as a pair from the plan, and the Isolation section's selection source names that line; `--escalation-approval "<owner's words>"` passes the owner's yes for a pair stronger than the role's.

**Effects:**
Starts and ends one read-only reviewer session and returns its result to the waiting action. On collect it reads the reply from the dispatched session's record, writes the review lines the reviewer gave into the drafted review entry (a line that is a pass is written complete; each open or corrected line is written marked incomplete, and the route refuses it until you complete it) and the entry's `result`, and says how many of each it wrote. A failure is handled by its mode. When the post-check finds the repository moved, the collected report is returned marked inadmissible as a result and reusable as input: the presiding agent runs the action's review steps in context starting from it, re-checks each finding against the current state, and records the review as in context from the isolated report at its commit. For a technical failure (no start, no or blank result, oversized text, a refused dispatch) the presiding agent assesses the cause under `recovery.bounded`: a credible correction within its own authority and scope (a mis-invocation, for example) is made and the dispatch retried once; a mysterious cause, a failed retry or anything beyond its authority stops and asks the owner to choose retry or review in context. No partial result is ever used as a review result; no model substitution; a failed attempt does not count against the one-reviewer-per-target-and-baseline guard. With a flagged result the helper inserts, after the result and its validation report, the one decision the presiding agent records before relying on the drafts: usable, admitting them with the format problems as limitations; or unusable, with the reason; neither permits a retry, a follow-up or a model substitution. The decision and its reason go in the review entry's first section, so the text travels with the result and reaches the presiding agent only when the decision has to be made. The containment limits (configured read-only access plus the repository post-check, not a sandbox; extensions run with the process's permissions; the post-check cannot see pushes or writes outside the repository; missing external evidence is a reported limitation and no reason to widen tools) are recorded in the review entry with the result.

**Kit source:**
`conversion/frame/distillation.md` G45 (R307, R309, R310, R311–R313 (the usable-or-unusable decision, re-targeted in pass 4b from the plan review, which 4b had drafted inside `change.write` and 4c re-pointed to `review.planning`), R314, R1751b, R1759, R1761, R1844, R1845, R1851, R1852, R1853, R1854, R1855, R1856, R1857, R1859, R1860, R1866, R1867); `conversion/frame/catalogue-additions.md` `command:reviewer-dispatch`. Pass 5b: the batch rule cites schema §3 (AU9); the packet names the calling steps' criteria, references, coverage and rigor as structured fields, from `framework.md`'s `review.worker` (Notes and `read-product`'s Blocked if) and schema §3's step fields (AU2); the failure handling by mode is the owner's decision of 2026-10-26 on Q1 (AU1; R1845, R1856, narrowed: the kit's external route is M7). Built by change `change-write-and-planning-review` (roadmap `action-framework`, item C4) as `openspec-kit2/bin/reviewer-dispatch.mjs <name>`, with its library in `openspec-kit2/bin/lib/`, which removed the "Not built yet" paragraph; `review.planning` uses it, and `review.delivery` from change `change-execute-and-delivery-review` (roadmap item C5, design D8), which reads the drafted entry's action and gives that action's review steps, and for a delivery the delivery commit and the diff from the baseline at it. It decides isolation from the drafted first line and the change ledger and prints `in context: run the six review steps here` when the rule does not isolate, or refuses `isolation-undecidable`. It keeps one open dispatch per change and baseline in `dispatch.json` under the change's request root (`reviewer-exists`). It starts the reviewer with `osgk session start --profile reviewer` under Paseo's provider `pi-reviewer`, waits by reading Paseo (`review-stalled` after five minutes without log growth past the first 600 seconds, `review-timeout` at sixty minutes, ten minutes a call with a `--poll` command to continue), saves the whole text log's result between the markers to `result.md` beside `dispatch.json` before anything else, then runs the post-check, flags the guarded paths and closes the session. The post-check compares HEAD, every ref, the index, `git status --porcelain`, `git worktree list` and `git config --local --list` with the snapshot taken before the start; K's residue allowlist is empty, because a reviewer writes nothing, so any difference makes the result inadmissible. A tool call that names a path the test guard refuses (`~/.config/`, `~/.cache/paseo-windows/`) is flagged with the result. The containment limit is printed with every result (C4 design D6).

## rule · Rule

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** `osgk rule <id>…` prints the Statement of each rule or preamble topic named, in full. The agent calls it when it no longer has a rule's full text that a step cites, for example after the conversation was compacted, before that step; a card lists the rules the session was given in full earlier with this call (schema §8b).

**What it prints.** For each id, the rule's or topic's title, id and Statement, as the catalogue holds them. For an id that names an action, it prints that action's card as the catalogue holds it, so that a return's "enter the action: `./osgk rule <action>`" can be followed. It refuses an id that names no rule, topic or action. It writes nothing, and records nothing about what the session was given. Output piped to another program or sent to a file is refused, `output-cut (retry-safe)`, and nothing is printed, as for an action command (schema §8b).

**Effects:**
None.

**Kit source:**
Change `weight-design-catalogue` (roadmap `action-framework`, item W1), design D3: each rule's full text reaches a session once, and a rule can be printed again on demand (schema §8b).

Built by change `lighter-design-tooling` (item W2) as `openspec-kit2/bin/rule.mjs`, and reached as `osgk rule` through the entry point of change `v2-session-and-test-environment` (item C3a), which removed the "Not built yet" paragraph. Change `card-delivery-design` (item W3, design D3) added the refusal of a cut call. Change `change-execute-and-delivery-review` (item C5, task 11.7 (c), the owner's approval at Plan Review round 10) added the printing of an action's card for an action id.

## sequence-status · Sequence status

**Kind:**
helper

**Status:**
draft

**Definition:**
Called from a step. One command that shows each sequence's items with their latest derived status and the change behind each one, for `sequence.item-status`: it reads the sequence entry on the `ideas` branch and the origin and completion entries of the active changes, read from their branches through `active-changes`, and of the archived changes, read from the default branch's archive, and needs no agent judgment. An item whose text starts `As in version N, item M`, followed by `.`, `;` or the line's end, takes its fields from item M of sequence version N, followed through each such line, and a field written beside that line replaces the inherited one (change `fewer-mechanical-steps`, design decision 7). The owner's condition for deriving item status instead of writing it.

**Effects:**
Read-only; none.

**Kit source:**
`conversion/planning/catalogue-additions.md` `command:sequence-status`; `conversion/planning/distillation.md` G88 (R1201). Item P (owner, 2026-11-17, placement decision, condition 1; change `adopt-placement-decision`, design D2): the active changes are read from their branches through helper `active-changes`. It also carries RM's candidate H7, "Strategy reader": a v2 sequence is an entry on the `ideas` branch, read here, and no step reads a roadmap file at the remote default (decision J32: renamed; change `weight-design-catalogue`, design D6; `catalogue-map.md`). Built by change `build-ledger-layer` (roadmap `action-framework`, item C2) as `openspec-kit2/bin/sequence-status.mjs`, which removed the "Not built yet" paragraph (owner, 2026-11-18, Plan Review round 6, Q6-1).

## session · Session interface

**Kind:**
helper

**Status:**
draft

**Definition:**
**Nothing in this list is unbuilt now:** `--from-follow-up` and the profile `reviewer` are both built. A session with the profile `reviewer` starts only through `reviewer-dispatch`. `branch` returns `cannot-branch` wherever the adapter cannot copy a session's conversation, which is so for every adapter built so far.

**What it is.** `osgk session` is the one way the kit starts, reaches, reads and closes agent sessions. It has eight operations: `start`, `branch`, `send`, `return`, `wait`, `read`, `find` and `close`. A session's label is read and written by command `session-label`. Route commands, delegate steps and the agent run it. Everything that depends on the harness is behind it, in an adapter. No operation, option or result names a harness.

**No list of sessions.** The interface keeps no list or index of sessions. A target's sessions are found from the target's commits. What a session is (its label, its profile and the session that started it) is stored with the session itself. The overview that `find` gives with no target is put together at each call, and is stored nowhere.

**A session's reference.** Each session has one reference, a text that the adapter issues and that only the adapter interprets. `start` and `branch` issue it for a session they start. A session that the owner started gets its reference at its first label write. Every other operation takes a reference. The record header's `session` field holds it, and so does a trailer of each commit the session makes (schema §7).

**A session's state.** `running`: the session is in a turn. `idle`: it is open and waiting. `closed`: it was stopped and marked closed, and its files are kept. `missing`: the adapter cannot find it.

**`start`.** `osgk session start` starts one session and delivers its packet. It takes:

- the profile (`planner`, `executor`, `worker`, `reviewer` or another profile of the catalogue);
- the target and the action, for governed work, which become the session's label; or a short title, for a session that is not governed, which gets no label;
- the model and reasoning pair, with where it comes from: the plan, an agreed orchestration, the owner's words or the profile's role. `model-roles` resolves and checks it;
- the approval: the owner's words, once, with the owner's turn checked (`owner.authority`, "An owner stop is a turn"), or the owner act that covers the launch (`sessions.launches`, "Who approves which launch");
- the place, only when it is not the one that the session's profile and target give (`sessions.launches`, "Where a session runs");
- the task text, for a session outside a route, with who wrote it;
- `--from-follow-up <id>`, in place of the target, the action and the task (`sessions.from-a-follow-up`);
- `--replaces <reference>`, for a session that the new one replaces;
- `--fresh-for <entry>`, when a route starts a fresh planner session for an approved effectively new correction: the ledger entry it is fresh for is stored with the session, so that a later route reads its Context as `same`;
- `--unit <name>`, when a plan or an agreed orchestration runs several units of one action at once;
- the reason, when the start resets a session context (`sessions.context`, "Record a reset"). It is stored with the session;
- `--wait`, to wait for the result in the same call, and `--ceiling <minutes>`, the longest the session may run.

**What `start` checks first.** It checks the whole call before it does anything. A refusal starts nothing, and lists every problem with its fix and a corrected call that passes the same checks; when no such call can be built, it gives none. It refuses:

- an option or a target name that is unknown or badly formed;
- a pair that is unavailable, which is never substituted;
- a launch that no approval covers under the project's setting;
- a caller whose own label names a different change from the one named;
- a session that would overlap: an open session already has the same target, action and profile, and the call names no unit of its own. The refusal names the session it found. For the profile `planner` the action is not compared, because a target has one planner session. The check looks among the target's sessions as `find` lists them;
- a place that does not exist, that is not a registered worktree or checkout of the expected repository, or that matches more than one;
- for a session with no target, a folder that has no workspace of its own in the harness: the command never makes one, because the harness would otherwise put the session in the caller's workspace;
- a caller whose own reference cannot be read, because the new session records it as the session that started it;
- a host with too little free memory for one more session. It measures memory only, and sets no limit on the number of sessions.

It derives the repository, the branch, the commit and the default branch from Git, for the target named in the call and wherever the caller sits. The caller never supplies them, and the command guesses no value that it cannot prove. When `origin/HEAD` is not set locally and the remote advertises its default branch, the command records it (`git remote set-head origin --auto`) and uses it.

**What `start` does.** In this order, it:

1. issues the reference;
2. creates the session in the place, with its profile's tools (a reviewer's are read-only): for a target, in the target's workspace, which two starts at once find or make only once, except that a change's session placed in the primary checkout (the completion worker) joins the workspace that holds the change's open planner session when that workspace is on the primary checkout and in its project; with no target, in the calling session's own workspace when it is in the folder's project and on the folder, else in the folder's existing workspace that is not titled for a target;
3. stores the label by `session-label`'s rules, through its adapter (`session-label` acts only on the calling session), and the profile and the starting session's reference with it;
4. names it by `session-label`'s rules ("The session's name"), through its adapter;
5. checks that the session exists in the intended place;
6. delivers the packet.

If the check of the place fails, it closes the session, delivers nothing and reports the mismatch. The new session runs on its own and outlives the session that started it. When `--replaces` is given, the replaced session is closed once the new one has started, under the conditions of `close`, with the start's owner words as the reason when the start has them.

**The packet.** `start`, `branch`, `send` and `return` compose the packet from structured fields. The caller writes none of it, except a task text. It holds:

- the target and the action to enter;
- the repository, the branch and the commit;
- the approval: the owner's words, or the owner act that covers the launch (`covered by: <act>`);
- the pair and where it came from;
- the reference of the session that sent it;
- for a session outside a route, the task text, marked as the owner's or the agent's.

It restates no scope, tasks, procedure or plan content. The identity of the handoff is derived from the action, the target, the branch and the commit, never from the caller's text.

**What `start` returns.** One of:

- `started`, with the reference, the name, the place and the pair. With `--wait`, it also gives the result, as `wait` returns it.
- `refused`, with every problem.
- `uncertain`, when a start may have happened. It gives the reference it issued, so that `read` can settle whether the session exists.

Whenever nothing started, it also returns the packet as text that the owner can use to start the session by hand. Its last line repeats the result: `result: started`, `result: refused, session not started`, or `result: uncertain, settle it with osgk session read <reference>`.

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

**`return`.** `osgk session return` sends one packet back up: to the target's planner session, or to the session that started the caller. `send` is the only other operation that sends to a session that already exists, and it goes the other way. With a target, it goes to that target's planner session. With no target, it goes to the session that started the caller; this is for a session outside the actions. The packet names the route's commit, which holds the result. It finds the session from the target's commits, wherever that session works, and not from the caller's directory. It sends once and waits for no reply. It returns one of:

- `delivered`: the session received the packet.
- `queued`: the session is in a turn. The packet is delivered when that turn ends, with no message from the owner.
- `started-fresh`: no planner session was open, so it started a fresh one with the packet, as `start` does, with the planner's role. The caller names the action that the fresh session enters, with `--action`.
- `left-in-records`, with the reason: the packet cannot be delivered into an open session, more than one session claims the target, no planner session is open and the call names no action for a fresh one, or the harness cannot hold a packet for the end of a turn. Nothing was sent, and the result waits in the records.
- `reopened`: no planner session was open, and the target's newest closed planner session was brought back: the packet was delivered to it, it is running or idle again, and its `closing` mark is removed. When the target's Context reads `fresh`, or the reopen fails, `return` starts a fresh one instead (`started-fresh`, with the failure as its reason).
- `self`: the caller is itself the session the return would go to. Nothing was sent.

**`wait`.** `osgk session wait` waits for a session's turn to end. It takes one or more references. Each call waits at most ten minutes. For each session it returns one of:

- `finished`, with the session's last reply;
- `running`;
- `stalled`: the session's record has not grown for five minutes;
- `failed`: the session ended in an error, is missing, or was still running at its ceiling. At the ceiling, `wait` stops the session.

It sends the session nothing. A call that was interrupted is run again, and continues the same wait.

**When a started session's turn ends.** A session that `start` or `branch` started, other than a planner session, tells the session that started it when a turn that a packet started ends without a `return`. The interface sends one notice for that turn: the session's name and reference, how the turn ended, and its last reply. It sends none while the session that started it is waiting for it with `wait`, none while the session is being closed, and none for a turn that the owner started in that session. When the session that started it is closed or missing, the notice goes to the target's planner session; a session with no target then tells nobody. The notice is delivered as `return` delivers a packet: at once to an `idle` session, and at the end of its turn to one that is in a turn. A session whose process ends before its turn does sends nothing.

**`read`.** `osgk session read` reads one session without changing it. With no reference it reads the calling session. It takes a reference, or none. It returns the state, the label, the profile, the name, the place, the session that started it, the pair and, when the turn has ended, the last reply. It also returns where the session's own record is, so that the caller can see what the session actually did. It prints the contract first and the fields last, so that the end of its output holds the fields.

**`find`.** `osgk session find` lists a target's sessions. It takes a target. It reads the session trailers of the target's commits, and asks the adapter for each session's state and label as they are now. It returns each session with its profile, the actions and commits it made, its state and its label. It names the target's planner session: the open session whose label names the target and whose profile is `planner`. When there is none, or more than one, it says so. A session that has committed nothing yet is listed only when the adapter can list sessions by their stored label. When it cannot, only the session that started it knows it. `find` reads the session trailer of every commit on the target's branch and the `ideas` branch for the target, and returns each session once with its last commit.

**`find` with no target: the overview.** With no target, `find` returns one entry for each idea and each change that is underway in the repository. An entry gives:

- the repository;
- the target's name, and whether it is an idea or a change;
- its status: the action that the target has reached, which is the one that its last recorded route leads to;
- its planner session: the name, the state and the last reply, with the reference that opens it. When no planner session is open, the entry says so.

Each part has one source. The repository comes from Git. The targets that are underway, their kinds and their status come from the records, and the changes underway are read from their branches through `active-changes`: a change counts from the commit that creates it until it is archived, or, when it is withdrawn, until `branch-cleanup` has moved its tip to `archive/change/<name>` on the owner's release (`active-changes`), and an idea from its first action until it is closed, left at its intent or carried on as its one change. The planner session is the one that `find` names for that target, from the commits and the session's own label. Its name, state and last reply are what `read` returns. The overview adds no operation and stores nothing. With a target, `find` lists the sessions under that entry, as above.

**`close`.** `osgk session close` stops a session and marks it closed: its state becomes `closed`, and its name gains `closed · ` at the front. It never deletes a session's files. It takes a reference. With none, it closes the calling session once its turn ends. It closes a session only when one of these is true:

- the caller started it, and it has finished (`sessions.route-kinds`, "When a session has finished"), or the wait for it ended badly or was given up (`sessions.waiting`, "When a short wait ends badly");
- it is a finished worker's or executor's session of the caller's own target, named by that target's commits;
- it is a planner session, and the owner's word names it, given first or as a yes to a question that names it (`sessions.planner-session`, "Taking over or replacing"; `sessions.cleanup`, "The target's own planner session");
- the owner answered a cleanup list that names it (`sessions.cleanup`).

For the last two the call passes the owner's words with `--owner-words`, as the record, and the call checks the owner's turn (`owner.authority`, "An owner stop is a turn").

It does not close a `running` session, with two exceptions: a route's command that stops a live execution (`execution-stop`), and a caller that closes a session it started for a delegate step, when the wait for it ended badly or was given up. It returns `closed`, `already-closed`, `left` with the reason, or `refused`.

**The checks that are kept.** `start` collects every problem in the request before any effect and refuses with all of them; it needs exactly one registered worktree on the target's branch at the packet's checkpoint, and a known default branch; it finds the harness's launcher only where the owner set it or on `PATH`; it builds the packet from the request's fields only; and it tries a launch at most twice. Every refused result carries the packet for the owner. `return` delivers only to the planner session of the same repository. `close` waits until the session is idle, then stops it and keeps its files.

**`--from-follow-up`.** With `--from-follow-up <id>`, `start` reads the follow-up (committed, and open: an `unconfirmed` one is refused until the owner's words point it) and takes from it the target. The entry action is `--action <action id>` (`routing.entry-action`); for a follow-up for a new idea it is `idea.intent` unless named, and `--slug <slug>` names the new idea. `--target`, `--task-file`, `--task-by`, `--title` and `--direction` are not given with it. An action that is not built is refused and nothing starts. The call starts a planner session labelled for that target, in the project's primary checkout (`sessions.launches`, "Where a session runs"), and the launch rests on the owner act the caller passes (`--approval` or `--covered-by`); when the caller passes neither, the call passes `--covered-by "follow-up <id> taken now"`, the owner's "now" being the act. The packet carries the follow-up: its id, its summary, the owner's words and its analysis note. If the destination already has a planner session, open or closed, the call starts nothing and returns `exists` with that session's name. `branch` takes the option the same way.

**Effects:**
`start` starts one session, and closes the session it replaces. `branch` starts one session from a copy of another's conversation, and closes the session it replaces. `send` sends one message to a session that the caller started. `return` sends one packet, at once or at the end of the receiver's turn, or starts one fresh planner session. A started session whose turn ends without a return sends one notice to the session that started it. `close` stops one session and marks it closed. `wait` stops a session that is still running at its ceiling, and is otherwise read-only. `read` and `find` are read-only. `start` and `branch` may record the remote's default branch locally when `origin/HEAD` is not set. No operation otherwise writes to the repository, commits, pushes or deletes a session's files.

**Kit source:**
Owner, 2026-11-15 and 2026-11-16 (roadmap item A6b, "A harness-neutral session interface": start a session with its profile, model and label; send a return; wait for or read a result; find a target's sessions; read or write the label; and close; "No stored session index"; "Nothing in the design depends on Paseo"); the change's confirmed meaning (outcome part 6, and decision 1 for `label`: the label is stored with the session and shown as its name in the harness's own session list). `label` settles A6a's held items H-A6b-2 and H-A6b-7, and returns the label it replaces as H-A4b-4 asks (`history/adopted-drafts/routing.mapping.md`). Baseline it replaces at cutover: `.openspec-kit/bin/session-handoff.mjs` and `.openspec-kit/lib/session-handoff/` (`start`, `close-source`, `mark-planner`, `return`, `review-poll`, with the Paseo CLI behind them); `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch`, `#Bounded launch recovery`, `#Host memory admission`, `#Return to the planner`, `#Work sessions`; `openspec/specs/governed-work/spec.md` (the helper validates the whole call before any effect; it derives only values it can prove; only `close-source` and `return` address sessions the helper did not start; session titles are helper-built). The lookup from commits and the stored parent link rest on the runtime's B3 spike (`openspec/changes/archive/2026-10-28-runtime-git-pi-spike/report.md`); the session trailer is held item H-S2 of the mapping. The improvement packets `improvements/features/title-close-and-resume-job-workers/` (K1: the profile in the name; K2: `--replaces`) and `improvements/bugs/kit-work-return-across-worktrees/` (`self`; a return found from commits, across worktrees) are inputs. `branch` and `send` were added by F1 for the session context (owner, 2026-11-16, at the early read; design D5, "Owner corrections at the early read", C2, item 10), the overlap check of `start` carries the owner's wish for a safeguard against overlapping sessions (A8), and the third condition of `close` carries the owner's answer that another session is closed only with explicit approval (A10). Two additions by F2: the recovery of an unset `origin/HEAD` (drift row SD8, its third sentence; `openspec/specs/governed-work/spec.md`, scenario "origin/HEAD is unset"; audit item SA-7), and the close of a session whose wait ended badly or was given up (drift row SD7, its last sentence; audit item SA-8). Three additions by F3 for the owner's answers after the audit (owner, 2026-11-16; change `design-planner-session-and-launches`, `plan-review.md`, "Execute escalation: SA-4 not fixed (design D8)"; design D5, "Owner's answers after the audit"). "`find` with no target: the overview" is the third point of the owner's condition ("ideally i just see a list of the ideas/changes underway, with its current satus, and the agent's attus/latest state"; "organized by REPO - > TARGET -> Planner session + drillthrough to other sessions"): it is composed from what `find` and `read` already return, so there is still no stored session index. The paragraph on `<target>` in `label` is the first point of that condition. The call's values are derived for the target and not from the caller's directory, because a change's planner session works from the primary checkout (N2). The owner also settled which adapter the owner's installation uses, and with it what the roadmap's sentence quoted above now means: no rule and no command text depends on a harness (mapping, departure D7). How each operation maps to each adapter, and what a Claude Code adapter would need: `docs/harness-adapters.md`. The operation `label`, with the session's name it wrote, moved to command `session-label` (item P, taking conversion item 44 (e); change `adopt-placement-decision`, design D7), so the label command has one name. The exception in step 2, the completion worker's join of its planner's workspace, was added by change `non-github-local-integration` (roadmap item K2), task 3.6 (owner, 2026-11-27: the third workspace is a defect), and limited to a workspace on the primary checkout and in its project by task 3.6a (owner, 2026-11-27, "Ok approve"; `plan-review.md`, "The owner's answers on the 3.6 review").

`read`, and `find` with a target, were built by change `v2-session-and-test-environment` (roadmap `action-framework`, item C3a) as `openspec-kit2/bin/session.mjs`; the other operations and the overview by change `session-interface-paseo-adapter` (item Sa). That change also added `queued` to `return`, and the notice of "When a started session's turn ends" (owner, 2026-11-19, on the failure survey of today's helper: the change's `failure-catalogue.md`, rows F1 and F2; its `confirmed-meaning.md`). `--from-follow-up` is roadmap item R2a's. The reviewer's session was built by change `change-write-and-planning-review` (roadmap item C4, design D6): `start --profile reviewer` runs under Paseo's provider `pi-reviewer`, which loads none of K's extensions, so the session has no shell and no label store; the packet is its first prompt and no request is written for it; the profile, target and starting session are kept in Paseo's label copy and the dispatch's `dispatch.json`, and `read` reports a reviewer from them and says so. `verify` accepts `pi-reviewer` for the reviewer profile only, and `start` refuses `reviewer-provider-missing` when `paseo provider ls --json` does not list it as available. Under Paseo, `start` forwards one variable from the caller to the session it starts: when `OSGK_OPENSPEC_CLI` is set, `paseo run` gets `--env OSGK_OPENSPEC_CLI=<value>`, because Paseo's daemon starts sessions with its own environment, whose `openspec` need not be K's pinned version. It forwards nothing else, so a test session keeps its clean environment (C4 design D3, Execute escalation 1).

## session-label · Session label

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is.** `osgk session-label` shows the session's label; `set` writes it and `clear` removes it. The label is a block of `key: value` lines: `mode`, then by mode `target` and `action` (GOVERNED), `scope` (DIRECT) or `operation` (OPERATE). A GOVERNED label may also carry `direction`: the words of the owner's direction that entered the action, or `route <commit>` or `follow-up <id>`. It is recorded for review and `admission` does not verify it. A session with no label is READ-ONLY, so READ-ONLY is never written.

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

**Who writes it.** An action command writes the GOVERNED label when admission passes, and rewrites `action` at each later admission; for an unlabelled session outside the target's workspace, under an adapter that hands off, it writes none and hands the work off instead (command `session-launch`, "The hand-off"). `osgk session start` writes the label of a session that it starts for governed work, and that session's own admission confirms it. For DIRECT and OPERATE the agent runs `set` after the owner's yes, and again after the owner's yes to any switch. `clear` returns the session to READ-ONLY. The command checks only the shape of the label; it interprets no intent and grants nothing.

**Where it is kept.** The label belongs to the session, not to the repository, and is never committed. It is stored with the session, and is read and written only through `osgk`: this command for the calling session, and `session start` for the session it starts, by this command's rules.

**The session's name.** Each write also sets the session's name in the harness's own list of sessions:

```
<profile> · <action> · <target>
DIRECT · <scope>
OPERATE · <operation>
```

`<target>` is the target as the label has it, with its kind: `idea <slug>` or `change <name>`. The name starts with the profile and the action, because a harness's list cuts a long name short, and the sessions of one target differ only in these two. The target comes last, so that a name still says by itself what the session is for, as `planner · idea.research · idea export-formats` and `planner · review.planning · change add-export` do. The name is written again at every label write: it is set when an idea's first action starts, it changes with each action, and it follows the session when its idea becomes a change.

A session with no label keeps the name the harness gave it, or the title it was started with. The name is built only from the label, the profile and the title. It carries no approval words and no note. The name is where the owner sees what a session is working on.

**What a write prints.** `set` prints the label it replaces, or "no label", and then the label as it is now. `clear` prints the label it replaces. Take the label only from that output or from `osgk session-label show`, never from an earlier message.

**Effects:**
Writes or removes the session's label, and sets the session's name in the harness's own list. No repository write and no commit.

**Kit source:**
Owner, 2026-11-15 (confirmed meaning, outcome 6: "one session label written by an `osgk` command"). It takes the place of `./osgk governance.confirm-frame` and the frame's fields at cutover (`.openspec-kit/templates/agents-block.md#GOVERNED frame`, `#Submission`); the frame's provenance field is not carried (mapping, departure D3). "The session's name" and the storage with the session come from the operation `label` of command `session`, which moved here, and the fallback to a label file in the checkout is removed: item P, taking conversion item 44 (e) (change `adopt-placement-decision`, design D7).

Built by change `v2-session-and-test-environment` (roadmap `action-framework`, item C3a) as `openspec-kit2/bin/session-label.mjs`, which removed the "Not built yet" paragraph. How the label is stored in each harness's session: `docs/harness-adapters.md`.

## session-launch · Session launch

**Kind:**
route

**Status:**
draft

**Definition:**
**Built by roadmap item Sb** inside each action's route command (`osgk <action> --route <name>`, which takes `--approval` for an owner's yes and `--reset fresh --reason`): it settles the kind and the Context before the commit, under the target lock, writes the `Osgk-Context` line, and calls `osgk session` after the commit. A branch of a session is not built: a reset is to a fresh session only.

**What it is for.** Run by the route command of every `next` and `re-route` route; also the manual fallback. Before the route's commit, it settles the route's kind from the target action's Profile and Context (`sessions.route-kinds`): continue here, hand the work to another session, or return to the target's planner session. It also settles which session receives the work (`sessions.context`): the session that already holds it, which is the default; a branch of that session; or a fresh one.

**How it settles and launches.** It settles a reset itself where the records and the sessions show the reason, takes one that the session taking the route names with its reason, and writes a reset as one line in the route's commit. It shows the target action's own considerations with the route (schema §6a). After the route's commit, where a session is started or reached, it calls `osgk session` (command `session`): `send` for a session that already holds the work; `start` for a fresh session and `branch` for a branch, in the place that `sessions.launches` gives for it ("Where a session runs"); `return` for the target's planner session, which starts a fresh planner session when none is open. The command composes the packet from structured fields: the approval the transition rests on (the owner's words, or the owner act that covers the launch), the target action and its target, the branch and checkpoint. The smallest transfer that gives the receiving session the exact governed state it needs is the route's commit plus this packet. The packet routes the session and restates no scope, tasks, procedure or plan content; the receiver reads the repository and takes its authority from its own action and records. One command from the worktree derives repository, branch, change and checkpoint; the caller never supplies them. A covered launch starts without asking, for lifecycle and reviewer launches alike; when an escalation asks, the question is part of the transition. The recorded approval covers that one handoff only. The receiver's command runs its own admission and placement checks; a mismatch means the approval does not apply. Nothing is sent to an existing session except through `send` and `return`; no session is started, reached or closed around `osgk session`.

**The kinds, by target action.** The kind follows from the target action and the session that takes the route:

| The target action | Kind |
|---|---|
| Profile `planner`, Context `same`, and this session is the target's planner session | continue here |
| Profile `planner`, Context `same`, and this session is a planner session while the target has none open | continue here; this session becomes the target's planner session |
| Profile `planner`, Context `same`, taken from any other session | return to the target's planner session |
| Any other Profile, such as `executor`, `worker` or `reviewer`; or Context `fresh` or `fork` | hand the work to another session |
| No target action: the route ends in an outcome, or goes to the routing layer | continue here |

A reset of a planner action's context (`sessions.context`) overrides the table. The route is then of the third kind, whatever the table gives: the target action runs in the target's planner session, which is now a new one (`sessions.route-kinds`, "A new planner session"). A new planner session needs the owner's yes that names the older one. When no earlier yes named it, the command asks for it, as part of the transition.

**Effects:**
Continues in this session; or hands the work to the target action's session, which it resumes, branches or starts fresh, and delivers the packet; or delivers the packet to the target's planner session, starting a fresh planner session when none is open and leaving the result in the records when the packet cannot be delivered now. A declined or unavailable launch returns the same packet as a copyable manual handoff. A verified shared-local or same-session transfer verifies the exact local checkpoint and never pushes merely for a handoff, and a handoff never publishes because another agent is taking over.

**Kit source:**
`conversion/frame/distillation.md` G46 (R9a, R10b, R105, R229, R230, R238a, R240d, R243, R246, R249, R252, R272, R273, R408, R620a, R621, R626, R629, R1858, R1914, R2236, R2237, R2240, R2241, R2243, R2256, R2265, R2266, R2282); `conversion/frame/catalogue-additions.md` `command:session-launch`; the launch confirmation setting is assumption A1. Redefined by roadmap item A6b (`history/adopted-drafts/sessions.md`: `sessions.route-kinds` and command `session`): the id is kept, and the command now settles each route's kind and starts or reaches sessions through `osgk session`; the clause tables are in `history/adopted-drafts/sessions.mapping.md` (H-S4, H-S5).

## target-creation-check · Target creation check

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** Run by `change.propose`'s write step (`write-meaning`) before the change's branch, worktree and folder are created, and by the routing layer for a new target. At `write-meaning` it runs only on a first run, and it treats the change's own branch, as `write-meaning` defines it (the branch whose change ledger's origin entry names the idea, or the empty branch left by an interrupted first run), as reuse, not a collision. It does not run on re-entry, which is work on an existing target. Before the first effect that creates a new target, one bounded read-only observation of the default branch, every accessible live branch head and every open unmerged pull request head (drafts and necessary forks included), pagination exhausted and content reads pinned to immutable ids, plus the active and archive marker paths for the same kind and identity.

**What it returns.** Returns `clear`, `collision`, `changed` or `incomplete` with its coverage limits; only `clear` is eligible, and inaccessible sources, truncation, rate limits or uncertain identity stop creation with a diagnostic. The observation is bound to repository, identity, default, branch and PR membership and object ids; an earlier observation is reused only after its mutable dependencies are rechecked, and a timestamp is not freshness. Code search and already-fetched refs alone never clear remote duplicates. A negative result shows only no demonstrated duplicate within the evidenced coverage; it is not authority or a reservation.

**Effects:**
Read-only; the scanner polls nothing and moves no refs.

**Kit source:**
`conversion/frame/distillation.md` G47 (R409, R453, R454, R456, R457b, R461, R462, R2227, R2228, R2229, R2231, R2232, R2233); `conversion/frame/catalogue-additions.md` `command:target-creation-check`. Built by change `planning-action-commands` (roadmap `action-framework`, item C3b) as `openspec-kit2/bin/target-creation-check.mjs`, which removed the "Not built yet" paragraph. It reads what Git can see: the default branch, the local and remote-tracking branches, the registered worktrees and the marker paths. It does not read open pull requests, and its coverage line says so (the change's `design-gaps.md`).

## worktree · Worktree

**Kind:**
helper

**Status:**
draft

**Definition:**
**When it runs.** Run at `change.propose`'s `write-meaning`, once the meaning is approved, by the action command of `change.execute` at entry, and by every command before a change-relative mutation. Before any change-relative mutation it verifies from Git that the command itself runs in the one registered non-primary worktree for the canonical `change/<change-name>` branch at the required checkpoint, and refuses the primary checkout and any missing, wrong, duplicate, detached or ambiguous placement; ordinary authorized dirt is neutral to placement.

**What it checks and does.** It checks where the write lands, not where the session that runs the command was started: the target's planner session works from the primary checkout for the change's whole life, and runs each change-relative command inside the worktree (`sessions.planner-session`). At `change.propose`'s `write-meaning` it creates or reuses the change's branch and worktree, once: reuse exactly one matching worktree; an absent branch is created with branch-off from the qualified default at the commit `change.propose`'s command observed; an existing unoccupied branch that is this change's own (`write-meaning`) is checked out with its exact history and a disclosed comparison limitation; an occupied foreign checkout is never attached, duplicated, deleted or recreated. At execution entry it verifies that the branch and worktree exist and reuses them; a missing branch or worktree is a blocker there, not a create. One branch per change, reused across sessions and corrections; no second branch or nested worktree. Transfer precedes mutation for a session outside the change's worktree: the helper reuses the worktree (or, at `write-meaning`, creates it), verifies path, branch and checkpoint, and stops; it starts no session and moves none (that is `session-launch`, through `osgk session`), and where no session can be started it returns one complete copyable continuation. The destination verifies its own placement. Immediately before a runnable handoff the recipient's exact local access is verified read-only (the qualified repository, a registered accessible worktree on the named branch, the exact checkpoint present), requalifying and reporting the actual checkpoint if state moved and refusing while an active Git operation, divergence or occupancy conflict makes access unreliable. When automation is unavailable or one attempt stays unresolved after read-only reconciliation, it returns one exact manual command for one owner-run attempt after a fresh precheck, never fabricated. Git and OpenSpec are the live sources of operational state, rediscovered at entry, resumption, handoff, completion and cleanup; later actions rediscover the live branch, tip, worktree, cleanliness and OpenSpec state rather than reading a copied label, and handoffs carry only refreshed facts. No registry or disposition machine. A caller outside the governed actions may name another branch prefix for a branch of its own (`<prefix>/<name>`); the actions never do, and `change/` stays the default.

**The change folder and its first records.** At `create`, once the bootstrap preflight passes, it makes the change folder with `openspec new change <name>` (writing `skip_specs: true` into its `.openspec.yaml` with `--spec-impact none`). With `--idea`, `--item` and `--approval` it then drafts, through `record-header`, the change ledger's origin entry (its `item`, its `planning-only` from `--planning-only`, its authority from the owner's words, and the `## Idea` and `## Roadmap item` the records give) and, in the primary checkout, the idea's `became` disposition with `target: change <name>`; the agent writes their other sections. What exists is reused and only what is missing is made. Without `--approval` it drafts no record and prints the two `record-header` calls (change `fewer-mechanical-steps`, design decision 4).

**Effects:**
At `change.propose`'s `write-meaning`, creates or reuses the change's one branch and worktree, makes its change folder, and drafts its origin entry and the idea's `became` disposition. At execution entry, verifies and reuses them, and blocks when either is missing. Otherwise refuses a wrong placement before any change-relative mutation.

**Kit source:**
`conversion/frame/distillation.md` G48 (R87, R179a, R190, R196, R197, R198, R201, R204, R210, R211, R214, R215, R406, R466b, R467, R470, R471, R472, R474, R628, R1910, R1912, R1913, R2095, R2096, R2097, R2133, R2134, R2135, R2139, R2140, R2141, R2142, R2143, R2145, R2149, R2219, R2249, R2250, R2252); `conversion/frame/catalogue-additions.md` `command:worktree`. Item P (owner, 2026-11-17, placement decision, option 3; change `adopt-placement-decision`, design D1): the branch and worktree are created at `change.propose`'s `write-meaning` instead of at execution entry, which now verifies and reuses them. Built by change `planning-action-commands` (roadmap `action-framework`, item C3b) as `openspec-kit2/bin/worktree.mjs`, which removed the "Not built yet" paragraph. It makes the worktree with plain Git under `.osgk-worktrees/` in the project and makes no harness workspace; roadmap item S decides the final place (the change's `design-gaps.md`). Change `change-write-and-planning-review` (roadmap item C4, design D3) made `create` run the bootstrap `openspec-preflight` before it prints `openspec new change <name>`, and print no such line when the preflight fails (gap G7). What K's helper does not do: it verifies placement and creates or reuses the branch and worktree, but the handoff checks of the recipient's access and the manual-command fallback above are not built; `change.write` and `review.planning` refuse `wrong-checkout` themselves.

# Profiles

## planner · Planner

**Status:**
draft

**Model:**
From the kit's planner role through `model-roles`: default `claude-bridge/claude-opus-5-5` thinking low; first-line the same model thinking medium; extraordinary tier absent, so the owner names the pair at escalation.

**Definition:**
Runs the action in the owner's planning session: talks with the owner, makes the action's decisions and writes its records. Which actions render for the planner is each action's Profile. The planner may run the OpenSpec CLI read-only (list, show, status) and nothing that writes; writes go through the actions' steps and routes. The role also supplies the delivery review's isolated reviewer (`stage-1-change-review`), which the `reviewer` profile reads through `model-roles`.

**Kit source:**
`conversion/planning/distillation.md` G82 (R1151). First Definition sentence: `framework.md`. The Model field and the sentences on the reviewer role and on which actions render for the planner: `conversion/frame/distillation.md` G58 (R325), merged from the frame's addendum, now retired (PA14 catalogue merge, remediation R2+R4 part 2); G82 names no Model, so the frame's value fills it.

## worker · Worker

**Status:**
draft

**Model:**
From the kit's worker role through `model-roles`: default `claude-bridge/claude-sonnet-5-5` thinking medium; first-line `claude-bridge/claude-opus-5-5` thinking low; extraordinary resolves to the planner role's same tier. For `execute.worker`, the pair is the one the owner's words or an agreed orchestration name, otherwise the `worker` role's default through `model-roles`; the plan names no level.

**Definition:**
Does work that another action hands on, such as a research question: in a fresh session on one packet, or in the session that hands the work on (`work.handed-on`). It returns its result to the action that handed the work on. In a session of its own it never talks with the owner. `execute.worker` and `research.execute` render for it; `change.execute`, which the kit's role covered, has the `executor` profile; `change.complete`'s acceptance is the planner's and its work after the owner's yes is the worker's, as v1's worker role covered it. It is the cheap delegated worker for research and discovery: work handed to it keeps search output out of the planner's context, and it runs at the worker role's model.

**Kit source:**
`conversion/frame/distillation.md` G59 (R327). First Definition sentence: `framework.md`. Explorer question (STATUS Q6 of 2026-10-18): no new profile; research.execute on this profile is the explorer, and its model is a model-role choice (owner, 2026-11-02, A3). The `change.complete` clause was changed by change `non-github-local-integration` (roadmap item K2), design D9 (owner, 2026-11-26: completion runs in a fresh worker session after the owner's yes, as in v1, shape B, with the simple-change exception dropped, "agre and approve"; audit rows 1, 2, 5, 6, 7 and 14; v1 `.agents/skills/osgk-change-review/SKILL.md:446-452` at `main@c2c5c5aa8`; conversion ledger row R240c): it restores v1's worker role for the completion work (audit row 7).

## executor · Executor

**Status:**
draft

**Model:**
The pair the owner's words or an agreed orchestration name for the change's execution, otherwise the `executor` role's default through `model-roles`; the plan names no level. A profile says what a session is for and what it may do. It never fixes a model. The model comes from an agreed orchestration or from the owner's words, and from the profile's role only when neither names one.

**Definition:**
Runs `change.execute`: hands units to workers, checks each result against the plan and ticks the tasks. For a change that is not simple it runs in a session of its own, apart from the target's planner session, and its session is never the target's planner session, whatever its model. For a simple change the planner's session may run the execution (`work.handed-on`, "A simple change in one session"). In a session of its own it never talks with the owner: what it needs, and what it finishes, reaches the target's planner session by its routes. When the work comes back to it, its session is resumed (`sessions.context`).

## reviewer · Reviewer

**Status:**
draft

**Model:**
The `stage-1-plan-review` role (kit default `claude-bridge/claude-opus-5-5` thinking medium) for the plan review, the `stage-1-change-review` key (the planner role) for the delivery review, through `model-roles`, unless the owner names a pair.

**Definition:**
The isolated reviewer (`review.worker`): fresh, read-only by configuration (repository read tools only; no web, no skills, no project instructions, no inherited extensions), started and ended by `reviewer-dispatch` on one frozen packet, returning one advisory result and never talking with the owner. It mutates no reviewed meaning, implementation, record, route, staging or checkpoint, and its selection grants no authority. Containment is configured access plus the repository post-check, not a sandbox; its limits are disclosed with the result.

**Under Paseo.** The session runs under Paseo's provider `pi-reviewer` (tools `read`, `grep`, `find` and `ls`; no extensions but the model bridge, no skills, no context files, no MCP), so no K extension loads in it: not the label store and not the test guard. Its tools cannot write, run a command or reach a network or another host, but they can read files outside the checkout. The post-check cannot see such a read, and `reviewer-dispatch` flags any tool call that names a path the test guard refuses, after the fact; the flag does not prevent the read (change `change-write-and-planning-review`, item C4, design D6).

**Kit source:**
`conversion/frame/distillation.md` G60 (R287, R326, R1738); `conversion/frame/catalogue-additions.md` `profile:reviewer`; `framework.md` (draft, 2026-10-26). Planning G34 (R141) (A2, 2026-11).

## user-selected · User selected

**Status:**
draft

**Model:**
The model and reasoning pair the owner names.

**Definition:**
Runs in whatever session the owner starts it from, with the model they chose. An owner-named model and reasoning pair overrides the profile's role and counts as model and launch approval for that launch. The owner names the pair when a work launch or an action no role covers needs one, or when a profile's configuration is missing, unsupported or ambiguous: the agent recommends one pair with a short reason, lists the available options and dispatches only the owner's choice, recorded as owner-provided and selected-only; an earlier choice is never reused silently.

**Kit source:**
`conversion/frame/distillation.md` G61 (R1757b, R2263, R2269). First Definition sentence: `framework.md`.
