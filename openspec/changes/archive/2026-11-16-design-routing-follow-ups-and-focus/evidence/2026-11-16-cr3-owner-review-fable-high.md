# Stage 1 result: owner comments on the round 3 drafts, and the planner's responses

**Change:** `design-routing-follow-ups-and-focus` (roadmap `action-framework-conversion`, item A6a)
**Target:** `change/design-routing-follow-ups-and-focus@7f48332f`, baseline `e0bc7ef2`
**Short names:** C = `openspec/changes/design-routing-follow-ups-and-focus/`, W = `roadmaps/action-framework-conversion/workspace/`

**Common to every item.**
- **Source:** Feedback Items 1 to 10 carry the owner's comments (Part A), the planner's responses (Part B, same numbers) and the owner's questions (Part C). Review Findings are my own.
- **Permission:** review and recommend only. Nothing here corrects text, waives D8, changes the confirmed meaning or infers Human Acceptance.
- **Labels:** (a) wording outside the always-on Statements; (b) a change to an always-on Statement; (c) a design change to the follow-up mechanism.

## Short answers

- **Question 3 (where the analysis lives):** yes, in a short note of its own that travels with the follow-up, never in the ledger. Feedback Item 3.
- **Question 4 (when to ask):** the owner's rule is sound. State it by who raised the item. Feedback Item 4.
- **Question 5 (kit ideas):** the agent switches to the kit repository and uses the kit's own routing there. I do not recommend an external ledger. Feedback Item 5.
- **Question 8 (manageability):** I do not recommend the drafted in-context design. A helper could support it, but it is the more complex option and cannot meet two of the owner's new requirements without a second mechanism. I recommend a small project follow-up list, smaller than the planner's. Feedback Item 8.
- **How to proceed:** option A (split), with three conditions. Feedback Item 10.

## Feedback Item 1: the five confusing sentences

**Verdict: agree.** I checked each explanation against the text at `W/drafts/routing.md:28`, `:42`, `:50` and `:124`, and each is accurate.

- **Why they confuse:** the sentences at `:42` and `:50` are not instructions. They are design notes for maintainers, written inside a Statement that the agent runs. They restate design D9 item 8's "Limitation" and held item H-R13.
- **"Move to Notes" will not work as said.** A preamble topic in this draft has no Notes field, only Status, Summary, Statement and Kit source. The remarks should be deleted from the Statement. Their content is already recorded in `for-owner.md` ("Limits you should know") and in H-R13.
- **The `:28` paragraph** is replaced, not reworded, if Feedback Item 4 is accepted.
- **`:124` is an Intent,** so it is outside the tested set (`C/live-check/apparatus/run-3/extract-rules.py` extracts Statements only).
- **The same unclear sentence is on the owner sheet:** "Common purpose applies inside actions." In plain words: the agent sees this rule only while it is running an action, and it is not in the short rule file every session always has.

**Recommendation:** rewrite all five. **Label: (a).** Confidence: high.

## Feedback Item 2: "lines"

**Verdict: agree, with two additions.**

- **Keep "line" for review entries.** The adopted framework uses "open line" for a line of a review entry (`routing.feedback` › "An open line"; `openspec-kit2/framework.md` `open-items`). Rename only follow-ups.
- **One always-on sentence uses "line" for a follow-up:** `routing.primary-idea-first` › "The other sides", "when the line reaches it" (`routing.md:319`; `run-3/rules.md:108`). That one is (b).
- **The owner's reading of "orphaned" is right in substance.** The draft's list is a little wider: it also covers an archived change, a renamed target and a new idea never created.

**Label: (a)** everywhere except the one sentence, which is **(b)**. Confidence: high.

## Feedback Item 3: evidence with analysis (owner question 3)

**Verdict: agree with the planner. The draft falls short of the owner's need.**

- **Evidence:** the draft's follow-up holds "what was noticed, where the evidence is (a commit, file, entry or session) and its destination" (`follow-ups` › "The line"; the template's `evidence:` property). No analysis is required, and the pointer may be a session, which a later agent cannot rely on reading.
- **Answer to question 3: yes.** Keep the ledger to one line, or nothing (Feedback Item 8). Put the analysis in one short note per follow-up, with fixed headings:
  - what happened;
  - evidence, as links to a commit, file or entry, not copies;
  - likely cause;
  - possible fix;
  - what was not checked.
