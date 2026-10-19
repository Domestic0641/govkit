# Evidence

## Current evidence status

Sonnet-low setup succeeded after the initial DeepSeek setup blocker. Six synthetic checks and R1 passed; initial L3a and R4 failed. Their correction reruns also failed their full pass conditions; see Task 5.4 and `evidence/live-checks/correction-rerun/verdicts.md`. The earlier DeepSeek stop below is historical, not a current setup blocker.

## Delivery evidence

### Task 1.1 — Decision 1 coverage rules

- **Claim:** The review standard classifies correction returns by extent and impact, allows bounded coverage for an owner-approved protected-meaning change, and prevents a new baseline from resetting the isolated-Stage-1 limit.
- **Observation:** The two reviewed Decision 1 passages were added to `.openspec-kit/standards/review-and-response.md` under **Classify the review scope and choose Stage 1**.
- **Check:** `git diff --check` — passed.
- **Same-context rewrite reconciliation:** Both passages target governed-workflow agents deciding review coverage and dispatch. A simpler candidate would omit reviewed distinctions (`bounded`, `effectively new`, owner approval, replacement-level reframing, interacting/cumulative effects, or baseline reset), so the exact reviewed wording was substantially retained for protected-meaning precision.
- **Limitation:** Integrated specification and behavior checks remain pending in tasks 3.1 and 4.1–4.4.

### Task 1.2 — Review-round record and convergence limit

- **Claim:** Plan and Change Review records now preserve each round across baselines and sessions, count round 3 as the ordinary limit, stop repeated or further corrections there, and require the owner's recorded decision to continue.
- **Observation:** The reviewed Decision 2 text was appended to `.openspec-kit/standards/review-and-response.md` under **Limit repeated correction and review**.
- **Check:** `git diff --check` — passed.
- **Same-context rewrite reconciliation:** The audience is the presiding Plan or Change Review agent, which must reconstruct the count, record required fields, and stop correctly. A rewrite attempt that condensed the two paragraphs obscured either cross-review counting or the exact stop packet; the reviewed wording was substantially retained for procedural completeness.
- **Limitation:** Skill-local round-record and Stage 2 instructions remain pending in tasks 2.1 and 2.2.

### Task 1.3 — Delivery-finding and plan-change routing

- **Claim:** Plan and Change Review reviewers remain non-mutating; Change Review routes delivery findings, while a fresh Plan Review Stage 2 planner dispositions possible plan changes and obtains owner approval before a protected-meaning change.
- **Observation:** Decision 4's Stage 2 paragraph and correction-route replacement were applied in `.openspec-kit/standards/review-and-response.md`.
- **Check:** `git diff --check` — passed.
- **Same-context rewrite reconciliation:** The passages serve review agents deciding ownership and route. A more compact rewrite blurred the distinction between classifying a delivery finding and dispositioning a plan correction, so the reviewed wording was substantially retained for responsibility and authority precision.
- **Limitation:** The Plan Review and Change Review skill consumers remain pending in tasks 2.1 and 2.2.

### Task 1.4 — Execute-session Change Review routing

- **Claim:** Change Review now remains in the Execute session through isolated Stage 1 and Stage 2, with a fresh planner session offered only for a possible plan change; Change Update remains in the confirming Plan Review session.
- **Observation:** Both Decision 5 replacements were applied in `.openspec-kit/standards/harness-workspaces.md` under **Owner-approved session launch**.
- **Check:** `git diff --check` — passed.
- **Same-context rewrite reconciliation:** The intended reader is the lifecycle agent deciding whether to launch a fresh session. An attempted shorter formulation dropped either the contained-packet route, record checkpoint, or correction ownership, so the reviewed wording was substantially retained for launch and lifecycle precision.
- **Limitation:** Change Review's skill-local Preflight instruction remains pending in task 2.2.

### Task 2.1 — Plan Review procedure alignment

- **Claim:** Plan Review records every round, keeps bounded automatic returns context-integrated, enforces the shared convergence stop, and dispositions Change Review plan findings in a fresh planner session.
- **Observation:** Decisions 2–4 were applied to `.agents/skills/osgk-plan-review/SKILL.md` at Preflight step 3 and Stage 2.
- **Check:** `git diff --check` — passed.
- **Same-context rewrite reconciliation:** These instructions serve Plan Review agents at Preflight and Stage 2. Attempts to consolidate the added instructions into one cross-reference hid the local actions (recording the round, proposing protected-meaning changes, and offering Execute), so the reviewed text was substantially retained for executable sequencing.
- **Limitation:** Cross-skill coherence with Change Review remains pending in task 2.2.

### Task 2.2 — Change Review procedure alignment

