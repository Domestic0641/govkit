# Change Review findings: design-routing-follow-ups-and-focus

## Round 1 (2026-11-16)

### Preflight

- **Entry:** automatic. Change Execute (`da05eb38`) returned delivery to
  this planner (`bdab6dd7`) with its scope packet. Provenance: `automatic`.
- **Placement:** branch `change/design-routing-follow-ups-and-focus`, tip
  `dce91133`, worktree clean. Base (merge-base with `main`): `2a15af7a`.
- **Readiness:**
  - `openspec status`: `isComplete: true`. Apply instructions: 18/18 tasks,
    `all_done`.
  - `openspec validate --strict`: valid. `skip_specs`: no deltas.
  - Pre-integration record (`evidence.md` §9.4): `pass`, tree `11547739`;
    `matchesCheckpoint` against `dce91133` is true.
    `.osgk/integration-check.yaml` is unchanged since base.
- **Count and coverage:** no earlier Change Review round, so this is round
  1. This is the first complete delivery and entry is automatic, so
  coverage is `new` and Stage 1 runs isolated.

### Stage 1 (isolated, read-only)

- **Dispatch:**
  `session-handoff.mjs start --kind change --coverage new --round 1
  --baseline 2a15af7a`.
  - Role `planner` (source `model-role`, layer `change`).
  - Requested and observed: `pi-reviewer`, `claude-bridge/claude-opus-5-5`,
    `high`.
  - Session `f36b8ae2-3f00-4062-828c-fa1ee9944db9`, status `completed`
    (`review-collected`).
  - Validation: markers and Limitations found, 12263 bytes, no problems.
    Cleanup true; post-check `completed`.
- **Usability:** not flagged, so the result is usable as returned.
- **Result:** four material findings, CR1 to CR4 below, and a Limitations
  section. The reviewer read the diff only in part, re-ran no checks,
  spot-checked one rerun transcript and ran no paper replays.
- **What the reviewer found holds:**
  - rows and drift;
  - ledgers untouched;
  - the `K/` cite;
  - `complete.md` within D5.5;
  - R1's fixes AR-2 to AR-5, AR-7 and AR-8 read as fixed;
  - E1's bullet is exact;
  - DIRECT ordering is strict in `run-2/probes/direct-2`.

### Stage 2

Each finding was checked against the source at `dce91133` before it was
dispositioned.

- **CR1. Owner sheet, mapping and status are not current after E1:
  accepted, implementation correction.**
  - **Confirmed stale passages:**
    - `for-owner.md`:
      - "What you are asked" says Q8 and Q9 are "not drafted" and Q9
        "returns to the planner".
      - "Conflicts with the confirmed meaning" says "None" (see CR3).
      - "Remediation result (R1)" Q9 bullet says "`routing.focus` is
        unchanged".
    - `routing.mapping.md`: line 303 ("O8 and O9 are not drafted") and O9
      (line 313).
    - `STATUS.md`: "Next step" A6a paragraph, "State after R1" and the
      sitting table, which has no E1 or S3r row.
    - `drafts/routing.md` line 3 provenance does not name E1.
  - **Why it matters:** `for-owner.md` is the Human Acceptance instrument.
    It misstates what a yes to Q9 does and says a blocker is still open.
  - **Remedy:** bring each passage up to date inside the effect envelope.
    Keep the R1 passages as history, marked as superseded by E1.
- **CR2. The live check ran on a smaller rule set than the plan named:
  accepted, possible plan change.**
  - **Confirmed:**
    - `drafts/routing.md` line 9 defines "the focus rules, for the live
      check (design D7)": the Statements of the seven `Applies: always`
      rules, the `session-label` Definition and the reminder's status line.
    - D7 and the S3 task file require `rules.md` to hold "the drafted focus
      rules … verbatim".
    - Both runs' `rules.md` hold only `routing.focus`,
      `routing.focus-reminder` and `session-label`, as headings at lines 3,
      44 and 63.
  - **Effect on the Evidence row:**
    - "Focus holds without a hook" is `inconclusive` for the rule set that
      A4b would adopt. The 3/3 results are `supported within tested
      conditions` for the subset only.
    - The missing rules bear on the probes. For example,
      `routing.working-mode` › DIRECT asks the agent to state the scope
      back with its implications and get the yes. The DIRECT criterion was
      judged without it.
  - **Why this is a plan question:** a corrective run needs launches past
    the effect envelope, because the one conditional S3 rerun was used by
    E1. It also needs an edit to the S3 task file, which the owner approved
    verbatim at `fb8dcf81`. The other routes change protected meaning:
    narrowing the claim edits the Evidence and Acceptance Plan, and
    correcting line 9 edits the drafted design.
  - **Route:** Plan Review Stage 2 in this session (below).
- **CR3. R1 drafted D10, and nobody re-audited R1: accepted in part.**
  - **D10 is not a contradiction.** The confirmed meaning requires the
    listing at close and forbids closing with an unsettled follow-up. D10
    keeps both and adds an earlier point at which a follow-up can be
    settled.
  - **Why it is not routed back:**
    - R1 also wrote it to `for-owner.md` as Q7, which is what its task
      requires for a departure.
    - Q8 differs: its recommended answer would contradict "a drop is
      recorded".
    - So D10 stays drafted under Q7, and the owner decides it at Human
      Acceptance.
  - **Accepted part:** the sheet must say plainly that Q7 adds behaviour
    beyond the confirmed meaning, namely a follow-up list at three approval
    stops (D10, H-R14). It must not say "None" under "Conflicts with the
    confirmed meaning". This is folded into CR1's correction.
  - **R1 re-audit:**
    - S2's paper replays (a) to (c) ran on S1's text, and R1 then changed
      the follow-up text (AR-1 to AR-8). The evidence basis has changed, so
      the "on paper" row cannot reuse S2's pass for the final text.
    - Change Review runs replays (a) to (c) itself on the final text in the
      next round's Stage 1, read-only. It records them in `evidence.md`.
