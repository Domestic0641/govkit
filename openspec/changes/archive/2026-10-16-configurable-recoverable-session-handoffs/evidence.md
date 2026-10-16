# Execution evidence

## Authority and placement

Owner directed Change Execute with sol 6.1 low, then approved both bounded Linux effect envelopes with “Approve all”. No Windows work or additional launch authority is inferred. Generic Git and actual Paseo session placement passed at reviewed checkpoint `7d00b206`; the original untracked round-6 report remains excluded and unchanged.

## Task 1.1 — current base

`git log --oneline db520a3c..origin/main -- .openspec-kit/lib/session-handoff .openspec-kit/bin/session-handoff.mjs .openspec-kit/standards/harness-workspaces.md .openspec-kit/standards/isolated-agent-profiles.md .openspec-kit/standards/review-and-response.md openspec/specs/governed-work openspec/specs/governed-review openspec/specs/plan-review tests/session-handoff.test.mjs` returned `33230ae2`, `1ceaa936`, `befdec88`, `c9f10569`.

Inspected changed owners: default updates concern direct integration, retained workspaces, external Capture and archive-rehearsal whitespace. They do not change this plan’s model-selection, launch, recovery or reviewer-reasoning owners. Session-handoff implementation and tests are unchanged. The plan-review delta modifies isolated reasoning, not the updated rehearsal requirement. The harness completion section remains outside D5’s launch sections.

Merged qualified `origin/main` `4aa43e9e2790789c3fad3844e89b1f9d0eb297bd` with ordinary no-fast-forward merge `899d602b13e0ff06510b66d50f8bdd49d316cca7`; no conflict, no rewritten checkpoint, no push. The earlier archive-rehearsal conflict was not an active Git conflict and is not represented as a passed archive. Fresh exact-version preflight and structured Doctor are healthy. This inspection resolves the base prerequisite, not implementation or acceptance.

## Task 1.2 — host facts

Paseo 0.11.2; `paseo run --help` supports provider or provider/model syntax; `paseo ls --help` names `--all` / `-a`. Existing session listing uses `name` for title and abbreviates cwd with `~`; listing has no separate model field. `paseo inspect` returns `Id`, `Archived: false`, `Provider: pi`, `Model: openai-codex/gpt-6.1-sol`, `Thinking: low`, and this exact worktree `Cwd`. Recovery must expand `~` and inspect rather than infer identity from the list.

Read-only inventories are retained as [providers](evidence/host-providers.json), [pi models](evidence/host-models-pi.json), and [reviewer models](evidence/host-models-reviewer.json). All D2 exact IDs (including the owner-pair examples) exist with the named reasoning levels on both Pi inventories. No substitution is needed.

Three deliberately invalid requests used nonexistent workspace `osgk-invalid-precreation-probe`: 201-character title, unknown model, unknown thinking. Each exited 1 with `WORKSPACE_NOT_FOUND`, `Workspace not found: osgk-invalid-precreation-probe`; each was immediately followed by `paseo ls --all --json`, whose complete inventory equalled the pre-probe inventory. No session was created. Source shows workspace resolution precedes those target checks; no real workspace probe was attempted.

Installed CLI root: `/home/ubuntu/.local/share/node-runtime/lib/node_modules/@getpaseo/cli`. The four D4 source SHA-256 values match exactly (run command, client daemon-client, protocol messages, title constant). The cap remains 200, applied to trimmed title. CLI run source wraps uncoded failures as `AGENT_CREATE_FAILED` / `Failed to create agent: `; local protocol parse precedes the creation send. The reviewed pure-schema observation remains applicable because its exact sources are unchanged. This is source-derived proof, not a live CLI title rejection or successful retry.

Unknown model/thinking errors were not reached by these CLI requests. Source `dist/utils/provider-model.js` checks empty model (`INVALID_MODEL`, `--model cannot be empty`), not inventory availability; run checks empty thinking (`INVALID_THINKING_OPTION`, `--thinking cannot be empty`). Pi provider source parses model references and normalizes thinking downstream. No unknown-model/thinking rejection is claimed as pre-creation proof or added as a retry class. The new helper uses exact inventory validation instead.

Limits: host inventory is an observation, not a universal availability promise; conditional retry fixtures remain distinct from production reachability. No signature drift or missing approved model was found.

## Task 2.1 — Automated Evidence 3 and 4

`node --test --test-name-pattern 'launch validates|launch titles' tests/session-handoff.test.mjs`: 2 passed. Exact inventory IDs and supported thinking pass; alias-like/unknown model and unsupported thinking refuse with valid IDs and no start. Long titles obey 200 or a smaller supplied cap and preserve the eight-hex marker without handoff text.

Minimality: two direct functions use existing injected command execution, no cache, registry or dependency. Shared inventory validation and title ownership are required by both reviewed helper integrations; separate helper copies would drift. These are deterministic stubs, not a live launch.

## Task 2.2 — Automated Evidence 5 and 6

`node --test --test-name-pattern 'source-qualified|uncertain launch|unknown errors' tests/session-handoff.test.mjs`: 3 passed. Conditional over-limit signature retries once with invariant pair/workspace/marker; repeated failure refuses. Inspection establishes every identity field and explicit non-archived state before adoption, even without a listing model. Missing/wrong fields, inspect/list failure, duplicates, timeout/transport/unknown errors and delayed creation never start again or send.

The first run exposed second-attempt status returning ambiguous rather than refused: terminate the already-authorized retry as refused after reconciliation. The next run exposed a fixture replacement that failed to alter escaped JSON; replacing it with parsed object mutation proves the same unknown-field rejection without changing production behavior. Final focused run passed. No live rejection/retry is claimed.

Minimality: one two-iteration loop and one exact predicate, shared by the two planned consumers. No generic classifier, polling, persistence or coordination. The optional submitted title supports the reviewed conditional-path fixture; normal titles remain capped and cannot reach that branch.

