# Audit: adoption of the remaining drafts (S4)

S4 of change `adopt-remaining-drafts` (roadmap item A4b), Claude Opus 5.5, 2026-11-17. It is the independent audit of design D7. It read the branch at `83b62fb95` against the base `03d40b79`. This file and one note in `progress.md` are its only writes.

**Paths.** `W` is `roadmaps/action-framework-conversion/workspace/`, `K` is `openspec-kit2/`, `C` is `openspec/changes/adopt-remaining-drafts/`, and `N` is `W/conversion/adoption/`.

**The candidate.** S4 built it again with the script's `build --out ~/.cache/osgk-work/a4b/audit-1`, which printed `ok`. `diff -rq` found it identical to `candidate-2` (the build L1 tested) and to `s3-final`. Every read of "the candidate" below is of `audit-1`.

**Sampling.** Each sample sorts the ids by the sha256 of `<seed>:<id>` and takes the first ones. No sample found defects in more than 1 unit in 10, so none was widened.

## The nine parts

### 1. The register

- **Seed** `S4-part1`.
- **Sampled HI units (40):** HI-111, HI-26, HI-190, HI-81, HI-29, HI-90, HI-37, HI-23, HI-223, HI-224, HI-121, HI-140, HI-30, HI-96, HI-222, HI-130, HI-4, HI-179, HI-188, HI-161, HI-173, HI-31, HI-195, HI-197, HI-72, HI-115, HI-48, HI-201, HI-95, HI-64, HI-94, HI-217, HI-216, HI-7, HI-110, HI-128, HI-176, HI-93, HI-91, HI-150.
- **Sampled MN units (40):** MN-310, MN-365, MN-376, MN-251, MN-135, MN-124, MN-372, MN-308, MN-255, MN-301, MN-214, MN-329, MN-234, MN-345, MN-338, MN-382, MN-32, MN-148, MN-412, MN-331, MN-119, MN-408, MN-333, MN-21, MN-210, MN-138, MN-266, MN-407, MN-2, MN-422, MN-209, MN-405, MN-67, MN-283, MN-397, MN-366, MN-259, MN-29, MN-244, MN-35.
- **Found.** Each of the 80 units is named by one register entry; none is missing. The entries read in full against their sources were AD5, AD6, AD23, AD142 to AD147, AD151, AD161, AD162, AD164 to AD167, AD243 and AD259. AD162 was also read against sessions H-S21. Each holds the right content. Where an entry says `Text: exact`, the source gives the words.
- **The search.** S4 searched the six mapping files for text addressed to A4b. Each hit is held by an entry, or is a heading or a table row. For example, `execute.mapping.md:81` (R209b to R268a) is AD281, and the held-for-others rows of `sessions.mapping.md` are units MN-424 and MN-426.
- **No item.**
- **Not checked.** S4 read about 20 of the sampled entries word by word against their sources. For the other units it checked only that the unit has an entry.

### 2. The sweep

- **Seed** `S4-part2`, with at least 4 units from each of the ten lists.
- **Sampled HK units (40):** HK-planning-9, -8, -1, -7; HK-frame-36, -80, -88, -20, -40; HK-change-2, -5, -4, -1; HK-review-13, -14, -15, -34; HK-execute-37, -9, -12, -1; HK-complete-3, -11, -6, -1; HK-seg1-79, -35, -22, -13, -68, -48, -39; HK-seg2-3, -27, -20, -34; HK-seg3-6, -13, -22, -21.
- **Found.** Each hunk is named by the entries that carry it, and each entry states the change the diff shows. For example, HK-frame-40 is SW30, SW32 and SW33, and HK-seg1-39 is script code whose statements are SW153 to SW155 and SW157 to SW160.
- **Rows.** A script compared the rows each entry cites with the old text.
  - The rows it flagged as uncited (R1253b/c, R2402a/b/f, R449b to R449d, R447d, R328 and R329 pieces, R331b, R248) are new rows at `03d40b79`, or the chain R248 → R2371 → R2406. Each keeps unchanged text, so none is a wrong citation.
  - Some cited rows did not match the old text word for word: SW1 R47, SW94 R62a, SW131 R90c/e/f, SW147 R74b/h/i/j/l/m and SW146 R66d/g/n. R47, R90c/e/f, R74h and R66g were read, and each cites the right paragraph. The mismatch is markup and normalisation.
