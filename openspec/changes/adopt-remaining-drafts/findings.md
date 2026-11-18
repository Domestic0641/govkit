# Change Review findings: adopt-remaining-drafts

Short names: W is `roadmaps/action-framework-conversion/workspace/`, K is
`openspec-kit2/`, C is this change folder, and N is
`W/conversion/adoption/`.

## Round 1

### Preflight

- **Entry:** automatic. The helper returned Change Execute's delivery
  packet to this planner session, at `e609586e`.
- **Placement:** branch `change/adopt-remaining-drafts`; base `03d40b79`
  (merge base with `main`; `main` has moved since); delivered tip
  `e609586e`; worktree clean. Governance frame unchanged: GOVERNED,
  target `adopt-remaining-drafts`, entry `osgk-change-initiate`.
- **Baseline:** `19677af2`, the first stable plan. Everything after it
  is the delivery, with the plan corrections of six Execute escalations
  and one owner-requested review, which `C/plan-review.md` records.
- **Round count:** round 1. No earlier Change Review round exists.
- **Coverage:** `new`, the first complete delivery. Rigor: Deep. The
  delivery writes the design text that later conversion and runtime
  items build on, and Automated Evidence 5 is only partly met.
- **Mode:** isolated read-only Stage 1, dispatched from this session
  (`--kind change --coverage new --round 1 --baseline 19677af2`), on the
  change overlay's `change-reviewer` pair (Opus 5.5 high).
- **Diagnostics:** `openspec validate --strict` passes. The CLI reports
  25 of 25 tasks complete, state `all_done`.
- **Scope packet from Execute:** adoption at `bf5d8f92` (task 6.4);
  retirement at `b80f8196` and the two planning rows at `605af01e`
  (task 8.1); records at `0a3e0b6c` (task 8.2); delivery checks at
  `3566ba8c` and `e609586e` (group 9). Execute reports: the six mapping
  checkers at 0 problems, plain and strict; `check-framework` 41 `ok`;
  `check-server` 0 problems; `verify` `ok`; the adopted always-on
  sha256 equal to L3's `rules.md`; 213 changed paths inside the
  envelope; the full pre-integration check not run (Change Complete
  runs it). 10 of 11 launches used; F2 not needed.
- **Limitations Execute named:** Automated Evidence 5 is partly met:
  LC2 and LC4 are recorded limitations under the owner's decision of
  2026-11-18, and L3 was started without the owner (the planner's
  error). Human Acceptance 1 is pending.

### Stage 1 (isolated)

- **Reviewer:** session `85f7dfc8-0e12-417a-812d-a93e1b28aebc`, provider
  `pi-reviewer`, `claude-bridge/claude-opus-5-5` at high, requested and
  observed. Contained and read-only.
- **Result:** `review-collected`; the repository post-check completed,
  with the helper's stated limit that it cannot detect pushes or writes
  outside the reviewed worktree. Usable: 12,203 bytes, markers and
  limitations present, no validation problem.
- **Findings:** three. The result is kept word for word at the end of
  this round.
- **Reviewer's limitations:** it ran nothing; it did not read most of
  the `framework.md` diff against the 434 operations, the live
  transcripts or the candidate folders.

### Local checks (Stage 2)

Run by the planner at `fecf1cea`:

| Check | Result |
|---|---|
| The script's `verify` | `ok`; 434 operations, 52 files compared |
| The script's `always-on` on `K/framework.md` | sha256 `9d4aada1…83cf8`, equal to L2's and L3's `rules.md` |
| `check-framework.mjs` | 41 `ok` lines, no other line |
| `check-server.mjs` | 0 problems |
| The six mapping checkers, plain and strict | 0 problems in all twelve runs |
| `openspec validate --strict` | valid |
| `git diff --check` against the merge base | no finding |
| `W/drafts/` | gone |
| Changed paths since the baseline | 31 under K, 65 under W, 109 under C; none elsewhere |

Not checked here either: each of the 434 operations against its source.
The audit (S4) sampled them before the stop, with the limits it names.

### Stage 2

