# Proposal: adopt the remaining drafts into `framework.md` (A4b)

Short names used below: W is
`roadmaps/action-framework-conversion/workspace/`, K is `openspec-kit2/`, C
is this change folder, and N is `W/conversion/adoption/`, a new folder for
this change's working files. "The drafts" are the files under `W/drafts/`.
"The script" is `C/bin/adopt.mjs`. "The base" is `main@03d40b79`, the
commit this change started from.

## Why

`K/framework.md` is the design text of the action framework (v2). It is
half adopted, and three things stand between it and a complete text.

- **The rest is still in drafts.** `framework.md` holds the planning, frame
  and change actions. The review, execute and complete actions, the routing
  design, the sessions design and the mechanics items are drafts and held
  items in the conversion workspace: 5 draft files with 57 items, 18
  drafted templates and examples, and 224 held or carried items in 6
  mapping files.
- **The drafts are behind the kit.** The kit kept changing while the
  conversion ran. Since the six ledgers were read, their source files
  changed in 214 places. The mapping checker reports 31 kit headings that
  no ledger has seen. At least one draft now contradicts the kit:
  `drafts/execute.md` still has Execute run the full pre-integration check.
- **Three points are still open.** These are the live proofs of the rules
  that every session always carries, the final wording of that rule set,
  and what holds when several sessions share the primary checkout.

Adopting now, with one sweep first, gives the runtime roadmap one text to
build from, and it closes the conversion roadmap.

## Origin and roadmap trace

- **Roadmap:** `action-framework-conversion`, item **A4b**, read from the
  published default tree at `main@03d40b79`, which equals `origin/main`.
  The roadmap's review record is stable. All four dependencies are done:
  A1c (`openspec/changes/archive/2026-11-10-draft-complete-workflow/`), A6a
  (`openspec/changes/archive/2026-11-16-design-routing-follow-ups-and-focus/`),
  A6b
  (`openspec/changes/archive/2026-11-17-design-planner-session-and-launches/`)
  and A1d
  (`openspec/changes/archive/2026-11-17-account-for-mechanics-and-code/`).
  A4b is the roadmap's last item. No other roadmap applies. Planning writes
  no roadmap file.
- **Owner direction and confirmation, 2026-11-17.** The owner moved A4b to
  planning, preferred one change, and named the models. The owner then
  confirmed the protected planning meaning with "One chnage" and
  "Confirm", and changed two models. The message the owner confirmed, the
  owner's reply and the launch words are kept word for word in
  [`confirmed-meaning.md`](confirmed-meaning.md). The confirmation covers
  the planning writes, the effect envelope in the design, and Change
  Execute once Plan Review returns the plan stable. The owner did not say
  "plan only".
- **Checks done before the scaffold,** on `main` at `03d40b79`: the name
  check was clean (remote heads, open pull requests and the archive); the
  bootstrap preflight passed (OpenSpec 1.14.1, `spec-driven`); and the
  workspace helper created the branch and the worktree (workspace
  `wks_fd05bc30dffad2d4`). In the worktree, `--verify-session` returned
  `ready-for-scaffold`, and the ordinary preflight passed after the
  scaffold.
- **Session trace.**

  | Session | Paseo agent | Pi session | What happened there |
  |---|---|---|---|
  | A1d's planner | `cdea0792-75b8-407b-aceb-8f1d2bd39ddb` | `01a1e9c8-4849-735d-8e12-7a0b7fdf7105` | The owner's direction to plan A4b, and the launch of its planner |
  | A4b's planner, on `main` | `64cd0de7-e94e-4e39-a6da-1a95354cce85` | `01a1e9d6-1638-7220-a89c-029b49e8beae` | Discovery; the message the owner confirmed; the name check, the preflight, the branch and worktree; the launch of the continuation |
  | A4b's planner, in the change worktree | `ebba8614-8e40-4979-9aa7-fe9a2d870fba` | `01a1e9e0-2eaf-7640-9038-2ff5c84944fd` | This plan |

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
  `bugs/persist-isolated-review-results`. The live-proof sitting reads
  `live-check-design-lessons` for method only.
- **Overlap.** No other change is active.

## What Changes

The work runs in this order. Nothing under K changes before step 5.

1. **Baseline.** The script lists every unit that must be accounted for:
   each draft item, each held item, each line anywhere in the workspace
   that names A4b, and each place the kit changed since a ledger or a
   catalogue was read. A sitting then writes the register: one entry for
   each thing to adopt, with its target and whether its text and place are
   exact.
