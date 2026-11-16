# Design: run-each-tree-once

## Context

See `proposal.md`. Read at base `203b2f084`:

- `.openspec-kit/lib/integration-check.mjs` `runCheck({root, ref,
  declarationFrom, tree, env, storeEnv})` returns one record; `parseDeclaration`
  enforces the key set `version`, `command`, `timeout`.
- `.openspec-kit/bin/openspec-archive-rehearsal.mjs` (around line 454) runs
  `runCheck` on the merged tree `output.whitespace.tree` in a temporary object
  store and reports `integrationCheck: {status, treeId, targetCommit, runs}`.
  That tree object is gone once the helper returns.
- Change Complete step 5 runs the rehearsal with `--run-integration-check
  --json`; step 11 builds `git commit-tree I -p T -p C` and runs `./osgk
  integration-check run --ref <throwaway>` for `T`'s declaration and, when
  different, `C`'s.

## Goals / Non-Goals

**Goals:** skip the step-11 run exactly when the four confirmed conditions hold;
say why whenever it does not; keep the record honest (`reused`, never `pass`).

**Non-Goals:** reusing Execute's or a review fix round's result; reusing a
waiver; any cache across changes; fixing `scripts/test-rules.mjs:187`.

## Decisions

### 1. The helper decides, from a saved file

Complete passes `--practice <path>`; the library function
`decideReuse({root, ref, practice})` returns `{reuse: true, reusedFrom,
reason}` or `{reuse: false, reason}`. `runCheck` gains an optional `practice`
argument (the parsed JSON or the path); it requires `ref`. When the declaration
for this call is absent or invalid, the existing `none-declared` and
`invalid-declaration` results stand and reuse is not considered. Otherwise a
true decision returns `recordResult({status: 'reused', treeId, declarationDigest,
command, reusedFrom, reason})` without running anything; a false decision runs
as today and adds `reuse: {applied: false, reason}`.

Alternative rejected: Complete compares trees itself in prose steps. That puts
a safety decision in agent judgment; a helper is testable.

### 2. The conditions, in order (first failure is the reason)

1. `practice-unreadable`: file missing, not JSON, or lacking
   `integrationCheck.{status, treeId, targetCommit, change, runs,
   checkedTree}`.
1a. `practice-unverified`: the `checkedTree` listing does not rebuild
   `treeId`. Load it into a temporary index (`git update-index --index-info`
   with a temporary `GIT_INDEX_FILE`) and run `git write-tree --missing-ok`;
   no blob objects are needed.
2. `practice-not-passed`: `integrationCheck.status !== 'pass'`.
3. `target-changed`: `git rev-parse <ref>^1` is missing or differs from
   `targetCommit`.
4. `declaration-changed`: the set of non-null declaration digests at `<ref>^1`
   and `<ref>^2` (raw bytes, `digestDeclaration`) differs from the set of
   practice `runs[].declarationDigest`.
5. `opted-out`: either declaration parses with `reuse-practice-pass: false`.
6. `tree-differs:<path>`: compare `git ls-tree -r -z --full-tree <ref>` rows
   (`mode`, `blob`, `path`) with `checkedTree`; every path present on only one
   side or differing in mode or blob must match
   `^openspec/changes/archive/\d{4}-\d{2}-\d{2}-<change>/(evidence\.md|evidence/.+)$`
   with `<change>` regex-escaped. The first failing path (sorted) is named.

This rule is separate from `matchesCheckpoint` in the same module, which
Change Review uses: that one compares the active change's `evidence.md` only,
by `git diff`, between two trees that both exist. The new rule compares the
archived path, includes `evidence/` (Complete archives captured evidence
there), and works from a listing because the practice tree no longer exists.
Share one small helper for the path test only if it fits naturally; the two
rules stay separate because they protect different points.

Success reason: `only-evidence-differs` (or `identical-tree`). Submodule
(`commit`) rows compare like blobs. A different archive date makes every
archived file differ, so it falls back; that is accepted.

### 3. The practice listing

The rehearsal adds `change` and `checkedTree: [{path, mode, blob}]` to
`integrationCheck`, read with `git ls-tree -r -z --full-tree <treeId>` through
the temporary store env before the store is removed. The listing is written
only when the check ran (any status), so a later reader sees the tree that was
checked. The listing is verified against `treeId` at reuse time (condition 1a), so an
altered, truncated or mismatched listing falls back. An alternative (save only
the evidence entries and rebuild **I** with them substituted) was rejected
because the roadmap item asks for the listing and the verified listing is as
safe.

### 4. Opt-out key

`reuse-practice-pass` joins `DECLARATION_KEYS`; non-boolean is
`invalid-declaration` with reason `bad-reuse-practice-pass`. Parsed declaration
gains `reusePracticePass` (default `true`).

### 5. CLI and wording

`--practice <path>` requires `--ref` (`practice-requires-ref`). Text output for
`reused` prints `pre-integration check: reused from <reusedFrom>` then tree and
reason; it never prints `pass`. For a run with `--practice`, it prints
`reuse: not applied (<reason>)`. Exit code for `reused` is 0.

### 6. Workflow text