## Task 3.2 — Automated Evidence 1 and 2

`node --test --test-name-pattern 'profiles merge|profiles resolve|profile approval' tests/session-handoff.test.mjs`: 3 passed. Fixed overlay replacement/addition, malformed merge refusal, duplicate workflows, same-tier references/cycles/missing tiers, uncovered workflows and all approval settings are exercised for lifecycle and reviewer roles. Explicit pair/external choice takes precedence. Default always-ask needs launch-statement yes; escalation approval alone confirms higher tiers. Unknown/missing settings fall back to always-ask.

Initial fixtures passed whole JSON documents to the block-YAML reader; inspection showed only inline values accept JSON. Replaced fixture serialization with the existing readable-YAML renderer, preserving production parsing and all proof obligations. Minimality: fixed shallow merge plus visited-set reference resolution; no generalized configuration framework or dependency.

## Task 3.1 — shipped defaults

`node --test --test-name-pattern 'shipped model roles' tests/session-handoff.test.mjs`: 1 passed. The production loader parses the exact D2 planner/worker/reviewer block YAML with always-ask; no overlay is created. All IDs were verified by Task 1.2. Comments point to the canonical Model roles owner and per-tier project override.

Rewrite reconciliation: YAML values and role/tier identifiers remain exact reviewed machine inputs. Comments were shortened to the model-validation rule, canonical link and override action; no config meaning changed. One managed file is necessary for the reviewed cross-project default; no additional file layer is introduced.

## Task 4.1 — Automated Evidence 2 and 7

Focused lifecycle sequence, refusal and role-integration tests pass. Role-selected default launch requires the recorded yes; original request alone refuses before commands; always-external returns the manual packet; work launch still requires a pair; wrong observed identity sends nothing. Packet records selection source/role/tier and results include attempts. Read-only profile preview validates IDs without any session command.

Existing stubs now provide inventory and explicit observed identity required by the approved behavior. The role fixture initially supplied a project name inconsistent with its path; correcting that fixture let the unchanged placement safeguard pass. No production placement relaxation. Minimality: existing helper admission and packet delivery remain; only selection and shared start replace duplicated launch code. No new launch path or shipped withhold flag.

## Task 4.2 — Automated Evidence 7

`node --test tests/session-handoff.test.mjs`: 34 passed. Both helper integrations and existing regressions pass. Reviewer-role tests cover confirmed default selection, absent yes, external setting, uncertain-start adoption without a second start, and mismatch cleanup/post-check with no send. Review command execution during shared launch is bounded by the existing ten-minute deadline. Contract, private diff, result parsing and post-check remain unchanged.

Minimality: shared launch replaces the old start/identity block; existing finish remains the sole cleanup/post-check owner. No second review state machine. Selection and attempts are result metadata only.

## Task 5.1 — canonical launch rule

Inspected the Model roles and launch sections against D1–D5 and the governed-work delta. One canonical owner now explains config, fixed merge/fallback, approval settings, reviewer precedence and bounded recovery. Launch and work procedures link to it; unmapped/work pairs still require the owner. `git diff --check` passed; obsolete blanket no-retry wording is removed.

Same-context rewrite: target was the new Model roles section plus launch steps and closing operations paragraph, for the launching agent and configuring owner. Reorganized the reviewed design into configure → confirm → recover; moved approval conditions beside the gate table and replaced repeated recovery instructions with one link. The exact always-ask yes, escalation, malformed-merge, missing-field, uncertainty, no-send-retry and work-launch safeguards were retained. No unresolved meaning; the completion/retained-workspace section from default remains untouched. This is document inspection, not proof of agent compliance.

## Task 5.2 — reviewer selection consumers

Inspected isolated-agent profiles and contained dispatch against governed-review and plan-review deltas. Precedence is plan → Direction → reviewer role under its setting → question. Model roles owns the ladder and confirmation; explicit choices still win. Dispatch example includes optional pair, yes and escalation fields. Runtime records distinguish model-role source/role/tier from requested and observed identity. `git diff --check` passed.

Same-context rewrite: for presiding agents, replaced the repeated sole-authority/default explanation with a direct precedence sequence and canonical links. Kept human/context-integrated exclusions, read-only profile/bridge, deadline, cleanup, no follow-up and external fallback limits. The actual dispatch prose now names bounded recovery instead of claiming one start. No unresolved meaning or duplicated gate table.

## Task 5.3 — upgrade note

Added the two reviewed upgrade/overlay sentences beside managed drift; the relative Model roles link resolves. `git diff --check` passes. Same-context rewrite: for upgrading owners, led with what upgrade installs, then the exact customization action. Retained always-ask and the project-owned versus managed boundary; no updater behavior changed.

## Task 5.4 — lifecycle skill links

Plan Review and Change Review route selection now links to Model roles; Plan Review’s optional reviewer configuration says omission uses the role under its setting, otherwise asks. Initiate continuation links to the always-ask yes. Inspected the changed passages and canonical anchors; `git diff --check` passed. No generated upstream skills changed.

Same-context rewrite: targets are the three skills’ named consumer passages for lifecycle agents. Kept these thin: canonical links plus the local trigger, rather than copied model tables or approval procedures. The Initiate sentence explicitly places confirmation before launching. No lifecycle authority, review-mode choice or continuation payload changed.

## Task 4.3 — Automated Evidence 8

`./osgk-test`: 86 passed, no failures. `openspec validate configurable-recoverable-session-handoffs --strict`: valid. `git diff --check`: clean.

