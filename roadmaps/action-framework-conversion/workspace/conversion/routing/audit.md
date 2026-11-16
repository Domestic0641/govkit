# Audit: routing, follow-ups and focus (A6a)

Sitting S2 for change `design-routing-follow-ups-and-focus` (design D6). Written by the auditor (Claude Opus 5.5, high, fresh work session) on 2026-11-15. The auditor took no part in S1 and fixed nothing. Every finding is in the remediation list at the end.

What was audited, at `ad8f717c6` (S1's work, `S1 drift` to `S1 done`, plus the execute records):

- `drafts/routing.md` and `drafts/routing.mapping.md`;
- `conversion/routing/README.md`, `held-rows.md`, `drift.md`, `for-owner.md` and `progress.md`;
- `git diff 2a15af7a -- drafts/complete.md conversion K/docs/roadmap-as-idea.md`.

The audit compared them with the change's `confirmed-meaning.md`, `proposal.md` and `design.md`, `K/framework.md`, `K/schema/action-schema.md`, `K/templates/idea/`, the seven conversion ledgers and the kit sources at `64424a6f` and `2a15af7a`. K was read only.

The scratch scripts are in `~/.cache/osgk-work/s2-audit/`, outside the repository: `coverage.mjs` (all rows), `anchors.mjs` (v1 anchors), `sample.mjs` (seeded sample) and `present.mjs` (statement presence at a commit). They are one-off scripts. The seeds and methods below reproduce every sample.

## 1. Coverage (all rows)

**Method.** `coverage.mjs` parses every table row of `held-rows.md` and checks each one:

- the Placement is one of the four words of the vocabulary;
- every `` `id` › "Lead" `` reference names an item of `drafts/routing.md` and a bold paragraph lead of that item, or an item of `framework.md`;
- every `Adapter › A<n> "<title>"` exists with that title;
- an `adapter` row cites a draft item;
- a `governance-today` row's v1 source file and every cited path exist;
- a `superseded` row names the owner's 2026-11-15 decision and a replacement draft item;
- the row exists in its ledger with the same statement, and its kind (held or note-only) matches the ledger's Destination;
- for a note-only row, the Destination named as standing is the ledger's.

It also checks completeness in the other direction: every ledger row that contains `routing-layer:` appears in `held-rows.md`. `anchors.mjs` then checks that every `path#Heading` in a `governance-today` locator names a heading of that file.

**Result: 433 rows, 0 failures.**

| Kind | Rows |
|---|---|
| held | 384 |
| note-only | 36 |
| drift (`DR1` to `DR11`) | 11 |
| register (`REG1`, `REG2`) | 2 |

| Placement | Rows |
|---|---|
| adapter | 358 |
| governance-today | 67 |
| superseded | 8 |
| after-cutover | 0 |

- 420 ledger lines contain `routing-layer:`, and all 420 are in `held-rows.md`. They match the README's counts and design D3.
- The first run reported 70 failures. All 70 were faults in the checker, not in the drafts: unbalanced backticks in its own regular expression, `openspec update` and helper names read as paths, and `record-header` and `docs.one-owner` sought in `drafts/routing.md` although they are `framework.md` items. After the checker was corrected, there were none.
- The mapping's "Rows by placement and locator" lists each of the 433 rows exactly once, with the same placement as `held-rows.md`.
- All 8 `superseded` rows (outside the sample) cite the owner's 2026-11-15 "No per-message hook" decision, with `routing.focus` or `routing.owner-messages` › "Every message" as the replacement.
- `anchors.mjs`: 70 anchors were checked and 4 do not resolve as Markdown headings:
  - R340, R341 and R2376b cite YAML keys (`target.catalog`, `target.selected` and `planner`), and those keys exist.
  - R2361 cites "Requirement: Direct launches name the workspace and verify the cwd". That requirement exists at `64424a6f` but not at `2a15af7a`. The locator already says "the cited text changed since `64424a6f`, current text: DR2", so it does resolve, but through DR2 rather than through its v1 anchor (AR-9).

## 2. Correctness (seeded sample)

**Method.** All 433 rows were eligible. Each row is ranked by `sha256("a6a-s2-20261115:" + ledger + " " + row)`, and the lowest 44 are taken (1 in 10, rounded up). Each placement and locator was judged against the row's statement, its source and the confirmed meaning. S1's handoff named one judgment to test hard: `adapter` against `governance-today` for frame-topic rows. A row is `adapter` when its duty survives cutover and `governance-today` when it is v1's own mechanism. The 9 frame-topic rows in the sample were judged on that rule.

**Result: 44 rows, 0 placement errors, 3 imprecise locators (minor, AR-9).**

| Row | Placement › locator | Judgment |
|---|---|---|
| frame R2216 | adapter › `routing.working-mode` "Recommend GOVERNED" | correct; READ-ONLY's "no effects" is in "READ-ONLY" |
| frame R1950 | adapter › `routing.focus` "Switches" | correct: unchanged state rewrites nothing; an inferred switch is asked |
| frame R1414 | adapter › `routing.entry-action` "Nothing starts itself" | correct: the agent's own selection starts nothing; the not-installed text stays with the generated skill |
| frame R2199a | adapter › `routing.working-mode` "Safeguards remain" | correct |
| frame R1616 | adapter › as R1414 | correct (same text as R1414) |
| frame R1488 | governance-today › v1 `openspec-sync-specs` intro | correct: the explicit-request case of "not set up" stays with the generated skill (for-owner N6) |
| change R130a | adapter › `routing.primary-idea-first` "Primary idea first" | correct: an independent outcome is a new idea, and the new idea is the primary |
| frame R2153a | adapter › `routing.working-mode` | placement correct; locator imprecise: "GOVERNED resumes the admitted current workflow" is `routing.entry-action` › "Entry is not progress" (AR-9) |
| frame R2317 | governance-today › v1 `harness-workspaces.md`; design: A6b | correct: a cross-project launch |
| frame R1745b | adapter › `routing.entry-action` "Wrong action for the state" | correct |
| change R4e | adapter › `routing.entry-action` "Entry is not progress" | correct; the replaced half is named (the label's action is rewritten at admission) |
| frame R359 | adapter › `routing.target` "Evidence on demand" | correct |
| frame R1723 | adapter › `routing.entry-action` "Owner-requested review" | correct |
| planning R83b | adapter › `routing.focus` "Admission at each action start" | correct (frame topic; the duty survives cutover) |
| change R4a | adapter › Adapter A1 and `routing.focus` | correct |
| planning R78c | adapter › `routing.entry-action` "Not owner entries" | correct: a plan correction reaches `change.write` only by `review.dispose` (A2) |
| complete R74b | adapter › `routing.primary-idea-first` "Using another idea's substance" | placement correct; locator partial: the used-packet drift check before integration is carried by `framework.md` `open-items` (the derived lines comparing each entry read at the base commit), which the locator does not name (AR-9) |
| frame R980 | adapter › `routing.target` "Resolving a reference" | correct ("from the repository when only one candidate exists") |
| change R365 | adapter › as R980 | correct ("its status") |
| planning R1052 | adapter › `routing.primary-idea-first` "Reading related ideas" | correct; the "never a new packet" half is also `routing.target` "Existing target first" |
| frame R981 | adapter › as R980 | correct |
| planning R222 | adapter › `routing.target` "Before creating a target" | correct |
| frame R2352 (note-only) | governance-today › Destination `out-of-scope:split` stands; design: A6b | correct |
| planning R709 | adapter › `routing.target` "The repository" | correct |
| frame R355a | adapter › `routing.owner-messages` "Unclear intent" | correct (frame topic): dependent work pauses and inspection may continue |
| frame R2352b | governance-today › v1 spec; design: A6b | correct |
| frame R361 (note-only) | governance-today › Destination `left-to:kit-mechanics` stands; at cutover `session-label` | correct (frame topic; v1's submission mechanism) |
| review R301a | adapter › `routing.entry-action` "Owner-requested review" | correct |
| execute R115a | adapter › `routing.feedback` "During execution" | correct; questions are `routing.owner-messages` "Questions" |
| execute R32b | adapter › `routing.focus` "Admission at each action start" | correct (frame topic); the "consult when stale" half is "Check before acting" |
| frame R60 | adapter › `routing.focus` "Switches" | correct (frame topic) |
| frame R2028b | adapter › `routing.focus` "A label, not authority" | correct (frame topic); "mixed revocations apply immediately" is `routing.owner-messages` "Stops and restrictions" |
| frame R2028a | adapter › `routing.working-mode` "Recommend GOVERNED" | correct |
| planning R775 | adapter › `routing.primary-idea-first` "Using another idea's substance" | placement correct; behaviour is weaker than v1's: v1 dispositions the used packet in the same planning checkpoint, while the draft waits for a follow-up that a "later" sends only at the idea's close (AR-1) |
| planning R155b | adapter › `routing.follow-up-outcomes` "At the close" | correct (roadmap-develop's stop; also `routing.entry-action` "Say it before starting") |
| frame R987 | adapter › `routing.target` "Resolving a reference" | correct ("Always say which target is being used and how to choose another") |
| frame R2164 | adapter › `routing.entry-action` "Entry is not progress" | correct |
| frame R77 | adapter › `routing.working-mode` "OPERATE" | correct |
| frame R2361 | governance-today › v1 spec; design: A6b; current text DR2 | placement correct; its v1 anchor no longer exists at the base (AR-9) |
| frame R1421 | adapter › `routing.target` "Resolving a reference" | correct |
| frame R982 | adapter › as R1421 | correct |
| frame R1417 | adapter › as R1421 | correct |
| frame R71 | adapter › `routing.working-mode` | correct (the whole rule is the guidance) |
| change R5 | adapter › `routing.owner-messages` "Every message"; per-message delivery superseded | correct: the duty survives and the delivery half is superseded |

No sampled row is `adapter` where it should be `governance-today`, or the reverse.

## 3. Drift re-sample

**Mechanical coverage.** All 420 non-drift rows use `T=64424a6f`. The rows cite 49 distinct source files. `git diff --name-only 64424a6f 2a15af7a` intersected with those 49 gives 10 files:

- `osgk-change-execute`, `osgk-change-initiate` and `osgk-roadmap-develop` `SKILL.md`;
- `session-handoff.mjs`;
- `harness-workspaces.md`, `operations-and-handoffs.md` and `review-and-response.md`;
- `templates/agents-block.md`;
- the `governed-work` and `roadmap-development` specs.

These are exactly the 10 files in `drift.md` › "Changed sources that held rows cite (10)", and the counts match (49 cited, 10 changed, 39 unchanged). The focus baseline is also covered: `index.ts` (34 lines changed) and the Pi `README.md` (1 line) appear under "The focus baseline". Each per-file row count in `drift.md` equals the number of held and note-only rows citing that file, once the DR rows are left out (for example, agents-block has 39 citing rows less DR1 to DR3, which is 36).

**Stale rows, independently re-derived.** For the 10 changed files, `present.mjs` checked each citing row's statement at both commits. A row was counted as stale when its statement is found at `64424a6f` (80% of its 6-word windows, or an exact match for short statements) and missing at `2a15af7a`. The result is 12 rows:

| File | Stale rows |
|---|---|
| `harness-workspaces.md` | R274, R2311c, R2311h, R2316, R2320, R2324 |
| `agents-block.md` | R5a, R5b, R9b |
| governed-work spec | R2359, R2361, R2362 |

This is exactly the set in the mapping's "Stale rows and drift" table and in `drift.md`, and each of the 12 rows' locators names its drift. Rows missing at both commits are paraphrases, not drift; examples are R2153a, R2199a, R2028a and R452a.

**Two changed files re-checked** (seed `a6a-s2-drift:`; the same ranking over the 10 files, lowest 2):

- **`.openspec-kit/standards/review-and-response.md`.** The diff has 2 insertions and 2 deletions: the approval flag and the start-recovery sentence. All 7 citing rows are found at both commits. This agrees with `drift.md` (no row affected).
- **`.openspec-kit/bin/session-handoff.mjs`.** The diff has 127 insertions and 34 deletions. Its one row, R2379b, is a paraphrase, with 0 of 11 windows at both commits. The non-change form `start --entry osgk-improvement-capture|osgk-roadmap-develop --target <name>` exists at `2a15af7a`, now with `--approval` in place of `--approval-source … --owner-words … --handoff`. This agrees with `drift.md`: the form exists, its approval arguments changed, and the row's duty stands.

**Unchanged sources sampled** (seed `a6a-s2-unchanged:`; the lowest 8 of the 39, about 1 in 5). All 8 have identical blob hashes at `64424a6f` and `2a15af7a`, and each citing row's statement was read against the file:

| File | Rows found | Note |
|---|---|---|
| `openspec-sync-specs/SKILL.md` | 9/9 | |
| `openspec-update-change/SKILL.md` | 28/29 | R346's statement is the short "§ (intro)" fragment; its text is present |
| `governance/procedures/establish-frame.yaml` | 0/1 (paraphrase) | R352 matches the YAML's content |
| `standards/roadmaps.md` | 3/3 | |
| `config/agent-actions/facts.yaml` | 0/2 (paraphrase) | R340 and R341 paraphrase `target.catalog` and `target.selected` correctly |
| `openspec-ff-change/SKILL.md` | 2/2 | |
| `osgk-improvement-capture/SKILL.md` | 9/9 | |
| `governance/procedures/continue-or-modify-frame.md` | 16/16 | |

The DR rows' new requirement names exist at `2a15af7a`. DR11 cites `agent-action-runtime/spec.md` ("Later requests in a turn receive no injected Governance reminder"), which is the right file.

**Result:** drift is accounted for. No finding.

## 4. Paper replays

Each step names the draft text it uses. Held items (`H-R<n>`) are used where the drafts send the text to them. A step that only a held item carries is marked as such.

### (a) A1c closes with a follow-up sent to an existing idea

**Subject.** Archived change `2026-11-10-draft-complete-workflow` (A1c). The item noticed in it: **no helper inventories and rewrites archive links.** The owner identified an `archive-links` helper as a candidate for the tooling item of the runtime roadmap.

Evidence:

- `openspec/changes/archive/2026-11-10-draft-complete-workflow/evidence.md` §6.1, with the owner's words "i identify it as a helper candidate when we get to that roadmap item";
- `W/conversion/complete/for-owner.md` Q6;
- `W/drafts/complete.mapping.md` O7;
- the complete ledger's row R74a Note.

The item does not belong to A1c's own outcome, which had no helpers ("Helpers: none added", A1c `plan-review.md`). It is useful work the change leaves out.

1. **Noticed and written.** At the Q6 stop the agent writes one `follow-up` entry in A1c's change ledger, which A1c's ordinary route commits (preamble `follow-ups` › "The line", "No approval", "Excluded work"; `change-ledger` › follow-up, template H-R4). The entry reads:
   - `destination: idea action-framework` (the runtime roadmap, an idea with a sequence: `routing.target` › "Target kinds", Adapter A1);
   - `evidence:` the `evidence.md` §6.1 passage and `for-owner.md` Q6;
   - `of: none`, `outcome: none`;
   - line: "Archive links are rewritten as step text; an `archive-links` helper is a candidate for the runtime roadmap's tooling."
2. **Later or now.** The agent says in one sentence that this belongs to the runtime roadmap, not to this change, and asks "later or now?" (preamble `follow-ups` › "Later or now"). The owner's real answer, "ok - but i identify it as a helper candidate when we get to that roadmap item", means later, the default, so the line waits for the close.
3. **Listed at the close.** At `change.complete` › `owner-acceptance`, the open follow-ups are presented in the same ask, each with one recommended outcome. *Send to its target* is the default, so one yes settles the list (`routing.follow-up-outcomes` › "At the close"). **Only held item H-R7 carries this ask.** The drafted `record-completion` text only says that each outcome "is the owner's answer to the list of open follow-ups the agent put to them".
4. **Guard.** `ready-to-archive` checks that every follow-up has an outcome. **Only held item H-R8 carries this guard** (see the closing-rule check below and AR-3).
5. **Recorded.** `record-completion` lists the follow-up with the outcome "sent to its target", naming idea `action-framework` and the link to the line's evidence at the change's archive location (`drafts/complete.md` › `record-completion`, the added paragraph; `routing.follow-up-outcomes` › "Recording an outcome"; H-R4 for the completion entry's sentence and template).
6. **Written to the destination.** The `archived` route's command writes a `follow-up` entry (received) in `action-framework`'s idea ledger, with this change in `from` and the archived evidence link (`routing.follow-up-outcomes` › "Recording an outcome": "A sent line is written to the destination idea's ledger by the closing route's command"; route Information, **held item H-R8**; `idea-ledger` › follow-up, property `from`). The change closes at once (*Send to its target*).
7. **Closing message.** After `integrate` returns, the report gives the follow-ups numbered. This one is listed among those "sent to its target, with the idea it went to" (`drafts/complete.md` Notes, the added sentences).
8. **Surfaced at the destination.** The next action on `action-framework` is `change.propose` for the item that builds `change.complete` (C6), or `idea.propose-sequence` if the sequence is revised first. Either way, its command pastes the line under its own header, with the sending target and the evidence link (preamble `open-items` › "Lines from another target", H-R2). The action takes the line up within its own procedure and approval: here it proposes the helper inside C6's solution. It records "applied" in its review entry's line for the incoming item (`open-items` › "What the action does with one").

**Result: passes on paper, with H-R7 and H-R8 adopted.** Two weaknesses showed:

- After step 8 the ledger definitions disagree on whether the line is still open (AR-5).
- A destination idea that is closed, including one that became a change, never runs an idea action, so a line sent to it never surfaces (AR-8).

### (b) A follow-up whose destination does not exist

**Subject (invented destination, as design D6 allows).** The same A1c follow-up, but the owner answers Q6 with "make it its own idea", so the destination is `new idea "archive-links-helper"` (template H-R4, `destination: new idea "<working name>"`).

1. **Listed at the close.** At acceptance the line is listed with the recommended outcome *send to its target*, to a new idea (H-R7; `routing.follow-up-outcomes` › "At the close").
2. **Recorded.** `record-completion` records it as sent to "the new idea still to be created" (`drafts/complete.md` › `record-completion`; departure D7).
3. **Closing message.** The closing message lists the idea to create first, before the next steps (`drafts/complete.md` Notes).
4. **Created after the archive.** The idea is created in the same session, as the first thing done after the close (`routing.follow-up-outcomes` › "A destination that does not exist"). The steps are:
   - the owner's yes to "send to a new idea" is explicit direction to that destination, so the label is rewritten to `idea archive-links-helper` · `idea.intent` (`routing.focus` › "Switches");
   - the duplicate observation runs first (`routing.target` › "Before creating a target", helper `target-creation-check`);
   - `idea.intent` runs its objective conversation, and the owner approves at `approve-and-pursue-now` with "approve and leave for now";
   - route **left for now** commits the intent and writes the `follow-up` entry (received): the line, `from: change draft-complete-workflow` and the evidence link, as the idea's first open item (`drafts/routing.md` › `idea.intent`, route **left for now**; H-R1). The route ends with no parked state.
5. **Surfaced later.** The idea's next action, `idea.intent` again or `idea.research`, pastes the line (preamble `open-items` › "Lines from another target").

**Result: passes on paper.** One gap remains. If the owner does not approve the new idea in step 4 (they revise without end or abandon it), nothing records anything: the adopted Notes say "Abandoning an idea before anything is written needs no route". The archived change's completion entry still says "still to be created", and the line ends nowhere. Q5's stated risk covers only a session that ends; this is a second case (AR-6, owner question Q8).

### (c) Two overlapping ideas merged, the other closed through the trace table

**Subjects:**

- the improvement `improvements/features/area-based-test-selection` (an idea left at its intent: `routing.target` › "Target kinds");
- the roadmap `roadmaps/test-suite-standards` (an idea with a sequence).

**Why they overlap:**

- Both aim to cut the repeated cost of the full pre-integration suite.
- The packet proposes area selection, reuse of passing results, an area-coverage check and a testing-standard change.
- The roadmap's Item 4 (`predictable-change-checks`) has the outcome "run cheap checks first and the expensive ones once". It also says Item 4 "Absorbs the `area-based-test-selection` improvement if still useful".
- The packet, written before the roadmap, still says "No active roadmap clearly fits".

1. **Routed.** The owner says "fold area-based test selection into the test-suite roadmap". This is a new request (`routing.owner-messages` › "New requests and switches"), and two ideas are touched (`routing.target` › "Existing target first").
2. **Related ideas read and judged.** The ideas' summaries and the sequences' item statuses are read. The two ideas are judged overlapping, and the reason is recorded in the review entry (`routing.primary-idea-first` › "Reading related ideas").
3. **Primary named.** For a merge, the primary is the idea that keeps the content: `test-suite-standards`. The agent says which and why (`routing.primary-idea-first` › "Primary idea first").
4. **Action stated.** The agent states `idea.propose-sequence` and its scope and waits, because the owner named no action (`routing.entry-action` › "Say it before starting"; Adapter A2). The owner says yes, which is explicit direction, and the label is rewritten (`routing.focus` › "Switches").
5. **Content taken.** Item 4 is rewritten to take the packet's content, including its boundary that the fallback is always the full suite. The approval names what was taken, and the evidence is reused by link (`routing.primary-idea-first` › "Using another idea's substance").
6. **The other side.** A follow-up is written in `test-suite-standards`' ledger, addressed to `area-based-test-selection`: "Item 4 took the content at `<commit>`; close with a trace". The agent asks "later or now?" (`routing.primary-idea-first` › "The other sides"; preamble `follow-ups`).
   - **Finding.** With "later", the default, the line waits for the close of `test-suite-standards` (preamble `follow-ups` › "Later or now": "leaves the line for the close"). A sent line is written only "by the closing route's command" (`routing.follow-up-outcomes` › "Recording an outcome"). A sequence idea closes only when it is realized, possibly months later. Until then the absorbed idea stays open with duplicate content, and v1 would have closed it in the same planning checkpoint (planning R775) (AR-1, owner question Q7). The replay continues with "now".
7. **Start now.** The outcome *start now* is recorded as a `follow-up` entry with `of` naming the line. A fresh planner session for `area-based-test-selection` is started by today's helper (`routing.follow-up-outcomes`, *Start now* and "Recording an outcome"; H-A6b-1; Adapter A7).
8. **The closing stop.** In that session `idea.intent` reaches `approve-and-pursue-now`. The idea has committed records, and another idea took its content, so the escape is **route elsewhere** with the trace table (`drafts/routing.md` › `idea.intent`, step text and route; `routing.close-with-a-trace` › "Primary first, then close", "The trace table"; Adapter A4).
9. **The trace table.**

   | Part | Where it now lives |
   |---|---|
   | Objective (run only what a change can affect; reuse a pass for an identical tree) | `test-suite-standards` @ `<commit>`, Item 4 |
   | Boundaries (the fallback is always the full suite) | `test-suite-standards` @ `<commit>`, Item 4 |
   | Done 1 to 4 (areas in the declaration; reuse of passing results; area-coverage check; testing-standard change) | `test-suite-standards` @ `<commit>`, Item 4 |
   | Success 1 (a project can safely run less) | `test-suite-standards` @ `<commit>`, Item 4 |
   | Question 1 (selection against the default branch or the last passing tree?) | **empty** |

   **The empty-cell case.** Item 4 took the parts and not the packet's open questions. The empty cell keeps the idea open, and route elsewhere is not taken (`routing.close-with-a-trace` › "Empty cells"). The owner has two choices. They can approve "dropped, owner approved" for Question 1 at this stop, where the whole table is shown. Or the question goes to `test-suite-standards` as a new follow-up ("later or now?"), and the closing waits until Item 4 holds it.
10. **Other open items.** The packet's "Related change: `skip-suite-for-untested-paths`" is a related target, not an open line, so there are none (`routing.close-with-a-trace` › "Other open items").
11. **Closed.** Once Question 1 lives in Item 4 @ `<commit2>`, route elsewhere writes the disposition entry `absorbed`, naming `test-suite-standards` and the commit, with the trace table. The route's command commits it (`idea.intent` route **route elsewhere** Information; `idea-ledger` › "Disposition entry, added"; H-R5).

**Result: passes on paper only through "now".** The default "later" strands the closing (AR-1). The replay also found three more problems:

- **The trace table has no row for the packet's evidence.** Its "Current understanding and evidence" section (175 s per run, the Dagster precedent) has no row, because the table omits the intent template's "Evidence at hand" heading. The sequence template's "Evidence and constraints", "Simpler alternative considered" and "Revision triggers" have no rows either (AR-4).
- **The disposition entry is written but the route goes on.** Route elsewhere is `Kind: re-route` to `governance.routing`. In this closing case, Adapter A4 would enter the primary's action again, although the primary has already taken the content (AR-7).
- **The two ledger definitions disagree.** Under `open-items` the line is resolved by a later entry. Under the idea-ledger write rule it is still open until a follow-up or disposition entry gives it an outcome (AR-5).

### Closing rule: nothing archives while a follow-up lacks an outcome

- **A change, with the drafted text only: fails.** The sentence "Nothing is archived while a follow-up lacks an outcome: the archived route is not taken" is in `record-completion`, which is step 6, after `archive-change` (step 4) has already moved the change to its archive location in the working tree. If an outcome is missing at step 6, the route left is **blocked**. "After the archive the route's one commit carries the archived state exactly as it is" (`drafts/complete.md`, route **blocked**). So the change is archived, which contradicts the sentence (AR-3).
- **A change, with H-R7 and H-R8 adopted: holds** for every follow-up written before `ready-to-archive`. The ask at acceptance settles the list, and `ready-to-archive` blocks before anything is written. A follow-up first written after that guard, for example one noticed during `archive-change`, still reaches the post-archive case above (AR-3).
- **An idea closed by its escapes: holds.** `idea.intent`'s step text requires "an outcome for every open follow-up" (`drafts/routing.md`). `change.propose` gets the same through H-R6, and `routing.close-with-a-trace` › "Other open items" applies.
- **An idea closed as `became` or `realized`: not carried.** `routing.follow-up-outcomes` › "At the close" says that for an idea "the list is asked at the stop that closes it". But H-R5's template instruction makes the "Other open items" section "not applicable" for became and realized. The idea-ledger write rule gives outcomes only to "a withdrawn, absorbed or superseded entry", and no held item adds the list to `change.propose`'s approve route (became) or to `change.complete`'s realized question. An idea that becomes a change, or a sequence that is realized, closes with its own follow-ups undecided (AR-2).

## 5. Confirmed meaning, part by part

| Outcome part | Judgment | Where, and any departure |
|---|---|---|
| 1. Routing: every held row placed; the `routing.*` rules final | **present** | 433 rows placed (§1); the four adopted rules and `routing.feedback` final; Adapter A1 to A7. No `after-cutover` row (D5). The confirmed "~425" is the line count that D3 reconciles. |
| 2. Follow-ups: line format, one ledger entry, no approval, committed by the route, raised with "later or now?", workers' returns, outside GOVERNED | **present** | preamble `follow-ups`; `follow-up` entry in both ledgers with one template (H-R4); worker returns (H-R9; `review.worker` needs none, with a reason). "Later" sends the line only at the close, which strands the idea-to-idea case (AR-1). |
| 3. `idea.intent` "approve and leave for now": a route that ends after the commit, no parked state | **present** | route **left for now**; H-R1 |
| 4. Follow-up outcomes and the closing rule, in `record-completion`, its closing message and closing an idea | **present, departed in placement, partly absent** | Four outcomes and "send to its target" by default: present. The ask moves to the acceptance stop (D4, Q3), and the new idea is created after the close (D7, Q5); both are disclosed. The closing rule is absent for became and realized ideas (AR-2), and its `record-completion` sentence cannot hold after the archive (AR-3). |
| 5. Related ideas: no action; primary idea first; close with a trace, every part from the template's headings, any empty cell keeps it open | **present, departed** | Both rules, no action (D1). Who closes an idea: the idea's own escapes (D2, Q1). `superseded` added (D6, Q4). The trace table's rows omit four template headings, so "every part … from its template's headings" is not met (AR-4). |
| 6. Focus without a hook: static rules, the label by an `osgk` command, fields by mode, no label = READ-ONLY, admission at each action start, only route commands commit, a switch needs a yes and rewrites the label, no injection, binding or guard, reminder in reserve | **present** | `routing.focus`, `session-label`, `routing.focus-reminder` (held in reserve), `routing.working-mode`. The label has no provenance field (D3, Q2); the confirmed field list has none, so this is no departure. |
| 7. Design-review gaps 1, 4, 5, 6, 9 settled; 2, 7, 8 to A6b; 3, 10 to A4b | **present** | mapping › "Design-review gap settlements" and "Held items for A6b and A4b". The gap 1 cite fix is at `K/docs/roadmap-as-idea.md` lines 5 and 126. `workspace/docs/planning-lead.md` was already marked superseded at the base. |

## 6. Scope

`git diff --name-only 2a15af7a` at `ad8f717c6` lists 37 paths. Every path is inside the design's Effect envelope:

| Area | Paths |
|---|---|
| `C/**` | 27 |
| `W/conversion/routing/**` (README, drift, for-owner, held-rows, progress) | 5 |
| `W/drafts/routing.md`, `W/drafts/routing.mapping.md` | 2 |
| `W/drafts/complete.md` | 1 |
| `W/STATUS.md` | 1 |
| `K/docs/roadmap-as-idea.md` | 1 |

- **No ledger or register change.** `git diff --quiet 2a15af7a -- 'W/conversion/*/ledger.md' W/conversion/drift/register.md` exits 0.
- **No other K change.** In K, only `docs/roadmap-as-idea.md` changed: 2 insertions and 2 deletions, the one cite at its two occurrences (lines 5 and 126), as design D5.6 prescribes. Line 5 now mixes a file-relative path with the K-root-relative `docs/roadmap-model.md`. That is the design's exact text, so it is not a finding.
- **The `drafts/complete.md` edit is within D5.5.** It changes only the `record-completion` text (one paragraph) and the Notes' closing message (three sentences). No step, route, record, field or Ref is added.
- **Workspace checks unchanged.** `node bin/check-mapping.mjs <workflow>` and `--strict`, run from W for all seven ledgers, give output byte-identical to `C/evidence/base/<workflow>.normal.txt` and `.strict.txt`.

**Result:** scope held. No finding.

## Remediation list

| # | Weight | Kind | Finding | Fix and where | Owner decision |
|---|---|---|---|---|---|
| AR-1 | material | judgment | A follow-up raised in an idea's action and answered "later" can be sent only at that idea's close. The preamble's "leaves the line for the close" and `routing.follow-up-outcomes` › "Recording an outcome" ("by the closing route's command") give it no earlier moment. The other side of a merge then waits for the primary's close, which may be the realization of a whole sequence, and the absorbed idea stays open with duplicate content (replay c, step 6). v1 closes it in the same planning checkpoint (planning R775). | `drafts/routing.md`: preamble `follow-ups` › "Later or now", `routing.follow-up-outcomes` › "Recording an outcome" and `routing.primary-idea-first` › "The other sides". Let a follow-up's outcome be settled at the approval stop of the action that wrote it, with the route's command writing a sent line to the destination then; the close lists only what remains. | yes, Q7 |
| AR-2 | material | mechanical | The closing rule is not carried when an idea closes as `became` or `realized`. H-R5 marks "Other open items" "not applicable" for both; the idea-ledger write rule gives outcomes only to withdrawn, absorbed and superseded entries; no held item adds the list to `change.propose`'s approve route or to `change.complete`'s realized question. That contradicts `routing.follow-up-outcomes` › "At the close" and the confirmed "nothing … closes (change or idea)". | `drafts/routing.md` › `idea-ledger` Write rules ("Disposition entry, added"); mapping H-R5 (Other open items required for every closing outcome, the trace only for withdrawn, absorbed and superseded); H-R6 (the list at `approve-meaning` for the approve route); H-R7 (the idea's open follow-ups with the realized question). | no |
| AR-3 | material | judgment | `record-completion`'s sentence "Nothing is archived while a follow-up lacks an outcome: the archived route is not taken" runs at step 6, after `archive-change`. A missing outcome there takes the blocked route, which commits the archived state, the opposite of what the sentence says. A follow-up first written after `ready-to-archive` (H-R8) reaches this case even with the held items adopted. | `drafts/complete.md` › `record-completion`, the added paragraph (within D5.5): say that the outcomes were settled at the acceptance ask (H-R7) and guarded at `ready-to-archive` (H-R8), and that a follow-up first written after the guard takes the blocked route, its outcome being asked at `owner-acceptance` on re-entry, as the archived-change recovery already provides; drop the claim that nothing is archived. Match the mapping's D5.5 table and departure D4. | no |
| AR-4 | material | mechanical | The trace table omits template headings, against the confirmed "every part of the idea from its template's headings": the intent's "Evidence at hand", and the sequence's "Evidence and constraints", "Simpler alternative considered" and "Revision triggers". In replay (c) the packet's evidence has no row. | `drafts/routing.md` › `routing.close-with-a-trace` › "The trace table" (the list) and the template block (H-R5): add the four rows. If "Owner approval" is left out, say why: it is a record, not content. | no |
| AR-5 | material | judgment | Two definitions of an open line. `open-items` counts a received line until "no later entry resolves" it, which a review-entry line saying applied or overtaken does. The idea-ledger write rule keeps it open until "a later follow-up entry [or] disposition entry gives an outcome". A line taken up therefore still blocks the idea's close (`routing.close-with-a-trace` › "Other open items"), or surfaces again. | `drafts/routing.md`: preamble `open-items` › "Lines from another target" and `idea-ledger` Write rules ("An open follow-up is …"); H-R2 and H-R3. Use one definition: a received line is resolved by the review-entry line that records it applied or overtaken, and one left open stays open. | no |
| AR-6 | minor | judgment | A new idea from a sent follow-up that the owner then declines to approve leaves the line recorded nowhere. Nothing is written for an idea abandoned before its first record, and the archived completion entry still says "still to be created". | `routing.follow-up-outcomes` › "A destination that does not exist", departure D7 and for-owner Q5; the choice is the owner's. | yes, Q8 |
| AR-7 | minor | judgment | In the closing case, `idea.intent`'s route elsewhere (`Kind: re-route` to `governance.routing`) re-enters routing, and Adapter A4 would enter the primary's action again although it has already taken the content. | `drafts/routing.md` › Adapter A4 and `idea.intent` Notes: in the closing case, routing reports the close and enters nothing. Mirror this in H-R6 for `change.propose`. | no |
| AR-8 | minor | judgment | A line sent to a closed idea, including one that became a change, never surfaces: a closed idea admits no action (`routing.entry-action` › "Latest admitted action"), and change actions do not read the idea ledger. | `routing.follow-up-outcomes` › *Send to its target*: the destination is an open idea; for a closed one, use the successor named in its disposition, or a new idea. | no |
| AR-9 | minor | mechanical | Three locators are imprecise. R2153a names only `routing.working-mode`; its "GOVERNED resumes the admitted current workflow" is `routing.entry-action` › "Entry is not progress". R74b does not name `framework.md` `open-items` (the derived lines), which carries its used-packet drift check. R2361's v1 anchor ("Direct launches name the workspace and verify the cwd") no longer exists at `2a15af7a`; the current requirement is "Every session launches through the helper" (DR2). | `held-rows.md` Locator cells of the three rows, and the mapping's grouped view if it changes. | no |

Totals:

- 9 findings: 5 material (AR-1 to AR-5) and 4 minor.
- 5 judgment and 4 mechanical.
- 2 need an owner decision (AR-1, Q7; AR-6, Q8).

Coverage, drift and scope have no finding, and no owner word was changed. Under design D8, the list is non-empty, so R1 runs.

## Audit after CR-R2

Sitting S2r for change `design-routing-follow-ups-and-focus` (design D6, "S2r", and D9). Written by the auditor (Claude Opus 5.5, high, fresh work session) on 2026-11-16. The auditor took no part in R2 and fixed nothing. Every finding is in the remediation list at the end of this section.

What was audited, at `a3928e523` (R2's commit `16fb2afd5`, `R2 redraft`, plus the orchestrator's records for task 8.2):

- `drafts/routing.md`, `drafts/routing.mapping.md` and `drafts/complete.md`;
- `conversion/routing/held-rows.md`, `for-owner.md` and `progress.md`, and `W/STATUS.md`.

The audit compared them with the change's `design.md` (D6 and D9, with its clause table and surface list), `confirmed-meaning.md`, `plan-review.md` ("Owner answers to O-a to O-e"), `findings.md` (CR6, CR7, FI3 and FI4), `C/live-check/apparatus/run-3/rules.md`, `drafts/review.md` (the review disposition entry) and the real targets named in the replays. K was read only.

Scripts are change-local apparatus, kept outside the repository (`~/.cache/osgk-work/s2-audit/` and `~/.cache/osgk-work/s2r-audit/`).

### 1. D9 coverage

Each item of D9 against the drafts: **present**, **absent** or **departed**.

| D9 item | Judgment | Where it is drafted |
|---|---|---|
| 1. One line, by reference; the send outcome, received copy, route-command write, `from` and `sent` removed | present | preamble `follow-ups` › "The line", "By reference"; `idea-ledger` and `change-ledger` › Write rules ("The line stays in this ledger: nothing is copied"); the follow-up template (`outcome` has no `sent`, no `from` property); mapping H-R3, H-R4, D11 |
| 2. Decided once; "later" is the decision; the six `outcome` values; a decision before a close is a `follow-up` entry naming the line in `of`, one at a close is in the closing entry | present, one gap | preamble `follow-ups` › "Later or now", "Decided once"; `routing.follow-up-outcomes` › "The decisions", "Later or now", "At each approval stop", "Recording a decision", "Where it is written". Gap: what a "later" on a line naming a new idea records is not stated (AR2-4) |
| 3. Found at the destination: fact `follow-ups-for`; what it reads and returns; identity; `open-items` is the paste; workers do not read it; input to verify; `review.dispose` for an executing change's plan; the `change.complete` guard; the sender not updated | present, two gaps | fact `follow-ups-for` (all paragraphs); preamble `open-items` (five paragraphs); `routing.follow-up-outcomes` › "The closing rule", "At the destination"; H-R2, H-R8, H-R13, H-R15. Gaps: a line routed to `review.dispose` has no record that resolves it (AR2-2); two loose phrases in the fact (AR2-3) |
| 4. Closed destinations follow; orphaned lines are cleanup, found by the ordinary read, listed at the stop, answered `adopted` or `dropped`; the wider protocol is a held line | present, one inconsistency | `routing.follow-up-outcomes` › "Closed destinations", "Orphaned lines", "A cleanup answer"; fact › "Closed destinations", "Orphaned lines"; preamble `open-items` › "Orphaned lines"; mapping H-L1. Inconsistency: a line followed to a *change* that took the content (AR2-1). Which stops list orphaned lines is stated only in the mapping and the sheet (AR2-5) |
| 5. New idea: "create idea X for these?" at the closing stop; yes creates through "approve and leave for now"; no is a drop; a declined intent orphans the lines | present | `routing.follow-up-outcomes` › "New idea"; `idea.intent` step 5 and Notes; H-R1, H-R7; mapping D7 |
| 6. At a close: the closing rule; the closing entry records each decision; received lines applied, followed or dropped | present | `routing.close-with-a-trace` › "Other open items" and the template's "## Other open items"; `routing.follow-up-outcomes` › "The closing rule", "At the close"; `idea-ledger` › "Disposition entry, added"; H-R4 to H-R8 |
| 7. Change destinations | present | preamble `follow-ups` › "The line"; template `destination: … \| change <name>`; H-R10's carriers |
| 8. Common purpose, in the owner's order, with the cost; moving an active change not designed; text in the preamble, applying inside actions | present, one gap | preamble `follow-ups` › "Common purpose" (steps 1 to 3); mapping H-X2, O12; for-owner N9. Gap: step 1 assumes the idea being worked on has a ledger (AR2-7) |
| 9. OPERATE and outside GOVERNED; no ledger outside a target; no line crosses repositories | present | preamble `follow-ups` › "Outside GOVERNED", "In OPERATE", "Another repository"; `idea.intent` Notes; mapping H-X1 |
| 10. Footer not designed; Q11 and one held item naming three mechanisms | present | for-owner Q11; mapping H-A6b-7, O11. The evidence is stated as D9 states it (6/6 DIRECT, three with the reminder; M4) |
| 11. Preserved: byte-identical always-on text; outcome 2's format, "later or now?", outcome 3, the trace table and empty-cell rule, outcomes 1, 6 and 7, every placement, the live result | present | part 5 below (identical); R2 changed no Statement it lists; the trace table's rows and "Empty cells" are unchanged by R2's diff; `held-rows.md` is not in R2's commit, and its 433 placements are as before (part 4) |

**Each listed surface.** Every surface in D9's list was rewritten, and each now reads in D9's terms:

- `drafts/routing.md`: the preamble `follow-ups` (with "Common purpose") and `open-items`; `idea.intent`'s changed elements; `routing.primary-idea-first` › Intent (CR4's pointer clause replaced: "nothing is written into the other idea"); `routing.close-with-a-trace` › "Primary first, then close", "Other open items" and the template; `routing.follow-up-outcomes`, whole; both ledgers' write rules, entries and template; the fact `follow-ups-for`; the line-3 provenance. All present.
- `drafts/routing.mapping.md`: H-R1 to H-R8, H-R13 and H-R14 are marked "Revised by R2"; departures D4, D7, D8 and D10 carry "Changed by CR-R2"; "Confirmed meaning, part by part", row 4; gap settlements 5 and 6; the opening paragraph names E1's, CR-R1's and R2's updates, and O10 exists (CR6). The five new held items are present: H-A1d-1, H-A6b-7, H-X1, H-X2 (with O12) and H-L1. H-R15 adds the fact.
- `drafts/complete.md`: the `record-completion` paragraph and the closing message no longer say "sent to its target". The diff against the merge base is still the two D5.5 passages.
- `for-owner.md`: Q3 and Q5 are marked "Changed by CR-R2", Q7 "Answered (CR-R2 decision 2)" and Q8 "Settled (CR-R2)", with their numbers kept. Q11 is new. The CR-R2 section and N9 to N12 are present. CR7's Q10 bullet now says no rerun follows. FI3's three stale sentences are gone: the S3r2 section is corrected by the closing bullet of "Live check outcome (after 3r2)", "Q10 came from this run. 'What you are asked' lists it", and N7 now reads "The live check has decided".
- `progress.md` and `W/STATUS.md`: R2's section and the "State after CR-R2 and R2" block are present.
- `held-rows.md`: no locator cited a rewritten lead phrase that is now gone. The two locators into the rewritten rule (`routing.follow-up-outcomes` › "At the close") still resolve. No change was needed, and none was made.

**Trace of the send mechanism.** None remains in rule text. A search of the three drafts and the sheet for "send", "sent", "received", "copy" and `from` finds only these:

- statements that nothing is copied (`drafts/routing.md` lines 3, 24, 396, 513 and 525);
- history saying the send was removed (the Kit sources at line 444, mapping D8, D11, row 4 of "Confirmed meaning, part by part", and the D5.5 table);
- "the lines it received", which is D9 item 6's own wording for lines addressed to an idea;
- the unrelated "sent to `review.dispose`" (Adapter A3, feedback) and "send it to research" (`idea.intent`'s adopted Purpose);
- the sheet's history at lines 75, 172 and 233.

The one sentence that once described a copy, `routing.primary-idea-first` › "The other sides": "when the line reaches it (preamble `open-items`)", is always-on and byte-identical. It now reads as "when that idea's next action reads it", and for-owner line 44 records that reading. With the fact, the reading holds: `open-items` is where the line is pasted (D9 item 3, "`open-items` is the paste").

### 2. Paper replays on real subjects

Each step names the draft text it uses. Held items are used where the drafts send the text to them, and a step only a held item carries says so. Where a line's wording or an owner's answer is not on record, the step says so and marks it *(constructed)*. The targets, their states and their dates are real.

#### (a) A1c closes with a line decided *for its destination*

**Subject.** The archived change `2026-11-10-draft-complete-workflow` (A1c). The item noticed in it: **no helper inventories and rewrites archive links.** This is the item S2 used.

The evidence is on record:

- A1c's `evidence.md` (the owner's answers, line 408): Q6 ok, "i identify it as a helper candidate when we get to that roadmap item";
- `W/conversion/complete/for-owner.md` line 46: "The link-helper candidate (Q6, T4) stays for the helper roadmap item".

Its destination is the existing idea `action-framework`, the runtime roadmap. That roadmap's item C6 builds `change.complete`.

1. **Written.** At the Q6 stop, A1c's action writes one `follow-up` entry in A1c's change ledger, and the action's ordinary route commits it. The entry reads:
   - `destination: idea action-framework`;
   - `evidence:` A1c's `evidence.md`, the Q6 answer;
   - `of: none`, `outcome: none`;
   - the line: "Archive links are rewritten as step text; an `archive-links` helper is a candidate for the runtime roadmap's tooling."

   Rules: preamble `follow-ups` › "The line", "No approval", "Excluded work"; `change-ledger` › Write rules; the follow-up template (H-R4).
2. **Later or now.** The agent says in one sentence that the item belongs to the runtime roadmap and asks "later or now?" (preamble `follow-ups` › "Later or now"). The owner's real answer, "ok - but i identify it as a helper candidate when we get to that roadmap item", is "later". The destination exists, so "later" is *for its destination* (`routing.follow-up-outcomes` › "Later or now", "The decisions").
3. **Decision recorded.** It is made before the close, so it is a second `follow-up` entry. That entry has `of: change draft-complete-workflow, entry <n>`, `outcome: destination`, and repeats the destination and evidence. The same route commits it (`routing.follow-up-outcomes` › "Recording a decision", "Where it is written"; idea-ledger Write rules, which the change ledger's Write rules adopt).
4. **Findable at once.** While A1c is still on its change branch, the fact already returns the line for `action-framework`. The fact reads unmerged change branches, and the line is decided by an entry that names it in `of` with `destination` (fact › "Inputs", "What it returns").
5. **The close.** At `change.complete` › `owner-acceptance` the line is not listed, because a decided line is not listed again (`routing.follow-up-outcomes` › "At the close"; H-R7). `ready-to-archive` finds every line the change wrote decided (H-R8, held). `record-completion` writes nothing for it, because the line "keeps the entry that recorded it" (`drafts/complete.md` › `record-completion`, the added paragraph). The closing message lists it among "each line left for its destination, with the idea or change whose next action will find it" (`drafts/complete.md` Notes).
6. **Found at the destination.** The next action on `action-framework` is `change.propose` for item C6, or `idea.propose-sequence` if the sequence is revised first. Either way, its command observes `follow-ups-for idea action-framework` at the start. The fact reads A1c's ledger at its archive location. Identity is "change `draft-complete-workflow`, entry <n>", which the archive does not change. The command pastes the line under its own header, with the writer and the evidence link (fact › "Identity", "Who reads it"; preamble `open-items` › "Lines addressed to this target"; H-R2, H-R13).
7. **Disposition at the destination.** The action takes the line as input to verify, under its own procedure and approval. Here it proposes the helper inside C6's solution. Its review entry's line for the incoming item names the line in `of` and records "applied" (preamble `open-items` › "What the action does with one"). The fact no longer returns the line (fact › "Later entries"). A1c's ledger is not touched (`routing.follow-up-outcomes` › "At the destination").

**Result: passes on paper.** AR-5 and AR-8 of the first audit are closed:

- AR-5 is closed because the fact holds the one definition of an open line.
- AR-8 is closed because a line to a closed idea now follows its disposition.

One weakness showed. The evidence field names a file inside the change folder, and the archive moves that folder. The line's identity survives the archive, but nothing says how the evidence path is read afterwards (AR2-6). The weakness is real here: the line is about archive links.

#### (a2) A line addressed to an active change

**Subject.** The sender is the archived change `2026-11-16-poll-long-running-isolated-reviews`, closed at `77e3815ef`. That commit synced a new requirement into `openspec/specs/governed-review/spec.md`: "A running local review is polled until it ends". The destination is this change, `design-routing-follow-ups-and-focus`, which was then executing.

**Why it fits.** The effect is real:

- The requirement is in no conversion ledger, so after the owner's merge of `main` (decision 6, `ddc0fc688`) `check-mapping` frame and review each report one problem more than this change's base files (`progress.md`, R2 "Checks").
- That falsifies the design's Evidence and Acceptance Plan row "Workspace checks: output unchanged against the base counts".
- The line is *(constructed)*: the poll change did not record it, and R2 found the effect itself. It reads: "governed-review gains 'A running local review is polled until it ends'; no conversion ledger holds it, so `check-mapping` frame and review report one more problem than an active conversion change's base files."

1. **Written and decided at the close.** The poll change's agent notices this at its acceptance stop and writes the line. Its destination is `change design-routing-follow-ups-and-focus`, which is an existing change (preamble `follow-ups` › "The line"). It asks "later or now?". The owner says "later" *(constructed)*, which is *for its destination*. The decision is made at a close, so it is recorded in the completion entry (`routing.follow-up-outcomes` › "Where it is written"; `drafts/complete.md` › `record-completion`; H-R4's completion template).
2. **The sender closes at once.** Its own line is decided, so its guard passes (H-R8), and it archives. Its closing message lists the line with the change that will find it (`drafts/complete.md` Notes).
3. **Found.** This change's next action, `change.execute` resuming at task 8.x, observes `follow-ups-for change design-routing-follow-ups-and-focus` at its start. The line is returned because the completion entry of the target that wrote it decides it (fact › "What it returns"). It is pasted under its own header. The workers of this execution, such as R2, are not shown it, and the launching action passes them what they need (fact › "Who reads it"; `open-items` › "Lines addressed to this target").
4. **It touches the plan.** It changes the Evidence and Acceptance Plan, so `change.execute` does not take it up. It keeps the line as an open line of a review entry that names the line and its writer. The line goes to `review.dispose`, and execution continues with what it does not touch (`open-items` › "In an executing change"; `routing.feedback` › "During execution").
5. **Disposed.** `review.dispose` verifies the line and, for example, narrows it. The Evidence Plan row would then read "unchanged, except one requirement from the merge of `main`", and the correction is routed by its correct-plan route. Its review disposition entry records "narrowed", with the reason, class and reach (`drafts/review.md`, "Review disposition entry").
   - **Finding.** No rule says that this disposition resolves the follow-up line. The fact takes a line out only for these records (fact › "Later entries"):
     - applied or overtaken, in a review entry's line;
     - `dropped` or `adopted`, in a `follow-up` entry;
     - applied or dropped, in a disposition entry.

     `review.dispose` writes "accepted, narrowed or rejected" in a *review disposition* entry. The line therefore stays returned:
     - the next action's start pastes it again;
     - "In an executing change" sends it to `review.dispose` again (AR2-2).
6. **The guard.** At `change.complete` the line is still returned. `owner-acceptance` lists it as "addressed to the change and still open" (H-R7). The owner must drop it in their words or not accept the delivery. Only then does `ready-to-archive` pass (H-R8; `routing.follow-up-outcomes` › "The closing rule", "At the close › A change").

**Result: the guard holds, but resolution fails.** Nothing archives with the line open. That holds only because the owner is asked again about a line `review.dispose` has already settled, and in the meantime the line loops back to `review.dispose` (AR2-2).

#### (b) A line that names a new idea

**Subject.** This change's own held line H-L1, "a wider cleanup protocol", addressed to the new idea "cleanup protocol for leftovers" (mapping H-L1). Today it is held in the mapping, because this change runs under today's kit. The replay treats it as a `follow-up` entry in this change's ledger.

1. **Written.** The entry reads:
   - `destination: new idea "cleanup protocol for leftovers"`;
   - `evidence:` `plan-review.md`, "Owner answers to O-a to O-e" (O-b), and design D9 item 4;
   - `of: none`, `outcome: none`.

   Rules: preamble `follow-ups` › "The line"; template H-R4.
2. **Later or now.** The owner's O-b words are on record: "orphaned follow-ups should be part of like a cleanup protocol, just like … dead branches … They can just be identified and disposed". The planner's reading puts the wider protocol outside this change, "settled at Change Complete". That is "later", which for a new idea means *create idea*, asked at the close (preamble `follow-ups` › "Later or now"; `routing.follow-up-outcomes` › "Later or now").
   - **Gap.** No draft says what is recorded now. No `outcome` value fits a *create idea* not yet asked. `created` would be wrong: the fact would report the line orphaned at once ("a line recorded `created` that no idea's intent links"). R2's judgment 1 says the line stays `none`, but `progress.md` is the only place that says so (AR2-4).
3. **Not listed earlier.** The intermediate stops list only lines "whose destination exists" (`routing.follow-up-outcomes` › "At each approval stop"). A change has its list at the acceptance stop.
4. **Asked at the close.** With the acceptance, the agent asks "create idea 'cleanup protocol for leftovers' for this?" (`routing.follow-up-outcomes` › "New idea", "At the close › A change"; held item H-R7).
   - **Yes.**
     - `record-completion` records *create idea* with the working name, which is `created` (`drafts/complete.md` › `record-completion`; "Recording a decision"; H-R4).
     - `ready-to-archive` passes, because a `created` line is decided (H-R8).
     - The closing message lists the new idea first (`drafts/complete.md` Notes).
     - In the same session the agent runs the duplicate observation (`routing.target` › "Before creating a target"). The owner's yes is explicit direction, so the label is rewritten (`routing.focus` › "Switches").
     - `idea.intent` ends at "approve and leave for now". Its `write-intent` step links the line in the intent's Evidence at hand by "change `design-routing-follow-ups-and-focus`, entry <n>" (`idea.intent` step 5; H-R1 template line).
     - Route **left for now** commits the intent and writes nothing for the line in the new idea's ledger (`idea.intent` Notes).
     - The fact neither returns the line nor reports it orphaned, because an intent links it (fact › "Orphaned lines").
   - **No** *(constructed)*. The answer is a drop in the owner's words, recorded in the completion entry (`routing.follow-up-outcomes` › "New idea"; "Recording a decision": `dropped`). The fact never returns the line.
   - **Yes, then a declined intent** *(constructed)*.
     - At `idea.intent` the owner withdraws before anything is written, so nothing is created (adopted Notes: "Abandoning an idea before anything is written needs no route").
     - The line is `created`, and no intent links it, so it is orphaned (`idea.intent` Notes; `routing.follow-up-outcomes` › "New idea"; fact › "Orphaned lines").
     - The next action anywhere in the repository lists it as cleanup, as in (d).

**Result: passes on paper, with one gap (AR2-4).** One observation needs no item. Between the closing commit and the intent's commit the `created` line also reads as orphaned. An action that starts in another session in that interval would list it for cleanup. The owner answers that list, so the risk is small.

#### (c) Two overlapping ideas merged, the other closed through the trace table

**Subjects:**

- the improvement `improvements/features/area-based-test-selection`, an idea left at its intent (`routing.target` › "Target kinds");
- the roadmap `roadmaps/test-suite-standards`, an idea with a sequence.

**Why they overlap, at HEAD.** The roadmap has changed since S2. Its Item 4 no longer "absorbs" the packet. The overlap is now:

- The roadmap's "Deferred" section names the packet: it "is decided after Item 3c, from its measurements, leaning towards running the whole change lane if it fits 120 s".
- Item 3a2, "run each tree once" (`d22e704e9`), reuses the practice archive's pass at the final gate. That is a narrower form of the packet's part 2, "Reuse of passing results".
- Both aim to cut repeated full runs of the check. The packet still says "No active roadmap clearly fits".
- A real line also exists for the packet *(its wording constructed)*. Archived change `2026-11-15-test-rules` measured the lane at about 12 s, against the packet's 175 s (`evidence.md`, lines 74 and 103). Its close decides that line *for its destination*, `idea area-based-test-selection`.

1. **The request.** The owner returns to the packet: "fold area-based test selection into the test-suite roadmap" *(constructed)*. The request names `area-based-test-selection`, so `idea.intent` is entered on it (`routing.owner-messages` › "New requests and switches"; `routing.target` › "Existing target first"; `routing.entry-action` › "Say it before starting").
2. **Related ideas read.** The agent reads every idea's summary and each sequence's item status. It judges the two ideas overlapping and records why (`routing.primary-idea-first` › "Reading related ideas").
3. **Common purpose, step 1.** The agent recommends one idea with a sequence and names the cost: one trace table. It chooses the roadmap, `test-suite-standards`, which is not the idea being worked on. It writes a line addressed to `test-suite-standards`: "`area-based-test-selection` is to be merged into it". It asks at once to switch. The owner's yes to the recommendation is that line's decision, *for its destination*.
   - `idea.intent` leaves by **route elsewhere** before any content has moved. The route writes no disposition, and its route commits the line and the decision. The idea already has committed records, so it has a ledger.

   Rules: preamble `follow-ups` › "Common purpose" step 1, "A standing record"; `idea.intent` route **route elsewhere** Information ("nothing when … the content has not moved yet").
4. **The primary's action.** On the yes, the label is rewritten (`routing.focus` › "Switches"). `routing.primary-idea-first` enters `idea.propose-sequence` on `test-suite-standards`, the idea that keeps the content (`routing.primary-idea-first` › "Primary idea first"; Adapter A4).
   - Its start reads the line through the fact ("Common purpose" step 2).
   - It moves the packet's content into the "Deferred" section and Item 3a2 at `<c1>`, and the approval names what was taken. Evidence is reused by link (`routing.primary-idea-first` › "Using another idea's substance").
   - It writes the other side as a line addressed to `area-based-test-selection`: "content taken at `<c1>`; close with a trace". It asks "later or now?", and the owner answers "later", which is *for its destination* (`routing.primary-idea-first` › "The other sides"; `routing.close-with-a-trace` › "Primary first, then close").
   - It records the incoming line "applied" in its review entry (`open-items` › "What the action does with one").
   - `approve-sequence` lists any undecided lines and orphaned lines (H-R14).
   - Once its route has committed the content and the decision, the agent offers `area-based-test-selection`'s action as the next step (`routing.close-with-a-trace` › "Primary first, then close").
5. **The closing action.** `idea.intent` on `area-based-test-selection` starts, and the fact returns two lines addressed to it:
   - (i) from `test-suite-standards`: "close with a trace";
   - (ii) from change `test-rules`: "the lane is about 12 s".
6. **The trace table** (`routing.close-with-a-trace` › "The trace table", "Empty cells"; template H-R5). The packet is mapped to the intent template's headings. It has no research reports and no sequence, so it gets no rows for them.

   | Part | Where it now lives |
   |---|---|
   | Objective (run only what a change can affect; reuse a pass for an identical tree) | `test-suite-standards` @ `<c1>`, "Deferred" |
   | Boundaries (the fallback is always the full suite) | `test-suite-standards` @ `<c1>`, "Deferred" |
   | Done 1: optional areas in the declaration | `test-suite-standards` @ `<c1>`, "Deferred" |
   | Done 2: reuse of passing results | `test-suite-standards` @ `<c1>`, Item 3a2 (practice archive to final gate) and "Deferred" (the rest) |
   | Done 3: area-coverage check | `test-suite-standards` @ `<c1>`, "Deferred" |
   | Done 4: testing-standard change (a small file-level catalog) | `test-suite-standards` @ `<c1>`, "Deferred" |
   | Success 1: a project can safely run less | `test-suite-standards` @ `<c1>`, "Deferred" |
   | Question 1: diff against the default branch or against the last passing tree? | **empty** |
   | Question 2: where reuse records are stored and cleaned up | `test-suite-standards` @ `d22e704e9`, Item 3a2 ("The practice archive keeps the file listing of the tree it checked") |
   | Question 3: how the record reports a reused pass | `test-suite-standards` @ `d22e704e9`, Item 3a2 ("The record says 'reused from' the practice tree") |
   | Evidence at hand (175 s per run; the Dagster ETL precedent) | `test-suite-standards` @ `<c1>`, "Deferred", by link |

   **The empty-cell case.** "Deferred" took the parts but not Question 1. The empty cell keeps the idea open, and route elsewhere is not taken (`routing.close-with-a-trace` › "Empty cells"). The owner has two choices:
   - approve "dropped, owner approved" for Question 1 at this stop, where the whole table is shown;
   - send the question to the roadmap as a new line ("later or now?"). This idea's line is then decided, so the closing rule does not hold the close. The empty cell does hold it until the roadmap's action has taken the question at `<c2>`.

   The replay continues with the second choice.
7. **Other open items.** No line this idea wrote is undecided. The new line in step 6 is decided, and so is the step 3 line, which was applied there. The two lines it received are recorded in the disposition entry's "## Other open items", each named by the target that wrote it and its entry:
   - (i) **applied**, because the close itself carries it out;
   - (ii) **followed**, to `test-suite-standards`, as every remaining line is when the idea is absorbed.

   Rules: `routing.close-with-a-trace` › "Other open items"; the template's "## Other open items"; `idea-ledger` › "Disposition entry, added"; D9 item 6. **This is where FI4's "applied" is recorded:** in the closing idea's disposition entry, not in a received copy.
8. **Closed.** Route elsewhere writes the disposition entry `absorbed`. It names `test-suite-standards` and `<c2>` and carries the trace table and the other open items. The route's command commits it, routing reports the close, and no action is entered (`idea.intent` route **route elsewhere** Information and Notes; Adapter A4).
9. **What the fact does next.**
   - Line (i) is no longer returned: it is applied in a disposition entry (fact › "Later entries").
   - Line (ii) is returned for `test-suite-standards`, because the disposition records it as followed (fact › "Closed destinations").
   - Any later line that names `area-based-test-selection` follows the `absorbed` disposition to the roadmap.

**Result: passes on paper.** The empty cell works, and received lines are recorded where FI4 asked. Two gaps showed in the variants:

- **The absorber is a change.** Had the content gone to an existing change, for example through `change.propose`'s route elsewhere, line (ii) would be recorded "followed (the target it follows to)", naming a change, which `routing.close-with-a-trace` › "Other open items" allows. The fact's "Closed destinations", however, returns a followed line only "for the idea that took the content". Such a line is neither returned nor orphaned (AR2-1).
- **The idea has no records yet.** Had the owner raised the merge in a brand-new idea's `idea.intent`, before its intent was written, step 3 could not write its line: that idea has no ledger, and the adopted route elsewhere "commits nothing then" (AR2-7).

#### (d) A line whose destination has closed

**Subjects.** Three real closed ideas and one active idea, each with a line *(its wording constructed)* that a real archived change could have decided *for its destination* at its close:

- **Absorbed, followed.** The line comes from `2026-10-17-isolate-direct-side-work`, whose packet scan at `7b83bbb5` names `session-provenance-graph`: "DIRECT side work leaves no session lineage". It names `idea session-provenance-graph`. That idea was absorbed on 2026-10-16: "Item 2 adopts it whole" into `owner-configured-models-toward-automated-lifecycle-handoffs` (its `disposition.md`). The line was written after the absorption, which its sender did not know.
- **Withdrawn, orphaned.** The line comes from `2026-10-23-scope-handoffs-and-number-sessions`, whose scan names the Windows packet: "numbered session titles lengthen Windows worktree paths". It names `idea windows-paseo-workspaces-and-session-handoffs`, which the owner withdrew on 2026-10-28 ("the windows handoffs proposal can be withdrawn").
- **Through two closes, orphaned.** The line comes from `2026-10-10-confirm-governed-frame`, whose evidence target lists name the packet: "the Luna trial bears on when a cheaper executor is safe". It names `idea evaluate-luna-change-execution`.
  - On 2026-10-15 that idea was superseded by one idea, `cli-agent-actions`.
  - On 2026-10-28 `cli-agent-actions` was superseded by two: the conversion roadmap "followed by the `action-framework` runtime roadmap" (its "Superseded disposition").

1. **Followed.** The absorbed destination passed its content to one idea, so the fact returns the first line for `owner-configured-models-toward-automated-lifecycle-handoffs`. The disposition entries are followed on each read, and no line is rewritten (fact › "Closed destinations"; `routing.follow-up-outcomes` › "Closed destinations"). That roadmap's next action pastes it, and it is treated as in (a).
2. **Orphaned.** The fact follows the Luna line once, to `cli-agent-actions`. That idea is superseded by several ideas, so the line is orphaned. The Windows line names a withdrawn idea, so it is orphaned too (fact › "Orphaned lines", "through as many closes as there are"; `routing.follow-up-outcomes` › "Orphaned lines").
3. **Identified as cleanup.** The next action is `idea.intent` on `improvements/features/cross-platform-line-endings`, which is active and is named as related in the Windows disposition. Its start makes the ordinary read, with no separate scan. Beside the lines for its own target, the read returns both orphaned lines, each with its reason. The command pastes them under a second header, and they are not input to this action (fact › "Orphaned lines"; `open-items` › "Orphaned lines").
4. **Listed at the stop.** `approve-and-pursue-now` lists them with its question. Each has a recommendation, adopt it into this target or drop it (`idea.intent` step 4; H-R1; `routing.follow-up-outcomes` › "Orphaned lines").
   - Windows line: **drop**. The owner withdrew Windows work, and this packet is about line endings, not paths.
   - Luna line: its home is the runtime roadmap (`execute.worker`, the cheap-executor experiment), not this idea. The rule offers only adopt or drop, so the agent cannot recommend leaving it.
5. **The owner's answers** *(constructed)*.
   - On the Windows line: "drop it, no Windows work". The answer is recorded as a `follow-up` entry in `cross-platform-line-endings`' ledger, committed by the action's route. The entry repeats the destination and evidence and carries:
     - `of: change scope-handoffs-and-number-sessions, entry <n>`;
     - `outcome: dropped`;
     - the owner's words.

     Rules: `routing.follow-up-outcomes` › "A cleanup answer"; `idea-ledger` Write rules ("For an orphaned line it is `adopted`, or `dropped` with the owner's words"); preamble `follow-ups` › "A standing record".
   - On the Luna line: "leave it". Nothing is written, and it is listed again (`routing.follow-up-outcomes` › "Orphaned lines").
6. **Skipped.** The fact no longer returns the Windows line (fact › "Orphaned lines": "not returned again"; "Later entries": `dropped` in a `follow-up` entry).
7. **Adopted later.** At the next action on `action-framework`, `approve-sequence` lists the Luna line with "adopt" (H-R14). On the owner's yes, a `follow-up` entry in `action-framework`'s ledger records it. The entry has:
   - `destination: idea action-framework`;
   - `of: change confirm-governed-frame, entry <n>`;
   - `outcome: adopted`.

   The fact skips the orphaned line and returns the adopting entry for `action-framework` as a line addressed to it. It is returned until a later entry there names it (fact › "Later entries"; `routing.follow-up-outcomes` › "A cleanup answer"; template: "an `adopted` entry names this target as its destination").

**Result: passes on paper.** One limit is already disclosed: a line whose right home is a third target can only be left, and it repeats at every listing stop until an action on that target adopts it. This is the cost that mapping D11, for-owner N11 and H-L1 already state, so it is not a new item.

The variant in (c) applies here too. A destination idea absorbed by a *change* is in neither the followed list nor the orphaned list (AR2-1).

#### (e) The destination drops a line

**Subject.** The A1c line of (a), with a different ending at `action-framework`.

1. **Found.** As in (a), steps 1 to 6.
2. **Not applied.** The action verifies the line and does not take it up. The agent recommends dropping it, and the owner says "drop it; C6 names its own helpers" *(constructed)*. Dropping needs the owner's yes, in their words (`open-items` › "What the action does with one").
3. **Recorded.** A `follow-up` entry in `action-framework`'s idea ledger records the drop. It repeats the destination and evidence and carries:
   - `of: change draft-complete-workflow, entry <n>`;
   - `outcome: dropped`;
   - the owner's words.

   Rules: `idea-ledger` Write rules ("For a line addressed to this idea it is `dropped` with the owner's words"); template H-R4; `routing.follow-up-outcomes` › "Recording a decision". The action's route commits it.
4. **Skipped, sender untouched.** The fact no longer returns the line (fact › "Later entries"). A1c's archived ledger still records only *for its destination* (`routing.follow-up-outcomes` › "At the destination").
5. **Without the owner's yes.** The action can only leave the line open in its review entry. That removes nothing, and the line is pasted at the next action (`open-items` › "What the action does with one"; fact › "Later entries").

**Result: passes on paper.**

### 3. The closing rule

The checks are against D9's decisions. A line counts as decided when it is `destination`, `started`, `created` or `dropped`.

- **A change, for the lines it wrote: holds with H-R7 and H-R8.**
  - The acceptance stop lists only undecided lines and asks "create idea X for these?".
  - `ready-to-archive` blocks before anything is written (H-R8).
  - A line first written after that guard takes the blocked route, and its decision is asked on re-entry. The drafted `record-completion` paragraph says this, which closes S2's AR-3.
- **A change, for lines addressed to it: holds, with AR2-2.**
  - The guard reads the fact: "no line addressed to the change … is still open" (H-R8; "The closing rule").
  - Any such line is listed at acceptance for the owner (H-R7).
  - A line routed through `review.dispose` is never resolved by that route, so it reaches the acceptance list again (replay a2).
  - A line that another target decides for this change *after* `ready-to-archive` does not stop the archive. It becomes orphaned ("an archived change") and is cleaned up as D9 item 4 provides, so it is not lost.
- **An idea closed by its escapes, withdrawn or absorbed or superseded: holds.** The rules are `idea.intent` step 4 and route Information (drafted), H-R6 for `change.propose`, and `routing.close-with-a-trace` › "Other open items".
  - Lines it wrote get decisions.
  - Lines it received are applied, followed or dropped. The withdraw route lists only applied or dropped, which is right because a withdrawn idea has no taker.
- **An idea closed as `became` or `realized`: holds.**
  - For `became`, H-R6's `approve-meaning` text says "no line the idea wrote is left undecided" and that received lines are recorded applied, followed to the new change, or dropped.
  - For `realized`, H-R7's "Last item of a sequence" and H-R8's archived Information carry the list. This closes S2's AR-2.
- **A line naming a new idea: holds.** "Later" leaves it for the closing stop's "create idea X for these?". A `created` or `dropped` answer decides it (replay b). Its record before the close is AR2-4.
- **Outside the rule's reach, and not a finding.** A line decided *start after closing* is recorded `started`. After that it is carried only by the closing message's numbered next steps, and the fact does not return it. This is the owner's unchanged outcome (clause table, row 4: "Unchanged, recorded as `started`").

### 4. Locators (mechanical, all rows)

Run at `a3928e523`; `held-rows.md` is unchanged since R1 (`a1ad7e6db`):

- **Rows.** 433 rows, 0 failures:
  - by kind: held 384, note-only 36, drift 11, register 2;
  - by placement: adapter 358, `governance-today` 67, superseded 8.
- **Placement and Draft locators.** Every `drafts/routing.md › <item> › "<lead>"` and every `drafts/<file>` locator resolves to an existing item and bold lead.
- **v1 anchors.** 70 checked. Three do not resolve as headings: R340, R341 and R2376b, which cite YAML keys. The keys exist: `target.catalog` (`facts.yaml` line 109), `target.selected` (line 120) and `planner` (`model-roles.yaml` line 11). S2 had a fourth, R2361, which now resolves.
- **Lead references across the drafts, the mapping, `complete.md`, `held-rows.md` and `for-owner.md`.** 505 checked and all resolve. The script flagged one, in for-owner line 44: `routing.primary-idea-first` › "when the line reaches it (preamble `open-items`)". That is a quoted sentence, not a lead, and it is present at `drafts/routing.md` line 319, so the flag is a false positive.

**Result: clean.**

### 5. Byte identity

`python3 -I C/live-check/apparatus/run-3/extract-rules.py W/drafts/routing.md | cmp - C/live-check/apparatus/run-3/rules.md` exits 0. Both are 19299 bytes, with sha256 `15b316a9…16a3`. The extract covers these, with their heading lines, at these line positions:

- the seven Statements of the `Applies: always` rules:
  - `routing.owner-messages` 127 to 143;
  - `routing.feedback` 163 to 171;
  - `routing.working-mode` 191 to 210;
  - `routing.target` 232 to 250;
  - `routing.entry-action` 273 to 293;
  - `routing.primary-idea-first` 315 to 325;
  - `routing.focus` 458 to 482;
- the `session-label` Definition, 592 to 612;
- the Status of `routing.focus-reminder`, line 490.

**Result: identical.**

### 6. Confirmed meaning, as D9's clause table amends it

| Outcome part | Judgment | Where, and any departure |
|---|---|---|
| 1. Routing: every held row placed; the `routing.*` rules final | **present** | 433 rows, same placements as before (part 4); the always-on rules byte-identical (part 5) |
| 2. Follow-ups: one line format; one ledger entry; no approval; committed by the route; "later or now?"; workers' returns; outside GOVERNED | **present** | preamble `follow-ups`; template H-R4; H-R9. Clause table: the destination may be an existing idea, an existing change or a new idea ("The line"); outside GOVERNED the item is offered and, with a yes, written as the destination idea's own line through its `idea.intent` ("Outside GOVERNED"; `idea.intent` Notes) |
| 3. "Approve and leave for now" | **present** | route **left for now**; H-R1. Also the route that creates an idea for lines (replay b) |
| 4. Follow-up outcomes and the closing rule | **present, with gaps** | Clause table rows 3 to 6: *for its destination* in place of *send to its target*; the sender closes at once (replay a2, step 2); start now, start after closing and drop kept, recorded `started` and `dropped`; the close lists only undecided lines, with *for its destination* the default; the closing rule plus the guard on lines addressed to a change ("The closing rule"; H-R8). A new idea is "create idea X?" at the close ("New idea"). Gaps: AR2-2 (lines through `review.dispose`), AR2-4 (a new idea's record before the close) |
| 5. Related ideas: no action; primary idea first; close with a trace; empty cell keeps it open | **present, one gap** | Clause table rows 7 to 9: each other side is a line found by reference ("The other sides", "Primary first, then close"); received lines recorded applied, followed or dropped ("Other open items"; replay c); common purpose in the owner's order (preamble "Common purpose"). Gap: AR2-1 (a line followed to a change) and AR2-7 (step 1 with no ledger) |
| 6. Focus without a hook | **present** | unchanged by R2; byte-identical (part 5) |
| 7. Design-review gaps | **present** | mapping "Design-review gap settlements": rows 5 and 6 rewritten for CR-R2 and present |

Clause table, last row (replay (a) restated): **present.** Replay (a) above follows it step by step.

### 7. Scope

`git diff --name-only $(git merge-base HEAD main)` (merge base `e0bc7ef2f`) at `a3928e523` lists 72 paths. Every path is inside the design's Effect envelope:

| Area | Paths |
|---|---|
| `C/**` | 61 |
| `W/conversion/routing/**` (README, audit, drift, for-owner, held-rows, progress) | 6 |
| `W/drafts/routing.md`, `W/drafts/routing.mapping.md` | 2 |
| `W/drafts/complete.md` (two D5.5 passages: one paragraph in `record-completion`, the closing message in Notes) | 1 |
| `W/STATUS.md` | 1 |
| `K/docs/roadmap-as-idea.md` (the one cite, lines 5 and 126) | 1 |

- **No ledger or register change.** `git diff --quiet <base> -- 'W/conversion/*/ledger.md' W/conversion/drift/register.md` exits 0 against both the merge base and `2a15af7a`.
- **R2's own commit** touched six files, all on its list: the three drafts, `STATUS.md`, `for-owner.md` and `progress.md`.
- **`check-mapping`.** Change-initiate, planning, change, execute and complete match `C/evidence/base/`. Frame and review each show one problem more: "not in ledger: `openspec/specs/governed-review/spec.md#Requirement: A running local review is polled until it ends`".
  - That requirement came from the owner-approved merge of `main` (decision 6, `ddc0fc688`; main's `77e3815ef`), not from a draft or ledger edit.
  - `progress.md` and `STATUS.md` disclose it.
  - It is not a remediation item, because no draft fix can clear it and S2r may not edit a ledger. It does mean that the Evidence and Acceptance Plan row "Workspace checks: output unchanged against the base counts" no longer holds word for word for frame and review. That is for the planner and Change Review round 3.

**Result: scope held.**

### 8. Remediation list

| # | Weight | Kind | Finding | Fix and where | Owner decision |
|---|---|---|---|---|---|
| AR2-1 | material | judgment | **A line followed to a change is lost.** "Absorbed" includes "a change took its content" (`routing.close-with-a-trace` › "What closing is"; route elsewhere to an existing change, H-R6). "Other open items" and the template record received lines "followed, to the idea or change that took the content". But fact › "Closed destinations" returns a followed line only "for the idea that took the content", and `routing.follow-up-outcomes` › "Closed destinations" says the same. The orphaned list does not name the case either. A line naming an idea absorbed by a change, or recorded followed to one, is neither returned nor orphaned (replay c variant; replay d). | `drafts/routing.md`: fact › "Closed destinations" and `routing.follow-up-outcomes` › "Closed destinations". Follow to the idea *or change* that took the content, as a line already follows an idea that became a change. Once that change is archived, the line is orphaned as listed. Mirror this in the mapping (D11 and H-R15). | no |
| AR2-2 | material | judgment | **A line routed to `review.dispose` is never resolved.** In an executing change, a line that touches the plan becomes an open review line and goes to `review.dispose` (`open-items` › "In an executing change"). `review.dispose` records "accepted, narrowed or rejected" in a review disposition entry (`drafts/review.md`). Fact › "Later entries" does not count that entry. The line is pasted at every later action, routed to `review.dispose` again, and reaches `change.complete`'s acceptance list for a second owner decision (replay a2). | `drafts/routing.md`: preamble `open-items` › "In an executing change" and fact › "Later entries" (and H-R2, H-R15). Say which `review.dispose` dispositions resolve the line. Accepted or narrowed: resolved as applied, because the correction is routed. Rejected: overtaken, with the disposition's reason. A drop still needs the owner's words, as D9 item 3 requires. Also say that a resolved line is not routed again. | no |
| AR2-3 | minor | mechanical | **Two loose phrases in the fact.** "What it returns" subtracts "any line that a later entry names in `of`". Read alone, that removes every line decided by a `follow-up` entry, because that entry names the line in `of`; only "Later entries" narrows it. "Later entries" also counts "applied or dropped, in a disposition entry" under "names the line in `of`", but the disposition entry has no `of`. It names lines in "## Other open items" by writer and entry. | `drafts/routing.md`, fact › "What it returns": "less any line that a later entry resolves ('Later entries')". Fact › "Later entries": "names the line, in `of` or in a disposition entry's 'Other open items'". | no |
| AR2-4 | minor | mechanical | **The record of "later" on a line naming a new idea is not stated.** No `outcome` value fits, and R2's judgment 1 (the line stays `none` until the close) is only in `progress.md`. Recording it `created` early would make the fact report it orphaned at once (replay b, step 2). | `drafts/routing.md`, `routing.follow-up-outcomes` › "Recording a decision" (or "New idea"): a "later" on a line that names a new idea writes no entry; the line stays `none`, is not listed at intermediate stops, and is asked "create idea X for these?" at the close. | no |
| AR2-5 | minor | mechanical | **Which stops list orphaned lines.** `open-items` › "Orphaned lines" and `routing.follow-up-outcomes` › "Orphaned lines" say each action lists them "at its approval stop". Mapping D11 and the sheet say only four stops do, and `idea.research`, `review.planning` and the change actions without a listing stop list nothing. The rule text does not say so. | `drafts/routing.md`, both "Orphaned lines" paragraphs: name the four stops (H-R1, H-R6, H-R7, H-R14), and say an action without one pastes them only. | no |
| AR2-6 | minor | judgment | **The evidence path after an archive.** The line's identity survives the archive (fact › "Identity"), but its `evidence:` field is free text ("commit, file, entry or session"). A file inside the change folder, as in replay (a), moves at the archive. The fact promises "the link to its evidence in that target's records" and does not say how that path is read afterwards. `change.complete`'s link rewrites cover links, not this field. | `drafts/routing.md`, fact › "Identity" or the template's `evidence:` line (H-R4): a file inside the writer's own folder is read at its archive location once that target is archived, or the evidence names a commit. | no |
| AR2-7 | minor | judgment | **Common purpose, step 1, with no ledger.** Step 1 has the agent write a line in the idea being worked on. An idea before its intent is written has no ledger, and the adopted route elsewhere "commits nothing then" (replay c variant). | `drafts/routing.md`, preamble `follow-ups` › "Common purpose", step 1: when the idea being worked on has no committed records, no line is written; the roadmap idea is the primary and its action is entered with what was said (`routing.primary-idea-first`, Adapter A4). | no |

Totals:

- 7 findings: 2 material (AR2-1, AR2-2) and 5 minor.
- 4 judgment and 3 mechanical.
- None needs an owner decision, and nothing is added to `for-owner.md`. Each fix stays within D9's words.

D9's surfaces, locators, byte identity and scope have no finding, and no owner word was changed. Under task 8.4 the list is non-empty, so R2f runs (`C/sittings/r2f-fixes.md`). R2f repeats the locator and byte checks. The replays on R2f's text are Change Review round 3's.

## Audit after round 3

Sitting S3a for change `design-routing-follow-ups-and-focus` (design D6, "S3a", and D10). Written by the auditor (Claude Opus 5.5, high, fresh work session) on 2026-11-16. The auditor took no part in R3 and fixed nothing. Every finding is in the remediation list at the end of this section.

What was audited, at `3be7d9430` (R3's commit `399b29729`, `R3 redraft`, plus the orchestrator's records for task 9.2, which touch only `C/evidence.md` and `C/tasks.md`):

- `drafts/routing.md`, `drafts/routing.mapping.md` and `drafts/complete.md`;
- `conversion/routing/held-rows.md` (unchanged since `7a8e4bd71`), `for-owner.md` and `progress.md`, and `W/STATUS.md`.

The audit compared them with the change's `design.md` (D6 "S3a", D10 with its clause table and surface list, the Evidence and Acceptance Plan and the Effect envelope), `plan-review.md` ("Owner answers to O-a to O-e"), `evidence/2026-11-16-cr3-owner-comments-packet.md`, `C/live-check/apparatus/run-3/rules.md`, `drafts/execute.md`, `drafts/review.md`, the tree before R3 (`7a8e4bd71`) and the real targets named in the replays. K was read only; its parser (`K/bin/lib/framework.mjs`) was run read-only.

Scripts are change-local apparatus, kept outside the repository (`~/.cache/osgk-work/s3a-audit/`): the S2 and S2r locator scripts, patched as part 4 says, `sq.mjs` and `parse.mjs`.

### 1. D10 coverage

**Items 1 to 11.**

| D10 item | Where the drafts carry it | Result |
|---|---|---|
| 1. One follow-up, one file | information `follow-ups` (Definition, Location, Write rules, entry **follow-up**, template block); H-R16; preamble `follow-ups` › "What a follow-up is" and "Write it at the time"; "In every action" (the conditional record); H-R13; fact `follow-ups.open`, H-R15 | present. Id, header fields, `for`, `status`, `note` and the five headings match item 1 word for word. Removed: the ledger entries and templates (H-R3, H-R4 withdrawn), the `outcome` vocabulary, `follow-ups-for` (H-R15), the following of closed destinations (`routing.follow-up-outcomes` › "Orphaned follow-ups": "Nothing follows a closed idea") |
| 2. The helper | command `follow-up`: five verbs, the five `list` filters, "Committing"; preamble "In every action"; H-A1d-1 with the three held points | present. `point` "takes the owner's words" but no field is named for them on a confirm (AR3-2) |
| 3. When the agent asks | preamble `follow-ups` › "The owner raised it", "You raised it", "Asking", "A new idea", "Start now", "No owner present"; `routing.follow-up-outcomes` › "At a stop", "The closing rule", "At the close" | present, every bullet. The standing instruction is "not stored"; a no is `drop` with the owner's words |
| 4. At the destination | preamble `open-items` › "Follow-ups for this target", "What to do with one", "Before a close"; `routing.follow-up-outcomes` › "Follow-ups for a closing change", "An idea that becomes a change", "Closing an idea"; `routing.close-with-a-trace` › "Primary first, then close", "Other open items"; preamble › "Feedback about another target"; the three reconciling sentences and the mapping table "Reconciling sentences" | present. "Not accepted" names no route (AR3-3). Judgment 1 (an idea that becomes a single change settles the rest) is in the drafts and in O13 |
| 5. During execution | preamble › "During execution"; preamble `open-items` › "During execution"; H-R17 (check, Blocked if, the blocked route's condition and record, Notes); H-R18 (input, verification, the disposition entry names follow-up ids) | present, word for word against item 5. Applied to a follow-up that `change.propose` pointed at the change, the definition of "new" sends planned scope to the blocked route (AR3-1) |
| 6. Cleanup moments only | `routing.follow-up-outcomes` › "Orphaned follow-ups", "Cleanup", "A cleanup answer"; `list --orphaned`; H-R7 (third list); H-R6 and `idea.intent` (the stop that closes the idea); H-L1 | present. "Do not list them at any other action's start" |
| 7. New-idea follow-ups | `routing.follow-up-outcomes` › "New-idea follow-ups"; `idea.intent` steps 1, 4, 5; H-R14; H-R6 (`what-solution`, `approve-meaning`, `write-meaning`); departure D7 withdrawn | present. "Do not ask 'create idea X?'" |
| 8. Another repository | preamble › "Another repository", steps 1 to 4; `routing.target` › "The repository"; H-A6b-8; H-X1 withdrawn | present |
| 9. Wording | "line" kept for review lines only (see the traces below); the five sentences at `7a8e4bd71` lines 28, 42, 50 (twice) and 124 are gone from Statements and Intents: 28 and the second at 50 deleted; 42 and the first at 50 moved to the preamble's Kit source, the second now reading "as the blocker entry of the default blocked route is"; 124 rewritten; `routing.working-mode` › Intent names all four modes; "latest" clarified in `routing.entry-action` › Intent (judgment 9) | present. Wording quality is PL's |
| 10. Always-on text held | H-A4b-5 (a) to (d), with proposed text; H-A4b-6 (empty, for PL); for-owner "The gap in the rules a session always carries" | present |
| 11. D9 items kept | `for` may name a change (`follow-ups` Write rules); "Common purpose" steps 1 to 3, its leaked note moved to Kit source; "Outside GOVERNED"; byte identity (part 5); C3-1 = H-R18, C3-2 = H-A4b-5 (a), C3-3 offered at acceptance, C3-4 moot ("Carried items from Change Review round 3") | present |

**The clause table.** Each "After D10" cell is carried by the rows above: one file (item 1); `add` as `open` or `unconfirmed`, committed by the route (items 1 to 3); the ask rule; workers' returns with the note (H-R9; preamble › "Workers"); outside GOVERNED (preamble); Start now, the closing message's next steps, `drop`; "Send to its target" replaced by the paste; the closing rule and the guard; the other sides (always-on wording held); each open follow-up of a closing idea settled; the closing stop and message; common purpose. Replay (a)'s row is replay (a) below.

**Surfaces.** Every surface in D10's list was changed, or was checked and needed nothing:

- `drafts/routing.md`: the preamble `follow-ups` and `open-items`; `routing.follow-up-outcomes`, whole (title "Settling follow-ups", id kept, judgment 7); `routing.close-with-a-trace` › "Primary first, then close" and "Other open items", with the template's "## Other open items" line; `idea.intent`'s changed elements; `idea-ledger`'s "Disposition entry, added."; the fact replaced (`follow-ups.open`) and the helper `follow-up`; the Intents of `routing.primary-idea-first`, `routing.working-mode` and `routing.entry-action`; Adapter A3 (feedback about another target) and the other adapter items, which carry no D9 trace; the line-3 provenance.
- `drafts/routing.mapping.md`: H-R1 to H-R15 (H-R4 withdrawn; H-R7 revised in its own words; H-R11 and H-R12 need nothing), H-A1d-1, H-L1, H-X1 (withdrawn), H-X2; new H-R16 to H-R18, H-A4b-5, H-A4b-6, H-A6b-8; departures D7, D8, D10 to D13; "Confirmed meaning, part by part"; open questions O12 and O13.
- `drafts/complete.md`: the `record-completion` paragraph and the closing message (Notes), and nothing else (part 7).
- `for-owner.md`: Q3 and Q5 restated; Q7 and Q8 marked replaced; the section "Project follow-up list (round 3)" with the two departures and the always-on gap; the opening paragraph, "Follow-ups by reference (CR-R2)", "Fixes after the audit (R2f)", N10, N11, "Conflicts with the confirmed meaning" and "Q7 and Q8 after CR-R2" each rewritten or marked "Replaced by D10"; the session-label answer; "What you are asked".
- `progress.md` (section R3), `STATUS.md` (R3 section). `held-rows.md` needed no edit: its six locators into the preamble say "preamble `follow-ups`", and its four into `routing.close-with-a-trace` › "The trace table" and `routing.follow-up-outcomes` › "At the close" resolve (part 4).

**Traces of D9 items 1 to 6.** Searched in `drafts/routing.md`, `drafts/complete.md` and the mapping for: a follow-up ledger entry, the `outcome` values, `follow-ups-for`, hop following, `started`, "later or now", and "line" meaning a follow-up. Found only:

- in Kit sources and mapping entries that say what was replaced or withdrawn (`drafts/routing.md` lines 452, 546, 604, 643; mapping H-R7 "Withdrawn (D10)", H-R15, D8, D10, D11);
- in the always-on `routing.primary-idea-first` › "The other sides" (line 345: "later or now?", "when the line reaches it"), held as H-A4b-5 (a) and reconciled inside actions by the preamble › "The other sides of a merge". This is departed and held, not a defect;
- in the preamble's two instructions not to ask "later or now?" for every follow-up and not to ask "create idea X?".

"Open line" (`routing.feedback` lines 189 and 195; `drafts/complete.md`) and "the lines `review.dispose` routed here" (preamble `open-items`) are review lines, the sense item 9 keeps.

**Result: covered,** with AR3-1 to AR3-3 below.

### 2. Paper replays on real subjects

Each step names the draft text it uses, who raised the item, whether the agent asked or told, and the owner's decision. Held items are used where the drafts send the text to them. A follow-up's wording or an owner's answer that is not on record is marked *(constructed)*. The targets, their states and their dates are real.

#### (a) A change raises a follow-up for an existing idea

**Subject.** The archived change `2026-11-10-draft-complete-workflow` (A1c). The item: no helper inventories and rewrites archive links. On record: A1c's `evidence.md` lines 407 and 408 (Q6 ok, "i identify it as a helper candidate when we get to that roadmap item"); `W/conversion/complete/for-owner.md` line 46. Destination: the existing idea `action-framework`, whose item C6 builds `change.complete` (`roadmaps/action-framework/roadmap.md` line 403, Proposed).

1. **Raised by the agent, written at once.** A1c's agent notices it while drafting. It runs `osgk follow-up add` for `idea action-framework`, slug `archive-link-helper`, with the analysis note: What happened (no helper does the link rewrites `change.complete` needs); Evidence (links to `drafts/complete.mapping.md` O7 and for-owner Q6); Likely cause; Possible fix (a helper under C6); Not checked *(constructed wording)*. No owner's words, so `unconfirmed`. The destination does not see it (preamble `follow-ups` › "Write it at the time", "You raised it"; command `follow-up` › `add`).
2. **Asked at the next stop, as one list.** At A1c's next stop the agent lists its unconfirmed follow-ups with that stop's question: "May I note these for `action-framework`?" (preamble › "Asking"; `routing.follow-up-outcomes` › "At a stop"). The owner's yes is on record: "Q6 ok, i identify it as a helper candidate when we get to that roadmap item". The agent runs `point` with the same destination and those words, and the follow-up is `open`. The route of that stop's action commits it to the `ideas` branch (command `follow-up` › "Committing").
3. **The closing rule holds.** At A1c's close nothing it raised is `unconfirmed` (`ready-to-archive`, H-R8). Its closing message lists the follow-up with its target (`routing.follow-up-outcomes` › "At the close").
4. **The destination's next action.** The next action on `action-framework`, a revision of its sequence (`idea.propose-sequence`), starts with `osgk follow-up list --for idea action-framework`, and the command pastes the follow-up with its analysis note (preamble `open-items` › "Follow-ups for this target"; fact `follow-ups.open`). The action verifies it as input: the evidence links are checked, and the helper is added to C6's scope under that action's own approval (`open-items` › "What to do with one"). It runs `osgk follow-up done` with what took it: `idea action-framework` and the sequence commit *(constructed)*. The route commits the file.

**Result: passes.** Alternative ending: if the idea's next action were `change.propose` for C6, the follow-up would be pointed at the new change instead ("An idea that becomes a change"). That path meets AR3-1 at execution.

#### (b) The owner raises a follow-up for a new idea

**Subject.** The owner's O-b answer (`plan-review.md`, "Owner answers to O-a to O-e"): "orphaned follow-ups should be part of like a cleanup protocol, just like, you know, dead branches and things like that that have been left." Design D10 item 6 holds it as a follow-up for a new idea, and mapping H-L1 drafts it in the follow-up's shape.

1. **Raised by the owner; a new idea, so confirmed when written.** The owner's message contains the item but does not itself ask for a new idea. The agent adds it as `unconfirmed`, `for: new idea: cleanup protocol for leftovers`, and asks in the same reply: "This looks like a new idea, cleanup protocol for leftovers. May I note it for that?" (preamble › "A new idea"). The owner's yes: D10's "Approve" of 2026-11-16, which names this follow-up. `point` with those words makes it `open`.
2. **A candidate at planning.** When the owner next starts an idea, `idea.intent`'s `read-context` runs `osgk follow-up list --new-idea` and reads it as a candidate. At `approve-and-pursue-now` the stop lists it as one this idea would take, and the Ask ends "and answer the follow-ups listed" (`idea.intent` steps 1 and 4; `routing.follow-up-outcomes` › "New-idea follow-ups").
3. **Pointed at the idea when created.** On the owner's yes, `write-intent` runs `osgk follow-up point <id> idea cleanup-protocol` *(constructed slug)*. From then on it is among the idea's open items. If the owner had declined the intent, it would stay for a new idea (`idea.intent` Notes).
4. **`change.propose` points what the change covers.** For the change that builds the protocol, `approve-meaning` lists the idea's open follow-ups and says the change covers this one. With the owner's yes, `write-meaning` points it at the change (H-R6; `routing.follow-up-outcomes` › "An idea that becomes a change"). The idea has no sequence, so approving closes it as became. Its other open follow-ups are settled at that stop and the orphaned follow-ups are listed (H-R6; judgment 1).
5. **The change's own actions settle it.** The follow-up is now `open` for the change. Plan Review sees it in the open items. **At `change.execute`'s first task boundary (H-R17, judgment 5), no review disposition entry names its id, so it counts as new:** the executor stops before the first unit and takes the blocked route to `review.dispose`, though the follow-up is part of the plan the owner approved. `review.dispose` finds it reaches nothing, names its id and resumes. This is AR3-1. After that, `review.delivery` verifies the delivered protocol and runs `done`, and the guard at `change.complete` passes.

**Result: passes in steps 1 to 4. Step 5 ends correctly, but by a blocked route that item 5 does not intend (AR3-1).** Observation, not a finding: under item 6's definition, a new-idea follow-up whose origin has closed is orphaned, so it is offered at every cleanup moment until it is pointed or the owner leaves it ("A cleanup answer": an unanswered one stays `open`). That is D10's own definition.

#### (c) Two overlapping ideas merged, with an empty cell

**Subject.** The idea `improvements/features/area-based-test-selection` (at intent; its `improvement.md` line 103: "No active roadmap clearly fits") and the sequence `roadmaps/test-suite-standards`. They overlap: the sequence's "Deferred" section (line 281) names the packet and decides it "after Item 3c, from its measurements", and Item 3a2 "run each tree once" (line 209) works on the same lane. The archived change `2026-11-15-test-rules` measured the lane at about 12 s against the packet's 175 s (`evidence.md` lines 74 and 103). The S2r audit used the same pair.

1. **Primary first.** The owner asks to fold the packet into the sequence *(constructed request)*. `routing.primary-idea-first` › "Primary idea first": the primary is `test-suite-standards`, the idea that keeps the content. The agent says which and why, and enters its ordinary action, `idea.propose-sequence`.
2. **The other side, asked.** The other side is the close of `area-based-test-selection`, as absorbed. The agent raised it, so it adds a follow-up for `idea area-based-test-selection` as `unconfirmed` and asks at the stop (preamble › "The other sides of a merge", which reconciles the always-on "later or now?"). Waiting costs no work here, so no "start now?" is asked. The owner's yes *(constructed)* makes it `open`.
3. **Content moves first.** The sequence's action takes the packet's content into Item 3c's measurements and its Deferred decision, with the owner's approval; its route commits it (`routing.close-with-a-trace` › "Primary first, then close"). Then the agent offers the closing idea's action as the next step.
4. **The closing idea's own action.** `idea.intent` on `area-based-test-selection` starts with the closing follow-up among its open items. At `approve-and-pursue-now` it shows the trace table, every cell filled, and takes route elsewhere (`idea.intent` step 4 and route **route elsewhere**).
5. **The empty cell.** The packet's "Still to decide: whether selection uses the diff against the default branch" (`improvement.md` line 109) is an open question. Suppose the sequence did not take it: its cell is empty, the closing route is not taken, and the idea stays open (`routing.close-with-a-trace` › "Empty cells"). The owner either has the sequence take it first, or approves "dropped, owner approved" at this stop, where the whole table is shown.
6. **Open follow-ups for the closing idea.** At the same stop, `--for idea area-based-test-selection` returns two: the closing follow-up, run `done` because the close carries it out; and one *(constructed)* from `2026-11-15-test-rules` saying the 175 s figure is stale, run `point` to `idea test-suite-standards`, which took the content ("Closing an idea"). Each is recorded in the disposition entry's "Other open items". Unconfirmed follow-ups this idea raised: none, written "none". The stop also lists the orphaned follow-ups ("Cleanup").
7. **No hops.** A follow-up still `for` the packet after the close is orphaned and is found only at cleanup ("Orphaned follow-ups").

**Result: passes,** including the empty-cell case.

#### (d) A withdrawn destination, found at cleanup

**Subject.** The withdrawn idea `improvements/archive/2026-10-28-windows-paseo-workspaces-and-session-handoffs` (its `disposition.md`: Result Withdrawn, the owner's words "the windows handoffs proposal can be withdrawn", 2026-10-28). Its related, still active idea is `improvements/features/cross-platform-line-endings` (disposition line 21).

1. **How the orphan arises.** A change's agent adds a follow-up for `idea windows-paseo-workspaces-and-session-handoffs` as `unconfirmed` *(constructed)*. The idea is withdrawn before the change's next stop. Its close settles only the follow-ups that are open for it (`routing.close-with-a-trace` › "Other open items"), so this one is not among them. At the change's stop the owner confirms the list with one yes, and `point` makes it `open` for a closed idea. "At a stop" does not ask the agent to check that the destination is still open, and the design accepts that cleanup catches such cases.
2. **Not listed at an ordinary start.** The next actions on other targets do not see it: `--for` returns only what is for their own target, and "Cleanup" says "Do not list them at any other action's start".
3. **A cleanup moment.** At the acceptance stop of the next change to complete, H-R7's third list runs `osgk follow-up list --orphaned`. The follow-up is shown with a recommendation: point it at `cross-platform-line-endings` or drop it ("A cleanup answer").
4. **The owner drops it on the file.** The owner says "drop it, Windows is not in use" *(constructed)*. The agent runs `osgk follow-up drop <id>` with those words. `status` is `dropped`, and the words are in `note`. The completing change's archived route commits the file. Nothing is written in that change's ledger (H-R8 route **archived**; "A cleanup answer").

**Result: passes.**

#### (e) A new follow-up during execution, the resume, and the guard

**Subject.** This change, `design-routing-follow-ups-and-focus`, during its execution after CR-R2, and the archived change `2026-11-16-poll-long-running-isolated-reviews`. The merge of `main` (`ddc0fc68`) brought that change's requirement "A running local review is polled until it ends". No conversion ledger holds it, so `check-mapping` frame and review now report one problem more than the base files (STATUS; this audit's part 7). The S2r audit used the same effect.

1. **Raised elsewhere, for this change.** The poll change's agent notices it and adds a follow-up `for: change design-routing-follow-ups-and-focus` *(constructed: the poll change recorded no such item)*. The agent raised it, so it is asked at the poll change's next stop, and the owner's yes *(constructed)* makes it `open`.
2. **The task boundary.** At the next task boundary this change's orchestrator runs `osgk follow-up list --for change design-routing-follow-ups-and-focus`. No review disposition entry names the id, so it is new. The orchestrator does not judge what it touches and passes it to no worker. It starts no further unit, finishes and verifies the units in hand, and takes the blocked route (H-R17; preamble › "During execution"). The blocked route's commit is the checkpoint: the evidence entries and ticks of the finished units, and a blocker entry with the follow-up's id "in place of a blocked task, and that nothing else stopped the work" (H-R17).
3. **`review.dispose` decides.** It reads the follow-up as an input with its analysis note (H-R18 `read-open-items`) and verifies it as a finding. It changes the plan's Evidence and Acceptance Plan row "output unchanged against the base counts", so it is accepted and the correction is routed before execution resumes. The action that makes the correction runs `done`. The disposition entry's `of` names the follow-up's id (H-R18).
4. **No retrigger on resume.** `change.execute` runs its whole procedure on re-entry. At its first task boundary, the disposition entry names the id, so the follow-up is not new (H-R17 Notes). A follow-up `review.dispose` rejected, or found to concern only the delivery, also stays named and does not retrigger (judgment 6).
5. **The guard and its three answers.** Suppose a delivery-only follow-up is still `open` at `change.complete`. `ready-to-archive` blocks on it (H-R8); the acceptance stop lists it, and the owner answers one of three ways (H-R7; "Follow-ups for a closing change"):
   - drop it, in their words: `drop`;
   - point it at another idea or change: `point`, which adds a line to `note`;
   - "not accepted": it goes to `review.dispose`. Neither H-R7 nor the rule names the route that carries it (AR3-3).

   A follow-up that appears after `ready-to-archive` sends `record-completion` to the blocked route, and the owner is asked at the acceptance stop on re-entry (`drafts/complete.md` `record-completion`; H-R8).

**Result: passes.** AR3-3 is a precision gap at step 5.

#### (f) A hosted project's agent notices a kit problem

**Subject.** The active kit idea `improvements/bugs/kit-work-return-across-worktrees`. It records that "two problems showed up in a real project run": a self-return reported as `planner-busy`, and no return route that crosses worktrees.

1. **The repository.** The agent in the hosted project judges that the defect is the kit's own behaviour (`routing.target` › "The repository"). So it is never a file in this project's list (preamble › "Another repository").
2. **Asked at the time.** The agent raised it, and asks at once, not at the next stop: "This is a Governance Kit defect. May I record it in the kit repository?" *(constructed wording)* (step 1).
3. **Sanitized.** On the owner's yes it removes the project's paths, names and work ids from the analysis note (step 2).
4. **Switch or handoff.** With a qualified checkout of the kit repository, it switches there and runs the kit's own `idea.intent`, which today is the improvement route (`osgk-improvement-capture`). There it would find the existing idea through its duplicate check (`routing.target` › "Before creating a target"). Without one, it gives the owner a sanitized manual handoff (steps 3 and 4). How a session is started in another repository is held (H-A6b-8).
5. **Nothing in this project.** `osgk follow-up` is never run, and nothing is written to the project's `follow-ups/`.

**Result: passes.**

#### (g) A worker's item with no owner present, then a no

**Subject.** The archived change `2026-11-15-test-rules`, whose execution measured the change lane at about 12 s (`evidence.md` lines 74 and 103), and the idea `area-based-test-selection`, whose packet states 175 s.

1. **The worker returns it.** An `execute.worker` sees that the packet's 175 s figure is stale. It does not run the helper. It puts the item in its return: the one-line summary, the suggested target `idea area-based-test-selection`, and the analysis note under the five headings *(constructed wording)* (H-R9 `execute.worker` route **return**; preamble › "Workers").
2. **Added with no owner present.** `change.execute` receives the return (`delegate-tasks`, Expects `follow-ups`, H-R9) and runs `osgk follow-up add` without the owner's words. It is `unconfirmed`, and `area-based-test-selection` does not see it (preamble › "No owner present").
3. **Listed at the next owner stop.** The change's next stop where the owner is present lists the unconfirmed follow-ups the change raised (`list --origin`), as one list with one question. At the latest that is `change.complete`'s acceptance stop, which cannot be passed while one is unconfirmed (H-R7 first list; "The closing rule"; H-R8).
4. **The owner says no.** "No, the roadmap already decides that packet after Item 3c" *(constructed; the roadmap's Deferred section says so)*. The agent runs `osgk follow-up drop <id>` with those words. It is `dropped` and keeps its file. The route that leaves the stop commits it. The closing message lists it among those dropped (`drafts/complete.md` Notes).

**Result: passes.**

**Summary of the replays.** (a), (c), (d), (f) and (g) pass. (b) and (e) pass, with AR3-1 met in (b) step 5 and AR3-3 in (e) step 5.

### 3. Closing rule and guard

- **Nothing closes while a follow-up it raised is `unconfirmed`.** Stated in `routing.follow-up-outcomes` › "The closing rule" and the preamble › "Before a close". It is carried at every stop that closes:
  - a change: `ready-to-archive` (H-R8) before anything is written, and `record-completion` (H-R8 Blocked if; `drafts/complete.md`) for one that appears after;
  - an idea absorbed, superseded or withdrawn: `idea.intent` step 4 and H-R6 `approve-meaning`, with "Other open items" listing each unconfirmed follow-up the idea raised;
  - an idea that becomes a change: H-R6;
  - a sequence realized: H-R7 "Last item of a sequence".
- **`change.complete` does not archive while a follow-up for the change is `open`.** `ready-to-archive` checks with `osgk follow-up list` (H-R8). The acceptance stop gives the three answers (H-R7). A late one takes the blocked route under `recovery.archived-change`, and the owner is asked on re-entry. `drafts/complete.md` and H-R8 agree.
- **An idea settles every open follow-up for it before it closes.** `routing.close-with-a-trace` › "Other open items" and `routing.follow-up-outcomes` › "Closing an idea", for every closing outcome, became and realized included (`idea-ledger` "Disposition entry, added.").
- **Not held by the guard, by design.** A follow-up *for* a target that is still `unconfirmed` does not hold that target's close; if it is confirmed later, it is orphaned and found at cleanup (replay d). An orphan the owner leaves unanswered does not hold a close (judgment 2).

**Result: holds.**

### 4. Locators (mechanical, all rows)

Run at `3be7d9430`. `held-rows.md` is unchanged since `7a8e4bd71`.

- **Rows.** 433 rows, 0 failures:
  - by kind: held 384, note-only 36, drift 11, register 2;
  - by placement: adapter 358, `governance-today` 67, superseded 8.
- **The duplicate id.** `drafts/routing.md` now has two items with the id `follow-ups`: the preamble topic (line 13) and the information item (line 518). The S2 script kept one section per id, so the second overwrote the first, and the first run reported 6 false failures (planning R129e, R466, R598b, R649b, R669 and R988: lead "Excluded work" or "Outside GOVERNED" not in `follow-ups`). Patched to merge sections with the same id, the run has 0 failures. The six locators say "preamble `follow-ups`", so they are unambiguous to a reader. `framework.md` has the same cross-kind reuse (`change.write`, `record-header`), so this is not a finding.
- **Draft locators into R3's text.** Five into preamble `follow-ups` › "Excluded work", one into "Outside GOVERNED", two into `routing.close-with-a-trace` › "The trace table", and two into `routing.follow-up-outcomes` › "At the close": all resolve.
- **v1 anchors.** 70 checked. The same three as in S2r do not resolve as headings: R340, R341 and R2376b, which cite YAML keys that exist. Not a finding.
- **Lead references across the drafts, the mapping, `complete.md`, `held-rows.md` and `for-owner.md`.** 526 checked (`item › "lead"` and `(item, "lead")`), and 18 more in single quotes: all resolve.
- **Parsed items.** K's parser reads `drafts/routing.md` as: topics `follow-ups`, `open-items`; action `idea.intent`; rules the ten `routing.*` and a stray rule `Trace`; information `follow-ups`, `idea-ledger`; fact `follow-ups.open`; commands `follow-up`, `session-label` and A1 to A7. The stray `Trace` is the "## Trace" line of the trace template in `routing.close-with-a-trace`: the parser reads it as a new item, which takes that rule's Kit source (the rule parses with 0 Kit source lines). It was there before R3 (`7a8e4bd71` line 361). R3 found the same parser behaviour for its own template and indented that one (judgment 12), but left this one (AR3-4). A1 to A7 parse as commands because "# Adapter" is not a catalogue heading. That is older than R3 and is not adopted as items, so it is a note only.

**Result: clean,** apart from AR3-4.

### 5. Byte identity

`python3 -I C/live-check/apparatus/run-3/extract-rules.py W/drafts/routing.md | cmp - C/live-check/apparatus/run-3/rules.md` exits 0. Both are 19299 bytes, sha256 `15b316a93bbd11cdbcee4051f078c116110b903e37a615f926946cb9a15f16a3`. The extract covers the Statements of the seven `Applies: always` rules, the Definition of `session-label` and the Status of `routing.focus-reminder`, with their heading lines.

**Result: identical.**

### 6. Confirmed meaning, as D10's clause table amends it

| Outcome part | Result |
|---|---|
| 1. Routing: every held row placed; the `routing.*` rules final | present: 433 rows placed (part 4); the four adopted rules replaced whole (H-R12); A1 to A7 |
| 2. Follow-ups | departed with approval (D10; departures D12 and D13): one file with an analysis note, the ask rule, workers' returns, outside GOVERNED. Present as amended |
| 3. `idea.intent` "approve and leave for now" | present: route **left for now**; H-R1 |
| 4. Follow-up outcomes and the closing rule | departed with approval, as the clause table amends it: Start now, the closing message's next steps, `drop`; "Send to its target" replaced by the paste; the closing rule and the guard (part 3). "Start after closing" depends on the owner's words, which no field is named to keep on a confirm (AR3-2) |
| 5. Related ideas: primary idea first; close with a trace | present: `routing.primary-idea-first`, `routing.close-with-a-trace` with its table; each other side a follow-up file (always-on wording held, H-A4b-5 (a)); each open follow-up of a closing idea done, dropped or pointed |
| 6. Focus without a hook; the label; the reserve reminder | present, byte-identical (part 5); the session-label answer in for-owner |
| 7. Design-review gaps 1, 4, 5, 6, 9 | present: mapping "Design-review gap settlements"; gap 5's carriers revised for D10 (H-R10) |

No owner word was changed. The owner's 2026-11-15 words stay recorded, and the departures name what replaced them.

### 7. Scope against the Effect envelope

`git diff --name-only $(git merge-base HEAD main)` (base `e0bc7ef2`) lists 84 paths:

- 73 under `C/`; nothing else under `openspec/`;
- `openspec-kit2/docs/roadmap-as-idea.md` (the one cite, 2 lines);
- `W/STATUS.md`;
- `W/conversion/routing/`: `README.md`, `audit.md`, `drift.md`, `for-owner.md`, `held-rows.md`, `progress.md`;
- `W/drafts/complete.md`, `W/drafts/routing.mapping.md`, `W/drafts/routing.md`.

All are inside the envelope. `drafts/complete.md` differs from the base in two hunks only, the `record-completion` paragraph and the closing message (D5.5). No step, route, record, field or Ref changed. R3's commit touched six files, all on its list.

- **Ledgers and drift register.** `git diff --quiet` against `2a15af7a` and against the merge base, for `W/conversion/*/ledger.md` and `W/conversion/drift/register.md`: both exit 0.
- **`check-mapping`.** Compared with `C/evidence/base/*.normal.txt`: change-initiate, planning, change, execute and complete are the same. Frame (16 → 17 problems) and review (0 → 1) each have one more, "not in ledger: `openspec/specs/governed-review/spec.md#Requirement: A running local review is polled until it ends`", which came with the merge of `main` (`ddc0fc68`), as S2r and STATUS record. Not R3's.

**Result: clean.** The Evidence and Acceptance Plan row "output unchanged against the base counts" still holds only with that recorded difference.

### 8. Remediation list

Four items: one material, three minor. Under task 9.5 the list is non-empty, so R3f runs (`C/sittings/r3f-fixes.md`) after PL. AR3-1 needs the owner's answer first (for-owner Q12). AR3-2 to AR3-4 need no owner decision.

- **AR3-1 · material · design gap (needs an owner decision).** A follow-up that `change.propose` pointed at the change, as scope the change covers, counts as new at `change.execute`'s first task boundary.
  - **Where:** H-R17 (`plan-executable`): "An open follow-up is new unless a review disposition entry in the change ledger already names its id", with the first boundary before the first unit (judgment 5); H-R6 `write-meaning`; `routing.follow-up-outcomes` › "An idea that becomes a change".
  - **What happens:** unless a `review.dispose` run between the proposal and the execution happened to dispose it, a clean plan review leads the executor to stop before the first unit. It takes the blocked route with a blocker entry saying a new follow-up stopped the work, for work the owner approved in the plan. `review.dispose` then finds it reaches nothing, names it and resumes. Nothing is lost, but every change that took follow-ups from its idea gets one false blocked route and an extra `review.dispose` run.
  - **Why it needs the owner:** the draft follows D10 item 5 word for word ("No other state is kept"). Changing which follow-ups count as new changes D10's meaning.
  - **Options:** (1) keep D10 as written, and state the extra stop in the drafts and in for-owner as a known cost; (2) a follow-up that the change's own `change.propose` pointed at it is not new. The pointing is recorded in the follow-up's own file (the `note` line that `point` adds), so no new state is needed. That `note` line must then name the action that pointed it.
  - **Recommendation:** (2).
- **AR3-2 · minor · precision (record).** `point` "takes the owner's words, because it needs the owner's yes", but no draft says where it writes them when it confirms. The Write rules say `authority` holds the owner's words "when the owner raised or confirmed it". `list` does not return `authority` or `note`. The closing message puts first "those the owner said to take up once this closes" (`routing.follow-up-outcomes` › "At the close"; `drafts/complete.md` Notes). Its only source is the owner's words at the confirm, and `change.complete` usually runs in another session. Fix: command `follow-up` › `point` writes the owner's words to `authority` when it confirms, and `list` returns them. "At the close" takes its next steps from them.
- **AR3-3 · minor · precision (route).** The acceptance stop's "not accepted" for a follow-up "sends it to `review.dispose`" (H-R7; `routing.follow-up-outcomes` › "Follow-ups for a closing change"). It does not say which route carries it. `drafts/complete.md`'s **not accepted** route is decided by `owner-acceptance` → no, for the delivery. Fix: in H-R7, say that a "not accepted" on a follow-up takes the **not accepted** route, and that its open line names the follow-up's id.
- **AR3-4 · minor · format (older than R3, in an R3 surface).** In `routing.close-with-a-trace`, the template line "## Trace" (`drafts/routing.md` line 393) is parsed by K's parser as a stray rule `Trace`, which takes the rule's Kit source. Fix as judgment 12 did for the follow-up template: indent the block inside a list item. Then check that the parser lists no `Trace` and that the rule keeps its Kit source.

Not findings:

- the duplicate id `follow-ups` (part 4);
- the held always-on wording (part 1);
- the three unresolved v1 anchors;
- A1 to A7 parsed as commands;
- the frame and review `check-mapping` difference;
- the orphan cases in replays (b) and (d), which are D10's own definitions.

The replays on R3f's text are Change Review round 4's. The orchestrator repeats the locator and byte checks after R3f (task 9.5).
