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
   - **Read before you ask.** This card's facts hold the project's active changes and specs, its context, every idea's summary and the proposed ideas. Read in full, with their scenarios, the specs and existing changes the objective rests on, rather than the inventory line; for a very large spec, read the requirements that match the objective with their scenarios, and say so.
   - **Must-haves and nice-to-haves.** Separate them with the owner. A done item is a must-have when the objective is not achieved without it. Every other done item is a nice-to-have, which a solution may leave out for a stated reason. Mark each done item as one or the other.
   - **Overlap, found up front.** Compare the objective with every idea's summary, the active changes and the proposed ideas. Bring forward only those that align with it, connect to it or overlap it, and say how. Leave the others unmentioned (`routing.follow-up-outcomes`, 'Proposed ideas'). For each overlap, recommend how it is managed; for an existing idea or change, the always-on rule `routing.primary-idea-first` applies.
   - **What you decide.** Decide everything inside the owner's stated outcome and recommend a default for it; ask the owner only about choices that would change the objective's shape: its outcome, boundaries, done items or measures.
   - **An idea left at its intent.** For an idea the owner leaves at its intent for now, settle the objective, the evidence and its limits, the likely value, the boundaries and the open points; alternatives and a recommendation wait for change.propose.
   - **A sound objective.** Before the stop, check the objective against this list. Correct what falls short when the correction stays inside what the owner has said, and raise the rest at the stop.
     - (a) It states the actual problem or opportunity, the owner-visible outcome and the audience it serves.
     - (b) It states the boundaries and non-goals, and the constraints and assumptions it rests on.
     - (c) Every done item and every measure of success is one observable claim that says who observes it, and every done item is marked must-have or nice-to-have.
     - (d) It is the smallest complete objective (`planning.minimum-sufficiency`).
     - (e) It is unique among the existing ideas and targets, and every overlap is stated with how it is managed.
     - (f) The evidence at hand, the assumptions, and any alternatives and costs already developed are stated, with the limits of the evidence and what it does not show.
     - (g) The open questions are what research should settle, each marked now or deferred.
     - (h) The owner can read it without knowing the kit.
   - Ref: rules `planning.explore-stance`, `planning.minimum-sufficiency`, `planning.protected-meaning`, `routing.follow-up-outcomes`; facts `project.inventory`, `project.context`, `project.spec-text`, `idea.summary`, `follow-ups.new-ideas`; helpers `openspec-show`
   - Produces: `idea` › intent
2. judge `approve-and-pursue-now` · Approve and pursue now?
   - **What to present.** Present one finished objective, with the recommended defaults, as the intent entry would record it, with its likely value, and say that approval creates no change and authorizes no implementation or external effect. Show it in prose adapted to the owner and the idea, never as files.
   - **The pattern.** The stop follows the pattern of `planning.protected-meaning`. For an objective, the meaning `planning.protected-meaning` protects is this shape; its wording and the other details are the agent's under the approval, and the rule's new approval is needed for a change to the shape.
   - **Leave for now.** The owner may approve the entry and leave the idea at its intent for now: the entry is written and committed exactly as for pursuing it, and the action ends there.
   - **Rare paths.** Three paths are rare: route the idea to an existing idea or target that it overlaps, withdraw it, or split the work with an item of another idea's sequence. When the owner weighs or chooses route elsewhere or withdraw for an idea that has committed records, or before you propose a split, print `./osgk rule routing.close-with-a-trace` and show its trace table at this stop, before the choice is final. The withdraw route refuses a close that lacks its disposition entry.
   - Options: approve and pursue now / approve and leave for now / revise / route elsewhere / withdraw
   - Ref: rules `owner.authority`, `owner.clear-communication`; facts `follow-ups.raised`; steps `develop-objective`
   - Stop: always
   - Ask: approve the intent entry as it would be written, including its open questions and which are deferred, or approve it and leave the idea at its intent for now, or route the idea to an existing target instead of writing; for an overlap with an item of another idea's sequence, withdraw this idea or split the work.; and answer the follow-ups listed. Recommend one.
