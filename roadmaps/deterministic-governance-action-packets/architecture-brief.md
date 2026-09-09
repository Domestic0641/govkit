# Plan Review CLI experiment — architecture support brief

This noncanonical brief supports the [roadmap](roadmap.md). The roadmap owns the objective, sequence, boundaries, status, and next action. This brief grants no planning, implementation, lifecycle, or external-effect authority.

When later work needs the detailed rationale, alternatives, examples, or
deferred architecture reasoning behind this synthesis, consult the
[preserved original external advisory source](references/2026-09-06-cli-experiment-preparation-external-advisory.md).
Ordinary readers do not need to load it by default, and it supplies no hidden
roadmap requirement or authority.

The later [portfolio advisory](references/2026-09-08-cli-optimization-portfolio-external-advisory.md)
preserves the evidence, alternatives, all eleven improvement dispositions,
residual defects, and limitations behind the bounded first-plan correction.
It is also noncanonical and need not be loaded for ordinary roadmap use.

## Why the first boundary changed

The earlier roadmap selected `plan-review.preflight` as a shadow task-contract candidate. The proposed five-part contract—identity, objective, inputs, owner-readable procedure, and output schema—was intentionally small and kept shared policy with its canonical owners.

That work exposed a more important problem. Structurally valid translated inputs did not necessarily carry the semantic facts the translated procedure claimed they supplied. Qualification therefore risked becoming a comparison between a new description and the already-working written Preflight. The generic fact-delivery experiment also showed that a structurally useful packet could narrow attention and miss a separate semantic coherence issue.

The parked work remains evidence about this boundary. It does not show that task contracts are inherently invalid or that no workflow should ever be decomposed.

## Smaller first hypothesis

The first CLI experiment asks a narrower question:

> Can small CLI machinery help an agent enter the existing Plan Review correctly, retain its exact result, and let later work use that result without relying on conversational memory?

The experiment keeps the canonical Plan Review procedure unchanged. The CLI references or delivers that procedure and supplies relevant current context; it does not restate Plan Review as another contract.

The minimum flow is:

```text
start
  -> bind the task, target, checkpoint, predecessor, and current limits
  -> provide the existing canonical instructions and relevant verified facts

agent review
  -> follow the complete written Plan Review
  -> inspect any additional repository evidence the procedure requires
  -> return the review result

complete
  -> preserve the exact result
  -> reject malformed, wrong-target, stale, or mismatched completion
  -> associate the result with the target and existing review record
```

Preparation and integrity checks may be deterministic. Semantic review conclusions remain agent judgments even when stored in machine-readable fields.

## Keep authority outside the result

The CLI must not infer current authority from repository state. A later Change Execute entry may distinguish:

```text
applicable completed Plan Review
+ current qualified owner execution authority
= candidate may enter the normal Change Execute gate
```

The review result alone never grants execution. Repository evidence remains evidence, not phase or authority.

## Keep result transport exact and small

When later independent work must rely on a result after ordinary context can no longer carry it safely, preserve the exact result with the smallest repository-local or invocation-local mechanism. A small review record or receipt is enough for the first experiment.

Do not ask an LLM to summarize its earlier answer as the transport mechanism. Do not require a receipt for every internal task or commit, and do not design a universal receipt system.

## Test only new responsibilities

Reuse accepted evidence for unchanged Plan Review semantics. The wrapper needs focused proof of its own responsibilities: target and task binding, exact result identity, malformed and wrong-target rejection, stale predecessor rejection, repeat completion, and current-authority separation.

One mixed case should give the agent valid mechanical facts while leaving a separate important semantic issue outside them. The agent must still perform the complete written review and find that issue. If the mechanics are safe enough, one genuine authorized installed-consumer Plan Review supplies the useful real-work observation.

Packet-free control arms, blind programmes, stochastic evaluation, generic scorers, and the earlier qualification apparatus are not required.

## Do not prebuild later architecture

The first experiment does not need a lifecycle database, event sourcing, workflow engine, orchestration service, task registry, complex DSL, rule database, generic result broker, common runtime, workflow graph, automatic transition system, or generalized receipt infrastructure.

A later proposal may revisit task contracts or decomposition only when actual use shows a specific burden that the coarse wrapper cannot solve. It must preserve canonical ownership, semantic breadth, authority separation, and the roadmap's minimum-sufficiency rule.

## Deferred architecture already considered

Earlier review considered several coherent extensions that this experiment
deliberately does not implement. They are deferred, not selected or rejected:

- A workflow remains the overall lifecycle owner. A task may own one bounded
  procedure only after real use shows a stable boundary and the owner
  explicitly promotes it.
- One executing context should have one unambiguous active task. Add internal
  task decomposition only when the coarse boundary causes a demonstrated
  handoff or context problem.
- Reconstruct the governed frame from authoritative context and records. Do
  not add hidden lifecycle state or typed frame persistence unless repeated
  reconstruction failures justify it.
- Make an exact result durable only at a boundary where later independent work
  cannot safely rely on ordinary context. Generalized receipts need repeated
  consumers, not hypothetical reuse.
- Suspension and resume around owner decisions become candidates only if real
  CLI use repeatedly loses a task's exact state. They must preserve current
  owner authority rather than deriving it from stored state.
- Enforcement should grow from informative output to validation or stronger
  controls only where observed failures and proportionate proof justify each
  step.
- Harness-specific Governance re-anchoring may help when a supported harness
  repeatedly loses required context. It remains optional and must not become
  shared policy merely because one harness needs it.
- Workflow graphs become useful only when several working boundaries expose a
  navigation or dependency problem that prose and direct links cannot solve.

Reconsider only the affected idea when real CLI use exposes a concrete burden
that the coarse Plan Review boundary cannot solve. Reuse this reasoning and
the earlier reviewed history rather than restarting the architecture question
from scratch.

## Relationship to the preparatory items

The communication item should make the CLI proposal and output understandable.
The objective-preservation and minimum-sufficiency items should remove
machinery that serves no current CLI need. The first-plan item should make the
actual artifacts ready for meaningful independent review. The testing item
should keep wrapper proof proportional. The checkpoint item should give
durable results a stable state to name.

These are targeted safeguards, not a programme to complete all OSGK improvements before experimenting with the CLI.
