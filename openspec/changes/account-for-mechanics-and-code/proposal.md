# Proposal: account for every mechanical step and code-held behaviour (A1d)

Short names used below: W is
`roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`, and
C is this change folder. "The design text" means `K/framework.md` and the
five drafts in `W/drafts/` (`review`, `execute`, `complete`, `routing` and
`sessions`). "Today's kit" means the code this repository runs now.

## Why

The conversion to the action framework (v2) read the kit's standards, skills
and specifications. It hardly read the kit's code or tests. Three things
could be lost at cutover without anyone noticing:

- **Mechanical steps with no named helper.** A mechanical step reads or
  writes something by a fixed procedure, with no judgment. The drafts for
  review, execute, complete, routing and sessions were never checked against
  the helper list in `K/docs/rule-mechanics.md`, which has not changed since
  2026-10-28.
- **Behaviour that lives only in code.** The Pi extension holds failure
  codes, five recovery classes and several hooks. `.openspec-kit/lib/` and
  `.openspec-kit/bin/` hold about 7,900 lines of rules. Most of this appears
  nowhere in the design text.
- **Facts the agent would have to remember.** `K/framework.md` defines eight
  facts, each with an observer. Nobody has checked whether every step reads
  what it needs through a defined fact.

Finding these before A4b adopts the drafts is cheaper than revising adopted
text later.

## Origin and roadmap trace

- **Roadmap:** `action-framework-conversion`, item **A1d**, read from the
  published default tree at `main@9c653ade`, which equals `origin/main`. Its
  review record is stable (`roadmaps/action-framework-conversion/review.md`,
  "A1d gains facts and observations (2026-11-17)"). Its three dependencies
  are done: A1c
  (`openspec/changes/archive/2026-11-10-draft-complete-workflow/`), A6a
  (`openspec/changes/archive/2026-11-16-design-routing-follow-ups-and-focus/`)
  and A6b
  (`openspec/changes/archive/2026-11-17-design-planner-session-and-launches/`).
  No other roadmap applies.
- **Owner direction, 2026-11-17.** "Appprve", to the roadmap update that
  gave A1d its fourth part and to the Change Initiate launch for A1d. The
  owner's model guidance for this change is in the same review record: Fable
  5.2 at medium for scope and judgment, Opus 5.5 at high for the long
  inventory work and Stage 1 checks, set per launch, with the kit's
  `model-roles.yaml` defaults unchanged.
- **Owner confirmation.** "Please go ahead and approve", 2026-11-17, to the
  protected planning meaning with its four decisions. The message the owner
  approved and the owner's whole reply are kept word for word in
  [`confirmed-meaning.md`](confirmed-meaning.md). The approval covers the
  planning writes, the effect envelope in the design, and Change Execute
  once Plan Review returns the plan stable. The owner did not say "plan
  only".
- **The owner's added direction, in the same reply.** The plan quotes it
  here because it shapes the sittings:

  > Yeah, and make sure that all of the analysis and cataloging that Opus
  > does, that it really just feeds a very comprehensive, complete, and
  > clear set of facts and information to Fable. And Fable's really. Set up
  > to make the right decisions. It's not biased by what Opus is doing. It's
  > given complete, balanced information, including that's honest about.
  > Gaps and where in its own opinions, so that Fable can make a very good
  > form judgment.

  The plan reads it this way. The sittings on Opus catalogue and analyse.
  They never choose a class, a drop, a gap or a recommendation. They say
  what they could not establish, and they keep their own opinions apart and
  marked. The planner on Fable makes every judgment (design D5 and D6).
- **Checks done before the scaffold,** on `main` at `9c653ade`: the name
  check was `clear` with complete coverage (binding digest
  `46a6b88c920884e80255ffbd7645760a5d5efc6acb6ab22eb025d937b371ffff`); the
  bootstrap preflight was `ready` (OpenSpec 1.14.1, `spec-driven`); and the
  workspace helper created the branch and worktree (workspace
  `wks_31c77d1d09af0f03`).
