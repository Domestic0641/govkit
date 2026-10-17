# Tasks

## 1. Governance exception (design D3)

- [x] 1.1 In `.openspec-kit/lib/agent-action-runtime/targets.mjs`, add `resumableArchivedChange` exactly as specified in design D3. Call it in `qualifySelectedTarget` before the archived throw, returning `{existing: true, requiredBranch: 'change/<identity>'}`. Leave `qualifyTarget`, `ENTRIES`, `command.mjs`, the result schema and every other throw unchanged.
- [x] 1.2 In `tests/agent-action-runtime.test.mjs`, add:
  - the admitted case for `qualifySelectedTarget`;
  - still-refused cases: each other change entry; an archive on the default branch, on another branch, and with no observed branch; an active/archive conflict; an archived improvement.
  - Do not edit the existing refusal assertions (lines ~605 and ~960).
- [x] 1.3 In the same file, add one end-to-end `governance.confirm-frame establish` case in a fixture repository, reusing the file's existing establish fixture helpers. It covers: an archived change on `change/<name>` with entry `osgk-change-complete` → success with placement `matched`; the same archive observed on another branch → `archived-target-requires-owning-route`. Proof: Automated Evidence 1.

## 2. Rehearsal digests, compare and from-ref modes (design D2)

- [x] 2.1 In `.openspec-kit/bin/openspec-archive-rehearsal.mjs`, compute `syncedSpecs` (`openspec/specs/<path>` → SHA-256 hex) from the disposable copy right after strict validation and before EOF normalization, and attach it to the returned output.
- [x] 2.2 Export `compareSynced(repo, rehearsal)` and add the CLI option `--compare-synced <rehearsal-json-path>` (requires `--change`; no `--target-ref`). It returns `passed`, `archive-divergence` with `paths` and `detail: [{path, expected, actual}]` (`null` for a missing side), or `setup-failed`. It writes nothing.
- [x] 2.3 Export `rehearseFromRef(repo, change, rev, outDir)` and add the CLI options `--source-ref <rev> --write-specs <dir>` (requires `--change`; no `--target-ref`).
  - Materialize `openspec/` from `rev` with `git archive <rev> openspec` into a temporary directory, without reading the working tree.
  - Run the pinned archive and strict validation there, and copy the synchronized `openspec/specs/**` into `dir`.
  - Refuse a `dir` inside the repository or a non-empty `dir` with `setup-failed`.
  - Return `passed` with `syncedSpecs`, or the existing failure statuses.
  - Update the help text and the statuses line for 2.2 and 2.3.
- [x] 2.4 In `tests/openspec-archive-rehearsal.test.mjs`, add the forced-divergence fixture:
  - rehearse, then run the real pinned archive in the fixture;
  - `passed` on unaltered bytes;
  - alter one byte → `archive-divergence` naming that path;
  - `syncedSpecs` reflects pre-correction bytes under `--normalize-spec-eof`;
  - `--source-ref <A> --write-specs <tmp>` writes bytes matching the digests, and copying them over the altered file makes the compare pass;
  - the working tree, index and refs are unchanged by 2.2 and 2.3.

  Proof: Automated Evidence 2.

## 3. Change Complete procedure (design D1, D2, D4)

- [x] 3.1 In `.agents/skills/osgk-change-complete/SKILL.md`, step 5:
  - record that the passing rehearsal JSON is saved outside the repository for the post-archive comparison;
  - reconcile the sentence "After real synchronization, apply only the prequalified exact spec-output correction … output drift stops" so that it applies after a passing step 7 comparison, and so that drift is reported as `archive-divergence`.
- [x] 3.2 In step 6 (line ~254), replace `openspec archive <change> --json --yes` with `node .openspec-kit/bin/openspec-native.mjs archive <change> --json --yes`. Keep every flag rule.
- [x] 3.3 At the start of step 7, add the `--compare-synced` run before any correction, link or evidence effect. On `archive-divergence`:
  - record the result in the archived `evidence.md`;
  - create the recovery checkpoint commit named in design D2;
  - stop with the recovery-state report (repository, worktree, branch, recovery checkpoint);
  - name the resumption route.

  Do not label it a whitespace failure.
