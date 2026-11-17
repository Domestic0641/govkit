# Change Review findings: account-for-mechanics-and-code

## Round 1

### Preflight

- **Entry:** automatic. The helper returned Change Execute's delivery packet
  to this planner session, at `b4fba212`.
- **Placement:** branch `change/account-for-mechanics-and-code`; base
  `9c653ade`; delivered tip `b4fba212`; worktree clean. Governance frame
  unchanged: GOVERNED, target `account-for-mechanics-and-code`, entry
  `osgk-change-initiate`.
- **Baseline:** `cda53e58`, the stable plan. The delivery is everything
  after it: 41 commits.
- **Round count:** this is round 1. No earlier Change Review round exists.
- **Coverage:** `new`, the first complete delivery. Rigor: ordinary; the
  change writes names and drafts only, and no kit behaviour changes.
- **Mode:** isolated read-only Stage 1, dispatched from this session
  (`--kind change --coverage new --round 1 --baseline cda53e58`).
- **Diagnostics:** `openspec validate --strict` passes. The CLI reports 17
  of 17 tasks complete, state `all_done`.
- **Scope packet from Execute:** tasks 5.2 to 7.4 done in the second Execute
  session; `decisions.md` at `c9966b23`; F1 at `ccecf8f6` (launch 6 of 7);
  F2 recorded as not needed; whitespace normalization `b800cb71`. Execute
  named two points for review: F1 changed `replay.md`, and F1's "Still
  open" list.

### Stage 1 (isolated)

- **Reviewer:** session `d8a32395-a362-4761-8e97-a50cffc485d2`, "Review #1
  [53dfe55c]", provider `pi-reviewer`, `claude-bridge/claude-opus-5-5` at
  high, requested and observed. Contained and read-only.
- **Result:** `review-collected`; the repository post-check completed, with
  the helper's stated limit that it cannot detect pushes or writes outside
  the reviewed worktree. The result is usable: 12,234 bytes, markers and
  limitations present, no validation problem.
- **Findings:** three material and one minor. The result is kept word for
  word at the end of this round.

### Local checks (Stage 2)

Run by the planner at `b4fba212`:

| Check | Result |
|---|---|
| `mechanics-inventory.mjs --check final` | Exit 0; all nine sections `ok`; 1017 rows that need a home |
| `check-framework.mjs`, from `openspec-kit2/` | 41 `ok` lines |
| `check-server.mjs`, from `openspec-kit2/` | `0 problems` |
| Paths changed since `9c653ade` | Only the change folder, `M/**`, `W/drafts/mechanics.mapping.md` and `W/STATUS.md` |
| `W/STATUS.md` | 51 lines added, none removed |
| `.osgk/integration-check.yaml` | No difference between the base and the tip |
| `T` rows of `homes.md`, counted by script | 223 `covered`, 86 `retired-with-code`, 57 `gap` of kind `design`, 51 `gap` of kind `outside-conversion` |
| Pre-integration record | `pass`, tree `f467e625`. `matchesCheckpoint` returns **false** (finding 5) |

`skip_specs: true` still holds: nothing under `openspec/specs/`, the kit or
`openspec-kit2/` changed.

### Stage 2 dispositions

Each Stage 1 finding was checked against the delivered text before it was
accepted.

#### Review Finding 1: the owner's sheet defines a test "gap" backwards

- **Checked:** `M/for-owner.md:19` reads "108 are gaps (a kept behaviour
  that no test checks yet)". `M/README.md` and J29 define the opposite: a
  behaviour a test checks that the design text does not cover. The script
  count above confirms the 57 and 51.
- **Disposition:** accepted, material. The owner reads this sheet for Human
  Acceptance 1.
- **Class:** implementation correction, within F1's paths. No plan change.
- **Correction:** judgment J34 below.

#### Review Finding 2: two held texts break the file's own rule, and seven add no text

- **Checked:** `W/drafts/mechanics.mapping.md:554-567` and its "Still open"
  section. Both parts hold. F1 was right to leave them: AU38 named only
  H-M1 to H-M64, and AU39 only two items. The gap is in the planner's
  dispositions.
- **Disposition:** accepted, material. A4b would get two instructions for
  the same field.
