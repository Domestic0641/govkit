# Evidence-led development research

- **Date:** 2026-08-12
- **Type:** capability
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

Develop a proportional, project-neutral way to investigate a research question
or hypothesis, preserve useful results in an improvement proposal, and require
later planning and review to test whether the evidence actually justifies the
proposed development result.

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
reusable investigation method and a consistent trace from evidence to
development decision to later correction.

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

### Option 4: Improve review records for future research

Normalize existing Preflight parameters once per review run: provenance,
target and baseline, scope, coverage and rationale, rigor and rationale, Stage
1 mode, profile and actual/requested configuration, packet contents and
exclusions, evidence dependencies, and limitations. Most of these fields
already exist; the opportunity is consistent recording, not a larger log.

For each accepted legitimate defect from machine review or human feedback,
Stage 2 could add one compact failure trace:

`canonical expectation -> observable failure point -> resulting defect;
detection source; earlier detection gap; confidence`

Use `confirmed`, `inferred`, or `unknown` confidence. Do not demand a
speculative root cause. Do not apply the trace to rejected input, preferences,
new requirements, or design alternatives that do not establish a defect.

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

## Recommendation and likely value

Begin with the saved prompt and improvement-first route. Use it for a
retrospective of the two documentation cases and at least one unrelated project
hypothesis. Preserve useful evidence in an improvement packet. Have Change
Initiate revalidate whether the evidence is current and sufficient for the
bounded change, then have Plan Review independently challenge that
evidence-to-result relationship.

After several real uses, consider one bounded change that adds the shared
evidence-basis rule, thin workflow links, the compact accepted-defect failure
trace, and conditional Fresh Reader relationship. Extract a dedicated research
skill only if the prompt repeatedly proves valuable and manual invocation or
evidence discovery remains a material burden.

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

## Optional supporting material

- Detailed evidence: inline above
- Research method, reusable prompt, source profiles, record ideas, and phasing:
  [support-brief.md](support-brief.md)
- Optional sanitized references: existing repository records linked from the
  related active proposals

## Boundaries and limitations

This advisory packet creates no research phase, installed skill, planning
rule, review schema, database, telemetry, transcript archive, evaluation run,
roadmap item, OpenSpec change, implementation, or external effect.

Repository artifacts cannot establish hidden reasoning, every file an agent
read, exact session cost, or unrecorded owner feedback. Session evidence must
be explicitly selected by the owner, inspected locally and read-only, and
reduced to sanitized findings rather than preserved as raw transcripts.

Evidence does not need to prove every problem conclusively. It may justify a
small experiment, safe preventative response, or mandatory compatibility
work. A finding or improvement packet never promotes itself into development
authority, and later planning must revalidate current applicability and
sufficiency.
