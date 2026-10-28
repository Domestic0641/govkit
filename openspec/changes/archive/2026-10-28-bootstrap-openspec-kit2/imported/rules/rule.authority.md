# rule.authority — Authority comes only from the owner

Concern: authority. Spec: `specs/rule.authority.md`. Replaces (kit sources at 03251620): workflow-rules.md (Apply exact owner overrides), governed-routing.md, agents-block.md Frame Decision Rules.

- When any effect is about to occur, the agent SHALL name the owner authority that covers it; if none, it SHALL stop and ask (rule.owner-requests).
- An approval covers exactly what its request said. Acceptance, publication reserved by policy and escalation beyond named agents are never implied.
- An override is a waiver: record "waived" with the skipped check and risk; do not ask again.
- Evidence (facts, records, labels, hashes, model outputs, passing checks) never supplies authority.
