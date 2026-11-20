# The trial text of the rules

One section for each rule whose Statement the trial changes. `tools/build.mjs` puts each into the trial kit's `framework.md`. A rule with no section here is unchanged in the trial kit. [`../table/`](../table/) gives the placement of every sentence of the originals.

## routing.close-with-a-trace

**What closing is.** An idea is closed by a disposition entry in its ledger: absorbed (another idea or a change deliberately took its content), withdrawn (the owner dropped it), or superseded (other work covered its content or made it no longer matter). The idea's own action writes it when the owner chooses **withdraw** or **route elsewhere** at its approval stop. These two options are called the escapes.

**Primary first, then close.** The trace table can be filled only after the target that takes the content has committed it. So the content moves first, in the primary idea's own action, and the closing comes to this idea as a follow-up for it. A **route elsewhere** taken before the content has moved writes no disposition.

**The trace table.** Closing needs the trace table of the disposition template, filled: one row for every part the idea has, and against each row where the part now lives, as a target and a commit, or "dropped, owner approved".

**Empty cells.** Any empty cell keeps the idea open: the closing route is not taken. "Dropped, owner approved" is written only for a part the owner approved dropping at this stop, where the whole table is shown.

**Other open items.** Settle every other open item of the idea before it closes, and record each one in the "Other open items" of the disposition entry:
- each open follow-up for the idea: `done`, `drop` with the owner's words, or `point` to the idea or change that took the content (`routing.follow-up-outcomes`, "Closing an idea");
- each unconfirmed follow-up the idea raised: confirmed or dropped by the owner (`routing.follow-up-outcomes`, "The closing rule");
- each open review line: added as a follow-up for the target it now belongs to, or dropped with the owner's words.

This holds for every closing outcome. An idea that becomes a change, or whose sequence is realized, needs no trace, because the change or the delivered sequence carries its content; its open items are still settled at the stop that closes it.

**Fully used.** An idea whose whole content another target took is closed this way, as absorbed. An idea used in part stays open and is rewritten to what remains.

**At the approval stop.** If the objective, once discussed, overlaps substantially with an existing idea or target, the owner may route the idea there instead; nothing is written here, and the existing target takes the substance through its own governed update. At `change.propose` the owner may also withdraw the idea because the objective or its solutions are unwise or unjustified. For an idea that already has committed records, the two escapes close it: route elsewhere, when another idea takes or replaces its content, and withdraw. Either needs the trace table, shown at the stop with every cell filled, and every open follow-up for the idea settled. A route elsewhere taken before the other target has the content writes no disposition: the closing comes back as a follow-up for this idea.

**Overlap with an item of another idea's sequence.** When the overlap is with an item of another idea's sequence, present it for the owner's disposition. Withdraw this idea, because the work is already sequenced there: the idea is dropped and nothing is recorded. Or split the work between them: the owner approves here the planning operations that achieve the split. A split is carried as `routing.primary-idea-first` says: each side is a follow-up for the idea it affects. At `change.propose`, for an overlap with an item of another idea's sequence, the dispositions are a split, so that both are updated, or withdrawal of the sequenced idea as superseded by standalone ideas or changes. How a disposition reaches the other work, and every other overlap scenario, are the routing layer's.

**The closing rule.** Do not archive a change or close an idea while a follow-up it raised is `unconfirmed`: the stop that closes it asks about them, and none is left when the stop is passed.

**Closing an idea.** An idea that closes, as absorbed, superseded or withdrawn, or whose sequence is realized, settles every open follow-up for it at the stop that closes it: `done`, when the close itself carries it out; `drop`, with the owner's words; or `point`, to the idea or change that took the content. Record each in the "Other open items" section of the disposition entry (`routing.close-with-a-trace`).

**Orphaned follow-ups.** A follow-up is orphaned when it is `open` and its destination will never be worked on (`osgk follow-up list --orphaned` finds them). A follow-up left for a closed idea is orphaned even when another target took that idea's content: it does not move to that target by itself.

