# rule.git-lineage — One governed lineage, trusted checkpoints

Concern: git. Spec: `specs/rule.git-lineage.md`. Replaces (kit sources at 03251620): operations-and-handoffs.md (Keep one governed Git lineage; Preserve relied-upon checkpoints; Checkpoint one governed workflow run; Keep durable records in their owning location).

- One branch + one worktree per matter; primary checkout on default.
- Checkpoint (with records) before every handoff; prefix = mutation owner (initiate:, update:, execute:, review:, roadmap:, complete:).
- Never amend a relied-upon commit; use a successor. Durable records live with their owner (change, roadmap, packet).
