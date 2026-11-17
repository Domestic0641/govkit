# Evidence: design-planner-session-and-launches

Short names: W is `roadmaps/action-framework-conversion/workspace/`, K is
`openspec-kit2/`, C is this change folder. Captured outputs are under
`C/evidence/`.

## 1. Start state and collected inputs

### 1.1 Start state

Checked 2026-11-16 by the first Execute orchestrator (Pi,
`claude-bridge/claude-opus-5-5`, medium), at `1aaac999`.

- **Models:** `paseo provider models pi` lists
  `claude-bridge/claude-opus-5-5` and `claude-bridge/claude-fable-5-2`.
  No model is missing.
- **Lifecycle roles:** `node .openspec-kit/bin/session-handoff.mjs profile`
  resolves, from the change overlay `C/model-roles.yaml` (layer `change`),
  setting `ask-on-escalation`:

  | Query | Role | Pair |
  |---|---|---|
  | `--entry osgk-change-execute` | `worker` | `claude-bridge/claude-opus-5-5`, medium |
  | `--entry osgk-change-complete` | `completer` | `claude-bridge/claude-opus-5-5`, medium |
  | `--kind plan` | `plan-reviewer` | `claude-bridge/claude-opus-5-5`, high |
  | `--kind change` | `change-reviewer` | `claude-bridge/claude-opus-5-5`, high |
  | `--entry osgk-plan-review` (planner, extra check) | `planner` | `claude-bridge/claude-fable-5-2`, high |

  All match design D1.