**Cleanup.** List the orphaned follow-ups for the owner at three moments only: at `change.complete`'s acceptance stop, before the archive; at the stop that closes an idea or confirms its sequence realized; and in the cleanup that ends any other route that integrates a branch into the default branch (`sessions.cleanup`). Show each with a recommendation: drop it, or point it at a target that will take it. Apply the answer to the follow-up itself, and write nothing about it in this target's ledger. One the owner leaves unanswered stays `open` and is listed at the next cleanup.

**At the close.** The closing message of a change or an idea lists every follow-up it raised, numbered, each with the target it is for (`osgk follow-up list --origin <target>`). Put first, as next steps, those the owner said to take up once this closes, each with the action that would take it. Then propose one next step for each proposed idea that this target raised: "Create idea <working name>?" The proposal does not hold the close, and each next step the owner chooses is started through its ordinary action.

## routing.follow-up-outcomes

**Proposed ideas.** A proposed idea is an open follow-up whose primary target is a new idea not yet created (`osgk follow-up list --new-idea`). Bring one forward only when it aligns with the work, and only where an action already compares the work with related targets. Do not list or review unrelated proposed ideas at a planning stop.

- **Alignment.** Compare each proposed idea with what the owner says they want to work on. Bring forward those that align with it, connect to it or overlap it, and say how.
- **Overlap.** Make every overlap of one brought forward intentional and managed. Recommend one of three: take it in; keep it separate, with the boundary stated in what is being planned; or drop it, with the owner's words. The owner decides at the planning stop. An overlap whose boundary the records already state is not raised again unless something has changed. At `review.planning`, an aligned proposed idea whose overlap is not managed is a finding.
- **Taking one in.** At `idea.intent` and `idea.propose-sequence`, point one that the idea or its sequence takes at that idea, with the owner's yes. At `change.propose`, run `done` for one that the change's proposal and design take. Taking in one that was kept separate earlier also revises the boundary stated then.

## planning.explore-stance

**When the stance applies.** Use it for a new or materially ambiguous objective, sequence or solution, and whenever conversational investigation would materially improve the meaning. A narrow, directly supported correction need not use it. The stance changes nothing and authorizes nothing; the action's approval step does.

**Thinking partner, not interviewer.** Follow no script, no fixed question format, no required sequence and no mandatory output.

**Ground it in the project.** Inspect the artifacts, source, tests, docs and configuration before asking a factual question, and never ask the owner to repeat what can be verified.

**Understand before writing.** Do not proceed to write without understanding what the owner wants. Ask about any ambiguity that would materially change scope, externally observable behaviour, compatibility or the definition of done, and when the context is unclear; make a reasonable assumption for a minor detail, record it in the entry, and continue. Until an approval writes it, keep confirmed decisions apart from proposed defaults and open questions.

**Stop when the owner has clarity.** Let them pause, pivot or defer; do not exhaust every branch or force a proposal. Do not invent intent, priorities or external constraints: ask when only the owner can answer.

## planning.minimum-sufficiency

**Smallest complete result.** At every planning and implementation decision, choose the smallest complete result, from objective to outcome and then from outcome to plan, and the smallest design that meets current requirements and observed constraints, with direct implementation. Add an abstraction, feature, configuration, compatibility path, infrastructure or extension point only for a current requirement, demonstrated reuse or a stable boundary (security, external-system volatility, operational isolation) that makes it clearer or safer. Prefer the path least disruptive to the existing repository: work within its structure and patterns, and keep any refactor proportional to its benefit to the objective. Smallest does not mean only ever adding: where a refactor or redesign would bring a demonstrable improvement, weigh that benefit against its cost and disruption. Include it when it serves this objective, and otherwise propose it as its own idea.

**The comparison.** Name the underlying need and the first useful complete outcome. Set beside the candidate the smallest credible complete outcome and the smallest credible complete plan: an incomplete partial control is not a lower bound, and neither is an obviously oversized service, framework or platform. Classify each material addition as necessary now, owned elsewhere, optional and deferred, or a separate outcome that needs its own owner decision. Remove or route unsupported work.

