# Change Review: design-planner-session-and-launches

## Round 1 (2026-11-16)

### Preflight

- **Entry:** automatic. Change Execute's second session returned its
  delivery packet to this planner session at `d141cde7` ("Execute
  delivery complete at d141cde7: F3 applied; tasks 5.2 to 6.4 done
  (17/17)"). Provenance: `automatic`.
- **Placement:** branch `change/design-planner-session-and-launches`; base
  `137ebaa3`; delivered tip `d141cde7`; worktree clean. Governance frame
  unchanged. `main` is at `8b457c73`, ahead of the base through other
  work.
- **State:** `openspec status` reports the change complete; the apply
  instructions report 17 of 17 tasks done, `all_done`;
  `openspec validate --strict` passes.
- **Plan:** stable at `aef93267` (`C/plan-review.md`, "Execute escalation:
  SA-4 not fixed (design D8)", "Result").
- **Count:** round 1. There is no earlier Change Review record.
- **Coverage:** `new`, the first complete delivery. **Rigor:** Focused.
  **Stage 1:** isolated and read-only, as the rule for an automatic `new`
  delivery requires.
- **Review baseline for the delivery diff:** `1aaac999`, the last
  checkpoint before Change Execute first started. From there to
  `d141cde7`, 24 files changed: the delivery under
  `roadmaps/action-framework-conversion/workspace/`, the change's
  evidence, and the plan corrections made on the way.

### Stage 1 (isolated, read-only)

- **Command:** `node .openspec-kit/bin/session-handoff.mjs start --kind
  change --coverage new --round 1 --baseline 1aaac999…`, with no feedback
  file. A first call without `--baseline` was refused
  (`review-identity-missing`) before any session started; it also named
  a feedback file, which was dropped because the packet carries owner
  feedback only.
- **Selection:** role `change-reviewer`, default tier,
  `claude-bridge/claude-opus-5-5` at high, from the change's
  `model-roles.yaml`; setting `ask-on-escalation`, so no question was
  asked. Observed pair: the same, provider `pi-reviewer`.
- **Helper result:** `completed` (`review-collected`); one attempt;
  session `05ef5a58-8177-40c6-bed1-44e97eb9685d`; cleanup done; post-check
  `completed`. Its stated limitation: "Cannot detect pushes, writes
  outside the reviewed worktree, or changes to other branches, worktrees
  or the stash."
- **Usability:** usable. The result has no flags and no validation
  problem. Its own limitations are kept below: it had no shell, read
  parts of the working records only, and relied on the audit for the
  rules that the corrections after the audit did not touch. Stage 2
  repeats the mechanical checks itself (`C/evidence.md`, "Change Review
  round 1").
- **Result:** four findings, kept word for word at the end of this
  round.

### Stage 2

Each finding was checked against the files before it was sorted.

**Review Finding 1: the authority for the last change of meaning and
for the fifth work session was inferred.** Accepted, in two of its three
parts.

- *The fifth work session.* True. The planner told the owner that the
  choice of A or B would also start the fix session unless the owner
  said "hold". The owner chose A and did not say "hold". The planner
  recorded that as the owner's yes. The owner was told beforehand, but
  an opt-out is not the explicit yes that an effect outside the approved
  envelope needs. The session has run and cannot be undone. **Response:**
  the owner is asked plainly to confirm it. Until then the record reads
  "taken from an opt-out; confirmation asked", and not "approved".
- *The changed meaning.* True. After the owner's last message the
  planner wrote "Confirmed correction" and went on, saying that the
  owner could change the reading at acceptance. The planning standard
  requires a stop for exact confirmation before a change of protected
  meaning is written in. **Response:** the corrected meaning and each of
  the planner's readings are put to the owner now, before and after,
  for an explicit yes or a revision.
- *The coverage of the four corrections.* Not accepted. Each correction
  added to the result or corrected one line of it. None replaced the
  result or its framing, and the rule says that an owner-approved change
  of meaning does not by itself make a correction effectively new. The
  concern behind the point is real: the text written after the audit
  had no independent reader. This isolated review was that reader, and
  Findings 2 and 3 are what it found there.

**Review Finding 2: keeping the planner session in the main checkout
leaves consequences unresolved.** Accepted for (a); accepted in part for
(b).

- *(a) The main checkout falls behind.* True, and the delivery says so
  itself: the mapping's "Held for others" ("The local default branch,
  when the integration runs from the primary checkout") and the owner's
  sheet ("One consequence to know"). F3 left the choice to A4b, because
  either way changes an adopted safety clause that the owner's answers
  do not name. That was the right restraint. The reporting was wrong:
  F3 reported no point as not applied, and the sheet says "No question
  is open". Design D8 sends such a point to the planner. A4b adopts text
  and cannot decide this. **Response:** a decision with a
  recommendation, then the text. It needs a sitting, so it is a
  possible plan change.
- *(b) Many sessions share one checkout.* True in part. The adopted
  framework already has the planning actions write a change's records on
  the default branch, in the primary checkout, until execution starts
  (`openspec-kit2/framework.md`, `change.propose`, step 6; draft rule
  `sessions.planner-session`, "A change's commands run in its
  worktree"). So several sessions in the main checkout are not new with
  this change. What the owner's answer adds is that the integration and
  the cleanup also run there, and that a change's planner session stays
  there. No rule or held item says what holds when two sessions stage or
  commit there at once, or when the integration finds another session's
  unsaved work. **Response:** a held item for A4b, with the cases named.
  It needs a sitting too.

**Review Finding 3: the statements of what the owner must still do are
inaccurate.** Accepted.

- *The owner's sheet.* "What the design still asks of you" leaves out
  three things that the sheet says elsewhere: bringing the main
  checkout's default branch up to date; archiving a finished workspace
  by hand until that is proven; and the change's folder being kept if
  the fallback for the layout holds. **Response:** correct the list. A
  sitting wrote the sheet, so a sitting corrects it.
- *The proposal.* Its "Why", "What Changes" item 4, "Outcome and burden"
  and "Pending real-use proof" still describe the kit without Paseo and
  only two adapter tables. The design's Context was marked as corrected,
  and the proposal was not. **Response:** before-and-after notes in the
  proposal. That is a plan correction, through Change Update.

**Review Finding 4: the departure affects other roadmaps, and nothing
routes it to them.** Accepted in part.

- True: the held note and departure D7 name the roadmap sentences, and
  no route. The planner's advice to update the roadmap before the
  runtime builds its session work was given to the owner twice and is
  not in the delivery.
- This change may not edit a roadmap. **Response:** the proposal's
  "Impact" and the held note name the route: a Roadmap Develop update,
  which the owner starts, for this roadmap, the runtime roadmap and
  item 7 of the owner-configured models roadmap. The planner recommends
  it to the owner as the next action after this change. It is not a
  delivery correction of its own.

**Two smaller points the reviewer noted and did not raise.** S1's one
wrong sentence about `changedPaths` in `progress.md`, known since S1,
and the stale "Next." line of the A6b section of `W/STATUS.md`. Both are
nonblocking. A sitting that runs for the points above corrects them.

**The mechanical checks,** which the reviewer could not run, were
repeated by this session and pass (`C/evidence.md`, "Change Review round
1"). The pre-integration record matches the delivered checkpoint, and
`.osgk/integration-check.yaml` is unchanged since the base.

**`skip_specs`.** Holds. The delivery is workspace draft text and held
text. No accepted requirement or scenario is changed, and there are no
delta files.

**Result of round 1: not stable.** Findings 1 to 4 are accepted in
whole or in part. Human Acceptance is not opened.

### Route

- The responses need two owner confirmations (Finding 1), one owner
  decision (Finding 2 (a)), text that only a sitting may write (Findings
  2 and 3, the sheet), and plan text (Findings 3 and 4, the proposal).
  A further sitting is a sixth work session, outside the envelope of
  five. So this is a **possible plan change**, and it continues in Plan
  Review Stage 2 in this planner session (`C/plan-review.md`, "Change
  Review round 1: possible plan change").
- The route from there is Change Update, Plan Review, Change Execute,
  and back to this Change Review as round 2, which is `bounded`.
- No correction was made in this round. This record and its evidence
  entry are the only writes.

### Stage 1 result as returned

### Change Review Stage 1 (isolated): design-planner-session-and-launches

- **Target:** `change/design-planner-session-and-launches@d141cde7`, compared with baseline `1aaac999`.
- **Mode:** read-only and advisory. No findings are dispositioned here, nothing is routed and nothing is written.
- **What was read:** `C/proposal.md`, `C/design.md`, `C/tasks.md`, `C/evidence.md`, and the two Execute escalation sections of `C/plan-review.md`. In the workspace: `W/drafts/sessions.md` in full; parts of `W/drafts/sessions.mapping.md` (the head, H-S4 to H-S10, the clause tables, Departures, Held for others and the held note); `W/conversion/sessions/for-owner.md` in full; and the A6b section of `W/STATUS.md`. Kit sources were read where a claim depended on them.

**Overall.** The sittings ran as recorded. Each launch, check and archive is evidenced. The owner's messages are kept word for word. The rule text names no harness. Four material problems remain, and three of them are in F3's text, which no audit covered.

#### Review Finding 1: The authority for the last protected-meaning change and for the fifth work session was inferred

- **Source:** Stage 1.
- **Target:** `C/plan-review.md`, "Execute escalation: SA-4 not fixed (design D8)", from "Owner's choice: A, with a requirement" to "Result". Also task 5.2.
- **Claim:** two things were recorded as owner approvals without an explicit approval:
  - **The fifth work session (F3).** The planner first wrote that the fifth session would be "asked once more, alone". It then folded that question into the A/B choice as an opt-out ("Add 'hold' if you don't want it started yet"). The owner's reply was "sounds like A is the best option", with no "hold". The planner recorded that as "the owner's yes to the fifth work session". F3 lay outside the approved envelope of four sessions.
  - **The changed meaning.** The "Confirmed correction" was written after the owner's last message and was never shown back for exact confirmation. It includes the planner's five-point reading, the L1 to L7 layout, the rows and clauses placed again, and the new wording of the confirmed-meaning line. The kit requires "Stop for exact confirmation or revision" (`.openspec-kit/standards/planning-and-exploration.md`, about line 227). By contrast, the early-read correction did get an explicit "approve".
- **Combined effect of the corrections:** four corrections in a row, each reviewed `bounded` and context-integrated by the same planner session that wrote it, and each "No defect was found". Together they:
  - reverse a roadmap principle ("After cutover the kit does not use Paseo");
  - change one line of the confirmed meaning;
  - enlarge the effect envelope.

  Calling them `bounded` meant the owner was never asked whether they were `effectively new`.
- **Evidence:** the plan-review lines quoted above; `C/evidence.md` 5.2 ("Prerequisite"); design D5 point 5 ("The planner reads all of it as the five points").
- **Confidence:** medium. The record is transparent. The planner's answer did describe option A, including the roadmap sentence it would replace, so the owner was informed in substance.
- **Suggested remedy:** Stage 2 decides. One option is an explicit ratification at Human Acceptance 1 that names:
  - the corrected confirmed-meaning line;
  - the planner's readings that are now part of the meaning;
  - the fifth work session, which has already run.
- **Permission:** none supplied. This preserves the owner's authority over protected meaning and the envelope.

#### Review Finding 2: Keeping the planner session in the main checkout leaves consequences unresolved, and no one owns the decision

- **Source:** Stage 1.
- **Target:** F3's text at `4c3ea0c6`: `W/drafts/sessions.md` (`sessions.planner-session`, `sessions.cleanup` › "From where"); H-S10 clause 2; mapping › "Held for others", "The local default branch…"; `for-owner.md` line 78.
- **Claim (a), the main checkout falls behind.** After every integration, the main checkout's own default branch is left behind. `branch-cleanup` fast-forwards a checkout only when it is "not the caller", and under the owner's answer on N2 the caller is the main checkout. The mapping itself says "Every planner session works in that checkout, so it should not stay behind." F3 did not choose a fix and held the point for A4b and the runtime. Yet F3 reported "No point is 'not applied'", and the sheet says "No question is open". Design D8 sends an answer F3 cannot apply to the planner.
- **Claim (b), many sessions share one checkout.** Under N2, these all work in the one main checkout, on the default branch, for as long as their targets last:
  - the planner session of every open idea and change;
  - the workers of every idea;
  - every integration and cleanup.

  No rule or held item covers concurrent edits, staging or commits, or an integration in a shared and possibly dirty checkout. A search of the drafts and working records found nothing on this.
- **Proof gap:** the audit's replays ran before F3. Automated Evidence 5 rests on F3's own reading of replays (c) and (e).
- **Confidence:** high for (a), which the change documents itself. Medium for (b): planning writes on the default branch may already exist in adopted text, and I did not verify that fully.
- **Suggested remedy:** Stage 2 routes (a) as a decision with a recommendation. The mapping names two options: `integrate` advances the main checkout, or the clause allows the caller's own clean checkout to be fast-forwarded. Record (b) as a design gap or held item. At minimum, show both on the sheet as open rather than "No question is open".
- **Permission:** none.

#### Review Finding 3: The owner-facing statements of what the owner must still do are inaccurate

- **Source:** Stage 1.
- **Target:** `W/conversion/sessions/for-owner.md`, "What the design still asks of you"; `C/proposal.md`, "Why", "What Changes" item 4, "Outcome and burden" and "Pending real-use proof".
- **Claim, the owner's sheet:** its own list of remaining owner tasks leaves out manual steps that the sheet states elsewhere:
  - updating the main checkout's default branch (line 78);
  - archiving finished workspaces in Paseo themselves, until L7 is proven ("Two parts are not yet proven");
  - worktrees kept after integration, as today, if the L4 fallback holds.
- **Claim, the proposal:** it still says:
  - "The owner wants no Paseo after cutover";
  - that the owner starts sessions "opened from the harness's own session list by its label";
  - that removing "branches, worktrees or sessions by hand" must not come back to the owner.

  It also describes only Pi and Claude Code adapter tables, and lists only Pi's unproven limits. The design's Context paragraph was marked as corrected; the proposal was not. Human Acceptance 1 is based on these artifacts.
- **Confidence:** high.
- **Suggested remedy:** correct the sheet's list. That text was written by a sitting, so the route is Stage 2's to choose. Give the stale proposal passages before/after notes.
- **Permission:** none.

#### Review Finding 4: The strategic departure D7 affects other roadmaps, and nothing routes it to them

- **Source:** Stage 1.
- **Target:** mapping, departure D7, "Held for others" and the held note; `C/proposal.md`, "Impact".
- **Claim:** keeping Paseo as an adapter changes what other plans depend on:
  - the runtime roadmap's check that no launch uses Paseo;
  - the control panel, item 7 of `owner-configured-models-toward-automated-lifecycle-handoffs`;
  - the A6b item's line "Pi as the only adapter designed in full".

  The only planned reconciliation is this roadmap's own text at Change Complete. The runtime roadmap and item 7 get a held note but no named route or action. The planner's earlier advice to update the roadmap "before the runtime builds its session work" was dropped along with the withdrawn "layer on top" reading. Later items (A4b, the runtime) could build against outdated strategy.
- **Confidence:** medium.
- **Suggested remedy:** Stage 2 routes this through the Roadmaps ownership routes, separate from change-layer corrections.
- **Permission:** none.

#### Limitations

- I had no shell. I ran no `git`, `node`, `openspec` or `paseo` command, so I did not rerun:
  - `--check` or `--drafts-problems`;
  - `check-framework.mjs` or `check-server.mjs`;
  - `openspec validate --strict`, the practice archive or the pre-integration check.

  I also did not verify commit ids, commit messages, branch-scoped `git diff --name-only` results, or whitespace. I assumed the worktree files match `d141cde7`, and used them in place of reading the whole delivery diff.
- I did not open Pi's documentation locators; the evidence reports 61 resolved. I did not check Paseo's help text or its server code (`create-agent/intent.js`). I did not check host claims such as the 120 workspaces; plan-review also cites 16 in another place.
- I checked these "proven by today's kit" claims in the Paseo table against the kit, and each is consistent with it:
  - `paseo stop` and `paseo archive`;
  - `paseo agent update --label`;
  - `paseo agent detach` and `ParentAgentId`;
  - `paseo logs --filter text`.
- Not read in full:
  - `audit.md`, `progress.md`, `drift.md`, `rows.md`, `mentions.md` and `sources.md`;
  - held items H-S11 to H-S30 and the C3 clause tables;
  - the route table and H-S30's considerations;
  - the sitting task files and `confirmed-meaning.md`;
  - Plan Review rounds 1 to 3 and the early-read escalation's sorting.
- Compared the owner messages by eye only, not byte for byte.
- I did not assess the A6b rules other than the N2 and Paseo text against the 34 rows or the ledger samples. I relied on the audit for those.
- I did not verify that planning writes on the default branch in the main checkout already exist in adopted text, which bears on Finding 2(b).
- Two non-material items are not raised: S1's known wrong sentence about `changedPaths` in `progress.md` is still there, and the STATUS "Next." line is stale.

## Owner's answer after round 1 (2026-11-16)

The owner answered the four points that the planner put to them with
"approve." The words, what they confirm, the correction and the stable
plan are in `C/plan-review.md`, "Change Review round 1: possible plan
change". Review Finding 1 is closed by that explicit answer: the
meaning as corrected after the audit and the fifth work session now
read "confirmed by the owner", and the sixth work session was approved
before it ran.

## Round 2 (2026-11-16)

### Preflight

- **Entry:** automatic. Change Execute's third session returned its
  delivery at `cbe724a7` ("Delivery for Change Review round 2
  (bounded)"). Provenance: `automatic`.
- **Placement:** branch `change/design-planner-session-and-launches`; base
  `137ebaa3`; delivered tip `cbe724a7`; worktree clean. Governance frame
  unchanged.
- **State:** the apply instructions report 20 of 20 tasks done,
  `all_done`; `openspec validate --strict` passes.
- **Plan:** stable at `ac74e31a`.
- **Count:** round 2. It is the first round after the owner's approval
  of the correction, so it starts a new count.
- **Coverage:** `bounded`: a delivery returned after a review
  correction. **Rigor:** Focused. **Stage 1:** context-integrated, in
  this session; no helper call.
- **Review baseline:** `d141cde7`, the delivery that round 1 reviewed.
  Since then the delivery changed in three commits: `e7176e33` (F4),
  `d8af6996` and `cbe724a7` (the orchestrator's records). Paths: the
  two draft files, the owner's sheet, `progress.md`, the A6b section of
  `W/STATUS.md`, and the change's `tasks.md`, `evidence.md` and one
  evidence file. Nothing else.

### Stage 1 (context-integrated)

The whole diff of F4 was read, with the passages around it, against
design D5, "After Change Review round 1".

- **A and B (the owner's confirmations).** Applied. The owner's sheet
  has a part "What changed after the review of the delivery"; it
  records both confirmations, shows the layout as confirmed, and keeps
  as readings only what the owner did not confirm. Message 12 is under
  "Owner answers", word for word, with the question it answers.
- **C (the main checkout after an integration).** Applied, items 1 to 4.
  Held item H-S10 keeps the adopted clause word for word and adds one
  sentence for the caller's own checkout, with the owner's two
  conditions. Clause 2 of its table is marked reworded, with the text
  before and after and the reason. `sessions.cleanup` ("From where" and
  "Report") says the same, the held row is closed as decided, and the
  sheet's "One consequence to know" gives the decision. Every other
  guard is unchanged.
- **D item 1 (sessions that share the main checkout).** Applied. One
  row in "Held for others" and a note below the table. The note names
  the two cases, gives for each what the adopted text already says,
  with its place, and lists what is left to decide. It decides nothing
  and adds no rule.
- **D item 2 (the owner's sheet).** Applied. "What the design still
  asks of you" is now two lists, and it holds the three steps that
  Review Finding 3 named and four more that the sheet stated elsewhere.
  "No question is open" is replaced by a true sentence that names the
  one matter left undecided.
- **D item 3 (the route for the roadmaps).** Applied, in the held note,
  in departure D7 and on the sheet.
- **D item 4 (two stale lines).** Applied. S1's sentence has a dated
  note beside it and is not rewritten; the "Next." line is current.
- **F4's twelve decisions** (`progress.md`, "Handoff note (F4)") were
  each judged. All are inside D5. Four go beyond its words and are
  sound: the caller's own checkout is not asked to be "idle", because
  the caller is at work in it; "clean" and "idle" are not defined
  further, because that is part of what is left to decide; the held
  item for A4b has no `H-S<n>` number, because it gives no text to
  adopt; and the sheet lists four more steps so that it agrees with
  itself.
- **The paper replays (c) and (e)** were read again against the final
  text of `sessions.planner-session` and `sessions.cleanup`. Each
  planner action after the worktree exists has a place to run. The
  cleanup runs from the main checkout, closes the change's finished
  sessions before it removes the worktree, keeps a worktree that a
  session in a turn still uses, and brings the main checkout up to date
  when it is clean.
- **Round 1's responses** are each realized: Finding 1 by the owner's
  explicit answer; Finding 2 (a) by C; Finding 2 (b) by the held item;
  Finding 3 by the sheet and by four dated notes in the proposal;
  Finding 4 by the route in the proposal's "Impact", the held note and
  the departure.

No new defect was found.

**Nonblocking, recorded.**

- "State after F3" in the A6b section of `W/STATUS.md` is F3's record,
  and three of its statements are older than F4. The "Next." line
  below it names each one. It is left as a record.
- What holds when several sessions work in the main checkout at once is
  undecided, on purpose, and held for A4b. It is a real open point of
  the design, and the owner's sheet says so.

### Stage 2

No item needs disposition or correction. **The delivery is stable at
`cbe724a7`.**

- **`skip_specs`:** holds. No accepted requirement or scenario is
  changed, and there are no delta files.
- **Pre-integration record:** **waived by the owner, not passed.** The
  record in `C/evidence.md` ("Pre-integration check after F4: waived by
  the owner") gives two failed runs, both on 20 s file timeouts under
  host load with no assertion failure, and the owner's words "skp the
  tests waive". The last passing record is for the tree of `d141cde7`;
  since then only workspace files and this change's own files changed,
  and no kit code or test. `.osgk/integration-check.yaml` is unchanged
  since the base. Change Complete's own gate is not waived.
- **What the result means for the confirmed outcome.** The design text
  for sessions, launches and cleanup is complete for A4b to adopt, as
  the owner corrected it. It is draft text and held text: nothing is
  built, and nothing was run live. Five things stay open by design, and
  the owner's sheet names each:
  1. three parts of the Paseo adapter are not proven: copying a
     conversation into a new session; showing a session in a workspace
     other than its folder's, which has a named fallback; and archiving
     a finished workspace;
  2. most of the Pi adapter is documented and not proven here;
  3. what holds when several sessions work in the main checkout at once
     is undecided, and held for A4b;
  4. up to three steps can still fall to the owner by hand;
  5. three roadmaps still say that the kit uses no Paseo after cutover,
     until the owner starts a roadmap update.
- **Automated Evidence 1 to 8:** verified by the planner session on the
  final text (`C/evidence.md`, "Change Review round 2"). Labels 5 and 6
  hold with one stated limit: the audit replayed the text as F1 left
  it, and the text of F2, F3 and F4 was read by Change Review and not
  replayed.

### Human Acceptance

- **Human Acceptance 1: The owner accepts the session design.** Open.
  Presented to the owner with this round's result. Its result is
  recorded here once the owner answers.

### Owner's feedback while reading (2026-11-17)

Source: the owner, in the planner session, after Human Acceptance 1 was
presented. Word for word (three trailing spaces at line ends removed):

~~~~text
There is a distinction between fresh vs same context, and new va same mdoel, you can use fork to achieve new mdoel in a same context , for example. The draft seems to equate mdoel change w fresh xontext . I’ll review more but that is an initial thought. I’m really interested in exploring mdoel selection as a key leverage point . For example, using fable for nuananced high stakes judgments and discernment  and ambiguity (deciding what to do in ambiguous context ) from a highly detailed analytical agent who can process lots of details once given a. Clear scope of work (eg opus high ) . For example in this change I feel like I may have overutilized fable for some long chains of thining and reasoning.

In this new framework , my thought is that for high stake work

Fable class agent : idea intent , meaning propose

Opus class agent : research plan , plan write, plan review

Fable reserved for moments of high stakes decisions … ideally with all the research and context it needs to make the decision . Curious what your thoughts are about this
~~~~

**Stage 2 assessment.** Two points.

- *The draft and the two choices.* Partly true. `sessions.context` does
  provide a change of model with the conversation kept: a branch may
  run on another model ("Changing the model partway"). But it files
  "another model is named" under the reasons to reset, and calls a
  fresh session "the usual reset", so whether the conversation carries
  over and which model runs are not stated as two separate choices.
  Under the Paseo adapter a branch is an unproven gap, so there a
  change of model means a fresh session for now. **Disposition:**
  accepted as a nonblocking wording point. No correction in this
  change: the mechanism is in the design, and the draft says that which
  model runs which step is not decided here. It is carried as a
  follow-up for the work on model selection.
- *Model selection by judgment and by detail.* It is the owner's future
  idea from the early read (A4), recorded as outside this change. The
  planner's reply gave its view and two cautions. **Disposition:** no
  change here. The planner recommends an improvement proposal or a
  roadmap item of its own, which the owner starts.

The owner did not ask for a correction, and accepted after this
exchange.

### Human Acceptance 1: result

- **Human Acceptance 1: The owner accepts the session design.**
  **Passed.** The owner's words, 2026-11-17, in reply to the question
  "accept and complete", "accept", or what must change:

  ~~~~text
  Ok approve and complete
  ~~~~

- **What it covers:** the design as reviewed at `cbe724a7`, with the
  five open points and the two limits on the evidence that the
  acceptance request named. It also approves the start of Change
  Complete.
- **Not passed, and still recorded as such:** the pre-integration check
  after F4 is waived by the owner. Change Complete's own gate is not
  waived.
- **Follow-ups for the owner to start, outside this change:** the
  roadmap update for three roadmaps; and the work on model selection,
  with the wording point above.
