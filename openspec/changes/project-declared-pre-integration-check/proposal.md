# Project-declared pre-integration check

## Why

A change can be reviewed, accepted, completed and integrated while the project's
own release gate would fail on the result. In an installed project, a completed
change added a test file that the project's release test catalog did not
classify, and the project's next release failed on the catalog check. The Kit
never ran that check: no Kit workflow runs a project-defined command before
integration. That project now relies on an `AGENTS.md` rule that agents follow
but nothing enforces.

Change Complete does re-verify after a merge, but with commands hard-coded for
this repository (`node --test tests/*.test.mjs` and the catalog generator
`--check`). Those lines ship to every installed project, where they do not apply.

## What Changes

A project may declare **one** pre-integration check in a committed file,
`.osgk/integration-check.yaml`. The Kit runs it at three points.

- **File:** `version: 1`; `command`, a non-empty list of strings run directly
  with no shell; optional `timeout` in seconds (default 900, maximum 3600).
  A project that needs several steps points `command` at its own script.
- **Helper:** `./osgk integration-check run [--ref <commit>] [--declaration-from <commit>] [--json]`. It reads
  the declaration, runs the command, and prints a result record: `status`
  (`pass`, `fail`, `none-declared` or `invalid-declaration`), the tree id it
  ran on, the declaration digest, the exit code, the duration and a short
  sanitized tail of the output. Exit 0 and `pass` are the only pass. Any other
  exit code, a timeout, a failure to start or an invalid declaration is a
  failure. `none-declared` is not a failure.
  - Without `--ref` it runs in the current checkout, which must have no
    unstaged or untracked, non-ignored changes, and reports the tree id of
    the index (`git write-tree`), the tree about to be committed.
  - With `--ref` it checks out that commit in a temporary detached worktree
    outside the repository and runs there. `--declaration-from` reads the
    declaration from another commit, so Complete can run `T`'s declaration
    on the integrated tree.
- **Change Execute** runs the helper (no `--ref`) after its delivery changes are
  staged and before the `execute:` checkpoint, and records the result in
  `evidence.md`. The recorded tree is the staged delivery before that record
  is added. A failure is a delivery defect to correct or a blocker to
  report. This is an early warning, not the gate.
- **Change Complete** is the gate. After step 11's rechecks and before choosing
  the route, it computes the exact tree that integration will produce (the
  tree of `C` when the default tip `T` is an ancestor of `C`, otherwise the
  clean `git merge-tree --write-tree T C` result), wraps it in a throwaway
  two-parent commit and runs the helper on it with `--ref`. It runs the
  declaration found in `T`; when `C` holds a different or newly added
  declaration it runs that one too, so a change cannot weaken the gate for
  itself. Both must pass. A failure stops before any integration effect and
  takes the existing judged-stop and Resume after the real
  archive route. The
  result is recorded in `evidence.md`. The helper replaces the
  Kit-specific `node --test` and generator `--check` in Complete's merge
  re-checks; strict validation and `git diff --check` stay. This repository
  then declares its own check.
- **Change Review** confirms Execute recorded a `pass` (or `none-declared`)
  whose tree matches the delivery checkpoint apart from `evidence.md`, and flags any diff to
  `.osgk/integration-check.yaml` as a finding the owner must see. It does not
  rerun the check.
- **Waiver:** only through the existing exact owner-override rule. Complete
  discloses the failing check, records `waived`, never `passed`, and does not
  claim the check passed.
- **No check declared:** nothing about integration changes. Execute and
  Complete each record one line, `pre-integration check: none declared`.

## Origin

- **Owner direction (2026-10-30):** a Governance Kit improvement discovered in
  an installed project: let a project declare one pre-integration verification
  command in its own configuration; Change Execute records its result; Change
  Complete runs it on the exact archived tree being integrated, after merging
  the default branch, and stops integration on failure; Review checks that it
  is declared and recorded. Keep it generic. Then: "Initiate as a chnage
  immediately".
- **Confirmation:** the owner confirmed this protected meaning (file shape,
  helper, the Execute, Complete and Review roles, waiver, no-check behaviour,
  exclusions and evidence approach) and the standalone route with "This is
  standalone change." and "Yes, I confirm it. (standalone change; confirmed
  planning meaning with workspace provisioning)".
- **Roadmap relationship: standalone.** The best fit is the action-framework
  conversion roadmap (A1c `change.complete`, smaller parts in A1b execute and
  A1a review), which rebuilds the skills this change edits. The owner chose the
  standalone route knowing this. The roadmaps get no edits or status changes.
  Handoff note for A1c: the cutover must carry the pre-integration check
  (declaration file, helper, Execute record, Complete gate, Review check)
  into the replacement workflows.
- **Improvement packet scan:** the active packets (`add-bounded-cheap-classifier`,
  `cross-platform-line-endings`, `domain-packs`,
  `optimize-harness-context-compaction`) are unrelated. None is used or
  dispositioned. No packet was captured for this feature.
- **Plan Review gate considered and removed:** whether a check is declared does
  not depend on the plan, so Plan Review gets no new step.

## Capabilities

### New Capabilities

- `project-integration-check`: the `.osgk/integration-check.yaml` declaration,
  the helper's run and result contract, and the no-declaration behaviour.

### Modified Capabilities

- `change-execution`: Execute runs the helper before its checkpoint and records
  the result.
- `change-completion`: Complete runs the helper on the exact integrated tree
  before integration, stops on failure, and replaces its Kit-specific merge
  re-check commands.
- `change-review`: Review checks the recorded result and flags edits to the
  declaration.

## Boundaries and non-goals

- One command only. No per-workflow hooks, no Plan Review gate, no CI required
  status check integration, no auto-detection of a project's test suite, no
  settings command.
- The helper runs the declared command with the invoking user's environment and
  no sandbox. A declared command is project code the project already trusts at
  this boundary. The documentation says so.
- Linux and macOS are exercised here. The helper uses no shell and no
  platform-specific path logic, but Windows is not exercised and no Windows
  host action is planned.
- A project's command must not depend on untracked files, since `--ref` runs in
  a fresh checkout. The documentation tells a project to make its command
  self-contained (for example, installing dependencies first).
- Existing archived changes and existing installed projects are not migrated.
  A project with no declaration behaves as before.
- No roadmap writes, no push or publication beyond the normal integration.

## Impact

- **Code:** new `.openspec-kit/bin/integration-check.mjs` (and
  `.openspec-kit/lib/integration-check.mjs` if the module size warrants),
  dispatched from `.openspec-kit/bin/osgk.mjs`.
- **Skills and standards:** `.agents/skills/osgk-change-execute/SKILL.md`,
  `.agents/skills/osgk-change-complete/SKILL.md` (steps 5, 11, 12 and the
  merge re-check lines), `.agents/skills/osgk-change-review/SKILL.md`,
  `.openspec-kit/standards/testing-and-evidence.md` (new subsection that owns
  the rules), `.openspec-kit/standards/documentation-map.md` if it lists
  `.osgk/`.
- **Docs:** a new `.openspec-kit/docs/pre-integration-check.md`, linked from
  `.openspec-kit/README.md` or the nearest existing docs index.
- **Repository check:** new `.osgk/integration-check.yaml` and
  `scripts/pre-integration-check.mjs` for this repository (neither ships; see
  `.openspec-kit/distribution.txt`).
- **Tests:** a new `tests/integration-check.test.mjs`.
- **Release payload:** the helper and doc are inside the existing
  `.openspec-kit/` payload; no `distribution.txt` change.
- **Host effects:** none beyond temporary directories created and removed by
  tests. No Windows host actions.