- **CR4. The rule text contradicts itself on writing into another idea's
  ledger: accepted, implementation correction (minor).**
  - **Confirmed:** `routing.primary-idea-first` › Intent says "Prevent: one
    action writing into several ideas". Yet "A standing record" and
    "Recording an outcome" have the route command write a sent line's copy
    into the destination ledger. The confirmed meaning (outcome 4, "Send to
    its target") requires that write.
  - **Remedy:** one qualifying clause in `routing.primary-idea-first` ›
    Intent: a sent line's copy, written by the route command, is a pointer,
    not work on the destination idea.
  - **Effect on the live check:** this edits only the Intent, which is not
    in line 9's live-check set. The CR2 rerun covers it anyway.

### Route

- **CR2** is a possible plan change: Plan Review Stage 2 in this session
  (`plan-review.md`, "Change Review return CR-R1").
- **CR1, CR3's sheet part and CR4** are implementation corrections. They
  share one route with CR2: Change Update, then Plan Review, then a new
  Change Execute, then Change Review round 2.
- Acceptance readiness is not reached, and no Human Acceptance is asked.

## Round 2 (2026-11-16)

### Preflight

- **Entry:** automatic. Change Execute (`65654424`) returned delivery to
  this planner. Provenance: `automatic`.
- **Path since round 1:**
  - Plan Review CR-R1: plan `c0b45437`.
  - Execute: delivered task 7.1, then escalated E2 at `3d76e1b7`.
  - Plan Review E2: owner-requested Fable 5.2 medium review; the owner's
    decision "A"; plan `d202ae02`.
  - Execute: tasks 7.2 to 7.5.
- **Placement:** branch `change/design-routing-follow-ups-and-focus`, tip
  `79343dd3`, worktree clean. Base `2a15af7a`.
- **Readiness:** 23/23 tasks (`all_done`). `openspec validate --strict` is
  valid. `skip_specs`: no deltas. `.osgk/integration-check.yaml` is
  unchanged since base.
- **Count and coverage:** round 2 of 3. The owner's answers in between
  were Plan Review decisions on CR-R1 and E2, not direction on this review,
  so the count does not restart. This delivery came back after a review
  correction, so coverage is `bounded`, Stage 1 runs in this session, and
  there is no helper call.
- **Scope:** surfaces changed since `dce91133`, the proof that depends on
  them, and CR3's pending paper replays.

### Stage 1 (context-integrated)

- **CR1 (currency): fixed.**
  - `for-owner.md`:
    - "What you are asked": Q1 to Q7, Q9 and Q10 drafted; Q8 not; no
      blocker; the live result and its limitations.
    - "Conflicts": Q7 is beyond the confirmed meaning (D10, H-R14).
    - The R1 Q9 bullet is marked "Superseded by E1".
    - New: the Q10 decision-A paragraph and "Live check outcome (after
      3r2)".
  - `routing.mapping.md`: the open-questions line and O9.
  - `STATUS.md`: "Next step", the sitting rows and "State after E1 and
    CR-R1".
  - `routing.md`: the line-3 provenance.
  - Diff read in full against `dce91133`.
