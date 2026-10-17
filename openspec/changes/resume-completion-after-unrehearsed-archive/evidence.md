# Execution evidence

## Admission stop — conflicting resumption-marker contract

Execution admission at reviewed checkpoint `e7083e17d50efc9fba6124ee07872613b8240a03` found a plan contradiction before implementation:

- Design D3 says qualification carries no marker to Change Complete and leaves the result schema unchanged. Task 1.1 requires only `{existing: true, requiredBranch: 'change/<identity>'}`.
- The delta scenario **Archived change on its own branch resumes completion** in `specs/agent-action-runtime/spec.md` still requires qualification to return an “archived-unintegrated resumption marker”.
- Plan Review round 2 accepted F1 by removing the cross-workflow marker. Round 3 declared the plan stable, but that scenario retains the earlier contract.

Execute cannot silently remove a specified behavior or add the marker contrary to the reviewed design. Route this exact conflict to Plan Review Stage 2, then any authorized Change Update and follow-up Plan Review. Suggested assessment: determine whether the scenario should be restored to the already-reviewed D3/F1 meaning by removing the marker phrase. No planning or implementation file has been changed.

### Admission observations

- Actual-session and generic Git placement: passed on the canonical change branch and worktree at the reviewed checkpoint, initially clean.
- Exact-version preflight: passed, project-selected OpenSpec 1.14.1; Doctor healthy.
- Status: planning complete. Apply: ready, 0/16 complete, 16 remaining.
- `openspec validate resume-completion-after-unrehearsed-archive --strict`: passed. This establishes structural validity, not resolution of the contract conflict.
- No implementation, archive, acceptance, publication, or remote-host effects performed. All 16 tasks remain unchecked; stable-plan admission blocks delivery until the conflict is resolved.

### Checkpoint and handoff

Entry route: owner-approved Change Execute after stable Plan Review. Source mutation owner and resulting owner: Change Execute; prefix `execute:`; message `execute: record plan admission conflict for resume-completion-after-unrehearsed-archive`. The reviewed predecessor remains intact. No working commit exists for this run; create the first mutation-owned checkpoint containing only this record so a fresh planner can recover the exact input. Balanced publication policy: keep this local; no remote reliance requested.

### Writing reconciliation

The admission-stop explanation and handoff were rewritten in the producing conversation for the owner and receiving planner. The final wording leads with the conflicting contracts and required route; exact identifiers, quoted marker wording, authority limits, and observations are retained. No protected plan meaning was changed.

## Current execution — round 4 stable plan

Placement and actual-session verification passed at `f02aefeb51374c33093177b141fba6f958939e1b`, initially clean. Fresh exact-version preflight passed with OpenSpec 1.14.1 and healthy Doctor. Status and Apply report repo-local planning complete and ready, initially 0/16. Round 4 resolves the previous admission conflict. Scope is the plan's named code, tests, procedure, documentation and local records; no remote-host or publication effects. Other registered change worktrees are separate; only this checkout's named paths and their test inputs bear on delivery evidence.

### Task 1.1

Added the D3 predicate and early qualification return only. `node --check .openspec-kit/lib/agent-action-runtime/targets.mjs` passed. `qualifyTarget`, entry table, command and schema remain unchanged. Baseline/challenge/reconcile: one predicate is the smallest sufficient exception; no state, marker or new routing mechanism is needed. Behavioral proof follows in tasks 1.2–1.3.

### Tasks 1.2–1.3 — proof pending

Added focused qualification cases and the existing native harness establish case. `node --check tests/agent-action-runtime.test.mjs` passed. The focused run failed before tests loaded with `ERR_MODULE_NOT_FOUND` for `@earendil-works/pi-coding-agent`; this worktree has no local dependencies. No install, dependency linking, source reload or alternate checkout was attempted. Both tasks stay unchecked pending authorized local dependency preparation and behavioral proof.

### Task 2.1

