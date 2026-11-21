# Findings: adopt-outcome-cards (item M3)

Change Review's record. Short names as in [`design.md`](design.md). Proof and limitations are in [`evidence.md`](evidence.md), section "Change Review round 1".

## Round 1

- **Reviewed checkpoint:** `change/adopt-outcome-cards@b8634821dec20fab29b1e6cabef3565ac6cd1dd8`, worktree clean, 70 of 70 tasks.
- **Baseline:** the reviewed plan `3c69c3597`; base `main@46e1b8689`.
- **Provenance:** automatic. Change Execute returned the delivery packet to this planner session.
- **Coverage:** `new` (the first complete delivery).
- **Rigor:** full. The delivery rewrites everything a session reads in K, changes five code files, and rests on two claims about agent behaviour.
- **Stage 1 mode:** isolated and read-only, started with `session-handoff.mjs start --kind change --coverage new --round 1 --baseline 3c69c3597`.
  - Reviewer: `pi-reviewer`, `claude-bridge/claude-opus-5-5` at high, as asked and as observed. Paseo session `883b25b0-b322-49b3-a503-a3607bba994d`, "Review #1 [5864ff89]".
  - The helper's check after the review: `completed`, nothing in the worktree changed. Its stated limit: it cannot see pushes, or writes outside the worktree.
  - The reviewer ran no command and read the diff only in part. The presiding session therefore ran the checks itself; they are listed in `evidence.md`.
- **No human input** came with this round.

### Stage 1 findings

The reviewer returned three findings (RF1 to RF3). The presiding session added F4 to F10 from its own reading and from the points the executor marked for Change Review.

| # | Source | Finding |
|---|---|---|
| F1 | RF1 | The rare-path session `rp-1` passed 1,000,000 tokens before its `withdraw` commit. The protocol says that C3 and C4 are then "recorded as not shown, and the planner takes it to the owner" ([`live-check/README.md`](live-check/README.md), "If the session reaches 1,000,000 tokens"). The executor recorded both claims as shown. The envelope's "under 1 million for the rare path" was passed by 117,034 tokens |
| F2 | RF2 | The corrections after the independent reading changed more than thirty rows. No reader session was left, so they had no second reading, and the rows were counted but not listed ([`adoption/reading.md`](adoption/reading.md), "The fifth session") |
| F3 | RF3; readers' R3-1 and R3-2 | The card of `change.propose` names no call form for its two helpers. `worktree create` takes the change's own branch for reuse only when it is given `--idea <slug>`, and it repeats `target-creation-check` on every call. An agent that re-enters `write-meaning` without the flag is refused as a collision. Text and code were the same at the base |
| F4 | presiding session | `routing.open-items-at-a-close`, "Closing an idea", still points to `routing.close-with-a-trace` for the "Other open items" section. That paragraph is in `routing.open-items-at-a-close` itself since group G1. The same pointer in the route `meaning written` and in the topic `follow-ups` was corrected after the reading; this one was missed |
| F5 | executor, task 11.3 | Three worked examples still show review entries of removed steps: `K/templates/examples/idea-ledger-run.md`, `idea-ledger/review.md` and `timeline.md`. Task 11.3 expected that no place names a removed step. No card shows these files, but the test sessions did read other files of the same folder on their own |
| F6 | executor, task 11.3 | The worked example in S, section 10, shows a six-step `idea.intent` with three removed steps, and ends with a sentence that says so |
| F7 | reader 2, R2-37 | "a confirmed frame" became "a confirmed label" in `owner.authority`. The reader reads it as weakened; the executor does not agree |
| F8 | executor | Three session rules stay `fetched` in `execute-now-or-hold` of `review.planning`, although a launch is on an ordinary branch of that step for a change that is not simple (test 2 for a fetched rule) |
| F9 | executor | `review.correction-routing` and the three `recovery` rules are cited by one action each and stay rules. Their reasons are not among the three the model names word for word |
| F10 | executor | Readings made exact in code: seven readings of design D2 in `K/trace/lib/check.mjs`; the readings of rows RP3 to RP5 in `verify-rare.mjs`; two code lines that follow the new static limit |

### Stage 2 dispositions

