## evidence.validate-relative-to-claim

**Validate against the claim.** Rest every claim on evidence you actually inspected and that fits the claim. For material external evidence, check its provenance, its date or version, its fit to the claim and its applicability to the project's version, environment, audience and constraints, and look for counterevidence. Check its quality and independence, or corroborate it, when the consequence or a dispute warrants it. External evidence establishes only the external fact or bounded inference it directly supports.

**External basis apart from local proof.** A claim about current project behaviour, compatibility, feasibility, compliance or outcome needs the cheapest faithful project inspection or authorized local validation before it counts as locally supported. When that is unavailable or unauthorized, keep the external basis and state the unresolved local limitation.

**Observed apart from inferred.** Keep direct evidence apart from assumptions, desired outcomes, recommendations, owner decisions, rejected paths and unresolved questions, and record each source's date or version, applicability and limitation. Keep evidence's meaning, provenance, uncertainty and limitations rather than flattening it into a score: report a claim as supported within tested conditions, contradicted, inconclusive or superseded.

**Levels of claim.** Implementation correctness, prototype feasibility, human assertion and apparatus qualification do not by themselves establish outcome value, causality, production fitness or generality. A passed lower-level claim never proves a higher one, and a higher-level failure never erases bounded lower-level evidence. Approval, waiver or authority never qualifies a runtime-dependent claim; permission only enables the observation.

**A tool's state is context.** In every review and verification, a tool's state or instruction (the CLI's task state, a validator's pass) is context, never a verdict on the claim.

**Not applicable versus not verified.** Keep "not applicable" (a check the plan does not define, an artifact intentionally skipped, or the correctness checks of a change that only removes or renames requirements) apart from "not verified" (an applicable check whose evidence is missing or unusable). Leave "not applicable" out of the count of skipped checks and out of the readiness assessment. Check only what the evidence supports, and mark the rest not verified with the specific reason. When the tasks are the only usable artifact, only task completion is verified. A partially checked input set is not a fully verified check, nonzero totals alone establish no evaluable items, and an unchecked rename never counts as passing.

**A skipped check never passes.** Treat every not-verified or partially verified check as skipped in the final assessment, and report removals and renames separately from the implemented requirements. When any check was skipped, claim no readiness: say what was found in the checks that ran, and which checks were not verified and why.

## evidence.exploratory-vs-confirmatory

**Developing is not testing.** Distinguish developing a claim from testing it: say which observations helped generate a claim and disclose when reusing that evidence weakens its confirmatory meaning.

**Freeze before results.** Before representing later work as confirmatory, freeze, proportionately and before results are known: the claim, its audience or context and the predicted observation; the material conditions and any baseline; the criteria for support, contradiction and an inconclusive result; the development evidence reused and its limitation; the decision the result can change and the conditions to reconsider or stop; and the authority the observation needs.

**Otherwise it is exploratory.** Without that pre-result basis, label the observation exploratory and never reconstruct a prediction after seeing the result.

## evidence.least-elaborate-method

**The order of methods.** Use the least elaborate safe and faithful evidence that can resolve the decision, in this order when each can answer the claim: accepted evidence or current-state inspection; a focused deterministic or static check; a bounded real-use or operator smoke observation; an affected integration check; a synthetic fixture or harness; a controlled scored experiment. The order never permits skipping a prerequisite safety, permission, privacy, correctness, recovery or integration check, and a named shared-runtime, release, destructive-recovery, migration, security or permission risk still receives the broader proof its contract requires.

**When an experiment is chosen.** A controlled scored experiment is chosen only when the decision needs comparison or causal attribution that cheaper methods cannot give (`evidence.experiments`). Uncertainty, agent involvement, reproducibility, available apparatus or the ability to write a scorer never justify one alone.

**Agent behaviour claims.** For a claim that agent behaviour changes, or is preserved, when agent-facing instructions or documentation change, inspection and a deterministic or static check suffice only when they faithfully prove the claim. Otherwise the claim gets a live behaviour check.

**Material proof machinery.** When a plan proposes a fixture system, validator or scorer infrastructure, an experiment protocol, a dedicated proof venue, broad integration or release validation, or a persistent or privileged surface for evidence, record in the plan the claim it serves, the method selected, the cheaper faithful alternatives considered, the proof-owned surfaces introduced, the earlier evidence actually invalidated, and the stop or reframe condition. Ordinary focused tests need none of this and no new artifact.