Rehearsal now hashes synchronized spec bytes before optional normalization and attaches `syncedSpecs`. `node --test --test-name-pattern='clean practice archive|optional EOF correction' tests/openspec-archive-rehearsal.test.mjs` passed (2 tests). Detailed pre-normalization digest assertions follow in task 2.4. One shared digest routine is the smallest sufficient implementation for rehearsal and the planned comparison.

### Task 2.2

Added read-only `compareSynced` and `--compare-synced` dispatch. A disposable direct smoke confirmed matching bytes pass, changed bytes report `archive-divergence`, and missing digest metadata gives `setup-failed`. The routine compares the full path union and includes null for a missing side; fixture regression proof follows in 2.4. No repository writes or state mechanism are needed.

### Task 2.3

Added commit-only materialization with `git archive`, pinned archive/strict validation, external empty-directory export and CLI mode constraints. Inside-repository output was refused. A real run at reviewed `HEAD` passed and exported 24 spec digests. Initial use of a 64 MiB subprocess buffer hit `ENOBUFS` before archive execution; replaced only that transport with a temporary archive file, which passed. This preserves the same proof obligation without a repository-size memory bound. The source runtime resolver reads project runtime metadata, while all rehearsal OpenSpec content comes from the selected commit. Fixture proof of unchanged tree/index/refs follows in 2.4. Minimum sufficient mechanism: Git's archive plus the existing pinned transaction, no checkout/ref mutation or alternative sync implementation.

### Automated Evidence 2: Forced divergence (task 2.4)

`node --test tests/openspec-archive-rehearsal.test.mjs` passed all 24 tests. New fixtures run the real pinned archive, compare unchanged bytes, force one-byte divergence and verify its path and digests, regenerate from the committed source despite the archived working tree, restore bytes, and compare successfully. Snapshots prove unchanged OpenSpec content, index, refs, objects and status across compare/from-ref calls. Inside-repository and non-empty exports refuse; missing metadata refuses; a missing spec has null actual digest. A separate EOF case proves digests describe pre-correction bytes. Claim supported within disposable Linux fixture conditions; this does not establish Human Acceptance or authorize a real archive. Existing repository-shaped fixtures are necessary for archive/index/ref behavior; no new fixture framework or test tier was introduced.

### Task 3.1

Step 5 now retains passing rehearsal JSON externally and orders the step 7 comparison before the exact correction. Direct inspection against D2 confirms drift is named `archive-divergence` and strict/final-tree checks remain. Same-context rewrite simplified the sequence for completion operators; preserved external storage, comparison ordering, exact status and final checks. Focused links and full validation follow in 4.1.

### Task 3.2

Step 6 now names `openspec-native.mjs` for the real transaction. Direct diff inspection confirms only the entry changed: explicit identity, JSON/yes, skip-specs, no-validate override, retirement, once-only and no-manual-transaction rules remain. The exact command is machine-consumed syntax and was retained without prose rewrite.

### Task 3.3

Step 7 compares immediately after structured success, before corrections, links or evidence effects. Divergence records path/digest detail in archived evidence, commits actual archive state as the D2 recovery checkpoint descending from A, and stops with exact recovery location and route. Direct inspection against D2 confirms the ordering and no whitespace misclassification. Same-context rewrite shortened the operator sequence while preserving exact command, commit message, ancestry, setup-failure stop and resumption link. The link target is delivered in 3.5.

### Task 3.4

Step 11 now checkpoints and reports a post-archive integration-race stop and names the narrow resumption section. Direct inspection confirms unchanged drift/ambiguity and no-auto-resolve restrictions. Rewrite attempt replaced the blanket refusal with the concrete checkpoint → report → resume sequence, retaining A/C lineage and existing integration stops.

### Task 3.5

Added the archive-only entry branch and **Resume after the real archive**. Direct D4 inspection confirms recorded acceptance of A, committed descendant recovery tip, dirty-state refusal, unique destination/no active copy, non-ancestry into fresh T and recorded stop. The procedure regenerates from A into an external directory, restores only divergent spec paths, verifies against regenerated digests, then allows only prequalified corrections/links/evidence and steps 8–13. It forbids re-archive, unarchive, meaning changes, acceptance/review edits and Execute/Review re-entry. Links from steps 7/11 and recoverable-failure text resolve to the new section. Same-context rewrite organized eligibility → restoration → verification → continuation, retaining commands, refusals, authority and forbidden effects. This is the minimum complete procedural route; no new lifecycle controller or acceptance event is introduced.

