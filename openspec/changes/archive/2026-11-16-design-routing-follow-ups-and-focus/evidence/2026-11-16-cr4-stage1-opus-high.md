# Change Review Stage 1, round 4 (terminal): `design-routing-follow-ups-and-focus`

- **Reviewed:** `change/design-routing-follow-ups-and-focus@71c4665a`
- **Baseline:** `e0bc7ef2`
- **Checkpoint:** `f079f52d`, with records `d9484aa1` and the round 4 preflight on top
- **Review type:** read-only and advisory

This review dispositions, routes, writes and stages nothing.

## Result

- **Blocking findings:** none.
- **Non-blocking findings:** four (Review Findings 1 to 4).
- **Feedback Items:** none were supplied with this request. AR3-1 is an audit item, so it is assessed as Review Finding 1.

## Answers to checks 1–8

### 1. Meaning

**D10 items 1–11 and the clause table are carried.**

- **Item 1:**
  - Information `follow-ups` has the §8a header, the properties `for`, `status` and `note`, and the five body headings.
  - It is placed in H-R16.
  - The fact `follow-ups.open` replaces `follow-ups-for` (H-R15).
- **Item 2:** command `follow-up` has the five verbs, the commit-by-route rule and the three A1d holds (H-A1d-1).
- **Item 3:** preamble `follow-ups` covers "The owner raised it", "You raised it", "Asking", "A new idea", "Start now", "No owner present", the standing instruction and "Before a close".
- **Item 4:**
  - `open-items` covers "What to do with one".
  - `routing.follow-up-outcomes` covers "Follow-ups for a closing change", "An idea that becomes a change" and "Closing an idea".
  - The preamble has the three reconciling sentences.
- **Item 5:** preamble "During execution" and H-R17 (word for word).
- **Item 6:** "Orphaned follow-ups", "Cleanup" and "A cleanup answer".
- **Item 7:** "New-idea follow-ups".
- **Item 8:** preamble "Another repository" and H-A6b-8.
- **Item 9:** the wording rules. The Intent of `routing.working-mode` names all four modes, and the Intent of `routing.entry-action` explains "latest".
- **Item 10:** H-A4b-5 and H-A4b-6.
- **Item 11:** the items D9 keeps.
- **Clause table:** every row is traceable to that text.

**No D9 items 1–6 residue remains.**

- There is no follow-up ledger entry.
- `outcome` survives only as the idea-ledger disposition `outcome` (withdrawn, became, …), which is a different thing.
- `follow-ups-for` appears only in Kit-source and withdrawal notes.
- No hops are followed ("Orphaned follow-ups": a follow-up "does not move to that target by itself").
- "Line" is used only for review lines, the one-line summary, a line of `note` and the reminder line. The one exception is "when the line reaches it" in the always-on `routing.primary-idea-first`, which is held correctly in H-A4b-5 (a).

**Changes beyond D10.** All are disclosed, and none changes the design:

- **R3f's PL rewrites.** Two of them go beyond rewording:
  - A6 states drafting choice 5 (the first task boundary) in the preamble;
  - C8 adds a placement instruction for A4b.
- **A37's new Adapter opening.** "Cutover is a straight replacement" rests on the owner's 2026-11-16 comment and the runtime roadmap.
- **The AR3-2 to AR3-4 fixes.** They stay inside D10's wording.

### 2. Replays on the final (R3f) text

**(a) Passes.** A1c raises a follow-up for `idea action-framework`:

1. `add` as unconfirmed (preamble "You raised it").
2. One question at the stop ("At a stop"). On the yes, `point` with the same destination confirms it and writes `authority` (command `follow-up` › `point`, AR3-2).
3. `ready-to-archive` passes the closing rule (H-R8).
4. The closing message lists the follow-up (complete.md Notes; "At the close").
5. `idea.propose-sequence` starts with `list --for` (`follow-ups.open`; `open-items`), verifies it and runs `done` ("What to do with one").

If the alternative ending is taken (`change.propose`), it meets AR3-1 and Review Finding 2.

**(b) Steps 1–4 pass; step 5 has two problems.**

