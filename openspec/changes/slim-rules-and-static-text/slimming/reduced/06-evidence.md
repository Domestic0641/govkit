## evidence.validate-relative-to-claim

**Validate against the claim.** Rest every claim on evidence you actually inspected and that fits the claim. For material external evidence, check its provenance, its date or version, its fit to the claim and its applicability to the project's version, environment and constraints, and look for counterevidence. External evidence establishes only the external fact or bounded inference it directly supports.

**External basis apart from local proof.** A claim about current project behaviour, compatibility, feasibility, compliance or outcome needs the cheapest faithful project inspection or authorized local validation before it counts as locally supported. When that is unavailable or unauthorized, keep the external basis and state the unresolved local limitation.

**Observed apart from inferred.** Keep direct evidence apart from assumptions, desired outcomes, recommendations and unresolved questions. Report a claim as supported within tested conditions, contradicted, inconclusive or superseded, never as a score.

**Levels of claim.** Implementation correctness, prototype feasibility, human assertion and apparatus qualification do not by themselves establish outcome value, causality, production fitness or generality. A passed lower-level claim never proves a higher one, and a higher-level failure never erases bounded lower-level evidence. Approval, waiver or authority never qualifies a runtime-dependent claim; permission only enables the observation.

**A tool's state is context.** In every review and verification, a tool's state or instruction (the CLI's task state, a validator's pass) is context, never a verdict on the claim.

**Not applicable versus not verified.** Keep "not applicable" (a check the plan does not define, or an artifact intentionally skipped) apart from "not verified" (an applicable check whose evidence is missing or unusable). Check only what the evidence supports, and mark the rest not verified with the specific reason. A partially checked input set is not a fully verified check.

**A skipped check never passes.** Treat every not-verified or partially verified check as skipped in the final assessment. When any check was skipped, claim no readiness: say what was found in the checks that ran, and which checks were not verified and why.

## evidence.exploratory-vs-confirmatory

**Developing is not testing.** Distinguish developing a claim from testing it: say which observations helped generate a claim and disclose when reusing that evidence weakens its confirmatory meaning.

**Freeze before results.** Before representing later work as confirmatory, freeze, proportionately and before results are known: the claim and the predicted observation; the material conditions and any baseline; the criteria for support, contradiction and an inconclusive result; and the decision the result can change.

**Otherwise it is exploratory.** Without that pre-result basis, label the observation exploratory and never reconstruct a prediction after seeing the result.

## evidence.least-elaborate-method

**The order of methods.** Use the least elaborate safe and faithful evidence that can resolve the decision, in this order when each can answer the claim: accepted evidence or current-state inspection; a focused deterministic or static check; a bounded real-use or operator smoke observation; an affected integration check; a synthetic fixture or harness; a controlled scored experiment. The order never permits skipping a prerequisite safety, permission, privacy, correctness, recovery or integration check, and a named shared-runtime, release, destructive-recovery, migration, security or permission risk still receives the broader proof its contract requires.

**When an experiment is chosen.** A controlled scored experiment is chosen only when the decision needs comparison or causal attribution that cheaper methods cannot give (`evidence.experiments`). Uncertainty, agent involvement, available apparatus or the ability to write a scorer never justify one alone.

**Agent behaviour claims.** For a claim that agent behaviour changes, or is preserved, when agent-facing instructions or documentation change, inspection and a deterministic or static check suffice only when they faithfully prove the claim. Otherwise the claim gets a live behaviour check.

**Material proof machinery.** When a plan proposes a fixture system, validator or scorer infrastructure, an experiment protocol, a dedicated proof venue or a persistent or privileged surface for evidence, record in the plan the claim it serves, the method selected, the cheaper faithful alternatives considered, and the stop or reframe condition. Ordinary focused tests need none of this.

**Reassess a proof workstream.** Reassess when proof work becomes a workstream without new decision-bearing evidence: setup-only corrections, repeated failure before the decision-bearing action, findings that keep enlarging the mechanism. Name the unresolved decision, the evidence actually gained, and whether to continue, simplify, stop or split. Sunk effort supplies no authority to continue.

## evidence.reuse-truthfully

**Reuse for what it showed.** Reuse earlier governed evidence only for what it actually showed, under its own conditions, and recheck that it still applies. When a plan reuses evidence from an earlier change, start from that change's own evidence and completion entries, and stop when the authoritative result cannot be reconstructed safely.

**Earlier research as input.** Consume an idea's earlier evidence, research, alternatives, architecture and phasing as planning input, without repeating the exploration. None of it is approved requirements, design or authority.

