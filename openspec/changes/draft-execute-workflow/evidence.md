# Evidence: draft-execute-workflow

W is `roadmaps/action-framework-conversion/workspace/`, K is
`openspec-kit2/`, C is this change folder. Command outputs are under
`evidence/`. Captured outputs have trailing whitespace stripped for the
checkpoint whitespace check; nothing else in them is changed.

## Execute admission

- **Orchestrator:** Execute session at
  `change/draft-execute-workflow@0ce224fa`, `claude-bridge/claude-opus-5-5`
  high (worker role, change overlay), Paseo agent
  `be4cd1b4-cbc1-49fb-9372-f760c1745cbe`, Pi session
  `01a1c14b-390b-7184-945a-664a391a3490`.
- **OpenSpec preflight:** `node .openspec-kit/bin/openspec-preflight.mjs
  --change draft-execute-workflow` returned `ok: true`, `status: ready`,
  OpenSpec 1.14.1 (required 1.14.1), Doctor healthy with no status entries,
  placement `placed-here` at `0ce224fa`, worktree clean.
- **Plan stability:** `git diff --stat 9657d093 HEAD -- C/sittings/` is
  empty. The commits after the reviewed commit, `c8803f8f` and `0ce224fa`,
  are the Plan Review records in `plan-review.md`. Merge base with `main`
  is `d4fadebb`, equal to `main`.
- **Record order (design D2 steps 1, 3 and 5):** the orchestrator commits
  its own records (`C/tasks.md`, `C/evidence.md`, `C/evidence/`) before
  each launch and takes `B` after that commit. It keeps each launch record
  under `/tmp/dew-orch/` until the sitting passes step 5, then writes it
  here with the check.

## 1.1 Models and start state

- `paseo provider models pi` (exit 0; output in
  `evidence/base/provider-models-pi.txt`) lists
  `claude-bridge/claude-fable-5-1` (line 59) and
  `claude-bridge/claude-opus-5-5` (line 61). Both D1 slugs are available.
- Worktree clean on `change/draft-execute-workflow` at `0ce224fa`
  (`git status --porcelain` empty before this record).

## 1.2 Base counts

From W and K at `0ce224fa`, `2>&1` (outputs and exit codes in
`evidence/base/`). The orchestrator's read-only check script lives outside
the repository at `/tmp/dew-orch/checks.sh`; the evidence is these outputs.

| Check | Normal | Strict |
| --- | --- | --- |
| planning | 7 problems, 3 warnings | 7 problems, 3 warnings |
| frame | 11 problems, 42 warnings | 12 problems, 42 warnings |
| change | 0 problems, 25 warnings | 23 problems, 25 warnings |
| review | 0 problems | 0 problems |
| execute | no ledger | no ledger |

- `git diff --quiet d4fadebb -- openspec-kit2/`: exit 0.
- `check-framework.mjs`: exit 0, 41 `ok` lines, no other lines.
- `check-server.mjs`: exit 0, 0 problems; `/api/data` 13 actions,
  0 problems; `/api/drafts` 4 actions, 0 problems. No loopback server left
  running. The one loopback Node listener (`127.0.0.1:8770`,
  `gateway.mjs`, started 2026-10-23) predates this run and is not this
  change's effect.

Result: **equal to design D6.**

## 1.3 Task approval

- **Owner-approved task text (`governed-work`, "Work transitions launch
  with owner-approved task text"): passed.** The owner's words: "execute",
  in answer to Plan Review's stable return asking for a yes that approves
  the five task files at `9657d093` verbatim, with their model pairs, and
  starts Change Execute (`plan-review.md`, round 2, "Execution approval",
  recorded at `0ce224fa`). The approved files, verbatim at reviewed commit
  `9657d093` (blob ids unchanged at `0ce224fa`):
  - `sittings/s1-converter.md` (blob `d68a70d801c3`)
  - `sittings/s2-distiller.md` (blob `fda85e7d2a1c`)
  - `sittings/s3-audit.md` (blob `192c57141b49`)
  - `sittings/r1-audit-remediation.md` (blob `5f29be1765e7`)
  - `sittings/r2-owner-answers.md` (blob `2f201332e8a9`)

  with their model pairs in design D1: S1 Opus 5.5 medium, S2 Fable 5.1
  high, S3 Opus 5.5 high, R1 Fable 5.1 high, R2 Fable 5.1 medium.
- **Separate ask before each launch, model pair included: waived.** The
  owner's words: "If I pre-approve it in the plan, I shouldn't have to
  approve it again." (proposal, Origin; design D2). Recorded as waived, not
  passed. The orchestrator asks no further yes.
