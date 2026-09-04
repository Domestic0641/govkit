# Native Windows execution handoff

## Exact candidate

- Repository: `Domestic0641/openspec-governance-kit`
- Branch: `execute/simplify-toolkit-setup-and-upgrade`
- Required starting commit: populated by the Linux presiding agent in the push
  handoff message; verify `git rev-parse HEAD` before running evidence.
- Change: `simplify-toolkit-setup-and-upgrade`
- Remaining tasks: 4.3, 8.3, 8.4, and 10.1 only.

Do not publish a release, change repository settings, push another branch,
open a pull request, or use a non-disposable target. Do not repair failures by
restoring the retired bootstrap, credential transport, or historical
recognizer. Record a failure at its owning boundary and return it unchanged.

## Prerequisites

Use a clean native Windows checkout, not WSL, with:

- Node.js 20 or newer;
- Git for Windows;
- a `tar` executable that supports gzip archives;
- GitHub CLI 2.99.0 or newer;
- exact `@fission-ai/openspec@1.8.0` available as `openspec`; and
- repository development dependencies installed with
  `npm install --ignore-scripts --no-audit --no-fund`.

Record sanitized output of:

```powershell
node --version
git --version
tar --version
gh --version
openspec --version
git status --short
git rev-parse HEAD
```

Never record credentials, authenticated URLs, temporary paths containing user
identity, or raw GitHub authentication output.

## Automated Windows evidence

From the repository root run:

```powershell
$elapsed = Measure-Command {
  node --test tests/osgk-updater.test.mjs tests/osgk-release-bundle.test.mjs
}
$elapsed.TotalSeconds

node scripts/osgk-release-bundle.mjs v2.0.0 "$env:TEMP\osgk-candidate-one.tar.gz"
node scripts/osgk-release-bundle.mjs v2.0.0 "$env:TEMP\osgk-candidate-two.tar.gz"
Get-FileHash -Algorithm SHA256 "$env:TEMP\osgk-candidate-one.tar.gz"
Get-FileHash -Algorithm SHA256 "$env:TEMP\osgk-candidate-two.tar.gz"
```

Expected results:

- all updater and bundle tests pass without skips;
- the platform journey creates a linked worktree at an exact committed base,
  preserves the dirty project-owned file, refuses a dirty installed-state
  record, and commits only the proposed upgrade;
- current-state recognition is below five seconds;
- focused tests are below thirty seconds;
- both bundle digests are identical; and
- archive creation and inspection require no PowerShell bootstrap, symlink,
  credential pipe, source checkout traversal, or Git ancestry search.

Delete only the two named candidate archives after recording their digests.

## Optional controlled acquisition observation

If the checked-out branch is in a private repository and `gh auth status`
already succeeds, the focused acquisition test is sufficient for this change:
it uses an injected GitHub adapter and causes no remote effect. Do not attempt
to acquire a not-yet-published `v2.0.0` release. Real immutable publication is
later Human Acceptance and has separate authority.

## Evidence return

Return one sanitized report containing:

1. exact commit and native Windows version;
2. prerequisite versions;
3. test pass/fail/skip counts and elapsed time;
4. the platform-journey recognition duration reported by the test output;
5. both candidate bundle digests and whether they match;
6. `git status --short` after testing;
7. any failure code and the smallest relevant output excerpt; and
8. an explicit statement that no release, remote branch, PR, repository
   setting, or external target was changed.

The Linux presiding agent owns incorporation of the returned evidence, task
completion, final validation, and transition to Change Review. The Windows
agent must not mark tasks complete or amend planning artifacts itself.
