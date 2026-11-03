# Mapping: frame drafts → groups → rows

A4a (adopt-planning-frame-change-drafts, 2026-11): settled wording, not new rows. `blocked-route` Statement and Kit source (both paragraphs) and `findings-route` Statement and Kit source (a step stops only where its `Stop` permits, schema §4); `change-ledger` Write rules (origin entry with the planning-only exception; evidence result vocabulary). Adopted into `framework.md` with the other items of `drafts/frame.md`.

Pass 4b (distiller, Claude Fable 5.1, 2026-10-26). For each preamble topic, rule item and catalogue item in `drafts/frame.md`: every field, the distillation groups it carries (`conversion/frame/distillation.md`) and the ledger rows behind them (`conversion/frame/ledger.md`). Then the departures from the kit with their reasons, and the open questions. The frame workflow drafts no action, so there are no action tables; the held groups G1–G5 are not drafted here.

Row ranges are contiguous ledger rows (`R655–R657` is R655, R656, R657; split rows are named when the range would be ambiguous). "adds to planning G<n>" names the group in `conversion/planning/distillation.md` whose statement the item extends; the planning statement is in `drafts/planning.md` except for the preamble topics, which no drafts file carries. The three rows re-targeted in this pass (R311–R313, `4b:` in the Note) and the four rows whose cut sentences the rule addenda carry (R462, R491, R505, R2108, noted `4b:` but not re-targeted) are marked in the Note column. Pass 4c (distiller, 2026-10-26) re-pointed the items that named the plan review and the delivery review as steps of `change.write` and `change.execute` to the gate review actions `review.planning` and `review.delivery`, after the owner's decision of 2026-10-26 (evening) that gate reviews are actions: `context-rules`, `review.isolation`, `review.correction-routing`, `owner.requests`, the `change-ledger` review entry, `git.changes`, `plan.artifacts`, `git-changes`, `openspec-archive-rehearsal`, `openspec-show`, `plan-readiness` and `reviewer-dispatch`. No group or row behind any item changed; the held rows moved from distillation G2 and G3 to G62 and G63. Pass 5b (distiller, 2026-10-26) applied the audit's findings that the kit text settles (`conversion/frame/audit.md`, AU5 to AU16): the `5b:` notes below say which; the held rows R1284 to R1402 (26) moved from G3 to G63 and R1835 was split (AU10, AU11), neither drafted here.

PA14 catalogue merge (remediation R2+R4 part 2 of the propagation audit, distiller, Claude Opus 5.5, 2026-10-27; owner decision of 2026-10-26: whole items, no addenda; audit PA14). Every catalogue item is now drafted once, whole, in one file, as the rules merge did for the rules. In this file: `admission` and `openspec-show` merged with their planning copies (now pointers in `drafts/planning.md`), and the preamble topics `blocked-route` and `record-header` merged with the planning groups' statements G80 and G81, which no drafts file carried. Moved out: the frame's `change` item into the whole item in `drafts/change.md` (traced in `drafts/change.mapping.md`), and the addenda to `research`, `project.context` and `planner` into the whole items in `drafts/planning.md` (traced in `drafts/planning.mapping.md`); each leaves a one-line pointer in `drafts/frame.md`. The rows below that moved say where their text now is; no ledger row, group or destination id changed. The merge table for the four items that stay here, with the duplicates cut and the conflicts left for the owner, is "PA14 catalogue merge" below.

## Preamble

