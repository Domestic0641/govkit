## Context

See [proposal.md](proposal.md) for the approved outcome. The current Kit has
three related but distinct owners:

- Governance owns universal agent communication.
- The documentation standard owns durable writing and reader effectiveness.
- The planning standard owns complete confirmation content; the review
  standard owns Stage 2 assessment, local application, and routing.

The current planning-artifact change adds a focused owner-comprehension rule,
but it deliberately excludes general documentation. The existing Change
Initiate skill applies documentation editing after a plan is written; it does
not explicitly govern the earlier conversational preview that obtains planning
authority. The owner now requires a prospective universal documentation rule
and an explicit response rule at that earlier boundary.

The owner's thread `01a032b8-d30b-7ff3-874a-eab387ff6dd1` supplies direct
failure evidence. A guide was rewritten, passed focused tests, and passed a
Fresh Reader check, but the owner repeated the plain-language request and later
reported that the changed standards were still hard to follow. Only a second,
broader rewrite of all seven changed writing surfaces resolved the acceptance
problem. This observation supports a producer-side check across the complete
changed reader surface; it does not establish a general failure rate or serve
as a controlled experimental baseline.

The repository distributes `.openspec-kit/` and `.agents/skills/osgk-*/`
directly. The root managed `AGENTS.md` block must remain byte-identical to
`.openspec-kit/templates/agents-block.md`. Generated `openspec-*` skills are
upstream integration and remain outside this change.

Here, **protected meaning** is settled consequential decisions and boundaries
that require confirmation before change. A **canonical owner** contains the
complete shared rule. A **thin consumer** contains only its local trigger,
action, and route and links to that owner.

## Goals / Non-Goals

**Goals:**

- Give all newly created or materially revised durable documentation one
  proportional comprehension contract.
- Apply the existing in-context writing evaluation before the producer first
  presents a covered document as ready for use, decision, review, handoff, or
  acceptance.
- Make agent-facing instructions understandable to a human maintainer as well
  as executable by an agent.
- Make protected-meaning recommendations understandable before an owner is
  asked to confirm them.
- Add an explicit Change Initiate response duty and verify the existing thin
  links in the other directly affected consumers.
- Prove canonical ownership, the distinct producer and Fresh Reader roles,
  distribution, representative classifications, bounded production behavior,
  and the limits of that evidence.

**Non-Goals:**

- Auditing or rewriting the existing documentation corpus.
- A new writing skill, review phase, template, controlled vocabulary,
  readability score, banned-word list, or automatic rewrite mechanism.
- Mandatory Fresh Reader dispatch or a claim that fixtures establish human
  comprehension.
- Changing generated OpenSpec integration, accepted specifications directly,
  or unrelated Kit guidance.

## Decisions

### 1. Extend the existing owners instead of creating another writing system

Governance's `Clear communication` section will own the universal rule for
consequential agent responses. The documentation standard will own the durable
document contract. Planning will own the complete protected-meaning method;
Review will apply it using Stage 2's assessment and route without restating its
generic payload.

The managed agents block will contain only the always-loaded trigger and links.
Lifecycle skills will contain only their local timing, emphasis, and route.

The roles remain separate:

- the universal rule says when understandable communication is required;
- the documentation standard retains the complete writing method and the
  producing workflow's in-context evaluation;
- planning retains the complete protected-meaning presentation method while
  Review retains only its Stage 2 application and route; and
- Fresh Reader remains a conditional, context-isolated check after the
  producer has done its own work. It neither authors the document nor replaces
  the producer check.

The new prospective requirement owns only which documents are covered. The
accepted `Effective documentation system` requirement already owns the writing
method, same-context editorial pass, and Fresh Reader sequence, so this change
will modify that complete requirement to add first-presentation timing instead
of defining the method again in the new requirement.

**Alternative considered:** Put one complete method in Change Initiate or add a
new writing skill. That would miss other documentation and presenters, create
another workflow surface, and duplicate existing canonical owners.

### 2. Define prospective scope by the changed reader surface

The universal documentation contract applies when work creates a durable
document, materially revises its meaning, organization, or guidance, or finds
a directly related comprehension defect needed for the approved result. It
does not turn every change into an audit of unrelated existing documents.

For a covered document, the producer applies the existing in-context writing
evaluation before first presenting the document as ready. A later review,
owner correction, or Fresh Reader can expose a miss, but none is the planned
first enforcement point.

Directly affected existing standards, guides, managed instructions, and skills
will be edited to adopt the contract. Other existing content remains unchanged
unless normal implementation inspection proves a directly related
contradiction.