- **Steps 1–4:**
  1. The owner raises a new idea. It is added as unconfirmed and asked in the same reply (preamble "A new idea"). On the yes, `point` makes it open and writes `authority`.
  2. It is shown as a candidate (`list --new-idea`; "New-idea follow-ups").
  3. Creating the idea points the follow-up at it.
  4. `change.propose` points it at the change (H-R6; "An idea that becomes a change").
- **Step 5, first problem:** a false blocked route at the first task boundary. H-R17 sets the trigger and preamble "During execution" (A6) now states it. This is AR3-1 and is still present.
- **Step 5, second problem:** no draft rule then settles the follow-up as `done` (Review Finding 2). S3a's "review.delivery … runs `done`" has no supporting text.

**(c) Passes.**

1. Primary first. The always-on "later or now?" is reconciled inside the action by preamble "The other sides of a merge" (A4).
2. The content moves first ("Primary first, then close").
3. The closing idea's `idea.intent` takes route elsewhere with the trace table ("The trace table", A25). An empty cell holds the close ("Empty cells").
4. Its open follow-ups are settled by `done`, `point` or `drop` and recorded in the disposition's "Other open items" ("Closing an idea", A30). The template no longer parses as a rule (AR3-4).
5. No hops ("Orphaned follow-ups", A31).

**(d) Passes.**

1. A confirmed follow-up is pointed at a withdrawn idea ("At a stop" does not check the destination; this is an accepted design limit).
2. It is not listed at any action start ("Cleanup", A11).
3. It is listed at the next acceptance stop (H-R7, third list).
4. It is dropped on the file ("A cleanup answer"), and the archived route commits it (H-R8).

**(e) Passes.**

1. It is added as unconfirmed and confirmed at the poll change's stop.
2. It is new at the boundary, so the blocked route is taken (H-R17).
3. `review.dispose` reads it (H-R18 `read-open-items`). It is a plan change, so the correcting action runs `done`, and `of` names the id (H-R18 write rule).
4. It does not trigger again on resume (H-R17 Notes).
5. The guard allows three answers. "Not accepted" now leaves by the **not accepted** route, naming the ids (H-R7, AR3-3). See Review Finding 3 for a consequence the owner is not told.

**(f) Passes.**

1. It is never a file here (preamble "Another repository", A8).
2. The agent asks at once.
3. Sensitive detail is removed.
4. The agent uses a qualified checkout with Improvement Capture until the kit runs the actions. Otherwise it gives a manual handoff. This is consistent with the always-on "The repository" in `routing.target`.

**(g) Passes.**

1. The worker returns the item ("Workers").
2. It is added as unconfirmed ("No owner present").
3. It is listed at the next owner stop, at the latest at acceptance (H-R7 first list; "The closing rule"; H-R8).
4. "No" leads to `drop` with the owner's words ("At a stop", A28). The file is kept (Write rules, A34).
5. The closing message lists it among the dropped (complete.md Notes, B2).

### 3. Plain-language rewrites

I read every before/after pair in A1–A42, B1–B2, C1–C8, E1–E10 and part D. None changes the meaning.

- **B1, "Look again now".** This is not a change of meaning. Since R1, H-R8 has given `record-completion` a Blocked-if for "a follow-up … which appeared after `ready-to-archive`". The old sentence ("is found when this step is reached") already assumed that look. R3f's text states it.
- **A33 and A36 tighten the wording:**
  - A33: "those that no target's action reads";
  - A36: "the target that carried the item out".

  They are consistent with D10 items 1 and 2. A36 makes Review Finding 2 easier to see, but it did not cause it.

**What remains outside the always-on set.** Leaked notes appear only in Kit-source fields and in for-owner history marked "Replaced by D10". That is acceptable.

**H-A4b-6 completeness.**

- **Coverage:** H-A4b-6 is complete against PL's part D. D1–D20 and D22–D26 are 25 entries, and D21 is in H-A4b-5 (a).
- **Borderline omissions:** I read every always-on Statement, the label Definition and the reminder Status. Two passages might be added at A4b, and neither is material:
  - `session-label` "The command checks only the shape of the label; it interprets no intent and grants nothing" (another "says what it is not" note);
  - `routing.entry-action` › "Separate requests".

