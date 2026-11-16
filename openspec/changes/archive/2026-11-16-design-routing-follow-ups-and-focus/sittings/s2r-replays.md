# S2r: audit and replays after CR-R2 (Claude Opus 5.5, high, fresh)

You audit R2's redraft. You have not seen R2, and **you fix nothing.**

## Your frame and limits

You are a work session inside the Execute stage of the governed change
`design-routing-follow-ups-and-focus` (roadmap `action-framework-conversion`,
item A6a). Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target
  `design-routing-follow-ups-and-focus`, authorized entry
  `osgk-change-execute`. Provenance: the owner approved this correction
  (Change Review CR-R2, "Approve", 2026-11-16) and its execution after Plan
  Review (`C/plan-review.md`). That approval covers this task text verbatim
  at the reviewed commit and its model pair. A separate ask before each
  launch was waived.
- **Do only this task.** Do not tick `C/tasks.md`, write `C/evidence.md` or
  hand off to Change Review.
- **No other effects.** Never launch, message or stop another agent, start
  a server, run `pi`, push or publish. Change no file except those named
  at the end of this task.
- **Owner decisions.** Add them to `W/conversion/routing/for-owner.md`, and
  do not ask.
- **Committing.** Commit only on `change/design-routing-follow-ups-and-focus`.
  Do not amend, rebase, merge or reset.

## Paths

Work from the worktree root. W is
`roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
C is `openspec/changes/design-routing-follow-ups-and-focus/`. Base is
`git merge-base HEAD main`.

## Read

1. `C/design.md`: D9 (the meaning, with its clause table), D6 (the
   replays) and the Evidence and Acceptance Plan.
2. `C/confirmed-meaning.md`; `C/proposal.md`; `C/plan-review.md`, "Owner
   answers to O-a to O-e".
3. R2's commit, `R2 redraft`: `git show --stat`, then the diff of
   `W/drafts/routing.md`, `W/drafts/routing.mapping.md`,
   `W/drafts/complete.md`, `W/conversion/routing/*` and `W/STATUS.md`.
4. The final files in full, and `W/conversion/routing/audit.md` (S2's
   audit) as a model.

## Write the section "Audit after CR-R2" in `W/conversion/routing/audit.md`

1. **D9 coverage.** Each of D9's items 1 to 11 and each surface in its
   list is present, absent or departed in the drafts, with a locator.
   Report any trace of the send mechanism that remains.
2. **Paper replays on real subjects** (D6, "S2r"). For each of (a), (a2)
   and (b) to (e), cite the draft rule used for every step, including the
   "later or now?" step and the owner's decision. Name the real subjects
   and their evidence: the archived change
   `2026-11-10-draft-complete-workflow` for (a), and real ideas from
   `improvements/` or `roadmaps/` for (c) and (d), with the reason they
   fit. In (c), include the empty-cell case, and where the closed idea's
   received lines are recorded. In (d), follow an orphaned line through
   cleanup to its `adopted` or `dropped` entry, and check that the fact
   then skips it.
3. **The closing rule,** with the new decisions: nothing closes while a
   line it wrote is undecided. `change.complete` does not archive while a
   line addressed to the change is open.
4. **Locators.** Every Placement and Draft locator in `held-rows.md` still
   resolves (mechanical, all rows).
5. **Byte identity.** Run `python3 -I
   C/live-check/apparatus/run-3/extract-rules.py W/drafts/routing.md` and
   compare its output with `C/live-check/apparatus/run-3/rules.md`.
   Report identical or the difference.
6. **Confirmed meaning as amended.** Each of its seven outcome parts, as
   D9's clause table amends them: present, absent or departed.
7. **Scope.** Run `git diff --name-only $(git merge-base HEAD main)` and
   check it against design "Effect envelope". Report any ledger or
   drift-register change.
8. **Remediation list,** each item labelled material or minor, and by
   kind.

Change no file except `audit.md`, one handoff note in
`W/conversion/routing/progress.md`, and owner questions appended to
`W/conversion/routing/for-owner.md`. Commit `S2r audit`.