**Alternative considered:** Run a repository-wide rewrite during adoption.
That would combine a durable rule with an independently deferrable remediation
program, greatly expand proof and review, and contradict the owner's selected
prospective boundary.

### 3. Separate understandable meaning from administrative completeness

A protected-meaning preview will first explain the practical recommendation.
When meaning changes, it will use concrete before-and-after terms, then state
stable boundaries, affected surfaces and consequences, material uncertainty,
the exact owner decision, and the proposed route. The existing authorization
summary, state declaration, and footer remain required controls, but none may
stand in for that explanation.

For example:

> **Opaque:** “Approve the plan-correction route for the dispositioned semantic
> delta and retained authority boundary.”
>
> **Understandable:** “Approve expanding the rule from plans to all new or
> materially revised documentation. Existing documents will not be audited.
> Change Update will revise the plan, Plan Review will check it again, and no
> implementation starts from this approval.”

**Alternative considered:** Require only the existing field-complete
authorization summary. The owner's reported failure is precisely that complete
internal fields can still hide the practical decision.

### 4. Add only the demonstrated missing consumer duty

Implementation will update Change Initiate for its first-plan preview because
that preview occurs before its later planning-artifact editorial hook. Roadmap
Develop, Plan Review, Change Review, Change Update, Manage Documentation, and
Change Execute already link the applicable protected-planning or documentation
owner, so their planned action is `NONE`.

Execution will verify those six links against the completed predecessors. If a
distinct local gap is then proved, it must return through Change Update before
editing that skill. Complete methods remain in shared standards.

**Alternative considered:** Rely only on transitive links. That preserved
canonicality in the planning-only change but did not make the pre-write Change
Initiate response duty explicit, which the owner rejected.

### 5. Combine structural ownership proof with a bounded production evaluation

Focused fixtures will include an opaque and understandable general document,
agent instruction, and protected-meaning preview, plus a small clear case that
needs no expansion. Tests will protect rule ownership, prospective scope, thin
consumer links, distribution, and prohibited mechanisms. They will explicitly
state that they do not execute arbitrary agent behavior or prove human
comprehension.

The ownership proof will map the universal trigger, documentation writing
method, producer evaluation, protected-meaning method, conditional Fresh
Reader, and every lifecycle consumer. It will verify that each complete method
has one owner, consumers retain only local duties and links, and the Fresh
Reader remains a later independent check rather than a second authoring method.

A fixed production evaluation will test the updated instructions within
declared conditions. One run will contain eight assignments: an
ordinary and a technically dense case for each of human guidance or
orientation, agent instructions, OpenSpec planning/review/evidence records,
and protected-meaning previews. Before building or dispatching it, execution
will freeze:

- each input, intended audience, required technical meaning, and decision the
  result can affect;
- objective checks for purpose, practical result or action, boundaries and
  consequences, defined necessary terms, and next action or decision;
- the extra protected-preview checks for changed and preserved meaning,
  uncertainty, exact owner decision, and route;
- the tools and scripts, assignments, validation, scoring, redaction, rule for
  which results may enter the final summary, stop, and finite recovery rules;
  and
- separate requested, selected, and independently observed runtime facts.

Known clear, opaque, and meaning-distorting examples will test the validator
and scoring program before real outputs are scored. Every assignment must
preserve its required meaning and pass every applicable comprehension check.
The apparatus will freeze the exact prompt and per-output producer provenance,
keep expected meaning independent of the response, and derive each result from
the response content. No self-asserted boolean may bypass a missing or distorted
meaning check. Known-answer tests must replace output text, not merely flip an
expected result field, and prove that unrelated text is rejected.
An aggregate cannot hide a failed case. A failure ends that run as unsuccessful,
remains in evidence, and permits a new run only after an exact plan-
allowed correction. The experiment scorer is fixed acceptance evidence for
these cases, not the documentation workflow's conditional Fresh Reader.

The first delivery's `documentation-readability-run-v1` is preserved as
inadmissible because its scorer allowed self-recorded fidelity to bypass
required meaning and it omitted exact prompts and per-output provenance. The
authorized successor `documentation-readability-run-v2` may change only those
apparatus defects. It must preserve all eight categories and assignments,
intended audiences, required meaning, comprehension criteria, privacy boundary,
runtime-truth boundary, summary rule, and bounded claim. It repeats every
pre-build and pre-score check before dispatch and does not rewrite the failed
predecessor.

The changed installed guidance and production outputs will still receive the
documentation standard's in-context evaluation and conditional Fresh Reader
decision where its normal trigger applies. Change Review will present the
ownership trace, complete evaluation result, representative outputs from every
category, and Human Acceptance 1 to the owner. The supported claim is only
consistent enforcement within the tested cases, not guaranteed readability of
every future first draft.

