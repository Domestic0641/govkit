# Tasks

Paths are relative to the repository root unless stated otherwise. `W` is
`roadmaps/action-framework-conversion/workspace`. Design decisions are cited
as D1 to D10; evidence claims as AE1 to AE13 (proposal, Evidence and
Acceptance Plan). Record each task's result in `evidence.md`.

## 1. The reader reads every decided form and writes it back whole

- [x] 1.1 Create `openspec-kit2/bin/check-framework.mjs` with the
  round-trip check and the CR LF check (D2, D6).
  - **Round trip:** per `#` and `##` heading unit, the word multisets of
    `framework.md` and `serialize(parse(framework.md))` are equal, and
    reparsing is deep-equal.
  - **Output:** one line per check; exit 1 on failure.
  - **Proof:** run it at base. It must fail, naming exactly the 6 units
    listed in design Context.
- [x] 1.2 In `openspec-kit2/bin/lib/framework.mjs`, parse and serialize the
  Records `· when: <text>` part as `record.when` (D1). Then make the
  `framework.md` Records edits of D3 items 1, 3 and 4, keeping each
  condition's words.
  - **The edits:**
    - the 9 lines 203, 269, 366, 367, 440, 441, 521, 873 and 874;
    - `change.complete`'s completion line gains
      `· when: completion is approved`;
    - `idea.intent`'s intent line gains `· when: the intent is approved`.
  - **Proof:**
    - the round-trip check passes with 0 units differing (AE1);
    - the before/after table for these 11 lines is written (AE10).
- [x] 1.3 Parse and serialize a route's ``- Command: `<name>` `` as
  `route.command`, placed after `Decided by` and before `Information` (D1).
  - **Proof:** a scratch text with one route carrying `Command` round-trips
    with the field in place. The check script asserts this.
- [x] 1.4 Make `parseContingent` read the two-record form, returning
  `ids: [a, b]` with `id` the first. Then change `idea.intent`'s Context in
  `framework.md` to ``by `idea-ledger` or `change-ledger` ›
  review.coverage → effectively new: fresh | new: same | bounded: same |
  unbounded: same`` (D1, D3 item 2).
  - **Not changed:** `change.propose`'s Context, and any Notes.
  - **Proof:**
    - the round trip passes;
    - `parseContingent` on both forms returns the expected ids, asserted in
      the script;
    - the line is added to the AE10 table.
- [x] 1.5 Split `Properties:` on commas outside brackets into
  `{name, values, note}` (D1). Keep `entry.properties` as the list of names,
  add `entry.propValues`, and keep the written text for serialize.
  - **Proof:** the research report entry yields `kind` with values
    `answered`, `supplied` and `outcome` with three values and the note
    `answered reports only`, asserted in the script. The round trip passes.
- [x] 1.6 Parse the preamble topics into `doc.topics`, each with `id`,
  `title` and the fields Status, Summary, Statement and Kit source. Keep
  `doc.preamble` whole for serialize (D1).
  - **Proof:** the script asserts the seven topic ids: `blocked-route`,
    `context-rules`, `record-header`, `findings-route`, `how-to-work`,
    `how-to-read-a-step` and `open-items`. Each has a non-empty Summary and
    Statement.
- [x] 1.7 Normalize CR LF to LF at the start of `parse` (D1, packet rule B).
  - **Proof:** the CR LF check passes (AE2).
- [x] 1.8 Update the format reference comment at the head of
  `framework.mjs`:
  - document the `when:` part, the route `Command`, the two-record
    contingency and the property value syntax;
  - correct the `WRITE_MODES` `tick` comment as D1 states (HANDOFF item 22).

  Reader: maintainers of the parser. Source: schema §5, §6, §6a and D1.
  - **Proof:** each form named in the comment is one the parser reads, and
    the parser reads no undocumented form. Checked by review against the
    code.
- [x] 1.9 Run `node openspec-kit2/bin/check-server.mjs`.
  - **Proof:** it reports 13 actions and `0 problems` (AE7).

## 2. The checker enforces every invariant checkable at edit time