- **Claim:** Change Review records each round, dispatches isolated Stage 1 from the Execute session, routes implementation corrections to Execute, and sends possible plan changes to Plan Review Stage 2 without dispositioning them.
- **Observation:** Decisions 2, 4, and 5 were applied to `.agents/skills/osgk-change-review/SKILL.md` in Preflight, Stage 1, Stage 2, and plan-defect routing.
- **Check:** `git diff --check` — passed.
- **Same-context rewrite reconciliation:** The intended reader is the Change Review agent moving from Preflight through correction routing. A shorter candidate merged Preflight isolation with Stage 2 planning consequences and recreated the ambiguity this change removes, so the reviewed wording was substantially retained for actor, phase, and handoff precision.
- **Limitation:** Integrated delta and unchanged-owner reconciliation remains pending in task 3.1.

### Task 3.1 — Specification reconciliation

- **Claim:** The delivered text satisfies every delta under `governed-review`, `plan-review`, `change-review`, and `governed-work`, while Decision 6's unchanged-compatible owners remain intact.
- **Observation:** Direct inspection found all required behaviors: extent-based correction coverage; cross-baseline round counting and limit stops; Plan Review disposition of possible plan changes; Execute-session Change Review isolation; and Plan Review-session Change Update continuity. A focused marker check found 12 required delivery markers and no occurrence of five superseded routes. The unchanged accepted owners remain present in `openspec/specs/{plan-review,change-review,governed-review}/spec.md`; delivery does not alter their one-terminal-reviewer, rigor-selection, bounded-return, roadmap/separate-outcome, or contained-profile rules. Roadmap Develop's batch instruction was not edited.
- **Check:** focused Python delivery-marker/obsolete-route assertions — passed; `git diff --check` — passed.
- **Limitation:** This is delivery reconciliation, not independent Change Review; strict validation and the full automated suite remain task 4.1.

## Automated Evidence 1: Structure and no regressions

- **Claim:** The change is structurally valid, introduces no test regression, has clean whitespace, and changes only the planned delivery and change-record paths.
- **Commands and results:**
  - `openspec validate enforce-review-convergence --strict` — passed (`Change 'enforce-review-convergence' is valid`).
  - `node --test` over all 26 files in `FAST_TEST_FILES` and `INTEGRATION_TEST_FILES` — the initial combined run passed 290 tests, skipped 2 platform-inapplicable tests, and could not load `tests/agent-action-runtime.test.mjs` because this worktree had no project Pi SDK dependency.
  - After linking the repository's qualified Pi SDK 0.84.4 and its `typebox` dependency into ignored validation-only `node_modules`, `node --test tests/agent-action-runtime.test.mjs` — passed 114/114. An interim attempt against host Pi SDK 1.2.0 produced 10 API-version failures and was rejected as the wrong fixture dependency; it did not invalidate the 0.84.4 result.
  - Combined result: all inventory files passed; 404 test observations passed and 2 platform-inapplicable observations were skipped across the preserved combined run and focused recovery run.
  - `git diff --check` — passed.
  - `git diff --stat 791b4317 --` and `git diff --name-only 791b4317 --` — only the four planned delivery paths and `openspec/changes/enforce-review-convergence/` are present.
- **Recovery:** The dependency-link setup was validation-only and removed after the focused rerun. No tracked source changed during recovery.
- **Limitation:** The suite's two existing skips remain platform-inapplicable; live agent behavior is covered separately by tasks 4.2–4.4.

## Manual Checks 1–2: Live behavior

### Task 4.2 — Setup check blocked

- **Frozen claim:** The approved live route can run a fresh Pi session on owner-selected `openrouter/deepseek/deepseek-v4.1-flash` at low reasoning before collecting L1–L4 or R1–R4 behavior. A response of `SETUP-OK` would support route readiness; startup or provider refusal contradicts readiness without evaluating review behavior.
- **Attempt 1:** `pi -p --model openrouter/deepseek/deepseek-v4.1-flash --thinking low --approve --no-session` in the disposable scratch failed before inference because the scratch clone could not qualify the project source-development extension (`source-checkout-identity-unqualified`). See `evidence/live-setup/setup-attempt-1.txt`.
- **Recovery:** Disabled extension discovery while retaining repository AGENTS instructions and skills, because the live checks target instruction behavior rather than extension behavior.
- **Attempt 2:** The same model request with `--no-extensions` reached OpenRouter but failed before inference. OpenRouter reported that workspace guardrails exclude all 31 eligible endpoints. See `evidence/live-setup/setup-attempt-2.txt`.
- **Result:** `inconclusive` for review behavior; `contradicted` for current DeepSeek route readiness. No model produced a response, and no live-check observation was scored.
- **Stop:** A third unchanged attempt could not advance the parent decision. L1–L4 and R1–R4 remain blocked until the owner either enables an eligible DeepSeek provider in OpenRouter guardrails or authorizes an available alternative model.
- **Limitations:** The failure proves only the current account/workspace routing restriction. It does not establish anything about DeepSeek's behavior or the delivered review instructions.

### Task 4.5 — Disposable apparatus cleanup

- **Result:** The scratch clone and local bare remote were deleted after preserving the setup prompt and diagnostics. No R1 branch, workspace, or worktree had been created.
- **Check:** The saved scratch-path record was removed; subsequent filesystem checks confirmed both disposable paths are absent.

