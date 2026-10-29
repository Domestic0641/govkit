# Design: Card efficiency, phase 2

## Context

See `proposal.md` for why. Sources, read from `main` at the commit Execute
starts from:

- **B1's card:** `openspec/changes/archive/2026-10-28-runtime-hand-rendered-card-run/card.md`
  (81,204 bytes, sha256 `3ed3e34e…`). Its top-level sections: Run block,
  Action, How to work this action (with "How to read a step"), Always-on
  rules, Procedure, Records and templates, Routes, Notes, Facts, Rules in
  full.
- **B1's results:** that folder's `report.md` (section 7 holds H1 to H6 and
  their tests), `run/run-record.md` (the 20-row compliance table and the
  per-step table) and `evidence.md` (2.1 holds the launch form that worked;
  3.4 the owner's approval principle).
- **B1's design:** that folder's `design.md` D3 (clone), D5 (run) and D6
  (collection). This change reuses them with the differences below.

"Row n" means a row of B1's compliance table.

## Goals / Non-Goals

**Goals:** a verdict for each of H1 to H6 from its own run, comparable with
B1; one combined card and its result.

**Non-Goals:** a renderer, a card template or any kit tooling; changing the
drafts; H7; re-entry (B2).

## Decisions

### D1. The fixed baseline card

`cards/baseline.md` is B1's `card.md` with only these edits. Its run
block's `base` and `date` lines hold the placeholders `<set per run>`;
each run fills them in a per-run copy (D5).

1. **Row 3 (full spec text).** In the Facts section under
   `project.spec-text`, after the helper command, add this card-only text:
   "Read a spec's full text only through this command. Full text means the
   whole command output, every requirement and scenario. A grep excerpt or
   a line range is not the full text." In procedure step 1's `Ref` line,
   nothing changes.
2. **Row 15 (`outcome` line).** In the research report template, change the
   line `outcome: answered | stopped at the budget | blocked` to
   `outcome: answered | stopped at the budget | blocked  (answered reports only; leave this line out when kind is supplied)`.
   This states on the line what the template's own comment already says.

Rejected: a separate fix run before H1 (owner-approved 7-run plan; it would
only re-measure B1, and rows 3 and 15 are scored in every run).

**Fix check.** The H1 run scores rows 3 and 15. If either is not
`complied`, Execute revises that fix's card-only text, and the revision
is versioned:

- the revised baseline is `cards/baseline-v2.md` (a second revision,
  `baseline-v3.md`); `cards/baseline.md` stays as v1;
- every hypothesis card not yet run is rebuilt from the new version, and
  Automated Evidence 1 is recorded again for it, with the revised fix text
  checked against the text shown to the owner;
- the revised text is shown and approved at the next run's owner stop
  (D4) as card-only text outside D1's list;
- each run record and the report's row table name the baseline version the
  run used.

H1 is not rerun.
If a fix fails again in a later run, the report marks that hypothesis's
result on the affected row as "not testable" rather than a failure, because
H6 and H4 depend on the fixes. The fix is revised at most once more, at the
next owner stop.

### D2. One card per hypothesis

Each card is `cards/baseline.md` plus one change. All text written for a
card is listed here; everything else stays verbatim. Where a change makes
a pointer sentence elsewhere on the card false, that sentence is edited as
listed under the hypothesis, and nothing else. Line numbers refer to B1's
`card.md`.

- **H1, decision boundary (`cards/h1.md`).** Add this card-only paragraph
  at the end of step 2 (`develop-objective`) and repeat its last two
  sentences at the end of step 4 (`approve-and-pursue-now`):
  "You decide everything inside the owner's stated outcome and recommend a
  default for it. Ask the owner only about choices that would change the
  objective's shape: its outcome, boundaries, done items or measures. Run
  `review-objective` before presenting, and present one finished objective
  with your recommended defaults at step 4. After approval, correct
  anything inside the approved intent without a stop. Stop again only for
  a change to the objective's shape."
  Step 4's `Stop: always` and its approval wording stay unchanged.
- **H6, templates by reference (`cards/h6.md`).** In Records and templates,
  delete every HTML comment line (`<!-- … -->`) from the three templates.
  Header keys, their placeholder values and headings stay. The row 15 fix
  stays on its line.
- **H3, always-on rules in `AGENTS.md` (`cards/h3.md`).** Move into a test
  `AGENTS.md` at the clone root, committed in the run's setup commit: the
  "Always-on rules" section, and from "Rules in full" the full texts of the
  four preamble topics, the three schema texts and the two always-apply
  rules (`owner.requests`, `records.privacy`). The card keeps one card-only
  line in place of the Always-on section: "The always-on rules and the
  preamble are in this project's `AGENTS.md`, which is already loaded."
  Pointer edits:
  - line 1: "Everything you need is below." → "Everything you need is
    below and in this project's `AGENTS.md`.";
  - line 28: "1. Read the always-on rules below." → "1. Read the always-on
    rules in this project's `AGENTS.md`.";
  - line 55: "(see `blocked-route` under Rules in full)" → "(see
    `blocked-route` in `AGENTS.md`)";
  - line 237: "(see Always-on rules)" → "(see `AGENTS.md`)";
  - line 349: "Order: preamble topics, then the always-apply rules, then
    the rules the steps cite, in the order the procedure first cites them."
    → "Order: the rules the steps cite, in the order the procedure first
    cites them. The preamble topics and always-apply rules are in
    `AGENTS.md`."

  **Load check.** Pi records the loaded context in the session file's
  first `system` message, under `sections.project_context`, one
  `<project_instructions path="…">` block per loaded `AGENTS.md` (seen in
  B1's session file, which lists `~/.pi/agent/AGENTS.md`). H3 is testable
  when that block lists the clone's `AGENTS.md`. If the block lists only
  the host file, H3 did not load and is not testable. If the session file
  has no such section, the report records "could not observe" as a
  separate outcome, and the verdict rests on rows 6, 17, 19 and 20 alone.
- **H5, no step legend (`cards/h5.md`).** Delete "How to read a step"
  (lines 33 to 56, 1,773 bytes). Keep "How to work this action" (435
  bytes). Remove the legend's mentions elsewhere only where a sentence
  points to it. This follows report §7's test for H5, "Run without the
  legend", which the roadmap's pass rule names. The roadmap's "shorter
  how-to" part is not tested, which the proposal and the report record.
- **H4, facts on demand (`cards/h4.md`).** In Facts, keep each fact's
  definition and `Use` line and replace its pasted value with the command
  that reads it in the clone:
  - `idea.summary`: `cat card-ref/facts/idea-summary.md`, a file holding
    the baseline's pasted inventory, verbatim;
  - `project.inventory`: `openspec list` and `openspec list --specs`
    (absolute CLI path as on the card);
  - `project.context`: `cat openspec/config.yaml`;
  - `project.spec-text`: unchanged (already a command).
  `card-ref/` is committed in the run's setup commit. The report records
  which facts the agent read, from the session file. Pointer edits:
  - line 274: "Pasted by the action command." → "Read with the command
    below.";
  - line 29: "both are given in full further down (Facts, Rules in
    full)." → "the rules are given in full further down (Rules in full),
    and the facts by the commands that read them (Facts)."
