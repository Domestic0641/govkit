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