2. **Drift sweep.** Every ledger moves from the commit it was read at to
   the base, by the mapping brief's "Checkpoint move" method. The routing,
   sessions and mechanics catalogues are swept the same way. Each stale row
   and each new kit statement is corrected with exact text, or placed, or
   classed as outside the conversion. The 31 unseen headings get rows.
3. **Open points drafted.**
   - The always-on wording is settled (held items H-A4b-5 and H-A4b-6).
   - The three live proofs run on the candidate text: the DIRECT wording,
     the label write that shows the label it replaces, and
     `sessions.planner` in the always-on set. A written state line is
     proposed only if the proofs show that the label is lost without one.
   - Each of the eight open questions in the two shared-checkout cases gets
     a recommendation.
4. **Independent audit, then the owner's stop.** A fresh session audits
   steps 1 to 3. The planner then brings the owner one sheet: the
   conflicts, the open points, the live results and the audit's items. The
   owner's answers are written as exact text.
5. **Adoption.** The script applies every operation to K:
   - the drafted actions, rules, facts, commands, information items and
     preamble topics go into `K/framework.md`, each once;
   - the held items are applied with their exact text: routing (H-R1 to
     H-R20, H-A4b-1 to H-A4b-6, C3-1 to C3-3), sessions (H-S1 to H-S30),
     the 78 held mechanics items, and the review, execute and complete
     items;
   - the drafted templates and examples go to `K/templates/`;
   - the schema edits go to `K/schema/action-schema.md`, including item 43
     (d);
   - the owner's 2026-11-15 execution decisions and the answer to Q14 are
     applied as recorded;
   - the helper list in `K/docs/rule-mechanics.md` is updated from A1d's
     inventory;
   - the two adapter sections go to two new files under `K/docs/` ("Facts
     refined at planning", point 1).
6. **Retirement.** All drafts move to `W/history/adopted-drafts/`. The
   `/drafts` page of the front end is removed, with its link, and
   `check-server` is updated. `HANDOFF.md`, `STATUS.md` and the READMEs are
   brought up to date.
7. **Proof.** The script's `verify`, the framework check, the front-end
   check and the mapping checkers run on the final text (Evidence and
   Acceptance Plan).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. No accepted OpenSpec requirement changes, so `.openspec.yaml` sets
`skip_specs: true` (design, "Specification impact").

## Boundaries and non-goals

- **Adoption only, with no new design,** except the exceptions the roadmap
  names: the two live proofs A6a held, the live proof that admits
  `sessions.planner`, the written state line under its condition, and the
  owner's decision on the two shared-checkout cases.
- **A return to planning.** If the sweep, the audit or an owner answer
  needs design beyond those exceptions, execution stops and the plan is
  updated and reviewed again (design D8).
- **Files touched:** K, W and C only. The kit's normative text
  (`.openspec-kit/`, `.agents/`, `AGENTS.md`, `openspec/specs/`), the Pi
  extension, the release payload and the tests are not edited.
- **Under `K/bin/`** only three files change, and only as design D6 states:
  `framework-server.mjs` and `check-server.mjs` for the `/drafts` page, and
  one list in `check-framework.mjs`. The parser, the checker and the
  renderer (`K/bin/lib/`) are not edited; that work is the runtime
  roadmap's C1.
- **Not included:** the runtime build, cutover, any helper, guard or
  adapter, and the host service that runs the front end.
- **`W/drafts.md`** stays where it is. It is the 2026-10-19 reference
  text, and not a draft waiting for adoption.
- **The roadmap** is not edited by planning or execution. Change Complete
  marks A4b done in the roadmap's own lane.
- No improvement packet is written. No Windows host is used.

## Impact

- **Writes:** `K/framework.md`, `K/schema/action-schema.md`,
  `K/templates/**`, `K/docs/**`, `K/README.md` and the three files under
  `K/bin/`; under W, `conversion/**` (the new N, the six ledgers and their
  records), `drafts/**` (corrected, then moved), `history/adopted-drafts/**`,
  `STATUS.md`, `HANDOFF.md` and `README.md`; and this change folder.
- **Sessions:** at most eleven work-session launches (design D1), and the
  lifecycle sessions the kit routes.
- **Live proofs:** throwaway Pi sessions in a scratch clone outside the
  repository (design D5).
- **Publication policy:** `balanced` (root `AGENTS.md`). Nothing is pushed
  beyond that policy's checkpoints. The public framework site changes only
  when `main` does, at Change Complete.
- **Later items:** the runtime roadmap's C1 (parser and renderer), C4 to C6
  and the idea-relationship build start from the adopted text. Cutover
  decides when it becomes normative.

## Minimum sufficiency

- **Outcome baseline:** the A4b item as published. The confirmed outcome
  adds nothing to it. It settles one choice the item left open: the
  `/drafts` page is retired, and not reworked.
- **Plan baseline:** what A4a did, which is one settled text written by
  the planner, applied by one executor, with a splice script.
- **Kept beyond it, each for a present reason:**
  - *the sweep before adoption.* The roadmap requires it, and the drafts
    already contradict the kit in one known place;
  - *the text is settled during execution, and not in this plan.* The
    sweep decides part of it, so the plan gives the method and the checks.
    Two safeguards make that safe: the owner's stop before any adoption,
    and the return to planning;
  - *separate sittings.* The owner assigned the work to three models. The
    sittings that list facts (Opus) are kept apart from the sittings that
    place and word (Fable), and the audit is a fresh session;
  - *one script.* It lists every unit, applies every operation the same
    way each time, builds the candidate text the live proofs and the audit
    read, and proves at the end that the kit text equals what the
    operations produce. A session could not do that exactly for about 300
    operations;
  - *the live proofs.* The roadmap requires them, and each has a recorded
    failure or no earlier run.
- **Dropped:** a second audit after adoption (Change Review checks the
  final text); a rework of the `/drafts` page; any parser change; a
  separate plain-language sitting (the pass is inside the Fable sittings).
- **The alternative the owner declined:** two changes, the sweep and the
  decisions first and the adoption second. It would cost a second
  lifecycle run and a roadmap edit to split the item.

## Facts refined at planning

The confirmed message stays as the owner saw it. The plan is more exact in
these places, and point 1 is a choice the message did not settle.

1. **Where the two adapter sections go. This needs the owner's word, and
   the plan asks for it at the stop.** `drafts/routing.md` ends with a
   section `# Adapter` (items A1 to A7: what replaces each part of today's
   routing at cutover). `drafts/sessions.md` ends with `# Harness adapters`
   (the Pi, Claude Code and Paseo tables). The roadmap item expects both in
   `framework.md`. The framework's parser reads only its known sections: a
   trial at the base showed that it reads the items of an unknown section
   as profiles, and the framework check then fails. Parser work is outside
   this change. So the plan puts them in two new files,
   `K/docs/cutover-adapter.md` and `K/docs/harness-adapters.md`, and the
   adopted text points to them. `framework.md` then holds every action,
   rule, fact, command, information item and preamble topic, and no rule
   or command text names Paseo. The other way is to teach the parser two
   more sections first, which is a plan update. The owner sheet carries
   this as a question with that recommendation, and nothing is adopted
   before the owner answers.
2. **Counts.** The script counts 57 draft items in 5 draft files, 18
   drafted templates and examples, 224 lines that define a held or carried
   item in 6 mapping files (a range such as "H-T1 to H-T6" is one), 433
   other lines that name A4b, and 371 changed places: 214 in the six
   ledgers' sources, and 157 in the kit since the routing, sessions and
   mechanics catalogues were read. The message's figure of about 1,160
   added lines is the same ledger drift, counted in lines.
3. **Drafts are corrected through operations.** The message says each
   stale row is "corrected in the drafts with exact text". No sitting
   edits a draft file by hand. Each correction is an operation, and the
   script writes it into the draft. The script applies the same kind of
   operation to K after the stop.
4. **Held items become operations before the stop.** The held items give
   their text and target in several forms, and some leave the place to
   A4b ("A4b places that half"). A sitting turns each into an exact
   operation before the audit, so the audit and the owner's stop cover
   every placement, and adoption itself decides nothing.
5. **The live proofs run on a candidate.** The roadmap asks that the
   wording be proved "in the adopted rule set". The script builds the full
   candidate text in a scratch folder before the stop, and the proofs run
   on its always-on set. The script later shows that the adopted set is
   the same, byte for byte, as the set that was proved. If an owner answer
   changes that set, the proofs run once more before adoption (design D5).
6. **One list in `check-framework.mjs`.** That check holds a fixed list of
   the preamble topics. Adoption adds the topic `follow-ups`, so the list
   gains that id. This is a change to a check's expected value, like the
   `check-server` update the message names.
7. **Models.** The owner's reply puts the baseline on Opus 5.5 at high and
   the placing of drift on Fable 5.2 at medium. The plan reads the rest of
   that table row (corrected draft text, the always-on wording and the
   shared-checkout recommendations) as the same kind of work, on Fable 5.2
   at medium. The planner runs on Fable 5.2 at low, as the owner said
   ("Use fable 5.2 low for planning"), and that covers the planner's part
   of the stop. The live-proof sitting runs on Opus 5.5 at medium, and the
   probes it drives run on Opus 5.5 at low, the model of the recorded
   failures.
8. **Eleven launches.** Eight sittings are planned. Three more are allowed
   without asking: a second live-proof run, a spare fix sitting, and one
   relaunch of an interrupted sitting. A twelfth launch needs the owner's
   yes.
9. **"Every `routing-layer:` row has a destination."** A row's destination
   is its placement and locator in `W/conversion/routing/held-rows.md`.
   Rows the sweep adds get theirs there, and the script checks every row.

## Outcome and burden

The confirmed outcome is one design text: `framework.md` holds all
thirteen actions and the routing and sessions designs, the drafts are
history, and the text matches the kit at the base. A finished sitting does
not prove it. The script's `verify`, the checks and the audit do, and
Change Review checks the final text. An operation that fails, a unit that
nothing accounts for, or a draft left in `W/drafts/` means the outcome is
not reached.

The owner's part is one stop and the acceptance, so the plan protects it:

- **Where the owner starts:** in this change's planner session, when the
  planner presents the owner sheet (`N/for-owner.md`).
- **What the system does:** lists, sweeps, places, words, runs the live
  proofs, audits, builds the candidate, and applies every answer.
- **What needs the owner:** an answer on each conflict, each shared-checkout
  question, the adapter files, any live proof that failed, and acceptance
  at the end.
- **What must not come back to the owner:** reading the raw tables, placing
  a held item that its own text settles, or checking that the adopted text
  equals the drafts.

The early check is the audit's last part (design D7): a fresh session
reads only the owner sheet and says whether each item can be answered from
the sheet alone.

## Evidence and Acceptance Plan

Results go in `C/evidence.md`. Captured outputs go under `C/evidence/`.
The script is change-local apparatus, and no durable test is added. The
live proofs follow the testing standard's live-check rules (design D5 and
"Agent-behaviour surfaces").

