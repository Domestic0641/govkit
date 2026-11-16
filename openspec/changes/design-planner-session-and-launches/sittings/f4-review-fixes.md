# F4: the corrections after Change Review round 1 (Claude Fable 5.2, high)

An isolated review of this change's delivery made four findings. The
owner answered the points the planner put to them with one "approve.".
You write the corrections that only a sitting may write. No audit runs
after you; Change Review round 2 checks your text.

## Your frame and limits

You are a work session inside the Execute stage of governed change
`design-planner-session-and-launches` (roadmap `action-framework-conversion`,
item A6b). Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target
  `design-planner-session-and-launches`, authorized entry
  `osgk-change-execute`. Provenance: on 2026-11-16 the owner approved
  this change's protected meaning and its execution
  (`C/confirmed-meaning.md`), corrected it at the early read and after
  the audit, and after Change Review round 1 answered "approve." to
  four points, of which point D is this sixth work session
  (`C/plan-review.md`, section "Change Review round 1: possible plan
  change"). The planner wrote this task text from that answer, and Plan
  Review returned the plan, with this text, stable.
- **Do only this task.** Do not tick `C/tasks.md`, write `C/evidence.md` or
  `C/findings.md`, or hand off to Change Review.
- **No other effects.** Never launch, message or stop another agent, start
  a server, push or publish.
- **Write only these files:** `W/drafts/sessions.md`,
  `W/drafts/sessions.mapping.md`, `W/STATUS.md` (the A6b section only), and
  in `W/conversion/sessions/`: `rows.md`, `mentions.md`, `drift.md`,
  `for-owner.md` and `progress.md`.
- **Do not edit** `W/conversion/sessions/audit.md`.
- **Never edit** anything under `K/`, the kit (`.openspec-kit/`,
  `.agents/`), `AGENTS.md`, the improvement packets, the roadmap files, any
  `W/conversion/*/ledger.md`, `W/conversion/drift/register.md`, any file of
  `W/conversion/routing/`, any other file of `W/drafts/`, or
  `W/conversion/sessions/README.md` and `sources.md`. A change that one
  of these needs is a held item in the mapping, with its exact text.
- **Owner decisions.** The points of design D5, "After Change Review
  round 1", are settled. Draft them and do not reopen them. Write only
  what that subsection names. If a point cannot be applied without
  changing one of the eight decisions, an outcome part, a boundary or
  an earlier answer of the owner, do not apply it: report it as not
  applied, with the reason and a recommendation, in `progress.md` and
  under "Open" on the owner's sheet. Do not guess, and do not ask.
- **Committing.** Commit only on
  `change/design-planner-session-and-launches`. Do not amend, rebase or
  reset.

## Paths

Work from the worktree root. W is
`roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
C is `openspec/changes/design-planner-session-and-launches/`. The base is
`137ebaa3`. The ledgers read the kit at `64424a6f`.

## Read first

1. `C/design.md`, D5, "Owner's answers after the audit" and "After
   Change Review round 1", and D8.
2. `C/findings.md`, "Round 1": Stage 2, and the reviewer's four findings
   as returned.
3. `C/plan-review.md`, section "Change Review round 1: possible plan
   change" in full, with the owner's answer word for word.
4. `W/conversion/sessions/progress.md`, "Handoff note (F3)", and
   `W/conversion/sessions/for-owner.md` in full.
5. In `W/drafts/sessions.md`: `sessions.planner-session` and
   `sessions.cleanup`. In `W/drafts/sessions.mapping.md`: held item
   H-S10 with its clause table and the adopted text it replaces
   (`K/framework.md`, command `branch-cleanup`), "Held for others", the
   held note for the roadmap, and "Departures".
6. `K/framework.md`, `change.propose`, step 6, and whatever else the
   adopted text says about two sessions writing in one checkout.

## Work, in one commit

1. **C: the main checkout after an integration** (D5, C items 1 to 4).
   Reword H-S10 so that the cleanup, when it runs from the primary
   checkout, brings that checkout's default branch up to date itself if
   the checkout is clean and on the default branch, and otherwise keeps
   it and reports it. In its clause table, mark clause 2 as reworded,
   with the text before and after and the owner's answer as the reason.
   Keep every other guard. Bring `sessions.cleanup` ("From where" and
   "Report") into line. In "Held for others", close the row on the
   local default branch as decided, with the date and the place of the
   new text.
2. **D1: sessions that share the primary checkout.** Add one row to
   "Held for others", for A4b with the complete drafts. Name the two
   cases, say for each what the adopted text already gives, with its
   place, and say what is left to decide. Decide nothing, and add no
   rule.
3. **D3: the route for the roadmaps.** In the held note for the roadmap
   and in departure D7, name the route: a Roadmap Develop update, which
   the owner starts, for this roadmap, the runtime roadmap, and item 7
   of the owner-configured models roadmap. Say that this change edits
   no roadmap.
4. **D4: two small stale lines.** In `progress.md`, add a dated note
   beside the sentence that says S1's second check run differed in
   `changedPaths`: the two runs were identical
   (`C/evidence.md`, section 2.2). Do not rewrite S1's record. Bring the
   "Next." line of the A6b section of `W/STATUS.md` up to date.
5. **D2: the owner's sheet, `for-owner.md`.**
   - Append to "Owner answers" the owner's answer recorded in the
     section of `C/plan-review.md` named above, word for word, with its
     date, the heading it comes from and the question it answers, in
     the form the earlier messages have. Change nothing else there.
   - Add a short part "What changed after the review of the delivery".
     It says, in plain words: that you confirmed the meaning as
     corrected after the audit, and the fifth work session; that the
     layout is now confirmed and no longer a reading; and how the main
     checkout is brought up to date after an integration.
   - Correct "One consequence to know" to the decision.
   - Make "What the design still asks of you" complete. Read the whole
     sheet for every step it leaves to the owner, and list each one
     that still holds. At least: archiving a finished workspace by hand
     until that is proven; the change's folder being kept if the
     fallback for the layout holds; and bringing the main checkout up
     to date when the cleanup had to leave it. Then check "What you no
     longer do by hand" against that list, so that the two do not
     contradict each other.
   - Keep the line "No question is open" only if it is true.
6. Keep the mapping, `rows.md` and `mentions.md` true after each change.
   A new held item continues the `H-S<n>` numbering.
7. Re-read every passage you changed, in the drafts, the held text, the
   mapping's prose, the owner's sheet and the STATUS section, for
   leaked notes and for anything hard to follow. Use plain words and
   explain every code where the owner reads it. Add one row per target
   you changed to the "Rewrite coverage" table in `progress.md`, with F4
   as the sitting.
8. Run
   `node openspec/changes/design-planner-session-and-launches/bin/collect-session-inputs.mjs --check`
   and correct your files until it exits 0. End each file you change
   with exactly one newline. Name Paseo only where F3 already may: the
   adapters section, the held note and the departure, and the owner's
   sheet.
9. Add a row and a handoff note to `progress.md`. For each point of D5,
   "After Change Review round 1" (A, B, C items 1 to 4, and D items 1
   to 4), give one of: applied, with the place; or not applied, with
   the reason. Say plainly whether any point is not applied, and list
   any decision of yours that Change Review should judge.

Commit `F4 review fixes`. If that commit already exists, you have
nothing to do.

## Done when

Every point has one of the two results in `progress.md`; the owner's
sheet lists every step it leaves to the owner; the script's `--check`
exits 0; and `git diff --name-only` since you started lists only the
files you may write.
