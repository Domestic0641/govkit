# Progress: routing conversion (A6a)

Change `design-routing-follow-ups-and-focus`, base `2a15af7a`. Each sitting keeps this file current after every step.

## Sitting 0: row collection (orchestrator, script)

Done at `c26e6908`: `held-rows.md` and `README.md` (384 held rows, 36 note-only).

## Sitting S1: drafting (Claude Fable 5.2, high, work session, 2026-11-15)

| Step | State | Commit |
|---|---|---|
| 1. Drift (D4) | done | `S1 drift` |
| 2. Placement (D5.1) | done: 433 rows placed, none empty (see "Step 2" below) | `S1 place <ledger>`, seven commits |
| 3. Drafts (D5.2 to D5.5) | done (see "Step 3" below) | `S1 drafts` |
| 4. Gaps and path fix (D5.4, D5.6) | done (see "Step 4" below) | `S1 gaps` |
| 5. Owner sheet and status (D5.7) | done (see "Step 5" below) | `S1 done` |

### Sources read

- `C/confirmed-meaning.md`, `C/proposal.md`, `C/design.md` (whole).
- `W/docs/mapping-brief.md` (whole, errata last), `W/STATUS.md` (head, the workflow table, the item sections A0 to A1c), `K/schema/action-schema.md`, `K/docs/principles.md`.
- `roadmaps/action-framework-conversion/roadmap.md` (source direction, the cutover line, A6a, A6b) and `evidence/2026-11-15-simplest-design-review.md` (whole).
- `K/docs/roadmap-as-idea.md`, `K/docs/infrastructure-requirements.md` §1, §2, §4, `W/docs/planning-lead.md` (reasoning only).
- `K/framework.md`: the preamble topics, `idea.intent`, `change.complete`, `review.dispose`, the four `routing.*` rules, the `idea`, `idea-ledger` and `change-ledger` items.
- `W/drafts/complete.md` and its mapping, `W/drafts/execute.md`, `W/drafts/review.md` (`review.dispose`, the two ledger items).
- The focus baseline: the managed block in `AGENTS.md`, `.openspec-kit/pi/package/extensions/index.ts` (diff and the reminder paths) and its `README.md`.
- Step 1: the diff `64424a6f..2a15af7a` of all 24 changed kit rule and code files.

### Step 1 result

- 49 distinct cited source files; 10 changed, 39 unchanged; 3 focus baseline files changed; 24 kit files changed in all, every one read (`drift.md`).
- 12 held rows are stale (their cited text changed), all in the frame ledger: R5a, R5b, R9b, R274, R2311c, R2311h, R2316, R2320, R2324, R2359, R2361, R2362.
- 11 new routing statements, rows `DR1` to `DR11` in the Drift section of `held-rows.md`.
- Sample of unchanged sources: seed `20261115`, 8 of 39 files, all identical; 72 of 73 statements found (the exception is a heading row).
- The plan expected about 19 changed cited files. By exact Source path there are 10; `drift.md` "Counts" explains the difference and lists all 24 changed files.

### Step 2: placement

The rule used for every row (also stated in `drafts/routing.mapping.md`):

- `adapter`: the duty still holds at and after cutover, and `drafts/routing.md` carries it. The locator names the rule, preamble topic, command or adapter item, and the lead phrase of the paragraph.
- `governance-today`: the statement is v1's own mechanism (the frame's fields and submission, its procedures, v1 helpers, session launches). Today's Governance performs it until cutover. The locator is the v1 source, then either "design: A6b" (launches and sessions) or the draft item that takes its place at cutover.
- `superseded`: the statement's own subject is a mechanism the owner's 2026-11-15 decisions drop: per-message delivery of instructions and the within-turn reminder. The locator names the decision and the draft text that replaces it.
- `after-cutover`: no row. No held row's duty waits for the escalation ladder, the inbox, Pi-native session creation, the session graph or the review tuning.
- A `note-only` row keeps its ledger Destination. Its locator says so and then places the routing part its Note names.
- A stale row (step 1) names the Drift row that carries the current text.

The locators cite headings that step 3 writes in `drafts/routing.md`. The ids and lead phrases were fixed before placement began.

