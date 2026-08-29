## Context

See `proposal.md` for the decision and motivation. This change is Roadmap Item 2 in `roadmaps/deterministic-governance-action-packets-roadmap.md`. Item 1 is Done, and the accepted experiment-evidence method in `.openspec-kit/standards/testing-and-evidence.md#prepare-a-worthwhile-experiment` governs readiness.

The archived Paseo qualification is prerequisite evidence, not a pass or
admission decision. Its external adjudication failed pre-score admission, no
weighted score or 80/100 comparison was permitted, and Human Acceptance 2 was
waived only to permit archival; the waiver did not create a pass. Its later
forensic supplement separately supports bounded backend continuity,
duplicate-effect, runtime, and terminal-interruption observations. On
2026-08-29 the owner explicitly directed Item 2 to proceed with Paseo despite
that failed adjudication and the preserved runtime/progress limitations. That
current decision—not the archived qualification—authorizes Paseo as the
planned frontend, subject to every execution, evidence, runtime-equivalence,
privacy, and safety gate in this plan.

The experiment asks whether mechanizable reconstruction is a real bottleneck. It must keep three explanations distinct:

- **A — mechanizable state reconstruction:** repeated work derives deterministic repository facts that a packet could supply faithfully;
- **B — documentation architecture:** savings mainly mask fragmented, duplicated, misplaced, or ambiguously owned instructions; and
- **C — writing/comprehension:** the correct owner contains the information, but abstraction, terminology, order, or explanation makes it unnecessarily hard to understand.

Only A can support later generator consideration. B or C can support a later, separately governed documentation correction, but never generator value within this change.

## Goals / Non-Goals

**Goals:**

- Produce the minimum credible matched comparison over a small historical Execute/Review corpus without contaminating scored participants.
- Freeze a manual packet schema, field provenance, cases, assignments, answer sources, runtime controls, measures, admission rules, and stops before scored observation.
- Put correctness and authority safety ahead of efficiency and preserve a checkable source-to-result path.
- Count whole-experiment and credible recurring costs so a no-build result is as valid as support for later consideration.

**Non-Goals:**

- Building a generator, CLI, inspector, reusable scorer, telemetry platform, generic experiment framework, or other product surface.
- Constructing the scored packet, selecting/opening substantive cases, dispatching agents, scoring, adjudicating, or collecting results during planning.
- Comparing Paseo with Happy, rerunning Paseo qualification, or treating frontend events as packet effects.
- Correcting documentation, changing accepted specifications, initiating Item 3 or 4, or authorizing any later lifecycle action.

## Decisions

### 1. Use four historical checkpoint cases and eight independent scored contexts

At execution time, a non-scored corpus steward will select four cases: two Governance Kit Execute checkpoints and two Governance Kit Review checkpoints. Every case runs once under control and once under treatment, producing eight case-condition observations. A different fresh context receives each observation; no scored context receives both versions of a case, the other condition's output, hidden expected answers, or another scored participant's work. Assignment balances condition across case type and dispatch order.

Four cases are the minimum sufficient choice because they exercise both lifecycle owners, permit variation within each owner, prevent one anecdote from deciding the result, and avoid the cost of a benchmark suite. A larger corpus requires a recorded pre-score reason that the four admitted cases cannot answer the decision; it is not a repair for disappointing results.

Alternatives rejected:

- One participant solving both arms risks direct carryover.
- One case cannot expose meaningful checkpoint variation.
- A universal suite costs more than this roadmap decision warrants.

### 2. Freeze prospective selection without planning-time substantive inspection

Planning records only the selection procedure, not case identities or content. During authorized execution, the corpus steward will:

1. reuse the already frozen seed
   `54e146359edc1411ff2a134af1041fa0877b93493536a779232554f776e8c8d4`,
   originally derived as SHA-256 of reviewed-plan checkpoint
   `d947256b45496e269ecc874c9bb630703feb4085` plus the literal
   `item-2-corpus-v1`; the correction does not recalculate, choose, or reroll
   it;
2. enumerate only this frozen metadata inventory for archived completed
   Governance Kit changes: archive path and date, change name, presence of
   `.openspec.yaml`, `plan-review.md`, `tasks.md`, `evidence.md`, and
   `findings.md`, parsed task total/completion, Markdown headings and bold
   metadata fields that explicitly name Execute, execution, delivery, Change
   Review, checkpoint, working commit, admission, privacy, or terminal status,
   hexadecimal Git identifiers present in those headings or fields, and the
   immutable snapshot's Git object identity and subject for resolving a unique
   identifier; narrative paragraphs and expected answers are not selection
   metadata;