`./osgk-test --integration`: 171 passed, 2 platform skips; one file failed before tests because this worktree lacked declared `@earendil-works/pi-coding-agent`. Applied the documented source-worktree setup with `npm install --offline --ignore-scripts --package-lock=false --no-audit --no-fund`: 128 local packages from cache, no download/scripts/lockfile or tracked dependency changes. Reran only the failed file, `node --test tests/agent-action-runtime.test.mjs`: 106 passed. Other integration evidence remains applicable; no need to repeat its 75-second unaffected checks. Raw transient logs are `/tmp/osgk-full-regression.log`, `/tmp/osgk-integration.log`, `/tmp/osgk-runtime-regression.log` in this execution environment; counts/results above are the durable claims.

Updated the existing testing-guide group to explain the new approval/duplicate-prevention risks, inline apparatus and conditional/live limits; executable membership is unchanged. Same-context rewrite shortened that group to risk → apparatus → trigger/limits, retaining separation of fixture proof and authentic owner/host evidence. No new harness or testing guide was introduced.

## Task 4.4 — Automated Evidence 9

One approved real Linux launch succeeded: session `78e359ef-cb81-43a5-bfec-513a8d49566d`, workspace `wks_f2194cc4cb93955b`, planner/default `pi` / `claude-bridge/claude-opus-5-5` / low. Result is `launched` / `packet-withheld`, source `model-role`, one attempt, bounded marker title. Inspected ID, non-archived state, canonical cwd and requested/observed pair match. No task packet was sent and no detach occurred on the test-only return path.

The [evidence script](evidence/withheld-launch.mjs), [helper result](evidence/withheld-launch-result.json), [inspection](evidence/withheld-launch-inspect.json) and [after state](evidence/withheld-launch-after.json) retain the observation. The script stopped then archived exactly this session. Final inspection reports `closed`, `Archived: true`; the scoped session list returned no active row for it. Git remained at `899d602b` with the authorized delivery dirt and original excluded report; no session-produced repository change was observed. Unrelated session inventory was not persisted.

Supported within these host conditions: real role selection, inventory, launch and identity path, and packet withholding/cleanup. This is not a real rejection/retry, isolated-review run, agent compliance benchmark, value claim or Human Acceptance. The one-launch grant is consumed; no repeat was run.

## Final execution reconciliation

Compared implementation and documentation with all three reviewed deltas and task sources. Final inspection found helper adapters omitted valid-ID and duplicate-candidate details from shared failure results; forwarded those existing result fields and requested identity without changing behavior or expanding recovery. Focused/full fast checks are repeated below. No accepted spec or plan meaning was edited; skip_specs remains absent with the three required deltas.

Durable evidence prose was rewritten in this context for the next reviewer: claim and result lead each entry, setup failures remain distinct from passed proof, raw logs are not copied into the narrative, and conditional/live/acceptance limits remain explicit. Historical report bytes and captured JSON observations are retained verbatim. No unresolved writing meaning remains. Human Acceptance 1 and independent Change Review remain pending.

## Execute scope packet and checkpoint

- Entry: owner-authorized Change Execute, continued after “Approve all” for the exact two Linux envelopes. Automatic handoff to Change Review follows delivery completion, not a new execution approval.
- Reviewed predecessor: `7d00b206b92683206e8cfd72ce855e07e30cf561`; initial common base `db520a3c89e2bb533895103492ef8ef64fd61723`; qualified integrated execution base `899d602b13e0ff06510b66d50f8bdd49d316cca7` contains default `4aa43e9e`. No prior independently reviewed implementation exists.
- Completed labels: all 14 CLI-tracked tasks, 1.1–1.2, 2.1–2.2, 3.1–3.2, 4.1–4.4, 5.1–5.4. Remaining and blocked execution tasks: none.
- Delivery paths: session-handoff `launch.mjs`, `profiles.mjs`, `paseo.mjs`, `review.mjs`, `index.mjs`; bin/session-handoff.mjs; config/model-roles.yaml; three D5 standards, install-or-upgrade guide, three D5 lifecycle skills; tests/session-handoff.test.mjs and docs/testing.md; this change’s tasks.md, evidence.md and named host/withheld-launch evidence files. No other authored path is included.
- Direct effects: role configuration/approval and preview, exact preflight validation, capped title, bounded reconciliation/retry, observed identity before packet; reviewer containment/deadline retained. No new launch path, persistent state, Windows action, accepted-spec edit, publication or roadmap write.
- Claims: AE1–AE9 are supported only within their recorded conditions. Existing placement, private packet, manual fallback and review post-check proof is preserved. Old no-selection/no-reconciliation behavior is deliberately replaced. Signature fixtures do not establish production retry reachability; the one live smoke does not prove agent judgment, isolated-review quality or Human Acceptance.
- Dependencies: exact reviewed plan/deltas, fixed readable-YAML parser, installed Paseo 0.11.2 source qualification, live inventory at each launch, configured pi-reviewer for isolated review. Original incoming round-6 report remains untracked and excluded, SHA-256 `33f7b1ea971c2ae1a9f28ecc82dc2e5963219df84908f6279c38d82e9474748b`.
- Checkpoint action: first delivery working commit after the required default-history merge; preserve all reviewed predecessors. Prefix/message `execute: deliver configurable recoverable session handoffs`. Exact authored paths only, local under balanced policy; no remote consumer or push. Change Review owns scope classification and reviewer selection. No amendment of reviewed planning history.
- Final checks: repeated fast suite 86 passed; strict validation valid; diff whitespace clean. Removed unused imports and aligned usage text with optional pairs before final checkpoint. Evidence prose and handoff were rewritten from task chronology to result, scope, proof and limits; exact labels/commands/observations retained.

## Change Review Preflight — automatic entry

Execute froze delivery at `27800dbcd1a1ff319c654660b857e890b1dfd6a7`, tree and 25-path scope inspected against execution base `899d602b`. Fresh OpenSpec 1.14.1 preflight, Status, Apply Instructions and actual-session placement passed. Apply reports 14/14 complete; no remaining or blocked execution tasks. The excluded untracked round-6 report is unchanged. No publication or external consumer is needed for this local review.

