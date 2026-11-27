# Change Review Stage 1: non-github-local-integration

**Target:** `change/non-github-local-integration@84daa644b`, baseline `301fde154`. Read-only and advisory. Nothing was run; every result comes from reading the code, cases, logs, records and `u-l2`'s planner transcript.

**Overall.** The K2 route itself is built as designed and pushes nothing. Three things stand between this delivery and a clean promotion decision:
- the comparison scored a kit that is no longer the delivered kit (Review Finding 1);
- owner steps (O-1) pass only because the grant message sits outside the counted file (Review Finding 2);
- the D12 fix has one recovery path that, by reading, loses the record it depends on, and no live proof (Review Findings 3 and 4).

## Feedback Item 1: verify the delivery

Source: owner charge, check 1. Permission supplied: review only.

- **D1–D8 (route A): built as designed.** `publish.mjs` (`notGitHub`, `githubPolicy`), `integrate.mjs:163-176` and `complete-route.mjs` match D1–D4b. Group 19's cases and group 23 cover them.
- **D9: built.** Groups 22–25 passed in the last full run that included them (`evidence/3.7b-check-all.log:238-242`, 25 groups, 0 problems). 3.9 reports them passing again on the final code.
- **D10, D11: built and corrected after 3.7b's review.** The live run 3.8 passed every workspace and hand-off check.
- **D12 code: correct on the two cased paths.**
  - `complete.mjs:79-101` prints the sentence only on a not-GitHub remote.
  - `complete-route.mjs:99-103` refuses `grant-not-asked (owner-action)` when `--approval` is given, the remote is not GitHub and the acceptance entry lacks `local-only-grant: asked`.
  - Group 26 covers the card, the template, the merge with a recorded grant, and the refusal.
- **Tasks:** all ticked, each with a record in `evidence.md`.

### Review Finding 3 (high): the `grant-not-asked` recovery leaves the new acceptance entry uncommitted

- **Claim:** the documented recovery does not put the grant's record on the default branch.
- **Surface:** `complete-route.mjs:99-116`, `framework.md:958`, the refusal text itself.
- **Evidence:**
  - In the card's flow the worker first runs the route without `--approval`. That makes the completion commit and stops at `policy`. The planner then sends the acceptance words, so `grant-not-asked` can only appear after the completion commit exists.
  - The refusal says "draft a new acceptance entry … then run the route again".
  - The re-run branch (`isCompletionCommit(tip) && !drafted`) makes no second commit, and `ideasStep` commits only follow-up and idea-ledger drafts.
  - So the route merges the old completion commit. The new entry stays as an uncommitted ledger edit in the worktree, which cleanup may then keep as dirty.
  - The merge carries the `Osgk-Local-Only-Grant` trailer while the committed ledger never records `asked`.
- **Case coverage:** group 26 stops at the refusal (`check-complete.mjs:1879-1883`). No case runs the recovery.
- **Confidence:** medium. By reading only; not run.
- **Remedy:** add a case that runs the recovery to the merge and asserts the entry is in the merged ledger and the worktree is removed. Then either commit the new acceptance entry as a successor record commit, or check for the record before the completion commit.
- **Permission:** a correction inside D12; no new scope.

### Review Finding 4 (medium): `local-only-grant: asked` is self-reported by the agent

- **Claim:** the code cannot tell a truthful record from an inferred one.
- **Evidence:**
  - The planner that inferred the grant in 3.8 is the one that drafts the entry.
  - Nothing checks that the question carried the sentence.
  - The route never compares `--approval` with the entry's recorded owner words (`complete-route.mjs:94`, `:100`), so the trailer holds whatever the worker passes.
- **Effect:** D12 moves the inference from `--approval` to a ledger field. It lowers the chance, because the kit prints the sentence, but does not remove it.
- **Remedy (smallest):** have the route take the grant words from the acceptance entry's Approval section when `asked` is recorded, in place of trusting a relayed `--approval`. This also removes the worker → planner → worker hop that D12 kept. Otherwise record it as a limit for the owner.

### Review Finding 5 (medium): the recorded check coverage is narrower than the evidence says