- [x] 3.4 In step 11 (lines ~326–329), replace "Do not admit the archived target or add a recovery route." with: commit a recovery checkpoint as in step 7, stop, and name the resumption section.
- [x] 3.5 Add the section **Resume after the real archive**, implementing design D4 exactly: entry condition, checks 1–4 (including the dirty-state refusal), the permitted effects with the from-ref restoration commands, the forbidden effects, and the stop. Link it from 3.3, 3.4 and the existing recoverable-failure text.

## 4. Documentation and validation

- [x] 4.1 Run `node --test tests/*.test.mjs` (corrected from bare `tests/`, which fails on Node 22; Change Review RF4), `openspec validate resume-completion-after-unrehearsed-archive --strict`, `openspec validate --specs --strict`, the focused link check for every changed Markdown file, and `git diff --check`. Record the results in `evidence.md`. Proof: Automated Evidence 3.
- [x] 4.2 Update the `openspec-archive-rehearsal` row in `docs/testing.md` to cover the divergence comparison and rehearsal from a ref.
- [x] 4.3 Update `.openspec-kit/docs/openspec-integration.md` ("Let upstream Archive own the transaction") and `.openspec-kit/docs/agent-action-runtime.md` (line ~196) exactly as the proposal's Documentation Plan states.
- [x] 4.4 Prepare Human Acceptance 1 material: the revised steps 5–7 and 11, and the resumption section.

## 5. Mechanical resolution, judged stops and resumption corrections (design D2, D4, D6; Change Review RF1–RF4)

- [x] 5.1 In `.openspec-kit/bin/openspec-archive-rehearsal.mjs`, add the D6 classification to every `merge-conflict` result: `resolution: [{path, class}]` with class `whitespace`, `generated` or `judgment`, plus `mechanical: <bool>`. `whitespace` means the D6 eligible-byte comparison holds for every conflicting hunk. `generated` means the path is under `.openspec-kit/docs/generated/`. Every other path is `judgment`. Add the same classification to the exported `checkTree` `merge-conflict` result for use after the real archive (PR5-F2). Classification writes nothing. Update the help text.
- [x] 5.2 In `tests/openspec-archive-rehearsal.test.mjs`, add classification fixtures: a whitespace-only conflict → `whitespace`; a generated-path conflict → `generated`; a same-region accepted-spec conflict → `judgment`, with `mechanical` false; an indentation-only Markdown or YAML conflict → `judgment` (PR5-F4); the same cases through `checkTree`. Proof: Automated Evidence 2.
- [x] 5.3 In `.agents/skills/osgk-change-complete/SKILL.md`, apply D6 to:
  - step 5's rehearsal `merge-conflict` route: a mechanical merge of **T**, verification and a repeated rehearsal, replacing "Do not add a merge to **A..C**" for that case only; otherwise a judged stop;
  - step 5's post-archive final checks: `whitespace` normalization continues; any other failure commits a recovery checkpoint and is a judged stop;
  - step 7: after the divergence checkpoint, from-ref restoration and continuation; an archive warning commits a recovery checkpoint and is a judged stop;
  - step 10: a mechanical merge is a permitted **A..C** effect; the effect and history checks follow first-parent history, verify each merge as **T** plus classed resolutions, and allow at most one merge before the real archive and one at step 11 (PR5-F3);
  - step 11: classify an integration conflict through `checkTree`; merge mechanically with the post-archive verification set, or commit a recovery checkpoint and make a judged stop;
  - narrow the step 11 used-packet and roadmap history checks to exclude the merge's second-parent history.
- [x] 5.4 In the same skill, add the D6 judged-stop report:
  - paths and differences;
  - its judgment of protected-meaning impact and seriousness;
  - one recommendation with alternatives;
  - the D6 seriousness definition (affects approved capabilities and functions) and application of an owner-approved non-serious recommendation inside Completion, recorded as an owner grant that leaves **A** and Human Acceptance unchanged;
  - narrowing of the skill's "Never … change requirement meaning" text to D4's corrected wording (PR5-F5);
  - routing of a serious protected-meaning change to Execute, Update and Review.
