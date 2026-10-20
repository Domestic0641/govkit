# Plan Review: enforce-review-isolation-and-round-limit

## Round 1

### Preflight

- **Reviewed checkpoint:** `2aeb5efe` on `change/enforce-review-isolation-and-round-limit`; trusted base `a66bf102` (`main`).
- **Provenance:** automatic, from Change Initiate in the same session.
- **Readiness:** strict validation passed; `isPlanningComplete: true`; ordinary preflight ready.
- **Practice archive:** `passed` against `main` at `a66bf102`; no paths or findings.
- **Round count:** no earlier rounds; this is round 1 of 3.
- **Coverage:** new (first complete plan).
- **Rigor:** Focused. The plan changes review gating, the review helper's refusal behaviour and workflow rules, and it plans paid live model runs.
- **Stage 1 mode:** isolated, local route, `plan-reviewer` role pair `claude-bridge/claude-opus-5-5` / `medium` (Model roles, `ask-on-escalation`, default tier).
- **Dispatch:** `session-handoff.mjs start --kind plan` at `41610656`. That commit adds only this Preflight section, so the plan content is the same as `2aeb5efe`. Result `completed` / `review-collected`. Session `dfbeefa2` was ended and archived, and the post-check `completed`. Requested and observed pair: `pi-reviewer`, `claude-bridge/claude-opus-5-5`, `medium`. Validation found no problems. Result: [`evidence/plan-review-round-1-stage-1.md`](evidence/plan-review-round-1-stage-1.md).
- **Dispatch note:** the tool call timed out at 120 s while the helper went on running in the background. The helper finished on its own. Nothing was dispatched again.

### Stage 2 dispositions

| Finding | Disposition | Reason |
|---|---|---|
| F1: guard refusals return the external-reviewer packet | Accepted, blocking | Confirmed in `review.mjs`: `result()` adds `externalReviewer` and the packet to every refusal. A refusal must not hand back the isolated review it refuses. |
| F2: round counting ignores separate counts and D3 adds an escalation limit | Accepted, blocking | `review-and-response.md` gives a Plan Review entered for a Change Review finding its own count. The owner asked only to rename the escalation bullet, not to add a limit. |
| F3: the stub doesn't cover other `start` forms and runs have no end point | Accepted | Without the fix, a run could start real sessions or fail for reasons outside the test. |
| F4: the role pair might need confirmation | Accepted as a clarification | `ask-on-escalation` launches the default-tier pair with no question. The design now says so. |
| Minor: "before every other check" | Accepted | Reworded to "every other review-helper check". |
| Minor: `review:` commit prefix | Recorded | `41610656` used `review:` in an automatic run, which Operations reserves for manual record-only review. That commit is kept as it is. Later commits in this run use `update:`. |
| Minor: recorded vs dispatched checkpoint | Recorded | Covered by the Dispatch line above. |
| Minor: `--request-file` path | No action | The guard still applies. |

All accepted corrections keep the confirmed protected meaning: the outcome, the three fixes, the left-out items, L1–L6 and the pass bar. **Route:** Change Update in this session, then a bounded Plan Review round 2.

### Change Update applied

Scope packet: base `41610656`. Changed files: `proposal.md` (What Changes 1–3, Automated Evidence 1), `design.md` (D1, D2, D3, Evidence design: stub, runs, verdicts), `tasks.md` (1.2), `specs/governed-review/spec.md` (refusal carries no packet; external scenario) and `specs/plan-review/spec.md` (current-count rule; Change Review-entry scenario in place of the escalation scenario). Strict validation passed and `git diff --check` is clean. No other surface is affected.

## Round 2

### Preflight

- **Reviewed checkpoint:** the `update:` commit that follows `41610656`, on the same branch. Baseline `41610656`.
- **Provenance:** automatic, from Change Update in the same session.
- **Round count:** round 2 of 3 in the current count.
- **Coverage:** bounded. Every changed surface and its direct effects are listed in the scope packet above.
- **Rigor:** Focused.
- **Stage 1 mode:** context-integrated. No reviewer is started.

### Stage 1

I checked each change against its finding:

- **F1.** D1 now returns `handoffResult(..., '')` with no packet or `externalReviewer`. The governed-review requirement, its external scenario and task 1.2's check match.
- **F2.**
  - Proposal item 2, D2's quoted text and the plan-review requirement all define the count as the standard's current count. Escalations keep their own rule.
  - D3 is a label only.
  - The new scenario covers the Change Review-entry case.
  - The change-review requirement already counts `findings.md` rounds, which matches the standard.
- **F3/F4.** The stub refuses and logs other `start` forms. The verdicts count only `start --kind`. Runs end at the Stage 2 route, and the pair needs no question.

