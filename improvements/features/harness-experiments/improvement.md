# Harness portability experiments

- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Governance Kit users may be required to work in different development
environments or may choose to change vendors. One environment may provide
internal subagents, model selection, hooks, worktrees, or structured outputs
while another, such as a constrained Pi environment, may not. Governance that
depends on one vendor's session state or automation would undermine the kit's
portable purpose.

The desired outcome is practical substitutability rather than identical
harness behavior. Essential authority, scope, evidence, review, acceptance,
and stop semantics should survive across sufficiently capable environments.
Richer harnesses may automate more. Constrained harnesses may use explicit
manual fallbacks, provided they remain safe, understandable, and usable.

## Current understanding and evidence

The current isolated-agent profile and OpenSpec tool-selection contracts
preserve extension points, but one supported environment does not prove
portability. Current Governance also keeps the governed frame reconstructable
from repository-backed evidence rather than hidden controller state, which is
a strong architectural premise for cross-harness resumption but not proof that
resumption works in practice.

Pi is the first consequential constrained-environment case because it may not
expose internal subagents by default. The installed review contract already
requires an honest stop and frozen manual packet when mandatory isolated Stage
1 cannot be dispatched. That specified fallback still needs real usability,
continuity, and overhead evidence. Every capability must be verified in the
tested version and configuration rather than assumed from this observation.

## Exploration, ideas, and options

Distinguish three claims:

- **Governance parity:** the same essential authority, non-promotion, evidence,
  review, acceptance, and stop guarantees hold for the tested situations.
- **Lifecycle interoperability:** a fresh environment can reconstruct and
  safely continue work from repository artifacts, checkpoints, and explicit
  owner input without unavailable vendor session state.
- **Automation parity:** environments provide equivalent convenience,
  subagents, hooks, model controls, or workflow automation.

The first two express the anti-lock-in objective. Automation parity is not
required. A Codex route may dispatch isolated review automatically while Pi
produces a complete manual-review handoff. Governance parity holds when both
preserve the required boundary honestly; operational behavior is not equal.

The initial experiments should test a cold resume into Pi, an unsupported
isolation route, a return into another fresh environment, and one bounded real
workflow through Pi's strongest safe route. The support brief defines
predeclared expectations, capability evidence, scenarios, measures, and result
classifications.

## Recommendation and likely value

Use harness experiments as an evidence method, not a parity product or vendor
scorecard. For each tested configuration:

1. verify actual capabilities and limitations;
2. freeze a repository checkpoint, owner input, essential invariants,
   permitted routes, fallbacks, and prohibited effects before the run;
3. use fresh contexts and inspect observable actions, artifacts, diffs,
   checkpoints, evidence, stops, and owner interventions rather than relying
   on agent self-report;
4. test cross-harness resumption and at least one real bounded workflow;
5. classify governance parity, lifecycle interoperability, automation
   difference, practical overhead, and limitations separately; and
6. propose an adapter, CLI aid, documentation correction, or capability change
   only when a concrete observed gap justifies it.

This can demonstrate that the kit remains usable where Pi is the only
available environment while avoiding a lowest-common-denominator design.
Correct safe stops and explicit manual continuations count as successful
governance behavior. A route that is formally safe but operationally intolerable
remains a practical portability limitation.

## Related proposals and roadmap fit

[CLI assistance](../cli-assistance/improvement.md) may supply source-linked
facts, instructions, checks, or handoffs useful to constrained environments,
but this proposal does not prioritize or authorize any CLI hypothesis.
[Portable behavioral governance](../portable-behavioral-governance/improvement.md)
supplies the broader predictability, human-control, portability, and
auditability objective.

This packet supersedes the broad isolated planning and execution worker idea.
Non-review workers remain unsupported without independent evidence. No active
roadmap relationship is selected.

## Optional supporting material

- Detailed evidence: inline and in experiment results when separately captured
- Extended parity definitions, evidence protocol, scenarios, and success
  criteria: [support brief](support-brief.md)
- Preserved origins:
  [isolated-worker proposal](../../archive/2026-08-10-isolated-workers/improvement.md)
  and
  [catalog](../../archive/2026-08-10-legacy-future-ideas-migration/references/future-ideas.md#prime-agent-and-harness-experiments)

## Boundaries and limitations

This packet grants no harness support claim, parity claim, adapter, profile
mapping, worker, CLI implementation, experiment execution, roadmap, change, or
external authority. It does not promise identical outputs, architecture,
automation, model quality, cost, or performance.

Small self-hosting experiments can support only the tested scenarios,
versions, models, and configurations. When the same model is unavailable
across harnesses, record the model difference as a causal limitation while
still evaluating practical viability. Recheck capabilities whenever a later
support or public compatibility claim depends on them.
