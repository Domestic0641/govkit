# S2: independent audit and paper replays (Claude Opus 5.5, high, fresh)

You audit the session design that earlier sittings drafted. You have not
seen them, and **you fix nothing.**

## Your frame and limits

You are a work session inside the Execute stage of governed change
`design-planner-session-and-launches` (roadmap `action-framework-conversion`,
item A6b). Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target
  `design-planner-session-and-launches`, authorized entry
  `osgk-change-execute`. Provenance: on 2026-11-16 the owner approved
  this change's protected meaning, which names this sitting and its model,
  and its execution (`C/confirmed-meaning.md`). The planner wrote this
  task text from that approval, and Plan Review returned the plan, with
  this text, stable (`C/plan-review.md`).
- **Do only this task.** Do not tick `C/tasks.md`, write `C/evidence.md` or
  hand off to Change Review.
- **No other effects.** Never launch, message or stop another agent, start
  a server, push or publish.
  The read-only listing commands of part 4(e) below are allowed.
- **Write only these files,** all in `W/conversion/sessions/`: `audit.md`
  (new), `for-owner.md` (owner questions appended to "Questions for the
  owner"; nothing else changed), and `progress.md` (one handoff note,
  and your two rows in its "Rewrite coverage" table).
- **Owner decisions.** Do not ask. Add each one to `for-owner.md` with a
  recommendation.
- **Committing.** Commit only on
  `change/design-planner-session-and-launches`. Do not amend, rebase or
  reset.

## Paths

