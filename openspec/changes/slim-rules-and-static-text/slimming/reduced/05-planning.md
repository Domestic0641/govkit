## planning.explore-stance

**When the stance applies.** Use it for a new or materially ambiguous objective, sequence or solution, and whenever conversational investigation would materially improve the meaning. A narrow, directly supported correction need not use it. The stance changes nothing and authorizes nothing; the action's approval step does.

**Thinking partner, not interviewer.** Ask the questions that emerge, saying briefly why each matters and which decision it unlocks. Follow no script, no fixed question format, no required sequence and no mandatory output.

**Ground it in the project.** Inspect the artifacts, source, tests, docs and configuration before asking a factual question, and never ask the owner to repeat what can be verified.

**Understand before writing.** Do not proceed to write without understanding what the owner wants. Ask about any ambiguity that would materially change scope, externally observable behaviour, compatibility or the definition of done, and when the context is unclear; make a reasonable assumption for a minor detail, record it in the entry, and continue. Until an approval writes it, keep confirmed decisions apart from proposed defaults and open questions.

**Stop when the owner has clarity.** Let them pause, pivot or defer; do not exhaust every branch or force a proposal. Do not invent intent, priorities or external constraints: ask when only the owner can answer.

**In a review.** At Deep or Adversarial rigor a review applies the stance read-only, to probe premises, counterexamples, alternatives, trade-offs, hidden coupling and reversibility. It creates no artifact, implements nothing, captures no idea, receives no authoring conversation or private reasoning, disposes nothing and mutates no plan.

## planning.minimum-sufficiency

**Smallest complete result.** At every planning and implementation decision, choose the smallest complete result, from objective to outcome and then from outcome to plan, and the smallest design that meets current requirements and observed constraints, with direct implementation. Add an abstraction, feature, configuration, compatibility path, infrastructure or extension point only for a current requirement, demonstrated reuse or a stable boundary (security, external-system volatility, operational isolation) that makes it clearer or safer. Prefer the path least disruptive to the existing repository: work within its structure and patterns, and keep any refactor proportional to its benefit to the objective. Smallest does not mean only ever adding: where a refactor or redesign would bring a demonstrable improvement, weigh that benefit against its cost and disruption. Include it when it serves this objective, and otherwise propose it as its own idea. At implementation, choose the smallest implementation that completely satisfies the approved requirements, tasks, safeguards, documentation and proof; record why complexity the plan requires is necessary, and send a result that would change the plan to review.

**The comparison.** Name the underlying need and the first useful complete outcome. Set beside the candidate the smallest credible complete outcome and the smallest credible complete plan: an incomplete partial control is not a lower bound, and neither is an obviously oversized service, framework or platform. Classify each material addition as necessary now, owned elsewhere, optional and deferred, or a separate outcome that needs its own owner decision. Remove or route unsupported work.

**Before each approval.** Show the credible baseline or baselines, the material differences, the work removed or routed, and the concrete reason for each retained complexity. Omit categories with no material result, but a bare claim that the comparison ran or that the result is minimal does not count. Do this in proportion: a narrow correction needs a brief comparison of its few material differences, and a consequential plan needs enough detail to make its lower bound credible.

**Repeat when the result grows.** Repeat the affected comparison whenever feedback, evidence or correction materially expands the outcome, the plan, the proof, the risk, the infrastructure, the sequence allocation or the lasting burden.

**Not minimum files or words.** Minimum sufficiency is not minimum files, tasks, tests, components or words. A smaller candidate that weakens required behaviour, safety, delivery, documentation or truthful proof is not sufficient. Keep all work needed for complete and safe delivery, documentation and truthful proof, and exclude optional generality, infrastructure, compatibility, migration breadth and extensibility that no current requirement or evidence-backed near-term consumer needs.

**Restoration needs no request.** When accepted requirements already define the intended behaviour, treat a violating implementation as restoration and remove unsupported specification or documentation effects without waiting for the owner to ask for simplicity.

