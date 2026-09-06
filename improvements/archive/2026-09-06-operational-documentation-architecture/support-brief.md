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

For each materially new or changed reusable content set with multiple
consumers, planning could identify:

- the concept and why it is enduring;
- the defined audience and relevant documentation collection;
- the document that owns its complete explanation;
- directly affected consumers and what each audience must do;
- the minimum local context each consumer needs before acting;
- the observable reason for any retained repetition;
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

The same architecture applies beyond procedures. A complete reusable
explanation, reference, troubleshooting method, operator instruction, or user
workflow should have one owner for its defined audience. A consumer may keep
an intentional summary, entry-point orientation, or audience adaptation when
that content serves a distinct task and its canonical relationship is clear.
Within one audience's relevant documentation neighborhood, repetition with no
observable reason is a defect. Ownership and consumer relationships determine
that neighborhood; an arbitrary collection label cannot exempt a copy. Across
audiences, adaptation is justified only by the different task or comprehension
need, not merely by a different file.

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

For a triggered change, the producer should inspect the delivered non-owner
surfaces, not only the documentation plan. Each should contain a canonical
reference and only the local content justified by audience, task, timing,
safety, permission, prerequisite, scope, navigation, recovery, stop, deliberate
self-containment, attributed summary, or synchronized-copy mechanism. When a
size reduction exposes copied shared content, deletion is preferable to
compression because compression keeps competing ownership while making the
copy harder to read.

The existing documentation-neighborhood method and optional bounded whole-
repository Manage Documentation assessment already cover broader inspection
when expressly selected. This proposal does not add a release-level profile or
automatic release approval.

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

Positive structural checks can establish the canonical owner, reference, and
retained local duty. Targeted negative checks can reject distinctive copied
payload already shown to recur. Neither a link, a `thin` label, a word count,
nor a successful Fresh Reader result proves non-redundancy. Tests should avoid
whole-prose snapshots and brittle synonym policing, and automation should not
claim to prove semantic equivalence across arbitrary writing.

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

### Operator documentation changes

One runbook owns the complete recovery method. Entry points retain the
conditions, permissions, safety constraints, and stop information operators
need before following it. Another operator page does not copy the full method
merely to be self-contained unless that self-containment is an explicit,
tested operational requirement.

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
- **Add a concise ownership-and-consumer decision to existing planning,
  execution, and review.** This targets the observed operational gap with
  modest overhead and is the recommended direction.
- **Create a repository-wide concept inventory or documentation controller.**
  This may make relationships explicit but introduces persistent state,
  synchronization cost, and another authority surface without current
  evidence that it is necessary.
- **Use Fresh Reader as the architecture reviewer.** This confuses
  comprehension with repository ownership and duplicates an existing proposal
  whose evidence supports keeping architecture decisions in the governing
  context.

## Suggested phasing

1. During future Change Initiate planning, select the exact canonical owners,
   directly affected consumers, and focused test surfaces from the verified
   recent cases.
2. Implement the smallest coherent planning, execution, review, documentation-
   standard, and focused-test changes needed to alter future behavior.
3. Evaluate the correction through representative project and Kit scenarios.
   Evidence should show an explicit owner and consumer disposition, delivered
   deletion or justification of repetition, retained audience-specific duties,
   review challenge of the actual consumer text, and focused checks that reject
   reintroduction of a known copied payload. It should also show that an
   ordinary isolated edit remains lightweight and report any reduction in
   duplicate maintenance surfaces or default context without treating size
   alone as proof.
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

## Second bounded representative case

The completed
`make-documentation-and-protected-meaning-previews-human-readable` change
demonstrates why the operating model must require delivered-text proof. At
checkpoint `58ea275`, the change correctly named and linked canonical owners,
reported singular ownership, and passed focused, fast, integration,
validation, distribution, and Fresh Reader checks. Human Acceptance still
found copied shared method content in Change Initiate, Review Stage 2, and the
managed kernel.

The correction through `b05b074` retained only lifecycle-specific timing,
emphasis, application, consequence, and route; removed copied procedure;
improved the kernel through architectural deletion rather than compression;
made the guide's normative owner explicit; and paired positive owner/link/local
duty assertions with negative checks against the known copied payload. A
literal `thin` label ceased to count as proof. This bounded case reinforces the
earlier representative case but does not establish a universal failure rate.

