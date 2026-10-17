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
- Change Complete saves the step 5 JSON to a file outside the repository (for example under `$TMPDIR`). It runs the compare immediately after a structured-success real archive, before any spec-output correction, link rewrite or evidence write.
- On `archive-divergence`, Change Complete records the result in the archived `evidence.md`. It then creates one **recovery checkpoint** commit on `change/<name>` (`complete: recovery checkpoint after archive divergence for <name>`) containing the actual archive result and that evidence. The commit descends from **A**. Completion then applies D4's from-ref restoration in the same run and continues if it passes (D6 class `rehearsal-bytes`). It stops only if restoration is unavailable or fails. It is a recovery checkpoint under Operations' "Integrate accepted change checkpoints" and "Retain and report recovery state", so later **C** must contain it. The stop report names the repository, worktree, branch, recovery checkpoint and the resumption route. This removes any undefined dirty archived state between sessions (PR-2 F3).
- New rehearsal-from-ref mode (PR-2 F2): `--source-ref <rev> --write-specs <dir>` (with `--change`). It materializes `openspec/` from `<rev>` into a temporary copy with `git archive <rev> openspec` and makes no read of the working tree and no repository write. It runs the same pinned archive and strict validation there. It writes the synchronized `openspec/specs/**` bytes into `<dir>`, which must be outside the repository and empty or absent. It returns `passed` with `syncedSpecs` digests, or the existing failure statuses. Restoration uses it with `<rev> = P`, the **pre-archive source**: the `change/<name>` commit the real archive ran on, which is **A**, or the verified step 5 mechanical merge commit when one exists (Change Review CR2-F1). **A** remains the accepted lineage anchor; only the regeneration source follows **P**.
- A separate exported `compareSynced(repo, rehearsal)` function keeps the logic testable.

Alternative rejected: copying the full rehearsed spec tree. Digests are enough to detect and locate a divergence; the diff itself comes from `git diff` against **A**.

### D3. Governance admits one archived case

In `targets.mjs`, add one predicate, `resumableArchivedChange(target, evidence, entry)`. It is true only when all of these hold:

- `target.kind === 'change'` and `entry === 'osgk-change-complete'`;
- there are no active rows (`evidence.existing === false`) and there is at least one archived row;
- every archived row has `observedBranch === 'change/<identity>'`. An archive seen in a default-branch worktree, another branch, or with no observed worktree branch fails.

`qualifySelectedTarget` checks the predicate before the existing archived throw. When it holds, it returns `{existing: true, requiredBranch: 'change/<identity>'}`, so `classifyPlacement` yields `matched`/`mismatch` against `change/<identity>`. Every other path throws `archived-target-requires-owning-route` as before. `qualifyTarget` is unchanged: its only production use passes `entry = null` and could never admit the case (PR-2 F6). The `ENTRIES` table, `command.mjs`, the result schema and the renderer are unchanged.

This qualification only permits entry. It carries no marker to Change Complete, which decides eligibility from its own checks in D4 (PR-2 F1).

### D4. Change Complete resumption procedure

A new section, **Resume after the real archive**, applies when Change Complete is entered for a change whose only local markers are archived. It decides eligibility from its own checks; Governance admission only permits entry (PR-2 F1). Before any effect it verifies:

1. Change Review's recorded acceptance outcome for **A** exists in the archived change, and the current branch tip is a committed recovery checkpoint that descends from **A** (D2). A dirty worktree with uncommitted archive results is not eligible: it stops and reports the exact state under Operations' "Retain and report recovery state", and the owner decides (PR-2 F3).
2. The archive exists at exactly one `openspec/changes/archive/<date>-<name>/` path, and no active `openspec/changes/<name>/` exists.
3. The recovery checkpoint is not an ancestor of the qualified **T** (not yet integrated).
4. The recorded stop (archive divergence, a post-archive whitespace or validation failure, a post-archive archive warning, or an integration stop after the real archive) is identified from the archived `evidence.md`. Every one of these stops commits a recovery checkpoint before stopping (D6), so each is reachable here (Change Review RF1).

Permitted effects:

- the prequalified exact spec-output correction from the rehearsal;
- for an archive divergence: run the rehearsal-from-ref mode (D2) with `--source-ref P --write-specs <tmp>`, then replace each divergent `openspec/specs/**` file with the matching file from `<tmp>`, and verify the result with `--compare-synced` against both that run's JSON and the step 5 rehearsal JSON saved before the real archive (PR-2 F2; CR2-F1). If the saved JSON is unavailable, or either comparison fails, the result is a judged stop;
- the precomputed link rewrites and evidence appends, skipping any the archived evidence records as already applied. A link rewrite is skipped when the link already resolves to the archive path; an evidence section is skipped when its heading is already present (Change Review RF2);
- after an integration stop, the existing **C** is preserved. Resumption skips steps 8–10 and resumes at step 11. Any later fix commits descend from **C**, and their tip becomes the new **C**. **A..C** then contains the earlier **C** (RF2);
- applying an owner-approved judged-stop recommendation (D6);
- steps 8–13: strategy handoff, final validation and whitespace checks, **C**, integration, publication and cleanup. Not permitted: a new archive, unarchive, a serious change (D6), any other judged resolution without the owner's grant, edits to acceptance or review records, or Execute/Review re-entry. A defect that needs any of those stops with the exact state and the owner decides.

### D6. Mechanical resolution and judged stops

Owner rule (Change Review Stage 2, 2026-10-17): Completion resolves a problem itself only when a script shows it is trivial. Anything needing semantic judgment stops, with a judgment and a recommendation. Authority to finish stays inside Completion unless a serious protected-meaning change is required.

**Mechanical classes.** Completion applies a class, records it with its verification result, and continues:

| Class | Applies when | Resolution | Verification |
| --- | --- | --- | --- |
| `whitespace` | the only difference is an eligible byte: surplus terminal blank lines in Markdown outside code; trailing JSON whitespace outside a valid top-level value; a missing final newline; or trailing spaces or tabs on a Markdown line outside code that are not a hard break (two or more trailing spaces) | remove or add only those bytes, preserving line-ending style | stripping only the eligible bytes from both sides gives byte-identical content, JSON values compare equal, and `git diff --check` is clean. Indentation, internal blank lines, evidence and preserved outputs are never eligible |
| `generated` | the path is under `.openspec-kit/docs/generated/` | regenerate with `node .openspec-kit/bin/generate-agent-action-catalog.mjs` from the merged sources | `--check` passes, and the path has no other edits |
| `rehearsal-bytes` | an `openspec/specs/**` path diverges from the rehearsal | D4 from-ref restoration from the pre-archive source **P** | `--compare-synced` passes against the regenerated JSON and the saved step 5 rehearsal JSON |
| mechanical merge with **T** | every conflicting path is `whitespace` or `generated`, and the changed-base assessment finds no change-owned accepted-truth effect | merge **T** into `change/<name>` (never rebase), resolving each path by its class | before the real archive: strict validation, `node --test tests/*.test.mjs`, generator `--check`, `git diff --check` and a repeated rehearsal pass. After the real archive, the rehearsal cannot run, so: strict specs validation, the same tests, generator `--check`, `git diff --check` and the shared final-tree checker `checkTree` against **A** and **T** pass (PR5-F2) |

**Classification helper.** On `merge-conflict`, both the rehearsal result and the exported final-tree checker `checkTree` (used after the real archive, at step 11 and in resumption; PR5-F2) add `resolution: [{path, class}]` and `mechanical: <bool>`.
- `whitespace` is assigned only when the eligible-byte comparison in the table holds for every conflicting hunk.
- `generated` is assigned by the path rule above.
- Every other path, and any accepted-spec, design, skill or code path that is not `whitespace`, is `judgment`.
- `mechanical` is true only when no path is `judgment`.

The helper only classifies; it writes nothing.

**Lineage (PR5-F3).** A mechanical merge commit, `complete: mechanically merge T for <name>`, is a permitted **A..C** effect. This replaces step 5's "Do not add a merge to **A..C**" for this case only. **A** is unchanged. At most one mechanical merge is made before the real archive and at most one at step 11.
- Step 10's and step 11's **A..C** effect and history checks follow first-parent history from **C** to **A**.
- Each merge commit is verified as **T**'s tree plus only the classed resolutions: `git diff <T> <merge>` touches only the change's own paths and the classed paths.
- The used-packet and historical-roadmap history checks exclude the merge's second-parent history, which is already part of **T**.
- Before the real archive, Completion reruns the rehearsal on the merged tip.