Work from the worktree root. W is
`roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
C is `openspec/changes/design-planner-session-and-launches/`. The base is
`137ebaa3`. The ledgers read the kit at `64424a6f`.

## Read

1. `C/confirmed-meaning.md`, `C/proposal.md` (with "Correction to the
   confirmed meaning") and `C/design.md` (D3 to D8). In D5, "Owner
   corrections at the early read" prevails over points 1 to 11. Then
   `C/plan-review.md`, the section "Execute escalation: owner's read
   (design D6)", for the owner's three messages and the sorting table A1
   to A12.
2. The roadmap item A6b and the Source direction entries of 2026-11-15
   and 2026-11-16 in `roadmaps/action-framework-conversion/roadmap.md`.
3. The sources the drafting sitting read, from its list in
   `W/conversion/sessions/progress.md`.
4. The work: every file of `W/conversion/sessions/`,
   `W/drafts/sessions.md` and `W/drafts/sessions.mapping.md`.
5. `C/evidence/drafts-problems-base.txt`,
   `C/evidence/drafts-problems-after-s1.txt` and, when it exists,
   `C/evidence/drafts-problems-after-f1.txt`.

Use `W/conversion/routing/audit.md` as a model for the form.

## Write `W/conversion/sessions/audit.md` (design D7)

Run
`node openspec/changes/design-planner-session-and-launches/bin/collect-session-inputs.mjs --check`
once and copy its output into the audit. Parts 1, 3, 6, 7 and 9 each use
one section of it.

1. **Rows, mechanical.** The `rows` section. Then open every Locator in
   `rows.md` and list any that does not resolve to an item of the drafts,
   an `H-S<n>` item, a named adopted or drafted passage, or a named later
   owner.
2. **Rows, judged.** For all 34 rows and every drift row, judge the Home
   against the row's statement and the confirmed meaning. List each one
   you find wrong, with the reason.
3. **Drift.** The `drift` section, which includes the script's scan for
   changed kit files outside the source list. Then read again the diff
   `git diff 64424a6f 137ebaa3` of `openspec/specs/governed-work/spec.md`
   and of two other changed files that you choose by a seed you name.
   List any launch, session or cleanup statement they add or change that
   `drift.md` does not record.
4. **Paper replays.** For each, write the steps in order. For each step
   cite the rule or interface operation of the drafts that covers it, and
   mark as a gap any step the design does not cover.
   - **(a) A question through the planner.** A6a's Execute escalation E2:
     `openspec/changes/archive/2026-11-16-design-routing-follow-ups-and-focus/plan-review.md`,
     "Execute escalation E2", and §10.2, §10.3 and §11 ("Resume after
     E2") of that change's `evidence.md`. Show the executor returning
     blocked, with its exact question in the records; the planner
     deciding that the question needs the owner, and bringing it in its
     own words without changing the issue or the facts; the owner's
     decision A recorded in the owner's words; and the context rule
     settling whether the executor resumes or a new one starts, with the
     reason. Then take A6a's escalation E1 (the same `plan-review.md`,
     "Execute escalation E1") as the case that the planner settled
     itself: show why it did not need the owner, and what was recorded.
   - **(b) A fresh review.** A6a's isolated Change Review Stage 1 of
     round 3: `evidence/2026-11-16-cr3-stage1-opus-high.md` in the same
     archived change, with its launch record in that change's
     `evidence.md`. Show the launch with no manual step and the plan's
     model, the planner waiting in its turn, and the result returning to
     the planner session. Give the reason the context rule has for the
     review being fresh.
   - **(c) A follow-up taken now.** This change's own start:
     `C/proposal.md`, "Session trace". Show the owner's "ok start a6b."
     becoming, in one step, a fresh planner session for the new target,
     with its label, and that session being found later from the target's
     commits. Name each step that today needed and the design removes.
     Say what the context rule chooses for the continuation planner,
     which today read the source session's conversation: fresh or a
     branch, and why.
   - **(d) An orchestrated sequence.** A6a's 14 sittings: the table in
     design D1 of the archived A6a change, and their launch records in
     its `evidence.md`. Write the sequence as an agreed orchestration
     under the four limits. Trace each sitting through the interface's
     operations, from start to close. For A6a's escalations E1 and E2,
     say whether each was a departure from the agreed sequence, which
     returns to the owner, or a question the planner could settle.
   - **(e) Cleanup.** First against A6a's completion (§17 of the archived
     change's `evidence.md`, and `git log` of its integration into
     `main`). Then against the roadmap publication of 2026-11-16 (the two
     entries of that date in
     `roadmaps/action-framework-conversion/review.md`, with commits
     `72f6e637`, `9e6ea729`, `9730d374` and merge `137ebaa3`). Read the
     repository's real state with `git branch -a --merged main`,
     `git branch -a --no-merged main`, `git worktree list` and
     `paseo ls --all --json`. Sort each leftover you find into the three
     classes of design D5 point 10: removed without asking, listed with a
     recommendation, or never removed. No follow-up list exists yet, so
     use one orphaned follow-up that you construct, and say that it is
     constructed. Remove nothing. Record only the sessions whose working
     directory is this repository or one of its worktrees. For any other
     session, give a count only, and copy no title, path or id.
   - **(f) Execution follows the approval of the meaning.** This change's
     own path: `C/plan-review.md`, round 3, "Execution authority", and
     the launch that followed (`C/evidence.md`, section 1). Replay it
     against the held text of C3: the meaning approval, the reviewed
     plan, and execution starting with no second question. Then replay
     two cases that you construct, and say that they are constructed:
     the owner says "plan only"; and a review finding needs a change of
     meaning.
   - **(g) The context choice across a lifecycle.** The routes of A6a's
     lifecycle after its plan passed, from the archived A6a
     `plan-review.md` and `evidence.md`: its escalations, its Change
     Review rounds and the Execute sessions that followed them, up to
     its completion. For each route where the session context could be
     reset, give what the context rule chooses (resume, branch or
     fresh), the reason, and the action's own considerations. Check that
     every choice still works when resuming and branching cannot be
     done, with a fresh session alone.
5. **Confirmed meaning, as corrected.** For each of the eight outcome
   parts, each of the eight decisions and each line of "Not included" in
   `C/confirmed-meaning.md`, read with the owner's corrections: present
   as confirmed, absent, or departed, with the locator. Then for each
   numbered item of C1, C2 and C3, for Q1, and for each text change (A3,
   A8, A10 and A11) in design D5, "Owner corrections at the early read":
   present as settled, absent, or departed, with the locator.
6. **Replacements.** The `mentions` section. For each replaced Definition
   or Effects, compare the mapping's clause table with the text it
   replaces in `K/framework.md` or the draft: list any clause that is
   missing, any kept condition that the replacement text lost, and any
   replacement text that names a harness. This includes the passages of
   C3. Search `K/framework.md` and `W/drafts/` for a passage that still
   depends on a separate execution approval and has no held item, and
   list each one. Then,
   for each of `command:session-launch` (85 rows), `command:worktree`
   (57) and `command:branch-cleanup` (39), take a sample of one in ten
   of the ledger rows whose Destination names it
   (`W/conversion/*/ledger.md`), by a seed you name. For each row find
   its statement in the replacement text or in a retired clause with its
   reason.
7. **Interface and adapters.** The `neutral` section. Judge each
   interface operation for anything that only one harness has. Open each
   documentation locator of the Pi table in
   `~/.local/share/node-runtime/lib/node_modules/@earendil-works/pi-coding-agent/docs/`,
   record `pi --version`, and list any locator that does not support its
   entry. Check that each operation has a Claude Code entry.
8. **Held items and routes.** H-A6b-1 to H-A6b-8, H-L1 and design-review
   items 2, 7 and 8: settled with a locator, or recorded with an owner
   and reason. In the route table, check every route of `change.execute`,
   `review.delivery` and `idea.intent`, and a sample of one in five of
   the other routes by a seed you name: each has exactly one kind, and
   the kind is right. For each of those routes where the session context
   could be reset, check that the target action has its considerations
   for the context rule, in the draft or as held text.
9. **Scope and the owner's answers.** The `scope` section. Each of the
   owner's points A1 to A12 is found applied in the drafts as design D5
   settles it, or its absence is listed. "How it works for you" and
   "What changed after your read" agree with the drafts, and the two
   readings by the planner are shown there as readings. Judge the
   always-on part of the planner rule: does it hold only what applies
   outside any action? Any problem in the latest of the
   `drafts-problems` files that the base file lacks is listed.
10. **List of items.** Number every item found above. Label each material
    or minor, and by kind (row, drift, replay gap, meaning, replacement,
    interface, held item, route, scope, wording). A leaked design or
    review note in rule text, or a term that is not explained, is a minor
    item. End with the counts.

Add any owner questions to `for-owner.md`. Then re-read part 10 and the
questions you added, and make them plain: each item should say what is
wrong, where, and what would fix it. In `progress.md`, add two rows to
the "Rewrite coverage" table, with S2 as the sitting: one for part 10 of
`audit.md` and one for the questions you added to `for-owner.md` (write
"none added" if you added none). Then add one handoff note. Commit
`S2 audit`.
