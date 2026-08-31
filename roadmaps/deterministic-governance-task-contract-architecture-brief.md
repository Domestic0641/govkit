# Deterministic Governance task-contract architecture — support brief

This noncanonical support brief preserves architecture reasoning for
[Item 4 of the incremental deterministic Governance automation roadmap](deterministic-governance-action-packets-roadmap.md#4-define-and-synthetically-qualify-the-first-task-contract-candidate).
The roadmap remains the only canonical roadmap-layer source for the objective,
sequence, item boundaries, status, and next action. This brief authorizes no
plan, implementation, lifecycle transition, task invocation, or external
effect.

## Start with the minimum viable task

The first candidate tests whether one explicit task can help an agent consume
selected deterministic facts without repeating mechanical reconstruction or
narrowing semantic review. It does not test a general workflow architecture.

The v0 task contract contains only:

1. identity;
2. objective;
3. inputs;
4. procedure; and
5. output schema.

The procedure remains ordinary owner-readable prose or Markdown. It states the
sequence, judgments, authority constraints, stops, and handoff obligations that
matter to the task. Those ideas do not need separate v0 schema concepts.

Apply this design rule:

> If removing a proposed field, schema concept, or subsystem would not prevent
> the first candidate from being understood, prepared, executed by an agent,
> mechanically validated, synthetically qualified, or handed off to Stage 1,
> leave it out of v0.

The first candidate therefore does not require first-class gates, judgment
ports, authority ports, stops, transformations, actions, receipts, dependency
graphs, task runtime state, or other future extensions. If a constraint matters
to Preflight, the written procedure and typed result can express it.

## Keep task meaning owner-readable

Task meaning belongs in the five-part contract. Candidate-specific code may
load the contract, gather declared inputs, render the packet, and validate the
candidate result. It must not hide task policy in dispatch code or grow into a
generic task engine.

The smallest v0 flow is:

```text
prepare
  -> validate the requested task and minimum caller-supplied invocation context
  -> gather the task's declared deterministic inputs
  -> render identity, objective, inputs, procedure, and output requirements

agent work
  -> follow the procedure
  -> inspect ordinary canonical references when required
  -> produce one typed candidate result

complete
  -> validate candidate-result identity and schema/integrity
  -> return the validated task result
```

Preparation and mechanical validation are deterministic. Agent conclusions
that depend on semantic judgment are not deterministic merely because their
fields are typed. For v0, a valid candidate result can essentially become the
validated task result. Completion needs no configurable transformation or
action.

Malformed output, identity mismatch, schema failure, or failed integrity checks
are execution or validation failures. They are not substantive Preflight
outcomes such as a blocker or owner decision.

## Use ordinary canonical references

Shared Governance policy stays with its current canonical owner. The v0
procedure uses ordinary prose and normal Markdown links or source anchors to
Governance, standards, accepted specifications, and procedures, as current
lifecycle skills do. The governed agent follows those links and loads the
canonical source when the procedure requires it. The initial packet need not be
completely self-contained.

Item 4 does not introduce:

- a separate bindings section;
- `[rule:...]` syntax or stable rule IDs;
- a rule repository, registry, or resolver;
- a canonical projection system;
- a rule packet or rule-loader runtime; or
- a mechanically assembled Reference Rules block.

The procedure owns only the local task use and consequence. It does not copy or
become the owner of a shared rule.

## Keep the governed frame with Governance

Governance already defines the governed frame conceptually. The governing
agent establishes it and keeps it visible or reconstructable from conversation
and durable records. Repository state is evidence, not lifecycle phase or
authority. No current lifecycle database, hidden typed state object, or
governed-frame repository stores the frame.

The existing `governance-qualify --frame-ref` input is a required non-empty
opaque caller-supplied string. The adapter echoes it in the request and uses it
as source identity for provenance. It does not dereference the value, verify a
frame behind it, or accept it as authority.

If Item 4 continues to pass a `frameRef` to existing qualification machinery,
it is provenance or correlation plumbing only. It is not evidence that a typed
qualified-frame artifact exists.

Item 4 must not create:

- a qualified-frame object or governed-frame repository;
- frame persistence or a frame qualification service;
- a lifecycle-state database; or
- machinery that independently derives current authority from repository
  state.

The Plan Review/Governance agent remains responsible for supplying the current
reliable target, authority, scope, checkpoint, retained gates, and other
minimum invocation context needed for the candidate.

## Keep Item 4 candidate-specific

Item 4 may introduce only the smallest repository-native loader, rendering,
and validation code actually required to qualify `plan-review.preflight`.
Existing internal agent dispatch may support qualification, but the item does
not design a generic task engine, task registry, orchestration framework,
workflow runtime, generalized action-capability layer, persistence system,
event model, telemetry system, or generic receipt framework.

Common machinery becomes eligible for extraction only after at least two
activated contracts demonstrate materially similar needs. Even then, extract
only the demonstrated common behavior; do not pre-model the Governance
lifecycle.

## Preserve semantic and authority boundaries

The candidate owns the complete bounded Preflight procedure it could
eventually replace, including agent judgments about coverage, rigor, Stage 1
mode, and contained-packet sufficiency. Deterministic facts support those
judgments but never replace them.

The typed result and Stage 1 handoff preserve Stage 1's independent obligations
for owner and roadmap alignment, outcome completeness, semantic coherence,
evidence applicability and sufficiency, cross-section contradictions,
architecture and design judgment, alternatives and minimum sufficiency,
documentation quality, archive applicability, and protected meaning.

The task result creates no authority and performs no lifecycle transition. It
does not own Stage 1, Stage 2, correction routing, acceptance, promotion, or
readiness. The written Preflight remains authoritative throughout Item 4's
candidate/shadow qualification.

## Qualify the minimum candidate

Item 4 retains the roadmap's proportional qualification strategy:

- static verification checks the five-part schema, declared inputs, canonical
  links, typed result, handoff, semantic and authority exclusions, and absence
  of duplicated policy or speculative machinery;
- a comprehension canary verifies that a fresh agent understands the task,
  each input's role, required source inspection, result classes, judgments,
  stops, output, and handoff;
- fixed synthetic execution covers ordinary state, a mechanical blocker or
  conflict, and a mixed structural/semantic case; and
- independent verification checks factual accuracy, false or missed blockers,
  schema integrity, canonical-rule use, authority behavior, prohibited claims,
  and preservation of Stage 1 breadth.

The mixed case remains the central safety proof: candidate Preflight handles a
known structural condition, then a fresh agent using the written Stage 1
procedure still detects a separate known semantic defect. No packet-free
control, blind comparison, repeated stochastic run, generic scorer, or genuine
Plan Review is part of Item 4.

## Preserve later possibilities without prebuilding them

Evidence from Item 4 or later task experience may justify separately governed
extensions such as:

- mechanically resolved canonical rule delivery;
- stable rule identities;
- richer deterministic entry gates;
- a typed governed-frame interface or `governance.qualify-frame` task;
- deterministic transformations;
- authorized actions;
- richer invocation receipts;
- derived task, fact, and rule graphs; or
- common task runtime extraction.

These are explicit later architecture candidates, not hidden Item 4
requirements. A later proposal must identify the observed burden, show why the
five-part contract and candidate-specific mechanics are insufficient, preserve
canonical ownership and authority boundaries, and satisfy the roadmap's
demonstrated-reuse rule.

## Preserve the reviewed sequence

The first candidate remains `plan-review.preflight`. Item 4 defines and
synthetically qualifies it; Item 5, only after Item 4 passes and receives
separate authority, shadows it during one genuine Plan Review and obtains owner
disposition. Making frame qualification or common runtime machinery the first
implemented candidate would be a strategic resequencing and requires Roadmap
Develop.

The exact task-definition syntax, repository path, minimum invocation fields,
candidate-result schema, and smallest candidate-specific loader/rendering/
validation implementation remain Change Initiate planning decisions. They may
narrow within this minimum architecture. They may not introduce one of the
deferred subsystems without showing it is strictly necessary for the first
candidate or returning the architecture question to Roadmap Develop.
