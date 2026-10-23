# Change Review

## Round 1 — first delivery at 0e342d2b

- **Entry provenance:** automatic. Execute-to-Review session handoff launched
  with the owner's approval: "I'm gonna confirm the meaning and standalone
  route, and then you can please route this to Opus 5 Low."
- **Placement:** branch `change/scope-handoffs-and-number-sessions`, worktree
  for workspace `wks_e701b9d44fab7b06`. Review baseline `f7a4393d`; delivered
  tip `0e342d2b` (`647723d8` delivery plus a records-only successor), clean.
- **Coverage:** `new` (first delivery). Stage 1 isolated and read-only,
  through the helper (`pi-reviewer`, `claude-bridge/claude-opus-5-5`, low;
  requested equals observed). Session `#3 review change [13c3177e]`. The
  result had its markers and Limitations section, so it is usable.
- **Readiness:** tasks 9/9 (CLI), `openspec validate --strict` valid,
  `tests/session-handoff.test.mjs` 42/42, `git diff --check` clean.

### Findings

- **Review Finding 1 (blocking, possible plan change):** `nextSessionNumber`
  runs `realpath` on every listed entry inside one `try`. One entry whose cwd
  no longer exists, from any workspace, removes the number from every launch.
  Worktrees of completed changes are routinely removed, but their sessions
  stay listed under `--all`, so numbering would quietly stop for good. The
  code and its test follow design D3 ("an entry can't be resolved → proceed
  without a number"), so the defect is in the plan. Live check: 23 listed
  entries, none with a missing cwd today. The risk is credible but not yet
  present.
  - **Suggested correction:** D3 and the matching test treat an entry that
    can't be resolved as a non-match. The fallback stays only for a listing
    that fails or isn't an array. The accepted spec text ("fails or cannot be
    read") already permits this.
  - **Route:** Plan Review Stage 2 dispositions it (Change Update → Plan
    Review → Change Execute → this Change Review). Not dispositioned here.
- **Review Finding 2 (with Finding 1):** the Bounded launch recovery text in
  `harness-workspaces.md` gives only "if the listing fails" as the fallback
  condition. It must state the fallback conditions that Finding 1's
  disposition settles.
- **Checked without finding:** the D1 sentences (meaning and placement), the
  title format and `shorten-label` retry, test coverage of task 2.3, and the
  evidence record's honesty.

### Result

Not acceptance ready. Human Acceptance 1 is held until the delivery is stable.