### 4. AR3-1 / Q12

**The defect is real.** See Review Finding 1. Q12's statement and options are correct and complete enough to decide, with one precision to fix.

- **Option 2 fits better.** D10 item 5 as written is option 1. The owner's execution comment (packet Part A: "it shouldn't read a new follow-up item … interrupt execution") is about items that come up during execution, so option 2 fits that meaning better.
- **Option 2 is a departure from D10.** It changes D10 item 5's definition of "new", so it needs the owner's yes. Q12 asks for it.

### 5. Always-on set

- **The byte check was not run here** (see Limitations).
- **Spot check:** six distinctive passages of the final `routing.md` are identical to `run-3/rules.md`:
  - the target-kinds sentence;
  - "Latest admitted action";
  - "The other sides";
  - the label-step bullet;
  - "Where it is kept";
  - the reminder Status.
- **H-A4b-5 (a)–(d):** correct, with proposed text for every passage D10 item 10 names.
- **The three reconciling sentences** are present and match the mapping table. Inside actions, each one settles its conflict:
  - "later or now?";
  - feedback about another target (it is noted, not a switch);
  - "During execution" (`review.dispose` judges what a follow-up touches, not the orchestrator).

  "When the line reaches it" and "carries it out" are settled by `open-items`, as the mapping says. Outside actions, the gap remains, and `for-owner` states it.

### 6. Evidence

**The §13 records match everything I could see.**

- The delivery diff has 100 paths. §13.6's figure of 86 plus the 14 `evidence/cr3/check-mapping/*` outputs committed after that check gives 100. This is my inference.

**The merge-attributed difference is stated honestly.**

- §12.5 attributes the extra line using three exported trees (`3f607917`, `ddc0fc68` and HEAD).
- §13.6 calls the row "met for this change's work".
- C3-3 keeps the item offered at acceptance.

### 7. `for-owner.md`

- **It describes one design.** Earlier sections are marked "Replaced by D10".
- **Every question has its status:**
  - Q1, Q2, Q4, Q6, Q9 and Q10 are drafted as recommended;
  - Q3 and Q5 are restated;
  - Q7 and Q8 are replaced;
  - Q11 is open (A6b);
  - Q12 to Q15 are open.
- **The session-label answer** is present and matches "Who writes it" in `session-label`.
- **Q13 and Q14** are stated correctly.
- **Q15** is correct, except for one claim (Review Finding 4).

### 8. Scope

- All 100 delivery-diff paths are inside the envelope:
  - `C/**`;
  - `W/conversion/routing/**`;
  - `W/drafts/{routing,routing.mapping,complete}.md`;
  - `W/STATUS.md`;
  - one cite in `K/docs/roadmap-as-idea.md`.
- No ledger path and no drift-register path appears.
- `complete.md` changes only in its two D5.5 hunks.

## Review Finding 1: AR3-1 is real, and Q12 needs one precision (non-blocking)

- **Source:** S3a's AR3-1, re-verified by this review on the final text.
- **Target / checkpoint:** `71c4665a`, H-R17 in `W/drafts/routing.mapping.md`, and `for-owner.md` Q12.
- **Claim:** A follow-up that the change's own `change.propose` pointed at the change (H-R6 `write-meaning`) is new at the first task boundary. That produces a false blocked route on scope the owner approved.
  - **Precision:** this happens only when no `review.dispose` ran on the change between proposal and execution. H-R18 makes every `review.dispose` run read all open follow-ups for the target and name the ones it disposes. Q12 says "unless a plan-review correction happened to dispose them first". It should say "unless any `review.dispose` run already named them".
- **Affected surface:**
  - H-R17;
  - preamble "During execution", which since A6 states "before it hands out the first unit";
  - Q12 and O14.
- **Evidence:**
  - H-R17's text: "An open follow-up is new unless a review disposition entry … names its id".
  - `point` (routing.md:638): a re-point "adds one line to `note`". So option 2's assumption holds, because the change.propose path always re-points an open follow-up.
  - `follow-ups.open` returns open follow-ups only.