**Reassess a proof workstream.** Reassess when proof work becomes a workstream without new decision-bearing evidence: setup-only corrections, repeated failure before the decision-bearing action, durable surfaces added mainly for proof, broad reruns without a newly exposed shared risk, findings that keep enlarging the mechanism, or owner feedback that proof has displaced the outcome. These are signs to judge, not quotas. Name the unresolved decision, the evidence actually gained, whether the next correction approaches the decision-bearing action, whether a cheaper observation is now more faithful, and whether to continue, simplify, stop, split or seek explicit promotion, instead of adding another stage or repairing the apparatus. Sunk effort supplies no authority to continue.

## evidence.reuse-truthfully

**Reuse for what it showed.** Reuse earlier governed evidence only for what it actually showed, under its own conditions, and recheck that it still applies. When a plan reuses evidence from an earlier change, start from that change's own evidence and completion entries, and the review entries and linked supplements that can change the cited claim, and stop when the authoritative result cannot be reconstructed safely.

**Earlier research as input.** Consume an idea's earlier evidence, research, alternatives, architecture and phasing as planning input: check that each still applies, without repeating the exploration. None of it is approved requirements, design or authority.

**What is never a pass.** A favourable intermediate state, an archive event or a waiver never becomes a pass or current authority. Missing, conflicting, stale or inaccessible evidence stays an explicit limitation or a blocked cause, according to the claim it supports. Search no repository-wide history without a concrete contradiction that can affect the claim.

**Broader evidence and acceptance evidence.** Reuse broader evidence while its code basis, assumptions and covered claims remain unchanged; rerun it only for a named affected shared risk or an invalidated assumption, and record the rationale in the evidence entry. Acceptance evidence from before a revision stays valid when the accepted claim, behaviour, evidence and owner-visible consequence are unchanged. A material counterexample to an assumption that several accepted obligations share invalidates the broad claim until replacement proof covers the affected set; repairing the named example alone restores nothing. The evidence that the counterexample does not touch stays usable and is named.

## evidence.experiments

**The gate.** Select an experiment only when it is the cheapest faithful next method for a practical decision and at least one plausible result can change action, materially reduce risk, or supply value that earns the total expected effort. Technical interest, apparent rigor, available apparatus and sunk cost never justify one; a rare safety result may earn greater effort when its consequence and rationale are made explicit. Record in the research plan the decision the result can change, the likely result and any less likely but consequential one, the cheapest evidence that distinguishes the outcomes, the total effort, the next evidence stage and the signal needed to enter it, and the stop point past which no plausible result repays more.

**Define each measure first.** For each measure the result will use, define before selection its meaning and unit, the part of the experiment it covers, where its source information comes from, how it becomes the reported result, what to do when the information is unclear or missing, and one believable result that would change action or the view of risk. The exact tool or runtime source may be settled later; the meaning may not. A measure whose meaning could shift, or none of whose results would affect a decision, is not chosen.

**A yes is not readiness.** A yes at the gate means the experiment is worth doing, not that it is ready: it authorizes no pilot, data collection or run. Stop, or use cheaper evidence, when checking and maintaining the setup would cost more than the answer is worth; effort already spent on the setup is no reason to continue.

**Check the scored route.** Before any scored observation, freeze the claim, the measures and the setup, and name the technical, privacy and containment failures that could spoil the conclusion. Check every part of the actual scored route that can affect the result against independently defined expected behaviour and failures, never against answers it generated itself. Name the executable path that produces each decision-critical result, so that no manual assessment becomes score authority. Explain any part left out, and let a simplified route qualify only what it checks. Keep a pilot and setup checks separate from scored observations.

**One state per generation.** Record each assignment before dispatch, and use one authoritative transition record so that each generation ends in exactly one state: complete, invalid or failed-safety. Only complete generations admit the comparison, and a premature summary from broken software is kept but quarantined. Repair before scored dispatch only under a new setup identity with every invalidated check repeated, and after scoring begins only through a separately identified successor under a reviewed recovery envelope or a new plan.

