# Plan Review: lighter-design-tooling

Short names as in `design.md`: K is `openspec-kit2/`, F is `K/framework.md`,
S is `K/schema/action-schema.md`, CW is `K/docs/card-weight.md`, and C2 is
the change `build-ledger-layer`.

## Round 1 (2026-11-18)

### Preflight

- **Entry:** automatic, from Change Initiate, in the session that wrote the
  plan (Paseo agent `10b253d6-36de-4c62-9e02-bca2f4a53fa7`, marked as the
  change's planner, Fable 5.2 medium through `claude-bridge`). The owner
  gave no separate direction for this review. The model pairs the owner
  accepted are in `confirmed-meaning.md` and `model-roles.yaml`.
- **Placement:** branch `change/lighter-design-tooling`, worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/lighter-design-tooling`, Paseo
  workspace `wks_4d743a0102ac89fc`. The tree is clean and the branch is
  unpublished. Trusted base: `main` and `origin/main`, both at
  `2c949aa197755b79c05fa2b5c67ed7f45b0eb634`, which is the merge base. The
  plan was first committed as `f693f8e90`. This record is added to that
  working commit by amendment, which is safe: no one had relied on it.
- **Change Initiate's readiness result:** `ready`. The schema-reported
  artifacts were inspected (proposal, design and tasks done; specs
  skipped). The design holds one Documentation Plan and one Effect
  envelope, and the proposal holds one Evidence and Acceptance Plan with
  the labels Automated Evidence 1 to 14 and Human Acceptance 1 in order.
  No delta exists, and none applies (`skip_specs: true`). The task ledger
  has 29 tasks in 9 groups. Support records: `confirmed-meaning.md`,
  `design-text-drafts.md`, `live-comparison.md` and `model-roles.yaml`.
- **Plan readiness, checked again here:** `openspec status` reports
  `isPlanningComplete: true`, and the action context is repository-local.
  `openspec validate lighter-design-tooling --strict` is valid.
  `openspec instructions apply` reports 29 tasks, none complete, state
  `ready`. `skip_specs: true` holds: K is outside
  `.openspec-kit/distribution.txt`, no accepted requirement describes K's
  tools or text, and no delta file exists. Each task names a deliverable
  and a proof or an exact local reference, and the groups are named for
  results. Every sentence the change adds to the design text or a card is
  drafted in `design-text-drafts.md`, and every text sent to a test session
  is in `live-comparison.md`. Result: `ready`.
- **Same-context rewrite at Initiate:** the proposal, design, tasks and the
  two support documents were reread against the confirmed meaning before
  the checkpoint. Three points were corrected before the commit: the live
  runs' labels now follow the stable form (Automated Evidence 12 to 14);
  the count of `pasted` rules is 46, with one rule whose `Applies` value is
  outside the three; and the preflight prints enough rule text for a
  forced compaction to pass the card.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change
  lighter-design-tooling --target-ref origin/main --json` returned
  `passed`, with no paths, no detail and no whitespace findings (source
  `f693f8e90`, target `2c949aa19`).
- **Baseline checks (run by the presiding session):** from K,
  `check-framework.mjs` prints 41 `ok` lines and no failure, and
  `check-server.mjs` prints `0 problems`. W1's projection script on K at
  the base prints the static rule text at 47,749 bytes, as CW has it.
- **Overlap:** one other change is active, C2, on
  `change/build-ledger-layer`, stable after its Plan Review and in
  execution. It edits `K/bin/lib/framework.mjs` (one comment line) and F
  (eight lines) among the files this plan edits, and adds files under
  `K/bin/`. The owner holds this change's execution until C2 has merged
  into `main` (proposal, "The hold on execution"; tasks 1.1 to 1.3).
- **Decisions the planner made inside the confirmed meaning,** listed for
  this review in `confirmed-meaning.md`, "What the plan settled inside
  this meaning": scripted owner turns in the live runs; the owner's
  decision on rule delivery as a stop inside execution; the eight-run cap
  counting every paid session; the rename reaching one sentence of CW; and
  helper `rule` keeping its "Not built yet" paragraph. The design also
  states one divergence from the shared live-check rule: Pi runs with the
  bridge as its only extension, as A4b ran it (design D9).
- **Coverage and rigor:** round 1 of the current count; coverage `new` (no
  earlier review baseline). Factors:
  - Scope: tools in K (parser, checker, renderer, three new modules),
    three bounded edits to non-normative design text, and one live
    comparison with up to eight paid sessions.
  - Risk: C3's first live run and every later card are rendered and
    checked by these tools; the owner decides on rule delivery from the
    comparison, so a flaw in its protocol would mislead that decision.
  - Complexity: eleven decisions; the protocol freezes cards, run blocks,
    an owner script and 42 scoring rows.
  - Uncertainty: C2 merges before execution and moves the text; no run
    has yet resumed work after a compaction with rules missing; one run
    per option.
  - Reversibility: the code and text are fully reversible by revert; paid
    runs are spent once.
  - Invalidated claims: none; this is the first review.
  - Alternatives: the comparison's shape, the adapter check's reference
    rule and the place of the owner's decision each have credible
    alternatives.

  Rigor: **Deep**, because the decisions interact, the comparison's design
  has several credible forms and its result bears on an owner decision.
  Stage 1 is isolated, as the rule for an automatic first review at Deep
  rigor requires, through the `stage-1-plan-review` role (Opus 5.5 `high`,
  from this change's `model-roles.yaml`).
