# Shared rule candidates from the Change Initiate sources

Derived in pass 3 from `ledger.md`. One heading per proposed rule. Each gives the rule in condensed prose with its conditions and exceptions, the actions that apply it, why it matters to the agent's judgment, and the rows it comes from. `rules/` is not edited here; a later pass merges candidates across workflows.

## rule.explore-stance

**Rule.** In an owner dialogue, be a thinking partner, not an interviewer: curious rather than prescriptive, opening several threads rather than funnelling, visual (plain-ASCII diagrams when they clarify), adaptive, patient, and grounded in the actual repository. Before asking a factual question, inspect the relevant specs (in full, with scenarios, before judging what is covered), source, tests, docs, configuration and history; never ask the owner to repeat what you can verify, and state a limitation when evidence is missing or conflicting. Resolve the next blocking decision before its dependent details and revisit downstream assumptions when an earlier answer changes. Ask one focused, consequential question at a time and say which decision it unlocks; batch only when the owner asks. Offer grounded recommendations with alternatives and trade-offs, and never invent the owner's intent, priorities or constraints. Challenge assumptions, including your own; don't fake understanding; don't rush; don't force structure. Keep the record in the conversation, separating confirmed decisions from proposed defaults and unresolved questions: silence and accepted answers are not permission to write. Stop asking when the owner has enough clarity and let them pause, pivot or defer. The stance is read-only: it reads, searches and runs read-only commands without confirmation, but never implements, never changes workflow configuration, and creates no artifact; it returns facts, alternatives, recommendations, uncertainty and limitations to the governing action, which alone decides the route, obtains approval and writes. Whenever the dialogue develops factual claims, alternatives or a recommendation, the research and decision rules apply proportionately; a question already resolved by authoritative project evidence needs no research. Project context and artifact rules are constraints to follow, not content to copy into the conversation or any artifact.

**Applied by.** `change-initiate.frame-objective`, `change-initiate.propose-meaning`, `roadmap.frame`, `roadmap.propose`, `improvement.frame`, `improvement.propose`, and any review that composes a read-only probe.

**Why it matters.** The owner's intent is the input to everything downstream; questions that are unnecessary, batched or ungrounded lose it, and a write made from an answer the owner never approved loses the owner's authority.

**Rows.** R26, R41, R43, R365, R366, R369, R375, R376, R377, R378, R379, R380, R381, R382, R383, R384, R385, R386, R387, R389, R390, R391, R392, R393, R394, R397, R399, R408, R411, R416, R417, R418, R419, R422, R423, R424, R425, R428, R429, R430, R431.

## rule.confirm-before-durable-write

**Rule.** Develop the result in conversation first. Before the first write, explain it so the owner can understand and confidently confirm or correct it: state the intended result; distinguish direct evidence, assumptions, recommendations and unresolved points; identify the result's owner, boundaries and effects; name the file or files that will be written; say what the write creates or changes, which later effects it does not authorize, and any material alternatives, consequences, uncertainty or limitations; state material uncertainty and its consequence and name the exact decision being asked for. Introduce the practical problem before internal machinery, define any specialist term where it is first needed and connect it to the owner's decision, use a concrete example where abstraction would hide a decision, and separate what the owner must assess from implementation detail. Adapt structure and length to the owner and to the result's complexity, novelty, risk and consequence; stay concise for a simple case without omitting material meaning from a complex one; never copy a template or reproduce whole file content to get approval; an inventory of affected surfaces is not enough if the owner still has to work out the recommendation or what stays stable. Then stop for explicit confirmation: ask a direct question and wait for the owner's answer; answers to design or clarifying questions, interest, or agreement to revisit are never consent; "address these comments" is not confirmation; an earlier direction satisfies the gate only when it already covers exactly this result and sequence. Revise when the owner corrects. After confirmation write only the disclosed result, report what was written and any limitation, and preserve the confirmation's source in the normal record (no separate confirmation artifact). A materially different result, file set or effect needs a new confirmation. Confirmation authorizes only the named write: no implementation, external effect, acceptance, completion or later phase.

