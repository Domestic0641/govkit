# Delivery evidence: update-default-model-roles

## Execution basis

Owner-authorized Execute from reviewed plan `e3b079810e21ab53192ca8d300c9e6385417221c`, on the canonical branch/worktree. Plan Review is stable. OpenSpec 1.14.1 preflight, Doctor, Status and Apply passed; 14 tasks initially pending. No Windows, overlay, accepted-spec, roadmap, publication or deployment effects.

The reviewed design D1–D5 and task-specific sources define the checks below. Evidence supports local lookup/configuration correctness, not a real model session or upgrade. Independent review and owner acceptance remain pending.

## Task proof

- **1.1:** Added `reviewWorkflow(kind)` and used it in preview. Direct Node assertions for plan/change returned the two expected keys. Baseline → challenge → reconcile: retain one pure helper shared by the two actual lookup sites; no fallback, new state or extra validation.
- **1.2:** Launch imports and calls the same helper with `reviewKind`; `node --check` passed and inspection confirms no legacy lookup remains in either module. Existing review-kind validation is unchanged.
- **2.1:** Managed YAML matches D2; production-reader assertions passed for setting, new reviewer role, planner mapping and worker pair. Diff inspection preserves the header, extraordinary comments and existing escalation tiers. No overlay was changed.
- **3.1:** Step 6 now points to the managed defaults file without pinning values and explains old-key deletion plus clearing the shipped mapping before remapping. Inspection against D3 and Plan Review F1 preserves duplicate-profile refusal.

## Writing reconciliation

Same-context rewrite invoked for installed-project owners reading Step 6: changed “If an overlay maps…delete that key” to “For an overlay that maps…delete the old key” and changed the remapping instruction to “first clear” so the required order is explicit. Materially simplified; required keys, example, file paths, and invalid-profile consequence retained. The existing Step 6 placement keeps this warning before upgrade; no new procedure or authority is added.

- **3.2:** Model roles names both per-kind keys, the managed mapping owner and absent-tier behavior. Precedence and launch step 1 now say “review role”; no approval rule changed. Same-context rewrite for agents selecting a model replaced “by review kind” with the explicit plan/change mapping and made the managed file the subject of its sentence. Materially simplified; all keys, absent-tier behavior and launch precedence retained. Local consumer wording stays at the existing decision points.

- **3.3:** Only the three role-reference passages changed in isolated-agent profiles. Same-context rewrite for review-presiding agents revised the first attempted substitution (“owner-configured the role…”) to “Otherwise the role covering the review kind's Stage 1 key can supply the owner-configured pair…”. Materially simplified and grammatical; the two short “review role” references are substantially retained because they are the precise approved term and further expansion would duplicate the first definition. Selection precedence, containment, links and approval conditions remain unchanged.

- **3.4:** Plan Review now names “review role (`stage-1-plan-review`)” at its existing model-role link. Same-context rewrite for Plan Review agents tried “role for `stage-1-plan-review`”; substantially retained the approved wording because “review role” matches the canonical short form and the parenthesized machine key already removes ambiguity. Only that phrase changed. All four planned guidance targets are reconciled; no writing ambiguity remains.

- **4.1:** Test fixture and references now use the plan-kind key. `node --check tests/session-handoff.test.mjs` passed. Inspection of the replacement diff preserves fixture planner semantics and assertion intent; behavioral execution follows task 5.1 after the shipped-file test is updated.

- **4.2:** Shipped-file test now checks load/setting shape, default pairs for every role, unique mapping for all five lifecycle entries and both review keys, and resolution/explicit missing higher tiers. `node --test --test-name-pattern='shipped model roles' tests/session-handoff.test.mjs` passed. No role/model/default-setting value is pinned; an injected question-free setting isolates tier resolution from external policy. This is the cheapest direct check of the existing reader/resolver contract; no new fixture apparatus.

