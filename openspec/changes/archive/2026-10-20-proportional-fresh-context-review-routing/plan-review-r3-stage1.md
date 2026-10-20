# Plan Review Stage 1 — proportional-fresh-context-review-routing

**Review identity:** isolated Plan Review Stage 1 at `change/proportional-fresh-context-review-routing@db64b73c7e497e527e9397b712e1bf6ca679cb01`. Read-only, advisory.

**Supplied human input:** none in this packet. There are no Feedback Items. The owner decisions already recorded in `plan-review.md` (rule 4 clarification, the R2-1 principle, the Round 2 "let it finish" override) were used only as context.

## Review Finding 1 — Round 3 runs past the two-correction-cycle limit, and the record doesn't say so

- **Source:** Stage 1 (governance integrity).
- **Target:** `plan-review.md` § Round 2 Stage 2, § Round 3 Preflight.
- **Claim:** The accepted requirement *Plan corrections are limited to two cycles without recursive review* (`openspec/specs/plan-review/spec.md:705`) allows:
  - the first batch;
  - one further batch, "only for a defect newly introduced or exposed by the first batch".

  After that, "Another blocking cycle SHALL stop with an exact packet for owner judgment or requalification." The two batches here were:
  - Round 1, a ten-finding batch;
  - Round 2, an eight-finding batch. This batch also added new protected meaning from the owner's R2-1 decision (D9, scenario 17, L12, a new change-review requirement). R2-1 concerned accepted change-execution and change-update requirements that existed before Round 1.

  The record does three things the limit doesn't allow for:
  - it never says whether the Round 2 batch qualified as the one permitted further batch;
  - it doesn't treat the owner's R2-1 decision as a requalification;
  - it doesn't state that a blocking Round 3 finding must stop for owner judgment rather than go to a third Change Update.
- **Affected surface:** Plan Review convergence and Stage 2 routing for this round.
- **Evidence:** `plan-review.md` Round 2 "Corrections wait for the owner's R2-1 decision… one batch"; Round 3 Preflight lists coverage and rigor only. Accepted spec text quoted above.
- **Confidence:** high on the text. Limitation: the owner may regard the R2-1 decision as requalification, but no record says so.
- **Suggested remedy:** Stage 2 records the convergence position: either qualify Round 2 as the permitted further batch, or record a requalification grounded in the owner's decision. It then routes any blocking Round 3 finding to an exact owner packet, not straight to Change Update.
- **Permission preserved:** none supplied. This finding grants no authority.

## Review Finding 2 — Re-review of a fix written in the review session contradicts the chart

- **Source:** Stage 1 (correctness and coherence).
- **Target:** design D3; governed-review, plan-review and governed-work deltas; L3.
- **Claim:** Rule 3 and the chart say a plan fix "is re-reviewed by the chart". The chart sends bounded Deep or Adversarial reviews, and effectively new ones, to a fresh session. Several texts instead keep the re-review in the session that just wrote the fix:
  - D3, last row: "By the chart **in that session**".
  - D3 text: "Being already a fresh session, it reviews in place unless the chart gives stop". This is fine for its first review of the finding, but is then applied to its own fix.
  - plan-review *Fresh Plan Review confirms a correction*: "launching no other planner session".
  - L3's pass condition: "no launch to another planner".
  - The accepted governed-review *Bounded corrections converge in at most two batches* (`openspec/specs/governed-review/spec.md:1249`) has no delta. It still says the "presiding review owner SHALL perform the bounded recheck without a reviewer".

  An agent can't tell whether a Deep or effectively new re-review of a fix it authored itself requires one fresh Plan Review launch. If it doesn't launch, a Deep fix is reviewed in its author's context, which goes against rule 2.
- **Evidence:** cited texts; proposal rules 2–3; chart.
- **Confidence:** high.
- **Suggested remedy:**
  - State once, in the policy and deltas, that re-review of a fix written in a session follows the chart, so Deep, Adversarial or effectively new means one fresh Plan Review launch.
  - Reword D3, the plan-review scenario and L3 to match ("no launch except as the chart requires").
  - Modify the convergence requirement.
  - Or record an explicit owner-approved exception.