- **Option analysis:**
  - Option 2 changes only H-R17 and the `note` line that `point` writes. The preamble defers to `plan-executable`, so it needs no change.
  - A cutoff based on a commit time would need the history of the `ideas` branch, which is not designed yet (A1d). It would also conflict with "no other state is kept". Leaving it out of Q12 is right.
- **Cost of accepting it unfixed:**
  - For every change that takes follow-ups from its idea and has a plan review with no disposition, there is one stop before any work. The stop brings a blocker entry and a checkpoint commit in the change ledger, a `review.dispose` run, and a re-entry of `change.execute`.
  - Blockers caused by follow-ups also become noise, which weakens the signal of a real one.
  - Nothing is lost or decided wrongly.
- **Confidence:** high.
- **Suggested remedy:** the owner answers Q12. Option 2 is recommended. Also correct the precision in Q12's "What it costs". That is an owner-facing sentence, so it needs no new design.
- **Permission:** none is supplied. This preserves the owner's Q12 decision. Under D10 item 5 the drafts stay as they are.
- **Terminal label:** non-blocking.
  - **What the owner would accept if it stayed:** option 1, with the extra stop recorded as a known cost in Q12 and O14, carried to A4b.

## Review Finding 2: no rule settles a follow-up that the change's delivery carries out (non-blocking)

- **Source:** additional defect, found in this review's replay (b) step 5 and in the alternative ending of replay (a).
- **Target / checkpoint:** `71c4665a`:
  - `W/drafts/routing.md`, `open-items` › "What to do with one" and "During execution";
  - `routing.follow-up-outcomes` › "Follow-ups for a closing change";
  - mapping H-R7, H-R17 and H-R18.
- **Claim:** D10 item 4's main path is an idea's follow-ups pointed at the change that covers them. On that path, no drafted or held text says which action runs `done` after the delivery carries the item out.
  - `change.execute` "does not take up a follow-up".
  - H-R18 leaves a delivery-only follow-up "open for `review.delivery`", but `review.delivery` has no held text about follow-ups.
  - "What to do with one" allows `done` only "when this action has carried it out", and `review.delivery` did not carry it out.
  - The acceptance stop offers only drop, point or "not accepted".

  So a follow-up that was delivered reaches `ready-to-archive` still open. Then either the guard blocks it, or the owner must `drop` an item that was actually done. The record then says `dropped` where the truth is `done`.
- **Affected surface:** the follow-up records, the `change.complete` guard, and replays (a) and (b).
- **Evidence:**
  - routing.md:93 and routing.md:442.
  - Mapping H-R18 `verify-each-finding`.
  - No `review.delivery` text: the grep of the routing drafts finds `review.delivery` only at routing.md:93, :309 and :709, and in the H-R18 hold.
  - S3a replay (b) step 5 asserts "`review.delivery` … runs `done`" with no supporting rule.
- **Confidence:** medium. A generous reading of "take it up within this action's own procedure" could let `review.delivery` run `done`, but no text instructs it to.
- **Suggested remedy:** add a held item for `drafts/review.md`, `review.delivery`. Suggested wording:

  > A follow-up for the change that the delivery carries out is verified with the delivery and settled with `osgk follow-up done`, naming the change and the delivery commit. One it does not carry out stays open for the acceptance stop.

  Add an open-question entry beside it. This stays inside D10 item 5 ("waits for `review.delivery`") and item 4 ("runs `done` with what took it").
- **Permission:** none is supplied. Placing the item is the planner's decision, and adopting it is A4b's.
- **Terminal label:** non-blocking. The text is a draft, and A4b adopts it.
  - **What the owner would accept if it stayed:** at acceptance, a delivered follow-up is dropped with the owner's words ("done by this change"), recorded as a known gap for A4b.

## Review Finding 3: the owner is not told that one "not accepted" follow-up makes the whole acceptance "not accepted" (non-blocking)

