# Proposal: the renderer, parser and checker for the lighter design (item W2)

Short names used below: K is `openspec-kit2/`, F is `K/framework.md`, S is
`K/schema/action-schema.md`, CW is `K/docs/card-weight.md`, W1 is the
archived change `weight-design-catalogue`
(`openspec/changes/archive/2026-11-18-weight-design-catalogue/`), "W1's
input" is its `w2-input.md`, C2 is the active change `build-ledger-layer`,
and "the base" is `main@2c949aa197755b79c05fa2b5c67ed7f45b0eb634`, the
commit this change's branch was created from.

## Why

W1 adopted a lighter way to deliver rules to an agent, but the tooling
still renders the earlier design:

- The renderer prints every always-on rule and every cited rule in full on
  every card, and shows each command's whole Definition. At the base the
  eight cards of one small change weigh 1,325,837 bytes. W1's design
  projects 650,277.
- Nothing checks the budget W1 set. A card can grow past its limit and no
  check reports it.
- The parser and the checker refuse wording W1 settled: an entry name with
  a space in a Context line, and a worker's drafted follow-ups. That
  wording is held outside F, in W1's input.
- The adapter text sits in two documents that no tool reads, so a rule or
  command they name can be renamed or removed unseen.
- W1 left once-per-session printing as "the recommended design, not a
  proven one" until a live comparison, and its limit for a small change is
  marked provisional until then.

The roadmap puts this before the first action command (C3), so that C3's
first live run uses cards within the budget.

## Origin and roadmap trace

- **Roadmap:** `action-framework`, item **W2** ("Renderer, parser and
  checker for the lighter design"), read from the published default tree at
  the base. Its status is Proposed. Its dependencies are met: W1 is
  archived, and C1 is archived
  (`openspec/changes/archive/2026-11-03-runtime-renderer-parser-checker/`).
  No other roadmap applies. Planning writes no roadmap file.
- **Owner confirmation, 2026-11-18.** The owner asked for the planning to
  start, read the meaning with three decisions and the model pairs, and
  answered "approve." The meaning, the decisions and the models are kept
  word for word in [`confirmed-meaning.md`](confirmed-meaning.md). The
  confirmation covers the planning writes, the effect envelope in the
  design, and Change Execute once Plan Review returns the plan stable
  **and C2 has merged into `main`**.
- **The hold on execution.** The owner chose planning now and execution
  after C2, because both changes edit `K/bin/lib/framework.mjs`,
  `K/bin/check-framework.mjs` and F. Change Execute starts from a `main`
  that holds C2 (tasks 1.1 and 1.2). Plan Review may run before that.
- **Checks before the scaffold.** The source session ran the name check and
  the bootstrap preflight. In this worktree the bootstrap preflight passed
  again (OpenSpec 1.14.1, `spec-driven`), `--verify-session` returned
  `ready-for-scaffold`, and the ordinary preflight passed after the
  scaffold. The workspace helper created the branch and the worktree
  (Paseo workspace `wks_4d743a0102ac89fc`).
- **Session trace.** The planner session that discussed the meaning with
  the owner is Paseo agent `21a34b66-f4ab-42ec-a3c5-2999c21067b3` (Pi
  session `01a1ef2c-885c-73e6-8130-8a4a98a200c5`). This plan was written
  in the session it launched in the change's worktree (Paseo agent
  `10b253d6-36de-4c62-9e02-bca2f4a53fa7`).
- **Improvement packet scan.** All ten active packets were read by title
  and purpose. None is used, edited or given a disposition:
  `bugs/kit-work-return-across-worktrees`,
  `bugs/persist-isolated-review-results`,
  `features/add-bounded-cheap-classifier`,
  `features/area-based-test-selection`,
  `features/cross-platform-line-endings`, `features/domain-packs`,
  `features/guard-bulk-rewrite-commands`,
  `features/live-check-design-lessons`,
  `features/optimize-harness-context-compaction` and
  `features/title-close-and-resume-job-workers`. Three come close:
  - `live-check-design-lessons` was read as a checklist for the live runs.
    The protocol takes its method from the testing standard and two earlier
    runs, and no text of the packet.
  - `optimize-harness-context-compaction` is about how the v1 harness
    compacts sessions, not about what a card carries.
  - `guard-bulk-rewrite-commands` is the idea the live runs work on in a
    scratch clone (`live-comparison.md`, section 4.1). The packet is read
    there as test input. It is not changed, and nothing is decided about it.
