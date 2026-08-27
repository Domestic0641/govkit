# Strengthen writing evaluation for human usability

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Strengthen writing evaluation for human usability
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

A materially revised canonical Governance Kit rule passed its producer's
in-context writing evaluation, two context-isolated Fresh Reader passes,
Change Review, and automated checks of whether agents could reconstruct its
owner, inputs, criteria, routes, and stops. Human Acceptance still found the
rule materially dense and difficult to understand on an ordinary read. The
owner also immediately found that its opening sentence appeared to narrow a
universal obligation to a list of workflow examples.

The writing-evaluation method should distinguish technical or logical
reconstructability from practical human comprehension. A precise, route-heavy
passage should not pass merely because a capable reader can recover its state
and routing machinery. The intended human maintainer should also be able to
identify the central idea, practical action, important distinctions, and
consequences readily, without first translating dense governance abstractions.

## Current understanding and evidence

The directly observed case is the first reviewed delivery of
`preserve-user-outcomes-through-delivery` at commit `8efc7f4`. The exact
triggering passage is the complete section headed `Preserve the confirmed
outcome through delivery` in
`.openspec-kit/standards/planning-and-exploration.md` at that commit. It can be
reproduced exactly with:

`git show 8efc7f4:.openspec-kit/standards/planning-and-exploration.md`

The passage began:

> Apply this rule when a change materially promises automation,
> simplification, setup, migration, recovery, or reduced operational burden.

That opening made the complete rule appear conditional even though every
governed change must preserve its confirmed outcome. The remaining passage
compressed outcome fields, terminal-result mapping, prerequisite
classification, authority and safety routes, early real-entry proof, and
design counterevidence into one abstract decision chain.

The applicable documentation standard already required ordinary words,
practical purpose, direct actors and actions, logical order, necessary terms
defined before use, avoidance of compressed policy phrases and abstract-noun
chains, understandable agent procedures, an in-context producer evaluation,
and conditional Fresh Reader review.

The delivery evidence records that:

- the producer evaluated purpose, audience, ownership, inputs, criteria,
  actions, routes, stops, and link usefulness;
- the first isolated Fresh Reader passed the core contract but found one
  material ambiguity in unsafe or unauthorized prerequisite routing;
- the bounded routing correction was followed by a second isolated Fresh
  Reader that found no material comprehension issue and correctly reconstructed
  the canonical owner and local routes;
- Change Review treated the readability evidence as passing; and
- Automated Evidence 4 reported that the changed agent instructions remained
  understandable within the supplied packet because a reader could reconstruct
  the relevant inputs, criteria, actions, owner, routes, and stops.

The owner then requested a detailed walkthrough of the wording, consumers,
proof, and duplication boundary. After receiving that technical explanation,
the owner rejected Human Acceptance. The owner reported that the canonical
rule was logically reconstructable but materially too dense for first-pass
human comprehension and identified the opening applicability error. This is
direct counterevidence to treating successful formal reconstruction as
sufficient proof of practical readability. It does not erase the narrower
evidence that the readers reconstructed the route correctly.

The bounded correction at `5af066b` materially improved human usability. It
led with the universal practical rule, separated the conditional workflow and
burden extension, grouped four decisions under short headings, replaced
several abstract routing phrases with direct actions, and added a diagnostic
example. Its producer evaluation separately considered human ease and logical
completeness; its Fresh Reader paraphrased the central rule after one read and
also reconstructed the detailed routes. Human Acceptance remained explicitly
separate and pending.

This is one directly observed case. It demonstrates a credible reusable
false-pass mode, not a universal Fresh Reader failure rate, a model defect, or
the prevalence of difficult Governance Kit prose.

## Exploration, ideas, and options

The defect spans the accepted writing-evaluation boundary rather than only the
isolated reader. The producer questions made logical completeness easy to
demonstrate without separately challenging first-pass human usability. The
initial Fresh Reader questions likewise emphasized owners, fields, routes, and
stops. Change Review then accepted those narrower results as readability
evidence.

A future correction could strengthen the existing questions proportionately:

- assess reconstructability or executability separately from human ease of
  comprehension;
- ask the reader to state the central rule and practical action in ordinary
  language before reconstructing detailed routes;
- challenge first-pass purpose, information order, abstraction density,
  whether each specialized term is necessary, and whether a materially simpler
  explanation preserves the same meaning;
- compare universal and conditional duties explicitly when examples could be
  mistaken for an applicability boundary; and
- preserve an owner Human Acceptance rejection after a writing-evidence pass
  as counterevidence for later method assessment.

Improving task-specific evaluator questions is preferable to a readability
score, banned-word list, controlled vocabulary, rigid template, generic prose
rewriter, generic language-model judge, or another mandatory reader. Those
mechanisms can reward surface simplicity without proving faithful meaning or
first-pass understanding. Human Acceptance must remain distinct from producer,
automated, and Fresh Reader evidence.

Correcting only the observed passage was necessary for its change, but it
would leave the reusable false-pass boundary unexplained. Reopening the
archived `evaluated-writing-quality` packet would make its historical record
inaccurate. A distinct active bug packet is therefore the minimum durable
result.

## Recommendation and likely value

Plan one bounded Governance Kit correction that makes the existing writing
evaluation explicitly test both:

1. whether an agent can faithfully reconstruct and execute the rule; and
2. whether the intended human reader can readily understand its practical
   idea, action, distinctions, and consequences on a first ordinary read.

The correction should improve the producer and risk-specific Fresh Reader
questions without adding another review system. This should reduce false
confidence from technically correct but unnecessarily difficult prose while
preserving precision, executable routing, proportionality, and the owner's
independent acceptance decision.

## Related proposals and roadmap fit

The archived
[`evaluated-writing-quality`](../../archive/2026-08-12-evaluated-writing-quality/improvement.md)
packet is the direct predecessor. It identified compressed policy language and
technically correct prose that remained difficult to use, then led to the
conditional Fresh Reader method. This case is a successor defect showing that
the adopted method did not completely close that original problem; it should
not rewrite the archived record.

The archived
[`make-planning-artifacts-owner-readable`](../../archive/2026-08-23-make-planning-artifacts-owner-readable/improvement.md)
packet addressed owner comprehension for planning artifacts. The completed
`make-documentation-and-protected-meaning-previews-human-readable` change made
the producer check prospective across materially revised documents. Both are
relevant predecessors, but neither owns the remaining evaluation-effectiveness
defect demonstrated here.

The active
[`operational-documentation-architecture`](../../features/operational-documentation-architecture/improvement.md)
packet is related but separate. It owns placement, canonical ownership,
duplication, local-versus-linked content, consumer relationships, and
collection-level architecture. In this case the canonical placement and thin
consumer topology were already correct; the prose within that correct owner
remained difficult to use. This packet therefore owns evaluation effectiveness
when architecture is not the primary defect.

No active roadmap currently owns this outcome. Capture does not select or
start a roadmap or OpenSpec change.

## Optional supporting material

- Detailed evidence: inline above and in the linked completed change records
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This proposal does not prescribe a universal readability metric, style score,
controlled vocabulary, banned-word list, mandatory multiple readers, generic
prose rewriter, generic model judge, model or reasoning-profile change, or
full-corpus audit. It does not claim that Fresh Reader is generally ineffective
or that the later correction has already validated a reusable method change.

The preserved evidence excludes private conversation details and unrelated
session content. The observation is one Governance Kit case and supports a
bounded method investigation, not a universal performance estimate.

This advisory packet grants no roadmap adoption, OpenSpec change,
implementation, writing-standard change, experiment, acceptance, push,
publication, installation, or deployment authority.