- [x] 5.5 In the resumption section, apply D4 as corrected:
  - check 4 lists every post-archive stop kind and states that each commits a recovery checkpoint;
  - skip already-applied link rewrites (the link resolves to the archive) and evidence sections (the heading is present);
  - after an integration stop, preserve **C**, resume at step 11, and form the new **C** from its descendants;
  - apply an approved judged-stop recommendation.
- [x] 5.6 Add the D6 sentence to `.openspec-kit/docs/openspec-integration.md` ("Let upstream Archive own the transaction") and the classification note to the `openspec-archive-rehearsal` row in `docs/testing.md`, as the Documentation Plan states.
- [x] 5.7 Add the Automated Evidence 4 walkthrough test (to `tests/openspec-archive-rehearsal.test.mjs` or a sibling file registered in the test inventory) covering divergence, post-archive whitespace, an integration stop above **C** with a generated-only conflict, and a judgment conflict. Also add `qualifySelectedTarget` admission for each recovery-checkpoint shape in `tests/agent-action-runtime.test.mjs`. Proof: Automated Evidence 4 and Automated Evidence 1.
- [x] 5.8 Rerun Automated Evidence 1–4 commands, the focused link check and `git diff --check`; regenerate generated documentation if sources changed. Record results in `evidence.md` and refresh the Human Acceptance 1 material. Proof: Automated Evidence 3.
- [x] 5.9 Update `.openspec-kit/standards/operations-and-handoffs.md`: the integration sentence ("Do not … automatically resolve conflicts") gains the Change Complete D6 exception, and the bounded whitespace policy adds a missing final newline and non-hard-break Markdown trailing spaces or tabs outside code as supported cases. Keep evidence ineligible and every other prohibition unchanged (PR5-F1, PR5-F4).
- [x] 5.10 Add `scripts/replay-completion-stops.mjs` and register it in the test inventory as test-only tooling. Replay the eight Automated Evidence 5 cases in disposable worktrees outside the repository, assert the expected classifications, record `not-replayable` with a reason rather than a pass, and confirm no repository write. Record the full output in `evidence.md`. Proof: Automated Evidence 5.
- [x] 5.11 Run Live Evidence 1. For each of the four judgment cases, prepare a disposable copy at its historical state. State the launch to the owner (configured default worker pair, the exact prompt naming the judged-stop procedure and the copy path, and no writes outside the copy) and obtain approval. Then run one live session per case. Record each judged-stop report verbatim in `evidence.md`, with the historical outcome and the session identity. Proof: Live Evidence 1.
- [x] 5.12 After 5.9–5.11, rerun 5.8's checks and refresh the Human Acceptance 1 material to include the replay table and the live reports.

## 6. Restoration source after a pre-archive merge (Change Review CR2-F1; design D2, D4, D6)

- [x] 6.1 In `.agents/skills/osgk-change-complete/SKILL.md`, retarget archive-divergence restoration to the pre-archive source **P** (**A**, or the verified step 5 mechanical merge commit when one exists) in step 7, the `rehearsal-bytes` class and resumption divergence steps 1–3. In step 3, also require `--compare-synced` against the step 5 rehearsal JSON saved before the real archive; treat an unavailable saved JSON or a failed comparison as a judged stop. Keep **A** as the lineage anchor everywhere else. No helper code change is expected, because `--source-ref` already accepts any revision.
- [x] 6.2 In `tests/openspec-archive-rehearsal.test.mjs`, add one fixture: **T** changes an accepted spec that the archive also writes; mechanically merge **T** (generated-only conflict); rehearse and save the JSON; real archive; alter one synced byte. Assert that `--source-ref <merge>` restoration keeps **T**'s change and passes `--compare-synced` against the saved JSON, while `--source-ref <A>` bytes fail that comparison. Proof: Automated Evidence 4.
- [x] 6.3 Rerun Automated Evidence 1–4, strict validations, the focused link check and `git diff --check`; record the results in `evidence.md`. Proof: Automated Evidence 3.