- **4.3 (initial check):** The new inline-config preview test resolved roles but failed inventory validation because the reused stub advertised only `pi`, while review previews validate `pi-reviewer`. The shell continued to the ledger update after failure; that premature completion was reverted. This is a fixture defect, not a production or plan defect. Correct the stub to advertise the requested provider and rerun the same obligation. No session starts or behavior changes.
- **4.3 (corrected):** `node --test --test-name-pattern='review profile preview' tests/session-handoff.test.mjs` passed after the inline stub advertised `pi-reviewer`. It proves both kinds select distinct configured roles, the plan helper key, and preview inventory validation. Baseline → challenge → reconcile: one inline test and existing loader are sufficient; no fixture tree, new harness or testing-guide/inventory change is needed.

- **5.1 initial run:** 36/37 passed. The role-approval fixture inherited `reviewKind: change` while its migrated profile mapped only plan review; lookup correctly refused. Set this test's review kind to plan, preserving its planner-fixture approval/recovery/cleanup intent (task 4.1 correction). No production fallback or assertion weakening.

## Automated Evidence 1: Session-handoff regression checks

Task **5.1**: focused role-approval recheck and `node --test tests/session-handoff.test.mjs` passed (37/37). Covers per-kind preview, shape-only shipped defaults and existing merge, approval, recovery and containment cases. Injected commands and bounded temporary files/repositories do not prove a live model session or installed-project upgrade. Both observed fixture failures were corrected without changing their proof obligations.

## Automated Evidence 2: Live read-only profile previews

Task **5.2**: ran `node .openspec-kit/bin/session-handoff.mjs profile --entry <entry>` for all five lifecycle entries and `profile --kind plan` / `--kind change`. All seven completed with `ask-on-escalation` and matched design D2; the helper validated each default model/reasoning pair against live provider inventory. Full output: [profile-previews.json](evidence/profile-previews.json). This is the real operator preview entry point; it starts no session and proves availability only at observation time, not model execution or installed-overlay migration.

| Entry / kind | Role | Default pair | Inventory |
| --- | --- | --- | --- |
| `osgk-change-initiate` | `planner` | `claude-bridge/claude-opus-5-5` / low | available |
| `osgk-plan-review` | `planner` | `claude-bridge/claude-opus-5-5` / low | available |
| `osgk-change-execute` | `worker` | `openai-codex/gpt-6.1-sol` / low | available |
| `osgk-change-review` | `planner` | `claude-bridge/claude-opus-5-5` / low | available |
| `osgk-change-complete` | `worker` | `openai-codex/gpt-6.1-sol` / low | available |
| `kind plan` | `plan-reviewer` | `claude-bridge/claude-opus-5-5` / medium | available |
| `kind change` | `planner` | `claude-bridge/claude-opus-5-5` / low | available |

## Automated Evidence 3: Retired-key scan

Task **5.3**: `grep -rnw 'stage-1-review' .openspec-kit tests .agents/skills/osgk-*` returned exactly one hit, the migration note in `.openspec-kit/docs/install-or-upgrade.md`. Runtime and fixture lookup sites have no old key. Word matching deliberately excludes the unrelated semantic `stage-1-reviewer` profile name. Canonical accepted specs remain unchanged until archive applies the reviewed deltas.

## Automated Evidence 4: Validation and distribution boundary

Task **5.4**: `openspec validate update-default-model-roles --strict` passed with OpenSpec 1.14.1; `node --test tests/distribution-boundary.test.mjs` passed (2/2); `git diff --check` passed. Full delivery diff inspection found only approved implementation, guidance, tests and change records. No generated upstream skill or accepted spec was edited. The reviewed deltas represent the behavior change; `skip_specs` is not enabled. No release/install or native Windows behavior is claimed.

## Delivery reconciliation and scope packet

All fourteen tasks implement the reviewed D1–D5 outcome. Changed production behavior is limited to review-kind lookup keys and the D2 managed defaults. Existing overlay merge, approval/escalation semantics, invalid-profile refusal and review containment are preserved. The shared helper, managed YAML, four guidance passages, existing fixture edits and one inline test are the smallest complete delivery required by the plan; no state, registry, fallback, new apparatus or dependency was added.