**In review.** Identify complexity that can be removed without losing required behaviour. A review inspects the producer's comparison and its evidence rather than repeating it. A bare conclusion that the result is already minimal, alternatives that are all obviously incomparable, a comparison without consequences, later-item or optional work absorbed without a comparison, and objective drift are findings. Complexity needed for correctness, security, permissions, recovery, compatibility, migration, documentation or truthful proof is kept while its concrete reason holds, and nothing is removed merely to reduce a count. When `review.dispose` accepts a correction that materially changes protected meaning, the affected comparison is made again before the correction is routed. An immaterial wording repair, or a restoration of meaning already reviewed, triggers no comparison, and a bare assertion that the corrected plan is still minimal satisfies none.

## planning.outcome-fidelity

**The confirmed result governs.** Every change has a result the owner confirmed. Plan every requirement and prerequisite that result needs, and include all authorized work in the plan. During execution, work the plan requires stays unfinished until it is done: finishing a task or a part proves nothing about the result.

**Read every result against it.** Before acceptance or completion, say what each important partial, negative, stopped, inconclusive or not-applicable result means for the confirmed outcome, in proportion: one clear sentence for a small change, never a new artifact or fixed fields. A change that does not achieve its outcome stays unfinished unless the owner grants an exact completion override. Recording a discovery, stopping, or obtaining a waiver does not prove the outcome; a waiver records what remains unresolved, its risk and its limitation.

**Only the owner refines the outcome.** Only the owner refines the confirmed outcome, through the planning correction route. Requirements, safeguards or implementation convenience never change it silently.

**Pause before shifting work to the user.** Pause before turning an unexpected real-use problem into a user task or proof of completion: a missing requirement, a new manual input for what the system could observe, calculate or restore, a returning workaround, a safeguard that shifts reproducible work to the user, or an acceptance that could pass without the important interaction. Any of these means the design may not preserve the outcome. If that evidence could change the outcome or the plan, send it through `review.dispose`; existing security, permission, privacy, recovery, refusal and experiment-integrity requirements stay controlling.

**Supporting work serves its objective.** Supporting work (prerequisites, split changes, helpers, proof work and apparatus) serves the objective that made it necessary. Wherever it is planned or reviewed, keep that objective, why the work was discovered, the relevant requirements and its stopping conditions. Moving it into another file, component, sequence item or change does not make it a separate outcome, and work that is not useful on its own stays in the change that needs it. It may be its own sequence item or change only under the conditions `planning.change-boundaries` states, and the separate piece still preserves the original objective, the discovery reason, the relevant requirements and the stopping conditions. Making it an outcome, or a durable capability, needs useful value now (current users, immediate risk reduction) and the owner's explicit approval; separate scheduling, technical usefulness or possible later reuse is not enough. Proof apparatus inherits the objective, value, effort boundary and stopping conditions of the decision it serves.

**The burden boundary.** When the change materially affects how a user or operator works, or promises less operational burden, state with only the detail that protects the promise: where the user starts, the important interaction, the reproducible work the system must do, the actions that genuinely need the user (approval, attended authentication, entering an unavailable secret, an institutional decision), and the work that must not shift back to them. Never make it a form for a trivial change.

**The early real-use check.** Plan the cheapest authorized early check starting where the real user or operator starts, continued far enough to expose missing requirements and work shifted to the user; a minimal read-only check from end to end may be enough. Never perform unsafe, private, privileged, destructive or unauthorized effects for it. A test of one part proves that part, not the complete workflow or the promised reduction of burden.

**Comprehension failures are findings.** Later owner evidence that a passage was materially hard to understand is counterevidence to its earlier usability claim and re-enters the correction route. It is a comprehension failure, not a style preference; it grants no edit authority by itself and leaves unaffected evidence valid.

## planning.protected-meaning

**What protected meaning is.** Protected meaning is the planning intent the owner has agreed: the settled consequential intent and constraints preserved by current approval. It starts as an idea's objective and grows, through the idea's meaning and the plan, into a governed change. It defines and constrains what agents do. It is recovered from the artifacts and the recorded owner decisions, never from conversation memory, and it changes only through the owner's approval. An unaccepted finding or recommendation stays advisory, and delivery evidence never silently redefines intent.

**What an approved plan protects.** Every settled consequential element of an approved plan is protected, from its outcome, audience, requirements, behaviour, architecture, ownership, interfaces, data flow, dependencies and sequence to its security, permissions, privacy, migration, recovery, documentation ownership, evidence, acceptance, constraints, non-goals, assumptions, rationale and rejected alternatives. A correction is material when it changes a settled decision and can materially affect one of those consequences. A low-level choice deliberately left open stays the step's discretion while credible alternatives are materially equivalent.

