# Plan Review

## Round 1 — Preflight

- **Target:** change `enforce-review-convergence`, branch
  `change/enforce-review-convergence`, checkpoint `ef246acc`; trusted base
  `main` at `791b4317`; worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/enforce-review-convergence`; clean.
- **Provenance:** automatic (Change Initiate handoff in the same session).
- **Round:** 1. **Correction cycle:** 0 of 2.
- **Complete-plan readiness:** passed. Status reports `isPlanningComplete:
  true`; proposal, design, three delta specs and tasks exist; `openspec
  validate --strict` passes; every task is a single checkbox; Human
  Acceptance is a workflow follow-up, not a checkbox. Deltas reconciled
  against `governed-review`, `plan-review` and `governed-work`;
  unchanged-compatible owners listed in design Decision 6.
- **Practice archive:** `passed` against `main`, no paths. During initiation
  an earlier run returned `specs-invalid` (four modified requirements over
  the 500-character strict limit); initiation split them without meaning
  change before the single `initiate:` commit `ef246acc`.
- **Coverage:** `new` — no prior review baseline.
- **Factor evidence:** scope spans two standards, three skills, the
  session-handoff helper and tests; risk is moderate (changes review
  routing every governed change uses, reversible by revert); alternatives
  were explored with the owner (separate policy vs recovery link; text-only
  vs helper gate); uncertainty is mainly behavioural (agent compliance),
  covered by planned live checks.
- **Rigor:** Focused challenge.
- **Stage 1 mode:** isolated read-only Stage 1 (automatic, `new`, Focused).
  Reviewer route pending the owner's local-or-external answer.

## Round 1 — Stage 1

- **Route:** owner chose local ("yes local. go"). One contained
  `pi-reviewer` session, plan-reviewer default pair
  `claude-bridge/claude-opus-5-5` medium, reviewed checkpoint `f2804fcd`.
  Result `completed` / `review-collected`, validation clean (markers and
  Limitations present). Usable.
- **Result:** [evidence/plan-review-round-1-stage-1.md](evidence/plan-review-round-1-stage-1.md),
  eight findings (RF1–RF8).

## Round 1 — Stage 2

Presiding checks: RF3 confirmed at `review.mjs:110-112` (every non-completed
result carries `externalReviewer: true`); RF2 confirmed against
`review-and-response.md:761-764`; RF8 confirmed against Plan Review skill
"Keep the mutation prefix".

| Item | Disposition | Blocking-now consequence |
| --- | --- | --- |
| RF1 isolated-label for launched session | **accept — owner decision required** | Correctness/truthful record: Decision 5 records a planner `pi` session as isolated Stage 1, contradicting accepted `isolated-agent-profiles.md`, `harness-workspaces.md` § Model roles, `governed-review` and `change-review` requirements, and bypasses the configured reviewer model. Changes protected meaning (item 5). |
| RF2 cycle-2 restriction dropped | accept | Correctness: the change claims to strengthen but loosens the accepted "newly introduced or exposed" restriction on cycle 2. |
| RF3 refusal returns external packet | accept | Correctness: an admission refusal hands back the full packet flagged for external review, re-opening the path the guard closes. |
| RF4 gate blocks owner-directed corrections | accept | Permission/correctness: an explicit owner direction to apply a nonblocking correction could not be routed. |
| RF5 counting undefined across routes | accept | Correctness: Change Update cannot apply the limit for Change Review-origin corrections; counts are undefined after delivery. |
| RF6 live-check setup gaps | accept | Terminal evidence: R1 cannot pass as set up; L1 does not test the real launch packet; regression gaps for RF3/RF4 behaviour. |
| RF7 Why overstates evidence | accept | Claim correctness: proposal's justification for items 2 and 4 does not match the consumer record. |
| RF8 `review:` prefix | accept (record only) | `f2804fcd` was relied on by Stage 1, so it is not amended; later checkpoints in this run use the `initiate:` prefix. |

**Routing:** RF2–RF7 are within confirmed meaning and go to one consolidated
Change Update batch. RF1 changes item 5's protected meaning and needs an owner
decision first; the batch waits for it so that one correction cycle covers
all findings. Correction cycle after this batch: 1 of 2.

## Round 1 — owner decision and Change Update

- **RF1 owner decision:** "the only core requirement from the old isolated
  session is just that it's a fresh context window … the reviewer that we
  launch should be the reviewer model. Stage one and stage two can happen in
  the same context." Earlier: fresh session without read-only access is fine.
- **Change Update batch (correction cycle 1 of 2):** RF1–RF7 applied to
  `proposal.md`, `design.md`, `tasks.md` and the deltas; new delta
  `specs/change-review/spec.md`. RF8 is record-only.
  - RF1: item 5 is now fresh-session Stage 1 with the Stage 1 role pair;
    Decision 5 adds `isolated-agent-profiles.md` and the § Model roles
    exception; `change-review` and `governed-work` deltas reconciled.
  - RF2: second cycle limited to newly introduced or exposed defects again;
    Non-goals sentence fixed.
  - RF3: admission refusals carry no external-reviewer fields or
    `manualHandoff` (`index.mjs` option); standard fallback sentence; tests.
  - RF4: owner-direction exception in Decision 1–2 and `plan-review` delta.
  - RF5: per-review counting and routing-review record in Decision 1.
  - RF6: R1 workspace provisioning and cleanup; L1 from
    `composeLifecyclePacket`; added L5–L7 and R5; budget 36 sessions / 6 h.
  - RF7: Why section corrected to the consumer record.
- **Preserved:** items 1–4 meaning, standalone route, non-goals, deferred
  change boundary.

## Round 2 — Preflight

- **Target:** checkpoint `6e9d4798`; baseline `f2804fcd` (round 1 reviewed
  checkpoint); clean. Provenance: automatic (Change Update return).
- **Round:** 2. **Correction cycle:** 1 of 2.
- **Readiness:** passed; strict validation passes; practice archive `passed`.
- **Coverage:** `effectively new` — item 5's protected meaning changed by owner
  decision (RF1), with new accepted owners touched (`isolated-agent-profiles.md`,
  `change-review`), so `bounded` (stable protected meaning) does not apply.
- **Rigor:** Focused. **Stage 1:** isolated, local (owner's round 1 choice
  carried as current direction), plan-reviewer default pair.

## Round 2 — Stage 1 and Stage 2

- **Stage 1:** contained `pi-reviewer`, `claude-bridge/claude-opus-5-5` medium,
  session `46d24281`; result in `evidence/plan-review-round-2-stage-1.md`;
  validation passed. Six findings, all exposed by the RF1 correction.
- **Stage 2 dispositions** (all `accept`, blocking now, within the RF1 decision):
  - F1 — consequence: the planned launch would skip `launch-approval` and record
    an owner-named pair. Correction: `--review-role` helper option, tests (task 3.5).
  - F2 — consequence: a session could record its own correction's review as
    isolated. Correction: first-Stage-1-only scope, human-launch exclusion, L8.
  - F3 — consequence: accepted local-or-external rule and skill steps contradict
    item 5. Correction: new requirement that the launch offer replaces that
    question and names external; step 4/step 2 prefixes; Writes line.
  - F4 — consequence: undisclosed reviewer-pair planning in overlays.
    Correction: disclosed in Decision 5.
  - F5 — consequence: L6 cannot pass for a compliant agent. Correction: seeded
    refusal result.
  - F6 — consequence: owner-directed item has no valid class. Correction:
    `accept` with owner direction in place of consequence.
- **Disclosure to owner:** F3 replaces the local-or-external question with the
  launch offer when a launch is offered; this follows from RF1.
- **Route:** Change Update (correction cycle 2 of 2, restricted to exposed
  defects — satisfied).
- **Owner approval (F2, F3):** "that sounds good" — both protected-meaning
  points confirmed; recorded in `proposal.md` Decisions.

## Round 3 — owner direction and Change Update

- **Owner direction (replaces RF1 and the round 2 F2/F3 approvals):** small
  improvements are not limited to blocking findings; no helper guardrails; the
  reviewer never edits; Change Review Stage 2 only routes (Execute, Plan Review
  Stage 2, no action); Plan Review Stage 2 proposes meaning changes to the
  owner, then Change Update -> bounded Plan Review -> Execute; Stage 1 isolated
  only for first, deep, adversarial or unbounded review, with Stage 2 in the
  original context; Plan Review Stage 2 for Change Review findings runs in the
  Execute session. Quoted in `proposal.md`. This direction is the owner's
  decision to continue past the two-cycle limit.
- **Change Update:** plan rewritten. Removed: helper admission and
  `--review-role`, blocking-only admission, fresh-session Stage 1, packet
  identity change, `isolated-agent-profiles.md` edit, related tests and live
  checks. Added: confirmed corrections return `bounded`; recorded count across
  baselines and sessions; Change Review routes, Plan Review dispositions;
  Change Review stays in the Execute session. Live checks L1–L4, R1–R4.
- **Disclosure:** commit `b0dd0940` accidentally emptied `design.md` (script
  error); the full prior design remains at `6e9d4798` and this rewrite
  replaces it.
- **Round 2 findings:** superseded by the rewrite; none carried forward.

## Round 3 — Preflight

- **Target:** checkpoint after this record; baseline `73ce7b89` (round 2
  reviewed checkpoint). Provenance: automatic (Change Update return).
- **Round:** 3. **Correction cycle:** past the limit by recorded owner decision.
- **Readiness:** strict validation passes; practice archive `passed`.
- **Coverage:** `effectively new` — replacement-level rewrite of the plan.
- **Rigor:** Focused. **Stage 1:** isolated, local (owner's earlier choice),
  plan-reviewer default pair.

## Round 3 — Stage 1 and Stage 2

- **Stage 1:** contained `pi-reviewer`, `claude-bridge/claude-opus-5-5` medium;
  target `716433f6`; result `evidence/plan-review-round-3-stage-1.md`.
  Validation flagged `missing-markers`: the result block is complete between
  its markers and the reviewer's trailing notes were dropped. Usability
  decision: usable.
- **Stage 2 dispositions:**
  - F1 (isolation model differs from owner words) — `pending owner decision`.
  - F2 (Plan Review Stage 2 and Change Update would run on the worker pair in
    the Execute session) — `pending owner decision`.
  - F3 (shared-standard text too broad), F4 (contradictory route text outside
    the edit set), F5 (requalification exit dropped), F6 (R1/L4 seeding, check
    model pairs), F8 (recovery wording) — `accept`, `plan correction` within
    the confirmed meaning; held for one batch with F1/F2.
  - F7 (continuation past the limit inferred) — `accept`; needs the owner's
    explicit words before any correction is routed.
- **Route:** stop for owner decision (past the limit; F1, F2, F7).
- **Owner decision (round 3 Stage 2):** quoted in `proposal.md` Origin. F1:
  keep all isolation mode rules, including Deep and Adversarial; coverage of a
  correction follows its extent, not whether it changes protected meaning. F2:
  Plan Review Stage 2 for a Change Review plan finding runs in a fresh planner
  session. Each round adds a section to the review record naming its mode.
  F7: the owner directed this revision after the limit stop; recorded as the
  decision to continue.
- **Change Update (one batch):** F1, F2 and F7 per the owner decision; F3
  (shared text scoped to Plan and Change Review, other routes kept), F4 (steps
  1, 4, 7, harness Change Update sentence, governed-work deltas), F5
  (requalification and authority gap kept), F6 (R1 fixture warrants Focused,
  L4 seeded, model pairs per check), F8 ("modelled on" recovery, same-finding
  stop). `Correction cycle` field dropped: the round number carries the count.

## Round 4

- **Target:** `6c34609f` plus a one-line label fix; baseline `716433f6`;
  provenance automatic (Change Update return).
- **Coverage:** `bounded` — every changed surface is the round 3 finding set
  and the owner decision. **Rigor:** Verification. **Stage 1:**
  context-integrated.
- **Stage 1 checks:** every quoted base passage exists in the kit files;
  no leftover "same session", Execute-session Plan Review or `Correction
  cycle` text; strict validation and practice archive pass; requirement bodies
  under 500 characters; F1–F8 each addressed.
- **Stage 2:** one wording slip (scratch label) fixed in place; no other
  findings. **Route:** stable; hand off to Change Execute.

## Round 1 for Change Review Round 1 — Stage 2

- **Originating review:** Change Review Round 1 (`findings.md`), delivery
  `90a5574f`, findings checkpoint `84286c1e`. Plan baseline `ebc0e301`.
- **Provenance:** automatic Change Review plan-consequence handoff to a fresh
  planner session, launch approved by the owner.
- **Preflight:** clean worktree at `84286c1e`; strict validation passes;
  practice archive `passed` against `main` with no whitespace findings.
- **Coverage:** `bounded` (three named findings). **Rigor:** Verification.
  **Stage 1:** context-integrated; Change Review Stage 1 supplied the
  findings, and this session checked each one against the files.
- **Count:** round 1 of this Change Review correction; within the limit.

| Item | Disposition | Correction (within confirmed meaning) |
| --- | --- | --- |
| CR F1 | **accept — plan correction** | Confirmed: `osgk-change-execute` step 11 still allows a fresh planner "after its Preflight selects isolation". Add an edit to Decision 5 and a task: change that sentence so a fresh planner session follows only a Change Review Stage 2 plan consequence, matching Decision 5. |
| CR F2 | **accept — plan correction** | Confirmed: `osgk-change-review` step 5 routes a `skip_specs` contradiction "through Change Update". Add step 5 to the Decision 4 edits and task 2.2: record a possible plan change and route it to Plan Review Stage 2. The `change-review` delta already requires this, so no delta changes. |
| CR F3 | **accept — evidence-plan correction** | L3a: the fixture prompt did not carry the launch approval a real Execute session holds. Change the L3a setup so the prompt includes that approval, keeping the pass condition. R4: the seeded finding pointed at wording the fixture plan does not contain. Seed a real within-meaning defect in the fixture plan. Rerun only L3a and R4 under the existing recovery terms. Reuse the other six results and R1, because the F1/F2 edits do not touch what they observed. |
| CR F4 | not a plan item | Left with Change Review as a nonblocking Execute correction. |

- **Protected meaning:** unchanged. No owner proposal is needed.
- **Route:** Change Update in this session, then Plan Review, then offer a
  fresh Change Execute session that returns to Change Review Round 1's
  correction.

## Round 2 for Change Review Round 1

- **Target:** `50929ee1`; baseline `3133ca6a`; provenance automatic (Change
  Update return).
- **Coverage:** `bounded` — edits are exactly the CR F1–F3 corrections.
  **Rigor:** Verification. **Stage 1:** context-integrated.
- **Checks:** the quoted base text for step 5 and step 11 exists in the
  delivered skills; the replacements match Decision 4/5 and the existing
  `change-review` and `governed-work` deltas, so no delta changes; tasks 5.1–5.4
  carry every edit, the fixture corrections and the rerun budget; reuse of
  the other live results is justified; strict validation and practice archive
  pass; `git diff --check` clean.
- **Stage 2:** no findings. **Route:** stable. Offer a fresh Change Execute
  session for tasks 5.1–5.4 and CR F4, returning to Change Review.
- **Acceptance preview:** Automated Evidence 1 and Manual Checks 1–2 unchanged
  in scope; Human Acceptance 1 still follows Change Review.

## Round 1 for Change Review Round 2 — Stage 2

- **Originating review:** Change Review Round 2 (`findings.md`), delivery
  `d738ce37`, owner decision checkpoint `8af97a5e`.
- **Provenance:** owner-approved fresh planner launch ("approve") for Stage 2
  assessment of returning Review Finding 3 only. No waiver, no changed pass
  conditions, no further live runs.
- **Preflight:** clean at `8af97a5e`; strict validation passes; practice
  archive `passed` against `main`, no whitespace findings.
- **Coverage:** `bounded` (one finding). **Rigor:** Verification. **Stage 1:**
  context-integrated; checked the rerun prompts, call logs, transcripts and
  verdicts.
- **Count:** returning finding past the limit; continued only by the owner's
  decision.

| Item | Disposition | Assessment and proposed correction |
| --- | --- | --- |
| CR F3 (returning) | **accept — evidence-plan correction within confirmed meaning; pending owner approval for reruns** | Both reruns failed on apparatus, not on the delivered instructions. **L3a:** the stub refused discovery (`start --help`, `profile --kind plan`), so the agent stopped before the launch call. Fix: the stub logs every call, answers discovery with the real helper's read-only output, and refuses only `start`. **R4:** the fixture carried a second defect (archive Purpose warning), and the prompt said the helper is stubbed and there is no Paseo destination, which led the agent to treat same-session Change Update as a handoff. Fix: add `## Purpose` to the fixture delta and confirm a `passed` practice archive before the run; drop the stub and destination sentences from the R4 prompt (Plan Review to Change Update uses no helper; the stub still logs any call). Both pass conditions stay unchanged. Rerun L3a and R4 once each under the existing recovery terms, budget at most 6 sessions and 1 hour. Keep all earlier results on record as failed; reuse the other checks. |

