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
expose built-in subagents by default. The inspected Pi 0.84.1 distribution,
however, includes an example extension that launches isolated, no-session Pi
child processes with per-agent prompts, tools, and models. This makes
configuration of a governed Pi subagent a credible experiment rather than a
fixed capability gap. The example's reviewer still permits a broad shell tool
and relies partly on prompt-level read-only behavior, so it does not establish
OSGK conformance without further configuration and evidence.

The installed review contract already requires an honest stop and frozen
manual packet when mandatory isolated Stage 1 cannot be dispatched. That
fallback still needs real usability, continuity, and overhead evidence, and it
must remain available even if configured dispatch succeeds. Every capability
must be verified in the tested version and configuration rather than assumed
from this observation.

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

The owner's intended dispatch invariant is harness sanction, not same-process
execution. The active harness must use its declared, profile-mapped mechanism;
the operating agent must not improvise by invoking Codex CLI, Pi CLI, another
harness, or an arbitrary agent executable directly. A sanctioned Pi extension
may use a Pi child process internally when that implementation is declared,
contained, and validated. Current normative wording must be corrected through
a later governed change before automated Pi parity can be claimed; this packet
records the intent but does not change the rule.

The initial experiments should test a cold resume into Pi, configuration of a
sanctioned Pi subagent, automated isolated review against the manual fallback,
a return into another fresh environment, and one bounded real workflow through
Pi's strongest safe route. The support brief defines predeclared expectations,
capability evidence, effort measures, scenarios, and result classifications.

## Recommendation and likely value

Use harness experiments as an evidence method, not a parity product or vendor
scorecard. For each tested configuration:

1. verify actual capabilities and limitations;
2. attempt configuration through Pi's supported extension and agent mechanisms
   before proposing a custom adapter;
3. prove whether that mechanism meets OSGK's one-shot, fresh-context,
   read-only, packet, configuration-record, failure, and provenance semantics;
4. freeze a repository checkpoint, owner input, essential invariants,
   permitted routes, fallbacks, and prohibited effects before the run;
5. use fresh contexts and inspect observable actions, artifacts, diffs,
   checkpoints, evidence, stops, and owner interventions rather than relying
   on agent self-report;
6. compare configured dispatch with the frozen manual-packet route, test
   cross-harness resumption, and complete at least one real bounded workflow;
7. classify governance parity, lifecycle interoperability, automation
   difference, practical overhead, and limitations separately; and
8. propose a profile/rule correction, adapter, CLI aid, documentation
   correction, or capability change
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

The recorded sanctioned-dispatch intent does not edit or waive the current
review or isolated-agent standards. A later governed change must reconcile
their wording, define the Pi profile and mechanism, and pass review before a
configured Pi child can be represented as an approved automatic Stage 1 route.

Small self-hosting experiments can support only the tested scenarios,
versions, models, and configurations. When the same model is unavailable
across harnesses, record the model difference as a causal limitation while
still evaluating practical viability. Recheck capabilities whenever a later
support or public compatibility claim depends on them.