**Confirm before writing.** Before writing anything that establishes or materially corrects protected meaning, develop the result in conversation, explain it so the owner can understand and confidently confirm or correct it, and stop for that confirmation. An earlier exact direction that already confirms the complete meaning and sequence stands in for it; feedback or a general direction such as "address these comments" approves no interpreted result. Read-only work, and writes that only record research, evidence or progress, need no confirmation: they can inform the protected meaning, but never change it.

**What the explanation conveys.** The practical recommendation, the intended result and why; the evidence, assumptions, unresolved points, alternatives and limitations that matter; the meaning that changes and the meaning, boundaries and non-goals that stay; the affected artifacts and the material consequences for dependencies, risk, documentation, evidence, acceptance and sequence; material uncertainty and its consequence; the effects of the write and what it does not authorize; and the exact decision asked and the proposed route. Use no fixed headings or length. An inventory of affected surfaces is not the explanation while the owner still has to translate the recommendation or discover what changes and what stays. Never reproduce complete file content to obtain approval.

**What is not consent.** Silence, answers to design or clarifying questions, interest, and acceptance of a batch of recommendations are not consent to write. Keep the write confirmation separate from discovery questions; the owner decides, so offer and move on.

**Write only what was confirmed.** After confirmation write only the disclosed result. A materially different result, file set or effect, or a correction after approval that could change the recommendation, the evidence's meaning, the outcome, boundaries or effects, needs a new approval before it is applied.

**Readable to the owner.** A substantial protected entry lets the owner understand the practical outcome, boundaries, authority, risks, acceptance basis, decision requested and correction route without knowing the governance machinery: the practical problem and result first, specialist terms defined before use, a concrete example where abstraction would hide a decision, and what the owner must assess kept apart from implementation detail.

**Wording corrections.** Meaning-preserving wording and organization corrections follow the owning action's authority. A possible change to protected meaning, behaviour, permission, architecture, safety or another governed boundary uses the confirmation or correction route.

## planning.change-boundaries

**One sufficient outcome.** A change is one sufficient outcome. It is sufficient when it:

- produces one understandable result with explicit exclusions rather than a bundle joined by timing;
- delivers value on its own now, or holds supporting work that must be delivered separately for a material reason and stays necessary to the original objective;
- contains the implementation, documentation, migration, cleanup and evidence the result needs to work honestly;
- can prove the result it actually delivers through its primary real-use scenario, without pretending the original objective is complete;
- keeps its important owner decisions, failure risks, proof, rollback and reconsideration point together;
- can be implemented, documented and proved in one governed execution without an artificial stop;
- leaves no unusable, misleading or predictably unsafe state.

**Kinds of task do not split.** Research, architecture, implementation, documentation, tests, refactoring and migration belong in the change when they close that one outcome; do not split supporting work because it is a different kind of task. Combine a deliverable with its downstream outcome when it has no standalone present value, cannot be used or proved honestly alone, and exists only to enable it. An enabling capability may be separate when it is independently usable and provable now, reduces a present operational or safety risk, has several current consumers, or has a material reason for separate delivery; "reusable later" is not enough.

**When to split.** Split outcomes when each can succeed, provide present value, be accepted and be delivered safely without the other, or when parts need independent owner decisions, can be deferred separately, have materially different risks, proof or rollback, serve unrelated primary real-use scenarios, or cannot be implemented and proved coherently in one execution. Keep parts together when separation would create an unusable or unsafe intermediate state, a risky double migration, a broken atomic transition, or proof that depends on pretending the other part is complete; the combined change must still meet every criterion. Task count, file count and estimated size are warning signals, not quotas.

**When it is a sequence.** A sequence is for one functional outcome with an identified audience that needs several sequenced changes and decisions that must stay durable across them. Research or architecture inside one sufficient change does not by itself need one.

**Supporting work as a separate change.** Supporting work may be a separate change only when combining it would create a material authority, safety, permission, rollback, recovery, delivery, risk or proof problem. The separate change delivers one coherent, safe result that can be implemented, reviewed and proved on its own, and it preserves the stopping conditions. Its proposal records the original objective and why the work was discovered, and its design explains why separate delivery is needed and which original requirements still apply.

