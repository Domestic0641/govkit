# Documentation

Use this standard for durable documentation: project and Kit guidance,
agent-facing instructions, reference material, and governed lifecycle records.
The shared workflow rules own universal clear communication. This standard
decides what must be documented, defines the requirements for durable documents, and
explains how governed work plans, produces, and verifies them.

## Decide documentation responsibility

Ask one question before writing:

**What documentation is required, why, for whom, and where does it belong?**

Answer it proportionately. A small local correction may need only the current
document. A change to reusable knowledge may require a canonical owner,
consumer changes, navigation, and proof.

### Decide what knowledge needs durable documentation

Document knowledge when readers will need it after the current interaction to
use, maintain, verify, govern, or safely change the project. Typical durable
needs include behavior and interfaces, setup and operation, architecture and
rationale, permissions and safety boundaries, failure and recovery, lifecycle
decisions, and evidence needed to interpret claims honestly.

Do not preserve transient narration, repeated reasoning, information already
owned elsewhere, or detail with no continuing reader need. A change in code or
configuration does not automatically require prose, and a documentation-only
change does not automatically require a governed product change.

### Identify the audience and purpose

Name who must use the information and what they must understand, decide, or do.
Distinguish maintainers, operators, users, decision owners, and agents when
their tasks differ. Documentation for several audiences may share a canonical
explanation, but each entry point must provide enough local orientation and
pre-action information for its reader.

### Choose the documentation owner and location

Classify the target before choosing a path:

- Project documentation explains the project's own behavior and belongs to the
  project.
- Kit documentation explains reusable Governance Kit behavior and belongs in
  the Kit source, not an installed copy maintained by a consumer project.
- Governed lifecycle records preserve decisions, plans, findings, evidence,
  acceptance, and handoffs in their owning roadmap, improvement, or OpenSpec
  location.

Use the [documentation map](documentation-map.md) for default locations and
entry points. A project-specific map is needed only when the defaults do not
resolve important local placement or publication rules.

Choose one canonical owner for every reusable explanation. The owner contains
the complete rule or knowledge. A consumer keeps only what its audience and
task require and links to the owner when useful.

### Decide how affected consumers must change

When reusable knowledge changes materially, identify its directly affected
consumers and choose one treatment for each:

- canonical reference only;
- local action and consequence;
- a necessary pre-action safety, permission, prerequisite, scope, timing,
  recovery, or stop condition;
- audience-specific orientation or summary;
- a deliberately synchronized or self-contained copy with an observable reason
  and maintenance mechanism;
- removal of unnecessary copied content; or
- `NONE` with a reason when the consumer remains accurate.

Closely related consumers may be grouped only when their treatment is genuinely
identical. Do not inventory unrelated documents. A correct link does not
justify repeating most of the complete rule, and avoiding duplication does not
justify hiding information a reader needs before following the link.

## Documentation requirements

Apply every requirement relevant to the selected documentation. Do not insert
another lens, score, checklist, or taxonomy between the document and these
requirements. A scoped assessment may focus on named concerns, but it must
still report a material factual, safety, or permission defect outside scope.

### Keep documentation complete, accurate, and current

Documentation must state the information its intended reader needs for the
promised purpose, agree with the current behavior and canonical sources, and
remain current with the change that affects it. Preserve important conditions,
distinctions, responsibilities, consequences, permissions, uncertainty,
safety rules, authority boundaries, and stops.

Verify factual claims against their authoritative source. When a governed
record supplies a time-bound fact, preserve its scope and limitation rather
than turning it into an enduring universal claim. Remove stale instructions and
links when their replacement is established.

### Make documentation effective for its reader