- **Who writes it:** the agent that saw the issue, at the time. A worker puts it in its return.
- **How the receiver uses it:** as a supplied report to verify, never as a finding to apply. The draft already takes this stance (`open-items` › "What the action does with one").
- **Not a multi-file packet.** Today's improvement packet (`improvement.md`, `evidence.md`, `support-brief.md`) is too heavy for a note.

**Label: (c), small.** It changes the line format in confirmed outcome 2. Confidence: high.

## Feedback Item 4: when to ask (owner question 4)

**Verdict: the owner's rule in Part C is sound, and it replaces part of the planner's item 4.** The planner would note an agent-raised item for an existing idea without asking. The owner asks for a question there.

**How I would state it:**

1. **The owner raised it.** The owner's message contains the item, or the owner told the session to note such items for that target. The agent writes the follow-up and says so in one sentence: "Noted for X: …". The owner may answer "drop" or "now".
2. **The agent raised it.** The agent asks "May I note this for X?" before the follow-up counts. It asks at the action's next stop, as one list with one yes, and at once only when the item cannot wait.
3. **A new idea is always confirmed** when the follow-up is written, whoever raised it.
4. **"Start now?" is asked only when waiting would cost work,** as in the owner's example of merging ideas into a sequence.
5. **No owner present** (a worker, an executor). The follow-up is written as unconfirmed, so nothing is lost. It is confirmed in the list at the next stop, and no destination sees it before then. This answers the objection in the earlier review (`C/evidence/2026-11-16-cr2-owner-review-fable-high.md`, Feedback Item 13).
6. **A standing instruction** holds for the session and the named target. It is not stored.

**What it changes:**
- confirmed outcome 2 ("asks 'later or now?'");
- D9 item 2 and its clause table;
- `follow-ups` › "Later or now" and "Decided once";
- `routing.follow-up-outcomes` › "Later or now";
- one always-on sentence, "Raise each with 'later or now?'" (`routing.md:319`), which the planner's caveat does not list (Review Finding 1).

**Label: (c), plus (b) for the one sentence.** Confidence: high on the conflict list, medium on the batching detail.

## Feedback Item 5: hosted projects raising ideas in the kit (owner question 5)

**Verdict: agree with the planner.**

**Answer to question 5: switch to the kit repository.** The steps:
1. Ask at the time, always, because the write goes to another repository.
2. On a yes, remove sensitive detail from the analysis note.
3. Run the kit repository's own `idea.intent` in a qualified kit checkout. The kit's routing sends the item to an existing kit idea or creates a new one.
4. With no qualified checkout, give a sanitized manual handoff.

**Evidence that this is nearly all there already:**
- Today's route does exactly this, with approval and no local fallback (`.openspec-kit/standards/improvement-proposals.md:22-56`; `.agents/skills/osgk-improvement-capture/SKILL.md`, steps 3 and 7 to 11).
- The draft's always-on `routing.target` › "The repository" already decides the owning repository and names the manual handoff.
- Adapter A2 maps Improvement Capture to `idea.intent`.
- Only the explicit procedure is missing; it is held as H-X1.

**Why not an external ledger or intake:**
- It would be a second way into the kit that skips the kit's own routing, duplicate check, sanitizing and approval.
- Every write to it is outward-facing.
- It creates a queue someone must drain. The kit removed a similar intake on 2026-10-21, after 30 open advisory Issues had built up and were deleted unreviewed (`openspec/changes/archive/2026-10-21-discontinue-advisory-issue-transport/proposal.md`).

**Label: (c), small.** No always-on change. Limitation: I did not check how A6b will start a session in another repository.

## Feedback Item 6: follow-ups during execution

**Verdict: agree with interrupting at the next task boundary, with three refinements.**

1. **The executor never reads the follow-up.** At each task boundary the orchestrator asks the helper one question: is anything open for this change? Workers never ask.
2. **Use the existing route.** On a yes, finish the unit, checkpoint, and take `change.execute`'s existing blocked route to `review.dispose` (`W/drafts/execute.md:64`). No new escalation path is needed.
3. **`review.dispose` decides the effect.** A follow-up that changes the plan is corrected before execution resumes. One that concerns only the delivery waits for `review.delivery`, and execution resumes. Today's kit makes the same split (`openspec/specs/change-execution/spec.md:778-792`).

