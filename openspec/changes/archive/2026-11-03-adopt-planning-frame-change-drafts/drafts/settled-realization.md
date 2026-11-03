# Settled realization: adopt-planning-frame-change-drafts

The text the executor applies for roadmap item A4a. W is
`roadmaps/action-framework-conversion/workspace/`; K is `openspec-kit2/`.
T is this change's `tools/assemble.mjs`.

Authority: the plan meaning the owner confirmed ("Approve", 2026-11-03) in
planner session `01a19f53-23b1-733d-8ee3-2be6975c4cc2`, with item 2 as the
owner restated it ("a non blocking stop is only possible when the action
itself requires or allows user input"). §1, §2 and §9 to §11 are the
planner's mechanical text. §3 to §8 are the settled wording of the one
Fable 5.1 sitting the owner approved (design D1).

Conventions:

- **REPLACE** replaces the OLD string with the NEW string. **APPEND** adds
  the NEW text after the OLD anchor, separated by one space, in the same
  line. **INSERT** adds the NEW block as stated. Every OLD anchor occurs
  exactly once in its file at base `f5900359` unless a section says
  otherwise; an anchor that does not match once returns to the planner
  (design D5).
- Inside a single-backtick OLD or NEW string, `\`` stands for one literal
  backtick: write the backtick without the backslash. A fenced block or a
  double-backtick span is copied exactly as it stands. No target file
  gains a backslash before a backtick.
- Agent-read text (Purpose, steps, Asks, Definitions, Write rules,
  Statements, Summaries, schema sections other than §11 and dated
  paragraph labels) carries no new dates, attributions or decision ids.
  Provenance goes only in Notes, Kit source, mapping rows and the records
  in §11. The provenance tag is `A4a, 2026-11`, or, for an owner decision,
  the decision's own date and source.
- Sections apply in order: §1 and §2 and §3 to §8 edit the drafts and the
  schema before T runs (§9), so the adopted text is the corrected text.

## 1. Retired names in the distillations (audit-rerun PA35; A2 residue)

### 1.1 Planning Part A G17 (W/conversion/planning/distillation.md)

REPLACE `which review.sequence then reviews` with
`which the action's \`review-sequence\` step then reviews`.

### 1.2 Planning Part A G21 (W/conversion/planning/distillation.md)

REPLACE `goes to \`review.sequence\` automatically before the sequence is treated as stable`
with `is reviewed by the action's \`review-sequence\` step before the sequence is treated as stable`.

### 1.3 Frame G62 (W/conversion/frame/distillation.md)

The group's heading paragraph already names the six judgment steps; two
sentences in its last two bullets still name the retired steps.

- REPLACE `after \`review-chain\` and \`review-plan\` leave no open line`
  with `after the six judgment steps leave no open line`.
- REPLACE `the proposal's and design's share of that artifact check is \`review-chain\`'s`
  with `the proposal's and design's share of that artifact check is \`solution-follows\`'s`.

## 2. The `change › drafts` entry has no template (W/drafts/change.md)

The entry's Write rules already say each draft takes its target's form, and
no template file exists, so the framework server reports the Template value
as a missing template (design D4). In the `- **drafts**` entry, delete the
line

```
  - Template: `the target document's own form`
```

and nothing else. The entry keeps `  - Write: rewrite`.

## 3. Item 1: route `Command` invariant and `when:` on Records

All in `K/schema/action-schema.md`. Already written at base, and left as
they are: §6's `Command` field and its "Route commands" paragraph, §8's
Commands row ("named by a route of any kind"), §2's derived Commands row,
§4's execution approval and round-limit sentences, §6's route kinds without
`Context transition`, §6a's example naming `change-ledger › review.coverage`
and the rewritten §10 (audit PA10). Missing: the invariant and the `when:`
wording.

### 3.1 §5, the `when:` part

INSERT after the line `` `design` at `change.propose`. `` (the end of the
"Conditional records" paragraph), separated by one blank line:

```
**The `when:` part.** A conditional record carries its condition as a
`when:` part at the end of its Records line, after the producing steps:
``- `research` › report — `record-evidence` · when: evidence was supplied``.
The part holds the condition text itself, the sentence the line names for
the agent; the agent reads it as before, and the text is what the condition
means. The tool reads the part only to know that the record is conditional:
it shows the condition with the record, and it accepts a terminal route that
leaves before the producing step ran (invariant 4). The tool never evaluates
the condition; whether it held is the agent's reading at the step. A Records
line without the part names an unconditional record.
```

### 3.2 §9, invariants 4 and 17

- APPEND to the line beginning `4. Every terminal route`:
  `A record that a terminal route may leave unwritten carries a \`when:\` part (§5).`
- INSERT after the line beginning `` 15. A line may be marked `corrected` only if ``:

```
17. A route's `Command` names a catalogued command of kind `route`; a route carries no Effects of its own (§6, §8).
```

The §11 points on route commands and `when:` are rewritten in §6.4 below.

## 4. Item 2: a step stops only where its `Stop` permits

### 4.1 Schema §4 (`K/schema/action-schema.md`)

INSERT after the line `the open findings themselves (owner, 2026-10-27, remediation R1+R5).`
(the end of the "Approve, write, review" paragraph), separated by one blank
line:

```
**Where a step may stop.** An action stops for the owner only at a step
whose `Stop` permits it, and asks what its `Ask` states: an approval,
feedback, a clarification or any other reason the step names. The action
stops there, asks, and continues with the answer. At any other step the
action does not stop to ask. An owner decision, permission or direction
needed there is outside the action's current scope. The action records the
need as an `open` line in its review entry (§3a: what is needed, why, and
the surface it affects); the line opens the entry even on a path where no
review step has run. Like any open line, it stops the procedure at that
step, and the default `findings` route leaves there for `review.dispose`
(§3a, §6), which disposes of it and reroutes it, upstream when it bears on
protected meaning. A worker keeps no review entry: it returns the need with
its result, and its caller records the line in its own entry. A genuine
blocker, which no owner answer alone resolves, takes the `blocked` route
instead (§6).

`review.dispose` stops only at the round limit, so it never asks the owner
about one item itself. It routes the need, like any accepted line, to the
earliest action whose stop can ask it: the approval stop of the layer the
need bears on, for example `idea.intent` for the objective,
`idea.propose-sequence` for the sequence, `change.propose` for the meaning
and the effect envelope. That action runs from its first step with the line
as an open item (§6b), and its approval stop asks the owner even when what
was approved is otherwise unchanged: an owner question routed to the stop
is the one exception to the rule that an unchanged approval is not re-asked
(§6b). A
need that no stop can ask is a gap in the action set, corrected through the
governed path; it is not a stop in disposition.
```

### 4.2 Preamble topic `blocked-route` (`W/drafts/frame.md`)

- Statement: REPLACE
  `Return through it only when one concrete blocker remains; when one owner decision or permission is all that remains, the action stops at its step, asks the owner and continues with the answer. Otherwise finish the action.`
  with
  `Return through it only when one concrete blocker remains. An owner decision or permission that remains is not a blocker: the action stops for it only at a step whose \`Stop\` permits it; at any other step it records the need as an open line, and the findings route carries it to \`review.dispose\` (schema §4, where a step may stop). Otherwise finish the action.`
- Kit source: REPLACE
  `Which steps may stop for it, beyond those with a Stop field, is schema wording for A4a.`
  with
  `Which steps may stop for it: only a step whose \`Stop\` permits (schema §4, A4a, 2026-11; owner, 2026-11-02, STATUS decision log (2), restated 2026-11-03: "a non blocking stop is only possible when the action itself requires or allows user input").`

### 4.3 Preamble topic `findings-route` (`W/drafts/frame.md`)

- Statement: APPEND to the line ending
  `` `review.dispose` receives the whole review entry, so a batch's open lines are disposed together. ``:
  `An owner decision, permission or direction needed at a step whose \`Stop\` does not permit a stop is recorded as an open line too, and leaves by this route.`
- Kit source: APPEND to the line
  `Schema §3 (review: batches and interruption), §3a, §6 (the default `findings` route) and invariant 14.`:
  `Schema §4, where a step may stop (A4a, 2026-11).`

### 4.4 The exception in schema §6b and `open-items`

An approval stop is not re-asked when what was approved is unchanged (owner,
AU2). §4.1 relies on one exception, stated in both places the agent reads
the rule:

- `K/schema/action-schema.md` §6b: REPLACE
  `an approval stop is not re-asked when what was approved is unchanged.`
  with
  `an approval stop is not re-asked when what was approved is unchanged, unless an open item routed to it is an owner question for that stop (§4, where a step may stop).`
- `W/drafts/change.md`, preamble topic `open-items`:
  - Statement: REPLACE
    `An approval stop is not re-asked when what was approved is unchanged.`
    with
    `An approval stop is not re-asked when what was approved is unchanged, unless an open item routed to it is an owner question for that stop; then the stop asks it (schema §4).`
  - Kit source: REPLACE
    `the approval stop is not re-asked when unchanged (owner, AU2);`
    with
    `the approval stop is not re-asked when unchanged (owner, AU2), except for an owner question routed to it (schema §4; A4a, 2026-11);`

### 4.5 The rest of `blocked-route`, and `recovery.bounded`

- `W/drafts/frame.md`, `blocked-route`:
  - Statement: REPLACE
    `it is distinct from a stop, where one named owner permission or material decision is the remaining condition, and a blocker`
    with
    `it is distinct from an owner decision or permission that remains, which is not a blocker (below), and a blocker`
  - Kit source: REPLACE
    `a lone remaining owner decision is a stop in the action, not the blocked route.`
    with
    `a lone remaining owner decision is not the blocked route: it is asked at a step whose \`Stop\` permits it, or recorded as an open line (schema §4; A4a, 2026-11).`
- `W/drafts/rules.md`, `recovery.bounded`, "How to escalate.": REPLACE
  `` (`blocked` to `review.dispose`; an action without a route asks the owner) ``
  with
  `` (`blocked` to `review.dispose`; a worker returns the blocker to its caller with its result) ``

### 4.6 Not written here

`review.dispose`'s card (`K/framework.md`) is A1a's. Its steps treat every
line as a finding to accept, narrow or reject and route by reach; a routed
owner need fits that path without a card change. A1a may add one sentence
saying so (open point, in `wording-sitting.md`).

## 5. Item 3: Information for what the rules name but nothing declares (HANDOFF §c 14, shared-rule part)

Each is a Write rules paragraph on an existing item: the values are per
proof, per source or per observation, so none is an entry property. No new
item, no Properties change, no template edit (template lines are open points
in `wording-sitting.md`).

### 5.1 `change-ledger` › origin: the planning-only exception (`W/drafts/frame.md`)

INSERT, as its own line, before the line beginning
`` Review entry. One `review` entry per action run, `` in the item's Write
rules:

```
Origin entry. Written by change.propose's meaning written route, once per change. It records the idea and the commit of its records the change was created from; for a sequence item, the item at the sequence commit read, the decisions, the genuine constraints and dependencies and the predecessor evidence the change inherits, and the sequence's actual review state as recorded; and any planning-only exception: the owner's planning-only authority under which the change was planned ahead of an unmet prerequisite, naming the prerequisite, the reason, the planning-only effect and the later condition for going further, or none. The entry is attribution, never a second lifecycle cursor.
```

### 5.2 `change-ledger` › evidence: the result vocabulary (`W/drafts/frame.md`)

APPEND to the sentence ending
`per task proof: command or observation, result, path or commit, limitation.`
(in the "Evidence entries." paragraph; the paragraph's next sentence follows
after one space, unchanged):

`Each proof's result is one terminal result: passed; delegated, naming the accepted source and its result; not applicable, with why; or waived, recording the exact owner waiver and the known limitation, never passed. An applicable check whose evidence is missing or unusable is not verified, with the specific reason, and is kept apart from not applicable. A claim's evidence is reported as supported within tested conditions, contradicted, inconclusive or superseded, with its limitation, never as a score. A permitted correction during execution is recorded in the entry of the proof it affected, as the change and the reason, with the failed run preserved unchanged.`

### 5.3 `research` › plan: the experiment gate record (`W/drafts/planning.md`)

INSERT, as its own line, after the line ending
`idea.intent records it as a supplied report, which needs no approval.` in
the item's Write rules:

```
Plan entry. Each question carries the decision it serves, its course, its budget and stop condition, where it is conducted and, when delegated, its packet; a deferred question carries the condition that reopens it. When the plan admits an experiment, the entry carries the gate record as `evidence.experiments` lists it: the decision, action or risk the result can change; the likely and the consequential results and their value; the cheapest evidence that distinguishes the outcomes; the total effort; the next evidence stage and its signal; the stop point; and each measure's definition before selection. The readiness work stays in the change's design and tasks.
```

### 5.4 `research` › report: source date or version, and the label (`W/drafts/planning.md`)

- REPLACE `none for stable local evidence), what each source influenced`
  with `none for stable local evidence), each source's date or version, applicability and limitation, what each source influenced`.
- REPLACE
  `It distinguishes facts, assumptions, recommendations, decisions, rejected paths, sources, limits and revisit triggers.`
  with
  `It distinguishes facts, assumptions, recommendations, decisions, rejected paths, sources, limits and revisit triggers, and labels each observation exploratory or confirmatory: confirmatory only when its claim, conditions and criteria were frozen before the result was known.`

## 6. Item 4: the schema's draft wording adopted; §11 cleared

All in `K/schema/action-schema.md`.

### 6.1 Labels

The six labels keep the decision date and lose the draft mark. REPLACE each
OLD with its NEW:

| OLD | NEW |
| --- | --- |
| `### review (owner, 2026-10-26; a field on steps earlier that day, a step type since the evening; draft wording)` | `### review (owner, 2026-10-26; a field on steps earlier that day, a step type since the evening)` |
| `### 3a. Findings and the review entry (owner, 2026-10-26; draft wording)` | `### 3a. Findings and the review entry (owner, 2026-10-26)` |
| `**Route commands (owner, 2026-10-26; draft wording).**` | `**Route commands (owner, 2026-10-26).**` |
| `## 6b. Corrections re-enter as findings (owner, 2026-10-26; draft wording)` | `## 6b. Corrections re-enter as findings (owner, 2026-10-26)` |
| `**Intent (owner, 2026-10-26; draft wording).**` | `**Intent (owner, 2026-10-26).**` |
| `**Statement style (owner, 2026-10-26; draft wording).**` | `**Statement style (owner, 2026-10-26).**` |

After this, `grep -c "draft wording"` on the schema is 0.

### 6.2 §6a, the two-record contingency form (item 5, placed here because it is schema text)

INSERT after the line
`A contingent \`Profile:\` takes the same form; no action uses one yet.`,
separated by one blank line (the NEW block is fenced with four backticks
because it contains a fence):

````
When the entry a contingency reads can be in either of two records, the
contingency names both records, with the entry and property once:

```
Context: by `idea-ledger` or `change-ledger` › review.coverage → effectively new: fresh | new: same | bounded: same | unbounded: same
```

The command reads the entry whose open line is addressed to this action
(§6b), in whichever record holds it: the review entry `review.dispose`
routed from, in the idea ledger for a line raised against the idea or in the
change ledger for a line raised against the change. Both records declare the
same entry and property, and the mapping covers the property's values once.
`idea.intent` reads its coverage this way, because a correction routed to it
may have been raised at either layer.
````

(The inner fence is part of the NEW block, as §6a's existing example is
fenced.)

### 6.3 §9, invariant 12

APPEND to the line beginning `12. A contingent \`Context\` or \`Profile\``:
`A contingency that names two records names the same entry and property on each, and both declare it.`

### 6.4 §11 rewritten

REPLACE the whole section, from the line `## 11. Open points for the owner`
to the end of the file, with:

```
## 11. Open points for the owner

- Route commands on any route: decided 2026-10-26 (owner; STATUS decision log); written 2026-10-27 in §6 (the `Command` field and its paragraph) and §8 (the Commands row), remediation R1+R5; the invariant (§9, 17) written 2026-11 (A4a, change `adopt-planning-frame-change-drafts`). Parser and checker support, and the tool's view of each arrow's derived effects (commit, writes and sets, route command, target action command), are roadmap item C1's. First use: `execution-stop` on `review.dispose`'s routes that reach the plan or earlier (A1a).

- Review as a step type (first drafted as a step field the same day): settled 2026-10-26 (owner; `docs/review-design.md`): §3a, the review entry in §5, the default findings route and the blocked target in §6, re-entry in §6b, invariants 14 and 15. The eight review actions are retired; `review.worker` and `review.dispose` remain. The agent wording of 2026-10-26 (§3 review, §3a, §6 route commands, §6b, §8 Intent and Statement style) was adopted 2026-11 by change `adopt-planning-frame-change-drafts` (A4a), subject to the owner's Human Acceptance of that change; the labels keep the decision date. The review, execute and complete cards in `framework.md` keep their own draft marks until A1 and A4b.

- Conditional records: settled 2026-10-25 (owner, planning Q4): a terminal route commits the records whose producing step ran, and the Records line names the condition in text (§5). The `when:` part is the form since 2026-11 (A4a; §5, invariant 4). Until the parser reads it (C1), `framework.md`'s Records lines carry the condition in parentheses after the producing steps and are edited by hand only (STATUS decision C, 2026-10-27). `change › proposal` and `design` became conditional on 2026-10-25 (Q3: the change folder is created only on "start now").

- Where a step may stop: settled 2026-11-02 (owner, A3 acceptance; restated 2026-11-03: "a non blocking stop is only possible when the action itself requires or allows user input"); written 2026-11 in §4 (A4a), with the preamble topics `blocked-route` and `findings-route` pointing to it. `review.dispose`'s card is A1a's; whether it needs a sentence on a routed owner need is A1a's call.

- Two-record contingencies: the §6a form naming the routed entry in either ledger was written 2026-11 (A4a; A3 design D4, audit-rerun PA20). The parser reads one record (`parseContingent`), so `idea.intent`'s Context names `idea-ledger` until C1 reads the form; a missing entry reads `same` either way (owner, 2026-10-27).

- A conditional record's earlier version: removing it is the route's own write (§5, invariant 5a; A4a, 2026-11; A3 design D4). The checker's 5a test matches the entry name in the write's detail, so `idea.propose-sequence`'s single change route describes the rewrite of the artifact; refining the test is C1's.

- Settled 2026-10-24 (owner): step labels, not numbers; Facts a catalogue of what actions read, Information of what they write; entries are properties + body (§8a); several asks may share one stop when the later ask does not change what is presented for the earlier one (so `approve` asked approval and pursue/park together, to spare the owner a round trip, until the parked state went on 2026-10-27); delegation units are the presiding agent's call.
```

The file's opening paragraph ("Draft for the owner's review (agent,
2026-10-24 …)") is the document's own status, not a labelled passage, and
is left as it is (open point in `wording-sitting.md`).

## 7. Item 5: a Context contingency that names the routed entry in either ledger (A3 design D4, PA20)

The schema form is §6.2 above and invariant 12's clause §6.3. The parser
(`K/bin/lib/framework.mjs`, `parseContingent`) accepts one record only and
reports any other form as "not one of same, fresh, fork or contingent", so
`idea.intent`'s Context field keeps its form at base. Only its Notes
change (`W/drafts/planning.md`, `idea.intent`):

REPLACE
`The Context field names \`idea-ledger\` only because the schema's contingency form names one record; the form that names the routed entry in either ledger is schema wording for A4a; a first run has no such line, and a missing entry behind a Context contingency reads \`same\` (schema §6a, owner 2026-10-27).`
with
`The Context field names \`idea-ledger\` only because the parser reads one record in a contingency; the schema's form names the routed entry in either ledger, by \`idea-ledger\` or \`change-ledger\` › review.coverage (schema §6a; A4a, 2026-11), and the field takes that form once the parser reads it (roadmap item C1); a first run has no such line, and a missing entry behind a Context contingency reads \`same\` (schema §6a, owner 2026-10-27).`

## 8. Item 6: the single change route's writes for a replaced sequence entry (A3 design D4)

### 8.1 Schema §5 and invariant 5a (`K/schema/action-schema.md`)

- APPEND to the line ending `until 2026-10-27, when the owner removed the parked state).`
  (the end of the "Route writes" bullet):
  `So is the removal of an earlier version of a conditional record when the route leaves its condition unmet: \`idea.propose-sequence\`'s single change route, taken on a correction that left the sequence with one item, rewrites the idea artifact without its sequence entry; the record is absent on that run (invariant 4) and the removal is the route's own write (invariant 5a).`
- APPEND to the line beginning `5a. A route \`sets\` only properties`:
  `Removing an earlier version of a conditional record whose condition did not hold on this run is the route's own write, not the record (§5).`

### 8.2 The route (`W/drafts/planning.md`, `idea.propose-sequence`, route `single change`)

REPLACE the Information line
`    - writes \`idea-ledger\`: sequencing decision entry (single change, and why; no approval needed)`
with the two lines

```
    - writes `idea-ledger`: sequencing decision entry (single change, and why; on a correction that left the sequence with one item, which sequence it replaces and the commit that last carried it; no approval needed)
    - writes `idea`: on a correction that left the sequence with one item, the artifact rewritten without the sequence it carried (write: update); it carries none for a single change, and the commits keep the earlier one
```

The route's other lines (`passes \`idea\`: intent`, `passes \`research\`: report`)
stay. No `sets`: the sequence entry declares no property, and the
sequencing decision's `decision` property is set by the write itself.

### 8.3 The Notes (`W/drafts/planning.md`, `idea.propose-sequence`)

REPLACE
`A3 (owner, 2026-11-02): on a correction that leaves one item, the single change route also replaces the sequence entry (\`idea\` Write rules); that route's Mutates and Records for it are A4a's to state.`
with
`A3 (owner, 2026-11-02): on a correction that leaves one item, the single change route also replaces the sequence entry (\`idea\` Write rules). A4a (2026-11): the replacement is that route's own write on \`idea\`, stated in its Information beside the sequencing decision entry, which names the sequence it replaces (schema §5, route writes; invariant 5a: removing a conditional record's earlier version is the route's write, not the record). On that path the route commits the sequencing decision entry and the rewritten artifact and no sequence record, since \`what-sequence\` and \`write-sequence\` did not run (invariant 4); no step mutates the artifact, so no step carries a Mutates for it.`

## 9. Assembly

From the repository root, run `node openspec/changes/adopt-planning-frame-change-drafts/tools/assemble.mjs --check`,
then the same without `--check`. T exits 1, writing nothing, on any item it
cannot place. It:

- replaces each draft action (`idea.intent`, `idea.research`,
  `research.execute`, `idea.propose-sequence`, `change.propose`,
  `change.write`) in place;
- puts the `routing.*` rules first, unchanged, then the `drafts/rules.md`
  rules in their order, keeping `work.delegation` after
  `owner.clear-communication`;
- replaces Information, Facts and Profiles items of the same id in place and
  adds the rest after them in planning, frame, change order;
- fills the empty Commands section with every draft command, sorted by id;
- puts frame's six preamble topics, then change's `open-items`, before
  `# Actions`, after framework.md's opening text and this one sentence:
  `The preamble topics below are stated once for every action and never per action. Each carries Status, Summary, Statement and Kit source.`;
- copies every item verbatim (the text from its `##` line to the next), and
  never carries the drafts' section intros, which are drafting notes;
- rewrites each pointer `drafts/<planning|frame|change|rules>[.mapping].md`
  in the adopted text to `history/adopted-drafts/…` (8 at base).

## 10. Retiring the drafts

### 10.1 Mapping notes, before the move

The mapping files are not assembled; they move with the drafts and keep
tracing the adopted items by id. One A4a line each records what this change
edited, as A3's line does (A3 findings, mapping notes).

- `W/drafts/planning.mapping.md`: INSERT after the line beginning
  `A3 (answer-conversion-open-questions, owner 2026-11-02): owner answers, not new rows.`,
  separated by one blank line:

  ```
  A4a (adopt-planning-frame-change-drafts, 2026-11): settled wording, not new rows. `idea.intent` Notes (the two-record Context form, schema §6a); `idea.propose-sequence` route `single change` (writes `idea` on a correction that left one item) and Notes; `research` Write rules (plan entry with the experiment gate record; report source date or version and the exploratory or confirmatory label). Adopted into `framework.md` with the other items of `drafts/planning.md`.
  ```

- `W/drafts/frame.mapping.md`: INSERT after the line
  `# Mapping: frame drafts → groups → rows`, separated by one blank line
  (the existing blank line after the heading stays before the next
  paragraph):

  ```
  A4a (adopt-planning-frame-change-drafts, 2026-11): settled wording, not new rows. `blocked-route` Statement and Kit source (both paragraphs) and `findings-route` Statement and Kit source (a step stops only where its `Stop` permits, schema §4); `change-ledger` Write rules (origin entry with the planning-only exception; evidence result vocabulary). Adopted into `framework.md` with the other items of `drafts/frame.md`.
  ```

- `W/drafts/rules.mapping.md`: INSERT after the line
  `# Mapping: rules drafts → groups → rows`, separated by one blank line:

  ```
  A4a (adopt-planning-frame-change-drafts, 2026-11): settled wording, not new rows. `recovery.bounded` "How to escalate." (a worker returns the blocker to its caller; schema §4). Adopted into `framework.md` with the other items of `drafts/rules.md`.
  ```

- `W/drafts/change.mapping.md`: INSERT after the line
  `# Mapping: change drafts → groups → rows`, separated by one blank line:

  ```
  A4a (adopt-planning-frame-change-drafts, 2026-11): settled wording, not new rows. `open-items` Statement and Kit source (an owner question routed to an approval stop is asked, schema §4 and §6b); `change › drafts` without a Template. Adopted into `framework.md` with the other items of `drafts/change.md`.
  ```

### 10.2 Move

`git mv` the eight files `W/drafts/{planning,frame,change,rules}.md` and
`W/drafts/{planning,frame,change,rules}.mapping.md` to
`W/history/adopted-drafts/`, keeping their names. `W/drafts/` is then empty
and git drops it. `W/drafts.md` (the 2026-10-19 reference drafts) stays.

### 10.3 INSERT `W/history/adopted-drafts/README.md`

```
# Adopted drafts

The planning, frame, change and rules drafts and their mapping files, as
they stood when roadmap item A4a adopted them into
[`openspec-kit2/framework.md`](../../../../../openspec-kit2/framework.md)
(change `adopt-planning-frame-change-drafts`). `framework.md` is the design
text now; these files are history. Each mapping file traces its draft's
elements to the distillation groups and ledger rows, so it still traces the
adopted items of the same id.

The mapping checker (`bin/check-mapping.mjs`) reads `framework.md` when
`drafts/<workflow>.md` is absent. Its checks that need a draft (strict
resolution of steps and routes, step and route tracing to ledger rows, and
the cross-ledger citation warnings) then do not run. The last run with
these files in `drafts/` is the traceability proof of the adopted text; it
is in the change's evidence.
```

### 10.4 Pointers to the drafts folder

- `W/README.md`: REPLACE
  `| \`drafts/\`, \`drafts.md\` | The action and catalogue drafts and their mapping files. |`
  with
  `| \`drafts/\`, \`drafts.md\` | The drafts not yet adopted into \`framework.md\` and their mapping files (none since A4a), and the 2026-10-19 reference drafts. |`
  and INSERT after that row:
  `| \`history/adopted-drafts/\` | The planning, frame, change and rules drafts and their mapping files, as A4a adopted them into \`framework.md\`. |`
- `K/README.md`: REPLACE
  ```
  - `/drafts` shows the conversion drafts from
    `roadmaps/action-framework-conversion/workspace/drafts/` beside the framework
    items of the same id, plus the templates.
  ```
  with
  ```
  - `/drafts` shows any conversion drafts not yet adopted, from
    `roadmaps/action-framework-conversion/workspace/drafts/`, beside the
    framework items of the same id, plus the templates. While no draft is
    waiting it lists only the templates.
  ```

### 10.5 Live pointers in `K/docs/infrastructure-requirements.md`

Three requirement lines name the drafts as the home of a preamble topic.
REPLACE each OLD with its NEW (each OLD occurs once):

| OLD | NEW |
| --- | --- |
| ``preamble `open-items` in `drafts/change.md`)`` | ``preamble `open-items` in `framework.md`)`` |
| `` `drafts/frame.md`); planning writes`` | `` `framework.md`); planning writes`` |
| ``preamble `record-header` in `drafts/frame.md`)`` | ``preamble `record-header` in `framework.md`)`` |