- **Source:** additional defect, owner-facing.
- **Target / checkpoint:** `71c4665a`, `for-owner.md` Q3 and "Fixes after the audit and the plain-language check (R3f)".
- **Claim:** The AR3-3 fix sends a follow-up answered "not accepted" down `change.complete`'s **not accepted** route (H-R7). That route is decided by `owner-acceptance` → no. So one such answer stops the whole acceptance, even if the owner would accept the delivery. R3f records this in progress.md, "Judgments for Change Review round 4" item 5. Q3 says only "'not accepted', which sends it to `review.dispose`", and the R3f section says only "Fixed: which route carries …".
- **Affected surface:** the owner's understanding of Q3 and of the acceptance stop.
- **Evidence:**
  - Mapping H-R7, route **not accepted**, Information (R3f text).
  - progress.md, R3f judgment 5.
  - for-owner Q3.
- **Confidence:** high.
- **Suggested remedy:** add one sentence to Q3. Suggested wording:

  > A "not accepted" on any follow-up is your answer to the acceptance too: the change is not accepted until `review.dispose` has dealt with it.

  The design is unchanged.
- **Permission:** none. This preserves the owner's Q3 decision on informed terms.
- **Terminal label:** non-blocking.
  - **What the owner would accept if it stayed:** answering Q3 with this consequence stated by the planner at the owner stop.

## Review Finding 4: two `for-owner.md` statements overstate what stayed unchanged (non-blocking)

- **Source:** additional defect, owner-facing.
- **Target / checkpoint:** `71c4665a`, `for-owner.md`, Q15 "Done by R3f" and "Limits you should know".
- **Claim:**
  1. Q15 says "The list itself, its name and the pointer '(Adapter A2)' are unchanged". In fact R3f reworded Adapter A2's paragraph, A3, A4 (rewritten whole into four steps), A5, A6 and A7 (A22 and A38–A42). Only the heading, the seven items' numbers and the pointers are unchanged, as R3f's judgment 3 says correctly.
  2. "Limits" says the new follow-up text "is tested on paper only, by the audit's replays (S3a)". But S3a replayed R3's text. Replays on the final text belong to round 4, and R3f's own section says so.
- **Affected surface:** what the owner understands about Q15 and the status of the proof.
- **Evidence:**
  - progress.md R3f, A22 and A38–A42.
  - progress.md judgment 3.
  - evidence §13.6, first row.
- **Confidence:** high.
- **Suggested remedy:**
  - Q15: "The list keeps its seven items, their numbers and its name; their wording was made plain (A22, A38 to A42)".
  - "Limits": add "on R3's text; Change Review round 4 replays the final text".
- **Permission:** none.
- **Terminal label:** non-blocking.
  - **What the owner would accept if it stayed:** the progress.md record as the accurate account.

## Limitations

1. **No shell commands were run.** I had only find, grep, ls and read, so none of these were executed:
   - the byte-identity command (`extract-rules.py | cmp`);
   - `git diff --name-only e0bc7ef2 71c4665a`;
   - `git diff --quiet 2a15af7a -- …ledger.md …register.md`;
   - `git show 252316c8`;
   - `check-mapping`, the parser, and the locator and reference scripts.
2. **What replaced them:**
   - **Byte identity:** six passages spot-checked against `run-3/rules.md`.
   - **Scope:** the delivery diff's 100 `diff --git` paths. These cover `e0bc7ef2..71c4665a`, not `2a15af7a`.
   - **R3f:** progress.md's before/after record checked against the final text, not the commit diff.
3. **Commit facts in §13 were not checked against git:** the hashes `399b2972`, `be9edc31`, `ceeb641d`, `252316c8` and `1064d136`, the orchestrator records from `aeb395f2` to `d9484aa1`, and the session archive results.
4. **R3f's text was not compared with PL's proposals.** I did not open `plain-language.md`. I judged meaning from the before/after pairs alone.
5. **Not read in full:**
   - `drafts/review.md` beyond `review.dispose`. Review Finding 2 rests on the drafts and the held items holding no `review.delivery` text about follow-ups.
   - `drafts/execute.md`.
   - `held-rows.md`.
   - `STATUS.md` beyond "State after R3f".
6. **The replays are on paper.** They used S3a's real subjects and constructed wording. Nothing was run live, and the helper does not exist yet (A1d).