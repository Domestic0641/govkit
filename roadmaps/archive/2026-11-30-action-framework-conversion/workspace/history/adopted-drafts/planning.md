# Drafts: planning

Drafts for the planning workflow, in `framework.md`'s format: catalogue items (pass 4a, converter, Claude Opus 5.5, 2026-10-25) and the five actions (pass 4b, distiller, Claude Fable 5.1, 2026-10-25; the Rules items drafted then live in `drafts/rules.md` since 2026-10-26). Drafted only from the distillation groups named in each item's `Kit source` (`conversion/planning/distillation.md`) and the ids declared in `conversion/planning/catalogue-additions.md`. Nothing here is accepted design; every item is `draft`. The Information items keep the entry lists, write modes and templates `framework.md` already has, and its Definition and Write rules text; the groups' statements are added to them. The actions and Rules items trace element by element to their groups and rows in `drafts/planning.mapping.md`. Since the PA14 catalogue merge (remediation R2+R4 part 2, distiller, 2026-10-27), every catalogue item is drafted once, whole, in one file: `research`, `project.context` and `planner` here carry the frame workflow's former addenda merged in; the `change` item lives in `drafts/change.md` and the `admission` and `openspec-show` helpers in `drafts/frame.md`, with a one-line pointer here.

# Actions

## idea.intent · Define the objective

**Workflow:**
Planning

**Purpose:**
Explore and define with the owner, in conversation, their concrete practical objective: the problem or opportunity, the owner-visible outcome and who it is for, the numbered definition of done and the measures of success. Approve it, write it as the intent entry, and send it to research. The same action takes in a defect, a documentation or usability finding, an enhancement or a capability idea, with whatever evidence arrived with it, and leaves it approved and recorded: no change created, no implementation authorized, no external effect.

**Context:**
by `idea-ledger` › review.coverage → effectively new: fresh | new: same | bounded: same | unbounded: same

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
- `idea` › intent — `develop-objective`, `write-intent`
- `idea-ledger` › review — `review-objective`, `review-intent`
- `research` › report — `record-evidence` (only when evidence was supplied; a conditional record)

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
Drafted in pass 4b (distiller, 2026-10-25) from `conversion/planning/distillation.md` G1–G12 and G83; element-by-element trace in `drafts/planning.mapping.md`. Context contingency added by the change workflow's remediation C (distiller, 2026-10-27, owner decision AU5 and leave Q4; frame row 267, change rows R28b, R28d; a missing entry reads `same` by schema §6a, owner 2026-10-27, change for-owner Q1). The research report's conditional record on the Records line follows schema §11. A3 (owner, 2026-11-02): the decision boundary in `develop-objective` and `approve-and-pursue-now` (B1 input, tested as B1b's H1, which kept it); proportional spec reading in `read-context` (B1b report §6); the objective-layer overlap dispositions at `approve-and-pursue-now` (walkthrough #4 as amended at A3's plan confirmation); PA20 above.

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
- `idea-ledger` › review — `review-research` (only when research was conducted; the no-research route leaves before it)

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
- `idea` › sequence — `what-sequence`, `write-sequence` (only when the work is a sequence; a conditional record)
- `idea-ledger` › review — `review-sequence` (only when the work is a sequence)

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
- `change` › proposal — `what-solution`, `write-meaning` (only once the meaning is approved; the escapes commit nothing; a conditional record)
- `change` › design — `what-solution`, `write-meaning` (only once the meaning is approved; conditional, as above)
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
    - writes `change-ledger`: origin entry: the idea and, for a sequence item, the item at the sequence commit it was read at, with the decisions, the genuine constraints and dependencies and the predecessor evidence the change inherits, and the sequence's actual review state as recorded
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

# Rules

The 28 rules this workflow drafted (pass 4b, 2026-10-25) live in `drafts/rules.md` since the rules merge sitting (distiller, 2026-10-26; owner decision of 2026-10-26: whole rules, no addenda). Each item there carries the planning Statement merged with the frame workflow's additions, an Intent, the lead-phrase style and a Kit source naming this workflow's groups (G40–G70); `drafts/rules.mapping.md` traces every paragraph and records the duplicates cut. The actions above cite the rules by id; the checker resolves them from `drafts/rules.md`.

# Information

Retired here: the `change` item (Change artifacts) is drafted whole in `drafts/change.md`, its proposal and design entries included (PA14 catalogue merge).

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
`conversion/planning/distillation.md` G73 (R131d, R180a, R409, R417a, R467a, R664, R666, R1096, R1103; departure D4: the artifact exists although the kit's evidence contract requires none, R1096). `conversion/frame/distillation.md` G54 (R1941a): "findings", "the planning implications" and the sentence that nothing is recreated in the change's records, merged from the frame's addendum, now retired (PA14 catalogue merge, remediation R2+R4 part 2; the duplicates cut are in `drafts/planning.mapping.md`). Support material: `framework.md`'s item (remediation R1+R5, audit PA6, owner decision G of 2026-10-27), carried so the draft is whole. Confirmed by the owner, 2026-11-02 (A3: audit-rerun PA32).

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
`conversion/planning/distillation.md` G71 (R258b, R301, R302, R304); `conversion/planning/catalogue-additions.md` `fact:project.context`. `conversion/frame/distillation.md` G35 (R844, R845, R846, R867, R868, R881, R908, R909, R910, R1010, R1011, R1021, R1047, R1048, R1049, R1081, R1082, R1095, R1122, R1123, R1124, R1173, R1174a, R1174b, R1179, R1243, R1244, R1246, R1447b, R1518, R1604, R1631, R1632, R1714, R1717, R1718), merged from the frame's addendum, now retired (PA14 catalogue merge, remediation R2+R4 part 2; the duplicates cut are in `drafts/planning.mapping.md`). Conflict settled (owner, 2026-11-02, A3): one rule with the frame's exception; the owner's separate request permits copying, and nothing else does.

## project.spec-text · Spec text

**Status:**
draft

**Definition:**
The full text of one spec, with its scenarios, or the artifacts of one existing change. Read before deciding what is already covered or what should change; the inventory is only an overview. Read at change.propose › what-solution for each relevant spec and any existing change the solution touches, and at idea.intent when a spec or an existing change bears on the objective.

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

# Commands

Retired here: the `admission` item (Admission) and the `openspec-show` item (OpenSpec show) are drafted whole in `drafts/frame.md`, the frame workflow's, each merged with this file's copy (PA14 catalogue merge).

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
