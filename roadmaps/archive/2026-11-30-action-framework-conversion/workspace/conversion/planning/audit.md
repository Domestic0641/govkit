# Audit: planning, pass 5a

Converter, Claude Opus 5.5, 2026-10-25, fresh session. Kit `<kit>` at `fdc4dc4341195cc002976682edb07fb629d4b433` (as `STATUS.md` names; the only local change is an untracked `dist/`). Repository head at the start: `b8ea6f1`. This pass changes nothing except this file and `progress.md`; every proposed change below is for pass 5b or the owner.

Read for this pass: the brief, `STATUS.md` with its decision log, `schema/action-schema.md`, `docs/principles.md`, `progress.md`, `ledger.md`, `distillation.md`, `drafts/planning.md`, `drafts/planning.mapping.md`, `framework.md` (preamble, the five planning actions, `roadmap.relationship`, the planner and worker profiles), `templates/idea/sequence.md`, `templates/planning-ledger/disposition.md`, and the kit text at every sampled locator.

Verdict key: **Y** holds; **N** a miss (reported under the table); **–** not judged (the group is held for another workflow, `distillation.md` Part B, with no surviving statement yet).

## 1. Coverage, rows to drafts

### Sample

- In scope: the 742 rows with an action, rule, fact, information, command, profile or preamble destination (action 187, rule 422, information 79, preamble 29, command 20, fact 4, profile 1), split suffixes counted as rows. These are exactly the rows in `distillation.md`'s 87 groups.
- Draw: seed **20261025**, Mulberry32 feeding a Fisher-Yates shuffle of the in-scope ids in ledger order, first ceil(742/10) = **75**.
- For each row: the kit text at its locator was extracted from the kit at `fdc4dc43` and compared with the row's statement (every row's words are in its kit paragraph except R1191, which has no kit locator); then the destination; then the group's surviving statement (and, for a rule, the Rules item's Statement in `drafts/planning.md`).

