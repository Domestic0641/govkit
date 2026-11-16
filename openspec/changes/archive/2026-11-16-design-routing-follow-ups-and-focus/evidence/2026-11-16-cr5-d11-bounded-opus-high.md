# Bounded review of design D11 (df3e8e9c..88859b04): isolated Stage 1, Opus 5.5 high

- **Session:** `6982b39e-ace1-498c-85a1-c5bf146b73c8`, pair `claude-bridge/claude-opus-5-5`, high (observed as requested), provider `pi-reviewer`.
- **Dispatch:** `session-handoff.mjs start --kind change --coverage bounded --round 5 --owner-decision <findings.md round 4 section> --owner-request <owner "Ok approve">`, baseline `df3e8e9c`. The planner's Bash call hit its own 120 s tool limit while `start` was still waiting; the call was **not rerun**. The planner waited for the same process, which returned `completed`, `review-collected`, post-check `completed`.
- **Brief:** the owner's words verbatim, checks 1 to 7 (fidelity, consistency, replays (a), (b), (h), (i), round 4 findings, plain language, integrity, owner-facing).
- The text below is the reviewer's result, unedited.

---

# Change Review Stage 1: bounded review of `df3e8e9c..88859b04` (design D11), isolated, terminal

**Target:** change `design-routing-follow-ups-and-focus` at `88859b04c261c6fbe1fda4d570a5b2cfc2f6b023`, against baseline `df3e8e9cf4fdf3b8776c93d28db8d8f07365ea88`. C = `openspec/changes/design-routing-follow-ups-and-focus/`, W = `roadmaps/action-framework-conversion/workspace/`.

## Result

- **Blocking findings:** none.
- **Non-blocking findings:** seven (Review Findings 1 to 7).
- **Supplied input:** one item, the planner's request for this review. It is assessed below as Feedback Item 1.
- **Round 4 findings:** RF2 and RF3 are resolved. RF1 is resolved for its main path, but a narrow case remains (Review Finding 4). RF4 is resolved in `for-owner.md`, but the same overstatement remains in mapping O17 (Review Finding 7).
- **Replays:** (a), (b), (h) and (i) pass on paper. (h) passes with the friction described in Review Finding 3.

---

## Feedback Item 1: the planner's bounded review request

- **Source:** the human-supplied review request, quoting the owner's words of 2026-11-16 verbatim.
- **Target / checkpoint:** `df3e8e9c..88859b04`.
- **Permission:** read-only review, with terminal labelling. It grants no edits.

### 1. Fidelity to the owner

- **Q1, Q2, Q3, Q6, Q9, Q10, Q15.** These match the owner's words ("approve", "agree", "perfect yes", "fine", "sounds fine", "Follow number one").
- **Q11.** "follow recommendation" matches. D11 item 1 and H-A6b-7 restate the recommendation as `for-owner.md`:112-131 gives it: A6b decides, starting from the harness display, and adds an agent-written line only if A4b's live proof needs one.
- **Q4.** The owner said superseded "just means it was no longer relevant. Or absorbed retroactively." The planner read it back as "other work overtook the idea", and the owner approved that reading. D11 item 2 and the draft text (`routing.md`:384) match the approved reading. Requiring a target and a commit for superseded follows from the existing disposition template line ("target: none | <kind> <name> @ <commit>"). It is not a new demand.
- **Q5.** The design matches the approved reading: the closing message proposes, and it does not hold the close. The owner-facing sentence about when this happens is wrong (Review Finding 6).
- **Q12.** This matches the owner's direction: disposed before the idea becomes a change, nothing transferred to the change. The sequence exception was in the approved read-back. The draft's use of "the change's plan" is imprecise (Review Finding 1).
- **Q13 read from "Ok approve".** This is acceptable. The read-back explicitly recommended Q13 option 1 and the owner approved the read-back. It is recorded as an inference in `findings.md` and on the sheet (`for-owner.md`:499), with an invitation to correct it.
- **Q14, "adopt" read as "improvement".** This is acceptable. It was read back explicitly ("'adopt' read as 'improvement'") and approved. The owner's separate "adopter list" phrase is mapped correctly to Q15.
- **The planner's three drafting choices:**
  - **"Related targets" heading.** It goes beyond the approved seven-heading template, but it serves the owner's added alignment direction. It is reported to the owner. Within direction, with a usability gap (Review Finding 5).
  - **"Common purpose" saying "sequence".** This follows Q14 option 2 and is inside the owner's direction.
  - **The `review-objective` clause.** This applies "overlap is intentional and managed" directly and is inside the owner's direction. However, the sheet reports only one of the three choices to the owner (Review Finding 5).
