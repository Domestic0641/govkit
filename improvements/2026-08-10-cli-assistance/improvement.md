# Evidence-led CLI assistance

- **Date:** 2026-08-10
- **Type:** enhancement
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Governed workflows may repeat deterministic discovery, consume context, or
drift from an entered target. Bounded CLI assistance could reduce that cost
without replacing owner authority, agent judgment, or visible governance.

## Current understanding and evidence

No real-use baseline currently supports a controller. Future evidence should
distinguish valuable judgment and safety checks from repeated file reads,
commands, elapsed time, target mistakes, and owner interventions that a tool
could remove. Raw transcripts and telemetry are excluded.

## Recommendation and likely value

After owner-selected production sessions demonstrate recurring measurable
overhead, start with one read-only command that qualifies an explicit target
and compiles verified context. Only if evidence still supports it should a
disposable consistency guard detect target or phase drift. Neither mechanism
may choose scope, approve work, or become hidden lifecycle state.

## Related proposals and roadmap fit

Review/context optimization and isolated workers address adjacent costs. Test
the smaller read-only assistance route before worker or infrastructure changes.

## Supporting material and boundaries

See this packet's [support brief](support-brief.md), the preserved
[catalog](../2026-08-10-legacy-future-ideas-migration/references/future-ideas.md#evidence-led-cli-assistance-for-governed-workflows),
and the complete preserved [source brief](../2026-08-10-legacy-future-ideas-migration/references/future-ideas-brief.md#evidence-led-cli-assistance-for-governed-workflows).
