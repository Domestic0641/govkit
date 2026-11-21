I read all of group G1 and found two problems, both in the code rows for `write-meaning` in `change.propose`. Re-running `write-meaning` on an existing change is now refused. Nothing changed: no files, sessions or writes.

**Findings**

1. **`change.propose write-meaning 5–7 · code`: weakened.**
   - **Original:** "The branch is this change's own when its change ledger's origin entry names this idea, or when it is that empty branch."
   - **What the code does:** `ownBy` (`bin/lib/change-place.mjs:118-122`) returns null unless `--idea <slug>` is passed, so `create` only treats a branch with commits as the change's own when it gets that flag.
   - **What the text says:** the step only says "run helper `worktree`" (`framework.md:600`). The no-worktree refusal says `Run ./osgk worktree create ${change} first.` (`bin/action.mjs:118`). Neither mentions `--idea`, and a grep of `framework.md` for `--idea` and `worktree create` finds nothing.
   - **Effect:** the original's case of reusing the branch after a fidelity finding or a `review.dispose` correction is not held. That branch has the change's commit beyond the default, so without `--idea` it counts as a collision. `worktreeCreate` then refuses ("No branch or worktree was made.").
   - **Dangling pointers:** the `worktree` Definition (`framework.md:5396`, "this change's own (`write-meaning`)") and the `target-creation-check` Definition (`framework.md:5375`, "as `write-meaning` defines it") both point to a definition the step no longer contains.

2. **`change.propose write-meaning 8–9 · code`: lost.**
   - **Original:** "On re-entry it does not run: that is work on an existing target."
   - **What the code does:** `worktreeCreate` runs `targetCreationCheck` on every `create` and refuses anything but `clear` (`change-place.mjs:146-148`). Re-entry still starts with "run helper `worktree`" (`framework.md:600`, and "a fidelity finding re-enters here" at `:604`), so the check now runs on re-entry. Without `--idea` it reports the change's own branch as a collision.
   - **Where it now conflicts:** the claim "`worktree create` runs `target-creation-check` itself … with the change's own branch as reuse" holds only with `--idea`. The `target-creation-check` Definition still says "It does not run on re-entry" (`framework.md:5375`), which contradicts the code. The worktree's printed Definition (`framework.md:5394-5399`) doesn't mention re-entry.

- **Rows read:** 176, plus the 16 lines of the two "Other text changed" tables.
- **Rows not judged:** none. The reading is finished.

**Outside G1, for another group's reader:** `research.execute` › `what-is-established` dropped its citation of `owner.authority` and `sessions.owner-questions` in commit 617878c, which is G4's. The G1 packet's delivery-kind row for `owner.authority` shows the gap, but I didn't judge it here.

---

- **Working mode:** READ-ONLY
- **Authority evidence:** Owner approved the independent-reading work session ("Approve"); the protocol is `adoption/reading.md`, part M3, group G1.
- **Current workflow / gate:** Independent reading, session 3, group G1: reading finished.
- **Branch:** change/adopt-outcome-cards
- **Checkpoint / commit:** 696746c; clean, nothing written.
- **Next recommended action:** Hand these two findings to the planner for disposition.

**Control returned because:** Complete — the G1 reading is finished and the findings are listed above.
