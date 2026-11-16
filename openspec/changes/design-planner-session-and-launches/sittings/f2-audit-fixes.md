# F2: fix the audit's list (Claude Fable 5.2, high)

You fix the items that the independent audit listed. The orchestrator
launches this session only when the audit's list has at least one item
(design D8). The audit does not run again after you.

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
- **Owner decisions.** An item that needs an owner decision goes to
  `W/conversion/sessions/for-owner.md` with the reason and a
  recommendation. Do not guess, and do not ask.
- **Committing.** Commit only on
  `change/design-planner-session-and-launches`. Do not amend, rebase or
  reset.

## Paths

Work from the worktree root. W is
`roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
C is `openspec/changes/design-planner-session-and-launches/`. The base is
`137ebaa3`. The ledgers read the kit at `64424a6f`.

## Read first

1. `C/confirmed-meaning.md` in full. It is the protected meaning.
2. `C/design.md`, D5 to D8.
3. `W/conversion/sessions/audit.md` in full, above all part 10.
4. `W/conversion/sessions/progress.md` and its latest handoff notes, and
   `W/conversion/sessions/for-owner.md`.
5. `W/drafts/sessions.md` and `W/drafts/sessions.mapping.md`, and the
   sources that each listed item cites.

## Work, in one commit

For each item of the audit's part 10, in order:

1. Check the item against the text and its sources. If the audit is right,
   fix it inside the confirmed meaning and D5's settled design. If the
   audit is wrong, change nothing and say why.
2. A fix must not change one of the eight decisions, an outcome part or a
   boundary. If an item cannot be fixed without that, do not fix it:
   write it to `for-owner.md` with the reason and a recommendation.
3. Keep the mapping, `rows.md` and `mentions.md` true after each fix.

Then:

4. Re-read every passage you changed, in the drafts, the held text, the
   mapping's prose, the owner's sheet and the STATUS section, for leaked
   notes and for anything hard to follow. Add one row per target you
   changed to the "Rewrite coverage" table in `progress.md`, with F2 as
   the sitting.
5. Bring "How it works for you" in `for-owner.md` into line with the
   drafts as they now stand. Leave "Owner answers" exactly as it is.
6. Keep the A6b section of `W/STATUS.md` true.
7. Run
   `node openspec/changes/design-planner-session-and-launches/bin/collect-session-inputs.mjs --check`
   and correct your files until it exits 0.
8. Add a row and a handoff note to `progress.md`. For each item of the
   audit's list give its number, and one of: fixed, with the place; not
   fixed because the audit is wrong, with the reason; or sent to
   `for-owner.md`, with the reason. Say plainly whether any material item
   is not fixed.

Commit `F2 fixes`. If that commit already exists, you have nothing to do.

## Done when

Every item of the audit's list has one of the three results in
`progress.md`; the script's `--check` exits 0; and `git diff --name-only`
since you started lists only the files you may write.
