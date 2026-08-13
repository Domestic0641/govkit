## Context

The research standard already governs project inspection, external research,
evidence/assumption separation, alternatives, and durable decisions. Improvement
Capture and Roadmap Develop already link it. Change Initiate reads evidence and
composes Explore plus OpenSpec artifact workflows, but lacks a direct link to
the canonical method. The completed review-trace clarification provides useful
governed-work evidence but its guidance is visually dense.

## Goals / Non-Goals

**Goals:**

- Give Change Initiate the complete canonical research method, which chooses
  the best proportional course and complements rather than duplicates upstream
  OpenSpec workflows.
- Make project operational evidence and governed-work evidence equally
  discoverable according to the planning question.
- Keep review traces usable as optional evidence and make their guidance more
  concise without losing protected meaning.

**Non-Goals:**

- Require research for every plan, every evidence source, or an archive sweep.
- Give Change Update a research role or change Plan Review's assessment.
- Authorize telemetry, logs, data access, collection, retention, or disclosure.
- Add a research phase, evidence schema, registry, artifact, or copied wrapper
  checklist.
- Rewrite or reverse the archived predecessor's acceptance or completion
  history.

## Decisions

### Organize the complete method before the evidence detail

Add a short `Research proportionally` section before the existing method list.
Keep the broad research activities together and add one bullet that identifies
project operational and governed-work evidence as a possible avenue and links
to the following focused section. That section will tell a planning or
exploration owner to start from the decision question, consult project
instructions and documentation to identify available authorized operational
sources, use only clearly relevant evidence, and distinguish:

- project operational evidence such as logs, telemetry, incidents, support,
  observed behavior, source, tests, configuration, and user research; and
- governed-work evidence such as improvements, roadmaps, plans, review
  findings, evidence records, correction traces, and decisions.

The focused section will explain that traces help recover expectations,
failures, corrections, invalidated/preserved proof, and successful safeguards.
It will also require counterevidence, limitations, privacy/access boundaries,
and the smallest evidence-supported response. A source list is illustrative,
not mandatory.

Putting the complete method in Planning and Exploration was rejected because
that standard owns Explore composition and confirmation, not the shared
evidence method.

The archived improvement proposed a prospective observation period before
activating this shared rule. The owner explicitly superseded that trigger:
evidence is a general research input, and the current gap is the missing
canonical connection rather than a need to prove that evidence has value at
all. The implementation stays reversible and narrow. Reconsider the rule if
representative use produces recurring over-search, authorization confusion,
decision-neutral planning delay, or systematic neglect of project operational
evidence.

### Keep Explore a thin consumer

Add one sentence to ordinary Explore: when evidence can materially affect the
result, apply the research standard's project-evidence rule. Explore remains
read-only and gains no collection or lifecycle authority.

### Make Change Initiate the only new wrapper consumer

Add the complete research standard to Change Initiate's applicable references
and make the procedure apply it alongside Explore and the selected Propose,
Continue, or Fast-forward route. The planning question and standard choose the
best proportional course; the wrapper does not prescribe evidence as the
default method. The plan will preserve decision-relevant research in existing
artifacts only where useful.

Improvement Capture and Roadmap Develop already reference the standard and need
no edit. Change Update consumes a settled correction packet, so new research
there would reopen decisions in the wrong owner. Plan Review already challenges
evidence, counterevidence, alternatives, and minimum sufficiency through shared
Stage 1 and needs no copied rule.

### Shorten the trace into three subsections

Retain the current heading, then organize the content as:

1. **Connect the owning records:** one compact provenance list plus alternate
   detection-source rule and natural-anchor rule.
2. **Choose the proportional form:** one concise narrow example and one concise
   cross-layer example.
3. **Bound causal interpretation:** optional origin, strength, and earlier-gap
   meanings; `unknown`; no private reasoning; no new machinery.

This preserves the accepted predecessor while reducing uninterrupted prose.
Moving the example to another file was rejected because the review standard is
its canonical owner and consumers already link it.

### Recheck the predecessor acceptance prospectively

Add a separate Human Acceptance label that repeats the predecessor's two-case
reconstruction without exposing its completed source maps or treating the
archived `pass` as current proof. The successor records the new observation.
It does not mutate the archived change or declare its historical completion
false. A failed observation enters this successor's Change Review as evidence
requiring disposition.

## Documentation Plan

- **Audience:** Agents researching and initiating changes, plus agents
  reconstructing governed review evidence.
- **Canonical owners:** `research-and-decisions.md` for proportional research
  and evidence use;
  `planning-and-exploration.md` for Explore routing;
  `review-and-response.md` for trace semantics; Change Initiate for its
  lifecycle-specific composition.
- **Actions:** `UPDATE` those three standards and Change Initiate. Add or refine
  one focused test; update no other wrapper unless direct inspection finds a
  broken link.
- **Proof:** Accepted-scenario comparison, focused structural tests, existing
  initiation/review/documentation/distribution checks, one required Fresh
  Reader on the stable canonical rule and consumers, strict OpenSpec validation, full selected
  project tier, and diff integrity.

## Risks / Trade-offs

- **Evidence guidance prompts broad searches** → Begin from the question and
  clearly relevant anchors; prohibit mandatory inventories and archive sweeps.
- **Operational evidence implies data authority** → State that evidence use is
  bounded by project privacy, consent, access, retention, and authorization.
- **Review traces dominate evidence selection** → Present them as one governed-
  work form beside project operational evidence.
- **Wrapper rules drift** → Keep the complete research method canonical and add
  only one general Change Initiate link plus one thin Explore evidence route.
- **Condensation loses accepted trace meaning** → Protect provenance,
  proportional examples, natural anchors, optional causality, `unknown`, and
  no-new-machinery boundaries with focused assertions.
- **Accidental predecessor acceptance is silently reused** → Require a new
  explicit reconstruction observation under this successor and keep its result
  distinct from archived history.

## Migration Plan

1. Organize the canonical research method, add the linked project-evidence
   section, and update the thin consumers.
2. Condense the review trace under three subsections.
3. Add focused tests and compare the full modified accepted requirement.
4. Run documentation, distribution, strict OpenSpec, and selected project
   validation; roll back the whole successor if ownership cannot stay simple.