3. act `write-intent` · Write the intent entry exactly as approved; its Open questions name what research should settle and which the owner deferred.
   - **Compare.** Then compare the written entry with what the owner approved: content, boundaries and effects. A material difference stops everything that would follow; repair it where the repair stays inside the approved outcome, boundaries, done items and measures; otherwise return to `approve-and-pursue-now` for a new decision, then compare again.
   - **Self-check.** Fill the entry's Self-check section: no later review covers the intent, so this section is its fidelity proof, and the route refuses the entry while the section is empty.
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
Context same: the `review-objective` step runs in this session before the approval (2026-10-26: the Review field replaces the separate `check-objective` step and its stop; findings that change what is presented are raised at the approval). It dispatches no reviewer unless rule review.isolation says so (the owner asked) and never calls its result independent assurance; isolation never depends on the idea's size or novelty alone. Investigation in the Explore stance is input to the objective, not a review. The `review-intent` step is the intent's fidelity proof; both lines go to the action's review entry, committed by the pursue now route.
Context is `same` except for a correction that review.dispose classified effectively new and the owner approved, which gets a fresh planner: the contingency reads the coverage on the review entry whose line was routed here, in the idea ledger or, for a line raised against the change, in the change ledger, pasted with the open items (owner, 2026-11-02, A3: audit-rerun PA20). The Context field names `idea-ledger` only because the parser reads one record in a contingency; the schema's form names the routed entry in either ledger, by `idea-ledger` or `change-ledger` › review.coverage (schema §6a; A4a, 2026-11), and the field takes that form once the parser reads it (roadmap item C1); a first run has no such line, and a missing entry behind a Context contingency reads `same` (schema §6a, owner 2026-10-27). The owner's yes at the approval covers the fresh planner and the isolated review after it.
"revise" at `approve-and-pursue-now` returns to `develop-objective`; it is not a route. There is no park and no resumption (owner, 2026-10-27): the pursue now route and the left for now route (owner, 2026-11-15) each commit the written intent and any supplied report, and left for now ends there and writes no state; an idea with an intent and no change naming it is not started on, however far its planning got, and planning never adopts or promotes it; the owner returns to it when they choose, through the routing layer, at whichever action its records call for, and every action re-reads the idea's records on entry, so no state is written. Carrying a relationship to other ideas (related targets, merging, splitting, folding) is the routing layer's (owner, 2026-10-24), and the owner disposes an overlap with another idea's sequence at the approval stop (owner, 2026-11-02, A3): a withdrawal drops the idea and records nothing, and a split's planning operations are approved there; a split and every overlap scenario follow `routing.primary-idea-first` and `routing.close-with-a-trace`; this action covers one idea's own path, with one escape (owner, 2026-10-25): at the approval stop the owner may route the idea to an existing target it overlaps, before the intent is written; the route commits nothing then, and `routing.primary-idea-first` takes it from there. A route elsewhere that writes the disposition has nothing left to route, because the other target already holds the content: routing reports the close, names that target and the commit, and enters no action. Abandoning an idea before anything is written needs no route.
Drafted in pass 4b (distiller, 2026-10-25) from `conversion/planning/distillation.md` G1–G12 and G83; element-by-element trace in `history/adopted-drafts/planning.mapping.md`. Context contingency added by the change workflow's remediation C (distiller, 2026-10-27, owner decision AU5 and leave Q4; frame row 267, change rows R28b, R28d; a missing entry reads `same` by schema §6a, owner 2026-10-27, change for-owner Q1). The research report's conditional record on the Records line follows schema §11. A3 (owner, 2026-11-02): the decision boundary in `develop-objective` and `approve-and-pursue-now` (B1 input, tested as B1b's H1, which kept it); proportional spec reading in `read-context` (B1b report §6); the objective-layer overlap dispositions at `approve-and-pursue-now` (walkthrough #4 as amended at A3's plan confirmation); PA20 above.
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
   - **Spikes and experiments.** A spike or investigation the conversation suggested is a research question with its budget and stop condition; a proposed experiment first passes the experiment gate. Before you propose an experiment, print the gate: `./osgk rule evidence.experiments`.
   - Options: some now / none, the evidence resolves it / none now, questions deferred
   - Ref: rules `research.sources-and-depth`
   - Produces: `research` › plan