- **Other planner elaborations not recorded as choices.** D11 item 8's three overlap options (take it in / keep separate / merge) are planner wording. "Merge, as 'Common purpose' says" is unclear for a proposed new idea, which is a follow-up with no idea to close (Review Finding 5).

### 2. Consistency with the unchanged rules

| Point | Result |
|---|---|
| Q12: `done` at `change.propose` | Consistent with "What to do with one" (`routing.md`:100), "An idea that becomes a change" (:456), "Taking one in" (:470), H-R6 `write-meaning` (mapping:207) and H-R7's sequence-realized list. **Inconsistent** with "Closing an idea" (:458) and close-with-a-trace "Other open items" (:401) (Review Finding 2). "Plan" is the wrong word at this action (Review Finding 1). |
| Sequence exception | Consistent with open-items "Before a close" (:106) and H-R7 "Last item of a sequence". A follow-up about the sequence itself (for example, add an item) has no home (Review Finding 1). |
| New-idea follow-up taken by a change | `done` at `change.propose` (:470; mapping:207). Consistent. |
| `change.complete` guard (H-R8) | Unchanged and consistent. Under Q12 fewer follow-ups reach it. |
| D10 item 5's definition of "new" (H-R17) | It stands. The "Settled" note is accurate for an idea's follow-ups. A narrow residual case remains (Review Finding 4). |
| Q5 proposals vs "Cleanup", orphan rules and "New-idea follow-ups" | The proposal comes before the raising target is closed, so the order is coherent. After the close, a proposal not taken up is by definition orphaned while still being a planning candidate (Review Finding 3). |
| superseded vs route elsewhere, withdraw and the trace table | The route elsewhere Information (H-R6, `idea.intent` :640) matches. Two gaps: the unchanged `idea.intent` step text still says "when another idea takes or replaces its content", which is narrower than "other work". For a superseded idea whose content "no longer matters", the trace rows can only read "dropped, owner approved". Both are workable. Low materiality; not raised as a finding. |
| RF2: `review.delivery` runs `done` vs H-R18 | Consistent. H-R18 leaves a delivery-only follow-up open "for `review.delivery`", and H-R19 and preamble "During execution" (:104) settle it there. |
| Information `follow-ups`, helper `add`, workers, H-R9, H-R16 | "Eight headings" is consistent across `routing.md`:24-35, :53, :559, :588-610, :653 and mapping H-R9 and H-R16. The held example H-L1 (mapping:329-337) still has the five-heading shape (Review Finding 7). |
| `drafts/complete.md` | One change, inside the closing-message clause of the Notes paragraph. It is consistent with "At the close". |

### 3. Replays on the new text

**(a) Passes.**
1. `add` as unconfirmed (preamble "You raised it").
2. "At a stop": `point` confirms it.
3. H-R8 guard.
4. Closing message (complete.md Notes; "At the close").
5. `idea.propose-sequence` runs `list --for`, verifies it and runs `done` (:100).

The alternative ending at `change.propose` runs `done` at `write-meaning` (H-R6). No follow-up is passed to the change, so execution does not stop falsely.

**(b) Passes. Step 5 is fixed.**
1. The owner raises the item. It is added as unconfirmed and asked in the same reply (preamble "A new idea"). On the yes, `point` makes it `open`.
2. It is a candidate: `list --new-idea` (:466).
3. `idea.intent` `write-intent` points it at the new idea (H-R1; :470).
4. `change.propose` `approve-meaning` lists it as an open follow-up for the idea. `write-meaning` runs `done`, naming the change (H-R6 mapping:207; :456).
5. At the first task boundary, `list --for <change>` returns nothing (H-R17), so there is no blocked route. No `review.delivery` `done` is needed.

Caveat: Review Finding 1 (the wording "plan", and no link from the change back to the follow-up).

**(h) Passes, with friction.**
1. The agent writes `new idea: X` as unconfirmed and asks in the same reply ("A new idea"). The owner's yes runs `point`, which makes it `open`.
2. At the change's acceptance stop, the raising change is not yet closed, so X is not orphaned (:460). The closing rule passes because nothing is unconfirmed (:452; H-R8).
3. After `integrate`, the closing message proposes "Create idea X?" with `idea.intent` (:472; complete.md:117).
4. The owner does not take it up. It stays `open`. From now on it is also **orphaned** (:460), so every later cleanup moment lists it with "drop or point" (:462-464).
5. `idea.intent` of idea Y:
   - `read-context` runs `list --new-idea` and compares (:118);
   - `review-objective` states the overlap and how it is managed (:120);
   - `approve-and-pursue-now` lists it with the overlap management (:121; :469).
