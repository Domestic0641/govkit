# Renderer, parser and invariant checker (runtime item C1)

## Why

The adopted workflow design is in one file, `openspec-kit2/framework.md`, but
no tool turns it into the card an agent works from. B1's and B1b's cards were
written by hand. The current reader loses some decided forms: the conditions
on 9 Records lines disappear in a read-and-write-back. The checker covers only
part of the schema's invariants. C3's action commands need a reader, a checker
and a card maker before they can start.

## What Changes

- **Reader** (`openspec-kit2/bin/lib/framework.mjs`):
  - reads every decided form: the `when:` part on Records lines (HANDOFF
    item 23), the `Command` field on routes (item 24), the two-record
    Context form, and `Properties` with their values
    (`kind (answered | supplied)`);
  - reads the preamble topics as items while keeping the preamble text whole;
  - accepts Windows line endings;
  - writes `framework.md` back without losing content. Parts inside a step
    may come back in a different order, and spacing may differ. Byte-exact
    write-back waits until the front end saves edits (owner choice A).
- **Checker:** `check()` enforces schema invariants 1 to 10, 12, 13, the
  fixed part of 14, 16 and 17. Invariant 11 and the runtime parts of 14 and
  15 are checked when a commit is made, so they belong to C2 and C3.
  `framework.md` checks at 0 problems.
- **Card maker** (new `openspec-kit2/bin/render.mjs` and
  `openspec-kit2/bin/lib/render.mjs`):
  - renders one action's card in the layout B1b accepted. It applies H1's
    decision boundary, which the adopted text already carries, H6
    (templates without comments) and H5 (no step legend);
  - shows rules in full, each once, after a summary of the always-on rules;
  - hides Profile, Context, Notes and Kit source. Notes are provenance and
    history only, never agent text (owner decision 3);
  - leaves the run block and fact values as marked slots for C3's action
    commands;
  - takes every card text from `framework.md` and the templates. Card text
    from B1b with no source there is left out and listed;
  - `--json` gives the same parse as data, for tools only (the front end and
    C3). This is decision H7: agents get the Markdown card.
- **One check script** (new `openspec-kit2/bin/check-framework.mjs`):
  - the content round trip;
  - `check()` at 0 problems;
  - a failing example for each covered invariant;
  - the line-ending test;
  - the render checks.
- **Format conformance in `framework.md`**, with no change of meaning:
  - the 9 bracketed Records conditions move into the `when:` form, keeping
    their words;
  - `idea.intent`'s Context names both ledgers, as schema §6a already says;
  - `change.complete`'s completion record states its condition,
    `when: completion is approved`, which its routes already follow (owner
    decision 2);
  - `idea.intent`'s intent record states its condition,
    `when: the intent is approved`, which its `route elsewhere` route
    already follows (owner decision 5).
- **One wording addition to `framework.md`** (owner decision 7, design
  D11): the `project.spec-text` fact's Definition gains B1b's full-text
  guardrail, so the card renders it from its source.
- **A template's named rules reach the card** (owner decision 6, design
  D5): a rule that a rendered template names is rendered in full.
- **Leftover fixes handed to C1:**
  - the stale `tick` comment (HANDOFF item 22);
  - the remaining tooling notes, each checked against the code and fixed or
    closed with a reason (item 25);
  - the declaration lines in the `origin`, research `plan` and research
    `report` templates, with B1's row 15 fix on the report's `outcome` line
    (item 43 (b));
  - the two-record Context form in the reader (item 43 (c));
  - the mapping checker's restored tracing against `framework.md` (item
    43 (e)).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `openspec-kit2/` is non-normative design outside the release payload.
No accepted requirement governs it, so `.openspec.yaml` sets
`skip_specs: true`. The rationale is in design D10.

## Impact

