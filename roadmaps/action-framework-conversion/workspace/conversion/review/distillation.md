# Distillation: review

Pass 3 (distiller, Claude Fable 5.1 high, S2 of change `draft-review-workflow`, 2026-11-09, after the pass 2b commit `9bb33e6e`), under brief §8. Every ledger row whose destination is an action, rule, fact, information, command, profile or preamble element is in exactly one group below; the `routing-layer:` rows are grouped as held in Part E. Each group names its destination, the surviving statement the draft will carry, the rows absorbed, what was cut and why, and any departure from the kit (`departure:`). Rows classified to actions of other workflows (`change.complete`, `change.write`, `change.execute`) are grouped in Part E with no surviving statement. A group that adds to an item already in `framework.md` names the item and states only what the item does not already say, as a **held item** for A4b (design D4, conversion adjustment 3); a group whose rows the item already states says so and adds nothing. Part H cites or absorbs every group the planning, frame and change distillations hold for the review actions (adjustment 1). The groups were written from the rows, read after the pass 2b commit, not from `framework.md`'s cards; a card is cited only where its wording is the owner's.

Vocabulary: the surviving statements use the framework's names only. The plan is the specs, the tasks and the drafted documents; the meaning is the proposal and design; a line is one item of a review entry; a correction is a line `review.dispose` accepted and routed, received as an open item (preamble `open-items`); the disposition is `review.dispose`'s own `review disposition` entry. The kit's Preflight, Stage 1, Stage 2, packet, `plan-review.md`, `findings.md` and `evidence.md` appear only in the ledger.

Dedup rules applied (§8): one place per duty; two actions make a rule, one action makes step text; enforced is not stated; conditions survive, prose does not; specs inform wording and are not copied; every statement says who observes, judges, does or asks.

## Part A. `review.planning`

#### G1 · `action:review.planning/purpose`

**Surviving statement.** The independent review of the whole planning chain once the plan is written, before execution: a series of judgments across the full shape of the plan, each reading whatever records it needs (the intent, the research, the proposal and design, the specs and tasks and the drafted documents, read at the plan commit), not one step per record. Reached from the plan written route for a first plan and a corrected plan alike, or by the owner's request for a review. Report findings and decide nothing about them; when nothing is open, ask the owner once per approved meaning to execute now or hold.

**Rows.** R2a, R8a, R181, R183a.

**Cut.** "Apply-ready" and "complete" (the plan written route commits only a plan `plan-readiness` passed); "Change Initiate, Change Update" as sources (one writer, `change.write`, M14); "without creating another lifecycle phase" (motivation).

#### G2 · Context, profile and isolation of the two gate reviews (`action:review.delivery/context`; `review.planning` by the same decision)

**Surviving statement.** Context: same, the planner's session that approved the meaning; Profile: planner; Isolation: by `review.isolation`, so the review steps run in `review.worker` when the rule says isolate and the action waits for the drafts. The delivery review is reached in the planner's session through the tasks done route; a fresh planner when none can take it is the route command's fallback, not this action's setting.

**Rows.** R146a, R393a, R587b (delivery). `review.planning`'s values rest on the same decision (M14: "each `Context: same`, `Profile: planner` and `Isolation: by review.isolation`"); no review row states them for the plan review, since the kit's plan review ran in the session that wrote the plan.

**Cut.** "Execute's `start --entry osgk-change-review` returns the delivery packet" (the route's command, `session-launch`, G52); "or starts a fresh labelled planner" (the command's fallback); "dispatched from that session and its result returns to it" (`reviewer-dispatch`, G45).

#### G3 · `action:review.planning/step:read-plan` (observe) and its Blocked if

**Surviving statement.** Read the chain at the plan commit: the intent with its done items, measures and open questions; the research plan and reports; the proposal and design at their approval commit; the specs, the tasks and the drafted documents; the origin entry, the approvals in the entry headers and the prerequisites the change inherits, read and not re-decided; the readiness result the plan written route recorded; and the earlier review and disposition entries (the open items addressed here, the retained findings, the coverage the disposition set, the limitations and evidence dependencies recorded). Settle coverage from the records (first review: new; after a correction: bounded, or effectively new when the owner approved it so) and rigor from the change's scope, risk, uncertainty, reversibility and invalidated claims, and record both, with the baseline and the reviewed commit, as the review entry's first line. At bounded coverage repeat only the checks the correction invalidated. A readiness defect the route recorded (strict validation, archive applicability, whitespace with an unlabelled finding) is an open line reaching the plan. Blocked if: a correction classified bounded has replaced the result or its framing, since whether it is effectively new is the owner's to decide and no step here can ask.

**Rows.** R13, R52c, R53d, R62a, R72e, R185b, R186c, R205a, R214a, R274c, R599; Blocked if: R69e, R608c.

**Cut.** "a helper refusal, limitation or usage text never changes coverage, and `revision` is not a coverage value" (read-delivery says the same: a rule sentence, held item H-R2 on `review.rigor`); "roadmap trace, dependencies, overlap, history, mutation scope packet" (the origin entry carries the trace, overlap is `routing-layer:related-targets`, the packet dissolves into the records, M4); "selects context-integrated or isolated Stage 1 or Governance current-state confirmation" (`review.isolation` decides from the recorded facts; the frame is the routing layer's); "record its status, paths and detail in `plan-review.md`" (the entry's first line, G12); "do not require current roadmap fit, status/pointer maintenance or repeated strategy reads" (`roadmap.relationship`, G51); "stop for the owner before Stage 1 ... or has the correction redone in a fresh planner" (the Blocked if: `review.dispose` routes the owner need to the proposing action's stop, whose yes also starts the fresh planner, `change.propose`'s Context contingency).

**Departure.** `departure:` D2 (review mapping): the kit's Preflight stop for the owner becomes a Blocked if, because a step stops only where its `Stop` permits and an observe step has none; the owner need travels to `change.propose` or `idea.intent` through `review.dispose` (schema §4).

#### G4 · `action:review.planning/step:objective-sound` (review)