- **Class:** implementation correction that needs planner judgments. Design
  D8 gives this route: F1 listed points that no decision settles, the
  planner adds judgments, and the spare sitting applies them.
- **Correction:** judgments J35 and J36 below.

#### Review Finding 3: the cost record's session mapping passes only as narrowed

- **Checked:** `roadmap.md:849-856` and `C/proposal.md:351` both name "the
  session-file mapping for the cost record" in the replay proof. AU29 added
  no row, and `M/replay.md` marks RP10, RP12, RP13 and RP15 to RP17 as
  `GAP resolved: FN23`.
- **Disposition:** accepted, material. The planner's AU29 was too brief.
  Two things are true and must be told apart:
  - **The mapping itself has a named helper.** Finding a session's own
    record from its reference is `command:session` `read`, and FN23 says
    so. That meets what the roadmap names.
  - **The rest of the cost record has no home.** Reading what the record
    must hold (RP10) and computing the totals (RP16, RP17) were a task of
    that one change. The v2 design has no cost record, so no step, helper or
    H item carries them. That narrows "every step done there by hand", and
    the owner was not told.
- **Class:** implementation correction (disclosure), and one owner decision
  at Human Acceptance 1: whether the narrowing is accepted. Adding a helper
  for totals that no design text asks for would be overbuilding, so it is
  not proposed; the owner may ask for it.
- **Correction:** judgment J37 below.

#### Review Finding 4: the decision record in M points to text it does not hold

- **Checked:** `M/decisions.md` holds the two subsections task 5.2 names and
  no more. Its text refers to "The question put to the owner" and to the
  record that the judgments came first, which stayed in `plan-review.md`.
  `M/for-owner.md` calls F1's rewritten part 2 the questions "as put".
- **Disposition:** accepted, minor. The cause is the plan's task 5.2, which
  named two subsections. The fix needs no plan change: task 6.1 already has
  the orchestrator append a second part to `decisions.md` by copying.
- **Class:** implementation correction.
- **Correction:** judgment J38 below.

#### Review Finding 5: the pre-integration record does not match the delivery checkpoint

- **Source:** the planner's own check (Change Review step 9).
- **Checked:** the recorded tree `f467e625` differs from the tree of
  `b4fba212` in two paths: `C/evidence.md`, which the rule allows, and
  `C/evidence/pre-integration-check.txt`, which it does not. The second is
  the check's own saved output, committed after the check ran.
- **Disposition:** accepted, minor. Nothing that the check tested changed.
  It is not waived. The correction round ends with a fresh check in any
  case, because the delivery changes.
- **Class:** implementation correction of how the record is made.
- **Correction:** in the correction round, record the check's result in
  `C/evidence.md` only. Either stage `pre-integration-check.txt` before the
  check runs, so that it is part of the checked tree, or do not update that
  file.

#### Review Finding 6: "F2 not needed" was recorded although F1 left points that no decision settles

- **Source:** the planner's own reading of `C/evidence.md` task 6.1 against
  design D8.
- **Checked:** F1's note says "Undecided: none" and then lists nine held
  items under "Still open" as "points about held text that no decision
  settles". Design D8 runs the spare sitting when F1 "listed something
  undecided". Execute read the heading and not the content.
- **Disposition:** accepted, minor. Execute did name the list for review, so
  nothing was hidden.
- **Class:** implementation correction. The correction round runs F2, which
  is launch 7 of 7.

#### Execute's two points for review

- **F1 changed `replay.md`.** No finding. The reviewed task text
  `sittings/f1-apply.md` allows a `GAP` cell to become `GAP resolved: <row
  ids>`, and `C/evidence.md` discloses it. Task 5.3's list of unchanged
  files was the looser of the two texts.
- **F1's "Still open" list.** Findings 2 and 6.

#### Stage 1's observations without a remedy

- The planner put its own corrected question to the owner in place of S4's
  sheet. Recorded with its reason in `plan-review.md`; finding 4's
  correction makes the text findable from M.
- `M/README.md` lost its last blank line to the whitespace normalization.
  Permitted by design D2 and disclosed.
- The "Next step" section of `W/STATUS.md` still describes A6a. It predates
  this change, which may add one section only. No finding.