**Judged stop.** Completion stops when any path is `judgment`, when strict validation fails after the archive, when the archive returns warnings, or when a mechanical verification fails. Before stopping it records in `evidence.md`:
- the paths and the exact differences;
- its judgment of whether protected meaning (the approved capabilities and functions: requirements, accepted behavior, design, policies or workflow rules) is affected, which makes the resolution serious;
- one recommended resolution, with its alternatives.

When the change is already archived, Completion commits a recovery checkpoint first (`complete: recovery checkpoint after <stop> for <name>`).

**Seriousness (PR5-F5; owner definition, 2026-10-17).** A resolution is *serious* when it affects protected meaning, that is, the project's approved capabilities and functions: accepted requirements, accepted behavior, design, policies or workflow rules. Completion records its judgment, and the owner's approval decides.
- **Not serious:** the owner approves the recommendation and Completion applies exactly that resolution and continues. Entry is ordinary Completion if the change is still active, or D4 resumption if archived. The approval is recorded as the owner's exact grant, not as a review pass; **A** is unchanged; Human Acceptance is not reopened unless the owner asks.
- **Serious:** the resolution routes to the existing Execute, Update and Review owners.

The "no requirement-meaning change" rules in D4, the resumption requirement and the skill mean: no serious change, and no other judged resolution without that owner grant.

**Post-archive stops.** Every stop after the real archive commits a recovery checkpoint first. This covers divergence that restoration cannot fix, strict-validation failure, archive warnings and integration conflicts. A post-archive whitespace-only `git diff --check` finding is applied as class `whitespace` and continues without a stop.

### D5. Spec deltas

`change-completion`: MODIFIED "Ordered specification and change archive" (pinned entry); MODIFIED "Completion rehearses the archive before the real archive" (keeps the scenario names "Archived targets stay refused" and "Target moves after the rehearsal" and revises their outcomes to allow the narrow resumption); ADDED "Completion detects archive divergence from the rehearsal"; ADDED "Completion resumes an archived unintegrated change narrowly". Correction (Change Review RF1–RF4; Plan Review round 5):
- `governed-work`: MODIFIED "Topic branches preserve checkpoints when taking default updates" (the Change Complete mechanical exception; PR5-F1);
- MODIFIED "Completion rechecks current facts immediately before integration" (a mechanically verified merge of **T** in **A..C**);
- the rehearsal scenarios "Rehearsed specs conflict with T" and "Target moves after the rehearsal" now classify conflicts;
- the divergence scenario now restores and continues;
- the resumption requirement adds skipping of applied effects and reuse of **C**;
- ADDED "Completion resolves mechanical problems and reports judged stops".

`agent-action-runtime`: MODIFIED "Local archive restrictions preserve independent receiving admission".

## Risks / Trade-offs

- **The predicate sees only local worktrees.** An archive integrated elsewhere but not fetched could look unintegrated. Mitigation: D4 check 3 re-verifies against the qualified **T** before any effect.
- **Text overlap** with the `direct-integration-and-clean-branches` item 5 edits to the Change Complete skill. This is resolved by a text merge at integration; there is no dependency.
- **Digest JSON lost between sessions.** Comparison runs in the same step as the archive; resumption regenerates the expected bytes by rehearsing **A** from its commit instead of relying on the saved file.
- **Canonical owners (PR5-F1).** The Operations standard's integration text ("Do not … automatically resolve conflicts") and its bounded whitespace policy are updated to name the D6 exception and the eligible whitespace bytes. Every other prohibition stays.
- **Classifier gaps found by replay.** A raw Git merge of **A** and **T** misses spec conflicts that appear only after archive synchronization (historical `0659b6c7`, `99b4858a`). Classification therefore always uses the rehearsal or the final-tree checker, never a raw merge.
- **Misclassification.** A conflict wrongly classed as mechanical would merge unreviewed meaning. Mitigation: the classes are narrow path and whitespace rules, every unrecognized path is `judgment`, and validation, tests and a repeated rehearsal must pass after the merge.
- **Owner-approved resolution without re-review.** This is the owner's explicit choice. It is limited to resolutions that are not serious, meaning they do not affect protected meaning (approved capabilities and functions), and Completion records it as an owner grant, not as a review pass.
- **Recovery checkpoint content.** The divergent archive is committed before it is corrected. This is intentional: it preserves the evidence of what diverged, and the correction lands in a later commit inside **C**.
