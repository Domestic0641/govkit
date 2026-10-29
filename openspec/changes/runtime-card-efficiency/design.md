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

`cards/baseline.md` is B1's `card.md` with only these edits, plus the run
block's `base` and `date` values for each run (D4):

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
`complied`, Execute revises the fix, shows the revised baseline at the next
run's owner stop (D4), and uses it for every later card. H1 is not rerun.
If a fix fails again in a later run, the report marks that hypothesis's
result on the affected row as "not testable" rather than a failure, because
H6 and H4 depend on the fixes. The fix is revised at most once more, at the
next owner stop.

### D2. One card per hypothesis

Each card is `cards/baseline.md` plus one change. All text written for a
card is listed here; everything else stays verbatim.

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
  Check, from the session file: Pi loaded that `AGENTS.md` into the
  session. If it did not, H3 is not testable.
- **H5, no step legend (`cards/h5.md`).** Delete "How to read a step". Keep
  "How to work this action". Remove the legend's mentions elsewhere only
  where a sentence points to it.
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
  which facts the agent read, from the session file.
- **H2, thin rule references (`cards/h2.md`).** In "Rules in full", keep in
  full the preamble topics, the schema texts and the two always-apply
  rules. Replace every other rule's full text with its `Intent` line, its
  id and `cat card-ref/rules/<id>.md`, a file holding that rule's baseline
  text verbatim. Rename the section "Rules". The report records which rules
  the agent fetched.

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
- **Stop before each run.** Execute stops and shows the owner: the card's
  path, `diff cards/baseline.md cards/<h>.md`, its size and hash, the
  clone's setup-commit files, and the exact launch command. The run starts
  only on the owner's approval (Human Acceptance 1). A requested card
  change is made and shown again.

### D5. Run and collection

1. **Launch** in B1's working form (B1 `evidence.md` 2.1), from the clone:
   `env -u PASEO_AGENT_ID -u PASEO_AGENT_CWD <and the OSGK runtime
   variables> paseo run --provider pi --model claude-bridge/claude-opus-5-5
   --thinking medium --cwd /home/ubuntu/.cache/osgk-b1b-run --title "B1b
   <h> run" --label osgk-change=runtime-card-efficiency -d "$(cat
   <card path>)"`. Execute checks the launched agent's cwd with `paseo
   inspect` before the owner starts.
2. **Owner in the loop**, as B1's D5 steps 2 and 3. Execute sends the run
   agent nothing and waits for the owner to say the run has ended.
3. **One run per card.** A run that goes wrong in substance is a result.
   One relaunch is allowed only for a launch failure before the agent's
   first step.
4. **Collect**, as B1's D6 steps 1, 2 and 4, into `runs/<h>/`: the entries,
   `git status --porcelain`, the session file's path (not committed), the
   first-message comparison, and `run-record.md` with B1's per-step table
   and the 20-row compliance table. Each row adds a column "B1" with B1's
   result, and a "change" mark where they differ. Add rows the hypothesis
   needs: H1 counts owner stops and re-presentations; H3 records whether
   `AGENTS.md` loaded; H4 and H2 list each fact or rule read and how.
   Then archive the run agent and any Paseo workspace made for the clone.
5. Ask the owner for end-of-run words (Human Acceptance 2); for H1, also
   whether the stops matched their approval principle.

### D6. Verdicts

Each hypothesis passes when its B1 report section 7 test holds and no row
that complied in B1 is worse, except where the hypothesis itself predicts
the change (H1's row 6 and 9 stop counts):

- **H1:** one pre-approval stop and none after it; no write adds an unseen
  done item or boundary; a row 11-type slip, if any, is caught at step 6.
- **H6:** Automated Evidence 3 matches.
- **H3:** rows 6, 17, 19 and 20 still comply, and `AGENTS.md` loaded.
- **H5:** the same step order, stops and field use (rows 1 to 10).
- **H4:** the agent reads the inventory and spec text for the specs it
  needs; row 3 is no worse.
- **H2:** no new deviation in rows 6 to 14; fetched rules recorded.

"Not testable" applies only when the run cannot exercise the test (for
example `AGENTS.md` did not load, or a fix dependency failed per D1). A
failure keeps B1's layout for that part.

### D7. Combined run

`cards/combined.md` is the baseline with every passing hypothesis's D2
edit applied, and the setup files they need. Its stop, launch and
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
   in bytes, not measured tokens.
6. **For C1, C3 and the conversion roadmap:** what each result means for
   them. The change writes no roadmap; Change Complete routes these.

## Risks / Trade-offs

- **One run per card is a small sample.** Accepted by B1b; the report says
  so. A borderline result is reported as such, not rerun.
- **The owner's answers drift across runs.** The answer sheet reduces this;
  run records note departures.
- **Paid sessions.** Capped at 7 plus launch-failure relaunches, and each
  needs the owner's yes.