- **Changed:**
  - `openspec-kit2/bin/lib/framework.mjs`;
  - `openspec-kit2/framework.md`: format conformance (design D3) and the one
    wording addition of design D11;
  - `openspec-kit2/templates/change-ledger/origin.md`,
    `templates/research/plan.md` and `templates/research/report.md`;
  - `openspec-kit2/README.md`;
  - the workspace's `bin/check-mapping.mjs`, `README.md` and
    `history/adopted-drafts/README.md`, all under
    `roadmaps/action-framework-conversion/workspace/`.
- **New:**
  - `openspec-kit2/bin/render.mjs`;
  - `openspec-kit2/bin/lib/render.mjs`;
  - `openspec-kit2/bin/check-framework.mjs`.
- **Must keep working:** `openspec-kit2/bin/framework-server.mjs`, the
  read-only front end. `check-server` must report `0 problems`.
- **Unchanged:**
  - `.openspec-kit/`, `.agents/`, the release payload and v1's tests;
  - `schema/action-schema.md` and `runtime.md`;
  - every roadmap file except the three workspace tooling files above;
  - what `framework.md` means, except D11's addition, and every action's
    Notes.

## Origin and roadmap trace

- **Roadmap:** `roadmaps/action-framework/roadmap.md`, item **C1. Renderer,
  parser and invariant checker**, status Proposed, read at `main`
  `382ef2e1`. Its dependencies are all done:
  - B1 (archived `2026-10-28-runtime-hand-rendered-card-run`);
  - B1b (archived `2026-10-29-runtime-card-efficiency`);
  - conversion A4a (archived `2026-11-03-adopt-planning-frame-change-drafts`).

  Only this roadmap applies. The conversion roadmap
  (`roadmaps/action-framework-conversion/`) hands C1 its open items 22, 23,
  24, 25 and 43 (b), (c) and (e) in `workspace/HANDOFF.md`.
- **Inputs:**
  - B1's `report.md` §2: renderer requirements 1 to 12;
  - B1b's `report.md` §1 and §6 and its cards
    `cards/baseline-v2.md`, `h1.md`, `h5.md` and `h6.md`;
  - schema §5, §6, §6a and §9;
  - the HANDOFF items named above.
- **Owner direction (Pi session `01a1a203`, 2026-11-03):**
  - "option 1": start C1 directly through Change Initiate in a new change
    worktree, carrying HANDOFF item 43 (b), (c) and (e), with no roadmap
    update first.
  - The protected meaning, explained in plain language: a reader, a checker
    and a card maker.
  - "1) ok": agents get a readable text card, and a data version serves only
    other programs (H7).
  - "2) yes": the card maker uses only wording already in the design file.
    It lists what it leaves out and invents nothing.
  - "3) ok": the leftover fixes come along.
  - "ok approve", after the read-back choice: option A, a content-only round
    trip. Exact spacing is left until the front end saves edits.
  - Approved: the workspace, and the planning session with Opus 5.5 at high
    thinking.
- **Owner decisions taken during planning (this session):** four questions
  found while writing the plan, answered in the design's "Decisions taken at
  planning": "1 and 2 - agree"; Notes are never agent text and their rules
  move to the right place; "A", in a separate change before C3.
- **Owner decision at Plan Review round 1:** "A", the `when:` condition on
  `idea.intent`'s intent record (design decision 5; `plan-review.md`).
- **Improvement scan:** five active packets were checked:
  - `cross-platform-line-endings`: its rule B, one tolerant reader that
    normalizes CR LF before parsing, is applied as a constraint, as the packet
    asks of C1. The packet is not used as planning substance and stays
    unchanged.
  - `add-bounded-cheap-classifier`, `domain-packs`,
    `optimize-harness-context-compaction` and `area-based-test-selection`:
    unrelated to C1's tooling. They stay unchanged.

  No packet covers H7. No packet is dispositioned.

## Smallest sufficient change

