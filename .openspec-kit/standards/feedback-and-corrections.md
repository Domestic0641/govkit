# Feedback and corrections

Use this standard when an owner or advisory reviewer comments on a complete
plan or on work whose execution has begun. It defines how the governing agent
interprets the input, determines the intended result, decides whether human
judgment is necessary, records the response, and selects the correction route.

The governance contract owns mutation authority and stop rules. Lifecycle
skills own their phases, writes, validation, checkpoints, and handoffs.

## Interpret what the input asks for

Classify the input from its meaning:

- **Feedback** asks for assessment of an observation, concern, or suggestion.
  Investigate as needed, then recommend no change or the smallest warranted
  correction. Feedback does not by itself authorize mutation.
- **Direction** states the result or correction the owner wants. It authorizes
  the smallest clear bounded route to that result, subject to ordinary scope,
  consequence, safety, and lifecycle rules.
- **Ambiguous material input** could reasonably be feedback or direction and
  the alternatives could produce materially different action. Explain the
  interpretations and ask which result is intended before mutation.

Independent-review output is always feedback. A reviewer suggests remedies but
does not supply direction, disposition findings, authorize correction, or
write repository records.

Do not ask whether the owner wanted assessment or correction when their words
already answer that question.

## Determine whether the intended result changes

After interpreting the input, classify the requested correction:

- **Correction within existing intent** preserves the intended result or
  product. On planning surfaces it makes the approved meaning clearer, more
  accurate, or better expressed without changing what is planned. On
  execution surfaces it brings delivery into alignment with the approved
  plan.
- **Substantive change of intent** changes the intended result or product.
  Revise the plan through `change-update` before execution aligns delivery to
  the new result.

Intent classification is independent of lifecycle. Apply it before execution,
during execution, and after completed delivery.

Intent classification does not decide authority by itself. A consequential
architecture, dependency, permission, external, destructive, migration,
operational, proof, acceptance, or risk change can preserve the intended
result while still requiring an owner decision.

## Assess consequence and authority

For each accepted or directed correction:

1. Identify the smallest result that resolves the input.
2. Name the affected planning, implementation, documentation, validation,
   evidence, acceptance, and risk surfaces.
3. Determine whether evidence, accepted requirements, standards, and existing
   owner decisions establish one response.
4. Determine whether current authority covers every material consequence.
5. Recommend no change or one exact correction route.

Apply a correction directly only when its result and material consequences are
clear and authorized. When the correction introduces a new outcome, expands
scope, changes strategy, adds an important unapproved consequence, or creates
destructive or external effects, obtain the applicable owner decision first.

## Determine whether human judgment is required

A reviewer may label possible `Human judgment`, but the governing agent makes
the decision after focused investigation.

Human judgment is required only when all of these are true:

- evidence, applicable requirements and standards, and existing owner
  decisions do not determine one authorized response;
- more than one credible response remains; and
- the choice can materially affect the outcome, scope, architecture,
  behavior, permissions, risk treatment, external effects, proof, acceptance,
  or another consequential boundary.

A resolvable factual question, a correction determined by an accepted rule, or
an action already covered by clear authority does not require human judgment.

When human judgment is required, present one governing recommendation that
states:

- the exact decision;
- credible options;
- material consequences and trade-offs;
- relevant evidence and uncertainty;
- the recommended option and reason; and
- what remains blocked without an answer.

Record the owner decision separately from reviewer advice and the governing
recommendation.

## Record the response

Before execution begins, use
`openspec/changes/<change>/plan-review.md` to record material human feedback
about a complete plan and independent-review activity. Include the source and
checkpoint, input, evidence and assessment, disposition, recommendation,
owner decision when needed, affected artifacts, revision and validation
result, status, and limitations.

Once execution begins:

- use `findings.md` for material human feedback and review findings, their
  assessment, disposition, route, status, and resolution; and
- use `evidence.md` for implementation, validation, review, and acceptance
  results.

Use stable `Feedback Item <number>` labels for supplied feedback and
`Review Finding <number>` for additional independent-review defects. The
governing workflow writes records. Reviewers remain read-only.

## Route the correction

Use the smallest lifecycle route:

- **Incomplete initial plan:** return to `change-initiate` and its selected
  upstream artifact-creation workflow.
- **Existing complete plan:** use Governance Kit `change-update`, which
  follows upstream `openspec-update-change` for coherent planning edits.
- **Feedback during active execution:** retain execution as the parent,
  assess the input read-only against the plan and current delivery, and embed
  read-only `change-update` qualification only when planning may need to
  change.
- **Execution alignment with an unchanged plan:** use `change-execute`
  directly.
- **Active execution that needs a planning edit:** retain execution as the
  parent, embed `change-update`, then resume only under applicable authority.
- **Post-execution implementation correction within existing intent:** route
  from `change-review` to `change-execute`.
- **Post-execution feedback asking for assessment:** use `change-review`.
- **Post-execution planning correction or substantive intent change:** route
  from `change-review` through `change-update` and then `change-execute`.
- **Changed roadmap strategy:** use `roadmap-develop`.
- **Independent outcome:** create a separate change under its own authority.

Do not choose a route from conversation continuity. Use planning completeness
and whether execution has begun.

## Respond to independent-review findings once

The governing workflow:

- receives the finding, evidence, suggested remedy, verdict, and checkpoint;
- verifies only the material claims needed to decide the response;
- records `accept`, `reject`, `defer`, or `pending owner decision`;
- forms its own recommendation and exact correction route; and
- applies only authorized changes.

Do not repeat the reviewer's open-ended critique. Follow the
[single-round independent-review rules](planning-and-exploration.md#prevent-recursive-independent-review);
review findings never trigger another reviewer.
