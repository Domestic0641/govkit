# Change Review findings: lighter-design-tooling

## Round 1 (2026-11-18)

### Preflight

- **Provenance:** automatic. The session handoff from Change Execute
  carried the delivery scope packet for `2c03af585` (all 30 tasks done).
- **Placement:** branch `change/lighter-design-tooling` in this change's
  worktree. The worktree was clean.
- **Delivery and tip:** the delivery checkpoint is `2c03af585`. The tip
  reviewed is `f694f9556`, a later `update:` commit that adds one
  owner-approved note for C3 to `proposal.md` and `plan-review.md`. It
  changes no delivery, task or evidence.
- **Review baseline:** `a6bf20da6`, the merge-base with `main` (C2
  integrated).
- **Round and coverage:** no earlier Change Review round exists. This is
  round 1, coverage `new` (first complete delivery).
- **Stage 1:** isolated and read-only, through the session-handoff helper.
  The helper used the configured `change-reviewer` role:
  `claude-bridge/claude-opus-5-5`, thinking `high`, provider
  `pi-reviewer`. Requested and observed values match. The result passed
  validation with no problems, and the helper's post-check completed.
- **Skip-specs:** `skip_specs: true`. Delivery touches only `openspec-kit2/`,
  which no canonical specification governs, and this change folder. No
  accepted requirement or scenario is affected.

### Stage 1 (isolated): findings received

Stage 1 returned seven findings, RF1 to RF7, and a Limitations section.
Stage 2 below records each one under the same label, with its
disposition.

### Stage 2: assessment and disposition