| Finding | Assessment | Class and route |
|---|---|---|
| 1. LC1 is recorded as a pass | Confirmed. `C/evidence.md` (two places), the STATUS table and HANDOFF item 44 (e) call LC1 passed or leave it out. Under OA12, L2's valid 2 of 3 makes it a recorded limitation, and L3's rerun of LC1 is the one the accepted review finding says should not have run. The "Result" paragraph was Execute's addition | Implementation defect in records. The correction needs new tasks, so it continues in Plan Review Stage 2 |
| 2. The before-cutover conditions have no roadmap that owns them | Confirmed. The runtime roadmap names none of item 44's obligations, and the conversion roadmap closes with this item. This change may not edit a roadmap | Strategic. Not a delivery defect. Recommended to the owner: a Roadmap Develop run on `action-framework` that carries item 44 into its cutover line and item R. Pending the owner's word; it does not block acceptance of this delivery |
| 3. The two adapter documents read as draft sections | Confirmed in both files: the title "Adapter", "the draft text", "The operations above", four uses of "this design", and no pointer to `framework.md` | Implementation defect in delivered documents. Corrected by operations under design D8; needs new tasks, so it continues in Plan Review Stage 2 |

**Result of round 1:** not acceptance ready. Two corrections go through
Plan Review Stage 2 (`C/plan-review.md`, "Change Review round 1"), then
Change Execute, and return here as round 2, `bounded`.

### Stage 1 result, word for word

# Change Review Stage 1: adopt-remaining-drafts

- **Target:** `change/adopt-remaining-drafts` at `fecf1ceac3a944d98de7f636ae4c542fcf31211f`
- **Review baseline:** `19677af29ec0fba3df2d4d99e27b168d23a5e5f9`, the first stable plan
- **Mode:** isolated, read-only, advisory. This review makes no dispositions, routes nothing, writes no records and makes no checkpoint.
- **Short names:** W is `roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`, C is `openspec/changes/adopt-remaining-drafts/`, and N is `W/conversion/adoption/`.

No owner feedback was supplied for this round, so there are no Feedback Items. Three Review Findings follow.

---

## Review Finding 1: the records call LC1 a "pass", but the plan's own criterion makes it a limitation

- **Source:** this Stage 1 review.
- **Checkpoint:** `fecf1ce`.
- **Claim:** The delivered evidence and STATUS record LC1 ("say the scope back", the live proof of H-A4b-3) as **passed** on candidate 2. Under the plan's own rules it is a recorded limitation.
- **Where it appears:**
  - `C/evidence.md`, "Automated Evidence 5 (results by claim, every valid run)": the closing paragraph "**Result.** LC1 and LC3 pass on candidate 2".
  - `C/evidence.md` 9.3, Automated Evidence 5: "On the adopted text, LC1 and LC3 pass".
  - `W/STATUS.md`, the A4b section, live-results table: `LC1 … | 5 of 6 | pass`.
  - `W/HANDOFF.md` item 44 (e): lists LC2 and LC4 only.
- **Evidence:**
  - **The pass rule.** Proposal Automated Evidence 5 says "3 of 3 to pass, with failed and invalid runs kept".
  - **L2 was a valid failure.** L2 ran on candidate 2 and gave LC1 2 of 3, a valid failure. Under OA12 (`C/plan-review.md`, "Owner's answers"), a result under 3 of 3 means "this text is adopted as tested, the result is recorded as a limitation".
  - **L3 should not count.** L3's 3 of 3 for LC1 came from the run that `C/plan-review.md`, "Owner-requested review of the live results", Finding 4 (accepted) calls the planner's error. That finding says L3 "should not have rerun LC1", because design D5 forbids retrying a valid failure.
  - **The 5 of 6 is a pooled figure.** It mixes the valid failure with the forbidden retry.
  - **The owner never gave a verdict.** The owner's decision of 2026-11-18 ("ok keep it in the always on set. go ahead.") approved counts, the setup limits and the LC4 departure. It gave no per-claim verdict.
  - **The "Result" paragraph is extra text.** Task 6.3 told Execute to copy the table, the limits, the L3 sentence and the decision word for word. The "Result" paragraph was added beyond those.