**Before each approval.** Show the credible baseline or baselines, the material differences, the work removed or routed, and the concrete reason for each retained complexity. Omit categories with no material result, but a bare claim that the comparison ran or that the result is minimal does not count. Do this in proportion: a narrow correction needs a brief comparison of its few material differences, and a consequential plan needs enough detail to make its lower bound credible.

**Repeat when the result grows.** Repeat the affected comparison whenever feedback, evidence or correction materially expands the outcome, the plan, the proof, the risk, the infrastructure, the sequence allocation or the lasting burden.

**Not minimum files or words.** Minimum sufficiency is not minimum files, tasks, tests, components or words. A smaller candidate that weakens required behaviour, safety, delivery, documentation or truthful proof is not sufficient. Keep all work needed for complete and safe delivery, documentation and truthful proof, and exclude optional generality, infrastructure, compatibility, migration breadth and extensibility that no current requirement or evidence-backed near-term consumer needs.

## planning.outcome-fidelity

**The confirmed result governs.** Every change has a result the owner confirmed. Plan every requirement and prerequisite that result needs, and include all authorized work in the plan.

**Only the owner refines the outcome.** Only the owner refines the confirmed outcome, through the planning correction route. Requirements, safeguards or implementation convenience never change it silently.

**Supporting work serves its objective.** Supporting work (prerequisites, split changes, helpers, proof work and apparatus) serves the objective that made it necessary. Wherever it is planned or reviewed, keep that objective, why the work was discovered, the relevant requirements and its stopping conditions. Moving it into another file, component, sequence item or change does not make it a separate outcome, and work that is not useful on its own stays in the change that needs it. It may be its own sequence item or change only under the conditions `planning.change-boundaries` states, and the separate piece still preserves the original objective, the discovery reason, the relevant requirements and the stopping conditions. Making it an outcome, or a durable capability, needs useful value now (current users, immediate risk reduction) and the owner's explicit approval; separate scheduling, technical usefulness or possible later reuse is not enough. Proof apparatus inherits the objective, value, effort boundary and stopping conditions of the decision it serves.

**The burden boundary.** When the change materially affects how a user or operator works, or promises less operational burden, state with only the detail that protects the promise: where the user starts, the important interaction, the reproducible work the system must do, the actions that genuinely need the user (approval, attended authentication, entering an unavailable secret, an institutional decision), and the work that must not shift back to them. Never make it a form for a trivial change.

**The early real-use check.** Plan the cheapest authorized early check starting where the real user or operator starts, continued far enough to expose missing requirements and work shifted to the user; a minimal read-only check from end to end may be enough. Never perform unsafe, private, privileged, destructive or unauthorized effects for it. A test of one part proves that part, not the complete workflow or the promised reduction of burden.

## planning.protected-meaning

**What protected meaning is.** Protected meaning is the planning intent the owner has agreed: the settled consequential intent and constraints preserved by current approval. It starts as an idea's objective and grows, through the idea's meaning and the plan, into a governed change. It defines and constrains what agents do. It is recovered from the artifacts and the recorded owner decisions, never from conversation memory, and it changes only through the owner's approval. An unaccepted finding or recommendation stays advisory, and delivery evidence never silently redefines intent.

**What an approved plan protects.** Every settled consequential element of an approved plan is protected, from its outcome, audience, requirements, behaviour, architecture, ownership, interfaces, data flow, dependencies and sequence to its security, permissions, privacy, migration, recovery, documentation ownership, evidence, acceptance, constraints, non-goals, assumptions, rationale and rejected alternatives. A correction is material when it changes a settled decision and can materially affect one of those consequences. A low-level choice deliberately left open stays the step's discretion while credible alternatives are materially equivalent.