### Planner judgments, second part

Written by the planner on 2026-11-17 for the correction round. The
orchestrator appends this subsection word for word to `M/decisions.md`
under a heading that names it as the second part (task 6.1), and F2 applies
it. F2 decides nothing.

#### J34 · The test counts on the owner's sheet

In `M/for-owner.md`, "What was counted", the sentence on test behaviours
becomes: "Of the 417 test behaviours, 223 are covered by a kept home, 86
retire with their code, and 108 are gaps: behaviours that a test checks and
the v2 design text does not yet cover. Of the gaps, 57 are behaviours v2
keeps, covered only by held text until A4b adopts it, and 51 are tests of
this repository's own tooling, which the design does not describe." The
A1d count table of `W/STATUS.md` gives the same split: "223 covered, 108
gaps (57 `design`, 51 `outside-conversion`), 86 retired with their code".
No home changes.

#### J35 · H-M72 and H-M73 name an H item in `Ref:`

AU38's rule holds for every held item, not only H-M1 to H-M64: `Ref:` names
only ids that are in a catalogue, and an H item is named in a note. So:

- H-M72 becomes a note for A4b on steps `review.planning/read-plan` and
  `review.delivery/read-delivery`: "needs helper H9, to build: the query
  `--kind review --of <baseline>` says whether a review entry for this
  baseline already exists". Its kind becomes "a note for A4b". It no longer
  gives text for `Ref:`.
- H-M73 becomes a note for A4b on step `review.dispose/correction-reach`:
  "needs helper H9, to build: review rounds so far, counted over the review
  entries of both ledgers since the last reset that H-R1 states
  (`drafts/review.mapping.md:122`)". Its kind becomes "a note for A4b".
- F2 checks every other held item from H-M65 on for an H item in `Ref:` and
  applies the same rule. It lists each one it changed in its note.

FN25 and FN27 keep their homes (J28). The two items stay `held`.

#### J36 · Seven held items that add no text

H-M3, H-M4, H-M5, H-M16, H-M22, H-M40 and H-M46 are withdrawn, for AU39's
reason: a held item is text for A4b to adopt, and these give none. Each
withdrawal line says why, in the form H-M23 uses: the rows keep their home,
which the design text already names. Their rows keep their homes and their
decisions. Where a row of `homes.md` cites one of the seven in its locator,
F2 removes that citation and leaves the rest of the locator. The "Still
open" sections of `W/drafts/mechanics.mapping.md`, `M/for-owner.md` and
`M/progress.md` then say that nothing is open, or are removed.

#### J37 · The cost record in the replay

This replaces the reason AU29 gave. The homes do not change.

- **The session-file mapping** (RP12, RP13, RP15) is carried by
  `command:session` `read`, a named helper, through FN23. For a Paseo agent,
  no code of today's kit does it; the Paseo adapter's `read` must.
- **The rest of the cost record** (RP10, RP16, RP17) has no home: reading
  what the record must hold, and computing turn, cache and output totals
  with a throwaway script. They were a task of the change
  `draft-execute-workflow`. The v2 design defines no cost record, so no
  step, helper or H item carries them, and none is added.

F2 writes this, in plain words, in three places: the row of FN23 in
`M/facts-needed.md` (so that the cells `GAP resolved: FN23` are not read as
covering the totals); the part of `M/for-owner.md` that lists what is not
known or still open, as a point the owner decides at acceptance; and the
A1d section of `W/STATUS.md`. `M/replay.md` is a record and stays as it is.

The point for the owner: the roadmap's proof says every step done by hand
in that run maps to a helper or H item. Three replay rows do not, because
they belong to a cost record that v2 does not have. The owner accepts that,
or asks for a helper for session cost totals.

#### J38 · What the owner was asked, and the record that the judgments came first

- The orchestrator copies two more subsections of `C/plan-review.md` word
  for word into `M/decisions.md`, in the second part, each under its own
  heading: "Opinions, read after the judgments" and "The question put to the
  owner". It adds one line above them that says they are copied from the
  escalation section, with its commit.
- F2 corrects `M/for-owner.md` and the A1d section of `W/STATUS.md` so that
  neither calls F1's part 2 the questions "as put to the owner". They say
  that part 2 restates the questions for a later reader, and that the text
  the owner answered is in `decisions.md`, second part.
