# Drafts: review

Drafts for the review workflow, in `framework.md`'s format: the catalogue items (pass 4a, done by the distiller in the compressed shape, Claude Fable 5.1 high, S2 of change `draft-review-workflow`, 2026-11-09) and the four review actions (pass 4b, the same sitting). The element-to-row mapping is `drafts/review.mapping.md`. Drafted only from the distillation groups named in each item's `Kit source` (`conversion/review/distillation.md`) and the ids declared in `conversion/review/catalogue-additions.md`. Nothing here is accepted design; every item is `draft`. The two Information items below are `framework.md`'s adopted `change-ledger` and `idea-ledger` items copied whole with this workflow's additions merged in place (design D4: a drafted step, record or route must resolve against the new `review disposition` entry and the `of` property); the mapping's held items H-I1 to H-I4 name exactly what differs, and A4b adopts the differences and adds the Template fields when it moves the drafted templates (`drafts/templates/`) into `templates/`. No rule is drafted here: the five additions to shared rules are held items H-R1, H-R2, H-R3, H-R5 and H-R7 in the mapping, with their exact text, since the owner adopted the rules into `framework.md` and reviews them there.

# Actions

The four review actions, drafted in pass 4b from `conversion/review/distillation.md` Parts A to D, starting from `framework.md`'s cards (the cards' wording is kept where it is the owner's). The default `blocked` and `findings` routes are the preamble's and are not repeated. Every departure from a card is recorded in `drafts/review.mapping.md` with the schema rule it touches.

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
1. observe `read-plan` · Read the chain at the plan commit: the intent with its done items, measures and open questions; the research plan and reports; the proposal and design at their approval commit; the specs, the tasks and the drafted documents; the origin entry, the approvals in the entry headers and the prerequisites the change inherits, read and not re-decided; the readiness result the plan written route recorded; and the earlier review and disposition entries (the open items addressed here, the retained findings, the coverage the disposition set, the limitations and evidence dependencies recorded). Settle coverage from the records (first review: new; after a correction: bounded, or effectively new when the owner approved it so) and rigor from the change's scope, risk, uncertainty, reversibility and invalidated claims, and record both, with the baseline and the reviewed commit, as the review entry's first line. At bounded coverage repeat only the checks the correction invalidated. A readiness defect the route recorded (strict validation, archive applicability, whitespace with an unlabelled finding) is an open line reaching the plan. When the review runs isolated (`review.isolation`), pass the aligned proposed ideas, with their analysis notes, into the worker's packet: the worker does not run the helper (preamble `follow-ups`, "Workers").
   - Ref: rules `review.rigor`, `review.isolation`
   - Produces: `change-ledger` › review
   - Blocked if: a correction classified bounded has replaced the result or its framing, since whether it is effectively new is the owner's to decide and no step here can ask
