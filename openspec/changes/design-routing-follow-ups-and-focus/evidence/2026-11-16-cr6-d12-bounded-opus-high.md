# Bounded review of design D12 (ba57a8c2..64ef64ef): isolated Stage 1, Opus 5.5 high

- **Session:** `e6c5cf68-c95d-47e2-8119-a400eb9b9d2e`, pair `claude-bridge/claude-opus-5-5`, high (observed as requested), provider `pi-reviewer`.
- **Dispatch:** `session-handoff.mjs start --kind change --coverage bounded --round 6 --owner-decision <findings.md, owner direction after the review of D11> --owner-request <owner "approve.">`, baseline `ba57a8c2`; returned `completed`, `review-collected`.
- **Brief:** the owner's words verbatim, checks 1 to 7 (fidelity, Review Findings 1 to 7 of the review of D11, consistency, replays (b), (h), (j), plain language, integrity, owner-facing).
- The text below is the reviewer's result, unedited.

---

# Change Review Stage 1: bounded review of `ba57a8c2..64ef64ef` (design D12), isolated, terminal

**Target:** change `design-routing-follow-ups-and-focus` at `64ef64ef`, against baseline `ba57a8c2`. C = `openspec/changes/design-routing-follow-ups-and-focus/`, W = `roadmaps/action-framework-conversion/workspace/`.

## Result

- **Blocking findings:** none.
- **Non-blocking findings:** three (Review Findings 1 to 3). Review Finding 1 is the most important of the three.
- **Supplied input:** one item, the planner's request for this review, assessed as Feedback Item 1.
- **Review Findings 1 to 7 of the review of D11:**
  - RF2 to RF7 are resolved.
  - RF1 is resolved, except that one paragraph was left behind (see Review Finding 3).
- **Replays:**
  - (b) passes.
  - (h) passes, and Z's stops do not show the proposed idea.
  - (j) passes only if the agent follows a convention the text never states (Review Finding 2).

---

## Feedback Item 1: the planner's bounded review request

- **Source:** the human-supplied request, quoting the owner's words of 2026-11-16 verbatim.
- **Target / checkpoint:** `ba57a8c2..64ef64ef`.
- **Permission:** a read-only review with terminal labels. It grants no edits.

### 1. Fidelity

**What D12 gets right:**
- **One primary target.** D12 matches the owner's words:
  - "What a follow-up is" gives every follow-up exactly one primary target (`W/drafts/routing.md`:22).
  - "Choose the primary target" is new (:24).
  - The template opens with "Primary target" (:594).
  - `for` holds "exactly one" target (:561), and helper `add` takes "exactly one" (:659).
  - "Related targets" is marked context only (:33 and :609).
  - "Asking" now names each follow-up's primary target and says whether it is a new idea (:44).
- **"Brought forward only when aligned".** This is limited to the places the read-back approved:
  - `idea.intent` (`read-context`, `review-objective`);
  - `change.propose` (`review-solution`);
  - `review.planning`;
  - when a follow-up is noted.

  "Do not list or review unrelated proposed ideas at a planning stop" (:469) and `read-context`'s "Leave the others unmentioned" (:121) carry the owner's "we shouldnt stop at every planning stop".
- **Planner precision 1: naming `objective-sound` and `solution-follows`.** This is inside the owner's direction. Both steps check uniqueness and absorption against other ideas and changes (`W/drafts/review.md`:31 and :41).
- **Planner precision 2: removing the review at `idea.propose-sequence`.** This is also inside the direction. The framework's own `review-solution` says overlap is checked at two layers only, `idea.intent` and `change.propose` (`framework.md`:413). The owner limited the check to points "where connections between an idea and related targets are assessed".
  - Caveat: `what-sequence` does verify "the work already active" (:347), so the removal is a reasonable reading rather than a forced one. The sheet reports it as drafting choice 5, which is enough.
- **Never orphaned.** D12 item 4 and the "never orphaned" rule match the planner's recommendation on RF3 part 1, which the approved read-back included.

**Where D12 falls short:**
- **Plan review.** The owner named "plan review", and the rule names `review.planning`, but nothing carries the check into that action (Review Finding 1).
- **An item an existing proposed idea already covers.** The primary target cannot be stated unambiguously in this case (Review Finding 2).