| Ledger | Rows | adapter | governance-today | superseded | Commit |
|---|---|---|---|---|---|
| change | 28 | 27 | 1 | 0 | `S1 place change` |
| complete | 7 | 7 | 0 | 0 | `S1 place complete` |
| execute | 11 | 11 | 0 | 0 | `S1 place execute` |
| frame | 250 | 193 | 51 | 6 | `S1 place frame` |
| planning | 92 | 89 | 3 | 0 | `S1 place planning` |
| review | 32 | 31 | 1 | 0 | `S1 place review` |
| drift (the Drift section, `DR1` to `DR11`) | 11 | 0 | 9 | 2 | `S1 place drift` |
| drift-register (the register's two mentions, `REG1`, `REG2`) | 2 | 0 | 2 | 0 | `S1 place drift` |
| **Total** | **433** | **358** | **67** | **8** | |

The 36 `note-only` rows were each read against their ledger Destination. None is held: each keeps its Destination, and its locator places only the routing part the Note names.

### Step 3: drafts

- `drafts/routing.md`: two preamble topics (`follow-ups`, and the addition to `open-items`), the changed elements of `idea.intent`, ten rules (`routing.owner-messages`, `routing.feedback`, `routing.working-mode`, `routing.target`, `routing.entry-action`, `routing.primary-idea-first`, `routing.close-with-a-trace`, `routing.follow-up-outcomes`, `routing.focus`, and `routing.focus-reminder`, held in reserve), the `follow-up` entry of both ledgers with the trace table, the command `session-label`, and the adapter list A1 to A7.
- `drafts/routing.mapping.md`: the placement rule, the draft items, all 433 rows by placement and locator, the note-only and stale rows, the held amendment items H-R1 to H-R13 with exact text, the held items for A6b, the edit to `drafts/complete.md`, the departures D1 to D9, and the confirmed meaning part by part.
- `drafts/complete.md`: one paragraph added to the text of `record-completion` and three sentences added to the closing message in the Notes. Nothing else changed. `node bin/check-mapping.mjs complete`, run from W before and after the edit, gives identical output (0 problems).
- `held-rows.md`: one locator corrected (planning R1164: its v1 source is now quoted like the others). Every locator was checked mechanically: each draft item and lead phrase exists in `drafts/routing.md`, each `governance-today` row names an existing v1 file, and each `superseded` row names the decision. 0 failures.
- Not edited: `K/framework.md`, `drafts/execute.md`, `drafts/review.md`. Their changes are the held items H-R1 to H-R13.
- Further sources read for this step: `K/templates/idea/intent.md`, `K/templates/idea/sequence.md`, `K/templates/idea-ledger/disposition.md`, `K/framework.md` (`change.propose` routes and Notes, `research.execute`, `admission`, `session-launch`, `record-header`, `blocked-route`), `K/schema/action-schema.md` §5, §6 and §8, `drafts/execute.md` (`execute.worker`), the runtime roadmap's item R, `.openspec-kit/standards/documentation.md` (documentation requirements), and `C/sittings/s2-audit.md` and `s3-live-check.md` (what the audit and the live check read from the drafts).

### Step 4: gaps and path fix

- `drafts/routing.mapping.md`, "Design-review gap settlements": items 1, 4, 5, 6 and 9 settled, each with its locator. Items 2, 7 and 8 are held for A6b (H-A6b-4 to H-A6b-6) and items 3 and 10 for A4b (H-A4b-1, H-A4b-2).
- `K/docs/roadmap-as-idea.md`: the two cites of `docs/planning-lead.md` (lines 5 and 126) now name `../../roadmaps/action-framework-conversion/workspace/docs/planning-lead.md`. No other K edit. The neighbouring cite `docs/roadmap-model.md` resolves and is unchanged.
- `drafts/routing.md`, `routing.entry-action`: one paragraph added ("Say it before starting") and two sentences in "Latest admitted action", from `W/docs/routing-table-draft.md`, which was read at this step. It records the owner's entry list of 2026-10-21 and 2026-10-22. Its admission evidence belongs to the helper `admission` and is not carried into the rule.

### Step 5: owner sheet, status and checks

- `conversion/routing/for-owner.md`: six questions (Q1 to Q6), each with a recommendation; seven notes; empty sections for the audit result, the live check result and the owner's answers.
- `STATUS.md`: a section for A6a after the A1c section, and one paragraph at the head of "Next step".
- `drafts/routing.mapping.md`: the open questions O1 to O6.

`node bin/check-mapping.mjs <ledger>`, run from W for every ledger at the `S1 gaps` commit plus this step's files. S1 edited no ledger, so all seven were run and each output was compared with the base file the orchestrator recorded in `C/evidence/base/<ledger>.normal.txt`:

| Ledger | Result | Exit | Against base |
|---|---|---|---|
| change-initiate | 436 problems | 1 | identical |
| planning | 7 problems | 1 | identical |
| frame | 16 problems | 1 | identical |
| change | 0 problems | 0 | identical |
| review | 0 problems | 0 | identical |
| execute | 0 problems | 0 | identical |
| complete | 0 problems | 0 | identical |

The problems in change-initiate, planning and frame are the base counts (`C/evidence.md`, 1.3); none comes from this sitting. `node bin/check-mapping.mjs routing` cannot run: the routing folder has no `ledger.md`, by design.

Done-when checks, run at the end of step 5:

- No empty Placement cell: 433 rows, each with one of the four placements and a locator.
- Every locator resolves: each draft item and lead phrase named exists in `drafts/routing.md`; each `governance-today` row names a v1 file that exists; each `superseded` row names the owner's 2026-11-15 decision and its replacement in the draft. 0 failures.
- `git diff --name-only 2a15af7a` lists only paths inside the design's effect envelope: `W/conversion/routing/**`, `W/drafts/routing.md`, `W/drafts/routing.mapping.md`, `W/drafts/complete.md`, `W/STATUS.md`, `K/docs/roadmap-as-idea.md` and `C/**`.
- `git diff --quiet 2a15af7a -- W/conversion/*/ledger.md W/conversion/drift/register.md` exits 0: no ledger and no register edit.

### Handoff note (S1)

S1 is complete: steps 1 to 5, eleven commits from `S1 drift` to `S1 done`. S1 ticked no task, wrote no evidence file and handed off to no one.

For S2 (audit):

- The rows are in `held-rows.md`; the grouped view, the placement rule, the held items and the departures are in `drafts/routing.mapping.md`.
- The placement rule has one judgment worth sampling hard: `adapter` against `governance-today` for the frame-topic rows. A row is `adapter` when its duty holds after cutover and `governance-today` when it is v1's own mechanism (the frame's fields, submission, procedures and layout).
- No row is `after-cutover` (mapping, departure D5).
- The replays need these carriers: the `follow-up` entry and "later or now?" (preamble `follow-ups`); the list at the close and the four outcomes (`routing.follow-up-outcomes`, with the `drafts/complete.md` edit and held items H-R7, H-R8); lines from another target (preamble `open-items`); the route `left for now` (`idea.intent`); and `routing.primary-idea-first` with `routing.close-with-a-trace`, where the closing reaches the other idea as a follow-up after the primary has taken the content.

For S3 (live check):

- The focus rules to extract are named in the opening of `drafts/routing.md` ("The focus rules, for the live check").
- The label's format and the stand-in file `.osgk-session-label` are in the command `session-label`.
- The reserve reminder is `routing.focus-reminder`, marked held in reserve.

Left open: the owner's questions Q1 to Q6. Nothing blocks S2 or S3.

## Sitting S2: audit (Claude Opus 5.5, high, fresh work session, 2026-11-15)

### Handoff note (S2)

S2 is complete. It wrote `audit.md` and added the S2 result and owner questions Q7 and Q8 to `for-owner.md`. It changed no draft, ticked no task, wrote no evidence file and handed off to no one. It audited `ad8f717c6` and committed one commit, `S2 audit`.

- **Clean parts.**
  - Coverage: 433 rows, 0 failures.
  - Drift: 10 of 10 changed sources covered, and the 12 stale rows confirmed.
  - Scope: inside the envelope, no ledger or register edit, and check-mapping output byte-identical to the base.
  - Sample: 44 rows (seed `a6a-s2-20261115`), no wrong placement.
- **Remediation list: 9 items, AR-1 to AR-9.**
  - 5 material: AR-1 a "later" follow-up waits for its idea's close; AR-2 the closing rule is missing for became and realized; AR-3 `record-completion`'s closing-rule sentence runs after the archive; AR-4 the trace table omits template headings; AR-5 two definitions of an open line.
  - 4 minor: AR-6 to AR-9.
  - AR-1 and AR-6 wait on the owner (Q7, Q8); the rest are within S1's paths.