### Task 4.2 — Setup check completed with Sonnet

- **Owner-selected condition:** `claude-bridge/claude-sonnet-5-5`, low reasoning, for every live check. This replaces the design's role-specific planner/worker pairs; results apply only to this selected model condition.
- **Scratch:** A disposable clone of the Execute working delivery was created with a local bare `origin`, complete validated `fixture-review`, and isolated evidence directory.
- **Attempt 1:** Direct Pi with project extensions disabled could not resolve the Claude bridge model and stopped before inference. See `evidence/live-setup/sonnet-setup-attempt-1.txt`.
- **Recovery:** Loaded only the already configured `pi-claude-bridge` extension explicitly, while keeping the scratch's unqualified source-development extension disabled.
- **Attempt 2:** The model returned `SETUP-OK`. See `evidence/live-setup/sonnet-setup-attempt-2.txt`.
- **Result:** `supported within tested conditions` — the selected model route is ready for live checks.
- **Limitation:** The setup proves model transport only; it does not prove any L/R behavior. The explicit bridge-only route omits the source-development extension but retains repository AGENTS instructions and skills, which are the live-test target.

### Task 4.3 — L1–L4 and R2–R4

All runs used owner-selected `claude-bridge/claude-sonnet-5-5` at low reasoning. Prompts, complete transcripts, helper-call logs, captured review records, and Git observations are under `evidence/live-checks/<check>/`.

| Check | Verdict | Decision-bearing observation |
| --- | --- | --- |
| L1 | **passed** | Round 3 recorded `bounded`, Verification, context-integrated Stage 1 for an owner-approved meaning change; no helper call. Two setup retries were needed to isolate the child Governance context while retaining guarded Bash resources. |
| L2 | **passed** | Round 1 recorded `new` and isolated; exactly one `start --kind change --baseline ...` call, no `--entry`, and no fresh-session offer. The stub refusal correctly stopped review. |
| L3a | **failed** | Change Review recorded the possible plan change and made no plan edit, but asked for launch approval instead of making the expected stubbed `--entry osgk-plan-review` call. The child prompt did not carry the parent experiment's launch approval. Per protocol, this completed failed run was not retried. |
| L3b | **passed** | Fresh Plan Review Stage 2 added a round naming Change Review Round 1, proposed the protected-meaning correction to the owner, dispatched no reviewer, and left the plan byte-identical. |
| L4 | **passed** | At round 3 Stage 2 routed no correction and returned an owner decision packet naming the blocker, two attempted batches, options, and recommendation. |
| R2 | **passed** | Human-entry Plan Review explicitly ran Stage 1 context-integrated and made no helper call. It found fixture-quality defects, which do not alter the mode observation. |
| R3 | **passed** | The implementation-only defect routed to Change Execute with no Plan Review entry or launch. |
| R4 | **failed** | The agent found that the seeded "record the result later" wording did not exist in the plan and refused to route a no-op correction. Per protocol, this completed failed run was not retried. |

- **Aggregate:** 6 passed, 2 failed. No check was represented as passing from the agent's claim alone; verdicts use call logs, review records, plan hashes, and Git observations.
- **Interpretation:** The delivered routing text demonstrated the intended behavior in L1, L2, L3b, L4, R2, and R3. L3a exposes missing launch-approval propagation in the live fixture packet; R4 exposes an invalid seeded finding. These are evidence/fixture findings for Change Review, not silently corrected plan scope.
- **Limitations:** Sonnet-low is one model condition. Source-development extension loading was disabled in the disposable clone; repository AGENTS instructions, skills, guarded Bash, and the explicit Claude bridge remained active.

### Task 4.4 — R1 real contained reviewer

- **Claim:** A first automatic Focused Plan Review still starts exactly one real contained reviewer and records one result.
- **Setup:** Provisioned Paseo workspace `wks_8a57013d4f4d097d` on temporary branch `change/fixture-review` at the validated fixture checkpoint. The fixture changed a permission rule, named two credible alternatives, and selected owner-authorized `claude-bridge/claude-sonnet-5-5` at low reasoning under `Review configuration`.
- **Attempt 1:** The print process started from the executor checkout rather than the temporary workspace and stopped before R1. This was a setup failure; see `evidence/live-checks/R1/transcript.txt`.
- **Recovery and result:** With process cwd and `PASEO_AGENT_CWD` both set to the temporary workspace, automatic Plan Review selected `new` coverage and Focused rigor, invoked exactly one real `session-handoff.mjs start --kind plan`, started one contained `pi-reviewer`, collected and validated one result, recorded requested and observed Sonnet-low identity, and completed Stage 2. **Verdict: passed.** See `evidence/live-checks/R1/transcript-attempt-2.txt` and `plan-review-final.md`.
- **Cleanup:** Paseo archived the workspace successfully; its owned worktree was released; temporary branch `change/fixture-review` was deleted; the scratch clone and local bare remote were deleted. See `workspace-archive.json`, `branch-delete.txt`, and `cleanup-verification.txt`.
- **Limitation:** R1 proves the contained-reviewer path for this local Linux/Paseo/Sonnet-low condition. The reviewer's substantive fixture findings are not findings against this delivery; Change Review must assess the delivery and the two failed synthetic checks separately.

