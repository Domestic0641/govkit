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