- F2 corrects the sentence that says each of the sixteen questions "lists
  its options and what would be lost". Where a question loses nothing (Q4,
  Q8, Q10, Q11 and Q17 as the owner was asked them), part 2 says so.

### Correction packet (to Change Execute)

- **Authority:** the plan's own execution authority and design D8. No plan
  text changes, and no protected meaning changes. Coverage of the
  correction: `bounded`.
- **Do, in order:**
  1. Record the correction round in `C/evidence.md`, with these findings.
  2. Append "Planner judgments, second part" (J34 to J38) word for word to
     `M/decisions.md`, with the two subsections J38 names, and commit
     `A1d decisions, second part`.
  3. Launch F2 (`C/sittings/f2-fix.md`), launch 7 of 7, wait and check as
     design D2 says. F2 applies J34 to J38 within F1's paths and adds its
     "Rewrite coverage" rows. Expected: one commit `F2 fixes`.
  4. Run `--check final` (exit 0, saved over `C/evidence/check-final.txt`),
     both front-end checks, `openspec validate --strict`, the whitespace
     check and the practice archive (`passed`).
  5. Run the pre-integration check last and record it as finding 5 says.
  6. Checkpoint, and hand the delivery back to Change Review.
- **Preserve:** every home and decision of the first part; `brief.md`,
  `opinions.md`, `audit.md`, `replay.md` and the first part of
  `decisions.md`; everything outside F1's paths.
- **Stop and return to the planner** if F2 fails its check, lists anything
  undecided, or would need an eighth launch (design D8).
- **Evidence to retain:** Automated Evidence 1, 3, 6, 7 and 8 stand where
  the text they checked does not change. Automated Evidence 2, 4 and 5 are
  checked again on the corrected text.

### Acceptance readiness

Not ready. Human Acceptance 1 opens after the correction round returns and
round 2 finds it stable. It will carry one added decision for the owner: the
cost-record point of J37.

## Round 2

### Preflight

- **Entry:** automatic. The helper returned the corrected delivery to this
  planner session, at `98cd6c76` (from `5454c9a8`).
- **Placement:** branch `change/account-for-mechanics-and-code`; base
  `9c653ade`; tip `98cd6c76`; worktree clean. Governance frame unchanged.
- **Round count:** round 2 of this count. No owner direction on the review
  came between the rounds.
- **Coverage:** `bounded`: the delivery returned after a review correction,
  and the correction replaces neither the result nor its framing. Stage 1
  runs in this session, on the changed text and the proof that depends on
  it.
- **Diagnostics:** `openspec validate --strict` passes; 17 of 17 tasks.
- **Scope packet from Execute:** `A1d decisions, second part` (`27eb2f7a`);
  `F2 fixes` (`e6127e20`), launch 7 of 7, Claude Opus 5.5 high requested
  and observed; the F2 sitting row completed by the orchestrator; a fresh
  pre-integration check.

### Stage 1 (in this session)

Checked by the planner at `98cd6c76`:

| Finding | What was checked | Result |
|---|---|---|
| 1 | `M/for-owner.md`, "What was counted", and the count table of `W/STATUS.md` | Corrected in J34's words, with the 57 and 51. The script count of `homes.md` still gives 223, 86, 57 and 51 |
| 2 | `W/drafts/mechanics.mapping.md` | H-M72 and H-M73 are notes for A4b and give no `Ref:` text. No held item names an H item in `Ref:`. H-M3, H-M4, H-M5, H-M16, H-M22, H-M40 and H-M46 are withdrawn, each with its reason. 78 held, 10 withdrawn. "Still open" says nothing is open |
| 2 | `M/homes.md` | 16 rows changed, in the locator cell only. No row id, home or decision changed, and no row was added or removed |
| 3 | The row of FN23, `M/for-owner.md` "Still open", and `W/STATUS.md` | Each says that the mapping is carried by `session` `read`, that RP10, RP16 and RP17 have no home, and that the owner decides at acceptance. `M/replay.md` is unchanged |
| 4 | `M/decisions.md` | The first part is unchanged. The second part holds J34 to J38 and the two subsections of `plan-review.md`, each word for word (compared by script with `findings.md@5454c9a8` and `plan-review.md@5a5bd343`). The sheet and the status section no longer call part 2 the questions "as put" |
| 5 | The pre-integration record | `pass`, tree `b12dbaf5`. `matchesCheckpoint` returns true for `98cd6c76` |
| 6 | The sitting table and `C/evidence.md` | F2 is recorded as run, with its commit and model |

