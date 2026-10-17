# Plan Review

## Round 1 — Preflight (automatic entry from Change Initiate)

- **Entry provenance:** automatic, from Change Initiate checkpoint `1fba119c` under frame GOVERNED / change / resume-completion-after-unrehearsed-archive / osgk-change-initiate.
- **Placement:** branch `change/resume-completion-after-unrehearsed-archive`, base `7b83bbb5` (= `main` = `origin/main`), tip `1fba119c`, clean.
- **Complete-plan readiness:** `isPlanningComplete: true`; all four schema artifacts are present; strict change validation passes; the spec deltas are classified as behavior-changing (no `skip_specs`).
- **Practice archive:** `openspec-archive-rehearsal.mjs --change resume-completion-after-unrehearsed-archive --target-ref main --json` → `specs-invalid`. The paths are `openspec/specs/agent-action-runtime/spec.md` and `openspec/specs/change-completion/spec.md`. Each has one WARNING: "Requirement text is very long (>500 characters)", on the MODIFIED requirements "Local archive restrictions preserve independent receiving admission" and "Ordered specification and change archive".

## Stage 2 — PR-1

- **Finding:** the two MODIFIED requirement bodies exceed the strict-validation length limit after synchronization.
- **Disposition:** accepted; plan defect; meaning-preserving wording correction.
- **Correction:** shorten both bodies. Move the resumption-exception detail to the existing scenario "Archived change on its own branch resumes completion". Move the `PATH`-executable prohibition to the scenario "Ambient OpenSpec differs from the pinned runtime". No requirement, scenario or behavior is added or removed.
- **Authority:** Stage 2 automatic route for an exact meaning-preserving correction within qualified scope (review-and-response, "Decide authority and route corrections").
- **Route:** Change Update → Plan Review Preflight (round 2).

## Round 2 — Preflight (after PR-1)

- **Placement:** same branch and base; tip `fc8c7e38`; clean.
- **Practice archive:** `--target-ref main` → `passed`, with no paths and no detail.
- **Coverage:** `new`. This is the first substantive review of the complete plan.
- **Rigor:** Focused. The plan changes Governance archived-target admission and the Change Complete archive procedure, both of which have repeatedly stranded completions. Deep is not warranted because the design adds one predicate and one compare mode over existing machinery, with no new architecture.
- **Stage 1 mode:** isolated, read-only (automatic entry, `new`, Focused). The reviewer is the planner role default `claude-bridge/claude-opus-5-5` / `low` under `launch-approval: always-ask`. Launch awaits the owner's yes.

## Round 2 — Stage 1 (isolated)

- **Reviewer:** Paseo agent `9d9a372`, `pi-reviewer` / `claude-bridge/claude-opus-5-5` / `medium`. The owner named this pair ("launch plan review with opus 5.5 med"), which counts as launch approval. It reviewed checkpoint `f7e82a29`, read-only.
- **Launch note:** the helper call exceeded the 120-second tool timeout. Session listing confirmed a single launched session (marker `f9239658`), so the launch was not repeated.
- **Result:** five material findings (F1–F5), two minor (F6, F7), and stated limitations: the reviewer ran no commands and did not read the test files in full.

## Round 2 — Stage 2

The presiding context checked every finding against the cited sources at `f7e82a29`.

| Finding | Disposition | Correction |
| --- | --- | --- |
| F1 The resumption marker never reaches Change Complete | Accepted | D3/D4: Governance only permits entry; Change Complete decides eligibility from its own checks. `command.mjs` and the schema are unchanged. Task 1.3 adds an end-to-end establish test. |
| F2 The byte restoration has no mechanism | Accepted | D2: new `--source-ref <rev> --write-specs <dir>` mode built from `git archive`; D4 restoration uses it with **A**. Tasks 2.3 and 2.4 add the fixture proof. |
| F3 The post-archive stop state is undefined | Accepted | D2: a divergence stop commits a recovery checkpoint descending from **A**, under Operations' existing recovery-checkpoint rules. D4 checks 1 and 3 and the spec scenarios are restated; an uncommitted archived state is refused. |
| F4 Step 11 and step 5 contradict the change | Accepted | Tasks 3.1 and 3.4; Human Acceptance 1 covers step 11. |
| F5 The Documentation Plan misses two guides | Accepted | The Documentation Plan and task 4.3 add `openspec-integration.md` and `agent-action-runtime.md`. |
| F6 `qualifyTarget` has no consumer | Accepted | `qualifyTarget` is unchanged. |
| F7 The proposal's scenario wording | Accepted | The proposal and D5 now say the scenario outcomes are revised; the names stay, because a rename would fail MODIFIED validation. |