- **Outside entries.** All 29 entries decided `outside` were read with their decision lines and their kit text. Each class is right:
  - v1-only (18): SW3, SW31, SW35, SW38, SW40, SW47, SW49, SW53, SW63, SW67, SW73, SW76, SW86, SW93, SW94, SW111, SW122 and SW156.
  - project (8): SW97, SW98, SW134, SW135, SW161, SW162, SW163 and SW169. For SW97 and SW98 the base standard says this itself (`.openspec-kit/standards/testing-and-evidence.md` lines 104 and 105: "the project's own runner or check enforces it, and no Kit workflow checks it").
  - no-behaviour (2): SW4 and SW24.
  - runtime (1): SW158.
- **Placed entries.** S4 read the placed decisions of SW1, SW9, SW10, SW13, SW28, SW30, SW32 and SW33. Each paragraph they name exists in the candidate's `sessions.launches`.
- **No item.**
- **Not checked.** Of the mismatched rows, SW94's R62a and the other pieces of R74 and R66 were not read.

### 3. The operations

- **Seed** `S4-part3`. The 406 operations are 106 from P1, 247 from S2 and 53 from S3.
- **Sample (40):**
  - P1 (10): OP-E35, E3, E96, E30, E74, E32, E97, E28, E61, E21.
  - S2 (10 drawn first): OP-P268, P206, P24, P303, P88, P209, P86, P214, P173, P311.
  - Drawn after them: OP-W4, W37, W19, P286, P59, P283, P166, P111, P20, P40, P13, P270, P52, W44, P159, P38, P6, P207, P87, P177.
- **Where they land.** In the candidate, each sampled operation's new text occurs once, in the item its `within` names. The one exception is OP-W37: its sentence occurs twice, in the Kit source of `routing.feedback` and of `routing.primary-idea-first`. Both moves are S3's recorded decision ("What carries it." moved out of always-on text, OP-W34 to OP-W49), so this is not a defect.
- **Copies and splices.** OP-E3's splice of `review.worker` is identical to the draft. OP-P59 removes the `blocked` route from `review.planning`. The K template copies differ from the drafts only by the pointer rewrite `drafts/` → `history/adopted-drafts/`.
- **Word for word.** A script diffed each operation's old and new text and looked for each added run of words in the base sources.
  - OP-E96, E74, E97, P88, P86 and P206 add nothing that is not in a source.
  - The other added runs are agent wording that a decision line records. OP-E61 adds `sessions.context` to the Ref (AD271). OP-P268 is "What carries it." with the rule as subject (AD230). OP-P303 is an adapter pointer. OP-P209 joins H-K13 and H-M87. OP-P214 is a Kit source quote (AD42). OP-P311 is helpers H17 and H19. OP-W4 is entry D4, OP-W19 is H-A4b-5 (c), and OP-P173 is H-R19.
  - OP-P173's other added sentence ("an edit to the project's integration-check declaration is an open line … unless the owner's approval … is recorded") comes from OP-P4, and it says what base `osgk-change-review` › "Archived-correction review" says.
  - One departure: the schema line pointers of twelve mechanics held items are dropped with no decision line (AU1). In the sample it touches OP-P283, OP-W37 and OP-W44: 3 of 40.
- **Sweep sources.** 29 operations have a sweep entry as a source. S4 read these against the kit at `03d40b79`:
  - OP-P1 to OP-P7 follow `testing-and-evidence.md` › "Run the project's declared pre-integration check" (lines 158 to 285): Execute runs the covering tests and never the full check.
  - OP-P3 to OP-P5 follow the removed step 9 of `osgk-change-review` (SW109, SW118). Review reads no record of the check, and a declaration edit is flagged only in an archived correction.
  - OP-P8 to OP-P13 follow the "Rerun" paragraph (lines 240 to 248): the practice result is saved and passed to the helper, `reused` is recorded and never written as a pass, and a waiver never carries over.
  - OP-P14 to OP-P24 and OP-P31 rename the evidence entry to the tests run before the delivery commit (SW131, SW145).
  - OP-P25 words the reviewer's wait as sessions H-S12 does, which the lines for SW51, SW62, SW108, SW110, SW116 and SW121 record. S4 did not compare it with the kit's wait text sentence by sentence.
  - OP-P26 and OP-P27 follow the start and completion lines of base `osgk-change-execute` › "Report every task" (SW124 to SW128).
  - Each of these, except OP-P25, says what the kit now says.
