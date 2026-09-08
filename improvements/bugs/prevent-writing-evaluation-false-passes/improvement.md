# Prevent writing-evaluation false passes

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Prevent writing-evaluation false passes
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

The Governance Kit can still report that substantial governance writing is
clear when the intended owner cannot understand or apply it without translating
undefined internal labels. This happened in
`simplify-proposed-solutions-and-preserve-parent-objective`: producer
evaluation, two Fresh Reader passes, structural tests, and Change Review all
reported a coherent result, but Human Acceptance later rejected both the
five-standard mental model and the practical decision journey.

The evaluation should catch that mismatch before owner presentation. A passage
should not pass merely because an agent can reconstruct its internal concepts,
links, and lifecycle routes. The intended reader must also be able to state the
practical rule, distinguish its choices, and know what to do in familiar words.

## Current understanding and evidence

The detailed chronology is in [evidence.md](evidence.md). It draws from the
relevant local Codex session records, the exact Git checkpoints they produced,
the external review packet returned through the owner, and the change's durable
review records.

The failure was not one isolated difficult phrase. The delivered writing reused
labels such as “non-proof corrections,” “parent-relative boundary,”
“subordinate result,” “independent promotion,” and “material cumulative
complexity” across standards, lifecycle consumers, deltas, tests, and evidence.
The central distinctions were never introduced once in ordinary language:

- compare the proposed outcome with the objective, then compare the plan with
  that outcome;
- support work may be scheduled separately while still serving the outcome
  that needs it;
- deciding that support work is valuable as its own objective is a separate
  owner decision; and
- if a series of fixes collectively changes the approved plan, or no longer
  clearly serves its outcome, stop and return to Plan Review.

The agents' visible decisions show a repeatable false-pass pattern. They
optimized for canonical ownership, thin consumers, complete route
reconstruction, and preservation of internal distinctions. Reviewers could
restate that model and therefore reported it coherent. The owner's ordinary
reading exposed that the same text remained hard to understand. After concrete
feedback, the presiding agent could immediately state materially simpler
equivalents without changing the intended outcome. This supports an
evaluation-method gap more strongly than an unavoidable-complexity explanation.

This packet does not claim access to an agent's hidden chain of thought.
Private reasoning cannot be inspected or safely preserved as project evidence.
The evidence instead records the observable reasoning trail: supplied inputs,
stated rationales, source inspections, edits, review claims, checkpoints,
feedback, and dispositions. That is enough to reconstruct how the false pass
occurred without inventing motives or cognition.

## Exploration, ideas, and options

The completed Item 4 work already requires plain language, practical framing,
a simpler-equivalent challenge, prospective producer evaluation, conditional
Fresh Reader use, and distinct Human Acceptance. Repeating those general rules
would not address this regression.

The smallest credible correction is to strengthen the existing evaluation at
the points that failed:

- Require the producer to state each new or materially changed practical rule
  in one ordinary-language sentence before evaluating the final prose.
- Compare the final passage with that sentence. If the passage adds labels or
  conceptual layers, require a concrete reason each one is needed.
- When a concept is used by several consumers, require its canonical owner to
  introduce the distinction in familiar words before naming it. Consumers
  should state only their local observation, action, and route.
- Ask the producer and any selected Fresh Reader to explain the rule without
  reusing its specialized labels. A correct paraphrase made only from the same
  labels does not establish practical comprehension.
- Test concrete examples that distinguish nearby choices, especially
  separately scheduling support work versus making it a new objective, and one
  fix versus a series of fixes that changes the approved plan.
- When later owner feedback contradicts a comprehension pass for the same
  passage, mark that pass superseded and preserve the episode as regression
  evidence.

An alternative is a glossary or controlled vocabulary. That may make labels
look defined while preserving unnecessary abstraction and forcing every reader
to translate them. Another alternative is another mandatory reviewer or a
readability score. The available evidence does not show that either would
detect faithful-but-opaque governance prose, and both add process or encourage
surface optimization. A broad documentation rewrite would also exceed the
observed defect.

## Recommendation and likely value

Plan one bounded correction to the existing writing evaluation. Make it test
whether the intended reader can explain and apply the practical rule in
ordinary language, independently from whether an agent can reconstruct the
formal ownership and routing model.

The correction should add targeted regression cases from this episode and keep
the two results separate:

1. the rule retains its required meaning, ownership, authority, and route; and
2. the intended reader can understand the practical distinction without
   translating undefined internal shorthand.

This should reduce false confidence while preserving the Governance Kit's
necessary precision. It should not create a new writing system, vocabulary,
score, lifecycle stage, or mandatory reader.

## Related proposals and roadmap fit

The archived
[`strengthen-writing-evaluation-for-human-usability`](../../archive/2026-09-06-strengthen-writing-evaluation-for-human-usability/improvement.md)
packet is the direct predecessor. It anticipated technically correct prose
passing while remaining hard for its owner to use. It was adopted into roadmap
Item 4, and Item 4 is complete, so this later regression should not rewrite
that archived history.

The active Item 5 change,
[`simplify-proposed-solutions-and-preserve-parent-objective`](../../../openspec/changes/simplify-proposed-solutions-and-preserve-parent-objective/proposal.md),
is the direct source of the new evidence. Its Change Review owns the immediate
wording correction. This packet owns the broader question of why the completed
writing evaluation allowed the result to pass.

Roadmap Develop should decide whether the recurrence reopens Item 4's outcome
or warrants a separate bounded corrective item. Capture makes neither choice
and does not alter Item 5's objective, status, plan, or correction route.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This proposal does not authorize a roadmap change, OpenSpec change,
implementation, publication, or alteration of the active Item 5 change. It
does not prescribe a glossary, banned-word list, controlled vocabulary,
readability score, generic prose judge, mandatory Fresh Reader, transcript
archive, raw chain-of-thought record, or full-corpus rewrite.

The evidence comes from one repository and one closely linked sequence of
planning, delivery, review, remediation, and owner feedback. The two Fresh
Readers are separate sessions but assessed instructions produced in the same
change. The external Stage 1 packet was supplied through the owner and was not
independently rerun here. Session records establish observable actions and
claims, not private cognition or a universal model limitation.

Reconsider the recommendation if concrete ordinary-language reconstruction
adds no detection value, if simpler versions repeatedly lose necessary
safeguards, or if later evidence shows that document placement rather than
evaluation is the primary cause.
