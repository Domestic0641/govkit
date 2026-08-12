# Evidence-led development research support brief

## Intended outcome

Give Governance Kit and ordinary projects a low-friction way to investigate a
development question using their own evidence, preserve useful results in an
improvement proposal, and let later planning and review decide whether that
evidence justifies a change.

The process is project-neutral. Governance Kit investigations often use review
records and operational traces. Other projects may use product behavior,
incidents, support cases, tests, measurements, code, specifications, user
feedback, and operational evidence. The method must not require Kit-specific
records to exist.

Use this governing relationship:

> Evidence determines which problem and response are justified; minimum
> sufficiency determines how much solution to build.

Treat the following as distinct meanings when the distinction matters:

- **Observed fact:** directly inspected or measured.
- **Derived fact:** mechanically calculated or reconstructed from identified
  observations.
- **Supported causal inference:** an explanation supported by evidence but
  still bounded by stated alternatives and limitations.
- **Hypothesis:** a plausible claim requiring further evidence.
- **Recommendation:** an advisory response supported to the stated degree.
- **Owner decision:** a human choice or authority fact, not an evidentiary
  conclusion.
- **Unresolved uncertainty:** a material question the available evidence does
  not answer.

These terms guide honest expression; they are not a mandatory record schema.

## Project-neutral research method

For one research question or hypothesis:

1. Name the question, scope, audience, desired decision, and allowed sources.
2. Before searching, state what evidence would support, contradict, or leave
   the hypothesis inconclusive.
3. Inspect the smallest relevant source set and expand only when the evidence
   exposes a wider relationship or alternative explanation.
4. Search for counterexamples, clean passes, and selection bias as deliberately
   as supporting cases.
5. Preserve exact provenance and reconstruct timelines when sequence matters.
6. Separate observation, inference, correlation, plausible contribution, and
   causation. State confidence and limitations.
7. Recommend the smallest response justified by the evidence: no action,
   additional observation, bounded experiment, improvement enhancement, new
   proposal, or later planning consideration.
8. Preserve a durable result only through Improvement Capture's exact approval
   and privacy boundaries.

## Reusable hypothesis-research prompt

Use this template from the root of the project being investigated. Replace the
angle-bracket fields and remove source types that do not apply.

```text
Use `osgk-improvement-capture` as a read-only investigation when that skill is
installed. Compose read-only OpenSpec Explore if deeper evidence analysis is
useful. If the Governance Kit is not installed, follow the same advisory and
read-only boundaries directly. Do not mutate files, create artifacts, enter a
lifecycle phase, or infer authority from the investigation.

Research this question or hypothesis:

<QUESTION_OR_HYPOTHESIS>

Scope:

<PROJECT, CHANGES, DATES, WORKFLOWS, FEATURES, OR PATHS>

Desired decision:

<WHAT DECISION THIS EVIDENCE SHOULD INFORM>

Permitted evidence sources:

<CURRENT PROJECT STATE, GIT HISTORY, CODE, CONFIGURATION, TESTS, SPECIFICATIONS,
PLANS, REVIEW RECORDS, DELIVERY EVIDENCE, PRODUCT OR OPERATIONAL MEASUREMENTS,
BUG OR SUPPORT RECORDS, USER FEEDBACK, PRESERVED RAW OUTPUTS, OWNER-SELECTED
SESSION RECORDS, OR AUTHORIZED EXTERNAL PRIMARY SOURCES>

Work read-only. Do not inspect home-directory logs, hidden reasoning, unrelated
repositories, private records, or raw sessions unless the owner explicitly
selected them. Do not upload or preserve raw transcripts. Sanitize credentials,
personal data, private paths, proprietary content, and unrelated details.

Before inspecting the evidence, define what would:

1. support the hypothesis;
2. contradict it;
3. leave it inconclusive; and
4. distinguish correlation or plausible contribution from causation.

Search deliberately for supporting cases, counterexamples, clean passes,
alternative explanations, historical rule changes, and selection bias. Use
current primary evidence where possible. Reconstruct relevant timelines from
exact records and Git commits.

For every material case, report:

- exact source, path or sanitized locator, checkpoint/version, and date;
- expected behavior, rule, decision, or outcome;
- observed result;
- affected audience or consequence;
- detection source;
- correction or later result when one exists;
- whether the evidence establishes observation, inference, correlation,
  plausible contribution, or causation; and
- confidence, counterevidence, and limitations.

When a legitimate defect is established, provide this compact failure trace:

`<canonical expectation> -> <observable failure point> -> <resulting defect>;
detected by <source>; earlier detection gap <reason>; confidence <confirmed |
inferred | unknown>.`

Do not manufacture a violated rule when the evidence supports only an owner
preference, new requirement, or alternative design choice. Do not treat missing
evidence as a pass.

Return one source-traceable evidence brief with:

## Conclusion

Classify the hypothesis as `supported`, `partially supported`, `contradicted`,
or `inconclusive`. State confidence.

## Evidence criteria and coverage

State the predeclared criteria, sources inspected, representative coverage,
clean-pass denominator when available, and exclusions.

## Case timelines and failure traces

Present the minimum sequence needed to understand every material case.

## Supporting evidence

Give the strongest applicable evidence.

## Counterevidence and alternative explanations

Give the strongest contradictory evidence, counterexamples, and simpler
explanations.

## Limitations

Identify missing records, changing historical rules, model or environment
variability, privacy exclusions, selection effects, and causal gaps.

## Smallest next experiment or response

Recommend no action, more observation, a bounded experiment, an improvement
proposal or enhancement, or later planning consideration. Prefer the smallest
response that can resolve the uncertainty or address the proved problem. Do not
recommend implementation merely because the hypothesis is supported.
```

