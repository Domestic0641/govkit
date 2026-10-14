# Plan Review: allow-proof-neutral-setup-repairs

## Round 1

- **Reviewed checkpoint:** `ef058b45eba226711563784c8d994a14372eabe9` (base merge `55f36e6d`).
- **Entry:** automatic from Change Initiate after owner approval of the exact diffs.
- **Coverage / rigor:** new / Focused.
- **Stage 1:** external advisor, at the owner's direction ("i will route to external reviewer"). The owner returned the External Governed Work Packet manually into the presiding conversation; it was not published to an Issue. The advisor reported OpenSpec 1.14.1, strict change and spec validation clean, 7 delta operations across 5 specs, all accepted scenarios retained, and `git diff --check` clean.
- **Stage 2:** presiding local agent checked each finding against the checkpoint.

| Finding | Summary | Local check | Disposition |
| --- | --- | --- | --- |
| 1 (High) | W1 froze code, inputs and tools in every workflow, contradicting authorized implementation fixes, and implied effect permission from an unchanged claim | Confirmed against `change-execution` "An ordinary check fails" | Accepted; advisor's replacement for "Correct when the result is unchanged", one added and one revised `governed-work` scenario |
| 2 (Medium) | "2 per run" could renew per successor | Confirmed | Accepted; one cumulative recovery sequence with shared wall-clock limit; budget scenario and experiment-readiness wording revised |
| 3 (Medium) | Fast check required even when none exists | Confirmed | Accepted; conditional fast-check text and requirement wording |
| 4 (Medium) | Shared progress vs proof progress conflict; fixture scenario and case 6 could postpone a stop | Confirmed | Accepted; T1 reset ending, brittle-fixture scenario, case 6, "allowance never postpones an earlier stop" |
| 5 (Medium) | Long-running work omitted from I1, R1 and plan-review delta | Confirmed | Accepted; "long-running" added, "proposes" replaces "grants" in planning conditions |

Minimum sufficiency: corrections tighten wording on existing surfaces only; no new surface, tool, test or effect. Preserved: shared-rule placement, default 2 with justified owner-approved increases, wall-clock and fast-loop priority, experiment integrity rules, static proof, AGENTS block exclusion, Decision 8 limitation.

Proof consequence: Automated Evidence 3 and task 3.2 replaced with the advisor's case set and boundary cases. Automated Evidence 1–2 and Human Acceptance 1 unchanged.

Owner approval: "approve" (correction meaning and Change Update route). Route: Change Update, then Plan Review re-entry with bounded coverage.

## Round 2

- **Reviewed checkpoint:** `ba452535` (Update successor of `ef058b45`).
- **Coverage / rigor:** bounded (Findings 1–5 corrections only) / Verification, context-integrated.
- **Result:** every accepted correction is present in W1, T1, I1, R1, the five deltas, proposal Automated Evidence 3 and task 3.2. Three immaterial wording repairs were found: a mis-wrapped paragraph in "Plan recovery permissively", over-80-character lines in R1, P1 and the stop subsection, and "progress" aligned to "recovery progress" to match T1. They were applied as a same-meaning Update successor. No meaning change; no further findings.
- **Validation:** strict change and spec validation, `git diff --check`, `isPlanningComplete: true`; archive applicability unchanged from Round 1 (scenario counts preserved; brittle-fixture and budget scenarios modified in place).
- **Acceptance preview:** Automated Evidence 1–3 assessable after execution; Human Acceptance 1 outstanding.
- **Status:** stable. Plan stability grants no execution authority.

## Round 3

- **Reviewed checkpoint:** `044a6957` (Change Update after Change Review round 1; see `change-review.md`).
- **Coverage:** complete corrected plan. **Stage 1:** external advisor at the owner's direction ("route toe xternal reviewer"); packet returned manually, not published. The advisor confirmed that all eight design diffs reconstruct against `55f36e6d`, that strict validation passes, and that archive scenario counts are kept.

| Finding | Summary | Local check | Disposition |
| --- | --- | --- | --- |
| A1 (material) | Canonical `change-review` scenario rejects any "undeclared failure or repair" | Confirmed; the same scenario also appears in "Change Review states exactly what an experiment proved", which the advisor missed | Accepted; new `change-review` delta modifies both requirements, adds the known-cause scenario to the successor requirement, and widens Evidence 3 and task 3.2 |
| A2 (material) | W1 summary dropped the conditional fast check and "after a correction aimed at it"; `governed-work` opening and the proposal's "per run" budget | Confirmed | Accepted; advisor's exact wording in W1, `governed-work` and the proposal |