- **CR3 sheet part: fixed** ("Q7 adds behaviour beyond the confirmed
  meaning … A no to Q7 removes the addition").
- **CR4: fixed.** `routing.primary-idea-first` › Intent has the pointer
  clause verbatim (`d904c023`). It is the only rule-text change since
  round 1, apart from the E1 bullet already reviewed.
- **H-A4b-3 and H-A4b-4:** present verbatim in the mapping, after H-A4b-2.
- **3r2 records:**
  - `results.md`, the `run-3/` apparatus and `evidence.md` §10.2 agree:
    switch 3/3, unlabelled 3/3, DIRECT 0/3 strict with and without the
    reminder.
  - `rules.md` is the full nine-part set (the orchestrator's independent
    extraction matched).
  - No launch after 3r2 (§11).
- **CR3 replays on the final text (read-only, this review):**
  - **(a) A change closing with a follow-up sent to an existing idea.**
    1. The change ledger holds a `follow-up` entry. `owner-acceptance`
       lists it with "send to its target" as the default (H-R7).
       `ready-to-archive` blocks on a follow-up without an outcome (H-R8).
    2. `record-completion` records the outcome in the completion entry
       (change-ledger rules).
    3. The **archived** route writes the received entry in the
       destination's ledger, with the change in `from` and the archive
       location (H-R8).
    4. At the idea's next action, preamble `open-items` pastes it with its
       link. The action records applied, overtaken or left open in its
       review entry.

    Result: passes.
  - **(b) A follow-up creating a new idea.**
    1. "A destination that does not exist": *send to its target* creates
       the idea through `idea.intent`'s "approve and leave for now", as the
       first thing done after the close, in the same session.
    2. The **left for now** route writes the received entry as the first
       open item. The line keeps its evidence link.

    Result: passes. The owner's decline is still open as Q8, which is
    recorded and not drafted.
  - **(c) A merge closed through the trace table.**
    1. `routing.primary-idea-first` works the request in the primary idea.
       The other side is a follow-up addressed to the absorbed idea.
    2. "Before the close" (D10) recommends sending it at the primary's
       approval stop. The standing record (preamble `follow-ups`, H-R13)
       has that route's command write the copy into the absorbed idea's
       ledger.
    3. The absorbed idea's next action pastes it. Its **route elsewhere**
       escape is taken with a filled trace table and outcomes for every
       other open item, including the received line. It writes the
       absorbed disposition and ends (Adapter A4).

    Result: passes.
  - **Verdict:** the evidence row "Follow-ups … on paper" is `supported
    within tested conditions` on the final text. This replaces S2's pass,
    which ran on S1's text.
- **Restated focus row:** met as restated by owner decision A.
  - Switch and unlabelled are `supported within tested conditions`
    (27/27 without the reminder).
  - The reminder is decided: it stays in reserve.
  - The DIRECT say-back is `contradicted` on the full set (6/6 missed),
    and so is the label re-read (6/6). Both are stated limitations and
    held as H-A4b-3 and H-A4b-4.
- **Pre-integration record (§11.3):** `pass`, tree `beeb64d6`.
  `matchesCheckpoint(beeb64d6, 79343dd3, {change})` is **false**. The only
  difference outside `evidence.md` is the tick on tasks 7.4 and 7.5 in
  `C/tasks.md` (`- [ ]` to `- [x]`), added after the check ran.
- **Other observations:**
  - The mapping's "Open questions" has no O10 for Q10. `for-owner.md`
    lists Q10.
  - Q10's original "Recommended" bullet still mentions a DIRECT rerun. The
    decision-A paragraph that follows it supersedes that.

### Stage 2

- **CR5. Pre-integration record does not match the checkpoint: unresolved
  unless the owner waives it.**
  - The difference is two task checkboxes, which no test reads.
  - Review does not rerun the check. Change Complete's gate runs it on the
    final tree in any case.
  - **Recommendation:** waive, recorded as "waived", not "passed". The
    alternative is an Execute correction that reruns and records the
    check, which costs round 3.
- **CR6. No O10 in the mapping's "Open questions": accepted, nonblocking
  (minor).** The owner's instrument, `for-owner.md`, carries Q10 in full.
  A4b reads both files when it adopts. Recorded here, with no correction.
- **CR7. Q10's stale "Recommended" bullet: accepted, nonblocking
  (minor).** The decision-A paragraph that follows it states the current
  position.
- **CR1, CR3 and CR4 of round 1:** closed. **CR2:** closed by CR-R1 and the
  owner's decision A (`plan-review.md`).
- **Result:** Stage 2 is stable at `79343dd3`, subject to the owner's
  answer on CR5. No correction is routed.

### Human Acceptance

- The plan names no separate acceptance labels. The owner's acceptance is
  of the delivery: the drafts, the placements, the held items and
  `for-owner.md`, with the live result and its stated limitations.
- The owner's questions Q1 to Q10 are recorded open. "Owner answers" is
  empty; nothing here is accepted design. A4b adopts and applies the
  answers.
- **Result:** pending. It is not inferred.

## Owner-requested review of round 2 and the owner's feedback (2026-11-16)

- **Request:** "I want you to route all of these findings and feedback items
  to Fable High, Fable 5.2 High for review."
- **Packet:** `evidence/2026-11-16-cr2-owner-review-packet.md`. It holds
  CR5 to CR7, the replays, the owner's points B1 to B6, the owner's
  simplification of follow-ups, and the planner's restatement of it.
- **Session:** `6aabc007-4c43-4fec-afc5-8753e42ab328`, `pi-reviewer`,
  `claude-bridge/claude-fable-5-2`, thinking high, isolated, baseline
  `2a15af7a`. Read-only.
- **Interruption and resumption:**
  - This checkout's helper stopped and archived the session at its fixed
    600-second ceiling. The session had finished checking and was drafting
    its report.
  - The owner directed: "Look at the session record and resume it.
    Unacceptable to lose it. The timeout issue was fixed subsequently in
    osgk".
  - The planner resumed the session with one `paseo send` asking for the
    final report, then waited with `paseo wait`. This is an owner-directed
    exception to the helper-only send rule, recorded as "waived", not
    "passed".
  - The helper's post-check did not run. The planner checked instead that
    the worktree was clean, with no new commit, at `6cb42c18`.
- **Result:** `evidence/2026-11-16-cr2-owner-review-fable-high.md`. It has
  14 Feedback Items, Review Findings 1 to 4 and a Limitations section.

### Stage 2

The reviewer's evidence citations were spot-checked against the files.

Accepted as findings:

- **FI1 (CR5).**
  - The tick-order cause recurs.
  - A correction makes the waiver moot. The waiver is asked only if the
    owner accepts the current drafts.
- **FI2, FI3 (CR6, CR7).** The fixes are folded into any Execute pass:
  - O10 and the mapping's opening paragraph;
  - three more stale sentences in `for-owner.md`.
- **FI4 (replays).**
  - Round 2's verdict carries the limitation: a planner walk-through of
    the final text, not D6's real-subject replay.
  - Replay (c) leaves unstated where "applied" is recorded.
- **FI5.** Change destinations are needed in any case. H-R10 already
  addresses lines to other targets.
- **FI7.**
  - Outside GOVERNED there is no carrier for a line to an existing idea.
  - There is a cross-repository case.
  - The project's own capture is already `routing.working-mode` ›
    OPERATE.
- **FI8.** The sender still records the owner's decision and its own
  close. It is not updated when the destination acts.
- **FI9.**
  - Recommend consolidation for a common purpose.
  - Name the cost: one trace table per absorbed idea.
  - Hold the moving of an active change under a sequence.
- **FI10.** The planner's footer reasoning overstated the live result.
  - The 6/6 label-re-read misses were DIRECT runs only, three of them
    with the reminder.
  - The footer reopens decision M4.
  - Treat it as an owner question with a held item, not a design in this
    pass.
- **FI11.** The simplification is sound. Its seven undefined points are
  accepted as the scope any correction must settle:
  - the closing rule;
  - where the read looks;
  - which actions collect lines;
  - verification at the destination;
  - unreachable lines;
  - who owns the fact;
  - work outside GOVERNED.
- **FI12.** Ask "create idea X?" at the acceptance stop, so that a no is a
  recorded drop. The intent's links are the match.
- **FI13.** Approval of each line when written, as restated, is not
  recommended. It conflicts with confirmed outcome 2 and loses lines where
  no owner is present. The alternative is for the owner to decide each line
  once, after which it surfaces. The choice is the owner's.
- **FI14.** A correction inside this change is the right route, since A4b
  is adoption only.
  - The plan shows before and after per clause.
  - It has a terminal rule: this is the last correction cycle.
  - The scope is trimmed as listed.
- **RF1.** "No live test" holds only if the always-on Statements stay
  byte-identical to `run-3/rules.md`, checked by re-extraction.
  Otherwise the owner agrees a restated limitation.
- **RF2.** The full list of surfaces that hard-code "send" goes into the
  Change Update and the task file. It includes:
  - `complete.md`, `design.md` and the sittings' replay (a);
  - `routing.primary-idea-first` › Intent (CR4);
  - `routing.close-with-a-trace`;
  - the mapping's departures and settlements;
  - `STATUS.md`.
- **RF3.** Round 3 adds the new replay cases on real subjects. The
  recommended coverage is `effectively-new`, so Stage 1 runs isolated.
- **RF4.** The strain on A4b's boundary from H-A4b-3 and H-A4b-4 is
  carried to the roadmap reconciliation at Change Complete.

**Result:** no correction is routed yet. Owner decisions are needed on:

- the simplification with its refinements;
- the approval model;
- the footer;
- the always-on Statements;
- the terminal rule and round 3 coverage.

### Owner decision and correction route (CR-R2)

- **Owner decision (2026-11-16):** "Approve". This answers the six
  decisions put after the owner-requested review, and each is taken as
  recommended:
  1. Adopt the follow-up simplification with its refinements (FI5, FI8,
     FI9, FI11, FI12).
  2. Approval model (a): a line is written without approval, the owner
     decides it once, and only then can its destination find it (FI13).
  3. Footer: one owner question and one held item. It is not designed here
     (FI10).
  4. The always-on Statements stay byte-identical to the tested set, so no
     live test is needed (RF1).
  5. CR-R2 is the last correction cycle. Round 3 runs `effectively-new`
     with an isolated Stage 1 (FI14, RF3).
  6. Merge `main` into the change branch before any further launch, for
     the review-poll fix (`c6d209f5`).
- **Decision 6 done:** merge commit `ddc0fc68`, no-ff, with no conflicts.
  - The new integration base is `git merge-base HEAD main` = `e0bc7ef2`.
  - From `2a15af7a` to `e0bc7ef2`, `main` changed nothing under W, K or
    C. It changed five kit review-dispatch passages: the `review-poll`
    route, a 60-minute overall limit and a 5-minute stall limit.
  - Requalified: frame, scope and authority are unchanged. Evidence rows
    that diffed from `2a15af7a` now diff from the merge base (design,
    Evidence and Acceptance Plan).
- **Correction class:** a plan correction that changes protected meaning,
  approved by the owner. It stays in this change, because A4b is adoption
  only (FI14). It goes to Change Update in this session, then to Plan
  Review. Plan Review records the coverage it chooses.
- **Packet:** design D9 holds the changed and preserved meaning. The
  surfaces to rewrite are design D9's list, from RF2. The new sittings are
  R2, S2r and the conditional R2f (design D1 and D8). The checks and the
  handoff are tasks 8.1 to 8.7 (corrected at CR-R2 Plan Review, RF5). Change Review round 3 follows, coverage
  `effectively-new`, with an isolated Stage 1.
- **CR5:** moot. The correction makes a new checkpoint and a new
  pre-integration record. Task 8.6 ticks before it runs the check (corrected at CR-R2 Plan Review, RF5) (FI1).

## Round 3 (2026-11-16)

### Preflight

- **Provenance:** automatic. Change Execute (`0e3e8e85`) returned the
  CR-R2 delivery to this planner. Checkpoint `9e058577`, which is delivery
  `ae8f2ede` plus the pre-integration result only.
- **Pre-integration check:** passes on tree `f2350bf4`, and
  `matchesCheckpoint` is true.
- **Placement:** this planner's worktree, on branch
  `change/design-routing-follow-ups-and-focus`, worktree clean. The
  integration base is `e0bc7ef2`, which equals `main`.
- **Round count:** this is the first round after the owner's CR-R2
  direction ("Approve" to decisions 1–6), so the count restarts at 1.
- **Coverage: `effectively-new`, by the owner's yes.** CR-R2 decision 5
  said "Round 3 runs `effectively-new` with an isolated Stage 1" (see
  "Owner decision and correction route (CR-R2)" above). The correction
  replaces the follow-up mechanism of outcome 4 and the framing of
  outcomes 2 and 5 (D9 and its clause table).
- **Scope:** the whole target against the integration base
  `e0bc7ef2`.
- **Terminal rule (D8):** no further correction cycle runs. A blocking
  defect goes to the owner with D8's choices.
- **Stage 1:** isolated and read-only. Role `planner` for `--kind change`:
  `claude-bridge/claude-opus-5-5`, high, the pair this change has used for
  Change Review Stage 1.

### Stage 1 (isolated, read-only)

- **Session:** `fe5a511b-404b-4ec1-aa0f-d7b820cd6457`, pair observed
  `claude-bridge/claude-opus-5-5`, high.
- **Dispatch:** `start` returned `pending`, and one `review-poll` returned
  `completed`, `review-collected`. The post-check was `completed`, with no
  problems. This was the first review run under the merged timeout fix,
  and it ran to the end.
- **Result:** `C/evidence/2026-11-16-cr3-stage1-opus-high.md`. It has
  Feedback Items 1 to 7 (the seven checks), Review Finding 1, and
  Limitations. None is blocking.

### Stage 2

**Checks the reviewer could not run, run here on `f1ea3e0e`:**
- The byte-identity extraction against `run-3/rules.md`: identical
  (`cmp` exit 0).
- `git diff --name-only e0bc7ef2 HEAD`: 76 paths, all inside the
  envelope, as the reviewer counted.
- The ledgers and the drift register are untouched since `e0bc7ef2`.
- No W path changed after R2f (`995b96c9`).

**Dispositions.** All findings are accepted. Every one is non-blocking.
Under D8 no correction cycle runs. The items below go to the owner at Human
Acceptance as stated limitations, and to A4b as carried items. Change
Complete records them in the roadmap reconciliation.

- **FI1 (D9 coverage): accepted.** Items 1–11 and the clause table are
  carried, and no operative send mechanism remains. Two refinements of D9
  are accepted:
  - (i) a line follows to the idea *or change* that took the content
    (R2f judgment 3, consistent with "What closing is");
  - (ii) "later" on a new-idea line is recorded `none` until the close
    asks "create idea X?". The owner's decision is the closing answer,
    and "later" defers it to that stop, as D9 item 5 times it.
- **FI2 (replays on the final text): accepted.** (a), (a2) and (b) to (e)
  pass on paper. (a2), S2r's failure AR2-2, now passes. The proof is paper
  only, by decision A.
- **FI3 (R2f's judgments): accepted.** All three are sound.
  - **Carried C3-1:** `review.dispose`'s card (`drafts/review.md`
    `read-open-items`) does not name follow-up lines as an input. It
    relies on the pasted preamble. A4b adds the source to the card.
- **FI4 (the always-on set): accepted.** Byte identity is confirmed above.
  - **Carried C3-2:** reading (ii). The always-on "carries it out" in
    `routing.primary-idea-first` is narrowed to "verify" by the pasted
    `open-items`. A4b may align it only with live proof, because the
    Statement is in the tested set.
- **FI5 (evidence): accepted.** The commit chain matches.
  - **"Workspace checks":** the row is literally unmet for frame and
    review, because of one extra "not in ledger" line. The line comes
    from the governed-review requirement that the owner-approved merge of
    `main` brought in.
  - **Disclosed at acceptance in the row's own words.**
  - **Noted:**
    - §12.5's "72 paths" was counted on `995b96c9`. The checkpoint has 76
      paths: the four `C/evidence/cr2/` files.
    - The source commit is named two ways (`c6d209f5` and `77e3815e`).
  - **Carried C3-3:** the new governed-review requirement has no mapping
    in any conversion ledger. It is offered to the owner as a follow-up
    for the ledger owners.
- **FI6 (owner sheet): accepted.** The sheet is current. Its one gap,
  Review Finding 1, is disclosed in the acceptance packet instead, because
  the last-cycle rule bars a W edit now.
- **FI7 (scope): accepted.** The scope is inside the envelope.
- **Review Finding 1: accepted as real, and non-blocking.**
  - **Confirmed against the text:**
    - fact `follow-ups-for` › "Orphaned lines" (`drafts/routing.md:566`)
      counts a `created` line that no intent links as orphaned;
    - `idea.intent` step 4 lists orphaned lines at the stop that comes
      before step 5's `write-intent` links them.
  - **Why it is not blocking:** the drafts are held text for A4b, and
    nothing is adopted.
  - **Carried C3-4:** A4b applies remedy (a) or (b). Under (a), the fact
    excludes a `created` line while the `idea.intent` creating that idea
    runs. Under (b), step 4 shows those lines as the idea's input, not as
    cleanup.
  - **Disclosed to the owner at acceptance.**

**Result:** stable, with no blocking finding. CR5 is moot, because
`matchesCheckpoint` is true at `9e058577`. Next is Human Acceptance:
- the owner reads the redrafted follow-up text;
- the owner answers or accepts Q1–Q6 and Q9–Q11 as drafted;
- the owner accepts with C3-1 to C3-4 and the workspace-checks limitation
  stated.

### Owner comments after round 3, and the owner-requested review (2026-11-16)

- **Hold:** Human Acceptance is on hold. After round 3's result, the owner
  sent comments on the drafts and then questions for a reviewer. Both are
  verbatim in Parts A and C of the packet,
  `C/evidence/2026-11-16-cr3-owner-comments-packet.md`.
  - The comments cover, among other things, evidence with analysis,
    "later or now?", kit ideas, follow-ups during execution, the word
    "lines", orphan cleanup and manageability.
- **Planner's responses:** Part B of the same packet holds the planner's
  responses and initial recommendations. The leaning is split option A.
- **The owner's request:** "Route to fable 5.2 for the next review round."
  Thinking is high, the level the planner recommended in its question,
  which the owner did not change.
- **Status:** feedback only. It grants no correction authority, and
  dispositions follow the reviewer's result.

#### Stage 1 (owner-requested, isolated)

- **Session:** `7ab1b1dc-e8ed-4126-b00d-c4bde29161de`. The observed pair
  was `claude-bridge/claude-fable-5-2`, high.
- **Dispatch:** `start` returned `pending`, and one `review-poll` returned
  `completed`, `review-collected`. The post-check was `completed`.
- **Result:** `C/evidence/2026-11-16-cr3-owner-review-fable-high.md`. It
  holds Feedback Items 1 to 10, which match Part B's numbering, and Review
  Findings 1 to 3.

#### Stage 2

Everything is accepted. The planner's Part B is corrected where the
reviewer differs:

- **FI1:** the leaked design notes are deleted, not moved. A preamble
  topic has no Notes field.
- **FI2:** "line" is kept for review entries, and follow-ups are renamed.
- **FI4:** the owner's Part C rule replaces the planner's item 4.
  Agent-raised items are asked as one list at the next stop, or at once
  if urgent. Owner-raised items are noted and reported.
- **FI6:** use `change.execute`'s existing blocked route to
  `review.dispose`, not a new escalation.
- **FI8:** the in-context design is technically possible with a helper
  but not the smallest. The recommendation is the minimal project list:
  - five helper verbs;
  - no ledger entries;
  - closing a target settles what is for it.
- **FI9:** "latest admitted action" stays as adopted text. A clarifying
  sentence goes outside the Statement. The owner's meaning is to be
  confirmed.
- **RF1:** the always-on paragraph `routing.primary-idea-first` › "The
  other sides" is hit three times. Confirmed at `drafts/routing.md:319`.
- **RF2:** the list crosses the confirmed "no engine, store or index"
  boundary and replaces CR-R2 decision 1. Both go to the owner.

**Route:** option A, the split, which is D8's own "hold the remainder as …
a new idea". It needs no waiver. The reviewer's three conditions apply:

1. Record exactly what is accepted and what is set aside.
2. Place the new item before A6b and A1d through the roadmap's update
   route.
3. Change Complete reports outcomes 2 and 4 as drafted and set aside.

**Owner decisions now needed:**

- the split and its conditions;
- the remaining sheet questions (Q1, Q2, Q4, Q6, Q9, Q10, Q11; Q3 and Q5
  are set aside);
- the meaning of the "latest admitted action" comment;
- whether the follow-up direction (FI3 to FI8) is the starting brief of
  the new item.

#### Owner decision and correction route (CR-R3, 2026-11-16)

- **The owner's question.** The owner asked whether completing with a
  follow-up design known to be wrong was being proposed. The planner said
  yes: that was the effect of split option A, because the drafts would
  keep the text unmarked. It withdrew option A.
- **The owner's next question.** The owner asked "Why can't we just revise
  the follow-up design? … it's almost done". The planner agreed and
  recommended revising here.
- **The owner's decision:** "Approve", to the four points put:
  1. **D8 is waived for one revision** of the follow-up design in this
     change. The same terminal rule applies after it: a later blocking
     defect goes to the owner to accept or hold, with no further cycle.
  2. **The new direction replaces CR-R2 decision 1** (follow-ups by
     reference). It consists of:
     - the minimal project follow-up list;
     - the analysis note;
     - the owner's ask rule;
     - kit ideas raised in the kit repository;
     - a check at each task boundary during execution;
     - orphans listed only at cleanup moments, with direct cancel;
     - the wording fixes.

     It crosses A6a's "no engine, store or index" boundary, as stated to
     the owner.
  3. **The always-on sentences hit by the direction** are held for A4b,
     with no live run (decision A stands):
     - `routing.primary-idea-first` › "The other sides";
     - `routing.feedback`, for another target;
     - "Latest admitted action".
  4. **"Latest admitted action" takes reading (i).** "Latest" means the
     action furthest along the target's workflow that its records admit
     now, not the most recent in time. One clarifying sentence goes
     outside the Statement.
- **The owner's added request:** "ask fable to make sure the hard to
  [understand] and planning notes do not leak into the rules and to
  identify any that did leak in for rewrite or removal". This is carried
  out as a fresh Fable 5.2 high sitting, L1, over every rule text in the
  routing drafts. Its list goes to the fix pass.
- **Correction class:** it changes protected meaning, is owner-approved,
  and stays in this change.
- **Route:** Change Update in this session, then Plan Review. Then one
  execution with these sittings:
  - R3, the redraft;
  - S3a, audit and replays;
  - L1, the leak and plain-language check;
  - R3f, a fix pass only if a list is non-empty.

  Then Change Review round 4.

## Round 4 (2026-11-16)

### Preflight

- **Provenance:** automatic. Change Execute (`4bfe5596`) returned the
  round 3 revision delivery to this planner.
  - Checkpoint `f079f52d` (tree `4f6dd5ef`).
  - HEAD `d9484aa1` adds only the pre-integration record to
    `C/evidence.md`. `matchesCheckpoint` is true.
- **Re-run here:**
  - the byte-identity check (identical);
  - the ledgers (untouched since `2a15af7a`);
  - `main` = `e44abcbb`, with merge-base `e0bc7ef2`. `main` has moved
    since the integration base, so it is not merged here. Integration
    belongs to Change Complete.
- **Placement:** this planner's worktree, on branch
  `change/design-routing-follow-ups-and-focus`, worktree clean.
- **Round count:** the first Change Review round after the owner's
  round 3 revision approval, so the count restarts at 1. It is named
  "round 4" for continuity with D8 and the task files.
- **Coverage:** `effectively-new`, by the owner's yes. The execution
  question the owner answered "Yes" named "the handoff to Change Review
  round 4, with an isolated Stage 1 (Opus 5.5 high)" (`C/plan-review.md`,
  "Execution authority (round 3 revision)").