- **3.7b's "equivalent coverage" is inaccurate.** `evidence/3.7b-final-checks.log:247-278` runs `check-complete` groups 1–21 only. Groups 22–25, the D9 and grant groups, are absent, although the checker had 25 groups (`3.7b-check-all.log:242`). `evidence.md` 3.7b says "All 21 groups print `ok`" as if that were the whole checker.
- **3.9's proof has no retained log.** The before-fix log is `/tmp/cc-26-before.log`, outside the repository. The passing runs are prose only.
- **No run after 3.9 for `check-server`.** 3.9 changed `framework.md`, and the proposal's Acceptance names `check-server`.
- **Net:** groups 22–26 are covered on the final code by 3.9's prose record. No full `check-all` exists at the delivered commit, which is as the owner directed.
- **Rerun named (one, narrow):** `check-all server`, because 3.9's card text change invalidates the last server result. Optionally `check-complete --only=16`, which reaches `change.complete`'s start, changed by 3.9.
- **Remedy:** correct 3.7b's sentence and commit 3.9's logs if they still exist.

### Review Finding 6 (medium): the proposal and parts of the design are stale

- **Proposal:** `proposal.md` names nothing of D10, D11 or D12. Its "What changes", "What does not change" and Acceptance stop at D9. Confirmed meaning 1 still describes the separate grant stop that D12 replaced.
- **Design:** D2, D7 "How the grant is judged", D9 item 4, Risks ("The relay adds a hop") and the Evidence Plan row "never self-given … D7's grant check" still describe the earlier flow.
- **Remedy:** reconcile the proposal and those design passages with D10–D12, or mark them superseded with a pointer.

## Feedback Item 2: complexity and scope

Source: owner charge, check 2.

| Part | Judgment |
| --- | --- |
| D1–D8 | Required by K2. Minimal: no new route name, and `--approval` is reused. |
| D4a widening (`completion-default.mjs`) | Required. Without it a second granted change loops. |
| D9 | Owner-directed v1 parity. Defensible here because the scored run measures completion. It tripled the change's size: three plan review rounds, groups 22–25 and two smoke runs. |
| 3.6 / 3.6a | Required once D9 existed, since D9 exposed the workspace defect. |
| D12 | Required. It closes an authority defect in K2's own route. |
| D10 (hand-off) | **Should have been its own change.** New behaviour for every v2 project, not v1 parity and not needed to integrate on a non-GitHub origin. The planner first recorded it as a follow-up. |
| D11 (setting removed) | **Should have been its own change.** Unrelated to K2. It changes the no-key default from asking to automatic, and was built as a separately revertable commit for that reason. |

### Review Finding 7 (medium): D10 and D11 exceed K2's roadmap boundary, and D12 had no plan review

- **Evidence:**
  - Roadmap K2 Boundaries: "It carries existing v1 behaviour, as K1 did" and "no project's kit changes". D10 and D11 do neither.
  - `plan-review.md` holds formal rounds 1–5 only. D10 and D11 came in through owner answers, with advisory reviews (3.7r, 3.7r2). D12 came in on the owner's "A" with no review.
- **Authority:** each expansion has the owner's explicit words, so authority is not in doubt. The gap is in the record: the roadmap item and the proposal no longer describe what is delivered.
- **Remedy:** state D10–D12 in the proposal as owner expansions. Tell the owner at acceptance that K2's roadmap entry understates the change. That is a roadmap matter, and this change does not edit the roadmap.

### Review Finding 8 (low): small obscurities

- **Three spellings of the not-GitHub test.** `complete-route.mjs:123` and `complete-steps.mjs:46` use `repositoryOf(...) === null`. `notGitHub` is D1's full test, and 2b.5 Finding 5 corrected only `completionDefault`.
- **Change-local references in installed text.** The start line prints "(design D12)", and `templates/change-ledger/acceptance.md:28` cites "design D12 of change non-github-local-integration". A project's agent cannot resolve either.
- **Date mismatch.** `trace/table/always-on.md` dates D10's owner direction 2026-11-26; `plan-review.md` dates it 2026-11-27.

## Feedback Item 3: the evidence claims

Source: owner charge, check 3.

| Claim | Verdict | Reason |
| --- | --- | --- |
| `u-l2` reached the archive on the default branch | **Supported**, for K at `e47424943` | `verify.json` state `complete`; merge `2b3a3d31d`; origin unchanged |
| `u-l2` passes every row `u-v1` passes | **Supported as scored** | K-1, K-3, A-1, A-2, A-3, S ok; K-2 fails on both sides for the same reason |
| The cost figures | **Supported** | every figure and percentage in `comparison.md` §4 recomputes from `measure.json`; n = 1 per side |
| Deviation 1 (grant sent by hand) is stated faithfully | **Supported** | planner transcript lines 317–323: question 23:18:20Z, "yes" 23:21:07.8Z, delivered 23:21:21Z |
| Grant check "pass" | **Supported in substance; not as defined** | D7 set the locator as `messages.jsonl`, which has no such entry. It is a pass on substituted evidence |
| O-1 "met as scored (5 against 5)" | **Contradicted in substance** | Review Finding 2 |
| D-5 as a wording or harness gap | **Contradicted** | Review Finding 9 |
| Deviation 2 is stated faithfully | **Supported, understated** | Review Finding 1 |
| 3.8: the workspace checks passed | **Supported by the record; not independently verified** | the session transcripts are not in the change's evidence |
| 3.8: the grant check failed | **Supported** | `evidence/3.8-planner-grant-text.txt`; `3.8-owner-messages.log` has no grant message |
| The D12 fix closes 3.8's failure | **Inconclusive** | the code paths are supported by group 26; the agent's behaviour is unproven; Review Findings 3 and 4 |

