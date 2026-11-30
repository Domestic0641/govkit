# Register of everything to adopt (roadmap item A4b)

Written by S0, the baseline, of change `adopt-remaining-drafts`, 2026-11-17. It records facts only. Each entry has the form of design D3 (`C/design.md:271`).

## Opening

**Base.** The sources were read on branch `change/adopt-remaining-drafts`, launched at `409c3efb2`. Their content under `openspec-kit2/` and `roadmaps/` is that of the change's base, `main@03d40b79`. The units are those of `N/units.md` (commit `9ca0c8739`): 75 `DI`, 224 `HI` and 433 `MN`.

**Short paths.**

| Short | Path |
|---|---|
| `W/` | `roadmaps/action-framework-conversion/workspace/` |
| `K/` | `openspec-kit2/` |
| `C/` | `openspec/changes/adopt-remaining-drafts/` |
| `N/` | `W/conversion/adoption/` |
| `R:` | `roadmaps/action-framework-conversion/roadmap.md`, followed by a line number |

**Order of the ids.** AD1 to AD31 come from the review mapping, AD32 to AD52 from the execute mapping, AD53 to AD74 from the complete mapping, AD75 to AD126 from the routing mapping, AD127 to AD178 from the sessions mapping and AD179 to AD266 from the mechanics mapping. AD267 to AD279 are the roadmap points. AD280 to AD282 were found while reading the `MN` units. The review, execute and complete mappings number their items separately, so entry names say which mapping an item comes from, for example "(review H-R1)" or "(execute H-R1)". In the mechanics part, AD`<178+n>` holds H-M`<n>`.

**Entries: 282.**

| Kind | Entries |
|---|---|
| edit to a draft item | 91 |
| edit to an adopted item | 69 |
| whole item | 56 |
| template or example | 22 |
| recorded decision to apply | 14 |
| open point | 13 |
| schema edit | 5 |
| partial item | 4 |
| document edit | 4 |
| record | 4 |

| Text | Entries |
|---|---|
| exact | 98 |
| needs placing | 184 |

19 entries carry `Adoption: none`:

- withdrawn or moot items: AD101, AD123, AD126, AD181 to AD183, AD194, AD200, AD201, AD218, AD224, AD236 and AD255;
- items whose text after adoption is the text as it stands: AD144, AD160 and AD161;
- an item offered to the owner at acceptance, for the ledger owners: AD125;
- a record of finished work: AD178;
- an item held for the runtime: AD278.

**Mentions.** 149 `MN` units are listed in the `Units` of the entry they concern. The other 284 are in the closing table "Mentions that need no entry", each with its reason.

### Could not establish

1. **Where the `blocker` entry is declared** (AD26, AD44, AD69). Looked in: `W/drafts/review.mapping.md` (H-K3), `W/drafts/execute.mapping.md` (H-I2), `W/drafts/complete.mapping.md` (H-I3) and `W/drafts/templates/change-ledger/blocker.md:1`. Each says the question is H-K3's, and none answers it.
2. **Which drafted copy of `change-ledger` is the base** (AD5, AD57). Both `W/drafts/review.md` and `W/drafts/complete.md` draft the item. Execute H-I1 names the `review.md` copy (AD43), but the later whole copy in `complete.md` does not carry that sentence.
3. **The Context of `change.execute`** (AD117, AD162, AD268). `R:868` says Context `fresh`. H-S21 says "**Context:** same", with profile `executor`, and says it changes Q7 point 1 (`W/drafts/sessions.mapping.md:375-402`).
4. **The place of the routing Adapter list** (AD93 to AD99) **and of the harness adapters** (AD139 to AD141). No source names a place in `K/framework.md`, and `K/framework.md` has no "Harness adapters" heading.
5. **Whether `routing.focus-reminder` is adopted** (AD87). It is held in reserve. Its use depends on a live proof (`W/conversion/mechanics/for-owner.md:72`, J1).
6. **The path of the tasks template** (AD37). It exists only at `W/drafts/templates/change/tasks.md`. `K/templates/change/` does not exist, and the execute mapping leaves the path to C1 (Q5).
7. **The order of H-M67 and H-M68** (AD245, AD246). Both go after "reading the records" in command `admission`, and neither says which comes first.
8. **The anchor of H-M80** (AD258). "What the runtime checks" occurs 0 times in `K/`.
9. **Whether H-M84 replaces or adds** (AD262). "its opening paragraph" does not say whether its words replace that paragraph or are added to it.
10. **The end of H-M75's Statement** (AD253). A source note follows the Statement, and the item does not say whether the note is part of it.
11. **How H-A1d-1 writes a file for a branch that is not checked out** (AD239). `W/drafts/mechanics.mapping.md` › H-M61 says this "is not designed".
12. **The words of H-S18's Kit-source part** (AD159). None are given. **Row 12 of H-S29** (AD175) gives no line numbers.
13. **Whether "A4b drops the repetition" also removes the Notes sentence that explains the repetition** (AD280; likewise AD23 and AD50).
14. **The owner of the rows held at adopted `change.write`** that name no owner: review mapping R4e, R186a, R187a, R584 and R585, at route `plan written` (`W/drafts/review.mapping.md`, "Rows held for other workflows"); complete mapping R243a, at `write-plan` (`W/drafts/complete.mapping.md`, "Rows held for other workflows"). The execute mapping names A4b for its rows at the same step (AD281). These two do not.
15. **The new cell values of the re-pointed frame rows** (AD282). The rows and their steps are named, but the cells are not written out.

## Review mapping (`W/drafts/review.mapping.md`, `W/drafts/review.md`)

### AD1 · `review.planning`, the drafted action
- Units: DI-1, MN-1
- Source: `W/drafts/review.md` › Actions › `review.planning`; `W/drafts/review.mapping.md` › "review.planning"
- Target: `K/framework.md` › Actions › `review.planning` (the adopted card, `K/framework.md:678`)
- Kind: whole item
- Text: exact
- Depends on: none
- Overlaps: AD23 (the explicit `blocked` route and its Notes sentence); AD160 (Notes); AD166 (Purpose, step 8, routes); AD165 (the same id in `K/framework.md`); AD174 (the review mapping's step row); AD177 (Notes, paragraph (f)); AD117 (route `plan passed`'s target Context and Profile)

### AD2 · `review.delivery`, the drafted action
- Units: DI-2
- Source: `W/drafts/review.md` › Actions › `review.delivery`; `W/drafts/review.mapping.md` › "review.delivery"
- Target: `K/framework.md` › Actions › `review.delivery` (`K/framework.md:769`)
- Kind: whole item
- Text: exact
- Depends on: none
- Overlaps: AD23 (the explicit `blocked` route and its Notes sentence); AD177 (Notes, paragraph (k))

### AD3 · `review.worker`, the drafted action
- Units: DI-3
- Source: `W/drafts/review.md` › Actions › `review.worker`; `W/drafts/review.mapping.md` › "review.worker"
- Target: `K/framework.md` › Actions › `review.worker` (`K/framework.md:811`)
- Kind: whole item
- Text: exact
- Depends on: none
- Overlaps: AD177 (Notes, paragraph (j)); AD42 (H-R4 names isolated reviewers)

### AD4 · `review.dispose`, the drafted action
- Units: DI-4
- Source: `W/drafts/review.md` › Actions › `review.dispose`; `W/drafts/review.mapping.md` › "review.dispose"
- Target: `K/framework.md` › Actions › `review.dispose` (`K/framework.md:845`)
- Kind: whole item
- Text: exact
- Depends on: none
- Overlaps: AD70 and AD71 (step `correction-reach`, Notes); AD173 (step `correction-reach` and the Notes sentence "Rework needs"); AD177 (Notes, paragraph (l))

### AD5 · `change-ledger` as drafted in `review.md`
- Units: DI-5, HI-6, HI-7, MN-338, MN-343, MN-344, MN-347
- Source: `W/drafts/review.md` › Information › `change-ledger`; `W/drafts/review.mapping.md` › Held items › H-I1, H-I2; the draft's opening paragraph: "The two Information items below are `framework.md`'s adopted `change-ledger` and `idea-ledger` items copied whole with this workflow's additions merged in place … the mapping's held items H-I1 to H-I4 name exactly what differs, and A4b adopts the differences and adds the Template fields when it moves the drafted templates" (`W/drafts/review.md:3`)
- Target: `K/framework.md` › Information › `change-ledger` (`K/framework.md:2196`)
- Kind: whole item
- Text: needs placing: two drafts hold the id. `W/drafts/complete.md:3` says its `change-ledger` "starts from `drafts/review.md`'s whole draft and merges two additions in place (held items H-I1 and H-I2 of the mapping)", and `W/drafts/complete.mapping.md:30` says "H-I1 and H-I2 name every difference; everything else is `drafts/review.md`'s text unchanged". The `review disposition` entry has no Template line in either draft; H-I2 gives it as "Template `templates/change-ledger/review-disposition.md`, added when A4b moves the drafted template" (`W/drafts/review.mapping.md:127`)
- Depends on: AD10
- Overlaps: AD57 (the same id in `complete.md`); AD26, AD43, AD44, AD45, AD69 (held additions to the same item); AD171 (the write rule "Review entry")

### AD6 · `idea-ledger` as drafted in `review.md`
- Units: DI-6, HI-8, HI-9, MN-348
- Source: `W/drafts/review.md` › Information › `idea-ledger`; `W/drafts/review.mapping.md` › Held items › H-I3, H-I4
- Target: `K/framework.md` › Information › `idea-ledger` (`K/framework.md:2159`)
- Kind: whole item
- Text: needs placing: the `review disposition` entry's Template is "`templates/idea-ledger/review-disposition.md` when moved" (`W/drafts/review.mapping.md:129`) and is not in the draft; `W/drafts/routing.md` holds a second, partial `idea-ledger` item (AD89)
- Depends on: AD11
- Overlaps: AD89; AD25 (sequencing decision entry of the same item)

### AD7 · `execution-stop`, the drafted command
- Units: DI-7
- Source: `W/drafts/review.md` › Commands › `execution-stop`; `W/drafts/review.mapping.md` › Commands
- Target: `K/framework.md` › Commands (no item `execution-stop` there now)
- Kind: whole item
- Text: exact
- Depends on: none
- Overlaps: AD52 (H-K13 rewrites one Definition sentence and the Effects)

