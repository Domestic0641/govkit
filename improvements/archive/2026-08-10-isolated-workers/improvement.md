# Evidence-gated isolated workers

- **Date:** 2026-08-10
- **Type:** capability
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Context-heavy planning or execution may make the main governed conversation
hard to follow or exhaust useful context. Isolated workers could preserve a
clear owner conversation while handling bounded work, but they introduce
authority, write-boundary, recovery, model-selection, and handoff risks.

## Current understanding and evidence

V1 proves isolated read-only reviewers only. No production evidence yet shows
that a non-review worker improves quality or cost. Useful future evidence would
measure aggregate context load, repeated reads, reliable token/model burden,
latency, failures, defects, rework, and owner intervention without raw
transcripts or telemetry.

## Recommendation and likely value

If representative sessions demonstrate a recurring problem that instruction or
packet simplification cannot solve, prove one coherent planning worker first.
Only after its acceptance and a separate safety decision should an execution
worker be considered. A generic worker contract is justified only after at
least two accepted worker types demonstrate the same stable needs.

## Related proposals and roadmap fit

CLI assistance and review/context optimization may solve some of the same
costs more simply. Enhanced exploration should test decision-quality needs
before isolation is assumed necessary.

## Supporting material and boundaries

See this packet's [support brief](support-brief.md), the preserved
[catalog](../../2026-08-10-legacy-future-ideas-migration/references/future-ideas.md#evidence-gated-isolated-planning-and-execution-workers),
and the complete preserved [source brief](../../2026-08-10-legacy-future-ideas-migration/references/future-ideas-brief.md#evidence-gated-isolated-planning-and-execution-workers).
Zero non-review workers remains a valid outcome.