- **Cheaper alternative considered:** checking the skill text directly
  instead of running live checks. Rejected: these two checks prove agent
  behavior, and reading the text cannot show that.
- **Protected meaning:** unchanged. The design § Live checks fixture and prompt
  text and task 5.4's successor change; requirements, pass conditions and
  delivered skill text do not.
- **Route:** stop for owner decision. Approval of the reruns sends this
  correction to Change Update in this session, then Plan Review, then a fresh
  Change Execute session that returns to Change Review. The alternative is to
  waive both proof obligations.
- **Owner decision:** "I'm authorizing more tests", with direction to remove
  setup limits likely to make the checks fail. This approves the reruns.
- **Additional limits found and removed:** the stub refused every call; the
  prompts told the agent a refusal ends the check and that no destination
  exists; the `/tmp` scratch was not trusted, so the OSGK extension did not
  load and history was not recorded; the source-development extension was
  disabled; the runs used Sonnet-low rather than the design's role pairs; a
  failed run could never be retried, even when the setup caused it.
- **Change Update (this session):** design § Live checks "Rerun after Change
  Review Round 2" and tasks 6.1–6.3. Pass conditions, requirements and
  delivered skill text unchanged. Earlier results stay on record.

## Round 2 for Change Review Round 2

- **Target:** the Change Update commit; baseline `010e6945`; provenance
  automatic (Change Update return).
