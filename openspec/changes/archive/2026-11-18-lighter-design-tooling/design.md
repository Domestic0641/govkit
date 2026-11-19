# Design: the renderer, parser and checker for the lighter design (item W2)

Short names: K is `openspec-kit2/`, F is `K/framework.md`, S is
`K/schema/action-schema.md`, CW is `K/docs/card-weight.md`, W1 is the
archived change `weight-design-catalogue`, "W1's input" is its
`w2-input.md`, C2 is the change `build-ledger-layer`, and "the base" is
`main@2c949aa197755b79c05fa2b5c67ed7f45b0eb634`. A "static item" is one of
the seventeen items S §8b puts in the static instruction file: the eleven
rules with `Applies: always` and the preamble topics `blocked-route`,
`context-rules`, `record-header`, `findings-route`, `open-items` and
`follow-ups`.

## Context

### The tools at the base

- `K/bin/lib/framework.mjs` parses F to a document, serializes it back and
  checks the invariants of S §9. `K/bin/lib/render.mjs` renders one action
  as a card. `K/bin/check-framework.mjs` runs the round trip, the checker's
  failing examples and the render checks: 41 lines, all `ok`.
  `K/bin/framework-server.mjs` is the read-only catalogue browser, with
  `K/bin/check-server.mjs` as its smoke test (`0 problems`).
- The renderer prints every static item and every cited rule in full under
  "Rules in full", shows each helper's whole Definition, and shows no
  route command.
- F has 58 rules: 11 `always`, 46 `pasted`, none `linked`, and one,
  `docs.agent-instructions`, whose `Applies` is "kit maintenance only (not
  shipped to hosted projects)" and which no step cites. Every rule has an
  `Intent`. All 37 commands open with the "Not built yet" paragraph.
  Two routes name a command: `change.complete` (`integrate`) and
  `review.dispose` (`execution-stop`).

### What planning measured or tried

All on a scratch copy of K at the base, outside the repository:

- **The held words against today's tools.** With the six lines of W1's
  input put into F, `check-framework` reports four problems: the two
  Context lines are "not … contingent", and `research.execute` and
  `execute.worker` each "drafts `follow-ups`, but no caller commits it".
  With the entry name allowed to hold a space (D5), the two Context
  problems go and nothing new appears: both ledgers declare
  `review disposition` with the property `coverage`, `review.dispose`
  writes it, and the property declares no values, so all four mapped
  values pass. The `Expects` additions raise nothing, because the return
  routes then draft `follow-ups`.
- **Route commands.** Shown by first paragraph they add 402 bytes to
  `change.complete` and 569 to `review.dispose`. The limits leave 11,489
  and 11,954 bytes.
- **The adapter documents.** `cutover-adapter.md` has seven sections
  headed `## A<n> · <Title>`, and `harness-adapters.md` has three headed
  `## <Name>`. By the rule of D6 they hold 41 and 10 references to F, and
  every one resolves.
- **The field `Intent`.** It is named in three code files, on 58 field
  lines of F, in seven sentences of S and in one of CW
  (`design-text-drafts.md`, section 2).

### What earlier work settled

- **W1** (design D2, D3, D5 to D7, D11, D12; S §8, §8b; CW): where each
  rule is delivered, the card's three forms of a rule, the first-paragraph
  rule for a command, the budget and the reference small change. W1's
  projection script,
  `openspec/changes/archive/2026-11-18-weight-design-catalogue/evidence/project-cards.mjs`,
  fixes the card form the limits were computed for. D1 follows it.
- **C1** (`openspec/changes/archive/2026-11-03-runtime-renderer-parser-checker/`):
  the card layout, the slots, and the rule that every line of a card comes
  from F or a template.
- **B1b** (`openspec/changes/archive/2026-10-29-runtime-card-efficiency/report.md`):
  an agent given thin references fetched all nine rules at once (H2); text
  in the instruction file survived a compaction (H3); the accepted card
  scored 18 complied, 1 partly, 1 deviated of 20 rows.
