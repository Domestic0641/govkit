# Plan Review

## Round 1 — Preflight

- **Target:** change `autonomous-recovery-and-plan-scoped-effect-grants`, branch
  `change/autonomous-recovery-and-plan-scoped-effect-grants`, checkpoint
  `09d64913`; trusted base `main` at `1f19e891`; worktree clean.
- **Provenance:** automatic (Change Initiate handoff in the same session).
- **Round:** 1. **Correction cycle:** 0 of 2.
- **Complete-plan readiness:** passed (`isPlanningComplete: true`, strict
  validation valid, single-checkbox tasks, Human Acceptance as follow-up).
- **Practice archive:** `passed` against `main`, no paths. Earlier runs during
  initiation returned `specs-invalid` (requirements over 500 characters);
  initiation split them without changing meaning before the checkpoint.
- **Coverage:** `new`. **Rigor:** Focused.
- **Stage 1 mode:** isolated read-only (automatic, `new`, Focused).

## Round 1 — Stage 1

- **Route:** local contained `pi-reviewer`, plan-reviewer default pair
  `claude-bridge/claude-opus-5-5` medium (requested = observed), checkpoint
  `09d64913`. Result `completed` / `review-collected`, validation clean,
  post-check completed (cannot detect pushes or external writes). Usable.
- **Result:** [evidence/plan-review-round-1-stage-1.md](evidence/plan-review-round-1-stage-1.md),
  eleven findings (RF1–RF11).

## Round 1 — Stage 2 dispositions

