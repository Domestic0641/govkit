# Action framework

The actions, then the catalogues they reference. How this file came to its present shape is in
`docs/framework-history.md`, not here: the text below states only what holds now.

Catalogues: actions reference rules, artifacts and records by id and can
add how each applies. Status `owner` means the wording is the owner's,
`draft` means the agent wrote it for the owner to replace.

What belongs in Decisions: a judge step is a *deciding* step, with Options, only if at least
one of these holds: (1) it selects a route (a route's "Decided by" names it with
an answer); (2) the owner may need to weigh in (it has a Stop, even "only if …");
(3) it commits protected meaning by choosing among alternatives (solution,
single change or sequence, target name). Everything else the agent reasons over
is a step without Options, or text inside a step. Content developed with the
owner rather than chosen (an objective) is not a decision: it is an entry the
action Records, and the decision is the owner's approval of that entry, whose
Ask names it. The tool flags a deciding step with none of the three.

Edit in the browser: `node bin/framework-server.mjs --host <host>`.

The preamble topics below are stated once for every action and never per action. Each carries Status, Summary, Statement and Kit source.

## blocked-route · Default blocked route

**Status:**
draft

**Summary:**
Every action's one default route to review.dispose, taken when a concrete blocker stops progress.

**Statement:**
Every action has one default `blocked` route to `review.dispose`, stated here once. Blocked means that a concrete safety, access, external-state or inseparable-work condition prevents progress and no safe action within the action's current authority can resolve it, or that an owner decision, permission or direction is needed at a step whose `Stop` does not permit a stop (below); a blocker is not made valid by calling it approved.
Take it when required input is missing, truncated, inaccessible or inconsistent, rather than reconstructing or summarizing it; a prerequisite artifact the action reads that is missing is such a cause, and the action asks nothing and reconstructs nothing. Take it also when the target or the authorized entry contradicts the records; when git, identity, validation or the commit fails; when an overlap cannot be separated; when a written entry cannot be reconciled with its approval; when an interrupted write left an artifact partly written (on re-entry the procedure runs from its first step and writes only what is missing); when the command finds an incomplete correction packet at step 0; and on unbounded review coverage or missing or untrusted baseline facts, which fail closed. An isolated review that fails is not a blocked cause: `reviewer-dispatch` says what the presiding agent does by failure mode.
Return through it only when one concrete blocker remains. An owner decision, permission or direction that remains is asked only at a step whose `Stop` permits it; at any other step it is a blocker, and the blocker entry names the owner question as what would unblock it (schema §4, where a step may stop). Otherwise finish the action.
The route writes the blocker entry (what stopped, at which step, what would unblock it); a material planning correction found on the way is analysed into an exact proposal before the route, when possible, so `review.dispose` receives a decision to make and not a symptom.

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
The base commit every entry carries is the commit the command observed at entry, distinct from the trusted checkpoint the route committed. The approval an entry rests on is preserved in the entry itself, as the owner's words and the sequence they authorized, and no separate confirmation artifact exists; an earlier owner message is reused as the approval only when it covers the exact explanation and sequence. What an action declares before it writes (the authorized entry, the authority evidence, the workflow and gate, the approved scope, the branch and the checkpoint) is this header plus the route's commit and trailers; the working mode and the target are the routing layer's.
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
Every action command observes one always-used fact, stated here once: the open items addressed to this action. It holds the lines `review.dispose` accepted and routed here, each with the entry it corrects, its class (fidelity or substance), its reach and the exact realization the disposition accepted where there is one; any blocker that stopped this action; and the lines the command derives itself by comparing each entry this action reads, at the base commit recorded on the action's own latest Record, with that entry now, together with the diff (for example a proposal and design newer than the specs and tasks). The command pastes them with the action, so a fresh session reads them exactly as the continuing session does, and nothing is taken from the conversation or briefed again.
The pasted block opens with a header line naming the case: a first run; a correction routed to this action; or inputs changed since this action's last records. It ends with a one-line list of the other open lines on the same change and the action each is addressed to, so an intermediate action sees what is coming without acting on it.
The agent treats each item as a finding of this action. It applies only the lines routed here and never assesses, disposes or confirms them again. The open items are the action's input, not a start marker: on every entry, first run or not, the action runs its procedure from the first step, and each step confirms the record the items do not touch or remakes the one they do, so a later judgment always has everything before it as context and the unaffected meaning, decisions, documentation entries and evidence are preserved. An approval stop is not re-asked when what was approved is unchanged, unless an open item routed to it is an owner question for that stop; then the stop asks it (schema §4). The items are applied together, as one batch, in the one commit the route makes. The record header on everything written says the action was entered from `review.dispose` and names the authority the correction rests on.

**Kit source:**
`conversion/change/distillation.md` G40 (R9c, R14b, R29a, R41a, R42f, R43a, R84b, R95b, R104a, R108a, R126a); schema §6b (owner, 2026-10-26); STATUS 2026-10-26 ("the preamble's open-items fact"). The kit's packet fields, record names and label classes are cut as G40 records (M4, M8). Remediation C (2026-10-27): the whole procedure runs on every entry and the approval stop is not re-asked when unchanged (owner, AU2), except for an owner question routed to it (schema §4; A4a, 2026-11); the header line, the downstream list and the overtaken resolution (owner, the several-findings rule of 2026-10-27); the start-step sentence of 2026-10-26 is retired.

# Actions

## idea.intent · Define the objective

**Workflow:**
Planning

**Purpose:**
Explore and define with the owner, in conversation, their concrete practical objective: the problem or opportunity, the owner-visible outcome and who it is for, the numbered definition of done and the measures of success. Approve it, write it as the intent entry, and send it to research. The same action takes in a defect, a documentation or usability finding, an enhancement or a capability idea, with whatever evidence arrived with it, and leaves it approved and recorded: no change created, no implementation authorized, no external effect.

**Context:**
by `idea-ledger` or `change-ledger` › review.coverage → effectively new: fresh | new: same | bounded: same | unbounded: same

**Profile:**
planner

**Procedure:**
1. observe `read-context` · Before asking the owner anything, read what exists: the project's active changes with their task status and the list of its specs, the project's own context and conventions, and the idea's own intent, research and ledger, which every action re-reads on entry, whether the owner has returned to the idea or a correction brought it back. Read every idea's current summary (fact `idea.summary`, the intent's `summary` line) to find related targets and overlapping work without opening bodies. Read in full, with their scenarios, the specs and existing changes the objective rests on, rather than the inventory line; for a very large spec, read the requirements that match the objective with their scenarios, and say so. Gather only read-only input relevant to the objective, so the conversation builds on what the repository already holds instead of asking the owner for it.
   - Ref: facts `project.inventory`, `project.context`, `project.spec-text`, `idea.summary`; helpers `openspec-show`
2. judge `develop-objective` · Develop the objective with the owner in ordinary conversation, at a depth proportional to the idea's uncertainty and consequence: the actual problem or opportunity; the owner-visible outcome and the audience it serves; boundaries and non-goals; constraints and assumptions; the consequential choices still unresolved, as the open questions research should settle; and the numbered definition of done and the measures of success, each one observable claim that says who observes it. For an idea the owner leaves at its intent for now, settle the objective, the evidence and its limits, the likely value, the boundaries and the open points; alternatives and a recommendation wait for change.propose. Decide everything inside the owner's stated outcome and recommend a default for it; ask the owner only about choices that would change the objective's shape: its outcome, boundaries, done items or measures. Once the objective is clear, run `review-objective` and present one finished objective, with the recommended defaults, at `approve-and-pursue-now`.
   - Ref: rules `planning.explore-stance`, `planning.minimum-sufficiency`, `planning.protected-meaning`, `research.sources-and-depth`
   - Produces: `idea` › intent
3. review `review-objective` · before approval, a distinct proportional pass on the developed objective, with the assessment the reviews use and the minimum-sufficiency comparison: the objective is sound and justified for its audience; unique among existing ideas and related targets; evidence and assumptions, alternatives and costs where developed, sensitive content, boundaries and unresolved points stated; every done item and measure an observable claim; how the entry will read to its owner. Correct a supported defect only when it stays within the intended result, its boundaries and the owner's authority, then recheck what it affects; do not expand the objective for a nonblocking opportunity; carry every other material finding into the approval, and raise there any finding that changes what would be presented, leaves more than one consequential option open, or cannot be resolved from the available authority and evidence. Overlap is checked at two layers: the objective here, from every idea's summary and the accepted specs; the solution at change.propose's `review-solution` step, from the proposed surface.
   - Of: `develop-objective`
   - Against: `research` › report
   - Ref: rules `review.rigor`
   - Produces: `idea-ledger` › review
4. judge `approve-and-pursue-now` · Approve and pursue now?
   When the objective has crystallized, summarize it as the intent entry would record it: the problem; the outcome and who it is for; boundaries; the evidence, its limitations and what it does not show; likely value; the numbered done items and measures of success; the open questions and which are deferred; and that approval creates no change and authorizes no implementation or external effect. Show it in prose adapted to the owner and the idea, never as files. Approval is the owner's explicit yes to the entry as presented, in their own message; it covers only that entry, and an entry whose outcome, boundaries, done items or measures differ needs a new approval. Answers to discovery questions, interest, deferral or agreement to revisit are not approval. If the objective, once discussed, overlaps substantially with an existing idea or target, the owner may route the idea there instead; nothing is written here, and the existing target takes the substance through its own governed update. When the overlap is with an item of another idea's sequence, present it for the owner's disposition. Withdraw this idea, because the work is already sequenced there: the idea is dropped and nothing is recorded. Or split the work between them: the owner approves here the planning operations that achieve the split. How a split is stated and carried to the other idea is the routing layer's. After approval, correct anything inside the approved outcome, boundaries, done items and measures without a stop; stop again only for a change to one of them. For an objective, the meaning `planning.protected-meaning` protects is this shape; its wording and the other details are the agent's under the approval, and the rule's new approval is needed for a change to the shape.
   - Options: approve and pursue now / revise / route elsewhere
   - Ref: rules `planning.protected-meaning`, `owner.authority`, `owner.clear-communication`; steps `develop-objective`
   - Stop: always
   - Ask: approve the intent entry as it would be written, including its open questions and which are deferred, or route the idea to an existing target instead of writing; for an overlap with an item of another idea's sequence, withdraw this idea or split the work. Recommend one.
5. act `write-intent` · Write the intent entry exactly as approved; its Open questions name what research should settle and which the owner deferred. Then compare the written entry with what the owner approved: content, boundaries and effects. A material difference stops everything that would follow; repair it where the repair stays inside the approved outcome, boundaries, done items and measures; otherwise return to `approve-and-pursue-now` for a new decision, then compare again. Report what was written and any residual difference. No review covers the intent, so this step carries the fidelity check the reviews carry for the sequence, proposal and design.
   - Mutates: the idea artifact's intent entry
   - Produces: `idea` › intent
   - Blocked if: the written entry and the approval cannot be reconciled by a correction inside the approved shape or a new owner decision
6. review `review-intent` · the written entry says exactly what the owner approved, no more and no less: content, boundaries, effects, every done item and measure, the open questions and which are deferred. No later review covers the intent, so this line is its fidelity proof. A correction made after the approval is checked against the approved outcome, boundaries, done items and measures, not against the earlier wording.
   - Of: `write-intent`, `develop-objective`
   - Against: `idea` › intent
   - Ref: rules `review.rigor`
   - Produces: `idea-ledger` › review
7. act `record-evidence` · When evidence arrived with the idea (a bug report, logs, a transcript, something the owner observed), draft a supplied report entry for it in the research artifact, never in the conversation alone: what was observed, where and when, its provenance, what it shows and what it does not, observed kept apart from inferred, sanitized. Evidence is not meaning: it needs no approval and is committed with the intent by either route. Skip when nothing was supplied.
   - Ref: rules `evidence.validate-relative-to-claim`
   - Mutates: the research artifact: a report entry of kind supplied
   - Produces: `research` › report

**Records:**
- `idea` › intent — `develop-objective`, `write-intent` · when: the intent is approved
- `idea-ledger` › review — `review-objective`, `review-intent`
- `research` › report — `record-evidence` · when: evidence was supplied

**Routes:**
- **pursue now** → idea.research
  - Kind: next
  - Decided by:
    - `approve-and-pursue-now` → approve and pursue now
    - `write-intent`
- **route elsewhere** → governance.routing
  - Kind: re-route
  - Decided by:
    - `approve-and-pursue-now` → route elsewhere

**Notes:**
Context same: the `review-objective` step runs in this session before the approval (2026-10-26: the Review field replaces the separate `check-objective` step and its stop; findings that change what is presented are raised at the approval). It dispatches no reviewer unless rule review.isolation says so (the owner asked) and never calls its result independent assurance; isolation never depends on the idea's size or novelty alone. Investigation in the Explore stance is input to the objective, not a review. The `review-intent` step is the intent's fidelity proof; both lines go to the action's review entry, committed by the pursue now route.
Context is `same` except for a correction that review.dispose classified effectively new and the owner approved, which gets a fresh planner: the contingency reads the coverage on the review entry whose line was routed here, in the idea ledger or, for a line raised against the change, in the change ledger, pasted with the open items (owner, 2026-11-02, A3: audit-rerun PA20). The Context field names `idea-ledger` only because the parser reads one record in a contingency; the schema's form names the routed entry in either ledger, by `idea-ledger` or `change-ledger` › review.coverage (schema §6a; A4a, 2026-11), and the field takes that form once the parser reads it (roadmap item C1); a first run has no such line, and a missing entry behind a Context contingency reads `same` (schema §6a, owner 2026-10-27). The owner's yes at the approval covers the fresh planner and the isolated review after it.
"revise" at `approve-and-pursue-now` returns to `develop-objective`; it is not a route. There is no park and no resumption (owner, 2026-10-27): the pursue now route commits the written intent and any supplied report; an idea with an intent and no change naming it is not started on, however far its planning got, and planning never adopts or promotes it; the owner returns to it when they choose, through the routing layer, at whichever action its records call for, and every action re-reads the idea's records on entry, so no state is written. Carrying a relationship to other ideas (related targets, merging, splitting, folding) is the routing layer's (owner, 2026-10-24), and the owner disposes an overlap with another idea's sequence at the approval stop (owner, 2026-11-02, A3): a withdrawal drops the idea and records nothing, and a split's planning operations are approved there; how a split is stated and carried to the other idea, and routing for every overlap scenario, are roadmap item A6's to design; this action covers one idea's own path, with one escape (owner, 2026-10-25): at the approval stop the owner may route the idea to an existing target it overlaps, before the intent is written; the route commits nothing, and the routing layer takes it from there. Abandoning an idea before anything is written needs no route.
Drafted in pass 4b (distiller, 2026-10-25) from `conversion/planning/distillation.md` G1–G12 and G83; element-by-element trace in `history/adopted-drafts/planning.mapping.md`. Context contingency added by the change workflow's remediation C (distiller, 2026-10-27, owner decision AU5 and leave Q4; frame row 267, change rows R28b, R28d; a missing entry reads `same` by schema §6a, owner 2026-10-27, change for-owner Q1). The research report's conditional record on the Records line follows schema §11. A3 (owner, 2026-11-02): the decision boundary in `develop-objective` and `approve-and-pursue-now` (B1 input, tested as B1b's H1, which kept it); proportional spec reading in `read-context` (B1b report §6); the objective-layer overlap dispositions at `approve-and-pursue-now` (walkthrough #4 as amended at A3's plan confirmation); PA20 above.

## idea.research · Plan and assess research

**Workflow:**
Planning

**Purpose:**
Identify the research questions, sources and methods most likely to prove or disprove how best to achieve the owner's objective, and record them as the research plan; answer them in this session or hand them to research.execute in fresh sessions and wait; assess the returned reports against the plan and plan further rounds until the plan is answered. One decision path, followed in order here and in research.execute: frame the question and choose proportional research; develop only credible alternatives; validate each material claim against its source, its applicability and local evidence; keep exploratory and confirmatory meaning apart; stop when the decision is resolved, or move a worthwhile experiment into readiness; keep only the reasoning and evidence the idea's records need.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. judge `research-needed` · Is research needed, and how much?
   Read the intent's open questions and any report supplied with the idea first. Three honest answers: none, because the evidence at hand resolves the decision; some now, with questions, budgets and stop conditions; none now, with the open questions recorded in the plan entry as deferred and the condition that would reopen them (deferred questions return through the dispose actions' "more research" routes or the owner's feedback). For a defect against an accepted spec, confirming the spec and the failure is usually the whole research. A spike or investigation the conversation suggested is a research question with its budget and stop condition; a proposed experiment first passes the experiment gate.
   - Options: some now / none, the evidence resolves it / none now, questions deferred
   - Ref: rules `research.sources-and-depth`, `evidence.experiments`
   - Produces: `research` › plan
2. judge `plan-questions` · For each question, first fix the decision it serves, its scope, the authority and evidence permitted, and which record will own the result; then choose the smallest course that resolves it, with a budget and a stop condition. Credible alternatives are developed only where evidence can distinguish them; a controlled experiment is chosen only when cheaper methods cannot answer the decision and the gate admits it, and its gate record goes in the plan.
   - Ref: rules `research.sources-and-depth`, `research.credible-choices`, `evidence.least-elaborate-method`, `evidence.experiments`
   - Stop: only if the cost or time of the planned research is significant (an experiment, paid runs, external access, or many fresh sessions)
   - Ask: approve the research plan: its questions, budgets and stop conditions, and any experiment the gate admitted
   - Produces: `research` › plan
3. judge `conduct-where` · Conduct each question in this context, in one fresh session, or in several fresh sessions in parallel?
   Same context only for small questions, or questions whose answers the next steps depend on, with little output; otherwise a fresh session, because search output in this context pushes the planner's own instructions back; several in parallel for independent questions. Record the choice per question in the plan.
   - Options: same context / fresh / several fresh, in parallel
   - Ref: rules `work.delegation`
   - Produces: `research` › plan
4. observe `conduct-here` · Answer the questions kept in this context yourself, within each one's budget and stop condition, as research.execute would: inspect the real project before relying on analogy, validate each material claim against its source and its applicability, keep observed apart from inferred, stop when the question is answered to the confidence the decision needs or the budget is spent, and draft a report entry per question.
   - Ref: rules `research.sources-and-depth`, `evidence.validate-relative-to-claim`, `evidence.exploratory-vs-confirmatory`
   - Produces: `research` › report
5. delegate `delegate-research` · Hand each delegated question, or independent group of questions, to a fresh research.execute session and wait. Each unit receives its packet from the plan: the question, sources and methods, budget and stop condition, and what to return. The worker never reframes the question and never talks to the owner.
   - Invokes: `research.execute`
   - Passes: `research`: the plan entry's packets for this unit
   - Expects: `research`: report entries, one per question, each answered, stopped at the budget or blocked
   - Then: `review-research`
   - Blocked if: a unit returns nothing usable
6. review `review-research` · the research is complete for the decision it serves, one line per question of the plan: each answered to the confidence the decision needs within its budget, or deferred with its reopening condition; key claims spot-checked against their sources, observed kept apart from inferred, contradictions resolved or flagged; no material gap. A question that came back incomplete is a corrected line: another round is planned at `plan-questions` with what is still open and why the last round did not settle it, within the round limit; repeating a round the same way is not a new round. At the round limit, or when the cost passes the plan's threshold, the line stays open. A result that puts the objective itself in question is an open line whose reach is the objective, recorded with what the evidence showed: the default findings route takes it to review.dispose, which routes it to idea.intent (this action has no backward route).
   - Of: `conduct-here`, `delegate-research`
   - Against: `research` › plan; `research` › report; `idea` › intent
   - Ref: rules `review.rigor`, `research.sources-and-depth`, `evidence.validate-relative-to-claim`, `evidence.exploratory-vs-confirmatory`
   - Produces: `idea-ledger` › review

**Records:**
- `research` › plan — `research-needed`, `plan-questions`, `conduct-where`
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
    - writes `research`: report entries drafted at `conduct-here` or returned by research.execute
    - passes `idea`: intent

**Notes:**
The plan is the action's Record because every completion leaves one: questions with their course and packets, "no research needed" and why, or the deferred questions and what would reopen them (owner, 2026-10-21/25). It is drafted before any delegation and committed by the terminal route, with the reports and the review entry. A corrected line at `review-research` (the round came back incomplete) returns to `plan-questions` for the next round inside this action, within the round limit; it is not a route. The framework's `conduct` and `another round` routes to research.execute are carried as the delegate step: a return route's caller is a delegate step and the planner's session waits (schema §3, §6; owner, 2026-10-21). The research assessment is the lines of `review-research`, one per question (owner, 2026-10-27; it was a separate `assess` step and assessment entry). "Objective in question" is an open line whose reach is the objective: the default findings route takes it to review.dispose, which routes it to idea.intent; it no longer travels forward to change.propose (owner, 2026-10-27, revising Q1 of 2026-10-25). There is no unproductive stop and no park (owner, 2026-10-27, revising Q2 of 2026-10-25): at the round limit, or when the cost passes the plan's threshold, the line stays open and review.dispose stops for the owner, who chooses another round with a changed plan or to proceed on the evidence at hand with the limitation recorded as the line's resolution.
Drafted in pass 4b (distiller, 2026-10-25) from G13–G15 and G84.

## research.execute · Conduct research

**Workflow:**
Planning

**Purpose:**
Carry out the research plan, or the part of it handed to this session: answer each question within its budget and stop condition and draft a report entry for each, saying whether it was answered, stopped at the budget or blocked. Then return to the planner, who commits the reports and judges whether the plan is answered. This session changes nothing, reframes nothing and never talks to the owner.

**Context:**
fresh

**Profile:**
worker

**Procedure:**
1. observe `investigate` · For each question in the packet, within its budget and stop condition: inspect the real project before relying on analogy (source, configuration, tests, documentation, history, accepted specs, active plans, planning records, observed behavior); consult operational and governed-work evidence when it can support or contradict the claim; use proportional external research only when it can materially change the decision, preferring current primary sources and comparing independent ones when consensus matters; look for counterevidence; stop when the question is answered to the confidence the decision needs or the budget is spent. Validate each material claim against its source, its date or version, its fit and its applicability to the project; keep the external basis apart from local proof; label an observation exploratory unless its claim and criteria were frozen beforehand. Run an experiment only when the plan passed it through the gate and readiness, and only within the packet's limits.
   - Ref: rules `research.sources-and-depth`, `evidence.validate-relative-to-claim`, `evidence.exploratory-vs-confirmatory`, `evidence.least-elaborate-method`, `evidence.experiments`
   - Produces: `research` › report
   - Blocked if: the packet is missing, truncated or inconsistent (never reconstruct the question from context)
2. judge `what-is-established` · What is established, and how confidently?
   For each question draft the report entry: the answer or observation; the sources cited with locators (a re-inspectable locator and access date for a material external source); observed kept apart from inferred; confidence and limits; the outcome: answered, stopped at the budget, or blocked. When validating a claim would need access, people, data, systems, collection or effects outside this session's permission, stop at the external basis that can be established, report the question as blocked (what was tried, what is needed) with the local limitation unresolved, and never obtain the permission yourself. Record what the planner needs to decide, not every search or note, sanitized.
   - Ref: rules `evidence.validate-relative-to-claim`, `owner.authority`; steps `investigate`
   - Produces: `research` › report

**Records:**

**Routes:**
- **return** → caller
  - Kind: return
  - Decided by:
    - `what-is-established`
  - Information:
    - drafts `research`: report entries of kind answered, one per question, each with its outcome: answered, stopped at the budget, or blocked (what was tried, what is needed)

**Notes:**
A returning action has no Records: its drafts are committed by idea.research's next route. Drafted in pass 4b (distiller, 2026-10-25) from G13, G16 and G85.

## idea.propose-sequence · Propose the sequence

**Workflow:**
Planning

**Purpose:**
Decide, from the approved objective and the research, whether the work is one change or a sequence of changes. For a single change, record that decision and why as a sequencing decision in the idea ledger and go to change.propose, where the owner sees it. For a sequence, develop with the owner the evidence-led sequence that reaches one tangible multi-change objective, have it approved, and write it as the sequence entry, which the `review-sequence` step checks against that approval. Nothing here starts implementation.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. judge `single-change-or-sequence` · Single change or sequence?
   A change is one sufficient outcome. An objective that needs several sequenced changes, with decisions that must stay durable across them, becomes a sequence here, before any solution is proposed; research or architecture inside one sufficient change does not by itself need a sequence. A single change routes straight to change.propose, where the owner sees the decision; the route records the decision and its reason as a sequencing decision entry, which needs no approval, and the choice is not revisited there except through its "several after all" route.
   - Options: single change / sequence
   - Ref: rules `planning.change-boundaries`, `roadmap.sequencing`, `planning.minimum-sufficiency`
2. judge `what-sequence` · Develop the sequence with the owner, from the approved objective and the research: the minimum viable sequence of bounded candidate changes that reaches one owner-visible functional outcome for its audience. Verify each item's result, the order and the real dependencies, the strategic boundaries, the important architecture, each item's primary real-use proof, the current evidence and the work already active. Keep from the research the source-shaped alternatives, the material external influence with its external-versus-local limits, and the narrowing rationale; consume earlier evidence as input and revalidate it. Compare with the simplest credible sequence and record why this one is recommended. Keep each item short: enough to understand what it will do, never its proposal, requirements, design or tasks. The sequence entry is the only canonical sequence; a brief or diagram elsewhere is a snapshot.
   - Ref: rules `planning.explore-stance`, `roadmap.sequencing`, `planning.minimum-sufficiency`, `planning.change-boundaries`, `planning.outcome-fidelity`, `planning.protected-meaning`, `evidence.reuse-truthfully`; facts `project.context`
   - Produces: `idea` › sequence
3. judge `approve-sequence` · Approve the sequence?
   Present the whole conditional journey as the sequence entry would record it, so the objective, the sequencing rationale, the dependencies, the boundaries and each next usable state are easy to understand: each item with its result, scope, real-use scenario and dependencies; the simpler sequence considered and why this one is recommended; which item to start with. A written sequence alone supplies no approval and proves no prerequisite met; an earlier approval is reused only when it covers the same sequence exactly.
   - Options: approve and start now / revise
   - Ref: rules `roadmap.sequencing`, `planning.protected-meaning`, `owner.authority`, `owner.clear-communication`; steps `what-sequence`
   - Stop: always
   - Ask: approve the sequence entry as it would be written; choose the first item. Recommend one.
4. act `write-sequence` · Write the sequence entry exactly as approved, with the first item marked as the owner chose. Items carry no status: an item's status is derived from the changes that name it. A fidelity finding on the written entry is corrected here without a new approval; a finding that changes the sequence re-enters `what-sequence` and is approved again.
   - Mutates: the idea artifact's sequence entry
   - Produces: `idea` › sequence
5. review `review-sequence` · the written entry says what the owner approved, no more and no less; every item has a result, scope, real-use scenario and dependencies and at least one key research finding; the order follows real dependencies; the simplest credible sequence was considered; the first item is marked; the entry is readable to the owner, and material that another record owns is linked, not copied.
   - Of: `write-sequence`, `what-sequence`
   - Against: `idea` › sequence; `idea` › intent; `research` › report
   - Ref: rules `review.rigor`, `planning.explore-stance`, `planning.protected-meaning`, `docs.one-owner`
   - Produces: `idea-ledger` › review

**Records:**
- `idea` › sequence — `what-sequence`, `write-sequence` · when: the work is a sequence
- `idea-ledger` › review — `review-sequence` · when: the work is a sequence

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
An item's status is never written: it is derived from the records (not started when no change names it; underway when a change's origin entry names it and the change has no completion entry; delivered when that change has a completion entry) and shown by the `sequence-status` helper; dropping an item, or changing an item's result, scope or order, is a governed update that re-enters this action for the owner's approval, and every review checks whether the change still fits its item (rule `roadmap.relationship`). A single change leaves no sequence entry: the sequencing decision entry records the choice, and change.propose's "several after all" route comes back here. "revise" at `approve-sequence` returns to `what-sequence`; it is not a route. Feedback on the sequence, the research or the objective goes to review.dispose (one Stage 2, 2026-10-26).
Drafted in pass 4b (distiller, 2026-10-25) from G17–G21 and G86. The sequence's conditional record on the Records line follows schema §11.
A2 (2026-11): `review-sequence` gained the readability and link clause and Refs `planning.explore-stance`, `planning.protected-meaning`, `docs.one-owner` (G91: R140c, R143, R144, R480, R483, R484, R953, R975, R1001).
A3 (owner, 2026-11-02): on a correction that leaves one item, the single change route also replaces the sequence entry (`idea` Write rules). A4a (2026-11): the replacement is that route's own write on `idea`, stated in its Information beside the sequencing decision entry, which names the sequence it replaces (schema §5, route writes; invariant 5a: removing a conditional record's earlier version is the route's write, not the record). On that path the route commits the sequencing decision entry and the rewritten artifact and no sequence record, since `what-sequence` and `write-sequence` did not run (invariant 4); no step mutates the artifact, so no step carries a Mutates for it.

