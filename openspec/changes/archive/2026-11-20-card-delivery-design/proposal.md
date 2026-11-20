# Proposal: card delivery after C3b's runs (item W3)

Short names as in [`design.md`](design.md): **K** is `openspec-kit2/`,
**T** is the test environment `~/Dev/paseo-remote-exec-v2`, **C3b** is the
archived change `openspec/changes/archive/2026-11-19-planning-action-commands/`
and **R** is this change's run folder `~/.cache/osgk-work/w3-live/`.

## Why

C3b's runs showed that the agent's first `./osgk` call in every session
was piped into `head` before the agent had seen any output. Cards
reached the sessions whole in C3b's second batch only because the
command refused each cut call: there were eleven refusals, each followed
by a plain rerun. With their rules, the cards are 80 to 108 KB, so each
card also needs two or three calls.

What the evidence already shows:

- **Size does not cause cutting.** The 93 KB first card was read most
  completely; the 27 to 44 KB cards after it were cut hardest. A "run
  plainly" line inside the output held for about two calls
  (`C3b/follow-up-idea-smaller-cards.md`).
- **A standing instruction has not been tried.** It is the only
  instruction that can reach the first call.
- **Rules by name** ran once in W2: compliance was the same at half the
  cost, and the agent fetched one rule over three cards.
- **Rules loaded by the harness** have two unknowns: whether a 30 to 94
  KB message passes the bridge whole, and which Claude Code mechanism
  would carry it. Claude Code's hooks are documented as capped at 10,000
  characters (`~/.cache/osgk-work/c3b-research/report.md`, F4).
- **An outline, then one step at a time** has no evidence either way,
  and needs the most building.

Sb, C4, C5 and C6 each build commands that print cards. The delivery
they build on is settled here first.

## Origin and roadmap trace

- **Roadmap:** `roadmaps/action-framework/roadmap.md`, item **W3, "Card
  delivery after C3b's runs"**. Summarised below; the roadmap's own text
  governs. This change does not edit the roadmap.
  - **Arms named by the item:** a standing instruction ("tested with the
    refusal and without it"); rules by name; an outline, then one step at
    a time; rules loaded once by the harness and reloaded only when
    needed. This plan does not run the standing instruction without the
    refusal ("Confirmed meaning", item 3).
  - **Outcome:** one design for delivering a card and its rules is chosen
    from live-run results and built into the four planning commands.
    Afterwards a card reaches the agent whole without relying on the
    refusal of a cut call. The four designs are compared, which may be
    combined. The owner chooses from the results, and the choice is
    drafted as a change to the design text before it is built. The item
    also decides whether reprinting lost rules after a compaction is
    kept, and settles gap G16.
  - **Primary real-use proof:** in T, with the chosen design, a real idea
    runs from `idea.intent` to `change.propose` as in C3b's proof. Every
    card reaches the session whole on its first delivery, and no first
    call is cut. The comparison's runs are kept with their counts.
- **Dependencies:** C3b (archived 2026-11-19); W1 and W2 for the delivery
  design and the renderer (archived).
- **Owner direction on the item** (roadmap, near "W3, before Sb"): the
  design must be portable to Pi and Claude Code; rules are "loaded once
  and then reloaded only when needed"; the outline-then-steps design is
  the owner's idea.
- **Predecessor evidence used:** C3b's `live-check.md` (sections 5a, 8
  and 9), `scores-2.md`, `design-gaps.md` (G16), `follow-up-idea-smaller-cards.md`
  and `follow-up-idea-managed-rule-context.md`; C3b's run records in
  `~/.cache/osgk-work/c3b-live/` (a-3 and a-4 are the baseline, read only);
  the research in `~/.cache/osgk-work/c3b-research/` (`options-and-measurements.md`,
  `assessment-return.md`, `report.md`). The scoring sheet in
  `openspec/changes/archive/2026-11-18-lighter-design-tooling/live-comparison.md`,
  section 9, is the model for the conduct rows. The reuse of a-3 and a-4
  is bounded in `live-check.md`, sections 1 and 12.
- **Improvement packets scanned** (`improvements/`, 2026-11-19):
  `features/live-check-design-lessons` was read as guidance for the live
  protocol and is left unchanged (owner, "Boundaries"). No packet is a
  source of this plan's scope, and none is dispositioned or changed.

## Confirmed meaning

The owner confirmed this meaning on 2026-11-19 in the planner session
(Pi session 01a1f586), with "ok then continue w opus. approve.":

1. **Name:** `card-delivery-design`.
2. **Structure:** one change. The owner's choice is a planned stop, and a
   Change Update carries the design text and the remaining build tasks.
