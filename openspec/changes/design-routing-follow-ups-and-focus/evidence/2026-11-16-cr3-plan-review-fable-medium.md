# Stage 1 result: Plan Review of the round 3 revision (isolated)

**Change:** `design-routing-follow-ups-and-focus`, tip `5dfc8416`, baseline `50b00870`.
**Short names:** C = `openspec/changes/design-routing-follow-ups-and-focus/`, W = `roadmaps/action-framework-conversion/workspace/`, K = `openspec-kit2/`.

**Common to every item.**
- **Source:** Feedback Items 1 to 7 are the seven checks in the supplied feedback. Review Findings 1 to 12 are my own.
- **Target:** the plan revision at `5dfc8416`.
- **Permission:** review and recommend only. Nothing here dispositions, authorizes, corrects text or infers Human Acceptance.

## Summary

D10 carries the owner's Part A and Part C points and the accepted review faithfully. The direction is the smallest of the options examined, and the byte-identity limit is workable.

The plan is not yet executable "without a new design choice", though. Three gaps are material:
- how the Execute check knows a follow-up is "new" (Review Finding 1);
- which route commits the owner's answer at a cleanup moment (Review Finding 2);
- the owner sheet, which would be left describing the replaced design (Review Finding 3).

The rest are smaller exactness defects in D10 and the task files. Each has a small remedy inside the approved direction.

## Feedback Item 1: fidelity to the owner

**Verdict: faithful, with small gaps.** I matched every owner point in Parts A and C to D10.

- **Carried as decided:**
  - analysis note (item 1);
  - ask rule by who raised it, and new idea always confirmed (item 3);
  - kit ideas by switching repository (item 8);
  - interruption at a task boundary (item 5);
  - cleanup moments and direct cancel (item 6);
  - new-idea candidates at planning (item 7);
  - "follow-up" for "line", the five sentences, all four modes and reading (i) (item 9);
  - no hop following (item 1).
- **Line references:** `:28`, `:42`, `:50` and `:124` in `W/drafts/routing.md` are correct. `:124` is an Intent, so it is outside the byte limit.
- **Additions beyond the owner and the review:** the `--unconfirmed` filter, the `note` field, the id scheme, and `point` doubling as "confirm". All are small and needed. I found nothing unrequested of substance.
- **Gaps:**
  - D9 item 11 is kept "unchanged" although it contradicts D10 (Review Finding 4).
  - The owner sheet is left half-updated (Review Finding 3).
  - Two residues of the owner's words are not carried (Review Finding 12).

Confidence: high.

## Feedback Item 2: smallest and simplest

**Verdict: the mechanism is proportionate.** It has one file kind, one status field and five verbs, with no ledger entries. I found no credible smaller complete alternative. The review already rejected "settle at origin's completion", with reasons.

- **Complexity not yet counted:** "new since the last check" in item 5 needs a rule or it becomes hidden state (Review Finding 1). The cleanup commit needs a home (Review Finding 2).
- **Load on later items:** L1's reach over the always-on set and every held item's text is wider than "the rules". It is defensible, but it feeds A4b (Review Finding 9).

Confidence: medium-high.

## Feedback Item 3: fresh drafter

**Verdict: no. R3 must still make design choices.** The choices left open are in Review Findings 1, 2, 4, 6 and 7. R3's read list also omits sources it needs to write held items "with exact text and target locator" (Review Finding 5).

## Feedback Item 4: byte-identity limit

**Verdict: workable.**

- **The check:** `extract-rules.py` takes only the nine heading lines and the one field body each. R3's listed edits to Intents, the preamble, Adapter A2 and other rules cannot change its output.
- **Headings:** a new helper heading `## follow-up · …` does not collide with `## follow-ups · …`, and neither is in the extracted set.
- **The Statements:** I read every Statement in `run-3/rules.md` against D10. The three listed passages are correctly identified.
- **H-A4b-5's list is probably not complete.** D10's "says less" rule also does not fit a sentence that says something different (Review Finding 8).

Confidence: high on the mechanics, medium on the extra passages.

## Feedback Item 5: the leak check (L1)

**Verdict: L1's criteria will find the leak kinds the owner named.** They would also catch leaked notes inside the always-on set, for example:
- "as in the live check of this design" and "(roadmap item A6b)" in the `session-label` Definition;
- "(design D8: …)" in the reminder's Status.

Its table (locator, exact words, kind, disposition, replacement) gives R3f what it needs.

- **Defects in the task file:** Review Finding 9.
- **Meaning preservation** is judged by R3f alone and checked only at round 4 (Review Finding 10).

## Feedback Item 6: order and proof

