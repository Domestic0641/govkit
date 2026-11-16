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
timeout: 900
reuse-practice-pass: true
```

- `version` must be `1`.
- `command` is a non-empty list of argv strings, run directly with no shell.
  A project that needs several steps points `command` at its own script.
- `timeout` is optional: positive whole seconds, default `900`, maximum `3600`.
- `reuse-practice-pass` is optional: `true` (the default) or `false`. Set it to
  `false` when the check reads change evidence, `HEAD`, history, refs, time or
  the environment, or anything else that can differ between the practice run
  and the final run. See [When the Kit runs it](#when-the-kit-runs-it).

Any other key, a missing or wrong `version`, an empty or non-string `command`,
an out-of-range `timeout`, or a `reuse-practice-pass` that is not a boolean makes the declaration invalid, and the helper
reports `invalid-declaration` with the reason.

## What the result means

`./osgk integration-check run` prints one record: `status`, the checked tree
id, a digest of the declaration, the command, the exit code, the duration, a
short sanitized output tail and a reason.

| Status | Meaning |
| --- | --- |
| `pass` | The command exited `0` within its timeout. |
| `reused` | A matching earlier pass stood for this tree; nothing ran. The record names `reusedFrom` and the reason. |
| `fail` | Non-zero exit, timeout, start failure or a dirty checkout. |
| `none-declared` | No declaration exists; nothing ran. Not a failure. |
| `invalid-declaration` | The file is malformed; nothing ran. |

The helper exits `0` for `pass`, `reused` and `none-declared`, and non-zero
otherwise. Only `pass` is a pass: a `reused` result is recorded as `reused from
<practice tree id>`, never as a pass on the new tree. When `--practice` is given
and the check runs, the record also carries `reuse: {applied: false, reason}`.

## When the Kit runs it

- **Change Execute** stages the delivery, runs the check, and records the
  result in `evidence.md` before its checkpoint. This is an early warning.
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
- **Change Review** confirms Execute recorded a `pass` (or `none-declared`)
  whose tree matches the delivered checkpoint apart from `evidence.md`, and
  flags any edit to the declaration. Review does not rerun the check.

## When it fails

A failure makes no archive, link, roadmap or integration effect, and the full
result is recorded in `evidence.md`.

- **Before the real archive** the change stays active. Complete restores any
  prepared roadmap file, records the result, and routes the defect: a failing
  command, or an invalid declaration held by the change branch, returns to
  Change Execute; an invalid declaration held only by `T` is a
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
changes implementation files only and appends the correction and a fresh
passing result; Change Review checks that correction; Complete resumes at the
pre-integration step with the correction as the tree it integrates. A fix that
would change accepted requirements needs a new change, and the change is never
unarchived.

## No declaration

A project without `.osgk/integration-check.yaml` behaves as before. Execute and
Complete each record the single line `pre-integration check: none declared` and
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