### 2. Review Findings 1 to 7 of the review of D11

- **RF1: resolved, with one paragraph missed.**
  - What was fixed:
    - "The proposal and design take it" (:102, :457 and :473; H-R6);
    - the design names the id as a link (:457; H-R6 `write-meaning`);
    - the sequence exception now covers a follow-up for the sequence itself (:457; H-R6 `approve-meaning`).
  - What was missed: open-items "Before a close" (:109) still says only "except one that belongs to a later item of its sequence" (Review Finding 3).
- **RF2: resolved** in "Closing an idea" (:459) and in close-with-a-trace (:403).
- **RF3: resolved.**
  - The orphan rule now excludes proposed ideas (:461), and so does helper `--orphaned` (:669).
  - A boundary already stated is not raised again (:472).
  - Taking in a proposed idea revises the stated boundary (:473).
- **RF4: resolved.**
  - `change.write` now runs `done` when its plan takes a follow-up (:102).
  - The H-R17 "Settled" note is narrowed, and it agrees with H-R17's definition of "new": a follow-up marked `done` is no longer listed by `list --for`.
- **RF5: resolved.**
  - Workers write "not checked" (:56; H-R9; template :597 and :609).
  - All drafting choices are listed on the sheet.
  - "Merge" is replaced by "drop".
- **RF6: resolved** in Q5 and in "Owner answers".
- **RF7: resolved.** Q8, N11, N5, the :106 passage, O8, C3-4, H-L1 (nine headings), O17 and H-R19 are all fixed. The fixes introduced no new inconsistency, apart from those listed under Review Finding 3.

### 3. Consistency

| Point | Result |
|---|---|
| Orphan rules and "Cleanup" against "never orphaned"; helper `--orphaned` | Consistent (:461, :463 and :669; preamble "Cleanup" :79). |
| "Choose the primary target" against "A new idea" and "Asking" | Consistent, except where an existing proposed idea covers the item (Review Finding 2). |
| … against "The owner raised it" | The read-back says the target is "confirmed with the owner". For an owner-raised item for an existing target, the owner is only told "Noted for X", with "drop" or "now" as the only listed answers (Review Finding 3). |
| … against "Common purpose" | Consistent: each follow-up there names its target explicitly. |
| … against "Another repository" | "If none does, the primary target is a new idea" has no exception for an item that belongs to another repository. The later paragraph overrides it (Review Finding 3). |
| `change.write`'s `done` against H-R17's "new" and H-R18 | Consistent. |
| Sequence exception against H-R7 "Last item of a sequence" | Consistent: H-R7 settles every open follow-up for the idea, including one for the sequence itself. |
| H-R6's move to `review-solution` against `approve-meaning` | Consistent. The adopted `approve-meaning` already presents overlaps that `review-solution` found (`framework.md`:423), and H-R6's "Third" now cites `review-solution`. The anchor text that H-R6 quotes exists verbatim at `framework.md`:413. |
| The `review.planning` finding against `review.dispose` | Consistent as routing: it is a finding, and review decides nothing. It cannot run as drafted (Review Finding 1). |

### 4. Replays on paper

**(b) The owner raises an item for a new idea, as in `s3a-audit.md` and design D6 "S3a". Passes.**
1. Preamble "Choose the primary target": the agent checks each idea's summary (fact `idea.summary`) and runs `list --new-idea`. Nothing covers the item, so the primary target is a new idea.
2. "A new idea":
   - If the owner's message asks for a new idea, `add` with the owner's words makes it `open`.
   - Otherwise it is added `unconfirmed` and asked about in the same reply. The question names the primary target ("Asking"), and `point` on the owner's yes makes it `open`.

   It is now a proposed idea (:22 and :46).
3. Until then it is never orphaned (:461) and is not shown at unrelated stops (:469).
4. `idea.intent` for X:
   - `read-context` runs `list --new-idea`; the item aligns and is brought forward (:121);
   - `review-objective` states the overlap (:123);
   - the stop lists it among "proposed ideas brought forward" (:124);
   - `write-intent` runs `point <id> idea <slug>` (:128).