**Applied by.** `change-initiate.frame-objective` (Approval 1), `change-initiate.propose-meaning` (Approval 2), `change-update.revise`, `roadmap.frame`, `roadmap.propose`, `improvement.frame`, `improvement.propose`, `change-review.review` (acceptance).

**Why it matters.** Meaning is made in conversation and written once approved (D1); this is the gate that keeps the written artifact equal to what the owner actually decided, and keeps a planning approval from leaking into implementation authority (D12).

**Rows.** R25, R56, R57, R313, R314, R315, R316, R317, R318, R319, R320, R321, R324, R325, R326, R338, R342, R343, R345, R368, R410, R420.

## rule.explain-protected-meaning

**Rule.** When an approval would establish or change protected plan or roadmap meaning, extend the ordinary pre-write explanation with: the practical recommendation and why; concrete before-and-after meaning for each intended change; the proposed protected meaning and intended outcome; the meaning, boundaries and non-goals that stay unchanged; the governing roadmap objective and item or the standalone objective; the affected artifacts and the direct roadmap, dependency, risk, evidence and acceptance consequences; the exact planning effects and the proposed lifecycle sequence. Shape the emphasis around the decision owner: for a change, the problem, explored direction, important design decisions, proposed outcome, boundaries and acceptance approach; for a roadmap, the objective, sequencing rationale, dependencies, boundaries and next usable states; for a review correction, before-and-after terms for every correction, affected surface and consequence. This pre-write duty is distinct from any later editorial pass over artifacts.

**Applied by.** `change-initiate.propose-meaning`, `change-update.revise`, `roadmap.propose`, `plan-review.review` and `roadmap.review` when they propose a correction.

**Why it matters.** The owner does not read planning artifacts (principle 14); this explanation is the only place the solution's meaning is approved.

**Rows.** R53, R328, R329, R330, R331, R332, R333, R334, R335, R340.

## rule.minimum-sufficiency

**Rule.** At each planning decision choose the simplest complete result through OBJECTIVE, BASELINE, CHALLENGE, RECONCILE, proportionately: a narrow correction needs only a brief comparison; a consequential plan needs enough detail to make its lower bound credible. OBJECTIVE: identify the underlying need, the governing roadmap or standalone objective, the current boundary, and the first useful complete outcome; say how to show it works and what counts as done; help the owner settle these from what is known, asking only questions that would change the plan. BASELINE: the smallest credible complete outcome that advances the objective, and the smallest credible complete plan that safely and truthfully delivers it; an incomplete partial control is not a lower bound, nor is an obviously oversized service, database, framework, registry or platform. CHALLENGE: compare the candidate with both baselines across behaviour, architecture, state, specifications, documentation, infrastructure, compatibility, recovery, migration, environment coverage, operating burden and proof, preserving correctness, security, permission, safe delivery, cleanup and truthful evidence. RECONCILE: classify each material addition as necessary now, owned elsewhere, optional and deferred, or a separate consequential outcome needing its own owner decision; remove or route unsupported work; for retained complexity name the current requirement, safeguard, delivery, compatibility, migration, recovery, documentation or proof obligation that makes the smaller route incomplete. Before asking approval show the credible simpler approach and why the recommendation is preferable; a bare claim that the procedure ran or the result is minimal does not satisfy it. Repeat only the affected comparison when feedback, evidence or correction materially expands the outcome, plan, proof, compatibility, infrastructure, state, recovery, environment coverage, operating burden, roadmap allocation or lasting maintenance. No fixed number of alternatives or checklist artifact. Minimum sufficiency is not fewest files, tasks, tests or words; a smaller candidate that weakens required behaviour, safety, delivery, documentation or proof is not sufficient. Useful excluded work is recorded only through a separately authorized improvement or roadmap route. Later-item work returns to its owner. Where each action applies it: Roadmap Develop to its sequence; `frame-objective` to the objective and outcome; `propose-meaning` to the outcome and the plan; Plan Review independently challenges both comparisons and rejects bare minimality, incomplete or oversized alternatives, later-item absorption and unexplained complexity (for a roadmap-origin plan it checks captured origin and prerequisites without re-checking strategy fit); Execute applies the plan-relative part to each implementation addition and routes a plan-changing result through review and update; Change Review compares delivery with the objective and plan and distinguishes overbuild, plan defects, roadmap defects, necessary complexity and a proposed separate outcome.

