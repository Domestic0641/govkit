# Change Review: non-github-local-integration

## Owner direction for this review

Recorded when Change Review starts, as the owner asked (2026-11-26, restated in the planner's summary).

- **The request.** Add a qualitative assessment section beside the figures. It informs the owner's promotion decision and is not a score. It covers:
  1. **The results.** The reasoning behind each pass and each fail, and where `u-l2` and `u-v1` differ.
  2. **Plan and implementation quality,** against K2's objectives, including the Plan Review findings.
  3. **The owner's experience with the agent,** judged from the message log, the transcripts and the planning session. This includes the questions about the run name, the executor model, the live-run model and completion.
- **Later direction that bears on the review** (all 2026-11-27):
  - No slow test reruns: prior test evidence is reused unless code changes.
  - The live run is a single end-to-end run, after Fable's build review.
  - The local-only grant is asked at acceptance (D12), without a repeat live run.

## Round 1 (provenance: human; owner's Change Review request, plus the first complete delivery after 3.9 and 4.1–4.3)

- **Delivery checkpoint:** `400189d2a` (tasks all ticked; nested task progress complete).
- **Coverage:** `new`, the first complete delivery.
- **Stage 1:** isolated, read-only, Fable 5.2 low, dispatched from this planner.
- **The round count:** a new count starts at the owner's "A" on 3.8's failure (`plan-review.md`).

### Stage 1 result

- **Reviewer:** Fable 5.2 low, session `785141f9`, read-only. It ran nothing.
- **Report:** `evidence/cr1-stage1-review.md`, with 10 findings and an assessment draft.
- **Usability:** usable. Its commit note is resolved: `84daa644b` adds only `findings.md` to `400189d2a`.

### Stage 2 dispositions (planner)

| Finding | Severity | Disposition | Route |
| --- | --- | --- | --- |
| 3. The `grant-not-asked` recovery leaves the new acceptance entry uncommitted | high | **Confirmed by reading.** At `complete-route.mjs:99-116`, after the completion commit the re-run branch makes no commit, so the entry drafted on recovery is never merged. | Implementation correction, with a case that runs the recovery to the merge |
| 4. `local-only-grant: asked` is self-reported | medium | **Accepted.** The smallest cure: when `asked` is recorded, the route takes the grant words from the acceptance entry, and a relayed `--approval` is not trusted. This also removes the relay hop. The planner still writes `asked`; that limit stays recorded. | Possible plan change to D12, for the owner |
| 5. Coverage recorded too broadly | medium | **Confirmed.** 3.7b's split run covered `check-complete` groups 1–21 only, not 22–25. 3.9 later ran 22–26 on the final code. The logs were not kept. | Correct the records. Run only `check-all server` and `check-complete --only=16` |
| 6. The proposal and parts of the design are stale | medium | **Accepted.** | Plan records (Change Update) |
| 7. D10 and D11 exceed K2's boundary; D12 was not reviewed | medium | **Accepted as a record gap.** The owner's authority is explicit. D12's review is this round. | State them in the proposal as owner expansions, and tell the owner at acceptance that K2's roadmap entry understates the change |
| 1. The comparison scores an earlier kit | high | **Accepted.** One more point: D10 may stop the frozen driver from following its own first session, so a `u-l3` run would first need a check that the driver still works. | `comparison.md` states the expected direction. The owner decides at acceptance |
| 2. O-1 is unmet as run (6 against 5) | high | **Accepted.** The rule does not let O-1 carry a premium. | Correct `comparison.md` §6 and choice 2 |
| 9. D-5 was the planner not closing the worker | medium | **Accepted.** | Correct `comparison.md` §3 and choice 1 |
| 8. Small obscurities | low | **Accepted:** one not-GitHub test, no change-local references in installed text, and the date fixed. | Implementation correction |
| 10. Edges of the not-GitHub test | low | **Recorded as limits.** Each edge errs toward stopping. | No change |

**The assessment draft** in the report is adopted as the basis for this file's qualitative assessment. It is finalised after the corrections, so that its figures match the corrected `comparison.md`.

### Owner decision (2026-11-27): "Appprve"

The owner approved the correction batch in full, including the merge step taking the grant words from the acceptance entry. This is written as design D12a and as tasks 3.10 (code) and 3.11 (records). Proof covers the touched groups only. Neither the full suite nor a live repeat is run. The next round rechecks only what changed (bounded).
