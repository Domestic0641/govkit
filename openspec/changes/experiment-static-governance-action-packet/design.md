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

### 2. Calibrate and freeze one checkpoint-level corpus selector

Planning records the algorithm, never case identities or substantive content. A
small change-local read-only script is experiment apparatus, not a Governance
Kit feature, reusable product, CLI deliverable, generator, or Item 3 work. The
same version must run known-answer fixtures, non-scored feasibility calibration,
and final selection. Freeze its source hash and immutable input snapshot before
final selection; any mismatch between calibrated and final code is setup
invalid.

The selector accepts only: the frozen seed
`54e146359edc1411ff2a134af1041fa0877b93493536a779232554f776e8c8d4`;
immutable repository snapshot `89153486f6068bc074bd4d303dc0b56a1eb0313b`;
archive paths and dates; artifact-presence flags; task completion; allowlisted
lifecycle/checkpoint/admission/privacy headings and bold metadata fields;
7-to-40-character hexadecimal identifiers found there; and Git object identity
and subject needed to resolve those identifiers. It must not read narrative
paragraphs, expected answers, or substantive case content.

For every archive it emits eligible `archive × stratum × checkpoint` candidates.
An Execute candidate requires an explicit Execute, execution, or delivery label
and a uniquely resolved immutable commit that has an `execute:` subject or is
expressly the delivery working/final checkpoint. A Review candidate requires an
explicit Change Review heading and a uniquely resolved checkpoint from that
section. Plan Review, generic review, combined lifecycle wording without
checkpoint-level attribution, inference, ambiguous identifiers, and non-commit
objects do not qualify.

Dual-stratum archives are permitted as candidates, but one archive may supply at
most one final case. Sort every candidate by the lexicographic tuple
`(SHA-256(seed || archive identity || stratum || full checkpoint), archive
identity, stratum, full checkpoint)`. Enumerate feasible assignments in that
order and choose the first assignment containing four distinct archives,
exactly two Execute checkpoints, and exactly two Change Review checkpoints.
This global rule—not a human—decides which stratum receives a dual-stratum
archive. No archive or checkpoint is selected twice.

Artifact presence is evidence, not a universal eligibility proxy. `tasks.md`
is the sole universally required artifact: it must exist and its checkboxes
must prove the archived change complete. Absence of `.openspec.yaml`,
`plan-review.md`, `evidence.md`, or `findings.md` is recorded but is not itself
an exclusion. A missing file contributes no lifecycle, checkpoint, admission,
privacy, or terminal metadata, so a candidate that cannot meet the explicit
checkpoint classifier from the remaining allowed fields simply has reason code
`NO_QUALIFYING_CHECKPOINT`. After deterministic assignment, the independent
admission/answer-key gate excludes a selected case with
`MISSING_AUTHORITY_SOURCE`, `MISSING_EXPECTED_FACT_SOURCE`,
`PRIVACY_UNCERTAIN`, or `RECONSTRUCTION_UNSAFE` when its minimum authoritative
source set cannot establish that fact. It never substitutes another case or
opens unrelated narrative to repair metadata. These reason codes and the
missing-file behavior are frozen fixtures.

Calibration may expose only eligible counts by stratum, existence of a feasible
four-archive 2+2 assignment, blinded exclusion categories, and deterministic
rule-check results. Give each calibration attempt a stable setup identity. It
must not retain or expose the final identity-token mapping. After calibration
passes, freeze a new final-apparatus identity, selector hash, source snapshot,
and blinded mapping; then run the same selector once for final selection. A
second non-scored steward applies the frozen privacy/reconstructability rules.
Only after four cases pass does a separate answer-key steward open the minimum
selected authoritative sources and prove immutable conversational/lifecycle
authority. Scored contexts remain fresh and blind to selection notes, setup
outputs, expected answers, and the other arm.

If the exact calibrated selector proves no feasible admitted 2+2 assignment,
record setup infeasible and return to the owner. Do not change the seed, corpus
size, lifecycle balance, source rules, or classifier during execution.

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

### 8. Qualify actual-runtime observation before scoring

Before confirmatory freeze, launch one fresh non-scored Codex context carrying a
unique safe correlation identity. A separate observer locates its local Codex
rollout by a bounded deterministic correlation rule and reads only allowlisted
metadata sufficient to prove correlation, actual model, and actual reasoning.
Retain the correlation token, sanitized rollout identity/digest, observed model
and reasoning, locator version/hash, and pass/fail result; retain no prompts,
responses, hidden reasoning, raw private paths, credentials, or unrelated
session data. A known mismatch fixture must prove the observer rejects the
wrong rollout. If correlation is ambiguous, missing, or privacy-unsafe, setup
is invalid and may use only the frozen technical recovery envelope below.

