# Evidence

Base `382ef2e1`; delivery on `change/runtime-renderer-parser-checker`. Paths are relative to the repository root. Linux, Node only.

## 1.1 Round-trip and CR LF check at base

`node openspec-kit2/bin/check-framework.mjs`, run before any parser or `framework.md` edit, exits 1.

- Round trip: FAIL, 6 units, exactly the design's list: `idea.intent`, `idea.research`, `idea.propose-sequence`, `change.propose`, `change.write`, `review.dispose` (words lost: the bracketed Records conditions).
- Reparse of the serialized text: ok.
- CR LF copy parses like the LF copy: FAIL (the parser does not yet normalize; task 1.7).

## 1.2 Records `when:` part (AE1, AE10)

`framework.mjs` now parses ` · when: <text>` into `record.when` and writes it back. The 11 `framework.md` Records lines (D3 items 1, 3, 4) were edited; each keeps its condition's words and drops only the "only when/once" framing and the "conditional record" labels. The round-trip check passes: 0 units differ (AE1). `check()` still reports 0 problems.

**AE10 before/after (Records lines; the Context line is added in 1.4):**

| `framework.md` line | Before | After |
|---|---|---|
| 203 | ``research` › report — `record-evidence` (only when evidence was supplied; a conditional record)` | ``research` › report — `record-evidence` · when: evidence was supplied` |
| 269 | ``idea-ledger` › review — `review-research` (only when research was conducted; the no-research route leaves before it)` | ``idea-ledger` › review — `review-research` · when: research was conducted; the no-research route leaves before it` |
| 366 | ``idea` › sequence — `what-sequence`, `write-sequence` (only when the work is a sequence; a conditional record)` | ``idea` › sequence — `what-sequence`, `write-sequence` · when: the work is a sequence` |
| 367 | ``idea-ledger` › review — `review-sequence` (only when the work is a sequence)` | ``idea-ledger` › review — `review-sequence` · when: the work is a sequence` |
| 440 | ``change` › proposal — `what-solution`, `write-meaning` (only once the meaning is approved; the escapes commit nothing; a conditional record)` | ``change` › proposal — `what-solution`, `write-meaning` · when: the meaning is approved; the escapes commit nothing` |
| 441 | ``change` › design — `what-solution`, `write-meaning` (only once the meaning is approved; conditional, as above)` | ``change` › design — `what-solution`, `write-meaning` · when: the meaning is approved` |
| 521 | ``change` › drafts — `plan-documentation` (only when the documentation decision names a document to draft; a conditional record)` | ``change` › drafts — `plan-documentation` · when: the documentation decision names a document to draft` |
| 873 | ``change-ledger` › review — `verify-each-finding`, `correction-reach` (when the items belong to a change)` | ``change-ledger` › review — `verify-each-finding`, `correction-reach` · when: the items belong to a change` |
| 874 | ``idea-ledger` › review — `verify-each-finding`, `correction-reach` (when the items belong to an idea)` | ``idea-ledger` › review — `verify-each-finding`, `correction-reach` · when: the items belong to an idea` |
| 201 | ``idea` › intent — `develop-objective`, `write-intent`` | ``idea` › intent — `develop-objective`, `write-intent` · when: the intent is approved` |
| 658 | ``change-ledger` › completion — `record-completion`` | ``change-ledger` › completion — `record-completion` · when: completion is approved` |

Lines 658 and 201 had no condition before; the owner decisions 2 and 5 add `when: completion is approved` and `when: the intent is approved`, stating what their routes already do.

## 1.3 Route `Command` field

`framework.mjs` parses ``- Command: `<name>` `` as `route.command` and writes it after `Decided by` and before `Information` (schema §6). `check-framework.mjs` ("parser forms: route Command…") sets `command` on a route that has both parts in a deep copy, serializes, and asserts the line sits after the Decided-by items and before `Information:`, and that the reparse equals the copy. Result: ok.

## 1.4 Two-record contingency (AE1, AE10)

`parseContingent` reads ``by `a` or `b` › entry.property → …`` and returns `ids: [a, b]`, with `id` the first (the single form returns `ids: [a]`). `idea.intent`'s Context was changed; `change.propose`'s Context and every Notes paragraph are unchanged. The round trip passes; `check-framework.mjs` ("two-record contingency") asserts both forms and that `idea.intent`'s Context reads as `["idea-ledger","change-ledger"]`.

**AE10 addition (`framework.md` line 164, Context):**

| `framework.md` line | Before | After |
|---|---|---|
| 164 | ``by `idea-ledger` › review.coverage → effectively new: fresh \| new: same \| bounded: same \| unbounded: same`` | ``by `idea-ledger` or `change-ledger` › review.coverage → effectively new: fresh \| new: same \| bounded: same \| unbounded: same`` |

Same mapping; only the second ledger is added, as schema §6a and the action's Notes already say.

## 1.5 Property values

`Properties:` is split on commas outside brackets into `{name, values, note}` (`entry.propValues`); `entry.properties` stays the list of names and the written text is kept in `entry.propText` for serialize (used only while the names are unchanged). The research `report` entry yields `kind` with values `answered`, `supplied`, and `outcome` with values `answered`, `stopped at the budget`, `blocked` and the note `answered reports only`. `check-framework.mjs` ("parser forms: property values") asserts this and that `properties` is `["kind","outcome"]`. The round trip passes.

## 1.6 Preamble topics

`parse` now fills `doc.topics`: one `{id, title, fields: {Status, Summary, Statement, 'Kit source'}}` per `## <id> · <title>` section before `# Actions`; `doc.preamble` stays the whole text, so serialize is unchanged. `check-framework.mjs` ("parser forms: preamble topics") asserts the seven ids in order (`blocked-route`, `context-rules`, `record-header`, `findings-route`, `how-to-work`, `how-to-read-a-step`, `open-items`), a title, a non-empty Summary and Statement for each, and that `doc.preamble` is whole. Result: ok.

