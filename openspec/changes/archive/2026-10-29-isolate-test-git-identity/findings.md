# Change Review findings

## Round 1

- **Entry:** automatic. Change Execute returned delivery to the planner.
- **Delivered tip:** `e2ca0a66`.
- **Baseline:** `6c6695f1`.
- **Coverage:** `new`.
- **Stage 1:** isolated. `paseo-session: contained (pi-reviewer)`, requested
  and observed `claude-bridge/claude-opus-5-5` / low, session `53fce14c`.
  Post-check completed. Limitation: the post-check cannot detect pushes or
  outside writes. The result validated with no problems.
- **Dispatch note:** the helper ran twice. The first run's output wasn't
  captured, because a log line printed before its JSON broke my parser. That
  run left no live session. I mistook it for a refused start and dispatched
  again. The second result is the one used. The first run's result was
  never read.

### Independent checks (presiding)

- `node --test tests/git-isolation.test.mjs`: 2 pass, 0 fail.
- `./osgk-test` (fast tier): 125 pass, 0 fail.
- `GIT_DIR=/nonexistent/x ./osgk-test`: 125 pass, 0 fail. An inherited bogus
  `GIT_DIR` no longer affects the suite.
- The shared repository config has no `user.email` key (exit 1).
- The worktree has no `node_modules`.

### Stage 2 dispositions

| Finding | Disposition |
| --- | --- |
| F1: execution removed `GIT_CONFIG_GLOBAL: '/dev/null'` from the wrapper in `external-advisory-publication`, although D1 assumed no explicit `env` needed changing | **Accepted as necessary.** That override would have undone the helper. Isolation from the owner's gitconfig is unchanged, and the change is disclosed in `evidence.md`. The design's assumption was incomplete; that is recorded here, and no plan correction is needed. |
| F2: the scan only matches literal `exec*/spawn*('git'…)`, but `docs/testing.md` says "direct git spawns" | **Nonblocking; recorded limitation.** No current file escapes, because every git-running file imports the helper, and `osgk-test` covers inventoried runs. The wording could be sharpened to "spawns that name `git` literally" in a later edit. |
| F3: the integration proof borrowed the main checkout's `node_modules` instead of a baseline comparison | **Accepted as disclosed.** The worktree has no `node_modules`, so `ERR_MODULE_NOT_FOUND` for the dev dependency happens on any commit of this worktree, the baseline included. The failure is environmental, not caused by this change. |

### Result

- **Status:** ready for acceptance. No correction is routed.
- **Automated Evidence 1:** passed, rechecked here.
- **Automated Evidence 2:** fast tier passed, rechecked here. The integration
  tier passed per `evidence.md`, with the F3 limitation.
- **Automated Evidence 3:** per `evidence.md`.
- **Human Acceptance:** none required beyond this review. Owner acceptance
  is still needed before Change Complete.
