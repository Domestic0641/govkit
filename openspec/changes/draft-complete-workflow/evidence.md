# Evidence: draft-complete-workflow

W is `roadmaps/action-framework-conversion/workspace/`; K is
`openspec-kit2/`; C is this change folder. Execute orchestrator session:
Pi, `claude-bridge/claude-opus-5-5`, medium, started from `c325ef5c`.

## 1. Start state

### 1.1 Models and worktree

- `paseo provider models pi` lists both D1 slugs:
  `claude-bridge/claude-opus-5-5` (Claude Opus 5.5 1M) and
  `claude-bridge/claude-fable-5-2` (Claude Fable 5.2 1M).
- Worktree clean (`git status --porcelain` empty) on
  `change/draft-complete-workflow` at `c325ef5c`. The plan is unchanged
  since `84f5fd44`; only `plan-review.md` gained the round 2 and approval
  records. The five task-file blobs equal those recorded in
  `plan-review.md`.

### 1.2 Base counts

Outputs: `evidence/base/` (one file per ledger and mode, plus
`check-framework.txt` and `check-server.txt`). Result: **equal to design
D6.**

| Ledger | Normal | Strict |
| --- | --- | --- |
| planning | 7 problems, 3 warnings (exit 1) | 7 problems, 3 warnings (exit 1) |
| frame | 16 problems, 42 warnings (exit 1) | 16 problems, 42 warnings (exit 1) |
| change | 0 problems, 32 warnings | 0 problems, 32 warnings |
| review | 0 problems, 9 warnings | 0 problems, 9 warnings |
| execute | 0 problems, 0 warnings | 0 problems, 0 warnings |

- K: `git diff --quiet d359e0e3 -- openspec-kit2/` exits 0.
  `check-framework.mjs` exits 0 with 41 `ok` lines. `check-server.mjs`
  reports 0 problems: `/api/data` 13 actions, `/api/drafts` 6 actions, 0
  problems each. No server was left listening afterwards.

### 1.3 Task approval

- **Work-launch task text approved verbatim before launch: passed.** The
  source is `plan-review.md`, "Execution approval". The owner's words were
  "approve." (2026-11-10), given in reply to the stable return at
  `84f5fd44`. That yes approves execution and the five task files at
  `84f5fd44` verbatim, with the D1 pairs: `s1-converter.md` (blob
  `5b798ab75851`), `s2-distiller.md` (`6e49b5b10806`), `s3-audit.md`
  (`14beb909def6`), `r1-audit-remediation.md` (`535eeac01a70`) and
  `r2-owner-answers.md` (`b4858acd9264`). The blobs were re-read at
  `c325ef5c` and are equal.
- **Separate ask before each launch: waived, not passed.** Owner's words:
  "If I pre-approve it in the plan, I shouldn't have to approve it again."

## 2. S1: converter (passes 0, 1 and 2a)

### 2.1 Launch record

- **Before (D2 step 1):** orchestrator records committed as `255b6185`
  (`draft-complete-workflow: orchestrator records before S1`). Worktree
  clean on `change/draft-complete-workflow`; B = `255b6185`. Start-state
  checkers: planning 7/7, frame 16/16, change 0/0, review 0/0, execute
  0/0 (problems, normal/strict), equal to D6.
- **Command** (one call, Bash time limit 700 s):

  ```sh
  node .openspec-kit/bin/session-handoff.mjs start --work --task-file openspec/changes/draft-complete-workflow/sittings/s1-converter.md --model claude-bridge/claude-opus-5-5 --thinking medium --task-source owner --approval "approve. (owner, 2026-11-10, execution of draft-complete-workflow at 84f5fd44), approving the task files at 84f5fd44; per-launch ask waived: If I pre-approve it in the plan, I shouldn't have to approve it again."
  ```

- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (`classification: started`), session
  `fe8a42ef-2333-41d8-9142-f1ce20dbc9a2` ("Work #1 [29b9aa1a]"), workspace
  `wks_964b0e4538a16bd3`; requested `pi`,
  `claude-bridge/claude-opus-5-5`, `medium` (selection `owner-named`).