- **Why interrupt:** waiting for the next review can waste a long execution run. The draft's `change.complete` guard stays as the backstop.
- **Why not mid-task:** half-done work, as the planner says.
- **Cost:** one read per task boundary. That is cheap only with one list. Under the drafted design it is a whole-repository scan each time.

**Label: (c).** It changes D9 item 3 ("each action, at its start"). Confidence: medium; I read `drafts/execute.md` only in part.

## Feedback Item 7: orphan cleanup

**Verdict: agree.**

- **The draft reads the owner's earlier answer too widely.**
  - The owner's O-b answer was that orphaned follow-ups "should be part of like a cleanup protocol, just like … dead branches … identified through normal processes" (`C/plan-review.md:972-975`).
  - The planner read this as every action's start, with a list at four approval stops (D9 item 4).
  - The owner's new comment shows the intent was narrower: cleanup moments.
- **When to identify them:** at Change Complete after the merge, when an idea closes or its sequence is realized, and in a cleanup operation.
- **Direct cancel has no home in the drafted design.** Ledgers are append-only, only a route's command commits, and the ledger that wrote the follow-up may already be archived. This requirement alone points to Feedback Item 8's list.
- **New-idea follow-ups** are shown as candidates at `idea.intent`, `idea.propose-sequence` and `change.propose`. That is one cheap listing.

**Label: (c).** Confidence: high.

## Feedback Item 8: manageability (owner question 8)

**Is the drafted in-context design manageable with a helper?** Technically yes. It is not the smallest solution, for four reasons.

1. **One follow-up's state is spread over several ledgers.**
   - It can sit in the writer's ledger, the destination's ledger and an adopter's ledger.
   - The fact `follow-ups-for` reads five kinds of entry in three places, including unmerged branches.
   - It then follows closed destinations "through as many closes as there are".
2. **The helper cannot know that it read everything.**
   - A branch that was not fetched is silently missing.
   - A follow-up on a change branch that is deleted before merge is lost with it; the drafts do not cover this case.
   - `target-creation-check`, the precedent for reading branch heads, needs an `incomplete` result and a stop. The fact has neither.
3. **Each review pass found new defects in how the states interact.** The audit of the redraft found seven, two of them material. Round 3 found another (its Review Finding 1) and two carried items.
4. **It cannot meet the new requirements without a second mechanism.** These are direct cancel, cleanup-time listing and a cheap check at task boundaries.

The root cause is that a follow-up can outlive both the target that wrote it and the target it is for, while its state is kept in their records.

**Recommendation: a minimal project follow-up list.** It is the planner's proposal, cut down.

- **Storage:** one small file per follow-up in `follow-ups/` on the `ideas` branch.
- **Contents:**
  - a one-line summary;
  - where it came from;
  - who it is for: an existing idea, an existing change, or a new idea;
  - a status: open, done or dropped, plus unconfirmed (Feedback Item 4);
  - the analysis note (Feedback Item 3).
- **No `taken` status** unless a replay shows it is needed.
- **No follow-up entries in any ledger,** and no decision vocabulary.
- **Closing a target settles what is for it.** Each follow-up is marked done, dropped in the owner's words, or re-pointed to where the content went. Nothing follows hops, and orphans become rare.
- **Nothing closes while a follow-up it raised is unconfirmed.**
- **The helper has five verbs:** add, list, done, drop, re-point. `list` filters by destination, by origin, by "new idea" and by "orphaned".

**What stays "in context", as the owner prefers:**
- The follow-up is written during the action that noticed it, by the agent that saw it.
- Its file names that origin and links the evidence in the origin's records.
- The origin's closing message lists what it raised.

**Which is easier for a helper:**

| Task | Drafted (by reference) | Project list |
|---|---|---|
| Write | a ledger entry; nothing new | one file on one branch |
| Find, at every action start | every ledger on three kinds of ref, joined | list one folder |
| Change status | a new entry in some other ledger | one field |
| Cancel | no home | one command |
| Orphans | computed on every read | one listing at cleanup |
| Knows it read everything | no | yes |