6. The owner chooses "keep separate". The boundary is stated in Y's intent (`write-intent`). No helper verb runs, so the follow-up records nothing and the same question comes back at Y's next planning stop.
7. Later, "take it in":
   - at an `idea.intent` or `idea.propose-sequence` stop, `point` at Y (`write-intent` / `write-sequence`);
   - at `change.propose`, `done` (:470).

   No rule says that the earlier "keep separate" boundary in Y's intent must be revised first. `review-solution`'s check of "every done item in the intent" would catch the mismatch only indirectly. See Review Finding 3.

**(i) Passes.**
1. `change.propose` for item 1: `approve-meaning` lists F1 and F3 (H-R6).
2. F1 is taken, and `write-meaning` runs `done` for it.
3. F3 belongs to item 3. The stop names item 3, and F3 stays `open` for the idea (:456; :106).
4. The idea stays open, so no disposition is written.
5. At item 2's `change.propose`, F3 is listed and judged again.
6. At item 3, it is taken and `done`.
7. If the sequence is realized with F3 still open, H-R7's "Last item of a sequence" settles it.

The "names the item" decision is not recorded anywhere, so the judgment is repeated at each item. That costs effort but loses nothing.

### 4. Round 4 findings

- **RF1:** resolved for an idea's follow-ups by Q12. A narrow residual case remains (Review Finding 4).
- **RF2:** resolved (:104; H-R19). The suggested open-question entry was not added. That is immaterial, because the owner approved the route.
- **RF3:** resolved (`for-owner.md`:191).
- **RF4:** resolved in `for-owner.md` (Q15 and "Limits"). Mapping O17 (mapping:441) still says "The list, its name … are unchanged" (Review Finding 7).

### 5. Plain language

- The new Statement text is plain, and no design or review notes leaked into Statements. D11 citations appear only in Kit source and Notes fields, and in the mapping.
- Small defects:
  - H-R19's "the route `review.delivery` already leaves by commits the file" is garbled.
  - "the owner dropped it for its own reasons" (:384) is ambiguous: whose reasons?
- The template is easy to fill for an existing target. For a new idea it is fillable, but two headings are hard for some writers (Review Finding 5).

### 6. Integrity

- I could not run the commands (see Limitations). By inspection:
  - **Always-on set.** No diff hunk in `routing.md` falls inside the nine elements that `extract-rules.py` takes (`routing.owner-messages`, `routing.feedback`, `routing.working-mode`, `routing.target`, `routing.entry-action`, `routing.primary-idea-first`, `routing.focus`, `session-label`, `routing.focus-reminder`). The hunks are in the preamble `follow-ups` and `open-items`, `idea.intent`, `routing.close-with-a-trace`, `routing.follow-up-outcomes`, information `follow-ups` and helper `follow-up`.
  - **Locator output.** `evidence/cr4/locator-check-eb10e4d5.txt` reports 433 rows, 0 empty cells, 395 item locators, 383 leads and 0 failures, matching §14.
  - **Paths.** Every changed path is in D11 "Surfaces", the C records and evidence. No ledger or drift register file is in the diff stat.
  - **`complete.md`.** Only the closing-message clause of the Notes paragraph changed.
- **§14.** Its statements match what the diff shows. I could not check the split between the two commits (see Limitations).

### 7. Owner-facing

- The "Owner answers" section (`for-owner.md`:488-507) is accurate and plain on the whole, and every question has a status.
- The sheet does not yet describe one design. Several passages still state the replaced D10 rule without a D11 marker, the Q5 answer misstates the timing, and only one of the three drafting choices is reported (Review Findings 5, 6 and 7).

---

## Review Finding 1: Q12's `done` is tied to "the change's plan", which does not exist at `change.propose`, and the change records no link to what it took (non-blocking)

- **Source:** additional defect, found in replay (b) and the Q12 consistency check.
- **Target / checkpoint:** `88859b04`. The affected surfaces are:
  - `W/drafts/routing.md`:100 ("at `change.propose`, when the change's plan takes it"), :456 and :470;
  - mapping H-R6 `approve-meaning` and `write-meaning` (mapping:207);
  - D11 item 4;
  - `for-owner.md`:40 and :392.