Apply the [clear communication rule](workflow-rules.md#clear-communication)
to durable writing. For documentation specifically:

- organize the explanation around the reader's purpose and likely path;
- define necessary specialist terms where the reader first needs them;
- use examples when an abstraction could hide an important action, decision,
  boundary, failure, or consequence;
- distinguish required action from explanation and optional detail;
- put prerequisites and stop conditions before the action they constrain; and
- preserve technical precision when simpler wording would lose necessary
  meaning.

Governance owns ordinary language, unnecessary abstraction and terminology,
practical-result-first communication, and the simpler-faithful rewrite test.
Do not restate a second version of that universal method here.

### Organize documentation and relationships

Use progressive disclosure: orient the reader first, keep the main path
visible, and defer focused detail without hiding required action or constraints.
Split or combine documents by audience, task, responsibility, independently
useful detail, and cohesion—not by a universal size limit.

Make related documents work as one system. Inspect the smallest complete set
that includes the canonical explanation, affected human and agent entry points,
guides and references, useful inbound and outbound links, and intentional
summaries or synchronized copies. Link text must state what the destination
provides, and the destination must provide it. Preserve useful repository-local
links when documents move or ownership changes.

### Keep reusable knowledge with one owner

One document owns each reusable rule or explanation completely. Consumers
state when they invoke it and the local action, consequence, timing, evidence
location, or stop they uniquely own. Retain local pre-action information when
the reader cannot act safely or understand the route without it.

During review, ask whether deleting copied shared content and keeping only the
canonical reference plus justified local material would lose any necessary
action, constraint, navigation, or understanding. If not, the repetition is a
documentation-architecture defect.

### Write procedures so they can be followed

A procedure for a human or agent must make its executable path clear. Identify
the actor, ordered actions and decisions, applicable criteria, expected
outcomes, next route, and stops. Keep each decision with the information needed
to make it. Do not make a reader reconstruct sequence or consequences from
scattered prose.

An agent or other stateful procedure must additionally identify what source
authoritatively supplies decision-bearing state, source precedence, when state
must be reconstructed or requalified, and what happens when state is missing,
conflicting, or stale. Do not impose this state machinery on an ordinary human
procedure that does not depend on it.

### Write agent instructions around decisions

For a new CLI instruction or a wrapper migrating into the CLI, use one title
and the main sections Procedure, decision-relevant Facts and Rules. Omit Facts
when no visible fact supports a decision. Put post-confirmation continuation
in a separate After confirmation section when applicable. The small
[agent instruction authoring aid](../templates/agent-instruction.md) supplies
the skeleton; it is not a runtime template or another policy owner.

Use numbered steps for actions and decisions. State each necessary result,
condition, stop, submission, recovery, and handoff at the step that needs it;
refer briefly to relevant facts and canonical rules. Add subsections only when
they help the reader. Static skills identify required inputs and authoritative
sources; generated instructions supply observed values and their limitations.
Show shared facts and applicable rules once, preserve uncertainty, and keep
technical diagnostics accessible outside ordinary instruction reading. Do not
create competing procedure prose or order in YAML or renderer code. Existing
wrappers adopt this structure when they migrate; this rule requires no general
wrapper rewrite.
## Draft procedural and technical documents from the execution path

For a new or materially revised procedural or technical document:

1. Establish the reader, starting condition, intended outcome, authority boundaries, and canonical sources.
2. Derive the smallest complete execution path before drafting prose.
3. Organize around that execution path rather than historical source order.
4. Separate orientation from execution.
5. Use headings for phases or actors, numbered steps for ordered actions, bullets for criteria or boundaries, and prose for rationale or invariants.
6. Keep reusable knowledge with one canonical owner and reference it precisely from consumers.
7. Define shared requirements once when several routes use them.
8. Keep prerequisites, evidence, authority, stops, and failure consequences with the step they constrain.
9. Separate actor and lifecycle responsibilities.
10. When composing only part of another procedure, identify exact start, stop, and remaining owner boundary.
11. For significant structural problems, rewrite a coherent document or section rather than applying isolated sentence patches.
12. Use concrete procedural language.
13. Remove explanatory duplication.
14. Test the finished procedure from the intended reader's starting point.

The target is the smallest complete document that does not require the reader to reconstruct sequence, ownership, or consequences.

## Preserve substantial drafts through delivery

When planning, review, or advisory work produces an accepted substantial document draft, treat it as decision-bearing realization. Preserve it locally in a canonical planning or review record or existing appropriate support. Record its exact locator in the Documentation Plan and state whether it is a complete replacement, section replacement, or supporting draft. If it exists only in chat or an external return when tasks are finalized, preserve the required draft locally before declaring the plan complete.

Every implementing task must identify the target document, draft locator, governing portion, protected content and boundaries, permitted mechanical or editorial adaptation, conditions requiring a return to planning or review, and delivery proof. Compare the delivered document with the draft and record material divergences. After delivery, the canonical document owns the result.

## Plan, produce, and rewrite documentation

Governed work turns the responsibility decision into delivery and proof. The
producing workflow owns implementation timing and evidence location; this
standard owns the shared documentation method.

### Record the Documentation Plan

Before a governed change is Apply-ready, record a `## Documentation Plan` in
the schema's design artifact or another existing planning artifact when no
design exists. For each affected scope element, record the audience and need,
canonical owner and location, consumer treatment, required action or reasoned
`NONE`, and proof.

For a material documentation result, make the intended result and relationship
shape clear enough for Plan Review to assess before delivery. Identify where
the complete explanation will live, what directly affected consumers retain,
and whether material content is added, moved, split, combined, removed,
summarized, linked, or intentionally synchronized. Include important entry-
point or navigation effects, followability after the proposed organization,
meaningful progressive-disclosure or audience-separation decisions, and proof
of the resulting structure when applicable. A trivial entry needs no extra
field when the existing plan fields already make those facts unambiguous. Do
not prewrite the documentation or turn the plan into a repository inventory.

Every non-`NONE` documentation action and its proof must become delivery work
in the ordinary task ledger. Do not add a generic “perform writing process”
task to every change. A small local edit with no reusable-content relationship
remains lightweight.

Plan Review checks that the plan covers the correct owner, all directly
affected consumers, justified treatments, and every resulting task. Planning's
[owner-readable planning contract](planning-and-exploration.md#make-planning-artifacts-understandable-to-their-owner)
governs the special meaning a decision owner must understand about the plan.

### Inspect the related-document set

Before writing, inspect the smallest complete related-document set selected by
the responsibility decision. Confirm current facts, ownership, placement,
entry points, references, affected consumers, and any synchronized-copy
mechanism. Expand only when concrete evidence shows a broader relationship or
risk; record useful but unrelated findings through their normal route.

### Produce and rewrite the documentation

Write or revise the canonical owner first, then affected consumers and
navigation. Apply all relevant [Documentation requirements](#documentation-requirements)
and Governance's clear communication rule before presenting a new or materially
revised document as ready for use, decision, review, handoff, or acceptance.

For every new or materially revised document covered by this contract, the
producing workflow must identify the material writing targets and invoke
Governance's [same-context rewrite](../../.agents/skills/osgk-same-context-rewrite/SKILL.md)
over the actual authorized text before presenting it as ready. The operation
must make a genuine rewrite attempt, compare the candidate with its source,
return the clearer faithful text, and reconcile every target as simplified,
substantially retained with a reason, or unresolved. It is proportional to the
targets, but a small or already-clear passage still receives an attempt and
source comparison; it is never reported as a pass or exempted because of its
size. Clear owner-approved wording remains when an attempt produces no clearer
faithful alternative. Required structured metadata, commands, identifiers,
quoted evidence, and immutable historical records remain unchanged.

The producer remains responsible for the actual result: correct observable
factual, structural, navigation, ownership, and comprehension defects, and
verification that reusable knowledge remains with one complete owner. Later
owner feedback, lifecycle review, and automated checks cannot replace the
producer's rewrite. The rewrite does not by itself authorize a write or
establish review success, stability, acceptance, or completion.

The operation returns rewritten content and reconciliation separately. Apply
the rewritten content to the authorized document. Preserve reconciliation in
the owning workflow's evidence only when required; do not insert operation
metadata or reconciliation into the document unless the operation itself is
the document's subject.

Meaning-preserving wording and organization corrections may follow the owning
workflow's authority. A possible change to protected meaning, behavior,
permission, architecture, safety, or another governed boundary must use the
existing confirmation or correction route.

### Verify and disposition the final result

The governing agent evaluates owner feedback, lifecycle findings, and other
observations against the actual passages, applicable requirements, project
facts, and owner scope. A material finding identifies an observable failure or
violated requirement. Reject or route recommendations that would change
governed meaning; feedback and evidence grant no mutation authority.

After correction, re-read the delivered relationships and run focused factual,
structural, link, generation, and behavior checks selected for the documented
claims. Record actual commands, observations, results, and limitations in the
owning workflow's evidence location. Later owner evidence that the same passage
was materially difficult to understand invalidates that passage's earlier
usability claim and re-enters the owning assessment or correction route. This
counterevidence indicates a practical comprehension failure, not a style
preference; feedback alone still grants no edit authority, and unaffected
evidence remains valid when its basis has not changed.
