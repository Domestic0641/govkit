# Plan ledger: remove-legacy-folder

---

entry: 1
kind: approval
record: plan-ledger
plan: remove-legacy-folder
action: planning
route: plan written
date: 2026-12-12
session: 01a26a99-ae52-71bd-b4af-de1112027910
authority: Appprove
base: 47cfcb765
summary: Delete the old kit's copy from the project
approved: meaning
checked: 2026-12-12T14:26:43.594Z
recorded: 2026-12-12T14:26:50.263Z

## Approved
The Meaning part of plans/remove-legacy-folder/plan.md as checked (fingerprint 9a776b6c9457).
## Shown to the owner
### How it will be built



### The ratings

- Risk: low: Reverting one commit restores every file, the check and the first clone show anything missed, and nothing that runs reads the copy.
- Openness: low: One obvious answer: delete the copy and correct the four sentences that point at it.
- Reach: low: One part which nothing uses: no command, check or test reads it, so removing it adds no reach.

After your yes: a planner writes the tasks and has them built by a worker; the result is checked, merged and published as the project's policy says, and you get a report. You are not asked again unless the plan needs something you did not approve.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- It is built by a worker you can see, checked, merged and published as the project's policy says; no further ask is made.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): a worker builds it now, it is checked, merged and published as the project's policy says, and you get a report.
2. Approve and hold: your yes is recorded and nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
- no-released-text-describes-the-keys-of-c-20261209 · No released text describes the keys of `check` in `govkit.yaml`: the default settings file points to `govkit/design.md`, which does not name them, and `govkit/docs/` is not released (open when the Meaning was checked)
- a-project-s-govkit-yaml-accepts-rules-fo-20261209 · A project's govkit.yaml accepts rules for an action that does not exist, so a typo in an action's name is never reported (open when the Meaning was checked)
- the-skill-md-error-table-row-for-check-r-20261208 · The SKILL.md error-table row for `check-refused` does not list the "neither finished nor parked" and "called finished" refusals, and the `unreadable-spec` row omits headings, repeated titles and scenarios outside a requirement (open when the Meaning was checked)
- release-when-the-kit-s-check-fails-name-20261208 · release: when the kit's check fails, name the failing tests instead of printing only the end of the log (open when the Meaning was checked)
- windows-change-approval-does-not-recogni-20261207 · Windows change approval does not recognise govkit changes (open when the Meaning was checked)
- project-check-runs-without-installed-dep-20261207 · Project check runs without installed dependencies; say so (open when the Meaning was checked)
- follow-ups-filed-by-the-move-are-labelle-20261207 · Follow-ups filed by the move are labelled 'seen in direct work' (open when the Meaning was checked)
- a-project-updated-to-a-release-that-know-20261207 · A project updated to a release that knows `intake` and `profiles` cannot be read by an older kit; the same holds for any new key in `govkit.yaml`, because the reader refuses unknown keys (open when the Meaning was checked)
- a-change-to-the-move-helper-landed-while-20261207 · A change to the move helper landed while another project's move was in flight and changed what that move needs; improvements the owner approved were left out while the report said all were done (open when the Meaning was checked)
- when-the-fifth-project-has-moved-from-th-20261206 · When the fifth project has moved from the old kit, remove the move skill's folder, its tests and the requirement that describes the move (open when the Meaning was checked)
- the-project-settings-reader-has-no-test-20261206 · The project settings reader has no test of its own (open when the Meaning was checked)
- the-move-s-survey-could-list-every-place-20261206 · The move's survey could list every place that names a path under `openspec/`, `roadmaps/` or `improvements/`, and names of the old kit in capitals (open when the Meaning was checked)
- the-move-from-the-old-kit-carries-a-proj-20261206 · The move from the old kit carries a project's old model choices into its govkit settings (open when the Meaning was checked)
- git-store-mjs-and-install-mjs-now-import-20261206 · git-store.mjs and install.mjs now import each other (open when the Meaning was checked)
- finish-gives-no-account-of-what-it-alrea-20261206 · `finish` gives no account of what it already did when a later step fails (after the branch commit, the records or some renames), unlike `apply` (open when the Meaning was checked)
- an-update-skips-a-project-whose-main-che-20261206 · An update skips a project whose main checkout has a running agent, not only a change with one (open when the Meaning was checked)

---

entry: 2
kind: evidence
record: plan-ledger
plan: remove-legacy-folder
action: execute
route: delivered
date: 2026-12-12
session: 01a26a99-ae52-71bd-b4af-de1112027910
authority: none needed
base: e74cf90a0
summary: The old kit's copy is deleted (199 files) and the four sentences that pointed at it are gone from AGENTS.md and README.md.
task: 1
outcome: done
worker: tasks-20261212142700 · deepseek/deepseek-flash

## Done
- `legacy/`: deleted with `git rm -r legacy`, all 199 tracked files. The folder is gone from the worktree and nothing is left under it.
- `AGENTS.md`, "In all work": the bullet "**`legacy/` is material, not rules.** …" is removed whole, so neither the paragraph that called the copy material rather than rules nor the sentence forbidding edits to it remains (1.2).
- `AGENTS.md`, "What is where": the bullet giving `legacy/framework.md` as the old kit's normative text and `legacy/bin/` as its commands is removed (1.3).
- `AGENTS.md`, "What is where", closing bullet: the sentence about which parts of the old kit were removed now reads "The old kit's docs, scripts, other tests and skills are gone; nothing of the old kit is left in the project." It no longer names a folder that is not there (1.4).
- `README.md`: the "## The old kit" section (heading plus its two-line body) is removed; the file now ends with the kit-folder list (1.5).
- Diff: 199 deletions, 2 modified files, 2 insertions and 25 deletions in the two edited files. Nothing committed.
- Documentation: not applicable: no document's reader or point changes beyond the removals above; the task names no document to write.

## Proof observed
- `git ls-files | grep -c '^legacy/'` printed `0` (grep exit 1) — passed.
- `grep -rn 'legacy/' AGENTS.md README.md` printed nothing (exit 1) — passed.
Both were run after the last edit, once.

## Differs from the task
No.

## Actions that needed a yes
none

## What could be improved
- The audit inventories still cite the old kit's paths, which no longer exist · why: `govkit/audit/questions.md` and `govkit/audit/rules-evidence.md` name `legacy/framework.md`, `legacy/bin/…` and `legacy/schema/…` as where each fact was read, and those paths cannot be followed now · seen: grepping the repository outside `legacy/` for `legacy/` · for: distribution

## Findings
none