## 11. Records

### 11.1 `W/HANDOFF.md` §a and §b

- REPLACE `Its rules, Facts, Commands and preamble keep their old format until the owner adopts the drafts (decision A, STATUS decision log 2026-10-27, R1+R5).`
  with `Since A4a (2026-11) it holds the adopted rules, Facts, Commands, profiles and preamble and the planning, frame and change actions; the review, execute and complete actions keep their earlier cards until A4b.`
- REPLACE `- **Rules:** \`drafts/rules.md\`, 31 whole rules with Intent and lead-phrase Statements; \`drafts/rules.mapping.md\`.`
  with `- **Rules:** \`framework.md\`'s Rules, adopted from \`drafts/rules.md\` (now \`history/adopted-drafts/\`) by A4a; mapping \`history/adopted-drafts/rules.mapping.md\`.`
- REPLACE `Drafted (all \`draft\`, each with a mapping file to its groups and rows):`
  with `Adopted into \`framework.md\` by A4a (2026-11). The files named below are now in \`history/adopted-drafts/\`, each with its mapping file:`

### 11.2 `W/HANDOFF.md` §c marks

APPEND to the end of the line that begins with the item number:

- `14. `: `*Shared-rule part done 2026-11 (A4a): see SR §5 of change \`adopt-planning-frame-change-drafts\`; the review and execute parts stay with A1.*`
- `23. `: `*Schema wording done 2026-11 (A4a); the parser stays with C1.*`
- `24. `: `*Schema wording and invariant done 2026-11 (A4a); parser and checker support stay with C1.*`
- `26. `: `*Done 2026-11 (A4a).*`
- `27. `: `*Done 2026-11 (A4a).*`
- `42. `: `*Done 2026-11 (A4a): schema §4, \`blocked-route\` and \`findings-route\`.*`