## Evidence-source profiles

### Governance Kit development

Useful sources may include:

- current and accepted specifications;
- active and archived OpenSpec artifacts;
- `plan-review.md`, `findings.md`, `evidence.md`, and task ledgers;
- Preflight parameters, Stage 1 packets, Stage 2 dispositions, and owner
  Feedback Items;
- Fresh Reader packets, results, dispositions, and later overlapping feedback;
- guidance-evaluation trials, evaluator records, and aggregate results;
- Git commits and before/after diffs;
- structural, behavioral, installation, upgrade, and recovery tests; and
- explicitly selected source-repository or installed-project sessions.

These records can establish behavior, review gaps, correction loops,
instruction visibility, and observable outcomes. They cannot establish hidden
reasoning or universal agent compliance.

### Ordinary project development

Useful sources may include:

- observed product behavior and reproduction;
- source code, configuration, tests, and Git history;
- specifications, plans, decision records, and project documentation;
- bug reports, support cases, user research, and owner feedback;
- deployment, monitoring, performance, incident, recovery, and migration
  evidence;
- usage measurements with applicable privacy and consent;
- external standards, APIs, security advisories, and current primary technical
  sources; and
- owner-selected sessions when durable artifacts cannot answer the question.

The investigation should use the project's actual evidence and authority
model. It should not impose Governance Kit record names on a project that does
not use them.

## Improvement-first research route

```text
Research question or hypothesis
    -> read-only Improvement Capture investigation
    -> owner-approved improvement packet preserves evidence
    -> Roadmap Develop or Change Initiate revalidates sufficiency
    -> Plan Review independently challenges evidence-to-result fit
    -> Change Execute produces the planned observable proof
    -> Change Review checks delivery and the original problem claim
```

Improvement Capture provides advisory evidence, not planning authority. Change
Initiate must recheck that sources remain current, apply to the selected
project and outcome, support the proposed boundary, and permit proof capable of
testing the original claim. Plan Review should independently test omitted
counterevidence, overstrong inference, simpler responses, and whether only a
bounded experiment is justified.

An obvious reproduced defect, mandatory compatibility update, or directly
authorized maintenance correction should not need a separate improvement
packet merely for ceremony. Its plan should still state a proportionate
evidence basis.

## Minimum shared planning rule

The smallest later implementation would add one canonical rule to the existing
research-and-decisions standard. Thin links from Improvement Capture, Roadmap
Develop, Change Initiate, and evidence-changing Change Update would consume it.
Plan Review would challenge it through the existing material assessment.

The rule would ask for:

- claim and affected audience;
- direct evidence and provenance;
- inference and confidence;
- counterevidence and alternative explanations;
- decision sufficiency and smallest complete response;
- remaining uncertainty; and
- reconsideration conditions.