**Confirm before writing.** Before writing anything that establishes or materially corrects protected meaning, develop the result in conversation, explain it so the owner can understand and confidently confirm or correct it, and stop for that confirmation. An earlier exact direction that already confirms the complete meaning and sequence stands in for it; feedback or a general direction such as "address these comments" approves no interpreted result. Read-only work, and writes that only record research, evidence or progress, need no confirmation: they can inform the protected meaning, but never change it.

**What the explanation conveys.** The practical recommendation, the intended result and why; the evidence, assumptions, unresolved points, alternatives and limitations that matter; the meaning that changes and the meaning, boundaries and non-goals that stay; the affected artifacts and the material consequences for dependencies, risk, documentation, evidence, acceptance and sequence; material uncertainty and its consequence; the effects of the write and what it does not authorize; and the exact decision asked and the proposed route. Use no fixed headings or length. An inventory of affected surfaces is not the explanation while the owner still has to translate the recommendation or discover what changes and what stays. Never reproduce complete file content to obtain approval.

**What is not consent.** Silence, answers to design or clarifying questions, interest, and acceptance of a batch of recommendations are not consent to write. Keep the write confirmation separate from discovery questions; the owner decides, so offer and move on.

**Write only what was confirmed.** After confirmation write only the disclosed result. A materially different result, file set or effect, or a correction after approval that could change the recommendation, the evidence's meaning, the outcome, boundaries or effects, needs a new approval before it is applied.

**Readable to the owner.** A substantial protected entry lets the owner understand the practical outcome, boundaries, authority, risks, acceptance basis, decision requested and correction route without knowing the governance machinery: the practical problem and result first, specialist terms defined before use, a concrete example where abstraction would hide a decision, and what the owner must assess kept apart from implementation detail.

**Wording corrections.** Meaning-preserving wording and organization corrections follow the owning action's authority. A possible change to protected meaning, behaviour, permission, architecture, safety or another governed boundary uses the confirmation or correction route.

**The pattern.** An objective, a sequence and the meaning of a change are each settled in the same way. Develop it with the owner, and check it against the list on the action's card. Stop, and explain it as this rule says. Approval is the owner's explicit yes to what was presented, in their own message. Write exactly what was approved. Then compare what was written with what was approved.

**The self-check.** The record of each of the three has a Self-check section. Fill it after the write: what you checked, what is uncertain, and how the result differs from what was approved. The route refuses the record while the section is empty.

## evidence.validate-relative-to-claim

**Validate against the claim.** Rest every claim on evidence you actually inspected and that fits the claim. For material external evidence, check its provenance, its date or version, its fit to the claim and its applicability to the project's version, environment, audience and constraints, and look for counterevidence. Check its quality and independence, or corroborate it, when the consequence or a dispute warrants it. External evidence establishes only the external fact or bounded inference it directly supports.

**External basis apart from local proof.** A claim about current project behaviour, compatibility, feasibility, compliance or outcome needs the cheapest faithful project inspection or authorized local validation before it counts as locally supported. When that is unavailable or unauthorized, keep the external basis and state the unresolved local limitation.

**Observed apart from inferred.** Keep direct evidence apart from assumptions, desired outcomes, recommendations, owner decisions, rejected paths and unresolved questions, and record each source's date or version, applicability and limitation. Keep evidence's meaning, provenance, uncertainty and limitations rather than flattening it into a score: report a claim as supported within tested conditions, contradicted, inconclusive or superseded.

**Levels of claim.** Implementation correctness, prototype feasibility, human assertion and apparatus qualification do not by themselves establish outcome value, causality, production fitness or generality. A passed lower-level claim never proves a higher one, and a higher-level failure never erases bounded lower-level evidence. Approval, waiver or authority never qualifies a runtime-dependent claim; permission only enables the observation.

## evidence.least-elaborate-method

**The order of methods.** Use the least elaborate safe and faithful evidence that can resolve the decision, in this order when each can answer the claim: accepted evidence or current-state inspection; a focused deterministic or static check; a bounded real-use or operator smoke observation; an affected integration check; a synthetic fixture or harness; a controlled scored experiment. The order never permits skipping a prerequisite safety, permission, privacy, correctness, recovery or integration check, and a named shared-runtime, release, destructive-recovery, migration, security or permission risk still receives the broader proof its contract requires.