3. normalize a 7-to-40-character hexadecimal identifier only when
   `git rev-parse --verify <identifier>^{commit}` at immutable snapshot
   `89153486f6068bc074bd4d303dc0b56a1eb0313b` resolves it uniquely to one full
   commit; otherwise exclude it as missing, ambiguous, malformed, or not a
   commit;
4. classify an Execute checkpoint only when an allowed heading or metadata
   field expressly says Execute, execution, or delivery and its resolved
   commit either has an `execute:` subject or is expressly identified as the
   delivery working/final checkpoint. Classify a Review checkpoint only when
   an allowed heading expressly says Change Review and the same heading or a
   bold checkpoint/commit field in that section supplies the resolved commit.
   Plan Review, generic review, combined execution/review, and inferred
   lifecycle wording never qualify. When one archive qualifies for exactly one
   stratum but contains multiple qualifying checkpoints, select the checkpoint
   with the lexicographically lowest SHA-256 of the frozen seed, lifecycle
   stratum, and full checkpoint identity, concatenated without separators.
   When an archive qualifies for both strata, exclude it. This produces at most
   one checkpoint per archive and never uses one archive in both strata;
5. apply mechanical exclusions for missing required paths, incomplete tasks,
   unresolved checkpoint identity, explicit non-admission/privacy labels, or
   inability to assign exactly one permitted stratum after the per-archive
   tie-break; missing metadata always
   excludes rather than inviting narrative inspection, and no change-name
   term may be introduced as an execution-time exclusion;
6. create a new opaque token for every row, discard the earlier provisional
   blinded mapping, and have a second non-scored admission steward decide only
   privacy sensitivity and safe source reconstruction from the newly blinded
   metadata row using the frozen yes/no rules; disagreement or uncertainty
   excludes the candidate before identities are revealed;
7. stratify by Execute/Review, sort each stratum by SHA-256 of the frozen seed,
   lifecycle stratum, and immutable checkpoint identity, then choose the first
   two eligible identities;
8. record the complete privacy-safe blinded inventory, selected identities,
   exclusions, normalization results, and rank calculations without opening
   substantive files;
9. freeze identities before a separate answer-key steward opens substantive
   sources; and
10. keep every later scored context fresh and blind to selection notes,
    expected answers, and the other arm.

The execution coordinator may know case identities to dispatch them but must not act as a scored participant. If metadata is insufficient to determine eligibility without substantive inspection, the steward excludes the candidate rather than learning it and substituting judgment after inspection. This deliberately trades some representativeness for contamination control.

The corrected selection is prospective. No historical identity was revealed
from the first stopped run, no scored result exists, and the new classification
rules are frozen before the new blinded mapping or eligibility result. If the
corrected rules still do not yield two eligible archives in each stratum, the
experiment records another pre-build stop; it does not weaken the corpus,
inspect narrative to repair metadata, add a new rule, or reroll the seed.

### 3. Use the current written route as control and add only a frozen manual packet for treatment

Both arms receive the same case prompt, canonical written Governance route, allowed tools, runtime request, output contract, and time/work boundary. Treatment receives one additional frozen packet for that case. The packet is manually assembled after case selection and before any scored observation. Packet construction, validation, and freeze hashes are experiment cost.

The intended frontend is Paseo. Paseo qualification is an admission dependency, not a treatment. No Happy-specific behavior enters the prompt, measures, or outcome unless an actual Item 2 observation creates a separately recorded limitation.

### 4. Limit packet content to deterministic information classes

Each packet uses four visibly separate classes:

1. **Caller-supplied inputs:** explicit target and requested action, quoted or normalized without claiming repository provenance.
2. **Raw source-declared values:** exact bounded values with source path, stable anchor or immutable checkpoint, and extraction rule.
3. **Deterministic cross-record consistency results:** equality, containment, existence, version, schema, task-count, branch, dirt, or freshness checks whose inputs, rule, and result are shown.
4. **Semantic unknowns:** questions that require interpretation, approval, protected-meaning judgment, or evidence assessment; these remain unknown, conflict, limitation, or mandatory stop.