| Item | Field | Groups | Rows | Note |
|---|---|---|---|---|
| `blocked-route` | Statement | G55; planning G80 (PA14) | R109, R995, R998a, R1447c, R1755b, R1817a, R1967 | Adds to planning G80 (R2d, R61d, R78a, R155a, R239), whose target was the routing layer; target `review.dispose` is schema §6, owner 2026-10-26. "Ask the user to restore it" cut (M9). 5b: an isolated review's failure is not a blocked cause; `reviewer-dispatch` handles it by mode (owner 2026-10-26, Q1); A3 (owner, 2026-11-02): G55's reading, G80's "one exact owner decision" not carried |
| `blocked-route` | Status, Kit source | — | — | Layout: Status, Summary, Statement, Kit source (assumption A10; Summary added at A3) |
| `context-rules` | Statement | G56 | R226, R248, R874, R906, R914, R1018, R1042, R1088, R1120, R1127, R2292 | Nine restatements of "re-read from disk" collapsed; the kit's `pi-reviewer` session and frozen packet named as `reviewer-dispatch`; isolation named by the gate actions' `Isolation` field (invariant 16; 4c) |
| `record-header` | Statement | G57; planning G81 (PA14) | R336, R622, R1814a | Adds to planning G81 (R45d, R50c, R51–R58, R113–R121, R133c, R506b). "Frame amendment" cut (`routing-layer:frame`, M4). Owner 2026-10-27 (planning decision row R1216): the header is a front-matter block of `key: value` lines (entry or version, kind, record, idea or change, action, route, date, session, source, purpose, authority, base, summary, then the declared properties), the heading names number, kind, action and route, and sequence items carry their fields as `key: value` lines; this replaces the one-line header of both statements |
| (batching) | — | planning G79 | — | Stated by schema §4 and `owner.requests`; no frame item |
| `findings-route` | Status, Summary, Statement, Kit source | — | — | A3 (owner, 2026-11-02): B1 card question; source as the topic's Kit source |
| `how-to-work` | Status, Summary, Statement, Kit source | — | — | A3 (owner, 2026-11-02): B1 card question; source as the topic's Kit source |
| `how-to-read-a-step` | Status, Summary, Statement, Kit source | — | — | A3 (owner, 2026-11-02): B1 card question; source as the topic's Kit source |
| Summary (all topics) | Summary | — | — | A3 (owner, 2026-11-02): one-line summary field, B1 card question |

## Rules

The 23 rule items this workflow drafted (G6–G31: `build.coding`, `docs.agent-instructions` and `review.isolation` complete; twenty addenda to the planning rules) live in `drafts/rules.md` since the rules merge sitting (distiller, 2026-10-26; owner decision of 2026-10-26: whole rules, no addenda). The addenda are merged into the planning Statements there; the per-item table that stood here (groups and rows per Statement paragraph, the 4b and 5b notes on R462, R491, R505, R2108, AU3, AU5–AU8, AU15, AU16) is superseded by `drafts/rules.mapping.md`, which traces every paragraph of every rule to its planning and frame groups and records the duplicates cut; the rows and notes are unchanged in each item's Kit source and in `distillation.md`. Moved there and restated under "Departures and questions carried over": departures D1, D2, D4, F1, F2 and open question Q6 below, all of which concern a rule. Applies values are unchanged (the planning draft's for the twenty, the frame's for the three).

## Information