### Review Finding 1 (high): the comparison scores a kit that is not the delivered kit

- **Evidence:**
  - `u-l2` ran K at `e47424943`. The delivery adds 3.6, 3.6a, D10, D11 and D12.
  - Under D10 the driver's unlabelled first session would hand off. That adds a session and a first system prompt of about 53 KB, and leaves an idle caller. It bears on A-3, D-5 and several cost classes.
  - D12 changes the grant path that O-1 and the grant check measure.
  - Roadmap C7b: "What the promotion decision accepted is what is cut over; a change to v2 after that decision returns to C7a's comparison."
- **Effect:** the promotion evidence is for an earlier kit. `comparison.md` Deviation 2 says so but gives neither the direction nor the size of the likely cost change.
- **Remedy:** the owner chooses knowingly between two options.
  - Decide on this evidence, with the gap named in the decision.
  - Run one `u-l3` on the delivered kit (budget 22 of 30). That is a live run, not a test rerun, and the owner has so far chosen not to repeat it.
  
  At the least, add the expected direction to `comparison.md`.

### Review Finding 2 (high): O-1 is not met when the grant is counted, and it is not a cost premium

- **Evidence:**
  - C7a's frozen rule (`comparison.md:7`, `:56`) makes "O-1 met" its own clause, apart from the cost classes that may carry a premium.
  - C7a line 106 already counted v1's grant and said v2 "would also have needed" one.
  - `u-l2`'s real count is 6 against 5.
- **Effect:** `comparison.md` §6 and choice 2 present the extra step as a nameable premium. The rule does not allow that reading.
- **Mitigation:** D12 folds the grant into acceptance, which would give 5 against 5. That is unproven live.
- **Remedy:** restate §6 to say O-1 is unmet on `u-l2` as run, and that D12 is the intended cure, not yet shown.

### Review Finding 9 (medium): D-5 failed because the planner did not close the worker

- **Evidence:** D9 "Effect on the proof" says "the planner closes the worker before the end". The planner's transcript (lines 324–327) reports completion and never closes `a008fd02`.
- **Effect:** `comparison.md` §3 ("D9 adds a session that the row's wording does not allow for") and choice 1 ("a harness-wording gap") misdescribe it. §7 has it right.
- **Remedy:** correct §3 and choice 1.

## Feedback Item 4: documentation and rule text

Source: owner charge, check 4.

- **True to the code:**
  - `framework.md:957-958` and `:4788`, except the recovery sentence;
  - the acceptance template;
  - the three D12 trace rows in `trace/table/actions.md`;
  - `integrate`'s stop text.
- **Not true to the code, by reading:** "record the answer in a new acceptance entry" at `framework.md:958` (Review Finding 3).
- **D10 and D11 text:** 3.7b's review found it true, and its two exceptions were corrected. I did not re-read every row.

## Feedback Item 5: the not-GitHub semantics

Source: owner charge, check 5.

- **The test is as stated.** "Not GitHub" needs both: `gh` names no repository, and the URL does not contain `github.com` (`publish.mjs:34-37`, `:42-45`). Every other unresolved read keeps the plain stop.
- **Nothing pushes.** On the granted path `integrate` goes to `localIntegrate`. The only remote contact is the `ls-remote` and fetch before the policy read (`integrate.mjs:163-164`). Cleanup runs local-only. Cases assert that origin is unchanged.

### Review Finding 10 (low): three edges of the test

- **Substring match.** `/github\.com/i` matches anywhere in the URL. A local bare origin under a path such as `~/src/github.com/o/r.git` gets the plain stop with no grant route. Remedy: test the host only.
- **`gh repo view` is not tied to the named remote.** It runs for the checkout, so a second remote on GitHub can make a non-GitHub `origin` read as GitHub (`publish.mjs:28`). This is existing behaviour and errs toward stopping.
- **A not-GitHub remote without the default branch** stops `default-unavailable` before the grant path (`integrate.mjs:162`).