Nothing contradicts the confirmed meaning, and no new defect was found. The practice archive still passes (re-run at this checkpoint before the handoff).

### Stage 2

- **Dispositions:** no findings.
- **Result:** the plan is stable at round 2.
- **Planning readiness:** complete. `isPlanningComplete` is true, strict validation passed, and the task ledger covers every proposal item and evidence obligation.
- **Execution permission:** Change Execute may start under the owner's planning approval. That approval covers the effect envelope and the live-run batch.

### Owner feedback after round 2

The owner said: "and make sure the new cli command fails friendly so the agent can recover".

- **Stage 2 disposition:** accepted. It is owner-directed and adds to the guard's refusal behaviour. The outcome and the other fixes don't change.
- **Route:** Change Update in this session, then a bounded round 3.

### Change Update applied

Scope packet: base `a4b94a34`. Changed files:

- `proposal.md`: What Changes 1, Automated Evidence 1.
- `design.md`: D1, the "Friendly failure" paragraph with each refusal's `received`, `accepted` and `recovery`.
- `tasks.md`: 1.2, 1.3.
- `specs/governed-review/spec.md`: the refusal-content clause and the "Refusal tells the agent how to recover" scenario.

Strict validation passed and `git diff --check` is clean.

## Round 3

### Preflight

- **Reviewed checkpoint:** the `update:` commit that follows `a4b94a34`. Baseline `a4b94a34`.
- **Provenance:** automatic, from Change Update.
- **Round count:** round 3 of 3 in the current count, the last round within the limit.
- **Coverage:** bounded.
- **Rigor:** Focused.
- **Stage 1 mode:** context-integrated. No reviewer is started.

### Stage 1

- The recovery text agrees with D2's dispatch rule: never restate coverage, and stop for the owner at the limit.
- An unknown coverage value is routed to the guard, which is consistent with D1 placing the guard first.
- The tasks check the new fields.
- Refusals still carry no packet, so F1 still holds.

No new defect.

### Stage 2

- **Dispositions:** no findings.
- **Result:** the plan is stable at round 3. Any further correction would need an owner decision.

## Execute escalation E1: Scratch trust prerequisite conflict

This section is a Change Execute escalation. It is not counted toward the round limit.

### Preflight

- **Reviewed checkpoint:** `014b95f830bd8b94fbad0d0a9de39fa13925f4e4` (partial delivery from `execute:`), clean, branch `change/enforce-review-isolation-and-round-limit`.
- **Provenance:** an automatic Execute escalation, sent through the session-handoff helper under the owner's plan-confirmation authority.
- **Planning readiness:** `openspec status` reports complete, and strict validation passed.
- **Practice archive:** `passed` against `origin/main` (`a66bf102`). No paths and no whitespace findings.
- **Coverage / rigor:** bounded / Focused. Stage 1 ran in this session.

### Stage 1

- **Blocker:** Harness Workspaces § Paseo workspace provisioning says "Never write `trust.json` or grant Pi trust on the owner's behalf". The design's Evidence design and Effect envelope planned to add and remove one scratch trust entry.
- **Blocker history:** this is a new blocker. No earlier escalation or round mentions trust. This is correction cycle 1 of 2.
- **Safety assessment:** this is a permission conflict, but no safe fix needs a waiver. Pi's trust store (`dist/core/trust-manager.js`, `findNearestTrustEntry`) applies the nearest entry at or above the cwd. `~/.pi/agent/trust.json` already has `"/tmp": true`, set by the owner, and `/tmp` is not a symlink. So a scratch under `/tmp` is trusted without any write. Normal extension loading, the scenarios and the pass bar stay the same.

### Stage 2

- **Disposition:** accepted as a setup correction within protected meaning. The scratch is created under `/tmp`, and no trust entry is added or removed. The setup check must confirm that the extension loaded and that `trust.json` is unchanged; if the scratch is not trusted, Execute stops and escalates. This removes one effect from the envelope and adds none, so no owner question is needed. Outcome, requirements, specs and acceptance criteria are unchanged.
- **Change Update (this session):** `design.md` § Evidence design (Scratch) and § Effect envelope (Trust, Throwaway repositories); `tasks.md` 4.1 and 4.3.
- **Preserved proof:** all of Automated Evidence 1 and 2. No live run has started, so none of the run budget is used.
- **Result:** after the Change Update, the plan is stable. Change Execute resumes at task 4.1 under the owner's existing planning approval.

## Round 1 (from Change Review round 1, Finding 1)

This Plan Review was entered for Change Review round 1 Finding 1, so it starts a new count: round 1 of 3. Escalation E1 is not counted.

### Preflight

