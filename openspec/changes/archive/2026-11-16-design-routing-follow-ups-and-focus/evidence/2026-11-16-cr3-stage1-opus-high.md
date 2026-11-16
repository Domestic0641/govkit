# Change Review round 3, Stage 1 (isolated, read-only, advisory)

**Change:** `design-routing-follow-ups-and-focus` (roadmap `action-framework-conversion`, item A6a)
**Target:** `change/design-routing-follow-ups-and-focus@f1ea3e0e`. The reviewed checkpoint is `9e058577`; `f1ea3e0e` adds only the round 3 preflight record.
**Baseline / integration base:** `e0bc7ef2` (= `main`)
**Short names:** C = `openspec/changes/design-routing-follow-ups-and-focus/`, W = `roadmaps/action-framework-conversion/workspace/`

This is the last round (design D8). Each item below is labelled **blocking** or **non-blocking**, and says what the owner would be accepting if it stayed. I make no disposition and infer no Human Acceptance.

**Permission for every item.** The human's input gives authority to review this checkpoint, read-only, against the seven checks. It gives no authority to correct, dispose, route or record. Dispositions belong to Stage 2 and the owner. Human Acceptance stays with the owner.

**Summary:** 7 Feedback Items, 1 Review Finding, 0 blocking.

---

## Feedback Item 1: Confirmed meaning as amended (D9 items 1–11 and the clause table)

**Source:** the human's check 1.
**Target:** `9e058577`, with W/drafts/routing.md, routing.mapping.md and complete.md as they stand there.

**Claim to assess:** the final drafts carry D9 items 1–11 and the clause table exactly, nothing of the send mechanism is left, and nothing changed beyond D9.

**Affected surface:** `W/drafts/routing.md`: preamble `follow-ups` and `open-items`, `idea.intent`, `routing.close-with-a-trace`, `routing.follow-up-outcomes`, the ledgers and template, and the fact `follow-ups-for`. Also mapping H-R1 to H-R15, H-A6b-7, H-X1, H-X2, H-L1 and O11/O12, and `drafts/complete.md` › `record-completion` and Notes.

**Evidence, D9 item by item:**

| D9 item | Where the final text carries it | Status |
|---|---|---|
| 1. One line, by reference | `follow-ups` › "The line", "By reference". The template has no `from` property and no `sent` value. | carried |
| 2. Decided once | `follow-ups` › "Later or now", "Decided once"; `follow-up-outcomes` › "Later or now", "Recording a decision" (vocabulary `none \| destination \| started \| created \| adopted \| dropped`), "Where it is written". | carried |
| 3. The fact | Fact › "Inputs" (ideas branch, unmerged change branches, archived changes), "Identity", "What it returns", "Who reads it". `open-items` › "What the action does with one", "In an executing change". `follow-up-outcomes` › "The closing rule" plus H-R8. "At the destination". | carried |
| 4. Closed destinations and orphaned lines | `follow-up-outcomes` › "Closed destinations", "Orphaned lines", "A cleanup answer"; fact › "Orphaned lines"; H-L1. | carried |
| 5. New idea | `follow-up-outcomes` › "New idea"; `idea.intent` step 5 and Notes. | carried |
| 6. At a close | `close-with-a-trace` › "Other open items" and its template; `idea-ledger` › "Disposition entry, added". | carried |
| 7. Change destinations | `follow-ups` › "The line" | carried |
| 8. Common purpose | `follow-ups` › "Common purpose", steps 1–3; O12/H-X2 | carried |
| 9. OPERATE and outside GOVERNED | `follow-ups` › "Outside GOVERNED", "In OPERATE", "Another repository"; H-X1 | carried |
| 10. Footer | for-owner Q11; H-A6b-7 names the three mechanisms and chooses none | carried |
| 11. Preserved | See Feedback Item 4 | carried |

- **Clause table:** every row, including the replay (a) row, matches the final text.
- **Send mechanism:** nothing operative is left. "Send" and "sent" appear only in provenance or history: `routing.md:444` (Kit source), mapping D8, D11 and H-R3, and `STATUS.md:73/579`. `confirmed-meaning.md` is unchanged, as D9 requires, and `proposal.md:43–54, 104, 152` records the change beside it.