- **Outcome baseline:** a reader, checker and card maker that C3's action
  commands can call.
  - "Parser and checker only, renderer later" was rejected. It leaves C3
    blocked and misses the roadmap's proof.
  - Rewriting the front end on `render.mjs` was removed as unneeded; its
    `renderAction` stays.
  - Moving anything into v1's `.openspec-kit/` was removed as well.
- **Plan baseline:**
  - extend the existing `framework.mjs`, not a new parser;
  - one check script beside the existing `check-server.mjs`, not a test
    framework;
  - the restored mapping tracing reads the adopted-drafts history that
    already exists, with no new mapping table.
- **Complexity kept, and why:**
  - **Structured `when:` and `Command`.** Invariants 4 and 17 cannot be
    checked without them.
  - **Property values.** Invariant 12's "maps every value" needs them.
  - **Parsed preamble topics.** The card's always-on summary uses their
    `Summary` fields, so nothing has to be invented.
  - **The `--json` output.** H7's data path for tools costs one
    serialization of the existing parse.
- **Work routed elsewhere:**
  - change.complete's and idea.intent's record conditions, the tasks
    template and the card's Notes: owner decisions at planning (design,
    "Decisions taken at planning");
  - the schema's wording that `linked` rules and selective facts appear as
    references (schema §2 and §8), which the card does not follow because
    `runtime.md` renders rules in full: the conversion roadmap (A4b),
    recorded with the HANDOFF results;
  - moving the rules now kept in Notes to steps, rules or catalogues: a
    separate change before C3 (owner decision 4). C1 supplies the inventory;
  - the `change-ledger/evidence.md` template line (result vocabulary): A1b,
    as item 43 (b) assigns it;
  - `change.propose`'s two-record Context, which item 43 (c) only says
    "could" serve, and the Commands on routes such as `execution-stop`:
    design changes for the conversion roadmap's A items;
  - schema §5's list of conditional records and §11's open points: A4b;
  - closing the HANDOFF items: the strategy reconciliation after Change
    Complete. This change writes no roadmap file except the approved tooling
    files under `workspace/`.

## Non-goals

- Action commands, filling in facts, route commits and the header helper
  (C3).
- The ledger reader and writer (C2).
- A byte-exact round trip.
- Any edit that changes what `framework.md` means other than D11's, any
  edit to Notes, and
  any edit to `schema/action-schema.md` or `runtime.md`.
- Changing `.openspec-kit/`, `.agents/` or the release payload.
- Any Windows host action, paid model run or live agent run.

## Evidence and Acceptance Plan

Evidence goes in `evidence.md` in this change folder, and bulky output in
`evidence/`. Everything runs on Linux with Node only. The script is
`node openspec-kit2/bin/check-framework.mjs` (design D6).

- **Automated Evidence 1: The round trip keeps all content.** For each
  heading unit of `framework.md`, the word multiset of
  `serialize(parse(text))` equals the original's. At base, 6 units lose
  words; expected now: 0. `parse(serialize(parse(x)))` deep-equals
  `parse(x)`.
- **Automated Evidence 2: Line endings do not change the parse.** The CR LF
  copy of `framework.md` parses deep-equal to the LF copy.
- **Automated Evidence 3: `framework.md` checks clean.**
  `check(parse(framework.md))` returns 0 problems.
- **Automated Evidence 4: Each covered invariant is enforced.** One mutation
  of the parsed document per covered invariant (design D4) makes `check()`
  report it. The script fails if any mutation goes unreported.
- **Automated Evidence 5: Cards render in the accepted layout.** All 13
  actions render without error, and every card meets these checks:
  - no `<!--` outside the marked slots, and no unclosed code fence (B1
    requirement 8);
  - no Profile, Context, Notes or Kit source text (requirement 11 and owner
    decision 3);
  - every rule a step cites appears once in full (requirement 6);
  - the run block and each fact value are marked slots;
  - each record's template follows its `Template` field: a `templates/…`
    file in a closed fence, an `openspec:` value as its field text with no
    fence, and nothing for an entry with no Template, as `change.propose`'s
    and `change.write`'s cards show.