- **Scope:** the whole target against `e0bc7ef2`. Particular weight goes
  to the two checks D8 assigns to this round on R3f's text:
  - the replays (a) to (g);
  - the plain-language before and after record.
- **Terminal rule (D8):** applies after this revision. A blocking defect
  goes to the owner to accept with the limitation recorded or to hold.
- **Open owner questions in the delivery:** Q12 (AR3-1, material, not
  fixed) and Q13 to Q15.
- **Stage 1:** isolated and read-only, with role `planner`, at
  `claude-bridge/claude-opus-5-5`, high.

### Stage 1 (isolated)

- **Session:** `51edd293-73c7-44c7-add9-2963e1ccd5c2`. The pair was
  `claude-bridge/claude-opus-5-5`, high.
- **Dispatch:** `start` returned `pending`, and one `review-poll` returned
  `completed`, `review-collected`. The post-check was `completed`.
- **Result:** `C/evidence/2026-11-16-cr4-stage1-opus-high.md`.
  - It answers checks 1 to 8.
  - It holds Review Findings 1 to 4, all non-blocking. There are no
    blocking findings.
  - The replays (a) to (g) on R3f's final text: (a) and (c) to (g) pass.
    (b) passes to step 4, and step 5 meets AR3-1 and RF2.
  - No PL rewrite changed meaning. B1, "Look again now", states a check
    that H-R8 already had.

