# Evidence: draft-review-workflow

W is `roadmaps/action-framework-conversion/workspace/`, K is
`openspec-kit2/`, C is this change folder. Command outputs are under
`evidence/`.

## Execute admission

- **Orchestrator:** Execute session at `change/draft-review-workflow@098fc54e`,
  `claude-bridge/claude-opus-5-5` high (worker role, change overlay), Paseo
  agent `3d5b48b8-c26f-456f-8a69-976025f51281`.
- **OpenSpec preflight:** `node .openspec-kit/bin/openspec-preflight.mjs
  --change draft-review-workflow` returned `ok: true`, `status: ready`,
  OpenSpec 1.14.1 (required 1.14.1), Doctor healthy with no status entries,
  placement `placed-here` at `098fc54e`, worktree clean.
- **Plan stability:** `git diff --quiet d3692844 098fc54e -- C/sittings`
  exits 0; the only change after the reviewed commit is the execution
  approval record in `plan-review.md`.
- **Orchestrator record commits.** D2 step 1 needs a clean worktree before
  each sitting, so the orchestrator commits its own records (`tasks.md`,
  `evidence.md`, `evidence/`) before each launch, as a checkpoint before
  transfer. The final `execute:` commit carries the delivery handoff.

## 1.1 Models and start state

- `paseo provider models pi` (exit 0; output in
  `evidence/base/provider-models-pi.txt`) lists
  `claude-bridge/claude-fable-5-1` (line 59) and
  `claude-bridge/claude-opus-5-5` (line 61). Both D1 slugs are available. Captured command outputs under
  `evidence/` have trailing whitespace stripped for the checkpoint
  whitespace check; nothing else in them is changed.
- Worktree clean on `change/draft-review-workflow` at `098fc54e`
  (`git status --porcelain` empty before this record).

## 1.2 Base counts

From W and K at `098fc54e` (outputs in `evidence/base/`; the orchestrator's
read-only check script lives outside the repository at
`/tmp/drw-orch/checks.sh`, and the evidence is these outputs):

| Check | Normal | Strict |
| --- | --- | --- |
| planning | 7 problems, 3 warnings | 7 problems, 3 warnings |
| frame | 3 problems, 36 warnings | 4 problems, 36 warnings |
| change | 0 problems, 20 warnings | 23 problems, 20 warnings |
| review | no ledger (`missing …/conversion/review/ledger.md`) | not run |

- `git diff --quiet 9fd9aedd -- openspec-kit2/`: exit 0.
- `check-framework.mjs`: exit 0, 41 `ok` lines, no other lines.
- `check-server.mjs`: exit 0, 0 problems; `/api/data` 13 actions,
  0 problems; `/api/drafts` 0 actions, 0 problems. No loopback server
  left running.

Result: **equal to design D6.**

Observation: a framework server from the owner's canonical checkout
(`/home/ubuntu/Dev/openspec-governance-kit/openspec-kit2`, pid 4167626,
`--host 100.81.11.57 --port 8765`, started 2026-10-28) is already
running. It existed before this run, is not this change's effect, and is
left untouched. The leftover-server check looks only at loopback servers,
which are the ones `check-server.mjs` starts.

## 1.3 Task approval