Provenance: automatic Execute handoff in the same context. Coverage: new implementation, with no prior independently reviewed delivery baseline. Stable Plan Review at `7d00b206` is planning evidence, not prior delivery review. The delivery diff baseline is `899d602b`; plan and all three deltas remain directly inspectable at the delivered tip.

Factors: scope is the exact role/launch/helper/documentation/evidence packet above; risks are wrong-pair launch, duplicate creation and approval bypass; complexity is two config layers, same-tier references and one bounded shared recovery loop; uncertainty remains in upstream source-qualified retry reachability and live review integration; changes are reversible in Git but session creation is an external effect; prior placement/private-packet/post-check claims remain covered, while old no-selection/no-reconciliation behavior is deliberately replaced. Credible smaller alternatives (cap-only/stop-only) omit approved outcomes; no new scheduler, persistent registry or general classifier is warranted. Deterministic failure-path proof plus one real withheld launch directly covers the named delivery risks without claiming general agent compliance.

Selected Stage 1: isolated, required for automatic first delivery. No Stage 1 or Stage 2 assessment has occurred. The controlling plan has no explicit reviewer choice; current owner Direction has not selected a reviewer. Read-only `session-handoff.mjs profile --kind change` resolves reviewer/default through planner to `claude-bridge/claude-opus-5-5` low, validates it in pi-reviewer inventory, setting always-ask. Configured read-only profile/bridge check passed. No escalation is recommended: no repeated unresolved review issue or evidence requiring it has arisen. The owner must confirm this local launch or choose external; the earlier two effect grants do not cover it.

Checkpoint decision: automatic review, mutation owner Execute, prefix/message `execute: deliver configurable recoverable session handoffs`. No substantive review or remote reliance has yet used the delivery identity. Preserve this working checkpoint while approval is pending; keep this exact review-only entry as explicit pending record dirt in the same run, with no interim commit or amendment. Before later checkpointing apply Operations again. No acceptance, completion or push authority is inferred.

Communication rewrite reconciliation: owner-facing target was the delivery summary and reviewer approval question. Rewrote a phase-heavy handoff as “all tasks complete; approve one read-only reviewer” followed by the exact pair, ten-minute cleanup/post-check and external alternative. Retained task counts, checkpoint, pending independent review/Human Acceptance, consumed smoke grant and untracked-report boundary. No unresolved meaning; the rewrite grants no launch approval.

## Change Review Stage 1 and Stage 2

Owner confirmed the local reviewer launch with “Yes” and supplied the screenshot question as Feedback Item 1. Launched once through the shared helper, reviewer/default `pi-reviewer` / `claude-bridge/claude-opus-5-5` / low; session `d5f8b018-f682-44e2-967c-d8f142dd194b`, delivery `27800dbc`, diff base `899d602b`. Result [complete Stage 1 return](evidence/change-review-stage1.json) is labelled `paseo-session: contained (pi-reviewer)`. Requested and observed identities match; cleanup true, repository post-check completed. The post-check cannot detect pushes or writes outside this worktree or changes to other branches/worktrees/stash. No partial result was admitted, no repeat reviewer was launched.

The reviewer inspected completeness, correctness and coherence against D1–D5, the deltas and delivery. No blocking material defect was found. Stage 2 dispositions are in findings.md: the evidence-only surfaces are explicitly planned, and the feature question is advisory rather than activation permission. Presiding source inspection corrected one uncertainty: upstream profiles do have thinkingOptionId despite the screenshot not showing it. Their lack of the reviewed repository merge/workflow/approval contract still means they are not a drop-in replacement. Installed run source exposes no --profile; no broader API absence is inferred. Daemon-global prompt injection is supported by source; persisted prompt is empty, effective runtime scope was not independently experimentally established.

Independent delta applicability: OpenSpec 1.14.1 Show inventory has 35 operations: governed-work 17 ADDED / 8 MODIFIED / 1 REMOVED; governed-review 3 ADDED / 5 MODIFIED; plan-review 1 MODIFIED. Every MODIFIED/REMOVED name resolves uniquely in current accepted specs, every ADDED name is absent, and all accepted scenario names for each MODIFIED owner remain present. Direct meaning comparison retains the explicit replacement of no-model-selection with owner roles/approval, fixed title-only recovery, identity-before-send and reviewer escalation judgment. No accepted spec was edited. skip_specs remains absent, consistent with the changed behavior and three deltas.

AE1–AE8 retain the recorded deterministic, fast and integration results and their limits. AE9 remains the single withheld lifecycle observation, not retry proof. The successful isolated reviewer adds real integration evidence for the newly shared review launch/selection/cleanup path, not general reviewer reliability. The inspected documents cover the canonical Model roles owner, affected launch/reviewer entry points, skills, upgrade note and testing guide without duplicating the ladder. Test fixtures protect approval and duplicate-session risks; no new proof framework or persistent state was added. The implementation is the smallest reviewed two-file/fixed-merge/shared-launch design; cap-only or stop-only alternatives omit confirmed outcomes.

Result: delivery stable for Human Acceptance 1, with no blocking findings and no remaining execution tasks. HA1 remains pending: owner must read the managed default, Model roles and launch rule and confirm intended roles, tiers, settings and approval behavior. Change Complete is not entered and no archive/integration/push is authorized by this result.

Checkpoint action: Stage 1 substantively relied on `27800dbc`; preserve it. Create one terminal automatic-review record successor, retaining `execute: deliver configurable recoverable session handoffs`, with only evidence.md, findings.md and the complete Stage 1 JSON. This includes the pending Preflight entry from the same run. No amendment or publication. Historical untracked round-6 report remains excluded and unchanged.

Same-context rewrite: targets are findings.md dispositions, this review result and the owner-facing feature answer/HA1 request. Replaced blanket “Paseo profiles cannot support thinking” with the verified schema fact; separated current delivery recommendation from possible future adapter work. Rewrote “tools contradict OSGK” as a scope-specific permission/containment choice, not a universal ban. Preserved source/version limits, global-prompt caution, no activation authority, exact reviewer result and explicit pending acceptance. No unresolved protected meaning or missing disposition remains.