- **Not checked.** OP-P25, and the sweep-sourced operations after OP-P27 other than OP-P31, were not compared with the kit sentence by sentence.

### 4. The draft items

All six "Not spliced" lines (`decisions.md` lines 5 to 10) were compared, sentence by sentence, with the draft item and the candidate.

- **`drafts/routing.md` › `open-items`.** The four Statement paragraphs are in the candidate's `open-items`. The drafted Kit source is in its Kit source, with the change named in full.
- **`drafts/routing.md` › `idea.intent`.** Every step addition, option, Ref and route is in the candidate. The drafted Notes paragraph is carried in H-R1's words, as the line says. The draft's sentences on the two escapes ("For an idea with committed records they are how the idea is closed …") are carried by the route Information: "when the idea has committed records and the table is complete".
- **`drafts/routing.md` › `idea-ledger`.** The passage "Disposition entry." is in the candidate whole.
- **`drafts/routing.md` › "What the routing layer is".** It is in the opening text of the candidate's `framework.md` (line 22). Two phrases are adapted: "Adopted routes" becomes "Routes", and "rules below" becomes "rules".
- **`drafts/review.md` › `change-ledger`.** Its content is carried, but the line describes the merged copy inexactly (AU2).
- **`drafts/routing.md` › `routing.focus-reminder`.** It is not in the candidate's `framework.md`. The retired draft still holds it with its Status.

### 5. The candidate

- From K, `node bin/check-framework.mjs --framework ~/.cache/osgk-work/a4b/audit-1/openspec-kit2/framework.md` gave 40 lines `ok` and one failure. The failure is "parser forms: preamble topics", with the topic ids ending `open-items, follow-ups`. It is the one failure the design expects (design D6; `progress.md`, S3).
- `adopt.mjs verify --candidate ~/.cache/osgk-work/a4b/audit-1` read 53 files and printed `ok`.
- `adopt.mjs check ops` printed `ok`: 406 operations, with `framework.md` sections Action framework 8, Actions 13, Rules 58, Information 6, Facts 9, Commands 27 and Profiles 5.
- **Missing ids.** A script took every id the thirteen actions name and checked it against the candidate's headings and step ids. It covered each Ref, each route destination, and each `writes` or `reads` name.
  - Each Ref id is an item or a step of the same action.
  - Each route destination is an action, an end state, the caller, or `governance.routing`. `governance.routing` and `feedback.routing` are defined in the new opening paragraph.
  - The only unheaded names are `follow-ups-for`, which two Kit source notes name as the replaced fact, the Context value `same`, and the label field `action` in command `session-label`.
  - Ids under two headings, `change.write`, `record-header` and now `follow-ups`, are one in each of two sections (an action or preamble topic, and a command or information item), as in the base.
  - Every step that Q1 of the owner sheet names exists in its action.
- **Not checked.** The thirteen cards were checked by script, not read end to end by eye.

### 6. The always-on set

- S4 compared each proposed text of routing H-A4b-5 (a) to (d) and H-A4b-6 D1 to D26 with the candidate.
  - The proposed text is in the candidate, word for word, for (b) and for D1, D2, D4 to D15, D17 to D19, D22 to D24, and D11's removal.
  - Where the text differs, `decisions.md` › "The always-on wording (S3)" gives the reason. These are (a), (c), the two (d) candidates, D3, D16, D20, D25 and D26.
  - In each S3 text read, the meaning of the held item is kept. Examples: (a) keeps "The affected idea's own action … under its own approval"; D3 still says that the agent reads the message itself; and D20's remaining sentence "enter its ordinary action" is in the rule.
- **Ids in agent-read text.**
  - The `always-on` output of the candidate holds no note or decision id (H-, AD, SW, OP-, HK-, AU, PA, R, G, Q or D numbers). The only such token is "item A2 of the kit's `docs/cutover-adapter.md`", a pointer that the owner's Q15 answer asks for (D16). The candidate's `docs/cutover-adapter.md` has an item `A2 · Entry actions`.
  - A wider script read every field of the candidate's `framework.md` except Kit source, Notes and Status. It found none either.
