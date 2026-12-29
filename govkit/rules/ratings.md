# Rating work

Applies: on request
Summary: Every piece of work that changes the project is rated low, middle or high for risk, openness and reach.

## The three ratings

**Risk.** Answer three questions. The worst answer is the rating.

- Can the work be undone? Low when reverting it undoes all of it.
- Would a mistake be noticed at once? Low when a check or the first use
  would show it.
- How much do the project's objectives stand to gain or lose on the work
  being done well? Low when little rides on it.

Two stakes anchors hold whatever the answers:

- Rate risk middle or high when changing agent-facing instructions, review/approval sequencing, or core gates, or when weakening a check or guard.
- Rate risk high when work cannot be undone, or a mistake could affect other people, other projects, live data, money, or anything published.

**Openness.** Rate the problem as the owner brings it: low when it allows
one obvious answer, middle when it allows a few, high when it allows many
or the problem itself is still to be defined. Choosing an answer does not
lower it. An outcome that depends on how an external tool behaves at run time (Paseo, Claude, Codex, Gemini or another agent host) is never rated low, and the plan proves it with a `one-off` live check (`govkit standard live-check`), not with stubs alone.

**Reach.** Count, from the plan's list of parts affected, the parts the
work touches that are in use and depend on each other: low for one part,
middle for a few or for one part that others depend on, high for many or
for a part that everything uses. Removing what nothing uses adds no reach.

**Minimums.** A project can set the lowest reach or risk of a change that
writes a named file: `rating_minimums` in `govkit.yaml`, then `reach` or
`risk`, then `middle` or `high`, then the files or folders. Keep the list
very short, and give each entry its reason. For reach, name a file only
when nearly every change depends on what it decides. For risk, only when a
mistake in it is hard to undo or would go unnoticed. Leave out a file whose
usual edits are small and local. Propose an entry only when a real change
was rated too low: when the acceptance ask shows a raised rating, offer the
file that was the reason as a follow-up, or offer nothing when no file was.
The owner approves each entry. `govkit framework gates` shows the list
beside the kit's protected paths, which are fixed and not a project's to
keep.

Rate what starts at Intent as a first guess; make it firm in the plan. A worker or reviewer flags a rating that is too low. Only the owner lowers one; record a change with `govkit level`.

## Who runs on what

Give each slice a kind, not a model:

- **`mechanical` → `executor`:** uniform transforms, flag renames, boilerplate pure-core tests, repo inventories.
- **`standard` → `strong-executor`:** the plan settled the contract. Any other delegated task that names no Profile runs here.
- **`complex` → in-context with the planner,** or a planner tier with a one-line reason: architectural refactors, collapsing tangled seams, unknown root causes.
- **Agent instructions → planner tier,** in a task of their own (`instruction_surfaces` in `govkit/config/gates.yaml`).

A failed task comes back to the planner; no stronger model is tried by itself.