**Alternative considered:** Use exact prose snapshots or readability scores.
They would protect wording or surface statistics rather than comprehension.

### 6. Require completed predecessor checkpoints

The current `make-planning-artifacts-owner-readable` delivery is the behavioral
foundation and still awaits owner acceptance. The active
`strengthen-experiment-evidence-qualification` plan also edits Change Initiate,
Plan Review, Change Review, and shared standards. This plan may complete now,
but execution must wait until the first change is accepted or otherwise
resolved and the experiment change has completed or otherwise exposed a stable
base. For this plan, that means both changes have reviewed, explicitly
accepted, completed checkpoints. If either is abandoned, superseded, or
unresolved, execution must return through Change Update. Execution will re-read
both checkpoints and repeat affected-link, consumer, distribution, delta, and
focused-test checks; any material conflict also returns through Change Update.

### 7. Correct ownership by deleting duplicate method detail

Human Acceptance review found that the delivery named canonical owners
correctly but copied too much of their methods into consumers. The correction
keeps behavior unchanged while making location ownership observable:

- Change Initiate keeps the canonical link, pre-first-write timing, distinction
  from the later editorial pass, initiation-specific emphasis, and authority
  consequence; it drops the generic protected-meaning field list.
- Review Stage 2 keeps the canonical link, completed assessment, concrete local
  application, opaque-inventory failure boundary, and correction-and-review
  route; Planning alone states the generic payload.
- The managed kernel keeps the always-loaded documentation trigger, producer-
  before-first-presentation timing, and canonical link. It drops method detail
  and uses the saved space to replace compressed field chains and long trigger
  sentences with scannable prose while remaining below 450 words.
- Governance consolidates overlapping outcome-first and term-definition
  bullets without weakening practical-result-first or explanation-before-
  metadata behavior.
- The documentation standard's prospective section states coverage, timing,
  intended outcome, proportionality, and no-audit scope, then delegates the
  writing method and prohibitions to its existing canonical subsections.
- The owner guide begins by attributing the requirement to and linking the
  documentation standard; its explanatory summary and example remain.

Focused proof must test architecture rather than labels. Positive checks retain
canonical links, local timing, behavior, distribution, and kernel semantics.
Negative checks reject distinctive shared-method restatements in Change
Initiate, Review, the kernel, and the guide. A literal claim that a consumer is
“thin” is not evidence of thinness.

This correction changes no delta requirement: the current deltas already
require one canonical owner, thin consumers, a concise kernel, prospective
coverage, and the same protected-meaning behavior. It invalidates only the
affected ownership/readability evidence and Human Acceptance presentation.

## Documentation Plan

### Universal response rule and always-loaded trigger

- **Scope element:** Human-readable consequential agent responses and
  protected-meaning previews.
- **Audience and lasting need:** Owners must understand the practical decision
  before granting authority; every agent must see the trigger before selecting
  a lifecycle skill.
- **Document and action:** `UPDATE` `.openspec-kit/GOVERNANCE.md`,
  `.openspec-kit/templates/agents-block.md`, and only the managed block in root
  `AGENTS.md`.
- **References to update:** Keep the managed block linked to Governance and the
  documentation standard and byte-identical to its template.
- **Proof:** Focused contract and managed-copy tests, installation projection,
  and direct inspection of the explanation-versus-metadata boundary.

### Universal durable-document contract

- **Scope element:** Prospective comprehension for documentation and
  understandable agent-facing procedures.
- **Audience and lasting need:** People and agents reading new or materially
  revised project documentation, Kit guidance, instructions, plans, roadmaps,
  findings, or evidence need the practical meaning and next action.
- **Document and action:** `UPDATE`
  `.openspec-kit/standards/documentation.md`.
- **References to update:** Preserve the planning-specific rule as an
  application, strengthen the agent-facing procedure relationship, and keep
  writing evaluation with this canonical owner.
- **Proof:** Structural ownership checks and positive, negative, technical,
  and prospective-scope fixtures; the producer-before-first-presentation
  requirement; and bounded production results for covered document types.

### Protected-meaning presentation

- **Scope element:** Pre-write confirmation and Stage 2 correction previews.
- **Audience and lasting need:** Decision owners need to understand a proposed
  change to roadmap or plan meaning before confirming it.
- **Document and action:** `UPDATE`
  `.openspec-kit/standards/planning-and-exploration.md` and
  `.openspec-kit/standards/review-and-response.md`.