- **Session trace.**

  | Session | Paseo agent | Pi session | What happened there |
  |---|---|---|---|
  | A6b's planner | `293977ca-0843-4312-a668-0f22f6151dee` | `01a1e77d-f805-7202-8073-289266a03ed0` | The A1d roadmap update, and the owner's "Appprve" to it and to this change's launch |
  | A1d's planner, on `main` | `1c05d490-949f-4c0a-ae1e-aef8b6100815` | `01a1e7b1-a4a4-74a0-ba6e-73ea1574096c` | Discovery; the message the owner approved; the name check, the preflight, the branch and worktree; the launch of the continuation |
  | A1d's planner, in the change worktree | `545e47d4-3df6-429d-8928-29cd41f56f87` | `01a1e7b7-a11f-7168-85f0-fcd07883361c` | This plan |

- **Improvement packet scan.** All ten active packets were read by title
  and purpose. None is used, edited, adopted or given a disposition:
  `features/add-bounded-cheap-classifier`,
  `features/area-based-test-selection`,
  `features/cross-platform-line-endings`, `features/domain-packs`,
  `features/guard-bulk-rewrite-commands`,
  `features/live-check-design-lessons`,
  `features/optimize-harness-context-compaction`,
  `features/title-close-and-resume-job-workers`,
  `bugs/kit-work-return-across-worktrees` and
  `bugs/persist-isolated-review-results`. Several describe behaviour of
  today's kit. The inventory reads the code itself and not the packets.
- **Overlap.** The one other active change, `report-only-ci`, adds only its
  own plan files.

## What Changes

One inventory in the conversion workspace, at `W/conversion/mechanics/`,
with every source read at `main@9c653ade`. No kit behaviour changes. A4b
carries the results into K later.

1. **Steps to helpers.** Each of the 63 steps of the thirteen actions, and
   each item of the five drafts, is read for what it reads or writes by
   fixed procedure. Each such read or write gets a home: a command of
   today's kit, a fact and the helper that reads it, an existing H item of
   `rule-mechanics.md`, or a new H item. This includes the helper
   `osgk follow-up` (held item H-A1d-1).
2. **Code to design.** Every guard, hook, failure code with its recovery
   class, and rule held only in code gets a home in the design: a rule, a
   helper, a runtime guard, or a drop the owner approves.
   - Each part of the Pi extension is classed as dropped, moved into an
     `osgk` command, or kept in the Pi adapter behind one of the nine
     operations of the session interface. A part that fits no operation is
     a gap returned to the session design.
   - Each part of today's kit that depends on Paseo is classed as retired
     at cutover or moved into the Paseo adapter.
3. **Tests to drafts.** Each of the 63 test files of the suite is matched,
   one row per behaviour, to the draft rule or helper that covers it, or
   recorded as a gap, or recorded as retired with the code it tests.
4. **Facts and observations.** Every fact a step needs is listed with what
   it is, where it comes from and when it is read, and is given an
   observer. Every helper and library function that reads project, Git,
   OpenSpec or session state is matched to the facts it can supply, so that
   facts read twice or not at all show.
5. **Held items for A4b,** in a new file `W/drafts/mechanics.mapping.md`:
   rewrites of steps that spell out mechanics in prose, new observe steps,
   new fact definitions, text for code-held rules, and the helper list for
   `rule-mechanics.md`. The drafts themselves are not edited.
6. **One owner sheet,** `W/conversion/mechanics/for-owner.md`: the drops
   proposed for approval, the gaps returned to the session design, and any
   conflict, each with the planner's recommendation.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. No accepted OpenSpec requirement changes, so `.openspec.yaml` sets
`skip_specs: true` (design, "Specification impact").

## Boundaries and non-goals

- It names and drafts only. No helper, guard or adapter is built. The
  runtime roadmap builds them.
- Nothing under K changes. No kit code, test, standard, skill or
  specification changes, and neither does `AGENTS.md`.
- The five drafts, their mapping files, the ledgers and the files of
  earlier conversion items are not edited. Rewrites are held for A4b.