- **For R1.** Under design D8, R1 runs because the list is non-empty. Each item names its fix location in `audit.md` › "Remediation list". The fixes for AR-3 and AR-4 touch text that S3's focus rules do not include. AR-1's fix touches `routing.primary-idea-first` › "The other sides", which is one of the always-on rules S3 extracts.

## Sitting S3: live focus check (Claude Opus 5.5, high, work session, 2026-11-15)

S3 wrote no section here: its task let it write only `C/live-check/` and `for-owner.md`. Its result is in `openspec/changes/design-routing-follow-ups-and-focus/live-check/results.md` and in `for-owner.md` › "Live check result (S3)". R1 adds this pointer so the file covers every sitting.

## Sitting R1: remediation (Claude Fable 5.2, high, work session, 2026-11-15)

R1 ran because the audit's remediation list has nine items (design D8). It started at `7b82afc06` and made one commit, `R1 remediation`.

### Sources read

- `conversion/routing/audit.md`, `C/live-check/results.md` and `conversion/routing/for-owner.md` (whole).
- `C/confirmed-meaning.md`, `C/design.md`, `C/sittings/r1-remediation.md`, `s1-drafting.md` (the permitted paths) and `s3-live-check.md` (what it extracts).
- `drafts/routing.md` (whole) and `drafts/routing.mapping.md` (whole); `drafts/complete.md` (`change.complete`, its routes and Notes, `recovery.archived-change`).
- `K/framework.md`: `open-items`, `idea.intent`, `idea.research`, `idea.propose-sequence`, `change.propose`, `idea-ledger`, `change-ledger`. `K/templates/idea/intent.md`, `K/templates/idea/sequence.md`, `K/templates/idea-ledger/disposition.md`. K was read only.

### Each audit item

| Item | Weight | Result | What changed, and where |
|---|---|---|---|
| AR-1 | material | fixed as the owner question Q7 recommends; Q7 stays open | `drafts/routing.md`: preamble `follow-ups` › "Later or now" and "A standing record"; `routing.follow-up-outcomes` › new paragraph "Before the close", and "Recording an outcome"; `routing.close-with-a-trace` › "Primary first, then close"; `idea.intent` (step text and Ask); `idea-ledger` Write rules; the follow-up template's `outcome` line. Mapping: H-R1, H-R4, H-R6, H-R13, new H-R14, departures D8 and D10, open question O7. |
| AR-2 | material | fixed | `drafts/routing.md`: `routing.follow-up-outcomes` › "At the close"; `routing.close-with-a-trace` › "Other open items" and the template's "Other open items" line; `idea-ledger` Write rules ("Disposition entry, added"); `idea.intent`'s two escape routes. Mapping: H-R5, H-R6, H-R7, H-R8. |
| AR-3 | material | fixed | `drafts/complete.md` › `record-completion`: the last sentence of the paragraph S1 added is replaced. `drafts/routing.md`: `routing.follow-up-outcomes` › "At the close" (one sentence). Mapping: the D5.5 table, H-R7, H-R8, departure D4. `for-owner.md`: note N8. |
| AR-4 | material | fixed | `drafts/routing.md`: `routing.close-with-a-trace` › "The trace table", the template block (four rows added) and its Kit source. |
| AR-5 | material | fixed | `drafts/routing.md`: preamble `open-items` › "Lines from another target" and "What the action does with one"; `idea-ledger` Write rules. Mapping: departure D8. H-R2 and H-R3 adopt the drafted paragraphs "exactly as drafted", so their text needed no change. |
| AR-6 | minor | not fixed: written to `for-owner.md` (Q8, and "Q8 is left for you") | The recommended answer drops a follow-up without a record. The confirmed meaning says "Drop: recorded, with the owner's yes", so the fix would depart from it, and R1's task sends a departure to the owner. The alternative reverses Q5. The sentence a yes would add is quoted in `for-owner.md`. |
| AR-7 | minor | fixed | `drafts/routing.md`: Adapter A4; `idea.intent` Notes; `routing.close-with-a-trace` › "Primary first, then close". Mapping: H-R1 and H-R6 (Notes). |
| AR-8 | minor | fixed | `drafts/routing.md`: `routing.follow-up-outcomes` › *Send to its target*. |
| AR-9 | minor | fixed | `held-rows.md`: the Locator cells of frame R2153a, frame R2361 and complete R74b. No placement changed. Mapping: a note under "Rows by placement and locator"; the three rows stay in their groups. |

How each fix works:

- **AR-1.** "Later" no longer means "at the close". The line waits for the next stop that settles follow-ups. For an idea, that is the approval stop of each of its actions (`approve-and-pursue-now`, `approve-sequence`, `approve-meaning`), which lists the idea's open follow-ups with a recommendation each. A line sent there is recorded as a short `follow-up` entry naming the line in `of`, and the action's route writes it to the destination idea's ledger. In a merge, the primary's action therefore sends the closing line when the owner approves the content moving, and the agent offers the absorbed idea's action as the next step.
  - R1 limited the earlier moment to ideas. A change's follow-ups still wait for its close, because the confirmed meaning links a sent line to its evidence "in the archived change", and a link into a change folder made before the archive would move. Q7's own reasoning names ideas as the problem ("This is fine for a change").
  - The audit's fix location names `routing.primary-idea-first` › "The other sides". R1 did not edit it: that paragraph already says "Raise each with 'later or now?'" and stays correct once the preamble defines "later". The new text is in the preamble and in the two `pasted` rules.
- **AR-2.** Every disposition entry now carries the outcome of every open item, whatever its closing outcome. The trace stays limited to withdrawn, absorbed and superseded. The list is asked at `change.propose`'s approval when the idea becomes a change (H-R6) and with `change.complete`'s realized question (H-R7), and the routes write the sent lines (H-R6, H-R8).
- **AR-3.** The sentence no longer claims that nothing is archived. It says that the outcomes were settled at the acceptance ask, that `ready-to-archive` checked them before anything was written, and that a follow-up first written after that check takes the blocked route and is asked at the acceptance stop on re-entry. The edit stays inside design D5.5: only the text of `record-completion` changed. The blocked cause and the route's `Decided by` are held (H-R8).
- **AR-4.** The table now has a row for every heading of the two idea templates except the sequence's "Owner approval", and the Statement says why that one is left out and that a part the idea does not have gets no row.
- **AR-5.** One definition, stated in the `idea-ledger` Write rules and used by `open-items`: a follow-up the idea wrote is open until a later `follow-up` entry or a disposition entry gives it an outcome; a line another target sent is open until a review entry's line records it applied or overtaken, or a disposition entry gives it an outcome.
- **AR-7.** A route elsewhere that writes the disposition is the closing case: routing reports the close and enters no action.
- **AR-8.** A sent line goes to an open idea. For a closed destination it goes to the open idea its disposition names (absorbed, superseded), or to a new idea.

