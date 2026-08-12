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

For an accepted genuine defect, Stage 2 records:

`canonical expectation -> observable failure point -> resulting defect;
detection source; earlier detection gap; confidence`

Use the same field for machine Review Findings and human Feedback Items. First
distinguish a defect from a preference, new requirement, strategic correction,
or unresolved alternative. Record an unknown failure point honestly rather
than inventing a root cause.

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

## Suggested evidence-development sequence

1. Run one artifact-first retrospective using the saved prompt.
2. Challenge its conclusions for selection bias, historical rule changes,
   counterexamples, overstrong causality, and simpler explanations.
3. Record three to five prospective evidence cards during normal work without
   preserving raw transcripts.
4. Synthesize recurrence, consequence, counterevidence, and the smallest
   candidate response.
5. Run a controlled comparison only for a concrete candidate instruction,
   packet, or workflow change.
6. Add the minimum shared planning and review rules only when the evidence
   shows they improve decision quality without excessive record cost.
7. Consider a research skill only if repeated use demonstrates stable inputs,
   outputs, privacy boundaries, and a discovery or execution burden.

## Risks and safeguards

- **Confirmation bias:** predeclare supporting, contradicting, and
  inconclusive evidence; require counterexamples and alternative explanations.
- **Speculative causality:** label observation, inference, correlation,
  plausible contribution, causation, and confidence separately.
- **Record bloat:** reuse existing artifacts, one Preflight block, and one-line
  traces only for accepted defects.
- **Research ceremony:** keep the evidence threshold proportional and allow
  small direct defects or authoritative requirements to use concise evidence.
- **Privacy:** use repository artifacts first; inspect only owner-selected
  sessions locally and preserve sanitized findings rather than transcripts.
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

Consider a dedicated research skill only after repeated project and Kit
investigations use the same method successfully and prompt discovery or
execution remains a material problem. Consider structured tooling only when
manual evidence assembly itself is a recurring measurable cost.
