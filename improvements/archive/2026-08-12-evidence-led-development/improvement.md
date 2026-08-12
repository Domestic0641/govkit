# Evidence-led development and evidence-rich governance records

- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Governance Kit development should respond to observable problems, risks,
limitations, or opportunities rather than assumptions about how agents use the
kit. The same need applies in projects that install the kit: their development
decisions should use evidence from their product, users, operations, code,
tests, specifications, and history rather than require Governance Kit-specific
records.

The repository already preserves useful evidence in Git history, OpenSpec
plans, review findings, delivery evidence, tests, Fresh Reader observations,
owner feedback, and controlled guidance evaluations. That evidence is
difficult to investigate consistently across changes, and present records do
not always explain the expectation that failed, the observable failure point,
why an earlier check missed it, or how strongly the record supports a causal
claim.

Develop a proportional, project-neutral discipline that:

- records useful evidence in the lifecycle and review artifacts where that
  evidence naturally becomes available;
- investigates a research question or hypothesis from authorized project
  evidence without taking ownership of the project's logging or data;
- recommends the minimum additional observation that could change a decision
  when existing evidence is insufficient; and
- requires later planning and review to test whether the evidence actually
  justifies the proposed development result.

The intended principle is: evidence determines which problem and response are
justified; minimum sufficiency determines how much solution to build. A lack
of evidence may justify further observation or a reversible experiment, but it
should make generalized capability harder to justify.

## Current understanding and evidence

The immediate documentation case provides a useful first application. In the
two completed changes `add-proportional-improvement-review` and
`prevent-published-checkpoint-amendment`, restricted Fresh Reader checks passed
before later owner corrections changed canonical ownership, removed duplicated
normative commentary, removed an unnecessary procedure, and repaired document
hierarchy. The records support concern about missed broader documentation
defects and possible false assurance. They do not yet prove that Fresh Reader
caused those defects, because its contract intentionally limits it to the
supplied passage and directly necessary links.

The repository also contains a calibrated guidance-evaluation harness with
frozen conditions, repeated fresh trials, condition-neutral evaluation, raw
output preservation, and explicit failure gates. Its C01 and C02 studies show
that plausible additional guidance can introduce repository-specific leakage,
omit required content, reduce first-pass success, and increase prompt or output
size. This supports evaluating candidate instructions rather than assuming
that more guidance improves agent behavior.

A later artifact-first retrospective tested whether review findings,
dispositions, corrections, validation, and final status are sufficiently
traceable for future research. It sampled the ten most recent consecutive
completed archived changes with review or correction records. All ten retained
enough repository-local evidence to reconstruct their principal outcomes, and
Git verification neither reversed a final disposition nor left a material fact
unknowable. However, only three presented the complete correction chain
compactly, seven required joins across owning review records, and Git was
materially useful for exact ordering or checkpoint identity in six. This is
moderate-high-confidence evidence of a presentation and navigation problem,
not evidence that the current normative record contract is incomplete.
The investigation started at checkpoint `6981e4f` and excluded unrelated
working-tree state.

The completed `make-fresh-reader-conditional` change now supplies the planned
final pre-clarification baseline. Its first restricted Fresh Reader caught an
ambiguous isolation and fallback permission and a required rerun confirmed the
correction. The later lifecycle review independently found a contradictory
generic-policy owner, and owner feedback subsequently added omitted link-
usability and protected-planning safeguards. These are complementary detection
results: the reader, lifecycle review, and owner observation each found a
different problem, so no one evidence source established completeness.

The completed change also provides stronger outcome evidence than the earlier
pilot. An implementation-authority-blind evaluation passed nine of nine
request-to-outcome walkthroughs and seven of seven relevant static tests. A
blinded repository-derived comparison found measurable improvement in six of
eight pairs, two ties, no regressions, improved the selected best versions to
29 of 29 comprehension answers, and improved seeded link-defect recall from
zero of two to two of two without observed false-positive or unnecessary-
expansion increases. This supports measured comparison of guidance revisions.
It does not establish causal attribution to the workflow: one evaluator was
used, some revisions bundled several edits, the original pilot packets were
unavailable, and runtime cost, repeated-agent reliability, actual model
configuration, and unavailable-reader behavior were not measured.