### Automated Evidence

#### Automated Evidence 1: Every unit is in the register

- **Check:** the script's `units`, then `check register`; and the audit's
  part 1.
- **Expected result:** the counts are recorded with the base checker
  counts (31 "not in ledger" problems in all; `check-framework.mjs` at 41
  `ok` lines; `check-server.mjs` at `0 problems`). Every draft item, held
  item and mention of A4b is named by a register entry. Each item the
  audit found missing has an entry in the final text, or a recorded
  reason.

#### Automated Evidence 2: The sweep covers every kit change

- **Check:** the script's `check sweep`; `node bin/check-mapping.mjs
  <ledger>`, plain and `--strict`, for the six ledgers, run from W while
  the drafts are still in `W/drafts/`; and the audit's part 2.
- **Expected result:** every changed place is named by a sweep entry or a
  carry-forward reason. Each checker reports 0 problems, plain and strict,
  and each changed warning count is named and explained. This run, with
  the drafts in place, is the traceability proof of the text that is
  adopted. Every sweep entry has a decision: corrected, placed, or outside
  the conversion with its class.

#### Automated Evidence 3: Every entry is carried by an exact operation

- **Check:** the script's `check ops`, and its `build` into a scratch
  folder.
- **Expected result:** no failure. Every register entry is the source of
  an operation or is marked as not adopted, with the reason. Every sweep
  entry decided "corrected" is the source of an operation. Every draft
  item is spliced exactly once, or copied with its section, or declared
  not spliced with what carries it. Every operation's old text is found
  exactly once, and its new text is in the result the stated number of
  times.

#### Automated Evidence 4: The candidate text checks clean

- **Check:** from K, `node bin/check-framework.mjs --framework
  <candidate>/openspec-kit2/framework.md`, and the script's `verify
  --candidate <candidate>`, before the stop and again after the owner's
  answers are applied.
- **Expected result:** every line is `ok`, except the one line that design
  D6 names ("parser forms: preamble topics", until the list is updated at
  adoption). `verify --candidate` prints `ok`: no rule, command, action or
  preamble text names Paseo, no section holds an id twice, and no file
  under K points into the drafts folder. Any other failure is fixed by an operation or goes to the
  planner.

#### Automated Evidence 5: The always-on set is proved live

- **Check:** the live proofs of design D5, one record for each run in
  `C/evidence.md`; and the script's `always-on` on the adopted
  `framework.md`.
- **Expected result:** each of the four probes has its verdict, 3 of 3 to
  pass, with failed and invalid runs kept. The sha256 of the adopted
  always-on set equals that of the set the last live run used. A probe
  that failed is recorded as failed, with the owner's answer at the stop;
  it is never recorded as passed.

#### Automated Evidence 6: The audit ran on the final pre-stop text

- **Check:** `N/audit.md`, with the nine parts of design D7, and the
  planner's disposition of each item in `C/plan-review.md`.
- **Expected result:** each part is reported with what was sampled. Each
  material item is accepted and fixed by F1, or not accepted with the
  reason.

#### Automated Evidence 7: Nothing was adopted before the owner's answers

- **Check:** `git log --format=%H -- openspec-kit2` between the base and
  the commit `A4b decisions`.
- **Expected result:** no commit. The first commit that touches K comes
  after `N/decisions.md` holds the owner's answers, copied word for word
  from the escalation section of `C/plan-review.md`.

#### Automated Evidence 8: The kit text equals what the operations produce

- **Check:** the script's `verify` on the final tree.
- **Expected result:** `ok`. Every file an operation touched equals the
  build from the base. No section of `framework.md` holds an id twice. No
  rule, command, action or preamble text names Paseo; only Kit source and
  Notes fields may. Every row held for the routing layer has a placement
  and a locator. `W/drafts/` holds no file.

#### Automated Evidence 9: The checks and the front end pass

- **Check:** from K, `node bin/check-framework.mjs` and `node
  bin/check-server.mjs`; from W, the six mapping checkers, plain and
  strict.
- **Expected result:** `check-framework.mjs` exits 0 with 41 `ok` lines.
  `check-server.mjs` ends with `0 problems`, and reports that `/drafts` is
  not served. Each mapping checker reports 0 problems, and each difference
  from the run of Automated Evidence 2 is explained by the checks that do
  not run once the drafts have moved.

#### Automated Evidence 10: Scope held, and the records are up to date

- **Check:** `git diff --name-only <base> HEAD`; the script's `verify` and
  the residue checks of design D6; `openspec validate adopt-remaining-drafts --strict`; the
  checkpoint whitespace check; and the practice archive.
- **Expected result:** every changed path is inside the approved paths
  (design, "Effect envelope"). No file under K names a draft file outside
  `history/adopted-drafts/`. `HANDOFF.md` item 43 (d) and the items A4b
  closes are marked, `STATUS.md` has one new A4b section, and the READMEs
  describe the retired drafts. Validation and the practice archive pass.

#### Automated Evidence 11: Each sitting is recorded

- **Check:** `C/evidence.md`, one record for each sitting.
- **Expected result:** each record names the launch command, the requested
  and observed pair (equal to design D1), the helper's result and session
  id, the check's result and the archive. A sitting that did not run is
  recorded as not needed, with the reason. There are at most eleven
  launches.

### Human Acceptance

#### Human Acceptance 1: The owner accepts the adopted text

- **Observation or decision:** the owner reads, in `K/framework.md` or in
  the front end, the adopted review, execute and complete actions and the
  routing and sessions rules, with `N/for-owner.md` as finally written
  (each question, the owner's answer and where it was applied), and
  decides whether the text is accepted.
- **Expected result:** the owner accepts, or names items to restore or
  change.
- **Timing:** After independent review.

### Pending real-use proof

The adopted text governs nothing until cutover. The runtime roadmap's C4
to C6 and the idea-relationship build start from it without needing any
draft, and the runtime proves each helper and adapter when it builds it.
A live proof that failed here stays a stated limitation of the always-on
set until the owner's answer is proved. A passage that turns out wrong in
real use comes back as a correction to the adopted text.
