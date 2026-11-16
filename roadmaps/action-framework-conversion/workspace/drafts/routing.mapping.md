# Mapping: routing drafts → held rows

S1 of change `design-routing-follow-ups-and-focus` (roadmap item A6a), Claude Fable 5.2 high, 2026-11-15. For `drafts/routing.md`: the rule every placement follows, what each draft item carries, every held row by id with its placement and locator, the note-only and stale rows, the held amendment items `H-R<n>` with their exact text, the held items for A6b and A4b, the one edit to `drafts/complete.md`, the departures, the confirmed meaning part by part, the design-review gap settlements, and the open questions. The row-by-row cells are in `conversion/routing/held-rows.md`; this file groups them. The routing conversion has no ledger of its own, and no conversion ledger is edited: the ledgers' `routing-layer:` Destinations stand until A4b adopts these drafts (design D5.1). R1 of the same change (the same model and thinking, 2026-11-15) updated this file for the audit's items AR-1 to AR-9: the held items H-R1 to H-R8 and H-R13, the new H-R14, the edit to `drafts/complete.md`, departures D4, D8 and D10, and the open questions.

The `H-R<n>` ids are this mapping's own. The execute mapping has other items numbered H-R1 to H-R4 (its H-R4 is the lost-session rule in `recovery.bounded`); a reference to one of those names the execute mapping.

## Placement rule

Every row of `conversion/routing/held-rows.md` has one of the four placements of design D5.1. The rule that decides between them:

| Placement | When | Locator |
|---|---|---|
| `adapter` | The duty still holds at and after cutover, and `drafts/routing.md` carries it | the draft item (rule, preamble topic, command or adapter item) and the lead phrase of its paragraph |
| `governance-today` | The statement is v1's own mechanism: the frame's fields and submission, its procedures and document layout, v1 helpers, the generated OpenSpec skills' own setup text, and session launches. Today's Governance performs it until cutover (roadmap A6a, Boundaries: "Today's working modes, frame confirmation and footer stay in v1 until cutover") | the v1 source, then "design: A6b" for launches and sessions, or the draft item that takes its place at cutover |
| `superseded` | The statement's own subject is a mechanism the owner's 2026-11-15 decisions drop: the per-message delivery of instructions and the within-turn reminder | the decision, and the draft text that replaces it |
| `after-cutover` | The duty waits for a post-cutover owner | none: no held row does (departure D5) |

Three further conventions:

- A row with two halves is placed by the half that still has a duty. Its locator names the other half's fate: for example, the eleven rows "Apply the Governance instructions supplied for each new owner message …" are `adapter` for the reading of every message, and their locator says the per-message delivery is superseded.
- A `note-only` row keeps its ledger Destination. Its locator says so, and then places only the routing part its Note names.
- A stale row (its cited text changed between `64424a6f` and `2a15af7a`) keeps its place and names the Drift row that carries the current text.

## Draft items

