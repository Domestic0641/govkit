Three findings across the 94 rows: two are weakened and one is minor.

1. **`idea.summary 1.2` · removed · held** — **weakened.**
   - **Original:** "at change.propose › review-solution, for the solution-layer check (the proposed surface against every active change's design and the ideas whose summaries name the same capabilities)". At the base, that step also named the fact itself: "the ideas whose summaries (fact `idea.summary`) name the same capabilities".
   - **The row's claim:** "The `Ref:` lines of the steps name where it is read." That is not true for `change.propose`.
   - **Where I looked:**
     - The Ref line of `change.propose` › `what-solution` lists facts `project.spec-text` and `project.context` only.
     - The fact's own "Cited by" names only `idea.intent` › `develop-objective` and `review.planning` › `objective-sound`.
     - The step's "Overlap of the solution" now says "the ideas whose summaries name the same capabilities", with no fact id and no command.
   - **What is lost:** the `change.propose` session still has to compare against idea summaries. Its card neither prints them nor says how to read them; helper `active-changes` covers changes only. The step's wording was changed in another group (`trace/table/actions.md`, review-solution 3), but this row's removal depends on it.

2. **`follow-ups` · Delivery kind and split** — **weakened.** The always-on topic `follow-ups` still points two paragraphs at places that are no longer there:
   - "**Cleanup.** … at three cleanup moments only (`routing.follow-up-outcomes`, "Cleanup")"
   - "**Before a close.** … (`routing.follow-up-outcomes`, "The closing rule")"

   **Where I looked:** the Statement of `routing.follow-up-outcomes` (`K/framework.md`, lines 1671–1677) has no "Cleanup" or "The closing rule" paragraph. It has only a "Closing and cleanup" line that redirects to `routing.open-items-at-a-close`, where both paragraphs now are (lines 1704 and 1710).
   - The topic `open-items`, paragraph 9, was updated to name the new rule; this topic was not.
   - The "Other text changed" table does not list it.
   - The "never" itself is not lost: it stays in the topic's own sentence, and `sessions.cleanup` still lists the orphaned follow-ups.
   - What is weakened is the route to "List the orphaned follow-ups for the owner at three moments only: …". In a session that has neither rule on its card, the always-on pointer leads to a paragraph that does not exist.

3. **`git.head 1.2` and `git.archive-location 1.2` · removed · held** — **the author's claim does not hold, but nothing is lost.**
   - **The claim:** both rows rest on "the `Ref:` lines of the steps name where the fact is read".
   - **Where I looked:** both facts now say "Cited by no step", and the section heads still say they are cited by steps. The Ref lines of `read-plan`, `read-delivery`, `ready-to-archive` and `archive-change` no longer name them.
   - **Why nothing is lost:** the purpose is still held by the step text ("at the plan commit", "at its commit", "that the change exists only at its archive location") and by `chain-reader` and `review-baseline`. The fact ids leaving those Ref lines is recorded in `trace/table/actions.md`. Only the heads and these two claims are out of date.

Rows read: 94 of 94, plus "New text", the two "Other text changed" tables and "The text now of everything the rows name".

Rows I could not judge: none. The catalogue lists command `session` as "not built yet". I read `bin/session.mjs` and `bin/lib/session-ops.mjs` to judge the `git.branch`, `git.default-branch` and `git.same-repository` rows. The code does what those sentences asked: it records `origin/HEAD` with `remote set-head --auto`, refuses a place that is not a registered worktree, and works the values out from Git.

---

- **Working mode:** READ-ONLY
- **Authority evidence:** Owner-approved work session for change `adopt-outcome-cards` (independent reading, session 5, part M3, groups G2 and G3); read-only limits stated in the task
- **Current workflow / gate:** Independent reading per `openspec/changes/adopt-outcome-cards/adoption/reading.md`
- **Branch:** `change/adopt-outcome-cards`
- **Checkpoint / commit:** `696746c198da89ee0df7c3d200fa902b4c00d759`. I changed no files. One untracked folder was already in the worktree when I started: `openspec/changes/adopt-outcome-cards/live-check/apparatus/`.
- **Next recommended action:** The change's planner takes these findings into the reading's disposition.

**Control returned because:** Complete — all 94 rows read and the findings returned.