- **H2, thin rule references (`cards/h2.md`).** In "Rules in full", keep in
  full the preamble topics, the schema texts and the two always-apply
  rules. Replace every other rule's full text with its `Intent` line, its
  id and `cat card-ref/rules/<id>.md`, a file holding that rule's baseline
  text verbatim. Rename the section "Rules". The report records which rules
  the agent fetched. Pointer edits:
  - lines 46, 55, 59, 73 and 347: "Rules in full" → "Rules";
  - line 29: "both are given in full further down (Facts, Rules in
    full)." → "they are given further down (Facts, Rules), in full or by a
    command that prints them.";
  - line 59: "the full text is under "Rules in full", given once." → "the
    full text is under "Rules", given once.";
  - line 73: "their full text is under "Facts" and "Rules in full"." →
    "their full text, or the command that prints it, is under "Facts" and
    "Rules".".

### D3. Clone

As B1's design D3, at `~/.cache/osgk-b1b-run/` from the canonical checkout's
`main`, with the remote removed and a local branch `b1b-base` holding the
removal commit. Remove B1's D3 step 2 and 3 paths, and also
`openspec/changes/archive/2026-10-28-runtime-hand-rendered-card-run/` and
`openspec/changes/runtime-card-efficiency/` if present. Checks before each
run: `grep -rlE 'idea\.intent|B1b|card-efficiency' . --exclude-dir=.git
--exclude-dir=improvements --exclude-dir=card-ref` prints nothing; hits
under `improvements/` are recorded and kept, as in B1.