## Correction delivery — Task 6.1 / Automated Evidence 10

Mapped `stage-1-review` directly to planner and removed the redundant reviewer role. Existing helpers already select by workflow, so no helper change was needed. Updated shipped-file, tier, cycle and duplicate-overlay tests and current consumer wording; historical records are unchanged. `node --test tests/session-handoff.test.mjs`: 34 passed. `grep -rn "reviewer role\|role: planner" .openspec-kit .agents/skills`: only worker extraordinary reference remains. Scope: local deterministic tests, no live launch. Existing AE9 remains valid because the selected default pair is unchanged.

## Correction delivery — Task 6.2 / Automated Evidence 11

Claim: preserve every existing workspace rule while making the execution path easier to follow. Compared the complete `236a61cc` document with the revision, not just keyword presence. Word count: 3506 → 3495 (11 fewer), despite the new approved fresh-session rule and isolation clarification. Pre-edit incoming links were inventoried with `rg -n 'harness-workspaces.md#' --glob '*.md' --hidden -g '!.git'`; all 14 original heading anchors remain. A set comparison of normalized old/new headings confirms retention. `git diff --check` passes. This establishes structural compatibility, not owner comprehension or Human Acceptance.

### Rule-by-rule old-to-new map

Unchanged sections retain every sentence in place: Classify target placement; Isolated roadmap workspace (steps 1–5); Paseo workspace provisioning introduction; Bounded launch recovery (inventory, marker/cap, candidate inspection, stop cases, source-qualified retry, immutable request, no send retry and attempt records); Work transitions inside a stage (task approval, explicit pair, source reference, helper requirement and offered direct-launch procedure); Workspace naming and duplicate primary records; Completion and retained workspaces; Supported observations and limits. Commands and packet schemas remain unchanged.

| Old section / normative sentence or clause | New location / treatment |
| --- | --- |
| One project: single project, primary path/name, public inventory, membership/cwd, project ID, reuse-only launches | Resolve project membership, first paragraph; all clauses retained. |
| Missing project: approved one create, path/name check, failure/ambiguity read-only/no retry | Resolve project membership, second paragraph. |
| Duplicate project/workspace: stop, report/manual handoff, no merge/delete/archive; separate title/archive rules; Linux enforcement | Same paragraph, final sentences. |
| Operations repository/branch/checkpoint/worktrees/occupancy prerequisite | Select the provisioning route introduction. |
| Exact workspace reuse without comparison-base gate | Table row 1. |
| Absent branch/path and local-default checkpoint prerequisites | Table row 2 and unchanged branch-off command. |
| Existing unoccupied branch at checkpoint; checkout-branch/no base | Table row 3 and unchanged command explanation. |
| Registered foreign checkout: no attach/second checkout, preserve ownership/history, native route or limitation | Table row 4. |
| No deletion/recreation, suffix or comparison repair | Sentence immediately below table. |
| Existing checkout identity/checkpoint and inaccurate comparison metadata; use Git | Unchanged paragraph following create command. |
| Launcher resolution, native platform invocation, helper precheck | Run and verify the transition, first paragraph unchanged. |
| Initiate verify-session/ready-for-scaffold, absent branch/default proof, apply/no-apply, no substitute worktree/scaffold/launch, native route and terminal continuation | Same subsection, unchanged second paragraph. |
| Transfer-before-placement, eligible provision/reuse, stop after handoff, foreign/native/roadmap exceptions | Same subsection, unchanged third paragraph. |
| Destination startup/PASEO_AGENT_CWD equality, no command-cwd substitute, read-only verification | Same subsection, unchanged fourth paragraph. |
| One-create reconciliation ≤120 seconds, unique canonical branch/checkpoint, route-specific base metadata, no repair/retry after uncertainty | Same subsection, unchanged fifth paragraph. |
| No-create fresh eligibility; one copyable bounded owner command; unresolved result ineligible; no invented syntax | Return a manual continuation, first paragraph unchanged. |
| Manual syntax/postconditions, no base for existing branch, no attachment | Return a manual continuation, second paragraph opening. |
| End provisioning; no launch/model/wait; exact workspace startup and complete same-response continuation with authority/evidence/fresh placement | Same paragraph; all continuation fields retained, no deferral. |
| Model roles: managed default/project overlay, only file read, no authority; version/maps/default/tiers/references/inventory | Configure and resolve a role, opening paragraphs unchanged. |
| Overlay replaces setting/workflows/whole tiers only; added role default; empty workflows; duplicate mappings; malformed cases/report/ask/no silent ignore | Merge and validate list, bullets 1–4 respectively. |
| Lifecycle mapping/work explicit pair/planner absent extraordinary tier | Closing mapping paragraph; reviewer indirection intentionally removed under 6.1. |
| Approval table, explicit choice precedence, escalation approval, reviewer precedence/external alternative/unusable fallback and read-only profile commands | Confirm the launch, retained; planner replaces reviewer under 6.1. |
| Launch approval sources, always-ask, no/silence/manual | Owner-approved session launch step 1, shortened and linked to canonical Model roles. |
| Project/workspace, Linux-local limitation/manual fallback, no create at launch | Step 2 unchanged. |
| Pi unless explicitly selected provider, never pi-reviewer; pair/approval/unmapped question; no provider default | Step 3; question detail and isolated-review route remain canonical in Model roles and review rules rather than duplicated. |
| One helper command, derived identity, strict routing packet/source-session requirements/feedback | Step 4 unchanged. |
| Bounded recovery, observed identity before private packet, no cwd/new-workspace/remote, detach, short report, no rename | Step 5 unchanged. |
| Failed start/identity/send manual packet and attempts; no extra retry; receiver admission; one-handoff authority | Step 6 unchanged. |
| Helper operations, manual no effects, start/profile-only Paseo, review finish/lifecycle detach, adoption/no registry/orchestration | Closing operations paragraph unchanged. |