- **Authority:** the Stage 2 automatic route. Each correction is exact and stays within the confirmed outcome: the pinned entry, a named divergence, and narrow resumption with meaning-preserving corrections and integration only. Each also stays within the approved scope and paths, leaves no consequential owner choice, and returns to review.
- F2 and F3 add realization detail, a helper mode and a recovery commit, that the confirmed outcome already needs. They add no new lifecycle effect: the recovery checkpoint uses Operations' existing rule.
- **Minimum sufficiency:**
  - Outcome baseline: unchanged.
  - Plan baseline: grew by one helper mode, one end-to-end test and two documentation edits. Each is needed to make resumption real and to keep the documentation true.
  - Removed: the `qualifyTarget` change and the cross-workflow resumption marker.
- **Route:** Change Update (this batch) → Plan Review Preflight round 3. This is the one allowed newly-introduced-defect batch.

## Round 3 — Preflight and Verification

- **Placement:** same branch and base; tip `f80d0ab7`; clean. Strict change validation passes. `isPlanningComplete: true`.
- **Practice archive:** `--target-ref main` → `passed`.
- **Coverage:** `bounded`. Only the PR-2 corrections changed. **Rigor:** Verification, context-integrated.
- **Verification:**
  - Each of F1–F7 is realized in the design, spec delta, tasks or Documentation Plan, with exact paths and commands. No step leaves a decision to execution.
  - The task 1.3 fixture helpers exist (`tests/agent-action-runtime.test.mjs:154`, `h.call('establish', ...)`).
  - Delta archive applicability is shown by the passing practice archive.
  - The `skip_specs` classification stays behavior-changing, with deltas present.
  - No new defects found.
- **Acceptance preview:**
  - Automated Evidence 1: the Governance exception, unit and end-to-end.
  - Automated Evidence 2: the forced divergence, compare and from-ref restoration fixture.
  - Automated Evidence 3: full tests, strict validation, links and `git diff --check`.
  - Human Acceptance 1: the owner reads steps 5–7 and 11 and the resumption section.
- **Result:** **stable**. Plan stability grants no execution authority.

## Round 4 — Stage 2 (Execute admission conflict, human-approved handoff)

- **Entry provenance:** owner-approved handoff ("yes approve.") from Change Execute's admission stop recorded in `evidence.md` at `8e44d573`.
- **Placement:** same branch; base `7b83bbb5` (= `main`); tip `8e44d573`; clean.
- **PR-4 finding:** the scenario "Archived change on its own branch resumes completion" in `specs/agent-action-runtime/spec.md` still said qualification returns "an archived-unintegrated resumption marker". Round 2 F1, design D3 and task 1.1 removed that marker; round 3 missed the leftover phrase.
- **Disposition:** accepted; plan defect; restores already-reviewed meaning (F1/D3). No minimum-sufficiency reapplication needed.
- **Correction:** the THEN line now reads: qualification succeeds with required branch `change/<name>`; it carries no resumption marker, and Change Complete decides eligibility and still performs its own acceptance, archive and integration checks. No other artifact changes; a search found no other marker reference in proposal, design, tasks or deltas.
- **Authority:** Stage 2 automatic route for an exact meaning-restoring correction. Route: Change Update (same session) → Plan Review Preflight.

## Round 4 — Preflight and Verification (after PR-4)

- **Placement:** same branch and base; tip `fdb255c7`; clean. Strict validation passes; `isPlanningComplete: true`.
- **Practice archive:** `--target-ref main` → `passed`, no paths, no whitespace findings.
- **Coverage:** `bounded` (one THEN line). **Rigor:** Verification, context-integrated (human entry).
- **Verification:** the scenario now matches D3, D4 and task 1.1; the spec delta remains behavior-changing; no new defects.
- **Acceptance preview:** unchanged from round 3.
- **Result:** **stable**. Plan stability grants no execution authority.

## Round 5 — Preflight (Change Review correction RF1–RF4 and D6)

