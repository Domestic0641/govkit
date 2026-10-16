Execution rules for every task:

- **Approvals:** the only effects beyond local edits and tests are listed in `design.md` › *Anticipated permissions and effects*. Request them once at Execute entry. A task whose effect is not granted is blocked; record that in `evidence.md` and continue independent tasks.
- **Evidence:** record each task's proof in `evidence.md` when the task is checked, citing its `Automated Evidence N` label from `proposal.md`.
- **Boundaries:** never change a model, reasoning level, provider, workspace, packet or approval in any recovery path (`design.md` › D4). No new launch paths, no Windows work, no persistent state.

## 1. Plan base and host facts are current

- [x] 1.1 Confirm the plan base is current.
  - Deliverable: `git log --oneline db520a3c..origin/main -- .openspec-kit/lib/session-handoff .openspec-kit/bin/session-handoff.mjs .openspec-kit/standards/harness-workspaces.md .openspec-kit/standards/isolated-agent-profiles.md .openspec-kit/standards/review-and-response.md openspec/specs/governed-work openspec/specs/governed-review openspec/specs/plan-review tests/session-handoff.test.mjs` recorded; integrate `origin/main` if it moved.
  - Expected result: no overlapping change; if one exists that alters a requirement this change modifies, stop for Change Update.
- [x] 1.2 Record the Paseo CLI facts the design relies on.
  - Deliverable: in `evidence.md`, the outputs (trimmed) of `paseo provider ls --json`, `paseo provider models pi --json`, `paseo provider models pi-reviewer --json`, `paseo ls --help` (the include-archived flag), which `paseo ls --json` field carries the `--title` text (from existing sessions), and the `paseo inspect` fields `Archived`, `Provider`, `Model`, `Thinking`, `Cwd` from an existing session (no listing model field is assumed), the actual Paseo title limit and whether `--provider <p>/<m>` is accepted (from `--help` and the installed Paseo CLI source), and the error text of deliberately invalid `paseo run` invocations rejected before creation: an over-limit `--title`, an unknown `--model`, an unknown `--thinking`. Order each invalid invocation so the targeted check is reached before workspace resolution where the source shows that is possible; confirm with `paseo ls --json` afterwards that no session was created. If the CLI rejects the workspace before the targeted check, record that and take the message patterns from the installed Paseo CLI source instead; do not launch a real session for this.
  - Expected result: every model ID in `design.md` › D2 is present in the inventory with its thinking level, or the gap is recorded for the owner; the title limit, title field and each error text are captured for D4 steps 3, 5 and 6, and the D4 step-5 source qualification is rechecked against the installed CLI/client/protocol before implementing that fixed classifier. Distinguish source-derived signatures from observed CLI errors. A changed source/limit/signature returns to Stage 2; do not broaden the classifier or infer safety from an empty list. No correction class beyond that title signature ships. If any invalid invocation does create a session, stop and report it.

## 2. Shared launch module

- [x] 2.1 `launch.mjs`: validation and title.
  - Deliverable: `.openspec-kit/lib/session-handoff/launch.mjs` exporting `validatePair` and `buildTitle` exactly as `design.md` › D4 steps 1–2.
  - Verification: unit tests in `tests/session-handoff.test.mjs` with a stubbed `run`: exact ID passes; unknown or alias-like model (`opus 5.5`) → `model-unavailable` listing valid IDs; unsupported thinking → `thinking-unsupported`; titles never exceed the lower of 200 and the Task 1.2 limit for a 500-character change name, keep the marker, and never contain the `--handoff` text. Each failure runs no `paseo run`.
  - Expected result: tests pass (Automated Evidence 3, 4).
- [x] 2.2 `launch.mjs`: start, reconcile, classify and retry.
  - Deliverable: one exported `launchSession` implementing D4 steps 3–8 and the exact source-qualified rejection predicate in D4; no generic title-word matching. Shortening must preserve the marker, fit the verified cap and be strictly shorter, otherwise stop. The current builder cannot produce a >200 title; the over-limit fixture is conditional-path proof, not a live retry claim.
  - Verification: stubbed-`run` tests for: the exact D4 step-5 pre-creation title signature with an over-limit submitted-title fixture → one shortened retry → success, attempt record lists both; same failure twice → stop `refused`; only the title class exists in the table; unknown-model rejection → stop, no other model tried; timeout + one marker match in `ls` → adopted, no second `run`; timeout + no match → stop `ambiguous` with the marker and no second `run`; timeout + two matches → `launch-duplicate-observed`; unique marker/workspace candidate from a list without model → inspect before adoption, then require explicit non-archived state and matching provider/model/thinking/cwd; archived, mismatched or missing inspected field, or inspect failure → `launch-outcome-unknown`, not adopted, no retry/send; title-bearing timeout/transport failure with no immediate match → `ambiguous`, no retry, including later creation; unknown/malformed signature or a submitted title not exceeding the proven limit → no retry; `ls` failure → `launch-outcome-unknown`; at most two `run` calls. Assert every `run` call keeps provider, model, thinking and workspace unchanged.
  - Expected result: tests pass (Automated Evidence 5, 6).