2. judge `plan-questions` · For each question, first fix the decision it serves, its scope, the authority and evidence permitted, and which record will own the result; then choose the smallest course that resolves it, with a budget and a stop condition.
   - **Alternatives and experiments.** Credible alternatives are developed only where evidence can distinguish them; a controlled experiment is chosen only when cheaper methods cannot answer the decision and the gate admits it, and its gate record goes in the plan.
   - **Where each question is answered.** Then decide where each question is answered. Same context only for small questions, or questions whose answers the next steps depend on, with little output; otherwise a fresh session, because search output in this context pushes the planner's own instructions back; several in parallel for independent questions. Record the choice per question in the plan.
   - Ref: rules `research.sources-and-depth`, `research.credible-choices`, `evidence.least-elaborate-method`, `work.delegation`
   - Stop: only if the cost or time of the planned research is significant (an experiment, paid runs, external access, or many fresh sessions)
   - Ask: approve the research plan: its questions, budgets and stop conditions, and any experiment the gate admitted
   - Produces: `research` › plan
3. observe `conduct-here` · Answer the questions kept in this context yourself, within each one's budget and stop condition, as research.execute would, and draft a report entry per question. For a simple plan that is every question, and no worker is started.
   - Ref: rules `research.sources-and-depth`, `evidence.validate-relative-to-claim`, `evidence.exploratory-vs-confirmatory`
   - Produces: `research` › report
4. delegate `delegate-research` · Hand each delegated question, or independent group of questions, to a fresh research.execute session and wait.
   - **Before the first launch.** Before the first launch, print how sessions are started, waited for and read: `./osgk session help`, and `./osgk rule sessions.launches sessions.waiting sessions.owner-questions sessions.orchestration sessions.context sessions.route-kinds`.
   - **The packet.** Each unit receives its packet from the plan: the question, sources and methods, budget and stop condition, and what to return.
   - **The worker.** The worker never reframes the question and never talks to the owner.
   - Invokes: `research.execute`
   - Passes: `research`: the plan entry's packets for this unit
   - Expects: `research`: report entries, one per question, each answered, stopped at the budget or blocked; `follow-ups`: the follow-ups the worker drafted, if any
   - Then: `review-research`
   - Blocked if: a unit returns nothing usable
5. review `review-research` · the research is complete for the decision it serves, one line per question of the plan: each answered to the confidence the decision needs within its budget, or deferred with its reopening condition; key claims spot-checked against their sources, observed kept apart from inferred, contradictions resolved or flagged; no material gap.
   - **Incomplete.** A question that came back incomplete is a corrected line: another round is planned at `plan-questions` with what is still open and why the last round did not settle it, within the round limit; repeating a round the same way is not a new round.
   - **At the limit.** At the round limit, or when the cost passes the plan's threshold, the line stays open.
   - **The objective in question.** A result that puts the objective itself in question is an open line whose reach is the objective, recorded with what the evidence showed: the default findings route takes it to review.dispose, which routes it to idea.intent (this action has no backward route).
   - Of: `conduct-here`, `delegate-research`
   - Against: `research` › plan; `research` › report; `idea` › intent
   - Ref: rules `review.rigor`, `research.sources-and-depth`, `evidence.validate-relative-to-claim`, `evidence.exploratory-vs-confirmatory`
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
    - writes `research`: report entries drafted at `conduct-here` or returned by research.execute
    - passes `idea`: intent

**Notes:**
The plan is the action's Record because every completion leaves one: questions with their course and packets, "no research needed" and why, or the deferred questions and what would reopen them (owner, 2026-10-21/25). It is drafted before any delegation and committed by the terminal route, with the reports and the review entry. A corrected line at `review-research` (the round came back incomplete) returns to `plan-questions` for the next round inside this action, within the round limit; it is not a route. The framework's `conduct` and `another round` routes to research.execute are carried as the delegate step: a return route's caller is a delegate step and the planner's session waits (schema §3, §6; owner, 2026-10-21). The research assessment is the lines of `review-research`, one per question (owner, 2026-10-27; it was a separate `assess` step and assessment entry). "Objective in question" is an open line whose reach is the objective: the default findings route takes it to review.dispose, which routes it to idea.intent; it no longer travels forward to change.propose (owner, 2026-10-27, revising Q1 of 2026-10-25). There is no unproductive stop and no park (owner, 2026-10-27, revising Q2 of 2026-10-25): at the round limit, or when the cost passes the plan's threshold, the line stays open and review.dispose stops for the owner, who chooses another round with a changed plan or to proceed on the evidence at hand with the limitation recorded as the line's resolution.
Drafted in pass 4b (distiller, 2026-10-25) from G13–G15 and G84.
**Session context.** Resume: it runs in the planner session, which holds the objective that was just approved. The research itself goes to fresh workers when it is large, so that search output stays out of the planner's context (`research.execute`).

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
   - Ref: rules `planning.change-boundaries`, `planning.minimum-sufficiency`
