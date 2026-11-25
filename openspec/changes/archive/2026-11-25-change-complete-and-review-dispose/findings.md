# Findings: change-complete-and-review-dispose

## Change Review round 1

### Preflight

- **Entry:** automatic, Execute #9's delivery handoff (ask-on-escalation) to this planner session.
- **Delivery:** `0193b88ec`. All 51 tasks are done, `validate --strict` passes and the worktree is clean. The baseline is `45a358469`, the stable Plan Review. The merge `6d6459779` (main at `a1818d280`) is out of scope.
- **Count:** round 1 of a new count. **Coverage:** `new`, the first complete delivery. **Rigor:** Focused.
- **Stage 1:** isolated, on the change reviewer role (the planner's pair, Opus 5.5 medium, `pi-reviewer`), session `4a4e36c6`. The helper's post-check completed and the return validated.
- **Stage 1 limitations, as the reviewer stated them:**
  - it had no shell, so it ran no checker and diffed no commits;
  - it did not read R;
  - it read only parts of `check-complete`, `action.mjs` and `session.mjs`;
  - it did not inspect the ports of `rehearsal`, `link-inventory`, `publish`, `branch-cleanup` or `integration-check`.

### Stage 1 result (summary)

Most of the delivery conforms. The conforming parts are:
- the helpers, both actions, the D7 handoffs and the C5 returns;
- the store location;
- the round count (RF5);
- the shrink criterion (RF7);
- the replaced checker cases;
- E-1 to E-5 and F-1 to F-3, with the stopped runs kept.

Six returned items (FI1 to FI6) and nine review findings (RF1 to RF9) follow.

### Stage 2 dispositions

The planner checked these claims against the code:
- `complete-route.mjs` reads no acceptance entry before the `archived` route;
- `integrate.mjs:138` always passes `localOnly: true`;
- `branch-cleanup.mjs:91` throws for published mode;
- `complete-steps.mjs` merges with `-X ours`;
- `action.mjs:259` uses `src.includes(ln)`.

| Item | Disposition | Class | Route |
|---|---|---|---|
| FI1 D-1 class vs reach | **Owner decision.** D8's sentence keys the starting position on class `fidelity`. F defines fidelity against what was approved, so a wording change the owner asks for classes as substance. The plan sentence is the defect, not the run. Recommendation: keep D8's starting position and reword it to key on reach (delivery reach, no protected meaning changed), with the D-1 scorer aligned. Record d = pass and d-l1 = fail as the live result, with no new run. d-l1's `carry-on` re-approval of the meaning is recorded as a limitation | Plan (D8), owner-reserved | Owner, then Change Update |
| FI2 no `approved: yes` check | **Accepted.** F says acceptance is never inferred. The `archived` route must refuse `no-acceptance (retry-safe)` unless an acceptance entry with `approved: yes` names the admitted delivery commit and comes after the latest `not accepted`. `draftCompletion` uses the same filter. Add a no-model case | Plan (D1, AE4), bounded; enforces an existing F rule | Change Update, then Execute |
| FI3 `approved: no` filter has no case | **Accepted.** Add a group 10 case, as task 13.4 requires | Implementation | Execute |
| FI4 publishing-path cleanup | **Owner decision.** D4 defines cleanup only on the local-only path, and the publishing path has none (a plan gap). F still describes remote deletion and "publishes it first" for a withdrawn change. Recommendation: the withdrawn path refuses while a remote `change/<name>` exists; F's Definition and Effects mark published mode as not built; published-mode cleanup moves to C7 | Plan (D4, D5), owner-reserved scope move | Owner, then Change Update |
| FI5 starter observation | **Accepted.** Correct 14.1: only `send` is limited to the starter, `close` and `return` have fallbacks, and the block came from the apparatus. Record the refused close of `e8acd24d` as unexplained | Record | Execute |
| FI6 rehearsal not rerun | **Accepted.** Rerun `rehearse.mjs` (no model) on the final apparatus | Proof | Execute |
| RF1 AE4 refusals compare HEAD only | **Accepted.** Wrap each refusal in `snapshot()`, plus a session-log comparison | Implementation | Execute |
| RF2 AE6 four of seven routes | **Accepted.** Add cases for `more research`, `revise sequence`, `revise meaning`, `rework --where apart` and round 4's `--continue` | Implementation | Execute |
| RF3 scan table missing from evidence | **Accepted.** Commit one row per hit (session, call, the command's first line, cause, disposition), fix the run (d) counts, and state that run (e)'s hits are undisposed as a stopped run | Record | Execute |
| RF4 D-2 follow-ups not live; summary overstates | **Accepted.** State both in the summary. Recommendation to the owner: no live follow-up run; rely on the no-model `ideas` commit cases | Record; owner informed | Execute |
| RF5 default update with `-X ours` | **Accepted as built, with a case.** The planner disposes the choice: the update applies only when every conflict is whitespace-only, and the change's side wins. Add a no-model case, including one where a path has a non-whitespace conflict, so the update is refused | Implementation | Execute |
| RF6 `became` reopen rule added in 12.1 | **Accepted.** It is needed for D6's same-session continuation, but it is new rule text. Add it to D6 and the Documentation Plan, traced | Plan (D6), bounded | Change Update |
| RF7 step cards miss step commands | **Accepted.** Within 11.1: name each `--step` command; say that `record-completion` drafts the entry and the Pre-integration line stays as written; correct `ready-to-archive`'s store sentence. Traced | Implementation | Execute |
| RF8 test hook unrestricted | **Accepted.** Accept only sections whose ids start `test.`, and refuse anything else | Implementation | Execute |
| RF9 substring match | **Accepted.** Match the line as a whole token | Implementation | Execute |

**Coverage of the corrections:** `bounded`. No correction replaces the result or its framing.

**Status:** not acceptance ready. FI1 and FI4 wait for the owner. After the owner's answers, the order is: Change Update (FI1, FI2, FI4, RF6), then Plan Review, then a new Execute for every implementation and record item, then Change Review round 2 in this session.

### Owner decisions and correction routing

- **Owner, confirmation 6:** "1. ok 2. ok yes add any live runs you think are needed."
  - FI1 is resolved as recommended: D8 is kept and keyed on reach.
  - FI4 is resolved as recommended: published-mode cleanup moves to C7, and the withdrawn path refuses while a remote change branch exists.
  - Live runs: the planner adds **d-l2**, a repeat of run (d) on the corrected tip with a follow-up to settle. It covers D-1 under the reworded sentence (repeated on the owner's word) and the follow-up half of D-2.
  - No other live run is needed. FI2's refusal, RF5's default update, FI4's refusal and the remaining dispose routes are command refusals or mechanics, which are proven without a model under D12's "one run per row".
- **Change Update `c66ef44b6`:** D1 (`no-acceptance`), D4 and D5 (publishing path, withdrawn refusal), D6 (the `became` reopen exception), D8 (reach-keyed), D12 (d-l2), the Documentation Plan, the proposal (confirmation 6, AE4, the C7 limit), and tasks group 15 (15.1–15.8), which carries every accepted item of the round-1 table.
- **Plan Review (bounded, Verification, in this session):** the update realizes exactly the dispositions above. Every round-1 item maps to a task in group 15. No other planned behaviour, bound or proof changes, `validate --strict` passes, and the budget stays inside 30 (12 used, about 4 more). **Stable.** Execution authority: the proposal's "What confirming covered" and confirmation 6.
- **Next:** a new Change Execute for group 15. Its delivery returns here for Change Review round 2, bounded and in this session.

## Change Review round 2

### Preflight

- **Entry:** automatic, Execute #10's delivery handoff (ask-on-escalation) to this planner session.
- **Delivery:** `29e5bb3b5`. 59 of 59 tasks are done, and the worktree is clean. The baseline is round 1's correction plan, `2ac1a2c9b` (owner update `f7e7695fa`).
- **Count:** round 2 of the count opened in round 1. **Coverage:** `bounded`. Per the helper, a bounded round is reviewed in the presiding session and not dispatched. **Rigor:** Focused, on group 15.
- **Planner checks:**
  - read the K diff `2ac1a2c9b..29e5bb3b5`: `acceptedYes`, the `published-branch` refusal, the kept remote branch, the `default-update-refused` refusal, the `test.`-only hook and the whole-token match;
  - read evidence sections 15.1–15.8;
  - ran `check-all`. It failed once on `check-complete` group 6 ("a temporary copy or checkout was left"), while another worktree's rehearsal was running on the same host. A rerun with a private `TMPDIR` gave 20 groups and 0 problems in 251.6 s.

### Findings

| Item | Disposition | Class | Route |
|---|---|---|---|
| R2-1 D-2 fails in d-l2 | **Planner premise error, plus a K gap outside C6.** D12 put the follow-up in the intent, so it belongs to the idea. F settles it at `change.propose`'s `became` close, not at the acceptance stop, so d-l2 tested the wrong stop. The run also showed that `change.propose` closes the idea over an unconfirmed follow-up, which F forbids. That is not C6's action. Recommendation: keep D-2 as a fail with both causes. The acceptance-stop half stays a named limitation, proven without a model (the `follow-up-open` cases and the `ideas` commit cases). Capture the `change.propose` gap as an improvement. No new run | Record and limitation; the K gap is out of scope | Owner, then the record |
| R2-2 D6 `revise meaning` edited by the executor | **Accepted as a fidelity correction.** F's route table maps `revise meaning` to `change.propose`, an idea action, and the built route already did this. The executor corrected D6's text without returning it. It should have been returned, but the correction changes no meaning; it aligns the plan with F and the built code. Ratified here | Plan text, fidelity | None |
| R2-3 publishing path keeps the remote branch | **Conforms** to confirmation 6 and D4/D5 (`published-branch (stop)`, `remoteBranch: kept`, cases with a local bare remote) | — | None |
| R2-4 `check-complete` group 6 counts shared temporary folders | **Accepted, minor.** `tmpCount` reads the host's shared temporary folder, so a concurrent rehearsal elsewhere fails the case. It passes in isolation. Review has no implementation authority. Recommendation: a short Change Execute makes the one-line fix (a private `TMPDIR` inside the checker) and reruns the checker. Then a bounded round 3 here, with no other scope | Implementation, bounded | Execute, with the owner's word |
| R2-5 recurring patterns | **Conforms.** 17 patterns, with totals reclassified across d, d-l1, f, e-l1 and d-l2. They are returned for improvement `command-usability-from-live-scans` (capture session `bcf93bfa`) | — | None |

**Status:** not acceptance ready yet. The owner decides R2-1 and whether R2-4 is fixed now or recorded as a limitation.

### Owner decisions, round 2

- **Owner:** "Proceed as recommended".
  - R2-1: D-2 stays a fail with both causes. The acceptance-stop half is a named limitation, proven without a model. No new run. The `change.propose` gap is captured as an improvement.
  - R2-4: fixed now.
- **Change Update:** tasks group 16 (16.1, 16.2) carries both. Nothing else in the plan changes. **Plan Review (bounded, in this session): stable.**
- **Next:** Change Execute for group 16, then a bounded Change Review round 3 here.

## Change Review round 3

- **Entry:** automatic, Execute #11's delivery handoff (ask-on-escalation). **Delivery:** `e73df342d`, with a clean worktree. **Count:** round 3 of the same count, which opened with round 1's owner review. **Coverage:** `bounded`, reviewed in the presiding session. **Rigor:** Focused, on group 16.
- **R2-4: conforms.** `check-complete:19` sets `TMPDIR` inside its own temporary root, which is removed with it. The executor showed the fix with a folder planted 4 s into the run: it fails group 6 before the fix and passes after it. `check-all` exit 0, 350.8 s; check-execute 37.7 s, inside its 60 s limit.
- **R2-1: conforms.** The evidence summary records D-2 as a fail with both causes. It names the acceptance-stop half as a limitation proven without a model (group 12), and lists it under "Limits you accepted". No new run. The `change.propose` gap is captured as improvement `propose-close-over-open-follow-up` (session `98cb2179`).
- **New findings:** none. **Status: acceptance ready.** The owner's acceptance is asked next. Review grants no acceptance or completion authority.