- **Reviewed checkpoint:** `39d6877308b3e56f88fe1d3321c64aa06fd972a0`, clean, branch `change/enforce-review-isolation-and-round-limit`. Trusted base `a66bf102` (`origin/main`).
- **Provenance:** automatic. The Change Review round 2 handoff was launched through the session-handoff helper under the owner's plan-confirmation authority.
- **Readiness:** strict validation passed; planning is complete; CLI progress 11/11.
- **Practice archive:** `passed` against `origin/main` (`a66bf102`). No paths and no whitespace findings.
- **Coverage / rigor:** bounded / Focused. One evidence finding against unchanged plan files. Stage 1 ran in this session.

### Stage 1

- **Finding (from `findings.md`):** all three L5 runs stopped at Preflight. The realized seed had no prior reviewed delivery checkpoint and no remediation diff, so context-integrated Stage 1 never ran. L5 is unproven, not failed.
- **Fit with the plan:** design § Evidence design calls for an L5 seed with "`findings.md` round 1 with one finding and a small remediation commit". A seed that a Change Review can admit (a real delivery commit reviewed in round 1, followed by a small remediation commit) carries out that description. It does not change it. So repairing the seed is a setup correction. The prompt and pass condition stay the same.
- **Envelope defect:** a faithful recovery needs 3 L5 runs to meet the 3-run pass bar. The confirmed terms do not cover that:
  - the recovery terms allow only 2 extra runs per scenario;
  - the envelope allows one scratch clone and one bare remote, and both were deleted in task 4.3;
  - the 4-hour window from the first live run has passed.

  Under the recovery standard these terms are too narrow: fixing an ordinary setup slip needs new approval. Session use is 19 of 30, so the count limit itself is not exceeded.
- **Preserved:** D1–D4 implementation, Automated Evidence 1–2, L1–L4 and L6 observations, the three original L5 transcripts (kept as recorded failures), and the verified cleanup.

### Stage 2

- **Disposition:** accepted, blocking acceptance readiness. The seed repair stays within protected meaning. The extra scratch, runs and time window enlarge the confirmed effect envelope, and that is a protected-meaning change, so it needs an owner decision before Change Update.
- **Recommended correction (option A):** extend the envelope for L5 recovery only:
  - one new `/tmp` scratch clone and bare remote, with the same origin and trust setup, deleted afterwards;
  - one setup check;
  - 3 L5 runs, plus up to 2 reruns for setup, provider or network failures;
  - at most 6 sessions and 1 hour, within the existing 30-session total.

  The L5 seed gets a genuine delivery commit reviewed in `findings.md` round 1 and a small comment-only remediation successor. The prompt and pass condition are unchanged. Change Update would edit design § Evidence design (L5 seed) and § Effect envelope (L5 recovery), and add tasks 4.4–4.6 (rebuild, run, delete). Afterwards Change Execute runs them, and Change Review rechecks L5.
- **Option B:** make no plan change. L5 stays inconclusive and goes to Human Acceptance as an explicit gap, recorded as waived, not passed.
- **Recommendation:** option A. It is the only route that proves the L5 claim, and its cost is small.
- **Route:** owner decision required. Plan stability is withheld until the owner chooses.

### Owner decision and Change Update applied

- **Owner decision:** "approv." in answer to the option A/B question above. Option A is approved: the L5 recovery envelope extension and the seed correction. This also confirms execution of the added tasks.
- **Change Update (this session), scope packet base `213dc5fb`:**
  - `design.md` § Evidence design: L5 seed admissibility note;
  - `design.md` § Effect envelope: "L5 recovery" entry;
  - `tasks.md`: new section 5 (tasks 5.1–5.3).

  Proposal, specs, the pass condition and the other scenarios are unchanged.
- **Minimum sufficiency:** the baseline is option B, no plan change, which leaves L5 unproven. The material difference is one scratch, at most 6 sessions and 1 hour. This is retained because it is the least work that proves the L5 claim. Nothing else is rerun.

## Round 2 (from Change Review round 1, Finding 1)

### Preflight

- **Reviewed checkpoint:** the `update:` commit that follows `213dc5fb`. Baseline `213dc5fb`.
- **Coverage / rigor:** bounded / Focused. Round 2 of 3 in this count. Stage 1 ran in this session.

### Stage 1

- The new envelope entry covers every effect in tasks 5.1–5.3: scratch, remote, setup check, runs and deletion.
- The recovery terms give a finite retry allowance (2 reruns) and a stop (budget, plus the existing stop conditions). An ordinary setup fix stays inside them.
- There are no remote-host effects, so no environment-readiness task is needed.
- The seed note supplies the realization Execute needs.
- The other scenarios are unaffected.