5. `change.propose`:
   - the item is pasted as open for the idea (`open-items`);
   - `approve-meaning` lists it as "Second";
   - `write-meaning` runs `done`, naming the change, and the design links the id (H-R6; :457).
6. At the first task boundary, `list --for <change>` returns nothing (H-R17). No false stop.

**(h) An agent-raised new idea X during change C. The owner does not take it up. Idea Y is aligned; idea Z, planned later, is unrelated. Passes.**
1. "A new idea": X is added `unconfirmed`, asked about with its primary target named ("Asking"); `point` makes it `open`.
2. At C's acceptance stop:
   - the closing rule passes, because nothing is unconfirmed (:453);
   - H-R8's guard passes, because X is not for C;
   - `--orphaned` excludes X (:669), so the cleanup does not list it.
3. C's closing message proposes "Create idea X?" ("At the close" :475; `complete.md` Notes). The owner does not take it up, so X stays a proposed idea.
4. **Y.**
   - `read-context` brings X forward as aligned.
   - `review-objective` states the overlap.
   - At the stop the owner chooses "keep separate", and the boundary is written in Y's intent (`write-intent`).
   - At Y's `change.propose`, `review-solution` finds the boundary already stated, so it is not raised again (:472).
   - Later, "take it in" revises that boundary (:473).
5. **Z.**
   - `read-context`: X is unrelated, so "Leave the others unmentioned" (:121).
   - `review-objective` covers only proposed ideas brought forward.
   - The stop shows none (:124).
   - `review-solution` and `approve-meaning`'s "Third" cover only those brought forward (H-R6).
   - `idea.propose-sequence` does not review proposed ideas (H-R14).
   - Cleanup does not list X (:461).
   - Z's closing message proposes only the proposed ideas Z raised (:475).

   X appears at none of Z's stops.

**(j) A worker notices an item that an existing proposed idea P already covers. Passes only by an unstated convention.**
1. "Workers" (:56) and H-R9: the worker suggests a primary target (probably `new idea: <its own name>`) and writes "not checked" under "Related targets" and for why no existing idea or change covers it.
2. `change.execute` receives the return and decides the target as "Choose the primary target" says (:24). `list --new-idea` shows P, so "that one is the primary target".
3. `add` has no way to name P: `for` accepts only `idea <slug>`, `change <name>` or `new idea: <working name>` (:561 and :659). The agent must either:
   - reuse P's working name, which is stated nowhere and creates a second proposed idea; or
   - add nothing, which loses the worker's evidence, because no verb adds to P's note.
4. "No owner present": the follow-up is added `unconfirmed`. At the next stop, "A new idea" asks "This looks like a new idea, <working name>", which misdescribes an item that joins P.
5. If the owner says yes, there are now two proposed ideas named P. Each closing message may propose "Create idea P?" separately. P's later `idea.intent` takes both only if names match (Review Finding 2).

### 5. Plain language

- The new Statement text is plain. No D-numbers or review notes leaked into Statements: D12 citations appear only in Kit source, Notes and the mapping.
- The nine-heading template is easy to fill. One stale-risk issue is part of Review Finding 2.
- The sentence "An overlap whose boundary the records of what is being planned already state is not raised again…" (:472) is heavy but correct.

### 6. Integrity

- **Commands not run** (no shell). By inspection, no `routing.md` hunk touches the always-on elements:
  - the seven rules marked `Applies: always`;
  - the `session-label` Definition;
  - the `routing.focus-reminder` status line.
- **Locator output.** `evidence/cr5/locator-check-f7551dbb.txt` matches §15: 433 rows, 0 empty cells, 395 item locators, 383 leads, 0 failures. No row of `held-rows.md` cites the renamed "New-idea follow-ups" lead; only the historical audit, progress and plain-language files do.
- **Paths.** Every changed path is inside D12's Surfaces, the C records or the evidence. No ledger or drift-register file is in the diff.
- **`drafts/complete.md`.** Only the closing-message clause of the Notes paragraph changed.
- **§15.** It agrees with the diff as far as can be checked.

### 7. Owner-facing

