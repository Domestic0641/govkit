# Progress: planning

Every sitting reads this first and updates it last. One line per pass: who, when, what is done, where to resume. Counts come from `node bin/check-mapping.mjs planning`.

| Pass | Role | Status | Sitting notes |
|---|---|---|---|
| 1 inventory | converter | done (converter, Claude Opus 5.5, 2026-10-25) | skeleton: 1140 rows (463 headings/items, 677 prefilled paragraphs); 33 rows appended for missed text (R1141–R1173); 311 split rows; 1484 rows in all. See the log below |
| 2a classify (plain) | converter | done (converter, Claude Opus 5.5, 2026-10-25) | checker on the whole set: 1484 rows, 0 problems, 30 warnings; 478 `review:` rows |
| 2b classify (rest) | distiller | done (distiller, Claude Fable 5.1, 2026-10-25) | 1484 rows, 0 problems, 0 warnings, 0 `review:` rows, 0 `*` placeholders; 478 review rows resolved, 5 unmarked `*` rows labelled, 1 sample correction; 10 ids declared in `catalogue-additions.md`; conflicts C1–C3 in `for-owner.md`. See the log below |
| 3 distill | distiller | done (distiller, Claude Fable 5.1, 2026-10-25) | `distillation.md`: 82 groups over all 716 action, rule, fact, information, command, profile and preamble rows (95 planning-action, 103 held for change, review and complete, 422 rule, 96 catalogue and preamble); 0 problems, 0 warnings; 4 departures; no row awaits the owner. See the log below |
| 4a catalogue drafts | converter | done (converter, Claude Opus 5.5, 2026-10-25) | `drafts/planning.md`: 11 catalogue items, all `Status: draft`: information `change` (proposal and design), `idea`, `research`, `planning-ledger`; facts `project.inventory`, `project.context`, `project.spec-text`; commands `admission`, `project-context`, `openspec-show`; profile `planner`. Checker (not strict): 1484 rows, 0 problems, 0 warnings. A9–A12 and T3–T4 added to `for-owner.md`. See the handoff note |
| 4b action drafts | distiller | done (distiller, Claude Fable 5.1, 2026-10-25) | `drafts/planning.md`: the five actions (24 steps, 12 routes, 6 records) and 28 Rules items; `drafts/planning.mapping.md` written. Checker `--strict`: 1510 rows, 0 problems, 0 warnings. 26 decision rows appended (R1174–R1199, distillation Part E G83–G87); four mechanical labels renamed ledger-wide. See the log below |
| 5a audit | converter (fresh) | done (converter, Claude Opus 5.5, 2026-10-25) | `audit.md`: checker `--strict` 1510 rows, 0 problems. Sample: seed 20261025, 75 of 742 in-scope rows (68 judged, 7 held); 1 miss (R1004, surviving statement contradicts), 1 destination query (R810b); 26 decision rows, 0 misses; 84 elements checked, 2 without support, 3 light; 1 schema conflict outside Q1–Q9; 5 conditions lost (2 medium). See the log below |
| 5b for-owner | distiller | done (distiller, Claude Fable 5.1, 2026-10-25) | Part 1 (separate commit): the owner's decisions after the 5a audit propagated to the register, brief §13, schema, `framework.md`, templates, ledger (R1200–R1203, R690b re-targeted), distillation (G88), drafts, mapping, additions. Part 2: audit findings 4 and 5 fixed in the drafts and mapping; `for-owner.md` rewritten as the one-page sheet. Checker `--strict`: 1514 rows, 0 problems, 0 warnings. See the log below |
| owner review | owner | in progress (2026-10-25) | Q1–Q9 decided by the owner and propagated the same day (distiller; STATUS.md decision log). Remaining: the owner's spot-read of `drafts/planning.md` and `drafts/planning.mapping.md`. Escape routes added at both approval stops (owner, same day). Checker `--strict`: 1518 rows, 0 problems, 0 warnings |

## Converter log, passes 1 and 2a (file by file, in `sources.txt` order)

Rows = the file's rows after the pass: skeleton rows, split rows (`R<n>a`…) and rows appended at the end for text the skeleton missed (frontmatter and text under the H1 title).

| # | File | Rows | Split rows | Appended | `review:` | Checker problems on these rows |
|---|---|---|---|---|---|---|
| 1 | `.agents/skills/osgk-change-initiate/SKILL.md` | 153 | 74 | 1 (R1141) | 54 | 0 |
| 2 | `.agents/skills/osgk-roadmap-develop/SKILL.md` | 132 | 54 | 1 (R1142) | 43 | 0 |
| 3 | `.agents/skills/osgk-improvement-capture/SKILL.md` | 109 | 10 | 7 (R1143–R1149) | 45 | 0 (6 locator warnings) |
| 4 | `.agents/skills/openspec-explore/SKILL.md` | 183 | 18 | 16 (R1150–R1165) | 88 | 0 (14 locator warnings) |
| 5 | `.openspec-kit/standards/research-and-decisions.md` | 104 | 27 | 3 (R1166–R1168) | 12 | 0 (3 locator warnings) |
| 6 | `.openspec-kit/standards/planning-and-exploration.md` | 188 | 66 | 2 (R1169–R1170) | 71 | 0 (2 locator warnings) |
| 7 | `.openspec-kit/standards/change-boundaries.md` | 61 | 8 | 1 (R1171) | 7 | 0 (1 locator warnings) |
| 8 | `.openspec-kit/standards/roadmaps.md` | 79 | 16 | 1 (R1172) | 22 | 0 (1 locator warnings) |
| 9 | `.openspec-kit/standards/improvement-proposals.md` | 106 | 14 | 1 (R1173) | 24 | 0 (1 locator warning; 1 `review:` with dropped, R736a) |
| 10 | `openspec/specs/change-initiation/spec.md` | 160 | 22 | 0 | 42 | 0 |
| 11 | `openspec/specs/roadmap-development/spec.md` | 89 | 0 | 0 | 30 | 0 |
| 12 | `openspec/specs/improvement-reporting/spec.md` | 67 | 2 | 0 | 25 | 0 (1 `review:` with dropped, R1028b) |
| 13 | `openspec/specs/evidence-driven-exploration/spec.md` | 28 | 0 | 0 | 2 | 0 |
| 14 | `openspec/specs/experiment-readiness/spec.md` | 25 | 0 | 0 | 13 | 0 |

