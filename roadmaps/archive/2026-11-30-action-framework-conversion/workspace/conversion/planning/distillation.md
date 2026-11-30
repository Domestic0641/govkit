# Distillation: planning

Pass 3 (distiller, Claude Fable 5.1, 2026-10-25), under brief §8. Every ledger row whose destination is an action, rule, fact, information, command, profile or preamble element is in exactly one group below. Each group names its destination, the surviving statement the draft will carry, the rows absorbed, what was cut and why, and any departure from the kit (`departure:`). Rows classified to actions of other workflows (change.write, change.execute, change.complete, the review actions) are grouped under "held for <workflow>" with no surviving statement: the later workflow's pass 3 distils them from the same rows. The three conflicts C1–C3 were decided by the owner before this pass and their rows re-targeted, so no row awaits the owner (see "Awaiting the owner" at the end).

Vocabulary: the surviving statements use the framework's names only. A roadmap is an idea with a sequence entry; an improvement is an idea whose intent is written at `idea.intent` and that no change names yet ("parked" until the owner removed the parked state on 2026-10-27); the plan is written by `change.write`; the meaning is the change's proposal and design, written by `change.propose` after the owner's approval. The kit's workflow names appear only in the ledger. The framework's mechanically generated step labels were renamed in pass 4b with one ledger-wide replace: `research-needed`, `plan-questions`, `conduct-where`, `assess`, `what-is-established`.

Dedup rules applied (§8): one place per duty; two actions make a rule, one action makes step text; enforced is not stated; conditions survive, prose does not; specs inform wording and are not copied; every statement says who observes, judges, does or asks.

## Part A. Planning actions

### idea.intent

#### G1 · `action:idea.intent/purpose`

**Surviving statement.** Explore and define with the owner, in conversation, their concrete practical objective: the problem or opportunity, the owner-visible outcome and who it is for, the numbered definition of done and the measures of success. Approve it, write it as the intent entry, and send it to research or park it. The same action takes in a defect, a documentation or usability finding, an enhancement or a capability idea, with whatever evidence arrived with it, and leaves it approved and recorded with no change created, no implementation authorized and no external effect.

**Rows.** R1024, R1143, R1150.

**Cut.** "Privacy-bounded" (rule `records.privacy`, applies always); "thinking partner" (rule `planning.explore-stance`); when the action is entered (routing layer, M8); "proposal-development route" and "investigate, research, recommend" as a one-action description (M2: research and recommendation are `idea.research` and `change.propose`).

#### G2 · `action:idea.intent/context`

**Surviving statement.** Context: same. The quality pass before approval (`develop-objective` (Review)) runs in this session: dispatch no reviewer or subagent, ask no other session to review the objective, and never describe the result as independent assurance; isolation never depends on the idea's size, novelty or rigor. Investigation in the Explore stance is input to the objective, not a review.

**Rows.** R207, R208, R209, R210, R211, R1068, R1069.

**Cut.** "Review creates no lifecycle scope" (G3); the kit's name for the stance (M12).

#### G3 · `action:idea.intent/notes`

**Surviving statement.** `develop-objective` (Review) is a step, not a review: it creates no phase, no separate artifact, no scope and no authority. Reasoning from it worth keeping goes into the intent entry once approved.

**Rows.** R212.

**Cut.** Nothing.

#### G4 · `action:idea.intent/step:read-context` (with `/ref`)

**Surviving statement.** Before asking the owner anything, read what exists: the project's active changes with their names and task status and the list of its specs (fact `project.inventory`, observed by the `project-context` helper and pasted by the command); the project's own context and conventions (fact `project.context`); the idea's own intent, research and ledger when it is resumed or corrected; and, when a spec or an existing change bears on the objective, its full text with scenarios (fact `project.spec-text`, through the `openspec-show` helper). Gather only read-only input relevant to the objective.

**Rows.** R168a, R9b, R294, R296, R297, R298, R299a.

**Cut.** The CLI invocations (`left-to:openspec`); overlap, roadmap trace and which active target a request concerns (routing layer, M8); "the authorized outcome" and "existing first-plan artifacts" (the intent, sequence and research arrive by route). Also feeds, for pass 4a: `fact:project.inventory`, `command:project-context`, `command:openspec-show`, whose definitions are in `catalogue-additions.md`.

#### G5 · `action:idea.intent/step:develop-objective`

**Surviving statement.** Develop the objective with the owner in ordinary conversation, at a depth proportional to the idea's uncertainty and consequence: the actual problem or opportunity; the owner-visible outcome and the audience it serves; boundaries and non-goals; constraints and assumptions; the consequential choices still unresolved; and the numbered definition of done and the measures of success, each one observable claim that says who observes it. For an idea the owner will park, settle the objective, the evidence and its limits, the likely value, the boundaries and the open points; alternatives and a recommendation are developed at `change.propose` when the idea is pursued.

**Rows.** R40, R167, R195, R196, R1026.

**Cut.** The packet file and template (M2, M4); ownership and roadmap relationship (routing layer, M8); "develop ideas and alternatives, and propose a solution" at capture (M2: `change.propose`); investigation depth (rule `research.sources-and-depth`).

**Departure.** `departure:` the kit develops a recommendation, alternatives and likely value for every improvement before capture; here a parked idea carries no recommendation until it is pursued (R196, partial drop recorded in `for-owner.md`). Reason: M2 makes recommendation the work of `change.propose`, after research.

#### G6 · `action:idea.intent/step:review-objective`

**Surviving statement.** Before asking for approval, make a distinct, proportional quality pass on the developed objective in this context, with the same assessment the reviews use (rule `review.rigor`) and the minimum-sufficiency comparison (rule `planning.minimum-sufficiency`): evidence and assumptions, the recommendation's value where one exists, alternatives and costs, sensitive content, boundaries, unresolved points, and how the entry will read to its owner. Correct a supported defect only when the correction stays within the intended result, its boundaries and the owner's authority, then recheck the claims it affects. Do not expand the objective to pursue a nonblocking opportunity. Reconcile every material finding, or carry it to the owner, before the objective is presented for approval.

