# Deterministic Governance task-contract architecture — support brief

This noncanonical support brief preserves the architecture explored for
[Item 4 of the incremental deterministic Governance automation roadmap](deterministic-governance-action-packets-roadmap.md#4-define-and-synthetically-qualify-the-first-task-contract-candidate).
The roadmap remains the only canonical roadmap-layer source for the objective,
sequence, item boundaries, status, and next action. This brief supplies design
reasoning for future Change Initiate and Roadmap Develop work; it authorizes no
plan, implementation, lifecycle transition, task invocation, or external
effect.

## What problem this exploration addresses

The existing qualification layer has shown that mechanically complex tools can
assemble neutral, typed facts with provenance and fail-closed result classes.
The next question is how an agent task can consume those facts and canonical
rules without reconstructing mechanical context, copying policy, or narrowing
the semantic judgment that still belongs to an agent or owner.

The explored direction makes a repeatable task—not a generic fact report—the
unit of migration. It further reduces that task to deterministic preparation,
one bounded agent-work section, and deterministic completion. The task's
meaning remains inspectable as configuration while reusable machinery handles
assembly, validation, transformations, permitted actions, and receipts.

## Simplest task model

A task is a versioned, authority-bounded unit that:

- consumes typed inputs;
- evaluates deterministic entry gates over those inputs;
- describes one bounded agent procedure in readable prose;
- may contain one or more agent responses or read-only actions when they share
  one objective and authority envelope;
- requires one candidate typed output from that agent work;
- mechanically validates the candidate output;
- mechanically applies declared output transformations and authorized actions;
- returns one typed task result; and
- creates one receipt for the invocation.

The task has three substantive configuration blocks:

```text
Task
├── Entry
│   ├── Inputs
│   └── Gates
├── Procedure
└── Completion
    ├── Output validation
    ├── Transformations
    ├── Actions
    └── Result
```

Identity, version, objective, and state such as `candidate-shadow` orient those
blocks. The exact syntax and repository path remain decisions for the future
change plan.

## Keep task meaning separate from machinery

Task logic belongs in owner-readable, machine-validatable configuration.
Reusable machinery may load and validate that configuration, resolve inputs,
evaluate gates, render agent input, validate the response, apply completion
rules, and generate the task result and receipt.

The configuration should not become an embedded program whose meaning is
hidden in dispatch code. Conversely, the first candidate should not prebuild a
generic task engine. Item 4 may use the smallest repository-native machinery
needed to qualify `plan-review.preflight`. Common machinery remains eligible
for reconsideration only under the roadmap's demonstrated-reuse boundary.

## Use prose as the agent-work surface

Agent-skill-style prose is the preferred procedure form because it can explain
sequence, judgment, limitations, and stops in the order an agent needs them.
Typed inline references make the prose mechanically inspectable:

```markdown
Review [input:plan-state] against [input:governed-frame].

Use [rule:preflight-scope-classification] to determine
[output:coverage-classification].

Prepare [output:stage-1-handoff]. Preserve the obligations named by
[rule:stage-1-semantic-breadth].

If the supplied material cannot support a required judgment, return
[output:unresolved-judgments] rather than inventing a value.
```

The task procedure defines why and when this task uses each referenced object.
It should not repeat that relationship in a separate task-specific fact or rule
ledger.

Canonical owners remain separate:

- the fact definition owns a fact's meaning, supplier, provenance, result
  classes, and limitations;
- the shared Governance contract, standard, specification, or other proper
  source owns a shared rule's meaning;
- the output schema owns the permitted structure of an output value; and
- the task procedure owns the local use, judgment, and consequence.

Generated indexes may expose those relationships, but they are replaceable
views rather than policy stores or authority registries.

## Deterministic preparation comes before agent work

The governed agent normally supplies an invocation request. A preparation
command then resolves the task definition, validates the request, gathers the
mechanical inputs, evaluates entry gates, renders the exact agent-visible
packet, and opens the invocation receipt.

Conceptually:

```text
Governed agent supplies invocation request
                    ↓
Resolve task and typed inputs
                    ↓
Evaluate deterministic entry gates
             ┌──────┴──────┐
             │             │
          admitted       stopped
             │             │
Render agent packet     Typed gate result
```

An invocation request and an admitted invocation are different things. A raw
request does not prove its own authority or target. Preparation admits the
task only after its references and gates pass.

The first mechanical interface may be expressed conceptually as:

```text
task prepare <task-id> <invocation-request>
```

The exact command name is not settled by this brief.

## Treat authority as a special typed input

Inputs may include:

- a governed frame or qualified-frame result;
- an authority reference;
- neutral deterministic facts;
- outputs from prior tasks;
- caller-provided values;
- artifact or source references; and
- runtime or environment observations.

Authority is an input with different consequences from an ordinary fact. It
must identify its source, authorized objective, approved scope and effects,
lifecycle position, checkpoint or evidence boundary, retained gates, and
outstanding owner decisions as applicable.

Machinery may validate representation, provenance, identity, consistency, and
enumerated bounds. It cannot infer that informal owner language grants an
important effect, manufacture authority from repository state, waive a gate,
or decide that an expanded consequence is close enough to earlier approval.
Those judgments must already have been resolved through Governance and carried
truthfully in the supplied authority input.

## Make every task declare entry gates

Entry gates are deterministic predicates over prepared inputs. Authority is
one gate input, but target, checkpoint, prior-task status, fact result class,
schema agreement, structural completion, freshness, and other mechanical
conditions may also govern entry.

A gate definition needs:

- the inputs it consumes;
- its mechanical predicate;
- the passing condition;
- its failure class and diagnostic;
- whether failure returns `blocked`, `decision_required`, or another declared
  non-admitted result; and
- whether changed inputs may support a later invocation.

If any required gate fails, the agent never enters the procedure. Unknown or
conflicting authority cannot be converted into admission by the task.

## Bound the agent-work section

The procedure is the part not mechanically reducible to input assembly or
output consequences. It may include several agent responses, inspections, and
judgments when they all:

- serve the same objective;
- fit the same authority envelope;
- operate inside the same lifecycle owner and gate;
- contribute to one common output contract; and
- do not cross an independently retained owner or external-effect gate.

This is bounded agent work, not unrestricted action. The objective, admitted
inputs, referenced rules, approved scope, prohibited effects, stops, and output
contract still constrain it. State-changing or externally consequential work
should ordinarily wait for deterministic completion after the agent's
candidate output passes validation.

A new task boundary is appropriate when authority, lifecycle ownership,
objective, output contract, external-effect permission, or responsibility for
interpreting the result changes materially.

## Validate one candidate output

The agent procedure produces one candidate typed output even when the
procedure needed several responses. That response is not yet the task result
and triggers no downstream action by itself.

Mechanical validation can check:

- task, invocation, target, and version agreement;
- required fields, types, enumerations, and conditional variants;
- that referenced inputs were actually supplied;
- that required rule bindings were addressed;
- internal consistency;
- prohibited authority or lifecycle claims;
- blocker and decision-required truthfulness; and
- handoff structure.

Independent agent verification remains necessary where correctness depends on
semantic judgment rather than structure. For the first candidate, the fixed
mixed synthetic case must show that Preflight handles a known structural
condition while a fresh written-procedure Stage 1 agent still detects the
separate known semantic defect.

The correct claim is that the output is deterministically structured and
validated. The architecture must not claim that semantic judgments are
deterministic merely because their fields and allowed values are typed.

## Apply transformations and actions only after validation

After the candidate output passes validation, completion may perform either or
both of two mechanical consequences.

A **transformation** is a pure derivation, such as selecting fields for the
next task, adding task and source identities, normalizing order, deriving a
typed handoff, or rendering an owner-readable result. A transformation must
not invent semantic meaning absent from the validated output or a mechanical
rule.

An **action** is an effectful consequence, such as invoking a supported
capability. Actions must be deterministically selected from the validated
output, expressed as structured capabilities rather than generated shell
text, covered by admitted authority, protected by fresh preconditions, and
recorded in the receipt.

The second mechanical interface may be expressed conceptually as:

```text
task complete <invocation-id> <candidate-output>
```

Completion resolves the open invocation, confirms that relevant identities
remain current, validates the candidate output, applies transformations,
selects permitted actions, checks authority and preconditions, observes
results, produces the terminal task result, and closes the receipt.

The same validated result and completion-configuration version should select
the same transformation or action request. That does not guarantee the same
external result: state may drift, a dependency may fail, or a postcondition
may not hold. The receipt and result must distinguish valid agent work from a
failed or blocked completion effect.

For Item 4, fixed qualification may exercise real transformations and only an
inert or fixture-contained action. Genuine Plan Review dispatch remains Item
5 work and requires its own authority.

## Compose task outputs without treating them as authority

One task may accept a prior task's typed output as an input. Preparation should
verify the producer task and invocation, schema version, terminal status,
target and checkpoint relationship, validation result, freshness, and
supersession state.

A prior task result is evidence of what that task concluded. It is not an
authority token. The consuming task receives its own qualified authority and
entry admission.

Output contracts should define conditional terminal variants such as:

- `completed`, with every required normal output and permitted handoff;
- `blocked`, with the blocker and validated work completed before it;
- `decision_required`, with the exact unresolved decision and consequence;
- `invalid_response`, with validation failures; and
- `action_blocked` or `action_failed`, when agent output passed but mechanical
  completion did not accomplish the full task outcome.

No variant may fabricate outputs that were not completed and validated.

## Generate one receipt for every invocation

Every invocation, including a gate failure, incomplete run, invalid response,
blocked action, or successful result, should produce one compact privacy-safe
receipt. Preparation opens it and completion closes it.

The receipt should make the causal chain inspectable:

```text
Invocation request
      ↓
Resolved task, authority, and inputs
      ↓
Entry-gate results
      ↓
Rendered agent packet
      ↓
Candidate output reference
      ↓
Validation result
      ↓
Transformations and selected actions
      ↓
Observed completion results
      ↓
Terminal task result and handoff
```

Retain only the minimum evidence needed to reproduce and audit the task. A
receipt need not contain private reasoning or full transcripts. Multiple
agent responses or action attempts remain events under the same invocation;
they do not become unrelated task outputs. A materially changed authority
envelope or target requires a new invocation and receipt.

A receipt is evidence, not authority. It cannot independently establish
approval, lifecycle transition, Human Acceptance, or completion.

## Derive the fact, rule, task, and handoff graph

Typed references in entry gates, procedure prose, completion rules, and output
contracts should support replaceable derived views. An owner should be able to
inspect:

- for a task: inputs, gates, procedure references, outputs, transformations,
  actions, stops, and consumers;
- for a fact: canonical definition, suppliers, task consumers, and task steps;
- for a shared rule: canonical owner, task bindings, delivery modes, and
  broken anchors;
- across tasks: handoff compatibility, orphan facts, unused rules, competing
  owners, and suspicious policy duplication; and
- from receipts: which nodes and edges were actually exercised.

The graph is generated navigation and evidence. It is not a normative rule
database, lifecycle controller, or registry that grants authority.

## Governed-frame qualification is a foundational candidate

Ordinary task preparation cannot safely gather target-specific inputs until it
knows the target, lifecycle position, authority, scope, and checkpoint. This
creates a bootstrap question: who qualifies the governed frame that later
tasks receive?

A future `governance.qualify-frame` task could take the current owner message,
latest visible frame, relevant durable records, repository checkpoint, and
canonical Governance procedure. Its bounded agent work could classify the
message, identify the target, preserve or reconstruct frame fields, interpret
authority and scope, identify the lifecycle owner, and report retained gates
or outstanding decisions. Deterministic completion could require complete or
explicitly unknown fields, source references for consequential claims,
truthful conflicts, and no authority inferred solely from repository state.

The bootstrap authority for that task would be narrow and read-only: the owner
request and Governance permit frame qualification, but not mutation or an
external effect. The output would be a qualified frame candidate with an
evidence chain back to owner Direction, accepted artifacts, recorded
decisions, and canonical rules.

A task result may propose and evidence a next governed frame. It must not
manufacture owner authority or transition the lifecycle by itself. Governance
validates or adopts the transition under the current authorized sequence and
retained gates. When that sequence already authorizes an automatic handoff,
the adoption may be mechanical and require no repeated owner approval.

For example, Change Initiate normally hands a complete first plan to Plan
Review Preflight, not directly to Change Review. Its terminal result can supply
the checkpoint, frozen packet, and proposed next-frame fields. Governance
checks those facts and the automatic-handoff rule before the new frame becomes
the input to Plan Review.

## Preserve the reviewed first-candidate sequence

The current roadmap selects `plan-review.preflight` as the first task-contract
candidate. It also keeps Governance authoritative for the governed frame and
prevents task results from independently creating lifecycle authority.

This brief does not change that sequence. The recommended Item 4 boundary is:

- define the qualified-frame input and proposed-transition output interfaces;
- let the governed agent remain their current producer and adopter;
- prove deterministic entry, bounded agent procedure, deterministic
  completion, transformations, receipts, and derived graph views through the
  first Preflight candidate; and
- reconsider frame qualification as a later task after the first candidate
  supplies evidence about the architecture.

Making frame qualification the first implemented candidate would be a
strategic resequencing. It requires Roadmap Develop, including resolution of
bootstrap authority and the effect on the reviewed Preflight-first rationale.
It is not an Item 4 planning detail.

## Decisions, recommendations, and open questions

The exploration supports these directions for future planning:

- Use deterministic entry, bounded agent procedure, and deterministic
  completion as the simplest task architecture.
- Keep task meaning in owner-readable configuration and reusable mechanics in
  code.
- Use typed inline references in procedure prose instead of duplicating local
  relationships in task-specific fact or rule ledgers.
- Require explicit entry gates, including qualified authority and target
  evidence.
- Treat agent output as a candidate until mechanical validation passes.
- Apply output transformations and actions only after validation.
- Require one receipt for every invocation.
- Derive graph views rather than creating a second normative registry.
- Preserve `plan-review.preflight` as the first candidate unless Roadmap
  Develop explicitly resequences the objective.

The future change plan still needs to settle:

- exact task-definition syntax and paths;
- exact input, gate, candidate-output, result, and receipt schemas;
- how prose references are parsed and validated without becoming a new
  programming language;
- the smallest Item 4 transformations and fixture-contained action needed for
  useful proof;
- receipt storage, retention, and privacy boundaries;
- the qualified-frame representation supplied to the first candidate; and
- which graph projections are necessary for the first usable state rather
  than premature generic machinery.

Revisit the architecture if the prose/reference form duplicates meaning,
mechanical admission overclaims authority, output validation narrows semantic
judgment, receipts become disproportionate evidence apparatus, or the first
candidate requires a generic runtime before any reuse has been demonstrated.