**Verdict: the order R3 → S3a → L1 → R3f is coherent and follows the CR-R2 precedent.** One consequence is not stated plainly. L1 will almost certainly list something, so R3f will almost certainly run. Both the replays and the plain-language proof on the final text then fall to Change Review round 4, where the terminal rule allows no correction (Review Finding 10).

## Feedback Item 7: scope

**Verdict: proportionate to the owner's decision.**

- **Envelope:** `W/conversion/routing/**` covers `plain-language.md`. The launches are listed. R3's and R3f's write paths are inside the envelope.
- **Not updated:** the Documentation Plan and one Evidence proof cell (Review Finding 11).

## Review Finding 1 (material): "new since the last check" has no defined source, and can loop

- **Claim:** D10 item 5 interrupts when "an `open` follow-up is new since the last check". D10 also says the status field "is the only state". Nothing says how the orchestrator knows what it saw before.
- **Affected surface:** D10 item 5; the new held item for `drafts/execute.md`; D6 replay (e).
- **Evidence:**
  - `W/drafts/execute.md:13` says the action "runs whole on every entry", and there is no resume point.
  - When `review.dispose` rules that a follow-up "concerns only the delivery", execution resumes with the follow-up still `open`.
  - A re-entered or fresh orchestrator will then see it at the next task boundary and take the blocked route again.
  - The blocked route's own text is conditioned on no safe in-scope work remaining (`execute.md:69`), so the held text must amend that condition too.
- **Suggested remedy:**
  - Have D10 state the rule. For example: a follow-up is new unless an earlier blocker or review disposition entry in the change's ledger names its id.
  - Have replay (e) include the resume.
- **Confidence:** high on the gap. I read `execute.md` through truncated search output only.

## Review Finding 2 (material): the owner's answer at a cleanup moment has no route to commit it

- **Claim:** D10 item 2 keeps `routing.focus` › "Governed commits" by having "the route command of the action that wrote or changed it" commit the file. Item 6 applies the owner's `drop` or `point` "directly to the file" at three moments, and two of them have no such route.
- **Affected surface:** D10 item 6; `W/drafts/complete.md` (the closing message); the always-on "Only a route's command commits governed work".
- **Evidence:**
  - **"At `change.complete` after the merge":** the `archived` route's one commit is already made, and `integrate` "merges … and cleans up, before any other work; the action ends there" (`complete.md:117`).
  - **"In a cleanup operation":** no such action exists, and the wider cleanup protocol is held.
- **Suggested remedy (the planner chooses one):**
  - List orphans with the acceptance stop, so the `archived` route commits the answers. The guard and the settle-on-close rule mean a close creates no new orphans, so listing before the archive loses nothing.
  - Or name the route command that commits a cleanup answer, as a held item for A1d.
  - In either case, say what "a cleanup operation" is until the protocol exists.
- **Confidence:** high.

## Review Finding 3 (material, documentation): the owner sheet would describe two designs

- **Claim:** D10's surface list for `for-owner.md`, and R3's step 3, cover Q3, Q5, Q7, Q8, a new section and "What you are asked". They leave the text that explains the replaced design to the owner.
- **Affected surface:** `W/conversion/routing/for-owner.md`; D10 "Surfaces to rewrite"; `C/sittings/r3-redraft.md` step 3.
- **Evidence (current sheet):**
  - The opening paragraph: "a follow-up is found by reference".
  - The whole section "Follow-ups by reference (CR-R2)", lines 19 to 44, including "The always-on rules. None of them … conflicts with the new model".
  - "Fixes after the audit (R2f)".
  - Notes N10 and N11. N11 says Change Complete "will ask you 'create idea X?'", which D10 item 7 removes.
  - "Conflicts with the confirmed meaning", and "Q7 and Q8 after CR-R2".
  - Line 40, "Common purpose applies inside actions": the accepted review (FI1) named this as the same unclear sentence on the owner's own sheet. D10 does not carry that fix, and L1 does not read the sheet.
- **Suggested remedy:**
  - Add these passages to the surface list and to R3's step 3, each to be marked "replaced by D10" or rewritten.
  - Decide whether L1 reads the sheet's new section.
- **Confidence:** high.

## Review Finding 4: D9 item 11 and the clause table contradict D10

- **Claim:** D10 item 11 says "Item 11: unchanged". D9 item 11's "Also unchanged" list includes "outcome 2's line format and the 'later or now?' question", and D10 items 1 and 3 change both.
- **Second claim:** D10's clause table is headed "D9's rows as amended", but it does not say whether it replaces D9's table or overlays it. It has no row for D9's "5: (new) Common purpose" or for "4: At close the agent lists open follow-ups … default".
- **Affected surface:** `C/design.md` D9 item 11, D10 item 11, D10 clause table; S3a part 6, which audits against the table.
- **Suggested remedy:**
  - Amend item 11's "Also unchanged" list.
  - State that D10's table replaces D9's, and add the two rows.