Intentional approved additions, not equivalence claims: owner-facing summary; roles select only model/reasoning while review rules own isolation/frozen packet; fresh-session entries and same-session Update/follow-up Plan Review rule from Task 7.2. No other normative removal or meaning change was found.

### Execution-owned writing reconciliation

Invoked same-context rewrite for the actual revised harness document, isolated-review wording, model-role comments, Plan Review wording, Change Review acceptance-launch paragraph, Change Update transfer paragraph and this evidence entry. Audience: owners and executing agents following workspace and correction handoffs. Reorganized the provisioning path into resolve/select/run/return, rewrote branch prose into a table, replaced repeated selection instructions with canonical links, and shortened the continuation and approval paragraphs. Compared the candidate against the source clause by clause using the map above. Consumer substitutions and machine identifiers were substantially retained because their precise role/provider distinction matters. Evidence prose was shortened to claims, checks and limits. No unresolved meaning remains; Human Acceptance is still pending.

## Correction delivery — Task 6.3 / Automated Evidence 8, 10, 11

`./osgk-test`: 87/87 passed on the integrated correction. `openspec validate configurable-recoverable-session-handoffs --strict`: valid. `git diff --check`: clean. Focused helper tests: 35/35 passed. No real launch repeated: AE9's requested and observed planner default pair is unaffected. Existing AE1–7 claims remain supported by the regression; earlier source-qualified retry limitations are unchanged.

## Correction delivery — Task 7.1 / Automated Evidence 12

Removed Change Update from lifecycle entries and mapped Change Complete to worker. Focused tests prove `lifecycle-entry-unknown`, a manual handoff and zero Paseo calls for Update; the shipped worker workflows are Execute and Complete, with identical resolution at every tier (including absent extraordinary pair). `node --test tests/session-handoff.test.mjs`: 35/35 passed. No live launch is needed or performed.

## Correction delivery — Task 7.2

Delivered D5 fresh-session entries in the canonical launch section, with Update and following Plan Review retained in the Stage 2 session and isolated Stage 1 preserved. Change Update transfer now returns a manual handoff; Change Review offers Complete through the approval-gated worker route after acceptance. `grep -n "Change Update" .openspec-kit/standards/harness-workspaces.md` identifies only the prohibition/same-session rule, not a launch route. Compared against the fresh-session `governed-work` requirement and Feedback Item 3; the AE11 map explicitly treats these as approved additions.

## Correction delivery — Task 7.3 / Automated Evidence 8, 12

Final integrated `./osgk-test`: 87/87 passed; strict validation: valid; `git diff --check`: clean. No live launch, remote host action, publication, acceptance or accepted-spec edit. Plan-relative baseline/challenge/reconcile: direct workflow mapping and one entry-set removal fully satisfy the correction; existing selection code already handles both, so no new module, state, abstraction or coordination was added. Focused tests protect overlay collisions, tier identity and refusal-before-effects. The document table and canonical links replace duplicated explanation without dropping safeguards.

Execution scope packet: Tasks 6.1–6.3 and 7.1–7.3 complete. Changed paths are the model-role default, lifecycle entry set, helper tests, harness/isolated-review standards, Plan Review/Change Review/Change Update skills, and this change's tasks/evidence. AE10–12 are newly established; AE8 rerun; AE1–7 regression retained and AE9 reused because default pair and launch mechanics did not change. Human Acceptance 1 remains pending. No plan, delta, roadmap or historical review record changed. Return automatically to bounded Change Review Preflight against reviewed base `236a61cc`.

## Correction Change Review — automatic bounded return

Preflight: frozen Execute result `84fdb72a5b81d43a291993fdbe4d30cd9abdefd1`, correction run base `236a61cc`, prior independently reviewed delivery `27800dbc` and terminal review `d04f4ab4`. Feedback Items 2–3 and Plan Review rounds 7–8 authorize the changed meaning. Exact branch/worktree and actual-session placement reverified at delivery tip; clean tree. Fresh OpenSpec 1.14.1 preflight, Status and Apply passed; ledger 20/20, no remaining or blocked task. Provenance automatic; coverage bounded; context-integrated Stage 1. Scope is enumerated by the Execute packet and ten-path diff. Risks are workflow selection and prose preservation; changes are reversible local configuration/entry-set/document edits. No launch algorithm, permission, dependency or persistent state changes; uncertainty is limited to owner comprehension and unperformed acceptance. Direct deterministic tests and clause comparison are sufficient; another isolated review or real launch would not address a newly invalidated claim.

Stage 1: compared all changed surfaces with D2/D5, Tasks 6–7 and Feedback Items 2–3. Completeness: 20/20 tasks and all correction requirements delivered. Correctness: shipped planner/worker mappings, overlay collision refusal, all-tier equivalence, Update refusal/manual packet/no command, and existing review dispatch pass. Coherence: existing workflow-based resolution is reused without unnecessary helper edits or abstractions. Read the rewritten procedural path and affected consumers against the AE11 clause map; original anchors and authority, recovery, transfer and isolation safeguards remain. Complete original-document sections explicitly retained in the map were compared for unchanged content. The 11-word reduction is modest but the table/subheadings and canonical links remove navigation duplication without weakening rules. No blocking finding.

Evidence disposition: AE1–7 retained and their focused regression passes; AE8 independently rerun (87/87 repository tests, strict validation valid); AE9 retained from its original real launch because pair and launch mechanism are unchanged, not represented as repeated. AE10–12 independently checked through test/source inspection and the focused 35/35 suite. AE11 structural checks and direct clause assessment support preservation, not Human Acceptance. No external evidence was promoted into new local launch proof.

