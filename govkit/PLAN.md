# Plan: build the minimal kit

Goal: a working minimal kit that meets the requirements in `capabilities/` (formerly `constitution.md`, now `design.md`), reusing as much
of the old kit's commands (`legacy/bin/`, about 26,700 lines) as fits.

## Status

| # | Step | Who | Status |
|---|---|---|---|
| 1 | Set up this repository | planner | done |
| 2 | Finish the framework draft | planner (Fable) | drafted; owner to read and approve |
| 3 | Inventory the machinery | cheap workers | done, unverified |
| 4 | Inventory the old framework's content | cheap workers | done, unverified |
| 5 | Review the inventories and recommend | planner (Fable) | done |
| 6 | Owner decides the gaps and notable drops | owner | structure and gaps decided; rules: the owner is reviewing `audit/rules-left.md` |
| 7 | Build one thin path end to end | planner and workers | done |
| 7j | Rebuild the front half (owner, 2026-12-04) | planner and workers | done; one independent review (Fable), 9 findings corrected, corrections not re-reviewed |
| 8 | Trial on a real small change | a new Paseo session, the owner answering | done 2026-12-04: the change `stale-item-in-lists` was accepted and merged (8abe05be4); it raised 15 follow-ups against the kit, all open on the records branch (`bin/govkit follow-up list`); the item `wanted-items-compatible` is wanted and ready |
| 9 | Decide the cutover and migration | owner | decided 2026-12-04 after the final review (`audit/final-review-report.md`): not yet. Cut over after the eight conditions of the report's section 2 and a second trial; 29 follow-ups are open against the kit. Conditions 1, 3, 6 and 7 were done directly on 2026-12-04 (the piped-output refusal removed, cards and rules delivered once and on demand, three defects fixed, the text made true and a project check declared); conditions 2, 4 and 5 and the second trial remain. Migration not started |

Steps 3 and 4 can run while step 2 is being finished.

## Steps

### 2. Finish the framework draft

Drafted, none of it approved as final: the constitution (draft 10, wording
changes approved by the owner), seven
cards in the old kit's action schema, the record templates (artifacts and
ledgers), six rules, `needs.md`, `trace.md` and the interim model roles.

Still to do:

- the owner reads the cards and templates, starting with
  `cards/planning.md` and `records/plan.md`;
- research, to be logged as the kit's first research questions: which
  categories should drive model choice for each phase and task, and whether
  they are the ones that drive review isolation.

### 3. Inventory the machinery

The inventory must also answer the open rows of `needs.md`, "Not yet
settled": what the old parser requires of a card, and how the old kit wrote
to another branch.

One row per command, library module, template, config file and test under
`legacy/` and `tests/`: what it does; what it reads and writes; what it is
tied to (an old action, the ideas branch, OpenSpec, the session adapter);
its size; whether tests cover it. Facts only, no recommendations. Output:
`govkit/audit/machinery.md`.

### 4. Inventory the old framework's content

One row per section of `legacy/framework.md` (about 190 sections): the
guarantee it gives, in one line, and the command that enforces it, if any.
Facts only. Output: `govkit/audit/framework.md`.

### 5. Review the inventories and recommend

Inputs: `audit/machinery.md` (209 rows), `audit/framework.md` (188 rows)
and `audit/questions.md` (the parser's requirements, writing to a branch
that is not checked out, and where the old kit keeps records). The workers'
rows are facts gathered on Haiku and Sonnet; spot-check any row a
recommendation rests on.

Match `needs.md` against both inventories:

- each need: reuse as is, adapt, or write new, naming the legacy file;
- each old guarantee: covered by a clause or card, a proven gap, or parked;
- "possibly needed" goes on the parked list below and is not built.

Output: `govkit/audit/recommendations.md`.

### 6. Owner decides

The owner sees only the proven gaps and the notable drops, in one request.

### 7. Build one thin path end to end

Purpose through Completion on a toy change. Each part takes in the old
modules that `audit/recommendations.md` section 4 names, fixes the known
defects that `audit/underway.md` section 3 lists for them, and adds a small
test beside it (`tests/govkit/`).