| Item | Field | Groups | Rows | Note |
|---|---|---|---|---|
| `change` | Definition | G51; `framework.md` | R821, R823, R869, R907, R1012, R1020, R1083, R1121, R1177, R1873a | PA14: now in the whole item in `drafts/change.md` (its Definition there is the change workflow's, which carries this one). Proposal and design entries are planning G77's, merged into the same item |
| `change` | Write rules: templates | G51 | as above | Five "use the template" restatements collapsed. PA14: now in `drafts/change.md`, Write rules: templates |
| `change` | Write rules: specs entry | G50 | R558, R561, R562, R822 | OpenSpec's delta syntax `left-to:openspec`. PA14: now in `drafts/change.md`, Write rules: specs entry |
| `change` | Write rules: tasks entry | G49 | R445b, R725a, R729, R730a, R731, R824, R1237, R1889, R1944a, R1993 | The kit's Documentation Plan section and label vocabulary cut (M4). PA14: now in `drafts/change.md`, Write rules: tasks entry, with "the draft's location" carried in |
| `change` | Category, Location, Entries | `framework.md` | — | As `framework.md` has them. PA14: now in `drafts/change.md` (with the drafts entry and its location) |
| `change-ledger` | Definition, Entries, origin entry, header line | `framework.md`; G53 | R536 (one durable home) | |
| `change-ledger` | Write rules: review entry | G52 | R316–R321, R444, R1724, R1843, R1865, R1941b, R1942, R1943, R1995a | Properties subject, coverage, rigor, result, execution-approved (`framework.md`); the round number is body text (A7). Owner 2026-10-27: `subject` names the records reviewed (intent, research, proposal and design, specs and tasks, implementation); `rigor` uses the short labels Verification, Focused, Deep, Adversarial; the header sentence is the front-matter block of the preamble `record-header` |
| `change-ledger` | Write rules: evidence, acceptance, completion entries; numbering; sections not tables | G53 | R445a, R536, R1891, R1944b, R1994, R1995b | Departure D3; A3 (owner, 2026-11-02): the verify-units result is the evidence entry's Verification section |
| `research` | Write rules | G54 | R1941a | adds to planning G73. PA14: merged into the whole item in `drafts/planning.md`, Write rules (traced in `drafts/planning.mapping.md`) |

## Facts

| Item | Field | Groups | Rows | Note |
|---|---|---|---|---|
| `git.changes` | Definition, Use: selective | G32 | R337 | The porcelain format stays in the helper |
| `git.changes` | Observed by: `git-changes` | G32; owner decision T4 (2026-10-26) | R337 | Chosen in pass 4b (A9): a selective fact needs a helper the step calls |
| `plan.artifacts` | Definition, Observed by: `plan-readiness`, Use: always | G33 | R346 | |
| `plan.progress` | Definition, Use: always | G34 | R347, R1247 | C3 (owner 2026-10-25); read also by `review.delivery` (owner 2026-10-26, Q4) |
| `plan.progress` | Observed by: `openspec-apply-instructions` | G34; owner decision T4 | R347, R1158 | Chosen in pass 4b (A9): the action command runs the helper and pastes the fact |
| `project.context` | Definition | G35 | R844–R846, R867, R868, R881, R908–R910, R1010, R1011, R1021, R1047–R1049, R1081, R1082, R1095, R1122–R1124, R1173, R1174a, R1174b, R1179, R1243, R1244, R1246, R1447b, R1518, R1604, R1631, R1632, R1714, R1717, R1718 | adds to planning G71. PA14: merged into the whole item in `drafts/planning.md`, Definition (traced in `drafts/planning.mapping.md`); one conflict left for the owner, recorded in its Kit source |
| `project.context` | Observed by | planning (`project-context`) | — | Was left empty here (T4). PA14: the whole item in `drafts/planning.md` carries `project-context` |

## Commands

| Item | Field | Groups | Rows | Note |
|---|---|---|---|---|
| `admission` | Definition, Effects | G36; planning G72; change G36 | R8a, R103b, R172a, R345 (planning G72: R2c, R4c, R84c, R524c, R1147; change R140b) | Re-homed from planning (A4). PA14: merged with the planning copy, now a pointer (see "PA14 catalogue merge") |
| `branch-cleanup` | Definition, Effects | G37 | R280, R394, R515, R516, R533, R534, R2117–R2119, R2260 | Flags and the composition-worktree exception cut |
| `git-changes` | Kind, Definition, Effects | G32; owner decision T4 | R337; R393 (the runtime that observes it today) | New in pass 4b; "to build" |
| `github-repository-policy` | Definition, Effects | G38 | R396, R493, R495, R2106–R2108 | "Settings grant no … authority" carried by `owner.authority` (R2108) |
| `integrate` | Definition, Effects | G39 | R398, R475a, R489, R491, R492, R497, R499, R503–R505, R527, R528, R530, R532, R1908, R2116, R2120, R2121, R2124, R2226, R2257–R2259 | `integrate-paths` declared as its own command at A3 (see open questions); R491's and R505's cut sentences carried by `owner.requests` and `owner.authority` |
| `integrate-paths` | Definition, Effects | G39 | R398, R497, R499, R530 | Declared at A3 (owner, 2026-11-02); the rows stay at `command:integrate`. |
| `model-roles` | Definition, Effects | G40 | R217, R227, R231, R232, R289, R292–R294, R1756, R1757a, R1758, R1840, R1850b, R1861, R1862, R2267, R2268, R2270, R2271, R2281 | |
| `openspec-apply-instructions` | Kind, Definition, Effects | G34; owner decision T4; C3 | R347, R1247; R1158 (the CLI command) | New in pass 4b; "to build"; run by `review.delivery`'s command too (owner 2026-10-26, Q4) |
| `openspec-archive-rehearsal` | Definition, Effects | G41 | R399, R543–R549, R551, R564a, R1990 | Callers as G44 states them (names corrected in the additions in pass 4b and again in 4c: `review.delivery`, not `change.execute`'s review step) |
| `openspec-preflight` | Definition, Effects | G42 | R13a, R330, R342–R344, R401, R554, R555 | |
| `openspec-show` | Definition, Effects | G43; planning G22 | R560 (planning: R300, R317) | Re-homed (A4). PA14: merged with the planning copy, now a pointer (see "PA14 catalogue merge") |
| `plan-readiness` | Definition, Effects | G44 | R559, R565, R1991, R2129 (planning: R532, R533, R538a, R539, R561b, R821, R832) | Re-homed (A4); callers renamed (4b, then 4c: `review.planning`'s command, not `change.write`'s review step) |
| `record-header` | Kind, Definition, Effects | G57; planning G81 | R336, R622, R1814a (planning R1216 for the shape) | Declared by A2 (PA29) |
| `reviewer-dispatch` | Definition | G45 | R307, R309, R310, R314, R1751b, R1759, R1761, R1844, R1845, R1851–R1857, R1859, R1860, R1866, R1867 | The round guard within one count (R1867, R1761 with G27's R1869). 5b: the packet names the calling steps' criteria and `Against` references, the coverage and rigor, as structured fields (AU2; `framework.md` `review.worker` Notes and `read-product`, schema §3): not presiding-agent summaries, so R1844's exclusion holds |
| `reviewer-dispatch` | Effects: containment limits | G45 | R309, R1844, R1851 | Recorded in the review entry (confirmed, see open questions) |
| `reviewer-dispatch` | Effects: nothing usable, refused or inadmissible | G45; schema §6 | R1845, R1856 | 5b, owner Q1 (2026-10-26): by failure mode; a moved repository reuses the report in context; a technical failure takes bounded recovery, one retry, then the owner chooses; the kit's external handoff is M7 |
| `reviewer-dispatch` | Effects: usable-or-unusable decision text | G45 (re-targeted from G2); owner decision O1 | R311, R312, R313 | New in pass 4b (A8): the helper inserts the decision text with a flagged result |
| `reviewer-dispatch` | Definition: who invokes it | G45; schema §3 "Batches and interruption", §6a, invariant 16 | — | 4c: invoked for the review steps of `review.planning` and `review.delivery`, the actions carrying `Isolation`; one dispatch serves an action's batch of review steps, which the existing one-reviewer-per-target-and-baseline rule (R1761) already implies. 5b: the batch rule is schema §3's, not invariant 14's (AU9) |
| `session-launch` | Definition, Effects | G46 | R9a, R10b, R105, R229, R230, R238a, R240d, R243, R246, R249, R252, R272, R273, R408, R620a, R621, R626, R629, R1858, R1914, R2236, R2237, R2240, R2241, R2243, R2256, R2265, R2266, R2282 | The launch confirmation setting is A1 |
| `target-creation-check` | Definition, Effects | G47 | R409, R453, R454, R456, R457b, R461, R462, R2227–R2229, R2231–R2233 | R462's cut sentence carried by `owner.authority` |
| `worktree` | Definition, Effects | G48 | R87, R179a, R190, R196–R198, R201, R204, R210, R211, R214, R215, R406, R466b, R467, R470–R472, R474, R628, R1910, R1912, R1913, R2095–R2097, R2133–R2135, R2139–R2143, R2145, R2149, R2219, R2249, R2250, R2252 | Paseo internals `left-to:kit-mechanics` |

## Profiles

| Item | Field | Groups | Rows | Note |
|---|---|---|---|---|
| `planner` | Model, Definition | G58 | R325 | adds to planning G82; O5 confirmed. PA14: merged into the whole item in `drafts/planning.md` (traced in `drafts/planning.mapping.md`) |
| `worker` | Model, Definition | G59; `framework.md` | R327 | |
| `reviewer` | Model, Definition | G60; `framework.md` (2026-10-26) | R287, R326, R1738 | |
| `user-selected` | Model, Definition | G61; `framework.md` | R1757b, R2263, R2269 | Model "the pair the owner names" is G61's first sentence (confirmed, see open questions) |

## PA14 catalogue merge

The four items that stay in `drafts/frame.md`, merged with the planning text (remediation R2+R4 part 2). Paragraphs or sentences by lead, the group each draws on, the sentences cut because the other text already stated the condition (quoted, with the group they came from), and what was not carried or is left for the owner. The rows behind each group are in the item's Kit source; no row changed.

| Item | Parts (→ groups) | Duplicates cut (quoted, group) | Not carried; conflicts |
|---|---|---|---|
| `blocked-route` | One default route to `review.dispose`, what blocked means, distinct from a stop (G55); the causes: input, contradiction, failure, overlap, reconciliation (G80), then the missing prerequisite artifact, the partial write, the incomplete correction packet, unbounded coverage and untrusted baseline facts, the isolated review's failure (G55); the return condition (G80, narrowed at A3 to one concrete blocker); the blocker entry and the exact proposal (G55) | G80 "Every action has the default `blocked` route" (G55 "Every action has one default `blocked` route … stated here once"). G55 "a prerequisite artifact the action reads that is missing (the action asks nothing and reconstructs nothing)" restates G80's "required input is missing … rather than reconstructing"; kept as that cause's instance, with "asks nothing". G55's lead-in "besides the input, contradiction, failure, overlap and reconciliation causes" cut: G80's list is now in the Statement | G80's target "the routing layer": not carried, the owner set the target to `review.dispose` (schema §6, 2026-10-26; departure F3). G80's "Cut: kit-specific checkpoint mechanics" stays cut. **Conflict settled (owner, 2026-11-02, A3):** G80 "Return through it only when one exact owner decision or one concrete blocker remains" against G55 "distinct from a stop, where one named owner permission or material decision is the remaining condition"; G55's reading is kept and G80's "one exact owner decision" is not carried, recorded in the Kit source |
| `record-header` | Who writes the header (G81 and G57, merged); the shape (owner decision of 2026-10-27, R1216, in both); the base commit (G57); the approval in the entry (G57 and G81, merged); reusing an earlier owner message (G81); the pre-write declaration as the header plus the route's commit and trailers, working mode and target the routing layer's (G81); the later-boundary direction, the session direction, no directive registry, the receiving action's check (G57) | G81's shape sentence ("a front-matter block of `key: value` lines … sequence items carry their fields as `key: value` lines"), the same as G57's. G81 "The approval is preserved in the entry itself; there is no separate confirmation artifact" (G57 "the approval an entry rests on is preserved in the entry itself … no separate confirmation artifact exists"). G81 "Every entry starts with the header the command writes" and G57 "The helper writes the header" are one clause: "which the command writes through its helper" | G81's "(Until 2026-10-27: one line …)" is history, not carried (it is in the distillation). G81's "the kit's pre-write declaration" reads "what an action declares before it writes"; the kit's name is in the Kit source. No conflict |
| `admission` | Run by every command; the frame admits the action and the write, from the records, no stored mode and no entry naming the action, a frame entry grants no further effect (planning G72, carrying G36's sentence); the change identity and root check (G36); the facts observed by the command (G36); immediately before the commit (planning G72); the transfer checkpoint (change G36, R140b); entry authority never waives it (G36); never agent-facing (both) | G36 "read from the records, never from a stored mode or the fact that an entry names the action" (planning G72 "reading the records; no stored mode, and no entry merely naming the action, supplies admission"). "Never agent-facing" (both). Effects "None on the working tree or the records. A contradiction returns the action `blocked` before the procedure" (both) | Planning G72's "to the routing layer" in Effects: not carried, the default blocked route goes to `review.dispose` (schema §6; departure F3); Effects now say "by the default blocked route". "Replaces the kit's per-skill admission gates and 'immediately before the write' checks" (both) moved to Kit source (provenance out of the Definition). No conflict |
| `openspec-show` | Called from a step; one spec in full or one change's artifacts (both); for `project.spec-text` (planning G22); the `--deltas-only` inventory and the CLI version (G43); the CLI's behaviour is OpenSpec's (both) | The planning Definition's first two sentences and its Effects, the same as the frame's | none |

## Departures

From the kit, with reasons (recorded in `conversion/frame/for-owner.md`):

- **D1.** The first delivery review is isolated only at Focused, Deep or Adversarial rigor; the kit isolates every first delivery (G28, R1755a). Owner's choice, 2026-10-25.
- **D2.** The kit's five response classes and four dispositions become accept, narrow or reject with class (fidelity, substance) and reach (objective, research, sequence, meaning, plan, delivery); `defer` is reject with the reason or a new idea; `pending owner decision` is re-entry at the proposing action's stop, since `review.dispose` holds no owner stop (G26: R1768, R1770, R1732a). Reason: M14, M2, M9.
- **D3.** The kit's four stable label classes are not carried; the intent's numbered done items, each task's proof and the review entry's numbered lines replace them and keep the rule that a number never changes from first record to archive (G53: R1891, R1993, R1994). Reason: M4, M14.
- **Composition worktree** (G24: R483, R484): its mechanics are `left-to:kit-mechanics`, a drop the owner may want back; the in-workflow overlap rule survives in `planning.unique-meaning`.
- **D4 (owner 2026-10-26, Q3).** A delivery is never effectively new on its own: effectively new is the approved plan's property and carries forward to that plan's first delivery review; a rebuilt delivery under an unchanged plan is a correction, reviewed in context. The kit let the agent class a later delivery effectively new (R1755a).
- **D5 (owner 2026-10-26, Q1).** An isolated review's failure is handled by mode (a moved repository reuses the report in context; a technical failure gets bounded recovery, one retry, then an owner choice); the kit admitted no partial result and routed to an external reviewer (R1845, R1856; M7).
- **No new departure in pass 4c.** The re-pointing moves the independent plan and delivery review duties, and the execution approval, from steps of `change.write` and `change.execute` to the gate actions the owner restored; every condition is kept (for-owner A12).
- **No new departure in pass 4b.** The two observing helpers (`git-changes`, `openspec-apply-instructions`) name mechanisms the kit's runtime already performs; the O1 placement moves a duty between kit-side elements, not away from the kit; the preamble's blocked target is the owner's 2026-10-26 decision, already in the schema.

From the framework's current shape (recommendations for the owner, who authors `framework.md`):

- **F1. `review.isolation` carries four sentences the framework draft lacks**: the agent may only propose "effectively new" with its reason; an owner request need not say isolated, fresh or sub-agent; the owner-requested review is dispatched from the planning session (G28; C1 confirmed: the kit's "the session where the owner asked" meant the owner opening a new session, and planning now continues in one); the owner may ask for an in-context review instead (R1743; restored in 5b).
- **F2. `build.coding` and `docs.agent-instructions` carry the kit's conditions behind the framework's shorter wording** (G6, G7); the framework's six bullets for agent instructions are the summary of this statement.
- **F3. The preamble's default `blocked` route goes to `review.dispose`** (G55; schema §6, 2026-10-26), where planning G80 still says the routing layer.

## Open questions

- **Q1.** *Settled by the PA14 catalogue merge: the topics here carry G80 and G81 merged in.* **Where do the planning preamble topics get drafted?** Planning G79–G81 have no item in `drafts/planning.md`; this file's `blocked-route` and `record-header` are addenda to statements that exist only in the planning distillation. Recommendation: when authoring `framework.md`'s preamble, read G80 and G81 from `conversion/planning/distillation.md` and these addenda together; or let the planning owner review add a `# Preamble` to `drafts/planning.md`. No design change.
- **Q2. `integrate-paths` (decided 2026-11-02, A3: callable on its own).** The read-only report `integrate` takes its paths from (G39: R398, R497, R499, R530) was first kept as text in `integrate`'s Definition. The owner chose to make it callable on its own, because today's Change Complete calls it separately; it is declared as the command `integrate-paths`, and the rows stay at `command:integrate`.
- **Q3. The containment limits under Effects (confirmed).** `reviewer-dispatch`'s Effects say the limits are recorded in the review entry with the result (G45: R309, R1844, R1851): what the command leaves in the records is an effect, and the limits are not agent-facing instruction. The limits themselves stay in the `reviewer` profile's Definition.
- **Q4. `user-selected`'s Model (confirmed).** "The model and reasoning pair the owner names" is G61's first sentence (R1757b); no group gives another Model line, and the profile has no role of its own in `model-roles`.
- **Q5.** *Settled by the PA14 catalogue merge: the whole item in `drafts/planning.md` carries `project-context`.* **`project.context`'s Observed by stays empty** until the fact check in `bin/lib/framework.mjs` loads every drafts file's commands (T4); the value is `project-context` (`drafts/planning.md`).
- **Q6. Applies for `build.coding`** is drafted `pasted`; the owner may prefer `linked` if the executor's rendered text grows too long. The other Applies values are the planning drafts' (Q5 there, decided: as drafted). *Decided (owner, 2026-11-02, A3): pasted.*

## Held items from the checkpoint move (fdc4dc43 → 64424a6f)

Added in A0 (`openspec/changes/move-conversion-kit-checkpoint`). The draft
text was not rewritten. Each item names the frame rows (unless marked) that
now feed a drafted item, and the rows they replace. The classifier sitting
(task 2.1) resolved the rows that were at `review:`. The drift register
(`conversion/drift/register.md`) names the archived change behind each one.

| Held item | Draft item | New rows (replaced rows) | What changed in the kit |
| --- | --- | --- | --- |
| KM-1 | `blocked-route` | R2345b (R1755b) | The split of "Automatic Change Review isolates only the first delivery" was redone. This piece says `Unbounded` coverage stops for requalification, and missing or untrusted baseline facts fail closed. |
| KM-2 | `context-rules` | R2369 (R226), R2371 (R248) | Paragraphs renumbered only; update the Kit source citations. |
| KM-3 | `model-roles` | R2298 (R217), R2310, R2365, R2370 (R227) | Layered role profiles (host file and change overlay), and the profile preview names the layer that supplied each tier. |
| KM-4 | `openspec-archive-rehearsal` | R2327 (R399), R2329 (R543), R2330 (R546), R2331 (R547), R2343, change R437 | The rehearsal checks staged whitespace against the base and takes `--run-integration-check`, which runs the declared pre-integration check on the merged tree before the real archive (change R437). |
| KM-5 | `plan-readiness` | change R422a (change R76), change R423b (change R56b) | The validation pieces of the Initiate and Update write steps, re-split after the whitespace check was added to them. |
| KM-6 | `reviewer-dispatch` | R2346 (R1866) | The coverage refusal comes before any option error. |
| KM-7 | `session-launch` | R2311a, R2311d, R2311f (R238a), R2313, R2323 (R273), R2344a, R2344d (R621), R2352a (R2236), R2354 (R2256), R2357 (R2282), R2372 (R249), R2374 (R252), R2375 (R272), R2379a (R408) | The `launch-approval` policy applies first; direct-launch checks; `start` blocks with a time limit and is never rerun once returned. Launches for Roadmap Develop and Improvement Capture are not this item's: each is a session outside any route, started on an owner request, so R2311b, R2311h, R2314, R2316, R2317, R2319, R2320, R2359, R2360 and R2362 go to `routing-layer:owner-messages`, held for A6, as R9b and R274 did. R2344 and R2352 are split (audit AF-6): their lifecycle parts are here, and their Roadmap Develop and Improvement Capture parts (R2344b, R2352b) go with those rows, as do the helper's non-change form (R2379b) and the planner profile's two workflows (R2376b). Complete's same-session Roadmap Develop continuation (R2344c) is superseded:M2. |
| KM-8 | `user-selected` | R2300, R2356 (R2269), R2377b (R329) | The owner-named pair needs both model and reasoning level, and is the highest profile layer for one launch. |