| Row | Group | Destination | Row carries duty | Destination | Surviving statement keeps it | Note |
|---|---|---|---|---|---|---|
| R4a | G79 | preamble:batching | Y | Y | Y | Reply returns to the step that asked (schema §4) |
| R41 | G40 | rule:planning.explore-stance | Y | Y | Y | Skill loading cut under M12, recorded in G40 Cut |
| R52 | G81 | preamble:record-header | Y | Y | Y | Target is the routing layer's, said in G81 |
| R68q | G59 | rule:evidence.least-elaborate-method | Y | Y | Y | |
| R84b | G65 | rule:owner.authority | Y | Y | Y | "Apply the owner's current stops and limits immediately" |
| R129b | G41 | rule:planning.minimum-sufficiency | Y | Y | Y | Sequence application named in G41 |
| R131d | G73 | information:research | Y | Y | Y | "or orientation" not carried; immaterial |
| R164b | G74 | information:idea | Y | Y | Y | |
| R175 | G55 | rule:research.sources-and-depth | Y | Y | Y | "a narrow, well-supported defect gets a concise diagnosis and likely fix" |
| R178 | G40 | rule:planning.explore-stance | Y | Y | Y | As R41 (M12) |
| R206 | G41 | rule:planning.minimum-sufficiency | Y | Y | Y | |
| R210 | G2 | action:idea.intent/context | Y | Y | Y | |
| R212 | G3 | action:idea.intent/notes | Y | Y | Y | |
| R241 | G65 | rule:owner.authority | Y | Y | Y | |
| R254 | G40 | rule:planning.explore-stance | Y | Y | Y | |
| R261b | G40 | rule:planning.explore-stance | Y | Y | Y | Verbatim in the Statement |
| R272 | G40 | rule:planning.explore-stance | Y | Y | Y | |
| R278 | G55 | rule:research.sources-and-depth | Y | Y | Y | |
| R334 | G40 | rule:planning.explore-stance | Y | Y | Y | |
| R395 | G55 | rule:research.sources-and-depth | Y | Y | Y | |
| R421a | G57 | rule:evidence.validate-relative-to-claim | Y | Y | Y | |
| R427 | G58 | rule:evidence.exploratory-vs-confirmatory | Y | Y | Y | |
| R444 | G61 | rule:evidence.experiments | Y | Y | Y | |
| R445 | G61 | rule:evidence.experiments | Y | Y | Y | |
| R450 | G61 | rule:evidence.experiments | Y | Y | Y | |
| R452 | G61 | rule:evidence.experiments | Y | Y | Y | |
| R456 | G61 | rule:evidence.experiments | Y | Y | Y | |
| R460 | G61 | rule:evidence.experiments | Y | Y | Y | |
| R462b | G61 | rule:evidence.experiments | Y | Y | Y | |
| R474a | G15 | action:idea.research/step:plan-questions | Y | Y | Y | `drafts/planning.md:89` |
| R478c | G65 | rule:owner.authority | Y | Y | Y | Also G40 "authorizes nothing" |
| R489 | G45 | rule:planning.protected-meaning | Y | Y | Y | |
| R491 | G45 | rule:planning.protected-meaning | Y | Y | Y | |
| R519a | G41 | rule:planning.minimum-sufficiency | Y | Y | Y | |
| R524b | G65 | rule:owner.authority | Y | Y | Y | |
| R525c | G65 | rule:owner.authority | Y | Y | Y | The parent paragraph's automatic Execute is C1, decided |
| R528a | G45 | rule:planning.protected-meaning | Y | Y | Y | |
| R530b | G37 | action:review.plan/step:what-does-the-plan | Y | Y | – | Held (review) |
| R550 | G77 | information:change | Y | Y | Y | |
| R570 | G44 | rule:planning.outcome-fidelity | Y | Y | Y | |
| R576 | G44 | rule:planning.outcome-fidelity | Y | Y | Y | |
| R581 | G42 | rule:planning.outcome-fidelity | Y | Y | Y | |
| R587 | G42 | rule:planning.outcome-fidelity | Y | Y | Y | |
| R605 | G43 | rule:planning.outcome-fidelity | Y | Y | Y | |
| R627 | G46 | rule:planning.change-boundaries | Y | Y | Y | |
| R638 | G51 | rule:review.correction-routing | Y | Y | Y | |
| R658 | G43 | rule:planning.outcome-fidelity | Y | Y | Y | |
| R689b | G53 | rule:roadmap.relationship | Y | Y | Y | |
| R800 | G31 | command:change.write | Y | Y | – | Held (change) |
| R810a | G55 | rule:research.sources-and-depth | Y | Y | Y | |
| R810b | G29 | action:change.write/step:does-the-written-plan | Y | query | – | Held; see below |
| R828 | G55 | rule:research.sources-and-depth | Y | Y | Y | |
| R839 | G67 | rule:owner.continue-or-stop | Y | Y | Y | |
| R840 | G33 | information:change | Y | Y | – | Held (change) |
| R843 | G74 | information:idea | Y | Y | Y | Owner 2026-10-25 (done items replace Human Acceptance) |
| R845 | G33 | information:change | Y | Y | – | Held (change) |
| R847 | G37 | action:review.plan/step:in-context-or-fresh | Y | Y | – | Held (review) |
| R871 | G59 | rule:evidence.least-elaborate-method | Y | Y | Y | |
| R887 | G33 | information:change | Y | Y | – | Held (change) |
| R930b | G24 | action:idea.propose/step:approve-meaning/ask | Y | Y | Y | `drafts/planning.md:272` |
| R932 | G77 | information:change | Y | Y | Y | |
| R1004 | G53 | rule:roadmap.relationship | Y | Y | **N** | See miss 1 |
| R1006 | G53 | rule:roadmap.relationship | Y | Y | Y | "Unpublished" restated as "not yet approved" (G53 Cut, M10) |
| R1033 | G55 | rule:research.sources-and-depth | Y | Y | Y | Preservation half in G73 |
| R1049 | G10 | action:idea.intent/step:write-intent | Y | Y | Y | |
| R1064 | G52 | rule:review.rigor | Y | Y | Y | |
| R1065 | G52 | rule:review.rigor | Y | Y | Y | |
| R1066 | G6 | action:idea.intent/step:check-objective | Y | Y | Y | Related proposals and roadmap fit cut to the routing layer (M8) |
| R1083 | G65 | rule:owner.authority | Y | Y | Y | "Privacy, fidelity … remain required" is a pointer, carried by `records.privacy` (always) and `write-intent` |
| R1103 | G73 | information:research | Y | Y | Y | Also G57 |
| R1109 | G61 | rule:evidence.experiments | Y | Y | Y | |
| R1115 | G59 | rule:evidence.least-elaborate-method | Y | Y | Y | |
| R1133 | G62 | rule:evidence.experiments | Y | Y | Y | |
| R1142 | G17 | action:idea.propose-sequence/purpose | Y | Y | Y | "Maintain" and the review half cut, recorded in G17 |
| R1191 | G87 | action:idea.propose/step:target-name | Y | Y | Y | `decision:M1`; see the decision rows below |