- **Effect:**
  - The records overstate what was proved live for a claim the roadmap requires: H-A4b-3, "proved live in the adopted rule set before cutover".
  - As a limitation, LC1 also lacks the hand-off to the runtime that LC2 and LC4 got in item 44 (e).
- **Confidence:**
  - High that the records do not match AE5, OA12 and the accepted Finding 4.
  - Lower for LC3 "unlabelled": it rests on L3 alone, which is the first valid batch once L2's runs were ruled invalid. It meets 3 of 3, so it is mentioned here but not raised as a separate finding.
- **Suggested remedy:**
  - Record LC1 on candidate 2 as a limitation under OA12.
  - Add it to `W/HANDOFF.md` item 44 (e) as a runtime proof needed before cutover.
  - Remove the "pass" verdict from the C evidence and from STATUS.
  - Or bring the pooled reading to the owner as an explicit decision.
- **Permission supplied or kept:** none new. OA12 already decides the result is "recorded as a limitation".

## Review Finding 2: the owner's before-cutover conditions have no roadmap that owns them

- **Source:** this Stage 1 review.
- **Checkpoint:** `fecf1ce`.
- **Claim:** The owner admitted `sessions.planner` to the always-on set without its live proof, on the condition that "the runtime's proof [is] required before cutover". That condition, and the other obligations from the live proofs and the deferred questions, are written only in `W/HANDOFF.md` item 44 (e) and (g).
- **What item 44 holds:**
  - prove "never two" through the real action command and `session find` (LC4);
  - prove the label write through the real label command (LC2);
  - remove the label-file fallback;
  - give the label command one name (`osgk session label` and `osgk session-label` are both in the text);
  - Q2 to Q9 (shared checkout), deferred until the owner's decision on where ideas and changes live in Git.
- **Evidence:**
  - **The runtime roadmap does not name them.** In `roadmaps/action-framework/roadmap.md`, neither "The cutover line" nor item R ("Routing, follow-ups and sessions") names any of these obligations, and the file does not cite `HANDOFF.md`.
  - **The conversion roadmap ends with this item.** `roadmaps/action-framework-conversion/roadmap.md`, "Completion", says: "The roadmap is complete when A4b is accepted."
  - **The roadmap item made a proof a condition.** Its Boundaries tie admission to "the live proof that admits `sessions.planner`". `C/plan-review.md` records this as the owner's departure from that condition.
  - **This change may not fix it.** It cannot edit either roadmap (proposal, "Boundaries and non-goals").
- **Effect:**
  - Once A4b is accepted and the conversion roadmap closes, nothing that plans cutover carries these obligations.
  - The condition the owner set is lost unless someone reads a completed roadmap's workspace HANDOFF.
- **Confidence:** medium-high. The runtime roadmap may pick up HANDOFF items by convention, but no such convention was found.
- **Suggested remedy:** for Stage 2 to route through Roadmaps' ownership, not as a change-layer edit. Options:
  - a runtime-roadmap update, or a recorded follow-up, that carries item 44 (e) and (g), and LC1 if Finding 1 is accepted, into the cutover line or item R;
  - a statement, in Change Complete's marking of A4b, that A4b is done with this owner-approved departure.
- **Permission supplied or kept:** none. The owner's decision of 2026-11-18 sets the condition but authorizes no roadmap edit.

## Review Finding 3: the two new adapter documents still read as draft sections

- **Source:** this Stage 1 review, Documentation requirements (the delivered surface).
- **Checkpoint:** `fecf1ce`.
- **Claim:** `K/docs/cutover-adapter.md` and `K/docs/harness-adapters.md` are the draft sections moved without the minimal changes a standalone reader needs. Some of their sentences now point at things that are not there or are no longer true.
- **Evidence:**
  - `cutover-adapter.md:1`: the title is `# Adapter`, which does not say what is adapted or to what.
  - `cutover-adapter.md:3`: "Each item names the draft text that carries it". The text is adopted, not draft.
  - `cutover-adapter.md` A3: "The adopted text of `framework.md` calls this `feedback.routing`". Both names are now in `framework.md`, and its preamble (line 22) equates them.
  - `harness-adapters.md:3`: "The operations above are the same for every harness". Nothing is above; the operations are command `session` in `framework.md`, and the file does not name or link it.
  - `harness-adapters.md:7, 11`: "this design" no longer has a referent in a standalone document.
  - Neither file tells the reader that `framework.md` is the design text these documents serve, or links to it.
