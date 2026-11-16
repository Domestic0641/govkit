# S3a: audit and replays after the R3 redraft (Claude Opus 5.5, high, fresh)

You audit R3's redraft. You have not seen R3, and **you fix nothing.**

## Your frame and limits

You are a work session inside the Execute stage of the governed change
`design-routing-follow-ups-and-focus` (roadmap `action-framework-conversion`,
item A6a). Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target
  `design-routing-follow-ups-and-focus`, authorized entry
  `osgk-change-execute`. Provenance: the owner approved this revision
  (Change Review round 3, "Approve", 2026-11-16, with D8 waived for it) and
  its execution after Plan Review (`C/plan-review.md`). That approval covers this task text verbatim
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

1. `C/design.md`: D10 (the meaning, with its clause table), D9 items 7 to
   11, D6 (the replays, section "S3a") and the Evidence and Acceptance
   Plan.
2. `C/confirmed-meaning.md`; `C/proposal.md`;
   `C/evidence/2026-11-16-cr3-owner-comments-packet.md` (the owner's words).
3. R3's commit, `R3 redraft`: `git show --stat`, then the diff of
   `W/drafts/routing.md`, `W/drafts/routing.mapping.md`,
   `W/drafts/complete.md`, `W/conversion/routing/*` and `W/STATUS.md`.
4. The final files in full, and the section "Audit after CR-R2" in
   `W/conversion/routing/audit.md` as a model.

## Write the section "Audit after round 3" in `W/conversion/routing/audit.md`

1. **D10 coverage.** Each of D10's items 1 to 11 and each surface in its
   list is present, absent or departed in the drafts, with a locator.
   Report any trace of D9 items 1 to 6 that remains: a follow-up ledger
   entry, the outcome vocabulary, the fact `follow-ups-for`, hop
   following, or "line" used for a follow-up.
2. **Paper replays on real subjects** (D6, "S3a"). For each of (a) to (f),
   cite the draft rule or helper verb used for every step, including who
   raised the item, whether the agent asked or told, and the owner's
   decision. Name the real subjects and their evidence: the archived
   change `2026-11-10-draft-complete-workflow` for (a), and real ideas from
   `improvements/` or `roadmaps/` for (c) and (d), with the reason they
   fit.
3. **The closing rule and the guard,** with D10: nothing closes while a
   follow-up it raised is `unconfirmed`; `change.complete` does not
   archive while a follow-up for the change is `open`.
4. **Locators.** Every Placement and Draft locator in `held-rows.md` still
   resolves (mechanical, all rows).
5. **Byte identity.** Run `python3 -I
   C/live-check/apparatus/run-3/extract-rules.py W/drafts/routing.md` and
   compare its output with `C/live-check/apparatus/run-3/rules.md`.
   Report identical or the difference.
6. **Confirmed meaning as amended.** Each of its seven outcome parts, as
   D10's clause table amends them: present, absent or departed.
7. **Scope.** Run `git diff --name-only $(git merge-base HEAD main)` and
   check it against design "Effect envelope". Report any ledger or
   drift-register change.
8. **Remediation list,** each item labelled material or minor, and by
   kind.

Plain-language and leaked-note findings belong to L1, which runs
separately; report them only where they change meaning.

Change no file except `audit.md`, one handoff note in
`W/conversion/routing/progress.md`, and owner questions appended to
`W/conversion/routing/for-owner.md`. Commit `S3a audit`.