Result: 75 rows; 68 judged on all three counts, 7 held. Row statement: 0 misses. Destination: 0 misses, 1 query. Surviving statement: 1 miss.

**Miss 1. R1004, G53 (`rule:roadmap.relationship`).**
- Kit, `openspec/specs/roadmap-development/spec.md#Requirement: Roadmap statuses are informational and roadmaps hold no lifecycle-command pointer`: "Change Complete MAY set the completed origin item to Done; no other change workflow SHALL write item status." The same group holds R924b (`openspec/specs/change-initiation/spec.md#Requirement: Initiation qualifies bounded outcomes without roadmap writes`: "Initiate SHALL perform no roadmap status, command or link write as a side effect") and R68e (`osgk-change-initiate/SKILL.md#Create the OpenSpec plan ¶9`: "no planning checkpoint includes roadmap bytes").
- Draft: G53 and `roadmap.relationship` say the opposite: "The planning route's commit never includes a sequence status, command or link write except the item-underway mark at `idea.propose`". `write-meaning` (`drafts/planning.md:277`) says "For a sequence item, mark the item underway in the sequence entry with the change name". The `meaning written` route writes "`idea`: sequence entry, for a sequence item (item status underway, with the change name)".
- What is lost: the kit's single writer of item status at completion, and its "no status write as a side effect of initiation". The kit's reason, that statuses are informational and never lifecycle state, is kept ("neither qualify nor block").
- Support: `framework.md:331` writes "item status: underway". The framework's `roadmap.relationship` (owner direction 2026-10-22, `framework.md:1173`) says "Item status edits (underway, delivered, dropped) are bookkeeping". So this is the owner's design, not a drafting slip.
- Gap: it is recorded nowhere as a departure. G53's Departure line reads "None remaining". It is not among D1–D4 or F1–F6. The mapping cites R824b for it (`drafts/planning.mapping.md:83`, "the item-underway mark (G53: R824b)"), but R824b says nothing about status, and its requirement is titled "Initiation captures strategic origin without roadmap mutation".
- See finding A in §2.

**Query. R810b, G29 (held).** The kit's "preserve the selected problem, audience, desired outcome, credible alternatives, … rejected paths, frozen claims, planned observations, and reconsideration conditions in the proposal, design, …" (`openspec/specs/change-initiation/spec.md#Requirement: Initiation translates evidence-driven exploration into an Apply-ready plan`) is routed to a `change.write` check step. Under M1 that content is approved meaning that `idea.propose` writes. G77 already carries it ("credible alternatives and rejected paths, … frozen claims and evidence-reuse limits, planned observations, reconsideration conditions"), so the duty survives. The change workflow's pass 3 may prefer `information:change` (G77) as R810b's destination. This is light.

### Decision rows R1174–R1199

All 26 rows were checked against the register (`docs/mapping-brief.md` M1–M12), the `STATUS.md` entries their notes cite, and the schema. All are consistent. Notes:

| Rows | Check | Result |
|---|---|---|
| R1174, R1197, R1198 | M1 (approve, then write), M4 (one commit), schema §11 (a conditional record) | Y. `record-evidence` writes without approval, matching G45 "writes that only record research, evidence or progress need no confirmation" and owner 2026-10-25 |
| R1175–R1182 | `STATUS.md` 2026-10-21 (answer in its own session or delegate to a fresh worker and wait; no same-context worker; plan written before delegating or with the report; "no research needed" is a plan entry; budget and stop condition; never reframes), schema §3 delegate, §6 return, §9 invariants 3, 6, 7 | Y. The delegate step's Expects match the return route's drafts. The plan record has three producing steps. R1181 is departure F2 / Q1. **Light:** R1175–R1182, R1184 and R1185 give `decision:M2` ("one planning workflow") as source, but the decision they rest on is the owner's 2026-10-21 entry. Each note cites the date, so the source tag is loose rather than wrong |
| R1183 | M6 (separate roles), worker profile "never talks with the owner" | Y |
| R1186, R1191, R1195, R1196 | M1 (brief: "The solution is developed at `idea.propose`, where the target name is fixed, and written whole … in the change folder created then"), `STATUS.md` 2026-10-21 ("the target's name is fixed and approved at `idea.propose`") | Y. The 2026-10-21 entry's "creates the branch and folders at once" is narrowed by M10 (branch and worktree at execution), as R1192 says |
| R1187, R1199 | M1, `STATUS.md` 2026-10-25 (fidelity re-enters the writing step without a new approval) | Y |
| R1188, R1193 | Framework park routes, owner 2026-10-20/25 | Y. R1193 is open as Q3 |
| R1189, R1194 | Framework routes. R1194 matches the schema §6 rule "A re-route may leave mid-procedure" | Y for the routes. R1194 is Q4. R1189 raises a record question that Q4 does not cover (finding C, §2) |
| R1190 | `STATUS.md` 2026-10-25: "The proposing actions keep a self-check step before the approval so the independent review finds little" | Y |
| R1192 | M10 (brief: "The change folder is created on the default branch at `idea.propose`, after the name and meaning are approved") | Y |