**CR1 (RF1): the preflight stop condition was triggered and not followed.**
Confirmed. Attempts 1 and 2 failed item 7 (the agent answered "Nothing to
compact"). Protocol section 8 allows one kind of repeat: more ids in turn
2. Design return condition 6 sends execution back to the planner when "a
fix would change frozen protocol text". The executor changed the frozen
turn-2 text twice (`evidence.md`, 7.5) and did not return.
*Effect:* the preflight is unscored, and no scored card, run block, owner
reply, row or model pair changed, so the comparison data stand. The
deviation used up the spare sessions, and the planner and owner did not
get the stop they were promised.
*Disposition:* recorded as an execution deviation from an approved stop
condition. No correction is possible or needed for the data. The owner is
told before acceptance. Under `model-roles.yaml`, a procedure problem found
by Change Review triggers the owner's worker fallback (Opus 5.5 `low`) for
any later Execute in this change. **Nonblocking; disclosed.**

**CR2 (RF2): the executor's environment dump.** Confirmed and assessed.
The executor's session file holds the dump as one tool result
(`~/.pi/agent/sessions/--home-ubuntu-.paseo-worktrees-2zzjpg1o-lighter-design-tooling--/2026-11-18T18-33-04-160Z_01a1efef-….jsonl`,
line 398, 61 variables). This review read only variable names and header
key names, never values. Two variables, `OTEL_EXPORTER_OTLP_HEADERS` and
`OTEL_EXPORTER_OTLP_TRACES_HEADERS`, carry an `Authorization` Bearer
header for the local OTLP endpoint. No provider API key or other
secret-named variable was present.
*Correction to the record:* "it went nowhere else" (`evidence.md`, 7.6
P-full) is not accurate. The output went into the executor's model
transcript, so the model provider received it, and it is stored in that
session file.
*Disposition:* this is a safety matter for the owner, not a delivery
defect. The owner decides whether to rotate the OTLP bearer token and
whether to remove the session file. **Owner decision; does not block
review stability.**

**CR3 (RF3): the `hasIntent` rename in C2's records code.** Confirmed. To
meet Automated Evidence 6's literal "no hit in `bin`", task 3.1 renamed
`hasIntent` to `intentEntered` in `bin/lib/state.mjs` and
`bin/check-records.mjs`. Neither file is in the proposal's "Impact" list.
`evidence.md` 1.3 said these uses "stay", 3.1 disclosed the rename, and
Automated Evidence 9 was marked met without the exception. The rename
does not change behaviour (`check-records` all `ok`). The root cause is
Automated Evidence 6's grep, which is broader than D8's rename.
*Disposition:* the rename is kept. Reverting it would fail Automated
Evidence 6 as written and buy nothing. Automated Evidence 9 is recorded
as **met with one disclosed exception**: two C2 files outside "Impact",
with a rename that does not change behaviour. **Nonblocking.**

**CR4 (RF4): the durable design text drops the owner's condition.**
Confirmed as a fact. The owner answered "A- but can we revisit later with
further testing?" S §8b now says the comparison "supports this design",
and CW says "The designed limit is confirmed". The request to revisit is
kept only in change records, which go to the archive (the proposal's
notes for the Roadmap Develop lane and `plan-review.md`). The wording is
the drafted text the owner chose, so this is not an executor defect.
Putting the condition into S or CW would be a fourth design-text edit,
which is a plan change.
*Disposition:* it goes to the owner at Human Acceptance 1, which already
asks the owner to read "the passage as it now stands in S §8b and CW".
If the owner wants the condition in S or CW, the route is Change Update,
then Plan Review, then Change Execute, then this Change Review. **Owner
decision at acceptance.**

**CR5 (RF5): CW still calls C1's renderer current.** Confirmed: CW lines
94, 96, 105, 132, 148 and 168 ("renders them now", "Today"). The passage
is outside the three design-text edits the owner approved, as S §8b's
opening sentence is.
*Disposition:* **nonblocking**. A note for the Roadmap Develop lane,
beside the S §8b note: C3, or whichever change next edits CW, relabels
"Today" as C1's renderer or brings the figures up to date.

**CR6 (RF6): a missing adapter document crashes the checker.** Confirmed
by a run on a scratch copy of K with `docs/cutover-adapter.md` removed.
`check-framework.mjs` line 286 reads both documents at module top level
with `readFileSync`. The run throws an uncaught `ENOENT` with a stack
trace and reports no problem line. Design D6 requires that "a problem is
reported … when a document is not found beside the framework file under
`docs/`". `adapterProblems` has that branch, but the checker never
reaches it. The run still exits non-zero, so the check never passes
silently.
*Disposition:* an **implementation-only correction**, routed to Change
Execute subject to the owner's approval (see the handoff below).

**CR7 (RF7): the commit anchor of "the tip".** Confirmed with
`git show --stat`: `2c312b684` (group 6 closing) changed only
`evidence.md` and `tasks.md` and touched no file under `openspec-kit2/`.
K at `f8167aa6c` therefore equals K at `2c312b684`, and task 8.2's
`git diff f8167aa6c -- openspec-kit2` covers the same K changes as a diff
from `2c312b684`. Only the label in `evidence.md` 6.3 and 8.2 is
imprecise. **Nonblocking; recorded here.**

**CR8 (Stage 2): the direction of the A11 judgment for P-once.**
Rechecked against `R/P-once/files/ideas/*/idea.md` and the session. The
agent presented option 2 as in scope "unless research finds it costly"
and wrote it without that condition. The written boundary is therefore
broader than the approved one, not "narrower" as the executor's (j) note
says. Under the protocol's result rule, this is **partly**: the entry is
present, but incomplete in the way A11 names ("exactly as approved").
P-once's card 1 becomes 18 complied, 1 partly, 1 deviated: 2 not complied
(at most 2 allowed) and 1 deviated (at most 1). **Automated Evidence 12
still holds in P-once, at the bar with no margin.** Reading A11 as
deviated would miss the bar. P-once and P-full send byte-identical
card 1s, so the A rows do not separate the options, and the owner's D11
choice does not rest on them. **Nonblocking; disclosed.**

### Proposed correction and route

- **Execute (implementation only), for CR6:** in
  `openspec-kit2/bin/check-framework.mjs`, stop reading the adapter
  documents at module top level, so a missing document is reported through
  `adapterProblems`'s "not beside the framework file" branch, as a problem
  line. Add one failing example: a framework path whose `docs/` lacks one
  document reports that problem.
  - Preserved: every other line of `check-framework`, the adapter round
    trip and reference rules, F, S, CW and the two adapter documents.
  - Evidence to repeat: Automated Evidence 1 (now 64 `ok` lines), 3, 4,
    8, 9 and 11.
  - Done when: the new line is `ok`; a scratch run with a missing document
    prints the problem line and exits 1 without a stack trace; the
    checkers are clean.
  - Delivery returns here as a `bounded` round 2.

## Round 2 (2026-11-18)

### Preflight

- **Provenance:** automatic. Change Execute returned the CR6 correction
  at `f8893cdcb`. The owner approved that Execute launch with "yes"; the
  launch message carried round 1's exact remediation. It ran on
  `claude-opus-5-5` thinking `low`, the owner's worker fallback that
  CR1 triggers.
- **Placement:** branch `change/lighter-design-tooling` in this change's
  worktree, clean, tip `f8893cdcb`. Baseline `a6bf20da6` (merge-base with
  `main`) is unchanged.
- **Round and coverage:** round 2 overall. It is also round 1 of the count
  that the owner's approval of the CR6 correction started. Coverage is
  `bounded`: a delivery returned after a review correction. Stage 1 is
  context-integrated in this session, with no helper call.
- **Diagnostics:** `openspec instructions apply` reports `all_done`, 30 of
  30 tasks. `skip_specs: true` still holds: the correction touches only
  `openspec-kit2/bin/check-framework.mjs`.

### Stage 1 (context-integrated)

The correction changes `check-framework.mjs` only:

- the import line;
- the header comment ("writes nothing in the repository");
- the top-level adapter read, which now uses `existsSync` and reads a
  missing document as empty text;
- one new failing example, using a temporary directory that it removes.

`adapterProblems` itself is unchanged, so a missing document now reaches
its existing "not beside the framework file" branch (design D6). No other
check line, rule, F, S, CW or adapter document changed. The plan sets no
rule against the checker writing to a temporary directory.

Round 1's done conditions, checked independently (`evidence.md`,
"Change Review, round 2"):

- the new line is `ok`;
- a scratch copy with a missing document prints the problem line and
  exits 1, with no stack trace;
- the checkers are clean.

The review removed the other document from the scratch copy
(`cutover-adapter.md`), not the one the executor removed, and the
condition still holds.

One observation, not a defect: in a run with a document missing, the
references line prints `undefined` for that document, and the mutation
example adds follow-on `FAIL` lines. The first problem line names the
missing document, and the run fails either way.

### Stage 2

**CR6: resolved.** No new or exposed defect. The round 1 dispositions of
CR1, CR3, CR5, CR7 and CR8 stand. CR2 and CR4 remain owner decisions. CR2
does not block. CR4 belongs to Human Acceptance 1. Stage 2 is stable, and
delivery is ready for Human Acceptance 1.