Local checks at `98cd6c76`:

- `mechanics-inventory.mjs --check final`: exit 0, all nine sections `ok`,
  1017 rows.
- `check-framework.mjs`: 41 `ok`. `check-server.mjs`: `0 problems`.
- Paths changed since the base: only the change folder, `M/**`,
  `W/drafts/mechanics.mapping.md` and `W/STATUS.md`. `W/STATUS.md` gains one
  section and loses no earlier line. `brief.md`, `opinions.md`, `audit.md`
  and `replay.md` are unchanged since round 1.
- `.osgk/integration-check.yaml`: no difference between the base and the
  tip.

Execute's point for review: F2 replaced F1's "Still open" text in
`M/progress.md`. No finding: J36 names that section, and F2's note says
what it replaced.

No new defect was found.

### Stage 2

All six findings of round 1 are corrected. No item needs a disposition.
The delivery is **stable at `98cd6c76`**.

**What the delivered result means for the confirmed outcome.** The roadmap
asked for one inventory that works in four directions. Each is delivered:

- **Steps to helpers.** 236 step rows, each with a home; H-A1d-1's three
  parts are named. Limit: how the follow-up helper writes a file for a
  branch that is not checked out is left to its builder (J24).
- **Code to design.** 249 code rows and 57 parts, each with a home; every
  drop stands on the owner's answer or an earlier direction.
- **Tests to drafts.** 417 rows: 223 covered, 86 retired with their code,
  57 gaps for the design and 51 outside the conversion.
- **Facts.** 48 rows, each with an observer or a reason it is not a fact.
- **The replay proof** holds for every step, failure code and fact of the
  run, with one narrowing that the owner decides: three rows of the cost
  record have no home (J37).

### Acceptance preview

| Label | Result | Source and limit |
|---|---|---|
| Automated Evidence 1: Every unit is accounted for | passed | `--check final`, sections `steps`, `facts`, `code`, `tests`; rerun in this round |
| Automated Evidence 2: Every row has a decided home | passed | `--check final`, `homes`; Stage 1 of round 1 checked the drops and the J1 locators. Limit: homes were sampled, not all read |
| Automated Evidence 3: Every fact has an observer, and observers are matched | passed | `--check final`, `facts` and `join` |
| Automated Evidence 4: The held items are ready for A4b | passed | Round 2 read of the mapping file after J35 and J36. Limit: A4b's adoption and live test prove the text |
| Automated Evidence 5: The replay of a real completion maps fully | passed, as narrowed by J37 | `--check final`, `replay`; the narrowing is the owner's to accept in Human Acceptance 1 |
| Automated Evidence 6: The planner decided from balanced facts | passed | The audit's part 8, the planner's own sample (J33), and the record that the judgments were committed before `opinions.md` was read |
| Automated Evidence 7: Scope held and the front end works | passed | The path list and both front-end checks, rerun in this round |
| Automated Evidence 8: Each sitting is recorded and the plan is valid | passed | Seven launches, S1 to S5, F1 and F2, each on Claude Opus 5.5 high; `openspec validate --strict` |
| Human Acceptance 1: The owner accepts the inventory | passed | The owner's "Approve and complete" (2026-11-17), recorded under "Human Acceptance" below |

### Human Acceptance

- **Human Acceptance 1: The owner accepts the inventory.** Result:
  **passed**.
  - **Question put (2026-11-17):** "Do you accept the inventory, including
    the cost-record narrowing, and approve starting Change Complete?" It
    came with the three files to read, the cost-record point of J37 with
    the planner's recommendation to accept it, and the five points still
    unknown.
  - **Owner's reply, word for word (2026-11-17):** "Approve and complete"
  - **What it settles:** the inventory is accepted for A4b to adopt from.
    The narrowing of the replay proof (J37) is accepted: RP10, RP16 and
    RP17 have no home, and no helper for session cost totals is added.
    Change Complete is approved to start.
  - **Limit:** the owner had asked where to review the inventory and was
    given the file list. The record does not show which files were read.