Immutable execution/review-plan base: `e3b079810e21ab53192ca8d300c9e6385417221c`; lineage base: `7b83bbb507916341a63657fdecc6095c12d1d073`. Run: owner Execute invocation in Pi session `01a14686-e789-734f-9c23-e2eb61847c7c`, Paseo session `0ea34041-108a-409f-b605-1f299d6c8c20`, canonical change workspace. No working commit existed for this run; select a first `execute: update default model roles and split review-kind lookup` commit, preserving all reviewed planning checkpoints. Expected tree contains only the nine modified delivery/task paths plus this evidence record and its profile-preview JSON.

Evidence dependencies: the two session-handoff modules, managed YAML, existing YAML reader/launch validator, affected test and provider inventory observation. Other registered worktrees have separate branches; this checkout began clean and inspection shows only run-owned paths, so no inseparable overlap exists. `origin/main` locally contains the lineage base exactly; no remote reliance or publication is needed under balanced policy. No push is authorized by this execution.

Writing reconciliation for this record: for maintainers/reviewers locating proof, rewrote the draft “results are as planned” into explicit commands, outcomes and limits, and replaced a broad “migration works” claim with the exact old-key scan and preview limits above. Materially simplified the execution summary; retained task labels, immutable IDs, commands and preview table because they carry traceable evidence. Actual guidance targets are separately reconciled above. No unresolved writing meaning remains. JSON is machine output and was not rewritten.

Execution is complete; independent Change Review and owner acceptance remain pending. The frozen delivery packet covers tasks 1.1–5.4, the exact committed paths, Automated Evidence 1–4, the two corrected test-fixture defects, and the disclosed no-live-launch/no-upgrade limitation. No prior accepted proof is invalidated beyond the old lookup/default assertions replaced by this delivery.

## Automatic Change Review Preflight

Delivery `923cceda` entered Change Review automatically. Preflight in [findings.md](findings.md) classifies first delivery as new and selects isolated read-only Stage 1; no reviewer has yet been dispatched. A fresh planner session must continue that recorded provenance and preside over review. No acceptance or stable review result is recorded.

Same-context rewrite for the Preflight/handoff targets (receiving planner and owner): replaced draft “new coverage requires planner routing” with the explicit first-delivery reason, next actor and contained-review responsibility in `findings.md` and the launch statement. Materially simplified; substantially retained exact checkpoint/path/model metadata and factor-by-factor evidence because the receiver needs them to reconstruct scope. Reconciled this evidence note by separating executed proof from pending review. No unresolved meaning. Record successor preserves the now-relied-upon delivery commit; only `findings.md` and this note are added.

## Change Review checks (presiding planner, at bc1d8454)

| Check | Result |
| --- | --- |
| `node --test tests/session-handoff.test.mjs` | 37 pass, 0 fail |
| `openspec validate update-default-model-roles --strict` | valid |
| `git diff --check e3b07981 HEAD` | clean |
| `git diff e3b07981 923cceda -- .openspec-kit/lib` | only the `reviewWorkflow` helper and its two call sites |
| Delta header applicability against `openspec/specs` | RENAMED FROM present; MODIFIED/REMOVED present; ADDED absent |
| Isolated Stage 1 (`pi-reviewer`, Opus 5.5 low) | no material findings; the producer's Automated Evidence 1–4 is consistent with this rerun |

Limitations: no live model session was launched, no installed-project upgrade was tested, and no Windows check was run. These match the plan's disclosed limits.


## Completion guard and archive

Owner explicitly accepted the independently reviewed delivery in findings.md at accepted checkpoint **A** `7e90502a7440783c55f0258d1060f5ff79a99049`, with “approve, complete and rebase ALL active worktrees immediately.” Stage 2 records the confirmed outcome achieved, no material findings, and no work transferred to the owner. Automated Evidence 1–4: passed; no separately planned Human Acceptance labels apply; the post-review satisfaction decision is accepted. No prerequisite is waived. Rebase is not performed: relied-upon checkpoints must remain reachable, and this workflow admits only this change's completion.

