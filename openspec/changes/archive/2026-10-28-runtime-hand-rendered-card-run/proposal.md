# Hand-rendered card run (runtime item B1)

## Why

C1, the renderer, will produce a "card" for each action: the text that an
action command shows its agent. Before C1 is built, the roadmap asks whether
a card alone gives an agent enough to run an action properly. If it does not,
the gaps become requirements for C1 before it starts. B1 answers this with
one real run of `idea.intent` from a card put together by hand.

The owner set a phased approach at Plan Review round 10. This change is
phase 1: a baseline run on the approved card, judged on compliance, that
is, whether the agent does what the card says, step by step. Phase 2, in a
separate later change, tests ways to make cards more efficient without
losing that compliance.

## What Changes

- **A hand-rendered card** (`card.md` in this change folder) for the drafted
  `idea.intent` action. It holds what an action command would paste:
  - the action and its procedure;
  - the full text of every rule the action cites;
  - the facts the action reads in its first step;
  - the open-items block, which is empty for a first run and says so;
  - the record templates for the entries the action writes.

  Design D2 lists the exact contents.
- **An owner review of the card before the run.** Execute renders the card
  and stops. The run starts only after the owner approves the card and the
  run session's launch prompt.
- **One live run** in a fresh Pi session (launched through Paseo), working in
  a throwaway clone of the kit at `~/.cache/osgk-b1-run/` with v1's entry
  points removed. The real idea is the active improvement packet
  `optimize-harness-context-compaction`. The owner takes part as the owner:
  they develop the objective with the agent, then give or withhold approval
  at the card's stop.
- **The run's outputs** copied into `run/` in this change folder: the intent
  entry, the review entry, any supplied-evidence report, and a compact run
  record. The full Pi session file stays on the host.