**What is never a pass.** A favourable intermediate state, an archive event or a waiver never becomes a pass or current authority. Missing, conflicting, stale or inaccessible evidence stays an explicit limitation or a blocked cause.

**Broader evidence and acceptance evidence.** Reuse broader evidence while its code basis, assumptions and covered claims remain unchanged; rerun it only for a named affected shared risk or an invalidated assumption, and record the rationale in the evidence entry. Acceptance evidence from before a revision stays valid when the accepted claim, behaviour, evidence and owner-visible consequence are unchanged. A material counterexample to an assumption that several accepted obligations share invalidates the broad claim until replacement proof covers the affected set; repairing the named example alone restores nothing.

## evidence.experiments

**The gate.** Select an experiment only when it is the cheapest faithful next method for a practical decision and at least one plausible result can change action, materially reduce risk, or supply value that earns the total expected effort. Technical interest, apparent rigor, available apparatus and sunk cost never justify one. Record in the research plan the decision the result can change, the cheapest evidence that distinguishes the outcomes, the total effort, and the stop point past which no plausible result repays more.

**Define each measure first.** For each measure the result will use, define before selection its meaning and unit, where its source information comes from, how it becomes the reported result, and one believable result that would change action. A measure whose meaning could shift, or none of whose results would affect a decision, is not chosen.

**A yes is not readiness.** A yes at the gate means the experiment is worth doing, not that it is ready: it authorizes no pilot, data collection or run. Stop, or use cheaper evidence, when checking and maintaining the setup would cost more than the answer is worth.

**Check the scored route.** Before any scored observation, freeze the claim, the measures and the setup. Check every part of the actual scored route that can affect the result against independently defined expected behaviour and failures, never against answers it generated itself. Name the executable path that produces each decision-critical result, so that no manual assessment becomes score authority. Keep a pilot and setup checks separate from scored observations.

**One state per generation.** Record each assignment before dispatch, and use one authoritative transition record so that each generation ends in exactly one state: complete, invalid or failed-safety. Only complete generations admit the comparison. Repair before scored dispatch only under a new setup identity with every invalidated check repeated, and after scoring begins only through a separately identified successor under a reviewed recovery envelope or a new plan.

**Preserve the derivation.** For each decision-critical derived value, preserve the smallest privacy-safe authoritative observation, its source and an inspectable derivation. Record requested and independently observed runtime settings as separate facts, and stop readiness when the claim depends on settings that cannot be observed.

## evidence.live-behaviour-check

**Realistic design.** Run in a scratch copy of the delivered tip using the project's real agent runtime, configuration, extensions and entry point; never disable normal extensions or use a toy repository. Stub only external effects. Confirm each scenario's premise before running it. Hide the test: the scratch area contains no expected-behaviour text and no path to the canonical checkout.

**Proportionality.** Use the smallest realistic experiment that provides the required evidence, never below real agent conditions. Combine related behaviours into as few realistic scenarios as possible, and keep a safety gate apart when it needs its own clear verdict. Simple low-risk behaviour needs one short scenario; more scenarios or repeats need their reason stated in the plan.

**Prompting.** Use a realistic owner-style request with exactly the authority a real owner would give, based on observed wording and repository states where possible. Never name the rule under test or reveal that this is a test. Run one scenario per session.

**Budget and run count.** Run one setup check on the exact route before the batch, and state an envelope for the whole batch in the plan. Default to one run per claim; use three for a safety or authority gate, a "reliably" claim or a prior near miss. A test defect in setup, fixture, stub or prompt wiring is corrected under `recovery.bounded` within the envelope. An exhausted envelope stops the batch, and the claim remains unproven.

**Regression recreation.** To claim a fix of an observed agent failure, recreate it on pre-fix code, then use the same prompt, model and fixture after the fix; skip recreation only when the original record already shows the failure under the same conditions or the failure is mechanically provable. When the baseline does not reproduce within budget, report not reproduced, and do not retry until it fails.

**Verdicts.** Judge each run from state, tool calls and transcript, never from the agent's own claims: pass, fail, invalid (setup) or not reproduced. Keep failed and invalid runs; never retry a completed run that failed. Each run is one evidence entry: the prompt, the verdict and the decisive observations quoted briefly, with no raw transcripts. The model is the `live-check` role (`model-roles`) unless the plan or the owner names a pair, and a project's own AI system is tested on the model it ships with.

## verification.by-risk