Fresh exact-version preflight qualified OpenSpec 1.14.1, healthy Doctor, canonical Git placement and actual Paseo session placement. Status is planning-complete; Apply reports 14/14 tasks complete. Strict selected-change validation passed. The source workspace is `wks_3e4418758a719735`, retained with its backing worktree and branch. Other active worktrees have separate branches and are not completion write targets. The primary checkout has untracked `.osgk/` and `dist/`; these are excluded and must not be removed or overwritten.

Qualified target **T**: `7b83bbb507916341a63657fdecc6095c12d1d073`, verified as local main and advertised origin/main. Repository publication policy is balanced. The effective GitHub policy report for Domestic0641/openspec-governance-kit is direct-eligible, merge-commit-compatible, with no active rules or protected main. Remote origin has matching sole fetch/push endpoints and full heads mapping. Integration remains conditional on immediate rechecks; no other worktree rebases, cleanup, releases or edits are authorized here.

The full T-to-A history has no roadmap or improvement-packet effects. Origin is explicitly standalone; no used packets, dependencies, recovery tips or origin-item Status write exist. Latest published model-handoff roadmap at T was consulted once: its completed item 1 and proposed items 2/3 retain their priority, sequence, dependency and boundary. This defaults/key adjustment creates no material strategic consequence; no Roadmap Develop continuation is needed.

Link inventory: the only Markdown destinations are `evidence/profile-previews.json` and `findings.md` in this record. Both resolve unchanged from the archived location. No images, external links, fragment-only links, reference destinations or other affected syntax were found. Repository-wide hidden-file search excluding this active change found no incoming references or executable dependencies on the retiring identity. No link rewrites are necessary.

Practice archive command: `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change update-default-model-roles --target-ref 7b83bbb507916341a63657fdecc6095c12d1d073 --preserved-evidence openspec/changes/update-default-model-roles/evidence/profile-previews.json --json`.

Raw result: status `passed`, paths `[]`, detail `null`; synchronized-specs and prospective-integration each returned status 0, stdout/stderr empty, findings `[]`. Source checkpoint A; projected tree `638ba0406186d9a819e08c74479f166ec8756d6f`. Captured source `openspec/changes/update-default-model-roles/evidence/profile-previews.json` maps to `openspec/changes/archive/2026-10-16-update-default-model-roles/evidence/profile-previews.json`; both blobs `77235d0050d8d19fb353e57349f5c08280afcbf1`. No normalization, retry, warning disposition or waiver was required. Rehearsal temporary files and quarantined objects were removed by the helper.

The real transaction ran exactly once: `openspec archive update-default-model-roles --json --yes`. Structured success reports archive `2026-10-16-update-default-model-roles`, specsUpdated true, added 2 / modified 4 / removed 2 / renamed 1, with no warnings. Active path is absent. Accepted specs are `openspec/specs/governed-work/spec.md` and `openspec/specs/governed-review/spec.md`. Direct diff inspection confirms the two removed work requirements are replaced by their reviewed successors, with tier/approval behavior retained and the new per-kind scenario added; review changes match all four modified requirements and the renamed requirement. No capability is retired. Strict specs validation passed all 24 specifications. Archived relative links resolve and captured output remains byte-identical.

Completion checkpoint C will contain only this archive, the two accepted-spec updates and this completion evidence. A remains unchanged. Integration M must preserve parents T then C and pass the exported final-tree checker against A and T. Publication and cleanup are not claimed by this checkpoint: their final result is carried by verified merge/default/topic refs and the session report, with no post-merge evidence successor or second publication. The current Paseo-held branch/worktree must be retained; its remote topic is absent. Initial cleanup inventory performed no deletion.

Writing reconciliation: for the maintainer completing or recovering this change, rewrote a draft “all checks passed, ready to integrate” into the exact archived result, immutable inputs and still-conditional integration/publication boundary above. Materially simplified the owner-facing completion explanation; retained command tokens, paths, hashes, raw statuses and limitations for recovery. No unresolved writing meaning.