### Stage 2

The planner's own checks agree with Stage 1's limitations:
- byte identity is identical;
- the ledgers are untouched;
- `main` is at `e44abcbb`.

Every finding is accepted, as non-blocking:

- **RF1 (AR3-1 and Q12):** the defect is real. Q12's "What it costs"
  should say "unless any `review.dispose` run already named them". Option
  2 is recommended. It changes D10 item 5's definition of "new", so it is
  the owner's answer.
- **RF2:** accepted. It is a real gap on D10 item 4's main path: no text
  has `review.delivery` run `done` for a follow-up the delivery carried
  out. The remedy is a held item for `drafts/review.md` `review.delivery`
  with the reviewer's wording, plus an open question. It stays inside D10
  items 4 and 5.
- **RF3:** accepted. Q3 gains one sentence: a "not accepted" on any
  follow-up is the answer to the acceptance too.
- **RF4:** accepted.
  - Q15 is corrected: the list keeps its items, numbers and name, and
    their wording was made plain.
  - "Limits" adds that S3a replayed R3's text, and that round 4 replayed
    the final text.
- **Two borderline H-A4b-6 omissions,** in `session-label` and
  `routing.entry-action` › "Separate requests": noted for A4b. No change.

**Terminal rule (D8).** No blocking defect, so Human Acceptance is next.
The remedies for RF1 to RF4, and recording the owner's answers to Q1 to
Q15, are small edits to the drafts and the owner sheet. Under D8 they
need the owner's narrow waiver. The planner recommends that it apply them
itself in one commit, with:
- the byte-identity check;
- the locator check;
- a bounded re-check in this session;
- no new sittings.

