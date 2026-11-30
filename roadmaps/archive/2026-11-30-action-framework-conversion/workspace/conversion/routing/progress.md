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

## Sitting R3: redraft as a project follow-up list (Claude Fable 5.2, high, work session, 2026-11-16)

R3 ran because the owner approved, after Change Review round 3, one revision of the follow-up design in this change (design D10: the project follow-up list). It started at `7a8e4bd71` and made one commit, `R3 redraft`. It replaced the follow-up text of R2 and R2f and rewrote the rule text the owner could not follow.

### Sources read

- `C/design.md` D10 with its clause table and surface list, D9 (items 7 to 11 as D10 item 11 amends them), D5 and the S3a and PL paragraphs of D6; `C/confirmed-meaning.md`; `C/evidence/2026-11-16-cr3-owner-comments-packet.md` (Parts A, B and C); `C/evidence/2026-11-16-cr3-owner-review-fable-high.md`; `C/findings.md` from "Owner comments after round 3" to the end, and its items C3-1 to C3-4; `C/sittings/s3a-audit.md` (what the audit will read).
- `drafts/routing.md`, `drafts/routing.mapping.md` and `conversion/routing/for-owner.md` (whole); `drafts/complete.md` (`change.complete`, its routes and Notes); `held-rows.md` (every Draft locator cell); `progress.md`; `STATUS.md` (the A6a parts).
- `drafts/execute.md` (`change.execute` whole, `execute.worker`'s return route); `drafts/review.md` (`review.dispose` and the two ledger items).
- `K/schema/action-schema.md` §5, §6b, §8, §8a and §9; `K/framework.md`: `open-items`, `idea.intent`, `idea.propose-sequence`, `change.propose`, `idea.research` and `research.execute` (their steps and routes), the `idea` and `idea-ledger` items, the Facts catalogue, and the helpers `record-header`, `sequence-status` and `target-creation-check` (the shape of a helper); `K/templates/idea-ledger/disposition.md`; `K/bin/lib/framework.mjs` (how the checker reads headings and a fact's "Observed by"). K was read only.
- `C/live-check/apparatus/run-3/rules.md` and `extract-rules.py`.

### Each D10 item, and where the drafts carry it

| D10 item | Where it is drafted |
|---|---|
| 1. One follow-up, one file | information `follow-ups` (Location, Write rules, the entry and the template block); preamble `follow-ups` › "What a follow-up is", "Write it at the time" and "In every action"; fact `follow-ups.open`; mapping H-R13, H-R15, H-R16. Removed: the `follow-up` entries of both ledgers and their template, the `outcome` values, the fact `follow-ups-for`, the following of closed destinations |
| 2. The helper `osgk follow-up` | command `follow-up`: "What it is", the five verbs, "What `add` fills in" and "Committing"; preamble `follow-ups` › "In every action" (an action that ends without a route's commit); mapping H-A1d-1 (the three things held for A1d) |
| 3. When the agent asks | preamble `follow-ups` › "The owner raised it", "You raised it", "Asking", "A new idea", "Start now", "No owner present", "Workers" and "Before a close"; `routing.follow-up-outcomes` › "At a stop", "The closing rule" and "At the close"; mapping departure D10 |
| 4. At the destination | preamble `open-items` › "Follow-ups for this target" and "What to do with one"; `routing.follow-up-outcomes` › "Follow-ups for a closing change", "An idea that becomes a change" and "Closing an idea"; `routing.close-with-a-trace` › "Primary first, then close" and "Other open items", with the template's line; preamble `follow-ups` › "Feedback about another target" and the three reconciling sentences (mapping, "Reconciling sentences"); mapping H-R1, H-R2, H-R5 to H-R8 |
| 5. During execution | preamble `follow-ups` › "During execution" and "Workers"; preamble `open-items` › "During execution"; mapping H-R17 (`drafts/execute.md`, with the blocked route's amended condition and the Notes sentence on re-entry) and H-R18 (`drafts/review.md`) |
| 6. Cleanup moments only | `routing.follow-up-outcomes` › "Orphaned follow-ups", "Cleanup" and "A cleanup answer"; preamble `follow-ups` › "Cleanup"; command `follow-up` › `list --orphaned`; mapping H-R1, H-R6, H-R7 (the stops) and H-L1 (the wider protocol) |
| 7. New-idea follow-ups | `routing.follow-up-outcomes` › "New-idea follow-ups"; preamble `follow-ups` › "A new idea"; `idea.intent` (`read-context`, the stop, `write-intent`, Notes); mapping H-R1, H-R6, H-R14, departure D7 (withdrawn) |
| 8. Another repository | preamble `follow-ups` › "Another repository"; Adapter A2 and A7; mapping H-X1 (withdrawn) and H-A6b-8 |
| 9. Wording | "follow-up" throughout, "line" only for a line of a review entry and in the always-on Statements; the five sentences deleted (below); `routing.working-mode` › Intent names four modes; `routing.entry-action` › Intent carries the clarification of "latest" |
| 10. Always-on text held for A4b | no always-on Statement changed ("Checks"); mapping H-A4b-5 with proposed text and H-A4b-6; for-owner, "The gap in the rules a session always carries" |
| 11. D9 items kept, with changes | item 7: `for` may be a change (information `follow-ups`); item 8: preamble `follow-ups` › "Common purpose", in the same order; item 9: "Outside GOVERNED" and "In OPERATE"; item 10: unchanged (for-owner Q11, H-A6b-7); item 11: the byte-identity check. Carried items C3-1 to C3-4: mapping, "Carried items from Change Review round 3" |

The five sentences the owner named, at `50b00870`:

| Sentence | What R3 did |
|---|---|
| `routing.md:28`, "Later is the default, and it is the owner's decision on the line …" | deleted with its paragraph. "The owner raised it", "You raised it", "Asking" and "Start now" say when the owner is asked |
| `:42`, "This paragraph is pasted with every action and is not in the instruction file, so it applies inside actions." | deleted. The fact is in the topic's Kit source and, in plain words, in for-owner "Limits you should know" |
| `:50`, "It is stated once here and not repeated in each action's Records, as the blocker entry of the default blocked route is not." | deleted. "In every action" tells the agent what holds: any action may add or change a follow-up, and the route commits it. The comparison with the blocker entry is in the Kit source and H-R13 |
| `:50`, "The same holds for the entry that records a decision given before the close, and for the entry that records the owner's answer on an orphaned line …" | deleted. Those entries no longer exist |
| `:124`, "… work it does not cover is routed before it is acted on." | rewritten in `routing.owner-messages` › Intent: the agent first finds the target the work belongs to and asks before switching to it |

### Each surface changed, and the item it serves

`drafts/routing.md`:

| Surface | Change | D10 item |
|---|---|---|
| Opening (line 3, and "What is drafted") | R3's provenance; the new information item, fact and helper are named | 1, 2 |
| preamble `follow-ups` | whole: Summary, every paragraph and the Kit source. "Excluded work" changes one word ("noted"). "In OPERATE" changes its last sentence to an instruction. The lead phrases "Outside GOVERNED" and "Excluded work" are kept for the held rows | 1 to 8, 11 |
| preamble `open-items` | whole: four paragraphs in place of five; Summary and Kit source | 4, 5 |
| `idea.intent` | a `read-context` sentence; the stop's text and Ask; the `write-intent` sentence; the two escapes' Information; the second Notes paragraph | 4, 6, 7 |
| `routing.owner-messages` › Intent | the Encourage clause, in plain words | 9 |
| `routing.working-mode` › Intent | names OPERATE and READ-ONLY as well | 9 |
| `routing.entry-action` › Intent | says what "latest" means, and what it does not | 9 |
| `routing.primary-idea-first` › Intent | "noted as a follow-up for its own idea"; the sentence that described a line in this target's ledger is deleted | 1, 9 |
| `routing.close-with-a-trace` | "Primary first, then close"; "Other open items", now a list of three; the template's "Other open items" line; Kit source | 4 |
| `routing.follow-up-outcomes` | whole: the title ("Settling follow-ups"), the Intent, every paragraph and the Kit source. The id and the lead "At the close" are kept for the steps and held rows that cite them | 3, 4, 6, 7 |
| Information | new item `follow-ups` with its template block; the `idea-ledger` addition keeps only "Disposition entry, added."; the `change-ledger` addition and the ledgers' follow-up template are removed | 1 |
| Facts | `follow-ups-for` removed; the thin fact `follow-ups.open` added | 1, 4 |
| Commands | new helper `follow-up`, before `session-label`, which is untouched | 2 |
| Adapter | A2 (an idea for another repository), A3 (feedback about another target), A4 and A5 ("a follow-up for"), A7 (starting a session for a follow-up, and in another repository) | 4, 8, 9 |

`drafts/routing.mapping.md`:

| Surface | Change | D10 item |
|---|---|---|
| Opening paragraph | one sentence names R3's updates | list |
| "Draft items" | rows revised; rows added for the information item, the fact and the helper | 1, 2 |
| H-R1 to H-R3, H-R5 to H-R10, H-R12 to H-R15 | revised to the redrafted text | 1 to 7 |
| H-R4 | withdrawn (D10): no ledger holds a follow-up | 1 |
| H-R16 (new) | information `follow-ups` and its template | 1 |
| H-R17 (new) | `drafts/execute.md`: the check at each task boundary, with exact text and locators | 5 |
| H-R18 (new) | `drafts/review.md`: follow-ups as an input of `review.dispose` (C3-1) | 5, 11 |
| H-A6b-1 | reworded: a session for a follow-up the owner wants started now | 3 |
| H-A4b-5, H-A4b-6 (new) | the always-on passages that read against D10, with proposed text; the place for PL's findings on the always-on wording | 10 |
| H-A6b-8 (new) | a session in another repository | 8 |
| H-A1d-1 | revised: the helper's implementation and the three things held for A1d | 2 |
| H-X1 | withdrawn (D10) | 8 |
| H-X2, H-L1 | reworded; H-L1 is now in the shape of a follow-up file | 6, 9 |
| new sections | "Carried items from Change Review round 3"; "Reconciling sentences" | 4, 11 |
| "The edit to `drafts/complete.md`" | the two rows and the closing paragraph | 3, 4 |
| Departures | D4 and D10 revised; D7 and D8 withdrawn; D11 replaced; D12 and D13 new, which state D10's two departures | 1 to 3 |
| "Confirmed meaning, part by part" | rows 2, 4 and 5 | clause table |
| Gap settlements 5 and 6 | revised | 1, 3 |
| "Draft agent wording beside owner text" | the owner's words of 2026-11-16 | 3 |
| "Open questions" | O3 and O5 restated; O7 and O8 replaced by D10; O13 new (R3's drafting choices) | 3, 6, 7 |

`drafts/complete.md`: the same two passages, reworded. `record-completion`'s added paragraph says the entry records no follow-up, that the owner's answers are applied to the follow-up files, and what happens to a follow-up that appears after `ready-to-archive`. The closing message lists every follow-up the change raised, each with the target it is for. Nothing else changed (items 1, 3 and 4).

`conversion/routing/for-owner.md`:

- The opening paragraph names R3 and the marker "Replaced by D10".
- "What you are asked" rewritten.
- New section "Project follow-up list (round 3)": what the drafts now say, the two departures, the gap in the always-on rules, the limits, and six drafting choices.
- New subsection "Your question on the session label".
- "Follow-ups by reference (CR-R2)": its two lists replaced by a short "Replaced by D10" passage that names the four parts of CR-R2 that stand. Q11 is unchanged. The sentence "Common purpose applies inside actions" is said plainly under "Limits you should know".
- Notes N10 and N11 rewritten, N12 extended. "Fixes after the audit (R2f)" marked "Replaced by D10".
- "Conflicts with the confirmed meaning" rewritten.
- Q3 and Q5 restated for D10. Q7 and Q8 marked "Replaced by D10". The numbers are kept.
- "Q7 and Q8 after CR-R2" marked "Replaced by D10".
- Smaller updates: N5 (eighteen held items), N8 (wording), the S2 replay sentence, and the two "Superseded by CR-R2" lines under "Remediation result (R1)".

`held-rows.md`: no cell changed. Eight locators cite rewritten passages: complete R140 and planning R155b (`routing.follow-up-outcomes` › "At the close"), planning R466 (preamble `follow-ups` › "Outside GOVERNED"), and planning R129e, R598b, R649b, R669 and R988 (› "Excluded work"). R3 kept those three lead phrases and the rule's id. Each rewritten paragraph still carries its row's duty: the next steps in the closing message for R140 and R155b; the offer with "lost as project context unless it is recorded" for R466; and excluded work noted as a follow-up for the other five.

`STATUS.md`: the A6a paragraph under "Next step", one sentence of the A6a section's opening, a row for R3 in the sitting table, and a list "State after R3".

Not edited: `K/**`, `drafts/execute.md`, `drafts/review.md`, every ledger, the drift register, `drift.md`, `README.md`, `audit.md`, `C/**`.

### Judgments for the audit to test

D10 leaves these to the drafting. Each is stated in the drafts, and the first six are also put to the owner (for-owner, "Drafting choices that go beyond your words"; mapping O13).

1. **An idea that closes because it became a change** settles the open follow-ups the change does not cover at that stop (`routing.follow-up-outcomes` › "An idea that becomes a change" and "Closing an idea"). D10 item 4 says "the rest stay with the idea, which stays open for the other items of a sequence". Left for a closed idea, they would be orphaned at once.
2. **An orphaned follow-up the owner leaves unanswered** stays `open` and is listed at the next cleanup ("A cleanup answer"). Neither the closing rule nor the guard covers it, so it does not hold a close.
3. **A new idea the owner's own message asks for** is not asked about again (preamble `follow-ups` › "A new idea").
4. **`list --for` returns `open` follow-ups only.** D10 does not say which statuses each filter returns, except for `--orphaned`. `--origin` returns every status, for the closing message.
5. **The first task boundary** is the one before the first unit is handed out (H-R17).
6. **`review.dispose` may reject a follow-up.** It then stays `open` until the owner drops it (H-R18). A follow-up that concerns only the delivery leaves by the resume route, because nothing is corrected then.
7. **The rule keeps its id, `routing.follow-up-outcomes`,** and takes the title "Settling follow-ups". D10 names the rule by that id, and `drafts/complete.md` and two held rows cite it.
8. **The preamble carries the ask for every stop.** "Asking" tells every action to ask at its next stop. The four stops with held text (H-R1, H-R6, H-R7, H-R14) add the ask to their own Ask. So no action's stop is left out, which was a limit of R2's text.
9. **The clarification of "latest"** is in `routing.entry-action` › Intent, inside the Encourage and Prevent clauses, and not in Adapter A2. D10 allows either.
10. **The agent gives the slug of the id,** and the helper adds the date and the suffix on a clash.
11. **A worker's follow-ups are `drafts` of the record `follow-ups` on its return route** (H-R9), and the delegate step's Expects names them, so that schema invariants 6 and 7 can hold. H-R13 asks C1 to resolve them as it resolves a blocker entry.
12. **The template block is inside a list item** in `drafts/routing.md`. The checker's parser reads a line that starts with `## ` and one word as a new item, even inside a code block, and "## Evidence" is such a line. Indented, it is not read as an item.

### Checks

Run at the end of R3, before the commit:

- **Byte identity.** `python3 -I C/live-check/apparatus/run-3/extract-rules.py W/drafts/routing.md | cmp - C/live-check/apparatus/run-3/rules.md` exits 0. The seven always-on Statements, the `session-label` Definition, the reminder's Status and their heading lines are byte-identical to the live-tested set.
- **Locators.** A script (`~/.cache/osgk-work/r3/locators.py`, outside the repository) read every `item › "lead phrase"` and `(item, "lead phrase")` reference in `drafts/routing.md`, the mapping, `drafts/complete.md`, `for-owner.md`, `held-rows.md`, this section and `STATUS.md`. It checks each lead phrase inside the item that is named, not only anywhere in the file. Every one resolves. `held-rows.md` is unchanged, so its 433 rows and placements are as the audits found them.
- **Workspace checks.** `node bin/check-mapping.mjs <ledger>` and `--strict`, from W, for all seven ledgers: every output is byte-identical to the output on the tree before R3 (`7a8e4bd71`). Frame and review still show the one problem more than their base files that came with the merge of `main` (R2, "Checks").
- **The parser.** `K/bin/lib/framework.mjs` reads `drafts/routing.md` with the same items as before, less the fact `follow-ups-for` and the `change-ledger` addition, plus the information item `follow-ups`, the fact `follow-ups.open`, the command `follow-up` and the step `read-context` of `idea.intent`. No new stray item appears.
- **Ledgers.** `git diff --quiet 2a15af7a -- 'W/conversion/*/ledger.md' W/conversion/drift/register.md` exits 0, and so does the same command against `git merge-base HEAD main`.
- **Scope.** R3 changed six files, all on its list: `W/drafts/routing.md`, `W/drafts/routing.mapping.md`, `W/drafts/complete.md`, `W/STATUS.md`, and `for-owner.md` and `progress.md` under `W/conversion/routing/`.
- **`drafts/complete.md` against the merge base.** Still two passages only. No step, route, record, field or Ref.
- **Traces of D9 items 1 to 6.** A search of `drafts/routing.md` and `drafts/complete.md` for `follow-ups-for`, "undecided", "for its destination", "create idea", "orphaned line", "by reference", the `outcome` values and "line" used for a follow-up finds them only in Kit sources that say what was replaced, in the question the agent is told not to ask ("create idea X?"), and in the always-on Statement of `routing.primary-idea-first`, which R3 may not change (H-A4b-5).
- **Whitespace.** `git diff --check` is clean.
- **Wording.** Each new rule passage was read again for plain wording after it was drafted. Changed then: "You raised it" was split, and "Asking" is the second half; "Another repository" became four numbered steps; the definition of an orphaned follow-up moved out of "Cleanup" into "Orphaned follow-ups"; `add` was split, and "What `add` fills in" is the second half; `point` says why it takes the owner's words; the Intents of `routing.owner-messages` and `routing.entry-action` were reworded a second time. The full plain-language check is PL's. The held items' quoted text and the rule names were kept exact, because A4b merges them by string.

### Handoff note (R3)

R3 is complete: one commit, `R3 redraft`. R3 ticked no task, wrote no evidence file, launched or messaged no one and handed off to no one.

- **Always-on text: not changed.** The extraction check exits 0.
- **No conflict went to the owner as a blocker.** Where an always-on Statement reads against D10, R3 changed text outside it and listed the passage in H-A4b-5, with proposed text. For-owner states the gap.
- **For S3a.** The twelve judgments above are where the drafts go beyond D10's words. The replays need these carriers:
  - (a): preamble `follow-ups` › "You raised it" and "Asking"; `routing.follow-up-outcomes` › "At a stop"; helper `follow-up` (`add`, `point`, `done`); preamble `open-items`.
  - (b): preamble `follow-ups` › "The owner raised it" and "A new idea"; `routing.follow-up-outcomes` › "New-idea follow-ups" and "An idea that becomes a change"; H-R1 and H-R6.
  - (c): `routing.primary-idea-first`; `routing.close-with-a-trace` › "Primary first, then close" and "Other open items"; `routing.follow-up-outcomes` › "Closing an idea".
  - (d): `routing.follow-up-outcomes` › "Orphaned follow-ups", "Cleanup" and "A cleanup answer"; helper `follow-up` (`list --orphaned`, `drop`).
  - (e): preamble `follow-ups` › "During execution"; preamble `open-items` › "During execution"; H-R17 and H-R18; `routing.follow-up-outcomes` › "Follow-ups for a closing change".
  - (f): preamble `follow-ups` › "Another repository"; H-A6b-8.
  - (g): preamble `follow-ups` › "Workers" and "No owner present"; `routing.follow-up-outcomes` › "At a stop"; helper `follow-up` (`add`, `drop`); H-R9.
- **For PL.** The three reconciling sentences are listed in the mapping, "Reconciling sentences". H-A4b-6 is empty and waits for PL's findings on the always-on set.
- **For the planner, unchanged.** Frame and review `check-mapping` outputs differ from the base files by the one problem that came with the merge of `main`.
- **Owner questions open:** Q1 to Q6 and Q9 to Q11. Q3 and Q5 are restated for D10. Q7 and Q8 are replaced by D10. Six drafting choices are put to the owner for correction only.
- **New for A4b:** H-R16 to H-R18, H-A4b-5 and H-A4b-6. **Revised for A1d:** H-A1d-1. **New for A6b:** H-A6b-8. **Withdrawn (D10):** H-R4 and H-X1.

## Sitting S3a: audit after round 3 (Claude Opus 5.5, high, work session, 2026-11-16)

### Handoff note (S3a)

S3a is complete: one commit, `S3a audit`. It changed three files: `audit.md` (the new section "Audit after round 3"), `for-owner.md` (the new section "Audit after round 3 (S3a)" with Q12, placed before "Owner answers") and this note. S3a fixed nothing, ticked no task, wrote no evidence file, launched or messaged no one and handed off to no one.

- **Clean.** These parts have no finding:
  - D10 coverage: items 1 to 11, the clause table and every surface, with D9 traces only in history and in the held always-on wording;
  - closing rule and guard;
  - byte identity (identical, 19299 bytes);
  - confirmed meaning (seven parts present, or departed with approval);
  - scope (84 paths, all inside the Effect envelope; no ledger or register change).
- **Locators:** 433 rows, 0 failures, once the script merges the two items with id `follow-ups`; 526 lead references and 18 single-quoted ones resolve. One parser finding (AR3-4).
- **Replays (a) to (g)** were run on real subjects: A1c and `action-framework`; the owner's O-b cleanup protocol (H-L1); `area-based-test-selection` with `test-suite-standards`; the withdrawn Windows handoffs packet; this change with the poll change; `kit-work-return-across-worktrees`; `2026-11-15-test-rules`. All pass on paper. (b) step 5 meets AR3-1, and (e) step 5 meets AR3-3.
- **Remediation: 4 items,** so R3f runs after PL (task 9.5, `C/sittings/r3f-fixes.md`).
  - Material: AR3-1 (a follow-up that the change's own proposal pointed at it counts as new at the first task boundary, so the executor takes a false blocked route). It needs the owner's answer to Q12 before R3f changes it.
  - Minor: AR3-2 (where `point` keeps the owner's words; the closing message's next steps), AR3-3 (the route a "not accepted" follow-up takes), AR3-4 (the "## Trace" template line parses as a stray rule; older than R3).
- **R3's judgments.** All twelve are stated in the drafts. Judgment 5 (the first task boundary comes before the first unit) makes AR3-1 bite at once, but AR3-1 comes from D10 item 5's definition of "new", not from the judgment. The other eleven hold.
- **For the planner.**
  - Q12 is new in `for-owner.md`. "What you are asked" there still lists Q1 to Q11 only, and S3a did not edit it.
  - Frame and review `check-mapping` outputs still differ from the base files by the one problem that came with the merge of `main`.
- **For PL.** No plain-language finding is reported here. The three reconciling sentences and H-A4b-6 are as R3 left them.

## Sitting PL: plain-language check (Claude Fable 5.2, high, fresh work session, 2026-11-16)

### Handoff note (PL)

PL is complete: one commit, `PL plain-language check`. It changed three files: the new `plain-language.md`, `for-owner.md` (the new section "Plain-language check (PL)" with Q13 to Q15, placed before "Owner answers") and this note. PL fixed nothing, ticked no task, wrote no evidence file, launched or messaged no one and handed off to no one.

- **Covered.** Every Statement, Intent, Definition, Status, step, adapter item and preamble paragraph of `drafts/routing.md`; the two passages of `drafts/complete.md` that `R3 redraft` changed; the exact text of H-R1 to H-R18 and the proposed text of H-A4b-5; and, for plain language only, the sections of `for-owner.md` that R3 wrote or rewrote. `plain-language.md` ends with the passages that were checked and have no finding.
- **The list: 88 passages,** each with a locator, its exact words, a kind and a disposition. Sixteen carry a leaked note.
  - A (42): `drafts/routing.md`, text that may change now.
  - B (2): `drafts/complete.md`.
  - C (8): held items' text in the mapping.
  - D (26): the rules a session always carries, held for A4b. R3f copies 25 of them into H-A4b-6 with their proposed text. D21 is already in H-A4b-5 (a).
  - E (10): `for-owner.md`.
- **The five sentences the owner named** are gone from the rule text. One came back in a shorter form (A13), and its schema sentence in H-R13 can still be read the wrong way round (C3).
- **The three reconciling sentences** are intended. Two read plainly. The first needs a rewrite (A4), and the mapping's table quotes it.
- **The owner commented during the sitting:** "Why is there an adaptor. This will be implemented in a clean break." PL answered from the records and recorded the comment as Q15. The roadmaps' 2026-10-28 text has the actions run under today's routing, with an adapter. The owner's 2026-11-15 decisions and the runtime roadmap ("cutover is a straight replacement") overtook it.
- **For R3f.**
  - Apply each disposition in A, B, C and E. Six replacements are long and stand under "Longer replacement texts".
  - A17 has no replacement: it waits for the owner's answer to Q13.
  - A37 rewrites the adapter's opening sentence only. The list and its name wait for Q15.
  - Three rows change a quote elsewhere: A4 (the mapping's "Reconciling sentences"), A35 (H-R3 names the passage by its lead) and C3 (the Kit source of preamble `follow-ups`).
  - A22, A24 and A39 touch the same lines of `routing.close-with-a-trace` and Adapter A4, so apply them together.
  - B1 makes one implied check explicit ("Look again now"). The note under Text B1 says what to do if round 4 reads that as a change of meaning.
  - No replacement touches a Statement of an `Applies: always` rule, the `session-label` Definition, the reminder's Status or their heading lines.
- **For the planner.**
  - Q13 to Q15 are new in `for-owner.md`. "What you are asked" there still lists Q1 to Q11 only (E1).
  - H-A4b-6 would hold 25 wording items for A4b, which adds to note N12 on A4b's boundary.
- **Checks.** A script outside the repository (`~/.cache/osgk-work/pl/verify.py` and `lines.py`) found every quoted passage in its source file, word for word, and on the line the locator names. `git diff --check` is clean.

## Sitting R3f: fixes after the audit and the plain-language check (Claude Fable 5.2, high, work session, 2026-11-16)

R3f ran because the audit after round 3 lists four items (`audit.md`, "Audit after round 3", part 8) and the plain-language check lists 88 passages (`plain-language.md`). It started at `2a5ac1746` and made one commit, `R3f fixes`. It fixed the two lists and redrafted nothing else.

### Sources read

- `conversion/routing/audit.md`, "Audit after round 3", whole: the coverage table, the seven replays and the remediation list.
- `conversion/routing/plain-language.md`, whole: parts A to E, the longer replacement texts and the passages with no finding.
- The change's `design.md`, D10 with its clause table and surface list; `sittings/r3f-fixes.md`.
- The commits `R3 redraft` (`399b29729`), `S3a audit` (`be9edc319`) and `PL plain-language check` (`ceeb641d8`).
- `drafts/routing.md`, `drafts/routing.mapping.md` and `for-owner.md`, whole; the two follow-up passages and the routes of `drafts/complete.md`; `held-rows.md` for the locators into text R3f changed.
- `C/live-check/apparatus/run-3/rules.md` and `extract-rules.py`.
- Read only, for the wording of two fixes: `drafts/review.md` and `K/framework.md` (the Write rules of `idea-ledger`), and K's parser `K/bin/lib/framework.mjs`, which was run and not edited.

### Each audit item

| Item | Weight | Result | What changed, and where |
|---|---|---|---|
| AR3-1 | material | not fixed: it waits for the owner (for-owner Q12) | No draft text. Mapping: one line at the end of H-R17 and open question O14 record that it is open. `for-owner.md`: Q12 says the drafts are unchanged, and gives the two sentences that option 2 would change. |
| AR3-2 | minor | fixed | `drafts/routing.md`: command `follow-up` › "`point`" and "`list`"; `routing.follow-up-outcomes` › "At the close". |
| AR3-3 | minor | fixed | Mapping: H-R7, the text of `owner-acceptance` and a new line for the route **not accepted**. |
| AR3-4 | minor | fixed | `drafts/routing.md`: the template block of `routing.close-with-a-trace` is inside a list item, indented. Mapping: H-R5 says that the indent is the draft's only. |

How each fix works:

- **AR3-1.** The owner has not answered Q12. Option 2 changes which follow-ups count as new, which design D10 item 5 defines, so R3f could not draft it. The drafts therefore still do what the audit describes: a follow-up that the change's own `change.propose` pointed at it counts as new at the first task boundary. The cost is one blocked route and one extra `review.dispose` run. Nothing is lost.
- **AR3-2.** `point` now writes the owner's words in `authority` when the follow-up was `unconfirmed`. That covers a confirm for the same destination and a confirm that names another one. `list` returns `authority` with the other fields. "At the close" tells the agent to find what the owner said there. The Write rules already say that `authority` holds the owner's words "when the owner raised or confirmed it", and the template says the same, so neither changed.
- **AR3-3.** H-R7 says that a "not accepted" on a follow-up is a no to the acceptance ask. The action leaves by the **not accepted** route, which `owner-acceptance` → no already decides, and the open line that route writes names the follow-up's id. A second held line gives the exact addition to the route's Information. `review.dispose` then reads the open line and the follow-up itself (H-R18, `read-open-items`).
- **AR3-4.** The block is indented under "- The trace table, as the disposition template carries it:", as R3 did for the follow-up template. K's parser now lists no rule `Trace`, and `routing.close-with-a-trace` keeps its Kit source ("Checks" below).

Text before and after, for each audit fix:

- **AR3-2** · `drafts/routing.md`, `routing.follow-up-outcomes` › "At the close", the next steps.

  Before:

  > Put first, as next steps, those the owner said to take up once this closes, each with the action that would take it.

  After:

  > Put first, as next steps, those the owner said to take up once this closes, each with the action that would take it. Find what the owner said in each follow-up's `authority`, which `list` returns.

- **AR3-2** · `drafts/routing.md`, command `follow-up` › "`list`", first sentence.

  Before:

  > `osgk follow-up list` returns follow-ups, each with its id, its summary, where it came from, the target it is for, its status and its analysis note.

  After:

  > `osgk follow-up list` returns follow-ups, each with its id, its summary, where it came from, the target it is for, its status, the owner's words in `authority` and its analysis note.

- **AR3-2** · `drafts/routing.md`, command `follow-up` › "`point`".

  Before:

  > It sets `for` to the destination and makes the follow-up `open`. Run with the destination the follow-up already names,

  After:

  > It sets `for` to the destination and makes the follow-up `open`. When the follow-up was `unconfirmed`, it also writes the owner's words in `authority`. Run with the destination the follow-up already names,

- **AR3-4** · `drafts/routing.mapping.md`, H-R5, after the sentence that adds the two sections.

  Before:

  > Add the sections "## Trace" and "## Other open items" exactly as drafted under `routing.close-with-a-trace`. R3 redrafted

  After:

  > Add the sections "## Trace" and "## Other open items" exactly as drafted under `routing.close-with-a-trace`. The draft indents that block inside a list item, only so that the checker's parser does not read "## Trace" as an item; the template's own lines start at the margin. R3 redrafted

- **AR3-3** · `drafts/routing.mapping.md`, H-R7, step `owner-acceptance`, text, the second list.

  Before:

  > or answers 'not accepted', which sends it to `review.dispose` ('Follow-ups for a closing change'). Third,

  After:

  > or answers 'not accepted', which sends it to `review.dispose` ('Follow-ups for a closing change'). A 'not accepted' on a follow-up is a no to this ask: the action leaves by the not accepted route, and the open line that route writes names the follow-up's id. Third,

- **AR3-3** · `drafts/routing.mapping.md`, H-R7, a new line for the route (added after the Ref line).

  Before:

  > - Ref: add rule `routing.follow-up-outcomes`; helpers `follow-up`.
  > - Text, "**Last item of a sequence:**"

  After:

  > - Ref: add rule `routing.follow-up-outcomes`; helpers `follow-up`.
  > - Route **not accepted**, Information: after "an open line with what the owner did not accept and why" add ", naming the id of each follow-up the owner answered 'not accepted'". Added by R3f for audit AR3-3: the route is decided by `owner-acceptance` → no, and a "not accepted" on a follow-up is that no.
  > - Text, "**Last item of a sequence:**"

- **AR3-1** · `drafts/routing.mapping.md`, H-R17, a new last line (the item is not fixed: it records the open question).

  Before:

  > - The blocked route's commit is the checkpoint design D10 names: it carries the evidence entries and the ticks of the units finished before it.

  After:

  > - The blocked route's commit is the checkpoint design D10 names: it carries the evidence entries and the ticks of the units finished before it.
  > - Open (audit AR3-1; for-owner Q12; open question O14). A follow-up that this change's own `change.propose` pointed at it (H-R6, `write-meaning`) is `open` for the change, and no review disposition entry names it. So it counts as new at the first task boundary, and the executor takes the blocked route for scope the owner approved in the plan. The text above follows design D10 item 5 word for word. R3f did not change it, because which follow-ups count as new is the owner's decision.

- **AR3-1** · `for-owner.md`, Q12, a new last paragraph (the item is not fixed).

  Before:

  > **Recommendation:** 2. It keeps the executor's stop for follow-ups that really appear during execution, which is the case your comment on execution was about.

  After:

  > **Recommendation:** 2. It keeps the executor's stop for follow-ups that really appear during execution, which is the case your comment on execution was about.
  >
  > **Not changed by R3f (2026-11-16).** You have not answered yet, and option 2 changes what your round 3 decision says. So the fix pass left the drafts as they are, which is option 1 in effect. If you choose option 2, two sentences change:
  >
  > - the check in `change.execute` (mapping, held item H-R17): "An open follow-up is new unless a review disposition entry in the change ledger already names its id" gains ", or its `note` says that this change's own `change.propose` pointed it at the change";
  > - the helper's `point` (command `follow-up`): the line it adds to `note` names the action that pointed the follow-up.
  >
  > Mapping: open question O14, and the last line of H-R17.

- **AR3-4, A26** · `drafts/routing.md`, `routing.close-with-a-trace`, the template block at the end of the Statement.

  Before:

  > The trace table, as the disposition template carries it (held item H-R5 of the mapping):

  After:

  > - The trace table, as the disposition template carries it:

  The fenced block under that line, from "```markdown" to the closing fence, is the same text, with each line that is not empty indented by two spaces. No word of the template changed.

### The plain-language list

| Part | Passages | Result |
|---|---|---|
| A. `drafts/routing.md` | 42 | 41 applied with PL's text. A17 is not changed: it waits for the owner (Q13). A37 is applied to the opening only, as its disposition says; the list and its name wait for Q15 |
| B. `drafts/complete.md` | 2 | both applied |
| C. Held items' text in the mapping | 8 | all applied. C3 also changed the Kit source of preamble `follow-ups`, as PL's row says |
| D. The rules a session always carries | 26 | none changed. 25 are copied into held item H-A4b-6 with their proposed text; D21 is already in H-A4b-5 (a). D11 waits for Q14 and D16 for Q15 |
| E. `for-owner.md` | 10 | all applied |

No replacement was refused. R3f read each one against the text it replaces and against design D10, and found no change of meaning. The points where a reader could disagree are under "Judgments for Change Review round 4 to test".

Three dispositions moved a note and did not delete it:

- **A24.** The pointer "Adapter A4" left two Statements. It is now in the Kit source of preamble `follow-ups` and of `routing.close-with-a-trace`.
- **A26.** The citations "held item H-R5 of the mapping" and "held item H-R16" left the lines above the two template blocks. They are now in the Kit source of `routing.close-with-a-trace` and of information `follow-ups`.
- **A41.** The citation "(owner, 2026-11-15 and 2026-10-28)" left Adapter A6. It is now in the mapping, "Placement rule", the `superseded` row.

Three rewordings changed a quote elsewhere, as PL said they would:

- **A4:** the first row of the mapping's "Reconciling sentences".
- **A35:** H-R3 names the passage by its lead, now "Disposition entry.".
- **B1:** the `record-completion` row of the mapping's "The edit to `drafts/complete.md`", which summarizes the paragraph.

Text before and after, for each rewrite or removal, in the order of PL's list. A passage that carries two items is listed once, under the first:

- **A1** · `drafts/routing.md`, preamble `follow-ups` › "What a follow-up is".

  Before:

  > It has a one-line summary, where it came from, the target it is for, a status and an analysis note. Noting a follow-up

  After:

  > It has a one-line summary, where it came from, the target it is for, a status and an analysis note. The target it is for is called its destination. Noting a follow-up

- **A2** · `drafts/routing.md`, preamble `follow-ups` › "The owner raised it".

  Before:

  > The owner may answer "drop" or "now". An instruction to note such items

  After:

  > If the owner answers "drop", run `osgk follow-up drop` with their words. If the owner answers "now", do as "Start now" says. An instruction to note such items

- **A3** · `drafts/routing.md`, preamble `follow-ups` › "A new idea".

  Before:

  > A follow-up for a new idea needs the owner's yes to the new idea when it is written, whoever raised it.

  After:

  > When you write a follow-up for a new idea, get the owner's yes that it is for a new idea, whoever raised the item.

- **A4** · `drafts/routing.md`, preamble `follow-ups` › "The other sides of a merge".

  Before:

  > **The other sides of a merge.** For each other side of a merge or a split (`routing.primary-idea-first`, "The other sides"), "later or now?" means the asking above: note and report a follow-up the owner raised, and ask before noting one you raised. Ask "start now?" only when waiting would cost work.

  After:

  > **The other sides of a merge.** For each other side of a merge or a split (`routing.primary-idea-first`, "The other sides"), "later or now?" means what "The owner raised it", "You raised it" and "Asking" say. If the owner raised the other side, add the follow-up and tell the owner. If you raised it, add it as `unconfirmed` and ask. Ask "start now?" only when waiting would cost work.

- **A4** · `drafts/routing.mapping.md`, "Reconciling sentences", the first row (the quote follows the reworded sentence).

  Before:

  > "later or now?" means the asking above: note and report a follow-up the owner raised, and ask before noting one you raised. Ask "start now?" only when waiting would cost work." |

  After:

  > "later or now?" means what "The owner raised it", "You raised it" and "Asking" say. If the owner raised the other side, add the follow-up and tell the owner. If you raised it, add it as `unconfirmed` and ask. Ask "start now?" only when waiting would cost work." |

- **A5** · `drafts/routing.md`, preamble `follow-ups` › "Workers".

  Before:

  > The action that launches a worker passes it what it needs.

  After:

  > The action that launches a worker tells it what it needs to know from the follow-ups.

- **A5** · `drafts/routing.md`, preamble `open-items` › "Follow-ups for this target".

  Before:

  > are shown none: the action that launches a worker passes it what it needs.

  After:

  > are shown none: the action that launches a worker tells it what it needs to know from them.

- **A6** · `drafts/routing.md`, preamble `follow-ups` › "During execution".

  Before:

  > While a change is being executed, the orchestrator checks at each task boundary for a new follow-up for the change. When there is one,

  After:

  > While a change is being executed, the orchestrator (the session that runs `change.execute`) checks for a new follow-up for the change at each task boundary: before it hands out the first unit, and each time it has verified the units in hand. Step `plan-executable` of `change.execute` says which follow-ups are new. When there is one,

- **A7** · `drafts/routing.md`, preamble `follow-ups` › "In OPERATE".

  Before:

  > An operation that is the project's own way of capturing such items follows its own procedure (`routing.working-mode`, "OPERATE").

  After:

  > When the operation you are running is itself the project's way of capturing such items, follow that operation's own procedure (`routing.working-mode`, "OPERATE").

- **A8** · `drafts/routing.md`, preamble `follow-ups` › "Another repository", the four steps.

  Before:

  > 1. Ask the owner at the time.
  > 2. On a yes, remove sensitive detail from the analysis note.
  > 3. Switch to a qualified checkout of the other repository and run that repository's own `idea.intent` with the note. For the Governance Kit, that is today's improvement route.
  > 4. With no qualified checkout, give the owner a sanitized manual handoff.

  After:

  > 1. When you notice the item, ask the owner whether to raise it in that repository.
  > 2. On a yes, remove sensitive detail from the analysis note.
  > 3. Switch to a checkout that is verified to be the other repository (a qualified checkout), and run that repository's own `idea.intent` with the note. Until the Governance Kit runs these actions, use its Improvement Capture workflow (`osgk-improvement-capture`).
  > 4. If there is no such checkout, give the owner the note, with the sensitive detail removed, to take there by hand (a sanitized manual handoff).

- **A9** · `drafts/routing.md`, preamble `follow-ups` › "Common purpose", the opening.

  Before:

  > and name the cost: one trace table for each idea absorbed. The merge takes in ideas only.

  After:

  > and name the cost: one trace table for each idea absorbed (`routing.close-with-a-trace`). The merge takes in ideas only.

- **A9, A24** · `drafts/routing.md`, preamble `follow-ups` › "Common purpose", step 1.

  Before:

  > enter the roadmap idea's action with what was said (`routing.primary-idea-first`; Adapter A4).

  After:

  > enter the roadmap idea's action with what you and the owner said about the merge (`routing.primary-idea-first`).

- **A9** · `drafts/routing.md`, preamble `follow-ups` › "Common purpose", step 2.

  Before:

  > or with what was said when none was added.

  After:

  > or with what you and the owner said when none was added.

- **A10** · `drafts/routing.md`, preamble `follow-ups` › "Cleanup".

  Before:

  > is listed for the owner at two cleanup moments only, and not at each action's start (`routing.follow-up-outcomes`, "Cleanup").

  After:

  > is listed for the owner at two cleanup moments only (`routing.follow-up-outcomes`, "Cleanup").

- **A11** · `drafts/routing.md`, `routing.follow-up-outcomes` › "Cleanup".

  Before:

  > Do not list them at any other action's start.

  After:

  > Do not list them at any other time, such as the start of an action.

- **A12** · `drafts/routing.md`, preamble `follow-ups` › "Before a close".

  Before:

  > **Before a close.** Nothing closes while a follow-up it raised is `unconfirmed` (`routing.follow-up-outcomes`, "The closing rule").

  After:

  > **Before a close.** Do not archive a change or close an idea while a follow-up it raised is `unconfirmed` (`routing.follow-up-outcomes`, "The closing rule").

- **A12** · `drafts/routing.md`, `routing.follow-up-outcomes` › "The closing rule".

  Before:

  > **The closing rule.** Nothing archives or closes, a change or an idea, while a follow-up it raised is `unconfirmed`.

  After:

  > **The closing rule.** Do not archive a change or close an idea while a follow-up it raised is `unconfirmed`.

- **A13** · `drafts/routing.md`, preamble `follow-ups` › "In every action".

  Before:

  > No action lists this among its Records. The helper writes the file, and the route the action leaves by commits it to the `ideas` branch.

  After:

  > The helper writes the file, and the route the action leaves by commits it to the `ideas` branch, even though the action's Records do not name it.

- **A14** · `drafts/routing.md`, preamble `follow-ups` › "In every action".

  Before:

  > the next action reports them as a finding (`routing.focus`, "Governed commits"), and the owner decides.

  After:

  > the next action reports them as a finding (`routing.focus`, "Governed commits"), and the owner decides what to do with them.

- **A15** · `drafts/routing.md`, preamble `open-items`, Summary.

  Before:

  > The paragraphs added to the adopted topic: the open follow-ups for this target, shown at the start of each action and treated as input to verify.

  After:

  > The open follow-ups for this target, shown at the start of each action and treated as input to verify.

- **A16** · `drafts/routing.md`, preamble `open-items` › "Follow-ups for this target".

  Before:

  > under their own header line, apart from the lines `review.dispose` routed here.

  After:

  > under a heading of their own, separate from the review lines that `review.dispose` routed here.

- **A17** · `for-owner.md`, Q13, a new last line (the item waits for the owner).

  Before:

  > Plain-language list: A17.

  After:

  > Plain-language list: A17. R3f left the sentence as drafted. Mapping: open question O15.

- **A18** · `drafts/routing.md`, preamble `open-items` › "During execution".

  Before:

  > A follow-up that changes the plan is corrected before execution resumes, and the action that makes the correction runs `done`.

  After:

  > When a follow-up changes the plan, the plan is corrected before execution resumes, and the action that makes the correction runs `done`.

- **A19** · `drafts/routing.md`, `routing.entry-action`, Intent.

  Before:

  > Encourage: work enters the latest admitted action, which is the action furthest along the target's workflow that its records admit now, on the owner's direction, and continues where it stands. Prevent:

  After:

  > Encourage: on the owner's direction, work enters the latest admitted action and continues where it stands; "latest" means the action furthest along the target's workflow that its records admit now. Prevent:

- **A20** · `drafts/routing.md`, `routing.primary-idea-first`, Intent.

  Before:

  > Encourage: a request that touches several ideas is worked in one of them, named aloud, with every other side noted as a follow-up for its own idea. Prevent: one action writing into several ideas, or another idea's content used and left as it was.

  After:

  > Encourage: a request that touches several ideas is worked in one of them, which the agent names, and what the request means for each other idea is noted as a follow-up for that idea. Prevent: one action writing into several ideas, or content taken from another idea while that idea is left unchanged.

- **A21** · `drafts/routing.md`, `routing.close-with-a-trace` › "What closing is".

  Before:

  > The idea's own action writes it, by the withdraw or route elsewhere escape at its approval stop (`idea.intent`, `change.propose`), and the route's command commits it.

  After:

  > The idea's own action writes it when the owner chooses **withdraw** or **route elsewhere** at its approval stop (`idea.intent`, `change.propose`). These two options are called the escapes. The route's command commits it.

- **A22, A23, A24** · `drafts/routing.md`, `routing.close-with-a-trace` › "Primary first, then close", last two sentences.

  Before:

  > A route elsewhere taken before the content has moved writes no disposition. One taken afterwards writes it and ends there: routing enters no action (Adapter A4).

  After:

  > A **route elsewhere** taken before the content has moved writes no disposition. One taken afterwards writes it and ends there: nothing is left to route, so no other action is entered.

- **A22, A35** · `drafts/routing.md`, information `idea-ledger`, Write rules, last two sentences.

  Before:

  > is written by the withdraw or route elsewhere route of the idea's own action. A became entry and a realized entry are written by the routes the adopted text gives them (`change.propose`'s meaning written, `change.complete`'s archived) and need no trace.

  After:

  > is written by the **withdraw** or **route elsewhere** route of the idea's own action. A became entry and a realized entry are written by the routes that already write them (`change.propose`'s **meaning written**, `change.complete`'s **archived**) and need no trace.

- **A22** · `drafts/routing.md`, Adapter A2, the paragraph under the table.

  Before:

  > a plan correction reaches `change.write` by `review.dispose`'s correct plan route.

  After:

  > a plan correction reaches `change.write` by the **correct plan** route of `review.dispose`.

- **A22** · `drafts/routing.md`, Adapter A5, first sentence.

  Before:

  > The withdraw escape closes the idea as withdrawn,

  After:

  > The **withdraw** escape closes the idea as withdrawn,

- **A23** · `drafts/routing.md`, `routing.close-with-a-trace` › "Primary first, then close", first sentence.

  Before:

  > **Primary first, then close.** The table can be filled only after the target that takes the content has committed it.

  After:

  > **Primary first, then close.** The trace table (next paragraph) can be filled only after the target that takes the content has committed it.

- **A24** · `drafts/routing.md`, preamble `follow-ups`, Kit source (the pointer moved from "Common purpose", step 1).

  Before:

  > moving an active change under a new sequence is not designed (mapping, held item H-X2 and open question O12).

  After:

  > moving an active change under a new sequence is not designed (mapping, held item H-X2 and open question O12). Adapter A4 describes the route elsewhere path ("Common purpose", step 1).

- **A25** · `drafts/routing.md`, `routing.close-with-a-trace` › "The trace table".

  Before:

  > **The trace table.** Closing needs a filled trace table in that entry. It has one row for every part of the idea, taken from the headings of the idea's templates: the objective, the boundaries, each done item, each measure of success, each open question, the evidence at hand and each research report; and for a sequence its objective, its evidence and constraints, the simpler alternative considered, each item, its decisions and rejected paths, and its revision triggers. A part the idea does not have gets no row: an idea without a sequence has no sequence rows, and evidence at hand that reads "none" has none. The sequence's "Owner approval" heading has no row either, because it records an approval, which stays in the idea's history, and holds no content to move. Against each row the table gives where the part now lives, as a target and a commit, or "dropped, owner approved".

  After:

  > **The trace table.** Closing needs a filled trace table in that entry. The table has one row for every part of the idea. The parts are the headings of the idea's templates:
  >
  > - for the intent and the research: the objective, the boundaries, each done item, each measure of success, each open question, the evidence at hand and each research report;
  > - for a sequence: its objective, its evidence and constraints, the simpler alternative considered, each item, its decisions and rejected paths, and its revision triggers.
  >
  > A part the idea does not have gets no row. An idea without a sequence has no sequence rows, and evidence at hand that reads "none" has no row. The sequence's "Owner approval" heading gets no row either: it records an approval, which stays in the idea's history, and holds no content to move.
  >
  > Against each row, write where the part now lives, as a target and a commit, or "dropped, owner approved".

- **A26, A24** · `drafts/routing.md`, `routing.close-with-a-trace`, Kit source (the two citations moved out of the Statement).

  Before:

  > Cited by `idea.intent` (`approve-and-pursue-now`) and, by held item H-R6, `change.propose` (`approve-meaning`). Held rows: `drafts/routing.mapping.md`.

  After:

  > Cited by `idea.intent` (`approve-and-pursue-now`) and, by held item H-R6, `change.propose` (`approve-meaning`). The template block is held item H-R5 of the mapping. Adapter A4 describes the route elsewhere path ("Primary first, then close"). Held rows: `drafts/routing.mapping.md`.

- **A26** · `drafts/routing.md`, information `follow-ups`, Kit source (the citation moved from the line above the template).

  Before:

  > with the owner's approval (mapping, departure D13).

  After:

  > with the owner's approval (mapping, departure D13). The template block below is held item H-R16 of the mapping.

- **A26** · `drafts/routing.md`, information `follow-ups`, the line above the template.

  Before:

  > - The follow-up file, as the template `templates/follow-ups/follow-up.md` carries it (held item H-R16):

  After:

  > - The follow-up file, as the template `templates/follow-ups/follow-up.md` carries it:

- **A27** · `drafts/routing.md`, `routing.follow-up-outcomes`, Intent.

  Before:

  > Encourage: the owner confirms each follow-up once, without a question for every item, and nothing closes with a follow-up unsettled. Prevent:

  After:

  > Encourage: the owner is asked about follow-ups as one list with one question, confirms each of them only once, and nothing closes with a follow-up unsettled. Prevent:

- **A28** · `drafts/routing.md`, `routing.follow-up-outcomes` › "At a stop".

  Before:

  > The owner may answer any one differently: another target is `point` to that target, and a no is `drop` with the owner's words.

  After:

  > The owner may answer any one differently. If they name another target, run `point` with that target. If they say no, run `drop` with their words.

- **A29** · `drafts/routing.md`, `routing.follow-up-outcomes` › "An idea that becomes a change".

  Before:

  > The rest stay with the idea when it stays open, as an idea with a sequence does for its other items.

  After:

  > The rest stay with the idea if the idea stays open. An idea with a sequence stays open for the other items of its sequence.

- **A30** · `drafts/routing.md`, `routing.follow-up-outcomes` › "Closing an idea".

  Before:

  > Record each in the "Other open items" of the trace table (`routing.close-with-a-trace`).

  After:

  > Record each in the "Other open items" section of the disposition entry (`routing.close-with-a-trace`).

- **A31** · `drafts/routing.md`, `routing.follow-up-outcomes` › "Orphaned follow-ups".

  Before:

  > **Orphaned follow-ups.** A follow-up is orphaned when it is `open` and its destination will never be worked on: a closed idea, an archived change, a name that matches no idea or change, or a new idea never created after the target that raised it closed. Nothing follows a closed idea to where its content went, so a follow-up left for a closed idea is orphaned.

  After:

  > **Orphaned follow-ups.** A follow-up is orphaned when it is `open` and its destination will never be worked on. That is so when its destination is a closed idea, an archived change, a name that matches no idea or change, or a new idea that still does not exist after the target that raised the follow-up has closed. A follow-up left for a closed idea is orphaned even when another target took that idea's content: it does not move to that target by itself.

- **A31** · `drafts/routing.md`, command `follow-up` › "`list`", the `--orphaned` filter.

  Before:

  > - `--orphaned`: the open follow-ups whose destination will never be worked on. That is a closed idea, an archived change, a name that matches no idea or change, or a new idea never created after the target that raised the follow-up closed.

  After:

  > - `--orphaned`: the open follow-ups whose destination will never be worked on. That is a closed idea, an archived change, a name that matches no idea or change, or a new idea that still does not exist after the target that raised the follow-up has closed.

- **A32** · `drafts/routing.md`, `routing.follow-up-outcomes` › "At the close", last sentence.

  Before:

  > The owner's reply is an ordinary owner message, and each step taken enters its ordinary action.
  >
  > **Kit source:**

  After:

  > The owner's reply is an ordinary owner message. Each next step the owner chooses is started through its ordinary action.
  >
  > **Kit source:**

- **A33** · `drafts/routing.md`, information `follow-ups`, Definition.

  Before:

  > A target's actions read the follow-ups that are for it (fact `follow-ups.open`), and the owner settles the rest at a close or at cleanup. Nothing else stores or indexes a follow-up, and `status` is its only state.

  After:

  > A target's actions read the follow-ups that are for it (fact `follow-ups.open`). The owner settles those that no target's action reads, at a close or at cleanup. Store a follow-up nowhere else and build no index of follow-ups: `status` is its only state.

- **A34** · `drafts/routing.md`, information `follow-ups`, Write rules.

  Before:

  > A follow-up is `unconfirmed` until the owner has raised or confirmed it, and `open` from then on.

  After:

  > A follow-up the owner raised is `open` from the start. One the agent raised is `unconfirmed` until the owner confirms it, and `open` from then on.

- **A35** · `drafts/routing.md`, information `idea-ledger`, Write rules, the lead.

  Before:

  > Disposition entry, added. The `outcome` is one of

  After:

  > **Disposition entry.** The `outcome` is one of

- **A35** · `drafts/routing.mapping.md`, H-R3, the passage named by its lead.

  Before:

  > Write rules: add the passage "Disposition entry, added." exactly as drafted.

  After:

  > Write rules: add the passage "Disposition entry." exactly as drafted.

- **A36** · `drafts/routing.md`, command `follow-up` › "`done`".

  Before:

  > `osgk follow-up done <id>` takes what took the item: the target, with the entry or the commit. It sets `status` to `done` and writes that in `note`.

  After:

  > `osgk follow-up done <id>` takes the target that carried the item out, with the entry or the commit that did so. It sets `status` to `done` and writes them in `note`.

- **A37** · `drafts/routing.md`, Adapter, the opening.

  Before:

  > What today's Governance routing must be given at cutover so that the thirteen actions run under it. Each item names the draft text that carries it. Until cutover, today's working modes, frame confirmation and footer stay as they are in v1.

  After:

  > What replaces each part of today's Governance routing at cutover. Cutover is a straight replacement: none of today's routing runs beside the actions. Each item names the draft text that carries it. Until cutover, today's working modes, frame confirmation and footer stay as they are in today's kit (v1).

- **A37** · `for-owner.md`, Q15, a new last paragraph (what R3f did under PL's disposition).

  Before:

  > Plain-language list: A37, A24 and D16.

  After:

  > **Done by R3f (2026-11-16).** The opening sentence of the list is reworded as the first point of option 1 says. It now reads: "What replaces each part of today's Governance routing at cutover. Cutover is a straight replacement: none of today's routing runs beside the actions." Two rule texts also pointed at "Adapter A4". That pointer is now in their source notes, so the rules read without the list. The list itself, its name and the pointer "(Adapter A2)" are unchanged and wait for your answer.
  >
  > Plain-language list: A37, A24 and D16. Mapping: open question O17.

- **A38** · `drafts/routing.md`, Adapter A3.

  Before:

  > This is the `feedback.routing` the adopted text names.

  After:

  > The adopted text of `framework.md` calls this `feedback.routing`.

- **A39 (with A22)** · `drafts/routing.md`, Adapter A4, whole.

  Before:

  > The route elsewhere escape of `idea.intent` and `change.propose` arrives at `governance.routing` with the idea's intent and research. It is carried out by `routing.primary-idea-first`: the existing target is the primary, and its ordinary action is entered with what was passed. The idea that was routed is the other side. When it has committed records, its closing is a follow-up for it, and its own action closes it with a trace once the primary has committed what it took (`routing.close-with-a-trace`). When the routed idea then takes route elsewhere again, with its trace complete, the route writes the disposition. That is the closing case: the primary already holds the content, so routing reports the close, naming the target and the commit, and enters no action. When nothing was written, nothing is recorded.

  After:

  > The **route elsewhere** escape of `idea.intent` and `change.propose` arrives at `governance.routing` with the idea's intent and research. `routing.primary-idea-first` carries it out:
  >
  > 1. The existing target is the primary. Its ordinary action is entered with the intent and research that were passed.
  > 2. The idea that was routed is the other side. If it has committed records, a follow-up for it says that it is to be closed.
  > 3. Once the primary has committed what it took, the routed idea's own action closes it with a trace (`routing.close-with-a-trace`). It takes **route elsewhere** again, now with its trace complete, and that route writes the disposition.
  > 4. This second **route elsewhere** has nothing left to route, because the primary already holds the content. Routing reports the close, names the target and the commit, and enters no action.
  >
  > If nothing was written for the routed idea, nothing is recorded.

- **A40** · `drafts/routing.md`, Adapter A5, second sentence.

  Before:

  > Before anything is written it records nothing, as adopted. For an overlap

  After:

  > Before anything is written it records nothing, as the adopted text of `framework.md` already has it. For an overlap

- **A41** · `drafts/routing.md`, Adapter A6 (the citation moved to the mapping, "Placement rule").

  Before:

  > the within-turn reminder and the session binding are not carried (owner, 2026-11-15 and 2026-10-28).

  After:

  > the within-turn reminder and the session binding are not carried.

- **A41** · `drafts/routing.mapping.md`, "Placement rule", the `superseded` row (the citation moved from Adapter A6).

  Before:

  > The statement's own subject is a mechanism the owner's 2026-11-15 decisions drop: the per-message delivery of instructions and the within-turn reminder |

  After:

  > The statement's own subject is a mechanism the owner's 2026-11-15 decisions drop: the per-message delivery of instructions and the within-turn reminder. Adapter A6 says that these, and the session binding, are not carried (owner, 2026-11-15 and 2026-10-28) |

- **A42** · `drafts/routing.md`, Adapter A7, first sentence.

  Before:

  > Session launches, the planner session and new sessions are today's helper's until roadmap item A6b designs them.

  After:

  > Until roadmap item A6b designs them, today's session helper still handles session launches, the planner session and new sessions.

- **B1** · `drafts/routing.mapping.md`, "The edit to `drafts/complete.md`", the `record-completion` row (the summary follows the reworded paragraph).

  Before:

  > one paragraph after "… are the command's report and the verified refs.": the entry records no follow-up, and no ledger holds one; the owner has answered the follow-ups at the acceptance stop (the unconfirmed ones the change raised; the open ones for the change), and the helper has applied each answer to the follow-up's own file, which the archived route commits; `ready-to-archive` has checked both kinds before anything was written; a follow-up of either kind that appeared after that check takes the blocked route, and its answer is asked at the acceptance stop on re-entry (R1,

  After:

  > one paragraph after "… are the command's report and the verified refs.": record no follow-up in the entry; the owner has answered the follow-ups at the acceptance stop (the unconfirmed ones the change raised; the open ones for the change), and the helper has applied each answer to the follow-up's own file, which the archived route commits; `ready-to-archive` has checked both kinds before anything was written; the step looks again, and a follow-up of either kind that appeared after that check takes the blocked route, and its answer is asked at the acceptance stop on re-entry (R1,

- **B1** · `drafts/routing.mapping.md`, "The edit to `drafts/complete.md`", the `record-completion` row, its history.

  Before:

  > R3, design D10: the entry no longer records a decision for each follow-up) |

  After:

  > R3, design D10: the entry no longer records a decision for each follow-up; R3f, plain-language item B1: the paragraph reworded as instructions, with the second look stated) |

- **B1** · `drafts/complete.md`, `change.complete`, step `record-completion`, the paragraph on follow-ups.

  Before:

  > The entry records no follow-up, and no ledger holds one (preamble `follow-ups`, `drafts/routing.md`). The owner has answered the follow-ups at the acceptance stop, as rule `routing.follow-up-outcomes` says: the unconfirmed follow-ups the change raised, each confirmed for its target or dropped; and the open follow-ups for the change, each dropped in the owner's words, pointed at another idea or change, or answered "not accepted". The helper `osgk follow-up` has applied each answer to the follow-up's own file, and the archived route commits those files with the completion. `ready-to-archive` has checked, before anything was written, that no follow-up the change raised was unconfirmed and that no follow-up for the change was open. A follow-up of either kind that is found when this step is reached appeared after that check. The archived route is then not taken: the action leaves by the blocked route, which commits the archived state as it is, and the missing answer is an owner question for the acceptance stop on re-entry, under `recovery.archived-change`.

  After:

  > Record no follow-up in the entry (preamble `follow-ups`, `drafts/routing.md`). By this step the owner has answered the follow-ups at the acceptance stop, as rule `routing.follow-up-outcomes` says. The unconfirmed follow-ups the change raised are each confirmed for their target or dropped. The open follow-ups for the change are each dropped in the owner's words, pointed at another idea or change, or answered "not accepted". The helper `osgk follow-up` has applied each answer to the follow-up's own file, and the archived route commits those files with the completion. `ready-to-archive` checked, before anything was written, that no follow-up the change raised was unconfirmed and that no follow-up for the change was open. Look again now: a follow-up of either kind that is found at this step appeared after that check. If one is found, do not take the archived route. Leave by the blocked route, which commits the archived state as it is. The missing answer is then an owner question for the acceptance stop on re-entry, under `recovery.archived-change`.

- **B2** · `drafts/complete.md`, `change.complete`, Notes, the closing message.

  Before:

  > The owner's reply is an ordinary owner message, and each step taken enters its ordinary action (`routing.follow-up-outcomes`, "At the close").

  After:

  > The owner's reply is an ordinary owner message. Each next step the owner chooses is started through its ordinary action (`routing.follow-up-outcomes`, "At the close").

- **C1** · `drafts/routing.mapping.md`, H-R6, step `approve-meaning`, text.

  Before:

  > add "Either escape closes the idea when it is taken with the trace table of `routing.close-with-a-trace` complete, shown here with every cell filled, and every open follow-up for the idea settled. A route elsewhere taken before the other target has the content writes no disposition: the closing comes back as a follow-up for this idea. With its question the stop lists the unconfirmed follow-ups the idea raised, as one list with one question; the open follow-ups for the idea, saying which of them the change's scope covers, to be pointed at the change once it is written; and the follow-ups for a new idea that the change would take (`routing.follow-up-outcomes`, 'At a stop', 'An idea that becomes a change' and 'New-idea follow-ups'). When approving closes the idea, with the disposition became, the open follow-ups the change does not cover are settled here too, and the orphaned follow-ups are listed, each with a recommendation ('Closing an idea' and 'Cleanup'). When the idea stays open, as an idea with a sequence does until the sequence is realized, the follow-ups the change does not cover stay with the idea."

  After:

  > add "Either escape closes the idea, but only when the trace table of `routing.close-with-a-trace` is shown here with every cell filled and every open follow-up for the idea is settled. A route elsewhere taken before the other target has the content writes no disposition: the closing comes back as a follow-up for this idea. With its question the stop lists three things (`routing.follow-up-outcomes`, 'At a stop', 'An idea that becomes a change' and 'New-idea follow-ups'). First, the unconfirmed follow-ups the idea raised, as one list with one question. Second, the open follow-ups for the idea, saying which of them the change's scope covers; those are pointed at the change once it is written. Third, the follow-ups for a new idea that the change would take. When approving closes the idea, with the disposition became, the open follow-ups the change does not cover are settled here too, and the orphaned follow-ups are listed, each with a recommendation ('Closing an idea' and 'Cleanup'). When the idea stays open, as an idea with a sequence does until the sequence is realized, the follow-ups the change does not cover stay with the idea."

- **C2** · `drafts/routing.mapping.md`, H-R11, helper `admission`, Definition.

  Before:

  > becomes "It checks that the records admit the action and the write for the target the action is run for (the target, the owner's direction to enter and the approvals they rest on); no session label, and no entry merely naming the action, supplies admission, and a label grants no effect beyond the action's own definition. When admission passes,

  After:

  > becomes "It checks that the records admit the action and the write for the target the action is run for: the target, the owner's direction to enter and the approvals they rest on. No session label supplies admission, and neither does an entry that merely names the action. A label grants no effect beyond the action's own definition. When admission passes,

- **C3** · `drafts/routing.md`, preamble `follow-ups`, Kit source.

  Before:

  > The record is stated once here and not in each action's Records, as the blocker entry of the default blocked route is (mapping, held item H-R13).

  After:

  > Like the blocker entry of the default blocked route, the record is stated once here and is listed in no action's Records (mapping, held item H-R13).

- **C3** · `drafts/routing.mapping.md`, H-R13, the text for schema §5.

  Before:

  > One sentence for A4b and C1 to place in §5: "A follow-up is a conditional record of every action, stated once in the preamble (`follow-ups`) and not listed in each action's Records, as the blocker entry is: the action writes or changes the file through helper `follow-up`, and its terminal route commits it to the `ideas` branch."

  After:

  > Two sentences for A4b and C1 to place in §5: "Like the blocker entry, a follow-up is a conditional record of every action that is stated once in the preamble (`follow-ups`) and is listed in no action's Records. The action writes or changes the file through helper `follow-up`, and its terminal route commits it to the `ideas` branch."

- **C4** · `drafts/routing.mapping.md`, H-R17, step `plan-executable`, text.

  Before:

  > Do not take a new follow-up up, do not judge what it touches,

  After:

  > Do not take up a new follow-up, do not judge what it touches,

- **C5** · `drafts/routing.mapping.md`, H-R18, step `verify-each-finding`, text.

  Before:

  > One that concerns only the delivery reaches nothing here: it stays open for `review.delivery`,

  After:

  > One that concerns only the delivery needs no correction here: it stays open for `review.delivery`,

- **C6** · `drafts/routing.mapping.md`, H-A4b-5 (a), proposed text.

  Before:

  > Note and report one the owner raised, and ask before noting one you raised (preamble `follow-ups`). Ask \"start now?\" only when waiting would cost work.

  After:

  > If the owner raised it, add the follow-up and tell the owner. If you raised it, add it as `unconfirmed` and ask (preamble `follow-ups`). Ask \"start now?\" only when waiting would cost work.

- **C7** · `drafts/routing.mapping.md`, H-A4b-5 (c), proposed text.

  Before:

  > the first sentence becomes: "Enter the latest admitted action of the target's workflow, which is the action furthest along the workflow that the target's records admit now and not the action run most recently; enter another admitted action only when the owner asks."

  After:

  > the first sentence becomes three: "Enter the latest admitted action of the target's workflow. That is the action furthest along the workflow that the target's records admit now, not the action run most recently. Enter another admitted action only when the owner asks."

- **C8** · `drafts/routing.mapping.md`, H-R12, at the end.

  Before:

  > The names `governance.routing` and `feedback.routing` in adopted routes and rules stay as they are; the draft's opening says what each means.

  After:

  > The names `governance.routing` and `feedback.routing` in adopted routes and rules stay as they are; the draft's opening says what each means. A4b places the paragraph "What the routing layer is" from the draft's opening in `framework.md`, with the rules, so that these names are explained where the rules are read.

- **E1** · `for-owner.md`, "What you are asked", the count.

  Before:

  > Eight decisions (Q1 to Q5 and Q9 to Q11) and one confirmation (Q6).

  After:

  > Twelve decisions (Q1 to Q5 and Q9 to Q15) and one confirmation (Q6).

- **E1** · `for-owner.md`, "What you are asked", the Q11 line, with a new line for Q12 to Q15.

  Before:

  > - **Q11 is the footer.** It is not designed in this change. It is under "Follow-ups by reference (CR-R2)" below.

  After:

  > - **Q11 is the footer.** It is not designed in this change. It is under "Still open from CR-R2" below.
  > - **Q12 to Q15 came after the round 3 redraft.** Q12 is from the audit of that redraft, under "Audit after round 3 (S3a)". Q13 to Q15 are from the plain-language check, under "Plain-language check (PL)". For Q12 to Q14 the text stays as it is until you answer. For Q15 only the opening sentence of the list is reworded, and the list and its name wait for you.

- **E1** · `for-owner.md`, "Follow-ups by reference (CR-R2)", the pointer to Q11.

  Before:

  > - the footer question, Q11, below.

  After:

  > - the footer question, Q11, under "Still open from CR-R2" below.

- **E1** · `for-owner.md`, "Plain-language check (PL)", the sentence on "What you are asked".

  Before:

  > "What you are asked" at the top of this file was written before the audit and this check. It does not list Q12 to Q15 yet.

  After:

  > "What you are asked" at the top of this file now lists Q12 to Q15. R3f added them.

- **E2** · `for-owner.md`, "What you are asked", the sentence on where each question came from (removed).

  Before:

  > - **No blocker is open.** Nothing waits for the planner before your answers.
  >
  > Q1 to Q6 are S1's, Q7 and Q8 the audit's, Q9 the first live check's, Q10 the full-rule-set live check's (3r2) and Q11 the CR-R2 review's.

  After:

  > - **No blocker is open.** Nothing waits for the planner before your answers.

- **E3** · `for-owner.md`, "What you are asked", "The live result".

  Before:

  > These are limitations of the focus claim, and live testing stopped at your decision A (2026-11-16).

  After:

  > These two misses limit what the live check proves about focus. Live testing stopped on 2026-11-16, when you chose option A: stop testing and record the misses.

- **E4** · `for-owner.md`, "Project follow-up list (round 3)", "During execution".

  Before:

  > A follow-up that changes the plan is corrected before execution resumes. One that concerns only the delivery waits for the delivery review, and execution resumes.

  After:

  > If a follow-up changes the plan, the plan is corrected before execution resumes. One that concerns only the delivery waits for the delivery review, and execution resumes.

- **E5** · `for-owner.md`, "Project follow-up list (round 3)", "Closing".

  Before:

  > Nothing follows a closed idea later.

  After:

  > After an idea has closed, its follow-ups are not passed on to wherever its content went.

- **E6** · `for-owner.md`, "Project follow-up list (round 3)", "Another repository".

  Before:

  > On your yes it removes sensitive detail, switches to a qualified checkout of that repository and runs that repository's own `idea.intent`. With no qualified checkout it gives you a sanitized manual handoff.

  After:

  > On your yes it removes sensitive detail, switches to a checkout that is verified to be that repository and runs that repository's own `idea.intent`. With no such checkout it gives you the note, with sensitive detail removed, to take there by hand.

- **E7** · `for-owner.md`, "The two departures you approved", 2.

  Before:

  > It is a set of primary records, like `ideas/`. It is not an index,

  After:

  > Each file is the follow-up itself, as the files in `ideas/` are the ideas themselves. It is not an index,

- **E8** · `for-owner.md`, "Notes from CR-R2", N12.

  Before:

  > - **N12. Work held for A4b strains its boundary.** A4b is "adoption only, with no new design". H-A4b-3 and H-A4b-4 ask it for live proof, and H-A4b-5 and H-A4b-6 ask it for new wording in the rules a session always carries.

  After:

  > - **N12. The work held for A4b is more than A4b's scope allows.** A4b is "adoption only, with no new design". H-A4b-3 and H-A4b-4 ask it for live proof, and H-A4b-5 and H-A4b-6 ask it for new wording in the rules a session always carries. H-A4b-6 now lists 25 passages.

- **E9** · `for-owner.md`, "Conflicts with the confirmed meaning".

  Before:

  > says what must happen but not which element carries it

  After:

  > says what must happen but not which part of the framework does it

- **E10** · `for-owner.md`, Q7, the mapping line.

  Before:

  > Mapping: its own departure D10, which is numbered apart from design D10.

  After:

  > Mapping: departure D10 in the mapping's own list. It is not design D10: the two lists are numbered separately.

- **E1** · `for-owner.md`, structure. The sections "### Q11. Should a session show its state in each turn, and how?" and "### Notes from CR-R2" moved from under "## Follow-ups by reference (CR-R2)" to a new section, "## Still open from CR-R2", which follows "### Fixes after the audit (R2f)". Their text is unchanged, apart from N12 (E8). One sentence opens the new section:

  > The footer question and the notes below come from Change Review correction CR-R2. Your round 3 decision did not settle them, except where a note says "Replaced by D10".

### Part D: the list in H-A4b-6

- **D1 to D26 (D21 excepted)** · `drafts/routing.mapping.md`, H-A4b-6, filled.

  Before:

  > - **H-A4b-6 · the wording of the always-on set.** New (R3, design D10 item 10). It holds the findings of the plain-language check (sitting PL of the change) on the Statements of the seven `Applies: always` rules, the `session-label` Definition and the reminder's Status: design or review notes that leaked into them, and hard words. R3 leaves it empty: the check runs after R3, and its list is added here. It is kept apart from H-A4b-5 so that A4b receives conflicts of meaning and findings on wording separately.

  After:

  > - **H-A4b-6 · the wording of the always-on set.** New (R3, design D10 item 10). R3 left it empty, and R3f filled it from part D of the plain-language check (sitting PL of the change; `conversion/routing/plain-language.md`). It holds that check's findings on the Statements of the seven `Applies: always` rules, the `session-label` Definition and the reminder's Status: design or review notes that leaked into them, and hard words. Those passages are byte-identical to the live-tested set, so they are not changed here. Each entry gives the passage as it stands, the finding, and proposed text that keeps the meaning. A4b adopts the proposed text, or its own, and proves the adopted set live with H-A4b-3 and H-A4b-4. The list is kept apart from H-A4b-5 so that A4b receives conflicts of meaning and findings on wording separately. The entries keep the check's numbers, D1 to D26. D21 (`routing.primary-idea-first` › "The other sides") has no entry, because H-A4b-5 (a) already holds that paragraph with proposed text. That leaves 25 entries. D11 waits for the owner's answer to for-owner Q14, and D16 for Q15.

  Under that paragraph are the 25 entries, D1 to D20 and D22 to D26. Each gives the locator, the passage as it stands ("Now"), the finding and the proposed text, taken from part D of `plain-language.md`.

- **H-A4b-6** · `for-owner.md`, "The gap in the rules a session always carries", a new last point (the statement follows what R3f added to H-A4b-6).

  Before:

  > - **A4b closes the gap.** Held item H-A4b-5 gives proposed text for each passage. A4b proves it live, together with H-A4b-3 and H-A4b-4.

  After:

  > - **A4b closes the gap.** Held item H-A4b-5 gives proposed text for each passage. A4b proves it live, together with H-A4b-3 and H-A4b-4.
  > - **Wording, kept apart from meaning.** The plain-language check found 26 passages in the same rules that are hard to follow or carry a design note. Changing them changes no meaning. One is the "later or now?" paragraph that H-A4b-5 already holds. Held item H-A4b-6 lists the other 25 for A4b, each with proposed text. Two of them wait for your answer first: Q14 and Q15.

- **D11** · `for-owner.md`, Q14, a new last line.

  Before:

  > Plain-language list: D11.

  After:

  > Plain-language list: D11. Mapping: held item H-A4b-6 (D11), open question O16.

### Provenance sentences and the open questions of the mapping

R3f named itself in the opening paragraph of three files, and added O14 to O17 to the open questions of the mapping:

- **R3f** · `drafts/routing.md`, the opening paragraph (the draft's provenance).

  Before:

  > R3 also rewrote in plain instructions the rule text the owner could not follow (`conversion/routing/progress.md` lists each change). R2, R2f and R3 changed no Statement

  After:

  > R3 also rewrote in plain instructions the rule text the owner could not follow (`conversion/routing/progress.md` lists each change). R3f of the same change (the same model and thinking, 2026-11-16) fixed the items of the audit after round 3 and of the plain-language check (`conversion/routing/audit.md`; `conversion/routing/plain-language.md`), and redrafted nothing else. R2, R2f, R3 and R3f changed no Statement

- **R3f** · `drafts/routing.mapping.md`, the opening paragraph.

  Before:

  > departures D4, D7, D8, D10 and D11 and the new D12 and D13, rows 2, 4 and 5 of the confirmed meaning, gap settlements 5 and 6, and the open questions.

  After:

  > departures D4, D7, D8, D10 and D11 and the new D12 and D13, rows 2, 4 and 5 of the confirmed meaning, gap settlements 5 and 6, and the open questions. R3f of the same change (the same model and thinking, 2026-11-16) fixed the items of the audit after round 3 (AR3-2 to AR3-4; AR3-1 waits for the owner, open question O14) and of the plain-language check (`conversion/routing/plain-language.md`) in `drafts/routing.md` and `drafts/complete.md`, and here: the `superseded` row of the placement rule, the held text of H-R3, H-R5 to H-R7, H-R11 to H-R13, H-R17 and H-R18, the proposed text of H-A4b-5 (a) and (c), the list in H-A4b-6, the first reconciling sentence, the `record-completion` row of the edit to `drafts/complete.md`, and the open questions O14 to O17.

- **AR3-1, A17, D11, A37** · `drafts/routing.mapping.md`, "Open questions", the opening.

  Before:

  > O13 lists the drafting choices of R3 that go beyond D10's words.

  After:

  > O13 lists the drafting choices of R3 that go beyond D10's words. O14 to O17 came from the audit after round 3 and the plain-language check, and none is decided.

- **AR3-1, A17, D11, A37** · `drafts/routing.mapping.md`, "Open questions", four new entries.

  Before:

  > 6. `review.dispose` may reject a follow-up as wrong or no longer needed. It then stays `open` until the owner drops it, at the latest at the acceptance stop of `change.complete` (H-R18).

  After:

  > 6. `review.dispose` may reject a follow-up as wrong or no longer needed. It then stays `open` until the owner drops it, at the latest at the acceptance stop of `change.complete` (H-R18).
  > - **O14 (for-owner Q12; audit AR3-1). Not decided.** Whether a follow-up that the change's own `change.propose` pointed at it counts as new at the first task boundary of its execution. The drafts follow design D10 item 5 as written, so it does (H-R17).
  > - **O15 (for-owner Q13; plain-language item A17). Not decided.** What an action does with the evidence of a follow-up it takes up. The sentence "its evidence becomes a supplied report" stays as drafted (preamble `open-items` › "What to do with one").
  > - **O16 (for-owner Q14; plain-language item D11). Not decided.** Whether "roadmap" and "improvement" stay in use as names after cutover. The sentence is in a rule every session carries (H-A4b-6, D11).
  > - **O17 (for-owner Q15; plain-language items A37, A24 and D16). Not decided.** Whether the "Adapter" list stays, now that cutover is a clean break. R3f reworded its opening and moved the pointer "Adapter A4" out of two rule texts into their Kit sources. The list, its name, the `adapter` placement of 358 held rows and the pointer "(Adapter A2)" in `routing.entry-action` are unchanged.

- **R3f** · `for-owner.md`, the opening paragraph.

  Before:

  > A passage that describes a replaced design is marked "Replaced by D10". Every question has a recommendation.

  After:

  > A passage that describes a replaced design is marked "Replaced by D10". R3f (the same model and thinking, 2026-11-16) then fixed the items of the audit of the round 3 text and of the plain-language check. "Fixes after the audit and the plain-language check (R3f)" says what changed. Every question has a recommendation.

### Judgments for Change Review round 4 to test

1. **B1, "Look again now".** PL's text states a check that the earlier paragraph only implied by "is found when this step is reached". R3f applied it as given. PL's note under Text B1 says what to do if round 4 reads it as a change of meaning: the original sentence goes back, and the rest of the rewrite stands.
2. **A35, a bold lead.** PL's replacement sets "Disposition entry." in bold. The other Write rules of the ledger items start with a plain lead ("Review disposition entry. Written by …" in `drafts/review.md`). R3f applied PL's text as given. A4b may set it plain when it merges H-R3.
3. **A37, before Q15 is answered.** PL's disposition is "rewrite the opening; for the owner (Q15) on the list and its name". R3f reworded the opening and left the heading, the seven items' numbers and every pointer to them. The new opening says that cutover is a straight replacement, which is the owner's comment of 2026-11-16 and item A6 of the same list. If the owner answers Q15 with option 3 (keep as drafted), the earlier opening is in the record above.
4. **AR3-2, when `point` writes `authority`.** The audit's fix says "when it confirms". R3f wrote "when the follow-up was `unconfirmed`", so that a confirm which also names another destination is covered ("At a stop": "If they name another target, run `point` with that target"). A `point` on a follow-up that is already `open` adds its line to `note`, as before.
5. **AR3-3, "a no to this ask".** The audit's fix names the route. R3f also said why that route is the right one: `drafts/complete.md` decides **not accepted** by `owner-acceptance` → no, and the owner answers the follow-ups in the same ask (H-R7). So one "not accepted" follow-up sends the whole acceptance to `review.dispose`, even if the owner would accept the delivery. The rule `routing.follow-up-outcomes` › "Follow-ups for a closing change" is unchanged.
6. **AR3-1, recorded and not drafted.** R3f chose neither option. It did not add the "known cost" sentence of option 1 to a draft either, because that would record a decision the owner has not made. The open state is in H-R17's last line, O14 and for-owner Q12.
7. **The mapping's open questions O14 to O17.** They are new entries for Q12 to Q15, so that the mapping's list of open questions matches `for-owner.md`. They decide nothing.

### Other files

- `drafts/routing.mapping.md`: one sentence in the opening names R3f. The other changes are the ones listed above.
- `held-rows.md`: not changed. No bold lead that a locator names was renamed or removed. The lead "Disposition entry, added." was plain text and no locator named it. The mechanical check found 0 failures before and after.
- `for-owner.md`: the ten E items; Q12 to Q15 added to "What you are asked"; the statement of the gap in the rules a session always carries, for H-A4b-6; what R3f did or did not do under Q12, Q13, Q14 and Q15; and a new section, "Fixes after the audit and the plain-language check (R3f)", before "Owner answers".
- `STATUS.md`: the A6a paragraph under "Next step", the sitting table's S3a, PL and R3f rows, and a list "State after R3f".

Not edited: `K/**`, `drafts/execute.md`, `drafts/review.md`, every ledger, the drift register, `drift.md`, `README.md`, `audit.md`, `plain-language.md`, `held-rows.md`, `C/**`.

### Checks

Run at the end of R3f, before the commit. The scripts are outside the repository (`~/.cache/osgk-work/r3f/`, with S3a's and R3's scripts reused unchanged).

- **Byte identity.** `python3 -I C/live-check/apparatus/run-3/extract-rules.py W/drafts/routing.md | cmp - C/live-check/apparatus/run-3/rules.md` exits 0. The seven always-on Statements, the `session-label` Definition, the reminder's Status and their heading lines are byte-identical to the live-tested set.
- **Edits applied by exact match.** A script applied each edit only where its "before" text occurred exactly once in the file, and wrote the before and after texts recorded above from the same data. It also checked that every passage quoted in H-A4b-6 as "Now" is in `drafts/routing.md` word for word.
- **Parser (AR3-4).** K's parser, run read-only through S3a's `parse.mjs`, lists the ten `routing.*` rules and no rule `Trace`. `routing.close-with-a-trace` has its Kit source again. Before R3f the stray rule `Trace` held it.
- **Held rows.** S3a's patched `coverage.mjs`: 433 rows, 0 failures, and its output is byte-identical before and after R3f.
- **Lead references.** S3a's `refs.mjs` over the three drafts, `held-rows.md` and `for-owner.md`: 554 checked, 0 unresolved (527 before R3f; the new ones are in H-A4b-6 and the open questions). S3a's `sq.mjs`: 18 single-quoted leads, 0 unresolved. R3's `locators.py`: 565 checked, 0 unresolved.
- **Workspace checks.** `node bin/check-mapping.mjs <ledger>` and `--strict`, from W, for all seven ledgers: every output is byte-identical to the output on the tree before R3f, which is byte-identical to R3's. Frame and review still show the one problem more than their base files that came with the merge of `main`.
- **Ledgers.** `git diff --quiet 2a15af7a -- 'W/conversion/*/ledger.md' W/conversion/drift/register.md` exits 0, and so does the same command against `git merge-base HEAD main`.
- **Scope.** R3f changed six files, all on its list: `W/drafts/routing.md`, `W/drafts/routing.mapping.md`, `W/drafts/complete.md`, `W/STATUS.md`, and `for-owner.md` and `progress.md` under `W/conversion/routing/`. `drafts/complete.md` differs in the same two passages as before, and in nothing else.
- **Whitespace.** `git diff --check` is clean.

### Handoff note (R3f)

R3f is complete: one commit, `R3f fixes`. R3f ticked no task, wrote no evidence file, launched or messaged no one and handed off to no one.

- **Always-on text: not changed.** The extraction check exits 0.
- **Audit items.** AR3-2, AR3-3 and AR3-4 are fixed. AR3-1 is not: it waits for the owner's answer to Q12, and the drafts still follow design D10 item 5 as written.
- **Plain-language list.** 61 passages are reworded with PL's text (A 41, B 2, C 8, E 10). 25 passages of the rules a session always carries are in H-A4b-6 with proposed text, and D21 stays in H-A4b-5 (a). A17 waits for Q13.
- **For Change Review round 4.** The replays and the plain-language check on R3f's text are its work (audit part 8; task 9.5). The text before and after each rewording is in this section. The seven judgments above are where R3f chose a reading.
- **For the orchestrator.** `held-rows.md` did not change, so the placements are as S3a found them. The locator and byte checks above are the ones task 9.5 repeats.
- **For the planner.**
  - Owner questions open: Q1 to Q6 and Q9 to Q15. Q12 (AR3-1) is the only one behind a material audit finding.
  - H-A4b-6 now holds 25 wording items for A4b, which adds to for-owner note N12 on A4b's boundary.
  - Frame and review `check-mapping` outputs still differ from the base files by the one problem that came with the merge of `main`.