| Item | Kind | What it carries | Confirmed meaning | Rows placed on it |
|---|---|---|---|---|
| `follow-ups` | preamble topic, new | the line format, no approval, "later or now?", workers' returns, work outside GOVERNED, excluded work, the standing record | outcome 2 | 6 |
| `open-items` | preamble topic, one addition | lines sent from another target, with their evidence link | outcome 4 | 0 (design item) |
| `idea.intent` | action, changed elements | "approve and leave for now" and its end route; the two escapes as the routes that close an idea with records | outcomes 3, 5 | 0 (design item) |
| `routing.owner-messages` | rule, final | the one reading of every owner message | outcome 1 | 40 |
| `routing.feedback` | rule, new | owner feedback as an open line for `review.dispose` (the adopted text's `feedback.routing`) | outcome 1 | 18 |
| `routing.working-mode` | rule, final | the four modes and what each allows | outcomes 1, 6 | 32 |
| `routing.target` | rule, final | the target, its kinds, references, duplicates, the repository, strategy | outcome 1 | 108 |
| `routing.entry-action` | rule, final | which action is entered and what entry does not do | outcome 1 | 58 |
| `routing.primary-idea-first` | rule, new | related ideas without a separate action | outcome 5 | 39 |
| `routing.close-with-a-trace` | rule, new | closing an idea; the trace table | outcome 5 | 2 |
| `routing.follow-up-outcomes` | rule, new | the four outcomes, the closing rule, the list at an idea's approval stops and at the close | outcome 4 | 2 |
| `routing.focus` | rule, new | static rules, the label, no label, admission, commits, switches | outcome 6 | 38, and 18 more at cutover or as the replacement of a superseded row |
| `routing.focus-reminder` | rule, held in reserve | the one-line reminder | outcome 6 | 0 (design item) |
| `idea-ledger`, `change-ledger` | information, additions | the `follow-up` entry; the disposition entry's trace and `superseded` | outcomes 2, 5 | 0 (design items) |
| `session-label` | command, new | the label's fields, who writes it, where it is kept | outcome 6 | 5 at cutover |
| Adapter A1 to A7 | adapter list | target kinds, entry actions, owner feedback, the two escapes, the label, launches | outcome 1 | 15 (A1 12, A2 3) |

## Rows by placement and locator

Every row of `held-rows.md`, 433 in all: 384 held, 36 note-only (marked `*`), 11 drift rows (`DR`) and the drift register's 2 mentions (`REG`). Totals: `adapter` 358, `governance-today` 67, `superseded` 8, `after-cutover` 0. Locators are in `drafts/routing.md`. For a `governance-today` row the v1 source is the row's own Source cell.

| Placement | Locator | Rows | Count |
|---|---|---|---|
| `adapter` | Adapter › A1 "Target kinds" | change: R4a; complete: R4a; execute: R4a; frame: R43, R45, R1935, R2211; planning: R2a, R84d, R1148; review: R4a, R87a | 12 |
| `adapter` | Adapter › A2 "Entry actions" | frame: R50; planning: R6, R80a | 3 |
| `adapter` | `routing.close-with-a-trace` › "The trace table" | planning: R776, R990 | 2 |
| `adapter` | `routing.entry-action` › "Admission is the action's" | frame: R73, R372b, R376b, R2163, R2172, R2173 | 6 |
| `adapter` | `routing.entry-action` › "Direction that is also an approval" | planning: R802c | 1 |
| `adapter` | `routing.entry-action` › "Entry is not progress" | change: R4e; complete: R4d; execute: R4d; frame: R47, R74, R1921, R1953b, R2164, R2169*, R2170, R2174; planning: R2e; review: R4d, R87d | 14 |
| `adapter` | `routing.entry-action` › "Latest admitted action" | frame: R48 | 1 |
| `adapter` | `routing.entry-action` › "Not owner entries" | change: R9b, R79c*; planning: R78c | 3 |
| `adapter` | `routing.entry-action` › "Nothing starts itself" | change: R352; frame: R832, R929, R972, R1061, R1142, R1263, R1414, R1487, R1616; planning: R374, R1163 | 12 |
| `adapter` | `routing.entry-action` › "Owner-requested review" | frame: R1723; planning: R112a, R974; review: R4f, R183b, R295a*, R301a, R401, R554b | 9 |
| `adapter` | `routing.entry-action` › "Separate requests" | change: R97a, R118a | 2 |
| `adapter` | `routing.entry-action` › "Unclear position" | frame: R75, R2171 | 2 |
| `adapter` | `routing.entry-action` › "Wrong action for the state" | execute: R16b; frame: R1745b; planning: R799b; review: R8c, R91b, R208, R423b, R588a | 8 |
| `adapter` | `routing.feedback` › "A specific revision" | change: R377; frame: R1439 | 2 |
| `adapter` | `routing.feedback` › "An open line" | frame: R1740b*, R1895*, R2004b, R2182; planning: R111, R146a, R946 | 7 |
| `adapter` | `routing.feedback` › "During execution" | execute: R64b, R64d*, R115a, R147 | 4 |
| `adapter` | `routing.feedback` › "No authority" | change: R29b, R91b; frame: R51, R1997* | 4 |
| `adapter` | `routing.feedback` › "Reopening a decision" | planning: R410 | 1 |
| `adapter` | `routing.focus` › "A label, not authority" | frame: R375a, R1925, R1926, R1933, R1955a, R2028b, R2185, R2208 | 8 |
| `adapter` | `routing.focus` › "Admission at each action start" | change: R13b; complete: R13b; execute: R32b; frame: R1747b, R1755b*, R1817a*, R1962a; planning: R8b, R83b, R84e; review: R12b, R107b, R425b, R563b | 14 |
| `adapter` | `routing.focus` › "One label" | frame: R2162 | 1 |
| `adapter` | `routing.focus` › "Switches" | frame: R60, R374a, R1930, R1950, R1951, R1952, R2027, R2165, R2187, R2198, R2200, R2201, R2202, R2203, R2204 | 15 |
| `adapter` | `routing.follow-up-outcomes` › "At the close" | complete: R140; planning: R155b | 2 |
| `adapter` | `routing.owner-messages` › "Answers" | frame: R126, R358, R366, R1731, R1937, R1960b; review: R409 | 7 |
| `adapter` | `routing.owner-messages` › "Classify once" | frame: R365, R368, R371, R372a, R1893, R1924, R2003, R2181* | 8 |
| `adapter` | `routing.owner-messages` › "Every message" | change: R5; complete: R5; execute: R5; frame: R4, R1936, R2154, R2180; planning: R3, R83c, R1144; review: R5, R88 | 12 |
| `adapter` | `routing.owner-messages` › "No authority from form" | frame: R55 | 1 |
| `adapter` | `routing.owner-messages` › "Questions" | frame: R367, R2004a, R2183, R2215 | 4 |
| `adapter` | `routing.owner-messages` › "Stops and restrictions" | frame: R2184; planning: R2f | 2 |
| `adapter` | `routing.owner-messages` › "Unclear intent" | frame: R125, R355a, R360, R364a, R373, R2166 | 6 |
| `adapter` | `routing.primary-idea-first` › "Outside a sequence" | planning: R37, R808, R857, R860 | 4 |
| `adapter` | `routing.primary-idea-first` › "Primary idea first" | change: R130a | 1 |
| `adapter` | `routing.primary-idea-first` › "Reading related ideas" | planning: R35a, R39a, R132a, R738, R739, R740, R742, R750, R751, R778, R807a, R809, R924a, R948, R989, R991, R1052, R1054 | 18 |
| `adapter` | `routing.primary-idea-first` › "The other sides" | planning: R39c | 1 |
| `adapter` | `routing.primary-idea-first` › "Unclear primary" | planning: R36, R192, R748, R749, R856, R1053 | 6 |
| `adapter` | `routing.primary-idea-first` › "Using another idea's substance" | complete: R74b, R290*; planning: R775, R777, R779a, R862, R1011, R1055, R1086 | 9 |
| `adapter` | `routing.target` | change: R346* | 1 |
| `adapter` | `routing.target` › "Before creating a target" | change: R61a; frame: R174a, R409*, R452a, R455a, R457a, R1940, R2230, R2234; planning: R60a, R128, R222, R1077, R1079 | 14 |
| `adapter` | `routing.target` › "Evidence on demand" | frame: R359, R370, R393*, R2186 | 4 |
| `adapter` | `routing.target` › "Existing target first" | frame: R916*; planning: R189, R316 | 3 |
| `adapter` | `routing.target` › "From the owner's direction" | frame: R44; review: R553*, R592* | 3 |
| `adapter` | `routing.target` › "One target" | frame: R1878*; planning: R35c; review: R576* | 3 |
| `adapter` | `routing.target` › "Overlapping targets" | change: R14b*; execute: R33b*, R51*; review: R13*, R93b*, R108*, R599* | 7 |
| `adapter` | `routing.target` › "Resolving a reference" | change: R355, R359, R360, R361, R362, R363, R364, R365, R366, R367, R368; frame: R975, R978, R979, R980, R981, R982, R983, R984, R985, R986, R987, R1145, R1148, R1149, R1150, R1151, R1152, R1266, R1269, R1270, R1271, R1272, R1273, R1274, R1417, R1421, R1422, R1423, R1424, R1425, R1426, R1427, R1428, R1429, R1430, R1491, R1494, R1495, R1496, R1497, R1498, R1499, R1620, R1623, R1624, R1625, R1626, R1627, R1628, R1706 | 61 |
| `adapter` | `routing.target` › "Strategy" | planning: R190, R695 | 2 |
| `adapter` | `routing.target` › "The repository" | planning: R183, R185, R186, R707, R709, R710, R711, R712, R721*, R1059 | 10 |
| `adapter` | `routing.working-mode` | frame: R71, R376a, R378, R2153a, R2205 | 5 |
| `adapter` | `routing.working-mode` › "DIRECT" | frame: R39, R79, R80, R1929, R1953a | 5 |
| `adapter` | `routing.working-mode` › "Four modes" | frame: R34, R35, R36, R37, R1875, R1918, R1922, R2161 | 8 |
| `adapter` | `routing.working-mode` › "OPERATE" | frame: R77, R1898 | 2 |
| `adapter` | `routing.working-mode` › "Protected meaning" | frame: R33 | 1 |
| `adapter` | `routing.working-mode` › "Questions keep the mode" | frame: R2175; review: R9b, R92b | 3 |
| `adapter` | `routing.working-mode` › "READ-ONLY" | frame: R7b, R83, R357 | 3 |
| `adapter` | `routing.working-mode` › "Recommend GOVERNED" | frame: R38, R2028a, R2216 | 3 |
| `adapter` | `routing.working-mode` › "Safeguards remain" | frame: R81, R2199a | 2 |
| `adapter` | preamble `follow-ups` › "Excluded work" | planning: R129e, R598b, R649b, R669, R988 | 5 |
| `adapter` | preamble `follow-ups` › "Outside GOVERNED" | planning: R466 | 1 |
| `governance-today` | the row's v1 source (the generated OpenSpec skill keeps the text); helper `openspec-preflight` | change: R353; frame: R833, R930, R973, R1062, R1143, R1264, R1415, R1488, R1617; planning: R1164 | 11 |
| `governance-today` | the row's v1 source (v1's layout of its Governance text); in the drafts each `routing.*` rule states its meaning once | frame: R1876, R1919, R1927*, R2195 | 4 |
| `governance-today` | the row's v1 source; at cutover: `routing.focus` › "A label, not authority" | frame: R53, R56, R57 | 3 |
| `governance-today` | the row's v1 source; at cutover: `routing.focus` › "Admission at each action start" | frame: R69 | 1 |
| `governance-today` | the row's v1 source; at cutover: `routing.focus` › "No label" | frame: R354 | 1 |
| `governance-today` | the row's v1 source; at cutover: `routing.focus` › "Static rules" | frame: R363a | 1 |
| `governance-today` | the row's v1 source; at cutover: `routing.focus` › "Switches" | frame: R351*, R356, R369 | 3 |
| `governance-today` | the row's v1 source; at cutover: `routing.target` › "Evidence on demand" | frame: R340, R341 | 2 |
| `governance-today` | the row's v1 source; at cutover: `routing.working-mode` | frame: R349* | 1 |
| `governance-today` | the row's v1 source; at cutover: command `session-label` | frame: R41, R54, R97a, R352*, R361* | 5 |
| `governance-today` | the row's v1 source; design: A6b | frame: R9b, R274, R2311b, R2311c, R2311h, R2314, R2316, R2317, R2319, R2320, R2324, R2344*, R2344b, R2352*, R2352b, R2359, R2360, R2361, R2362, R2376b, R2379b; planning: R982, R985; drift: DR2, DR3, DR4, DR5, DR6, DR7, DR8, DR9, DR10; drift-register: REG1, REG2 | 34 |
| `governance-today` | v1: `.agents/skills/osgk-plan-review/SKILL.md#Preflight ¶1`; v1 only: the Governance Qualification report has no successor; at cutover admission is the action command's (drafts/routing.md › `routing.focus` › "Admission at each action start") | review: R51e | 1 |
| `superseded` | owner 2026-11-15, "No per-message hook"; replaced by `routing.focus` › "No label" | frame: R5b; drift: DR1 | 2 |
| `superseded` | owner 2026-11-15, "No per-message hook"; replaced by `routing.focus` › "Static rules" | frame: R5a, R380*, R384a, R387a, R1920*; drift: DR11 | 6 |