No new defect.

### Stage 2

- **Dispositions:** no findings.
- **Result:** the plan is stable.
- **Acceptance preview:** Automated Evidence 1–2 are preserved. Manual Check 1 L5 is pending tasks 5.1–5.2. Human Acceptance 1 opens after Change Review.
- **Execution permission:** Change Execute resumes at task 5.1 under the owner's option A approval.

### Owner direction after round 2: live-session model

- **Owner direction:** "all live sessions should use deepseek 4.1 flash". When asked to confirm, the owner answered "openrouter deepseek v4.1 flash". OpenRouter lists `deepseek/deepseek-v4.1-flash`; Pi's local model list does not show it yet.
- **Disposition:** accepted. The model choice is owner-directed. It affects only the remaining L5 recovery sessions, because no other live runs remain. The reasoning level is Pi's default, because none was specified.
- **Change Update (this session):** `design.md` § Effect envelope (L5 recovery): model, the setup-check gate and the limitation. `tasks.md` 5.1 check.

## Round 3 (from Change Review round 1, Finding 1)

- **Coverage / rigor:** bounded / Focused, round 3 of 3. Stage 1 ran in this session.
- **Stage 1:** the model change adds no new effect; the provider is a paid model call already in the envelope. An unrunnable model stops at the setup check rather than being swapped silently. The limitation is stated. No new defect.
- **Stage 2:** the plan is stable. Change Execute resumes at task 5.1 under the owner's option A approval and model direction.


### Owner-approved model correction after round 3

- **Source:** owner selected "deepseek flash latest", then approved the offered model correction and one bounded review round: "approve model correction. go".
- **Stage 2 disposition:** accepted. Replace the unavailable `openrouter/deepseek/deepseek-v4.1-flash` with `openrouter/deepseek/deepseek-flash-latest` for the remaining setup check and L5 runs, at Pi's default reasoning level. Pi's current inventory lists that alias. No live call has started in this recovery.
- **Scope:** design's L5 recovery envelope and task 5.1. Prompt, seed correction, pass condition, session/time limits, trust restrictions and cleanup are unchanged. Prior evidence is preserved. The result will describe the alias at run time, not a pinned version.
- **Minimum sufficiency:** without the correction, setup cannot run. One model substitution removes that prerequisite blocker; no new apparatus, runs or effects are added.
- **Route:** Change Update, then owner-approved bounded Plan Review round 4. Execution remains authorized by option A and this model direction.
- **Rewrite reconciliation:** design's model/limitation passage and task 5.1 retain exact executable identifiers and checks; the limitation now distinguishes a latest alias from a pinned version. This record states the owner's action and unchanged limits directly.

The live inventory's exact Pi ID includes a tilde: `openrouter/~deepseek/deepseek-flash-latest`. The design and task use that executable ID for the owner's selected Flash latest alias. This corrects the displayed spelling, not the selected model.


## Round 4 (from Change Review round 1, Finding 1; owner-approved continuation)

### Preflight

- **Reviewed checkpoint:** `c3685ec4`, successor to `22e00b9b`; original base `e61b6e79`. Exact change branch/worktree remains qualified and clean.
- **Authority:** owner approved the model correction and the offered bounded review beyond round 3: "approve model correction. go".
- **Coverage / rigor:** bounded / Focused. Stage 1 ran in this session; no isolated reviewer was started.
- **Readiness:** planning complete; strict validation passed; delivery ledger remains 11/14. Practice archive against `origin/main` at `a66bf102` passed, with no paths or whitespace findings.

### Stage 1

The design and task 5.1 use the same exact inventory ID, `openrouter/~deepseek/deepseek-flash-latest`. Pi's default reasoning level remains unchanged. Only remaining L5 recovery sessions use it. The alias limitation is explicit: results describe the selected alias at run time, not a pinned model version. Setup must still prove the actual model, extension loading, origin redirection and unchanged trust. The seed, prompt, pass condition, original runs, six-session/one-hour recovery budget, 30-session total and cleanup remain unchanged. No new defect was found.

### Stage 2

- **Disposition:** model correction accepted and reconciled. The corrected plan is stable.
- **Evidence / acceptance preview:** Automated Evidence 1–2 and other scenario observations are preserved; Manual Check 1 L5 remains pending tasks 5.1–5.2; Human Acceptance 1 remains pending Change Review.
- **Route:** fresh Change Execute resumes task 5.1 under option A approval and the owner's model correction. No new execution scope is added.
- **Rewrite reconciliation:** this review section was rewritten around the executor's next action and retained exact model ID, owner words, checkpoints, budgets, setup gates and evidence limitations. No unresolved meaning remains.