| # | Verified | Disposition | Response | Route |
|---|---|---|---|---|
| F1 | Yes, from the session file: 975,066 tokens before the turn that ran `--route withdraw`, 1,045,867 after it, 1,117,034 at the end. The fetch that RP3 reads came at 836,623. No owner message was sent after 905,640. Every row passes when `verify-rare.mjs` is run again | **pending owner decision** | No change to the delivery. This record and `evidence.md` now state C3 and C4 as "every row passes; not shown under the protocol as written until the owner decides". The envelope overrun is recorded as an overrun | The owner decides, as design "Risks" and the protocol say: count the rows as shown, or run the rare path again |
| F2 | Yes. 56 restored rows and 14 other rows and lines changed after the packets were built at `696746c19` | **accept** | No change to the delivery. The rows are listed in `evidence.md`. The presiding session read every changed word of F between `696746c19` and the tip (130 groups of words) and found no boundary weakened: they put original words back, put a base sentence back whole, or correct a pointer or a `Ref`. This is not an independent reading: the presiding session runs on the executor's model. A sixth reader session is **deferred**, no change; it would need the owner | None |
| F3 | Yes, in `K/bin/lib/change-place.mjs` (`worktreeCreate`, `ownBy`) and in the card as rendered at the tip | **accept**: a card that leads to a refusal on re-entry is a correctness defect with a known one-line repair | **local correction**, text only. The helper's code is outside this change. The exact text is below | Change Execute, then round 2 here |
| F4 | Yes, F line 1709 at the tip; the only such pointer left | **accept** | **local correction**. The exact text is below | Change Execute, with F3 |
| F5 | Yes. The three files hold four review entries of removed steps. `check-records` section 9 holds the entry numbers of the worked run, and the files cite each other by entry number | **pending owner decision**. Bringing the worked run to the new shape removes four entries, renumbers the run across five files and changes what `check-records` expects. That is more than the search-and-correct that task 11.3 describes, so it is a possible plan change, not a local correction. It blocks no claim of this change: neither test session read these three files | Recommended: **defer** as a separate outcome, to be placed on the roadmap at completion. The other choice is a plan correction now (Change Update, Plan Review, Change Execute, then this review) | The owner decides, with F1 |
| F6 | Yes | **reject**, no change. S is not in task 11.3's list, a session does not read S, the example says of itself that the steps are gone, and the plan fixed the schema text | None |
| F7 | Yes. K has no frame: a session's confirmed state is its label (`session-label`), and F uses "frame" for nothing a session confirms | **reject** the reader's finding, no change. The word was renamed with the thing it names | None |
| F8 | Yes | **reject** as a finding, no change: the executor's judgment stands. The launch is one visible act at the end of the step, the line holds it back until the three rules are printed in one call, and `rp-1` showed such a line working at a stop. A rule's delivery kind holds for every card, so pasting here would paste the rules on three other cards too. The first run of `review.planning`, in roadmap item C4, is what tests this line | None now. Named for the roadmap at completion |
| F9 | Yes | **reject** as a finding, no change: the executor's judgment stands. `review.correction-routing` is named by the always-on rule `routing.feedback`, so more than one action needs it (question 3 of the test). Folding the three `recovery` rules back would undo the owner's decision of 2026-11-10, which this change's approval does not mention. Each row records its reason, which is what the model asks | None |
| F10 | Yes. `trace.mjs check` and the twelve known answers pass under these readings; `verify-rare.mjs` gives the planted copies the answers expected; the static limit is 40,000 in both places | **reject** as a finding, no change: each reading is inside design D2, D11 or D13 | None |

### The local correction (F3 and F4)

Change Execute applies exactly this. It writes no other new wording.

1. **F3.** In F, action `change.propose`, step `write-meaning`, add one item directly after the item "Re-entry":

   > **The calls.** `./osgk target-creation-check change <name> --idea <slug>`, then `./osgk worktree create <name> --idea <slug>`; on re-entry only the second. `worktree create` repeats the check on every call and knows the change's own branch only from `--idea <slug>`: without the flag a re-entry is refused as a collision.

   - It is new text of the card: one line under "New text" of `change.propose` in `K/trace/table/actions.md`, with this finding and the readers' findings R3-1 and R3-2 as its reason.
   - Before writing it, read `K/bin/target-creation-check.mjs` and `K/bin/worktree.mjs` and confirm both call forms. If a form differs, stop and return here.
   - The row `write-meaning 5–9` keeps its placement; its reason no longer says that no text names the flag.
2. **F4.** In F, rule `routing.open-items-at-a-close`, paragraph "Closing an idea", remove the pointer ``(`routing.close-with-a-trace`)`` after "the disposition entry". The sentence is otherwise whole. Its row becomes `rule · shortened` with the reason that the paragraph "Other open items" is in this rule since group G1.
3. **Preserved:** every other sentence of F, the code, the schema, the templates and the plan.
4. **Checks to run again:** `trace.mjs check` (`0 problems`), the twelve known answers, the six checkers, `render.mjs --sizes` (the card of `change.propose` stays under 57,000 bytes), and strict validation.
5. **Evidence kept:** `f-1` and `rp-1` are not run again. The new item states the call that `f-1`'s agent already made, on a path `f-1` did not take; the pointer removed was followed in neither run.
6. **Done when** the two edits and their rows are committed, the checks pass, and the result is recorded in `evidence.md`.