## 3. Profiles and selection

- [x] 3.1 Kit default profiles file.
  - Deliverable: `.openspec-kit/config/model-roles.yaml` with the exact roles and tiers from `design.md` › D2 (block format), with `launch-approval: always-ask`, plus short comments linking to the *Model roles* section, the overlay path `.osgk/model-roles.yaml` and its per-role, per-tier replacement, and that model names are checked at launch. Correct any ID Task 1.2 found absent only by recording the gap for the owner, not by choosing another model.
  - Verification: a test loads the shipped file through `parseReadableYaml` and `loadProfiles` and gets `usable: true` with the planner, worker and reviewer roles.
  - Expected result: test passes.
- [x] 3.2 `profiles.mjs`: load, merge and select.
  - Deliverable: `.openspec-kit/lib/session-handoff/profiles.mjs` with `loadProfiles` and `selectPair` as `design.md` › D1–D3.
  - Verification: tests for overlay replacing one tier and adding a role; malformed overlay → unusable with `profile-invalid:<reason>`; workflow in two roles → malformed; role cycle → that tier unusable; overlay-only role with only `default` usable; absent higher tier or a role reference to one → `owner-pair-required` on escalation; reviewer → planner resolution for all tiers; uncovered workflow → `model-choice-required`; owner pair → `owner-named`; each `launch-approval` value against the D3 gate table for lifecycle and review workflows (`launch-confirmation-required`, `escalation-approval-required`, escalation approval alone confirms under `always-ask`, default-tier original request words without `launch-statement-yes` refused under `always-ask`, `always-external` → no start); missing or unknown setting, including `never-ask` → `always-ask`; overlay setting replaces default; owner, plan or Direction pair wins over `always-external` (combined test).
  - Expected result: tests pass (Automated Evidence 1, 2).

## 4. Helpers use the shared path

