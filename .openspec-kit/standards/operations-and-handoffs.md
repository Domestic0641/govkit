# Operations and handoffs

Use this standard for durable change-local support records, Git checkpoints,
and governed-action handoffs. The governance contract owns approval and scope
rules, modes, continuation, stops, safety, the canonical state block, and the
final control-return semantics.

## Durable change-local records

Schema artifacts remain authoritative. When substantial research, findings,
approvals, or evidence would obscure them, an action may create plainly named,
linked records such as `research.md`, `findings.md`, `evidence.md`, or a small
`evidence/` directory under the change root.

These are proportionate support records, not mandatory placeholders, schema
artifacts, transcript archives, hidden state, or a parallel task system. Later
actions inspect relevant visible records as well as CLI-reported artifacts.
Keep `tasks.md` focused on executable work and concise status or links.

## Automatic explicit-path checkpoint

Use ordinary, inspectable Git commands:

1. Resolve the Git root and inspect the starting branch, commit, staged,
   unstaged, deleted, and untracked state.
2. Name the exact action-owned paths and identify overlapping pre-existing
   work. Stop for an owner decision if edits cannot be separated safely.
3. Review every action-owned changed file and the relevant diff.
4. Run focused validation and `git diff --check`.
5. At each safe state-changing skill handoff, stage only the exact
   action-owned paths.
6. Inspect staged names and the staged diff.
7. Confirm unrelated pre-existing work is not staged.
8. Create one local checkpoint commit whose message names the skill and
   target.
9. Report the commit SHA, evidence and limitations, and remaining dirty paths.

A governed skill invocation includes local checkpoint permission for its exact
action-owned paths. It never implies push, publication, deployment, destructive
recovery, or permission to include unrelated dirt. A pending plan returned for
owner feedback is a safe state-changing handoff when its artifacts are coherent
and validation passes; commit that version so a fresh session can reconstruct
it. A read-only or no-op action creates no commit.

Do not automatically commit a failed validation, unsafe partial state, or
inseparable overlap. A lifecycle workflow may commit an evidence-only recovery
record after partial failure only when its own contract requires that durable
record and the affected paths remain safe and exact.

This procedure requires no controller, lifecycle mutex, hidden phase state,
phase-session file, generated inventory, or default kit-managed worktree.

## Handoff

Report:

- the phase, selected target, and roadmap relationship when present;
- completed results and project-owned files changed;
- artifacts and visible support records;
- validation, real-use evidence, and limitations;
- unresolved decisions and acceptance status;
- checkpoint state and remaining unrelated dirt; and
- exactly one recommended next governed action and the permission it requires.

End with the canonical state block and control-return line from
[governance](../GOVERNANCE.md#handoff-and-final-footer). The handoff reports
state; it does not activate the recommended next action.