2. judge `what-sequence` · Develop the sequence with the owner, from the approved objective and the research: the minimum viable sequence of bounded candidate changes that reaches one owner-visible functional outcome for its audience.
   - **Verify.** Verify each item's result, the order and the real dependencies, the strategic boundaries, the important architecture, each item's primary real-use proof, the current evidence and the work already active.
   - **Keep from the research.** Keep from the research the source-shaped alternatives, the material external influence with its external-versus-local limits, and the narrowing rationale; consume earlier evidence as input and revalidate it.
   - **Compare.** Compare with the simplest credible sequence and record why this one is recommended.
   - **Keep each item short:** enough to understand what it will do, never its proposal, requirements, design or tasks. The sequence entry is the only canonical sequence; a brief or diagram elsewhere is a snapshot.
   - **A sound sequence.** Before the stop, check the sequence against this list. Correct what falls short when the correction stays inside the approved objective, and raise the rest at the stop.
     - (a) Every item has a result, a scope, a real-use scenario and its dependencies, and at least one key research finding.
     - (b) The order follows real dependencies.
     - (c) The simplest credible sequence was considered.
     - (d) Every proposed idea that aligns with the sequence is brought forward, with how its overlap is managed (`routing.follow-up-outcomes`, "Proposed ideas").
     - (e) The entry is readable to the owner, and material that another record owns is linked, not copied.
   - Ref: rules `planning.explore-stance`, `roadmap.sequencing`, `planning.minimum-sufficiency`, `planning.change-boundaries`, `planning.outcome-fidelity`, `planning.protected-meaning`, `evidence.reuse-truthfully`, `routing.follow-up-outcomes`; facts `project.context`
   - Produces: `idea` › sequence
3. judge `approve-sequence` · Approve the sequence?
   - **What to present.** Present the whole conditional journey as the sequence entry would record it, so the objective, the sequencing rationale, the dependencies, the boundaries and each next usable state are easy to understand: each item with its result, scope, real-use scenario and dependencies; the simpler sequence considered and why this one is recommended; which item to start with.
   - **The pattern.** The stop follows the pattern of `planning.protected-meaning`.
   - Options: approve and start now / revise
   - Ref: rules `owner.authority`, `owner.clear-communication`; steps `what-sequence`
   - Stop: always
   - Ask: approve the sequence entry as it would be written; choose the first item.; and answer the follow-ups listed. Recommend one.