## 1.7 CR LF normalized (AE2)

`parse` replaces CR LF with LF before splitting lines (the packet `cross-platform-line-endings`, rule B). `check-framework.mjs` ("CR LF text parses like LF text") converts `framework.md` to CR LF and asserts a deep-equal parse. Base: FAIL; now: ok (AE2).

## 1.8 Format reference comment

The head comment of `framework.mjs` now documents the preamble topics, the `· when:` part, the route `Command` line (between `Decided by` and `Information`), the two-record Context, the property value syntax and CR LF; the `WRITE_MODES` `tick` comment now reads "unticked tasks are the writer's; a tick marks a task or question complete" (HANDOFF item 22, D1). Checked against the code: each documented form is read by `parse` and written by `serialize` (tasks 1.2 to 1.7), and the parser reads no form the comment omits, apart from a route `- Effects:` line, which it reads only so the checker can report it (invariant 17; the comment now says so) (Records, Routes, Procedure parts, Entries and catalogue fields were already documented).

## 1.9 Front end (AE7)

`node openspec-kit2/bin/check-server.mjs` after group 1: `/api/data: 200, 13 actions, 0 problems reported`; `PUT /api/data: 405 (read-only)`; final line `0 problems`.

## 2.1 Invariant 4 (AE3, AE4 part)

`check()` now reports, per record without `when`, the first terminal route on which no step writes it, naming where that route leaves (rule of D4: an answer-bearing last `Decided by` step that is not a review step is the exit; otherwise the end; a judge step writes only when no later non-judge step produces the record). Proof, run on parsed copies (script kept as `evidence/invariant-4-proof.mjs`, output below):

```
A. framework.md as edited: 0 problems
B. when of D3 items 3 and 4 removed:
  idea.intent: record `idea` › intent is written by no step on route "route elsewhere", which leaves at step `approve-and-pursue-now`: add `· when: <condition>` to the record
  change.complete: record `change-ledger` › completion is written by no step on route "not accepted", which leaves at step `owner-acceptance`: add `· when: <condition>` to the record
C. idea.intent research report when removed:
  idea.intent: record `research` › report is written by no step on route "route elsewhere", which leaves at step `approve-and-pursue-now`: add `· when: <condition>` to the record
D. change.propose proposal when removed:
  change.propose: record `change` › proposal is written by no step on route "several after all", which leaves at step `single-change-or-sequence`: add `· when: <condition>` to the record
```

- A: `framework.md` as edited checks at 0 problems.
- B: with the `when` of D3 items 3 and 4 removed, exactly the two records D4 names are reported, and nothing else.
- C, D: removing the `when` of `idea.intent`'s research report record and of `change.propose`'s proposal record each reports invariant 4.
- Also run (not a pass condition): with every `when` removed, the rule flags 8 records, all of which carry a condition today or get one in D3; it does not flag the `drafts` record (521) or the 873/874 review records, whose conditions the rule cannot derive from routes.

## 2.2 Invariant 8

`check()` reports a step with `Blocked if` when its action has no `blocked` route and `doc.topics` lacks `blocked-route`. Observed on a parsed copy: `framework.md` 0 problems; with the `blocked-route` topic removed from `doc.topics`, every step with `Blocked if` is reported (idea.intent among them); giving the action its own `blocked` route clears that action's reports. The failing example is in `check-framework.mjs` (2.7).

## 2.3 Invariant 10

For an action whose own id is a `Kind: action` command in the Commands catalogue (only `change.write` today), `check()` requires each `always` fact a step cites to appear, by id or by its `Observed by` command, in that command's Definition or Effects. `change.write` cites `project.context` and `plan.progress`; the command names both, so `framework.md` stays at 0. Observed on a parsed copy: removing `project.context` from the command's Definition and Effects is reported ("change.write: the action cites always fact `project.context`, but its command's Definition and Effects name neither it nor `project-context`…").

## 2.4 Invariant 12

