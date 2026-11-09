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