### Result of round 1

Not yet stable: one local correction is routed to Change Execute, and two owner decisions are open (F1 and F5). Human Acceptance is not opened in this round.

## Round 2

- **Reviewed checkpoint:** `change/adopt-outcome-cards@40383ea0b474f438bb0c94ac4a146c0b83d09ceb`, worktree clean, 70 of 70 tasks.
- **Baseline:** round 1's record at `9414352fd`.
- **Provenance:** automatic. Change Execute returned the correction to this planner session.
- **Coverage:** `bounded`: the local correction of round 1 (F3 and F4) and nothing else.
- **Rigor:** the changed surfaces and the proof that depends on them.
- **Stage 1 mode:** context-integrated, in this session. No reviewer was started.
- **No human input** came with this round. The owner has not yet answered F1 and F5.

### What was checked

- **The diff `9414352fd..40383ea0b`** holds four files: F (two edits), `trace/table/actions.md`, `trace/table/rules.md` and `evidence.md`. No code, schema, template or plan file changed.
- **F3.** The item "The calls." stands directly after "Re-entry" in `write-meaning`, word for word as round 1 gave it. Both call forms match the usage lines of `K/bin/target-creation-check.mjs` and `K/bin/worktree.mjs`. The line under "New text" names this finding and the readers' findings.
- **F4.** The pointer is gone and the sentence is otherwise whole. The executor gave the sentence a row of its own, `rule (routing.open-items-at-a-close) · shortened`, split from the `kept` row it shared. That is the table's form for a moved sentence and is inside the correction.
- **The checks,** run again here: `trace.mjs check` `0 problems`; 12 of 12 known answers; the six checkers pass; all sixteen size lines `ok`, with `change.propose` at 54,161 of 57,000; strict validation passes.

### Stage 2

| # | Result |
|---|---|
| F3 | **Resolved** at `40383ea0b` |
| F4 | **Resolved** at `40383ea0b` |
| F1 | Still **pending owner decision** |
| F5 | Still **pending owner decision** |

No new finding. The correction introduced or exposed no defect.

- **Evidence kept:** `f-1` and `rp-1` stand for the tip they ran on, `115f7e8fd`. Since then K has changed only by the two edits above. The new item states a call that `f-1`'s agent already made, and the pointer removed was followed in neither run, so neither run is repeated.
- **Limit:** no session and no independent reader has read the two edits.

### Result of round 2

The delivery is stable but for the two owner decisions, F1 and F5. Human Acceptance opens when they are answered.

## The owner's decisions on F1 and F5 (2026-11-21)

Asked after round 2, each with a recommended choice. The owner answered: "1 ok" and "2 ok". Both are read as taking the recommended choice.

| # | Decision | What it means for the record |
|---|---|---|
| F1 | **Count the rare path as shown.** `rp-1` is not run again | C3 and C4 are shown by the owner's decision: every row passes, and the fetch and the stop were complete before the limit. The envelope's "under 1 million for the rare path" was passed by 117,034 tokens; that limit is **waived** for this session, not met |
| F5 | **Leave the three worked examples for a later item** | **Deferred** as a separate outcome. Task 11.3's expected result is not met for `K/templates/examples/idea-ledger-run.md`, `idea-ledger/review.md` and `timeline.md`, and the owner accepts that for this change. The deferral creates no scope by itself: it is named for the roadmap when this change completes |

### Result

Change Review is **stable** at `40383ea0b` (the delivery with its one correction). Every finding is resolved, rejected, deferred or decided. Human Acceptance 1 is open; Human Acceptance 2 does not apply, because `f-1` used 2,494,077 tokens against a bar of 3,058,429.

Two points are carried to the roadmap at completion, and create no scope here:

- the worked examples of the planning run still show review entries of removed steps (F5);
- the first run of `review.planning`, in item C4, tests the line that names the three fetched session rules in `execute-now-or-hold` (F8).

**One figure is slightly out of date, and is left as it is.** `K/docs/card-weight.md`, "After M3", was measured before the correction of round 1. Two cards differ from it now: `change.propose` is 54,161 bytes, not 53,865, and `change.complete` is 81,755, not 81,786. Both are inside their limits, and the limits do not change. It is nonblocking and is not sent back: the next item that measures the cards writes the table again.

## Acceptance

The owner accepted on 2026-11-21 ("Ok approve and complete"). The entry is in [`evidence.md`](evidence.md), "Human Acceptance". Change Complete follows.