## 2. Coverage, drafts to rows

**Scope.** Every element row in the five tables of `drafts/planning.mapping.md` was checked: 56 elements (idea.intent 14, idea.research 13, research.execute 5, idea.propose-sequence 11, idea.propose 13). So were the 28 Rules items in `drafts/planning.md`.

**Method.**
- **Action elements.**
  1. Expand the mapping's row lists and ranges.
  2. Check that every row exists in `ledger.md`.
  3. Check that the row's destination is that element, or the rule or information item the note says it feeds.
  4. Check that the row sits in one of the groups named.
  5. Read the draft text against the groups' surviving statements and the framework text.
- **Rules items.**
  1. Expand the Kit source row list.
  2. Check that every row's destination is `rule:<that id>`.
  3. Check that every row of the named groups is listed.

**Results.**
- All named rows exist.
- Every action row points at its element, or at the cited rule or information item, as the note says.
- Every Rules item's Kit source rows have that rule as destination, and every row of the named groups is listed. Three Kit source lines use a span that ends in a split suffix: `planning.minimum-sufficiency` R592–R598a (`drafts/planning.md:344`), `planning.outcome-fidelity` R583–R589a (`:360`) and `evidence.experiments` R434–R441a (`:560`). Read as spans, they cover the groups' rows. `bin/check-mapping.mjs` does not parse the row lists in Kit source lines at all; it reads group rows from `distillation.md`. So this audit is the only check of those lists. Not a miss.
- Elements whose only support is the framework, with no kit row: Context and Profile of `idea.research`, `research.execute`, `idea.propose-sequence` and `idea.propose`. The mapping says so, and they are the owner's values. Not counted as unsupported.

**Findings, elements without support or going beyond it:**

**A. The item-underway write in `idea.propose`.** Covers `write-meaning`, its Mutates "the sequence entry's item status", and the `meaning written` route's sequence write (`drafts/planning.md:277`, `:297`).
- Support cited: R824b (`drafts/planning.mapping.md:83`). R824b carries no status duty.
- Kit: R924b and R1004 (miss 1) forbid the write.
- Real support: `framework.md:331` and the framework's `roadmap.relationship` (owner direction 2026-10-22).
- Proposed:
  - Record it as departure F7 ("an item is marked underway by `idea.propose`'s route; the kit lets only completion write item status; statuses stay bookkeeping").
  - Correct the mapping's citation to `framework.md:331`.
  - Remove "None remaining" from G53's Departure line.

**B. `delegate-research` Blocked if** (`drafts/planning.md:106`): "a unit returns nothing usable and one retry with a corrected packet does not either".
- No row, group or framework text gives the retry. G84 and R1177 say nothing about it.
- Schema §6 lists "a worker returned nothing usable" as a blocked cause and gives the retry to the resolver: "goes to the resolver (`governance.routing`), which retries, parks or escalates".
- The draft's in-step retry duplicates the resolver's and goes beyond support.
- Proposed: "Blocked if: a unit returns nothing usable".

