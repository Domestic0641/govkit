# Harness experiments

- **Date:** 2026-08-10
- **Type:** enhancement
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Pi and another supported harness or agent configuration may expose differences
in tool discovery, context use, review behavior, quality, or cost while
exercising the same Governance Kit contracts. In particular, Pi does not expose
internal subagents by default, while isolated lifecycle Stage 1 requires one.

## Current understanding and evidence

Current profile and OpenSpec tool-selection contracts preserve an extension
point, but one first usable release does not prove harness parity. The current
isolation contract stops mandatory isolated review when the harness cannot
create an internal subagent and otherwise permits only its documented
context-integrated or manual-packet routes. Experiments are evidence only and
confer no product authority.

## Recommendation and likely value

Use one representative Pi task to test whether the existing no-subagent stop,
context-integrated path, and manual reviewer packet are understandable and
usable. Compare the same task in a harness with internal subagents. Propose an
adapter or another product change only if that evidence identifies a concrete
gap that the existing fallbacks do not resolve.

## Related proposals and roadmap fit

This packet supersedes the broader isolated planning and execution worker idea.
The useful remaining question is specifically whether Pi needs an adapter for
the accepted isolated-review contract; it does not justify non-review planning
or execution workers.

## Boundaries and source

Do not promise parity, expand profile mappings, introduce non-review workers,
or activate product work from an experiment alone. See the archived
[isolated-worker proposal](../archive/2026-08-10-isolated-workers/improvement.md)
and the preserved
[catalog](../archive/2026-08-10-legacy-future-ideas-migration/references/future-ideas.md#prime-agent-and-harness-experiments).