The smallest systemic lesson is not to add another documentation principle.
Planning should disposition material consumers, execution should verify the
delivered non-owner text, proof should cover relationships and known
duplication failures proportionately, and Change Review should challenge the
claim against the text. A useful diagnostic is: what necessary
audience-specific action, safety, or comprehension would be lost if the shared
content were deleted and only the canonical reference plus justified local
duty remained?

## Recent evidence classification

### Prevent proof-system overbuild

- **Architecture and duplication:** accepted-spec preambles and complete deltas
  created duplicate visible owners. Human feedback also found change-specific
  implementation strategy presented as permanent Plan Review behavior.
- **Successful correction:** canonical standards separately own method
  selection/reset, inherited proof value, and finding classification. Skills
  keep only their local trigger and consequence.
- **Residual lesson:** structural proof should establish exact-once ownership
  and the consumer relationship, not reward a repeated phrase in every file.

### Close Plan Review obligation and terminal-evidence gaps

- **Architecture and authority:** an advisory report became a mandatory
  dependency even though lifecycle consumers owned the required judgment.
- **Duplication:** shared plan-section, recovery, and evidence-reuse procedure
  remained in more than one lifecycle consumer.
- **Comprehension:** after authority and ownership were repaired, owner feedback
  still required direct plain-language steps and removal of duplicated
  review/checkpoint detail.
- **Successful correction:** planning and testing standards own the complete
  shared rules; Change Initiate and Plan Review retain links and local failure
  consequences.

### Route Kit-owned improvements to canonical source

- **Architecture and duplication:** the shared standard was identified as
  canonical, yet the Capture skill repeated its routing procedure and the
  owner guide approached a second procedural owner.
- **Comprehension:** the route passed an initial Fresh Reader before the owner
  found dense sentences and unclear remote-gate wording. A later reader then
  found that “qualified GitHub route” was not executable without a concrete
  read-only lookup.
- **Successful correction:** the standard contains the complete procedure, the
  skill states invocation timing and local return behavior, and the guide gives
  the owner-facing journey and permission consequences.

### Pi compatibility

- **Positive structural evidence:** one canonical Fresh Reader profile is
  consumed by Codex and Pi; a duplicate executable projection was removed;
  upstream owns provider mechanics while Governance Kit owns its policy facade;
  and the package README states only local installation and boundary facts.
- **Limitation:** the empty labeled Fresh Reader result was an output-admission
  and evidence-integrity defect, not evidence that a reader misunderstood text.

## Exact structural decisions

A directly affected non-owner surface should use the smallest justified form:

- **Link:** the reader has enough local context to select the canonical
  procedure safely.
- **Audience summary:** a different audience needs orientation or consequences,
  with the canonical relationship explicit.
- **Local invariant:** one pre-action safety, permission, prerequisite, scope,
  timing, recovery, or stop fact must be visible before following the link.
- **Local action and consequence:** a lifecycle consumer needs to say what it
  does at its own gate and what happens on failure.
- **Removal:** the copied explanation contributes no distinct action,
  consequence, audience need, or safe entry context.

These are decision outcomes, not required labels or a new documentation
artifact.

The neighborhood sweep begins with the owner and changed consumers, then
follows only directly affected entry points, links, summaries, mirrors,
generated copies, and moved destinations. A focused contradiction can justify
one further expansion. File count, directory, or prose similarity alone does
not define the neighborhood.

Structural tests should positively establish the owner, link, and retained
local duty; behavior tests should prove the consumer still acts correctly; and
targeted negative checks may reject a distinctive copied payload already shown
to recur. Exact prose remains appropriate only when wording itself is the
contract. Neither repeated phrases nor a Fresh Reader pass proves ownership.

## Readiness and coordinated adoption

The two duplicate-owner incidents, two thin-consumer corrections, one owner-
guide boundary correction, and Pi positive controls are sufficient for a
bounded Change Initiate. A later plan need not rediscover whether the problem
exists, but it must still select exact affected canonical owners and consumers.

The usability packet may be adopted in the same change because the relevant
standard, lifecycle consumers, and tests overlap. The plan must retain two
independent results: correct documentation topology and practical human
comprehension. A link-correct thin consumer may still be opaque; clear prose
may still live in the wrong owner.