- No roadmap file and no improvement packet is written.
- The v2 code under `K/bin/` and the conversion's own tools under `W/bin/`
  are outside the code scope.
- Tests are matched per file and behaviour, not per test.
- Generated documents are covered through the command that generates them,
  not line by line.
- No Windows host is used.

## Impact

- **Writes:** `W/conversion/mechanics/` (new), `W/drafts/mechanics.mapping.md`
  (new), `W/STATUS.md` (one new section), and this change folder.
- **Sessions:** at most seven work-session launches on Opus 5.5 at high
  (design D1), and the lifecycle sessions the kit routes.
- **Publication policy:** `balanced` (root `AGENTS.md`). Nothing is pushed
  beyond that policy's checkpoints.
- **Later items:** A4b adopts the held items and updates
  `rule-mechanics.md` from the helper list. The runtime roadmap builds the
  helpers, guards and adapters that the inventory names.

## Minimum sufficiency

- **Outcome baseline:** the A1d item as published, with its four parts.
  The confirmed outcome adds one thing: the code scope takes in
  `.openspec-kit/bin/` and the `osgk` launcher, because several commands
  keep their rules there (`openspec-preflight`,
  `openspec-archive-rehearsal`).
- **Plan baseline:** one sitting that reads everything and writes the
  inventory, and one audit.
- **Kept beyond it, each for a present reason:**
  - *three reading sittings in place of one.* The design text, 8,700 lines
    of code and 63 test files do not fit one session's working memory;
  - *a join sitting that names candidates, and the planner's judgments
    after it.* The owner directed that Opus supplies facts and Fable
    decides;
  - *a collection and check script.* It lists every unit that must be
    accounted for and repeats the count after every sitting. That is
    cheaper and more exact than a session;
  - *one fix sitting, and a spare launch.* The owner's answers and the
    audit's findings must be applied, and a sitting may be interrupted.
- **Dropped:** a second audit (Change Review checks the final text); a
  separate plain-language sitting (the pass is inside the fix sitting); a
  per-test test mapping; and any change to the checker tools.
- **A simpler alternative the owner declined.** The roadmap allows a split
  into two changes: facts and steps first, then code and tests. Giving a
  fact its observer means reading the code, so the first half would read
  the code anyway or stay half finished, and the roadmap's proof needs
  helpers, failure codes and facts together.

## Facts refined at planning

The confirmed message gives figures as the planner counted them on `main`.
The collection script (design D3) counts them exactly. The words of the
message stay as the owner saw them.

- **Test files.** The message says 66. The suite has 63: the files matching
  `tests/*.test.*`. The other 3 are apparatus inside archived changes and
  are not run by the suite. The inventory covers the 63, and lists the 9
  files of `tests/support/` with the tests that use them.
- **Failure codes.** The message says the extension has 12. That is the
  number of codes in its recovery table when the causes are left out. The
  script finds 22 failure-code strings in the code scope: 15 codes, and 7
  that add a cause to a code. All 22 are accounted for.
- **Code.** The message says about 7,900 lines in `lib/` and `bin/`. With
  the Pi extension, the launcher and its `.cmd` twin, the project's
  one-line extension shim and one code file under the configuration folder,
  the scope is 62 files and 8,724 lines, with 324 exports and 7 Pi hooks.
- **One code file is outside the folders the message names.**
  `.openspec-kit/config/agent-actions/governance/command.mjs` (134 lines)
  is code, and it holds the governance confirmation that the roadmap item
  names as an example. It is read with the code. The configuration that
  the code reads is read as its input and gets no rows of its own:
  `agent-actions/facts.yaml`, which lists the 16 facts today's kit already
  observes, the four procedure texts beside it, `session-admission.yaml`
  and `model-roles.yaml`.
- **Steps.** The thirteen actions have 54 steps in `K/framework.md`. Joined
  with the drafts by action and step label, they have 63, of which 35 have
  their current text in a draft. The five drafts also hold 48 catalogue
  items and preamble topics.
