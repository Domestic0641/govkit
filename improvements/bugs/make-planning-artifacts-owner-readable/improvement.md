# Make planning artifacts owner-readable

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Make planning artifacts owner-readable
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

A complete experiment-readiness plan passed its formal planning and review
checks but remained too abstract for its owner to understand. The owner
described the design brief as mostly jargon and needed a separate explanation
before feeling able to assess it.

Planning artifacts should let their intended owner understand the practical
problem, proposed result, important boundaries, authority, risks, and next
decision without first learning the Governance Kit's internal vocabulary.

## Current understanding and evidence

The affected change contained a valid proposal, design, tasks, six delta
specifications, and a detailed Plan Review record. It preserved important
safeguards, but it presented them through:

- source-evidence and governance terminology instead of reader-facing language;
- long lists of abstract nouns;
- terms used before definitions or examples;
- repeated safeguards across several artifacts; and
- audit-style phrasing in documents intended to explain the plan.

The owner consequently needed repeated clarification about the apparatus,
installed-package boundary, lifecycle consumers, walkthrough, and finite
recovery loops. A later wording-only correction rewrote all ten artifacts,
reduced their combined length from 1,014 to 926 lines, preserved the same 13
behavior additions across the same six capabilities, and passed strict OpenSpec
validation, formatting checks, and 54 focused tests.

This demonstrates a planning-quality defect: semantic completeness and formal
validity did not ensure owner comprehension. It is one directly observed case,
not a frequency estimate for every Governance Kit plan.

## Exploration, ideas, and options

The Kit already tells authors to write clearly and already requires an
in-context editorial pass. Earlier evaluated-writing-quality work improved that
pass and made isolated Fresh Reader review conditional. Those controls did not
make owner comprehension an explicit Plan Review result, so the plan could pass
while remaining difficult for its actual decision-maker.

Possible responses are:

- Correct only the affected plan. This resolves the immediate problem but does
  not prevent recurrence.
- Add a general reminder to write plainly. A general rule already exists and
  was insufficient here.
- Enforce readability scores or banned jargon. These tools are easy to game and
  cannot determine whether governed meaning remains understandable.
- Add a small, planning-specific owner-readability contract. This addresses the
  observed gap while reusing the existing writing and review system.

## Recommendation and likely value

Plan one bounded Governance Kit correction that makes owner readability an
observable quality requirement for protected planning artifacts. Planning and
Plan Review should proportionately require that:

1. proposals and designs introduce the practical problem and intended result
   before internal machinery;
2. unavoidable specialist terms are defined before use;
3. an abstract workflow includes a concrete example when an example materially
   helps the owner assess it;
4. detailed safeguards remain with their canonical owner instead of being
   repeatedly restated;
5. the plan distinguishes the owner's decisions from implementation detail;
   and
6. Plan Review checks whether the intended owner can explain the outcome,
   boundaries, authority, and next decision.

The check should use reader judgment and observable misunderstanding rather
than a universal vocabulary, readability score, or banned-word list. This
should reduce clarification loops and the risk of approving plans whose formal
precision hides their practical meaning.

## Related proposals and roadmap fit

This proposal complements the archived
[evaluated writing quality](../../archive/2026-08-12-evaluated-writing-quality/improvement.md)
proposal. That work established a routine in-context editorial pass and
conditional Fresh Reader use. This proposal addresses the narrower residual
defect that owner comprehension is not an explicit planning and Plan Review
result.

It is also distinct from the active
[operational documentation architecture](../../features/operational-documentation-architecture/improvement.md)
proposal, which concerns canonical ownership, consumer relationships,
duplication, and corpus structure. This proposal concerns whether a complete
plan is understandable to its decision-maker.

No active roadmap currently owns this outcome. Any adoption should use the
normal roadmap or standalone change route and independently select the minimum
sufficient implementation.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This proposal does not require every artifact to avoid technical language or
repeat the same explanation. It does not prescribe a universal template,
readability score, banned vocabulary, automatic prose rewrite, mandatory
isolated reviewer, or comprehension test for every minor edit.

It does not authorize changes to standards, skills, templates, tests, roadmaps,
OpenSpec plans, or installed projects. The exact planning surfaces, review
method, examples, tests, compatibility effects, and migration needs remain for
an authorized roadmap or change workflow to determine.