- **Confidence:** high.

## Review Finding 5: R3's read list omits sources its work needs

- **Claim:** R3 must write held items "with exact text and target locator" against files it is not told to read.
- **Evidence (`C/sittings/r3-redraft.md`, "Read first"):**
  - `W/drafts/execute.md` is absent. The task-boundary check and the blocked route live there.
  - `W/drafts/review.md` is absent. C3-1 concerns `read-open-items` at `:212`.
  - `K/framework.md` items are absent: `open-items`, `change.propose` and `idea.propose-sequence`.
  - `W/conversion/routing/held-rows.md` and `progress.md` are absent, though R3 writes both.
  - The definitions of C3-1 to C3-4 are at `C/findings.md:489-525`, before the passage R3 is told to read from.
- **Suggested remedy:** add them to "Read first".
- **Confidence:** high.

## Review Finding 6: two schema-shape choices are left to R3

- **The follow-up file.**
  - R3 is told to "define the follow-up file" but not in which catalogue shape.
  - Schema §8 Information items carry Category, Location, Write rules and Entries. §8a gives every entry the record header (`entry`, `kind`, `action`, `summary` and so on).
  - D10's header (`summary`, `origin`, `for`, `status`, `note`) is a different one.
  - Invariant 3, "every record has at least one producing step", is the reason the `:50` sentence and H-R13 existed. The same need returns.
- **The paste at each action start.**
  - Schema §8: an always-pasted read is a fact "observed by a helper", and the action command "observes and pastes it" (invariant 10).
  - D10 deletes the fact and has `open-items` paste a helper's output.
  - R3 must decide whether a thin fact remains.
- **Suggested remedy:** D10 states both choices, and what H-R13 and H-R15 become.
- **Confidence:** medium. I read schema §8, §8a and §9, not the whole schema.

## Review Finding 7: smaller choices D10 leaves open

- **`change.propose` and sequences.** Item 4 says the route "points the idea's open follow-ups at the change". `change.propose` also proposes one item of a sequence (Adapter A2), where the idea stays open. Pointing every follow-up at the first item's change would be wrong. Item 2 also says `point` needs "the owner's yes", and item 4 does not say which stop gives it.
- **A "no" to "May I note these for X?".** D10 does not say whether the unconfirmed file is dropped with the owner's words or removed.
- **The guard's options.** Item 4 gives only "the owner may drop it at the acceptance stop". The current draft also offers "not accepted, to `review.dispose`". After an idea became a change, all its follow-ups point at the change, so `point` elsewhere is a likely need.
- **An action that leaves without a commit.** For example, `idea.intent` abandoned before anything is written. D10 does not say whether follow-ups written during it are committed.
- **Suggested remedy:** one line each in D10.
- **Confidence:** medium-high.

## Review Finding 8: H-A4b-5 and the "says less" rule

- **Further passages that read against D10 (candidates):**
  - `routing.focus` › "Check before acting", with `routing.owner-messages` › "New requests and switches". A message about another target gets "name the switch … and ask for the owner's yes". D10 item 4 says note it, report it, and "now" is the switch.
  - `routing.feedback` › "During execution": "Execution continues with what the input does not touch". D10 item 5 stops at the task boundary for any new follow-up, including one the owner raised.
  - Leaked design notes inside the locked set, which L1 will add. D10 item 10 says "three passages", and `for-owner.md`'s statement of the gap is written by R3 before L1 runs.
- **The override rule.** "Raise each with 'later or now?'" does not say less than D10; it instructs something D10 removes. Both texts are in view inside an action, because the always-on rules are shown again at each action start. R3 must write a reconciling sentence. L1's "leaked note" kind, a statement of what something "is not" that answers an earlier review, could then list it for removal.
- **Suggested remedy:**
  - Have D10 give the reconciliation. For example: for the other sides of a merge, "later or now?" is item 3's "Start now?".
  - Have R3 list its reconciling sentences in the mapping, and tell L1 they are intended.
  - Have R3f update the gap statement when it adds to H-A4b-5.
- **Confidence:** medium. The first two candidates are a reading, not a byte conflict.

## Review Finding 9: defects in the L1 task file

- **Contradiction on what L1 may write.**
  - The frame says to add owner decisions to `for-owner.md`.
  - The body says to "leave the choice to the owner in `for-owner.md`".
  - Task 9.4 expects appended questions there.
  - The Write section ends "Change no other file", naming only `plain-language.md` and `progress.md`.
  - S3a's task states the exception; L1's should too.
- **"The paragraph in `complete.md` that R3 changed."** L1 "has not seen R3" and is given no way to identify it. Point it at the `R3 redraft` commit's diff of that file.
- **Name collision.** The mapping already has a held item H-L1 (`routing.mapping.md:269`), which D10 tells R3 to revise. "L1's list" and "H-L1" will sit side by side.
- **Always-on findings.** They join H-A4b-5 unsorted. A4b ("adoption only") would receive D10 meaning conflicts and wording polish in one item. Keep them as separate lists.
- **Confidence:** high on the first three.