Also REPLACE `Numbered for reference; 40 items.` with
`Numbered for reference; 43 items.`

### 11.2a `W/HANDOFF.md` §c item 43

INSERT after the line that begins `42. `, as its own line:

```
43. **Left by A4a (2026-11).** Recorded: `wording-sitting.md`, "Open points", and `plan-review.md`, round 1, in change `adopt-planning-frame-change-drafts` (archived with it). (a) `review.dispose`'s card may say in one sentence that it routes an owner need to the earliest action whose stop can ask it (schema §4), and where the resolution of a line routed to `idea.propose-sequence`'s single change path is recorded, since no review step runs there. Takes it: A1a (A6 for the routing side). (b) Template lines for the declarations item 14's shared-rule part added: `change-ledger/evidence.md` (result vocabulary; A1b), `change-ledger/origin.md` (planning-only exception), `research/plan.md` (experiment gate record), `research/report.md` (source date or version, exploratory or confirmatory label). A tasks template with a Documentation section, which the documentation-family improvement named, does not exist either; the documentation duties are in `change.write`'s `plan-documentation` and `write-specs-and-tasks` steps. Takes it: A1b and C1's template work. (c) `change.propose`'s Context reads `change-ledger` only; the §6a two-record form could serve a solution-layer line raised before the change exists. Takes it: C1, with the parser. (d) Schema §5's list of conditional records ("The three today") misses `change › drafts` and the `idea-ledger` review conditions, and the schema's opening paragraph still calls it a draft for the owner's review. Takes it: A4b, with the last adoption. (e) With the drafts retired, `bin/check-mapping.mjs` reads `framework.md` and skips its drafts-only checks (strict step and route resolution, tracing to ledger rows, cross-ledger citation warnings), so later edits to adopted items are not traced by any tool. Takes it: C1, or whoever next owns the mapping tool.
```

