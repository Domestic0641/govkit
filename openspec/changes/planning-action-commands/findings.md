# Change Review findings: planning-action-commands

## Round 1 (2026-11-19)

### Preflight

- **Entry:** automatic, the helper's return of Change Execute's delivery
  to this planner session. Provenance: `automatic`.
- **Placement:** branch `change/planning-action-commands`, clean, at
  `4a54c114767015563a4e9a81212e023c0d438411`. Base `main@13a1a5a31`.
- **The delivery:** every task of `tasks.md` checked (45); strict
  validation valid. The presiding session ran the five checkers at the
  tip: `check-framework` only `ok` lines, the other four `0 problems`.
- **Coverage:** `new`, the first complete delivery. Round 1 of its
  count.
- **Stage 1:** isolated, read-only, the change-reviewer role
  (`claude-bridge/claude-opus-5-5`, `high`, as asked and observed),
  Paseo session `4c74dda2-8522-4eda-a654-f225bdc48d3c`, baseline the
  base. The helper's post-check completed: the worktree was unchanged.

### Stage 1 (isolated)

**What holds, in the reviewer's words:** every changed file is under
`openspec-kit2/` or the change folder; the built code matches design D3
to D10 as far as it was read; the owner's gates are recorded before the
work they gate; the disclosed misses are reported plainly.

**Its limits:** it ran no command. It rechecked one judgment row from
the records (A3 (j) for a-4). It did not check the live and environment
facts, the word-for-word application of the drafts, or the other
judgment rows.

| Finding | Claim, in short | Evidence |
|---|---|---|
| RF1 | Claim A's pass rests on A3 (j) rows that do not meet the row's own words ("no more and no less"), and the acceptance prompt drops the scorer's caveat | a-4's intent has a boundary line that was not presented; a-4's design has a 37-minute compression timeout and a conditional `docs/operator-guide.md` that were not presented, and its `review-solution` entry dates the timeout's correction before the approval; a-3's design has a conditional `client/split-script.ts` and a non-goal that were not presented. `scores-2.md`, "What weakens these verdicts", says so and leaves the stricter reading to Change Review; the prompt's Limits leave it out |
| RF2 | Slot filling uses `String.replace` with a text replacement, so `$$`, `$&`, `` $` `` and `$'` in project or record text corrupt the card | `bin/lib/action-start.mjs:120-121`, `bin/action.mjs:71` |
| RF3 | A group 4 case of `check-actions` reads the checker's own output, so its result depends on how the checker is run | `bin/check-actions.mjs:427-430`; the executor saw it fail with output to a file |
| RF4 | Automated Evidence 1, 17 and 18 were taken at `241361cbf` with group 8's edits uncommitted, not at the delivered tip; the diff has 56 files, not 54 | `evidence.md`, "Task 8.2" |
| RF5 | F's "The approval commit" names two trailers; the code also requires `Osgk-Target: change/<name>` | `framework.md`, `chain-reader`; `bin/lib/chain.mjs`, `APPROVAL_TRAILERS` |
| RF6 | If the same-call start fails after a route's commit, the commit's report is lost | `bin/action.mjs:121-124` |

### Stage 2

The presiding session checked each finding at its source.

| Finding | Assessment | Disposition | Route |
|---|---|---|---|
| RF1 | The facts hold. Read here in R: a-4's presentation (turn 4) lists the files and has no timeout; its design has the timeout formula; its own `review-meaning` entry says "Added detail inside the approved meaning: … the timeout formula". The owner replies of a-3 and a-4 name no command or route (A1 (j) rechecked: holds). Whether added detail of this kind breaks "no more and no less" is a reading of a protected verdict row | **Owner decision asked** on the reading. The prompt's missing caveat is accepted as a correction | The owner; then Change Execute (task 9.5) |
| RF2 | Right; the code is as cited | Accepted; implementation correction | Change Execute (task 9.1) |
| RF3 | Right | Accepted; implementation correction | Change Execute (task 9.2) |
| RF4 | Right. The difference between the two commits is six files: TE's three rows, `design-gaps.md`, `evidence.md`, the two follow-up ideas and `tasks.md`; no code | Accepted; evidence correction | Change Execute (task 9.6) |
| RF5 | Right. The draft's words were the planner's and left the trailer out; the code is right | Accepted; a possible plan change, continued in Plan Review Stage 2 (`plan-review.md`, round 14): the drafts, section 5, amended | Change Update (done), then Change Execute (task 9.4) |
| RF6 | Right on reading; nothing is damaged, the report is wrong | Accepted; implementation correction | Change Execute (task 9.3) |

**Judgment rows rechecked by the presiding session, from R:** A1 (j) for
a-3 and a-4 (holds: each reply is an offered approval in its own words,
and none names a step, a command or a route); A3 (j) for a-4 (the facts
above). Not rechecked from the session files: A3 (j) for a-3 beyond the
two additions the scorer names, the first batch's B rows, the step
legend and once-per-session observations. They rest on the two scorers.

**Not acceptance ready.** RF2, RF3, RF5 and RF6 are corrections to the
delivery, and RF1 waits for the owner.

### The owner's decision on RF1 (2026-11-19)

