# Experiment readiness and resilience

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, experiment, or other lifecycle authority.

- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Two governed experiments have consumed substantial design, fixture, agent,
scoring, and review effort without producing an interpretable treatment
comparison. Their terminal `invalid` results were honest and useful, but the
apparatus defects were discovered after scored execution began, when repair
could no longer preserve the generation's validity.

The desired outcome is a small, project-neutral readiness and resilience
contract under which a warranted experiment either produces decision-usable
evidence or stops before scoring with an attributable, privacy-safe
qualification failure. If a scored generation becomes invalid, it remains
immutable while valid lower-layer evidence is preserved and any successor is
explicitly versioned and requalified.

This proposal begins only after exploration has established that an experiment
is worth considering. It does not decide which ideas deserve experiments or
how much effort their practical result can justify.

## Current understanding and evidence

The checkpoint-interpreter experiment planned 48 attempts but completed only
15 before a treatment integration hard stop. Its sealed synthetic holdouts and
exact-match oracles were reproducible, yet the evidence could not establish the
primary real-work value claim. The oracle vocabulary and shapes also diverged
from the interpreter's native packet contract, producing zero exactly correct
attempts despite seven packet-faithful treatment outputs. The run established
useful conformance and integration counterevidence, not a comparative product
conclusion.

The later OpenSpec-preflight positive-control experiment passed three
simplified canaries, then recorded 15 scored failures before usage or tool
execution and left the sixteenth attempt incomplete. Review found that the
canaries had not exercised the exact scored response schema, process identity,
summary exclusion, or complete diagnostic path. The scored apparatus also had
a writable output mount, incomplete oracle assertions, JSON-order-sensitive
scoring, unredacted final-output retention, no exclusive complete-state guard,
and a premature aggregate. Sanitization discarded the material request error,
so the precise external failure remains unproved. Review correctly accepted
only a shared-protocol `invalid` result and no conclusion for or against the
preflight treatment.

Together, these traces support a recurring apparatus-readiness gap. Relevant
hypotheses, symmetric conditions, sealed subjects, and simplified canaries do
not establish that the exact evidence path can safely dispatch, observe,
interpret, and terminate the scored run. They also show that apparatus
validity, execution validity, safety, and treatment effect are separate claims.

The evidence is bounded. It does not establish that all experiments need the
same apparatus, that every listed defect caused the external request failure,
or that no existing Governance Kit rule could have prevented the failures if
applied differently. No sensitive disclosure was observed in the retained
records.

## Exploration, ideas, and options

A one-off repair and rerun could recover one result but would let later
experiments rediscover the same qualification, observability, scoring, and
terminal-state failures. A checklist alone is cheap, but cannot enforce
exclusive states or prove the production path. A universal experiment platform
could centralize controls, but is not justified by two failures and could
become another disproportionate evidence system.

The preferred direction is a minimum readiness contract with project-specific
apparatus. Reusable helpers should be introduced only after repeated use proves
that they reduce total cost without hiding important behavior. See the
[support brief](support-brief.md) for qualification stages, state and recovery
rules, fault-injection candidates, and stopping conditions.

## Recommendation and likely value

Require a warranted experiment to qualify its apparatus in stages before any
scored observation is consumed:

1. Prove decision-critical components such as parsing, semantic scoring,
   aggregation, redaction, and terminal-state transitions against independent
   known answers and selected injected faults.
2. Run a production-equivalent canary through the exact scored schema,
   runtime, model or tool configuration, mounts, telemetry, tracing, parser,
   scorer, sanitizer, redactor, and summary path.
3. When live behavior remains uncertain, run the smallest excluded pilot under
   a separate identity; its observations never enter the scored dataset.
4. Seal the apparatus, stimuli, assignments, schedule, thresholds, stop rules,
   and recovery policy only after required qualification evidence is retained.

Use an exclusive journaled state model such as
`qualifying -> qualified -> running -> complete | invalid | failed-safety`.
Comparative aggregation is available only from `complete`; invalid and safety-
failed generations receive bounded terminal reports instead. Record assignment
before dispatch, preserve enough sanitized causal detail to locate a failure,
and apply redaction to final output as well as events and diagnostics.

A pre-score qualification defect may be repaired under a new apparatus
identity and requalified. Once scored execution begins, do not repair,
replace, or recalculate the same generation. Preserve it as counterevidence and
require a separately reviewed, versioned successor. Report component,
apparatus, execution, containment, and treatment conclusions separately so a
technical failure can remain useful without becoming product evidence.

The likely value is fewer expensive but uninterpretable runs, earlier and more
attributable stops, safer diagnostics, and clearer recovery decisions. The
contract should reduce total evidence waste, not maximize apparatus ceremony.

## Related proposals and roadmap fit

[`enhanced-project-exploration`](../2026-08-20-enhanced-project-exploration/improvement.md)
owns why and whether an experiment is warranted, the practical decision it can
change, proportional effort, escalation, and stopping. This packet begins only
after that decision and owns readiness of the selected apparatus.

[`harness-experiments`](../../features/harness-experiments/improvement.md) is a subject-
specific consumer for cross-harness capability and continuity questions. It
does not own the reusable readiness contract.

[`proportional-test-evidence-architecture`](../../features/proportional-test-evidence-architecture/improvement.md)
owns proportional verification of developed functionality, including test
suites and fixtures. Research and future-idea experiments are outside that
packet's scope.

No active roadmap applies. Adoption requires a separately authorized Roadmap
Develop or other qualified planning route.

## Optional supporting material

- Detailed evidence, readiness design, and trade-offs:
  [support-brief.md](support-brief.md)
- Optional sanitized references: none

## Boundaries and limitations

This proposal does not authorize repairing or rerunning either invalid
experiment, completing or archiving their changes, executing a new experiment,
changing Governance Kit standards, building a universal platform, or adopting
this packet into a roadmap. It does not define one mandatory apparatus, fault
matrix, replication count, model, scorer, or effort threshold for every
project.

Readiness must remain proportional to the selected experiment's decision and
risks. Small observations may need only a few direct checks; consequential,
irreversible, externally dependent, or privacy-sensitive runs may justify more.
Qualification cannot rescue a hypothesis whose evidence cannot establish the
claimed practical outcome.