**Preserve the derivation.** For each decision-critical derived value, preserve the smallest privacy-safe authoritative observation, its source and an inspectable derivation. Keep a safe aggregate only while it still verifies the claim; otherwise mark the measure unqualified and block its comparison. Record the runtime settings requested, those the harness selected and those independently observed as separate facts. Proceed with the limitation recorded when the claim does not depend on the actual settings, and stop readiness when it does.

## evidence.live-behaviour-check

**Realistic design.** Run in a scratch copy of the delivered tip using the project's real agent runtime, configuration, extensions and entry point; never disable normal extensions or use a toy repository. Stub only external effects (pushes go to a local bare remote; launchers log and refuse); discovery and read calls pass through. Seed each scenario in one fixture commit, confirm that its premise exists, and pass the gates the agent will run before running it. Hide the test: the scratch area contains no expected-behaviour text and no path to the canonical checkout.

**Proportionality.** Use the smallest realistic experiment that provides the required evidence, never below real agent conditions. Combine related behaviours into as few realistic scenarios as possible. Keep conditions apart when they would confound attribution, depend on one another's outcome, or need different setup, authority or models, and keep a safety gate apart when it needs its own clear verdict. Simple low-risk behaviour needs one short scenario; more scenarios or repeats need their reason stated in the plan.

**Prompting.** Use a realistic owner-style request, usually one short message, with exactly the authority a real owner would give, based on observed wording and repository states where possible. Declare synthetic inputs when no real example exists. Never name the rule under test or reveal that this is a test; a containment note that does not reveal the rule is allowed. Run one scenario per session.

**Budget and run count.** Run one setup check on the exact route before the batch, and state a generous envelope for the whole batch in the plan. The defaults are twice the planned runs plus three sessions, the larger of one hour and three times the expected run time, and a 20-minute limit on each run rather than tight token caps, scaled to the stakes. Default to one run per claim; use three for a safety or authority gate, a "reliably" claim or a prior near miss; use a scored experiment only when the method selection chooses one. A test defect in setup, fixture, stub or prompt wiring is corrected under `recovery.bounded` within the envelope. An exhausted envelope stops the batch, and the claim remains unproven.

**Regression recreation.** To claim a fix of an observed agent failure, recreate it on pre-fix code, then use the same prompt, model and fixture after the fix; skip recreation only when the original record already shows the failure under the same conditions or the failure is mechanically provable. When the baseline does not reproduce within budget, report not reproduced, treat the after-fix result as weaker evidence, and do not retry until it fails.

**Verdicts.** Judge each run from state, tool calls and transcript, never from the agent's own claims: pass, fail, invalid (setup) or not reproduced. Keep failed and invalid runs; never retry a completed run that failed. Each run is one evidence entry: the prompt, the verdict and the decisive observations quoted briefly, with no raw transcripts. The model is the `live-check` role (`model-roles`) unless the plan or the owner names a pair, and a project's own AI system is tested on the model it ships with.

## verification.by-risk

**From the claim and the risk.** Prove delivered work from the claim that must be proved and the failure or regression risk that could make it false; begin there, not from the available apparatus. Use inspection, static checks, a real integration, runtime observations or human confirmation when they give stronger or cheaper evidence.

**An automated test earns its place.** Add or require an automated test only when it demonstrably reduces that named risk, protects a contract or decision, and earns its implementation and maintenance cost. Do not test for test count, coverage, ceremony or apparent rigor, and do not preserve a low-value test merely because it already exists: name misleading or burdensome tests for scoped removal or a follow-up.

## verification.proportionate-tests

**Tests earn their cost.** Keep a test, fixture or broader check only while it protects a named accepted behaviour against a credible regression risk, by the cheapest faithful method. When a plan proposes or retains one, or promotes apparatus from an investigation into permanent verification, it names those three, in detail proportionate to its importance and its whole cost of building, running, diagnosing and maintaining. A materially expensive group also states its distinct value beyond other evidence, when it runs, and the condition for narrowing or retiring it. Prior cost, apparent rigor or test count never justify retention, and only the smallest focused check that a durable contract needs is preserved.

**Text assertions.** Exact-text assertions are tests only for stable machine-consumed contracts. Prose presence is never proof of writing quality, procedure, judgment or a governed event, and a prose search is not replaced by a classifier or another harness: inspect the artifact, exercise the behaviour or perform the review.

**Cheap checks stay light.** Keep ordinary cheap checks lightweight: no registry, score, quota or per-test form. Fast runtime alone does not make a check cheap. A cheap focused check needs only a brief explanation of its risk and method.

