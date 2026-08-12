# Change Review findings — simplify-toolkit-setup

## Preflight

- **Entry:** Automatic handoff from Change Execute working commit `984f9e7ea22452a22a971104737f35503d560a80`, tree `7366d494896af49fe8a970c2d6ba58f8cd0963ab`, immutable run base `be7edc71396b6fc5c78f2abe48322049a3fa9a6e`.
- **Coverage:** `new`; this is the first delivery review and the delivery replaces the public source trust/setup boundary across interacting security, CLI, compatibility, documentation, recovery, and proof surfaces.
- **Provenance/mode:** Automatic isolated Stage 1. Producer resolution returned `gpt-5.6-sol`/low; semantic profile `stage-1-reviewer` selected and requested `gpt-5.6-sol`/medium. The host did not independently expose the reviewer's actual model/reasoning.
- **Scope:** All 26 completed tasks and every path in `be7edc7..984f9e7`, with accepted specifications, five delta requirements, stable Plan Review, Automated Evidence 1–4, fresh-reader evidence, and pending Human Acceptance as dependencies.
- **Roadmap:** None; protected standalone plan meaning remained unchanged.

## Review Finding 1: Clean-checkpoint bootstrap tests fail in setup

- **Source/checkpoint:** Isolated Stage 1 at `984f9e7`; `tests/osgk-bootstrap.test.mjs` fixture setup and Automated Evidence 1–3.
- **Finding:** The fixture unconditionally applied `git diff --binary HEAD`; at the clean working commit the empty patch caused `git apply` to fail before all nine tests.
- **Assessment:** Verified reproducibility and evidence defect. Strict change validation and diff hygiene remained valid, but focused and aggregate test claims were invalidated.
- **Disposition/class/route:** `accept`; exact `local correction`, automatically routed to bounded Change Execute under existing authority. Apply a verified non-empty patch only for deliberate dirty-worktree execution, then rerun focused and complete suites from the clean checkpoint.
- **Resolution:** Fixture now skips `git apply` when the patch is empty. Clean-checkpoint focused bootstrap and complete source tests pass in the bounded return recorded in `evidence.md`.

## Review Finding 2: Target inspection precedes source refusal

- **Source/checkpoint:** Isolated Stage 1 at `984f9e7`; coordinator ordering in `.openspec-kit/bin/osgk.mjs`.
- **Finding:** `resolveTarget` performed target filesystem and Git inspection before source dirt, identity, history, predecessor, or callback refusal.
- **Assessment:** Verified security/privacy contradiction against the source-first trust boundary and Automated Evidence 1.
- **Disposition/class/route:** `accept`; exact `local correction`, automatically routed to bounded Change Execute. Qualify the lexical target relationship and complete source qualification before canonical target inspection.
- **Resolution:** `runBootstrap` now validates the explicit target string, passes only its resolved lexical path into source qualification, and calls `resolveTarget` afterward. A coordinator-level dirty-source test uses an existing non-Git sentinel target and proves `source-not-clean` wins before target Git inspection.

## Review Finding 3: Source qualification is duplicated and incomplete

- **Source/checkpoint:** Isolated Stage 1 at `984f9e7`; `.openspec-kit/bin/osgk.mjs` and Toolkit Sync source contracts.
- **Finding:** The coordinator duplicated canonical GitHub parsing, omitted URL rewrites, credential/callback configuration, object alternates, and complete release/distribution validation, leaving some source trust checks until after target inspection.
- **Assessment:** Verified correctness and maintainability defect within the reviewed source qualification requirement.
- **Disposition/class/route:** `accept`; exact `local correction`, automatically routed to bounded Change Execute. Reuse the Toolkit Sync parser, reject the named Git mechanisms, and validate full release-evidence shape and distribution paths before target inspection.
- **Resolution:** The coordinator imports `parseGithubIdentity` and exported `distributionPaths` from the retained engine; rejects promisor/upload-pack/proxy, filters, includes, hooks, maintenance, URL rewrites, credential configuration, replacement refs, grafts, and alternates; validates every v1 release-evidence field and predecessor object; and resolves the distribution manifest before target inspection.

## Review Finding 4: Safeguard evidence overstates three missing scenarios

- **Source/checkpoint:** Isolated Stage 1 at `984f9e7`; bootstrap/Toolkit Sync tests, tasks 3.1/3.3/3.4/3.5, Automated Evidence 1 and 3.
- **Finding:** The promisor fixture did not record remote contact, project-creation cancellation was absent, and the real direct-source root command had no after-write recovery-ledger test.
- **Assessment:** Verified completion and evidence-honesty defect. Engine partial-failure and synthetic public-diagnostic checks did not establish the public end-to-end claim.
- **Disposition/class/route:** `accept`; exact `local correction`, automatically routed to bounded Change Execute. Add all three direct proof cases and revise evidence only after they pass from the immutable checkpoint.
- **Resolution:** The recording promisor fixture installs a marker-producing upload-pack and proves it is never invoked; create-and-install refusal proves one creation prompt and an absent target; the committed direct-source PTY fixture injects an after-state-write failure and verifies dirty target state, completed operations, changed paths, missing checkpoint, recovery choices, and privacy-safe public output.

