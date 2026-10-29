# Card efficiency, phase 2 (runtime item B1b)

## Why

B1's hand-rendered card worked: 17 of 20 compliance rows complied, and the
owner judged the run no worse than today's Change Initiate start. But the
card is 81,204 bytes, and 60% of that is "Rules in full". The run also had
two owner stops where the owner wanted one. C1 cannot settle the card
layout until we know which cuts keep compliance. B1's report section 7
ranks six hypotheses (H1 to H6), each with a test. This change runs those
tests.

## What Changes

- **A fixed baseline card** (`cards/baseline.md` in this change folder): B1's
  approved card with two fixes, for compliance row 3 (reading a spec's full
  text) and row 15 (the research template's `outcome` line). Design D1.
- **Six single-hypothesis cards** (`cards/h1.md`, `h6.md`, `h3.md`, `h5.md`,
  `h4.md`, `h2.md`). Each is the baseline plus one change, never stacked on
  another hypothesis. Design D2.
- **Six reruns, one per hypothesis, in the order H1, H6, H3, H5, H4, H2.**
  Each is a fresh Pi session on Opus 5.5 at medium thinking, B1's model,
  launched through Paseo in a throwaway clone at `~/.cache/osgk-b1b-run/`.
  The owner develops the same compaction idea with the agent each time.
- **One combined run** on `cards/combined.md`: the baseline plus every
  hypothesis that passed alone.
- **An owner answer sheet** (`answer-sheet.md`): the owner's B1 answers on
  one page, so the reruns stay comparable and take less of the owner's
  time. The owner still answers live.
- **A report** (`report.md`): a pass, fail or not-testable verdict for each
  hypothesis, with its rerun's compliance table compared row by row with
  B1's 20 rows and the card's size in bytes; then the combined card and its
  result. A part that fails keeps B1's layout.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`. The change adds cards, run outputs and a report
in this change folder only. No kit workflow, runtime, installation or
release behaviour changes, and nothing under `.openspec-kit/`,
`.agents/skills/`, `openspec/specs/`, `openspec-kit2/` or `roadmaps/` is
edited. No accepted requirement covers the cards or the drafts they come
from, so no accepted owner is affected.

## Impact

- **Repository:** this change folder only: `proposal.md`, `design.md`,
  `tasks.md`, `answer-sheet.md`, `cards/` (with `cards/setup/`), `runs/`, `evidence.md`,
  `report.md`, and review records later.
- **Release payload:** unchanged.
- **Host (VPS), approved with the plan:**
  1. Create, reset between runs, and finally delete `~/.cache/osgk-b1b-run/`.
  2. Up to 7 paid run sessions through Paseo/Pi on
     `claude-bridge/claude-opus-5-5`, medium thinking, plus at most one
     relaunch per run for a launch failure before the agent's first step.
     Each is archived after its outputs are collected, with any Paseo
     workspace created for the clone. Pi session files stay on the host.
  3. The lifecycle sessions the kit routes (execution, reviews).
- **No Windows host is used.**

## Origin and roadmap trace

- **Roadmap:** `roadmaps/action-framework/roadmap.md`, item **B1b. Card
  efficiency (phase 2)**, status Proposed, read at `main` `3aa1ca40`.
  Dependency B1 is done (archived
  `2026-10-28-runtime-hand-rendered-card-run`). B1b may run alongside B3,
  which is done. Only this roadmap applies. B1b gates C1's card layout, and
  its H3 result feeds C3's split between the card and `AGENTS.md`.
- **Inputs:** B1's `report.md` sections 2 and 5 to 7, `evidence.md` 3.4,
  `card.md` and `run/run-record.md`; `roadmaps/action-framework/b1-design-inputs.md`.
- **Owner direction (Pi session `01a1852b`, 2026-10-29):**
  - "Ok go": start B1b with Opus 5.5 at low thinking as the planner.
  - The owner's launch instruction set the scope as B1b states it, kept the
    run agent on B1's model (Opus 5.5, medium) for comparability, and asked
    for a simpler plan to be compared and for the protected meaning to be
    shown before any write.
  - The planner presented the protected meaning with a recommended 7-run
    plan (row 3 and 15 fixes built into the baseline and checked in every
    run, starting with H1) against the literal 8-run plan (a separate fix
    run first), and recommended an owner answer sheet. The owner answered
    "Approve", taken as accepting both recommendations.
  - The owner approved the launch of this planning session.
- **Divergence from the B1b text, confirmed with the plan:** step 1 (fix rows
  3 and 15) has no run of its own. The fixes are in the baseline card, and
  rows 3 and 15 are scored in every run; the H1 run is the first check.
- **Reading of the B1b text, from Plan Review round 1:** H5 is tested as
  report §7's test states it, "Run without the legend". The how-to stays,
  so the roadmap's "shorter how-to" part is not tested (design D2).
- **Authorized sequence:** plan here → Plan Review → Change Execute (cards,
  answer sheet, an owner stop before each run, the seven runs, the report
  and the host effects) → Change Review → Change Complete.
- **Overlap:** no other active change in `openspec/changes/`, and no other
  `card-efficiency` branch.
- **Improvement packet scan** (`improvements/features/`, 2026-10-29):
  - `optimize-harness-context-compaction` is the run's idea, as in B1. The
    runs read it as input; entries are written only in the clone and copied
    under `runs/`. No disposition; the packet stays active and unchanged.
  - `add-bounded-cheap-classifier`, `cross-platform-line-endings` and
    `domain-packs` are unrelated, listed on the card only as existing ideas.

## Smallest sufficient change

- **Outcome baseline:** a verdict for each of H1 to H6 from its own run,
  compared with B1, and one combined result. Anything less does not answer
  B1b.
- **Plan baselines compared:**
  - *Literal plan:* 8 runs (a fix run, six singles, a combined run), and a
    failed combined run is diagnosed part by part.
  - *Chosen plan:* 7 runs. The fix run would only re-measure B1, while rows
    3 and 15 are scored in every run anyway. A failed combined run is
    reported, and diagnosing it is left to a later change.
- **Retained complexity, with reasons:**
  - one run per hypothesis: B1b requires it, so each result traces to one
    cause;
  - B1's model and the same idea: keeps the runs comparable with B1;
  - an owner stop before each run: each run costs money, and the card it
    tests is the thing being judged;
  - the answer sheet: cuts owner time and keeps answers steady across runs.
- **Left out:** H7; any renderer, record helper, script in the kit or kit
  test; roadmap, spec and `openspec-kit2/` edits; re-entry testing (B2);
  Windows hosts.

## Non-goals

- Building the renderer or choosing C1's layout. The report gives results;
  C1 decides.
- Pursuing the compaction idea beyond `idea.intent`'s route.
- Fixing the drafts. Card fixes stay on the cards (design D1).

## Evidence and Acceptance Plan

Evidence goes in `evidence.md`; verdicts in `report.md`.

- **Automated Evidence 1: each card is the baseline plus one stated
  change.** For each card, its diff against the baseline version it was
  built from shows only the edits design D2 lists for that hypothesis,
  including its pointer edits. The baseline's diff against B1's `card.md`
  shows only the D1 fixes, or for a revised baseline the revision shown to
  the owner (design D1). The combined card's diff matches design D7's
  composition. Run-block lines are ignored. Every code fence closes.
  Record each card's size in bytes and `sha256sum`.
- **Automated Evidence 2: each run is isolated and runs the approved card.**
  Before each launch: the clone has no remote, no v1 entry points, none of
  the D3 removed paths, and the D3 greps print nothing; the clone is at the
  run's setup commit with a clean status. After the run: the session's cwd
  is the clone and its first user message equals the approved per-run card
  `runs/<h>/card.md` (`sha256sum`).
- **Automated Evidence 3: entries follow their templates.** Each run's
  entries match their card's templates, header lines then headings, in
  order.
- **Automated Evidence 4: hygiene.** `openspec validate
  runtime-card-efficiency --strict` passes; `git diff --check` is clean;
  `git diff 3aa1ca40 --stat` lists only this change folder; the clone is
  gone; every run agent is archived.
- **Per-run compliance (`runs/<h>/run-record.md`):** B1's 20-row compliance
  table, scored for the run, each row compared with B1's result, plus any
  new row the hypothesis needs (design D5). Rows 3 and 15 are the fix
  check.
- **Hypothesis verdicts (in `report.md`):** pass, fail or not testable, by
  the test in B1's report section 7 (design D6), with the row comparison and
  the card's bytes against the baseline.
- **Human Acceptance 1, before each run:** the owner approves the card's
  diff against the baseline and the launch command. Words recorded.
- **Human Acceptance 2, after each run:** the owner's end-of-run words,
  recorded. For H1, the owner also says whether the stops matched their
  approval principle.
- **Human Acceptance 3, at Change Review:** the owner confirms the verdicts
  and the combined card are clear enough for C1 to act on.
- **Agent-behaviour surfaces:** none in the kit changed. The cards are
  experiment inputs in this change folder; the runs are the live behaviour
  check.
- **Tests:** no kit tests. The runs are one-off experiments.

## Documentation Plan

- `report.md` in this change folder is the only reader-facing output. It
  follows the documentation writing rules.
- No project documentation, roadmap or spec is written. The results reach
  C1, C3 and the conversion roadmap through Change Complete's roadmap
  reconciliation.