3. **Refusal:** on in every arm. There is no arm without the refusal.
   The owner's "approve" answered the decision as presented: "Refusal:
   on in every arm, dropping the 'without it' arm (recommended), or keep
   that arm for two more sessions." This waives the roadmap's "tested
   with the refusal and without it" for this change; Change Complete
   reconciles the roadmap item with the result.
4. **Arms:** four, each with the standing line in the static rule block
   of `AGENTS.md`. Arm 4 is probed before it is built.
5. **Baseline:** C3b's runs a-3 and a-4, reused with their limits
   stated.
6. **Envelope:** at most 24 test sessions (22 until the no-kit arm was
   approved) on `claude-bridge/claude-opus-5-5`
   at `low`, and at most 3 scoring sessions (2 until blind quality
   scoring was approved).
7. **Execution** starts automatically after a stable Plan Review.
8. **Model pairs** (in `model-roles.yaml` of this change; all through
   `claude-bridge`):

   | Session | Pair |
   |---|---|
   | Planner | Opus 5.5 medium |
   | Plan Review, isolated first stage | Fable 5.2 medium |
   | Change Review, isolated first stage | Opus 5.5 medium |
   | Executor | Sonnet 5.5 medium, escalating to Opus 5.5 low |
   | Completer | Sonnet 5.5 medium |
   | Scoring, assessment and recommendation (up to 2) | Fable 5.2 medium |
   | Test sessions (up to 24) | Opus 5.5 low |