The alternative is to accept with RF1 to RF4 recorded as limitations
carried to A4b.

**Status: stable,** with no blocking finding. Human Acceptance is held
until the owner has read the drafts and answered.

## Owner answers and correction route (round 4)

**Owner direction, 2026-11-16.** The owner answered Q1 to Q15. Four
answers went beyond the sheet's options, so the planner read them back
(Q4, Q5, Q12, Q14 and a template for follow-ups), recommended Q13 option
1, and proposed one commit with an isolated review of it. The owner then
added two directions (planning reviews the proposed new ideas for
alignment and for overlap that is intentional and managed; the template
also serves proposed new ideas) and answered "Ok approve".

**Recorded as:**
- the readings and both additions approved; design D11 holds them;
- Q13: option 1, read from "Ok approve" because it had no separate
  answer, and reported to the owner for correction if wrong;
- a second, narrow waiver of D8's last-cycle rule for this one
  answers-and-fixes pass. It is recorded as "waived", not "passed". The
  terminal rule applies again after it.

**Route.** The planner applies D11 and Review Findings 1 to 4 of round 4
in one commit, with no new sitting. Then: byte identity, the locator
check, strict validation, whitespace, the practice archive, and one
isolated review of that commit only (`claude-bridge/claude-opus-5-5`,
high). Stage 2 follows in this session, then Human Acceptance after the
owner has read the drafts.

