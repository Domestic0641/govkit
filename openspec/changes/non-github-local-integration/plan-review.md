# Plan Review: non-github-local-integration

## Round 1

- **Entry:** automatic, from Change Initiate (`initiate:` commit `1b7cef468`), base `main@c2c5c5aa8`, branch `change/non-github-local-integration`, worktree `~/.paseo/worktrees/2zzjpg1o/non-github-local-integration`, clean.
- **Readiness:** `openspec validate --strict` valid; status `isPlanningComplete: true`; `skip_specs: true` (no accepted spec governs `openspec-kit2/`).
- **Practice archive:** `openspec-archive-rehearsal.mjs --target-ref refs/heads/main`: `passed`.
- **Coverage / rigor:** `new` / Focused (kit code on the integration path, an owner-authority grant, and a scored live run). Stage 1 isolated, read-only.

### Stage 1 (isolated, `pi-reviewer` claude-opus-5-5 medium, at `c17c5d754`)

Seven findings; validation clean.

### Stage 2 (presiding planner): each finding checked against the code

| # | Finding | Assessment | Disposition |
| --- | --- | --- | --- |
| 1 | `driver readiness` rebuilds T, refuses a remote and a non-empty budget, and uses a session | Valid (`driver.mjs:633-671`) | Corrected: D7 "Readiness" and task 3.2 drop `driver readiness` and use `start`'s own checks plus the recorded reads |
| 2 | From the archive, the apparatus resolves K to `openspec/openspec-kit2` | Valid (the path arithmetic checked) | Corrected: `C7A_KIT` is set and recorded for every apparatus command, and other location-relative defaults are checked (D7, task 3.1) |
| 3 | The granted route checks the remote-tracking default, so a second granted change loops on `default-moved` | Valid (`qualifiedDefault` returns `refs/remotes/origin/<b>` when `origin/HEAD` is set) | Corrected: D4 step 1 uses the local default throughout; new D4a records the local default on a not-GitHub remote when it contains the remote-tracking one; D5 case 8; task 1.3a |
| 4 | Frozen rows A-1 and A-2 cannot detect a grant the planner gave itself; the grant key is unsettled | Valid | Corrected: D7 sets the grant-judging rule before the run, plus a grant check outside the frozen rows; Risks, the evidence table and tasks 3.4 and 4.2 updated |
| 5 | The trace row was conditional; Effects was left unchanged | Valid (`trace/README.md`) | Corrected: D6's trace steps are unconditional; an Effects clause is added; task 2.1 |
| 6 | The pre-commit `primary-dirty` check is skipped on the granted path | Valid, low impact | Corrected: new D4b; D5 case 9 |
| 7 | "Same starting commit" is reinterpreted without saying so | Valid, low impact | Corrected: D7 "The starting commit" and D8 state the interpretation |

All seven corrections realize the confirmed meaning (route A, proof option 1) and add no new route, owner stop or scope. D4a keeps route A usable for more than one change, which the confirmed "as v1 does" implies. Round 2: `bounded`, context-integrated.

## Round 2

- **Coverage / rigor:** `bounded` / Verification, context-integrated (the Stage 2 corrections of round 1).
- **Checked:** each correction against its finding and against the code: D4 step 1 and D4a agree on the local default (on the first granted change on T, the local and remote-tracking tips are equal, so D4a records the local one and D4 compares it); D4b uses D1's test; D5 cases 8 and 9 cover D4a and D4b; tasks 1.3a, 2.1, 3.1, 3.2, 3.4 and 4.2 carry the corrections; the proposal's file list names `complete-steps.mjs`. No new route, stop, owner decision or scope.
- **Validation:** strict validation and the practice archive were rerun (results below).
- **Result:** no open finding. The plan is **stable**.
- **Validation results:** `openspec validate --strict`: valid. Practice archive (`--target-ref refs/heads/main`): `passed`.

## Round 3 input: completion in a fresh worker (owner, during Change Execute)

- **Owner's words (2026-11-26, planner session):** "also there is a big problem. completion should be happening in fresh context via worker session, not in main planning context. is the kit v2 not aligned with v1 kit in this regard?" After the explanation and the options: "1. and be sure to have fable low review the propsoed chnage to the card and agent instructions. this is delicate and there should be audit back to the original kit conversation ledger to ensure that we are CORRECTING and not INVENTING> and any divergences are intentional and approved."
- **Before this:** the owner stopped executor `238ff1c8` during run `u-l1`; the owner's "1" approved closing that run (done, `evidence.md` 3.3).
- **Stage 2 disposition (presiding planner):** plan-changing input; it widens K2's scope by the owner's explicit direction (completion's session context, `change.complete`'s card, rule `sessions.context`, a new worker action and its code). Classified **correction toward v1**, subject to the audit the owner required (design D9, "Audit"). Route: Change Update in this session, then Plan Review round 3, coverage `bounded`, Stage 1 **isolated on Fable 5.2 low** (owner-named), charged with the audit. Every divergence from v1 or from the conversion record that D9 lists goes to the owner for approval before execution resumes.
- **Preserved:** route A (D1–D4b), done in groups 1 and 2, unchanged; proof option 1 (a full v2 re-run with C7a's frozen apparatus); the owner decides promotion at Change Review. The re-run becomes `u-l2`, recorded as `v2-2`, because `u-l1` was stopped by the owner.

## Round 3

- **Entry / base:** after Change Update `0c41821fa`; base `main@c2c5c5aa8`.
- **Coverage / rigor:** `effectively-new` for design D9 (a new worker action, a changed rule `sessions.context`, a changed `change.complete` card and new enforcement code), on the owner's request for an isolated review; Focused. Stage 1 **isolated, Fable 5.2 low** (owner-named).
- **`skip_specs`:** reassessed and kept. D9 changes `openspec-kit2/`, which is outside `openspec/specs/` and governs nothing in this repository; no accepted spec changes and no delta exists.
- **The audit charge given to Stage 1** (`evidence/round3-review-charge.md`): check every claim in D9's audit table at its locator, search for any owner decision or ledger row that the table missed, and judge each element of D9's design as **restores v1**, **follows an existing v2 pattern or rule** (named), or **new** (an invention). Every **new** element must appear in D9's divergence list.