| Part | What | Status |
|---|---|---|
| 7a | The loader and the schema checks: the kit's files load as one document and pass (`bin/lib/framework.mjs`, `bin/check-cards.mjs`) | done |
| 7b | Render a card with its rules, templates and standards (`bin/lib/render.mjs`, `bin/render.mjs`; built by Sonnet 5.5 medium, reviewed in context) | done |
| 7c | Records and the records branch: paths, the guarded commit without a checkout, entries (write, list, validate, append-only), a read-only `record` command (`bin/lib/paths.mjs`, `git-store.mjs`, `records.mjs`, `store.mjs`, `bin/record.mjs`; built by Sonnet 5.5 medium; independent review on Opus 5.5 medium raised seven findings, all accepted and corrected; corrections reviewed in context) | done |
| 7d | The action command: `govkit next`, `govkit start`, `govkit route` (`bin/govkit.mjs`, `bin/lib/action.mjs`; design in `docs/action-command.md`; the old command's 370 refusals and guards listed in `audit/action-guards.md`; built by Sonnet 5.5 medium; two independent reviews on Opus 5.5 medium, eleven then four findings, all accepted and corrected; the last corrections checked by tests, not reviewed independently again). It does not yet create a change's branch, apply Delivered changes or merge. | done |
| 7e | Opening a change and checking the plan: `govkit open` (branch, worktree, plan from the template, drafts moved); the plan and wanted-item checks at planning's routes (`bin/lib/plan.mjs`); planning's inputs (item states, other capabilities, open plans, research whose sources changed); standards given when the plan has tests or documents; the plan held fixed after its review; `meaning-unchanged` written by the command. Built by Sonnet 5.5 medium in two parts; two independent reviews on Opus 5.5 medium, thirteen then five findings; all corrected except two low ones about hand edits (see below). The last three corrections were checked by tests and a hand run, not reviewed independently again. | done |
| 7f | Handing work over: the launcher (`bin/lib/launch.mjs`: Paseo, with a plain command line as fallback), `govkit hand` and `govkit hand wait` (`bin/lib/hand.mjs`), a Paseo workspace per capability and per item, the independent-review check at the route, `govkit status`. Design in `docs/hand-over.md`; the old session code's refusals listed in `audit/session-guards.md`. Built by Opus 5.5 medium in two parts; independent review on Fable 5.2 medium, nine findings, all corrected; the corrections checked by tests, not reviewed again. One live run against the real Paseo (a research question, returned and taken). Not carried, by the owner's decision: the owner-turn check, the per-target lock, session labels as rules, messages between sessions. Since then research workers may be out side by side for one change, each on its own questions; the short locks that hold this (of a change's hand-overs, of its drafts) last one command and are not the per-target lock. | done |
| 7g | Completion: the merge built apart in a scratch worktree, the Delivered changes applied there (`applyDelivered`), the project's check (`govkit.yaml`), the default branch advanced, the item removed from Wanted, publication under the policy line in `AGENTS.md` (manual, balanced, always), cleanup (`bin/lib/integrate.mjs`, `complete.mjs`); usage recorded in route trailers and cost shown from `config/prices.yaml` (`usage.mjs`). Design in `docs/completion.md`. Built by Opus 5.5 medium in two parts; independent review on Fable 5.2 medium, seven findings, all corrected (the review read the code and did not run trials of its own; the corrections were not reviewed again). One hand run through the real command from purpose to completion, with a bare remote and the balanced policy: merged, pushed, cleaned up, and a second call changed nothing. | done |
| 7h | Follow-ups: `govkit follow-up add | set | list | show` (`bin/lib/follow-up.mjs`), one file each on the records branch, written when noticed; shown to `purpose` and `planning` for their target and to `completion` for its plan; `accepted` refused while one the change raised is still `offered`. Built by Haiku 5.5 medium (the light-worker experiment: one run, no corrections needed, one sound finding about the template); reviewed in context by tests and a hand run, not independently. | done |
| 7i | One toy change from purpose to completion: done on 2026-12-04 by one agent (Opus 5.5 low) in Paseo, in `~/.cache/kit-toy/notes`, with the planner answering as the owner at three stops; merged and pushed to a bare remote. The agent's account of what got in its way is in `audit/toy-run.md`. Corrected after it: five wording contradictions in templates and cards; `govkit route … --check` (every check, nothing committed), with a hint at `start`; the next research entry number in the inputs. A worker launch that Paseo put in the wrong folder was caught and fixed in the launcher. Not exercised by the toy: a worker handed work, an independent review, a second item, a follow-up, a finding sent back. | done |

Models for each part: 7c Sonnet 5.5 medium, independent review on Opus 5.5
medium; 7d designed on Fable 5.2 medium, built by Sonnet 5.5 medium,
independent review on Opus 5.5 medium; 7e Sonnet 5.5 medium; 7f and 7g
Opus 5.5 medium, independent review on Fable 5.2 medium; 7h Haiku 5.5
medium, as a first test of a light worker; 7i on the roles file's
defaults.

Provisional names, one constant each in `bin/lib/paths.mjs`: the branch
`records`; on it `capabilities/<name>/` (capability.md, ledger.md,
research.md) and `follow-ups/<id>.md`; on the default branch
`capabilities/<name>.md` (Delivered) and `plans/<name>/`; change branches
`change/<name>`.

Left open from 7e, both low and both needing hand work outside the command: an opened, uncommitted plan loses its hold on its item when its worktree is deleted by hand (the second plan is still refused at `plan written`); a plan's item can be changed by a hand commit followed by re-entry to planning. Not carried from the old command: the check of out-of-scope files at `delivered`, since a plan here declares no file list; `delivery-review` judges it. For 7g: the delivered state of an item is read from an accepted completion entry on the default branch, so completion must land that entry with the merge and before it removes the item from Wanted. Worktrees are under `.govkit/worktrees/` (provisional, in `paths.mjs`).

Left open from 7g: when the remote has no default branch yet, completion refuses `remote-unreachable` though the remote can be reached. The merge commit is made with `--no-verify`, so the project's commit hooks do not run on it; the declared check is the gate. Cost is an estimate: Paseo's token totals differ somewhat from the session's own record, cache writes are priced as reads, and the price table is kept by hand (host and project price files are not read). The hand run of the whole path used a script to fill the drafts, not an agent reading the cards: that is still 7i. Open research (owner, 2026-12-04): how people on a subscription estimate cost or usage; and, as before, how difficulty should drive the model.

Left open from 7f: only a research hand-over was run live; tasks and the two reviews were run against a fake Paseo only. Paseo reports a cost of 0 for sessions on the `pi` provider, so the budget stop still needs the parked `measure` command (token counts are reported). A worker that never ends is reported `running` at every wait and nothing stops it. A delivery review runs on the planner role (owner, 2026-12-04).

Left open: `validateEntry` accepts the header keys `capability` and `plan`
on any record. `planning`, `plan-review` and `delivery-review` may be
started on a plan whatever is next. No test yet runs `govkit.mjs` in a
terminal end to end beyond `help` and the output check.

To watch: a rendered card's size. The planning card is 19.5 KB and the
worker card 12 KB, because the worker card shows all four templates; the
dispatch (7f) should give a worker only its unit's template.

The owner's read-through of the cards and templates, the rules left behind
(`audit/rules-left.md`) and the names (the records branch, the folders, the
kit) can each be settled at any point before 7i.

### 7j. Front half rebuilt (owner, 2026-12-04)

Decided by the owner: a capability is a purpose and requirements with
scenarios; the wanted items are one set for the project, one file each;
the intent is the first part of `planning` (no `purpose` action); one
governance ledger and one research ledger for the project; what a project
sets for the kit is in `govkit.yaml`. Design: `docs/front-half-proposal.md`.
Where each record lives: `records/README.md`. Built by Sonnet (the plan
module) and Opus (the commands), on the branch `intent-rebuild`.

Left open after the review: `govkit items` shows a stale item as ready
(`open` refuses it; kept as the trial change); a process
that dies between the records commit and its note leaves a retry refused
`changed`; an item in progress in another clone shows as ready here; hand
over, follow-ups and the balanced and always policies were not covered by
the review.

### 8. Trial

Run one real small change through the kit. Re-add only what the trial
proves is missing.

### 9. Cutover and migration

Decide how the old repository and the hosted projects move to the minimal
kit, and what happens to their OpenSpec records.

## Decisions made

- No OpenSpec formats: the kit uses its own record templates.
- The cards keep the old kit's action schema (`legacy/schema/action-schema.md`):
  typed steps, records, routes, one commit per route. Its facts catalogue,
  fetched rules and provenance fields are left out until proven needed.
- Records are artifacts (capability, plan) or append-only ledgers
  (capability ledger, research, plan ledger, follow-ups). Each ledger is
  one file with several entry kinds, and has one template file.
- The plan review judges whether the research is enough to support the
  meaning, inside the repository and outside it.
- Words: a **wanted item** (what the owner wants; default branch), a
  **plan** (how; the change's branch), a **change** (the work). No
  "sequence", "intent" or "planned item".
- Wanted items carry their dependencies and have no other order.
- Research is one growing record per capability, questions and reports, as
  in the old kit. The agent chooses what to read from the entries' summary
  lines. A report lists the related repository surfaces; no surface list is
  supplied.
- A review is independent when the stakes are high or the plan depends
  on judgment (ambiguous or complex, where a second opinion is valuable). Model choice by
  difficulty is postponed; `config/model-roles.yaml` sets a model per role.
- A plan's meaning shows the Delivered part before and after; Completion
  applies exactly that.
- A card's judgments live in its record templates. Cards and rules cite no
  clauses; `trace.md` holds the trace.
- The worker is the only returning action; it serves research, tasks and
  independent reviews.
- Disposition is a rule (`rules/findings.md`), not an action.
- Records live on three branches: the purpose, wanted items, approvals,
  research and follow-ups on a records branch that is never checked out;
  each capability's Delivered part on the default branch; the plan and its
  ledger on the change's branch (`audit/recommendations.md`, section 2).
- The framework stays as files (cards, rules, records, preamble), read by
  a loader; the old parser is kept.
- One file per follow-up; the list is a command's output.
- A new small action command driven by the cards; the old git, session and
  integration modules are reused or adapted (`audit/recommendations.md`,
  section 4).
- The plan has a Tests and a Documentation section, always filled; both
  reviews record that they reviewed them, and the plan review records exact
  edits or a rewrite for each drafted text.
- Standards are given by the command when their plan section is not
  "none": `standards/testing.md` (carried whole) and
  `standards/documentation.md` (nothing the code shows; only policy and
  context that shaped the code, and user documentation).
- Not carried over: the live-check rules for agent behaviour, and the
  session hand-off rules as text (step 7 checks what the session command
  already enforces).
- A plan states its Delivered changes as add, change and remove operations
  on numbered lines; the command applies them. Item and plan states are
  derived from entries, never written.
- From the original repository's open work (`audit/underway.md`): the
  twelve additions, the overlap inputs for planning, a derived "what is
  next" with admission, the session label written by the command only.
- No card for direct work for now. The owner may go direct for any work,
  a capability change included; work that changes no Delivered line may
  still be planned and reviewed if the owner wants.
- `docs/placement.md` is the authoring guide for kit text;
  `standards/live-check.md` is the old roadmap's method.
- Added from the old kit: the default blocked and findings routes, a stop
  for the owner after two rounds of findings, the project's declared check
  before the merge, and one result word per proof.
- Direct work: the owner's words go in the commit message; no other record.
- Clauses 19 and 14 ("more than half") get no command check.

## Open questions

- How deeply `legacy/bin/` depends on OpenSpec, the ideas branch and the old
  action names (step 3 answers this).
- The folder names on each branch and the records branch's name.
- How difficulty should drive model choice (research first).
- Whether to keep the word "idea" anywhere, and the kit's name without
  OpenSpec.
- What to do with the carried-over `docs/`, `tests/`, `scripts/`,
  `.agents/skills/` and `.github/`.

## Renamed, and governing itself (owner, 2026-12-04)

The kit is govkit: folder `govkit/`, command `govkit`, `.govkit/`,
`govkit.yaml`, `Govkit-` trailers, `GOVKIT_` settings. The repository
folder and remote are not yet renamed. Whether the name is taken elsewhere
was not checked.

This repository can be changed through govkit when the owner asks.
`bin/govkit` runs the kit as committed on `main`, unpacked into a cache
folder named by its git id, so a change to the kit never alters the command
governing that change. Shown once: in a worktree whose `govkit.mjs` was
edited, `bin/govkit` ran main's code. Step 8, the trial, is a change in
this repository with the owner answering the stops.

## Raised by the toy run, for the owner to decide

- The approval entries repeat the approved text that the same commit
  already holds in the record; the command could point to it instead.
- A new capability with one item has two owner stops before any work
  (purpose; then items and meaning). They could be one.
- On a very small change, the two same-context reviews restated the plan
  and found nothing; research was asked of a three-file repository.
- The plan's Budget has no unit.
- The kit's standards are read from the kit's own folder, outside the
  project; the install step (step 9) settles where they live.
- A piped kit call shows the agent nothing when its harness merges the two
  output streams into the pipe (settled: the piped-output refusal is removed).

## Follow-ups (owner's, open)

- Research: how people on a subscription estimate cost or usage, and what
  the cost line should show for them (owner, 2026-12-04: "make it a follow
  up"). Belongs with the open research on how difficulty should drive the
  model: both feed the budget and the model tiers.
- Research, after the trial and with its evidence (owner, 2026-12-04): how
  the planning session divides, sizes, assigns and parallelises the work it
  hands over, for the best result at the least cost and time. One topic
  with the model-choice research above. Until then the cards say nothing
  more than they do, but that research questions that do not depend on each
  other may go to several workers at once; tasks and reviews stay one
  worker at a time for a change.

## Parked (not built until proven needed)

- Nothing yet.
