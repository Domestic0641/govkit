# Launch prompt: change workflow, remediation after the trial audit

Written by the converter at the end of the compressed-pass trial's audit
sitting (sitting B, 2026-10-27). It fixes what `conversion/change/audit.md`
found, before the owner reviews the drafts. Two sittings, in order:

- **Part A**: the judgment fixes (AU1, then AU2, AU3 and AU5 if the owner has
  decided them).
- **Part B**: the rule-bound corrections (AU4, AU6 to AU10).

Run Part B only after Part A's commit. Paste each part's text into a fresh Pi
session, working directory `<workspace>`. AU11 (the R69i
follow-through) and AU12 (the checker) are not here. Each needs its own owner
decision first.

## Part A

Run in a fresh session: Claude Fable 5.1, `claude-fable-5-1`, **high** reasoning.

---

You are the **distiller** for the OSGK action mapping, doing a remediation
sitting for the **change** workflow.

**Read first:**
- `docs/mapping-brief.md` (§13 errata last), `STATUS.md` (with the decision
  log from 2026-10-26 on), `schema/action-schema.md` and
  `conversion/change/progress.md`, including every handoff note;
- `conversion/change/audit.md` in full: you are fixing its AU1, and AU2, AU3
  and AU5 only as below;
- `conversion/change/for-owner.md`;
- `conversion/change/distillation.md`, `drafts/change.md` and
  `drafts/change.mapping.md`.

The kit is at `<kit>`, read-only, at
`main@fdc4dc43`. Read the kit text of every row you absorb at that commit.

**1. AU1: the held rows for `change.write` in other ledgers.**

Read these rows in `conversion/planning/ledger.md`:
- G29: rows 18b, 49, 68a, 68l, 68p, 69a, 325, 326, 534, 540, 541, 560a, 801,
  810b, 817, 830, 833, 836, 882, 883, 901;
- G33: rows 19, 536, 543, 544, 545, 546a, 556, 558a, 803, 831, 840, 841, 842,
  845, 881, 887, 888a, 890, 926, 927, 931, 933.

Read these rows in `conversion/frame/ledger.md`: 825, 878, 997, 1092, 1409a,
1440, 1442, 1443b, 1444, 1452, 1899, 1909, 2029, 2081, 2130, 2131, 2132.

For each row:
- If a change group carries it, say which.
- Otherwise, absorb it into the right group (G5 for the step; G38 for the
  `change` item's tasks and specs entries), or record why it is not carried.

Cite the rows without the `R` prefix ("planning row 556"), as the distillation
already does.

Then carry what is missing into `drafts/change.md`, in the item's own voice
and briefly:
- **The tasks entry:**
  - environment readiness for a task that runs on another host or
    environment;
  - ordering for fast feedback: a thin working path early, slow checks once
    their parts are ready, unless an early check could change the design or
    expose a safety or permission problem;
  - task structure: numbered groups named for checkable working results; one
    checkbox, one small independently verifiable result; split independent
    work; a parent checkbox only for real integration; no fixed size or
    count;
  - incidental test, fixture, debugging and mechanical choices are left to
    the executor unless correctness requires a method.
- **`does-the-written-plan`:**
  - do the discovery now, with no generic explore or plan task;
  - "no behaviour change expected" for meaning-neutral rewording;
  - the runs of live checks sit inside the effect envelope.

Add the rows to `drafts/change.mapping.md`. Planning row 810b is carried by
planning G77, so say so; do not move it.

**2. AU2, AU3 and AU5: only if `STATUS.md`'s decision log records the
owner's decision.**

Apply each decided item to `drafts/change.md`, the mapping's departures and
questions, and `for-owner.md`:
- AU2: the re-entry start step;
- AU3: an unticked task made wrong by a revision;
- AU5: where the no-delta classification lives; the fresh-planner
  contingency.

Edits to `drafts/planning.md`, `drafts/frame.md` or `schema/` need the
owner's recorded leave. Without it, list the edit in `for-owner.md` instead.
List each undecided item as still open, and leave it.

**Do not edit:**
- `conversion/change/ledger.md`, except to re-point a row the audit names;
- the kit, `framework.md`, `bin/` or `templates/`;
- other workflows' ledgers or distillations.

**Finish:**
- Run `node bin/check-mapping.mjs change` (0 problems expected) and
  `--strict` (23 expected, the held execute rows).
- Update `progress.md`, with one row added to the pass table: "remediation
  A", plus a handoff note.
- Commit `mapping(change): remediation A (AU1…)`.

---

## Part B

Run in a fresh session: Claude Opus 5.5, `claude-opus-5-5`, **medium** reasoning.

---

You are the **converter** for the OSGK action mapping, doing the
rule-bound corrections the change audit lists.

**Read first:** `docs/mapping-brief.md` (§13 last), `STATUS.md`,
`conversion/change/progress.md` (Part A's and remediation C's handoff notes),
and `conversion/change/audit.md` AU4 and AU6 to AU10. Remediation C (the
owner's decisions of 2026-10-27 applied) has run; the specification impact is
now the design's and `does-the-written-plan` no longer classifies.

The kit is at `<kit>`, read-only, at
`main@fdc4dc43`. Make exactly these changes and no others:

- **AU6.** In `drafts/change.md`, `does-the-written-plan`, the re-entry
  paragraph, beside "Revise the specs in place": an existing delta is removed
  only under a meaning correction routed here, in which the design, approved
  again with the meaning, newly states that the plan preserves the behaviour;
  the design's statement carries the new classification and the correction's
  review line the prior one (R44). The writer never removes a delta on its
  own reading, since it no longer classifies (remediation C, owner AU5).
- **AU7.** In `drafts/rules.md`, `verification.proportionate-tests`, "Cheap
  checks stay light": add "universal tier" and "or a change to every group of
  tests" (R183).
- **AU8.** In `drafts/rules.md`, `evidence.experiments`, "Check the scored
  route": setup checks, like excluded pilots, are not scored observations
  (R198).
- **AU9.** On this Linux host, test whether `openspec validate --strict` and
  `openspec archive` (the pinned version) accept a `drafts/` tree inside a
  change. Use a scratch copy, as was done for the front matter. Record the
  result in `STATUS.md`'s decision log as a finding, not a decision, and in
  `for-owner.md` Q3.
- **AU10.** In `conversion/change/ledger.md`: if the brief's §7 kinds make
  R121 and R133 `superseded:one-commit` rather than `tool:one-commit`,
  re-point them. Otherwise extend their Note so it says the design inverts
  the kit's shared working commit.
- **AU4.** Without the owner's recorded leave to edit `drafts/frame.md` and
  `drafts/planning.md`:
  - list as held, in `drafts/change.mapping.md`, what G33 to G36 add:
    - R138: the rejection and its runtime exception;
    - G35: a setup failure blocks readiness; merge conflicts are report-only;
    - G36: a transfer verifies the exact accessible checkpoint;
  - correct the mapping's line saying these reach the drafts through
    `change.write`'s Definition and Notes.

  With the leave, add them to the `plan-readiness`,
  `openspec-archive-rehearsal` and `admission` items instead, citing the
  change groups.

**Finish:**
- Run the checker for change, planning and frame, plain and `--strict`. The
  counts should be unchanged except where a re-pointing explains a change.
- Update `progress.md` ("remediation B") and the audit's remediation table
  (mark each fixed item with the commit).
- Commit `mapping(change): remediation B (AU4, AU6–AU10)`.