- **Claim:**
  - `change.propose` writes only the proposal and the design (the meaning). The plan is `change.write`'s ("Write the plan"; `openspec-kit2/framework.md`:395-460). So "the change's plan takes it" names an artifact that does not exist when `write-meaning` runs `done`. An agent may either defer `done`, but after `change.propose` the follow-up belongs to an idea that has closed or moved on, or mark it done on a loose reading.
  - Nothing requires the proposal or design to name the follow-up ids it took. Q13 forbids copying them. So the link is one-way: the follow-up's `note` points to the change, but the change does not point to the follow-up. `review-meaning`, Plan Review and `review.delivery` cannot check that a follow-up marked `done` at proposal was actually carried into the plan and delivered. Before D11, the open-follow-up guard at `change.complete` gave that assurance.
  - Separately, a follow-up that asks to change the sequence itself (for example, "add an item") is neither "taken by this change" nor "for a later item". At `change.propose` it can only be pointed elsewhere or dropped.
- **Evidence:**
  - framework `change.propose` `write-meaning`: "write the proposal and the design whole"; `change.write` is "Write the plan";
  - mapping:207;
  - `routing.md`:98-100 and :456.
- **Confidence:** high on the wording; medium on the practical effect.
- **Suggested remedy:**
  - Say "the change's meaning (proposal and design) takes it".
  - Have `write-meaning` name each follow-up id taken in the design, for example in its decisions or as an evidence link, so that the reviews can trace it.
  - Let the sequence exception also cover "a follow-up for the sequence itself, kept for `idea.propose-sequence`".
- **Permission:** none supplied. This preserves the owner's Q12 decision. It is a wording and traceability correction inside it.
- **Terminal label:** non-blocking.
  - **What the owner would accept if it stayed:** a follow-up is marked `done` when the meaning is written, without a recorded link from the change back to it. Its delivery is checked only to the extent that the reviewers happen to see the follow-up's `note`. A sequence-level follow-up must be pointed elsewhere or dropped at item proposal.

## Review Finding 2: "Closing an idea" and the trace rule still allow an idea's follow-up to be pointed at the change it became (non-blocking)

- **Source:** additional defect, found in the consistency check.
- **Target / checkpoint:** `88859b04`, `W/drafts/routing.md`:458 and :401. Neither was changed by the diff.
- **Claim:** "Closing an idea" lets the agent "`point`, to the idea or change that took the content", and ends "An idea that closes because it became a change … settles them the same way." Close-with-a-trace "Other open items" (:401) uses the same words. For the "became" case, this permits exactly the passing-on that Q12 forbids ("None is passed on to the change", :456). It also brings back the AR3-1 false stop for any follow-up handled that way.
- **Evidence:** compare `routing.md`:456 with :458 and :401.
- **Confidence:** high that the conflict exists. The impact is low, because the more specific paragraph (:456) is right next to it.
- **Suggested remedy:** in :458, replace the last sentence with "An idea that becomes a change settles them as 'An idea that becomes a change' says; one whose sequence is realized settles them the same way."
- **Permission:** none. This is a consistency correction inside D11 item 4.
- **Terminal label:** non-blocking.
  - **What the owner would accept if it stayed:** two adjacent paragraphs of one pasted rule disagree, and A4b reconciles them at adoption.

## Review Finding 3: a proposed new idea not taken up at a close is "orphaned", yet still a planning candidate, and "keep separate" leaves no record (non-blocking)

- **Source:** additional defect, found in replay (h) and the Q5 consistency check.
- **Target / checkpoint:** `88859b04`:
  - `W/drafts/routing.md`:460 (orphan definition), :462-464 (Cleanup);
  - :472 ("stays `open` and is reviewed again whenever planning next runs");
  - :469 ("keep it separate");
  - D11 items 3 and 8 against D10 item 6.
- **Claim:**
  - By the unchanged definition, a new-idea follow-up "that still does not exist after the target that raised the follow-up has closed" is orphaned, "whose destination will never be worked on". D11 item 3 now keeps it as a live planning candidate. As a result, every cleanup moment re-lists it with only "drop it, or point it" as recommendations, until the owner acts.
  - The "keep separate" decision at a planning stop writes nothing to the follow-up. The same overlap question returns at every later planning stop.
  - Reversing "keep separate" to "take it in" has no rule requiring the earlier stated boundary to be revised.
  - Taken together, this is repeated owner attention, which works against the owner's concern that proposals not be lost or turned into noise.