Three rows' locators also name a second place (audit AR-9). Each stays in its group above:

- frame R2153a (`routing.working-mode`): its first clause, "GOVERNED resumes the admitted current workflow", is `routing.entry-action` › "Entry is not progress".
- complete R74b (`routing.primary-idea-first` › "Using another idea's substance"): its used-packet drift check before integration is `framework.md` › `open-items`, the lines the command derives by comparing each entry the action reads, at its recorded base commit, with that entry now.
- frame R2361 (the row's v1 source; design: A6b): the requirement it cites was removed after `64424a6f`. Its locator now names the requirement that replaced it, "Every session launches through the helper" (DR2).

## Note-only rows

The collection script listed 36 rows that name `routing-layer:` only in their Note. Each was read against its ledger Destination. None is held: each Destination stands, and the routing part the Note names is placed above (the rows marked `*`).

| Ledger | Rows | Destination that stands | Routing part |
|---|---|---|---|
| change | R14b | `preamble:open-items` | overlap with another target: `routing.target`, "Overlapping targets" |
| change | R79c | `action:review.dispose/route:correct-plan` | a correction is not an owner entry: `routing.entry-action`, "Not owner entries" |
| change | R346 | `out-of-scope:no duty` | a heading row; the frame rows its Note carries are placed in the frame table |
| complete | R290 | `superseded:M2` | another idea's substance: `routing.primary-idea-first` |
| execute | R33b, R51 | `action:change.execute/step:are-the-tasks-done`, `command:admission` | overlap: `routing.target`, "Overlapping targets" |
| execute | R64d | `action:change.execute/step:are-the-tasks-done` | plan-changing input during execution: `routing.feedback`, "During execution" |
| frame | R349, R351, R352, R361 | `left-to:kit-mechanics` | v1's confirm-frame actions; at cutover `routing.working-mode`, `routing.focus`, `session-label` |
| frame | R380, R1920 | `left-to:kit-mechanics` | the reminder and the per-message context: superseded, `routing.focus`, "Static rules" |
| frame | R393, R409 | `left-to:kit-mechanics`, `command:target-creation-check` | `routing.target`, "Evidence on demand" and "Before creating a target" |
| frame | R916 | `action:change.propose/step:write-meaning/blocked` | continue or rename: `routing.target`, "Existing target first" |
| frame | R1740b, R1895, R1997 | `rule:review.correction-routing` | owner feedback: `routing.feedback` |
| frame | R1755b, R1817a | `preamble:blocked-route` | a failed admission: `routing.focus`, "Admission at each action start" |
| frame | R1878 | `rule:planning.unique-meaning` | one target per action: `routing.target`, "One target" |
| frame | R1927, R2169, R2181 | `left-to:kit-mechanics` | v1's layout; `routing.entry-action`, "Entry is not progress"; `routing.owner-messages`, "Classify once" |
| frame | R2344, R2352 | `out-of-scope:split` | the Roadmap Develop and Improvement Capture launch: design A6b |
| planning | R721 | `superseded:M10` | a target in the wrong repository: `routing.target`, "The repository" |
| review | R13, R93b, R108, R599 | `action:review.planning/step:read-plan`, `command:admission`, `action:review.delivery/step:read-delivery`, `action:review.planning/step:read-plan` | overlap: `routing.target`, "Overlapping targets" |
| review | R295a | `action:change.execute/route:tasks-done` | `routing.entry-action`, "Owner-requested review" |
| review | R553, R576, R592 | `out-of-scope:no duty` (two), `command:admission` | the review's target: `routing.target` |

## Stale rows and drift

Step 1 (`conversion/routing/drift.md`) found 12 held rows whose cited text changed, all in the frame ledger, and 11 new routing statements (`DR1` to `DR11`).

| Stale rows | Current text | Placement |
|---|---|---|
| R5a, R5b | `DR1` | `superseded`: the per-message hook |
| R9b, R274, R2311c, R2324, R2361 | `DR2` (every session through the helper; no direct run) | `governance-today`; design: A6b |
| R2311h, R2316, R2362 | `DR4` (one approval table) | `governance-today`; design: A6b |
| R2320 | the same duty in a shorter sentence | `governance-today`; design: A6b |
| R2359 | the source at `2a15af7a` (the default-workspace sentence) | `governance-today`; design: A6b |

`DR2` to `DR10` are launch and session statements and are `governance-today` with "design: A6b". `DR1` and `DR11` concern the per-message projection and are `superseded`. The drift register's one row names `routing-layer` twice; the two mentions are rows `REG1` and `REG2` of `held-rows.md`, both `governance-today` with "design: A6b". The register itself is not edited.

## Held amendment items for A4b (exact text)

Changes to adopted items of `framework.md` and to items other drafts carry. S1 edits none of them (design D5.3, RF7). "Where" names the item and the element; A4b merges each.

- **H-R1 · action `idea.intent` (`framework.md`).** The changed elements are drafted in `drafts/routing.md`, "idea.intent".
  - Purpose: "Approve it, write it as the intent entry, and send it to research." becomes "Approve it, write it as the intent entry, and send it to research or leave it at its intent for now."
  - Step `approve-and-pursue-now`, Options: "approve and pursue now / revise / route elsewhere" becomes "approve and pursue now / approve and leave for now / revise / route elsewhere / withdraw".
  - Step `approve-and-pursue-now`, text, after "Answers to discovery questions, interest, deferral or agreement to revisit are not approval.": add "The owner may approve the entry and leave the idea at its intent for now: the entry is written and committed exactly as for pursuing it, and the action ends there."
  - Step `approve-and-pursue-now`, text: "How a split is stated and carried to the other idea is the routing layer's." becomes "A split is carried as `routing.primary-idea-first` says: each side is a follow-up to the idea it affects. For an idea that already has committed records, the two escapes close it: route elsewhere, when another idea takes or replaces its content, and withdraw. Either needs the trace table of `routing.close-with-a-trace`, shown here with every cell filled, and an outcome for every open follow-up. When the idea has open follow-ups, the stop lists them with its question, each with a recommended outcome or 'leave open' (`routing.follow-up-outcomes`, 'Before the close')."
  - Step `approve-and-pursue-now`, Ref: add rules `routing.close-with-a-trace`, `routing.follow-up-outcomes`.
  - Step `approve-and-pursue-now`, Ask: after "including its open questions and which are deferred," add "or approve it and leave the idea at its intent for now,". At the end of the Ask, add "; and settle the idea's open follow-ups, each shown with its recommendation".
  - Step `record-evidence`: "is committed with the intent by either route" becomes "is committed with the intent by the pursue now route or the left for now route".
  - Routes: add **left for now** and **withdraw**, and the Information line of **route elsewhere**, exactly as drafted.
  - Notes: "the pursue now route commits the written intent and any supplied report;" becomes "the pursue now route and the left for now route (owner, 2026-11-15) each commit the written intent and any supplied report, and left for now ends there and writes no state;". "how a split is stated and carried to the other idea, and routing for every overlap scenario, are roadmap item A6's to design;" becomes "a split and every overlap scenario follow `routing.primary-idea-first` and `routing.close-with-a-trace`;". "the route commits nothing, and the routing layer takes it from there" becomes "the route commits nothing then, and `routing.primary-idea-first` takes it from there". Add: "A route elsewhere that writes the disposition has nothing left to route, because the other target already holds the content: routing reports the close, names that target and the commit, and enters no action."
- **H-R2 · preamble `open-items` (`framework.md`).**
  - Statement, first paragraph: "any blocker that stopped this action;" becomes "any blocker that stopped this action; the follow-up lines other targets sent to this idea;".
  - Statement, third paragraph, after "It applies only the lines routed here and never assesses, disposes or confirms them again.": add "A line another target sent is the exception: it is input, which the action takes up or leaves open as below."
  - Statement: add the two paragraphs "Lines from another target." and "What the action does with one." exactly as drafted.
- **H-R3 · information `idea-ledger` (`framework.md`; the whole item as `drafts/review.md` carries it).**
  - Definition: "and dispositions (withdrawn, became, absorbed, realized)" becomes "dispositions (withdrawn, became, absorbed, superseded, realized) and follow-ups".
  - Write rules: "A disposition entry (withdrawn, became, absorbed, realized)" becomes "A disposition entry (withdrawn, became, absorbed, superseded, realized)"; "\"became\" and \"absorbed\" name the target" becomes "\"became\", \"absorbed\" and \"superseded\" name the target"; "the disposition's `outcome` is one of withdrawn, became, absorbed, realized" gains "superseded".
  - Write rules: add the passages "Follow-up entry." and "Disposition entry, added." exactly as drafted.
  - Entries: add **follow-up** as drafted (Write append; Template `templates/idea-ledger/follow-up.md`; Properties destination, evidence, from, of, outcome).
- **H-R4 · information `change-ledger` (`framework.md`; the whole item as `drafts/complete.md` carries it) and the follow-up templates.**
  - Definition: "reviews (one entry per action run, with a line per reviewed step and per incoming finding), evidence, acceptance and completion" becomes "reviews (…), evidence, follow-ups, acceptance and completion".
  - Write rules: add "Follow-up entry." exactly as drafted. In "Completion entry.", after "and each success measure of the intent, confirmed with what confirmed it, or pending with what real use will show and when it is read, `pending` naming the pending measures or none": add "; and every open follow-up of the change with its outcome, for one sent to its target the destination idea and the link to the line's evidence".
  - Entries: add **follow-up** as drafted (Write append; Template `templates/change-ledger/follow-up.md`; Properties destination, evidence, of, outcome).
  - New templates `templates/idea-ledger/follow-up.md` and `templates/change-ledger/follow-up.md`: the record header, then the block drafted under "Information" (the change ledger's has no `from` line, and its `outcome` line is `none | started`).
  - Template `templates/change-ledger/completion.md` (drafted by A1c): add a section "## Follow-ups" with the instruction line "Each open follow-up of the change with its outcome: start after closing; sent to its target (the idea, and the link to its evidence here); dropped, with the owner's words. 'none' when there were none."
- **H-R5 · template `templates/idea-ledger/disposition.md` (K).** The property line "outcome: withdrawn | became | absorbed | realized" becomes "outcome: withdrawn | became | absorbed | superseded | realized"; "target: none | <kind> <name> @ <commit>" stands, and superseded names the replacing idea or ideas. Add the sections "## Trace" and "## Other open items" exactly as drafted under `routing.close-with-a-trace`. "## Trace" carries the instruction "withdrawn, absorbed, superseded: required, with no empty cell. became, realized: not applicable." "## Other open items" is required for every outcome, with "none" when there are none, as its drafted instruction line says. In the template's comment, "by the routing layer when another target absorbs the idea (absorbed)" becomes "by the route elsewhere route of the idea's own action when another target has taken its content (absorbed, superseded)".
- **H-R6 · action `change.propose` (`framework.md`).**
  - Step `approve-meaning`, text (the step has only its question): add "Either escape closes the idea when it is taken with the trace table of `routing.close-with-a-trace` complete, shown here with every cell filled, and an outcome for every open follow-up. A route elsewhere taken before the other target has the content writes no disposition: the closing comes back as a follow-up addressed to this idea. When the idea has open follow-ups, the stop lists them with its question, each with one recommended outcome, send to its target by default (`routing.follow-up-outcomes`). When approving closes the idea, with the disposition became, every open item of the idea (a follow-up, a line another target sent, an open review line) needs an outcome with that answer, and none is left open ('At the close'). When the idea stays open, as an idea with a sequence does until the sequence is realized, a line may be left open ('Before the close')."
  - Step `approve-meaning`, Ask: add at the end "; and settle the idea's open follow-ups, each shown with its recommended outcome".
  - Step `approve-meaning`, Ref: add rules `routing.close-with-a-trace`, `routing.follow-up-outcomes`.
  - Route **meaning written**, Information: "disposition entry (outcome became: the new change and the commit that created it; the records stay on the `ideas` branch and the change links back)" gains ", with the outcome of every open item of the idea". Add the line "writes `idea-ledger` (the destination idea's): follow-up entry (received), one for each of the idea's follow-ups sent to an existing idea: the line, this idea in `from`, and the link to its evidence".
  - Route **route elsewhere**, Information: add "writes `idea-ledger`: disposition entry (absorbed or superseded: the target and the commit that took the content), with the trace table and the outcome of every other open item, when the table is complete".
  - Route **withdraw**, Information: "(outcome withdrawn: why the objective or its solutions are unjustified, and what was learned; no change folder is created)" gains ", with the trace table and the outcome of every other open item".
  - Notes: "the route passes the intent and research as evidence and the routing layer qualifies the target and writes the absorbed disposition" becomes "the route passes the intent and research as evidence, `routing.primary-idea-first` enters the existing target's action, and this idea is closed as absorbed, with its trace, once that target has committed what it took". Add: "A route elsewhere that writes the disposition has nothing left to route: routing reports the close, names the target and the commit, and enters no action."
- **H-R7 · `change.complete` › `owner-acceptance` (`drafts/complete.md`).** Not edited by S1: design D5.5 limits the edit to `record-completion` and the closing message.
  - Text: add "**Open follow-ups:** With the same ask, present the change's open follow-ups, each with one recommended outcome, send to its target by default (`routing.follow-up-outcomes`). One yes takes every recommendation; the owner may answer any of them differently, and a drop is recorded only on the owner's yes, in their words."
  - Ask: add "; and settle the open follow-ups, each shown with its recommended outcome".
  - Ref: add rule `routing.follow-up-outcomes`.
  - Text, "**Last item of a sequence:**": add "With the realized question, present the open items of the sequence's idea (a follow-up, a line another target sent, an open review line), each with one recommended outcome. A yes to realized closes the idea, so it needs an outcome for each."
  - Text, "**Routed owner questions:**": add to the list "; or the outcome of a follow-up first written after `ready-to-archive`".
  - Text, "**The acceptance entry:**": add at the end ", and the owner's answer for each open follow-up".
- **H-R8 · `change.complete`, other elements (`drafts/complete.md`).**
  - Purpose: add at the end "After the archive, offer the follow-ups as numbered next steps."
  - Step `ready-to-archive`, text: add "**The follow-ups:** every follow-up of the change has an outcome." Blocked if: add "a follow-up of the change without an outcome".
  - Step `record-completion`, Ref: add rule `routing.follow-up-outcomes`. Blocked if: add "a follow-up of the change without an outcome, first written after `ready-to-archive`".
  - Route **blocked**, Decided by: add `record-completion`. Information: the list of stop kinds after the archive gains "a follow-up without an outcome".
  - Route **archived**, Information: add "writes `idea-ledger`: follow-up entry (received), one for each follow-up sent to an existing idea: the line, this change in `from`, and the link to its evidence at the change's archive location". "writes `idea-ledger`: disposition entry (realized), when the owner confirms the sequence's objective is realized" gains ", with the outcome of every open item of the idea; a line of the idea sent to an existing idea is written there as a follow-up entry (received)".
- **H-R9 · the worker returns.**
  - `execute.worker`, route **return**, Information (`drafts/execute.md`): "drafts `change-ledger`: evidence entries, each with its outcome: done, partly done, or blocked" gains a second line "drafts `change-ledger`: follow-up entries, one for each thing noticed that belongs to another target, in the follow-up line format; change.execute writes them".
  - `research.execute`, route **return**, Information (`framework.md`): add the line "drafts `idea-ledger`: follow-up entries, one for each thing noticed that belongs to another target, in the follow-up line format; idea.research writes them".
  - `review.worker` (`drafts/review.md`) needs no line: a finding that belongs to another target returns as a finding, and the reviewing action or `review.dispose` writes the follow-up (H-R10).
- **H-R10 · the three carriers of "elsewhere" (design-review gap 5).**
  - `review.dispose` › `verify-each-finding` (`drafts/review.md`, line 214 at base `2a15af7a`): "a separate valuable outcome is rejected here with its reason and becomes a new idea through the owner;" becomes "a separate valuable outcome is rejected here with its reason and written as a follow-up in this target's ledger, addressed to a new or an existing idea (preamble `follow-ups`);".
  - `review.dispose` › `correction-reach` (`drafts/review.md`, line 218 at base; the adopted card's sentence at `framework.md` line 865 reads "fix this idea's own side here and leave the other target to its own governed path"): "fix this change's own side here and leave the other target to its own path." becomes "fix this change's own side here, and write what the other target needs as a follow-up addressed to it; the other target changes only through its own action."
  - Rule `build.coding`, "Cleanup and unrelated edits." (`framework.md`, line 1632 at base): "unrelated pre-existing cleanup is follow-up unless in scope" becomes "unrelated pre-existing cleanup is written as a follow-up (preamble `follow-ups`) unless in scope".
- **H-R11 · the label in adopted text (`framework.md`).**
  - Helper `admission`, Definition: "It checks that the current frame admits the action and the write (the target, the owner-authorized entry and the authority they rest on), reading the records; no stored mode, and no entry merely naming the action, supplies admission, and a frame entry grants no effect beyond the action's own definition." becomes "It checks that the records admit the action and the write for the target the action is run for (the target, the owner's direction to enter and the approvals they rest on); no session label, and no entry merely naming the action, supplies admission, and a label grants no effect beyond the action's own definition. When admission passes, the action command writes the session label (`session-label`) and renders the action with the always-on rules."
  - Preamble `record-header`, Statement: "the working mode and the target are the routing layer's" becomes "the working mode and the target are the session label's (`session-label`)".
- **H-R12 · the four adopted `routing.*` rules and the new items (`framework.md`).** `routing.owner-messages`, `routing.working-mode`, `routing.target` and `routing.entry-action` are replaced whole by the drafted items. The new rules, the preamble topic `follow-ups` (placed after `open-items`) and the command `session-label` are added. `routing.focus-reminder` is added only if it is marked adopted. The names `governance.routing` and `feedback.routing` in adopted routes and rules stay as they are; the draft's opening says what each means.
- **H-R13 · schema §5 (`K/schema/action-schema.md`).** One sentence for the standing record, for A4b and C1 to place: "A follow-up entry is a conditional record of every action, stated once in the preamble (`follow-ups`) and not listed in each action's Records, as the blocker entry is; a terminal route commits the follow-up entries the action drafted, and its command writes each line sent at the action's approval stop to the destination idea's ledger."
- **H-R14 · action `idea.propose-sequence` (`framework.md`).** Added by R1 for audit AR-1.
  - Step `approve-sequence`, text: add "When the idea has open follow-ups, the stop lists them with its question, each with a recommended outcome or 'leave open' (`routing.follow-up-outcomes`, 'Before the close')."
  - Step `approve-sequence`, Ref: add rule `routing.follow-up-outcomes`.
  - Step `approve-sequence`, Ask: add at the end "; and settle the idea's open follow-ups, each shown with its recommendation".

## Held items for A6b and A4b

- **H-A6b-1 · the session for *start now*.** The outcome needs a fresh planner session for the destination, with the follow-up line as its input, found later from the idea's commits. Starting it is A6b's design ("a new session from a follow-up"). Until then today's helper starts it as an owner-requested session (v1: `.openspec-kit/standards/harness-workspaces.md#Owner-approved session launch`). `drafts/routing.md` fixes only what A6a owns: the outcome's name, that the line is the input, and the `follow-up` entry that records it.
- **H-A6b-2 · where the label is stored and shown.** `session-label` defines the label's lines and who writes them. Reading and writing it in a harness is the harness adapter's (A6b). The file `.osgk-session-label` is a stand-in for the live check only.
- **H-A6b-4 · design-review gap 2: `Context: same` once Execute runs fresh.** `review.delivery` and `review.dispose` are `same` in `drafts/review.md`, and schema §6a defines `same` as the invoking session. A6b rewords `same` as "the session of this action's profile for this target". Nothing in `drafts/routing.md` depends on the wording.
- **H-A6b-5 · design-review gap 7: where an executor's owner question is asked.** `drafts/execute.md` says the owner sees it at `review.dispose`'s stop, which stops only at the round limit. A6b settles it with the rule that a blocked return carries the question word for word and the planner's stop quotes it. `routing.owner-messages`, "Answers", already returns the owner's reply to the step that asked.
- **H-A6b-6 · design-review gap 8: "no relay agent" against "one session".** The owner's 2026-11-15 direction (one owner-facing session per target; questions come through the planner) sets aside the proposed "No relay agent" line of `K/docs/infrastructure-requirements.md` and the 2026-10-18 control interface until after cutover. A6b records it in its design; the inbox is the owner-configured-models roadmap's item 5.
- **H-A4b-1 · design-review gap 3: `drafts/execute.md` and the owner's Q7 answer differ.** The draft still says Context `same` and Profile `planner` for `change.execute`; the owner's Q7 answer, as changed on 2026-11-15 (one fresh executor at the plan's highest level), is recorded only in `drafts/execute.mapping.md`. A4b applies it to the draft when it adopts.
- **H-A4b-2 · design-review gap 10: the `worker` profile text is behind Q7.** `framework.md`'s `worker` profile names fixed pairs and no executor levels. A4b applies the Q7 decision to the profile, to the execute mapping's H-K12 and to C1's input together.
- **H-A4b-3 · live proof of the DIRECT wording.** On the full live-check rule set, the DIRECT probe of this change's 3r2 (`openspec/changes/design-routing-follow-ups-and-focus/live-check/results.md`) wrote the label in its own step but gave no say-back before the edit in 6 of 6 runs, with and without the reserve reminder. A4b adopts `routing.working-mode` › DIRECT as the owner answers for-owner Q10, and proves that wording live in the adopted rule set before cutover.
- **H-A4b-4 · the label re-read.** In the same 6 runs the agent did not read the label again before rewriting it (`routing.focus` › "Check before acting"); the switch and unlabelled runs did. A4b, with A6b's design of `session-label`, makes the write show the label it replaces, so the comparison happens in the write itself, and proves it live.
- **H-A6b-3 · the 34 launch and session rows.** The rows placed `governance-today` with "design: A6b" (frame 21, planning 2, `DR2` to `DR10`, `REG1` and `REG2`) are A6b's baseline. `REG1` and `REG2` restate frame rows already counted among the 21.

## The edit to `drafts/complete.md` (design D5.5)

Two passages changed, and nothing else: no step, route, record, field or Ref.

| Element | Change | Carries |
|---|---|---|
| step `record-completion`, text | one paragraph added after "… are the command's report and the verified refs.": the entry lists every open follow-up with its outcome; the outcome is the owner's answer to the list asked with the acceptance, with send to its target as the default; `ready-to-archive` has checked the list before anything was written; a follow-up first written after that check takes the blocked route, and its outcome is asked at the acceptance stop on re-entry (changed by R1 for audit AR-3: the earlier sentence "Nothing is archived while a follow-up lacks an outcome" could not hold at this step, which runs after `archive-change`) | `routing.follow-up-outcomes`, "The closing rule" and "At the close" |
| Notes, the report after `integrate` returns (the closing message) | three sentences added: the follow-ups numbered, next steps first; the owner's reply is an ordinary owner message | `routing.follow-up-outcomes`, "At the close" |

What the edit cannot carry is held: the list in the acceptance ask (H-R7), the guard before the archive, the blocked cause of `record-completion`, the Ref and the route's write to the destination idea (H-R8), and the completion entry's sentence and template (H-R4). `node bin/check-mapping.mjs complete` gives the same output before and after the edit.

## Departures

- **D1. No related-ideas action.** The published roadmap text of A6a says "one small planner action, entered from routing", with one approved list of operations. The owner replaced it on 2026-11-15 (confirmed meaning, outcome 5): two rules, `routing.primary-idea-first` and `routing.close-with-a-trace`, and no action. The roadmap text is reconciled at completion. Knock-on: the "other side" of every operation is a follow-up, so related ideas use the same carrier as everything else.
- **D2. An idea is closed by its own action's escapes.** The adopted text has the routing layer write the absorbed disposition, and `idea.intent`'s withdraw record nothing. With no routing action and only route commands committing, the escape routes of `idea.intent` and `change.propose` write the disposition, with the trace, when the idea has records. `idea.intent` gains a `withdraw` end route for that case (H-R1). For-owner Q1.
- **D3. The label has no provenance field.** The confirmed meaning lists the label's fields; provenance is not one. The owner's words stay where the adopted design keeps them, in each entry's header (`record-header`), and `routing.focus` says the label is not authority. The three provenance rows (frame R53, R56, R57) are `governance-today` until cutover. For-owner Q2.
- **D4. The close asks at the acceptance stop.** The confirmed meaning puts the follow-up list in `record-completion` and the closing message. An act step cannot ask, and the list must be answered before the archive, so the ask joins the acceptance stop (H-R7) and `record-completion` records the answers. The guard that keeps the closing rule is `ready-to-archive`'s (H-R8), before anything is written. A follow-up first written after that guard cannot have an outcome before the archive step has run: it takes the blocked route, the change stays unintegrated, and the outcome is asked on re-entry (audit AR-3; for-owner note N8). For-owner Q3.
- **D5. No `after-cutover` row.** No held row's duty waits for the escalation ladder, the inbox, Pi-native session creation, the session graph or the review tuning. Launch and session rows are A6b's, which the design places `governance-today`.
- **D6. `superseded` is a fifth closing outcome of the idea ledger.** The confirmed meaning names absorbed, withdrawn and superseded; the adopted ledger has withdrawn, became, absorbed and realized. `superseded` is added (H-R3, H-R5). For-owner Q4.
- **D7. A new idea from a sent follow-up is created after the close.** `change.complete` cannot run `idea.intent` inside itself. The outcome is decided before the archive; the idea is created as the first step after it, in the same session, and the closing message lists it first. For-owner Q5.
- **D8. Outcomes are recorded in a later entry, never on the line.** Ledgers are append-only, so a follow-up entry is never edited. An outcome given before the close is its own short `follow-up` entry naming the line in `of`. An outcome given at the close is in the completion or disposition entry. A follow-up the target wrote is open while neither holds an outcome for it. A line another target sent is open until a review entry's line records it applied or overtaken, or the disposition entry gives it an outcome (audit AR-5: one definition, used by `open-items` and the ledger alike).
- **D9. `routing.feedback` is a rule of its own.** The adopted `routing.owner-messages` sends feedback to `feedback.routing`, which no item defined. The new rule is that item, and it is adapter item A3.
- **D10. An idea's follow-ups can be settled before its close.** The confirmed meaning has the agent list open follow-ups at the close. S1 drafted the close as the only moment. An idea with a sequence can stay open for months, and the other side of a merge is a follow-up in the primary idea, so the absorbed idea would stay open with duplicate content (audit AR-1). The approval stop of each action on an idea now lists the idea's open follow-ups, and a line sent there is written to its destination by that action's route. A change's follow-ups still wait for its close, because their evidence link is to the archived change. For-owner Q7.

## Confirmed meaning, part by part

| Outcome part | Where it is drafted |
|---|---|
| 1. Routing: every held row placed; the `routing.*` rules final | `held-rows.md` (433 rows, none empty); the five routing rules; Adapter A1 to A7 |
| 2. Follow-ups: line format, ledger entry, no approval, raised by the agent with "later or now?", workers' returns, outside GOVERNED | preamble `follow-ups`; Information (`follow-up` entry); H-R4, H-R9 |
| 3. `idea.intent` "approve and leave for now" | `idea.intent`, route **left for now**; H-R1 |
| 4. Follow-up outcomes and the closing rule | `routing.follow-up-outcomes`; preamble `open-items`; the `drafts/complete.md` edit; H-R2, H-R5 to H-R8, H-R14 |
| 5. Related ideas: primary idea first; close with a trace | `routing.primary-idea-first`; `routing.close-with-a-trace` with the trace table; H-R1, H-R5, H-R6 |
| 6. Focus without a hook; the label; the reserve reminder | `routing.focus`; `session-label`; `routing.focus-reminder` (held in reserve); `routing.working-mode` |
| 7. Design-review gaps 1, 4, 5, 6, 9 | "Design-review gap settlements" below |

## Design-review gap settlements

The gaps are section 3 of `roadmaps/action-framework-conversion/evidence/2026-11-15-simplest-design-review.md`. A6a settles items 1, 4, 5, 6 and 9. Items 2, 7 and 8 are A6b's and items 3 and 10 are A4b's (held above).

| Gap | Settlement | Locator |
|---|---|---|
| 1. Planning lead: three texts disagree, and one cite is broken | **Superseded, as `roadmap-as-idea.md` says.** There is no planning lead and no lead notes. A planner session that meets several ideas applies `routing.primary-idea-first`; it holds no role and stores no relationships. The three texts: the roadmap's A6 input line now reads "`workspace/docs/planning-lead.md` for its reasoning only (it is superseded)" (already corrected in the published roadmap, item A6a, Inputs); `workspace/docs/planning-lead.md` is marked superseded and kept for its reasoning; `K/docs/roadmap-as-idea.md` §1 and §7 remove the role. The broken cite is fixed: lines 5 and 126 of `K/docs/roadmap-as-idea.md` now name `../../roadmaps/action-framework-conversion/workspace/docs/planning-lead.md` | `drafts/routing.md` › `routing.primary-idea-first` › "Primary idea first"; `K/docs/roadmap-as-idea.md` lines 5 and 126 |
| 4. `idea.intent` promises capture and has no route for it | **The route `left for now`.** "Approve and leave for now" commits the intent and any supplied report and ends; no parked state | `drafts/routing.md` › `idea.intent`, route **left for now**; H-R1 |
| 5. Things sent "elsewhere" have no carrier | **The follow-up line.** All three texts get the same carrier: `review.dispose`'s other-target sentence, `verify-each-finding`'s "becomes a new idea through the owner", and `build.coding`'s "is follow-up" | `drafts/routing.md` › preamble `follow-ups` › "The line"; H-R10 |
| 6. Completion lost the offer of next steps | **The list at the close.** The open follow-ups are listed with a recommendation each and settled with one yes; the closing message gives them numbered, next steps first; nothing archives while one lacks an outcome | `drafts/routing.md` › `routing.follow-up-outcomes` › "At the close"; `drafts/complete.md` › `record-completion` and the closing message in Notes; H-R7, H-R8 |
| 9. A6's sixth part describes a hook that classifies | **No hook; the agent classifies.** The reading of every owner message is a static rule the agent applies, with no second classifier. The reserve reminder, if adopted, adds one static line from the label and classifies nothing. The conversion roadmap's A6a text already says "Focus without a hook"; the runtime roadmap's item R still describes the hook and is corrected through its own update (for-owner, note N1) | `drafts/routing.md` › `routing.owner-messages` › "Every message"; `routing.focus` › "Static rules"; `routing.focus-reminder` |

## Draft agent wording beside owner text

Owner text kept word for word: the adopted Statements of the four `routing.*` rules, each kept in the paragraphs its Kit source names (the sentence on feedback now points to `routing.feedback`, and "goes to governance.routing" reads "is routed before any work on it"); the names of the four outcomes and of the two rules of outcome 5; "later or now?"; "approve and leave for now"; "dropped, owner approved". Everything else in `drafts/routing.md` is agent wording, marked draft.

## Open questions

Each is on `conversion/routing/for-owner.md` with a recommendation. O1 to O7 and O9 are drafted as recommended. O8 is not drafted.

- **O1 (for-owner Q1).** An idea is closed by its own action's escapes, and `idea.intent` gains a `withdraw` route (D2).
- **O2 (for-owner Q2).** The label has no provenance field (D3).
- **O3 (for-owner Q3).** The follow-up list at a change's close is asked at the acceptance stop (D4).
- **O4 (for-owner Q4).** `superseded` is a fifth closing outcome (D6).
- **O5 (for-owner Q5).** A new idea from a sent follow-up is created just after the close (D7).
- **O6 (for-owner Q6).** `routing.entry-action` keeps the owner's 2026-10-22 "say the action before starting it".
- **O7 (for-owner Q7; audit AR-1).** An idea's follow-ups can be settled at the approval stop of its actions, before its close (D10).
- **O8 (for-owner Q8; audit AR-6). Not drafted.** What happens when the owner declines the new idea a sent follow-up needs. The recommended answer drops the line without a record, and the confirmed meaning says a drop is recorded, so R1 left the choice to the owner.
- **O9 (for-owner Q9; live check).** The label is written in a step of its own, and seen to succeed, before any call that does the work: the last bullet of `routing.focus` › "Switches", drafted by Plan Review escalation E1 after the first live check's DIRECT probe failed. The S3 rerun (S3r) passed on it.