## Stage 1 limitations

The reviewer was one-shot and read-only, inspected the frozen first delivery and named primary evidence, and ran the focused bootstrap suite, strict change validation, delta Show, and `git diff --check`. It stopped broad execution after the focused suite failed. It used no network or external target and made no acceptance judgment.

## Bounded return

All four accepted findings preserve protected plan meaning, create no roadmap effect, and are resolved in the exact implementation/test/evidence surfaces above. Bounded Change Review repeats only invalidated source-qualification, bootstrap, evidence, strict-validation, and diff-hygiene proof. No second isolated reviewer is permitted or needed.

## Feedback Item 1: Acceptance upgrade fails on a deleted checkpoint candidate

- **Source/checkpoint:** Owner-supplied Human Acceptance transcript from source `7da0d2d9c9216a7b8a33d47797537c104d326644`; target `/home/ubuntu/Dev/osgk-acceptance-new-project` at unchanged `3f76434c2439006a02cac3cbf3c38d56a26935bb`.
- **Feedback:** The recognized-current upgrade completed payload writes but returned `checkpoint-candidate-mismatch`; its public diagnostic omitted the required recovery ledger.
- **Assessment:** Verified implementation defect. Toolkit Sync correctly represented managed deletions with `blob: null`, while the coordinator converted a missing staged index entry to `undefined` and rejected it. The coordinator-created checkpoint error also lacked the engine result's completed operations, changed paths, missing-checkpoint truth, and recovery choices.
- **Disposition/class/route:** `accept`; exact `local correction`, explicitly authorized by the owner together with exact target recovery and automatic bounded Change Review. No plan or roadmap meaning changes.
- **Recovery:** Before source mutation, the failed target was verified at `3f76434` with only staged paths from the disclosed upgrade and no unstaged or untracked overlap. Exact `git restore --source=3f76434 --staged --worktree -- .` restored the index and worktree; `HEAD` remained `3f76434`, tree `bace53fcf4e0a25ee935475913b8a1b734eebff8`, and status became clean.
- **Resolution:** The checkpoint boundary now normalizes an absent staged entry to `null`, accepts expected deletions, and enriches every checkpoint-phase error with the retained recovery ledger. A focused real-Git test proves a deletion checkpoint succeeds and a genuine mismatch preserves the complete public ledger inputs.

## Feedback Item 2: Acceptance disclosures are not human-readable

- **Source/checkpoint:** Owner Human Acceptance observations from corrected source `992368cb651b7edeabe07b96091ba0a369ce5df3` across create, install, upgrade, cancellation, and unsupported-target routes.
- **Feedback:** The owner confirmed every operation was usable but could not understand the JSON plans or determine cleanup ownership. Human Acceptance 1 was therefore not accepted.
- **Assessment:** Verified usability defect within the stable plan's disclosure, recovery, cleanup-ownership, and Human Acceptance requirements. Canonical JSON was technically complete but was the primary operator explanation.
- **Disposition/class/route:** `accept`; exact `local correction`, explicitly authorized by the owner. Preserve plan identity and JSON details while adding plain-language operator summaries and return automatically to bounded Change Review.
- **Resolution:** The terminal now leads with plain-language action, untouched-scope, checkpoint, cancellation, failure, recovery, and cleanup-ownership statements; canonical JSON remains under `Technical details (JSON)`. Outcomes and public failures also lead with an operator summary. Focused tests verify ordering and required explanations without changing canonical plan identity or approval behavior.

## Bounded Change Review: Feedback Item 2

- **Entry/scope:** Context-integrated review of working commit `30f30875686d63bde2dd04c7089b61f18a7ff0c9`; only the operator renderer, its focused tests, and Feedback Item 2 evidence were invalidated. Existing Stage 1 and the checkpoint-recovery correction review remain preserved, so no second isolated reviewer was permitted.
- **Result:** Passed with no new findings. The plain-language layer precedes unchanged canonical JSON, derives only from terminal-safe disclosed facts, preserves the plan ID and exact approval comparison, and distinguishes cancellation, retained changed state, temporary cleanup, and checkpoint ownership.
- **Evidence:** Focused renderer/security/checkpoint tests passed 3/3 from the clean checkpoint; the complete suite passed 97/97, strict change validation passed, and `git diff --check` passed. The restricted fresh reader found the passages approval-ready; its bounded clarity recommendations were applied.
- **Limitation/next gate:** Review cannot infer Human Acceptance. The owner must observe and judge the corrected presentation before acceptance or another feedback disposition.
- **Human Acceptance resolution:** The owner observed the corrected operator-first upgrade plan, explicitly returned `pass`, and the target remained clean and unchanged. Feedback Item 2 is closed; Change Review and Human Acceptance are complete.