- **Entry provenance:** automatic. This is the Change Update return from Change Review Stage 2. The owner confirmed the correction ("Approved.") as recorded in `findings.md` at `2b94cff4`; the update checkpoint is `83eee12f`. Ultimate route: stable Plan Review → Change Execute (tasks 5.1–5.8) → the originating Change Review.
- **Placement:** branch `change/resume-completion-after-unrehearsed-archive`, canonical worktree, base `main`, tip `83eee12f`, clean. Strict change validation passes; specs 24/24 pass; `isPlanningComplete` true; the complete-plan ledger has tasks 1–4 done and 5.1–5.8 open.
- **Practice archive:** `--target-ref main` → `merge-conflict`, only on `.openspec-kit/docs/generated/governance-actions.html`. The corrected deltas archived and validated strictly before the merge stage. Under this skill, a merge conflict is reported by path only; it is not a plan defect.
- **Coverage:** **effectively new**. New decision D6 and a new accepted requirement loosen a kit-wide integration safeguard (a merge of **T** in **A..C**, and judged-stop continuation inside Completion). D2 and D4 are also revised.
- **Rigor:** **Deep**. The consequential change is to a safety rule, on a recovery path the owner relies on.
- **Stage 1:** isolated read-only, as automatic effectively-new review requires. Baseline `2b94cff4` (the plan before this correction), checkpoint `83eee12f`.

## Round 5 — Stage 1 (isolated) and Stage 2

- **Stage 1:** `paseo-session: contained (pi-reviewer)`, session `b7af709e-bdbd-4dec-936c-86fca2617935`. Requested and observed: `claude-bridge/claude-opus-5-5` / medium (`plan-reviewer` default tier, `ask-on-escalation`). Baseline `2b94cff4`, checkpoint `be79169e`. Helper validation reported no problems; post-check completed (it cannot detect pushes or writes outside the worktree). The result is usable and unflagged; its limitations are covered by the presiding checks below.
- **Presiding verification:** I confirmed by direct reading:
  - accepted `governed-work` "Topic branches preserve checkpoints when taking default updates" (`openspec/specs/governed-work/spec.md:6873-6874`: conflicts "SHALL remain recoverable rather than automatically resolved");
  - the Operations integration text (`operations-and-handoffs.md:502-506`: "Do not … automatically resolve conflicts");
  - the bounded whitespace policy (`:695-722`: "Never ignore whitespace globally"; the supported cases are surplus terminal blank lines in Markdown specs, outside code and hard breaks, and trailing JSON whitespace; evidence is never eligible).
