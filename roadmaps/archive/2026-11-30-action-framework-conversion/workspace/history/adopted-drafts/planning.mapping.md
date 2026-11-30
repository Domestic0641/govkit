# Mapping: planning drafts → groups → rows

A2 (clean-planning-mapping, 2026-11): PA16 rows moved to Part A (G91–G93), the review steps and review records traced, Part F cites the AU12 rows.

A3 (answer-conversion-open-questions, owner 2026-11-02): owner answers, not new rows. `idea.intent`: `read-context` (proportional spec reading), `develop-objective` and `approve-and-pursue-now` (the decision boundary, B1b H1; overlap with another idea's sequence flagged for the owner's disposition), `write-intent` and `review-intent` (repairs inside the shape), Notes (PA20, routing). `idea.propose-sequence` Notes (a one-item sequence). `change.propose` `approve-meaning` and Notes (overlap flagged for the owner's disposition). Write rules: `idea` (sequence entry replaced), `idea-ledger` (`subject` proposal and design). `project.context` (one rule). `research` Kit source (PA32 confirmed). The STATUS decision log of 2026-11-02 is the source.

A4a (adopt-planning-frame-change-drafts, 2026-11): settled wording, not new rows. `idea.intent` Notes (the two-record Context form, schema §6a); `idea.propose-sequence` route `single change` (writes `idea` on a correction that left one item) and Notes; `research` Write rules (plan entry with the experiment gate record; report source date or version and the exploratory or confirmatory label). Adopted into `framework.md` with the other items of `drafts/planning.md`.

Pass 4b (distiller, Claude Fable 5.1, 2026-10-25). For each action in `drafts/planning.md`: every step, field, record and route, the distillation groups it carries (`conversion/planning/distillation.md`) and the ledger rows behind them (`conversion/planning/ledger.md`). Then the departures from the kit and from the framework's current shape, with reasons, and the open questions for the owner. Rows R1174–R1199 have source `decision:M<n>`: elements that come from the register, the framework's routes or the schema rather than from kit text (distillation Part E).

Rules cited by the steps were drafted under `# Rules` from G40–G70 and live in `drafts/rules.md` since 2026-10-26 (see "Rules drafted"); their rows are in each item's Kit source. Facts, helpers, information and the planner profile are pass 4a's (G71–G82).

PA14 catalogue merge (remediation R2+R4 part 2 of the propagation audit, distiller, Claude Opus 5.5, 2026-10-27; owner decision of 2026-10-26: whole items, no addenda; audit PA14). Every catalogue item is now drafted once, whole, in one file, as the rules merge did for the rules. In `drafts/planning.md`: `research`, `project.context` and `planner` carry the frame workflow's former addenda (frame G54, G35, G58) merged in; the merge is traced under "PA14 catalogue merge" below. Moved out, each leaving a one-line pointer: the `change` item (planning G77, the proposal and design entries) into the whole item in `drafts/change.md` (traced in `drafts/change.mapping.md`); `admission` (G72) and `openspec-show` (G22) into the whole items in `drafts/frame.md`, the frame workflow's (traced in `drafts/frame.mapping.md`). The two action rows below whose Note names the `change` item now say where it is; no ledger row, group or destination id changed.

## idea.intent

| Element | Groups | Rows | Note |
|---|---|---|---|
| Purpose | G1 | R1024, R1143, R1150 | Capture of a defect, finding, enhancement or capability idea folded in (an improvement is an idea whose intent is written here and that no change names yet, M2; "parked" until 2026-10-27) |
| Context: same | G2 | R207–R211, R1068, R1069 | The no-reviewer condition is in Notes; the field holds only the value |
| Profile: planner | G82 | R1151 | |
| step `read-context` (observe) | G4, G90 | R168a, R9b, R294, R296–R298, R299a; R1214 | Ref facts `project.inventory`, `project.context`, `project.spec-text`, `idea.summary` (owner 2026-10-27: every idea's current summary, for related targets and overlapping work); helper `openspec-show`. Every action re-reads the idea's records on entry (no resumption, owner 2026-10-27) |
| step `develop-objective` (judge, developing) | G5 | R40, R167, R195, R196, R1026 | Ref `planning.explore-stance` (G40), `planning.minimum-sufficiency` (G41), `planning.protected-meaning` (G45), `research.sources-and-depth` (G55: investigation depth, cut from G5) |
| Review on `develop-objective` (the former `develop-objective` (Review) step, 2026-10-26) (judge, developing, Stop only if) | G6, G7 | R199, R201, R202, R204, R1030, R1034, R1044, R1066, R1219; stop R205, R1067 | Ref `review.rigor` (G52), `planning.minimum-sufficiency`, `planning.outcome-fidelity` (G42–G44). Owner 2026-10-27 (R1219): overlap checked at two layers, the objective here from every idea's summary and the accepted specs, the solution at change.propose › review-solution |
| step `approve-and-pursue-now` (judge, deciding, Stop always) | G8, G9, G83 | R376, R382, R197, R215, R1046; stop R220, R392a, R505b, R1048, R1156; R1205 | Ask batches approval with the route-elsewhere escape (M9; owner 2026-10-25); the pursue-now-or-park choice went with the parked state (owner 2026-10-27: options approve and pursue now, revise, route elsewhere); Ref `owner.authority` (G65), `owner.clear-communication` (G66) |
| step `write-intent` (act) | G10 | R230–R234, R771, R1049, R1070 | Fidelity check stays here: no review covers the intent (owner 2026-10-25). Blocked if from G80's "a written entry cannot be reconciled with its approval" |
| step `review-intent` (review) | G89 | R1213 | The intent's fidelity proof; no later review covers the intent |
| step `record-evidence` (act) | G11 | R179, R727 | Sanitized under `records.privacy` (G49, always, so not cited) |
| record `idea › intent` | G83, G74 | R1197 (content: R164b, R379, R381, R843) | Produced by `develop-objective` and `write-intent`, as schema §10 |
| record `research › report` (conditional) | G83, G11 | R1198, R179, R727 | Schema §11 open point: a conditional record |
| record `idea-ledger › review` | G89 | R1208 | One entry per run; lines review-objective, review-intent |
| route `pursue now` → idea.research | G83 | R1174 | No route write: the records are committed by every terminal route |
| route `park` → parked (removed 2026-10-27) | G12 | R245, R375 (now `superseded:M2`) | Owner 2026-10-27: no parked state, no resumption; the pursue now route commits the intent and the owner returns when they choose |
| route `route elsewhere` → governance.routing (re-route) | G83 | R1205 | Owner escape at the approval stop (owner 2026-10-25): overlap with an existing target; nothing written |
| Notes | G2, G3, G12 | R212 and the above | |

## idea.research

| Element | Groups | Rows | Note |
|---|---|---|---|
| Purpose | G13 | R1168 | The owner's purpose text kept; the research decision path added as the order in which the rules are cited |
| Context: same; Profile: planner | framework | — | Owner's values; no kit row (the kit has no planning-side research planner) |
| step `research-needed` (judge, deciding) | G14 | R289 | Renamed from `is-research-needed-and`. Options as the framework's three answers (owner 2026-10-25); "some now" replaces "yes" so each option reads as an answer |
| step `plan-questions` (judge, developing, Stop only if) | G15 | R474a | Renamed from `which-questions-sources-and`. The framework's "Stop: only if cost or time is significant" moved here from `research-needed`: the plan exists only after this step, and it is what the owner approves (Q5, principle 8). Ref `research.credible-choices` (G56), `evidence.least-elaborate-method` (G59), `evidence.experiments` (G61: the gate record goes in the plan) |
| step `conduct-where` (judge, deciding, Produces plan) | G84 | R1175 | Renamed from `conduct-it-in-this`. Selects between the two following steps, not a route, so it produces the plan (template: "answered here or delegated") to satisfy invariant 1 |
| step `conduct-here` (observe) | G84 | R1176 | The planner's own answering of kept questions; cites the same rules as research.execute's `investigate` (dedup rule 2) |
| step `delegate-research` (delegate) | G84 | R1177 | Invokes research.execute; Passes the plan's packets; Expects the return's drafts; Then `review-research` (was `assess`, absorbed 2026-10-27). Replaces the framework's `conduct` and `another round` routes (departure F1). Blocked if: a unit returns nothing usable (schema §6; the retry is the resolver's, so the in-step retry clause was dropped in 5b, audit finding B) |
| step `review-research` (review; absorbed the `assess` judge step on 2026-10-27) | G84, G57, G59 | R1178, R1181, R1212, R1218; R421a, R1073 (spot-check claims against sources, resolve or flag contradictions: the review entry's lines and Limitations, since the assessment template is retired); R1113–R1115 (repeating a round the same way is not a new round: the reassessment duty, "instead of adding another stage") | Owner 2026-10-27: the research assessment is this step's lines, one per question; a corrected line is another round within the round limit; "objective in question" is an open line whose reach is the objective, routed by review.dispose to idea.intent; no unproductive stop. Was `assess`, renamed from `is-the-plan-answered` in 4b. Options the owner's, with "park" in place of "unproductive" (owner 2026-10-25, Q2: unproductive is the stop condition, park one of its answers); "objective in question" replaces "intent in question" (vocabulary) and selects the research complete route (Q1: no backward route; review.meaning.dispose routes it). The two sentences the audit found unsupported (§2 D) now cite G57 and G59 |
| record `research › plan` | G84 | R1182 | Was three route writes in the framework; every completion leaves one (owner 2026-10-21) |
| record `idea-ledger › review` | G89 | R1209 | Only when research was conducted |
| route `no research` → idea.propose-sequence | G84 | R1179 | Passes intent and any supplied report |
| route `research complete` → idea.propose-sequence | G84 | R1180 | Writes the report entries; decided by `review-research` with no line open (owner 2026-10-27; "objective in question" now leaves by the findings route) |
| route `park` → parked (removed 2026-10-27) | G84 | R1204 (now `superseded:M2`) | Owner 2026-10-27: no parked state and no unproductive stop; at the round limit the line stays open and review.dispose stops for the owner |
| Notes | G84 | R1175–R1182, R1204, R1218 | |

## research.execute

| Element | Groups | Rows | Note |
|---|---|---|---|
| Purpose | G85, G13 | R1185, R1168 | |
| Context: fresh; Profile: worker | framework | — | Owner's values (2026-10-21: a fresh session per delegated unit) |
| step `investigate` (observe) | G85 | R1183 | Text condenses the research rules' observe duties (G55, G57, G58, G59, G61) into the worker's procedure; the rules are cited, not restated at length. Blocked if from G80 (missing, truncated or inconsistent input) |
| step `what-is-established` (judge, developing) | G16 | R421b | Renamed from `what-is-established-and`. Report content from G73 (R131d, R180a, R409, R417a, R467a, R664, R666, R1096, R1103) and the report template; the permission limit cites `owner.authority` |
| route `return` → caller | G85 | R1184 | Drafts report entries of kind answered; idea.research's routes commit them |

## idea.propose-sequence

| Element | Groups | Rows | Note |
|---|---|---|---|
| Purpose | G17 | R935, R1142 | |
| Context: same; Profile: planner | framework | — | |
| step `single-change-or-sequence` (judge, deciding) | G18, G46 | R68g (and R938, R418b via `planning.change-boundaries`) | Ref `planning.change-boundaries`, `roadmap.sequencing`, `planning.minimum-sufficiency` |
| step `what-sequence` (judge, developing) | G19 | R103b, R129a, R152, R601a, R659, R971, R85 | Ref adds `planning.explore-stance` (G40 names this step), `planning.outcome-fidelity` (G43: supporting work as its own item), `evidence.reuse-truthfully` (G60: consume earlier evidence as input); fact `project.context` (G71) |
| step `approve-sequence` (judge, deciding, Stop always) | G20, G54 | R133b, R522b; R651, R1003 (whole conditional journey, approval reuse) | Ask batches the entry and the first item (M9); start-now-or-park went with the parked state (owner 2026-10-27) |
| step `write-sequence` (act) | G86 | R1187 | Fidelity for the sequence is review.sequence's (owner 2026-10-25), so no fidelity text here. The framework's "status approved" is not carried: the entry has no status field of its own (its approval is the header's approval field and the Owner approval section), and items carry no status either (derived, G88) |
| step `review-sequence` (review) | G91, G89 | R140c, R143, R144, R480, R483, R484, R953, R975, R1001; R1210 | Readability and link clause (R144, R953, R1001); Explore read-only at Deep or Adversarial rigor (R140c, R480, R483); R480's packet clause dropped for the self-check (A2) |
| record `idea › sequence` (conditional) | G86, G75, G88 | R1199 (content: R94b, R652–R657, R677, R964, R999) | Written only when the work is a sequence (owner 2026-10-25, after the 5a audit; schema §11, as `research › report` at idea.intent). Settles audit finding C |
| record `idea-ledger › review` (conditional) | G89 | R1210 | Only when the work is a sequence |
| route `sequence written` → change.propose (review.sequence retired 2026-10-26) | G21 | R112b, R136 | Passes intent and research |
| route `park` → parked (removed 2026-10-27) | G86 | R1188 (now `superseded:M2`) | Owner 2026-10-27: no parked state |
| route `single change` → change.propose | G86, G88 | R1189, R1200 | Writes the idea-ledger sequencing decision entry (single change, and why; no approval), owner 2026-10-25 after the 5a audit |
| Notes | G17, G53, G88 | R935; R689a, R690a, R1202 (statuses are derived; governed update re-enters) | |

## change.propose

| Element | Groups | Rows | Note |
|---|---|---|---|
| Purpose | G87 | R1186 | |
| Context: same; Profile: planner | framework | — | |
| step `what-solution` (judge, developing) | G22 | R43a, R300, R317 | Ref adds `planning.explore-stance` (G40 names this step), `planning.compose-existing` (G47), `evidence.reuse-truthfully` (G60), `roadmap.relationship` (G53: a sequence item stays inside its item); facts `project.spec-text`, `project.context`; helper `openspec-show`. Produces proposal and design (the developed content; written at `write-meaning`) |
| step `review-solution` (review) | G87, G6, G92 | R1190; the pattern of G6: R199, R201, R202, R204 (R1030, R1034, R1044, R1066 for the no-reviewer and rigor conditions); R601c | The intent's quality pass (G6) applied to the solution; no Stop: findings batch into the approval (M9). R200 (pointer) and R203 (`review.rigor`, cited in Ref) are not part of the pattern (audit §2 F); Refs minimum-sufficiency and explore-stance; later-item clause (A2) |
| step `target-name` (judge, developing) | G87 | R1191 | No Options: the name is not chosen among enumerable alternatives; it is approved at `approve-meaning` |
| step `single-change-or-sequence` (judge, deciding) | G23, G53, G88 | R579b; R690c, R925 (planning ahead of an unmet prerequisite); R1201, R1202 | Ref adds fact `sequence.item-status` and helper `sequence-status`: the dependency check reads the derived statuses (owner 2026-10-25, after the 5a audit) |
| step `approve-meaning` (judge, deciding, Stop always) | G24, G25, G87 | R45c, R511–R517, R522c, R557a, R813, R928b, R930b, R518; stop R524a; R1206, R1207 (the route-elsewhere and withdraw escapes, owner 2026-10-25) | The effect-envelope field list stays in the design (Information `change`, G77, in `drafts/change.md` since PA14); the Ask names what the owner weighs. "The credible baseline and what was removed or routed" from G41 (show the comparison before each approval) |
| step `write-meaning` (act) | G87, G77, G88 | R1192, R1193, R1203 (content: R28b, R380, R408, R547–R555, R846, R864–R866, R868, R811, R889, R928a, R930a, R932) | The content's rules are the `change` item's proposal and design entries, in `drafts/change.md` since PA14. Runs only on "start now" (owner 2026-10-25, Q3). Blocked if the folder exists: the name was approved, so a collision needs the owner. Writes nothing to the sequence entry: the origin entry makes the item underway (owner 2026-10-25, after the 5a audit; settles audit miss 1 and finding A without a departure) |
| step `review-meaning` (review) | G93, G89 | R1221; R1211 | Post-write fidelity (A2 decision row) |
| records `change › proposal`, `change › design` (conditional) | G87 | R1195, R1196 | Only once the meaning is approved; the escapes commit nothing (owner 2026-10-25, Q3; schema §5; Q3 closed as "no home" 2026-10-27) |
| record `idea-ledger › review` | G89 | R1211 | Lines review-solution, review-meaning |
| route `meaning written` → change.write (review.meaning retired 2026-10-26) | G26 | R35b, R68d, R824a | Writes origin (G26) and the became disposition (G78: R94c); no sequence write (G88, R1203) |
| route `park` → parked (removed 2026-10-27) | G87 | R1193 (now `superseded:M2`) | Owner 2026-10-27: no park and no approved meaning carried outside the change folder (Q3 closed as "no home") |
| route `several after all` → idea.propose-sequence (re-route) | G87, G23 | R1194, R579b | Leaves mid-procedure (Q4, decided: commits nothing not yet written) |
| route `route elsewhere` → governance.routing (re-route) | G87 | R1206 | Owner escape before the write: the solution overlaps an existing target; passes intent and research; the routing layer writes the absorbed disposition (owner 2026-10-25; 2026-10-21) |
| route `withdraw` → withdrawn (end) | G87 | R1207 | Owner escape before the write: the objective or its solutions are unjustified; writes the withdrawn disposition, no change folder (owner 2026-10-25) |
| Notes | G26, G53, G24 | as above | |

## Rules drafted

The 28 rules this workflow drafted from G40–G70 (one item per rule; G42–G44 and G61–G62 one item each) live in `drafts/rules.md` since the rules merge sitting (distiller, 2026-10-26; owner decision of 2026-10-26: whole rules, no addenda), merged with the frame workflow's additions and carrying an Intent and the lead-phrase style. The paragraph-by-paragraph trace, the groups each paragraph draws on and the duplicates cut are in `drafts/rules.mapping.md`. Moved there and restated under "Departures and questions carried over": departure D2 (closed) and D3 below, and open question Q5 (Applies values, decided as drafted); where the framework item had `Status: owner`, the owner's wording is now the opening paragraph(s) of the item, marked "owner" in that file's table instead of "(The owner's wording, kept.)" in the Statement. `work.delegation` is cited (`conduct-where`) but not drafted: its rows are the frame workflow's.

## PA14 catalogue merge

The three items in `drafts/planning.md` that the frame workflow's addenda added to, now whole (remediation R2+R4 part 2). Parts by sentence or lead, the group each draws on, the sentences cut because the planning text already stated the condition (quoted, with the group they came from), and what was not carried or is left for the owner. The rows behind each group are in the item's Kit source; no row changed.

| Item | Parts (→ groups) | Duplicates cut (quoted, group) | Not carried; conflicts |
|---|---|---|---|
| `research` | Write rules: append per round, tick, supplied report (`framework.md`); evidence lives here, what a report preserves, what it distinguishes, reasoning recorded here (G73, with frame G54's "findings" and "planning implications" folded into the list); nothing recreated in the change's records (frame G54); support material (`framework.md`, owner decision G, carried so the draft is whole). Definition, Location, Entries unchanged | Frame G54 "The research artifact preserves significant sources, findings, applicability, limitations, alternatives and planning implications" (G73 "A report preserves only decision-relevant meaning: the material sources …, applicability, …, limitations, alternatives …"; the new members "findings" and "the planning implications" kept in that list). The addendum's Location and Entries, the same as the planning item's | none |
| `project.context` | What it is, applied before exploring or deciding, the action continues without it (G71 and frame G35, merged); read by the three planning actions (G71) and every other action that reads OpenSpec instructions (frame G35); never authority, never completion evidence, the conflict report, guidance when compatible, per-artifact rules (frame G35); not copied, summarized (G71); not copied verbatim unless the owner asks (frame G35). Observed by `project-context`, Use always (G71) | Frame G35 "The project's context and per-artifact rules are read from the resolved OpenSpec root … the project may have none" (G71 "read from the resolved root and absent when the project has none"; "applied before exploring the codebase or deciding" and "the action continues without it" kept). Frame G35 "They are data and constraints for the agent" (G71 "Constraints for the agent to follow") | **Conflict settled (owner, 2026-11-02, A3):** G71 "do not copy them … into any entry" (no exception) against frame G35 "Nothing … is copied verbatim into an artifact, an implementation file, a spec or a summary unless the owner separately asks for that content"; one rule with frame G35's exception, the Definition's last paragraph, recorded in the Kit source. The frame's empty Observed by (T4) is not carried: the planning value stands |
| `planner` | Model (frame G58: the kit's planner role through `model-roles`); Definition: runs in the owner's planning session (`framework.md`); which actions render for it (frame G58); the CLI read-only (G82); the delivery review's reviewer role (frame G58) | none: G82 names no Model, so the planning item's placeholder ("not set by the planning groups … left for the owner or the frame workflow") is replaced by the frame's value, not merged | none |

## Departures

From the kit (recorded in pass 3, `distillation.md`, and in `for-owner.md` D1–D4):

- **D1.** An idea left at its intent carries no recommendation or alternatives until pursued (G5, R196; M2; "parked" until 2026-10-27).
- **D2.** Closed (owner 2026-10-25, after the 5a audit): the stance's one-question-at-a-time is cut and the owner's wording of `owner.requests` governs questions and decisions alike (G40, G68, R260).
- **D3.** `evidence.experiments` links to the readiness method and summarizes its core safeguards (G62).
- **D4.** A research artifact exists although the kit's evidence contract requires none (G73, R1096).

From the framework's current shape (new in pass 4b; the owner authors `framework.md`, so these are recommendations):

- **F1. `idea.research` delegates through a delegate step, not routes.** The framework's `conduct` and `another round` routes of kind next lead to research.execute, whose only route is a return. Schema §3 and §6 make the caller of a return a delegate step, and the owner's 2026-10-21 decision says the planner's session waits. So the loop (plan, conduct here or delegate, assess, another round) is inside `idea.research`, and the research plan becomes the action's Record instead of a write on three routes (R1175–R1182).
- **F2.** Withdrawn (owner 2026-10-25, Q1): "objective in question" selects no route of its own; the research completes and review.meaning.dispose routes the correction back. A planning action has no backward route (R1181 re-targeted to `assess`).
- **F3. The research-plan stop moves from `research-needed` to `plan-questions`.** The plan the owner approves exists only after the questions, budgets and stop conditions are set; the stop condition (significant cost or time) is unchanged.
- **F4. Labels renamed** with one ledger-wide replace: `research-needed`, `plan-questions`, `conduct-where`, `assess`, `what-is-established`; the owner's option text "intent in question" reads "objective in question" in the new vocabulary.
- **F5. `develop-objective` (Review) and `write-intent` are richer than the framework's**: the quality pass carries the kit's conditions (G6, G7) and the write step the fidelity check (G10), because no review covers the intent (owner 2026-10-25).
- **F6. `write-meaning` has `Blocked if: a change folder of the approved name already exists`.** The kit's target-creation refusal, as a blocked cause rather than a step.

## Propagation of the owner's decisions of 2026-10-27 (distiller)

Applied to `drafts/planning.md` and traced above: no parked state (the four park routes removed, their rows `superseded:M2`; the "approve and park" options gone; G12 kept as the record); `planning-ledger` renamed `idea-ledger` (every element and group name); the research assessment absorbed into `review-research` (R1178, R1181 re-pointed; R1218); the fact `idea.summary` declared in the Facts section from R1214 (G90) and cited by `read-context`; the two-layer overlap check at `review-objective` and `review-solution` (R1219); the idea artifact's intent entry declares `summary`; the Information items' header sentence replaced by the front-matter block (R1216, G81); the `resumed`, `re-scope` and `meaning reconfirmed` entries removed from `idea-ledger` (R1215, R1217). Q1, Q2, Q3 and Q9 below are revised by those decisions as noted in each.

## Open questions

All nine were decided by the owner on 2026-10-25 (STATUS.md decision log) and are applied in the drafts; the text below is the record of each question, with the decision first. Q1, Q2, Q3 and Q9 were revised on 2026-10-27 (see the propagation section above): "objective in question" is now an open review line routed by review.dispose to idea.intent; there is no unproductive stop and no park; Q3 is closed as "no home"; the disposition keeps withdrawn, became, absorbed, realized and there is no resumed entry.

- **Q1.** Decided: no re-route; the question travels forward and review.meaning.dispose routes it back as far as it reaches. **Where does "objective in question" go?** Was drafted as a re-route from `idea.research` to `idea.intent` (F2). Alternative: keep it as a Stop only, and let the owner's answer be routed by the routing layer. Recommendation: the re-route, because the preamble names the destination and the action holds the evidence.
- **Q2.** Decided: a park route, decided at the unproductive stop. **"Unproductive" research.** Was drafted as a Stop at `assess` whose answers are another round, proceed on the evidence at hand (then `complete`, with the limitation in the assessment), or revise the objective (Q1). There is no park route from `idea.research`; parking from here would be an owner message through the routing layer. Should `idea.research` have a park route like the other planning actions?
- **Q3.** Decided: the change folder is created only on "start now"; the parked disposition carries the approved meaning; re-approve on resumption. **Parking after the meaning is approved.** As first drafted, `change.propose`'s park route left a change folder with proposal and design on the default branch for an idea whose disposition is parked, with no `became` entry. Either the folder is created only on "start now" (write-meaning conditional on the answer), or the parked disposition names the folder. Recommendation: create the folder only on start now; on park, write proposal and design nowhere and keep the approved meaning in the conversation record only. That contradicts "approve, write" (M1) for the park case, so the owner decides.
- **Q4.** Decided: a terminal route commits the records whose producing step ran (schema §5, invariant 4). **A mid-procedure re-route and Records.** "several after all" leaves `change.propose` before the proposal and design exist, yet invariant 4 says every terminal route commits the action's Records. Schema §6 allows the mid-procedure re-route. Suggest the schema say that a re-route taken before a Record's producing step has run commits nothing for it (schema §11 material). The same question for `idea.propose-sequence`'s single change route (audit finding C) is settled: `idea › sequence` is a conditional record and the route writes a sequencing decision entry (owner 2026-10-25, after the 5a audit); schema §11 now says a terminal route commits the records whose producing step ran, which would settle this one too.
- **Q5.** Decided: as drafted. **`Applies` values.** Chosen by length and moment of use (above). The owner may prefer `pasted` for every rule a planning step cites, since the planner's context is where judgment happens.
- **Q6.** Decided: split; the design carries the meaning, the tasks the readiness work (the `change` item's Write rules now say so, in `drafts/change.md` since PA14). **The experiment plan's home** (G77, open since pass 3). Recommendation was: split by the gate rule's own line (G61: "the exact tool or runtime source may stay as readiness work, the meaning may not"). The design carries what the owner approves as meaning: the gate result, the frozen claim, each measure's meaning and unit, the effect envelope for the runs, and the stop conditions. The tasks carry readiness work: validators, adapters, setup and run identities, diagnostics, prerequisites that must pass before scored dispatch. `change.write` would then write the readiness part; the 4a `change` item's Write rules keep the whole plan in the design until the owner decides.
- **Q7.** Decided: outcome applies to answered reports only. **`research › report` outcome for a supplied report** (4a handoff item 4). Drafted: `record-evidence` writes kind supplied and leaves outcome as the template says (what it shows and what it does not). The property's value list should either gain "supplied" or apply to answered reports only.
- **Q8.** Decided: kept. **`conduct-where` produces the plan.** It is a deciding step whose answer selects a step, not a route; the schema has no "selects a step" case, so it satisfies invariant 1 by producing the plan (which records the choice per question). If the owner prefers, it can be text inside `plan-questions` and lose its Options.
- **Q9.** Decided: the drafts' list (withdrawn; resumed is its own entry); the disposition template corrected (records never move). **Planning-ledger definition.** The framework listed dispositions as "parked, resumed, became, absorbed, realized"; the 4a draft and G78 have withdrawn instead of resumed, and resumed is its own entry. One of the two should change (4a handoff item 2). The disposition template still says "became" moves the records into the change's folder, which contradicts M2 (4a handoff item 3).

## Held items from the checkpoint move (fdc4dc43 → 64424a6f)

Added in sitting 4 of `openspec/changes/move-conversion-kit-checkpoint`, for
audit AF-4. The draft text was not rewritten. Rows are frame-ledger rows.

| Held item | Draft item | New rows (replaced rows) | What changed in the kit |
| --- | --- | --- | --- |
| KM-14 | `planner` | R2376a, R2376c (R325) | The planner role's workflows now include `osgk-improvement-capture` and `osgk-roadmap-develop`. That part (R2376b) is `routing-layer:owner-messages`, with frame KM-7. The tiers are unchanged. |