- Reads are frequent and writes are rare, so the list is easier overall.
- The repository holds about 180 archived changes since late July (`openspec/changes/archive/`). The scan set grows quickly.
- The design's own note on ledger queries is "Simple once there is one ledger" (`openspec-kit2/docs/rule-mechanics.md:107`).

**A smaller alternative I considered and do not recommend:** settle every follow-up only when its origin completes, as the roadmap's A6a text first said. It needs a write into the destination at hand-over, which is the "send" the owner removed. It also leaves follow-ups waiting for months on an idea that stays open (audit AR-1).

**To settle in the new plan:**
- **Who commits the file and when.** The action's route command is the safe choice. A helper that commits by itself would touch the always-on `routing.focus` › "Governed commits".
- **The id scheme.**
- **Publication of the `ideas` branch.**

**Label: (c).** Confidence: high on the comparison. Medium on the list's details, which are a recommendation and not a replayed design. See Review Finding 2 for the boundary it crosses.

## Feedback Item 9: smaller points

- **`routing.feedback` and another target: agree.**
  - The always-on set says "a follow-up or a switch" only for strategy (`routing.target` › "Strategy").
  - **(a) now:** one plain sentence in the `follow-ups` preamble.
  - **(b), held:** a sentence in `routing.feedback`. After the owner's rule in question 4, feedback about another target is noted and reported, and "now" is the switch. The switch probe did not test that wording.
- **`routing.working-mode` Intent: agree.** It names three modes and omits OPERATE (`routing.md:188`). **(a).**
- **"Latest admitted action": partly disagree.**
  - "Latest" means furthest along the target's workflow among the actions its records admit (`W/docs/routing-table-draft.md:7` and `:22-23`). Several actions can be admitted at once.
  - The planner's rewording loses that meaning.
  - The sentence is adopted text kept verbatim (`openspec-kit2/framework.md:979`), so rewording it is **(b)**.
  - **Recommend (a):** one clarifying sentence in the Intent or in Adapter A2. For example: "latest" is not the action run most recently and does not come from any session's history.
  - The owner's sentence is ambiguous as transcribed, so the planner should confirm which reading is meant. For a session already at work, "Entry is not progress" already says it resumes its current step.
- **New idea confirmed when written: agree.** It is folded into Feedback Item 4.
- **Session label: the planner's answer is correct.** One precision: in GOVERNED the action command writes the label, not the agent.
  - **GOVERNED:** mode and target are written at the first admission, and `action` is rewritten at each action start. Nothing changes within an action.
  - **DIRECT and OPERATE:** the agent writes the label once after the owner's yes, and again on an approved switch.
  - Sources: `session-label` › "Who writes it"; `routing.focus` › "One label".

## Feedback Item 10: how to proceed

**Verdict: agree with A (split).** It is D8's own second choice, "hold the remainder as a held item or a new idea", so it needs no waiver.

- **Why not B:**
  - This would be a fifth correction pass, after CR-R1, E1, E2 and CR-R2.
  - It replaces the mechanism D9 has just installed, changes confirmed outcome 2 again and crosses a confirmed boundary. That is more than a correction.
  - Decision A (no further live run) blocks the (b) items in this change in any case.
- **Why not C:** A6b and A1d depend on A6a. The parts outside follow-ups are reviewed stable and do not depend on how follow-ups are stored.

**Three conditions:**

1. **Record exactly what is accepted and what is set aside.** D8 bars further W corrections, so the record goes in `for-owner.md` › "Owner answers", which is that section's planned use, and in C's acceptance record. The set-aside parts are:
   - the `follow-ups` preamble;
   - the `open-items` additions;
   - `routing.follow-up-outcomes`;
   - the `follow-up` entries and their template;
   - the fact `follow-ups-for`;
   - the follow-up parts of `idea.intent` and `routing.close-with-a-trace`;
   - the `drafts/complete.md` edit;
   - held items H-R1 (in part), H-R2, H-R4, H-R6 to H-R9, H-R13 to H-R15, H-A1d-1 and H-X1;
   - Q3 and Q5 on the owner sheet.
