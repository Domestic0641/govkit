# Distillation: frame

Pass 3 (distiller, Claude Fable 5.1, 2026-10-26), under brief §8. Every ledger row whose destination is an action, rule, fact, information, command, profile or preamble element is in exactly one group below. Each group names its destination, the surviving statement the draft will carry, the rows absorbed, what was cut and why, and any departure from the kit (`departure:`). No action is drafted from this workflow (brief §5): rows classified to actions are grouped in Part A as "held", with a one-line reading per destination and no surviving statement, for the workflow that drafts the action. No row awaits the owner: C1–C3 were decided before this pass and the frame ledger carries no `conflict:` row.

Vocabulary: the surviving statements use the framework's names only. The change's planner session is where `change.propose`, `change.write`, `review.planning`, `review.delivery` and `review.dispose` run; `review.worker` is the one isolated reviewer; `change.execute` supervises `execute.worker`; `change.complete` archives and integrates. The kit's workflow names (Change Initiate, Plan Review, Change Update, Change Review, Change Complete, Preflight, Stage 1, Stage 2), its records (`plan-review.md`, `findings.md`, `evidence.md`) and its helpers (`session-handoff.mjs`, `paseo-workspace.mjs`) appear only in the ledger and in the Cut lines.

How this distillation relates to the planning one (`conversion/planning/distillation.md`). Twenty-two rules, one fact (`project.context`), one command (`admission`), two preamble topics and one profile were already distilled there from planning sources, and `drafts/planning.md` carries the result. For those, the frame group states what the frame rows **add** to the planning group's surviving statement ("Adds to planning G<n>"); the two statements together are the catalogue text. Rules the planning drafts do not carry (`build.coding`, `docs.agent-instructions`, `review.isolation`) get a complete statement here. Planning rows are cited by planning group only, never by row number.

Dedup rules applied (§8): one place per duty; two actions make a rule, one action makes step text; enforced is not stated; conditions survive, prose does not; specs inform wording and are not copied; every statement says who observes, judges, does or asks. Four rows were re-targeted in this pass (`3:` in the Note): R1200 to `owner.continue-or-stop`, R1282b to `tool:role-separation`, R1398 to `superseded:M14`, R1399 to `dropped:severity grades`. Pass 4b (distiller, 2026-10-26) re-targeted R311–R313 from G2 to G45 (`4b:` in the Note; owner decision O1) and named the observing helpers in G32 and G34. Pass 4c (distiller, 2026-10-26) moved the independent plan and delivery review rows and the execution approval from G2 and G3 to the held groups G62 (`review.planning`) and G63 (`review.delivery`), after the owner restored the gate review actions (`4c:` in the Note); no row changed group otherwise.

## Part A. Held for other workflows

No surviving statement. The parenthetical after each destination is the reading the drafting workflow starts from. The upstream OpenSpec skills (M12) supply most of these rows, so the same duty often arrives from two or three skills; the drafting workflow states it once.

### G1 · `change.propose` (planning action; rows from the upstream propose, new-change and ff-change skills)

The planning drafts are at owner review. These rows were not available to planning pass 3; the planning owner review, or the next planning sitting, absorbs them into `drafts/planning.md`.