### Task 4.2

Updated only the existing rehearsal row in `docs/testing.md` for divergence detection and commit-based regeneration/export. Same-context rewrite attempted the shorter wording “Detect post-archive spec divergence and verify restoration from committed inputs”; retained the existing trigger/limitation/reconsideration text because it remains precise. Direct inspection confirms no duplicated file/tier inventory and no new documentation owner.

### Task 4.3

The archive guide now names the pinned entry and links its immediate post-archive comparison to Change Complete. The runtime guide names only the D3 exception and links the accepted local archive restriction requirement; receiving recovery eligibility stays independent. Same-context rewrite shortened these additions to command + ordered comparison and sole exception + entry-only boundary. Exact commands/anchor identifiers and local/global evidence limits were retained. Direct inspection against the proposal Documentation Plan confirms both owning guides, with no new durable document or accepted-spec edit.

### Human Acceptance 1 — material prepared (task 4.4; acceptance pending)

After independent Change Review, the owner can inspect [Change Complete](../../../.agents/skills/osgk-change-complete/SKILL.md#procedure), steps 5–7 and 11, and [Resume after the real archive](../../../.agents/skills/osgk-change-complete/SKILL.md#resume-after-the-real-archive). The four acceptance points are: the real archive uses the pinned entry; divergence is named and leaves a committed recovery checkpoint; resumption permits only meaning-preserving corrections and existing integration; step 11 no longer contradicts that route. This prepares the review material only; it records no owner acceptance. Same-context rewrite replaced a proposed repeated excerpt with exact links and the four decision points, avoiding a second procedural source while retaining the reviewed acceptance scope.

### Automated Evidence 3: Validation — incomplete (task 4.1)

- Strict selected-change validation passed through the pinned runtime.
- `validate --specs --strict` passed all 24 accepted specs.
- Focused inspection resolved 65 local links across all six changed Markdown files, including anchors. `git diff --check` passed.
- The exact planned `node --test tests/` invocation failed because Node 22 treated `tests/` as a module, not a directory discovery request. The faithful expanded invocation `node --test tests/*.test.mjs` ran 266 tests: 262 passed, 2 failed, 2 skipped. One failure is the missing local Pi dependency before the action-runtime file loads. The other was generated catalog identity drift caused by the approved target-source edit.
- Regenerated validation-support output with `node .openspec-kit/bin/generate-agent-action-catalog.mjs`; only four `sourceIdentity` hashes changed in `.openspec-kit/docs/generated/governance-actions.html`. `node --test tests/governance-fact-catalog.test.mjs` then passed all 4 tests. This generated support correction changes no procedure or protected meaning and is not an upstream generated skill.
- No broad rerun is warranted before the dependency prerequisite is resolved. Task 4.1 remains unchecked; no independent review or Human Acceptance is claimed.

### Execution pause and checkpoint

Remaining tasks: 1.2, 1.3 and 4.1. All are blocked on local declared test dependency preparation; no safe independent delivery work remains. The first two have authored test cases but no behavioral pass. The confirmed outcome remains unfinished until those cases and the full suite pass and Change Review receives completed delivery.

Entry: owner-approved round-4-stable execution dispatch. Source/result mutation owner: Change Execute; prefix `execute:`; message `execute: implement archived completion resumption pending test dependencies`. No working commit yet exists for this run; create its first local checkpoint with exactly the approved delivery paths, this record and generated identity-only validation support. The reviewed predecessor remains intact. Balanced cadence: retain locally; no push or remote reliance requested. This checkpoint preserves unfinished work and is not a handoff to Change Review.

Dependency preparation needs owner approval for the repository-documented command `npm install --ignore-scripts --package-lock=false --no-audit --no-fund` in this canonical worktree: declared dependencies only, local node_modules plus normal npm cache/network effects, no lifecycle scripts, lockfile creation, global install, settings/trust change or extension reload. Stop on install failure or unexpected tracked changes; preserve diagnostics and do not broaden or retry without reassessment.

### Execution-owned writing reconciliation

Targets: step 5; step 7; step 11; resumption section and entry/recovery links; testing row; both runtime/archive guides; acceptance material and execution evidence. Each received a bounded rewrite for completion operators or the receiving reviewer/owner: sequence and practical actions lead, exact commands/identifiers, authority, stops and limitations remain. Metadata and historical admission records stay unchanged. Generated HTML contains only regenerated hashes and no authored prose. This pause report was shortened to the actual prerequisite and remaining tasks; it does not imply successful validation or acceptance.

## Resumed execution after dependency approval

Owner explicitly approved the proposed local dependency preparation. `npm install --ignore-scripts --package-lock=false --no-audit --no-fund` succeeded (128 packages); no tracked changes, lockfile, scripts, global install or reload. Fresh placement/actual-session checks and exact-version preflight passed at `9d91c0b4`. Earlier pause remains historical, not the current blocker.

### Automated Evidence 1: Governance exception — task 1.2

`node --test --test-name-pattern='archived completion qualification|native establish admits archived completion' tests/agent-action-runtime.test.mjs` passed both tests. Qualification admits only the reviewed archive-only owning-branch case and preserves the other-entry, other/missing branch, conflict, roadmap and improvement refusals. Existing refusal assertions remain unchanged. Fixture proof is bounded to synthetic local inputs, not authentic owner acceptance.

### Automated Evidence 1: Governance exception — task 1.3

The same focused command passed the existing native harness establish fixture. Archived completion on `change/resume-canary` succeeds with placement `matched`; observation on another branch fails with `archived-target-requires-owning-route`. The fixture restores its original branch and removes its temporary archive/branch. No live model, daemon or remote effect is involved.

### Automated Evidence 3: Validation — completed

`node --test tests/*.test.mjs` passed: 373 tests, 371 passed, 0 failed, 2 platform skips (124.8 seconds). The initial 120-second tool timeout terminated an earlier run; no remaining test process was observed before the one longer-limit rerun. The expanded invocation is the faithful Node 22 replacement for the plan's unsupported directory argv. Selected-change strict validation and all 24 accepted-spec strict validations passed again; generated catalog check and `git diff --check` passed. The earlier focused 65-link check remains valid: no link targets changed since it ran. Scope inspection confirms the only generated addition is four source-identity hashes. All proof obligations are supported within local Linux/fixture conditions; platform skips and Human Acceptance remain explicit limitations.

### Frozen Execute delivery scope

Completed task labels: 1.1–1.3, 2.1–2.4, 3.1–3.5, 4.1–4.4. No remaining or blocked execution tasks. Outcome delivered: pinned real-archive entry, pre-normalization digest comparison, committed-input regeneration, narrow archive-only qualification and the recovery procedure. Independent review and Human Acceptance remain pending.

Exact delivery paths are the eleven paths in `git diff f02aefeb..HEAD`, plus this run's task/evidence continuation: target qualification; rehearsal helper; their two test files; Change Complete skill; runtime/archive guides; generated identity-only HTML; test-group guide; tasks and evidence. Accepted specs, command/schema/entry table, generated upstream skills, roadmaps, version pins and global runtime remain unchanged. Evidence dependencies: reviewed plan at f02aefeb, local supported runtime 1.14.1, disposable fixtures and declared Pi test dependencies. No earlier passing claim was invalidated except the historical missing-dependency pause, now resolved; no external publication or real archive occurred.

Checkpoint choice: the owner has relied on `9d91c0b4` by approving its exact prerequisite continuation. Preserve it; create one linked `execute:` successor containing only completion of pending task/evidence records, message `execute: finish archived completion resumption validation`. Automatic Change Review Preflight receives the resulting complete delivery, not acceptance authority. Same-context rewrite of this scope packet led with delivered behavior and remaining review/acceptance boundaries, retained exact paths, proof and limitations, and removed historical repetition.

## Change Review — presiding checks (Stage 2)

Run at `6ae3ef9a` against baseline `f02aefeb`:

- `openspec status` / `instructions apply`: 16/16 tasks complete, `all_done`.
- `openspec validate resume-completion-after-unrehearsed-archive --strict`: valid.
- `node --test tests/*.test.mjs`: 371 pass, 0 fail, 2 skipped. This independently confirms Automated Evidence 3 under the substituted command.
- `git diff --check f02aefeb 6ae3ef9a`: clean.
- Direct reading of the Change Complete skill steps 5–7, 11 and the resumption section, against design D2/D4 and the change-completion delta, confirms RF1 and RF2 as plan-level inconsistencies (see `findings.md`).
- Limitations: no real archive, Windows/CRLF, publication or end-to-end resumption was exercised. Automated Evidence 1–2 are reused from Execute; their code basis is unchanged.

## Change Review Stage 2 — historical Completion stop inventory (2026-10-17)

Source: `git log --all` and the evidence diffs of each commit, inspected read-only.

| Commit | Change | Stop | Class |
|---|---|---|---|
| `64429a01` | plan-small-verifiable-changes | archived proposal trailing whitespace | mechanical (whitespace) |
| `54adbb5f` | report-governance-reset-on-kit-source-change | rehearsal `merge-conflict` only in `governance-actions.html` | mechanical (generated) |
| `10aad9f4` | retain-qualified-frames-within-workflows | integration conflict only in `governance-actions.html` | mechanical (generated) |
| `a94ea839` → `3d0cd918` | report-governance-reset-on-kit-source-change | post-archive EOF blank line from runtime 1.8.0 vs 1.14.1; resolved by DIRECT | mechanical (rehearsal bytes) |
| `0659b6c7` | merge-approved-changes-without-pull-requests | generated HTML plus `change-completion` and `governed-work` spec conflicts | judgment |
| `99b4858a` | automate-roadmap-workflow-transitions | `governed-work` spec region changed on both sides | judgment |
| `e6297ae5` | offer-paseo-session-handoffs | skill requirement-wording conflict | judgment |
| `d2ca9c2a` | clarify-governed-target-identity | T moved the canonical Submission owner | judgment |

Limitations: this is commit-message and evidence-diff inspection, not a replay. Stops that were never committed are not visible. The generated-file class is verified only by `generate-agent-action-catalog.mjs --check`.

## Change Update — RF1–RF4 and D6 correction (2026-10-17)

- Packet: Change Review Stage 2 confirmed correction (`findings.md`, `2b94cff4`). Changed paths: `proposal.md`, `design.md` (D2, D4, new D6, D5, risks), `specs/change-completion/spec.md` (MODIFIED rehearsal scenarios, divergence scenario and resumption requirement; MODIFIED "Completion rechecks current facts immediately before integration"; ADDED "Completion resolves mechanical problems and reports judged stops"), and `tasks.md` (4.1 command text; new section 5, unchecked).
- Preserved: D1, D3, the `agent-action-runtime` delta, delivered tasks 1–4 and their code, Automated Evidence 1–2 for unchanged code.
- Invalidated: Human Acceptance 1 material (expanded) and the claim that delivery is complete (tasks 5.1–5.8 are open). `skip_specs` remains absent, so the change still changes accepted behavior.
- Checks: preflight `ready` (1.14.1); `openspec validate … --strict` valid; `openspec validate --specs --strict` 24/24; `git diff --check` clean.
- Archive applicability: `openspec-archive-rehearsal.mjs --change resume-completion-after-unrehearsed-archive --target-ref main --json` archived and validated the corrected deltas in a disposable copy. It then returned `merge-conflict` only on `.openspec-kit/docs/generated/governance-actions.html`. That is a generated-output conflict with local `main` for Execute to resolve by regeneration, not a delta defect.
- Writing: the revised targets were written plainly in the producing context; protected meaning matches the confirmed packet.
