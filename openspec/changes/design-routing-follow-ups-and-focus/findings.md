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