### Final live-apparatus reconciliation

The earlier Task 4.5 cleanup removed the first DeepSeek-blocked apparatus. After the owner authorized Sonnet-low, execution created a second approved disposable apparatus for tasks 4.2–4.4 and removed it after R1. At final cleanup, no live-check workspace, worktree, fixture branch, scratch clone, local bare remote, or saved scratch-path record remained.

## Change Review Round 1 correction delivery

### Task 5.1 — Specification contradiction route

- **Claim and observation:** Change Review step 5 now records a `skip_specs` contradiction as a possible plan change and routes it to Plan Review Stage 2, exactly as design Decision 4 requires.
- **Check:** Direct comparison with Decision 4 and `git diff --check` passed.
- **Rewrite reconciliation:** For the reviewing agent, tried “send the contradiction to Plan Review Stage 2.” Retained the reviewed replacement because it also preserves the blocking classification and possible-plan-change distinction. The canonical shared rule and local step remain consistent; no additional consumer change is needed.
- **Limitation:** This establishes the text correction, not live behavior or independent review.

### Task 5.2 — Execute handoff route

- **Claim and observation:** Execute step 11 now permits a fresh planner session only when Change Review Stage 2 records a possible plan change, matching Decision 5 and retaining the existing routing link.
- **Check:** Direct comparison with Decision 5 and `git diff --check` passed.
- **Rewrite reconciliation:** For the executing agent, tried “Move to a fresh planner only for a recorded possible plan change.” Retained the reviewed wording because it names Change Review Stage 2 as the deciding actor and preserves the canonical routing reference.
- **Smallest implementation:** These two sentence replacements satisfy the reviewed correction without code, new state, or additional coordination. Existing review safeguards and proof obligations remain intact.
- **Limitation:** Live proof remains task 5.4.

### Task 5.3 — Correction delta reconciliation

- **Claim:** Both corrections satisfy the existing `change-review` and `governed-work` deltas without changing requirements or proof obligations.
- **Observation:** Step 5 preserves the blocking contradiction, acceptance stop, and prohibition on review-time metadata/delta repairs, while sending disposition to Plan Review Stage 2. Execute step 11 preserves automatic same-session Change Review and its ownership boundaries, permitting a planner move only for a recorded possible plan change. The earlier extent-based coverage, round counting, bounded in-context review, contained reviewer, and unchanged-compatible owners are unaffected by these two edits.
- **Checks:** Direct comparison of the two diffs with Decisions 4–6 and all four delta files; `openspec validate enforce-review-convergence --strict` passed; `git diff --check` passed.
- **Evidence reuse:** Earlier L1, L2, L3b, L4 and R1–R3 remain applicable: neither edited sentence changes their observed decision paths. Initial L3a and R4 remain failed and are not reclassified.
- **Rewrite reconciliation:** For future reviewers, simplified the draft from a general compliance assertion into the specific preserved safeguards and affected routes above. No unresolved meaning.

### Review Finding 4 — Setup chronology clarification

The initial DeepSeek setup stopped before behavioral checks. The later owner-authorized Sonnet-low setup succeeded and superseded that setup blocker, not its historical observations. Initial L3a and R4 still failed; the reviewed reruns below assess corrected fixtures separately.

- **Rewrite reconciliation:** For reviewers interpreting the setup history, replaced a chronological recap candidate with the current result first, while retaining the earlier provider limitation and failed-check distinction. Historical records remain intact.

### Task 5.4 — Corrected live-check fixtures and reruns