### 11.3 `W/STATUS.md`

INSERT, after the section `## Owner's open questions (2026-11, roadmap item A3)`
and before `## Checkpoint move 791b4317 → fdc4dc43 (2026-10-25)`:

```
## Adoption into framework.md (2026-11, roadmap item A4a)

Change `adopt-planning-frame-change-drafts`. `framework.md` now holds the
planning, frame and change drafts: the rules, Facts, Commands, profiles,
preamble topics, the five planning actions and `change.write`. The drafts
and their mapping files moved to `history/adopted-drafts/`. The schema took
the route `Command` invariant (17), the `when:` part on Records, the rule
that a step stops only where its `Stop` permits (HANDOFF item 42: elsewhere
the need is an open line that `review.dispose` routes to the earliest
approval stop that can ask it, and that stop asks it even when the approval
is otherwise unchanged), the Context form that names the routed
entry in either ledger, and the single change route's write that removes a
replaced sequence entry; its draft wording is adopted and §11 rewritten.
The `change-ledger` and `research` Write rules now declare what the adopted
rules named and nothing declared (item 14's shared-rule part). The parser
follows `when:` and the two-record form in C1. The review, execute and
complete actions keep their earlier cards until A4b. The renderer proof is
C1's. Open points: HANDOFF item 43.
```