2. **Place the new item before A6b and A1d use follow-up text.** This goes through the roadmap's own update route. Both items read "A6a's design" as input (`roadmap.md`, A6b Inputs and A1d Outcome).
3. **Change Complete reports honestly.** Confirmed outcomes 2 and 4, and their replays, are drafted and set aside, not accepted. Carried items C3-1 and C3-4 become moot. C3-2 moves to the new change.

**Scope of the new change:** Feedback Items 3 to 8, the wording in Items 1, 2 and 9, replays on the new text, and the (b) sentences.

## Review Finding 1: the planner's list of always-on changes is incomplete

- **Claim:** the Part B item 9 caveat names two always-on changes. A third sentence is hit three times.
- **Affected surface:** `routing.primary-idea-first` › "The other sides" (`routing.md:319`; `run-3/rules.md:108`).
- **Evidence:** it says "Raise each with 'later or now?'" (Feedback Item 4), "when the line reaches it" (Feedback Item 2) and "carries it out" (carried item C3-2).
- **Suggested remedy:**
  - Redraft that paragraph once, in the new change.
  - The owner decides between one live run there and a hold with H-A4b-3. A live run on the revised always-on set could also settle H-A4b-3 and H-A4b-4.
- **Confidence:** high.

## Review Finding 2: the project list crosses a confirmed boundary that the planner's cost line does not name

- **Claim:** the planner names one cost, that the list is no longer "inside a target's own records". There is a second.
- **Evidence:**
  - `C/confirmed-meaning.md`, "Not done": "no engine, store or index".
  - `roadmap.md`, A6a Boundaries: "No new engine, store or state machine".
  - H-A1d-1 cites the same boundary.
  - The list also replaces the owner's CR-R2 decision 1, follow-ups by reference.
- **My view:** the list is a set of primary records, like `ideas/`, and not an index. Its status field is a small state. The drafted design already has a larger one, spread across ledgers (six `outcome` values and a derived join).
- **Suggested remedy:** put both departures to the owner explicitly in the new change's confirmed meaning.
- **Confidence:** high on the texts.

## Review Finding 3: a split leaves set-aside text where A6b and A1d will read it

- **Claim:** after option A, `W/drafts/routing.md` still holds the follow-up text unmarked, and D8 bars a W correction.
- **Evidence:** D8, "No further correction cycle runs in this change"; round 3 Stage 2, Feedback Item 6 ("the last-cycle rule bars a W edit now"); H-A1d-1 asks A1d to name a helper for the set-aside fact.
- **Why it matters:** the earlier review warned of this risk for a separate change (its Feedback Item 14).
- **Suggested remedy:** conditions 1 and 2 of Feedback Item 10.
- **Confidence:** high.

## Documentation, reviewed separately

- **The plan:** the Documentation Plan's CR-R2 bullet was met, as round 3 found.
- **The actual surfaces:** the owner is the intended reader of the drafts and the sheet, and could not follow five passages. That is a comprehension defect in the delivered text, whatever the plan says.

## Limitations

- **No shell or git.** I could not confirm:
  - that the worktree is at `7f48332f`;
  - the commit chain;
  - byte identity;
  - the pre-integration record;
  - any check output.
- **Delivery diff:** I read only its file list.
- **Not read:** `audit.md`, `progress.md`, `STATUS.md`, `held-rows.md`, `tasks.md`, `proposal.md`, `drafts/review.md` and `drafts/complete.md`.
- **Read only in part:**
  - `plan-review.md` (the O-a to O-e passages);
  - `drafts/execute.md` (the search tool cut long lines);
  - `routing.mapping.md` (from line 180).
- **The project list is a recommendation, not a tested design.** I ran no replay on it. I did not verify how a change session writes to the `ideas` branch, or what A6b will provide for sessions in another repository.
- **The kit's own repository was not inspected.** Question 5 rests on this repository's copy of the kit rules.
- **The archive count** (about 180) is from a directory listing, counted by hand.
- **The owner's words** were taken from the packet as transcribed. The "latest admitted action" comment is ambiguous, and I gave both readings.
- **The packet copy matches.** I compared `C/evidence/2026-11-16-cr3-owner-comments-packet.md` with the supplied feedback, and they are the same.
- **No action taken.** I made no disposition, authorization, routing, edit, record, staging or checkpoint, and I do not infer Human Acceptance.