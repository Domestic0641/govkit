# Change Review

## Round 1

- **Entry:** automatic, from Change Execute (`execute:` commit `3d2d8a66`,
  plan baseline `9c89b12d`).
- **Placement:** branch `change/guide-review-dispatch-refusals` in the
  planner session, tree clean.
- **Rounds:** first Change Review round.
- **Coverage:** `new` (first complete delivery). **Rigor:** Focused.
- **Stage 1 mode:** isolated, read-only.
- **Preflight checks:**
  - `openspec validate --strict`: valid.
  - Session-handoff tests: 67 pass, 0 fail.
  - Practice archive in this worktree: `setup-failed`, caused by the ignored
    local `evidence/live/` files (`.gitignore:10`).
  - Practice archive from a clean clone of `3d2d8a66`: `passed`, with no
    paths.

### Stage 1 result

- **Reviewer:** Paseo session `6aa0e67c`, `pi-reviewer`, isolated and
  read-only. The post-check completed. Checkpoint reviewed: `70e96af4`.
- **Findings:** 4 material, plus 2 minor observations.

### Stage 2 assessment (presiding)

| ID | Finding | Check | Decision and remedy |
| --- | --- | --- | --- |
| CR-1 | The live-check proof is missing from the delivered result | Confirmed. `testing-and-evidence.md` § Verdicts requires a compact per-run record in `evidence.md` and forbids committing raw logs; `evidence/live/` is ignored (`.gitignore:10`), so `evidence.md`'s links are dead | Accept. Add a compact record for each of the 3 L1 runs to `evidence.md`: the prompt, the verdict, the recorded round 2 coverage line, the call-log lines (or "no helper calls") and the decisive observations, quoted briefly. Remove the links into `evidence/live/`. Commit no raw files |
| CR-2 | A duplicate option skips the coverage refusal and is labelled `manual` | Reproduced: `start --kind plan --coverage bounded --coverage bounded` gives `duplicate-option: --coverage`, `implementation: manual` | Accept. Record a duplicate as a parse problem rather than throwing. Compute the label from the raw tokens, as D2 specifies. Add a test: the duplicate-coverage case returns `review-coverage-not-isolated` labelled `paseo-review` |
| CR-3 | The change-review step 1 text drops "at Stage 2 routing" | Confirmed at `osgk-change-review/SKILL.md:216` | Accept. Restore "at Stage 2 routing" as D3 specifies, and correct `evidence.md`'s reconciliation statement |
| CR-4 | Task 3.1 is ticked although its check failed | Confirmed in `evidence.md` § 3.1 | Accept. Record the 11 `agent-action-runtime` failures as a proof limitation (they also fail at base `9c89b12d`; this change doesn't touch that file), not as a pass. Leave the tick only with that limitation stated. Confirm the link and anchor checks pass and record the result |
| Minor | Overlong lines in the edited passages | Cosmetic | Rewrap to match the surrounding text while making CR-3 |
| Minor | `--request-file` merge is untested | Not part of the plan's proof | Record only; no action |

- **Outcome:** implementation and evidence corrections inside the reviewed
  plan. No plan or protected-meaning change, and no owner decision needed.
- **Route:** a new Change Execute session. Its delivery returns here for
  round 2, which is `bounded` and context-integrated.

## Round 2

- **Entry:** automatic, from Change Execute (`execute:` commit `0c4fa516`,
  previous reviewed delivery `72084442`).
- **Rounds:** second round. **Coverage:** `bounded` (round 1 corrections
  only). **Rigor:** Focused. **Stage 1 mode:** context-integrated, in this
  session.

### Stage 1 result (context-integrated)

- **CR-1:** `evidence.md` § 4.2 has a compact record for each run, with the
  prompt, the recorded coverage line, the call-log facts and the verdict.
  There are no links into `evidence/live/` and no raw files are committed.
  Resolved.
- **CR-2:** reproduced the fix.
  - `--coverage bounded --coverage bounded` gives
    `review-coverage-not-isolated`, labelled `paseo-review`.
  - A duplicate `--round` gives `duplicate-option`, labelled `paseo-review`.
  - `profile --kind plan --zz` gives `unknown-option`.
  - New tests cover the duplicate cases. Resolved.
- **CR-3:** "at Stage 2 routing" is restored in `osgk-change-review` step 1,
  and the passages are rewrapped. Resolved.
- **CR-4:** § 3.1 says the check does not fully pass. The 11 pre-existing
  failures are stated as a limitation, and the link and anchor checks pass
  (5/5). Resolved.
- **Checks:**
  - `openspec validate --strict` is valid.
  - Session-handoff tests: 67 pass, 0 fail.
  - `git diff --check` is clean.
  - The diff touches only Impact paths.
- **New findings:** none.

### Stage 2

- **Outcome:** acceptance ready.
- **Carried limitations:**
  - The refusal path was not exercised live.
  - There is one fixture and one model pair.
  - The 11 pre-existing `agent-action-runtime` failures remain.
- **Next:** Human Acceptance.

## Human Acceptance

- **Owner, 2026-10-28:** "Accept and complete". This accepts the delivery at
  `0f33f0e2`, including the limitations listed under Round 2 Stage 2, and
  approves Change Complete in a fresh session.