**Applied by.** `change-initiate.frame-objective`, `change-initiate.propose-meaning`, `roadmap.propose`, `plan-review.review`, `roadmap.review`, `change-execute.run`, `change-review.review`.

**Why it matters.** It is how the kit keeps changes small without making them incomplete; the comparison, not the conclusion, is what the owner and the reviewer can check.

**Rows.** R46, R47, R127, R203, R204, R205, R242, R243, R244, R245, R246, R247, R248, R250, R251, R336.

## rule.sufficient-change

**Rule.** A change that delivers its own outcome must meet all of: a coherent outcome (one understandable result with explicit exclusions, not a bundle joined by timing or convenience); useful now or necessarily separate; everything needed to succeed (implementation, documentation, migration, cleanup and evidence); honest proof by its primary real-use scenario without pretending the original objective is complete; coherent decisions and risk (owner decisions, failure risks, proof, rollback and reconsideration point belong together); one governed execution without an artificial intermediate stop; safe delivery leaving no unusable, misleading or unsafe state. Supporting work delivered separately for a material reason must meet them too for what it actually delivers. A change may include research, architecture, implementation, documentation, tests, refactoring and migration when needed to close its one outcome; don't split by kind of task; don't add generalized infrastructure or future extensibility. Combine a deliverable with its downstream outcome when it has no standalone present value, can't be used or proved without that outcome, and exists only to enable it (a private helper, the workflow's documentation and its regression check belong with the workflow); an enabling capability may be separate only when independently usable and provable now, reducing a present risk, having several current consumers, or when the supporting-work rule gives a material reason; "reusable later" is not enough. Split outcomes when each can succeed, provide present value, be accepted and be delivered safely without the other, and split when parts need independent owner decisions or deferral, have materially different failure risks, proof, rollback or reconsideration points, serve unrelated primary scenarios, or can't be implemented and proved in one execution; keep parts together when separation would create an unusable or unsafe intermediate state, a risky double migration, a broken atomic transition, or proof that pretends the other part is done. Task, file and size counts are warning signals, not quotas.

**Applied by.** `change-initiate.frame-objective`, `change-initiate.propose-meaning`, `roadmap.propose`, `plan-review.review`, `roadmap.review`, `change-review.review`.

**Why it matters.** It decides whether what the owner is approving is one deliverable change or several, which governs everything from proof to safe delivery.

**Rows.** R21, R258, R259, R260, R261, R262, R263, R264, R265, R266, R267, R268, R269, R270, R271.

## rule.supporting-work-tied-to-objective

**Rule.** Supporting work (prerequisites, split changes, optional reports or helpers, and proof work such as fixtures, validators, scorers, recovery, proof venues and evidence-only helpers) continues to serve the objective that made it necessary and inherits its objective, practical limits, decision value, effort boundary and stopping conditions. Preserve that objective, why the work was discovered, the relevant requirements and the stopping conditions wherever the work is planned or reviewed; moving it to another file, component, roadmap item or change does not make it a separate outcome. It may need its own item or change only when combining would create a material authority, safety, permission, rollback, recovery, coherent-delivery, risk or proof problem; the separate piece must deliver one coherent, safe, honestly provable result, its proposal records the original objective and discovery reason, and its design explains why separate delivery is necessary and which original requirements still apply. Making supporting or proof work its own outcome is a different decision: it needs useful value now (current users, immediate risk reduction) and explicit owner approval; scheduling, technical usefulness or possible reuse is not enough. Reconsider the boundary when proof proposes a persistent service, privileged helper, new configuration or credential surface, build pipeline, backup or recovery integration, reusable CLI or API, or its own install, upgrade or removal lifecycle; these call for reconsideration and evidence of an unmet need, not automatic prohibition.

