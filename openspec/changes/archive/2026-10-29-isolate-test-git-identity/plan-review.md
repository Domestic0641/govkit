# Plan Review

## Round 1

- **Entry:** automatic, from Change Initiate.
- **Checkpoint:** `23117a9b`.
- **Base:** `5cf6fabb`.
- **Coverage:** `new`.
- **Rigor:** Focused. The plan is small and test-only, but it changes how
  every git-running test sets up its fixtures.
- **Stage 1:** isolated. `paseo-session: contained (pi-reviewer)`,
  requested and observed `claude-bridge/claude-opus-5-5` / medium, session
  `607d4c45`. Post-check completed. Limitation: the post-check cannot
  detect pushes or writes outside the worktree. The result validated with
  no problems and was usable.
- **Practice archive:** `passed`. No paths, no whitespace findings.
- **Readiness:** `isPlanningComplete: true` and strict validation passes.
  `skip_specs: true` holds: there are no deltas and no accepted requirement
  covers test fixtures.

### Stage 2 dispositions

| Finding | Disposition | Correction |
| --- | --- | --- |
| F1: `GIT_AUTHOR_*`/`GIT_COMMITTER_*` override `-c user.*`, including the kit's own `integrate.mjs` merge identity | **Accepted.** Reproduced on this host: with both the environment variables and `-c` set, the author came from the environment. With the identity in a `GIT_CONFIG_GLOBAL` file instead, `-c` won. | D1/D2: the helper writes a temporary global config file containing only `user.*` and points `GIT_CONFIG_GLOBAL` at it. It sets no `GIT_AUTHOR_*`/`GIT_COMMITTER_*`. Repository config and `-c` still take precedence. |
| F2: a simpler alternative was not compared; `osgk-test` already wraps the runner | **Partly accepted.** The `git config user.*` ban stays, because the owner approved it and it is defence in depth: a later location mistake, such as a wrong `-C` path, can't write identity into a real repository. The comparison is now recorded in D1. | Add `--import ./tests/support/git-isolation.mjs` to `osgk-test`. Keep the per-file import for runs of a single file. |
| F3: the scan can't see indirect git use | **Accepted.** | D3 and § Risks now say exactly what the scan covers. Runs through `osgk-test` cover indirect use via the runner import. |
| F4: hashing the shared config is fragile and exercises no leak | **Accepted.** | Task 3.2 compares the shared config's `user.name` and `user.email` before and after the suite. The guard test is the real proof. |
| F5: the explicit-`env` instruction is too broad | **Accepted.** | Task 2.1 is limited to git or kit spawns whose environment doesn't come from `process.env`. None exists today. Synthetic environments are left alone. |
| F6: `grep` without `-r` | **Accepted.** | Use `grep -rnE`. |
| F7: variable classification; config-injection variables; no check on `git init` | **Accepted.** | D1 classifies the variables accurately and also strips `GIT_CONFIG_PARAMETERS` and `GIT_CONFIG_COUNT`. It records why there is no `git init` status check. |

- **Protected meaning:** preserved. The outcome, boundaries and acceptance
  are unchanged: fixtures can't reach the real repository, no `git config`
  identity writes, a guard test, no history rewrite. The changes are to how
  the identity is set and to one runner line in `osgk-test`. That file is a
  repository-only test runner outside the release payload, so it stays
  within the test-only effect envelope.
- **Route:** Change Update in this session. Expected coverage: `bounded`.

### Change Update (bounded, same session)

Applied corrections F1–F7 to `proposal.md` (§ What Changes and § Impact),
`design.md` (D1–D4 and § Risks), `tasks.md` (1.1, 2.1, 3.2) and
`evidence.md` (items 1 and 2).

## Round 2

- **Entry:** automatic, Change Update return.
- **Coverage:** `bounded`.
- **Rigor:** Verification.
- **Stage 1:** context-integrated.

### Stage 1 check of the correction

- F1: the helper sets no `GIT_AUTHOR_*`/`GIT_COMMITTER_*`. The identity lives
  in a temporary `GIT_CONFIG_GLOBAL` file, and the guard proves that `-c`
  still wins. Verified against the reproduction on this host.
- F2/F3: `osgk-test` preloads the helper, and the scan's limit is stated.
  `osgk-test` is outside the release payload.
- F4–F7: task wording and evidence items are corrected, and `grep -rnE`
  is used.
- Outcome, boundaries, acceptance and envelope match the owner-confirmed
  meaning. The only addition is one argument in the repository-only
  `osgk-test`.
- Readiness: `isPlanningComplete: true`, strict validation passes, and
  `skip_specs: true` holds.

### Stage 2

There are no new findings. The plan is **stable**.

### Acceptance preview

- **Automated Evidence 1:** guard test (`GIT_DIR` redirection, identity
  precedence, and the scan for config writes and missing imports).
- **Automated Evidence 2:** `osgk-test` fast and integration suites pass
  (or failures are shown to be pre-existing), and the shared config has no
  `user.*` keys before or after.
- **Automated Evidence 3:** strict validation, `git diff --check`, and a diff
  scope limited to proposal § Impact.
- **Human Acceptance:** none beyond Change Review.
- **Execution authority:** the owner's protected-meaning confirmation
  ("Approve") covers Change Execute of this stable plan.