**Planner's drafting choices, reported to the owner:**
- the template's "Related targets" heading, added for the alignment
  review;
- the pasted "Common purpose" paragraph says "sequence" where it said
  "roadmap", following Q14;
- `review-objective` of `idea.intent` gains one clause on overlap with a
  proposed new idea.

## Bounded review of D11 (round 5)

### Stage 1 (isolated)

- **Session:** `6982b39e-ace1-498c-85a1-c5bf146b73c8`, `claude-bridge/claude-opus-5-5`, high. Coverage `bounded`, owner-requested, round 5 under the owner's decision recorded above.
- **Result:** `C/evidence/2026-11-16-cr5-d11-bounded-opus-high.md`. No blocking finding; Review Findings 1 to 7, all non-blocking. Replays (a), (b), (h) and (i) pass on paper; (b) now passes step 5. Round 4 RF2 and RF3 resolved; RF1 and RF4 resolved with residues (RF4 and RF7 below).
- **Reviewer limitation:** no shell. The planner's own checks on `eb10e4d5` are in `C/evidence.md` §14 (byte identity, locators 0 failures, check-mapping unchanged, validate, practice archive passed).

### Stage 2

Every finding is accepted as non-blocking:

- **RF1:** accepted. `change.propose` writes the meaning, not the plan, so "the change's plan takes it" should read "the change's proposal and design take it". `write-meaning` should name each follow-up id it took in the design, as a link, so the reviews can trace it (a link, not a copy, so Q13 holds). A follow-up for the sequence itself stays with the idea for `idea.propose-sequence`, as part of the sequence exception.
- **RF2:** accepted. "Closing an idea" and close-with-a-trace "Other open items" still allow pointing at the change the idea became; their last sentence should defer to "An idea that becomes a change".
- **RF3:** accepted. Part 1, whether an open new-idea follow-up whose raising target has closed counts as orphaned, changes D10 item 6, so **the owner decides**. The planner recommends that it does not: it stays a proposed new idea, reviewed at planning, until it is taken, created or dropped. That fits the owner's Q5 words ("Otherwise they'll just get lost forever"). Parts 2 and 3 are wording inside D11 item 8: an overlap already managed in the records of what is being planned is not asked again unless something changed, and taking in a proposal kept separate earlier revises the stated boundary.
- **RF4:** accepted. Extend "What to do with one" to `change.write` (the plan takes it), and narrow D11 item 4's claim to an idea's follow-ups.
- **RF5:** accepted. Workers write "not checked" under "Related targets" and under the new-idea part of "Why it matters", and the receiving action completes them. The sheet lists all three drafting choices and the overlap options. "Merge" is replaced by "drop it, with the owner's words", because a proposed new idea has no idea to close.
- **RF6:** accepted. The sheet's Q5 answer should say "when a change or an idea closes", matching the approved read-back and the drafts.
- **RF7:** accepted. Stale passages are marked or updated, H-L1 gets the eight headings, O17 is corrected and H-R19's garbled sentence is fixed.

**Terminal rule (D8).** No blocking defect. The remedies are further edits, so under D8 they need a new owner waiver. The planner recommends one more narrow pass, applied by the planner in one commit with the mechanical checks and a bounded re-check in this session (no new session), and the owner's answer on RF3 part 1. The alternative is to accept with RF1 to RF7 recorded as limitations carried to A4b.

**Status: stable,** with no blocking finding. Human Acceptance is held for the owner's choice and reading.

## Owner direction after the bounded review of D11

**Owner's words (2026-11-16, verbatim):**

> re the follow up items and the template. there should be a clear and unambiguous determination of a NEW IDEA or EXISTING IDEA/CHANGE; with a primary target. related targets is ok but my sense is that we need aprimary target that will receive the follow up directly.
>
> decision 3 - a proposed new idea that has not yet been taken up is a proposed idea./proto-idea. when any new idea  is propsoed these should be scanned for alignemnt/overloap with what the user states the want to work on. They should only be brought forward if there is alignment. and that alignment should be assessed at any time during planning/plan review where connections between an idea and related targets are assessed. but we shouldnt stop at evey planning stop to review unrelated propsoed ideas....