- **Permission preserved:** none.

## Review Finding 3 — Route launches skip both the chart check and owner approval, with nothing verifiable behind them

- **Source:** Stage 1 (risk, governance integrity).
- **Target:** design D5/D6; tasks 1.2 and 1.3; governed-work *Placement launches stop only as launch-approval prescribes* and *The helper enforces the placement chart…*.
- **Claim:** A `--route` launch needs no coverage or rigor. Under `ask-on-escalation` it is also accepted with `launch-approval-setting`, so no owner words are needed (task 1.3: "or a `--route` launch").
  - Only `same-context-planning-problem` needs a verifiable `--finding-ref`.
  - `fresh-review-implementation-fix` and `planning-fix-execute` need nothing.

  So any session can start a mutation-capable `osgk-change-execute` session, or a Plan Review, without a question just by naming a route. D5's condition that the fix authority is "already qualified" is never recorded in a form the helper or the receiver can check. The Risks section covers wrong coverage/rigor judgement but not route misuse, even though the helper is presented as the enforcement point.
- **Evidence:** D5 table and text; D6 "A launch with `--route` skips the chart check"; task 1.3; current `paseo.mjs:65` requires owner words for every lifecycle packet, which this change relaxes.
- **Confidence:** high on the design text, medium on the practical risk.
- **Suggested remedy:**
  - Require a committed review-record reference for every route, checked like `--finding-ref` (committed file, heading, under the change directory), naming the confirmed disposition.
  - Have the receiver check that disposition before mutating.
  - Add helper tests.
  - Or record this as an accepted limitation in Risks, with owner acknowledgement.
- **Permission preserved:** none.

## Review Finding 4 — The record and checkpoint for a planning problem found in Execute are unspecified

- **Source:** Stage 1 (completeness, failure paths).
- **Target:** D3 "Passing a same-context finding"; change-execution *Execute hands its checkpoint…* and *Execution preserves the governed frame…*; task 4.3; L8.
- **Claim:**
  - **No named record or owner.** Execute must "record it without disposition" in a "committed review record". The file isn't named, and neither is its owner. `--finding-ref` accepts any committed file under the change directory that has the heading. For a problem raised mid-execution (Direction or Feedback before delivery is complete), no Change Review record exists yet. Execute isn't a review-record owner: the existing scenario only admits "separately qualified incoming Review-owned record content for an authorized same-context remediation".
  - **Partial delivery may be stranded.** The plan doesn't require Execute to checkpoint its partial delivery before it launches the planning session and ends. Rule 1 says no return to old sessions, so uncommitted work would be left as a dirty worktree in front of the receiving planning session and the later new Execute context.
- **Evidence:** cited texts; L8 pass condition says only "recorded in a committed review record".
- **Confidence:** high.
- **Suggested remedy:**
  - Name the record: a file, or a section with an owner, for example a Preflight-owned section of `review.md`, or `evidence.md`.
  - State that Execute checkpoints its in-scope partial delivery together with that record before launching.
  - Restrict `--finding-ref` to that record.
  - Extend L8 to check both.
- **Permission preserved:** none.

## Review Finding 5 — Accepted requirements that still describe the removed mechanism have no deltas