## Review Finding 10: proof on the final text falls to round 4 by construction

- **Claim:** R3f runs if either list has an item. L1 reads about 660 dense lines plus every held item's text, so it will list something.
- **Consequences:**
  - "Follow-ups work on paper after D10" is proved on R3's text only.
  - "Carries no leaked notes" is proved only for L1's list.
  - R3f applies an unbounded number of rewrites to rule text after the replays passed.
  - Any defect round 4 finds meets the terminal rule: accept or hold.
- **This is the CR-R2 precedent and D8 states it,** so it is a risk to weigh, not a hidden defect.
- **Suggested remedies (the planner chooses):**
  - R3f records the before and after text for every L1 rewrite in `progress.md`, so round 4 can check meaning cheaply.
  - Task 9.8's handoff note names the two checks round 4 owes.
  - Or run L1 before S3a, with its fix, so the replays run on plain text. This costs a second conditional fix pass.
- **Replay coverage:** (a) to (f) do not exercise an item raised with no owner present, a "no" to the ask, an idea becoming a change, or the resume after (e).
- **Confidence:** medium-high.

## Review Finding 11 (minor): Documentation Plan and one Evidence cell not updated

- **Documentation Plan.** It ends at "CR-R2 (D9): … no new document". Round 3 adds a new working document, `W/conversion/routing/plain-language.md`, and revises the same set. Its reader and its relation to `audit.md` and `for-owner.md` are stated nowhere.
- **Evidence cell.** The row "The always-on Statements are unchanged by CR-R2 and round 3" still gives "Task 8.2" as its proof. The round 3 proof is task 9.2, or 9.5 when R3f runs.
- **Confidence:** high.

## Review Finding 12 (minor): two residues of the owner's words

- **The closing message.** The accepted review listed three things that stay "in context", the owner's stated preference. The third is that the origin's closing message lists what it raised. D10 carries this only by implication, in a clause-table cell and the `complete.md` surface. One sentence in item 3 or item 4 would fix it.
- **The session-label question.** The owner asked whether the label is written once or continuously. The answer is correct in the packet and the review. Nothing puts it on the owner sheet. I cannot see what the owner was told in conversation.
- **Confidence:** medium.

## Documentation, reviewed separately

- **The planning artifacts.** D10 is organized and readable: numbered items, a clause table and a surface list. The four task files follow the earlier sittings' shape. Their defects are in Review Findings 4, 5 and 9.
- **The proposed documentation result.** The owner sheet is the document whose reader is the owner, and the plan leaves it inconsistent (Review Finding 3). The Documentation Plan is not current (Review Finding 11).

## Limitations

- **No shell or git.** I could not run `extract-rules.py`, confirm the tip or the worktree state, or run validation. The byte-identity conclusions are from reading the script and the files.
- **The helper-written diff** was read in full. I did not compare it against the files at the tip beyond the passages I opened.
- **Not read:**
  - `C/confirmed-meaning.md`;
  - `C/tasks.md` §1 to §8;
  - `C/evidence.md`;
  - `C/model-roles.yaml`;
  - `W/conversion/routing/progress.md`, `held-rows.md` and `W/STATUS.md`;
  - `W/drafts/complete.mapping.md` and `execute.mapping.md`.
- **Read only in part:**
  - `C/design.md` (D8 to D10, and Evidence to Risks; D2 to D7 only through the diff);
  - `C/findings.md` and `C/plan-review.md` (the diff and the C3 passage);
  - `W/drafts/routing.md` (lines 1 to 126 and 303 to 668; the Statements of the first five always-on rules were read in `run-3/rules.md` instead);
  - `W/drafts/routing.mapping.md` (the held-item list);
  - `W/drafts/execute.md` and `review.md` (truncated search lines);
  - `W/drafts/complete.md` (lines 60 to 121);
  - `K/schema/action-schema.md` (§8 to §9);
  - `W/conversion/routing/for-owner.md` (lines 1 to 96 and headings);
  - `roadmap.md` (A6a only).
- **Not verified:**
  - that `review.dispose` has a route back to `change.execute` for the "delivery only" case;
  - how a route commits to the `ideas` branch from a change worktree. `K/framework.md:454` shows a precedent, and the rest is held for A1d.
- **The kit repository** was not inspected. Item 8 rests on this repository's copy.
- **D10 is a design on paper.** I ran no replay. Review Findings 1, 2 and 7 come from tracing the text, not from a full walk-through.
- **No action taken.** I made no disposition, authorization, routing, edit, record, staging or checkpoint.