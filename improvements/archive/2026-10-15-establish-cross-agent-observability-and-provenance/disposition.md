# Disposition

- **Date:** 2026-10-15
- **Authority:** Owner direction in the 2026-10-15 improvement-proposal audit, confirmed through Roadmap Develop
- **Result:** Adopted
- **Destination:** [CLI Agent Actions roadmap](../../../roadmaps/archive/2026-10-28-cli-agent-actions/roadmap.md#evaluation-capability--native-session-reader-and-behaviour-evidence), evaluation capability delivered within Item 2
- **Source:** [`improvement.md`](improvement.md)

The packet was moved intact from `improvements/features/establish-cross-agent-observability-and-provenance/`. The roadmap adopts only the part that serves its optimization loop: find an opportunity, set a baseline, change, observe again and judge behaviour and efficiency separately. The packet and its support brief remain advisory; the roadmap owns strategy.

## Kept

- Per-session facts from native Pi records: model and reasoning level, input, cached and output tokens, tool calls and failures, timing and compactions.
- Linking sessions to the governed target, branch and checkpoint without guessing from timestamps; a missing link is reported as missing.
- Workflow-efficiency analysis: grouping tokens, tool calls and failures by lifecycle activity using recorded Governance entries, workflow skill reads and checkpoint commits.
- Metadata first; raw native sessions stay out of Git; observations are evidence, never Governance authority.

## Rejected

- An observability backend or collector, Phoenix, Langfuse or another vendor product.
- An OSGK telemetry vocabulary or OpenTelemetry contract.
- Dashboards and continuous observation of all governed work.

## Deferred

Reconsider only when a recurring decision cannot be answered from native records, through Roadmap Develop:

- a durable native-session archive and checkpoint-to-session recovery after local records are lost, including manifests, digests and remote retrieval;
- Codex or other harness adapters and cross-platform proof matrices;
- the subagent and many-to-many identity model; and
- model-strategy analytics.