**When an experiment is chosen.** A controlled scored experiment is chosen only when the decision needs comparison or causal attribution that cheaper methods cannot give (`evidence.experiments`). Uncertainty, agent involvement, reproducibility, available apparatus or the ability to write a scorer never justify one alone.

## evidence.reuse-truthfully

**Reuse for what it showed.** Reuse earlier governed evidence only for what it actually showed, under its own conditions, and recheck that it still applies.

**Earlier research as input.** Consume an idea's earlier evidence, research, alternatives, architecture and phasing as planning input: check that each still applies, without repeating the exploration. None of it is approved requirements, design or authority.

**What is never a pass.** A favourable intermediate state, an archive event or a waiver never becomes a pass or current authority. Missing, conflicting, stale or inaccessible evidence stays an explicit limitation or a blocked cause, according to the claim it supports. Search no repository-wide history without a concrete contradiction that can affect the claim.

## review.rigor

**Calibrate to the change.** Set a review's scope, coverage and rigor from the change: its scope, risk, uncertainty, reversibility and invalidated claims. A narrow, directly supported result receives concise verification; a consequential, uncertain or option-rich one receives a fuller challenge of its material surface. File count, document length and task count never substitute for that assessment.

**Record rigor and coverage first.** Every review records, as the first line of the review entry and with the reason, its rigor (Verification, Focused, Deep or Adversarial, which challenges the premise itself) and its coverage (`new`, `bounded`, `effectively new` or `unbounded`). It then inspects the complete necessary scope at that rigor, and uses the recorded classification rather than classifying again.

**What coverage means.** The baseline is the last independently reviewed commit and the claims that review covered. New: the target has no baseline. Bounded: every changed surface and direct effect is known, protected meaning is stable, and earlier review and proof are rechecked only where their evidence or assumptions changed. Effectively new: replacement-level reframing, extensive interacting changes or cumulative effects make the target equivalent to a first review. Unbounded: scope, authority, effects or evidence dependencies cannot be established reliably, which is a blocked cause. Bounded names what is rechecked, never a smaller scope or rigor.

**What every review does.** Inspect the scoped product and its primary evidence, and verify that the claimed result actually occurred. Challenge assumptions, alternatives and risks. Look for omissions, errors, unintended effects, unfinished work, unnecessary complexity, breaches of project and kit instructions, departures from the owner's intent, and gaps in authority, scope, evidence or route. Return only material findings and limitations, each with its claim, evidence, confidence or limitation, smallest remedy and affected surface. Style preference alone is not a finding.

## owner.authority

**Only the owner's decision is authority.** Authority comes only from the owner's explicit decision for this target and result. Nothing else grants an approval, a lifecycle step or an effect:

- a fact, a discovery answer or a command's observation;
- a record, label, branch, commit, written entry, stored state, publication, a document's placement or an earlier session's context;
- generated text, a tool result, a successful validation, a clear scan, a reminder, a rendered instruction or a recovery rule;
- evidence, research, external consensus, a review finding, a recommendation, an impact assessment or owner feedback;
- the fact that an action was invoked.

**Evidence and settings grant no permission.** A clear observation or scan is evidence only: it grants no creation, adoption, checkout, resurrection or publication authority. Command arguments grant no permission. Research and evidence grant no permission to access, collect, retain, disclose or combine data, dispatch workers, prototype, run an experiment or cause an external effect; an experiment gate's yes authorizes no pilot, collection or run.

**Advisory, direction and existing grants.** Feedback and agent findings stay advisory. Qualified owner direction may supply exact authority, and an action may already hold authority for a bounded correction, but no source is broadened into a wider authority for convenience. Only an earlier owner message that already confirms every point and the named sequence satisfies an approval; general feedback, interest, deferral or agreement to revisit does not. Reuse still-applicable authority without asking again; an unclear answer is asked again, never taken as approval.