**Beyond D9.** Two places go past D9's literal words:
- **(i) "Idea or change".** D9 item 4 and item 6 say a line follows "to the idea that took the content". R2f (AR2-1) widened this to "the idea *or change*". It is consistent with `close-with-a-trace` › "What closing is" ("absorbed (another idea or a change took its content)"). It is also R2f's judgment 3; see Feedback Item 3.
- **(ii) "Later" on a new-idea line.** D9 item 2 calls "later" on a line naming a new idea "the decision itself". R2f (AR2-4) records it as `none`, which means undecided, until the closing stop asks "create idea X?". This is consistent with D9 item 5's timing, but the record says "undecided" where D9 says "decided".

No other substantive change beyond D9 was found. R2f's other additions are a line is routed once, the four listing stops, evidence at the archive location, and common purpose with no ledger. Each refines a D9 item without departing from it.

**Confidence:** high for coverage. Medium for "nothing else changed": I compared against the final text, not against an R2f-only diff.

**Suggested remedy:** none required. Optionally, Stage 2 can note (i) and (ii) as accepted refinements of D9 items 4, 6 and 2.

**Label:** non-blocking. If it stays, the owner accepts that:
- lines follow to a *change* as well as to an idea;
- a "later" on a new-idea line is recorded as undecided until the close.

---

## Feedback Item 2: Replays (a), (a2), (b)–(e) on R2f's final text

**Source:** the human's check 2.
**Target:** `9e058577`, final drafts (`995b96c9` text).

**Claim to assess:** each replay passes on the final drafts, run on the real subjects S2r named, with the draft rule cited for each step.

**Affected surface:** as in Feedback Item 1.

**Evidence.** All replays were run on paper.

**(a) A1c closes with a line *for its destination*: passes.** Subject: archived `2026-11-10-draft-complete-workflow`. Its evidence is real: `evidence.md:408`, "i identify it as a helper candidate…". The destination idea `action-framework` exists (`roadmaps/action-framework/`).
1. The line is a `follow-up` entry in A1c's ledger (`follow-ups` › "The line"; `change-ledger` Write rules; template).
2. The owner says "later", so the decision is *for its destination* (`follow-up-outcomes` › "Later or now").
3. The decision is a second entry with `of` and `destination` (`follow-up-outcomes` › "Where it is written").
4. The line is findable before the archive (fact › "Inputs": unmerged change branches; "What it returns").
5. It is not listed again at the close (`follow-up-outcomes` › "At each approval stop"/"At the close"; `complete.md` › `record-completion`: "keeps the entry that recorded it").
6. After the archive, the line keeps its identity, and the evidence file is read at the archive location (fact › "Identity", as R2f fixed under AR2-6).
7. The destination's action pastes the line (`open-items` › "Lines addressed to this target") and records "applied" (`open-items` › "What the action does with one"). The fact then drops it (fact › "Later entries").

**(a2) A line addressed to an executing change: now passes.** Subject: archived `2026-11-16-poll-long-running-isolated-reviews` → this change. The requirement exists at `openspec/specs/governed-review/spec.md:2440`.
- Steps 1–4 are as in S2r: decided at the sender's close in the completion entry, returned (fact › "What it returns": "or by the closing entry"), and sent to `review.dispose` (`open-items` › "In an executing change"; `routing.feedback` › "During execution").
- **Step 5:**
  - A narrowed disposition now resolves the line as applied (`open-items` › "In an executing change": "Accepted or narrowed resolves the line as applied"; fact › "Later entries": "A review disposition entry also resolves the line when it disposes the review line that names it"). The fact reads those entries (fact › "Inputs": "the review disposition entries that dispose those lines").
  - The loop is gone: "a line whose review line is open or already disposed is not routed again".
- **Step 6:** the guard holds without asking the owner again.

**(b) H-L1 to the new idea "cleanup protocol for leftovers": passes, with one new defect (Review Finding 1).**
1. Later is recorded as `none` with no entry, and the line is not listed before the close (`follow-up-outcomes` › "Recording a decision", the `none` line, fixing AR2-4).
2. At `owner-acceptance` the agent asks "create idea X for these?" (`follow-up-outcomes` › "New idea"; H-R7).
3. A yes is recorded `created` (`record-completion`).
4. `idea.intent` runs "approve and leave for now", and step 5 links the line.
5. A no is `dropped`. A declined intent leaves the line orphaned (fact › "Orphaned lines").

