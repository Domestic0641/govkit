# Declare a pre-integration check

A project can declare one verification command that the Kit runs on the exact
tree integration will produce. If the project's own release gate would fail,
the change stops before integration rather than after it.

The rules are owned by
[Run the project's declared pre-integration check](../standards/testing-and-evidence.md#run-the-projects-declared-pre-integration-check).
This page is the adoption reference.

## Declare the check

Add `.osgk/integration-check.yaml` to the project and commit it:

```yaml
version: 1
command: [node, scripts/pre-integration-check.mjs]
timeout: 300
reuse-practice-pass: true
```

- `version` must be `1`.
- `command` is a non-empty list of argv strings, run directly with no shell.
  A project that needs several steps points `command` at its own script.
- `timeout` is optional: positive whole seconds, default `300`, maximum `600`.
  Time the command spends waiting for the host test lock does not count; see
  [Report lock waits](#report-lock-waits).
- `reuse-practice-pass` is optional: `true` (the default) or `false`. Set it to
  `false` when the check reads change evidence, `HEAD`, history, refs, time or
  the environment, or anything else that can differ between the practice run
  and the final run. See [When the Kit runs it](#when-the-kit-runs-it).

Any other key, a missing or wrong `version`, an empty or non-string `command`, a
`timeout` that is not a positive whole number, or a `reuse-practice-pass` that
is not a boolean makes the declaration invalid, and the helper reports
`invalid-declaration` with the reason. A `timeout` above `600` is
`invalid-declaration` with the reason `timeout-above-ceiling`; see [Upgrade
notes](#upgrade-notes).

## What the result means

`./osgk integration-check run` prints one record: `status`, the checked tree
id, a digest of the declaration, the command, the exit code, the duration, a
short sanitized output tail, the seconds waited for the host lock
(`lockWaitSeconds`) and a reason.

| Status | Meaning |
| --- | --- |
| `pass` | The command exited `0` within its timeout. |
| `reused` | A matching earlier pass stood for this tree; nothing ran. The record names `reusedFrom` and the reason. |
| `fail` | Non-zero exit, start failure or a dirty checkout. |
| `timed-out` | The command ran past its timeout, after adding the lock-wait seconds it reported. Handled like `fail`. |
| `none-declared` | No declaration exists; nothing ran. Not a failure. |
| `invalid-declaration` | The file is malformed; nothing ran. |

The helper exits `0` for `pass`, `reused` and `none-declared`, and non-zero
otherwise, including `timed-out`. Only `pass` is a pass: a `reused` result is
recorded as `reused from <practice tree id>`, never as a pass on the new tree.
When `--practice` is given and the check runs, the record also carries `reuse:
{applied: false, reason}`.

## Report lock waits

A project whose check waits for a shared host test lock can keep that time out
of the timeout. The Kit supplies the path of a file in a fresh temporary
directory in the environment variable `OSGK_LOCK_WAIT_FILE`; the command
creates the file. The command writes into it the total seconds it has waited
for the lock: a number for completed waits, followed by
`waiting-since <epoch-ms>` while a wait is in progress (for example
`12.4 waiting-since 1763520000000`). Write it atomically (write a sibling
file, then rename).

When the timer fires, the Kit reads the file. If the timeout plus the reported
seconds is still ahead, it waits again; otherwise it stops the command and
reports `timed-out`. It reads the file only when the timer fires, never more
than once a second. A missing, unreadable or malformed file counts as no wait,
so a command that never writes it is timed by wall clock. The extension has no
cap. The record's `lockWaitSeconds` and the CLI line `lock wait: N s` show the
seconds reported.

## When the Kit runs it

- **Change Complete** is the gate, in two places:
  1. **Before the real archive.** Once the practice archive passes, Complete
     runs `openspec-archive-rehearsal.mjs --run-integration-check`. That helper
     checks the tree the archive would integrate: the default tip `T` merged
     with the change branch plus the practice archive. It runs `T`'s declaration
     and, when the change branch holds a different or newly added declaration,
     that one too, and reports the checked tree id, `T`'s commit id, each
     declaration's digest, the change name and the checked tree's file listing
     (path, mode, blob). Complete saves that JSON outside the repository.
     Nothing in the repository changes.
  2. **At the pre-integration step.** After the completion checkpoint, Complete
     recomputes the exact tree integration will produce and runs
     `./osgk integration-check run --ref <throwaway> --practice <saved JSON>`,
     naming the rehearsal JSON it saved at step 1. The helper reports `reused`
     and runs nothing only when the practice run passed (and its saved tree
     listing rebuilds its tree id), the default tip `T` is unchanged, the
     declaration digests are the same, no declaration sets
     `reuse-practice-pass: false`, and the integrated tree differs from the
     practice tree only in this change's archived `evidence.md` and `evidence/`
     files. Otherwise it runs the check and states the first condition that
     failed (`practice-unreadable`, `practice-unverified`, `practice-not-passed`,
     `target-changed`, `declaration-changed`, `opted-out` or
     `tree-differs:<path>`). A waiver is never reused. Reuse assumes the tree's
     content is the check's only input, so a check that reads anything else
     should opt out.
- **Change Execute and Change Review** do not run or check it. Execute runs and
  records the tests that cover what it changed, and Complete's gate decides.

## When it fails

A failure makes no archive, link, roadmap or integration effect, and the full
result is recorded in `evidence.md`.

- **Before the real archive** the change stays active. Complete restores any
  prepared roadmap file, records the result, and routes the defect: a failing
  or timed-out command, or an invalid declaration held by the change branch,
  returns to Change Execute; an invalid declaration held only by `T` is a
  project-configuration stop for the owner.
- **After the real archive** the change is already archived on its own
  unintegrated branch, so the recovery below applies.

Only an exact owner waiver under the shared override rule can let integration
continue. The waiver names the change, the failing result, the checked tree id
and the risk. Complete then discloses the failure and risk and records
`pre-integration check: waived`; it never records or describes a pass, and the
waiver covers that result on that tree only.

## If the change is already archived

A change archived on its own unintegrated branch whose check fails takes one
narrow route. Complete commits a recovery checkpoint and records a
`pre-integration-check` stop in the archived `evidence.md`. Change Execute then
changes implementation files only and appends the correction and a
passing rerun of the failing part Complete's record names; Change Review
checks that correction; Complete resumes at the
pre-integration step with the correction as the tree it integrates. A fix that
would change accepted requirements needs a new change, and the change is never
unarchived.

## Upgrade notes

The maximum `timeout` is now `600` (it was `3600`) and the default is `300`
(it was `900`). A declaration above `600` is `invalid-declaration` with the
reason `timeout-above-ceiling` until the project migrates. Choose one route:

- **Adopt the wait file and lower the timeout.** Make the check's runner write
  its host-lock waits to `OSGK_LOCK_WAIT_FILE` (see
  [Report lock waits](#report-lock-waits)), then declare a `timeout` of at most
  `600`.
- **Hold the Kit version** until the project is ready to migrate.
- **Shorten the check.** If the run exceeds 600 s even without lock waits,
  shorten it or move large tests to a slow lane.

For example, dagster-etl declares `timeout: 3600`. Whether its run without lock
waits fits in 600 s is unverified, so it may need the third route.

## No declaration

A project without `.osgk/integration-check.yaml` behaves as before. Complete
records the single line `pre-integration check: none declared` and
continue.

## Trust and self-containment

The command runs with the invoking user's environment and no sandbox. A
declared command is project code the project already trusts at this boundary.

Without `--ref` the command runs in the working tree itself, which is
required only to have no unstaged or untracked non-ignored change, so ignored
files it reads can still affect the result. With `--ref`, the command runs in a
fresh detached worktree of that commit outside the repository, so it must not
depend on untracked files or on state left by an earlier run. Make it
self-contained: install anything it needs, and keep it as small as the
project's risk justifies.

## The Git environment the check runs in

When Change Complete runs the check from the practice archive
(`openspec-archive-rehearsal.mjs --run-integration-check`), the merged tree's
new objects exist only in a temporary object store. The check therefore runs in
a private temporary repository, not in a linked worktree of yours. Its `HEAD`
is the target commit, detached, and its index and files hold the merged tree.
It reaches the objects through its own `objects/info/alternates`: the temporary
store first, then your repository's objects. The command receives the caller's
environment with no Kit-set object-store variables, so a project does not need
to keep or clear `GIT_OBJECT_DIRECTORY` or `GIT_ALTERNATE_OBJECT_DIRECTORIES`.
A repository the check creates, and a `git clone` or `git clone --depth 1` of
it, behaves as it does in a plain shell.

The private repository carries over:

- your refs, including symbolic refs such as `refs/remotes/origin/HEAD`, so
  `origin/<default branch>` and tags resolve;
- the `remote.*` and `url.*` settings from your repository's own (local)
  config; global and system settings still apply as usual;
- `lfs.storage`: your repository's local value when set, otherwise your
  repository's LFS store, so Git LFS finds local objects.

It does not carry over:

- your repository's hooks: they do not run, though a global `core.hooksPath`
  still applies;
- your repository's other local settings, such as `core.autocrlf`, `user.*` and
  every `filter.*` setting. A Git LFS filter installed only locally
  (`git lfs install --local`) is therefore not carried over; LFS content is
  checked out when the filter is in your global or system config, the usual
  setup;
- relative remote URLs: they are copied as written and resolve against the
  private repository, not yours.

A check that looks at `git worktree list` or at your repository's own `.git`
path sees a different layout here: there is no linked worktree.

A project's check must not rely on inherited repository-selecting variables
(`GIT_DIR`, `GIT_WORK_TREE`, `GIT_INDEX_FILE`, `GIT_COMMON_DIR`,
`GIT_NAMESPACE`, `GIT_PREFIX`); clear them at the start of the test session.
Object-store variables that your own environment sets are passed through
unchanged; only the Kit no longer sets them. If
it wraps `subprocess.Popen` or a similar entry point to do this, keep it a
class so code that subclasses or type-checks it still works.

To reproduce the gate's environment, run the practice archive with
`--run-integration-check`.