### AD8 · template `change-ledger/review.md`
- Units: DI-63, HI-10
- Source: `W/drafts/review.mapping.md` › Held items › H-T1–H-T6 (member H-T1), and "Drafted templates"
- Target: `K/templates/change-ledger/review.md` (a file exists there now; the drafted file replaces it)
- Kind: template or example
- Text: exact
- Depends on: none
- Overlaps: AD5 (the entry's properties)

### AD9 · template `idea-ledger/review.md`
- Units: DI-75, HI-10
- Source: `W/drafts/review.mapping.md` › H-T1–H-T6 (member H-T2)
- Target: `K/templates/idea-ledger/review.md` (a file exists there now; the drafted file replaces it)
- Kind: template or example
- Text: exact
- Depends on: none
- Overlaps: AD6

### AD10 · template `change-ledger/review-disposition.md`
- Units: DI-62, HI-10
- Source: `W/drafts/review.mapping.md` › H-T1–H-T6 (member H-T3: "added")
- Target: `K/templates/change-ledger/review-disposition.md` (no file there now)
- Kind: template or example
- Text: exact
- Depends on: none
- Overlaps: AD5 (its Template field names this path)

### AD11 · template `idea-ledger/review-disposition.md`
- Units: DI-74, HI-10
- Source: `W/drafts/review.mapping.md` › H-T1–H-T6 (member H-T4: "added")
- Target: `K/templates/idea-ledger/review-disposition.md` (no file there now)
- Kind: template or example
- Text: exact
- Depends on: none
- Overlaps: AD6

### AD12 · example `examples/change-ledger/review.md`
- Units: DI-70, HI-10
- Source: `W/drafts/review.mapping.md` › H-T1–H-T6 (member H-T5: "the four replacement examples … moved to `templates/examples/`")
- Target: `K/templates/examples/change-ledger/review.md` (a file exists there now)
- Kind: template or example
- Text: exact
- Depends on: none
- Overlaps: AD175 (items 9 to 11, the K copy); AD176 (item 16, this drafted copy)

### AD13 · example `examples/idea-ledger/review.md`
- Units: DI-72, HI-10
- Source: `W/drafts/review.mapping.md` › H-T1–H-T6 (member H-T5)
- Target: `K/templates/examples/idea-ledger/review.md` (a file exists there now)
- Kind: template or example
- Text: exact
- Depends on: none
- Overlaps: none

### AD14 · example `examples/change-ledger-run.md`
- Units: DI-65, HI-10, HI-29, HI-47
- Source: `W/drafts/review.mapping.md` › H-T1–H-T6 (member H-T5); `W/drafts/execute.mapping.md` › H-T1–H-T6 (member H-T4: "replacing A1a's and K's copies"); `W/drafts/complete.mapping.md` › "Drafted templates and examples" (H-T5: "From the drafted copy (A1a, A1b): entries 9 and 10 replaced")
- Target: `K/templates/examples/change-ledger-run.md` (a file exists there now)
- Kind: template or example
- Text: exact
- Depends on: none
- Overlaps: AD175 (items 9 to 12, the K copy); AD176 (items 14 and 15, this drafted copy)

### AD15 · example `examples/idea-ledger-run.md`
- Units: DI-71, HI-10
- Source: `W/drafts/review.mapping.md` › H-T1–H-T6 (member H-T5)
- Target: `K/templates/examples/idea-ledger-run.md` (a file exists there now)
- Kind: template or example
- Text: exact
- Depends on: none
- Overlaps: none

### AD16 · example `examples/timeline.md`
- Units: DI-73, HI-10, HI-29, HI-47, MN-339
- Source: `W/drafts/review.mapping.md` › H-T1–H-T6 (member H-T5: "one phrase of `templates/examples/timeline.md` entry 12 ("review-delivery pass" → "three lines pass")"); `W/drafts/execute.mapping.md` › H-T1–H-T6 (member H-T6: "`timeline.md` replacing K's"); `W/drafts/complete.mapping.md` › "Drafted templates and examples" (H-T6)
- Target: `K/templates/examples/timeline.md` (a file exists there now; "review-delivery pass" occurs once in it, line 29)
- Kind: template or example
- Text: exact
- Depends on: none
- Overlaps: AD175 (item 13, the K copy); AD176 (item 17, this drafted copy)

### AD17 · example `examples/change-ledger/review-disposition.md`
- Units: DI-69, HI-10
- Source: `W/drafts/review.mapping.md` › H-T1–H-T6 (member H-T6: "new example")
- Target: `K/templates/examples/change-ledger/review-disposition.md` (no file there now)
- Kind: template or example
- Text: exact
- Depends on: none
- Overlaps: AD176 (item 18)

### AD18 · `review.correction-routing`: the round count across baselines (review H-R1)
- Units: HI-1
- Source: `W/drafts/review.mapping.md:122` (H-R1)
- Target: `K/framework.md` › Rules › `review.correction-routing`, after "The round count" (found once, `K/framework.md:1750`)
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: none

### AD19 · `review.rigor`: "What coverage means" (review H-R2)
- Units: HI-2
- Source: `W/drafts/review.mapping.md:123` (H-R2)
- Target: `K/framework.md` › Rules › `review.rigor`, a new paragraph after "Record rigor and coverage first" (found once, `K/framework.md:1651`)
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: none

### AD20 · `planning.minimum-sufficiency`: in review (review H-R3)
- Units: HI-3
- Source: `W/drafts/review.mapping.md:124` (H-R3)
- Target: `K/framework.md` › Rules › `planning.minimum-sufficiency`, appended to "In review" (found three times in the file, `K/framework.md:1059`, `1234`, `1978`; once inside the item, line 1059)
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: none

### AD21 · `evidence.reuse-truthfully`: a shared counterexample (review H-R5)
- Units: HI-4
- Source: `W/drafts/review.mapping.md:125` (H-R5)
- Target: `K/framework.md` › Rules › `evidence.reuse-truthfully`, appended to "Broader evidence and acceptance evidence" (found once, `K/framework.md:1483`)
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: none

### AD22 · `verification.proportionate-tests`: a repository-wide cleanup (review H-R7)
- Units: HI-5
- Source: `W/drafts/review.mapping.md:126` (H-R7)
- Target: `K/framework.md` › Rules › `verification.proportionate-tests`, appended to "Retention and broad runs" (found once, `K/framework.md:1576`)
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: AD47 (the same kind of cleanup, in the `change` item's task order)

### AD23 · the explicit `blocked` routes of `review.planning` and `review.delivery` (review H-C1)
- Units: HI-11, MN-336, MN-337, MN-342, MN-345, MN-346
- Source: `W/drafts/review.mapping.md:132` (H-C1: "drop the two explicit `blocked` routes at adoption (they repeat the default; tooling T4)"); departure D9 (`W/drafts/review.mapping.md`, "Departures")
- Target: `W/drafts/review.md` › `review.planning` › Routes, "- **blocked** → review.dispose" (line 96), and `review.delivery` › Routes (line 155); the Notes of each also say "The blocked route repeats the preamble's default only so the drafts render clean … A4b drops it at adoption" (lines 102, 161)
- Kind: edit to a draft item
- Text: needs placing: the item gives no words ("Exact text" cell: "—", `W/drafts/review.mapping.md:132`), and the route line "- **blocked** → review.dispose" is not unique in the file (lines 96 and 155); the Notes sentence on the dropped route is not named by the item
- Depends on: none
- Overlaps: AD1, AD2; AD50 (the same tooling departure for `change.execute`)

### AD24 · the planning actions' Context contingency reads the disposition entry (review H-K1)
- Units: HI-12
- Source: `W/drafts/review.mapping.md:133` (H-K1)
- Target: `K/framework.md` › `change.propose` › Context and `idea.intent` › Context ("`review.coverage`" is found three times: `K/framework.md:164` and `218` in `idea.intent`, `404` in `change.propose`)
- Kind: edit to an adopted item
- Text: needs placing: the words are given for the change ledger only, with "(and the idea ledger for `idea.intent`)" (`W/drafts/review.mapping.md:133`); the given contingency "effectively new: fresh | bounded: same" omits the values "new: same | unbounded: same" that the adopted lines hold (`K/framework.md:164`, `404`); `idea.intent`'s Notes sentence at `K/framework.md:218` also reads "the coverage on the review entry" and is not named
- Depends on: none
- Overlaps: AD77 (`idea.intent`, drafted in part); AD77 (changes to `idea.intent`); AD177 (paragraphs (a) and (d) on the same Context)

### AD25 · `idea-ledger` › sequencing decision: the single-change resolution (review H-K2)
- Units: HI-13
- Source: `W/drafts/review.mapping.md:134` (H-K2)
- Target: `K/framework.md` › Information › `idea-ledger` › sequencing decision entry
- Kind: edit to an adopted item
- Text: needs placing: the item gives no words: "one Properties addition `of` (optional) and one Write-rules sentence", and "A6 designs the routing side" (`W/drafts/review.mapping.md:134`)
- Depends on: none
- Overlaps: AD6

### AD26 · declare the `blocker` entry (review H-K3)
- Units: HI-14
- Source: `W/drafts/review.mapping.md:135` (H-K3)
- Target: "preamble `blocked-route` or the ledger items" (`W/drafts/review.mapping.md:135`)
- Kind: edit to an adopted item
- Text: needs placing: the place is a choice ("preamble `blocked-route` or the ledger items") and the words are "declare `blocker` as an entry of both ledgers (A4b, frame)" (`W/drafts/review.mapping.md:135`); the execute mapping says "H-K3 decides which ledger declares it" (`W/drafts/execute.mapping.md:64`)
- Depends on: none
- Overlaps: AD5, AD6, AD36, AD44, AD50, AD69, AD74

### AD27 · `openspec-archive-rehearsal`: the whitespace policy on every run (review H-K4)
- Units: HI-15
- Source: `W/drafts/review.mapping.md:136` (H-K4)
- Target: `K/framework.md` › Commands › `openspec-archive-rehearsal` › Definition, the sentence "At completion it also runs the bounded whitespace policy …" (found once, `K/framework.md:2548`)
- Kind: edit to an adopted item
- Text: needs placing: the item does not say whether the words replace that sentence or join it ("Definition, the sentence "At completion it also runs the bounded whitespace policy …"", `W/drafts/review.mapping.md:136`); the text ends with the source note "(R1, audit AF-1)"
- Depends on: none
- Overlaps: AD66 (complete H-K2 rewrites the first sentence of the same Definition, `K/framework.md:2548`)

### AD28 · `openspec-apply-instructions`: store discovery (review H-K5)
- Units: HI-16
- Source: `W/drafts/review.mapping.md:137` (H-K5)
- Target: `K/framework.md` › Commands › `openspec-apply-instructions` › Definition, "after the sentence naming the CLI command it runs"; and `openspec-preflight`
- Kind: edit to an adopted item
- Text: needs placing: "the propagation to status also reaches `openspec-preflight`, which runs status; A4b places that half" (`W/drafts/review.mapping.md:137`); the anchor sentence is described, not quoted (the Definition's sentence with "runs `openspec instructions apply --change <name> --json`", `K/framework.md:2531`)
- Depends on: none
- Overlaps: AD64 (complete H-F1 rewrites "Run by the action commands of `change.execute` and `review.delivery`" in the same Definition)

### AD29 · `change.write`: the writer's task standard (review H-K6)
- Units: HI-17
- Source: `W/drafts/review.mapping.md:138` (H-K6)
- Target: `K/framework.md` › Actions › `change.write` › Purpose ("so that a cheap executor can decompose and implement it step by step", found once, `K/framework.md:487`) and step `write-plan` (after "Structure the delivery tasks from the confirmed meaning and local sources so a fresh executor can follow them from repository-local sources:", found once, `K/framework.md:502`)
- Kind: edit to an adopted item
- Text: needs placing: the insert's place is "after … , before "each task names its proof"" and the given words end with "(owner 2026-11-09, for-owner question 1, item 29; agent wording of the owner's approved standard, marked draft)", which the item does not separate from the text (`W/drafts/review.mapping.md:138`)
- Depends on: AD31
- Overlaps: AD30, AD49 (`write-plan` Ref); AD268 (the owner's 2026-11-15 wording for `change.write`)

### AD30 · `change.write` › `review-plan-fidelity` (review H-K7)
- Units: HI-18
- Source: `W/drafts/review.mapping.md:139` (H-K7)
- Target: `K/framework.md` › `change.write` › step `review-plan-fidelity`, after "each task is observable, names its proof and can be followed by a fresh executor working from repository-local sources alone" (found once, `K/framework.md:507`); its `Ref`
- Kind: edit to an adopted item
- Text: needs placing: the given words carry the source note "(owner 2026-11-09, question 1)" inside them, and "`Ref` adds `work.delegation`" gives no position in the Ref list (`W/drafts/review.mapping.md:139`)
- Depends on: AD31
- Overlaps: AD29; AD268

### AD31 · `work.delegation`: one task, one worker (review H-K8)
- Units: HI-19
- Source: `W/drafts/review.mapping.md:140` (H-K8)
- Target: `K/framework.md` › Rules › `work.delegation` (`K/framework.md:1933`): a paragraph after the Statement's one paragraph; `Applies: linked` (the field is empty now, `K/framework.md:1938`)
- Kind: edit to an adopted item
- Text: needs placing: "the rule's Status `owner` and Intent are A4b's to settle with the owner" (`W/drafts/review.mapping.md:140`); the words end with the source note "(owner 2026-11-09, question 1; agent wording, marked draft; …)"
- Depends on: none
- Overlaps: AD29, AD30; AD42 (H-R4: "`work.delegation` gains nothing; A4b may link it (OF1)")

## Execute mapping (`W/drafts/execute.mapping.md`, `W/drafts/execute.md`)

### AD32 · `change.execute`, the drafted action
- Units: DI-8, HI-33, MN-291, MN-300
- Source: `W/drafts/execute.md` › Actions › `change.execute`; `W/drafts/execute.mapping.md` › "change.execute", and Held items › H-K11 ("the line moves to the Records section … as drafted", `W/drafts/execute.mapping.md:72`)
- Target: `K/framework.md` › Actions › `change.execute` (`K/framework.md:543`)
- Kind: whole item
- Text: exact
- Depends on: none
- Overlaps: AD50 (the explicit `blocked` route); AD72, AD73 (H-E1, H-E2); AD268 (Context, the `do-here` and `delegate-tasks` pair); AD117 and AD162 (Context and Profile); AD155; AD177 (Notes, paragraph (g))

### AD33 · `execute.worker`, the drafted action
- Units: DI-9
- Source: `W/drafts/execute.md` › Actions › `execute.worker`; `W/drafts/execute.mapping.md` › "execute.worker"
- Target: `K/framework.md` › Actions › `execute.worker` (`K/framework.md:599`)
- Kind: whole item
- Text: exact
- Depends on: none
- Overlaps: AD177 (Notes, paragraph (h)); AD42

### AD34 · `evidence.live-behaviour-check`, the drafted rule
- Units: DI-10
- Source: `W/drafts/execute.md` › Rules › `evidence.live-behaviour-check`; `W/drafts/execute.mapping.md` › "Rules", departure D7
- Target: `K/framework.md` › Rules (no item with this id there now)
- Kind: whole item
- Text: exact
- Depends on: none
- Overlaps: AD48 (the `live-check` role it cites); AD49 (the citation from `write-plan`)

### AD35 · template `change-ledger/evidence.md`
- Units: DI-61, HI-29
- Source: `W/drafts/execute.mapping.md:68` (H-T1–H-T6: "`templates/change-ledger/evidence.md` replaced by the drafted file")
- Target: `K/templates/change-ledger/evidence.md` (a file exists there now)
- Kind: template or example
- Text: exact
- Depends on: none
- Overlaps: AD43, AD45 (the evidence entry's properties and write rules)

### AD36 · template `change-ledger/blocker.md`
- Units: DI-59, HI-29, MN-433
- Source: `W/drafts/execute.mapping.md:68` (H-T1–H-T6: "`templates/change-ledger/blocker.md` added where H-K3 places the entry"); "Drafted templates": "H-T2 (placement: H-K3)"
- Target: `K/templates/change-ledger/blocker.md` (no file there now)
- Kind: template or example
- Text: needs placing: "added where H-K3 places the entry" (`W/drafts/execute.mapping.md:68`); H-K3's place is itself open (AD26)
- Depends on: AD26
- Overlaps: AD44, AD69, AD74 (H-T7 adds lines to this file)

### AD37 · template `change/tasks.md`
- Units: DI-64, HI-29
- Source: `W/drafts/execute.mapping.md:68` (H-T1–H-T6: "`templates/change/tasks.md` added at the path C1 settles"); open question Q5: "(C1). The path of the tasks template (`templates/change/tasks.md`, H-T3) and how the kit's overlay meets OpenSpec's `openspec: tasks` template" (`W/drafts/execute.mapping.md`, "Open questions")
- Target: `K/templates/change/tasks.md` (no file there now; `K/templates/` has no `change/` folder)
- Kind: template or example
- Text: needs placing: "added at the path C1 settles" (`W/drafts/execute.mapping.md:68`)
- Depends on: none
- Overlaps: AD268 (the matching wording in the tasks template; Q7 names "the plan's marks in the tasks template (H-T3)" as C1's)

### AD38 · example `examples/change-ledger/evidence.md`
- Units: DI-68, HI-29
- Source: `W/drafts/execute.mapping.md:68` (H-T1–H-T6, the examples), "Drafted templates" (H-T5)
- Target: `K/templates/examples/change-ledger/evidence.md` (a file exists there now)
- Kind: template or example
- Text: exact
- Depends on: none
- Overlaps: AD175 (item 12, the K copy); AD176 (item 16, this drafted copy)

### AD39 · `owner.authority`: the envelope is the grant (execute H-R1)
- Units: HI-20
- Source: `W/drafts/execute.mapping.md:59` (H-R1)
- Target: `K/framework.md` › Rules › `owner.authority`, a paragraph "**The envelope is the grant.**" after "What an approval does not reach" (found once, `K/framework.md:1841`)
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: AD169 (rewrites the first sentence of "What an approval does not reach", the paragraph this one follows)

### AD40 · `evidence.validate-relative-to-claim`: an experiment's claims (execute H-R2)
- Units: HI-21
- Source: `W/drafts/execute.mapping.md:60` (H-R2)
- Target: `K/framework.md` › Rules › `evidence.validate-relative-to-claim`, a paragraph "**An experiment's claims, one by one.**" after "Levels of claim" (found once, `K/framework.md:1396`)
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: none

### AD41 · `verification.observable-completion`: no owner work the system can do (execute H-R3)
- Units: HI-22
- Source: `W/drafts/execute.mapping.md:61` (H-R3)
- Target: `K/framework.md` › Rules › `verification.observable-completion`, one sentence appended to "When the user's burden is material" (found once, `K/framework.md:1599`)
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: none

### AD42 · `recovery.bounded`: when a session stops or is lost (execute H-R4)
- Units: HI-23, MN-297
- Source: `W/drafts/execute.mapping.md:62` (H-R4); departure D11
- Target: `K/framework.md` › Rules › `recovery.bounded` (`K/framework.md:1757`), a paragraph "**When a session stops or is lost.**" after "How to escalate" (found once, `K/framework.md:1795`)
- Kind: edit to an adopted item
- Text: needs placing: "A4b sets the paragraph's lead and may drop the labels with the owner's leave" (`W/drafts/execute.mapping.md:62`); the cell holds five numbered items, of which 4 and 5 are the owner's words quoted with dates, not rule sentences; "`work.delegation` gains nothing; A4b may link it (OF1)"
- Depends on: none
- Overlaps: AD31; AD33; AD3

### AD43 · `change-ledger` › evidence: `task` and `outcome` (execute H-I1)
- Units: HI-24
- Source: `W/drafts/execute.mapping.md:63` (H-I1)
- Target: "information `change-ledger` (as `drafts/review.md` drafts it; `framework.md`'s adopted item beneath)": Entries › evidence, and Write rules, one sentence after "Record actual automated checks and real-use observations per task proof" (found once in each of `K/framework.md:2216`, `W/drafts/review.md:309`, `W/drafts/complete.md:207`)
- Kind: edit to a draft item
- Text: needs placing: the item names "`drafts/review.md`" as the copy it joins (`W/drafts/execute.mapping.md:63`), while `W/drafts/complete.md` holds a later whole copy of the same item that starts from it and does not carry this sentence (AD57); the anchor ends mid-sentence ("per task proof" is followed by ": command or observation, result, path or commit, limitation.")
- Depends on: none
- Overlaps: AD5, AD57, AD35, AD45

### AD44 · the blocker entry's content (execute H-I2)
- Units: HI-25
- Source: `W/drafts/execute.mapping.md:64` (H-I2)
- Target: "the blocker entry (H-K3 decides which ledger declares it; A1b does not redecide)"; "the entry's content, wherever it is declared; Properties: task, step, of, safety" (`W/drafts/execute.mapping.md:64`)
- Kind: edit to an adopted item
- Text: needs placing: "wherever it is declared" (`W/drafts/execute.mapping.md:64`)
- Depends on: AD26
- Overlaps: AD36, AD50, AD69, AD74

### AD45 · `change-ledger` › evidence entries: the live check, the experiment, the pre-integration check, a stopped unit (execute H-I3)
- Units: HI-26
- Source: `W/drafts/execute.mapping.md:65` (H-I3)
- Target: `change-ledger` › Write rules, evidence entries: "after the sentence on the Verification section" (the sentence with "Verification section" is found once in each of `K/framework.md:2216`, `W/drafts/review.md:309`, `W/drafts/complete.md:207`)
- Kind: edit to an adopted item
- Text: needs placing: the item does not say which copy of `change-ledger` it joins (the adopted item, `drafts/review.md` or `drafts/complete.md`); the text ends with the source note "(owner, 2026-11-09, Q4; R2; CR1)"
- Depends on: none
- Overlaps: AD5, AD57, AD43, AD35

### AD46 · `plan.progress`: nested checkboxes (execute H-F1)
- Units: HI-27
- Source: `W/drafts/execute.mapping.md:66` (H-F1)
- Target: `K/framework.md` › Facts › `plan.progress` › Definition, one sentence after "with the CLI's completion criteria, observed through …" (found once, `K/framework.md:2372`)
- Kind: edit to an adopted item
- Text: exact (the anchor is quoted with "…"; the sentence it begins ends "which paste it with the action.", `K/framework.md:2372`)
- Depends on: none
- Overlaps: AD64 (complete H-F1 rewrites two phrases of the same Definition, the same line `K/framework.md:2372`)

### AD47 · `change` › tasks entry: a repository-wide cleanup's task order (execute H-I4)
- Units: HI-28
- Source: `W/drafts/execute.mapping.md:67` (H-I4)
- Target: `K/framework.md` › Information › `change` (`K/framework.md:2045`) › Write rules, tasks entry: one paragraph appended to "Task order" (found once, `K/framework.md:2070`)
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: AD22

### AD48 · `model-roles`: the `live-check` role (execute H-K12)
- Units: HI-30, MN-301, MN-426
- Source: `W/drafts/execute.mapping.md:69` (H-K12)
- Target: `K/framework.md` › Commands › `model-roles` › Definition, one sentence after "the keys `stage-1-plan-review` and `stage-1-change-review` serve the `reviewer` profile" (found once, `K/framework.md:2514`)
- Kind: edit to an adopted item
- Text: needs placing: the text ends with the source note "(R1, AF-4: K's item names no such role, so the rule's citation of it dangled.)" (`W/drafts/execute.mapping.md:69`), which the item does not separate from the sentence
- Depends on: none
- Overlaps: AD34; AD152 (`model-roles` Definition)

### AD49 · `change.write` › `write-plan`: cite `evidence.live-behaviour-check` (execute H-K9)
- Units: HI-31, MN-292
- Source: `W/drafts/execute.mapping.md:70` (H-K9)
- Target: `K/framework.md` › `change.write` › step `write-plan` › Ref
- Kind: edit to an adopted item
- Text: needs placing: "(a citation, no text …)" (`W/drafts/execute.mapping.md:70`); the position in the Ref list is not given
- Depends on: AD34
- Overlaps: AD29, AD30 (the same step)

### AD50 · the explicit `blocked` route of `change.execute` (execute H-K10)
- Units: HI-32, MN-296
- Source: `W/drafts/execute.mapping.md:71` (H-K10); departure D8
- Target: `W/drafts/execute.md` › `change.execute` › Routes, "- **blocked** → review.dispose" (line 64)
- Kind: edit to a draft item
- Text: needs placing: "its Information lines move to the blocker entry's declaration (H-I2)" (`W/drafts/execute.mapping.md:71`), and that declaration's place is open (AD26)
- Depends on: AD26, AD44
- Overlaps: AD32, AD23

### AD51 · `change.execute` › `tasks done`: the evidence entry as a Record (execute H-K11)
- Units: HI-33
- Source: `W/drafts/execute.mapping.md:72` (H-K11: "Exact text: as drafted")
- Target: `W/drafts/execute.md` › `change.execute` › Records and route `tasks done`
- Kind: edit to a draft item
- Text: exact
- Depends on: none
- Overlaps: AD32 (the draft already carries the change)

### AD52 · `execution-stop`: only the stopped units' own edits (execute H-K13)
- Units: HI-34
- Source: `W/drafts/execute.mapping.md:73` (H-K13); departure D12
- Target: `W/drafts/review.md` › Commands › `execution-stop`: Definition, one sentence after "leaves the delivered work and its evidence entries as they stand" (found once, line 393); Effects, replacing "no repository write beyond that line" (found once, line 396)
- Kind: edit to a draft item
- Text: needs placing: the Definition anchor ends mid-sentence in the draft, and the given words carry the closing source note "(The recommendation the owner accepted on 2026-11-09, … CR1: …)", which the item does not separate from the text (`W/drafts/execute.mapping.md:73`)
- Depends on: AD7
- Overlaps: AD7

## Complete mapping (`W/drafts/complete.mapping.md`, `W/drafts/complete.md`)

### AD53 · `change.complete`, the drafted action
- Units: DI-11
- Source: `W/drafts/complete.md` › Actions › `change.complete`; `W/drafts/complete.mapping.md` › "change.complete"
- Target: `K/framework.md` › Actions › `change.complete` (`K/framework.md:630`)
- Kind: whole item
- Text: exact
- Depends on: none
- Overlaps: AD157 (the cleanup moment at `change.complete`'s acceptance stop); AD177 (Notes, paragraph (m))

### AD54 · `recovery.mechanical-resolution`, the drafted rule
- Units: DI-12
- Source: `W/drafts/complete.md` › Rules › `recovery.mechanical-resolution`; `W/drafts/complete.mapping.md` › "Rules drafted in `drafts/complete.md` (restructure R3)"
- Target: `K/framework.md` › Rules (no item with this id there now)
- Kind: whole item
- Text: exact
- Depends on: none
- Overlaps: none

### AD55 · `recovery.spec-restoration`, the drafted rule
- Units: DI-13
- Source: `W/drafts/complete.md` › Rules › `recovery.spec-restoration`; `W/drafts/complete.mapping.md` › "Rules drafted …"
- Target: `K/framework.md` › Rules (no item with this id there now)
- Kind: whole item
- Text: exact
- Depends on: none
- Overlaps: none

### AD56 · `recovery.archived-change`, the drafted rule
- Units: DI-14
- Source: `W/drafts/complete.md` › Rules › `recovery.archived-change`; `W/drafts/complete.mapping.md` › "Rules drafted …"
- Target: `K/framework.md` › Rules (no item with this id there now)
- Kind: whole item
- Text: exact
- Depends on: none
- Overlaps: none

### AD57 · `change-ledger` as drafted in `complete.md`
- Units: DI-15, HI-40, HI-41, MN-288
- Source: `W/drafts/complete.md` › Information › `change-ledger`; `W/drafts/complete.mapping.md` › Held items › H-I1 ("merged in `drafts/complete.md`"), H-I2 ("merged in `drafts/complete.md`"); the draft's opening paragraph: the item "starts from `drafts/review.md`'s whole draft and merges two additions in place (held items H-I1 and H-I2 of the mapping)" (`W/drafts/complete.md:3`)
- Target: `K/framework.md` › Information › `change-ledger` (`K/framework.md:2196`)
- Kind: whole item
- Text: needs placing: two drafts hold the id (AD5); neither draft carries the execute mapping's held additions (AD43, AD45), the blocker entry (AD26, AD44, AD69) or the `review disposition` Template line (`W/drafts/complete.md`, Entries › review disposition: "Write: append", "Properties: of, reach, coverage, round, route")
- Depends on: AD60, AD61, AD10
- Overlaps: AD5, AD43, AD45, AD26, AD44, AD69; AD171 (the write rule "Review entry")

### AD58 · `integration-check`, the drafted command
- Units: DI-16
- Source: `W/drafts/complete.md` › Commands › `integration-check`; `W/drafts/complete.mapping.md` › "Catalogue items drafted in `drafts/complete.md`"
- Target: `K/framework.md` › Commands (no item with this id there now)
- Kind: whole item
- Text: exact
- Depends on: none
- Overlaps: none

### AD59 · `openspec-archive`, the drafted command
- Units: DI-17
- Source: `W/drafts/complete.md` › Commands › `openspec-archive`; `W/drafts/complete.mapping.md` › "Catalogue items drafted …"
- Target: `K/framework.md` › Commands (no item with this id there now)
- Kind: whole item
- Text: exact
- Depends on: none
- Overlaps: none

### AD60 · template `change-ledger/acceptance.md`
- Units: DI-58, HI-47
- Source: `W/drafts/complete.mapping.md:77` (H-T1 to H-T6: "A4b moves each to the same path under K's `templates/`"); "Drafted templates and examples" (H-T1)
- Target: `K/templates/change-ledger/acceptance.md` (a file exists there now)
- Kind: template or example
- Text: exact
- Depends on: none
- Overlaps: AD57 (the acceptance entry's properties)

### AD61 · template `change-ledger/completion.md`
- Units: DI-60, HI-47
- Source: `W/drafts/complete.mapping.md:77` (H-T1 to H-T6); "Drafted templates and examples" (H-T2)
- Target: `K/templates/change-ledger/completion.md` (a file exists there now)
- Kind: template or example
- Text: exact
- Depends on: none
- Overlaps: AD57 (the completion entry's properties)

### AD62 · example `examples/change-ledger/acceptance.md`
- Units: DI-66, HI-47
- Source: `W/drafts/complete.mapping.md:77` (H-T1 to H-T6); "Drafted templates and examples" (H-T3)
- Target: `K/templates/examples/change-ledger/acceptance.md` (a file exists there now)
- Kind: template or example
- Text: exact
- Depends on: none
- Overlaps: none

### AD63 · example `examples/change-ledger/completion.md`
- Units: DI-67, HI-47
- Source: `W/drafts/complete.mapping.md:77` (H-T1 to H-T6); "Drafted templates and examples" (H-T4)
- Target: `K/templates/examples/change-ledger/completion.md` (a file exists there now)
- Kind: template or example
- Text: exact
- Depends on: none
- Overlaps: none

### AD64 · `plan.progress` and `openspec-apply-instructions`: `change.complete` as a reader (complete H-F1)
- Units: HI-35
- Source: `W/drafts/complete.mapping.md:65` (H-F1)
- Target: `K/framework.md` › Facts › `plan.progress` › Definition (the two phrases are found once each, `K/framework.md:2372`); Commands › `openspec-apply-instructions` › Definition ("Run by the action commands of `change.execute` and `review.delivery`", found once, `K/framework.md:2531`)
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: AD46 ("The execute mapping's H-F1 changes the same fact's Definition … and is not merged here", `W/drafts/complete.mapping.md:65`); AD28 (the helper's Definition)

### AD65 · `admission`: a change whose only folder is its archive (complete H-K1)
- Units: HI-36
- Source: `W/drafts/complete.mapping.md:66` (H-K1)
- Target: `K/framework.md` › Commands › `admission` (`K/framework.md:2385`) › Definition
- Kind: edit to an adopted item
- Text: needs placing: "add to the Definition" (`W/drafts/complete.mapping.md:66`) names no sentence or position
- Depends on: none
- Overlaps: none

### AD66 · `openspec-archive-rehearsal`: called from the steps (complete H-K2)
- Units: HI-37
- Source: `W/drafts/complete.mapping.md:67` (H-K2)
- Target: `K/framework.md` › Commands › `openspec-archive-rehearsal` › Definition ("and by `change.complete`'s `archived` route command before the real archive", found once, `K/framework.md:2548`); the knock-on in `plan-readiness` ("`change.complete`'s archive route", found once, `K/framework.md:2599`)
- Kind: edit to an adopted item
- Text: needs placing: the second part is "Add to the Definition: …" with no position (`W/drafts/complete.mapping.md:67`)
- Depends on: none
- Overlaps: AD27 (review H-K4 on the same Definition)

### AD67 · `integrate`: local integration and the pre-integration check (complete H-K3)
- Units: HI-38
- Source: `W/drafts/complete.mapping.md:68` (H-K3)
- Target: `K/framework.md` › Commands › `integrate` (`K/framework.md:2471`; `integrate-paths` at line 2488 is another item) › Definition
- Kind: edit to an adopted item
- Text: needs placing: "add to the Definition" (`W/drafts/complete.mapping.md:68`) names no position
- Depends on: none
- Overlaps: AD68; AD150, AD151 (`branch-cleanup`, which the text names)

### AD68 · `branch-cleanup`: declared families, called by `integrate` (complete H-K4)
- Units: HI-39
- Source: `W/drafts/complete.mapping.md:69` (H-K4)
- Target: `K/framework.md` › Commands › `branch-cleanup` (`K/framework.md:2402`) › Definition ("or by `change.complete`'s local-only route", found once, `K/framework.md:2411`)
- Kind: edit to an adopted item
- Text: needs placing: the first part is "Add to the Definition: …" with no position (`W/drafts/complete.mapping.md:69`); the Definition is also replaced by sessions H-S9 (AD150)
- Depends on: AD67
- Overlaps: AD150, AD151

### AD69 · the blocker entry at `change.complete` (complete H-I3)
- Units: HI-42
- Source: `W/drafts/complete.mapping.md:72` (H-I3)
- Target: `change-ledger`, the blocker entry
- Kind: edit to an adopted item
- Text: needs placing: "(not merged; joins the execute mapping's held blocker item, whose placement is A4b's)" (`W/drafts/complete.mapping.md:72`)
- Depends on: AD26, AD44
- Overlaps: AD44, AD36, AD74, AD57

### AD70 · `review.dispose` › `correction-reach`: a waiver past the round limit (complete H-D1)
- Units: HI-43
- Source: `W/drafts/complete.mapping.md:73` (H-D1)
- Target: `W/drafts/review.md` › `review.dispose` › `correction-reach`, "add after the sentence on the round limit"
- Kind: edit to a draft item
- Text: needs placing: "after the sentence on the round limit" quotes no sentence; in the step, the body sentence that begins "The round: two correction rounds run unattended" and the field "Stop: only if the round limit is reached without owner direction" (`W/drafts/review.md:221`) both concern it
- Depends on: none
- Overlaps: AD4, AD71; AD173 (another sentence of the same step body)

### AD71 · `review.dispose`: a blocker of `change.complete` that needs only the owner (complete H-D2)
- Units: HI-44
- Source: `W/drafts/complete.mapping.md:74` (H-D2)
- Target: `W/drafts/review.md` › `review.dispose` › `correction-reach`, and Notes ("Resume goes to the action that raised the lines (review.planning, review.delivery or a producing action's self-check)", found once, line 285)
- Kind: edit to a draft item
- Text: needs placing: "Add to `correction-reach`" (`W/drafts/complete.mapping.md:74`) names no position
- Depends on: none
- Overlaps: AD4, AD70; AD173

### AD72 · `change.execute` › `are-the-tasks-done`: the blocker entry after the archive (complete H-E1)
- Units: HI-45
- Source: `W/drafts/complete.mapping.md:75` (H-E1)
- Target: `W/drafts/execute.md` › `change.execute` › `are-the-tasks-done` ("the one unit of work is the recorded check failure, read from the archived ledger's evidence entry", found once, line 23)
- Kind: edit to a draft item
- Text: exact
- Depends on: none
- Overlaps: AD32

### AD73 · `change.execute` Notes: the archived correction kept (complete H-E2)
- Units: HI-46
- Source: `W/drafts/complete.mapping.md:76` (H-E2)
- Target: `W/drafts/execute.md` › `change.execute` › Notes ("The archived correction (KM-11) is a scope condition on `are-the-tasks-done`, `next-tasks` and the tasks done route, pending A1c (departure D4).", found once, line 74)
- Kind: edit to a draft item
- Text: exact
- Depends on: none
- Overlaps: AD32; AD177 (paragraph (g) added to the same Notes)

### AD74 · template `change-ledger/blocker.md`: the stop's kind (complete H-T7)
- Units: HI-48
- Source: `W/drafts/complete.mapping.md:78` (H-T7)
- Target: `W/drafts/templates/change-ledger/blocker.md` ("What stopped", line 21; "What would unblock it", line 29; each found once), to be moved to `K/templates/change-ledger/blocker.md` (AD36)
- Kind: template or example
- Text: needs placing: "Add the property line" (`W/drafts/complete.mapping.md:78`) names no position among the file's property lines
- Depends on: AD36
- Overlaps: AD36, AD44, AD69

## Routing mapping (`W/drafts/routing.mapping.md`, `W/drafts/routing.md`)

### AD75 · preamble `follow-ups`, the drafted topic
- Units: DI-18
- Source: `W/drafts/routing.md` › Preamble › `follow-ups` (line 13); `W/drafts/routing.mapping.md:239` (H-R12: "the preamble topic `follow-ups` (placed after `open-items`)")
- Target: `K/framework.md` › Preamble, after `open-items` (`## open-items`, found once, `K/framework.md:137`)
- Kind: whole item
- Text: exact
- Depends on: AD88 (information `follow-ups`), AD91 (helper `follow-up`), AD79, AD83, AD84, AD85, AD86 (the new rules it cites)
- Overlaps: AD76; AD121 (the three reconciling sentences answer H-A4b-5, `W/drafts/routing.mapping.md:358`); AD159 ("**Start now.**" and "**Another repository.**")

### AD76 · preamble `open-items`: follow-ups for this target (routing H-R2)
- Units: DI-19, HI-50, MN-368
- Source: `W/drafts/routing.md` › Preamble › `open-items` (line 90); `W/drafts/routing.mapping.md:190` (H-R2)
- Target: `K/framework.md` › Preamble › `open-items` › Statement (`K/framework.md:137`; anchors "any blocker that stopped this action;" and "It applies only the lines routed here and never assesses, disposes or confirms them again.", each found once)
- Kind: partial item
- Text: needs placing: "Statement: add the four paragraphs "Follow-ups for this target.", "What to do with one.", "During execution." and "Before a close." exactly as drafted" (`W/drafts/routing.mapping.md:193`) names no position in the Statement; the draft holds them in that order
- Depends on: AD90 (fact `follow-ups.open`), AD91 (helper `follow-up`)
- Overlaps: AD114 (H-R2's last bullet: "The card of `review.dispose` changes: held item H-R18"); AD111 (schema §6b clause on the same list)

### AD77 · `idea.intent`, the changed elements (routing H-R1)
- Units: DI-20, HI-49
- Source: `W/drafts/routing.md` › Actions › `idea.intent` (line 118); `W/drafts/routing.mapping.md:176` (H-R1)
- Target: `K/framework.md` › Actions › `idea.intent` (`K/framework.md:155`): Purpose, steps `read-context`, `review-objective`, `approve-and-pursue-now`, `write-intent`, `record-evidence`, Routes and Notes; the quoted anchors at lines 177–188 of the mapping are each found once in K
- Kind: partial item
- Text: needs placing: in Notes, "Add: "A route elsewhere that writes the disposition has nothing left to route, …"" (`W/drafts/routing.mapping.md:188`) names no position in the Notes; the Ref additions ("Ref: add helpers `follow-up`", "Ref: add rules `routing.close-with-a-trace`, `routing.follow-up-outcomes`", lines 178, 183, 185) name no position in the Ref lists
- Depends on: AD84, AD85 (rules cited in Ref), AD91 (helper `follow-up`)
- Overlaps: AD24 (the planning actions' Context contingency); AD177 (Notes, paragraphs (a) and (d)); the template `K/templates/idea/intent.md` part of H-R1 is withdrawn: "the added instruction line is withdrawn (D10)" (`W/drafts/routing.mapping.md:189`)

### AD78 · `routing.owner-messages`, replaced whole
- Units: DI-21
- Source: `W/drafts/routing.md` › Rules › `routing.owner-messages` (line 156); `W/drafts/routing.mapping.md:239` (H-R12: "replaced whole by the drafted items")
- Target: `K/framework.md` › Rules › `routing.owner-messages` (`K/framework.md:925`)
- Kind: whole item
- Text: exact
- Depends on: AD79 (`routing.feedback`), AD86 (`routing.focus`), which it cites
- Overlaps: AD121 (H-A4b-5 (d), "New requests and switches"); AD122 (H-A4b-6 D1 to D4)

### AD79 · `routing.feedback`, the drafted rule
- Units: DI-22
- Source: `W/drafts/routing.md` › Rules › `routing.feedback` (line 192); `W/drafts/routing.mapping.md:239` (H-R12)
- Target: `K/framework.md` › Rules (new item; no `routing.feedback` heading in K)
- Kind: whole item
- Text: needs placing: "The new rules … are added" (`W/drafts/routing.mapping.md:239`) names no position among K's Rules
- Depends on: none
- Overlaps: AD121 (H-A4b-5 (b) and (d), "During execution"); AD122 (H-A4b-6 D5 to D8); AD99 (adapter A3)

### AD80 · `routing.working-mode`, replaced whole
- Units: DI-23
- Source: `W/drafts/routing.md` › Rules › `routing.working-mode` (line 220); `W/drafts/routing.mapping.md:239` (H-R12)
- Target: `K/framework.md` › Rules › `routing.working-mode` (`K/framework.md:938`)
- Kind: whole item
- Text: exact
- Depends on: none
- Overlaps: AD119 (H-A4b-3, the DIRECT wording); AD122 (H-A4b-6 D9, D10)

### AD81 · `routing.target`, replaced whole
- Units: DI-24
- Source: `W/drafts/routing.md` › Rules › `routing.target` (line 261); `W/drafts/routing.mapping.md:239` (H-R12)
- Target: `K/framework.md` › Rules › `routing.target` (`K/framework.md:955`)
- Kind: whole item
- Text: exact
- Depends on: AD83 (`routing.primary-idea-first`), which it cites
- Overlaps: AD122 (H-A4b-6 D11 to D15); AD269 (the sentence on "today's kit", D11)

### AD82 · `routing.entry-action`, replaced whole
- Units: DI-25
- Source: `W/drafts/routing.md` › Rules › `routing.entry-action` (line 302); `W/drafts/routing.mapping.md:239` (H-R12)
- Target: `K/framework.md` › Rules › `routing.entry-action` (`K/framework.md:971`)
- Kind: whole item
- Text: exact
- Depends on: AD79 (`routing.feedback`), which it cites
- Overlaps: AD121 (H-A4b-5 (c)); AD122 (H-A4b-6 D16 to D18); AD94 (the pointer "(Adapter A2)")

### AD83 · `routing.primary-idea-first`, the drafted rule
- Units: DI-26
- Source: `W/drafts/routing.md` › Rules › `routing.primary-idea-first` (line 344); `W/drafts/routing.mapping.md:239` (H-R12)
- Target: `K/framework.md` › Rules (new item)
- Kind: whole item
- Text: needs placing: "The new rules … are added" (`W/drafts/routing.mapping.md:239`) names no position among K's Rules
- Depends on: AD84 (`routing.close-with-a-trace`), which it cites
- Overlaps: AD121 (H-A4b-5 (a), "The other sides"); AD122 (H-A4b-6 D19, D20, D22); AD96, AD97 (adapter A4, A5)

### AD84 · `routing.close-with-a-trace`, the drafted rule
- Units: DI-27
- Source: `W/drafts/routing.md` › Rules › `routing.close-with-a-trace` (line 375); `W/drafts/routing.mapping.md:239` (H-R12)
- Target: `K/framework.md` › Rules (new item)
- Kind: whole item
- Text: needs placing: "The new rules … are added" (`W/drafts/routing.mapping.md:239`) names no position among K's Rules
- Depends on: AD85 (`routing.follow-up-outcomes`), which it cites
- Overlaps: AD102 (the template sections "## Trace" and "## Other open items" are drafted under this rule)

### AD85 · `routing.follow-up-outcomes`, the drafted rule
- Units: DI-28
- Source: `W/drafts/routing.md` › Rules › `routing.follow-up-outcomes` (line 441); `W/drafts/routing.mapping.md:239` (H-R12)
- Target: `K/framework.md` › Rules (new item)
- Kind: whole item
- Text: needs placing: "The new rules … are added" (`W/drafts/routing.mapping.md:239`) names no position among K's Rules
- Depends on: AD84 (`routing.close-with-a-trace`), AD91 (helper `follow-up`)
- Overlaps: AD157 (paragraphs "**Cleanup.**", "**A cleanup answer.**", "**At the close.**")

### AD86 · `routing.focus`, the drafted rule
- Units: DI-29
- Source: `W/drafts/routing.md` › Rules › `routing.focus` (line 480); `W/drafts/routing.mapping.md:239` (H-R12)
- Target: `K/framework.md` › Rules (new item)
- Kind: whole item
- Text: needs placing: "The new rules … are added" (`W/drafts/routing.mapping.md:239`) names no position among K's Rules
- Depends on: AD92 (command `session-label`), which it cites
- Overlaps: AD120 (H-A4b-4, "Check before acting"); AD122 (H-A4b-6 D23, D24); AD163

### AD87 · `routing.focus-reminder`, the rule held in reserve
- Units: DI-30
- Source: `W/drafts/routing.md` › Rules › `routing.focus-reminder` (line 521); `W/drafts/routing.mapping.md:239` (H-R12)
- Target: `K/framework.md` › Rules (new item)
- Kind: whole item
- Text: needs placing: "`routing.focus-reminder` is added only if it is marked adopted" (`W/drafts/routing.mapping.md:239`); its Status reads "held in reserve; not adopted (design D8: adopted only if the live check fails without it and passes with it)" (`W/drafts/routing.md:524`)
- Depends on: AD86
- Overlaps: AD122 (H-A4b-6 D26, the Status line); AD119, AD120 (the live runs with and without the reminder)

### AD88 · information `follow-ups` and its template (routing H-R16)
- Units: DI-31, HI-64
- Source: `W/drafts/routing.md` › Information › `follow-ups` (line 544); `W/drafts/routing.mapping.md:247` (H-R16)
- Target: `K/framework.md` › Information (new item); `K/templates/follow-ups/follow-up.md` (no file there; K has no `templates/follow-ups/` folder)
- Kind: whole item
- Text: needs placing: "Add the item exactly as drafted" (`W/drafts/routing.mapping.md:247`) names no position among K's Information items; the template's words are "the block under the drafted item"
- Depends on: AD91 (helper `follow-up`)
- Overlaps: none

### AD89 · `idea-ledger`: the disposition entry and `superseded` (routing H-R3)
- Units: DI-32, HI-51
- Source: `W/drafts/routing.md` › Information › `idea-ledger` (line 620, Write rules only); `W/drafts/routing.mapping.md:195` (H-R3)
- Target: `K/framework.md` › Information › `idea-ledger` (`K/framework.md:2159`), "the whole item as `drafts/review.md` carries it" (`W/drafts/review.md:340`); the three quoted anchors are each found once in K and once in `W/drafts/review.md`
- Kind: partial item
- Text: needs placing: "Write rules: add the passage "Disposition entry." exactly as drafted" (`W/drafts/routing.mapping.md:198`) names no position in the Write rules
- Depends on: AD6 (the item as `drafts/review.md` carries it); AD84 (cited)
- Overlaps: AD6; AD25 (the sequencing decision entry of the same item); AD102 (the disposition template)

### AD90 · fact `follow-ups.open` (routing H-R15)
- Units: DI-33, HI-63
- Source: `W/drafts/routing.md` › Facts › `follow-ups.open` (line 629); `W/drafts/routing.mapping.md:246` (H-R15)
- Target: `K/framework.md` › Facts (new item; `# Facts` at `K/framework.md:2243`)
- Kind: whole item
- Text: needs placing: "Add the fact exactly as drafted" (`W/drafts/routing.mapping.md:246`) names no position among K's Facts
- Depends on: AD91 (helper `follow-up`, which observes it)
- Overlaps: AD76; AD111 (schema §6b)

### AD91 · command `follow-up`, the drafted helper
- Units: DI-34
- Source: `W/drafts/routing.md` › Commands › `follow-up` (line 648); `W/drafts/routing.mapping.md:239` (H-R12)
- Target: `K/framework.md` › Commands (new item; `# Commands` at `K/framework.md:2383`)
- Kind: whole item
- Text: needs placing: "the commands `follow-up` and `session-label` are added" (`W/drafts/routing.mapping.md:239`) names no position among K's Commands
- Depends on: AD88
- Overlaps: AD239 (the helper's implementation, held for A1d)

### AD92 · command `session-label`, the drafted helper
- Units: DI-35
- Source: `W/drafts/routing.md` › Commands › `session-label` (line 685); `W/drafts/routing.mapping.md:239` (H-R12)
- Target: `K/framework.md` › Commands (new item)
- Kind: whole item
- Text: needs placing: "the commands `follow-up` and `session-label` are added" (`W/drafts/routing.mapping.md:239`) names no position among K's Commands
- Depends on: none
- Overlaps: AD156 ("**Where it is kept.**", "**Who writes it.**"); AD122 (H-A4b-6 D25); AD120 (H-A4b-4)

### AD93 · Adapter A1 "Target kinds"
- Units: DI-36
- Source: `W/drafts/routing.md` › Adapter › A1 (line 726)
- Target: none named: neither `W/drafts/routing.mapping.md` nor K names a place for the adapter list; K has no "Adapter" heading
- Kind: whole item
- Text: needs placing: no target is named; O17 records that "the "Adapter" list stays" (`W/drafts/routing.mapping.md:451`)
- Depends on: AD81
- Overlaps: AD122 (H-A4b-6 D11, "Target kinds"); AD269

### AD94 · Adapter A2 "Entry actions"
- Units: DI-37
- Source: `W/drafts/routing.md` › Adapter › A2 (line 730)
- Target: none named (as AD93)
- Kind: whole item
- Text: needs placing: no target is named; H-A4b-6 D16 proposes "Replace "(Adapter A2)" with the entry table itself, or with a pointer the session can follow (for-owner Q15)" (`W/drafts/routing.mapping.md:303`)
- Depends on: AD82
- Overlaps: AD82; AD122 (D16)

### AD95 · Adapter A3 "Owner feedback"
- Units: DI-38
- Source: `W/drafts/routing.md` › Adapter › A3 (line 747)
- Target: none named (as AD93)
- Kind: whole item
- Text: needs placing: no target is named
- Depends on: AD79
- Overlaps: none

### AD96 · Adapter A4 "Route elsewhere"
- Units: DI-39
- Source: `W/drafts/routing.md` › Adapter › A4 (line 751)
- Target: none named (as AD93)
- Kind: whole item
- Text: needs placing: no target is named
- Depends on: AD83, AD84
- Overlaps: none

### AD97 · Adapter A5 "Withdraw"
- Units: DI-40
- Source: `W/drafts/routing.md` › Adapter › A5 (line 762)
- Target: none named (as AD93)
- Kind: whole item
- Text: needs placing: no target is named
- Depends on: AD84
- Overlaps: none

### AD98 · Adapter A6 "The label in place of the frame"
- Units: DI-41
- Source: `W/drafts/routing.md` › Adapter › A6 (line 766)
- Target: none named (as AD93)
- Kind: whole item
- Text: needs placing: no target is named
- Depends on: AD86, AD92
- Overlaps: none

### AD99 · Adapter A7 "Launches"
- Units: DI-42
- Source: `W/drafts/routing.md` › Adapter › A7 (line 770)
- Target: none named (as AD93)
- Kind: whole item
- Text: needs placing: no target is named; the item reads "Until roadmap item A6b designs them, today's session helper still handles session launches" (`W/drafts/routing.md:772`)
- Depends on: none
- Overlaps: AD158 (adapter A7)

### AD100 · the paragraph "What the routing layer is", with the rules (routing H-R12)
- Units: HI-60
- Source: `W/drafts/routing.mapping.md:239` (H-R12)
- Target: `K/framework.md`, "with the rules"; the paragraph is `W/drafts/routing.md:5`
- Kind: partial item
- Text: needs placing: "A4b places the paragraph "What the routing layer is" from the draft's opening in `framework.md`, with the rules" (`W/drafts/routing.mapping.md:239`) names no position; the rest of H-R12 is in AD75, AD78 to AD87, AD91, AD92
- Depends on: AD78, AD80, AD81, AD82
- Overlaps: none

### AD101 · `change-ledger` and the ledgers' follow-up templates (routing H-R4)
- Units: HI-52
- Source: `W/drafts/routing.mapping.md:200` (H-R4)
- Target: `K/framework.md` › `change-ledger`; `K/templates/change-ledger/completion.md`
- Kind: edit to an adopted item
- Text: needs placing: withdrawn
- Depends on: none
- Overlaps: none
- Adoption: none: "Withdrawn (D10)" (`W/drafts/routing.mapping.md:200`); "The follow-up file and its template are H-R16" (AD88)

### AD102 · template `idea-ledger/disposition.md`: `superseded`, "## Trace", "## Other open items" (routing H-R5)
- Units: HI-53
- Source: `W/drafts/routing.mapping.md:201` (H-R5)
- Target: `K/templates/idea-ledger/disposition.md` (exists); anchors "outcome: withdrawn | became | absorbed | realized" and "by the routing layer when another target absorbs the idea (absorbed)" each found once
- Kind: template or example
- Text: needs placing: "Add the sections "## Trace" and "## Other open items" exactly as drafted under `routing.close-with-a-trace`" (`W/drafts/routing.mapping.md:201`) names no position among the template's sections
- Depends on: AD84
- Overlaps: AD89; AD11 (the other `idea-ledger` template held for move)

### AD103 · `change.propose`: follow-ups settled at the stop (routing H-R6)
- Units: HI-54
- Source: `W/drafts/routing.mapping.md:202` (H-R6)
- Target: `K/framework.md` › Actions › `change.propose` (`K/framework.md:395`): steps `review-solution`, `approve-meaning`, `write-meaning`, routes **meaning written**, **route elsewhere**, **withdraw**, Notes; the quoted anchors are each found once in K
- Kind: edit to an adopted item
- Text: needs placing: in Notes, "Add: "A route elsewhere that writes the disposition has nothing left to route: …"" (`W/drafts/routing.mapping.md:211`) names no position; "Step `approve-meaning`, text (the step has only its question): add …" and the Ref additions name no position
- Depends on: AD84, AD85, AD91
- Overlaps: AD164 (`change.propose`, the same steps)

### AD104 · `change.complete` › `owner-acceptance`: the follow-ups at the acceptance stop (routing H-R7)
- Units: HI-55
- Source: `W/drafts/routing.mapping.md:212` (H-R7)
- Target: `W/drafts/complete.md` › `change.complete` › `owner-acceptance` (anchors "**Last item of a sequence:**", "**Routed owner questions:**" and "an open line with what the owner did not accept and why", each found once)
- Kind: edit to a draft item
- Text: needs placing: "Text: add "**Follow-ups:** …"" (`W/drafts/routing.mapping.md:213`) names no position in the step's text; "Ref: add rule `routing.follow-up-outcomes`; helpers `follow-up`" names no position
- Depends on: AD53 (the drafted action), AD85, AD91
- Overlaps: AD53; the addition to "**The acceptance entry:**" is "Withdrawn (D10)" (`W/drafts/routing.mapping.md:219`)

### AD105 · `change.complete`, other elements: the guard reads the follow-ups (routing H-R8)
- Units: HI-56
- Source: `W/drafts/routing.mapping.md:220` (H-R8)
- Target: `W/drafts/complete.md` › `change.complete`: Purpose, steps `ready-to-archive`, `record-completion`, routes **blocked**, **archived** (anchor "writes `idea-ledger`: disposition entry (realized), when the owner confirms the sequence's objective is realized" found once)
- Kind: edit to a draft item
- Text: needs placing: "Step `ready-to-archive`, text: add "**The follow-ups:** …"" (`W/drafts/routing.mapping.md:222`) names no position; the Blocked if and Ref additions name no position
- Depends on: AD53, AD85, AD91
- Overlaps: AD53; AD69, AD74 (the blocker entry at `change.complete` and the stop kinds)

### AD106 · the worker returns in `drafts/execute.md` (routing H-R9)
- Units: HI-57
- Source: `W/drafts/routing.mapping.md:226` (H-R9, first two bullets)
- Target: `W/drafts/execute.md` › `execute.worker` › route **return** › Information (anchor "drafts `change-ledger`: evidence entries, each with its outcome: done, partly done, or blocked", found once); `change.execute` › `delegate-tasks` › Expects
- Kind: edit to a draft item
- Text: needs placing: "`change.execute` › `delegate-tasks`, Expects (`drafts/execute.md`): add the line …" (`W/drafts/routing.mapping.md:228`) names no position in Expects
- Depends on: AD32, AD33, AD91
- Overlaps: AD32, AD33; AD268 (`delegate-tasks`)

### AD107 · the worker returns in `K/framework.md` (routing H-R9)
- Units: HI-57
- Source: `W/drafts/routing.mapping.md:226` (H-R9, third and fourth bullets)
- Target: `K/framework.md` › `research.execute` › route **return** › Information; `idea.research` (`K/framework.md:222`) › `delegate-research` › Expects
- Kind: edit to an adopted item
- Text: needs placing: "`research.execute`, route **return**, Information (`framework.md`): add the line …" and "`idea.research` › `delegate-research`, Expects (`framework.md`): add the line …" (`W/drafts/routing.mapping.md:229-230`) name no position
- Depends on: AD91
- Overlaps: none

### AD108 · `review.dispose`: two carriers of "elsewhere" (routing H-R10)
- Units: HI-58
- Source: `W/drafts/routing.mapping.md:232` (H-R10, first two bullets)
- Target: `W/drafts/review.md` › `review.dispose` › `verify-each-finding` ("a separate valuable outcome is rejected here with its reason and becomes a new idea through the owner;", found once) and › `correction-reach` ("fix this change's own side here and leave the other target to its own path.", found once, line 218)
- Kind: edit to a draft item
- Text: exact
- Depends on: AD4, AD75
- Overlaps: AD4; AD70, AD71 (`correction-reach`); AD114 (`verify-each-finding`); AD173

### AD109 · `build.coding`: unrelated cleanup is a follow-up (routing H-R10)
- Units: HI-58
- Source: `W/drafts/routing.mapping.md:235` (H-R10, third bullet)
- Target: `K/framework.md` › Rules › `build.coding` › "Cleanup and unrelated edits." ("unrelated pre-existing cleanup is follow-up unless in scope", found once, `K/framework.md:1632`)
- Kind: edit to an adopted item
- Text: exact
- Depends on: AD75
- Overlaps: AD22 (review H-R7, a repository-wide cleanup)

### AD110 · the label in `admission` and `record-header` (routing H-R11)
- Units: HI-59
- Source: `W/drafts/routing.mapping.md:236` (H-R11)
- Target: `K/framework.md` › helper `admission` › Definition (the quoted sentence, found once, `K/framework.md:2394`); preamble `record-header` › Statement ("the working mode and the target are the routing layer's", found once)
- Kind: edit to an adopted item
- Text: exact
- Depends on: AD92
- Overlaps: AD65 (complete H-K1, `admission`)

### AD111 · schema §5 and §6b: the follow-up record (routing H-R13)
- Units: HI-61
- Source: `W/drafts/routing.mapping.md:240` (H-R13)
- Target: `K/schema/action-schema.md` › §5 "Records" (line 214) and §6b (line 375)
- Kind: schema edit
- Text: needs placing: "Two sentences for A4b and C1 to place in §5" and, for §6b, "in its list of what the open items hold: add …" (`W/drafts/routing.mapping.md:240`) name no position
- Depends on: AD75, AD90, AD91
- Overlaps: AD267 (schema §5); AD26 (the blocker entry it compares with)

### AD112 · `idea.propose-sequence`: the follow-ups at the stop (routing H-R14)
- Units: HI-62
- Source: `W/drafts/routing.mapping.md:241` (H-R14)
- Target: `K/framework.md` › Actions › `idea.propose-sequence` (`K/framework.md:328`): steps `approve-sequence`, `write-sequence`
- Kind: edit to an adopted item
- Text: needs placing: "Step `approve-sequence`, text: add …" (`W/drafts/routing.mapping.md:242`) names no position; the Ref additions name no position
- Depends on: AD85, AD91
- Overlaps: none

### AD113 · `change.execute`: the check at each task boundary (routing H-R17)
- Units: HI-65
- Source: `W/drafts/routing.mapping.md:248` (H-R17; "Locators are at `7a8e4bd7`")
- Target: `W/drafts/execute.md` › `change.execute` › `plan-executable` ("Explore is never activated; the observation is kept in the evidence entry.", found once, line 28), route **blocked** › Information (both anchors found once, line 69), Notes (anchor found once, line 72)
- Kind: edit to a draft item
- Text: needs placing: "Step `plan-executable`, Ref: add helpers `follow-up`" (`W/drafts/routing.mapping.md:250`) names no position in the Ref list; the other parts give words and a found anchor
- Depends on: AD32, AD91
- Overlaps: AD32; AD50 (the explicit `blocked` route); AD117 (Context and Profile); AD155 (the blocked route's Information); AD268

### AD114 · `review.dispose`: follow-ups as an input (routing H-R18, C3-1)
- Units: HI-66, HI-87
- Source: `W/drafts/routing.mapping.md:256` (H-R18); `W/drafts/routing.mapping.md:353` (C3-1: "is held item H-R18, with its text")
- Target: `W/drafts/review.md` › `review.dispose` › `read-open-items` (anchor found once, line 212), `verify-each-finding` (add at the end); › Information `change-ledger` › Write rules › "Review disposition entry."
- Kind: edit to a draft item
- Text: needs placing: the anchor "its `of` names the review entries and line numbers, and any blocker, it disposes;" is found twice in `W/drafts/review.md` (lines 310 in `change-ledger` and 359 in `idea-ledger`) and once in `W/drafts/complete.md` (line 208); the item names "Information `change-ledger`" of `drafts/review.md`, while `W/drafts/complete.md` holds a later whole copy of `change-ledger` (AD57)
- Depends on: AD4, AD5, AD57
- Overlaps: AD4; AD108 (`verify-each-finding`); AD76 (H-R2 names this change); AD5, AD57 (the Write rules); AD173

### AD115 · `review.delivery`: a follow-up the delivery carried out (routing H-R19)
- Units: HI-67
- Source: `W/drafts/routing.mapping.md:261` (H-R19)
- Target: `W/drafts/review.md` › `review.delivery` (line 104)
- Kind: edit to a draft item
- Text: needs placing: "Add to `review.delivery`'s text" (`W/drafts/routing.mapping.md:261`) names no step or position; "Ref: add helpers `follow-up`" names no position
- Depends on: AD2, AD91
- Overlaps: AD2; AD23

### AD116 · `review.planning`: aligned proposed ideas (routing H-R20)
- Units: HI-68
- Source: `W/drafts/routing.mapping.md:262` (H-R20)
- Target: `W/drafts/review.md` › `review.planning` › `objective-sound` ("unique among existing ideas and active changes (every idea's summary and the accepted specs read);", found once, line 31) and `solution-follows` ("no other idea or change should absorb this one;", found once, line 41)
- Kind: edit to a draft item
- Text: needs placing: "Both steps, Ref: add rule `routing.follow-up-outcomes`; helpers `follow-up`" names no position; "the launching step passes the aligned proposed ideas, with their analysis notes, into the worker's packet" (`W/drafts/routing.mapping.md:266`) gives no words
- Depends on: AD1, AD85, AD91
- Overlaps: AD1; AD166 (the drafted `review.planning`); AD165 (K `review.planning`, the same anchor at `K/framework.md:699`)

### AD117 · `change.execute`: Context and Profile after the owner's Q7 answer (routing H-A4b-1)
- Units: HI-74, MN-290, MN-421
- Source: `W/drafts/routing.mapping.md:276` (H-A4b-1)
- Target: `W/drafts/execute.md` › `change.execute` (Context `same`, Profile `planner`)
- Kind: recorded decision to apply
- Text: needs placing: the item gives no words: "the owner's Q7 answer, as changed on 2026-11-15 (one fresh executor at the plan's highest level), is recorded only in `drafts/execute.mapping.md`. A4b applies it to the draft when it adopts." (`W/drafts/routing.mapping.md:276`)
- Depends on: AD268
- Overlaps: AD32; AD113; AD162; AD1 (route `plan passed`'s target)

### AD118 · the `worker` profile after the owner's Q7 answer (routing H-A4b-2)
- Units: HI-75
- Source: `W/drafts/routing.mapping.md:277` (H-A4b-2)
- Target: `K/framework.md` › Profiles › `worker`; the execute mapping's H-K12 (AD48); "C1's input"
- Kind: recorded decision to apply
- Text: needs placing: the item gives no words: "A4b applies the Q7 decision to the profile, to the execute mapping's H-K12 and to C1's input together" (`W/drafts/routing.mapping.md:277`)
- Depends on: AD268
- Overlaps: AD48

### AD119 · live proof of the DIRECT wording (routing H-A4b-3)
- Units: HI-76, MN-365
- Source: `W/drafts/routing.mapping.md:278` (H-A4b-3)
- Target: `routing.working-mode` › DIRECT, "in the adopted rule set before cutover"
- Kind: open point
- Text: needs placing: "A4b adopts `routing.working-mode` › DIRECT as the owner answers for-owner Q10, and proves that wording live in the adopted rule set before cutover" (`W/drafts/routing.mapping.md:278`); the evidence is "no say-back before the edit in 6 of 6 runs"
- Depends on: AD80
- Overlaps: AD80; AD272

### AD120 · the label re-read: the write shows the label it replaces (routing H-A4b-4)
- Units: HI-77, HI-130, MN-371, MN-432
- Source: `W/drafts/routing.mapping.md:279` (H-A4b-4)
- Target: command `session-label` and `routing.focus` › "Check before acting"
- Kind: open point
- Text: needs placing: "A4b, with A6b's design of `session-label`, makes the write show the label it replaces, so the comparison happens in the write itself, and proves it live" (`W/drafts/routing.mapping.md:279`); the sessions mapping settles it as "`set` and `clear` return the label they replaced" (`W/drafts/sessions.mapping.md:919`)
- Depends on: AD92
- Overlaps: AD86, AD92; AD156; AD272

### AD121 · always-on sentences that read against design D10 (routing H-A4b-5, C3-2)
- Units: HI-78, HI-88, MN-353, MN-360, MN-361
- Source: `W/drafts/routing.mapping.md:280-285` (H-A4b-5 (a) to (d)); `W/drafts/routing.mapping.md:354` (C3-2: "is part (a) of held item H-A4b-5")
- Target: (a) `routing.primary-idea-first` › "The other sides" (the "Now" text found once, `W/drafts/routing.md:360`); (b) `routing.feedback`, after "A specific revision."; (c) `routing.entry-action` › "Latest admitted action"; (d) `routing.owner-messages` › "New requests and switches" and `routing.feedback` › "During execution"
- Kind: open point
- Text: needs placing: "A4b adopts the proposed text, or its own, and proves it live with H-A4b-3 and H-A4b-4" (`W/drafts/routing.mapping.md:280`); (c) "If it should move into the Statement"; (d) "A4b decides whether each needs a change"
- Depends on: AD78, AD79, AD82, AD83
- Overlaps: AD75 (the reconciling sentences of the preamble `follow-ups`, `W/drafts/routing.mapping.md:358`); AD122; AD273

### AD122 · the wording of the always-on set, D1 to D26 (routing H-A4b-6)
- Units: HI-79, MN-354, MN-355, MN-356, MN-357
- Source: `W/drafts/routing.mapping.md:287-312` (H-A4b-6, 25 entries; D21 has none)
- Target: the Statements of the seven `Applies: always` rules, the `session-label` Definition and `routing.focus-reminder`'s Status, each entry naming its rule and paragraph
- Kind: open point
- Text: needs placing: "A4b adopts the proposed text, or its own, and proves the adopted set live with H-A4b-3 and H-A4b-4" (`W/drafts/routing.mapping.md:287`); D10 "A4b checks the two explanations against the rules it adopts"; D22 "A4b confirms this reading"; D25 "A4b may remove that sentence instead"
- Depends on: AD78, AD79, AD80, AD81, AD82, AD83, AD86, AD87, AD92
- Overlaps: AD121; AD269 (D11); AD273

### AD123 · a follow-up for another repository (routing H-X1)
- Units: HI-84
- Source: `W/drafts/routing.mapping.md:332` (H-X1)
- Target: none
- Kind: open point
- Text: needs placing: withdrawn
- Depends on: none
- Overlaps: none
- Adoption: none: "Withdrawn (D10)" (`W/drafts/routing.mapping.md:332`); "What remains held is H-A6b-8"

### AD124 · moving an active change under a new sequence (routing H-X2)
- Units: HI-85
- Source: `W/drafts/routing.mapping.md:333` (H-X2)
- Target: none named
- Kind: open point
- Text: needs placing: "Not designed (open question O12)" (`W/drafts/routing.mapping.md:333`)
- Depends on: none
- Overlaps: none

### AD125 · the governed-review requirement in no conversion ledger (routing C3-3)
- Units: HI-89
- Source: `W/drafts/routing.mapping.md:355` (C3-3)
- Target: none
- Kind: open point
- Text: needs placing: no draft text
- Depends on: none
- Overlaps: none
- Adoption: none: "stays offered to the owner at acceptance, as a follow-up for the ledger owners. No draft changes for it." (`W/drafts/routing.mapping.md:355`)

### AD126 · a line recorded `created` that no intent links (routing C3-4)
- Units: HI-90
- Source: `W/drafts/routing.mapping.md:356` (C3-4)
- Target: none
- Kind: open point
- Text: needs placing: no draft text
- Depends on: none
- Overlaps: none
- Adoption: none: "is moot: design D10 removes the `created` value" (`W/drafts/routing.mapping.md:356`)

## Sessions mapping (`W/drafts/sessions.mapping.md`, `W/drafts/sessions.md`)

The rows "Settlement of the held items" (`W/drafts/sessions.mapping.md:906`) settle the routing mapping's held items H-A6b-1 to H-A6b-8 and H-L1; each such routing unit is listed in the entry of the sessions item that settles it.

HI-131 is the row of "Held for others" (`W/drafts/sessions.mapping.md:1000`) that names A4b as the owner of H-S1 to H-S30 ("A4b adopts the drafts and applies each held text to `openspec-kit2/` and to the other drafts"); it is listed in AD142, the first of them.

### AD127 · `sessions.planner`, the drafted rule, and the state line (routing H-A6b-7)
- Units: DI-43, HI-83, HI-127, MN-358, MN-425
- Source: `W/drafts/sessions.md` › Rules › `sessions.planner` (line 7); `W/drafts/routing.mapping.md:326` (H-A6b-7); `W/drafts/sessions.mapping.md:916` (settlement of H-A6b-7)
- Target: `K/framework.md` › Rules (new item)
- Kind: whole item
- Text: needs placing: no position among K's Rules is named; "`sessions.planner` joins the always-on set | A4b | A new always-on rule needs the live proof A4b gives that set" (`W/drafts/sessions.mapping.md`, "Held for others"); "A written state line | A4b | Decision 1: added only if A4b's live test shows that the agent loses track of the label without one" (the same table)
- Depends on: AD138 (command `session`)
- Overlaps: AD86 (`routing.focus`, "Never two" is cited by H-S22 (b)); AD272

### AD128 · `sessions.planner-session`, the drafted rule
- Units: DI-44
- Source: `W/drafts/sessions.md` › Rules › `sessions.planner-session` (line 30)
- Target: `K/framework.md` › Rules (new item)
- Kind: whole item
- Text: needs placing: no position among K's Rules is named; "`sessions.planner-session`, `sessions.context` and the other pasted rules are shown with the actions that need them" (`W/drafts/sessions.mapping.md`, "Held for others", "Which Ref lines cite the pasted rules")
- Depends on: AD127, AD138
- Overlaps: AD142 (H-S1); AD271

### AD129 · `sessions.route-kinds`, the drafted rule
- Units: DI-45
- Source: `W/drafts/sessions.md` › Rules › `sessions.route-kinds` (line 70)
- Target: `K/framework.md` › Rules (new item)
- Kind: whole item
- Text: needs placing: no position among K's Rules is named
- Depends on: AD138
- Overlaps: AD145 (H-S4, which cites it)

### AD130 · `sessions.context`, the drafted rule
- Units: DI-46
- Source: `W/drafts/sessions.md` › Rules › `sessions.context` (line 122)
- Target: `K/framework.md` › Rules (new item)
- Kind: whole item
- Text: needs placing: no position among K's Rules is named
- Depends on: AD138
- Overlaps: AD142 (H-S1 (b)); AD143 (H-S2, "Record a reset"); AD177 (H-S30); AD271 ("`sessions.context` on the deciding step of every action with a route in the route table whose default is not "no choice"")

### AD131 · `sessions.owner-questions`, the drafted rule (routing H-A6b-5, H-A6b-6)
- Units: DI-47, HI-72, HI-125, HI-73, HI-126
- Source: `W/drafts/sessions.md` › Rules › `sessions.owner-questions` (line 175); `W/drafts/routing.mapping.md:274-275` (H-A6b-5, H-A6b-6); `W/drafts/sessions.mapping.md:914-915` (settlement)
- Target: `K/framework.md` › Rules (new item)
- Kind: whole item
- Text: needs placing: no position among K's Rules is named
- Depends on: none
- Overlaps: AD154 (H-S13); AD155 (H-S14)

### AD132 · `sessions.launches`, the drafted rule
- Units: DI-48
- Source: `W/drafts/sessions.md` › Rules › `sessions.launches` (line 213)
- Target: `K/framework.md` › Rules (new item)
- Kind: whole item
- Text: needs placing: no position among K's Rules is named
- Depends on: AD138
- Overlaps: AD48 (`model-roles`: "The order in which `model-roles` resolves a pair | A4b, C1", `W/drafts/sessions.mapping.md`, "Held for others"); AD268 (the plan's marks)

### AD133 · `sessions.from-a-follow-up`, the drafted rule (routing H-A6b-1)
- Units: DI-49, HI-69, HI-121
- Source: `W/drafts/sessions.md` › Rules › `sessions.from-a-follow-up` (line 279); `W/drafts/routing.mapping.md:271` (H-A6b-1); `W/drafts/sessions.mapping.md:910` (settlement)
- Target: `K/framework.md` › Rules (new item)
- Kind: whole item
- Text: needs placing: no position among K's Rules is named
- Depends on: AD138, AD88
- Overlaps: AD159 (H-S18 (a))

### AD134 · `sessions.waiting`, the drafted rule
- Units: DI-50
- Source: `W/drafts/sessions.md` › Rules › `sessions.waiting` (line 308)
- Target: `K/framework.md` › Rules (new item)
- Kind: whole item
- Text: needs placing: no position among K's Rules is named
- Depends on: AD138
- Overlaps: AD153 (H-S12)

### AD135 · `sessions.orchestration`, the drafted rule
- Units: DI-51, MN-431
- Source: `W/drafts/sessions.md` › Rules › `sessions.orchestration` (line 342)
- Target: `K/framework.md` › Rules (new item)
- Kind: whole item
- Text: needs placing: no position among K's Rules is named
- Depends on: AD138
- Overlaps: none

### AD136 · `sessions.cleanup`, the drafted rule (routing H-L1)
- Units: DI-52, HI-86, HI-129
- Source: `W/drafts/sessions.md` › Rules › `sessions.cleanup` (line 376); `W/drafts/routing.mapping.md:334` (H-L1); `W/drafts/sessions.mapping.md:918` (settlement of H-L1)
- Target: `K/framework.md` › Rules (new item)
- Kind: whole item
- Text: needs placing: no position among K's Rules is named
- Depends on: AD138
- Overlaps: AD150, AD151 (H-S9, H-S10); AD157 (H-S16); AD68 (complete H-K4); AD274

### AD137 · `sessions.another-repository`, the drafted rule (routing H-A6b-8)
- Units: DI-53, HI-81, HI-128
- Source: `W/drafts/sessions.md` › Rules › `sessions.another-repository` (line 433); `W/drafts/routing.mapping.md:314` (H-A6b-8); `W/drafts/sessions.mapping.md:917` (settlement)
- Target: `K/framework.md` › Rules (new item)
- Kind: whole item
- Text: needs placing: no position among K's Rules is named
- Depends on: AD138
- Overlaps: AD159 (H-S18 (b))

### AD138 · command `session`, the session interface (routing H-A6b-2)
- Units: DI-54, HI-70, HI-122
- Source: `W/drafts/sessions.md` › Commands › `session` (line 462); `W/drafts/routing.mapping.md:272` (H-A6b-2); `W/drafts/sessions.mapping.md:911` (settlement)
- Target: `K/framework.md` › Commands (new item)
- Kind: whole item
- Text: needs placing: no position among K's Commands is named
- Depends on: none
- Overlaps: AD92 (`session-label`); AD120 (H-A4b-4: "`set` and `clear` return the label they replaced", settlement row H-A4b-4); AD143 (H-S2, the trailer name, held for the runtime)

### AD139 · harness adapter "Pi"
- Units: DI-55
- Source: `W/drafts/sessions.md` › Harness adapters › Pi (line 627)
- Target: none named: K has no "Harness adapters" heading, and the mapping names no place
- Kind: whole item
- Text: needs placing: no target is named
- Depends on: AD138
- Overlaps: none

### AD140 · harness adapter "Claude Code"
- Units: DI-56
- Source: `W/drafts/sessions.md` › Harness adapters › Claude Code (line 663)
- Target: none named (as AD139)
- Kind: whole item
- Text: needs placing: no target is named
- Depends on: AD138
- Overlaps: none

### AD141 · harness adapter "Paseo"
- Units: DI-57
- Source: `W/drafts/sessions.md` › Harness adapters › Paseo (line 688)
- Target: none named (as AD139)
- Kind: whole item
- Text: needs placing: no target is named; "The Paseo adapter, and its two gaps | runtime" (`W/drafts/sessions.mapping.md`, "Held for others")
- Depends on: AD138
- Overlaps: none

### AD142 · schema §6a: `same` reworded, and the context rule (H-S1; routing H-A6b-4)
- Units: HI-91, HI-71, HI-124, HI-131, MN-374, MN-375
- Source: `W/drafts/sessions.mapping.md:158` (H-S1); `W/drafts/routing.mapping.md:273` (H-A6b-4); `W/drafts/sessions.mapping.md:913` (settlement of H-A6b-4)
- Target: `K/schema/action-schema.md` › §6a: (a) the bullet that begins "`Context:` `same`" (found once, line 322); (b) after the paragraph that begins "Context rules that hold for every action (principle 13:" (found once, line 361)
- Kind: schema edit
- Text: exact
- Depends on: AD130
- Overlaps: AD162 (H-S21, `same` for `change.execute`); AD170 (H-S29 row 3, §6a "Isolation")

### AD143 · schema §7: the session trailer, and the line for a reset (H-S2)
- Units: HI-92, MN-376
- Source: `W/drafts/sessions.mapping.md:173` (H-S2)
- Target: `K/schema/action-schema.md` › §7: the trailer block after `Osgk-Target:` (found once, line 391); after the paragraph that begins "`git log --format=%(trailers)` is the routing log." (found once, line 395)
- Kind: schema edit
- Text: exact (the trailer's final name is held: "The session trailer's final name | runtime | H-S2 proposes it", `W/drafts/sessions.mapping.md`, "Held for others")
- Depends on: AD130, AD138
- Overlaps: none

### AD144 · `session-launch`: the heading (H-S3)
- Units: HI-93
- Source: `W/drafts/sessions.mapping.md:190` (H-S3)
- Target: `K/framework.md:2675` (`## session-launch · Session launch`)
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: AD145
- Adoption: none: "As it stands after adoption, word for word: `## session-launch · Session launch`" (`W/drafts/sessions.mapping.md:193`); the item records what the name refers to

### AD145 · `session-launch`: the Definition (H-S4)
- Units: HI-94, MN-377
- Source: `W/drafts/sessions.mapping.md:196` (H-S4); clause table at line 625
- Target: `K/framework.md` › `session-launch` › Definition, whole (line 2684)
- Kind: edit to an adopted item
- Text: exact
- Depends on: AD129, AD138
- Overlaps: AD146, AD147

### AD146 · `session-launch`: the Effects (H-S5)
- Units: HI-95, MN-378
- Source: `W/drafts/sessions.mapping.md:205` (H-S5); clause table at line 642
- Target: `K/framework.md` › `session-launch` › Effects, whole (line 2687)
- Kind: edit to an adopted item
- Text: exact
- Depends on: AD129, AD138
- Overlaps: AD145

### AD147 · `session-launch`: the Kit source line (H-S6)
- Units: HI-96
- Source: `W/drafts/sessions.mapping.md:214` (H-S6)
- Target: `K/framework.md` › `session-launch` › Kit source (line 2690), one sentence at its end
- Kind: edit to an adopted item
- Text: exact
- Depends on: AD145, AD146
- Overlaps: none

### AD148 · `worktree`: the Definition (H-S7)
- Units: HI-97, MN-379
- Source: `W/drafts/sessions.mapping.md:223` (H-S7); clause table at line 651
- Target: `K/framework.md` › `worktree` › Definition, whole (line 2718)
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: AD149

### AD149 · `worktree`: the Effects (H-S8)
- Units: HI-98, MN-380
- Source: `W/drafts/sessions.mapping.md:232` (H-S8); clause table at line 671
- Target: `K/framework.md` › `worktree` › Effects, whole (line 2721)
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: AD148

### AD150 · `branch-cleanup`: the Definition (H-S9)
- Units: HI-99, MN-381
- Source: `W/drafts/sessions.mapping.md:241` (H-S9); clause table at line 679
- Target: `K/framework.md` › `branch-cleanup` › Definition, whole (line 2411)
- Kind: edit to an adopted item
- Text: exact
- Depends on: AD136
- Overlaps: AD68 (complete H-K4 adds to the same Definition)

### AD151 · `branch-cleanup`: the Effects (H-S10)
- Units: HI-100, MN-382, MN-427
- Source: `W/drafts/sessions.mapping.md:250` (H-S10); clause table at line 692
- Target: `K/framework.md` › `branch-cleanup` › Effects, whole (line 2414)
- Kind: edit to an adopted item
- Text: exact
- Depends on: AD136
- Overlaps: AD68; AD274

### AD152 · `model-roles`: the sentence that names `session-launch` (H-S11)
- Units: HI-101, MN-383
- Source: `W/drafts/sessions.mapping.md:259` (H-S11)
- Target: `K/framework.md` › `model-roles` › Definition, first sentence ("Run read-only by `session-launch` and `reviewer-dispatch`, and by the presiding agent to compose a launch statement.", found once, line 2514)
- Kind: edit to an adopted item
- Text: exact
- Depends on: AD138
- Overlaps: AD48 (execute H-K12, the same item); AD118

### AD153 · `reviewer-dispatch`: how it waits (H-S12)
- Units: HI-102, MN-384
- Source: `W/drafts/sessions.mapping.md:269` (H-S12)
- Target: `K/framework.md` › `reviewer-dispatch` › Definition, the sentence that begins "Starts exactly one fresh, contained, read-only reviewer session" (found once, line 2650)
- Kind: edit to an adopted item
- Text: exact
- Depends on: AD134, AD138
- Overlaps: none

### AD154 · preamble `blocked-route`: the question in the blocker entry (H-S13)
- Units: HI-103, MN-385
- Source: `W/drafts/sessions.mapping.md:279` (H-S13)
- Target: `K/framework.md` › preamble `blocked-route` › Statement, third paragraph, after "(schema §4, where a step may stop)." (found once, line 35)
- Kind: edit to an adopted item
- Text: exact
- Depends on: AD131
- Overlaps: AD26 (the blocker entry's place, "preamble `blocked-route` or the ledger items"); AD44, AD69

### AD155 · `drafts/execute.md`: where the owner sees an executor's question (H-S14)
- Units: HI-104, MN-386, MN-387
- Source: `W/drafts/sessions.mapping.md:288` (H-S14)
- Target: `W/drafts/execute.md` › `change.execute`: (a) Purpose (found once, line 13); (b) the blocked route's Information, closing clause (found once, line 69)
- Kind: edit to a draft item
- Text: exact
- Depends on: AD32, AD131
- Overlaps: AD32; AD50; AD113 (H-R17 edits the same Information line)

### AD156 · `session-label`: where the label is kept, and who writes it (H-S15)
- Units: HI-105, MN-388, MN-389, MN-390
- Source: `W/drafts/sessions.mapping.md:302` (H-S15)
- Target: `W/drafts/routing.md` › `session-label` › Definition: (a) the paragraph "**Where it is kept.**" (found once); (b) "**Who writes it.**", after its first sentence (found once)
- Kind: edit to a draft item
- Text: needs placing: "The last sentence of (a) is the stand-in that A6a's plain-language item D25 proposed to keep. A4b may remove it once the command exists." (`W/drafts/sessions.mapping.md:314`)
- Depends on: AD92, AD138
- Overlaps: AD92; AD122 (H-A4b-6 D25); AD120

### AD157 · `drafts/routing.md`: a third cleanup moment (H-S16)
- Units: HI-106, MN-391, MN-392, MN-393, MN-394
- Source: `W/drafts/sessions.mapping.md:316` (H-S16)
- Target: `W/drafts/routing.md` › `routing.follow-up-outcomes` › "**Cleanup.**", "**A cleanup answer.**" (at its end), "**At the close.**" (the quoted sentence, found once); preamble `follow-ups` › "**Cleanup.**" ("**Cleanup.**" is found twice in the file, once in each named item)
- Kind: edit to a draft item
- Text: exact
- Depends on: AD85, AD75, AD136
- Overlaps: AD85, AD75

### AD158 · `drafts/routing.md`: adapter item A7 (H-S17)
- Units: HI-107, MN-395
- Source: `W/drafts/sessions.mapping.md:340` (H-S17)
- Target: `W/drafts/routing.md` › `# Adapter` › "A7 · Launches", its whole text (`## A7 · Launches` found once)
- Kind: edit to a draft item
- Text: exact
- Depends on: AD99, AD138
- Overlaps: AD99

### AD159 · preamble `follow-ups`: "Start now" and "Another repository" (H-S18)
- Units: HI-108, MN-396, MN-397, MN-398
- Source: `W/drafts/sessions.mapping.md:349` (H-S18)
- Target: `W/drafts/routing.md` › preamble `follow-ups`: "**Start now.**", its last sentence (found once); "**Another repository.**", step 3 (found once); the preamble topic's Kit source
- Kind: edit to a draft item
- Text: needs placing: "The Kit source of the preamble topic says "How a session is started in another repository is roadmap item A6b's"; at adoption A4b points it at `sessions.another-repository`." (`W/drafts/sessions.mapping.md:361`) gives no words; (a) and (b) give words and found anchors
- Depends on: AD75, AD133, AD137
- Overlaps: AD75

### AD160 · `drafts/review.md`: the plan passed route's command (H-S19)
- Units: HI-109
- Source: `W/drafts/sessions.mapping.md:363` (H-S19)
- Target: `W/drafts/review.md` › `review.planning` › Notes (line 102)
- Kind: edit to a draft item
- Text: exact
- Depends on: none
- Overlaps: AD1
- Adoption: none: "As it stands after adoption, word for word" (`W/drafts/sessions.mapping.md:366`); the item records what the name refers to

### AD161 · `drafts/review.mapping.md`: the route command in the Notes row (H-S20)
- Units: HI-110
- Source: `W/drafts/sessions.mapping.md:369` (H-S20)
- Target: `W/drafts/review.mapping.md:24`
- Kind: document edit
- Text: exact
- Depends on: none
- Overlaps: none
- Adoption: none: "As it stands after adoption, word for word" (`W/drafts/sessions.mapping.md:372`); the item records what the name refers to

### AD162 · `change.execute` and a profile for the executor (H-S21)
- Units: HI-111, HI-132, MN-399, MN-400, MN-401
- Source: `W/drafts/sessions.mapping.md:375` (H-S21)
- Target: (a) `W/drafts/execute.md` › `change.execute` › Context and Profile; (b) `K/framework.md` › `# Profiles`, a new item after `worker` (`## worker` found once, line 2742)
- Kind: edit to a draft item
- Text: exact
- Depends on: AD142 (H-S1's meaning of `same`)
- Overlaps: AD117 (H-A4b-1), AD118 (H-A4b-2); AD32; AD268 ("`change.execute` at Context `fresh`", `C/design.md:372`, against "**Context:** same" here); "H-S21 with A6a's H-A4b-1 and H-A4b-2 | A4b, C1" (`W/drafts/sessions.mapping.md`, "Held for others")

### AD163 · `routing.focus`: two sentences (H-S22)
- Units: HI-112, MN-402, MN-403, MN-404
- Source: `W/drafts/sessions.mapping.md:403` (H-S22)
- Target: `W/drafts/routing.md` › `routing.focus` › "**A label, not authority.**" (the quoted sentence, found once) and "**Admission at each action start.**" (after the quoted sentence, found once)
- Kind: edit to a draft item
- Text: exact
- Depends on: AD86, AD127
- Overlaps: AD86; AD121, AD122 ("held with A6a's H-A4b-5 and proved live by A4b with the rest of that set", `W/drafts/sessions.mapping.md:415`)

### AD164 · `change.propose`: what the approval of the meaning does (H-S23)
- Units: HI-113, MN-405, MN-406
- Source: `W/drafts/sessions.mapping.md:417` (H-S23); clause table at line 704
- Target: `K/framework.md` › `change.propose` › step 5 `approve-meaning`, the sentence that begins "State what approval does:" (found once); route "meaning written" › Information ("and any planning-only exception, or none", found once)
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: AD103 (H-R6, the same step and route)

### AD165 · `review.planning` in `K/framework.md`: no second approval (H-S24)
- Units: HI-114, MN-407, MN-408
- Source: `W/drafts/sessions.mapping.md:434` (H-S24); clause table at line 716
- Target: `K/framework.md` › `review.planning` (line 678): Purpose, second sentence (found once); step 8 `execute-now-or-hold`, whole (heading found once); routes "plan passed" and "hold" (unchanged)
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: AD1 (the drafted `review.planning` replaces this card); AD166

### AD166 · `review.planning` as drafted: no second approval, and the acceptance preview stays (H-S25)
- Units: HI-115, MN-409, MN-410
- Source: `W/drafts/sessions.mapping.md:467` (H-S25); clause table at line 738
- Target: `W/drafts/review.md` › `review.planning`: Purpose, last sentence (found once); step 8 `execute-now-or-hold`, whole (heading found once); routes "plan passed" and "hold" (unchanged)
- Kind: edit to a draft item
- Text: exact
- Depends on: AD1
- Overlaps: AD1; AD165; AD116; AD268 ("they have the acceptance preview name each task's mark (H-S25)", `W/drafts/sessions.mapping.md`, "Held for others")

### AD167 · `owner.continue-or-stop`: a passed plan continues into execution (H-S26)
- Units: HI-116, MN-411, MN-412, MN-413
- Source: `W/drafts/sessions.mapping.md:498` (H-S26); clause table at line 758
- Target: `K/framework.md` › `owner.continue-or-stop`: (a) "**Permission to act is not permission to continue.**", whole (found once); (b) Intent, last clause (found once); (c) Kit source, at its end
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: none

### AD168 · `owner.requests`: one request for a spanning correction (H-S27)
- Units: HI-117, MN-414
- Source: `W/drafts/sessions.mapping.md:520` (H-S27); clause table at line 767
- Target: `K/framework.md` › `owner.requests` › "**One request for a spanning correction.**", whole (found once)
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: none

### AD169 · `owner.authority`: what the approval of a meaning reaches (H-S28)
- Units: HI-118, MN-415, MN-416, MN-417
- Source: `W/drafts/sessions.mapping.md:531` (H-S28); clause table at line 776
- Target: `K/framework.md` › `owner.authority` (line 1802): (a) "**What an approval reaches.**", last clause (found once); (b) "**What an approval does not reach.**", first sentence (found once); (c) Kit source, at its end
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: AD39 (execute H-R1, "The envelope is the grant", the same rule)

### AD170 · H-S29 rows 1 to 3: the schema
- Units: HI-119, MN-419
- Source: `W/drafts/sessions.mapping.md:555` (H-S29, rows 1 to 3)
- Target: `K/schema/action-schema.md` › §3 "Two kinds of review step" (found once, line 144); §4 "Approve, write, review" (found once only when the line break at lines 183–184 is read as a space); §6a "Isolation" (found once, line 373)
- Kind: schema edit
- Text: exact (row 2's anchor spans the line break at `K/schema/action-schema.md:183-184`)
- Depends on: none
- Overlaps: AD142 (§6a)

### AD171 · H-S29 row 4: `change-ledger` › Review entry, `execution-approved`
- Units: HI-119
- Source: `W/drafts/sessions.mapping.md:555` (H-S29, row 4)
- Target: `change-ledger` › write rule "Review entry" in three copies: `K/framework.md:2215`, `W/drafts/review.md:308`, `W/drafts/complete.md:206` (found once in each)
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: AD5, AD57 (the two drafted copies)

### AD172 · H-S29 row 5: `routing.entry-action` › "Direction that is also an approval"
- Units: HI-119
- Source: `W/drafts/sessions.mapping.md:555` (H-S29, row 5)
- Target: `W/drafts/routing.md` › `routing.entry-action` › "**Direction that is also an approval.**", second sentence (found once, line 330)
- Kind: edit to a draft item
- Text: exact
- Depends on: AD82
- Overlaps: AD82; AD121, AD122 (the always-on set)

### AD173 · H-S29 row 6: `review.dispose` › `correction-reach` and "Rework needs"
- Units: HI-119
- Source: `W/drafts/sessions.mapping.md:555` (H-S29, row 6)
- Target: `W/drafts/review.md` › `review.dispose` › `correction-reach` (found once, line 218) and Notes (the sentence that begins "Rework needs", found once, line 285)
- Kind: edit to a draft item
- Text: exact
- Depends on: AD4
- Overlaps: AD4; AD70, AD71; AD108 (H-R10, the same line 218)

### AD174 · H-S29 rows 7 and 8: the review mapping's rows
- Units: HI-119
- Source: `W/drafts/sessions.mapping.md:555` (H-S29, rows 7 and 8)
- Target: `W/drafts/review.mapping.md`: the row of step `execute-now-or-hold`, last cell (found once, line 19); the row of route `rework` → change.execute, last cell (found once, line 82)
- Kind: document edit
- Text: exact
- Depends on: none
- Overlaps: AD1

### AD175 · H-S29 rows 9 to 13: the examples in `K/templates/examples/`
- Units: HI-119
- Source: `W/drafts/sessions.mapping.md:555` (H-S29, rows 9 to 13)
- Target: `K/templates/examples/change-ledger-run.md`, `change-ledger/review.md`, `change-ledger/evidence.md`, `timeline.md` (all exist)
- Kind: template or example
- Text: needs placing: row 12 names "every later `authority:` line that gives "Execute now, local only as approved."" and gives no line numbers; the words are found 7 times in `change-ledger-run.md`, twice in `change-ledger/review.md` and once in `change-ledger/evidence.md`, and row 10 also changes the review entry's own `authority:` line
- Depends on: none
- Overlaps: AD176; AD12, AD14, AD16, AD38 (the drafted copies moved to K)

### AD176 · H-S29 rows 14 to 18: the drafted examples in `W/drafts/templates/examples/`
- Units: HI-119, MN-418
- Source: `W/drafts/sessions.mapping.md:555` (H-S29, rows 14 to 18)
- Target: `W/drafts/templates/examples/change-ledger-run.md`, `change-ledger/review.md`, `change-ledger/evidence.md`, `timeline.md`, `change-ledger/review-disposition.md`, at the line numbers each row gives
- Kind: template or example
- Text: exact
- Depends on: none
- Overlaps: AD12, AD14, AD16, AD17, AD38 (the same drafted files); AD175

### AD177 · each action's considerations for the context rule (H-S30)
- Units: HI-120, MN-420
- Source: `W/drafts/sessions.mapping.md:598` (H-S30, thirteen rows (a) to (m))
- Target: the Notes of thirteen actions, a paragraph "**Session context.**" at the end of each: in `W/drafts/routing.md` (`idea.intent`), `K/framework.md` (`idea.research`, `idea.propose-sequence`, `change.propose`, `change.write`, `research.execute`), `W/drafts/review.md` (`review.planning`, `review.worker`, `review.delivery`, `review.dispose`), `W/drafts/execute.md` (`change.execute`, `execute.worker`), `W/drafts/complete.md` (`change.complete`)
- Kind: edit to a draft item
- Text: exact
- Depends on: AD130, AD162 (row (g) names the `executor` profile)
- Overlaps: AD1, AD2, AD3, AD4, AD32, AD33, AD53, AD77; AD73 (`change.execute` Notes)

### AD178 · the 34 launch and session rows (routing H-A6b-3)
- Units: HI-80, HI-123
- Source: `W/drafts/routing.mapping.md:313` (H-A6b-3); `W/drafts/sessions.mapping.md:912` (settlement)
- Target: `W/conversion/sessions/rows.md`
- Kind: record
- Text: needs placing: no text
- Depends on: none
- Overlaps: none
- Adoption: none: record of finished work: "Every row has a Home and a Locator" (`W/drafts/sessions.mapping.md`, settlement of H-A6b-3)

## Mechanics mapping (`W/drafts/mechanics.mapping.md`)

The file's four summary lines (HI-133 to HI-136, `W/drafts/mechanics.mapping.md:9-12`) are listed in the entry of the first item of each range: H-M1, H-M65, H-M75 and H-M86. An entry for H-M<n> is AD<178+n>. HI-82 (routing H-A1d-1) is listed with H-M61, which is the note on it.

### AD179 · idea.intent steps: what carries the reads and writes (H-M1)
- Units: HI-133, HI-137
- Source: `W/drafts/mechanics.mapping.md:20` (H-M1)
- Target: `K/framework.md` › `idea.intent` (line 155), step `approve-and-pursue-now` (the step heading is found once in K, and once in `W/drafts/routing.md:124`, the rows' passage)
- Kind: edit to an adopted item
- Text: exact
- Depends on: AD77
- Overlaps: AD77 (the drafted changes to the same action)

### AD180 · idea.research steps: what carries the reads and writes (H-M2)
- Units: HI-138
- Source: `W/drafts/mechanics.mapping.md:31` (H-M2)
- Target: `K/framework.md` › `idea.research` (line 222), step `delegate-research` (found once, line 255)
- Kind: edit to an adopted item
- Text: exact
- Depends on: AD138 (helper `session`)
- Overlaps: none

### AD181 · research.execute steps: what carries the reads and writes (H-M3)
- Units: HI-139
- Source: `W/drafts/mechanics.mapping.md:42` (H-M3)
- Target: `K/framework.md` › `research.execute` (line 291)
- Kind: edit to an adopted item
- Text: needs placing: withdrawn
- Depends on: none
- Overlaps: none
- Adoption: none: withdrawn: "the rows keep their homes, which the design text already names: M22 has no fixed-procedure read or write, and M23 is written through the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`)." (`W/drafts/mechanics.mapping.md:42`)

### AD182 · idea.propose-sequence steps: what carries the reads and writes (H-M4)
- Units: HI-140
- Source: `W/drafts/mechanics.mapping.md:46` (H-M4)
- Target: `K/framework.md` › `idea.propose-sequence` (line 328)
- Kind: edit to an adopted item
- Text: needs placing: withdrawn
- Depends on: none
- Overlaps: none
- Adoption: none: withdrawn: "the rows keep their home, the record template and the route's writes, which the design text already names (`schema/action-schema.md:214`, `:258`, `:379`)." (`W/drafts/mechanics.mapping.md:46`)

### AD183 · change.propose steps: what carries the reads and writes (H-M5)
- Units: HI-141
- Source: `W/drafts/mechanics.mapping.md:50` (H-M5)
- Target: `K/framework.md` › `change.propose` (line 395)
- Kind: edit to an adopted item
- Text: needs placing: withdrawn
- Depends on: none
- Overlaps: none
- Adoption: none: withdrawn: "the rows keep their homes, which the steps' `Ref:` and `Produces:` fields already name: command `openspec-show`, fact `sequence.item-status`, and the record template and the route's writes." (`W/drafts/mechanics.mapping.md:50`)

### AD184 · change.write steps: what carries the reads and writes (H-M6)
- Units: HI-142, MN-304
- Source: `W/drafts/mechanics.mapping.md:54` (H-M6)
- Target: `K/framework.md` › `change.write` (line 481), step `read-approved-meaning`
- Kind: edit to an adopted item
- Text: needs placing: "Note for A4b: needs helper H17 Chain reader, to build." (`W/drafts/mechanics.mapping.md:58`): the item names "a note of steps `read-approved-meaning`" and gives neither the note's words for the card nor its place
- Depends on: none
- Overlaps: AD29, AD30, AD49 (the same action); AD270 (H17)

### AD185 · change.execute steps: what carries the reads and writes (H-M7)
- Units: HI-143, MN-305
- Source: `W/drafts/mechanics.mapping.md:65` (H-M7)
- Target: `W/drafts/execute.md` › `change.execute`, steps `are-the-tasks-done`, `plan-executable`, `delegate-tasks`
- Kind: edit to a draft item
- Text: needs placing: "Note for A4b: needs helper H17 Chain reader, to build; needs helper H9 Ledger query, to build." (`W/drafts/mechanics.mapping.md:69`): the item gives no words or place for the note
- Depends on: AD32, AD138
- Overlaps: AD32; AD72, AD113, AD117, AD162 (the same action); AD270 (H9, H17)

### AD186 · execute.worker steps: what carries the reads and writes (H-M8)
- Units: HI-144
- Source: `W/drafts/mechanics.mapping.md:78` (H-M8)
- Target: `W/drafts/execute.md` › `execute.worker`, step `do-task` (`do-task` · found once)
- Kind: edit to a draft item
- Text: exact
- Depends on: AD33, AD138
- Overlaps: AD33; AD106

### AD187 · change.complete steps: what carries the reads and writes (H-M9)
- Units: HI-145, MN-306, MN-307, MN-308
- Source: `W/drafts/mechanics.mapping.md:87` (H-M9)
- Target: `W/drafts/complete.md` › `change.complete`, steps `owner-acceptance`, `ready-to-archive`, `archive-change`, `links-and-integration-check`, `record-completion`
- Kind: edit to a draft item
- Text: needs placing: "the step reads the fact \"Open items routed to the action\" (not yet in a catalogue)" and "Note for A4b: needs helper H19 Link inventory, to build." (`W/drafts/mechanics.mapping.md:92`): the item gives no catalogue id and no words or place for the notes
- Depends on: AD53, AD91, AD130
- Overlaps: AD53; AD104, AD105 (the same steps); AD264 (H-M86, named in step `links-and-integration-check`); AD270 (H19)

### AD188 · review.planning steps: what carries the reads and writes (H-M10)
- Units: HI-146, MN-309, MN-310
- Source: `W/drafts/mechanics.mapping.md:99` (H-M10)
- Target: `W/drafts/review.md` › `review.planning`, steps `read-plan`, `objective-sound`, `solution-follows`
- Kind: edit to a draft item
- Text: needs placing: "Note for A4b: needs helper H17 Chain reader, to build." (`W/drafts/mechanics.mapping.md:103`): the item gives no words or place for the note
- Depends on: AD1
- Overlaps: AD1; AD166, AD116; AD270 (H17)

### AD189 · review.delivery steps: what carries the reads and writes (H-M11)
- Units: HI-147, MN-311
- Source: `W/drafts/mechanics.mapping.md:110` (H-M11)
- Target: `W/drafts/review.md` › `review.delivery`, step `read-delivery`
- Kind: edit to a draft item
- Text: needs placing: "Note for A4b: needs helper H12 Review preflight facts, to build." (`W/drafts/mechanics.mapping.md:114`): the item gives no words or place for the note
- Depends on: AD2
- Overlaps: AD2; AD115; AD270 (H12)

### AD190 · review.worker steps: what carries the reads and writes (H-M12)
- Units: HI-148
- Source: `W/drafts/mechanics.mapping.md:119` (H-M12)
- Target: `W/drafts/review.md` › `review.worker`, step `read-product` (`read-product` · found once)
- Kind: edit to a draft item
- Text: exact
- Depends on: AD3
- Overlaps: AD3

### AD191 · review.dispose steps: what carries the reads and writes (H-M13)
- Units: HI-149, MN-312, MN-313
- Source: `W/drafts/mechanics.mapping.md:128` (H-M13)
- Target: `W/drafts/review.md` › `review.dispose`, steps `read-open-items`, `correction-reach`
- Kind: edit to a draft item
- Text: needs placing: "Note for A4b: needs helper H9 Ledger query, to build." (`W/drafts/mechanics.mapping.md:132`): the item gives no words or place for the note
- Depends on: AD4
- Overlaps: AD4; AD70, AD108, AD114, AD173 (the same steps); AD270 (H9)

### AD192 · change-ledger: what carries the reads and writes (H-M14)
- Units: HI-150
- Source: `W/drafts/mechanics.mapping.md:138` (H-M14)
- Target: `W/drafts/review.md` › `change-ledger` › Definition
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:141`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD5
- Overlaps: AD5; AD199 (H-M21, the same item as drafted in `complete.md`)

### AD193 · idea-ledger: what carries the reads and writes (H-M15)
- Units: HI-151, MN-314
- Source: `W/drafts/mechanics.mapping.md:145` (H-M15)
- Target: `W/drafts/review.md` › `idea-ledger` › Definition
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:148`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD6
- Overlaps: AD6; AD89; AD270 (H6)

### AD194 · execution-stop: what carries the reads and writes (H-M16)
- Units: HI-152
- Source: `W/drafts/mechanics.mapping.md:152` (H-M16)
- Target: `W/drafts/review.md` › `execution-stop`
- Kind: edit to a draft item
- Text: needs placing: withdrawn
- Depends on: none
- Overlaps: none
- Adoption: none: withdrawn: "the rows keep their home, `command:execution-stop`, whose own Definition already carries the reads and writes." (`W/drafts/mechanics.mapping.md:152`)

### AD195 · evidence.live-behaviour-check: what carries the reads and writes (H-M17)
- Units: HI-153
- Source: `W/drafts/mechanics.mapping.md:156` (H-M17)
- Target: `W/drafts/execute.md` › `evidence.live-behaviour-check` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:159`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD34
- Overlaps: AD34

### AD196 · recovery.mechanical-resolution: what carries the reads and writes (H-M18)
- Units: HI-154
- Source: `W/drafts/mechanics.mapping.md:163` (H-M18)
- Target: `W/drafts/complete.md` › `recovery.mechanical-resolution` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:166`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD54
- Overlaps: AD54

### AD197 · recovery.spec-restoration: what carries the reads and writes (H-M19)
- Units: HI-155
- Source: `W/drafts/mechanics.mapping.md:170` (H-M19)
- Target: `W/drafts/complete.md` › `recovery.spec-restoration` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:173`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD55
- Overlaps: AD55

### AD198 · recovery.archived-change: what carries the reads and writes (H-M20)
- Units: HI-156
- Source: `W/drafts/mechanics.mapping.md:177` (H-M20)
- Target: `W/drafts/complete.md` › `recovery.archived-change` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:180`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD56
- Overlaps: AD56; AD65

### AD199 · change-ledger: what carries the reads and writes (H-M21)
- Units: HI-157
- Source: `W/drafts/mechanics.mapping.md:184` (H-M21)
- Target: `W/drafts/complete.md` › `change-ledger` › Definition
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:187`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD57
- Overlaps: AD57; AD192 (H-M14, the same item as drafted in `review.md`)

### AD200 · integration-check: what carries the reads and writes (H-M22)
- Units: HI-158
- Source: `W/drafts/mechanics.mapping.md:191` (H-M22)
- Target: `W/drafts/complete.md` › `integration-check`
- Kind: edit to a draft item
- Text: needs placing: withdrawn
- Depends on: none
- Overlaps: none
- Adoption: none: withdrawn: "the rows keep their home, `command:integration-check`, whose own Definition already carries the reads and writes." (`W/drafts/mechanics.mapping.md:191`)

### AD201 · openspec-archive: what carries the reads and writes (H-M23)
- Units: HI-159
- Source: `W/drafts/mechanics.mapping.md:195` (H-M23)
- Target: `W/drafts/complete.md` › `openspec-archive`
- Kind: edit to a draft item
- Text: needs placing: withdrawn
- Depends on: none
- Overlaps: none
- Adoption: none: withdrawn: "the rows keep their home, `command:openspec-archive`, whose own Definition already carries the reads and writes." (`W/drafts/mechanics.mapping.md:195`)

### AD202 · follow-ups: what carries the reads and writes (H-M24)
- Units: HI-160, MN-315
- Source: `W/drafts/mechanics.mapping.md:199` (H-M24)
- Target: `W/drafts/routing.md` › preamble `follow-ups` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:202`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD75
- Overlaps: AD75; AD159, AD157; AD270 (H-A1d-1)

### AD203 · open-items: what carries the reads and writes (H-M25)
- Units: HI-161
- Source: `W/drafts/mechanics.mapping.md:206` (H-M25)
- Target: `W/drafts/routing.md` › preamble `open-items` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:209`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD76
- Overlaps: AD76

### AD204 · routing.owner-messages: what carries the reads and writes (H-M26)
- Units: HI-162
- Source: `W/drafts/mechanics.mapping.md:213` (H-M26)
- Target: `W/drafts/routing.md` › `routing.owner-messages` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:216`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD78
- Overlaps: AD78

### AD205 · routing.feedback: what carries the reads and writes (H-M27)
- Units: HI-163
- Source: `W/drafts/mechanics.mapping.md:220` (H-M27)
- Target: `W/drafts/routing.md` › `routing.feedback` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:223`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD79
- Overlaps: AD79

### AD206 · routing.working-mode: what carries the reads and writes (H-M28)
- Units: HI-164, MN-316
- Source: `W/drafts/mechanics.mapping.md:227` (H-M28)
- Target: `W/drafts/routing.md` › `routing.working-mode` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:230`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD80
- Overlaps: AD80

### AD207 · routing.target: what carries the reads and writes (H-M29)
- Units: HI-165, MN-317
- Source: `W/drafts/mechanics.mapping.md:234` (H-M29)
- Target: `W/drafts/routing.md` › `routing.target` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:237`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD81
- Overlaps: AD81; AD269 (the same rule)

### AD208 · routing.entry-action: what carries the reads and writes (H-M30)
- Units: HI-166
- Source: `W/drafts/mechanics.mapping.md:241` (H-M30)
- Target: `W/drafts/routing.md` › `routing.entry-action` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:244`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD82
- Overlaps: AD82; AD172

### AD209 · routing.primary-idea-first: what carries the reads and writes (H-M31)
- Units: HI-167
- Source: `W/drafts/mechanics.mapping.md:248` (H-M31)
- Target: `W/drafts/routing.md` › `routing.primary-idea-first` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:251`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD83
- Overlaps: AD83

### AD210 · routing.close-with-a-trace: what carries the reads and writes (H-M32)
- Units: HI-168
- Source: `W/drafts/mechanics.mapping.md:255` (H-M32)
- Target: `W/drafts/routing.md` › `routing.close-with-a-trace` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:258`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD84
- Overlaps: AD84

### AD211 · routing.follow-up-outcomes: what carries the reads and writes (H-M33)
- Units: HI-169
- Source: `W/drafts/mechanics.mapping.md:262` (H-M33)
- Target: `W/drafts/routing.md` › `routing.follow-up-outcomes` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:265`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD85
- Overlaps: AD85; AD157

### AD212 · routing.focus: what carries the reads and writes (H-M34)
- Units: HI-170
- Source: `W/drafts/mechanics.mapping.md:269` (H-M34)
- Target: `W/drafts/routing.md` › `routing.focus` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:272`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD86
- Overlaps: AD86; AD163

### AD213 · routing.focus-reminder: what carries the reads and writes (H-M35)
- Units: HI-171
- Source: `W/drafts/mechanics.mapping.md:276` (H-M35)
- Target: `W/drafts/routing.md` › `routing.focus-reminder` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:279`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD87
- Overlaps: AD87 (held in reserve)

### AD214 · follow-ups: what carries the reads and writes (H-M36)
- Units: HI-172
- Source: `W/drafts/mechanics.mapping.md:283` (H-M36)
- Target: `W/drafts/routing.md` › information `follow-ups` (line 544)
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:286`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD88
- Overlaps: AD88

### AD215 · idea-ledger: what carries the reads and writes (H-M37)
- Units: HI-173
- Source: `W/drafts/mechanics.mapping.md:290` (H-M37)
- Target: `W/drafts/routing.md` › information `idea-ledger` (line 620), its write rules
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:293`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD89
- Overlaps: AD89

### AD216 · follow-ups.open: what carries the reads and writes (H-M38)
- Units: HI-174
- Source: `W/drafts/mechanics.mapping.md:297` (H-M38)
- Target: `W/drafts/routing.md` › fact `follow-ups.open` › Definition
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:300`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD90
- Overlaps: AD90

### AD217 · follow-up: what carries the reads and writes (H-M39)
- Units: HI-175, MN-318
- Source: `W/drafts/mechanics.mapping.md:304` (H-M39)
- Target: `W/drafts/routing.md` › command `follow-up` › Definition
- Kind: recorded decision to apply
- Text: needs placing: "no added sentence" and "Note for A4b: needs helper H-A1d-1, to build." (`W/drafts/mechanics.mapping.md:307`)
- Depends on: AD91
- Overlaps: AD91; AD239 (H-M61); AD270 (H-A1d-1)

### AD218 · session-label: what carries the reads and writes (H-M40)
- Units: HI-176
- Source: `W/drafts/mechanics.mapping.md:311` (H-M40)
- Target: `W/drafts/routing.md` › command `session-label`
- Kind: edit to a draft item
- Text: needs placing: withdrawn
- Depends on: none
- Overlaps: none
- Adoption: none: withdrawn: "the rows keep their home, `command:session-label`, whose own Definition already carries the reads and writes." (`W/drafts/mechanics.mapping.md:311`)

### AD219 · A1: what carries the reads and writes (H-M41)
- Units: HI-177
- Source: `W/drafts/mechanics.mapping.md:315` (H-M41)
- Target: `W/drafts/routing.md` › Adapter A1
- Kind: edit to a draft item
- Text: needs placing: "Definition, one sentence after the procedure it spells out" (`W/drafts/mechanics.mapping.md:318`): the place is a line number, not quoted words found in the target
- Depends on: AD93
- Overlaps: AD93

### AD220 · A3: what carries the reads and writes (H-M42)
- Units: HI-178
- Source: `W/drafts/mechanics.mapping.md:322` (H-M42)
- Target: `W/drafts/routing.md` › Adapter A3
- Kind: edit to a draft item
- Text: needs placing: "Definition, one sentence after the procedure it spells out" (`W/drafts/mechanics.mapping.md:325`): the place is a line number, not quoted words found in the target
- Depends on: AD95
- Overlaps: AD95

### AD221 · A4: what carries the reads and writes (H-M43)
- Units: HI-179
- Source: `W/drafts/mechanics.mapping.md:329` (H-M43)
- Target: `W/drafts/routing.md` › Adapter A4
- Kind: edit to a draft item
- Text: needs placing: "Definition, one sentence after the procedure it spells out" (`W/drafts/mechanics.mapping.md:332`): the place is a line number, not quoted words found in the target
- Depends on: AD96
- Overlaps: AD96

### AD222 · A5: what carries the reads and writes (H-M44)
- Units: HI-180
- Source: `W/drafts/mechanics.mapping.md:336` (H-M44)
- Target: `W/drafts/routing.md` › Adapter A5
- Kind: edit to a draft item
- Text: needs placing: "Definition, one sentence after the procedure it spells out" (`W/drafts/mechanics.mapping.md:339`): the place is a line number, not quoted words found in the target
- Depends on: AD97
- Overlaps: AD97

### AD223 · A6: what carries the reads and writes (H-M45)
- Units: HI-181
- Source: `W/drafts/mechanics.mapping.md:343` (H-M45)
- Target: `W/drafts/routing.md` › Adapter A6
- Kind: edit to a draft item
- Text: needs placing: "Definition, one sentence after the procedure it spells out" (`W/drafts/mechanics.mapping.md:346`): the place is a line number, not quoted words found in the target
- Depends on: AD98
- Overlaps: AD98

### AD224 · A7: what carries the reads and writes (H-M46)
- Units: HI-182
- Source: `W/drafts/mechanics.mapping.md:350` (H-M46)
- Target: `W/drafts/routing.md` › Adapter A7
- Kind: edit to a draft item
- Text: needs placing: withdrawn
- Depends on: none
- Overlaps: none
- Adoption: none: withdrawn: "the row keeps its home, `not-mechanical`: item `A7` names no file, record or Git read or write, so there is no text to adopt." (`W/drafts/mechanics.mapping.md:350`)

### AD225 · sessions.planner: what carries the reads and writes (H-M47)
- Units: HI-183, MN-319
- Source: `W/drafts/mechanics.mapping.md:354` (H-M47)
- Target: `W/drafts/sessions.md` › `sessions.planner` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:357`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD127
- Overlaps: AD127

### AD226 · sessions.planner-session: what carries the reads and writes (H-M48)
- Units: HI-184, MN-320
- Source: `W/drafts/mechanics.mapping.md:361` (H-M48)
- Target: `W/drafts/sessions.md` › `sessions.planner-session` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:364`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD128
- Overlaps: AD128; AD248 (H-M70, the same Statement)

### AD227 · sessions.route-kinds: what carries the reads and writes (H-M49)
- Units: HI-185
- Source: `W/drafts/mechanics.mapping.md:368` (H-M49)
- Target: `W/drafts/sessions.md` › `sessions.route-kinds` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:371`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD129
- Overlaps: AD129

### AD228 · sessions.context: what carries the reads and writes (H-M50)
- Units: HI-186
- Source: `W/drafts/mechanics.mapping.md:375` (H-M50)
- Target: `W/drafts/sessions.md` › `sessions.context` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:378`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD130
- Overlaps: AD130

### AD229 · sessions.owner-questions: what carries the reads and writes (H-M51)
- Units: HI-187
- Source: `W/drafts/mechanics.mapping.md:382` (H-M51)
- Target: `W/drafts/sessions.md` › `sessions.owner-questions` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:385`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD131
- Overlaps: AD131

### AD230 · sessions.launches: what carries the reads and writes (H-M52)
- Units: HI-188, MN-321
- Source: `W/drafts/mechanics.mapping.md:389` (H-M52)
- Target: `W/drafts/sessions.md` › `sessions.launches` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:392`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD132
- Overlaps: AD132

### AD231 · sessions.from-a-follow-up: what carries the reads and writes (H-M53)
- Units: HI-189
- Source: `W/drafts/mechanics.mapping.md:396` (H-M53)
- Target: `W/drafts/sessions.md` › `sessions.from-a-follow-up` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:399`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD133
- Overlaps: AD133

### AD232 · sessions.waiting: what carries the reads and writes (H-M54)
- Units: HI-190
- Source: `W/drafts/mechanics.mapping.md:403` (H-M54)
- Target: `W/drafts/sessions.md` › `sessions.waiting` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:406`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD134
- Overlaps: AD134

### AD233 · sessions.orchestration: what carries the reads and writes (H-M55)
- Units: HI-191
- Source: `W/drafts/mechanics.mapping.md:410` (H-M55)
- Target: `W/drafts/sessions.md` › `sessions.orchestration` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:413`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD135
- Overlaps: AD135

### AD234 · sessions.cleanup: what carries the reads and writes (H-M56)
- Units: HI-192, MN-322
- Source: `W/drafts/mechanics.mapping.md:417` (H-M56)
- Target: `W/drafts/sessions.md` › `sessions.cleanup` › Statement
- Kind: edit to a draft item
- Text: needs placing: "One sentence after the prose that spells the read or write out" (`W/drafts/mechanics.mapping.md:420`): the place is given as line numbers of the rows' passages, not as quoted words found in the target
- Depends on: AD136
- Overlaps: AD136; AD270 (H14)

### AD235 · sessions.another-repository: what carries the reads and writes (H-M57)
- Units: HI-193, MN-323
- Source: `W/drafts/mechanics.mapping.md:424` (H-M57)
- Target: `W/drafts/sessions.md` › `sessions.another-repository` › Statement
- Kind: recorded decision to apply
- Text: needs placing: "no added sentence. Note for A4b: the text also reads the fact \"Whether a checkout is another repository\", with no catalogue id yet." (`W/drafts/mechanics.mapping.md:427`)
- Depends on: AD137
- Overlaps: AD137

### AD236 · session: what carries the reads and writes (H-M58)
- Units: HI-194
- Source: `W/drafts/mechanics.mapping.md:431` (H-M58)
- Target: `W/drafts/sessions.md` › command `session`
- Kind: edit to a draft item
- Text: needs placing: withdrawn
- Depends on: none
- Overlaps: none
- Adoption: none: withdrawn: "the rows keep their home, `command:session`, whose own Definition already carries the reads and writes." (`W/drafts/mechanics.mapping.md:431`)

### AD237 · Pi: what carries the reads and writes (H-M59)
- Units: HI-195
- Source: `W/drafts/mechanics.mapping.md:435` (H-M59)
- Target: `W/drafts/sessions.md` › harness adapter Pi
- Kind: edit to a draft item
- Text: needs placing: "Definition, one sentence after the procedure it spells out" (`W/drafts/mechanics.mapping.md:438`): the place is a line number, not quoted words found in the target
- Depends on: AD139
- Overlaps: AD139; AD257 (H-M79)

### AD238 · Paseo: what carries the reads and writes (H-M60)
- Units: HI-196
- Source: `W/drafts/mechanics.mapping.md:442` (H-M60)
- Target: `W/drafts/sessions.md` › harness adapter Paseo
- Kind: edit to a draft item
- Text: needs placing: "Definition, one sentence after the procedure it spells out" (`W/drafts/mechanics.mapping.md:445`): the place is a line number, not quoted words found in the target
- Depends on: AD141
- Overlaps: AD141; AD262 (H-M84)

### AD239 · the implementation of helper `osgk follow-up` (routing H-A1d-1), and its carriers (H-M61)
- Units: HI-82, HI-197, MN-324
- Source: `W/drafts/mechanics.mapping.md:449` (H-M61)
- Target: none in the drafts: the held item names the implementation of `osgk follow-up`; the note names its carriers for `W/conversion/mechanics/helpers.md` and `K/docs/rule-mechanics.md`
- Kind: recorded decision to apply
- Text: needs placing: "How H-A1d-1 writes a file for a branch that is not checked out is not designed; whoever builds it decides." (`W/drafts/mechanics.mapping.md:452`); "Naming the implementation is roadmap item A1d's." (`W/drafts/routing.mapping.md:320`)
- Depends on: AD91
- Overlaps: AD91; AD88; AD270 (H-A1d-1, H14)

### AD240 · route tasks done of change.execute: what carries the reads and writes (H-M62)
- Units: HI-198, MN-325
- Source: `W/drafts/mechanics.mapping.md:456` (H-M62)
- Target: the held item execute H-K11 (`W/drafts/execute.mapping.md:72`), a note for A4b
- Kind: recorded decision to apply
- Text: needs placing: "Note for A4b on H-K11" (`W/drafts/mechanics.mapping.md:459`) gives no place in the text
- Depends on: AD51
- Overlaps: AD51

### AD241 · route command integrate (route archived of change.complete): what carries the reads and writes (H-M63)
- Units: HI-199, MN-326
- Source: `W/drafts/mechanics.mapping.md:463` (H-M63)
- Target: the held item complete H-K3 (`W/drafts/complete.mapping.md:68`), a note for A4b
- Kind: recorded decision to apply
- Text: needs placing: "Note for A4b on H-K3" (`W/drafts/mechanics.mapping.md:466`) gives no place in the text
- Depends on: AD67
- Overlaps: AD67

### AD242 · the Context contingencies of actions change.propose and idea.intent: what carries the reads and writes (H-M64)
- Units: HI-200, MN-327
- Source: `W/drafts/mechanics.mapping.md:470` (H-M64)
- Target: the held item review H-K1 (`W/drafts/review.mapping.md:133`), a note for A4b
- Kind: recorded decision to apply
- Text: needs placing: "Note for A4b on H-K1" (`W/drafts/mechanics.mapping.md:473`) gives no place in the text
- Depends on: AD24
- Overlaps: AD24; AD270 (H9)

### AD243 · fact `idea.summary`: what observes it (H-M65)
- Units: HI-134, HI-201
- Source: `W/drafts/mechanics.mapping.md:477` (H-M65)
- Target: `K/framework.md` › fact `idea.summary` (line 2245), the field "Observed by"
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: none

### AD244 · fact `sequence.item-status`: the command derives it (H-M66)
- Units: HI-202
- Source: `W/drafts/mechanics.mapping.md:484` (H-M66)
- Target: `K/framework.md` › fact `sequence.item-status` (line 2315), the field "Observed by"
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: none

### AD245 · `admission`: the facts it reads (H-M67)
- Units: HI-203
- Source: `W/drafts/mechanics.mapping.md:491` (H-M67)
- Target: `K/framework.md` › command `admission` (line 2385) › Definition, after "reading the records" (found once)
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: AD246 (H-M68), AD256 (H-M78, the same Definition; H-M67 and H-M68 both go after "reading the records" and their order is not given); AD65, AD110

### AD246 · `admission`: where the latest admitted action is read (H-M68)
- Units: HI-204
- Source: `W/drafts/mechanics.mapping.md:498` (H-M68)
- Target: `K/framework.md` › command `admission` (line 2385) › Definition, after "reading the records" (found once)
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: AD245 (H-M67), AD256 (H-M78); AD65, AD110

### AD247 · command `session` › `find`: the trailer and its reader (H-M69)
- Units: HI-205
- Source: `W/drafts/mechanics.mapping.md:505` (H-M69)
- Target: `W/drafts/sessions.md` › command `session`, the operation `find`; the item's locator, `sessions.md:473`, is the paragraph "**No list of sessions.**"
- Kind: edit to a draft item
- Text: needs placing: "One sentence" (`W/drafts/mechanics.mapping.md:508`) gives no place in the operation
- Depends on: AD138
- Overlaps: AD138; AD143 (the trailer)

### AD248 · `sessions.planner-session`: how `find` selects the planner session (H-M70)
- Units: HI-206
- Source: `W/drafts/mechanics.mapping.md:512` (H-M70)
- Target: `W/drafts/sessions.md` › `sessions.planner-session` › Statement (locator `sessions.md:46`, "**Which session it is.**")
- Kind: edit to a draft item
- Text: needs placing: "One sentence" (`W/drafts/mechanics.mapping.md:515`) gives no place in the Statement
- Depends on: AD128
- Overlaps: AD128; AD226 (H-M48)

### AD249 · command `session-label`: the reader (H-M71)
- Units: HI-207
- Source: `W/drafts/mechanics.mapping.md:519` (H-M71)
- Target: `W/drafts/routing.md` › command `session-label` (line 685) › Definition
- Kind: edit to a draft item
- Text: needs placing: "One sentence" (`W/drafts/mechanics.mapping.md:522`) gives no place in the Definition
- Depends on: AD92
- Overlaps: AD92; AD156

### AD250 · review coverage: the query (H-M72)
- Units: HI-208, MN-328, MN-329, MN-330
- Source: `W/drafts/mechanics.mapping.md:526` (H-M72)
- Target: `W/drafts/review.md` › `review.planning` › `read-plan` (line 27) and `review.delivery` › `read-delivery` (line 122), a note for A4b on each
- Kind: recorded decision to apply
- Text: needs placing: "It gives no text for `Ref:`." (`W/drafts/mechanics.mapping.md:529`)
- Depends on: AD1, AD2
- Overlaps: AD188 (H-M10), AD189 (H-M11); AD270 (H9)

### AD251 · correction round count: the query (H-M73)
- Units: HI-209, MN-331, MN-332, MN-333
- Source: `W/drafts/mechanics.mapping.md:533` (H-M73)
- Target: `W/drafts/review.md:218`, `review.dispose` › `correction-reach`, a note for A4b
- Kind: recorded decision to apply
- Text: needs placing: "It gives no text for `Ref:`." (`W/drafts/mechanics.mapping.md:536`)
- Depends on: AD4
- Overlaps: AD18 (the reset that review H-R1 states); AD191 (H-M13); AD270 (H9)

### AD252 · `idea-ledger`: what derives an idea's state (H-M74)
- Units: HI-210
- Source: `W/drafts/mechanics.mapping.md:540` (H-M74)
- Target: `W/drafts/review.md` › `idea-ledger` › Definition, after "derived from its records, never written" (found once)
- Kind: edit to a draft item
- Text: exact
- Depends on: AD6
- Overlaps: AD6; AD193 (H-M15); AD270 (H6)

### AD253 · rule `routing.progress` · Progress updates (H-M75)
- Units: HI-135, HI-211
- Source: `W/drafts/mechanics.mapping.md:547` (H-M75)
- Target: `W/drafts/routing.md`, a new rule after `routing.focus` (line 480)
- Kind: whole item
- Text: needs placing: the Statement's quoted words are followed by the source note "(`.openspec-kit/pi/package/extensions/index.ts:18`.) It is a static rule of the instruction file; nothing adds it at run time." (`W/drafts/mechanics.mapping.md:554`), and the item does not say whether that sentence belongs to the Statement
- Depends on: AD86
- Overlaps: AD86, AD87 (the neighbouring rules)

### AD254 · the `osgk` commands: recovery classes of a failure (H-M76)
- Units: HI-212
- Source: `W/drafts/mechanics.mapping.md:558` (H-M76)
- Target: `K/framework.md` › `# Commands` (line 2383), a paragraph before the first command (`## admission`, line 2385)
- Kind: edit to an adopted item
- Text: exact
- Depends on: none
- Overlaps: AD258 (H-M80, the same section)

### AD255 · confirmation checks the label keeps (H-M77)
- Units: HI-213
- Source: `W/drafts/mechanics.mapping.md:565` (H-M77)
- Target: `K/framework.md` › command `admission`
- Kind: edit to an adopted item
- Text: needs placing: withdrawn
- Depends on: none
- Overlaps: none
- Adoption: none: withdrawn: "K32 and K33 are dropped and K53 to K56 go to `admission`, so H-M78 carries what is kept." (`W/drafts/mechanics.mapping.md:565`)

### AD256 · `admission`: the target markers it reads (H-M78)
- Units: HI-214
- Source: `W/drafts/mechanics.mapping.md:569` (H-M78)
- Target: `K/framework.md` › command `admission` (line 2385) › Definition
- Kind: edit to an adopted item
- Text: needs placing: "Definition, two sentences" (`W/drafts/mechanics.mapping.md:572`) gives no place in the Definition
- Depends on: none
- Overlaps: AD245 (H-M67), AD246 (H-M68); AD65 (an archived change read on its own branch), AD110

### AD257 · the Pi adapter: the compatibility check (H-M79)
- Units: HI-215
- Source: `W/drafts/mechanics.mapping.md:576` (H-M79)
- Target: `W/drafts/sessions.md` › harness adapter Pi (line 627), a new row at the end of its table
- Kind: edit to a draft item
- Text: exact
- Depends on: AD139
- Overlaps: AD139; AD259 (H-M81, "runs the Pi adapter's compatibility check")

### AD258 · the runtime's guards (H-M80)
- Units: HI-216
- Source: `W/drafts/mechanics.mapping.md:583` (H-M80)
- Target: `K/framework.md` › `# Commands`, a paragraph "What the runtime checks"
- Kind: edit to an adopted item
- Text: needs placing: "the section on commands, a paragraph \"What the runtime checks\"" (`W/drafts/mechanics.mapping.md:585`) gives no place in the section; "What the runtime checks" is found 0 times in `K/framework.md`
- Depends on: none
- Overlaps: AD254 (H-M76)

### AD259 · command `kit-update` · Kit update (H-M81)
- Units: HI-217
- Source: `W/drafts/mechanics.mapping.md:590` (H-M81)
- Target: `K/framework.md` › `# Commands`, a new helper between `integrate-paths` (line 2488) and `model-roles` (line 2505)
- Kind: whole item
- Text: exact
- Depends on: none
- Overlaps: AD48, AD152 (`model-roles`); AD257 (H-M79)

### AD260 · `openspec-preflight`: the OpenSpec runtime store (H-M82)
- Units: HI-218
- Source: `W/drafts/mechanics.mapping.md:602` (H-M82)
- Target: `K/framework.md` › command `openspec-preflight` (line 2556) › Definition
- Kind: edit to an adopted item
- Text: needs placing: "Definition, one sentence" (`W/drafts/mechanics.mapping.md:605`) gives no place in the Definition
- Depends on: none
- Overlaps: AD28 (store discovery in `openspec-apply-instructions`)

### AD261 · `openspec-archive-rehearsal`: line-ending tolerance (H-M83)
- Units: HI-219
- Source: `W/drafts/mechanics.mapping.md:609` (H-M83)
- Target: `K/framework.md` › command `openspec-archive-rehearsal` (line 2539) › Definition
- Kind: edit to an adopted item
- Text: needs placing: "Definition, one sentence" (`W/drafts/mechanics.mapping.md:612`) gives no place in the Definition
- Depends on: none
- Overlaps: AD27, AD66 (the same Definition)

### AD262 · the Paseo adapter: the host limit (H-M84)
- Units: HI-220
- Source: `W/drafts/mechanics.mapping.md:616` (H-M84)
- Target: `W/drafts/sessions.md` › harness adapter Paseo (line 688), its opening paragraph
- Kind: edit to a draft item
- Text: needs placing: "its opening paragraph" (`W/drafts/mechanics.mapping.md:618`) does not say whether the words replace the paragraph or are added to it, or where
- Depends on: AD141
- Overlaps: AD141; AD238 (H-M60)

### AD263 · command `session`: the checks of today's helper that it keeps (H-M85)
- Units: HI-221
- Source: `W/drafts/mechanics.mapping.md:623` (H-M85)
- Target: `W/drafts/sessions.md` › command `session` (line 462) › Definition, after the operations
- Kind: edit to a draft item
- Text: needs placing: "Definition, after the operations" (`W/drafts/mechanics.mapping.md:626`) names no last line of the operations
- Depends on: AD138
- Overlaps: AD138; AD247 (H-M69)

### AD264 · `integration-check`: it builds the tree integration will produce (H-M86)
- Units: HI-136, HI-222
- Source: `W/drafts/mechanics.mapping.md:630` (H-M86)
- Target: `W/drafts/complete.md` › command `integration-check` (line 242) › Definition
- Kind: edit to a draft item
- Text: needs placing: "Definition, one sentence" (`W/drafts/mechanics.mapping.md:633`) gives no place in the Definition
- Depends on: AD58
- Overlaps: AD58; AD67; AD187 (H-M9)

### AD265 · `execution-stop`: how it knows the execution is live (H-M87)
- Units: HI-223
- Source: `W/drafts/mechanics.mapping.md:637` (H-M87)
- Target: `W/drafts/review.md` › command `execution-stop` (line 384) › Definition
- Kind: edit to a draft item
- Text: needs placing: "Definition, one sentence" (`W/drafts/mechanics.mapping.md:640`) gives no place in the Definition
- Depends on: AD7, AD138
- Overlaps: AD7; AD52

### AD266 · `project-context`: it reads the publication policy (H-M88)
- Units: HI-224
- Source: `W/drafts/mechanics.mapping.md:644` (H-M88)
- Target: `K/framework.md` › command `project-context` (line 2607) › Definition
- Kind: edit to an adopted item
- Text: needs placing: "Definition, one sentence" (`W/drafts/mechanics.mapping.md:647`) gives no place in the Definition
- Depends on: none
- Overlaps: AD239 (H-M61, "the publication policy that `project-context` reads")

## Roadmap points (`roadmaps/action-framework-conversion/roadmap.md`, item A4b; `C/design.md`, D4, "S0, the baseline")

These are the points that the A4b item names and that no mapping file holds as an item. `R` is `roadmaps/action-framework-conversion/roadmap.md`.

### AD267 · item 43 (d): schema §5's list of conditional records, and the schema's opening paragraph
- Units: MN-29 (roadmap point)
- Source: `R:864-865` ("It also takes item 43 (d): schema §5's list of conditional records, and the schema's opening paragraph that still calls it a draft."); `W/HANDOFF.md:106`, item 43 (d) ("Schema §5's list of conditional records ("The three today") misses `change › drafts` and the `idea-ledger` review conditions, and the schema's opening paragraph still calls it a draft for the owner's review. Takes it: A4b, with the last adoption.")
- Target: `K/schema/action-schema.md`: §5, the sentence that begins "The three today" (found once, line 243); the opening paragraph, which begins "Draft for the owner's review" (found once, line 3)
- Kind: schema edit
- Text: needs placing: no source gives the words; the anchors exist
- Depends on: none
- Overlaps: AD111 (H-R13 edits schema §5)

### AD268 · the owner's 2026-11-15 execution decisions
- Units: MN-295, MN-298, MN-299, MN-429 (roadmap point)
- Source: `R:866-871` ("It applies the owner's 2026-11-15 execution decisions at adoption, as recorded decisions and not new design: `change.execute` at Context `fresh` with the executor's level taken from the plan's marks, the `do-here` and `delegate-tasks` pair, and the matching wording in the tasks template, `change.write` and the `worker` profile."); the decision, `R:94-100` ("**Execution.** One fresh executor runs at the highest level the plan marks, does the tasks at its own level itself, and hands down only the task groups the plan marks for a lower level or for isolation. … The drafted `do-here` and `delegate-tasks` pair stays, and Q7 point 2's single delegate step and its schema rule are dropped."); `roadmaps/action-framework-conversion/review.md:414` (F7)
- Target: `W/drafts/execute.md` › `change.execute` (Context, Profile, steps `do-here` and `delegate-tasks`); `K/framework.md` › `change.write` (line 481); `K/framework.md` › `# Profiles` › `worker` (line 2742); the tasks template (`W/drafts/templates/change/tasks.md`; `K/templates/change/` does not exist)
- Kind: recorded decision to apply
- Text: needs placing: the roadmap gives the decisions, not the words or places in `change.write`, the `worker` profile or the tasks template
- Depends on: AD32, AD37
- Overlaps: AD117 (H-A4b-1), AD118 (H-A4b-2); AD162 (H-S21 sets `change.execute` to "**Context:** same" with the profile `executor`, where `R:868` says "Context `fresh`"; H-S21 says "This changes the last clause of the Q7 answer's point 1", `W/drafts/sessions.mapping.md:401`); AD29, AD30, AD49 (`change.write`); AD48 (`model-roles`); AD278

### AD269 · the owner's answer to Q14: the sentence of `routing.target` that names "roadmap" and "improvement"
- Units: MN-16, MN-366 (roadmap point)
- Source: `R:876-878` ("It applies the owner's answer to Q14: "roadmap" and "improvement" end at cutover, so A4b removes the sentence of `routing.target` that names them."); `W/drafts/routing.mapping.md:450` (O16); `W/drafts/routing.mapping.md:298` (H-A4b-6, D11)
- Target: `W/drafts/routing.md` › `routing.target` › "Target kinds", the sentence "An idea with a sequence is what today's kit calls a roadmap; an idea left at its intent is what it calls an improvement." (the first clause is found once in `W/drafts/routing.md` and 0 times in `K/framework.md`)
- Kind: recorded decision to apply
- Text: exact (a removal; the sentence is found once)
- Depends on: AD81
- Overlaps: AD81; AD122 (H-A4b-6, D11)

### AD270 · the helper list of `K/docs/rule-mechanics.md`, from A1d's inventory
- Units: MN-110, MN-124, MN-125, MN-126, MN-127, MN-128, MN-334 (roadmap point)
- Source: `R:871-872` ("It updates the helper list in `rule-mechanics.md` from A1d's inventory."); `W/drafts/mechanics.mapping.md:660-662` ("The helper list": "A4b uses that file to update `openspec-kit2/docs/rule-mechanics.md`."); `W/conversion/mechanics/helpers.md`
- Target: `K/docs/rule-mechanics.md` (exists)
- Kind: document edit
- Text: needs placing: `W/conversion/mechanics/helpers.md` gives one line per command, H item and subcommand, and "Of the new H items, H17 Chain reader and H19 Link inventory are added, and H18, H20, H21 and H22 are not" (`W/drafts/mechanics.mapping.md:662`); no source gives the words for `rule-mechanics.md` or their places
- Depends on: none
- Overlaps: AD184, AD185, AD187, AD188, AD189, AD191, AD193, AD202, AD217, AD234, AD239, AD242, AD250, AD251, AD252 (the H-M items whose notes name helpers H6, H9, H12, H14, H17, H19 and H-A1d-1)

### AD271 · the Ref lines that cite the pasted rules
- Units: MN-424 (roadmap point)
- Source: `C/design.md:381-382`; `W/drafts/sessions.mapping.md:1002` ("Which Ref lines cite the pasted rules | A4b | `sessions.planner-session`, `sessions.context` and the other pasted rules are shown with the actions that need them. A4b adds the Ref to those actions' steps when it adopts: `sessions.context` on the deciding step of every action with a route in the route table whose default is not "no choice"")
- Target: the `Ref:` lines of steps of the actions in `W/drafts/sessions.mapping.md`, "Route table" (line 787), in the drafts and in `K/framework.md`
- Kind: recorded decision to apply
- Text: needs placing: the source names one rule and a class of steps ("the deciding step of every action with a route in the route table whose default is not "no choice""), and not the steps or the other pasted rules
- Depends on: AD128, AD130
- Overlaps: AD177 (H-S30, the same actions)

### AD272 · open point: the live proofs
- Units: MN-17, MN-18, MN-422, MN-423 (roadmap point)
- Source: `R:889-894` ("except the two live proofs A6a held for it: the DIRECT wording (H-A4b-3) and the label re-read (H-A4b-4), each proved live in the adopted rule set before cutover. A6b adds three exceptions: the live proof that admits `sessions.planner` to the always-on set; the written state line, added only if that live test shows the label is lost without one"); `W/drafts/sessions.mapping.md:1001`, `:1003`
- Target: none; the results are records of the change (`C/design.md`, D5)
- Kind: open point
- Text: needs placing: no text; a live proof writes no design text, and the state line has no words
- Depends on: AD119, AD120, AD127
- Overlaps: AD119 (H-A4b-3), AD120 (H-A4b-4), AD127 (`sessions.planner`, the state line); AD273

### AD273 · open point: the always-on wording
- Units: MN-14, MN-15 (roadmap point)
- Source: `C/design.md:383`; `R:874-875` ("H-A4b-1 to H-A4b-6 (the two borderline omissions of H-A4b-6 stand)"); `W/drafts/routing.mapping.md:287` (H-A4b-6)
- Target: the passages of the always-on set, in the drafts that hold them
- Kind: open point
- Text: needs placing: H-A4b-6 proposes words for 25 entries and H-A4b-5 for parts (a) to (d); their adoption is not decided in the sources (`C/design.md:477-481`)
- Depends on: AD121, AD122
- Overlaps: AD121 (H-A4b-5), AD122 (H-A4b-6); AD163 (H-S22); AD172 (H-S29 row 5); AD272

### AD274 · open point: the two cases of sessions that share the primary checkout, and their eight questions
- Units: MN-428, MN-430 (roadmap point)
- Source: `R:894-897` ("and the owner's decision on the two cases where several sessions share the primary checkout (`workspace/drafts/sessions.mapping.md`, "Sessions that share the primary checkout: the two cases")"); `W/drafts/sessions.mapping.md:1022` (the "Held for others" row); `W/drafts/sessions.mapping.md:1092` (the section: three questions under Case 1, five under Case 2)
- Target: none named; "Nothing below is a rule, and nothing below decides either case." (`W/drafts/sessions.mapping.md:1094`)
- Kind: open point
- Text: needs placing: the owner has not decided
- Depends on: none
- Overlaps: AD136 (`sessions.cleanup`); AD150, AD151 (H-S9, H-S10); AD67, AD68 (`integrate`, `branch-cleanup`)

### AD275 · the final drift sweep, and the accepted requirements not in a ledger
- Units: MN-19, MN-171, MN-172, MN-173 (roadmap point)
- Source: `R:898-903` ("A final drift sweep runs for every ledger from its own recorded base to A4b's base, so the adopted text matches the kit at cutover. It also places the accepted requirements that reached `main` after the ledgers were written, such as the two A6a recorded as "not in ledger" (`governed-review`, "A running local review is polled until it ends", and `change-completion`, "A reused result is recorded as reused").")
- Target: the six `W/conversion/<workflow>/ledger.md`; `W/conversion/drift/register.md`; the adopted text
- Kind: record
- Text: needs placing: no text; the sweep is S1's and S2's (`C/design.md:59`, `:385-398`)
- Depends on: none
- Overlaps: AD125 (C3-3, the governed-review requirement in no ledger)

### AD276 · the front end and `/drafts`
- Units: none (roadmap point)
- Source: `R:904-905` ("The front end shows every view, and `/drafts` is either reworked or deliberately retired, never left broken.")
- Target: `K/bin/framework-server.mjs`, `K/README.md` (`C/design.md`, D6, line 599)
- Kind: document edit
- Text: needs placing: the roadmap gives no words
- Depends on: AD277
- Overlaps: AD277

### AD277 · the drafts retired to history
- Units: none (roadmap point)
- Source: `R:863` ("All drafts are retired to history. `framework.md` is the one design text.")
- Target: `W/history/adopted-drafts/` (`C/design.md:663`, D6 step 5)
- Kind: record
- Text: needs placing: no text; a move of files
- Depends on: every entry whose Target is under `W/drafts/`
- Overlaps: AD276

### AD278 · the executor-level rule, revisited after the runtime's B5
- Units: none (roadmap point)
- Source: `R:870-871` ("The executor-level rule is revisited after the runtime's B5."); `R:97-98` ("revisit after the runtime's B5")
- Target: none
- Kind: open point
- Text: needs placing: no text
- Depends on: AD268
- Overlaps: AD268
- Adoption: none: held for the runtime: "revisited after the runtime's B5" (`R:870-871`)

### AD279 · no rule or command text names Paseo
- Units: none (roadmap point)
- Source: `R:879-882` ("including the replacements for adopted text that names Paseo or today's `session-launch`. No rule or command text in `framework.md` then names Paseo; only the adapter tables do.")
- Target: `K/framework.md`, the rules and commands
- Kind: recorded decision to apply
- Text: needs placing: a condition on the result, with no words of its own; the words are those of the H-S items
- Depends on: AD144, AD145, AD146, AD147, AD148, AD149, AD150, AD151, AD152
- Overlaps: AD139, AD140, AD141 (the adapter tables)

## Found through the mentions (AD280 to AD282)

Three things addressed to A4b that no mapping item numbers and no roadmap point names. Each was found while reading the `MN` units (step 4).

### AD280 · the explicit `blocked` route of `change.complete` (complete D6)
- Units: MN-286, MN-287
- Source: `W/drafts/complete.mapping.md:140` ("**D6 (tooling). The blocked route is explicit.** As execute departure D8; A4b drops the repetition."); `W/drafts/complete.md:117` ("The blocked route repeats the preamble's default only so its Information can carry the blocker's content and the drafts render clean while the tool reads topics from `framework.md` alone (tooling T4 of the review mapping); A4b drops the repetition at adoption.")
- Target: `W/drafts/complete.md` › `change.complete` › Routes, "- **blocked** → review.dispose" (line 106, found once in the file), and the Notes sentence quoted above (line 117)
- Kind: edit to a draft item
- Text: needs placing: the departure gives no words, and "A4b drops the repetition" (`W/drafts/complete.mapping.md:140`) does not say whether the Notes sentence that explains the repetition goes with the route
- Depends on: none
- Overlaps: AD23, AD50 (the same tooling departure for the review actions and `change.execute`); AD53

### AD281 · rows R209b to R214 and R268a, held at `change.write` › `write-plan` (execute mapping, "Rows held for other workflows")
- Units: MN-74, MN-75, MN-294
- Source: `W/drafts/execute.mapping.md:81` ("| R209b, R210, R211, R212, R213, R214, R268a | `change.write` › `write-plan` | A4b, the adopted change workflow (the seven cross-ledger warnings the change checker gained with this change; AF-11) | the proof method gate recorded in the plan; each affected agent behaviour listed as a change or preserve claim |")
- Target: `K/framework.md` › `change.write` › step `write-plan` (`change.write` at line 481)
- Kind: open point
- Text: needs placing: the row names the rows and what they say, and gives no words and no place inside the step: "the proof method gate recorded in the plan; each affected agent behaviour listed as a change or preserve claim" (`W/drafts/execute.mapping.md:81`)
- Depends on: none
- Overlaps: AD49 (another held edit to `write-plan`); AD29 (the writer's task standard)

### AD282 · the frame ledger's rows re-pointed from `review-delivery` (review mapping, "Renames")
- Units: MN-136, MN-341
- Source: `W/drafts/review.mapping.md:142` ("The frame ledger's 40 rows at `review-delivery` now split across three steps; the rows that belong to `documents-match-plan` (frame rows 725b, 1835b, 1836) and `outcome-evidenced` (frame row 1806a) are named in Part H of the distillation and listed here as a held re-pointing for the frame ledger (A4b's sweep), not changed.")
- Target: `W/conversion/frame/ledger.md`, rows R725b (line 829), R1806a (line 1988), R1835b and R1836
- Kind: record
- Text: needs placing: the rows and their new steps are named; the new locator each row's cell takes is not written out ("listed here as a held re-pointing … not changed", `W/drafts/review.mapping.md:142`)
- Depends on: AD2
- Overlaps: AD275 (the final drift sweep, which the source calls "A4b's sweep")

## Mentions that need no entry

Reasons: `record of finished work`; `restates the roadmap`; `names A4b as the owner of AD<n>`; `method note`. The locator is the unit's line in `units.md`.

| Unit | Locator | Reason |
|---|---|---|
| MN-2 | `R:240` | restates the roadmap |
| MN-3 | `R:269` | restates the roadmap |
| MN-4 | `R:525` | names A4b as the owner of AD119, AD120 |
| MN-5 | `R:606` | restates the roadmap |
| MN-6 | `R:647` | names A4b as the owner of AD164 to AD176 |
| MN-7 | `R:655` | names A4b as the owner of AD142 to AD177, AD274 |
| MN-8 | `R:691` | names A4b as the owner of AD279 |
| MN-9 | `R:729` | names A4b as the owner of AD127 |
| MN-10 | `R:828` | names A4b as the owner of AD179 to AD266 |
| MN-11 | `R:831` | names A4b as the owner of AD179 to AD266 |
| MN-12 | `R:845` | restates the roadmap |
| MN-13 | `R:858` | restates the roadmap |
| MN-20 | `R:913` | restates the roadmap |
| MN-21 | `W/HANDOFF.md:13` | names A4b as the owner of AD1, AD32, AD53 |
| MN-22 | `W/HANDOFF.md:56` | record of finished work |
| MN-23 | `W/HANDOFF.md:57` | record of finished work |
| MN-24 | `W/HANDOFF.md:60` | record of finished work |
| MN-25 | `W/HANDOFF.md:66` | record of finished work |
| MN-26 | `W/HANDOFF.md:92` | names A4b as the owner of AD29, AD30, AD31 |
| MN-27 | `W/HANDOFF.md:93` | record of finished work |
| MN-28 | `W/HANDOFF.md:95` | record of finished work |
| MN-30 | `W/STATUS.md:81` | names A4b as the owner of AD121 |
| MN-31 | `W/STATUS.md:84` | names A4b as the owner of AD119, AD120 |
| MN-32 | `W/STATUS.md:85` | names A4b as the owner of AD119, AD120 |
| MN-33 | `W/STATUS.md:90` | names A4b as the owner of AD122 |
| MN-34 | `W/STATUS.md:331` | names A4b as the owner of AD1, AD32, AD53 |
| MN-35 | `W/STATUS.md:341` | record of finished work |
| MN-36 | `W/STATUS.md:343` | record of finished work |
| MN-37 | `W/STATUS.md:384` | record of finished work |
| MN-38 | `W/STATUS.md:385` | record of finished work |
| MN-39 | `W/STATUS.md:422` | names A4b as the owner of AD281 |
| MN-40 | `W/STATUS.md:429` | names A4b as the owner of AD268, AD278 |
| MN-41 | `W/STATUS.md:443` | record of finished work |
| MN-42 | `W/STATUS.md:445` | record of finished work |
| MN-43 | `W/STATUS.md:510` | record of finished work |
| MN-44 | `W/STATUS.md:528` | record of finished work |
| MN-45 | `W/STATUS.md:537` | record of finished work |
| MN-46 | `W/STATUS.md:538` | record of finished work |
| MN-47 | `W/STATUS.md:557` | record of finished work |
| MN-48 | `W/STATUS.md:580` | record of finished work |
| MN-49 | `W/STATUS.md:581` | record of finished work |
| MN-50 | `W/STATUS.md:603` | record of finished work |
| MN-51 | `W/STATUS.md:682` | names A4b as the owner of AD121 |
| MN-52 | `W/STATUS.md:683` | names A4b as the owner of AD121 |
| MN-53 | `W/STATUS.md:685` | record of finished work |
| MN-54 | `W/STATUS.md:688` | record of finished work |
| MN-55 | `W/STATUS.md:722` | names A4b as the owner of AD122 |
| MN-56 | `W/STATUS.md:723` | names A4b as the owner of AD121 |
| MN-57 | `W/STATUS.md:728` | record of finished work |
| MN-58 | `W/STATUS.md:750` | record of finished work |
| MN-59 | `W/STATUS.md:823` | record of finished work |
| MN-60 | `W/STATUS.md:860` | record of finished work |
| MN-61 | `W/STATUS.md:899` | record of finished work |
| MN-62 | `W/STATUS.md:918` | record of finished work |
| MN-63 | `W/STATUS.md:936` | record of finished work |
| MN-64 | `W/STATUS.md:941` | record of finished work |
| MN-65 | `W/conversion/complete/audit.md:156` | record of finished work |
| MN-66 | `W/conversion/complete/distillation.md:3` | method note |
| MN-67 | `W/conversion/complete/distillation.md:105` | names A4b as the owner of AD280 |
| MN-68 | `W/conversion/complete/distillation.md:347` | names A4b as the owner of AD280 |
| MN-69 | `W/conversion/complete/distillation.md:352` | record of finished work |
| MN-70 | `W/conversion/complete/for-owner.md:31` | names A4b as the owner of AD280 |
| MN-71 | `W/conversion/complete/for-owner.md:76` | record of finished work |
| MN-72 | `W/conversion/complete/for-owner.md:153` | record of finished work |
| MN-73 | `W/conversion/complete/progress.md:226` | record of finished work |
| MN-76 | `W/conversion/execute/distillation.md:3` | method note |
| MN-77 | `W/conversion/execute/distillation.md:137` | method note |
| MN-78 | `W/conversion/execute/distillation.md:301` | names A4b as the owner of AD26 |
| MN-79 | `W/conversion/execute/distillation.md:370` | names A4b as the owner of AD50 |
| MN-80 | `W/conversion/execute/distillation.md:374` | record of finished work |
| MN-81 | `W/conversion/execute/for-owner.md:29` | names A4b as the owner of AD48 |
| MN-82 | `W/conversion/execute/for-owner.md:43` | names A4b as the owner of AD50 |
| MN-83 | `W/conversion/execute/for-owner.md:46` | names A4b as the owner of AD42 |
| MN-84 | `W/conversion/execute/for-owner.md:47` | names A4b as the owner of AD52 |
| MN-85 | `W/conversion/execute/for-owner.md:53` | names A4b as the owner of AD32 |
| MN-86 | `W/conversion/execute/for-owner.md:70` | names A4b as the owner of AD52 |
| MN-87 | `W/conversion/execute/for-owner.md:151` | names A4b as the owner of AD42 |
| MN-88 | `W/conversion/execute/for-owner.md:152` | names A4b as the owner of AD42 |
| MN-89 | `W/conversion/execute/for-owner.md:178` | names A4b as the owner of AD52 |
| MN-90 | `W/conversion/execute/for-owner.md:200` | names A4b as the owner of AD42 |
| MN-91 | `W/conversion/execute/for-owner.md:250` | names A4b as the owner of AD268 |
| MN-92 | `W/conversion/execute/progress.md:11` | record of finished work |
| MN-93 | `W/conversion/execute/progress.md:101` | names A4b as the owner of AD281 |
| MN-94 | `W/conversion/execute/progress.md:155` | names A4b as the owner of AD42, AD52 |
| MN-95 | `W/conversion/mechanics/README.md:11` | method note |
| MN-96 | `W/conversion/mechanics/audit.md:381` | method note |
| MN-97 | `W/conversion/mechanics/brief.md:101` | names A4b as the owner of AD254, AD255 |
| MN-98 | `W/conversion/mechanics/brief.md:169` | names A4b as the owner of AD253 |
| MN-99 | `W/conversion/mechanics/brief.md:223` | names A4b as the owner of AD258 |
| MN-100 | `W/conversion/mechanics/brief.md:265` | names A4b as the owner of AD260 |
| MN-101 | `W/conversion/mechanics/brief.md:500` | names A4b as the owner of AD263 |
| MN-102 | `W/conversion/mechanics/brief.md:811` | names A4b as the owner of AD270 |
| MN-103 | `W/conversion/mechanics/candidates.md:323` | names A4b as the owner of AD87, AD272 |
| MN-104 | `W/conversion/mechanics/decisions.md:30` | method note |
| MN-105 | `W/conversion/mechanics/decisions.md:115` | names A4b as the owner of AD127 |
| MN-106 | `W/conversion/mechanics/decisions.md:118` | names A4b as the owner of AD127 |
| MN-107 | `W/conversion/mechanics/decisions.md:146` | names A4b as the owner of AD272 |
| MN-108 | `W/conversion/mechanics/decisions.md:659` | names A4b as the owner of AD254, AD257, AD259 |
| MN-109 | `W/conversion/mechanics/decisions.md:832` | names A4b as the owner of AD270 |
| MN-111 | `W/conversion/mechanics/decisions.md:1128` | names A4b as the owner of AD239 to AD242 |
| MN-112 | `W/conversion/mechanics/decisions.md:1302` | record of finished work |
| MN-113 | `W/conversion/mechanics/decisions.md:1313` | names A4b as the owner of AD250 |
| MN-114 | `W/conversion/mechanics/decisions.md:1316` | names A4b as the owner of AD250 |
| MN-115 | `W/conversion/mechanics/decisions.md:1318` | names A4b as the owner of AD251 |
| MN-116 | `W/conversion/mechanics/decisions.md:1321` | names A4b as the owner of AD251 |
| MN-117 | `W/conversion/mechanics/decisions.md:1330` | record of finished work |
| MN-118 | `W/conversion/mechanics/decisions.md:1421` | names A4b as the owner of AD127 |
| MN-119 | `W/conversion/mechanics/decisions.md:1441` | names A4b as the owner of AD253, AD272 |
| MN-120 | `W/conversion/mechanics/for-owner.md:19` | record of finished work |
| MN-121 | `W/conversion/mechanics/for-owner.md:20` | record of finished work |
| MN-122 | `W/conversion/mechanics/for-owner.md:35` | names A4b as the owner of AD127 |
| MN-123 | `W/conversion/mechanics/for-owner.md:72` | names A4b as the owner of AD87, AD272 |
| MN-129 | `W/conversion/mechanics/progress.md:251` | method note |
| MN-130 | `W/conversion/mechanics/progress.md:338` | record of finished work |
| MN-131 | `W/conversion/mechanics/progress.md:346` | method note |
| MN-132 | `W/conversion/mechanics/progress.md:350` | record of finished work |
| MN-133 | `W/conversion/mechanics/progress.md:375` | names A4b as the owner of AD250 |
| MN-134 | `W/conversion/mechanics/progress.md:376` | names A4b as the owner of AD251 |
| MN-135 | `W/conversion/review/audit.md:217` | names A4b as the owner of AD5, AD6 |
| MN-137 | `W/conversion/review/audit.md:320` | record of finished work |
| MN-138 | `W/conversion/review/audit.md:488` | names A4b as the owner of AD27 |
| MN-139 | `W/conversion/review/audit.md:489` | names A4b as the owner of AD28 |
| MN-140 | `W/conversion/review/audit.md:498` | names A4b as the owner of AD27 |
| MN-141 | `W/conversion/review/audit.md:499` | names A4b as the owner of AD28 |
| MN-142 | `W/conversion/review/catalogue-additions.md:3` | method note |
| MN-143 | `W/conversion/review/catalogue-additions.md:23` | names A4b as the owner of AD5 |
| MN-144 | `W/conversion/review/distillation.md:3` | method note |
| MN-145 | `W/conversion/review/distillation.md:77` | names A4b as the owner of AD29, AD30, AD31 |
| MN-146 | `W/conversion/review/distillation.md:297` | method note |
| MN-147 | `W/conversion/review/distillation.md:415` | names A4b as the owner of AD5 |
| MN-148 | `W/conversion/review/distillation.md:429` | names A4b as the owner of AD23 |
| MN-149 | `W/conversion/review/distillation.md:535` | record of finished work |
| MN-150 | `W/conversion/review/for-owner.md:17` | names A4b as the owner of AD27, AD28 |
| MN-151 | `W/conversion/review/for-owner.md:75` | names A4b as the owner of AD26 |
| MN-152 | `W/conversion/review/for-owner.md:99` | names A4b as the owner of AD5, AD6 |
| MN-153 | `W/conversion/review/for-owner.md:104` | names A4b as the owner of AD24 |
| MN-154 | `W/conversion/review/for-owner.md:109` | names A4b as the owner of AD58 |
| MN-155 | `W/conversion/review/for-owner.md:143` | record of finished work |
| MN-156 | `W/conversion/review/for-owner.md:168` | names A4b as the owner of AD29, AD30, AD31 |
| MN-157 | `W/conversion/review/for-owner.md:177` | names A4b as the owner of AD29, AD30, AD31 |
| MN-158 | `W/conversion/review/progress.md:11` | record of finished work |
| MN-159 | `W/conversion/review/progress.md:18` | record of finished work |
| MN-160 | `W/conversion/review/progress.md:182` | names A4b as the owner of AD28 |
| MN-161 | `W/conversion/review/progress.md:190` | record of finished work |
| MN-162 | `W/conversion/review/progress.md:198` | record of finished work |
| MN-163 | `W/conversion/review/progress.md:206` | record of finished work |
| MN-164 | `W/conversion/review/progress.md:208` | record of finished work |
| MN-165 | `W/conversion/routing/audit.md:264` | record of finished work |
| MN-166 | `W/conversion/routing/audit.md:707` | record of finished work |
| MN-167 | `W/conversion/routing/audit.md:708` | record of finished work |
| MN-168 | `W/conversion/routing/audit.md:715` | record of finished work |
| MN-169 | `W/conversion/routing/audit.md:723` | names A4b as the owner of AD121 |
| MN-170 | `W/conversion/routing/audit.md:866` | record of finished work |
| MN-174 | `W/conversion/routing/for-owner.md:20` | names A4b as the owner of AD119, AD120 |
| MN-175 | `W/conversion/routing/for-owner.md:61` | names A4b as the owner of AD121, AD272 |
| MN-176 | `W/conversion/routing/for-owner.md:62` | names A4b as the owner of AD122 |
| MN-177 | `W/conversion/routing/for-owner.md:126` | names A4b as the owner of AD127 |
| MN-178 | `W/conversion/routing/for-owner.md:128` | names A4b as the owner of AD127 |
| MN-179 | `W/conversion/routing/for-owner.md:129` | names A4b as the owner of AD127 |
| MN-180 | `W/conversion/routing/for-owner.md:138` | names A4b as the owner of AD119, AD120, AD122 |
| MN-181 | `W/conversion/routing/for-owner.md:196` | names A4b as the owner of AD104 |
| MN-182 | `W/conversion/routing/for-owner.md:243` | record of finished work |
| MN-183 | `W/conversion/routing/for-owner.md:353` | names A4b as the owner of AD119, AD120 |
| MN-184 | `W/conversion/routing/for-owner.md:358` | names A4b as the owner of AD119 |
| MN-185 | `W/conversion/routing/for-owner.md:367` | names A4b as the owner of AD119, AD120 |
| MN-186 | `W/conversion/routing/for-owner.md:402` | names A4b as the owner of AD122 |
| MN-187 | `W/conversion/routing/for-owner.md:427` | names A4b as the owner of AD269 |
| MN-188 | `W/conversion/routing/for-owner.md:431` | names A4b as the owner of AD269 |
| MN-189 | `W/conversion/routing/for-owner.md:433` | names A4b as the owner of AD269 |
| MN-190 | `W/conversion/routing/for-owner.md:435` | names A4b as the owner of AD269 |
| MN-191 | `W/conversion/routing/for-owner.md:456` | names A4b as the owner of AD93 to AD99 |
| MN-192 | `W/conversion/routing/for-owner.md:459` | names A4b as the owner of AD94 |
| MN-193 | `W/conversion/routing/for-owner.md:461` | names A4b as the owner of AD94 |
| MN-194 | `W/conversion/routing/for-owner.md:482` | record of finished work |
| MN-195 | `W/conversion/routing/for-owner.md:483` | names A4b as the owner of AD122 |
| MN-196 | `W/conversion/routing/for-owner.md:484` | names A4b as the owner of AD121 |
| MN-197 | `W/conversion/routing/plain-language.md:13` | record of finished work |
| MN-198 | `W/conversion/routing/plain-language.md:23` | names A4b as the owner of AD122 |
| MN-199 | `W/conversion/routing/plain-language.md:34` | names A4b as the owner of AD122 |
| MN-200 | `W/conversion/routing/plain-language.md:61` | method note |
| MN-201 | `W/conversion/routing/plain-language.md:121` | method note |
| MN-202 | `W/conversion/routing/plain-language.md:130` | names A4b as the owner of AD121 |
| MN-203 | `W/conversion/routing/plain-language.md:131` | names A4b as the owner of AD121 |
| MN-204 | `W/conversion/routing/plain-language.md:132` | names A4b as the owner of AD100 |
| MN-205 | `W/conversion/routing/plain-language.md:134` | names A4b as the owner of AD122 |
| MN-206 | `W/conversion/routing/plain-language.md:136` | names A4b as the owner of AD122 |
| MN-207 | `W/conversion/routing/plain-language.md:138` | names A4b as the owner of AD122 |
| MN-208 | `W/conversion/routing/plain-language.md:149` | names A4b as the owner of AD122 |
| MN-209 | `W/conversion/routing/plain-language.md:155` | names A4b as the owner of AD122 |
| MN-210 | `W/conversion/routing/plain-language.md:160` | names A4b as the owner of AD121 |
| MN-211 | `W/conversion/routing/plain-language.md:161` | names A4b as the owner of AD122 |
| MN-212 | `W/conversion/routing/plain-language.md:164` | names A4b as the owner of AD122 |
| MN-213 | `W/conversion/routing/plain-language.md:167` | record of finished work |
| MN-214 | `W/conversion/routing/plain-language.md:182` | record of finished work |
| MN-215 | `W/conversion/routing/plain-language.md:254` | record of finished work |
| MN-216 | `W/conversion/routing/progress.md:76` | record of finished work |
| MN-217 | `W/conversion/routing/progress.md:208` | method note |
| MN-218 | `W/conversion/routing/progress.md:219` | record of finished work |
| MN-219 | `W/conversion/routing/progress.md:269` | record of finished work |
| MN-220 | `W/conversion/routing/progress.md:325` | method note |
| MN-221 | `W/conversion/routing/progress.md:341` | record of finished work |
| MN-222 | `W/conversion/routing/progress.md:468` | record of finished work |
| MN-223 | `W/conversion/routing/progress.md:514` | record of finished work |
| MN-224 | `W/conversion/routing/progress.md:576` | names A4b as the owner of AD121 |
| MN-225 | `W/conversion/routing/progress.md:578` | method note |
| MN-226 | `W/conversion/routing/progress.md:585` | record of finished work |
| MN-227 | `W/conversion/routing/progress.md:594` | record of finished work |
| MN-228 | `W/conversion/routing/progress.md:597` | record of finished work |
| MN-229 | `W/conversion/routing/progress.md:620` | record of finished work |
| MN-230 | `W/conversion/routing/progress.md:628` | record of finished work |
| MN-231 | `W/conversion/routing/progress.md:633` | record of finished work |
| MN-232 | `W/conversion/routing/progress.md:648` | record of finished work |
| MN-233 | `W/conversion/routing/progress.md:793` | record of finished work |
| MN-234 | `W/conversion/routing/progress.md:1472` | names A4b as the owner of AD111 |
| MN-235 | `W/conversion/routing/progress.md:1476` | names A4b as the owner of AD111 |
| MN-236 | `W/conversion/routing/progress.md:1498` | record of finished work |
| MN-237 | `W/conversion/routing/progress.md:1508` | record of finished work |
| MN-238 | `W/conversion/routing/progress.md:1526` | names A4b as the owner of AD100 |
| MN-239 | `W/conversion/routing/progress.md:1635` | record of finished work |
| MN-240 | `W/conversion/routing/progress.md:1639` | record of finished work |
| MN-241 | `W/conversion/routing/progress.md:1665` | record of finished work |
| MN-242 | `W/conversion/routing/progress.md:1667` | record of finished work |
| MN-243 | `W/conversion/routing/progress.md:1671` | record of finished work |
| MN-244 | `W/conversion/routing/progress.md:1675` | record of finished work |
| MN-245 | `W/conversion/routing/progress.md:1679` | record of finished work |
| MN-246 | `W/conversion/routing/progress.md:1683` | record of finished work |
| MN-247 | `W/conversion/routing/progress.md:1687` | record of finished work |
| MN-248 | `W/conversion/routing/progress.md:1688` | record of finished work |
| MN-249 | `W/conversion/routing/progress.md:1698` | record of finished work |
| MN-250 | `W/conversion/routing/progress.md:1722` | record of finished work |
| MN-251 | `W/conversion/routing/progress.md:1745` | names A4b as the owner of AD269 |
| MN-252 | `W/conversion/routing/progress.md:1761` | names A4b as the owner of AD89 |
| MN-253 | `W/conversion/routing/progress.md:1772` | record of finished work |
| MN-254 | `W/conversion/routing/progress.md:1782` | record of finished work |
| MN-255 | `W/conversion/routing/progress.md:1785` | record of finished work |
| MN-256 | `W/conversion/routing/progress.md:1797` | record of finished work |
| MN-257 | `W/conversion/routing/progress.md:1802` | record of finished work |
| MN-258 | `W/conversion/sessions/README.md:49` | method note |
| MN-259 | `W/conversion/sessions/README.md:56` | method note |
| MN-260 | `W/conversion/sessions/audit.md:316` | names A4b as the owner of AD176 |
| MN-261 | `W/conversion/sessions/audit.md:419` | names A4b as the owner of AD175, AD176 |
| MN-262 | `W/conversion/sessions/for-owner.md:13` | method note |
| MN-263 | `W/conversion/sessions/for-owner.md:136` | names A4b as the owner of AD274 |
| MN-264 | `W/conversion/sessions/for-owner.md:229` | names A4b as the owner of AD274 |
| MN-265 | `W/conversion/sessions/for-owner.md:240` | names A4b as the owner of AD268 |
| MN-266 | `W/conversion/sessions/for-owner.md:250` | names A4b as the owner of AD162 |
| MN-267 | `W/conversion/sessions/for-owner.md:262` | names A4b as the owner of AD127, AD272 |
| MN-268 | `W/conversion/sessions/for-owner.md:265` | names A4b as the owner of AD155 |
| MN-269 | `W/conversion/sessions/mentions.md:34` | names A4b as the owner of AD279 |
| MN-270 | `W/conversion/sessions/mentions.md:35` | names A4b as the owner of AD279 |
| MN-271 | `W/conversion/sessions/mentions.md:36` | names A4b as the owner of AD279 |
| MN-272 | `W/conversion/sessions/mentions.md:37` | names A4b as the owner of AD279 |
| MN-273 | `W/conversion/sessions/progress.md:41` | record of finished work |
| MN-274 | `W/conversion/sessions/progress.md:44` | record of finished work |
| MN-275 | `W/conversion/sessions/progress.md:45` | record of finished work |
| MN-276 | `W/conversion/sessions/progress.md:170` | names A4b as the owner of AD117 |
| MN-277 | `W/conversion/sessions/progress.md:221` | record of finished work |
| MN-278 | `W/conversion/sessions/progress.md:527` | record of finished work |
| MN-279 | `W/conversion/sessions/progress.md:534` | names A4b as the owner of AD151 |
| MN-280 | `W/conversion/sessions/progress.md:581` | record of finished work |
| MN-281 | `W/conversion/sessions/progress.md:639` | record of finished work |
| MN-282 | `W/conversion/sessions/progress.md:641` | record of finished work |
| MN-283 | `W/drafts/complete.mapping.md:3` | method note |
| MN-284 | `W/drafts/complete.mapping.md:61` | method note |
| MN-285 | `W/drafts/complete.mapping.md:63` | method note |
| MN-289 | `W/drafts/execute.mapping.md:3` | method note |
| MN-293 | `W/drafts/execute.mapping.md:53` | method note |
| MN-302 | `W/drafts/mechanics.mapping.md:5` | method note |
| MN-303 | `W/drafts/mechanics.mapping.md:14` | method note |
| MN-335 | `W/drafts/review.mapping.md:3` | method note |
| MN-340 | `W/drafts/review.mapping.md:116` | method note |
| MN-349 | `W/drafts/routing.mapping.md:3` | method note |
| MN-350 | `W/drafts/routing.mapping.md:172` | method note |
| MN-351 | `W/drafts/routing.mapping.md:174` | method note |
| MN-352 | `W/drafts/routing.mapping.md:269` | method note |
| MN-359 | `W/drafts/routing.mapping.md:351` | method note |
| MN-362 | `W/drafts/routing.mapping.md:395` | names A4b as the owner of AD121 |
| MN-363 | `W/drafts/routing.mapping.md:405` | names A4b as the owner of AD121 |
| MN-364 | `W/drafts/routing.mapping.md:411` | names A4b as the owner of AD117, AD118 |
| MN-367 | `W/drafts/routing.md:3` | method note |
| MN-369 | `W/drafts/sessions.mapping.md:7` | method note |
| MN-370 | `W/drafts/sessions.mapping.md:13` | method note |
| MN-372 | `W/drafts/sessions.mapping.md:140` | method note |
| MN-373 | `W/drafts/sessions.mapping.md:142` | method note |