**C. `idea.propose-sequence` "single change" leaves without its Record.**
- Draft: `idea › sequence` is the action's Record, with producers `what-sequence` and `write-sequence` (`drafts/planning.md:216`). The route **single change** (`:234`) is decided at step 1, before either producer runs.
- Schema: §5 says "On completion every record has a draft in the working tree; the terminal route commits them all". Invariant 4: "Every terminal route … commits the action's records".
- The checker does not catch this. Q4 raises the same question only for `idea.propose`'s "several after all".
- Proposed:
  - Extend Q4 to this route.
  - Alternatively, mark `idea › sequence` conditional (schema §11, as `research › report` at `idea.intent`): "only when the work is a sequence".

**D. `assess` sentences without group support** (`drafts/planning.md:108`):
- "Spot-check the reports' key claims against their sources, resolve or flag contradictions".
- "Repeating a round the same way is not a new round".

Neither G84, R1178 nor the framework's `is-the-plan-answered` has them. They are reasonable applications of the cited rules (`evidence.validate-relative-to-claim`; G59's "instead of adding another stage"), so this is light. Either cite the rows (G57, G59) in the mapping or leave the sentences to the rules.

**E. `write-sequence`: "every item not started"** (`drafts/planning.md:211`).
- The framework (`framework.md:242`) reads "status approved, with the first item marked".
- The draft drops "status approved" and adds an initial item status. The mapping does not mention the difference.
- `templates/idea/sequence.md` supports "not started" as an item value. It has no sequence-level "approved" status.
- Light. Record the difference in the mapping note for `write-sequence`.

**F. Loose row citations in the mapping** (light):
- `check-solution` cites "the pattern of R199–R204". That span includes R200 (`out-of-scope:pointer`) and R203 (G52, `review.rigor`), and neither is in the named groups G87 and G6.
- The `idea.propose` Notes row lists no rows ("as above").

**G. Draft text that follows the framework, not the rows (not a miss):**
- `research-needed`'s "For a defect against an accepted spec, confirming the spec and the failure is usually the whole research" (`framework.md:122`).
- `conduct-where`'s reason, "pushes the planner's own instructions back" (`framework.md:137`).

## 3. Dedup against §8 rule 4

**Method.**
- Screen each group's rows for words missing from the Rules item's Statement or the action step text: 203 screened lines for the Rules, 146 for the action steps.
- Read every row flagged with more than 25% of its content words absent against the Statement.
- Discount absences that the group's **Cut.** line or a recorded departure explains, and wording that differs only as "add framework statement".

**Rules items (G40–G70), conditions, exceptions, limits or reasons absent from the Statement:**

| # | Rules item | Row, kit locator | Kit words | Statement | Lost | Weight |
|---|---|---|---|---|---|---|
| 1 | `planning.explore-stance` and `owner.requests` | R260 (D2); `owner.requests` statement | D2 (recorded): "one-question-at-a-time governs discovery questions; `owner.requests` governs owner stops" | Stance: "ask the questions that emerge, one at a time … batch only when the owner asks" (`drafts/planning.md:326`). `owner.requests` (Applies: always): "group every owner decision that can be made at the same point into a single request; ask separately only when … the owner asks to go step by step" (`:657`) | The scope split that D2 relies on is only in the stance's Kit source line (`:329`), which is not pasted. As drafted, the planner gets opposite defaults at `develop-objective`, `what-sequence` and `what-solution`. D2 is recorded, but the departure as drafted is still material | Medium |
| 2 | `review.correction-routing` | R1002, `openspec/specs/roadmap-development/spec.md#Requirement: Material roadmap documentation defects route to Authoring`; R144 (held) | "A material documentation or readability defect SHALL route to Authoring through the existing … correction route" | Not stated. Only the exclusion survives, in `review.rigor`: "Style preference alone … are not findings" | The positive half: a material readability defect is a finding and routes to the writer. G51's Cut records only the exclusion. Partly carried by `planning.protected-meaning`'s readability duty | Light |
| 3 | `planning.protected-meaning` | R392b, `.agents/skills/openspec-explore/SKILL.md#Guardrails ¶5` | "Read-only commands and tools need no confirmation." | "Writes that only record research, evidence or progress need no confirmation" (`:371`) | The read-only exemption, which G45's surviving statement has ("Read-only work and writes that only record …") and the Statement dropped. Implicit, since the rule governs writes | Light |
| 4 | `evidence.experiments` | R1111, `openspec/specs/evidence-driven-exploration/spec.md` (experiment decision gate) | "handling for ambiguity or unavailable observations" | "what to do when the information is unclear" (`:556`) | Handling when an observation is unavailable. R1138's unavailable runtime settings are kept in G62 | Light |
| 5 | `roadmap.relationship` | R924b, R1004, R68e | See miss 1 | "except the item-underway mark at `idea.propose`" | An exception that contradicts the group's own rows, not recorded as a departure | Medium (traceability) |