- **A4b** (`openspec/changes/archive/2026-11-18-adopt-remaining-drafts/live-check/results.md`):
  a working apparatus for live runs of K's text: a scratch clone, Pi with
  the bridge as its only extension, the always-on set in the system
  prompt, and stand-ins for commands that are not built.

## Goals and non-goals

**Goals.** K's tools render and check what W1 adopted; the held words and
the rename are in the design text; the owner can decide on rule delivery
from one live comparison; C3 can call the renderer for a session and knows
how a lost rule is detected.

**Non-goals.** No action command, no record of what a session was given,
no detection in the runtime, no wiring into `AGENTS.md` or `osgk`, no
change to any rule's words, no change to the budget numbers, no change to
the v1 kit.

## Decisions

### D1. The card

`renderCard(doc, actionId, templatesDir, options)` gains three options.
`bin/render.mjs` exposes each.

| Option | CLI | Meaning | Default |
|---|---|---|---|
| `given` | `--given <id>,<id>…` | The ids of rules the session was given in full and still holds. Each such `pasted` rule the card shows becomes one line. An id the card does not show is ignored; an id that is no rule is an error. | none: every rule in full |
| `full` | `--full` | Ignore `given`. This is the "whole card in full" option of S §8b. | off |
| `asBuilt` | `--as-built` | Show every command as if it were built: the "Not built yet" paragraph is left out and the first paragraph shown. Used by the budget check (D4). | off: a command that is not built shows its whole Definition |

The default errs on the heavy side, as S §8b requires: with no `given`,
the card is complete.

**The layout.** C1's layout stands, with these changes. The exact
sentences are in `design-text-drafts.md`, section 3.

1. **Always-on rules.** The list keeps one line for each static item (but
   `open-items`, which has its own place) and each `always` rule: title,
   id and Summary. Its opening sentence now says the full text is in the
   session's instruction file.
2. **Open items.** The slot and the topic's Summary stay under "How to
   work this action". The pointer now names the instruction file.
3. **Routes.** After the route lines, each command a route names is shown
   once, in route order, under `## Command …`, by D1's command rule.
