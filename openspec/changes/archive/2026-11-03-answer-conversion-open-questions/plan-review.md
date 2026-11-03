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

## Round 3 (owner-requested)

### Preflight

- **Entry provenance:** the owner asked for one more review after the plan
  was recorded stable: "Okay, let's do one more review, plan review with Opus
  High." (2026-11-02). Checkpoint `6c371917`; worktree clean.
- **Readiness:** unchanged from round 2. Result: `ready`.
- **Practice archive:** `passed` on `6c371917`, with no paths and no
  whitespace findings.
- **Round count:** round 3 of the first count.
- **Coverage / rigor:** `bounded` / Focused, with an isolated read-only
  Stage 1 at the owner's choice of Opus 5.5 at high. The owner asked for
  independent eyes on the round 1 corrections, which round 2 checked only in
  this session.
- **Isolated Stage 1 configuration:** local route, a `pi-reviewer` session
  started through `session-handoff.mjs start --kind plan --coverage bounded
  --round 3`.
  - Requested and observed model: `claude-bridge/claude-opus-5-5` at high.
  - Session `ecb1109b-7635-41d6-bf5b-271ff5ad1ae5`. Cleanup succeeded and the
    post-check completed.
  - Validation: markers and a Limitations section found, 15514 bytes, no
    problems. The result is usable.

### Stage 1 (isolated, verbatim)

