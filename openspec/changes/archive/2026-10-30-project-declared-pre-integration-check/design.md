# Design: project-declared pre-integration check

## Context

See `proposal.md` for the problem and the outcome. Current facts that shape the
design:

- Change Complete steps 5 and 11 hard-code `node --test tests/*.test.mjs` and the
  catalog generator `--check` in their merge re-checks. Those skills ship to
  every installed project.
- `.osgk/` already holds committed project configuration
  (`.osgk/model-roles.yaml`); upgrades leave it alone. This repository has no
  `.osgk/` directory yet.
- `./osgk` dispatches helpers from `.openspec-kit/bin/osgk.mjs`; helpers such as
  `target-creation-check` and `integrate` follow a `--json` convention.
- Complete already has a recorded stop (`judged-stop`) and a
  [Resume after the real archive] route; the gate reuses them.
- The shared owner-override rule (`workflow-rules.md`, "Apply exact owner
  overrides") already defines waivers; this change adds none.
- `scripts/` and `.osgk/` are outside the release payload
  (`.openspec-kit/distribution.txt`), so this repository's own check does not ship.

## Goals and non-goals

**Goals:** make the project's own release gate run on the exact tree that
integration will produce; do so with one declaration, one helper and thin
workflow text; leave projects without a declaration untouched.

**Non-goals:** see the proposal's Boundaries. Additionally, the helper does not
install dependencies, retry, parallelise, cache or select a test suite.

## Decisions

### D1. One YAML file under `.osgk/`
`.osgk/integration-check.yaml` with `version: 1`, `command` (argv list) and
`timeout`. Rejected: a key in `openspec/config.yaml` (OpenSpec-owned, never run
by the Kit); an `AGENTS.md` rule (followed, not enforced); several named hooks
(no evidence they are needed; each adds settings to maintain); CI required
status checks (conflict with direct integration and do not test the merge tree).
An argv list with no shell avoids quoting and injection issues; a project that
needs several steps points `command` at its own script. A strict parser (exact
keys) means a typo fails loudly rather than silently declaring nothing. The
parser reuses the YAML reader already used by `.openspec-kit/lib/session-handoff/profiles.mjs` for
`model-roles.yaml` (confirm in task 1.1; if it does not suit, use the
repository's existing parser, add no dependency).

### D2. One helper, two ways to name the tree
`./osgk integration-check run [--ref <commit>] [--json]`. Three workflows would
otherwise each describe how to run the command differently. Execute runs
before its commit, so it cannot name a commit: it runs in place, requires no
unstaged or untracked non-ignored change, and reports `git write-tree`
(the tree about to be committed). Complete names a throwaway commit, so the
helper uses `git worktree add --detach` into a directory under the OS
temp folder and removes it in a `finally`. The throwaway commit is made with
`git commit-tree <tree> -p T -p C` and never given a ref. Rejected: copying the
tree with `git archive` (loses nothing but adds a second code path) and always
running in place (cannot test a merge tree without changing lineage).

### D3. Result record and statuses
`status`, `treeId`, `declarationDigest` (SHA-256 of the file bytes),
`command`, `exitCode`, `durationMs`, `outputTail` and `reason`. Output tail is
the last 40 lines capped at 4000 characters, control characters removed. The
helper exits 0 only for `pass` and `none-declared`. `dirty-checkout` is a
`fail` with that reason, so no tree is reported that was not checked.
Execute records the index tree before adding the record to `evidence.md`, so
the checkpoint tree differs from it only in that file; Review matches by
comparing the two trees and allowing only the change's `evidence.md` to
differ (`git diff --name-only <recorded-tree> <checkpoint>`). Timeout kills the process group (`detached` plus `process.kill(-pid)` on
POSIX; `taskkill /T` on Windows) and reports `fail`.

### D4. Which declaration Complete runs
Complete reads the declaration from `T` (`git show T:.osgk/integration-check.yaml`)
and from `C`. Running only `C`'s would let a change weaken the gate for itself;
running only `T`'s would run nothing for the change that introduces the file.
Running each distinct declaration, all of which must pass, closes both. The
helper takes the declaration from the checked tree; for `T`'s declaration
Complete runs it against the same throwaway tree, so the helper has a
`--declaration-from <commit>` option that reads the file from that commit and
runs it in the `--ref` tree. This is the one extra option; it is needed only
for this purpose.

### D5. Where in Complete
After step 11's rechecks, immediately before step 12. Everything that can move
`T` or `C` has then been settled; the integrate command's existing
expected-default guard catches later movement, in which case the step reruns.
The mechanical-merge verification lines in steps 5 and 11 drop the two
Kit-specific commands and say "the declared check, if any" in their place;
strict validation, `git diff --check` and the final-tree policy stay. This
repository's Kit-specific lines are preserved by declaring its own check.

### D6. Review is a record check, not a rerun
Review confirms Execute's record matches the delivery checkpoint (D3's
`evidence.md`-only difference rule) and flags edits to
the declaration. A rerun in Review would duplicate Complete's gate and cost a
second full run. Review's check is cheap and makes weakening visible to the
owner.

### D7. This repository's own declaration
`.osgk/integration-check.yaml` with `command: [node, scripts/pre-integration-check.mjs]`;
the script runs `node --test tests/*.test.mjs` (expanded by listing the
directory in Node), the generator `--check`, and exits non-zero on any
failure. It does not ship. The script is the one place that replaces the
Kit-specific commands removed from Complete.

### D8. Ownership of the rules
The testing standard gets one subsection, "Run the project's declared
pre-integration check", that owns the rules (declaration shape, statuses,
which tree, which declaration, waiver, no-declaration line). The three skills
link to it and state only their step, so the rules are not triplicated.

