# Stage 1 result: Change Review round 2 findings and owner follow-up feedback

**Overall.** CR5 to CR7 are correctly assessed. The replays hold on my reading, with one gap and less rigour than the plan asked for. The owner's simplification is sound at its core, which is replacing the copy with a read across ledgers. The planner's restatement of it leaves several things undefined, and I do not recommend point 3 (approve each line when written) as stated. A correction inside this change is the right route, but its scope and its "no live test" premise need tightening.

**Common to every item.**
- Source: the owner-requested review file (2026-11-16). Feedback Items carry the owner's and planner's input; Review Findings are my own.
- Target: delivery `79343dd3`, review record `6cb42c18`, base `2a15af7a`.
- Permission: review only. Nothing here grants a correction, a waiver or a plan change.

## A. Round 2 findings

**Feedback Item 1 (CR5). Agree.**
- **Evidence:** the skill makes a mismatched record unresolved unless the owner waives it (`osgk-change-review/SKILL.md:364-371`). `matchesCheckpoint` excludes only `evidence.md` (`.openspec-kit/lib/integration-check.mjs:321-335`). "Waived, never passed" is the override rule (`workflow-rules.md:184-185`).
- **Missed cause:** task 7.4 contains the check, so ticking it afterwards changes `tasks.md`. This recurs unless the next final task ticks first and then runs the check.
- **Missed consequence:** if the correction in C goes ahead, a new checkpoint needs a new record and the waiver is moot. Ask for it only if the owner accepts the current drafts.
- **Confidence:** medium. I could not run git or confirm that no test reads `tasks.md`.

**Feedback Item 2 (CR6). Agree it is minor; disagree with "no correction" if the mapping is edited anyway.**
- **Evidence:** `routing.mapping.md:303-315` lists O1 to O9 only.
- **Also stale:** the mapping's opening paragraph names only R1's updates, not E1's or CR-R1's.
- **Suggested fix:** add O10 and update the opening in the same Execute pass.

**Feedback Item 3 (CR7). Agree.** Three more stale sentences of the same kind in `for-owner.md` were not noted:
- the S3r2 section's "returns to the planner (task 7.2, design D8)";
- "Q10 is new. 'What you are asked' above does not list it yet";
- N7, "The live check decides whether it is adopted".

They are nonblocking because "What you are asked" is current. Fix them if the sheet is rewritten.

**Feedback Item 4 (replays). Agree with the passes, with two reservations.**
- **Gap in (c).** The planner says the disposition gives the received closing line an outcome.
  - The template's four outcomes (start now, start after closing, sent, dropped) do not fit a line that the close itself carries out.
  - `open-items` resolves such a line by "applied" in a review entry, but the route elsewhere route writes only the disposition entry (`routing.md`, `idea.intent` Routes; H-R1).
  - So where "applied" is recorded is unstated. It is minor, and it is the same two-vocabulary problem C must settle.
- **Thinner than planned.** Design D6 and the Evidence row require real subjects, the "later or now?" step and an empty-cell case. Round 2's replays have none of these.
  - The planner ran them in its own session and recorded them in `findings.md`, though round 1 said `evidence.md`.
  - "Replaces S2's pass" therefore overstates. It is S2's real-subject replay on S1's text plus a planner walk-through of the final text.
- **Limitation:** replay (a) rests on held text (H-R7, H-R8), not drafted items.
- **Suggested fix:** state the verdict with that limitation, or rerun the replays as Review Finding 3 describes.

## B. Owner points

**Feedback Item 5 (B1). The planner's reading is right.**
- **Evidence:** `open-items` holds only lines "sent to this idea", and the follow-up template's destination is `new idea | idea <slug>`.
- **Missed:** delivered H-R10 already has `review.dispose` write a follow-up "addressed to" the other target, which, as far as I could read it, can be a change. Change destinations are needed even without C.

**Feedback Item 6 (B2).** The description of the draft is right. The conclusion is assessed in Feedback Item 13.