- **References to update:** Keep the planning standard as the confirmation
  owner, Review as the impact/disposition owner, and Governance as the
  universal response owner.
- **Proof:** Canonical-link tests and opaque-versus-understandable preview
  classification.

### Installed owner guidance

- **Scope element:** Plain explanation of the prospective document contract
  and protected-meaning preview behavior.
- **Audience and lasting need:** Kit owners need to know what they can expect
  from documentation and approval requests.
- **Document and action:** `UPDATE`
  `.openspec-kit/docs/documentation-management.md` and the smallest orientation
  link or summary in `.openspec-kit/README.md`.
- **References to update:** Add no second guide; retain current documentation
  and Governance links.
- **Proof:** In-context writing evaluation, link tests, and the conditional
  Fresh Reader decision, kept distinct from the producer check and production
  evaluation.

### Explicit Change Initiate consumer

- **Scope element:** The missing pre-write protected-meaning preview duty.
- **Audience and lasting need:** Governance Kit agents need to know when to
  apply the shared rules and which route follows.
- **Document and action:** `UPDATE`
  `.agents/skills/osgk-change-initiate/SKILL.md`.
- **References to update:** Keep each skill inside the direct
  `.agents/skills/osgk-*/` distribution boundary; change no generated
  `openspec-*` skill and create no second source mirror.
- **Proof:** Short-consumer and distribution-projection tests plus direct
  inspection that the complete method remains in shared standards.

### Existing lifecycle consumers

- **Scope element:** Existing protected-planning and documentation links.
- **Document and action:** `NONE` for Roadmap Develop, Plan Review, Change
  Review, Change Update, Manage Documentation, and Change Execute.
- **Proof:** Reverify each direct link after both predecessor checkpoints; use
  Change Update before any newly justified edit.

### Delivery evidence

- **Scope element:** Actual commands, fixture observations, changed paths,
  ownership trace, production-evaluation protocol and results, reader result,
  limitations, review, and acceptance.
- **Audience and lasting need:** Reviewers and the owner need an auditable
  account of what the delivery established and did not establish.
- **Document and action:** `ADD` change-local `evidence.md` during execution.
- **References to update:** Preserve Automated Evidence 1–4 and Human
  Acceptance 1 labels.
- **Proof:** Change Review inspection against the plan and actual results.

## Risks / Trade-offs

- **“All documentation” is interpreted as an immediate corpus rewrite** →
  State the prospective boundary in the requirement, standards, guide,
  fixtures, and evidence.
- **Every skill copies the complete rule** → Keep canonical owners explicit
  and test thin consumer links.
- **Responses become long administrative reports** → Require practical meaning
  first, proportional detail, and a small clear case.
- **Technical precision is removed in pursuit of simplicity** → Retain
  necessary defined technical language and test a technical positive case.
- **Structural tests are overstated as comprehension proof** → Label their
  limitation and retain bounded production, Fresh Reader, and Human Acceptance
  evidence.
- **A production matrix is mistaken for a universal guarantee** → Require
  every tested case to pass, preserve failures and runtime limits, and restrict
  the claim to the evaluated categories and conditions.
- **The new producer check duplicates Fresh Reader** → Map both roles and
  verify that the producer edits in context before first presentation while
  Fresh Reader remains a conditional later independent check.
- **Concurrent lifecycle edits invalidate links or duties** → Require both
  reviewed, explicitly accepted, completed checkpoints; repeat affected checks
  and route abandonment, supersession, unresolved status, or material conflict
  through Change Update and Plan Review.
- **The managed trigger violates its retained size contract** → Reduce the
  synchronized template and root block to no more than 450 words while tracing
  and testing every required intake, frame, authority, routing, declaration,
  stop, handoff, documentation-trigger, and footer behavior. Word count alone
  is not proof of semantic preservation.

## Migration Plan

1. Wait until both overlapping changes have reviewed, explicitly accepted,
   completed checkpoints; otherwise return through Change Update.
2. Re-read the accepted standards, skills, specifications, distribution
   contract, and tests; stop for Change Update on a material conflict.
3. Update the four canonical rule surfaces, reduce the synchronized managed
   trigger and root copy to no more than 450 words without semantic loss,
   update owner guidance and Change Initiate, and verify the other six existing
   consumer links.
4. Add focused fixtures and ownership tests, qualify and run the bounded
   production evaluation, then run focused and full validation.
5. Apply the contract to documentation created or materially revised after the
   change is installed. Do not audit or rewrite unaffected existing content.

Rollback is a normal revert of the standards, template and managed copy,
guidance, skills, fixtures, tests, and inventory update. No stored data,
external service, or consumer-project corpus migration is involved.
