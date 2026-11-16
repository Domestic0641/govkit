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

Success reason: `only-evidence-differs` (or `identical-tree`). Submodule
(`commit`) rows compare like blobs. A different archive date makes every
archived file differ, so it falls back; that is accepted.

### 3. The practice listing

The rehearsal adds `change` and `checkedTree: [{path, mode, blob}]` to
`integrationCheck`, read with `git ls-tree -r -z --full-tree <treeId>` through
the temporary store env before the store is removed. The listing is written
only when the check ran (any status), so a later reader sees the tree that was
checked. The listing is not verified against `treeId` (the store is gone);
the file is Complete's own output, kept outside the repository, and an altered
file can only cause a fallback or a wrong reuse by deliberate edit. This
residual risk is recorded, not engineered away.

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

- Change Complete step 5: save the `--json` output to a file outside the
  repository (for example `$TMPDIR/osgk-practice-<name>.json`) and record its
  path in active `evidence.md`.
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

- A wrong reuse lets an untested tree integrate. Mitigations: strict path
  regex bound to the change name, set equality on digests, `T` equality,
  fallback on any doubt, tests for each fallback.
- Projects whose check reads change evidence must opt out; the docs say so.

## Documentation Plan

| Surface | Change | Class |
| --- | --- | --- |
| `.openspec-kit/standards/testing-and-evidence.md` (pre-integration bullet, **Rerun**) | Reuse rule, conditions, wording | agent-behaviour (live check) |
| `.agents/skills/osgk-change-complete/SKILL.md` steps 5 and 11 | Save JSON; `--practice`; record wording | agent-behaviour (live check) |
| `.openspec-kit/docs/pre-integration-check.md` | Key, status, run timing, opt-out | user reference (mechanical review) |
| Rehearsal `--help` text and integration-check usage string | `checkedTree`, `change`, `--practice` | machine/CLI (tests) |
| `docs/testing.md` | Row for the new rehearsal test file in the existing group | project testing guide |

No substantial external draft exists; texts are authored in Execute from this
design.

## Evidence and Acceptance Plan

- **Tests (medium, existing limits, no `TEST_LIMITS` entry):**
  - `tests/integration-check.test.mjs`: opt-out key parse (valid, non-boolean);
    one fallback test per condition (`practice-unreadable`,
    `practice-not-passed`, `target-changed`, `declaration-changed`,
    `opted-out`, `tree-differs`) using a small Git repo and a synthetic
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
