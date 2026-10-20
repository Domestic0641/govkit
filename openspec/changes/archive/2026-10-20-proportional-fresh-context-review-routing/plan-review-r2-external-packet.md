## Stage 1 — inspect and challenge

The shared material assessment below inspects the scoped roadmap, plan,
delivery, or advisory proposal and its primary evidence. Lifecycle Stage 1
applies it to its selected review target. It checks:

- whether the mutation or work actually produced the result it claims;
- completeness and correctness, including omissions, inaccuracies, unintended
  consequences, and unfinished work;
- unnecessary complexity, redundancy, obscurity, and maintainability;
- compliance with applicable project and kit instructions, standards, and
  documentation;
- whether the result follows the owner's underlying intent without an
  over-literal or over-broad interpretation;
- whether supporting work still serves the objective that caused it to exist,
  including when it uses a separate item or change;
- whether separately scheduled support is being treated as its own outcome
  without useful value now and explicit owner approval, or an optional report,
  diagnostic, or helper became mandatory based only on technical usefulness;
- whether a series of corrections together materially changed approved
  architecture, infrastructure, permissions, responsibilities, operating
  burden, or maintenance without returning through plan review;
- for Plan Review, whether the proposed change outcome serves the roadmap or
  standalone objective and whether the proposed plan serves that outcome under
  the [simplest-complete-result
  rule](../../../../.openspec-kit/standards/change-boundaries.md#choose-the-minimum-sufficient-result),
  including comparison with any credible simpler complete alternative across
  behavior, dependencies, risk, reversibility, documentation, proof, and
  roadmap effects without treating fewer files or tasks as sufficient by
  itself;
- assumptions, credible alternatives, failure paths, risks, proof, and direct
  effects;
- whether expected value and risk reduction justify introduced risk,
  implementation effort, routine operational overhead, maintenance burden,
  and reduced reversibility when compared with the simplest credible complete
  alternative, including a safe stop or bounded result when sufficient; and
- governance integrity, including authority, scope, evidence, checkpoint,
  dependency, route, acceptance, and other decision gaps.

Stage 1 returns only material findings and limitations. It does not
disposition, authorize, route, mutate, write records, stage, or checkpoint.
This list is the shared material review assessment for Roadmap, Plan, Change,
and Improvement Capture review. The change-boundary standard remains the owner
of the rule for choosing the simplest complete result, keeping supporting work
tied to its objective, deciding whether support becomes its own outcome, and
checking the combined effect of corrections. Review exposes and routes a defect through the existing
response classes; it creates neither scope nor authority.

### Apply Documentation according to the review target

When documentation is material, Stage 1 answers the questions appropriate to
the target. Two sources may exist: the governing documentation decision or
approved baseline, and the actual durable artifacts or documentation surfaces
present at that lifecycle point. Review them separately; neither proves the
other.

#### For a planning target

Assess the proposed documentation responsibility and result:

- durable need;
- intended audience and reader task;
- canonical owner and location;
- directly affected consumers and justified local content;
- unnecessary duplication;
- proposed structure and relationships;
- navigation and entry points;
- procedure followability;
- documentation actions and delivery tasks; and
- proof.

This is prospective governance and design review. Separately inspect the
actual planning artifacts against applicable
[Documentation requirements](../../../../.openspec-kit/standards/documentation.md#documentation-requirements).
Where they carry protected planning meaning, also apply Planning's
[owner-readable contract](../../../../.openspec-kit/standards/planning-and-exploration.md#make-planning-artifacts-understandable-to-their-owner).

Keep the two results distinct:

- A correct Documentation Plan does not prove that actual planning artifacts
  are readable or organized.
- Readable planning artifacts do not prove that the proposed Documentation
  Plan is correct.

#### For a delivered target

Establish the approved result from:

- the Documentation Plan;
- planned tasks and proof obligations;
- accepted requirements; and
- reviewed corrections.

Verify every required action and planned owner-consumer relationship. A
completed checkbox is not proof.

Separately inspect the smallest complete actual surface set against all
applicable Documentation requirements, including:

- completeness, accuracy, and currency;
- intended-reader effectiveness, purpose, and next action;
- preserved conditions and boundaries;
- organization and progressive disclosure;
- navigation and links;
- canonical ownership and justified local content;
- unnecessary duplication;
- followable procedures and state-source machinery where required;
- intentional synchronized copies; and
- consistency across related documents.

Conformity with a flawed plan does not prove quality. Stage 2 classifies an
exposed plan defect, implementation defect, or strategic defect and uses its
existing route.

#### Keep lifecycle review in its role

Lifecycle review evaluates the actual result. It does not:

- replace the producer's same-context rewrite or claim that it happened without
  the producer's reconciliation;
- claim knowledge of a hidden producer process;
- infer Human Acceptance.

The sequence is producer same-context rewrite, lifecycle review, then planned
Human Acceptance. Review independently verifies the actual resulting text and
evidence; it does not rewrite the producer's result.

Review verifies the producer's passage coverage, the reader and purpose for
each passage, and any required reconciliation. It independently applies the
Documentation requirements and challenges whether a materially simpler
faithful explanation remains possible. It does not rerun the producer
operation as a substitute for review or silently apply replacement wording; a
remaining comprehension defect is recorded and routed through Stage 2.

### Preserve lifecycle review inputs and routes

Plan Review assesses captured origin, authentic decisions, protected change
meaning and actual prerequisites. Change Review assesses the reviewed delivered
result. Neither imposes recurring roadmap-fit/freshness checks, phase-caused
writes or pointer repair. Stage 2 distinguishes genuine change-layer corrections
from independent strategic work using Roadmaps' ownership routes; current
strategy does not supersede the initiated plan merely by being newer. Every
material finding still receives full scope/authority/proof disposition.

Preserve each material item under its original source. Use `Feedback Item
<number>` for supplied human input and `Review Finding <number>` for an
additional Stage 1 defect. Record source, target/checkpoint, claim, affected
surface, evidence, confidence or limitation, suggested remedy, and the exact
permission the input supplies or preserves. Interpret mixed input in context;
no mandatory message label is needed. Do not manufacture a
Stage 1 finding merely to carry human input into Stage 2.

## Review identity

Isolated Plan Review Stage 1 for change proportional-fresh-context-review-routing at change/proportional-fresh-context-review-routing@b43c7e5d612fdfc9d1700e532ec3e3255419269c. You are read-only and advisory.
Change files: openspec/changes/proportional-fresh-context-review-routing/ at b43c7e5d612fdfc9d1700e532ec3e3255419269c.
Put your complete result between a line <<<OSGK-REVIEW-RESULT and a line OSGK-REVIEW-RESULT>>>. Include a section headed Limitations that lists what the review could not check.