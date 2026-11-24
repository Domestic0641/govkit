# Plan Review: change-complete-and-review-dispose

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate in the planner session (Paseo agent `ebc50bf5`), on 2026-11-24.
- **Placement:** branch `change/change-complete-and-review-dispose`, base `3908fa9a9` (local `main`), tip `7e46c72dd`, worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/change-complete-and-review-dispose`, clean.
- **Complete-plan readiness: ready.**
  - `openspec status`: proposal, design and tasks are done, and specs are skipped (`skip_specs: true`). `isPlanningComplete` is true and `validate --strict` passes.
  - There is one Evidence and Acceptance Plan (proposal: Automated Evidence 1–8, Live (d), (e) and (f), Human Acceptance 1) and one Documentation Plan (design).
  - There is no delta. Seven accepted specs are compared in design "Specification impact".
  - Task ledger: 14 groups.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change change-complete-and-review-dispose --target-ref main` returned `passed`, with no paths and no whitespace findings.
- **Coverage:** `new`.
- **Rigor:** Focused. The change builds irreversible effects (archive, merge, branch and worktree removal) and up to 30 paid live sessions. These effects run only in T, which has no remote. K is not normative and is installed only in T.
- **Stage 1:** isolated, through `session-handoff.mjs start --kind plan --coverage new --round 1`.
  - Pair from the change's `plan-reviewer` role: requested and observed `claude-bridge/claude-fable-5-2`, `low`.
  - `paseo-session: contained (pi-reviewer)`, session `f697484a`.
  - Post-check `completed`. It cannot detect pushes, writes outside the reviewed worktree, or changes to other branches, worktrees or the stash.

### Stage 1 result

The reviewer returned ten Review Findings (RF1 to RF10) and a Limitations section. It ran no commands. It took the owner's words, the commits and T as stated.

### Stage 2 dispositions

These checks were made in this session, not taken from the reviewer:

- `action.mjs:689` returns `not-built` for any action outside `ACTIONS`. The not-built assertions are at `check-actions.mjs:684`, `:696–707`, `:1331–1358` and `:1811–1848`; `check-session.mjs:325–326` and `:1250`; and `check-framework.mjs:242`, which uses `integrate`. `check-records.mjs:811` asserts that `checkpoint-publish` keeps its paragraph (RF1).
- F `record-completion` (`framework.md:979`) says the archived route commits the follow-up files. F `follow-up`, "Committing" (`:4672`), puts a change's drafts under an ignored path in its worktree until a route commits them onto `ideas`. F's `archived` route also writes the idea ledger's realized disposition (`:1003`) (RF3).
- `route.mjs` `commitChange` stages only the change folder (RF4).
- F `review.correction-routing`, "The round count" (`:2994`), says that owner direction starts a new count at one, and that a decision to continue past the limit continues the same count. `ledger-query rounds` returns only the latest recorded number (RF5).
- F `review.dispose`'s Notes (`:1398`) say the target action's command pastes the accepted lines as open items. `admitExecute` and `reentryReading` work per task (RF6).
- `session-adapter.mjs:24–27` puts the request root under `TMPDIR` (RF8).
- `grep "Not built yet"` shows eight of the nine helpers. `openspec-archive-rehearsal` has no such paragraph. `trace/table/facts.md:50` and `:364`, and `docs/rule-mechanics.md:112–113`, name C6 or "Defined". F has no `cleanup` entry (RF9).
- `openspec/specs/live-behaviour-checks/spec.md`: "A run that completed and failed SHALL never be retried" (`:82`), three runs for a safety or authority gate (`:107`), and change and preserve claims (`:9`) (RF10).