- [x] 2.1 Add the invariant 4 check, implementing the rule in D4 exactly:
  where each terminal route leaves, which producers write (the judge-step
  exception), and the finding for a record with no writing step.
  - **Proof:**
    - on a parsed copy with the `when` of D3 items 3 and 4 removed, the
      check reports exactly the two records D4 names under "Present
      finding", and nothing else; the output is recorded in `evidence.md`;
    - `check(parse(framework.md))` reports 0 problems with 1.2's edits in
      place;
    - removing the `when` of `idea.intent`'s research report record, and
      of `change.propose`'s proposal record, each reports invariant 4.
- [x] 2.2 Add the invariant 8 check: a step with `Blocked if` needs a
  `blocked` route or the preamble `blocked-route` topic.
  - **Proof:** a mutation that removes the topic from `doc.topics` and adds a
    `Blocked if` step is reported.
- [x] 2.3 Add the invariant 10 check, for actions with a Commands entry of
  `Kind: action` (D4).
  - **Proof:** in a copy, removing `project.context` from the `change.write`
    command's Definition and Effects is reported. The action cites
    `project.context` and `plan.progress`, both `always`, and the command
    names both. `framework.md` stays at 0.
- [x] 2.4 Extend the invariant 12 check (D4):
  - a contingency over a property with declared values maps each value
    exactly once and no other;
  - a two-record contingency names records that both declare the entry and
    the property.
  - **Proof:** two mutations are reported: an unknown second record, and a
    mapping missing a declared value on a property given values in a copy.
- [x] 2.5 Record invariant 16 as already covered (D4): `framework.mjs`
  lines 292 and 295–297. No new check code.
  - **Proof:** its failing example in 2.7 (an Isolation added to an action
    with no review step) is reported.
- [x] 2.6 Add the invariant 17 check: a route's `command` names a Commands
  entry of `Kind: route`, and a route carries no Effects.
  - **Proof:** a route given `command: plan-readiness`, which is a helper,
    is reported. A route given `command: integrate`, which is a route
    command, is not.
- [x] 2.7 In `check-framework.mjs`, add `check()` at 0 problems (AE3) and
  the failing-example table: one mutation each for invariants 1, 2, 3, 4,
  5, 5a, 6, 7, 8, 9, 10, 12, 13, 14 (fixed part), 16 and 17, applied to deep
  copies.
  - **Proof:** the script passes, and fails when any one check in `check()`
    is disabled. Show this by disabling one, then restore it (AE4).
- [x] 2.8 Run `check-server.mjs`.
  - **Proof:** `0 problems` (AE7).

## 3. The renderer produces the accepted card

- [x] 3.1 Create `openspec-kit2/bin/lib/render.mjs` with
  `renderCard(doc, actionId, templatesDir)` (D5):
  - the sections in D5's layout table, in order, from their stated sources;
  - each record's template found through its entry's `Template` field: a
    `templates/…` file without comment lines, in a closed fence; an
    `openspec:` value as its field text, with no fence; nothing for an
    entry with no Template;
  - slots marked `<!-- slot: run block -->` and
    `<!-- slot: fact <id> -->`;
  - nothing from Profile, Context, Notes or Kit source;
  - each cited rule and each always-on topic or rule given once in "Rules in
    full";
  - no "How to read a step".
  - **Proof:** `renderCard` returns a card for `idea.intent` without error.
- [x] 3.2 Create `openspec-kit2/bin/render.mjs <action> [--json]
  [--framework <path>]`. It prints the card, or, with `--json`, the
  `{action, records, routes, facts, rules}` data from `parse()` (D5, H7).
  - **Proof:** `node openspec-kit2/bin/render.mjs idea.intent --json` parses
    as JSON, and its `action.id` is `idea.intent` (AE6).
- [x] 3.3 Add the render checks of D6 item 5 to `check-framework.mjs`, run
  over all 13 actions:
  - no `<!--` outside slots;
  - balanced fences;
  - no `Profile:`, `Context:` or `Kit source`, and no text from any
    action's Notes;
  - each cited rule's heading exactly once;
  - the run block and fact slots present;
  - the template cases: `change.propose`'s card shows `openspec: proposal`
    and `openspec: design` as text with no fence, and `change.write`'s card
    shows no template for `drafts`.
  - **Proof:** the script passes (AE5).
