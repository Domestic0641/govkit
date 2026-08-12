# Operational documentation architecture support brief

## Background and rationale

The motivating concern is cumulative rather than passage-local. A document can
be accurate and readable in isolation while the corpus still accumulates
several complete explanations of the same rule, manual structural facts,
historical residue, or detail presented to the wrong audience. The current
documentation standard recognizes these failure modes. The opportunity is to
make their disposition an ordinary part of material planning and review.

This distinction also keeps the proposal separate from evaluated writing
quality. Editorial review asks whether a passage communicates effectively.
Documentation-architecture review asks whether the passage belongs there,
whether another document owns the complete concept, and what the consumer must
retain locally. Neither question substitutes for the other.

## Candidate operating model

For each materially new or changed shared concept, planning could identify:

- the concept and why it is enduring;
- the document that owns its complete explanation;
- directly affected consumers and what each audience must do;
- the minimum local context each consumer needs before acting;
- links, summaries, intentional synchronized copies, obsolete restatements,
  or no enduring effect; and
- focused structural, behavioral, and human proof.

This need not become a new artifact or universal table. Closely related
concepts may share one concise entry, and purely local changes should not gain
corpus-wide ceremony. Planning should select the smallest representation that
makes ownership and consumer disposition unambiguous.

The key distinction is temporal and operational:

- A **local invariant** is information the reader must know before safely
  choosing or entering the next action. It remains visible locally in the
  shortest sufficient form.
- A **canonical procedure** is the complete explanation used after the reader
  reaches that decision point. It remains with its owner and is linked rather
  than copied.

This distinction should refine, not weaken, the existing rule that safety,
permission, prerequisite, scope, and stop information must not be hidden behind
a link when needed before acting.

## Proportional architecture triggers

A broader documentation-neighborhood or corpus check may be justified when a
change:

- materially changes shared normative knowledge with several consumers;
- changes a human or agent entry point;
- moves or replaces a canonical explanation;
- changes a structural fact represented in several places;
- crosses human and agent audience boundaries;
- reveals unexplained duplication or conflicting owners during focused work;
  or
- prepares a release or another explicit documentation-hardening milestone.

A small local correction with one known owner and no affected consumers should
remain local. A trigger should expand only to the relationships needed to
establish ownership, discoverability, and consistency.

A release-level assessment can be a defined profile or use of Manage
Documentation. It can inspect conflicting facts, stale lifecycle statements,
duplicated normative ownership, audience leakage, oversized entry points,
historical evidence in durable guidance, manually duplicated structural facts,
progressive disclosure, default agent-context surfaces, and discoverability.
It should not become a lifecycle phase or automatic release approval.

## Testing principle

Documentation tests should protect the actual contract at the most stable
layer:

- structural tests establish the canonical owner, link, manifest, pattern, or
  generated relationship;
- behavioral tests establish that the consuming workflow performs the required
  action or preserves the required invariant;
- exact wording assertions remain appropriate only where the wording itself is
  a public, safety, compatibility, or parsing contract; and
- human inspection remains appropriate for audience fit, proportionality, and
  practical discoverability.

The repository already contains useful examples: distribution tests derive
the delivered `osgk-*` surface and reject hard-coded workflow counts, while
other focused tests establish one canonical shared rule and thin consumers.
Planning should inspect current phrase assertions individually rather than
assuming that every prose assertion is duplication or that every structural
test proves real behavior.

## Representative scenarios

### Shared governance rule changes

One standard owns the complete rule. Direct consumers retain only the local
decision or prerequisite they need and link to the owner. Behavioral evidence
proves that each workflow still acts correctly.

### New user-facing capability

Human orientation explains how to use the capability, the agent procedure
contains its execution contract, and detailed reference remains discoverable.
The same underlying facts are presented for different tasks without copying
all implementation machinery into the human entry point.

### Structural fact changes

Adding a distributable skill updates the canonical distribution surface.
Documentation-management assessment and inventory guidance discover the new
surface structurally instead of requiring several synchronized counts.

### An explanation becomes obsolete

When a standard absorbs a complete rule, planning identifies affected consumer
restatements and execution removes or shortens them. Validation checks links
and local invariants rather than leaving both complete explanations.

### A critical local invariant remains necessary

A consumer keeps the one constraint needed before it can safely follow a
canonical procedure. The full procedure remains with its owner.

## Options and trade-offs

- **Rely on current principles and periodic cleanup.** This adds no workflow
  cost but leaves consistent consumer disposition dependent on individual
  judgment and makes architectural debt easier to accumulate.
- **Add a concise ownership-and-consumer decision to existing planning and
  review.** This targets the observed operational gap with modest overhead and
  is the recommended direction.
- **Create a repository-wide concept inventory or documentation controller.**
  This may make relationships explicit but introduces persistent state,
  synchronization cost, and another authority surface without current
  evidence that it is necessary.
- **Use Fresh Reader as the architecture reviewer.** This confuses
  comprehension with repository ownership and duplicates an existing proposal
  whose evidence supports keeping architecture decisions in the governing
  context.

## Suggested phasing

1. During future Change Initiate planning, verify representative current
   duplication, consumer-treatment, architecture-trigger, and testing examples.
2. Implement the smallest coherent planning, execution, review, documentation-
   standard, Manage Documentation, and focused-test changes needed to alter
   future behavior.
3. Evaluate the machinery through the representative scenarios and practical
   human inspection.
4. Only after that delivery is reviewed, accepted, and completed, consider a
   separate governed outcome to consolidate the existing agent-facing
   governance corpus.
5. Treat any deeper human-documentation restructuring as independently
   deferrable when it has a distinct audience, risk, or acceptance boundary.

The later agent-facing consolidation may inspect the managed `AGENTS.md`,
Governance, shared Review, Roadmaps, Operations, and lifecycle skills as
candidate consumers. That list is not scope for this proposal or its first
machinery change.

## Reconsideration conditions

Narrow or reject the enhancement if planning finds that current workflows
already produce unambiguous consumer disposition and representative changes do
not accumulate meaningful duplication or stale relationships. Expand beyond
the bounded approach only if evidence shows that existing plan fields and
related-document assessment cannot represent the required ownership decisions.

Revisit the architecture triggers if they impose full-corpus work on routine
local edits or fail to catch material shared-rule and entry-point changes.
Revisit test guidance if structural assertions weaken safety-critical local
instructions or fail to prove actual workflow behavior.
