# Proposal: the weight design, the catalogue and the card budget (item W1)

Short names used below: K is `openspec-kit2/`, F is `K/framework.md`, S is
`K/schema/action-schema.md`, and "the base" is
`main@816f086976927a051d39bff9a2fae48609f3e969`, the commit this change
started from.

## Why

The cards the action framework renders are too heavy. At the base, one card
is 74 KB to 193 KB, and the eight cards of one small change total 1.25 MB.
That is two to six times what v1 loads for the same work
(`roadmaps/action-framework/weight-assessment.md`). The cutover rule needs
v2 to cost no more than v1, so as rendered today v2 would fail it.

The weight comes from how the text is delivered, not from the design:

- 65% to 90% of each card is its "Rules in full" section.
- Seventeen items, 47 KB together, are printed in full on all thirteen
  cards: six preamble topics and the eleven always-on rules.
- A planner session sees six or more cards, so it receives the same rules
  many times.
- Nothing checks card size. `change.propose` grew from 153 KB to 163 KB in
  one change, and no check reported it.

The catalogue is also incomplete. The mechanics inventory found 48 facts
that the steps need, and F defines 9. The 18 helper candidates of
`K/docs/rule-mechanics.md` are not catalogue entries. The ledger layer (C2)
waits for those definitions.

The roadmap puts this before the build: the cost test is part of the
cutover bar, and running it only at C7 would find a failure after
everything is built.

## Origin and roadmap trace