4. act `write-sequence` · Write the sequence entry exactly as approved, with the first item marked as the owner chose.
   - **No status.** Items carry no status: an item's status is derived from the changes that name it.
   - **Findings.** A fidelity finding on the written entry is corrected here without a new approval; a finding that changes the sequence re-enters `what-sequence` and is approved again.
   - **Self-check.** Fill the entry's Self-check section; the route refuses the entry while the section is empty.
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
An item's status is never written: it is derived from the records (not started when no change names it; underway when a change's origin entry names it and the change has no completion entry; delivered when that change has a completion entry) and shown by the `sequence-status` helper; dropping an item, or changing an item's result, scope or order, is a governed update that re-enters this action for the owner's approval, and every review checks whether the change still fits its item (rule `roadmap.relationship`). A single change leaves no sequence entry: the sequencing decision entry records the choice, and change.propose's "several after all" route comes back here. "revise" at `approve-sequence` returns to `what-sequence`; it is not a route. Feedback on the sequence, the research or the objective goes to review.dispose (one Stage 2, 2026-10-26).
Drafted in pass 4b (distiller, 2026-10-25) from G17–G21 and G86. The sequence's conditional record on the Records line follows schema §11.
A2 (2026-11): `review-sequence` gained the readability and link clause and Refs `planning.explore-stance`, `planning.protected-meaning`, `docs.one-owner` (G91: R140c, R143, R144, R480, R483, R484, R953, R975, R1001).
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
   - **Read first.** Before deciding what is already covered or what should change, read each relevant spec in full with its scenarios and the artifacts of any existing change the solution touches; the inventory is only an overview. A conflict between what the project does and what an accepted spec says is surfaced for the owner, never settled silently.
   - **Specification impact.** From that reading, settle the specification impact as part of the design: whether the change preserves every accepted behaviour contract, so no delta is written, or which capabilities change behaviour, so a delta per capability will be written; a marker or a bare assertion is not the statement, its rationale against the accepted requirements and scenarios is.
   - **A sequence item.** For a sequence item, stay inside the item's result and scope and the sequence's boundaries.
   - **Compose before building.** Before adding functionality, look for what the project and its upstream tools already provide, and compose it rather than recreating it. Before you wrap or extend an upstream tool, or duplicate behaviour that exists, print the conditions: `./osgk rule planning.compose-existing`.
   - **Who does the work.** When the owner prescribes who does the work and with which model, or asks you to design that, print `./osgk rule sessions.orchestration`.
   - **Overlap of the solution.** Compare the files and state the solution may change with every active change's (`./osgk active-change-paths`), and with the ideas whose summaries name the same capabilities. Compare the proposed ideas (`./osgk follow-up list --new-idea`) with what the owner wants this change to do, and bring forward only those that align with it, connect to it or overlap it (`routing.follow-up-outcomes`, "Proposed ideas").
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
   - Ref: rules `planning.explore-stance`, `planning.minimum-sufficiency`, `planning.outcome-fidelity`, `research.credible-choices`, `planning.protected-meaning`, `evidence.reuse-truthfully`, `planning.change-boundaries`, `routing.follow-up-outcomes`; facts `project.spec-text`, `project.context`; helpers `openspec-show`, `follow-up`, `active-changes`, `active-change-paths`
   - Produces: `change` › proposal; `change` › design