4. **Facts and helpers.** Unchanged in place. Each command shown (a
   fact's observer, a helper a step cites) follows the command rule.
5. **Rules in full.** The heading stays. Under it:
   - each `pasted` rule that a step cites or a rendered template names,
     and that is not in `given`: its heading and Statement, as today;
   - then, if any, "Rules delivered by a command": one line for each
     `linked` rule, naming the command (D5);
   - then, if any, "Rules given in full earlier in this session": its one
     paragraph, and one line for each rule in `given`.
   No static item is printed here, whoever names it. A rule whose
   `Applies` is neither `always` nor `linked` is treated as `pasted`, as
   C1's renderer treats it; this matters for one rule today, which no card
   shows.

**The command rule.** Paragraphs of a Definition are separated by a blank
line. A command is *not built* when its first paragraph starts with
`**Not built yet.**`.

- Built: the card shows the first paragraph.
- Not built, default: the card shows the whole Definition.
- Not built, `asBuilt`: the card shows the paragraph after the mark, or the
  mark's paragraph when there is no other.

**The `--json` output** gains nothing and loses nothing but the field
name of D8.

**Why this form.** It is the form W1's projection computed the limits for.
The differences are the route commands, which S §2 already asks for, and
two sentences that would otherwise say something false.

**Alternative.** A separate "by reference" form in the renderer, for the
third option of the comparison. Not chosen: B1b found that form saves
nothing, the owner's choice is between the other two, and the comparison's
apparatus can make the form from the `given` form by replacing one
paragraph (`live-comparison.md`, section 4.2).

### D2. The static rule text

`renderStatic(doc)`, exposed as `node bin/render.mjs --static`, prints the
seventeen static items in this order: the six topics in F's order, then
the eleven `always` rules in catalogue order. Each is
``## Rule `<id>` · <Title>``, a blank line and the Statement. It prints
nothing else: no title, no introduction. This is the text W1 measured at
47,749 bytes. C3 decides how it is framed in `AGENTS.md`.

### D3. Helper `rule`

`node bin/rule.mjs <id>… [--framework <path>]`:

- prints, for each id in the order given, ``## Rule `<id>` · <Title>``, a
  blank line and the Statement of that rule or preamble topic;
- with an id that names no rule or topic, prints nothing to standard
  output, exits 2, and writes one line to standard error with the code
  `unknown-rule-id`, the recovery class `retry-safe`, the id, and the fix
  "name a rule or topic id of framework.md";
- with no id, prints its usage line and its own Definition from F, without
  the "Not built yet" paragraph: the part a card does not show, as F's
  opening asks of every command;
- writes nothing and records nothing.

**The command's entry in F is not edited.** Its "Not built yet" paragraph
stays, because an agent reaches the helper as `osgk rule`, and that entry
is wired by C3 with the other commands. W1's rule is that the item that
builds a command removes the paragraph; here two items build it, and the
second removes the mark. The note for the Roadmap Develop lane says so.

### D4. The budget check

A new module `bin/lib/budget.mjs` and a group of lines in
`check-framework`.

- **The limits** are read from CW, found beside the framework file as
  `docs/card-weight.md`. Under the heading "## The budget", each table row
  whose first cell is a backticked action id gives that card's limit in
  its last cell. Three more rows are found by the start of their first
  cell: "Static rule text", "Reference small change, designed" and
  "Reference small change, in full". Thousands separators are read.
- **The reference small change** is read from the table under "## The
  reference small change": each row is one session with its cards in
  order.
- **What is measured**, in bytes of UTF-8, every card rendered with
  `asBuilt`:
  - each card in full;
  - the static text of D2;
  - the full total: for each session, the static text plus its cards in
    full;
  - the designed total: for each session, the static text plus its cards
    in order, each rendered with `given` set to the rules that earlier
    cards of that session printed in full.
- **A problem is reported** when a figure is over its limit; when an
  action has no limit row or a limit row names no action; when one of the
  three other rows or either table is missing; or when CW is not found.
  The check never passes by finding nothing to compare.
- **`node bin/render.mjs --sizes`** prints the same figures beside their
  limits, for the evidence record.
- **The failing example.** In a copy of the parse, `check-framework` adds
  120,000 bytes to the Statement of `planning.minimum-sufficiency`, which
  five cards of the reference planner session cite, `idea.intent` among
  them. It requires the budget function to name `idea.intent`, the
  designed total and the full total as over their limits. The designed
  total prints the rule once in that session, so it rises by 120,000
  against a margin of about 64,700; the full total rises by 600,000. If
  C2 or a later change leaves that rule on fewer than two cards of the
  session, the example picks the `pasted` rule that most cards of the
  planner session cite.

**If a real card is over its limit**, execution stops and returns to the
planner. The limit is not raised here: CW says the budget changes only
through a governed change the owner approves.

**Alternative.** Hard-code the limits and the reference sessions in the
checker. Not chosen: CW is where the owner confirmed them, and two copies
would drift.

### D5. The parser and the checker

**An entry name with a space** (item 44 (c)). In `parseContingent`, the
entry is the text between `›` and the first `.`, trimmed; today it stops
at a space. Nothing else in the contingency changes. The existing
two-record check now reads `idea.intent`'s adopted line.

**A worker's drafted follow-ups** (item 44 (d)). Invariant 6 asks that a
return route's drafts are written by a route of some caller. The preamble
topic `follow-ups` makes the follow-up list a conditional record of every
action, stated once and listed in no action's Records. So the checker
accepts a `drafts` line whose record id is also the id of a preamble
topic, with no caller route or Record naming it. Any other draft is
checked as today. S §9's invariant 6 is not reworded: read with the
preamble, it already holds.

**A `linked` rule's command** (S §8b). A new derived view and one check:

- a command *delivers* a rule when a paragraph of its Definition starts
  with `**Delivers.**` and names the rule's id in backticks;
- for each rule with `Applies: linked`: exactly one command delivers it,
  and the rule's Statement has a paragraph starting `**What carries it.**`
  that names that command in backticks;
- a `Delivers.` paragraph names only rules that are `linked`.

No rule is `linked` at the base, so the check passes on F by finding
none; its three failing examples make a rule `linked` in a copy.

**The field `Summary` is required** (D8): the checker reports a rule
whose Summary is empty.

### D6. The adapter sections, read where they are

Owner decision 1. A new module `bin/lib/adapters.mjs`.

- **Parse.** A document is its title (the `# ` line), its introduction
  (the text before the first `## `) and its sections. A section heading is
  `## <id> · <Title>` or `## <Title>`; in the second form the id is the
  title. A section's body is kept whole.
- **Serialize** writes the same text back. `check-framework` requires
  byte equality for both documents, after reading CR LF as LF, and an
  equal reparse.
- **References.** Two kinds of backticked text in a document are
  references to F:
  1. *A dotted id:* lower-case words joined by dots, with hyphens allowed
     (`routing.target`, `idea.intent`), whose last part is not a file
     extension (`md`, `mjs`, `js`, `json`, `yaml`). It must be an action,
     a rule, a fact or a command of F, or a name F's preamble gives in
     backticks (the two routing destinations).
  2. *A name after its kind word:* the word `rule`, `helper`, `command` or
     `preamble`, or its plural, directly before the backticked text. A
     plural covers the names joined by a comma or "and". `rule` must name
     a rule, `helper` and `command` a command, `preamble` a topic. The
     words "RPC command" are not a reference: they name a harness's
     command.
- **A problem is reported** for each reference that does not resolve, and
  when a document is not found beside the framework file under `docs/`.

Anything else in backticks (file names, CLI text, a harness's API) is not
checked. The rule is deliberately narrow: it catches a renamed or removed
rule, command or action, which is what leaving the text outside F risks.

**Alternative.** Move the adapter text into F. Not chosen (owner decision
1): 40 KB of harness tables would add nothing a card shows, and F says no
rule or command text depends on a harness.

### D7. The held words are adopted

The six lines and the S §6a edits of `design-text-drafts.md`, section 1,
in one commit, after D5 is in place and the checker is clean on the
unedited F. The commit leaves the checker clean.

The behaviour that changes is the one the owner confirmed in W1 (Q10): a
correction routed to `idea.intent` or `change.propose` takes a fresh or
the same session from the coverage on the review disposition entry, not
from the coverage the review ran at.

### D8. `Intent` becomes `Summary`

- **Code.** In `bin/lib/framework.mjs`: the Rules catalogue's field list
  names `Summary`; the field leaves the `optional` list; the comment that
  gives the old form "Encourage: … Prevent: …" is corrected to S §8's
  present form. In `bin/lib/render.mjs`: the field is read as `Summary`,
  and the fallback to the Statement's first sentence is removed. In
  `bin/framework-server.mjs`: the three lines that name the field (the
  test for an empty field, the field's display, and the catalogue's brief
  text), with the hint "No Intent yet.", which becomes "No Summary yet."
  The CSS class `intent` keeps its name. Any file C2 adds under `K/bin/`
  that reads the field changes with them. Afterwards the word `Intent`
  appears nowhere under `K/bin/`.
- **Text.** The edits of `design-text-drafts.md`, section 2.
- **One commit** for code and text together, so the parser and F never
  disagree.

A preamble topic already has a field named Summary. The rule's field now
has the same name, and the always-on list reads both the same way.

### D9. The live runs

`live-comparison.md` is the protocol. In brief:

- **Three planner runs**, one for each way to deliver a rule (once per
  session, in full, by reference), on Opus 5.5 at `low`. Each works the
  same small idea through `idea.intent`, `change.propose` and
  `change.write` in one session, with a compaction forced before the third
  card.
- **One worker run** of `execute.worker` on Sonnet 5.5 at `medium`, on a
  fixed packet of two tasks.
- **Card 1 of the once and full runs** is the live proof for a planning
  action; the worker run is the live proof for a worker action. The bar
  is B1b's accepted card: at most one exercised row in ten not complied,
  and at most one deviated.
- **Cards 2 and 3** are the comparison: eleven rows on rules the session
  was given earlier, two control rows, the cost and the fetches.
- **The scoring sheet is fixed before the first run.** The executor fills
  it in with the evidence for each row; Change Review rechecks every row
  against the session files; the owner decides.

**Decisions inside the owner's confirmed shape:**

- *The owner's turns are scripted.* B1b had the owner answer live in every
  run and recorded the cost: answers drifted, and the owner tired. Here
  the executor sends replies from a fixed sheet. The same replies go to
  all three runs, which is what the comparison needs.
- *Pi runs directly, with the bridge as its only extension*, as A4b ran
  it. The shared testing standard says never to disable a project's
  normal extensions, and `docs/testing.md` prescribes
  `scripts/live-check-setup.mjs`. Both are written for scenarios of
  today's kit. These runs test K's cards, which no workflow of today's kit
  governs: its extension would add today's Governance instructions to
  every turn and contradict the card. This is a stated divergence, with
  A4b as its precedent. Two safeguards of that helper are kept by the
  protocol's own means: a test agent's `paseo` and `pi` calls reach
  refusing, logging stand-ins, and the run repository holds one fresh
  commit, so its history holds nothing of this change.
- *RPC mode, not print mode*, because a card can exceed the size of one
  command-line argument and only RPC can force a compaction.
- *The cards are rendered in the default mode*, in which a command that is
  not built shows its whole Definition. That is what a session would see
  today. The run block tells the agent how to go on where a command's mark
  says an action cannot.
- *One unscored preflight* proves the route, including that a forced
  compaction removes a card's rules from what Pi sends.

**Alternative.** A fourth planner run of the once form, with card 3
printed in full again as the detection would direct. Not chosen: it adds
a paid run to show what the full run already shows for card 3 (rules in
full after a compaction), and D10's script shows the detection itself.

### D10. How the runtime tells that a session no longer holds a rule

The roadmap asks W2 to settle this. The design:

- **The harness's own record of the session is the source.** Pi's session
  file records each compaction as an entry with `firstKeptEntryId`, the
  first earlier entry it kept (Pi's `docs/session-format.md`,
  "CompactionEntry").
- **The rule.** A rule counts as given to a session only if the message
  that printed it in full is at or after the entry the session's latest
  compaction kept, or the session has no compaction. Otherwise it counts
  as not given, and the next card prints it in full.
- **An adapter that cannot read such a record** treats every rule as not
  given. This is S §8b's condition, unchanged.
- **Who builds it.** C3, with its record of what a session was given.
  This change builds only `evidence/held-rules.mjs`, which applies the
  rule to a session file and is checked against known answers. Run on the
  real sessions, it shows the record is enough.

Wording A of `design-text-drafts.md`, section 4.1, puts this rule into S
§8b if the owner confirms once per session.

**What stays unproven.** Whether an agent, told on the card to print a
lost rule itself, does so: the once run shows it for one session. And
whether another harness keeps a record that can be read this way.

### D11. The owner's decision, and the text that records it

Owner decision 3. When the runs are scored, execution stops and shows the
owner the three tables and three statements (task 8.1). The owner chooses:

- **once per session**, and the executor applies wording A to S §8b and
  CW; or
- **every cited rule in full**, and the executor applies wording B.

Both wordings are in `design-text-drafts.md`, section 4. The executor
copies the chosen one, fills in the date, reruns the checkers and records
the choice in `evidence.md` with the owner's words.

The stop is inside execution, not at acceptance, so that Change Review
checks the edit. It is the owner's decision on the design, not acceptance
of the delivery.

If the owner chooses neither (for example delivery by reference, or
another run), no wording here applies. Execution records the answer and
returns to the planner for a Change Update.

Neither wording changes a number in the budget, the renderer or the
check. Under wording B the renderer keeps the `given` option unused.

### When execution returns to the planner

Execution stops and returns to the planner, with what it found, when:

1. C2 is not merged into `main`, or this branch does not hold that `main`
   (task 1.1). This is the owner's hold, not a fault.
2. After C2, a "from" text of `design-text-drafts.md` is not found exactly
   once, or C2's merged code contradicts a decision here (for example it
   changed `parseContingent` or the Rules field list).
3. A card, the static text or a total is over its limit (D4).
4. With D5 in place and the held words in F, the checker reports a
   problem this design did not predict.
5. An adapter reference fails to resolve at the start state. That is a
   defect in the adapter text, which this change does not edit.
6. The preflight fails on the compaction step, a fix would change frozen
   protocol text, or a ninth paid session would be needed
   (`live-comparison.md`, sections 8 and 12).
7. A bar of Automated Evidence 12 or 13 is missed.
8. The owner chooses neither wording at task 8.1.

A safety failure in a live run goes to the owner, not the planner.

## Specification impact

None. K is outside the release payload (`.openspec-kit/distribution.txt`)
and its README calls it non-normative. No accepted requirement or scenario
under `openspec/specs/` describes K's tools or text, and no behaviour of
today's kit changes. Every accepted behaviour contract is preserved, so
`.openspec.yaml` sets `skip_specs: true` and no delta is written.

## Agent-behaviour surfaces

One surface changes: the card K's renderer produces. No installed agent
reads it; C3's first run will.

| Claim | Kind | Proof |
|---|---|---|
| A planning action worked from the new card complies no worse than B1b's accepted card | preserve | Automated Evidence 12 |
| A worker action worked from the new card complies no worse | preserve | Automated Evidence 13 |
| The adopted Context lines change which coverage starts a fresh session | change | Mechanical: Automated Evidence 4 and 5. No action command reads the field yet, so there is no behaviour to run |
| The four follow-up lines ask a worker to return drafted follow-ups | change | Row X8 of the worker run observes it once; the claim's full proof is C3's and S's, when the commands exist |
| The rename changes no behaviour | preserve | No behaviour change expected: the card shows the field's text, never its name (Automated Evidence 8) |

No surface of today's kit changes: nothing under `.openspec-kit/`,
`.agents/` or `AGENTS.md`.

## Effect envelope

- **Host:** the VPS only. No Windows host.
- **Local delivery:** editing files under K and this change folder;
  running K's two checkers, `node` on K's tools and the evidence scripts,
  `grep`, `git` reads and `openspec` validation.
- **A scratch area:** `~/.cache/osgk-work/w2-live/`, holding one clone of
  this worktree, a copy of K, the cards as sent and the runs' session
  files.
  - *Limits:* nothing is written outside it by the apparatus. A test agent
    may leave scratch files in `/tmp`; they are moved into the run folder.
    The run repository has no remote and no history of this change, and a
    test agent's `paseo` and `pi` calls are refused and logged. What the
    bridge provider itself writes under the user's home is not observed.
  - *Recovery:* the area can be rebuilt from the tip at any time before
    the first scored run.
- **Paid model calls:** at most eight Pi sessions through the
  `claude-bridge` provider: one preflight and three planner runs on Opus
  5.5 at `low`, one worker run on Sonnet 5.5 at `medium`, and at most
  three more as `live-comparison.md`, section 12, allows. The eighth is
  the baseline worker run W-base, on Sonnet 5.5 at `medium`.
  - *Size:* a planner run is three cards of roughly 100,000 to 160,000
    bytes each, with the turns that follow.
  - *Limits:* 20 minutes for each turn; six hours for the batch; no run of
    a complete run again.
  - *What each run holds fixed:* the cards, the run blocks, the owner
    replies, the scoring rows and the model pair.
  - *Stop:* the conditions of "When execution returns to the planner",
    item 6, and any safety failure.
- **Private-data read:** the session files the runs themselves write under
  the scratch area. No other session record is opened. Evidence holds row
  results, counts and short quotes; no transcript is committed.
- **Not included:** any push, publication, install or upgrade; any launch
  through Paseo for the runs (they are Pi processes the executor starts,
  as `docs/testing.md` describes for live checks); any change outside this
  worktree and the scratch area.

Lifecycle launches and reviews are not envelope effects; `model-roles.yaml`
gives their pairs.

## Documentation Plan

The documentation is K's own, written to the rules of
`.openspec-kit/standards/documentation.md`. Every sentence added to the
design text is drafted in `design-text-drafts.md`, and the tasks that
apply it name the section.

| Scope | Audience and need | Owner and location | Action | Draft | Proof |
|---|---|---|---|---|---|
| The held words | Agents working from cards, through C3; C2 and C3 as builders | F (two actions' Context, two return routes, two delegate steps); S §6a | Replace and add | `design-text-drafts.md` §1, whole | Automated Evidence 5 |
| The rule field's name | Every reader of F and S | F's 58 rules; S §8 and §8b; CW | Rename | `design-text-drafts.md` §2, whole | Automated Evidence 6 |
| The card's own sentences | Agents working from cards | `K/bin/lib/render.mjs` | Add | `design-text-drafts.md` §3, whole | Automated Evidence 7 |
| Rule delivery after the comparison | C3 and later builders; the owner | S §8b, one paragraph; CW, one paragraph and one row label | Replace, with wording A or B | `design-text-drafts.md` §4, the chosen wording | Task 8.2's checks; Human Acceptance 1 |
| The tools | Whoever runs K's tools | `K/README.md`, "What is here" and the section on the renderer | Reword three rows and the usage lines | The rows below | Automated Evidence 9; a read at Change Review |
| Root and kit documentation | None affected | — | NONE: K is outside the payload and no kit behaviour changes | — | Automated Evidence 9 |

The three rows of `K/README.md`, "What is here":

- `bin/render.mjs`: "Prints one action as the card an agent works from,
  in full or with the rules a session was already given in one line; the
  static rule text; the card sizes beside their limits; or an action's
  parse as JSON (see below)."
- `bin/rule.mjs`: "Prints a named rule or preamble topic in full (helper
  `rule`)."
- `bin/check-framework.mjs`: "Checks `framework.md` and the two adapter
  documents: the round trip, the invariants, the failing examples, the
  rendered cards and the card budget."

The README's usage lines for the renderer list the options of D1, D2 and
D4 with one line each, in the words of D1's table. The executor may make
editorial changes of form only.

S §8b stays the one full statement of delivery, CW keeps the numbers, and
the README says only what each tool does.

## Risks and trade-offs

- **The render differs from W1's projection.** The route commands and two
  sentences add bytes the projection did not count, and C2 changes some
  Definitions. *Mitigation:* the measured margin is over 11,000 bytes on
  the two cards that gain a command; Automated Evidence 2 records every
  figure beside the projection; a card over its limit returns to the
  planner.
- **One run per option.** A small difference in compliance cannot be
  seen, and a slip can come and go between runs, as B1b found.
  *Mitigation:* the report claims only "held in one run"; control rows
  separate general slips from an effect of delivery; the fallback, every
  rule in full, needs no proof.
- **The cards cannot be worked as written**, because no action command
  exists. *Mitigation:* the run block stands in for them, in B1b's form.
  The limit is stated in the record.
- **A scripted owner is less real than the owner.** *Mitigation:* the
  replies are the kind B1b's owner gave, and the rows scored do not depend
  on what the owner says beyond approval.
- **The bridge may keep context that Pi's compaction does not remove.**
  *Mitigation:* preflight items 7 and 8 observe it before any scored run.
- **An automatic compaction** may fall elsewhere in a run, on the host's
  setting. *Mitigation:* it is recorded, and `held-rules.mjs` reports
  what each compaction removed.
- **Sonnet executes a judgment task** when it scores the rows.
  *Mitigation:* the sheet names each row's observable and where it is
  read; Change Review at Opus 5.5 `high` rechecks every row; the worker
  role's first-line tier is the owner's fallback.
- **The narrow adapter check** misses a name written without its kind
  word. *Accepted:* such a name is undotted prose, and the check's purpose
  is the ids.
- **Text left stale by the boundary:** F's Notes for `idea.intent` and S
  §8b's opening sentence. *Accepted and listed* for the Roadmap Develop
  lane.

## Migration and rollback

Nothing is installed and nothing runs K's tools but K's own checkers. Each
group of tasks is its own commit, so any part can be reverted alone,
except that D7 depends on D5 and the text of D8 on its code. Reverting the
whole change restores C1's renderer and W1's held state.