- `action:change.propose/purpose`: R819a, R912a. (The request that reaches planning authorizes planning only; an instruction to build or fix in it does not carry forward, and no project code is edited.)
- `action:change.propose/route:meaning-written`: R897, R898, R899, R950, R1111, R1112, R1113. (The route's commit names the change, its folder and the artifacts written; a conditional artifact that was skipped is named with why.)
- `action:change.propose/step:target-name`: R839, R936, R1068. (The target name is derived from the owner's description; its form is OpenSpec's, `left-to:openspec`.)
- `action:change.propose/step:what-solution`: R841b, R875, R876, R877, R1089, R1090, R1091, R2010a. (Inspect the relevant project read-only and in proportion before drafting, reusing findings; identify the target project and, when source is unavailable, state the limitation and ask only when it materially affects the plan; ground the solution in what was found, keeping observed behaviour, assumptions and proposed additions apart and surfacing conflicts with existing specs rather than deciding silently; record minor assumptions in the proposal and design; identify the requirements and prerequisites the confirmed outcome needs and include them.)
- `action:change.propose/step:write-meaning/blocked`: R916, R959, R1129. (A change folder of the approved name already exists: a blocked cause; whether to continue that change is the routing layer's.)

### G2 · `change.write`

- `action:change.write/context`: R267. (Context `same` in the planner's session, contingent to `fresh` when the open item addressed to this action carries coverage `effectively new`; the owner's yes at `change.propose` covers the fresh planner and the isolated review after it; principle 11, M3, schema §6b.) prop: change remediation C, 2026-10-27 (owner AU5, leave Q4): re-pointed to `action:change.propose/context` (the same contingency on `idea.intent`); `change.write` is plainly `same`.
- `action:change.write/step:plan-documentation` (was `step:*`, assumption A5; re-pointed by change remediation C, 2026-10-27, owner leave Q4, `prop:` on each row; the change drafts' label): R707, R708, R709, R710, R711, R712, R714, R715, R716, R717, R718, R719, R721, R722, R724, R734, R736. (For a new or materially revised procedural or technical document: establish reader, starting condition, outcome, authority boundaries and canonical sources; derive the smallest complete execution path and organize around it, orientation apart from execution; headings for phases or actors, numbered steps for ordered actions, bullets for criteria, prose for rationale; shared requirements defined once; prerequisites, evidence, authority, stops and failure consequences kept with the step they constrain; actor and lifecycle responsibilities separated; when composing part of another procedure, the exact start, stop and remaining owner; rewrite a coherent section rather than patch sentences; concrete procedural language; test the finished procedure from the reader's starting point; the target is the smallest complete document the reader need not reconstruct. Before writing, inspect the smallest complete related-document set and confirm facts, ownership, placement, entry points, references, affected consumers and any synchronized copy; write the canonical owner first, then consumers and navigation, under `docs.quality` and `owner.clear-communication`. An accepted substantial draft is decision-bearing: it is preserved in the change's drafted documents, stating whether it replaces a document, a section or supports one, before the plan is complete; the kit's Documentation Plan locator is `superseded:M4`.)
- `action:change.write/step:meaning-still-holds`: R1443b; R2132 re-pointed to `step:write-plan` by change remediation C, 2026-10-27 (owner leave Q4): the writing step reconciles each affected owner. (A finding at a later artifact may reach an earlier one, in either direction; what reaches the proposal or design is prior and goes to `review.dispose`. Readiness starts from the plan's material behaviour and the smallest accepted requirement and scenario set it affects; every affected spec owner has a delta or an evidence-backed unchanged conclusion; a list of the deltas written proves no completeness.)
- `action:change.write/step:write-plan`: R825, R878, R997, R1092, R1409a, R1440, R1442, R1444, R1452, R1899, R1909, R2029, R2081, R2130, R2131. (One spec delta per capability the proposal lists, preserving an existing capability's path; tasks carry no generic explore or plan work, only investigation specific to an unresolved question; every task carries decision-bearing detail or an exact locator, boundaries and proof so a fresh executor continues from the repository; the written plan is checked for coherence with itself and the approved meaning (contradictions, gaps, duplication), reading the touched artifact and the others, and a coherent plan gets no revision; the plan carries its documentation and proof obligations (each task's proof, each done item named by a proof or marked for the owner); an absent artifact or empty obligation set is never "assessed", it returns the plan for correction; readiness predicts nothing implementation-dependent, OpenSpec status and strict validation are inputs to it and no substitute; the readiness check is `command:plan-readiness`, run before the plan's commit and again by the review that reads the plan.)

### G3 · `change.execute`

- `action:change.execute/purpose`: R1137. (Implement the tasks of the approved plan, supervising the loop.)
- `action:change.execute/route:blocked`: R1196, R1197, R1198, R1206, R1234, R1235, R1238, R1239, R2011b. (An unclear or ambiguous task, an error or blocker that `recovery.bounded` does not resolve, a design issue the implementation reveals, or work beyond what the specs and tasks describe is a blocked cause: it is surfaced with the finding, never guessed at, absorbed, narrowed, deferred or simplified away, and goes to `review.dispose`, which routes it as far back as it reaches; never to the owner directly.)
- `action:change.execute/route:tasks-done`: R1171, R1192, R1205. (Every tracked task ticked and verified; the route commits the ticked tasks entry and the evidence once every `verify-units` line is pass or corrected; the independent review is `review.delivery`'s, and archive is `change.complete`'s.)
- `action:change.execute/step:*`: R475b. (After the branch takes a default update: requalify only the affected meaning, scope, proof and authority; no conflict resolution or publication beyond the grant.)
- `action:change.execute/step:are-the-tasks-done`: R743a, R1240, R2011a. (Tick a task only when its specified behaviour is fully implemented and verified, never when partial or deferred; work the approved plan requires stays unfinished delivery work until done; for a documentation task, re-read the delivered relationships and run focused factual, structural, link, generation and behaviour checks for the documented claims, recording commands, observations, results and limitations in the evidence entry.)
- `action:change.execute/step:plan-executable`: R435b, R1168, R1199. (A privacy, permission, safety or containment failure stops at once; a CLI blocked state (`plan.progress`) and an error or blocker that bounded recovery does not clear mean the plan cannot be executed as written: the blocked route to `review.dispose`, whose owner escalation it is.)
- `action:change.execute/step:next-tasks`: R1187, R1194, R1232. (For each pending task decide do or delegate; continue to the next task until all are done or the action is blocked.)

### G4 · `execute.worker`

- `action:execute.worker/route:return`: R1203. (The drafts: the evidence entries for the tasks done in this session.)
- `action:execute.worker/step:is-each-task-done`: R1176, R1189, R1233. (Read the plan the tasks come from, passed on the delegate route, before starting; carry out each task exactly as the plan writes it.)

### G5 · `change.complete`

- `action:change.complete/record:change-ledger.completion`: R1557, R1558, R1559, R1561, R1694, R1695, R1697, R1698. (The completion entry records the change, its archive location, whether and which specs were synchronized and what changed in them (requirements added, modified, removed, renamed), and any capability retired with the deleted spec's purpose and checkout-scoped recovery guidance.)
- `action:change.complete/route:archived`: R1481, R1611, R1672, R1711, R1712. (The route's command archives the completed change and synchronizes the deltas into the main specs in one transaction, the sync before the move and never in the background, verifying the main specs before the change moves; the CLI's own behaviour is `left-to:openspec`.)
- `action:change.complete/step:owner-acceptance`: R498, R1774c, R1807, R1996. (The one stop, after `review.delivery` has passed: present every done item marked for the owner with the relevant evidence, expected result and safe alternatives, accept a combined answer or guide the owner item by item, never infer acceptance; the same approval covers the previewed sequence of integration, publication and cleanup effects, local-only approval staying local, historical cleanup only for exact inventoried candidates; every obligation ends with one honest result (passed, delegated, not applicable, waived), a missing result, an unexplained not applicable or a waiver without the owner's exact words and known limitation is rejected; new meaning, scope or relevant facts requalify.)

### G62 · `review.planning` (review action; held rows moved from G2 in pass 4c, owner 2026-10-26: gate reviews are actions)

The independent review of the planning chain and the execution approval. Pass 4b had these as `change.write`'s plan Review and its closing stop; pass 4c re-pointed them (`4c:` in the Note). The writer's self-check `review-plan-fidelity` keeps no frame row: every frame row about the plan review describes the independent review. **Owner 2026-10-27 (renamed `review.planning`; `prop:` in the Note):** the action is a series of judgments that run across the whole plan, one review step and one entry line per judgment, each reading whatever records it needs, not one step per record: `objective-sound`, `research-settled`, `solution-follows`, `done-items-reached`, `plan-faithful`, `envelope-and-sequence`, then `execute-now-or-hold`. The steps `review-chain` and `review-plan` are replaced; the review of the specs and tasks against the proposal and design stays `change.write`'s `review-plan-fidelity`, which `plan-faithful` re-reads. The five `review-plan` rows are re-pointed by content: R732, R1833, R1834 to `plan-faithful` (documentation plan coverage, prospective documentation decisions, the actual planning artifacts; R1834's share for the proposal and design is `solution-follows`); R1730a, R1774b to `done-items-reached` (the planned proof per task and the owner's done items). The framework carried no row for `review-chain`.

- `action:review.planning/step:plan-faithful` (R732, R1833, R1834) and `action:review.planning/step:done-items-reached` (R1730a, R1774b); before 2026-10-27 all five were `step:review-plan`. (Review criteria for the specs and tasks: the plan covers the correct documentation owner, every directly affected consumer, justified treatments and every resulting task; the planned proof per task and the intent's done items are assessed for completeness, proportionality, feasibility, stable numbering, claims, expected results, timing and coverage of material risk, for the whole plan at coverage `new` and for the affected ones at `bounded` (coverage settled at `read-plan`), explained to the owner as later obligations and never marked passed; prospective documentation decisions (need, audience, owner and location, consumers, structure, navigation, followability, actions, tasks, proof) and the actual planning artifacts are assessed separately, neither proving the other, the artifacts under `docs.quality` and `planning.protected-meaning`; the proposal's and design's share of that artifact check is `review-chain`'s (R1834 left unsplit in pass 5b, AU12: one duty, applied where each artifact is read). R311–R313, the usable-or-unusable decision on a flagged isolated result, moved to G45 in pass 4b: owner decision O1, 2026-10-26.)
- `action:review.planning/step:execute-now-or-hold`: R623, R1730b, R1874a. (The execution approval is asked once per approved meaning, `only if no execution approval is recorded for this meaning` (C2), after `review-chain` and `review-plan` leave no open line; the owner sees the later obligations (proof per task, their own done items) and may give feedback, which is never recorded as acceptance; planning-correction authority and execution authority stay distinct and the owner may grant both in one request (`owner.requests`); a permission the owner gives ahead for this boundary is recorded as the `execution-approved` property of the review entry and read by `change.execute`'s command, never carried in a route.)

### G63 · `review.delivery` (review action; held rows moved from G3 in pass 4c, owner 2026-10-26: gate reviews are actions)

The independent review of the delivery against the plan. Pass 4b had these as `change.execute`'s delivery Review; pass 4c re-pointed them (`4c:` in the Note). The supervisor's self-check `verify-units` (one unit against its task and proof before the tick) keeps no frame row: every frame row about the delivery review describes the whole-delivery independent review.

- `action:review.delivery/step:read-delivery`: R1299, R1306, R1307, R1323, R1350, R1351, R1835a (5b: split from R1835, AU11). (What the review reads at the delivery commit: the task totals and remaining tasks (`plan.progress`); the delta specs, each requirement with the delta section it sits under (ADDED, MODIFIED, REMOVED, RENAMED), the section deciding the check; for a RENAMED requirement the baseline in the main spec under the FROM name, or the TO name only when the main spec is already synced, its body and scenarios being the evidence for the behaviour kept; the design's key decisions where a design exists; the approved documentation baseline from the tasks, proof obligations, accepted requirements and reviewed corrections.)
- `action:review.delivery/step:review-delivery`: R725b, R1258, R1285, R1286, R1287, R1289a, R1300, R1301, R1308, R1309, R1310, R1311, R1314, R1315, R1316, R1317, R1320, R1321, R1322, R1324, R1325, R1330, R1332, R1333, R1335, R1336, R1340, R1341, R1342, R1343, R1346, R1352, R1353, R1359, R1360, R1361, R1806a, R1835b (5b: split from R1835, AU11: "every action and owner-consumer relationship delivered"), R1836, R1980. (The criteria against the plan: completeness (every task done; each incomplete task, including undescribed checkboxes, is a finding, never inferred complete), correctness (each ADDED or MODIFIED requirement implemented to the delta text and its scenarios handled and tested; each REMOVED requirement's behaviour gone, with matches in artifacts, docs or code serving an ADDED requirement not counting as evidence either way and no "not found" finding raised; each RENAMED requirement's behaviour kept, judged against the baseline spec and without requiring code identifiers renamed; a change that only removes or renames has mapping and scenario coverage not applicable, not unverified), coherence (the design's decisions followed; new code consistent with project patterns, naming, structure and style under `build.coding`); intentional omissions (skipped specs, optional design, no task tracking) respected and never invented to obtain a clean report; the delivered documents compared with the drafts in the plan, material divergences recorded, every action and consumer relationship of the documentation baseline delivered, and the smallest complete actual documentation surface inspected under `docs.quality`, with task completion, resolved links, a named owner or conformity with a flawed plan substituting for none of it; for a whole delivery every task's proof independently verified, for a bounded delivery only the affected ones (coverage settled at `read-delivery`); the result compared with the responsibility map where the change wraps upstream behaviour (`planning.compose-existing`), unapproved overlap removed or routed.)

- `action:review.delivery/record:change-ledger.review`: R1284, R1302, R1312, R1313, R1318, R1319, R1326, R1327, R1334, R1337, R1338, R1344, R1345, R1354, R1362, R1363, R1365, R1366, R1374, R1378, R1382, R1389, R1395, R1400, R1401, R1402 (moved from G3 in pass 5b, AU10: the verify skill's report is the independent delivery review's entry, brief §13 "gate reviews are actions"). (The content of an `open` or `corrected` line of the delivery review: a finding names what was found (requirement not found, removed requirement still implemented, renamed requirement's behaviour lost, implementation diverging from a requirement, scenario not covered, design decision not followed, project-pattern deviation), with file paths and line ranges as evidence and one specific actionable remedy, never a vague "consider reviewing"; counts of what ran and what was found appear in the review's summary. The kit's three dimensions, severity grades and scorecard table are `dropped:severity grades` and `superseded:M14` (review-design D2).)

## Part B. Rules

A rule's surviving statement is the catalogue Statement the draft will carry. "Adds to planning G<n>" means the planning distillation already states the rule from planning sources and `drafts/planning.md` carries it; the frame sentences are added to that statement, not a second rule.

### G6 · `rule:build.coding` (complete statement; not in the planning drafts)

**Surviving statement.** When implementing or reviewing code: make the smallest focused change that satisfies the approved behaviour, and make every changed line support the approved outcome, including the documentation, evidence, migration and cleanup it needs; a small diff is not a complete change. Follow the project's existing structure, naming, error handling, dependency and configuration patterns unless the approved plan changes them. Keep interfaces narrow, dependencies explicit and side effects near clear boundaries. Make deterministic logic understandable and testable on its own without reshaping production design for tests. Prefer clear names and data structures over ad hoc string handling or comments that restate mechanics; document public behaviour and comment non-obvious decisions, constraints and reasons. Fail visibly with actionable context; swallow no error without an explicit recovery contract. Extract shared logic only for demonstrated reuse or a stable production boundary. Remove dead code the change introduces; unrelated pre-existing cleanup is follow-up unless in scope. Preserve unrelated edits and avoid formatting churn and opportunistic rewrites. Language and framework conventions belong to each project.

**Rows.** R799, R800, R801, R802, R803, R804, R805, R806, R807, R808, R809, R810, R1190, R1236.

**Cut.** The scope sentence ("use this standard when") becomes the rule's Applies (cited by `change.execute`, `execute.worker` and `review.delivery`). The apply skill's two restatements of "minimal and focused" are the first sentence.

### G7 · `rule:docs.agent-instructions` (complete statement; Applies: kit maintenance only)

**Surviving statement.** Agent instructions follow `docs.quality` and `docs.one-owner`, and in addition: a procedure makes its executable path clear, naming the actor, the ordered actions and decisions, the criteria, the expected outcomes, the next route and the stops, and keeps each decision with the information needed to make it, so no reader reconstructs sequence or consequences from scattered prose. A procedure that relies on a named state, frame, classification or record defines every field that affects a decision: its meaning, its authoritative source, the precedence when sources can conflict, how it is reconstructed or requalified, and what happens when it is missing, conflicting or stale; an ordinary human procedure carries none of this machinery. Every decision that routes, permits, rejects or stops work states its input, its criterion, its possible outcomes, the next route or stop and any condition that requires requalification; when it selects a workflow or skill it names the compatibility dimensions compared and the outcomes that establish incompatibility, and exact domain qualification stays with its canonical owner. Use numbered steps for actions and decisions and state each result, condition, stop, submission, recovery and handoff at the step that needs it; refer briefly to facts and canonical rules, show shared facts and applicable rules once, preserve uncertainty, and keep technical diagnostics accessible outside ordinary reading; add subsections only when they help. Static instructions identify required inputs and authoritative sources; generated instructions supply observed values and their limitations. Put content where the agent's harness loads it; do not script judgment the agent should make; do not restate what a helper enforces; create no competing procedure prose or order in configuration or renderer code. The rule stays generic: no fixed template, table, diagram or formal state machine, and no copy of a domain field list. The always-loaded agents block carries only the plain-language reminder and a reference; the detailed writing rules live in `docs.quality` (the generated block is `left-to:kit-mechanics`).

**Rows.** R701, R702, R704, R705, R1888b, R1892, R2000, R2001, R2085a.

**Cut.** The CLI-instruction section names (Procedure, Facts, Rules, After confirmation) and the authoring-aid template path (R704): the action schema is now that structure; "existing wrappers adopt this when they migrate" (kit history).

### G8 · `rule:docs.one-owner` (adds to planning G69)

**Surviving statement.** Adds to planning G69: ask one question before writing, what documentation is required, why, for whom and where it belongs, and answer it proportionately: a small local correction may need only the current document, a change to reusable knowledge a canonical owner, consumer changes, navigation and proof. Document knowledge readers will need after the current interaction to use, maintain, verify, govern or safely change the project (behaviour and interfaces, setup and operation, architecture and rationale, permissions and safety boundaries, failure and recovery, lifecycle decisions, evidence needed to interpret claims); do not preserve transient narration, repeated reasoning, information owned elsewhere or detail with no continuing reader need, and a code change needs no prose by default, nor a documentation-only change a governed product change. Name who must use the information and what they must understand, decide or do, distinguishing maintainers, operators, users, decision owners and agents when their tasks differ; a shared canonical explanation still needs enough local orientation and pre-action information at each entry point. Classify the target before choosing a path: project documentation belongs to the project, kit documentation to the kit's source, never to an installed copy; the project's documentation map gives default locations (`left-to:project`), and `docs/` is not a catch-all for specifications, plans, task ledgers, evidence or strategy, nor an OpenSpec change a permanent substitute for a guide that outlives it. When reusable knowledge changes materially, choose one treatment for each directly affected consumer: canonical reference only; local action and consequence; a necessary pre-action safety, permission, prerequisite, scope, timing, recovery or stop condition; audience-specific orientation or summary; a deliberately synchronized or self-contained copy with an observable reason and maintenance mechanism; removal of copied content; or none, with a reason. Group consumers only when their treatment is identical; inventory no unrelated documents; a correct link justifies neither repeating most of the rule nor hiding what the reader needs before following it. Consumers state when they invoke the owner and the local action, consequence, timing, evidence location or stop they uniquely own. In review, ask whether deleting copied shared content and keeping the canonical reference plus justified local material would lose any necessary action, constraint, navigation or understanding; if not, the repetition is a defect. Every current governing constraint stays in its canonical owning artifact; cross-cutting operational rules are linked, not copied.

**Rows.** R655, R656, R657, R659, R660, R662, R664, R665, R666, R668, R669, R671, R672, R673, R674, R675, R676, R677, R678, R679, R698, R699, R713, R720, R749, R1887, R2057a.

**Cut.** The three restatements of "one owner, reference precisely, remove duplication" inside the drafting procedure (R713, R720) say what the planning statement already says.

### G9 · `rule:docs.quality` (adds to planning G70)

**Surviving statement.** Adds to planning G70: apply every requirement relevant to the selected documentation and insert no other lens, score, checklist or taxonomy between the document and these requirements; a scoped assessment may focus on named concerns but still reports a material factual, safety or permission defect outside its scope. State what the intended reader needs for the promised purpose, agree with current behaviour and canonical sources, and stay current with the change that affects it; preserve conditions, distinctions, responsibilities, consequences, permissions, uncertainty, safety rules, authority boundaries and stops. Verify factual claims against their authoritative source; keep a time-bound fact from a governed record scoped and limited rather than turning it into an enduring claim; remove stale instructions and links once their replacement is established. Organize around the reader's purpose and likely path; define specialist terms where first needed; use an example where an abstraction could hide an action, decision, boundary, failure or consequence; distinguish required action from explanation and optional detail; put prerequisites and stop conditions before the action they constrain; keep technical precision where simpler wording would lose meaning. Orient first, keep the main path visible, defer focused detail without hiding required action; split or combine documents by audience, task, responsibility, independently useful detail and cohesion, never by a size limit. Make related documents work as one system: inspect the smallest complete set (canonical explanation, affected human and agent entry points, guides and references, useful inbound and outbound links, intentional summaries or synchronized copies), make link text say what the destination provides and the destination provide it, and preserve useful repository-local links when documents move. Headings and lists by default; a table only when readers compare the same small set of short values across several items and the grid materially helps; instructions, findings, evidence, decisions, long explanations and independently revised content use no table. A review whose target includes material documentation applies these questions inside the review, not as a separate lens or stage.

**Rows.** R12c, R681, R683, R684, R686, R687, R688, R689, R690, R691, R692, R695, R696, R1736, R1998.

**Cut.** The pointer to the clear-communication rule (R686) is the planning statement's last sentence; the agents-block trigger (R12c) is the rule's Applies.

### G10 · `rule:evidence.reuse-truthfully` (adds to planning G60)

**Surviving statement.** Adds to planning G60: when a first plan relies on an earlier change's evidence, start from that change's own evidence and completion entries and the review entries and explicitly linked supplements that can change the cited claim; preserve its authoritative terminal disposition unless an authorized owning record changed it, keep bounded supplements within their stated scope, and record current owner authority apart from historical evidence. A favourable intermediate state, an archive event or a waiver never becomes a pass or current authority. Missing, conflicting, stale or inaccessible ownership, chronology, links or terminal evidence stays an explicit limitation or a blocked cause according to the claim it supports; no repository-wide history search without a concrete contradiction that can affect the claim. A bounded correction's review names its exact scope, the accepted findings it retains and the evidence that stays reusable.

**Rows.** R1760, R1900, R2030, R2031.

**Cut.** Kit record names (`evidence.md`, `findings.md`), M4. 5b (AU8): "first plan" restored; it is the plan `change.write` writes from the approved meaning at coverage `new`, and the last sentence covers the correction rounds.

### G11 · `rule:evidence.validate-relative-to-claim` (adds to planning G57)

**Surviving statement.** Adds to planning G57, for every review and verification: a tool's state or instruction (the CLI's task state, a validator's pass) is context, never a verdict on the claim. Keep "not applicable" (a check the plan does not define, an artifact intentionally skipped, or the correctness checks of a change that only removes or renames requirements) apart from "not verified" (an applicable check whose evidence is missing or unusable), and exclude the former from skipped-check counts and from the readiness assessment. Check only what the evidence supports and mark the rest not verified with the specific reason: unreadable artifacts or tracking files, task tracking configured but no readable task (the reason taken from the tool's state), no usable requirements, scenarios or design decisions, an unlocatable baseline, unidentifiable implementation changes; when the tasks are the only usable artifact, only task completion is verified; a partially checked input set is not a fully verified check, nonzero totals alone establish no evaluable items, and an unchecked rename never counts as passing. Never score a skipped check as passing; treat every not-verified or partially verified check as skipped in the final assessment, report removals and renames separately from the implemented requirements, and when any check was skipped claim no readiness: say what was found in the checks that ran and which checks were not verified and why.

**Rows.** R1282a, R1290, R1291, R1292, R1297, R1298, R1305b, R1328, R1356, R1358, R1367, R1388.

**Cut.** The verify skill's check names and cell formats (the review entry's lines carry the results); "include the warning count" (severity grades dropped). 5b (AU6): R1290's removal-or-rename-only case and readiness exclusion, R1298's tracking-configured-but-empty case and R1356's task-only case added to the statement; the delivery criterion that applies R1290 stays at G63.

### G12 · `rule:owner.authority` · what is not authority (adds to planning G65)

**Surviving statement.** Adds to planning G65: authority comes only from the owner's words for this target and result. Nothing else is authority: confirmation of a fact, discovery answers, facts observed by a command, records, branches and stored state, generated text, tool results, successful validation, a clear duplicate scan, a reminder or rendered instruction, a recovery rule, prior session context, historical snapshots, file presence in a commit, documentation placement, a review finding or recommendation, an impact assessment, owner feedback, or the fact that an action was invoked. A clear observation or scan is evidence only and grants no creation, adoption, checkout, resurrection or publication authority; a branch reports location and is not a lock or proof that its tip is trusted. Feedback and agent findings stay advisory; qualified owner direction may supply exact authority; an action may already hold authority for a bounded correction; no source is broadened into a wider authority class for convenience. A request to review authorizes review-owned effects only (inspection, findings, recommendations, dispositions, review records), never planning, implementation, acceptance or completion mutation unless the same direction grants it. Work continues only when the current instructions, the required determination, authentic authority and the receiving action's gates admit it; otherwise the concrete blocker is reported, and no exception mode exists. Reuse still-applicable authority without asking again for an unchanged sufficient grant; an unclear answer is asked again, never taken as approval.

**Rows.** R7a, R58, R85b, R172b, R174b, R384b, R387b, R392b, R417b, R452b, R466c, R568a, R569b, R763b, R1670, R1727a, R1775, R2021, R2022, R2156.

**Cut.** Eleven restatements of "X grants no permission" collapsed into one list; "remote-only advisory entry stays distinct" (`superseded:M7`); the kit's record and footer names (M4).

### G13 · `rule:owner.authority` · exact owner overrides (adds to planning G65)

**Surviving statement.** The owner may waive a repository-required prerequisite for one named target and result; the instruction names the target, the requested result, and the specific prerequisite to waive or all remaining prerequisites for that target and result. Before acting, state each skipped prerequisite and its risk; record `waived`, never `passed`; do not request the same confirmation again; keep obeying the non-waivable limits and report failed operations honestly. An override cannot bypass platform, system, sandbox or safety controls, authorize another person or system, expand the named target or result, make a false statement true, fabricate evidence or make a failed operation successful. Silence, repository status, status files, urgency, a vague request to finish, or an ordinary action invocation is not an override.

**Rows.** R11, R134, R135, R136, R137, R138, R139, R1884, R1981.

**Cut.** Nothing material; the governed-work requirement and the agents block restate the standard.

### G14 · `rule:owner.authority` · the reach of an approval (adds to planning G65)

**Surviving statement.** An approval authorizes exactly what it names and every correction needed to achieve that exact result within the listed files or areas and the directly related rules or files that must change to keep the result consistent: implementation fixes, updating the plan so it describes the corrected result, and repeating evidence those corrections made unreliable, without another routine owner stop (C2: the execution approval is asked once per approved meaning). A new decision is needed only when a correction introduces a new result, expands beyond the listed areas, importantly changes architecture, public behaviour, permissions, risk, destructive or external effects, or adds an important effect that was not approved; a change in an action's scope needs the applicable approval. Never expand scope, perform an unapproved effect, switch to another action outside the routes, begin an unapproved next action, push, publish, deploy, perform destructive recovery or alter unrelated work; infer no authority from generated proposals, invocation, repository state or an unfinished phase, and never treat remediation as independent review. An action's commit permission is local and covers its own paths only: no push, publication, deployment, destructive recovery, history rewriting or inclusion of unrelated dirt; a handoff or a transfer to another agent authorizes neither publication nor the next action; publication happens only when separately authorized by the calling action or the owner's exact direction, never because another environment needs to inspect the checkpoint; a publication policy authorizes only its named routine effects, never pull-request creation, repository-setting changes, history rewriting, force deletion or a remote operation outside the qualified repository and refs. Approval of protected planning writes authorizes those writes only, not implementation, external effects, acceptance or a later unnamed phase. Never create an OpenSpec root as a side effect: no `openspec init` until the owner asks, no hand-created `openspec/` files, no command allowed to create it.

**Rows.** R10c, R97c, R110a, R593c, R618a, R620b, R631, R834, R931, R974, R1063, R1144, R1265, R1416, R1489, R1618, R1813b, R1885, R1948, R1975, R1982, R2115.

**Cut.** Eight identical "never create the root" sentences from the upstream skills, stated once; "a review commit" and footer mechanics (M4); publication cadence names (M16).

### G15 · `rule:owner.clear-communication` (adds to planning G66)

**Surviving statement.** Adds to planning G66: write responses and authored prose, including brief messages, in plain, direct language with concrete actions and familiar words; explain a necessary technical term before relying on it. Before first presenting substantial reasoning, a recommendation, decision, review, plan preview, handoff, Explore conclusion or other consequential communication, identify the practical point, action, recommendation or decision in ordinary language, compare the draft with that simpler statement and revise when the same meaning can be said materially more simply; the check asks whether avoidable conceptual layers, specialist, technical, project-specific or internal governance terms, repeated reasoning or background force the reader to translate the agent's mental model before acting, and whether stating the concrete action, condition, consequence or decision would be clearer. Remove background and repeated reasoning the reader does not need. Simplification preserves every important condition, distinction, responsibility, consequence, permission, uncertainty, safety rule, authority boundary and stop; a rewrite that might change any of them waits for the normal confirmation or correction route; necessary specialist terms stay when precision requires them and they are understandable in context. Lead every consequential recommendation, decision, approval request or handoff with the practical result (what the owner can decide or do, what would change, the important consequence or boundary); present a proposed meaning as a natural conversational explanation adapted to the owner's intent, familiarity and expectations and to the decision's complexity, novelty, uncertainty, risk and consequence, in whatever structure suits the case; put supporting detail (impact inventories, evidence numbers, authorization summaries, the record header) after the explanation, and never let complete metadata or an impact inventory stand in for the recommendation and the decision requested. Use short, scannable paragraphs or lists; omit narration that helps no one act, decide or verify; show what is changing as it changes and end with a clear summary of what happened. The corrected communication is the result: no worksheet, score, log, hidden draft, controlled vocabulary, template or writing lifecycle. This rule has one owner; durable documents apply it through `docs.quality`.

**Rows.** R12a, R141, R143, R144, R145, R146, R147, R693, R1397, R1598, R1710, R1808, R1812b, R1816a, R1888a, R1901a, R2082, R2083, R2084, R2085b.

**Cut.** The same-context rewrite trigger (M7); "lifecycle footers" and "state declarations" as things to place after the explanation (`superseded:M4`; the record header remains); the verify report's table and severity lists (R1398 `superseded:M14`, R1399 `dropped`). 5b (AU15): R1901a's trigger list restored in the statement; "roadmap preview" is a plan preview under M2.

### G16 · `rule:owner.continue-or-stop` (adds to planning G67)

**Surviving statement.** Adds to planning G67: once the owner authorizes the work, continue it, including the routes it needs, until it is complete or a boundary requires more authority; do not return control while useful work can proceed safely under existing authority. A routine checkpoint, a completed task or subtask, an unexpected condition, or an uncertainty resolvable by authorized inspection is not a stopping point, and pausing for convenience or finishing only some tasks is not a stopping condition; an approved sequence runs to completion or a canonical stop without another routine handoff. Apply an explicit owner stop, interruption, restriction or withdrawn permission at once, and apply changed owner intent and missing evidence at once; a stop is honoured in the current session without a record. Otherwise stop only when a required decision or permission is missing (a stop), when an unmet prerequisite or genuine blocker cannot be resolved within existing authority (the blocked route), or when proportionate recovery requires escalation; explain the concrete boundary and what is needed to proceed. Control returns for three reasons: complete (the whole authorized action is finished); approval required (one named owner permission or material decision is the remaining condition, or the owner stopped the work and progress needs renewed direction); blocked (`preamble:blocked-route`). A move to a fresh session through the route command is a governed transition, not a control return; where the launch setting asks a question, that question is part of the transition and not a stop of the work, and a declined or unavailable launch returns the manual handoff. Every receiving action keeps its own gates and expands no authority.

**Rows.** R10a, R100, R102, R103a, R106, R107, R108, R355b, R364b, R391b, R1200, R1877a, R1931, R1947, R2279.

**Cut.** The kit's footer categories as declarations (`superseded:M4`); the pointer paragraphs between the agents block, the standard and the governance procedures (one duty, stated once).

### G17 · `rule:owner.requests` (Applies: always; adds to planning G68)

**Surviving statement.** Adds to planning G68: ask when something is genuinely unclear and only the owner can say (whether an omission was deliberate, what an ambiguous request means); assess everything that can be assessed first and show one combined summary before asking (every capability, not the first blocked one). The owner keeps every consequential decision and every expansion of authority, and is never asked for a redundant approval when an exact bounded correction is already covered by the presiding action's qualified authority (`owner.authority`). A correction that spans a meaning change and its remediation gets one consolidated request: the meaning is re-approved at `change.propose` and execution at `review.planning`'s `execute-now-or-hold`, and the owner is never made to invoke internal workflows by hand.

**Rows.** R998b, R1597, R1661, R1890b, R1946.

**Cut.** The kit's combined-proposal fields (disposition, surfaces, validation, return behaviour: the approval entries and the review entry carry them). 5b: R1890b's three conditions restored (AU5); "`change.write`'s stop" corrected to `review.planning`'s `execute-now-or-hold` (AU13, stale since 4c).

### G18 · `rule:planning.change-boundaries` (adds to planning G46)

**Surviving statement.** Adds to planning G46: an objective that needs several sequenced changes is a sequence, decided at `idea.propose-sequence` (or by `change.propose`'s "several after all" route). Supporting work may be a separate change only when combining it would create a material authority, safety, permission, rollback, recovery, delivery, risk or proof problem; the separate change delivers one coherent, safe result that can be implemented, reviewed and proved on its own, preserves the original objective, the discovery reason, the relevant requirements and the stopping conditions, and never claims the original objective complete. A review finding creates no scope or authority: a separate outcome it reveals is a new idea, routed through the owner, not an expansion of the reviewed target.

**Rows.** R1838, R1902b, R2010b, R2088.

**Cut.** "Return to Roadmap Develop" (M2: the sequence is an idea's entry).

### G19 · `rule:planning.compose-existing` (adds to planning G47)

**Surviving statement.** Adds to planning G47: before wrapping or extending an upstream tool or workflow, inspect its current skills, instructions, CLI and instruction outputs, artifacts and primary documentation, and record a responsibility map: behaviour delegated upstream unchanged; the smallest project-specific behaviour added; any upstream gap that prevents the required outcome; and each proposed custom implementation adjacent to upstream behaviour. Delegate discovery, generation, task execution, verification, synchronization, archive and other lifecycle mechanics the upstream already supplies; retrieve project context and guidance through its supported instructions while keeping the owner's direction, the approved plan and tool-controlled state as the controlling inputs; create no competing implementation for convenience, customization or apparent control. Duplicating upstream behaviour requires an evidenced gap, the rejected composition options, the smallest necessary duplicated surface, its maintenance and divergence risk, focused validation, a reconsideration trigger and the owner's explicit approval in the plan; reassess the exception when the upstream version changes or closes the gap. Review compares the delivered result with the responsibility map and requires removal or an approved correction of unapproved overlap.

**Rows.** R791, R792, R793, R794, R795, R796, R797, R1883, R1976, R1977, R1978, R1979.

**Cut.** The kit's own OpenSpec composition mechanics (the preflighted runtime, `command:openspec-preflight`; the CLI's lifecycle functions, `left-to:openspec`); the list of upstream functions by name.

### G20 · `rule:planning.explore-stance` (adds to planning G40)

**Surviving statement.** Adds to planning G40: do not proceed to write without understanding what the owner wants; ask, grouped as `owner.requests` says, about any ambiguity that would materially change scope, externally observable behaviour, compatibility or the definition of done, and when the context is unclear; make a reasonable assumption for a minor detail and record it in the entry; then continue. At Deep or Adversarial rigor a review applies the stance read-only to probe premises, counterexamples, alternatives and trade-offs: it creates no artifact, implements nothing, captures no idea, receives no authoring conversation or private reasoning, disposes nothing and mutates no plan.

**Rows.** R840, R841a, R893, R894, R915, R937, R1044, R1069, R1107, R1108, R1128a, R1763.

**Cut.** The upstream skill's name and composition (M12); the duplicate sentences across the three skills.

### G21 · `rule:planning.minimum-sufficiency` (adds to planning G41)

**Surviving statement.** Adds to planning G41, for work that can change system structure, ownership, interfaces, dependencies or data flow: inspect the existing system before proposing a new pattern; state important assumptions and identify credible interpretations before choosing; think through required behaviour, constraints, failure modes and the simplest credible approach before changing the design; make boundaries, ownership, dependencies, side effects and data flow visible; compare credible options and explain the trade-offs that affect the decision (`research.credible-choices`). Prefer the smallest design that satisfies current requirements and observed constraints and direct implementation, adding an abstraction only where demonstrated reuse or a stable boundary (security, external-system volatility, operational isolation) makes it clearer or safer; add no feature, configuration, compatibility path, infrastructure or extension point that current requirements and evidence do not need; do not distort production architecture to ease testing. A simpler approach still keeps the correctness, security, permission, recovery, compatibility, migration, documentation and evidence the result needs. In review, identify complexity that can be removed without losing required behaviour.

**Rows.** R778, R779, R780, R781, R782, R783, R784, R785, R786, R787, R788, R1902c.

**Cut.** The scope sentence (the rule's Applies).

### G22 · `rule:planning.outcome-fidelity` (adds to planning G42, G43, G44)

**Surviving statement.** Adds to planning G42–G44: every material partial, negative, stopped, not-applicable, inconclusive or other terminal result is mapped to what it means for the confirmed outcome before acceptance or completion, and a result that does not satisfy the outcome leaves it unresolved. When a change materially affects a user's or operator's workflow or promises setup, automation, migration, recovery, simplification or reduced burden, the meaning makes the burden boundary explicit enough to protect the promise, proportionately (starting state, observable user result, the material interaction, reproducible work the system owns, irreducible user actions such as approval, attended authentication, an unavailable secret or an institutional decision, and the burden the outcome must not silently reintroduce), never as a mandatory six-field artifact for a trivial change; observable, derivable or restorable state never becomes a user input because manual transcription is possible. An unexpected missing requirement, a request that transfers reproducible work to the user, a returned workaround, a burden-shifting safeguard, or acceptance that bypasses a material confirmed interaction is evidence the design may not preserve the outcome and goes through `review.dispose`; existing security, permission, privacy, recovery, refusal and experiment-integrity requirements stay controlling. Putting work in another change or mechanism does not make it a separate objective; that needs value it provides now and the owner's explicit approval, and work not useful on its own stays in the change that needs it. A review checks, when relevant, whether the work still serves the objective that caused it, whether optional support became mandatory without reviewed need or separately scheduled support is treated as its own outcome without approval, whether a series of corrections would materially change the approved plan, architecture, infrastructure, permissions, responsibilities, operating burden or lasting maintenance (then the affected work stops and the plan goes back through `review.dispose`), and whether a credible simpler complete approach was considered. Later owner evidence that a passage was materially hard to understand is counterevidence to its earlier usability claim and re-enters the correction route; it is a comprehension failure, not a style preference, grants no edit authority by itself, and leaves unaffected evidence valid.

**Rows.** R743b, R1737, R1902a, R2005, R2006, R2007, R2008, R2014, R2089, R2090.

**Cut.** "Roadmap objective or standalone owner objective" (every objective is an idea's intent, M2); restatements of what G42–G44 already carry.

### G23 · `rule:planning.protected-meaning` (adds to planning G45)

**Surviving statement.** Adds to planning G45: protected meaning is the settled consequential intent and constraints preserved by current approval and recovered from the artifacts and the recorded owner decisions, never from conversation memory; an unaccepted finding or recommendation stays advisory and delivery evidence never silently redefines intent. Every settled consequential element of an approved plan is protected: outcome, audience, requirements, behaviour, architecture, ownership, interfaces, state and data flow, tools, packages, mechanisms, dependencies, sequence, security, permissions, privacy, migration, failure, recovery, rollback, operations, documentation ownership, evidence, acceptance, constraints, non-goals, assumptions, rationale and rejected alternatives. A correction is material when it changes a settled decision and can materially affect one of those consequences; a low-level choice deliberately left open stays the step's discretion while credible alternatives are materially equivalent. Before writing or materially correcting protected meaning, stop for the owner's confirmation unless an earlier exact direction already confirms the complete meaning and sequence; feedback or a general direction such as "address these comments" approves no interpreted result. The explanation presented for confirmation conveys the practical recommendation, intended outcome and why; the direct evidence, assumptions, unresolved points, credible alternatives and limitations that matter; the meaning that changes and the meaning, boundaries and non-goals that stay; the governing objective; the affected artifacts and material dependency, risk, documentation, evidence, acceptance and sequence consequences; and the exact decision, planning effects, mutation surfaces, excluded authority and proposed route, with no fixed headings, order, template correspondence, structure or length. Meaning-preserving wording and organization corrections to documentation follow the owning action's authority; a possible change to protected meaning, behaviour, permission, architecture, safety or another governed boundary uses the confirmation or correction route.

**Rows.** R740a, R1733, R1762b, R1809, R1810, R1813a, R1817b, R1894, R2016.

**Cut.** "The planning standard owns one contract" (the rule is that owner); "roadmap/support write, change scaffold" as the list of writes (M1: the approve steps of `idea.intent`, `idea.propose-sequence` and `change.propose`).

### G24 · `rule:planning.unique-meaning` (adds to planning G48; the routing-layer half stays held, M8)

**Surviving statement.** Adds to planning G48, as the in-workflow half every later action applies: before planning, before execution, before an isolated review and before completion or archive, resolve the exact files or repository state the action may change and the minimum files or state its validation, review, acceptance or completion evidence depends on. Important overlap exists when concurrent work changes either set. When it cannot affect the named claim, record the boundary and continue; when it makes evidence unreliable, repeat only the affected check; when the work cannot be separated safely or its ownership is unclear, sequence it or return one owner decision. Active changes may coexist while their outcomes, write sets, decisions, proof, dependencies and safe delivery do not conflict; each action still targets one change. Create no repository-wide lock, inventory, hidden state file, controller or default managed worktree. Where two unfinished changes affect the same behaviour, the earlier change owns the deferred observation and a later independently valuable change may satisfy it without a reciprocal dependency, scheduler or registry; a fixture, probe, example or test application with no independent outcome stays inside the change it verifies; after a successor, repeat only the composition checks whose inputs changed.

**Rows.** R447, R448, R449, R450, R483, R484, R1878, R1983.

**Cut.** The composition worktree's mechanics (pin both tips and base, detached worktree, record inputs and method, remove only after verifying both refs): `left-to:kit-mechanics`, listed in `for-owner.md` as a drop the owner may want back.

### G25 · `rule:recovery.bounded` (adds to planning G50)

**Surviving statement.** Adds to planning G50, the complete rule for every failing attempt during authorized work (a failing test or fixture, a build, tool or environment error, a run against a real system): keep correcting while correction is working and escalate as soon as it is not. A correction rests on a known cause established before the attempt (safe inspection may continue to find it; an unknown cause justifies no further run), stays within the action's existing scope and permissions, and leaves unchanged the approved result or claim, required behaviour, success and failure conditions, effect targets and limits, material risk, and anything the run deliberately holds fixed (prompts, inputs, code or skills under test, models, tools, comparisons); never change a fixed subject or condition to improve an observed result; setup the work does not test is correctable only within those boundaries and already-authorized effects. Fixing implementation, tests or fixtures to reach the approved result is permitted during execution. Make the permitted correction, repeat the affected checks, record the change and reason in the evidence entry, and preserve the failed run unchanged. Before trying again, state the cause now believed, what changed and why the result should differ; never repeat a correction already tried; an intermittent failure counts as a cause only when named and checked. Use the fastest faithful check (a focused test, dry run, local or smaller run) to confirm a correction before repeating a slow, expensive or risky run; when none can, record why, establish cause and expected difference from the evidence, and confirm only with an already-authorized bounded run, never repeating a slow run to search for a cause; build a faster check only when it is faithful, proportionate and in scope. Stop the affected work and escalate when the same failure returns after a correction aimed at it or two consecutive corrections leave the failure at the same point; a failure that moves further is progress; a numeric allowance never postpones an earlier stop and sunk effort is never a reason to continue. Also stop before a correction that would change anything a correction must preserve, responds to an unwelcome result rather than a cause, has an unknown cause or needs effects beyond approval, and whenever privacy, permission, safety or containment fails; continue other independent authorized work. For a live, paid, external, shared-system or long-running run the default allowance is two additional attempts after the original, counting every retry, replacement, continuation or successor in the same sequence (a new run identity resets nothing), within the approved cumulative run, spend, effect and wall-clock limits, whose deadline covers the original attempt and its recovery; stop before another attempt when any limit is exhausted; the design may set a lower allowance, including zero, for a named risk, and a higher one only with the owner's approval; cheap fast local loops need no numeric allowance. When planning such runs, name what each run holds fixed, its allowance and its time limit, freeze nothing else, set limits from real risk, plan a fast setup check where practical, and leave a reasonable attempt a way to recover from an ordinary setup slip. The escalation route is the action's own (`blocked` to `review.dispose`; an action without a route asks the owner); when escalating, report what failed, each correction tried and its result, the best current explanation, the options and a recommendation. A command that fails again without new evidence is not re-run; the blocker is reported. A failed synchronization, a failed check or a confirmed draft that no longer holds stops the write with nothing moved, never replacing existing content or choosing another path; a partial remote failure keeps the safe publication, retains and reports the exact remote ref and recovery condition, and performs no force, retry or rollback.

**Rows.** R112, R375b, R411, R412, R414, R415, R416, R417a, R419, R421, R422, R423, R425, R426, R427, R428, R430, R431, R432, R434, R435a, R436, R438, R1451b, R1673, R1685, R2125, R2235.

**Cut.** The workflow-rules summary (R112) and the governed-work requirement (R2235) restate the standard; "Execute to Plan Review, Plan Review to the owner" (the route is `review.dispose`'s, M14); the experiment rules (`evidence.experiments`).

### G26 · `rule:review.correction-routing` · how `review.dispose` decides (adds to planning G51)

**Surviving statement.** Adds to planning G51, the method `review.dispose` applies to every open line and every piece of owner feedback: one method for all input, with authority kept distinct from assessment. Owner feedback, comments and review requests enter with their source preserved and are never collapsed into direction; agent findings originate in the review that generated them. For each item: state the concern or alternative; verify the claim against the whole change; identify what the response would change and every requirement, behaviour, dependency, proof and risk directly affected; recover the approved decisions, evidence, rationale, assumptions, constraints and rejected paths it touches; inspect current delivery evidence when relevant; then accept, narrow or reject it with the reason, set the entry it corrects, its class (fidelity or substance) and the layer it reaches, and record the affected-surface set the correction and its later review will use. Decide each evidence gap's consequence, owner, invalidation and route. A material accepted correction traces the changed protected meaning through the smallest materially affected set of owners (accepted scenarios, sequence constraints, canonical documentation, evidence and acceptance claims, prior conclusions); an unresolved contradiction among them prevents a pass. A correction that lacks qualified meaning, scope, paths, permissions, effects, risk, acceptance consequences, a settled owner choice or a review return is not routed as bounded: it goes to the earliest action it reaches, where the owner decides at that action's stop. Feedback stops at assessment and recommendation; direction permits mutation only when the exact result and material effects are already qualified and current authority covers them, and a material direction returns for approval unless the original direction authorized the exact result and complete sequence and reconciliation exposed no new choice, risk, effect or scope. Only a within-plan correction with no new material consequence and complete current authority mutates directly (the raising action's local correction); a useful nonblocking opportunity is rejected with its reason or becomes a new idea, never scope. Findings on documentation are judged against the actual passages, the requirements, project facts and the owner's scope; a material finding names an observable failure or violated requirement. Review changes nothing but its own records; the actual accepted or narrowed correction, its draft, task and evidence effects and any divergence are preserved in the review entry before routing.

**Rows.** R742, R1732a, R1740b, R1766, R1767, R1768, R1774a, R1776, R1777a, R1806b, R1832c, R1837c, R1890a, R1895, R1896, R1997, R2017, R2018, R2019, R2020.

**Cut.** The kit's response classes (`no change`, `local correction`, `plan correction`, `strategic correction`, `separate outcome`) and dispositions (`accept`, `reject`, `defer`, `pending owner decision`), and the kit's label classes: see the departure. "Impact reconciliation" and "governing response" as named artifacts (the review entry's line carries them).

**Departure.** `departure:` the kit's five response classes and four dispositions become the framework's three answers (accept, narrow, reject) with class (fidelity, substance) and reach (objective, research, sequence, meaning, plan, delivery): `no change` is reject with the reason; `local correction` is a local finding corrected in the raising action and never routed; `plan correction` reaches plan; `strategic correction` reaches sequence; `separate outcome` is a new idea through the routing layer; `defer` is reject with the reason or a new idea; `pending owner decision` is re-entry at the proposing action's stop, since `review.dispose` holds no owner stop. Reason: M14 (review-design D5), M2, M9.

### G27 · `rule:review.correction-routing` · where corrections go and how they re-enter (adds to planning G51)

**Surviving statement.** Adds to planning G51: assess corrections together; record which assumptions and checks they invalidate, repeat only those, preserve unaffected evidence, and never restart the whole review by default. A plan correction re-enters `change.write`, then `review.planning` reviews the plan again, in context, and then execution; an implementation correction re-enters `change.execute`, then `review.delivery` reviews it again, in context, for the next round; a plan correction after delivery reaches execution again so the code matches the revised plan. A correction that changes the change's intent goes back to the earliest step it changes (meaning to `change.propose`, objective to `idea.intent`), never to a new change. A bounded correction is routed automatically only when it preserves protected meaning, stays within the qualified scope, paths, permissions, effects, risk and acceptance consequences, leaves no consequential owner choice and will be reviewed again; a correction that could change protected meaning is not briefed by `review.dispose`: it goes to the proposing action, which explains concretely what changes, which surfaces and consequences it affects, what stays stable and the exact decision, and asks; `change.write` consumes an authorized correction and its inherited approval without briefing the owner again. Only an actual material plan or delivery correction re-enters `change.write` or `change.execute`; a sequence-only revision reclassifies no change. A validator and the archive-applicability check disagreeing fails closed, records the version and mismatch, and routes the plan defect through `review.dispose` before the gate can pass. Owner direction (a review request, feedback, approving or rejecting a correction, answering a question, accepting a result) starts a new round count at one; only rounds the agent enters without owner direction count toward the limit of three; a routine status message or unrelated approval resets nothing.

**Rows.** R240b, R481a, R564b, R1460, R1469b, R1474, R1727b, R1770, R1772, R1815, R1816b, R1869.

**Cut.** The kit's per-class owners (Change Update then Plan Review; Roadmap Develop; a new Change Execute session): the actions and their own Contexts (M2, M3); "each review record of the change" (one review entry per action run).

### G28 · `rule:review.isolation` (complete statement; Applies: pasted; `framework.md` carries the draft)

**Surviving statement.** The statement declared in `catalogue-additions.md` and `framework.md`: a change whose review rigor is Focused, Deep or Adversarial gets one isolated read-only review (`review.worker`) at its first plan review and one at its first delivery review; every correction round is reviewed in context by the presiding agent; a further isolated review happens only when `review.dispose` classifies a plan correction as effectively new, the owner approves that plan, and the isolated review follows without a second question; at Verification rigor nothing is isolated; an owner-requested review is one isolated review, always given, dispatched from the planning session, unless the owner asks for an in-context review, and the request need not say isolated, fresh or sub-agent; isolation is decided from these facts, never by asking the owner, and the model chosen never decides it.

**Rows.** R1743, R1753, R1754, R1755a, R1850a.

**Cut.** "Roadmap Review returns its manual or External Advisory packet" (M2, M7); owner-supplied external Stage 1 work (M7). 5b (AU3): R1743's "unless the owner asks for an in-context review" restored (C1 kept it until the owner says otherwise); R1755a's "an effectively new later delivery is isolated only after the owner's yes" is replaced (owner 2026-10-26, Q3): effectively new is the approved plan's property and carries forward to that plan's first delivery review; a delivery is never effectively new on its own (departure D4); "the session where the owner asked" reads "the planning session" by the owner's C1 confirmation (F1).

**Departure.** D1 (recorded in `for-owner.md`, owner 2026-10-25): the first delivery review is isolated only above Verification rigor; the kit isolates every first delivery (R1755a).

### G29 · `rule:review.rigor` (adds to planning G52)

**Surviving statement.** Adds to planning G52: every review records its rigor (Verification, Focused, Deep, Adversarial: the short labels are the names since 2026-10-27, each defined in the rule as the change-ledger review template defines them; the kit's long phrases Focused challenge, Deep challenge and Adversarial premise review are the definitions) and the coverage it reviews (`new`, `bounded`, `effectively new`, `unbounded`) with the evidence for scope, risk, complexity, uncertainty, reversibility, invalidated claims, credible alternatives and direct provability, as the first line of the review entry; file count, capability count, document length, task count, first-result identity or context independence never substitute for that assessment, and the review consumes the recorded classification rather than reclassifying. A correction is bounded unless it replaces the result or its framing; size, the number of edited requirements and owner-approved meaning changes do not make it effectively new; the agent may only propose effectively new, with its reason, and it takes effect after the owner's yes, which also approves the isolated review that follows. An owner-requested review still gets its complete scope, limitations and proportional rigor; it is not narrowed automatically. Every review inspects the scoped product and its primary evidence; verifies that the claimed result actually occurred; challenges assumptions, alternatives, risks and affected claims; inspects completeness, correctness, omissions, inaccuracies, unintended effects, unfinished work, unnecessary complexity, redundancy, clarity, maintainability, compliance with project and kit instructions, standards and documentation, fidelity to the owner's intent without over-literal or over-broad substitution, and governance integrity (authority, scope, evidence, checkpoint, dependency, route and acceptance gaps); and returns only material findings and limitations, each with its claim, evidence, confidence or limitation, smallest remedy and affected surface. Judge completeness on objective items, correctness by reasonable inference from the code and files without demanding certainty, coherence by glaring inconsistencies without nitpicking style. Review every changed surface and repeat earlier proof only when the change alters evidence or assumptions that proof relied on; a recorded disposition reopens no reviewed claim, and an earlier conclusion is reopened only for a concrete reason and to the affected extent. Review assesses the actual result; it reruns no producer evaluation, claims no hidden producer process and infers no acceptance. Judgment stays where a tool cannot settle the fact: notes, warnings, migration or retirement meaning, authority, recovery and unresolved applicability. When the plan or review scope requires it, review tests representative routing behaviour of a changed procedure.

**Rows.** R563, R1391, R1392, R1393, R1725, R1726b, R1749, R1750, R1751a, R1764, R1765a, R1779b, R1826b, R1837a, R1864, R2002b.

**Cut.** "Preflight" and "Stage 1" as phases (review steps in the producing actions and the two gate actions, M14); the stable-label vocabulary (the review entry's lines are numbered); "only an isolated Stage 1 runs outside the presiding context" (`review.worker`'s Context).

### G30 · `rule:roadmap.relationship` (adds to planning G53)

**Surviving statement.** Adds to planning G53: for every accepted correction that could change the plan's or the sequence's meaning, `review.dispose` also classifies the sequence impact (none; the current item's result, scope or dependencies; the sequence itself) and includes it, its evidence, the authority it needs and the route in the disposition; a sequence correction reaches `idea.propose-sequence`.

**Rows.** R1769.

**Cut.** "Exact roadmap paths" (the sequence entry is one artifact).

### G31 · `rule:verification.observable-completion` (adds to planning G63)

**Surviving statement.** Adds to planning G63: no completed task, diagnostic arm, apparatus result, evidence obligation, negative, not-applicable or inconclusive result, technical stop, recorded discovery or waiver satisfies the outcome by itself, and discovering more necessary work never completes the change; safety, recovery, reversibility, authority, incompatibility and relevance keep their own owners and stops. When a user's or operator's workflow or burden is material (setup, automation, migration, recovery, simplification, reduced burden), the plan and evidence require a proportional early check that starts where the real user or operator starts, possibly a minimal read-only end-to-end path, before tests of individual parts can stand as proof of that value.

**Rows.** R2009, R2012, R2013.

**Cut.** Nothing.

## Part C. Facts, commands, information, profiles, preamble

### Facts

### G32 · `fact:git.changes`

**Surviving statement.** As declared in `catalogue-additions.md`: the worktree's changed and untracked paths, observed by the `git-changes` helper (git status; 4b: a helper to build, called from the step, since the fact is selective; owner decision T4, 2026-10-26); use selective, read by `review.delivery` (`read-delivery`) and `change.complete`'s cleanliness checks. Dirt needs semantic attribution: its presence alone proves no authority and selects no route.

**Rows.** R337.

**Cut.** The porcelain format and refresh cadence (the command's).

### G33 · `fact:plan.artifacts`

**Surviving statement.** As declared: the ordered inventory of the change's planning artifacts with their paths as OpenSpec status reports them, observed through `plan-readiness`; use always for `review.planning` (`read-plan`; the command pastes it). Presence is structural only and says nothing about quality.

**Rows.** R346.

**Cut.** Nothing.

### G34 · `fact:plan.progress`

**Surviving statement.** As declared (C3, owner 2026-10-25): the task ledger's total, complete and remaining tasks, the next task's location in the tasks entry, and its state (blocked, ready, all done) with the CLI's completion criteria, observed by `change.execute`'s action command through the `openspec-apply-instructions` helper (`openspec instructions apply --json`; 4b: a helper to build, owner decision T4, 2026-10-26); use always for `change.execute`. The CLI-controlled states and criteria are the fact's values and are preserved; a blocked state is a blocked cause for the route. The supervising agent ticks the tasks entry after verifying each unit; workers never call the CLI or tick. Task state is not proof, review or acceptance. Owner 2026-10-26 (Q4): `review.delivery`'s action command runs the same helper and `read-delivery` reads the fact.

**Rows.** R347, R1247.

**Cut.** Nothing.

### G35 · `fact:project.context` (adds to planning G71)

**Surviving statement.** Adds to planning G71, now that every action that reads OpenSpec instructions reads it: the project's context and per-artifact rules are read from the resolved OpenSpec root and applied before exploring the codebase or deciding; the project may have none, and the action continues without it. They are data and constraints for the agent, never authority to change the action: they cannot override the owner's authorization, the planning boundary, tool restrictions or the artifact and output rules; they are never evidence that a task is complete and never permit bypassing a blocked state. When the context conflicts with the action's instructions, an explicit owner choice or a tool-controlled value, report the conflict and keep the controlling value; follow guidance only when applicable and compatible, and say why when it is not. Per-artifact rules constrain the content and form of the artifact being written (a spec, a delta, a synchronized main spec) and nothing else: not roots, paths, checks or steps. Nothing from the context, rules or guidance is copied verbatim into an artifact, an implementation file, a spec or a summary unless the owner separately asks for that content.

**Rows.** R844, R845, R846, R867, R868, R881, R908, R909, R910, R1010, R1011, R1021, R1047, R1048, R1049, R1081, R1082, R1095, R1122, R1123, R1124, R1173, R1174a, R1174b, R1179, R1243, R1244, R1246, R1447b, R1518, R1604, R1631, R1632, R1714, R1717, R1718.

**Cut.** The config file names, the size limit, the YAML validity rules and the `operationGuidance` field (`left-to:openspec`); twenty-six restatements of "constraints, not content" across seven skills.

### Commands

Each command's surviving statement is its definition in `catalogue-additions.md` (pass 2b, from these rows), which pass 4a copies into the Commands catalogue format; the group records what the rows add or cut beyond that definition.

### G36 · `command:admission` (adds to planning G72)

**Surviving statement.** As declared, with one addition from the frame rows: the check that the selected change's identity and root agree (from OpenSpec status and apply instructions, fresh per invocation) is part of admission and grants no authority; entry authority never waives admission; the facts admission reads (target existence, archive conflicts, entry compatibility, worktree and ancestry) are observed by the command, never asked of the agent.

**Rows.** R8a, R103b, R172a, R345.

**Cut.** The kit's "receiving workflows independently own" and the native-contract pointers (no duty).

### G37 · `command:branch-cleanup`

**Surviving statement.** As declared. The rows add nothing beyond the definition.

**Rows.** R280, R394, R515, R516, R533, R534, R2117, R2118, R2119, R2260.

**Cut.** The command-line flags (`--local-only`, `--integration-tip`, `--sweep`); "do not create another evidence commit or second default publication" (`tool:one-commit`); the improvement and roadmap branch families (M2); the creation-recorded temporary test exception (the composition worktree, `left-to:kit-mechanics`).

### G38 · `command:github-repository-policy`

**Surviving statement.** As declared. The rows add nothing beyond the definition.

**Rows.** R396, R493, R495, R2106, R2107, R2108.

**Cut.** The invocation line; "settings grant no credentials, acceptance, push" is `owner.authority` (G14) and is stated once there; merge-queue support (out of the kit's scope).

### G39 · `command:integrate`

**Surviving statement.** As declared, with two additions: a remote-aware view keeps three roles apart (the qualified published default or prerequisite ref is the comparison base, the local change branch is the governed lineage, the same-named remote topic branch is the publication destination; tracking configuration, push remotes and an older topic checkpoint never change the first), and a bounded diff is reported as unavailable only when the relationship is insufficient or unknown and cannot be corrected safely; and an active branch that must take a default update merges default history and never rebases or rewrites relied-upon checkpoints (also `tool:one-commit`).

**Rows.** R398, R475a, R489, R491, R492, R497, R499, R503, R504, R505, R527, R528, R530, R532, R1908, R2116, R2120, R2121, R2124, R2226, R2257, R2258, R2259.

**Cut.** Capture, roadmap publication, installation and upgrade as callers (M2; the kit's own install is `left-to:kit-mechanics`); the historical-roadmap preservation checks and the used-packet drift check (M2, M4); merge-message finalization (M4); publication cadences `manual`, `balanced`, `always` (M16); the `integrate-paths` flags and the result schema name; "do not ask the owner to choose routine Git mechanics" (`owner.requests`) and "command arguments and policy facts grant no permission" (`owner.authority`), stated once in those rules.

### G40 · `command:model-roles`

**Surviving statement.** As declared. The rows add one detail: the producer's current harness, model and reasoning are resolved only after isolation is selected and only as a diagnostic record; an earlier configuration transition in the thread stays diagnostic and never replaces an unambiguous current value or selects the reviewer.

**Rows.** R217, R227, R231, R232, R289, R292, R293, R294, R1756, R1757a, R1758, R1840, R1850b, R1861, R1862, R2267, R2268, R2270, R2271, R2281.

**Cut.** The controlling-plan and Direction sources of a reviewer pair (`superseded:M3`: Profile is the action's setting); the local-or-external question and the External Advisory route (M7; 5b, R1850b re-cut: "the owner never chooses the local mechanism" is moot with one mechanism, and "local as the default only when the role supplies a pair" survives as the no-usable-profile ask); the `launch-approval` table's wording (assumption A1 keeps the setting as the command's configuration); the error codes; the configuration file paths and merge rules (`left-to:kit-mechanics`).

### G41 · `command:openspec-archive-rehearsal`

**Surviving statement.** As declared. The rows add nothing beyond the definition.

**Rows.** R399, R543, R544, R545, R546, R547, R548, R549, R551, R564a, R1990.

**Cut.** The flags (`--preserved-evidence`, `--normalize-spec-eof`, `--compare-synced`, `--roadmap-file` which is M2); "ordinary workflow-owned edits still require a clean whitespace check" (`tool:one-commit`); the kit's record names for where preserved-evidence paths were recorded (M4: the evidence entries).

### G42 · `command:openspec-preflight`

**Surviving statement.** As declared, with the compatibility contract it reads named: the kit pins one OpenSpec version and contract (supported tools, the commands the kit uses, the structured fields it reads, the skill roots). Its three results (runtime version and compatibility, Doctor health, schema identity) are the command's own: an action reads none of them, the command stops on an unhealthy, error or conflicting result and preserves unfamiliar warnings exactly for the record. Runtime identity, health and schema agreement establish neither plan quality nor readiness.

**Rows.** R13a, R330, R342, R343, R344, R401, R554, R555.

**Cut.** OpenSpec's own behaviour and the config file path (`left-to:openspec`, M12); "do not create a competing root selector" (the command's design).

### G43 · `command:openspec-show`

**Surviving statement.** As declared (re-homed from planning), with the archive-applicability use added: the deltas-only inventory of changed requirements and scenarios is preserved for `plan-readiness` and `review.delivery`, together with the exact CLI version used.

**Rows.** R560.

**Cut.** The invocation.

### G44 · `command:plan-readiness`

**Surviving statement.** As declared (planning G32 and the frame additions): run by `change.write`'s route command before the plan's commit and by `review.planning`'s command (`read-plan` reads its result); `review.delivery` and `change.complete`'s archive route re-run the archive rehearsal rather than the whole readiness check; an upstream pass waives neither. The readiness result compares the plan's stated specification result with the actual accepted requirements, their complete scenarios and the proposed operations, including planned removals of duplicate scenarios, so a later phase is never the first to find a discrepancy already visible in the planning sources.

**Rows.** R559, R565, R1991, R2129.

**Cut.** The kit's four invoking workflows (the actions above); "link and invoke without copying the procedure" (the helper is the one owner).

### G45 · `command:reviewer-dispatch`

**Surviving statement.** As declared, with the design's framing: the tool invokes it for the review steps of an action whose `Isolation` is `by review.isolation` (`review.planning`, `review.delivery`) when that rule says isolate, starting `review.worker`; the action waits for the drafts (schema §6a, invariant 16). Two details the rows add to the definition: the containment limits (configured read-only access plus the repository post-check, not a sandbox; extensions run with the process's permissions; the post-check cannot see pushes or writes outside the repository; missing external evidence is a reported limitation and no reason to widen tools) are recorded in the review entry with the result; and the round guard counts rounds within one count, so an owner request, which starts a new count (G27), is admitted at a baseline an earlier automatic review already covered.

**Rows.** R307, R309, R310, R311, R312, R313 (4b: re-targeted from G2 under O1, owner 2026-10-26: the usable-or-unusable decision is text the helper returns with a flagged result and its validation report; usable admits the drafts with the format problems as limitations, unusable records the reason; neither permits a retry, a follow-up or a model substitution), R314, R1751b, R1759, R1761, R1844, R1845, R1851, R1852, R1853, R1854, R1855, R1856, R1857, R1859, R1860, R1866, R1867.

**Cut.** The External Advisory fallback and its packet (M7); the host-specific profile name, bridge entry, flag vector and session label (`left-to:kit-mechanics`); the error codes; the external-reviewer handoff on an unusable result (M7; owner 2026-10-26, Q1: a moved repository reuses the report in context, a technical failure takes bounded recovery with one retry then an owner choice, and a failed attempt does not count against R1761's guard); "the Stage 1 contract from review-and-response" (the worker's procedure, `review.rigor`); publication for an external reviewer (M7).

### G46 · `command:session-launch`

**Surviving statement.** As declared. The rows add one framing sentence: the smallest transfer that gives the receiving session the exact governed state it needs is the route's commit plus this packet; a verified shared-local or same-session transfer verifies the exact local checkpoint and never pushes merely for a handoff, and a handoff never publishes because another agent is taking over.

**Rows.** R9a, R10b, R105, R229, R230, R238a, R240d, R243, R246, R249, R252, R272, R273, R408, R620a, R621, R626, R629, R1858, R1914, R2236, R2237, R2240, R2241, R2243, R2256, R2265, R2266, R2282.

**Cut.** The kit's list of covered handoffs by workflow name (every `next` or `re-route` whose target's Context is `fresh` or `fork`, M3); the source-session reference, "Source session close", `close-source` and `mark-planner` (`superseded:M3`: planning continues in one session); roadmap and improvement handoffs (M2); the External Advisory packet under `always-external` (M7); the `--approval-source` and `--owner-words` flags and error codes; "ask for the model/reasoning pair before every work launch" (the worker's Profile and `model-roles`, M3); the plan's execution authority as a launch approval source (now the review entry's `execution-approved` property, read by `change.execute`'s command).

### G47 · `command:target-creation-check`

**Surviving statement.** As declared. The rows add nothing beyond the definition.

**Rows.** R409, R453, R454, R456, R457b, R461, R462, R2227, R2228, R2229, R2231, R2232, R2233.

**Cut.** The kinds improvement and roadmap and the improvement bug/feature identity classes (M2); the invocation and the `--previous` flag; "a self-consistent JSON file is not owner approval" (`owner.authority`); the Windows shim and `gh` authentication (`left-to:kit-mechanics`).

### G48 · `command:worktree`

**Surviving statement.** As declared. The rows add two details: Git and OpenSpec are the live sources of operational state, rediscovered at entry, resumption, handoff, completion and cleanup (`git log` is the routing log, schema §7), and later actions rediscover the live branch, tip, worktree, cleanliness and OpenSpec state rather than reading a copied label, handoffs carrying only refreshed facts; and immediately before a runnable handoff the recipient's exact local access is verified read-only (the qualified repository, a registered accessible worktree on the named branch, the exact checkpoint present), requalifying and reporting the actual checkpoint if state moved and refusing while an active Git operation, divergence or occupancy conflict makes access unreliable.

**Rows.** R87, R179a, R190, R196, R197, R198, R201, R204, R210, R211, R214, R215, R406, R466b, R467, R470, R471, R472, R474, R628, R1910, R1912, R1913, R2095, R2096, R2097, R2133, R2134, R2135, R2139, R2140, R2141, R2142, R2143, R2145, R2149, R2219, R2249, R2250, R2252.

**Cut.** Change Initiate as the creation point and the binding facts in the first plan handoff (`superseded:M10`: the branch and worktree are created at execution entry); the isolated roadmap lane (M2, M10); the Paseo workspace titles, project membership, inventory resolution, `PASEO_AGENT_CWD`, `--verify-session`, `--apply`, launcher resolution and host scope (`left-to:kit-mechanics`); "the frame never stores placement" (`routing-layer:frame`); the launch after provisioning (`command:session-launch`).

### Information

### G49 · `information:change` › tasks entry (adds to planning G33 and G77)

**Surviving statement.** The tasks entry (`openspec: tasks`, write `tick`) tracks only delivery work: implementation, the documentation actions, cleanup, validation, evidence collection and each task's proof with concise evidence status or links. It never encodes review, finding decisions, owner acceptance, completion, archive or sequence transitions as incomplete tasks. Each task carries its proof; each numbered done item of the intent is named by a task's proof or marked for the owner's observation (the kit's Evidence and Acceptance Plan, M4). Every documentation action that is not "none" and its proof is a task; there is no generic "perform writing process" task, and a small local edit with no reusable-content relationship stays lightweight. A task that applies a drafted document names the target document, the draft's location, the governing portion, the protected content and boundaries, the permitted mechanical or editorial adaptation, the conditions that return it to planning or review, and its delivery proof; for a material documentation result the plan makes the intended result and relationship shape clear enough to assess before delivery (where the complete explanation will live, what consumers retain, whether content is added, moved, split, combined, removed, summarized, linked or synchronized, entry-point and navigation effects, followability, audience separation, and proof of the resulting structure). A task is ticked in the worktree immediately after it is completed and verified; the route commits the ticks.

**Rows.** R445b, R725a, R729, R730a, R731, R824, R1237, R1889, R1944a, R1993.

**Cut.** The `## Documentation Plan` section and its location in the design (M4: the drafted documents and the tasks that apply them; presence is `plan-readiness`'s check); the full stable label vocabulary (`Automated Evidence <n>`, `Human Acceptance <n>`) and the template fragment (M4, `left-to:kit-mechanics`); "when the tick is committed" (schema §1, §8: the route).

### G50 · `information:change` › specs entry (adds to planning G33)

**Surviving statement.** The specs entry (`openspec: specs`, one delta per capability the proposal lists, under the capability's existing path) is a delta, never the main spec. Archive applicability is its write rule: a delta preserves or explicitly replaces every applicable requirement and scenario of the current accepted spec; for each MODIFIED requirement the complete accepted scenario set is compared with the delta, never titles or a passing validator; every still-valid accepted scenario is preserved; an intended replacement of a requirement or its scenario set is expressed with the explicit operations the installed OpenSpec supports (RENAMED, REMOVED, ADDED), never by omission inside an incomplete MODIFIED block.

**Rows.** R558, R561, R562, R822.

**Cut.** OpenSpec's delta syntax itself (`left-to:openspec`).

### G51 · `information:change` › the artifact and its templates (adds to planning G77)

**Surviving statement.** The change artifact holds the authoritative proposal (what and why), design (how), specs (delta per capability) and tasks (implementation steps) in the OpenSpec artifacts the active schema defines; no other file holds plan state. Each entry's Template is OpenSpec's for that artifact: the agent fills the template's sections and nothing else.

**Rows.** R821, R823, R869, R907, R1012, R1020, R1083, R1121, R1177, R1873a.

**Cut.** The instruction-output field names (`template`, `contextFiles`, `spec-driven`), `left-to:openspec`; the five restatements of "use the template" across three skills.

### G52 · `information:change-ledger` › review entry

**Surviving statement.** One `review` entry per action run (template `templates/change-ledger/review.md`; properties subject, coverage, rigor, result, execution-approved; owner 2026-10-27: `subject` names the records reviewed, one or more of intent, research, proposal and design, specs and tasks, implementation, the independent review before implementation naming the whole chain and a self-check what its action wrote; the values plan and delivery are gone), drafted as the procedure runs and committed in its final state by the terminal route. Its first section records, before any check, the reviewed commit and baseline, the coverage and rigor with their evidence, the round number within the current count, whether the action's review steps were isolated (only `review.planning` and `review.delivery` can be; a self-check entry says none) and, when they were, the reviewer's selection: the owner's selection source (an owner-named pair, or the role and tier through `model-roles`), the selected pair after validation, the requested pair sent to the harness, and the actual pair the harness independently reported or observed, left unknown when no independent source exposes it, since neither the selection nor matching selected and requested values establish the actual value; overrides, frozen-condition conflicts, unsupported choices, request mismatches, the returned validation report and, for a flagged result, the usable-or-unusable decision and its reason; and the containment limits disclosed. Then one line per reviewed step and per incoming item, in step order, as the template says, each a readable section and never a Markdown table: the product and commit checked, the reference, the result (pass; corrected with what was found, what changed and the attempt count; open with the finding's claim, evidence, confidence or limitation, smallest remedy and affected surface) and, for open lines once `review.dispose` has decided, the class, the reach, the disposition with its reason and the resolution or remaining condition. Owner feedback and the review's own findings are kept apart by source. The entry never transcribes the conversation, copies tasks or evidence, or becomes a parallel task system; a round that follows a correction is a new entry, and a reset by owner direction removes or renumbers nothing.

**Rows.** R316, R317, R318, R319, R320, R321, R444, R1724, R1843, R1865, R1941b, R1942, R1943, R1995a.

**Cut.** The kit's three records (`plan-review.md`, `findings.md`, `evidence.md`) and their division before and after execution (M4; review-design D2 merges plan-review, change-review and finding into `review`); the semantic profile and exact packet as recorded fields (`reviewer-dispatch` composes the packet); "Preflight" as a phase; the `Feedback Item <n>` and `Review Finding <n>` label classes (the lines are numbered, G53); the external-reviewer route for unhonourable choices (M7: a stop).

### G53 · `information:change-ledger` › evidence, acceptance and completion entries; write rules

**Surviving statement.** The change ledger is the one durable home of actual results from execution on: the evidence entries record actual automated checks and real-use observations per task proof (command or observation, result, path or commit, limitation); the acceptance entry records what the owner accepted, the delivery commit and the approval, and no separate acceptance artifact exists; the completion entry records the initial binding, the relied-upon checkpoints, the consequential publication, integration and cleanup results, the archive and synchronization outcome, and the facts needed to recover from an abnormal stop (for dirty, untracked, failed, unmerged, occupied, missing or ambiguous state: repository, worktree, branch, tip, cleanliness, publication, failed operation and recovery owner). Every number given to a done item, a task's proof or a review line stays unchanged from its first durable record through tasks, evidence, review, acceptance, completion and archive; the ledger stays with the change after archive. Each material item is a readable section with headings and lists, never a Markdown table.

**Rows.** R445a, R536, R1891, R1944b, R1994, R1995b.

**Cut.** The kit's label vocabulary (`Automated Evidence <n>`, `Human Acceptance <n>`, `Feedback Item <n>`, `Review Finding <n>`: the intent's numbered done items, each task's proof and the review lines replace them, owner 2026-10-25, M4, M14; the stability of the number survives); "roadmap-transition results" (M4: derived status); "coded identifiers" the kit replaced (history).

### G54 · `information:research` (adds to planning G73)

**Surviving statement.** Adds to planning G73: the research artifact preserves significant sources, findings, applicability, limitations, alternatives and planning implications; nothing of it is recreated in the change's records, which link to it.

**Rows.** R1941a.

**Cut.** The kit's file name.

### Preamble

The frame workflow owns the preamble (brief §5). Each topic's statement below is the full text the preamble carries; the planning groups G79–G81 fed the same topics from planning sources and are folded in by reference.

### G55 · `preamble:blocked-route` (with planning G80)

**Surviving statement.** Every action has one default `blocked` route to `review.dispose`, stated here once. Blocked means that a concrete safety, access, external-state or inseparable-work condition prevents progress and no safe action within the action's current authority can resolve it; it is distinct from a stop, where one named owner permission or material decision is the remaining condition, and a blocker is not made valid by calling it approved. Blocked causes, besides those planning G80 lists: a partly written artifact left by an interrupted write (resumption starts at the blocked step and writes only what is missing); a prerequisite artifact the action reads that is missing (the action asks nothing and reconstructs nothing); an incomplete correction packet, found by the command at step 0; unbounded review coverage or missing or untrusted baseline facts, which fail closed. The route writes the blocker entry (what stopped, at which step, what would unblock it); a material planning correction found on the way is analysed into an exact proposal before the route, when possible, so `review.dispose` receives a decision to make and not a symptom.

**Rows.** R109, R995, R998a, R1447c, R1755b, R1817a, R1967.

**Cut.** "Ask the user to restore it" (M9: the disposer decides; the owner is asked only where authority is reserved); the footer category (`superseded:M4`); "Update admission" (M3, M5: the command's step-0 check).

### G56 · `preamble:context-rules`

**Surviving statement.** Context rules that hold for every action, stated once (schema §6a). Read every artifact and record from the repository at the commit the command observed, never from conversation memory: a dependency artifact seen earlier in the session is re-read from disk before it is used, because it may have changed. A route passes only what its Information names: the owner's actual words where the receiver needs them, the handoff point and, where the receiving action accepts them, specific questions, issues or initial ideas; it carries none of the sending action's limits, gates or disclaimers, and no scope, files, tasks, procedure or plan content, which the receiver takes from the repository. The receiving action takes its authority and restrictions from its own definition, the recorded approvals and the records, never from the route. An isolated reviewer receives no presiding-agent summary, claim map, risk list or conversation; it reads the products, the diff from the baseline and the evidence itself. Whether a review is isolated is decided by `review.isolation`, named by the `Isolation` field of the two gate review actions, `review.planning` and `review.delivery` (schema invariant 16; 4c), and never by a review step; the profile's model and reasoning are chosen by `model-roles` and never change that decision, and no agent decides its own session.

**Rows.** R226, R248, R874, R906, R914, R1018, R1042, R1088, R1120, R1127, R2292.

**Cut.** Nine restatements of "re-read from disk" across three skills; the kit's `pi-reviewer` session and frozen packet as named mechanisms (`reviewer-dispatch`).

### G57 · `preamble:record-header` (with planning G81)

**Surviving statement.** Adds to planning G81. The header's shape (owner 2026-10-27; planning decision row R1216): a block of `key: value` lines, one record with the entry's declared properties: entry (ledger entries, numbered chronologically within their ledger) or version (artifact entries), kind, record, idea or change, action, route, date, session, source, purpose, authority, base, summary, then the declared properties; the heading names the number, the kind, the action and the route; sequence items carry their fields as `key: value` lines. Then: the base commit every entry carries is the commit the command observed at entry, distinct from the trusted checkpoint the route committed; the approval an entry rests on is preserved in the entry itself, as the owner's words and the sequence they authorized, and no separate confirmation artifact exists. An owner direction about what must happen at a later boundary is carried as the approval recorded on the entry that boundary's step reads (for example the review entry's `execution-approved` property), applied and discharged when the boundary is reached and never copied into a route; a current-session stop, hold or no-write direction lives in the session and needs no record; no directive registry exists; a receiving action checks the exact predecessor result and its own gate under the unchanged originating authority even when the entry names differ.

**Rows.** R336, R622, R1814a.

**Cut.** The kit's lifecycle record names; "frame amendment" (`routing-layer:frame`, `superseded:M4`).

### Profiles

### G58 · `profile:planner` (adds to planning G82)

**Surviving statement.** Model, from the kit's planner role through `model-roles`: default `claude-bridge/claude-opus-5-5` thinking low; first-line the same model thinking medium; extraordinary tier absent, so the owner names the pair at escalation. The role also supplies the delivery review's isolated reviewer (`stage-1-change-review`), which the `reviewer` profile reads through `model-roles`. Which actions render for the planner is each action's Profile (M3).

**Rows.** R325.

**Cut.** The kit workflow names the role covered.

### G59 · `profile:worker`

**Surviving statement.** Model, from the kit's worker role through `model-roles`: default `claude-bridge/claude-sonnet-5-5` thinking medium; first-line `claude-bridge/claude-opus-5-5` thinking low; extraordinary resolves to the planner role's same tier. `execute.worker` and `research.execute` render for it; `change.execute` and `change.complete`, which the kit's role covered, are the planner's or the owner's call in their own Profile fields.

**Rows.** R327.

**Cut.** The kit workflow names.

### G60 · `profile:reviewer`

**Surviving statement.** As declared in `catalogue-additions.md` and drafted in `framework.md`: the isolated reviewer (`review.worker`), fresh, read-only by configuration (repository read tools only; no web, no skills, no project instructions, no inherited extensions), started and ended by `reviewer-dispatch` on one frozen packet, returning one advisory result and never talking with the owner; it mutates no reviewed meaning, implementation, record, route, staging or checkpoint (`tool:role-separation`), and its selection grants no authority. Model: the `stage-1-plan-review` role (kit default `claude-bridge/claude-opus-5-5` thinking medium) for the plan review, the `stage-1-change-review` key (the planner role) for the delivery review, unless the owner names a pair.

**Rows.** R287, R326, R1738.

**Cut.** The local-or-external route and fallback (M7); "truthful configuration records" (the review entry, G52).

### G61 · `profile:user-selected`

**Surviving statement.** Adds to the framework definition: an owner-named model and reasoning pair overrides the profile's role and the launch setting and counts as model and launch approval for that launch. The owner names the pair when a work launch or an action no role covers needs one, or when a profile's configuration is missing, unsupported or ambiguous: the agent recommends one pair with a short reason, lists the available options and dispatches only the owner's choice, recorded as owner-provided and selected-only; an earlier choice is never reused silently.

**Rows.** R1757b, R2263, R2269.

**Cut.** The kit's `launch-approval` route name (A1).

## Awaiting the owner

None. C1–C3 were decided on 2026-10-25 and their rows re-targeted before this pass; the frame ledger carries no `conflict:` row. Observations for the owner from this pass (no decision needed to proceed) are in `for-owner.md` under **Observations from pass 3**.

## Departures recorded in this pass

| Group | Rows | Departure | Reason |
|---|---|---|---|
| G26 | R1768, R1770, R1732a | The kit's five response classes and four dispositions become accept, narrow or reject with class and reach; `defer` becomes reject-with-reason or a new idea; `pending owner decision` becomes re-entry at the proposing action's stop | M14 (review-design D5), M2, M9 |
| G28 | R1755a | The first delivery review is isolated only above Verification rigor (D1, owner 2026-10-25) | Owner's choice; recorded in `for-owner.md` |
| G24 | R483, R484 | The composition worktree's mechanics are not carried into any action | `left-to:kit-mechanics`; a drop the owner may want back (`for-owner.md`) |
| G53 | R1891, R1993, R1994 | The kit's four label classes are not carried; the numbering's stability is | Owner 2026-10-25 (M4) and 2026-10-26 (M14): done items, task proofs and review lines replace them |

## Counts

Pass 3: 812 rows grouped in 61 groups: 185 held action rows (G1–G5: `change.propose` 23 for the planning drafts, `change.write` 46, `change.execute` 95, `execute.worker` 4, `change.complete` 17; after pass 4c: `change.write` 38, `change.execute` 49, and G62 `review.planning` 8, G63 `review.delivery` 46; corrected in pass 5b, AU14: R311–R313 had moved from G2 to G45 in pass 4b, so after 4c the held rows were 182 and the command rows 192, with `change.write` 35); 324 rule rows (G6–G31, with `owner.authority` in three groups and `review.correction-routing` in two); 40 fact rows (G32–G35); 189 command rows (G36–G48); 45 information rows (G49–G54); 21 preamble rows (G55–G57); 8 profile rows (G58–G61). Four rows re-targeted in this pass (R1200, R1282b, R1398, R1399). Verified by `node bin/check-mapping.mjs frame` (no "no distillation group lists it" warning) and by a set comparison of the grouped row ids against the ledger (no duplicates, none missing).

Pass 5b (distiller, 2026-10-26): 813 rows grouped in 63 groups. Held action rows 183 (`change.propose` 23, `change.write` 35, `change.execute` 23, `execute.worker` 4, `change.complete` 17, G62 `review.planning` 8, G63 `review.delivery` 73): the 26 verify-report rows moved from G3 to G63 (AU10) and R1835 split into R1835a and R1835b (AU11). Rule rows 324, fact 40, command 192, information 45, preamble 21, profile 8. Verified by the checker (0 problems, 0 warnings).