2. judge `single-change-or-sequence` · Single change or sequence item?
   - **Several after all.** If developing the solution shows that the objective needs several sequenced changes, route to idea.propose-sequence ("several after all") instead of proposing one change; the sequence question is otherwise decided before this action and recorded in the ledger's sequencing decision.
   - **A sequence item.** For a sequence item: the meaning stays inside the item's result and scope and the sequence's boundaries, its real dependencies are met, read from the derived item statuses the `sequence-status` helper shows (or the owner's planning-only authority names the unmet prerequisite and the later condition), and its open questions are settled. For a sequence item, first print `./osgk rule roadmap.relationship roadmap.sequencing`.
   - Options: single change / sequence item / several after all
   - Ref: facts `sequence.item-status`; helpers `sequence-status`
3. judge `approve-meaning` · Approve the meaning?
   - **What to present.** Present the solution as the proposal and design will record it, in prose and shaped around what the owner must decide. The stop follows the pattern of `planning.protected-meaning`. Include each of these:
     - concrete before-and-after meaning for each intended change;
     - the problem, the explored direction and the important design decisions with the alternatives rejected;
     - the governing sequence item or the standalone objective;
     - the specification impact (every accepted behaviour contract preserved, or the capabilities whose deltas will be written);
     - how each must-have done item in the intent will be reached, and which nice-to-haves are left out;
     - the credible baseline and what was removed or routed;
     - and the effect envelope, which is protected meaning: every effect delivery may need beyond editing, building, testing and recording inside the approved paths, per host or environment, with production, destructive, private-data and permission-changing effects named one by one for the owner's explicit approval.
   - **What approval does.** State what approval does: the change's branch and worktree are created, the change folder is created there and the proposal and design written, review follows, and execution starts by itself once the plan passes review, inside the effect envelope, when every review finding was fixed inside the approved meaning; the owner may say "plan only" with the approval, which holds the reviewed plan until the owner starts it; a finding that needs a change of meaning comes back to the owner; approval authorizes no implementation before the plan has passed review and no effect outside the envelope.
   - **Follow-ups at this stop.** Every open follow-up for the idea is settled here: taken into the change's proposal and design, pointed at another target, or dropped in the owner's words. None is passed on to the change. Only an idea with a sequence, which stays open until the sequence is realized, keeps a follow-up that belongs to a later item or to the sequence itself, and the stop names the item or the sequence.
   - **Proposed ideas.** List also the proposed ideas brought forward: those the change would take and, for each other one that overlaps the solution, how the overlap is managed.
   - **The close.** Approving closes the idea, with the disposition became: the answers are recorded in its "Other open items", and the orphaned follow-ups (`./osgk follow-up list --orphaned`) are listed, each with a recommendation to drop it or to point it at a target that will take it.
   - **Rare paths.** Two paths are rare: the owner routes the idea to an existing target that the solution overlaps, or withdraws it because the objective or its solutions are unwise or unjustified. When the owner weighs or chooses either, or for an overlap with an item of another idea's sequence, print `./osgk rule routing.close-with-a-trace` and show its trace table at this stop, before the choice is final. The withdraw route refuses a close that lacks its disposition entry.
   - Options: approve and start now / revise / route elsewhere / withdraw
   - Ref: rules `owner.authority`, `owner.clear-communication`; steps `what-solution`
   - Stop: always
   - Ask: approve the proposal and design as they would be written, including the effect envelope, and the target name; or, before anything is written, route the idea to an existing target the solution overlaps, or withdraw it because the objective or its solutions are unwise or unjustified; for an overlap the solution review found, the owner's disposition of it.; and answer the follow-ups listed. Recommend one.
4. act `write-meaning` · Once the owner has approved:
   - **run helper `worktree`**, which creates the change's branch `change/<name>` from the qualified default at the commit this action observed, with its one worktree, or reuses them;
   - **then create the change folder** under the approved name inside that worktree and write the proposal and the design whole, exactly as approved: the proposal pure OpenSpec; the design with its Decisions, the specification impact, the files and state it may change, the documentation result where material, and the Effect envelope.
   - **Self-check.** End the design with a section `## Self-check`: what you checked against the list in `what-solution`, what is uncertain, and how the written proposal and design differ from what the owner approved. The route refuses the change while that section is empty.
   - **Records.** Nothing is written to the sequence entry: for a sequence item, the change ledger's origin entry is what makes the item underway. Write that entry here, in the worktree, and the idea's `became` disposition in the primary checkout: the route commits what this step wrote, fills in the commit of the disposition's `target`, and writes no entry itself.
   - **Frozen.** Both artifacts are frozen until a review routes a meaning correction back; a fidelity finding re-enters here without a new approval.
   - **Work in the worktree.** Once a change has its worktree, run every command that reads or writes the change inside that worktree, and name the change's files by their paths there. The change's records are written only there: no planning action writes the change on the default branch.
   - **Follow-ups.** Then settle the follow-ups as the owner answered at `approve-meaning`: run `osgk follow-up done <id>`, naming the new change and its commit, for each one the change's proposal and design take, whether it was for the idea or a proposed idea; the design names the id of each one, as a link. `point` or `drop` the others as answered.
   - **Where the idea's drafts go.** The idea's drafts (its `became` disposition and the follow-ups it settles) are written in the primary checkout, the idea's place, even when `osgk follow-up done` runs from the change's worktree; the route's command reads each draft from the checkout it was written in.
   - Ref: helpers `worktree`, `follow-up`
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
    - writes `change-ledger`: origin entry, in the change's worktree on `change/<name>`: the idea and, for a sequence item, the item at the sequence commit it was read at, with the decisions, the genuine constraints and dependencies and the predecessor evidence the change inherits, and the sequence's actual review state as recorded; and any planning-only exception or the owner's "plan only", or none
    - writes `idea-ledger`: disposition entry (outcome became: the new change and the commit on `change/<name>` that created it; the records stay on the `ideas` branch, committed there without a checkout (schema §7), and the change links back), with its 'Other open items' (`routing.close-with-a-trace`); written in the primary checkout, with the idea's other drafts, even when `osgk follow-up done` runs from the change's worktree, and the route's command reads it there (`write-meaning`)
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
Two escapes at `approve-meaning`, before anything is written (owner, 2026-10-25): "route elsewhere" when developing the solution shows the idea overlaps an existing idea or change, so the owner sends it there; the route passes the intent and research as evidence, `routing.primary-idea-first` enters the existing target's action, and this idea is closed as absorbed, with its trace, once that target has committed what it took (owner, 2026-10-21/24, M8). A route elsewhere that writes the disposition has nothing left to route: routing reports the close, names the target and the commit, and enters no action. "withdraw" when the solution shows the objective or its solutions unwise or unjustified; the withdrawn disposition records why and what was learned. Review comes after the proposal is written and cannot prevent the write; these escapes can. "revise" at `approve-meaning` returns to `what-solution`; it is not a route. A correction from review.dispose re-enters with the open items as input and the procedure runs whole: a fidelity line is a rewrite under the existing approval, which `approve-meaning` does not re-ask when what was approved is unchanged; a meaning line is developed again and approved again (schema §6b). Context is `same` except for a correction review.dispose classified effectively new and the owner approved, which gets a fresh planner: the contingency reads the coverage of the change ledger's review entry whose line was routed here, pasted with the open items; a first run has no such entry and the absent entry means `same`, never a block at step 0. The owner's yes at the approval covers the fresh planner and the isolated review after it. The specification impact (every accepted behaviour contract preserved, or the capabilities whose deltas will be written) is part of the design and approved with the meaning; change.write writes the specs accordingly and raises a line reaching the meaning when writing them shows the statement wrong. A written sequence alone supplies no approval and proves no prerequisite met; the origin entry is attribution, not a second lifecycle cursor (rule `roadmap.relationship`). The effect envelope's fields are in the design (Information `change`, Write rules); the Ask names what the owner must weigh. "several after all" leaves mid-procedure, before anything is written. There is no park (owner, 2026-10-27; Q3 of 2026-10-25 closed as "no home"): the owner either approves, and the proposal and design are written, or does not, and nothing is written; no approved meaning is carried outside the change folder, and when the owner returns to an idea whose meaning was never written the solution is developed and approved here again from the current records. A research review line that put the objective in question has already reached idea.intent through review.dispose by its reach, so this action does not raise it (owner, 2026-10-27, revising Q1 of 2026-10-25). The owner disposes overlap introduced by the solution at `approve-meaning` (owner, 2026-11-02, A3); routing to an existing target, every write to another idea's records, and routing for every overlap scenario, including a change already written that a new idea then affects, are the routing layer's (owner, 2026-10-21/24; roadmap item A6).
Drafted in pass 4b (distiller, 2026-10-25) from G22–G26 and G87. Context contingency and the specification-impact statement added by the change workflow's remediation C (distiller, 2026-10-27, owner decision AU5 and leave Q4; frame row 267, change rows R28b, R28d, R44, R69m; a missing entry reads `same` by schema §6a, owner 2026-10-27, change for-owner Q1). The proposal's and design's conditional records on the Records lines follow schema §5. The `review-solution` step replaces the separate `check-solution` step (2026-10-26).
A2 (2026-11): `review-solution` gained Refs `planning.minimum-sufficiency` and `planning.explore-stance` and the later-item clause (R601c); `what-solution` the spec-conflict sentence (frame rows 877, 1091); the Purpose the planning-only sentence (frame rows 819a, 912a); `review-meaning` rests on decision row R1221.
A3 (owner, 2026-11-02): the solution-layer overlap dispositions at `approve-meaning` (walkthrough #4: "If decision to split then both should be updated or the sequenced idea should be marked withdrawn and superseded by two standalone ideas/changes").
Item P (owner, 2026-11-17, placement decision, option 3: `roadmaps/action-framework/placement-decision.md`; change `adopt-placement-decision`, design D1): the change forks when its meaning is approved. `write-meaning` runs helper `worktree` and writes the folder in the change's own worktree, and the route commits there; before P the folder was created on the default branch and the branch and worktree came at execution. The step creates them, not the route's command, because the folder is written before the route commits it (schema §1, §3). Re-entry and an interrupted first run reuse the change's own branch.
**Session context.** Resume: the conversation that developed the objective is the input to the meaning. Fresh only for a correction classed effectively new, where the earlier reasoning must not be inherited. The older planner session is then closed only on the owner's yes that names it.