## Distiller log, pass 2b

**Sample of the converter's unmarked rows (brief §9, pass 2b).** 50 rows drawn with a seeded generator from the 702 unmarked rows that carry a duty (the 304 `out-of-scope:no duty|split|pointer` rows were excluded as trivially checkable), read against the kit source at `fdc4dc43`: R10 R32 R68r R69a R81 R94a R148 R159 R164a R192 R330 R399 R407b R421a R440 R456 R462a R473b R504 R550 R552 R554 R561c R565a R577 R587 R598a R606 R625 R627 R638 R680 R684 R701 R726 R739 R746 R769a R824a R827 R859 R909 R951 R977 R997 R1028a R1035 R1077 R1083 R1148. Result: 49 fit; 1 corrected (R1077 `left-to:kit-mechanics` → `routing-layer:target`: duplicate clearance before creating a target is the routing layer's). Three are borderline and left as classified: R69a mixes change.write's reconciliation with the readiness helper; R440 (the experiment's stop point) could equally sit in `research.sources-and-depth`; R1028a's second half is `records.privacy`. The converter's split (plain versus `review:`) was sound: no systematic error.

**What 2b did.** Every `review:` row resolved; the Note keeps the converter's guess as `2b (was …)`. Labels assigned: `idea.intent` gains `read-context` (observe), `develop-objective` (judge, developing) and `check-objective` (judge, developing, stop only if a finding changes what is presented for approval) beside the framework's `approve-and-pursue-now`; `change.write`'s `*` rows sit on `does-the-written-plan` (strict mode accepts only labels `framework.md` has for actions outside this workflow; the proposed `plan-documentation` label is in the Notes). Declared in `catalogue-additions.md`: rules `planning.explore-stance` (M12) and `records.privacy` (always); facts `project.inventory`, `project.context`, `project.spec-text`; commands `admission`, `project-context`, `openspec-show`, `plan-readiness` (helpers) and `change.write` (action command, for the change workflow to refine). Conflicts raised: C1 effect-envelope approval and plan-only; C2 completion's return to the sequence; C3 when the publication policy is asked. Drops: feature/bug classification and likely owner (R706, R1039, R1042); recommendation for a parked idea (R196, partial).

## Distiller log, pass 3

**What pass 3 did.** Grouped every in-scope row by destination into `distillation.md` under §8: G1–G26 the five planning actions (purpose, context, notes, steps, step fields, routes); G27–G39 rows held for `change.write`, `change.execute`, `change.complete` and the review actions, plus `command:change.write`, `command:plan-readiness` and the `change › specs` and `tasks` rows, as row lists with a one-line pointer and no surviving statement; G40–G70 one group per rule (`planning.outcome-fidelity` in three, `evidence.experiments` in two, by distinct duty); G71–G82 the facts, commands, information entries, preamble topics and the planner profile. Every surviving statement is in the framework's vocabulary; kit workflow names stay in the ledger. Rows re-targeted after the owner's C1–C3 decisions were distilled at their new destinations (effect envelope at `idea.propose/approve-meaning/ask`, G24; design's Effect envelope fields at G77; execution approval and completion rows held, G37–G39). The sample read in 2b was not repeated (pass 3 has no sample). Coverage verified by set comparison: 716 grouped, 0 missing, 0 duplicates after one correction (R889 moved from the held tasks group to the design group, as its converter note places it).

**Judgment calls to know about.** (1) Rules whose rows all come from the plan writer's or reviewer's context (`recovery.bounded`, `review.correction-routing`, `verification.observable-completion`, `verification.proportionate-tests`, `owner.continue-or-stop`) are distilled, not held, because a rule is a catalogue item and its id is cited by this workflow's actions or additions; the group says where it applies. (2) `planning.unique-meaning` is distilled but marked held for the routing layer (M8); no planning action cites it. (3) `information:change` is split: proposal and design rows (decisions, effect envelope, changed state, documentation result, experiment plan) are distilled in G77 because `idea.propose` writes them; specs and tasks rows are held for change (G33). (4) `fact:project.inventory`, `command:project-context` and `command:openspec-show` have no rows of their own; G4 and G22 feed them and say so for pass 4a. (5) The experiment plan's placement (design or tasks) is left open for 4b (G77, for-owner).

## Distiller log, pass 4b

**What pass 4b did.** Drafted `idea.intent`, `idea.research`, `research.execute`, `idea.propose-sequence` and `idea.propose` in `framework.md`'s action format from G1–G26, and the 28 Rules items from G40–G70 (owner-status wording kept verbatim as the first paragraph, the kit's addition after it; every item `draft`). Wrote `drafts/planning.mapping.md`: element → groups → rows for every step, field, record and route; departures D1–D4 (kit) and F1–F6 (framework shape); open questions Q1–Q9. Appended ledger rows R1174–R1199 with source `decision:M<n>` for the steps, routes and records no kit statement feeds (the checker names this form), grouped in distillation Part E. Renamed the mechanical labels with one ledger-wide replace: `research-needed`, `plan-questions`, `conduct-where`, `assess`, `what-is-established`. `for-owner.md`: A13–A16, D5, the open points for 5b.

