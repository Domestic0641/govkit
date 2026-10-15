# Plan Review

## Round 1 — Preflight

- **Entry:** automatic, from Change Initiate (`initiate:` checkpoint `0242eb76`, base `a6f5cda0`).
- **Placement:** branch `change/restore-governance-reminder-after-compaction`, worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/restore-governance-reminder-after-compaction`, Paseo workspace `wks_c83a27312c7e7f6f`. The tree was clean.
- **Diagnostics:** ordinary OpenSpec preflight `ready`. Status reports `isPlanningComplete: true` with proposal, specs, design and tasks done. Strict validation is valid.
- **Readiness:** the shared complete-plan check passes. Seven tracked tasks. One ADDED delta in `agent-action-runtime`, reconciled in design § "Accepted-owner and delta reconciliation". No `skip_specs` marker, which matches the behavior change.
- **Practice archive:** `openspec-archive-rehearsal.mjs --target-ref origin/main` (`fdd14fab`) returned `passed`, with `paths: []` and `detail: null`.
- **Coverage:** `new`, because there is no prior review baseline.
- **Rigor:** Focused challenge. The change has a bounded scope (one predicate in one hook), but its risk is safety-relevant: it relaxes a fail-closed check and reverses an earlier tested choice. The alternatives are few and already compared in the design, and the change is easy to reverse.
- **Stage 1 mode:** isolated, because the entry is automatic and the coverage is `new` with Focused rigor.

## Round 1 — Isolated Stage 1 dispatch

- **Reviewer choice:** owner Direction "Use Astra low". This resolves to local `pi-reviewer` with `openai-codex/gpt-6-astra` at reasoning `low`, the only installed "astra" model. The plan carries no reviewer choice.
- **Dispatch:** `session-handoff.mjs start --implementation paseo-review`, reviewKind `plan`, checkpoint `0242eb76`. The reviewer session `8ce25ca1-99a9-4007-99da-2023db661ebc` was stopped and archived (`cleanup: true`).
- **Result:** `refused` / `review-post-check-failed`, with differences `refs` and `worktrees`. No review result was admitted.
- **Observed cause (diagnosis, not a waiver):** the post-check snapshots refs and the worktree list across the whole repository. During the review window, other sessions committed `change/offer-paseo-session-handoffs` → `9a1e798d` (03:50:44Z) and `change/canonicalize-preflight-root-identity` → `01de7511` (03:49:52Z). This branch stayed at `0242eb76` with a clean tree. The reviewer most likely wrote nothing, but the post-check cannot prove that, so the failure stands.
- **Consequence:** this run has used its one isolated dispatch for this baseline. The standard's fallback is the external reviewer. An external reviewer needs a remote checkpoint, and no remote branch contains `a6f5cda0` or `0242eb76`.

## Round 1 — Retried isolated Stage 1

- **Authority:** owner Direction "The kit is fixed on this branch (f88cdbf9). Retry Plan Review." This is a waiver of the one-dispatch limit for this baseline, recorded as waived, not passed.
- **Kit:** `f88cdbf9` merges `46f1d214` from `offer-paseo-session-handoffs`, which scopes the post-check to the reviewed worktree. The plan files are unchanged since `0242eb76`.
- **Dispatch:** `pi-reviewer`, requested and observed `openai-codex/gpt-6-astra` / `low`. Session `94de366b-4f4b-4550-a27d-95420ebb8395`; cleanup `true`; post-check `completed`. Limitation: the check cannot detect pushes, writes outside the reviewed worktree, or changes to other branches, worktrees or the stash. Label `paseo-session: contained (pi-reviewer)`.
- **Result:** two findings and a Limitations section, summarized below.

### PR-1 — Negative tests do not isolate the new predicates

The reviewer found that task 1.3(b) adds a second, altered record, so it proves duplicate rejection, not the state-equality check. Task 1.3(c) appends a second errored result, so it proves duplicate-result rejection, not the error check. The "nearest expressible case" substitution could leave predicates untested. The fixture's existing `lostResult` option allows a single errored result.

- **Stage 2:** accepted; verified against `harness()` (`options.lostResult`, `tests/agent-action-runtime.test.mjs:109`).
- **Correction:** split the cases into one mismatched record, duplicate records, and exactly one errored branch result (via `lostResult` plus one `isError` append). Assert the setup cardinality before the hook runs. Replace the substitution clause with: any predicate the fixture cannot express is recorded as a proof limitation in `evidence.md`.
- **Class:** proof/task correction. It keeps the confirmed acceptance meaning ("negative cases … each produces no reminder").

### PR-2 — Documentation plan leaves unconditional visibility statements

The reviewer found two unconditional statements that the plan left in place: `.openspec-kit/docs/governance-confirmation.md:341–342` ("must remain available in the model context") and `docs/testing.md:164–165` ("must remain visible on continuation"). Both contradict the exception.

- **Stage 2:** accepted; verified at those lines.
- **Correction:** the Documentation Plan and task 1.5 rewrite each whole paragraph. They state that the result normally remains available, that a compaction-summarized result qualifies only through its single matching native record, and that every other loss blocks. Verify each complete paragraph against the ADDED requirement, not just by `grep`.
- **Class:** Documentation Plan correction within the confirmed scope.

### Stage 2 summary

- **Baseline:** both corrections keep the confirmed outcome, design and spec delta. They add no scope, apparatus or files beyond the two paragraphs already planned.
- **Reviewer limitations:** noted. The reviewer did not verify the owner's confirmation or run any tests.
- **Stability:** blocked until Change Update applies PR-1 and PR-2 and Plan Review re-enters with `bounded` coverage.

## Change Update — PR-1, PR-2

- **Authority:** owner "I approve correction".
- **Commit:** `eb143bfb` (`update:`), which touches `proposal.md` Evidence 2, `design.md` Documentation Plan and `tasks.md` 1.3 and 1.5.
- **PR-1 applied:** task 1.3 now has eight variants, each isolating one predicate, and each asserts its setup cardinality first. Variants (a) and (b) alter the in-memory branch rather than refusing the append, because a refused append fails earlier through history uncertainty and would never exercise the new check. Variant (d) uses `lostResult` plus a single errored result. The substitution clause is replaced by a proof-limitation record.
- **PR-2 applied:** the Documentation Plan and task 1.5 rewrite both whole paragraphs and specify the required statements. Verification reads each complete paragraph rather than relying on `grep`.

## Round 2 — Preflight and Stage 1

- **Entry:** automatic, from Change Update.
- **Placement:** branch and worktree as in Round 1; tip `eb143bfb`; clean.
- **Readiness:** `isPlanningComplete: true`; seven tracked tasks; strict validation valid; `git diff --check` clean.
- **Practice archive:** against `origin/main`, `passed`, with no paths.
- **Coverage:** `bounded`. The changed surfaces are exactly the four sections above. The outcome, design decision, spec delta and the other tasks are unchanged.
- **Rigor:** Verification. **Stage 1 mode:** context-integrated, with no dispatch.
- **Stage 1 result:**
  - Each Round 1 finding is resolved at its named surface.
  - (a) and (b) now reach the new predicate, and (c) and (d) separate duplicate detection from state and error checks.
  - The two doc paragraphs are fully in scope.
  - No new defect was found.
  - Proposal Evidence 2 and tasks 1.3 agree; the design's conditions 1–3 are covered by (a)–(e).

## Stage 2 and stability

- **Result:** no open findings. **The plan is stable.**
- **Acceptance preview:**
  - Automated Evidence 1–3 are fixture tests in `tests/agent-action-runtime.test.mjs`.
  - Human Acceptance 1 is the owner's judgment after Change Review, using that fixture evidence. No live run is planned.
- **Waiver carried:** the one-dispatch limit for baseline `0242eb76`, waived by the owner's retry direction.
- **Execution authority:** none. Plan stability does not authorize Change Execute.