Checked and not lost:
- R1043, "first gather only minimum relevant read-only evidence and sanitize it". Carried by `read-context` ("Gather only read-only input relevant to the objective"), `research.sources-and-depth` ("Use the smallest relevant evidence set") and `records.privacy` (always).
- R1083, "privacy, fidelity … rules SHALL remain required". A pointer to `records.privacy` and the write steps' fidelity check.
- The Explore stance traits R249–R254 (curious, open threads, visual, adaptive, patient, grounded). All are in the stance Statement.
- R1037, small bug versus complex feature. In `research.sources-and-depth`. The Explore composition is cut under M12.
- R1100 and R1101, source classes. In `research.sources-and-depth` and `evidence.validate-relative-to-claim`.
- G49 is missing only "declared", which is catalogue wording.

**Action step texts against G1–G26 and G83–G87.** Every flagged step row was read against the step text. The absences are all explained:
- **Cut lines.** "Paths, files, residual local state" (G9, G10; M1, M4). "Remote effects, integration and publication routing" (G10; M10). Overlap, roadmap trace and history (G4, G19; M8). Ownership, classification and packet path (G8; M1, M2, M8). Related proposals and roadmap fit (G6; M8). "Exact scope packet" and "support-surface mutation" (G21; M2, M4). "Published default planning view" (G26; M10).
- **Register and owner decisions.** The kit's automatic Execute after a stable Plan Review, R518 and R525c, is replaced by a separate stop at `review.plan.dispose` (C1, owner 2026-10-25). The same-context rewrite before confirmation (R68q's paragraph) is superseded under M7. Alternatives and a recommendation for a parked idea, R196, are departure D1.
- **Restated.** `check-solution` has no Stop and carries findings into the approval (mapping note, M9). G7's stop conditions hold at `check-objective`. At `check-solution`, a finding with more than one consequential option reaches the owner through `approve-meaning`. Not a loss.

No further condition is lost in the step texts.

**Recorded cuts and departures judged still material:** D2 (row 1 above). Item 5 is not a recorded departure, and should become one.

## 4. Replay

