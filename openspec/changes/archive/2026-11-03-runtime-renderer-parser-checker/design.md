# Design: Renderer, parser and invariant checker

## Context

`openspec-kit2/framework.md` holds the adopted design: a preamble of seven
topics, 13 actions and five catalogues (Rules, Facts, Information, Commands,
Profiles). `openspec-kit2/bin/lib/framework.mjs` (318 lines) parses it,
serializes it and checks it. The read-only front end
(`bin/framework-server.mjs`) and `bin/check-server.mjs` use that library.

Measured at base `382ef2e1`:

- **Round trip.** `serialize(parse(framework.md))` keeps every word except
  the conditions in brackets on 9 Records lines in 6 actions: lines 203,
  269, 366, 367, 440, 441, 521, 873 and 874. Parts inside a step come back
  in the order `STEP_PARTS` lists. Reparsing the output gives the same
  parse.
- **Checker.** `check()` returns 0 problems. It covers invariants 1, 2, 3, 5,
  5a, 6, 7, 9 and 13, the fixed part of 14, and parts of 12 and 16. It
  leaves out invariant 4 (no `when:` part is parsed), 8, 10 and 17 (no route
  `Command` is parsed). For 12, it does not check that every value is mapped
  or the two-record form; for 16, it does not check the caller.
- **No renderer.** `renderAction` in the front end is HTML for editing, not a
  card.
- **Mapping checker.** It reads `framework.md` because `workspace/drafts/`
  is gone, so its draft checks are skipped. Its problem counts are planning
  0/0, frame 0/1 and change 0/23 (without/with `--strict`).

## Goals / Non-Goals

**Goals:**

- A parser that reads every decided form and writes the content back.
- A checker for every invariant that can be checked while editing.
- A card renderer that reproduces B1b's accepted `idea.intent` card from the
  adopted text.

**Non-goals:** see the proposal. In short:

- no action commands, ledger reader or writer, or header helper;
- no byte-exact write-back;
- no change to what `framework.md` means.

## Decisions

### D1. Parser forms

All in `framework.mjs`. Each form is parsed into a field and written back in
its decided place.

- **Records `when:` part** (schema §5):
  - **Form:** ``- `research` › report — `record-evidence` · when: evidence
    was supplied``.
  - **Parse:** `{id, entry, steps, when}`. The text after `· when: ` is kept
    as written, because the tool never evaluates it.
  - **Serialize:** ` · when: <text>` when `when` is set.
- **Route `Command`** (schema §6):
  - **Form:** ``- Command: `<name>` `` under a route.
  - **Parse:** `route.command`.
  - **Serialize:** after `Decided by` and before `Information`, the order §6
    gives. No route has one today; the checker and the failing examples
    exercise it.
- **Two-record contingency** (schema §6a):
  - **Form:** ``by `a` or `b` › entry.property → …``.
  - **Parse:** `parseContingent` returns `ids: [a, b]`, and `id` is the
    first, for the front end's existing reads.
  - **Serialize:** the `Context` and `Profile` text is kept as written.
- **Property values** (frame T10, planning T4):
  - **Form:** `Properties:` is split on commas outside brackets, so each
    item is `name`, or `name (v1 | v2 | …; note)`.
  - **Parse:** `{name, values, note}`. The entry keeps `properties` as the
    list of names, so present callers keep working, and gains `propValues`.
    The written text is kept for serialize, so the round trip needs nothing
    rebuilt.
- **Preamble topics:**
  - **Parse:** `doc.topics`, a list of `{id, title, fields: {Status, Summary,
    Statement, Kit source}}`, read from the `## <id> · <title>` sections
    before `# Actions`.
  - **Serialize:** `doc.preamble` stays the whole text and is written back
    as is. Topics are a read-only view. The front end does not edit them
    today.
- **Line endings** (packet `cross-platform-line-endings`, rule B): `parse`
  replaces CR LF with LF first. No other code reads `framework.md` text by
  lines.
- **`tick` comment** (HANDOFF item 22): the `WRITE_MODES` comment is
  corrected. Unticked tasks are the writer's; a tick marks a task or question
  complete.

**Rejected:** a new parser or a grammar library. The existing parser reads
everything except these forms, and the front end depends on its shape.