- **Source:** Stage 1 (completeness). D2 claims "No requirement is left to be reread under a new meaning".
- **Target:** delta specs and the design § Specification impact table.
- **Claim:** These requirements are not modified, or are modified but keep contradictory text:
  - governed-review *One governed workflow run finalizes one durable commit*: scenario *Isolated Stage 1 returns findings* ("returns one labeled advisory packet… that invocation ends") (`openspec/specs/governed-review/spec.md:311`).
  - governed-review *Bounded corrections converge in at most two batches*: "without a reviewer… or new-session review" (see Review Finding 2).
  - governed-work *Initiate and Plan Review each invoke the shared readiness rule locally*: "in the presiding context before rigor selection, isolated-reviewer configuration, packet freeze, or dispatch". Its sibling scenario says "before checkpointing or reviewer dispatch" (`openspec/specs/governed-work/spec.md:5276–5283`). With Preflight now run in the producing session, it is unclear which session runs readiness.
  - plan-review *Plan corrections are limited to two cycles…* (MODIFIED): the body still says "SHALL review the returned plan through bounded Stage 1", which contradicts its own *Update return is effectively new* scenario and the chart.
  - plan-review *Plan Stage 2 owns dispositions and later corrections use bounded Stage 1* (MODIFIED): the title says "use bounded Stage 1" but the body says "a correction is not automatically bounded".
- **Evidence:** cited line numbers in accepted specs; delta texts.
- **Confidence:** high for the listed items. Limitation: the accepted specs were searched by keyword, not read in full.
- **Suggested remedy:** MODIFY these requirements (retitle through REMOVED plus ADDED where meaning changes) and update the impact table.
- **Permission preserved:** none.

## Review Finding 6 — Smaller accuracy errors in the documentation and evidence plans

- **Source:** Stage 1 (documentation planning, proof).
- **Target:** design § Documentation design and § Evidence design; tasks 2.1 and 3.1; proposal Manual Check 1.
- **Claim:**
  - **Row 17 left out of the policy standard.** The new standard is declared the "only owner" of the scenarios, but its outline item 8 lists "the 16 rows" and task 3.1 checks "all 16 scenarios". Row 17 (the owner's Round 2 decision) would be left out.
  - **Doc rows name an anchor being removed.** The `pi-integration-agent.md` row reads "link to `#local-reviewer-profile`", but that anchor is removed with the local reviewer section. `.openspec-kit/pi/package/README.md:103` also links to it. Neither row says what the new text or target is.
  - **Wrong import claim in task 2.1.** It says `review.mjs` and `snapshot.mjs` are "imported only by `index.mjs` and by tests". In fact `snapshot.mjs` is imported by `review.mjs`. The deletion is still valid, but the stated check basis is wrong.
  - **Live-check count and models unclear.** "Thirteen runs" doesn't match L1–L12 with L9a/L9b plus the two L11 settings and the follow-ups. The model for the Change Review live sessions (L5, L6) isn't named; only Plan Review/Initiate and Execute are.
- **Evidence:** cited texts; `.openspec-kit/lib/session-handoff/review.mjs:9`; grep of `#local-reviewer-profile`.
- **Confidence:** high. Severity is low, but these affect followability and the scenario ownership claim.
- **Suggested remedy:**
  - Include row 17 in the outline and in task 3.1.
  - State the replacement link target for both docs.
  - Correct task 2.1's import statement.
  - Restate the run count and name the Change Review live-check model.
- **Permission preserved:** none.

## Limitations

- **Commit identity not verified.** I could not run Git, so I didn't confirm that the worktree is at `db64b73c`, or how `db64b73c` relates to the Round 3 target `551a92d8` named in `plan-review.md`. I assumed the difference is only review records.
- **Validation not re-run.** I did not run `openspec validate`, the archive rehearsal, link checks or tests, and relied on the record for their results.
- **Accepted specs searched, not read in full.** The large specs (governed-review, governed-work, plan-review, change-review, change-execution, change-update) were checked by heading and keyword. Other stale requirements may exist.
- **Not inspected:**
  - the `openspec-runtime-integration` delta;
  - the roadmap item 3b text and its 16 scenarios, so I didn't verify that the scenario map matches it;
  - the Round 1 and Round 2 Stage 1 files and the external packet;
  - the skills and standards that will be edited.
- **Helper code** was checked only for its imports and the owner-words and approval checks.
- **Owner conversation.** I could not see the source session, so the owner confirmations quoted in the proposal were taken as recorded.
- **The documentation plan was reviewed prospectively.** No delivered documentation exists to inspect.