- **Automated Evidence 6: `--json` gives the parse as data.** The output
  parses as JSON and carries the same action as `parse()`.
- **Automated Evidence 7: The front end still works.**
  `node openspec-kit2/bin/check-server.mjs` reports `0 problems`.
- **Automated Evidence 8: The mapping checker traces the adopted text
  again.**
  - `node bin/check-mapping.mjs planning|frame|change`, with and without
    `--strict`, from the workspace root, keeps the base problem counts:
    planning 0/0, frame 0/1, change 0/23.
  - In a scratch copy of `framework.md`, an added unrecorded step is
    reported.
  - Warning counts are recorded at base, after the tracing is restored and
    after the new warning is added. Any rise from restoring the tracing is
    explained per check.
  - The `preamble:batching` rows raise the new warning. Measured from the
    count after the tracing is restored, the warning counts rise by exactly
    those rows.
- **Automated Evidence 9: The rendered `idea.intent` card matches B1b's
  accepted card.** `evidence/idea-intent-card.md` is the card.
  `evidence/card-comparison.md` compares it with `cards/baseline-v2.md`
  after H1's, H5's and H6's edits, as `cards/h1.md`, `h5.md` and `h6.md`
  show them. Each difference gets one class:
  - a slot;
  - an adopted wording change since B1b, with its line in `framework.md`;
  - card-only text with no source, left out (owner decision 2);
  - Notes text, left out (owner decision 3);
  - a layout difference.

  Any other difference is a defect, fixed before handoff.
- **Automated Evidence 10: The format edits change no meaning.** A
  before/after table for each edited line: the 9 Records conditions, the
  `change.complete` completion condition, `idea.intent`'s intent condition
  and `idea.intent`'s Context line.
  Each shows the same words, apart from the dropped "conditional record"
  labels.
- **Automated Evidence 11: Each template line traces to its source.** Each
  added line in `origin.md`, `plan.md` and `report.md` cites the write rule
  or rule it comes from (design D8).
- **Automated Evidence 12: Each handed-over item has a recorded result.**
  The evidence records the outcome of HANDOFF items 22, 23, 24, 25 (each
  note, design D9) and 43 (b), (c) and (e), for the strategy
  reconciliation.
- **Automated Evidence 13: The Notes inventory is complete.**
  `evidence/notes-inventory.md` lists every behaviour-stating sentence in the
  actions' Notes. Each has its action, any step, route, rule or catalogue
  line that already states it, and a suggested destination (owner
  decision 4). Every Notes paragraph of the 11 actions is accounted for, as
  behaviour or as provenance.
- **Automated Evidence 14: A template's named rules are on the card.** The
  render checks fail when a rule id that a rendered template's text names
  (outside comments) has no `# Rules in full` heading on that card. The
  `idea.intent` card shows `review.isolation` once.
- **Automated Evidence 15: The full-text guardrail renders from its
  source.** The `idea.intent` card's `project.spec-text` section shows the
  D11 sentence, and `framework.md` checks at 0 problems with the round trip
  passing.
- **Human Acceptance 1: The owner accepts the rendered card.** The owner
  reads `evidence/idea-intent-card.md` beside B1b's card and the comparison,
  and accepts it or names what to change.

**Agent-facing surfaces:**
- **The rendered card:** a change claim. No agent runs a card until C3,
  whose proof includes a live run. Here the proof is Automated Evidence 5
  and 9 and Human Acceptance 1.
- **The edited Records lines and `idea.intent`'s Context:** a form change.
  No behaviour change is expected; the proof is Automated Evidence 1 and 10.
- **The three template edits:** change claims, proved by Automated
  Evidence 11. No live check: no agent uses these templates before C3, and
  C3's live runs cover them.