- **Roadmap:** `action-framework`, item **W1** ("Weight design: catalogue,
  rule delivery and the budget"), read from the published default tree at
  the base. Its status is Proposed. Its dependencies are met: item P is
  archived (`openspec/changes/archive/2026-11-18-adopt-placement-decision/`),
  and conversion A4b is archived
  (`openspec/changes/archive/2026-11-18-adopt-remaining-drafts/`). The
  roadmap's order puts W1 next. No other roadmap applies. Planning writes
  no roadmap file.
- **Owner confirmation, 2026-11-18.** The owner started the item ("Start
  w1"), confirmed the meaning as one change, and approved the restated
  meaning with two adjustments and four model pairs ("Ok approve and please
  use fable medium as planner, opus high as reviewer r, oous medium as
  executor, and fable medium as chnage reviewer."). The meaning, the
  adjustments and the models are kept in
  [`confirmed-meaning.md`](confirmed-meaning.md). The confirmation covers
  the planning writes, the effect envelope in the design, and Change
  Execute once Plan Review returns the plan stable.
- **Checks before the scaffold.** The source session ran the name check
  (no change, branch or pull request used the name) and the bootstrap
  preflight. In this worktree the bootstrap preflight passed again
  (OpenSpec 1.14.1, `spec-driven`), `--verify-session` returned
  `ready-for-scaffold`, and the ordinary preflight passed after the
  scaffold. The workspace helper created the branch and the worktree
  (Paseo workspace `wks_10403093ef5b791c`) after the owner chose to bring
  local `main` level with `origin/main`.
- **Session trace.** The planner session that discussed the meaning with
  the owner is Paseo agent `ec8e4d8c-98b8-486e-8243-4291f92ddf99` (Pi
  session `01a1ee79-528b-7262-b99f-8fe13df0974b`). This plan was written in
  the session it launched in the change's worktree.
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
  `features/title-close-and-resume-job-workers`. The compaction packet is
  the closest. It is about how the v1 harness compacts sessions, not about
  what a card carries.
- **Overlap.** One other change is active: `build-ledger-layer` (item C2),
  in planning on its own branch. It edits no file in K. It stops at its
  task 9.1 until W1 is adopted, then takes W1's definitions in a Change
  Update. Its recorded design gaps G2 and G9 are raised with the owner in
  that change. This change takes none of them unless the owner routes one
  here.

## What Changes

All edits are design text in K, plus records in this change folder. Nothing
is built. The design gives each decision its reasons and alternatives.

Added by the owner after delivery (`confirmed-meaning.md`, "Owner
amendment after delivery"): each rule's `Intent` becomes a summary of one
or two sentences addressed to the agent, shown on every card that cites
the rule (design D11); and once-per-session printing becomes conditional
on the runtime knowing the session still holds the rule, with a live
comparison of the alternatives asked of W2 (design D12).

1. **A measured v1 baseline.** One real small change and one real
   improvement capture, both run under v1 in this repository, are measured
   from the Pi session records on this host: the instruction text each
   session loaded, in bytes, and the tokens each session used. The same
   measure is defined for v2. Money is not measured, because the records'
   cost fields are zero (design D1).
2. **Rule delivery.** Each rule's full text reaches a session once (design
   D2 and D3):
   - The seventeen items every card carries today load from the static
     instruction file: the eleven always-on rules and six preamble topics.
     At each action start the card lists them by title and intent. That
     list is the second showing, and it keeps the focus role.
   - The rules a step cites come with the card. A session gets each in
     full the first time, and one line for it on later cards. A command
     prints any rule again in full.
   - A rule that applies only when one command runs is delivered by that
     command. The schema's value `linked` takes this meaning.
   - The rules marked `linked` today that steps cite become `pasted`. This
     is what the renderer already does, so the schema and the renderer
     agree.
3. **How-to text moves from four rules into the commands.** In
   `follow-ups`, `open-items`, `sessions.launches` and `sessions.cleanup`,
   each sentence that says how a command does its work moves to that
   command's Definition. The rule keeps every judgment. A mapping records
   where each moved sentence now lives (design D4).
4. **A card shows a helper by its first paragraph.** The rest of a
   command's Definition is what the command itself says and enforces when
   it is used (design D5).
5. **The catalogue is completed.** Each of the facts FN10 to FN48 gets a
   catalogue entry, is merged into one, or is recorded as not a fact, as
   the mechanics inventory decided. Each of the 18 helper candidates is
   defined, merged into another command or dropped with a reason. Steps
   gain a `Ref` to each fact and helper they read. An entry that is not
   built yet says so, and says what to read by hand until it is (design
   D6).
6. **The card budget.** A new document, `K/docs/card-weight.md`, holds the
   measure, the baseline, each card's projected size under the new
   delivery, and the budget: a limit for each card, for the static rule
   text, and for the cards of one small change. Each limit is the
   projected size plus headroom, so it is a growth limit. The owner
   confirms the numbers (design D7).
7. **The held words for W2.** The final wording of conversion handoff item
   44 (c) and (d) is recorded in this change folder as W2's input. It is
   not adopted, because today's check refuses it. The first changes which
   coverage decides between a fresh and the same session, so the owner
   confirms it (design D8).
8. **A recommendation on the cutover cost rule.** A short record compares
   the baseline with the projection and recommends whether "no worse than
   v1 on cost" should stay as written. The owner routes it to Roadmap
   Develop or leaves it (design D9).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. K is non-normative and outside the release payload
(`.openspec-kit/distribution.txt` does not list it). No accepted OpenSpec
requirement changes, so `.openspec.yaml` sets `skip_specs: true` (design,
"Specification impact").

## Boundaries and non-goals

- Design text and measurement only. No renderer, parser, checker or
  command is built or changed: those are W2's and later items'. The two
  evidence scripts stay in this change folder.
- No rule's judgment changes. A sentence leaves a rule only when a command
  Definition carries it.
- The eleven always-on rules keep their text, byte for byte.
- Only the four named rules have text moved out. Other candidates the
  executor notices are listed, not changed.
- B1b's hypotheses are not rerun. Its results are input.
- No live behaviour check: K governs no installed agent. Whether agents
  comply with the lighter cards is W2's and C3's proof.
- The held words are recorded, not adopted.
- No roadmap writes, and no edit to the conversion workspace or to
  `roadmaps/action-framework/weight-assessment.md`.
- No session record of another project is opened. No conversation content
  is copied into the repository.
- **Notes for the Roadmap Develop lane** (no roadmap write; the lane that
  reconciles W1's status reads them):
  - Design D3 needs two things built: the record of what each session was
    given in full, and a command that prints a rule. No item names them
    yet. W2 renders the card, and C3 builds the action command.
  - The static instruction text grows to the seventeen universal items,
    47 KB at the base and less after design D4. C3 decides how it reaches
    `AGENTS.md`.
  - Every item that builds a command (C2, C3, S and later) must make the
    command print, at use, the part of its Definition that a card does not
    show, the how-to text moved into it, and each rule it delivers; and it
    removes the command's "Not built yet" paragraph (design D5, D6). The
    roadmap's items do not say this yet.
  - Roadmap W1 says the budget is "set from the baseline". By the owner's
    adjustment of 2026-11-18 it is a growth limit set from the projection,
    and the baseline is the comparison (`confirmed-meaning.md`, item 2).
  - Roadmap W1 asks for "one real idea already run under v1". v1 has no
    ideas, so the run measured is an improvement capture, as the owner
    confirmed (`confirmed-meaning.md`, item 1).
  - The route-command lever is expected to deliver little or nothing in
    this change (design D2). The result is reported at acceptance.
  - The recommendation on the cutover cost rule (item 8 above).

## Impact

- **Files:** `K/framework.md`, `K/schema/action-schema.md`,
  `K/docs/rule-mechanics.md`, the new `K/docs/card-weight.md` and
  `K/README.md`. Other K documents change only where they contradict the
  new delivery (design D10).
- **Readers:** W2, which renders and checks what this change adopts; C2,
  which builds the ledger query, the chain reader and the ledger and
  follow-up facts from these definitions; C3 and later items; and C7,
  which judges cost against this baseline. The owner reads the result
  through the front end.
- **Checks:** `node bin/check-framework.mjs` and `node bin/check-server.mjs`
  in K must stay clean. The renderer is not changed, so today's cards keep
  their layout until W2.

## Evidence and Acceptance Plan

Results go in `evidence.md` in this folder. No durable test is added, and
no live behaviour check is run (design, "Agent-behaviour surfaces"). The
two scripts that measure sessions and project card sizes are evidence
apparatus kept in `evidence/`. They are not promoted into the kit's tests.

### Automated Evidence

#### Automated Evidence 1: The design text checks clean

- **Check:** from K, `node bin/check-framework.mjs` and
  `node bin/check-server.mjs`.
- **Expected result:** every line of the first is `ok` (41 at the base)
  with no failure; the second prints `0 problems`.

#### Automated Evidence 2: The baseline is measured from real v1 runs

- **Check:** `evidence/session-weight.mjs` run over the sessions of the
  selected small change and the selected improvement capture (design D1).
- **Expected result:** `evidence.md` names both runs, how each was
  selected, and each session with its instruction bytes by class and its
  tokens by class. It states what the records could not show.
  `K/docs/card-weight.md` holds the summary. The evidence holds counts and
  identifiers only.

#### Automated Evidence 3: Every fact and helper has one disposition

- **Check:** `catalogue-map.md` read against the inventory and F: a
  listing of FN10 to FN48 and of the 18 helper candidates, and a `grep`
  in F for each entry the map names.
- **Expected result:** each of the 39 facts has exactly one disposition
  (entry, merged into a named entry, or not a fact with its reason), and
  each of the 18 helpers has exactly one (defined, merged into a named
  command, or dropped with its reason). Every entry the map names is in F
  with the schema's fields. `K/docs/rule-mechanics.md` lists no helper the
  map does not.

#### Automated Evidence 4: Every fact and helper a step names is in the catalogue

- **Check:** `node bin/check-framework.mjs` (invariant 9), and
  `catalogue-map.md`'s list of reading steps compared with each step's
  `Ref` in F.
- **Expected result:** the check passes. Each step that the inventory or
  `rule-mechanics.md` says reads a fact or helper has the `Ref`, or the
  map gives the reason it has none.

#### Automated Evidence 5: Every moved sentence is mapped, and none is lost

- **Check:** `evidence/project-cards.mjs --sentences`, which compares the
  sentences of the four rules at the base with the sentences at the tip
  and with `mechanics-mapping.md`.
- **Expected result:** every base sentence is unchanged in its rule, or
  is a row of the mapping whose destination text is in F. No sentence is
  in neither.

#### Automated Evidence 6: The always-on rules and the other rules keep their text

- **Check:** `git diff` of F against the base, restricted to the Rules
  catalogue and the preamble, and a digest of the eleven always-on
  Statements at the base and at the tip.
- **Expected result:** the two digests are equal. Outside the four rules
  of design D4, a rule or topic changes only in its `Intent` field, which
  equals its draft in `rule-summaries.md` (design D11), in its `Applies` line, by
  one sentence that names its delivering command, or in a Kit source
  clause that records this change (design D2). F's opening gains the one
  sentence of design D5.

#### Automated Evidence 7: Every projected card is within its limit

- **Check:** `evidence/project-cards.mjs` run on K at the tip.
- **Expected result:** it prints each card's projected size, the static
  rule text's size and the reference small change's two totals, and they
  equal the table in `K/docs/card-weight.md`. Each is at or under its
  limit. `evidence.md` compares the totals with today's render and with
  the v1 baseline.

#### Automated Evidence 8: The held words are recorded and not adopted

- **Check:** a read of `w2-input.md`, and from K
  `grep -rn "review disposition.coverage →" framework.md` and
  `grep -rn "drafts .follow-ups." framework.md`.
- **Expected result:** `w2-input.md` holds the two Context lines with all
  four coverage values and the four follow-up lines, each with where it
  goes and what the tooling must accept first. Neither `grep` finds an
  adopted line.

#### Automated Evidence 9: Only the planned files changed

- **Check:** `git diff --stat` of the tip against the base.
- **Expected result:** changes only in the K files of design D10 and in
  this change folder. No file under `K/bin/`, `roadmaps/`,
  `.openspec-kit/` or `.agents/` changed.

#### Automated Evidence 10: The plan validates

- **Check:** `openspec validate weight-design-catalogue --strict`.
- **Expected result:** valid.

### Human Acceptance

#### Human Acceptance 1: The owner confirms the budget

- **Check:** at acceptance, the owner reads the budget table of
  `K/docs/card-weight.md` with each card's size today, its projected size
  and its limit, the two totals for the reference small change, the
  headroom used, and the comparison with the v1 baseline.
- **Expected result:** the owner confirms the limits, or names other
  numbers or another headroom.

#### Human Acceptance 2: The owner confirms the Q10 coverage wording

- **Check:** at acceptance, the owner reads the two Context lines of
  `w2-input.md` and the one-paragraph statement of what changes: a
  correction routed to `idea.intent` or `change.propose` takes a fresh or
  the same session from the coverage on the review disposition entry, not
  from the coverage the review ran at.
- **Expected result:** the owner confirms the wording for W2, or names
  what differs.

#### Human Acceptance 3: The owner accepts the delivery design and the catalogue decisions

- **Check:** at acceptance, the owner reads a short summary: where each
  class of rule is delivered, the size of the static text and the lighter
  alternative for it (design D2), the table of rules whose `Applies` value
  changed with the count that ended `linked` and the wider wording of
  that test (design D2), the helpers defined, merged and dropped with the reason for
  each drop, how an unbuilt entry is marked, and the recommendation on
  the cutover cost rule. The owner also reads the 58 rule summaries
  (design D11), and the condition and the W2 test for once-per-session
  printing (design D12).
- **Expected result:** the owner accepts the design and the drops, and
  says whether the recommendation goes to Roadmap Develop; or names what
  differs.
