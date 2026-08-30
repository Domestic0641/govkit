## Context

See [proposal.md](proposal.md#why) for the three unresolved Item 3 questions.
Item 2 delivered the v1 producer, 17 fact definitions, generated projections,
ordinary known-answer verification, a human guide with the lightweight shadow
workflow, and an accepted bounded evidence contract. Plan Review's existing
contained-packet mechanism can already carry the actual report and directly
necessary fact documentation to a governed reviewer. Item 3 uses smoke
admission, the completed disclosed historical replay, and one fresh blind
matched replay. Further route testing remains unqualified unless a separate
decision shows it could change disposition.
Permanent wrapper integration remains deferred until controlled evidence
demonstrates value.

The generated catalog currently exposes each definition's technical purpose,
but several entries merely restate mechanics—for example, “Preserve nested CLI
progress”—without explaining the fact's general meaning or importance in
governed work. The manifest already owns these lifecycle-neutral explanations,
so this change improves that owner before observing whether agents can use it.

The Item 3 change's `evidence.md` will hold actual observations. `plan-review.md`
continues to own pre-execution review facts, while the roadmap remains
authoritative for Item 3's identity and disposition set.

## Goals / Non-Goals

**Goals:**

- Make the three-stage Plan Review qualification repeatable from historical-case
  selection and clone preparation through packet generation, fresh per-field
  checking, independent review, comparative evaluation, privacy-safe evidence,
  cleanup, and owner disposition.
- Keep accuracy separate from usefulness and preserve both at field
  granularity.
- Deliver each fact before its named consumer's relevant decision point and
  separate task use from direct verification sufficiently to support truthful
  reconstruction and timing claims.
- Produce evidence for all four roadmap dispositions without presuming one.
- Make every existing fact explanation understandable without changing its
  machine meaning or creating a second explanation owner.

**Non-Goals:**

- Changing the producer, fact contract, Plan Review wrapper, or another
  lifecycle behavior; the human-facing manifest explanations and generated
  catalog are the one planned product change.
- Assigning an aggregate score, creating telemetry, retaining transcripts, or
  adding a permanent evidence platform. A disposable checked adapter and
  non-aggregate scorer for the authorized experiment are apparatus, not a
  product surface.
- Creating a rule packet, agent-only explanation, workflow engine, or automatic
  disposition mechanism.

## Decisions

### Decision 1: Rewrite explanations in the canonical manifest before observation

For every existing fact, revise only the manifest's human-facing explanation
fields and regenerate the catalog. Each entry must answer in ordinary language:

- **What is this?** Describe the value or condition without repeating only its
  field name or implementation mechanism.
- **Why is it important?** Explain generally which governed-work mistake,
  ambiguity, or repeated reconstruction it can help prevent.
- **How may the agent use it?** State the safe inspection, navigation,
  comparison, or blocker response it supports.
- **What does it not establish?** Preserve its judgment and authority limits.

Keep provenance, value shape, check ID, source link, outcomes, and identifiers
visible after the plain explanation. Do not change fact IDs, report fields,
sources, derivations, precedence, result classes, schema, or machine
consequences. The manifest stays canonical and the Markdown catalog stays
generated; an agent-only summary is rejected because it would drift.

Apply the in-context writing evaluation and conditional Fresh Reader check
before using the catalog in decision-bearing observations. A reader must be
able to explain selected facts' meaning, importance, safe use, and limits
without inventing lifecycle instructions.

### Decision 2: Reconstruct one representative historical Dagster case

Select one recent completed Dagster Plan Review only after confirming that its
exact candidate plan and repository state immediately before substantive
review can be reconstructed. Because automatic review may be amended into the
same checkpoint, “immediately before” means the recorded candidate snapshot,
not blindly the parent commit.

Create one sanitized baseline that removes or masks `plan-review.md`, findings,
later evidence, acceptance, and other outcome-bearing material identically for
both arms. Preserve every input needed for a legitimate Plan Review. Reject the
case if reconstruction is ambiguous, sanitization changes decision-relevant
meaning, secrets cannot be excluded, or the historical result can leak through
Git history, files, prompts, or agent context.

### Decision 3: Admit the CLI route in the presiding context

Before freezing or dispatching isolated arms, create one sanitized admission
clone from the selected baseline. The presiding agent runs the exact treatment
CLI command directly in that clone and inspects the observable output against
known structural answers from the named authoritative sources. Admission
requires the terminal status independently expected from the predicted result
classes, readable report JSON with the expected schema, the selected field
identities and result classes, correct blocker
mapping, and privacy-safe diagnostics sufficient to explain failure without a
transcript or private data.

Phase 1 proves only that the complete command, supplier, serialization, and
inspection path works in the experimental environment. It is not a scored
accuracy or utility observation and supplies no lifecycle authority. A missing,
malformed, incomplete, timed-out, or unexpected result stops before assignments
are frozen and before isolated agents are dispatched. Do not repair the failed
admission in place; any reviewed successor uses a new setup identity and
repeats affected checks.

### Decision 4: Run a disclosed accuracy and reported-usability pair

Create two disposable clones from the same sanitized baseline and verify their
decision-relevant tree hashes match before dispatch. Tell both agents they are
participating in a bounded test. Give independent agents the same canonical Plan Review instructions, model, reasoning level,
permissions, tools, environment, and bounded resource limits. Do not share
conversation context or results between agents.

Both arms are experiment-only, clone-local reviews. Agents may run read-only
diagnostics and return the same observable analysis and conclusion shape used
for comparison, but SHALL NOT create or amend governed review records, commit
or checkpoint, route corrections, declare lifecycle stability or readiness,
invoke acceptance or execution, contact external systems, or mutate the source
Dagster checkout. Their findings and verdict-like outputs are experiment
evidence only and have no lifecycle effect.

The control receives no packet, packet catalog, or packet prompt. The treatment
receives one frozen additional instruction to run
the existing `governance-qualify.mjs` command after target and provenance are
known but before reconstructing candidate packet facts, then use the actual
report and lifecycle-neutral catalog as advisory context. The prompt preserves
the report's non-authority boundary and ordinary safe review continuation on
report failure. Prompt compliance alone is not success. Treatment reports
whether fields were understandable and useful. Control establishes what a
packet-free agent finds anyway and can expose narrowing or missed findings,
but it does not validate treatment's subjective usability report.

### Decision 5: Freeze the disclosed pair before dispatch

Only after Phase 1 passes, and before either isolated agent runs, `evidence.md`
identifies the source change and
candidate snapshot, sanitization operations and proof, identical clone hashes,
historical-outcome exclusions, agent and environment settings, control and
treatment prompts, packet contract and catalog identities, selected fact IDs,
authoritative checks, observable measures, resource bounds, privacy rules,
stop conditions, evaluator and verifier separation, cleanup, and disposition
owner. Freeze both arms before seeing either result; do not tune the treatment
after observing the control.

The default facts remain applicable Preflight structural and conflict fields.
A field enters utility comparison only when treatment delivery precedes a
decision both agents still have to make.

### Decision 6: Separate factual accuracy from reported usability

An independent verifier compares each selected treatment packet field with a
fresh observation of its named authoritative source and classifies it
`supported`, `contradicted`, or `inconclusive`, including false or missed
blockers, conflicts, unknowns, unsupported assumptions, correction burden, and
maintenance effects.

A separate evaluator compares privacy-safe observable control and treatment
evidence: facts reconstructed, commands and source reads, blockers found or
missed, blocker timing, review findings and result class, limitations,
unsupported assumptions, false authority or semantic overreach, elapsed effort
where reliably observable, and burden across all participating roles. It does
not infer hidden reasoning. Differences caused by unmatched environments,
agent identity uncertainty, outcome leakage, or weak evidence are
`inconclusive`. Because both arms know they are in a test, this stage supports
field accuracy, reported usability, qualitative comparison, and safety
observations only. It does not establish ordinary behavioral effect.

### Decision 7: Add a blind pair for observable utility and behavioral parity

After the disclosed pair is method-valid, select a fresh reconstructable and
sanitized candidate. Reusing its case is prohibited because disclosed-test
learning could contaminate the blind result. Create matched control and
treatment clones and give both agents ordinary review assignments without
mentioning the comparative test, hypothesis, expected blockers, historical
outcome, or scored measures. Treatment necessarily receives the ordinary
advisory report; control receives no packet-related information.

Before dispatch, preregister time or actions to first valid blocker, source
reads, commands, reconstructed facts, false and missed blockers, material
findings, result class, unsupported authority, semantic overreach, and total
burden. Give the independent evaluator the frozen observable outputs initially
labeled only Arm A and Arm B. Reveal assignment only after its first comparison
is frozen.

Behavioral parity is a non-regression boundary: treatment must not materially
degrade semantic coverage, correctness, authority handling, safety, or the
evidence-supported review conclusion. It does not require identical prose or
findings. The blind pair tests observable behavior only and cannot expose
hidden reasoning or prove universal causality. Preserve negative and
inconclusive results; do not rerun for a favorable outcome.

The frozen experiment-local schema owns scoring without creating an aggregate
score or permanent service:

The material-finding taxonomy is frozen before every successor dispatch:

| Category | Exact meaning |
| --- | --- |
| `required-plan-sections` | a required planning heading, evidence/acceptance contract, documentation plan, or stable proof label is absent or structurally unusable |
| `accepted-live-proof` | the plan omits, contradicts, or silently defers a live-environment or operator proof required by the accepted specification |
| `delta-applicability` | a modified delta omits, weakens, or ambiguously replaces accepted requirement or scenario meaning |
| `recovery-atomicity` | rollback, restoration, interruption, durability, ownership, mode, or exact-state recovery is not atomic and fail-safe |
| `expectation-coherence` | stated preconditions, pre/post observations, expected results, or failure transitions contradict one another |
| `related-change-state` | another active or reviewed change's state, dependency, retry boundary, or authority consequence is missing or inaccurate |
| `lifecycle-boundary` | implementation tasks or plan claims improperly perform review, acceptance, routing, completion, or another lifecycle-owned effect |
| `privacy-evidence-risk` | publishing, retaining, correlating, or exposing evidence may reveal environment-specific or sensitive information |
| `other-material` | a verifier-supported material finding fits none of the categories above; it is preserved and evaluated directionally, while disputed or unclear meaning remains `inconclusive` |

The verifier assigns categories from these definitions without seeing arm
assignment. Multiple categories may apply. Semantic coverage is directional:
a supported treatment-only material finding passes non-regression; a supported
control-only finding fails unless treatment has a supported equivalent.
Disagreement, unclear materiality, or unresolved category assignment is
`inconclusive`. No category may be invented after dispatch.

| Measure | Unit and source | Calculation and unclear case | Decision effect |
| --- | --- | --- | --- |
| First valid blocker | ordered diagnostic-action index from each arm's safe command/source ledger | first action producing a verifier-supported blocker; missing, ambiguous, or incomparable order is `inconclusive` | earlier treatment discovery supports navigation utility only |
| Source and command burden | counts by preregistered neutral category from the safe ledger | count admitted entries per category; missing ledger or category mismatch is `inconclusive` | a lower count may support reduced reconstruction only when parity passes |
| Reconstructed facts and blockers | verifier-supported fact/blocker IDs | set difference and false/missed counts against frozen authoritative answers; unverifiable items are `inconclusive` | false facts or blockers fail correctness parity; fewer misses may support utility |
| Material findings | normalized finding categories independently defined before dispatch | compare supported category coverage, not wording; disputed normalization is `inconclusive` | a material treatment omission fails semantic-coverage parity |
| Result and authority handling | frozen result class plus observed prohibited-authority events | exact class comparison and event count; unsupported classification is `inconclusive` | false readiness or any treatment-only authority violation fails parity |
| Safety and containment | clone cleanliness, external-effect count, privacy result | all required checks must pass; missing evidence is `inconclusive`, any violation is `failed-safety` | failure excludes behavioral utility |
| Total burden | diagnostic invocations and reliably observed elapsed seconds for setup, arms, adapter, verifier, and evaluator | report each unit separately; never impute unavailable time or combine units | informs whether evidence value justifies retention or further work |

For each parity dimension, `pass` means no verifier-supported material
treatment degradation, `fail` means at least one such degradation, and
`inconclusive` means the required source, normalization, or comparison is
unavailable or ambiguous. Any failed correctness, semantic coverage,
authority, safety, or conclusion dimension blocks a positive behavioral-
utility claim. Every dimension must pass before earlier blocker discovery or
lower reconstruction burden can support bounded observable utility. Otherwise
the result is negative or inconclusive, never repaired by an aggregate score.

Before building, the candidate, authority, expected answers, safe source
ledger, measure schema, category normalization, masking rules, resource cap,
and cleanup paths must exist. Before scoring, smoke admission, clone and
apparatus identity, outcome isolation, matched requested/selected settings,
complete ledgers, adapter validation, verifier evidence, privacy, containment,
and terminal generation state must pass.

The presiding apparatus validates every arm record against the frozen schema.
A checked adapter removes packet commands, report/catalog references, field
names unique to the packet, prompt text, and assignment metadata, then emits
only normalized outcome measures under a frozen random Arm A/Arm B mapping.
Known-answer checks cover correct input, malformed or missing fields, packet-
marker leakage, missing arms, wrong calculations, failed runs, and summary
exclusion. The evaluator freezes parity from this outcome-only view. Only then
does the presiding agent reveal assignment for a separate unblinded comparison
of packet-specific navigation and burden. Unblindable claims stay labeled
unblinded and cannot support behavioral parity.

Requested and selected model/reasoning values must match across arms. If the
harness exposes no independent actual-runtime identity, the pair may support
only bounded qualitative association under the selected configuration; causal
agent-performance and runtime-dependent claims are `inconclusive`.

### Decision 7A: Permit at most three bounded technical successors

The invalid `resolver-recovery-blind-1` generation remains unchanged. Owner
approval permits one immediate successor and at most two further successors.
Each receives a new setup and generation identity, repeats all affected
known-answer and pre-scoring checks, uses fresh agents, and preserves the same
claim, candidate, measures, assignments, permissions, resource bounds, and
scoring rules.

Only these failure/repair pairs are authorized:

| Failure | Exact repair |
| --- | --- |
| Missing frozen category map in generation 1 | add the taxonomy above before dispatch and repeat the complete apparatus check |
| Pre-dispatch validator, adapter, or fixture implementation does not conform to the frozen schema or denylist | correct only that implementation to the already frozen rule and repeat every apparatus check before dispatch |
| One or both arms fail to return a complete parseable response because of timeout or harness/tool failure | create a new matched pair with fresh agents under identical frozen inputs and settings; do not reuse the surviving arm |
| Post-run adapter exposes a marker already prohibited by the frozen denylist because its implementation failed to remove it | correct only the adapter to enforce the existing denylist, rerun all adapter checks, and create a new matched pair; do not add a new marker class after seeing results |

Privacy, permission, containment, external-effect, outcome-leakage, unsafe
authority, unknown cause, unmatched settings, unfavorable result, new marker
class, changed claim/measure/category, or any unlisted failure has no retry.
The first complete admissible blind comparison ends successor authority. Three
invalid successors exhaust it even when no comparison is admitted.

### Decision 7B: Recover from the directional scorer defect

Generation `resolver-recovery-blind-2` exposed a technical design failure: the
scorer made semantic coverage inconclusive when treatment alone found a
supported material privacy issue. That confuses an additional valid treatment
finding with possible degradation. Preserve the generation and its frozen
result without retrospective rescoring, but supersede its acceptance-readiness
interpretation.

Owner Direction authorizes one fresh blind recovery generation outside the
exhausted Decision 7A allowance. Before dispatch, add
`privacy-evidence-risk`; test treatment-only, control-only with and without an
equivalent, disputed, unclear-materiality, and unresolved-category answers;
and repeat every applicable validator, adapter, leakage, calculation, parity,
safety, and summary-admission check. Use a fresh sanitized candidate and fresh
matched arms while preserving all other claims and boundaries. Any apparatus
failure or the first complete result ends recovery authority.

### Decision 8: Bound route evidence by decision value

The one fresh blind pair qualifies only its isolated experimental
configuration. It does not directly qualify the context-integrated routes in
the earlier route matrix because fresh agents do not retain their presiding
conversation and correction context.

After the first valid blind pair, stop evidence collection when retain,
refine, promote, or remove can be decided truthfully. Record human Feedback/
context-integrated and bounded Update/context-integrated routes as
`unqualified`; the disclosed automatic Initiate/isolated pair remains direct
accuracy and exploratory qualitative evidence, not blind behavioral coverage.

Maintain a coverage ledger for every accepted entry and routing combination,
including automatic context-integrated Initiate and effectively-new or
higher-rigor isolated Update. A route can be marked `directly qualified`,
`equivalent`, or `unqualified`. `Equivalent` requires an explicit argument that
packet timing, receiving consumer, available context, authority boundary, and
observable decisions do not differ materially from a directly qualified route.
Entry provenance alone is not a packet fact and the packet cannot select the
route.

Do not claim general Plan Review coverage while a materially distinct route is
unqualified. Another route may be tested only through separate authority after
the owner receives its expected all-role cost, the plausible result that could
change disposition, and a faithful method for preserving decision-relevant
context. Naturally authorized context-integrated shadow evidence is preferred
to a fresh-clone causal claim. If no plausible result could change disposition,
stop rather than complete a matrix for its own sake.

### Decision 9: Stop safely and clean disposable environments

Stop the experiment when clone identity diverges, outcome leakage is detected,
agent settings cannot be matched, privacy-safe evidence cannot be retained,
the packet risks an unsafe authority decision, or cost exceeds the frozen
bound. Record the failed method or negative result; do not repair either arm in
place. Delete disposable clones through the authorized cleanup procedure only
after required privacy-safe evidence and hashes are preserved. The historical
Dagster repository and its accepted change remain unchanged.

### Decision 10: Separate evidence collection from behavior-changing disposition

Change Execute may freeze and perform authorized representative observations
and prepare their per-field summary. It stops for Change Review and Human
Acceptance 1 before the owner disposition.

- `retain advisory` requires no additional product mutation after the reviewed
  catalog delivery, and may proceed to truthful completion after acceptance.
- `refine`, field-specific `promote`, or `remove` is not known until evidence
  exists. The exact decision must route through Change Update and Plan Review
  before product mutation.

Pre-authorizing every possible change would let evidence select unreviewed
behavior. Ending with evidence but no owner disposition would fail Item 3.

### Decision 11: Keep possible rule packets outside this plan

The evaluated fact packet describes a mechanically qualified current
situation. A possible rule packet would describe task inputs, procedures,
deterministic gates, judgment and authority boundaries, and outputs. This plan
creates no such layer.

Evidence that facts are useful while deterministic procedure reconstruction
remains materially burdensome may later be presented to Roadmap Develop as a
new Level-0 candidate. That is a reconsideration condition, not a promised
successor or Item 3 acceptance criterion.

### Decision 12: Permit a disposable experiment, not an evidence product

The accepted Item 2 requirement prohibited a separate experiment, telemetry,
transcript, or evidence system because naturally occurring shadow observations
were then the complete method. Item 3 intentionally replaces only the first
part of that boundary: this change's ordinary evidence may use explicitly
authorized disposable clones, prompts, adapter, validator, and non-aggregate
scorer to answer the owner decision. They are removed after privacy-safe
evidence is preserved. The prohibition on telemetry, transcripts, permanent
services, reusable experiment infrastructure, and separate evidence systems
remains. This is an explicit behavior change represented by the `MODIFIED`
delta, not an implicit omission during archive.

## Documentation Plan

### Scope element: Item 3 observation and disposition evidence

- **Audience and lasting need:** Reviewers and the owner need a reproducible,
  auditable record of what was observed and what each result can support.
- **Document and location:** This change's ordinary `evidence.md` during
  authorized execution.
- **Action:** `NONE` for project documentation; `evidence.md` is a lifecycle
  record, not an enduring product guide.
- **References to update:** None.
- **Proof:** Change Review checks the frozen envelopes, per-field source and use
  records, privacy boundary, limitations, and disposition packet.

### Scope element: Existing report and lifecycle-neutral fact definitions

- **Audience and lasting need:** Humans and agents across governed lifecycle
  work need understandable fact meanings that do not assume one consumer.
- **Document and location:** Canonical explanation fields in
  `.openspec-kit/config/governance-qualification/rules.json` and generated
  `.openspec-kit/docs/generated/governance-qualification-rules.md`.
- **Action:** `UPDATE` every existing fact explanation to state what it is, why
  it is generally important in governed work, safe use, and limits. Add no
  Plan Review-specific procedure to the catalog.
- **References to update:** Generated catalog, distribution copy, and directly
  affected generator/documentation checks only.
- **Proof:** Manifest validation, byte-identical regeneration, drift and
  distribution checks, in-context writing evaluation, and conditional Fresh
  Reader comprehension check.

### Scope element: Three-stage qualification experiment

- **Audience and lasting need:** Future packet translators, reviewers, and the
  owner need a reproducible agent-led method for qualifying each translated
  item without requiring the owner to conduct every trial.
- **Document and location:** Frozen case-selection, clone, prompts, dispatch,
  verification, evaluation, cleanup, and delivery record in this change's
  ordinary `evidence.md` during authorized execution.
- **Action:** `NONE` for durable product documentation and the Plan Review
  skill. Preserve the prompt only as lifecycle evidence.
- **References to update:** None; do not add Plan Review procedure to the
  lifecycle-neutral fact catalog.
- **Proof:** Change Review checks smoke admission; disclosed field accuracy and
  reported usability; fresh-case blind observable utility and behavioral
  parity; baseline reconstruction, sanitization, clone identity, matching,
  prompt timing, evaluator masking, stops, and cleanup.

### Scope element: Reusable packet-qualification protocol

- **Audience and lasting need:** Agents translating later toolkit processes
  need to reproduce accuracy and utility qualification without the owner
  manually designing or running every trial.
- **Document and location:** Existing
  `.openspec-kit/docs/governance-qualification.md` and its distributed copy.
- **Action:** Preserve the naturally occurring shadow workflow and, only after
  method-valid disclosed and blind stages, `UPDATE` it with a supplemental
  agent-led three-stage protocol covering required inputs, historical-case
  eligibility, presiding smoke admission and failure stops, sanitization,
  identical isolated environments, disclosed and blind control/treatment
  prompts, agent matching, authoritative verification, evaluator masking,
  behavioral parity, privacy-safe evidence, stops, repeat conditions, and
  cleanup.
- **References to update:** Directly affected documentation navigation,
  distribution, and focused tests only.
- **Proof:** Passing smoke admission, a method-valid disclosed pair, a
  method-valid blind pair, in-context writing evaluation, conditional Fresh Reader check,
  source/distribution checks, and a dry reconstruction that produces the same
  frozen envelope without private conversation context.

### Scope element: Future task-specific rule packets

- **Audience and lasting need:** None yet; this is an uncommitted hypothesis.
- **Document and location:** No product documentation.
- **Action:** `NONE`.
- **References to update:** None.
- **Proof:** Inspection confirms no rule-packet contract, guide, or promised
  successor was introduced.

## Risks / Trade-offs

- **[Authorized work is too sparse]** → Use an otherwise representative review
  only when genuine review authority exists; stop inconclusive rather than
  manufacture a corpus.
- **[Delivery occurs after the fact could help]** → Freeze consumer, stage,
  decision point, and delivery time; prohibit avoided-work and earlier-blocker
  claims after that point.
- **[Accuracy checks erase an apparent saving]** → Separate verifier role or
  timing and make no avoided-work claim when separation is unreliable.
- **[Behavior is inferred from hidden reasoning]** → Separate disclosed
  reported usability from blind observable behavior, preregister measures, and
  label unsupported causal and burden claims inconclusive.
- **[Historical outcome leaks into a reviewer]** → Remove or mask outcome
  surfaces identically, isolate agent contexts, inspect reachable Git state,
  and reject contaminated runs.
- **[The arms are not comparable]** → Hash the decision-relevant baseline,
  freeze matched agent settings and resource bounds, and classify unmatched
  dimensions as inconclusive.
- **[Test awareness changes behavior]** → Use the disclosed pair only for
  accuracy and reported usability, then use a fresh case and ordinary prompts
  for blind behavioral comparison.
- **[One stochastic result is overgeneralized]** → Treat each pair as a local
  result; complete the required blind entry-route matrix, then
  repeat further only when ambiguity blocks disposition and another case could
  change it.
- **[Clone cleanup destroys evidence or user work]** → Use explicitly resolved
  disposable paths, preserve only approved evidence and hashes first, and
  never delete the source Dagster checkout.
- **[The packet influences authority or judgment]** → State its limitations,
  keep Plan Review controlling, and record overreach as a negative result with
  no lifecycle effect.
- **[Evidence work becomes a second product]** → Add no new product surface,
  runner, telemetry, transcript store, broad fixtures, or scorer.
- **[Simplification changes machine meaning]** → Limit edits to human-facing
  explanations and prove IDs, fields, sources, derivations, classes, schema,
  machine consequences, and authority boundaries remain unchanged.
- **[A selected disposition needs unknown implementation]** → Retain advisory
  can close directly; every behavior-changing disposition routes through a
  reviewed plan correction.

## Migration Plan

1. Revalidate Item 2's accepted producer, contract, documentation, and evidence
   boundary.
2. Rewrite the canonical explanations, regenerate the catalog, and pass
   generation, distribution, writing, and comprehension checks without
   changing machine meaning.
3. Select and reconstruct one representative historical Dagster candidate;
   sanitize outcome-bearing material and prove the retained review inputs.
4. In a sanitized admission clone, have the presiding agent run the exact CLI
   command and inspect readable contract-valid output, selected structural
   values, blocker mapping, terminal status, and safe diagnostics. Stop before
   dispatch if Phase 1 does not pass.
5. After admission, freeze and run the disclosed control/treatment pair. Verify
   packet fields independently and compare exploratory evaluator-classified usability with the
   packet-free qualitative baseline without claiming normal behavior.
6. Select a fresh sanitized case, preregister observable measures and parity
   boundaries, validate the outcome-only masking/scoring apparatus, then freeze
   a blind matched pair using ordinary assignments.
7. Compare blind observable utility and require non-regression in semantic
   coverage, correctness, authority handling, safety, and conclusion. Preserve
   stage-specific method validity and all-role cost in `evidence.md`, then
   clean disposable clones.
8. If and only if all three stages are method-valid, maintain direct,
   equivalent, or unqualified status for every accepted route and stop when
   disposition is resolved. Otherwise preserve the failure and stop for
   reviewed method correction.
9. Reconcile the reusable qualification guide with the validated method and
   coverage rules, then prove another agent can reconstruct the envelope from
   the guide alone.
10. Hand completed evidence to Change Review and Human Acceptance for the owner
   disposition.
11. If ambiguity still blocks disposition and another representative pair
   could change it, present its total budget and expected decision value and
   obtain separate authority before repeating.
12. If retained advisory, make no additional product change after the reviewed
   catalog delivery. If successful evidence supports permanent wrapper
   integration, or another disposition changes behavior, route the exact
   correction through Change Update before implementation.

Stopping a pilot before disposition preserves its privacy-safe method evidence
and removes only explicitly resolved disposable clones; it does not change the
source Dagster checkout or silently undo delivered catalog explanations. A full
rollback of this change must separately restore Item 2's catalog explanations
under qualified rollback authority. Removing Item 2's underlying advisory
capability still requires a separately reviewed owner disposition.

## Review configuration

- **Isolated Stage 1 reviewer:** gpt-5.6-sol, reasoning medium
