# Plan review: answer-conversion-open-questions

## Round 1 (automatic, from Change Initiate)

### Preflight

- **Entry provenance:** automatic, from the Change Initiate checkpoint
  `55682469` (base `81a1ffe6`, branch `change/answer-conversion-open-questions`,
  worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/answer-conversion-open-questions`,
  clean).
- **Readiness:** `openspec status` shows that proposal, design and tasks are
  complete and specs are skipped (`skip_specs: true`, no delta files). Strict
  validation passes.
  - The proposal carries the Evidence and Acceptance Plan: Automated
    Evidence 1 to 5 and Human Acceptance 1 to 4.
  - The design carries the Documentation Plan (DP-1 to DP-7) and the effect
    envelope ("Local delivery only").
  - The workspace and `openspec-kit2/` are outside every accepted spec, so
    the result for every owner is unchanged-compatible.
  - The task ledger has seven groups and 16 tasks, each naming its
    settled-realization section, target and check.

  Result: `ready`.
- **Practice archive:** `openspec-archive-rehearsal.mjs --target-ref main`
  on `55682469` returned `passed`, with no paths and no whitespace findings.
- **Round count:** round 1 of the first count.
- **Coverage / rigor:** `new` / Focused, with an isolated read-only Stage 1
  at the host default `plan-reviewer` role, which is the owner's choice
  (Opus 5.5, medium). The plan is documentation-material: its risk is the
  fidelity of the settled text to the files and to the owner's answers. No
  accepted behaviour contract changes, and no live check is needed.
- **Isolated Stage 1 configuration:** local route, a contained Paseo
  `pi-reviewer` session started through `session-handoff.mjs start --kind
  plan --coverage new --round 1`.
  - Requested and observed model: `claude-bridge/claude-opus-5-5` at medium.
  - Session `bab431c4-490f-460a-91a4-d37b31245d81`, title "Review #1
    [6a0280d2]". Cleanup succeeded and the post-check completed. The
    post-check cannot detect pushes, writes outside the reviewed worktree,
    or changes to other branches, worktrees or the stash.
  - Validation: markers and a Limitations section found, 11553 bytes, no
    problems. The result is usable.

### Stage 1 (isolated, verbatim)

> # Plan Review Stage 1: answer-conversion-open-questions @ 55682469
>
> **Target:** `openspec/changes/answer-conversion-open-questions/`, which contains the proposal, design, tasks, `drafts/settled-realization.md` (SR), `model-roles.yaml` and `.openspec.yaml`.
>
> **What I checked against:** the current worktree files that SR edits, in `W/drafts/{planning,frame,change,rules}.md`, `W/drafts/frame.mapping.md`, `W/STATUS.md`, `W/HANDOFF.md`, the for-owner sheets, the `K/templates/` files, `K/docs/infrastructure-requirements.md`, `W/bin/check-mapping.mjs`, `K/bin/lib/framework.mjs`, the archived B1b `baseline-v2.md` and the kit's `integrate-paths`.
>
> **Overall:** the plan is mostly sound. Every SR anchor I sampled exists as SR describes, and the scope boundaries and Human Acceptance plan fit the A3 objective. The material problems are inconsistencies the edits would leave in the drafts, mostly from §3 (overlap with sequenced work), plus one flaw in how the plan proves that edits landed.
>
> ## Review Finding 1: the new split and withdraw choices have no Options, Routes or Records behind them
>
> - **Source and target:** Stage 1; SR §3.1 and §3.2 (design D2; tasks 2.1 and 2.2).
> - **Claim:** SR adds overlap choices to `idea.intent` step 4 and `change.propose` step 5 as prose only.
>   - In `idea.intent`, "split" has the routing layer carry a correction to the other idea. The step's only Options are `approve and pursue now / revise / route elsewhere`. "pursue now" goes to `idea.research`, which carries nothing to the routing layer or the other idea.
>   - In `change.propose`, "split" and "withdraw the sequenced idea as superseded" are added. But the Options (`approve and start now / revise / route elsewhere / withdraw`), the Ask, the Routes and the Records are unchanged.
>   - The existing `withdraw` withdraws *this* idea, with a disposition in this idea's ledger. Nothing writes a superseded disposition in the *other* idea's ledger, which SR §3.4 now requires.
> - **Affected surface:** `W/drafts/planning.md` `idea.intent` and `change.propose`. A1b, A4a and C1 will read these.
> - **Evidence:** `planning.md` lines 34–42, 275–318; SR §3.1, §3.2, §3.4.
> - **Confidence:** high that the procedure fields don't express the new choices. Medium on whether this is A3's job or later work for A4a or the routing layer.
> - **Suggested remedy:** either the planner states the matching Options, Ask and route changes in SR, or the decision record names which part each later action or the routing layer must still define. The plan's "no new design" stance can stand only if the second is explicit.
> - **Permission:** none needed. This is a plan-fidelity question within the owner's approved #4 amendment.
>
> ## Review Finding 2: existing Notes would contradict the new overlap text
>
> - **Source and target:** Stage 1; SR §1.4, §2, §3.
> - **Claim:** both actions' Notes say overlap handling belongs elsewhere, and SR only adds provenance lines after them.
>   - `idea.intent` Notes: "Relationship to other ideas (related targets, merging, splitting, folding) is the routing layer's … this action covers one idea's own path, with one escape."
>   - `change.propose` Notes: "Two escapes at `approve-meaning`" and "Overlap introduced by the solution, and routing to an existing target, are the routing layer's."
>   - After SR, the steps approve splits and supersession inside the actions, while the Notes still say the opposite.
> - **Affected surface:** both actions' Notes in `planning.md`.
> - **Evidence:** `planning.md` line 70 and line 326.
> - **Confidence:** high.
> - **Suggested remedy:** SR replaces or qualifies those Notes sentences.
> - **Permission:** the owner's #4 amendment.
>
> ## Review Finding 3: the new "no stop after approval" sentence conflicts with existing approval text
>
> - **Source and target:** Stage 1; SR §1.1, step 4 append.
> - **Claim:** the new sentence "After approval, correct anything inside the approved intent without a stop; stop again only for a change to the objective's shape" conflicts with two passages SR leaves in place:
>   - step 4 itself: "a materially different entry needs a new approval";
>   - step 5 `write-intent`: repair "only where the existing approval already covers that exact safe correction".
>
>   An entry whose open questions, evidence or deferrals change materially, but whose shape doesn't, would get opposite answers.
> - **Affected surface:** `idea.intent` steps 4 and 5.
> - **Evidence:** `planning.md` lines 33 and 37.
> - **Confidence:** medium. The authors may intend "inside the approved intent" to mean only covered corrections.
> - **Suggested remedy:** reword so the two rules match, or SR states which rule wins.
> - **Permission:** the owner's H1 decision boundary.
>
> ## Review Finding 4: the one-item sequence rule describes an edit no action performs
>
> - **Source and target:** Stage 1; SR §3.3 (answers HANDOFF #12).
> - **Claim:** the new `idea` Write rule says that when a correction leaves one item, "the sequence entry is removed from the artifact" on `idea.propose-sequence`'s single change route.
>   - That route has no Mutates and no Records for the `idea` artifact. It only writes the sequencing decision.
>   - The sequence entry's write mode is `update`, and no mode or Effects covers removing it.
> - **Affected surface:** `planning.md` `idea.propose-sequence` lines 196–237 and the `idea` Write rules.
> - **Evidence:** as cited. I couldn't check whether "removed" is the owner's own answer, because the walkthrough session isn't available. The owner's quoted words in SR §3 don't mention a sequence left with one item.
> - **Confidence:** medium.
> - **Suggested remedy:** state the route's artifact effect, or leave the procedure change to A4a or A1 and say so. Separately, confirm that "removed" is the owner's answer and not the planner's choice; the proposal's "no new design" rule depends on that.
> - **Permission:** authority for this answer is unverified (see Limitations).
>
> ## Review Finding 5: leftover text would still say the old thing
>
> - **Source and target:** Stage 1; SR §4, §6, §8, §9.1, §11, §13.3.
> - **Claim:** these passages are not in SR's edit list and would contradict the answers:
>   1. **`K/templates/idea-ledger/review.md` line 1** still says "Properties: subject (intent | research | sequence | meaning)". The OLD-string check in Automated Evidence 3 would still pass.
>   2. **The rest of mapping Q2.** SR changes only the start and end of `frame.mapping.md` Q2. The middle still says it "is not a helper a step or another command calls on its own, so it stays text … and gets no id."
>   3. **The `integrate` Commands row note** (line 57) still says "`integrate-paths` kept as text (confirmed…)".
>   4. **The `blocked-route` rows** in `frame.mapping.md`: the PA14 row (line 89) still lists "the return condition (G80)", which A3 drops. The layout row (line 14) still says "Status, Statement, Kit source".
>   5. **The "Pending you" result string** for `frame/for-owner.md` line 133 leaves out "the intent summary naming capabilities". The plan settled that (`idea.summary` keeps its definition), so it would still read as pending.
>   6. **`K/templates/examples/change-ledger/evidence.md`** gets no Verification section, so the example entry no longer matches its template. D4's "example runs are A1b's" doesn't clearly cover this one-entry example.
> - **Confidence:** high for 1–3, medium for 4–6.
> - **Suggested remedy:** add these to SR, or name each as deliberately left with a reason.
> - **Permission:** within the existing scope boundaries, except item 6, which needs one more template-example path.
>
> ## Review Finding 6: the "landed exactly once" check gives false results for multi-line text
>
> - **Source and target:** Stage 1; Automated Evidence 3 and task 7.1.
> - **Claim:** `grep -cF` treats each line of a multi-line pattern as a separate pattern and counts matching lines.
>   - The multi-line NEW blocks (§9.1 command and catalogue blocks, §11.3 topics, §12, §13.1) can't return 1. Lines such as `**Status:**` and `draft` match many places.
>   - Some NEW strings repeat on purpose, such as the Summary lines and the `(owner, 2026-11-02, A3)` tag.
>   - The check would report false exceptions that go back to the planner, or the executor would have to invent a different check.
> - **Second, smaller problem:** Automated Evidence 4 lists all of §11 as agent-read. But §11.1 appends "(A3, owner 2026-11-02)" to the frame Preamble intro, so the hygiene grep is unclear for that line.
> - **Confidence:** high for the `grep` behaviour.
> - **Suggested remedy:** define the landing check per block, for example a distinctive first line plus a heading count, and exclude the intro line from Automated Evidence 4 explicitly.
> - **Permission:** none needed (proof design).
>
> ## Review Finding 7 (low): the blocked-route answer adds stops at steps with no Stop field
>
> - **Source and target:** Stage 1; SR §6.
> - **Claim:** the new text says that when only an owner decision remains, "the action stops at its step, asks the owner and continues". That applies to any step, including steps without a `Stop` field. This may go beyond the schema's declared-stop model, which is A4a's concern.
> - **Confidence:** low.
> - **Suggested remedy:** the planner confirms this matches G55 and the schema, or names it as schema wording for A4a.
> - **Permission:** owner decision HANDOFF #18.
>
> ## Review Finding 8 (low): the proposal's list of answered HANDOFF items is inaccurate
>
> - **Source and target:** Stage 1; proposal "Why".
> - **Claim:** the proposal says A3 answers "HANDOFF §c items 10 and 12 to 21 and 28". But item 14 is out of scope, and items 20, 21 and 28 become Human Acceptance readings rather than answers. SR §13.1 states this correctly.
> - **Confidence:** high.
> - **Suggested remedy:** align the proposal's wording with SR §13.1.
>
> ## Checked with no finding
>
> - **Scope boundaries:** they cover every SR target path, and the checkers can't modify those files.
> - **SR anchors:** each sampled anchor occurs as SR says. That includes the two occurrences in §1.4, which SR handles explicitly.
> - **Preamble text:** `framework.mjs` treats it as free text, so the new Summary fields and topics won't add parser problems.
> - **New command:** the `integrate-paths` fields match the Commands catalogue, and the command exists in the kit (`./osgk integrate-paths`).
> - **New topics:** the how-to-work and how-to-read-a-step text matches B1b `baseline-v2.md`, with the card pointers removed as D4 says.
> - **Scope:** D1 models, D5 overlay, the effect envelope, `skip_specs` and Human Acceptance timing all fit a records-only change.
>
> ## Limitations
>
> - I couldn't inspect the walkthrough (planner session `01a19d47`) or the plan-confirmation session. The owner's authority is checked only against the quotes in SR and the proposal, which matters most for Review Finding 4 and SR §9.2 and §10.
> - I ran nothing; my tools are read-only. I didn't verify design D3's before-counts at base `81a1ffe6` or at HEAD, and I didn't check that `openspec validate --strict` passes for a change with `skip_specs` and no deltas.
> - I didn't confirm every SR anchor with exact counts. I sampled most of them by grep; some lines were truncated in the output.
> - I didn't fully read `drafts/planning.mapping.md`, `W/conversion/change/ledger.md` row R44, schema §3, §6 and invariant 14, or the full HANDOFF and STATUS.
> - I didn't check that the findings-route Statement matches the schema.
> - I didn't judge whether the A1b, A4a and C1 roadmap items expect the gaps in Review Findings 1 and 4 to be left to them.
### Stage 2

The presiding planner checked each finding against the files at `81a1ffe6`,
and the authority against the source walkthrough and this change's plan
confirmation.

- **Review Finding 1 (no Options, Routes or Records for split and withdraw):
  accepted.** The procedure fields confirm the finding.
  - **Correction C1:** each disposition is mapped to an existing Option, and
    the Asks say so.
    - At `idea.intent`, withdraw is "route elsewhere" and split is "approve
      and pursue now". The intent states the boundary and the other idea's
      correction.
    - At `change.propose`, split and supersede are "approve and start now",
      with the design naming the correction or the supersession.
  - The routes that carry these to the other idea are named as A4a's to
    state, in the Notes, the decision log and design D4.
  - This is fidelity within the owner's #4 answer; no new disposition is
    added. Route: Change Update, bounded.
- **Review Finding 2 (Notes contradict the overlap text): accepted.**
  - **Correction C2:** in `idea.intent`'s and `change.propose`'s Notes,
    REPLACE the two sentences with ones that keep the routing layer's role
    (carrying and writing to other ideas) and state that the owner disposes
    at the stop.
- **Review Finding 3 (stop rules conflict): accepted.** The owner's H1
  decision boundary governs: the owner approves the shape, and a later
  change stops only if it alters the shape.
  - **Correction C3:** step 4's "a materially different entry needs a new
    approval" and step 5's repair condition are reworded to the shape. The
    appended sentence names the four shape elements.
- **Review Finding 4 (one-item sequence edit has no action): accepted, in
  part.**
  - **Authority holds.** The owner confirmed the plan's point 1: "A one-item
    sequence stops being a sequence: its entry is replaced, git keeps the
    history, and the ledger records a 'single change' decision." SR said
    "removed".
  - **Correction C4:** SR now uses the approved word, "replaced", and quotes
    that authority. `idea.propose-sequence`'s Notes name the route's Mutates
    and Records for A4a, as does the decision log.
- **Review Finding 5 (leftover old text): accepted, all six.**
  - **Correction C5:**
    - the template's leading-comment Properties line;
    - the whole Q2 bullet, rewritten;
    - the `integrate` row note;
    - the PA14 `blocked-route` row and the layout row;
    - the "Pending you" result string, which now includes the intent
      summary;
    - the one-entry evidence example, which gets a Verification section.
      Its path is added to Boundaries, and the run example stays A1b's.
- **Review Finding 6 (multi-line `grep -cF`): accepted.**
  - **Correction C6:** Automated Evidence 3 now checks multi-line blocks by
    heading or first line plus heading counts, and leaves out strings
    repeated on purpose.
  - Automated Evidence 4 leaves out the §11.1 file intro line, Notes, Kit
    source and mapping rows.
  - Task 7.1 follows both.
- **Review Finding 7 (stops at steps without a Stop field): accepted as a
  named handoff.**
  - **Correction C7:** G55 places a lone owner decision as a stop, not a
    block, which is what the owner chose. The `blocked-route` Kit source and
    the decision log name the schema wording, "which steps may stop", as
    A4a's.
- **Review Finding 8 (the proposal's list of answered items): accepted.**
  - **Correction C8:** the proposal's Why now lists items 10, 12, 13 and 15
    to 19 as answered, 20, 21 and 28 as the readings, and 14 as A1's and
    A4's.

No correction changes protected meaning: each one carries an owner answer
more faithfully, or improves proof. Nothing needs the owner's decision
before the update.

**Correction packet for Change Update (bounded):**

- Paths: `drafts/settled-realization.md` (C1 to C5, C7, and the §13.1 and
  §14 lines), `proposal.md` (C5's Boundaries line, C6, C8, and the A4a
  non-goal), `design.md` (D4 bullets, DP-4), `tasks.md` (2.1, 2.2, 3.1,
  3.2, 3.3, 5.1, 7.1), and this record.
- Validation: strict `openspec validate`, status, and the whitespace check
  against `81a1ffe6`.
- Checkpoint: the reviewer relied on `55682469`, which is preserved. The
  correction and this record go in one `update:` successor.
- Return: Plan Review round 2, bounded, context-integrated.

## Round 2 (automatic, from Change Update)

### Preflight

- **Entry provenance:** automatic, from the Change Update successor
  `47ee3389`.
  - Base `81a1ffe6`.
  - Predecessor `55682469` preserved.
  - Branch `change/answer-conversion-open-questions`; worktree clean.
- **Readiness:** the plan is complete and strict validation passes.
  `skip_specs: true` is unchanged, with no delta files. The evidence labels
  are unchanged: Automated Evidence 1 to 5 and Human Acceptance 1 to 4.
  Result: `ready`.
- **Practice archive:** `passed` on `47ee3389`, with no paths and no
  whitespace findings.
- **Round count:** round 2 of the first count.
- **Coverage / rigor:** `bounded` / Focused, context-integrated in this
  session. The correction replaced neither the result nor its framing.

### Stage 1 (context-integrated)

Each round 1 finding was checked against the corrected plan at `47ee3389`,
and each new OLD anchor was confirmed once at the base with `grep -cF`:

- the step 4 approval sentence and Ask;
- the step 5 repair clause;
- both Notes sentences;
- `change.propose`'s Ask;
- the template's Properties line;
- the `integrate` row note;
- the PA14 and layout rows;
- the "Pending you" clause.

Findings:

- **RF1:** C1 maps each disposition to an existing Option, and the Asks say
  so. The carrying routes are named for A4a in the Notes, design D4, the
  proposal's non-goals and the decision log. Realized.
- **RF2:** C2 replaces both Notes sentences, and neither now contradicts the
  steps. Realized.
- **RF3:** C3 states step 4, step 5 and the appended sentence in the same
  four shape elements. Realized.
- **RF4:** C4 uses "replaced", quotes the owner's confirmation, and adds the
  A4a line to `idea.propose-sequence`'s Notes. Realized.
- **RF5:** C5 places all six items. Task 5.1 checks the Properties line and
  both Verification sections. Realized.
- **RF6:** C6 is written into Automated Evidence 3 and 4 and task 7.1. The
  Summary count is six in `frame.md` (three topics plus three new) and one
  in `change.md`. Realized.
- **RF7:** C7 extends the `blocked-route` Kit source and the decision log.
  Realized.
- **RF8:** C8 corrects the proposal's Why. Realized.
- **Newly found:** SR §1.4 calls its provenance anchor "the first of its two
  occurrences", but the anchor occurs once. SR's check-then-fallback
  instruction still places the edit correctly in `idea.intent`'s Notes, so
  the inaccuracy does not block. Recorded here for the executor.

### Stage 2

No item needs disposition.

**Acceptance preview:**

- Automated Evidence 1: checker problem counts equal design D3, and changed
  warning counts are explained.
- Automated Evidence 2: the framework and server checks report 0 problems.
- Automated Evidence 3: the landing checks pass.
- Automated Evidence 4: the hygiene grep has no hits.
- Automated Evidence 5: the boundaries hold, validation passes, and the
  whitespace check passes.
- Human Acceptance 1 to 4: after Change Review, the owner judges fidelity,
  then does the three readings.

The plan is **stable**.

**Execution authority:** Plan Review does not authorize execution. The
owner's plan confirmation ("Everything else ok", 2026-11-02) approved the
plan, but this record does not show that it covered starting Change
Execute. Execute therefore waits for the owner's explicit yes to launch a
fresh worker session under the change overlay (Opus 5.5, medium).