- [x] 4.1 Lifecycle helper and CLI.
  - Deliverable: `startLifecycle` uses `selectPair` when no owner pair is given and `launchSession` for start; it adds the observed provider/model/thinking check (D4 step 7) and returns `selection` and `attempts`. `session-handoff.mjs` accepts optional `--model/--thinking`, new `--tier` and `--escalation-approval` (the owner's yes uses `--owner-words`), and the read-only `profile` operation routed before implementation selection and exempt from `paseo-start-only` (D3). Existing refusals for unknown entry, non-Linux, remote host, `pi-reviewer` provider and missing authority stay unchanged.
  - Verification: the existing `tests/session-handoff.test.mjs` cases still pass with expectations updated only where the title or the model-choice rule changed; new tests: default-tier launch without `--model` with `--approval-source launch-statement-yes`; the same launch with only original request words → `launch-confirmation-required`; `--work` launch without a pair still → `model-choice-required`; `always-external` → manual packet; packet header records selection source, role and tier; observed-model mismatch → `observed-pair-mismatch` with no `send`; `profile` operation lists the valid IDs and runs no `paseo run`, `send` or write.
  - Expected result: tests pass (Automated Evidence 2, 7).
- [x] 4.2 Review helper.
  - Deliverable: `startReview` takes its pair from the reviewer role under the `launch-approval` gate when `--model/--thinking` are absent, uses `launchSession` for start (title `OSGK review <kind> <change> [<marker>]`), keeps its existing contract, diff, ceiling, finish and post-check behaviour, and returns `selection` and `attempts`.
  - Verification: existing review tests pass; new tests: confirmed local review dispatches with the planner default pair; `always-ask` without `launch-statement-yes` refuses before any start; `always-external` starts nothing; uncertain start adopted within the ceiling; mismatch still finishes with cleanup and post-check.
  - Expected result: tests pass (Automated Evidence 7).
- [x] 4.3 Full regression.
  - Deliverable: `./osgk-test` (the repository suite) and `openspec validate configurable-recoverable-session-handoffs --strict`.
  - Expected result: all pass (Automated Evidence 8).
- [x] 4.4 One real launch on this host.
  - Deliverable: with the Execute-entry approval from `design.md` › *Anticipated permissions and effects*, run the evidence script, which calls `startLifecycle` for `osgk-plan-review` with `--approval-source launch-statement-yes`, no `--model` and the test-only `withholdPacket` option (no shipped flag); save the helper result and `paseo inspect` output under `evidence/`; then `paseo stop` and `paseo archive` that session; then record `git status`, `git log -1` and `paseo ls`.
  - Expected result: `launched` / `packet-withheld`, no packet sent, `selection.source` `model-role`, tier `default`, observed pair equals requested, title within the cap (Automated Evidence 9). If not approved, record AE9 as not run.

## 5. Rules and documentation

- [x] 5.1 Launch rule.
  - Deliverable: `harness-workspaces.md` new *Model roles* section (including the safe malformed-merge fallback and the `.osgk/` note), the closing Paseo-operations paragraph, *Owner-approved session launch* and *Work transitions inside a stage* edited exactly as `design.md` › D5 first and second bullets.
  - Verification: read against the `governed-work` delta requirements; no remaining "no automatic retries" text; the question is kept for unmapped workflows and work launches; step 1 no longer says "Reuse that approval without another confirmation" for `always-ask` role pairs and names the setting as a review approval source.
  - Expected result: every added or modified `governed-work` requirement is reflected once.
- [x] 5.2 Reviewer selection and dispatch text.
  - Deliverable: `isolated-agent-profiles.md` and `review-and-response.md` edited as `design.md` › D5 third and fourth bullets.
  - Verification: read against the `governed-review` and `plan-review` deltas.
  - Expected result: precedence reads plan → Direction → reviewer role under the setting → question; the sole-authority and second-ladder text, the opening owner-chooses sentence, *Optional complete-plan choice* and *Validate and record runtime truth* are updated; the command example shows the new flags; under `always-ask` local is stated and external offered.
- [x] 5.3 Upgrade note.
  - Deliverable: the two sentences in `.openspec-kit/docs/install-or-upgrade.md` from the Documentation Plan.
  - Expected result: present; links and `git diff --check` clean.
- [x] 5.4 Lifecycle skill links.
  - Deliverable: edits from the Documentation Plan to `osgk-plan-review` steps 4 and 8, `osgk-change-review` step 4 and the `osgk-change-initiate` continuation text.
  - Expected result: no skill says a missing reviewer choice always asks or that only an owner question selects the route.

## 6. Change Review correction (owner feedback, `findings.md` Feedback Item 2)

These tasks supersede the reviewer-role parts of Tasks 3.1, 3.2, 4.2, 5.2 and 5.4. Behaviour does not change: the removed role pointed at the planner at every tier.

- [x] 6.1 Remove the reviewer role.
  - Deliverable: `.openspec-kit/config/model-roles.yaml` drops `reviewer` and lists `stage-1-review` under the planner's `workflows`, matching `design.md` › D2. `profiles.mjs`, `review.mjs` and any other helper code resolve isolated review through `stage-1-review` without naming a reviewer role. `tests/session-handoff.test.mjs`: the shipped-file test expects planner and worker only; the "reviewer → planner" test becomes "`stage-1-review` → planner pair at every tier"; add a test that an overlay adding a role with `stage-1-review` without replacing the planner's `workflows` is malformed; review-launch tests still dispatch with the planner default pair.
  - Wording: "reviewer role" becomes "planner role" in `harness-workspaces.md`, `isolated-agent-profiles.md` and `osgk-plan-review/SKILL.md`. Archived evidence and earlier review records stay as written.
  - Verification: `grep -rn "reviewer role\|role: planner" .openspec-kit .agents/skills` shows only the worker's extraordinary reference and no reviewer role; focused tests pass.
  - Expected result: Automated Evidence 10.
- [x] 6.2 Streamline `harness-workspaces.md` without removing content.
  - Deliverable: the edits in `design.md` › D5 streamlining bullet, including the sentence separating model selection from review isolation. Before editing, list every heading anchor that other repository files link to (`grep -rn "harness-workspaces.md#"`); keep each one.
  - Verification: a rule-by-rule map in `evidence.md` (old section/sentence → new location) covering every normative sentence; re-run the anchor grep and confirm every link resolves; `git diff --check`.
  - Expected result: Automated Evidence 11; no rule removed or changed in meaning; the file is shorter, with the reduction recorded.
- [x] 6.3 Regression and records.
  - Deliverable: `./osgk-test`, `openspec validate configurable-recoverable-session-handoffs --strict`, and `evidence.md` entries for Tasks 6.1–6.2.
  - Expected result: all pass (Automated Evidence 8, 10, 11). The AE9 real launch is not repeated, because selection resolves to the same planner default pair.

## 7. Change Review correction (owner feedback, `findings.md` Feedback Item 3)

These tasks supersede the parts of Tasks 3.x and 5.x that let the helper launch Change Update or leave Change Complete unmapped.

- [x] 7.1 Helper and Kit default.
  - Deliverable: `paseo.mjs` drops `osgk-change-update` from its lifecycle entries; `model-roles.yaml` adds `osgk-change-complete` to the worker's `workflows` (`design.md` › D2). `tests/session-handoff.test.mjs`: a lifecycle start for `osgk-change-update` refuses with `lifecycle-entry-unknown`, returns the manual handoff and runs no Paseo command; `osgk-change-complete` resolves to the worker pair at every tier; the shipped-file test expects the worker's two workflows.
  - Expected result: Automated Evidence 12.
- [x] 7.2 Rules and skills.
  - Deliverable: the *Fresh-session entries* edits in `design.md` › D5 to `harness-workspaces.md`, `osgk-change-review` (acceptance handoff offers the Change Complete launch) and `osgk-change-update` (workspace transfer returns the manual handoff). Do this together with Task 6.2 and include the new rule in its old-to-new map as an intentional change.
  - Verification: `grep -rn "Change Update" .openspec-kit/standards/harness-workspaces.md` shows no launch path for Update; read against the new `governed-work` requirement.
- [x] 7.3 Regression and records.
  - Deliverable: `./osgk-test`, strict validation, `git diff --check`, and `evidence.md` entries for Tasks 7.1–7.2.
  - Expected result: all pass (Automated Evidence 8, 12). No live launch: the change adds only a refusal and a mapping to an existing pair.

## 8. Change Review correction (owner feedback, `findings.md` Feedback Item 4)

Do Task 8.4 first. These tasks supersede the parts of Task 7.2 that offer a fresh session for Plan Review from Initiate and for Change Review from Execute.

- [ ] 8.1 Session routing rules.
  - Deliverable: the *Fresh-session entries* edits in `design.md` › D5 to `harness-workspaces.md` › *Owner-approved session launch* (entry list, Plan Review after Initiate or Update, Change Review after Execute, Update). In `osgk-change-review` Preflight step 1 and *Stage 2 and corrections*: after Execute, Preflight runs in the Execute session; an in-context review and delivery-only fixes stay there; isolated Stage 1 or a planning consequence first records, in the change's review record, the Preflight provenance, coverage, Stage 1 selection and the reason for the move (helper packets carry no free text), checkpoints it, and offers a fresh planner session through the helper, which reads that record and continues with the recorded provenance and coverage. In `osgk-change-execute` step 11 and the stop text: the handoff enters Change Review Preflight in this session, as now, and may continue in a planner session only under that rule. Leave same-context delivery remediation and same-context Change Update unchanged.
  - Verification: read each edited text against the `governed-work` requirements *Fresh sessions are offered only at workflow entries that benefit*, *Change Review after Execute moves to a planner session only for isolation or planning consequences* and *Change Update stays in the confirming session*.
- [ ] 8.2 Governed transitions are not control returns.
  - Deliverable: the *Governed transitions are not control returns* edit in `design.md` › D5 to the automatic-handoff paragraph of `workflow-rules.md` and the matching bullet of `.openspec-kit/templates/agents-block.md`. Regenerate `AGENTS.md` and the agent-action catalog with `.openspec-kit/bin/generate-agent-action-catalog.mjs`; do not hand-edit generated copies.
  - Verification: generated outputs match the template; read against the `governed-work` requirement *A governed session transition is not a control return*.
- [ ] 8.3 Regression and records.
  - Deliverable: add the Task 8.1 `harness-workspaces.md` edits to the AE11 old-to-new map as intentional changes; `./osgk-test`; `openspec validate configurable-recoverable-session-handoffs --strict`; `git diff --check`; `evidence.md` entries for Tasks 8.1–8.2, including the AE13 read-through result with each file checked.
  - Expected result: all pass (Automated Evidence 8, 11, 13). No live launch: helper code and its tests do not change.
- [ ] 8.4 Integrate `main` (owner-approved integration correction, `plan-review.md` round 10).
  - Deliverable: before Tasks 8.1–8.3, merge `origin/main` (at least `ad73c748`, which contains archived `validate-local-review-results`) into the change branch. Resolve the four conflicts by keeping both sides: in `osgk-change-review` step 2 and `osgk-plan-review` step 4, keep the *Model roles* link and add "record the usability decision for a flagged result before Stage 2"; in `review.mjs`, keep `selection, attempts` and `main`'s `review-collected-with-warnings` condition; in `isolated-agent-profiles.md`, keep bounded launch recovery and `main`'s "collects one final advisory result" wording. Do not change `openspec/specs` by hand.
  - Verification: `./osgk-test`; strict validation; the practice archive `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change configurable-recoverable-session-handoffs --target-ref origin/main --json` reports `passed`; record the result in `evidence.md`.