Archive applicability: `openspec show configurable-recoverable-session-handoffs --json --deltas-only` under 1.14.1 reports 37 operations. Compared accepted counterpart and complete scenario-name inventories for all 14 MODIFIED requirements: no missing owner or omitted scenario. The two correction additions and renamed planner-role addition have the reviewed intent; no delta changed during execution. Strict validation passes. Earlier reported integration rehearsal conflict is not waived: Change Complete must resolve its own integration guard, and this review does not claim a successful merge rehearsal.

Stage 2: Feedback Items 2–3 corrections are resolved; no additional correction or plan change selected. Stable for Human Acceptance 1, not accepted or complete. Remaining authorized execution tasks: none; blocked tasks: none. No safe execution work remains. Owner must read the shipped default and canonical Model roles/launch rule and confirm roles, tiers, settings, same-session correction behavior and approvals; alternatively identify a concrete correction. No launch, archive, integration or publication occurred.

Checkpoint action: automatic review of Execute-owned correction; `84fdb72a` with message `execute: simplify model roles and correct fresh-session entries` has now been substantively reviewed and must remain immutable. Create one linked terminal record successor with the same Execute prefix/message, limited to evidence.md and findings.md. No publication. The successor records review only; it does not alter delivery meaning.

Review communication rewrite: audience is the owner deciding HA1. Replaced a workflow-heavy approval description with “Corrections are implemented and reviewed; please confirm the intended roles and handoff rules.” Retained exact task/test results, paths, pending acceptance, integration limitation and no-launch boundary. The record was rewritten into baseline, checks, evidence disposition and owner decision; commands/identifiers retained for precision. No unresolved wording or new meaning.

## Task 8.4 — main integration

Merged `origin/main` `ad73c748498c8e4f186cb9cfa273919b34082136` into reviewed base `9e59b31e`; merge checkpoint `41a656ce5effa5c71690d171dec557403acc10f6`. The four expected conflicts preserve Model roles plus flagged-result usability decisions in both review skills, selection/attempts plus the warning-result condition in `review.mjs`, and bounded recovery plus “one final advisory result” in the profile standard. Accepted specs came from main unchanged by hand. No additional conflicts or effects.

AE8: `./osgk-test` passed (88/88); strict validation passed. Ordinary owned diff whitespace checks passed. The staged merge comparison reported whitespace in immutable main archive logs; those inherited captures were preserved. The practice archive first reported whitespace in the captured round-6 reviewer response at lines 17 and 29. [Raw result](evidence/task84-rehearsal-raw.json). Repeating with the exact `--preserved-evidence openspec/changes/configurable-recoverable-session-handoffs/evidence/plan-review-r6-stage1.md` passed under Operations’ bounded policy: raw Git remains status 2, both findings are `preserved-evidence`, identical source/destination blob `1c0e50aaf3a234a17fc3fdfb3afbc9184b5e6367`. [Full policy result, mappings and identities](evidence/task84-rehearsal-preserved.json). No capture bytes changed. This proves disposable archive/integration feasibility, not real archive or acceptance.

Rewrite reconciliation: review-skill conflict sentences and profile recovery sentence were compared with shorter alternatives. Required canonical links and the exact usability/recovery conditions were retained; “valid final” was simplified to “final” so the new usability decision remains authoritative. This entry was shortened to results, conflict choices and the whitespace limitation. No protected choice was reopened.

## Task 8.1 — consequence-based session routing (AE13, AE11)

Read `harness-workspaces.md` Owner-approved session launch, Change Review Preflight/Stage 2, and Execute step 11/stop text against the three routing requirements in the reviewed governed-work delta. Initiate/Update keep Plan Review; Execute keeps Change Review Preflight and bounded review/delivery fixes; only isolation or a planning consequence moves that review to a planner. The review record carries automatic provenance, coverage, Stage 1 selection and move reason across the checkpoint; no free helper packet text or human-entry reclassification. Existing same-context remediation and Update authority are preserved.

AE11 intentional-change map addition: old fresh-session offer for Plan Review from Initiate → same-session Plan Review, isolated Stage 1 only; old Change Review-from-Execute offer → Execute-session Preflight and conditional planner continuation; old unconditional no-replacement sentence in Change Review → explicit canonical planner-continuation route, without reviewer workspace creation. Existing anchors and other launch/recovery safeguards retained.

Same-context rewrite: targets were the canonical launch-entry paragraphs, Review Preflight and planning-consequence passage, and Execute continuation/stop sentences. For agents following the lifecycle, reordered each around the actual next action: stay, record/checkpoint, then move if qualified. Replaced phase-based offers with concrete conditions and kept identifiers, canonical links, provenance and authority restrictions. All targets materially simplified except Execute's short stop sentence, whose precise session condition was substantially retained after comparison. Direct read-through supports AE13 within these files; no helper behavior or live launch claim.

## Task 8.2 — transitions continue authorized work (AE13)

Revised the canonical automatic-handoff paragraph in `workflow-rules.md` and its summary in `templates/agents-block.md`. The owning review still controls Preflight and Stage 1 selection; a session move does not end authorized work; required launch yes is the only question; decline/unavailability returns the complete manual handoff. Read both against the governed-transition requirement. Ran `node .openspec-kit/bin/generate-agent-action-catalog.mjs` and `--check`: generated `AGENTS.md` and catalog projections match their sources. `git diff --check` passed.

Rewrite reconciliation: for agents deciding whether to continue, split the canonical paragraph into lifecycle ownership and session movement, replacing “same turn” with the concrete continuation and approval conditions. The template uses one concise summary and preserves the other continuation stops. Both targets materially simplified; generated copies were regenerated, not independently authored. No review-selection or launch-approval threshold changed.

## Task 8.3 — final regression and scope reconciliation

