# Plan Review: cutover-proof

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate in planner session `2b11c179` (marked planner), on the plan checkpoint `3a685a79c` (`initiate: cutover-proof plan (roadmap item C7a)`).
- **Placement:** branch `change/cutover-proof` in worktree `~/.paseo/worktrees/2zzjpg1o/cutover-proof`; trusted base `042cc01b2` (`git merge-base HEAD main`); tip `3a685a79c`; clean.
- **Complete-plan readiness:** `openspec status` reports `isPlanningComplete: true` (proposal, design and tasks done; specs skipped by `skip_specs: true`). `openspec validate cutover-proof --strict` is valid. Relative links resolve. The staged whitespace check against the base was clean.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change cutover-proof --target-ref main` returned `passed`, spec combination `passed`, no whitespace finding, no paths.
- **Round count:** round 1 of the first count.
- **Coverage:** `new` (first complete plan).
- **Rigor:** Deep. The plan changes authority checks (the round limit, the planner's self-close, the `authority` line), creates and deletes a GitHub repository, and runs a controlled scored experiment with paid model calls.
- **Stage 1 route:** isolated read-only Stage 1 (automatic, `new`, Deep), on the `stage-1-plan-review` role from the change overlay: `claude-bridge/claude-fable-5-2`, low (owner's override).

### Stage 1 result

- **Reviewer:** isolated `pi-reviewer` session `68b6c383-fd61-4251-be59-21eed2163136` on `claude-bridge/claude-fable-5-2`, low (requested and observed the same), at `90d8b2dc3`. Validation: markers and Limitations found, 15,330 bytes, no problems. Repository post-check `completed`. Usable.
- **Result:** nine Review Findings, quoted by number below; the full text stays in the helper result of this session. The reviewer's Limitations: owner words, commands, git identity, predecessor records, F in full, Pi's fields and v1's behaviour under the brief were not checked.

### Stage 2

The planner checked each finding against the source before deciding.

| Finding | Checked | Disposition | Correction |
| --- | --- | --- | --- |
| 1. D1's reader counts kit messages as the owner's | `HOLD` (`session-adapter.mjs:310`) and `PACKET_START = '[osgk session '` (`pi/session-store.js:19`) are user-role messages the kit sends. Confirmed. | Accept. Bounded. | D1 defines an owner message: a user message that is not the hold message and does not begin `[osgk session `. A quote found only in kit text is refused. Cases added to tasks 2.1 to 2.3. |
| 2. D1's `after` bound moves on any later mention | Confirmed by D1's wording. | Accept. Bounded. | The bound is the tool result of the `review.dispose` route call for this change that printed the refusal, stated the same way in proposal and design. A case with a later mention. |
| 3. No fallback when a one-part card is still cut | `isReady` tests only that `ready` exists; `--part n` reprints the same output. Confirmed. | Accept. Bounded. | One part only when `ready` names the handler's version; `--part <n>` on a one-part card prints today's parts; the handler limit leaves room above the largest budget. Cases for a marker without the handler and an over-limit card. |
| 4. The early live check need not touch a card | Confirmed by task 1.6's wording. | Accept. Bounded. | Task 1.6 starts an action whose card is over 51,200 bytes and shows the card check passing on the record. |
| 5. No rule for a run that does not reach the archive | Confirmed. | Accept. Bounded (the owner still decides; this states what the comparison reports). | A run that hits its time limit ends `timed-out`, one that reaches the session budget `budget-reached`; when either side is not archived, cost is "not comparable" and the promotion rule "not shown". Frozen in `comparison.md`. |
| 6. D12 step 6 has no owner words naming P's branch | `ownerNames` needs the branch as a whole word. Confirmed. | Accept. Bounded. | The release string is fixed in the plan as labelled test input for the synthetic project P, recorded in evidence as test input, not as an owner decision. |
| 7. D8's extension handler goes beyond "commands, messages and card wording" | The confirmed preview (planner session `a5f5f621`, Pi `01a2147a`) said "Only `openspec-kit2/`'s commands, messages and card wording change" and did not mention the extension. Eight of the thirteen cards' budgets are over Pi's 50 KiB (`K/docs/card-weight.md`, "The budget"). | **Owner decision.** Protected meaning: the confirmed boundary. | Asked of the owner (below). Either answer narrows the handler, if kept, to card output (`./osgk <action>` and `--part`), and records Pi's fields in `K/docs/card-weight.md`. |
| 8. The Documentation Plan omits F for D4, D5, D7 and D9 | F names `record-header`'s usage (`framework.md` §`record-header`, the "One call" lines); no F text names `unit-file` or `label-elsewhere`. | Accept. Bounded. | The plan names F's passage for D7 and D9, and states that F gains one sentence each for D4's refusal and D5's fold, or why none is needed, after the executor locates them. |
| 9. Two planner sessions named | This session (`2b11c179`) was launched from planner session `a5f5f621` by the session helper for Change Initiate; the owner's confirmations are in `a5f5f621`. | Accept. Bounded (wording). | One sentence in the proposal's confirmed-meaning section. |

**Route.** Findings 1 to 6, 8 and 9 go to Change Update in this session as one bounded correction, together with the owner's answer to Finding 7. Expected coverage of the next round: `bounded`. The plan is not stable.

**Owner question (Finding 7).** Asked in this session after this record's checkpoint.