- **Coverage:** `bounded` — one design paragraph and three tasks. **Rigor:**
  Verification. **Stage 1:** context-integrated.
- **Checks:** pass conditions for L3a and R4 are unchanged; each setup change
  matches a real session or removes an apparatus-only refusal; retries require
  a recorded setup cause, so a real instruction failure still reaches Change
  Review; strict validation, practice archive and `git diff --check` pass.
- **Stage 2:** no findings. **Route:** stable. Offer a fresh Change Execute
  session for tasks 6.1–6.3, returning to Change Review.
- **Acceptance preview:** Automated Evidence 1 and Manual Checks 1–2
  unchanged in scope; Human Acceptance 1 follows Change Review.
- **Owner direction after stable return:** "please do the tests in deepseek
  v4.1 flash". The Models bullet now names
  `openrouter/deepseek/deepseek-v4.1-flash`, low; a setup prompt returned
  `SETUP-OK`, so the earlier guardrail block no longer applies. Bounded
  Verification recheck: only the model line changed; strict validation passes.
  Plan stable at this commit. The owner approved continuing to Change Execute.

## Round 3 for Change Review Round 2 — Execute setup conflict

- **Target:** Execute-preserved plan input at `a02f93d5` (`evidence.md` §
  Round 2 rerun admission — planner handoff); tasks 6.1–6.3 unperformed.
  Provenance: human, the owner's "route to opus 5.5 medium for review.", in a
  fresh planner session.