- [x] 3.4 Render `idea.intent` to
  `openspec/changes/runtime-renderer-parser-checker/evidence/idea-intent-card.md`.
  Write `evidence/card-comparison.md` against B1b's accepted card: archive
  `2026-10-29-runtime-card-efficiency`, `cards/baseline-v2.md` with the H1,
  H5 and H6 edits as `cards/h1.md`, `h5.md` and `h6.md` show them.
  - **Classes:** each difference is one of the five in AE9.
  - **Confirm:** the H1 decision boundary, the proportional row 3 rule and
    the row 15 fix (after task 4.3) each render, with their `framework.md`
    or template line.
  - **Proof:** no unclassified difference remains (AE9).
- [x] 3.5 Update `openspec-kit2/README.md`. Reader: someone opening the
  folder. Source: D5 and D6.
  - add `bin/render.mjs` and `bin/check-framework.mjs` to "What is here";
  - add a short "Render a card" section with
    `node bin/render.mjs <action>`, `--json` and
    `node bin/check-framework.mjs`.
  - **Proof:** each command as written runs from `openspec-kit2/`.

## 4. The templates carry their declared lines

- [x] 4.1 In `openspec-kit2/templates/change-ledger/origin.md`, under
  `## Roadmap item`, add the planning-only exception line (D8). Word it from
  the origin entry's Definition, `framework.md` line 2214, and rule
  `roadmap.relationship`.
  - **Proof:** the AE11 entry quotes the source sentence beside the line.
    The comment line is unchanged.
- [x] 4.2 In `templates/research/plan.md`, under `## Questions`, add the
  experiment gate record line. Word it from rule `evidence.experiments` and
  the research plan entry's write rules in `framework.md`.
  - **Proof:** the AE11 entry quotes the source sentences. If they state no
    gate record for the plan, the line is not added and the evidence says
    so.
- [x] 4.3 In `templates/research/report.md`:
  - in `## Answers`, add the source date or version for external sources
    (rule `evidence.validate-relative-to-claim`) and the exploratory or
    confirmatory label (rule `evidence.exploratory-vs-confirmatory`);
  - apply B1's row 15 fix to the `outcome` header line, as B1b's cards carry
    it.
  - **Proof:** each AE11 entry cites its source. The rendered `idea.intent`
    card shows the fixed `outcome` line. `check-framework.mjs` passes.

## 5. The mapping checker traces the adopted text again

- [x] 5.1 In `W/bin/check-mapping.mjs`, when `drafts/<workflow>.md` is
  absent, read the action and catalogue ids from
  `history/adopted-drafts/<workflow>.md` and build `drafts` as
  `framework.md` restricted to those ids (D7).
  - **Proof:** from `W`, `node bin/check-mapping.mjs planning|frame|change`
    with and without `--strict` gives problems planning 0/0, frame 0/1 and
    change 0/23. The strict, tracing and cross-ledger checks run, as the
    output states. The warning counts at base and after this task are
    recorded in `evidence.md`, with each rise explained per check. A scratch copy of `framework.md` with one added
    unrecorded step in a planning action reports it (AE8). The scratch copy
    is deleted.
- [x] 5.2 Add the warning for a `preamble:<topic>` destination that names no
  topic in `doc.topics`.
  - **Proof:** the 4 `preamble:batching` rows (planning 3, change 1) are
    warned. Compared with the counts after 5.1, the warning counts rise by
    exactly those rows and no problem count rises (AE8).
- [x] 5.3 Update `W/history/adopted-drafts/README.md`'s second paragraph and
  `W/README.md`'s `check-mapping` lines. They should say that the checker
  resolves the adopted items' current text in `framework.md` and that its
  strict, tracing and citation checks run. Reader: whoever runs the mapping
  checker. Source: 5.1.
  - **Proof:** each sentence matches 5.1's behaviour.

## 6. The handed-over items and the Notes inventory are recorded

- [x] 6.1 Check planning T7 and change T2 against `check-mapping.mjs`, then
  fix each, or close it with the reason (D9).
  - **Proof:** AE12 records the result for every item 25 note in D9's table,
    with the code line or reason.