2. review `objective-sound` · The objective is sound, justified and sufficient for its audience, and unique among existing ideas and active changes (every idea's summary and the accepted specs read); every overlap with an aligned proposed idea (`osgk follow-up list --new-idea`) is managed: taken in, kept separate with the boundary stated, or dropped with the owner's words; its done items and measures of success are observable claims; the intent as approved is the one the plan rests on.
   - Of: `read-plan`
   - Against: `idea` › intent
   - Ref: rules `review.rigor`, `planning.minimum-sufficiency`, `planning.unique-meaning`, `planning.protected-meaning`, `planning.explore-stance`, `routing.follow-up-outcomes`; facts `idea.summary`; helpers `follow-up`
   - Produces: `change-ledger` › review
3. review `research-settled` · The research settles every decision the plan rests on: every open question of the intent answered to the confidence the decision needs, or deferred with a reopening condition that nothing in the plan depends on; the material evidence challenged as the claims it supports require: actual source inspection and claim fit, provenance and freshness, warranted independence and counterevidence, applicability and local proof, the limits of reused evidence, the sources' influence on the credible alternatives, and whether a cheaper faithful method exists; each decision-critical measure has a clear decision meaning, unit, observation boundary, authoritative source and derivation before it is relied on; a planned experiment still justifies its practical value, total effort, cheaper faithful evidence, escalation signal and stop condition.
   - Of: `read-plan`
   - Against: `research` › plan; `research` › report; `idea` › intent
   - Ref: rules `review.rigor`, `evidence.validate-relative-to-claim`, `research.sources-and-depth`, `evidence.reuse-truthfully`, `evidence.least-elaborate-method`, `evidence.experiments`, `planning.explore-stance`
   - Produces: `change-ledger` › review
4. review `solution-follows` · The proposal and design follow from the objective and the research: the outcome serves the objective, credible simpler alternatives were compared across behaviour, dependencies, risk, reversibility, documentation, proof and sequence effects, and the simplest sufficient one chosen without treating fewer files or tasks as sufficient; no other idea or change should absorb this one; no aligned proposed idea is left overlapping it unmanaged; where the user's workflow or burden is material, work shifted to the user and the system-owned alternatives were weighed; the proposal and design are unchanged since their approval commit and, as planning artifacts, meet the documentation requirements and read to the owner as the recommendation, the decisions and the file list, a readable artifact proving nothing about the documentation decision.
   - Of: `read-plan`
   - Against: `change` › proposal; `change` › design; `idea` › intent; `research` › report
   - Ref: rules `review.rigor`, `planning.outcome-fidelity`, `planning.minimum-sufficiency`, `planning.unique-meaning`, `planning.protected-meaning`, `docs.quality`, `planning.explore-stance`, `routing.follow-up-outcomes`; helpers `follow-up`
   - Produces: `change-ledger` › review
5. review `done-items-reached` · Every done item in the intent is reached by the plan and has its proof on a task or is marked for the owner's observation, none dropped or weakened; the plan includes the requirements and prerequisites the confirmed outcome needs, and each material partial or terminal result maps honestly to it; the planned proof per task and the owner's own items are assessed as planned proof, never as observed results, for a clear claim, a proportional and feasible method, an expected result, timing, stable numbering, relationship to material risk and coverage without duplication (the whole plan at coverage new, the affected items at bounded); where the user's burden is material, the planned check starts where the real user or operator starts and precedes any claim that tests of parts prove the whole; a planned change to agent-facing instructions whose claim, live-check plan, faithful mechanical proof or recorded waiver is missing is an evidence gap; an absent object or empty set satisfies no assessment, and nothing is marked passed or accepted before delivery.
   - Of: `read-plan`
   - Against: `idea` › intent; `change` › tasks; `change` › design
   - Ref: rules `review.rigor`, `planning.outcome-fidelity`, `verification.observable-completion`, `verification.proportionate-tests`, `evidence.least-elaborate-method`, `evidence.reuse-truthfully`
   - Produces: `change-ledger` › review
6. review `plan-faithful` · The specs and tasks are a faithful, executable plan: they carry the proposal and design completely, no more and no less, re-reading the writer's own fidelity line rather than repeating it; the specs carry the design's specification-impact statement (no delta when every accepted contract is preserved, a delta per capability the design names), a conflict being an open line reaching the plan, or the meaning when the statement itself is wrong; each task is observable, names its proof, carries the decision-bearing detail of every accepted finding (no vague task, no realization that lives only in a conversation or an external return, no missing draft, no proof obligation omitted, no consequential redesign left to execution) and can be followed by a cheap executor from repository-local sources. Each task is a bounded unit that one worker can carry out and prove alone from repository-local sources, sized for one worker session, with its inputs, dependencies and proof stated. Tasks that can run independently are marked so, and dependent ones are in order. Small related tasks may be grouped. Where a task settles something the design leaves open (the split, the order, the proof), the choice follows the design and the research and changes no meaning. A corrected plan is stable only when every materially affected accepted owner closes, not only the edited files; the documentation decision covers the right owner, every directly affected consumer, a justified treatment for each (need, audience, owner and location, structure and relationships, navigation, followability, synchronized copies, the actions and tasks, the proof) and reasoned "none" results, and the drafted documents are complete; the specs, tasks and drafts, as planning artifacts, meet the documentation requirements, neither assessment proving the other. A heading or label proves nothing about content.
   - Of: `read-plan`
   - Against: `change` › specs; `change` › tasks; `change` › drafts; `change` › design; `change` › proposal; `change-ledger` › review
   - Ref: rules `review.rigor`, `planning.protected-meaning`, `planning.minimum-sufficiency`, `work.delegation`, `docs.one-owner`, `docs.quality`, `planning.explore-stance`
   - Produces: `change-ledger` › review
7. review `envelope-and-sequence` · The effects the tasks need stay inside the envelope the approved design names: no effect delivery needs that no entry covers, no entry so narrow that an ordinary rerun or setup fix falls outside it, no production, destructive, private-data or permission effect covered only by its kind, no task on another host without environment-readiness work before it; the recovery terms of runs that touch real systems, cost money or take time are finite and not over-restrictive; an envelope larger than the one the owner confirmed is a meaning change. For a sequence item, the change still fits its item's result, scope, order and dependencies, and the plan's sequencing question, when the objective turns out to need several changes, reaches the sequence.
   - Of: `read-plan`
   - Against: `change` › design; `change` › tasks; `idea` › sequence
   - Ref: rules `review.rigor`, `roadmap.relationship`, `owner.authority`, `recovery.bounded`
   - Produces: `change-ledger` › review
8. judge `execute-now-or-hold` · Execute now, or hold?
   Only when no line is open. Do not ask the owner: execution follows the approval of the meaning. Answer execute now when the owner approved the meaning that this plan carries and every finding of the reviews was fixed inside that meaning; execution then stays within the effects the approved design names. Answer hold when the owner said "plan only" at that approval and has not since said to start the plan, or when a recorded dependency is unmet. Plan stability alone supplies no execution authority: the authority is the approval of the meaning, and the answer is recorded with the approval it rests on. The answer persists through fidelity and bounded plan corrections; a meaning correction goes back to the owner at `change.propose`, and the approval of the corrected meaning covers execution again. Present the acceptance preview in the reply that reports the result: what execution must prove automatically (each task's proof) and what the owner will later observe or decide (the items marked for them), why each owner item remains necessary, and the task shape the plan takes, inviting feedback or a request for more detail; nothing here is recorded as acceptance, and the preview asks nothing.
   - Options: execute now / hold
   - Ref: rules `owner.authority`, `owner.clear-communication`, `sessions.context`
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
- **blocked** → review.dispose
  - Kind: blocked
  - Decided by:
    - `read-plan`

**Notes:**
The action leaves only by plan passed, hold, the default findings route (an open line) or the default blocked route. Nothing here is this action's own Record except the review entry, so every finding is prior: an open line takes the findings route to review.dispose before `execute-now-or-hold` is reached (schema invariant 14). With `Isolation: by review.isolation` the six review steps run as one batch through review.worker when the rule says isolate, dispatched by `reviewer-dispatch` with the steps' criteria and `Against` entries, the coverage and rigor from the first line and any owner feedback verbatim; otherwise the presiding agent runs them. A flagged result's usable-or-unusable decision and the reviewer's selection are recorded in the entry's Isolation section (`reviewer-dispatch`). A correction routed back by review.dispose re-enters change.write (plan) or earlier; the next pass here is a bounded correction review, in context. The plan passed route's command (`session-launch`) starts execution; the branch and worktree are execution's. Hold is the kit's plan-only choice, an unmet recorded dependency or a declined launch. The task standard at `plan-faithful` (each task a bounded unit one worker can carry out and prove alone from repository-local sources, sized for one worker session, its inputs, dependencies and proof stated; independent tasks marked, dependent ones in order; small related tasks may be grouped; a choice the design leaves open follows the design and the research and changes no meaning) is the owner's decision on HANDOFF §c item 29 (owner, 2026-11-09, for-owner question 1), replacing the distiller's recommendation that the writer's choices be judged only against the design and the tasks entry's rules. The writer's side is held for A4b: change.write's `write-plan` writes the tasks to the same standard and its Purpose stops handing decomposition to the executor, its self-check `review-plan-fidelity` checks the same, and the sizing criterion is stated once beside `work.delegation`, which this step, change.write and change.execute's `next-tasks` cite rather than repeat (review mapping H-K6, H-K7, H-K8). Owner feedback on the plan reaches review.dispose through the routing layer, not this action. Drafted in pass 4b (distiller, S2 of change draft-review-workflow) from G1–G12; the card's six judgments (owner, 2026-10-27) kept.
**Session context.** Resume: the action runs in the planner session, which knows exactly what was written. Its review steps run in a fresh reviewer when `review.isolation` says isolate, and that reviewer is never resumed.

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
1. observe `read-delivery` · Read the delivery at its commit against the review baseline (the plan commit, or the last reviewed delivery commit for a correction): the diff, the tasks with their completion marks as the CLI reports them and their evidence entries, the specs with each delta section, the design, the drafted documents and the documentation decision, the intent's done items, the accepted requirements, the reviewed corrections, and the earlier review and disposition entries (the open items addressed here, the retained findings, coverage, round). Establish from them the approved result the delivery is held to, documentation included. Settle coverage (first complete delivery: new; a later correction: bounded, unless the owner approved the plan it delivers as effectively new, which carries forward) and rigor, and record them as the review entry's first line; security, permission or other high-rigor factors raise rigor, not coverage. Scope the review to the whole delivery at new or effectively new coverage, and to the changed surfaces and the proof that depends on them at bounded. When the change is archived and the open item is an execution correction after a pre-integration check stop, the scope is that correction since the recovery checkpoint only: nothing archived is reopened and acceptance is not re-asked.
   - Ref: rules `review.rigor`, `review.isolation`; facts `plan.progress`, `git.changes`
   - Produces: `change-ledger` › review
   - Blocked if: a correction classified bounded has replaced the result or its framing, since whether it is effectively new is the owner's to decide and no step here can ask
2. review `review-delivery` · Every task is done with evidence that it was done, each incomplete task as the CLI reports it a finding; every accepted requirement and scenario of the specs is implemented as its delta section asks: an added or modified requirement by the delta's text, a removed requirement gone with no code path still delivering it (matches in artifacts, documents or code that serves only the migration note or an added requirement are not evidence of it), a renamed requirement by the unchanged behaviour under its new name without requiring symbols or files renamed; the behaviour and tests match the design's decisions; the code follows the project's patterns; the delivery holds to the reviewed meaning, its authority and its actual prerequisites, without recurring strategy-fit checks; a delivery that changes an accepted requirement or scenario the design said it preserves is an open line reaching the plan; the project's declared pre-integration check is never run here, and no record of a run is checked; for an archived change's correction, the diff since the recovery checkpoint touches implementation files only, and the evidence records a passing rerun of the failing part that change.complete's record names, or says that the record named none and records the tests run instead, with no test run here; in that correction, an edit to the project's integration-check declaration is an open line with the exact difference, unless the owner's approval of that edit is recorded. Intentional omissions (no delta where the design states every contract preserved, an optional design section) are respected, not invented. A follow-up for the change that the delivery carries out is verified with the delivery and settled with `osgk follow-up done`, naming the change and the delivery commit. One it does not carry out stays open for the acceptance stop.
   - Of: `read-delivery`
   - Against: `change` › tasks; `change` › specs; `change` › design; `change-ledger` › evidence
   - Ref: rules `review.rigor`, `verification.by-risk`, `verification.proportionate-tests`, `evidence.reuse-truthfully`, `roadmap.relationship`, `owner.authority`, `planning.explore-stance`; helpers `follow-up`
   - Produces: `change-ledger` › review
3. review `documents-match-plan` · The delivered documents match the plan's documentation treatment: the canonical owner changed as the drafted document says; each affected consumer carries the treatment the plan chose for it, a thin reference with only its justified local context, a justified summary that names its source, or a required synchronized copy; every planned action, owner-consumer relationship, retained local prerequisite or constraint and reasoned "none" was delivered or remains truthful; no omission that delivery exposed is left unplanned. Then the smallest complete set of actual surfaces (every new or materially revised document, affected consumer, changed human or agent entry point, guide, reference, navigation surface, summary, synchronized copy and generated document) meets the documentation requirements: completeness, accuracy and currency; the reader's purpose and next action; preserved conditions and boundaries; organization and progressive disclosure; navigation and links; canonical ownership with justified local content; no unnecessary duplication; followable procedures; consistency across related documents. A checked task, a present link, a named owner, a passing test or conformity with a flawed plan is not proof. A correct link beside a duplicated procedure fails, since deleting the copy and keeping the reference with its justified local content would lose nothing the reader needs; a thin reference that drops a condition the reader must know before acting fails; a justified local summary and a required synchronized copy pass. Material divergence from the drafted document is recorded; after delivery the canonical document owns the result.
   - Of: `read-delivery`
   - Against: `change` › drafts; `change` › tasks; `change` › design
   - Ref: rules `review.rigor`, `docs.one-owner`, `docs.quality`, `verification.observable-completion`
   - Produces: `change-ledger` › review
4. review `outcome-evidenced` · The confirmed outcome is evidenced: each done item in the intent has evidence, independently verified against its task's proof (every item at new or effectively new coverage; at bounded, the affected items, repeating earlier proof only where a changed surface alters the evidence or assumptions it relied on), so completion can present it, the items marked for the owner's observation named (for an agent-behaviour claim, the per-run record shows the observation ran as planned and supports its verdict, failed and invalid runs kept, a waiver recorded as waived); what every material task, apparatus, negative, not-applicable, inconclusive or technical-stop result means for the outcome is explained; the delivery and the combined effect of its corrections serve the objective and the approved plan, each material difference classed as overbuild, a plan defect, a sequence defect, necessary complexity or a proposed separate outcome, and added features, responsibilities, dependencies or lasting complexity the plan did not justify are findings; the evidence per claim is read against the claim, external basis apart from local proof, and what it shows (supported within tested conditions, contradicted, inconclusive or superseded) is recorded apart from implementation correctness, never promoted into value proof or a next action; where the user's burden is material, the recorded check that starts where the real user starts is verified, work shifted to the user is a finding and tests of parts do not prove the whole; a successor that relied on finite recovery stayed inside its envelope; a discovery that needed a plan, scope or authority change followed its route; for a sequence item, whether delivery changed the sequence (priority, order, dependency, boundary or objective) is recorded. Passing tests or ticked tasks justify no lasting complexity.
   - Of: `read-delivery`
   - Against: `idea` › intent; `change-ledger` › evidence; `change` › tasks; `change` › design; `idea` › sequence
   - Ref: rules `review.rigor`, `planning.outcome-fidelity`, `planning.minimum-sufficiency`, `verification.observable-completion`, `evidence.validate-relative-to-claim`, `evidence.least-elaborate-method`, `evidence.experiments`, `recovery.bounded`, `roadmap.relationship`, `planning.explore-stance`, `sessions.context`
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
- **blocked** → review.dispose
  - Kind: blocked
  - Decided by:
    - `read-delivery`

**Notes:**
The action leaves only by delivery passed, the default findings route or the default blocked route. No owner stop: acceptance is change.complete's one ask, reading the evidence this review recorded by the entry numbers the `outcome-evidenced` line names in `of`; what the owner says there is feedback, written as open lines and routed by review.dispose. Every finding here is prior (the delivery is not this action's Record), so an open line takes the findings route to review.dispose: rework for the delivery, correct plan or earlier for what the delivery revealed. Delivery passed is taken only when every line is pass or corrected, so nothing blocks acceptance (no open finding, required correction, unresolved evidence that may invalidate the plan, unbounded return or stale affected claim), the evidence shows the confirmed outcome achieved and no system-owned work was shifted to the user; for an archived change's correction the passing review is what lets completion resume. With `Isolation: by review.isolation` the three review steps run as one batch through review.worker when the rule says isolate (the first complete delivery above Verification rigor, an owner-approved effectively new plan's first delivery, or the owner's request); corrections are reviewed in context. The command observes `plan.progress` through `openspec-apply-instructions` and reads the archive rehearsal's result; the tasks done route records the tests run before its commit and no pre-integration check. The kit's one delivery check is three review steps here (departure D1 of the review mapping): the implementation, the documentation family and the outcome, each with its own line and `Against` set; `read-delivery` and `review-delivery` keep the labels the frame ledger cites. Drafted in pass 4b (distiller, S2 of change draft-review-workflow) from G13–G20.
**Session context.** Resume: the action runs in the planner session, which holds the plan that the delivery is judged against. It never runs in the executor's session. Its review steps run in a fresh reviewer when `review.isolation` says isolate.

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
1. observe `read-product` · Read the packet, then the named product, the references and the diff from the baseline at the checkpoint itself: the artifacts, the evidence, the accepted specs. Nothing else arrives and nothing else is read: no summary, claim map, risk list, evidence index, conversation or return format from the calling session; the reviewer has no git access beyond the checkout it reads.
   A packet that lacks the product, a reference or the criteria is returned unreviewed, as a failed result the dispatch handles.
   - Ref: helpers `reviewer-dispatch`
2. judge `inspect-and-challenge` · Judge each criterion as a claim with evidence: inspect the scoped product and its primary evidence; verify that the claimed result actually occurred; challenge assumptions, alternatives, risks and affected claims, and at Deep or Adversarial rigor apply the explore stance read-only to look for the counterexample. Return only material findings and limitations, each as a numbered line for the calling action's review entry with its source, the target and checkpoint, the claim, the affected surface, the evidence, the confidence or limitation and the smallest remedy, and the limitations of the review (what was not checked and why). Disposition, authorize, route, mutate, write records, stage and checkpoint nothing.
   - Ref: rules `review.rigor`, `evidence.validate-relative-to-claim`, `planning.explore-stance`; steps `read-product`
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
A packet that lacks the product, a reference or the criteria is not reviewed: the worker returns no result and the dispatch handles the failure by its mode (`reviewer-dispatch`), since a worker has only its return route (departure D8). Invoked by the tool: review.planning and review.delivery carry `Isolation: by review.isolation`, and their review steps run here when rule review.isolation says isolate (the first plan review and the first delivery review above Verification rigor, an owner-approved effectively new plan and that plan's first delivery review, or the owner's request). `reviewer-dispatch` composes the packet from the calling action's review steps as defined (each criteria sentence and its `Against` entries), the coverage and rigor from the review entry's first line and any owner feedback verbatim; starts the contained session, waits within the ceiling, collects one result, post-checks the repository and ends the session; a result with format problems goes to the calling action's usable-or-unusable decision; no retry beyond the command's one corrected retry, no follow-up, no substitution. At most one isolated review per target and baseline; one dispatch serves all of the calling action's review steps; a finding starts no reviewer. The review entry it drafts for is the change ledger's in both gate actions (review.planning reads the planning chain too). Drafted in pass 4b (distiller, S2 of change draft-review-workflow) from G21–G24; the card kept, with `read-product`'s "nothing else arrives" and the return's "one result, then the session ends" from the kit's rows.
**Session context.** Always fresh, and never resumed or branched: the review must be independent of every earlier conversation, the presiding agent's and an earlier reviewer's alike. A later round that is isolated gets a new reviewer.

## review.dispose · Dispose of findings

**Workflow:**
Review

**Purpose:**
The one disposer: receive the open findings of any action (by its findings route), owner feedback (already written as open lines) and every blocker (by the blocked route); verify each against the whole change; accept, narrow or reject it; set its class, the layer it reaches and the correction's coverage in this action's own disposition entry; and take one route, to the earliest action any accepted line reaches. No owner stop on a finding's disposition: the owner approved before the write, and a substance correction is approved again in the proposing action. The round limit is the one stop: two correction rounds run unattended, and on the third this action routes nothing and stops for the owner, who continues another round or decides the open findings themselves.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. observe `read-open-items` · Read the open lines addressed here with their source kept apart (a review step's finding; owner feedback written as a line; a blocker, including an execution blocker that says the plan cannot be followed or that names a new follow-up for the change; an open follow-up for the target, with its id and its analysis note) and the records they concern: the intent and its done items, the research, the approvals in the entry headers, the proposal and design, the plan, the evidence, the review entries of this and earlier rounds and the earlier disposition entries (retained findings, the resolutions the addressed actions recorded, applied or overtaken, coverage, the round number within the current count). Every open line of the run is read before anything is decided.
   - Ref: rules `review.rigor`