**Surviving statement.** The objective is sound, justified and sufficient for its audience, and unique among existing ideas and active changes (every idea's summary and the accepted specs read); its done items and measures of success are observable claims; the intent as approved is the one the plan rests on.

**Rows.** R775 (decision row; the owner's judgment of 2026-10-27). The planning actions' `review-objective` criteria and `planning.unique-meaning` state the content; the step re-reads them for the plan as a whole.

**Cut.** Nothing: the row is the card's.

#### G5 · `action:review.planning/step:research-settled` (review)

**Surviving statement.** The research settles every decision the plan rests on: every open question of the intent answered to the confidence the decision needs, or deferred with a reopening condition that nothing in the plan depends on; the material evidence challenged as the claims it supports require: actual source inspection and claim fit, provenance and freshness, warranted independence and counterevidence, applicability and local proof, the limits of reused evidence, the sources' influence on the credible alternatives, and whether a cheaper faithful method exists; each decision-critical measure has a clear decision meaning, unit, observation boundary, authoritative source and derivation before it is relied on; a planned experiment still justifies its practical value, total effort, cheaper faithful evidence, escalation signal and stop condition.

**Rows.** R38a, R194, R248, R249.

**Cut.** "Before deciding stability" (the batch of review steps precedes the stop); "that shared standard" (the rules are cited: `evidence.validate-relative-to-claim`, `research.sources-and-depth`, `evidence.least-elaborate-method`, `evidence.experiments`); "apparatus details MAY remain readiness prerequisites" (`evidence.experiments` "Readiness is linked, not restated").

#### G6 · `action:review.planning/step:solution-follows` (review)

**Surviving statement.** The proposal and design follow from the objective and the research: the outcome serves the objective, credible simpler alternatives were compared across behaviour, dependencies, risk, reversibility, documentation, proof and sequence effects, and the simplest sufficient one chosen without treating fewer files or tasks as sufficient; no other idea or change should absorb this one; where the user's workflow or burden is material, work shifted to the user and the system-owned alternatives were weighed; the proposal and design are unchanged since their approval commit and, as planning artifacts, meet the documentation requirements and read to the owner as the recommendation, the decisions and the file list, a readable artifact proving nothing about the documentation decision.

**Rows.** R58m, R241, R647, R666b, R668.

**Cut.** "the timing of the planned check starting where the real user starts" (the planned proof is `done-items-reached`'s, G8); "OBJECTIVE → BASELINE → CHALLENGE → RECONCILE" and the rule's own comparison list (`planning.minimum-sufficiency` "In review", G49); "Planning's owner-readable contract" (`planning.protected-meaning` "Readable to the owner", `docs.quality`).

#### G7 · `action:review.planning/step:done-items-reached` (review)

**Surviving statement.** Every done item in the intent is reached by the plan and has its proof on a task or is marked for the owner's observation, none dropped or weakened; the plan includes the requirements and prerequisites the confirmed outcome needs, and each material partial or terminal result maps honestly to it; the planned proof per task and the owner's own items are assessed as planned proof, never as observed results, for a clear claim, a proportional and feasible method, an expected result, timing, stable numbering, relationship to material risk and coverage without duplication (the whole plan at coverage new, the affected items at bounded); where the user's burden is material, the planned check starts where the real user or operator starts and precedes any claim that tests of parts prove the whole; a planned change to agent-facing instructions whose claim, live-check plan, faithful mechanical proof or recorded waiver is missing is an evidence gap; an absent object or empty set satisfies no assessment, and nothing is marked passed or accepted before delivery.

**Rows.** R58k, R74, R232a, R233, R235b, R240a, R408a, R452b, R742a. Frame G62 rows 1730a and 1774b say the same and are cited (Part H).

**Cut.** "Automated Evidence and Human Acceptance labels" (M4: the done items are the intent's, the proof is each task's); "the outcome-preservation rule" (`planning.outcome-fidelity` is cited); "preview ... invite feedback" (the preview is presented at the execution stop, G10).

#### G8 · `action:review.planning/step:plan-faithful` (review)

**Surviving statement.** The specs and tasks are a faithful, executable plan: they carry the proposal and design completely, no more and no less, re-reading the writer's own fidelity line rather than repeating it; the specs carry the design's specification-impact statement (no delta when every accepted contract is preserved, a delta per capability the design names), a conflict being an open line reaching the plan, or the meaning when the statement itself is wrong; each task is observable, names its proof, carries the decision-bearing detail of every accepted finding (no vague task, no realization that lives only in a conversation or an external return, no missing draft, no proof obligation omitted, no consequential redesign left to execution) and can be followed by a cheap executor from repository-local sources. Each task is a bounded unit that one worker can carry out and prove alone from repository-local sources, sized for one worker session, with its inputs, dependencies and proof stated. Tasks that can run independently are marked so, and dependent ones are in order. Small related tasks may be grouped. Where a task settles something the design leaves open (the split, the order, the proof), the choice follows the design and the research and changes no meaning. A corrected plan is stable only when every materially affected accepted owner closes, not only the edited files; the documentation decision covers the right owner, every directly affected consumer, a justified treatment for each (need, audience, owner and location, structure and relationships, navigation, followability, synchronized copies, the actions and tasks, the proof) and reasoned "none" results, and the drafted documents are complete; the specs, tasks and drafts, as planning artifacts, meet the documentation requirements, neither assessment proving the other. A heading or label proves nothing about content.

**Rows.** R25, R58e, R60, R200, R225a, R267, R268, R270, R511, R512, R655, R656, R657, R658, R659, R660, R661, R662, R663, R664, R665, R666a, R669. Change G16 rows 136a and 329, frame G62 rows 732, 1833 and 1834, planning G37 rows 530b and 538b are the same reading and are cited (Part H).

**Cut.** "Documentation Plan" (the documentation decision and the drafts entry, M4, M7); "block stability and route correction through Change Update" (an open line, the findings route); "`skip_specs` marker, delta, rationale conflict; never infer from filenames" (the marker's mechanics are `plan-readiness`'s; the judgment is the design's statement against the written specs); "authorized support, other planning artifacts in the packet" (the records); "This is prospective governance and design review" (narration).

**Departure.** `departure:` the task standard (each task a bounded unit one worker can carry out and prove alone, sized for one worker session, with inputs, dependencies and proof stated; independent tasks marked, dependent ones in order; small related tasks may be grouped; a choice the design leaves open follows the design and the research and changes no meaning) is the owner's decision of 2026-11-09 on HANDOFF item 29 (for-owner question 1; applied by R2), replacing the distiller's recommendation that the writer's choices be judged only against the design and the tasks entry's rules. It has no kit row of its own: the kit left granularity to the executor's decomposition and reviewed task decomposition only as a correction route (R117b, R371, `rule:review.correction-routing`). The step cites `work.delegation` for the sizing criterion. The writer's side (change.write's `write-plan` and Purpose, its self-check `review-plan-fidelity`, the criterion stated once beside `work.delegation`) is held for A4b: review mapping H-K6, H-K7, H-K8.

#### G9 · `action:review.planning/step:envelope-and-sequence` (review)

**Surviving statement.** The effects the tasks need stay inside the envelope the approved design names: no effect delivery needs that no entry covers, no entry so narrow that an ordinary rerun or setup fix falls outside it, no production, destructive, private-data or permission effect covered only by its kind, no task on another host without environment-readiness work before it; an envelope larger than the one the owner confirmed is a meaning change. For a sequence item, the change still fits its item's result, scope, order and dependencies, and the plan's sequencing question, when the objective turns out to need several changes, reaches the sequence.

**Rows.** R58h, R286. Planning G92+G37 row 601d is cited (Part H).

**Cut.** "Check ... against the planning standard" (the envelope rule is `owner.authority` "What an approval reaches", cited); "block" (an open line).

#### G10 · `action:review.planning/step:execute-now-or-hold` (judge, deciding)

**Surviving statement.** Only when no line is open. Present the acceptance preview with the ask: what execution must prove automatically (each task's proof) and what the owner will later observe or decide (the items marked for them), why each owner item remains necessary, and the task shape the plan takes, inviting feedback or a request for more detail; nothing here is recorded as acceptance. Then ask the owner, once per approved meaning, to approve execution within the effects the approved design names, or to hold the plan. Plan stability alone supplies no execution authority, and the approval is recorded apart from it; the approval persists through fidelity and bounded plan corrections, and a meaning correction clears it, so the stop is asked only when no execution approval is recorded for this meaning.

**Rows.** R71, R75c, R193b, R222a, R234a, R355b, R408b, R742b. Planning G37 rows 45f, 525b, 802a and 802b, change G16 rows 59c, 100a and 120c, frame G62 rows 623, 1730b and 1874a are cited or absorbed (Part H).

**Cut.** "run scoped validation" (the route command's); "record supplied nonblocking items" (the review entry, G12); "same-session continuation policy" (Context is the action's own, M3); "unless the owner previously authorized the exact corrected meaning and execution sequence" (the recorded approval persists through bounded corrections: that is the condition); "the kit's plan-only" (the hold route).

**Departure.** `departure:` D3 (review mapping): the preview moves from the kit's Stage 2 return to the execution stop, the one step of this action that addresses the owner; the review steps assess the planned proof and cannot stop.

#### G11 · Routes of `review.planning`: `plan passed`, `hold`, and the route set

**Surviving statement.** Plan passed → `change.execute` (next), decided by every review step as a precondition and by `execute-now-or-hold` → execute now; it passes the change's proposal, design, specs and tasks at the reviewed commit and the intent for the done items, and is taken only when every line is pass or corrected and the plan's records are trustworthy. Hold → held (end), decided by the review steps and `execute-now-or-hold` → hold: a plan-only choice, an unmet recorded dependency or a declined launch returns the stable plan to the owner. The action leaves only by these two, the default findings route (an open line) or the default blocked route.

**Rows.** R40a, R66e, R83b (plan passed); R83d (hold); R83a, R214b (notes: the route set); R52e (the explicit blocked route, tooling T4). Planning G28 rows 68c, 72, 78b, 804, 834, 835, 837, 851 and change G16 rows 53d, 73b, 108c, 120b, 125 are cited (Part H).

**Cut.** "launch Change Execute in a fresh session through the session-handoff helper ... end with its short launch report" (the route's command `session-launch` and `change.execute`'s own command create the branch, worktree and session, M5, M10); "target, roadmap trace, records, scope packet, overlap, checkpoint trustworthy" (admission and the records); "after the following Plan Review returns stable" (the route chain is the graph).

#### G12 · `action:review.planning/record:change-ledger.review`

**Surviving statement.** One review entry per run, drafted as the procedure runs and committed by the terminal route: the first line records the reviewed commit and baseline, coverage and rigor with their evidence, the round number, whether the review steps were isolated and the reviewer's selection and limits when they were; then one line per judgment and per incoming item, each opening with `of:` (the entries and versions it checked), with its result; the execution approval as `execution-approved`; prior findings, decisions and revision history are preserved because the ledger is append-only and git keeps every version.

**Rows.** R53g, R184, R209a. The entry's shape is the `change-ledger` item's (G56 names what this workflow adds).

**Cut.** "scope-packet manifest" (M4); "review profile, harness, requested and actual configuration, overrides, fallback and limitations" (the Isolation section the item already declares, from `reviewer-dispatch`); "Stage 1 selection" (`review.isolation` decides; the Isolation section records it).

## Part B. `review.delivery`

#### G13 · `action:review.delivery/purpose`

**Surviving statement.** The independent review of the delivered change against the plan, read at the delivery commit: the implementation against the tasks, specs and design; the delivered documents against the plan's documentation treatment; and the evidence per done item in the intent that completion will present to the owner. Reached after the first complete delivery and after every later correction through the tasks done route, or by the owner's request. Report findings; decide nothing; acceptance is `change.complete`'s.

**Rows.** R85a, R91a, R293.

**Cut.** "then resolve acceptance readiness" (the delivery passed route, G20); "durable findings, correction routing" (the review entry and `review.dispose`); "eligible completed delivery" (admission).

#### G14 · `action:review.delivery/step:read-delivery` (observe)

**Surviving statement.** Read the delivery at its commit against the review baseline (the plan commit, or the last reviewed delivery commit for a correction): the diff, the tasks with their completion marks as the CLI reports them and their evidence entries, the specs with each delta section, the design, the drafted documents and the documentation decision, the intent's done items, the accepted requirements, the reviewed corrections, the pre-integration check record, and the earlier review and disposition entries (the open items addressed here, the retained findings, coverage, round). Establish from them the approved result the delivery is held to, documentation included. Settle coverage (first complete delivery: new; a later correction: bounded, unless the owner approved the plan it delivers as effectively new, which carries forward) and rigor, and record them as the review entry's first line; security, permission or other high-rigor factors raise rigor, not coverage. Scope the review to the whole delivery at new or effectively new coverage, and to the changed surfaces and the proof that depends on them at bounded. When the change is archived and the open item is an execution correction after a pre-integration check stop, the scope is that correction since the recovery checkpoint only: nothing archived is reopened and acceptance is not re-asked. Blocked if: a correction classified bounded has replaced the result or its framing.

**Rows.** R96, R99, R108, R146k, R159, R295b, R300b, R396, R513a, R671, R672, R673, R674, R675. Frame G63 rows 1299, 1306, 1307, 1323, 1350, 1351 and G63+G61 row 1835a are the same reading and are cited (Part H). Blocked if: also cited, R69e and R608c (G3's rows; R1, AF-7).

**Cut.** "roadmap trace, overlap, delivery scope packet, Git scope, review-owned paths" (the origin entry, `routing-layer:related-targets`, M4, admission); "select isolated or bounded Stage 1 from the verified contained packet" (`review.isolation`, the Isolation field); "`openspec status` and `openspec instructions apply` do not apply to an archived change" (the command's).

**Departure.** `departure:` D5 (review mapping): the archived-correction scope is carried as a condition of this step pending A1c (assumption A3).

#### G15 · `action:review.delivery/step:review-delivery` (review)

**Surviving statement.** Every task is done with evidence that it was done, each incomplete task as the CLI reports it a finding; every accepted requirement and scenario of the specs is implemented as its delta section asks: an added or modified requirement by the delta's text, a removed requirement gone with no code path still delivering it (matches in artifacts, documents or code that serves only the migration note or an added requirement are not evidence of it), a renamed requirement by the unchanged behaviour under its new name without requiring symbols or files renamed; the behaviour and tests match the design's decisions; the code follows the project's patterns; the delivery against the reviewed meaning, its authority and its actual prerequisites, without recurring strategy-fit checks; a delivery that changes an accepted requirement or scenario the design said it preserves is an open line reaching the plan; the pre-integration check record is a pass, or none declared, whose tree matches the delivery commit once the ledger itself is excluded, a missing, mismatched, failing or invalid-declaration record being an open line unless the owner waived it, the check never rerun here; a difference in the project's integration-check declaration between the change's base and the delivery tip is an open line for the owner; for an archived change's correction, the diff since the recovery checkpoint touches implementation files only. Intentional omissions (no delta where the design states every contract preserved, an optional design section) are respected and not invented.

**Rows.** R100, R151a, R154a, R155a, R155c, R155d, R175a, R318, R394a, R394b, R395. Frame G63 rows 1258, 1285–1287, 1289a, 1300, 1301, 1308–1311, 1314–1317, 1320–1322, 1324, 1325, 1330, 1332, 1333, 1335, 1336, 1340–1343, 1346, 1352, 1353, 1359–1361, 1980 are the same reading and are cited (Part H); change G14's KM-11 row 439c is absorbed here.

**Cut.** "Re-read delivery against ... roadmap, standards, proof, and limitations" (standards are the cited rules; proof and limitations are `outcome-evidenced`'s); "architecture and unnecessary complexity, writing quality, validation strength, real-use evidence, acceptance readiness, findings, Git scope" (R318's list: the outcome and evidence judgments, `review.rigor` "What every review does", admission); the kit's "CRITICAL / WARNING / SUGGESTION" grades (frame departure D3: findings have claim, evidence, remedy and surface, not a grade).

#### G16 · `action:review.delivery/step:documents-match-plan` (review)

**Surviving statement.** The delivered documents match the plan's documentation treatment: the canonical owner changed as the drafted document says; each affected consumer carries the treatment the plan chose for it, a thin reference with only its justified local context, a justified summary that names its source, or a required synchronized copy; every planned action, owner-consumer relationship, retained local prerequisite or constraint and reasoned "none" was delivered or remains truthful; no omission that delivery exposed is left unplanned. Then the smallest complete set of actual surfaces (every new or materially revised document, affected consumer, changed human or agent entry point, guide, reference, navigation surface, summary, synchronized copy and generated document) meets the documentation requirements: completeness, accuracy and currency; the reader's purpose and next action; preserved conditions and boundaries; organization and progressive disclosure; navigation and links; canonical ownership with justified local content; no unnecessary duplication; followable procedures; consistency across related documents. A checked task, a present link, a named owner, a passing test or conformity with a flawed plan is not proof. A correct link beside a duplicated procedure fails, since deleting the copy and keeping the reference with its justified local content would lose nothing the reader needs; a thin reference that drops a condition the reader must know before acting fails; a justified local summary and a required synchronized copy pass. Material divergence from the drafted document is recorded; after delivery the canonical document owns the result.

**Rows.** R149g, R150b, R298, R309, R325, R326, R372, R373, R513b, R514, R676, R677, R678, R679, R680, R681, R682, R683, R684, R685, R686, R687, R688a. Change G14 row 322b, frame G62 row 725b, G63 rows 1836 and G63+G61 row 1835b are absorbed (Part H). The four regression scenarios of the documentation packet are in the statement (the mapping names which sentence meets each).

**Cut.** "Documentation Plan" (the documentation decision and the drafts entry, M4, M7); "under the universal documentation standard, default map, and applicable project map" (`docs.quality`, `docs.one-owner` cited; the map is project guidance); "execution's same-context rewrite reconciliation" (M7); "Fresh Reader passage" (M7); "documentation management did not mutate lifecycle artifacts outside their owners" (`tool:role-separation`).

**Departure.** `departure:` D1 (review mapping): the documentation comparison is its own review step, split from the kit's single delivery check, so the documentation-family criterion has one line and one `Against` set.

#### G17 · `action:review.delivery/step:outcome-evidenced` (review)

**Surviving statement.** The confirmed outcome is evidenced: each done item in the intent has evidence, independently verified against its task's proof (every item at new or effectively new coverage; at bounded, the affected items, repeating earlier proof only where a changed surface alters the evidence or assumptions it relied on), so completion can present it, the items marked for the owner's observation named (for an agent-behaviour claim, the per-run record shows the observation ran as planned and supports its verdict, failed and invalid runs kept, a waiver recorded as waived); what every material task, apparatus, negative, not-applicable, inconclusive or technical-stop result means for the outcome is explained; the delivery and the combined effect of its corrections serve the objective and the approved plan, each material difference classed as overbuild, a plan defect, a sequence defect, necessary complexity or a proposed separate outcome, and added features, responsibilities, dependencies or lasting complexity the plan did not justify are findings; the evidence per claim is read against the claim, external basis apart from local proof, and what it shows (supported within tested conditions, contradicted, inconclusive or superseded) is recorded apart from implementation correctness, never promoted into value proof or a next action; where the user's burden is material, the recorded check that starts where the real user starts is verified, work shifted to the user is a finding and tests of parts do not prove the whole; a discovery that needed a plan, scope or authority change followed its route; for a sequence item, whether delivery changed the sequence (priority, order, dependency, boundary or objective) is recorded. Passing tests or ticked tasks justify no lasting complexity.

**Rows.** R149d, R164a, R165a, R167, R303a, R305, R310, R350, R351, R360, R484a, R743a. Planning G38 rows 602b and 697 and frame G63 row 1806a are the same reading and are cited (Part H).

**Cut.** "Automated Evidence label" (the task's proof, M4); "disposition every proof gap" (the findings route); "preserve necessary safeguards and use the existing response route" (the findings route, `review.dispose`'s reach); "before acceptance readiness" (the route); "never promote external support or working apparatus into local value proof" (kept in substance as "never promoted into value proof").

**Departure.** `departure:` D1: the outcome and evidence judgment is its own review step (one line, its own `Against`), as the plan review's `done-items-reached` is. The result vocabulary it records (supported, contradicted, inconclusive, superseded) is declared on the evidence entry by A1b (HANDOFF item 14); this step uses the words.

#### G18 · `action:review.delivery/record:change-ledger.review`

**Surviving statement.** One review entry per run, whatever the result: it records that the review ran, the delivery commit and baseline, coverage and rigor with their evidence, the covered claims, the isolation and reviewer selection when isolated, its limitations, and one line per judgment and per incoming item with its `of:`; a review with no finding records its passing result the same way, and nothing else restates the verdict. For an archived change's correction the entry is appended to the archived change's ledger, every earlier entry unchanged.

**Rows.** R102, R146n, R169a, R336a, R389. Frame G63 rows 1284, 1302, 1312, 1313, 1318, 1319, 1326, 1327, 1334, 1337, 1338, 1344, 1345, 1354, 1362, 1363, 1365, 1366, 1374, 1378, 1382, 1389, 1395, 1400, 1401, 1402 (the finding's recommendation, file and line references, the scorecard) are cited (Part H): each open line carries its claim, evidence, confidence or limitation, smallest remedy and affected surface, with file and line references where they apply, which is the item's line shape; the scorecard and grades are not carried (frame D3).

**Cut.** "in an existing change-local review or evidence record (`findings.md` or `evidence.md`)" (the review entry, M4); "packet" (M4); "profile when isolated" (the Isolation section the item already has).

#### G19 · `action:review.delivery/context` — see G2.

#### G20 · `action:review.delivery/route:delivery-passed` and the route set

**Surviving statement.** Delivery passed → `change.complete` (next), decided by the three review steps as preconditions: every line pass or corrected, so nothing blocks acceptance (no open finding, required correction, unresolved evidence that may invalidate the plan, unbounded return or stale affected claim), the evidence shows the confirmed outcome achieved and no system-owned work shifted to the user. It passes the review entry's evidence per done item for the acceptance ask and the intent for the done items. For an archived change's correction the passing review is what lets completion resume. The action leaves only by this route, the default findings route or the default blocked route.

**Rows.** R85c, R103, R135a, R157b, R164b, R172b, R336b, R353; R179a (notes: the route set); R97 (the explicit blocked route, tooling T4).

**Cut.** "Start Change Complete through Owner-approved session launch with the worker role; ask a separate launch question only when the configured launch-approval policy requires one" (the route's command `session-launch` and the install-time launch setting, frame for-owner A1, M16); "record supplied nonblocking items, run scoped validation/evidence checks" (the entry; the command); "trustworthy target, scope packet, evidence dependencies, records, overlap, and checkpoint" (admission, M4).

## Part C. `review.worker`

#### G21 · `action:review.worker/purpose`

**Surviving statement.** The one isolated reviewer: review one product in a fresh read-only session against the references and criteria the calling action's review steps pass, at the recorded rigor, and return findings as drafts for that action's review entry. Report; decide nothing; never talk to the owner. One generic worker: the per-subject differences live in the calling steps' criteria.

**Rows.** R560 (the one internally isolated reviewer). The card's Purpose is the owner's design and is kept.

**Cut.** "when selected after automatic entry" (`review.isolation` decides; an owner request also dispatches).

#### G22 · `action:review.worker/step:read-product` (observe)

**Surviving statement.** Read the packet, then the named product, the references and the diff from the baseline at the checkpoint itself: the artifacts, the evidence, the accepted specs. Nothing else arrives and nothing else is read: no summary, claim map, risk list, evidence index, conversation or return format from the calling session; the reviewer has no git access beyond the checkout it reads. A packet that lacks the product, a reference or the criteria is returned unreviewed, as a failed result the dispatch handles by its mode: a worker has only its return route.

**Rows.** R629.

**Cut.** "The helper refuses free caller text" (`reviewer-dispatch`, G45).

#### G23 · `action:review.worker/step:inspect-and-challenge` (judge)

**Surviving statement.** Judge each criterion as a claim with evidence: inspect the scoped product and its primary evidence; verify that the claimed result actually occurred; challenge assumptions, alternatives, risks and affected claims, and at Deep or Adversarial rigor apply the explore stance read-only to look for the counterexample. Return only material findings and limitations, each as a numbered line for the calling action's review entry with its source, the target and checkpoint, the claim, the affected surface, the evidence, the confidence or limitation and the smallest remedy, and the limitations of the review (what was not checked and why). Disposition, authorize, route, mutate, write records, stage and checkpoint nothing.

**Rows.** R189a, R207b, R341, R651a, R698b.

**Cut.** "stable labels" (the numbered line is the label, M4); "the exact permission the input supplies or preserves" (owner lines are written before the review by the routing layer; the reviewer records findings only); "MAY add material findings" (restated as "return only material findings").

#### G24 · `action:review.worker/route:return`

**Surviving statement.** Return → caller (return), decided by `inspect-and-challenge`: the worker writes nothing in the repository and returns one result, the drafted lines for the calling action's review steps, within the dispatch's ceiling; the session then ends and is never resumed or sent follow-up work.

**Rows.** R636a.

**Cut.** "Record `paseo-session: contained (pi-reviewer)`, requested/observed identity and the repository post-check" (the command's Effects and the review entry's Isolation section).

## Part D. `review.dispose`

#### G25 · `action:review.dispose/purpose`

**Surviving statement.** The one disposer: receive the open findings of any action (by its findings route), owner feedback (already written as open lines) and every blocker (by the blocked route); verify each against the whole change; accept, narrow or reject it; set its class, the layer it reaches and the correction's coverage in this action's own disposition entry; and take one route, to the earliest action any accepted line reaches. No owner stop on a finding's disposition: the owner approved before the write, and a substance correction is approved again in the proposing action. The round limit is the one stop.

**Rows.** R217a (Stage 2 owns dispositions and the review record). The card's Purpose is the owner's design (M14) and is kept, with the disposition entry in place of writing on the review record.

**Cut.** "owns `plan-review.md`" (the disposition entry; the review entries are their actions', append-only).

#### G26 · `action:review.dispose/context`

**Surviving statement.** Context: same, the change's planner session, whatever action raised the lines (a delivery finding, an execution blocker, a planning finding alike); Profile: planner. A fresh planner when the session cannot be returned to is the route command's fallback, not this action's setting.

**Rows.** R66a, R285a.

**Cut.** "through the helper's return route, or in a fresh planner when the route falls back" (`session-launch`, G52).

#### G27 · `action:review.dispose/step:read-open-items` (observe)

**Surviving statement.** Read the open lines addressed here with their source kept apart (a review step's finding; owner feedback written as a line; a blocker, including an execution blocker that says the plan cannot be followed) and the records they concern: the intent and its done items, the research, the approvals in the entry headers, the proposal and design, the plan, the evidence, the review entries of this and earlier rounds and the earlier disposition entries (retained findings, the resolutions the addressed actions recorded, applied or overtaken, coverage, the round number within the current count). Every open line of the run is read before anything is decided.

**Rows.** R8b, R65a, R588b, R702.

**Cut.** "Also accept qualified plan-changing input from active Change Execute ... before any Change Update" and "An authorized correction runs Change Update and returns to Plan Review before execution resumes" (the routes: `plan written` → `review.planning` → `plan passed`); "add a round section to `plan-review.md` naming the escalation" (the disposition entry's `of`, G31).

#### G28 · `action:review.dispose/step:verify-each-finding` (judge, developing)

**Surviving statement.** For each line, in order: state the concern, request or alternative; verify its claim against the records; recover the settled decisions and protected meaning it may affect and the evidence, rationale, assumptions, constraints and rejected paths behind them; inspect the current implementation and primary evidence when they bear on it; state exactly what the response would change and every requirement, behaviour, architecture, documentation, dependency, operation, security, permission, migration, recovery, validation, evidence, acceptance, sequence and risk directly affected. Then accept, narrow or reject it with the reason, and record it on the disposition entry: a finding is accepted only for a concrete current consequence (a claim, safety, permission, correctness, recovery or terminal-evidence consequence that makes deferral unacceptable), technical usefulness alone making nothing a prerequisite; a separate valuable outcome is rejected here with its reason and becomes a new idea through the owner; optional assurance and a non-useful opportunity are rejected with the reason; owner feedback is accepted or narrowed, never rejected; ambiguous input is clarified by the action that owns it, not guessed. A blocker that claims a safety, privacy, containment or permission problem is first verified as real; a real one is corrected within protected meaning where a safe correction exists, and otherwise goes to the owner at once, through the earliest action whose stop can ask it, without spending correction rounds. An unresolved contradiction between authoritative owners prevents any pass.

**Rows.** R65e, R67a, R157a, R197, R229a, R258, R259, R342b, R697c, R701b, R705, R706, R707, R708, R709, R710, R711, R712, R713, R714, R715, R717, R720. Change G15 rows 40d, 84a, 91c, 118b and planning G35 row 146d are cited (Part H).

**Cut.** "`accept`, `reject`, `defer`, `pending owner decision`" as recorded values and "`no change`, `local correction`, `plan correction`, `strategic correction`, `separate outcome`" as a class set (frame departure D2: accept, narrow or reject, with class and reach; a deferred opportunity is a rejected line or a new idea; an owner need routes, item 43 a); "preserve it as an active improvement packet only through exact local-write authority" (M2: an improvement is an idea through `idea.intent`); "apply the complete shared impact assessment" (the list is the rule's "For each item" and is cited, the step says what is done here).

#### G29 · `action:review.dispose/step:correction-reach` (judge, deciding)

**Surviving statement.** How far back does each accepted line reach: the earliest layer whose result it changes (objective, research, sequence, meaning, plan, delivery), or none when every line was rejected or overtaken. Class: fidelity (the artifact differs from what was approved; rewritten under the existing approval) or substance (the approved content is wrong; developed and approved again). Ordinary implementation detail the plan already allows is execution's and reaches no plan; a correction within the plan's meaning (tasks, setup, test method proving the same obligation, ordering, retry or time limits inside the envelope) reaches the plan and routes without the owner; a change to protected meaning reaches the meaning, where the proposing action asks. Coverage: bounded, or effectively new when the correction replaces the result or its framing, proposed here with its reason and taking effect only on the owner's yes at the proposing action, whose yes also covers the fresh planner and the isolated review that follows; a delivery is never effectively new on its own. Produce the exact affected-surface set and the authority each correction rests on; the delivery route needs the recorded execution approval of the plan it corrects, and without it the correction reaches the plan. Every line is disposed before one route is taken, to the earliest action any accepted line reaches; the other lines wait in the committed entries and reach their actions through the ordinary routes, each addressed action recording the resolution, applied or overtaken with the reason, so a stale correction is never applied. An owner decision, permission or direction a line or blocker needs goes, like any accepted item, to the earliest action whose stop can ask it; a line reaching the sequence that `idea.propose-sequence` resolves as a single change is resolved in the sequencing decision entry its single change route writes, since no review step runs on that path. Another target: an overlap or duplicate needs merging, splitting or a boundary correction in another idea or change; fix this change's own side here and leave the other target to its own path. The round: two correction rounds run unattended within one count; when this would be the third, or the same finding returns after its correction, route nothing and stop for the owner with what is still blocking, the corrections tried with their evidence, the options and a recommendation; the owner continues another round or decides the open lines themselves, and only that decision continues the count.

**Rows.** R53a, R53c, R65c, R69b, R73, R146h, R146j, R162c, R210, R229b, R287, R289, R342c, R344a, R390, R608b, R700c, R716, R718, R735b, R738c, R770, R772a, R772b. Change G15 rows 59b, 86a, 88a, 96c, 98b, 99c, 104c, 116a, 120a, 129b are cited (Part H).

**Cut.** "per-blocker cycle count for Change Execute escalations" and "a recurrence continues that blocker's count, a genuinely new blocker starts a new one" (one count per change, owner decision B; the same finding returning stops, kept); "Stage 1 SHALL complete before Stage 2 forms one consolidated batch" (the batch is the findings route's); "Cite that recorded yes as `--owner-decision`" (`reviewer-dispatch`); "requalification, an authority gap" (the blocked route and the routing layer); "`local correction` routes the exact same-owner mutation" (a local finding never reaches here: the raising action corrects it, `review.correction-routing`).

**Departure.** `departure:` D4 (review mapping): the layer options gain `none`, which selects the `resume` route back to the raising action; the kit had no such return because its Stage 2 ran inside the raising workflow. `departure:` D6: the effectively-new question is asked by the proposing action's stop, not here (for-owner Q2).

#### G30 · Routes of `review.dispose`: `revise objective`, `more research`, `revise sequence`, `revise meaning`, `correct plan`, `rework`, `resume`

**Surviving statement.** One re-route per run, decided by `correction-reach`'s answer, each setting on the disposition entry the reach, the coverage and the action addressed: revise objective → `idea.intent` (objective); more research → `idea.research` (research), passing the open questions; revise sequence → `idea.propose-sequence` (sequence), the sequencing question or a change to the sequence's result, order, dependencies or boundaries going there with its own authority and never bundled into delivery; revise meaning → `change.propose` (meaning), where the correction is proposed to the owner before anything is written; correct plan → `change.write` (plan), for every edit to an existing plan, before or after execution began and whichever action raised the line, the plan then returning through `review.planning` and, after delivery began, on through execution to `review.delivery`; rework → `change.execute` (delivery), for a correction within the stable plan under the recorded execution approval, the delivery returning to `review.delivery`; resume → the raising action (none), which runs again, records each rejected line's resolution and takes its ordinary route. The routes to the plan and earlier carry the `execution-stop` command.

**Rows.** R51d, R72a, R212b, R232b, R257a, R722, R732, R735d (correct plan); R58l, R240b, R723 (revise sequence); R161a, R161c, R329, R733 (rework); R66d, R735c (revise meaning); R777 (revise objective), R778 (more research), R776 (resume), decision rows. Change G15 rows 4b, 9a, 79c, 89a are cited (Part H).

**Cut.** "An incomplete first plan returns to Change Initiate; a defect in a complete plan routes through Change Update" (one writer, `change.write`, M14); "Route Roadmap Develop" (M2: the sequence is `idea.propose-sequence`'s); "Otherwise recommend that the owner invoke Execute" (the owner is not asked here: a correction without execution authority reaches the plan, R161c); "subject to execution authority" (the approval persists through bounded corrections and is asked again by `review.planning` when cleared).

#### G31 · `action:review.dispose/record:change-ledger.review disposition` and `idea-ledger.review disposition`

**Surviving statement.** One disposition entry per run, in the ledger of the layer the lines were raised against (the change ledger for a line raised against the change, the idea ledger for a line raised against the idea), written by `verify-each-finding` and `correction-reach` and committed by the route: its `of` names the review entries and line numbers, and any blocker, it disposes; one section per line records the disposition (accepted, narrowed or rejected) with the reason, the class, the reach, the affected surfaces, the authority the correction rests on and the action addressed, apart from the reviewer's advice, which stays on the review entry; the entry records the round number within the current count, the coverage set for the correction with its reason, whether a live execution was stopped and at which commit, and the one route taken. The review entry it disposes is never edited.

**Rows.** R66c, R67c, R285b; R779 (decision row: the idea ledger's).

**Cut.** "add a round section to `plan-review.md`" (the disposition is its own entry: HANDOFF item 11); "recommendation" as a field apart from the disposition (the reason carries it).

**Departure.** `departure:` D7 (review mapping): the kit wrote dispositions into the review record; the design's append-only ledger gives `review.dispose` its own entry (owner direction of 2026-10-27, HANDOFF item 11), declared in `catalogue-additions.md` and drafted as a template.

## Part E. Held for other workflows and the routing layer

No surviving statement. The named workflow's pass 3 distils these rows; pass 4b of this workflow drafts nothing from them. Each names an existing step or route of `framework.md`, so the strict checker resolves them; they are listed as held items in `drafts/review.mapping.md`. Part E rows: 49.

#### G32 · `change.complete` (A1c)

**Rows.** `step:owner-acceptance`: R169c, R170, R171, R172a, R179b, R297, R319, R321, R322, R323, R324, R354, R355a, R452c, R485, R743b (acceptance reads the delivery review's evidence per done item without reassessing the finding; one honest result per item, passed, delegated, not applicable or waived, never inferred and a waiver never a pass; the combined overview or a guided walkthrough, unaffected results preserved and only invalidated observations repeated; a done item silently added or removed is a correction reaching the objective; the one question approving completion). HANDOFF §c item 7's pair "acceptance reading evidence per done item" is A1c's: the delivery review's `outcome-evidenced` line names the evidence entries per done item in its `of`, so acceptance can read them by number.

#### G33 · `change.write` (adopted)

**Rows.** `route:plan-written`: R4e, R186a, R187a, R584, R585 (the first plan and every later complete-plan correction hand automatically to `review.planning` under the unchanged originating authority; the receiver applies its own gate). `framework.md`'s route already says so; nothing is added. These are the five cross-ledger warnings the change checker reports (tooling T3).

#### G34 · `change.execute` (A1b)

**Rows.** `route:tasks-done`: R93a, R295a, R300a, R586 (the first completed delivery and every later completed correction hand automatically to `review.delivery`; the frozen result is sufficient entry authority, no owner invocation). `framework.md`'s route already says so.

#### G35 · Routing layer (M8, A6)

**Rows.** `routing-layer:entry-action`: R4f, R8c, R91b, R183b, R208, R301a, R554b, R588a (the entry into a review on the owner's word or an automatic handoff; human input as an explicit entry). `routing-layer:frame`: R4d, R12b, R51e, R87d, R107b, R425b, R563b (the confirmed target and entry; no stored frame supplies admission). `routing-layer:owner-messages`: R5, R88, R401, R409 (owner feedback, direction and review requests arrive through the routing layer and are written as open lines before `review.dispose` reads them). `routing-layer:target`: R4a, R87a, R423b. `routing-layer:working-mode`: R9b, R92b. Held for A6; the review drafts assume owner feedback arrives as open lines already written (M14: "owner feedback (through `feedback.routing`) also go to `review.dispose`").

## Part F. Rules

A rule's surviving statement here is only what the shared item in `framework.md` does not already say, as a named held item (H-R<n>) for A4b; "already stated" names the paragraph lead that carries the row.

#### G36 · `rule:review.correction-routing` (adds: held item H-R1)

**Already stated.** "One disposer, one method": R9a, R58d, R67b, R92a, R149c, R185a, R189b, R207a, R215, R234b, R235a, R299b, R300c, R337, R342a, R418b, R444, R557, R581a, R581b, R698c, R700a, R761a. "For each item": R445, R446 (the kit's five classes read as class and reach, frame D2). "Evidence gaps": R452a, R484b. "Trace a material correction": R72c, R231, R333, R454, R579. "Where a correction goes": R117b, R146d, R150c, R158, R160a, R284, R330, R371, R374, R387, R515d, R688b, R448. "Re-entry after delivery": R83c. "Only material corrections re-enter": R450. "Route by affected owner": R105b, R331, R736a. "Sequence corrections": R62b, R160b, R161b, R282b, R388. "Bounded corrections route automatically": R65b, R230, R288, R343, R405b, R455a, R721, R729b, R737a. "When the owner decides": R65d, R285c, R393b. "The proposing action asks": R29b, R66d (also the revise meaning route), R69a, R75a, R193a, R493, R494b, R727, R730b, R735c. "Feedback versus direction": R410a. "Documentation findings": R58j, R196, R257b, R269, R327, R328, R695c. "Review changes nothing but its records": R24b, R40b, R52b, R77b, R119b, R120, R206, R209c, R218a, R340a, R510c, R554c, R574b, R700b. "The round count": R547 (the reset and what counts). R213 (a missed eligibility defect an isolated reviewer returns: the evidence preserved, the fact that coverage did not begin recorded as a limitation, the correction routed and the review repeated) is carried by "Bounded corrections route automatically" and `review.rigor`'s limitations.

**Surviving statement (H-R1, adds to "The round count").** The count runs across new baselines and new sessions until it resets, and the reset applies to every review entry of the change, in both ledgers. Only an owner decision whose sole effect is to let the agent continue its own correction rounds past the limit continues the same count; any other owner direction on the review starts a new one. The first review of a complete delivery starts a new count at round 1; a plan review entered for a delivery finding carries that delivery count and is one correction round of that delivery, not a count of its own.

**Rows.** R547, R771b, R772c (the round-section headings and the two kit records are the record header's and the one review entry's). The delivery-count sentence is the owner's decision of 2026-11-09 (for-owner question 2, option (a); audit AF-3, applied by R2): it keeps decision B's two unattended correction rounds for each product and matches the kit's own count per record (R771b: "the next round in `findings.md` ... round 1 of a new count", "A Plan Review entered for a Change Review finding starts its own count under a heading naming the originating Change Review round").

**Cut.** "`--owner-decision`" (`reviewer-dispatch`); "head the section with the owner's direction, quoted or referenced" (the entry's `authority` header line).

#### G37 · `rule:review.rigor` (adds: held item H-R2)

**Already stated.** "Calibrate to the change": R188, R403, R427, R617, R649's comparison. "Record rigor and coverage first": R53e, R237a, R290a, R357b, R428, R429a, R603b, R618, R619, R620, R621, R622b. "Bounded or effectively new": R53b, R146i, R217b, R335, R346a, R391a, R542, R605, R606, R608a. "An owner-requested review": R237a, R357b (the preserved input). "What every review does": R58c, R149b, R299a, R404b, R442, R638, R639, R640, R642, R648, R650, R651b, R443a. "How to judge": R296b. "What is repeated and reopened": R154b, R169b, R378b, R457b, R504b, R597, R598, R738d, R741, R769. "The actual result, not the producer": R515a, R515c, R692, R693, R694b, R744b.

**Surviving statement (H-R2, adds a paragraph "What coverage means" after "Record rigor and coverage first").** The review baseline is the last independently reviewed commit and the claims that review covered. New: the target has no baseline. Bounded: every changed surface and direct effect is known, protected meaning is stable, and earlier review and proof are rechecked only where their evidence or assumptions changed. Effectively new: replacement-level reframing, extensive interacting changes or cumulative effects make the target equivalent to a first review. Unbounded: scope, authority, effects or evidence dependencies cannot be established reliably, a blocked cause. A review in context is still complete and proportionate: bounded names what is rechecked, never a smaller scope or rigor. A helper's refusal, limitation or usage text never changes coverage, and `revision` is not a coverage value. Where documentation is material, two sources exist, the documentation decision and the actual surfaces; review them separately, neither proving the other.

**Rows.** R577, R594, R604, R605, R606, R614, R653 (and R607, R613 for `unbounded`, grouped in G58 as the blocked cause); R549 and R608d (in G38); also cited, R53d and R146k (G3's and G14's step rows) for the helper-refusal sentence (R1, AF-7).

**Cut.** "for a human first or effectively-new target it expands to every necessary surface" (restated as "complete and proportionate"); "Context-integrated Stage 1" (vocabulary).

#### G38 · `rule:review.isolation` (adds nothing)

**Already stated.** "Where isolation applies": R146c, R443c, R558, R559, R560's context (R560 is the worker's purpose, G21), R738b. "By rigor, once each": R186d, R216, R228a, R316, R334a, R431, R432, R433a, R611a, R612. "Effectively new": R69c, R548, R608e, R611b. "When the owner asks": R53f, R146e, R146l, R191, R236a, R304, R339a, R356a, R421, R563c, R610a, R636c. "Decided from facts": R146m, R528a, R549, R608d (the helper-refusal sentence goes to `review.rigor`, H-R2). One isolated review per target and baseline, terminal, never resumed, a finding launching no reviewer: R218b, R332a, R338, R615a, R419b are `reviewer-dispatch`'s and `review.worker`'s Notes in `framework.md` and are not restated.

#### G39 · `rule:planning.minimum-sufficiency` (adds: held item H-R3)

**Already stated.** "Not minimum files or words": R243, R647's "fewer files or tasks". "Four moves at each decision" and "Before each approval": R58a's producer comparison. "In review": R641. "Calibrate to the change" of `review.rigor`: R649.

**Surviving statement (H-R3, adds to "In review").** A review inspects the producer's comparison and its evidence rather than repeating the producer's step: a bare conclusion that the result is already minimal, alternatives that are all obviously incomparable, a comparison without consequences, or later-item or optional work absorbed without it is a finding; so is objective drift. Complexity needed for correctness, security, permissions, recovery, compatibility, migration, documentation or truthful proof is kept while its concrete reason holds, and nothing is removed merely to reduce a count. When `review.dispose` accepts a correction that materially changes protected meaning, the affected comparison (objective to outcome, or outcome to plan) is made again before the correction is routed; an immaterial wording repair or a restoration of already-reviewed meaning triggers no comparison, and a bare assertion that the corrected plan is still minimal satisfies none.

**Rows.** R58a, R68, R149f, R192, R242, R244, R245, R246, R247.

**Cut.** "OBJECTIVE -> BASELINE -> CHALLENGE -> RECONCILE" (the rule's "Four moves"); "in the disposition, briefly state the comparison result" (the disposition entry's reason).

#### G40 · `rule:planning.outcome-fidelity` (adds nothing)

**Already stated.** "What a review checks": R58b, R201, R415, R644, R645, R646. "Read every result against it" and `review.rigor` "What every review does" (fidelity to the owner's intent without over-literal or over-broad substitution): R643.

#### G41 · `rule:planning.change-boundaries` (adds nothing)

**Already stated.** "A finding creates no scope": R271, R516, R651d, R701a, R724.

#### G42 · `rule:planning.explore-stance` (adds nothing)

**Already stated.** "In a review": R30, R53h, R226, R441, R622a.

#### G43 · `rule:planning.protected-meaning` (adds nothing)

**Already stated.** "What protected meaning is" and "Where it is recovered from": R440b, R578, R725. "Confirm before writing": R411, R491a. "What the explanation conveys": R487, R488. "What is not consent": R495c.

#### G44 · `rule:evidence.reuse-truthfully` (adds: held item H-R5)

**Already stated.** "Reuse for what it showed": R58i. "Where a first plan starts": R250, R251. "What is never a pass": R252. "A bounded correction's review": R438. "Broader evidence and acceptance evidence": R150f, R281b, R307, R320.

**Surviving statement (H-R5, adds to "Broader evidence and acceptance evidence").** A material counterexample to an assumption that several accepted obligations share invalidates the broad claim until replacement proof covers the materially affected set; repairing the named example alone restores nothing, and the evidence the counterexample does not touch stays usable and is named.

**Rows.** R166, R361.

**Cut.** "Identify the authoritative expectation" (`review.correction-routing` "Trace a material correction").

#### G45 · `rule:evidence.least-elaborate-method` (adds nothing)

**Already stated.** "Agent behaviour claims": R57, R291 (the plan review's check of a missing claim or plan is on `done-items-reached`, G7), R168, R392 (the delivery review's check of the per-run record is on `outcome-evidenced`, G17). "Material proof machinery": R38b, R198, R256, R260.

#### G46 · `rule:evidence.experiments` (adds nothing)

**Already stated.** "The gate" and "Stop when the setup costs more than the answer": R38c, R195. "Check the scored route": R150j, R306 (the delivered experiment's claims, assessed separately at `outcome-evidenced`). "Preserve the derivation": R254, R362. "One state per generation": R253, R363.

#### G47 · `rule:evidence.validate-relative-to-claim` (adds nothing to the rule)

**Rows.** R766: an origin statement, its evidentiary strength and a detection-gap explanation are distinct optional interpretations, each possibly unknown, and a pass invents no defect genealogy. "Meaning, not a score" states the principle; the optional interpretation fields belong to the evidence entry (A1b, with HANDOFF item 14's result vocabulary).

#### G48 · `rule:verification.proportionate-tests` (adds: held item H-R7)

**Already stated.** "Tests earn their cost" and "What each proposed test identifies": R39, R279, R314. "Repository-shaped apparatus and text assertions": R280, R384. "The testing guide": R150i, R204, R278, R383. "Retention and broad runs": R281a.

**Surviving statement (H-R7, adds to "Retention and broad runs").** For an approved repository-wide cleanup, the rule and the project's testing guide are usable before any assessment, every in-scope group of tests has one current evidence-backed decision, the cleanup is delivered and the burden before and after recorded; an inventory or recommendations without delivered cleanup is not completion, and automated proof stays distinct from the owner's acceptance decision.

**Rows.** R150g, R150h, R385, R386.

#### G49 · `rule:recovery.bounded` (adds nothing)

**Already stated.** "Planning such runs" and "Costly runs: at most two extra attempts": R58g, R255 (the plan review checks the planned terms at `envelope-and-sequence`). "The recovery envelope": R364 (the delivery review verifies a successor's failure, repair, repeated checks, identity and limits against the envelope at `outcome-evidenced`, repairing and rescoring nothing).

#### G50 · `rule:owner.authority` (adds nothing)

**Already stated.** "Stops and limits apply at once": R6b, R89b. "Advisory, direction and existing grants": R405a, R453, R588c, R704, R729a. "What an approval reaches" and "What an approval does not reach": R491b.

#### G51 · `rule:roadmap.relationship` (adds nothing)

**Already stated.** "The origin entry is attribution": R70b, R205b, R282a, R315, R697a, R734. "Sequence impact of a correction": R447, R697b, R737b. "No change action moves the sequence" and "Statuses neither qualify nor block": R736b.

#### G52 · `rule:owner.clear-communication` (adds nothing)

**Already stated.** "Shape it around the decision owner" and "Lead with the practical result": R486, R703b. "Distinguish what matters": R490b, R494a.

#### G53 · `rule:owner.requests` (adds nothing)

**Already stated.** The owner's reply returns to the step that asked (schema §4, M9): R6a, R89a.

#### G54 · `rule:docs.quality` (adds nothing)

**Already stated.** "Assessing documentation": R414, R695b.

## Part G. Facts, commands, information, profiles, preamble

#### G55 · `command:reviewer-dispatch` (adds nothing)

**Already stated** by `framework.md`'s item (Definition and Effects): the one contained read-only session in the change's workspace, no reviewer checkout or branch, the per-host profile verified before dispatch (R37b, R134b, R275, R276a, R379, R380a, R522, R529); the packet of three parts composed from structured fields, free caller text refused (R437, R531, R532, R625, R626, R627, R628, R630, R635); coverage and round passed in, the refusal of bounded or unbounded coverage without an owner request and of a round above three without an owner decision (R290b, R391b, R544, R545, R633, R634a); at most one dispatch per target and baseline, a finding starting none, the internal key kept in the operational record (R439, R615b); the ceiling, the one result, the session ended, no resume or follow-up, no model substitution (R530, R636a's command half); the post-check (R533); the validation report, the intake line and the usable-or-unusable decision (R535, R537, R538, R634b, R634c); failure by mode, no partial result (R523, R534, R228b's external route superseded M7); the one corrected retry after `handoff-authority-or-identity-missing` or `model-choice-required` (R631, the line 327 hunk; R773's native timeout is `left-to:kit-mechanics`); the owner-requested dispatch from the current session (R429b, R54, R147).

#### G56 · `information:change-ledger` (adds: held items H-I1, H-I2; declared in `catalogue-additions.md`)

**Already stated** by the item's review-entry paragraph: the first section's contents (R402, R543, R771a), the reviewer's selection truthfully recorded (R521), one line per item with its source kept apart, numbered (R698a, R703a, R750, R752a), the lines' contents (R757, R758, R759, R760), later entries referencing the original item and adding only new facts (R761b, R754), a pass recording claim, method, result and limitation (R767b).

**Surviving statement (H-I1, the `of` property).** Every review entry names what it reviewed, as `of`: the entry numbers (of this ledger or the idea ledger) or the artifact entry and version it read; each line opens with its own `of:` naming what that line checked, so a helper can show any entry with its reviews, dispositions and supersessions beneath it. The Lines section no longer says that `review.dispose` fills class and reach on the line: the disposition is `review.dispose`'s own entry, and the action a line is addressed to records the resolution in its own review entry's line for the incoming item.

**Surviving statement (H-I2, the `review disposition` entry).** As `catalogue-additions.md` declares it (G31 states what it records); Write: append; Properties: of, reach, coverage, round, route; Template added by A4b.

**Rows.** R165b (the `of` line); also cited, R66c, R67c, R285b (the entry: G31's rows; R1, AF-7); the template rows in `drafts/templates/`.

**Cut.** "`Feedback Item <number>`, `Review Finding <number>`" (the numbered lines with their source); "packet transport details" (M4).

#### G57 · `information:idea-ledger` (adds: held items H-I3, H-I4; declared in `catalogue-additions.md`)

**Surviving statement.** The same `of` property on the review entry and the same `review disposition` entry, for lines raised against the idea (R779, assumption A1); the entry is not `disposition`, which records the idea's outcome.

**Rows.** Also cited, R779 (G31's decision row; R1, AF-7); the entry and property rows of G56 apply to both ledgers.

#### G58 · `preamble:blocked-route` (adds nothing)

**Already stated** by the topic: a target or authority contradiction returned (R4c, R87c); unbounded coverage and missing or untrusted baseline facts fail closed (R433b, R601a, R601b, R607, R613); an incomplete correction packet at step 0 (R495a). Two blocked causes name the route on the drafted actions, because the drafts check merges no preamble topic (tooling T4): a readiness helper's setup failure (R52e, `review.planning`, G11) and an archived-correction condition failing with the exact state and no effect (R97, `review.delivery`, G20); the routes repeat the preamble's default and A4b drops them.

#### G59 · `preamble:findings-route` (adds nothing)

**Already stated** by the topic: an open line leaves by the findings route, the review remediating nothing (R104, R149e); a proof gap and work shifted back to the user enter as open lines (R303b, R352).

#### G60 · `preamble:record-header` (adds nothing)

**Already stated** by the topic: the kit's state declaration is the header plus the route's commit and trailers (R41, R42, R43, R44, R45, R46, R47, R48, R49, R136, R137, R138, R139, R140, R141, R142, R143, R144); the entry's `source` and `authority` carry the provenance, automatic or human, and a missing approval is a blocked cause (R51f, R146g, R563a, R600); no separate confirmation artifact (R492a).

#### G61 · `command:admission` (adds nothing)

**Already stated** by the item: the action's own prerequisites and placement, no stored frame or entry name admitting it (R4b, R6c, R87b, R89c, R93b, R592); the baseline facts verified and a conflict a blocked cause, never a workspace created or moved (R51b, R146f, R312, R273, R377); a transfer verifies the exact accessible checkpoint (R277b); the archived own-branch case admitted under its conditions (R98, R774; KM-11).

#### G62 · `command:worktree` (adds nothing)

**Already stated** by the item: the transfer to the change's exact workspace before placement, no generic worktree as a substitute (R134a, R376).

#### G63 · `command:integration-check` (declared in `catalogue-additions.md`; the frame's and change's definition)

**Rows.** R101, R155b: the tree match is the helper's result record, read by `review.delivery` and never rerun there.

#### G64 · `command:model-roles` (adds nothing)

**Already stated** by the item: the pair resolved only after isolation is selected, from the role configuration and project overlay or an owner-named pair; a tier above default a situational recommendation with reasons that needs the owner's recorded approval; roles choosing no isolation and rigor selecting no pair; an in-context review asking no reviewer question (R61b, R227, R434, R435a, R436, R528b, R540, R624; R518 and R539 for the role's default tier and the one owner question). "Rigor informing the recommendation" (R227) is the item's "situational recommendation with reasons".

**Cut.** The controlling-plan step of the precedence in R518 and R539 ("the controlling plan, then current owner Direction, then the role"): `superseded:M3`, as frame rows 1841 and 1842 are; the plan holds no reviewer choice (for-owner, R519 and R520). R1 (AF-5, 2026-11-09): the earlier "Already stated" named a controlling-plan precedence the item does not have.

#### G65 · `command:openspec-apply-instructions` (adds: held item H-K5)

**Already stated** by the item (and `fact:plan.progress`): the nested task progress read through the CLI's `openspec instructions apply --json`, returned unchanged (R302; the first clause of R94b).

**Surviving statement (H-K5, adds to the Definition).** When the owner names a store or the environment reliably detects one, verify first that the installed CLI supports store discovery and `--store` propagation; with a capable CLI, discover the store id and pass it to status, instructions and every applicable follow-up call. When a store is required and the CLI lacks the capability, fail closed and report it; never fall back to the nearest local root. When no store applies, record the local-root result and the exact capability limitation, and claim no store-handling proof.

**Rows.** R94b, R347, R348.

**Cut.** "the installed Verify workflow's supported … context path" (M12: the Verify skill is dropped; the helper runs the CLI directly); "Change Review SHALL" as the subject (the guard runs where the CLI is called, so the helper carries it; `review.delivery` reads the fact the helper observes). Stores are not outside the design: the frame placed the OpenSpec skills' store-selection rows (frame rows 828, 925, 968, 1057, 1138) `left-to:openspec` as CLI usage, but these three rows state the kit's own guard around that usage (verify, propagate, fail closed, record the limitation), which no register decision removes and no item states; so they keep their destination and the guard is held for the helper's Definition. R1 (AF-2, 2026-11-09): the earlier "Already stated" claimed store handling the item does not have.

#### G66 · `command:openspec-archive-rehearsal` (adds: held item H-K4)

**Already stated** by the item and its callers: the rehearsal against the qualified default ref on every readiness run (`plan-readiness`) and at the delivery review, merge conflicts report-only, setup failure a block, the archive-applicability check of changed deltas a plan defect when it fails (R52d, R59, R153, R349; the "every round" of R52a and R283a). `review.delivery` reads the rehearsal result its route command records, as `review.planning` reads readiness.

**Surviving statement (H-K4, adds to the Definition's whitespace sentence).** Every run, at readiness before the plan commit, at the delivery review and at completion, applies the full-tree whitespace policy to the prospective tree against the qualified default ref, not only the completion run. A finding on captured evidence proven byte-identical to its reviewed source is recorded as non-blocking with its raw diagnostics and byte proof, never as a clean result or a waiver; a finding without that proof, or without a helper label, blocks: a plan defect at readiness, a finding at the delivery review. The completion-owned formatting corrections stay completion's.

**Rows.** R52a, R283a, R283c (the policy on every round; the preserved-evidence finding non-blocking and never clean; missing proof blocking). Change row 141a states the same duty for `plan-readiness`'s runs and was read as already stated by change G35; it is cited here, not edited.

**Cut.** The helper's flags and the qualification of captured-output roles (mechanics, as the frame's G41 cut them; the evidence entries record the preserved paths, M4). R1 (AF-1, 2026-11-09): the earlier "Already stated" claimed the whitespace policy on every round, which the item runs only at completion and in its bounded form.

#### G67 · `command:openspec-preflight` (adds nothing)

**Already stated**: the structured diagnostics, status and validation run by the command before any record is written (R10, R94a).

#### G68 · `command:plan-readiness` (adds nothing)

**Already stated** by the item: readiness applied and recorded before the review, a failed result blocking the route, repeated scenario names rejected with the runtime exception, strict validation and archive failures as defects, the schema-reported paths and `isPlanningComplete` verified (R51c, R61a, R187b, R190, R212a, R224, R283b). R190's "exactly one Documentation Plan and one Evidence and Acceptance Plan" is M4: the sections dissolve; the readiness check verifies the artifacts the schema reports.

#### G69 · `command:session-launch` (adds nothing)

**Already stated** by the item: the return route to the planner carrying the recorded approval as sufficient authority, a fresh planner when none can take it, the one helper command from the change's worktree deriving repository, branch, change and checkpoint (R66b, R69d, R536, R587c).

#### G70 · `fact:plan.progress` and `fact:git.changes` (add nothing)

**Already stated**: the CLI-reported nested task progress, any incomplete nested task making the delivery incomplete (R152, R595); the changed paths since the baseline (R596). `review.delivery` is a reader of both (`plan.progress` names it since the frame's Q4).

#### G71 · `information:change` (adds nothing)

**Already stated** by the specs entry's repeated-scenario rule (R223; change R137).

#### G72 · `profile:reviewer` and `profile:user-selected` (add nothing)

**Already stated**: read-only, writing no repository file and launching nothing, its selection and runtime truth recorded (R32, R126, R209b, R334b, R416, R752b); an unusable configuration stops dispatch for the owner's exact pair, recorded as selected-only (R435b).

## Part H. Groups the earlier distillations hold for the review actions (adjustment 1)

Each held group of the planning, frame and change distillations is cited (its reading is already in a group above and the draft carries it) or absorbed (a sentence of the surviving statement comes from it). Rows are the other ledger's.

- **planning G37** (rows 45f, 525b, 530b, 538b, 802a, 802b, 835): **absorbed** into G10 (`execute-now-or-hold`): the owner's confirmation of the meaning starts nothing before the plan passes and the execution approval is recorded apart from plan stability (45f, 525b, 802a, 802b: in the design the approval is asked at `review.planning`, M1; the kit's "unless the owner withholds it at confirmation" becomes the hold route), and the plan is presented for execution only when review is complete and every line disposed (835); **cited** by G8 (`plan-faithful`): an observable comprehension defect is a finding and style preference is not (530b), a heading or label proves nothing about content (538b).
- **planning G28** (rows 68c, 72, 78b, 804, 834, 837, 851): **cited** by G11 (the plan passed route): the writer hands the plan automatically and decides neither stability nor execution; the route's commit freezes the plan; a later edit re-enters `change.write` by `correct plan`. Nothing to add: `change.write`'s plan written route and G33 carry the writer's side.
- **planning G35** (row 146d): **absorbed** into G28 (`verify-each-finding`) as "when no line needs correction, record the nonblocking input and take the resume route": a run of `review.dispose` whose lines are all rejected or overtaken returns to the raising action (G30, `resume`).
- **planning G92+G37** (row 601d): **cited** by G9 (`envelope-and-sequence`): a roadmap-origin plan is assessed on its captured origin and actual prerequisites without recurring strategy-fit checks; the strategy and sequence themselves are `idea.propose-sequence`'s review.
- **planning G38** (rows 602b, 697): **absorbed** into G17 (`outcome-evidenced`): the delivery compared with the objective and the plan, each difference classed as overbuild, a plan defect, a sequence defect, necessary complexity or a separate outcome (602b); for a sequence item, whether delivery changed the sequence's priority, order, dependency, boundary or objective, recorded for completion's one reconciliation (697; `change.complete` consults the sequence once, A1c).
- **frame G62** (rows 623, 732, 1730a, 1730b, 1774b, 1833, 1834, 1874a): **cited** by G10 (623: the execution permission recorded on the entry and discharged at execution; 1730b: the later obligations summarized at the stop; 1874a: planning-correction and execution authority distinct, grantable together), G7 (1730a, 1774b: the planned proof assessed, whole plan at new and affected items at bounded, nothing marked passed) and G8 (732: owner, consumers, treatments and tasks; 1833, 1834: the prospective decision and the actual artifacts assessed apart).
- **frame G63** (rows 725b, 1258, 1284, 1285, 1286, 1287, 1289a, 1299, 1300, 1301, 1302, 1306, 1307, 1308, 1309, 1310, 1311, 1312, 1313, 1314, 1315, 1316, 1317, 1318, 1319, 1320, 1321, 1322, 1323, 1324, 1325, 1326, 1327, 1330, 1332, 1333, 1334, 1335, 1336, 1337, 1338, 1340, 1341, 1342, 1343, 1344, 1345, 1346, 1350, 1351, 1352, 1353, 1354, 1359, 1360, 1361, 1362, 1363, 1365, 1366, 1374, 1378, 1382, 1389, 1395, 1400, 1401, 1402, 1806a, 1836, 1980): **absorbed** into G15 (`review-delivery`): the delta-section reading of requirements (added and modified by the delta text; removed gone, with the non-evidence cases; renamed by unchanged behaviour, no symbol rename required; a removal-only change needing no implementation mapping; scenarios under removed requirements skipped: 1285–1287, 1289a, 1300, 1301, 1308–1311, 1314–1317, 1320–1322, 1324, 1325, 1330, 1332, 1333, 1335, 1336, 1340–1343, 1346), design decisions followed (1352, 1353), project patterns (1359–1361), the responsibility map and unapproved overlap (1980); **cited** by G14 (`read-delivery`: the task totals from the CLI, the deltas and their sections, the baseline requirement for a rename, the design's decisions: 1299, 1306, 1307, 1323, 1350, 1351), G16 (`documents-match-plan`: 725b, 1836), G17 (`outcome-evidenced`: 1806a) and G18 (the review entry: the finding's recommendation, file and line references, and the kit's scorecard and grades, not carried: 1284, 1302, 1312, 1313, 1318, 1319, 1326, 1327, 1334, 1337, 1338, 1344, 1345, 1354, 1362, 1363, 1365, 1366, 1374, 1378, 1382, 1389, 1395, 1400, 1401, 1402; 1258 is the purpose, G13).
- **frame G63+G61** (rows 1835a, 1835b): **absorbed** into G14 (1835a: the approved documentation result established from the decision, the drafts, the tasks and proofs, the accepted requirements and the reviewed corrections) and G16 (1835b: every action and owner-consumer relationship delivered).
- **change G15** (rows 4b, 9a, 40d, 59b, 79c, 84a, 86a, 88a, 89a, 91c, 96c, 98b, 99c, 104c, 116a, 118b, 120a, 129b): **cited** by G30 (`correct plan`: every edit to an existing plan, whichever action raised it, before or after execution began, re-enters `change.write` by this route and is never an owner entry: 4b, 9a, 79c, 89a), G28 (`verify-each-finding`: the consolidated input, affected artifacts, consequences, validation, risk and authority before routing; ambiguous input clarified by its owner; the protected-plan decision retained: 40d, 84a, 91c, 118b) and G29 (`correction-reach`: class and reach; ordinary implementation detail the plan allows is execution's and reaches no plan; the materiality and boundary tests; a no-change or implementation-only assessment starts no plan revision or review: 59b, 86a, 88a, 96c, 98b, 99c, 104c, 116a, 120a, 129b).
- **change G16** (rows 28e, 52, 53b, 53d, 59c, 73b, 100a, 108c, 119b, 120b, 120c, 125, 131c, 136a, 139c, 329): **cited** by G3 (`read-plan`: coverage new on a first plan and bounded after a correction unless marked effectively new, classified by the review and not by the writer, the invalidated claims read, only invalidated checks repeated: 28e, 52, 53b, 119b, 131c, 139c), G8 (`plan-faithful`: closure across every materially affected accepted owner; the right owner, every consumer, justified treatments, every task: 136a, 329), G10 (`execute-now-or-hold`: execution resumes only after the plan passes and the retained authority still applies: 59c, 100a, 120c) and G11 (`plan passed`: the review decides stability; after a post-delivery correction the plan goes on through execution to the delivery review: 53d, 73b, 108c, 120b, 125).
- **change G14** (row 322b): **absorbed** into G16 (`documents-match-plan`): the delivered document compared with the draft, material divergence recorded, the canonical document owning the result after delivery.
- **change KM-11, no group** (row 439c): **absorbed** into G15 (`review-delivery`): the pre-integration record matches the delivery commit apart from the ledger itself, declaration edits flagged, the check not rerun.

## Awaiting the owner

Q1 (the disposition entry's name), Q2 (where the effectively-new question is asked) and Q3 (item 29) in `for-owner.md` were drafted as recommended. The owner answered on 2026-11-09 (for-owner.md, Owner answers; the sheet's numbering there is 1 item 29, 2 the round count, 3 the entry's name, 4 effectively new): the name and the effectively-new placement as recommended, no change; the round count by its option (a), applied to H-R1 (G36); item 29 by the owner's own standard, applied to `plan-faithful` (G8). Nothing awaits the owner.

## Departures recorded in this pass

- **D1.** `review.delivery`'s one review step becomes three: `review-delivery` (the implementation), `documents-match-plan` (the documentation family) and `outcome-evidenced` (the evidence per done item and the outcome). G15, G16, G17.
- **D2.** The kit's Preflight stop for the owner on a bounded correction that proved effectively new becomes a Blocked if on `read-plan` and `read-delivery`. G3, G14.
- **D3.** The acceptance preview is presented at `execute-now-or-hold`, not by a review step. G10.
- **D4.** `review.dispose` gains the `resume` route to the raising action, selected by reach `none`. G29, G30.
- **D5.** The archived-correction review is a scope condition of `read-delivery` and `review-delivery`, pending A1c. G14, G15.
- **D6.** The effectively-new question is asked at the proposing action's stop, proposed by `review.dispose` on the disposition entry. G29.
- **D7.** `review.dispose` writes its own `review disposition` entry; no review line is edited. G31, G56, G57.
- **D8.** `review.worker`'s card had a Blocked if on `read-product`; a worker has only its return route (schema §4, invariant 6), so a defective packet is a failed result the dispatch handles, stated in the step's text. G22.

## Counts

Rows grouped: 753 with an action, rule, fact, information, command, profile or preamble destination, plus 24 `routing-layer:` rows in G35 (Part E) and the five decision rows R775–R779. Groups: G1–G72 (G19 points at G2). Held items for A4b: H-R1, H-R2, H-R3, H-R5, H-R7 (rules), H-I1–H-I4 (the two ledger items), H-K4 and H-K5 (the `openspec-archive-rehearsal` and `openspec-apply-instructions` helpers, added by R1 after the audit, G66 and G65); the drafted templates are listed in `drafts/review.mapping.md`.