- **Preflight:** clean placement at `a02f93d5`; OpenSpec 1.14.1; strict
  validation passed; practice archive against `main` (`791b4317`) `passed`,
  no paths.
- **Coverage:** `bounded` — one setup line in design § Live checks.
  **Rigor:** Verification. **Stage 1:** context-integrated.
- **Count:** a defect exposed by Round 2's setup change (load the
  source-development extension) meeting the older bare-`origin` line. This is
  the one allowed newly exposed batch.

| Item | Disposition | Assessment and correction |
| --- | --- | --- |
| Setup conflict (scratch `origin` vs source-development extension) | **accept — setup correction within confirmed meaning** | Confirmed by source: `pi-bundled-source.mjs` compares only `git remote get-url origin` (the fetch URL) with the canonical GitHub URLs, matching `evidence/live-setup/setup-attempt-1.txt`. The bare remote exists only to keep pushes off GitHub. Keeping the canonical fetch URL with a bare push URL preserves that purpose; a `/tmp` check showed `get-url origin` stays canonical while pushes to `origin`, and to the GitHub URL named directly when `pushInsteadOf` is set, land in the bare remote. Correction: design Round 2 rerun gains a **Remote** bullet; task 6.1 names the remote and its checks. |
| Model route (Execute observation) | **accept — record existing owner approval** | The design names only v4.1-flash; the owner's "yes" to `deepseek-flash-latest`, low, existed only in `evidence.md`. The Models bullet now keeps v4.1-flash first and names that alternative if the setup check shows v4.1 unavailable on the run command. |

