# Change Review findings: governed-cutover

## Round 1

- **Entry:** automatic, from Change Execute's delivery packet; delivery `4e795235c`, baseline `c7e3d45e4`.
- **Coverage / rigor:** `new` (first complete delivery) / isolated read-only Stage 1, `claude-bridge/claude-fable-5-2` low, session `0a384c30`; result `evidence/change-review-r1-stage1.md`. Post-check: completed; Stage 1 ran nothing.
- **Planner checks (Stage 2):** findings 1, 2 confirmed (`scripts/cutover-swap.mjs:23` lists three spec folders; both `docs/` pages are tracked, unstaged and not in `removed-paths.txt`); finding 4 confirmed (`openspec-kit2/bin/lib/integrate.mjs:22,192`); finding 5 confirmed (`.openspec-kit/lib/integrate.mjs` sets `partial` after a verified publication).

| # | Finding | Disposition | Route |
| --- | --- | --- | --- |
| 1 | Swap keeps `openspec/specs/experiment-readiness/` | Valid | Execute 9.1 |
| 2 | `docs/release-readiness.md`, `docs/toolkit-setup.md` survive | Valid | Execute 9.1 |
| 3 | Entry-file exception wording differs from the code | Valid; plan wording corrected (spec `kit-self-governance`, design D4) without changing meaning: completion regenerates the files | Planner, done; Execute 9.2 |
| 4 | Integration guards exempt the entry files | Valid; unplanned weakening. Corrected by regenerating before the integration check and removing the exemption (the reviewer's simpler alternative) | Execute 9.2 |
| 5 | Stop after publication leaves the tag unpushed | Valid | Design D1 corrected; Execute 9.3 |
| 6 | `~` session folders can fail open | Valid (medium confidence; fail-closed either way) | Execute 9.3 |
| 7 | Warning silent in the primary checkout | Valid; code aligned to the spec | Execute 9.4 |
| 8 | Way back omits `--approve` | Valid | Design D7 corrected; Execute 9.5 |
| 9 | `--expect` path will not exist | Valid | Design D1 and tasks corrected; Execute 9.3 |
| 10 | Human Acceptance 1 record thin | Valid as an evidence gap. Recorded below; the owner confirms at acceptance | Planner |
| 11 | Small inaccuracies | Valid | Execute 9.5 |

- **Human Acceptance 1 context (finding 10):** before "Okay, approve", the planner's two preceding messages asked (a) "Should I add this light-worker step to the 'model and context' idea? If so, I'll fold it into the plan for your approval", with the next action "Owner says whether to add the light-worker step, then approves the plan", and (b) earlier, "reply 'Approve' to approve the plan". The planner read the reply as both. The owner is asked to confirm at acceptance.
- **Plan meaning:** no protected meaning changes; corrections bring code and wording to the approved plan. Task group 9 added.
- **Result:** implementation corrections routed to Change Execute; group 8 reruns after them. Next round is `bounded`.
- **Owner decision:** asked to approve the plan corrections (entry files regenerated right after archiving with no guard exemption; a verified publication counts as published; `--approve` in the way back; `--expect` found automatically) and one Sonnet 5.5 medium executor, $20 cap, for group 9. Owner: "Ok".

## Round 2

- **Entry:** automatic, executor 4's delivery packet; delivery `44e81887b`, baseline `2b25f9197`.
- **Coverage / rigor:** `bounded` (correction of round 1) / context-integrated Stage 1 in the planner; changed surfaces plus dependent proof (group 8 rerun).
- **Checks:** 37 of 37 tasks; `openspec validate governed-cutover --strict` valid; whitespace check against `206cf7970` clean. Read the diff of `scripts/cutover-{swap,complete,finish}.mjs`, `openspec-kit2/bin/lib/{integrate,complete-steps,entry-files,kit-warning}.mjs` and `swap/removed-paths.txt` against round 1 findings 1 to 9: each is corrected as task group 9 states. `isLedger` holds only the ledger path in both files; `change.complete` accepts entry files as its own only when byte-equal to the regenerated output. `cutover-complete.mjs` accepts `publication: verified` with a merge tip, including v1's `partial` from the caller-state throw, pushes the tag, and still never calls `./osgk branch-cleanup` (cleanup only assessed under `--local-only`, protecting the main checkout). `cutover-finish.mjs` expands `~/` and refuses an unplaceable folder. No commit after `59a989d95` touches a swap input; `swap/expect.json` is the 9.6 rehearsal's file.
- **Evidence reused / rerun:** evidence 9.1 to 9.6 as recorded. Rerun rehearsal: 20 archive warnings, all `capability retired` (the waived set); complete `done` with no `--expect`; finish, check-all (5 m 37 s), pre-integration check, revert to v1's tree, `runtime prepare --approve` and v1's fast tier pass.
- **Limits kept:** the real published `integrate` `partial` route and real `paseo ls -g --json` output remain unobserved (stub and code reading); four recovery texts are not each exercised.
- **Result:** no actionable finding. Delivery `44e81887b` is acceptance ready, subject to the owner confirming Human Acceptance 1 (round 1, finding 10).