### The live check

- No probe failed without the reminder and passed with it, so the reminder is **not** marked adopted. `routing.focus-reminder` keeps its status, "held in reserve; not adopted".
- The DIRECT probe failed with the reminder too. R1 did not try to fix it, as its task says. It stays in `for-owner.md` as Q9 and returns to the planner (design D8).

### Other files

- `for-owner.md`: the opening summary now counts Q1 to Q9 and says which are drafted; a new section "Remediation result (R1)" with "Q7 as drafted", "Q8 is left for you" and note N8; N5 counts fourteen held items. The texts of Q1 to Q9 and of the S2 and S3 sections are unchanged.
- `STATUS.md`: the A6a paragraph under "Next step", the sitting table's S2, S3 and R1 rows, and a list "State after R1".
- `drafts/routing.md` and `drafts/routing.mapping.md`: one sentence in each opening names R1.

Not edited: `K/framework.md` and every other K file, `drafts/execute.md`, `drafts/review.md`, every ledger, the drift register, `drift.md`, `README.md`, `audit.md`, `C/**`.

### Checks

Run at the end of R1, before the commit:

- **Rows.** The audit's own checker (`~/.cache/osgk-work/s2-audit/coverage.mjs`, read-only) on the edited files: 433 rows, 0 failures; `adapter` 358, `governance-today` 67, `superseded` 8, the same as before. Its `anchors.mjs`: 70 anchors, 3 unresolved, all three the YAML keys the audit accepted (R340, R341, R2376b). R2361's anchor now resolves.
- **Workspace checks.** `node bin/check-mapping.mjs <ledger>` and `--strict`, from W, for all seven ledgers: each output is byte-identical to `C/evidence/base/<ledger>.normal.txt` and `.strict.txt` (change-initiate, planning and frame exit 1 with the base problems; change, review, execute and complete exit 0).
- **Ledgers.** `git diff --quiet 2a15af7a -- 'W/conversion/*/ledger.md' W/conversion/drift/register.md` exits 0.
- **Scope.** R1 changed seven files, all inside S1's paths: `W/drafts/routing.md`, `W/drafts/routing.mapping.md`, `W/drafts/complete.md`, `W/STATUS.md`, and `held-rows.md`, `for-owner.md` and `progress.md` under `W/conversion/routing/`.
- **`drafts/complete.md` against base.** Still two passages only: the paragraph added to `record-completion` and the three sentences in the Notes. No step, route, record, field or Ref.
- **Always-on rules.** A section-by-section comparison of `drafts/routing.md` before and after R1: the seven rules marked `Applies: always`, `routing.focus-reminder` and the command `session-label` are byte-identical. The changed sections are the opening, the two preamble topics, `idea.intent`, `routing.close-with-a-trace`, `routing.follow-up-outcomes`, the two ledger items with the follow-up template, and Adapter A4.
- **Whitespace.** `git diff --check` is clean.
- **Wording.** Each new or changed passage was redrafted once for plainer wording and compared with its first version before the commit. Four were simplified: the recommendation sentences of "Before the close"; the became and realized sentence of the `idea-ledger` Write rules; the sentence on sending the closing line in "Primary first, then close"; and the closing case in Adapter A4. The rest were kept as first drafted. The held items' quoted text and the rule names were kept as they are, because A4b merges them by exact string.

### Handoff note (R1)

R1 is complete: one commit, `R1 remediation`. R1 ticked no task, wrote no evidence file, launched or messaged no one and handed off to no one.

- **Focus-rule text: not changed.** R1 changed no text of `routing.focus`, no status or text of `routing.focus-reminder`, nothing in `session-label`, and no Statement of any rule marked `Applies: always`. These are the texts the draft's opening names as "the focus rules, for the live check", and they include the three items S3 put in `rules.md`. `git diff 7b82afc06 -- W/drafts/routing.md` shows it. So by task 5.2 an S3 rerun is not needed for R1's edits.
- **The reminder's status: not changed.** It stays held in reserve.
- **Returns to the planner (design D8).** The DIRECT probe failed with the reminder too (Q9). R1 left it alone.
- **Audit items.** Eight of nine are fixed in the drafts. AR-6 is with the owner (Q8), with the reason.
- **Owner questions open:** Q1 to Q9. Q1 to Q7 are drafted as recommended. Q8 and Q9 are not drafted; `for-owner.md` gives the sentence each would add.
- **New for A4b:** held item H-R14 (`idea.propose-sequence` › `approve-sequence`), and additions to H-R1 and H-R4 to H-R8 and H-R13. Departure D10 is new, and D4 and D8 were extended.
- **One judgment for the reviewer to test.** The earlier moment for settling follow-ups is limited to ideas, and it lists the idea's open follow-ups at every approval stop of an idea's action, not only the stop of the action that wrote the line. The audit's wording was "the approval stop of the action that wrote it"; R1 widened it so that a line written after that stop is not left until the close.

## Sitting R2: redraft for CR-R2 (Claude Fable 5.2, high, work session, 2026-11-16)

R2 ran because the owner approved Change Review correction CR-R2 on 2026-11-16: a follow-up is found by reference and is no longer sent (design D9). It started at `6535041ab` and made one commit, `R2 redraft`.

### Sources read