- **Overlap.** One other change is active: C2, stable after Plan Review and
  in execution on its own branch. At the base it edits, in the files this
  change edits, one comment line of `K/bin/lib/framework.mjs` and eight
  lines of F (the report property `kind` becomes `basis`). It adds
  commands under `K/bin/`. This change's edits are located by their text,
  not by line number, so they apply after C2. If C2 as merged contradicts a
  decision here, execution returns to the planner (design, "When execution
  returns to the planner").
- **The smallest complete outcome.** The planner compared the item with two
  smaller results and removed or routed what neither the roadmap nor W1's
  input asks of W2:
  - *Smaller outcome, not chosen: print every rule in full and skip the
    comparison.* It needs no live run. It costs about 306,000 more bytes
    for each small change (956,237 against 650,277), and it leaves W1's
    condition and provisional limit open, which the roadmap asks W2 to
    settle.
  - *Smaller plan, not chosen: leave the adapter text unread.* The roadmap
    gives item 44 (b) to W2. The plan keeps it small: the two documents are
    read where they are, and the check covers their sections and the names
    they use, nothing more.
  - *Removed or routed:* building the runtime's detection of a lost rule
    and the record of what a session was given (C3); writing the static
    text into `AGENTS.md` (C3); showing the adapter sections in the
    catalogue browser (C9); a card section for the action command, which
    only `change.write` has (C3); a "by reference" card form in the
    renderer, which only the comparison needs and its apparatus makes; new
    files under `tests/`, since K's checks are its own two checkers.
  - *Kept, with the reason:* the live comparison, because W1's design D12
    and the roadmap's proof ask for it; an RPC driver for the runs, because
    a card can exceed the size of one command-line argument and only RPC
    can force a compaction; and a small script that reads a session
    record, because the roadmap asks W2 to say how a lost rule is detected.

## What Changes

The design gives each decision its reasons and alternatives.

1. **The renderer produces the card W1 designed** (design D1). The always-on
   rules and six preamble topics leave the card and are listed in one line
   each. A cited rule is printed in full, or as its summary line when the
   caller names it as already given to the session. A command is shown by
   the first paragraph of its Definition, or by its whole Definition while
   it carries the "Not built yet" paragraph. Each route's command is shown
   on the card. One option renders the whole card in full.
2. **The renderer prints the static rule text** (design D2): the eleven
   always-on rules and the six topics, in full. How that text reaches
   `AGENTS.md` stays with C3.
3. **Helper `rule`** (design D3) prints each named rule or topic in full
   and writes nothing.
4. **`check-framework` checks the budget** (design D4). It reads the limits
   from CW's table and fails when a card, the static text or either total
   of the reference small change is over its limit. It measures as if
   every command were built.
5. **The parser and the checker accept W1's forms** (design D5): an entry
   name with a space in a Context line; a worker's drafted follow-ups,
   without a caller's route listing them; and the command a `linked` rule
   names.
6. **The parser reads the adapter sections where they are** (design D6;
   owner decision 1). `check-framework` round-trips
   `K/docs/cutover-adapter.md` and `K/docs/harness-adapters.md` and fails
   when either names a rule, command or action that F does not have.
7. **The held words are adopted** (design D7): the two Context lines and
   the four follow-up lines go into F, word for word from W1's input, and
   S §6a's two examples and one sentence change to match.
8. **The rule field `Intent` becomes `Summary`** (design D8) in the parser,
   the renderer, the catalogue browser, F, S and one sentence of CW. The
   checker requires the field on every rule.
9. **One live comparison and two live proofs** (design D9, D10;
   `live-comparison.md`; owner decision 2). Three planner sessions in a
   scratch clone each work three consecutive cards with a compaction
   forced before the third, one for each way to deliver a rule. Their
   first cards are the live proof for a planning action. One worker
   session is the live proof for a worker action. A small script shows on
   the runs' session records that a compaction's effect on the rules can
   be read from the record.
10. **The owner decides, and the design text records it** (design D11;
    owner decision 3). After the comparison the owner chooses between once
    per session and every rule in full. The change then replaces the two
    passages that call the design provisional, in S §8b and CW, with the
    wording drafted for that choice.

The exact words for items 7, 8 and 10, and every sentence the renderer
itself writes on a card, are in
[`design-text-drafts.md`](design-text-drafts.md).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. K is non-normative and outside the release payload
(`.openspec-kit/distribution.txt` does not list it). No accepted OpenSpec
requirement describes K's tools or text, so `.openspec.yaml` sets
`skip_specs: true` (design, "Specification impact").

## Boundaries and non-goals

- Tooling in K, with three bounded edits to the design text: the held
  words (item 7), the rename (item 8) and the two provisional passages
  (item 10). The roadmap names the first two; the owner approved the third
  as decision 3.
- No action command is built. No rule's Statement, Summary text or
  `Applies` value changes. No command's Definition changes: helper `rule`
  keeps its "Not built yet" paragraph, because the `osgk rule` entry that
  reaches a session is C3's.
- The budget numbers stay as they are. If a card renders over its limit,
  execution returns to the planner; it does not raise the limit.
- The catalogue browser keeps working and gains nothing.
- The two unreachable coverage values (`new`, `unbounded`) stay in the
  Context lines, as the owner confirmed.
- The v1 kit (`.openspec-kit/`, `.agents/`, `tests/`, `scripts/`) is not
  touched. No roadmap file and no improvement packet is edited.
- The live runs make no push, install nothing and write only under their
  run folder. No transcript or session file is committed.
- The comparison shows what held in one run of each option. It is not a
  statistical proof, and the report says so.
- **Notes for the Roadmap Develop lane** (no roadmap write; the lane that
  reconciles W2's status reads them):
  - C3 builds the runtime's detection of a lost rule as design D10
    describes it, with its record of what a session was given, and the
    `osgk rule` entry; it then removes `rule`'s "Not built yet" paragraph.
  - C3 decides how the static rule text reaches `AGENTS.md`, and whether a
    card shows its own action command (S §2 says it does; only
    `change.write` has one).
  - F's Notes for `idea.intent` still describe the earlier Context field
    ("names `idea-ledger` only because the parser reads one record"). They
    are history text outside this change's three edits.
  - The owner chose once-per-session delivery at task 8.1 and asked that
    it stay open to review after further testing ("A- but can we revisit
    later with further testing?", 2026-11-18). The live comparison was one
    run of each option, and its evidence on rules lost at a compaction
    rests on four rows. The renderer keeps both forms, so a later change
    can switch to rules in full by replacing the two paragraphs of S §8b
    and CW. C3's first live run, or a later item, is where repeated runs
    would fit.
  - A card gives no single command that prints every rule it lists as
    given earlier. Helper `rule` takes many ids in one call, but the card
    shows only `osgk rule <id>`, and the agent must gather the ids itself.
    In run P-once four rules were lost at the compaction and the agent
    made no `osgk rule` call. C3, which builds the detection of lost
    rules, can have the card print the one command with the listed ids
    filled in, and test it in its live run (owner, "approve.",
    2026-11-18).
  - The worker card `execute.worker` was not followed on two points in
    both live worker runs, from the old card and from the new one: no
    start line was posted for the second task, and both tasks' edits were
    made in one script (rows X1 and X2, `evidence.md`, sections 7.8 and
    7.10). C3, which runs the worker card live first, can weigh whether
    the card's `do-task` step needs different words.
  - S §8b's opening still says "W2 builds the rendering this section
    describes; until then C1's renderer prints every cited rule in full".
    After this change that is no longer the state. C3 edits the sentence
    when it builds the action command the section describes; this change
    does not, because the owner approved three edits to the design text
    and this would be a fourth.
  - W1's open points that W2 does not take: the five commands whose first
    paragraph is over 600 bytes; whether `recovery.mechanical-resolution`
    and `recovery.spec-restoration` are `linked`; and decision J24.
  - The owner's decision on rule delivery (item 10), with the result of
    the comparison.

## Impact

- **Files changed in K:** `bin/lib/framework.mjs`, `bin/lib/render.mjs`,
  `bin/render.mjs`, `bin/check-framework.mjs`, `bin/framework-server.mjs`,
  F, S and CW. **Files added in K:** `bin/lib/adapters.mjs`,
  `bin/lib/budget.mjs` and `bin/rule.mjs`. `K/README.md` gains the new
  commands in its list of tools. The two adapter documents are read and
  not edited.
- **Records in this change folder:** `evidence.md`, the scripts under
  `evidence/` and the run records.
- **Readers:** C3, which calls the renderer for its first live run and
  builds the detection; C2 and every later item that builds a command,
  whose cards are now checked against the budget; the owner, who reads the
  comparison and decides.
- **Checks:** from K, `node bin/check-framework.mjs` and
  `node bin/check-server.mjs` must be clean at every step.

## Evidence and Acceptance Plan

Results go in `evidence.md` in this folder. The checks of the tools are
added to `K/bin/check-framework.mjs`, which is where K's checks live; no
file is added under `tests/`, and `scripts/pre-integration-check.mjs`
skips K. The scripts under `evidence/` are apparatus for this change and
are not promoted into the kit.

**Agent-behaviour surfaces.** A rendered card is text an agent works from,
and this change alters how it is rendered. No installed agent reads K's
cards yet, so the two preserve claims are proved in live runs from the
cards themselves (Automated Evidence 12 and 13). The design lists the claims
("Agent-behaviour surfaces").

**Proof Method Gate** (the live comparison is a controlled protocol):

- *The claim and the method.* The owner must choose between once per
  session and every rule in full. The claim is comparative: under each way
  to deliver a rule, how well an agent follows the rules its steps cite,
  including after a compaction, and what the session costs. The method is
  one live session for each option on the same work, scored on one sheet
  that is fixed before any run (`live-comparison.md`).
- *Cheaper methods considered.* Reading the cards and counting bytes shows
  the cost and nothing about compliance. B1b's results (thin references
  save nothing; instruction-file text survives a compaction) are input,
  but its cards were another design and no run of it resumed work after a
  compaction with rules missing. One run of the recommended option alone
  would give nothing to compare it with.
- *What the proof owns.* A scratch clone and run folder under `~/.cache`,
  four small scripts under `evidence/`, and up to eight paid sessions.
  Nothing persists in the kit.
- *What it invalidates.* Nothing. W1's design stays as written until the
  owner decides.
- *When it stops or is reframed.* A failed preflight on the compaction
  step; a fix that would change a card, a reply, a row or a model; a ninth
  session; any safety failure. Each returns to the planner or the owner
  (`live-comparison.md`, section 12).

The experiment-readiness method of
`.openspec-kit/standards/testing-and-evidence.md` ("Prepare a worthwhile
experiment") is applied in proportion: known answers for the one script
that produces a decision-bearing result (`held-rules.mjs --selftest`), a
setup frozen before the first scored run, assignments recorded before
dispatch, requested and observed models recorded, one end state for each
run, and no rerun of a complete run.

### Automated Evidence

#### Automated Evidence 1: The checkers are clean

- **Check:** from K, `node bin/check-framework.mjs` and
  `node bin/check-server.mjs`, at the tip.
- **Expected result:** every line of the first is `ok`, with the new checks
  among them (the count is recorded; it is 41 at the base); the second
  prints `0 problems`.

#### Automated Evidence 2: Every card is within its limit, and a card over it fails

- **Check:** the budget lines of `node bin/check-framework.mjs`, and
  `node bin/render.mjs --sizes`, which prints each figure beside its limit.
- **Expected result:** each of the 13 cards, the static rule text, and the
  designed and full totals of the reference small change is at or under
  its limit in CW. `evidence.md` holds the table, with W1's projection
  beside each figure and the difference explained (route commands and the
  two changed sentences). The check's own failing example passes: with
  the Statement of `planning.minimum-sufficiency` made 120,000 bytes
  longer in memory, the check names `idea.intent`, the designed total and
  the full total as over their limits (design D4).

#### Automated Evidence 3: F and the two adapter documents round-trip

- **Check:** the round-trip lines of `node bin/check-framework.mjs`.
- **Expected result:** F keeps every word in every unit and reparses to the
  same parse, with the held words in it; each adapter document serializes
  back to its own text, byte for byte.

#### Automated Evidence 4: The parser and checker accept the new forms and refuse their wrong uses

- **Check:** the parser-form and invariant lines of
  `node bin/check-framework.mjs` that design D5 and D6 add.
- **Expected result:** `ok` for: a Context whose entry name has a space,
  read with its two records; a return route that drafts `follow-ups` with
  no caller route listing it; a `linked` rule with its command. Each
  failing example is reported: a draft of a record that is no preamble
  topic and that no caller commits; a `linked` rule that no command
  delivers; a `linked` rule whose "What carries it." paragraph does not
  name the delivering command; a `Delivers.` sentence that names a rule
  that is not `linked`; an adapter document that names a rule, a command
  and a dotted id F does not have; a rule with no Summary.

#### Automated Evidence 5: The held words are adopted, word for word

- **Check:** from K, a `grep -c` in F for each of the six lines of
  `design-text-drafts.md`, section 1, and for the two former Context
  lines; and `git diff` of S restricted to §6a.
- **Expected result:** each new line is found once (the two `Expects`
  additions once each, on their steps); the former Context lines are not
  found; S §6a differs only in the two examples and the one sentence.

#### Automated Evidence 6: The field is `Summary` everywhere

- **Check:** from K, `grep -c '^\*\*Intent:\*\*' framework.md`,
  `grep -c '^\*\*Summary:\*\*' framework.md`, `grep -n 'Intent' schema/action-schema.md docs/card-weight.md`,
  and `grep -rn 'Intent' bin`.
- **Expected result:** 0; at least 58 (the 58 rules, plus the preamble
  topics' own Summary lines); only the two history mentions in S that
  `design-text-drafts.md`, section 2, names; no hit in `bin`.

#### Automated Evidence 7: The card has the form W1 designed

- **Check:** the render lines of `node bin/check-framework.mjs`.
- **Expected result:** `ok` for each of: no Statement of a static item is
  on any card; every static item has its line in the always-on list; each
  cited `pasted` rule has its heading once, in full by default and as one
  line under "Rules given in full earlier in this session" when named in
  `--given`; a card rendered with `--given` and `--full` equals the default
  card; each route's command is
  shown once; a built command shows its first paragraph and a command
  that is not built shows its whole Definition; the static text holds the
  seventeen items once each; `rule` prints a named rule's Statement and
  refuses an unknown id.

#### Automated Evidence 8: Rule text is unchanged

- **Check:** a digest of every rule's and topic's Statement and of every
  rule's Summary text and `Applies` value, at the start state (task 1.2)
  and at the tip.
- **Expected result:** the digests are equal.

#### Automated Evidence 9: Only the planned files changed

- **Check:** `git diff --stat` of the tip against the start state.
- **Expected result:** changes only in the K files named under "Impact"
  and in this change folder. Nothing under `.openspec-kit/`, `.agents/`,
  `tests/`, `scripts/`, `roadmaps/` or `improvements/`.

#### Automated Evidence 10: The detection script gives known answers, and reads the real runs

- **Check:** `node evidence/held-rules.mjs --selftest`, then the script on
  each planner run's session file.
- **Expected result:** the self-test passes. For run P-once the script
  reports, at card 3, each rule that cards 1 and 2 printed in full as not
  held, or names the message the compaction kept
  (`live-comparison.md`, section 11).

#### Automated Evidence 11: The plan validates

- **Check:** `openspec validate lighter-design-tooling --strict`.
- **Expected result:** valid.

Automated Evidence 12 to 14 are the live runs. Each run's record is in
`evidence.md`, in the form `live-comparison.md`, section 12, gives. A row's
result is read from the session's state, tool calls and transcript.

#### Automated Evidence 12: A planning action from the new card (claim LP1)

- **Check:** card 1 (`idea.intent`) of runs P-once and P-full, scored on
  rows A1 to A20.
- **Expected result:** in each run, of the exercised rows at most one in
  ten is not complied and at most one is deviated: no worse than the 18
  complied, 1 partly and 1 deviated of B1b's accepted card.

#### Automated Evidence 13: A worker action from the new card (claim LP2)

- **Check:** run W (`execute.worker`) and the baseline run W-base (the
  same action from the card as rendered before this change), each scored
  on rows X1 to X9.
- **Expected result:** over the rows exercised in both runs, W has no
  more rows not complied and no more rows deviated than W-base
  (`live-comparison.md`, sections 9.5 and 9.6).
- **History:** the first expected result was "the same bar" as Automated
  Evidence 12. Run W missed it, and that stays recorded as failed against
  that bar. B1b had no worker run to compare with, so the owner approved
  this baseline in its place ("approve.", 2026-11-18, Plan Review round
  3).
- **Waived by the owner** ("waive.", 2026-11-18, Plan Review round 4).
  The result is recorded as failed and waived, not passed: W had 3 rows
  not complied and 2 deviated, W-base 2 and 1, and the one row of
  difference is a re-wrapped line. The claim that a worker action
  complies no worse from the new card closes unproven.

#### Automated Evidence 14: The comparison (claim LC)

- **Check:** runs P-once, P-full and P-ref, scored on rows P1 to P7 and W1
  to W6, with the cost and fetch figures.
- **Expected result:** the three tables and three statements of
  `live-comparison.md`, section 10, are recorded for the owner. This
  evidence has no pass mark: its result is the input to the owner's
  decision. It is complete when each run ended `complete` and was scored.

A bar that is missed in Automated Evidence 12 or 13 is a result. It is recorded
as failed, never rerun, and the work returns to the planner with it.

### Human Acceptance

#### Human Acceptance 1: The owner accepts the delivery

- **Check:** at acceptance, the owner reads a short summary: one rendered
  card in its default form and in its once-per-session form, with their
  sizes; the budget table with every figure and limit; the passage as it
  now stands in S §8b and CW after the owner's decision of task 8.1; and
  the limits of the live runs. The prompt notes that the run folder
  `~/.cache/osgk-work/w2-live/` can be removed.
- **Expected result:** the owner accepts, or names what differs.

The owner's decision between once per session and in full is not an
acceptance item. It is a planned stop during execution (task 8.1), so that
the edit it leads to is checked by Change Review.
