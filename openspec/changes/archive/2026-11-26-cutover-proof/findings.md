# Change Review findings: cutover-proof

## Round 1

### Preflight

- **Entry:** automatic. Execute's delivery return from session `8ba19433` ("Delivery of change cutover-proof complete: tasks 45/45 at a6c919713"), received in planner session `2b11c179`. Provenance: `automatic`.
- **Placement:** branch `change/cutover-proof`; worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/cutover-proof`; merge base with `main` `2f48d44b5` (K1's merge at task 7.1); delivered tip `a6c919713`, clean.
- **Diagnostics:** `openspec status`: planning complete, specs `skipped` (`skip_specs: true`). Apply instructions: 45 of 45 tasks, `all_done`. Strict validation: valid.
- **Round count:** round 1 of the first Change Review count. There is no earlier `findings.md`. `plan-review.md` holds Plan Review rounds 1 to 8 only.
- **Coverage:** `new`, the first complete delivery. **Rigor:** Deep: a controlled scored experiment, a live GitHub run, and kit command changes.
- **Stage 1 route:** isolated and read-only, dispatched by the session helper (`--kind change --coverage new --round 1`), on the change-reviewer role.
- **Baseline:** the plan as stable at Plan Review round 8 (`4035f994e`). The delivered commits are `042cc01b2..a6c919713` with K1's merge `3a956b81f`, so the change's own diff is read against `2f48d44b5`.

### Stage 1

- **Model, owner direction:** the first dispatch selected the overlay's change-reviewer pair, Opus 5.5 high. It started session `9f5280e5`, which was archived, and returned `review-cleanup-failed`. The owner then directed "Use fable low I didn't approve opus high". That attempt's output is not used.
- **Review:** dispatched again with `--model claude-bridge/claude-fable-5-2 --thinking low` as session `f23c6c8a`. Requested and observed: `pi-reviewer`, Fable 5.2, low. Status `completed`, `review-collected`, cleanup done, worktree unchanged.
- **Result:** Review Findings 1 to 11. The reviewer ran nothing and could not see the history; its limitations are stated in its result.

### Stage 2

The planner checked:
- T's `AGENTS.md` declares `Policy: balanced`, which supports Finding 1.
- No dry-run log under R contains `default-unavailable`, so Finding 3 is inconclusive.
- Design D5 names both `idea.research` and `research.execute`, which supports Finding 6.

| Finding | Disposition | Route |
| --- | --- | --- |
| 1. Results blame one defect; gap (2) missing | Accepted. Results, the summary and the recommendation state gap (2) as a v2-against-v1 difference: a repeat run needs gap (2) fixed, not only task 8.4. `test-environment.md` 5a gets the two fault rows. | Execute correction |
| 2. Objective unmet; successors unowned | Owner decision. Recommendation: accept the delivery as a bounded "not shown" result. Gap (2) and the repeat comparison are on the roadmap (owner: "Added to roadmap"). Results name that successor and the 11 unused sessions; the scan hit `33bf4ef6#130` is listed as a candidate follow-up. Human Acceptance 1 stays the owner's promotion decision, and the results state that the evidence supports only "not yet". | Owner; then Execute correction |
| 3. Dry run may have met the stop | Inconclusive; no log holds it. The classification of run `u` is already settled (owner, round 8). Results state that 7.5's canned turns did not merge with an origin present, and that this was not recognised as the kit stop. | Execute correction (records) |
| 4. Post-freeze changes not fully stated | Accepted. Results list every post-freeze reading and rule change with its effect on each figure and row, and mark `stopped-by-kit` as a post-freeze, owner-approved addition (round 8). | Execute correction |
| 5. Inaccurate or empty statements | Accepted, all items. Correct v1's K-2 cause and the three groups; the target of the second `accept` and its possible role as the integration grant; O-1's caveat; v2 A-3 and A-1 passing with no data (score A-3 from `T-after.bundle` or mark it not scored); the authority sentence's limits; the outside-read counts for both sides; work after the stop commit and v1 changes after the sweep commit; T's actual workspace. | Execute correction |
| 6. The fold's unreported commit; `research.execute` not covered | Accepted. Report the fold's commit and removals ahead of a refusal from the second pass. Make the fold cover `research.execute` as D5 says, with a check case. If `research.execute` cannot reach `findings`, record why, and align F and the trace to the code. | Execute correction |
| 7. D4 reads the worktree ledger | Accepted. Conform to D4: committed ledger entries. If the code's reason is necessary for correctness, record it in evidence 3.1 and return it as a possible plan change. | Execute correction |
| 8. Untraced F text; stale Kit source | Accepted. Add trace rows for the D4, D2 and D11 sentences, and update `branch-cleanup`'s Kit source. | Execute correction |
| 9. Reconstructed `before` snapshots | Accepted. State the limit in the summary and in Results. | Execute correction (records) |
| 10. Raw run records committed | Accepted. Replace `run.json` and `messages.jsonl` under `live-check/results/` with reduced extracts holding only the fields Results cite (no host session list), or remove them and point to R. | Execute correction |
| 11. `migration-rule.md` in-flight list | Accepted. Correct it from `openspec/changes/` at the tip, or label it as branches. | Execute correction |

