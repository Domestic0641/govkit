# Evaluated writing quality for agent-authored governance documentation

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** adopted for planning
- **Disposition:** Owner approved standalone adoption into OpenSpec change
  [`make-fresh-reader-conditional`](../../../openspec/changes/archive/2026-08-12-make-fresh-reader-conditional/proposal.md)
  on 2026-08-12. The change plan is canonical for detailed scope; this packet
  remains preserved advisory support and creates no implementation authority.

## Observation and desired outcome

Owner feedback has repeatedly identified information-architecture problems,
invented labels, compressed policy language, and technically correct prose
that is still difficult to use. Develop a small evaluated writing system that
improves whether people can understand and act on agent-authored standards,
skills, guides, plans, reviews, and handoffs.

## Current understanding and evidence

The documentation-management change established bounded clarity rules. A
subsequent blinded four-packet experiment and a retrospective of ten recent,
consecutive, qualified documentation-heavy changes now provide representative
evidence about the isolated Fresh Reader step.

The restricted-packet arm correctly left both known-good controls READY, but
recalled neither seeded defect and produced at least seven material false
positives. A broader neighborhood arm recalled both defects, but incorrectly
failed both controls and produced at least five material false positives on
those controls. The retrospective reconstructed at least 43 Fresh Reader checks
across ten changes. Seven changes contained a recoverably unique durable
writing improvement associated with reader feedback, two contained no accepted
reader change, and three large changes accounted for about 63% of all checks.
These observations show real but inconsistent value, substantial repeated-check
overhead, and sensitivity to the evidence packet. They do not prove that the
accepted improvements could not have been found by a same-context editorial
pass. See the detailed [evidence](evidence.md).

No benchmark, model change, or reusable writing product is approved.

## Exploration, ideas, and options

The useful distinction is not simply isolated review versus no review. A
same-context editorial pass can target dense technical prose, noun stacking,
unexplained terminology, and weak information hierarchy without paying the
context-reconstruction cost on every document. An isolated reader remains
useful where genuinely fresh comprehension evidence matters. Expanding its
packet can improve defect recall, but the pilot shows that it can also increase
speculative or misplaced findings. A larger style guide, prose linter, new
skill, or model migration would add scope before the conditional workflow is
proven.

## Recommendation and likely value

Retain Fresh Reader conditionally rather than removing it or running it by
default. Initiate one bounded first change, provisionally named
`make-fresh-reader-conditional`, that:

1. requires a same-context editorial pass first;
2. invokes Fresh Reader only for materially new or rewritten owner guidance,
   route- or permission-heavy agent instructions, cross-document navigation,
   or unresolved high-risk density;
3. runs the isolated check after the documentation packet is stable;
4. repeats it only after material changes to the reader task, routing or
   authority, safety or stops, document relationships, or a substantial
   passage;
5. treats feedback as material only when it identifies an observable
   comprehension failure or violated writing rule; and
6. records lightweight evidence about elapsed effort, accepted and rejected
   findings, and overlap with other review.

Keep the current Fresh Reader model profile for this first change. Evaluate
alternative models separately only after the workflow has a stable benchmark.
Add mechanical linting or a reusable writing skill only for defects that later
evidence shows are repeated and suitable for those mechanisms.

## Related proposals and roadmap fit

This is a post-V0.1 Governance Kit quality opportunity. It complements the
[archived review-context optimization](../2026-08-10-review-context-optimization/improvement.md)
proposal: conditional dispatch and fewer redundant reruns can reduce review
cost while preserving targeted fresh-reader evidence. No active roadmap owns
this outcome.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended rationale, trade-offs, and phasing: [support-brief.md](support-brief.md)
- Preserved source material:
  [catalog](../2026-08-10-legacy-future-ideas-migration/references/future-ideas.md#evaluated-writing-quality-for-codex-authored-governance-documentation)
  and [source brief](../2026-08-10-legacy-future-ideas-migration/references/future-ideas-brief.md#evaluated-writing-quality-for-codex-authored-governance-documentation)

## Boundaries and limitations

This proposal creates no benchmark, linter, skill, model-profile change,
workflow, roadmap item, or OpenSpec change. The suggested first change is an
advisory initiation candidate, not active scope. Fresh Reader must not claim
authority over canonical ownership, repository architecture, hierarchy, or
governed meaning; those remain with the governing review context. The evidence
is manually reconstructed and does not establish causal attribution, universal
performance, or a complete cost estimate.