### D2. The round trip is content-only (owner choice A)

`serialize(parse(x))` must keep every word in every heading unit of `x`. The
order of parts inside a step and the spacing may differ. The check:

- splits both texts into units at `#` and `##` headings;
- compares the word multisets per unit;
- requires `parse(serialize(parse(x)))` to deep-equal `parse(x)`.

**Rejected:** a byte-exact round trip. It needs the parser to remember
source order and spacing, and it pays off only when the front end saves
edits, which is not in scope.

### D3. Format conformance in `framework.md`

Four edits. Each changes form only, keeping the words and the meaning.

1. **The 9 bracketed Records conditions become `· when: <condition>`.** The
   condition keeps its words. The label "a conditional record" and
   "conditional, as above" are dropped, because the `when:` part already
   says it. Line 269's second clause, "the no-research route leaves before
   it", stays as part of the condition text. Example: line 203 becomes
   ``- `research` › report — `record-evidence` · when: evidence was
   supplied``. Lines 873 and 874's "when the items belong to …" become
   `when: the items belong to a change` and `… to an idea`.
2. **`idea.intent`'s Context uses the two-record form**, ``by `idea-ledger` or
   `change-ledger` › review.coverage → …``, with the same mapping. Schema
   §6a already says `idea.intent` reads its coverage this way, and the
   action's Notes say so too. The current line names only `idea-ledger`, so
   the stored field disagrees with both.

3. **`change.complete`'s Records line** ``- `change-ledger` › completion —
   `record-completion` `` gains `· when: completion is approved` (owner
   decision 2). The `not accepted` route leaves at `owner-acceptance`,
   before `record-completion` runs, so the entry is already conditional; the
   line now says so.

4. **`idea.intent`'s Records line** ``- `idea` › intent —
   `develop-objective`, `write-intent` `` gains `· when: the intent is
   approved` (owner decision 5). On `route elsewhere` the owner routes the
   idea at `approve-and-pursue-now`, before `write-intent` runs, so the
   intent is not written. Schema §5 says so: "an owner escape at the
   approval stop … commits nothing for that record".

`change.propose`'s Context stays as it is (item 43 (c)). Giving it the
two-record form would change which entry it reads, and that is a design
decision for the conversion roadmap.

The evidence gives a before/after table of every changed line (Automated
Evidence 10).

### D4. Checker coverage

`check()` keeps its current checks and adds the following, in the existing
style of one message per problem:

| Invariant | New check |
|---|---|
| 4 | For each terminal route, a record with no writing step on that route carries `when:` (rule below). |
| 8 | A step with `Blocked if` is in an action with a `blocked` route, or the preamble's `blocked-route` topic exists. |
| 10 | Each `always` fact a step cites appears in the action command's Definition or Effects, either by its id or by its `Observed by` command. This applies to an action whose command is in the Commands catalogue. Only `change.write` has one today; C3 catalogues the rest. |
| 12 | A contingency over a property that declares values maps each value exactly once and no other. A two-record contingency names records that both declare the entry and the property. A property with no declared values is checked as today. |
| 16 | Already covered: `check()` reports an `Isolation` value outside the allowed set, and Isolation on an action with no review step (`framework.mjs:295–297`), and counts each such action as a caller of `review.worker` (`:292`). No new code; only its failing example is added. |
| 17 | A route's `Command` names a Commands entry of `Kind: route`. A route has no `Effects` field. |

**The invariant 4 rule.** It follows schema §5 (M1) and §6. For each
terminal route (`next`, `re-route`, `end`):