The owner answered "1" (`confirmed-meaning.md`, "The owner's reading of
row A3 at Change Review"): claim A's pass stands, with the caveat
recorded beside it. RF1's record correction is task 9.5. Change Execute
takes group 9; its delivery returns here for round 2.

## Round 2 (2026-11-19): the corrected delivery

### Preflight

- **Entry:** automatic, the helper's return of Change Execute's
  corrected delivery. Placement: branch
  `change/planning-action-commands`, clean, at
  `cea9ff00f4eb487806f2312de3301daebee3fec3`.
- **Coverage:** `bounded` (a delivery returned after review
  corrections); Stage 1 in this session. Round 2 of the count.
- **Scope:** the diff `307949725..cea9ff00f`: `bin/action.mjs`,
  `bin/lib/action-start.mjs`, `bin/check-actions.mjs`, one line of
  `framework.md`, `evidence.md`, `tasks.md`.

### Stage 1 and Stage 2 (in this session)

| Finding | Checked | Result |
|---|---|---|
| RF1 | The Human Acceptance prompt, item 1, names the additions of a-3 and a-4, a-4's misdated entry and the owner's reading | Corrected |
| RF2 | The diff: both fills pass a function to `replace`. The executor's case fails on the old code | Corrected |
| RF3 | `check-actions` run here with output to a file and to a pipe: `0 problems` both ways | Corrected |
| RF4 | Automated Evidence 1, 17 and 18 recorded at `65ae16fab`. Run here at `cea9ff00f`: five checkers clean, strict validation valid, 57 files against the base, all under `openspec-kit2/` or the change folder | Corrected |
| RF5 | The diff of `framework.md`: one line, the third trailer | Corrected |
| RF6 | The diff: a refused same-call start prints the commit's lines, then the refusal. The executor's case fails on the old code | Corrected |

No new finding. `skip_specs: true` holds: no accepted requirement
describes `openspec-kit2/`, and the diff touches nothing else.

**Practice archive:** `merge-conflict`, reported and not blocking here.
`main` has moved since this branch left it (change
`session-interface-paseo-adapter` was archived there). Eight paths
conflict: `openspec-kit2/README.md`, `bin/check-session.mjs`,
`bin/lib/admission.mjs` (added on both sides), `bin/session.mjs`,
`bin/test-env.mjs`, `docs/harness-adapters.md`,
`docs/test-environment.md` and `install-manifest.txt`. Change Complete
stops on it.

**What the results mean for the confirmed outcome.** The four commands,
admission, the label, the filled card, the route commits and placement
are built and checked without a model. Live: claim A passed in the
second batch (2 of 2, with the owner's reading of row A3); claim B
stands on the owner's reading of its three runs; claim C is not shown in
a valid live run. Card delivery in parts reached every session whole in
the second batch only because the command refused cut calls.

**Result: stable; ready for Human Acceptance 1.**

## Round 3 (2026-11-19): `main` taken in (group 10)

### Preflight

- **Entry:** automatic, the helper's return of Change Execute's
  delivery of group 10 (`plan-review.md`, round 15; design D15).
  Placement: branch `change/planning-action-commands`, clean, at
  `f243c72d692950bbcc80925bd264a4a0bfbbd01e`.
- **Coverage:** `bounded`; Stage 1 in this session. Round 3 of the
  count, the last before the owner must decide to continue.
- **Scope:** the merge commit `690caaea6` (local `main` at `8fc94f736`),
  `059b3805f` and `f243c72d6`.

### Stage 1 and Stage 2 (in this session)

Checked here at the tip, not taken from the executor's record:

- **Sa's files are `main`'s.** `git diff main HEAD` is empty for
  `bin/lib/admission.mjs`, `pi/`, `bin/lib/session-ops.mjs`,
  `bin/lib/model-roles.mjs`, `config/`, `bin/session.mjs`,
  `bin/lib/session-adapter.mjs`, `bin/lib/label.mjs` and
  `bin/check-interface.mjs`.
- **This change's admission is `bin/lib/action-admission.mjs`;** both
  files exist.
- **The six shared files** (README, `check-session.mjs`, `test-env.mjs`,
  HA, TE, the install manifest): read as a diff against `main`. Each
  line of `main` that is gone is replaced by the same line with this
  change's addition (the `osgk help` listing with the actions, the count
  of checks, TE's reset sentence with Sa's fixture wording kept). No
  conflict marker is left.
- **Nothing outside `openspec-kit2/` and the change folder** differs
  from `main`.
- **The checkers on the merged tree:** `check-framework`,
  `check-records`, `check-server`, `check-session`, `check-actions` and
  Sa's `check-interface` all exit 0, run here with output to a file.
  Strict validation is valid; every task is checked.
- **Practice archive:** no `merge-conflict` now. It reported
  `whitespace-failed` for one blank line at the end of `evidence.md`;
  this round's record commit removes that line, and the practice archive
  then returns the result recorded below.

No finding. The limit stands as recorded: the live runs were made before
the merge, and the merged code is proven by the checkers and the pass
without a model.

**Observed, for Change Complete:** `origin/main` is two commits ahead of
the local `main` this branch took in (`dc40df98a`, a roadmap commit).

**Result: stable.** Human Acceptance 1 stands as passed (the limit is
noted in its record), and the owner approved completion; Change Complete
runs again.

- **Practice archive after this record commit (`6d1920d07`, target `main` at `8fc94f736`):** `passed`, no paths.
