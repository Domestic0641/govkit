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
