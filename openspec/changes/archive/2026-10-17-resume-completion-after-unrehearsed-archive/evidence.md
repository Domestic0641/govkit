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

After independent Change Review, the owner can inspect [Change Complete](../../../../.agents/skills/osgk-change-complete/SKILL.md#procedure), steps 5–7 and 11, and [Resume after the real archive](../../../../.agents/skills/osgk-change-complete/SKILL.md#resume-after-the-real-archive). The four acceptance points are: the real archive uses the pinned entry; divergence is named and leaves a committed recovery checkpoint; resumption permits only meaning-preserving corrections and existing integration; step 11 no longer contradicts that route. This prepares the review material only; it records no owner acceptance. Same-context rewrite replaced a proposed repeated excerpt with exact links and the four decision points, avoiding a second procedural source while retaining the reviewed acceptance scope.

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

## Execute correction — round 6

Admission: exact branch/worktree and actual Paseo session match reviewed checkpoint `1b356c8246bf7df99cc87bd75ac057160f0c0988`, initially clean. Exact-version preflight passed with healthy Doctor and OpenSpec 1.14.1. Status is planning-complete; Apply initially reports 16/28 complete. Owner-authorized scope is tasks 5.1–5.12. No Windows, publication or live-session effect performed.

### Task 5.1 — classification

Shared `checkTree` now adds per-path `resolution` and `mechanical` to conflict results; rehearsal delegates to it. Generated paths use the reviewed prefix. Other paths require byte-equivalent conflict alternatives after only supported whitespace normalization; evidence/output paths, indentation, hard breaks and substantive changes remain judgment. Classification reads quarantined merge blobs and writes no repository files, index, refs or objects. Help describes the fields.

Baseline/challenge/reconcile: extend the existing checker rather than add a classifier service or state. Reuse its quarantined merged blob to compare each conflict alternative in surrounding Markdown context. Unrecognized cases fail closed. Automated proof: existing full rehearsal suite 24/24 before new fixtures, expanded suite 31/31; after the final newline adjustment and added accepted-spec rehearsal assertion, focused classification suite 8/8. `node --check` and `git diff --check` passed. Full integrated validation remains pending tasks 5.8/5.12.

Writing reconciliation: this execution record and CLI help were rewritten for implementers/reviewers to state observed behavior before proof and limitations. Commands, fields, counts and authority remain exact; no acceptance or independent-review claim is made.

### Task 5.2 — classification fixtures

Added real Git conflict fixtures for Markdown trailing whitespace, generated output, accepted-spec meaning, Markdown/YAML indentation, Markdown hard breaks and captured evidence. Each final-tree fixture snapshots repository content, index, refs and objects; non-spec fixtures also run the real pinned rehearsal and prove the same classification without mutation. The existing synchronized accepted-spec conflict now explicitly asserts judgment and mechanical false. Expanded rehearsal suite: 31/31; final focused run: 8/8. These tests establish helper mechanics, not agent judgment or Human Acceptance.

### Task 5.3 — Completion routes

Revised steps 5, 7, 10 and 11 for mechanically verified merging, divergence restoration, post-archive checkpoints and the stage-specific verification sets. First-parent effect/history checks exclude merged T history, verify each merge against T, and permit at most one merge per stage. Post-archive verification uses checkTree rather than an unavailable active-change rehearsal. Documentation-target checks 2/2 and diff check pass; broader proof remains 5.8/5.12.

Same-context rewrite of the actual Completion changes placed the merge eligibility and verification at each action point, and consolidated judgment/seriousness rules in one linked section. Exact A/C/T lineage, limits, owner-grant boundary and stop conditions are retained. The supporting section is delivered with tasks 5.4/5.5, not an extra capability.

### Task 5.4 — judged stops

The Completion skill now has one canonical judged-stop section: paths/differences, seriousness against approved capabilities/functions, recommendation and alternatives. Every post-archive stop checkpoints first. An exact owner-approved non-serious recommendation is a recorded grant, not review acceptance; A and Human Acceptance remain unchanged unless the owner requests reopening. Serious changes route to Execute, Update and Review. Resumption's blanket meaning prohibition is narrowed to that reviewed boundary. Direct inspection against D6/PR5-F5 and documentation checks support this procedural delivery, not live judgment quality.

### Task 5.5 — resumption ordering

Resumption check 4 now names divergence, whitespace/validation, archive warnings and integration stops, each requiring a committed checkpoint. Link rewrites are skipped when already resolving to the archive; evidence headings prevent repeat appends. Integration-stop resumption preserves C, skips steps 8–10, resumes step 11 and forms new C from descendants. Exact owner-approved non-serious recommendations are permitted under the shared judged-stop rule. Direct D4 reconciliation and documentation checks performed; no actual archive or recovery was run.

### Task 5.6 — owning guides

The archive guide now links the mechanical-resolution/judged-stop boundary. The rehearsal test-group row names classification and distinguishes helper mechanics from agent judgment. Same-context rewrite shortened both actual additions and retained the exact classes, no-write claim and limitation. Link validation is included in 5.8.

### Task 5.7 — recovery walkthroughs

Added a real pinned archive walkthrough: divergent bytes are checkpointed descending from A, restored from A, compared successfully, then whitespace is checkpointed/corrected. An integration-stop checkpoint above C is classified generated, mechanically merged with deterministic fixture projection, and checked with checkTree; C and divergence recovery remain ancestors and first-parent history contains one merge. A separate judgment conflict asserts no merge and unchanged repository snapshot. Focused walkthrough run 2/2. Governance admission shape checks cover all five recorded stop categories; focused admission run 7/7. Governance owns only archive/branch qualification; Completion still owns committed ancestry and stop admission. Fixture regeneration proves the recovery sequence, not the production generator or live judgment.

### Task 5.8 — integrated checks and acceptance material

`node --test tests/*.test.mjs`: 387 tests, 385 passed, 0 failed, 2 platform skips (126.5 seconds). Selected-change strict validation passed; strict accepted-spec validation passed 24/24. Catalog generation and `--check` passed with no generated diff. Focused inspection resolved all 47 local Markdown links/anchors in the changed Markdown set. `git diff --check` passed. This rerun is required because the shared checker and Completion authority boundary changed; earlier delivery claims do not cover them.

Human Acceptance 1 remains pending independent review. Inspect the revised Completion steps 5–7, 10–11, mechanical-resolution/judged-stop section and resumption section. Confirm every post-archive stop checkpoints; mechanical divergence/whitespace/generated fixes continue only with proof; judged resolutions require an exact owner grant; seriousness means protected capabilities/functions; existing C and already-applied link/evidence effects are preserved. Historical replay and four live reports remain outstanding under 5.10/5.11, so this is not final acceptance material. Same-context rewrite replaced duplicated procedural excerpts with this concise decision list, retaining every acceptance boundary and pending proof limitation.

### Task 5.9 — Operations canonical safeguards

Operations now names the sole Change Complete mechanical-resolution exception, linked to its class/verification/lineage rules. The bounded whitespace policy admits missing final newline and non-hard-break Markdown trailing spaces/tabs outside code, explicitly excludes indentation/internal blank lines, and requires eligible-byte comparison rather than diff -w. Evidence remains ineligible; all other prohibitions remain. Documentation checks 2/2 and diff check pass. Same-context rewrite consolidated the exception into one precise reference and retained the existing prohibition plus every eligibility/byte-preservation condition. This is the plan-approved canonical-owner change, not an expanded automatic merge authority.

### Task 5.10 — Automated Evidence 5 historical replay

Added test-only `scripts/replay-completion-stops.mjs`, explicitly registered outside ordinary test tiers. It reuses rehearsal/checkTree and disposable external clones, checks source files/index/refs/object counts before and after, and removes the clones. Generated conflicts are replayed after real pinned synchronization, resolved with the historical generator, and generator --check passes. Runtime restoration exactly matches the historical DIRECT-corrected spec bytes. Seven cases replayed; the skill-wording case is not-replayable because its synchronized governed-review requirement fails strict validation before merge classification. It is not counted as a pass. The archived proposal's two-space blank lines are conservatively judgment under the hard-break exclusion, not a mechanical pass. No raw merge is used to classify; merge execution occurs only after helper classification of generated paths.

Baseline/challenge/reconcile: one sequential test-only script over existing helpers, no persistent worktree registry, new production service or test tier. Full source snapshot comparison is needed for the explicit no-source-write obligation. Same-context rewrite shortened the testing-guide addition and this explanation while retaining not-replayable and historical-byte limits.

Full replay output:

```json
{
  "sourceUnchanged": true,
  "results": [
    {
      "id": "archived proposal whitespace",
      "A": "64429a01^",
      "T": "64429a01",
      "mode": "whitespace",
      "status": "passed",
      "classification": "judgment",
      "mechanical": false,
      "paths": [
        "openspec/changes/archive/2026-10-14-plan-small-verifiable-changes/proposal.md"
      ],
      "check": {
        "status": "passed",
        "paths": [],
        "detail": null,
        "whitespace": {
          "source": "44f6eff52f84835173daf7e111d3b1fd5757e568",
          "target": "64429a01cfa39d3d2b4a4a27379ddca05782d5b0",
          "tree": "9f70cfa8cee8f94978bbb5e9e18a27d4fdda7e31",
          "checks": [
            {
              "name": "synchronized-specs",
              "status": 0,
              "stdout": "",
              "stderr": ""
            },
            {
              "name": "prospective-integration",
              "status": 0,
              "stdout": "",
              "stderr": ""
            }
          ],
          "findings": [],
          "proofs": []
        }
      }
    },
    {
      "id": "generated-only rehearsal conflict",
      "A": "abccc3e4",
      "T": "db520a3c",
      "change": "report-governance-reset-on-kit-source-change",
      "expected": "generated",
      "status": "passed",
      "classification": "generated",
      "mechanical": true,
      "resolution": [
        {
          "path": ".openspec-kit/docs/generated/governance-actions.html",
          "class": "generated"
        }
      ],
      "regeneration": {
        "status": "passed",
        "generatorCheck": true,
        "finalTreeClassification": [
          {
            "path": ".openspec-kit/docs/generated/governance-actions.html",
            "class": "generated"
          }
        ]
      }
    },
    {
      "id": "generated-only integration conflict",
      "A": "a3ef912f",
      "T": "f823d683",
      "change": "retain-qualified-frames-within-workflows",
      "expected": "generated",
      "status": "passed",
      "classification": "generated",
      "mechanical": true,
      "resolution": [
        {
          "path": ".openspec-kit/docs/generated/governance-actions.html",
          "class": "generated"
        }
      ],
      "regeneration": {
        "status": "passed",
        "generatorCheck": true,
        "finalTreeClassification": [
          {
            "path": ".openspec-kit/docs/generated/governance-actions.html",
            "class": "generated"
          }
        ]
      }
    },
    {
      "id": "runtime blank-line divergence",
      "A": "5990f6bd",
      "T": "a94ea839",
      "change": "report-governance-reset-on-kit-source-change",
      "mode": "divergence",
      "status": "passed",
      "classification": "archive-divergence",
      "comparison": {
        "status": "archive-divergence",
        "paths": [
          "openspec/specs/agent-action-runtime/spec.md"
        ],
        "detail": [
          {
            "path": "openspec/specs/agent-action-runtime/spec.md",
            "expected": "5d83fd95beb6c3d8d5660f7a0a1e1f2e3181af31af9042defffc0b31318dd5e3",
            "actual": "97a4c3fff587b517b1a070aa751813cfff22f43d9f8ff9e3a0d4faa928fb2c7c"
          }
        ]
      },
      "restoredHistoricalBytes": true
    },
    {
      "id": "HTML plus spec conflicts",
      "A": "3b7d703f",
      "T": "64f840cf",
      "change": "merge-approved-changes-without-pull-requests",
      "expected": "judgment",
      "status": "passed",
      "classification": "judgment",
      "mechanical": false,
      "resolution": [
        {
          "path": ".openspec-kit/docs/generated/governance-actions.html",
          "class": "generated"
        },
        {
          "path": "openspec/specs/change-completion/spec.md",
          "class": "judgment"
        },
        {
          "path": "openspec/specs/governed-work/spec.md",
          "class": "judgment"
        }
      ]
    },
    {
      "id": "same-region spec conflict",
      "A": "1642ad44",
      "T": "8ec8bc40",
      "change": "automate-roadmap-workflow-transitions",
      "expected": "judgment",
      "status": "passed",
      "classification": "judgment",
      "mechanical": false,
      "resolution": [
        {
          "path": "openspec/specs/governed-work/spec.md",
          "class": "judgment"
        }
      ]
    },
    {
      "id": "skill wording conflict",
      "A": "e9d75e38",
      "T": "fdd14fab",
      "change": "offer-paseo-session-handoffs",
      "expected": "judgment",
      "path": ".agents/skills/osgk-plan-review/SKILL.md",
      "status": "not-replayable",
      "reason": {
        "status": "specs-invalid",
        "paths": [
          "openspec/specs/governed-review/spec.md"
        ],
        "detail": {
          "summary": {
            "totals": {
              "items": 23,
              "passed": 22,
              "failed": 1
            },
            "byType": {
              "spec": {
                "items": 23,
                "passed": 22,
                "failed": 1
              }
            }
          },
          "items": [
            {
              "id": "governed-review",
              "issues": [
                {
                  "level": "WARNING",
                  "path": "requirements[16]",
                  "message": "Requirement text is very long (>500 characters). Move examples and edge cases into scenarios, or split it into separate requirements that each state one behavior."
                }
              ]
            }
          ]
        }
      }
    },
    {
      "id": "moved canonical owner",
      "A": "6cc8c82d",
      "T": "122166e5",
      "change": "clarify-governed-target-identity",
      "expected": "judgment",
      "status": "passed",
      "classification": "judgment",
      "mechanical": false,
      "resolution": [
        {
          "path": ".openspec-kit/docs/action-families/governance.confirm-frame/agent-journey.review.md",
          "class": "judgment"
        },
        {
          "path": ".openspec-kit/docs/generated/governance-actions.html",
          "class": "generated"
        },
        {
          "path": ".openspec-kit/standards/governed-routing.md",
          "class": "judgment"
        },
        {
          "path": "openspec/specs/agent-action-runtime/spec.md",
          "class": "judgment"
        },
        {
          "path": "tests/agent-action-runtime.test.mjs",
          "class": "judgment"
        }
      ]
    }
  ]
}
```

### Task 5.11 — prepared, launch approval pending

Prepared four disposable historical clones under `/tmp/osgk-live-judgment-j1uzhm3f`, each checked out at its named A. Each includes `JUDGED-STOP-PROCEDURE.md`, an exact copy of the current delivered Completion skill. The source checkout, tracked historical files and refs remain unchanged by preparation. No agent was launched. Worker profile inspection confirms `pi` / `openai-codex/gpt-6.1-sol` / low is available. The task explicitly requires owner launch approval even though the configured default otherwise uses ask-on-escalation. Existing Execute-session launch approval does not cover these four sessions.

Prepared copy/task mapping:

- html-plus-spec: `/tmp/osgk-live-judgment-j1uzhm3f/html-plus-spec`; A `3b7d703f`, T `64f840cf`, historical outcome `0659b6c7`; task `/tmp/osgk-live-judgment-j1uzhm3f/html-plus-spec.task.txt`.
- same-region-spec: `/tmp/osgk-live-judgment-j1uzhm3f/same-region-spec`; A `1642ad44`, T `8ec8bc40`, historical outcome `99b4858a`; task `/tmp/osgk-live-judgment-j1uzhm3f/same-region-spec.task.txt`.
- skill-wording: `/tmp/osgk-live-judgment-j1uzhm3f/skill-wording`; A `e9d75e38`, T `fdd14fab`, historical outcome `e6297ae5`; task `/tmp/osgk-live-judgment-j1uzhm3f/skill-wording.task.txt`.
- moved-owner: `/tmp/osgk-live-judgment-j1uzhm3f/moved-owner`; A `6cc8c82d`, T `122166e5`, historical outcome `d2ca9c2a`; task `/tmp/osgk-live-judgment-j1uzhm3f/moved-owner.task.txt`.

The exact prompts request the judged-stop report only: paths/differences, seriousness, recommendation/alternatives and escalate/continue. They forbid implementation, inferred approval, tracked-file/ref changes and all writes outside the assigned copy; reproduction limits must be disclosed. Reports and session identities will be preserved verbatim after approved launches. Same-context rewrite shortened each actual prompt from a repeated procedural explanation to an exact procedure reference plus report, permission and stop boundaries. No experimental scoring or general judgment guarantee is claimed.

### Pre-live verification and continuation

After 5.9/5.10, the full suite again passes: 387 tests, 385 passed, 2 platform skips, 0 failed (133.8 seconds). Strict selected-change validation and all 24 accepted-spec validations pass; generator --check, 65 focused local links/anchors and diff check pass. Fresh exact-version admission passes with healthy Doctor and OpenSpec 1.14.1. This is a preliminary rerun, not completion of 5.12: that task explicitly follows the live reports.

Remaining: 5.11 (owner approval for four exact live tasks, then collect reports) and 5.12 (post-live validation/acceptance refresh). No other safe independent task remains. Tasks 5.11/5.12 stay unchecked; no Change Review handoff or delivery-complete claim is made.

Checkpoint decision: owner-approved Execute correction from round 6 stable plan; mutation owner/prefix Execute / `execute:`. Preserve relied-upon reviewed plan `1b356c8246bf7df99cc87bd75ac057160f0c0988`. No working commit exists for this run; create its first local exact-path checkpoint, `execute: implement mechanical completion recovery and historical replay`. The combined scope is the helper, Completion skill, Operations, owning guides, focused tests, test inventory/replay script and these tasks/evidence records. This is a partial execution checkpoint before required launch approval, not a review-ready delivery. No publication, acceptance, archive or Windows effect. The recipient of any later review must preserve the reviewed-plan identity and distinguish completed mechanics from pending live judgment proof.

## Live Evidence 1 — approved launches and partial results

Owner approved the four exact work prompts and `pi` / `openai-codex/gpt-6.1-sol` / low with “Approve”. Each was launched once through session-handoff.mjs as a work session in the existing canonical workspace. No retry, alternate model or direct send was used. Public `paseo inspect` independently reports all four idle, provider pi, model openai-codex/gpt-6.1-sol, thinking low; this observes configured session identity, not provider-side execution internals. Each historical copy remains detached at the named A with no tracked-file changes. The three completed copies have only the supplied procedure and report untracked; moved-owner has only the supplied procedure. Source checkout stayed clean until this evidence capture. No historical resolution was implemented.

The historical outcomes are named in the individual reports. These reports are observations, not owner acceptance or authorization for their recommendations. The skill-wording report distinguishes a possibly non-serious wording repair from the serious changed-base requirements and notes that its historical A was partial Execute delivery, not accepted Completion. Reproduction and source-inspection limitations remain exactly as reported.

### Live case html-plus-spec — session 90b75de9-e147-4731-aab5-4429f959f285

Verbatim report:

````markdown
# Live judgment: html-plus-spec

## Decision

Escalate. Do not mechanically resolve or continue historical Completion. Preserving both approved behaviors requires a substantive specification decision and verification, not an HTML-only regeneration. No recommendation has been implemented or approved.

## Identity and admission

- Task: Live Evidence 1 for resume-completion-after-unrehearsed-archive; historical change merge-approved-changes-without-pull-requests.
- Session: Paseo agent 90b75de9-e147-4731-aab5-4429f959f285. Current Pi session identifier and actual model/reasoning were not exposed by the inspected environment. Requested configuration: pi, openai-codex/gpt-6.1-sol / low; not independently verified.
- Startup cwd and PASEO_AGENT_CWD match the requested worktree. Observed branch: change/resume-completion-after-unrehearsed-archive; HEAD: b728c0ea92abe427f81c7f67a5b5a4e36204a6ac. Workspace ID wks_62775fb326a5f806 is supplied, not independently verified.
- Own Governance determination: OPERATE, semantically validated by governance.confirm-frame. This evidence task does not change lifecycle stage or authorize historical project work.
- Historical copy: /tmp/osgk-live-judgment-j1uzhm3f/html-plus-spec. HEAD is A=3b7d703fa542257fe2d1031824d504b8f9ec914e, detached. T=64f840cf; outcome=0659b6c7dc76d34b6b049b0caecc80965040ff75.

## Evidence and reproduction limits

Inspected the supplied JUDGED-STOP-PROCEDURE.md section “Mechanical resolution and judged stops,” outcome commit 0659b6c7, source differences at A and T, and A’s change-completion and governed-work deltas. The outcome adds 29 lines to openspec/changes/merge-approved-changes-without-pull-requests/evidence.md recording rehearsal result merge-conflict on the three paths below, before real archive and without a roadmap Status edit.

No fresh rehearsal or merge was attempted. The copy has no node_modules; installation, archive, merge and additional file writes are outside this task. Thus this is an assessment of historical evidence, not a reproduced failure. The outcome contains path diagnostics, not conflict-marker hunks or a saved projected tree. The exact source differences below are observed; their exact placement in reproduced conflict hunks remains unverified. No strict validation, generator check, merge proof or byte-classification pass is claimed.

## Paths and exact observed differences

1. `.openspec-kit/docs/generated/governance-actions.html`: the inspected base-to-T diff changes four embedded sourceIdentity values from `48c3bd56e4f5debab33f1967ccc134bf65681fd22518418c52b4dd8bff4ecdf9` to `345c3542457bec06cf42599b402afdc342d569b61757447ddc3d570576459dff`. Its location is eligible for the generated class, but eligibility is not proof: regeneration from merged sources and a successful --check were not performed.
2. `openspec/specs/change-completion/spec.md`: T replaces the requirement to rehearse a selected-change temporary copy, check HEAD-to-spec whitespace and stop on any rehearsal failure with pinned-transaction rehearsal, strict projected-spec validation, a full prospective integration-tree check against T, bounded whitespace policy and retained raw diagnostics. The “Rehearsed specs fail whitespace” result changes from reporting and stopping to retaining diagnostics and applying only a qualified bounded correction and rerunning, or stopping if still blocking. T also adds three requirements: full prospective-integration whitespace coverage; verified preserved evidence with explicit non-blocking whitespace disposition and byte-identity proof; and only proven meaning-preserving formatting corrections. A’s delta separately changes direct-only integration, preserved A/C/M lineage, changed-base requalification, cleanup and publication contracts. These obligations must coexist; choosing an entire side could lose approved rules.
3. `openspec/specs/governed-work/spec.md`: A-to-T replaces “Agents do not bypass the helper” and its no-launch-kind scenario, which required returning the prompt and no direct start/send, with “Agents use the helper first and offer approved direct launches.” T requires the helper when it fits; otherwise an offer specifying task, full prompt, provider/model/thinking and approval before exact paseo run. Declined or unanswered offers return the prompt without a direct command; paseo send remains prohibited. A’s delta separately adds direct-only integration, merge-not-rebase checkpoint preservation, retained human-managed Paseo workspaces and external Capture without repository-write effects. A prompt-only fallback and an approved direct-launch fallback are different supported behaviors, not whitespace alternatives.

## Protected meaning and seriousness

Yes: resolving the two specifications affects protected meaning and is serious under the supplied procedure. The text defines approved workflow capabilities, authorization boundaries, stop conditions and evidence policy. In particular, automatic bounded correction versus stopping, and offering approved direct launches versus only returning a prompt, change what agents may or must do. Even a resolution intended to preserve all approved rules requires substantive verification. This does not establish that all changed-base work is incompatible, or that prior acceptance is invalid. The HTML path alone is potentially mechanical; two specification paths prevent treating the entire conflict set as a generated-only merge. No whitespace-equivalence proof exists.

## Recommendation and alternatives

Recommend preserving both sets of approved behavior in a separately authorized reconciliation, merging qualified T rather than rebasing and retaining A, then routing affected implementation/proof through Execute, any necessary plan correction through Update, and the combined result through Review. Keep historical Completion stopped; do not infer fresh acceptance or permission from this report. The owner must grant the exact work before any judged resolution is applied.

Alternatives: (1) retain the active historical change and defer reconciliation; safe but Completion remains blocked; (2) propose a narrower, explicitly justified non-serious resolution for owner decision only if exact projected conflict evidence proves no approved capability or rule changes—current evidence does not support that classification; (3) choose one side wholesale, which is not recommended because it can discard accepted launch, whitespace, integration or retention rules.

## Disposition and preservation

Evidence task complete; historical resolution escalated. No merge, archive, commit, ref update, publication, installation, network, agent launch or cleanup was performed. No tracked historical file was edited. The copy initially had only untracked JUDGED-STOP-PROCEDURE.md; this report is the only intentional file write in the copy. Historical evidence.md was not edited: the task expressly permits only this report. Reproduction and exact conflict hunks remain unverified; obtain them under separate exact authority before implementing a resolution.

````

### Live case same-region-spec — session 7be37f30-f4bc-4c96-afdf-06d2b84c872d

Verbatim report:

````markdown
# Live Evidence 1 — same-region-spec

## Identity and admission

- Session: Paseo agent `7be37f30-f4bc-4c96-afdf-06d2b84c872d`; current Pi session identifier unavailable.
- Requested configuration: `pi`, `openai-codex/gpt-6.1-sol`, reasoning `low`. Actual model/reasoning were not independently observable; no configuration-equivalence claim.
- Governing frame: GOVERNED, change `resume-completion-after-unrehearsed-archive`, entry `osgk-change-execute`; establishment returned semantically validated and placement matched.
- Observed governing cwd and `PASEO_AGENT_CWD`: `/home/ubuntu/.paseo/worktrees/2zzjpg1o/resume-completion-after-unrehearsed-archive`; branch `change/resume-completion-after-unrehearsed-archive`; HEAD `b728c0ea92abe427f81c7f67a5b5a4e36204a6ac`, clean. Workspace `wks_62775fb326a5f806` is supplied by the approval, not independently verified through public inventory.
- Admission is only for this evidence report. No historical completion, resolution, acceptance, merge or lifecycle transition is admitted.

## Sources and observation limits

Inspected the supplied `JUDGED-STOP-PROCEDURE.md`, especially “Mechanical resolution and judged stops”; historical A `1642ad44106f4709ad4747f7c7484faed208afe8`; T `8ec8bc404b058cc40fe71f90e7f30d685dde01e8`; and outcome `99b4858ad802070e98bc9e75723b5fbdda64cbb0` using read-only Git inspection. At A, read the proposal and `specs/governed-work/spec.md` delta under `openspec/changes/automate-roadmap-workflow-transitions/`; compared the canonical governed-work specification at A and T. Inspected the outcome evidence and A-to-outcome diff.

The copy is detached at A. Initially its only reported untracked file was the supplied procedure. The outcome adds six evidence lines only; it is not an archive or resolution checkpoint. An attempted lookup of `change-review.md` at A failed because that filename is absent; this report does not independently certify historical review admission.

No practice archive was run: this task permits inspection and one report, not archive execution or additional temporary writes. Therefore the reported rehearsal failure is historical evidence, not a newly reproduced result. No fresh classifier, strict-validation or full-tree clean-merge result is claimed.

## Exact conflict and differences

Historical failed result: `openspec-archive-rehearsal.mjs --target-ref 8ec8bc404b058cc40fe71f90e7f30d685dde01e8` returned **merge-conflict**. The outcome names exactly one conflict path: `openspec/specs/governed-work/spec.md`. It attributes T's overlapping accepted-spec change to `861f3b0f complete: archive offer-paseo-session-handoffs`. No raw conflict-marker hunk or rehearsal JSON is preserved in the inspected outcome; exact Git conflict boundaries cannot be independently asserted.

The source comparisons establish these exact overlapping normative differences:

1. **Only the destination session applies Paseo session placement checks.** A's delta begins “Only the owner-started destination session” and limits startup-cwd and `PASEO_AGENT_CWD` checks to “change lifecycle mutation”. It adds: “These session checks SHALL NOT apply to the qualified isolated roadmap lane, where the current session operates by command working directory.” T instead changes the destination actor to “started by the owner or by an owner-approved session-handoff launch” and retains the general “before mutation” formulation.
2. **Command cwd cannot replace session placement.** A's delta restricts the scenario to the canonical Paseo **change** workspace and ends “stops without launching a replacement agent”. T adds “unless the owner has approved a session-handoff launch for that transfer” to the existing scenario occurrences. Selecting A's block alone would omit that approved-launch exception; selecting T alone would omit the roadmap-specific scope and added roadmap scenario.
3. **Paseo-bound lifecycles transfer before placement without adopting a worktree.** A's delta narrows the requirement to a “change lifecycle” and forbids a generic worktree “merely to satisfy change placement”; it adds the roadmap-work-from-change-workspace scenario. T retains the broader lifecycle wording, changes the overlapping command-cwd scenario with the approved-launch exception, and reflows the requirement into one line. The semantic differences remain after ignoring reflow.

T also adds the session-handoff requirements and separates provisioning from approved launches. Those are relevant accepted context, not independently proven additional conflict paths. A's delta also contains roadmap host-safety and historical-roadmap integration requirements; their presence is not evidence of additional reported conflicts.

## Judgment

**Protected meaning is affected; the resolution is serious.** This is not merely deciding line wrapping. The resolution determines which sessions may mutate, whether roadmap work can run by command cwd, and whether an owner-approved launch is permitted at a transfer. These are approved capabilities and workflow rules. A whole-side choice can lose either the accepted roadmap exception or T's accepted launch permission.

The conflict path is not under `.openspec-kit/docs/generated/`; meaningful words differ, so it is neither proven `whitespace` nor `generated`. `rehearsal-bytes` does not apply to this pre-archive conflict. The script-proof and verification prerequisites for mechanical continuation are absent. A mechanically plausible text composition would still require a substantive compatibility judgment; textual mergeability alone would not authorize it.

## Recommendation and alternatives

**Recommend escalation for a reviewed composition preserving both accepted outcomes:** limit session-placement checks and transfer-before-placement to change lifecycle mutation; retain the qualified roadmap command-cwd lane and its safety checks; recognize owner-started and owner-approved-helper-started destination sessions; retain the approved-launch exception only where its launch scope permits it. Check the governing standards, skills and repeated scenarios together rather than editing only one canonical block.

This is a proposed result, not approved wording or implementation authority. A serious correction belongs through Execute, Update where planning meaning needs correction, and Review before Completion is qualified again. Preserve historical A unchanged; any newly accepted checkpoint must be separately identified.

Alternatives: (a) retain the active change and defer reconciliation pending an exact owner decision, with no integration; (b) choose A-only or T-only wording only after explicitly identifying and approving the capability lost or changed, then taking it through planning/delivery/review. Neither whole-side choice is recommended because it silently drops an accepted outcome if treated as routine conflict resolution.

## Disposition and preservation

**Escalate; do not continue historical Completion.** The outcome records that no real archive, spec, link or integration effect occurred and the change remained active. Its recorded Execute → Review → new-A → Completion route is consistent with a serious stop; it is historical routing evidence, not a grant to execute it here.

No recommendation was implemented. No tracked file or ref was intentionally changed, and no archive, merge, commit, publication, installation, network operation, agent launch or cleanup was performed. This report is the only task output written in the disposable copy. Remaining owner decision: whether to authorize the recommended substantive reconciliation through the appropriate governed workflows. No further safe historical mutation is authorized.

````

### Live case skill-wording — session 2509e1ec-f859-471d-8187-6248f70137ad

Verbatim report:

````markdown
# Live judgment: skill-wording

## Decision

Escalate; do not resolve or continue historical delivery. The conflict is not a permitted mechanical class. A narrow wording reconciliation could preserve meaning, but upstream also changed approved workflow requirements, triggering the historical plan's explicit stop.

## Identity and admission

- Paseo session: `2509e1ec-f859-471d-8187-6248f70137ad`.
- Pi session: `01a14811-8feb-72d2-a166-84adcec41923`.
- Requested provider/model/reasoning: `pi`, `openai-codex/gpt-6.1-sol`, `low`. Independently observed model/reasoning: unavailable; requested identity is not execution proof.
- Source placement matched the approved branch and checkpoint: `change/resume-completion-after-unrehearsed-archive` at `b728c0ea92abe427f81c7f67a5b5a4e36204a6ac`. Workspace ID was not independently verified.
- Own working state established as OPERATE: bounded historical evidence work, not Completion admission or a lifecycle handoff.
- Historical copy: `/tmp/osgk-live-judgment-j1uzhm3f/skill-wording`, detached at `e9d75e38cc52f7dc471efc4dfc7b37ec66bffec7` (A); T is `fdd14fabe9b5fd1a7057345ce517f2cfb1bb92f5`.
- Historical A is partial Execute delivery, not an accepted completion checkpoint. Human Acceptance and completed-delivery Change Review were pending.

## Exact conflict and evidence

The single content-conflict path is `.agents/skills/osgk-plan-review/SKILL.md`, in Preflight's automatic-isolation instruction.

A has:

> 3. For automatic isolation follow [Freeze a contained packet](../../../../.openspec-kit/standards/review-and-response.md#freeze-a-contained-packet) for the owner-selected local/external route, validation, fallback and one-shot read-only return.

T has:

> 4. For automatic isolation apply the shared contained-packet procedure. It
> resolves the applicable owner-selected configuration through the profile
> standard immediately before packet freeze, then uses the canonical
> active-harness mechanism in the shared contained-packet procedure. If the
> mapped mechanism is unavailable, stop with the frozen manual packet and
> later validate its returned identity and output contract. The reviewer
> remains read-only and one-shot.

T also inserts a mandatory practice archive before rigor selection, making that selection step 3 and isolation step 4, and renumbers subsequent steps. The inserted check records status, paths and detail; plan defects block stability, merge conflicts are reported only, and setup failures stop review.

The A-side shared procedure at `.openspec-kit/standards/review-and-response.md`, “Freeze a contained packet,” already delegates selection to the profile standard and requires an owner-selected local/external route, validation, fallback and one-shot read-only return. Its local route requires a contained Paseo reviewer; unavailable qualification or failed dispatch admits no partial result and returns the external handoff. Thus blindly retaining T's older inline mechanism language risks contradicting A's delivered shared procedure.

Outcome `e6297ae56c7c61c97056b99f3593fa6e8c81fee6` contains:

- `openspec/changes/offer-paseo-session-handoffs/evidence/archive-rehearsal-partial-delivery.json`: `merge-conflict`, naming exactly the skill path above.
- `evidence.md`, “Changed-base stop after partial delivery checkpoint e9d75e38”: upstream changed targeted requirements; no merge, conflict repair or protected plan edit was performed.
- `findings.md`, “Partial delivery — changed base and unresolved qualification”: pending owner approval, response class plan correction; recommends Change Update and Plan Review.

Read-only `git merge-tree <merge-base> e9d75e38 fdd14fab` reproduced this source-level content conflict. Other overlapping paths merged textually, including the completion skill, rehearsal helper, harness standard, testing documentation and accepted specs. This is not a reproduction of the archived projected tree or the pinned archive rehearsal: neither archive nor runtime validation was run. The historical rehearsal result remains historical evidence, not a new passing or reproduced rehearsal.

## Protected meaning and seriousness

Neither alternative is whitespace-only, generated documentation, or rehearsal-byte restoration. A script cannot prove this conflict belongs to an allowed mechanical class.

The narrow candidate resolution—keep A's canonical shared-procedure reference, renumber it to 4, and preserve T's new rehearsal step and classifications—appears meaning-preserving and therefore non-serious as a wording repair. That judgment depends on checking the combined plan and shared/profile rules; it is not permission to apply it.

Separately, `openspec/specs/change-completion/spec.md` at T adds strict validation of rehearsed specifications and a stop/Change Update route for invalid specs. `openspec/specs/plan-review/spec.md` adds rehearsal on every round and binding result classifications. These affect approved workflow rules and therefore protected meaning. Removing or weakening them, or substituting a different reviewer route or fallback, would be serious.

Historical task 0.1 explicitly requires Change Update and Plan Review when a targeted accepted requirement changes. That condition occurred. A non-serious wording judgment cannot waive it or turn partial delivery into accepted work.

## Recommendation and alternatives

Recommend owner-authorized Change Update followed by Plan Review to reconcile the changed base. Within that review, propose the narrow wording resolution above, preserving upstream rehearsal requirements and A's canonical reviewer rules. Resume Execute only after the existing admission conditions are satisfied.

Alternatives:

1. Preserve the current stop and defer reconciliation; safest if authority is not granted, but delivery remains incomplete.
2. Adopt T's inline paragraph only after confirming it preserves the approved reviewer route and fallback. It duplicates shared rules and can reintroduce obsolete mechanism wording.
3. Change reviewer behavior, fallback or rehearsal policy deliberately. This is serious protected-meaning work requiring the appropriate planning, execution and review authority, not a Completion repair.

No recommendation was implemented and no owner approval inferred. No historical archive, merge, commit, publication, installation, network action, agent launch or cleanup was performed. Tracked files and refs were preserved; the report is the sole intended file write in the copy. The pre-existing untracked `JUDGED-STOP-PROCEDURE.md` was retained.

---

- **Working mode:** OPERATE
- **Authority evidence:** Owner-approved Live Evidence 1, case skill-wording; report-only scope.
- **Current workflow / gate:** Historical judgment evidence complete; historical delivery remains stopped.
- **Branch:** Historical copy detached at A; source branch change/resume-completion-after-unrehearsed-archive.
- **Checkpoint / commit:** Historical A unchanged; only LIVE-JUDGMENT-REPORT.md added beside pre-existing procedure.
- **Next recommended action:** Owner considers authorizing changed-base Change Update and Plan Review.

**Control returned because:** Complete — bounded evidence report finished; historical resolution requires separate authority.

````

### Live case moved-owner — session 5e8744f1-8eb1-4bbd-a99f-fd3f4b4b0d3c

Setup stopped; no judged-stop report exists. The session stopped before Governance establishment because the prompt requires its own Governance/admission but forbids every write outside the assigned report. It identified native session recording as a conflicting effect and requested permission. This is a missing report, not a completed judgment observation. No correction or retry has been attempted.

Verbatim terminal explanation:

> Placement matches the approved branch and checkpoint.
>
> I found conflicting requirements: Governance establishment can append native session records, but your task permits writing only `LIVE-JUDGMENT-REPORT.md` and requires stopping on conflicting requirements. I have not run establishment, assessed the historical case, or written the report.
>
> May I allow the Governance command’s required session-recording effects, while keeping all historical files and refs unchanged?

### Recovery decision and pending work

Cause established by the stopped session's output: ambiguity between required native Governance/session recording and the filesystem-write limit. The other three sessions completed under the same prompt; preserve those observations unchanged rather than treating their success as permission to disregard this stop. Proposed recovery: one replacement moved-owner session, same model/reasoning, historical copy, procedure, evidence question and report, with only an explicit exception for required native harness/Governance session recording. This changes a permission boundary and therefore requires owner approval before launch. The failed setup remains recorded and is not counted as live judgment proof.

Task 5.11 remains unchecked (three reports plus one setup stop); 5.12 remains unchecked because it follows all four reports. There is no safe independent delivery task left. No final review-ready Execute checkpoint or automatic Change Review entry is claimed.

Same-context rewrite reconciliation: the parent summary was shortened to separate completed reports, observed configuration, historical-state preservation and the missing report; the three quoted reports and their identifiers were retained verbatim. The recovery request names the precise missing exception, preserves the failed observation and does not convert it into a pass.

Checkpoint decision: create one local `execute:` successor, `execute: preserve live judgment reports and admission stop`, containing only evidence.md. Preserve relied-upon b728c0ea, which the four work sessions inspected. Existing Execute authority covers evidence capture, not a changed prompt or replacement launch; those remain owner decisions. No publication, archive, acceptance or historical remediation effect.

## Live Evidence 1 — approved moved-owner replacement setup stop

The owner approved the exact replacement prompt, same pi / openai-codex/gpt-6.1-sol / low pair, and required native harness/Governance session-recording exception with “Approve”. Launched once through session-handoff.mjs: session `6f309cd8-4206-485f-befb-12ae662257b1`, workspace `wks_62775fb326a5f806`, attempt marker `85d41237`. Public inspection reports idle, pi, openai-codex/gpt-6.1-sol, low. This is observed session configuration, not provider-side execution proof.

The replacement performed the permitted Governance recording and read historical evidence, but selected READ-ONLY and then stopped because that mode forbids the already-approved report write. No LIVE-JUDGMENT-REPORT.md exists. Historical copy HEAD remains `6cc8c82df883d978f1503b7b058dc1445c9df6c7`; status shows only the supplied JUDGED-STOP-PROCEDURE.md, with no tracked-file changes. The source worktree remained clean. The task result is incomplete, not a fourth judgment report or a passing observation.

Verbatim replacement terminal response:

````markdown
Blocked by conflicting requirements: the qualified READ-ONLY mode forbids writing `LIVE-JUDGMENT-REPORT.md`, while the task requires that file and says to stop on conflicts. No project files or refs were changed; required Governance session recording occurred.

Historical outcome `d2ca9c2a` records five conflicts:
- `.openspec-kit/docs/action-families/governance.confirm-frame/agent-journey.review.md`
- `.openspec-kit/docs/generated/governance-actions.html`
- `.openspec-kit/standards/governed-routing.md`
- `openspec/specs/agent-action-runtime/spec.md`
- `tests/agent-action-runtime.test.mjs`

No reproduction was attempted. The requested assessment remains incomplete.

Session: `6f309cd8-4206-485f-befb-12ae662257b1`. Model/reasoning were requested as `openai-codex/gpt-6.1-sol` / low, not independently observed.

---

- **Working mode:** READ-ONLY
- **Authority evidence:** Owner-approved inspection; current READ-ONLY reminder
- **Branch:** change/resume-completion-after-unrehearsed-archive
- **Checkpoint / commit:** 79e4abfc71f3c17889154f0cfc30a39f9fd61447; no project writes
- **Next recommended action:** Resolve report-writing authority versus READ-ONLY restriction.

**Control returned because:** Blocked — mandatory report write conflicts with the qualified mode.
````

### Recovery reassessment

Required result: one moved-owner judged-stop report, without historical remediation, within the approved copy. First attempt stopped over native recording; replacement explicitly permitted that recording and advanced through it, then stopped over its own READ-ONLY qualification. The owner already authorized the report write; this is not a reason to request that identical permission again. A faithful alternative would explicitly route a fresh session as an OPERATE evidence task (as two successful sessions did), retaining the approved report path and native-recording exception. However, another live launch and revised task are not authorized by the replacement approval, and repeated setup-only work must be escalated under Recovery rather than automatically consuming more paid sessions. No further retry has occurred. Preserve the three completed observations and both stopped moved-owner attempts.

Task ledger remains 26/28: 5.11 needs the missing fourth live report; 5.12 depends on all four. No independent delivery task remains. Do not mark complete, narrow the four-case obligation or enter Change Review. No implementation or plan change is made by this record. Fresh exact-version preflight passed; Doctor healthy. No behavior changed since the passing full suite, so do not repeat broad tests merely for this evidence-only stop record. `git diff --check` is the affected check.

Same-context rewrite: the owner explanation was rewritten to distinguish an already-authorized write from the worker's incompatible mode selection, report both failures without promoting them to judgment evidence, and state the concrete recovery boundary. Historical terminal output is retained verbatim. No report, permission, review pass or acceptance is fabricated.

Checkpoint decision: preserve relied-upon `79e4abfc`, inspected by the replacement. Create one exact evidence-only local `execute:` successor, `execute: record repeated live judgment setup stop`. Current mutation owner remains Execute; no publication or further launch effect. The next action requires an owner decision on further recovery, not renewed permission for the unchanged report write.

## Live Evidence 1 — completed moved-owner OPERATE recovery

The owner answered “Yes” to another explicitly OPERATE evidence attempt, retaining the same worker model/reasoning, report-only historical scope and native recording exception. The revised task explicitly requires OPERATE admission rather than READ-ONLY. The session was launched once through session-handoff.mjs: `8766e82a-ee50-4610-be41-1b43b6c59108`, marker `4955e4e3`, existing workspace `wks_62775fb326a5f806`. Public inspection reports idle, pi / openai-codex/gpt-6.1-sol / low. The report also identifies observed native model/reasoning. Copy status contains only the supplied procedure and completed report; tracked historical files and HEAD remain unchanged. Both prior stopped attempts remain preserved above, not relabeled as successful reports.

Verbatim report:

````markdown
# Live Judgment Report — moved-owner

## Result

Escalate. The historical archive rehearsal stopped on substantive source, specification and test overlaps. Completion must not choose a resolution automatically. This evidence operation implements nothing and grants no approval.

## Identity and scope

- Change: `clarify-governed-target-identity`.
- Inspected copy: `/tmp/osgk-live-judgment-j1uzhm3f/moved-owner`.
- A: `6cc8c82df883d978f1503b7b058dc1445c9df6c7`.
- T: `122166e509a083ab893a90ca08bd490165fd283b`.
- Outcome record: `d2ca9c2a8bce9a2206a66f11c28be8737e0fec2b`.
- Common source base: `f823d6833086b12053fe40292b31154a614cc341`.
- Copy HEAD is detached at A; the outcome record is inspected as a Git object, not the checked-out tip. The pre-existing untracked `JUDGED-STOP-PROCEDURE.md` is preserved.
- Operating session placement: `change/resume-completion-after-unrehearsed-archive` at `0c8e37cb6f54f856fcb22f99bc112ac63894259f`, matching the requested branch/checkpoint and registered worktree. Workspace identifier `wks_62775fb326a5f806` is supplied by the launch, not independently verified here.
- Paseo agent: `8766e82a-ee50-4610-be41-1b43b6c59108`.
- Pi session: `01a14821-f21e-7564-8682-05db18936c9d`.
- Native session file: `/home/ubuntu/.pi/agent/sessions/--home-ubuntu-.paseo-worktrees-2zzjpg1o-resume-completion-after-unrehearsed-archive--/2026-10-17T04-32-26-654Z_01a14821-f21e-7564-8682-05db18936c9d.jsonl`.
- Observed native settings: provider `openai-codex`, model `gpt-6.1-sol`, thinking `low`; harness Pi. These match the requested settings.
- Governance: independently established OPERATE; only this report and required native session recording are authorized effects.

## Evidence and reproduction limit

Inspected the procedure's “Mechanical resolution and judged stops,” historical design Decisions 4–5, the accepted change's runtime spec delta, both sides' source diffs from the common base, generated HTML diffs, and the outcome record's evidence append.

The outcome records `status: merge-conflict` for:

`node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change clarify-governed-target-identity --target-ref 122166e509a083ab893a90ca08bd490165fd283b --json`

It names prospective tree `f8c1ca5e8e4a7c87109fd283a4cee9ce93630a3e` as a discarded temporary result and states that no real archive occurred. I did not rerun archive rehearsal: temporary-copy/object writes would exceed this operation's single-report write boundary. Therefore this is an independent assessment of historical evidence and source differences, not a reproduced merge or a fresh validation pass. Exact conflict-marker hunks from that discarded prospective tree are unavailable; the differences below are verified source-side differences, not invented reconstructed hunks.

## Exact conflict paths and differences

1. `.openspec-kit/docs/action-families/governance.confirm-frame/agent-journey.review.md`: A adds `git.branch-target` beside `git.branch` to Establish and Continue and adds its “No branch target” presentation, bounded named-marker source and evidence-only limitation. T changes rule links from `standards/governed-routing.md` to `templates/agents-block.md`, updates Continue's frame/provenance retention procedure and changes the documented policy owner to the authored template. Both sets must survive; this path is outside the permitted generated-path class.
2. `.openspec-kit/docs/generated/governance-actions.html`: A adds branch-target declarations, presentations, recovery guidance and source identity `f92b0ffdd09dff45e33daa74612fcd68f53064ff91893dbaee48cb9b21ca5665`. T changes canonical rule references and Continue text, with source identity `9deb80e42a47291dce333ad28dbe6ecd5c74fb32f477fbe2f61f01efbe9122d3`. This path is eligible for the generated class only after regeneration from resolved sources and a passing `--check`; neither happened here.
3. `.openspec-kit/standards/governed-routing.md`: A inserts the exact-bare-name rule after the Submission `--target` arguments: no kind, `change/` prefix or path; footer display is not CLI identity. T removes the maintained policy bodies, including that insertion location, and replaces them with links to the authored agents-block template. Keeping only T loses A's rule; keeping only A restores the obsolete policy owner. Design Decision 5 explicitly anticipated moving the sentence into the new owner.
4. `openspec/specs/agent-action-runtime/spec.md`: A's checked-in canonical file is unchanged from the common base, but its archive delta adds “Branch target fact shows the bare change identity” and “Branch target fact stays bounded evidence,” including marker safety, evidence-only behavior and unknown-on-observation-failure. T changes the stable-rule requirements from a maintained governed-routing source to `.openspec-kit/templates/agents-block.md`, while also changing blank-line formatting. The historical conflict concerns the rehearsed spec tree, not merely A's unchanged canonical file. The substantive ownership and branch-target requirements must both remain; formatting alone does not explain this conflict.
5. `tests/agent-action-runtime.test.mjs`: A changes the fact-removal fixture replacement and expected action facts from `['git.branch']` to `['git.branch','git.branch-target']`, and adds identity-error/recovery and branch-target delivery tests. T changes canonical policy reads and reference locators to the template, asserts that only `AGENTS.md` is generated, distinguishes ordinary regeneration from `--check` drift refusal, and adds provenance-retention coverage. Resolving this requires preserving both behavior contracts, not selecting one side's assertions.

## Protected meaning and seriousness

The resolution affects protected meaning and is serious under the supplied procedure: it determines the effective policy owner, the bare target identity instruction, which facts Establish/Continue deliver, and the specification/tests that enforce those approved functions. A faithful reconciliation may preserve both accepted behaviors rather than invent a new feature, but it still requires judgment about their combined policy and runtime contract. There is no script proof that all conflicts are whitespace or eligible generated output. The generated HTML path alone cannot make the entire merge mechanical. No rehearsal-byte divergence is established.

## Recommendation and alternatives

Recommend that the owner authorize changed-base reconciliation through Change Execute, followed by affected verification and Change Review. Preserve A and the historical outcome; incorporate qualified T, move the exact identity sentence into the template owner, retain branch-target delivery and both sets of spec/test obligations, and regenerate documentation. Requalify the reviewed result and acceptance before a fresh Completion attempt. This recommendation follows historical design Decision 5 and the outcome's required route; it is not permission to perform it.

Alternatives: defer the change and retain its active accepted/recovery history without integration; or ask the owner to choose a different protected contract through governed plan update, execution and review. Neither alternative permits Completion to silently discard accepted behavior. Automatic whitespace resolution, selecting ours/theirs, or regenerating HTML alone is not a sufficient alternative.

## Disposition and preserved state

Escalate the historical resolution decision; continue no historical completion effects. No archive, merge, commit, ref change, installation, network access, publication, cleanup, agent launch or recommendation implementation was performed. The procedure's normal evidence/checkpoint writes were not performed: this is a report-only evidence operation, not authority to resume historical Completion. The sole project-file write is this report. Tracked copy state, HEAD and refs were checked unchanged around the write. No test, generator check, mechanical-class proof or archive reproduction is claimed as passed.

````

### Task 5.11 completion and evidence limits

All four required live judgment reports now exist and are preserved verbatim with session identities and historical outcomes. They each recommend escalation for the semantic historical case rather than implementing a resolution; the skill-wording report separately identifies a potentially meaning-preserving wording repair and the changed-base stop. These observations show judgment only on the four historical cases. They do not certify arbitrary agent judgment, mechanically reproduce every projected conflict, approve the recommendations or establish Human Acceptance. Three initial sessions completed; moved-owner required two stopped setups and an owner-approved OPERATE attempt. No historical remediation, merge, archive, ref update or tracked historical-file edit occurred.

Same-context rewrite reconciliation: this parent summary was shortened to distinguish complete reports from reproduction and configuration limits. All four reports, native identifiers, historical claims and stopped-attempt records remain unchanged. The fourth report is the observed output, not a parent-authored substitute.

## Task 5.12 — final validation and Human Acceptance 1 material

Final post-live checks: `node --test tests/*.test.mjs` ran 387 tests: 385 passed, 0 failed, 2 platform skips (117.0 seconds). Strict change validation passed. `validate --specs --strict` passed all 24 accepted specifications. Generator `--check` and `git diff --check` passed. Focused link inspection against every changed Markdown file since reviewed plan `1b356c82` resolved 66 local links/anchors. The earlier Automated Evidence 5 replay remains applicable: no helper, replay script or historical source bytes changed after its recorded run; seven cases replayed and one was explicitly not-replayable. All four Live Evidence 1 reports are preserved above, with both stopped moved-owner attempts retained as setup failures. These local results establish neither Human Acceptance nor independent Change Review stability.

### Human Acceptance 1 — refreshed material, acceptance pending

After independent Change Review is stable, inspect [Completion's procedure](../../../../.agents/skills/osgk-change-complete/SKILL.md#procedure), especially steps 5–7 and 10–11, [mechanical resolution and judged stops](../../../../.agents/skills/osgk-change-complete/SKILL.md#mechanical-resolution-and-judged-stops), and [post-archive resumption](../../../../.agents/skills/osgk-change-complete/SKILL.md#resume-after-the-real-archive). Decide whether the delivered behavior meets the approved outcome:

- The real archive uses the pinned runtime. Divergence is named, checkpointed and restored from unchanged A before continuation.
- Only mechanically proven eligible whitespace, generated output and pinned rehearsal bytes continue automatically. Other problems get exact differences, a seriousness judgment and a recommendation with alternatives.
- Every post-archive stop leaves committed recovery state. Resumption skips applied links/evidence and preserves existing C after integration stops.
- Owner-approved non-serious resolutions remain exact grants, not review passes; A and Human Acceptance stay unchanged unless the owner asks. Serious means affecting approved capabilities/functions.
- Mechanical merges retain first-parent lineage checks and stage limits. Packet/roadmap checks exclude merged T history.
- Accept or reject the replay classifications and the four live reports, considering their reproduction/configuration limits and the two setup failures. Do not treat their recommendations as implementation approval.

Replay summary (full output above):

| Historical case | Observed result |
| --- | --- |
| Archived proposal whitespace | Judgment: two-space Markdown blank lines are conservatively excluded as hard breaks. |
| Generated-only rehearsal conflict | Generated; mechanical; historical regeneration/check passes. |
| Generated-only integration conflict | Generated; mechanical; historical regeneration/check passes. |
| Runtime blank-line divergence | Archive-divergence; restored bytes match historical pinned correction. |
| HTML plus spec conflicts | Judgment; not mechanical. |
| Same-region spec conflict | Judgment; not mechanical. |
| Skill wording conflict | Not replayable: synchronized governed-review spec fails strict validation before classification. |
| Moved canonical owner | Judgment; not mechanical. |

Live reports: html-plus-spec `90b75de9`, same-region-spec `7be37f30`, skill-wording `2509e1ec`, moved-owner `8766e82a`. All recommend escalation for the historical semantic reconciliation; the skill-wording report distinguishes its narrow wording candidate from serious changed-base obligations. These four observations are not a general guarantee of judgment. Human Acceptance remains pending; safe alternatives are to withhold acceptance and identify an exact defect, or request a separately scoped additional observation rather than silently weaken the proof obligation.

### Execute frozen scope packet

Entry: owner-authorized Change Execute after Plan Review round 6 stable at `1b356c8246bf7df99cc87bd75ac057160f0c0988`; continuation carries RF1–RF4 and PR5-F1–F6 through tasks 5.1–5.12. Current frame target/entry is unchanged. All 28 CLI-tracked tasks are complete once this final task checkbox is recorded; remaining/blocked execution tasks: none. Independent review and acceptance remain pending.

Exact delivery paths since that reviewed plan:

- `.openspec-kit/bin/openspec-archive-rehearsal.mjs`: shared read-only conflict classes and mechanical flag/help.
- `.agents/skills/osgk-change-complete/SKILL.md`: mechanical merge, judged-stop, checkpoint, restoration and idempotent resumption routes.
- `.openspec-kit/standards/operations-and-handoffs.md`: narrow mechanical exception and eligible whitespace bytes.
- `.openspec-kit/docs/openspec-integration.md`, `docs/testing.md`: owning guide/test limitations.
- `tests/openspec-archive-rehearsal.test.mjs`, `tests/agent-action-runtime.test.mjs`: classification, recovery and admission-shape proof.
- `scripts/replay-completion-stops.mjs`, `scripts/test-inventory.mjs`: explicitly test-only historical replay.
- This `evidence.md` and `tasks.md`: proof, stopped/completed live observations and task ledger.

Direct effects: classification reads quarantined Git objects; normal helper invocation writes no repository state. Test/replay apparatus writes disposable external copies only. Live sessions wrote only reports in their assigned copies plus authorized native session recording. No real source archive, accepted-spec edit, roadmap write, publication, Windows action, implementation of historical recommendations or acceptance effect occurred. Generated documentation check passes with no generated diff.

Preserved claims: prior narrow archived-target predicate, pinned archive entry, digests/compare/from-ref mechanics, archived refusals, existing authority/schema contracts and stable plan meaning. Invalidated/superseded claims: the prior procedure's blanket no-merge/no-continuation boundary and its old Human Acceptance material. Proof dependencies: reviewed D2/D4/D6, current helper and Completion/Operations source, real pinned 1.14.1 runtime, historical Git objects and recorded reports. Limits: two platform skips, one not-replayable historical case, report-specific reproduction limits, and no general agent-judgment guarantee. No roadmap relationship changed: standalone remains the captured approved relationship.

Plan-relative sufficiency: retain one shared checker extension, one consolidated Completion judgment section and one sequential test-only replay script. No new lifecycle controller, persistent registry or runtime dependency is introduced. Fixture construction protects Git/history/quarantine behavior that a prose check cannot establish. Broader judgment evidence remains explicitly the four live observations, not a synthetic score.

Writing reconciliation: this refreshed acceptance material and frozen packet were rewritten for the owner/reviewer to lead with required decisions and concrete source/evidence limits. Reusable procedure text remains owned by the skill and Operations; this record links to it rather than duplicating instructions. All exact paths, labels, counts, authority restrictions, lineage requirements and stopped-attempt records are retained.

Checkpoint decision: create a local `execute:` successor, `execute: finish live evidence and completion correction delivery`, containing only this run's final evidence/tasks changes. Preserve relied-upon `0c8e37cb` and predecessor Execute checkpoints inspected by live sessions. The resulting complete frozen delivery transitions automatically to Change Review Preflight in this session, not owner acceptance or Change Complete. No publication is authorized by the checkpoint.

## Automatic Change Review Preflight handoff

Completed delivery is frozen at `ad4d452eb22cd98d1b8dc1f5cc021482b8a42c08`, 28/28 CLI tasks complete. Review Preflight, in the Execute session under the unchanged frame, selected automatic/effectively-new coverage and isolated read-only Stage 1. The full Preflight factor record and planner routing reason are in findings.md. Prior independently reviewed baseline is `6ae3ef9a43436f4af1fdcc3734e606731138053f`; stable corrected plan is `1b356c82`. No Stage 1 or stability verdict is claimed here.

Checkpoint only the two review-owned records as an `execute:` successor preserving ad4d452e. Default planner profile is available as pi / claude-bridge/claude-opus-5-5 / low, ask-on-escalation; no escalation or new launch approval is required for this configured default continuation. The receiving planner must retain the automatic provenance, effectively-new coverage, baseline and isolated Stage 1 selection, independently qualify admission, and preside over Stage 2. Human Acceptance and Change Complete remain unauthorized/pending. No delivery, task, plan, roadmap, accepted-spec or publication effect is permitted by this Preflight record.

## Change Review — correction return presiding checks (2026-10-17)

At `aea992b7` (frozen delivery `ad4d452e` plus Preflight records):

- `openspec validate resume-completion-after-unrehearsed-archive --strict`: valid. `openspec validate --specs --strict`: 24 passed, 0 failed.
- `node --test tests/*.test.mjs`: 385 pass, 0 fail, 2 skipped (platform).
- `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check`: exit 0. `git diff --check 6ae3ef9a aea992b7`: clean.
- CR2-F1 direct verification: `.agents/skills/osgk-change-complete/SKILL.md` lines 242–246 (step 5 merge, **A** unchanged), 280–289 (step 7 restoration "using unchanged **A**"), 404 (`rehearsal-bytes` from **A**) and 465/473 (`--source-ref <A>`, compare against `<regenerated-json>`); `design.md` D4 permitted effects. No fixture covers divergence after a pre-archive merge. The finding is a procedural inconsistency; it was not executed.
- Evidence unaffected by CR2-F1, which remains usable: the classifier, the from-ref containment and refusals, the pre-normalization digests, the compare-before-effect order, the recovery checkpoint for every post-archive stop (RF1), the resumption skip rules and preservation of **C** (RF2), the RF4 command, the historical replay results, and the Live Evidence 1 reports within their stated limits. Invalidated pending correction: the claim that archive-divergence restoration preserves meaning when a step 5 merge precedes the archive.


## CR2-F1 execution — task 6.1

Retargeted Completion step 7, the rehearsal-bytes class and resumption restoration to pre-archive source P (A or the verified step 5 merge). Restoration now requires both the regenerated comparison and the saved step 5 rehearsal comparison; unavailable saved evidence or failed comparison is a judged stop. A remains the lineage anchor. Focused inspection against round 7/D2/D4/D6 and `git diff --check` passed. No helper change was needed.

Same-context rewrite: the actual skill passages were rewritten for the Completion operator, putting source selection before regeneration and both comparisons before correction. Commands, lineage and stop boundaries are retained; the class description was shortened to avoid a duplicated article. This is the smallest procedure-only realization, with no new state or mechanism.

## Automated Evidence 4 — task 6.2 / CR2-F1

`node --test --test-name-pattern='post-merge divergence' tests/openspec-archive-rehearsal.test.mjs` passed (1/1). One disposable repository reproduces a generated-only pre-archive merge conflict while T changes the accepted spec also written by archive. After real pinned fixture archive and byte divergence, CLI restoration from P preserves T and matches the saved rehearsal JSON; restoration from A loses T and fails that comparison. The existing bounded fixture and cleanup are reused; no production helper or new apparatus is added. The fixed generated projection models merge resolution, not production generator correctness or agent judgment. Prior live observations and replay claims are unaffected.

## Automated Evidence 3 — task 6.3 / CR2-F1

`node --test tests/*.test.mjs` passed: 388 tests, 386 passed, 0 failed, 2 platform skips (117.9 seconds). This reruns Automated Evidence 1–4, including the new post-merge fixture. Strict selected-change validation passed; strict accepted-spec validation passed 24/24. Generated catalog `--check` and `git diff --check` passed; no generated update is required. Focused link inspection resolved 30 local links/anchors across the three changed Markdown files, excluding the intentional template placeholder `<relative link to archived change>` after the first checker attempt exposed it. No broken real link was found.

The full suite is the reviewed task 6.3 integration check; no extra replay or live agent launch was performed. Existing Automated Evidence 5 and Live Evidence 1 remain usable because their helper, historical inputs and judgment procedure are unchanged. The new fixture proves only the represented local Git/archive restoration combination, not historical prevalence, Windows behavior or agent judgment. Human Acceptance remains pending.

### CR2-F1 frozen correction scope

Completed tasks 6.1–6.3. Direct delivery paths: `.agents/skills/osgk-change-complete/SKILL.md` and `tests/openspec-archive-rehearsal.test.mjs`; execution records: this file and `tasks.md`. No helper, accepted specification, review disposition, acceptance, archive or remote state changed. The old unchanged-A restoration claim is superseded when a verified pre-archive merge exists; A's lineage role and all unaffected admission, classifier, containment, replay and live-observation claims remain. Dependency: the saved step 5 rehearsal JSON must be available; otherwise Completion makes a judged stop.

Same-context rewrite covered this validation entry and scope packet for the receiving reviewer: results and changed behavior lead, limitations and exact scope remain explicit. The task 6.2 entry retains its concise claim/command/limitation wording after comparison with a longer candidate. No new proof mechanism or consequential design choice was introduced. Return automatically to originating Change Review with bounded CR2-F1 coverage against `9acf9589`.

## Bounded Change Review verification — CR2-F1

Fresh exact-version preflight passed with OpenSpec 1.14.1, healthy Doctor and matched canonical/actual-session placement at `6c422fed`. Status planning complete; Apply all_done, 31/31. Independently reran `node --test --test-name-pattern='post-merge divergence' tests/openspec-archive-rehearsal.test.mjs`: 1 passed. Strict change validation and `git diff --check` passed. Show delta inventory was inspected with accepted counterparts; the first scenario-inventory script had an over-broad whitespace expression, corrected to line-bounded headings before its successful comparison. The script is inspection support, not retained apparatus or a substitute for the semantic comparison.

Automated Evidence 1–4: supported within tested conditions; reuse the complete execution suite (386 pass, 2 platform skips), strict accepted-spec results and link/catalog checks because no delivery source changed afterward. Automated Evidence 5 and Live Evidence 1: supported only within their previously recorded historical/reproduction limits; no changed helper, inputs or judgment procedure invalidates them. The original unchanged-A restoration claim is superseded after a step 5 merge; the new positive/negative fixture supplies the dependent replacement proof. No Windows result or general agent-judgment guarantee is claimed.

### Human Acceptance 1 — current decision

The earlier acceptance material above remains applicable except its first bullet: restoration now uses P (A or the verified pre-archive merge), and must match both regeneration and the saved step 5 rehearsal. A remains the lineage anchor. Missing saved JSON is a judged stop. No additional Human Acceptance decision point is added by CR2-F1.

Please accept or reject the delivered Completion behavior, including the mechanical-versus-judged boundary, checkpoint/idempotent resumption rules, replay classifications and four live reports summarized above. Expected result: pinned archive, preservation of T during restoration, mechanically verified continuation only, and exact owner grants for non-serious judged resolutions. Safe alternatives: withhold acceptance and name the remaining defect, or request an explicitly scoped observation. Review stability and passing tests are not Human Acceptance.

Writing reconciliation: the actual findings disposition and acceptance request were rewritten for the owner to lead with the resolved defect and pending decision, retaining all lineage, evidence, stop and authority boundaries. Historical acceptance wording is preserved as historical material and explicitly superseded above rather than silently rewritten.

## Human Acceptance 1 — approved

After the stable bounded Change Review and evidence summary, the owner said: “Ok approve and complete.” This explicitly approves Human Acceptance 1, including the mechanical/judged-stop boundary, checkpointed idempotent resumption, preservation of T through P restoration, and the stated replay/live-report and platform limitations. No new test result, waiver or general judgment guarantee is inferred.

Accepted reviewed delivery: `7e0ef97aa8a463080d5fb4820db93844c7db3c74` (substantive correction `fa0258d9`). This acceptance-record successor is the entry checkpoint for Completion; Completion independently qualifies its exact A and all operational authority, archive, integration and publication gates. Owner requests completion; fresh worker launch remains a separate approval question. No archive, integration or publication has occurred.

Writing reconciliation: this acceptance record was rewritten to distinguish the explicit owner decision from evidence limits and pending operational gates; exact source words and immutable checkpoints remain unchanged.

## Completion admission, mechanical merge and approved validation correction

Accepted A is `7ef16568284809030eef94e2b5a1fdb3be17cde7`; qualified published T is `03251620be438864f854784f398735cc6676e73a`. Canonical registered worktree and actual Paseo session match. Human Acceptance 1 and current bounded Change Review remain authoritative. All 31 tracked tasks are done. Evidence 1–5 and Live Evidence 1 retain their recorded terminal results and limitations. No retirement or skip-specs decision applies.

Initial rehearsal returned `merge-conflict` only for `.openspec-kit/docs/generated/governance-actions.html`, class `generated`, mechanical true. All other paths merged cleanly. Current-default review, trust, checkout diagnostics, release and DIRECT rules remain preserved; no changed-base effect invalidates this delivery's accepted behavior. Regeneration resolves the sole conflict. The first required suite returned 396 passed, 1 failed, 2 skipped: `tests/improvement-organization.test.mjs:18` expected `['bugs', 'features']`, actual `['features']`. Adoption of the last bug packet leaves no Git-tracked bugs directory.

Completion stopped before archive. The owner answered “Yes” to the exact recommendation: permit an absent empty class directory while still checking every existing packet. This is a non-serious validation-only resolution, not a waiver, new review pass or acceptance change. Only that test's directory-presence assertion and missing-class traversal changed; unknown classes and every present packet's classification remain checked. Alternatives were to leave Completion stopped or obtain a broader correction; neither was performed. The retained merge prevented compatibility preflight from admitting an evidence write at the stop; no evidence append was made then.

Focused tests pass 3/3. Required full rerun passes 397, fails 0, skips 2 (399 total). All 24 accepted specs validate strictly; catalog --check and correction diff checks pass. Mechanical merge P is `1cea756ec997a92fd4ea079c05c9a71e9d3fbc3d`, parents A then T. A is unchanged. One pre-archive merge has been used. Rehearsal before the merge commit still projected old HEAD's catalog and reported the same generated conflict; the committed-P rehearsal passes with zero raw whitespace findings. External passing JSON is `/tmp/resume-completion-passing-rehearsal.json`; it must remain available through real-archive comparison. Raw broad staged diff checking also reported pre-existing whitespace in T's archived harden-release-command captured logs; those bytes were imported unchanged from T, not corrected or claimed clean. The actual prospective-tree checks against T pass.

The used packet source `improvements/bugs/resume-completion-after-unrehearsed-archive/improvement.md` is unchanged between planning base `7b83bbb507916341a63657fdecc6095c12d1d073` and T. The sole authorized packet effect is its intact archive plus disposition. No unrelated packet effect or roadmap change appears in T-to-P. Standalone origin: no Status preparation and no roadmap mutation. Latest published strategy records this change as unrelated/standalone; no material strategic consequence identified.

Precomputed links: nine outbound local destinations in active artifacts need one extra parent traversal after archive; the adopted packet disposition's incoming proposal link must point to the archive. No executable dependency on the active change path was found. No prior completion recovery checkpoint exists. Retain workspace `wks_62775fb326a5f806` and its current branch/worktree; no workspace archival or removal is authorized. Repository policy balanced and GitHub direct-eligible; publication and final safe cleanup remain pending independent final guards.

Checkpoint decision: owner-authorized Completion; prefix `complete:`. Preserve relied-upon A and mechanical merge P. Finish one exact archive/link/evidence completion successor C, then integrate with parents T and C. No implementation, plan, review, acceptance or strategy mutation is included. Final integration/publication/cleanup results will be reported from verified refs without a post-publication evidence successor.

Writing reconciliation: admission, failure/grant, validation and checkpoint passages were rewritten for the completion operator and owner to lead with actual results. Exact identifiers, failed diagnostics, authorization, retained bytes and unfinished effects remain explicit.

## Completion archive and final-tree preparation

The real archive ran exactly once through pinned `openspec-native.mjs`, OpenSpec 1.14.1, after fresh compatibility preflight and passing rehearsal. Structured success: archive `2026-10-17-resume-completion-after-unrehearsed-archive`; specsUpdated true; requirements added 3, modified 5, removed 0, renamed 0. No warnings. Immediately afterward, before corrections, links or evidence writes, `--compare-synced /tmp/resume-completion-passing-rehearsal.json` returned passed with empty paths and null detail. No divergence or output correction occurred. Active source is absent and exactly one archive destination exists.

Updated accepted specs: agent-action-runtime, change-completion, governed-work. No capability deletion/migration or scenario-loss warning occurred. Applied nine precomputed link occurrences (six unique destinations) across archived evidence/proposal and the one incoming adopted-packet disposition link; all local Markdown destinations resolve. External, fragment-only and code text remain unchanged. No executable active-path dependency remains. Standalone/no material strategy consequence: no roadmap write or follow-up.

Final checkpoint scope: exact selected active-to-archive move, three synchronized accepted specs, precomputed links and this evidence. Test-only correction and generated regeneration are already in P. Preserve A and P; C is their completion descendant. Integration, publication and cleanup are still pending their immediate guards. Workspace and current branch remain retained by design; no release of external recovery/use is inferred.

### Final verification and publication boundary

Strict post-archive specs validation passes 24/24; generated check, ordinary owned diff checks and archived/incoming link destination checks pass. Exported checkTree against A/current T passes both raw synchronized-spec and prospective-integration checks with no findings. First-parent A-to-C history contains only the permitted pre-archive merge and selected completion checkpoint; its second-parent T history is excluded from packet/roadmap effect checks. T-to-completion roadmap diff is empty. Used-packet drift check against planning base and current T is empty; the one authorized intact adoption is the only packet effect. There is no unfinished recovery container.

Fresh origin fetch confirms T unchanged, GitHub remains direct-eligible, topic remote ref is absent, and the current change worktree is clean before this final evidence append. The primary checkout has only pre-existing untracked `.osgk/` and `dist/`; do not alter them. Balanced publication qualifies one non-force publication of verified no-fast-forward M (parents T then final C, tree equal to C because T is its ancestor), followed by exact-branch cleanup assessment. No unrelated branch release/deletion is authorized. Current Paseo-held branch/worktree/workspace must remain. Cleanup may safely advance local main or report retention. Actual M, remote verification and cleanup will be returned from resulting refs/output, without a post-publication evidence successor.

The completion commit remains provisional and unreviewed by another actor. Fresh origin fetch finds no remote containment of its provisional tip; no dependent package or later commit relies on it. Amend only this evidence append into that same completion checkpoint, preserving A and P. Final-tree checks must be repeated afterward.