- [x] 6.2 Write the HANDOFF results in `evidence.md`: items 22, 23, 24, 25
  and 43 (b), (c) and (e). Include:
  - that `change-ledger/evidence.md` stays with A1b;
  - that no tasks template is added (owner decision 1);
  - that `change.propose`'s Context is unchanged (item 43 (c));
  - for the conversion roadmap (A4b): the card renders `linked` rules in
    full and gives every cited fact a value slot, while schema §2 and §8
    still describe them as references (D5).
  - **Proof:** each item has one line naming its task or reason (AE12).
- [x] 6.3 Write `evidence/notes-inventory.md` (owner decision 4). For every
  Notes paragraph of the 11 actions that have Notes, record each sentence
  that states behaviour, with:
  - its action;
  - the step, route, rule or catalogue line that already states it, or
    "none";
  - a suggested destination: a step, rule, catalogue entry or route
    `Command`.

  Mark the rest as provenance. Also record, for the follow-up change:
  - the Notes sentences C1 makes out of date: `idea.intent` paragraph 2
    (after task 1.4) and `change.write`'s "the parser has no Command field
    on routes yet" (after task 1.3);
  - the `plan-readiness` conflict: the `change.write` command's Definition
    and Notes call it the `plan written` route's route command, but the
    Commands catalogue gives it `Kind: helper`, which invariant 17 rejects
    on a route;
  - `idea.intent`'s "the route commits nothing" for `route elsewhere`,
    while by invariant 4 that re-route commits the review entry
    `review-objective` wrote.
  - **Proof:** every paragraph is accounted for (AE13).
- [x] 6.4 Run the full set once more: `check-framework.mjs`,
  `check-server.mjs` and the six `check-mapping.mjs` runs. Check that
  `git status` shows changes only in the proposal's Impact paths and this
  change folder, and that `git diff` on `.openspec-kit/`, `.agents/`,
  `schema/action-schema.md` and `runtime.md` is empty.
  - **Proof:** all pass. The results are in `evidence.md`.

## 7. Change Review round 1 corrections

- [x] 7.1 In `lib/render.mjs`, add to the card's rules each catalogue rule
  that a rendered template's text names (design D5, owner decision 6).
  Add a render check to `check-framework.mjs`: a rule id named in a
  rendered template has its `# Rules in full` heading exactly once.
  - **Proof:** AE14. The `idea.intent` card shows `review.isolation`, and
    removing the new code makes the script fail.
- [x] 7.2 Append D11's sentence to `project.spec-text`'s Definition in
  `openspec-kit2/framework.md`.
  - **Proof:** AE15. The card shows it; `check-framework.mjs` passes.
- [x] 7.3 Rerender `evidence/idea-intent-card.md` and update
  `evidence/card-comparison.md`: the `review.isolation` and row 3 rows
  become adopted, and its findings section records the owner decisions.
  Correct its "(task 1.7)" to "(task 1.2)".
  - **Proof:** no unclassified difference remains (AE9).
- [x] 7.4 Correct `evidence.md`: §6.1 invariant 12 is task 2.4; §6.2
  item 23 says invariant 4 uses `when` (task 2.1); §6.2 item 24 cites task
  2.6. Add to `framework.mjs`'s head comment that a route `- Effects:`
  line is read only so the checker can report it, and correct §1.8.
  - **Proof:** each reference matches `tasks.md`'s numbering.