No mandatory new artifact is needed. Put concise evidence in the existing
improvement, roadmap/support brief, proposal, design, or review record.

## Bounded Evidence Plans

When existing durable evidence cannot answer an important development
question, recommend the minimum additional observation capable of changing the
decision. Do not collect information merely because it may become useful.

A substantive Evidence Plan should identify, proportionally:

- the question or hypothesis;
- the development decision the result can change;
- existing evidence and the important missing evidence;
- exact observable facts or measurements;
- a justified observation population, sample, or time window;
- the collection mechanism and its project owner;
- privacy, access, and exclusion boundaries;
- retention or disposition of temporary and durable material;
- the stopping condition; and
- material limitations and counterexamples.

The possible observations should lead to meaningfully different decisions,
such as no action, documentation clarification, a project-specific correction,
a bounded experiment, or generalized capability. If no credible result could
change the recommendation, additional collection is not justified.

Improvement Capture may recommend an Evidence Plan but does not execute it.
Instrumentation or data-access changes require separately qualified project
authority. Normal operation of accepted project instrumentation remains
project OPERATE.

## Project evidence ownership and use

Consumer projects own their instrumentation, logging, operational datasets,
access controls, privacy rules, retention, and ordinary use. OSGK does not
ingest or govern those sources as a universal telemetry system.

Within authorized read boundaries, Improvement Capture, Roadmap Develop, and
change planning may inspect or consume project evidence to research future
project improvements and make governed development recommendations. The
durable governance result should identify the project-owned source and its
applicability and limitations, then reference it or preserve only the minimum
sanitized synthesis needed for the decision. It should not copy raw project
data merely to make the governance record self-contained.

If the needed observable is absent, OSGK may govern a project change that adds,
modifies, or removes bounded instrumentation. The project continues to own the
instrumentation and resulting data.

## Preserve synthesis, not unnecessary raw material

Use three conceptual evidence-handling layers:

```text
temporary or raw observation
        -> sanitized structured observation
        -> durable evidence synthesis
```

This is a preservation principle, not a machine or new workflow. It requires
no separate artifact for each layer, automated sanitization service, storage
system, or fixed evidence-card schema.

Temporary experiment logs may remain local, ignored, and disposable. A useful
observation may be reduced to a small structured note. The existing
`evidence.md`, improvement packet, roadmap support brief, or other qualified
record should preserve only what is necessary to support the method,
observations, source or checkpoint, counterexamples, limitations, and resulting
claim or decision. Keep raw evidence only when a planned claim genuinely
depends on it and the applicable privacy and retention boundary permits it.

## Review evidence enhancements

### Record Preflight once

Normalize existing parameters in one review-run block:

- entry provenance;
- target, immutable base, and review baseline;
- scope and affected labels;
- coverage and factor rationale;
- rigor and factor rationale;
- Stage 1 mode and profile;
- harness plus selected, requested, and actual configuration;
- packet contents and exclusions;
- evidence dependencies; and
- limitations.

Do not repeat the block under every finding.

### Trace accepted defects proportionally

For a material accepted genuine defect, Stage 2 records a proportional finding
genealogy. Its compact form may remain:

`canonical expectation -> observable failure point -> resulting defect;
detection source; earlier detection gap; confidence`

Use the same approach for machine Review Findings and human Feedback Items.
First distinguish a defect from a preference, new requirement, strategic
correction, or unresolved alternative. Trace backward only as far as evidence
supports and classify causal content as a verified immediate cause, supported
contributing factor, hypothesis, or `unknown`. Never infer private model
reasoning, intention, attention, misunderstanding, or another cognitive cause.

For a narrow obvious defect, a compact statement such as `Direct
implementation omission; no supported upstream planning deficiency identified`
is sufficient. Use fuller genealogy when the finding crosses lifecycle layers,
escaped earlier review, implicates evidence or test design, has competing
plausible causes, or may support a reusable Governance Kit improvement.

### Reference material human decisions without new machinery

Use natural anchors already present in durable artifacts: `Feedback Item 2`,
`Human Acceptance 1`, a named owner-confirmation section, its artifact path,
and the applicable checkpoint. The owning record states the actor, exact
decision, target, authorized effect, and important exclusions when material.
Later records reference that location rather than repeatedly paraphrasing the
authority.