| Finding | Disposition | Class | Route |
|---|---|---|---|
| RF1. Existing checker cases break earlier than planned | **Accepted.** Each invalidated case is named in the task of the group that breaks it. The not-built fixture is a test-only action id outside `ACTIONS` from group 5 on. `check-framework`'s not-built command becomes `kit-update`, which C6 does not build. `check-records`' `checkpoint-publish` assertion flips in 10.1. `check-interface` group 11 follows each helper's group | Bounded; D7, D11, tasks 5.1, 6.1, 8.1, 10.1 | Change Update |
| RF2. "Every checkout unchanged" contradicts the fast-forward | **Accepted.** The invariant is restated: building the merge touches no checkout. Afterwards only the one clean checkout that holds the default is fast-forwarded, and every other checkout is unchanged | Bounded; D3, D4, proposal AE1, D12 D-3, task 1.1 | Change Update |
| RF3. The `archived` route omits its `ideas` writes | **Accepted.** The route commits the follow-up files and, when the owner confirms, the realized disposition onto `ideas` through `route.mjs` (`prepare`/`commit`, with `follow-up-moved`), after the completion commit and before `integrate`. Cleanup keeps a worktree that still holds uncommitted drafts. Cases are added | Bounded; D1, D5, AE4, task 6.2, 7.1 | Change Update |
| RF4. The blocked route and the re-run after a committed completion are unplanned | **Accepted.** The blocked route after `archive-change` commits the action's own effects (the change's archive folder, the specs the archive touched, and the saved inventory's rewrite sources), with the generic blocked trailers. Any other dirty path refuses. A re-run of `archived` with a completion commit at the tip makes no second commit. It re-runs `integrate` when the default is unchanged since the check. When the default has moved, it refuses `default-moved (stop)` and names the steps to repeat. Those steps end in a successor completion entry and commit. Cases are added | Bounded; D1, AE3, AE4, tasks 5.2, 6.2 | Change Update |
| RF5. The round count departs from F | **Accepted.** The wording now follows F. A new count opens at 1 when the Round section quotes the owner's direction and the message it came in. Otherwise the round is the previous round plus 1. `--continue` continues the same count past the limit. Cases cover a new count after owner feedback, the third unattended round, and continuing | Bounded; D6, AE6, task 8.2 | Change Update |
| RF6. The in-planner revision chain has no no-model proof | **Accepted.** `rework` is executed as open items: `change.execute`'s start pastes the accepted lines. `are-the-tasks-done` counts the change as done only when each line has an evidence entry naming it, and the tasks stay ticked. A no-model case runs the chain from `rework --where here` to `change.complete`'s start | Bounded; D8, AE6, task 8.2 | Change Update |
| RF7. The step shrink goes beyond M3's marks | **Narrowed.** No per-paragraph list. The plan gives a testable criterion instead. A sentence leaves only if it is a reading list, a mechanical sequence or a fact the command prints, and its trace row names the command output that replaces it. Judgment sentences, every `Blocked if`, the stops and the Notes' word-for-word wording stay. The evidence entry lists every removed sentence for Change Review | Bounded; D1, D10, task 5.3 | Change Update |
| RF8. The practice store is in the temporary folder, and it holds two files | **Accepted.** The store moves to `<git common dir>/osgk/complete/<name>/`, which is durable on the host and outside every tracked tree. The "only carried state" sentence is corrected to name both files. If the inventory is missing after the archive, it is recomputed from `HEAD`, the pre-archive state, and the step says so. A missing practice result makes `integration-check` run rather than reuse, as F says | Bounded; D1, D3, task 1.2 | Change Update |
| RF9. Documentation count and gaps | **Accepted.** The count is now eight. Task 3.2 edits the rehearsal's Definition and Kit source instead. `facts.md` and `docs/rule-mechanics.md` are added to the Documentation Plan, and so is a `cleanup` helper entry in F | Bounded; Context, Documentation Plan, tasks 3.2, 7.3, 11.1 | Change Update |
| RF10. "Under `live-behaviour-checks`" is not shown | **Accepted.** A repeat after a K fix is a new run on a new tip, and the failed run is kept with its verdict. The authority gates (removal only on a release, nothing routed at the round limit, the scope and lock refusals) are command refusals proven without a model. The live rows observe route choice, one run each, and this is stated as the reason. The surfaces table gains change and preserve claims. The restart is no-model only and is claimed nowhere live | Bounded; Specification impact, D12, surfaces table | Change Update |

