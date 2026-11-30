# Distillation: change

Pass 3 (distiller, Claude Fable 5.1, 2026-10-27, compressed-pass trial: sitting A, part 2, after the pass 2b commit), under brief §8. Every ledger row whose destination is an action, rule, fact, information, command, profile or preamble element is in exactly one group below. Each group names its destination, the surviving statement the draft will carry, the rows absorbed, what was cut and why, and any departure from the kit (`departure:`). Rows classified to actions of other workflows (`change.execute`, `change.propose`, `idea.propose-sequence`, `review.delivery`, `review.dispose`, `review.planning`) and to Information entries other workflows draft are grouped under Part B with no surviving statement. Groups that add to a rule already in `drafts/rules.md` name the rule; their surviving statement is only what the rule does not already say, and a group whose rows the rule already states says so and adds nothing. The groups were written from the rows (the ledger listing per destination after the pass 2b commit), not from the framework's thin card; the card is cited only where its wording is the owner's.

Vocabulary: the surviving statements use the framework's names only. The plan is the specs, the tasks and the drafted documents; the meaning is the change's proposal and design, written by `change.propose` and frozen; a correction is a review line that `review.dispose` accepted and routed, received as an open item (schema §6b); the independent review is `review.planning`. The kit's workflow names (Change Initiate, Change Update, Plan Review, Stage 2, the packet) appear only in the ledger.

Dedup rules applied (§8): one place per duty; two actions make a rule, one action makes step text; enforced is not stated; conditions survive, prose does not; specs inform wording and are not copied; every statement says who observes, judges, does or asks.

## Part A. `change.write`

#### G1 · `action:change.write/purpose`

**Surviving statement.** Write the faithful representation of the approved meaning, so that a cheap executor can decompose and implement it step by step: from the frozen proposal and design, write the specs, the tasks with each task's proof, and the documents the plan drafts in full, so the executor is not tasked with writing. Make no new decision about the meaning. When the change already exists (a correction routed back by `review.dispose`, before or after execution began), revise the plan in place from the current records rather than starting again; one action writes the first plan and every later revision. Hand the plan to the independent review; this action decides neither that the plan is stable nor that it is executed.

**Rows.** R413 (decision row: the framework card's Purpose, owner 2026-10-20/25, with the planning ledger rows 797, 799a and 1141, held in planning G27 and cited here by number).

**Cut.** "Apply-ready" and "checkpointed" (the route's commit, M4); "under explicit owner authority" (the approval is the meaning's, M1; the record header names it).

#### G2 · `action:change.write/context`

**Surviving statement.** Context: same, the planner's session that approved the meaning or confirmed the correction; Profile: planner. A correction classified effectively new reaches the meaning or the objective, never the plan alone, so the fresh planner it may need is a Context contingency of `change.propose` and `idea.intent` (on the routed review line's coverage: effectively new gives fresh, every other value and an absent entry give same), and this action is reached again by the meaning written route. Whether a return is effectively new is recorded by the review that reads it, not by this action.