> # Plan Review Stage 1 (isolated): answer-conversion-open-questions @ 6c37191
>
> **Target:** `openspec/changes/answer-conversion-open-questions/` at `6c37191` (HEAD of `change/answer-conversion-open-questions`; commit "review: Plan Review round 2 …; plan stable"). The folder holds the proposal, design, tasks, `drafts/settled-realization.md` (SR), `model-roles.yaml`, `.openspec.yaml` and `plan-review.md` (rounds 1 and 2).
>
> **Checked against:** the files at the worktree:
> - `W/drafts/{planning,frame,change,rules}.md` and `frame.mapping.md`, plus `planning.mapping.md` for comparison
> - `W/conversion/frame/{for-owner,catalogue-additions}.md`, `W/conversion/{planning,change}/for-owner.md` and change ledger row R44
> - `W/STATUS.md`, `W/HANDOFF.md` and `W/bin/check-mapping.mjs`
> - the `K/templates/` and `K/templates/examples/` files, `K/docs/infrastructure-requirements.md` and `K/schema/action-schema.md` (§3, §6, invariant 14)
> - the archived B1b cards (`baseline-v2.md`, `h1.md`), the roadmap's A3 and A4a items and the roadmap review's B1 entry
> - `.openspec-kit/standards/review-and-response.md` (review isolation rules)
>
> **Overall:** the plan is close to sound.
> - Every SR anchor I checked exists as SR describes, including both `change.propose` Notes sentences, the `project.context` paragraph, the `blocked-route` Statement and Kit source, the mapping rows at lines 13, 14, 34, 57, 89 and 116, the template lines, the infrastructure open questions and the STATUS and HANDOFF anchors.
> - The round 1 corrections (C1 to C8) are in the text.
> - Round 2 being context-integrated follows `review-and-response.md` (a later correction return is reviewed context-integrated).
>
> The findings below are what the edits would still leave inconsistent, or what SR carries less exactly than its own sources.
>
> ## Review Finding 1: kit examples would still say the superseded sequence entry is an open owner question and is left as it was
>
> - **Source and target:** Stage 1. SR §3.3 (the answer to HANDOFF #12), §13.2, §13.3 and §14; proposal Boundaries.
> - **Claim:** A3 answers #12: the sequence entry is replaced and the artifact carries no sequence entry for a single change. Three kit example files say the opposite and still call it open:
>   - `K/templates/examples/idea-run.md:107`: "The sequence entry of version 2 is left as it was … (what becomes of a superseded sequence entry is an open question for the owner)".
>   - `K/templates/examples/timeline.md:20`: "The sequence entry is not rewritten (… an open question for the owner)".
>   - `K/templates/examples/idea/sequence.md:3` (leading comment): "this entry does not change on its own (what becomes of a superseded sequence entry is an open quest…".
>
>   SR §14 leaves every example unchanged except the two `subject` lines and the one-entry evidence example, and none of these three files is in Boundaries. HANDOFF #12 would be marked answered while the examples still call it open.
> - **Related leftovers in `W/conversion/frame/for-owner.md`:** HANDOFF #12 and #13 cite "Templates question 2" (line 102: "The example leaves it as approved…") and "Propagation item 7" (line 127: "The idea-ledger review's `subject` keeps intent, research, sequence, meaning…"). SR §13.3 marks only the "Pending you" paragraph (line 133), so these two stay unmarked and stale.
> - **Affected surface:** the three example files and the two for-owner passages. The examples are what the templates teach agents and what C1 cards are built from.
> - **Evidence:** the grep hits above; SR §3.3 and §14; the HANDOFF #12 and #13 "Recorded:" locators.
> - **Confidence:** high.
> - **Suggested remedy:** either SR rewrites the three example passages to the replaced-entry answer and marks the two for-owner passages, or SR names each one as deliberately left (for example, to the item that rewrites the examples) with its reason, and the decision log says so.
> - **Permission:** the edits are within the owner's #12 answer. The three example paths would need adding to Boundaries (a bounded correction).
>
> ## Review Finding 2: the new `how-to-read-a-step` preamble topic leaves out the `delegate` step type and its fields
>
> - **Source and target:** Stage 1. SR §11.3 (`how-to-read-a-step`); design D4 ("text from B1b's accepted baseline and the schema").
> - **Claim:**
>   - B1b's text was the idea.intent card's "**Step types used here**": observe, judge, review and act, which are all that action uses.
>   - SR turns it into a preamble topic "Stated once for every action" and calls it "the glossary for agents". It still lists only those four types, and its Fields list has no `Invokes`, `Passes`, `Expects` or `Then`.
>   - The schema defines a `delegate` step type with those fields (`action-schema.md:28`, `:120–127`, invariant 7). `idea.research`'s `delegate-research` step uses it (`planning.mapping.md`, idea.research table).
>   - Once the text says it covers every action, it is incomplete for the actions that delegate.
> - **Affected surface:** `W/drafts/frame.md`, the new preamble topic, which A4a adopts and C1 renders.
> - **Evidence:** `cards/baseline-v2.md:37` ("Step types used here"); SR §11.3; schema §3 (`delegate`).
> - **Confidence:** high on the omission. Medium on whether B1's card question meant the generic topic. SR's Summary ("What each step type and step field means") says it does.
> - **Suggested remedy:** add `delegate` and its four fields in schema wording (quoted, not new design), or scope the topic's Summary and Statement to the types it lists and name the rest for A4a.
> - **Permission:** within the B1 card answer (a glossary of step types and fields). No new owner decision is needed if schema text is quoted.
>
> ## Review Finding 3: the objective decision boundary (H1) conflicts with `review-intent` and `planning.protected-meaning`
>
> - **Source and target:** Stage 1. SR §1.1 (C3 from round 1).
> - **Claim:** After the round 1 rewording, steps 4 and 5 use the four shape elements, and SR adds "After approval, correct anything inside the approved outcome, boundaries, done items and measures without a stop." Two texts SR leaves alone still require exact fidelity or confirmation for content outside the shape:
>   - **Step 6 `review-intent`:** "the written entry says exactly what the owner approved, no more and no less: content, boundaries, effects, every done item and measure, the open questions and which are deferred". A permitted correction of open questions or evidence after approval would fail this review line.
>   - **`planning.protected-meaning`** (cited in step 4's Ref; `rules.md` 133ff): "Before writing anything that establishes or materially corrects protected meaning … stop for that confirmation". Its protected list includes assumptions, constraints, evidence, rationale and rejected alternatives, all of which sit inside the shape.
>
>   The roadmap's B1 input (roadmap.md A3, roadmap review "B1 design inputs") says A3 *applies* the existing protected-meaning rule and adds no new principle. As written, `idea.intent` and the rule give different answers to "may the agent correct an assumption after approval without a stop?". The `write-intent` "Blocked if" line ("a covered correction") also keeps the old wording.
> - **Affected surface:** `idea.intent` steps 5 and 6 and the rule `planning.protected-meaning`, all of which A4a adopts together.
> - **Evidence:** `planning.md:37`, `:39`, `:43–47`; `rules.md:133–152`; `cards/h1.md:97`. B1b's H1 card also left `review-intent` unchanged, so the H1 test did not resolve this either.
> - **Confidence:** medium. The intended reading may be "inside the shape = covered", but no text says so.
> - **Suggested remedy:**
>   - State, in `idea.intent` or the rule's Kit source, how the objective's shape relates to protected meaning (for an objective, the shape is what needs a new confirmation).
>   - Align `review-intent`'s fidelity line and the Blocked if wording.
>   - Alternatively, name the residual wording for A4a in the Notes and the decision log, as C1 and C7 did.
> - **Permission:** the owner's H1 decision boundary. Reconciling it is fidelity to that answer.
>
> ## Review Finding 4: the change drafts' preamble intro would be wrong after the three new frame topics
>
> - **Source and target:** Stage 1. SR §11.1 (W/drafts/change.md).
> - **Claim:** `change.md:7` says "The frame drafted the other three topics (`blocked-route`, `context-rules`, `record-header`) in `drafts/frame.md`; this topic is the fourth…". SR replaces only the layout sentence in that paragraph. After §11.3 the frame has six topics, so "other three" and "the fourth" become false.
> - **Affected surface:** the `drafts/change.md` Preamble intro.
> - **Confidence:** high.
> - **Suggested remedy:** a SR REPLACE for that sentence, for example "the frame's six topics … this topic is the seventh".
> - **Permission:** within scope (the same file and paragraph).
>
> ## Review Finding 5: owner-decision text enters `planning.md` and `change.md` with no note in their mapping files, unlike the frame
>
> - **Source and target:** Stage 1. SR §1 to §5 and §9.3 to §10; proposal Boundaries; design DP-1 and DP-3.
> - **Claim:**
>   - `planning.md`'s intro says its actions "trace element by element to their groups and rows in `drafts/planning.mapping.md`". That file records earlier owner decisions in its step rows: R1219 "overlap checked at two layers", A2's "later-item clause (A2)".
>   - A3 changes `read-context`, `develop-objective`, `approve-and-pursue-now`, `write-intent`, `approve-meaning`, the `idea` and `idea-ledger` Write rules and `project.context`. It also changes the `change` Write rules (R44, PA33).
>   - SR gives `frame.mapping.md` A3 notes, but `planning.mapping.md` and `change.mapping.md` get none and are outside Boundaries. A3's provenance for those edits would sit only in the action Notes and the STATUS decision log, which breaks the element-by-element trace convention that A2 followed.
> - **Affected surface:** `W/drafts/planning.mapping.md` and `W/drafts/change.mapping.md`.
> - **Evidence:** `planning.md:3`; `planning.mapping.md:3`, `:20`, `:72`, `:87`; SR §6, §8, §9.1 and §11.4 (frame mapping only).
> - **Confidence:** medium. `check-mapping.mjs` does not parse the mapping tables, so no checker will flag this.
> - **Suggested remedy:** add A3 notes to the affected rows of the two mapping files and add them to Boundaries, or state in the design why the frame gets mapping notes and these two do not.
> - **Permission:** a bounded Boundaries addition. Records only.
>
> ## Review Finding 6 (low): wording SR carries less exactly than its sources
>
> - **Source and target:** Stage 1. SR §9.1, §10.1, §2 and §3.2.
> - **Claim:**
>   1. **R530 dropped.** SR's new mapping Q2 bullet cites "G39: R398, R497, R499, R530" (as the current bullet does). The new `integrate-paths` command's Kit source, its catalogue entry and its Commands mapping row cite only R398, R497 and R499.
>   2. **A kit-era route in agent-read text.** The PA33 Tasks sentence ends "an answer that would change the meaning returns to the planner". The drafts express that as an open line reaching the meaning through `review.dispose` (compare the specs paragraph: "is an open line reaching the meaning"). "Returns to the planner" is not a route in the drafts' vocabulary.
>   3. **Supersession widened.** The new `change.propose` Ask says "for an overlap with another idea's sequence or an active change, route, split or supersede". The owner's words and §3.2's body confine supersession to the *sequenced idea*, so applying it to an active change goes beyond the answer.
> - **Confidence:** high for 1 and 3; medium for 2.
> - **Suggested remedy:** cite R530 consistently or say why it is left out; use the drafts' open-line wording; tie "supersede" to a sequenced idea in the Ask.
> - **Permission:** within scope.
>
> ## Review Finding 7 (low): Human Acceptance 2 to 4 cannot fail, and where corrections go is unnamed
>
> - **Source and target:** Stage 1. Proposal Human Acceptance 2 to 4; design Risks.
> - **Claim:**
>   - The expected result "the owner is satisfied, or names corrections" holds whatever the outcome. Corrections are "new work through the roadmap", but the plan names no record that captures them.
>   - The roadmap's A3 primary proof is that the owner "reads the planning and change drafts and finds them consistent with their answers". Human Acceptance 1 checks the answers against `evidence.md` and the decision log, not against the drafts as read. Human Acceptance 2 and 3 do not ask the consistency question.
> - **Confidence:** medium.
> - **Suggested remedy:** make Human Acceptance 2 and 3's expected result include "consistent with the A3 answers", and name where any correction the owner names is recorded (for example, a HANDOFF §c item or a roadmap entry) before A3 completes.
> - **Permission:** proof design. No owner decision needed.
>
> ## Checked with no finding
>
> - **Anchors:** each OLD anchor I checked exists once where SR says, across `planning.md`, `frame.md`, `change.md`, `rules.md`, `frame.mapping.md`, the frame catalogue additions, the templates, the infrastructure doc, STATUS, HANDOFF and the for-owner sheets. `**Summary:**` occurs nowhere in the drafts today, so Automated Evidence 3's counts (6 in `frame.md`, 1 in `change.md`) hold.
> - **Old `subject` values:** `subject: meaning` and "intent | research | sequence | meaning" occur in the kit only at the places SR edits and at `framework.md:1453`, which is A4a's. The archived cards are history.
> - **New preamble topics against the source text:** the `findings-route` Statement matches schema §3 "Batches and interruption", §6 and invariant 14. `how-to-work` matches B1b's text, without the card pointers. The H1 wording matches `cards/h1.md:80`.
> - **Mapping checker:** `check-mapping.mjs` does not parse the mapping tables or require rows for catalogue items, so the new topics, the `integrate-paths` command and the mapping rows should not change problem counts.
> - **R183 and R198:** both are carried as SR says ("universal tier" at `rules.md:591`; "Check the scored route").
> - **HANDOFF #14:** it is already assigned to A1 and A4 in HANDOFF, which matches the plan.
> - **Governance:** the scope boundaries cover every path SR names, apart from the gaps in Findings 1 and 5. The models in D1, the overlay in D5, the effect envelope and `skip_specs` fit a records-only change. Round 2 being context-integrated follows the kit rule. Execution waits for an explicit owner yes, as `plan-review.md` says.
>
> ## Limitations
>
> - I ran nothing; my tools are read-only. I did not run the checkers, `openspec validate`, the whitespace check or `git status`. I assumed the worktree matches `6c37191` (HEAD and the branch ref both point to it) but did not verify that it is clean.
> - I did not verify design D3's before-counts at `81a1ffe6` or at HEAD.
> - I could not inspect the walkthrough (planner session `01a19d47`) or the plan-confirmation session. Owner authority is checked only against the quotes in SR, the proposal and the roadmap.
> - I confirmed anchors by regex or literal grep, not by an exact `grep -cF` count for each one. Some long lines were truncated in the output.
> - I did not read STATUS, HANDOFF, `change.mapping.md`, the full schema or the A1b, A4a and C1 roadmap items in full. I did not judge whether those items expect the residuals in Findings 3 and 5 to be left to them.
> - I did not check `check-server.mjs`, or whether `framework.mjs` `check()` treats a preamble topic's list-formatted Statement as free text. The round 1 reviewer reported that it does.
### Stage 2

The presiding planner checked each finding against the files at `81a1ffe6`
and confirmed each new OLD anchor once with `grep -cF`.

- **Review Finding 1 (the examples still call #12 open): accepted.**
  - **Correction C9:** SR §3.3a replaces the three example passages
    (`idea-run.md`, `timeline.md`, `idea/sequence.md`) with the replaced
    entry. SR §13.3 marks frame templates question 2 and propagation item 7.
  - The three paths join Boundaries, and DP-4 now covers eight files.
- **Review Finding 2 (`how-to-read-a-step` leaves out `delegate`):
  accepted.**
  - **Correction C10:** the topic adds `delegate` and its `Invokes`,
    `Passes`, `Expects` and `Then` fields, taken from schema §3. Its Kit
    source says so.
- **Review Finding 3 (H1 against `review-intent` and the rule): accepted.**
  The owner's walkthrough answer was "Apply the existing
  `planning.protected-meaning` rule to `idea.intent`. Your approval covers
  the objective's shape", so the action and the rule must give one answer.
  - **Correction C11:** the following now say that, for an objective, the
    meaning the rule protects is the shape:
    - a sentence in step 4;
    - `write-intent`'s Blocked if line;
    - a sentence in `review-intent` (a correction after approval is checked
      against the shape);
    - the rule's Kit source;
    - the decision log.
  - The rule's Statement is unchanged; this is fidelity to the answer.
- **Review Finding 4 (the change Preamble intro says "other three"):
  accepted.**
  - **Correction C12:** SR §11.1 replaces the sentence with the frame's six
    topics, which makes this topic the seventh.
- **Review Finding 5 (no A3 note in the planning and change mapping):
  accepted.**
  - **Correction C13:** SR §12a adds one A3 note to each file, listing the
    edited elements. Both paths join Boundaries, DP-1 and DP-3, and new
    task 4.4.
- **Review Finding 6 (wording less exact than its sources): accepted, all
  three.**
  - **Correction C14:** the new command cites R530 everywhere. The frame
    ledger's R530 is "Integrate accepted change checkpoints". The PA33
    sentence uses the drafts' open-line wording. The `change.propose` Ask
    ties supersession to the sequenced idea.
- **Review Finding 7 (Human Acceptance cannot fail): accepted.**
  - **Correction C15:** Human Acceptance 2 now asks whether the drafts are
    consistent with the A3 answers, and Human Acceptance 3 and 4 follow it.
    An inconsistency in an SR edit is a defect. Any other correction is
    recorded as a new HANDOFF §c item before Change Complete.
- **Also corrected:** the round 2 note, so SR §1.4 now says "its one
  occurrence".

No correction changes protected meaning. Nothing needs the owner's decision
before the update.

**Correction packet for Change Update (bounded):**

- Paths: `drafts/settled-realization.md`, `proposal.md`, `design.md`,
  `tasks.md`, and this record.
- Validation: strict `openspec validate`, and the whitespace check against
  `81a1ffe6`.
- Checkpoint: `6c371917` is preserved, and the update is one successor.
- Return: Plan Review round 4, bounded and context-integrated. The count is
  now above three, so this needs the owner's decision.

## Round 4 (owner decision, above the round limit)

### Preflight

- **Entry provenance:** the owner asked "Shoud we do a. Fable review .
  Worried there are so many findings". The planner recommended two steps: a
  leftover-text search, then an isolated round 4 on Fable 5.1 at high over
  the whole corrected plan. The owner replied "Appprve" (2026-11-02). That
  reply is the owner decision the round limit requires.
- **Checkpoint:** `ed423f09`, clean. Readiness and the practice archive are
  as in round 3.
- **Planner's leftover-text search (before dispatch):** no new residue. One
  candidate was passed to the reviewer: `openspec-kit2/docs/context-transitions.md`
  Q3.
- **Coverage / rigor:** `effectively-new`, whole plan / Focused. The model
  was `claude-bridge/claude-fable-5-1` at high, named by the owner. The
  focus file asked for two things: the fidelity of C1 to C15 to the owner's
  words, and residue the plan does not edit.

### Stage 1 attempt: no usable result

- Session `262deeac-d34e-403b-85b8-0999f09518fa` ("Review #1 [600f5360]").
  The helper returned `ambiguous` / `review-timeout` after 600 s, with
  cleanup and post-check completed. The worktree and HEAD are unchanged.
- The session log shows that the reviewer finished its inspection and was
  writing its result when the time limit ended it. No result was
  delivered, so there is no Stage 1 result to record.
- The planner read the log only as leads, not as findings, and checked them:
  - **Owner's wording exceeded.** In five places the corrections go beyond
    the owner's words, and the owner should confirm them:
    - withdraw is mapped to "route elsewhere";
    - where the split is stated;
    - route and split are applied to an active change;
    - "as much conversation as it needs", which is in neither H1 nor the
      owner's answers;
    - "the protected meaning is the shape".
  - **A wrong roadmap item.** The routes that carry a split and a
    supersession are roadmap A6's ("Design routing, idea relationships and
    route launches"), not A4a's.
  - **Residue:**
    - `context-transitions.md` Q3 and row 3;
    - the overlap sentences in `infrastructure-requirements.md` §3;
    - the `verify-units` review mention in `timeline.md` line 28;
    - HANDOFF §b's topic and command lists.
  - **Mechanics:**
    - task 4.4 is placed before the 4.3 count it depends on;
    - "as above" in `change.propose`'s Ask has no antecedent;
    - "the withdraw disposition" is worded unlike the Options.

Disposition waits for the owner's decision on the five interpretation
points.

### Owner decisions and correction (after the round 4 attempt)

- **Owner decisions (2026-11-02), on the planner's interpretation points:**
  1. "withdrawn in this context drop it and record nothing".
  2. The planner's text for how a split is stated "presupposes the design of
     the routing layer that disposes related idea issues. That is a future
     item right?" The planner confirmed that roadmap item A6 owns it.
  3. Overlap with active changes: "again this presuppose[s] design of
     routing layer to manage overlaps ... a change could be written and
     then is impacted by a new idea. Routing has to account for each
     possible scenario."
  4. and 5., and the review choice: the planner restated the reshaped
     overlap text and recommended dropping "as much conversation as it
     needs", keeping "the protected meaning is its shape", and running
     Fable 5.1 at medium on the whole plan. The owner replied "Ok proceed
     w fable medium review".
- **Correction C16 (overlap, points 1 to 3):** SR §1.4, §2, §3.1 and §3.2,
  the decision log (4), the proposal, design D4, and the two mapping notes
  now state the owner's dispositions and no mechanics.
  - Withdrawing at the objective drops the idea and records nothing.
  - Round 1's mapping onto existing Options, "the design names the
    correction" and the active-change wording are removed.
  - How a disposition is carried, and routing for every scenario
    (including a written change that a new idea then affects), are named
    as A6's: in the Notes, the decision log, a new bullet in the
    infrastructure doc (SR §12b), and new HANDOFF §c item 41.
- **Correction C17 (point 4):** "A request that is still unclear gets as
  much conversation as it needs" is removed from §1.1.
- **Correction C18 (round 4 leads, checked by the planner):**
  - `context-transitions.md` row 3 and Q3 are answered (SR §12b), and the
    file joins Boundaries and DP-5.
  - HANDOFF §b's Frame line gains the three topics and `integrate-paths`.
  - `timeline.md` entry 11 is left to A1b with the run example (SR §8).
  - Task 4.4 now follows 4.3.
  - The "as above" and "withdraw disposition" wordings are gone with C16.
  - Infrastructure §3's "merging, splitting or folding ideas, are the
    routing layer's" still holds and is unchanged.
- Point 5 needs no edit.
- Return: Plan Review round 5, isolated, Fable 5.1 at medium over the whole
  plan, as the owner approved.

## Round 5 (owner decision)

### Preflight

- **Entry provenance:** after round 4's timeout and the owner's decisions,
  the owner said "Ok proceed w fable medium review" (2026-11-02).
  Checkpoint `de2a67ba`, clean. Strict validation passes, and the practice
  archive returned `passed`.
- **Coverage / rigor:** `effectively-new`, whole plan / Focused. The model
  was `claude-bridge/claude-fable-5-1` at medium, the owner's choice. The
  focus file carried the owner's round 4 decisions and asked for a compact
  write-up.
- **Isolated Stage 1:** session `bbbfb557-b73c-43c1-8a4f-be4c0826c4ac`.
  Requested and observed model matched, cleanup and the post-check
  completed, validation found no problems (7433 bytes), and the result is
  usable.

### Stage 1 (isolated, verbatim)

> # Plan Review Stage 1 (isolated, round 5): answer-conversion-open-questions @ de2a67ba
>
> **Target:** `openspec/changes/answer-conversion-open-questions/` (proposal, design, tasks, SR, plan-review.md). Checked against the current worktree files SR edits in W and K.
>
> **Overall:** the plan is sound and mechanically applicable. Every SR OLD anchor I checked occurs once where SR says, the Boundaries cover every SR target path, DP-4's eight files match, and the Automated Evidence 3 counts hold (`**Summary:**` occurs nowhere in `frame.md` or `change.md` today; `## Verification` nowhere under `K/templates`). The owner's round 4 dispositions are carried: the overlap text states dispositions only, withdrawal at the objective records nothing, and A6 is named for carrying and routing. Five residual items follow, none blocking.
>
> ## Review Finding 1: `record-header` anchor is not unique in `frame.md` (mechanics)
>
> - **Source/target:** Stage 1; SR §11.2, task 3.3, Automated Evidence 3.
> - **Claim:** `## record-header · Record header` occurs twice in `W/drafts/frame.md`: the Preamble topic (line 34) and the Command (line 345). Both have a `**Status:**` value line. SR §11.2 says "insert after each topic's `**Status:**` value line" without saying "in `# Preamble`". If the executor inserts the Summary in the command, AE3's count (6 in `frame.md`) still passes, and task 3.3's heading check does not count Summaries.
> - **Confidence:** high on the duplicate heading; medium on executor risk (the §11.2 heading says "topic", which hints the Preamble).
> - **Remedy:** SR §11.2 states "the Preamble topic, not the command"; task 3.3 verifies that the six `**Summary:**` lines lie between `# Preamble` and `# Rules`.
> - **Permission:** none needed (proof and placement wording).
>
> ## Review Finding 2: §1.4 calls withdrawal an "escape" with a route for A6, against the owner's "record nothing" (fidelity)
>
> - **Source/target:** Stage 1; SR §1.4 Notes replacement.
> - **Claim:** the new Notes sentence lists "the withdraw escape's route" among the things A6 must design. The owner decided (round 4, point 1) that withdrawal at the objective drops the idea and records nothing, and the same Notes paragraph keeps "Abandoning an idea before anything is written needs no route." After execution the paragraph says both that withdrawal needs no route and that its route is A6's.
> - **Confidence:** medium-high.
> - **Remedy:** delete "the withdraw escape's route," from the §1.4 NEW string (the split and every-scenario routing stay A6's).
> - **Permission:** the owner's round 4 decision 1.
>
> ## Review Finding 3: §3.4 adds record content the owner's words do not contain (design beyond the answer)
>
> - **Source/target:** Stage 1; SR §3.4 (`idea-ledger` Write rules), proposal "A superseded idea names what replaces it".
> - **Claim:** the owner said the sequenced idea is "marked withdrawn and superseded by two standalone ideas/changes". §3.4 adds that its disposition "names each of them". That is a write to the sequenced (other) idea's ledger, which SR §2's Notes and design D4 assign to A6 ("every write to another idea's records ... routing layer's"). The five plan-confirmation points in the proposal's Origin do not list it.
> - **Confidence:** medium. It is a small, natural reading, and the owner may consider it within "superseded by".
> - **Remedy:** either the owner confirms it as part of #4, or §3.4 is dropped and HANDOFF item 41 carries it for A6.
> - **Permission:** owner confirmation, or none if dropped.
>
> ## Review Finding 4: one kit-doc line still lists an explorer role (residue, low)
>
> - **Source/target:** Stage 1; SR §12b.
> - **Claim:** `K/docs/infrastructure-requirements.md` line 25, a "(decided)" bullet, says "The model is chosen by role (planner, executor, reviewer, explorer, worker)". After A3 there is no explorer profile; research goes to the worker. §12b fixes `context-transitions.md` but not this line. Other "explorer" hits (`W/drafts.md`, `K/docs/principles.md`, `framework-history.md`, STATUS dated entries) are reference or history.
> - **Confidence:** high on the text; low on materiality.
> - **Remedy:** SR §12b REPLACE "reviewer, explorer, worker" with "reviewer, worker", or name it as left.
>
> ## Review Finding 5: two small gaps in the proof design (low)
>
> - **Source/target:** Stage 1; Automated Evidence 3 and 4.
> - **Claim:**
>   1. AE3 names the multi-line blocks (§9.1, §11.3, §12, §13.1) checked by first line, but the §12b infrastructure bullet is also multi-line, so a plain `grep -cF` on it misbehaves as round 1 RF6 described.
>   2. AE4's agent-read list omits §2 (the `change.propose` step 5 text and Ask), §4's Write rule line, §9.1's Definition and §9.3's Write-rule sentence. I read them; none contains a date, attribution or id, so the gap is in the check, not the text.
> - **Remedy:** add §12b to AE3's first-line list and the four sections to AE4's list.
>
> ## Checked with no finding
>
> - **Anchors:** every OLD string in SR §1 to §13 that I checked occurs once: `planning.md` (lines 22, 24, 33, 37, 38, 41, 42, 70, 71, 72, 274, 278, 326, 355, 418, 419, 483, 492), `frame.md` (7, 17, 21, 226/243, 443), `change.md` (7, 104, 110, 111), `rules.md` (166, 279), `frame.mapping.md` (13, 14, 34, 57, 89, 116), `catalogue-additions.md` (`## command:integrate` at 39, next item at 47), change ledger R44, `planning.mapping.md` line 3, `change.mapping.md` `## change.write` (unique), STATUS (1331, 1338, 235), HANDOFF (items 10 to 21, 28, 40 before `## d.`, §b line 30), the three for-owner sheets, all eight template files at the stated lines, the infrastructure doc (open questions 1 to 3; the "(decided)" overlap bullet) and `context-transitions.md` row 3 and Q3.
> - **Owner dispositions:** §3.1, §3.2, §2 Notes, D4, decision log (4), the §12b bullet and HANDOFF 41 all state dispositions only and name A6 for carrying and every-scenario routing. "as much conversation as it needs" is gone. "The protected meaning is its shape" is kept as the owner chose.
> - **Residue:** the retained Notes sentences in `idea.intent` ("one escape ... route the idea to an existing target") and `change.propose` ("Two escapes") stay true after the edits. `framework.md` 1453, `timeline.md` entry 11 and the run example are A1b's or A4a's by recorded decision. No other "kept as text", "open question for the owner", "one exact owner decision", "subject: meaning" or "other three topics" text remains outside dated entries and conversion sources.
> - **Ordering and counts:** task 4.4 follows 4.3; the `integrate-paths` insertion point and its `Kind: helper` match the Commands layout; DP-4's eight files match Boundaries; `sequence | meaning)` matches only the template's comment, not the reach list.
>
> ## Limitations
>
> - I ran nothing. Design D3's before-counts, `framework.mjs check()`, `check-server`, `openspec validate` and the whitespace check are unverified.
> - I could not read the walkthrough or plan-confirmation sessions. Authority is checked only against the quotes in SR and the proposal. In particular, decision log items (10) and (11) ("always-on rules stay on the card (H3)") have no quoted source in the change folder.
> - Long lines in `HANDOFF.md` line 30 and `frame/for-owner.md` line 133 were truncated in my output; I confirmed their anchor substrings by grep, not by full read.
> - Anchors were confirmed by literal or regex grep once each, not by an exact `grep -cF` count for every string.
### Stage 2

- **Review Finding 1 (`record-header` heading duplicated): accepted.**
  - **Correction C19:** SR §11.2 now restricts the insertion to `# Preamble`.
  - Automated Evidence 3 and task 3.3 now check that the six Summaries lie
    between `# Preamble` and `# Rules`.
- **Review Finding 2 ("the withdraw escape's route"): accepted.**
  - **Correction C20:** the phrase is removed from the §1.4 Notes, following
    the owner's decision 1.
- **Review Finding 3 (§3.4 "names each of them"): accepted, and the text is
  dropped.** It is a write to another idea's records, which the owner's
  round 4 decisions leave to A6.
  - **Correction C21:** §3.4, the proposal line, the design row, task 2.2's
    reference and the mapping note's "superseding names" are removed.
  - HANDOFF item 41 now carries what a superseded idea's withdrawn
    disposition records, for A6. No owner decision is needed, since nothing
    is added.
- **Review Finding 4 (infrastructure line 25 lists an explorer role):
  accepted.**
  - **Correction C22:** SR §12b replaces it with `reviewer, worker`.
- **Review Finding 5 (proof gaps): accepted.**
  - **Correction C23:** Automated Evidence 3 now includes the first line of
    §12b, and Automated Evidence 4 covers §2, §4's Write rule, §9.1's
    Definition and §9.3's sentence.
- **Limitation (sources for decision log items 10 and 11):** the walkthrough
  extract has H3 at line 557, and items 10 and 11 come from the same batch.
  No action.

Each correction is bounded. No correction adds meaning: C20 and C21 remove
text, and the others are placement, residue or proof fixes.

Return: Plan Review round 6, bounded, context-integrated in this session.
That round is above the limit and needs the owner's decision.

## Round 6 (owner decision, bounded)

### Preflight

- **Entry provenance:** the owner approved a bounded round 6 in this
  session, and Change Execute if the plan is stable: "Proceed"
  (2026-11-02), replying to the planner's two-part request.
- **Checkpoint:** `25b4b379`, clean. Strict validation passes, and the
  practice archive returned `passed`.
- **Coverage / rigor:** `bounded` / Focused, context-integrated.

### Stage 1 (context-integrated)

- **C19:** the §11.2 "`# Preamble` only" instruction, task 3.3's
  Commands check and Automated Evidence 3's placement check are present.
  `## record-header · Record header` occurs twice in `frame.md`, which is
  the case the instruction handles.
- **C20:** "withdraw escape" no longer occurs. The retained Notes sentence
  "Abandoning an idea before anything is written needs no route" agrees
  with the owner's decision 1.
- **C21:** "### 3.4", "names each of them" and "superseding names" no
  longer occur in SR, the proposal, the design or the tasks. HANDOFF item
  41 carries the record question for A6. "§3.4" appears only in this
  record's history.
- **C22:** the anchor `reviewer, explorer, worker` occurs once in the
  infrastructure doc, and SR §12b replaces it.
- **C23:** Automated Evidence 3 lists §12b, and Automated Evidence 4 lists
  the four added sections.

No new finding.

### Stage 2

No item needs disposition. The plan is **stable**.

**Execution authority:** the owner's "Proceed" (2026-11-02) authorizes
launching Change Execute in a fresh worker session on Opus 5.5 at medium
(the change overlay), on Linux only, followed by Change Review with Stage 1
on Opus 5.5 at high.

## Round 7 (from Change Review round 1, bounded)

### Entry and Stage 2

- **Entry provenance:** Change Review round 1 (`findings.md`, checkpoint
  `53aa8a9a`) passed Review Findings 1 to 3 here as possible plan changes.
  This is the first Plan Review round after that review, so a new count
  starts.
- **Review Finding 1:** accepted. **Correction C24:** SR §15.1 and §15.2
  mark the `blocked-route` and `project.context` conflict cells as settled,
  in the words of the Kit sources (SR §5, §6).
- **Review Finding 2:** accepted. **Correction C25:** SR §15.3 adds the
  separator.
- **Review Finding 3:** accepted. **Correction C26:** SR §15.4 names the two
  example passages in decision-log item (6), where A1b reads the fold
  answer.
- **Implementation items (Finding 4, CR-1):** **Correction C27** adds
  tasks 8.2 and 8.3. Task 8.3 orders the task ticks before the
  pre-integration check.
- The proposal's Automated Evidence 3 now also lists SR §15.1 and §15.2.

None of the corrections changes protected meaning. C24 and C26 record
answers the owner has already settled, and C25 and C27 are mechanics.

### Stage 1 (context-integrated, bounded)

- Each §15 OLD string occurs once in its target at `48d3d7fd`, and each
  NEW string occurs 0 times there (script-checked).
- No §15 edit touches agent-read text, so Automated Evidence 4 is
  unaffected.
- Every §15 path is already in Boundaries.
- Strict validation passes.

No new finding. The plan is **stable**. Change Execute resumes in a fresh
session for tasks 8.1 to 8.3 under the owner's "Proceed" (2026-11-02). Its
delivery returns to this planner for Change Review round 2.