- **PR5-F1, accepted (plan defect; owner confirmation required).** D6 contradicts the unmodified accepted `governed-work` requirement and the Operations standard. Correction: a MODIFIED `governed-work` requirement and an Operations-standard update admitting only the D6 mechanical classes, with tasks and Documentation Plan entries. This edits a kit-wide canonical owner, which the owner's earlier "Approved." did not explicitly cover.
- **PR5-F2, accepted (plan defect, within confirmed intent).** After the real archive, the rehearsal cannot run. Correction: the post-archive classifier is the exported `checkTree` `merge-conflict` result, extended with the same `resolution`/`mechanical` fields. Post-archive verification is strict specs validation, `node --test tests/*.test.mjs`, generator `--check`, `git diff --check` and the shared final-tree checker against **A**/**T**, replacing "a repeated rehearsal".
- **PR5-F3, accepted (plan defect, within confirmed intent).** Correction:
  - **A..C** effect and history checks follow first-parent history from **C** to **A**;
  - each mechanical merge commit's resolution is verified as **T**'s content plus only the classed resolutions;
  - used-packet and roadmap history checks exclude the merged second-parent history of **T**;
  - at most one mechanical merge per stage (pre-archive and step 11), so at most two;
  - Automated Evidence 4 asserts this.
- **PR5-F4, accepted (plan defect, within confirmed intent).** Correction: the `whitespace` class is limited to the canonical supported cases, plus a missing final newline and trailing spaces or tabs on a Markdown line outside code that do not form a hard break (two or more trailing spaces). That addition goes into the Operations policy update under PR5-F1. Indentation and internal blank-line differences are `judgment`; evidence and preserved outputs are never eligible. The exact check is a byte comparison after stripping only the eligible bytes, not `git diff -w`. Add an indentation-only fixture classified `judgment`.
- **PR5-F5, accepted (plan defect; owner confirmation of boundary wording).** Proposed single rule:
  - Completion records its judgment of protected-meaning impact and seriousness;
  - the owner's approval decides;
  - a non-serious owner-approved resolution is applied as a recorded owner grant, is not a review pass and does not change **A**; Human Acceptance is not reopened unless the owner says so;
  - the "never change requirement meaning" bans in D4, the resumption scenario, proposal item 3 and the skill are narrowed to "without an owner-approved judged-stop grant";
  - a serious change still routes to Execute, Update and Review;
  - the changed-base scenario applies the same rule.
- **PR5-F6, accepted (minor).** Add a Why paragraph citing the historical stop inventory.
- **Result:** not stable. Route: owner confirmation of PR5-F1 and PR5-F5 → Change Update (all six) → Plan Review round 6.

## Round 6 — Preflight, Stage 1 and Stage 2 (after PR5 corrections)

- **Entry provenance:** automatic Change Update return. The owner approved PR5-F1, the seriousness definition, the historical replay and the live judgment test ("Yes, I approve."); the update checkpoint is `26bde0a4`.
- **Placement:** same branch; tip `26bde0a4`; clean. Strict change validation passes; specs 24/24.
- **Practice archive:** `--target-ref main` → `merge-conflict`, only on `.openspec-kit/docs/generated/governance-actions.html` (path only). All three deltas, including the new `governed-work` child under the completed `specs/**/*.md` glob, archived and validated strictly in the disposable copy. Archive applicability holds.
- **Coverage:** **bounded**. The scope is the PR5-F1–F6 corrections plus the owner-requested evidence additions (Automated Evidence 5, Live Evidence 1, tasks 5.9–5.12). **Rigor:** Focused, context-integrated.
- **Stage 1 (context-integrated):**
  - PR5-F1: the `governed-work` MODIFIED requirement keeps both accepted scenarios and adds one; Operations task 5.9 is present.
  - PR5-F2: `checkTree` classification and the post-archive verification set are in D6 and tasks 5.1/5.3.
  - PR5-F3: first-parent history, merge verification and the at-most-two limit are in D6 and task 5.3.
  - PR5-F4: the eligible-byte table and the indentation fixture (5.2) are in place.
  - PR5-F5: the single seriousness rule is applied in D4, D6, both requirements and task 5.4.
  - PR5-F6: the Why paragraph is added.
  - The replay table names exact commits for all eight cases, all present locally. Live Evidence 1 states the owner launch approval at Execute.
- **R6-1 (bounded wording leftovers):** Automated Evidence 4 still said `git diff -w`, contradicting PR5-F4. The Human Acceptance bullet said "only meaning-preserving", and two design lines said "seriously". Disposition: accepted; exact meaning-restoring correction, applied in the same session through Change Update.
- **Acceptance preview:**
  - Automated Evidence 1–3 as before; Automated Evidence 4 (walkthroughs) and 5 (historical replay);
  - Live Evidence 1 (four live judgment sessions; launch approval at Execute);
  - Human Acceptance 1 (procedure text, replay sorting, live judged-stop reports).
- **Result:** **stable** after R6-1. Plan stability grants no execution authority. Next: Change Execute tasks 5.1–5.12, then the originating Change Review.

## Round 7 — CR2-F1 correction (Change Review return)

- **Preflight:** automatic, from Change Review Stage 2 and the owner's confirmation; Change Update at `37f956f1`. **Coverage:** bounded to the restoration source and comparison, plus one fixture. **Rigor:** focused, context-integrated.
- **Stage 1:** the pre-archive source **P** is defined once in D2 and is used consistently in D4, the D6 table, proposal item 3, two reworded delta scenarios and one new scenario. **A** remains the lineage anchor, and the recovery checkpoint still descends from **A** (**M** descends from **A**). Tasks 6.1–6.3 are executable from repository sources, with no helper code change. Step 11 merges happen after the step 7 comparison, so they are unaffected. Strict validation passes.
- **R7-1 (nonblocking):** in a later resumption session the saved rehearsal JSON may no longer exist. The correction makes that a judged stop, which is conservative and needs no new state. Accepted as written.
- **Result:** **stable**. Plan stability grants no execution authority. Next: Change Execute task 6, then the originating Change Review (bounded return).