AE8: `./osgk-test` passed 88/88 after Tasks 8.1–8.2; strict OpenSpec validation passed; generator `--check` and `git diff --check` passed. AE11 intentional changes are mapped in Task 8.1 above. AE13 final read-through covered `harness-workspaces.md`, `workflow-rules.md`, `templates/agents-block.md`, generated `AGENTS.md` and `docs/generated/governance-actions.html`, plus Execute and Change Review skills. Each reflects its canonical owner and the reviewed transition/session conditions. Generated copies were compared by the generator, not hand-edited.

BASELINE → CHALLENGE → RECONCILE: the smallest complete result is these canonical routing paragraphs and thin lifecycle consumers; no helper mechanism, new state, tests or launch were needed. Retained existing role/approval/recovery/isolation safeguards. AE1–7, AE9–12 remain applicable except the intentionally superseded routing claims in AE11; main’s review-result safeguards were combined and regression-tested. No acceptance, real archive, push, Windows work or session launch performed. Revised evidence entries were rewritten to separate observed results from limitations and future acceptance; exact commands, labels and immutable captures retained.

## Change Review — Task 8 correction

Reviewed delivery `330d9983` with automatic provenance and bounded, context-integrated coverage; factor evidence and resolution are in `findings.md`. Fresh runtime preflight (OpenSpec 1.14.1), Status and Apply confirm qualified placement and 24/24 completion. Review reran `node --test tests/session-handoff.test.mjs`: 36/36 pass; strict validation, generator `--check`, owned diff whitespace check pass. Reused the post-correction 88/88 repository run and exact archive rehearsal policy report; no code or assumptions changed after those observations. AE13 is supported within inspected procedural conditions, not proof of a live planner transfer. AE9 retains its historical real-launch scope and was not repeated. No new delta was edited during execution/review; archive sync remains for Completion.

Review rewrite reconciliation: for the owner, lead with correction resolved and Human Acceptance pending rather than internal phases. For future agents, the review record keeps exact baselines, boundedness factors, inspected surfaces and evidence limitations; wording was shortened without dropping provenance or pending acceptance. The final acceptance request retains the exact Human Acceptance 1 scope (default roles, Model roles, launch rule and approval behavior). All review-writing targets reconciled; no unresolved meaning or correction authority is inferred.

## Human Acceptance 1

Owner words: "yes, and i approve HA and completion for this change." Accepted at reviewed delivery `74df50fb`: the shipped model-role default, the *Model roles* section and the launch rule with its approval behavior. Before accepting, the owner asked whether more live tests were needed; the review answered that AE1–AE13 cover the delivered mechanism, and that agent judgment in routing is best observed through use. The owner's documentation-structure feedback on `harness-workspaces.md` was routed to Improvement Capture in a separate session on the main checkout (Paseo agent `b73f2e95`), outside this change's scope. A first launch attempt (agent `5037ca5b`) started in this change's worktree because `--cwd` did not override the caller's workspace. It was stopped immediately; the worktree remained clean at `74df50fb`. The owner also approved Change Complete. The Change Complete launch is offered separately under `always-ask`.

## Change Complete — archive rehearsal

Accepted checkpoint **A** is `57216984afa7306a00bd9496b787bd53d8914bc3`; qualified integration target **T** is `24cfd1919e5b67abeb0a1d2215eb1b889a41354f`. The change is standalone, so roadmap status preparation is not applicable and no roadmap file was supplied. Current default drift affects only improvement packets and does not alter this change’s accepted result, specifications, archive links, or executable dependencies. No incoming repository reference or executable dependency requires the retiring active-change path.

The mandatory rehearsal command used the exact preserved capture `openspec/changes/configurable-recoverable-session-handoffs/evidence/plan-review-r6-stage1.md` and returned `status: passed`, `paths: []`, `detail: null`. `synchronized-specs` returned raw status 0. `prospective-integration` returned raw status 2 for trailing whitespace at archived lines 17 and 29. Both findings are `preserved-evidence`: source and destination blob are exactly `1c0e50aaf3a234a17fc3fdfb3afbc9184b5e6367`, proven from A. No capture bytes changed. The projected integration tree is `02e61881f65156a035c05e39a38218faa5aa9591`. Under the bounded completion whitespace policy, the rehearsal result is passed; the raw Git result is not represented as clean or waived.

Direct delta applicability remains satisfied under OpenSpec 1.14.1: all 37 operations retain their reviewed accepted owners and complete scenario sets, strict validation passes, and default drift since the accepted main import does not touch accepted specifications. The archive is expected to synchronize `governed-work`, `governed-review`, and `plan-review`; no capability retirement is planned.

## Change Complete — archive transaction

The real OpenSpec archive command ran exactly once and returned structured success. It archived this change as `2026-10-16-configurable-recoverable-session-handoffs`, updated accepted specifications, and reported 25 added, 14 modified, 1 removed, and 0 renamed requirements. The active change path is absent; the archived payload is present at `openspec/changes/archive/2026-10-16-configurable-recoverable-session-handoffs/`. Strict validation passes for all 24 accepted specifications.

The precomputed archive-position link updates were applied only in `proposal.md`: the launch-rule link now reaches the repository-root Kit standard, the prior archived change uses its sibling archive path, and the adopted improvement link now reaches the repository-root improvement archive. All other internal links remain valid from their archived source positions. No incoming repository link or executable dependency required an update.

## Change Complete — strategy reconciliation input

The change’s recorded origin is standalone, so Completion makes no roadmap Status edit. The latest verified published strategy at **T** nevertheless maps this change to item 1 of `owner-configured-models-toward-automated-lifecycle-handoffs`. That item still says the change is in Plan Review, and items 2 and 3 depend on item 1 being accepted. The accepted delivery therefore has a material roadmap consequence: after completion and integration, Roadmap Develop must reconcile item 1 with the archived accepted change and reassess only the stated dependency/sequence consequences. This pending strategy input is separate from the completion write set; it does not select or initiate item 2, archive the objective, or authorize publication.