9. **A stop after arms 1 and 2** (owner, at Plan Review round 2:
   "approve 1 and 2."): their counts go to the owner before arms 3 and 4
   are built (design D9a). A second stop after arm 4 (owner: "can make
   sure the agent stops after arm 4."), before arms 5 and 6 and scoring.
10. **The current kit's runs** (owner, after arms 1 and 2: "could we
    also add a comparative run of the kurrent kit with the same
    prompts?", then "approve." to the planner's proposal): two runs of
    v1 as on `main` today in a new clone V, with brief A, plus one setup
    session, before scoring; scored in the same session (design D11).
    V's clone and Paseo workspace are approved with it. Then a sixth
    arm, no kit at all ("Can we run a sixth arm with NOKIT at all. just
    project agents.md.", then "agree."), with the opening request
    without the v2 command and the cap raised to 24. Arms 5 and 6 are
    research, not input to this change's decision: "they are an
    opportunity to gather comparative data/research that we can use to
    assess the overall effectiveness of the new framework" (design D11).
11. **Scoring:** Fable 5.2 scores the runs and writes the assessment and
   recommendation. The owner receives the assessment as written; the
   planner adds only its own disagreements, marked as its own. The
   conduct rows are fixed in the plan before any run. The quality of
   the outputs is scored blind by a third session (owner: "should it be
   a blind review?", then "apprvoe"; design D12), and set beside cost
   in the assessment.
12. **The owner's choice** (2026-11-20, "Approve", to the five
    decisions of design D13): parts with the standing line and the
    refusal; the other modes and the setting removed; reprinting after
    a compaction kept and tested by `fc-1`; the final proof's bar on
    delivery calls only; `record-header`, the single-change route and
    rule summaries left for follow-ups.

**Against the smallest complete plan** (as confirmed):

- *Removed:* the arm "standing instruction without the refusal". With the
  refusal on, each attempted cut is counted as a refusal, so one arm
  measures the same thing, and the first batch already showed what a cut
  card does to a run. This departs from the roadmap's wording "tested
  with the refusal and without it", and saves two sessions.
- *Removed:* new test apparatus. C3b's is adapted; one counting script is
  added.
- *Kept:* all four arms, although arms 3 and 4 cost the most. The roadmap
  names each, and two are the owner's ideas.
- *Kept:* one change rather than two. A split would need a roadmap update
  now and a second initiation later.

## What Changes

**For the comparison:**

- The four planning commands get a delivery mode read from one setting
  file in the git directory of the repository they run in. The modes
  are `parts` (as built), `by-name`, `steps` and `harness` (design D1,
  D4 to D6). With no setting file, cards are delivered in parts as
  built.
- In every mode, including with no setting file, one standing line is
  added to the static rule block that `agents-block.mjs` writes (D2),
  and `osgk rule` refuses a cut call as the action calls do (D3). The
  Change Update keeps or removes each.
- The arm-4 probe and the Claude Code mechanism come before arm 4 is
  built (D7).
- C3b's live-check apparatus is adapted, and one counting script is
  added (D8, `live-check.md` section 4).
- The live comparison runs: up to eight counted runs, then scoring,
  assessment and recommendation by Fable 5.2 (`live-check.md`).

**After the owner's choice (by Change Update, D9 and D13):** parts is
kept with the standing line and the refusal; the mode setting and the
`by-name`, `steps` and `harness` modes are removed, and the kit's
extension stores only, as before; checkers and tests are adapted; the
design text drafted in D13 is written; reprinting after a compaction is
kept and G16 is settled as a limit of the route check; and the final
proof runs (`live-check.md` section 11a).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`: K is non-normative and outside the release
payload (design, "Specification impact").

## Boundaries and non-goals

- The four planning commands only (`idea.intent`, `idea.research`,
  `idea.propose-sequence`, `change.propose`), plus `osgk rule` and the
  static rule block, which they rely on.
- The refusal stays as a backstop unless the runs show it is not needed.
- No Claude Code adapter and no run on Claude Code. No design that works
  only on Pi is adopted unless its Claude Code mechanism is named from
  that harness's documented limits.
- No roadmap writes. No improvement-packet writes.
- No Windows host. No push beyond the repository's `balanced` policy at
  completion.
- No change to v1 (`.openspec-kit/`, `.agents/skills/osgk-*/`) or to
  `openspec/specs/`.
- The design text is not edited before the owner's choice.

## Impact

- **Code (K):** `bin/lib/delivery.mjs`, `bin/lib/render.mjs`,
  `bin/action.mjs` (including its usage line), `bin/lib/action-start.mjs`,
  `bin/rule.mjs`, `bin/lib/given.mjs`, `bin/agents-block.mjs`, a new
  `bin/lib/delivery-mode.mjs`, and `bin/check-actions.mjs` for tests;
  for arm 4 only, `pi/session-store.js`, `bin/lib/given.mjs` and
  `bin/check-session.mjs`, returned to their base content after the
  choice (D13).
  Other files only where a task names them.
- **K documentation:** `README.md` (the comparison modes, then the chosen
  design); `docs/test-environment.md` ("Known faults", at cleanup).
- **Design text (K), after the choice:** `schema/action-schema.md` §8b,
  `docs/card-weight.md`, `framework.md` (Definitions of the four actions
  and `rule`) and `docs/harness-adapters.md`.
- **Change folder:** `plan-review.md`, `live-check.md`,
  `live-check/apparatus/` (including `same-outputs.mjs`),
  `live-check/baseline-outputs/`, `sittings/score-comparison.md` and the
  final proof's sitting file, `live-check/scores.md`,
  `live-check/assessment.md`, `live-check/scores-final.md`,
  `evidence.md`.
- **Outside the repository:** T and its Paseo project; R. C3b's run
  records are read only.
- **Dependent items:** Sb, C4, C5 and C6 build on the chosen design.

## Evidence and Acceptance Plan

Results go in `evidence.md` in this folder, under the labels below. K's
checks live in `K/bin/check-actions.mjs`; no file is added under
`tests/`. The apparatus under `live-check/apparatus/` belongs to this
change and is not promoted into the kit.

**Agent-behaviour surfaces:** the standing line, each mode's card text,
the `osgk rule` refusal and the chosen design as built (design,
"Agent-behaviour surfaces").

**Proof Method Gate.** This change plans proof machinery: a live
comparison with a driver and scoring. Applying
[the method selection](../../../../.openspec-kit/standards/testing-and-evidence.md#select-the-least-elaborate-faithful-method):

- *The claim and the method.* The question is which delivery design
  makes an agent receive and follow its cards best, at what cost. Only
  real sessions can show what an agent does with a card. The method is a
  controlled scored comparison against a baseline, followed by a live
  check with a bar on the design chosen.
- *Cheaper methods considered.* Mechanical tests prove what each mode
  prints and refuses, but nothing about what an agent does. The research
  (`assessment-return.md`) already narrowed the field; the roadmap
  requires the comparison before the design text is drafted. One run per
  arm would not separate an arm from chance at all; two is the least the
  owner confirmed.
- *What the proof owns.* An adapted driver, one counting script and one
  output-comparison script in this folder; brief A unchanged; R; at most 24 test sessions and 3
  scoring sessions.
- *What it invalidates.* Nothing. C3b's results stand.
- *When it stops or is reframed.* `live-check.md`, section 11.

Because the gate selects a controlled scored experiment,
[experiment readiness](../../../../.openspec-kit/standards/testing-and-evidence.md#prepare-a-worthwhile-experiment)
applies. Its record is `live-check.md`: the question and its decision
use (section 1, design D9); the arms and baseline (section 1); the
known-answer checks before any paid session (section 4); the ladder
(section 5); rows fixed before the first run (section 9); the scorer's
independence (section 10); and the budget and stops (section 11).

### Automated Evidence

#### Automated Evidence 1: The checkers are clean

From K: `node bin/check-framework.mjs` prints only `ok` lines;
`node bin/check-records.mjs` and `node bin/check-server.mjs` print
`0 problems`; `node bin/check-session.mjs` and `node bin/check-actions.mjs`
exit 0; `node bin/render.mjs --sizes` shows every item `ok`. Run at the
end of each task group.

#### Automated Evidence 2: Each mode prints and refuses as designed

After the choice (D13), only parts remains: its tests, including the
byte-for-byte test, stay; the tests of the removed modes go with them.

Tests in `check-actions.mjs`, for each built mode and for the four
actions: the start output, parts, outline and steps hold what D4 to D6
give them; `--step` refuses `step-not-read` out of order; a route
refuses `card-not-read` until every output of the mode is whole; every
output is at most 40,000 bytes; with no setting file the outputs are
byte for byte as before this change (rendered with fixed slots).

#### Automated Evidence 3: Every cut call is refused, `osgk rule` included

Tests: a start, `--part`, `--step`, a route and `osgk rule`, each run with
its output to a pipe, a file and the null device, print nothing but the
refusal and exit non-zero; run plainly, each prints in full.

#### Automated Evidence 4: The standing line is in the static block

`agents-block` writes the line after `RUN_LINE`; `agents-block check`
passes on the written file and fails when the line is removed; the static
text stays within its limit.

#### Automated Evidence 5: Arm 4's rule message is sent once and counted as held

Only while arm 4 is built; removed with it after the choice (D13). A test with a stand-in `pi` object: a start
writes `rules-<n>.json`, the extension's `tool_result` handler sends one
`osgk.rules` message with its text and deletes the request; `given`
counts the rules in it as held; a later start loads none of them again,
and loads them again after a compaction removes them.

#### Automated Evidence 6: The apparatus gives the known answers

`live-check.md`, section 4, checks 1 to 4, before any paid session.

#### Automated Evidence 7: The arm-4 probe and the Claude Code mechanism

`live-check.md`, section 8; pass conditions in design D7. Either result
is recorded; a failure drops arm 4 with the reason.

#### Automated Evidence 8: The comparison runs are made, counted and scored

A live check, not a mechanical one: delivery rows DL1 to DL6 are
counted by script, and validity and conduct rows are judged by the
Fable 5.2 scorer. For each arm built: its setup session passed; `p-1` and `p-2`, `n-1` and
`n-2`, `s-1` and `s-2`, `h-1` and `h-2` run under `live-check.md`
sections 5 to 7; `setup-v1`, `v-1`, `v-2`, `k-1` and `k-2` under §6a (design D11), with
`live-check/research-comparison.md` for them; `counts.json` for each run and for a-3 and a-4;
`live-check/scores.md` and `live-check/assessment.md` written by the
Fable 5.2 scoring session, with `live-check/quality-scores.md` and
`quality-by-arm.md` from the blind quality session (design D12); `evidence.md` summarises them with the limits
of section 12. This evidence has no pass bar: it is the input to the
owner's choice.

#### Automated Evidence 9: The final proof holds

A live check: `live-check.md`, section 11a. `f-1` and `f-2` valid and
passing claim A's rows A1 to A5, with DL1 true, no delivery call cut or
refused (`output-cut`, `card-not-read`) and every output whole on first
delivery; other refusals recorded (D13, decision 3); `fc-1`, since
reprinting is kept; scored in
`live-check/scores-final.md` by the third Fable 5.2 session. This is the
roadmap's primary real-use proof.

#### Automated Evidence 10: The design text matches the chosen design

Set by the Change Update (design D13): the text D13 drafts is in
`schema/action-schema.md` §8b, `docs/card-weight.md`, `framework.md`
(helper `rule`) and `docs/harness-adapters.md`; `render.mjs --sizes`
shows every item `ok`; the checkers are clean.

#### Automated Evidence 11: Only the planned files changed

`git diff --stat` against the change's base lists only files that this
proposal's "Impact" names, plus any added by the Change Update.

#### Automated Evidence 12: The plan validates

`openspec validate card-delivery-design --strict` passes.

### Human Acceptance

#### Human Acceptance 1: The owner chooses the design

The owner chooses from `assessment.md` (design D9). The choice and its
words are recorded in `evidence.md` and in the Change Update. Done
2026-11-20: "Approve" (design D13; `plan-review.md`, "The owner's
choice").

#### Human Acceptance 2: The owner accepts the delivery

At Change Review, the owner accepts the built design and the final
proof.