**Rows.** R199, R201, R202, R204, R1030, R1034, R1044, R1066, R1219 (owner 2026-10-27: overlap checked at two layers, the objective here from every idea's summary and the accepted specs, the solution at `change.propose › review-solution`).

**Cut.** Related packets, related proposals and roadmap fit (routing layer, M8); intended files and packet material (M1: the entry is shown in prose); "the shared review standard remains the single owner" (ownership prose; the step cites the rules); "no isolated reviewer" (G2).

#### G7 · `action:idea.intent/step:review-objective`

**Surviving statement.** Stop: only if a finding changes what would be presented for approval (the intended result, its boundaries or its effects), leaves more than one consequential option open, or cannot be resolved from the available authority and evidence. Ask: answer the open question. Any other finding is carried into the approval stop (M9).

**Rows.** R205, R1067.

**Cut.** "Paths, files" (M1, M4); "not expand for a nonblocking opportunity" (G6).

#### G8 · `action:idea.intent/step:approve-and-pursue-now` (with `/ask`)

**Surviving statement.** When the objective has crystallized, summarize it as the intent entry would record it: the problem; the outcome and who it is for; boundaries; the evidence, its limitations and what it does not show; likely value; the numbered done items and measures of success; the open questions and which are deferred; and that approval creates no change and authorizes no implementation or external effect. Show the entry in prose, adapted to the owner and the idea; never reproduce complete files to obtain approval. Ask for approval (and, until 2026-10-27, whether to pursue now or park); recommend one.

**Rows.** R376, R382, R197, R215, R1046.

**Owner 2026-10-27.** No parked state: the options are approve and pursue now, revise, route elsewhere; approval sends the idea to research and the owner returns to it when they choose.

**Cut.** Ownership, classification, packet path, intended files, create-or-enhance result and local effects (M1, M2, M8, dropped rows R706/R1039/R1042 in `for-owner.md`); "advisory status" (rule `owner.authority`); the next-steps text of the stance (the pursue-now-or-park ask is the next step).

#### G9 · `action:idea.intent/step:approve-and-pursue-now/stop`

**Surviving statement.** Stop: always, before the intent is written. Approval is the owner's explicit yes to the entry as presented, in their own message; it covers only that entry, and a materially different entry needs a new approval. Answers to discovery or design questions, interest, deferral or agreement to revisit are not approval. "Revise" returns to `develop-objective`. The approve steps of `idea.propose-sequence` and `change.propose` follow the same pattern (M1, M12).

**Rows.** R220, R392a, R505b, R1048, R1156.

**Cut.** "Name the artifacts or files you would change" (M1: the entry is shown, not files); "author only the agreed packet … verify the written packet … report the written paths" (G10; the paths are the route's one commit, M4).

#### G10 · `action:idea.intent/step:write-intent`

**Surviving statement.** Write the intent entry exactly as approved; its Open questions name what research should settle and which the owner deferred. Then compare the written entry with what the owner approved: content, boundaries and effects. A material difference stops everything that would follow; repair only where the existing approval already covers that exact safe correction, otherwise obtain a new decision from the owner, then compare again. Report what was written and any residual difference. No review covers the intent, so this step carries the fidelity check that the reviews carry for the sequence, proposal and design (owner 2026-10-25).

**Rows.** R230, R231, R232, R233, R234, R771, R1049, R1070.

**Cut.** "Paths, files, residual local state" (the route's one commit, M4); "remote effects, integration and publication routing" (planning publishes nothing, M10, M16); "a mismatch authorizes no broader repair" (restated as "only the exact safe correction").

#### G11 · `action:idea.intent/step:record-evidence`

**Surviving statement.** Preserve evidence and its limitations that arrived with the idea in the research artifact as a supplied report entry, never in the conversation alone: what was observed, where and when, its provenance, what it shows and what it does not, observed kept apart from inferred, sanitized (rule `records.privacy`). It needs no approval and is committed with the intent by either route.

**Rows.** R179, R727.

**Cut.** The packet files (M2, M4).

#### G12 · `action:idea.intent/route:park` (superseded 2026-10-27)

**Surviving statement.** Was: Park ends the action and commits the written intent and any supplied report with a parked disposition entry; a parked idea stays parked until the owner resumes it through the routing layer. **Owner 2026-10-27:** no parked state and no resumption. The park route is gone; the pursue now route commits the written intent and any supplied report; an idea with an intent and no change naming it is not started on, however far its planning got; planning never adopts or promotes it, and the owner returns to it when they choose, through the routing layer, every action re-reading the idea's records on entry. The rows go `superseded:M2` (`prop:` in the Note); the group is kept as the record of the drop.

**Rows.** R245, R375 (now `superseded:M2`).

**Cut.** Nothing.

### idea.research

#### G13 · `action:idea.research/purpose`

**Surviving statement.** One decision path, which this action and `research.execute` follow in order: frame the question and choose proportional research; develop only credible alternatives; validate each material claim against its source, its applicability and local evidence; keep exploratory and confirmatory meaning apart; stop when the decision is resolved, or move a worthwhile experiment into readiness; keep only the reasoning and evidence the idea's records need.

**Rows.** R1168.

**Cut.** Nothing; this is the order in which the research and evidence rules are cited.

#### G14 · `action:idea.research/step:research-needed`

**Surviving statement.** A spike or investigation the conversation suggests is a research question for the plan, with its budget and stop condition; a proposed experiment first passes the experiment gate (rule `evidence.experiments`).

**Rows.** R289.

**Cut.** Nothing.

#### G15 · `action:idea.research/step:plan-questions`

**Surviving statement.** For each question, first fix the decision it serves, its scope, the authority and evidence permitted, and which record will own the result; then choose the smallest course that resolves it (rule `research.sources-and-depth`).

**Rows.** R474a.

**Cut.** "The governing lifecycle workflow" (say who: the planner at this step).

### research.execute

#### G16 · `action:research.execute/step:what-is-established`

**Surviving statement.** When validating a claim would need access, people, data, systems, collection or effects outside the worker's permission, stop at the external basis that can be established, report the question as blocked (what was tried, what is needed) with the local limitation unresolved, and never obtain the permission yourself (rule `owner.authority`).

**Rows.** R421b.

**Cut.** Nothing.

### idea.propose-sequence

#### G17 · `action:idea.propose-sequence/purpose`

**Surviving statement.** Decide, from the approved objective and the research, whether the work is one change or a sequence of changes. For a sequence, develop with the owner the evidence-led sequence that reaches one tangible multi-change objective, have it approved, and write it as the sequence entry, which the action's `review-sequence` step then reviews. Nothing here starts implementation.

**Rows.** R935, R1142.

**Cut.** "Maintain" (a governed update re-enters this action; framework Notes); the review half (review.sequence and its dispose).

#### G18 · `action:idea.propose-sequence/step:single-change-or-sequence`

**Surviving statement.** An objective that needs several sequenced changes becomes a sequence here, before any solution is proposed. The single-change choice is not revisited at `change.propose` except through its "several after all" route.

**Rows.** R68g.

**Cut.** Nothing.

#### G19 · `action:idea.propose-sequence/step:what-sequence` (with `/ref`)

**Surviving statement.** Verify the sequence against one owner-visible functional outcome and its audience: each item's result, the order and the real dependencies, the strategic boundaries, the important architecture, each item's primary real-use proof, the current evidence and the work already active. Keep from the research the source-shaped alternatives, the material external influence with its external-versus-local limits, and the narrowing rationale. Keep each item short: enough to understand what it will do, never its proposal, requirements, design or tasks. The sequence entry is the only canonical sequence; a brief or diagram elsewhere is a snapshot. Facts: the project's context (`project.context`); the intent and research arrive by route.

**Rows.** R103b, R129a, R152, R601a, R659, R971, R85.

**Cut.** Verifying links, diagrams and limitations (the sequence template); strategy/support ownership (M2: no support surfaces); overlap and history (routing layer, M8); the minimum-sufficiency pointer (the step cites the rule).

#### G20 · `action:idea.propose-sequence/step:approve-sequence/ask`

**Surviving statement.** Present the sequence so the objective, the sequencing rationale, the dependencies, the boundaries and each next usable state are easy to understand, with the simpler sequence considered and why this one is recommended.

**Rows.** R133b, R522b.

**Cut.** Nothing.

#### G21 · `action:idea.propose-sequence/route:sequence-written`

**Surviving statement.** Every write of the sequence entry rests on the owner's approval at `approve-sequence`, and the written entry is reviewed by the action's `review-sequence` step before the sequence is treated as stable.

**Rows.** R112b, R136.

**Cut.** "Support-surface mutation" (M2); "exact scope packet" (the route passes the intent and research; the frozen tree is the route's commit, M4).

#### G91 · `action:idea.propose-sequence/step:review-sequence` (moved from Part B G34 by A2, 2026-11)

**Surviving statement.** The review step on the written sequence Refs `review.rigor`, `planning.explore-stance`, `planning.protected-meaning` and `docs.one-owner`, and its text adds: the entry is readable to the owner, and material that another record owns is linked, not copied. Covered without new text: read-only inspection with findings that carry claim, evidence, remedy and surface (the review step type; `review.rigor`); the probe returns only evidence, options, uncertainty and limitations (`review.rigor`, the review entry's line shape); noncanonical snapshots excluded (the Against field names only canonical records); the configuration record (the review entry template's Isolation section; a self-check says none); every changed surface inspected (`review.rigor`); the actual artifact read, not the conversation (preamble `context-rules`; Of and Against); style preference and necessary terminology are not findings (`review.rigor`). At Deep or Adversarial rigor the review applies the Explore stance read-only (`planning.explore-stance`, "In a review"), whose probe now names hidden coupling and reversibility (R483).

**Rows.** R140c, R143, R144, R480, R483, R484, R953, R975, R1001.

**Cut.** R480's "frozen packet, not the authoring conversation": dropped for the self-check, which runs in the producing action's session (owner 2026-10-26); it holds for the gate reviews (`review.isolation`, `reviewer-dispatch`). R144/R953/R1001's roadmap.md-versus-support question (M2: the sequence is one entry of the idea artifact). "Stage 1" and "Stage 2" as phases (M14).

### change.propose

#### G22 · `action:change.propose/step:what-solution` (with `/ref`)

**Surviving statement.** Develop the solution in conversation, distinguishing direct evidence, assumptions, recommendations, uncertainty and the decisions only the owner can make. Before deciding what is already covered or what should change, read each relevant spec in full with its scenarios, and the artifacts of any existing change the solution touches (fact `project.spec-text`, selective, through `openspec-show`); the inventory is only an overview.

**Rows.** R43a, R300, R317.

**Cut.** The CLI commands (`left-to:openspec`).

#### G23 · `action:change.propose/step:single-change-or-sequence`

**Surviving statement.** If developing the solution shows that the objective needs several sequenced changes, route to `idea.propose-sequence` ("several after all") instead of proposing one change.

**Rows.** R579b.

**Cut.** Nothing.

#### G24 · `action:change.propose/step:approve-meaning/ask`

**Surviving statement.** Present the solution as the proposal and design will record it, in prose and shaped around what the owner must decide: the practical recommendation and why it is proposed; concrete before-and-after meaning for each intended change; the problem, the explored direction and the important design decisions with the alternatives rejected; the proposed outcome and how each done item in the intent will be reached; the boundaries and non-goals that change and those that stay; the governing sequence item or the standalone objective; the affected artifacts and the direct dependency, risk, evidence and acceptance consequences; and the effect envelope, which is protected meaning: every effect delivery may need beyond editing, building, testing and recording inside the approved paths, per host or environment, with production, destructive, private-data and permission-changing effects named one by one for the owner's explicit approval (its fields are in G77). State what approval does: the change folder is created and the proposal and design written, review follows, and execution is approved separately once the plan passes. Ask approval of the proposal and design as they would be written and of the target name, and in the same stop start now or park (until 2026-10-27; since then there is no park, and approval writes the proposal and design); recommend one.

**Rows.** R45c, R511, R512, R513, R514, R515, R516, R517, R522c, R557a, R813, R928b, R930b, R518.

**Cut.** "The proposed lifecycle sequence" and "whether execution starts automatically after review" (fixed by the routes; execution is a separate stop at `review.plan.dispose`, owner 2026-10-25, C1); "exact planning effects" (the route's writes, M4); the preview-contract name (rule `planning.protected-meaning` states the explanation duties once).

#### G25 · `action:change.propose/step:approve-meaning/stop`

**Surviving statement.** Stop: always. The owner confirms exactly or revises; "revise" returns to `what-solution`.

**Rows.** R524a.

**Cut.** Nothing.

#### G26 · `action:change.propose/route:meaning-written`

**Surviving statement.** The route writes the change ledger's origin entry: the idea and, for a sequence item, the item at the sequence commit it was read at, with the decisions, the genuine constraints and dependencies and the predecessor evidence the change inherits, and the sequence's actual review state as recorded. A written sequence alone supplies no approval and proves no prerequisite met.

**Rows.** R35b, R68d, R824a.

**Cut.** "The verified published default planning view" (publication is M10/M16; the sequence entry at its commit is what is read). The route writes nothing to the sequence entry: the origin entry is what makes a sequence item underway (owner 2026-10-25, after the 5a audit; R1203, G88).

#### G92 · `action:change.propose/step:review-solution` (adds to G87; R601c moved from Part B G36 by A2)

**Surviving statement.** `review-solution` Refs `planning.minimum-sufficiency` and `planning.explore-stance` in addition to `review.rigor`, and its text adds "and no work absorbed from a later sequence item". The rule carries the other rejections: a bare minimality claim ("a bare claim that the comparison ran or that the result is minimal does not count"), an incomplete or obviously oversized baseline (BASELINE), and retained complexity without a concrete current reason (RECONCILE).

**Rows.** R601c.

**Cut.** "Plan Review" as the reviewer: the plan comparison is `review.planning`'s (R601d); the outcome comparison is challenged here, before approval.

#### G93 · `action:change.propose/step:review-meaning` (decision row, A2)

**Surviving statement.** The post-write fidelity check on the proposal and design, as drafted; the step text is R1221's.

**Rows.** R1221.

**Cut.** Nothing.

## Part B. Held for other workflows

No surviving statement. The named workflow's pass 3 distils these rows; pass 4b of this workflow drafts nothing from them. Groups whose rows now point at planning's own elements were moved to Part A (G91, G92; A2).

### Held for change (`change.write`, `change.execute`)

#### G27 · `action:change.write/purpose`
**Rows.** R797, R799a, R1141.

#### G29 · `action:change.write/step:write-plan`
**Rows.** R18b, R49, R68a, R68p, R69a, R325, R326, R534, R540, R541, R560a, R801, R810b, R817, R830, R833, R836, R882, R883, R901. (Spec-impact classification and `skip_specs`, delta reconciliation both ways, the fresh-agent test on tasks, the documentation decision with its proposed label `plan-documentation`, behaviour claims for agent-instruction changes, internal correction of readiness failures. R68l moved to G77, 2026-10-27: the classification is the design's, owner AU5.)

#### G30 · `action:change.execute/notes`
**Rows.** R558b.

#### G31 · `command:change.write`
**Rows.** R9a, R47, R60b, R61a, R61c, R62a, R75, R800, R1220 (supersedes R75; the checkpoint whitespace check, 2026-11-02 checkpoint move). (Declared in `catalogue-additions.md` as far as planning sources describe it; the change workflow refines it. Branch and worktree now come at execution, M10 as amended.)

#### G32 · `command:plan-readiness`
**Rows.** R532, R533, R538a, R539, R561b, R821, R832. (Declared in `catalogue-additions.md`; run by `change.write`'s route command and `review.planning`'s action command. The label and section checks named in these rows refer to sections that no longer exist, owner 2026-10-25; the additions entry already states the replacement checks.)

#### G33 · `information:change` › specs and tasks (written by `change.write`)
**Rows.** R19, R536, R543, R544, R545, R546a, R556, R558a, R803, R840, R841, R842, R845, R881, R887, R888a, R890, R926, R927, R931, R933. (Task structure and ordering, each task's proof, documentation drafts and the tasks that apply them, the no-spec rationale, environment-readiness tasks, no second tracker. R831 moved to G77, 2026-10-27: the no-spec rationale is the design's, owner AU5. The Evidence and Acceptance Plan and Documentation Plan sections these rows name dissolve, owner 2026-10-25, M4.)

### Held for review

#### G28 · `action:review.planning/route:plan-passed`
**Rows.** R68c, R72, R78b, R804, R834, R837, R851. (Automatic handoff of the complete plan to `review.planning`; the plan writer decides neither stability nor execution; later edits re-enter the writing action as open items through `review.dispose`, M14.)

#### G34 · `rule:review.isolation` and `profile:reviewer` (the kit's sequence-review context rows; drafted by the frame workflow)
**Rows.** `rule:review.isolation`: R139, R140b, R943, R944, R970, R973, R983, R986. `profile:reviewer`: R141. (Where the kit's roadmap review ran and when it isolated. The sequence self-check is never isolated, owner 2026-10-26; the conditions are dropped by that decision and recorded in the rule's Kit source. The nine review-sequence rows moved to Part A G91, A2.)

#### G35 · `action:review.dispose/step:verify-each-finding`
**Rows.** R146d.

#### G36 · (empty since A2: R601c moved to Part A G92)
**Rows.** none.

#### G37 · review.planning: steps plan-faithful, envelope-and-sequence, execute-now-or-hold; route plan-passed; `rule:review.isolation` (R847)
**Rows.** `rule:review.isolation`: R847. `step:plan-faithful`: R530b, R538b. `step:envelope-and-sequence`: R601d. `route:plan-passed`: R802a, R835. `step:execute-now-or-hold`: R45f, R525b, R802b. (Execution is approved once here, within the approved effect envelope; hold is the kit's plan-only; C1 decided.)

#### G38 · review.delivery/step:review-delivery (R602b, R697); change.complete/step:owner-acceptance (R1017)
**Rows.** `action:review.delivery/step:review-delivery`: R602b, R697. `action:change.complete/step:owner-acceptance`: R1017. (The kit's list of material sequence consequences becomes the delivery review's sequence check; realization is the owner's disposition at the last item; C2 decided.)

### Held for complete

#### G39 · change.complete/step:owner-acceptance (R565b); `rule:roadmap.relationship` (R690b)
**Rows.** `rule:roadmap.relationship`: R690b. `action:change.complete/step:owner-acceptance`: R565b. (Completion writes only the origin item's delivered status; it conveys the review's finding and reassesses nothing.)

## Part C. Rules

A rule's surviving statement is the catalogue Statement the draft will carry (framework `Status: draft` wording replaced where the rows say more). Where a rule's rows all come from the context of another workflow's action, the group says so; the rule is still a planning-workflow catalogue item because its id is cited here.

#### G40 · `rule:planning.explore-stance` (Applies: pasted)

**Surviving statement.** Use this stance for a new or materially ambiguous objective, sequence or solution, and whenever conversational investigation would materially improve the meaning; a narrow, directly supported correction need not. Be a thinking partner, not an interviewer: ask the questions that emerge, saying briefly why each matters and which decision it unlocks, grouped as `owner.requests` says. Follow no script, no fixed question format, no required sequence and no mandatory output; think deeply, follow the conversation and a valuable tangent, and do not rush. Open several directions and let the owner follow what resonates. Follow dependencies: settle the next blocking decision before its dependent details, revisit downstream assumptions when an earlier answer changes, and skip branches that do not matter to this goal. Ground the conversation in the actual project: inspect the artifacts, source, tests, docs and configuration before asking a factual question, never ask the owner to repeat what can be verified, reference existing specs and changes naturally, and state the limitation when evidence is missing, conflicting or inaccessible, asking only for the clarification needed to proceed. Do not fake understanding; dig deeper. Challenge assumptions, the owner's and your own; reframe the problem; find analogies; identify what could go wrong and the gaps in understanding; use plain ASCII diagrams wherever they clarify. Keep the record in the conversation until an approval writes it, separating confirmed decisions from proposed defaults and open questions. Stop asking when the owner has enough clarity; let them pause, pivot or defer (the records stay where they are and the owner returns when they choose; until 2026-10-27, parking was the route for that) and do not exhaust every branch or force a proposal. Do not invent intent, priorities or external constraints: ask when only the owner can answer. The stance changes nothing and authorizes nothing; the action's approval step does.

**Rows.** R41, R109b, R130a, R178, R249, R250, R251, R252, R253, R254, R257, R258a, R258c, R259, R260, R261b, R262a, R263, R268, R270, R271, R272, R273, R284, R287, R288, R292, R306, R308, R321, R334, R335, R336, R337, R338, R339, R384, R389, R390, R391, R394, R396, R478b, R937, R1152, R1158, R1170.

**Cut.** The kit's composition mechanics ("load and follow the installed skill through the composition", "return proposed meaning to the workflow") (M12: the stance is a rule the steps cite); "you have full context of the OpenSpec system"; "no pressure to formalize" where the pathway does end in an entry or a park (restated as "let them pause … parking is the route"); R260's "one focused question at a time … batch only if the user asks" (owner 2026-10-25, after the 5a audit: the owner's wording of `owner.requests` governs discovery questions and decisions alike, M9).

**Departure.** None. The former D2 (the stance's one-at-a-time and `owner.requests`' batching stated as different scopes) is closed by the owner's wording of `owner.requests` (2026-10-25, after the 5a audit; A1 in `for-owner.md` withdrawn).

#### G41 · `rule:planning.minimum-sufficiency`

**Surviving statement.** At each planning decision choose the simplest complete result in four moves. OBJECTIVE: the underlying need, the governing sequence item or standalone objective, the current boundary, and the first useful complete outcome, with how to show it works and what counts as done; settle these from what is already known and ask only questions that would change the result. BASELINE: the smallest credible complete outcome that advances the objective, and the smallest credible complete plan that delivers it safely and truthfully; an incomplete partial control is not a lower bound, and neither is an obviously oversized service, database, framework, registry or platform. CHALLENGE: compare the candidate with both baselines across every material difference in behavior, architecture, state, specifications, documentation, infrastructure, compatibility, recovery, migration, environment coverage, operating burden and proof, preserving correctness, security, permission, safe delivery, cleanup and truthful evidence. RECONCILE: classify each material addition as necessary now, owned elsewhere, optional and deferred, or a separate consequential outcome that needs its own owner decision; remove or route unsupported work; for retained complexity name the current requirement, safeguard, delivery need, compatibility, migration, recovery, documentation or proof obligation that makes the smaller route incomplete. Apply it proportionately (a narrow correction needs a brief comparison of its few material differences; a consequential plan enough detail to make its lower bound credible) and where each decision is made: to the objective and its outcome at `idea.intent` and `change.propose`; to the sequence at `idea.propose-sequence`, keeping only the smallest sequence of independently valuable, dependency-closed, safely deliverable outcomes that reaches the next usable state; to the plan at `change.write`; and at `change.execute` to each material implementation addition, choosing the smallest implementation that completely satisfies the approved requirements, tasks, safeguards, documentation and proof, recording why plan-required complexity is necessary and sending a plan-changing result to review. Before each approval show the credible baseline or baselines, the material differences, the work removed or routed, and the concrete reason for each retained complexity; omit categories with no material result, but a bare claim that the comparison ran or that the result is minimal does not count. Repeat the affected comparison whenever feedback, evidence or correction materially expands the outcome, plan, proof, risk, compatibility, infrastructure, state, recovery, environment coverage, operating burden, sequence allocation or lasting maintenance. Require no fixed number of alternatives and no checklist artifact. Minimum sufficiency is not minimum files, tasks, tests, components or words: a smaller candidate that weakens required behavior, safety, delivery, documentation or truthful proof is not sufficient. Keep all work needed for complete and safe delivery, documentation and truthful proof, and exclude optional generality, infrastructure, compatibility, migration breadth and future extensibility that no current requirement or evidence-backed near-term consumer needs. When accepted requirements already define the intended behavior, treat a violating implementation as restoration and remove unsupported specification or documentation effects without waiting for the owner to ask for simplicity.

**Rows.** R43b, R43c, R43g, R129b, R129d, R206, R519a, R592, R593, R594, R595, R596, R597, R598a, R601b, R602a, R650, R818, R858, R859, R891, R892, R893, R894, R947, R954, R987, R1062, R1063.

**Cut.** Restatements per kit workflow (the same procedure said once, with where it applies); "a candidate item's existence is no evidence of independent value" (rule `roadmap.sequencing`); "asking only questions that change the plan" is also `owner.requests` and stays here as part of OBJECTIVE.

#### G42 · `rule:planning.outcome-fidelity` · preserve the confirmed outcome

**Surviving statement.** Every change has a result the owner confirmed. During planning identify every requirement and prerequisite that result needs and include all authorized work in the plan. During execution, work the plan requires stays unfinished until it is done; finishing a task or a part proves nothing about the result. Before acceptance or completion, explain what each important partial, negative, stopped, inconclusive or not-applicable result means for the confirmed outcome, proportionately (one clear sentence for a small change, never a new artifact or fixed fields); a change that does not achieve its outcome stays unfinished unless the owner grants an exact completion override, and recording a discovery, stopping, or obtaining a waiver does not prove the outcome (a waiver records what remains unresolved, its risk and its limitation). Only the owner refines the confirmed outcome, through the planning correction route; requirements, safeguards or implementation convenience never change it silently. Pause before turning an unexpected real-use problem into a user task or proof of completion: when the real workflow exposes a missing requirement, a new manual input asks for what the system could observe, calculate or restore, a workaround the change was meant to remove returns, a safeguard shifts reproducible work to the user, or acceptance could pass without the important interaction, the design may not preserve the outcome; if that evidence could change the outcome or the plan, send it through review.

**Rows.** R68f, R564, R565a, R565c, R567, R579a, R580a, R581, R583, R584, R585, R586, R587, R588, R589a, R603, R853a.

**Cut.** The pointer paragraphs between standards; "completion override … through the blocker-decision procedure" (held, G39).

#### G43 · `rule:planning.outcome-fidelity` · supporting work and proof stay tied to the objective

**Surviving statement.** Supporting work (prerequisites, split changes, optional reports or helpers, proof work) serves the objective that made it necessary. Wherever it is planned or reviewed, preserve that objective, why the work was discovered, the relevant requirements and its stopping conditions; moving it into another file, component, sequence item or change does not make it a separate outcome, and a separate module, file or change confers no independent value. It may still need its own sequence item or change when combining it with the rest would create a material problem of authority, safety, permission, rollback, recovery, coherent delivery, risk or proof; the separate piece must deliver one coherent, safe result that can be implemented, reviewed and proved honestly, its proposal records the original objective and the discovery reason, and its design explains why separate delivery is needed and which requirements of the original objective still constrain it. Making supporting work its own outcome is a different decision: it needs useful value now (current users, immediate risk reduction) and the owner's explicit approval; separate scheduling, technical usefulness or possible later reuse is not enough. Proof apparatus, fixtures, validators, scorers, recovery, proof venues and evidence-only helpers inherit the decision's objective, value, effort boundary, next usable state and stopping conditions; promoting them into a durable capability needs the owner's authority and evidence of present independent value, and a persistent service, privileged helper, new configuration or credential surface, build pipeline, backup or recovery integration, reusable CLI or API, or separate install, upgrade or removal lifecycle triggers reconsideration without being an automatic prohibition.

**Rows.** R43d, R605, R606, R607, R609, R610, R658, R815, R872, R895, R896.

**Cut.** Nothing material; the proof-work paragraph is stated once as the specialist case of the same duty.

#### G44 · `rule:planning.outcome-fidelity` · the user's workflow or burden

**Surviving statement.** When the change materially affects how a user or operator works (setup, automation, migration, recovery, simplification, reduced operational burden, among others), add a burden boundary with only the detail that protects the promise: where the user starts, what they should be able to accomplish, the important interaction, the reproducible work the system must do, the actions that genuinely need the user (approval, authentication, entering an unavailable secret, an institutional decision), and the work that must not shift back to the user. Plan the cheapest authorized early check starting where the real user or operator starts, continued far enough to expose missing requirements and work shifted to the user; a minimal read-only end-to-end check may be enough; never perform unsafe, private, privileged, destructive or unauthorized effects. A test of one part proves that part, not the complete workflow or the promised burden reduction.

**Rows.** R68h, R569, R570, R571, R572, R573, R574, R575, R576, R577.

**Cut.** Nothing.

#### G45 · `rule:planning.protected-meaning`

**Surviving statement.** Protected meaning is the planning intent the owner has agreed: developed in conversation, recorded in durable artifacts, changed only through the owner's governed approval. For every write that establishes or changes it, first develop the result in ordinary conversation, then explain it so the owner can understand and confidently confirm or correct it: state the intended result and distinguish direct evidence, assumptions, recommendations and unresolved points; identify its owner, boundaries and effects; say what the write creates or changes, which later effects it does not authorize, and any material alternatives, consequences, uncertainty or limitations; state material uncertainty and its consequence and name the exact decision and route requested. An inventory of affected surfaces is supporting detail; it is not enough while the owner still has to translate the recommendation or discover what changes and what stays. Never reproduce complete file content to obtain approval. Silence, answers to design or clarifying questions, interest, and acceptance of a batch of recommendations are not consent to write; keep the write confirmation separate from discovery questions; the owner decides, so offer and move on. Read-only work and writes that only record research, evidence or progress need no confirmation. After confirmation write only the disclosed result; a materially different result, file set or effect, or a correction after approval that could change the recommendation, the evidence's meaning, the outcome, boundaries or effects, needs a new approval before it is applied. Substantial protected entries must let the owner understand the practical outcome, boundaries, authority, risks, acceptance basis, decision requested, meaning and correction route without knowing kit internals: the practical problem and result before machinery, specialist terms defined before use, a concrete example where abstraction would hide a decision, and what the owner must assess separated from implementation detail; proportionately, with no universal template, vocabulary or readability score.

**Rows.** R226, R262b, R331, R392b, R392c, R467b, R487, R488, R489, R491, R492, R493, R495, R505a, R505c, R507a, R520b, R527, R528a, R529a, R529c, R1076.

**Cut.** The advisory-versus-protected classification of writes (M1: an improvement's intent is protected meaning approved at `idea.intent`; research needs no confirmation); "report the written paths" (the route's one commit, M4); "this standard grants no authority" (rule `owner.authority`); "don't auto-capture" as a second statement of the write confirmation.

#### G46 · `rule:planning.change-boundaries`

**Surviving statement.** A change is one sufficient outcome. It is sufficient when it produces one understandable result with explicit exclusions rather than a bundle joined by timing; delivers value on its own now, or holds supporting work that must be delivered separately for a material reason and stays necessary to the original objective; contains the implementation, documentation, migration, cleanup and evidence the result needs to work honestly; can prove the result it actually delivers through its primary real-use scenario without pretending the original objective is complete; keeps its important owner decisions, failure risks, proof, rollback and reconsideration point together; can be implemented, documented and proved in one governed execution without an artificial stop; and leaves no unusable, misleading or predictably unsafe state. Research, architecture, implementation, documentation, tests, refactoring and migration belong in the change when they close that one outcome; do not split supporting work because it is a different kind of task. Combine a deliverable with its downstream outcome when it has no standalone present value, cannot be used or proved honestly alone, and exists only to enable it (a private helper, the workflow's required documentation, its risk-justified regression check normally belong with the workflow); an enabling capability may be separate when it is independently usable and provable now, reduces a present operational or safety risk, has multiple current consumers, or has a material reason for separate delivery; "reusable later" is not enough. Split outcomes when each can succeed, provide present value, be accepted and be delivered safely without the other, and split when parts need independent owner decisions or can be deferred separately, have materially different failure risks, proof, rollback or reconsideration points, serve unrelated primary real-use scenarios, or cannot be implemented and proved coherently in one execution; keep parts together when separation would create an unusable or unsafe intermediate state, a risky double migration, a broken atomic transition, or proof that depends on pretending the other part is complete, and the combined change must still meet every criterion. Task count, file count and estimated size are warning signals, not quotas. A sequence (an idea with a sequence entry) is for one functional outcome with an identified audience that needs several sequenced changes and decisions that must stay durable across them; research or architecture inside one sufficient change does not by itself need a sequence, and the question is decided at `idea.propose-sequence`. When supporting work needs a separate change, the proposal records the original objective and why the work was discovered, and the design explains why separate delivery is needed and which original requirements still apply.

**Rows.** R418b, R519b, R612, R613, R614, R615, R616, R617, R618, R619, R620, R622, R623, R625, R626, R627, R628, R629, R630, R631, R642, R646, R647, R853b, R938.

**Cut.** "Composed with upstream Apply" (`left-to:openspec`; whether execution wraps Apply is open, M14); the pointer to the simplest-complete-result rule (`planning.minimum-sufficiency`) and to the series-of-fixes rule (`review.correction-routing`).

#### G47 · `rule:planning.compose-existing`

**Surviving statement.** Add to the framework statement: identify the patterns already in use before proposing new ones.

**Rows.** R277.

**Cut.** Nothing.

#### G48 · `rule:planning.unique-meaning` (held for the routing layer, M8)

**Surviving statement.** Add to the framework statement: compare meaning, not names, and classify a candidate as overlapping (the same problem or outcome, or one would materially strengthen the other), related but separate, or unrelated, by judgment rather than similarity. Overlap with an existing idea or change adds meaning to that target through its own governed update, never a competing target. When an observation overlaps more than one owner and their routes conflict, name each part and its owner and recommend one route with its reasons and the main alternative: split (each part to its owner), consolidate (the observation stays whole, folded into the larger target), or one owner.

**Rows.** R741, R743, R744, R745, R746, R747.

**Cut.** Kit target names. No planning action cites this rule; the routing layer drafts from it.

#### G49 · `rule:records.privacy` (Applies: always)

**Surviving statement.** As declared in `catalogue-additions.md`: whatever an action writes or reports excludes credentials, personal data, private repository paths and identity, proprietary content, unrelated logs, raw transcripts and unnecessary detail, and keeps what locates a cause (stage, status, a safe error class, a correlation identity). When sanitization makes a claim unprovable or a cause cannot be kept safely, state the limitation or report the cause unresolved rather than weaken privacy or invent an explanation; a safe aggregate may stand in for raw detail only while the dependent claim can still be verified.

**Rows.** R736a, R1028b, R1123, R1137.

**Cut.** Experiment-specific framing (the rule holds for every record).

#### G50 · `rule:recovery.bounded` (rows from the plan writer's context)

**Surviving statement.** Add to the framework statement: a recovery envelope in a plan is optional. When the owner approves one, it names its maximum successors, the checks repeated, the cumulative limits, the decisions that stay unchanged and the conditions that stop for new approval; it may name expected failures and their repairs, and a known-cause repair that leaves every fixed decision unchanged needs no advance pairing. A plan that makes failure terminal says that no successor is authorized.

**Rows.** R867.

**Cut.** Nothing. Applied at `change.write` (held workflow); kept here as rule text.

#### G51 · `rule:review.correction-routing` (rows mostly from the review context)

**Surviving statement.** Add to the framework statement: a correction stays in the current change when it still produces the same outcome, fits the same sequence item when there is one, and can be delivered and proved in the same execution; ordinary implementation detail the plan already allows needs no planning update, and an implementation fix, the plan update that describes it, and checks repeated because of it remain work toward the approved result when they add no important effect or risk. Judge the combined effect of corrections, not each alone: when a series of fixes would materially change the approved architecture, infrastructure, permissions, responsibilities, operating burden or lasting maintenance, or no longer clearly serves the approved outcome, stop the affected work and review the changed plan as a whole. Ask the owner for a new decision when a correction creates a new outcome, expands beyond the approved files or directly related rules, importantly changes behavior or risk, or adds a destructive, external or permission effect. Route by affected owner: a change-local correction corrects only the change's own surfaces and keeps its origin; a change to the sequence's objective, outcome, order, dependencies, boundaries, status, planned proof or other strategic meaning goes to `idea.propose-sequence` with its own authority and scope, and deferring it neither makes the change standalone nor invalidates its accepted meaning; changed requirements, real prerequisites or an accepted result that changes take the meaning or plan route; a correction that has become an independent outcome, or no longer fits one coherent execution, is a new idea (routing layer). Strategy and change meaning that both need correction are qualified separately; no mixed write set and no automatic cascade. A proposed protected-meaning correction states, in concrete before-and-after terms, every intended correction, affected surface and consequence, and the meaning that stays stable. A bounded correction whose authority, paths and effects are already covered routes to the writing step and returns for a bounded recheck; a material or unbounded one, or a review the owner requested without separate authority, stops for the owner. Stage 1 records only; Stage 2 writes the review record and routes.

**Rows.** R146b, R522d, R633, R634, R635, R638, R639, R640, R700, R701, R702, R703, R704, R972, R979, R1002.

**Cut.** The kit's workflow names for each route; "style preference is not a finding" (G52); "the roadmap-impact taxonomy" (M2: a sequence edit that preserves relationships is bookkeeping, rule `roadmap.relationship`).

#### G52 · `rule:review.rigor`

**Surviving statement.** Add to the framework statement: record the factor evidence, the coverage (new, bounded, effectively new, unbounded) and the rigor (verification, focused, deep, adversarial) that were chosen, and inspect the complete necessary scope at that rigor. A narrow, directly supported result receives concise verification; a consequential, uncertain, option-rich or potentially disproportionate result receives a fuller challenge of its material surface. The assessment compares expected value and risk reduction with introduced risk, implementation effort, routine operational overhead, maintenance burden, reversibility and the simplest credible complete alternative. Recheck a returned correction at bounded scope. Preserve input the owner supplied for Stage 2 and record any external source and its limitations truthfully. Style preference alone, and necessary terminology that is understandable in context, are not findings.

**Rows.** R140a, R146c, R203, R984, R1064, R1065.

**Cut.** Nothing.

#### G53 · `rule:roadmap.relationship`

**Surviving statement.** A roadmap is an idea with an approved sequence; a change selects exactly one sequence and one item, and several active sequences are independent objectives. Before the change exists the item is canonical for the candidate outcome, rationale and order; once the change is created, its artifacts and the owner's decisions own the detailed outcome, requirements, design, tasks, evidence, acceptance and actual prerequisite gates, accepted specs own accepted behavior, and no detail or plan correction is synchronized back into the sequence. The origin entry is attribution, not a second lifecycle cursor: it records the item at the sequence commit read, the decisions, the genuine constraints, dependencies and predecessor evidence, and any planning-only exception. A later sequence revision or a deferred reconciliation never retroactively invalidates the change or reclassifies it as standalone, and the sequence imposes no recurring freshness or stability gate on it. An item's status is derived from the records, never written: not started when no change names the item; underway when a change's origin entry names it and the change has no completion entry; delivered when that change has a completion entry; dropped is part of the sequence's content and changes only through `idea.propose-sequence`. The `sequence-status` helper shows each sequence's items with their current status and change. Statuses neither qualify nor block planning, execution, review or completion, and independent parallel candidates are expressed through dependencies, not status. The change executes only when its item's real dependencies are met, read from those derived statuses; it may be planned ahead of an unmet prerequisite only with the owner's planning-only authority naming the target, the missing prerequisite, the reason, the planning-only effect and the later condition for going further; never infer execution permission or launder missing evidence. A sequence not yet approved, or pending review, may inform planning only with the owner's authorization, attributed with its source, commit and limits and never represented as approved; a necessary unresolved choice stops only the action that depends on it; missing or ambiguous sequence evidence stops the dependent effect without assuming another source. Independent dependency-ready items may be active together, each change targeting one item, after material overlaps are resolved. No change action activates an item, selects a successor, or realizes or abandons the objective: changing an item's result, scope or order goes back through `idea.propose-sequence` for the owner's approval; every review checks whether the change still fits its item and whether what was learned changes the sequence; completion writes only its completion entry, from which the item's delivered status follows; realization of the sequence's objective is the owner's disposition at the last item's delivery review, read against the derived statuses, and accepted delivery is evidence for it, never the disposition itself; abandonment never claims realization. No planning or change route's commit includes a sequence status, command or link write: the origin entry alone makes an item underway and the completion entry alone makes it delivered.

**Rows.** R68b, R68e, R661b, R672b, R678, R689a, R689b, R690a, R690b, R690c, R693, R807b, R824b, R924b, R925, R956, R1004, R1005, R1006, R1008.

**Cut.** Legacy Ready/Active labels and historical next-command fields (kit migration, `left-to:kit-mechanics`); "published" versus "unpublished" strategy (M10/M16: the sequence entry at its commit); the kit's lane names; the kit's "Complete MAY set the completed origin item to Done" and "Complete may write only the origin item's Done Status entry" (R690b, R1004): no action writes item status, it is derived (owner 2026-10-25, after the 5a audit; G88). The kit's "Proposed" snapshot has no derived counterpart and is not carried (an item with a change is underway).

**Departure.** None. The former "except the item-underway mark at change.propose" (audit miss 1) is gone: status is derived, and the kit's "MAY set … Done" is permissive, so the derivation needs no departure (owner 2026-10-25, after the 5a audit). The planning-ahead condition and the review-at-every-stage duty are in the framework's rule (owner 2026-10-25, A7/A8).

#### G54 · `rule:roadmap.sequencing`

**Surviving statement.** Propose the minimum viable sequence of bounded change candidates likely to achieve one objective. Each item has one coherent outcome, one primary real-use scenario, one clear sequencing reason and explicit boundaries, fits one governed execution, and delivers a useful complete outcome needed for the objective; creating an item does not by itself show the work is useful on its own, and no item exists for ceremony. Supporting work that is not useful on its own may stay a separate item only when combining it would create a material authority, safety, permission, recovery, delivery, risk or proof problem; it stays tied to the original objective and must be safe to deliver and review alone. Sequence items only by real dependencies: when outcomes, write sets, decisions, proof or safe delivery depend on one another; identify material conflict surfaces, and say when items can proceed independently, through each item's dependencies rather than status. Retain necessary safety, documentation and proof. The owner approves the whole conditional journey at once (the sequence and the first item; until 2026-10-27 also start now or park) and an earlier approval is reused only when it covers the same sequence exactly.

**Rows.** R129c, R644b, R649a, R651, R661a, R939, R963, R1003.

**Cut.** The publication-and-cleanup lane in the approval (M10, M16); the minimum-sufficiency pointer (the step cites that rule).

#### G55 · `rule:research.sources-and-depth`

**Surviving statement.** Apply this rule, with the other research and evidence rules, whenever facts, ambiguity, risks or competing approaches can change an objective, architecture, sequence, scope, change boundary or proof of success, and whenever a claim, alternative or recommendation is developed or assessed, in any action, not only in planning. Start from the decision question and choose the smallest research course that can resolve it: project inspection or evidence, external research, comparing alternatives, consequential questions to the owner, or no further research; a direct question already resolved by authoritative project evidence needs none. Match depth to the opportunity: a narrow, well-supported defect gets a concise diagnosis and likely fix; a consequential, ambiguous or option-rich one gets further investigation, brainstorming, comparison of credible approaches, and architecture or phasing. Before gathering material new evidence identify the claim or decision it can change, the cheapest faithful method, its conditions and limitations, and the point past which more evidence is unlikely to change action; increase depth only for consequence, uncertainty, weak evidence, credible alternatives, difficult reversal or material proof limits. Inspect the real project before relying on analogy: source, configuration, tests, documentation, history, accepted specs, active plans, planning records, approved decisions, rejected paths and observed behavior; map the relevant architecture, integration points and hidden complexity. Consult project operational and governed-work evidence (logs, telemetry, incidents, support records, decisions, review findings, correction traces, evidence records) when it can support or contradict the problem, failure mode, hypothesis, solution, safeguard, recommendation or proof strategy; learn which sources are available and authorized from the project's own instructions, never assume access or require an inventory, and use only the evidence clearly relevant. Use proportional independent external research when current tools, APIs, standards, security, integrations, unfamiliar domains, disputed practice or external consensus can materially change the decision; never browse to make routine work look researched. Prefer current primary evidence; when consensus matters compare independent authoritative sources rather than one summary or popularity; select source classes by the question (official documentation, standards, source and changelogs for normative or upstream behavior; independent empirical work for effects within its conditions; user and practitioner evidence for lived needs, failure modes, edge cases and emerging approaches). Use the smallest relevant evidence set, look for counterevidence, state uncertainty and limitations, and stop when more searching is unlikely to change the decision. Research and evidence are inputs, never authority, and grant no permission to access, collect, retain or expose data. Set a budget per question and stop when it is answered to the confidence the decision needs or the budget is spent; return what was found with confidence and what remains open.

**Rows.** R42, R130b, R174, R175, R176, R275, R276, R278, R395, R398, R399, R400, R401, R402a, R432a, R469, R470a, R472b, R473b, R478a, R723, R725, R726, R810a, R828, R829, R950, R961, R962, R1033, R1037, R1043, R1094, R1100, R1101, R1166.

**Cut.** "Load the standard" and "compose the stance" (M12; the steps cite the rules); the packet and support brief (`information:research`, G73); "that composition creates no artifact" (M1); "link the shared confirmation rule rather than reproduce it" (one place per duty: `planning.protected-meaning`); "load the testing standard when shaping real-use scenarios" (the evidence rules are cited by the sequence step).

#### G56 · `rule:research.credible-choices`

**Surviving statement.** Scale decision development to the consequence, uncertainty and reversibility of the decision. Frame the problem, the affected audience, the desired outcome and the material premise before narrowing. A direct, reversible decision may need only its project basis and conclusion; a consequential or ambiguous one develops only the credible alternatives that evidence can distinguish, including the existing or no-action baseline, build versus reuse, and minimal versus durable routes when they genuinely fit. Surface competing credible interpretations before choosing; compare viable options and their trade-offs (a comparison table or sketch where it helps); brainstorm approaches where the decision warrants it, but require no brainstorming ceremony, option quota, unsupported novelty, universal external research or creativity detached from evidence, and no external research when direct project evidence already resolves the choice. External knowledge is useful when it can add, change or reject an alternative or challenge a premise. Narrow through evidence rather than preference. When evidence supports a recommendation, state the preferred option, why it fits the owner's goals, and the alternatives with their trade-offs; recommend the simplest or safest approach that fits the evidence, even against an initial assumption. Research establishes which alternatives are credible and what the evidence supports; it never decides how much work is approved.

**Rows.** R261a, R280, R281, R282, R283, R404, R406, R412, R413a, R417b, R418a, R1091, R1102.

**Cut.** "Recommend a path (if asked)": the planning steps always recommend one (the stance's conditional is cut); "inspect project and external evidence" (G55); "distinguish facts, assumptions …" (G57).

#### G57 · `rule:evidence.validate-relative-to-claim`

**Surviving statement.** Validate evidence against the claim it supports. For material external evidence verify that the source was actually inspected, its provenance, its relevant date or version, its direct fit to the claim, its quality and independence or corroboration when consequence or dispute warrants it, counterevidence, and applicability to the project's version, environment, audience and constraints; a materially influential retrieved source also needs a re-inspectable locator and access date, but add no retrieval metadata to stable local evidence or immutable identifiers for ceremony. Each source class establishes only what it can: official documentation, standards, source and changelogs bound normative or upstream behavior; independent empirical work supports effects only within its studied conditions; user research, issue trackers, forums and practitioner communities expose lived needs, failure modes, edge cases and hypotheses but establish no general truth or local proof; external evidence establishes only the external fact, observation or bounded inference it directly supports. Keep the external basis separate from applicability reasoning and from local proof: a claim about current project behavior, compatibility, feasibility, compliance or outcome needs the cheapest faithful project inspection or authorized local validation before it counts as locally supported; when that is unavailable or unauthorized, preserve the external basis, the applicability assessment and the unresolved local limitation. Reconcile external findings with the project's constraints, observed behavior and owner decisions. Keep observed apart from inferred: separate direct evidence, assumptions, desired outcomes, recommendations, owner decisions, rejected paths and unresolved questions, and record each source's date or version, applicability and limitation; preserve the role each external source played and the premise, alternative, rejection or recommendation it affected, without presenting external support as local proof. Keep evidence's meaning, provenance, applicability, uncertainty and limitations rather than flattening it into a score; report a claim as supported within tested conditions, contradicted, inconclusive or superseded. Implementation correctness, prototype feasibility, human assertion and apparatus qualification do not by themselves establish outcome value, causality, production fitness or generality; a passed lower-level claim never proves a higher one, and a higher-level failure never erases bounded lower-level evidence. Approval, waiver or authority alone never qualifies a runtime-dependent claim; permission only enables the observation. When evidence cannot be shared, preserve the limitation rather than claim reproducibility.

**Rows.** R180b, R402b, R403, R407b, R413b, R414, R415, R416, R420, R421a, R430b, R736b, R863, R993, R1028a, R1073, R1092, R1104, R1107, R1125, R1139.

**Cut.** "Plan proportionate local validation in the plan" (the duty is stated as validation before a claim counts; the plan is where `change.write` records it); the report template fields (G73).

#### G58 · `rule:evidence.exploratory-vs-confirmatory`

**Surviving statement.** Distinguish developing a claim from testing it: say which observations helped generate a claim and disclose when reusing that evidence weakens its confirmatory meaning. Before representing later work as confirmatory, freeze, proportionately and before results are known: the decision-relevant claim, its audience or context and the predicted observation; the material conditions and any comparison or baseline; the support, contradiction and inconclusive criteria; the reused development evidence and its limitation; the decision the result can change and the reconsideration or stop conditions; and the authority the observation needs. Without that pre-result basis, label the observation exploratory and never reconstruct a prediction after seeing the result.

**Rows.** R423, R424, R425, R426, R427, R428, R429, R430a, R1093, R1105, R1106.

**Cut.** The result labels and "do not flatten into a score" (stated once in G57).

#### G59 · `rule:evidence.least-elaborate-method`

**Surviving statement.** Use the least elaborate safe and faithful evidence that can resolve the parent decision, in this order when each can answer the claim: accepted evidence or current-state inspection; a focused deterministic or static check; a bounded real-use or operator smoke observation; an affected integration check; a synthetic fixture or harness; a controlled scored experiment. The order never permits skipping prerequisite safety, permission, privacy, correctness, recovery or integration checks. A controlled scored experiment is chosen only when the decision needs comparison or causal attribution that cheaper methods cannot give; uncertainty, agent involvement, reproducibility, available apparatus or the ability to write a scorer never activate it alone, and only then is the readiness method (`evidence.experiments`) applied. When a plan proposes material proof machinery (a fixture system, validator or scorer infrastructure, an experiment protocol, a dedicated proof venue, broad integration or release validation, or a persistent, configuration or privileged surface for evidence), record in the plan the decision-bearing claim, the method selected, the cheaper faithful alternatives considered, the proof-owned surfaces introduced, the prior evidence actually invalidated, and the stop or reframe condition; ordinary focused tests need none of this and no new artifact. Reassess when proof work becomes a workstream without new decision-bearing evidence; the warning signs are semantic (setup-only corrections, repeated failure before the decision-bearing action, material proof-specific code or fixtures, durable surfaces added mainly for proof, broad reruns without a newly exposed shared risk, findings that keep enlarging the mechanism, substantial effort without new evidence, owner feedback that proof has displaced the outcome), not quotas. The reassessment names the unresolved parent decision, the evidence actually gained, whether the next correction approaches the decision-bearing action, whether a cheaper direct, sequential, diagnostic or integration observation is now more faithful, and whether to continue, simplify, stop, split or seek explicit promotion, instead of adding another stage or repairing the apparatus.

**Rows.** R68q, R433a, R442, R814, R871, R1098, R1099, R1113, R1114, R1115.

**Cut.** The Evidence and Acceptance Plan as the record (owner 2026-10-25: the plan's tasks carry proof); the pointer phrasing between standards.

#### G60 · `rule:evidence.reuse-truthfully`

**Surviving statement.** Add to the framework statement: when a plan reuses evidence from an earlier change, stop when the authoritative result cannot be reconstructed safely. Consume an idea's earlier evidence, research, alternatives, architecture and phasing as planning input, revalidate their current applicability, and do not repeat the exploration; none of it is approved requirements, design or authority.

**Rows.** R70, R861.

**Cut.** Nothing.

#### G61 · `rule:evidence.experiments` · the experiment gate

**Surviving statement.** Select an experiment only when it is the cheapest faithful next method for a practical decision and at least one plausible result can change action, materially reduce risk, or supply value that earns the total expected effort. Technical interest, apparent rigor, available apparatus and sunk cost never justify one; a rare safety result may earn greater effort when its consequence and rationale are made explicit. Record the gate proportionately in the research plan: the decision, action or risk the result can change; the likely result and any less likely but consequential one; their practical value, avoided loss or uncertainty reduction; the cheapest evidence that distinguishes the relevant outcomes; the total design, execution, infrastructure, scoring, diagnosis, review and upkeep effort; the next evidence stage and the positive signal needed to enter it; and the stop point past which no plausible result repays more effort. For each measure the result will use, define before selection its meaning and unit, the part of the experiment it covers, where its source information comes from, how it becomes the reported result, what to do when the information is unclear, and one believable result that would change action or the view of risk; the exact tool or runtime source may stay as readiness work, the meaning may not, and a measure whose meaning could shift or none of whose results would affect a decision is not chosen. A yes at the gate means the experiment is worth doing, not that it is ready: it authorizes no pilot, data collection or run. Carry into readiness planning the practical decision, the exact claim, the observations that would support, contradict or leave it unresolved, the effort the answer is worth, the next-stage signal, the condition that ends the work and the measure definitions, separating what must exist before building the test from what must pass before scoring begins. Stop, or use cheaper evidence, when checking and maintaining the setup would cost more than the answer is worth; effort already spent on the setup is no reason to continue.

**Rows.** R433b, R434, R435, R436, R437, R438, R439, R440, R441a, R443, R444, R445, R446, R447, R448, R449, R450, R452, R453, R454, R455, R456, R457, R458, R459, R460, R462b, R1095, R1097, R1109, R1110, R1111, R1112.

**Cut.** Nothing material; the spec restates the standard.

#### G62 · `rule:evidence.experiments` · readiness: the specialist method, linked

**Surviving statement.** A worthwhile experiment is controlled: readiness first, then a setup checked against answers defined in advance, frozen before one generation is run. The readiness method is the kit's experiment-readiness specification, which this rule links to and does not restate; its core safeguards, which no conditional activation weakens, are: before scored observations, identify the practical question and frozen claim, the parts of the real evidence route that can affect it, the important technical, privacy and containment failures, and the cheapest checks that protect the conclusion, with no universal apparatus, fixed stages or maximum fault list, and stop if checking the setup costs more than the experiment can justify; check every applicable part of the actual scored route, and every important component (parser, comparison rule, aggregator, sanitizer, redactor, assignment record, state transition, validator, adapter, derivation, scorer, admission rule) against independently defined expected behavior and failures, never against answers it generated itself, and name the actual executable path that will produce each decision-critical result so that no manual assessment becomes score authority; explain any omitted part and let a simplified route qualify only what it checks; keep a live-uncertainty pilot separate from scored observations; record each assignment before dispatch and use one authoritative transition record so each generation ends in exactly one state (complete, invalid, failed-safety), with only complete generations admitting the comparison and a premature summary from broken software kept but quarantined; repair before scored dispatch only under a new setup identity with every invalidated check repeated, and after scoring begins only through a separately identified successor under a reviewed recovery envelope or a new plan; preserve for each decision-critical derived value the smallest privacy-safe authoritative observation, its source and an inspectable derivation, keeping a safe aggregate only while it still verifies the claim and otherwise marking the measure unqualified and blocking its comparison; record requested, harness-selected and independently observed runtime settings as separate facts, proceeding with the limitation recorded when the claim does not depend on actual settings and stopping readiness when it does.

**Rows.** R1119, R1120, R1121, R1122, R1124, R1127, R1128, R1129, R1130, R1131, R1132, R1133, R1134, R1135, R1136, R1138, R1140.

**Cut.** The detailed contract (field types, closed values, missing and extra fields and the like) stays in the linked specification.

**Departure.** `departure:` the rule links to the experiment-readiness method and summarizes only its core safeguards instead of restating the contract (R1122–R1138). Reason: the specification itself requires consumers to link rather than restate, and dedup rule 1.

#### G63 · `rule:verification.observable-completion` (rows from the plan writer's context)

**Surviving statement.** Add to the framework statement: when the user's workflow or burden is material, the plan makes the burden boundary explicit enough to separate system-owned work from irreducible user actions and plans a proportional early check starting where the real user or operator starts, before tests of individual parts can establish that value; authority-blocked, unsafe, intrinsically incompatible and genuinely irrelevant prerequisites keep their existing routes.

**Rows.** R854.

**Cut.** Nothing; the boundary's content is G44.

#### G64 · `rule:verification.proportionate-tests` (rows from the plan writer's context)

**Surviving statement.** Add to the framework statement: when a plan proposes or retains tests or supporting apparatus (unit or integration tests, fixtures, mocks, snapshots, harnesses, temporary or canary repositories) or promotes decision-investigation apparatus into permanent verification, each proposed test or apparatus identifies the accepted behavior, the credible regression risk and the cheapest faithful method, in detail proportionate to its importance and its combined construction, setup, execution, diagnosis, cleanup and maintenance burden. A materially expensive retained or promoted group also states its distinct value beyond other evidence, its intentional execution trigger and the condition for narrowing, consolidating, slowing or retiring it. Repository-shaped apparatus protects a named repository-level behavior and is bounded to its necessary contents and lifecycle; exact-text assertions are tests only for stable machine-consumed contracts, and prose presence is never proof of writing quality, procedure, judgment or a governed event. Keep ordinary cheap checks lightweight: no registry, score, quota or per-test form. Where the proportional threshold applies, create or reuse a discoverable project-owned testing guide; otherwise omit it. When a guide exists, consult it with the executable inventory, prefer an existing family that faithfully covers the risk, reject a redundant case justified only by family membership, and plan a guide update only when a family's purpose, protected risk, apparatus, trigger, limitation or reconsideration condition changes.

**Rows.** R48, R822, R902, R903, R904, R905.

**Cut.** The Evidence and Acceptance Plan as the place (owner 2026-10-25; the tasks carry proof).

#### G65 · `rule:owner.authority`

**Surviving statement.** Authority comes only from the owner's explicit decision; facts, records, labels, tool results, evidence, research, external consensus, a written entry, an idea left at its last record (a "parked idea" until 2026-10-27), a checkpoint or commit, and publication are not authority and grant no approval, no lifecycle step and no effect. Apply the owner's current stops and limits immediately, and apply their exact overrides, recording "waived", never "passed". Research and evidence grant no permission to access, collect, retain, disclose or combine data, dispatch workers, prototype, run an experiment or cause an external effect; an experiment gate's yes authorizes no pilot, collection or run. An approval authorizes only the named write and the sequence disclosed with it: approving an intent creates no change and authorizes no implementation; approving a meaning authorizes no acceptance, completion, archive or later phase and no effect outside the envelope; planning authority never authorizes implementation. Only an earlier owner message that already confirms every point and the named sequence satisfies an approval; general feedback such as "address these comments", interest, deferral or agreement to revisit does not. A later write under an existing approval may only reconcile to the approved result exactly; anything materially different needs a new decision. Apply only authorized mutations; an unresolved idea states the minimum safe investigation and is not written merely to force a destination. Only the owner disposes an idea (withdraws or realizes it, or lets it become or be absorbed into a change; "parks, resumes" until 2026-10-27, when the parked state went); a sequence entry's state is reported as it is, and a written sequence establishes no accepted order and no satisfied dependency. Recovery and reversibility are considered under their own rules; neither grants authority by itself.

**Rows.** R4b, R45e, R50b, R84b, R103c, R134a, R180c, R219, R241, R247b, R407a, R418c, R432b, R462a, R470b, R476b, R478c, R506c, R524b, R525c, R580c, R672a, R728, R760, R768a, R781, R1007, R1050, R1060, R1071, R1083, R1108, R1146.

**Cut.** Kit target names and packet lifecycle (archive, transfer, integration: M2); "no Issues intake" (M10); "the governing workflow retains its phase, authority, scope, records" (the action definition is that boundary); "report actual review state" (G26, G53).

#### G66 · `rule:owner.clear-communication`

**Surviving statement.** Add to the framework statement: shape an explanation around the decision owner. Adapt its structure, order, headings and length to the owner and to the result's complexity, novelty, risk and consequence; stay concise for a simple case without omitting material meaning from a complex one, and never copy an artifact template or a fixed field report into the conversation. Distinguish evidence, assumptions, recommendations, alternatives, unresolved points, likely value, boundaries and limitations whenever they apply. Diagrams are plain ASCII only.

**Rows.** R285, R496, R497, R522a, R1045.

**Cut.** Ownership and roadmap fit (M8).

#### G67 · `rule:owner.continue-or-stop`

**Surviving statement.** Add to the framework statement: permission to act is recorded separately from permission to continue immediately in the same session; a plan that has passed review stops before execution when continuation was not explicitly authorized, even if execution permission remains available for a later invocation.

**Rows.** R839.

**Cut.** Nothing. Applied at `review.plan.dispose` (held workflow).

#### G68 · `rule:owner.requests` (Applies: always)

**Surviving statement.** The framework statement, in the owner's wording of 2026-10-25 (after the 5a audit): group every owner question or decision that can be asked at the same point into a single request; ask separately only when an earlier answer could change or reframe a later question, or when the owner asks to go step by step; this governs discovery questions in conversation as well as stops. Add from the kit: ask the owner only consequential questions, whose answers can change the objective, design, sequence, boundary, risk treatment, proof or choice among credible approaches, and say why each matters and what its answer changes. An internally correctable failure is corrected and rechecked, never presented as an owner decision.

**Rows.** R405, R561d (R260's one-at-a-time, cut in G40, is what this wording replaces).

**Cut.** Nothing.

#### G69 · `rule:docs.one-owner`

**Surviving statement.** Add to the framework statement: an idea's records link material owned elsewhere (another idea, a change, an accepted spec, a project document) instead of copying or moving it; folder membership follows ownership, not relevance. Reasoning the sequence or research rests on is recorded as developed reasoning, never as an empty placeholder or a copy of a controlling source, and an existing source stands in for it only when it records that reasoning and is linked as canonical. Keep reusable safeguards with one canonical owner and give each consumer only the local context it needs to act safely; present another rule's list without owning it or creating a second rule.

**Rows.** R131e, R528b, R667, R668, R676a, R886, R966.

**Cut.** The support brief and roadmap collection (M2; the research artifact holds the reasoning, G73).

#### G70 · `rule:docs.quality`

**Surviving statement.** Add to the framework statement: before an entry is written, check its wording and organization for the reader and correct avoidable problems while the approved meaning stays unchanged; a simplification that could change the meaning goes back through the approval. Documentation planning considers completeness and correctness, reader and audience effectiveness, and organization and relationships together; an owner's scope constraint may narrow the assessment, but material safety, permission or factual defects outside it are still reported.

**Rows.** R885, R952.

**Cut.** The kit's rewrite operation (M7).

## Part D. Facts, commands, information, profiles, preamble

#### G71 · `fact:project.context`

**Surviving statement.** As declared in `catalogue-additions.md`. Observed by `project-context`, use always for `idea.intent`, `idea.propose-sequence` and `change.propose`: the project's own context from its OpenSpec configuration (tech stack, conventions, constraints, artifact rules), read from the resolved root and absent when the project has none. Constraints for the agent to follow, never content to reproduce: do not copy them into the conversation or into any entry; summarize relevant findings without reproducing private context or rules.

**Rows.** R258b, R301, R302, R304.

**Cut.** The file path and CLI (`left-to:openspec`). `fact:project.inventory` and `fact:project.spec-text` are fed by G4 and G22.

#### G72 · `command:admission`

**Surviving statement.** As declared in `catalogue-additions.md`: a helper every action command and route command runs. It checks that the current frame admits the action and the write (the target, the owner-authorized entry and the authority they rest on), reading the records; no stored mode, and no entry merely naming the action, supplies admission, and a frame entry grants no effect beyond the action's own definition. For a write it runs immediately before the admitted commit. A contradiction returns the action `blocked` before the procedure, to the routing layer. Never agent-facing.

**Rows.** R2c, R4c, R84c, R524c, R1147.

**Cut.** "This skill owns its prerequisites, effects, scope, records" (the action definition itself); "applies each independent gate below" (the steps).

#### G73 · `information:research`

**Surviving statement.** Write rules: evidence, limitations and decision-relevant context live in this artifact, not in the conversation; chat history is never the durable source. A report preserves only decision-relevant meaning: the material sources with locators where required (a re-inspectable locator and access date for a material external source, none for stable local evidence), what each source influenced (its role in discovery, factual support, practice signal, user evidence or counterevidence, and the premise, alternative, rejection or recommendation it affected), applicability, counterevidence, uncertainty, limitations, alternatives, the resulting decision and its revisit trigger; not every search, raw note or consulted source. It distinguishes facts, assumptions, recommendations, decisions, rejected paths, sources, limits and revisit triggers. Reasoning that would overload the sequence or intent entry is recorded here, next to them.

**Rows.** R131d, R180a, R409, R417a, R467a, R664, R666, R1096, R1103.

**Cut.** Kit record names. The report's `outcome` property applies to answered reports only; a supplied report has kind `supplied` and no outcome (owner 2026-10-25, Q7).

**Departure.** `departure:` the framework has a research artifact; the kit's evidence contract requires none and keeps decisions with the record that owns them (R1096). Reason: the owner's design (2026-10-19/24); the artifact is where evidence lives, the decision still lives in the intent, sequence, proposal or design.

#### G74 · `information:idea` › intent entry

**Surviving statement.** The intent entry (template `templates/idea/intent.md`) records the problem as crystallized, the objective and audience, boundaries, the numbered definition of done (each item an observable claim saying who observes it: the owner, or a check a task will name; a change with no hands-on observation still has the owner's completion approval), the measures of success, the open questions with any deferred, and the evidence at hand. An idea's intent preserves its reasoning, important alternatives and rejection reasons where developed, assumptions, boundaries and revisit conditions, with attribution and the commit inspected, so later work can reuse it without reopening the investigation however long the owner leaves it ("a parked idea's intent" until 2026-10-27); its evidence is a research report. The intent's `summary` property is the idea as it stands now, in one paragraph, rewritten with every version and read across all ideas as the fact `idea.summary` (owner 2026-10-27; R1214, G90).

**Rows.** R164b, R379, R381, R843.

**Cut.** Packet file names; "Human Acceptance N" headings (owner 2026-10-25: the done items replace them).

#### G75 · `information:idea` › sequence entry

**Surviving statement.** The sequence entry (template `templates/idea/sequence.md`) is written only when the work is a sequence (a conditional record; a single change leaves a sequencing decision in the ledger, G88). It is the only canonical sequence; a brief or flowchart elsewhere is a noncanonical snapshot, corrected when wrong or misleading, not mirrored on every edit. It preserves the objective, the sequencing rationale, dependencies, boundaries, next usable states, the important architecture and each item's meaning, including accepted corrections, so `change.propose` need not rediscover them. Each item, a candidate change, states its coherent result, why it belongs at that point, its important dependencies and boundaries, and the primary real-use scenario that will show the result works. Items carry no status field: status is derived from the changes that name them (fact `sequence.item-status`); dropped is content, written only through a governed update.

**Rows.** R94b, R652, R653, R654, R655, R656, R657, R677, R964, R999.

**Cut.** The kit's Proposed/Done labels and its per-item `Status` field (R653, R964): status is derived, never written (owner 2026-10-25, after the 5a audit; G88); roadmap-owned support and review history inside the collection (M2; the ledger holds history); the advice types (M7).

#### G76 · `information:idea` › write rules (rewrite in place)

**Surviving statement.** Each entry is the current statement, rewritten in place as a whole. On resumption, correction or an owner-confirmed enhancement: re-read the entry and the research against the current repository; recheck each claim, evidence item, option and recommendation, keeping what is still true, correcting what changed, removing what is obsolete or delivered elsewhere; integrate new substance into the existing sections; never append a dated or "update" section; keep the idea's slug and path; and apply the privacy rule and the approved-to-written fidelity and meaning-change stops to the whole rewrite. Appending an observation without reconciling the rest is not an update.

**Rows.** R753, R754, R755, R756, R758, R1087.

**Cut.** Kit record names.

#### G77 · `information:change` › proposal and design (written by `change.propose`)

**Surviving statement.** The proposal and design record the approach whole, as approved. The design's Decisions carry each consequential decision with its question, options, trade-offs, the owner's decision, rejected paths, consequence and revisit trigger, and for an evidence-dependent meaning the source roles and applicability, the credible alternatives and rejected paths, required local validation or unresolved limits, frozen claims and evidence-reuse limits, planned observations, reconsideration conditions and any experiment gate; the sources themselves stay in the research report. The design lists the implementation files or state the change may change, the minimum files or state its evidence relies on when a concurrent change could invalidate a named validation or acceptance claim, the important overlap, the safe order and the checks to repeat if that state changes; and for a material documentation result, the intended result and relationship shape so they can be assessed before delivery (implicit for a trivial entry whose audience, owner, action, consumer treatment and proof are already unambiguous). The design's Effect envelope lists every effect delivery may need beyond editing, building, testing and recording inside the approved paths, each with its host or environment (the VPS, an RDP host, a work laptop); its kind (local or remote tests, commands on a remote host, environment setup such as installing dependencies, copying release files or creating staging folders, throwaway test repositories or sessions, paid model calls, publication, a named production effect); its targets and purpose; its limits (run, spend and wall-clock budgets, and what it must not touch); its recovery terms (what each run holds fixed, its retry allowance, its time limit, under `recovery.bounded`); and its stop conditions. Entries are described by kind and bounds, not single commands, so a reasonable correction or rerun stays inside them; production, destructive, private-data and permission-changing effects are named individually and never covered by a kind; "Local delivery only" when nothing more is needed. The envelope covers model calls that delivery itself makes (experiments, throwaway sessions); the session launches and reviews the framework routes between actions are not envelope effects, and an envelope that excludes paid model calls does not stop them. When the change includes an experiment, the design also carries the experiment plan: the question and evidence inherited from the gate; each decision-critical measure's unit, observation boundary, authoritative source, derivation, ambiguity handling and safe provenance; the response fields and terminal criteria feeding each measure and their actual validator, adapter, derivation, scorer and admission path; the applicable parts of the real route and how they are checked against independent known answers before scoring; any omission and why it cannot affect the claim; requested, selected and observed runtime-setting claims and the effect of an unavailable actual value; prerequisites that must pass before implementation and before scored dispatch; setup and run identities, assignment recording, terminal states, diagnostics, recovery and separately stated evidence claims; the installed documentation and maintenance-only proof assets; and any finite recovery envelope the owner approved; it authorizes no manual comparison outside the checked path, no universal apparatus and no raw transcript retention. The design states the specification impact, approved with the meaning: every accepted behaviour contract preserved, with the rationale against the accepted requirements and scenarios and no delta, or the capabilities whose behaviour changes; the writer does not reclassify (owner, 2026-10-27, AU5; R68l, R831).

**Rows.** R28b, R68l, R831, R380, R408, R547, R548, R549, R550, R551, R552, R553, R554, R555, R846, R864, R865, R866, R868, R811, R889, R928a, R930a, R932.

**Cut.** The kit's confirmation-grant sentence (G24, C1 decided); "the owner decision" as a field (the record header names the approval).

**Owner 2026-10-25 (Q6).** The experiment plan is split: the design carries what the owner approves as meaning (the gate result, the frozen claim, each measure's meaning and unit, the effect envelope for the runs, the stop conditions, the authorization limits); the tasks, written by `change.write`, carry the readiness work (sources and derivations, validators, adapters and scorers, known-answer checks, omissions, runtime-setting claims, prerequisites, identities, records, diagnostics, recovery, documentation and proof assets). The rows R811, R864, R865, R866 and R868 stay in this group with destination `information:change`; their Notes name the entry (design or tasks) each part now belongs to, and the change workflow drafts the tasks half (G33).

#### G78 · `information:idea-ledger` (renamed from `information:planning-ledger`, owner 2026-10-27)

**Surviving statement.** The ledger is the idea's operational evidence, never its meaning. A sequencing decision entry (template `templates/idea-ledger/sequencing-decision.md`) records that the work is a single change and why; it is written by `idea.propose-sequence`'s single change route and needs no approval (owner 2026-10-25, after the 5a audit; R1200, G88). A disposition entry (withdrawn, became, absorbed, realized; parked removed 2026-10-27) records the date, the authority, the result and the destination; "became" and "absorbed" name the target and the commit that created or linked it, and the change links back to the idea; the records never move. What another target took on (each sequence item or change by identity, and what it took) is recorded as the resolution of the review line whose reach is the objective, after which the intent is rewritten to what remains; it is not an entry kind of its own (owner 2026-10-27: no re-scope, resumed or meaning reconfirmed entries; every correction is a review line and `review.dispose`'s disposition names the layer it reaches). An idea's state is derived from its records, never written. Entries are numbered chronologically and headed by the front-matter block of G81. The idea-review entry preserves the approval as given (the explanation, its confirmation source and the authorized sequence) or, for a correction, the affected and unchanged meaning, the replacement structure, the sequence or dependency edits, document drafts, evidence effects, the portions narrowed or rejected, and any host checks. Findings, dispositions, evidence limitations and verdicts of a review are written here, linked from the idea, as the smallest dedicated record and never into a reader-facing document.

**Rows.** R94c, R525a, R757, R786b, R977, R1027, R1215, R1217.

**Cut.** The packet archive move and folder names (M2); the frozen scope packet (review mechanics, M5); "a deferred proposal remains active" (G12); the re-scope entry and the idea's state property (owner 2026-10-27).

#### G79 · `preamble:batching`

**Surviving statement.** The owner's reply to a stop (approval, rejection or clarification) returns to the step that asked and that step decides what it means for its pending decision; a stop is not a route.

**Rows.** R4a, R84a, R1145.

**Cut.** Nothing; stated once for every action (schema §4).

#### G80 · `preamble:blocked-route`

**Surviving statement.** Every action has the default `blocked` route to the routing layer. Take it when required input is missing, truncated, inaccessible or inconsistent, rather than reconstructing or summarizing it; when the target or the authorized entry contradicts the records; when git, identity, validation or the commit fails; when an overlap cannot be separated; or when a written entry cannot be reconciled with its approval. Return through it only when one exact owner decision or one concrete blocker remains; otherwise finish the action.

**Rows.** R2d, R61d, R78a, R155a, R239.

**Cut.** Kit-specific checkpoint mechanics.

#### G81 · `preamble:record-header`

**Surviving statement.** Every entry starts with the header the command writes. Its shape (owner 2026-10-27, R1216): a front-matter block of `key: value` lines, one record with the entry's declared properties: entry (ledger entries, numbered chronologically within their ledger) or version (artifact entries), kind, record, idea or change, action, route, date, session, source, purpose, authority (the owner message, or "none needed"), base, summary, then the declared properties; the heading names the number, the kind, the action and the route; sequence items carry their fields as `key: value` lines. (Until 2026-10-27: one line with date, entry kind, writing action and route, session, the approval and the base commit.) The approval is preserved in the entry itself; there is no separate confirmation artifact, and an earlier owner message is reused as the approval only when it covers the exact explanation and sequence. The kit's pre-write declaration (working mode, target, authorized entry, authority evidence, workflow and gate, approved scope, branch, checkpoint) is this header plus the route's commit and trailers; working mode and target are the routing layer's.

**Rows.** R45d, R50c, R51, R52, R53, R54, R55, R56, R57, R58, R113, R114, R115, R116, R117, R118, R119, R120, R121, R133c, R506b, R1216.

**Cut.** The declaration's exact field names and values (M4, M5: the header and trailers carry them); "conditional stable-review publication and cleanup" (M10, M16).

#### G82 · `profile:planner`

**Surviving statement.** Add to the framework definition: the planner may run the OpenSpec CLI read-only (list, show, status) and nothing that writes; writes go through the actions' steps and routes.

**Rows.** R1151.

**Cut.** The tool-allowance syntax.

## Part E. Decision rows added in pass 4b

Pass 4b (distiller, 2026-10-25) appended ledger rows R1174–R1199 with source `decision:M<n>` for the steps, routes and records of the five planning actions that no kit statement feeds: they come from the framework's routes (the owner's spreadsheet), the register and the schema. Each group below is one action; the surviving statement is what the draft carries.

#### G83 · `idea.intent` (route `pursue-now`; records)

**Surviving statement.** Pursue now commits the approved intent and any supplied report and starts research. Records: `idea › intent` (developed at `develop-objective`, written at `write-intent`) and, only when evidence was supplied, `research › report` (`record-evidence`; a conditional record, schema §11). Route elsewhere (owner 2026-10-25, escape routes): at the approval stop the owner may send the idea to an existing target it overlaps, before the intent is written; the route commits nothing and the routing layer takes it (R1205).

**Rows.** R1174, R1197, R1198, R1205.

#### G84 · `idea.research` (steps `conduct-where`, `conduct-here`, `delegate-research`, `review-research`, which absorbed `assess` on 2026-10-27; routes; record)

**Surviving statement.** The research plan is the action's Record: every completion leaves a plan entry drafted, including "no research needed" and "deferred". After the plan, the planner decides per question whether to answer it in this session or in one or several fresh research.execute sessions (recorded in the plan); answers the kept questions itself as an observe step under the research and evidence rules; hands the rest to research.execute through a delegate step, with each unit's packet (question, sources and methods, budget and stop condition, what to return), and waits; then assesses the reports against the plan: complete, gaps (another round is planned inside the action), objective in question, or unproductive. Routes: no research → idea.propose-sequence; research complete → idea.propose-sequence, writing the report entries and the assessment; objective in question → idea.intent (re-route). The framework's `conduct` and `another round` routes of kind next are not carried: a return route's caller is a delegate step (schema §3, §6), so the loop is inside the action.

**Rows.** R1175, R1176, R1177, R1178, R1179, R1180, R1181, R1182, R1204 (now `superseded:M2`), R1218.

**Owner 2026-10-27 (supersedes the Q1 and Q2 paragraph below).** The research assessment is the review step `review-research`, one line per question: a round that comes back incomplete is a corrected line and another round at `plan-questions` within the round limit; "objective in question" is an open line whose reach is the objective, taken by the default findings route to `review.dispose`, which routes it to `idea.intent` (it no longer travels forward to `change.propose`); at the round limit the line stays open and `review.dispose` stops for the owner. The `assess` step, the assessment entry and the park route are retired (R1178, R1181 re-pointed to `review-research`; R1204 `superseded:M2`; R1218 added).

**Owner 2026-10-25 (Q1, Q2; superseded 2026-10-27).** "Objective in question" selects no route of its own: the assessment records it and the research completes; change.propose raises it with the owner, and a decision to revise the objective is feedback that review.meaning.dispose routes back to idea.intent (M14; R1181 re-targeted to the step). "Unproductive" is the stop condition; its answers are another round, proceed on the evidence at hand, or park, and park is a route writing the parked disposition with the plan, the reports so far and the assessment (R1204).

**Departure.** `departure:` from the framework's current shape, not from the kit: routes to research.execute become a delegate step. Reason: schema §3 and §6; the owner's 2026-10-21 decision (the session waits; no same-context worker action). The former second half (a re-route to idea.intent) was withdrawn by the owner on 2026-10-25 (Q1).

#### G85 · `research.execute` (purpose; step `investigate`; route `return`)

**Surviving statement.** Carry out the packet handed to this session: an observe step investigates each question within its budget and stop condition under the research and evidence rules, changing nothing and reframing nothing; the judge step drafts each report (answered, stopped at the budget, or blocked with what was tried and what is needed) and decides the return. The return commits nothing; idea.research's next route commits the drafts.

**Rows.** R1183, R1184, R1185.

#### G86 · `idea.propose-sequence` (step `write-sequence`; routes `park`, `single-change`; record)

**Surviving statement.** The approved sequence is written exactly as approved by an act step after the stop and goes to review.sequence; a fidelity finding re-enters at that step. Park ended with a parked disposition until 2026-10-27 (owner: no parked state; R1188 `superseded:M2`); single change goes to change.propose with the intent and research, and its route writes a idea-ledger sequencing decision entry (single change, and why; no approval). Record: `idea › sequence`, only when the work is a sequence (a conditional record, schema §11; owner 2026-10-25, after the 5a audit, settling audit finding C). (A2, 2026-11: "goes to review.sequence" names a retired action; the sequence review is the `review-sequence` step, owner 2026-10-26.)

**Rows.** R1187, R1188, R1189, R1199.

#### G87 · `change.propose` (purpose; steps `what-solution` (Review), `target-name`, `write-meaning`; routes `park` (superseded 2026-10-27), `several-after-all`; records)

**Surviving statement.** The solution is developed here, checked in this context before approval (the same quality pass as `idea.intent`'s, applied to the solution), its target name fixed and approved with the meaning, and after the stop the change folder is created on the default branch under that name and the proposal and design written whole; both are frozen until a review routes a meaning correction back. Nothing is written to the sequence entry: the origin entry the route writes makes a sequence item underway (owner 2026-10-25, after the 5a audit; R1203, G88). Park (owner 2026-10-25, Q3) created no change folder and carried the approved meaning in the parked disposition until 2026-10-27, when the owner closed Q3 as "no home": there is no park route, the owner either approves (and the proposal and design are written) or does not (and nothing is written), and no approved meaning is carried outside the change folder (R1193 `superseded:M2`); `write-meaning` runs once the meaning is approved. Overlap at the solution layer is checked at `review-solution` from every active change's design and the ideas whose summaries name the same capabilities (owner 2026-10-27; R1219, G6). Several after all re-routes to idea.propose-sequence mid-procedure. Two owner escapes at the approval stop, before anything is written (owner 2026-10-25, escape routes): route elsewhere, when the solution shows the idea overlaps an existing target (passes intent and research; the routing layer qualifies the target and writes the absorbed disposition, R1206); withdraw, when the objective or its solutions prove unwise or unjustified (a withdrawn disposition with why and what was learned; no change folder, R1207). Records: `change › proposal`, `change › design`, conditional on "start now" (schema §5). (A2, 2026-11: "until a review routes a meaning correction back" is the `review-meaning` step (G93), owner 2026-10-26; the park route is already marked superseded in this heading.)

**Rows.** R1186, R1190, R1191, R1192, R1193, R1194, R1195, R1196, R1206, R1207.

#### G88 · derived item status, the `sequence-status` helper and the sequencing decision (owner 2026-10-25, after the 5a audit)

**Surviving statement.** An item's status is never written: not started when no change names it; underway when a change's origin entry names it and the change has no completion entry; delivered when that change has a completion entry; dropped is sequence content changed only through `idea.propose-sequence`. `change.propose`'s `write-meaning` and `change.complete`'s `record-completion` write nothing to the sequence entry. The `sequence-status` helper (command) shows each sequence's items with their latest derived status and change, reading the active and archived changes; the fact it observes, `sequence.item-status`, is read at `change.propose › single-change-or-sequence` (dependencies met) and `review.delivery.dispose › sequence-realized` (last item not dropped). `idea.propose-sequence`'s single change route writes a idea-ledger sequencing decision entry (single change, and why; no approval), and `idea › sequence` is a conditional record.

**Rows.** R1200 (`information:idea-ledger`, entry sequencing decision), R1201 (`command:sequence-status`), R1202 (`fact:sequence.item-status`), R1203 (`action:change.propose/step:write-meaning`).

**Cut.** Nothing. The framework's "item status: underway" write and `change.complete`'s `idea › sequence` record (replaced; G53 Cut).

#### G90 · `fact:idea.summary` (owner 2026-10-27)

**Surviving statement.** Every idea's current summary, the `summary` line of each intent entry: the idea in one paragraph as it stands now (what it is for, which capabilities or specs the objective concerns, what it touches, its state), rewritten with every version. Observed by `idea › intent.summary`; Use selective. Read at `idea.intent › read-context` for the objective-layer overlap check at `review-objective` (every idea's summary and the accepted specs), at `change.propose › review-solution` for the solution-layer check (the proposed surface against every active change's design and the ideas whose summaries name the same capabilities), and by the routing layer's related-targets helper, which supplies idea summaries and change summaries and surfaces in one view; the judgment is the agent's.

**Rows.** R1214; R1219 (the two layers, grouped under G6 for `review-objective`).

## Part F. Rows other ledgers hold for the planning actions (AU12; A2, 2026-11)

Each line names the other ledger and its rows, as `check-mapping` reads them. Absorbed into `drafts/planning.md` where the text says so; otherwise already covered by the draft and cited only.

- `action:change.propose/purpose`: frame rows 819a, 912a. Absorbed: Purpose gains "a request that asks to build or fix authorizes planning only, and no project code is edited".
- `action:change.propose/context`: frame row 267. Covered: the Context contingency (change remediation C).
- `action:change.propose/route:meaning-written`: frame rows 897, 898, 899, 950, 1111, 1112, 1113; change row 69d. Covered: the disposition entry names the new change and its commit; the origin entry carries decisions, constraints, dependencies and predecessor evidence. The skipped-conditional-artifact clause belongs to change.write's artifacts, where the design's specification-impact statement records it (G77).
- `action:change.propose/step:target-name`: frame rows 839, 936, 1068. Covered: the name names the outcome; its kebab-case form is `left-to:openspec`.
- `action:change.propose/step:what-solution`: frame rows 841b, 875, 876, 877, 1089, 1090, 1091, 2010a. Absorbed (877, 1091): "A conflict between what the project does and what an accepted spec says is surfaced for the owner, never settled silently." Covered: inspect the project read-only before asking (`planning.explore-stance`, "Ground it in the project"); missing source stated and asked only when material (same rule); minor assumptions recorded in the entry (same rule, "Understand before writing"); prerequisites the outcome needs (`planning.outcome-fidelity`, "The confirmed result governs").
- `action:change.propose/step:write-meaning/blocked`: frame rows 916, 959, 1129. Covered: "Blocked if: a change folder of the approved name already exists"; continue-or-new is the routing layer's.
- `action:idea.propose-sequence/step:single-change-or-sequence`: change row 69g. Covered: the step's text.
- `information:idea`: change row 267a. Covered: the kit's Evidence and Acceptance Plan dissolved; done items are the intent's and each task carries its proof (G74, G33).

## Awaiting the owner

None. C1 (effect envelope and plan-only), C2 (completion and the sequence) and C3 (publication policy) were decided on 2026-10-25 and their rows re-targeted before this pass; no row carries a `conflict:` destination. Rows carrying `dropped:` (R706, R1039, R1042) are listed in `for-owner.md` and are not grouped here.

## Departures recorded in this pass

| Group | Rows | Departure | Reason |
|---|---|---|---|
| G5 | R196 | A parked idea carries no recommendation or alternatives until it is pursued | M2: recommendation is `change.propose`'s work, after research |
| G40 | R260 | Closed 2026-10-25 (owner, after the 5a audit): the stance's one-question-at-a-time is cut and the owner's wording of `owner.requests` governs questions and decisions alike | Was D2; no departure remains |
| G62 | R1122–R1138 | `evidence.experiments` links to the readiness method and summarizes its core safeguards | The specification requires linking, not restating; dedup rule 1 |
| G73 | R1096 | A research artifact exists although the evidence contract requires none | The owner's design (2026-10-19/24); decisions still live in the entry that owns them |
| G84 (pass 4b) | R1175–R1182 | `idea.research` delegates through a delegate step instead of routes to research.execute | Departure from the framework's shape, not the kit: schema §3/§6 and the owner's 2026-10-21 decision. The re-route to idea.intent was withdrawn by the owner on 2026-10-25 (Q1) |

## Counts

Owner decision on escape routes (2026-10-25, distiller) added R1205 (G83), R1206 and R1207 (G87); 750 rows grouped in all.

Owner decisions on the for-owner sheet's Q1–Q9 (2026-10-25, distiller) added R1204 (`action:idea.research/route:park`) to G84 and re-targeted R1181 to `action:idea.research/step:assess`; 747 rows grouped in all.

Owner decisions after the 5a audit (2026-10-25, distiller) added 4 decision rows (R1200–R1203) in Part E, G88; 746 rows grouped in all. Rows re-targeted: R690b (`action:change.complete/record:idea.sequence` → `rule:roadmap.relationship`, now in G53).

Pass 4b added 26 decision rows (R1174–R1199) in Part E, G83–G87; 742 rows grouped in all.

Propagation of the owner's decisions of 2026-10-27 (distiller): 6 decision rows added (R1214–R1219; G6, G78, G81, G84, G90); R1178, R1181 re-pointed to `review-research`; R245, R375, R1188, R1193, R1204 `superseded:M2` (park routes; G12 kept as the record of the drop); `information:planning-ledger` and `record:planning-ledger.review` renamed `idea-ledger` with one replace; `review.plan` renamed `review.planning` in every destination and note (`review.plan.dispose`, a retired name, kept as history). Every edit carries `prop:` in the Note.

Pass 3: 716 rows grouped: 95 planning-action rows (G1–G26), 103 held rows (G27–G39: 34 change, 32 review, 2 complete, 15 command, 22 `change › tasks` and `specs`), 422 rule rows (G40–G70), 96 fact, command, information, preamble and profile rows (G71–G82). Verified by `node bin/check-mapping.mjs planning` (no "no distillation group lists it" warning) and by a set comparison of the grouped row ids against the ledger (no duplicates).

A2 (clean-planning-mapping, 2026-11): 1 decision row added (R1221; G93); R140b, R944, R983 re-pointed to `rule:review.isolation` and R601c to `action:change.propose/step:review-solution`; the nine review-sequence rows and R601c moved from Part B (G34, G36) to Part A (G91, G92); R1220 cited by G31; Part F cites the 26 AU12 rows other ledgers hold. Checker: 0 problems, 0 warnings, normal and strict.

#### G89 · `action:<planning action>/record:idea-ledger.review` (decision rows, 2026-10-26)

**Surviving statement.** Every planning action with a Review on a step carries `idea-ledger › review` as a Record: one entry per run, a line per reviewed step (`develop-objective` and `write-intent`; the research, one line per question, only when research was conducted (`review-research`, which absorbed `assess` on 2026-10-27); `write-sequence`, only when the work is a sequence; `what-solution` and `write-meaning`), committed in its final state by the terminal route. The former `check-objective` and `check-solution` steps (G6, G7, G87) are now the Review fields on `develop-objective` and `what-solution`.

**Rows.** R1208, R1209, R1210, R1211, R1212, R1213 (decision:M14, owner 2026-10-26, `docs/review-design.md` D1, D2; review became a step type the same day, so the lines are review steps: `review-objective`, `review-intent`, `review-research`, `review-sequence`, `review-solution`, `review-meaning`). Nothing cut.