## 12. Corrections after adoption (Change Review round 1)

Change Review round 1 found three places where SR §4 and §5 left the adopted
text short of the decided meaning (`findings.md` CR1 to CR3; Plan Review
dispositions in `plan-review.md`). The drafts are retired by then, so these
edits apply to `K/framework.md` and `K/schema/action-schema.md` directly;
the frozen copies in `W/history/adopted-drafts/` keep the wording as adopted.
Each OLD anchor occurs exactly once at delivery checkpoint `eb8a50c9`.

### 12.1 `owner.continue-or-stop` (CR1)

In `K/framework.md`, rule `owner.continue-or-stop`:

- "Why control returns.": REPLACE

  ```
  Otherwise stop only when a required decision or permission is missing (a stop), when an unmet prerequisite
  ```

  with

  ```
  Otherwise stop for the owner only at a step whose `Stop` permits it, when a decision or permission is missing there (a stop); a need at any other step becomes an open line that the findings route carries (schema §4). Return control when an unmet prerequisite
  ```

- In the same paragraph: REPLACE

  ```
  approval required (one named owner permission or material decision is the remaining condition, or the owner stopped
  ```

  with

  ```
  approval required (at such a stop, one named owner permission or material decision is the remaining condition, or the owner stopped
  ```

- Kit source: APPEND after

  ```
  the kit's footer categories cut (M4). Merged 2026-10-26 (rules merge).
  ```

  the NEW text

  ```
  "Why control returns" reconciled with schema §4, where a step may stop (A4a, 2026-11).
  ```

