# Plan Review

## Round 1: baseline `f456955ee95ba3eedc44d6bf8bc759d681f6b1b5`

- **Entry:** automatic handoff from Change Initiate.
- **Preflight:** branch `change/harden-release-command`, base `main` /
  `7b83bbb5` (= `origin/main`), clean worktree. The plan is complete
  (`isPlanningComplete: true`). Strict validation passed.
- **Archive rehearsal** (`--target-ref origin/main`): the first run, on
  `initiate:` commit `1ed9c146`, returned `specs-invalid` because the MODIFIED
  failed-publication requirement was over 500 characters. Nothing had relied
  on that commit. I moved the delayed-attestation text into its own ADDED
  requirement without changing its meaning and amended the commit to
  `f456955e`. A rerun on `f456955e` returned `passed`.
- **Classification:** coverage `new`, rigor Focused, isolated Stage 1.
- **Reviewer:** owner-named pair, Opus 5.5 / medium ("i choose open 5.5 low for
  planning + medium for review").
  - Requested: `pi-reviewer` / `claude-bridge/claude-opus-5-5` / `medium`.
  - Observed: the same.
  - Label: `paseo-session: contained (pi-reviewer)`, session
    `37fe5b4a-f88f-43c9-861e-233bdcae6ff8`.
  - Post-check `completed` and cleanup `true`. The post-check cannot detect
    pushes or writes outside the worktree.
- **Result:** `completed` / `review-collected`, with no validation problems.
- **`skip_specs`:** not set. A `release-readiness` delta exists because
  accepted behaviour changes. The classification holds.

### Stage 2 dispositions

| Item | Disposition | Correction |
| --- | --- | --- |
| F1: `--publish --yes` would publish whatever the default branch points to at publish time, not the approved source commit | Accepted, plan defect. Verified against `scripts/release.mjs:130–143` and `docs/release-readiness.md` | Design Decision 2 step 6: `--publish --yes` requires `--source <sha>` and refuses with `release-source-required` or `release-source-changed`. New spec requirement and scenario. Tasks 2.1 and 2.2 and the Documentation Plan row updated. |
| F2: the forced `+refs/tags/v*` fetch overwrites local tags and hides `pi-predecessor-mismatch` | Accepted, plan defect | Non-forced tag refspec; a conflict fails with `release-tag-conflict`. Spec: existing tags unchanged, new scenario. Test checks `git show-ref --tags`. |
| F3: Windows task 4.1 stages loose files, but the test file needs full history and tags | Accepted, plan defect. Verified at `tests/osgk-release-bundle.test.mjs:15–23` | Task 4.1 stages a `git bundle` of `HEAD --tags` and clones it on the host. A design note explains why. |
| F4: "unresolved" is treated as certainly delayed, with no route if later verification fails | Accepted | Spec scenario "Later verification still fails" routes it to the superseding-release requirement. Design Decision 1 and the Documentation Plan describe it as "published, verification pending". |
| Observation: the design and task disagreed on `stderr` and `stdout` | Accepted, wording only | Both streams are kept and matched. |

The other observations need no change: the dirty check is vacuous in a fresh
worktree, `ensureRemoteSource` is kept, and cleanup comes after the build.

**Effect on confirmed meaning.** No correction changes the confirmed outcome.
F1 and F2 restore the owner's boundaries "no change to approval" and "leave
the caller's checkout alone" under the new design. The baseline is still the
same two corrections. The only extra work is the `--source` binding and the
non-forced tag fetch, which are the smallest ways to keep those boundaries.
F1 adds one required flag to non-interactive publication. The interactive path
is unchanged. F3 makes the owner-approved Windows task workable on the same
hosts. F4 narrows wording.

**Route.** Same-context Change Update, then back to Plan Review Preflight. The
baseline `f456955e` is preserved, and the correction is a successor commit.