- `C/design.md` D9 with its clause table and surface list, D5 and D6; `C/confirmed-meaning.md`; `C/evidence/2026-11-16-cr2-owner-review-fable-high.md`; `C/findings.md` from "Round 2" to the end; `C/plan-review.md`, "Owner answers to O-a to O-e" to the end; `C/sittings/s2r-replays.md` (what the audit will read).
- `drafts/routing.md`, `drafts/routing.mapping.md` and `conversion/routing/for-owner.md` (whole); `drafts/complete.md` (`change.complete`, its routes and Notes); `held-rows.md` (every Placement and Draft locator cell); `progress.md`; `STATUS.md` (the A6a parts).
- `K/schema/action-schema.md` §8 and §8a (the shape of a fact); `K/framework.md`: `open-items`, `idea.intent`, the two ledger items, the Facts catalogue, `sequence-status` and `target-creation-check`; `K/templates/idea/intent.md` and `K/templates/idea-ledger/disposition.md`; `K/bin/lib/framework.mjs` (how the checker reads a fact's "Observed by"). K was read only.
- `C/live-check/apparatus/run-3/rules.md` and `extract-rules.py`.

### Each D9 item, and where the drafts carry it

| D9 item | Where it is drafted |
|---|---|
| 1. One line, by reference | preamble `follow-ups` › "The line" and "By reference"; both ledgers' Write rules and the template (no `from`, no `sent`); `routing.follow-up-outcomes` › "The decisions"; mapping D11 |
| 2. Decided once | preamble `follow-ups` › "Later or now" and "Decided once"; `routing.follow-up-outcomes` › "Later or now", "At each approval stop", "Recording a decision" and "Where it is written"; mapping D8 and D10 |
| 3. Found at the destination | fact `follow-ups-for`; preamble `open-items`, all five paragraphs; `routing.follow-up-outcomes` › "At the destination" and "The closing rule"; mapping H-R2, H-R8, H-R13, H-R15, H-A1d-1 |
| 4. Closed destinations and orphaned lines | `routing.follow-up-outcomes` › "Closed destinations", "Orphaned lines" and "A cleanup answer"; fact `follow-ups-for` › "Closed destinations" and "Orphaned lines"; preamble `open-items` › "Orphaned lines"; mapping H-L1 (the wider cleanup protocol) |
| 5. New idea | `routing.follow-up-outcomes` › "New idea"; `idea.intent` (`write-intent`, the route **left for now**, Notes); mapping D7, H-R1 |
| 6. At a close | `routing.follow-up-outcomes` › "The closing rule" and "At the close"; `routing.close-with-a-trace` › "Other open items" and the template's "Other open items" line; the `idea-ledger` Write rules ("Disposition entry, added"); `drafts/complete.md` |
| 7. Change destinations | preamble `follow-ups` › "The line"; the template's `destination` line; `routing.follow-up-outcomes` › "The decisions" |
| 8. Common purpose | preamble `follow-ups` › "Common purpose", in the owner's order, with its limitation; mapping H-X2 and O12 |
| 9. OPERATE and outside GOVERNED | preamble `follow-ups` › "Outside GOVERNED", "In OPERATE" and "Another repository"; `idea.intent` Notes; mapping H-X1 |
| 10. Footer | not drafted, as D9 says: `for-owner.md` Q11; mapping H-A6b-7 and O11 |
| 11. Preserved | no Statement of an `Applies: always` rule, nor the `session-label` Definition, the reminder's Status or their heading lines changed ("Checks" below) |

### Each surface changed, and the item it serves

`drafts/routing.md`:

| Surface | Change | D9 item |
|---|---|---|
| Opening (line 3, and "What is drafted") | R2's provenance; the fact and the five `open-items` paragraphs are named | 1, 3 |
| preamble `follow-ups` | Summary; "The line" (change destinations); new "By reference"; "Later or now"; new "Decided once"; "Workers" (one sentence); "Outside GOVERNED" rewritten; new "In OPERATE", "Another repository" and "Common purpose"; "At the close"; "A standing record"; Kit source. "No approval" has one word added ("Writing it"). "Excluded work" is unchanged | 1, 2, 7, 8, 9 |
| preamble `open-items` | rewritten: "Lines addressed to this target", "What the action does with one", and the new "In an executing change", "Orphaned lines" and "At the close"; Summary and Kit source | 3, 4, 6 |
| `idea.intent` | the stop's text and Ask; new `write-intent` sentence; **left for now** loses its received-entry line; the two escapes' Information; a second Notes paragraph | 3, 5, 6, 9 |
| `routing.primary-idea-first` › Intent | CR4's pointer clause replaced by one sentence: a line is in this target's own ledger and nothing is written into the other idea. The Statement is untouched | 1 |
| `routing.close-with-a-trace` | "Primary first, then close"; "Other open items"; the template's "Other open items" line; Kit source | 2, 6 |
| `routing.follow-up-outcomes` | whole: Intent and every paragraph. "At the close" and "The closing rule" keep their lead phrases | 1 to 6 |
| `idea-ledger`, `change-ledger` | the "Follow-up entry" and "Disposition entry, added" Write rules; the entry's Properties (no `from`); the template, now the same for both ledgers | 1, 2, 6, 7 |
| new section "Facts" › `follow-ups-for` | the fact, in the schema's shape: Status, Definition, Observed by, Use, Kit source | 3, 4 |

`drafts/routing.mapping.md`:

| Surface | Change | D9 item |
|---|---|---|
| Opening paragraph | names the 2026-11-16 updates (O9, H-A4b-3, H-A4b-4) and R2's (CR6, FI2) | list |
| "Draft items" | six rows revised; a row for `follow-ups-for` | 1 to 9 |
| H-R1 to H-R8, H-R13, H-R14 | revised to the redrafted text; H-R8 loses the route's write to the destination and gains the guard on lines addressed to the change | 1 to 6 |
| H-R15 (new) | the fact, added to `framework.md` | 3 |
| new section "Held items from CR-R2" | H-A1d-1 (the helper), H-A6b-7 (the footer), H-X1 (another repository), H-X2 (an active change under a sequence), H-L1 (the cleanup-protocol line, addressed to a new idea) | 3, 4, 8, 9, 10 |
| "The edit to `drafts/complete.md`" | the two rows and the closing paragraph | 6 |
| Departures | D4, D7, D8 and D10 revised; D11 new | 1 to 6 |
| "Confirmed meaning, part by part" | row 4 rewritten; rows 2 and 5 extended, because the clause table also amends outcomes 2 and 5 | clause table |
| Gap settlements 5 and 6 | revised | 1, 6, 7 |
| "Draft agent wording beside owner text" | the outcome names | 1 |
| "Open questions" | O3 and O5 "changed by CR-R2", O7 "answered", O8 "settled"; O10 added for Q10 (CR6); O11 (the footer) and O12 (an active change under a sequence) added | 2, 5, 8, 10 |

`drafts/complete.md`: the same two passages, reworded. `record-completion`'s added paragraph records decisions and no longer names a send. The closing message lists the lines left for their destination. Nothing else changed (items 1, 5 and 6).

`conversion/routing/for-owner.md`:

- "What you are asked" rewritten: eight decisions (Q1 to Q5, Q9 to Q11) and one confirmation (Q6).
- New section "Follow-ups by reference (CR-R2)", with Q11 (the footer, D9 item 10's evidence stated exactly) and notes N9 to N12.
- "Conflicts with the confirmed meaning" rewritten.
- Q3 and Q5 marked "Changed by CR-R2", Q7 "Answered (CR-R2 decision 2)", Q8 "Settled (CR-R2)". The numbers are kept.
- R1's sections "Q7 as drafted" and "Q8 is left for you" described the send mechanism. They are replaced by one short section, "Q7 and Q8 after CR-R2".
- Stale sentences fixed (FI3 and CR7): the S3r2 section's "returns to the planner (task 7.2, design D8)"; "Q10 is new …"; N7; Q10's "Recommended" bullet and the paragraph after it; the last bullet of "Live check outcome (after 3r2)". N5 now counts fifteen held items.

`held-rows.md`: no cell changed. Six locators cite rewritten paragraphs: complete R140 and planning R155b (`routing.follow-up-outcomes` › "At the close"), planning R466 (preamble `follow-ups` › "Outside GOVERNED"), and planning R129e, R598b, R649b, R669 and R988 (› "Excluded work", whose text is unchanged). R2 kept those lead phrases, and each rewritten paragraph still carries its row's duty: the numbered next steps in the closing message for R140 and R155b, and the offer with "lost as project context unless recorded" for R466.

`STATUS.md`: the A6a paragraph under "Next step", one sentence of the A6a section's opening, a row for R2 in the sitting table, and a list "State after CR-R2 and R2".

Not edited: `K/**`, `drafts/execute.md`, `drafts/review.md`, every ledger, the drift register, `drift.md`, `README.md`, `audit.md`, `C/**`.

### Judgments for the audit to test

D9 leaves these to the drafting. Each is stated in the drafts.

1. **"Later" on a line that names a new idea records nothing until the close.** No `outcome` word fits a "create idea" that has not been asked yet. Such a line stays `none` and is not listed at an idea's intermediate approval stops; it is asked at the close ("New idea").
2. **A review line that records "left open" removes nothing.** D9 says the fact returns a line "less any line that a later entry names in `of`", and also that the destination may record a line left open. The fact's "Later entries" paragraph says which later entries take a line out.
3. **An `adopted` entry is itself a line for the adopting target.** D9 says the target "now carries it" and the fact "then skips the line". The fact skips the orphaned line and returns the adopting entry for the adopting target, so an adopted line is not lost if that action leaves it open.
4. **A line addressed to a change, still open at its acceptance stop.** "Decided by the owner" is drafted as two answers: the delivery is not accepted and the line goes to `review.dispose`, or the line is dropped in the owner's words.
5. **The lists are held text at four stops** (H-R1, H-R6, H-R7, H-R14). The stops of `idea.research` and `review.planning` list nothing (mapping D11).
6. **An item offered outside GOVERNED** becomes a line in the destination idea's own ledger that names that idea, decided *for its destination* by the owner's yes.
7. **Common purpose, step 1.** The owner's yes to the recommendation is drafted as the decision on the line addressed to the roadmap idea, so that idea's action finds it whether or not the switch is taken at once.
8. **The fact's "Observed by"** names the entry properties it is derived from, `idea-ledger` › follow-up.outcome and `change-ledger` › follow-up.outcome, and not a helper. A first draft named "a helper that A1d names", and `check-mapping` then reported a new problem for every drafts file, because the field must be a helper id or an entry property. The helper stays held (H-A1d-1), and the fact's "The helper" paragraph says so.

### Checks

Run at the end of R2, before the commit:

- **Byte identity.** `python3 -I C/live-check/apparatus/run-3/extract-rules.py W/drafts/routing.md | cmp - C/live-check/apparatus/run-3/rules.md` exits 0. The seven always-on Statements, the `session-label` Definition, the reminder's Status and their heading lines are byte-identical to the live-tested set.
- **Locators.** A script read every row of `held-rows.md` (433 rows, none with an empty or unknown placement) and every `item › "lead phrase"` reference in it, in the mapping (99) and inside `drafts/routing.md` (22). Every lead phrase named for an item of `drafts/routing.md` exists there. The result is the same as on the text before R2.
- **Workspace checks.** `node bin/check-mapping.mjs <ledger>` and `--strict`, from W, for all seven ledgers: every output is byte-identical to the output on the tree before R2 (`6535041ab`, exported to a scratch directory).
  - Change-initiate, planning, change, execute and complete also match `C/evidence/base/<ledger>.normal.txt` and `.strict.txt`.
  - **Frame and review do not match their base files, before R2 as after it.** Each has one problem more (frame 17, review 1): "not in ledger: `openspec/specs/governed-review/spec.md#Requirement: A running local review is polled until it ends`". That requirement came with the merge of `main` (`ddc0fc68`; main's `77e3815e`). It is not from this sitting, and R2 may not edit a ledger. The orchestrator's comparison against the base files will show it.
- **Ledgers.** `git diff --quiet 2a15af7a -- 'W/conversion/*/ledger.md' W/conversion/drift/register.md` exits 0, and so does the same command against `git merge-base HEAD main`.
- **Scope.** R2 changed six files, all on its list: `W/drafts/routing.md`, `W/drafts/routing.mapping.md`, `W/drafts/complete.md`, `W/STATUS.md`, and `for-owner.md` and `progress.md` under `W/conversion/routing/`.
- **`drafts/complete.md` against the merge base.** Still two passages only. No step, route, record, field or Ref.
- **The send mechanism.** A search of the three drafts for "send", "sent", "received" and `from` finds no rule text that sends a line. What remains is history that says the send was removed (Kit sources, mapping D11, the D5.5 table); "the lines it received", which is D9 item 6's wording for the lines addressed to an idea; Adapter A3's feedback "sent to `review.dispose`"; `routing.focus`'s "never send them in the same batch"; and `idea.intent`'s adopted Purpose, "send it to research".
- **Whitespace.** `git diff --check` is clean.
- **Wording.** Each new passage was redrafted once for plainer wording and compared with its first version. Four were changed: the three kinds of record in "Other open items"; the `adopted` and `dropped` lines of "Recording a decision", with the new lead "Where it is written"; the limitation sentences of "Common purpose"; and the opening of the fact's "What it returns". The rest were kept as first drafted. The held items' quoted text and the rule names were kept exact, because A4b merges them by string.

### Handoff note (R2)

R2 is complete: one commit, `R2 redraft`. R2 ticked no task, wrote no evidence file, launched or messaged no one and handed off to no one.

- **Always-on text: not changed.** The extraction check exits 0.
- **No conflict went to the owner.** No always-on Statement reads against D9. One sentence relies on a reading, recorded on the sheet: in `routing.primary-idea-first`, "when the line reaches it (preamble `open-items`)" now means "when that idea's next action reads it".
- **For the orchestrator.** The frame and review `check-mapping` outputs differ from the base files by one problem that came with the merge of `main`, not from R2 ("Checks").
- **For S2r.** The eight judgments above are where the drafts go beyond D9's words. The replays need these carriers:
  - (a) and (a2): `routing.follow-up-outcomes` › "The decisions" and "Recording a decision"; fact `follow-ups-for`; preamble `open-items`; for a change, "In an executing change" and "The closing rule" with H-R8.
  - (b): "New idea"; `idea.intent`'s `write-intent` sentence and Notes.
  - (c): preamble `follow-ups` › "Common purpose"; `routing.primary-idea-first`; `routing.close-with-a-trace` › "Other open items".
  - (d): "Closed destinations", "Orphaned lines" and "A cleanup answer"; the fact's paragraphs of the same names.
  - (e): preamble `open-items` › "What the action does with one".
- **Owner questions open:** Q1 to Q6 and Q9 to Q11. Q11, the footer, is new and not designed.
- **New for A4b:** H-R15. **New for A1d:** H-A1d-1. **New for A6b:** H-A6b-7. **Unowned:** H-X1, H-X2 and the held line H-L1.

## Sitting S2r: audit after CR-R2 (Claude Opus 5.5, high, work session, 2026-11-16)

### Handoff note (S2r)

S2r is complete: one commit, `S2r audit`. It changed `audit.md` (the new section "Audit after CR-R2") and this note, and nothing else. S2r fixed nothing, ticked no task, wrote no evidence file, launched or messaged no one and handed off to no one.

- **Clean.** These parts have no finding:
  - D9's surfaces;
  - locators (433 rows, 0 failures);
  - byte identity (identical, 19299 bytes);
  - scope (72 paths, all inside the Effect envelope; no ledger or register change).
- **Replays (a) to (e)** were run on real targets: A1c, the poll change, H-L1, `area-based-test-selection` with `test-suite-standards`, three closed packets and `cross-platform-line-endings`. Each passes on paper, except (a2), where the guard holds but resolution fails.
- **Remediation: 7 items**, so R2f runs (task 8.4, `C/sittings/r2f-fixes.md`).
  - Material: AR2-1 (a line followed to a change is lost) and AR2-2 (a line routed to `review.dispose` is never resolved).
  - Minor: AR2-3 to AR2-7.
  - None needs an owner decision. Nothing was added to `for-owner.md`.
- **R2's judgments.**
  - Judgment 1 is stated only in part. "At each approval stop" lists only lines whose destination exists, but no draft says the line stays `none` (AR2-4).
  - Judgment 5 is in the mapping, not in the rule text (AR2-5).
  - The other six judgments hold.
- **For the planner.** After the merge of `main`, `check-mapping` frame and review report one problem more than the base files. The Evidence and Acceptance Plan row "output unchanged against the base counts" therefore no longer holds word for word (audit part 7).

## Sitting R2f: fixes after the audit (Claude Fable 5.2, high, work session, 2026-11-16)

R2f ran because the audit after CR-R2 lists seven items (`audit.md`, "Audit after CR-R2", part 8). It started at `874d2c5f2` and made one commit, `R2f fixes`. It fixed the list and redrafted nothing else.

### Sources read

- `conversion/routing/audit.md`, "Audit after CR-R2", whole: the coverage table, the six replays and the remediation list.
- The change's `design.md`, D9 with its clause table and surface list.
- The commits `R2 redraft` (`16fb2afd5`) and `S2r audit` (`76b3d1e21`).
- `drafts/routing.md`, `drafts/routing.mapping.md` and the follow-up passages of `drafts/complete.md`; `drafts/review.md` › `review.dispose` › `verify-each-finding` and "Review disposition entry", read only, for AR2-2.
- `C/live-check/apparatus/run-3/rules.md` and `extract-rules.py`.

### Each audit item

| Item | Weight | Result | What changed, and where |
|---|---|---|---|
| AR2-1 | material | fixed | `drafts/routing.md`: `routing.follow-up-outcomes` › "Closed destinations"; fact `follow-ups-for` › "Closed destinations" and "Orphaned lines". Mapping: H-R15 and departure D11. |
| AR2-2 | material | fixed | `drafts/routing.md`: preamble `open-items` › "In an executing change"; fact › "Inputs" and "Later entries". Mapping: H-R2, H-R15 and departure D8. |
| AR2-3 | minor | fixed | `drafts/routing.md`: fact › "What it returns" and "Later entries". Mapping: H-R15. |
| AR2-4 | minor | fixed | `drafts/routing.md`: `routing.follow-up-outcomes` › "Recording a decision", the `none` line. |
| AR2-5 | minor | fixed | `drafts/routing.md`: preamble `open-items` › "Orphaned lines"; `routing.follow-up-outcomes` › "Orphaned lines". Mapping: H-R2 and departure D11. |
| AR2-6 | minor | fixed | `drafts/routing.md`: fact › "Identity". Mapping: H-R15. |
| AR2-7 | minor | fixed | `drafts/routing.md`: preamble `follow-ups` › "Common purpose", steps 1 and 2. |

How each fix works:

- **AR2-1.** A line now follows a closed idea's disposition to the idea *or change* that took the content, and a line recorded as followed is returned for the idea or change it followed to. A line that has followed to a change is a line addressed to that change, so that change's guard covers it. Once that change is archived, the line is orphaned, and the orphaned list says "named or followed to".
- **AR2-2.** `review.dispose`'s review disposition entry now resolves a line it disposes:
  - accepted or narrowed resolves the line as applied, because the correction is routed;
  - rejected as overtaken resolves it as overtaken, with the disposition's reason;
  - any other rejection resolves nothing. It is a drop, which needs the owner's yes in their words and a `follow-up` entry `dropped`.

  The action that reads a line routes it once. A line whose review line is open or already disposed is not routed again, and a resolved line is not pasted again. The fact reads the review disposition entries that dispose a review line naming a follow-up. `review.dispose` writes nothing new: its entry already names the review line it disposes, and that line names the follow-up in `of`.
- **AR2-3.** "What it returns" subtracts "any line that a later entry resolves" and points to "Later entries". "Later entries" says the entry names the line "in `of` or in a disposition entry's 'Other open items'".
- **AR2-4.** The `none` line of "Recording a decision" now says that a "later" on a line naming a new idea writes no entry, that the line is not listed at a stop before the close, and that "create idea X for these?" is asked at the closing stop. This is R2's judgment 1, moved from this file into the rule.
- **AR2-5.** Both "Orphaned lines" paragraphs name the four stops that carry the list: `approve-and-pursue-now` (`idea.intent`), `approve-sequence` (`idea.propose-sequence`), `approve-meaning` (`change.propose`) and `owner-acceptance` (`change.complete`). An action without one of them pastes the orphaned lines and lists nothing.
- **AR2-6.** "Identity" says that evidence naming a file inside the folder of the change that wrote the line is read at that folder's archive location once the change is archived, and that evidence naming a commit, an entry or a session does not move. The template's `evidence:` line is unchanged.
- **AR2-7.** Step 1 of "Common purpose" says that an idea with no committed records has no ledger, so no line is written: the roadmap idea is the primary and its action is entered with what was said (`routing.primary-idea-first`; Adapter A4). Step 2 reads the line "or takes what was said when none was written".

### Judgments for Change Review to test

1. **AR2-2, a rejection that is not "overtaken".** The audit's fix reads "Rejected: overtaken, with the disposition's reason. A drop still needs the owner's words". `review.dispose` rejects a line either as overtaken or for another reason (`drafts/review.md` › `verify-each-finding`). R2f drafted only the first as resolving the line. Any other rejection would drop a line without the owner's words, which D9 item 3 does not allow. Such a line is not routed again. It is pasted until the owner drops it, at the latest in the acceptance list of `change.complete` (H-R7).
2. **AR2-2, "verifies the line as it verifies a finding".** `verify-each-finding` says owner feedback is "accepted or narrowed, never rejected". A follow-up line is kept as owner feedback is, but it is input to verify, so `review.dispose` may reject it. The drafted sentence says so, and no card change is held for `review.dispose` (H-R2).
3. **AR2-1, the guard.** R2f added that a line which has followed to a change is a line addressed to that change. `change.complete` therefore does not archive that change while the line is open ("The closing rule"; H-R8).

### Other files

- `drafts/routing.mapping.md`: one sentence in the opening names R2f; H-R2, H-R15 and departures D8 and D11 mirror the fixes. H-R2 and H-R15 adopt the drafted text "exactly as drafted", so their quoted text needed no change.
- `drafts/routing.md`: one sentence in the opening names R2f.
- `drafts/complete.md`: not changed. No item on the list names it.
- `held-rows.md`: not changed. No locator cites a passage R2f changed, and no bold lead was renamed, added or removed.
- `for-owner.md`: a short subsection "Fixes after the audit (R2f)" under "Follow-ups by reference (CR-R2)". No item needed an owner decision, and no conflict with an always-on Statement arose.
- `STATUS.md`: the A6a paragraph under "Next step", the sitting table's S2r and R2f rows, and a list "State after R2f".

Not edited: `K/**`, `drafts/execute.md`, `drafts/review.md`, every ledger, the drift register, `drift.md`, `README.md`, `audit.md`, `C/**`.

### Checks

Run at the end of R2f, before the commit:

- **Byte identity.** `python3 -I C/live-check/apparatus/run-3/extract-rules.py W/drafts/routing.md | cmp - C/live-check/apparatus/run-3/rules.md` exits 0. The seven always-on Statements, the `session-label` Definition, the reminder's Status and their heading lines are byte-identical to the live-tested set.
- **Locators.** A script (`~/.cache/osgk-work/r2f/locators.py`, outside the repository) read every `› "lead phrase"` reference in `held-rows.md`, the mapping, `drafts/routing.md` and `for-owner.md`: 446 checked, and every one names a bold lead that exists in `drafts/routing.md`. `held-rows.md` is unchanged, so its 433 rows and placements are as the audit found them.
- **Workspace checks.** `node bin/check-mapping.mjs <ledger>` and `--strict`, from W, for all seven ledgers: every output is byte-identical to the output on the tree before R2f (`874d2c5f2`, exported to a scratch directory). Frame and review still show the one problem more than their base files that came with the merge of `main` (R2, "Checks").
- **Ledgers.** `git diff --quiet 2a15af7a -- 'W/conversion/*/ledger.md' W/conversion/drift/register.md` exits 0, and so does the same command against `git merge-base HEAD main`.
- **Scope.** R2f changed five files, all on its list: `W/drafts/routing.md`, `W/drafts/routing.mapping.md`, `W/STATUS.md`, and `for-owner.md` and `progress.md` under `W/conversion/routing/`.
- **Whitespace.** `git diff --check` is clean.
- **Wording.** Each new passage was redrafted once for plainer wording and compared with its first version. Three were changed: the resolution sentences of "In an executing change"; the new-idea sentence, which moved into the `none` line of "Recording a decision"; and the no-ledger sentence of "Common purpose", step 1. The rest were kept as first drafted.

### Handoff note (R2f)

R2f is complete: one commit, `R2f fixes`. R2f ticked no task, wrote no evidence file, launched or messaged no one and handed off to no one.

- **Always-on text: not changed.** The extraction check exits 0.
- **All seven items are fixed.** None went to the owner, and no conflict with an always-on Statement arose.
- **For Change Review round 3.** The replays on R2f's text are its work (audit part 8). Replay (a2), step 5, and the two variants of replay (c) are the ones the fixes change. The three judgments above are where R2f chose between readings of the audit's fix.
- **For the planner, unchanged.** Frame and review `check-mapping` outputs differ from the base files by the one problem that came with the merge of `main` (audit part 7).
- **Owner questions open:** Q1 to Q6 and Q9 to Q11, as before.