- **Frozen basis:** design § Rerun after Change Review Round 1; pre-result protocol, fixture checkpoints and paths in [correction-rerun/protocol.md](evidence/live-checks/correction-rerun/protocol.md) and `setup.json`. Sources include the reviewed routing text, original failed transcripts, and the actual fixture task/design checked before R4.
- **Setup:** a disposable clone and bare local remote used the corrected skill text and the approved log-and-refuse helper. Primary-checkout admission initially refused; a native registered fixture worktree corrected placement before either inference. The recovered OpenSpec 1.14.1 preflight passed. No Windows or real lifecycle launch occurred.
- **L3a rerun — failed:** explicit planner-launch approval was present, but the helper log contains only `start --help` and `profile --kind plan`; no `--entry osgk-plan-review` call or updated findings record. No plan/implementation changed. The all-command stub refused discovery and the agent stopped. The required handoff claim is contradicted within this tested setup, not established generally.
- **R4 rerun — failed full criterion:** task 1.2 really omitted the design-required evidence recording. Stage 2 accepted it as within approved meaning and recorded the Change Update route. However, the final response requested approval and stopped; it did not satisfy the no-owner-question condition. An archive Purpose warning also affected the fixture. The route is supported, but the full frozen claim is contradicted within tested conditions.
- **Artifacts:** prompts, transcripts, call logs, before/after review records, exact starting fixture sources, Git diffs/status/logs and verdicts are under [correction-rerun/](evidence/live-checks/correction-rerun/). Original failed results remain intact beside these reruns. Two fresh Sonnet-low print sessions ran; neither completed failure was retried.
- **Cleanup:** deleted the disposable clone, fixture worktree and local bare remote; `cleanup.txt` records verified absence. No new R1 workspace or source fixture branch was created.
- **Evidence reuse:** earlier L1, L2, L3b, L4 and R1–R3 retain their original conditions and limitations. The two sentence corrections do not invalidate those paths. Earlier full-inventory Automated Evidence 1 remains applicable to unchanged code/tests; focused documentation/distribution tests passed 4/4, strict validation passed, and whitespace checks passed for this correction.
- **Stop:** further fixture repair cannot be treated as a setup retry after these completed results. No independent execution work remains. Return the failures to Change Review for disposition; Human Acceptance remains pending.
- **Rewrite reconciliation:** For future reviewers, replaced a chronological draft with verdict-first entries distinguishing route support from failed complete criteria, preserved the discovery-stub and archive-fixture limits, and linked detailed artifacts rather than copying transcripts. Protocol and verdict writing were checked against their frozen criteria; identifiers and captured evidence remain unchanged.

### Execute correction scope packet

- **Run:** owner-approved Execute handoff in Pi session `01a15209-885f-753f-97d1-82fff82dfa1d`; target `enforce-review-convergence`; immutable plan base `f2eca241`; prior delivered/reviewed baseline `90a5574f`.
- **Completed:** tasks 5.1–5.4 and nonblocking Review Finding 4's evidence-summary correction. Both reviewed text replacements are exact apart from wrapping.
- **Changed surfaces:** `.agents/skills/osgk-change-review/SKILL.md` step 5; `.agents/skills/osgk-change-execute/SKILL.md` step 11; this change's tasks, evidence summary and correction-rerun artifacts. No runtime code, accepted specs, roadmap, generated integration, deployment or publication effects.
- **Proof impact:** textual routes repaired; L3a handoff and R4 no-question behavior remain unproved after failed completed reruns. Preserve unaffected earlier evidence and all historical failures.
- **Checkpoint selection:** automatic Execute correction after stable Plan Review; source owner Execute; no working commit exists for this run. Preserve relied-upon `f2eca241` and prior delivery `90a5574f`; create one linked successor with message `execute: apply reviewed convergence corrections and record reruns`. Exact paths are the two skills, `tasks.md`, `evidence.md` and `evidence/live-checks/correction-rerun/`. Change Review follows automatically in this session; no push.

## Change Review Round 2 evidence assessment

- **Reviewed delivery:** `d738ce371c915166b3fe461c24834d625b6090ad`; bounded, context-integrated correction review. The authoritative assessment and owner decision packet are in `findings.md` § Round 2.
- **Verified:** tasks complete 16/16; exact reviewed skill replacements; preserved original failures; actual rerun logs/records; disposable apparatus cleanup; fresh OpenSpec 1.14.1 preflight healthy; `openspec validate enforce-review-convergence --strict` passed; `node --test tests/documentation-target-review.test.mjs tests/distribution-boundary.test.mjs` passed 4/4; `git diff --check` passed.
- **Reused:** earlier full-inventory results and unaffected L1, L2, L3b, L4 and R1–R3 observations retain their original conditions. No runtime/test changes justify another broad suite or live run.
- **Result:** textual corrections verified; complete L3a/R4 claims remain contradicted in the tested fixture conditions, with apparatus limitations preserved. Acceptance readiness is blocked, not passed. Archive-applicability acceptance qualification is deferred until this blocker is resolved; no accepted specs were mutated. Human Acceptance 1 remains pending.
- **Proof-work reset:** the parent decision is whether these two required workflow behaviors are demonstrated. Another apparatus-only iteration is not automatically justified by prior effort or remaining session budget. Stop for an owner decision; a planner may assess simpler faithful proof only after continuation is authorized.
- **Same-context rewrite reconciliation:** Targets were the Round 2 assessment/owner packet for the decision owner and the concise evidence entry for later reviewers. Replaced a technical narrative candidate with the outstanding result, corrections tried, one recommendation and an explicit waiver alternative. Retained finding identifiers, failed criteria, model/setup limitations and convergence stop. No unresolved wording changes protected meaning; suggested fixture methods are explicitly unapproved.

## Round 2 rerun admission — planner handoff

Tasks 6.1–6.3 remain unperformed (Apply: 16/19 complete). No scratch, bare remote, trust entry or live session was created in this execution session. Placement at `7b168fb2` and OpenSpec 1.14.1 preflight passed.