### 12.2 Schema §4, "Where a step may stop" (CR2 and the line break)

In `K/schema/action-schema.md`, REPLACE the two paragraphs from
`**Where a step may stop.**` through
`governed path; it is not a stop in disposition.` with:

```
**Where a step may stop.** An action stops for the owner only at a step
whose `Stop` permits it, and asks what its `Ask` states: an approval,
feedback, a clarification or any other reason the step names. The action
stops there, asks, and continues with the answer. A step whose own
instruction develops content with the owner in conversation asks within
that work, and that is not a stop; the rest of this paragraph governs a
need outside that work. At any other step the action does not stop to ask.
An owner decision, permission or direction needed there is outside the
action's current scope. The action records the need as an `open` line in
its review entry (§3a: what is needed, why, and the surface it affects);
the line opens the entry even on a path where no review step has run. Like
any open line, it stops the procedure at that step, and the default
`findings` route leaves there for `review.dispose` (§3a, §6), which
disposes of it and reroutes it, upstream when it bears on protected
meaning. A worker keeps no review entry: it returns the need with its
result, and its caller records the line in its own entry. A genuine
blocker, which no owner answer alone resolves, takes the `blocked` route
instead (§6).

`review.dispose` stops only at the round limit, so it never asks the owner
about one item itself. It routes the need, like any accepted line, to the
earliest action whose stop can ask it: the approval stop of the layer the
need bears on, for example `idea.intent` for the objective,
`idea.propose-sequence` for the sequence, `change.propose` for the meaning
and the effect envelope. That action runs from its first step with the line
as an open item (§6b), and its approval stop asks the owner even when what
was approved is otherwise unchanged: an owner question routed to the stop
is the one exception to the rule that an unchanged approval is not re-asked
(§6b). A need that no stop can ask is a gap in the action set, corrected
through the governed path; it is not a stop in disposition.
```

