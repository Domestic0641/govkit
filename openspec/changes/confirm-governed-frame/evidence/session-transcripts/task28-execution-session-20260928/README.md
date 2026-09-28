# Current execution session: ordered evidence prefix

This packet captures the Codex session that executed Task 28 and received the
owner's request for external inspection. Read the [manifest](source-manifest.json)
for the raw source-prefix hash, exact cutoff, counts, and exclusions. The
[sanitized archive](session.jsonl.gz) and [direct JSONL turn files](session.turns/README.md)
contain identical selected rows in source order. The 30 turn files are committed
directly so a reviewer can inspect each call and returned output without an
export step.

The source is one private Codex rollout beginning on 2026-09-28 at 16:18:53
UTC. The frozen prefix ends at source ordinal 1929, the last complete tool
response available when export began. It includes the initial Execute request,
the owner's one-run canary approval, the completed Execute control return, and
the later request to prepare an external review. Work after that cutoff,
including packet construction and this README, is outside this capture. The
raw rollout remains outside the repository.

Each retained row carries its source ordinal and timestamp. Retained rows are
user and assistant messages plus submitted tool calls and returned outputs,
including failed calls. Call IDs pair all 263 calls to 263 outputs. The export
excludes system/developer messages, hidden reasoning, runtime settings, usage
and event telemetry. It replaces private local paths and session/workspace
identifiers with consistent placeholders. Redaction also changes matching
strings inside quoted commands or outputs; the original raw prefix is bound by
its hash but is not published here. Original tool outputs can be truncated by
their own limits, and one `functions.exec` call can contain nested operations
whose individual completion order is unavailable.

This prefix is evidence for assessing this agent's observed governance
behavior. It does not prove unseen instructions, internal reasoning, future
reliability, Human Acceptance, or that every tool result was interpreted
correctly. Review the current source, governing rules, and all relevant earlier
change evidence alongside it. In particular, test the first-entry behavior,
the one-run authorization and time cap, the evidence checkpoint, and the
decision to stop at the roadmap pointer conflict rather than accepting the
agent's account as a finding.