- **Owner-approved task text (`governed-work`, "Work transitions launch
  with owner-approved task text"): passed.** The owner's words: "Approve"
  (2026-11-09), in answer to Plan Review's stable return asking for Change
  Execute on the five task files at `d3692844` (`plan-review.md`, round 3,
  "Execution approval", recorded at `098fc54e` as `plan-confirmation`).
  The approved files, verbatim at reviewed commit `d3692844` (blob ids
  unchanged at `098fc54e`):
  - `sittings/s1-converter.md` (blob `dc41b06bbbf9`)
  - `sittings/s2-distiller.md` (blob `e92c0951e1a5`)
  - `sittings/s3-audit.md` (blob `85b90ec44246`)
  - `sittings/r1-audit-remediation.md` (blob `eb9350470324`)
  - `sittings/r2-owner-answers.md` (blob `d0725a39be7e`)
  with their model pairs in design D1.
- **Separate ask before each launch, model pair included: waived.** The
  owner's words: "If I pre-approve it in the plan, I shouldn't have to
  approve it again." (proposal, Origin; design D2). Recorded as waived, not
  passed. The orchestrator asks no further yes and never edits a task file.

## 2.1 S1 launch

- **B:** `59875002` (worktree clean on `change/draft-review-workflow`; start
  state as 1.2, since only this change folder changed after it).
- **Command** (from the worktree root, 2026-11-09T01:28:01Z):

  ```sh
  node .openspec-kit/bin/session-handoff.mjs start --work \
    --task-file openspec/changes/draft-review-workflow/sittings/s1-converter.md \
    --model claude-bridge/claude-opus-5-5 --thinking medium \
    --approval-source plan-confirmation \
    --owner-words "Approve, approving the task files at d3692844; per-launch ask waived: If I pre-approve it in the plan, I shouldn't have to approve it again." \
    --handoff "openspec/changes/draft-review-workflow/design.md#d2-dispatch-launch-wait-check"
  ```

- **Helper result:** exit 0, `status: launched`, `reason: packet-delivered`,
  `implementation: paseo`, one attempt (`classification: started`), title
  `Work #1 [9ad92ebf]`, workspace `wks_c6d5a99f8afa9c27`, selection
  `owner-named`, tier `default`.
- **Session id:** `f3b4ee4b-5ad8-4a91-8682-440e57b359de`.
- **Requested pair:** `pi`, `claude-bridge/claude-opus-5-5`, `medium` (D1).
- **Observed** (`paseo inspect … --json`): Provider `pi`, Model
  `claude-bridge/claude-opus-5-5`, Thinking `medium`, Cwd this worktree.
  Equals the requested pair and D1.
- This record was written after S1 went idle, since the orchestrator does
  not edit the worktree while a sitting runs (D2 step 4).

## 2.2 S1 check

S1 went idle at 01:57Z (about 30 minutes). Checked after idle, per D2
step 5; outputs in `evidence/s1/`.

- **Commits after B `59875002`** (9, in order):
  - `8d46c355` draft-review-workflow: S1 pass 0, review source set and skeleton
  - `52f11f92` draft-review-workflow: S1 pass 1-2a, .agents/skills/osgk-plan-review/SKILL.md
  - `b229b6bc` draft-review-workflow: S1 pass 1-2a, .agents/skills/osgk-change-review/SKILL.md
  - `6d120b9d` draft-review-workflow: S1 pass 1-2a, openspec/specs/plan-review/spec.md
  - `cbe94c39` draft-review-workflow: S1 pass 1-2a, openspec/specs/change-review/spec.md
  - `1f03d816` draft-review-workflow: S1 pass 1-2a, openspec/specs/governed-review/spec.md
  - `7a149756` draft-review-workflow: S1 pass 1-2a, .openspec-kit/standards/review-and-response.md
  - `39ca5b3a` draft-review-workflow: S1 pass 1-2a, openspec/specs/agent-action-runtime/spec.md
  - `1dda7b9d` draft-review-workflow: S1 done, passes 0-2a
  The final commit `1dda7b9d` has the task's message.
- **Files:** `W/conversion/review/sources.txt`, `ledger.md` (1,279 rows)
  and `progress.md`, with passes 0, 1 and 2a done and the S1 → S2 handoff
  note.
- **Register:** seven Notes added, one to each A1a entry. For each changed
  row, every column but the last is unchanged, and the old Note text is
  kept as a prefix.
- **D3 headings:** both `agent-action-runtime` requirement headings are in
  `sources.txt` with comments naming their entries
  (`2026-10-29-recoverable-session-handoff-interruption` → R773;
  `2026-10-31-check-integration-before-archive` → R774).
- **Worktree:** clean apart from the orchestrator's two record files.
- **Paths** (`git diff --name-only 59875002 1dda7b9d`): `W/STATUS.md`,
  `W/conversion/drift/register.md`, `W/conversion/review/{ledger.md,
  progress.md, sources.txt}`. All are within S1's permission. The
  `STATUS.md` diff is the checkpoint sentence, the review row (split out
  of the old "review, execute, complete" row) and the next step.
- **Checkers:**

  | Check | Normal | Strict |
  | --- | --- | --- |
  | review | 0 problems, 1 warning (R211) | 94 problems (91 `review:` rows, 3 route placeholders) |
  | planning | 7 problems, 3 warnings | 7 problems, 3 warnings |
  | frame | 3 problems, 36 warnings | 4 problems, 36 warnings |
  | change | 0 problems, 25 warnings | 23 problems, 25 warnings |

  Review normal is at 0 as S1's task requires. Strict at 0 is S2's
  expectation (task 3.2), once pass 2b settles the `review:` rows, so the
  94 strict problems are the expected S1 state. The other ledgers' problem
  counts equal D6. Change's warnings rose from 20 to 25. All five new ones
  are cross-ledger warnings from review rows R4e, R186a, R187a, R584 and
  R585 (`action:change.write/route:plan-written`, not cited by change's
  distillation). S1 names this as tooling note 5, and Automated
  Evidence 2 takes it up after the last sitting.
- **K checks:** `git diff --quiet 9fd9aedd -- openspec-kit2/` exit 0;
  `check-framework.mjs` exit 0 with 41 `ok`; `check-server.mjs` 0 problems
  (`/api/drafts` 0 actions). No loopback server left running.
- **Result: S1 passed.** The session is left idle.
- **Observation for Automated Evidence 6:** `progress.md` records S1's
  passes and a log row per file, matching the commit messages, but no
  commit hashes. The hashes are above. Task 7.2 assesses this.

## 3.1 S2 launch

- **B:** `e034962e` (worktree clean; start state is the S1 check in 2.2).
- **Command** (2026-11-09T01:59:12Z): as in 2.1, with
  `--task-file openspec/changes/draft-review-workflow/sittings/s2-distiller.md`
  and `--model claude-bridge/claude-fable-5-1 --thinking high`. The other
  arguments are unchanged.
- **Helper result:** exit 0, `status: launched`, `reason: packet-delivered`,
  one attempt (`started`), title `Work #2 [8d70ff2e]`, workspace
  `wks_c6d5a99f8afa9c27`, selection `owner-named`, tier `default`.
- **Session id:** `5f074735-8e7c-4765-9a9e-1f32ab382ad5`.
- **Requested pair:** `pi`, `claude-bridge/claude-fable-5-1`, `high` (D1).
- **Observed:** Provider `pi`, Model `claude-bridge/claude-fable-5-1`,
  Thinking `high`, Cwd this worktree. Equals the request and D1.
- **Interruption, not a relaunch.** At 02:01Z `paseo wait` returned
  `status: error`: "Claude rate limit (five_hour) — resets 3:30:00 AM"
  (model `claude-bridge/claude-fable-5-1`), with no S2 commit yet. The
  orchestrator's own session hit the same account limit. At 03:34Z
  `paseo inspect` showed the same session `running` on the same model and
  thinking, after the limit reset. The orchestrator did not run `start`
  again and sent the session nothing. The owner's "Continue" resumed this
  orchestrator. S2 then finished in the same session; its completion is
  checked in 3.2.
- **Correction (recorded 11:50Z).** S2 did not resume by itself. Its
  timeline (`paseo logs 5f074735…`) shows a `[User] Continue` message right
  after its rate-limit error. The orchestrator did not send it, so it came
  from outside this run, presumably the owner through Paseo. S2 then
  resumed its reading list and finished.

## 3.2 S2 check

S2 went idle in the same session after the rate-limit pause in 3.1.
Checked per D2 step 5; outputs in `evidence/s2/`.

- **Commits after B `e034962e`**, in the task's order:
  - `9bb33e6e` draft-review-workflow: S2 pass 2b
  - `a55d6282` draft-review-workflow: S2 pass 3
  - `9935d08e` draft-review-workflow: S2 pass 4a
  - `05328d69` draft-review-workflow: S2 pass 4b
  - `3210ae0c` draft-review-workflow: S2 done, passes 2b-4b
- **Drafts:** `W/drafts/review.md` has the four actions
  (`review.planning`, `review.delivery`, `review.worker`,
  `review.dispose`), the new command `execution-stop`, and `change-ledger`
  and `idea-ledger` drafted whole (design D4's exception).
  `W/drafts/review.mapping.md` has the element tables, the held items for
  A4b, the rows held for other workflows, item 7's remaining pairs, the
  departures and the open questions. Item 29's recommendation is in it
  (`plan-faithful`; Q3).
- **Drafted templates** under `W/drafts/templates/`:
  `change-ledger/review.md` and `idea-ledger/review.md` each have the
  `of:` line (lines 21 and 20), and the old item 11 sentence "filled by
  review.dispose" occurs 0 times in either. The disposition template is
  `change-ledger/review-disposition.md` and
  `idea-ledger/review-disposition.md`, entry name `review disposition`
  (the collision with `idea-ledger` › disposition is named; for-owner Q1).
  Its `of:` property names the review entries, the lines and any blocker.
  There are replacement examples under `templates/examples/`. Each
  template is in the mapping's "Drafted templates" table with its held
  item.
- **Documentation-family scenarios:** the mapping's table under
  `review.delivery` gives one row per regression scenario (1 and 2 fail,
  3 and 4 pass), each met by a sentence of step `documents-match-plan`.
- **Checkers:**

  | Check | Normal | Strict |
  | --- | --- | --- |
  | review | 0 problems, 0 warnings | 0 problems, 0 warnings |
  | planning | 7 problems, 3 warnings | 7 problems, 3 warnings |
  | frame | 3 problems, 36 warnings | 4 problems, 36 warnings |
  | change | 0 problems, 25 warnings | 23 problems, 25 warnings |

  Review is at 0 in both modes. The other ledgers' problem counts equal
  D6. Change's 25 warnings are the same as after S1 (2.2).
- **K checks:** `openspec-kit2/` diff exit 0; `check-framework.mjs` exit 0,
  41 `ok`; `check-server.mjs` 0 problems, `/api/drafts` 4 actions and
  0 problems. No loopback server left running.
- **Paths** (`git diff --name-only e034962e 3210ae0c`): `W/STATUS.md` (the
  review row and next step only), `W/conversion/review/` (catalogue
  additions, distillation, for-owner, ledger, progress),
  `W/drafts/review.md`, `W/drafts/review.mapping.md` and 10 files under
  `W/drafts/templates/`. All are within S2's permission; no brief erratum.
- **Worktree:** clean apart from the orchestrator's record files.
- **Owner questions raised:** Q1 (the disposition entry's name), Q2 (where
  the effectively-new question is asked) and Q3 (item 29), for D5's stop
  after S3.
- **Result: S2 passed.** The session is left idle.

## 4.1 S3 launch

- **B:** `dfd68276` (worktree clean; start state is the S2 check in 3.2).
- **Command** (2026-11-09T04:12:26Z): as in 2.1, with
  `--task-file openspec/changes/draft-review-workflow/sittings/s3-audit.md`
  and `--model claude-bridge/claude-opus-5-5 --thinking high`. The other
  arguments are unchanged.
- **Helper result:** exit 0, `status: launched`, `reason: packet-delivered`,
  one attempt (`started`), title `Work #3 [eec659e1]`, workspace
  `wks_c6d5a99f8afa9c27`, selection `owner-named`, tier `default`. This is
  a new session, as 4.1 requires.
- **Session id:** `c4d93026-d137-45d5-8e0c-d6f161715202`.
- **Requested pair:** `pi`, `claude-bridge/claude-opus-5-5`, `high` (D1).
- **Observed:** Provider `pi`, Model `claude-bridge/claude-opus-5-5`,
  Thinking `high`, Cwd this worktree. Equals the request and D1.

## 4.2 S3 check

### Blocked (11:44Z), recorded for escalation

- **Blocker.** At 04:41:19Z S3 stopped with `status: error`: "Claude rate
  limit (five_hour) — resets 8:30:00 AM: You've hit your session limit"
  (model `claude-bridge/claude-opus-5-5`). At 11:44Z, more than three
  hours after the reset, `paseo inspect` still reports `Status: error`
  with `UpdatedAt 04:41:19Z`, and `paseo wait` returns the same error at
  once. S3 made no commit and left the worktree clean. Its timeline shows
  it was in audit part 7, the replay of the archived change, with
  `audit.md` not yet written. It had raised candidate findings in its own
  context: the cut of the kit's one-yes rule for an exact correction and
  execution sequence; the whitespace check no longer on review rounds;
  `execution-stop` with nothing running.
- **Why the orchestrator cannot clear it.** Unlike S2, nobody sent the
  session a message after the reset (see the 3.1 correction). The only
  ways to resume or redo S3 are outside this plan's grant:
  - `paseo send` to the session is prohibited (design D2 step 2;
    harness-workspaces standard);
  - a second `start` for S3 is not allowed. The envelope permits one
    retry only after `handoff-authority-or-identity-missing` or
    `model-choice-required`, and says "A restart after a failure is the
    owner's decision";
  - repeating `paseo wait` is allowed but cannot change an `error` state.

  Corrections tried: none. No in-envelope approach could move the
  blocker, so the recovery standard's stop applies. This is not a safety
  or permission failure.
- **D5 condition.** A sitting has failed (no commit after B) because of an
  external blocker. D5 stops the run with nothing retried. Under
  `osgk-change-execute` step 4, the escalation goes to Plan Review Stage 2,
  which decides whether the owner is needed.
- **Options:**
  1. **Resume S3 in place (recommended).** Someone outside this run sends
     S3 "Continue", as happened for S2. This keeps S3's reading and
     partial audit, costs least and stays fresh relative to S1 and S2.
     Cost: its context was compacted four times, so the audit relies on
     its own summaries of earlier parts. The audit parts it writes are
     checked as usual in 4.2.
  2. **Relaunch S3** in a new session from the same task file and pair, by
     the owner's decision. This is a clean audit but repeats about
     30 minutes of paid reading. It is a second `start` for the sitting,
     so it needs the owner's explicit restart decision.
  3. **Stop the run** and leave tasks 4.2 to 7.2 for a later session.
- **After resumption.** A fresh Execute session (or this one, if
  returned) resumes at 4.2. It waits for S3 and checks it per D2 step 5
  against B `dfd68276`, excluding this orchestrator's record commit, which
  touches only this change folder.
- **Remaining tasks:** 4.2 (blocked: S3 in `error` after the rate limit),
  5.1, 6.1, 6.2, 7.1 and 7.2, all dependent on S3. No independent safe work
  remains.

### Resolution: blocker cleared, escalation not sent

- **What happened next.** At 11:45:44Z S3's timeline shows `[User]
  Continue`, again not sent by the orchestrator. The resumed prompt hit
  `Pi RPC request timed out phase=prompt elapsedMs=60000` at 11:46:44Z,
  right after a compaction. At 11:47:34Z the session was `running`
  again, presumably after another owner message, and it finished with
  commit `368c3b2e`. The escalation recorded above was never sent: the
  Plan Review helper was not run, because the blocker cleared before the
  handoff.
- **Orchestrator slip (D2 step 4).** Record commit `302992ec` was made at
  11:46:01Z, inside S3's resumed minute (11:45:44Z to 11:46:44Z). The
  orchestrator had checked at 11:44:52Z that S3 was in `error`. D2 step 4
  says the orchestrator never edits the worktree while a sitting runs.
  Effect: the commit touched only `C/evidence.md` and `C/tasks.md`, which
  S3 does not write. S3's commit `368c3b2e` sits on top of it with only its
  own paths, and nothing was lost or mixed. From here on the orchestrator
  checks the session's status just before each record commit.

### Completion check (D2 step 5)

Outputs in `evidence/s3/`.

- **Commits after B `dfd68276`:** `302992ec` (the orchestrator's records,
  `C/` only) and `368c3b2e` "draft-review-workflow: S3 audit and owner
  sheet". S3 made one commit, with the task's message.
- **Paths of `368c3b2e`:** `W/conversion/review/audit.md`, `for-owner.md`,
  `progress.md` and `W/STATUS.md` (the review row and next step only).
  This is exactly S3's permission.
- **`audit.md`:** parts 1 to 8, in order, including part 7, the replay of
  `2026-11-03-adopt-planning-frame-change-drafts`, and a remediation list
  of AF-1 to AF-7, each with a weight (material or minor) and a kind
  (judgment or mechanical). Totals: 3 material (AF-1, AF-2 and AF-3, all
  judgment; AF-3 needs the owner) and 4 minor (AF-4 to AF-7, mechanical).
- **`for-owner.md`:** **Questions for the owner** with four questions,
  item 29 first; an empty **Owner answers** heading at the end.
- **Checkers:** review 0 problems and 0 warnings in both modes, unchanged
  from 3.2; planning 7/7, frame 3/4, change 0/23 problems (D6); change
  warnings 25, as in 3.2.
- **K checks:** `openspec-kit2/` diff exit 0; `check-framework.mjs` exit 0,
  41 `ok`; `check-server.mjs` 0 problems, `/api/drafts` 4 actions. No
  loopback server left running.
- **Worktree:** clean before this record.
- **Result: S3 passed.** The session is left idle.

## 5.1 R1: audit remediation

- **Needed:** yes. The audit lists material findings AF-1, AF-2 and AF-3.
- **Pair chosen by D1:** `claude-bridge/claude-fable-5-1`, `high`. Reason:
  all three material findings are labelled **judgment** by S3, and D1
  gives Fable 5.1 high when any material finding is judgment.
- **Expected owner carry-over:** AF-3 (the round count across plan and
  delivery reviews) is marked as needing the owner (for-owner question 2).
  R1 leaves it open, and it goes to the owner stop in 6.1.
- **B:** the record commit below. S3 was idle (`paseo inspect`) just
  before it.
- **Whitespace note.** The checkpoint whitespace check against the merge
  base reports `W/conversion/review/for-owner.md:145: new blank line at
  EOF`, from S3's commit. The orchestrator does not edit it while a
  sitting owns it. The owner-answers append in 6.1 rewrites the file's end,
  and Automated Evidence 7 checks it at 7.2.
- **Command** (2026-11-09T12:12:42Z): as in 2.1, with
  `--task-file openspec/changes/draft-review-workflow/sittings/r1-audit-remediation.md`
  and `--model claude-bridge/claude-fable-5-1 --thinking high`.
- **Helper result:** exit 0, `status: launched`, `reason: packet-delivered`,
  one attempt (`started`), title `Work #4 [07c68243]`, workspace
  `wks_c6d5a99f8afa9c27`, selection `owner-named`.
- **Session id:** `2874f862-cc7d-4400-9c2c-1c24ab356ef8`.
- **Observed:** Provider `pi`, Model `claude-bridge/claude-fable-5-1`,
  Thinking `high`, Cwd this worktree. Equals the request and D1.
- **Completion (D2 step 5; idle at 12:20Z; outputs in `evidence/r1/`).**
  Commits after B `e19d5e61`:
  - `636936e7` draft-review-workflow: R1 AF-1
  - `925fb8a3` draft-review-workflow: R1 AF-2
  - `080e69d0` draft-review-workflow: R1 AF-2 (row citation form)
  - `8942a610` draft-review-workflow: R1 AF-4
  - `0fc64fd3` draft-review-workflow: R1 AF-5 AF-7
  - `b280c126` draft-review-workflow: R1 AF-6
  - `bd494ec3` draft-review-workflow: R1 done
  - **Paths:** `W/STATUS.md` (the review row and next step),
    `W/conversion/review/` (audit, distillation, for-owner, progress),
    `W/drafts/review.mapping.md` and
    `W/drafts/templates/examples/idea-ledger/review.md`. All are within
    R1's permission. `audit.md` gained only the 10 remediation lines.
  - **Findings:** AF-1 remediated (held item H-K4 for A4b). AF-2
    remediated (R1 judged stores inside the design and recorded it, as
    held item H-K5). AF-4 remediated (departure D10). AF-5, AF-6 and AF-7
    remediated mechanically. **AF-3 left: material, needs the owner's
    answer to for-owner question 2.** It is carried to 6.1.
  - **Checkers:** review 0 problems and 0 warnings in both modes;
    planning 7/7, frame 3/4, change 0/23 problems (D6); change warnings
    25, as before.
  - **K checks:** `openspec-kit2/` diff exit 0; `check-framework.mjs` exit
    0, 41 `ok`; `check-server.mjs` 0 problems, `/api/drafts` 4 actions. No
    loopback server left running.
  - **Result: R1 passed.** The session is left idle.

## 6.1 Owner stop (D5)

- **Presented:** for-owner questions 1 to 4 (item 29 first, then the
  round count, AF-3), each with the sheet's recommendation, after R1.
- **Answers:** recorded verbatim under **Owner answers** in
  `W/conversion/review/for-owner.md`, commit `894d23e0`
  "draft-review-workflow: owner answers".
  - Q1 (item 29): the owner rejected (a). In two questions they widened it
    to task granularity for delegation. The orchestrator answered that
    no draft step or kit skill considers or reviews granularity (only
    `change.execute` › `next-tasks` decides delegation, at run time). It
    proposed the wording for `plan-faithful` and held items for A4b
    (`change.write` `write-plan`, `review-plan-fidelity`, one sizing rule
    beside `work.delegation`). The owner said "Approve".
  - Q2 "approve a", Q3 "approve a", Q4 "approve".
- **Item 29 answered;** no question deferred.
- The commit also removed S3's blank line at the end of the file (3.2's
  whitespace note); `git diff --check` against the merge base is now clean
  for the whole branch.

## 6.2 R2: owner answers

- **Needed:** yes. Q1 replaces a drafted sentence with new owner-approved
  wording and adds held items; Q2 (a) needs H-R1's sentence, which the
  drafts do not yet carry. Q3 and Q4 accept recommendations the drafts
  already carry.
- **Pair chosen by D1:** `claude-bridge/claude-fable-5-1`, `high`. Reason:
  Q1's answer gives new wording rather than one of the sheet's listed
  options.
- **B:** the record commit below.
- **Command** (2026-11-09T12:41:06Z): as in 2.1, with
  `--task-file openspec/changes/draft-review-workflow/sittings/r2-owner-answers.md`
  and `--model claude-bridge/claude-fable-5-1 --thinking high`.
- **Helper result:** exit 0, `status: launched`, `reason: packet-delivered`,
  one attempt (`started`), title `Work #5 [bbdb9ec2]`, workspace
  `wks_c6d5a99f8afa9c27`, selection `owner-named`.
- **Session id:** `86827cac-2887-4654-a373-8f85e500e6b2`.
- **Observed:** Provider `pi`, Model `claude-bridge/claude-fable-5-1`,
  Thinking `high`, Cwd this worktree. Equals the request and D1.
- **Completion (D2 step 5; idle at 12:48Z; outputs in `evidence/r2/`).**
  Commits after B `dd0a140b`:
  - `e6f65317` draft-review-workflow: R2 question 1
  - `af27343f` draft-review-workflow: R2 question 2
  - `ecea0efe` draft-review-workflow: R2 questions 3 and 4
  - `50a267ed` draft-review-workflow: R2 done
  - **Paths:** `W/conversion/review/` (audit, distillation, for-owner,
    ledger, progress), `W/drafts/review.md`, `W/drafts/review.mapping.md`,
    `W/drafts/templates/change-ledger/{review,review-disposition}.md`,
    `W/drafts/templates/examples/change-ledger/review-disposition.md`, and
    `W/STATUS.md`. All are within R2's permission.
  - **Every question has an `Applied:` line** (for-owner lines 175, 177,
    179 and 181). Nothing was left.
  - **Q1 (item 29):** the four approved sentences are in
    `review.planning` › `plan-faithful` word for word (each grep matched
    once), replacing the "writer's choices" sentence. The step now also
    cites `work.delegation`. The mapping records the decision (row G8,
    Notes, and Q3 "Decided by the owner on 2026-11-09 … Nothing
    pending"). There is no "pending" mark left for item 29. Held items
    H-K6 (`change.write` purpose and `write-plan`), H-K7
    (`review-plan-fidelity`) and H-K8 (the sizing paragraph in
    `work.delegation`) are added for A4b, as approved.
  - **Q2 (a):** H-R1 carries the new count at the first review of a
    complete delivery, and the change-ledger templates and the
    disposition example name it. Audit AF-3 is marked remediated; all
    seven audit findings are now remediated.
  - **Q3, Q4:** no draft change; decisions noted on the ledger rows.
  - **Checkers:** review 0 problems and 0 warnings in both modes;
    planning 7/7, frame 3/4, change 0/23 problems (D6); change warnings
    25.
  - **K checks:** `openspec-kit2/` diff exit 0; `check-framework.mjs` exit
    0, 41 `ok`; `check-server.mjs` 0 problems, `/api/drafts` 4 actions. No
    loopback server left running.
  - **Result: R2 passed.** The session is left idle.

## 7.1 HANDOFF marks and STATUS section

- **`W/HANDOFF.md` §c:** items 7 (review part), 11, 14 (review part), 29,
  30 and 43 (a) each carry an italic A1a mark with their locators. The
  documentation-family criterion's locator is a note after item 43:
  `documents-match-plan`, `drafts/review.md` line 131; the scenario
  table, `drafts/review.mapping.md` lines 46 to 51.
- **`W/STATUS.md`:** new section "Review workflow drafted (2026-11,
  roadmap item A1a)", placed after the A4a section. It lists each
  sitting with its model and commits, the owner's answers, the counts,
  the held items and departures. "Next step" now names Change Review and
  then the owner's read; R2 had left it at the owner stop.
- **Automated Evidence 5** (`evidence/final/ae5-items-landed.txt`):
  passed. Each item has a locator:
  - item 7: the `of:` line in both review templates, at lines 21 and 20;
  - item 11: the old sentence occurs 0 and 0 times;
  - item 14: both `review-disposition.md` templates exist, and each has
    an `of:` line naming the review entries and lines disposed;
  - item 30: the four actions, the two ledger items and `execution-stop`,
    with 5 route `Command: execution-stop` lines; `overtaken` at line 218;
    the round limit at lines 203 and 221;
  - item 43 (a): the sentence at line 218, and H-K2;
  - the four scenario rows;
  - item 29: the owner's decision at mapping line 186, with no "pending"
    mark left.

## 7.2 Automated Evidence and acceptance records

All runs were made after R2, with outputs in `evidence/final/`. Every
check passes.

### Automated Evidence 1: the review mapping checks clean — passed

- **Claim:** `check-mapping review` reports 0 problems, normal and strict.
- **Command:** from W, `node bin/check-mapping.mjs review` and `--strict`
  (`evidence/final/check-mapping-review*.txt`).
- **Result:** 0 problems and 0 warnings in both modes. There are no
  warnings to name.

### Automated Evidence 2: the other mappings are no worse — passed

- **Claim:** planning, frame and change problem counts equal D6, and each
  changed warning count is explained.
- **Command:** from W, `check-mapping.mjs planning|frame|change`, normal
  and `--strict` (`evidence/final/check-mapping-*.txt`).
- **Result:**
  - Problems: planning 7/7, frame 3/4, change 0/23, equal to D6.
  - Warnings: planning 3 and frame 36, unchanged.
  - Change warnings went from 20 to 25. The five added lines are review
    rows R4e, R186a, R187a, R584 and R585: "goes to
    action:change.write/route:plan-written, an action change drafts, and
    change's distillation does not cite it". These are review rows held
    for the adopted `change.write`. They are explained by the review draft
    element `drafts/review.mapping.md` line 150 (rows held for other
    workflows, G33, "the five cross-ledger warnings on the change checker")
    and by for-owner tooling note T3.
- **Limitation:** the warnings stay until the change ledger cites those
  rows. That is not this change's write scope.

### Automated Evidence 3: the framework and front end check clean — passed

- **Commands:** `git diff --quiet 9fd9aedd -- openspec-kit2/`; from K,
  `node bin/check-framework.mjs` and `node bin/check-server.mjs`
  (`evidence/final/check-framework.txt`, `check-server.txt`).
- **Result:**
  - The diff exits 0.
  - `check-framework` exits 0, with 41 `ok` lines and 0 lines that are
    not `ok`.
  - `check-server` reports 0 problems. `/api/drafts` lists 4 actions
    with 0 problems; at base it listed 0.
  - No loopback server was left running. The owner's site, pid 4167626 on
    100.81.11.57:8765, was already running and was left untouched.
- The same checks passed after every sitting (2.2, 3.2, 4.2, 5.1 and 6.2).

### Automated Evidence 4: the audit replays a real request — passed

- **Source:** `W/conversion/review/audit.md` part 7 (from S3, a fresh
  sitting). It replays `2026-11-03-adopt-planning-frame-change-drafts`:
  - Plan Review rounds 1 and 2;
  - the execution ask;
  - Change Review round 1;
  - the correction routed back to the plan, with its new count;
  - the owner's feedback after round 2;
  - the owner's blocker correction.

  Parts 1 to 4 cover the coverage sample, drafts-to-rows, dedup and the
  cross-ledger check.
- **Result:**
  - The replay counts 3 differences with no departure or decision:
    AF-1, AF-3 and AF-4. All the others are covered by D6, D7, decision
    B, the one-disposer rule, H-R1 and `framework.md`'s execution-approval
    rules.
  - After remediation, the remediation list has a `Remediated:` line for
    each of AF-1 to AF-7 (AF-3 by R2, after owner question 2), and no
    minor finding is left.
  - The review checker is still at 0.
- **Limitation:** the replay is S3's reading of the archived records, as
  S2 noted for its imagined entry numbers. It is not a run of the drafts,
  which nothing can execute before A4b and C1.

### Automated Evidence 5: the A1a items landed — passed

Recorded in 7.1 (`evidence/final/ae5-items-landed.txt`).

### Automated Evidence 6: each sitting is recorded — passed after a record fix

- **`evidence.md`:** each of the five sittings records:
  - the exact launch command (the 2.1 form, with each task file and
    pair);
  - the requested pair;
  - the helper's result (`launched`, `packet-delivered`, one `started`
    attempt);
  - the session id;
  - the observed model and thinking.

  The records are 2.1, 3.1, 4.1, 5.1 and 6.2.