**Stops and limits apply at once.** Apply the owner's current stops and limits immediately. Work continues only when the current instructions, authentic authority and the receiving action's gates admit it. Otherwise report the concrete blocker: no exception mode exists.

**Exact overrides.** The owner may waive a repository-required prerequisite for one named target and result. The instruction names the target, the result, and the prerequisite to waive or all that remain. Before acting, state each skipped prerequisite and its risk. Record `waived`, never `passed`, and do not request the same confirmation again. Keep obeying the limits that cannot be waived, and report failed operations honestly. An override cannot bypass platform, sandbox or safety controls, authorize another person or system, expand the named target or result, make a false statement true, fabricate evidence or make a failed operation successful. Silence, repository status, urgency, a vague request to finish, or an ordinary action invocation is not an override.

**What an approval reaches.** Execution follows the approval of the meaning and is not asked again. A later write under an existing approval may only reconcile to the approved result exactly; anything materially different needs a new decision.

**What an approval does not reach.** Approving an intent creates no change and authorizes no implementation. Approving a meaning authorizes the execution of its plan once the plan has passed review, inside the envelope and unless the owner said "plan only"; it authorizes no acceptance, completion, archive or later unnamed phase, and no effect outside the envelope. A request to plan and a planning-only approval never authorize implementation. Never expand scope, perform an unapproved effect, switch to another action outside the routes, begin an unapproved next action, push, publish, deploy, perform destructive recovery or alter unrelated work. Infer no authority from generated proposals, invocation, repository state or an unfinished phase, and never treat remediation as independent review.

**The envelope is the grant.** The design's effect envelope, approved with the meaning or a later meaning correction, is execution's grant: every effect inside it, including the environment-readiness work it lists, needs no further approval. A design whose envelope says local delivery only grants nothing beyond editing, building, testing and recording inside the approved paths.

**Commits and publication.** An action's commit permission is local and covers its own paths only: no history rewriting and no inclusion of unrelated dirt.

**Never create an OpenSpec root.** Never create an OpenSpec root as a side effect: no `openspec init` until the owner asks, no hand-created `openspec/` files, and no command allowed to create it.

**Ideas and sequences.** Only the owner disposes an idea (withdraws or realizes it, or lets it become or be absorbed into a change). An idea the owner has not returned to needs no disposition and carries no state. A sequence entry's state is reported as it is, and a written sequence establishes no accepted order and no satisfied dependency.

## owner.clear-communication

**Plainly, for the reader.** Write to the owner in plain, direct language with concrete actions and familiar words, and explain a necessary technical term before relying on it.

**Lead with the practical result.** Lead every consequential recommendation, decision, approval request or handoff with what the owner can decide or do, what would change, and the important consequence or boundary. Put supporting detail after it, and never let metadata or an impact inventory stand in for the recommendation and the decision requested. Shape structure, order and length to the owner's intent and familiarity and to the result's complexity, uncertainty, risk and consequence. Stay concise for a simple case without omitting material meaning from a complex one, and never copy an artifact template or a fixed field report into the conversation.

**The simpler-statement check.** Before presenting a substantial recommendation, decision, review, plan preview or handoff, state its practical point in ordinary language, compare the draft with that simpler statement, and revise when the same meaning can be said materially more simply.

**Simplification keeps every condition.** Simplification preserves every important condition, distinction, responsibility, consequence, permission, uncertainty, safety rule, authority boundary and stop. A rewrite that might change any of them waits for the normal confirmation or correction route.

**Short and scannable.** Use short paragraphs or lists, remove background and narration that help no one act, decide or verify, show what is changing as it changes, and end with a clear summary of what happened. Diagrams are plain ASCII only.

## work.delegation

To protect the presiding context and conserve tokens, delegate bounded, independent work to a fresh worker when it would consume significant context. Keep work that later steps depend on, or that is small.