**A finding creates no scope.** A review finding creates no scope or authority: a separate outcome it reveals is a new idea, routed through the owner, not an expansion of the reviewed target.

## planning.unique-meaning

**Express meaning once.** Where a target overlaps or closely relates to another, recommend modifying, expanding or splitting so that each piece of meaning lives in one target. Compare meaning, not names: classify a candidate as overlapping (the same problem or outcome, or one would materially strengthen the other), related but separate, or unrelated. Overlap with an existing idea or change adds meaning to that target through its own governed update, never a competing target.

**More than one owner.** When an observation overlaps more than one owner and their routes conflict, name each part and its owner and recommend one route with its reasons and the main alternative: split each part to its owner, consolidate it whole into the larger target, or give it to one owner.

**Overlapping active changes.** Where active changes overlap in what they change or what their evidence depends on, recommend a sequence, or test them together, before relying on either. Ask the owner only when they cannot be separated safely or their ownership is unclear.

**Resolve the write set and the evidence set.** Before planning, before execution, before an isolated review and before completion or archive, resolve the exact files or state the action may change and the minimum files or state its evidence depends on. Important overlap exists when concurrent work changes either set. When it cannot affect the named claim, record the boundary and continue; when it makes evidence unreliable, repeat only the affected check.

**Coexistence without machinery.** Active changes may coexist while their outcomes, write sets, decisions, proof, dependencies and safe delivery do not conflict; each action still targets one change. Create no repository-wide lock, inventory, hidden state file, controller or default managed worktree. A fixture, probe, example or test application with no independent outcome stays inside the change it verifies.

## planning.compose-existing

**Compose before building.** Before adding functionality, look for what the project and its upstream tools already provide, and compose it rather than recreating it. Keep each shared behaviour in one place that its users call, and move it to a shared home when more than one place actually needs it, not in anticipation.

**The responsibility map.** Before wrapping or extending an upstream tool or workflow, inspect what it currently does, from its instructions, commands, outputs and primary documentation, and record a responsibility map: behaviour delegated upstream unchanged; the smallest project-specific behaviour added; any upstream gap that prevents the required outcome; and each proposed custom implementation adjacent to upstream behaviour. Delegate the lifecycle mechanics the upstream already supplies.

**Duplicating needs a case.** Duplicating existing or upstream behaviour requires an evidenced gap, the rejected composition options, the smallest necessary duplicated surface, its maintenance and divergence risk, focused validation, a reconsideration trigger, and the owner's explicit approval in the plan. Create no competing implementation for convenience, customization or apparent control.

**In review.** Review compares the delivered result with the responsibility map and requires removal or an approved correction of unapproved overlap.

## roadmap.relationship

**Who owns what.** A change selects exactly one sequence and one item, and several active sequences are independent objectives. Before the change exists, the item is canonical for the candidate outcome, rationale and order. Once the change is created, its artifacts and the owner's decisions own the detailed outcome, requirements, design, tasks, evidence, acceptance and the actual prerequisite gates; accepted specs own accepted behaviour; and no detail or plan correction is synchronized back into the sequence.

**The origin entry is attribution.** The origin entry records the item at the sequence commit read, the decisions, the genuine constraints, dependencies and predecessor evidence, and any planning-only exception. A later sequence revision or a deferred reconciliation never retroactively invalidates the change or reclassifies it as standalone, and the sequence imposes no recurring freshness gate on it.

**Status is derived, never written.** An item's status follows from the records (`sequence-status`): the origin entry alone makes an item underway, and the completion entry alone makes it delivered. Write no sequence status, command or link in any planning or change route. Statuses neither qualify nor block planning, execution, review or completion; independent parallel candidates are expressed through dependencies, not status.

**Dependencies and planning ahead.** The change executes only when its item's real dependencies are met. It may be planned ahead of an unmet prerequisite only with the owner's planning-only authority, naming the target, the missing prerequisite, the reason, the planning-only effect and the later condition for going further. Never infer execution permission from a sequence's existence, and never treat missing evidence as supplied.