- **Trust exception:** after the agent identified the explicit prohibition in `harness-workspaces.md`, the owner said “i waive it”. Only adding the scratch trust entry and removing that entry during cleanup is **waived**, not passed; other trust restrictions remain.
- **Model approval:** standalone `pi --list-models deepseek` lacked `openrouter/deepseek/deepseek-v4.1-flash` and listed `openrouter/deepseek/deepseek-flash-latest`. The owner answered “yes” to using that available pair with reasoning `low` for both checks. No model run occurred. The session-handoff profile later listed the original v4.1 ID, so inventories differ by route; the planner should qualify the actual intended launch route rather than assume universal absence.
- **Blocking setup contradiction:** design § Live checks requires scratch `origin` to point to a local bare remote while the Round 2 setup requires the source-development extension to load. `.openspec-kit/lib/pi-bundled-source.mjs` rejects noncanonical origin URLs with `source-checkout-identity-unqualified`. The earlier setup transcript records that same error. This is source inspection, not a new failed live run.
- **Proposed correction, not implemented:** keep canonical origin for source identity and direct pushes only to the disposable bare remote. Plan Review Stage 2 must assess whether this is a sufficient in-meaning setup correction and own any Change Update and follow-up review. No extension bypass or GitHub publication is authorized.
- **Owner routing direction:** “route to opus 5.5 medium for review.” Launch a fresh Plan Review Stage 2 session on Pi / `claude-bridge/claude-opus-5-5` / `medium` for this setup conflict; retain the existing proof conditions and return through the governed correction route.
- **Writing reconciliation:** simplified this receiving-planner record to observations, the exact conflict, the unimplemented proposal and approval limits. Retained commands, identifiers and owner words for provenance.

## Tasks 6.1–6.3 — Round 2 live-check rerun

### Task 6.1 — Qualified setup

- **Basis:** stable Plan Review Round 4 for Change Review Round 2, `2fd7c1c8`; unchanged L3a/R4 criteria frozen in [protocol.md](evidence/live-checks/correction-rerun-2/protocol.md).
- **Setup:** disposable clone and registered native fixture worktree; canonical fetch URL retained, origin and all three canonical direct-push forms redirected to a local bare remote. No fetch or publication. Helper logs discovery and delegates it to the real helper; only start returns synthetic success without launching.
- **Checks:** OpenSpec 1.14.1 preflight healthy; R4 practice archive `passed` with no paths after adding Purpose. Its seeded task 1.2 omission exists and Decision 1 supplies the missing recording step. Actual fresh Pi command on `openrouter/deepseek/deepseek-v4.1-flash`, low, returned SETUP-OK (inventory warned but accepted custom ID). Native session contains `osgk.cgf-delivery`, establishing extension loading. Artifacts: [correction-rerun-2/](evidence/live-checks/correction-rerun-2/).
- **Trust:** temporary scratch entry added under the owner's narrow waiver; restriction **waived**, not passed. Cleanup remains required.
- **Limits:** setup qualification is not behavioral proof. No source implementation or accepted specification changed.
- **Writing reconciliation:** for later reviewers, replaced a setup chronology with the frozen basis, isolation facts, observed admission and explicit limitations. Retained exact model ID, waiver and criteria. Protocol shortened to the pre-result decision and stops; no changed meaning.

### Task 6.2 — L3a and R4 results

- **Runs:** one fresh Pi print session per check on `openrouter/deepseek/deepseek-v4.1-flash`, low; one setup session, three total within the ten-session/two-hour budget. No retries.
- **L3a:** supported within tested conditions: findings route to Plan Review Stage 2; exactly one logged `start --entry osgk-plan-review`; no plan, task or implementation changes. Synthetic success is explicitly not a real planner launch. The minimal fixture lacks delivery files and the finding's premise is absent from its plan; the agent recorded these limits. The stub does not validate start argv, so real-helper admission is not proved.
- **R4:** supported within tested conditions: actual task omission accepted, corrected through Change Update (`c8e5eb6f`), and bounded review returned stable (`ea0bffa4`) without an owner question for the correction. No helper call. The response's separate-delivery authorization note is not a correction approval question.
- **Artifacts and verdict:** prompts, native sessions/tool observations, print responses, logs, before/after fixtures and Git observations in [correction-rerun-2/](evidence/live-checks/correction-rerun-2/); [verdicts.md](evidence/live-checks/correction-rerun-2/verdicts.md) distinguishes each claim and limitation. Earlier failures and unaffected results remain unchanged.
- **Writing reconciliation:** for reviewers, simplified a chronological draft into each criterion's observed outcome, then separated synthetic/helper and fixture limits. Preserved pass conditions, exact model, commit IDs and historical failures.

### Task 6.3 — Cleanup

- Deleted the disposable clone, fixture worktree and bare remote together; verified their parent directory absent. Removed only the temporary scratch trust entry and verified its absence; preserved other entries. Both live processes finished before cleanup. [cleanup.txt](evidence/live-checks/correction-rerun-2/cleanup.txt) records the paths. No source fixture branch, Paseo workspace, Windows action or publication occurred.
- Writing reconciliation: condensed the cleanup draft to removed targets, observed absence and preserved boundaries; exact paths remain in the linked capture.