- **Models.** The message says "`model-roles.yaml` is not changed". The
  kit's defaults, the project file and the host file are not changed. The
  change carries its own overlay, `C/model-roles.yaml`, which is how the
  kit's helper applies an approved pair to this change's lifecycle
  launches. The message does not name a model for Change Complete. It
  shares the `worker` role with the Execute orchestrator, so it resolves to
  Opus 5.5 at medium. Completion is not covered by this approval, and the
  owner may name another pair when it starts.
- **Seven work sessions.** The plan counts every launch, including a
  relaunch of an interrupted sitting: six planned sittings and one more
  launch, which is either a relaunch or the spare fix sitting. An eighth
  launch needs the owner's yes.
- **A step can end up in two places the roadmap item does not name.** The
  item names four: a command of today's kit, a fact with its helper, an
  existing H item, or a new H item. Some steps are done by a command that
  the design defines and today's kit does not have yet. Others are done by
  the framework's own record mechanics: a template, write rules, the
  record header or a route's writes. `rule-mechanics.md` already sorts
  steps this way. The plan adds both as homes, and the helper list shows
  each unbuilt command beside the H items, so that none is lost.
- **Who decides the classes.** The message has S4 produce "classes,
  gaps" and the owner sheet. Under the owner's added direction, S4 names
  candidates and writes only the facts of the sheet. The planner decides
  the classes and writes the recommendations. It does so after the audit,
  in the same stop in which the owner reads the sheet, so the owner still
  has one stop.
- **F1 also applies the planner's judgments.** The message says F1
  applies the owner's answers and the audit's findings. It now applies
  the planner's judgments too, and decides nothing itself.

## Outcome and burden

The confirmed outcome is the inventory with a decided home for every row,
complete enough for A4b to adopt from and for the runtime to build from. A
finished sitting does not prove it. The script's final check, the audit and
the replay do, and Change Review checks the final text. A row that is still
open, a candidate held item that nobody decided, or a replay step with no
home means the outcome is not reached.

The owner's part is one stop, so the plan protects it:

- **Where the owner starts:** in this change's planner session, when the
  planner presents the owner sheet.
- **What the system does:** reads the sources, counts, joins, audits,
  replays, and decides every class that is not a drop, a gap or a conflict.
- **What needs the owner:** approval of each proposed drop, an answer on
  each gap and conflict, and acceptance at the end.
- **What must not come back to the owner:** reading the raw tables, or
  deciding a home that the facts settle.

The early check is the audit's part 9 (design D7): a fresh session reads
only the owner sheet and says whether each item can be answered from the
sheet alone.

## Evidence and Acceptance Plan

Results go in `C/evidence.md`. Captured command outputs go under
`C/evidence/`. "The script" is `C/bin/mechanics-inventory.mjs`, run from the
worktree root. It is change-local apparatus, and no durable test is added.
No live agent-behaviour check is planned, because no text an agent reads
changes (design, "Agent-behaviour surfaces").

### Automated Evidence

#### Automated Evidence 1: Every unit is accounted for

- **Check:** the script with `--check final`, sections `steps`, `facts`,
  `code` and `tests`, on the final text; and the audit's parts 1 and 2
  (design D7), which look for what the script's lists cannot hold: a guard,
  a code-held rule or a mechanical read that no row carries.
- **Expected result:** no failure in the four sections. Every step, draft
  item, defined fact, code file, export, hook, registration, failure-code
  string, subcommand, catalogued fact, test file and support file is named
  by a row. Each item the audit found missing has a row in the final text,
  or a recorded reason.

#### Automated Evidence 2: Every row has a decided home

- **Check:** the script with `--check final`, section `homes`.
- **Expected result:** no failure. Each row that needs a home has exactly
  one, from the vocabulary of its kind (design D3), with a locator or a
  reason, and names the decision that settled it. Each drop names an owner
  answer, or a planner judgment with a locator for an earlier owner
  direction. Each test recorded as retired with its code names a code row
  that is itself a drop. The script proves the form only. That each cited
  locator is an owner direction, and that each home fits its row, is
  checked by Change Review.

