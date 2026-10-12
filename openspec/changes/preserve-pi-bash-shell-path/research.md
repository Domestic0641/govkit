# Research and planning scope

## Decision and sources

Decision: restore Pi's configured Bash path at the existing tool construction boundary without duplicating Pi's trust/settings behavior. Source inspection supports the plan. Corrected native execution must still be proved during delivery.

Direct repository evidence at trusted base `4d04d88a2291ddfd5a68d9c8fa5b2339336ce967`: `.openspec-kit/pi/package/extensions/index.ts` creates native Bash with spawnHook and no shellPath. Existing agent-action-runtime fixtures use real native Bash/SessionManager and synthetic contexts; docs/testing.md and scripts/test-inventory.mjs describe their boundaries. The fixture context presently lacks isProjectTrusted, so delivery must supply it explicitly rather than assume trust in production.

Direct local upstream evidence: installed `@earendil-works/pi-coding-agent` 0.84.4, under the host Node runtime's node_modules. Inspected dist/core/settings-manager.js and .d.ts, extensions/types.d.ts, core/agent-session.js, core/tools/bash.js and utils/shell.js. Public create/getShellPath, active agent directory and actual project-trust APIs support this bounded design. SettingsManager excludes untrusted project loading and merges trusted project over global; native shell config rejects a nonexistent explicit path and otherwise owns default discovery. The extension has no public parent settingsManager field. These are source/API facts, not a native startup or corrected-product pass. No Pi process or package acquisition was performed.

## Windows handoff and unverified evidence

The complete nine-section CHANGE HANDOFF was inspected as a user-supplied message in local Codex session `01a1302f-70f8-7801-af87-045b5307c310`, rollout dated 2026-10-12. Its Windows sources remain prior investigative input, not present-host proof.

It reports installed Pi 0.85.1, a working per-user Git Bash absent from inherited PATH, no shellPath in the failing settings, and an SDK comparison where explicit shellPath works while default discovery fails. Therefore the original laptop error was discovery, not an ignored existing setting; the wrapper omission is a separate product defect. The SDK comparison had no separate raw diagnostic file.

The handoff reports OSGK native session `01a12e68-df1d-737b-b914-03aaddbfc5ba` succeeded under temporary process-only PATH with native Governance and OpenSpec 1.8.0. Dagster session `01a12e69-59c6-770c-9e8b-9ab76cd1b0a8` stopped on provider/model 404 before any tool. Neither proves corrected shellPath or ordinary Pi-through-Paseo parity; process exit 0 is insufficient.

Laptop temporary evidence directory basename: `osgk-native-pi-644b4908352c413abb705aede5f845bd`. All following hashes are **reported, unverified here**:

- osgk-inventory.json: 3A02FDBA3B1C562898EC1A0796EA5AAA05845B2129272DCC1EB956A868EE3DB1
- osgk-native.jsonl: 2430D78DB7FDF5A93162E872029E77EF67A118765FB640A7F603E4A6F362B72A
- dagster-inventory.json: 12F3819EC5A5CAD6396CD7D44516F203C84DE48B40FC9B3193F166823E40F248
- dagster-native.jsonl: CD4C98C9BF6C7E174E8161EE9E3FF605ED1D2BAA42A4764AEA48F5C08106DAB6
- osgk-stderr.txt and dagster-stderr.txt: reported empty, E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855

The files reside in the Windows user's Local Temp directory, and native histories reside in that user's Pi agent session roots for the two projects. The complete handoff supplies exact private paths and original failing history IDs; do not copy unrelated transcript/credentials into Git. If future execution relies on those observations, inspect exact local files/history, verify identity/hashes and preserve only necessary sanitized decision evidence. Temp cleanup or unavailable access must remain explicit. This plan does not rely on them as passing acceptance evidence.

Windows workspace `wks_c96f80b0e92d9914` and branch at the trusted base are to be preserved. The new Linux worktree inherits committed legacy v1.12.1 package selectors despite main's uncommitted Windows removal. No Pi startup/acquisition, global removal, permanent PATH, trust, consumer patch or long-path configuration effect is authorized. The Windows long-path recovery and process termination grants were exact historical effects, not continuing permission.

## Placement, roadmap and overlap