Not adopted: rewrapping long delta lines that aren't otherwise edited (editorial only). Preserved: the split, F1 to F3, dropping I1, the other diff blocks, the default allowance, cumulative limits, experiment integrity, static proof.

Owner approval: "approve". Route: Change Update, then bounded Plan Review of A1 and A2.

## Round 4

- **Reviewed checkpoint:** `6f52d28b` (Update successor of `044a6957`).
- **Coverage / rigor:** bounded (A1–A2 only) / Verification, context-integrated, automatic entry.
- **Result:** A1 is present in both `change-review` requirements (scenarios 8→8 and 3→4, all accepted scenarios kept), plus the proposal, design reconciliation, Evidence 3 and task 3.2. A2 is present in W1 (applies to `55f36e6d` and reproduces the draft exactly), the `governed-work` opening sentence, Decision 1 and the proposal. The `governed-work` opening was shortened to stay under OpenSpec's 500-character requirement limit ("every obstacle in authorized work" became "all authorized work"; "dedicated" dropped) with no meaning change. No further findings.
- **Validation:** strict change and spec validation (23 passed), `git diff --check` clean.
- **Status:** stable. Route: Change Execute remediation, then return to Change Review.

## Round 5

- **Reviewed checkpoint:** `f6d9f8eb`, the Update successor of `3f34efb7` after Change Review round 2. Dispositions are in `findings.md`.
- **Coverage / rigor:** bounded to CR2-1 and CR2-2 / Verification, context-integrated, automatic entry.
- **Result:**
  - **CR2-1:** the N1 named-risk list now includes "the integrity of a controlled scored comparison", and the case check has a new terminal-experiment row. The R1 block on "no retry without a named risk" and the experiment terminal option in T1 and the deltas now agree.
  - **CR2-2:** the W1 summary carries the advisor's paragraph exactly, rewrapped at 80 columns. Decision 1 lists the added conditions. Task 3.2 requires the terminal case and a condition-by-condition summary comparison.
  - Tasks 1.1, 3.1 and 3.2 are reopened. Every other task stays complete.
- **Limitation:** T1 does not tell experiment authors to name the risk when choosing terminal failure. The case row assumes they do. A plan that omits the risk is now blocked correctly and has an obvious fix, so this is not a finding.
- **Validation:**
  - Both revised diffs apply strictly to `55f36e6d` with their exact hunk headers. The resulting `recovery.md` differs from `62c456da` only in the named-risk paragraph.
  - Strict change validation passes. Strict spec validation reports 23 passed. `git diff --check` is clean.
  - No spec delta changed, so archive applicability and the spec classification are unchanged.
- **Status:** stable. Plan stability grants no execution authority. Route: Change Execute remediation of W1 and N1, then Change Review round 3.

## Round 6

- **Reviewed checkpoint:** `44faf752`, the Update successor of `c181db25`. Completion stopped after the post-archive strict spec validation failed. The completion commit was never published, so it was discarded.
- **Coverage / rigor:** bounded to five over-length requirements / Verification, context-integrated.
- **Correction:** the wording changed with the same meaning. No requirement, scenario or behavior was removed.
  - `change-execution`, "Stalled methods…": "keep valid earlier evidence and rerun only affected proof" moved to a new scenario, "Reassessment keeps valid evidence".
  - `change-execution`, "Execution qualifies one bounded effect envelope": the wording is tightened.
  - `change-initiation`, "Plans name anticipated effects…": the recovery-terms sentence moved into the scenario "A live run needs recovery terms", which now includes the time limit and "freeze nothing else".
  - `change-initiation`, "Finite recovery envelopes…": the result-chasing prohibition moved to a new scenario, "A repair chases the observed result".
  - `plan-review`, "Finite recovery plans…": the three blocked kinds of term moved into the scenarios "Recovery terms are over-restrictive" and "Recovery terms have no finite limit or stop". The experiment challenge list moved to a new scenario, "Experiment recovery terms are challenged in full".
- **Validation:**
  - All five requirements are now under 500 characters. The longest is 497.
  - Strict change validation passes, and `git diff --check` is clean.
  - A trial archive in a throwaway worktree reported 1 added, 8 modified and 1 removed, and strict spec validation then reported 23 passed and 0 failed.
- **Effect on delivery:** none. No standard, skill or design diff changed. Automated Evidence 1–3 and Human Acceptance 1 still apply.
- **Status:** stable.