## change.propose · Propose the protected meaning

**Workflow:**
Planning

**Purpose:**
Develop, from the approved objective and the research, the solution that achieves it: recommend it, discuss it, fix the target name, have the meaning approved, then create the change folder and write it whole as the change's OpenSpec proposal and design, which the `review-meaning` step checks against that approval. For a sequence, one item at a time, within the approved sequence. Nothing here starts implementation: a request that asks to build or fix authorizes planning only, and no project code is edited.

**Context:**
by `change-ledger` › review.coverage → effectively new: fresh | new: same | bounded: same | unbounded: same

**Profile:**
planner

**Procedure:**
1. judge `what-solution` · Develop the solution with the owner in conversation, distinguishing direct evidence, assumptions, recommendations, uncertainty and the decisions only the owner can make. Before deciding what is already covered or what should change, read each relevant spec in full with its scenarios and the artifacts of any existing change the solution touches; the inventory is only an overview. A conflict between what the project does and what an accepted spec says is surfaced for the owner, never settled silently. From that reading, settle the specification impact as part of the design: whether the change preserves every accepted behaviour contract, so no delta is written, or which capabilities change behaviour, so a delta per capability will be written; a marker or a bare assertion is not the statement, its rationale against the accepted requirements and scenarios is. Develop only credible alternatives, compare them on evidence and recommend the simplest or safest that fits; compose what the project and its upstream tools already provide; keep every outcome and all supporting work tied to the objective and reach every done item in the intent; consume the research as input and revalidate it. For a sequence item, stay inside the item's result and scope and the sequence's boundaries.
   - Ref: rules `planning.explore-stance`, `planning.minimum-sufficiency`, `planning.outcome-fidelity`, `research.credible-choices`, `planning.compose-existing`, `planning.protected-meaning`, `evidence.reuse-truthfully`, `roadmap.relationship`; facts `project.spec-text`, `project.context`; helpers `openspec-show`
   - Produces: `change` › proposal; `change` › design
2. review `review-solution` · before approval, a distinct proportional pass on the solution with the assessment the reviews use: sound and justified by the objective and the research, with no material research gap; a simpler solution considered, with the credible baseline and the material differences, and no work absorbed from a later sequence item; alternatives not considered; unique, with related ideas and changes identified and absorption or routing elsewhere explored or ruled out; every done item and measure of success in the intent reached and observable; supporting work and proof tied to the objective; one change, not several; the effect envelope complete, each sensitive effect named; how the proposal and design will read to the owner. Correct supported defects within the approved objective and recheck what they affect; carry every other material finding into the approval. Overlap is checked at two layers: the objective at idea.intent; the solution here, from the proposed surface against every active change's design (the files and state it may change) and the ideas whose summaries (fact `idea.summary`) name the same capabilities.
   - Of: `what-solution`
   - Against: `idea` › intent; `research` › plan; `research` › report
   - Ref: rules `review.rigor`, `planning.minimum-sufficiency`, `planning.explore-stance`
   - Produces: `idea-ledger` › review
3. judge `target-name` · Fix the target name: the change's name, as the change folder will carry it, naming the outcome. It is approved with the meaning, and the folder is created under it at once.
4. judge `single-change-or-sequence` · Single change or sequence item?
   If developing the solution shows that the objective needs several sequenced changes, route to idea.propose-sequence ("several after all") instead of proposing one change; the sequence question is otherwise decided before this action and recorded in the ledger's sequencing decision. For a sequence item: the meaning stays inside the item's result and scope and the sequence's boundaries, its real dependencies are met, read from the derived item statuses the `sequence-status` helper shows (or the owner's planning-only authority names the unmet prerequisite and the later condition), and its open questions are settled.
   - Options: single change / sequence item / several after all
   - Ref: rules `planning.change-boundaries`, `roadmap.sequencing`, `roadmap.relationship`; facts `sequence.item-status`; helpers `sequence-status`
5. judge `approve-meaning` · Approve the meaning?
   Present the solution as the proposal and design will record it, in prose and shaped around what the owner must decide: the practical recommendation and why it is proposed; concrete before-and-after meaning for each intended change; the problem, the explored direction and the important design decisions with the alternatives rejected; the specification impact (every accepted behaviour contract preserved, or the capabilities whose deltas will be written); the proposed outcome and how each done item in the intent will be reached; the boundaries and non-goals that change and those that stay; the governing sequence item or the standalone objective; the affected artifacts and the direct dependency, risk, evidence and acceptance consequences; the credible baseline and what was removed or routed; and the effect envelope, which is protected meaning: every effect delivery may need beyond editing, building, testing and recording inside the approved paths, per host or environment, with production, destructive, private-data and permission-changing effects named one by one for the owner's explicit approval. State what approval does: the change folder is created and the proposal and design written, review follows, and execution is approved separately once the plan passes; approval authorizes no implementation and no effect outside the envelope. The owner confirms exactly or revises. When `review-solution` found that the solution overlaps other work, present the overlap for the owner's disposition. For an overlap with an item of another idea's sequence, the dispositions are a split, so that both are updated, or withdrawal of the sequenced idea as superseded by standalone ideas or changes. How a disposition reaches the other work, and every other overlap scenario, are the routing layer's.
   - Options: approve and start now / revise / route elsewhere / withdraw
   - Ref: rules `planning.protected-meaning`, `planning.minimum-sufficiency`, `owner.authority`, `owner.clear-communication`; steps `what-solution`, `target-name`
   - Stop: always
   - Ask: approve the proposal and design as they would be written, including the effect envelope, and the target name; or, before anything is written, route the idea to an existing target the solution overlaps, or withdraw it because the objective or its solutions are unwise or unjustified; for an overlap the solution review found, the owner's disposition of it. Recommend one.
6. act `write-meaning` · Once the owner has approved: create the change folder under the approved name on the default branch and write the proposal and the design whole, exactly as approved: the proposal pure OpenSpec; the design with its Decisions, the specification impact, the files and state it may change, the documentation result where material, and the Effect envelope. Nothing is written to the sequence entry: for a sequence item, the origin entry the route writes is what makes the item underway. Both artifacts are frozen until a review routes a meaning correction back; a fidelity finding re-enters here without a new approval. The branch and worktree come at execution.
   - Mutates: the change folder on the default branch: proposal and design
   - Produces: `change` › proposal; `change` › design
   - Blocked if: a change folder of the approved name already exists
7. review `review-meaning` · the proposal and design say exactly what the owner approved, no more and no less: the proposal pure OpenSpec; the design with its decisions, the specification impact, the files and state it may change, the documentation result and the effect envelope; the change folder under the approved name.
   - Of: `write-meaning`, `what-solution`
   - Against: `change` › proposal; `change` › design
   - Ref: rules `review.rigor`
   - Produces: `idea-ledger` › review

**Records:**
- `change` › proposal — `what-solution`, `write-meaning` · when: the meaning is approved; the escapes commit nothing
- `change` › design — `what-solution`, `write-meaning` · when: the meaning is approved
- `idea-ledger` › review — `review-solution`, `review-meaning`

**Routes:**
- **meaning written** → change.write
  - Kind: next
  - Decided by:
    - `single-change-or-sequence` → single change
    - `single-change-or-sequence` → sequence item
    - `approve-meaning` → approve and start now
    - `write-meaning`
  - Information:
    - writes `change-ledger`: origin entry: the idea and, for a sequence item, the item at the sequence commit it was read at, with the decisions, the genuine constraints and dependencies and the predecessor evidence the change inherits, and the sequence's actual review state as recorded; and any planning-only exception, or none
    - writes `idea-ledger`: disposition entry (outcome became: the new change and the commit that created it; the records stay on the `ideas` branch and the change links back)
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
    - passes `idea`: intent
    - passes `research`: report
- **withdraw** → withdrawn
  - Kind: end
  - Decided by:
    - `approve-meaning` → withdraw
  - Information:
    - writes `idea-ledger`: disposition entry (outcome withdrawn: why the objective or its solutions are unjustified, and what was learned; no change folder is created)