- **Worktree:** clean on `change/design-planner-session-and-launches`.
  Merge base with `main` is `137ebaa3` (the plan's base). `main` is at
  `b6a4ecc3`, which the proposal records as touching none of this change's
  inputs.
- **OpenSpec preflight:** `openspec-preflight.mjs --change
  design-planner-session-and-launches` returned `ready`, OpenSpec 1.14.1,
  Doctor healthy with no warnings.

### 1.2 Execution authority

- **Owner approval:** "approve", owner, 2026-11-16, to the protected
  planning meaning kept word for word in `C/confirmed-meaning.md`. Its
  section "What 'approve' starts" says Change Execute starts automatically
  once Plan Review returns the plan stable, unless the owner says "plan
  only". The owner did not say "plan only".
- **Plan Review:** round 3 of `C/plan-review.md` records "The plan is
  stable" at reviewed commit `78031551`. This session started at
  `1aaac999`, which adds only that review record; the plan is unchanged.
- **Task files** at `78031551`, all unchanged at `1aaac999`, with their
  design D1 pairs:

  | Task file | Sitting | Pair |
  |---|---|---|
  | `C/sittings/s1-drafting.md` | S1 | `claude-bridge/claude-fable-5-2`, high |
  | `C/sittings/f1-owner-answers.md` | F1 (if needed) | `claude-bridge/claude-fable-5-2`, high |
  | `C/sittings/s2-audit.md` | S2 | `claude-bridge/claude-opus-5-5`, high |
  | `C/sittings/f2-audit-fixes.md` | F2 (if needed) | `claude-bridge/claude-fable-5-2`, high |

- **No per-launch question.** None is asked before any launch (design
  D2): the launch setting is `ask-on-escalation` (confirmed by `profile`
  in 1.1), and the owner's confirmed plan names every sitting, its task
  file and its model. Each launch declares its task file as agent-written
  (`--task-source agent`).

### 1.3 Base checks

At `1aaac999` (tree of base `137ebaa3` plus planning files only):

- From K, `node bin/check-framework.mjs`: exit 0, 41 `ok` lines. As
  expected.
- From K, `node bin/check-server.mjs`: exit 0, last line `0 problems`. As
  expected.
- `node C/bin/collect-session-inputs.mjs --drafts-problems`: exit 0,
  8 actions and 5 problems (four on `idea.intent`, one on the follow-ups
  template), all from A6a's drafts. As expected. Saved as
  [`evidence/drafts-problems-base.txt`](evidence/drafts-problems-base.txt).

### 1.4 Sitting 0: session inputs

`node C/bin/collect-session-inputs.mjs` (no option) at `1aaac999`: exit 0.
It wrote `README.md`, `rows.md`, `mentions.md` and `sources.md` in
`W/conversion/sessions/`, committed as `cb2d6f87` "A6b sitting 0: session
inputs" (no whitespace finding from `git diff --cached --check`).

Counts, from the run and `--dry-run`, against design D3: all equal, no
difference to record.

| What | D3 | Observed |
|---|---|---|
| Rows | 34 (frame 21, planning 2, drift 9, register 2) | 34 (21, 2, 9, 2) |
| Mentions | 31 (adopted/drafted 9, background 22) | 31 (9, 22) |
| Sources | 37, 30 changed, 12 since `2a15af7a` | 37, 30, 12; none missing |
| Changed kit files outside the list | 0 | 0 |
| Changes archived in range | 26 | 26 |
| Ledger rows, `command:session-launch` | 85 | 85 (frame 58, review 15, execute 5, change 3, complete 3, planning 1) |
| Ledger rows, `command:worktree` | 57 | 57 |
| Ledger rows, `command:branch-cleanup` | 39 | 39 |

## 2. Drafted session design (S1)

### 2.1 S1 launch

- **Before (D2 step 1):** records committed as `4aa65c57`
  "design-planner-session-and-launches: execute records before S1";
  worktree clean. **B = `4aa65c57`.**
- **Command** (Bash time limit 700 s):

  ```sh
  node .openspec-kit/bin/session-handoff.mjs start --work \
    --task-file openspec/changes/design-planner-session-and-launches/sittings/s1-drafting.md \
    --model claude-bridge/claude-fable-5-2 --thinking high --task-source agent \
    --approval "approve (owner, 2026-11-16, to the protected planning meaning of design-planner-session-and-launches, which names this sitting and its model and approves execution after stable Plan Review); task file as reviewed at 78031551"
  ```

- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (classification `started`, no correction), session
  `0ce2a728-3cbe-4f81-968f-252fed43df7d`, workspace
  `wks_4f060d5a5b5fa612`, requested `pi` /
  `claude-bridge/claude-fable-5-2` / high.
- **Observed pair** (`paseo inspect --json`): provider `pi`, model
  `claude-bridge/claude-fable-5-2`, thinking `high`, cwd this worktree.
  Matches D1.
- No per-launch question was asked (see 1.2).

### 2.2 S1 wait, check and close

- **Wait:** one `paseo wait <id> --timeout 3300 --json`; it returned
  `idle` within the first call. No relaunch.
- **Commits after B**, in order: `01a3f590` S1 drift, `58ca474c` S1
  drafts, `a777fdfa` S1 mapping, `4f3c7cd0` S1 rows, `b88c7828` S1 owner
  sheet, `3ae36663` S1 plain language, `61fdbb96` S1 done (last). As
  expected.
- **Files** (`git diff --name-only 4aa65c57 61fdbb96`): `W/STATUS.md`,
  `W/conversion/sessions/{drift,for-owner,mentions,progress,rows}.md`,
  `W/drafts/sessions.md`, `W/drafts/sessions.mapping.md`. Only permitted
  paths.
  - `W/drafts/sessions.md` has `# Rules`, `# Commands` and
    `# Harness adapters`.
  - `for-owner.md` has the four parts of D6: "How it works for you"
    (eight scenarios), "What you no longer do by hand", "Questions for
    the owner" (six questions, Q1 to Q6) and an empty "Owner answers".
  - `progress.md` has S1's section, its "Rewrite coverage" table (step 6)
    with a row for each of the five targets, and "Handoff note (S1)".
  - `W/STATUS.md`: one added section, "Sessions, launches and cleanup
    drafted (2026-11, roadmap item A6b)", and no removed line.
- **Worktree:** clean.
- **`--check`:** exit 0; `rows` 34, `mentions` 31, `changedSources` 30,
  `changedPaths` 24; no failure in `rows`, `mentions`, `neutral`, `drift`
  or `scope`.
- **Front end:** from K, `check-framework.mjs` exit 0 with 41 `ok`;
  `check-server.mjs` exit 0, last line `0 problems`.
- **`--drafts-problems`:** 8 actions, 5 problems, identical to the base
  file. Saved as
  [`evidence/drafts-problems-after-s1.txt`](evidence/drafts-problems-after-s1.txt).
  `W/drafts/sessions.md` holds rules and one command, no action card, so
  the action count is unchanged.
- **Whitespace (noted for task 6.1):** `git diff --check 4aa65c57
  61fdbb96` finds one blank line at the end of
  `W/conversion/sessions/for-owner.md`. D2's whitespace normalization
  covers it; it runs before the delivery checks (task 6.1).
- **What S1 reported** (from its final message; the check above rests on
  commits and files): 47 rows placed (34 collected and `SD1` to `SD13`:
  42 drafted, 4 held text, 1 retired); 31 mentions (9 replaced, 22
  background); 22 held items `H-S1` to `H-S22`; six clause tables. S1
  also disclosed one wrong sentence in its own `progress.md`, step 7: it
  says the second check run differed in `changedPaths`, but the two runs
  were identical. The orchestrator writes no sitting text and left it as
  is. It is listed here for S2 and Change Review.
- **Close:** `paseo ls --all --json` showed the session `idle`;
  `paseo archive 0ce2a728-3cbe-4f81-968f-252fed43df7d --json` returned
  `archived` at 2026-11-16T19:03:38Z; `paseo inspect` confirms
  `Archived: true`.

## 3. Owner's read applied

### Execute escalation: owner's read (design D6)

- **Unmet condition:** tasks 3.2 onward need the owner's answers to the
  owner's sheet. The plan requires them before the audit (design D6), and
  Change Execute may not ask the owner. This is a missing prerequisite under
  Change Execute's stopping rule. It is planned, not a failure.
- **The sheet:** `W/conversion/sessions/for-owner.md`, as last written at
  `3ae36663` ("S1 plain language") and unchanged at `61fdbb96` ("S1
  done"). It has parts 1 to 3 for the owner (eight scenarios, "What you
  no longer do by hand", and questions Q1 to Q6, each with a
  recommendation; S1 names no conflict with the confirmed meaning) and an
  empty "Owner answers".
- **No independent work remains.** S2's audit, F1 and F2 follow the read,
  and part 9 of the audit checks the owner's answers. Tasks 6.1 to 6.4
  check the final text, so they come after those sittings.
- **What the planner does next** (design D6, steps 2 to 4): add a section
  with this heading to `C/plan-review.md`, present parts 1 to 3 of the
  sheet to the owner, record the answers word for word, sort each answer
  (no change, text change or meaning change), and record the result. If
  no answer is a meaning change, launch a fresh Change Execute session to
  resume at task 3.2.
- **Handoff:** `node .openspec-kit/bin/session-handoff.mjs start --entry
  osgk-plan-review --note "Execute escalation: owner's read (design D6)"`,
  run after this record is committed.

### 3.2 Owner's answers copied

Second Execute orchestrator (Pi, `claude-bridge/claude-opus-5-5`,
medium), started by Plan Review's launch at `4c6dc1a6`.

- **Prerequisite (design D8):** `C/plan-review.md` has the section
  "Execute escalation: owner's read (design D6)" with the owner's three
  messages word for word ("Owner's answers", "Owner's reply to the
  proposed correction", "Owner's confirmation"), the sorting A1 to A12,
  and a Result: "Prerequisite supplied; plan corrected and stable at
  `41a9751c`". No meaning change is left open: C1 to C3 are confirmed and
  in the plan, and Q1 is answered. `git diff 41a9751c 4c6dc1a6` changes
  only `C/plan-review.md`, so the plan is the reviewed one.
- **Copy:** the three messages, in order, each with its date
  (2026-11-16) and its subsection, extracted mechanically from the
  `~~~~text` blocks of that section and appended under "Owner answers"
  of `W/conversion/sessions/for-owner.md`. Nothing else in the file
  changed (the diff adds 31 lines and removes none).
  The blank line that ended the file (noted in 2.2) now separates the
  heading from the first message, so `git diff --check` finds nothing.
- **Commit:** `29a62a25` "A6b owner read: answers".

### 3.3 F1: owner's answers and corrections

F1 runs: the planner sorted four text changes (A3, A8, A10, A11) and
three confirmed meaning changes (C1 to C3), with Q1 answered.

- **Before (D2 step 1):** records committed as `9812654d`
  "design-planner-session-and-launches: execute records before F1";
  worktree clean. **B = `9812654d`.**
- **Command** (Bash time limit 700 s):

  ```sh
  node .openspec-kit/bin/session-handoff.mjs start --work \
    --task-file openspec/changes/design-planner-session-and-launches/sittings/f1-owner-answers.md \
    --model claude-bridge/claude-fable-5-2 --thinking high --task-source agent \
    --approval "approve (owner, 2026-11-16, to the protected planning meaning of design-planner-session-and-launches, which names this sitting and its model and approves execution after stable Plan Review); task file as reviewed at 41a9751c"
  ```

- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (classification `started`, no correction), session
  `b78b827a-42d0-44da-8d51-f8504e36e916`, workspace
  `wks_4f060d5a5b5fa612`, requested `pi` /
  `claude-bridge/claude-fable-5-2` / high.
- **Observed pair** (`paseo inspect --json`): provider `pi`, model
  `claude-bridge/claude-fable-5-2`, thinking `high`, cwd this worktree.
  Matches D1. No per-launch question was asked (see 1.2).
- **Wait:** one `paseo wait <id> --timeout 3300 --json`; it returned
  `idle` within the first call. No relaunch.
- **Commits after B**, in order: `ab943899` F1 rules, `914cfafc` F1 held
  text, `bf296a76` F1 owner answers (last). As expected.
- **Files** (`git diff --name-only 9812654d bf296a76`): `W/STATUS.md`,
  `W/conversion/sessions/{for-owner,progress,rows}.md`,
  `W/drafts/sessions.md`, `W/drafts/sessions.mapping.md`. All inside
  F1's list (and S1's). Every `W/STATUS.md` hunk lies inside the A6b
  section. "Owner answers" of `for-owner.md` is byte-identical to
  `29a62a25`, and is still the file's last part.
- **Worktree:** clean. `git diff --check 9812654d bf296a76`: no finding.
- **`--check`:** exit 0; `rows` 34, `mentions` 31, `changedSources` 30,
  `changedPaths` 25; no failure in any of the five sections.
- **Front end:** from K, `check-framework.mjs` exit 0 with 41 `ok`;
  `check-server.mjs` exit 0, last line `0 problems`.
- **`--drafts-problems`:** identical to the base file (8 actions, 5
  problems). Saved as
  [`evidence/drafts-problems-after-f1.txt`](evidence/drafts-problems-after-f1.txt).
- **Handoff note** (`progress.md`, "Handoff note (F1)"): names each of
  A1 to A12 and where it was applied; none is left unapplied (A4 is
  recorded, not designed, as D5 says). F1's four rows are in "Rewrite
  coverage" (the rule text, the held text, the mapping's prose, the
  sheet above "Owner answers", and the A6b section of `W/STATUS.md`,
  kept).