- **Evidence:** `routing.md`:460, :464, :469 and :472; design D10 item 6; D11 item 3.
- **Confidence:** high on the text; medium on how much the owner would be bothered.
- **Suggested remedy:**
  - Exclude open new-idea follow-ups from "orphaned", or add "keep as a proposed new idea" as a cleanup answer.
  - Let "keep separate" add one `note` line through the helper, so that the question is not asked again unless something changes.
- **Permission:** none. Changing the orphan definition touches D10 item 6, so the owner decides.
- **Terminal label:** non-blocking.
  - **What the owner would accept if it stayed:** each proposed new idea not taken up is listed at every cleanup until it is dropped or pointed, and its overlap is asked about again at each planning stop.

## Review Finding 4: a narrow AR3-1 case remains for follow-ups for the change that the plan takes after `change.propose` (non-blocking)

- **Source:** additional defect: round 4 RF1 re-checked on the new text.
- **Target / checkpoint:** `88859b04`:
  - `W/drafts/routing.md`:100;
  - mapping H-R17 "Settled" note and H-R18 `verify-each-finding`;
  - D11 item 4 ("settles audit AR3-1").
- **Claim:**
  - "What to do with one" allows a plan-taking `done` only "at `change.propose`". Otherwise `done` needs "this action has carried it out".
  - Take a follow-up *for the change* raised by another target between proposal and execution, and taken into the plan by `change.write` in its ordinary run rather than in a correction routed by `review.dispose`. It stays `open`.
  - If no `review.dispose` named it, it is "new" at the first task boundary (H-R17), and execution stops falsely on scope the plan already holds.
  - H-R18 does let a correcting action run `done` when the plan takes a follow-up, so the two rules treat the same situation differently.
- **Evidence:** `routing.md`:98-100; mapping H-R17 (the "Settled" line); H-R18 `verify-each-finding`.
- **Confidence:** medium. The path is uncommon.
- **Suggested remedy:** extend :100 to "or, at `change.propose` or `change.write`, when the change's meaning or plan takes it". Narrow D11 item 4's claim to "settles AR3-1 for an idea's follow-ups".
- **Permission:** none. This stays within D10 item 5's definition of "new".
- **Terminal label:** non-blocking.
  - **What the owner would accept if it stayed:** an occasional extra stop and `review.dispose` run for a follow-up for the change that arrives during planning.

## Review Finding 5: the template is hard to fill for workers, and two of the planner's choices are not reported to the owner (non-blocking)

- **Source:** additional defect: template usability and owner-facing completeness.
- **Target / checkpoint:** `88859b04`:
  - `W/drafts/routing.md`:24-35, :53, :559, :588-610 and :469;
  - `for-owner.md`:503;
  - `C/findings.md` "Planner's drafting choices".
- **Claim:**
  1. **Workers.** Workers "never read follow-ups" (:53), yet they must fill all eight headings. "Related targets" asks for the "proposed new ideas that it touches", and "Why it matters" for a new idea asks "why no existing idea or change covers it". A worker cannot know either. The template does not tell a worker to write "not checked" there, and does not tell the receiving action to complete them.
  2. **Reporting to the owner.** `findings.md` lists three drafting choices "reported to the owner", but the sheet reports only "Related targets" as a choice (`for-owner.md`:503). The `review-objective` clause is not mentioned to the owner. The "sequence" wording is mentioned only as a fact under Q14.
  3. **The "merge" option.** D11 item 8's three-way menu is planner wording. Its "merge, as 'Common purpose' says" is unclear for a proposed new idea, which has no idea to close. At `change.propose`, "Common purpose" itself says a merge "takes in ideas only".
- **Evidence:** `routing.md`:53, :74-76, :469 and :596-604; `findings.md` (round 4 section); `for-owner.md`:503.
- **Confidence:** high.
- **Suggested remedy:**
  - Add to the template: a worker writes "not checked" under "Related targets", and the action that adds the follow-up completes it.
  - List all three choices, and the overlap menu, on the sheet.
  - Define "merge" for a proposed new idea, or drop it in favour of "take it in".
- **Permission:** none.
- **Terminal label:** non-blocking.
  - **What the owner would accept if it stayed:** worker-sourced follow-ups whose related-targets heading is empty or guessed, and two of the planner's choices not shown to the owner.

## Review Finding 6: the owner-facing Q5 answer misstates when the proposal is made (non-blocking)