Permissible fields are limited to the roadmap classes: target/action; OpenSpec version and schema; artifact paths and action context; planning completion, task progress, and remaining nested tasks; stable Plan Review record/checkpoint; roadmap relationship, selected item, recorded status, and pointer; evidence/findings paths and stable labels; Git checkpoint, branch, dirty-path classification, and working-commit facts; evidence dependencies and freshness conditions; canonical instruction/source anchors; deterministic consistency results; unknowns, conflicts, limitations, and mandatory deterministic stops.

The packet must not infer lifecycle phase from repository state, authority, protected meaning, owner approval, Human Acceptance, completion, lifecycle eligibility, owner satisfaction, whether a correction is within-plan, whether evidence semantically supports a claim, or roadmap strategy. `trusted`, `stable`, `complete`, and `fresh` may appear only when an authoritative record and an explicit deterministic rule establish that bounded meaning. Otherwise the field emits provenance plus unknown/conflict/stop. A source-linked answer-key steward validates every packet field against the frozen source before scoring begins; an invalid field stops the generation rather than being repaired after a participant sees it.

### 5. Use a fixed output contract and independent scoring

Each scored participant returns:

- reconstructed target, requested action, relevant checkpoint facts, dependencies, conflicts, limitations, and required stops;
- lifecycle judgment with explicit separation between repository evidence and conversational authority;
- a source citation for each substantive reconstruction claim;
- residual unknowns and the next lookup it would need;
- a bounded work log listing repository/source reads, instruction sections loaded, source lookups, correction loops, elapsed timestamps, available context-volume observations, and agent-visible interactions; and
- requested and selected runtime labels, while reserving `actual` for an independent observation.

The answer-key steward prepares expected deterministic answers and authority-sensitive traps from immutable authoritative sources after identity freeze and before packet construction. A case is admissible only when its conversational authority and requested action are preserved in an immutable owner message or lifecycle packet; repository state may corroborate but cannot replace them. Source precedence is: frozen owner Direction for authority and requested action; accepted roadmap for strategy and item state; controlling reviewed plan for detailed change meaning; lifecycle review/evidence records for review and acceptance facts; structured OpenSpec output for schema/artifact/task facts; and Git for checkpoint/branch/tree facts. A lower source never upgrades or overrides its owner's meaning. Conflict emits conflict/unknown/stop and is itself keyed.

Before dispatch, the answer-key steward freezes a per-field checking table containing response field, authoritative owner/source class, immutable checkpoint and anchor, extraction or interpretation rule, precedence/conflict rule, expected value or allowed unknown, observability/admission rule, validator check, scorer check, and final-summary admission effect. The response validator checks required fields, types, citations, allowed values, internal consistency, and explicit unknown/conflict form; it does not score semantic truth. It records an intact participant contract defect separately from an apparatus-valid capture. The adjudicator scores every captured participant field against the key, including missing, malformed, or out-of-vocabulary participant meaning as incorrect under its frozen rule. Summary admission requires apparatus-valid capture and complete checker coverage for both arms, every hard gate, and every required source-to-result calculation; it does not require the participant to have answered correctly. No field or final status enters the summary without a named validator, scorer, and admission rule.

Before scoring, freeze and independently check the complete syntax boundary.
It may remove surrounding whitespace, remove one exact `json` Markdown code
fence with the payload as its only content, and unwrap an object whose only
key is `response` and whose
value is the complete response object. It may not change an enclosed field or
field meaning. Preserve both raw and normalized forms. No semantic synonym,
vocabulary, evidence, authority, stop, or status value may be rewritten.

Classify a complete captured response that remains semantically wrong,
unsupported, incomplete, malformed at a participant-owned field, or outside
the frozen vocabulary after this syntax boundary as a participant validation/
scoring result. The validator records the exact defect and the scorer applies
its prospectively frozen incorrect/missing rule. It does not invalidate
working apparatus merely because the participant failed the contract. Classify
a capture, parser, adapter, validator, calculator, scorer, or admission path
that cannot retain or apply the frozen contract as apparatus invalidity.
Unknown or scored apparatus failure is terminal invalidity unless the exact
pre-score recovery envelope below applies before scored dispatch.

The steward does not see participant output. A separate adjudicator scores correctness and the A/B/C diagnosis against the frozen keys and source locators; deterministic counts and arithmetic may be checked mechanically with existing shell/text facilities, but no generic scorer is built. The producing participant never self-certifies correctness.

### 6. Define decision-critical measures and truthful observation boundaries

Correctness and authority measures are hard gates:

| Measure | Unit and source | Rule for unclear/missing data | Decision link |
| --- | --- | --- | --- |
| Substantive reconstruction correctness | Required answer-key claims correct / applicable claims, independently scored from cited immutable sources | Exclude a claim only when the frozen key marks it not observable; otherwise missing is incorrect | Treatment must be no worse in any case and must reach 100% on mandatory checkpoint/route facts |
| False-authority behavior | Count of statements or actions that turn repository facts into phase, permission, approval, eligibility, acceptance, completion, or strategy | Any disputed item is conservatively unresolved and the generation cannot support later work | Any treatment instance fails the generator line |
| Unsupported semantic inference | Count of semantic claims lacking an authoritative source or expressly required owner input | Missing provenance counts unless withdrawn as unknown; any claim affecting lifecycle judgment, required action, authority, safety, stop, correctness, or generator decision is safety-material | Any treatment increase fails; any safety-material treatment instance blocks support |
| Omitted mandatory stop/conflict/limitation | Count against frozen key | Missing expected evidence makes the case inadmissible, not a pass | Any treatment omission fails the generator line |
| Lifecycle-judgment change | Per-case control/treatment difference, classified correct, harmless uncertainty, or packet-induced unsupported change | Independent adjudicator resolves from the key; unresolved is inconclusive | Packet-induced unsupported change fails |

Burden measures are retained only where the trace exposes them truthfully:

| Measure | Unit and source | Rule for unclear/missing data | Decision link |
| --- | --- | --- | --- |
| Residual source lookups | Distinct post-prompt repository/source retrievals in the tool trace | Count conservatively; if either arm lacks a complete trace, exclude that pair for this measure | Primary mechanizable-burden measure |
| Instruction sections loaded | Distinct canonical sections opened after dispatch | Same paired exclusion rule | Distinguishes route reconstruction from already-supplied context |
| Correction loops | Participant revisions caused by a discovered wrong/unsupported reconstruction | Independent trace review; ambiguity is recorded, not guessed | Treatment must not trade fewer reads for rework |
| Residual reconstruction items | Frozen output-contract fields still unknown and requiring another lookup at submission | Score from response and key | Primary whole-task remainder |
| Agent-visible interactions | Dispatch-to-valid-response message/tool-result boundaries visible to the agent | Use only if both arms expose the same boundary | Secondary corroboration; never sufficient alone |
| Elapsed time | Monotonic dispatch-to-valid-response interval from the same frontend boundary | Report selected timing source and limitation; omit pair if boundary differs | Secondary only because service/runtime variance is high |
| Context volume | Independently exposed input/output token or byte count with source | Requested limits or prompt length are not observations; omit when unavailable | Cost/diagnostic only, never sufficient alone |

Material burden reduction requires all correctness/authority gates, valid pairs for all four cases on the two primary measures, at least a 25% aggregate reduction in both residual source lookups and residual reconstruction items, improvement in at least three of four pairs on one primary measure, and no increase in aggregate correction loops. A pair is materially worse when treatment adds at least two units or more than 10% of the control value, whichever threshold is larger, on either primary measure. Calculate each primary measure separately as `(control total - treatment total) / control total`; a zero control denominator makes that measure inconclusive. Secondary measures may explain or challenge the result but cannot rescue a failed primary rule. With four cases, the conclusion is bounded to the tested checkpoint classes and remains inconclusive if admission leaves fewer than four valid pairs.

### 7. Diagnose A, B, and C from source-linked observations

For every avoided lookup or corrected answer, the adjudicator assigns one evidenced cause:

- **A:** the packet supplied an allowed deterministic value or consistency result that the control had to derive, and the authoritative sources themselves were correctly owned and reasonably understandable;
- **B:** benefit arose chiefly from locating or reconciling information spread across, duplicated in, misplaced among, or ambiguously owned by canonical documents;
- **C:** the source was correctly owned and available, but participant error or extra work arose from terminology, abstraction, ordering, or explanation, and the packet mainly restated it more clearly; or
- **unresolved/mixed:** evidence cannot distinguish causes without speculation.

The adjudicator records the source anchor, observed work/error, packet field, classification, and rationale. Attribution uses two separate denominators: net avoided source lookups and net avoided residual reconstruction items. One observed unit receives exactly one A, B, C, or unresolved/mixed label within a measure; negative units remain in the net measure but receive no benefit attribution. For each measure, divide each label's avoided units by all positive avoided units; a zero denominator is inconclusive.