- **Observed** (`paseo inspect`, first call): provider `pi`, model
  `claude-bridge/claude-opus-5-5`, thinking `medium`, cwd this worktree.
  Equal to D1.

### 2.2 Wait and check

- **Wait calls: 1.** `paseo wait fe8a42ef-… --timeout 3300 --json`
  returned `idle`, with nothing run between launch and wait.
- **Commits after B** (`255b6185..984a39a6`):
  - `00c77f5c` S1 pass 0, complete source set and skeleton;
  - `1bbc153c`, `e11fa1a7`, `e2f9569f`, `acd4f319`, `d175b3bc`,
    `6fb5374d`: S1 pass 1-2a, one per source file, in `sources.txt` order
    (skill, `change-completion`, `default-branch-integration`,
    `live-behaviour-checks`, `operations-and-handoffs.md`,
    `agent-action-runtime`);
  - `88a52cc9` S1 done, passes 0-2a;
  - `984a39a6` S1 handoff note, review row lists corrected.

  **Note:** the task names `S1 done` as the closing commit. S1 added one
  more commit after it, which changes two lines of its own handoff note
  in `conversion/complete/progress.md`, a permitted path. Every named
  commit is present, and the extra commit is inside S1's permission. I
  read this as passing D2 step 5's intent (the sitting finished; it did
  not stop part way) and record it here rather than treat it as a
  failure.
- **Files:** `W/conversion/complete/sources.txt`, `ledger.md`,
  `progress.md` (pass rows and the handoff note "S1 → S2", line 35) and
  `catalogue-additions.md`. `sources.txt` holds the four whole files,
  eleven `operations-and-handoffs.md` sections and the
  `agent-action-runtime` requirement "Local archive restrictions preserve
  independent receiving admission" (D3: added, with its entry comment).
- **Paths:** `git diff --name-only 255b6185 HEAD` lists only
  `W/STATUS.md`, `W/conversion/complete/{catalogue-additions.md,
  ledger.md, progress.md, sources.txt}` and
  `W/conversion/drift/register.md`. The register diff changes only the
  three D3 entries, each by one appended "Note (A1c pass 0, …)". The
  STATUS diff changes only the checkpoint line, the complete row and the
  next step.
- **Counts** (outputs in `evidence/s1/`):

  | Ledger | Normal | Strict |
  | --- | --- | --- |
  | complete | 0 problems, 0 warnings | 92 problems (85 `review:` rows and 7 `step:*`, for S2) |
  | planning | 7 problems, 3 warnings | 7, 3 |
  | frame | 16 problems, 42 warnings | 16, 42 |
  | change | 0 problems, 33 warnings (32 at base) | 0, 33 |
  | review | 0 problems, 31 warnings (9 at base) | 0, 31 |
  | execute | 0 problems, 0 warnings | 0, 0 |

  Problem counts equal D6. The added change and review warnings come from
  the new complete ledger's cross-ledger citations (S1's reply names
  them). They are warnings, not problems, and S2's pass 3 is due to
  cite the held rows.
- **K:** `git diff --quiet d359e0e3 -- openspec-kit2/` exits 0;
  `check-framework.mjs` exit 0, 41 `ok`; `check-server.mjs` 0 problems,
  `/api/drafts` 6 actions.
- **Second inspect:** idle, `claude-bridge/claude-opus-5-5`, `medium`.
- **Archive (D2 step 6):** `paseo ls --json` showed the session `idle`.
  `paseo archive fe8a42ef-2333-41d8-9142-f1ce20dbc9a2 --json` returned
  `status: archived`, `archivedAt: 2026-11-10T16:54:30.621Z`.
  `paseo ls --all -g --json` lists it with `status: closed`, and a third
  `paseo inspect` after the archive shows `Archived: true`.
  `paseo ls --all --json` without `-g` returned a capped list of 26
  agents that did not include it. Later confirmations use `-g`.