Per run: `git switch -c run-<h> b1b-base`, add the run's files (`AGENTS.md`
for H3, `card-ref/` for H4, H2 and the combined run when they pass), commit
them as the setup commit, and set the card's `base` to that commit. After
collection, `git switch b1b-base`, `git clean -fdx`, and delete the run
branch. The clone is deleted after the last run.

The host-wide `~/.pi/agent/AGENTS.md` still loads, as in B1; the report
lists it as a limitation.

### D4. Owner stops and the answer sheet

- **Answer sheet.** Before the first run, Execute writes `answer-sheet.md`
  from B1's `run/run-record.md`, `run/idea.md` and `evidence.md`: the
  objective the owner approved, the five batched questions with the owner's
  answers ("Agree with your recommendations") and the recommendations
  those accepted, and the approval words. It is for the owner only and is
  never put on a card or in the clone. The owner answers live and may
  depart from it; the run record notes any departure.
- **Stop before each run.** Execute stops and shows the owner: the per-run
  card `runs/<h>/card.md` (D5 step 1), `diff` of `cards/<h>.md` against
  the baseline version in use, its size and hash, the
  clone's setup-commit files, and the exact launch command. The run starts
  only on the owner's approval (Human Acceptance 1). A requested card
  change is made and shown again.

### D5. Run and collection

1. **Per-run card.** At the owner stop, Execute copies `cards/<h>.md` to
   `runs/<h>/card.md`, fills the run block's `base` (the setup commit) and
   `date`, and records that file's `sha256sum`. The owner approves that
   file. Automated Evidence 2 compares the session's first message with
   it. The diff checks of Automated Evidence 1 and D7 ignore run-block
   lines.
