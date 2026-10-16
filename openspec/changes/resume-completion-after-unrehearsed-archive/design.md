## Context

Change Complete rehearses the archive with the pinned OpenSpec runtime (`openspec-archive-rehearsal.mjs` → `resolveRuntime`), then runs the real archive. Step 6 of the skill says `openspec archive <change> --json --yes`, which resolves through `PATH`. In a harness without the Pi runtime guard, that can be a different OpenSpec version. Governance refuses every archived target in `targets.mjs` (`qualifySelectedTarget`, line 233; `qualifyTarget`, line 243), so an archived but unintegrated change has no governed route.

## Goals / Non-Goals

**Goals:** the same runtime for rehearsal and real archive; a named, detected divergence; one narrow governed route to finish an archived, accepted, unintegrated change.

**Non-goals:** Codex or other harness runtime routing; global OpenSpec installation; generated `openspec-*` skills; roadmap writes; re-archiving, unarchiving or reopening acceptance; the sibling packets.

## Decisions

### D1. Real archive through `openspec-native.mjs`

Step 6 runs `node .openspec-kit/bin/openspec-native.mjs archive <change> --json --yes`. `openspec-native.mjs` already resolves the project-selected runtime (`resolveRuntime`), which is what the rehearsal uses. No new entry point is needed. Flags (`--skip-specs`, never `--no-validate` without an override) are unchanged.

### D2. Digest comparison inside the rehearsal helper

- `rehearse()` computes `syncedSpecs`: an object mapping each `openspec/specs/<path>` file to the SHA-256 of its bytes. It reads the bytes right after the disposable archive and strict validation, **before** `--normalize-spec-eof` corrections, because the real archive produces uncorrected bytes. The object is added to every `passed` result.
- New CLI mode: `--compare-synced <rehearsal-json-path>` (with `--change`). It reads `syncedSpecs` from the saved JSON. It hashes the current working-tree `openspec/specs/` files and compares the two sets: same path set, same digests. Results: `passed`, `archive-divergence` (paths plus `{path, expected, actual}`, with `null` for a missing side) or `setup-failed` (unreadable JSON or missing `syncedSpecs`). It writes nothing.
- Change Complete saves the step 5 JSON to a file outside the repository (for example under `$TMPDIR`). It runs the compare immediately after a structured-success real archive, before any spec-output correction, link rewrite or evidence write. On `archive-divergence` it records the result in the archived `evidence.md` and stops. The owner can then use the resumption route.
- A separate exported `compareSynced(repo, rehearsal)` function keeps the logic testable.

Alternative rejected: copying the full rehearsed spec tree. Digests are enough to detect and locate a divergence; the diff itself comes from `git diff` against **A**.

### D3. Governance admits one archived case

In `targets.mjs`, add one predicate, `resumableArchivedChange(target, evidence, entry)`. It is true only when all of these hold:

- `target.kind === 'change'` and `entry === 'osgk-change-complete'`;
- there are no active rows (`evidence.existing === false`) and there is at least one archived row;
- every archived row has `observedBranch === 'change/<identity>'`. An archive seen in a default-branch worktree, another branch, or with no observed worktree branch fails.

`qualifySelectedTarget` checks the predicate before the existing archived throw. When it holds, it returns `{existing: true, requiredBranch: 'change/<identity>', resumption: 'archived-unintegrated'}`. `qualifyTarget` applies the same predicate to catalog rows: it requires no `conflict`, and every source must be archived with `observedBranch === row.ownBranch`. Every other path throws `archived-target-requires-owning-route` as before. `classifyPlacement` then yields `matched`/`mismatch` against `change/<identity>`. The `ENTRIES` table is unchanged.

This qualification grants nothing by itself. Under the existing agent-action-runtime requirement, Change Complete performs its own receiving checks.

### D4. Change Complete resumption procedure

A new section, **Resume after the real archive**, applies only when Governance qualified `resumption: archived-unintegrated`. Before any effect it verifies:

1. Change Review's recorded acceptance outcome for **A** exists in the archived change, and the archive commit's parent chain contains **A**.
2. The archive exists at exactly one `openspec/changes/archive/<date>-<name>/` path, and no active `openspec/changes/<name>/` exists.
3. The branch tip is not an ancestor of the qualified **T** (not yet integrated).
4. The recorded stop (archive divergence, a post-archive whitespace or validation failure, or an integration stop) is identified from evidence.

Permitted effects: the prequalified exact spec-output correction from the rehearsal; restoring synchronized spec bytes to digests proven by a pinned rehearsal of **A** (rerun the rehearsal against **A**'s tree in a disposable copy to regenerate the expected bytes); the precomputed link rewrites; evidence appends; and steps 9–13 (integration, cleanup, strategy handoff). Not permitted: a new archive, unarchive, edits to requirement meaning, acceptance or review records, or Execute/Review re-entry. A defect that needs any of those stops with the exact state and the owner decides.

### D5. Spec deltas

`change-completion`: MODIFIED "Ordered specification and change archive" (pinned entry); MODIFIED "Completion rehearses the archive before the real archive" (replaces "Archived targets stay refused" with a narrow-resumption scenario); ADDED "Completion detects archive divergence from the rehearsal"; ADDED "Completion resumes an archived unintegrated change narrowly". `agent-action-runtime`: MODIFIED "Local archive restrictions preserve independent receiving admission".

## Risks / Trade-offs

- **The predicate sees only local worktrees.** An archive integrated elsewhere but not fetched could look unintegrated. Mitigation: D4 check 3 re-verifies against the qualified **T** before any effect.
- **Text overlap** with the `direct-integration-and-clean-branches` item 5 edits to the Change Complete skill. This is resolved by a text merge at integration; there is no dependency.
- **Digest JSON lost between sessions.** Comparison runs in the same step as the archive; resumption regenerates expected bytes by rehearsing **A** instead of relying on the saved file.