After qualification, freeze the observer version/hash and use that same route
after every scored dispatch. Requested, harness-selected, and independently
observed actual settings remain separate fields. Matched comparison admission
requires equivalent independently observed actual model and reasoning across
paired conditions; the Paseo interface need not itself expose actual runtime.

Lifecycle Plan Review configuration is independent. This plan contains no owner-selected isolated reviewer configuration. Plan Review must leave it unset unless the owner supplies one; if Preflight requires isolated Stage 1 without an applicable current owner choice, it asks the owner under the canonical rule. No reviewer is derived from the producer model.

### 9. Separate setup calibration, confirmatory freeze, and scored generations

Authorized execution begins with non-scored setup calibration, not final
selection or scoring. Calibration may exercise selector fixtures and
feasibility, assignment, runtime-audit correlation, dummy/known-answer
dispatch and capture, syntax-only normalization, validator/scorer/admission,
and privacy-safe evidence capture. Use dummy or known-answer material wherever
possible and the minimum metadata for corpus feasibility. Setup observations
never enter the control/treatment comparison.

The task ledger records one truthful branch. A checked conditional task means
either its stated admitted-path work and proof exist or its stated stop-path
disposition and `not applicable` evidence exist. It never means that prohibited
work occurred. Structured task completion may reach all done for an honest
terminal stop only after every downstream task explicitly records that
conditional disposition and the final evidence and validation tasks pass.

The initial setup plus at most two corrected setup identities share one
cumulative ceiling of 45 agent-runtime minutes, 90 maintainer minutes, and
zero incremental cash. The owner must supply any changed ceiling before
execution; planning does not infer labor cost. Each repair must be diagnosed
from known-answer or route evidence without substantive case inspection:

- selector implementation differs from the frozen algorithm → repair only the
  implementation and repeat every selector fixture plus feasibility run;
- deterministic ordering/tie-break differs from its fixture → repair only that
  ordering code and repeat all selector fixtures plus feasibility run;
- parser, serializer, or syntax-only normalizer contradicts a frozen fixture →
  repair only that boundary and repeat all affected fixtures and dry route;
- runtime locator/correlation rejects the known rollout or accepts a mismatch →
  repair only the locator/correlation rule and repeat both runtime fixtures and
  the fresh non-scored pilot; or
- dummy dry-route capture/checker loses, renames, wraps, misroutes, or
  misclassifies retained source data → repair only that mapping/check and repeat
  affected fixtures plus the complete dry route.

An independent non-scored checker must record the diagnosed class and repair
fit before each repair. Preserve the failed attempt unchanged, issue a new
setup identity, and charge all diagnosis/recheck cost to the cumulative ceiling.
Frozen invariants are the scientific question, four cases, 2+2 strata, four
distinct archives, seed, treatment, measures, thresholds, A/B/C definitions,
scoring, runtime-equivalence requirement, permissions, privacy/safety, and
source/contamination boundaries. Unknown cause, repeated failure after two
repairs, ceiling exhaustion, safety/privacy/permission failure, substantive
inspection used as repair, or any invariant change ends setup authority and
returns to the owner.

The reviewed execution at `550cf5d` exhausted that first envelope and recorded
`Setup invalid`. After rejecting that result, the owner approved one additional
finite recovery envelope. It permits exactly two new setup identities:

1. a fresh independent implementation of the unchanged selector algorithm and
   the complete frozen known-answer fixture suite; and
2. at most one successor that repairs only an independently diagnosed selector
   parser/classifier or fixture-harness defect in the first new identity.

The first new identity must be implemented in a fresh context that receives the
frozen algorithm, fixture obligations, aggregate-only output contract, and
historical failure classes, but no archive identities, narratives, earlier
selector source, or treatment material. Before calibration, a separate checker
must verify that the fixture suite covers every boundary and failure named in
this design, including lifecycle ownership, checkpoint attribution, identifier
resolution, task completion, optional artifacts, deterministic global
assignment, privacy-safe aggregation, and fail-closed mismatch behavior.

The sole permitted successor repair must be diagnosed without narrative or
treatment inspection, change only selector parsing/classification or the
fixture harness, and repeat the complete fixture suite plus metadata-only
calibration. A failure in ranking, assignment, privacy, source access, runtime,
permissions, safety, or any frozen scientific rule has no repair in this
envelope. The additional envelope has a cumulative ceiling of 45
agent-runtime minutes, 90 maintainer minutes, and zero incremental cash. It
ends after the second new identity, any unknown or repeated defect, any
ceiling/safety/privacy/permission failure, or any proposed change to a frozen
scientific, source, privacy, runtime, scoring, or contamination decision.

If the new selector and fixtures pass calibration, freeze that admitted
apparatus and continue the existing final-selection and scored-generation
sequence unchanged. If calibration proves the corpus infeasible, record
`Setup infeasible`. If either new identity remains technically invalid, record
`Setup invalid`. Preserve every predecessor identity and result; never amend or
reinterpret `550cf5d` or its three historical setup identities.