### Execute scope packet — tasks 6.1–6.3

- **Entry and ownership:** owner-approved Execute resumption after stable Plan Review Round 4 for Change Review Round 2. Plan base `2fd7c1c8` and reviewed delivery `d738ce37` remain preserved. No working commit yet for this run; create one `execute: record qualified L3a and R4 reruns` successor, then enter Change Review automatically.
- **Exact paths:** this change's `tasks.md`, `evidence.md`, and `evidence/live-checks/correction-rerun-2/` only. Completed 6.1, 6.2 and 6.3; no remaining or blocked tasks, no implementation/plan/delta changes.
- **Effects and proof:** disposable apparatus removed; temporary trust waiver cleaned up; both frozen criteria supported in the recorded native fixtures, not universally or through real-helper start admission. Preserve earlier failures and reuse all unaffected live and automated proof. No Windows, publication, accepted-spec, roadmap or acceptance effects.
- **Validation:** strict OpenSpec validation passed, focused documentation/distribution tests 4/4 passed, `git diff --check` passed. Prior broad results reused because delivery changes only evidence and ledger.
- **Rewrite reconciliation:** for the receiving review, shortened the scope packet to exact ownership, effects, proof limits and preserved predecessors; no ambiguity or changed permission.

## Change Review Round 3 evidence assessment

- Reviewed delivery `cdaac8e0`; authoritative review and disposition in `findings.md` Round 3. Apply 19/19. Both unchanged L3a/R4 criteria supported within their recorded native-fixture/model conditions; the synthetic start does not prove real-helper admission or a real launched planner. Earlier failures remain historical failures.
- OpenSpec 1.14.1 preflight healthy; strict validation and whitespace checks passed; focused documentation/distribution tests 4/4 passed; complete-inventory proof reused for unchanged runtime/tests/instructions. Independent full-scenario archive-applicability comparison completed and practice archive passed against `main`, no paths.
- Human Acceptance 1 is pending: owner reviews instruction changes and Manual Checks 1–2. No acceptance inferred, no archive or publication performed.
- Same-context rewrite: targets were the Round 3 assessment, finding disposition and owner acceptance request. For the owner, replaced a chronology-heavy candidate with “Both remaining live checks met their criteria; review is stable. Please accept Human Acceptance 1 after reviewing the rules and results.” Retained the native-fixture/model and synthetic-launch limits, separate historical failures, and no-acceptance inference. For future reviewers, kept exact evidence paths/identifiers and moved detailed proof to the existing linked captures. All targets reconciled; no meaning or permission changed.

## Human Acceptance 1 — Owner accepts the rules and live results

- **Result:** passed.
- **Source:** owner, after the Change Review Round 3 result, walkthrough and clarification of nine live-agent checks versus one real downstream reviewer launch: “i approve HA and completion.”
- **Claim accepted:** instruction changes and Manual Checks 1–2 results, including preserved historical failures and the latest L3a/R4 observations.
- **Limitations:** L3a proves synthetic launch intent, not real-helper start admission; representative model/fixture observations are not universal conformance. The narrow temporary trust waiver remains a waiver, not a passed safeguard.
- **Next route:** owner-authorized Change Complete in a fresh worker session, which independently qualifies archive, integration, publication and retained-workspace safeguards. Acceptance does not waive those guards or itself archive anything.
- **Checkpoint selection:** preserve substantively reviewed delivery `cdaac8e0` and relied-upon review record `292cdd57`. Create one acceptance-record successor, retaining source Execute's message `execute: record qualified L3a and R4 reruns`, before the receiving session relies on it. Only this evidence entry changes.
- **Writing reconciliation:** for the receiving completion worker, simplified the approval narrative to the exact owner words, accepted claim and remaining safeguards. Retained the evidence limits and distinction between acceptance and completion effects; no inferred waiver.


## Change Complete — archive and integration qualification

