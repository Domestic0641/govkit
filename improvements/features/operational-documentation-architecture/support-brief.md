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

## Representative improvement-proposal consolidation

The improvement-proposal documents provide a bounded case for applying the
candidate operating model. Their intended ownership split is:

| Knowledge | Complete owner | Consumer treatment |
| --- | --- | --- |
| Accepted improvement behavior | `improvement-reporting` specification | Standards and skills implement it; owner documentation does not restate it as procedure. |
| Shared packet and lifecycle procedure | A focused improvement-proposal standard | Capture, Roadmap Develop, Change Initiate, and the documentation map link the exact relevant anchors. |
| Owner journey and decisions | Owner-facing improvement-proposal guide | README and documentation index route people here. |
| Proposal content shape | Proposal, evidence, and support-brief templates | Guide and Capture link rather than reproduce their full contents. |
| Investigation, review, capture, fidelity, and optional Kit submission | Improvement Capture | The shared standard supplies common packet rules; Capture keeps only its action-specific sequence. |
| Portfolio comparison and strategic adoption | Roadmap Develop | Retains only roadmap-specific selection, decision, locator, and strategy effects. |
| Evidence reuse and standalone change adoption | Change Initiate | Retains only planning-specific relevance, revalidation, locator, and plan effects. |
| Confirmation, review, minimum sufficiency, documentation, and checkpoints | Existing shared standards | The improvement standard and skills link them instead of creating improvement-specific copies. |

The shared standard should be organized for agent use in this order:

1. purpose and advisory authority boundary;
2. classification and likely ownership;
3. packet identity, topology, content, and privacy;
4. relevance, duplicates, and relationship inspection;
5. active, enhanced, deferred, adopted, and terminal states;
6. the complete disposition transition and failure recovery;
7. workflow-specific consumer responsibilities; and
8. validation, evidence, and links to shared Operations and documentation
   rules.

The owner guide should instead use progressive disclosure:

1. when and why to request Improvement Capture;
2. the conversational investigation and recommendation;
3. what the packet contains and where it lives;
4. the exact owner approval and authority boundary;
5. what happens after capture, including enhancement and deferral; and
6. adoption, rejection, resolution, duplication, supersession, and archival,
   followed by templates and the deeper agent reference.

Safety, permission, prerequisite, scope, or stop information required before a
consumer can act remains as a short local invariant. Internal filesystem order,
fidelity recovery, checkpoint mechanics, and the full disposition procedure do
not belong in the owner journey merely because owners need to know the outcome.

## Candidate acceptance plan

The future OpenSpec plan should turn these into stable evidence and acceptance
labels. Exact commands and fixtures remain planning decisions.

### Automated Evidence 1: Canonical ownership and thin consumers

Inspect the standard, guide, templates, documentation map, and three consuming
skills. Structural checks should establish that:

- one shared standard contains the complete classification, topology, state,
  relevance, adoption, disposition, cleanup, and improvement-specific
  validation rules;
- each consumer links the exact anchor it uses and retains its unique local
  responsibility and any prerequisite needed before following that link;
- the owner guide links the standard for deeper agent detail but does not carry
  complete mutation, recovery, or checkpoint procedure; and
- no second document presents itself as the complete owner of the same rule.

The expected result is one canonical owner per shared concept with no broken
links, no missing local safety invariant, and a demonstrable reduction in
duplicated normative procedure. Tests should protect relationships and
behavior rather than freeze incidental English prose or impose a line-count
quota.

### Automated Evidence 2: Improvement Capture behavior

Use controlled representative packets or agent walkthroughs to verify that the
refactored Capture route still:

- classifies feature, bug, documentation, and usability observations by
  intended result;
- resolves project, Governance Kit, or unresolved ownership without forcing a
  destination;
- detects cross-class slug collisions and recommends enhancement for a
  duplicate or reinforcing observation;
- inspects only relevant proposals and credible roadmap relationships;
- sanitizes sensitive evidence and states reproducibility limitations;
- performs proportional context-integrated review without dispatching an
  isolated reviewer;
- requests exact capture approval before writing and grants no later lifecycle
  authority;
- writes the agreed packet and optional support only, verifies fidelity, and
  stops later effects on mismatch; and
- preserves the separately authorized Kit draft-PR gate.

Every scenario should assert the observable outcome and prohibited effects,
not merely that a skill contains a phrase.

### Automated Evidence 3: Roadmap and change adoption behavior

Exercise the two consumers that adopt proposals:

- Roadmap Develop compares only the named or criterion-bounded relevant set,
  proposes rather than infers adoption, archives an adopted intact packet with
  its roadmap locator, and leaves deferred or unrelated packets active.
- Change Initiate revalidates advisory evidence, treats the change plan as
  canonical detailed meaning, archives an authorized standalone adoption with
  its change locator, and does not treat the packet as an approved plan.

For both routes, verify cross-class and archive-destination collision stops,
complete disposition records, directly affected links, removal and absence of
the exact active source directory, safe failure on nonempty or undeletable
residual state, and no false success or checkpoint.

### Automated Evidence 4: Contract and repository integrity

- Run strict OpenSpec validation and directly compare any delta with every
  affected accepted requirement and scenario.
- Run focused improvement-organization, distribution-boundary, documentation-
  link, and Markdown-structure checks.
- Verify the new standard is included in the distributable payload and linked
  from the documentation map, owner guide, and relevant indexes.
- Confirm templates and existing active and archived packet topology remain
  compatible unless the approved plan explicitly changes them.
- Run `git diff --check` and the proportionate broader suite selected from the
  actual affected consumers.

### Documentation Evidence 1: Three-lens architecture review

Review the stable documentation neighborhood through completeness and
correctness, writing quality and audience effectiveness, and organization and
document relationships. The expected result is:

- the shared standard is complete enough for an agent to execute the common
  contract;
- the owner guide is understandable without exposing unnecessary internal
  machinery;
- each skill can reconstruct its route from local context plus the linked
  standard; and
- terminology, links, templates, specs, and consumer responsibilities remain
  coherent without conflicting owners.

Because these are route- and permission-heavy agent instructions, apply the
documentation standard's conditional Fresh Reader decision after the packet is
stable. Give the reader representative compatible and incompatible Capture,
Roadmap adoption, Change adoption, deferral, collision, and failed-disposition
requests. Require it to identify the owner, prerequisite, permitted effect,
route, and stop. Treat the reader as comprehension evidence, not architectural
authority.

### Human Acceptance 1: Owner journey remains usable

From the owner-facing guide alone, an owner should be able to explain:

1. when to request an improvement proposal;
2. what the agent will investigate and recommend;
3. what files may be captured and where;
4. what exact approval is requested;
5. what capture does not authorize;
6. how enhancement and deferral differ from disposition; and
7. how later roadmap adoption, change adoption, rejection, resolution,
   duplication, supersession, and archival affect the packet.

Acceptance passes only when the journey is easy to find and answer without
reading agent skills or the complete shared standard. Links to templates and
deeper procedural reference must still work.

### Human Acceptance 2: Maintainer confidence in the refactor

After reviewing the structural, scenario, and Fresh Reader evidence, the owner
confirms that shared rules have one clear owner, the three skills retain their
distinct responsibilities, no safety-critical local invariant was removed,
the owner guide serves its human audience, and the Improvement Capture workflow
still produces and preserves a correct advisory packet without accidental
lifecycle authority.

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