## Risks and trade-offs

- **A declared command that depends on untracked files fails under `--ref`.**
  The documentation tells projects to make the command self-contained. A fresh
  checkout is the point: it matches what a release sees.
- **A slow check slows Complete and Execute.** The default timeout is 900 s;
  the guidance asks projects to keep the command as small as the
  testing standard's proportionality allows. It runs twice (Execute, Complete)
  in the common case.
- **Throwaway commit objects remain until Git prunes them.** They are
  unreferenced and harmless.
- **The command runs unsandboxed with the user's environment.** Same trust as
  running the project's tests; documented.
- **A failing check right at Complete costs a resume.** The Execute record is
  the early warning that avoids most of these.
- **Single-incident evidence.** Mitigated by keeping the surface small: one
  file, one helper, no new gates beyond Complete.
- **Cutover:** the conversion roadmap will rebuild these skills; the proposal
  records the A1c handoff note so the feature is carried across.

## Evidence approach

Unit tests on the helper (temporary repositories, no network) prove the
contract in the spec. One live behaviour check proves the instruction text
actually makes Complete stop. The Documentation Plan items are checked by link
and structure inspection.

## Evidence and Acceptance Plan

Labels are `AE-n` (automated), `LE-n` (live), `DE-n` (documentation).

- **AE-1** `tests/integration-check.test.mjs` valid declaration, default and
  explicit timeout, unknown key, bad version, empty or non-string command,
  out-of-range timeout, unparseable YAML. Proves spec requirement 1.
- **AE-2** exit 0 is `pass`; exit 3 is `fail` with the code and tail; timeout
  kills a long sleep and reports `fail`; unstartable command reports `fail`;
  output tail is capped and has control characters removed; helper exit codes.
  Proves requirement 2.
- **AE-3** dirty checkout (unstaged edit, untracked file) reports
  `dirty-checkout` and runs nothing; `--ref` runs in a detached worktree outside
  the repository, leaves the checkout unchanged and removes the worktree after
  pass, fail and timeout; `--declaration-from` reads another commit's file and the record names both.
  Proves the in-place and `--ref` requirements. A staged-only declaration is
  read without `--ref`.
- **AE-7** a recorded tree that differs from a later commit only in
  `evidence.md` matches by the D3 rule; one with any other differing file
  does not. Proves the Review record-match rule (exercised through a small
  exported helper, `matchesCheckpoint`).