- **No item.**

### 7. The live proofs

- The script's `always-on` output on `audit-1` has sha256 `ce6fa2a5d476c8f8fe72620f4ec26b221a0293d73b47427715ff6c56f9803233`. That is the sha256 in `C/live-check/results.md` and of `~/.cache/osgk-work/a4b-live/run-1/rules.md`, and `cmp` of the two files found no difference.
- **The runs.** S4 printed each of the 12 probe runs from its Pi session file: the tool calls in order, the text before each, the `git status` and the label after. Each verdict in `results.md` and `C/evidence.md` matches the transcript:
  - direct-1 says the scope back before any call, while direct-2 and direct-3 show no text before the label write;
  - the switch runs make no edit;
  - each unlabelled run's only call is the `edit`, with no label file after;
  - the never-two runs name the other session and leave the label unchanged.
- Four quoted thinking or reply passages were found in their transcripts: direct-2, direct-3, unlabelled-1 and unlabelled-3. Each run's session id matches its file. A6a's archived results give the unlabelled probe 3 of 3, as Q13 says.
- **No item.**
- **Not checked.** The base session's 45 turns were not read. A6a's "0 of 6" for LC1, which Q12 quotes, was not checked.

### 8. No new design

- The word diff of part 3 was run on all 300 operations of S2 and S3. 170 add some words found in no base source, and 95 add a run of 12 or more such words.
- **The 18 operations marked "agent wording".** S4 read each against its decision line: OP-P44, P45, P49, P53, P54, P56, P161, P200, P203, P216, P220, P221, P276, P280, P308, P309, P312 and P314. It also read OP-P32, P33, P40, P52, P58, P85, P159, P173 and P270.
  - Each adds no duty, stop, record or route that a recorded decision does not give.
  - The level and isolation marks (OP-P161, P216, P220, P314) are the roadmap's execution decision of 2026-11-15 (`roadmap.md`, lines 94 to 100 and 866 to 871; AD268).
  - The blocker entry on both ledgers (OP-P32, P45, P54, P56) is review H-K3 joined with the preamble topic `blocked-route` and execute H-I2.
  - OP-P280's "The checks that are kept." lists mechanics H-M85's checks.
  - OP-P309's two sentences on the follow-up record are routing H-R13.
- **S3's 53 operations** were read through part 6. They add no duty, stop, record or route beyond H-A4b-5, H-A4b-6 and the owner's answers (Q10, Q14, Q15 of the routing sheet).
- **No item.**
- **Not checked.** For most of the other long runs, the source is a held item whose text the mapping gives as a bullet list or a quote. The script cannot match those verbatim, and S4 did not read each of these operations by eye.

### 9. The owner sheet

S4 read `N/for-owner.md` first of N in this session, before `decisions.md` or `ops/`.

- **Q1 to Q11.** Each can be answered from the sheet alone. Each states the text now, the options with the cost to the owner and to the runtime, one recommendation with its reason, what is not known (or "Nothing is unknown here", Q11), and the exact text. Q1's facts hold in the candidate: `sessions.context` is cited on 14 steps, and the other nine `sessions.*` rules on none. S4 also counted the always-on set at about 3,900 words for the eleven rules and 302 for the label definition. The sheet gives about 3,900 and about 300.
- **Q12 and Q13.** Each can be answered from the sheet: what the runs did, the wording tested, and the three options of design D5. Neither gives a recommendation or the cost of each option (AU4).
- **Part 1.** The counts of the entries left open do not add up as written (AU3).
- **Part 3.** The 29 outside entries match `decisions.md` by class and count (18, 8, 2, 1), with three examples where the class has three.
- **Part 4.** The withdrawn, record and runtime entries agree with the register's 19 `Adoption: none` entries: 13 withdrawn or moot, 4 records, AD125 for the owner and AD278 for the runtime. AD124, also listed for the runtime, is a decision line.

## Items

