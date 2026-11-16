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