Acceptance readiness: ready for Change Complete at the reviewed delivery
`98cd6c76`. Later commits change only `findings.md`.

### Stage 1 result, word for word

The headings of the result are set one level deeper here; nothing else is
changed.

## Change Review Stage 1: account-for-mechanics-and-code

- **Target:** `change/account-for-mechanics-and-code@b4fba21213b789d3cb683c5272489d6c655e51a8`
- **Review baseline:** `cda53e58fce37623a3410b61813d069fc716dd24`
- **Mode:** isolated, read-only, advisory. This stage records findings only. It does not assign dispositions, routes or authority.
- **Human input:** no feedback item was supplied, so there are no `Feedback Item` entries. Every item below is a `Review Finding` from this stage.

### What was established

Most of the delivery holds up against the plan and its evidence:

- **Sittings and launches.**
  - Six launches were made: S1 to S5 and F1, each on `claude-bridge/claude-opus-5-5` at high. F2 was correctly recorded as not needed.
  - The escalation for planner judgments and the owner's read happened as design D6 says. `plan-review.md` holds J1–J33, AU1–AU60 and the owner's verbatim "Appprve all", sorted as OA2 and OA4–OA18, all "no change".
  - The planner records that it wrote and committed the judgments (`a33e2a78`) before it opened `opinions.md`.
- **Drops.** Every drop in `homes.md` cites an owner answer (OA), or a J1/J3/J12 judgment that names an earlier owner direction as `settled:`.
  - I checked the J1 locators. `roadmap.md:86-93` is the owner's 2026-11-15 "No per-message hook", and `drafts/routing.md:768` says the binding and per-message delivery are not carried. They support the settled drops.
- **J33 sample.** The planner's sample of `single` rows meets D6's rule: at least 10 rows of each kind, or all of them when fewer. It states an error rate of about 3%.
- **Recorded checks.** `--check final` at `b800cb71` passes every section, with 1017 rows. `openspec validate --strict`, the whitespace check, the practice archive (`passed`) and the pre-integration check (`pass`) are all recorded.
- **Recorded problem that turned out not to be one.** The `` `undefined` `` that S4 reported in FN10 and later is the documented convention of `facts-needed.md:7`.
- **Recorded deviation.** F1 changed `replay.md`, although task 5.3 lists that file as unchanged. The reviewed task file allows it (cells may become `GAP resolved: …`), and `evidence.md` §5.3 discloses it.

### Material findings

#### Review Finding 1: the owner's sheet defines a test "gap" backwards