- On the whole, `for-owner.md` is accurate, plain and describes one design.
- The drafting choices are listed: five numbered choices, plus the Q14 "sequence" wording.
- Two problems:
  - It tells the owner that the comparison happens "when a plan is reviewed (`review.planning`)" (:48). That is not yet carried into the action (Review Finding 1).
  - Two framing passages still describe only D11 (Review Finding 3).

---

## Review Finding 1: the plan-review alignment check has no held text and cannot run as drafted in an isolated review (non-blocking)

- **Source:** additional defect, found in the fidelity and consistency checks.
- **Target / checkpoint:** `64ef64ef`. The affected surfaces are:
  - `W/drafts/routing.md`:469 and :472;
  - `W/drafts/routing.mapping.md`, which has no held item for `review.planning`;
  - `W/drafts/review.md`:31 and :41;
  - preamble `open-items`:95 and "Workers":56;
  - `for-owner.md`:48 and the "Owner answers" section;
  - D12 item 5.
- **Claim:**
  - "Proposed ideas" names `review.planning` (`objective-sound`, `solution-follows`) as a comparison point. It also makes an unmanaged aligned overlap "a finding".
  - No held item gives A4b text for those two steps: no `list --new-idea`, no `Ref`, and no citation of `routing.follow-up-outcomes`. The rule's Kit source "Cited by" list does not include `review.planning`. The rule is `pasted`, so it reaches only actions that cite it.
  - When `review.planning` runs isolated (`review.isolation`: the first plan review above Verification rigor), its review steps run in `review.worker`. That worker "never reads follow-ups" and is "shown none" (:56 and :95). Nothing tells the launching step to pass in the proposed ideas.
  - As a result, the owner's "plan review" point exists only in the rule text and on the sheet. A4b is "adoption only, no new design" (N12), so it has no held text to adopt.
- **Evidence:** `grep` finds `objective-sound` and `solution-follows` in `routing.md` only at :469; there is none in `routing.mapping.md`. See also `review.md`:9-41 and the open-items worker sentence.
- **Confidence:** high on the text. The practical effect is low to medium: `idea.intent` and `change.propose` already compare before approval, so plan review mainly catches a proposed idea that appeared after `change.propose`.
- **Suggested remedy:**
  - Add a held item, H-R20, giving A4b the clause for `objective-sound` and `solution-follows`, the `Ref` and the citation.
  - Have `review.planning` pass the aligned proposed ideas into the worker packet, as "Workers" already lets a launching action do.
- **Permission:** none supplied. This would put into effect an approved direction, D12 item 5.
- **Terminal label:** non-blocking.
  - **What the owner would accept if it stayed:** of the four places named for the comparison, plan review is inert at adoption, and isolated plan reviews cannot see proposed ideas. The sheet says that plan review compares them.

## Review Finding 2: the primary target is not unambiguous when an existing proposed idea covers the item, or after `point` (non-blocking)

- **Source:** additional defect, found in replay (j) and the template check.
- **Target / checkpoint:** `64ef64ef`. The affected surfaces are:
  - `routing.md`:22 and :24 ("Choose the primary target"), :46 ("A new idea"), :561 (`for`), :594-595 (the "Primary target" heading), :659 (`add`), :673 (`point`);
  - D12 item 1.
- **Claim:**
  - D12 item 1 makes an existing proposed idea a possible primary target. However, `for` and `add` accept only an existing idea, an existing change, or `new idea: <working name>`, and the heading offers only "New idea, existing idea or existing change".
  - Nothing says to reuse the proposed idea's working name, or how to add evidence to it. Neither "the existing one" nor "a new one" is clearly right, which is the ambiguity the owner asked to remove.
  - The "A new idea" question then calls an item that joins P "a new idea". The duplicates lead to repeated "Create idea P?" proposals.
  - Separately, `point` changes `for` and adds a line to `note`, but the body's "Primary target" heading ("as in `for`") is not updated. After a re-point, the file holds two different primary targets, and nothing says that `for` governs.
- **Evidence:** replay (j) above, and the cited lines.
- **Confidence:** high on the text; medium on how often it happens.
- **Suggested remedy:**
  - State that a proposed idea is targeted as `new idea: <its working name>`, and that the question then says "joins the proposed idea <name>". Alternatively, give `add` a way to attach to an existing proposed idea.
  - State that `for` governs, and that `point` records the change of target in `note`.