**Request.**
- **Project.** A small Python CLI, `tasklog`, with accepted spec `openspec/specs/export/spec.md`. Requirement "CSV export writes every task", scenario: "given tasks with any UTF-8 title, when `tasklog export --format csv` runs, the file is UTF-8 with a header row".
- **Owner's report.** "Export crashed on my work laptop", with a pasted log: a traceback ending `UnicodeEncodeError: 'charmap' codec can't encode character '\u2192'` at `tasklog/export.py:42 writer.writerow`, under `C:\Users\<name>\…`.

The walk follows `drafts/planning.md`. "Kit" means Change Initiate (`osgk-change-initiate`), Explore (`openspec-explore` with `planning-and-exploration.md`), Improvement Capture where a reported defect would enter, and `research-and-decisions.md`.

| Step | Drafts do | Kit does | Same / different, and why |
|---|---|---|---|
| `idea.intent` · `read-context` | Reads the project inventory (no active change; specs `export`, `tasks`), its context, and the full `export` spec with scenarios. Read-only; asks nothing first | Explore: "At the start, quickly check what exists: `openspec list --json`", then `--specs` (R294, R299a). Capture: "first gather only minimum relevant read-only evidence and sanitize it" (R1043) | Same. CLI invocations go to facts and helpers (`left-to:openspec`, M5) |
| `develop-objective` | One question at a time under the stance (D2 tension, §3 row 1). Problem: export fails on non-ASCII titles on Windows. Outcome: export works for any UTF-8 title on supported platforms. Done: (1) a check a task will name exports "a → b" on Windows and re-reads it; (2) the owner's own export succeeds. Open questions: Q-A, is the spec's UTF-8 requirement violated or silent? Q-B, which encoding does the owner's spreadsheet need (`utf-8` or `utf-8-sig`)? | Capture: "for a narrow, well-supported defect, provide a concise diagnosis and likely fix" (R175). Initiate would develop the fix in the same conversation | Different, by M1 and M2: the fix waits for `idea.propose`. For a pursued bug the result is the same, one action later. For a parked bug it is D1 |
| `check-objective` | The minimum-sufficiency pass narrows "all platforms" to supported ones. No Stop (the finding does not change effects or leave options open) | The same-context quality pass (R199, R1067) | Same (F5) |
| `approve-and-pursue-now` | Shows the intent in prose, states that no change or implementation is authorized, and asks approve plus pursue now or park in one stop. The owner approves and pursues | Explore: "Before the first write-capable action, name the artifacts or files … ask a direct yes/no question" (R392a, R1156) | Different by M1 and G9's Cut: the entry is shown, not files. The explicit-message rule is kept |
| `write-intent`, `record-evidence` | Writes the intent and compares it with the approval. Drafts a supplied report from the log: error class, stage, platform; the user path removed (`records.privacy`); observed ("UnicodeEncodeError at line 42") kept apart from inferred ("locale default encoding"). No approval | Capture keeps evidence in the packet, sanitized (R727, R1028b) | Same duty; the report is the research artifact (D4). **Q7 touched:** the `research › report` outcome values (answered, stopped at the budget, blocked) do not fit this supplied report |
| route `pursue now` | One commit: intent and supplied report (M4) | Capture: a local checkpoint after approval | Same in effect |
| `idea.research` · `research-needed` | "Some now": Q-A and Q-B. The draft's own line, "confirming the spec and the failure is usually the whole research", fits Q-A | "The governing lifecycle workflow first identifies the decision, scope, authority, permitted evidence…" (R474a) | Same |
| `plan-questions` | Per question: the decision served, scope, permitted evidence, owner record, budget and stop condition. Q-B: primary sources only (Python `csv` and `open` docs, the spreadsheet vendor's import docs), 10 sources, stop when primary docs agree. No Stop: cost not significant | Research proportionality (R828, G55). The kit writes no plan artifact ("SHALL NOT require a universal research artifact", R1096) | Different by D4 and F3: a plan entry is written. **Q8 touched:** `conduct-where` records the per-question choice in the plan |
| `conduct-where` → `conduct-here` (Q-A) | Same context: small, and the next steps depend on it. Reads the spec and `export.py:42` (`open(path, 'w', newline='')`, no encoding). Result: a spec violation, so a restoration (`planning.minimum-sufficiency`) | Kit answers in conversation | Same in substance |
| `delegate-research` (Q-B) | Fresh `research.execute` session with Q-B's packet; the planner waits. The worker inspects, cites locators with access dates, and drafts a report: answered, `utf-8-sig` needed for the spreadsheet, with a limitation (not tested on the owner's machine). If testing needed the work laptop, the worker would stop at the external basis and report blocked (G16), never asking the owner | The kit has no research worker. "Evidence needs SHALL grant no … worker-dispatch … authority" (R1108) | Different by owner 2026-10-21 (F1). The authority to dispatch comes from the action definition, not from the evidence need, so `owner.authority` holds. The worker's limit matches R421b |
| `assess` | Complete. Route `research complete` commits both reports, the plan and the assessment | — | **Q1, Q2 not touched.** They would be if Q-A had found the spec silent (objective in question) |
| `idea.propose-sequence` · `single-change-or-sequence` | Single change → `idea.propose`. No owner stop | Initiate: "Return an objective that needs multiple sequenced changes to Roadmap Develop" (R68g) | Same direction. **Finding C:** the route leaves with no `idea › sequence` draft although it is the action's Record |
| `idea.propose` · `what-solution`, `check-solution`, `target-name` | Rereads the spec in full. Alternatives: `encoding='utf-8'`, `utf-8-sig`, global UTF-8 mode. Recommends `utf-8-sig`, citing Q-B's report. No spec delta, because this is a restoration. The design's Effect envelope has one entry: the work laptop, kind "commands on a remote host", running the test suite, with limits and stop conditions. Name `fix-csv-export-encoding` | Initiate: protected-meaning preview, envelope, "Production, destructive, private-data and permission-changing effects SHALL be named individually" (R930b); same-context rewrite (M7, dropped) | Same content; the rewrite is dropped (M7) |
| `approve-meaning` | One stop: proposal and design in prose, envelope, name; "execution is approved separately once the plan passes". The owner approves and starts now | "Whether Change Execute will start automatically after stable Plan Review" (R518); confirmation authorizes Execute unless plan-only (R525c) | Different by C1 (owner 2026-10-25): the owner gets a separate stop at `review.plan.dispose`. One more owner stop than the kit for this bug |
| `write-meaning`, route `meaning written` | Creates `openspec/changes/fix-csv-export-encoding/` on the default branch, writes proposal and design, origin entry (standalone), `became` disposition. Blocked if the folder exists (F6) | "New governed target creation requires fresh GitHub duplicate evidence before … the first branch/worktree or scaffold effect" (R825) | Different by M8 and M10: the duplicate check is the routing layer's and the kit mechanics'. The draft's guard is the folder collision only. **Q9 touched:** `templates/planning-ledger/disposition.md` still says "became" moves the planning records into the change's folder; the draft says "the records stay on the `ideas` branch". For a sequence item, the underway write (finding A) would also run here |

**Departures exercised:**
- **D1:** not touched (the bug was pursued, not parked).
- **D2:** touched at every developing step (§3 row 1).
- **D3:** not touched (no experiment).
- **D4:** touched at `plan-questions`, `record-evidence` and both reports.
- **F1:** touched at `delegate-research`; behaves as the 2026-10-21 decision says.
- **F2:** not taken.
- **F3:** touched (no plan Stop for a cheap plan).
- **F4:** labels used throughout.
- **F5:** touched at `check-objective` and `write-intent`.
- **F6:** touched at `write-meaning`.

**Open questions touched:** Q7, Q8, Q9; Q4 by analogy (finding C); Q5 (the stance is `pasted` at `develop-objective` and `what-solution`, as Q5 proposes). Q1, Q2, Q3 and Q6 would be touched by variants: a silent spec, unproductive research, a park after approval, or an experiment.

**Owner stops.** Drafts: 2 in planning (`approve-and-pursue-now`, `approve-meaning`), plus the execution stop at `review.plan.dispose`. Kit, through Change Initiate: 1 confirmation, with Execute automatic after a stable Plan Review. If Capture runs first, it adds 1.

**Schema note from the replay (light).** `research-needed`'s option prefix "none" (`drafts/planning.md:122`) matches two Options ("none, the evidence resolves it" and "none now, questions deferred"). Both lead to the same route, which looks intended. Schema §6 says an answer matches "an option", so the checker or the schema should say whether a prefix matching more than one option is allowed.

## 5. Counts

**Checker.** `node bin/check-mapping.mjs planning --strict`, at the start and again after writing this file: **1510 rows, 0 problems.**

| Destination | Rows |
|---|---|
| `action:change.complete` | 2 |
| `action:change.execute` | 1 |
| `action:change.write` | 31 |
| `action:idea.intent` | 58 |
| `action:idea.propose` | 30 |
| `action:idea.propose-sequence` | 18 |
| `action:idea.research` | 11 |
| `action:research.execute` | 4 |
| `action:review.delivery` | 2 |
| `action:review.delivery.dispose` | 1 |
| `action:review.meaning` | 1 |
| `action:review.plan` | 4 |
| `action:review.plan.dispose` | 5 |
| `action:review.sequence` | 18 |
| `action:review.sequence.dispose` | 1 |
| `command` | 20 |
| `dropped` | 3 |
| `fact` | 4 |
| `information` | 79 |
| `left-to` | 48 |
| `out-of-scope` | 351 |
| `preamble` | 29 |
| `profile` | 1 |
| `routing-layer` | 91 |
| `rule` | 422 |
| `superseded` | 237 |
| `tool` | 38 |

**Own counts.**

| Measure | Count |
|---|---|
| In-scope rows | 742 |
| Rows sampled (seed 20261025) | 75: 68 fully judged, 7 held |
| Misses: row statement lacks duty | 0 |
| Misses: wrong destination | 0 (1 query, R810b) |
| Misses: surviving statement loses or contradicts duty | 1 (R1004) |
| Decision rows audited (R1174–R1199) | 26: 0 misses, 1 light source-tag note |
| Elements checked | 84: 56 action elements, 28 Rules items |
| Elements without support or beyond it | 2 clear (A underway write, B retry); 3 light (D `assess` sentences, E `write-sequence` status, F loose citations) |
| Schema conflicts not covered by Q1–Q9 | 1 (C) |
| Conditions lost (§3) | 5: 2 medium (D2 scope, underway exception), 3 light (readability finding, read-only exemption, unavailable observation) |
| Recorded departures judged still material | 1 (D2) |