- **Conflict with the confirmed meaning as corrected:** none named. The
  note lists five drafting decisions for S2 to judge: A3 reports the
  ledger's ticks rather than "committed" work; `change.execute` becomes
  `Context: same` with profile `executor`, which changes the last clause
  of the owner's Q7 answer of 2026-11-09 and is shown on the sheet;
  `send` reaches a session its caller started; step 8 of
  `review.planning` also holds for an unmet recorded dependency; and one
  new owner question, N1. The orchestrator does not judge them. They are
  listed here for S2 (part 5) and Change Review.
- **Close:** `paseo ls --all --json` showed the session `idle`;
  `paseo archive b78b827a-42d0-44da-8d51-f8504e36e916 --json` returned
  `archived` at 2026-11-16T20:25:14Z; `paseo inspect` confirms
  `Archived: true`.

## 4. Independent audit (S2)

### 4.1 S2 launch

- **Before (D2 step 1):** records committed as `d6d18252`
  "design-planner-session-and-launches: execute F1 recorded; records
  before S2"; worktree clean. **B = `d6d18252`.**
- **Command** (Bash time limit 700 s), a new session:

  ```sh
  node .openspec-kit/bin/session-handoff.mjs start --work \
    --task-file openspec/changes/design-planner-session-and-launches/sittings/s2-audit.md \
    --model claude-bridge/claude-opus-5-5 --thinking high --task-source agent \
    --approval "approve (owner, 2026-11-16, to the protected planning meaning of design-planner-session-and-launches, which names this sitting and its model and approves execution after stable Plan Review); task file as reviewed at 41a9751c"
  ```

- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (classification `started`, no correction), session
  `cd59fafc-aa4b-4930-97a0-11fc49beb460`, workspace
  `wks_4f060d5a5b5fa612`, requested `pi` /
  `claude-bridge/claude-opus-5-5` / high.
- **Observed pair** (`paseo inspect --json`): provider `pi`, model
  `claude-bridge/claude-opus-5-5`, thinking `high`, cwd this worktree.
  Matches D1. No per-launch question was asked (see 1.2).

### 4.2 S2 wait, check and close

- **Wait:** one `paseo wait <id> --timeout 3300 --json`; it returned
  `idle` within the first call. No relaunch.
- **Commits after B:** one, `57a88843` S2 audit. As expected.
- **Files** (`git diff --name-only d6d18252 57a88843`):
  `W/conversion/sessions/audit.md` (new), `for-owner.md` and
  `progress.md`. Only permitted paths.
  - `for-owner.md`: added lines only, one question N2 under "Questions
    for the owner" › "Open". Nothing else changed.
  - `progress.md`: S2's two rows in "Rewrite coverage" (part 10 of
    `audit.md`; the question N2) and one "Handoff note (S2)".
  - `audit.md`: parts 1 to 10 of design D7, with replays (a) to (g) in
    part 4.
- **Worktree:** clean. `git diff --check d6d18252 57a88843`: no finding.
- **`--check`** (rerun by the orchestrator): exit 0, no failure in any
  of the five sections.
- **Items** (part 10): **12, of which 4 material and 8 minor.**
  - Material: SA-1 (drafted templates in `W/drafts/templates/` still ask
    for a separate execution approval, with no held item); SA-2 (H-S10
    deletes the remote branch on the local-only route); SA-3 (H-S9's
    wording keeps the branch that decision 2 removes); SA-4 (where the
    change's planner session works once the worktree exists; an owner
    decision, added as N2).
  - Minor: SA-5 to SA-12 (the record of "start the plan" after "plan
    only"; R2362/R2311h exclusion; SD8; SD7; a Claude Code stall-check
    line; "another session" wording in eleven route rows; a garbled
    `M-BM-7` in `for-owner.md`; "role" for "profile" on the sheet).
  - S2's note asks F2 to update the sheet's opening, which still says
    "One new question, N1".
- **Close:** `paseo ls --all --json` showed the session `idle`;
  `paseo archive cd59fafc-aa4b-4930-97a0-11fc49beb460 --json` returned
  `archived` at 2026-11-16T20:49:51Z; `paseo inspect` confirms
  `Archived: true`.

## 5. Audit list fixed (F2)

### 5.1 F2: the audit's list

F2 runs: part 10 of `audit.md` lists 12 items.

- **Before (D2 step 1):** records committed as `73baa882`
  "design-planner-session-and-launches: execute S2 recorded; records
  before F2"; worktree clean. **B = `73baa882`.**
- **Command** (Bash time limit 700 s):

  ```sh
  node .openspec-kit/bin/session-handoff.mjs start --work \
    --task-file openspec/changes/design-planner-session-and-launches/sittings/f2-audit-fixes.md \
    --model claude-bridge/claude-fable-5-2 --thinking high --task-source agent \
    --approval "approve (owner, 2026-11-16, to the protected planning meaning of design-planner-session-and-launches, which names this sitting and its model and approves execution after stable Plan Review); task file as reviewed at 41a9751c"
  ```

- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (classification `started`, no correction), session
  `741ebeef-3821-4f4f-a1cf-b4a641ec4d5f`, workspace
  `wks_4f060d5a5b5fa612`, requested `pi` /
  `claude-bridge/claude-fable-5-2` / high.
- **Observed pair** (`paseo inspect --json`): provider `pi`, model
  `claude-bridge/claude-fable-5-2`, thinking `high`, cwd this worktree.
  Matches D1. No per-launch question was asked (see 1.2).
- **Wait:** one `paseo wait <id> --timeout 3300 --json`; it returned
  `idle` within the first call. No relaunch.
- **Commits after B:** one, `8e6898e6` F2 fixes. As expected.
- **Files** (`git diff --name-only 73baa882 8e6898e6`): `W/STATUS.md`,
  `W/conversion/sessions/{for-owner,progress,rows}.md`,
  `W/drafts/sessions.md`, `W/drafts/sessions.mapping.md`. All inside
  S1's list; `audit.md` unchanged. Every `W/STATUS.md` hunk lies inside
  the A6b section. "Owner answers" is byte-identical.