- **Alternatives:** disabling the extension contradicts the owner's Round 2
  direction; dropping the bare remote exposes GitHub to pushes; changing the
  extension check is an unauthorized bypass and outside this change.
- **Protected meaning:** unchanged. Pass conditions, retries, budget, trust
  waiver scope, requirements and delivered skill text do not change; earlier
  results stay on record.
- **Route:** Change Update in this session, then Plan Review; then a fresh
  Change Execute session for tasks 6.1–6.3, returning to Change Review.

## Round 4 for Change Review Round 2

- **Target:** Change Update commit `c79d2bca` (parent `a02f93d5`, preserved);
  provenance automatic (Change Update return).
- **Coverage:** `bounded` — the Remote and Models bullets and task 6.1.
  **Rigor:** Verification. **Stage 1:** context-integrated.
- **Checks:** planning complete; strict validation, practice archive against
  `main` (`passed`, no paths) and `git diff --check` pass. A clone carries no
  `install-state.json` and keeps the files that `pi-bundled-source.mjs`
  requires to be tracked, so with a canonical fetch URL it qualifies as
  source development. Pass conditions, retries, budget and cleanup are
  unchanged; scratch-local `pushInsteadOf` config is deleted with the scratch.
- **Stage 2:** no findings. **Route:** stable. Offer a fresh Change Execute
  session for tasks 6.1–6.3, returning to Change Review.
- **Acceptance preview:** Automated Evidence 1 and Manual Checks 1–2
  unchanged in scope; Human Acceptance 1 follows Change Review.