Contingency reads in `check()` now use `cont.ids`: each named record must declare the entry and the property (one message per record), and at least one must be written by an action upstream. When the property declares values (`propValues`), each value must be mapped exactly once and no other value mapped; a property with no declared values is checked as before. `framework.md` stays at 0 problems (`coverage` declares no values, and `idea.intent`'s two-record Context passes). Observed on parsed copies: an unknown second record (`or \`nope\``) is reported as "not an entry in the catalogue"; with `coverage` given values `new | bounded | unbounded | effectively new` in a copy, a mapping that omits `effectively new` is reported "maps coverage value … 0 times", and one that maps `bogus` is reported "not a declared value". Failing examples are in `check-framework.mjs` (2.7).

## 2.5 Invariant 16 already covered

No new check code. At base `framework.mjs` lines 292 and 295–297 (now lines 332 and 335–337, after this change's insertions above them) already report an `Isolation` value outside the allowed set, and `Isolation` on an action with no review step, and count each action with `Isolation: by review.isolation` and a review step as a caller of `review.worker`. The failing example (an `Isolation` added to an action with no review step) is part of the 2.7 table; its result is recorded under 2.7.

## 2.6 Invariant 17

`check()` reports a route `command` that is not in the Commands catalogue or whose `Kind` is not `route`, and a route that carries `Effects`. The parser now keeps a stray route `- Effects:` line (as `route.effects`, written back after `Command`) so it can be reported rather than silently dropped. Observed on parsed copies: `framework.md` 0 problems; `change.write`'s `plan written` route given `command: plan-readiness` (a `helper`) is reported ("whose Kind is helper; a route command is Kind: route"); a route given `command: integrate` (a `route` command) is not; a route given `effects` is reported.

## 2.7 `check()` at 0 and the failing-example table (AE3, AE4)

`check-framework.mjs` now runs `check()` on `framework.md` (0 problems, AE3) and 19 failing examples applied to deep copies of the parse: one or more mutations for each of invariants 1, 2, 3, 4 (two: `idea.intent`'s research report and `change.propose`'s proposal lose their `when`), 5, 5a, 6, 7, 8, 9, 10, 12 (two: an unmapped declared value, and an unknown second record), 13, 14 (fixed part), 16 (an Isolation on `research.execute`, which has no review step; this is the 2.5 proof) and 17, plus one positive case (a `Kind: route` command is accepted). Each example fails if `check()` does not report its message. Full output: `evidence/check-framework-after-2.7.txt` (all ok).

**Disabling one check fails the script (AE4).** With the invariant 8 condition in `check()` replaced by `false` the script exits 1 with `FAIL invariant 8 is enforced … check() did not report the mutation`; the file was then restored from a copy and the script passes again (all lines ok, `git diff` shows only this change's edits).

Invariants 11 and 15 and the runtime part of 14 are not checked here (D4, left to C2 and C3).

## 2.8 Front end (AE7)

`node openspec-kit2/bin/check-server.mjs` after group 2: final line `0 problems`.

## 3.1 `lib/render.mjs`

`renderCard(doc, actionId, templatesDir)` returns the card in D5's order: the `<!-- slot: run block -->` slot; `# Action` and `## Purpose`; `# How to work this action` (topic `how-to-work`, Statement); `# Always-on rules` (one line per topic except `how-to-work` and `how-to-read-a-step`: Summary; one per `Applies: always` rule: Intent, or, when a rule has none, the Statement's first sentence); `# Procedure` (each step as `serialize` writes it, `Ref` by name); `# Records and templates` (the Records lines with `when:`, then each record's template: a `templates/…` file without comment lines in a closed fence of more backticks than its content holds; an `openspec:` value as its field text with no fence; nothing when there is no Template); `# Routes` (the action's routes, then the `blocked` and `findings` defaults naming their rule); `# Facts` (Definition, Use, the helper's Definition beside it, and the `<!-- slot: fact <id> -->` slot; then any cited helper no fact observes); `# Rules in full` (each always-on topic and rule and each cited rule once, with its Statement). Profile, Context, Notes and Kit source are never read. `stepLines`, `recordLine` and `routeLines` were factored out of `serialize` so the card and the serializer share one formatting; the round trip and `check-server` still pass.

Proof: `renderCard` returns a card for `idea.intent` without error (and, run for all 13 actions, for each action: no error).

## 3.2 `bin/render.mjs` (AE6)

`node openspec-kit2/bin/render.mjs <action> [--json] [--framework <path>]` prints the card, or with `--json` the `{action, records, routes, facts, rules}` data taken from `parse()` (no field is added; `facts` and `rules` are the catalogue items the action's steps cite). Observed: `render.mjs idea.intent --json` parses as JSON, `action.id` is `idea.intent`, the keys are `action,records,routes,facts,rules`. An unknown action prints an error and exits 1; no argument prints the usage and exits 2.

## 3.3 Render checks (AE5)

`check-framework.mjs` now renders all 13 actions and checks: every action renders; no `<!--` outside the two slot kinds; balanced fences; no Profile, Context or Kit source text; no Notes line of 30+ characters; each cited rule, always-on topic and always-on rule has its heading exactly once; the run block slot and each fact slot are present once; each Template field shows as its entry says (a `templates/` file in a fence; an `openspec:` value as text with no fence; none when there is no Template); `change.propose` shows `openspec: proposal` and `openspec: design` as text and `change.write` shows no `drafts` template; `render.mjs --json` equals `parse()`'s action. Two defects in my first draft of the checks were mine and fixed (the section cut missed `##` headings). Negative proof: inserting a stray `<!-- stray -->` into the card made the script fail; restored, it passes with 0 FAIL (`evidence/check-framework-after-3.3.txt`).

## 3.5 README

`openspec-kit2/README.md`: `bin/render.mjs` and `bin/check-framework.mjs` added to "What is here"; new "Render a card" section with the three commands. Each command, run from `openspec-kit2/`, exits 0 (`check-framework.mjs` prints 0 FAIL).

## 4.1–4.3 Template lines (AE11)

**4.1 `templates/change-ledger/origin.md`, `## Roadmap item`.** Added: "Planning-only exception: the owner's planning-only authority under which the change was planned ahead of an unmet prerequisite, naming the prerequisite, the reason, the planning-only effect and the later condition for going further, or none." Source: the `change-ledger` origin entry's Definition (`framework.md` line 2214): "any planning-only exception: the owner's planning-only authority under which the change was planned ahead of an unmet prerequisite, naming the prerequisite, the reason, the planning-only effect and the later condition for going further, or none"; also rule `roadmap.relationship`, "Dependencies and planning ahead" and "The origin entry is attribution". The template's comment line is unchanged.

**4.2 `templates/research/plan.md`, `## Questions`.** Added the gate record line. Source: the research artifact's Write rules, plan entry: "When the plan admits an experiment, the entry carries the gate record as `evidence.experiments` lists it: the decision, action or risk the result can change; the likely and the consequential results and their value; the cheapest evidence that distinguishes the outcomes; the total effort; the next evidence stage and its signal; the stop point; and each measure's definition before selection." Rule `evidence.experiments`, "Record the gate in the research plan", states the same. The sources do state a gate record for the plan, so the line is added.

**4.3 `templates/research/report.md`.** `## Answers`: "the date or version of each source, for external sources" (rule `evidence.validate-relative-to-claim`: "its relevant date or version"; the research Write rules: "each source's date or version") and the exploratory or confirmatory label (rule `evidence.exploratory-vs-confirmatory`: "label the observation exploratory"; "confirmatory only when its claim, conditions and criteria were frozen before the result was known"). `outcome` line: row 15 fix, copied from B1b's `cards/h1.md` line 216 and `baseline-v2.md` line 214: "(answered reports only; leave this line out when kind is supplied)". The rendered `idea.intent` card shows it (line 162). `check-framework.mjs` passes (0 FAIL).

## 3.4 Card comparison (AE9)

`evidence/idea-intent-card.md` is the rendered `idea.intent` card; `evidence/card-comparison.md` lists all 50 hunks against B1b's accepted card (`h6.md` with H1 and H5 shown), each in one AE9 class, with the three confirmations (H1 boundary: `framework.md` 172, 180, 186; proportional row 3 rule: 170; row 15 fix: report template). No difference is unclassified. Two findings are recorded in the comparison as owner decisions: a rule a rendered template names is rendered (task 7.1), and the full-text guardrail was added (task 7.2) and then withdrawn by decision 7 (task 8.1).

## 5.1 Mapping checker traces the adopted text (AE8)

`workspace/bin/check-mapping.mjs`: when `drafts/<workflow>.md` is absent and `history/adopted-drafts/<workflow>.md` exists, `drafts` is `framework.md` restricted to the actions and catalogue items the adopted draft names (`adoptedDraft()`). The output gains one line saying which source `drafts` came from and that the strict, tracing and cross-ledger checks run (or are skipped when there is none).

Counts, from `workspace/`, `node bin/check-mapping.mjs <workflow> [--strict]` (outputs in `evidence/check-mapping/before-5.1-*.txt` and `after-5.1-*.txt`):

| Run | Problems before | Problems after | Warnings before | Warnings after |
| --- | --- | --- | --- | --- |
| planning | 0 | 0 | 0 | 0 |
| planning `--strict` | 0 | 0 | 0 | 0 |
| frame | 0 | 0 | 36 | 36 |
| frame `--strict` | 1 | 1 | 36 | 36 |
| change | 0 | 0 | 19 | 19 |
| change `--strict` | 23 | 23 | 19 | 19 |

The problem counts are the expected planning 0/0, frame 0/1 and change 0/23. The warning counts do not rise: with the tracing restored, every purpose, record, step and route in the three adopted workflows already has its ledger row and the other ledgers' rows are already cited, so none of the restored checks adds a warning. The outputs differ from before only in the new second line (`diff` after removing it: empty). **Limitation (task 8.3, D7).** The tracing covers only the adopted *actions* (planning 5, change 1; frame adopts none, so its tracing has nothing to check). Catalogue items and preamble topics are resolved but not traced, and an edit to a catalogue item is never traced. The second output line now says so: "framework.md restricted to the N actions adopted in history/adopted-drafts/<workflow>.md (their catalogue and preamble items are resolved, not traced)". **Side effect:** with `drafts` set, `--strict` now also resolves each ledger row's cited step and route against the restricted text (`check-mapping.mjs` lines 102 and 106); that was skipped when `drafts` was null. It adds no problem: the strict problem counts are unchanged (frame 1, change 23, both `*` placeholders).

The strict, tracing and cross-ledger checks do run: a scratch copy of `framework.md` with one added step `scratch-step` in `idea.intent` made `check-mapping.mjs planning` and `planning --strict` report "drafts: idea.intent step `scratch-step` has no ledger row" (AE8). The scratch edit was made in place, reported, and reverted (`cmp` against the backup: identical).

## 5.2 Warning for an unknown `preamble:` topic (AE8)

`check-mapping.mjs` now warns when a `preamble:<topic>` destination names no topic in `doc.topics` of `framework.md` (or of any drafts file): "preamble topic `<id>` is not a topic of framework.md". Outputs: `evidence/check-mapping/after-5.2-*.txt`.

| Run | Warnings after 5.1 | Warnings after 5.2 | Problems after 5.2 |
| --- | --- | --- | --- |
| planning (with and without `--strict`) | 0 | 3 | 0 |
| frame (with and without `--strict`) | 36 | 36 | 0, strict 1 |
| change (with and without `--strict`) | 19 | 20 | 0, strict 23 |

The rise is exactly the 4 `preamble:batching` rows: planning R4a, R6a and R84a; change R1145. No problem count changes. (Whether those rows should name `rule:owner.requests` is a ledger decision for the strategy reconciliation; C1 edits no ledger.)

## 5.3 Documentation of the checker

`history/adopted-drafts/README.md`'s second paragraph and `workspace/README.md` (a paragraph after the `check-mapping` commands) now say that the checker resolves the adopted items' current text in `framework.md` from `history/adopted-drafts/<workflow>.md` when `drafts/<workflow>.md` is absent; that its strict, tracing and citation checks run; that the traceability proof of the text as adopted is the last run with the drafts in `drafts/`; that it warns on an unknown `preamble:<topic>`; and that its second output line names the source. Task 8.3 qualified the matching sentences to D7: the two READMEs now say the checks run against the adopted actions' purpose, steps, routes and records, that catalogue items and preamble topics are resolved but not traced, and that `frame` adopts no action. The checker's output line says the same. The six runs (with and without `--strict`) keep their counts: planning 0 problems and 3 warnings, frame 0 (strict 1) and 36, change 0 (strict 23) and 20. Each sentence matches the code.

## 6.1 Item 25 dispositions (AE12)

Each note of HANDOFF item 25, with the result against the code as it stands after this change. The mapping code is `workspace/bin/check-mapping.mjs` (line numbers after tasks 5.1 and 5.2).

| Note | Result |
| --- | --- |
| `information:<record>.<entry>` (planning T1, frame T2) | Already fixed. The destination pattern takes `information:<id>.<entry>` (line 81, group `centry`) and checks the entry against the catalogue (line 113). Closed. |
| Answer prefix matches two Options (planning T6) | No change. `idea.research`'s `no research` route takes both "none" answers on purpose (the route's `Decided by` lists two answers for one route). Closed with the reason. |
| Group rows read from distillations, not Kit source (planning T7) | Checked. The checker reads the groups from `distillation.md` (lines 75, 133–135) and does not read any item's `Kit source`. A fix would need each adopted item's `Kit source` to name its groups. Measured on `framework.md`: of 87 items (the actions and the five catalogues), 19 have no `G<n>` in `Kit source`: all 13 actions (which have no `Kit source` field; frame T7), `rule:routing.owner-messages`, `routing.working-mode`, `routing.target`, `routing.entry-action`, `work.delegation`, and `fact:idea.summary`. Closed with that reason; the checker keeps reading the distillations. |
| Actions have no Status or Kit source field (frame T7) | Closed. Schema §2 defines the action's fields; adding them is a schema change for the conversion roadmap. |
| Round trip not byte-exact (frame T9) | Closed by owner choice A (D2): the round trip is checked as a parse and a CR LF normalization, as task 1.7 states. |
| `Properties:` split on commas, no value syntax (frame T10, planning T4) | Fixed (D1, task 1.5): `entry.propValues`, with the value-syntax check of invariant 12 (task 2.4). |
| `preamble:` resolved only through group rows (frame T11) | Fixed (D7, task 5.2): the checker warns on a `preamble:<topic>` that names no topic of `framework.md` (line 115). |
| Purpose rows cited by number (change T2) | Checked against the restored cross-ledger check (line 170, running again since task 5.1). A citation names a row by number, not by destination, and the check does not verify that a cited number points at a row with the right destination. What it does check: every row of another ledger that goes to an action this workflow drafts is cited by number or span in this workflow's distillation, and rows are never renumbered (the contiguity check, lines 33–36). With the check running, planning and change report no "does not cite it" warning, so every such row, the purpose rows (such as change R413) included, is cited. Closed with this reason: a number is a stable identifier here, and uncited rows are reported. |

## 6.2 HANDOFF results (AE12)

- **Item 22** (stale `tick` comment, `framework.mjs`): fixed in task 1.8. The `WRITE_MODES` `tick` comment now says that unticked tasks and questions are the writer's and a tick marks one complete.
- **Item 23** (structured `when:` for Records conditions): the parser reads and writes `record.when` (task 1.2), the 11 Records lines carry `· when:`, and invariant 4 uses it (task 2.1). The schema wording was A4a's.
- **Item 24** (a `Command` field on routes): the parser reads and writes `route.command` (task 1.3), and the checker enforces invariant 17: a route command must be a `Kind: route` command, and its Effects are reported (task 2.6). The schema wording was A4a's. `plan-readiness` and `execution-stop` still wait for the strategy reconciliation, which decides their Kind (see the `plan-readiness` conflict in `evidence/notes-inventory.md`, task 6.3).
- **Item 25** (remaining tooling notes): the eight results above (6.1).
- **Item 43 (b)** (template lines): `change-ledger/origin.md`, `research/plan.md` and `research/report.md` carry their lines (tasks 4.1 to 4.3); `change-ledger/evidence.md` stays with A1b; **no tasks template is added** (owner decision 1: `framework.md` line 2054 puts the tasks in the OpenSpec artifacts, and `change.write`'s `plan-documentation` and `write-plan` steps carry the documentation duties).
- **Item 43 (c)**: `change.propose`'s Context is unchanged; it still reads `change-ledger` only. The two-record form is parsed and checked (task 1.4), so a later change can use it.
- **Item 43 (e)**: done in task 5.1: the mapping checker traces the adopted text again.
- **For the conversion roadmap (A4b):** the card renders `linked` rules in full and gives every cited fact a value slot, while schema §2 and §8 still describe them as references ("referenced by id and location"; selective facts "linked by the helper that observes them"). The schema is outside C1's scope (D5), so the wording is routed to A4b.

## 6.3 Notes inventory (AE13)

`evidence/notes-inventory.md` accounts for all 28 Notes paragraphs of the 11 actions that have Notes (`idea.intent` 4, `idea.research` 2, `research.execute` 1, `idea.propose-sequence` 4, `change.propose` 4, `change.write` 5, `change.execute` 2, `review.planning` 2, `review.delivery` 1, `review.worker` 1, `review.dispose` 2). Each behaviour sentence has the line that states it or "none", and a suggested destination; provenance sentences are marked. The three extra records the task asks for are there: the sentences C1 makes out of date (`idea.intent` paragraph 2 after task 1.4; `change.write` paragraph 1 after task 1.3); the `plan-readiness` conflict (`Kind: helper` against invariant 17; no route carries a `Command` line today, so no check fails); and `idea.intent`'s "the route commits nothing" for `route elsewhere` against invariant 4.

## 6.4 Final run

From `openspec-kit2/`: `node bin/check-framework.mjs` exits 0 with 37 `ok` lines and 0 FAIL (`evidence/final-check-framework.txt`); `node bin/check-server.mjs` reports `0 problems`. From `roadmaps/action-framework-conversion/workspace/`, the six `check-mapping.mjs` runs (`evidence/check-mapping/final-*.txt`):

| Run | Problems | Warnings |
| --- | --- | --- |
| planning | 0 | 3 |
| planning `--strict` | 0 | 3 |
| frame | 0 | 36 |
| frame `--strict` | 1 | 36 |
| change | 0 | 20 |
| change `--strict` | 23 | 20 |

The problem counts are the planned 0/0, 0/1 and 0/23. The warnings are those after task 5.2 (3 and 1 more than the base for planning and change: the 4 `preamble:batching` rows). `git status` shows changes only in the proposal's Impact paths (`openspec-kit2/` bin, `framework.md`, three templates, `README.md`; the workspace's three files; the new `render.mjs`, `lib/render.mjs` and `check-framework.mjs`) and this change folder. `git diff HEAD` on `.openspec-kit/`, `.agents/`, `openspec-kit2/schema/action-schema.md` and `openspec-kit2/runtime.md` is empty (0 files). `framework-server.mjs` is unchanged and `check-server` passes.

## Pre-integration check (step 11)

Final run, after tasks 7.1 to 7.5, on the staged delivery (`./osgk integration-check run --json`):

```
pre-integration check: pass
tree: 322184b517315eb00e3919ac754e2d48537d53bf
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 430ms
```

The status is `pass`. The "mode=skip base=382ef2e1 (only untested paths changed)" line, which the earlier record wrongly gave as the check's result, is the project script's own last output line, printed inside the passing run. It does not describe the check's status. The recorded tree is the staged delivery; the `execute:` checkpoint differs from it at most in this `evidence.md`, so `matchesCheckpoint` holds. The earlier `evidence/integration-check.txt` described a tree that no longer exists and was removed; this entry replaces it. `.osgk/integration-check.yaml` is unchanged.

The six `check-mapping.mjs` runs repeat the earlier counts, byte for byte (`evidence/check-mapping/final-*.txt`): problems 0/0, 0/1 and 0/23. `check-framework.mjs` exits 0 with 39 `ok` lines (`evidence/final-check-framework.txt`), and `check-server.mjs` reports `0 problems`. `git status` shows only `openspec-kit2/` (the two scripts, the renderer, `framework.md`) and this change's folder; `git diff` on `.openspec-kit/`, `.agents/`, the schema and `runtime.md` is empty.

## 7.1 Rules named by rendered templates (AE14)

`lib/render.mjs` now adds every catalogue rule id that a rendered template's text (comments removed) names as a whole token to the card's rules (`namedRules`). `check-framework.mjs` gained two checks: each such rule has its `# Rules in full` heading exactly once, in every action; and the `idea.intent` card shows `review.isolation`.

- With the change: `check-framework.mjs` passes. The `idea.intent` card carries `## Rule \`review.isolation\``; it also adds `evidence.exploratory-vs-confirmatory`, which the research report template (`templates/research/report.md`, `## Answers`) names; `review.isolation` is the one the `idea-ledger` review template names.
- With the `namedRules` call removed from `renderCard` (restored afterwards): 2 checks fail, 7 problems, including `idea.intent: rule review.isolation: named by a template, heading is not there exactly once`.
- Limitation: the check reuses `namedRules` to find the names, so it proves each named rule is rendered once, not that the token rule is right. The `idea.intent` check names one rule independently.

## 7.2 Full-text guardrail (AE15) — withdrawn

Task 7.2 appended D11's sentence to the Definition of `project.spec-text`. The owner then withdrew D11 ("ok f1c", decision 7): the sentence conflicted with `read-context`'s allowance for a very large spec, and A3's proportional rule replaced B1b's guardrail. Task 8.1 removed the sentence, so the delivered `framework.md` carries no D11 text and the card shows no guardrail paragraph. Task 7.2's original claims (the card shows the sentence; "no meaning changed") no longer hold and are superseded by §8.1: removing the sentence restored the base wording, and `framework.md` now differs from base only by the D3 lines.

## 7.3 Rerendered card and comparison (AE9)

`evidence/idea-intent-card.md` was rerendered (492 lines). The diff against `h6.md` was 51 hunks then (50 after task 8.1 removed the guardrail). Against the earlier card, the card gains the two rule sections `evidence.exploratory-vs-confirmatory` and `review.isolation`. `evidence/card-comparison.md` classifies each: `review.isolation` is now adopted, the row 3 guardrail paragraph is card-only (withdrawn by task 8.1), the new `evidence.exploratory-vs-confirmatory` row is added, the findings section records owner decisions 6 and 7 (7 as withdrawn), and "(task 1.7)" now reads "(task 1.2)". No difference is unclassified.

## 7.4 Reference corrections

- §6.1 invariant 12 now cites task 2.4. §6.2 item 23 says invariant 4 uses `when` (task 2.1) and the parser reads `record.when` in task 1.2. §6.2 item 24 cites task 2.6. The remaining "task 1.7" references are the CR LF task, which is correct. Each reference matches `tasks.md`.
- `framework.mjs`'s head comment now says a route `- Effects:` line is read only so the checker can report it (invariant 17). §1.8 states the same exception to "reads no form the comment omits". The `evidence/card-comparison.md` "(task 1.7)" was corrected in 7.3.
- §3.4 now describes the findings as owner decisions, to match the comparison.
- After the comment edit, `check-framework.mjs` has no failing check and `check-server.mjs` reports 0 problems.

## 8.1 D11 withdrawn (AE15)

Removed D11's sentence from `project.spec-text`'s Definition in `openspec-kit2/framework.md` (owner decision 7, "ok f1c"). `git diff 382ef2e1 -- openspec-kit2/framework.md` now shows 12 insertions and 12 deletions, all in the D3 `when:` and Context lines; no `project.spec-text` hunk. `check-framework.mjs`: 0 FAIL.

## 8.2 Notes inventory corrected (AE13)

Edited `evidence/notes-inventory.md`: the "already stated" cells that cited route `Effects` now name the route's `Information` (idea.research, research.execute); the proposed destinations that were route `Effects` are now the route's `Information` or a route `Command` and that command's Effects; "task 2.8" is now 2.6. `grep` finds no cell naming a route's `Effects` (the remaining "Effects" are a command's). Rows unchanged (the 28 paragraphs stay accounted for; no row added or removed).

## 8.4 Notes render check at sentence level (AE5, D6)

`check-framework.mjs` "render: no Notes text" now splits every action's Notes into sentences (on line breaks and after `.`, `;`, `!`, `?`; at least 30 characters, whitespace normalized), drops each sentence that also appears outside Notes (the serialized `framework.md` with every Notes removed, plus every file under `templates/`), and fails when any remaining sentence is on any action's card.

Negative proof, in a scratch copy of `openspec-kit2/` in `/tmp` (deleted after): the renderer patched to add `idea.propose-sequence`'s Notes to the `idea.intent` card made the check fail ("FAIL render: no Notes text (14)", script exit 1). The unpatched tree passes (`ok`, exit 0). Limitation found on the way: a leaked sentence that the scratch edit also wrote into `framework.md` outside Notes is, by D6's exception, not a leak, so the proof mutates the renderer, not the text.

## 8.5 Evidence corrected (AE9)

- §7.1 now names the research report template for `evidence.exploratory-vs-confirmatory` (the `idea-ledger` review template names `review.isolation`).
- §7.2, §7.3 and the §3.4 summary record the D11 withdrawal; no D11 claim is left standing as current.
- `evidence/idea-intent-card.md` was rerendered after task 8.1 (492 lines; one line shorter in text, the Definition without the sentence). The diff against `h6.md` is 50 hunks.
- `evidence/card-comparison.md`: the two default-route `See:` lines are classed as layout (the renderer writes them); the guardrail paragraph is card-only (owner decision 7); both template-named rules (`review.isolation`, `evidence.exploratory-vs-confirmatory`) are listed as adopted; finding 2 records the withdrawal. No difference is unclassified: every hunk's reference line starts a table row.

## 8.6 Full set and pre-integration check on the final tree

Final run after tasks 8.1 to 8.5 (`evidence/final-check-framework.txt`, `evidence/check-mapping/final-*.txt`): `check-framework.mjs` exits 0 with 39 `ok` lines and 0 FAIL; `check-server.mjs` reports `0 problems`; the six `check-mapping.mjs` runs keep their counts (planning 0 problems, 3 warnings, with and without `--strict`; frame 0 (strict 1) and 36; change 0 (strict 23) and 20). `git diff` on `.openspec-kit/`, `.agents/`, `openspec-kit2/schema/action-schema.md` and `runtime.md` is empty; the changed paths are all in the proposal's Impact paths or this change folder. `openspec validate --strict` passes. The staged whitespace check against the base `382ef2e1` is clean.

`./osgk integration-check run --json` on the staged delivery:

```
pre-integration check: pass
tree: cafde3ae7ee9c7c8b8bd811877b5b97107ac885a
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 553ms
```

`.osgk/integration-check.yaml` is unchanged. The recorded tree is the staged delivery before this entry; the `execute:` commit differs from it only in this `evidence.md`.

Observed after the delivery commit: `matchesCheckpoint('cafde3ae7ee9c7c8b8bd811877b5b97107ac885a', '13c40ace2a0657bf8e0ea466c0ea7432a7aafd4b', {change: 'runtime-renderer-parser-checker'})` returned `true`. The only path that differs between that tree and the commit is this `evidence.md`, so the result holds for the final commit that adds this paragraph (re-observed at 76f6e0ba: true).

## 9.1 Always-on list layout (owner decision 8)

`lib/render.mjs` now writes `# Always-on rules` as the fixed line "Each rule is given in full under Rules in full below." followed by `- **<title>** (\`<id>\`): <text>` for each preamble topic and `Applies: always` rule, leaving out `how-to-work`, `how-to-read-a-step` and `open-items`. In the rerendered `idea.intent` card the lead-in appears once and no title repeats its id (for example `**Context rules** (\`context-rules\`)`). Check added in `check-framework.mjs`: the section opens with the lead-in and every line matches that form; with the lead-in removed from the renderer (restored afterwards) the script exits 1.

## 9.2 Open items under How to work this action (owner decision 8)

`# How to work this action` now ends with `## Open items`: the `<!-- slot: open items -->` slot, then the `open-items` topic's Statement. The topic is not in the always-on list and has no `## Rule \`open-items\`` heading under `# Rules in full`. `check-framework.mjs` gained a per-action check (slot then Statement under How to work, slot, heading and Statement each exactly once, no rules-in-full heading, not in the list); its slot stripper and the always-on heading check now treat the open-items slot and topic accordingly. Result: passes for all 13 actions. With the slot removed from the renderer (restored afterwards) the script exits 1 ("## Open items with its slot does not end How to work this action"; "open items slot is not there exactly once").

## 9.3 Rerendered card and comparison (AE9)

`evidence/idea-intent-card.md` was rerendered (495 lines; six slots: run block, open items, four facts). `diff cards/h6.md idea-intent-card.md` now has 51 hunks. `evidence/card-comparison.md` updated: header counts, the slot count, the C line numbers (shifted by the new section and list lines), and three rows for the layout changes: the new `## Open items` section (slot; layout), the fixed always-on lead-in (layout), and the always-on lines' `**<title>** (\`<id>\`)` form with `open-items` out of the list (the row's text); the `open-items` Statement row now points at its new place. No difference is unclassified. Limitation: line numbers inside rows were remapped by a line diff of the old and new card and the changed rows were set by hand.

## 9.4 Full set and pre-integration check on the final tree

Final run after tasks 9.1 to 9.3 (`evidence/final-check-framework.txt`, `evidence/check-mapping/final-*.txt`): `check-framework.mjs` exits 0 with 41 `ok` lines and 0 FAIL; `check-server.mjs` reports `0 problems`; the six `check-mapping.mjs` runs keep their counts (planning 0 problems, 3 warnings, with and without `--strict`; frame 0 (strict 1) and 36; change 0 (strict 23) and 20). `git diff` on `.openspec-kit/`, `.agents/`, `openspec-kit2/schema/action-schema.md` and `runtime.md` is empty; the changed paths are `openspec-kit2/bin/lib/render.mjs`, `openspec-kit2/bin/check-framework.mjs` and this change folder. `openspec validate --strict` passes.

`./osgk integration-check run --json` on the staged delivery:

```
pre-integration check: pass
tree: 9b246076826786449b963f26128e1df44635958d
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 462ms
```

`.osgk/integration-check.yaml` is unchanged. The recorded tree is the staged delivery before this entry; the `execute:` commit differs from it only in this `evidence.md`.

Observed after the delivery commit: `matchesCheckpoint('9b246076826786449b963f26128e1df44635958d', '7393b7871f1715dee8835054ac822ea98f5a5122', {change: 'runtime-renderer-parser-checker'})` returned `true`. The only path that differs between that tree and the commit is this `evidence.md`, so the result holds for the final commit that adds this paragraph.

## 10.1 Open items shows the Summary (second read)

`lib/render.mjs` now ends `# How to work this action` with `## Open items`: the slot, the `open-items` Summary, then "(full rule: `open-items`, under Rules in full)". The Statement is back under `# Rules in full` as `## Rule \`open-items\` · …`; the topic stays out of the always-on list. `check-framework.mjs`'s per-action open-items check now expects the slot, Summary and pointer once under `## Open items`, and the topic heading and Statement once under Rules in full; the "each cited rule has its heading once" check counts `open-items` again.

Result: `check-framework.mjs` exits 0 with 41 `ok` lines and 0 FAIL, for all 13 actions. Negative proof: with the renderer patched to put the Statement back under `## Open items` (restored afterwards), the script exits 1 with a FAIL.

## 10.2 Rerendered card, comparison and full set (second read)

`evidence/idea-intent-card.md` was rerendered (501 lines; six slots, as before). `diff cards/h6.md idea-intent-card.md` now has 50 hunks (one fewer: the `open-items` rule section is back where B1b's card had it, so two earlier hunks merge). `evidence/card-comparison.md` is updated: the line counts, the `## Open items` row (slot, Summary and pointer), the `open-items` row (Statement under Rules in full, adopted), and the card line numbers after line 262, which moved by six. No difference is unclassified (AE9). Limitation: the line numbers were remapped from a line diff of the old and new card, and the changed rows were set by hand.

Final run after tasks 10.1 and 10.2 (`evidence/final-check-framework.txt`, `evidence/check-mapping/final-*.txt`): `check-framework.mjs` exits 0 with 41 `ok` lines and 0 FAIL; `check-server.mjs` reports `0 problems`; the six `check-mapping.mjs` runs are byte-identical to group 9's (planning 0 problems, 3 warnings, with and without `--strict`; frame 0 (strict 1) and 36; change 0 (strict 23) and 20). `git diff` on `.openspec-kit/`, `.agents/`, `openspec-kit2/schema/action-schema.md` and `runtime.md` is empty; the changed paths are `openspec-kit2/bin/lib/render.mjs`, `openspec-kit2/bin/check-framework.mjs` and this change folder. `openspec validate --strict` passes.

`./osgk integration-check run --json` on the staged delivery:

```
pre-integration check: pass
tree: e8f418f64ef5e8f48cdff94c5e016ea4ffcea74c
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 462ms
```

`.osgk/integration-check.yaml` is unchanged. The recorded tree is the staged delivery before this entry; the `execute:` commit differs from it only in this `evidence.md`.

Observed after the delivery commit: `matchesCheckpoint('e8f418f64ef5e8f48cdff94c5e016ea4ffcea74c', '47b691d603b3e82493136c4c451e959a7ebd83f2', {change: 'runtime-renderer-parser-checker'})` returned `true`. The only path that differs between that tree and the commit is this `evidence.md`, so the result holds for the final commit that adds this paragraph.

## Completion: pre-archive rehearsal

- **Accepted checkpoint A:** `d1d737e9`. **Target T:** `382ef2e1` (`origin/main`, an ancestor of A).
- **Roadmap Status edit:** `roadmaps/action-framework/roadmap.md`, item "C1. Renderer, parser and invariant checker". The entry state was clean and the line read `- **Status:** Proposed.` It now reads `- **Status:** Done; [runtime-renderer-parser-checker](../../openspec/changes/archive/2026-11-03-runtime-renderer-parser-checker/).`
- **Practice archive** (`--target-ref 382ef2e1 --run-integration-check --roadmap-file roadmaps/action-framework/roadmap.md`): `passed`. The whitespace findings are empty, and `specCombination` is `passed` with no comparisons (`skip_specs: true`).
- **Pre-integration check (step 5):** `pass` on checked tree `28311c26e7739248706cda37d3f42b831de80216`, run from T's declaration (digest `8064a6c3…24d41d`, exit 0).
- **Paseo workspace** `wks_11d1742a1d04fe10` and its worktree and branch are retained.

## Completion: archive and integration

- **Archive:** `node .openspec-kit/bin/openspec-native.mjs archive runtime-renderer-parser-checker --json --yes` archived the change as `openspec/changes/archive/2026-11-03-runtime-renderer-parser-checker` with `specsUpdated: false` (`skip_specs: true`). It returned no warnings.
- **Comparison with the saved rehearsal:** `--compare-synced` returned `passed` with no differing paths.
- **Links:** the archived change has no repository-relative links that move with the archive. Nothing outside the archive links to the active path. No link rewrite was needed.
- **Roadmap effect:** only the C1 `Status:` line changed, to Done with the archive link.
- **Strategy reconciliation:** the Done edit does not by itself need Roadmap Develop. Human Acceptance routes S1–S3 to roadmap items C2 and C3. Those are material input and go to Roadmap Develop as a separate step, with no strategy written in this checkpoint. T1–T5 are recorded for the Notes-move change.

## Completion: pre-integration check (step 11)

- **T:** `382ef2e1`, unchanged since the practice archive (fetched again before integration). T is an ancestor of C, so the integrated tree I is C's tree.
- **Step 5 checked tree X:** `28311c26e773…` (`pass`).
- **Run on I:** `./osgk integration-check run` on a throwaway two-parent commit (T, C) returned exit 0. The output reads "mode=skip base=382ef2e1 (only untested paths changed)", and the six tests it ran pass. This is a pass by skip: the check ran on I and found only untested paths changed.
- **Declaration:** `.osgk/integration-check.yaml` is the same in T and C.
