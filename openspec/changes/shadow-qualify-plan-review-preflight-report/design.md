## Context

See [proposal.md](proposal.md#why) for the two unresolved Item 3 questions.
Item 2 delivered the v1 producer, 17 fact definitions, generated projections,
ordinary known-answer verification, a human guide with the lightweight shadow
workflow, and an accepted bounded evidence contract. Plan Review's existing
contained-packet mechanism can already carry the actual report and directly
necessary fact documentation to a governed reviewer. Item 3 will test that
delivery in one matched historical replay: identical sanitized Dagster clones,
independent control and treatment agents, and an independent evaluator.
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

- Make a Plan Review control/treatment replay repeatable from historical-case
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
  adding a permanent evidence platform.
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

### Decision 4: Run matched isolated control and treatment clones

Create two disposable clones from the same sanitized baseline and verify their
decision-relevant tree hashes match before dispatch. Give independent agents
the same canonical Plan Review instructions, model, reasoning level,
permissions, tools, environment, and bounded resource limits. Do not share
conversation context or results between agents.

Both arms are experiment-only, clone-local reviews. Agents may run read-only
diagnostics and return the same observable analysis and conclusion shape used
for comparison, but SHALL NOT create or amend governed review records, commit
or checkpoint, route corrections, declare lifecycle stability or readiness,
invoke acceptance or execution, contact external systems, or mutate the source
Dagster checkout. Their findings and verdict-like outputs are experiment
evidence only and have no lifecycle effect.

The control receives no packet, packet catalog, packet prompt, or hint that a
packet exists. The treatment receives one frozen additional instruction to run
the existing `governance-qualify.mjs` command after target and provenance are
known but before reconstructing candidate packet facts, then use the actual
report and lifecycle-neutral catalog as advisory context. The prompt preserves
the report's non-authority boundary and ordinary safe review continuation on
report failure. Prompt compliance alone is not success.

### Decision 5: Freeze Phase 2 before dispatch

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

### Decision 6: Separate factual accuracy from comparative utility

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
`inconclusive`.

### Decision 7: Treat one pair as a method pilot, not universal proof

The first matched pair proves whether the qualification process itself is
reproducible and supplies bounded local evidence about this packet on this
case. It cannot establish a universal productivity effect. Preserve negative
and inconclusive results; do not rerun merely to obtain a favorable outcome.

After the first method-valid pair, run the additional pairs required by
Decision 8's entry-route matrix. Beyond that coverage, repeat only when agent
variability or case-specific ambiguity prevents disposition and another
authorized representative case could change the decision. Every additional
pair uses the same frozen protocol or records and reviews an exact method
change before dispatch.

### Decision 8: Qualify materially distinct entry and consumer routes

Once the first pair establishes a method-valid protocol, repeat it on the
smallest set of historical candidates that covers materially distinct Plan
Review delivery conditions:

| Required route | Entry provenance | Stage 1 context |
| --- | --- | --- |
| Human Feedback or direct review | human | context-integrated |
| First complete plan from Change Initiate | automatic | isolated |
| Bounded correction from Change Update | automatic | context-integrated |

Maintain a coverage ledger for every accepted entry and routing combination,
including automatic context-integrated Initiate and effectively-new or
higher-rigor isolated Update. A route can be marked `directly qualified`,
`equivalent`, or `unqualified`. `Equivalent` requires an explicit argument that
packet timing, receiving consumer, available context, authority boundary, and
observable decisions do not differ materially from a directly qualified route.
Entry provenance alone is not a packet fact and the packet cannot select the
route.

Do not claim general Plan Review coverage while a materially distinct route is
unqualified. Additional pairs follow the same frozen protocol and require
separate execution authority, but no new method design when the protocol and
evidence fields remain unchanged.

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

### Scope element: Paired qualification pilot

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
- **Proof:** Change Review checks baseline reconstruction, sanitization, clone
  identity, outcome isolation, matched agent settings, prompt identity and
  timing, actual report and catalog delivery, independent accuracy checks,
  comparative results, stops, and cleanup.

### Scope element: Reusable packet-qualification protocol

- **Audience and lasting need:** Agents translating later toolkit processes
  need to reproduce accuracy and utility qualification without the owner
  manually designing or running every trial.
- **Document and location:** Existing
  `.openspec-kit/docs/governance-qualification.md` and its distributed copy.
- **Action:** Preserve the naturally occurring shadow workflow and, only after
  a method-valid pilot, `UPDATE` it with a supplemental agent-led paired
  protocol covering required inputs, historical-case eligibility, presiding
  Phase-1 CLI admission and failure stops,
  sanitization, identical isolated environments, control/treatment prompts,
  agent matching, authoritative verification, independent comparison,
  privacy-safe evidence, stops, repeat conditions, and cleanup.
- **References to update:** Directly affected documentation navigation,
  distribution, and focused tests only.
- **Proof:** A passing Phase-1 admission, method-valid Phase-2 pair, in-context
  writing evaluation, conditional Fresh Reader check,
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
- **[Behavior is inferred from hidden reasoning]** → Retain observable actions
  and cautious agent-reported use only; label unsupported causal and burden
  claims inconclusive.
- **[Historical outcome leaks into a reviewer]** → Remove or mask outcome
  surfaces identically, isolate agent contexts, inspect reachable Git state,
  and reject contaminated runs.
- **[The arms are not comparable]** → Hash the decision-relevant baseline,
  freeze matched agent settings and resource bounds, and classify unmatched
  dimensions as inconclusive.
- **[One stochastic result is overgeneralized]** → Treat the first pair as a
  method pilot and local result; complete the required entry-route matrix, then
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
5. After admission, freeze matched control and treatment clones, prompts, agent
   settings, measures, verifier/evaluator roles, privacy, stops, and cleanup.
6. Dispatch the independent agents, verify packet fields against authoritative
   sources, and compare observable control/treatment outcomes.
7. Preserve the per-field accuracy, comparative utility, method-validity, and
   all-role cost evidence in `evidence.md`, then clean disposable clones.
8. If and only if the pair is method-valid, apply the same frozen protocol to
   the required human, automatic Initiate, and automatic bounded Update routes;
   maintain direct, equivalent, or unqualified status for every accepted route.
   Otherwise preserve the failure and stop for reviewed method correction.
9. Reconcile the reusable qualification guide with the validated method and
   coverage rules, then prove another agent can reconstruct the envelope from
   the guide alone.
10. Hand completed evidence to Change Review and Human Acceptance for the owner
   disposition.
11. If required coverage is complete but ambiguity still blocks disposition
   and another representative
   pair could change it, obtain separate authority before repeating.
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