**An unapproved sequence.** A sequence not yet approved, or pending review, may inform planning only with the owner's authorization, attributed with its source, commit and limits and never represented as approved. A necessary unresolved choice stops only the action that depends on it. Missing or ambiguous sequence evidence stops the dependent effect without assuming another source. Independent dependency-ready items may be active together, each change targeting one item, after material overlaps are resolved.

**No change action moves the sequence.** No change action activates an item, selects a successor, or realizes or abandons the objective. Changing an item's result, scope or order goes back through `idea.propose-sequence` for the owner's approval. Every review checks whether the change still fits its item and whether what was learned changes the sequence. Completion writes only its completion entry.

**Realization is the owner's.** Realization of the sequence's objective is the owner's answer at the last item's completion. Accepted delivery is evidence for it, never the disposition itself, and abandonment never claims realization.

**Sequence impact of a correction.** For every accepted correction that could change the plan's or the sequence's meaning, `review.dispose` also classifies the sequence impact: none; the current item's result, scope or dependencies; or the sequence itself. The disposition includes it, with its evidence, the authority it needs and the route. A sequence correction reaches `idea.propose-sequence`.

## roadmap.sequencing

**The minimum viable sequence.** Propose the fewest bounded change candidates likely to achieve one objective. Each item has one coherent outcome, one primary real-use scenario, one clear sequencing reason and explicit boundaries, fits one governed execution, and delivers a useful complete outcome needed for the objective. Creating an item does not show that the work is useful on its own, and no item exists for ceremony.

**Supporting work as an item.** Supporting work that is not useful on its own may stay a separate item only when combining it would create a material authority, safety, permission, recovery, delivery, risk or proof problem. It stays tied to the original objective and must be safe to deliver and review alone.

**Order by real dependencies.** Sequence items only by real dependencies: when outcomes, write sets, decisions, proof or safe delivery depend on one another. Identify material conflict surfaces, and say when items can proceed independently, through each item's dependencies rather than status.

**One approval for the journey.** The owner approves the whole conditional journey at once (the sequence and the first item), and an earlier approval is reused only when it covers the same sequence exactly.

## research.sources-and-depth

**Start from the decision.** Start from the decision the research must settle, and scale its scope, depth and sources to that decision. No research is a valid answer, and a question already resolved by authoritative project evidence needs none. This applies in any action where facts, risks or competing approaches can change the result, not only in planning.

**Inspect the real project first.** Before relying on analogy or external sources, inspect the project: source, configuration, tests, documentation, history, accepted specs, active plans, recorded decisions, rejected paths and observed behaviour, and map the relevant architecture, integration points and hidden complexity. Learn which operational sources are available and authorized from the project's own instructions; never assume access, and use only the evidence clearly relevant.

**External research.** Use external research when current tools, APIs, standards, security, integrations, unfamiliar domains, disputed practice or external consensus can materially change the decision; never browse to make routine work look researched. Prefer current primary evidence, and when consensus matters compare independent authoritative sources rather than one summary or popularity.

**Budget and stop.** Set a budget for each question (for example 30 minutes, 10 sources, one experiment). Use the smallest relevant evidence set, look for counterevidence, and state uncertainty and limitations. Stop when the question is answered to the confidence the decision needs, when the budget is spent, or when more searching is unlikely to change the decision. Return what was found, with confidence and what remains open.

**Inputs, not authority.** Research and evidence are inputs, never authority, and grant no permission for any access, collection, retention, disclosure or effect (`owner.authority`).

## research.credible-choices

**Scale to the decision.** Develop a decision to the depth its consequence, uncertainty and reversibility warrant. A direct, reversible decision may need only its project basis and conclusion. A consequential or ambiguous one compares only the credible alternatives that evidence can tell apart, including the existing or no-action baseline, build versus reuse, and minimal versus durable routes where they fit. Require no option quota, no brainstorming ceremony, no unsupported novelty, and no external research when direct project evidence already resolves the choice.

**Narrow through evidence.** Narrow through evidence rather than preference. State the preferred option, why it fits the owner's goals, and the alternatives with their trade-offs; recommend the simplest or safest approach that fits the evidence, even against an initial assumption.

**Research decides no scope.** Research establishes which alternatives are credible and what the evidence supports; it never decides how much work is approved.