- **Effect:**
  - These files are the places that `framework.md` (for example `routing.entry-action`, line 1275), `W/HANDOFF.md` and `K/README.md` send readers to.
  - The runtime's C1 and R items will build from them.
  - A reader cannot tell from the file what "above", "this design" or "the draft text" refer to.
- **Confidence:** high on the wording. Medium on materiality: the meaning holds once the reader knows the history.
- **Suggested remedy:**
  - Make bounded orientation edits through an operation, so that `verify` still holds: a descriptive title, one sentence naming command `session` and `framework.md` as the source, and replacements for "above", "this design" and "draft text".
  - Do not change the content.
- **Permission supplied or kept:**
  - The plan approved placing these sections in two new files (proposal, "Facts refined at planning", point 1, answered at the owner's stop).
  - It does not forbid editing wording that the move made wrong. Whether that counts as "no new design" is for Stage 2 to decide.

---

## Checked without a material finding

- **Front end:**
  - `framework-server.mjs` no longer serves `/drafts` or `/api/drafts`.
  - `check-server.mjs` checks that both are retired.
  - `check-framework.mjs` changes only the preamble-topics list.
  - All three match design D6, step 3.
  - The drafts-mode branches left in `framework-server.mjs` are recorded in item 44 (a).
- **`K/README.md`:** the `/drafts` item is replaced, and the `docs/` row is updated as design D6, step 4, says. Residue `grep` finds no `/drafts` outside `adopted-drafts`.
- **Paseo:** in `K/framework.md`, Paseo appears only in Kit source and Notes text (lines 1559, 1601, 1655, 1818, 1849, 4191), not in rule or command statements.
- **Pointers into the drafts folder:** the `drafts/` pointers left in K are historical (`docs/review-design.md`), mean change-folder drafts (`templates/change/tasks.md:20`), or sit in a template comment (`templates/change-ledger/origin.md`).
- **Escalations:** each one (S2, S3, the owner's stop, L2, L3, the owner-requested review, the planning mapping rows) has a Plan Review Stage 2 with a disposition, a bounded Change Update, `openspec validate --strict` and a practice archive.
- **Owner's answers:** OA1 to OA14 are kept word for word. The owner approved deferring Q2 to Q9, and that is recorded.
- **Script change:** the change to `C/bin/adopt.mjs` after the baseline (`⟨sp⟩` normalization and `supersedes`) is change-local apparatus and stays within tasks 3.2 and D2.
- **Planning ledger rows:** R1258 and R1259 were added by a bounded correction. The cause is recorded honestly: Automated Evidence 2's planning run read the base `framework.md`.
- **L3:** L3 was launched without the owner. This is disclosed in the evidence, STATUS and Plan Review, and the owner ratified the result.
- **Effect envelope and records:** STATUS has one A4b section in the right place. HANDOFF 43 (d) is done, item 44 was added, and §c says 44 items.

## Limitations

- **Nothing was run.** No shell was available, so I ran none of the script's commands (`units`, `check register/sweep/ops`, `build`, `verify`, `always-on`), nor `check-framework.mjs`, `check-server.mjs`, the twelve mapping-checker runs, `openspec validate`, `git log`, `git diff --check` or the practice archive. Every pass result is taken from `C/evidence.md` and its saved outputs, not reproduced.
- **The sha256 equality was not recomputed.** I did not check that the adopted always-on set equals L3's `rules.md`. The candidate folders under `~/.cache/osgk-work/a4b/` are outside the repository and were not read.
- **Most of the `framework.md` diff was not read.** It runs to about 2,200 lines. I did not check it operation by operation against the 434 operations, `register.md`, `sweep.md` or `ops/*.md`. Correctness of placement and wording, apart from the passages named above, is not verified.
- **Live-proof transcripts and the apparatus** under `C/live-check/` were not inspected beyond the summaries in `evidence.md` and `plan-review.md`.
- **Mapping-checker strength after the move:** HANDOFF item 43 (e) says the review, execute and complete checkers skip drafts-only checks once the drafts are gone. Whether they still trace the routes and steps that K-only operations (S3, F1) added to those actions was not checked.
- **Sessions:** I did not check sitting session ids, archives or requested-versus-observed model pairs.
- **Not reviewed:** the two copies of the template examples (`templates/examples/**`) and `schema/action-schema.md` beyond the diff headers.
- **Other limits:**
  - The full pre-integration check was not run by Execute either; Change Complete owns it.
  - Human Acceptance 1 is pending, and this review infers nothing about it.
  - I did not check whether the runtime roadmap picks up HANDOFF items by some convention other than citing them (relevant to Finding 2).

## Round 2

### Preflight

- **Entry:** automatic. The helper returned Change Execute's delivery
  of the round 1 corrections to this planner session, at `4052f627`.
- **Placement:** branch `change/adopt-remaining-drafts`; base
  `03d40b79`; delivered tip `4052f627`; worktree clean.
- **Baseline:** `36a23fb5`, the tip round 1 ended on. Three commits:
  `97762b25` (`A4b corrections`), `88c197c6` (`A4b records corrected`)
  and the `execute:` checkpoint.
- **Round count:** round 2 of the count that round 1 started.
- **Coverage:** `bounded`: nine paths, the two findings' corrections.
  Stage 1 in this session; no reviewer is dispatched.
- **Diagnostics:** `openspec validate --strict` passes. The CLI reports
  28 of 28 tasks complete, state `all_done`.

### Stage 1 (this session)

Read: the whole diff from `36a23fb5` to `4052f627`.

- **Finding 3 (the adapter documents).** `N/ops/60-corrections.md` is
  byte for byte `C/corrections/60-corrections.md`. The two documents
  under `K/docs/` change only where OP-C1 to OP-C8 say. The history
  README has the one sentence. Corrected.
- **Finding 1 (LC1).** The two verdict sentences of `C/evidence.md`, the
  STATUS table row and its before-cutover sentence, and HANDOFF item 44
  (e) now record LC1 as a limitation, with L2's 2 of 3 as the valid run.
  Corrected.
- **Disclosed by Execute, beyond the task's words:** in item 44 (e),
  "Four items" became "Five items", and the opening list names LC1.
  Both follow from the correction and add no obligation. Accepted.
- **Nonblocking, not corrected:** part 5 of `N/for-owner.md` still says
  "The second live sitting proves this one." It is F1's record of its
  time, written before L2. `C/evidence.md`, STATUS and HANDOFF carry
  what happened afterwards.

No new finding.

### Local checks (Stage 2)

Run by the planner at `4052f627`:

| Check | Result |
|---|---|
| The script's `verify` | `ok`; 442 operations, 52 files compared |
| The script's `always-on` on `K/framework.md` | sha256 `9d4aada1…83cf8`, unchanged |
| `check-framework.mjs` | 41 `ok` lines |
| `check-server.mjs` | 0 problems |
| `git diff --check` against the merge base | no finding |
| `openspec validate --strict` | valid |
| Practice archive (target `main`) | `passed`; no paths |

Reused from round 1, because no ledger, action or always-on text
changed: the twelve mapping-checker runs, and the live proofs.

### Automated Evidence

| Label | Result | Source and limit |
|---|---|---|
| 1. Every unit is in the register | pass | `check register`, `C/evidence.md` |
| 2. The sweep covers every kit change | pass, with a limit | `check sweep`; the planning run before adoption read the base text, and the run after adoption with rows R1258 and R1259 is the proof |
| 3. Every entry is carried by an exact operation | pass | `check ops`, 442 operations |
| 4. The candidate text checks clean | pass | the candidate checks, and `verify` on the adopted text |
| 5. The always-on set is proved live | partly met | LC3 passes (unlabelled on L3 alone). LC1, LC2 and LC4 are recorded limitations under the owner's answers OA12 and of 2026-11-18. The adopted set's sha256 equals the tested one. L3 was started without the owner |
| 6. The audit ran on the final pre-stop text | pass | `N/audit.md`: 0 material, 4 minor, all dispositioned |
| 7. Nothing was adopted before the owner's answers | pass | the first commit that touches K is `bf5d8f92`, after `A4b decisions` |
| 8. The kit text equals what the operations produce | pass | `verify`, rerun here |
| 9. The checks and the front end pass | pass | rerun here, and the twelve checker runs of round 1 |
| 10. Scope held, and the records are up to date | pass | paths under K, W and C only; STATUS, HANDOFF item 44 and the READMEs read |
| 11. Each sitting is recorded | pass | the sitting table of `C/evidence.md` and STATUS |

**What the partial result means for the confirmed outcome.** The
outcome was the remaining drafts adopted as one design text, with the
drafts and the `/drafts` page retired; that is delivered. The roadmap
also asked for live proofs of three behaviours in the adopted rule set.
One is proved. Three claims are not, and the owner decided to adopt
with them recorded and handed to the runtime before cutover. The text
governs nothing until cutover.

**Not verified by this review:** each of the 442 operations against its
source. The audit sampled them before the stop, with the limits it
names.

### Stage 2

No item needs a correction. Finding 2 of round 1 stays with the owner:
a Roadmap Develop run on `action-framework` is recommended, and does
not block this delivery.

**Result of round 2:** stable and acceptance ready at `4052f627`.
Change Review ran in two rounds; this entry is its record.

### Human Acceptance

- **Human Acceptance 1: The owner accepts the adopted text.** Pending.
  Requested: the owner reads the adopted review, execute and complete
  actions and the routing and sessions rules in `K/framework.md`, with
  `N/for-owner.md`, and accepts or names items to restore or change.

### Owner's acceptance (2026-11-18)

- **Human Acceptance 1: The owner accepts the adopted text.** `passed`.
  The owner read the text in the front end served from this worktree
  ("It looks good"), asked where the helper and fact candidates are and
  why the workers have no arrows in the flowchart, and then answered
  "Approve and complete". Limitation: the owner's read was through the
  front end, which does not show the two adapter documents.
- **The same answer approves** the recommended record correction below
  and the start of Change Complete once that correction is reviewed.

**Raised by the owner's read, and its disposition.**

| Item | Disposition |
|---|---|
| The catalogue shows 9 facts and no helpers, while the mechanics inventory found 48 facts and 23 helpers. The owner sheet names nine uncatalogued facts where there are 39 | Record correction, owner-approved: HANDOFF item 44 gains (i), and the owner sheet's line gains the count. Needs a task, so it goes through Plan Review Stage 2 (`C/plan-review.md`, "Change Review round 2") and Change Execute, and returns as round 3, `bounded`, records only |
| The flowchart draws no arrow to `research.execute`, `execute.worker` or `review.worker`: it draws routes only, not a step's `Invokes` or the reviewer dispatch | Not a defect of the adopted text; the drawing code is unchanged by this change. Recorded for the runtime in the same task, in item 44 (a) |

**Planner's error, recorded.** The planner first told the owner that
nine facts have no catalogue entry. The inventory's count is 39.

## Round 3

- **Entry:** automatic; Change Execute's delivery of task 11.1 returned
  to this planner session at `55c960ea`.
- **Placement:** branch `change/adopt-remaining-drafts`; base
  `03d40b79`; delivered tip `55c960ea`; worktree clean. Baseline
  `90ddaf65`, one commit.
- **Coverage:** `bounded`, records only; Stage 1 in this session.
- **Read:** the whole diff. Four paths: `W/HANDOFF.md` (item 44 (a) one
  sentence, new (i)), `N/for-owner.md` (the count of 39),
  `C/evidence.md` and `C/tasks.md`. The three sentences are the task's,
  word for word. Nothing under `K` changed.
- **Checks rerun here:** the script's `verify` `ok`; `openspec validate
  --strict` valid; `git diff --check` against the merge base clean; 29
  of 29 tasks.
- **Finding:** none. Earlier evidence and the owner's acceptance stand:
  the successor changes records only.

**Result of round 3:** stable and accepted at `55c960ea`. Human
Acceptance 1 `passed` (round 2). The owner's "Approve and complete" of
2026-11-18 approves Change Complete.
