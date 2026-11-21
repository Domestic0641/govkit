# Evidence: change-write-and-planning-review (item C4)

Results in the order of [`tasks.md`](tasks.md), each under the Automated Evidence or Live item of [`proposal.md`](proposal.md) it serves. Independent review and Human Acceptance are pending.

## Delivery record

### 1.1 openspec-preflight (D3)

`K/bin/lib/openspec.mjs` (pinned `1.14.1`; `version`, `status`, `list`, `applyInstructions`) and `K/bin/openspec-preflight.mjs`, in the manifest and `COMMANDS`. `check-actions` group 18 (fake CLI): ordinary returns `schemaName`, `artifactPaths`, `isPlanningComplete`; bootstrap runs `openspec list --json` and refuses an existing folder; a wrong version refuses naming 1.13.0 and 1.14.1 in both modes; OpenSpec's stderr is kept; `git status --porcelain --ignored` unchanged. Result: ok.

### 1.2 The preflight at `worktree create` and `meaning written` (G7, G9)

`worktree create` runs the bootstrap preflight in the new worktree; `renderCreate` prints `openspec new change <name>` only after a ready preflight, else `preflight-failed (stop)` with the cause. The `meaning written` route runs the ordinary preflight after its drafts are checked and before commit 1, refusing `preflight-failed (stop) … Nothing was committed on either branch.` with OpenSpec's stderr kept. Proof: `check-actions` group 19 (ready, wrong version, `list` failing) and a new case at the end of group 7 (refs unchanged, `status --change alpha --json` called). The existing group 7 and 9 cases pass with a pinned fake CLI in their env (a labelled session's env now names one; group 9's stub answers `--version` and `status`).

### 1.3 Group 1 checkers (Automated Evidence 1)

All six checkers and `trace.mjs check` report 0 problems before the group commit.