- **Worktree:** clean. `git diff --check 73baa882 8e6898e6`: no finding.
- **`progress.md`:** each of SA-1 to SA-12 has one result ("The result
  for each item of the audit's list" and "Handoff note (F2)"); F2's five
  rows are in "Rewrite coverage". The note says the audit was found
  wrong on no item, and names five fixes that go a little beyond the
  audit's words, for Change Review.
  - **Fixed:** SA-1, SA-2, SA-3 (material); SA-5 to SA-12 (minor).
  - **Not fixed, sent to `for-owner.md`:** **SA-4 (material)**, as owner
    question N2, because either answer changes how the owner works.
- **`--check`:** exit 0; `rows` 34, `mentions` 31, `changedSources` 30,
  `changedPaths` 27; no failure in any of the five sections.
- **Front end:** from K, `check-framework.mjs` exit 0 with 41 `ok`;
  `check-server.mjs` exit 0, last line `0 problems`.
- **`--drafts-problems`:** identical to the base file (8 actions, 5
  problems). Saved as
  [`evidence/drafts-problems-final.txt`](evidence/drafts-problems-final.txt).
- **Close:** `paseo ls --all --json` showed the session `idle`;
  `paseo archive 741ebeef-3821-4f4f-a1cf-b4a641ec4d5f --json` returned
  `archived` at 2026-11-16T21:06:33Z; `paseo inspect` confirms
  `Archived: true`.
- **Result:** a material item that F2 reports as not fixed (SA-4). Under
  design D8 and task 5.1 it goes to the planner, and no further sitting
  runs. See "Execute escalation: SA-4 not fixed (design D8)" below.

### Execute escalation: SA-4 not fixed (design D8)

- **Blocker:** audit item SA-4 (material, replay gap): the drafts never
  say where a change's planner session works once the change's worktree
  exists, nor what happens to a session working in the worktree when the
  integration removes it. F2 did not fix it and sent it to the owner as
  question N2 in `W/conversion/sessions/for-owner.md` ("Questions for the
  owner" › "Open"), with S2's recommendation. Design D8: "a material
  item that F2 reports as not fixed … goes to the planner, which takes it
  to the owner, and no further sitting runs in this change without the
  owner's decision." It is a planned stop, not a failed attempt; no
  correction was tried, because the orchestrator writes no draft wording
  and F2 runs once.
- **State of the text:** `8e6898e6` "F2 fixes". All checks pass (5.1).
  The other 11 items are fixed. Until N2 is answered,
  `sessions.cleanup` › "Every removal is guarded" keeps a worktree that a
  running session uses, and reports it.
- **What each answer changes:** the table in `progress.md`, "Handoff
  note (F2)": the recommendation (the planner session stays in the main
  checkout and runs the change's commands inside the worktree) touches
  `sessions.planner-session`, `sessions.launches`, `sessions.cleanup` and
  H-S7; the alternative (a branch of the planner session takes over in
  the worktree) touches those rules plus the launch-approval table.
- **No independent work remains.** Tasks 6.1 to 6.4 record the sitting
  table, the rewrite reconciliation, Automated Evidence 1 to 8 and the
  closing checks on the final text. The final text depends on the
  answer to N2, and on whether a further sitting runs.
- **Options for the planner:**
  1. Bring N2 to the owner. If the answer changes the drafts, the plan
     has no sitting left to apply it (F2 runs once), so a bounded Change
     Update adds one fix sitting for the texts named above, and Plan
     Review returns the plan before Execute resumes.
  2. Judge that N2 may stay open on the owner's sheet for Human
     Acceptance 1, as N1 does, and resume Execute at task 6.1 on the
     current text. A material item then stays open into Change Review.
- **Recommendation:** option 1. SA-4 is material, and D8 sends it to
  the owner before any further sitting. S2's recommendation is a small
  change of four named texts.
- **Handoff:** `node .openspec-kit/bin/session-handoff.mjs start --entry
  osgk-plan-review --note "Execute escalation: SA-4 not fixed (design
  D8)"`, run after this record is committed.

### 5.2 F3: the owner's answers after the audit

- **Prerequisite:** `C/plan-review.md`, "Execute escalation: SA-4 not
  fixed (design D8)", records the owner's answers to N2 and N1, the
  choice of Paseo as one adapter with one workspace for each idea and
  change, and the owner's yes to the fifth work session ("Owner's
  answer", "Owner's choice: A, with a requirement"; "Execution
  authority: Given"). The plan is stable at `aef93267`; the task file is
  unchanged between `aef93267` and `a5e56886`.
- **Before (D2 step 1):** no uncommitted records; worktree clean.
  **B = `a5e56886`.**
- **Command** (Bash time limit 700 s):

  ```sh
  node .openspec-kit/bin/session-handoff.mjs start --work \
    --task-file openspec/changes/design-planner-session-and-launches/sittings/f3-owner-decisions.md \
    --model claude-bridge/claude-fable-5-2 --thinking high --task-source agent \
    --approval "approve (owner, 2026-11-16, to the protected planning meaning of design-planner-session-and-launches, which names this sitting and its model and approves execution after stable Plan Review); owner's answers after the audit (N2, N1, Paseo as one adapter with one workspace for each idea and change) and the owner's yes to the fifth work session F3, recorded in C/plan-review.md section Execute escalation: SA-4 not fixed (design D8); task file as reviewed at aef93267"
  ```

- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (classification `started`, no correction), session
  `4aaca598-1a37-492a-9852-f959344b5f7b`, workspace
  `wks_4f060d5a5b5fa612`, requested `pi` /
  `claude-bridge/claude-fable-5-2` / high.
- **Observed pair** (`paseo inspect --json`): provider `pi`, model
  `claude-bridge/claude-fable-5-2`, thinking `high`, cwd this worktree.
  Matches D1. No per-launch question was asked (see 1.2).
- **Wait:** one `paseo wait <id> --timeout 3300 --json`; it returned
  `idle` within the first call. No relaunch.
- **Commits after B:** one, `4c3ea0c6` F3 owner decisions. As expected.
- **Files** (`git diff --name-only a5e56886 4c3ea0c6`): `W/STATUS.md`,
  `W/conversion/sessions/{for-owner,mentions,progress,rows}.md`,
  `W/drafts/sessions.md`, `W/drafts/sessions.mapping.md`. All inside
  S1's list; `audit.md` unchanged. Every `W/STATUS.md` hunk lies inside
  the A6b section (lines 738 to 907).
- **Owner answers:** the section at B is byte-identical as a prefix of
  the section at `4c3ea0c6`. All eight owner messages quoted in the
  plan-review section are present word for word.
- **Worktree:** clean. `git diff --check a5e56886 4c3ea0c6`: no finding.
- **`progress.md`:** "Sitting F3" › "The result for each point of D5"
  gives a result and place for N2 items 1 to 6, the five points of the
  condition, the parts of point 5, and N1. **No point is "not
  applied".** F3's seven rows are in "Rewrite coverage". Remarks for
  Change Review, as F3 states them:
  - N2 item 4: today's `branch-cleanup` does not fast-forward the
    checkout it is called from; held for A4b and named on the sheet.
  - Condition point 2: an idea has no worktree, so its workers also run
    in the main checkout while they work; stated as a limit.
  - Naming Paseo: no rule, command text or held replacement text names a
    harness (`neutral` passes); the mapping, `rows.md`, `mentions.md`,
    the STATUS section and `progress.md` name Paseo where a locator
    points at the Paseo tables.
  - F3's handoff note lists twelve decisions for Change Review to judge.
- **`--check`:** exit 0; `rows` 34, `mentions` 31, `changedSources` 30,
  `changedPaths` 29; no failure in any of the five sections.
- **Front end** (run by the orchestrator; F3 may not start a server):
  from K, `check-framework.mjs` exit 0 with 41 `ok`; `check-server.mjs`
  exit 0, last line `0 problems`.
- **`--drafts-problems`:** identical to the base file (8 actions, 5
  problems). Saved as
  [`evidence/drafts-problems-after-f3.txt`](evidence/drafts-problems-after-f3.txt).
- **Close:** `paseo ls --all --json` showed the session `idle`;
  `paseo archive 4aaca598-1a37-492a-9852-f959344b5f7b --json` returned
  `archived` at 2026-11-16T22:37:25Z; `paseo inspect` confirms
  `Archived: true`.
- **Result:** F3 passed its check. No further sitting runs.

## 6. Delivery checked

### 6.1 Sitting table

- The A6b section of `W/STATUS.md` already had one row for each sitting
  and each owner's read (0, S1, early read, F1, S2, F2, answers after the
  audit, F3; every planned sitting ran, so no row says "not needed").
  The orchestrator added facts only to the "State" column: the commit ids
  of S1 (first and last), the owner-read copy commit `29a62a25`, F1's
  three commits, F2's commit, F3's commit with its result, and "check
  passed" for each sitting that passed D2 step 5. No other text changed.
- **Whitespace:** `git diff --check $(git merge-base HEAD main)` on the
  workspace and change paths: no finding, so D2's whitespace
  normalization did not run.

### 6.2 Rewrite reconciliation (design D5, "The plain-language pass")

Rows are numbered in the order of the "Rewrite coverage" table in
`W/conversion/sessions/progress.md` (24 rows). Each target's change
history since base `137ebaa3` comes from `git log` on its path.

| Target | Passes (sitting: rows) | Last change to the target | Last pass covers it |
|---|---|---|---|
| `W/drafts/sessions.md` | S1: 1; F1: 6; F2: 13; F3: 18, 19 | `4c3ea0c6` F3 owner decisions | yes, F3 |
| `W/drafts/sessions.mapping.md` | S1: 2, 3; F1: 7, 8; F2: 14, 15; F3: 20, 21 | `4c3ea0c6` F3 owner decisions | yes, F3 |
| `W/conversion/sessions/for-owner.md` | S1: 4; F1: 9; S2: 12; F2: 16; F3: 23 | `4c3ea0c6` F3 owner decisions | yes, F3 |
| The A6b section of `W/STATUS.md` | S1: 5; F1: 10; F2: 17; F3: 24 | `6c612566`, task 6.1's sitting-table facts; before that `4c3ea0c6` | yes, F3; 6.1's table facts need no pass |
| Part 10 of `W/conversion/sessions/audit.md` | S2: 11 | `57a88843` S2 audit | yes, S2 |

- No target was changed by a sitting after its last recorded pass, so
  no stop under design D8.
- `for-owner.md` "Owner answers" was also changed by the orchestrator's
  `29a62a25` and by F3: verbatim owner messages, which the pass does not
  rewrite.
- No whitespace normalization ran (6.1).

### 6.3 Automated Evidence on the final text

The final text is `4c3ea0c6` (F3 owner decisions); no sitting changed it
after that, and task 6.1 added only facts to the STATUS sitting table.
The script's `--check` on it (task 5.2, rerun by the orchestrator) gave
`rows` 34, `mentions` 31, `changedSources` 30, `changedPaths` 29, with
every failure list empty.

#### Automated Evidence 1: Every row has a home

- **Result: pass.** `--check` section `rows`: no failure, on the final
  text. The audit judged every home (parts 1 and 2); its row items SA-6
  and SA-7 were fixed by F2 (5.1), and F3 placed SD8 again as `drafted`
  with a locator (5.2). No wrong home is open.

#### Automated Evidence 2: The drift is accounted for

- **Result: pass.** `--check` section `drift`: no failure; 30 changed
  sources named in `drift.md`, no changed kit file outside the list. The
  audit's drift item SA-8 was fixed by F2. `drift.md` was not changed by
  F2 or F3, so the audit's part 3 result on it is reused.

#### Automated Evidence 3: Every mention has a disposition and every replaced passage a clause table

- **Result: pass.** `--check` section `mentions`: no failure; 31 lines,
  9 replaced and 22 background. The audit's replacement items SA-1 and
  SA-2 were fixed by F2. F3 placed six clauses again in the clause tables
  and recorded each in the mapping (5.2, `progress.md`, "Sitting F3",
  point 5); the audit did not rerun on them (design D8), so Change Review
  checks those six lines.

#### Automated Evidence 4: The interface is harness-neutral and the adapter table is complete

- **Result: pass.** `--check` section `neutral`: no failure on the final
  text, with the Paseo table inside `# Harness adapters`.
- On the final text the orchestrator re-resolved every Pi documentation
  reference in the Pi table: 61 file-and-heading references, all present
  in Pi 1.5.2's installed `docs/` (the audit resolved 44 before F2 and F3
  added lines). Each of the nine operations (`start`, `branch`, `send`,
  `return`, `wait`, `read`, `find`, `label`, `close`) has at least one
  line in the Pi, Claude Code and Paseo tables. The Claude Code table now
  has a stall line (audit item SA-9, fixed by F2).