- **Permission:** none. This is a precision inside D12 item 1.
- **Terminal label:** non-blocking.
  - **What the owner would accept if it stayed:** follow-ups that duplicate an existing proposed idea, matched only by an unstated naming habit, plus a body heading that can contradict `for` after a re-point.

## Review Finding 3: small consistency and stale-text gaps left by the pass (non-blocking)

- **Source:** additional defect, found in the consistency and owner-facing checks.
- **Target / checkpoint:** `64ef64ef`.
- **Claim:**
  - **Sequence exception.** Open-items "Before a close" (`routing.md`:109) still has the sequence exception without "or to the sequence itself" (RF1 part 3). This contradicts :457.
  - **Another repository.** "Choose the primary target" ends "If none does, the primary target is a new idea", with no pointer to "Another repository". An item belonging to another repository is never a file in this project's list.
  - **Definition of a proposed idea.** "What a follow-up is" defines one with no status (:22). "Proposed ideas" defines it as an *open* follow-up (:469), and "A new idea" says it becomes one "once confirmed" (:46).
  - **"When a follow-up is noted".** This is listed as a place where alignment is assessed (:469), but "Choose the primary target" checks only whether a proposed idea covers the item. It does not say whether anything is brought forward to the owner there.
  - **Owner-raised items.** The read-back said the primary target is "confirmed with the owner". For an item the owner raised for an existing target, the owner is only told "Noted for X", and the only answers named are "drop" and "now". The owner has no stated way to redirect it.
  - **Stale framing:**
    - `for-owner.md`:3 says only "The planner applied the answers (design D11)".
    - "Limits" (:67) says that the round 4 answers "are checked on paper by a bounded review"; D12 is not mentioned.
    - Mapping O5 (:427) still reads "waits in the list as a planning candidate … each one still open", with no D12 marker.
- **Evidence:** the cited lines.
- **Confidence:** high.
- **Suggested remedy:** one wording pass: align :109 with :457; add "except an item for another repository"; use one definition of a proposed idea; say what noting brings forward; let "Noted for X" accept a named target; add D12 to the three framing passages.
- **Permission:** none. All of these are wording inside D12.
- **Terminal label:** non-blocking.
  - **What the owner would accept if it stayed:** small contradictions between adjacent paragraphs, to be reconciled by A4b, and a sheet whose framing passages lag one round behind its content.

---

## Governance note

- **The waiver.** The third narrow waiver of D8 is recorded as "waived", not "passed" (design D8, D12; `findings.md`; evidence §15). Task 11.3 and Human Acceptance (10.4) are correctly left open.
- **Cumulative effect.** D10, D11 and D12 together add the following, each approved by the owner but none through Plan Review:
  - a primary-target choice at every noting;
  - a nine-heading note;
  - an alignment comparison at four places;
  - a class of follow-ups that never expires.
- **What that means for the owner.** Proposed ideas that never align are never shown again after their raising target's closing message. They accumulate, and nothing tidies them up. This follows the owner's direction, but it is a lasting operating consequence the owner should knowingly accept.

## Limitations

- **Commands not run.** I had no shell, so I could not run:
  - `extract-rules.py … | cmp`;
  - `locator-check.py`;
  - `check-mapping.mjs`;
  - `openspec validate`;
  - `git diff --check`;
  - the practice archive.

  Byte identity is judged only by which elements the hunks touch. The locator result is taken from the recorded output file.
- **Commit split not checked.** I could not check §15's path list for `f7551dbb` against `64ef64ef`. I also could not check whether task 11.2 was ticked before its checks were recorded.
- **No comparison with `2a15af7a`.** I could not check the ledgers, the drift register or the D5.5 hunk count against it. I relied on the diff's file list and §15.
- **The read-back.** It is recorded only as a summary in `findings.md`, not verbatim, so its exact scope, including the phrase "another target", could not be checked.
- **Paper replays only.** The replays use hypothetical subjects, apart from the subjects named in `s3a-audit.md`.
- **Unchanged files not read in full.** I did not read `drafts/execute.md` or the full `review.dispose` card.
