# Improvement proposal

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Strengthen documentation architecture and management
- **Date:** 2026-08-11
- **Type:** enhancement
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

The Kit's documentation principles already call for progressive disclosure,
audience separation, canonical ownership, limited repetition, and fresh-reader
validation. Those principles are not yet operationally enforced across
documentation planning and delivery. Shared normative concepts can therefore
accumulate duplicate explanations across standards, skills, entry points, and
human guides; user-facing documents can expose agent machinery; manually copied
facts can drift; stale material can survive; and prose tests can protect the
duplication.

The desired outcome is a minimum-sufficient documentation-management system in
which each materially changed concept has one explicit canonical owner, other
surfaces receive only the treatment their audience needs, obsolete duplication
is considered for consolidation or deletion, and evidence protects ownership,
links, local invariants, and behavior instead of repeated wording.

## Current understanding and evidence

The approved post-launch handoff in `support-brief.md` records the broader
assessment, planning questions, representative scenarios, boundaries, and
suggested phasing. It identifies these recurring weaknesses:

- canonical ownership is stated but not required as a planning decision;
- consumer surfaces are not explicitly dispositioned as links, local
  invariants, summaries, removals, or unaffected surfaces;
- planning tends to add explanations without asking what became redundant;
- local prerequisites and invariants are not clearly distinguished from
  canonical procedures;
- corpus-level architecture review is weaker than passage-level review;
- structural facts are sometimes copied instead of discovered or derived;
- release-level documentation sweeps have no clear Manage Documentation
  profile; and
- tests may require duplicated phrases rather than canonical relationships.

The handoff also observes that Fresh Reader is an editorial and comprehension
check for a supplied surface. It is not the owner of repository architecture,
canonical placement, or duplication decisions. The current rubric's direction
to define necessary terms can be misapplied so that a consumer is asked to
redefine key concepts that are intentionally owned and explained upstream.
That interpretation violates progressive disclosure and upstream ownership.

This packet is distinct from the active evaluated-writing-quality proposal,
which concerns passage quality and evaluation benchmarks; the
review-context-optimization proposal, which concerns review cost and packet
design; and the fuller-improvement-capture proposal, which concerns intake and
proposal mechanics. Those proposals may be complementary, but none owns the
corpus-level canonical-ownership system proposed here.

## Exploration, ideas, and options

The smallest coherent enhancement should explore a connected set of machinery:

1. Require documentation planning to name the canonical owner of every
   materially new or changed durable concept.
2. Record the minimum treatment needed by each directly affected consumer,
   using a small decision model such as link, local invariant, audience
   summary, removal, or no enduring effect without turning the labels into a
   mandatory taxonomy.
3. Require a consolidation and deletion check for directly affected existing
   explanations.
4. Distinguish a prerequisite or invariant that must remain local before action
   from a procedure whose complete explanation belongs with its canonical
   owner.
5. Trigger a proportional corpus-architecture lens for documentation-significant
   work while keeping small edits small.
6. Prefer structural discovery, manifests, configuration, generated indexes,
   canonical links, and behavioral assertions over manually synchronized facts
   and repeated prose.
7. Define a release-level documentation sweep as a Manage Documentation use
   profile rather than a new lifecycle phase.
8. Keep Fresh Reader editorial. Fresh Reader must assess whether the supplied
   surface gives its intended reader sufficient local context and a usable
   route to the canonical explanation. It must not request that a consumer
   redefine or fully explain an upstream-owned concept merely because the
   concept is referenced. Repeat only a necessary local prerequisite,
   constraint, or invariant.
9. Update documentation tests to protect the canonical owner, correct links or
   consumer relationships, necessary local behavior, and progressive
   disclosure rather than duplicated English phrases.

Useful phasing would first establish the planning, review, Fresh Reader, and
test machinery. Later governed changes could use that machinery to consolidate
specific documentation neighborhoods without turning this proposal into an
automatic corpus rewrite.

An important acceptance scenario is:

> A consumer briefly orients the reader and links to a canonical explanation.
> Fresh Reader passes it without requesting duplicated definitions. If
> essential local context is genuinely missing, the reader identifies only
> that gap and does not prescribe copying the canonical explanation.

Behavioral evidence should verify this ownership relationship rather than
matching duplicated wording.

## Recommendation and likely value

Use Roadmap Develop after the first usable release to evaluate this packet and
define one post-launch documentation-architecture objective. If adopted, begin
with one bounded change that establishes the minimum planning decisions,
proportional architecture check, corrected Fresh Reader boundary, Manage
Documentation sweep profile, and relationship-focused tests. Defer broad
content consolidation to later changes selected with evidence from that
machinery.

This should make documentation easier to find, safer to maintain, smaller in
default agent context, and less likely to drift while avoiding a new lifecycle
phase or documentation bureaucracy.

## Related proposals and roadmap fit

- Related but not duplicated:
  `improvements/2026-08-10-evaluated-writing-quality/`,
  `improvements/2026-08-10-review-context-optimization/`, and
  `improvements/2026-08-10-fuller-improvement-capture/`.
- Roadmap fit: a credible post-launch strategic enhancement, not additional
  scope for the active first-usable-release objective.
- Recommended route: a later Roadmap Develop assessment that can establish a
  new objective and sequence. This proposal does not promote itself.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, and phasing:
  `support-brief.md`
- Optional sanitized references: none

## Boundaries and limitations

Do not create a new lifecycle phase, documentation database, central
controller, mandatory exhaustive inventory, rigid taxonomy, independent review
system, automatic deletion mechanism, or full-repository audit for every small
change. Do not use this proposal to authorize a semantic rewrite of the corpus
or to fold post-launch architecture work into the current release correction.

The support brief is approved planning input, not proof that every suggested
mechanism is correct. Roadmap Develop and any later governed change must still
select the minimum sufficient design. This packet grants no roadmap adoption,
change initiation, implementation, branch, commit, push, pull request, merge,
release, publication, or deployment authority.