**Judgment calls to know about.** (1) `idea.research` is drafted with a delegate step to research.execute and the loop inside the action; the framework's `conduct` and `another round` routes of kind next cannot be the caller of research.execute's return (schema §3, §6; owner 2026-10-21). The plan becomes the action's Record. (2) "Objective in question" at `assess` gets a re-route to `idea.intent`. (3) The research-plan stop moves to `plan-questions`. (4) `conduct-where` keeps its Options by producing the plan (the template records answered-here or delegated per question). (5) The approve steps' Asks batch approval with the pursue/start-or-park choice and, for the sequence, the first item (M9); the effect-envelope field list stays in the design's write rules, the Ask names the items the owner weighs. (6) `check-solution` follows `check-objective`'s pattern without a Stop: its findings batch into the approval. (7) `Applies` chosen by length and moment of use; open for the owner.

## Distiller log, owner decisions after the 5a audit and pass 5b

**Part 1 (commit `design: propagate owner decisions of 2026-10-25 after the planning 5a audit`).** Renamed `idea.propose` to `change.propose` in every live file with one regex replace (`idea\.propose(?![-\w])`), ledger, drafts and `framework.md` together; `STATUS.md`'s workflow line renamed too, its decision log not. The old name stays only in records of what happened: `STATUS.md` decision log entries (6), `audit.md` (18), this file's earlier logs (9), the three launch prompts (1 each). Item status: `write-meaning` and the `meaning written` route, and `change.complete`'s `record-completion`, no longer write the sequence entry; the status field is gone from `templates/idea/sequence.md` and the `idea › sequence` entry; `roadmap.relationship` (framework rule, G53, draft) says status is derived and neither qualifies nor blocks; the `sequence-status` helper and `sequence.item-status` fact are declared (additions, drafts, `docs/infrastructure-requirements.md` 3.9) and cited at `change.propose › single-change-or-sequence` and `review.delivery.dispose › sequence-realized`. `owner.requests` carries the owner's wording (framework, drafts G68, schema §4, M9); the stance's one-at-a-time is cut from G40, the drafts and the additions; D2 and A1 closed. The single change route writes a `planning-ledger › sequencing decision` entry (new template; entry added to the framework and draft Information items; M2); `idea › sequence` is conditional (schema §11 extended; invariant 4 read as "the records whose producing step ran"). The kit's "Proposed" status has no derived counterpart and is listed as a drop. Ledger: R1200 (`information:planning-ledger`), R1201 (`command:sequence-status`), R1202 (`fact:sequence.item-status`), R1203 (`action:change.propose/step:write-meaning`), all `decision:M4|M5` with the STATUS date in the Note; R690b moved from `action:change.complete/record:idea.sequence` to `rule:roadmap.relationship`; R1004, R653, R964, R125b, R260, R1189, R1199, R1192, R824b annotated. Distillation: G88 added, G26, G40, G53, G68, G75, G78, G86, G87 edited, departures table and counts updated.