Only the second sentence pair of the first paragraph is new; the rest is
the adopted text, reflowed.

### 12.3 `change.propose`, the origin entry (CR3)

In `K/framework.md`, `change.propose`'s `meaning written` route: REPLACE
the whole line

```
    - writes `change-ledger`: origin entry: the idea and, for a sequence item, the item at the sequence commit it was read at, with the decisions, the genuine constraints and dependencies and the predecessor evidence the change inherits, and the sequence's actual review state as recorded
```

with

```
    - writes `change-ledger`: origin entry: the idea and, for a sequence item, the item at the sequence commit it was read at, with the decisions, the genuine constraints and dependencies and the predecessor evidence the change inherits, and the sequence's actual review state as recorded; and any planning-only exception, or none
```

### 12.4 `W/history/adopted-drafts/README.md`

APPEND, after the last paragraph and separated by one blank line:

```
After adoption, the same change corrected three passages in the adopted
text (its Change Review round 1): the rule `owner.continue-or-stop`, the
origin-entry line of `change.propose`'s `meaning written` route, and the
schema's §4 paragraph on where a step may stop. These files keep the
wording as it was adopted.
```

## 13. An owner need at a step that cannot stop is a blocker (owner, after Change Review round 2)

The owner's direction ("Yes, to all three", `findings.md`, OF1): an owner
decision, permission or direction needed at a step whose `Stop` does not
permit a stop means the action cannot complete within its scope, so it is
a blocker on the `blocked` route, and the blocker entry names the owner
question as what would unblock it. It replaces the open-line realization of
§4.1 and §12.1. Edits apply to the delivered text at `1d51fbb3`; each OLD
anchor occurs exactly once there.