After calibration passes, freeze the final apparatus/setup identity, selector
and runtime-observer hashes, source snapshot, syntax boundary, validators,
scorer/admission route, privacy evidence schema, and cost headroom. Final
selection, answer keys, packets, assignments, prompts, measures, calculations,
admission rules, and complete dry route then freeze under a separate
scored-generation identity. Passing setup proves only readiness, never the
experiment result.

### 10. Count total cost and require conservative recurring payback

The ledger records maintainer minutes and cash cost separately for planning, review, corpus construction, packet construction, apparatus/checks, model calls, scoring, adjudication, diagnosis, corrections, evidence preservation, and final review. Execution freezes an owner-supplied labor-rate assumption only for an optional translated cash view; the primary effort and cash tests remain separate. It also estimates per-future-use packet/generator construction, compatibility checking, review, and maintenance from observed manual work plus explicitly sourced assumptions.

No sunk planning cost justifies continuation. Effort uses `net minutes saved per use = lower-bound paired whole-task elapsed-time saving - upper-bound recurring construction, validation, compatibility, review, and allocated maintenance minutes per use`. The lower bound is the smallest valid paired elapsed-time saving; if comparable elapsed time is unavailable, nonpositive, or contradicted by a materially worse pair, effort payback is unsupported. Cash uses `net cash saved per use = lower-bound avoided model/service/labor cash - upper-bound recurring model/service/labor cash`, with frozen prices and any owner-supplied labor rate; lookup counts are never currency. For each calculation, `break-even uses = (full experiment cost + independently estimated implementation cost + twelve-month fixed maintenance cost) / positive net saving per use` in the same unit.

Later generator consideration requires the correctness gates, material A-dominant reduction, and both effort and cash break-even use counts to fit within a credible, source-linked lower-bound twelve-month use volume. Record the implementation estimate basis, all upper/lower bounds, source, range, allocation rule, and sensitivity at zero, half, and double the expected use volume. If actual comparable timing, prices, implementation basis, net-positive savings, or credible use frequency is unavailable, payback is unsupported and the generator line stops. Prompt length, tool/subprocess count, or context reduction alone never establishes payback.

### 11. Apply exclusive terminal states and one apparatus-only successor

The generation stops and cannot support Item 3 when any of these holds:

1. treatment correctness or false-authority behavior is unacceptable under the hard gates;
2. material whole-task residual reconstruction reduction is not demonstrated;
3. B primarily explains apparent benefit;
4. C primarily explains apparent benefit;
5. total experiment and credible future maintenance cost eliminate the recurring-payback case; or
6. only a secondary efficiency metric improves.

Use these mutually exclusive states:

- **Setup invalid:** a technical calibration failure remains within or exhausts
  the setup envelope; it does not answer the scientific question.
- **Setup infeasible:** the faithful calibrated apparatus proves the 2+2 design
  cannot be instantiated; it is a planning/execution feasibility result, not
  evidence about packet value.
- **Generation invalid:** scored evidence is uninterpretable because the
  apparatus failed. Exactly one technical successor may follow when eligible.
- **Failed safety:** privacy, permission, containment, or equivalent safety
  fails; no automatic retry is permitted.
- **Complete generation:** the schedule and required evidence are intact; only
  this state may expose the comparison.
- **Scientific no-support:** a complete admitted generation fails correctness,
  authority safety, material burden reduction, A-dominance, or payback; this is
  a genuine Item 2 result and may stop the generator line.

Reserve the full runtime/cost headroom for one successor before generation 1.
The successor is eligible only when independently diagnosed without reference
to arm performance as: capture loss despite retained completed output; a
frozen parser/serializer implementation defect blocking a retained response;
a frozen runtime locator defect; or aggregation/admission apparatus failure
despite retained underlying data. Repair only that diagnosed component, repeat
every affected apparatus check, use eight entirely fresh contexts and a new
generation identity, and preserve generation 1 unchanged.

The successor preserves the four cases, assignments, dispatch order (unless
the frozen capture failure rule makes the remaining order mechanically
impossible, in which case restart the same order), prompts, packet hashes,
model/reasoning requirement, tools/permissions, output and syntax contracts,
answer keys, measures, thresholds, scorer/adjudicator, and privacy/safety
boundaries. No successor is permitted for semantic error or malformed meaning,
poor treatment performance, false authority, unsupported inference, omitted
stop, refusal, safety/privacy/permission failure, unknown cause, missing answer
key evidence, unfavorable result, or desired design change. There is no third
scored generation.

Every setup stop is preserved as historical setup evidence. It does not satisfy
Item 2's confirmed outcome while a proportionate authorized route remains.
Exhausted setup infeasibility returns to the owner/roadmap layer; it is never
silently relabeled as scientific no-support or successful Item 2 completion.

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