Other recent completed changes reinforce the same evidence discipline:

- `make-protected-confirmations-adaptive` passed automated checks and
  independent review before owner feedback still exposed assessment-order,
  terminology, and duplicated-ownership defects. Its record demonstrates why
  a clean pass and a later correction must remain distinguishable rather than
  being compressed into one success claim.
- `stabilize-release-architecture` found during Change Review that a
  disposable fixture inherited a real release tag, invalidating focused and
  complete-suite claims until the fixture and dependent evidence were
  replaced. This is direct evidence that proof depends on the correctness of
  its represented environment.
- `streamline-release-readiness` observed a 115-test repository suite taking
  approximately 207–215 seconds while integration fixtures dominated the
  cost. That evidence supports the related proportional-test investigation,
  not a conclusion that every expensive test is unjustified.

Together, these records strengthen the presentation diagnosis without proving
a missing normative review contract. They show why evidence records should
identify what each check could observe, which claim a later finding
invalidated, what proof remained applicable, and why a stronger causal
explanation is or is not supported.

Existing workflows provide partial foundations:

- Improvement Capture may investigate read-only evidence and preserve an
  advisory proposal after exact approval.
- The research-and-decisions standard requires project inspection, current
  primary evidence, alternatives, source limits, and durable decision context
  when research is material.
- Roadmap Develop examines current evidence and uses Explore proportionally.
- Change Initiate reads project evidence, relevant improvement packets, and
  may compose read-only Explore before planning.
- Plan and Change Review already record provenance, baselines, coverage,
  rigor, reviewer configuration, findings, dispositions, and limitations.
- Change Execute already records Fresh Reader packets, observations,
  dispositions, corrections, and limitations for substantive writing.

The gap is not absence of evidence or review. It is the lack of one small,
reusable investigation method and inconsistent presentation of the existing
trace from evidence to development decision to later correction. The current
review contract already requires the material trace facts, but records do not
always make their relationship or review-treatment rationale easy to
reconstruct. Records also do not always say explicitly when an important
recommendation depends on evidence that is not yet available.

## Exploration, ideas, and options

### Option 1: Save and use a project-neutral research prompt

Use a reusable prompt that accepts a question or hypothesis, defines supporting
and contradicting evidence before searching, inspects only authorized sources,
looks for counterexamples and alternative explanations, reconstructs relevant
timelines, and returns a source-traceable conclusion plus the smallest next
experiment. Preserve the prompt in this proposal's support brief while the
practice is unproved.

This is the smallest useful starting point. It adds no installed behavior and
can be tested immediately on Kit and non-Kit projects.

### Option 2: Expand Improvement Capture's research behavior

Permit Improvement Capture to begin from either an observed opportunity or an
explicit research question or hypothesis. It would remain conversational and
read-only until the owner approves a durable improvement packet. The packet
would preserve direct evidence, inference, counterevidence, alternative
explanations, confidence, limitations, and reconsideration conditions.

Do not introduce a formal lifecycle phase called Research. Improvement Capture
can originate evidence-backed opportunities without becoming the sole owner of
research used later in roadmap or change decisions.

### Option 3: Add one shared evidence-basis rule for planning

Give the existing research-and-decisions standard one proportional development
evidence rule. Before adopting Governance Kit or ordinary project development,
the planning owner should state:

- the problem, risk, limitation, opportunity, or authoritative requirement;
- the affected outcome and audience;
- direct evidence and provenance;
- inference and confidence;
- material counterevidence and alternative explanations;
- why the evidence supports this result rather than a smaller response;
- remaining uncertainty; and
- a reconsideration condition.

Roadmap Develop, Change Initiate, and materially evidence-changing Change
Update should link to this canonical rule rather than copy it. Store the basis
in an existing improvement, roadmap support brief, proposal, design, or review
record. Do not require a standalone `research.md`.

The threshold must remain proportional. A reproduced broken link needs much
less evidence than a cross-workflow redesign. A credible safety model or an
authoritative compatibility requirement may justify preventative work without
reproducing harm. When the evidence supports investigation but not adoption,
the result should be a bounded evidence-gathering experiment.

