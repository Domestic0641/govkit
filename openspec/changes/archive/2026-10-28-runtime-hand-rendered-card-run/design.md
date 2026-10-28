# Design: Hand-rendered card run

## Context

See `proposal.md` for why the run exists and what its verdicts decide. The
sources the card is rendered from, all read at the commit Execute starts
from:

- **The action:** `## idea.intent · Define the objective` in
  `roadmaps/action-framework-conversion/workspace/drafts/planning.md`.
- **Its cited rules:** the matching `## <id> · …` items in
  `roadmaps/action-framework-conversion/workspace/drafts/rules.md`.
- **The preamble topics every action carries:** `blocked-route`,
  `context-rules` and `record-header` in `drafts/frame.md` § Preamble;
  `open-items` in `drafts/change.md` § Preamble; and the batching rule for
  owner asks, which the frame preamble says is schema §4's text and rule
  `owner.requests`.
- **The facts it reads:** `idea.summary`, `project.inventory`,
  `project.context` and `project.spec-text` in `drafts/planning.md`. The
  helper `openspec-show` is in `drafts/frame.md`.
- **The record templates:** `openspec-kit2/templates/idea/intent.md`,
  `openspec-kit2/templates/idea-ledger/review.md` and
  `openspec-kit2/templates/research/report.md`.
- **The rendered layout:** `renderAction` in
  `openspec-kit2/bin/framework-server.mjs` (the "Rendered" view, "the action
  as its command would render it for the agent", schema §1 lifecycle step
  3) and `openspec-kit2/runtime.md` § Materialization: the procedure, the
  facts it requested, the rules it references rendered in full rather than
  linked, and the packet.

## Goals / Non-Goals

**Goals:**
- A card an agent can run from with no other context.
- One real run on it.
- Verdicts that C1 can act on.

**Non-Goals:**
- A renderer, a template for cards or any reusable tooling.
- Fixing the drafts. A defect found in the draft action or a rule is
  reported, not corrected, unless it stops the run (D4).

## Decisions

### D1. Render the card by hand, in the owner's layout, with source text verbatim