**Applied by.** `change-initiate.frame-objective`, `change-initiate.propose-meaning`, `change-initiate.author`, `roadmap.propose`, `plan-review.review`, `change-review.review`.

**Why it matters.** It stops helpers and proof apparatus from quietly becoming products of their own, and keeps a split change answerable to the objective it was split from.

**Rows.** R49, R123, R184, R207, R208, R253, R254, R255, R256, R257.

## rule.change-versus-roadmap

**Rule.** Use a roadmap when one functional objective needs multiple sequenced changes and durable strategy across them. Research or architecture inside one sufficient change does not by itself require a roadmap.

**Applied by.** `change-initiate.frame-objective`, `roadmap.frame`, `improvement.frame`.

**Why it matters.** It is the test for the `strategy.needed` route (D6): sending a single change to Roadmap Develop wastes the owner's time; framing a sequence as one change loses the strategy.

**Rows.** R272.

## rule.read-current-strategy

**Rule.** When strategy is needed, read it from the verified published default tree; topic roadmaps and local `main` are historical snapshots, not a current-view fallback. A missing or ambiguous identity, ref or object stops only the strategy-dependent action. Refresh the source before publication or the one-time completion reconciliation; don't synchronize topic checkouts. Publication establishes shared bytes, not completed review, owner approval, accepted sequencing, satisfied dependency or effect permission: report the actual review and approval state when using decision-bearing strategy. Pending strategy may inform only owner-authorized provisional planning, with its source, checkpoint and limits recorded; a necessary unresolved choice stops the dependent action. The owner may explicitly designate reviewed unpublished input, which stays attributable and unpublished. Neither route adds recurring freshness gates to an initiated change.

**Applied by.** `change-initiate.frame-objective`, `roadmap.frame`, `change-complete.integrate`, `improvement.frame`.

**Why it matters.** Framing against a stale or unreviewed roadmap misstates the objective's origin and the authority behind it.

**Rows.** R274, R275.

## rule.roadmap-item-to-change

**Rule.** Before initiation, strategy owns candidate outcomes, rationale and sequencing. Initiation captures the verified roadmap, item and source checkpoint, the item's decisions, real interfaces, constraints, dependencies and predecessor evidence in the change. After initiation the change's artifacts and authentic owner decisions own the detailed outcome, requirements, architecture, tasks, evidence, acceptance and actual prerequisite gates; origin is attribution, not a second lifecycle cursor; a later roadmap revision does not retroactively invalidate initiated meaning; don't mirror plan detail back into strategy, and Initiate does not assess or disposition roadmap consequences. Proposed and Done are informational snapshots; legacy Ready/Active labels and historical next-command fields neither qualify nor block planning, execution, review or completion; express parallel candidates through dependencies, not labels. A stale Proposed item with real prerequisites and owner authority may be planned; a legacy Ready label cannot satisfy a real dependency. Planning before a genuine prerequisite needs the exact target, the missing prerequisite, the reason, planning-only authority and the later dependent-effect condition; never infer execution permission or launder missing evidence. Initiate writes no roadmap status, command or link, repairs no stale state, activates no item, chooses no successor; Execute makes no phase-caused roadmap write; Complete may write only the origin item's Done entry. Independent strategic corrections are separate Roadmap Develop work; no planning checkpoint includes roadmap bytes.

**Applied by.** `change-initiate.frame-objective`, `change-initiate.author`, `change-update.revise`, `change-complete.integrate`.

**Why it matters.** It keeps one authority per layer: the roadmap for strategy, the change for its own meaning, with the join recorded once as origin.

**Rows.** R58, R73, R74, R276, R277.

## rule.inspect-packets-and-roadmaps