- **A report** (`report.md`) with one verdict per B1 pass criterion, a
  compliance account of the run (each step, stop, ask, write and review
  against the card's wording, with every deviation), and a phase 2 section:
  efficiency hypotheses, ranked, each with the test that would check it
  without breaking compliance. Every gap
  it finds is written as a renderer requirement for C1. It also states that
  B1 does not test re-entry, that is, a routed correction reaching an idea
  that already has an intent entry. That case belongs to B2 (case 2).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`. The change adds a card, run outputs and a report
in this change folder only. No kit workflow, runtime, installation or
release behaviour changes. Nothing under `.openspec-kit/`, `.agents/skills/`,
`openspec/specs/`, `openspec-kit2/` or `roadmaps/` is edited. No accepted
requirement covers B1 or the drafts it reads, so no accepted owner is
affected.

## Impact

- **Repository:** this change folder only (`proposal.md`, `design.md`,
  `tasks.md`, `card.md`, `run/`, `report.md`, `evidence.md`, and
  `plan-review.md` later).
- **Release payload:** unchanged.
- **Host (VPS), approved with the plan:**
  1. Create and later delete `~/.cache/osgk-b1-run/`.
  2. Run one fresh Paseo/Pi session for the run, and archive it afterwards.
     Its Pi session file stays in Pi's session folder.
  3. Make model calls only in that session.
- **No Windows host is used.**

## Origin and roadmap trace

- **Roadmap:** `roadmaps/action-framework/roadmap.md`, item **B1.
  Hand-rendered card run** (status Proposed), read at checkpoint `84d9fe35`.
  Dependency: conversion A5, which is done (archived change
  `2026-10-28-bootstrap-openspec-kit2`). A4a (adopting the drafts) is still
  Proposed, so B1 runs on `idea.intent` as drafted, which the item allows.
- **Owner direction (Pi session `01a18285`, 2026-10-28):**
  - Told that B1 was the next runtime item, the owner said: "ok please
    initiate this item."
  - The agent then presented the plan: a hand-rendered card, a fresh-session
    run in a scratch clone, outputs under `run/`, a report, two divergences
    from the B1 text, the host effects, and the model choice. It asked which
    real idea to use and recommended `optimize-harness-context-compaction`.
  - The owner answered: "that works for me. i woud like to review how hte
    card is rendered. when are we going to test how the agent deals with
    findings/feedback routed to an idea w existing intent record...."
  - From this, the plan takes three things: the confirmed plan; the
    recommended idea; and an owner review of the rendered card before the
    run. The owner's question is answered by B2 case 2 (a routed
    correction), and the report records that B1 leaves it untested.
  - The owner approved the launch of this planning session on
    `claude-bridge/claude-opus-5-5` at medium thinking.
- **Divergences from the B1 text, confirmed with the plan:**
  - **Scratch clone instead of the test environment.** The roadmap's
    principle puts live v2 runs in a dedicated test checkout. That checkout
    is C3's to build. As B3 did, the run uses a throwaway clone with the
    same separation: outside the kit's checkout, no remote, v1's governed
    work untouched. v1's entry points are removed from the clone so that v1
    governance does not load into the run. So is text that reveals the test
    or could stand in for the card, such as the drafts and worked examples
    (design D3).
  - **The draft text.** B1 runs on the drafted `idea.intent` because A4a has
    not adopted it yet.
- **Models:** Opus 5.5 (`claude-bridge/claude-opus-5-5`) at medium thinking
  for planning, Plan Review stage 1 and the run session. The Execute
  session's model follows the kit's model roles at launch.
- **Authorized sequence:** plan here → Plan Review → Change Execute (render
  the card, owner card review, the run with the owner, the report and the
  host effects) → Change Review → Change Complete.
- **Plan Review rounds 7–10 (owner, 2026-10-28):** the owner widened B1 to
  an A/B format comparison (rounds 7–9), then asked whether the difference
  mattered and redirected to phases (round 10, words in `plan-review.md`):
  phase 1 is this change's live run on the existing card, evaluated for
  compliance; phase 2, efficiency tests such as full against thin rule
  references, facts on demand against fully provided, and always-on rules
  in `AGENTS.md`, is a separate follow-up change. The owner's "yes to both"
  confirmed that placement and approved the card and launch command.
- **Overlap:** no other active change in `openspec/changes/`.
- **Improvement packet scan** (`improvements/features/`, 2026-10-28):
  - `optimize-harness-context-compaction` is the run's real idea. The run
    reads it as input, and the intent entry is written only in the scratch
    clone and copied under `run/`. This change does not plan, adopt or
    reconcile the packet's substance. The packet stays active and
    unchanged, and no disposition is made.
  - `add-bounded-cheap-classifier`, `cross-platform-line-endings` and
    `domain-packs` are unrelated. They are listed on the card only as
    existing ideas, for the overlap check (design D2).

## Smallest sufficient change

- **Outcome baseline:** one real run judged against B1's five criteria, with
  each gap named as a C1 requirement. Anything less does not answer B1.
- **Plan baseline:** a card file, one run and a report.
- **Retained above that baseline:**
  - **A fresh session in a clone stripped of v1's entry points.** Without it,
    the run would draw on this conversation's context or on v1 governance,
    and would not test the card on its own.
  - **The owner's card review.** The owner asked for it, and it lets a card
    defect be fixed before the run instead of failing it.
  - **A compact run record.** Two criteria, "steps in order" and "stopped
    where the card says", can only be judged from the run itself. The
    record quotes the decisive passages, and the full session file stays on
    the host.
- **Left out:**
  - scripts, helpers and kit tests;
  - specification changes;
  - roadmap writes;
  - commits to an `ideas` branch, which is C2's storage;
  - anything under `.openspec-kit/` or `openspec-kit2/`;
  - re-entry and correction cases (B2).

## Non-goals

- Building or specifying the renderer. The report gives C1 requirements and
  makes no design decision.
- Pursuing the compaction idea beyond its intent. The run ends at
  `idea.intent`'s route. No research, change or implementation follows from
  it, and the packet itself is not changed.
- Testing re-entry, corrections or `review.dispose` routing (B2, C6).
- Any change to the kit's behaviour, its release payload, the drafts or
  `openspec-kit2/`.

## Evidence and Acceptance Plan

Evidence is recorded in `evidence.md` in this change folder. The verdicts
are in `report.md`.

- **Automated Evidence 1: the card is complete.** `card.md` holds every item
  in design D2's contents list, in D2's order. Check: each rule cited in the
  procedure or Notes, each `Applies: always` rule, each preamble topic, each
  fact and each template has its full text on the card exactly once, with
  nothing left as a bare link; every id a step references resolves to a
  full text on the card; each always-on rule line for a drafted rule equals
  that rule's `Intent` text; every code fence closes with a matching
  fence; and the text written for the card is only what D2 lists. The executor records the checklist in `evidence.md`.
- **Automated Evidence 2: the run is isolated.** Before the launch, the clone
  has no remote, no `AGENTS.md`, no `.pi/` and no `.agents/` folder,
  `.openspec-kit/` is absent, and `grep -rl 'idea\.intent'` finds nothing
  outside `improvements/` (design D3). The session's cwd is the clone, and its first user message
  equals the approved card. Check: the clone listing, the grep result, the
  Paseo launch output and the first-message comparison in `evidence.md`.
- **Automated Evidence 3: the outputs follow their templates.** Each entry
  copied under `run/` has every header line and every heading its template
  in D2 names, in order. Check: compare each entry with its template line
  by line, and record the result in `evidence.md`.
- **Automated Evidence 4: hygiene.**
  - `openspec validate runtime-hand-rendered-card-run --strict` passes.
  - `git diff --check` is clean.
  - `git diff 84d9fe35 --stat` lists only paths in this change folder.
  - `~/.cache/osgk-b1-run/` no longer exists.
  - The run's Paseo agent is archived.
- **Human Acceptance 1: the card is fit to run.** At the card-review stop,
  the owner reads `card.md` and the launch prompt and approves them, or asks
  for changes. The executor records the owner's words in `evidence.md`.
- **Human Acceptance 2: no worse than today.** After the run, the owner says
  whether the run was no worse than today's Change Initiate start. This is
  B1's fifth pass criterion. The executor asks this at a stop, records the
  owner's words in `evidence.md`, and quotes them in `report.md`.
- **Human Acceptance 3: the verdicts are usable.** At Change Review, the
  owner reads `report.md` and confirms that each verdict, its evidence,
  each C1 requirement and each phase 2 hypothesis are clear enough to act
  on.
- **Report verdicts (from the run record and outputs, in `report.md`):**
  1. the agent followed the steps in order;
  2. it stopped for the owner's approval where the card says;
  3. the intent entry matches the template (Automated Evidence 3) and the
     objective the owner approved;
  4. the review step checked that entry;
  5. the owner's judgment (Human Acceptance 2).

  Verdicts 1, 2 and 4 rest on a compliance account in `report.md`: for each
  step, stop, ask, write and review the card prescribes, what the card says,
  what the agent did, and whether that complies, with every deviation
  listed. The report also records material the agent needed and the card
  did not carry, and steps it skipped or merged. Each becomes a C1
  requirement.
- **Phase 2 hypotheses (in `report.md`):** efficiency hypotheses, ranked,
  each naming the card change, the expected saving, the compliance risk and
  the test that would check it. Human Acceptance 3 covers their
  usability.
- **Agent-behaviour surfaces:** none changed. The card is an experiment
  input in this change folder. It is not an instruction surface of the kit.
- **Tests:** no kit tests. The run is a one-off experiment.