- [x] 7.5 Rerun group 6.4's full set, then run `./osgk integration-check
  run` on the final tree. Record its actual result in `evidence.md`,
  replacing the contradictory "mode=skip" statement.
  - **Proof:** `matchesCheckpoint` holds for the delivery checkpoint.

## 8. Change Review round 2 corrections

- [x] 8.1 Withdraw D11 (owner decision 7, "ok f1c"): restore
  `project.spec-text`'s Definition in `openspec-kit2/framework.md` to its
  text at base `382ef2e1`.
  - **Proof:** AE15. `git diff 382ef2e1 -- openspec-kit2/framework.md`
    shows only the 12 D3 lines; `check-framework.mjs` passes.
- [x] 8.2 Correct `evidence/notes-inventory.md`: "already stated" cells that
  cite route `Effects` name the route's `Information` (or "none"); proposed
  route `Effects` destinations become a route `Command` and that command's
  Effects, or the route's `Information`; "task 2.8" becomes 2.6.
  - **Proof:** no cell names route `Effects`; the 28 paragraphs stay
    accounted for (AE13).
- [x] 8.3 State the tracing scope in `workspace/bin/check-mapping.mjs`'s
  source line (the action count; catalogue and preamble items resolved,
  not traced), and qualify the matching sentences in `workspace/README.md`
  and `history/adopted-drafts/README.md` to D7. Record the limitation and
  the strict step and route resolution side effect in evidence §5.1 and
  §5.3.
  - **Proof:** the six runs keep their problem and warning counts; each
    sentence matches the code.
- [x] 8.4 Strengthen the render check "no Notes text" to D6: no sentence of
  any action's Notes appears on any card, except a sentence that also
  appears outside Notes in `framework.md` or the templates.
  - **Proof:** inserting one Notes sentence of another action into a card
    makes the script fail; restored, it passes.
- [x] 8.5 Correct the evidence: §7.1 names the research report template
  for `evidence.exploratory-vs-confirmatory`; §7.2 and every D11 claim
  record the withdrawal; `card-comparison.md` classes the `See:` default
  route lines as layout, the guardrail paragraph as card-only (owner
  decision 7), and lists both template-named rules.
  - **Proof:** rerendered `idea-intent-card.md`; no unclassified
    difference (AE9).
- [x] 8.6 Rerun group 6.4's full set and `./osgk integration-check run` on
  the final tree. Record in `evidence.md` the observed
  `matchesCheckpoint(<recorded tree>, <delivery commit>, {change})` result,
  run after the final commit.
  - **Proof:** the recorded call returns `true`.

## 9. Human Acceptance 1 layout fixes

- [x] 9.1 In `lib/render.mjs`, lay out the always-on list as D5 states
  (owner decision 8): the fixed lead-in line, then `**<title>**
  (\`<id>\`): <text>` for each item. Leave `open-items` out of the list.
  - **Proof:** the rendered `idea.intent` card shows the lead-in once, and
    no title repeats its id.
- [x] 9.2 In `lib/render.mjs`, end `# How to work this action` with
  `## Open items`: the `<!-- slot: open items -->` slot, then the
  `open-items` topic's Statement. Do not render that topic again under
  `# Rules in full`. Update the render checks in `check-framework.mjs` so
  that both slot kinds and the moved topic are expected, and each heading
  still appears exactly once.
  - **Proof:** `check-framework.mjs` passes for all 13 actions. Removing
    the open-items slot makes it fail.
- [x] 9.3 Rerender `evidence/idea-intent-card.md` and update
  `evidence/card-comparison.md` for the two layout changes, classed as
  layout.
  - **Proof:** no difference is unclassified (AE9).
- [x] 9.4 Rerun group 6.4's full set and `./osgk integration-check run` on
  the final tree. Record in `evidence.md` the observed `matchesCheckpoint`
  result, run after the final commit.
  - **Proof:** the recorded call returns `true`.

## 10. Human Acceptance 1 second-read layout fix

- [ ] 10.1 In `lib/render.mjs`, `## Open items` shows the slot, then the
  `open-items` topic's Summary and "(full rule: `open-items`, under Rules
  in full)". The topic's Statement renders under `# Rules in full` again.
  Update the render checks to match: the slot appears once under
  `## Open items`, and the topic's heading appears once under Rules in
  full.
  - **Proof:** `check-framework.mjs` passes for all 13 actions. Moving
    the Statement back to the top makes it fail.
- [ ] 10.2 Rerender `evidence/idea-intent-card.md`, update
  `evidence/card-comparison.md` (layout), rerun group 6.4's full set and
  `./osgk integration-check run`, and record the observed
  `matchesCheckpoint` result after the final commit.
  - **Proof:** no unclassified difference; the recorded call returns
    `true`.

## Workflow follow-up

- Human Acceptance 1 (the owner's read of the card) and completion approval
  happen in Change Review and Change Complete, outside this ledger.
- After completion, the strategy reconciliation uses the AE12 and AE13
  records. They cover the HANDOFF items, the separate change that moves the
  rules in Notes before C3, and the `preamble:batching` rows. They also
  use `findings.md` Human Acceptance 1: text problems T1 to T4 go to the
  Notes-move change, and S1 to S3 go to C2 and C3.