**Rule.** Before a packet is proposed or a plan or roadmap is composed: scan the title and summary of every active improvement packet in both classes, plus active roadmap items and active changes; read in full only those whose meaning plausibly overlaps the objective; compare meaning, not names, and classify each as overlapping (same problem or outcome, or one would materially strengthen the other), related but separate, or unrelated, by judgment rather than a similarity classifier; record the candidates compared and the reason for each conclusion in the consumer's record (for a change, `objective.md`), and keep the comparison in the conversation before any write, including when overlap is unclear. For a packet, overlap with an active packet means an enhancement, never a competitor; overlap with an active roadmap item or change is reported to that owner. When the work clearly overlaps more than one owner with conflicting routes, name each part and its owner, recommend split, consolidate or one owner with reasons and the main alternative, and stop for the owner or Roadmap Develop; it is a strategic decision; write nothing. When overlap is unclear, stop for the owner with the comparison, recommending a route when the evidence supports one; write nothing. For project-owned work, inspect only roadmaps that could materially apply, comparing objective, audience, next usable state, boundaries, dependencies and overlap; report a credible fit and recommend Roadmap Develop; if several fit or the relationship is uncertain, stop for the owner's or Roadmap Develop's selection.

**Applied by.** `change-initiate.frame-objective`, `roadmap.frame`, `improvement.frame`.

**Why it matters.** It prevents a second packet, change or item for the same problem and surfaces the owner's routing decision before anything is written.

**Rows.** R22, R113, R279, R280, R281, R282, R283, R284, R285, R286, R287.

## rule.packets-are-advisory

**Rule.** An improvement packet is advisory input. Consume its evidence, research, brainstorming, background, alternatives, architecture and phasing as planning input, revalidate their current applicability and avoid duplicate exploration, but never treat packet content as approved strategy, requirements, design, plan, implementation, acceptance, release, publication or deployment scope, or as authority. A fit recommendation starts nothing; a packet never promotes itself; only the owning workflow's approved plan or roadmap authorizes the packet's dispositions; deferral leaves it active.

**Applied by.** `change-initiate.frame-objective`, `change-initiate.propose-meaning`, `roadmap.frame`, `roadmap.propose`, `improvement.capture`.

**Why it matters.** A well-written packet reads like a decision; the agent must still take the decision with the owner.

**Rows.** R172, R295.

## rule.disposition-used-packets

**Rule.** When a plan or roadmap uses any part of an active packet's substance, disposition that packet in the same planning checkpoint; the approved plan must name each used packet and its intended result, and an unnamed use returns to approval before the plan is written or the packet changed. Fully used: archive it intact with `disposition.md` and link it from the plan. Partly used: keep it active and reconcile the whole packet, not an appended update: re-read `improvement.md` and any `evidence.md` or `support-brief.md` against the current repository; recheck each claim, evidence item, option and recommendation, keeping what is true, correcting what changed, removing what is obsolete or delivered elsewhere; integrate new substance into the existing sections; add or update `Taken on elsewhere` naming each roadmap item by anchor link or each change by its identity (not a bare active path), what each took on, and leaving the rest to describe only what remains; keep the slug and path; apply the privacy and approved-to-written fidelity rules to the whole rewrite; the approval summary says what is taken on, removed and corrected. Related but unused, deferred or unrelated: leave unchanged and record the judgment in the scan record. Using substance while leaving the packet unchanged is not an option. Before the planning work integrates, compare each used packet on the default branch with the planning base; if it changed, stop and reconcile again. Packets stay advisory throughout.

**Applied by.** `change-initiate.author`, `roadmap.author`, `improvement.capture` (enhancements).

**Why it matters.** A packet that was used but left active will be proposed again; one archived without the plan naming it loses the owner's decision.

**Rows.** R78, R115, R173, R289, R290, R291, R292, R293, R294, R296, R297, R298, R299, R300.

## rule.check-duplication