**Feedback Item 7 (B3). Agree with a sentence, but three things are missing.**
- **No carrier for an existing idea.** Outside GOVERNED there is no ledger to hold a line, and the draft offers only "approve and leave for now".
- **Which repository.** A kit defect goes to the kit's repository (`routing.target` › "The repository"). Neither design carries a line across repositories.
- **The project's own capture** is already "the operation follows its own procedures" in `routing.working-mode` › OPERATE. Cite it rather than restate it.

The preamble is not in the always-on set, so this does not touch the live result.

**Feedback Item 8 (B4). The owner's later view is right for the line itself.** Its status can be read from the destination's record. But "the sender is never updated" is too strong. The sender must still record:
- a drop (confirmed meaning: "Drop: recorded, with the owner's yes");
- its own close (the trace table's "Other open items", where any empty cell keeps the idea open).

**Suggested fix:** say "the sender records only the owner's decision; it is not updated when the destination acts".

**Feedback Item 9 (B5). Right but incomplete.**
- `routing.target` › "Overlapping targets" already has the owner "sequence, combine or separate", and "Strategy" sends strategy to an idea with a sequence. What is missing is the agent's recommendation and the wider trigger of a common purpose.
- Consolidating N ideas means N-1 trace tables, and the recommendation should say so.
- Moving an active change under a new sequence is defined nowhere: the origin entry is append-only, and `sequence.item-status` reads it. Hold that part.
- Where the sentence is placed matters for the live result (Review Finding 1).

**Feedback Item 10 (B6). The facts are right** (`routing.md:539`; `rule-mechanics.md:81,85,124`). Three corrections:
- **The 6/6 miss is narrower than stated.** It was the DIRECT runs on the full set only; the switch and unlabelled runs re-read (`results.md:264`). Three of the six had the label line injected and still missed. The live check does not support a per-turn label as the remedy; the owner's v1 experience is the evidence.
- **"A footer rendered each turn" merges three mechanisms:**
  - a line the agent writes in each reply, which is v1's footer (`agents-block.md:37`);
  - a harness display, which the model never sees;
  - a harness injection, which is the reserve reminder that outcome 6 and D8 keep in reserve.
- **Earlier decision M4 cut footers** (`execute.mapping.md` D6; held row R393).

**Suggested fix:** one owner question and a held item, with no adapter item or design in this pass. An agent-written line would be a new always-on rule and need live proof, held with H-A4b-3.

## C. The simplification

**Feedback Item 11 (C1). Sound at its core.**
- One read replaces the copy and its three writers.
- It also makes Q7, D10 and H-R14 unnecessary, which the planner did not list.
- There is precedent for the read: `target-creation-check` reads every branch head, and `rule-mechanics.md` already lists H9, "Ledger query".

Undefined or broken in the restatement:
1. **The closing rule.** "Open until the destination dispositions it" cannot coexist with "nothing closes while a follow-up lacks an outcome". Say what the sender needs per line at close. I recommend the owner's decision (leave for its destination, start, or drop), recorded in the closing entry. That renames "sent"; it does not remove it.
2. **Where the read looks.** Change ledgers sit on unmerged branches until archive. Either the read covers them or such lines surface only after merge. A line's identity must also survive the folder's move at archive.
3. **Which actions collect.** "Any action" includes workers and `review.dispose`.
   - A line that touches an executing change's plan should go through `review.dispose`, as owner feedback does (`routing.feedback` › "During execution").
   - `change.complete` needs a new guard for incoming lines, so H-R8 grows as well as shrinks.
4. **"Like a finding".** The draft says "input, not a finding to apply", because nobody verified it. Keep the verification at the destination, under its own approval.
5. **Unreachable lines.** The cases are a withdrawn idea, an idea superseded by several, an archived change, a new idea never created, a renamed target and another repository. No action ever starts on these, so "return to the owner" needs a named place, for example with `project.inventory` at `idea.intent`'s start.
6. **The owner of the fact.** A6b designs sessions, not facts. Define the fact in this draft; A1d names the helper. It must be derived on each read, because a stored index breaks "Not done: no engine, store or index".
7. **Outside GOVERNED.** There is no ledger to hold the line (Feedback Item 7).

**Feedback Item 12 (C2). It does not replace Q8; it restates Q5 and Q8.**
- "One yes" cannot approve an intent the owner has not seen (`routing.entry-action` › "Direction that is also an approval").
- `idea.intent` still runs after the archive, the owner can still decline there, and the archived change cannot record the drop.
- **What closes Q8:** ask "create idea X?" at the acceptance stop, so a no is a recorded drop, and give unreachable lines a surface (Item 11.5).
- **Also define the match.** The lines say `new idea "<working name>"` and cannot be edited. The intent's links are the match, and creation should count as the lines' disposition.

**Feedback Item 13 (C3). Not right as stated.**
- It contradicts confirmed outcome 2 ("without approval"), which the planner's Change Update does not name.
- Workers, an unattended executor and `review.dispose` have no owner stop. The line is lost or the work stops.
- An approval has no default, so "later" stops being a non-blocking answer.
- It adds a second approval to the one the destination's disposition already needs.
- "Like findings or feedback" points the other way: those are written freely and dispositioned later.
- A line refused at write time leaves no record, while the confirmed meaning says a drop is recorded.

**Recommended instead:**
- Keep writing without approval.
- The owner decides each line once, at raise time when present or at the next stop's list.
- A line surfaces elsewhere only after that decision.
- This is the same number of owner decisions as today. The simplification removes the copy, not the decision.

If the owner prefers no gate at all, lines surface as written and the destination's disposition is the only approval. That is cheaper, but the owner first sees each line out of context.

## Route and scope

**Feedback Item 14. Agree with a correction inside this change.**
- Deferring to A4b is not available: its boundary is "Adoption only, with no new design" (`roadmap.md`, A4b).
- A separate change is heavier, and it would leave A6b and A1d building on text the owner has already set aside.
- The plan must show before and after for each clause of outcomes 2 and 4, and for replay (a)'s wording, as `planning-and-exploration.md:165` onward requires.
- A new drafting launch needs the effect envelope and an owner-approved task file.
- This is the fourth correction cycle. Set a terminal rule, as E2 did for live runs.
- **Proportionate scope:**
  - Keep: the read across ledgers, change destinations, the destination's dispositions, the closing rule, new-idea handling, the surface for unreachable lines, the OPERATE sentence, and the CR6 and CR7 fixes.
  - Hold: the footer, the re-parenting of active changes, and approval at write until the owner has seen its costs.

**Review Finding 1. "No live test" holds only if no always-on Statement changes.**
- **Evidence:** `routing.md:9` defines the tested set: the Statements of the seven `Applies: always` rules, the `session-label` Definition and the reminder's status line.
- **Three proposed edits would touch it:**
  - the consolidation sentence, if placed in `routing.target` or `routing.primary-idea-first`;
  - the "addressed to the idea it affects" wording in `routing.primary-idea-first` › "The other sides";
  - an agent-written footer.
- **Why it matters:** decision A made 3r2 the last live run, so a changed Statement would be adopted untested.
- **Suggested fix:** keep those Statements byte-identical and prove it by re-extraction against `run-3/rules.md`, or restate the Evidence row's limitation with the owner's agreement.
- **Confidence:** high on the set; medium on which edits the drafter would actually need.

**Review Finding 2. The Execute list omits surfaces that hard-code "send".**
- **Claim:** the planner lists `routing.md`, the mapping, the held rows and `for-owner.md`. More surfaces carry the send mechanism.
- **Evidence:**
  - `drafts/complete.md`: the delivered `record-completion` paragraph says "sent to its target, naming the destination idea, or the new idea still to be created", and the closing message lists "each follow-up sent to its target".
  - `C/design.md`: D5.2, D5.3 ("accept lines from another idea"), D5.5, D6's replay (a) and the Evidence row.
  - `confirmed-meaning.md`, Sittings: replay (a) is defined as "a follow-up sent to an existing idea".
  - `routing.primary-idea-first` › Intent: CR4's pointer clause describes a copy that would no longer exist.
  - `routing.close-with-a-trace` › "Primary first, then close", and the "Other open items" template.
  - The mapping's departures D4, D7, D8 and D10, its "Confirmed meaning, part by part" row 4, and gap settlements 5 and 6.
  - `STATUS.md`.
- **Suggested fix:** name each in the Change Update and the task file. Mark Q3, Q5, Q7 and Q8 on the sheet as changed or withdrawn, keeping their numbers.
- **Confidence:** high for the passages quoted; I did not read `STATUS.md` or `proposal.md`.

**Review Finding 3. Round 3's proof and independence are not planned.**
- **Claim:** "replays rerun" does not cover the new behaviour, and the planner would be replaying its own restatement.
- **Evidence:** round 2 ran context-integrated; the replays (a) to (c) test only an idea destination reached by a send. Round 3 is the last inside the round limit (`osgk-change-review/SKILL.md:276`).
- **Suggested fix:**
  - Add replay cases for a line naming an active change, a destination that has closed, a line no action will reach, a declined new idea and a drop at the destination.
  - Run them on real subjects, with the "later or now?" step and the empty-cell case, as D6 requires.
  - Ask the owner whether the follow-up rewrite is "effectively new" coverage, so that Stage 1 runs isolated.
- **Confidence:** medium. Whether the rewrite counts as effectively new is the owner's call.

**Review Finding 4. Work held for A4b already strains its boundary.**
- **Claim:** H-A4b-3 asks A4b to prove a wording live, and H-A4b-4 asks it to "make the write show the label it replaces". A4b is bounded to "adoption only, with no new design", and its real-use proof names no live check.
- **Why it matters:** more items held for A4b (the footer, any untested Statement) would deepen the mismatch.
- **Suggested fix:** carry it to the roadmap reconciliation at completion, or move the design part to A6b, which H-A4b-4 already names.
- **Confidence:** medium. I read the A6a, A6b, A1d and A4b items only.

## Answers to the five questions

1. **CR5 to CR7 and the replays:** correctly assessed, with the additions in Feedback Items 1 to 4. The replay verdict should carry its limitation.
2. **B and C:** the planner's assessments of the draft are accurate. The simplification is sound but incomplete on the closing rule, where the read looks, which actions collect, unreachable lines and the new idea (Feedback Items 11 and 12). It leaves the trace table's "Other open items" and the change-complete guard to be restated, and it leaves workers' returns unchanged unless point 3 is adopted.
3. **Point 3:** not as stated. It costs lost lines or stopped work wherever no owner is present, and a blocking question where "later" was free (Feedback Item 13).
4. **Route:** a correction in this change is right; A4b cannot take it. Trim the scope as Feedback Item 14 lists.
5. **Missed:** Review Findings 1 to 4, the H-R10 inconsistency (Feedback Item 5), the cross-repository case (Feedback Item 7) and the moot waiver (Feedback Item 1).

## Limitations

- **No git or command access.** I could not verify the tree difference behind CR5, the commits named, the `matchesCheckpoint` result or any check output. I could not confirm that the worktree I read equals `6cb42c18`; its `findings.md` does contain round 2.
- **Partial reads.**
  - Of the delivery diff, I read only the `complete.md` hunk and otherwise relied on the worktree files.
  - I did not read `held-rows.md` in full, `audit.md`, `progress.md`, `STATUS.md`, `proposal.md`, the live-check transcripts, or `results.md` beyond the re-read passage.
- **Truncated lines.** The search tool cut long lines in `framework.md` and `drafts/review.md`. I saw H-R10's `correction-reach` context only through the mapping's quotation.
- **Roadmaps.** I did not read the runtime roadmap or the owner-configured-models roadmap, so I cannot say which item owns "automatic status".
- **Replays.** I retraced them by reading the rule text. I did not run them on real subjects.
- **Owner's words.** I took the owner's quoted words and the planner's restatement from the feedback file as given. The restatement is not yet approved, so my comments on it concern a proposal, not confirmed meaning.
- **Tests.** I did not inspect the 153 tests behind the pre-integration check.

OSGK-REVIEW-RESULT>>>