The shared rule should distinguish, when material, an observed fact, a fact
derived mechanically from observations, a supported causal inference, a
hypothesis, a recommendation, an owner decision, and unresolved uncertainty.
These are meanings to express honestly, not mandatory fields for every small
record. Confidence or polished prose must not substitute for evidence.

### Option 4: Improve review records for future research

The retrospective supports a documentation-first correction before any new
workflow obligation. Add one canonical proportional example showing how an
item remains traceable across the existing owning artifacts:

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

The example should include a compact narrow-omission form and should tell later
returns to reference the original item anchor and predecessor. It should not
duplicate complete proof or alter the existing ownership of `plan-review.md`,
`findings.md`, and `evidence.md`.

Defer the normalization ideas below until prospective use shows that
clarification is insufficient.

Normalize existing Preflight parameters once per review run: provenance,
target and baseline, scope, coverage and rationale, rigor and rationale, Stage
1 mode, profile and actual/requested configuration, packet contents and
exclusions, evidence dependencies, and limitations. Most of these fields
already exist; the opportunity is consistent recording, not a larger log.

For each material accepted genuine defect from machine review or human
feedback, the canonical example should show Stage 2 adding one compact and
proportional finding genealogy:

`canonical expectation -> observable failure point -> resulting defect;
detection source; earlier detection gap; confidence`

The genealogy should trace the deficiency backward only as far as observable
evidence supports. It may distinguish a verified immediate cause, supported
contributing factor, hypothesis, and `unknown`. Do not demand a speculative
root cause or infer private reasoning, intention, attention, or understanding.
Do not apply the trace to rejected input, preferences, new requirements, or
design alternatives that do not establish a defect. A narrow direct omission
may need only one line; fuller treatment is useful only when a defect crosses
lifecycle layers, escaped earlier review, involved an evidence gap, or may
support a reusable improvement.

Material human decisions should remain referenceable through the natural
anchors already present in governance artifacts: a Feedback Item, Human
Acceptance label, named section, artifact path, and checkpoint. The owning
record should state the decision, target, authorized effect, and important
exclusions proportionally. Later records should reference that anchor rather
than paraphrase authority inconsistently. Do not introduce mandatory decision
identifiers, a registry, a database, or a separate required decision artifact.

For Fresh Reader, retain execution-owned evidence. When later feedback overlaps
the material it assessed, relate the later defect to the earlier reader as
`caught`, `missed despite visibility`, `outside reader packet`,
`reader-contributed`, `unrelated`, or `unknown`. Require direct influence
evidence before using `reader-contributed`.

### Option 5: Create a dedicated research skill or system

A thin read-only skill may eventually be useful if repeated investigations
demonstrate a stable method and discoverability problem. A database, telemetry
system, transcript archive, mandatory scoring framework, or new lifecycle
phase would add unsupported cost and privacy risk. Defer all of these.

### Option 6: Recommend a bounded Evidence Plan when observables are missing

When a consequential recommendation depends on missing empirical evidence,
define the minimum additional observation capable of changing the decision.
A substantive Evidence Plan should identify the question or hypothesis, the
decision the evidence can change, existing and missing evidence, exact
observables, a proportionate population or window, collection method, privacy
and exclusion boundary, retention or disposition, stopping condition, and
material limitations. Trivial cases need no fixed form.

Do not instrument what the existing lifecycle or project already records
accurately. Improvement Capture may recommend an Evidence Plan, but neither it
nor the plan authorizes instrumentation, data access, collection, or ordinary
operation.

## Recommendation and likely value

Initiate one narrow standalone change that adds the canonical proportional
trace example to the existing review guidance without adding a schema,
registry, artifact, identifier system, score, or new lifecycle obligation.
Keep the result distinct from `operational-documentation-architecture`, which
owns canonical placement and consumer relationships, and from
`proportional-test-evidence-architecture`, which owns the cost and design of
proof infrastructure. The trace clarification should change neither review
authority nor the existing ownership of `plan-review.md`, `findings.md`, and
`evidence.md`.

