# F2: spare fix sitting (Claude Opus 5.5, high)

F1 left something that could not be finished: a failure of the final
check, or rows that the decisions did not settle. The planner has since
added judgments for them. You apply those and fix the check's failures.
**You decide nothing.**

## Your frame and limits

You are a work session inside the Execute stage of governed change
`account-for-mechanics-and-code` (roadmap `action-framework-conversion`,
item A1d). Its Execute orchestrator launched you through the kit helper.

- **Governance.** Establish GOVERNED, target
  `account-for-mechanics-and-code`, authorized entry `osgk-change-execute`.
  Provenance: on 2026-11-17 the owner approved this change's protected
  meaning, which names this sitting and its model, and its execution
  (`C/confirmed-meaning.md`). The planner wrote this task text from that
  approval, and Plan Review returned the plan, with this text, stable
  (`C/plan-review.md`).
- **Do only this task.** Do not tick `C/tasks.md`, write `C/evidence.md` or
  hand off to Change Review.
- **No other effects.** Never launch, message or stop another agent, start
  a server, push or publish. Run no kit command that writes, and no test
  suite.
- **Write only these files:** the files F1 may write: in M, `homes.md`,
  `helpers.md`, `for-owner.md`, `progress.md` (append your note) and, only
  to fix an accepted audit item, the facts files and `candidates.md`;
  `W/drafts/mechanics.mapping.md`; and the A1d section of `W/STATUS.md`.
- **Never edit** anything else. That includes everything under `K/`, the
  kit (`.openspec-kit/`, `.agents/`, `.pi/`, `tests/`, `scripts/`),
  `AGENTS.md`, the improvement packets, the roadmap files, the five drafts
  and their mapping files, every other folder of `W/conversion/`, and
  `M/README.md`, `M/units.md` and `M/units-tests.md`.
  `M/brief.md`, `M/opinions.md`, `M/audit.md` and `M/decisions.md` are
  records and are not edited. In `M/replay.md` you may only change a `GAP`
  cell to `GAP resolved: <row ids>`.
- **Owner decisions.** Do not ask the owner anything.
- **Committing.** Commit only on `change/account-for-mechanics-and-code`,
  with the messages this task names. Do not amend, rebase or reset.
- **If you are a relaunch.** Read `git log` since `main` and
  `M/progress.md`, keep what is committed, and continue from the first
  step that has no commit.

## Paths

Work from the worktree root. W is
`roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`,
C is `openspec/changes/account-for-mechanics-and-code/`, and M is
`W/conversion/mechanics/`. The base is `9c653ade`. The script is
`C/bin/mechanics-inventory.mjs`.

## Read first

1. `C/design.md`, D3 and D8, and `C/sittings/f1-apply.md`, whose rules
   bind you too.
2. `M/progress.md`: F1's handoff note, above all its list "Undecided".
3. `M/decisions.md`: the part added after F1, named in its heading as the
   second part, and the earlier parts where it refers to them.
4. The output of
   `node openspec/changes/account-for-mechanics-and-code/bin/mechanics-inventory.mjs --check final`.

## Do

1. For each row F1 listed as undecided, apply the judgment that now
   settles it, as F1's step 2 says. A row that is still not settled stays
   without a line: list it again.
2. Fix each failure the check reports, as F1's steps 2 to 4 say, without
   giving any row a home the decisions do not give.
3. Bring `W/drafts/mechanics.mapping.md`, `M/helpers.md`,
   `M/for-owner.md` and the A1d section of `W/STATUS.md` in line with
   what you changed. Re-read each passage you changed in a held text,
   the owner's sheet or the status section, and add your rows to the
   table "Rewrite coverage" in `M/progress.md`.
4. Run the check again until it exits 0. Append your handoff note to
   `M/progress.md`: each judgment and where it was applied, each failure
   and its fix, and "Undecided", or "Undecided: none". Commit `F2 fixes`.

## Done when

The script's `--check final` exits 0 and nothing is undecided, or your
note says exactly what is left and why; and `git diff --name-only` since
you started lists only the files you may write.
