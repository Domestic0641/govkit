# Allow bracket paths in integrate

## Why

`./osgk integrate-paths` and `./osgk integrate --path` refuse any path that
contains `[` or `]` with "unsafe integration path"
(`.openspec-kit/lib/integrate.mjs`, `validateIntegrationPath`). The check
covers every path changed between the reviewed base and the tip, so renaming
the files on the branch cannot fix it.

This blocked dagster-etl change `add-unified-change-controller` at Change
Complete: it has 25 job files named `Table[Column]`. dagster-etl `master` also
tracks 4 Reporting Model files named `Stewardship Plan[...].json`, so any later
change that touches them would stop the same way.

Investigation showed the refusal protects nothing. Integrate never passes
these paths to Git as pathspecs:

- `changed()` runs `git diff --no-renames --name-only -z <a> <b> --` with no
  pathspec after `--`. Git only produces the paths, and `-z` output prints
  `T[C].json` unquoted.
- `--path` values are compared only as plain strings (`paths.includes(path)`).
  They never reach `git add`, `checkout` or any other Git command.
- Change Complete and the operations standard forward the reported paths
  unchanged to `./osgk integrate`. No other consumer was found.

## What Changes

- `validateIntegrationPath` stops refusing `[` and `]`. The function is
  shared, so `integrate-paths` and `integrate --path` change together.
- It keeps refusing `*`, `?`, backslash, control characters, a leading `-` or
  `/`, drive prefixes, empty, `.` or `..` segments and paths that are not
  normalised.
  - `*` and `?` are also safe inside integrate's own mechanics but stay
    refused (owner-confirmed): Windows does not allow them in filenames, no
    current case needs them, and refusing them leaves room if a later caller
    ever passes paths as pathspecs.
  - Backslash stays refused because it is a Windows path separator; control
    characters stay refused because they can corrupt output and text lines.
- The `default-branch-integration` spec gains a requirement that integrate
  compares paths as exact strings and never passes them to Git as pathspecs,
  with scenarios for accepted bracket paths and still-refused characters.
- Tests in `tests/default-branch-integration.test.mjs` cover bracket paths at
  argument parsing and in a real fixture repository.

## Non-goals

- No `--literal-pathspecs` or `:(literal)` handling: no pathspec exists to
  protect.
- No documentation change: the help text already says "literal
  repository-relative files".
- No kit release, no installation into dagster-etl and no Windows host
  actions. Releasing or installing needs separate owner approval.

## Capabilities

### Modified Capabilities

- `default-branch-integration`: integration path validation accepts `[` and
  `]` and states the literal-comparison guarantee.

## Impact

- Code: `.openspec-kit/lib/integrate.mjs` (one character class).
- Tests: `tests/default-branch-integration.test.mjs`.
- Spec: `openspec/specs/default-branch-integration/spec.md` via delta.

## Origin

- **Owner direction:** owner-requested standalone kit defect fix after the
  dagster-etl Change Complete stop. Planning meaning confirmed by the owner
  ("Approve") in Pi session `01a1adfa-17c0-7717-bd83-3ac0881ffa3e`.
- **Roadmap relationship:** standalone. No active roadmap item covers
  integrate path validation; the change has no sequencing or dependency
  effect on any roadmap. No roadmap bytes are written.
- **Improvement packet scan:** no active packet in `improvements/` covers
  integrate path validation; none used, none changed.
- **Baselines:** the smallest complete outcome is unblocking bracket paths;
  the smallest complete plan is the character-class change plus spec
  requirement and tests. Adding `:(literal)` handling was considered and
  rejected (nothing to protect). Allowing `*` and `?` was considered and
  rejected for the reasons above.
- **Publication policy:** `balanced`, reused from root `AGENTS.md`.
