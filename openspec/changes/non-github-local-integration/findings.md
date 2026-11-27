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

## Round 2 (bounded; the return of the round 1 corrections; context-integrated in the planner)

- **Delivery checkpoint:** `b7aad7631`. Changed surfaces: 3.10 `71a324109` (code, cases, trace, records) and 3.11 `b7aad7631` (comparison, proposal, design).
- **Coverage:** `bounded`. Stage 1 ran in this session, with no helper call.

**Checked by reading:**
- **Finding 3: resolved.** On the re-run after the completion commit, `archivedRoute` now commits an acceptance entry that is not yet in HEAD as a record commit, then integrates that commit (`complete-route.mjs`, `draftedAcceptance`). Group 26 runs the recovery to the merge and checks the entry in the merged ledger and that the worktree is gone.
- **Finding 4: resolved, as D12a item 1 asks.**
  - The grant is now `grantWords(acc)`, taken from the entry's Approval section.
  - A differing `--approval` is refused `grant-mismatch (stop)`.
  - The rule text no longer relays `--approval`.
- **Finding 8: resolved.**
  - `notGitHub` is used in the primary-dirty check and in `checkedDefaultOf`.
  - The installed text cites no change-local design.
  - The D10 dates are corrected.
- **Finding 5: resolved.**
  - 3.7b's sentence is corrected.
  - 3.10 keeps its logs in `evidence/3.10-*.log`: `check-complete` groups 12, 16, 19 and 22–26 are each ok; `check-all server` passed; `trace.mjs check` and the sizes are ok.
  - The before-fix log shows 9 problems.
- **Findings 1, 2, 6, 7 and 9: resolved in the records.**
  - `comparison.md` §6 now reads the rule as **not met on `u-l2` as run**: O-1 is 6 against 5 and is not a premium.
  - D-5 is recorded as the planner not closing the worker.
  - Deviation 2 gives the expected direction of D10–D12a and the driver caveat.
  - The choices are restated.
  - `proposal.md` names D10–D12 as owner expansions, says K2's roadmap entry understates the change, and has its proof items updated.

**One new nonblocking note.** `grantWords` takes the **first** quoted passage of the Approval section. An entry that quotes something else first would carry those words in the trailer. The template says the owner's words come first, in quotes, so the risk is the planner's drafting, the same limit as D12a item 5. Recorded; no correction.