Repository shared identity: `/home/ubuntu/Dev/openspec-governance-kit`. Current worktree: `/home/ubuntu/.paseo/worktrees/2zzjpg1o/preserve-pi-bash-shell-path`; branch `change/preserve-pi-bash-shell-path`; trusted base/initial tip `4d04d88a2291ddfd5a68d9c8fa5b2339336ce967`. Linux workspace ID reported by the source continuation: `wks_f687311d5e46b760`; session placement independently passed exact cwd/PASEO_AGENT_CWD verification. No active Git operation markers; untracked .pi/git is unrelated existing state and excluded from staging.

Both active roadmaps were inspected and no active item owns this standalone outcome. No roadmap/item/status or improvement disposition is changed. Telemetry branch-relative diff from its common base contains no edits to the inspected Pi/fixture surfaces; its older overall tree is not a pending replacement of main's accepted Pi source. Requalify relevant changed paths and evidence dependencies before execution. This is no repository-wide concurrency lock.

Bootstrap and immediate post-scaffold ordinary preflight passed with healthy Doctor and shared @fission-ai/openspec@1.8.0 generation `1.8.0-41596b5d1cd17f78a79ef49a6ed0f94636bc54e6fb6e8e5888cc837c8d5d22f1`. Runtime preparation/upgrade was unnecessary and unapproved. Structured Status owns artifact paths/action context/completeness. Root publication policy is balanced; Initiate authorizes no push.

## Reconsideration and proof limits

No-action/PATH workaround does not restore explicit settings; custom settings merge duplicates trust; parent private-field access lacks a supported API. Public file-backed SettingsManager composition is the smallest supported design. Reconsider only if a supported effective parent override is unavailable publicly, actual trust/API differs, or native corrected execution contradicts the contract. Then return to planning, not a silent fallback, version adapter or upgrade.

Focused deterministic native fixtures answer configuration/correlation risks cheaply. Reuse their existing bounded repository shape because session/source correlation depends on it; add no harness or scored experiment. Windows native qualification closes the separate loading/host claim. Stop proof expansion when the named obligations are met; setup-only or provider failures leave the real-use claim incomplete.

## Producer writing reconciliation

Same-context rewrite targets were proposal.md (owner: understand outcome, approval and proof), design.md (executor/reviewer: follow configuration composition, preserved behavior and documentation ownership), tasks.md (executor: perform concrete delivery only), research.md (reviewer: distinguish source evidence from unverified host reports), and specs/openspec-runtime-integration/spec.md (implementer/reviewer: preserve exact contract/scenarios). Actual alternatives were compared in the producing context: proposal's abstract configuration-loss sentence became a concrete ordinary-Pi/OSGK failure; design's per-call and migration explanation became direct action; task closure wording names owning workflows; research now separates source support from execution proof. Those passages were materially simplified. Remaining instructions, authority boundaries, proof labels and historical identifiers were retained for precision. For the delta, “use Pi's configured path” was rejected as losing effective precedence/trust and refusal meaning, so normative text/scenarios were substantially retained. No unresolved wording ambiguity or change to approved meaning was introduced. This editorial work does not establish review success.

## Complete-plan readiness and Initiate scope packet

Run: preserve-pi-bash-shell-path / first-plan initiation in this Linux session. Immutable base and initial tip: 4d04d88a2291ddfd5a68d9c8fa5b2339336ce967. No prior plan-review baseline. Publication policy: balanced; no remote effect authorized.

OpenSpec 1.8.0 structured Status reported repo-local actionContext, this worktree as allowed edit root, proposal.md, design.md, tasks.md and specs/openspec-runtime-integration/spec.md as done, and isPlanningComplete=true. Apply Instructions reported seven tracked tasks, zero completed, all delivery-only. Inspected each artifact and the full ledger; canonical placement is one Evidence and Acceptance Plan in proposal and one Documentation Plan in design. Automated Evidence 1–4 and Human Acceptance 1–2 are sequential/full labels, with expected results and timing. Each documentation action has a task and proof. Tasks reference settled design and do not delegate consequential redesign to Execute.