- **Source:** additional defect, owner-facing fidelity.
- **Target / checkpoint:** `88859b04`, `for-owner.md`:228 ("Before a change or an idea completes, its closing message proposes …").
- **Claim:**
  - The owner said "before completion when it's mapping out … the next recommended steps".
  - The approved read-back said "closing message", and the drafts place it after `integrate` returns (complete.md:117; `routing.md`:472), which is after completion.
  - The sheet sentence joins the owner's timing to the design's mechanism, which hides a real difference in timing. The design is what the owner approved, but the sheet does not describe it accurately.
- **Evidence:** complete.md:117 ("After `integrate` returns, the report …"); `for-owner.md`:228 and :494.
- **Confidence:** high.
- **Suggested remedy:** "When a change or an idea has closed, its closing message proposes …", and keep the note that it does not hold the close.
- **Permission:** none. This preserves the owner's approved reading.
- **Terminal label:** non-blocking.
  - **What the owner would accept if it stayed:** a sheet sentence that places the proposal before completion, while the design places it after.

## Review Finding 7: stale and overstated passages remain beside the D11 text (non-blocking)

- **Source:** additional defect, found in the consistency and owner-facing checks.
- **Target / checkpoint:** `88859b04`.
- **Claim:** these passages still state the replaced rule or old facts, with no D11 marker:
  - `for-owner.md`:273 (Q8: "Under D10 nothing asks 'create idea X?' at a close");
  - `for-owner.md`:136 (N11: "nothing asks 'create idea X?' for it");
  - `for-owner.md`:242 (N5: "Eighteen held items (H-R1 to H-R18)"; H-R19 now exists);
  - `for-owner.md`:106 ("the roadmap idea's action");
  - mapping:426 (O8: "Under D10 nothing asks 'create idea X?' at a close");
  - mapping:346 (C3-4: D10 "removes … the question 'create idea X?'");
  - mapping:337 (H-L1: "asks no 'create idea X?' for it (design D10 item 7)"; the example is also still in the five-heading shape);
  - mapping:441 (O17: "The list, its name … are unchanged", the same overstatement RF4 fixed on the sheet);
  - H-R19 (mapping:262): the garbled sentence "already leaves by commits the file".
- **Evidence:** the cited lines.
- **Confidence:** high.
- **Suggested remedy:** mark each passage "Changed by D11" or update it in one owner-facing pass. Fix the H-R19 sentence.
- **Permission:** none.
- **Terminal label:** non-blocking.
  - **What the owner would accept if it stayed:** a sheet and mapping where a few historical passages contradict D11 Q5 and the held-item count, with D11 and the "Owner answers" section as the authoritative statement.

---

## Governance note

- The second narrow waiver of D8 is recorded as "waived", not "passed" (design D8, D11; `findings.md`; evidence §14). It rests on the owner's "Ok approve" to the planner's proposed route of one commit plus this review.
- Tasks 10.3 and 10.4 are correctly left open.
- No finding shows that the D11 corrections together changed approved architecture, permissions or responsibilities beyond the owner's answers. D11 item 8 does add review work at three planning stops, and the "Related targets" heading adds work when a follow-up is written. Both follow from the owner's directions.

## Limitations

- **Commands not run.** I had no shell, so I could not run:
  - `extract-rules.py … | cmp - rules.md`;
  - `locator-check.py`;
  - `check-mapping.mjs`;
  - `openspec validate --strict`;
  - `git diff --check`;
  - the practice archive.

  Byte identity is judged by inspecting which elements the hunks touch. The locator result is taken from the recorded output file.
- **Commit split not checked.** I could not inspect the two commits separately, so I could not check §14's path list for `eb10e4d5`. I also could not check whether task 10.2 was ticked in `eb10e4d5`, before its checks were recorded in §14.
- **No full git comparison.** I could not compare against `2a15af7a` for the ledgers, the drift register or the D5.5 hunk count. I relied on this diff's file list and on §14.
- **Unchanged files not read in full.** I did not read `drafts/review.md` (`review.delivery`'s current card), `drafts/execute.md` or the full `framework.md` `change.write` card. The judgments on H-R19 and Review Finding 4 rest on the mapping text and the `routing.md` preamble.
- **The owner's words.** These are taken from the request as supplied. I did not compare them with any separate record of the owner sitting.
- **Paper replays only.** The replays are on paper and, apart from the subjects named in `s3a-audit.md`, they use hypothetical subjects.