After that clarification is reviewed and accepted, observe three to five
representative reviews under both the completed conditional Fresh Reader
contract and the clarified trace guidance. Include a clean first pass, an
implementation-only correction, a plan-changing correction, an owner Feedback
Item, and a case with invalidated evidence or Human Acceptance where
available. For every accepted genuine defect, check whether Stage 2 records
the supported failure chain, earlier detection gap, and causal confidence
without inventing an unsupported root cause.

Escalate to bounded workflow normalization only if at least two representative
post-clarification cases omit a currently required material fact, lose the
original finding or feedback anchor through correction, leave invalidated and
repeated proof materially unclear, omit the evidence-bounded defect genealogy
for an accepted material defect, or require Git history to determine a material
disposition, correction, or final status. Git being merely useful is not a
failure. An explicit `unknown` cause or earlier detection gap is complete when
the evidence supports nothing stronger. If clarification succeeds, retain the
current contract and stop that branch of the proposal.

Continue using the saved prompt and improvement-first route for other
hypotheses. When existing evidence cannot support a consequential
recommendation, produce a bounded Evidence Plan instead of recommending
implementation from assumption. Have Change Initiate revalidate whether the
evidence is current and sufficient for a bounded change, and have Plan Review
independently challenge that evidence-to-result relationship. Consider the
shared evidence-basis rule, thin workflow links, Evidence Plan guidance, or a
dedicated research skill only after repeated use establishes their additional
value and cost.

This approach could improve all future development directions by making it
easier to distinguish recurring product gaps from isolated incidents,
instruction failures from agent variability, and justified product changes
from premature architecture. It can also produce a better corpus for later
strategy without creating automatic lifecycle scope.

## Related proposals and roadmap fit

This proposal is broader than evaluated writing quality, which is its first
concrete research case. It also supplies an evidence method to:

- evidence-led CLI assistance, which already proposes artifact retrospectives
  and prospective shadow observations;
- enhanced project exploration, which concerns premise and alternative
  quality;
- review and context optimization, which needs representative workflow
  evidence before infrastructure;
- harness experiments and isolated workers, which require comparable real-use
  outcomes before product commitments; and
- future roadmap development, which should adopt only evidence-supported
  objectives and bounded experiments.

No active roadmap currently owns this opportunity. A later strategic decision
may combine its minimum shared evidence rule with related decision-quality
work, but this packet does not select that route.

Evidence-led CLI assistance may later emit or assemble the same stable
concepts mechanically if measured burden justifies it, but this proposal owns
their evidentiary meaning and creates no CLI schema, event stream, or control
state. Evaluated writing quality is an early consumer of the Evidence Plan and
finding-genealogy concepts, not an owner of the shared doctrine.

## Optional supporting material

- Detailed evidence: inline above
- Research method, reusable prompt, source profiles, record ideas, and phasing:
  [support-brief.md](support-brief.md)
- Optional sanitized references: existing repository records linked from the
  related active proposals

## Boundaries and limitations

This advisory packet creates no research or evidence phase, installed skill,
planning rule, review schema, decision identifier system, decision registry,
database, telemetry, event stream, transcript archive, evaluation run, roadmap
item, OpenSpec change, implementation, or external effect.

Repository artifacts cannot establish hidden reasoning, every file an agent
read, exact session cost, or unrecorded owner feedback. Session evidence must
be explicitly selected by the owner, inspected locally and read-only, and
reduced to sanitized findings rather than preserved as raw transcripts.

Consumer projects own their instrumentation, logging, operational data,
access, privacy, retention, and ordinary operation. Governance Kit workflows
may use authorized project evidence for read-only improvement research,
roadmap reasoning, and governed development recommendations. They should
reference or preserve a bounded sanitized synthesis rather than take ownership
of the project's data. Any project mutation needed to add, modify, or remove
instrumentation requires separately qualified authority.

The three-layer distinction between temporary raw observation, sanitized
structured observation, and durable evidence synthesis is conceptual guidance
for deciding what to preserve. It creates no new artifact, transformation
service, storage layer, or mandatory schema.

Evidence does not need to prove every problem conclusively. It may justify a
small experiment, safe preventative response, or mandatory compatibility
work. A finding or improvement packet never promotes itself into development
authority, and later planning must revalidate current applicability and
sufficiency.
