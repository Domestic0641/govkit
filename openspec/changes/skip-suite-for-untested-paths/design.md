# Design: skip-suite-for-untested-paths

## Context

`.osgk/integration-check.yaml` declares `node scripts/pre-integration-check.mjs`.
The kit's helper (`.openspec-kit/lib/integration-check.mjs`) runs it in two
layouts:

- **In place** (Execute's staged delivery): `cwd` is the checkout, which must
  have no unstaged or untracked non-ignored files, so the index holds the
  delivery.
- **`--ref`** (Complete's rehearsal and pre-integration step): `cwd` is a
  temporary detached worktree. When a merged tree is supplied, `HEAD` stays at
  `ref` while `read-tree --reset -u` puts the merged tree in the index and
  files. So `HEAD` can differ from the files being checked.

In both layouts the index holds exactly the tree being checked.

## Goals and non-goals

- Goal: skip the full suite when only untested folders changed, without ever
  weakening the gate for kit or test changes.
- Non-goals: areas, catalogs, result reuse, concurrency, kit payload changes.

## Credible baselines and what was kept

- **Outcome baseline:** a fixed skip list with the full suite as fallback.
  That is the plan.
- **Retained addition:** the two organization tests still run in skip mode,
  because they are the only tests that read those folders in the real
  repository; dropping them would let a broken roadmap or improvement link
  through. Cost: under 1 s.
- **Rejected:** diffing `HEAD` (wrong in the `--ref` merged-tree layout);
  an areas/catalog mechanism (routed to the separate improvement).

## Decisions

### D1. What tree and base are compared

- Checked tree: `git write-tree` in `cwd` (the index). This is correct in both
  layouts above.
- Base: `git merge-base HEAD <default>`. `<default>` is the short name from
  `git symbolic-ref --short refs/remotes/origin/HEAD` (minus `origin/`), falling
  back to `main`, resolved as the local branch `refs/heads/<name>`. In the
  `--ref` worktree the repository's refs are shared, so this resolves there too.
- Changed paths: `git diff --name-only --no-renames <base> <tree>`.

### D2. Selection rule

Skip list (prefixes): `roadmaps/`, `improvements/`, `openspec/changes/`,
`openspec-kit2/`.

Run the full suite when any of these hold; otherwise use skip mode:

1. any git step fails or the default branch can't be resolved;
2. the changed-path list is empty;
3. any path is outside the skip list (this covers `scripts/`, `tests/`,
   `.osgk/`, the kit, and everything else).

Rules 2–3 already guarantee that a change to the script, the declaration or
`tests/` runs the full suite; no separate list is needed.

### D3. Skip mode content

Run `node --test tests/roadmap-organization.test.mjs
tests/improvement-organization.test.mjs`, then the generated-catalog check.
Both results gate the exit code as today.

### D4. Reporting

Print one line before running: either
`pre-integration check: full suite (<reason>)` or
`pre-integration check: suite skipped: only untested paths changed` followed by
the changed paths, one per line.

### D5. Testable shape

Export a pure-ish `selectSuite({cwd, git})` that returns
`{mode: 'full' | 'skip', reason, paths}`; the script runs its main body only
when executed directly. The new test drives it against temporary repositories
(importing `./support/git-isolation.mjs` first, per `docs/testing.md`).

## Risks and trade-offs

- A future test that reads a skip-list folder from the real repository would
  be skipped wrongly. Mitigation: the `docs/testing.md` note tells test authors
  to update the skip-mode list or the skip list in that case.
- Wrong base (stale local default branch) could only add paths, which pushes
  toward the full suite; it cannot hide a kit change committed on the branch.

## Evidence and Acceptance Plan

| ID | Claim | Proof |
| --- | --- | --- |
| E1 | Selector chooses skip only for skip-list-only diffs | `tests/pre-integration-selection.test.mjs` on fixture repos: skip-list only → skip; mixed → full; `scripts/`, `tests/` or `.osgk/` change → full; empty diff → full; unresolvable default / git failure → full |
| E2 | Works in the `--ref` merged-tree layout | Same test: worktree whose `HEAD` is the base but index/files hold a tree with a kit change → full; with only skip-list changes → skip |
| E3 | Real skip run is fast and reports the skip | `./osgk integration-check run --ref <commit>` on a roadmap-only commit (fixture branch in a temp clone or this change's own planning-only tip); record output and seconds |
| E4 | Real kit change runs all tests | `./osgk integration-check run` on this change's delivery (which edits `scripts/`), recording "full suite" and the test count |
| E5 | No regression | Full suite passes |

### Tests and verification proportionality

One new cheap test file (temporary git repos, a few seconds). It protects a
named repository-level behavior: the release gate never skips for kit or test
changes. Existing tests do not cover this script's selection. Add it to the
fast tier in `scripts/test-inventory.mjs`. No agent-behaviour surfaces change,
so no live behaviour check applies.

### Effect envelope

Local edits to the four files in the proposal; local test and
`integration-check` runs; temporary repositories under the OS temp directory.
No Windows host actions, no publication beyond the `balanced` policy.

## Documentation Plan

- `docs/testing.md`: add a short section "Pre-integration check selection"
  stating the skip list, what runs in skip mode, the full-suite fallbacks, and
  that a test reading a skip-list folder from the real repository must be added
  to skip mode. No other documentation changes; the kit's adoption page is
  unchanged because the mechanism is project-owned.