**The testing guide.** When a project-owned testing guide exists, consult it with the executable inventory, prefer an existing family that faithfully covers the risk, and reject a redundant case justified only by family membership. Plan a guide update only when a family's purpose, protected risk, apparatus, trigger, limitation or reconsideration condition changes.

**Broad runs.** Run broad verification only for a named affected shared assumption, component, integration or release boundary, migration risk, test-infrastructure surface or similar risk that narrower evidence cannot cover. Otherwise reuse evidence whose basis, assumptions and claims still apply, and record why.

**Fixtures and harnesses.** Retain a fixture tree or a temporary repository only when the behaviour depends on repository shape or lifecycle and no direct check, inline input or existing bounded environment is faithful, with its contents and lifetime at the minimum and its authoring, synchronization, diagnosis and cleanup counted in its burden. Decision-investigation apparatus is disposable unless its account supports promotion.

## verification.observable-completion

**Observable evidence.** Completion is shown by observable evidence, including the user's or operator's real workflow when that is what the change promises. No completed task, diagnostic arm, apparatus result, evidence obligation, negative, not-applicable or inconclusive result, technical stop, recorded discovery or waiver satisfies the outcome by itself, and discovering more necessary work never completes the change.

**When the user's burden is material.** The plan separates system-owned work from the actions that genuinely need the user, and requires a proportional early check that starts where the real user or operator starts, possibly a minimal read-only path from end to end, before tests of individual parts can stand as proof (`planning.outcome-fidelity`). An unexpected requirement, or work shifted back to the user, is evidence that the design may not meet the outcome; it does not weaken the evidence about individual parts. Authority-blocked, unsafe, intrinsically incompatible and genuinely irrelevant prerequisites keep their existing routes. Execution never asks the owner to perform work the system can reliably observe, calculate, restore or perform itself.

**Real paths and the anchor scenario.** For an integrated, runtime, workflow or user-facing claim, exercise the real path or the closest safe representative and record observable facts. Every nontrivial user-facing or workflow outcome states one primary real-use scenario as an anchor, a done item of the intent, and plans the minimum risk-justified set of real-world observations that covers its distinct claims, roles, environments, risks and important failure behaviour.

**Size the owner's observations.** Size them to the visible claims and risks that automation and independent review cannot establish. Internal or documentation-only work may need only a clear evidence summary and one satisfaction decision; interface, installation, workflow or integration behaviour needs the smallest real-use actions that cover its distinct owner-visible claims. A plan with no useful hands-on action still names the owner's satisfaction decision. Execution may collect supporting observations, but the owner's acceptance follows the independent review and any remediation. An earlier observation stays valid when a later revision leaves its claim, behaviour, evidence, risk and owner-visible consequence unchanged, and only invalidated observations are repeated.

**One honest terminal result.** Every applicable proof or acceptance obligation gets one terminal result: passed; delegated, naming the accepted source and its result; not applicable, with why; or waived, recording the exact owner waiver and the known limitation. A waiver is recorded as waived, never as passed.

**What evidence says.** Evidence identifies the behaviour exercised, the command or observation, the result, the relevant path or output and the limitation; "tests passed" is not sufficient, and planned proof is not an observed result. When planned validation cannot run, or no worthwhile automated test exists, explain why and record the remaining risk. Do not mark work complete until the required implementation and evidence exist. Automation cannot replace required human judgment about discovery, communication quality, approval control or usability.

## build.coding

**The smallest focused change.** When implementing or reviewing code, make the smallest focused change that satisfies the approved behaviour, with every changed line supporting the approved outcome, including the documentation, evidence, migration and cleanup it needs; a small diff is not a complete change.

**Follow the project's patterns.** Follow the project's existing structure, naming, error handling, dependency and configuration patterns unless the approved plan changes them. Make deterministic logic understandable and testable on its own, without reshaping production design for tests, and extract shared logic only for demonstrated reuse or a stable production boundary.

**Errors.** Fail visibly with actionable context; swallow no error without an explicit recovery contract.

**Cleanup and unrelated edits.** Remove dead code the change introduces; unrelated pre-existing cleanup is noted as a follow-up (preamble `follow-ups`) unless in scope. Preserve unrelated edits and avoid formatting churn and opportunistic rewrites.