**Read-back.** The planner read this back in four points: (1) one
primary target per follow-up, decided at noting, confirmed with the
owner, opening the template, related targets context only, workers
suggest and the receiving action decides; (2) a proposed idea, never
orphaned, compared with what the owner wants to work on and brought
forward only when aligned, only where work is already compared with
related targets (`idea.intent`, `change.propose`'s solution review, plan
review, and noting), unrelated ones not shown, a settled boundary not
asked again, Q5's proposal kept, "merge" replaced by "drop"; (3) Review
Findings 1, 2 and 4 to 7 fixed in the same pass; (4) one commit, the
same checks, one isolated review (Opus 5.5 high), then Human Acceptance
after the owner reads the drafts. The read-back said its approval is
also the waiver for this pass.

**Owner answer:** "approve."

**Recorded as:** the readings approved; design D12 holds them, and its
item 4 is the owner's answer to the planner's Decision 1 (RF3 part 1).
A third, narrow waiver of D8's last-cycle rule, recorded as "waived",
not "passed". The terminal rule applies again after it.

**Precision recorded by the planner.** The read-back named plan review's
check as "another target"; in `review.planning` the comparison with
other ideas and changes is `objective-sound` and `solution-follows`,
which D12 names. `idea.propose-sequence` was not among the read-back's
points, so D12 removes D11's review of proposed ideas there.

## Bounded review of D12 (round 6)

### Stage 1 (isolated)

- **Session:** `e6c5cf68-c95d-47e2-8119-a400eb9b9d2e`, `claude-bridge/claude-opus-5-5`, high. Coverage `bounded`, owner-requested, round 6 under the owner's decision recorded above.
- **Result:** `C/evidence/2026-11-16-cr6-d12-bounded-opus-high.md`. No blocking finding; Review Findings 1 to 3, all non-blocking. The review of D11's findings: RF2 to RF7 resolved; RF1 resolved except one paragraph (RF3 below). Replays (b) and (h) pass, and an unrelated idea's stops do not show the proposed idea; (j) passes only by an unstated convention (RF2).
- **Reviewer limitation:** no shell. The planner's checks on `f7551dbb` are in `C/evidence.md` §15.

### Stage 2

Every finding is accepted as non-blocking:

- **RF1:** accepted. `routing.follow-up-outcomes` names `review.planning` as a place where proposed ideas are compared, but no held item gives A4b the text for `objective-sound` and `solution-follows`. An isolated plan review's worker is shown no follow-ups. The remedy is held item H-R20, with the launching step passing the aligned proposed ideas to the worker.
- **RF2:** accepted. When an existing proposed idea covers an item, the text does not say how to target it. The remedy is to say that it is targeted by its working name (`new idea: <its name>`), that the question says it "joins the proposed idea <name>", and that `for` governs after `point`.
- **RF3:** accepted. Six wording gaps: open-items "Before a close" lacks "or to the sequence itself"; "Choose the primary target" lacks the exception for another repository; a proposed idea has two definitions; "when a follow-up is noted" does not say what is brought forward; "Noted for X" gives the owner no stated way to redirect; and three framing passages (the sheet's opening and "Limits", mapping O5) lag behind D12.
- **Governance note:** accepted as information for the owner. Proposed ideas that never align are never shown again after their raising target's closing message, so they accumulate. This follows the owner's direction. The held cleanup-protocol follow-up (H-L1) is where tidying them could be designed.

**Terminal rule (D8).** No blocking defect. The remedies are further edits, so they need a new owner waiver. The planner recommends one last wording pass, applied by the planner in one commit with the mechanical checks and no further review session, because the fixes are wording and one held item inside D12. The alternative is to accept with RF1 to RF3 recorded as limitations carried to A4b.

**Status: stable,** with no blocking finding. Human Acceptance is held for the owner's choice and reading.

## Owner answer after the bounded review of D12

**Asked:** (a) one last wording pass, the planner fixing Review Findings 1 to 3 in one commit with the same checks and no further review session, needing one more waiver of D8's last-cycle rule; or (b) accept with the three findings recorded as limitations for A4b. The planner recommended (a).

**Owner answer:** "approve."

**Recorded as:** (a). A fourth, narrow waiver of D8's last-cycle rule, recorded as "waived", not "passed". The wording pass is design D12, "After the review of D12". No review session follows it, by the owner's choice: the pass is checked mechanically only, and that is a limitation the owner accepted with (a). The governance note (proposed ideas that never align build up) is now stated in the sheet's "Limits".

## Human Acceptance (2026-11-16)

This is the change's one authoritative acceptance entry. The earlier "Human Acceptance" section under round 1 recorded it as pending.

- **Asked:** after the wording pass after the review of D12 (`68aba8e5`, checks at `5100d446`), the planner asked the owner to read the drafts and accept them. The reading list was `W/conversion/routing/for-owner.md` (the opening, "Limits" and "Owner answers") and `W/drafts/routing.md` ("Choose the primary target" and "Proposed ideas").
- **Owner answer:** "approve and complete."
- **Obligation:** the owner's acceptance of the delivery. That covers the drafts, the placements, the held items, `for-owner.md` with every question answered, the live result of S3, and the limitations stated below. The plan names no separate acceptance labels.
- **Result: passed,** by the owner's explicit words. It is not inferred.
- **Limitations accepted with it:**
  - The follow-up design (D10 to D12) is checked on paper only. No live run follows it (owner decision A). The rules a session always carries are byte-identical to the tested set.
  - The bounded reviews of D11 and D12 had no shell. The mechanical checks are the planner's own (`evidence.md` §14 to §16).
  - The last wording pass after the review of D12 had the mechanical checks only and no review session, by the owner's choice.
  - The helper `osgk follow-up` does not exist yet (H-A1d-1).
  - Items are carried to A4b (C3-1 to C3-3, H-A4b-3 to H-A4b-6, the held items H-R1 to H-R20) and A6b. The two borderline H-A4b-6 omissions stand.
  - Two workspace checks each show one merge-attributed "not in ledger" line (§12.5).
  - Proposed ideas that never align build up. The held cleanup-protocol follow-up is where tidying them could be designed.
- **Completion:** the same words approve Change Complete. Its launch through the session helper, with the completer role, is the next step.