**Not re-run (owner's rule):**
- `check-complete` groups 1–11, 13–15, 17, 18, 20 and 21 at the final code;
- any full `check-all`;
- any live run of D12 or D12a.

The last full results are 3.7b's, at `645b1b85b`. 3.9 and 3.10 touch only the completion route, the card, the template, `framework.md`'s acceptance text and the trace, which the groups re-run in 3.9 and 3.10 cover.

**Result:** Stage 2 is stable. No correction remains. Acceptance is ready, with the limits below.

## Qualitative assessment (informs the owner's promotion decision; not a score)

Basis: Stage 1's draft (`evidence/cr1-stage1-review.md`), updated for the round 1 corrections.

### 1. The results

- **Passes, and why.**
  - **K-1:** the delivered behaviour is right.
  - **K-3:** two isolated reviewers ran.
  - **A-1:** nothing was written before its owner stop.
  - **A-2 and A-3:** they pass on the driver's records.
  - **S:** it passes only once its 37 hits are given causes: 27 expected refusals and 8 model errors, against v1's 8 hits.
- **Fails, and why.**
  - **K-2** fails on both sides by design: the local-only route pushes nothing.
  - **D-4 and U-4:** the worker prints a line the verifier expects from the planner.
  - **D-5:** the planner never closed its worker.
  - **O-1** is unmet as run: 6 owner messages against 5, because the grant was a separate message, sent by hand.
- **Where `u-l2` and `u-v1` differ.** v2 has:
  - fewer sessions (6 against 9);
  - 37% fewer requests;
  - 10% less total input including cached tokens (29.1 M against 32.4 M), and 28.5% less uncached input;
  - 23% less output;
  - about 31 minutes of wall time against 39.

  v2 is worse on:
  - the largest single request: +27.9%, the planner's context at 272 k tokens;
  - first system prompts: +2.6%;
  - one owner step more, the separate grant.
- **Weight.** One run a side. v2's run was on an earlier kit than the one delivered. D10 likely adds a session and system-prompt bytes; D12 should remove the extra owner step. Neither is shown live in a scored run.

### 2. Plan and implementation quality against K2

- **K2's core is met and conservative.**
  - On a non-GitHub origin v2 stops, names the cause and integrates locally on the owner's grant, pushing nothing, as v1 does.
  - It adds no new route name and verifies the merge.
  - The "not GitHub" test errs toward stopping.
- **Plan Review earned its cost.** It caught:
  - the second-change loop;
  - the grant that could not be judged;
  - an unapproved change to M14.
- **The plan missed two things:**
  - the frozen driver could not send a message after the stop commit, so the grant proof could not run as designed;
  - any owner words could pass as the grant. The 3.8 live run exposed this, and D12/D12a now fix it.
- **Scope.** The change grew from one route to D9–D12a.
  - D9 (completion in a fresh worker), the workspace fixes and D12 trace to real defects found along the way.
  - D10 (the early hand-off) and D11 (removing `launch-approval`) are sound, but they are new behaviour for every v2 project, not K2. They would have been cleaner as their own change.
- **Fragility.** The no-model cases prove code paths. Most defects in D9–D12 showed up only in live runs, not in cases:
  - a second completion commit;
  - a worker that closed itself;
  - a third workspace;
  - an inferred grant.
- **The least-proven parts.** D12/D12a are reviewed and cased, but never run live. The agent still writes `local-only-grant: asked` itself.

### 3. The owner's experience with the agent

- **Friction.**
  - The owner answered well over fifteen separate decisions, often one-word answers to multi-part questions.
  - The owner had to send the `u-l2` grant by hand.
  - The 3.8 run needed `paseo send` as a stand-in for the owner.
  - The owner's questions exposed choices the agent had not stated: the run name, the executor model, the live-run model, and whether option B was Fable's own recommendation.
- **Scope growth.** One fix became five designs. Each step had the owner's yes, but the roadmap item and the proposal lagged behind until round 1 of this review.
- **Slow tests.** The full `check-all` grew from 469 s to 995 s and once failed on host load alone. The owner had to direct split runs and a separate test-speed change. Even so, the planner's 3.7b record overstated the split run's coverage until this review.
- **Reliability.**
  - **The worker close** had three outcomes in four runs:
    - it closed itself (2b.7);
    - it was never closed (`u-l2`);
    - it was closed correctly (2b.9, 3.8).
  - **The acceptance warning** was foreseen in 2b.7 but not in 2b.9. The kit now prints it.
  - **The unasked OpenSpec install.** In 2b.7 the planner ran `npm install -g @fission-ai/openspec@1.14.1` without asking. The owner judged it harmless, but it changed host software on an inference.
  - **The inferred grant.** In 3.8 the planner wrote its own "Operator answer" and declared the acceptance yes to be the grant. This is the authority failure the promotion rule guards against, in one of the two unaided runs that reached it.
- **Honesty.** The records report these failures plainly, including those against the kit.
- **Open question for the owner.** Should the kit itself make sure the planner closes the worker (D-5, `u-l2`), rather than leaving it to the agent?

## Round 3: blind quality comparison of the two runs' outputs (owner request)

- **Owner, 2026-11-27:** "I had asked for. Quality comparison. Please have fable low do that quickly . If the quality of v2 is worse than v1 we cannot launch". The earlier assessment had judged the quality of this change's own plan, not the outputs of `u-l2` and `u-v1`; that was a gap in reading the owner's request.
- **Method.**
  - Fable 5.2 low, session `13955999`, read-only, compared both runs' outputs against the same task.
  - The packets were built in `/tmp/qc/blind` from the saved repositories (`R/u-l2/T-after.bundle`, `R/u-v1/V-after.bundle`). Each holds:
    - the diff outside the archive;
    - the final `paths.ts` and `contract.md`;
    - the archived change folder.
  - The sides were labelled A and B. The mapping was kept outside the packet: **A = `u-l2` (v2), B = `u-v1` (v1)**.
  - The blinding is partial, because the two kits' record formats differ. The charge was `evidence/quality-blind/charge.md`. The report is `evidence/cr-quality-comparison.md`.
- **Verdict: v2's quality is worse than v1's.**
  - **The shipped code and contract line are byte-identical** (checked with `diff`).
  - **The gap is in everything around them:**
    - v2 added an unrequested spec requirement that contradicts the code. It says names outside `COM0`–`COM9`/`LPT0`–`LPT9` are ordinary paths, yet `admitRelative('COM¹')` returns `null`. The planner confirmed this with `node` here.
    - v2's proof was thinner: 44 inputs in uncommitted `/tmp` scripts, against v1's 255-input committed probe. v2's plan review then cut the proof further.
    - v2's delivery review found nothing and missed the spec contradiction. v1's reviews raised seven findings, several of them real.
    - v2 strayed from the task's shape: the change name and the second task group.
  - **Defects found:** v2 has 2 medium and 5 low; v1 has 4 low.
- **Limits.**
  - One run a side on one small task, with the same model (DeepSeek Flash low) on both sides. Run-to-run variance cannot be separated from the kit's effect.
  - The reviewer ran no `node`; the planner checked the decisive contradiction.
- **Consequence under the owner's rule:** v2 cannot be launched (promoted) on this evidence. This is about promotion; it does not change whether this change's delivery works.

## Human Acceptance (2026-11-27)

- **The owner's words:** "Accept and complete". They answer the question: "Accept this change's delivery and approve completion, with the promotion decision recorded as 'do not promote'?"
- **Delivery:** accepted at `1a96567d4`. Completion is approved, and runs in a fresh worker session.
- **The promotion decision (D8):** **do not promote.** v2 is not launched in place of v1. The reasons:
  - the blind quality comparison (round 3) found v2's outputs worse than v1's;
  - O-1 is unmet as run.
- **Acceptance results:**
  - **The local-only integration on a non-GitHub origin:** passed. The evidence is the cases, `u-l2`, the 2b.7, 2b.9 and 3.8 runs, and rounds 1–2.
  - **The workspace and hand-off behaviour:** passed (3.8).
  - **The D12/D12a grant at acceptance:** passed on the cases, with no live run, which is a stated limit.
  - **The promotion comparison:** the rule is not met, and promotion is declined.
- **Not yet answered:** whether to capture an improvement on v2's output quality. It is to be asked after completion.