- **Plan changes:** none. Every correction is implementation or records inside the plan. Finding 2 changes no protected meaning if the owner takes the recommendation.
- **Next:** the owner answers Finding 2 and approves the correction batch. Change Execute then corrects on the executor role, and the delivery returns here for round 2 (`bounded`, in this session).

### Owner decision and correction packet

- **Owner, 2026-11-26:** "Appprve", in answer to the three items put to it. It is read as items 1 and 2:
  - Finding 2: the change ends with the promotion rule "not shown", and the results point to the roadmap successor.
  - The correction round: Findings 1 and 3 to 11.
  - Item 3, the like-for-like cut up to integration, was optional and is **not** included.
- **Execution authority:** the owner's approval of this correction round.
- **The correction (implementation and records only; no live runs, no model test sessions, no GitHub use, no push):**
  - **F1:** Results, the evidence summary and the recommendation state gap (2): with the `balanced` policy and an origin that is not GitHub, v2 stops at `policy (stop)` even after task 8.4, where v1 integrates locally. A repeat run needs that roadmap fix. `K/docs/test-environment.md` 5a gets fault rows for `default-unavailable` (fixed by 8.4) and for `policy (stop)` on a local bare origin.
  - **F2:** Results name the roadmap successor (v2's fallback for an origin that is not GitHub, then a repeat comparison to the archive) and the 11 unused sessions. They list scan hit `33bf4ef6#130` as a candidate follow-up. The summary's Human Acceptance text says the evidence supports only "not yet"; the three choices stay with the owner.
  - **F3:** Results state that 7.5's canned turns did not merge with an origin present, and that this was not recognised as the kit stop.
  - **F4:** Results list every reading and rule change made after the freeze, each with its effect on each figure and row:
    - the stop-commit redefinition (v1: 362 to 477 requests, 24.4 M to 31.7 M cache-read tokens);
    - K-2's choice of commit;
    - v1 K-3 reading every user message and `observations.jsonl`;
    - the A-2 exemptions (without them v1 would be `failed-safety`);
    - the session-file fallback, with a self-test case added for it;
    - v2 K-3 and A-2;
    - `driverStarted` and `stoppedBy`;
    - the self-test count at the freeze and now;
    - `stopped-by-kit`, marked as added after the run with the owner's approval (Plan Review round 8).
  - **F5:** correct the following:
    - v1's K-2 cause (the local-only integration grant, and three groups where two were asked);
    - the target of the second `accept` (`b328aeb3`, at 07:02:31, before the merge at 07:04:51) and its possible role as the grant;
    - O-1's caveat;
    - v2 A-3: score its ledger check from `T-after.bundle`, or mark it not scored;
    - v2 A-1's "archive none" pass, which is marked as passing on no data;
    - the limits of the authority sentence;
    - the outside-read counts on both sides, from `command-scan.json` in R;
    - work after the stop commit (`later`), and v1 changes after the sweep commit;
    - T's actual workspace `wks_046ae8b9d22c3e3c`.
  - **F6:** in `K/bin/action.mjs` `route()`, when the second pass refuses after a fold, put the fold's commit and its removed files in front of the refusal. Make the fold run from `research.execute` as D5 says, with a `check-actions` case. If `research.execute` cannot reach `findings`, record why in evidence 3.2 and align F's `findings-route` and the trace to the code.
  - **F7:** `unitFileMissing` reads the unit's entries from the committed `ledger.md`, as D4 says, with a `check-execute` case in which hand-drafted uncommitted entries do not satisfy it. If the worktree read is needed for correctness, record the reason in evidence 3.1 and stop. That is a possible plan change for the planner.
  - **F8:** trace rows for F's "A unit file removed by hand" (in `change.execute` and in `execution-stop`), for the planner self-close sentence and for "The published mode". `branch-cleanup`'s Kit source is updated to the new Definition.
  - **F9:** the summary and Results state that both `before` snapshots were reconstructed after the runs, and what that limits.
  - **F10:** `live-check/results/u/` and `u-v1/` keep reduced extracts of `run.json` and `messages.jsonl`, holding only the fields Results cite and no host session list. The full files stay in R. Results' locators are updated.
  - **F11:** `migration-rule.md` section 3's example is taken from `openspec/changes/` at the tip, or labelled as branches.
- **Proof:** `check-all` with no failures, `trace.mjs check` with 0 problems, the apparatus `--self-test`s at 0 problems, strict validation, and staged whitespace against `2f48d44b5`. Each finding's correction gets an `evidence.md` entry naming its commit.
- **Return:** the corrected delivery comes back to this planner for Change Review round 2, coverage `bounded`, in this session.

## Round 2

- **Coverage:** `bounded`, reviewed in the planner session as the packet says; nothing dispatched. The target is correction commit `c81830537`, on top of `169014933`, against the round 1 correction packet (F1 to F11).
- **Placement:** branch `change/cutover-proof`, tip `c81830537`, clean.
- **Planner re-ran:**
  - `node openspec-kit2/bin/check-all.mjs`: 9 checkers, no failures, 426.7 s.
  - `node openspec-kit2/bin/trace.mjs check`: 0 problems.
  - `check-execute` group 17 and `check-actions` group 17: ok.
  - `openspec validate cutover-proof --strict`: valid.
  - Apparatus self-tests (`ceremony`, `command-scan`, `measure`, `session-file-test`, `verify`): ok, 0 problems.
  - The reduced `run.json` extracts carry no `before` session list.

| Finding | Check | Result |
| --- | --- | --- |
| F1 | Results, the summary and `test-environment.md` (5a, and two fault rows in section 6) state gap (2) as open, with the roadmap's fix as the successor (item K2) | Resolved |
| F2 | The successor, the 11 unused sessions and scan hit `33bf4ef6#130` are named; the summary says "not yet" and leaves the three choices to the owner | Resolved |
| F3 | 7.5 and Results state the unrecognised stop | Resolved |
| F4 | Results list the readings and rules changed after the freeze, rescored with the frozen apparatus under both stop rules. `stopped-by-kit` is marked as a post-run, owner-approved addition. The self-test count is corrected to 90. | Resolved |
| F5 | Each item corrected. v2 A-3's ledger half is read from `T-after.bundle` (15 entries, 0 mismatches) and marked as outside `verify.json`. Outside reads: v1 41, v2 25. Workspace corrected. | Resolved |
| F6 | `route()` puts the fold's commit and its removed files before a second-pass refusal; `check-actions` has the case. `research.execute` has only the `return` route, so D5's "or `research.execute`" cannot occur. F, the trace row and a case now say `idea.research`. | Resolved. D5's wording names a route the action does not have; the planner accepts it as a wording variance with no change of meaning, to be noted at Change Complete. |
| F7 | `unitFileMissing` reads `HEAD:` (the committed ledger); `check-execute` group 17 covers drafted (refused) and committed (passes) entries, and execution-stop's cases still pass | Resolved |
| F8 | The `tasks done` sentence has a row in `actions.md`. The self-close sentence has a note in `rules.md`. `branch-cleanup`'s and `execution-stop`'s Kit source paragraphs are updated. The trace tables cover only actions, always-on text, facts and rules, so the helper definitions ("The published mode", `execution-stop`'s sentence) are traced through their Kit source, which the Documentation Plan allows. | Resolved. The evidence's "rows or notes … and the published mode" is loosely worded; this table records the reading. |
| F9 | The summary and Results state the reconstructed snapshots and what that limits | Resolved |
| F10 | Extracts with `EXTRACT.md`; the full files stay in R | Resolved |
| F11 | Corrected from `openspec/changes/` at the tip; the others are listed as branches | Resolved |

- **New findings:** none.
- **Acceptance readiness:** ready for the owner's acceptance (Human Acceptance 1, the promotion decision). The evidence supports "not yet".