- Change Complete step 5 already saves the final passing rehearsal JSON
  outside the repository for the step 7 comparison. Reuse that one file: say
  it is the last passing rehearsal (after any retry or trim rerun), record its
  path once in active `evidence.md`, and pass the same path to step 11. No
  second save.
- Step 11: replace "Step 5's result is never reused. Always rerun the check on
  **I**" with: run the helper with `--ref <throwaway> --practice <saved>` for
  each declaration as before; record `pre-integration check: reused from <X>`
  with **I** and reason for a `reused` result, otherwise the run and the stated
  reason reuse did not apply. Every result must be `pass`, `reused` or waived.
  The post-archive mechanical merge path needs no special case: a moved **T**
  falls back as `target-changed`.
- Testing standard **Rerun** paragraph and its pre-integration bullet, and
  `.openspec-kit/docs/pre-integration-check.md` ("When the Kit runs it" item 2,
  the key list, the status table, opt-out guidance), state the same rule.

## Risks / Trade-offs

- Reuse assumes the tree content is the only input to the check. The two runs
  differ in Git context: the practice run has `HEAD` at **T** with the merged
  tree in the index; step 11 has `HEAD` at the throwaway commit (parents **T**
  and **C**), later in time. A check that reads `HEAD`, history, refs, time or
  environment must opt out; the docs say so. This repository's check
  (`scripts/pre-integration-check.mjs` `selectSuite`, and the ratchet in
  `scripts/test-rules.mjs`) uses `merge-base HEAD <default>`: with the local
  default branch at **T** this is **T** in both runs, and the trees differ only
  in evidence, so the suite selection is the same. Execute records this
  reasoning in `evidence.md`; the repository keeps reuse on.

- A wrong reuse lets an untested tree integrate. Mitigations: strict path
  regex bound to the change name, set equality on digests, `T` equality,
  fallback on any doubt, tests for each fallback.
- Projects whose check reads change evidence must opt out; the docs say so.
- Direct effect outside this change: the action-framework-conversion roadmap
  workspace quotes the rule this change reverses
  (`roadmaps/action-framework-conversion/workspace/drafts/complete.md:250`
  status list; `conversion/complete/distillation.md:324` "never reused";
  ledger rows R74j, R255, R438, R444). This change writes no roadmap. Change
  Complete reports it as material input for that roadmap's Roadmap Develop.

## Documentation Plan

| Surface | Change | Class |
| --- | --- | --- |
| `.openspec-kit/standards/testing-and-evidence.md` (pre-integration bullet, **Rerun**) | Reuse rule, conditions, wording | agent-behaviour (live check) |
| `.agents/skills/osgk-change-complete/SKILL.md` steps 5 and 11 | Save JSON; `--practice`; record wording | agent-behaviour (live check) |
| `.openspec-kit/docs/pre-integration-check.md` | Key, status, run timing, opt-out | user reference (mechanical review) |
| Rehearsal `--help` text and integration-check usage string | `checkedTree`, `change`, `--practice` | machine/CLI (tests) |
| `.openspec-kit/docs/pre-integration-check.md` opt-out guidance | Names checks that read change evidence, `HEAD`, history, refs, time or environment | user reference |
| `docs/testing.md` | Row for the new rehearsal test file in the existing group | project testing guide |

No substantial external draft exists; texts are authored in Execute from this
design.

## Evidence and Acceptance Plan

- **Tests (medium, existing limits, no `TEST_LIMITS` entry):**
  - `tests/integration-check.test.mjs`: opt-out key parse (valid, non-boolean);
    one fallback test per condition (`practice-unreadable`,
    `practice-not-passed`, `target-changed`, `declaration-changed`,
    `opted-out`, `tree-differs`, `practice-unverified`) using a small Git repo and a synthetic
    practice JSON built from `git ls-tree`; one reuse test asserting
    `status: reused`, `reusedFrom`, no command ran (marker file absent), exit
    0, and CLI text containing `reused from` and not `pass`. Combine cases in
    as few repositories as the medium limit allows.
  - `tests/openspec-archive-rehearsal-reuse.test.mjs`: one real rehearsal with
    `--run-integration-check` asserting `change` and `checkedTree` match
    `git ls-tree` of the reported tree; then archive-like edits that change
    only `openspec/changes/archive/<date>-<name>/evidence.md` and
    `evidence/x`, a throwaway two-parent commit, and the helper returns
    `reused` from the saved JSON; one edit outside evidence returns
    `tree-differs`.
  - Retention: these protect a named repository-level behaviour (no untested
    tree integrates). No exact-prose tests of skill or standard text.
- **Live check (agent-behaviour surfaces):** one fresh-agent run given the
  revised step 11 and two prepared helper outputs (`reused`, and a run with
  `reuse: not applied (target-changed)` and `pass`); acceptance: it records
  `pre-integration check: reused from <X>` with **I** for the first and never
  calls it a pass, and records the run with its reason for the second.
  Transcript summary in `evidence/live-check.md`.
- **Gates:** `openspec validate run-each-tree-once --strict`;
  `node scripts/test-rules.mjs --check`; the declared check
  `node scripts/pre-integration-check.mjs` recorded in `evidence.md`.
- Missed acceptance criteria are defects returned to Execute.