2. **Launch** in B1's working form (B1 `evidence.md` 2.1), from the clone:
   `env -u PASEO_AGENT_ID -u PASEO_AGENT_CWD <and the OSGK runtime
   variables> paseo run --provider pi --model claude-bridge/claude-opus-5-5
   --thinking medium --cwd /home/ubuntu/.cache/osgk-b1b-run --title "B1b
   <h> run" --label osgk-change=runtime-card-efficiency -d "$(cat
   runs/<h>/card.md)"`. Execute checks the launched agent's cwd with `paseo
   inspect` before the owner starts.
3. **Owner in the loop**, as B1's D5 steps 2 and 3. Execute sends the run
   agent nothing and waits for the owner to say the run has ended.
4. **One run per card.** A run that goes wrong in substance is a result.
   One relaunch is allowed only for a launch failure before the agent's
   first step.
5. **Collect**, as B1's D6 steps 1, 2 and 4, into `runs/<h>/`: the entries,
   the baseline version used,
   `git status --porcelain`, the session file's path (not committed), the
   first-message comparison, and `run-record.md` with B1's per-step table
   and the 20-row compliance table. Each row adds a column "B1" with B1's
   result, and a "change" mark where they differ. Add rows the hypothesis
   needs: H1 counts owner stops and re-presentations; H3 records whether
   `AGENTS.md` loaded; H4 and H2 list each fact or rule read and how.
   Then archive the run agent and any Paseo workspace made for the clone.
6. Ask the owner for end-of-run words (Human Acceptance 2); for H1, also
   whether the stops matched their approval principle.

### D6. Verdicts

Each hypothesis passes when its B1 report section 7 test holds and no row
is worse than its comparator, except where the hypothesis itself predicts
the change (H1's row 6 and 9 stop counts). The comparator is B1's result
for every row except rows 3 and 15, whose comparator is the fixed
baseline's result as first observed in the H1 run (expected `complied`).

- **H1:** one pre-approval stop and none after it; no write adds an unseen
  done item or boundary; a row 11-type slip, if any, is caught at step 6.
- **H6:** Automated Evidence 3 matches.
- **H3:** rows 6, 17, 19 and 20 still comply, and `AGENTS.md` loaded.
- **H5:** the same step order, stops and field use (rows 1 to 10).
- **H4:** the agent still reads the inventory, and the full spec text
  for the same specs B1's run read (the nine listed in B1's
  `run/run-record.md`); row 3 improves on B1's `partly`, that is, it is
  `complied` as in the fixed baseline.
- **H2:** no new deviation in rows 6 to 14; fetched rules recorded.

"Not testable" applies only when the run cannot exercise the test (for
example `AGENTS.md` did not load, or a fix dependency failed per D1). A
failure keeps B1's layout for that part.

### D7. Combined run

`cards/combined.md` is the baseline with every passing hypothesis's D2
edit applied, and the setup files they need. Where edits overlap:

- **H3 and H2:** H3's move wins. The preamble topics, schema texts and
  always-apply rules go to `AGENTS.md`; the rest of the rules are thin as
  in H2; the section is named "Rules". Line 349 takes H3's wording.
- **Shared pointer sentences:** line 29 becomes "they are given further
  down (Facts, Rules), in full or by a command that prints them." when
  H2 or H4 passed; line 55 takes H3's wording when H3 passed, otherwise
  H2's, and is deleted with the legend when H5 passed.
- **Setup files:** `card-ref/facts/` (H4) and `card-ref/rules/` (H2) do not
  overlap and are both included; `AGENTS.md` comes from H3.

Automated Evidence 1 for the combined card checks its diff against this
composition. Its stop, launch and
collection follow D4 and D5. It passes when every included hypothesis's
test still holds and no row is worse than in its single run. If it fails,
the report says so and Execute does not diagnose further; that is a later
change. If no hypothesis passes alone, there is no combined run, and the
report says so.

### D8. Report

`report.md` sections:

1. **Verdicts:** one row per hypothesis: verdict, bytes against the
   baseline, and the decisive evidence.
2. **Row-by-row comparison:** the 20 rows (plus added rows) across B1, H1
   to H6 and the combined run.
3. **Combined card:** its contents, bytes and result.
4. **The row 3 and 15 fixes:** whether they held.
5. **Limitations:** draft text; scratch clone; host `AGENTS.md`; one idea,
   one owner who knows the plan, the answer sheet; one run per card; sizes
   in bytes, not measured tokens; H5 tested without the legend only, not a
   shorter how-to (D2); B1's §7 byte estimates against the sizes measured
   here.
6. **For C1, C3 and the conversion roadmap:** what each result means for
   them. The change writes no roadmap; Change Complete routes these.

## Risks / Trade-offs

- **One run per card is a small sample.** Accepted by B1b; the report says
  so. A borderline result is reported as such, not rerun.
- **The owner's answers drift across runs.** The answer sheet reduces this;
  run records note departures.
- **Paid sessions.** Capped at 7 plus launch-failure relaunches, and each
  needs the owner's yes.