- **Where the route leaves.** If the last step the route's `Decided by`
  names carries an answer and is not a review step, the route leaves at
  that step. Otherwise it runs the procedure to the end ("a re-route may
  leave mid-procedure; its `Decided by` says from where").
- **Which producers write.** A producing step writes on the route when it
  comes no later than the point where the route leaves. A judge step counts
  as writing only when no act or other non-judge step later in the
  procedure produces the same record: content a judge step develops in
  conversation is written by the act step after the approval (M1).
- **The finding.** A record with no writing step on some terminal route
  must carry `when:`.

The check cannot tell whether an act step is skipped by its own sentence
("skip when nothing was supplied"). That condition stays the author's to
state, and the check enforces only the route-shaped part of invariant 4.

A simpler rule, "any producer up to the exit point", was tried and
rejected: it misses `change.propose`'s proposal and design, so it would
not catch the removal of their `when:`.

**Left to C2 and C3:**

- invariant 11, the commit trailer;
- invariant 15, the attempt count;
- the runtime part of 14, the open line stopping the procedure.

These need a commit or a run.

**Failing examples.** `check-framework.mjs` holds one mutation per covered
invariant: 1, 2, 3, 4, 5, 5a, 6, 7, 8, 9, 10, 12, 13, 14 (fixed part), 16
and 17. Each mutation is applied to a deep copy of the parsed document, so
no file is written. The script fails if `check()` does not report the
expected invariant. Examples for 4: delete the `when` of `idea.intent`'s
`research` › report record, and of `change.propose`'s `change` › proposal
record.

**Present finding.** The rule was prototyped on all 13 actions at base,
with today's bracketed conditions read as `when:`. It finds two records
that lack one:

- `change.complete`'s `completion` on `not accepted`, which leaves at
  `owner-acceptance` before `record-completion`. D3's third edit adds the
  condition (owner decision 2).
- `idea.intent`'s `idea` › intent on `route elsewhere`, which leaves at
  `approve-and-pursue-now` before `write-intent`. D3's fourth edit adds the
  condition (owner decision 5).

Every other record the rule flags already carries a condition today. After
the four edits, `framework.md` checks at 0 problems.

### D5. The card renderer

`bin/lib/render.mjs` exports `renderCard(doc, actionId, templatesDir)`,
which returns Markdown. `bin/render.mjs <action> [--json]
[--framework <path>]` prints the card, or the parsed action as JSON. The
library only reads; it has no state.

**Layout** (B1b's `h1.md` sections, with H5 and H6 applied):

| Section | Source |
|---|---|
| Run block | Slot `<!-- slot: run block -->`, for the action command (C3). It covers B1b's opening sentence and run block, which are per-run text. |
| `# Action: <id> · <title>`, `## Purpose` | The action's Purpose |
| `# How to work this action` | Preamble topic `how-to-work`, its Statement |
| *(no "How to read a step")* | Dropped by H5 |
| `# Always-on rules` | One line per preamble topic except `how-to-work` and `how-to-read-a-step`, and per rule with `Applies: always`. Each line is `**<id>** (<title>): <text>`: a topic's Summary, or a rule's Intent (rules carry no Summary), as B1b's card shows. |
| `# Procedure` | Each step: number, type, label, sentence, then its parts. `Ref` names, and the text is given later. |
| `# Records and templates` | The Records lines with `when:`, then each record's template, found through the entry's `Template` field. A `templates/…` file is shown without comment lines (H6), in a closed fence. An `openspec:` value is shown as its field text, with no fence. An entry with no Template shows nothing. |
| `# Routes` | The action's routes, plus the default `blocked` and `findings` routes from the preamble |
| *(no Notes)* | Never rendered (decision 3) |
| `# Facts` | Each cited fact: its Definition, its helper beside it (B1 requirement 7) and a value slot `<!-- slot: fact <id> -->` |
| `# Rules in full` | Each cited rule, each always-on topic or rule, and each rule a rendered template names (owner decision 6), once, with its Statement (requirements 6 and 10) |

**Every card text comes from a source** (owner decision 2). Text in B1b's
card with no source in `framework.md` or a template is left out, and the
comparison lists it. Known items:

- the three "schema text" rules (`batching rule`, `default findings route`,
  `batches and interruption`). The preamble's `findings-route` topic states
  the last two, and `owner.requests` states the batching rule for the agent.
  So no agent-facing rule is lost; only the duplicate schema wording goes;
- B1b's hand-written lines inside the run block and the "Read these before
  step 1" lead-in.

**Rules in full, and the schema's `linked`.** The card shows every cited
rule in full, including the 14 rules with `Applies: linked`, as `runtime.md`
says ("rules rendered in full (not links)") and B1b settled (requirement
12). Schema §2 and §8 still say a `linked` rule is "referenced by id and
location", and §2 says selective facts are "linked by the helper that
observes them", while the card gives every cited fact a value slot. The
schema is outside C1's scope, so the evidence routes this wording to the
conversion roadmap (A4b) with the HANDOFF results. Until then, `Applies:
linked` and `pasted` render the same on a card.

**What H1 and the row 3 rule need.** Both are already in the adopted text,
`idea.intent`'s `develop-objective` and `approve-and-pursue-now` steps and
the `project.spec-text` fact, so the renderer adds nothing for them. The
comparison confirms that each renders.

**B1 requirements covered:**

- 1, the row 15 fix: D8;
- 2, the two `kind` keys: routed to C3's header helper. The record header
  and the report's `kind` property are both decided names, so the card shows
  the template as written, as B1b's accepted card does;
- 3, through the row 3 rule;
- 4, the fidelity step: from the procedure;
- 5, act versus reference: Procedure, Records and Routes come before Facts
  and Rules in full;
- 6 and 10: Rules in full;
- 7: helpers are kept beside facts. Its "keep the step legend" part is
  superseded by H5;
- 8: closed fences, checked;
- 9: H1;
- 11: hidden fields;
- 12: settled by B1b as rules in full.

**H7: data for tools, Markdown for agents** (owner decision 1).
`--json` prints `{action, records, routes, facts, rules}` from `parse()`, and
nothing is added that `parse()` lacks. No agent-facing surface uses it.

**Rejected:**

- rendering through the front end's `renderAction`, which is HTML with edit
  controls;
- an `AGENTS.md` split (H3), which is C3's.

**A template's named rules** (owner decision 6). After the templates are
rendered without comments, each catalogue rule id that appears in their
text as a whole token, with or without "rule" before it and with or
without backticks, joins the card's rules. Comment text never counts. On
the `idea.intent` card this adds `review.isolation`, named by the
`idea-ledger` review template's `## Isolation` line, and
`evidence.exploratory-vs-confirmatory`, named by the research report
template's line from D8.

**Always-on list and open items** (owner decision 8, from the owner's
read of the card). The `# Always-on rules` section opens with one fixed
renderer line, "Each rule is given in full under Rules in full below.",
and each line reads `- **<title>** (\`<id>\`): <text>`. The id is shown
once, and the title no longer repeats it in parentheses. The `open-items`
topic is not in that list. Instead, `# How to work this action` ends with
`## Open items`, which holds the `<!-- slot: open items -->` slot for the
action command's pasted block, followed by the topic's Summary and a
reference to its full rule below. The full Statement stays under
`# Rules in full` (owner, second read). The fixed lead-in is
renderer layout, like a section heading.

**Default route lines.** The `See: \`blocked-route\`` and
`See: \`findings-route\`` lines are renderer layout: the renderer writes
them to name the preamble topic that states each default route.

### D6. One check script

`bin/check-framework.mjs` runs, in order:

1. round trip (D2);
2. CR LF (D1);
3. `check()` at 0 problems;
4. the failing examples (D4);
5. the render checks:
   - all 13 actions;
   - no `<!--` outside the marked slots;
   - fences balanced;
   - no `Profile:`, `Context:` or `Kit source` text, and no text from any
     action's Notes (decision 3);
   - each cited rule's heading exactly once;
6. `--json` parses.

It prints one line per check and exits 1 on any failure. It needs Node only.
**Rejected:** a test framework; the repository's v1 tests do not cover
`openspec-kit2/`.

### D7. The mapping checker traces the adopted text again (item 43 (e))

In `workspace/bin/check-mapping.mjs`, when `drafts/<workflow>.md` is absent:

- it reads `history/adopted-drafts/<workflow>.md` for the ids of the actions
  and catalogue entries that the workflow adopted;
- its `drafts` document is `framework.md` restricted to those ids.

So the strict step and route resolution, the tracing to ledger rows and the
cross-ledger citations run against the current adopted text. Restoring them
also brings back their warnings, such as "purpose has no row", "record has
no row" and the cross-ledger warnings. The warning counts are recorded at
base, after the tracing is restored and after the new warning is added,
with each rise explained. Later edits to the adopted actions' purpose,
steps, routes and records are traced again. Catalogue items and preamble
topics are resolved but not traced, and frame adopts no action, so its
tracing has nothing to check; the checker's output line and both READMEs
say so. This was prototyped at base and reverted: the
counts are unchanged at planning 0/0, frame 0/1 and change 0/23.

It also adds a warning for a `preamble:<topic>` destination that names no
preamble topic (frame T11). Today the 4 `preamble:batching` rows (planning
3, change 1) raise it. Measured from the count after the tracing is
restored, planning's and change's warning counts rise by exactly those rows,
and no problem count rises. Whether those rows should name
`rule:owner.requests` is a ledger decision for the strategy reconciliation;
C1 does not edit ledgers.

### D8. Template lines (item 43 (b), the parts given to C1)

Each added line is an instruction line in the template body, worded from the
write rule it serves. No comment or provenance is added: template bodies
are agent-read text, which carries no dates, attributions or history.

- **`change-ledger/origin.md`:** under `## Roadmap item`, add the
  planning-only exception: the owner's planning-only authority, naming the
  missing prerequisite, the reason, the planning-only effect and the later
  condition for going further; or none. Source: the origin entry's
  Definition (`framework.md` line 2214) and rule `roadmap.relationship`.
- **`research/plan.md`:** under `## Questions`, add the experiment gate
  record for a question that needs an experiment. Source: rule
  `evidence.experiments` and the research plan's write rules. The exact
  wording is taken from those during execution and cited in the evidence.
- **`research/report.md`:**
  - in `## Answers`, the source's date or version beside each external
    source, from rule `evidence.validate-relative-to-claim`, and the
    exploratory or confirmatory label for each observation, from rule
    `evidence.exploratory-vs-confirmatory`;
  - B1's row 15 fix on the `outcome` header line, as B1b's cards carry it.

`change-ledger/evidence.md` stays with A1b. The tasks template is decision 1.

### D9. Item 25 dispositions

| Note | Disposition |
|---|---|
| `information:<record>.<entry>` (planning T1, frame T2) | Already fixed: the mapping checker's destination pattern takes `information:<id>.<entry>`, and 2 frame ledger rows resolve through it. Closed in the evidence with the line. |
| Answer prefix matches two Options (planning T6) | No change: `idea.research`'s `no research` route takes both "none" answers on purpose. |
| Group rows read from distillations, not Kit source (planning T7) | Checked against `check-mapping.mjs` during execution: fixed if Kit source names the groups for every adopted item, otherwise closed with the reason. |
| Actions have no Status or Kit source field (frame T7) | Closed: schema §2 defines the action's fields. Adding them is a schema change for the conversion roadmap. |
| Round trip not byte-exact (frame T9) | Closed by owner choice A (D2). |
| `Properties:` split on commas, no value syntax (frame T10, planning T4) | Fixed (D1). |
| `preamble:` resolved only through group rows (frame T11) | Fixed (D7). |
| Purpose rows cited by number (change T2) | Checked against the restored cross-ledger citations (D7): fixed if a citation can name the row's destination, otherwise closed with the reason. |

The evidence records each result for the strategy reconciliation.

### D10. No spec delta

`openspec-kit2/` is non-normative and outside the release payload
(`distribution.txt`). No accepted spec owns it, and A4a and B1b set
`skip_specs: true` on the same ground. No accepted requirement changes.
`line-ending-tolerance` governs the kit's own readers, and this parser is not
one of them; it applies the same rule only by choice. The specification
result therefore leaves the accepted specs unchanged.

## Decisions taken at planning

Found while writing the plan and answered by the owner in this session.

1. **No tasks template** (item 43 (b)). `framework.md` line 2054 puts the
   tasks "in the OpenSpec artifacts the active schema defines" and says "the
   tasks carry each task's proof and its documentation work".
   `change.write`'s `plan-documentation` and `write-plan` steps carry the
   documentation duties. The evidence records this for A1b. Owner: "agree".
2. **`change.complete`'s `completion` record gains `· when: completion is
   approved`** (D4). It states what the routes already do, as D3 does for the
   other 9, so `framework.md` checks at 0 problems. Owner: "agree".
3. **Notes are never on a card.** Owner: "the agent should never have notes.
   notes should only be kept for internal reference as to the provenance and
   history of the action. if there are rules kept in notes they should be
   moved to the appropriate place (either shared rules, or steps, etc)."
   The renderer leaves Notes out, and the render checks fail on any Notes
   text. Today the Notes of all 11 actions that have them hold some
   behaviour stated nowhere else. Examples: `idea.intent`'s "no park and no
   resumption", `change.propose`'s two escapes, `review.dispose`'s round
   limit, and `change.write`'s route command `plan-readiness`. The card
   comparison lists the lines B1b's card had from Notes as left out.
4. **The rules in Notes move in a separate change, before C3.** Owner: "A".
   C1 changes no Notes. Its evidence carries the inventory
   (`evidence/notes-inventory.md`): every Notes sentence of every action that
   states behaviour, with its action, whether a step, route, rule or
   catalogue entry already states it (with the line), and a suggested
   destination. It also records that `idea.intent`'s Notes paragraph 2 ("the
   field takes that form once the parser reads it (roadmap item C1)") is out
   of date after D3. Adding the follow-up change to a roadmap belongs to
   roadmap development, outside this change.
5. **`idea.intent`'s intent record gains `· when: the intent is approved`**
   (D3 item 4), found by the invariant 4 rule at Plan Review round 1. Owner:
   "A". Like decision 2, it states what the routes already do.
6. **A rule named by a rendered template is on the card** (D5). Found at
   Change Review round 1. Owner: "question a - yes".
7. **No full-text guardrail on `project.spec-text`.** At Change Review
   round 1 the owner chose to add B1b's guardrail ("ok B2"). Round 2 found
   it contradicts `read-context`'s proportional rule, which A3 adopted to
   replace that sentence (B1b report §4 and §6: it held in 2 of 6 runs and
   raised reading cost about tenfold). Owner: "ok f1c": withdrawn. The
   proportional rule in step 1 is the only spec-reading instruction.

8. **The card's always-on list and its open items are laid out as the
   owner asked** (D5). Found at Human Acceptance 1. Owner: "make layout
   fixes". The owner's text problems with `framework.md` are recorded in
   `findings.md` for the change that moves the rules out of Notes. This
   change does not edit them.

## Effect envelope

Local delivery only. Every edit, build, check and record is on the Linux VPS
inside the paths the proposal's Impact lists. There are no Windows host
actions, paid model calls, live agent runs, publication or remote effects.

## Documentation Plan

- **`openspec-kit2/README.md`** (canonical orientation for the folder): add
  `bin/render.mjs` and `bin/check-framework.mjs` to "What is here", and one
  short "Render a card" section with the commands. Proof: the commands as
  written run.
- **`openspec-kit2/bin/lib/framework.mjs` header comment** (the format
  reference for maintainers):
  - document the `when:` part, the route `Command` field, the two-record
    Context and the property value syntax;
  - correct the `tick` comment (item 22).

  Proof: the header matches the parser, checked by review.
- **`roadmaps/action-framework-conversion/workspace/history/adopted-drafts/README.md`**
  and the workspace `README.md`'s `check-mapping` lines: state that the
  checker resolves the adopted actions' current text in `framework.md`, and
  that its strict and tracing checks run again. Proof: the sentence matches
  `check-mapping.mjs`'s behaviour.
- **No change:**
  - `docs/testing.md`: `openspec-kit2/` is outside v1's test suite, and its
    checks are listed in its own README;
  - the schema and `HANDOFF.md`: C1 does not edit them. The evidence lists
    each HANDOFF item's result for the strategy reconciliation.

## Risks / Trade-offs

- **No live agent uses the rendered card until C3.** *Mitigation:* the
  comparison with B1b's accepted card, and the owner's read.
- **D3 edits 12 agent-read lines** (11 Records lines and one Context line).
  *Mitigation:* the words are kept, the round trip proves no loss, and the
  per-line table shows each edit.
- **The front end reads `properties` and `parseContingent().id`.**
  *Mitigation:* both keep their shape. `check-server` must report 0 problems.
- **Cards lack the rules that live only in Notes** until the follow-up
  change moves them (decision 4). *Mitigation:* no agent runs a rendered
  card before C3, and the inventory lists every such sentence.
- **The mapping checker's warning counts rise** (D7). *Mitigation:* the
  rise is exactly the `preamble:batching` rows, listed in the evidence.