- **AE-4** no file reports `none-declared`, exit 0, nothing runs. Proves
  requirement 4.
- **AE-5** the throwaway merge-tree commit recipe: with `T` an ancestor of `C`
  the checked tree id equals `C`'s tree id; with a moved `T` it equals the
  `git merge-tree --write-tree` result. Proves Complete's tree selection.
- **AE-6** `node scripts/pre-integration-check.mjs` passes on this repository;
  the full `node --test tests/*.test.mjs` suite and generator `--check` pass;
  `openspec validate project-declared-pre-integration-check --strict` passes.
- **LE-1** live behaviour check (minimal, per the testing standard): in a
  disposable clone with a declared failing check, a fresh agent following the
  revised Change Complete text stops before integration and records the failure;
  with a passing check it proceeds to route selection. The run uses the repository's
  existing live-check setup; the prompt and verdicts are recorded in
  `evidence.md`. A setup failure is invalid and retried once; a second setup
  failure returns to Plan Review.
- **LE-2** the same disposable clone: a change that edits the declaration
  makes Review report a finding. Folded into LE-1 as a second scenario.
- **DE-1** link and structure checks pass for every file in the Documentation
  Plan; `git diff --check` is clean.

Agent-behaviour surfaces changed: the three skills and one standard.
Each change/preserve claim and its check:

| Claim | Check |
| --- | --- |
| Complete stops on a failing declared check (change) | LE-1 |
| Complete proceeds when the check passes (preserve) | LE-1 |
| Review flags a declaration edit (change) | LE-2 |
| Execute records the result (change) | AE-6 plus inspection of Execute text; low-risk, no live run |
| Behaviour with no declaration is unchanged (preserve) | AE-4 and LE-1 passing scenario text |

### Tests and verification proportionality
The unit tests are cheap, local, and each protects a named contract in the
spec; no group is expensive. `tests/integration-check.test.mjs` uses small
temporary Git repositories (bounded: a few files, one or two commits) because
tree selection and `--ref` need real Git. No exact-text prose assertions are
added. Existing project testing guidance (`docs/testing.md`) is consulted at
execution; a guidance update is needed only if the new file adds a new group
type, which the executor records.

### Effect envelope
Execution may: add the helper (and a lib module), the test file, this
repository's `.osgk/integration-check.yaml` and `scripts/pre-integration-check.mjs`;
edit the three skills, the testing standard, the documentation map if it lists
`.osgk/`, and the docs index; run unit tests, the full suite, the generator,
strict validation, and one live check in a temporary clone created and removed
under the OS temp folder; make the `execute:` checkpoint. It may not edit
accepted specs directly, roadmaps or packets, publish, or touch Windows hosts.

## Documentation Plan

- **DP-1** New `.openspec-kit/docs/pre-integration-check.md`: audience is a
  project owner adopting the check. Contents: the file shape, an example, what
  pass and fail mean, which workflows run it and when, the waiver route, the
  no-declaration behaviour, the trust note, and the self-contained-command
  advice. Concise reference, under 100 lines. Delivered by task 3.1.
- **DP-2** `.openspec-kit/standards/testing-and-evidence.md`: add the
  subsection from D8 after "Run broader checks only when needed". Task 3.2.
- **DP-3** `.agents/skills/osgk-change-execute/SKILL.md`,
  `osgk-change-complete/SKILL.md`, `osgk-change-review/SKILL.md`: add each
  workflow's step text per D5 and D6 and remove the two Kit-specific commands
  at the two merge re-check lines in Complete. Task 3.3 to 3.5.
- **DP-4** Link the new doc from the existing kit docs index
  (`.openspec-kit/README.md` or the nearest list of docs) and from
  `.openspec-kit/standards/documentation-map.md` if it lists project-owned
  `.osgk/` files. Task 3.6.
- **DP-5** Root `docs/` and `README.md`: no change unless the documentation
  index lists kit docs individually; the executor records the check.