The defect: at that `idea.intent`'s own start, the line is already `created` but no intent links it yet, so step 4's stop lists it as an orphan to adopt or drop. Details are in Review Finding 1.

**(c) Two overlapping ideas merged: passes, including both S2r variants.** Subjects: `area-based-test-selection` and `test-suite-standards`.
- **Main path:**
  1. "Common purpose" step 1 writes the line and switches.
  2. The primary's action reads the line (fact), merges, and writes "close with a trace".
  3. The closing `idea.intent` gets lines (i) and (ii).
  4. The trace table's empty cell holds the close (`close-with-a-trace` › "Empty cells").
  5. "Other open items" records (i) applied and (ii) followed.
  6. Afterwards the fact drops (i) (applied in a disposition entry, under "Later entries") and returns (ii) for the roadmap (fact › "Closed destinations": "recorded as followed").
- **Variant: the absorber is a change.** Line (ii) is recorded "followed" to change X and returned for X (fact › "Closed destinations": "the idea or change it followed to"). X's `change.complete` guard covers it (`follow-up-outcomes` › "Closed destinations": "a line addressed to that change"; H-R8). Once X is archived, the line is orphaned. Passes.
- **Variant: the idea has no records.** No line is written, the roadmap idea is the primary, and its action takes what was said (`follow-ups` › "Common purpose", steps 1 and 2; Adapter A4). Passes.

**(d) Closed destinations: passes.**
- The absorbed line is returned for `owner-configured-models-…`.
- The Luna line goes one hop to `cli-agent-actions`, which is superseded by several ideas, so it is orphaned.
- The Windows line names a withdrawn idea, so it is orphaned.
- Both are listed at `cross-platform-line-endings`' `approve-and-pursue-now` (`idea.intent` step 4; "Four stops carry the list").
- The drop is recorded as a `follow-up` entry `dropped` (`follow-up-outcomes` › "A cleanup answer"). An adopted entry is returned for the adopter (fact › "Later entries").

**(e) The destination drops a line: passes.**
- The drop is a `follow-up` entry `dropped` with the owner's words (`open-items` › "What the action does with one"; `idea-ledger` Write rules: "For a line addressed to this idea").
- The fact skips it.
- The sender's ledger is untouched (`follow-up-outcomes` › "At the destination").
- Without the owner's yes, the line stays open and is pasted again.

**Confidence:** medium-high. These are paper replays done by reading; subjects S2r marked *(constructed)* stay constructed.

**Suggested remedy:** see Review Finding 1 for (b). Nothing else.

**Label:** non-blocking. If it stays, the owner accepts paper proof only: no live run, by decision A.

---

## Feedback Item 3: R2f's three judgments (`progress.md`, "Judgments for Change Review to test")

**Source:** the human's check 3.
**Target:** `9e058577`, `W/conversion/routing/progress.md` › R2f.

**Claim to assess:** the judgments are sound and within D9.

**Affected surface:** `open-items` › "In an executing change"; fact › "Later entries" and "Closed destinations"; mapping H-R2, H-R8 and H-R15.

**Judgment 1 (a rejection other than "overtaken" does not resolve the line): sound, within D9.**
- D9 item 3 allows only applied, overtaken or left open, and says "Dropping one needs the owner's yes, in their words". Resolving on any other rejection would drop a line without the owner.
- The line still cannot be lost. It is pasted, not routed again, and reaches `owner-acceptance` (H-R7), where the owner drops it or does not accept.
- Wording residue: "Any other rejection is a drop" calls the line a drop before the owner agrees. The very next clause qualifies it ("resolves nothing until the owner says yes"), so this is not material.

**Judgment 2 (`review.dispose` may reject a follow-up line, though owner feedback is "never rejected"): sound, with one residual.**
- A follow-up line is input from another target, which the owner routed, not owner feedback on this target. D9 item 3 says to treat it "as input to verify". So "verifies the line as it verifies a finding" is the right reading.
- **Residual:** H-R2 holds *no* card change for `review.dispose`. Its `read-open-items` still lists three sources: a finding, owner feedback, and a blocker (`drafts/review.md:212`). `verify-each-finding` still says owner feedback is "never rejected" (`:214`). The line is filed "as owner feedback is", so the only thing telling `review.dispose` it may reject the line is the pasted preamble `open-items`.
- The preamble is pasted with every action, so the instruction is present. But the card under-describes its own input.