**Coverage of the correction:** `bounded`. No correction replaces the result or its framing. RF5 restores F's wording. RF3 and RF4 add what F already requires. **Minimum sufficiency:** unchanged. Nothing is added beyond what the findings name, and no work is removed.

## Round 2

### Preflight

- **Entry:** automatic, the Change Update return for round 1's RF1 to RF10.
- **Placement:** same branch and worktree, base `3908fa9a9`. Reviewed tip `7d7ca2bb5` (successor of `22ef50798`), clean.
- **Readiness: ready.** `validate --strict` passes and `isPlanningComplete` is true. The changed paths are `design.md`, `proposal.md` and `tasks.md` only. The `skip_specs` classification is unchanged: no accepted behaviour contract changes.
- **Practice archive:** `passed`, with no paths.
- **Count:** round 2 of the count opened by the automatic first review. **Coverage:** `bounded` (a Change Update return). **Rigor:** Verification. Stage 1 runs in this session.

### Stage 1 (in this session)

I checked each RF's correction against the diff `22ef50798..7d7ca2bb5` and against K's code. RF1 to RF10 are each realized where the round 1 table says. Two new defects came out of the corrections themselves:

- **P2-1.** D8 records a rework's evidence as `task: none` with a `line:` property. The change-ledger evidence template (`K/templates/change-ledger/evidence.md`) has no `line` property, so `record-header` would refuse it. `task: none` is reserved for the tests entry before the delivery commit, so it would also confuse `no-tests-entry`.
- **P2-2.** D11 still says that `check-actions` and `check-execute` "gain only" new cases. D7 now replaces existing cases in four checkers.

### Stage 2 dispositions

| Finding | Disposition | Class | Route |
|---|---|---|---|
| P2-1 | **Accepted.** The rework's evidence entry takes `task:` as the task whose delivered output the line concerns. Its `source` names the disposition entry and line. `are-the-tasks-done` matches the open item by that `source`, on an entry later than the disposition | Bounded; D8, task 8.2 | Change Update |
| P2-2 | **Accepted.** D11 says the checkers keep passing, with the cases D7 lists replaced in the group that breaks them | Bounded; D11 | Change Update |

**Coverage:** `bounded`.

## Round 3

### Preflight

- **Entry:** automatic, the Change Update return for round 2's P2-1 and P2-2.
- **Placement:** same branch and worktree, base `3908fa9a9`. Reviewed tip `0919d7da3` (successor of `5e358a54c`), clean.
- **Readiness: ready.** `validate --strict` passes and `isPlanningComplete` is true. The changed paths are `design.md` and `tasks.md`. The `skip_specs` classification is unchanged.
- **Practice archive:** `passed`, with no paths.
- **Count:** round 3 of the same count, which is allowed. A fourth round would have stopped for the owner. **Coverage:** `bounded`. **Rigor:** Verification, in this session.

### Stage 1 (in this session)

- The diff `5e358a54c..0919d7da3` realizes P2-1 in D8 and task 8.2, and P2-2 in D11. No `line:` property or `task: none` rework entry remains in the change.
- Nothing new was exposed.

### Stage 2

No item needs disposition or correction. **The plan is stable at `0919d7da3`.**

**Acceptance preview.** Each label has a planned producer and a recorded place:

- Automated Evidence 1–8 come from `check-complete` and the named checker cases (tasks 1–10, AE numbers in each Proof).
- Live (d), (e) and (f) come from tasks 13.1–13.3, scored by `verify.mjs`, with the command scan on every run (12.2).
- Human Acceptance 1 is the summary at the head of `evidence.md` (14.2) and T's session list after run (f).

No acceptance is inferred.

**Execution authority:** recorded in [`proposal.md`](proposal.md), "What confirming covered": "Change Execute once Plan Review returns the plan stable". It covers the executor launch on the `executor` role (Opus 5.5 low).