- **Source:** this review (Stage 1).
- **Target / checkpoint:** `b4fba212`, which is the surface for Human Acceptance 1.
- **Claim:** `M/for-owner.md`, "What was counted", says: "Of the 417 test behaviours, 223 are covered by a kept home, 108 are gaps (a kept behaviour that no test checks yet)". That reverses the meaning.
  - A `T` row is the behaviour a test checks.
  - Its home `gap` means "Nothing in the design covers it". This is the definition in `M/README.md` ("Homes", `T` row) and design D3.
  - J29 rule 3 and J31 decide the gap rows on that meaning.
  - So the 108 gaps are behaviours that tests check and the v2 design text does not yet cover. They are not behaviours missing a test.
  - The sheet also hides the split. From the `homes.md` T rows I count 57 of kind `design` (behaviour v2 keeps, covered only by held text until A4b adopts it, for example H-M80 and H-M81) and 51 of kind `outside-conversion` (this repository's own tooling).
  - `W/STATUS.md:958` gives "108 gaps" with no definition and no split.
- **Affected surface:** `M/for-owner.md` part 1, and the A1d section of `W/STATUS.md`.
- **Evidence:** the `for-owner.md` part 1 bullet; `README.md` Homes table; `decisions.md` J29 (rules 1–3) and J31; the `homes.md` T `gap` rows (for example T19, T67, T127 to T272 with `design`, and T102, T110, T403 to T417 with `outside-conversion`); `plan-review.md`, which put "58 gaps (57 for the design)" to the owner.
- **Confidence:** high.
- **Suggested remedy:** correct the definition in `for-owner.md`, and give the 57/51 split there and in the STATUS count table. Then check that the owner's Human Acceptance read rests on the corrected text.
- **Permission supplied:** none. It is recorded for Stage 2.

#### Review Finding 2: held text for A4b contradicts itself, and seven held items add no text

- **Source:** this review (Stage 1), confirming points that F1 and Execute themselves listed as "Still open".
- **Target / checkpoint:** `b4fba212`.
- **Claim, part (a): H-M72 and H-M73 break the file's own rule and conflict with other held items.**
  - The rule, stated at the top of the file (`drafts/mechanics.mapping.md:17`) and taken from AU38 / audit A38 (schema checks 4 and 9): `Ref:` names only catalogue ids, and an H item goes in a note.
  - H-M72 puts "`H9` Ledger query…" into the `Ref:` of `review.planning/read-plan` and `review.delivery/read-delivery`.
  - H-M73 puts H9 into the `Ref:` of `review.dispose/correction-reach`.
  - Other held items for the same steps follow the rule: H-M10 notes H17 for `read-plan`, H-M11 notes H12 for `read-delivery`, and H-M13 notes H9 for `correction-reach`.
  - Result: A4b gets two incompatible instructions for the same fields. If it adopts H-M72 or H-M73 as written, it reintroduces the schema breakage that A38 found.
- **Claim, part (b): seven held items carry no text.**
  - H-M3, H-M4, H-M5, H-M16, H-M22, H-M40 and H-M46 say "no added sentence" or only "unchanged".
  - Automated Evidence 4 expects every held item to give "the text A4b adopts".
  - AU39 withdrew H-M23 and H-M58 for this same reason, but named only those two.
  - `evidence.md` §7.3 still records Automated Evidence 4 as "Pass, as far as the script and this read go", and leaves these points to Change Review.
- **Affected surface:** `W/drafts/mechanics.mapping.md` (the items above and its "Still open" section); `M/for-owner.md` "Still open"; Automated Evidence 4.
- **Evidence:** `mechanics.mapping.md` lines 17, 115–152, 554–567 and 680–687; `decisions.md` AU38 (scope "H-M1 to H-M64") and AU39; `progress.md` F1 "Still open".
- **Confidence:** high.
- **Suggested remedy:** a planner judgment that applies AU38's rule to H-M65 onward (or at least to H-M72 and H-M73), and that withdraws or justifies the seven held items with no text. Then apply it within the permitted paths.
- **Permission supplied:** none. F1 rightly made no decision here.

#### Review Finding 3: the roadmap's "session-file mapping for the cost record" passes only after the planner narrowed it

- **Source:** this review (Stage 1).
- **Target / checkpoint:** `b4fba212`.
- **What the roadmap requires.** The A1d proof (`roadmap.md:849-856`) says every step done by hand maps to a named helper or H item, "including … the session-file mapping for the cost record".
- **What the audit found.** Audit A29, rated material, said no row carries this mapping, and no `O` row reads the Paseo agent records that the run needed.
- **What the planner decided.** AU29 accepted A29 only in part:
  - it added no row, reasoning that "the cost record was a task of that one change, and no step of `change.complete` writes one";
  - it added a note to FN23.
- **Where that leaves the replay.**
  - Replay rows RP10, RP12, RP13 and RP15 to RP17 now read `GAP resolved: FN23`.
  - FN23 is "What a session did (its record)". Its observer is the unbuilt `session read`.
  - RP16 and RP17 computed turn, cache and output totals with a throwaway script. Neither FN23 nor `session read` (`drafts/sessions.md:324`) describes that work.
- **Why it matters.** The proof element passes because the cost record was judged to be outside v2's `change.complete`. That narrows a roadmap proof criterion. It was not among the questions put to the owner. Automated Evidence 5 in `evidence.md` reports "Pass" and does not disclose the narrowing.
- **Affected surface:** `M/replay.md` RP10–RP17; FN23; Automated Evidence 5; `for-owner.md`, which does not mention it.
- **Evidence:** `audit.md:193-195` and `:440`; `decisions.md` AU29; `homes.md` FN23 row; `replay.md:50-57`.
- **Confidence:** medium. Whether `session read` reasonably covers the session-file lookup is a judgment call. That the totals computation and the scope narrowing are undisclosed is clear.
- **Suggested remedy:** either state in `replay.md` and `for-owner.md` that the cost record is not a v2 `change.complete` step, and present that to the owner at Human Acceptance as a narrowing of the proof criterion; or give the session-file mapping and the totals a helper or H home.
- **Permission supplied:** none.

### Minor findings

#### Review Finding 4: the decision record in M depends on text it does not contain

- **Source:** this review (Stage 1).
- **Target / checkpoint:** `b4fba212`.
- **Claim:** task 5.2 copied only "Planner judgments" and "Owner's answers" into `M/decisions.md`. Two other sections of `plan-review.md` stayed behind:
  - "Opinions, read after the judgments", which is design D6's record that the judgments came before the opinions;
  - "The question put to the owner", which is the recommendation-led text that the owner's "Appprve all" actually answered.

  Effects:
  - `decisions.md:1208-1209` ("to 'The question put to the owner' above") and AU57 (":1189", "in this section") point to text that is not in the file.
  - `M/README.md` sends readers to `for-owner.md` and then `decisions.md` for what the owner decided. But `for-owner.md` part 2 is F1's neutral-options rewrite, not the text that was put.
  - `W/STATUS.md` calls it "the questions as put to the owner".
  - `for-owner.md` says each of the sixteen questions "lists its options and what would be lost". Q4, Q8, Q10, Q11 and Q17 state no loss.
- **Root cause:** the plan (task 5.2) named only two subsections, and Execute followed it literally.
- **Affected surface:** `M/decisions.md`, `M/for-owner.md` part 2, the A1d section of `W/STATUS.md`.
- **Confidence:** high.
- **Suggested remedy:** in `decisions.md`, point to the `plan-review.md` sections (or copy them), and correct the "as put" and "what would be lost" wording.
- **Permission supplied:** none.

### Non-material observations (no remedy proposed)

- At the stop, the planner presented its own rewritten question in place of parts 1–3 of the S4 sheet, rather than the sheet itself as D6 step 3 describes. The reason, audit A56–A60 / part 9, is recorded, and F1 later brought the sheet into line.
- `M/README.md` says "Never edited", but the D2 whitespace normalization removed its last blank line. This is permitted and disclosed.
- The top-level "Next step" section of `W/STATUS.md` still describes A6a. This predates the change, and the plan limits it to one new section.

### Limitations

- **No commands were run.** I ran no git commands and none of the change's checks: the inventory script (`--check final`), `openspec validate`, `check-framework.mjs`, `check-server.mjs`, the practice archive or the pre-integration check. Their recorded results are taken from `evidence.md` and `C/evidence/*.txt`.
- **Final commit vs checked commit.** I did not confirm that the pre-integration tree `f467e625` matches `b4fba212`. I did not inspect the commits between `b800cb71` (where `--check final` ran) and `b4fba212`, beyond the delivery diff stat, which shows only C files beyond the inventory.
- **Rows not checked against sources.** I did not sample rows of `steps.md`, `code-behaviours.md`, `code-observers.md`, `code-parts.md` or `tests.md` against the kit code or the drafts. I did not check S2's coverage of all 62 code files, or whether each home fits its row beyond spot checks (the J1 locators, FN23, the T gap rows, K5/K28/K29/K44, H-M72 and H-M73).
- **Files not read in full:** `brief.md`, `candidates.md`, `opinions.md`, `audit.md`, `helpers.md`, `units*.md`, `tests.md`, `code-*.md`, the full `homes.md`, the full `mechanics.mapping.md`, or the sitting task files under `C/sittings/`. Long table lines were cut at 500 characters by the read tool.
- **Not verified externally:** session launches, observed model pairs, archives, the Paseo/Pi session records, and the replayed session file of `draft-execute-workflow`.
- **Owner decision not verified:** I could not check the owner's "Appprve all" beyond its verbatim record in `plan-review.md`.
- **Count recomputed by hand:** the 57/51 split of test gaps in Review Finding 1 comes from grep output, not from the script.