**Part 2 (pass 5b).** Audit finding B: `delegate-research`'s Blocked if is "a unit returns nothing usable" (the retry is the resolver's). Finding 5: `review.correction-routing` restores R1002's material readability defect as a finding that routes to the writing step; `planning.protected-meaning` restores "read-only work … needs no confirmation" (R392b); `evidence.experiments` restores "or the observation is unavailable" (R1111); the two `assess` sentences now cite G57 (R421a, R1073, and the assessment template's Spot checks and Contradictions sections) and G59 (R1113–R1115) in the mapping; `write-sequence`'s dropped "status approved" is noted in the mapping (moot: no status field); `check-solution`'s citation names G6's rows (R199, R201, R202, R204) and excludes R200 and R203. Not edited, as the launch prompt allowed: R810b's destination (a note for the change workflow's pass 3, brief §13) and the R1175–R1185 `decision:M2` tags (the Notes cite the 2026-10-21 entry; §13 says how to read them). `for-owner.md` rewritten: conflicts decided, drops, departures D1/D3/D4 and F1–F6, assumptions, Q1–Q9 with recommendations, tooling T1–T7, counts.

## Handoff notes

(what the next sitting must know that the files above do not say; keep short, newest last)

**2026-10-25, converter → distiller (passes 1 and 2a done).**

- **Counts** (`node bin/check-mapping.mjs planning`): 1484 rows, 0 problems, 30 warnings. 28 warnings are the new-locator warning on appended rows (R1143–R1173). 2 are `review:` with `dropped:` (R736a, R1028b, privacy; the Note names the alternative). `review:` rows: 478, most in openspec-explore (88), planning-and-exploration (71) and the change-initiate skill (54).
- **Hardest sources to read:**
  - the improvement-capture text under the H1, which carries duties the skeleton missed;
  - openspec-explore: its ASCII diagrams and examples, and its frontmatter and intro, which the skeleton missed;
  - the readiness section of planning-and-exploration;
  - roadmaps.md, whose dense B/R/T/P publication prose is mostly M10;
  - the change-initiation spec: long requirements whose carries use the old change-initiate vocabulary (`card:`, `mechanics:`, D1–D11, `rule.<old>`), translated by hand.
- **Open themes for 2b and 3** (the converter created no ids):
  1. The Explore stance rule candidate (M12) has no id. Rows sit at `idea.intent/step:*` or `what-sequence`.
  2. Effect-envelope approval timing (R518, R557a, R802b, R928b, R930b). The kit approves the envelope with the meaning; the framework writes it at change.write after approval. This may be a conflict.
  3. No privacy or sanitization rule exists (R736a, R1028b, R1123, R1137).
  4. The idea has no field for kind (feature/bug) or likely owner (R706, R1039, R1042).
  5. Partial use of an idea ("Taken on elsewhere") has no planning-ledger kind. It is mapped to re-scope (R757, R777).
  6. Planning ahead of an unmet roadmap prerequisite is not stated in roadmap.relationship (R690c, R925).
  7. change.complete's one-time reconciliation with the sequence, and a route back to idea.propose-sequence, are not in the framework (R697, R698).
  8. No review covers idea.intent; the kit's same-context self-check sits at `idea.intent/step:*` (R199, R1030, R1034).
  9. The publication-policy ask (change-initiate conflict C2) sits at `change.write/step:*` (R62b, R820, R898–R900).
  10. The documentation decision at change.write has no step label (R817).
  11. The experiment-readiness detail is at `review:rule:evidence.experiments`. The rule may link to a specialist method rather than state it.
- **Tooling defects:**
  1. The skeleton misses frontmatter, text under the H1 and text before the first heading, because `bin/lib/sources.mjs` `markdownItems` reads level 2+ only. 33 rows were appended with `@+`-style `L:` locators (`#(frontmatter) …`, `#(intro) ¶n`).
  2. Those locators draw the "not a heading or paragraph" warning. The locator grammar for intro paragraphs is not recognised.
  3. Statements quoting ASCII tables or diagrams contain escaped pipes (`\|`). These break naive splitting of ledger rows; the checker copes.
  4. Carries from change-initiate use the retired vocabulary. An old→new mapping table would save the next converter the hand translation.


**2026-10-25, distiller check of the converter's run (not a pass).**

- Checker: 1484 rows, 0 problems. Read a random sample of 14 unmarked rows: every destination fit; notes translate to the new vocabulary. Formal 1-in-20 sample is pass 2b's.
- Concept check for the owner: no retired action id is possible (the checker resolves ids against `framework.md`). Roadmap duties went to `idea.propose-sequence`, `review.sequence` and `information:idea` (sequence entry); improvement duties to `idea.intent` and `planning-ledger`; 43 rows `superseded:M2`, 76 `M7`, 27 `M10`; related-target and packet-scan duties to `routing-layer:related-targets` (35). 64 unmarked action/rule/information rows are still phrased in kit workflow names (statements are near-verbatim by design): pass 3 rewrites them.
- Design gaps the converter surfaced and 2b must raise as conflicts, not fill: change.complete writing the sequence item's status and a route back to `idea.propose-sequence` (R125b, R690b, R698); effect-envelope approval timing (R518, R557a, R802b, R928b, R930b); the Explore stance rule has no id yet (M12).
- Tooling fixed: the skeleton now writes `#(frontmatter) <key>` and `#(intro) ¶n` rows, and treats level-1 headings after the title as sections; the checker recognises those locators. The six improvement-capture rows R1144–R1149 were relabelled from `#Develop an improvement proposal ¶n` (the file's title) to `#(intro) ¶n`. Translation table for the retired `carry:` vocabulary added to the brief §13.
- Distiller launch prompt: `conversion/planning/launch-prompt-distiller.md`.

**2026-10-25, distiller → distiller (pass 2b done; next: pass 3, distil).**

- **Counts** (`node bin/check-mapping.mjs planning`, also clean under `--strict`): 1484 rows, 0 problems, 0 warnings. By destination: rule 423, out-of-scope 351, superseded 232, action 150 (idea.intent 53, change.write 34, review.sequence 18, idea.propose-sequence 12, review.meaning.dispose 11, others 22), routing-layer 91, information 84, left-to 43, tool 38, preamble 29, command 20, conflict 15, fact 4, dropped 3, profile 1.
- **Pass 3 groups everything with an action, rule, fact, information, command, profile or preamble destination**, including the rows classified to other workflows' actions (change.write, review.*, change.complete, change.execute); the checker warns otherwise. Group those under headings marked "held for <workflow>" with no surviving statement beyond the rows, so the later workflow reuses them and pass 4b drafts only the five planning actions. Rows at `conflict:C1–C3` are grouped nowhere until the owner decides; name them in `distillation.md` under an "awaiting the owner" heading.
- **Entries are named in Notes** ("entry: intent") because the checker cannot parse `information:<record>.<entry>` (for-owner T1). Pass 3 groups by record and entry from the Notes.
- **Labels.** The framework's mechanically generated labels (`is-research-needed-and`, `which-questions-sources-and`, `conduct-it-in-this`, `what-is-established-and`) were kept so the converter's rows stay valid. Pass 4b may rename them with one ledger-wide replace when it writes the drafts; do it in the same sitting as the drafts so strict mode stays clean.
- **Departures to record in pass 3** (`departure:`): `roadmap.relationship` must carry planning ahead of an unmet prerequisite with planning-only authority (R690c, R925); `evidence.experiments` links to the experiment-readiness method instead of restating it (R1122–R1138); the research artifact exists although the evidence spec forbids requiring one (R1096); the stance's one-question-at-a-time is conversation, `owner.requests` is stops (R260); recommendation and alternatives are not developed for a parked idea (R196).
- **Still in kit vocabulary.** About 64 unmarked action/rule/information rows keep kit workflow names in their statements by design (near-verbatim); pass 3's surviving statements rewrite them.
- **Facts and helpers** declared here are cross-cutting by nature; the frame workflow may re-home them (for-owner A4). `command:change.write` is declared only as far as planning sources describe it (A5).

**2026-10-25, distiller, same day, after the owner decided C1–C3 and the artifact alignment (STATUS.md decision log; brief M1, M4, M10, M14, M16 and §13).**

- `framework.md`, the schema and the templates now carry the decisions (dated edits; agent wording draft). Pass 3 distils against the amended register and the framework as it now stands: `idea.intent` steps `read-context`, `develop-objective`, `check-objective`, `approve-and-pursue-now`, `write-intent`; `idea.propose-sequence` adds `approve-sequence`, `write-sequence` and the route `sequence written`; `idea.propose` has `what-solution`, `check-solution`, `target-name`, `single-change-or-sequence`, `approve-meaning`, `write-meaning` and the routes `meaning written`, `park`, `several after all`; the dispose actions lost their owner-approval steps; `review.plan.dispose` gained `execute-now-or-hold`; `review.delivery.dispose` gained `sequence-realized`; `change.complete` gained `record-completion`.
- Rows re-targeted accordingly (notes say `owner 2026-10-25:`): the fifteen conflict rows, the meaning-entry rows (now `information:change`, entry design or proposal), the fidelity rows (now `idea.intent/step:write-intent`), the Stage 2 approval rows (now the approve steps), the evidence-plan and documentation-plan rows (now the intent or `change › tasks`), the publication rows (`left-to:kit-mechanics`, M16). `information:idea` has no meaning entry any more; `change › proposal` and `design` are written by `idea.propose`.
- Also decided the same day (owner): evidence supplied with an idea is recorded at `idea.intent` by a new step `record-evidence` as a `research › report` with no plan (a conditional record, schema §11); the intent's Open questions are approved with the objective and may be deferred; `idea.research`'s first step gained the answers "none, the evidence resolves it" and "none now, questions deferred". R179 and R727 moved to the new step.
- Departures list for pass 3 shrinks: the planning-ahead condition is now in `roadmap.relationship`; the remaining ones are the experiment method link (R1122–R1138), the research artifact versus the evidence spec (R1096), the stance versus `owner.requests` (R260), and the parked idea's recommendation (R196).

**2026-10-25, distiller → converter (pass 3 done; next: pass 4a, catalogue drafts).**

- **Counts** (`node bin/check-mapping.mjs planning`, clean under `--strict` too): 1484 rows, 0 problems, 0 warnings. `distillation.md`: 82 groups, 716 rows, 4 departures (table at its end), 0 rows awaiting the owner.
- **Pass 4a drafts from these groups only:** facts G71 (`project.context`) plus `project.inventory` and `project.spec-text`, whose definitions are in `catalogue-additions.md` and whose rows sit in G4 and G22; commands G72 (`admission`) plus `project-context` and `openspec-show` (definitions in the additions, rows in G4 and G22); information G73 (`research`), G74–G76 (`idea`: intent entry, sequence entry, write rules), G77 (`change › proposal` and `design`), G78 (`planning-ledger`); profile G82 (`planner`). Write them into `drafts/planning.md` in `framework.md`'s catalogue format with `Kit source` naming the groups. Do not draft from the held groups G27–G39: `command:change.write` (G31) and `command:plan-readiness` (G32) belong to the change workflow, and the `change › specs` and `tasks` entries (G33) to `change.write`; the `change` information item drafted here carries only the proposal and design entries, with a note that specs and tasks are the change workflow's.
- **Entries for `information:` items.** The framework's existing Information items (`idea`, `research`, `planning-ledger`, `change`) already list the entries and templates; the drafts add the Definition and Write rules from the groups and keep the entry lists. Properties (schema §8a) that the groups imply: `planning-ledger › disposition`: outcome (parked | withdrawn | became | absorbed | realized), target; `idea › sequence`: per item a status (not started | proposed | underway | delivered | dropped); `research › report`: kind (answered | supplied), outcome (answered | stopped at the budget | blocked). Declare them on the entries; the checker's T1 defect still means `information:<record>.<entry>` destinations are not parseable, so keep entry names in Notes.
- **Pass 4b (distiller) drafts** G1–G26 as the five actions and the Rules items the groups call for (G40–G70; the `planning.unique-meaning` item is marked for the routing layer). Rename the mechanical step labels in the same sitting, with one ledger-wide replace, if at all. The open point for 4b: the experiment plan's home (G77). G24's Ask is long by design; 4b may move the effect-envelope field list to the design template and keep the Ask to the items the owner must weigh.
- **For pass 5b.** The departures table in `distillation.md` and the Departures section in `for-owner.md` are the same four items; the drops are unchanged (R706, R1039, R1042; R196 partial).

**2026-10-25, converter → distiller (pass 4a done; next: pass 4b, action drafts).**

- **Counts** (`node bin/check-mapping.mjs planning`, without `--strict`): 1484 rows, 0 problems, 0 warnings. Strict mode was not run; it starts at 4b.
- **Drafted** in `drafts/planning.md`, in framework order under `# Information`, `# Facts`, `# Commands` and `# Profiles`, each with `Kit source` naming its groups:
  - `change`: proposal and design from G77. The specs and tasks entries are listed unchanged and are the change workflow's (G33; A9).
  - `idea`: G74, G75 and G76.
  - `research`: G73, with departure D4 named in its Kit source.
  - `planning-ledger`: G78.
  - Facts: `project.inventory` (G4), `project.context` (G71), `project.spec-text` (G4, G22).
  - Commands: `admission` (G72), `project-context` (G4), `openspec-show` (G22).
  - Profile: `planner` (G82).
  - Empty `# Actions` and `# Rules` headings are left for 4b.
- **Properties declared:**
  - `idea › sequence`: `status per item (not started | proposed | underway | delivered | dropped)`.
  - `research › report`: `kind (answered | supplied)` and `outcome (answered | stopped at the budget | blocked)`.
  - `planning-ledger › disposition`: `outcome (parked | withdrawn | became | absorbed | realized)` and `target`.
  - The parser stores each part whole, value list included, as the property name. A contingency on these needs T4 fixed first.
- **Where text went:**
  - The framework's Definition and Write rules text is kept, with the groups' statements added after it.
  - Per-entry content (G74, G75, G77, the G78 entries) sits in the item's Write rules, one paragraph per entry (A10). Entries have no content field.
  - The entry lists, write modes and templates are unchanged.
- **Unclear in the groups, for 4b or the owner:**
  1. G76 says each idea entry is "rewritten in place as a whole", which reads as write mode `rewrite`. The framework gives `intent` and `sequence` as `update`. Kept `update`.
  2. The framework's `planning-ledger` Definition lists dispositions as "parked, resumed, became, absorbed, realized". G78 and the declared property have withdrawn instead of resumed, and resumed is its own entry. Kept the framework text; it should be reconciled.
  3. `templates/planning-ledger/disposition.md` says "became" moves the planning and research records into the change's `planning/` folder. That contradicts G78 and M2 ("the records never move"). The template is outside this pass.
  4. The `research › report` outcome values do not fit a supplied report. Its template says that for supplied evidence, outcome is what it shows and what it does not. 4b or the owner should give supplied reports an outcome value, or make the property apply to answered reports only.
  5. The sequence template's status values carry qualifiers: "underway (change)", "delivered (change)", "dropped (reason)". The property declares the bare values.
  6. Experiment plan: design or tasks? Still open (G77). It is drafted with the design and marked open in the Write rules.
- **Fields not filled from rows:**
  - planner `Model`: no row names a model; filled with "not set" (A11).
  - Effects of `project-context` and `openspec-show`: "read-only" is inferred (A12).
  - The facts' `Use` comes from the additions. No action command items exist yet for the planning actions. Invariant 10 (an `always` fact is observed by the action command of every action that cites it) can only be checked once 4b or the frame workflow adds them.
- **Tooling:**
  - T3: `Kit source` is not a parsed field for Facts, Commands or Profiles, so it folds into the preceding field.
  - T4: properties have no value syntax.

**2026-10-25, distiller → converter (pass 4b done; next: pass 5a, audit, in a fresh session).**

- **Counts** (`node bin/check-mapping.mjs planning --strict`): 1510 rows, 0 problems, 0 warnings. By destination: rule 422, out-of-scope 351, superseded 237, action 176 (idea.intent 58, idea.propose 30, idea.propose-sequence 18, idea.research 11, research.execute 4, change.write 31, review.* 32, change.complete 2, change.execute 1), routing-layer 91, information 79, left-to 48, tool 38, preamble 29, command 20, fact 4, dropped 3, profile 1. Distillation: 87 groups, 742 rows.
- **What to audit** (brief §9, 5a): coverage both ways, sampling one row in ten against its source and every draft element against `drafts/planning.mapping.md`; the dedup table against §8 rule 4 (conditions lost), reading each Rules item against its groups' rows; a replay of one real request through the drafted chain (idea.intent → idea.research with one delegated question → idea.propose-sequence → idea.propose), naming where the drafts would behave differently from the kit. The departures to check deliberately: D1–D4 (kit) and F1–F6 (framework shape) in the mapping's Departures section. Changes nothing; report in `audit.md`.
- **Rows with source `decision:M<n>`** (R1174–R1199) have no kit source to sample; audit them against the register, the STATUS decision log entries their notes cite, and the schema. They are grouped in distillation Part E (G83–G87).
- **Labels were renamed** in the ledger and the distillation (not in `framework.md`, which is the owner's): `is-research-needed-and` → `research-needed`, `which-questions-sources-and` → `plan-questions`, `conduct-it-in-this` → `conduct-where`, `is-the-plan-answered` → `assess`, `what-is-established-and` → `what-is-established`. Strict mode checks row labels against the drafts, so the ledger and drafts agree; `framework.md` still carries the old labels until the owner authors from the drafts.
- **Open for the owner** (not for 5a to resolve): `drafts/planning.mapping.md` Q1–Q9; `for-owner.md` A13–A16 and D5. Pass 5b folds them into the one-page sheet with the counts.
- **Rules drafted but applied in other workflows** (`recovery.bounded`, `review.correction-routing`, `verification.observable-completion`, `verification.proportionate-tests`, `owner.continue-or-stop`): their statements say where they apply; the change and review workflows may revise them from their own sources.

**2026-10-25, converter → distiller (pass 5a done; next: pass 5b, `for-owner.md` one-page sheet).**

- **Counts** (`node bin/check-mapping.mjs planning --strict`, before and after): 1510 rows, 0 problems. The destination tallies are unchanged from 4b. Own counts:
  - Sample: seed 20261025 (Mulberry32 with Fisher-Yates over the 742 in-scope ids in ledger order), 75 rows: 68 judged on duty, destination and surviving statement; 7 in held groups G29, G31, G33 and G37, judged on the first two only.
  - Misses: row statement 0; destination 0, with 1 query (R810b); surviving statement 1 (R1004).
  - Decision rows R1174–R1199: 26 audited, 0 misses.
  - Elements: 84 checked (56 action elements, 28 Rules items); 2 without support, 3 light.
  - Other: 1 schema conflict outside Q1–Q9; 5 conditions lost (2 medium, 3 light); 1 recorded departure still material (D2).
  - Details, with row ids, locators and quotes: `audit.md`.
- **Findings, for 5b, heaviest first** (proposed changes; this pass edited nothing else):
  1. **The item-underway write is a departure from the kit that nobody recorded** (audit §1 miss 1, §2 A).
     - Where: `idea.propose`'s `write-meaning` and its `meaning written` route mark a sequence item underway.
     - Kit: R924b says "Initiate SHALL perform no roadmap status, command or link write as a side effect"; R1004 says "no other change workflow SHALL write item status".
     - Support: `framework.md:331` and the framework's `roadmap.relationship` (owner direction 2026-10-22). So this is the owner's design.
     - Gap: G53 says "Departure: None remaining", and the mapping cites R824b, which says nothing about status.
     - Propose: departure F7, citation `framework.md:331`, and a line on the one-page sheet.
  2. **D2 is recorded, but the drafts do not carry it** (audit §3 row 1).
     - The scope split (discovery questions versus owner stops) appears only in the stance's Kit source line.
     - As pasted, the stance says "one at a time … batch only when the owner asks". `owner.requests` (always) says "group every owner decision … ask separately only when … the owner asks to go step by step".
     - Propose: one sentence in the stance Statement naming the scope.
  3. **The `single change` route leaves `idea.propose-sequence` before its Record `idea › sequence` is drafted** (audit §2 C).
     - This conflicts with schema §5 and invariant 4. The checker does not catch it.
     - Propose: extend Q4 to this route, or make the record conditional (schema §11).
  4. **`delegate-research`'s Blocked if adds "one retry with a corrected packet"** (audit §2 B).
     - No row or framework text supports the retry, and schema §6 gives retries to the resolver.
     - Propose: drop the retry clause.
  5. **Light:**
     - `review.correction-routing` lacks R1002's "a material documentation or readability defect" as a finding that routes.
     - `planning.protected-meaning` dropped G45's "Read-only work … need no confirmation".
     - `evidence.experiments` lacks R1111's "unavailable observations".
     - The `assess` sentences have no group support (§2 D).
     - `write-sequence` changed the framework's "status approved" without a note (§2 E).
     - The mapping cites R199–R204 loosely for `check-solution`; R810b's destination is a query for the change workflow; R1175–R1185 carry a `decision:M2` source tag where the decision is the owner's 2026-10-21 entry.
- **Replay** (audit §4, a bug report with a log against an accepted spec): the drafts behave as the register says at every step. Differences from the kit all trace to M1, M2, M7, M8, M10, C1, D4 or F1.
  - The replay touches Q7 (a supplied report's outcome), Q8, Q9 (the disposition template's "became" still moves records) and Q5.
  - It touches Q4 by analogy (finding 3). Q1, Q2, Q3 and Q6 come up only in variants.
  - Owner stops: 2 in planning, plus the execution stop at `review.plan.dispose` (C1). The kit has 1 confirmation and starts Execute automatically.
- **Not findings:** R1043, R1083, the Explore traits R249–R254, the cut Explore composition and C1's removal of the automatic Execute are all carried or recorded.

**2026-10-25, owner decisions after the 5a audit** (recorded in the `STATUS.md` decision log; these supersede findings 1–3 above):

- **Rename: `idea.propose` becomes `change.propose`.**
  - Rename the live design files: `framework.md` (a dated edit), schema, brief, docs, drafts, mapping, ledger, distillation, catalogue additions.
  - Do not rename the records of what happened: decision log entries, `audit.md`, these logs, launch prompts.
  - Do the ledger destinations and the drafts in one replace, so `--strict` keeps matching.
  - Count of live occurrences (excluding `idea.propose-sequence`): 69 in the ledger, 21 in the distillation, 17 in `framework.md`, 12 in the drafts, about 45 across docs, brief, schema, mapping, catalogue additions and `for-owner.md`.
- **Finding 1 is resolved by derivation, not by a departure.**
  - Drop the item-underway write from `write-meaning` (the step text and its Mutates) and from the `meaning written` route.
  - Drop G53's "except the item-underway mark".
  - State instead that an item is underway when a change's origin entry names it.
  - "Delivered" is derived too (owner): `change.complete`'s `record-completion` drops its sequence write (its Mutates, its `idea › sequence` Produces and the record line).
  - Remove the item status field from `templates/idea/sequence.md` and the `idea › sequence` entry. "Dropped" stays as sequence content.
  - Update `roadmap.relationship` ("item status edits are bookkeeping") to say that status is derived.
  - The owner's condition: one command that shows each sequence's items with their latest derived status and change. Add it to `docs/infrastructure-requirements.md` as a kit helper (M5). Also name it as what the dependency check and `sequence-realized` read.
  - `change.complete` and `review.delivery.dispose` belong to the change and review workflows. Make the framework edit there as a dated edit and note it for those workflows' passes.
- **Finding 2 is resolved by the owner's wording for `owner.requests`.**
  - Group what can be asked at one point; ask separately only when an earlier answer could change or reframe a later question, or when the owner asks to go step by step.
  - Remove "one at a time … batch only when the owner asks" from the stance Statement, and the D2 note from its Kit source.
  - Close D2 and A1.
- **Finding 3 is resolved by a ledger entry.**
  - The `single change` route writes a planning-ledger entry of a new kind, "sequencing decision" (the decision and why, no approval).
  - `idea › sequence` becomes conditional: only when the work is a sequence.
  - This needs a new entry in the `planning-ledger` Information item and a template.
- **Findings 4 and 5 are unchanged:** drafting fixes for 5b.


**2026-10-25, distiller, owner review: Q1–Q9 decided and propagated (commit `design: owner decisions on the planning for-owner sheet (Q1–Q9)`).**

- **Q1:** the `objective in question` re-route removed from `idea.research`; "objective in question" selects the research complete route and the assessment records it; `change.propose` raises it; `review.meaning.dispose` routes back (M14). R1181 re-targeted to `action:idea.research/step:assess`; F2 withdrawn (mapping, distillation, for-owner). Recorded as the distiller's reading of the owner's message "the reroute should come via a review action, likely as part of propose meaning".
- **Q2:** park route added to `idea.research` (drafts and `framework.md`), decided at the unproductive stop; `assess` options are complete / gaps / objective in question / park, Stop only if unproductive. R1204 added (G84).
- **Q3:** `write-meaning` runs only on "start now"; `change › proposal` and `design` conditional; the park route's disposition carries the approved meaning and target name; `templates/planning-ledger/disposition.md` "How far it got" extended. R1193 annotated; G87 edited.
- **Q4:** schema §5 gains "Conditional records"; invariant 4 reads "whose producing step ran"; §11 point settled.
- **Q6:** the `change` item's experiment paragraph split (drafts and a dated sentence in `framework.md`); G77; R811, R864–R866, R868 Notes name design or tasks.
- **Q7:** report `outcome` property and `templates/research/report.md` say answered reports only; G73, R1096 note.
- **Q9:** `framework.md` planning-ledger Definition lists parked, withdrawn, became, absorbed, realized, with resumptions separate; the disposition template no longer moves records.
- **Q5, Q8:** no change. Brief §13 entry added; `docs/infrastructure-requirements.md` 3.9 research bullet updated.
- **Next:** the owner's spot-read of the drafts; then `conversion/frame/sources.txt` and the frame workflow, pass 1 (converter, fresh session). The frame source set, skeleton and converter launch prompt were written the same day (`conversion/frame/`).

**2026-10-25, distiller, owner review: escape routes (commit `design: owner escape routes at the planning approval stops`).** `idea.intent › approve-and-pursue-now` gains the answer "route elsewhere" and a re-route to governance.routing that commits nothing (R1205, G83). `change.propose › approve-meaning` gains "route elsewhere" (passes intent and research; the routing layer writes the absorbed disposition; R1206) and "withdraw" (an end route writing the withdrawn disposition, no change folder; R1207), both in G87. Framework, drafts, mapping, schema §5 (a route commits what a producing step wrote to the working tree), STATUS decision log, brief §13 and for-owner updated. No withdraw at idea.intent (owner confirmed the same day).

**2026-11-02, A2 (change `clean-planning-mapping`, remediation R3): converter Opus 5.5 medium, applying the planner's settled text (Change Execute).** Groups added: G91 (`idea.propose-sequence/step:review-sequence`), G92 (`change.propose/step:review-solution`), G93 (`change.propose/step:review-meaning`) in Part A; Part F cites the 26 AU12 rows; G28 moved before G34, and the Part B headings G28 and G34 to G39 name current destinations; G31 cites R1220. Rows re-pointed: R140b, R944, R983 to `rule:review.isolation`; R601c to `review-solution`. Decision row added: R1221. Draft clauses (`drafts/planning.md`): `review-sequence` readability and link clause with three Refs; `review-solution` later-item clause with two Refs; `what-solution` spec-conflict sentence; change.propose's Purpose planning-only sentence. `planning.explore-stance` probes hidden coupling and reversibility; `command:record-header` declared (PA29). Checker `planning`: before 1531 rows, 0 problems, 27 warnings (normal and strict); after 1532 rows, 0 problems, 0 warnings (normal and strict). Frame and change unchanged.