#### Automated Evidence 5: The design works on paper for real cases

- **Result: pass, with the audit's gaps closed after it.** The audit ran
  replays (a) to (g) on `d6d18252` (part 4). Its gaps became items SA-2,
  SA-3 and SA-5 (fixed by F2) and SA-4 (put to the owner as N2, answered,
  and applied by F3). F3 read replays (c) and (e) against its text and
  reports both gaps closed (`progress.md`, "Sitting F3", "Replays (c) and
  (e), against the text"). The audit does not run again (design D8);
  Change Review checks the final text.

#### Automated Evidence 6: The confirmed meaning and the held items are covered

- **Result: pass.** The audit's part 5 marks every outcome part,
  decision and correction present, present as corrected, or departed
  with a fault item; part 8 settles H-A6b-1 to H-A6b-8, H-L1 and
  design-review items 2, 7 and 8, each with a place. The faults (SA-1 to
  SA-3) were fixed by F2. The owner's answers after the audit are applied
  point by point by F3, none "not applied"; the one line of the confirmed
  meaning that D5 corrects is recorded as departure D7 and on the
  owner's sheet. These are reused from the audit and from F3's record;
  Change Review checks the final text.

#### Automated Evidence 7: Scope held and the front end works

- **Result: pass.**
  - `--check` section `scope`: no failure on the final text
    (`changedPaths` 29, all approved).
  - From K, `check-framework.mjs`: exit 0, 41 `ok`. `check-server.mjs`:
    exit 0, last line `0 problems` (5.2).
  - `--drafts-problems`: 8 actions and the same 5 problems as the base
    file (`evidence/drafts-problems-after-f3.txt` is identical to
    `evidence/drafts-problems-base.txt`).

#### Automated Evidence 8: Each sitting is recorded and the plan is valid

- **Result: pass.** Every sitting ran (S1, F1, S2, F2, F3); none was "not
  needed". Each record (2.1–2.2, 3.3, 4.1–4.2, 5.1, 5.2) names the launch
  command, the helper's result and session id, the requested and
  observed pair (equal to design D1), the number of waits (one each), the
  check's result and the archive.
  `openspec validate design-planner-session-and-launches --strict`:
  valid.

### 6.4 Closing checks

- `openspec validate design-planner-session-and-launches --strict`:
  valid (`skip_specs` set; zero deltas accepted).
- Checkpoint whitespace check against `git merge-base HEAD main`
  (`137ebaa3`), committed and staged: no finding.
- Practice archive, `node .openspec-kit/bin/openspec-archive-rehearsal.mjs
  --change design-planner-session-and-launches --target-ref main --json`:
  `passed`, with no paths.

## Pre-integration check

Run on the staged delivery (tree `93ed53dc`) before this record was
added.

- **First run: fail.** 11 test files hit their 20 s file timeout, with no
  assertion failure: the ten `tests/agent-action-runtime*.test.mjs` files
  and `tests/session-handoff.test.mjs`; the lane took 190.8 s of its
  240 s timeout. Load average was 7.6 on 4 cores, from work in other
  worktrees. Run alone, in this session's environment,
  `tests/agent-action-runtime-bash.test.mjs` passed 9 of 9 in 12.4 s, so
  the environment was ruled out and host contention named as the cause.
  The check has no concurrency setting, so the one correction was to
  wait until the 1-minute load fell below 3 (after 420 s) and rerun the
  same check on the same staged tree. No file changed.
- **Second run, the result record:**

  ```text
  pre-integration check: pass
  tree: 93ed53dcf176abad2e5f9689d02847e4f2114282
  declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
  command: ["node","scripts/pre-integration-check.mjs"]
  exit: 0
  duration: 165184ms
  output tail:
  test-rules: lane: 164.9 s of 120 s budget, 240 s timeout (over budget)
  test-rules: full output: /tmp/osgk-test-logs/2026-11-16T22-52-43-048Z-1519453
  pre-integration check: mode=full base=137ebaa38e99b4caf87b705976ca4f1d8f2d5a80 (openspec/changes/design-planner-session-and-launches/model-roles.yaml changes kit behaviour)
  ```

- **Limitation:** the lane is over its 120 s budget (a report, not a
  failure), and a loaded host can push these files past their timeout
  again, so Change Complete's gate may need a quiet host.

## Change Review round 1

Change Review ran on the delivery checkpoint `d141cde7` (round 1,
coverage `new`, isolated Stage 1 on `claude-bridge/claude-opus-5-5` at
high, Stage 2 in the planner session). Its record and its one finding
entry are in [`findings.md`](findings.md), "Round 1". **Result: not
stable**; four findings accepted in whole or in part; Human Acceptance
not opened.

Checks repeated by the planner session at `d141cde7`, with a clean
worktree:

- `openspec status --change design-planner-session-and-launches --json`:
  complete. `openspec instructions apply … --json`: 17 of 17,
  `all_done`. `openspec validate … --strict`: valid.
- `node C/bin/collect-session-inputs.mjs --check`: exit 0; `rows` 34,
  `mentions` 31, `changedSources` 30, `changedPaths` 30; no failure in
  any of the five sections.
- From `openspec-kit2/`: `check-framework.mjs` exit 0 with 41 `ok` lines;
  `check-server.mjs` ends with `0 problems`.
- `git diff --check <merge base> HEAD`: no finding.
- The practice archive
  (`openspec-archive-rehearsal.mjs --change … --target-ref main --json`):
  `passed`, no paths.
- **Owner's messages:** each of the eleven owner messages of 2026-11-16
  that the planner kept outside the repository is found word for word
  in a fenced block of "Owner answers" in the owner's sheet, and every
  fenced block there is found word for word in `C/plan-review.md`.
- **Pre-integration record:** `matchesCheckpoint("93ed53dc…",
  "d141cde7…", { change })` from `.openspec-kit/lib/integration-check.mjs`
  returns `true`. `.osgk/integration-check.yaml` has no difference
  between the base and the delivered tip.
- **Automated Evidence 1 to 8:** the recorded results in section 6.3
  agree with the checks above where a check is mechanical (1, 3, 4, 7
  and 8). Labels 5 and 6 rest on the audit and on the records of F2 and
  F3. Findings 2 and 3 concern text written after the audit, so labels
  5 and 6 are **not confirmed for that text** until the correction of
  round 1 is reviewed.

**Limitations.** The isolated reviewer had no shell and read parts of
the working records only (its own list is in `findings.md`). The
planner session did not re-read the 61 Pi locators or the ledger
samples.

## 7. Corrections after Change Review round 1

### 7.1 F4: the corrections after Change Review round 1

- **Prerequisite:** `C/plan-review.md`, "Change Review round 1: possible
  plan change", "Owner's answer (2026-11-16)", records the owner's
  "approve." to points A to D, of which D is the sixth work session F4.
  The plan is stable at `ac74e31a`; the task file and `C/tasks.md` are
  unchanged between `ac74e31a` and `a93a4dbd`. This Execute session was
  started through the helper on the same approval; it closed the earlier
  executor session `70f9bd9b` (`close-source`: `closed`).
- **Before (D2 step 1):** no uncommitted records; worktree clean.
  **B = `a93a4dbd`.**
- **Command** (Bash time limit 700 s):

  ```sh
  node .openspec-kit/bin/session-handoff.mjs start --work \
    --task-file openspec/changes/design-planner-session-and-launches/sittings/f4-review-fixes.md \
    --model claude-bridge/claude-fable-5-2 --thinking high --task-source agent \
    --approval "approve (owner, 2026-11-16, to the protected planning meaning of design-planner-session-and-launches, which names this sitting and its model and approves execution after stable Plan Review); owner's answer approve. to points A to D after Change Review round 1, of which D is the sixth work session F4, recorded in C/plan-review.md section Change Review round 1: possible plan change, Owner's answer; task file as reviewed at ac74e31a"
  ```

- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (classification `started`, no correction), session
  `2a146fd4-d1f9-42bd-86fe-1208447a9c86`, workspace
  `wks_4f060d5a5b5fa612`, requested `pi` /
  `claude-bridge/claude-fable-5-2` / high.
- **Observed pair** (`paseo inspect --json`): provider `pi`, model
  `claude-bridge/claude-fable-5-2`, thinking `high`, cwd this worktree.
  Matches D1. No per-launch question was asked (see 1.2).
- **Wait:** one `paseo wait <id> --timeout 3300 --json`; it returned
  `idle` within the first call. No relaunch.
- **Commits after B:** one, `e7176e33` F4 review fixes. As expected.
- **Files** (`git diff --name-only a93a4dbd e7176e33`): `W/STATUS.md`,
  `W/conversion/sessions/{for-owner,progress}.md`, `W/drafts/sessions.md`,
  `W/drafts/sessions.mapping.md`. All inside S1's list; `audit.md`,
  `rows.md`, `mentions.md` and `drift.md` unchanged. The one
  `W/STATUS.md` hunk (lines 904 to 924) lies inside the A6b section
  (lines 738 to 925).
- **Owner answers:** the "Owner answers" section at B is a byte-identical
  prefix of the section at `e7176e33` (messages 1 to 11). Message 12,
  "approve.", is appended word for word, with the planner's question it
  answers and the four points.
- **Worktree:** clean. `git diff --check a93a4dbd e7176e33`: no finding.
- **`progress.md`:** "Sitting F4" › "The result for each point of D5"
  gives a result and place for A, B, C items 1 to 4 and D items 1 to 4.
  **No point is "not applied".** F4's six rows are in "Rewrite coverage"
  (rows 29 to 34). Remarks for Change Review, as F4 states them in its
  handoff note (twelve decisions), among them:
  - the line "No question is open" is replaced: no question waits for the
    owner, and one matter is left undecided for A4b (sessions that share
    the main checkout);
  - the reading of the owner's condition stays a reading apart from its
    fifth point, because point A names four parts;
  - the held item for D item 1 has no `H-S<n>` number, because it gives
    A4b no text to adopt;
  - the owner's sheet changed in a few places D5 does not name, so that it
    agrees with itself;
  - in `W/STATUS.md` only the "Next." line changed.
- **`--check`:** exit 0; `rows` 34, `mentions` 31, `changedSources` 30,
  `changedPaths` 32 (the two more than at `d141cde7` are the
  change's own files added since: `C/findings.md` and
  `C/sittings/f4-review-fixes.md`); no failure in any of the five
  sections.
- **Front end** (run by the orchestrator; F4 may not start a server):
  from K, `check-framework.mjs` exit 0 with 41 `ok`; `check-server.mjs`
  exit 0, last line `0 problems`.
- **`--drafts-problems`:** identical to the base file (and to the file
  after F3). Saved as
  [`evidence/drafts-problems-after-f4.txt`](evidence/drafts-problems-after-f4.txt).
- **Close:** `paseo ls --all --json` showed the session `idle`;
  `paseo archive 2a146fd4-d1f9-42bd-86fe-1208447a9c86 --json` returned
  `archived` at 2026-11-16T23:30:11Z; `paseo inspect` confirms
  `Archived: true`.
- **Result:** F4 passed its check. No further sitting runs.

### 7.2 Records on F4's text

**Sitting table.** One row added to the sitting table of the A6b section
of `W/STATUS.md`, after F3's: "F4 corrections after Change Review round
1", Claude Fable 5.2 high, done, `F4 review fixes` (`e7176e33`), every
point applied, check passed. Facts only; no other line changed.
`git diff --check` on it: no finding.

**Rewrite reconciliation (as 6.2).** The "Rewrite coverage" table of
`progress.md` now has 30 rows; F4's are 25 to 30. F4 changed four of the
five targets; part 10 of `audit.md` is unchanged since `57a88843`.

| Target | F4's passes (rows) | Last change to the target | Last pass covers it |
|---|---|---|---|
| `W/drafts/sessions.md` | 25 (rule text of `sessions.cleanup`), 26 (opening, Kit source) | `e7176e33` F4 review fixes | yes, F4 |
| `W/drafts/sessions.mapping.md` | 27 (H-S10, sentence 2), 28 (prose, clause table, "Held for others", held note, D7) | `e7176e33` F4 review fixes | yes, F4 |
| `W/conversion/sessions/for-owner.md` | 29 (above "Owner answers") | `e7176e33` F4 review fixes | yes, F4; message 12 is a verbatim owner message, which the pass does not rewrite |
| The A6b section of `W/STATUS.md` | 30 (the "Next." line) | this task's sitting-table row; before that `e7176e33` | yes, F4; the table row is facts and needs no pass |
| Part 10 of `W/conversion/sessions/audit.md` | none (not changed) | `57a88843` S2 audit | yes, S2 (6.2) |

No target was changed by a sitting after its last recorded pass, so no
stop under design D8. No whitespace normalization ran.

**Automated Evidence 1 to 8: what F4 changed that each rests on.** F4
changed `drafts/sessions.md` (the opening and `sessions.cleanup` only),
`drafts/sessions.mapping.md`, `for-owner.md`, `progress.md` and the A6b
section of `W/STATUS.md`. It did not change `rows.md`, `mentions.md`,
`drift.md`, `audit.md` or any adapter table (`# Harness adapters`).

- **Automated Evidence 1: Every row has a home.** Rests on the drafts
  and the mapping, which F4 changed. Checked again: `--check` section
  `rows`, no failure (34 rows). **Pass.**
- **Automated Evidence 2: The drift is accounted for.** F4 changed
  nothing it rests on (`drift.md` and the kit are unchanged). `--check`
  section `drift`: no failure, 30 changed sources. The 6.3 result is
  reused. **Pass.**
- **Automated Evidence 3: Every mention has a disposition and every
  replaced passage a clause table.** F4 reworded one replaced passage,
  H-S10 (`branch-cleanup` Effects). Checked again: `--check` section
  `mentions`, no failure (31 lines); the H-S10 clause table marks clause 2
  **reworded**, with its text before and after and the owner's answer as
  the reason, and the other clauses keep their marks. **Pass.** The audit
  did not see this rewording; Change Review round 2 checks it.
- **Automated Evidence 4: The interface is harness-neutral and the
  adapter table is complete.** F4 changed rule text and held text.
  Checked again: `--check` section `neutral`, no failure. The adapter
  tables (from line 619 of `drafts/sessions.md`) are unchanged by F4, so
  the 61 Pi references and the nine operations of 6.3 are reused.
  **Pass.**
- **Automated Evidence 5: The design works on paper for real cases.**
  F4 changed the cleanup rule (`sessions.cleanup`, H-S10) and added the
  held item on sessions that share the primary checkout, on which the
  replays of an integration rest. The audit does not run again (design
  D8). **This text, written after the audit, is checked by Change Review
  round 2, not by the audit.** The earlier result of 6.3 stands for the
  rest.
- **Automated Evidence 6: The confirmed meaning and the held items are
  covered.** F4 applied the owner's confirmations and decision after
  Change Review round 1 (D5, A to D), closed one held row as decided and
  added one held item; none is "not applied" (7.1). **This text, written
  after the audit, is checked by Change Review round 2, not by the
  audit.** The earlier result of 6.3 stands for the rest.
- **Automated Evidence 7: Scope held and the front end works.** Checked
  again on F4's text (7.1): `--check` section `scope`, no failure;
  `check-framework.mjs` exit 0 with 41 `ok`; `check-server.mjs` `0
  problems`; `--drafts-problems` identical to the base file. **Pass.**
- **Automated Evidence 8: Each sitting is recorded and the plan is
  valid.** F4 is recorded in 7.1 with the launch command, the helper's
  result and session id, the requested and observed pair (equal to
  design D1), one wait, the check and the archive. Strict validation is
  rerun in 7.3. **Pass.**

### 7.3 Closing checks on the final text

Run at `d8af6996` (the records of 7.1 and 7.2 committed; the final text is
F4's `e7176e33` plus the sitting-table row).

- `openspec validate design-planner-session-and-launches --strict`:
  valid (`skip_specs` set; zero deltas accepted).
- Checkpoint whitespace check against `git merge-base HEAD main`
  (`137ebaa3`), committed and staged: no finding.
- Practice archive, `node .openspec-kit/bin/openspec-archive-rehearsal.mjs
  --change design-planner-session-and-launches --target-ref main --json`:
  `passed`, with no paths. A first run, before the records were
  committed, returned `setup-failed` for the then-untracked
  `evidence/drafts-problems-after-f4.txt`; it passed once that file was
  committed, with nothing else changed.

### Pre-integration check after F4: waived by the owner

Run on the staged delivery (tree `2e2a39ba`) before this record was
added. **Result: waived, not passed.**

- **First run: fail** (153.5 s, exit 1). Two files hit their 20 s file
  timeout, with no assertion failure:
  `tests/agent-action-runtime-failures.test.mjs` and
  `tests/agent-action-runtime-history.test.mjs`. Run alone in this
  session, both passed 26 of 26 in 10.5 s, so the cause was named as
  host contention (load 4 to 5 on 4 cores).
- **Correction 1:** wait until the 1-minute load fell below 3 (345 s),
  then rerun the same check on the same tree. **Fail** (188.5 s, exit 1):
  `agent-action-runtime-history`, `-routing` and `agent-action-runtime`
  timed out at 20 s, with no assertion failure; the load rose to 7.7
  during the run. Two dagster-etl `release --completion-check` pytest
  runs in other worktrees were found to be loading the host.
- **Correction 2** (wait until those runs ended and the load was below
  3, then rerun once) was interrupted twice before the rerun. The first
  wait could not end because its process pattern matched its own
  command line; the owner noted it seemed stuck.
- **Owner's waiver** (2026-11-16), word for word: "skp the tests waive".
- **Delivery since the last pass:** since `d141cde7`, whose check passed
  (tree `93ed53dc`), the delivery changes only files under
  `roadmaps/action-framework-conversion/workspace/` and this change
  directory, and no kit code or test.
- **Risk carried:** the suite's result on this tree is not shown. Change
  Complete's pre-archive gate still runs the declared check and is not
  waived; on a loaded host it may time out the same way.

## Change Review round 2

Change Review ran on the delivery checkpoint `cbe724a7` (round 2,
coverage `bounded`, Stage 1 and Stage 2 in the planner session). Its
record is in [`findings.md`](findings.md), "Round 2". **Result: stable;
no finding.** Human Acceptance 1 is presented to the owner.

Checks repeated by the planner session at `cbe724a7`, with a clean
worktree:

- `openspec instructions apply … --json`: 20 of 20, `all_done`.
  `openspec validate … --strict`: valid.
- `node C/bin/collect-session-inputs.mjs --check`: exit 0; `rows` 34,
  `mentions` 31, `changedSources` 30, `changedPaths` 33; no failure in
  any of the five sections.
- From `openspec-kit2/`: `check-framework.mjs` with 41 `ok` lines;
  `check-server.mjs` ends with `0 problems`.
- `git diff --check <merge base> HEAD`: no finding.
- The practice archive: `passed`, no paths.
- `git diff --name-only d141cde7 cbe724a7`: only files under
  `roadmaps/action-framework-conversion/workspace/` and this change's
  directory. `.osgk/integration-check.yaml`: no difference from the
  base.
- F4's diff (`a93a4dbd..e7176e33`) was read in full for the two draft
  files, the owner's sheet and the A6b section of `W/STATUS.md`, with
  F4's handoff note.

**Automated Evidence, as verified at this round:**

| Label | Result | Basis |
|---|---|---|
| Automated Evidence 1: Every row has a home | passed | `--check`, section `rows` |
| Automated Evidence 2: The drift is accounted for | passed | `--check`, section `drift`; section 6.3 |
| Automated Evidence 3: Every mention has a disposition and every replaced passage a clause table | passed | `--check`, section `mentions`; the reworded clause 2 of `branch-cleanup` read at this round |
| Automated Evidence 4: The interface is harness-neutral and the adapter table is complete | passed | `--check`, section `neutral`; round 1's reviewer checked the Paseo lines marked "proven by today's kit" against the kit |
| Automated Evidence 5: The design works on paper for real cases | passed, with a limit | the audit's replays (a) to (g) on F1's text; replays (c) and (e) read again on the final text at this round. The text of F2, F3 and F4 was reviewed, and not replayed by an audit |
| Automated Evidence 6: The confirmed meaning and the held items are covered | passed, with the same limit | the audit's parts 5 and 8; every point of D5 after the audit reported as applied by F3 and F4, and checked in rounds 1 and 2 |
| Automated Evidence 7: Scope held and the front end works | passed | `--check`, section `scope`; the two front-end checks; `drafts-problems-after-f4.txt` identical to the base |
| Automated Evidence 8: Each sitting is recorded and the plan is valid | passed | sections 1 to 7 above; strict validation |

**Pre-integration check:** waived by the owner, not passed (see
"Pre-integration check after F4: waived by the owner").

**Limitations.** No command of the design was run live. Nothing was
run against a session, in Pi or in Paseo. The planner session did not
re-read the 61 Pi locators or the ledger samples.

## Change Complete

### Completion guard (2026-11-17)

- **Authority:** the owner's words, 2026-11-17, "Ok approve and complete":
  Human Acceptance 1 passed, and completion is approved (`findings.md`,
  "Human Acceptance 1: result").
- **Review record:** Change Review round 2 found the delivery stable, with
  no finding, at `cbe724a7`. Later commits (`389b7393`, `bdd52384`) change
  records only.
- **Accepted checkpoint A:** `bdd52384b812b4f529d49673f9cb21524a0b9172`.
  **Integration target T:** `main` = `origin/main` =
  `b559e680ef63f1e92a4866d08b5c25521928d97a`.
- **State:** the OpenSpec preflight reports `ready` (1.14.1). Apply
  instructions report 20 of 20 tasks done (`all_done`). `isPlanningComplete`
  is true, and strict validation passes. `skip_specs: true` still holds:
  there are no delta files and no accepted requirement changes.
- **Automated Evidence 1 to 8:** terminal; see "Change Review round 2".
  **Human Acceptance 1:** passed.
- **Links:** no Markdown link in the change leaves the change directory,
  so no link needs rewriting. Outside the change, five workspace files under
  `roadmaps/action-framework-conversion/workspace/conversion/sessions/`
  name the change's path in command records (`progress.md`, `mentions.md`,
  `sources.md`, `README.md`, `rows.md`). These are historical records of the
  commands that were run, not links, so they are left unchanged. No kit
  code depends on the active path.
- **Origin item:** `action-framework-conversion`, item A6b, read at T with
  `git show`. At entry the file's bytes were identical at T and in this
  worktree (sha256 `bd3cd8ed…3272`); the entry copy is kept outside the
  repository. Edit unit: the single line `- **Status:** Proposed.`. It is
  replaced with a Done line that links, from the roadmap's directory, to
  `openspec/changes/archive/2026-11-17-design-planner-session-and-launches/`.

### Practice archive and pre-integration gate

`node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change
design-planner-session-and-launches --target-ref b559e680 --run-integration-check
--roadmap-file roadmaps/action-framework-conversion/roadmap.md --json`:
**passed**, with no paths. Whitespace checks `synchronized-specs` and
`prospective-integration` had no findings. `specCombination`: passed, with
no comparisons.

```text
integrationCheck: pass
tree: 9c3c16aa9d225163df3c10fe97f8c4e0e6c56e14
target commit: b559e680ef63f1e92a4866d08b5c25521928d97a
runs: 1 (the declaration is the same at T and on the change branch)
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 125989ms
lane: 121.5 s of 120 s budget, 240 s timeout (over budget)
```

This is Change Complete's own gate, and it passed. It does not change the
earlier record: the check after F4 stays waived, not passed. Load average at
the start of the run was below 1.2 on 4 cores.

Saved rehearsal JSON, outside the repository:
`/tmp/cc-dpsl/rehearsal.json`.

### Archive

- `node .openspec-kit/bin/openspec-native.mjs archive
  design-planner-session-and-launches --json --yes` ran once, with exit 0.
  It reported `archivedAs: 2026-11-17-design-planner-session-and-launches`
  and `specsUpdated: false`, as `skip_specs` requires. There was no warning.
- `--compare-synced /tmp/cc-dpsl/rehearsal.json`: **passed**, with no paths.
- The active `openspec/changes/design-planner-session-and-launches/` no
  longer exists. The change now exists only at
  `openspec/changes/archive/2026-11-17-design-planner-session-and-launches/`.
- `openspec validate --specs --strict`: 28 passed, 0 failed.
- Links after the archive: no Markdown link leaves the archived
  directory, so none was rewritten. The A6b Status link in the roadmap
  resolves to the archive.
- **Strategy (step 8):** the Done edit itself is not material. The
  delivery records one material consequence, departure D7 (Paseo kept as
  an adapter). It changes what three roadmaps say:
  `action-framework-conversion` ("After cutover the kit does not use
  Paseo" and A6b's adapter lines), the runtime roadmap (its check that no
  launch uses Paseo), and item 7 of the owner-configured models roadmap.
  This completion edits none of them. That work is Roadmap Develop input,
  kept separate from this completion. The owner also named model selection
  as a follow-up outside this change.
- **Paseo workspace:** `wks_4f060d5a5b5fa612` and this worktree are
  retained. Archiving the workspace is not part of ordinary completion.

### Pre-integration gate before integration

The integrated tree **I** is `git merge-tree --write-tree` of T
(`b559e680`) and the archive commit `3e8e6b22`:
`ff5ae287615819279d5ce63ff22fdb6a7b2cfcb8`. It was wrapped in a throwaway
commit with no ref, `cb9ff63a`, with parents T and `3e8e6b22`.
`./osgk integration-check run --ref cb9ff63a --practice
/tmp/cc-dpsl/rehearsal.json` returned:

```text
pre-integration check: reused from 9c3c16aa9d225163df3c10fe97f8c4e0e6c56e14
tree: ff5ae287615819279d5ce63ff22fdb6a7b2cfcb8
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
reason: only-evidence-differs
```

The result is **reused**, not a new pass. X = `9c3c16aa`, the tree of the
practice archive. I = `ff5ae287`. T = `b559e680`, unchanged since the
rehearsal. No improvement packet is edited anywhere in this change's
history, so no used packet has drift to check.