Delta reconciliation: structured Show reports one ADDED runtime-integration requirement and six scenarios. The accepted owner exists; the new title does not collide. No existing requirement/scenario is overwritten or omitted. The affected owner map in design covers configuration/loading, native runtime selection/refusal and confirmation/output correlation as unchanged-compatible. Strict validation passed. There is no skip_specs marker and no competing capability path. Repository-only fresh-executor inspection can locate approved design, authority limits, proof, document scope and return conditions without the original Windows conversation.

Readiness result: ready for Plan Review, not implementation authority or stability. Changed paths are exactly .openspec.yaml, proposal.md, design.md, tasks.md, research.md and specs/openspec-runtime-integration/spec.md under this change. Effects are planning only; no protected source, accepted spec, roadmap or host state changed. Evidence dependencies: accepted runtime-integration/project-runtime-selection/agent-action-runtime specs, ordinary Bash wrapper, public local Pi 0.84.4 source, existing fixtures/testing inventory, both active roadmaps and prior handoff. Laptop raw evidence and corrected execution remain unverified. No historical pass is promoted.

Checkpoint action: no working commit exists for this run; create one unpublished initiate: working commit with message “initiate: plan configured Pi Bash shell preservation”. Its exact tree is the six listed plan/support paths; unrelated .pi/git remains excluded. Freeze this committed plan and its factual scope packet for automatic Plan Review Preflight. Review alone selects rigor/mode/model and may write plan-review.md; planning authorizes no implementation.

## Approved correction and evidence applicability

The first-plan readiness and API reasoning above are historical at 2eb3ab34; external Stage 1 exposed the unresolved distinction between fresh persisted settings and a running parent's effective cache/overrides. PR-01–03 and exact Stage 2 authority are preserved in plan-review.md. Owner approved the explicit qualified persisted-source boundary, deliberately stricter OSGK bounded read/parse-error refusal, isolated executable-selection fixtures and failure/recovery proof, with Change Update → Plan Review and no implementation.

Local 0.84.4 settings source corroborates applyOverrides and reload retaining earlier values on load failure; drainErrors is public. Native bundled code reports settings warnings, so approved OSGK refusal is not reported as native error parity. Actual laptop/Paseo source equivalence, 0.85.1 installed API and corrected execution remain unverified; delivery must qualify those exact dependencies. No host test or SDK experiment ran during correction.

Readiness for corrected plan: retain schema artifact set, seven pending delivery tasks, Automated Evidence 1–4 and Human Acceptance 1–2, one canonical evidence plan and documentation plan. Updated delta is one ADDED unaccepted requirement with seven scenarios; no accepted scenarios overwritten, no skip_specs marker. Parent-source/cache parity claim is replaced by qualified persisted-source support and explicit mismatch stop. Guard/correlation/cancellation/output/native absence/invalid-path behavior remain unchanged; read-error refusal adds one deliberate executable-selection safety rule. Corresponding accepted owners remain compatible and no roadmap effect is introduced.

Writing reconciliation for corrected proposal/design/delta/tasks/research and incoming review record: owner/executor/reviewer audiences retain prior roles. Actual rewrite simplified “indeterminate selection” to “settings cannot be read or parsed reliably,” made source qualification a pre-action condition, and placed refusal beside native absent/invalid-path distinctions. Commands, stable labels, source identifiers and historical records were retained. The section-support README/testing drafts preserve accepted advisory realization locally; task references are precise. No unresolved editorial ambiguity or expanded protected meaning remains.

Correction scope packet: immutable reviewed base 2eb3ab34d58930e7e0ec2a927a43cea8707a903b, original lineage base 4d04d88a2291ddfd5a68d9c8fa5b2339336ce967. Implemented findings PR-01, PR-02, PR-03. Changed paths: proposal.md, design.md, tasks.md, research.md, specs/openspec-runtime-integration/spec.md plus qualified incoming plan-review.md. No source/host/runtime/roadmap mutation. Previously asserted broad parent parity and error-as-absence assumptions invalidated; historic observations kept within original limits. Proof updates affect configuration selection/load-failure and directly dependent docs/acceptance wording only. Host authority remains a delivery prerequisite. Selected action: one local update: successor, preserving published reviewed predecessor, message “update: qualify Pi shell settings and failure handling”. Return automatically to Plan Review Preflight; Update does not select mode or stability.