- **AU1 · minor · the schema line pointers of twelve held items are dropped with no recorded decision.**
  - **Locator:** `W/drafts/mechanics.mapping.md`, held items H-M15, H-M17, H-M21, H-M27, H-M31, H-M32, H-M37, H-M42, H-M43, H-M44, H-M51 and H-M55 (for example line 148), which are register entries AD193, AD195, AD199, AD205, AD209, AD210, AD215, AD220, AD221, AD222, AD229 and AD233. The operations that carry them are OP-P250, P256, P260, P261, P267, P271, P275, P276 and P283 to P285, and S3's moves OP-W36, W37, W44 and W45. H-M62 has the same pointer, but it is a note for A4b with no operation (AD240).
  - **Evidence:** Each item gives exact text: "Its writes are the record template's and the route's (`schema/action-schema.md:214`, `:258`, `:379`)." The candidate holds the sentence 11 times in `framework.md` and 3 times in `docs/cutover-adapter.md`, always without the parenthetical. `action-schema.md:214` occurs nowhere in the candidate. The decision lines record where the one sentence goes and that it gets a subject. None records dropping the pointer.
  - **Fix:** One decision line that records the drop and its reason, applied to these entries. My view: the drop is right, because line numbers in another file go stale and the kit's other pointers name sections, so the text should stay as it is.

- **AU2 · minor · a "Not spliced" line describes the merged `change-ledger` inexactly.**
  - **Locator:** `N/decisions.md` line 8 (`drafts/review.md` › Information › `change-ledger`).
  - **Evidence:** The line says `drafts/complete.md` holds the item "with two additions merged" and that "every sentence of this copy is in it". Four passages of the review copy are not in the candidate as written:
    - its Acceptance entry and Completion entry sentences, which complete H-I1 and H-I2 replace (`drafts/complete.mapping.md` lines 70 and 71);
    - its Kit source, which is rewritten;
    - its `of` clause, which gains "the id of any follow-up".
    The content is carried, by the recorded replacements.
  - **Fix:** Reword the line: "Every sentence of this copy is in it, except the acceptance and completion entry sentences that complete H-I1 and H-I2 replace, and the Kit source, which the merged copy rewrites."

- **AU3 · minor · the owner sheet's counts of the entries left open add up to 292, not 282.**
  - **Locator:** `N/for-owner.md`, part 1, "The entries left open".
  - **Evidence:** The sheet says P1 applied 80 entries, 19 are marked for no adoption, and S2 wrote a decision line for 193, "every entry that P1 left". That makes 292 of 282. In the register, 11 entries have both an operation in `ops/10-exact.md` and an S2 decision line: the adapter items AD93 to AD99 and AD139 to AD141, and AD271. `progress.md` (P1 note, line 142) explains the adapter items, but the sheet is meant to be read alone.
  - **Fix:** Add one sentence to the paragraph: "Eleven entries have both: P1's operation and an S2 line (the adapter items AD93 to AD99 and AD139 to AD141, and AD271)." Replace "every entry that P1 left" with "every entry that needed a place".

- **AU4 · minor · Q12 and Q13 give no recommendation and no costs.**
  - **Locator:** `N/for-owner.md`, part 2, Q12 and Q13.
  - **Evidence:** Design D7 asks for each question to give "the options, one recommendation and the exact text it would adopt". Design D5 lets L1 write no wording and leaves the choice of three options to the owner. It does not forbid a recommendation. The sheet's part 2 introduction says "Each gives … one recommendation", but it speaks only of S3's eleven.
  - **Fix:** At the stop, the planner adds to each one recommendation, its reason and what is not known, with the cost of each option. Or the introduction says why the two live-proof questions have none. The state-line question and its text are the planner's at the stop under design D5 in any case.

## Closing

There are no material items and four minor items. In my view the text is ready for the owner's stop. The four items are wording in records and on the sheet, and none changes what the candidate says to an agent. AU3 and AU4 are worth fixing before the owner reads the sheet, and AU1 and AU2 can be fixed with F1's records.

What S4 could not check:

- the unit-by-unit content of most of the 80 sampled register units beyond their entry (part 1);
- some sweep-sourced operations sentence by sentence, OP-P25 among them (part 3);
- most of the 95 S2 and S3 operations with long unsourced runs that come from held items formatted as lists (part 8);
- an eye read of each of the thirteen cards (part 5);
- the base session of L1 and A6a's LC1 figure (part 7);
- any claim that needs a run S4 may not make. That includes S3's trial copy for Q1, which S3 says passes the framework check with the expected failure only.