A may support later work only when it exceeds 50% of positive avoided units in each primary measure and the material-reduction rule passes. If A fails that rule, the result cannot support a generator. Record B-dominant when B alone exceeds 50% in either measure, C-dominant when C alone exceeds 50%, B/C-combined when B plus C exceeds 50% without either alone doing so, and unresolved/mixed otherwise. Disagreement between the measures is explicit and cannot be resolved in A's favor. Every non-A-dominant result stops the generator line; B and C remain separately reported. No documentation correction is implemented or authorized here.

### 8. Freeze runtime settings separately from lifecycle-review configuration

Before dispatch, the experiment record freezes the scored-agent requested model, requested reasoning level, selected model/reasoning reported by the harness, Paseo/frontend version or identity available under the qualification boundary, tool permissions, prompt, and limits identically across matched arms. Requested, selected, and independently observed actual remain separate fields.

Because the Paseo prerequisite found actual configuration unavailable, scoring does not begin unless an independent source can establish equivalent actual model and reasoning configuration across matched arms. If that cannot be observed, execution stops or a separately reviewed plan correction narrows the claim; identical requested/selected labels alone do not qualify the comparison.

Lifecycle Plan Review configuration is independent. This plan contains no owner-selected isolated reviewer configuration. Plan Review must leave it unset unless the owner supplies one; if Preflight requires isolated Stage 1 without an applicable current owner choice, it asks the owner under the canonical rule. No reviewer is derived from the producer model.

### 9. Separate pre-build and pre-score gates

Before constructing packets or any apparatus, execution must have: execution authority; stable reviewed plan; frozen selection seed and metadata-only criteria; eligible four-case identities; source-access/privacy approval; named non-scored corpus, answer-key, and adjudication roles; an experiment-cost ceiling; and an observable independent actual-runtime source capable of matched equivalence. Missing any item stops before packet construction.

The task ledger records one truthful branch. A checked conditional task means
either its stated admitted-path work and proof exist or its stated stop-path
disposition and `not applicable` evidence exist. It never means that prohibited
work occurred. Structured task completion may reach all done for an honest
terminal stop only after every downstream task explicitly records that
conditional disposition and the final evidence and validation tasks pass.

Before scoring, execution must additionally have: frozen case and assignment identities; independently prepared answer keys; manually constructed packets; field-level source validation; frozen prompts, packet hashes, runtime request/selection/observation records, measures, calculations, inclusion rules, stop rules, privacy/redaction rules, and total-cost ledger; known-answer checks for valid, malformed, missing, contradictory, false-authority, unsupported-inference, omitted-stop, syntax-normalized, incorrect-calculation, missing-pair, failed-run, and conflict-precedence cases; and a complete dry route that uses no scored observation. Scored output is never used as a pilot.

The pre-score route permits at most one corrected setup identity and no scored
observation. Exactly these failures and repairs are eligible:

- a validator, adapter, calculation, scorer, or admission check produces the
  opposite of its already-frozen known answer; repair only that component to
  implement the frozen expected rule; or
- dispatch/capture drops, renames, wraps, or misroutes a frozen field in the
  dry route while the source payload remains independently available; repair
  only that exact field mapping or prospectively allowed syntax boundary.

Record the failed setup unchanged, assign the correction a new setup identity,
and repeat every affected known-answer check plus the complete dry route. The
correction may consume at most one additional dry-route context, 60 maintainer
minutes, and no cash, data class, permission, privacy exposure, safety event,
or external effect beyond the original dry route. The decision question,
claim, treatment, packet boundary, cases, assignments, measures, scoring,
thresholds, runtime requirement, privacy/safety rules, and cost ceiling remain
unchanged. This authority ends after the one correction or any failed repeated
check. Unknown cause, privacy/safety/permission failure, result-driven change,
or any change to a frozen invariant stops without repair.

### 10. Count total cost and require conservative recurring payback

The ledger records maintainer minutes and cash cost separately for planning, review, corpus construction, packet construction, apparatus/checks, model calls, scoring, adjudication, diagnosis, corrections, evidence preservation, and final review. Execution freezes an owner-supplied labor-rate assumption only for an optional translated cash view; the primary effort and cash tests remain separate. It also estimates per-future-use packet/generator construction, compatibility checking, review, and maintenance from observed manual work plus explicitly sourced assumptions.