**Rule.** Only when creating a new canonical change, improvement or roadmap identity: before the first branch, worktree, scaffold or collection write, obtain a complete bounded read-only observation of the default branch, live branch heads, open PR heads and the active and archive marker paths for that kind and identity (the `target-creation-check` helper). A clean result is evidence, not permission to create, adopt, resurrect, check out or publish. Present any exact active, archived, branch or PR match with its revisions and stop creation pending the owner's informed reuse, checkout or disposition decision; never silently resurrect an archived identity. Report materially similar, differently named work for the owner's judgment without inventing a similarity classifier. Before relying on an earlier observation recheck what it depended on; changed or unverifiable dependencies invalidate the clearance, time alone is not freshness, and incomplete coverage stops creation. With complete coverage and no duplicate, continue the workflow's own gates, keeping local and remote evidence separately attributable; the check creates no lifecycle decision, standing network dependency or permission, and never polls, fetches, moves refs or checks out a remote-only match. An existing target's continuation needs no scan.

**Applied by.** `change-initiate.frame-objective` (the decision on a collision), `intake.start` or the runtime at worktree creation (D9), `improvement.capture`, `roadmap.frame`.

**Why it matters.** Two changes for one identity, or a resurrected archived one, split the owner's history; the owner decides reuse, not the agent.

**Rows.** R64, R135, R303, R306, R307, R308.

## rule.resolve-overlap

**Rule.** Before planning, execution, isolated review, and completion or archive, resolve the exact files or repository state the action may change and the minimum files or state its validation, review, acceptance or completion evidence depends on. Important overlap exists when concurrent work changes either set. If it cannot affect the named claim, record that boundary and continue; if it makes evidence unreliable, repeat only the affected check; if the work cannot be separated safely, sequence it or return one owner decision. Create no repository-wide lock, inventory, hidden state file, controller or default managed worktree.

**Applied by.** `change-initiate.frame-objective` (at the level of the areas an objective touches; see C1), `change-initiate.author`, `change-execute.run`, `plan-review.preflight`, `change-review.preflight`, `change-complete.integrate`.

**Why it matters.** It decides whether two pieces of in-flight work can proceed in parallel or one must wait, before either invalidates the other's evidence.

**Rows.** R301, R302.

## rule.develop-credible-alternatives

**Rule.** Scale decision development to the consequence, uncertainty and reversibility of the decision. A direct, reversible decision needs only its project basis and conclusion. A consequential or ambiguous one develops only the credible alternatives the evidence can distinguish, including the existing or no-action baseline, build versus reuse, and minimal versus durable routes when they genuinely fit. External knowledge is useful when it can add, change or reject an alternative or challenge a premise; choose source classes by the claim: official documentation, standards, source and changelogs establish bounded normative or upstream behaviour; independent empirical work supports effects only within its studied conditions; user research, issue trackers, forums and practitioner communities expose lived needs, failure modes, edge cases and hypotheses but establish neither general truth nor local proof. For each material source preserve its role (discovery, factual support, practice signal, user evidence, counterevidence) and what it affected. No brainstorming ceremony, option quota, unsupported novelty, or external research when direct project evidence already resolves the choice. Research establishes which alternatives are credible and what the evidence supports; it does not decide how much work is approved: that is the minimum-sufficiency decision, and the governing action keeps approval and write authority.

**Applied by.** `change-initiate.propose-meaning`, `research.run`, `roadmap.propose`, `improvement.propose`.

**Why it matters.** It keeps the number of alternatives proportional to the decision and keeps evidence from being mistaken for a decision.

**Rows.** R434, R435, R436, R437, R438, R439, R440.

## rule.preserve-confirmed-outcome

**Rule.** For every governed change, explain what each important partial, negative, stopped, inconclusive or not-applicable result means for the confirmed outcome, and include in the plan the requirements and prerequisites needed to achieve that outcome. (The owning text, "Preserve the confirmed outcome through delivery", is outside this source set; this candidate records the pointer so the rule is merged from the execution and review conversions.)

**Applied by.** `change-initiate.author`, `change-execute.run`, `change-review.review`, `change-complete.integrate`.

**Why it matters.** Finishing tasks is not achieving the outcome the owner approved.

**Rows.** R252.