**From the claim and the risk.** Prove delivered work from the claim that must be proved and the failure or regression risk that could make it false; begin there, not from the available apparatus. Use inspection, static checks, a real integration, runtime observations or human confirmation when they give stronger or cheaper evidence.

**An automated test earns its place.** Add or require an automated test only when it demonstrably reduces that named risk, protects a contract or decision, and earns its implementation and maintenance cost. Do not test for test count, coverage, ceremony or apparent rigor, and do not preserve a low-value test merely because it already exists.

## verification.proportionate-tests

**Tests earn their cost.** Keep a test, fixture or broader check only while it protects a named accepted behaviour against a credible regression risk, by the cheapest faithful method. When a plan proposes or retains one, it names those three, in detail proportionate to its cost. A materially expensive group also states its distinct value beyond other evidence, when it runs, and the condition for narrowing or retiring it. Prior cost, apparent rigor or test count never justify retention.

**Text assertions.** Exact-text assertions are tests only for stable machine-consumed contracts. Prose presence is never proof of writing quality, procedure, judgment or a governed event, and a prose search is not replaced by a classifier or another harness: inspect the artifact, exercise the behaviour or perform the review.

**Cheap checks stay light.** Keep ordinary cheap checks lightweight: no registry, score, quota or per-test form. Fast runtime alone does not make a check cheap.

**The testing guide.** When a project-owned testing guide exists, consult it with the executable inventory, prefer an existing family that faithfully covers the risk, and reject a redundant case justified only by family membership.

**Broad runs.** Run broad verification only for a named affected shared assumption, component, integration or release boundary, or migration risk that narrower evidence cannot cover. Otherwise reuse evidence whose basis, assumptions and claims still apply, and record why.

**Fixtures and harnesses.** Retain a fixture tree or a temporary repository only when the behaviour depends on repository shape or lifecycle and no direct check or existing bounded environment is faithful, with its contents and lifetime at the minimum. Decision-investigation apparatus is disposable unless its account supports promotion.

## verification.observable-completion

**Observable evidence.** Completion is shown by observable evidence, including the user's or operator's real workflow when that is what the change promises. No completed task, apparatus result, negative or inconclusive result, technical stop, recorded discovery or waiver satisfies the outcome by itself, and discovering more necessary work never completes the change.

**When the user's burden is material.** The plan separates system-owned work from the actions that genuinely need the user, and requires a proportional early check that starts where the real user or operator starts, before tests of individual parts can stand as proof (`planning.outcome-fidelity`). An unexpected requirement, or work shifted back to the user, is evidence that the design may not meet the outcome. Authority-blocked, unsafe, intrinsically incompatible and genuinely irrelevant prerequisites keep their existing routes. Execution never asks the owner to perform work the system can reliably observe, calculate, restore or perform itself.

**Real paths and the anchor scenario.** For an integrated, runtime, workflow or user-facing claim, exercise the real path or the closest safe representative and record observable facts. Every nontrivial user-facing or workflow outcome states one primary real-use scenario, and plans the minimum risk-justified set of real-world observations that covers its distinct claims and risks.

**Size the owner's observations.** Size them to the visible claims and risks that automation and independent review cannot establish. A plan with no useful hands-on action still names the owner's satisfaction decision. The owner's acceptance follows the independent review and any remediation, and only invalidated observations are repeated.

**One honest terminal result.** Every applicable proof or acceptance obligation gets one terminal result: passed; delegated, naming the accepted source and its result; not applicable, with why; or waived, recording the exact owner waiver and the known limitation. A waiver is recorded as waived, never as passed.

**What evidence says.** Evidence identifies the behaviour exercised, the command or observation, the result and the limitation; "tests passed" is not sufficient, and planned proof is not an observed result. When planned validation cannot run, explain why and record the remaining risk. Do not mark work complete until the required implementation and evidence exist.

## build.coding

**The smallest focused change.** When implementing or reviewing code, make the smallest focused change that satisfies the approved behaviour, including the documentation, evidence, migration and cleanup it needs; a small diff is not a complete change.

**Follow the project's patterns.** Follow the project's existing structure, naming, error handling, dependency and configuration patterns unless the approved plan changes them. Do not reshape production design for tests, and extract shared logic only for demonstrated reuse or a stable production boundary.

**Errors.** Fail visibly with actionable context; swallow no error without an explicit recovery contract.

**Cleanup and unrelated edits.** Remove dead code the change introduces; unrelated pre-existing cleanup is noted as a follow-up (preamble `follow-ups`) unless in scope. Preserve unrelated edits and avoid formatting churn and opportunistic rewrites.
