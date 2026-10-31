# Plan Review

## Round 1 — 2026-10-31

- **Entry provenance:** human. The owner answered "Yes" to the offer to hand the complete plan to Plan Review.
- **Baseline:** `916e755b` on `change/check-integration-before-archive`, clean; trusted base `d60d7033` (= `main`).
- **Coverage / rigor / mode:** `new`, round 1 of the current count. Rigor Focused (workflow-instruction edits plus a lift of Governance's archived-target refusal for two more entries). Stage 1 ran context-integrated in the planner session. No isolated reviewer was dispatched (see Result).
- **Readiness:** `isPlanningComplete` true; all four schema artifacts present; ordinary preflight passes.
- **Archive rehearsal:** `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change check-integration-before-archive --target-ref main --json` returned `specs-invalid` on the baseline. Paths: `openspec/specs/agent-action-runtime/spec.md` and `openspec/specs/change-completion/spec.md`. Detail: four merged requirements exceeded 500 characters (`Local archive restrictions preserve independent receiving admission` and three change-completion requirements that the MODIFIED blocks had lengthened).

### Findings

- **PR1-1 (blocking, archive):** the merged specs fail strict validation because four MODIFIED requirements grew past 500 characters. Remedy: restate each paragraph within 500 characters and keep the detail in scenarios. Meaning unchanged.
- **PR1-2 (blocking, task completeness):** Task 1.3 did not say that `classifyPlacement` and the entry-compatibility checks must also accept an archived own-branch change for the two new entries; only `resumableArchivedChange` was named. A fresh executor could pass AE-5 on qualification alone and still hit a placement refusal. Remedy: add the check to task 1.3 and to AE-5.
- **PR1-3 (minor, task completeness):** Task 3.4 did not say that Execute's archived-correction mode must skip active-change diagnostics (`openspec status`, `instructions apply`), which cannot run on an archived change, as Complete's Resume section already does. Remedy: add to task 3.4.

### Checked without finding

- Outcome fit with the confirmed meaning: gate before the real archive, failure leaves the change active and routes to Execute, waiver scope, pass binding, recovery path.
- Minimality: the baselines in `design.md` are credible, and the retained binding rule and the Execute and Review admissions each answer an explicit owner requirement.
- Anchors: Complete steps 5, 6, 11 and the Resume section; `resumableArchivedChange`; the existing rehearsal and integration-check helper options; the testing-standard anchor.
- Delta specs: MODIFIED blocks copy all original scenarios; archive applicability proved by the rehearsal.
- Effect envelope and live-check recovery; the DP and task mapping; the roadmap trace (standalone, handoff note for the conversion roadmap); `skip_specs` not set and deltas present.

### Stage 2 disposition

- PR1-1 to PR1-3: accepted. All three stay inside the confirmed protected meaning (no change to outcome, requirements' behaviour, boundaries, acceptance or the effect envelope). Corrected in this session by a bounded Change Update, committed as the `update:` checkpoint after `916e755b`.
- **After the correction:** strict validation valid with no warnings; archive rehearsal `passed`.

### Result

- **Plan stability: not yet declared.** The rigor is Focused with `new` coverage, and the review standard routes that to an isolated Stage 1. This session did not dispatch one, because the owner did not request one and the model-role launch statement needs the owner's yes. The context-integrated Stage 1 above found and corrected three defects and no others.
- **Decision for the owner:** run an isolated Stage 1 (recommended), or accept this context-integrated review and treat the plan as stable.
- **Acceptance preview:** AE-1 to AE-6, LE-1, LE-2 and DE-1 each map to a requirement or claim in `design.md`. There are no Human Acceptance labels, and no owner acceptance is inferred.
- **Execution:** not started. Plan stability alone supplies no execution authority, and the owner asked to be consulted before further steps.

## Round 1 — isolated Stage 1 (appended 2026-10-31)

- **Dispatch:** `session-handoff.mjs start --kind plan --coverage new --round 1`. Reviewer session `95304280-f744-423f-ac43-067e37281699`, `pi-reviewer`, `claude-bridge/claude-opus-5-5` at `low` (host-file default under `ask-on-escalation`). Owner's "Yes" approved the isolated review. Baseline `d0048094`.
- **Reviewer limits:** it ran no validation, rehearsal or tests. The strict-validation and rehearsal results in the section above are this session's own and stand.

### Stage 2 disposition

- **R1-1 (material, blocking): accept.** D1 and task 1.2 do not say which Git environment applies to `worktree add`, the declaration read and the declared command. Correction: state the environment per step, with `GIT_INDEX_FILE` excluded from `worktree add` and the command, and the command running on the checkout's own index; state that `.git/worktrees` metadata is removed in cleanup and AE-2 checks that; add AE-3 cases running `git rev-parse HEAD` and `git status` inside the checked tree. The plan will also compare the simpler `git archive` into a plain temporary directory and choose one. This is a mechanism choice inside the confirmed meaning.
- **R1-2 (material): accept.** One rule: the correction's descendant becomes the `C` used for the integrated-tree computation. Align D6.2, the `change-completion` scenario and task 3.3.
- **R1-3 (material): accept, with a choice for the owner.** The plan must say whether Execute may edit `.osgk/integration-check.yaml`. Recommended: Execute may not, in either mode, without the owner's exact approval, because it is the easiest way to make a failing check pass. This tightens the confirmed meaning only in the safe direction.
- **R1-4 (minor): accept.** "SHALL pass or be exactly waived"; merge the two duplicated scenario pairs; name the Review finding kind that lets Complete resume.
- **R1-5 (minor): accept.** State the order Complete, recorded stop, Execute, and extend LE-2 to start without a recorded stop.
- **Plan stability:** not stable. All five findings are corrections inside the confirmed protected meaning except the R1-3 choice, which needs the owner's word. Route: bounded Change Update in this session, then Plan Review round 2 (bounded, in this session). Nothing edited yet.

### Change Update (owner approved: "Yes")

Bounded correction in this session, within the confirmed protected meaning, with the owner's decision on R1-3 (Execute may not edit `.osgk/integration-check.yaml` without exact owner approval).

- **R1-1:** D1 and task 1.2 now name the environment per step: object-directory variables only, never `GIT_INDEX_FILE`, applied to `worktree add`, the declaration read and (merged over `env`) the declared command, through a separate `storeEnv` option; worktree removal and prune in `finally`. `git archive` into a plain directory was compared and rejected, because a check that calls git would behave differently from a `--ref` run. AE-2 checks `.git/worktrees`; AE-3 runs `git rev-parse HEAD` and `git status` inside the checked tree.
- **R1-2:** the correction's descendant becomes the `C` used for the integrated-tree computation. Design D6.2, the Complete scenario and task 3.3 agree.
- **R1-3:** new Execute requirement and scenario, design D6.2 and tasks 3.4 and 3.5; Review records an unresolved finding unless the owner's approval is recorded.
- **R1-4:** "pass or be exactly waived"; the two duplicated scenarios removed; Review's resume condition is a no-defect finding in the archived `evidence.md`.
- **R1-5:** the order Complete, recorded stop, Execute is stated; LE-2 now starts without a recorded stop.

Strict validation valid with no warnings; archive rehearsal `passed`; `git diff --check` clean.

## Round 2 — bounded, in this session

- **Coverage / rigor:** `bounded`, round 2, context-integrated, Focused.
- **Stage 1:** each of R1-1 to R1-5 is resolved in the artifacts named above; the correction adds no behaviour beyond the owner's R1-3 rule and no new scope, boundary or envelope change. No new findings.
- **Acceptance preview:** AE-1 to AE-6, LE-1, LE-2 and DE-1 still map to requirements or claims; no Human Acceptance labels; no owner acceptance is inferred.
- **Result:** plan stable. Execution is not started; Change Execute needs the owner's go-ahead in a fresh session.

## Round 3 — bounded, in this session (after Change Review round 1)

- **Entry:** Change Review round 1 Stage 2 with the owner's approved simplification (see `findings.md`). Coverage `bounded`, context-integrated, Focused. A new count begins with this owner direction.
- **Change Update:** D4 now always reruns at step 11; the binding requirement replaced by "The integration-step rerun is a separate result"; AE-4 removed; tasks 5.1–5.4 added; task 3.6 reworded; proposal boundaries and impact aligned.
- **Stage 1:** the correction removes behaviour rather than adding it, keeps the owner's requirement that the integrating tree is the checked tree, and changes no boundary or envelope. No binding references remain outside the rejected-alternative note. No new findings.
- **Checks:** strict validation valid; archive rehearsal `passed`; `git diff --check` clean.
- **Result:** plan stable. Execution of tasks 5.1–5.4 is covered by the owner's approval of this route.

## Round 4 — bounded, in this session (after Change Review round 4, CR4-1)

- **Entry:** human, from the owner-requested disposition of the Change Complete pre-archive gate stop (`findings.md` round 4). The owner chose the fix ("Option a") and approved Plan Review as `bounded` after asking about coverage. A new count begins with this owner direction. Update checkpoint `726e7b6b`.
- **Coverage / rigor:** `bounded`, round 1 of the new count, context-integrated, Focused. The correction replaces one mechanism (D1: check the merged tree on top of the real `T` instead of on a store-only throwaway commit); outcome, scope, boundaries, envelope, requirements other than the two tied to D1, and sections 1 to 5 are unchanged. Step 11 and the archived-correction route are untouched.
- **Preflight:** strict validation valid with no warnings; practice archive against `main` (`d60d7033`) `passed` with no whitespace findings; `git diff --check` clean.
- **Stage 1:**
  - D1, the `project-integration-check` requirement and both scenarios, the `change-completion` scenarios, proposal and tasks 6.1 to 6.4 agree on one mechanism; no stale store-only-commit wording remains outside the rejected-alternative note and the superseded-task markers on 1.1 and 1.2.
  - The mechanism was checked on a scratch repository before it was written down: `HEAD` stays the real commit, `git write-tree` equals the checked tree and `git clone --local` succeeds.
  - Proof maps: AE-3 and AE-7 plus task 6.4 (the gate run on this repository's own declaration) cover the new requirement and the failure that caused the stop; AE-1/AE-2 are updated by task 6.2.
  - Wording changes to the Complete skill and the testing standard describe a mechanism only; they change no procedure order, so no new live behaviour check is required. LE-1 and LE-2 stand because they exercised step 11 and the archived-correction route, which are unchanged.
  - Documentation: tasks 6.3 and 6.2 cover the skill step 5, the testing-standard bullet and the helper `help` text; no new document.
- **Findings:** none.
- **Result:** plan stable. Execution of section 6 is not started; Change Execute needs the owner's go-ahead in a fresh session, then it returns to Change Review, and Change Complete resumes at its pre-archive gate.