| Finding | Disposition | Route |
| --- | --- | --- |
| RF1 numeric cap on local loops | Accepted. Cap applies to live, paid, external, shared or long runs and envelope effects; local loops keep progress/stop rules; define a recovery sequence. Matches owner's "follow the recovery rules". | Change Update (in meaning) |
| RF2 unbounded Execute↔Plan Review loop | Accepted. A failure recurring after a Plan Review correction ends autonomy; escalation cycles share the two-cycle count. Shared count is a meaning choice. | Owner decision D-A |
| RF3 Plan Review stays on planner pair | Accepted. Owner wanted Plan Review on medium; achieving it needs a fresh plan-reviewer launch after Initiate/Update (placement change) or narrowing the claim. | Owner decision D-B |
| RF4 `always-ask` keeps the launch question | Accepted. Proposed: `always-ask` deliberately keeps asking (owner's own setting); record limitation and classify replay per setting. | Owner decision D-C |
| RF5 offers left in route text and specs | Accepted. Widen deltas (governed-work, change-execution, plan-review, change-review) and `harness-workspaces.md:327`; role-neutral wording. | Change Update (in meaning) |
| RF6 reassessment text dropped | Accepted. Keep reassessment sentences in step 4. | Change Update (in meaning) |
| RF7 safety/privacy failures filtered through agent | Accepted. Proposed: privacy, safety, containment and permission failures go directly to the owner. | Owner decision D-D (confirm) |
| RF8 replay reads private logs outside envelope | Accepted. Proposed: classify without owner replies and state the limitation, so the envelope stays local-only. | Change Update (in meaning) |
| RF9 no-op / misnamed deltas, loose "test method" | Accepted. Remove no-op MODIFIED, RENAME mistitled requirement, keep manual-review authority rule explicit, add "proves the same obligation". | Change Update (in meaning) |
| RF10 sensitive-effect naming not shown to owner | Accepted. | Owner decision D-E (confirm) |
| RF11 extraction script does not reproduce data | Accepted. Script drops the `owner` field. | Change Update (in meaning) |

**Stability:** not stable. Correction cycle 1 waits for owner decisions
D-A to D-E because they touch protected meaning; in-meaning corrections will
be applied in the same Change Update.

## Owner decisions on round 1 (D-A to D-E)

Owner reply, summarized faithfully:

- **D-A:** accepted, provided Stage 2 reads the review history and judges
  whether a blocker is genuinely new. The limit is two retries against the
  same blocker; a genuinely new blocker resets it.
- **D-B:** isolated Stage 1 Plan Review on Opus medium; bounded Stage 1 and
  Stage 2 stay in the planning context on Opus low; Change Review stays on
  Opus low. Higher reasoning for a second retry is wanted but deferred.
- **D-C:** yes. **D-D:** yes.
- **D-E:** accepted; sensitive actions may be preapproved explicitly by the
  owner in the plan.

## Round 2 — Preflight and review (bounded)

- **Correction cycle:** 1 of 2 applied at `1cd0b71d` (Change Update, all
  RF1–RF11 plus D-A to D-E). The shipped model roles already match D-B, so
  Decision 5 and task 5.1 make no configuration or test change; proposal
  decision 3 is recorded as superseded.
- **Coverage:** `bounded` (diff against `833af88f`). **Rigor:** Verification,
  context-integrated; no reviewer dispatched.
- **Readiness:** strict validation valid; practice archive `passed` against
  `main`, no paths; `git diff --check` clean.
- **Stage 1/2 result:** each RF1–RF11 remedy and each D-A to D-E decision is
  present in proposal, design, specs and tasks. One defect exposed by cycle 1:
  stale model-role references in proposal Impact, design Migration Plan and
  Documentation Plan. Corrected as cycle 2 (in meaning).
- **Stability:** stable after cycle 2 at the checkpoint below. Execution
  authority: the owner's "approve." confirmed planning meaning including
  Execute (proposal decision 2), and the round 1 decisions are in meaning.
  Recorded dependency: Execute must wait for
  `proportional-fresh-context-review-routing` to be archived and integrated
  (task 1.1), which it is not yet.

## Round 3 — Owner-directed dependency removal (bounded)

- **Owner direction:** 3b is "indefinitely deferred"; the owner approved
  dropping the dependency ("Ok approve"). This is an owner-approved
  protected-meaning correction, not a review correction cycle.
- **Correction:** tasks 1.1–1.2 replaced by one base check against current
  `main`; proposal decision 1 marked superseded; design context, decisions
  preamble and risk updated.
- **Coverage:** `bounded`. **Rigor:** Verification, context-integrated.
- **Result:** strict validation and practice archive results recorded in the
  checkpoint commit; no other text depends on 3b. **Stable**, no recorded
  dependency remains.

## Round 4 — Change Review Round 1 findings (Stage 2)

- **Entry:** owner-approved fresh planner session, `findings.md` Round 1
  (RF1–RF3), checkpoint `5511341e`; delivery `858852de`/`9a8aa351`
  preserved. Practice archive `passed` against `main` (`1f19e891`), no
  paths. Strict validation valid. Coverage `bounded`; rigor Verification,
  context-integrated.
- **History:** none of these blockers has been corrected before; each starts
  its own cycle count at 0 of 2.

| Finding | Disposition | Route |
| --- | --- | --- |
| CR-RF1 Execute step 4 sends safety failures to the owner; Stop and return says Execute never returns to the owner | Accepted, plan defect copied from Decision 3. D-D already settled the meaning (safety goes to the owner). Correction: Stop and return excepts step 4's safety route, and the earlier-stop sentence stops claiming safety blockers go to Plan Review. Check the change-execution delta still agrees. | Change Update (in meaning), then re-Execute task 3.2 |
| CR-RF2 kit-run lifecycle launches and mandatory isolated reviews have no envelope treatment | Accepted, protected-meaning gap. Recommended rule: the envelope covers model calls that delivery itself makes. Lifecycle launches and reviews the kit routes between workflows are governed by the confirmed plan's launch authority and the review workflows' own reviewer selection, not by envelope entries. | Owner decision D-F |
| CR-RF3 replay "22 removed" ignores new stop types | Accepted as an evidence limitation. Add one sentence to the replay and evidence: review-permission stops and manual-launch fallback are not counted, so the tally is not a net benefit. Row classifications stay unchanged. | Change Update (task 6.2 limitation), with D-F |

**Stability:** not stable until D-F is answered and the correction is
applied and re-reviewed.

## Owner decisions on round 4

- **CR-RF1 (replaces D-D):** safety failures reach the owner only through
  Plan Review, which may fix, work around or reclassify them. This changes
  protected meaning, so the correction is no longer "in meaning".
- **D-F:** recommended rule accepted ("I agree with your recommendation.
  Please proceed."). Execution authority unchanged; owner did not withhold it.

## Round 5 — Change Update and bounded review

- **Change Update:** design Decisions 1, 3, 4, Effect envelope, Risks and
  Decision 6; change-execution requirement renamed in place to "Safety
  failures stop at once and escalate to Plan Review"; plan-review safety
  scenario; change-initiation lifecycle-launch requirement; proposal round 4
  decisions; tasks 7.1–7.5 (CR-RF3 is task 7.4). Cycle 1 of 2 for each
  blocker.
- **Coverage:** `bounded`. **Rigor:** Verification, context-integrated.
- **Check:** no plan text still sends an Execute safety failure directly to
  the owner (proposal line 170 is marked superseded); Stop and return and
  step 4 now agree; the envelope rule gives Change Review and planner
  handoffs no envelope stop. Strict validation valid, practice archive
  `passed` against `main`, `git diff --check` clean.
- **Acceptance preview:** Automated Evidence 1 and 2 unchanged plus task 7.5
  focused rerun; Human Acceptance 1 after Change Review.
- **Stability:** stable. Execution authority: the owner's confirmation of
  these corrections; start Change Execute for tasks 7.1–7.5.

## Round 6 — Owner-directed launch-policy correction (Stage 2)

- **Entry:** owner-approved fresh planner session; owner direction "ok update
  plan + execute." ([findings.md](findings.md) Review Finding 4), checkpoint
  `c288ab9a`. Human entry, context-integrated. Practice archive `passed`
  against `origin/main` (`1f19e891`), no paths. Strict validation valid.
  Coverage `bounded`; rigor Verification.
- **History:** a new blocker; cycle 1 of 2.
- **Audit check:** confirmed. Change Review skill lines 367–370, and Harness
  Workspaces lines 310–314 and step 1 (336–343), can ask for a launch
  yes that `ask-on-escalation` does not require. `selectPair` asks only under
  `always-ask`. No other consumer has the same wording: Execute line 236 and
  workflow-rules lines 81–86 already ask only when the setting requires it.

| Finding | Disposition | Route |
| --- | --- | --- |
| RF4 Transition approval and configured launch policy | Accepted. The owner directed and confirmed this protected-meaning correction. Correction: Decision 7 and task 8.1 change those consumers to apply the configured policy first. Owner approval of a covered lifecycle transition, including completion, is the transition authority and the launch provenance. Under default-tier `ask-on-escalation`, the configured pair launches without asking again. `always-ask`, higher-tier approval, `always-external`, missing-pair and placement safeguards stay unchanged, as do unmapped work sessions and direct `paseo run` launches. The governed-work delta changes the Change Complete scenario and adds a scenario showing the policy is applied first. No runtime change. | Change Update, then bounded Plan Review, then fresh Execute, then the originating Change Review |

- **Minimum sufficiency:** the baseline is three text passages plus one delta
  requirement. Nothing else is added. Runtime tests are reused because no
  executable file changes.
- **Execution authority:** "ok update plan + execute."

## Round 7 — Change Update and bounded review

- **Change Update:** design Decision 7, Decision 6 governed-work row and
  Documentation Plan; governed-work delta requirement text (policy first),
  Change Complete scenario, new "Acceptance without a completion direction"
  scenario; tasks 8.1–8.2; proposal decision record. The worker-role mapping
  moved from the requirement text into the scenario to meet the 500-character
  limit; its meaning is unchanged. Cycle 1 of 2.
- **Coverage:** `bounded`. **Rigor:** Verification, context-integrated.
- **Check:** Decision 7 keeps `always-ask`, higher-tier, `always-external`,
  unmapped work-launch and placement safeguards. The new scenario keeps
  completion authority separate from acceptance. Strict validation valid,
  practice archive `passed` against `origin/main` (one "requirement too
  long" warning found during the update and corrected), `git diff --check`
  clean.
- **Acceptance preview:** Automated Evidence 1 reused (no executable change);
  task 8.2 focused rerun. Only the Human Acceptance 1 claims that Decision 7
  affects are reassessed after Change Review.
- **Stability:** stable. Execution authority: "ok update plan + execute."
  Start Change Execute for tasks 8.1–8.2, then return to the originating
  Change Review.