2. judge `verify-each-finding` · For each line, in order: state the concern, request or alternative; verify its claim against the records; recover the settled decisions and protected meaning it may affect and the evidence, rationale, assumptions, constraints and rejected paths behind them; inspect the current implementation and primary evidence when they bear on it; state exactly what the response would change and every requirement, behaviour, architecture, documentation, dependency, operation, security, permission, migration, recovery, validation, evidence, acceptance, sequence and risk directly affected. Then accept, narrow or reject it with the reason, and record it on the disposition entry: a finding is accepted only for a concrete current consequence (a claim, safety, permission, correctness, recovery or terminal-evidence consequence that makes deferral unacceptable), technical usefulness alone making nothing a prerequisite; a separate valuable outcome is rejected here with its reason and noted as a follow-up for a new or an existing idea (preamble `follow-ups`); optional assurance and a non-useful opportunity are rejected with the reason; owner feedback is accepted or narrowed, never rejected; ambiguous input is clarified by the action that owns it, not guessed. A blocker that claims a safety, privacy, containment or permission problem is first verified as real; a real one is corrected within protected meaning where a safe correction exists, and otherwise goes to the owner at once, through the earliest action whose stop can ask it, without spending correction rounds. When a line nothing in the plan or delivery needs any more (the upstream revision already made it moot) it is rejected as overtaken, with the reason. An unresolved contradiction between authoritative owners prevents any pass. A follow-up for the target is verified as a finding is, and its analysis note is a claim to check, not a result. One that changes the plan is accepted or narrowed, and its correction is routed before execution resumes; the action that makes the correction runs `osgk follow-up done`. One that concerns only the delivery needs no correction here: it stays open for `review.delivery`, and execution resumes by the resume route. One that is wrong or no longer needed is rejected with the reason, and it stays open until the owner drops it.
   - Ref: rules `review.correction-routing`, `review.rigor`, `planning.protected-meaning`, `planning.unique-meaning`, `planning.minimum-sufficiency`, `planning.change-boundaries`, `evidence.validate-relative-to-claim`, `evidence.reuse-truthfully`, `owner.authority`
   - Produces: `change-ledger` › review disposition; `idea-ledger` › review disposition
