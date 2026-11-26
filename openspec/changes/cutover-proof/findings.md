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