**Judgment 3 (a line followed to a change is addressed to that change, so the guard covers it): sound.**
- It goes past D9's literal "idea" (see Feedback Item 1 (i)).
- It is the necessary consequence of `close-with-a-trace`'s definition of absorbed ("another idea or a change") together with D9 item 3's guard. Without it, AR2-1's lines would be neither returned nor orphaned.

**Confidence:** high.

**Suggested remedy:** optional, for judgment 2: one held clause in H-R2 or H-R10 adding "a follow-up line addressed here (preamble `open-items`)" to `read-open-items`' source list. This is not required for soundness.

**Label:** non-blocking. If it stays, the owner accepts:
- that `review.dispose`'s card does not name follow-up lines as an input source, and rests on the pasted preamble for how they are verified;
- the change extension of D9 items 4 and 6.

---

## Feedback Item 4: The always-on set

**Source:** the human's check 4.
**Target:** `9e058577`, `W/drafts/routing.md` against `C/live-check/apparatus/run-3/rules.md`.

**Claim to assess:** the always-on set is unchanged (byte-identical extraction), and no always-on Statement now reads against D9.

**Affected surface:** the Statements of the seven `Applies: always` rules, the `session-label` Definition, and the `routing.focus-reminder` Status.

**Evidence:**
- **Byte-identity command: not run.** This session had no shell (see Limitations).
- **Instead, I compared by eye.** I read all nine extracted fields and their `## ` headings in the final `routing.md` (lines 115–302, 446–476, 487–490, 583–606) against `rules.md`, paragraph by paragraph. I found no difference in wording, order or bullets.
- **Recorded passes:**
  - exit 0 before R2 (evidence 12.1);
  - exit 0 after R2 at `16fb2afd` (12.2);
  - exit 0 after R2f at `995b96c9` (12.4, and R2f's own check);
  - S2r part 5: identical, 19299 bytes.
- After `995b96c9`, the commits `fd286662`, `ae8f2ede`, `9e058577` and `f1ea3e0e` are orchestrator and record commits. The delivery diff shows no later sitting edited `routing.md`, but I could not confirm per-commit paths without git.

**Reading against D9.** No Statement contradicts D9. Two phrases depend on a reading:
- **(i) "when the line reaches it".** `routing.primary-idea-first` › "The other sides" says "when the line reaches it (preamble `open-items`)". `for-owner.md` discloses this, and the Intent says the idea "finds by reading".
- **(ii) "carries it out".** The same paragraph says "The affected idea's own action carries it out". D9 item 3 has the destination *verify* a line, and it may leave it open or record it overtaken. The pasted `open-items` gives the operative reading. The for-owner note discloses only (i).

**Confidence:** medium for byte identity (visual check plus recorded runs). High for the reading.

**Suggested remedy:** Stage 2 or the orchestrator reruns `python3 -I C/live-check/apparatus/run-3/extract-rules.py W/drafts/routing.md | cmp - C/live-check/apparatus/run-3/rules.md` on `f1ea3e0e`. Optionally, the for-owner note mentions reading (ii) beside reading (i).

**Label:** non-blocking, if the rerun exits 0. If it does not, D9 item 11's pre-approved restore applies, and that is for Stage 2. If the item stays as is, the owner accepts:
- byte identity resting on the recorded runs at `995b96c9`, not on this review;
- an always-on "carries it out" that the pasted preamble narrows to "verify".

---

## Feedback Item 5: Evidence (§12 records; workspace-checks limitation)

**Source:** the human's check 5.
**Target:** `9e058577`, `C/evidence.md` §12 and `C/evidence/cr2/`.

**Claim to assess:** §12 is true to the commits from `9ac9ee59` to `9e058577`. The one extra "not in ledger" line in frame and review is honestly a merge effect, and the row's restatement is acceptable.

**Affected surface:** `C/evidence.md` §12.1–12.6; `C/evidence/cr2/check-mapping/*`; design.md's Evidence and Acceptance Plan row "Workspace checks".

**The commit chain matches.** The worktree reflog (`.git/worktrees/design-routing-follow-ups-and-focus/logs/HEAD`) shows:

| Commit | Role |
|---|---|
| `9ac9ee59` | execution authority |
| `6535041a` | records before R2 (B for 12.2) |
| `16fb2afd` | R2 redraft |
| `a3928e52` | records before S2r (B for 12.3) |
| `76b3d1e2` | S2r audit |
| `874d2c5f` | records before R2f (B for 12.4) |
| `995b96c9` | R2f fixes |
| `fd286662` | records after R2f; the practice archive's source in 12.5 |
| `ae8f2ede` | delivery checkpoint; the pre-integration check's ref in 12.6 |
| `9e058577` | pre-integration result |
| `f1ea3e0e` | round 3 preflight |

- There is exactly one commit per sitting.
- The merge `ddc0fc68` follows `3f607917`. Plan Review was stable at `62961db0`.

**The scope count is stale for the checkpoint.** 12.5 reports "72 paths" for `git diff --name-only e0bc7ef2 HEAD`, run on `995b96c9`. The delivery diff at the checkpoint has **76** paths. The 4 extra are the `C/evidence/cr2/` files committed at `fd286662`, all inside `C/**`. The count is true to the commit it was taken on.

**The workspace-checks attribution is honest.**
- `cr2/check-mapping/frame.normal.HEAD.txt` and `review.normal.HEAD.txt` differ from `base/` by exactly one line, the same in both: `not in ledger: openspec/specs/governed-review/spec.md#Requirement: A running local review is polled until it ends`.
- Frame goes from 16 to 17 problems; review from 0 to 1.
- The requirement is present on this tree (`governed-review/spec.md:2440`) and came from `main` (archive `2026-11-16-poll-long-running-isolated-reviews`).
- The envelope forbids ledger edits (design, Effect envelope; RF3).
- R2 reported the line before any R2 edit (`progress.md:319`).

**The restatement is acceptable as a stated limitation, with three caveats:**
- **(a) The design row is unchanged.** It still reads "output unchanged against the base counts recorded in task 1". §12.5 reports the row "met for this change's work", plus a limitation. The literal claim is not met.
- **(b) The pre-merge runs are not in the repository.** The proof that `3f607917` matches the base and that `ddc0fc68` shows the extra line rests on exported-tree runs. Only the two HEAD normal outputs are kept; the strict, pre-merge and post-merge outputs are not.
- **(c) Two different commits are named as the source.** 12.5 names `c6d209f5` ("added `review-poll`"). R2 and S2r name `main`'s `77e3815e`. Both may be true, but I could not check either.
- **No owner for the missing requirement.** No follow-up for the ledger owners is recorded: the text only says "mapping it belongs to the ledger owners". This is the very case replay (a2) models.

**Confidence:** high on the commit chain and the one-line diff. Medium on the attribution (caveats b and c).

**Suggested remedy:**
- Stage 2 puts the limitation to the owner at acceptance, in the row's own words.
- Optionally, record an owner-decided follow-up for the conversion ledgers to map the new requirement.
- Optionally, note in §12.5 that the checkpoint diff has 76 paths, all in the envelope.

**Label:** non-blocking. If it stays, the owner accepts:
- a "Workspace checks" row that is literally unmet for frame and review, attributed to their own approved merge;
- that the extra line's attribution rests partly on unpreserved runs;
- the new `governed-review` requirement staying unmapped in any conversion ledger, with no recorded carrier.

---

## Feedback Item 6: Owner-facing (`for-owner.md`)

**Source:** the human's check 6.
**Target:** `9e058577`, `W/conversion/routing/for-owner.md`.

**Claim to assess:** the sheet is current for Human Acceptance: Q1–Q11 with their statuses, and Q11 stated with the correct evidence.

**Affected surface:** "What you are asked", Q1–Q11, "Follow-ups by reference (CR-R2)", "Fixes after the audit (R2f)", "Owner answers".

**Evidence:**
- **The count is correct.** "Eight decisions (Q1 to Q5 and Q9 to Q11) and one confirmation (Q6)" makes 9 open items. That matches STATUS's "Q1 to Q6 and Q9 to Q11" (`STATUS.md:84, 631`).
- **Each status is correct:**
  - Q1, Q2, Q4, Q6, Q9 and Q10 are drafted as recommended.
  - Q3 and Q5 are marked "Changed by CR-R2", each saying what changed.
  - Q7 is "Answered (CR-R2 decision 2)"; Q8 is "Settled (CR-R2)".
  - Q11 is new and links H-A6b-7 and O11, which exist in the mapping (lines 261 and 343).
- **Q11's evidence matches D9 item 10.** "6 of 6 missed label re-reads were DIRECT runs on the full rule set, and three of those had the reminder. The switch and unlabelled runs re-read the label." This agrees with the 3r2 section of the same sheet (0/3 without the reminder, 0/3 with it) and H-A4b-4. "Decision M4 removed footers" agrees with the ledgers' `superseded:M4` footer rows (for example `conversion/complete/ledger.md` R141b, `conversion/execute/ledger.md` R103c).
- The R2f subsection is information only and accurate. "Owner answers" is empty, as expected before acceptance.
- **One gap.** "Limits you should know" does not mention the behaviour in Review Finding 1, or reading (ii) of Feedback Item 4.

**Confidence:** high.

**Suggested remedy:** if Review Finding 1 is left for A4b, one line under "Limits you should know" would let the owner accept it knowingly.

**Label:** non-blocking. If it stays, the owner answers Q1–Q11 from a sheet that is current, except for the undisclosed limit in Review Finding 1.

---

## Feedback Item 7: Scope

**Source:** the human's check 7.
**Target:** the delivery diff `e0bc7ef2..f1ea3e0e`.

**Claim to assess:** paths changed since `e0bc7ef2` stay inside the design's Effect envelope, and the ledgers are untouched.

**Affected surface:** every changed path.

**Evidence.** The diff stat lists 76 paths:

| Area | Paths | Inside the envelope? |
|---|---|---|
| K | 1: `openspec-kit2/docs/roadmap-as-idea.md` | yes ("one cite in `K/docs/roadmap-as-idea.md`") |
| C | 65 | yes (`C/**`) |
| W | 10: `STATUS.md`; `conversion/routing/{README,audit,drift,for-owner,held-rows,progress}.md`; `drafts/{complete,routing.mapping,routing}.md` | yes |

- **The K edit.** The same cite is rewritten twice, at lines 5 and 126, to `../../roadmaps/action-framework-conversion/workspace/docs/planning-lead.md`. That target exists.
  - This diff is against the merge base, so the edit is this branch's own work, not a merge effect.
  - The edit is two lines for "one cite": the same destination appears twice. This is immaterial.
- **No ledger or drift-register path** appears among the changed paths. The orchestrator's `git diff --quiet` from `2a15af7a` and from `e0bc7ef2` is recorded exiting 0 (12.4, 12.5).
- **`drafts/complete.md`** has 3 lines changed against the base, all in `record-completion` and the closing message (D5.5 plus D9).

**Confidence:** high, from the diff file list. I did not run `git diff --quiet` myself.

**Suggested remedy:** none.

**Label:** non-blocking. Nothing to accept beyond the envelope as approved.

---

## Review Finding 1: The idea created for follow-up lines lists those same lines as orphaned cleanup at its own approval stop

**Source:** an additional defect found by this review. It is not human input.
**Target:** `9e058577`, final drafts.

**Claim.** Under the final text, the "create idea X for these?" path has the `idea.intent` that creates the idea list the lines it is being created for as orphaned lines, recommending "adopt" or "drop", at its own `approve-and-pursue-now` stop. This happens in the same session, every time, not only in the cross-session gap that S2r noted for replay (b).

**Affected surface:**
- `W/drafts/routing.md`: fact `follow-ups-for` › "Orphaned lines" ("a new idea that was never created (a line recorded `created` that no idea's intent links)");
- `idea.intent` step 4 (lists "the orphaned lines the start of the action identified") and step 5 (`write-intent` links the lines, *after* step 4);
- `routing.follow-up-outcomes` › "New idea", "Orphaned lines", "A cleanup answer";
- `open-items` › "Orphaned lines".

**Evidence:**
1. The closing stop records `created` in the completion or disposition entry, and the sender closes.
2. "Right after the close and in the same session", `idea.intent` starts. Its command observes the fact. The fact reads committed intent entries (fact › "Inputs"). No intent links the line yet, so the line is returned as orphaned.
3. Step 4 (`approve-and-pursue-now`) is one of the four listing stops. It must list the line "with a recommendation to adopt it or to drop it".
4. Each answer then goes wrong:
   - **Drop:** a line is dropped while an idea is being created for it.
   - **Adopt:** an `adopted` entry is written as well as the intent link. The fact then returns that entry as a line addressed to the new idea at its next action ("Later entries"), as a spurious open item.
   - **Leave:** the result is right only by accident.

**Confidence:** medium-high. This is the literal reading of the rules. A careful agent might recognize the lines as its own input, but nothing in the text says so.

**Suggested remedy.** Any one of these would do:
- **(a)** In fact › "Orphaned lines", exclude a `created` line from the orphan list for an `idea.intent` run that is creating the idea under that working name.
- **(b)** In `idea.intent` step 4, state that the lines an idea is being created for are shown as its input, not as cleanup, and are linked by `write-intent`.
- **(c)** If left for A4b, add it as a held item and one line in for-owner's "Limits you should know".

**Permission:** this finding grants nothing. Correcting it needs Stage 2's disposition and the owner's authority. Last-round rules (D8) govern whether any correction is made.

**Label:** non-blocking. The drafts are held for A4b and nothing here is adopted. If it stays, the owner accepts that on every "create idea X?" yes, the new idea's first stop presents its own source lines as orphaned cleanup with adopt or drop recommendations. That risks a duplicate `adopted` record or an unintended drop, and the owner is not told on the owner sheet.

---

## Documentation Plan and documentation surfaces, reviewed separately

**The Plan (design.md, Documentation Plan, CR-R2 bullet).**
- It says `routing.md`, `routing.mapping.md`, `complete.md`, `for-owner.md`, `progress.md`, `audit.md`, `held-rows.md` and `STATUS.md` are revised, with "no new document".
- It is internally consistent with D9's "Surfaces to rewrite".
- Its "Deferred to completion" bullet (the A6a roadmap text reconciliation) is still open, as planned (for-owner N2 and N12).

**The actual surfaces.**
- All of the Plan's documents were revised, except `held-rows.md`. R2 and R2f report it unchanged because no locator was affected. The orchestrator's locator check on `995b96c9` found 0 failures (`C/evidence/cr2/locator-check-995b96c9.txt`). That makes the conditional "locators that cite rewritten text" vacuous rather than missed.
- No new W document was created. The new files are C evidence apparatus, not documentation.
- `STATUS.md` "Next step" and "State after R2f" are current.
- `for-owner.md` is current, apart from Feedback Item 6's gap.
- `conversion/routing/README.md` was not in the CR-R2 plan, and contains no send wording.

Neither the Plan nor these surfaces proves the other. Both were checked against the final drafts.

---

## Limitations

- **No shell in this session.** I could not run:
  - `extract-rules.py … | cmp -` (byte identity was compared by eye only; see Feedback Item 4);
  - `git log`, `git show` or `git diff --name-only` per commit (the commit chain comes from the worktree reflog file; scope comes from the delivery diff's file list);
  - `node bin/check-mapping.mjs`, `openspec validate`, `git diff --quiet` on the ledgers, and the pre-integration or practice-archive tools.

  Where I relied on recorded results (`evidence.md` §12, `progress.md`), I say so.
- **Not verified:**
  - the per-sitting path lists (12.2–12.4);
  - the attribution commits `c6d209f5` and `77e3815e`;
  - the exported-tree reruns at `3f607917` and `ddc0fc68`.
- **Replays are on paper,** by reading the final text. Subjects S2r marked *(constructed)* (the line wordings and owner answers) stay constructed. No live run follows, by decision A, so behavioural claims about the follow-up text are unproven in use.
- **Not read in full:** `tasks.md` §8, `plan-review.md` beyond the O-a to O-e answers, `findings.md`, `sittings/r2f-fixes.md`, and the whole of `routing.mapping.md`. R2f's adherence to its task file is taken from `progress.md` and §12.4, not from reading the task file myself.
- **"Nothing changed beyond D9"** was judged on the final text against D9, not on an isolated R2f diff.
- No disposition, authorization, routing, mutation, record, staging or checkpoint was made. Human Acceptance is not inferred.