Do not require global or mandatory decision identifiers, a decision registry,
a database, a separate `decisions.md`, or duplicated summaries in every
downstream record. An unusually complex record may use a descriptive local
heading when it improves navigation; the heading is not a new authority
mechanism.

### Relate later evidence to Fresh Reader

Fresh Reader remains a restricted local-comprehension check owned by execution,
not a lifecycle review stage. Its execution evidence should retain passage,
reader task, packet, exclusions, observation, disposition, correction, result,
and limitations.

When later review or owner feedback concerns the assessed material, classify
the relationship:

- `caught`: the reader identified the material defect;
- `missed despite visibility`: the packet contained the information needed to
  detect it;
- `outside reader packet`: the contract or packet excluded necessary context;
- `reader-contributed`: evidence shows a reader recommendation or the reader
  contract influenced the defective result;
- `unrelated`: the later defect bears no material relation; or
- `unknown`: the record cannot support a stronger classification.

This turns later correction into useful evidence without treating a Fresh
Reader pass as proof of information architecture, canonical ownership, factual
accuracy outside the packet, or repository-wide completeness.

## First retrospective: Fresh Reader hypothesis

Use the reusable prompt with this hypothesis:

> The mandatory documentation Fresh Reader check may be ineffective or
> counterproductive for Governance Kit documentation. It may miss
> information-architecture, canonical-ownership, duplication, hierarchy, and
> unnecessary-prose defects; give false assurance that documentation is ready;
> or contribute recommendations that make those defects worse.

Start with `add-proportional-improvement-review` and
`prevent-published-checkpoint-amendment`. For every material correction,
recover the pre-reader passage, packet scope, reader observation, passed
version, later finding or feedback, final correction, governing expectation,
and detection gap. Search equally for successful reader findings and
owner-corrected false negatives.

The smallest controlled follow-up compares the current restricted packet with
a documentation-neighborhood packet containing the passage, immediate
hierarchy, canonical owner, relevant shared rule, and direct consumers. Hide
the final owner correction, use known-defect and known-good controls, repeat
fresh trials, and measure defect detection, false positives, fidelity, and
whether recommendations remove or add duplication.

## Review-traceability retrospective

A later read-only investigation tested this hypothesis:

> Current review records do not consistently preserve a compact,
> source-traceable chain from finding or feedback through disposition,
> correction, repeated proof, and final status, making later research less
> usable than the current record contract intends.

The investigation started at checkpoint `6981e4f` and sampled the ten most
recent consecutive completed archived changes containing review or correction
records at that checkpoint. It excluded unrelated working-tree state. The
sample covered Plan and Change Review, machine findings and owner Feedback
Items, clean delivery, implementation-only and plan-changing corrections,
narrow changes, repeated returns, and records with and without Fresh Reader
evidence.

The hypothesis was partially supported with moderate-high confidence:

- all ten principal outcomes were reconstructable from repository-local
  evidence;
- no material fact remained unknowable after verification, and Git did not
  reverse any final disposition;
- three of ten changes presented complete correction chains compactly;
- seven of ten required joins across `plan-review.md`, `findings.md`, and
  `evidence.md`; and
- Git was materially useful in six of ten for exact correction order or
  checkpoint identity.

The recurring problems were separated correction checkpoint identity,
dispositions and proof invalidation living in different owning records,
resolution several similarly titled returns after the original item, and long
records without a compact predecessor-to-successor relationship. Stable item
anchors, explicit disposition and route, changed and preserved meaning,
implemented-finding lists, invalidated and preserved evidence, bounded recheck
outcomes, and explicit Human Acceptance consistently aided reconstruction.

The strongest counterevidence is that every case remained recoverable and no
Git-assisted pass changed a material conclusion. Several older cases also
predate the most explicit current contract wording. The evidence therefore
supports clarification of how existing required fields connect, not new
normative ownership or broader infrastructure.

The minimum response is one canonical proportional example:

```text
source/checkpoint
-> claim/evidence
-> Stage 2 defect assessment:
   canonical expectation -> observable failure point -> resulting defect;
   detection source; earlier detection gap; causal confidence
-> disposition/authority/route
-> correction checkpoint
-> invalidated/preserved proof
-> repeated validation
-> final status/limitation
```

