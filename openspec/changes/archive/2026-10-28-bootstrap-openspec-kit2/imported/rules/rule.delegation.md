# rule.delegation — Bounded delegation to workers

Concern: routing. Spec: `specs/rule.delegation.md`. Replaces (kit sources at 03251620): cli-agent-actions roadmap item 5 (conditional); architecture-brief Action boundaries and later workers.

- Partition into units (useful complete results); packet = tasks, pass conditions, allowed paths, checks.
- One worker at a time, same worktree, worktree clean before dispatch.
- Verify every return from the repo (diff vs allowed paths, checks rerun as needed). Never trust self-report.
- Workers: no model choice, no launches, no escalation, no owner questions, no plan edits, no recursion.
