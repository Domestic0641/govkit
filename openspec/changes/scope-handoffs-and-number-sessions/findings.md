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

## Round 2 — correction delivered at e42462d2

- **Entry provenance:** automatic. Execute-to-Review in the Execute session,
  after the Plan Review round 2 stable result at `1da2a1b1`. Owner approval:
  "I'm gonna confirm the meaning and standalone route, and then you can
  please route this to Opus 5 Low."
- **Placement:** branch `change/scope-handoffs-and-number-sessions`, clean at
  `e42462d2`. Review baseline `1da2a1b1`; merge base with `main` `dcd9b07b`.
- **Coverage / rigor:** `bounded` (returned after a review correction; no
  reason to treat it as effectively new). Stage 1 context-integrated, in the
  Execute session. No security, data or publication factor.
- **Readiness:** tasks 9/9 (CLI, no nested task incomplete); `openspec validate
  --strict` valid; `git diff --check` clean.
- **Practice archive:** `merge-conflict` against `main` (`262e77af`) on
  `openspec/specs/governed-work/spec.md` only, as in Plan Review round 2.
  This is reported only. It is caused by `main` moving, not by this delivery,
  and Change Complete still stops on it.

### Stage 1

- **Review Finding 1 (resolved):** `nextSessionNumber` now resolves each
  entry's `cwd` in its own `try`; a missing, null or unresolvable `cwd` is a
  non-match. Only a failed or non-array listing returns no number. This
  matches D3 and task 2.2 word for word.
- **Review Finding 2 (resolved):** Bounded launch recovery states that
  sessions whose cwd can't be resolved are not counted and that the title is
  `<workflow> [<marker>]` when the listing fails or can't be read.
- **Independent checks at `e42462d2`:** `node --test
  tests/session-handoff.test.mjs` 43/43, including the new test (matching,
  nonexistent, missing and null `cwd` give `#2`). Full suite: 311 pass, 2
  skipped, 1 fail (`agent-action-runtime.test.mjs`, a missing
  `@earendil-works/pi-coding-agent` package unrelated to this change).
- **Scope:** the diff since `1da2a1b1` touches `launch.mjs`, the test file,
  one `harness-workspaces.md` sentence, `tasks.md` and `evidence.md` only.
  Unchanged paths keep their Round 1 verdict: the D1 sentences, the title
  format and `shorten-label`, and Automated Evidence 4.
- **Minimum sufficiency:** one inner `try`/`catch` in the existing loop and
  one test; no added state or generality.
- **`skip_specs` / archive applicability:** the delivered behaviour is within
  the accepted spec text, and the spec is unchanged.

### Stage 2

- **No new findings.** No possible plan change.
- **Result:** acceptance ready. Automated Evidence 1–4 are verified. Human
  Acceptance 1 is pending the owner's answer and is not inferred.
