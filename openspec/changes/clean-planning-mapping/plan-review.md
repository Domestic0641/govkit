# Plan review: clean-planning-mapping

## Round 1 (automatic, from Change Initiate)

### Preflight

- **Entry provenance:** automatic, from the Change Initiate checkpoint
  `253909ba` (base `5ecaeea7`, branch `change/clean-planning-mapping`,
  worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/clean-planning-mapping`,
  clean).
- **Readiness:** `openspec status --json` reports `isPlanningComplete: true`
  with `proposal.md`, `design.md` and `tasks.md` at the schema-reported paths
  and `specs` skipped. Strict validation passes. The proposal carries the
  Evidence and Acceptance Plan with sequential labels Automated Evidence 1 to
  6 and Human Acceptance 1; the design carries the Documentation Plan (DP-1 to
  DP-10) and the effect envelope ("Local delivery only"). `skip_specs: true`
  with no delta files; the workspace is outside every accepted spec, so no
  accepted owner is affected (unchanged-compatible for all). Task ledger: six
  groups, 15 tasks, each naming its settled-realization section, target and
  check. Result: `ready`.
- **Practice archive:** `openspec-archive-rehearsal.mjs --target-ref main`
  returned `passed` on `253909ba`: no paths, no whitespace findings, spec
  combination passed.
- **Round count:** round 1 of the first count.
- **Coverage / rigor:** `new` / Focused, isolated read-only Stage 1 at the
  host default `plan-reviewer` role. Reasons:
  - the owner's run outline (2026-11-02) names isolated Stage 1 at host
    default for this change's Plan Review, with this planner presiding;
  - the plan is documentation-material: it edits ten workspace files by
    settled text, and the risk is fidelity of that text to the files and of
    the tasks to the owner-approved meaning;
  - no accepted behaviour contract changes and no live checks are needed.
- **Isolated Stage 1 configuration:** local route, contained Paseo
  `pi-reviewer` session through `session-handoff.mjs start --kind plan
  --coverage new --round 1`; pair from the host `plan-reviewer` role.
  Result: `paseo-session: contained (pi-reviewer)`; requested and observed
  `claude-bridge/claude-opus-5-5` at medium; session
  `63c2f899-ded5-4d04-b009-a86ebdd5eafd`, title "Review #1 [8b4fc5cc]";
  cleanup true; repository post-check completed (it cannot detect pushes,
  writes outside the reviewed worktree, or changes to other branches,
  worktrees or the stash). Validation: markers and Limitations found, 9611
  bytes, no problems. Usable.

### Stage 1 (isolated, verbatim)

> # Plan Review Stage 1: clean-planning-mapping
>
> **Target:** `change/clean-planning-mapping@253909ba` (base `main@5ecaeea7`), the folder `openspec/changes/clean-planning-mapping/`. The review was isolated, read-only and advisory.
>
> **Overall:** The plan mostly serves roadmap item A2 well, and its fixed edit text is mostly accurate. I checked it against the workspace files and almost every anchor is where the plan says:
>
> - The ledger rows R140b, R944, R983, R601c and the nine review-sequence rows exist, and R1220 is the last row.
> - The planning drafts have the text the edits replace at lines 211, 214, 250, 259, 262, 265 and 498.
> - The rules drafts have the "In a review" sentence, and "No planning group." appears three times with only the one at line 712 targeted.
> - The frame drafts have the `record-header` topic at line 34, the "through its helper;" phrase, and the `plan-readiness` and `reviewer-dispatch` commands.
> - The catalogue entry follows the existing shape. `STATUS.md` has the line to replace (line 98) and the section heading to insert after (line 216).
>
> The rejected simpler option (add only Part F and the G31 fix) is correctly rejected against the roadmap's proof. Five findings follow. One of them (Review Finding 1) means a task cannot be carried out mechanically.
>
> ## Findings
>
> ### Review Finding 1: The settled text puts the new "Part A" groups G91–G93 in Part E
>
> - **Source:** additional Stage 1 defect.
> - **Target:** the settled realization §2.2, and its echoes in §1.4, §2.3 and §5; tasks 2.2 and 6.2; Automated Evidence 4.
> - **Claim:** §2.2 says "New Part A groups, appended after G90 (before '## Awaiting the owner' is fine)". G90 is not in Part A. In `W/conversion/planning/distillation.md`:
>   - Part A runs from line 9 to line 229 and ends with G26 under `### change.propose`.
>   - G90 is at line 690, inside `## Part E. Decision rows added in pass 4b` (line 642).
>   - So following the text literally puts G91–G93 in Part E.
> - **What goes wrong:** Several approved texts would then say something false:
>   - the ledger notes ("`; A2: Part A G91`", §1.4);
>   - the Part B intro sentence ("were moved to Part A (G91, G92; A2)", §2.3);
>   - the roadmap's proof ("The ten PA16 rows sit in Part A groups");
>   - Automated Evidence 4 ("under its Part A group");
>   - task 2.2's check ("under the right parts").
>
>   Under D4 the executor would have to send this back, so Change Execute cannot run it mechanically as planned.
> - **Evidence:** headings at `distillation.md:9, 191, 229, 233, 642, 690, 696, 724`.
> - **Confidence:** high.
> - **Suggested fix:** The planner settles the placement before execution. The fix closest to the approved meaning: insert G91 at the end of Part A's `### idea.propose-sequence` subsection (after G21), and G92 and G93 at the end of `### change.propose` (after G26). Group numbers would then be out of order there. The alternative is to keep them in Part E and change every "Part A" wording, but that changes owner-approved text and the roadmap's proof wording, so it needs the owner's confirmation.
> - **Permission:** none supplied. The owner's approval covers "Part A" groups. It does not cover putting them anywhere else.
>
> ### Review Finding 2: The G87 note quotes text that G87 does not contain
>
> - **Source:** additional Stage 1 defect.
> - **Target:** settled realization §2.3, the bullet for G86 and G87.
> - **Claim:** The same dated note is appended to both groups: "'goes to review.sequence' / 'review.meaning' name retired actions…". G86 does say "goes to review.sequence" (line 672). G87 (line 678) never names `review.meaning`. The stale item the audit flagged for G87 is "routes `park`", and G87's heading already marks that as "(superseded 2026-10-27)". Appended to G87, the note describes words that are not there.
> - **Evidence:** a grep of the distillation for `review\.meaning` finds no hit in G87. The audit-rerun's Part 2 flags G87 only for "routes `park`".
> - **Confidence:** high.
> - **Suggested fix:** Either append the note to G86 only, or write a G87 note that matches G87's actual text. Either way, record how PA18 is resolved for G87 (the park route is already marked superseded in the heading).
> - **Permission:** none. This is a change to owner-approved wording, so the planner should treat it as a small correction to bring back to the owner, not something the executor decides.
>
> ### Review Finding 3: Task 5.1's check contradicts the settled text for the launch prompt
>
> - **Source:** additional Stage 1 defect.
> - **Target:** task 5.1 against settled realization §7.
> - **Claim:** §7 says the prompt's "Apply" part is §1–§6 condensed. Those sections write the ledger, the distillation, the four planning, rules and frame drafts, their mapping files and the frame catalogue additions. Task 5.1 requires the Apply part to name "every file in the Boundaries write list and no other". That list also contains `STATUS.md`, `progress.md`, the launch prompt itself and the change folder, which §7–§8 handle outside Apply. In the existing R2+R4 prompt, the STATUS step comes after the edit instructions. A faithful prompt therefore fails this check.
> - **Confidence:** high.
> - **Suggested fix:** Reword the check, for example: "the Apply part names every file §1–§6 write and no other; the Commit/records part names `STATUS.md` and `progress.md`."
> - **Permission:** none needed beyond a planner correction to the tasks. The protected meaning is unchanged.
>
> ### Review Finding 4: The write set goes beyond the roadmap's A2 boundary, and the plan does not say so
>
> - **Source:** additional Stage 1 governance finding.
> - **Target:** the proposal's "Boundaries and non-goals" and "Origin" sections, against the roadmap's A2 entry (`roadmap.md:245-246`).
> - **Claim:** A2's boundary is "Only the planning workflow's ledger, distillation and drafts. No new design." The plan also writes:
>   - `drafts/rules.md`, `rules.mapping.md`, `frame.md` and `frame.mapping.md`;
>   - `conversion/frame/catalogue-additions.md`;
>   - `STATUS.md`;
>   - a new file in `conversion/propagation/`.
>
>   It also adds a new decision row (R1221) and a new command definition. Some of this is necessary: the A2 outcome itself requires declaring `record-header`, and audit PA29 names the frame files. The owner's "Approve" covered "boundaries". But neither the proposal nor the design records that the approved write set is wider than the roadmap's boundary sentence, or why. Change Review or A4a could read the frame, rules and STATUS edits as scope creep.
> - **Evidence:** `roadmap.md:237-246`; audit PA29 (`audit.md:302`); proposal "Boundaries and non-goals".
> - **Confidence:** medium. Authority appears to exist; what is missing is the record.
> - **Suggested fix:** Add one Origin bullet naming the files beyond the roadmap boundary, why each is needed (PA29's named targets, the provenance lines for G34, the R3 record pattern), and that the owner's 2026-11-02 "Approve" covers them. No roadmap edit is needed.
> - **Permission:** relies on the owner's existing approval as recorded; this finding adds none.
>
> ### Review Finding 5: Two placements are not fully settled (minor)
>
> - **Source:** additional Stage 1 defect.
> - **Target:** settled realization §2.3 and §2.4.
> - **Claim:**
>   - (a) "Move G28 under '### Held for review'" does not say where within that subsection (before G34?). Moving it also leaves "Held for change" numbered G27, G29–G33.
>   - (b) "Part F appended at the end of the file" would land after G89, which already sits oddly after `## Counts` (line 724).
>   - (c) The distillation's `## Counts` section has a dated paragraph for each earlier propagation. The plan adds none for A2, although A2 adds two grouped rows (R1220, R1221) and moves ten.
> - **Confidence:** high on the facts. These matter only because D4 tells the executor to return anything it cannot place.
> - **Suggested fix:** State exactly where G28 goes and where Part F goes relative to G89. Either add a Counts line, or state that none is needed.
> - **Permission:** none.
>
> ## Limitations
>
> - I could not run anything (read-only with no shell). The checkers, the framework and server checks, `openspec validate` and the planner's dry-run were not reproduced. The before-counts in D3 and the claim that Part F plus G31 reach 0 warnings were checked only by reading the code. I read `check-mapping.mjs` lines 25–160 and found the citation and grouping logic consistent with the plan's approach.
> - I did not run the `framework.mjs` parser. So I did not confirm that a `## record-header` heading under both `# Preamble` and `# Commands` in `frame.md` parses without a collision, or what the frame checker's counts will be afterwards. The design already lists this as a risk.
> - Many ledger rows were truncated at 500 characters. I confirmed the destinations of R140b, R140c, R143, R480, R483, R484 and R601c in full. For R144, R953, R975 and R1001 the destination columns were cut off, and I did not re-read them.
> - I did not verify the owner's approvals in planner session `01a19c66-…`. I relied on the record in the plan and the settled realization.
> - I did not read `launch-prompt-remediation-r2-r4.md` in full, only enough to compare its shape with task 5.1, nor `progress.md`.
> - Not raised as a finding: Part A groups G17 (lines 153, 157) and G21 (line 185) still name `review.sequence` in their surviving statements. This is outside PA16–PA18 and PA29, but A4a may want to know before it adopts the drafts.
> - Not raised as a finding: `plan-review.md` names the reviewer role `stage-1-plan-review` while design D1 says `plan-reviewer`. This looks like a naming slip only.

### Stage 2

The presiding planner checked each finding against the workspace files at
`5ecaeea7` before deciding.

- **Review Finding 1 (G91 to G93 would land in Part E): accepted, blocking.**
  Confirmed: `distillation.md` Part A ends at G26 (line 229); G90 is at line
  690 inside Part E. The owner approved "Part A groups", and every dependent
  text (the ledger notes, the Part B intro sentence, the roadmap's proof,
  Automated Evidence 4) says Part A. The placement instruction "after G90"
  was an error in the settled text. Correction within protected meaning:
  G91 is inserted at the end of Part A's `### idea.propose-sequence`
  subsection (after G21's Cut paragraph); G92 and G93 at the end of
  `### change.propose` (after G26's Cut paragraph). Group numbers are then
  out of order inside Part A, as G89 and G90 already are elsewhere. Route:
  Change Update, bounded.
- **Review Finding 2 (G87 note quotes text G87 lacks): accepted, blocking.**
  Confirmed: G87 (line 678) says "until a review routes a meaning correction
  back" and never names `review.meaning`; G86 (line 672) does say "goes to
  review.sequence". The approved intent is a dated note retiring the action
  names in favour of the review steps. Correction within that meaning: G86
  gets the note for `review.sequence` only; G87 gets a note that quotes its
  own words and points at the `review-meaning` step (G93), and records that
  the park route is already marked superseded in its heading. The owner sees
  this wording change in the handoff. Route: Change Update, bounded.
- **Review Finding 3 (task 5.1 check contradicts §7): accepted.** The Apply
  part of the prompt covers §1 to §6; `STATUS.md`, `progress.md` and the
  prompt file belong to its Commit part. Task 5.1's check is reworded.
  Route: Change Update, bounded.
- **Review Finding 4 (write set wider than the roadmap's boundary sentence,
  unrecorded): accepted.** The owner's "Approve" covered the boundaries in
  the preview, which listed the rules, frame, catalogue, STATUS and
  propagation files. The proposal's Origin gains a bullet naming those files,
  why each is needed, and that approval. No roadmap edit. Route: Change
  Update, bounded.
- **Review Finding 5 (two placements and a Counts line unsettled):
  accepted.** (a) G28 moves to immediately before G34 under "### Held for
  review"; the Held-for-change numbering gap (G27, G29 to G33) is accepted,
  as rows and groups are never renumbered. (b) Part F is inserted
  immediately before "## Awaiting the owner", so Parts A to F are
  contiguous; G89 stays where it is. (c) One dated Counts paragraph for A2
  is settled in the corrections section. Route: Change Update, bounded.
- **Nonblocking, recorded:** Part A groups G17 and G21 still say
  `review.sequence` in their surviving statements. Outside PA16 to PA18 and
  PA29; left for A4a and noted in the proposal's Origin. The Preflight
  section named the reviewer role `stage-1-plan-review`; the helper's
  selection reports `plan-reviewer`, and the record now says so.

**Correction packet for Change Update (bounded, this session).**

- Changed meaning: none. Preserved: the outcome, boundaries, effect envelope,
  evidence labels and models as confirmed on 2026-11-02.
- Affected paths: `drafts/settled-realization.md` (append a
  "Corrections settled at Plan Review round 1" section; the approved text
  above it stays verbatim), `proposal.md` (Origin bullets; the "verbatim"
  sentence), `design.md` (Context and DP-2 reference the corrections
  section), `tasks.md` (2.2, 2.3, 5.1).
- Validation: strict `openspec validate`, status, whitespace check against
  the base `5ecaeea7`.
- Checkpoint: `253909ba` was relied on by the isolated reviewer and is
  preserved; the correction and this record go in one `update:` successor.
- Return: Plan Review round 2, bounded, context-integrated.

## Round 2 (automatic, from Change Update)

### Preflight

- **Entry provenance:** automatic, from the Change Update successor
  `a3867b7f` (base `5ecaeea7`, predecessor `253909ba` preserved, branch
  `change/clean-planning-mapping`, worktree clean).
- **Readiness:** `isPlanningComplete: true`; strict validation passes;
  `skip_specs: true` unchanged with no delta files; evidence labels unchanged
  (Automated Evidence 1 to 6, Human Acceptance 1). Result: `ready`.
- **Practice archive:** `passed` on `a3867b7f`; no paths, no whitespace
  findings.
- **Round count:** round 2 of the first count.
- **Coverage / rigor:** `bounded` / Focused, context-integrated in this
  session. The correction replaced neither the result nor its framing.

### Stage 1 (context-integrated)

Each round 1 finding checked against the corrected plan at `a3867b7f`:

- RF1: corrections C1 places G91 after G21 and G92, G93 after G26, inside
  Part A; task 2.2 checks the headings order; the "Part A" wordings and
  Automated Evidence 4 are now true. Realized.
- RF2: C2 gives G86 and G87 separate notes quoting their own text; task 2.3
  names them. Realized.
- RF3: task 5.1's check now matches §7's Apply and Commit parts. Realized.
- RF4: the proposal's Origin records the files beyond the roadmap sentence,
  why each is needed, and the covering approval. Realized.
- RF5: C3 (G28 before G34), C4 (Part F before "Awaiting the owner") and C5
  (the Counts paragraph) settle the placements; tasks 2.2 and 2.3 reference
  them. Realized.
- Newly introduced defects: none found. C5's Counts paragraph states the
  checker result that task 2.4 and 6.1 verify; if either fails, the executor
  returns to the planner before the line can stand.

### Stage 2

No item needs disposition. Acceptance preview: Automated Evidence 1 (planning
checker 0/0), 2 (frame and change unchanged from D3), 3 (framework and server
checks), 4 (ten PA16 rows in Part A with conditions placed or dropped), 5
(hygiene grep explained), 6 (boundaries, validation, whitespace); Human
Acceptance 1 (owner reads the evidence and the new groups and clauses, decides
satisfaction) after Change Review. The plan is **stable**.

Execution authority: the owner's 2026-11-02 "Approve" (proposal Origin)
covers Change Execute of this stable plan; Execute starts in a fresh worker
session under the change overlay (Opus 5.5 medium), with
`--approval-source plan-confirmation`.

## Round 3 (from Change Review round 1, CR-1 to CR-4)

### Stage 2

Entered from `findings.md` round 1 in this planner. Findings CR-1 to CR-4 are
dispositioned there; this section records the plan correction and its
coverage.

- **Protected meaning:** unchanged. Outcome, boundaries, effect envelope,
  evidence labels and models as confirmed on 2026-11-02. The corrections
  settle two more placement and wording points of the settled text (C6, C7),
  fix record attribution in the design and proposal, and add the remediation
  tasks.
- **Correction packet (bounded, this session):**
  - `drafts/settled-realization.md`: append C6 (G38 and G39 Rows sub-labels
    relabelled by current destination, row ids unchanged) and C7 (the R3
    record's working-tree sentence reworded to the truth);
  - `design.md` Context: the four items are `audit.md` Part 5; the rerun's
    item is `audit-rerun.md` PA35 and its Part 2 bullet;
  - `proposal.md` Why and Origin: same attribution; rerun dispositions gain
    "absorbed: PA35's planning part";
  - `tasks.md`: new group 7 with the three remediation tasks (C6, C7, the
    final pre-integration run recorded in `evidence.md` only).
- **Coverage:** bounded. Return: Plan Review round 4 in this session, then
  Change Execute remediation, then Change Review round 2.

## Round 4 (automatic, from Change Update)

- **Preflight:** bounded, context-integrated; base `5ecaeea7`; predecessor
  `047662f4` preserved (the isolated Change Review relied on it); strict
  validation passes; `skip_specs: true` unchanged; task ledger 20 tasks, 3
  remaining (group 7). Round 4 of the first count (round 3 was the Stage 2
  routing section, not a review of a correction).
- **Stage 1:** C6 and C7 appended to the settled realization with exact
  replacement text; design Context and proposal Why and Origin corrected per
  CR-2; group 7 tasks name their target, check and proof, including the
  final pre-integration run recorded in `evidence.md` only (CR-4). No new
  defect.
- **Stage 2:** no item. The plan is **stable**. Execution authority: the
  owner's 2026-11-02 "Approve" covers Change Execute remediation of this
  stable plan.