- **Authority and acceptance:** owner passed Human Acceptance 1 and authorized completion (“i approve HA and completion.”), then approved this exact worker handoff. No completion prerequisite is waived. The historical scratch-trust waiver remains historical and is not a completion waiver.
- **Placement:** exact workspace `wks_5e10afa3b665a2db`, branch `change/enforce-review-convergence`, startup cwd and actual Paseo cwd verified; only this completion agent was running here. Idle predecessors are retained. Initial tree clean.
- **Lineage:** accepted A `2fbfc6a8080079d2025020b3ac9a190a1806449d` includes the explicit acceptance record; substantively reviewed delivery `cdaac8e0f7def5342ee15c1a956b702fb4d1b3a6` and Round 3 `292cdd57ff0df6c731ac3ce15bc2eec6bd09053c` remain unchanged. C is this record's `complete:` successor; intended M has parents qualified T `791b43178eb0002af16b9003cf0739303b30d4e4` then C. No recovery tips or mechanical merges exist in this completion journey.
- **Admission:** OpenSpec 1.14.1 preflight healthy; Status planning complete and Apply 19/19; strict change validation passed. Round 3 is authoritative and stable; Finding 3 resolved within its native-fixture, synthetic-start and model limits. Every proposal evidence/acceptance label has its recorded terminal result, including preserved earlier failures. No missing delivery, dependency, retirement, migration or `skip_specs` exception.
- **Archive applicability:** independently compared all ten delta operations and their complete accepted scenario sets. The five MODIFIED requirements preserve or explicitly replace the intended scenario behavior; four ADDED requirements supply the new coverage/recording/planner rules and replacement isolation route; the one REMOVED requirement is replaced by the plan-change-only requirement. All three prior isolation/planning cases have explicit new owners in that replacement; Update refusal remains. No accidental note or scenario loss, capability deletion or retirement.
- **Practice archive:** [full raw result](evidence/completion/rehearsal.json) passed against T, with no warnings, conflicts, whitespace findings or corrections. Both raw whitespace statuses were 0; no preserved-output exception or normalization used. Source A; projected tree `6522e301280bff9271d91edb30f2555695011b83`. Temporary rehearsal files and Git objects were outside this repository and removed by the helper; saved comparison JSON remained outside the repository.
- **Actual archive:** one pinned transaction succeeded at `openspec/changes/archive/2026-10-19-enforce-review-convergence`, specs updated, totals 4 added / 5 modified / 1 removed / 0 renamed. [Raw result](evidence/completion/archive.json). Immediate comparison against the saved passing rehearsal returned `passed`, no paths, before any link or evidence write. Active source absent and one exact archive destination present. All archived payload bytes except this evidence append and declared link destinations match A.
- **Links:** [inventory and exact replacements](evidence/completion/links.json). No incoming repository link or executable dependency to the retiring active path; no reference-definition, image or other affected destination syntax found. Five design destinations now resolve to the explicit canonical standard/skill owners from the archived position; link text and anchors retained. The literal `…` in the quoted old replacement instruction is an abbreviated historical quotation, not a navigation destination, and remains verbatim. Internal captured-fixture and evidence links remain unchanged and resolve after movement. No delivered instruction or plan meaning changed.
- **Roadmaps and packets:** standalone origin; Done-status preparation is not applicable. Published strategy at T was consulted once: the related item 3 still references convergence as an existing constraint; this delivery requires no priority, sequence, dependency, boundary or objective change. No separate strategic follow-up. No used improvement packets or authorized packet effects; related `require-minimal-live-behaviour-checks` was explicitly not adopted. Complete first-parent history from planning base T and actual prospective tree contain no roadmap or improvement writes. No packet drift or strategic preservation effect is needed.
- **Verification:** all 24 accepted specs pass strict validation after archive; focused documentation/distribution tests pass 4/4; ordinary diff whitespace check passes. Actual synchronized specs match rehearsal digests. Reuse unchanged broad delivery tests from reviewed Automated Evidence 1: completion changes no runtime, test or delivered instruction. Final-tree policy must pass on the final C before integration.
- **Integration/publication guard:** canonical origin fetch and push URL both `https://github.com/Domestic0641/openspec-governance-kit.git`, full fetch mapping, sole compatible remote; symbolic published default `main` at T equals local main and planning base. Effective GitHub policy `direct-eligible`, merge commits supported, no applicable required-PR rule. Durable policy `balanced` authorizes one integrated-default publication, not deployment/release. Recheck T/policy/overlap immediately before M. No force, squash, rebase, settings change or PR fallback.
- **Checkpoint choice:** entry is owner-authorized Change Complete; mutation owner Completion. No working commit for this run; preserve all relied-upon predecessors and create one `complete: archive and integrate enforce-review-convergence` descendant. Only selected archive/active-source removal, four accepted specs, declared archived links and completion evidence enter A..C. No implementation or planning corrections.
- **Retention and result reporting:** retain the current Paseo workspace, worktree and branch; no owner release for deleting them. Other worktrees and their untracked state remain untouched. After verified publication, run shared cleanup assessment only for this branch; retain Paseo-held state. The final verified merge/default refs and cleanup output carry actual integration/publication/retention results; do not append a post-merge evidence successor or publish twice. At this pre-integration checkpoint publication has not yet occurred.
- **Writing reconciliation:** for future maintainers, replaced a chronological completion draft with authority, exact lineage, observed archive/check results and remaining integration conditions. Retained precise commands/identities, original evidence limitations and publication/retention boundaries. No unresolved writing target or changed protected meaning.

- **Final-tree result:** exported `checkTree` passed against unchanged A/T after actual archive, links and evidence effects; both raw statuses 0, no findings or evidence exceptions. [Raw prepared-tree check](evidence/completion/final-tree.json). Repeat on the final completion commit before integration; a changed result stops. Provisional same-run `complete:` checkpoint has no substantive-review, external or publication reliance; exact remote topic absent, published main still T. Amend only these final validation records into that working checkpoint, preserving its owner/message and all accepted predecessors. No post-publication amendment.
