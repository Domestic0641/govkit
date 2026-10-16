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


## Round 6 — Stage 2 receipt and qualification

The plan is not stable. Three plan defects and one unresolved scope approval
need a single owner decision before another correction cycle. No planning or
implementation changes are authorized by this assessment.

- **Entry and authority:** human, owner-approved handoff: “Open a sol 6.1 medium session to route this to stage 2 disposition”; explicit invocation of `osgk-plan-review`. This authorizes disposition, not corrections or execution.
- **Baseline:** `b5925001f5f4862eb61ba0abb0668b0a7bb10e0e`, tree `c9a624efb281f026227b81e90f53e0bdc7009057`; originating base `db520a3c89e2bb533895103492ef8ef64fd61723` remains an ancestor. Preserve the reviewed baseline.
- **Placement:** exact registered non-primary worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/configurable-recoverable-session-handoffs`, branch `change/configurable-recoverable-session-handoffs`; actual startup cwd and `PASEO_AGENT_CWD` match. Read-only session verification passed. Public workspace inventory matches `wks_f2194cc4cb93955b`, project `openspec-governance-kit`, canonical name and cwd.
- **Incoming advice:** [round 6 report](evidence/plan-review-r6-stage1.md), SHA-256 `33f7b1ea971c2ae1a9f28ecc82dc2e5963219df84908f6279c38d82e9474748b`. It was already untracked at admission and is preserved unchanged, not added to this checkpoint. Its four decision-bearing claims and their dispositions are recorded below so this record does not depend on committing that file. Reviewer model, isolation and cleanup were not independently established; do not describe it as a verified sealed dispatch.
- **Runtime and schema:** fresh exact-version preflight passed, OpenSpec 1.14.1, healthy root. Structured Status reports `isPlanningComplete: true`, proposal, design, tasks and three nested spec files (`governed-work`, `governed-review`, `plan-review`). Apply Instructions reports 14 tasks, all unchecked; implementation has not begun.
- **Complete-plan readiness:** artifact/ledger structure is complete: one Documentation Plan in design, one Evidence and Acceptance Plan in proposal, sequential AE1–9 and HA1, result-named task groups with deliverables and checks. Substantive readiness fails on the contradictions and recovery gaps below; this is a correction to an existing complete plan, not an incomplete first plan. No stability, new rigor selection or reviewer dispatch follows.
- **Current validation:** strict validation passed. Practice archive against qualified default ref `origin/main` (`2016f042b49f87d9ee7638f848ecf7333f5c2413`, also local `main`) returned `passed`, paths `[]`, detail `null`. This exercises merged delta applicability but does not prove behavioral consistency or owner authority.
- **Scope and overlap:** bounded assessment of returned findings, context-integrated Stage 2; no new Stage 1 launch. Of the named task-1.1 overlap paths, default has changed only accepted `plan-review/spec.md`, adding preserved-evidence whitespace treatment. The planned rigor delta does not modify that requirement; rehearsal passed. Recheck before later mutation; no merge or roadmap edits here.

## Round 6 — Stage 2 assessment

### Review Finding 1 — conflicting launch-confirmation rules

**Source:** additional Stage 1 inspection at the round 6 baseline. The
`governed-work` requirement “The agent states the launch before it starts”
requires `launch-statement-yes` for every profile-selected `always-ask` launch.
The escalation requirement, D3 table and Task 3.2 instead say escalation
approval alone confirms a higher-tier launch. AE2 repeats the unconditional
refusal. Direct comparison confirms that one request is required both to
launch and to refuse.

**Disposition:** accept; **response class:** plan correction; blocking now
because approval enforcement and its tests contradict each other. Restore the
already-recorded D3 distinction: default tier needs `launch-statement-yes`;
a higher tier needs recorded escalation approval, which also confirms that
launch. Original request words alone are still insufficient. Amend the general
requirement and add an escalation-only confirmation scenario; align AE2,
Task 3.2 and any explanatory migration/removal text that says every launch
needs a separate yes. Test default-tier refusal, default-tier yes,
escalation-only approval and missing escalation approval separately for both
helpers. Do not introduce a second confirmation for the approved escalation.

**Route/status:** include in the consolidated Change Update packet after the
owner decision below; unresolved, not applied. The report grants no correction
authority. The repair restores settled intent, but does not remove the
independent convergence and scope-approval stops.

### Review Finding 2 — title text does not prove safe rejection

**Source:** additional Stage 1 inspection at the round 6 baseline. D4 uses
case-insensitive `title` plus later observed text; Task 2.2 explicitly tests
recognition without observed text. The requirement calls for an argument or
validation rejection, but no settled predicate proves that creation was
impossible. A timeout or transport error can mention a title, and an empty
list cannot rule out delayed creation. This is a supported design/proof gap,
not evidence that the current helper already creates duplicates: current
helpers stop on start exceptions.

**Disposition:** accept; **response class:** plan correction; blocking now
because broad classification could defeat the promised no-duplicate behavior.
Recommend permitting the existing single title retry only for a narrowly
matched CLI validation rejection whose installed source establishes that it
occurs before session creation. Title text alone, timeout, transport failure,
unparseable output and no immediate session match are never that proof.
Reconcile first as planned; otherwise stop without retry and report the marker.
Before freezing the corrected plan, inspect the installed CLI source read-only
and preserve the actual supported signature and pre-creation path in D4 or
change-local support. If no reliable discriminator exists, return that specific
limitation to Stage 2 rather than inventing one or leaving the choice to Execute.
No deliberately invalid run or real launch is authorized here.

Update the confirmed-rejection requirement/scenarios, D4, Task 1.2, Task 2.2,
AE5 and their recovery summaries. Replace the generic-title positive test with
the proven signature; add negative cases for title-bearing timeout/transport
errors with no immediate match, unknown errors and delayed creation. Keep at
most two starts, no retry after uncertainty, no packet-send retry and unchanged
provider/model/thinking/workspace/task/packet/approval.

**Route/status:** proposed protected-plan clarification/narrowing through
Change Update then Plan Review; pending owner approval and source qualification.
This inspection found no host signature and makes no runtime-verification claim.

### Review Finding 3 — inspect the unique candidate before adoption

**Source:** additional Stage 1 inspection at the round 6 baseline. Context
lists `ls` fields `id`, `name`, `provider`, `thinking`, `cwd`, not model. D4
requires a model match before adoption and puts `inspect` later. The plan does
not establish the required listing field. Actual inventory availability remains
unverified; absence from this evidence is not proof the field cannot exist.

**Disposition:** accept; **response class:** plan correction; blocking now
because the promised adoption path rests on unverified data. Recommend matching
marker and canonical workspace in the list, rejecting multiple candidates,
then inspecting the unique candidate before adoption. Require explicit
non-archived state and exact provider/model/thinking/cwd from inspection;
missing fields, inspect failure, archived state or mismatch stop as
`launch-outcome-unknown`, without retry or packet send. Reuse the same identity
check on successful starts; do not add an inventory service or persistent state.

Amend D4 step 4 and its relationship to step 7, Task 1.2, Task 2.2, the uncertain
outcome requirement/scenarios and AE6. Tests must model a list with no model
field, a matching inspected candidate, each mismatch/missing field, inspect
failure, archived candidate and multiple matches. Adopt only this attempt's
session; review still stays within the original ten-minute ceiling.

**Route/status:** proposed protected-plan realization through Change Update
then Plan Review; pending the consolidated owner approval. Inspection adds one
read-only identity check to recovery, not authority to reuse another session.

### Review Finding 4 — earlier scope cuts still lack exact confirmation

**Source:** round 5 Review Finding 5, carried forward by round 6 Review Finding
4; original baseline `b67d467e`. Round 4 records “Number one, I agree, number
two let's defer never ask. All right, please launch roadmap and also make these
corrections.” Round 5 expressly leaves confirmation of the minimal cuts open.
The proposal nevertheless presents exact IDs only, removal of tier alternatives
and flags, and one title retry as settled. Those durable quotations do not
resolve the mapping to the missing numbered explanation. This session's launch
approval covers disposition only and does not fill that gap.

**Disposition:** pending owner decision; **response class:** plan correction
if confirmed. Recommend confirming exact model IDs only, one pair per tier
with owner choice when absent, no tier alternatives, no `--choice-index` or
separate `--confirm`, and one title retry subject to Finding 2's safety proof.
Keep `never-ask` deferred as already explicitly directed. Do not claim these
remaining cuts were previously approved merely because they were implemented
in planning files. After confirmation, reconcile proposal provenance/baselines
and the review record; check D2–D4, deltas and tasks against that exact decision.

**Route/status:** owner decision before Change Update. No private source
conversation was reconstructed, and no authority beyond the preserved words
is inferred. There is no independent roadmap correction: origin remains
standalone, mapping remains the separately owned roadmap's responsibility.

## Round 6 — consolidated recommendation and requested decision

Confirm the scope cuts above and authorize one consolidated Change Update →
Plan Review cycle for Findings 1–3 and the provenance repair. Several correction
rounds have already occurred; this is a convergence stop, not permission for
another automatic cycle. A subsequent blocking result must return to the owner
rather than silently beginning further corrections.

The practical result would be one consistent approval rule, title retry only
when non-creation is established, and identity inspection before recovery
adoption. Default-tier confirmation, owner-approved escalation, named-pair
precedence, profiles/overlay and the three settings remain. No new launch
paths, automatic escalation, `never-ask`, Windows actions, persistent registry,
changed model fallback or packet-send retry are introduced. The Kit default
and upgrade effects already disclosed in the proposal remain unchanged.

**Minimum-sufficiency comparison:** the objective remains fewer repeated model
questions with safe, faithful handoffs. A title cap and stopping on every
failed start is simpler and safe, but omits the retained recoverable-session
adoption and bounded title recovery. The recommendation retains those outcomes
without broader recovery machinery: one proven rejection signature, one unique
candidate inspection, and focused positive/negative tests in the existing
suite. No alias layer, alternative-choice UI, new service or new test apparatus
is needed. If the signature cannot be proved, stopping is preferable to an
unsafe retry; do not weaken the duplicate-prevention promise to retain a feature.

**Affected proof and acceptance:** AE2, AE5 and AE6 need the changes above;
AE7 must still prevent sending on mismatch. Preserve the aims and methods of
AE1, AE3, AE4 and AE9 and the full-suite obligation AE8; this review does not
claim any implementation tests have passed. Repeat strict validation, archive
rehearsal, affected requirement/scenario comparison and focused structure/link
checks after correction. HA1 stays the owner's later review of delivered roles
and approval behavior; it is not accepted here. The real launch and invalid-run
permissions remain for separately approved Execute entry, not this review.
Stability and acceptance preview are withheld while these blockers remain.

- **Scope:** one bounded correction of this existing plan and its authority record; no implementation.
- **Authority:** request explicit confirmation of the scope cuts and this consolidated correction cycle; the current handoff authorizes only assessment and its record.
- **Intended mutation surfaces:** this change's `proposal.md`, `design.md`, `tasks.md`, `specs/governed-work/spec.md`, and Review-owned `plan-review.md`; only if directly required for consistency, its `specs/governed-review/spec.md`. No accepted specs, implementation or roadmap writes.
- **Excluded authority:** execution, invalid launch probes, real sessions, Windows operations, acceptance, completion, push/publication and further unapproved correction cycles.
- **Requested sequence:** owner confirmation → qualified Change Update (including read-only installed-CLI source inspection before settling the classifier) → checkpoint → Plan Review Preflight and disposition; no Change Execute.

### Record checkpoint and communication reconciliation

- **Run:** round 6 human record-only Plan Review, session `64c81115-7ebc-4822-8a8a-1141802656ed`; baseline and immutable base as above. Existing source mutation is `plan: apply Plan Review round 5 corrections`; its identity is substantively reviewed and must not be amended.
- **Checkpoint decision:** terminal manual record-only `review:` successor, message `review: disposition Plan Review round 6 findings`, parent the exact baseline. Only `plan-review.md` is staged. Required durability is the stopped Stage 2 assessment and owner decision request. The incoming report remains unchanged/untracked; no unrelated contribution is included. No publication is authorized or attempted.
- **Rewrite targets:** this round's assessment/recommendation and the owner-facing decision request; reader is the owner deciding scope and the next agent consuming an authorized correction packet. Actual rewrite changed “classification/adoption deficiencies prevent stability” into the concrete rejection-proof and inspect-before-adoption explanations above, and replaced an identifier-only approval request with the stated changes and requested sequence. Reconciliation: both targets materially simplified; identifiers, quoted authority, evidence limits, safeguards, affected paths and stops retained. No protected ambiguity was guessed: classifier proof and scope confirmation remain explicit unresolved gates. This editorial operation is not review evidence or acceptance.


## Round 6 — owner confirmation and consolidated Change Update

- **Owner confirmation:** “Approve and proceed with a final bounded in context review.” This approves the preceding correction explanation, exact scope cuts and one Change Update → final bounded in-context Plan Review cycle. The original `osgk-plan-review` frame remains unchanged. No execution, live launch, invalid-run probe, publication or Windows authority is supplied.
- **Review-owned incoming record:** this confirmation and correction/return attribution in `plan-review.md`, supplied by presiding Review from the exact owner reply. Same agent, branch and workspace continue; no recipient needs an intermediate commit. Update may include this exact record contribution but may not change the preceding assessment. Existing incoming report remains unchanged/untracked and excluded.
- **Applied Finding 1:** general confirmation requirement, escalation-only scenario, removed-requirement rationale, AE2 and Task 3.2 now distinguish default-tier yes from higher-tier escalation approval; no second yes for the latter.
- **Applied Finding 2:** D4 now contains the exact source-qualified 0.11.2 validation signature, submitted-title condition and pre-send proof. Local schema parsing verified the issue shape for modern and legacy requests without connecting to a daemon or starting a session. The outer CLI envelope is source-derived, not an observed failed launch. Unknown signatures/timeouts/transport failures cannot authorize retry. The original title must be over the proven cap; any shortened title must be strictly shorter, retain the marker and fit the cap. Current capped starts cannot reach this branch; AE5/Task 2.2 honestly use a synthetic conditional-path fixture, not a claimed live retry. Requirements, recovery summary and Task 1.2 are aligned; source drift returns to Stage 2.
- **Applied Finding 3:** list by marker/workspace, inspect the unique candidate before adoption, and require explicit non-archived state and matching provider/model/thinking/cwd. Inspection failure, missing fields, archived state, mismatch and multiple candidates fail closed. D4, scenarios, AE6 and Tasks 1.2/2.2 carry this realization; no assumed listing model field remains.
- **Resolved Finding 4:** the exact owner confirmation above now supports the scope cuts rather than inferring them from the round 4 numbered answer. Proposal provenance and baseline comparison record that source. Historical quotations remain intact.
- **Changed paths:** only this change's `proposal.md`, `design.md`, `tasks.md`, `specs/governed-work/spec.md`, plus the qualified Review-owned contribution to `plan-review.md`. `governed-review` and `plan-review` deltas remain accurate by reference to shared safeguards and are unchanged. Documentation Plan consumers remain D5's existing surfaces; no new documentation owner or reusable rule is introduced by the change-local source proof.
- **Classification:** `skip_specs` was absent and remains absent; accepted launch/review behavior still changes and all three schema-reported deltas remain required. No roadmap, accepted-spec, implementation or external-effect writes.
- **Archive applicability:** OpenSpec 1.14.1 Show reports 35 operations: governed-work 17 ADDED / 8 MODIFIED / 1 REMOVED; governed-review 3 ADDED / 5 MODIFIED; plan-review 1 MODIFIED. Each MODIFIED owner resolves uniquely and retains its complete accepted scenario-name set. Direct meaning comparison confirms the stated model-selection/approval/recovery replacements; removal of the old no-model-selection rule is explicit. All affected accepted owners are unchanged at the newly observed `origin/main`; all ADDED names remain absent there. The operation inventory and its acceptance consequences are not inferred from validator success.
- **Validation:** initial strict validation flagged an overlong confirmation requirement; shortening its prose while keeping the Initiate/default/escalation scenarios resolved that warning. Strict validation and `git diff --check` then passed. No implementation tests or host launch probes were run.
- **Default advancement:** during this run `main` and `origin/main` advanced from `2016f042` to `4aa43e9e2790789c3fad3844e89b1f9d0eb297bd` (completed `merge-approved-changes-without-pull-requests`). Archive rehearsal now reports `merge-conflict`, path `openspec/specs/governed-work/spec.md`; no active merge or worktree conflict was created. This is report-only under Plan Review, not a semantic plan failure or a passed archive. Do not merge or resolve it under this correction approval; Execute must requalify Task 1.1 and Completion must pass its integration guard.
- **Return packet:** immutable base `db520a3c`; reviewed predecessor `aac7d564`; correction successor will preserve that commit and `b5925001`. Changed claims are AE2, AE5, AE6 and the recovery/approval plan; AE7 still blocks mismatched sends. AE1, AE3, AE4, AE8, AE9 and HA1 retain their obligations, not a claim of completion. Dependencies, standalone origin, settings/overlay, reviewer ceiling, model invariants, no-new-path/Windows/registry boundaries and Execute-entry effect approvals are preserved.
- **Checkpoint action:** separately authorized coherent correction successor, `update: resolve round 6 plan review findings`, exact five paths above. No amendment of reviewed predecessors; no push. This supplies the committed corrected plan required before substantive final review.
- **Rewrite reconciliation:** all four materially revised planning targets were rewritten in this producing context: proposal explains safe recovery before its evidence detail; design replaces title-word classification with an explicit predicate and colocated source proof; the delta separates concise obligations from edge-case scenarios; tasks name the actual inspection and negative-proof obligations. Comparison retained approved settings, scope cuts, identifiers, authority, exception, evidence limitations and stops. Record text and the owner-facing result use concrete actions rather than a finding-only handoff. This is editorial reconciliation, not plan stability or proof that execution occurred.


## Round 7 — final bounded in-context Plan Review

**Result: stable plan at `8962f0fe6f91de3b5894012e8f08ece4e58be905`.**
The approved corrections resolve round 6 Findings 1–4. No new material finding
or additional correction cycle is required. This is plan stability, not
implementation proof, Human Acceptance or permission to execute.

### Preflight and review scope

- **Entry:** automatic return from the owner-authorized Change Update, with the owner's explicit “final bounded in context review” direction. Frame remains `osgk-plan-review`; no new confirmation or reviewer launch.
- **Placement and checkpoint:** same canonical branch/worktree and actual session cwd; fresh exact-version preflight and read-only session-placement check passed at `8962f0fe`. Corrected tree `08b68bde4d181c0b90ccdce16f244af4f9503555`, parent `aac7d564`, immutable base `db520a3c`. Tracked tree clean; the original untracked round 6 report is unchanged (SHA-256 still `33f7b1ea971c2ae1a9f28ecc82dc2e5963219df84908f6279c38d82e9474748b`) and remains excluded.
- **Complete-plan readiness:** ready. Fresh Status and Apply Instructions confirm proposal/design/tasks and the three nested spec files, `isPlanningComplete: true`, and the full 14-task ledger with zero completed tasks. Canonical Documentation Plan and sequential AE1–9/HA1 placement remain valid. Actual plan text and task references preserve the settled correction detail for a repository-only executor.
- **Coverage:** bounded to the approved scope cuts, launch confirmation, rejection proof, candidate inspection and their direct consumers/proof. **Rigor:** Verification, context-integrated, owner-directed. Earlier Deep review is not rerun or represented as newly independent. No material architecture, roadmap or outcome expansion was found.
- **Archive rehearsal:** on the committed corrected plan against `origin/main` `4aa43e9e2790789c3fad3844e89b1f9d0eb297bd`, result `merge-conflict`; path `openspec/specs/governed-work/spec.md`. Detail: temporary rehearsal commit `51936c7c17cd7c23058ec5a52ee6836218d59f1d`, auto-merge conflict in that accepted spec; `plan-review/spec.md` auto-merged. Report-only at this gate, not passed or waived. Completion still must stop on unresolved integration conflict. No active merge state was introduced here.
- **Delta applicability:** independently repeated CLI inventory and full accepted-scenario inclusion checks for all 35 operations. Reviewed affected additions/removal and preserved MODIFIED scenario sets; accepted-owner reconciliation remains accurate. The newly advanced default changes other requirements, not this plan's affected accepted owners, and introduces none of its ADDED names. The reported merge conflict does not itself establish semantic incompatibility or authorize resolution.

### Stage 1 and Stage 2 resolution

| Original item | Bounded inspection and disposition |
| --- | --- |
| Round 6 Finding 1 | Resolved. Default-tier `always-ask` requires recorded launch-statement yes; higher-tier escalation approval confirms that launch. The general requirement, explicit scenario, D3, AE2, Task 3.2 and removal rationale agree. Helper tests in Tasks 4.1/4.2 exercise the default-tier context; higher-tier approval is separately covered by Task 3.2. Owner-named precedence and escalation permission remain unchanged. |
| Round 6 Finding 2 | Resolved within the stated source conditions. D4 ties retry to local pre-send validation, the exact error issue and submitted title exceeding the verified cap, not a title-word match or empty list. Pure local schema parsing supports the issue shape; source inspection supports its pre-send location and outer wrapper. No live CLI rejection/retry was observed. Conditional fixtures are explicitly not production-reachability proof; unknown signatures and source drift stop/return rather than broaden recovery. Shortening cannot change marker, request identity or approval. |
| Round 6 Finding 3 | Resolved. A unique marker/workspace candidate is inspected before adoption; missing listing model is not a failure or an assumed field. Explicit archived state, every identity field, inspection failure and multiple/no candidates have settled outcomes and task-level tests. Adoption remains limited to this attempt; review ceiling, cleanup and no-send-on-mismatch safeguards remain. |
| Round 5 Finding 5 / round 6 Finding 4 | Resolved by the exact owner confirmation recorded above, not by reinterpreting the historical numbered reply. Exact IDs only, no tier alternatives/choice-index/separate confirm, and one source-proven title retry are now confirmed. `never-ask` remains deferred. |

The current no-change baseline would retain repeated model questions and
fail to recover an already-created session. A cap-only safe-stop variant is
simpler but omits the approved profiles and adoption outcome. The corrected
plan retains those outcomes through two config layers, a fixed table and one
shared module; it removes the unsafe broad classifier rather than adding a
recovery framework. Source-qualified conditional retry, one-candidate inspection
and focused failure-path tests serve current permission/duplicate-prevention
claims. No new registry, service, launch path or automatic escalation is added.

### Evidence and acceptance preview

These are future delivery obligations, not evidence passed by this review.

| Label | Planned claim, feasible proof and timing |
| --- | --- |
| Automated Evidence 1 | Fixed file merge, references and malformed/cyclic fallback: deterministic loader tests during Tasks 3.1/3.2. No live session needed. |
| Automated Evidence 2 | Approval table for both workflows, default yes versus escalation-only approval and explicit overrides: focused selection/helper tests during Tasks 3.2/4.1/4.2. |
| Automated Evidence 3 | Exact inventory IDs and read-only profile refusal: stubbed inventory and no-start assertions during Tasks 2.1/4.1. Live model availability is separately rechecked at Task 1.2. |
| Automated Evidence 4 | Builder cap, marker preservation and no handoff text: bounded long-input tests during Task 2.1. |
| Automated Evidence 5 | Source-proven rejection classifier and conditional one-retry branch; uncertainty/delayed creation never retries: focused signature/request fixtures and invariant assertions during Task 2.2. No claimed live retry or generalized error classifier. |
| Automated Evidence 6 | Inspect-before-adoption, including lists without model, every missing/mismatched identity, archived state, inspection/list failure, multiple/no candidates: existing stubbed-run tests during Task 2.2. |
| Automated Evidence 7 | Both helper integrations prevent packet send on wrong observed identity and report selection/attempts: Tasks 4.1/4.2, preserving review cleanup. |
| Automated Evidence 8 | Existing regressions and strict validation once the integrated behavior is ready, Task 4.3. Shared helper routing, approval and managed-payload changes justify the planned repository regression boundary; this planning-only review does not run that suite. |
| Automated Evidence 9 | One separately approved real Linux lifecycle launch, withheld packet and matching identity, followed by stop/archive and repository/session checks: Task 4.4. This is the bounded integration observation; if approval is declined it remains not run, not passed. |
| Human Acceptance 1 | After delivery, the owner reads the shipped default, canonical Model roles and launch rule and confirms intended roles/tiers/settings/approval. No acceptance requested or inferred at planning time. |

The new negative tests protect actual approval and duplicate-session risks;
the exact validation tokens are machine-consumed, not prose-quality checks.
They need only inline inputs and existing stubbed runs, not repository-shaped
fixtures, scoring, new test infrastructure or a real retry probe. One bounded
real launch checks the integration gap mocks cannot establish. Existing broader
regressions are retained for changed shared helper/managed-payload boundaries,
not rerun for review-record edits. No test-group purpose, apparatus or trigger
is expanded by these corrections; no new testing guide is warranted by them.

Documentation responsibility remains one canonical Model roles owner plus
specific launch/reviewer/skill/upgrade consumers in D5 and Tasks 5.1–5.4.
Separately, the actual revised proposal, design, delta and tasks were inspected
for readable owner decisions and executable correction detail. The source
qualification remains change-local evidence, not a reusable protocol guarantee.
There is no hidden requirement to redesign the classifier or inventory flow
in Execute. The owner-visible Kit default/overlay/upgrade effects remain as
confirmed; standalone origin and separately owned roadmap mapping are preserved.

### Final handoff and record checkpoint

- **Next eligible workflow:** owner-authorized Change Execute, not automatic execution. It must requalify placement/default overlap, address Task 1.1 against the advanced default without rewriting reviewed history, and request the specified Linux effects at entry. Any conflict requiring a protected choice returns through its owning gate. No Windows actions are planned.
- **Changed and preserved proof:** AE2/AE5/AE6 now describe the approved corrections; AE7 retains identity-send protection. Other evidence/acceptance obligations remain unchanged and uncompleted. Strict validation and focused CLI owner/scenario/completeness checks pass; no implementation tests, live launches, probes, publication or acceptance occurred.
- **Checkpoint action:** preserve substantively reviewed correction `8962f0fe`; create one terminal automatic-review record successor with `update:` prefix, message `update: record final bounded plan review`. Only `plan-review.md` changes. This is not the human record-only `review:` exception and does not amend a relied-upon commit. No push. Original incoming report stays unchanged/untracked.
- **Communication reconciliation:** the record and final owner-facing result were rewritten from a finding-centric “dispositions resolved” summary to “plan stable, execution not authorized” followed by the concrete integration-conflict consequence. Both passages were materially simplified; the exact plan checkpoint, report-only rehearsal status, evidence/acceptance limits, next authority boundary and remaining dirt were retained. No meaning ambiguity remains for this authorized correction/review scope.

## Round 7 — bounded in-context review of the Change Review correction

- **Input:** Change Update `7f311c91` (parent `99d31b43`), from Change Review `findings.md` Feedback Item 2. Changed: proposal, design, tasks, `governed-work` and `governed-review` deltas.
- **Scope and route:** bounded and context-integrated. The correction removes a role that only pointed at the planner and adds a documentation rewrite that preserves meaning. No new dependency, permission, external effect or Windows action. No isolated Stage 1.
- **Checks:**
  - No remaining plan text depends on a reviewer role.
  - Design D2 now lists `stage-1-review` under the planner.
  - The renamed ADDED requirement has no main-spec counterpart, so archive applicability is unaffected. MODIFIED headers are unchanged.
  - `profiles.mjs` already resolves review through the `stage-1-review` workflow name (line 92), so Task 6.1 is a config, test and wording change.
  - Tests that use `reviewer` as a fixture (cycle test, shipped-keys test) are covered by Task 6.1.
  - AE10 and AE11 have executable checks. AE9 is reasonably not repeated, because the default pair is unchanged.
  - Strict validation and `git diff --check` pass.
- **Findings:** none blocking. The plan is stable for Change Execute Tasks 6.1–6.3. After delivery, it returns to the originating Change Review and Human Acceptance 1.
- **Authority:** execution needs owner authorization. Planned effects: Linux-local file edits and test runs only; no Paseo launch and no publication.

## Round 8 — bounded in-context review of the fresh-session correction

- **Input:** Change Update `d9ece9b2` (parent `9e0ececc`), from Change Review `findings.md` Feedback Item 3. It builds on round 7 (`7f311c91`/`320b63e5`). Changed: proposal (worker mapping, item 8, out of scope, AE12, Impact), design (non-goals, D2 worker workflows, D5 fresh-session entries), the `governed-work` delta (two ADDED requirements), and tasks group 7.
- **Scope and route:** bounded and context-integrated, in the session that confirmed the correction, as the new rule requires. No new dependency, permission, external effect or Windows action. No isolated Stage 1 was judged warranted.
- **Checks:**
  - Corrections 1–3 are consistent: the worker gains Change Complete; the planner keeps `stage-1-review`; no remaining text maps or launches Change Update.
  - The out-of-scope Change Complete handoff was removed from proposal and design non-goals together.
  - No test, script or evidence file passes `osgk-change-update` as a launch entry, so Task 7.1's refusal does not break existing fixtures.
  - Task 7.2 shares the `harness-workspaces.md` edit with Task 6.2. The new rule is listed in the AE11 map as an intentional change, not as preserved text.
  - `osgk-change-update`'s workspace-transfer text keeps the manual handoff, which the helper refusal returns.
  - Strict validation and `git diff --check` pass.
- **Findings:** none blocking. The plan is stable for Change Execute Tasks 6.1–6.3 and 7.1–7.3, then returns to the originating Change Review and Human Acceptance 1.
- **Authority:** execution needs owner authorization. Planned effects: Linux-local file edits and test runs only; no Paseo launch and no publication.

## Round 9 — bounded in-context review of the consequence-routing correction

- **Input:** Change Update `7a7dc436` (parent `3221b7d7`), from Change Review `findings.md` Feedback Item 4. Changed: proposal (item 8, Capabilities, AE13, Impact), design D5 (fresh-session entries, governed transitions, deferred first-review isolation), the `governed-work` delta (one rewritten and three new ADDED requirements, Update wording), tasks group 8.
- **Preflight:** automatic entry; bounded coverage (a correction to a stable plan with no new dependency, permission, external effect or Windows action); Focused rigor because the rule wording installs into projects. Bounded coverage stays context-integrated, so no isolated Stage 1.
- **Practice archive** against `origin/main` `ad73c748`: `merge-conflict`, report-only. Paths: `.agents/skills/osgk-change-review/SKILL.md`, `.agents/skills/osgk-plan-review/SKILL.md`, `.openspec-kit/lib/session-handoff/review.mjs`, `.openspec-kit/standards/isolated-agent-profiles.md`, `openspec/specs/governed-review/spec.md`. Cause: `validate-local-review-results` (archived `4a1272c8`) changed accepted `governed-review` requirements and review code after this change's delivery. This predates Feedback Item 4; this round does not resolve it, and Change Complete stops on it.
- **Checks:**
  - The five ADDED headers have no counterpart in the accepted `governed-work` spec; MODIFIED and REMOVED headers are unchanged.
  - The helper already accepts `osgk-change-review` and maps it to the planner, so the planner-session move needs no code change; AE12 stays valid.
  - No skill offers fresh sessions itself; they rely on `harness-workspaces.md` and the agents block, which Tasks 8.1–8.2 edit. Same-context remediation and same-context Update text stays.
  - The agents block is generated from the template; Task 8.2 regenerates `AGENTS.md` and the catalog instead of hand-editing.
  - Accepted `governed-review` scenario *Delivery mutation completes* stays true: Preflight still runs automatically after Execute.
  - Strict validation and `git diff --check` pass.
- **Finding PR9-1 (low):** helper packets refuse free caller text, so a fresh planner session could not learn the Preflight provenance and coverage. Disposition: in-scope clarification; Task 8.1 now requires the Execute session to record them, with the reason for the move, in the change's review record before checkpointing. No meaning change.
- **Result:** stable for Change Execute Tasks 8.1–8.3. Delivery returns to Change Review, which starts in the Execute session; Human Acceptance 1 follows.
- **Authority:** execution needs owner authorization. Planned effects: Linux-local file edits, catalog regeneration and test runs; no Paseo launch from Execute, no publication.

## Round 10 — integration correction for `main`

- **Input:** owner-approved correction after round 9's `merge-conflict` report. `main` gained `validate-local-review-results` (merge `ad73c748`), standalone by owner decision with this overlap disclosed and the rebase anticipated.
- **Correction:** the MODIFIED `governed-review` requirement *An unavailable local reviewer routes to the external reviewer* now starts from `main`'s accepted text (format defects go to the usability decision; scenario *Format defect with a clean post-check*), with this change's "(after any allowed correction)" reapplied. *Review and launch start from one derived command* differs from `main` only by a blank line and is unchanged. New Task 8.4 merges `origin/main` first and resolves four one-block conflicts by keeping both sides.
- **Preflight:** automatic, bounded, context-integrated; no isolated Stage 1.
- **Checks:** strict validation and `git diff --check` pass; the practice archive is expected to pass only after Task 8.4's merge, which Execute records.
- **Result:** stable for Change Execute Tasks 8.4, then 8.1–8.3. Execute launch approved by the owner on Sol 6.1 `low`.