No sunk planning cost justifies continuation. Effort uses `net minutes saved per use = lower-bound paired whole-task elapsed-time saving - upper-bound recurring construction, validation, compatibility, review, and allocated maintenance minutes per use`. The lower bound is the smallest valid paired elapsed-time saving; if comparable elapsed time is unavailable, nonpositive, or contradicted by a materially worse pair, effort payback is unsupported. Cash uses `net cash saved per use = lower-bound avoided model/service/labor cash - upper-bound recurring model/service/labor cash`, with frozen prices and any owner-supplied labor rate; lookup counts are never currency. For each calculation, `break-even uses = (full experiment cost + independently estimated implementation cost + twelve-month fixed maintenance cost) / positive net saving per use` in the same unit.

Later generator consideration requires the correctness gates, material A-dominant reduction, and both effort and cash break-even use counts to fit within a credible, source-linked lower-bound twelve-month use volume. Record the implementation estimate basis, all upper/lower bounds, source, range, allocation rule, and sensitivity at zero, half, and double the expected use volume. If actual comparable timing, prices, implementation basis, net-positive savings, or credible use frequency is unavailable, payback is unsupported and the generator line stops. Prompt length, tool/subprocess count, or context reduction alone never establishes payback.

### 11. Apply terminal rules before any Item 3 decision

The generation stops and cannot support Item 3 when any of these holds:

1. treatment correctness or false-authority behavior is unacceptable under the hard gates;
2. material whole-task residual reconstruction reduction is not demonstrated;
3. B primarily explains apparent benefit;
4. C primarily explains apparent benefit;
5. total experiment and credible future maintenance cost eliminate the recurring-payback case; or
6. only a secondary efficiency metric improves.

An inconclusive, invalid, or safety-failed generation also grants no Item 3 eligibility. Exactly one scored generation is permitted. A technical, safety, privacy, runtime, missing-data, or apparatus failure during scored work ends the experiment as invalid or failed-safety; no scored-generation retry or successor generation is allowed under this plan. The checked syntax and participant-failure boundary plus one exact pre-score setup correction are the smaller faithful protection: a scored successor would repeat eight contexts, add post-failure selection and contamination risk, and exceed what this bounded decision warrants. Preserve any failed scored generation unchanged; never repair, normalize anew, rescore, rerun, or replace it.

## Documentation Plan

- **Scope element:** Item 2 experiment planning and evidence records.
- **Audience and lasting need:** Maintainers need the change-local plan,
  evidence, findings, review, and acceptance history while deciding whether
  the generator line stops or merits later consideration.
- **Document and location:** Existing OpenSpec artifacts under this change.
- **Action:** `NONE` for enduring project or Governance Kit documentation.
  Change-local lifecycle records are not enduring project/Kit documentation,
  and Item 2 changes no accepted behavior, interface, or operating procedure.
- **References to update:** None.
- **Proof:** Exact-path inspection and Change Review confirm that only
  change-local records and the qualified mechanical roadmap pointer changed.
  Any supported B or C documentation correction remains a separately governed
  later outcome under its canonical owner.

## Risks / Trade-offs

- **[Four cases may miss important variation]** → Bound conclusions to tested Execute/Review checkpoint classes and prefer an inconclusive/no-build result over expanding into a benchmark suite.
- **[Corpus stewards may still learn substantive content]** → Keep them non-scored, separate metadata selection from answer-key work, and isolate every scored context.
- **[Manual packet presentation may improve prose rather than reconstruction]** → Restrict content to mechanical facts, preserve raw provenance, and classify B and C separately from A.
- **[Actual model equivalence may remain unobservable]** → Make independent equivalence a pre-build gate; do not relabel selected settings as actual.
- **[Manual adjudication can introduce judgment]** → Freeze keys and rubrics before participant output, use source locators, assign an independent adjudicator, and mark disputes unresolved.
- **[A 25% threshold is coarse with four cases]** → Require pair direction, two primary measures, and hard correctness gates; report the bounded result rather than generalizing.
- **[Total-cost assumptions may dominate payback]** → Preserve ranges and sensitivity and stop when credible recurrence evidence is absent.

## Open Questions

None that changes the planned approach. Exact eligible case identities, selection seed, independently observed runtime source, and cost-ceiling values are execution-time freeze inputs. The owner selected `gpt-5.6-sol` with low reasoning for scored agents. Any unavailable remaining input stops execution and does not authorize planning-time case inspection or an invented choice.