**Rows.** R28b, R28d (the frame ledger row 267 says the same for the owner's design; re-pointed to `action:change.propose/context` by remediation C). Remediation C (2026-10-27, owner decision AU5): the contingency moved to the planning actions (`drafts/planning.md`), with `prop:` on both rows.

**Cut.** "helper launch route" and the manual workspace handoff (`session-launch`, `superseded:M10`); "Plan Review records why" (`review.planning › read-plan`, G16).

**Departure.** None since remediation C. (Pass 3 recorded one: the contingency could not be written in the schema's form because the coverage entry is absent on the first run; retired when the owner moved it to `change.propose` and `idea.intent`, where it reads "absent: same", a wording the owner has still to confirm, for-owner Q1.)

#### G3 · `action:change.write/step:read-approved-meaning` (observe)

**Surviving statement.** Before writing, read the proposal and design at their approval commit, the intent's numbered done items and measures of success, the accepted specs the design names in full with their scenarios (the inventory is only an overview), the project's context and conventions, and, on re-entry, the current specs and tasks with their ticks, the evidence entries and the open items pasted with the action. Read the artifact a correction touches and the change's other artifacts, not only the touched one. Investigate in the repository only what the plan needs: the code, the interfaces, where the change fits; record what the plan rests on in the specs or tasks, never in the design.

**Rows.** R380, R414 (decision row). Remediation A: also carries frame row 1442 (read the artifact a correction touches and the change's other artifacts).

**Cut.** "the request" (a correction arrives as an open item, not a request, schema §6b); the CLI invocations (`left-to:openspec`).

#### G4 · `action:change.write/step:plan-documentation` (act)

**Surviving statement.** Decide the documentation under `docs.one-owner` (what is required, why, for whom, where it belongs; the owner, the affected consumers and the treatment of each; the action or none; the proof), and remake the decision on re-entry when a correction changes a scope element's audience, durable need, canonical owner, location, action, references to update, proof, deferral or required acceptance. Before writing, inspect the smallest complete related-document set the decision selects: confirm current facts, ownership, placement, entry points, references, affected consumers and any synchronized-copy mechanism; expand only when concrete evidence shows a broader relationship or risk, and record a useful unrelated finding through its normal route (an idea), not here. Then draft each new or materially revised procedural or technical document from its execution path: establish the reader, the starting condition, the intended outcome, the authority boundaries and the canonical sources; derive the smallest complete execution path before drafting prose and organize around it rather than historical source order; separate orientation from execution; use headings for phases or actors, numbered steps for ordered actions, bullets for criteria or boundaries and prose for rationale or invariants; define shared requirements once when several routes use them; keep prerequisites, evidence, authority, stops and failure consequences with the step they constrain; separate actor and lifecycle responsibilities; when composing only part of another procedure, identify the exact start, stop and remaining owner boundary; for a significant structural problem rewrite a coherent document or section rather than patching sentences; use concrete procedural language; test the finished procedure from the intended reader's starting point. Write or revise the canonical owner first, then the affected consumers and navigation, applying `docs.quality` before the draft is presented as ready. The target is the smallest complete document that does not require the reader to reconstruct sequence, ownership or consequences. Preserve every draft in the change folder as the `drafts` entry, in the target's form, whole, and state in the task that applies it whether it is a complete replacement, a section replacement or a supporting draft; a draft that exists only in the conversation when the tasks are written is not preserved, and the plan is not complete.

**Rows.** R87, R304, R305, R306, R307, R308, R309, R311, R312, R313, R314, R315, R316, R318, R319, R321, R331, R333 (the frame ledger rows 707 to 712, 714 to 719, 721, 722, 724, 734 and 736 are the same reading; frame A5). Remediation A: also carries planning row 817 (the documentation decision for every scope element, inspecting only what the decision needs).

**Cut.** "planning, review, or advisory work" as the sources of a draft (planning drafts; review changes nothing, M6; advisory, M7); "a canonical planning or review record or existing appropriate support" and "the Documentation Plan locator" (departure D1: the `drafts` entry, M4, M7); "Governance's clear communication rule" (that rule governs conversation; durable documents follow `docs.quality`); "Keep reusable knowledge with one canonical owner" and "Remove explanatory duplication" (R310, R317: `docs.one-owner`, G25); "within the approved planning set" (the action's Records).

**Departure.** `departure:` D1 (the drafts entry) and D3 (decision and drafting in one step), `for-owner.md`.

#### G5 · `action:change.write/step:write-plan` (act)

**Surviving statement.** Write the specs and the tasks so that the written plan says exactly what the approved meaning says, no more and no less (`planning.protected-meaning`), and produce one coherent plan: the proposal and design are frozen and are not edited here; what undermines them leaves through the meaning check. The specification impact is the design's, approved with the meaning (remediation C, owner 2026-10-27): when the design states that every accepted behaviour contract is preserved, write no delta; when it names the capabilities whose behaviour changes, write the schema-reported delta per capability, reconcile each delta against its accepted owner and each material behaviour change against every relevant accepted owner, and record an applicable delta or an unchanged-compatible conclusion for each affected owner; a marker alone is not proof, and the writer does not reclassify (a statement the written specs show wrong is an open line reaching the meaning, G7). Structure the delivery tasks from the confirmed meaning and local sources so a fresh executor can follow them from repository-local sources: each task names its proof (the planned check or observation and its expected result), each numbered done item of the intent is named by a task's proof or marked for the owner's observation, and when the change touches an agent-facing surface (a prompt, instruction, skill, standard, template or runtime message an agent reads to decide or act, including agents running the kit and systems the project builds), list each affected behaviour as a change claim or a preserve claim with its proof. When the plan proposes material proof machinery (`evidence.least-elaborate-method`), write the gate's account with the task's proof or in the tasks: the decision-bearing claim and the selected method, the cheaper faithful alternatives considered, the proof-owned surfaces introduced, the prior evidence and assumptions actually invalidated, and the condition to stop or reframe the method. Correct wording and organization only while the approved meaning stays unchanged.

Remediation A (planning rows 49, 534, 933; frame rows 878, 1092, 2029, 2130). Do the repository discovery the plan needs now, while writing it: leave no generic "explore the codebase" or "make a plan" task for execution, and keep any follow-up investigation task specific to one unresolved question. Each change or preserve claim for an agent-facing surface names its proof as a live check, a faithful mechanical proof or the owner's recorded waiver, with the runs of live checks inside the design's effect envelope; meaning-neutral rewording may record "no behaviour change expected". State the specification result the deltas will leave, compared with the accepted requirements and their complete scenarios, including any planned removal of duplicate scenarios; the plan is not asked to predict results that depend on implementation or runtime state. A missing artifact, a task without a proof or a done item no proof names is never counted as assessed: the plan is incomplete until it is written.

On re-entry, apply only the open items addressed here, carrying each accepted line's realization into the specs and tasks at equal or greater fidelity, adapting only current OpenSpec mechanics, the confirmed meaning, host results and the explicit divergences the disposition records, never silently redesigning accepted realization; reconcile every affected requirement, scenario, task, documentation, evidence, acceptance, dependency and risk surface so the whole plan stays coherent, and note everything now inconsistent, missing or contradictory; a plan that is already coherent is confirmed, not rewritten. Revise the specs in place. Revise or remove the unticked tasks the revision makes wrong; a ticked task is never edited or removed and undoing its delivered work is a new task with its own proof (remediation C, owner 2026-10-27, AU3: forward-only narrowed to ticked tasks): identify the proofs the revision invalidates and add the tasks that re-prove them, and when the design changed after delivery began, compare the current repository state with the new design, determine what delivered work must be unwound, and add the tasks that unwind it, each with its proof. An incomplete plan, a readiness failure or a defect the archive rehearsal finds is corrected here before the route is taken, first run or re-entry alike.

**Rows.** R2a, R8, R10a, R15a, R15c, R15d, R42b, R42d, R43d, R44, R69a, R69m, R69q, R70b, R70d, R83, R85b, R95a, R101b, R103a, R107a, R113b, R116b, R132b, R158b, R159, R160, R161, R162, R163, R191a, R347a, R378, R382, R390, R419 (decision row). Remediation A, held rows in other ledgers (Part E): absorbed, planning rows 49, 534, 933 and frame rows 878, 1092, 2029, 2130; already carried, planning rows 18b, 68a, 68l, 68p, 69a, 540, 801, 830, 836, 882, 901 and frame rows 1409a, 1444, 1452, 2132.

**Cut.** The Initiate/Update split and "use Change Initiate for incomplete planning" (one action, schema §6b); the reasons a plan may need revision (R83: they arrive as open items, G40); "proposal, design, documentation plan, evidence/acceptance labels, roadmap trace" as things this step writes (M1, M4; the roadmap trace is the proposal's front matter, owner 2026-10-27); "completed-glob child exception" (`left-to:openspec`); "stable labels" (M4) and "unaffected decisions" (G40); "Supply the classification to Plan Review" (the review reads the plan commit); "the existing confirmation and Plan Review controls" (G7, the findings route); "Change Initiate" and "Change Update" as return targets (R132b); the live-check detail of the claims (execute set). Remediation C: the classification and its rationale (R44, R69m) are the design entry's (information:change, planning G77), stated in `drafts/planning.md`; the "roadmap trace" cut above is the change ledger's origin entry, not the proposal's front matter (owner, 2026-10-27, Q5).

**Departure.** None since remediation C. (Pass 3 recorded D2, the no-delta classification on the fidelity line; retired by the owner's decision of 2026-10-27 that the classification is the design's.)

#### G6 · `action:change.write/step:review-plan-fidelity` (review)

**Surviving statement.** After writing, check the work: the specs and tasks carry the proposal and design faithfully and completely, no more and no less; the proposal, specs, tasks, drafted documents and expected evidence are coherent with each other (no contradiction, gap or duplication) after re-reading every affected part of the plan, not only the edited files; every done item in the intent has a proof on a task or is marked for the owner's observation; each task is observable, names its proof and can be followed by a fresh executor working from repository-local sources alone; the drafted documents are complete. A self-check: a local finding is corrected here and the line marked corrected; the independent review of the whole chain is `review.planning`'s.

**Rows.** R10b, R15g, R56a, R103c. Remediation A: also carries planning rows 18b, 883 (the repository-only fresh-agent test before the review) and frame rows 1440 (the coherence review: contradictions, gaps, duplication), 1899 (every task's proof and every done item's proof verified before the plan is handed on).

**Cut.** "findings and expected `evidence.md` records" as kit record names (the review entry's lines and the evidence entries, M4).

#### G7 · `action:change.write/step:meaning-still-holds` (judge, deciding)

**Surviving statement.** Does the approved meaning still hold, given what planning found? Investigate only what the plan needs; a new investigation or a new consequential choice is not this action's. Checking the written plan against the proposal and design runs in both directions: writing a later artifact may show that an earlier one must change, and the build order is a reading order, not a limit on which artifacts a correction may reach. When what planning found undermines the design, or a consequence of a correction falls outside the lines accepted for it, do not redesign and do not stop for the owner here: write no plan element that depends on the failed meaning, record it as an open line in the review entry (the claim, the evidence, the smallest remedy and the affected surface, reaching the meaning or earlier), and answer no; the default findings route takes it to `review.dispose`. Otherwise answer yes.

**Rows.** R22b, R40f, R43b, R381b. Remediation A: also carries frame row 1443b (the check runs in both directions; build order is a reading order) and planning rows 326 (a scope change or an invalidated assumption reaches the proposal or design through this check), 901 (an unresolved consequential choice leaves as an open line).

**Cut.** "Do not activate OpenSpec Explore" (the stance is a rule the planning actions cite, M12); "Load the research and decisions standard only to preserve the packet's established evidence meaning" (`out-of-scope:pointer` R22a; the evidence meaning is in the design); "Return to Review" (the findings route, M14).

#### G8 · `action:change.write/route:plan-written`

**Surviving statement.** Plan written → `review.planning`, kind next, once the specs, tasks and drafts are written, the fidelity line is pass or corrected and the meaning check answered yes. Every complete plan and every plan revision takes this route and no other: first to the independent review, never to execution, and the writer neither assesses nor disposes anything, including a sequence consequence (the review's reach, G16). The route passes the proposal and design, unchanged since the approval commit, for fidelity, and the intent, for the done items; the records committed are the specs, the tasks, the drafts and the review entry, with the run base and the commit in the header and trailers; nothing else is handed on (no scope packet, no claim list, no limitations: the review settles coverage from the records). The route's command is `plan-readiness`, which validates the plan and records readiness before the plan is committed; a failed result keeps the route from being taken (G33).

**Rows.** R2b, R42g, R47, R59a, R69c, R73a, R79b, R95e, R99b, R108b, R110b, R119a, R131a.

**Cut.** The packet's contents (R47, R119a: the run base, working commit, finding labels, changed paths, invalidated and preserved claims, limitations, uncertainty) (M4: the commit, its trailers and the records; `review.planning › read-plan` settles coverage and rigor); "roadmap trace" (the proposal's front matter, owner 2026-10-27); "Preflight" as a phase (M14); "the shared review and checkpoint rules" (the route's one commit, `tool:one-commit`).

#### G9 · Records of `change.write`

**Surviving statement.** `change › specs` (written at `write-plan`, rewritten in place on re-entry); `change › tasks` (written at `write-plan`; on re-entry unticked tasks are revised, removed or added and ticked tasks are never edited; remediation C, owner 2026-10-27); `change › drafts` (written at `plan-documentation`; conditional: only when the documentation decision names a document to draft); `change-ledger › review` (one entry per run: the fidelity line from `review-plan-fidelity` and any open line from `meaning-still-holds`), all committed in their final state by the plan-written route.

**Rows.** R415, R416, R417, R418 (decision rows).

**Cut.** Nothing.

## Part B. Held for other workflows and other items

No surviving statement. The named workflow's pass 3 distils these rows; pass 4b of this workflow drafts nothing from them. Part B rows: 95.

#### G10 · `change.execute`

**Rows.** `step:*` (held with the placeholder; for-owner A2): R225, R226, R227, R228, R229, R230, R231, R232, R233, R234, R235 (freezing and running one experiment generation, its identities, terminal states and runtime facts; the run record is helper H11, which has no command id); R237, R238, R239, R240, R241, R242, R243, R244, R245, R246, R247, R248 (a run's diagnostics, privacy and claim-by-claim report; alternatives `records.privacy`, `evidence.validate-relative-to-claim`). `step:are-the-tasks-done`: R340a (execution applies the drafted documents and records the checks in the evidence entry).

#### G11 · `change.propose`

**Rows.** `route:meaning-written`: R69d (the origin entry captures genuine origin, constraints, dependencies and predecessor evidence; planning G26).

#### G12 · `information:change-ledger` › origin entry (the frame's item; was "proposal front matter" until remediation C)

**Rows.** R69i (owner 2026-10-27, decision 2, reversed the same day after remediation A, Q5: the change's `change`, `idea`, `item` and `summary` are the change ledger's origin entry's properties, written by `change.propose`'s meaning written route, in place of the kit's origin section, roadmap trace and packet scan; the proposal stays pure OpenSpec, M4; applied to `drafts/frame.md` by remediation C, `prop:` on the row; the row keeps `information:change` as its destination because the packet scan's home is the change's origin, and the Note names the entry).

#### G13 · `idea.propose-sequence`

**Rows.** `step:single-change-or-sequence`: R69g (an objective that needs several sequenced changes; planning G18).

#### G14 · `review.delivery`

**Rows.** `step:review-delivery`: R322b (compare the delivered document with the draft and record material divergences; after delivery the canonical document owns the result).

#### G15 · `review.dispose`

**Rows.** `route:correct-plan`: R4b, R9a, R79c, R89a (every edit to an existing complete plan, before or after execution began and whichever action raised the finding, re-enters `change.write` by this route; it is never an owner entry). `step:verify-each-finding`: R40d, R84a, R91c, R118b (consolidating the input, affected artifacts, consequences, validation, risk and authority; clarifying ambiguous input; keeping the protected-plan decision). `step:correction-reach`: R59b, R86a, R88a, R96c, R98b, R99c, R104c, R116a, R120a, R129b (class fidelity or substance; the layer reached; a correction reaching only delivery routes to `change.execute` and starts no plan revision; ordinary implementation detail the plan allows is execution's; the materiality and boundary tests).

#### G16 · `review.planning`

**Rows.** `step:read-plan`: R28e, R52, R53b, R119b, R131c, R139c (coverage new on a first plan, bounded after a correction, effectively new when `review.dispose` marked it; rigor from the change; invalidated claims; only invalidated checks repeated). `step:plan-faithful`: R136a, R329 (stability needs closure across every materially affected accepted owner, not only edited-file coherence; the plan covers the correct documentation owner, all directly affected consumers, justified treatments and every resulting task). `step:execute-now-or-hold`: R59c, R100a, R120c (execution resumes only after the plan passes and the retained or amended authority still applies; the stop only if no execution approval is recorded for this meaning). `route:plan-passed`: R53d, R73b, R108c, R120b, R125 (the review, not the writer, decides stability; after a post-delivery correction the ordinary routes carry the plan on through execution to the delivery review).

#### G17 · `information:idea` › intent (planning's entry)

**Rows.** R267a (the kit's Evidence and Acceptance Plan: the done items are the intent's, each task carries its proof; M4).

## Part C. Rules

A rule's surviving statement here is only what the shared item in `drafts/rules.md` does not already say; the item's Kit source names the group. "Already stated" names the paragraph lead that carries the row.

#### G18 · `rule:verification.by-risk` (drafted whole: the framework item has only the owner's one sentence; no shared item exists)

**Surviving statement.** Choose evidence by risk. Begin with the claim that must be proved and the failure or regression risk that could make it false. Add or require an automated test only when it demonstrably reduces that named risk, protects a contract or decision, and earns its implementation and maintenance cost; do not test for test count, coverage, ceremony or apparent rigor. Do not preserve a low-value test merely because it exists: identify misleading or burdensome tests for scoped removal or follow-up. Use focused inspection, static checks, a real repository or integration, runtime observations or human confirmation when they provide stronger or cheaper evidence for the claim. Applies pasted: cited by `change.write` when it names each task's proof and by `change.execute` and `review.delivery` when the proof is produced and checked.

**Rows.** R143, R144, R145, R146, R147 (the framework's owner sentence, "prove delivered work from the claim and the failure risk that could make it false; add an automated check only when it demonstrably reduces that risk", is kept as the opening).

**Cut.** Nothing. The standard's "Automated checks" section is the execute set's and is not in this source set.

#### G19 · `rule:verification.observable-completion` (adds to the shared item)

**Surviving statement.** When a user's or operator's workflow or burden is material, the plan also records the necessary division of system and user work, and the early check records whether missing requirements, work ownership and the important interaction preserve the confirmed outcome; an unexpected requirement, or work shifted back to the user, is evidence the design may not meet the outcome (`planning.outcome-fidelity`), without weakening evidence about individual parts. For an integrated, runtime, workflow or user-facing claim, exercise the real path or the closest safe representative and record observable facts. Every nontrivial user-facing or workflow outcome states one primary real-use scenario as an anchor (a done item of the intent) and plans the minimum risk-justified set of real-world observations that covers its distinct claims, roles, environments, material risks and important failure behaviour; no universal task count. Size the owner's observations to the visible claims and risks that automation and independent review cannot establish: internal or documentation-only work may need only a clear evidence summary and one satisfaction decision; user-interface, installation, workflow or integration behaviour needs the smallest real-use actions that cover its distinct owner-visible claims and risks; a plan with no useful hands-on action still names the owner's satisfaction decision. Execution may collect supporting observations, but the owner's acceptance follows the independent review and any remediation; an earlier observation stays valid when a later revision leaves its claim, behaviour, evidence, risk and owner-visible consequence unchanged, and only invalidated observations are repeated. Every applicable proof or acceptance obligation gets one honest terminal result: passed, delegated (naming the accepted source and its result), not applicable (with why) or waived (recording the exact owner waiver and the known limitation); a waiver is recorded as waived, never as passed. Evidence identifies the behaviour exercised, the command or observation, the result, the relevant path or output and the limitation: "tests passed" is not sufficient, planned proof is not an observed result, and the review and the acceptance each have one authoritative entry that evidence refers to rather than duplicates. When planned validation cannot run or no worthwhile automated test exists, explain why and record the remaining risk. Do not mark work complete until the required implementation and evidence exist; automation cannot replace required human judgment about discovery, communication quality, approval control or usability.

**Rows.** R69h, R191c, R265, R266, R268b, R269, R270, R271, R272, R273, R274, R275. Remediation A: also carries planning rows 845 (planned evidence is not an observed result), 888a (the owner's observation for a documentation claim that cannot be established statically) and frame row 1899 (an explicit not-applicable result with its reason).

**Already stated.** "When the user's burden is material" (the early check from where the real user starts; a minimal read-only end-to-end path) carries R265's first sentence and R69h's second clause; "What satisfies the outcome by itself" carries the waiver and discovery clauses of R275's first sentence.

**Cut.** The kit's record name (`evidence.md`) and stable label references (M4); "under Preserve the confirmed outcome through delivery" (the rule is cited by id).

#### G20 · `rule:verification.proportionate-tests` (adds to the shared item)

**Surviving statement.** Assess related tests together when they protect the same behaviour or share substantial setup and maintenance cost (installation tests sharing a temporary repository and package build, for example); grouping helps assess the combined cost and never justifies keeping a redundant test. Fast runtime alone does not make a check cheap; a cheap focused check needs only a brief risk-and-method explanation. Prior cost, apparent rigor or test count never justify retention; decision-investigation apparatus is disposable unless its account supports promotion, and only the smallest focused check needed for a durable contract is preserved. Run broad verification only for a named affected shared assumption, component, integration or release boundary, migration risk, test-infrastructure surface or similar risk that narrower evidence cannot cover; otherwise reuse evidence whose basis, assumptions and claims still apply and record why. Retain a fixture tree or a temporary or canary repository only when the behaviour depends on repository shape or lifecycle and no direct check, inline input or existing bounded environment is faithful, with its contents and lifetime at the minimum and its authoring, synchronization, diagnosis and cleanup counted in its burden. Do not replace a prose search with a semantic classifier or another proof harness; inspect the artifact, exercise the behaviour or perform the required review.

**Rows.** R170, R171, R173, R175, R176, R177, R178, R179, R180, R182, R183, R188, R189.

**Already stated.** "What each proposed test identifies" (R170, R173: the accepted behaviour, the credible regression risk, the cheapest faithful method, the total burden); "Expensive groups" (R175–R179); "Repository-shaped apparatus and text assertions" (R188's first clause, R189's first three sentences); "Cheap checks stay light" (R183); "Tests earn their cost" (R182's first clause).

**Cut.** Nothing beyond the restatements named.

#### G21 · `rule:evidence.least-elaborate-method` (adds to the shared item)

**Surviving statement.** For a claim that agent behaviour changes, or is preserved, when agent-facing instructions or documentation change, accepted evidence, inspection and a focused deterministic or static check suffice only when they faithfully prove the claim; otherwise the claim gets a live behaviour check. A named shared-runtime, release, destructive-recovery, migration, security or permission risk still receives the broader proof its contract requires, whatever the order allows. Sunk effort supplies no authority to continue a proof workstream.

**Rows.** R69r, R149, R150, R151, R152, R153, R154, R155, R156, R157, R158a, R164, R166, R167a, R167c.

**Already stated.** "The order of methods" (R149–R155, R157's first and last sentences); "When an experiment is chosen" (R69r, R157's experiment clause); "Material proof machinery" (R158a, R164); "Reassess a proof workstream" and "What the reassessment names" (R166, R167a, R167c's first sentence).

**Cut.** The section cross-reference to live checks (the execute set drafts the live-check method; the trigger survives above).

#### G22 · `rule:evidence.reuse-truthfully` (adds to the shared item)

**Surviving statement.** Reuse broader evidence while its code basis, assumptions and covered claims remain unchanged; rerun it only for a named affected shared risk or an invalidated assumption, and record the reuse or invalidation rationale in the evidence entry; create no evidence-lease system. Acceptance evidence from before a revision stays valid when the accepted claim, behaviour, evidence and owner-visible consequence are unchanged.

**Rows.** R71, R101a, R168, R256, R257, R258, R259, R260, R261, R262, R263.

**Already stated.** "Reuse for what it showed" (R71, R256); "Where a first plan starts" (R257–R259, R261); "What is never a pass" (R260); "Gaps stay limitations" (R262, R263).

**Cut.** The kit's record names (`evidence.md`, findings, completion, archive records: the evidence, review and completion entries, M4).

#### G23 · `rule:evidence.experiments` (adds to the shared item)

**Surviving statement.** Make two lists before building: what must exist before the test is built, and what must pass before scoring begins; stop before building when an item on the first list is missing, and stop before scoring while the complete checking path has not passed its tests. Include, among the known-answer cases, the selected failures that could invalidate the conclusion or hide a safety problem (malformed data, wrong types or values outside an allowed list, missing, unexpected or contradictory fields, a wrong calculation, a comparison missing either side, failed run states, the admission decision itself); an adapter that checks one field proves only that field, and a person who notices an omitted scorer rule corrects the checked scorer and repeats the checks rather than applying the rule by hand.

**Rows.** R194, R195, R196, R197, R198, R200, R201, R202, R203, R204, R205, R206, R207, R208, R209, R210, R212, R213, R214, R215, R216, R217, R218, R219, R220, R221, R222, R223.

**Already stated.** "The gate" and "A yes is not readiness" (R194); "Before scored observations" (R200–R202, R223); "Check the scored route" (R203–R209, R212–R213, R222's last clause); "Stop when the setup costs more than the answer" (R223). The three terms (R195–R198: apparatus, generation, scored observation) are used by the item without a definitions list.

**Cut.** "There is no universal apparatus, fixed stage list, or required fault matrix" (already "no universal apparatus, fixed stages or maximum fault list"); the enumerated known-answer cases beyond the sentence above (specs inform wording, §8 rule 5).

#### G24 · `rule:recovery.bounded` (adds to the shared item)

**Surviving statement.** Moving past a setup failure can be recovery progress without yet producing decision-bearing evidence; the proof workstream is reassessed separately (`evidence.least-elaborate-method`). The integrity rules for a scored comparison apply to every path that can try again after failure or invalidity, whatever the plan calls it: repair, correction, rerun, replacement, continuation, redrive or successor.

**Rows.** R46c, R167b, R250, R251, R252, R253, R254, R389b.

**Already stated.** "Retry only with a credible correction" and "The recovery envelope" (R46c, R250's first sentence, R252, R253, the terminal-failure plan); "Failed writes and publications" (R389b). R251 and R254 (a scored generation is never repaired, reinterpreted, rescored or rewritten in place; a repair before scoring is a new setup identity, after scoring a new generation) are stated by `evidence.experiments` "One state per generation", the one place for them.

**Cut.** "the recovery standard, including its default retry budget" (the rule is the standard).

#### G25 · `rule:docs.one-owner` (adds nothing)

**Rows.** R278, R279, R280, R282, R283, R285, R287, R288, R289, R291, R292, R294, R295, R296, R297, R298, R299, R300, R301, R302, R310, R317.

**Already stated.** "One question before writing" (R278–R280); "What to document" (R282, R283); "Name the reader" (R285); "Classify the target" (R287–R289, R291); "One maintained source" (R292, R302, R310, R317); "One treatment per consumer" (R294–R301). The rows reuse the frame's reading one for one (frame G8); nothing is added.

#### G26 · `rule:owner.authority` (adds nothing)

**Rows.** R6b, R86b, R96b, R100b, R106b, R354. Remediation A: also carries planning row 901's second sentence (an internally correctable defect is corrected, never presented as an owner decision: `owner.requests`, "Consequential questions only").

**Already stated.** "Stops and limits apply at once" (R6b); "What an approval reaches" (R86b); "When a new decision is needed" (R96b, R100b, R106b); "Never create an OpenSpec root" (R354).

#### G27 · `rule:review.correction-routing` (adds nothing)

**Rows.** R96a, R99a, R102, R130b, R339, R398, R407b, R412.

**Already stated.** "Where a correction goes" (R96a, R99a, R412); "When the owner decides" (R102, R130b); "Re-entry after delivery" (R398, R407b); "Documentation findings" (R339). The kit's four packet dispositions (R99a) dissolve into reach and the ordinary routes (frame departure D2).

#### G28 · `rule:roadmap.relationship` (adds nothing)

**Rows.** R42c, R42e, R69b, R69e, R97b, R117a, R117b, R130c.

**Already stated.** "Who owns what" (R42e, R69b, R117a, R117b); "The origin entry is attribution" (R42c, R69e, R97b, R130c). "Roadmap Develop" as the lane for strategy corrections is `idea.propose-sequence` (M2), already named.

#### G29 · `rule:planning.outcome-fidelity` (adds nothing)

**Rows.** R69f, R340b.

**Already stated.** "The confirmed result governs" (R69f); "Comprehension failures are findings" (R340b).

#### G30 · `rule:planning.protected-meaning` (adds nothing)

**Rows.** R337a.

**Already stated.** "Wording corrections".

#### G31 · `rule:review.isolation` (adds nothing)

**Rows.** R131d.

**Already stated.** "By rigor, once each" (Verification stays in context; Focused, Deep or Adversarial isolate the first plan review).

## Part D. Facts, commands, information, preamble

#### G32 · `command:change.write`

**Surviving statement.** As declared in `catalogue-additions.md`: the action command commits the preceding route, runs `admission` and `openspec-preflight` (the ordinary existing-change preflight; bootstrap and the scaffold were `change.propose`'s), resolves the schema-reported artifact paths from OpenSpec status and renders them with the action so the agent never assumes filenames or branches on artifact names, pastes the open items, `project.context` and on re-entry `plan.progress`, creates no branch, worktree or destination session, and validates nothing: the plan-written route's command `plan-readiness` does.

**Rows.** R11 (planning G31, its planning ledger rows 9a, 47, 60b, 61a, 61c, 62a, 75 and 800 cited by number, reread as the declaration says). Remediation A: also carries planning row 830's schema-path and completion-field clauses and frame row 997's path comparison (the expected spec files per capability, resolved against the change root, are the command's to compare).

**Cut.** `openspec status --change <name> --json` as an agent instruction (M5); composing the upstream skill (M12).

#### G33 · `command:plan-readiness`

**Surviving statement.** As drafted in `drafts/frame.md`, with what the change rows add: the check runs as the plan-written route's command on every transition out of `change.write`, before the plan is committed, over the actual schema-reported artifacts and the full CLI-tracked task ledger; it includes strict OpenSpec validation, the focused link and structure checks and `git diff --check`, and the archive rehearsal on every round. Unresolved whitespace findings without a helper label, strict-validation, archive-blocked and archive-warning failures are plan defects; repeated scenario names left unresolved are rejected even when strict validation passes, except when the current OpenSpec runtime demonstrably requires temporary pre-archive multiplicity and the plan contains one exact completion-owned post-synchronization normalization task with direct final-inventory proof. The result is one readiness result (ready, or the exact failure) that the commit carries and `review.planning › read-plan` reads; a failed result keeps the route from being taken and returns the agent to the writing step with the exact failure, so no failed plan is committed or handed to the review. Plan coherence is not its business: that is the writer's fidelity check and the review's judgment.

**Rows.** R56b, R70a, R70c, R76, R85c, R132a, R138, R141b, R420 (decision row). Remediation A: also carries planning rows 69a (the readiness check immediately before the commit, a failure returned for correction), 534 (the stated specification result compared with the accepted requirements, scenarios and operations, duplicate-scenario removals included, every visible omission in the failure result), 541 (the full task ledger, nested tasks included, checked against the tasks entry's rules) and frame rows 1909 (one readiness result shared with `review.planning`), 2130 (status and strict validation are inputs, never substitutes), 2131 (run before the plan's commit, and again by the review's command).

**Cut.** "Record the shared result in the handoff" (the commit carries it, M4); "block stability and isolated dispatch" (`review.planning` is not entered); "Plan Review SHALL reject" as the actor (the helper rejects; the review reads the result).

#### G34 · `command:openspec-preflight`

**Surviving statement.** As drafted in `drafts/frame.md`. The rows add the placement: bootstrap preflight runs on `change.propose`'s meaning-written route before the scaffold and qualifies runtime, root, schema, templates and the unused change identity only; the ordinary existing-change preflight runs by `change.write`'s action command at every entry, before any planning artifact is written, and neither substitutes for admission or for a later mutation check.

**Rows.** R14a, R61b, R63c.

**Cut.** The invocation and flags (`left-to:openspec`, M5).

#### G35 · `command:openspec-archive-rehearsal`

**Surviving statement.** As drafted in `drafts/frame.md`. The rows add nothing beyond its callers: `plan-readiness` runs it on every plan-written transition, including a correction that changes a delta specification; verified preserved-evidence findings are recorded as non-blocking, merge conflicts are report-only, and a setup failure blocks readiness.

**Rows.** R45, R113a, R141a, R141c.

**Cut.** "include its result in the Plan Review packet" (the readiness result the commit carries).

#### G36 · `command:admission`

**Surviving statement.** As declared in the planning additions and drafted in `drafts/planning.md`. The rows add the change-side causes: the change named by the route exists under the approved name and its proposal and design are present at their approval commit (a missing required entry blocks at step 0); routing to the action, a stored mode or a frame entry naming it admits nothing; a transfer to another session or environment verifies the exact accessible checkpoint before the action starts.

**Rows.** R4c, R6c, R40a, R91a, R98a, R140b.

**Cut.** "detect and resume the exact bound branch and worktree" (none before execution, M10); "the correction packet, protected-plan boundary and return route" (the open items, G40, and the ordinary route).

#### G37 · `fact:project.context`

**Surviving statement.** As drafted in `drafts/planning.md` and the frame addendum. The row adds nothing: the instruction's context and rules are constraints for the artifact being written and are never copied into it.

**Rows.** R385b. Remediation A: also carries planning row 830's "apply current project context and artifact rules without copying them as boilerplate".

**Cut.** Nothing.

#### G38 · `information:change` › specs, tasks and drafts entries (written by `change.write`)

**Surviving statement.** Specs entry: as the frame drafted it (one delta per capability under the capability's existing path; archive applicability), with one rule added: when the delta's reconciliation finds repeated scenario names, their blocks are compared and the final result retains the reviewed occurrence of each repeated scenario exactly once. Tasks entry: as the frame drafted it (delivery work only; each task's proof; each done item named by a proof or marked for the owner's observation; every documentation action that is not none is a task; what a task that applies a draft names; ticked in the worktree after verification), with these additions: a task carries its decision-bearing detail itself or an exact local locator with boundaries and proof, and a finding label, an external return, a conversation locator or a generic correction instruction alone carries none; a task's proof names the planned check or observation and its expected result, and for an item marked for the owner's observation the required observation or decision, the expected result and its timing; for a material documentation result the tasks make the intended result and relationship shape clear enough to assess before delivery (where the complete explanation will live, what each directly affected consumer retains, whether content is added, moved, split, combined, removed, summarized, linked or synchronized, entry-point and navigation effects, followability, audience separation, proof of the structure); a trivial entry needs none of that when the task already makes those facts unambiguous; no generic "perform writing process" task, and a small local edit with no reusable-content relationship stays lightweight. Remediation C (owner 2026-10-27, AU3 and AU5): a ticked task is never edited or removed and undoing its delivered work is a new task with its own proof; unticked tasks are the writer's to revise or remove; the write kind `tick` covers the body (change.write) and the completion marks (change.execute). Specs entry: a delta is written for each capability the design's specification-impact statement names and none when the design states every accepted contract preserved; the writer does not reclassify.

Remediation A (planning rows 543, 544, 545, 546a, 556, 558a, 560a, 803, 840, 841, 881, 882, 926, 927, 931). Task structure: for multi-step work the tasks are numbered groups, each named for a checkable working result or a necessary prerequisite, never an activity such as testing, with its tests and documentation inside it; groups are not gates. Each checkbox, a subtask included, owns one small, independently completable and verifiable result: it names one concrete responsibility and its target, the deliverable, the simplest faithful check and the expected result, or an exact local design or evidence reference, and the important preserved behaviour, boundaries and exclusions. Materially independent work is split into separate tasks or subtasks so that none is hidden and completing one leaves no materially distinct work unfinished; files, commands or complementary checks for one result are not split; a parent checkbox is real integration or closure work, never a summary of its children; a coherent small change stays one group or task, and no task size, count or nesting depth is required. Task order: the tasks check a thin working path early through short build, check and fix loops with the cheapest useful checks; slow or costly checks follow once the parts they cover are ready, unless an early expensive check could change the design or expose a material integration, safety or permission problem, in which case it comes first. Environment readiness: for each task that runs on another host or environment, an earlier task inside the effect envelope checks or prepares what the host needs (interpreter, dependencies, release files, staging folders, credentials or login) with the fastest faithful check, placed before the first task that depends on it. What execution chooses: the tasks name the required proof and its simplest faithful check and leave incidental test, fixture and debugging choices, and normal mechanical path or syntax choices, to the executor unless correctness requires a particular method; they never leave the executor a consequential choice the plan has settled (architecture, requirement meaning, decomposition, documentation ownership, evidence strategy), and a task that would make the executor rediscover one is corrected before the plan is handed on.

Drafts entry: the documents the plan drafts, each whole in the target's form in the change folder, protected content that execution applies and the delivery review compares; a conditional record.

**Rows.** R15f, R137, R267c, R322a, R326, R327a, R328, R421 (decision row). (The frame's G49, G50 rows carry the rest of both entries' rules and are cited from the draft's Kit source.) Remediation A, held rows in other ledgers (Part E): absorbed, planning rows 543, 544, 545, 546a, 556, 558a, 560a, 803, 840, 841, 881, 882, 926, 927, 931; already carried, planning rows 18b, 19, 325, 326, 831, 833, 842, 845, 883, 888a, 890 and frame rows 825, 997, 2081; cut under M4 and M7, planning rows 536, 842, 887.

**Cut.** The `## Documentation Plan` section and its fields (M4: the drafted documents and the tasks that apply them; audience, owner, treatment and action are the documentation decision's, `docs.one-owner`; planning rows 536, 887); the `Automated Evidence` and `Human Acceptance` section labels (M4; planning row 842); "do not prewrite the documentation" (M7: planning drafts in full); the external and advisory framing of planning rows 881, 883 and frame row 2081 (M7: the task duty is general and kept).

**Departure.** `departure:` D1 (the drafts entry).

#### G39 · `information:change-ledger` (adds nothing beyond the frame draft)

**Surviving statement.** As drafted in `drafts/frame.md`: the review entry's open lines carry, once `review.dispose` has decided, the class, the reach, the disposition with its reason and the resolution; the record header of everything `change.write` writes on re-entry says it was entered from `review.dispose` and names the authority the correction rests on; the evidence entries record, from execution on, the actual commands, observations, results, actors or sources, paths or commits and limitations, and the later completion and archive results.

**Rows.** R50, R85a, R268a. Remediation A: also carries planning row 845's last sentence (the evidence entries are written from execution on, never by the plan).

**Cut.** "implemented finding labels" and "stable IDs" (M4: lines are numbered); "roadmap-transition results" (M2).

#### G40 · `preamble:open-items` (drafted as a preamble topic in `drafts/change.md`; for-owner A1)

**Surviving statement.** Every action command observes one always-used fact, stated here once: the open items addressed to this action. It holds the lines `review.dispose` accepted and routed here, each with the entry it corrects, its class (fidelity or substance), its reach and the disposition's exact realization where one was accepted; any blocker that stopped this action; and the lines the command derives itself by comparing each entry this action reads at the base commit recorded on the action's own latest Record with that entry now, with the diff (a proposal and design newer than the specs and tasks, for example). The command pastes them with the action, so a fresh session reads them exactly as the continuing one does and nothing is taken from the conversation or re-briefed. The pasted block opens with a header line naming the case (first run; a correction routed to this action; inputs changed since its last records) and ends with a one-line list of the other open lines on the same change and the action each is addressed to. The agent treats each item as a finding of this action: it applies only the lines routed here, never re-assesses, re-disposes or re-confirms them; the items are input, not a start marker: the procedure runs from the first step on every entry, each step confirms the record the items do not touch or remakes the one they do, and an approval stop is not re-asked when what was approved is unchanged (remediation C, owner 2026-10-27, AU2 and the several-findings rule; the start-step reading of 2026-10-26 is retired). Items are applied together as one batch in the one commit. The record header on everything written says the action was entered from `review.dispose` and names the authority the correction rests on.

**Rows.** R9c, R14b, R29a, R41a, R42f, R43a, R84b, R95b, R104a, R108a, R126a.

**Cut.** The packet's field list (R29a: target, effect, classification, authority, paths, validation, evidence dependencies, return route: the line's entry, class and reach, the record header, and the ordinary route); "plan-review.md" (M4); "stable labels" and "evidence labels" (M4); "origin trace" (the change ledger's origin entry, owner 2026-10-27); "overlap" (`routing-layer:related-targets`); "source review" as a field (the line names the review that raised it); "same-context correction-batch semantics" (`tool:one-commit`).

#### G41 · `preamble:blocked-route` (adds nothing beyond the planning and frame topics)

**Rows.** R4d, R40e, R62d, R79a, R124a, R385c.

**Already stated.** The planning and frame statements name an incomplete correction packet found by the command at step 0, a missing prerequisite artifact (the action asks nothing and reconstructs nothing), missing, truncated, inaccessible or inconsistent input, a contradiction of target or authority, and a fail-closed safety failure; the one remaining owner decision or blocker is the stop versus blocked distinction already drawn.

#### G42 · `preamble:record-header` (adds nothing beyond the planning and frame topics)

**Rows.** R30, R31, R32, R33, R34, R35, R36, R37, R38, R48, R63d.

**Already stated.** The header's `authority`, `base`, `action`, `route` and `session` lines carry the kit's declaration fields (working mode and target are the routing layer's; branch and worktree do not exist before execution, M10; the base commit is the run base and the commit is the working commit).

#### G43 · `preamble:batching` (adds nothing)

**Rows.** R6a.

**Already stated.** Schema §4 and `owner.requests`: the owner's reply returns to the step that asked.

## Part E. Held rows in other ledgers (remediation A, distiller, Claude Fable 5.1, 2026-10-27)

The planning distillation holds its G29 (`change.write › write-plan`) and G33 (`information:change` › specs and tasks) for this workflow, and the frame distillation holds its G2 rows for the two writing steps; pass 3 cited none of them (audit AU1). Each row below was read against the kit at `fdc4dc43` and either named as carried by a change group, absorbed into G5 or G38 (the statements above now carry the text, marked "Remediation A"), or recorded as not carried with the reason. Rows are cited without the `R` prefix because they are not this ledger's. Planning row 810b is carried by planning G77 (the research's problem, alternatives, evidence meanings, rejected paths, frozen claims, planned observations and reconsideration conditions live in the design's Decisions and the research report; the plan carries what it needs) and is not moved.

| Row | Duty in brief | Disposition |
|---|---|---|
| planning 18b | tasks carry decision-bearing detail or exact local references, boundaries and proof; the repository-only fresh-agent test before the review | carried: G38 (the tasks entry: decision-bearing detail or an exact local locator, a fresh executor working from repository-local sources), G6 (the fidelity review applies the fresh-executor test) |
| planning 49 | behaviour claims for agent-facing changes with live check, mechanical proof or owner waiver; runs in the envelope; "no behaviour change expected" | absorbed into G5 (the claim's three proof kinds, the runs inside the envelope, the no-change record); the live checks themselves are the execute set's |
| planning 68a | one coherent plan with every artifact | carried: G5 ("produce one coherent plan"; the same paragraph is R69 in this ledger, cut under M1 and M4 as G5 records) |
| planning 68l | classify specification impact; no delta when every contract is preserved; the delta when behaviour changes or is uncertain; metadata alone is not proof | carried: G5 (R44, R69m: the same sentences) |
| planning 68p | correct wording only while the meaning is unchanged | carried: G5 (R69q) |
| planning 69a | readiness immediately before the commit, reconciliation both ways, an incomplete plan returned | carried: G5 (R70b, R70d) and G33 (the route command) |
| planning 325 | a delta keeps an existing capability's full path | carried: G38 (the specs entry, "under the capability's existing path"; frame G50) |
| planning 326 | which artifact captures which insight | carried: the `change` item's Definition (G38: proposal what and why, design how, specs, tasks); a scope change or an invalidated assumption that reaches the proposal or design leaves through G7, since the meaning is frozen (M1) |
| planning 534 | compare the stated specification result with the accepted requirements, scenarios and operations before readiness; no runtime prediction | absorbed into G5 (the writer states the result and is not asked to predict runtime-dependent results); the check itself is G33 (`plan-readiness`, frame G44) |
| planning 540 | the other direction: each material behaviour to its affected owners | carried: G5 ("reconcile each material behaviour change against every relevant accepted owner") |
| planning 541 | the full task ledger, nested tasks included, checked against the tasks rules | carried: G33 (`plan-readiness` checks the ledger); the rules it is checked against are G38 |
| planning 560a | a task is an execution index into settled meaning: one responsibility and target, detail or exact source, preserved behaviour and boundaries, proof; reject a task that makes execution rediscover a settled choice | absorbed into G38 (the responsibility and target, the preserved behaviour, boundaries and exclusions, the rejection); the rest was already carried (R15f; frame row 2081) |
| planning 801 | reconcile the actual artifacts, not their existence or validation; complete and internally consistent | carried: G5 (one coherent plan), G6 (coherence of every part), G33 (over the actual schema-reported artifacts) |
| planning 810b | preserve the research's problem, alternatives, evidence meanings, rejected paths, frozen claims, observations and reconsideration conditions in the plan | carried by planning G77 (the design's Decisions and the research report); not moved |
| planning 817 | the documentation decision for every scope element, inspecting only what it needs | carried: G4 (`plan-documentation`, `docs.one-owner`) |
| planning 830 | schema-reported paths and the completion field; read dependencies; apply context without copying it; create or skip every artifact; reconcile feedback across artifacts; one gate, no ceremonial stops | carried: G32 (the command resolves the paths), G37 (context is never copied), G5 (reconcile every affected surface; no intermediate stop exists) |
| planning 833 | archive applicability: owner and complete scenario set, the explicit operations, preserve every still-valid scenario, fail closed | carried: G38 (the specs entry's archive applicability rule) and G35 (the rehearsal) |
| planning 836 | an affected owner missing from the delta set without an unchanged-compatible conclusion leaves the plan incomplete | carried: G5 ("record an applicable delta or an unchanged-compatible conclusion for each affected owner") |
| planning 882 | no generic checkbox that makes execution choose a settled consequential matter; mechanical path or syntax choices may stay with execution | absorbed into G38 (what execution chooses) |
| planning 883 | external realization distributed faithfully; tasks point to the exact draft locator; the fresh-agent test before the review | carried: G38 (a task that applies a draft names the draft) and G6 (the test); the external framing is M7 |
| planning 901 | a readiness failure is corrected in the current run and the check repeated; an unresolved consequential choice goes to the owner; a correctable defect is never an owner decision | carried: G5 ("corrected here before the route is taken"), G7 (a new consequential choice is an open line for `review.dispose`, which holds the owner escalation, M14) and G26 (`owner.requests`) |
| planning 19 | a substantial draft is preserved before the tasks are final; the applying task names target, locator, portion, protected content, permitted edits, return conditions and proof; a conversation locator does not satisfy | carried: G4 and G38 (R321, R322a, R15f; departure D1) |
| planning 536 | one Documentation Plan in the design | not carried as such: the section dissolves (M4, owner 2026-10-25); its substance is the drafts entry and the tasks that apply them (G38 Cut) |
| planning 543 | numbered groups named for checkable working results, tests and documentation inside | absorbed into G38 (task structure) |
| planning 544 | one checkbox, one small independently verifiable result; split independent work, not files or checks; a parent checkbox only for integration; no fixed size, count or nesting | absorbed into G38 (task structure) |
| planning 545 | order for fast feedback | absorbed into G38 (task order) |
| planning 546a | the proof and its simplest faithful check; incidental choices left to the executor | absorbed into G38 (what execution chooses) |
| planning 556 | environment readiness for a task on another host | absorbed into G38 (environment readiness) |
| planning 558a | groups are not gates; lifecycle work outside the ledger | carried: G38 ("never encodes review, finding decisions, owner acceptance, completion, archive or sequence transitions as incomplete tasks"); "groups are not gates" absorbed |
| planning 803 | delivery-only tasks; each checkbox one coherent delivery unit with no independent part left unfinished | carried: G38 (delivery work only); the coherent-unit clause absorbed with planning row 544 |
| planning 831 | the no-delta rationale is recorded; the marker removed when requirements change; later reclassification is a routed correction | carried: G5 (R44: classified before the plan is complete and again after every revision, the classification stated with its rationale) and G27 (a reclassification re-enters as a correction) |
| planning 840 | split hidden independent work; a parent checkbox is real | absorbed into G38 (task structure) |
| planning 841 | lifecycle work stays with its workflows; no hierarchy, fixed size, count or subtasks required | carried (lifecycle, G38) and absorbed (no fixed size or count) |
| planning 842 | the Evidence and Acceptance Plan's stable numbered headings | not carried as such: the section dissolves (M4); each task names its proof (G38, R267c), the done items are the intent's (G17) |
| planning 845 | specs and tasks support the claims without a second tracker; no `acceptance.md`; planned evidence is not an observed result; execution creates the evidence record | carried: G38 (each done item of the intent is named by a task's proof, nothing copied), G19 ("planned proof is not an observed result"), G39 (the evidence entries are execution's) |
| planning 881 | independently provable work stays as separate tasks, each naming its responsibility and pointing to its settled realization and proof | absorbed into G38 with planning rows 544 and 560a; the external framing is M7 |
| planning 887 | the documentation plan placed in the design | not carried as such: the section dissolves (M4); the drafts entry and the tasks (G38 Cut) |
| planning 888a | every documentation action that is not none, with its proof, becomes a task; minimum owner acceptance for a documentation claim not establishable statically | carried: G38 ("Every documentation action that is not none, with its proof, is a task"; an item marked for the owner's observation) and G19 ("Size the owner's observations") |
| planning 890 | where the complete explanation will live, what consumers retain, the relationship effects, navigation, followability, audience separation, structural proof | carried: G38 (R326–R328, the material documentation result in the tasks) |
| planning 926 | result-named groups, small checkable tasks, no fixed size, groups not gates | absorbed into G38 (task structure; the same text as planning rows 543, 544) |
| planning 927 | thin working path early; slow checks once their parts are ready unless an early check could change the design or expose a safety or permission problem; no prescribed incidental methods | absorbed into G38 (task order; what execution chooses) |
| planning 931 | environment-readiness work inside the envelope before the first dependent task | absorbed into G38 (environment readiness) |
| planning 933 | behaviour claims with live check, mechanical proof or owner waiver, runs in the envelope, "no behaviour change expected" | absorbed into G5 with planning row 49 |
| frame 825 | the capability path | carried: G38 (as planning row 325) |
| frame 878 | do the discovery now; no generic "explore the codebase" or "make a plan" task; follow-up investigation specific to one question | absorbed into G5 |
| frame 997 | one spec file per capability the proposal lists, expected paths resolved against the change root | carried: G38 ("one delta per capability the proposal lists") and G32 (the command resolves and compares the paths) |
| frame 1092 | as frame 878 | absorbed into G5 |
| frame 1409a | revise the existing artifacts and keep them coherent | carried: G1 (revise in place) and G5 (the re-entry paragraph) |
| frame 1440 | "make this coherent" is a coherence review: contradictions, gaps, duplication | carried: G6 ("no contradiction, gap or duplication") |
| frame 1442 | read the touched artifact and the change's other artifacts | carried: G3 |
| frame 1443b | check every other artifact against the edit in any direction; build order is a reading order | carried: G7 |
| frame 1444 | note everything inconsistent, missing or contradictory | carried: G5 (the re-entry paragraph) |
| frame 1452 | an already coherent plan gets no revision | carried: G5 ("a plan that is already coherent needs no revision") |
| frame 1899 | fail closed on the mandatory plan obligations; explicit inapplicability allowed | carried: the two sections dissolve (M4); their survivors are each task's proof and each done item's proof, verified by G6 and G33, and the not-applicable result with its reason in G19 |
| frame 1909 | one shared readiness result | carried: G33 (`plan-readiness`, frame G44) |
| frame 2029 | an absent object or empty obligation set is never assessed; incomplete planning returns for correction | absorbed into G5 |
| frame 2081 | every task carries decision-bearing detail or an exact locator, boundaries and proof; a fresh agent continues from the repository | carried: G38 (R15f) and G6; the advisory framing is M7 |
| frame 2130 | readiness predicts nothing runtime-dependent; status and validation are inputs, not substitutes | absorbed into G5 (the no-prediction limit, with planning row 534); the inputs clause is G33 |
| frame 2131 | the shared rule runs before the writer's commit and again in the review | carried: G33 and G8 (the route command) |
| frame 2132 | readiness starts from the plan's material behaviour; each affected owner has a delta or an evidence-backed unchanged conclusion; an inventory of listed deltas proves nothing | carried: G5 (the reconciliation in both directions, "a marker alone is not proof"); the frame ledger names `meaning-still-holds`, this draft keeps the duty in the writing step; re-pointing the frame row is the frame's (for-owner Q4) |

Result: 60 rows read; 22 absorbed in whole or in part (planning 49, 534, 543, 544, 545, 546a, 556, 558a, 560a, 803, 840, 841, 881, 882, 926, 927, 931, 933; frame 878, 1092, 2029, 2130), 34 already carried and now cited by the carrying group, 3 not carried as such (planning 536, 842, 887: the sections that dissolve under M4), and planning row 810b left with planning G77. The audit's six missing duties and two light ones are all in G5 or G38 above.

## Awaiting the owner

No `conflict:` row. The questions raised in this sitting (for-owner Q1–Q3) change no classification.

## Departures recorded in this pass

| Group | Rows | Departure | Reason |
|---|---|---|---|
| G4, G38 | R321, R421 | Drafted documents are an entry of the change artifact (`change › drafts`), not a draft preserved in a planning or review record or support | M7 and M4: the draft is protected content with the specs' lifecycle; support material is advisory (D1) |
| G4 | R87, R304–R333 | The documentation decision and the drafting are one act step | One action, no owner stop between them (D3) |

Retired by remediation C (owner decisions of 2026-10-27): G2's departure (the fresh planner in Notes rather than a Context contingency; now a contingency on `change.propose` and `idea.intent`, with "absent: same" for the owner to confirm) and G5's D2 (the no-delta classification on the fidelity line; now the design's, approved with the meaning).

## Counts

Pass 3: 351 rows grouped in 43 groups: 84 `change.write` rows (G1–G9: purpose 1, context 2, read 2, documentation 18, writing 36, fidelity 4, meaning 4, route 13, records 4), 63 held rows (G10–G17: `change.execute` 24, `change.propose` 1, proposal front matter 1, `idea.propose-sequence` 1, `review.delivery` 1, `review.dispose` 18, `review.planning` 16, intent entry 1), 140 rule rows (G18–G31), 64 command, fact, information and preamble rows (G32–G43: commands 23, fact 1, information 11, preamble 29). Rows of the planning and frame ledgers are cited without the `R` prefix so the checker does not read them as this ledger's. Remediation A (2026-10-27) added Part E: the 60 held rows of planning G29 and G33 and the frame's G2 are each named carried, absorbed (into G5 or G38) or not carried, and the carrying groups cite them; the change ledger's row count is unchanged. Verified by `node bin/check-mapping.mjs change` (no "no distillation group lists it" warning) and by a set comparison of the grouped row ids against the ledger (every grouped row once, no duplicates).