The card is one Markdown file, `card.md`, in this change folder. Each
source text is copied verbatim from its source in Context. The layout is
the one the owner directed at the first card review (round 1 of task 1.5;
the owner's words are in `evidence/owner-card-review-1.md`): what the agent
acts on comes first, and reference material (facts and rules in full)
comes last, each rule given once. B1 therefore tests the owner's layout,
not `renderAction`'s order. The first card, in `renderAction` order, is
kept at checkpoint `b8821362` for comparison, and the report records that
the drafted layout was not run (D7).

Text written for the card is kept to the list in D2 ("Text written for the
card"). Everything else on the card is verbatim source text, a pasted fact
value or a heading.

Alternatives rejected:
- **Running the drafted `renderAction` layout.** The owner judged it worse
  at the card review. Running it would test a layout the owner has already
  set aside.
- **Summarizing the sources in place of their text.** That would test the
  summary. The always-on summaries sit above the full text, which stays on
  the card.
- **Linking to the sources.** B1 asks whether the card alone is enough, and
  links would let the agent reach material the card does not carry.
- **Leaving out the action's Notes.** They hold behaviour the agent needs,
  for example that "revise" returns to `develop-objective`. Which Notes
  sentences stay was the owner's choice at the round-3 card stop (D4),
  confirmed at Plan Review round 10.

### D2. Card contents

In this order:

1. **Opener (one paragraph, written for the card).** "You are the agent for
   one action of the OpenSpec Governance Kit's new action framework. Run it
   with me; I am the owner. Everything you need is below. Work in the
   current directory."
2. **Run block.** This stands in for the handoff packet that an action
   command would paste:
   - target: idea `optimize-harness-context-compaction`, a new idea with
     no records;
   - the evidence that arrived with the idea: the two files under
     `improvements/features/optimize-harness-context-compaction/` in the
     clone, named by path;
   - `base`: the clone's `HEAD` commit; `date`: the run date; `session`:
     tell the agent to read it from `$PASEO_AGENT_ID`. The executor records
     the matching Pi session id beside it in `evidence.md`, because B3's
     trailers name Pi session ids;
   - where entries are written. These paths are provisional, as in B3,
     because C2 decides storage:
     - `ideas/optimize-harness-context-compaction/idea.md` for the intent
       entry;
     - `ideas/optimize-harness-context-compaction/idea-ledger.md` for the
       review entry;
     - `ideas/optimize-harness-context-compaction/research.md` for the
       supplied report;
   - the record header: there is no header helper, so the agent writes the
     header lines itself under rule `record-header`, using the values above;
   - the open items addressed to this action: a first run, none, in the
     form the `open-items` Statement describes;
   - do not commit. Route commands do not exist yet. To take a route, the
     agent names the route and what its commit would carry, then stops.
3. **Action heading and Purpose:** the action's id and title, then its
   Purpose verbatim. Profile and Context are not shown: the owner directed
   that the runtime keep them internal.
4. **How to work this action** (written for the card): read the always-on
   rules; follow the procedure step by step, checking the rules and facts
   each step references; write each entry under its template, with the
   header as `record-header` says; finish by naming the route the
   procedure selects and what its commit would carry, then stop.

   Then **How to read a step** (added after the owner's round-2 card
   review): each step type the procedure uses (observe, judge, review,
   act) and each field it uses (`Ref`, helpers, `Of`, `Against`,
   `Produces`, `Mutates`, `Options`, `Stop`, `Ask`, `Blocked if`), with
   its meaning from schema §3, and §2 for helpers. Schema sentences that
   serve the agent are kept verbatim and marked as schema text; for
   example an act step "never commits", and a review step "has no Options
   and no Stop: it reports". Writer-only guidance is left out. A helper is
   explained as the command a step may run to read a selective fact; it is
   listed with that fact under Facts.
5. **Always-on rules:** one line each, saying what the rule covers and
   pointing to its full text in item 11. They cover:
   - the preamble topics `blocked-route`, `context-rules`, `record-header`
     and `open-items`;
   - the batching rule (schema §4's batching text);
   - every rule whose `Applies` field is `always` (`owner.requests` and
     `records.privacy` in the drafts);
   - the schema's default `findings` route (schema §6) and the "Batches
     and interruption" paragraph (schema §3), marked as taken from the
     schema because no drafted preamble topic carries them.

   A rule's line is its `Intent` field from `drafts/rules.md`, verbatim.
   The preamble topics and schema texts have no such field, so their lines
   are written for the card.
6. **Procedure:** the seven steps verbatim, in order, each with its type
   and label. Under each step, its rule, fact and helper ids only, as
   references to items 10 and 11. Stops, options, asks, `Produces`,
   `Mutates`, `Of`, `Against` and `Blocked if` lines are kept.
7. **Records and templates:** the action's Records lines, each followed by
   the full text of its template (intent, idea-ledger review, research
   report), verbatim including the templates' comment lines.
8. **Routes:** `pursue now` → `idea.research`; `route elsewhere` →
   `governance.routing`; and the defaults `blocked` → `review.dispose` and
   `findings` → `review.dispose`, with their `Decided by` lines.
9. **Notes:** the action's Notes, verbatim, less any sentences the owner
   dropped at the round-3 card stop (D4): paragraphs 2 and 4 are dropped,
   1 and 3 kept, confirmed at Plan Review round 10.
10. **Facts**, each with its definition and its value:
    - `idea.summary`, as the idea inventory: "No idea has an intent entry
      yet." Below that, under a heading that marks it as a stand-in, every
      active packet in `improvements/features/` with its title, its status
      (intent, sequence, changes: all none today) and the opening of its
      observation, the run's own idea marked as such. The owner directed
      this inventory shape. It gives `review-objective`'s overlap check
      something real to compare;
    - `project.inventory`, in two parts: active changes with task status
      (the clone's `openspec list` output) and specs (the clone's
      `openspec list --specs` output). A note written for the card says the
      specs part is for whether the objective concerns a capability the
      project already has, which agrees with step 3's verbatim text;
    - `project.context`: the clone's `openspec/config.yaml` context, pasted,
      or "none" if it has none;
    - `project.spec-text` (selective): its definition, and the helper
      command `node <absolute OpenSpec CLI path> show <spec-id> --type spec`
      for reading a spec in full. The executor checks this command in the
      clone before rendering.
11. **Rules in full,** each given exactly once: the preamble topics, the
    batching rule and the two schema texts, the always-apply rules, then
    every rule a step or the Notes cite (including `review.isolation`), in
    the order the procedure first cites them.

**Rendering choice: linked rules are pasted in full.** Four cited rules
are marked `linked` (`planning.minimum-sufficiency`,
`research.sources-and-depth`, `evidence.validate-relative-to-claim`,
`owner.authority`). Schema §2 and `renderAction` show such rules as a link
to their Kit source, which is a distillation reference the run agent could
not use. `runtime.md` § Materialization says rules are rendered in full.
The card follows `runtime.md` and pastes their Statements. The report
records the conflict for C1 (D7).

**Text written for the card.** Only these, besides headings and pasted
fact values:
- the opener (item 1) and the run block (item 2);
- the how-to section and the joining text of "How to read a step"
  (item 4);
- the always-on lines for the preamble topics and the two schema texts
  (item 5);
- the stand-in inventory lines (item 10) and the note on the specs part
  (item 10);
- the one-line headers that introduce sections (for example "Each rule is
  given once").

D7 lists each with the design owner it needs, because C1's and A4a's proofs
expect a renderer to reproduce this card from adopted text.

Automated Evidence 1 checks this list against the finished card.

### D3. Scratch clone with v1's entry points removed

1. `git clone` the canonical checkout (`~/Dev/openspec-governance-kit`,
   branch `main`) to `~/.cache/osgk-b1-run/`, then `git remote remove
   origin`.
2. In the clone, on a new local branch `b1-run`, remove v1's entry points
   and commit the removal there (the clone is throwaway): `AGENTS.md`,
   `.pi/`, `.agents/`, `.openspec-kit/`, `osgk`, `osgk.cmd`. Reason:
   `AGENTS.md` and the project extension `.pi/extensions/osgk.ts` are
   tracked. Left in place, v1 Governance would load into the run session,
   and the agent could fall back on v1's skills and standards. That would
   hide exactly the gaps B1 looks for. This matches the roadmap's test
   environment rule that v2 is installed and v1 is not.
3. In the same commit, remove text that would reveal the test or could
   stand in for the card: worked `idea.intent` examples, the B1 item and
   its pass criteria, and the drafts themselves. No card fact reads these.
   Remove:
   - `openspec-kit2/`;
   - `roadmaps/action-framework/`, `roadmaps/action-framework-conversion/`
     and `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/`;
   - `openspec/changes/archive/2026-10-28-runtime-git-pi-spike/` and
     `openspec/changes/archive/2026-10-28-bootstrap-openspec-kit2/`.

   Check: `grep -rl 'idea\.intent' . --exclude-dir=.git
   --exclude-dir=improvements` in the clone returns nothing. If main has
   gained other hits by Execute time, remove the folder holding each hit
   too, and record it. `improvements/` is excluded because it is the real
   idea list the card's facts read. At planning time its only hit is a
   passing mention in `improvements/features/domain-packs/improvement.md`,
   which names the action and reveals no expected behaviour. The executor
   records any hits under `improvements/` in `evidence.md` and keeps them.
4. Everything else stays, including `improvements/`, `openspec/specs/` and
   `openspec/config.yaml`, so the facts are real.
5. The clone's `HEAD` after steps 2–3 is the `base` value on the card.
6. **Limitation, recorded in the report:** the host-wide
   `~/.pi/agent/AGENTS.md` (host notes on Windows hosts and serving) still
   loads in every Pi session. Changing it is outside the approved effects.
   It carries no OSGK workflow text.
7. The clone is deleted after its outputs are copied (D6).

### D4. Owner card review before the run

Round 1 of this review led to the owner's layout (D1) and to Plan Review
round 3. The steps below apply to every round. At Plan Review round 10 the
owner approved `card.md` as it stands (sha256 `3ed3e34e…`) and the D5
launch command ("yes to both"); Execute records that as Human Acceptance 1
and goes to the run. A later card change reopens this review.

1. Execute writes `card.md` per D1–D2 and records Automated Evidence 1.
2. Execute stops and shows the owner:
   - the card's path and a short outline of its sections;
   - the exact launch command (D5), including provider, model and thinking;
   - any place where rendering needed a choice D2 does not settle;
   - the Notes choice (answered at round 3 and confirmed at Plan Review
     round 10; not asked again).
   The owner may read `card.md` directly. The kit's front end (`/drafts`,
   "Rendered" view) shows the same action for comparison.
3. On requested changes, Execute edits the card and asks again. A change to
   the card's source text (D1) is a change to what is tested. Execute
   records it in the report as an owner-directed deviation.
4. The owner's approval words go into `evidence.md` (Human Acceptance 1).
   That approval also covers the run session's launch prompt and model.
5. **Draft defects.** If rendering shows a defect in the draft action or a
   rule that would make the run meaningless (for example, a missing or
   contradictory step), Execute raises it at this stop. The owner chooses
   between running as drafted or stopping the change. Execute does not edit
   the drafts.

### D5. The run

1. **Launch:** `paseo run --provider pi --model claude-bridge/claude-opus-5-5
   --thinking medium --cwd ~/.cache/osgk-b1-run --title "B1 card run"
   --label osgk-change=runtime-hand-rendered-card-run -d "$(cat card.md)"`.
   The prompt is the approved card, unchanged. If the card is larger than
   120 KB it may not pass as one argument, so Execute raises this at the D4
   stop before launch.
2. **Owner in the loop:** the owner talks to the run agent directly in
   Paseo. The executor sends the run agent nothing and waits for the owner
   to say the run has ended. A run ends when the agent has taken a route or
   the owner stops it.
3. **The idea:** the owner develops the compaction objective with the agent.
   The objective is the owner's, and the plan does not fix its content.
4. **One run.** A run that goes wrong in substance is a result, not a reason
   to rerun. One relaunch is allowed only for an infrastructure failure
   before the agent's first step (a launch error). A second, corrected run
   happens only if the owner stops the first because of a card defect,
   approves a corrected card (D4 again) and asks for it. Both runs are then
   reported.

### D6. Collect the outputs

1. Copy whatever the run wrote under `ideas/` in the clone into `run/` in
   this change folder, keeping file names. Record `git -C <clone> status
   --porcelain` to show what the run changed. Any change outside `ideas/`
   is an observation for the report.
2. Find the run's Pi session file (the file whose name ends in the session
   id `paseo inspect` reports, in Pi's session folder for the clone's cwd).
   It stays on the host as the full record of the run. Record its path in
   `evidence.md`. It is not committed.
   - Compare the session's first user message with the approved card
     (`sha256sum`, or a diff when they differ), and record the result
     (Automated Evidence 2).
   - Write `run/run-record.md`, a compact record of the run, following the
     testing standard's per-run record (`.openspec-kit/standards/testing-and-evidence.md`,
     "compact per-run record"). For each procedure step it gives: whether
     and where the agent did it; the decisive tool calls and file writes;
     each owner stop, with short quotes of the ask and the owner's answer;
     and every file the agent opened beyond the card's named inputs.
   - In the same record, a **compliance table**: one row for each step,
     stop, ask, write and review the card prescribes, giving the card's
     wording (short quote), what the agent did (with its turn), and a
     result: complied, partly or deviated. Each deviation says whether the
     card was unclear, missing something, or clear but not followed.
   - Keep quotes brief, write paths with `~`, and leave out credentials and
     personal data.
3. Stop and ask the owner the fifth criterion: was the run no worse than
   today's Change Initiate start, and why? Record their words in
   `evidence.md` (Human Acceptance 2). The report quotes them.
4. Archive the run's Paseo agent (`paseo archive <id>`), then delete the
   clone (Automated Evidence 4).

### D7. Report

`report.md` in this change folder has these sections:

1. **Verdicts.** Criteria 1, 2 and 4 are judged from the compliance table
   (D6 step 2), summarized with its deviations. For each of the five criteria in the proposal's Evidence
   and Acceptance Plan: pass or fail, the evidence, and a short reason
   quoting the run record where it matters.
2. **Renderer requirements for C1.** Each one comes from a failure, from
   material the agent needed and the card did not carry, from card content
   the agent did not use or that got in its way, or from a rendering choice
   D1 or D2 had to make. Each requirement states what C1 must do and the
   evidence behind it. The requirements known from planning are in
   section 5 under C1.
3. **Not tested by B1.**
   - **Re-entry (B2 case 2):** a routed correction reaching an idea that
     already has an intent entry, which the owner asked about at
     initiation. B1 runs with an empty open-items block only.
   - Route commits and header helpers (C2, C3).
   - The Context contingency's fresh planner.
   - Isolated review.
4. **Limitations.**
   - The draft text, not adopted text.
   - The scratch clone, not C3's test environment.
   - The host-wide `AGENTS.md` (D3 step 6).
   - The `idea.summary` stand-in (D2 item 10).
   - The material removed from the clone (D3 step 3), and every file the
     agent opened beyond the card's inputs (from `run/run-record.md`).
   - One idea, one run and one model.
   - The owner's knowledge of the plan, and that the owner co-designed
     the card's layout before judging Human Acceptance 2.
   - The drafted `renderAction` layout was not run; B1 ran the owner's
     layout (D1).
5. **Design questions for the conversion roadmap and other runtime
   items.** Each entry names its item, the owner's words and B1's
   evidence. The change writes no roadmap; Change Complete's roadmap
   reconciliation routes them. From planning:
   - **Conversion A3, then A4a:**
     - the preamble topics lack the bold paragraph lead-ins the rules use,
       and have no one-line summary field like the rules' `Intent`;
     - the "How to work this action" text needs a design source;
     - whether always-on rules and the preamble belong in `AGENTS.md`,
       loaded once, rather than on every card (untested in B1: the clone
       has no `AGENTS.md` by design);
     - the inventory traces each idea to its sequence and changes
       (`idea.summary`'s definition);
     - whether `idea.intent` compares the objective with specs, or reads
       specs only when one bears on the objective;
     - whether the action's Notes are agent-facing;
     - the default `findings` route and the open-line stop have no drafted
       preamble topic;
     - the schema has no agent-facing glossary of step types and fields,
       which "How to read a step" needed (D2 item 4);
     - whether an action should be served in a structured form, or with
       a schema excerpt, instead of rendered prose (the owner's round-2
       question; untested in B1).
   - **C1:** the card's layout: Profile and Context kept internal; a fixed
     how-to section and step legend; helpers shown with the facts they
     read; code fences that close; always-on rules summarized up front; step rules by
     reference; each rule rendered once; what the agent acts on above
     reference material; linked rules (D2).
   - **C2:** the header comes from the record writer and the agent writes
     only the body; the derived status of ideas, sequences and changes;
     whether a helper pre-fills an entry with its template's headings.
   - **C3:** what an action command pastes, and how content divides
     between the card and `AGENTS.md`.
   - **A6, then R:** the related-targets view that shows ideas and changes
     together.
   - **The card-only text** (D2, "Text written for the card"), each piece
     with the item that must give it a design source, and whether C1's and
     A4a's proof wording ("reproduces B1's card") must change.
6. **Observations.** Anything else C1, C2 or B2 should know.
7. **Phase 2: efficiency hypotheses.** Efficiency hypotheses drawn from
   the run and the card, ranked by expected saving against compliance
   risk. Each names the card change, the expected saving (bytes or
   tokens, from the card and the run's session file), the compliance risk
   from the table, and the test that would check it. The owner's examples
   are included: full rule text against thin references, facts on demand
   against fully provided, and always-on rules in `AGENTS.md`. Phase 2 is
   a separate follow-up change; Change Complete's roadmap reconciliation
   routes this section. Each hypothesis assumes the baseline complied; if
   the run shows material deviations, the section says which must be
   fixed first.

## Effect envelope

All effects run on this VPS, under the owner's account.

1. **Scratch clone.**
   - Kind: a throwaway test repository.
   - Target: `~/.cache/osgk-b1-run/`, cloned from the canonical checkout.
   - Limits:
     - no remote, and no push or fetch;
     - commits only on the clone's own local branch `b1-run`;
     - the canonical checkout and its refs are only read;
     - the folder is deleted at the end.
   - Recovery: may be deleted and re-cloned before the launch, up to three
     times.
   - Stop: if the path already exists with content this change did not
     create.
2. **Run session.**
   - Kind: one Paseo-launched Pi agent session with paid model calls
     (`claude-bridge/claude-opus-5-5`, medium thinking), cwd the scratch
     clone.
   - Limits:
     - one session;
     - a second only under D5 step 4;
     - the executor sends it no messages;
     - it is archived after the outputs are collected;
     - its Pi session file stays in Pi's default session folder for the
       clone's cwd.
   - Budget: the owner's conversation sets the length. As a guide, about
     two hours of wall-clock time.
   - Stop:
     - if the launch needs a Pi trust decision, a settings change or a
       different provider, stop and ask the owner;
     - if the run agent writes outside the clone, record it and tell the
       owner at once.
- **No other paid model calls** beyond the lifecycle sessions the kit
  routes (Execute, reviews).
- **No Windows host.**

## Risks / Trade-offs

- **The owner already knows the plan and the action.** → Their judgment of
  the run may be kinder than a new user's. The report records this as a
  limitation. The objective itself is still real.
- **A long card may fill the context or be skimmed.** → That is a result
  for C1 (length and order), not something to fix during the run.
- **The run agent may read repository material instead of using the
  card.** → D3 step 3 removes the drafts, the B1 item and worked examples
  from the clone. The run record lists every other file the agent opened.
  Reading material the card should have carried is a C1 requirement.
  Reading it without needing it is an observation.
- **The intent entry is a real objective for the compaction idea, but lives
  only in this change's `run/` folder.** → The packet stays active and
  unchanged. Reusing the entry later, for example as B2's starting record,
  is a later item's decision.
- **The run holds the owner's own words.** → Only the compact run record,
  with brief quotes, is committed (D6 step 2). The full session file stays
  on the host.

## Documentation Plan

| Target | Change | Task |
|---|---|---|
| `card.md` (this change) | New: the hand-rendered card, per D1–D2 | 1.3 |
| `run/` (this change) | New: the run's entries and `run-record.md` with its compliance table, per D6 | 3.1, 3.2 |
| `report.md` (this change) | New: the verdicts from the compliance account, the C1 requirements, what B1 does not test, the limitations and the phase 2 hypotheses, per D7 | 4.1 |
| `evidence.md` (this change) | New: the recorded evidence for Automated Evidence 1–4 and Human Acceptance 1–2 | 1.1, 1.2, 1.4, 1.5, 2.1, 2.2, 3.1–3.4, 4.2 |

No project documentation changes. The report reaches C1 and B2 through the
archived change. Roadmap follow-up belongs to Change Complete's roadmap
reconciliation.