3. judge `correction-reach` · How far back does each accepted line reach?
   The earliest layer whose result it changes: objective, research, sequence, meaning, plan, delivery; or none, when every line was rejected or overtaken. Class: fidelity (the artifact differs from what was approved; rewritten under the existing approval) or substance (the approved content is wrong; developed and approved again). Ordinary implementation detail the plan already allows is execution's and reaches no plan; a correction within the plan's meaning (tasks, setup, a test method proving the same obligation, ordering, retry or time limits inside the envelope) reaches the plan and routes without the owner; a change to protected meaning reaches the meaning, where the proposing action asks. Coverage: bounded, or effectively new when the correction replaces the result or its framing, proposed here with its reason and taking effect only on the owner's yes at the proposing action, whose yes also covers the fresh planner and the isolated review that follows; a delivery is never effectively new on its own. Produce the exact affected-surface set and the authority each correction rests on; the delivery route needs the plan it corrects to have passed review with `execution-approved: yes`, and without that the correction reaches the plan. Every line is disposed before one route is taken, to the earliest action any accepted line reaches; the other lines wait in their committed entries and reach their actions through the ordinary routes, each addressed action recording the resolution, applied or overtaken with the reason, so a stale correction is never applied. An owner decision, permission or direction a line or blocker needs goes, like any accepted item, to the earliest action whose stop can ask it, and that stop asks it even when its approval is otherwise unchanged; a line reaching the sequence that idea.propose-sequence resolves as a single change is resolved in the sequencing decision entry its single change route writes, since no review step runs on that path. Another target: an overlap or duplicate needs merging, splitting or a boundary correction in another idea or change; fix this change's own side here, and note what the other target needs as a follow-up for it; the other target changes only through its own action. For every accepted line that could change the plan's or the sequence's meaning, classify the sequence impact too. The round: two correction rounds run unattended within one count; when this would be the third, or the same finding returns after its correction, route nothing and stop for the owner with what is still blocking, the corrections tried with their evidence, the options and a recommendation; only the owner's decision to continue past the limit continues the count. A line the owner decides to complete past at this stop is recorded on the disposition entry as waived, with the owner's exact words, the risk stated before the answer and the known limitation, never as passed; the review entry's finding and any unresolved outcome stay unchanged, the waiver clears no other guard, and change.complete conveys the finding and the waiver unchanged at its acceptance stop. A blocker of change.complete whose only need is the owner's decision (an exact waiver of a failed pre-integration check, a resolution of a default-branch conflict that leaves accepted meaning unchanged, a project-configuration fault) reaches no earlier layer: it returns by `resume` to change.complete, whose acceptance stop asks it. Resume's target then is change.complete, as the action that raised the blocker.
   - Options: objective / research / sequence / meaning / plan / delivery / none
   - Ref: rules `review.correction-routing`, `review.isolation`, `review.rigor`, `roadmap.relationship`, `recovery.bounded`, `owner.continue-or-stop`, `owner.authority`, `sessions.context`
   - Stop: only if the round limit is reached without owner direction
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
The target action's command pastes the accepted lines as open items addressed to it; the action runs its whole procedure from the first step, each step confirming the records the items do not touch and remaking the ones they do (preamble `open-items`). The routes to the plan and earlier carry `execution-stop`, which stops a live execution and closes its worker sessions before the target action runs. The disposition is this action's own entry in the ledger of the layer the lines were raised against (the change ledger for a line raised against the change, the idea ledger for a line raised against the idea); the review entry it disposes is never edited, and the action a line is addressed to records the resolution in its own review entry. Resume goes to the action that raised the lines (review.planning, review.delivery or a producing action's self-check, or change.complete for an owner question its blocker raised), which runs again, records each rejected or overtaken line's resolution and takes its ordinary route; it is a re-route whose target is named by the lines' source, since the raising action varies. Rework needs the plan it corrects to have passed review with `execution-approved: yes`; the delivery then returns to review.delivery in context. The effectively-new question is asked by the proposing action's stop, which the correction route's coverage and reason prepare (for-owner Q2). This action carries no review step of its own: its output is dispositions, not protected content. Drafted in pass 4b (distiller, S2 of change draft-review-workflow) from G25–G31; departures D4 (the `resume` route and the `none` reach), D6 and D7 in `drafts/review.mapping.md`.
**Session context.** Resume: findings and blockers are disposed in the planner session, in planning context, whichever session raised them. When no planner session is open, a fresh one reads the records.

# Information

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
Review entry. One `review` entry per action run, drafted as the procedure runs and committed in its final state by the terminal route. Its `subject` property names the records reviewed, one or more of intent, research, proposal and design, specs and tasks, implementation: the independent review before implementation (`review.planning`) names the whole chain, a self-check names what its action wrote. Its `rigor` is Verification, Focused, Deep or Adversarial, as `review.rigor` defines them; its `result` pass, corrected or open; `execution-approved` yes or held, set by `review.planning`'s `execute-now-or-hold` step only: yes when execution follows the approval of the meaning, held when the owner said "plan only" or a recorded dependency is unmet. Its first section records, before any check, the reviewed commit and baseline, the coverage and rigor with their evidence, the round number within the current count, whether the action's review steps were isolated (only `review.planning` and `review.delivery` can be; a self-check entry says none) and, when they were, the reviewer's selection: the owner's selection source (an owner-named pair, or the role and tier through `model-roles`), the selected pair after validation, the requested pair sent to the harness, and the actual pair the harness independently reported or observed, left unknown when no independent source exposes it, since neither the selection nor matching selected and requested values establish the actual value; overrides, frozen-condition conflicts, unsupported choices, request mismatches, the returned validation report and, for a flagged result, the usable-or-unusable decision and its reason; and the containment limits disclosed. Then one line per reviewed step and per incoming item, in step order, as the template says, each a readable section and never a Markdown table: the product and commit checked, the reference, the result (pass; corrected with what was found, what changed and the attempt count; open with the finding's claim, evidence, confidence or limitation, smallest remedy and affected surface) each opening with `of:`, what that line checked. An open line ends in this entry: its class, reach, disposition and the action addressed are written by `review.dispose` in its own review disposition entry, which names this entry and line; nothing is added to a committed line. When several open lines reach several layers, `review.dispose` disposes every line and takes one route, to the earliest action any line reaches; the other lines wait in the committed entry, and each later action receives its own when the ordinary routes reach it. The action a line is addressed to records its resolution in its own review entry's line for the incoming item: applied, or overtaken with the reason when the upstream revision made the correction moot, so a stale correction is never applied. Every review entry names what it reviewed in `of` (entry numbers of this ledger or the idea ledger, or an artifact entry and its version), so a helper can show any entry with its reviews, dispositions and supersessions beneath it. Owner feedback and the review's own findings are kept apart by source. The entry never transcribes the conversation, copies tasks or evidence, or becomes a parallel task system; a round that follows a correction is a new entry, and a reset by owner direction removes or renumbers nothing.
Evidence entries. Record actual automated checks and real-use observations per task proof: command or observation, result, path or commit, limitation. Each proof's result is one terminal result: passed; delegated, naming the accepted source and its result; not applicable, with why; or waived, recording the exact owner waiver and the known limitation, never passed. An applicable check whose evidence is missing or unusable is not verified, with the specific reason, and is kept apart from not applicable. A claim's evidence is reported as supported within tested conditions, contradicted, inconclusive or superseded, with its limitation, never as a score. A permitted correction during execution is recorded in the entry of the proof it affected, as the change and the reason, with the failed run preserved unchanged. The verification of a task's result against its task and proof (`verify-units`) is the Verification section of that task's evidence entry, written in the same run and the same commit as the evidence.
Review disposition entry. Written by `review.dispose`, one entry per run, committed by the one route it takes: its `of` names the review entries and line numbers, and any blocker, it disposes; one section per line records the disposition (accepted, narrowed or rejected) with the reason, the class (fidelity or substance), the layer reached (objective, research, sequence, meaning, plan, delivery), the action addressed, the affected surfaces and the authority the correction rests on, apart from the reviewer's advice, which stays on the review entry; the entry's `reach` is the earliest layer any accepted line reaches, or `none` when every line was rejected or overtaken; the entry records the round number within the current count, the coverage set for the correction (bounded, or effectively new as proposed, which takes effect on the owner's yes at the proposing action), whether a live execution was stopped and at which commit, the one route taken and the other open lines still waiting. The review entry it disposes is never edited.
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
  - Properties: subject, coverage, rigor, result, execution-approved, of
- **review disposition**
  - Write: append
  - Properties: of, reach, coverage, round, route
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
The adopted item of `framework.md`, copied whole (design D4 of change `draft-review-workflow`); the additions are the review workflow's: `conversion/review/distillation.md` G31, G56 (R66c, R67c, R285b; R165b; R53g, R146n, R184, R169a, R389, R543, R771a; R698a, R703a, R752a, R757–R760); the owner's direction of 2026-10-27 (reviews filed under what they review; the review template's "filled by review.dispose" sentence); HANDOFF §c items 7, 11, 14 (review part), 30; `conversion/review/catalogue-additions.md`. Held item H-I1 and H-I2 in `drafts/review.mapping.md` name every difference from the adopted text; the Template field of the review disposition entry is added by A4b when it moves `drafts/templates/change-ledger/review-disposition.md` into `templates/`. Adopted text: `conversion/frame/distillation.md` G52 (review entry: R316, R317, R318, R319, R320, R321, R444, R1724, R1843, R1865, R1941b, R1942, R1943, R1995a), G53 (evidence, acceptance and completion entries; write rules: R445a, R536, R1891, R1944b, R1994, R1995b; departure D3: the kit's label classes are not carried, the numbers' stability is). Definition, origin entry and the header line: `framework.md`. Remediation C of the change workflow (distiller, 2026-10-27; owner decisions of 2026-10-27, Q5 and the several-findings rule, leave Q4): the origin entry's four properties (change row R69i; reverses the proposal front-matter decision of the same day), the one-route rule and the `overtaken` resolution on the review entry's lines. The ledger replaces the kit's plan-review.md, findings.md and evidence.md (the clause moved here from the Definition, remediation R2+R4 part 1, audit PA19).

## idea-ledger · Idea ledger

**Category:**
record

**Status:**
draft

**Definition:**
How the idea was decided: reviews (one entry per action run, a line per reviewed step and per incoming finding; idea.research's entry carries the research assessment, one line per question), the sequencing decision (single change, and why) and dispositions (withdrawn, became, absorbed, superseded, realized). History, mostly properties, read by routing and review; the artifact holds the meaning itself. The ledger is the idea's operational evidence, never its meaning. An idea's state is derived from its records, never written (the helper that reads a target's state, H6 in `docs/rule-mechanics.md`, derives it from the committed entries): an idea with an intent and no change naming it is not started on, however far its planning got. Every correction is a review line whose disposition names the layer it reaches (objective, research, sequence, meaning, plan, delivery); there is no entry kind for a resumption, a re-scope or a reconfirmation. The plan review's entry is the change ledger's; this ledger is the idea's. Its writes are the record template's and the route's.

**Location:**
`ideas/<slug>/ledger.md`, next to the idea artifact; never moves.

**Write rules:**
Append only, newest last; entries are never edited and are numbered chronologically within this ledger.
A disposition entry (withdrawn, became, absorbed, superseded, realized) records the date, the authority, the result and the destination; "became", "absorbed" and "superseded" name the target and the commit that created or linked it, and the change links back to the idea; the records never move. A sequencing decision entry records that the work is a single change and why (the one outcome it delivers; any sequencing considered and not taken); it is written by idea.propose-sequence's single change route, needs no approval, and is the ledger's record of a choice that otherwise leaves no entry, since no sequence entry is written for a single change. What another target took on (each sequence item or change by identity, and what it took) is recorded as the resolution of the review line whose reach is the objective, after which the intent is rewritten to what remains; it is not an entry kind of its own. The idea-review entry preserves the approval as given (the explanation, its confirmation source and the authorized sequence) or, for a correction, the affected and unchanged meaning, the replacement structure, the sequence or dependency edits, document drafts, evidence effects, the portions narrowed or rejected, and any host checks. Findings, dispositions, evidence limitations and verdicts of a review are written here, linked from the idea, as the smallest dedicated record and never into a reader-facing document.
The review entry's `subject` names what was reviewed (intent, research, sequence, proposal and design); its `rigor` is Verification, Focused, Deep or Adversarial, as `review.rigor` defines them; the disposition's `outcome` is one of withdrawn, became, absorbed, superseded, realized; the sequencing decision's `decision` is single change, and its `of`, when it resolves a review line, names that review entry and line.
**Disposition entry.** The `outcome` is one of withdrawn, became, absorbed, superseded, realized. Every disposition entry carries the "Other open items" section (`routing.close-with-a-trace`, "Other open items"): how each open follow-up for the idea was settled, the owner's answer for each unconfirmed follow-up the idea raised, and what became of each open review line. A withdrawn, absorbed or superseded entry also carries the trace table (`routing.close-with-a-trace`) and is written by the **withdraw** or **route elsewhere** route of the idea's own action. A became entry and a realized entry are written by the routes that already write them (`change.propose`'s **meaning written**, `change.complete`'s **archived**) and need no trace.
Every review entry names what it reviewed in `of` (entry numbers of this ledger, or an artifact entry and its version), and each of its lines opens with `of:`, what that line checked. An open line ends in its entry: its class, reach, disposition and the action addressed are written by `review.dispose` in its own review disposition entry of this ledger, which names the entry and line; nothing is added to a committed line, and the action a line is addressed to records the resolution (applied, or overtaken with the reason) in its own review entry's line for the incoming item. A line reaching the sequence that `idea.propose-sequence` resolves as a single change is resolved in the sequencing decision entry its single change route writes, since no review step runs on that path.
Review disposition entry. Written by `review.dispose`, one entry per run whose lines were raised against the idea, committed by the one route it takes: its `of` names the review entries and line numbers, and any blocker, it disposes; one section per line records the disposition (accepted, narrowed or rejected) with the reason, the class (fidelity or substance), the layer reached (objective, research, sequence, meaning), the action addressed, the affected surfaces and the authority the correction rests on; the entry's `reach` is the earliest layer any accepted line reaches, or `none` when every line was rejected or overtaken; the entry records the round number within the current count, the coverage set for the correction (bounded, or effectively new as proposed), the one route taken and the other open lines still waiting. It is not the disposition entry, which records the idea's outcome.
Blocker entry. Written by the `blocked` route of an action that works on the idea (preamble `blocked-route`). It names what stopped and its exact unmet condition, the step that stopped, what would unblock it, each correction tried and its result, the best explanation, the options and a recommendation; one consolidated request when new authority is needed; its `safety` mark when a privacy, permission, safety or containment failure stopped the work. `review.dispose`'s review disposition entry names the blocker in its `of`.
Every entry starts with the record header (preamble `record-header`): a block of `key: value` lines, one record carrying the entry number, kind, record, idea, action, route, date, session, source, purpose, authority (the owner's words, or none needed), base commit and summary, followed by the entry's declared properties; the heading names the number, the kind, the action and the route.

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
The adopted item of `framework.md`, copied whole (design D4 of change `draft-review-workflow`); the additions are the review workflow's: `conversion/review/distillation.md` G31, G57 (R66c, R67c, R285b, R779; R165b); the owner's direction of 2026-10-27; HANDOFF §c items 7, 11, 14 (review part), 30, 43 (a); `conversion/review/catalogue-additions.md`. Held items H-I3 and H-I4 in `drafts/review.mapping.md` name every difference; the Template field was added when A4b moved the drafted template into `templates/`. Merged at adoption (roadmap item A4b): the routing mapping's H-R3 (`superseded` and the passage "Disposition entry."), the review mapping's H-K2 (`of` on the sequencing decision; the sentence on it is agent wording) and H-K3 (the blocker entry, declared on both ledger items; agent wording from the preamble topic `blocked-route`). Adopted text: `conversion/planning/distillation.md` G78 (R94c, R525a, R757, R786b, R977, R1027); sequencing decision entry: G88 (R1200), owner 2026-10-25 after the 5a audit; the rename, the entry kinds retired and the header shape: decision rows R1215, R1216, R1217 (owner 2026-10-27).

# Commands

## execution-stop · Execution stop

**Kind:**
route

**Status:**
draft

**Definition:**
**On a correction that reaches the plan or earlier.** Named by `review.dispose`'s routes revise objective, more research, revise sequence, revise meaning and correct plan. When the change is being executed as the route is taken, the transition stops the live execution before the target action's command runs: it ends the executor's worker sessions and leaves the delivered work and its evidence entries as they stand; a ticked task is never undone here, since the revised plan adds the tasks that unwind delivered work. It discards only the stopped units' own uncommitted edits, which are gone with their sessions; the delivered work, the ticks and the evidence entries, the stopped units' drafted entries included, stay as they stand, and the ordinary transition commit records them, each stopped unit's entry with the outcome it had and, where the revision changed or removed its task, a Result saying the plan revision superseded it; the disposition line names the stopped units. It reads whether the execution is live from the change's worker sessions, through `session` `find`. It has no effect when nothing is executing. The commit is the ordinary transition commit; this command adds only the stop.

**Effects:**
Ends the worker sessions of a live execution of the change; discards the stopped units' own uncommitted edits and nothing else, keeps the delivered work, the ticks and the evidence entries as they stand for the transition commit, and records on the review disposition entry that execution was stopped, at which commit and which units were stopped; nothing when no execution is live.

**Kit source:**
`conversion/review/catalogue-additions.md` `command:execution-stop`; `conversion/review/distillation.md` G30 (R735d, R72a, R732); STATUS decision log 2026-10-26 (night), route commands on any route (first use named by the owner); `framework.md` `review.dispose` Notes; HANDOFF §c item 30.