**Notes:**
Two escapes at `approve-meaning`, before anything is written (owner, 2026-10-25): "route elsewhere" when developing the solution shows the idea overlaps an existing idea or change, so the owner sends it there; the route passes the intent and research as evidence and the routing layer qualifies the target and writes the absorbed disposition (owner, 2026-10-21/24, M8). "withdraw" when the solution shows the objective or its solutions unwise or unjustified; the withdrawn disposition records why and what was learned. Review comes after the proposal is written and cannot prevent the write; these escapes can. "revise" at `approve-meaning` returns to `what-solution`; it is not a route. A correction from review.dispose re-enters with the open items as input and the procedure runs whole: a fidelity line is a rewrite under the existing approval, which `approve-meaning` does not re-ask when what was approved is unchanged; a meaning line is developed again and approved again (schema §6b). Context is `same` except for a correction review.dispose classified effectively new and the owner approved, which gets a fresh planner: the contingency reads the coverage of the change ledger's review entry whose line was routed here, pasted with the open items; a first run has no such entry and the absent entry means `same`, never a block at step 0. The owner's yes at the approval covers the fresh planner and the isolated review after it. The specification impact (every accepted behaviour contract preserved, or the capabilities whose deltas will be written) is part of the design and approved with the meaning; change.write writes the specs accordingly and raises a line reaching the meaning when writing them shows the statement wrong. A written sequence alone supplies no approval and proves no prerequisite met; the origin entry is attribution, not a second lifecycle cursor (rule `roadmap.relationship`). The effect envelope's fields are in the design (Information `change`, Write rules); the Ask names what the owner must weigh. "several after all" leaves mid-procedure, before anything is written. There is no park (owner, 2026-10-27; Q3 of 2026-10-25 closed as "no home"): the owner either approves, and the proposal and design are written, or does not, and nothing is written; no approved meaning is carried outside the change folder, and when the owner returns to an idea whose meaning was never written the solution is developed and approved here again from the current records. A research review line that put the objective in question has already reached idea.intent through review.dispose by its reach, so this action does not raise it (owner, 2026-10-27, revising Q1 of 2026-10-25). The owner disposes overlap introduced by the solution at `approve-meaning` (owner, 2026-11-02, A3); routing to an existing target, every write to another idea's records, and routing for every overlap scenario, including a change already written that a new idea then affects, are the routing layer's (owner, 2026-10-21/24; roadmap item A6).
Drafted in pass 4b (distiller, 2026-10-25) from G22–G26 and G87. Context contingency and the specification-impact statement added by the change workflow's remediation C (distiller, 2026-10-27, owner decision AU5 and leave Q4; frame row 267, change rows R28b, R28d, R44, R69m; a missing entry reads `same` by schema §6a, owner 2026-10-27, change for-owner Q1). The proposal's and design's conditional records on the Records lines follow schema §5. The `review-solution` step replaces the separate `check-solution` step (2026-10-26).
A2 (2026-11): `review-solution` gained Refs `planning.minimum-sufficiency` and `planning.explore-stance` and the later-item clause (R601c); `what-solution` the spec-conflict sentence (frame rows 877, 1091); the Purpose the planning-only sentence (frame rows 819a, 912a); `review-meaning` rests on decision row R1221.
A3 (owner, 2026-11-02): the solution-layer overlap dispositions at `approve-meaning` (walkthrough #4: "If decision to split then both should be updated or the sequenced idea should be marked withdrawn and superseded by two standalone ideas/changes").

## change.write · Write the plan

**Workflow:**
Change

**Purpose:**
Write the faithful representation of the approved meaning, so that a cheap executor can decompose and implement it step by step: from the frozen proposal and design, write the specs, the tasks with each task's proof, and the documents the plan drafts in full, so the executor is not tasked with writing. Make no new decision about the meaning. When the change already exists (a correction routed back by review.dispose, before or after execution began), revise the plan in place from the current records rather than starting again; one action writes the first plan and every later revision. Hand the plan to the independent review; this action decides neither that the plan is stable nor that it is executed.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. observe `read-approved-meaning` · Read the proposal and design at their approval commit, the intent's numbered done items and measures of success, the accepted specs the design names in full with their scenarios (the inventory is only an overview), the project's context and conventions, and, on re-entry, the current specs and tasks with their ticks, the evidence entries and the open items pasted with the action. Read the artifact a correction touches and the change's other artifacts, not only the touched one. Investigate in the repository only what the plan needs: the code, the interfaces, where the change fits; record what the plan rests on in the specs or tasks, never in the design.
   - Ref: rules `research.sources-and-depth`; facts `project.context`, `plan.progress`; helpers `openspec-show`
2. act `plan-documentation` · Decide the documentation (what is required, why, for whom, where it belongs; the owner, the affected consumers and the treatment of each; the action or none; the proof), and remake the decision on re-entry when a correction changes a scope element's audience, durable need, canonical owner, location, action, references to update, proof, deferral or required acceptance. Before writing, inspect the smallest complete related-document set the decision selects: confirm current facts, ownership, placement, entry points, references, affected consumers and any synchronized-copy mechanism; expand only when concrete evidence shows a broader relationship or risk, and record a useful unrelated finding through its normal route (an idea), not here. Then draft each new or materially revised procedural or technical document from its execution path: establish the reader, the starting condition, the intended outcome, the authority boundaries and the canonical sources; derive the smallest complete execution path before drafting prose and organize around it rather than historical source order; separate orientation from execution; use headings for phases or actors, numbered steps for ordered actions, bullets for criteria or boundaries and prose for rationale or invariants; define shared requirements once when several routes use them; keep prerequisites, evidence, authority, stops and failure consequences with the step they constrain; separate actor and lifecycle responsibilities; when composing only part of another procedure, identify the exact start, stop and remaining owner boundary; for a significant structural problem rewrite a coherent document or section rather than patching sentences; use concrete procedural language; test the finished procedure from the intended reader's starting point. Write or revise the canonical owner first, then the affected consumers and navigation, applying the documentation requirements before the draft is presented as ready. The target is the smallest complete document that does not require the reader to reconstruct sequence, ownership or consequences. Preserve every draft in the change folder as the drafts entry, whole and in the target's form, and state in the task that applies it whether it is a complete replacement, a section replacement or a supporting draft; a draft that exists only in the conversation when the tasks are written is not preserved, and the plan is not complete.
   - Ref: rules `docs.one-owner`, `docs.quality`
   - Produces: `change` › drafts
   - Mutates: the change folder's drafts
3. act `write-plan` · Write the specs and the tasks so that the written plan says exactly what the approved meaning says, no more and no less, and produce one coherent plan; the proposal and design are frozen and are not edited here, and what undermines them leaves through the meaning check. The specification impact is the design's, approved with the meaning: when the design states that every accepted behaviour contract is preserved, write no delta; when it names the capabilities whose behaviour changes, write the schema-reported delta per capability, reconcile each delta against its accepted owner and each material behaviour change against every relevant accepted owner, and record an applicable delta or an unchanged-compatible conclusion for each affected owner; a marker alone is not proof, and the writer does not reclassify. Structure the delivery tasks from the confirmed meaning and local sources so a fresh executor can follow them from repository-local sources: each task names its proof (the planned check or observation and its expected result), each numbered done item of the intent is named by a task's proof or marked for the owner's observation, and when the change touches an agent-facing surface (a prompt, instruction, skill, standard, template or runtime message an agent reads to decide or act, including agents running the kit and systems the project builds), list each affected behaviour as a change claim or a preserve claim with its proof: a live check, a faithful mechanical proof or the owner's recorded waiver, with the runs of live checks inside the design's effect envelope; meaning-neutral rewording may record "no behaviour change expected". Do the repository discovery the plan needs now, while writing it: leave no generic "explore the codebase" or "make a plan" task for execution, and keep any follow-up investigation task specific to one unresolved question. State the specification result the deltas will leave, compared with the accepted requirements and their complete scenarios, including any planned removal of duplicate scenarios; the plan is not asked to predict results that depend on implementation or runtime state. A missing artifact, a task without a proof or a done item no proof names is never counted as assessed: the plan is incomplete until it is written. When the plan proposes material proof machinery, write the gate's account with the task's proof or in the tasks: the decision-bearing claim and the selected method, the cheaper faithful alternatives considered, the proof-owned surfaces introduced, the prior evidence and assumptions actually invalidated, and the condition to stop or reframe the method. Correct wording and organization only while the approved meaning stays unchanged.
   On re-entry, apply only the open items addressed here, carrying each accepted line's realization into the specs and tasks at equal or greater fidelity, adapting only current OpenSpec mechanics, the confirmed meaning, host results and the explicit divergences the disposition records, never silently redesigning accepted realization; reconcile every affected requirement, scenario, task, documentation, evidence, acceptance, dependency and risk surface so the whole plan stays coherent, and note everything now inconsistent, missing or contradictory; a plan that is already coherent is confirmed, not rewritten. Revise the specs in place. Remove an existing delta only under a meaning correction routed here in which the design, approved again with the meaning, newly states that the plan preserves the behaviour; the design's statement then carries the new classification and the correction's review line the prior one. Never remove a delta on your own reading. Revise or remove the unticked tasks the revision makes wrong; a ticked task is never edited or removed, and undoing its delivered work is a new task with its own proof: identify the proofs the revision invalidates and add the tasks that re-prove them, and when the design changed after delivery began, compare the current repository state with the new design, determine what delivered work must be unwound, and add the tasks that unwind it, each with its proof. An incomplete plan, a readiness failure or a defect the archive rehearsal finds is corrected here before the route is taken, first run or re-entry alike.
   - Ref: rules `planning.protected-meaning`, `planning.minimum-sufficiency`, `planning.outcome-fidelity`, `verification.by-risk`, `verification.proportionate-tests`, `verification.observable-completion`, `evidence.least-elaborate-method`, `evidence.experiments`, `evidence.reuse-truthfully`, `recovery.bounded`; facts `project.context`, `plan.progress`; steps `read-approved-meaning`, `plan-documentation`
   - Produces: `change` › specs; `change` › tasks
   - Mutates: the change folder's specs and tasks
4. review `review-plan-fidelity` · The specs and tasks carry the proposal and design faithfully and completely, no more and no less; the proposal, specs, tasks, drafted documents and expected evidence are coherent with each other (no contradiction, gap or duplication) after re-reading every affected part of the plan, not only the edited files; every done item in the intent has a proof on a task or is marked for the owner's observation; each task is observable, names its proof and can be followed by a fresh executor working from repository-local sources alone; the drafted documents are complete. A self-check: a local finding is corrected here and the line marked corrected; the independent review of the whole chain is review.planning's.
   - Of: `plan-documentation`, `write-plan`
   - Against: `change` › proposal; `change` › design; `change` › specs; `change` › tasks; `change` › drafts; `idea` › intent
   - Ref: rules `review.rigor`
   - Produces: `change-ledger` › review
5. judge `meaning-still-holds` · Does the approved meaning still hold, given what planning found?
   Investigate only what the plan needs; a new investigation or a new consequential choice is not this action's. Checking the written plan against the proposal and design runs in both directions: writing a later artifact may show that an earlier one must change, and the build order is a reading order, not a limit on which artifacts a correction may reach. When writing the specs shows the design's specification-impact statement wrong (a preserved contract that the plan in fact changes, or a named capability whose deltas turn out empty or incomplete), the classification is a meaning the writer may not change: record it as an open line reaching the meaning. When what planning found undermines the design, or a consequence of a correction falls outside the lines accepted for it, do not redesign and do not stop for the owner here: write no plan element that depends on the failed meaning, record it as an open line in the review entry (the claim, the evidence, the smallest remedy and the affected surface, reaching the meaning or earlier), and answer no; the default findings route takes it to review.dispose. Otherwise answer yes.
   - Options: yes / no
   - Ref: rules `planning.protected-meaning`, `research.sources-and-depth`; steps `read-approved-meaning`, `write-plan`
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
Every complete plan and every plan revision takes the plan written route and no other: first to the independent review, never to execution; the writer neither assesses nor disposes anything, including a sequence consequence (review.dispose's reach). The route commits the specs, the tasks, the drafts and the review entry, with the run base and the commit in the header and trailers; no scope packet, claim list or limitations are handed on, since review.planning settles coverage and rigor from the records. The route's command is `plan-readiness` (owner 2026-10-26, route commands on any route; the parser has no Command field on routes yet): it validates the plan and records readiness before the plan is committed, and a failed result keeps the route from being taken and returns the agent to `write-plan` with the exact failure.
Context is `same`: the plan is written, and every correction to it made, in the planner's session that approved the meaning or confirmed the correction. A correction classified effectively new reaches the meaning or the objective, never the plan alone, so the fresh planner it may need is change.propose's or idea.intent's Context contingency; this action is then reached again by the meaning written route.
Re-entry: the open items pasted by the command (preamble `open-items`) are this action's input, not a start marker. The procedure runs from `read-approved-meaning` on every entry; `plan-documentation` remakes its decision and drafts only where an item touches them and otherwise confirms them; `write-plan` revises the specs in place, revises or removes the unticked tasks an item makes wrong and adds the tasks that re-prove or unwind, and confirms what no item touches; the fidelity review and the meaning check run again over the whole plan. The tasks entry's write kind `tick` covers both writers: change.write rewrites the body (unticked tasks only), change.execute adds the completion marks. A meaning or objective correction never re-enters here; it goes to change.propose or idea.intent. "no" at `meaning-still-holds` leaves an open substance line against the meaning, including a specification-impact statement the written specs show wrong; the finding may be recorded as soon as it appears, before the plan is finished, and no element that depends on the failed meaning is written.
The writing step is an act step, not the judge step of the owner's card: it changes the working tree, and its question (does the written plan say exactly what the approved meaning says) is the fidelity review's criterion. The drafted documents are the change artifact's drafts entry (D1); the documentation decision and the drafting are one step (D3).
Drafted in pass 4b (distiller, 2026-10-27, compressed-pass trial) from G1–G9. Remediation A (2026-10-27) added to `write-plan` the discovery-now, behaviour-claim, specification-result and absent-object sentences from the rows held in planning G29 and the frame (planning rows 49, 534, 933; frame rows 878, 1092, 2029, 2130; distillation Part E). Remediation C (2026-10-27) applied the owner's decisions after remediation A: re-entry runs the whole action (AU2), unticked tasks are the writer's (AU3), the specification impact is the design's and Context is plainly `same` (AU5; D2 and F1 retired).

## change.execute · Execute the plan

**Workflow:**
Change

**Purpose:**
Orchestrate delivery of the reviewed plan: hand tasks to execute.worker, in this context or in fresh sessions, and check each returned result against the plan and its evidence before ticking the task. Make no change to the plan: a blocker, or a plan that cannot be followed, goes by the blocked route to review.dispose, never to the owner directly.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. judge `are-the-tasks-done` · Are the tasks done and verified?
   - Options: yes / no
   - Ref: rules `build.coding`, `verification.by-risk`, `verification.observable-completion`, `docs.one-owner`, `docs.quality`
   - Produces: `change-ledger` › evidence
2. review `verify-units` · Each unit returned, by this session or a worker, is verified against its task and the proof the task names before the task is ticked: behaviour, tests and documentation as the plan writes them, an evidence entry drafted. A self-check: local corrections are reworked in the loop and logged. The independent review of the delivery is review.delivery.
   - Of: `are-the-tasks-done`
   - Against: `change` › tasks; `change-ledger` › evidence
   - Ref: rules `review.rigor`, `verification.by-risk`
   - Produces: `change-ledger` › review
3. observe `plan-executable` · Check that the plan can be executed as written.
   recovery.bounded: retry while making progress; when the plan itself is wrong or a task cannot be done as written, stop: this is a blocked cause, and the blocked route takes the blocker entry to review.dispose, which routes it as far back as it reaches; it is a blocker, not a finding, since a finding is what a review produces.
   - Ref: rules `recovery.bounded`
   - Blocked if: the plan is wrong or a task cannot be done as written
4. judge `next-tasks` · Which tasks next, and in this context, one fresh session, or several fresh sessions in parallel?
   work.delegation: independent tasks in parallel, dependent tasks in order; same context only for small tasks; prefer fresh, so worker output does not push the orchestrator's instructions back.
   - Options: same context / fresh / several fresh, in parallel
   - Ref: rules `work.delegation`

**Records:**
- `change-ledger` › review — `verify-units`

**Routes:**
- **delegate** → execute.worker
  - Kind: next
  - Decided by:
    - `next-tasks`
  - Information:
    - passes `change`: the tasks handed over, with the plan they come from
- **tasks done** → review.delivery
  - Kind: next
  - Decided by:
    - `are-the-tasks-done` → yes
    - `plan-executable`
  - Information:
    - writes `change`: tasks entry: tasks checked off (code, tests and documentation are committed to the repository)
    - writes `change-ledger`: evidence entries

**Notes:**
2026-10-26: the delivery's independent review is review.delivery; this action keeps the per-unit verification (`verify-units`); a plan that cannot be executed as written takes the blocked route to review.dispose (owner 2026-10-26, AU17). Open for the execute workflow's pass 0 (owner 2026-10-26, AU17): a re-entry step for a revised plan, saying what stays and what is reverted, shaped by the tasks entry's two writers (ticked tasks are frozen; unticked tasks are change.write's to revise or remove, and change.write writes the unwind tasks; the completion marks are this action's). Like every action, change.execute runs its whole procedure on re-entry and takes the unticked tasks in order; there is no resume point. The command observes `plan.progress` through `openspec instructions apply --json` (C3).
2026-10-27 (remediation R1, owner decision D and audit PA3, PA4, PA13; agent wording, draft): `plan-executable` is an observe step with `Blocked if`, no Options, and the preamble's blocked route applies (it was a judge step with yes / no; the tasks done route now names it as a precondition). "where to resume" and "the task ledger only moves forward" are replaced by the whole-action re-entry and the tasks entry's two writers. The agent's 2026-10-22 draft tag and the earlier OpenSpec skill field moved to docs/framework-history.md (PA20).

## execute.worker · Carry out tasks

**Workflow:**
Change

**Purpose:**
Carry out the tasks handed to this session exactly as the plan writes them: code, tests and the drafted documentation, checked against actual behaviour. Draft an evidence entry for each task, saying whether it is done, partly done or blocked (what was tried, what is needed). Never change the plan. Then return to the orchestrator.

**Context:**
fresh

**Profile:**
worker

**Procedure:**
1. judge `is-each-task-done` · Is each task done and verified?
   - Ref: rules `build.coding`, `verification.by-risk`, `verification.observable-completion`, `recovery.bounded`
   - Produces: `change-ledger` › evidence

**Records:**

**Routes:**
- **return** → caller
  - Kind: return
  - Decided by:
    - `is-each-task-done`
  - Information:
    - drafts `change-ledger`: evidence entries, each with its outcome: done, partly done, or blocked

**Notes:**

## change.complete · Complete the change

**Workflow:**
Change

**Purpose:**
Present the delivery review's evidence against the intent's done items, ask the owner to observe the items only they can and to approve completion, in one stop after independent review; then integrate and archive the change. Measures of success that need real use are recorded pending.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. judge `owner-acceptance` · Is every done item the intent marks for the owner's observation accepted, and completion approved?
   Present the delivery review's evidence per done item; the owner observes the items marked for them; the done items are the intent's.
   - Options: yes / no
   - Ref: rules `owner.authority`, `verification.observable-completion`
   - Stop: always
   - Ask: confirm each done item marked for the owner's observation, and approve completion (integration and publication under the installed policy); for the last item of a sequence not dropped, read against the derived statuses (`sequence-status`), confirm that the sequence's objective is realized or say what remains
   - Produces: `change-ledger` › acceptance
2. act `record-completion` · Record completion: the completion entry, with success measures that need real use marked pending. Nothing is written to the sequence entry: for a sequence item, this completion entry is what makes the item delivered.
   - Mutates: the change ledger's completion entry
   - Produces: `change-ledger` › completion

**Records:**
- `change-ledger` › acceptance — `owner-acceptance`
- `change-ledger` › completion — `record-completion` · when: completion is approved

**Routes:**
- **archived** → archived
  - Kind: end
  - Decided by:
    - `owner-acceptance` → yes
    - `record-completion`
  - Information:
    - writes `change`: archived
    - writes `idea-ledger`: disposition entry (realized), when the owner confirms the sequence's objective is realized
- **not accepted** → review.dispose
  - Kind: re-route
  - Decided by:
    - `owner-acceptance` → no
  - Information:
    - writes `change-ledger`: review entry: an open line with what the owner did not accept and why (owner feedback on the delivery, routed as far back as it reaches)

**Notes:**

## review.planning · Review the planning

**Workflow:**
Review

**Purpose:**
The independent review of the whole planning chain, once the plan is written: a series of judgments that run across the full shape of the plan, each reading whatever records it needs (objective, research, proposal and design, specs and tasks, read at the plan commit), not one step per record. Report findings, decide nothing about them, and, when nothing is open, ask the owner once per approved meaning to execute now or hold. Isolated under rule review.isolation (the first plan review above Verification rigor, an owner-approved effectively new plan and that plan's first delivery review, or the owner's request); corrections are reviewed in context.

**Context:**
same

**Profile:**
planner

**Isolation:**
by review.isolation

**Procedure:**
1. observe `read-plan` · Read the chain at the plan commit: the intent with its done items and measures, the research plan and reports, the proposal and design at their approval, the specs and tasks, the readiness result and the earlier review entries (retained findings, round count). Settle coverage from history (first review: new; after a correction: bounded, or effectively new when review.dispose marked it) and rigor from the change's scope, risk, uncertainty, reversibility and invalidated claims; record both as the review entry's first line.
   - Ref: rules `review.rigor`, `review.isolation`
   - Produces: `change-ledger` › review
2. review `objective-sound` · The objective is sound, justified and sufficient for its audience, and unique among existing ideas and active changes (every idea's summary and the accepted specs read); its done items and measures of success are observable claims.
   - Of: `read-plan`
   - Against: `idea` › intent
   - Ref: rules `review.rigor`, `planning.minimum-sufficiency`, `planning.unique-meaning`, `planning.protected-meaning`
   - Produces: `change-ledger` › review
3. review `research-settled` · The research settles every decision the plan rests on: every open question of the intent answered to the confidence the decision needs, or deferred with a reopening condition that nothing in the plan depends on; key claims validated against their sources; no material gap.
   - Of: `read-plan`
   - Against: `research` › plan; `research` › report; `idea` › intent
   - Ref: rules `review.rigor`, `evidence.validate-relative-to-claim`, `research.sources-and-depth`
   - Produces: `change-ledger` › review
4. review `solution-follows` · The proposal and design follow from the objective and the research, credible alternatives compared and the simplest sufficient one chosen; no other idea or change should absorb this one; the proposal and design are unchanged since the approval commit and, as actual planning artifacts, meet the documentation requirements and the owner-readable contract.
   - Of: `read-plan`
   - Against: `change` › proposal; `change` › design; `idea` › intent; `research` › report
   - Ref: rules `review.rigor`, `planning.outcome-fidelity`, `planning.minimum-sufficiency`, `planning.unique-meaning`, `planning.protected-meaning`, `docs.quality`
   - Produces: `change-ledger` › review
5. review `done-items-reached` · Every done item in the intent is reached by the plan and has its proof on a task or is marked for the owner's observation, none dropped or weakened; the planned proof per task and the owner's own items are assessed for completeness, proportionality, feasibility, stable numbering, claims, expected results, timing and coverage of material risk (the whole plan at coverage new, the affected ones at bounded), explained to the owner as later obligations and never marked passed.
   - Of: `read-plan`
   - Against: `idea` › intent; `change` › tasks; `change` › design
   - Ref: rules `review.rigor`, `planning.outcome-fidelity`, `verification.observable-completion`
   - Produces: `change-ledger` › review
6. review `plan-faithful` · The specs and tasks are a faithful, executable plan: they carry the proposal and design completely, no more and no less (re-reading change.write's `review-plan-fidelity` line, not repeating it); each task is observable, names its proof, carries decision-bearing detail and can be followed by a cheap executor; every planned delta passes archive applicability; the prospective documentation decisions (need, audience, owner and location, consumers, structure, navigation, followability, actions, tasks, proof) cover the right owner, the affected consumers and every resulting task, and the actual planning artifacts meet the documentation requirements, neither assessment proving the other.
   - Of: `read-plan`
   - Against: `change` › specs; `change` › tasks; `change` › design; `change-ledger` › review
   - Ref: rules `review.rigor`, `planning.protected-meaning`, `docs.one-owner`, `docs.quality`
   - Produces: `change-ledger` › review
7. review `envelope-and-sequence` · The effects the tasks need stay inside the envelope the approved design names, every sensitive effect named there; for a sequence item, the change still fits its item's result, scope, order and dependencies.
   - Of: `read-plan`
   - Against: `change` › design; `change` › tasks; `idea` › sequence
   - Ref: rules `review.rigor`, `roadmap.relationship`, `owner.authority`
   - Produces: `change-ledger` › review
8. judge `execute-now-or-hold` · Execute now, or hold?
   Only when no line is open. Ask the owner, once per approved meaning, to approve execution within the effects the approved design names, or to hold the plan (the kit's plan-only). The effects themselves were approved with the meaning. The approval persists through fidelity and bounded plan corrections; a meaning correction clears it.
   - Options: execute now / hold
   - Ref: rules `owner.authority`
   - Stop: only if no execution approval is recorded for this meaning
   - Ask: approve execution of the reviewed plan within the approved effects now, or hold it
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
2026-10-27 (owner): the review is a series of judgments across the whole plan, one review step and one entry line per judgment, each reading whatever records it needs; the review of the specs and tasks against the proposal and design stays change.write's own `review-plan-fidelity` step, which `plan-faithful` re-reads rather than repeats. The six steps replace `review-chain` and `review-plan`; the example entry is `templates/examples/change-ledger/review.md`.
Nothing here is this action's own Record except the review entry, so every finding is prior: an open line takes the default findings route to review.dispose before `execute-now-or-hold` is reached (schema invariant 14). With `Isolation: by review.isolation` the six review steps run as one batch through review.worker when the rule says isolate; otherwise the presiding agent runs them. A correction routed back by review.dispose re-enters change.write (plan) or earlier; the next pass through here is a bounded correction review, in context. Owner feedback on the plan reaches review.dispose through the routing layer, not this action.

## review.delivery · Review the delivery

**Workflow:**
Review

**Purpose:**
The independent review of the delivered change against the plan, read at the delivery commit: behaviour, tests and documentation per task, and the evidence per done item in the intent that completion will present to the owner. Report findings; decide nothing. Isolated under rule review.isolation (the first complete delivery above Verification rigor, or the owner's request); corrections are reviewed in context.

**Context:**
same

**Profile:**
planner

**Isolation:**
by review.isolation

**Procedure:**
1. observe `read-delivery` · Read the delivery at its commit against the review baseline: the diff from the plan commit, the tasks with their ticks and evidence entries, the specs and design, the intent's done items, and the earlier review entries. Settle coverage (first complete delivery: new; a later correction: bounded unless marked effectively new) and rigor, and record them as the review entry's first line.
   - Ref: rules `review.rigor`, `review.isolation`
   - Produces: `change-ledger` › review
2. review `review-delivery` · Every task is done with evidence that it was done; every accepted requirement and scenario of the specs is implemented, no removed one remains and no renamed one is lost; behaviour, tests and documentation match the specs, the design's decisions and the drafted documents; code follows the project's patterns; each done item in the intent has evidence, so completion can present it, with the items marked for the owner's observation named; for a sequence item, whether delivery changed the sequence (priority, order, dependency, boundary or objective).
   - Of: `read-delivery`
   - Against: `change` › tasks; `change` › specs; `change` › design; `change-ledger` › evidence; `idea` › intent
   - Ref: rules `review.rigor`, `verification.observable-completion`, `verification.by-risk`, `docs.one-owner`, `roadmap.relationship`
   - Produces: `change-ledger` › review

**Records:**
- `change-ledger` › review — `read-delivery`, `review-delivery`

**Routes:**
- **delivery passed** → change.complete
  - Kind: next
  - Decided by:
    - `review-delivery`
  - Information:
    - passes `change-ledger`: the review entry's evidence per done item, for the acceptance ask
    - passes `idea`: intent, for the done items

**Notes:**
No owner stop: acceptance is change.complete's one ask, reading the evidence this review recorded; what the owner says there is feedback, written as open lines and routed by review.dispose. Every finding here is prior (the delivery is not this action's Record), so an open line takes the default findings route to review.dispose: rework for the delivery, correct plan or earlier for what the delivery revealed.

## review.worker · Review in isolation

**Workflow:**
Review

**Purpose:**
Review one product in a fresh read-only session against the references and criteria the calling step passed, at the stated rigor, and return findings as drafts for that step's review entry. Report; decide nothing; never talk to the owner. One generic worker: the per-subject differences live in the calling steps' Review criteria.

**Context:**
fresh

**Profile:**
reviewer

**Procedure:**
1. observe `read-product` · Read the packet, then the named product, the references and the diff from the baseline at the checkpoint itself: artifacts, evidence, accepted specs. Never a summary, claim map, risk list or conversation from the calling session; the packet carries none.
   - Blocked if: the packet lacks a product, a reference or the criteria
2. judge `inspect-and-challenge` · Judge each criterion as a claim with evidence; verify that the claimed result actually occurred; at Deep or Adversarial rigor challenge assumptions, alternatives and risks and look for the counterexample, composing the Explore stance read-only. Return only material findings, each as a numbered line of the review entry, source, claim, evidence, confidence or limitation, smallest remedy and affected surface, and the limitations of the review (what was not checked and why).
   - Ref: rules `review.rigor`, `evidence.validate-relative-to-claim`; steps `read-product`
   - Produces: `change-ledger` › review

**Records:**

**Routes:**
- **return** → caller
  - Kind: return
  - Decided by:
    - `inspect-and-challenge`
  - Information:
    - drafts `change-ledger`: review entry lines for the calling action's review steps (review.planning reads the planning chain too, but its entry is the change ledger's)

**Notes:**
Invoked by the tool: review.planning and review.delivery carry `Isolation: by review.isolation`, and their review steps run here when rule review.isolation says isolate (first plan review and first delivery review above Verification rigor, an owner-approved effectively new plan and that plan's first delivery review (owner 2026-10-26, Q3), or the owner's request). The calling step passes the product at its commit, the references (the approval, the intent's done items, the research), its Review criteria, the rigor and any owner feedback verbatim. `reviewer-dispatch` starts the contained session, waits within the ceiling, collects one result, post-checks the repository and ends the session; a result with format problems goes to the calling step's usable-or-unusable decision; no retry, follow-up or substitution. At most one isolated review per target and baseline; one dispatch serves all of the calling action's review steps (2026-10-26, AU17).

## review.dispose · Dispose of findings

**Workflow:**
Review

**Purpose:**
The one Stage 2. Receive the open findings of any action (by its default findings route), owner feedback (from feedback.routing, already written as an open line) and unrecoverable blockers (every blocked route); verify each against the whole change; accept, narrow or reject it; set the entry it corrects, its class and the layer it reaches; and route each correction to the earliest action it reaches. No owner stop on a finding's disposition: the owner approved before the write, and a substance correction is approved again in the proposing action. The round limit is the one stop: two correction rounds run unattended, and on the third this action routes nothing and stops for the owner, who continues another round or decides the open findings themselves.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. observe `read-open-items` · Read the open lines addressed here with the records they concern: the intent and its done items, the research, the approvals in the entry headers, the proposal and design, the plan, the evidence, and the review entries of earlier rounds (retained findings, coverage, round count).
2. judge `verify-each-finding` · For each item: state the concern or alternative; verify the claim against the records; recover the approved decisions, evidence, rationale, assumptions, constraints and rejected paths it touches; identify what the response would change and every requirement, behaviour, dependency, proof or risk directly affected; inspect current delivery evidence when relevant. Accept, narrow or reject, with the reason; owner feedback is accepted or narrowed, never rejected. Record it on the item's line. An unresolved contradiction between authoritative owners prevents any pass.
   - Ref: rules `review.correction-routing`, `review.rigor`, `planning.protected-meaning`, `planning.unique-meaning`, `evidence.validate-relative-to-claim`, `owner.authority`
   - Produces: `change-ledger` › review; `idea-ledger` › review
3. judge `correction-reach` · How far back does each accepted correction reach?
   The earliest layer whose result it changes: objective, research, sequence, meaning, plan, delivery. Class: fidelity (the artifact differs from what was approved; rewritten under the existing approval, which is not re-asked) or substance (the approved content is wrong; developed and approved again). Either way the action it reaches runs its whole procedure from the first step. Coverage: bounded, or effectively new when the correction replaces the result or its framing, which needs the owner's yes at the proposing action before any isolated review follows. Another target: an overlap or duplicate needs merging, splitting or a boundary correction in another idea or change; fix this idea's own side here and leave the other target to its own governed path. Rejected items go back to the action that raised them, which runs again and takes its ordinary route. At the round limit (the third correction round), route nothing and stop for the owner.
   - Options: objective / research / sequence / meaning / plan / delivery
   - Ref: rules `review.correction-routing`, `review.isolation`, `roadmap.relationship`, `recovery.bounded`, `owner.continue-or-stop`
   - Stop: only if the round limit is reached without owner direction
   - Ask: choose: continue with another correction round, or decide the open findings yourself
   - Produces: `change-ledger` › review; `idea-ledger` › review

**Records:**
- `change-ledger` › review — `verify-each-finding`, `correction-reach` · when: the items belong to a change
- `idea-ledger` › review — `verify-each-finding`, `correction-reach` · when: the items belong to an idea

**Routes:**
- **revise objective** → idea.intent
  - Kind: re-route
  - Decided by:
    - `correction-reach` → objective
  - Information:
    - sets `idea-ledger`: review: class, reach and coverage on each accepted line
    - sets `change-ledger`: review: class, reach and coverage on each accepted line
- **more research** → idea.research
  - Kind: re-route
  - Decided by:
    - `correction-reach` → research
  - Information:
    - sets `idea-ledger`: review: class, reach and coverage on each accepted line
    - sets `change-ledger`: review: class, reach and coverage on each accepted line
    - passes `research`: with the open questions
- **revise sequence** → idea.propose-sequence
  - Kind: re-route
  - Decided by:
    - `correction-reach` → sequence
  - Information:
    - sets `idea-ledger`: review: class, reach and coverage on each accepted line
    - sets `change-ledger`: review: class, reach and coverage on each accepted line
- **revise meaning** → change.propose
  - Kind: re-route
  - Decided by:
    - `correction-reach` → meaning
  - Information:
    - sets `idea-ledger`: review: class, reach and coverage on each accepted line
    - sets `change-ledger`: review: class, reach and coverage on each accepted line
- **correct plan** → change.write
  - Kind: re-route
  - Decided by:
    - `correction-reach` → plan
  - Information:
    - sets `change-ledger`: review: class, reach and coverage on each accepted line
- **rework** → change.execute
  - Kind: re-route
  - Decided by:
    - `correction-reach` → delivery
  - Information:
    - sets `change-ledger`: review: class, reach and coverage on each accepted line

**Notes:**
The target action's command pastes the accepted lines as open items addressed to it; the action runs its whole procedure from the first step, each step confirming the records the items do not touch and remaking the ones they do (preamble `open-items`). The route's command stops a live execution and closes its worker sessions when the correction reaches the plan or earlier (M5). S2 of docs/review-design.md: the owner proceeded on the recommendation that this action routes directly and feedback.routing serves owner messages only. This action carries no Review of its own: its output is dispositions, not protected content.
2026-10-27 (remediation R1, owner decision B and audit PA3, PA28, PA31; agent wording, draft): the round limit: two correction rounds run unattended; on the third this action stops for the owner, who continues another round or decides the open findings themselves (the Purpose's "No owner stop" now covers a finding's disposition only). The start-step reading ("re-enters at the writing step", "at the developing step", "which resumes", "re-enters at the step each reaches") is replaced by the whole-action re-entry. Each correction route sets coverage beside class and reach, so the contingencies that read it have a declared writer.

# Rules

## routing.owner-messages · Owner messages

**Status:**
draft

**Applies:**
always

**Statement:**
Every owner message passes through the routing layer and is classified once: an answer to a pending owner stop (approve, choose) continues the current action; a question or discussion is answered in the current action and records nothing; feedback on drafted or approved work goes to feedback.routing; a new request or a switch of target goes to governance.routing.

**Kit source:**

## routing.working-mode · Working mode

**Status:**
draft

**Applies:**

**Statement:**
Recommend GOVERNED for project-changing work unless the owner explicitly asks for DIRECT; never infer DIRECT from urgency or small scope; clarify when the intended mode is unclear; pause DIRECT work that grows and recommend GOVERNED.

**Kit source:**
`.openspec-kit/templates/agents-block.md#Working mode`
`.openspec-kit/templates/agents-block.md#Working mode guidance`
`.openspec-kit/templates/agents-block.md#OPERATE working mode`
`.openspec-kit/templates/agents-block.md#DIRECT working mode`
`.openspec-kit/templates/agents-block.md#READ-ONLY working mode`

## routing.target · Target

**Status:**
draft

**Applies:**

**Statement:**
Identify the target, and the repository it belongs to, from the owner's direction; branch state can help read a reference but never establishes intent. When the intent matches or closely relates to an existing idea, roadmap or change, suggest working on that target and the route to it. Strategy work goes to a roadmap, not into a change.

**Kit source:**
`.openspec-kit/templates/agents-block.md#Target`
`.openspec-kit/standards/improvement-proposals.md#Choose the repository before capture`
`.openspec-kit/standards/roadmaps.md#Develop strategy separately`
`.openspec-kit/standards/roadmaps.md#Decide whether a review response changes the roadmap`

## routing.entry-action · Entry action

**Status:**
draft

**Applies:**

**Statement:**
Enter the latest admitted action of the target's workflow; enter another admitted action only when the owner asks. Feedback grants no correction authority, and repository state alone never starts work.

**Kit source:**
`.openspec-kit/templates/agents-block.md#Authorized entry`
`.openspec-kit/standards/review-and-response.md#Enter the owning review`
`.openspec-kit/templates/agents-block.md#GOVERNED working mode`

## planning.explore-stance · Explore stance

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: the agent works the objective, sequence or solution out with the owner as a thinking partner grounded in the real project. Prevent: scripted interviewing, invented intent, or an approval forced before the owner has clarity.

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
linked

**Intent:**
Encourage: every planning and implementation decision chooses the smallest complete result and shows what was removed and why. Prevent: speculative generality, disproportionate refactoring, or a "smaller" candidate that weakens required behaviour, safety, delivery, documentation or proof.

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

**In review.** Identify complexity that can be removed without losing required behaviour.

**Kit source:**
`conversion/planning/distillation.md` G41 (R43b, R43c, R43g, R129b, R129d, R206, R519a, R592–R598a, R601b, R602a, R650, R818, R858, R859, R891–R894, R947, R954, R987, R1062, R1063); the first four paragraphs are the owner's wording, kept, with the frame's design conditions folded into the second. `conversion/frame/distillation.md` G21 (R778–R788, R1902c); the standard's scope sentence is the rule's Applies. Merged 2026-10-26 (rules merge).

## planning.outcome-fidelity · Alignment

**Status:**
draft

**Applies:**
linked

**Intent:**
Encourage: everything planned, built, proved and accepted serves the result the owner confirmed, and every partial or negative result is read against it. Prevent: a change declared done because tasks finished, work shifted silently to the user, or supporting work treated as an outcome of its own.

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

**Intent:**
Encourage: the owner understands and confirms every write that establishes or changes the agreed intent, and later work recovers that intent from the artifacts and recorded decisions. Prevent: meaning written from silence, interest or general feedback, or quietly redefined by findings, evidence or a correction.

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
linked

**Intent:**
Encourage: each change is one sufficient outcome that can be delivered, proved and accepted on its own. Prevent: bundles joined by timing, splits by kind of task, or a separate change that pretends the original objective is complete.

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
linked

**Intent:**
Encourage: each piece of meaning lives in one target, and concurrent work that could collide is sequenced or tested together before anyone relies on it. Prevent: competing targets for the same problem, or evidence silently invalidated by overlapping work.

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

**Intent:**
Encourage: new behaviour is built by composing what the project and its upstream tools already provide, each shared behaviour in one place. Prevent: recreating existing functionality, or a competing implementation kept for convenience or apparent control.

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

**Intent:**
Encourage: every record and report keeps what locates a cause and nothing that exposes a secret, a person or private material. Prevent: credentials, personal data or raw transcripts in records, or a privacy limit worked around by invention.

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
linked

**Intent:**
Encourage: a change and the sequence item it serves keep their own authority, with item status derived from the records and dependencies read from those statuses. Prevent: written statuses, sequence edits that silently invalidate a change, or execution inferred from a sequence's existence.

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

**Intent:**
Encourage: a sequence is the fewest bounded, independently valuable changes that reach the objective, ordered only by real dependencies and approved as one journey. Prevent: items that exist for ceremony, ordering by status, or an old approval reused for a different sequence.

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
linked

**Intent:**
Encourage: research starts from the decision it must resolve, uses the cheapest sources that can settle it, and stops when it has. Prevent: research for appearance, assumed access to sources, or evidence treated as authority.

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

**Intent:**
Encourage: a decision is developed to the depth its consequence warrants, among the alternatives evidence can tell apart, ending in a recommendation the evidence supports. Prevent: option quotas, brainstorming ceremony, or a choice narrowed by preference rather than evidence.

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
linked

**Intent:**
Encourage: every claim rests on evidence that was actually inspected, fits the claim, and is reported with its provenance, applicability and limits. Prevent: external support or a tool's state passed off as local proof, a lower-level pass taken for a higher-level one, or a skipped check scored as passing.

**Statement:**
**Validate against the claim.** Validate evidence against the claim it supports. For material external evidence verify that the source was actually inspected, its provenance, its relevant date or version, its direct fit to the claim, its quality and independence or corroboration when consequence or dispute warrants it, counterevidence, and applicability to the project's version, environment, audience and constraints. A materially influential retrieved source also needs a re-inspectable locator and access date; add no retrieval metadata to stable local evidence or immutable identifiers for ceremony.

**What each source class establishes.** Official documentation, standards, source and changelogs bound normative or upstream behaviour; independent empirical work supports effects only within its studied conditions; user research, issue trackers, forums and practitioner communities expose lived needs, failure modes, edge cases and hypotheses but establish no general truth or local proof. External evidence establishes only the external fact, observation or bounded inference it directly supports.

**External basis apart from local proof.** A claim about current project behaviour, compatibility, feasibility, compliance or outcome needs the cheapest faithful project inspection or authorized local validation before it counts as locally supported. When that is unavailable or unauthorized, preserve the external basis, the applicability assessment and the unresolved local limitation. Reconcile external findings with the project's constraints, observed behaviour and owner decisions.

**Observed apart from inferred.** Separate direct evidence, assumptions, desired outcomes, recommendations, owner decisions, rejected paths and unresolved questions, and record each source's date or version, applicability and limitation. Preserve the role each external source played and the premise, alternative, rejection or recommendation it affected, without presenting external support as local proof.

**Meaning, not a score.** Keep evidence's meaning, provenance, applicability, uncertainty and limitations rather than flattening it into a score; report a claim as supported within tested conditions, contradicted, inconclusive or superseded. When evidence cannot be shared, preserve the limitation rather than claim reproducibility.

**Levels of claim.** Implementation correctness, prototype feasibility, human assertion and apparatus qualification do not by themselves establish outcome value, causality, production fitness or generality. A passed lower-level claim never proves a higher one, and a higher-level failure never erases bounded lower-level evidence. Approval, waiver or authority alone never qualifies a runtime-dependent claim; permission only enables the observation.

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

**Intent:**
Encourage: a claim's prediction and criteria are frozen before results are seen whenever the work is presented as confirming it. Prevent: evidence that generated a claim reused as its proof, or a prediction reconstructed after the result.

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
linked

**Intent:**
Encourage: each decision is resolved by the cheapest safe, faithful evidence that can resolve it, and proof work is reassessed when it stops yielding evidence. Prevent: experiments or proof machinery chosen for rigor's appearance, or a proof workstream that displaces the outcome.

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

**Intent:**
Encourage: earlier evidence is reused for exactly what it showed, under its conditions, with its current applicability rechecked. Prevent: an intermediate state, archive event or waiver read as a pass, or old exploration treated as approved design.

**Statement:**
**Reuse for what it showed.** Reuse earlier governed evidence only for what it actually showed, under its own conditions. When a plan reuses evidence from an earlier change, stop when the authoritative result cannot be reconstructed safely.

**Earlier research as input.** Consume an idea's earlier evidence, research, alternatives, architecture and phasing as planning input, revalidate their current applicability, and do not repeat the exploration; none of it is approved requirements, design or authority.

**Where a first plan starts.** When a first plan relies on an earlier change's evidence, start from that change's own evidence and completion entries and the review entries and explicitly linked supplements that can change the cited claim. Preserve its authoritative terminal disposition unless an authorized owning record changed it, keep bounded supplements within their stated scope, and record current owner authority apart from historical evidence.

**What is never a pass.** A favourable intermediate state, an archive event or a waiver never becomes a pass or current authority.

**Gaps stay limitations.** Missing, conflicting, stale or inaccessible ownership, chronology, links or terminal evidence stays an explicit limitation or a blocked cause according to the claim it supports; no repository-wide history search without a concrete contradiction that can affect the claim.

**A bounded correction's review.** It names its exact scope, the accepted findings it retains and the evidence that stays reusable.

**Broader evidence and acceptance evidence.** Reuse broader evidence while its code basis, assumptions and covered claims remain unchanged; rerun it only for a named affected shared risk or an invalidated assumption, and record the reuse or invalidation rationale in the evidence entry, with no evidence-lease system. Acceptance evidence from before a revision stays valid when the accepted claim, behaviour, evidence and owner-visible consequence are unchanged.

**Kit source:**
`conversion/planning/distillation.md` G60 (R70, R861); the first sentence is the owner's wording, kept. `conversion/frame/distillation.md` G10 (R1760, R1900, R2030, R2031); kit record names cut (M4); pass 5b restored "first plan" from R1900 (AU8): the plan `change.write` writes at coverage `new`. Merged 2026-10-26 (rules merge). `conversion/change/distillation.md` G22 (R71, R101a, R168, R256–R263): the last paragraph added 2026-10-27 (change pass 4b).

## evidence.experiments · Experiments

**Status:**
draft

**Applies:**
linked

**Intent:**
Encourage: an experiment is run only when a plausible result would change action and earn its total effort, with its claim, measures and setup frozen and checked before scoring. Prevent: experiments justified by interest, apparatus or sunk cost, or scores produced by an unchecked route.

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

## verification.by-risk · By risk

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: every task's proof and every test exists for a named claim and the risk that could make it false, chosen by what proves the claim best and cheapest. Prevent: tests added or kept for count, coverage, ceremony or apparent rigor.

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
linked

**Intent:**
Encourage: tests and apparatus exist for a named accepted behaviour and a credible risk, at the cost that risk earns. Prevent: broad reruns without a shared risk, exact-text tests of prose, or test registries, scores and quotas.

**Statement:**
**Tests earn their cost.** Keep tests, fixtures and broader checks only while they earn their cost; run broad checks only for a named shared risk. A test of a link between a source and the documents that refer to it protects the link and the context those documents need, never copied text.

**What each proposed test identifies.** When a plan proposes or retains tests or supporting apparatus (unit or integration tests, fixtures, mocks, snapshots, harnesses, temporary or canary repositories), or promotes decision-investigation apparatus into permanent verification, each proposed test or apparatus identifies the accepted behaviour, the credible regression risk and the cheapest faithful method, in detail proportionate to its importance and its combined construction, setup, execution, diagnosis, cleanup and maintenance burden.

**Expensive groups.** A materially expensive retained or promoted group also states its distinct value beyond other evidence, its intentional execution trigger and the condition for narrowing, consolidating, slowing or retiring it.

**Repository-shaped apparatus and text assertions.** Repository-shaped apparatus protects a named repository-level behaviour and is bounded to its necessary contents and lifecycle. Exact-text assertions are tests only for stable machine-consumed contracts, and prose presence is never proof of writing quality, procedure, judgment or a governed event.

**Cheap checks stay light.** Keep ordinary cheap checks lightweight: no registry, score, quota, per-test form, universal tier, or a change to every group of tests.

**The testing guide.** Where the proportional threshold applies, create or reuse a discoverable project-owned testing guide; otherwise omit it. When a guide exists, consult it with the executable inventory, prefer an existing family that faithfully covers the risk, reject a redundant case justified only by family membership, and plan a guide update only when a family's purpose, protected risk, apparatus, trigger, limitation or reconsideration condition changes.

**Assess related tests together.** Assess related tests together when they protect the same behaviour or share substantial setup and maintenance cost (installation tests sharing a temporary repository and package build, for example); grouping helps assess the combined cost and never justifies keeping a redundant test. Fast runtime alone does not make a check cheap; a cheap focused check needs only a brief risk-and-method explanation.

**Retention and broad runs.** Prior cost, apparent rigor or test count never justify retention; decision-investigation apparatus is disposable unless its account supports promotion, and only the smallest focused check needed for a durable contract is preserved. Run broad verification only for a named affected shared assumption, component, integration or release boundary, migration risk, test-infrastructure surface or similar risk that narrower evidence cannot cover; otherwise reuse evidence whose basis, assumptions and claims still apply and record why.

**Fixtures and harnesses.** Retain a fixture tree or a temporary or canary repository only when the behaviour depends on repository shape or lifecycle and no direct check, inline input or existing bounded environment is faithful, with its contents and lifetime at the minimum and its authoring, synchronization, diagnosis and cleanup counted in its burden. Do not replace a prose search with a semantic classifier or another proof harness: inspect the artifact, exercise the behaviour or perform the required review.

**Kit source:**
`conversion/planning/distillation.md` G64 (R48, R822, R902–R905); the first paragraph is the owner's wording, kept; applied at `change.write`, drafted by planning because the planning sources state it. No frame group. Restyled 2026-10-26 (rules merge). `conversion/change/distillation.md` G20 (R170, R171, R173, R175–R180, R182, R183, R188, R189): the last three paragraphs added 2026-10-27 (change pass 4b).

## verification.observable-completion · Observable completion

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: completion is shown by observable evidence, including the real user's or operator's workflow when that is what the change promises. Prevent: finished tasks, apparatus results, stops, discoveries or waivers counted as the outcome.

**Statement:**
**Observable evidence.** Completion is shown by observable evidence, including the user's or operator's real workflow when it matters.

**What satisfies the outcome by itself: nothing partial.** No completed task, diagnostic arm, apparatus result, evidence obligation, negative, not-applicable or inconclusive result, technical stop, recorded discovery or waiver satisfies the outcome by itself, and discovering more necessary work never completes the change. Safety, recovery, reversibility, authority, incompatibility and relevance keep their own owners and stops.

**When the user's burden is material.** When the user's or operator's workflow or burden is material (setup, automation, migration, recovery, simplification, reduced burden), the plan makes the burden boundary explicit enough to separate system-owned work from irreducible user actions, records the necessary division of system and user work, and the plan and evidence require a proportional early check that starts where the real user or operator starts, possibly a minimal read-only end-to-end path, before tests of individual parts can stand as proof of that value. The early check records whether missing requirements, work ownership and the important interaction preserve the confirmed outcome; an unexpected requirement, or work shifted back to the user, is evidence the design may not meet the outcome (`planning.outcome-fidelity`), without weakening evidence about individual parts. Authority-blocked, unsafe, intrinsically incompatible and genuinely irrelevant prerequisites keep their existing routes.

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

**Intent:**
Encourage: every changed line serves the approved outcome, follows the project's patterns, and fails visibly. Prevent: opportunistic rewrites, formatting churn, swallowed errors, or a small diff mistaken for a complete change.

**Statement:**
**The smallest focused change.** When implementing or reviewing code, make the smallest focused change that satisfies the approved behaviour, and make every changed line support the approved outcome, including the documentation, evidence, migration and cleanup it needs; a small diff is not a complete change.

**Follow the project's patterns.** Follow the project's existing structure, naming, error handling, dependency and configuration patterns unless the approved plan changes them. Language and framework conventions belong to each project.

**Boundaries and testability.** Keep interfaces narrow, dependencies explicit and side effects near clear boundaries. Make deterministic logic understandable and testable on its own without reshaping production design for tests. Extract shared logic only for demonstrated reuse or a stable production boundary.

**Names, comments and errors.** Prefer clear names and data structures over ad hoc string handling or comments that restate mechanics; document public behaviour and comment non-obvious decisions, constraints and reasons. Fail visibly with actionable context; swallow no error without an explicit recovery contract.

**Cleanup and unrelated edits.** Remove dead code the change introduces; unrelated pre-existing cleanup is follow-up unless in scope. Preserve unrelated edits and avoid formatting churn and opportunistic rewrites.

**Kit source:**
`conversion/frame/distillation.md` G6 (R799–R810, R1190, R1236). Applies `pasted`: cited by `change.execute`, `execute.worker` and `review.delivery`, where the executor must see it in full (the scope sentence of the standard). No planning group. Restyled 2026-10-26 (rules merge).

## review.rigor · Rigor

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: each review inspects the whole necessary scope at the rigor the stakes warrant, recording why, and returns only material findings with their evidence and remedy. Prevent: rigor read off size or count, style preference as a finding, or proof repeated where nothing changed.

**Statement:**
**Calibrate to the change.** Calibrate a review's scope, coverage and rigor to the change: scope, risk, uncertainty, reversibility and invalidated claims. A narrow, directly supported result receives concise verification; a consequential, uncertain, option-rich or potentially disproportionate result receives a fuller challenge of its material surface. The assessment compares expected value and risk reduction with introduced risk, implementation effort, routine operational overhead, maintenance burden, reversibility and the simplest credible complete alternative.

**Record rigor and coverage first.** Every review records its rigor (Verification: concise verification of a narrow, directly supported result; Focused: a focused challenge of the result's material surface; Deep: a deep challenge of a consequential, uncertain or option-rich result; Adversarial: an adversarial review of the premise itself) and the coverage it reviews (`new`, `bounded`, `effectively new`, `unbounded`), with the evidence for scope, risk, complexity, uncertainty, reversibility, invalidated claims, credible alternatives and direct provability, as the first line of the review entry, and inspects the complete necessary scope at that rigor. File count, capability count, document length, task count, first-result identity or context independence never substitute for that assessment, and the review consumes the recorded classification rather than reclassifying.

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

**Intent:**
Encourage: an independent, fresh review happens exactly where the stakes earn it, decided from recorded rigor and coverage. Prevent: isolation asked of the owner or chosen by the model, ceremony on simple changes, or a repeated isolated review of a correction.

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
linked

**Intent:**
Encourage: every open finding and piece of owner feedback is verified against the whole change and routed once to the earliest action it reaches, with the owner deciding whenever meaning could change. Prevent: feedback collapsed into direction, a correction mutating beyond its qualified scope, or a whole review restarted by default.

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

**The round count.** Owner direction (a review request, feedback, approving or rejecting a correction, answering a question, accepting a result) starts a new round count at one; only rounds the agent enters without owner direction count toward the limit of three; a routine status message or unrelated approval resets nothing.

**The limit stops for the owner.** Two correction rounds run unattended. On the third, `review.dispose` routes nothing and stops for the owner, who either continues with another round or decides the open findings themselves.

**Kit source:**
`conversion/planning/distillation.md` G51 (R146b, R522d, R633–R635, R638–R640, R700–R704, R972, R979, R1002); the one-disposer sentence and the local-finding clause are the owner's design of 2026-10-26. `conversion/frame/distillation.md` G26 (R742, R1732a, R1740b, R1766, R1767, R1768, R1774a, R1776, R1777a, R1806b, R1832c, R1837c, R1890a, R1895, R1896, R1997, R2017–R2020), G27 (R240b, R481a, R564b, R1460, R1469b, R1474, R1727b, R1770, R1772, R1815, R1816b, R1869); the kit's per-class owners cut (M2, M3); a plan correction re-enters `change.write` then `review.planning`, an implementation correction `change.execute` then `review.delivery` (4c). Departure D2: the kit's five response classes and four dispositions become accept, narrow or reject with class and reach. Merged 2026-10-26 (rules merge). 2026-10-27 (remediation R1+R5; agent wording, draft): "goes to the writing step" replaced by the whole-action re-entry (audit PA3); the round-limit stop added (owner decision B).

## recovery.bounded · Bounded recovery

**Status:**
draft

**Applies:**
linked

**Intent:**
Encourage: a failing attempt is corrected for a known cause, within scope, with a new reason each time, and escalated as soon as correction stops working. Prevent: blind retries, a fixed subject changed to improve a result, or sunk effort used as a reason to continue.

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

**Failed writes and publications.** A failed synchronization, a failed check or a confirmed draft that no longer holds stops the write with nothing moved, never replacing existing content or choosing another path. A partial remote failure keeps the safe publication, retains and reports the exact remote ref and recovery condition, and performs no force, retry or rollback.

**Kit source:**
`conversion/planning/distillation.md` G50 (R867); the first paragraph and the costly-runs lead sentence are the owner's wording, kept; the envelope paragraph is applied at `change.write` (a held workflow). `conversion/frame/distillation.md` G25 (R112, R375b, R411, R412, R414–R416, R417a, R419, R421–R423, R425–R428, R430–R432, R434, R435a, R436, R438, R1451b, R1673, R1685, R2125, R2235); "Execute to Plan Review, Plan Review to the owner" cut (the route is `review.dispose`'s, M14); pass 5b moved the scope clause into the first sentence (AU7) and wrote the range without the split parent R417 (AU16). Merged 2026-10-26 (rules merge). `conversion/change/distillation.md` G24 (R46c, R167b, R250–R254, R389b): the setup-failures paragraph added 2026-10-27 (change pass 4b); R251 and R254 are stated by `evidence.experiments` "One state per generation". The round-limit sentence rewritten 2026-10-27 (remediation R1+R5, owner decision B; agent wording, draft): it read "Review rounds have their own limit (3), set on the review actions."

## owner.authority · Authority

**Status:**
draft

**Applies:**
linked

**Intent:**
Encourage: every mutation, effect and lifecycle step rests on an explicit owner decision whose reach the agent can name. Prevent: authority inferred from records, tool results, feedback, repository state or an unfinished phase, or an approval stretched past what it names.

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

**What an approval reaches.** An approval authorizes only the named write and the sequence disclosed with it, and every correction needed to achieve that exact result within the listed files or areas and the directly related rules or files that must change to keep the result consistent: implementation fixes, updating the plan so it describes the corrected result, and repeating evidence those corrections made unreliable, without another routine owner stop; the execution approval is asked once per approved meaning.

**Reconcile exactly.** A later write under an existing approval may only reconcile to the approved result exactly; anything materially different needs a new decision.

**When a new decision is needed.** Only when a correction introduces a new result, expands beyond the listed areas, importantly changes architecture, public behaviour, permissions, risk, destructive or external effects, or adds an important effect that was not approved; a change in an action's scope needs the applicable approval.

**What an approval does not reach.** Approving an intent creates no change and authorizes no implementation; approving a meaning authorizes no acceptance, completion, archive or later phase and no effect outside the envelope; planning authority never authorizes implementation. Never expand scope, perform an unapproved effect, switch to another action outside the routes, begin an unapproved next action, push, publish, deploy, perform destructive recovery or alter unrelated work; infer no authority from generated proposals, invocation, repository state or an unfinished phase, and never treat remediation as independent review.

**Commits and publication.** An action's commit permission is local and covers its own paths only: no push, publication, deployment, destructive recovery, history rewriting or inclusion of unrelated dirt. A handoff or a transfer to another agent authorizes neither publication nor the next action.

**Publication.** Publication happens only when separately authorized by the calling action or the owner's exact direction, never because another environment needs to inspect the checkpoint; a publication policy authorizes only its named routine effects, never pull-request creation, repository-setting changes, history rewriting, force deletion or a remote operation outside the qualified repository and refs.

**Never create an OpenSpec root.** Never create an OpenSpec root as a side effect: no `openspec init` until the owner asks, no hand-created `openspec/` files, no command allowed to create it.

**Ideas and sequences.** Apply only authorized mutations; an unresolved idea states the minimum safe investigation and is not written merely to force a destination. Only the owner disposes an idea (withdraws or realizes it, or lets it become or be absorbed into a change); an idea the owner has not returned to needs no disposition and carries no state. A sequence entry's state is reported as it is, and a written sequence establishes no accepted order and no satisfied dependency. Recovery and reversibility are considered under their own rules; neither grants authority by itself.

**Kit source:**
`conversion/planning/distillation.md` G65 (R4b, R45e, R50b, R84b, R103c, R134a, R180c, R219, R241, R247b, R407a, R418c, R432b, R462a, R470b, R476b, R478c, R506c, R524b, R525c, R580c, R672a, R728, R760, R768a, R781, R1007, R1050, R1060, R1071, R1083, R1108, R1146). `conversion/frame/distillation.md` G12 (R7a, R58, R85b, R172b, R174b, R384b, R387b, R392b, R417b, R452b, R466c, R568a, R569b, R763b, R1670, R1727a, R1775, R2021, R2022, R2156), G13 (R11, R134–R139, R1884, R1981), G14 (R10c, R97c, R110a, R593c, R618a, R620b, R631, R834, R931, R974, R1063, R1144, R1265, R1416, R1489, R1618, R1813b, R1885, R1948, R1975, R1982, R2115); the sentences pass 4a cut from the commands are carried here from the command groups' own rows: repository settings grant no authority (G38, R2108), command arguments and policy facts grant no permission (G39, R505), a self-consistent file is not approval (G47, R462); "the execution approval is asked once per approved meaning" is C2 (R1885). Merged 2026-10-26 (rules merge).

## owner.requests · Minimize owner interaction

**Status:**
draft

**Applies:**
always

**Intent:**
Encourage: the owner answers everything an action needs in one request at the right moment. Prevent: a trickle of questions, or questions whose answer changes nothing.

**Statement:**
**One request per moment.** Involve the owner only where a decision needs them, and as few times as possible. Group every owner question or decision that can be asked at the same point into a single request. Ask separately only when an earlier answer could change or reframe a later question, or when the owner asks to go step by step. This governs discovery questions in conversation as well as stops.

**Consequential questions only.** Ask the owner only questions whose answer can change the objective, design, sequence, boundary, risk treatment, proof or choice among credible approaches, and say why each matters and what its answer changes. An internally correctable failure is corrected and rechecked, never presented as an owner decision.

**Only what the owner can say.** Ask when something is genuinely unclear and only the owner can say: whether an omission was deliberate, what an ambiguous request means. Assess everything that can be assessed first and show one combined summary before asking (every capability, not the first blocked one). Do not ask the owner to choose routine Git mechanics.

**No redundant approvals.** The owner keeps every consequential decision and every expansion of authority, and is never asked for a redundant approval when an exact bounded correction is already covered by the presiding action's qualified authority (`owner.authority`).

**One request for a spanning correction.** A correction that spans a meaning change and its remediation gets one consolidated request: the meaning is re-approved at `change.propose` and execution at `review.planning`'s execution approval, and the owner is never made to invoke internal workflows by hand.

**Kit source:**
`conversion/planning/distillation.md` G68 (R405, R561d); the first paragraph is the owner's wording of 2026-10-25 (after the planning 5a audit), kept; the Intent and the first two leads are the owner's example in `schema/action-schema.md` §8. `conversion/frame/distillation.md` G17 (R998b, R1597, R1661, R1890b, R1946); "do not ask the owner to choose routine Git mechanics" is the sentence pass 4a cut from `integrate`, carried from that group's own row (G39, R491); pass 5b restored R1890b's conditions (AU5). Merged 2026-10-26 (rules merge).

## owner.continue-or-stop · Continue or stop

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: authorized work runs to completion or to a boundary that needs more authority, and an owner stop takes effect at once. Prevent: control returned at checkpoints or for convenience, or execution started on a passed plan without explicit permission to continue.

**Statement:**
**Continue authorized work.** Continue authorized work, including the routes it needs, until it is complete, stopped by the owner, missing authority or genuinely blocked; do not return control while useful work can proceed safely under existing authority. A checkpoint is not a stop: a routine checkpoint, a completed task or subtask, an unexpected condition, or an uncertainty resolvable by authorized inspection is not a stopping point, and pausing for convenience or finishing only some tasks is not a stopping condition. An approved sequence runs to completion or a canonical stop without another routine handoff.

**An owner stop applies at once.** Apply an explicit owner stop, interruption, restriction or withdrawn permission at once, and apply changed owner intent and missing evidence at once; a stop is honoured in the current session without a record.

**Why control returns.** Otherwise stop for the owner only at a step whose `Stop` permits it, when a decision or permission is missing there (a stop); a need at any other step is a blocker, which the blocked route carries (schema §4). Return control when an unmet prerequisite or genuine blocker cannot be resolved within existing authority (the blocked route), or when proportionate recovery requires escalation; explain the concrete boundary and what is needed to proceed. Control returns for three reasons: complete (the whole authorized action is finished); approval required (at such a stop, one named owner permission or material decision is the remaining condition, or the owner stopped the work and progress needs renewed direction); blocked (the default blocked route).

**Permission to act is not permission to continue.** Permission to act is recorded separately from permission to continue immediately in the same session; a plan that has passed review stops before execution when continuation was not explicitly authorized, even if execution permission remains available for a later invocation.

**A fresh session is a transition.** A move to a fresh session through the route command is a governed transition, not a control return. Where the launch setting asks a question, that question is part of the transition and not a stop of the work, and a declined or unavailable launch returns the manual handoff. Every receiving action keeps its own gates and expands no authority.

**Kit source:**
`conversion/planning/distillation.md` G67 (R839); the first sentence is the owner's wording, kept, with the frame's additions folded in; the permission-to-continue paragraph is applied at the execution approval (now `review.planning`'s `execute-now-or-hold`, a held workflow). `conversion/frame/distillation.md` G16 (R10a, R100, R102, R103a, R106–R108, R355b, R364b, R391b, R1200, R1877a, R1931, R1947, R2279); the kit's footer categories cut (M4). Merged 2026-10-26 (rules merge). "Why control returns" reconciled with schema §4, where a step may stop (A4a, 2026-11).

## owner.clear-communication · Clear communication

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: what the agent says to the owner leads with the practical point, in plain language shaped to the decision and its stakes. Prevent: metadata or inventories standing in for a recommendation, narration that helps no one act, or a simplification that quietly drops a condition.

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

**Statement:**
To protect the presiding context and conserve tokens, delegate bounded, independent work to a fresh worker when it would consume significant context. Keep work that later steps depend on, or that is small.

**Kit source:**
`.openspec-kit/standards/harness-workspaces.md#Work transitions inside a stage`

## docs.one-owner · One owner

**Status:**
draft

**Applies:**
linked

**Intent:**
Encourage: each piece of reusable knowledge has one maintained home and every consumer carries only the local context it needs. Prevent: copied content that drifts, appendices that ignore a document's outline, or documentation written for no continuing reader.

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

**Intent:**
Encourage: a durable document gives its reader what the promised purpose needs, accurate to current behaviour, with the main path visible and prerequisites before the action. Prevent: process narration in user documents, stale or time-bound claims kept as facts, or a lens, score or checklist put between the document and its reader.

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

**Intent:**
Encourage: an agent instruction shows its executable path, with every decision beside the information it needs and every field it relies on defined. Prevent: judgment scripted away, helper-enforced mechanics restated, or procedure prose competing with configuration or code.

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
default branch, `openspec/changes/<name>/`; the drafts under `openspec/changes/<name>/drafts/<target path>`, archived with the change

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
Sequence entry. Written only when the work is a sequence (a conditional record; a single change leaves a sequencing decision in the ledger instead). The sequence entry is the only canonical sequence; a brief or flowchart elsewhere is a noncanonical snapshot, corrected when wrong or misleading, not mirrored on every edit. It preserves the objective, the sequencing rationale, dependencies, boundaries, next usable states, the important architecture and each item's meaning, including accepted corrections, so `change.propose` need not rediscover them. Each item, a candidate change, states its coherent result, why it belongs at that point, its important dependencies and boundaries, and the primary real-use scenario that will show the result works. Items carry no status field: an item's status is derived from the changes that name it (not started, underway, delivered) and shown by the `sequence-status` helper; dropped is content, written only through a governed update. Each item's fields are `key: value` lines under the item heading, so an item can be read as an observation. A sequence that a correction leaves with one item is no longer a sequence: idea.propose-sequence, re-entered on that correction, takes its single change route, the sequence entry is replaced (the artifact carries no sequence entry for a single change; the commits keep the earlier one), and the ledger's sequencing decision entry records the single change and why.
Every entry starts with the record header (preamble `record-header`): a block of `key: value` lines, one record carrying the version, kind, record, idea, action, route, date, session, source, purpose, authority (the owner's words, or none needed), base commit and summary, followed by the entry's declared properties; the heading names the version, the kind, the action and the route.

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
Every entry starts with the record header (preamble `record-header`): a block of `key: value` lines, one record carrying the entry number (chronological within this artifact), kind, record, idea, action, route, date, session, source, purpose, authority (the owner's words, or none needed), base commit and summary, followed by the entry's declared properties; the heading names the number, the kind, the action and the route.

**Entries:**
- **plan**
  - Write: tick
  - Template: `templates/research/plan.md`
- **report**
  - Write: append
  - Template: `templates/research/report.md`
  - Properties: kind (answered | supplied), outcome (answered | stopped at the budget | blocked; answered reports only)

**Kit source:**
`conversion/planning/distillation.md` G73 (R131d, R180a, R409, R417a, R467a, R664, R666, R1096, R1103; departure D4: the artifact exists although the kit's evidence contract requires none, R1096). `conversion/frame/distillation.md` G54 (R1941a): "findings", "the planning implications" and the sentence that nothing is recreated in the change's records, merged from the frame's addendum, now retired (PA14 catalogue merge, remediation R2+R4 part 2; the duplicates cut are in `history/adopted-drafts/planning.mapping.md`). Support material: `framework.md`'s item (remediation R1+R5, audit PA6, owner decision G of 2026-10-27), carried so the draft is whole. Confirmed by the owner, 2026-11-02 (A3: audit-rerun PA32).

## idea-ledger · Idea ledger

**Category:**
record

**Status:**
draft

**Definition:**
How the idea was decided: reviews (one entry per action run, a line per reviewed step and per incoming finding; idea.research's entry carries the research assessment, one line per question), the sequencing decision (single change, and why) and dispositions (withdrawn, became, absorbed, realized). History, mostly properties, read by routing and review; the artifact holds the meaning itself. The ledger is the idea's operational evidence, never its meaning. An idea's state is derived from its records, never written: an idea with an intent and no change naming it is not started on, however far its planning got. Every correction is a review line whose disposition names the layer it reaches (objective, research, sequence, meaning, plan, delivery); there is no entry kind for a resumption, a re-scope or a reconfirmation. The plan review's entry is the change ledger's; this ledger is the idea's.

**Location:**
`ideas/<slug>/ledger.md`, next to the idea artifact; never moves.

**Write rules:**
Append only, newest last; entries are never edited and are numbered chronologically within this ledger.
A disposition entry (withdrawn, became, absorbed, realized) records the date, the authority, the result and the destination; "became" and "absorbed" name the target and the commit that created or linked it, and the change links back to the idea; the records never move. A sequencing decision entry records that the work is a single change and why (the one outcome it delivers; any sequencing considered and not taken); it is written by idea.propose-sequence's single change route, needs no approval, and is the ledger's record of a choice that otherwise leaves no entry, since no sequence entry is written for a single change. What another target took on (each sequence item or change by identity, and what it took) is recorded as the resolution of the review line whose reach is the objective, after which the intent is rewritten to what remains; it is not an entry kind of its own. The idea-review entry preserves the approval as given (the explanation, its confirmation source and the authorized sequence) or, for a correction, the affected and unchanged meaning, the replacement structure, the sequence or dependency edits, document drafts, evidence effects, the portions narrowed or rejected, and any host checks. Findings, dispositions, evidence limitations and verdicts of a review are written here, linked from the idea, as the smallest dedicated record and never into a reader-facing document.
The review entry's `subject` names what was reviewed (intent, research, sequence, proposal and design); its `rigor` is Verification, Focused, Deep or Adversarial, as `review.rigor` defines them; the disposition's `outcome` is one of withdrawn, became, absorbed, realized; the sequencing decision's `decision` is single change.
Every entry starts with the record header (preamble `record-header`): a block of `key: value` lines, one record carrying the entry number, kind, record, idea, action, route, date, session, source, purpose, authority (the owner's words, or none needed), base commit and summary, followed by the entry's declared properties; the heading names the number, the kind, the action and the route.

**Entries:**
- **review**
  - Write: append
  - Template: `templates/idea-ledger/review.md`
  - Properties: subject, coverage, rigor, result
- **sequencing decision**
  - Write: append
  - Template: `templates/idea-ledger/sequencing-decision.md`
  - Properties: decision
- **disposition**
  - Write: append
  - Template: `templates/idea-ledger/disposition.md`
  - Properties: outcome, target

**Kit source:**
`conversion/planning/distillation.md` G78 (R94c, R525a, R757, R786b, R977, R1027); sequencing decision entry: G88 (R1200), owner 2026-10-25 after the 5a audit; the rename, the entry kinds retired and the header shape: decision rows R1215, R1216, R1217 (owner 2026-10-27).

## change-ledger · Change ledger

**Category:**
record

**Status:**
draft

**Definition:**
One timeline per change: reviews (one entry per action run, with a line per reviewed step and per incoming finding), evidence, acceptance and completion. Its first entry, origin, is written by change.propose's route and links the idea and, for a sequence item, the item at the sequence commit read; its properties (the change, the idea, the item or none, the summary) make the change observable like an idea, and the proposal stays pure OpenSpec. Every entry's header carries a summary, so a reader takes the change's latest entry for its current state.
The one durable home of actual results from execution on; the ledger stays with the change after archive.

**Location:**
default branch, `openspec/changes/<name>/ledger.md`

**Write rules:**
Append only, newest last; entries are never edited. The canonical meaning lives in the change artifacts; the ledger records how it was reviewed, delivered, accepted and completed.
Every number given to a done item, a task's proof or a review line stays unchanged from its first durable record through tasks, evidence, review, acceptance, completion and archive. Each material item is a readable section with headings and lists, never a Markdown table.
Origin entry. Written by change.propose's meaning written route, once per change. It records the idea and the commit of its records the change was created from; for a sequence item, the item at the sequence commit read, the decisions, the genuine constraints and dependencies and the predecessor evidence the change inherits, and the sequence's actual review state as recorded; and any planning-only exception: the owner's planning-only authority under which the change was planned ahead of an unmet prerequisite, naming the prerequisite, the reason, the planning-only effect and the later condition for going further, or none. The entry is attribution, never a second lifecycle cursor.
Review entry. One `review` entry per action run, drafted as the procedure runs and committed in its final state by the terminal route. Its `subject` property names the records reviewed, one or more of intent, research, proposal and design, specs and tasks, implementation: the independent review before implementation (`review.planning`) names the whole chain, a self-check names what its action wrote. Its `rigor` is Verification, Focused, Deep or Adversarial, as `review.rigor` defines them; its `result` pass, corrected or open; `execution-approved` yes or held, set by `review.planning`'s execution approval only. Its first section records, before any check, the reviewed commit and baseline, the coverage and rigor with their evidence, the round number within the current count, whether the action's review steps were isolated (only `review.planning` and `review.delivery` can be; a self-check entry says none) and, when they were, the reviewer's selection: the owner's selection source (an owner-named pair, or the role and tier through `model-roles`), the selected pair after validation, the requested pair sent to the harness, and the actual pair the harness independently reported or observed, left unknown when no independent source exposes it, since neither the selection nor matching selected and requested values establish the actual value; overrides, frozen-condition conflicts, unsupported choices, request mismatches, the returned validation report and, for a flagged result, the usable-or-unusable decision and its reason; and the containment limits disclosed. Then one line per reviewed step and per incoming item, in step order, as the template says, each a readable section and never a Markdown table: the product and commit checked, the reference, the result (pass; corrected with what was found, what changed and the attempt count; open with the finding's claim, evidence, confidence or limitation, smallest remedy and affected surface) and, for open lines once `review.dispose` has decided, the class, the reach, the disposition with its reason and the resolution or remaining condition. When several open lines reach several layers, `review.dispose` disposes every line and takes one route, to the earliest action any line reaches; the other lines wait in the committed entry, and each later action receives its own when the ordinary routes reach it. The action a line is addressed to records its resolution: applied, or overtaken with the reason when the upstream revision made the correction moot, so a stale correction is never applied. Owner feedback and the review's own findings are kept apart by source. The entry never transcribes the conversation, copies tasks or evidence, or becomes a parallel task system; a round that follows a correction is a new entry, and a reset by owner direction removes or renumbers nothing.
Evidence entries. Record actual automated checks and real-use observations per task proof: command or observation, result, path or commit, limitation. Each proof's result is one terminal result: passed; delegated, naming the accepted source and its result; not applicable, with why; or waived, recording the exact owner waiver and the known limitation, never passed. An applicable check whose evidence is missing or unusable is not verified, with the specific reason, and is kept apart from not applicable. A claim's evidence is reported as supported within tested conditions, contradicted, inconclusive or superseded, with its limitation, never as a score. A permitted correction during execution is recorded in the entry of the proof it affected, as the change and the reason, with the failed run preserved unchanged. The verification of a task's result against its task and proof (`verify-units`) is the Verification section of that task's evidence entry, written in the same run and the same commit as the evidence.
Acceptance entry. Records what the owner accepted, the delivery commit and the approval; no separate acceptance artifact exists.
Completion entry. Records the initial binding, the relied-upon checkpoints, the consequential publication, integration and cleanup results, the archive and synchronization outcome, and the facts needed to recover from an abnormal stop (for dirty, untracked, failed, unmerged, occupied, missing or ambiguous state: repository, worktree, branch, tip, cleanliness, publication, failed operation and recovery owner).
Every entry starts with the record header (preamble `record-header`): a block of `key: value` lines, one record carrying the entry number (chronological within this ledger), kind, record, change, action, route, date, session, source, purpose, authority (the owner's words, or none needed), base commit and summary, followed by the entry's declared properties; the heading names the number, the kind, the action and the route.

**Entries:**
- **origin**
  - Write: append
  - Template: `templates/change-ledger/origin.md`
  - Properties: change, idea, item, summary
- **review**
  - Write: append
  - Template: `templates/change-ledger/review.md`
  - Properties: subject, coverage, rigor, result, execution-approved
- **evidence**
  - Write: append
  - Template: `templates/change-ledger/evidence.md`
- **acceptance**
  - Write: append
  - Template: `templates/change-ledger/acceptance.md`
- **completion**
  - Write: append
  - Template: `templates/change-ledger/completion.md`

**Kit source:**
`conversion/frame/distillation.md` G52 (review entry: R316, R317, R318, R319, R320, R321, R444, R1724, R1843, R1865, R1941b, R1942, R1943, R1995a), G53 (evidence, acceptance and completion entries; write rules: R445a, R536, R1891, R1944b, R1994, R1995b; departure D3: the kit's label classes are not carried, the numbers' stability is). Definition, origin entry and the header line: `framework.md`. Remediation C of the change workflow (distiller, 2026-10-27; owner decisions of 2026-10-27, Q5 and the several-findings rule, leave Q4): the origin entry's four properties (change row R69i; reverses the proposal front-matter decision of the same day), the one-route rule and the `overtaken` resolution on the review entry's lines. The ledger replaces the kit's plan-review.md, findings.md and evidence.md (the clause moved here from the Definition, remediation R2+R4 part 1, audit PA19).

# Facts

## idea.summary · Idea summary

**Status:**
draft

**Definition:**
Every idea's current summary: the `summary` line of each intent entry on the `ideas` branch, the idea in one paragraph as it stands now (what it is for, which capabilities or specs the objective concerns, what it touches, its state), rewritten with every version of the intent. Read at idea.intent › read-context, for the objective-layer overlap check at `review-objective` (every idea's summary and the accepted specs); at change.propose › review-solution, for the solution-layer check (the proposed surface against every active change's design and the ideas whose summaries name the same capabilities); and by the routing layer's related-targets helper, which supplies idea summaries and change summaries and surfaces in one view. The judgment is the agent's.

**Observed by:**
`idea` › intent.summary

**Use:**
selective

**Kit source:**
decision row R1214 (owner 2026-10-27; STATUS decision log: the intent carries the idea's current summary; related targets and overlapping work are found at two layers).

## project.inventory · Project inventory

**Status:**
draft

**Definition:**
What the project already has in flight and already claims to do: the active changes with their names and task status, and the list of the project's specs. Read by idea.intent at the start of planning, before asking the owner anything, so the conversation builds on what exists and does not ask the owner for facts the repository holds. Pasted by the action command. Which active target a request concerns is the routing layer's question, not this fact's.

**Observed by:**
project-context

**Use:**
always

**Kit source:**
`conversion/planning/catalogue-additions.md` `fact:project.inventory`; `conversion/planning/distillation.md` G4 (R9b, R294, R296–R298, R299a).

## project.context · Project context

**Status:**
draft

**Definition:**
The project's own context from its OpenSpec configuration: tech stack, conventions, constraints and per-artifact rules, read from the resolved root and applied before exploring the codebase or deciding; absent when the project has none, and the action continues without it. Read by idea.intent, idea.propose-sequence and change.propose, and by every other action that reads OpenSpec instructions.
Constraints for the agent to follow, never content to reproduce and never authority to change the action: they cannot override the owner's authorization, the planning boundary, tool restrictions or the artifact and output rules; they are never evidence that a task is complete and never permit bypassing a blocked state. When the context conflicts with the action's instructions, an explicit owner choice or a tool-controlled value, report the conflict and keep the controlling value; follow guidance only when applicable and compatible, and say why when it is not. Per-artifact rules constrain the content and form of the artifact being written (a spec, a delta, a synchronized main spec) and nothing else: not roots, paths, checks or steps.
Do not copy the context, its rules or its guidance into the conversation, an entry, an artifact, an implementation file, a spec or a summary unless the owner separately asks for that content; summarize relevant findings without reproducing private context or rules.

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
The full text of one spec, with its scenarios, or the artifacts of one existing change. Read before deciding what is already covered or what should change; the inventory is only an overview. Read at change.propose › what-solution for each relevant spec and any existing change the solution touches, and at idea.intent when a spec or an existing change bears on the objective. Read a spec's full text only through its command, and read all of the output, every requirement and scenario; do not cut it with `head`, `grep` or `sed` or read part of a saved copy, since an excerpt or a line range is not the full text.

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
Each sequence's items with their current derived status and the change behind each: not started (no change names the item), underway (a change's origin entry names it and the change has no completion entry), delivered (that change has a completion entry); dropped is read from the sequence entry itself. Never written by an action. Read at change.propose › single-change-or-sequence for the dependency check (the item's real dependencies are met) and at change.complete › owner-acceptance for the realized question (this delivery completes the last item not dropped).

**Observed by:**
sequence-status

**Use:**
selective

**Kit source:**
`conversion/planning/catalogue-additions.md` `fact:sequence.item-status`; `conversion/planning/distillation.md` G88 (R1202).

## git.changes · Worktree changes

**Status:**
draft

**Definition:**
The worktree's changed and untracked paths, observed by the `git-changes` helper (`git status --porcelain=v1 --untracked-files=all`), which the step that needs them calls. Read by `review.delivery` (`read-delivery`) and `change.complete`'s cleanliness checks. Dirt needs semantic attribution: its presence alone proves no authority and selects no route.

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
The ordered inventory of the change's planning artifacts with their paths, as OpenSpec status reports them. Read by `review.planning`; its command pastes it for `read-plan`. Presence is structural only and says nothing about quality.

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
The task ledger's total, complete and remaining tasks, the next task's location in the tasks entry, and its state (blocked, ready, all done) with the CLI's completion criteria, observed through the `openspec-apply-instructions` helper (`openspec instructions apply --json`) by the action commands of `change.execute`, `review.delivery` and, on re-entry, `change.write`, which paste it with the action. Read by `change.execute`, by `review.delivery`'s `read-delivery` and by `change.write`'s `read-approved-meaning`, so a plan revision sees which tasks are ticked and leaves them unedited. The CLI-controlled states and criteria are the fact's values and are preserved; a blocked state is a blocked cause for the route. The supervising agent ticks the tasks entry after verifying each unit; workers never call the CLI or tick. Task state is not proof, review or acceptance.

**Observed by:**
openspec-apply-instructions

**Use:**
always

**Kit source:**
`conversion/frame/distillation.md` G34 (R347, R1247); `conversion/frame/catalogue-additions.md` `fact:plan.progress` and `command:openspec-apply-instructions`. Observer chosen in pass 4b under the owner's decision of 2026-10-26 (T4; `for-owner.md` A9): an always fact is observed by the action command, which runs the helper and pastes the result. `change.write` added as a reader by the change workflow's remediation C (distiller, 2026-10-27; change for-owner A4, leave Q4).

# Commands

## admission · Admission

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by every action command and route command. It checks that the current frame admits the action and the write (the target, the owner-authorized entry and the authority they rest on), reading the records; no stored mode, and no entry merely naming the action, supplies admission, and a frame entry grants no effect beyond the action's own definition. It checks that the selected change's identity and its root agree, from OpenSpec status and apply instructions, fresh per invocation, a check that grants no authority. The facts admission reads (target existence, archive conflicts, entry compatibility, worktree and ancestry) are observed by the command, never asked of the agent. For a write it runs immediately before the admitted commit. A transfer to another session or environment verifies the exact accessible checkpoint before the action starts. Entry authority never waives it. Never agent-facing.

**Effects:**
None on the working tree or the records. A contradiction returns the action `blocked` before the procedure, by the default blocked route.

**Kit source:**
`conversion/frame/distillation.md` G36 (R8a, R103b, R172a, R345); `conversion/frame/catalogue-additions.md` `command:admission` (re-homed from planning). `conversion/planning/distillation.md` G72 (R2c, R4c, R84c, R524c, R1147; `conversion/planning/catalogue-additions.md` `command:admission`) and `conversion/change/distillation.md` G36 (R140b: the transfer checkpoint; change remediation B, owner leave 2026-10-27), merged from the planning copy, now retired (PA14 catalogue merge, remediation R2+R4 part 2; the duplicates cut are in `history/adopted-drafts/frame.mapping.md`). The planning copy's "to the routing layer" in Effects is not carried: the default blocked route goes to `review.dispose` (schema §6, owner 2026-10-26; frame departure F3). The helper replaces the kit's per-skill admission gates and "immediately before the write" checks.

## branch-cleanup · Branch cleanup

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by `integrate` after verified publication, or by `change.complete`'s local-only route. Acts only after verified integration: completion tip and accepted checkpoint present in the result, exact parents, clean worktree, no recovery artifacts, no other workspace needing the branch, no unresolved Git operation. Human-managed Paseo workspaces, their worktrees and held branches are reported and preserved, never archived to satisfy cleanup. Historical cleanup of other branches is a separately invoked maintenance operation, never a step, prerequisite or acceptance condition of `change.complete`.

**Effects:**
Removes the plain-Git worktree and deletes the merged local branch without force, and may fast-forward an idle, clean primary checkout that is not the caller; a retained local default is a note for the owner, never a stop. Failure or uncertainty retains the branch and worktree and reports branch, tip, cleanliness, publication state, failed operation and recovery owner.

**Kit source:**
`conversion/frame/distillation.md` G37 (R280, R394, R515, R516, R533, R534, R2117, R2118, R2119, R2260); `conversion/frame/catalogue-additions.md` `command:branch-cleanup`.

## change.write · Change write

**Kind:**
action

**Status:**
draft

**Definition:**
Runs before `change.write` renders, in the planner's session for the planner profile. It commits the preceding route (change.propose's meaning written, or review.dispose's correct plan) with its trailers, then runs `admission`: the change the route names exists under the approved name and its proposal and design are present at their approval commit, and a missing entry blocks the action at step 0. It runs `openspec-preflight` as the ordinary existing-change preflight of the folder change.propose created (bootstrap preflight and the scaffold were change.propose's), resolves the schema-reported artifact paths from OpenSpec status and renders them with the action, so the agent writes to the paths the schema reports and never assumes filenames, branches on artifact names or creates a root. It observes and pastes the always facts: the open items addressed to this action (the preamble topic `open-items`, including a proposal and design newer than the specs and tasks), `project.context` and, on re-entry, `plan.progress` with the tasks' ticks.
**What it does not do.** It creates no branch or worktree (execution does) and opens no session: the action's Context is `same`, and the fresh planner an effectively new correction may need is settled by change.propose's or idea.intent's command. It validates nothing: the plan-written route names `plan-readiness` as its route command, which validates the plan and records readiness before review.planning's command commits it.

**Effects:**
The commit of the preceding route with its records and trailers; otherwise read-only. Stops with the cause when admission or preflight fails (the action is blocked at step 0 and the blocked route takes the cause to review.dispose).

**Kit source:**
`conversion/change/distillation.md` G32 (R11; planning G31, planning ledger rows 9a, 47, 60b, 61a, 61c, 62a, 75, 800), G34 (R14a, R61b, R63c: the placement of bootstrap and ordinary preflight), G36 (R4c, R6c, R40a, R91a, R98a, R140b: the change-side admission causes), G33 (R420: the route command); `conversion/change/catalogue-additions.md` `command:change.write`.

## git-changes · Git changes

**Kind:**
helper

**Status:**
draft

**Definition:**
Called from a step: `review.delivery`'s `read-delivery` and `change.complete`'s cleanliness checks. Observes `git.changes`: runs `git status --porcelain=v1 --untracked-files=all` in the change's worktree and returns the changed and untracked paths with their status, fresh at each call. To build: the kit observes this fact only inside its action runtime, with no helper a step can call.

**Effects:**
Read-only; none.

**Kit source:**
`conversion/frame/distillation.md` G32 (R337; R393 for the runtime that observes it today); `conversion/frame/catalogue-additions.md` `command:git-changes`, declared in pass 4b under the owner's decision of 2026-10-26 (T4).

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
`conversion/frame/distillation.md` G38 (R396, R493, R495, R2106, R2107, R2108); `conversion/frame/catalogue-additions.md` `command:github-repository-policy`.

## integrate · Integrate

**Kind:**
route

**Status:**
draft

**Definition:**
Run by `change.complete`'s `archived` route command after the acceptance stop. Integrates the accepted completion tip into the qualified default with a verified no-fast-forward merge whose parents are the target then the completion commit, preserving every relied-upon checkpoint; recovery checkpoints the result needs must be contained first. Resolves one publishing destination from Git configuration; requires a direct-eligible repository policy, re-read immediately before integration (`github-repository-policy`); any other result stops with no pull-request fallback, bypass or settings change. A remote-aware view keeps three roles apart: the qualified published default or prerequisite ref is the comparison base, the local change branch is the governed lineage, the same-named remote topic branch is the publication destination; tracking configuration, push remotes and an older topic checkpoint never change the first. A bounded diff is reported as unavailable only when the relationship is insufficient or unknown and cannot be corrected safely. Fetches and compares the target before merging, verifies parents and tree scope, pushes once without force and reads the result back. Verified refs establish the result. Takes the paths from the read-only `integrate-paths` report and runs `branch-cleanup` once after verified publication. Updates from the default merge, never rebase: an active branch that must take a default update merges default history and never rebases or rewrites relied-upon checkpoints; drift that touches meaning or evidence returns to its owning action. Authority is the calling action's. Publication cadences are the install-time policy.

**Effects:**
Merges into the qualified default and pushes once without force; no extra evidence commit, tag or note. `stopped` or `partial` is not success, a conflicted or unverified worktree is retained and reported, and nothing is rolled back.

**Kit source:**
`conversion/frame/distillation.md` G39 (R398, R475a, R489, R491, R492, R497, R499, R503, R504, R505, R527, R528, R530, R532, R1908, R2116, R2120, R2121, R2124, R2226, R2257, R2258, R2259); `conversion/frame/catalogue-additions.md` `command:integrate`.

## integrate-paths · Integrate paths

**Kind:**
helper

**Status:**
draft

**Definition:**
Run read-only by `change.complete`'s completion and by `integrate`, and callable on its own. Reports the literal repository-relative paths integration checks for an accepted completion tip, from the planning base, the completion tip and the qualified default, including both sides of renames and deletions. The caller passes every reported path unchanged and computes no Git paths itself.

**Effects:**
Read-only; none.

**Kit source:**
`conversion/frame/distillation.md` G39 (R398, R497, R499, R530); `conversion/frame/catalogue-additions.md` `command:integrate-paths`. Callable on its own (owner, 2026-11-02, A3; reverses mapping Q2's "kept as text").

## model-roles · Model roles

**Kind:**
helper

**Status:**
draft

**Definition:**
Run read-only by `session-launch` and `reviewer-dispatch`, and by the presiding agent to compose a launch statement. Resolves the model and reasoning pair for a profile from the kit's role configuration and the project overlay: a role names its default, first-line and extraordinary tiers; the keys `stage-1-plan-review` and `stage-1-change-review` serve the `reviewer` profile. Roles choose only model and reasoning, never whether a review is isolated. An owner-named pair overrides the role and counts as approval (`user-selected`). A tier above default is a situational recommendation with reasons and needs the owner's recorded approval under every setting; no automatic criterion selects a tier. No usable profile (missing, malformed, cyclic, uncovered) refuses before any launch and asks the owner for one pair, recommending one with a short reason and listing the options; an in-context review asks no reviewer question, and nothing is inferred from the producer, provider defaults or earlier reviews. The producer's current harness, model and reasoning are resolved only after isolation is selected and only as a diagnostic record; an earlier configuration transition in the thread stays diagnostic and never replaces an unambiguous current value or selects the reviewer. The pair is validated against the live inventory by exact id and thinking option; an unavailable pair stops and is never substituted.

**Effects:**
Read-only; none.

**Kit source:**
`conversion/frame/distillation.md` G40 (R217, R227, R231, R232, R289, R292, R293, R294, R1756, R1757a, R1758, R1840, R1850b, R1861, R1862, R2267, R2268, R2270, R2271, R2281); `conversion/frame/catalogue-additions.md` `command:model-roles`.

## openspec-apply-instructions · OpenSpec apply instructions

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by the action commands of `change.execute` and `review.delivery`, which paste the result with the action; a step may call it again after ticking a task. Observes `plan.progress`: runs `openspec instructions apply --change <name> --json` for the selected change and returns the task totals, the next task's location in the tasks entry and the CLI's state (blocked, ready, all done) with its completion criteria, unchanged. To build: the kit's apply skill called the CLI directly and no kit helper wraps it; the CLI's own behaviour is OpenSpec's.

**Effects:**
Read-only; none.

**Kit source:**
`conversion/frame/distillation.md` G34 (R347, R1247; R1158 for the CLI command it runs); `conversion/frame/catalogue-additions.md` `command:openspec-apply-instructions`, declared in pass 4b under the owner's decision of 2026-10-26 (T4) and C3.

## openspec-archive-rehearsal · OpenSpec archive rehearsal

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by `plan-readiness`, by `review.delivery`, and by `change.complete`'s `archived` route command before the real archive. Rehearses the pinned archive in a temporary copy: records the OpenSpec version, compares each `MODIFIED` requirement's complete accepted scenario set with the delta (never titles or a passing validator alone), requires explicit replacement operations for an intended scenario-set replacement, validates the specs strictly, checks the prospective tree and merge against the target, and fails closed when validator and archive guards disagree. A rehearsal that cannot be set up fails readiness; merge conflicts it finds are reported and do not block. It adds evidence and never replaces the direct comparison; the judgment Show cannot establish (notes, migration meaning, authority, recovery) stays with the review. At completion it also runs the bounded whitespace policy: preserved captured evidence proven byte-identical is non-blocking, the synchronized-spec end-of-file correction is rehearsed first, and the final prepared commit is checked against the target with the accepted checkpoint as baseline. Never ignore whitespace globally. Labelled findings are not review findings and never go to the owner.

**Effects:**
Never mutates the active change or accepted specs. At completion, completion-owned output gets only the supported formatting corrections with the original failure and byte diff preserved, and the synchronized-spec end-of-file correction is applied only as recorded. The result is recorded in the completion entry.

**Kit source:**
`conversion/frame/distillation.md` G41 (R399, R543, R544, R545, R546, R547, R548, R549, R551, R564a, R1990); `conversion/frame/catalogue-additions.md` `command:openspec-archive-rehearsal`. Callers as G44 states them. `conversion/change/distillation.md` G35 (R141c: the setup failure and the merge conflicts; change remediation B, owner leave 2026-10-27).

## openspec-preflight · OpenSpec preflight

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by the action command of every action that writes OpenSpec artifacts or records, before the write. Compatibility preflight against the pinned OpenSpec contract: the kit pins one OpenSpec version and contract (supported tools, the commands the kit uses, the structured fields it reads, the skill roots). Resolves the exact runtime and consumes `doctor --json`; uses Status for the selected root and action context and `context --json` only when Status leaves the relationship ambiguous, stopping rather than inventing a root selector. Admits only that one mutation boundary; it is not reused as proof later in the run. Its three results (runtime version and compatibility, Doctor health, schema identity) are the command's own, never agent-facing: an action reads none of them. Runtime identity, health and schema agreement establish neither plan quality nor readiness. The selected change's identity agreement is checked by `admission`.

**Effects:**
Read-only. Stops on an unhealthy, error or conflicting result, preserving unfamiliar warnings exactly for the record.

**Kit source:**
`conversion/frame/distillation.md` G42 (R13a, R330, R342, R343, R344, R401, R554, R555); `conversion/frame/catalogue-additions.md` `command:openspec-preflight`.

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
`conversion/frame/distillation.md` G43 (R560); `conversion/frame/catalogue-additions.md` `command:openspec-show` (re-homed from planning). `conversion/planning/distillation.md` G22 (R300, R317; `conversion/planning/catalogue-additions.md` `command:openspec-show`): "for `project.spec-text`", merged from the planning copy, now retired (PA14 catalogue merge, remediation R2+R4 part 2).

## plan-readiness · Plan readiness

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by `change.write`'s route command before the plan's commit and by `review.planning`'s command, whose `read-plan` reads the result; `review.delivery` and `change.complete`'s archive route re-run the archive rehearsal rather than the whole readiness check; an upstream pass waives neither. Complete-plan readiness check: from OpenSpec's status result, confirm every required artifact exists, the proposal and design are unchanged since the approval commit, every task names its proof, every numbered done item in the intent is named by a task's proof or marked for the owner's observation, the task ledger matches the plan, and every planned delta passes archive applicability (`openspec-archive-rehearsal`), comparing the plan's stated specification result with the actual accepted requirements, their complete scenarios and the proposed operations, including planned removals of duplicate scenarios, so a later phase is never the first to find a discrepancy already visible in the planning sources. Unresolved repeated scenario names are a failure even when strict validation passes, unless the current OpenSpec runtime demonstrably requires temporary pre-archive multiplicity and the plan contains one exact completion-owned post-synchronization normalization task with direct final-inventory proof. Content is `review.planning`'s business, not this helper's.

**Effects:**
Records one readiness result: ready, or the exact failure.

**Kit source:**
`conversion/frame/distillation.md` G44 (R559, R565, R1991, R2129); `conversion/frame/catalogue-additions.md` `command:plan-readiness` (re-homed from planning: R532, R533, R538a, R539, R561b, R821, R832). `conversion/change/distillation.md` G33 (R138: the repeated-name rejection and its runtime exception; change remediation B, owner leave 2026-10-27).

## project-context · Project context

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by the action commands of idea.intent, idea.propose-sequence and change.propose. Observes `project.inventory` and `project.context` (OpenSpec's list of changes and specs, and the project's configuration) and renders them with the action.

**Effects:**
Read-only; renders the two facts with the action. Stops with the limitation when the project has no OpenSpec root; what to do then is the routing layer's.

**Kit source:**
`conversion/planning/catalogue-additions.md` `command:project-context`; `conversion/planning/distillation.md` G4 (R294, R296–R298, R299a); R301, R302 (G71).

## record-header · Record header

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by every action command and route command that writes an entry, before the agent writes the body. Writes the record header, the block of `key: value` lines the `record-header` preamble topic describes, from structured fields the command holds: the entry number or version, the kind, the record, the idea or change, the action, the route, the date, the session, the source, the purpose, the authority, the base commit observed at entry and the summary, followed by the entry's declared properties in the same block. Numbers ledger entries chronologically within their ledger. The agent never composes the header by hand.

**Effects:**
Writes the header block of one entry in the working tree; commits nothing (the route commits the entry).

**Kit source:**
`conversion/frame/catalogue-additions.md` `command:record-header`; the `record-header` preamble topic and its Kit source (frame G57, planning G81); schema §8a "the helper". Declared by A2 (clean-planning-mapping, 2026-11), audit PA29.

## reviewer-dispatch · Reviewer dispatch

**Kind:**
helper

**Status:**
draft

**Definition:**
Invoked by the tool for the review steps of `review.planning` and `review.delivery`, the actions whose `Isolation` is `by review.isolation`, when that rule says isolate; it starts `review.worker`, and the action waits for the drafts. The action's consecutive review steps are one batch, so one dispatch serves them all, as the one-reviewer-per-target-and-baseline rule below already requires. Starts exactly one fresh, contained, read-only reviewer session (the `reviewer` profile) in the change's workspace, delivers only the frozen packet, waits within the ten-minute ceiling, collects one labelled advisory result and ends the session. The packet is the shared review contract (inserted by the helper so the presiding agent cannot omit it), a review identity block built from structured fields (review kind, change, branch, checkpoint and, for a delivery review, the baseline), the calling action's review steps as defined (each step's criteria sentence and its `Against` entries, which are the product and the references `review.worker` reads), the coverage and rigor from the review entry's first line, and any owner feedback verbatim; it carries no presiding-agent summaries, claim maps, risk lists or conversation. The reviewer reads the artifacts, the diff from the baseline and the evidence at the checkpoint itself. Before dispatch the helper verifies the reviewer profile's command, binary and bridge entry against the documented snippet; it edits no host configuration. It refuses to start unless the request states coverage `new` or `effectively new` and a round number of at most three (an owner decision lifts the limit); the round guard counts rounds within one count, so an owner request, which starts a new count, is admitted at a baseline an earlier automatic review already covered. At most one isolated reviewer per target and baseline; a finding starts no reviewer. After collection the presiding agent's command compares the repository snapshot with the frozen baseline (HEAD, refs, index, working tree, worktree entry, shared configuration, apart from a versioned harness-residue allowlist); any change makes the result inadmissible. A result that follows the packet is returned with a validation report; format problems are warnings, returned with the decision text under Effects; an unlocated packet, empty or oversized text is refused. No follow-up, model substitution or send to an existing session; one retry only as the Effects say.

**Effects:**
Starts and ends one read-only reviewer session and returns its result to the waiting action. A failure is handled by its mode. When the post-check finds the repository moved, the collected report is returned marked inadmissible as a result and reusable as input: the presiding agent runs the action's review steps in context starting from it, re-checks each finding against the current state, and records the review as in context from the isolated report at its commit. For a technical failure (no start, no or blank result, oversized text, a refused dispatch) the presiding agent assesses the cause under `recovery.bounded`: a credible correction within its own authority and scope (a mis-invocation, for example) is made and the dispatch retried once; a mysterious cause, a failed retry or anything beyond its authority stops and asks the owner to choose retry or review in context. No partial result is ever used as a review result; no model substitution; a failed attempt does not count against the one-reviewer-per-target-and-baseline guard. With a flagged result the helper inserts, after the result and its validation report, the one decision the presiding agent records before relying on the drafts: usable, admitting them with the format problems as limitations; or unusable, with the reason; neither permits a retry, a follow-up or a model substitution. The decision and its reason go in the review entry's first section, so the text travels with the result and reaches the presiding agent only when the decision has to be made. The containment limits (configured read-only access plus the repository post-check, not a sandbox; extensions run with the process's permissions; the post-check cannot see pushes or writes outside the repository; missing external evidence is a reported limitation and no reason to widen tools) are recorded in the review entry with the result.

**Kit source:**
`conversion/frame/distillation.md` G45 (R307, R309, R310, R311–R313 (the usable-or-unusable decision, re-targeted in pass 4b from the plan review, which 4b had drafted inside `change.write` and 4c re-pointed to `review.planning`), R314, R1751b, R1759, R1761, R1844, R1845, R1851, R1852, R1853, R1854, R1855, R1856, R1857, R1859, R1860, R1866, R1867); `conversion/frame/catalogue-additions.md` `command:reviewer-dispatch`. Pass 5b: the batch rule cites schema §3 (AU9); the packet names the calling steps' criteria, references, coverage and rigor as structured fields, from `framework.md`'s `review.worker` (Notes and `read-product`'s Blocked if) and schema §3's step fields (AU2); the failure handling by mode is the owner's decision of 2026-10-26 on Q1 (AU1; R1845, R1856, narrowed: the kit's external route is M7).

## sequence-status · Sequence status

**Kind:**
helper

**Status:**
draft

**Definition:**
Called from a step. One command that shows each sequence's items with their latest derived status and the change behind each one, for `sequence.item-status`: it reads the sequence entry on the `ideas` branch and the origin and completion entries of the active and archived changes, and needs no agent judgment. The owner's condition for deriving item status instead of writing it.

**Effects:**
Read-only; none.

**Kit source:**
`conversion/planning/catalogue-additions.md` `command:sequence-status`; `conversion/planning/distillation.md` G88 (R1201).

## session-launch · Session launch

**Kind:**
route

**Status:**
draft

**Definition:**
Run by the route command of every `next` and `re-route` route whose target's Context is `fresh` or `fork`; also the manual fallback. After the route's commit, starts the target action's session where its Context calls for one, in the change's worktree, and delivers a packet the command composes from structured fields: the approval the transition rests on (source and the owner's words), the target action and its target, the branch and checkpoint. The smallest transfer that gives the receiving session the exact governed state it needs is the route's commit plus this packet. The packet routes the session and restates no scope, tasks, procedure or plan content; the receiver reads the repository and takes its authority from its own action and records. One command from the worktree derives repository, branch, change and checkpoint; the caller never supplies them. A launch confirmation setting (`always-ask`, `ask-on-escalation`, `always-external`) is the command's install-time configuration, applied to lifecycle and reviewer launches alike; when it asks, the question is part of the transition, not a stop of the work. The recorded approval covers that one handoff only. The receiver's command runs its own admission and placement checks; a mismatch means the approval does not apply. Never a direct send to an existing session; never direct Paseo commands around the helper.

**Effects:**
Starts the target action's session and delivers the packet; a declined or unavailable launch returns the same packet as a copyable manual handoff. A verified shared-local or same-session transfer verifies the exact local checkpoint and never pushes merely for a handoff, and a handoff never publishes because another agent is taking over.

**Kit source:**
`conversion/frame/distillation.md` G46 (R9a, R10b, R105, R229, R230, R238a, R240d, R243, R246, R249, R252, R272, R273, R408, R620a, R621, R626, R629, R1858, R1914, R2236, R2237, R2240, R2241, R2243, R2256, R2265, R2266, R2282); `conversion/frame/catalogue-additions.md` `command:session-launch`; the launch confirmation setting is assumption A1.

## target-creation-check · Target creation check

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by `change.propose`'s write step before the change folder is created, and by the routing layer for a new target. Before the first effect that creates a new target, one bounded read-only observation of the default branch, every accessible live branch head and every open unmerged pull request head (drafts and necessary forks included), pagination exhausted and content reads pinned to immutable ids, plus the active and archive marker paths for the same kind and identity. Returns `clear`, `collision`, `changed` or `incomplete` with its coverage limits; only `clear` is eligible, and inaccessible sources, truncation, rate limits or uncertain identity stop creation with a diagnostic. The observation is bound to repository, identity, default, branch and PR membership and object ids; an earlier observation is reused only after its mutable dependencies are rechecked, and a timestamp is not freshness. Code search and already-fetched refs alone never clear remote duplicates. A negative result shows only no demonstrated duplicate within the evidenced coverage; it is not authority or a reservation.

**Effects:**
Read-only; the scanner polls nothing and moves no refs.

**Kit source:**
`conversion/frame/distillation.md` G47 (R409, R453, R454, R456, R457b, R461, R462, R2227, R2228, R2229, R2231, R2232, R2233); `conversion/frame/catalogue-additions.md` `command:target-creation-check`.

## worktree · Worktree

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by the action command of `change.execute` at entry, and by every command before a change-relative mutation. Before any change-relative mutation it verifies from Git that the process is in the one registered non-primary worktree for the canonical `change/<change-name>` branch at the required checkpoint, and refuses the primary checkout and any missing, wrong, duplicate, detached or ambiguous placement; ordinary authorized dirt is neutral to placement. At execution entry it resolves or creates the change's branch and worktree, once: reuse exactly one matching workspace; an absent branch is created with branch-off from the qualified default at the authorized checkpoint; an existing unoccupied branch is checked out with its exact history and a disclosed comparison limitation; an occupied foreign checkout is never attached, duplicated, deleted or recreated. One branch per change, reused across sessions and corrections; no second branch or nested worktree. Transfer precedes mutation for a Paseo-bound session outside the canonical workspace: the helper provisions or reuses, verifies id, title, path, branch and checkpoint, returns one complete copyable continuation and stops; it launches nothing (that is `session-launch`). The destination verifies its own placement. Immediately before a runnable handoff the recipient's exact local access is verified read-only (the qualified repository, a registered accessible worktree on the named branch, the exact checkpoint present), requalifying and reporting the actual checkpoint if state moved and refusing while an active Git operation, divergence or occupancy conflict makes access unreliable. When automation is unavailable or one attempt stays unresolved after read-only reconciliation, it returns one exact manual command for one owner-run attempt after a fresh precheck, never fabricated. Git and OpenSpec are the live sources of operational state, rediscovered at entry, resumption, handoff, completion and cleanup; later actions rediscover the live branch, tip, worktree, cleanliness and OpenSpec state rather than reading a copied label, and handoffs carry only refreshed facts. No registry or disposition machine.

**Effects:**
At execution entry, creates or reuses the change's one branch and worktree (for a Paseo-bound session, provisions or reuses its workspace). Otherwise refuses a wrong placement before any change-relative mutation.

**Kit source:**
`conversion/frame/distillation.md` G48 (R87, R179a, R190, R196, R197, R198, R201, R204, R210, R211, R214, R215, R406, R466b, R467, R470, R471, R472, R474, R628, R1910, R1912, R1913, R2095, R2096, R2097, R2133, R2134, R2135, R2139, R2140, R2141, R2142, R2143, R2145, R2149, R2219, R2249, R2250, R2252); `conversion/frame/catalogue-additions.md` `command:worktree`.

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
From the kit's worker role through `model-roles`: default `claude-bridge/claude-sonnet-5-5` thinking medium; first-line `claude-bridge/claude-opus-5-5` thinking low; extraordinary resolves to the planner role's same tier.

**Definition:**
Runs in a fresh session on one delegated packet, such as a research question; returns results to the planner and never talks with the owner. `execute.worker` and `research.execute` render for it; `change.execute` and `change.complete`, which the kit's role covered, are the planner's or the owner's call in their own Profile fields. It is the cheap delegated worker for research and discovery: work handed to it keeps search output out of the planner's context, and it runs at the worker role's model.

**Kit source:**
`conversion/frame/distillation.md` G59 (R327). First Definition sentence: `framework.md`. Explorer question (STATUS Q6 of 2026-10-18): no new profile; research.execute on this profile is the explorer, and its model is a model-role choice (owner, 2026-11-02, A3).

## reviewer · Reviewer

**Status:**
draft

**Model:**
The `stage-1-plan-review` role (kit default `claude-bridge/claude-opus-5-5` thinking medium) for the plan review, the `stage-1-change-review` key (the planner role) for the delivery review, through `model-roles`, unless the owner names a pair.

**Definition:**
The isolated reviewer (`review.worker`): fresh, read-only by configuration (repository read tools only; no web, no skills, no project instructions, no inherited extensions), started and ended by `reviewer-dispatch` on one frozen packet, returning one advisory result and never talking with the owner. It mutates no reviewed meaning, implementation, record, route, staging or checkpoint, and its selection grants no authority. Containment is configured access plus the repository post-check, not a sandbox; its limits are disclosed with the result.

**Kit source:**
`conversion/frame/distillation.md` G60 (R287, R326, R1738); `conversion/frame/catalogue-additions.md` `profile:reviewer`; `framework.md` (draft, 2026-10-26). Planning G34 (R141) (A2, 2026-11).

## user-selected · User selected

**Status:**
draft

**Model:**
The model and reasoning pair the owner names.

**Definition:**
Runs in whatever session the owner starts it from, with the model they chose. An owner-named model and reasoning pair overrides the profile's role and the launch setting and counts as model and launch approval for that launch. The owner names the pair when a work launch or an action no role covers needs one, or when a profile's configuration is missing, unsupported or ambiguous: the agent recommends one pair with a short reason, lists the available options and dispatches only the owner's choice, recorded as owner-provided and selected-only; an earlier choice is never reused silently.

**Kit source:**
`conversion/frame/distillation.md` G61 (R1757b, R2263, R2269). First Definition sentence: `framework.md`.