- **Every pair matches D1:**
  - S1: Opus 5.5 medium.
  - S2: Fable 5.1 high.
  - S3: Opus 5.5 high.
  - R1: Fable 5.1 high, because its material findings are labelled
    judgment.
  - R2: Fable 5.1 high, because Q1 gives new wording.
- **Paths:** at each completion check, `git diff --name-only` from the
  sitting's B listed only paths its task permits (2.2, 3.2, 4.2, 5.1 and
  6.2).
- **`progress.md` and commits:** the check as first run did not hold.
  - S1 and S3 named none of their commits in `progress.md`. S2, R1 and R2
    named all their commits except the closing one, which a commit cannot
    contain.
  - No sitting task asked for hashes, so this is a plan gap, not a sitting
    defect. It was noted at 2.2.
  - **Correction:** the orchestrator appended "Sitting commits (added by
    the Execute orchestrator, 2026-11-09)" to `W/conversion/review/
    progress.md`. It lists every sitting's commits from `git log` and
    changes nothing else. That path is inside the change's Boundaries.
  - After the fix, all 26 sitting commits are named.
- **Limitation:** the commit list is the orchestrator's, not each
  sitting's own row. Change Review may judge whether this meets AE6's
  intent.

### Automated Evidence 7: boundaries held and validation passes — passed

- **Commands:**
  - `git diff --name-only $(git merge-base HEAD main)`, staged, in
    `evidence/final/ae7-boundaries.txt`;
  - `openspec validate draft-review-workflow --strict`, in
    `ae7-validate.txt`;
  - `git diff --cached --check $(git merge-base HEAD main)`.
- **Result:**
  - The paths are only:
    - `C/`;
    - `W/conversion/review/`;
    - `W/drafts/review.md` and `W/drafts/review.mapping.md`;
    - `W/drafts/templates/`;
    - `W/conversion/drift/register.md`, where only the Notes cell of the
      seven A1a rows changed (43 lines before and after, 7 changed);
    - `W/STATUS.md` and `W/HANDOFF.md`.
  - Nothing changed under `openspec-kit2/`, `W/bin/`, `W/docs/` or
    `W/history/`.
  - Validation exits 0: "Change 'draft-review-workflow' is valid", with
    `skip_specs` and zero deltas.
  - The whitespace check exits 0. S3's blank line at the end of a file was
    removed in `894d23e0`.

### Task approval

As recorded in 1.3 (design D2):
- The plan's execution approval at Plan Review ("Approve", stable at
  `d3692844`, recorded at `098fc54e`) approves the five task files
  word for word, with the blob ids listed in 1.3. That approval passed.
- The separate ask before each launch was **waived** by the owner: "If I
  pre-approve it in the plan, I shouldn't have to approve it again." It is
  recorded as waived, not passed.
- No task file was edited:
  `git diff --quiet d3692844 -- openspec/changes/draft-review-workflow/sittings/`
  exits 0.

### Human Acceptance 1: the owner reads the drafts — pending

Pending after independent review (Change Review). R2's handoff note in
`progress.md` gives the reading order. The three named points are:
- item 11's fix in the idea-ledger review template;
- the `review disposition` entry's name and place in each ledger;
- `documents-match-plan` in `review.delivery`.

### Pending real-use proof

The drafts are first used when A4b adopts them and C1's renderer and C2's
grouped view read them. That use is still pending.

## Deviations and run events (for Change Review)

1. S2 and S3 each stopped on the account's five-hour rate limit. Messages
   saying "Continue", sent from outside this run and presumably by the
   owner, resumed them. No sitting was relaunched or sent anything by the
   orchestrator (3.1, 4.2).
2. Record commit `302992ec` landed during S3's one-minute resumed run,
   against D2 step 4. It touched only `C/`, and nothing was mixed (4.2).
3. S3 was recorded as blocked and escalated (4.2). The escalation was never
   sent, because the blocker cleared first.
4. For AE6, the orchestrator added the sitting commit list to
   `progress.md` (above).
5. Owner question 1 widened item 29 to task granularity for delegation.
   The owner approved the wording, which R2 drafted at `plan-faithful`,
   with held items H-K6 to H-K8 for A4b (6.1, 6.2).

## Pre-integration check

Run on the staged delivery (tree below) before this record was added.

```text
pre-integration check: pass
tree: d97321a4450ef8bc84dda36a951aa45e5fa85686
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 208403ms
summary: tests 542, pass 540, fail 0, cancelled 0, skipped 2, todo 0
pre-integration check: mode=full base=9fd9aedde127598b79e6b495d8b586e932d7dfa9 (openspec/changes/draft-review-workflow/model-roles.yaml changes kit behaviour)
```

## Change Review round 1: attribution of the resume messages

- The owner confirmed on 2026-11-09: "I sent the continue messages". The
  "Continue" messages that resumed S2 (3.1) and S3 (4.2, both
  resumptions) were the owner's. Review finding CR2 is resolved
  (`findings.md`, Change Review round 1).

## Change Review round 1: corrections CR1, CR3 and CR4

Made by a new Change Execute session (Claude Opus 5.5, high) on
2026-11-09. It follows the handoff in `findings.md`, Change Review round 1,
"Correction handoff to Change Execute", which the owner approved ("Approve .
I sent the continue messages"). The session made the corrections itself,
launched no sitting and edited no task file. W is
`roadmaps/action-framework-conversion/workspace/`. Check outputs are in
`evidence/cr1/`.

### CR1: the task standard as approved

- **H-K8** (`W/drafts/review.mapping.md`): "Independent tasks are marked so
  and run in parallel; dependent tasks are in order; small related tasks
  are grouped into one. The writer sizes the tasks; the executor chooses
  the sessions and does not re-split them." is replaced by the approved
  sentences: "Tasks that can run independently are marked so, and
  dependent ones are in order. Small related tasks may be grouped." The
  first two sentences and the parenthesis are kept.
- **G8's summary:** "small related tasks grouped" now reads "small related
  tasks may be grouped". The same summary appears in two more places with
  the same dropped "may", so they were corrected the same way:
  - `W/drafts/review.md`, `review.planning`'s notes (line 102);
  - `W/conversion/review/distillation.md`, G8's departure (line 77).

  The handoff named only G8's row. The two copies were changed because
  they carry the same defect, and CR1's remedy is to align the summary
  with the approved sentences.
- **H-K6:** checked against `for-owner.md`, Owner answers, question 1. Not
  changed. Its `write-plan` clauses repeat the approved sentences. Its
  Purpose replacement ("the decomposition being the writer's") restates
  "its purpose line stops handing decomposition to the executor".
- **H-K7:** checked the same way. Not changed: it adds nothing beyond the
  approved proposal. It leaves out "Small related tasks may be grouped",
  which gives a permission with nothing to check, and "and changes no
  meaning". The second is an omission, not an addition, so it is outside
  what CR1 asked this session to correct. It is noted here for round 2.
- With these changes, the "as approved" claims in 6.2, `W/HANDOFF.md` and
  `W/STATUS.md` hold. No other file states the removed clauses ("run in
  parallel", "re-split", "grouped into one").

### CR3: the reach lists and the example

- `W/drafts/templates/idea-ledger/review-disposition.md`: the reach list in
  the comment is now `objective | research | sequence | meaning | none`,
  as in the header.
- `W/drafts/review.md`: both "Review disposition entry." Write rules (the
  change ledger's and the idea ledger's) now say "the entry's `reach` is
  the earliest layer any accepted line reaches, or `none` when every line
  was rejected or overtaken". H-I2 and H-I4 give their text as "as
  `drafts/review.md`", so they carry the sentence without an edit.
- `W/drafts/templates/examples/change-ledger/review-disposition.md`:
  - The summary now reads "no execution was live, so none was stopped",
    which agrees with the Route section.
  - The comment calls entry 8 "the first review of the complete delivery",
    as the Round section does.
  - The comment's "the execution stop" now reads "the execution-stop line",
    since no stop happens in the example.

### CR4: the owner sheet

`W/conversion/review/for-owner.md`: one line was added after the paragraph
that says "a yes changes nothing": "The questions below are kept as you saw
them. Your answers, under Owner answers at the end, take precedence; in
particular, question 1 was not drafted as (a)." The handoff gave that
paragraph's location as line 16. In the file it is line 12, at both
`7bc6081a` and `0fbdcd1d`. The line was placed by the quoted text.

### Checks after the corrections

- **Review checker** (from W, `node bin/check-mapping.mjs review`, normal
  and `--strict`): 0 problems and 0 warnings in both modes.
- **Other checkers:**
  - planning 7/7, frame 3/4, change 0/23 problems (normal/strict), equal
    to D6;
  - warnings: planning 3, frame 36, change 25;
  - every output matches `evidence/final/` line for line, apart from the
    header line.
- **Framework untouched:** `git diff --quiet 9fd9aedd -- openspec-kit2/`
  exits 0.
- **`check-framework.mjs`:** exits 0, with 41 `ok` lines and no other
  lines.
- **`check-server.mjs`:** exits 0, with 0 problems; `/api/drafts` lists 4
  actions. No check server was left running. The owner's site (pid 4167626)
  was left untouched.
- **Validation:** `openspec validate draft-review-workflow --strict`
  reports "Change 'draft-review-workflow' is valid", with `skip_specs` and
  zero deltas.
- **Whitespace:** `git diff --cached --check 9fd9aedd`, run on the staged
  correction, exits 0.
- **Boundaries:** the staged paths are the six W files named above, this
  change's `evidence.md` and `evidence/cr1/`. All are inside the change's
  Boundaries.
- **Not rerun:** the AE4 to AE6 records. Their sources (the audit, the
  sittings' launches and `progress.md`) did not change.

### Pre-integration check (correction)

Run on the staged correction (tree below) before this record was added. The
full output is in `evidence/cr1/pre-integration-check.txt`.

```text
pre-integration check: pass
tree: 703bf9c3acf431450697593589c3c07cdfd4b7bb
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 272314ms
summary: tests 542, pass 540, fail 0, cancelled 0, skipped 2, todo 0
pre-integration check: mode=full base=9fd9aedde127598b79e6b495d8b586e932d7dfa9 (openspec/changes/draft-review-workflow/model-roles.yaml changes kit behaviour)
```

## Change Review result

- **Change Review:** ran in two rounds (`findings.md`). Round 1 (isolated
  Stage 1, Opus 5.5 high) found CR1 to CR4; CR2 was resolved by the owner's
  attribution, and CR1, CR3 and CR4 were corrected at `911b5649`. Round 2
  (context-integrated) confirmed them and found CR5, which the owner
  waived. Stable at `911b5649`.
- **Pre-integration check:** the recorded `pass` at tree `703bf9c3` does
  not match `911b5649` (the only difference is the check's own output log);
  **waived** by the owner, not passed (CR5).

### Human Acceptance 1: the owner reads the drafts — passed

- **Owner's words (2026-11-09):** "Okay, I mean I reviewed it. I reviewed the drops. They look good. Um and I do waive the um I waive the um CR5."
- **Observation:** the owner read the drafts (`W/drafts/review.md`,
  `W/drafts/review.mapping.md`, the drafted templates and
  `W/conversion/review/for-owner.md`) and judged that they look good.
- **Limitation:** the owner's statement is general; it does not name the
  three points separately. Completion still needs the owner's own
  approval.

## Change Complete

Run by an osgk-change-complete session on 2026-11-09. The owner launched it with "Okay, complete." A is the accepted checkpoint `0d62e536`. T is `origin/main` at `023860f0`. The base is `9fd9aedd`.

### Completion guards

- **Diagnostics:** OpenSpec preflight `ready`, 1.14.1; `openspec status` planning complete; `openspec instructions apply`, 14 of 14 tasks; `openspec validate draft-review-workflow --strict` valid (`skip_specs`, zero deltas).
- **Review and acceptance:** Change Review is stable at `911b5649` (`findings.md`). CR5 (the pre-integration record mismatch) is **waived** by the owner, not passed. Human Acceptance 1 passed. Every Automated Evidence label (1 to 7) has passed.
- **Specs:** `skip_specs: true`, with no `specs/` folder. The accepted specs are unchanged.
- **Links:** the change folder's Markdown files have no inline, reference or image links to rewrite. No file outside the change folder links to the active change path or depends on it. The workspace mentions the change only by name.
- **Overlap:** T changes 30 paths since the base, and none of them is among this change's 118 paths. T's `roadmaps/action-framework-conversion/roadmap.md` is identical to the change branch's.
- **Used packets:** none. The proposal's packet scan names none.

### Origin item status

- Item A1a in `roadmaps/action-framework-conversion/roadmap.md`, read at T.
- The edit unit is the one-line `- **Status:** Proposed.` item. It becomes `- **Status:** Done; [draft-review-workflow](../../openspec/changes/archive/2026-11-09-draft-review-workflow/).`
- Entry state: the file was clean at HEAD, with bytes equal to T's (sha256 `879dc9cc2be6854a4ff275327e4e3363c4d306b0027f418781c53f8e9a25803a`).

### Practice archive and pre-integration check

`openspec-archive-rehearsal.mjs --change draft-review-workflow --target-ref 023860f0… --run-integration-check --roadmap-file roadmaps/action-framework-conversion/roadmap.md --json`:

```text
status: passed
whitespace: synchronized-specs 0, prospective-integration 0; findings none
specCombination: passed, no comparisons (no touched specs)
pre-integration check: pass
tree: 1078aeeb63946d47280a2abd1f76adcfef71d22c
target commit: 023860f039432716e757f3320f3bcb693fa1acd3
declaration (from T; same as the branch's): 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 193144ms
```

This check runs on the merged tree. It does not depend on the waived CR5 record.

### Archive

- `openspec-native.mjs archive draft-review-workflow --json --yes`: archived as `2026-11-09-draft-review-workflow`, `specsUpdated: false`, with no warnings. The active folder is gone. The change is now only at `openspec/changes/archive/2026-11-09-draft-review-workflow/`.
- `openspec-archive-rehearsal.mjs --compare-synced` against the saved practice result: `passed`, no paths. The working tree has no changes under `openspec/specs/`.
- `openspec validate --specs --strict`: 27 passed, 0 failed.
- Links: none to rewrite (see Completion guards).

### Strategy reconciliation

No strategic follow-up. The Done Status entry is the only roadmap write. Delivery matches A1a's outcome:
- items 7, 11, 14 (the review part), 29, 30 and 43 (a) have landed;
- the documentation-family criterion has landed.

The owner widened item 29 to a task standard for delegation. That standard reaches A4b as held items H-K6 to H-K8, which fits A4b's "adoption only" boundary. No priority, sequence, dependency, boundary or objective changes. A1b, A1c, A6 and A4b remain Proposed. C2's dependency on the `of:` shape is now met, which is the runtime roadmap's concern.

**Limitation:** the workspace's `W/STATUS.md` still names Change Review and the owner's read as next. Completion does not edit delivered workspace files. The next workspace update can correct it.
- Paseo workspace `wks_c6d5a99f8afa9c27`, its worktree and its branch are retained (human-managed).