#### Automated Evidence 3: Every fact has an observer, and observers are matched

- **Check:** the script's `facts` and `homes` sections for the `FN` rows,
  and the audit's part 4.
- **Expected result:** each fact a step needs is defined or has a held
  definition, and has an observer: code of today's kit, or an H item or
  unbuilt command. The observer table shows which facts each reading
  helper can supply, which facts have more than one observer, and which
  have none. The audit's sample finds no step that relies on a fact the
  inventory lacks, or each one found is fixed.

#### Automated Evidence 4: The held items are ready for A4b

- **Check:** the script with `--check final`, section `held`; and Change
  Review's read of `W/drafts/mechanics.mapping.md`.
- **Expected result:** no item is still a candidate. Each held item gives
  its exact target in the design text, the text A4b adopts, and the rows it
  carries. The helper list in `W/conversion/mechanics/helpers.md` states,
  for every command the design defines and every H item, whether today's
  kit has it.

#### Automated Evidence 5: The replay of a real completion maps fully

- **Check:** the audit's part 5 (design D7), which replays the Change
  Complete run of `draft-execute-workflow` against the drafted
  `change.complete`; and the script with `--check final`, section `replay`.
- **Expected result:** every step that run did by hand names the inventory
  rows that carry it, including the pre-integration check on the merged
  tree, the session-file mapping for the cost record, and the link and
  evidence steps. Both failure codes the run hit
  (`osgk-native-bash-overlap-unsupported` and `osgk-native-timeout`) and
  every fact it used do the same. In the final text each named row has a
  home, and no gap is left open.

#### Automated Evidence 6: The planner decided from balanced facts

- **Check:** the audit's part 8, which is the proof of balance; the
  script's `join` section, which checks only the structure and a few
  phrases of opinion; and `W/conversion/mechanics/decisions.md`.
- **Expected result:** the audit finds that each question in the brief
  gives every candidate with the evidence for and against it and says what
  is not known, and that no opinion or preference appears outside
  `opinions.md`. Each question it lists as leaning is dealt with in the
  planner's judgments. The script finds an entry in `opinions.md` for
  every question and none of its phrases elsewhere. `decisions.md` holds a
  planner judgment or an owner answer for every question, and its judgment
  on the `single` rows records the sample the planner checked and the
  error rate it relied on.

#### Automated Evidence 7: Scope held and the front end works

- **Check:** the script's `scope` section; and, from K,
  `node bin/check-framework.mjs` and `node bin/check-server.mjs`.
- **Expected result:** nothing changed outside the approved paths (design,
  "Effect envelope"). `check-framework.mjs` exits 0 with 41 `ok` lines, as
  at base. `check-server.mjs` ends with `0 problems`.

#### Automated Evidence 8: Each sitting is recorded and the plan is valid

- **Check:** `C/evidence.md` for each sitting, and
  `openspec validate account-for-mechanics-and-code --strict`.
- **Expected result:** each record names the launch command, the requested
  and observed pair (equal to design D1), the helper's result and session
  id, the number of waits, the check's result and the archive. A sitting
  that did not run is recorded as not needed, with the reason. There are at
  most seven launches. Validation passes.

### Human Acceptance

#### Human Acceptance 1: The owner accepts the inventory

- **Observation or decision:** the owner reads
  `W/conversion/mechanics/for-owner.md` as finally written (the counts, each
  drop, gap and conflict with the planner's recommendation and the owner's
  answer, and anything still open), with part 10 of
  `W/conversion/mechanics/audit.md` and the fix sitting's handoff note in
  `W/conversion/mechanics/progress.md`, and decides whether the inventory
  is accepted for A4b to adopt from.
- **Expected result:** the owner accepts, or names what must change.
- **Timing:** After independent review.

### Pending real-use proof

The inventory names helpers, guards and adapters. The runtime roadmap
builds them, and A4b's live test proves the adopted text. A home that turns
out wrong when the helper is built comes back as a correction to the
adopted text.