### 13.1 Schema §4, "Where a step may stop"

In `K/schema/action-schema.md`, REPLACE the two paragraphs from
`**Where a step may stop.**` through
`governed path; it is not a stop in disposition.` with:

```
**Where a step may stop.** An action stops for the owner only at a step
whose `Stop` permits it, and asks what its `Ask` states: an approval,
feedback, a clarification or any other reason the step names. The action
stops there, asks, and continues with the answer. A step whose own
instruction develops content with the owner in conversation asks within
that work, and that is not a stop; the rest of this paragraph governs a
need outside that work. At any other step the action does not stop to ask.
An owner decision, permission or direction needed there is outside the
action's current scope, so the action cannot complete within it: the need
is a blocker. The action takes the `blocked` route (§6), and its `blocker`
entry names the owner question as what would unblock it. A worker has only
its return route: it returns the need with its result, and its caller
handles it as its own.

`review.dispose` stops only at the round limit, so it never asks the owner
about one item itself. It routes the blocker, like any accepted item, to
the earliest action whose stop can ask it: the approval stop of the layer
the need bears on, for example `idea.intent` for the objective,
`idea.propose-sequence` for the sequence, `change.propose` for the meaning
and the effect envelope. That action runs from its first step with the
blocker as an open item (§6b), and its approval stop asks the owner even
when what was approved is otherwise unchanged: an owner question routed to
the stop is the one exception to the rule that an unchanged approval is not
re-asked (§6b). A need that no stop can ask is a gap in the action set,
corrected through the governed path; it is not a stop in disposition.
```

### 13.2 Schema §6, `Kind: blocked`

In `K/schema/action-schema.md`, REPLACE

```
  worker returned nothing usable, the owner withdrew. Writes a `blocker` entry
```

with

```
  worker returned nothing usable, the owner withdrew, an owner decision,
  permission or direction is needed at a step that cannot stop (§4). Writes a
  `blocker` entry
```

### 13.3 `blocked-route`

In `K/framework.md`, preamble topic `blocked-route`:

- Statement, first paragraph: REPLACE

  ```
  and no safe action within the action's current authority can resolve it; it is distinct from an owner decision or permission that remains, which is not a blocker (below), and a blocker is not made valid by calling it approved.
  ```

  with

  ```
  and no safe action within the action's current authority can resolve it, or that an owner decision, permission or direction is needed at a step whose `Stop` does not permit a stop (below); a blocker is not made valid by calling it approved.
  ```

- Statement, third paragraph: REPLACE

  ```
  An owner decision or permission that remains is not a blocker: the action stops for it only at a step whose `Stop` permits it; at any other step it records the need as an open line, and the findings route carries it to `review.dispose` (schema §4, where a step may stop).
  ```

  with

  ```
  An owner decision, permission or direction that remains is asked only at a step whose `Stop` permits it; at any other step it is a blocker, and the blocker entry names the owner question as what would unblock it (schema §4, where a step may stop).
  ```

- Kit source: REPLACE

  ```
  a lone remaining owner decision is not the blocked route: it is asked at a step whose `Stop` permits it, or recorded as an open line (schema §4; A4a, 2026-11).
  ```

  with

  ```
  a lone remaining owner decision is asked at a step whose `Stop` permits it, and elsewhere is a blocker on this route (schema §4; A4a, 2026-11; owner, 2026-11-03, at Change Review: a need the action cannot meet within its scope is a genuine blocker).
  ```

### 13.4 `findings-route`

In `K/framework.md`, preamble topic `findings-route`:

- Statement: REPLACE

  ```
   An owner decision, permission or direction needed at a step whose `Stop` does not permit a stop is recorded as an open line too, and leaves by this route.
  ```

  (note the leading space) with

  ```
   An owner decision, permission or direction needed at a step whose `Stop` does not permit a stop is not a finding: it is a blocker and takes the `blocked` route.
  ```

- Kit source: REPLACE

  ```
  Schema §4, where a step may stop (A4a, 2026-11).
  ```

  with

  ```
  Schema §4, where a step may stop (A4a, 2026-11; owner, 2026-11-03: an owner need at a step that cannot stop takes the blocked route).
  ```

### 13.5 `owner.continue-or-stop`

In `K/framework.md`, "Why control returns.": REPLACE

```
(a stop); a need at any other step becomes an open line that the findings route carries (schema §4).
```

with

```
(a stop); a need at any other step is a blocker, which the blocked route carries (schema §4).
```

### 13.6 Records

- `W/STATUS.md`, the A4a section: REPLACE
  `the need is an open line that \`review.dispose\` routes to the earliest`
  with
  `the need is a blocker that \`review.dispose\` routes to the earliest`.
- `W/HANDOFF.md`, item 42: REPLACE
  ``*Done 2026-11 (A4a): schema §4, `blocked-route` and `findings-route`.*``
  with
  ``*Done 2026-11 (A4a): schema §4 and §6, `blocked-route`, `findings-route` and `owner.continue-or-stop`; at any other step the need is a blocker (owner, 2026-11-03).*``
- `W/history/adopted-drafts/README.md`: APPEND, after the last paragraph
  and separated by one blank line:

  ```
  A second correction followed the owner's direction at the same review:
  an owner need at a step that cannot stop is a blocker on the `blocked`
  route. It changed the `blocked-route` and `findings-route` topics,
  `owner.continue-or-stop`, and the schema's §4 and §6.
  ```
