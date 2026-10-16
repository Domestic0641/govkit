# Plan Review

## Round 1 — Preflight

- **Entry:** automatic, from Change Initiate (`initiate:` checkpoint f1871be6).
- **Placement:** branch `change/configurable-recoverable-session-handoffs`, worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/configurable-recoverable-session-handoffs`, trusted base `origin/main` db520a3c, clean.
- **Complete-plan readiness:** ready. Status reports proposal, specs, design and tasks done and `isPlanningComplete: true`. One Evidence and Acceptance Plan in `proposal.md` (Automated Evidence 1–9, Human Acceptance 1, sequential). One Documentation Plan in `design.md`. Deltas for `governed-work`, `governed-review` and `plan-review` reconciled against accepted owners in `design.md` › *Accepted-owner reconciliation*. Task ledger: five result-named groups, each checkbox with deliverable, check and expected result.
- **Practice archive, first run (f1871be6):** `specs-invalid` — `openspec/specs/governed-review/spec.md`: three modified requirements exceeded 500 characters after merge. Disposition: accepted plan defect, mechanical; meaning unchanged. Corrected through Change Update in 334f5c20, 629f8b64 and the following commit by moving added sentences into three ADDED `governed-review` requirements and tightening wording.
- **Practice archive, rerun after correction:** `passed`.
- **Coverage:** `new`.
- **Rigor:** Deep challenge. The plan replaces an accepted protected rule ("OSGK never chooses the model"), changes reviewer-selection precedence, and adds retry behaviour to a helper whose accepted rule forbade retries.
- **Stage 1 mode:** isolated (automatic, new, Deep). No controlling plan reviewer choice, no Direction, and no reviewer profile exists yet, so the local-or-external question goes to the owner.
- **Known limitation:** the archived improvement packet's link to the sibling Windows proposal no longer resolves, because the packet moved intact.

## Round 1 — Stage 1 (isolated)

- **Reviewer selection:** owner, current Direction ("Opus 5.5 medium"), local.
- **Record:** `paseo-session: contained (pi-reviewer)`; session c020a7d4; requested and observed `pi-reviewer` / `claude-bridge/claude-opus-5-5` / `medium`; cleanup true; repository post-check completed (cannot detect pushes or external writes).
- **Result:** [evidence/plan-review-r1-stage1.md](evidence/plan-review-r1-stage1.md), eight findings with Limitations.

## Round 1 — Stage 2 assessment

| Finding | Disposition | Correction |
| --- | --- | --- |
| F1 AE9/Task 4.4 cannot pass | Accepted | Prove AE9 with a mapped lifecycle entry (`osgk-plan-review`) launched without `--model`, then stop and archive the session immediately after the `launched` result; align AE9, Task 4.4 and the permissions section |
| F2 unreconciled owners | Accepted | Add MODIFIED deltas for "Review and launch start from one derived command", "Paseo launches are Linux-local only…", "Launch approval comes from a named owner source" and "The recorded approval is owner direction for one handoff only" (selection role/tier/source in the packet header); add `isolated-agent-profiles.md` sole-authority/no-second-ladder text and the work-transition block to D5 and the Documentation Plan; Task 5.1 keeps asking for work launches |
| F3 reviewer profile answers local-or-external | Owner decision | Recommended: profile supplies the local pair only; the local-or-external question remains, with the profile pair as the recommendation. Alternative: profile answers local without asking (current plan), disclosed as protected-meaning change |
| F4 Kit default affects every consumer | Owner decision | Recommended: keep the owner-chosen Kit default and disclose the consumer effect and maintenance route in BREAKING, the removed-requirement reason and the upgrade note |
| F5 unclassified retry can duplicate | Accepted (narrows within confirmed meaning) | No retry after an uncertain start with no match: stop `ambiguous` and report the marker. Retries only after confirmed rejection |
| F6 unverified CLI facts | Accepted | Task 1.2 also records the actual title limit, `ls` name = `--title`, and whether `--provider <p>/<m>` exists, using a valid-workspace-free method; each correction class ships only if its failure is observed; cap = min(200, observed limit) |
| F7 undefined triggers | Owner decision (narrows confirmed triggers) | Recommended: owner request; review returns counted from this change's `plan-review.md`/`change-review.md` rounds that returned the change; "high-risk or cross-cutting" read as the review's recorded Deep or Adversarial rigor |
| F8 no canonical owner / name collision | Accepted | One canonical "Model roles" section in `harness-workspaces.md`; other surfaces link to it; files renamed `.openspec-kit/config/model-roles.yaml` and `.osgk/model-roles.yaml` |

Corrections route Change Update → Plan Review after the owner decides F3, F4 and F7.

## Round 1 — owner decisions and Change Update

- **Owner (F3, F4, F7):** "Local will be the new default but the agent should say what they are going to do first and seek a yes. Any escalation beyond the default model for a given profile is needed. Can we have a setting (always ask, never ask, ask on escalation, always external)? For osgk the setting can start with always ask. And this applies to reviews as well as other lifecycles. Agree w the other recommendations."
- **Change Update applied:** `launch-approval` setting (Kit default `always-ask`) for lifecycle and review launches; reviewer role states local and offers external; F1, F2, F4–F8 corrections as assessed; files renamed `model-roles.yaml`.
- **Validation:** strict validation valid; archive rehearsal passed.
- **Next:** Plan Review round 2 (changed plan; isolated Stage 1 under the same rigor).

## Round 2 — Stage 1 (isolated)

- **Reviewer selection:** owner, current Direction ("Route to opus 5.5 medium for review"), local.
- **Record:** `paseo-session: contained (pi-reviewer)`; session 8fed2f2f; requested and observed `pi-reviewer` / `claude-bridge/claude-opus-5-5` / `medium`; cleanup true; post-check completed.
- **Owner note:** a project overlay for `launch-approval` is required with Kit default `always-ask`; already planned (overlay replaces the setting), wording to be made explicit.
- **Result:** [evidence/plan-review-r2-stage1.md](evidence/plan-review-r2-stage1.md), seven findings.

## Round 2 — Stage 2 assessment

| Finding | Disposition | Correction |
| --- | --- | --- |
| F1 `always-ask` vs no-question approval scenarios | Owner decision | Recommended: under `always-ask` the agent states the pair and asks yes even for an owner launch request without a pair and for the Initiate continuation; an owner-named or already-accepted pair is the yes; disclose the Initiate change as protected meaning |
| F2 named pair bypasses `always-external` | Accepted | Named pair overrides model and approval questions, never the route; add combined test |
| F3 `never-ask` escalation vs kept rules; triggers lack tiers | Owner decision | Recommended: owner request names its tier; rigor or one return → first-line; two returns → extraordinary; `never-ask` recorded as the owner's standing delegation in the "only the owner selects" and "rigor SHALL NOT select" text |
| F4 precedence lets profile skip the question | Accepted | Step 3 = reviewer role under `launch-approval`; both MODIFIED requirements keep the question under `always-ask` |
| F5 AE9 sends a live packet into this worktree | Accepted | Test-only no-send switch: AE9 proves launch up to observed identity, then stop/archive; record post-stop `git status`, `git log -1`, `paseo ls` |
| F6 skill text becomes inaccurate | Accepted | Add `osgk-plan-review` step 8 and link-only step 4 adjustments in both review skills to the Documentation Plan; correct the grep claim |
| F7 correction classes decided in Execute | Accepted | Any class beyond title shortening goes through Change Update before shipping; title retry described as defence against a future limit change |

## Round 2 — owner decisions and Change Update

- **Owner:** "Decision 1 - if I ask for a session and give the model then that counts as approval. 2 yes".
- **Applied:** a session request naming the pair is approval; under `always-ask` a request without a pair and the Initiate continuation still state the pair and wait for yes; named pairs never override `always-external`; trigger tiers mapped and `never-ask` recorded as standing delegation; precedence keeps the `always-ask` question; AE9 uses a no-send switch with post-stop checks; skill links added (Task 5.4); extra correction classes need a Change Update; overlay `launch-approval` explicit.
- **Validation:** strict valid; archive rehearsal passed.
- **Next:** Plan Review round 3, isolated Stage 1, same rigor.

## Round 3 — Stage 1 (isolated)

- **Reviewer selection:** agent statement "local, sealed, Opus 5.5 medium"; owner "Yes".
- **Record:** `paseo-session: contained (pi-reviewer)`; session 5285c83d; requested and observed `pi-reviewer` / `claude-bridge/claude-opus-5-5` / `medium`; cleanup true; post-check completed. Coverage and rigor unchanged from Preflight (Deep challenge).
- **Result:** [evidence/plan-review-r3-stage1.md](evidence/plan-review-r3-stage1.md), seven findings.

## Round 3 — Stage 2 assessment

| Finding | Disposition | Correction |
| --- | --- | --- |
| F1 garbled title rule | Accepted | One rule: title class always ships (owner-approved bounded retry), recognised from error text naming the title; tested without observed text |
| F2 work launches lose spec basis | Accepted | ADDED "Work launches and unmapped workflows need an owner-named pair" carrying recommend-one-pair and no-silent-reuse scenarios; Migration corrected |
| F3 trigger scope | Owner decision | Recommended: a trigger permits, not requires; applies only to the next launch of the role whose stage returned the change (Plan Review returns → planner/reviewer; Change Review returns → worker); counts reset after that stage passes |
| F4 adopting archived/foreign sessions | Accepted | Adopt only non-archived match with equal pair; otherwise `launch-outcome-unknown`; source session offers to stop/archive orphans |
| F5 `.osgk/` history | Accepted | Only `.osgk/model-roles.yaml` is read; committed config with no frame authority; reconciliation row added |
| F6 stale names | Partly accepted | Scenario now states the role pair when usable; requirement and scenario names kept (archive rejects renamed scenarios in MODIFIED; meaning carried by text) |
| F7 broken table | Accepted | Blank line removed |

## Round 3 — owner decisions and Change Update

- **Owner:** escalation only when the same issue recurs unresolved, situational; align with recovery and proportional review rules in a roadmap; "approve scaling this change down to as item one and then approve developing the roadmap."
- **Applied:** automatic escalation triggers and the `never-ask` escalation delegation removed; escalation is a situational recommendation needing owner approval under every setting; `never-ask` behaves as `ask-on-escalation` until automatic criteria exist; F3 resolved by removal; planned roadmap relationship recorded.
- **Validation:** strict valid; archive rehearsal passed.
- **Next:** Plan Review round 4; roadmap development in a separate session.

## Round 4 — Stage 1 (isolated)

- **Reviewer selection:** owner, "route to plan review Opus 5.5 medium", local.
- **Record:** `paseo-session: contained (pi-reviewer)`; session 7386c124; requested and observed `pi-reviewer` / `claude-bridge/claude-opus-5-5` / `medium`; cleanup true; post-check completed. Coverage and rigor unchanged (Deep challenge).
- **Result:** [evidence/plan-review-r4-stage1.md](evidence/plan-review-r4-stage1.md), eight findings.

## Round 4 — Stage 2 assessment

| Finding | Disposition | Correction |
| --- | --- | --- |
| F1 `always-external` vs plan/Direction choice | Owner decision | Recommended: an explicit owner, plan or Direction choice wins; `always-external` governs only when no one chose |
| F2 alias resolution | Owner decision (part of minimal set) | Recommended: drop; exact inventory IDs; `profile` lists valid IDs |
| F3 `profile` / `--no-send` undefined | Accepted | Specify `profile` as a read-only non-Paseo operation with a requirement and doc update; replace `--no-send` with a test-only injected option (no shipped flag); reorder Task 4.4 (stop, archive, then checks) |
| F4 stale reviewer docs and flags | Accepted | Add the cited `isolated-agent-profiles.md` passages, `review-and-response.md` example and widened "caller supplies only" list |
| F5 `never-ask` meaning changes later | Owner decision | Recommended: defer `never-ask` to item 2 (unknown now → `always-ask`) |
| F6 scale-down reading | Owner decision | Recommended minimal set (see report): drop alias, tier alternatives/`--choice-index`, separate `--confirm` (reuse `--owner-words`), `never-ask`; one title retry (two attempts) |
| F7 roadmap origin | Accepted | Origin stays standalone; any roadmap mapping is the roadmap's record, reconciled at Complete as a roadmap-layer effect |
| F8 gate and merge gaps | Accepted | Settle escalation under `always-ask` (escalation approval suffices), overlay new roles need a `default` tier only, duplicate-workflow malformation fallback documented |

## Round 4 — owner decisions and Change Update

- **Owner:** "Number one, I agree, number two let's defer never ask. All right, please launch roadmap and also make these corrections." Read as accepting decisions 1–3 and the listed fixes.
- **Applied:** explicit owner/plan/Direction choice wins over `always-external`; `never-ask` deferred (unknown → `always-ask`); alias resolution, tier alternatives, `--choice-index` and `--confirm` dropped (owner's yes uses `--owner-words`; planner extraordinary pair named by the owner at escalation); one title retry (two attempts); `profile` specified as a read-only non-Paseo operation; `--no-send` replaced by a test-only injected option; Task 4.4 reordered; reviewer docs and flags added; origin stays standalone; gate and merge gaps settled; host fact recorded that `paseo run --cwd` is ignored inside a Paseo agent (`--workspace` works).
- **Roadmap launch:** first attempt 214f701b started in this worktree because `--cwd` was ignored; stopped and archived with no repository change; relaunched as b80d5e1d in workspace wks_c3e2c66ed8e08174 (`/home/ubuntu/Dev/openspec-governance-kit`), observed `pi` / `claude-bridge/claude-opus-5-5` / `low`.
- **Validation:** strict valid; archive rehearsal passed.
- **Next:** Plan Review round 5.

## Round 5 — Stage 1 and corrections

- **Reviewer:** owner "Yes" to local sealed `claude-bridge/claude-opus-5-5` medium; session 11f6b71a, observed pair matched, cleaned up. Report: `evidence/plan-review-r5-stage1.md`. Five findings.
- **Applied:** F1 `always-ask` yes marked by `--approval-source launch-statement-yes`, request words alone refused; F2 MODIFIED "One harness-neutral session-handoff helper performs launches" and "The Paseo implementation exposes only start" for read-only `profile` (inventory access only), routing defined, reconciliation rows added; F3 launch-rule step 1 added to D5 and Task 5.1; F4 a role reference to an absent tier means the owner names the pair.
- **F5 (owner decision):** the round 4 reply named numbers one and two; confirm that "make these corrections" also accepted the minimal scope (exact IDs only, no tier alternatives, no `--choice-index` or `--confirm`, one title retry).
- **Validation:** strict valid; archive rehearsal passed.