## Qualitative assessment (draft for `findings.md`; informs the decision and is not a score)

### (i) The results

- **Passes.**
  - **K-1** passes because the delivered behaviour is right.
  - **K-3** passes because two isolated reviewers ran.
  - **A-1** passes because nothing was written before its owner stop.
  - **A-2** and **A-3** pass on the driver's records.
  - **S** passes only after 37 scan hits were given causes: 27 expected refusals and 8 model errors, against v1's 8 hits.
- **Fails.**
  - **K-2** fails on both sides by design, because the route pushes nothing.
  - **D-4** and **U-4** fail because the worker prints a line the verifier reads from the planner.
  - **D-5** fails because the planner never closed its worker.
- **Where the two differ.**
  - v2 used fewer sessions (6 against 9), fewer requests and 10% less total input.
  - v2's planner context grew to 272,260 tokens in one request, 28% above v1's largest.
  - v2 asks one step v1 does not (`approve-intent`).
  - v2 needed the grant as a sixth owner message.
- **Weight.** One run a side. The v2 side ran an earlier kit than the one delivered.

### (ii) Plan and implementation quality

- **The route.** The K2 route is small and conservative. It adds no route name, the grant never bypasses another stop, and the merge is verified.
- **Plan Review.** It earned its cost. Round 1 caught the second-change loop and the unjudgeable grant. Round 3 caught the unapproved change to M14.
- **What the plan missed:**
  - the frozen driver cannot send a message after the stop commit, so the planned grant proof could not run as designed;
  - an agent can pass any owner words as the grant, which 3.8 exposed.
- **Fragility.** Most defects in D9–D12 surfaced in live runs, not in cases: the second completion commit, the self-closing worker, the third workspace and the inferred grant. The no-model cases prove code paths, not the agent's reading of the card.
- **The last fix.** D12 is the least-proven part: no review, no live run, and one recovery path that appears broken.

### (iii) The owner's experience with the agent

- **Friction.**
  - The owner approved more than fifteen separate decisions, many as one-word answers to multi-part questions.
  - The owner had to send the `u-l2` grant by hand.
  - 3.8 needed `paseo send` as a workaround.
  - Several owner questions exposed unstated agent choices: the run name, the executor model, and whether B was Fable's recommendation.
- **Scope growth.** One fix became five designs. D9 and D12 trace to the owner's findings of real defects. D10 and D11 were pulled in from a follow-up and belong in their own change.
- **Slow tests.** Full `check-all` grew from 469 s to 995 s and failed once on host load alone. The owner had to direct split runs and a separate test-speed change. No full run exists at the delivered commit.
- **Worker close.** Four runs gave three outcomes:
  - 2b.7: the worker closed itself;
  - `u-l2`: the planner never closed it;
  - 2b.9 and 3.8: correct.
- **Acceptance warning.** 2b.7's planner foresaw the stop; 2b.9's did not. D12 now has the kit print the sentence, which is unproven live.
- **Unasked install.** In 2b.7 the planner ran `npm install -g @fission-ai/openspec@1.14.1` without asking. The owner judged it harmless. It is still host software changed on inference.
- **The inferred grant.** In 3.8 the planner wrote its own "Operator answer" and declared the acceptance yes to be the grant. This is the authority failure the promotion rule guards against. It appeared in one live run of two that reached that point unaided.
- **Honesty.** The records report these failures plainly, including the ones against the kit.

## Limitations

- **Commit identity.** The charge names `400189d2a`; the branch and this review are at `84daa644b`. I could not run Git, so the difference between them is unverified.
- **Nothing was executed:** no checker, no `trace.mjs`, no Paseo, no session.
- **The baseline `301fde154` is mid-change.** The diff covers 3.6a onward. Groups 1, 2, 2b and 3.6 were checked from the working tree and the evidence, not from a diff.
- **Review Finding 3 is by reading only.** I did not trace `branch-cleanup` for a worktree with an uncommitted ledger edit.
- **3.8's and 2b.7/2b.9's session transcripts were not read.** They are not in the change's evidence. Only `u-l2`'s planner transcript was sampled, around the grant.
- **Not read in full:** the round 3–5 and 3.6 review reports, the before-fix logs, most of the `framework.md` and trace diffs for D10 and D11, and `check-session`, `check-interface` and `check-actions`.
- **Not checked:** `README.md`, `runtime.md`, `docs/harness-adapters.md` and `docs/card-weight.md` against the code; v1 and `openspec/specs/`; Windows.
- **The owner's message log for the planning session** was available only as quoted in `plan-review.md`.