It should show a compact narrow-omission form, reference the original item and
predecessor in later returns, preserve current artifact ownership, and avoid a
parallel registry, schema, mandatory identifier, score, or duplicated proof.
The Stage 2 assessment applies only to accepted genuine defects. It records a
verified immediate cause, supported contributing factor, hypothesis, or
`unknown` according to the evidence and never infers private reasoning,
attention, intention, or understanding.

## Suggested evidence-development sequence

1. Execute, review, accept, and complete `make-fresh-reader-conditional` without
   adding review traceability to its stable plan. Its review record is the final
   pre-clarification baseline.
2. Add the canonical trace example as a behavior-preserving documentation
   clarification after that change is complete.
3. Record three to five prospective sanitized observations during normal work
   under both the conditional Fresh Reader contract and clarified trace
   guidance, without an evidence-card schema or raw transcripts.
4. Include, where available, one clean first-pass review, one
   implementation-only correction, one plan-changing correction, one owner
   Feedback Item, and one case with invalidated evidence or Human Acceptance.
5. Reconstruct each chain from its intended owning records before consulting
   Git. Record whether material facts are explicit or ordinarily recoverable,
   whether anchors survive correction, whether accepted genuine defects retain
   an evidence-bounded failure chain and causal confidence, whether invalidated
   and repeated proof are clear, and whether unchanged facts were duplicated
   disproportionately.
6. Escalate to bounded workflow normalization only if at least two
   representative cases omit a currently required material fact, lose an
   original item anchor, omit the evidence-bounded genealogy for an accepted
   material defect, obscure invalidated and repeated proof, or require Git to
   determine a material disposition, correction, or final status. An explicit
   `unknown` is sufficient when no stronger causal conclusion is supported.
   Git being helpful without changing a conclusion is not a failure.
7. Add broader planning rules, Evidence Plan guidance, or a research skill only
   when their own repeated evidence demonstrates additional value and
   proportionate operating cost.

## Risks and safeguards

- **Confirmation bias:** predeclare supporting, contradicting, and
  inconclusive evidence; require counterexamples and alternative explanations.
- **Speculative causality:** label observation, inference, correlation,
  plausible contribution, causation, and confidence separately.
- **Record bloat:** reuse existing artifacts, one Preflight block, and one-line
  traces only for accepted defects.
- **Authority machinery:** cite existing artifact anchors and checkpoints;
  create no decision-ID or registry requirement.
- **Research ceremony:** keep the evidence threshold proportional and allow
  small direct defects or authoritative requirements to use concise evidence.
- **Privacy and project ownership:** use authorized project evidence without
  taking ownership of its logging, storage, access, or retention; preserve
  sanitized synthesis rather than raw data or transcripts.
- **Premature productization:** test the prompt before creating a skill,
  command, database, telemetry, or lifecycle phase.
- **Self-authorization:** evidence, findings, and improvement packets never
  create roadmap, change, implementation, acceptance, or external authority.
- **Overfitting:** use more than one artifact type, project, model, or workflow
  where the intended decision claims generality.

## Reconsideration conditions

Narrow or stop the idea if ordinary Improvement Capture plus existing Explore
already produces usable evidence, if planning review can recover sufficiency
without new rules, or if failure traces add narration without improving later
research.

Stop the review-normalization branch after clarification if the prospective
sample remains materially reconstructable from intended records, preserves
anchors, evidence-bounded defect genealogy, and evidence invalidation clearly,
and does not cross the escalation threshold. Reconsider normalization when at
least two representative cases cross that threshold; consider broader
infrastructure only if a bounded workflow correction then proves insufficient.

Consider a dedicated research skill only after repeated project and Kit
investigations use the same method successfully and prompt discovery or
execution remains a material problem. Consider structured tooling only when
manual evidence assembly itself is a recurring measurable cost.

Stable concepts such as target, baseline, evidence reference, finding,
decision, checkpoint, disposition, and limitation may later support CLI output
if that cost is established. Do not create identifiers for completeness, an
event schema, append-only event store, replay, state reconstruction, or
lifecycle authority in anticipation of that possibility.

The Dagster migration may be a useful separately authorized early consumer,
but it is not an OSGK acceptance dependency and this proposal grants no access
or mutation authority over it. A proposal to stop or sequence later Governance
Kit feature development is a roadmap decision; evidence may recommend that
choice but an improvement packet cannot establish it.
