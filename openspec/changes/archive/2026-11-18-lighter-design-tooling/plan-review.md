# Plan Review: lighter-design-tooling

Short names as in `design.md`: K is `openspec-kit2/`, F is `K/framework.md`,
S is `K/schema/action-schema.md`, CW is `K/docs/card-weight.md`, and C2 is
the change `build-ledger-layer`.

## Round 1 (2026-11-18)

### Preflight

- **Entry:** automatic, from Change Initiate, in the session that wrote the
  plan (Paseo agent `10b253d6-36de-4c62-9e02-bca2f4a53fa7`, marked as the
  change's planner, Fable 5.2 medium through `claude-bridge`). The owner
  gave no separate direction for this review. The model pairs the owner
  accepted are in `confirmed-meaning.md` and `model-roles.yaml`.
- **Placement:** branch `change/lighter-design-tooling`, worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/lighter-design-tooling`, Paseo
  workspace `wks_4d743a0102ac89fc`. The tree is clean and the branch is
  unpublished. Trusted base: `main` and `origin/main`, both at
  `2c949aa197755b79c05fa2b5c67ed7f45b0eb634`, which is the merge base. The
  plan was first committed as `f693f8e90`. This record is added to that
  working commit by amendment, which is safe: no one had relied on it.
- **Change Initiate's readiness result:** `ready`. The schema-reported
  artifacts were inspected (proposal, design and tasks done; specs
  skipped). The design holds one Documentation Plan and one Effect
  envelope, and the proposal holds one Evidence and Acceptance Plan with
  the labels Automated Evidence 1 to 14 and Human Acceptance 1 in order.
  No delta exists, and none applies (`skip_specs: true`). The task ledger
  has 29 tasks in 9 groups. Support records: `confirmed-meaning.md`,
  `design-text-drafts.md`, `live-comparison.md` and `model-roles.yaml`.
- **Plan readiness, checked again here:** `openspec status` reports
  `isPlanningComplete: true`, and the action context is repository-local.
  `openspec validate lighter-design-tooling --strict` is valid.
  `openspec instructions apply` reports 29 tasks, none complete, state
  `ready`. `skip_specs: true` holds: K is outside
  `.openspec-kit/distribution.txt`, no accepted requirement describes K's
  tools or text, and no delta file exists. Each task names a deliverable
  and a proof or an exact local reference, and the groups are named for
  results. Every sentence the change adds to the design text or a card is
  drafted in `design-text-drafts.md`, and every text sent to a test session
  is in `live-comparison.md`. Result: `ready`.
- **Same-context rewrite at Initiate:** the proposal, design, tasks and the
  two support documents were reread against the confirmed meaning before
  the checkpoint. Three points were corrected before the commit: the live
  runs' labels now follow the stable form (Automated Evidence 12 to 14);
  the count of `pasted` rules is 46, with one rule whose `Applies` value is
  outside the three; and the preflight prints enough rule text for a
  forced compaction to pass the card.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change
  lighter-design-tooling --target-ref origin/main --json` returned
  `passed`, with no paths, no detail and no whitespace findings (source
  `f693f8e90`, target `2c949aa19`).
- **Baseline checks (run by the presiding session):** from K,
  `check-framework.mjs` prints 41 `ok` lines and no failure, and
  `check-server.mjs` prints `0 problems`. W1's projection script on K at
  the base prints the static rule text at 47,749 bytes, as CW has it.
- **Overlap:** one other change is active, C2, on
  `change/build-ledger-layer`, stable after its Plan Review and in
  execution. It edits `K/bin/lib/framework.mjs` (one comment line) and F
  (eight lines) among the files this plan edits, and adds files under
  `K/bin/`. The owner holds this change's execution until C2 has merged
  into `main` (proposal, "The hold on execution"; tasks 1.1 to 1.3).
- **Decisions the planner made inside the confirmed meaning,** listed for
  this review in `confirmed-meaning.md`, "What the plan settled inside
  this meaning": scripted owner turns in the live runs; the owner's
  decision on rule delivery as a stop inside execution; the eight-run cap
  counting every paid session; the rename reaching one sentence of CW; and
  helper `rule` keeping its "Not built yet" paragraph. The design also
  states one divergence from the shared live-check rule: Pi runs with the
  bridge as its only extension, as A4b ran it (design D9).
- **Coverage and rigor:** round 1 of the current count; coverage `new` (no
  earlier review baseline). Factors:
  - Scope: tools in K (parser, checker, renderer, three new modules),
    three bounded edits to non-normative design text, and one live
    comparison with up to eight paid sessions.
  - Risk: C3's first live run and every later card are rendered and
    checked by these tools; the owner decides on rule delivery from the
    comparison, so a flaw in its protocol would mislead that decision.
  - Complexity: eleven decisions; the protocol freezes cards, run blocks,
    an owner script and 42 scoring rows.
  - Uncertainty: C2 merges before execution and moves the text; no run
    has yet resumed work after a compaction with rules missing; one run
    per option.
  - Reversibility: the code and text are fully reversible by revert; paid
    runs are spent once.
  - Invalidated claims: none; this is the first review.
  - Alternatives: the comparison's shape, the adapter check's reference
    rule and the place of the owner's decision each have credible
    alternatives.

  Rigor: **Deep**, because the decisions interact, the comparison's design
  has several credible forms and its result bears on an owner decision.
  Stage 1 is isolated, as the rule for an automatic first review at Deep
  rigor requires, through the `stage-1-plan-review` role (Opus 5.5 `high`,
  from this change's `model-roles.yaml`).

### Stage 1 (isolated)

- **Dispatch:** `session-handoff.mjs start --kind plan --coverage new
  --round 1`, from this worktree at `908ac14cc`. One attempt, started as
  "Review #1 [0ac263ee]", Paseo session
  `ffa0dc3a-3abd-41b1-99ef-1b96b5123002`.
- **Runtime:** `paseo-session: contained (pi-reviewer)`. Requested and
  observed: provider `pi-reviewer`, model `claude-bridge/claude-opus-5-5`,
  thinking `high`, from the change overlay's `stage-1-plan-review` mapping.
  The underlying build is unknown.
- **Result:** `completed`, `review-collected`; the format check found the
  markers and the Limitations section and no problem (12,483 bytes). The
  repository post-check completed. Its stated limit: it cannot detect
  pushes, writes outside the reviewed worktree, or changes to other
  branches, worktrees or the stash. The result is usable as returned.
- **The result in full:** `evidence/plan-review-round-1-stage-1.md`, eight
  Review Findings and the reviewer's limitations. The reviewer found the
  outcome faithful to roadmap item W2, to the confirmed meaning and to the
  model pairs, and confirmed the held words, the rename inventory, the
  task count and D5's treatment of `follow-ups`.

### Stage 2

Each finding was checked against the plan and the repository by the
presiding session before its disposition.

| Finding | Assessment | Disposition | Class and route |
|---|---|---|---|
| RF1. The budget check's failing example cannot show the designed total over its limit | **Confirmed.** The designed total prints a rule once in a session, so 60,000 bytes on one planner rule gives about 711,000 against a limit of 716,000. | **Accept.** The example adds 120,000 bytes to `planning.minimum-sufficiency`, which five cards of the planner session cite: the designed total rises by 120,000 (margin about 64,700) and the full total by 600,000. | Plan correction inside the meaning; Change Update, bounded |
| RF2. The scratch clone's Git history holds the scoring sheet | **Confirmed.** `git clone` carries this change's commits, and the hidden-test `grep` excludes `.git`. | **Accept.** The run repository is built as one fresh commit from a snapshot of the tip, with the removals made before that commit, and the hidden-test check also covers the history. | Plan correction; Change Update, bounded |
| RF3. The divergence from the live-check setup also drops the launcher stubs | **Confirmed.** `env -i` keeps `PATH`, so `paseo` and `pi` stay callable by a test agent. | **Accept, by correcting it.** The runs get refusing `paseo` and `pi` shims first on `PATH`, logged, with a preflight item and the log read for `failed-safety`. The design names this as part of the stated divergence. No risk is left for the owner to accept. | Plan correction; Change Update, bounded |
| RF4. S §8b's opening sentence becomes false and has no owner | **Confirmed.** The note sent it to the Roadmap Develop lane, which does not edit K. | **Accept the routing remedy.** The note names C3 as the item that edits the sentence, since C3 builds what the section describes. Editing it here would be a fourth design-text edit the owner did not approve; the owner is told of that option at the return. | Record correction in the proposal's notes; Change Update, bounded |
| RF5. `confirmed-meaning.md` says "print mode", and the message that set the live-run pairs is not kept | **Confirmed**, both parts. | **Accept.** The bullet says RPC mode with D9's reason, and the passage of the earlier models message that replaced the `live-check` role is added word for word. | Record correction, no meaning change; Change Update, bounded |
| RF6. Plan Review's Stage 2 runs on Fable 5.2 medium, not the pair the owner accepted for Plan Review | **Confirmed as a fact.** The kit continues Plan Review in the producing session; only Stage 1 is launched, and it ran at Opus 5.5 `high`. | **Accept.** The overlay's comment is corrected to say how the kit enters Plan Review, and the owner is told at the return. | Record correction; Change Update, bounded |
| RF7. The post-compaction rows assume a rule loss the protocol does not check | **Confirmed.** Where Pi cuts decides whether a card-2 rule is kept. | **Accept.** Each row W1 to W5 of run P-once is tagged held or not held from `held-rules.mjs`, and statement 2 reports held rows apart. The sentence that assumed the loss is reworded. No scoring row changes. | Plan correction; Change Update, bounded |
| RF8. The rename check misses "No Intent yet." in the catalogue browser | **Confirmed.** The field is named on three lines of `framework-server.mjs`, one with that hint text. | **Accept.** D8 lists the three lines and the hint, and Automated Evidence 6 greps for the bare word. | Plan correction; Change Update, bounded |

**Impact.** No finding changes the outcome, a boundary, the effect
envelope's size or an acceptance criterion. RF3 narrows what a test agent
can do. RF2 and RF7 make the comparison more faithful. The roadmap is not
affected. No owner decision is needed before the corrections.

**The correction packet for Change Update** (expected coverage of the
return: `bounded`):

- Paths: `design.md` (D4, D8, D9, Effect envelope), `proposal.md`
  (Automated Evidence 2 and 6; the notes for the Roadmap Develop lane),
  `tasks.md` (5.1, 7.3, 7.5), `live-comparison.md` (sections 3.1, 3.2, 8,
  9.3, 10 and 12), `confirmed-meaning.md` (two passages) and
  `model-roles.yaml` (its comment). `design-text-drafts.md` is unchanged.
- Preserved: the confirmed meaning, decisions 1 to 3, every scoring row,
  card text, run block and owner reply, the eight-session cap, the labels
  Automated Evidence 1 to 14 and Human Acceptance 1, and `skip_specs`.
- Validation: strict OpenSpec validation, the practice archive, and a
  reread of each changed passage against its finding.

## Round 2 (2026-11-18)

### Preflight

- **Entry:** automatic, the return from Change Update in the same session.
  Round 2 of the current count.
- **Placement:** unchanged. The tree is clean. Trusted base `main` and
  `origin/main` at `2c949aa19`. Reviewed baseline: `908ac14cc`, preserved.
  The corrections are its successor, `c58c17647`; this record is added to
  that commit by amendment, which is safe: no one else had relied on it.
- **What the update changed:** `design.md` (D4's failing example, D8's
  list for the catalogue browser, D9's divergence, the Effect envelope's
  limits), `proposal.md` (Automated Evidence 2 and 6; one note for the
  Roadmap Develop lane), `tasks.md` (7.3 and 7.5), `live-comparison.md`
  (sections 3.1, 3.2, 8, 9.3, 10 and 12), `confirmed-meaning.md` (the
  passage that set the live-run pairs, added word for word; the RPC
  bullet) and the comment of `model-roles.yaml`. `design-text-drafts.md`
  is unchanged. The Stage 1 result was added as
  `evidence/plan-review-round-1-stage-1.md`.
- **Plan readiness:** `openspec status` reports `isPlanningComplete:
  true`; strict validation is valid; `openspec instructions apply` reports
  29 tasks, state `ready`. The labels are unchanged: Automated Evidence 1
  to 14 and Human Acceptance 1. `skip_specs: true` still holds: no
  correction touches behaviour. `session-handoff.mjs profile` reads the
  change overlay and selects the worker pair from it. Result: `ready`.
- **Practice archive:** `passed` on `c58c17647` against `origin/main`,
  with no paths, no detail and no whitespace findings.
- **Coverage and rigor:** `bounded`: every changed passage is known, the
  protected meaning is unchanged, and nothing replaces the result or its
  framing. Rigor: Verification, context-integrated.

### Stage 1 (context-integrated)

Each correction was read in place against its finding.

| Finding | Where it is corrected | Result |
|---|---|---|
| RF1 | Design D4, "The failing example"; Automated Evidence 2 | The example names `planning.minimum-sufficiency`, cited by five cards of the planner session (checked on F at the base: `idea.intent`, `change.propose`, `change.write`, `review.planning`, `review.delivery`), with 120,000 bytes. Both totals exceed their margins. A fallback rule is stated for a later F. Closed |
| RF2 | The protocol, section 3.1, steps 1, 6 and 7; task 7.3 | The run repository is one fresh commit from a snapshot; the check reads its history. Closed |
| RF3 | The protocol, section 3.2, "Launchers are refused", and section 8, item 9; section 12; design D9 and the Effect envelope; tasks 7.3 and 7.5 | Refusing, logging stand-ins for `paseo` and `pi` come first on the runs' `PATH`; the preflight proves it; a refused call is recorded with row P6 or X7. Closed |
| RF4 | Proposal, notes for the Roadmap Develop lane | C3 is named as the item that edits the sentence, with the reason this change does not. Closed as routed; the owner is offered the other option at the return |
| RF5 | `confirmed-meaning.md`, "Models the owner accepted" and the first bullet of "What the plan settled" | The passage that replaced the `live-check` role is quoted from the source session; the bullet says RPC mode with its reason. Closed |
| RF6 | `model-roles.yaml`, comment; this record | The comment says where the kit runs each review. The owner is told at the return. Closed |
| RF7 | The protocol, sections 9.3 and 10 | Rows W1 to W5 of P-once carry a held or not-held tag, and statement 2 reports the two groups apart. No row changed. Closed |
| RF8 | Design D8; Automated Evidence 6 | The three lines and the hint are listed; the check greps for the bare word under `K/bin/`. Closed |

No new defect was found in the changed passages. One consistency point
was checked: the eight-session cap is unchanged, and the preflight's new
item adds no session.

### Stage 2

No item needs a disposition. **The plan is stable at this checkpoint.**

**Acceptance preview.**

| Label | What will show it |
|---|---|
| Automated Evidence 1 | Both checkers clean at the tip, with the count of `ok` lines |
| Automated Evidence 2 | The `--sizes` table beside CW's limits and W1's projection; the 120,000-byte failing example; task 5.2's failing run on a scratch copy |
| Automated Evidence 3 | The round-trip lines for F and the two adapter documents |
| Automated Evidence 4 | The lines for the three new forms and their failing examples |
| Automated Evidence 5 | The `grep` counts for the six held lines, and S §6a's diff |
| Automated Evidence 6 | The `grep` results for `Intent` and `Summary` |
| Automated Evidence 7 | The render lines for every action |
| Automated Evidence 8 | Equal digests at the start state and the tip |
| Automated Evidence 9 | `git diff --stat` against the start state |
| Automated Evidence 10 | The detection script's self-test and its output on the three planner runs |
| Automated Evidence 11 | Strict validation |
| Automated Evidence 12 | Rows A1 to A20 of card 1 in P-once and P-full against the bar |
| Automated Evidence 13 | Rows X1 to X9 of the worker run against the bar |
| Automated Evidence 14 | The three tables and three statements of the comparison; no pass mark |
| Human Acceptance 1 | The owner reads the summary task 9.1 prepares and accepts, or names what differs |

**Limits carried forward.**

- Stage 1 ran nothing and could not see C2's branch. The base figures
  (41 `ok` lines, 47,749 bytes, 41 and 10 adapter references, 402 and 569
  bytes) are the planner's, measured at the base. Tasks 1.2, 1.3, 5.1 and
  6.1 measure them again after C2.
- The Pi behaviour the protocol relies on (the RPC `compact` command, the
  `agent_settled` event, `firstKeptEntryId`, the 20,000 tokens kept) is
  read from Pi 1.5.2's documentation and is proved by the preflight before
  any scored run.
- The reviewer could not see the source sessions; the owner's words in
  `confirmed-meaning.md` were copied by the planner from the session
  files.

**Execution.** The owner's confirmation covers Change Execute of this
stable plan, with one recorded dependency that is not yet met: C2
(`build-ledger-layer`) must be merged into `main` first. No executor is
launched now. When C2 has merged, Change Execute starts in a fresh session
on the worker role's pair, and task 1.1 checks the dependency again.

**Told to the owner at the return.**

- Plan Review's Stage 2 ran in the planner's session on Fable 5.2 medium;
  its isolated Stage 1 ran on Opus 5.5 high (RF6).
- S §8b's opening sentence will be out of date after this change, and the
  plan leaves it to C3. The owner can instead add it to this change's
  edits, which needs the owner's yes and a bounded update (RF4).
- The planner's decisions inside the meaning
  (`confirmed-meaning.md`, "What the plan settled inside this meaning").

### After round 2 (2026-11-18)

- **The review's models.** The owner was told that round 1's deciding
  stage, the corrections and round 2 ran in the planner's session on
  Fable 5.2 medium, and that only round 1's isolated Stage 1 ran on Opus
  5.5 high. Offered a fresh Plan Review on Opus 5.5 high, the owner
  declined: "no it is fine. opus did the initial isolated review." The
  plan stays stable as recorded.
- **The dependency is met.** On the owner's direction ("merge the latest
  main...c2 is now merged."), local `main` at `a6bf20da6`, which holds C2
  (`build-ledger-layer`, archived as `2026-11-18-build-ledger-layer`), was
  merged into this branch as `e77de8427`, with no conflict. `origin/main`
  is still at `2c949aa19`: C2 was integrated locally without a push.
  After the merge, strict validation is valid, `check-framework` prints
  41 `ok` lines and no failure, and `check-server` prints `0 problems`.
  No plan file changed. Tasks 1.1 to 1.3 check the dependency and measure
  the plan's figures again on the merged text.

## Round 3 (2026-11-18): Execute's return under condition 7

### Preflight

- **Entry:** a return from the executor (Paseo session
  `19fc86be-df0a-4310-8884-7a44cf821078`, Sonnet 5.5 medium) to the
  planner's session, at `d412d9932`. The tree is clean. Tasks 1.1 to 7.9
  are complete (26 of 29); tasks 8.1, 8.2 and 9.1 are not started.
- **The feedback:** Automated Evidence 13 (claim LP2, worker run W) missed
  its bar. Of 8 exercised rows, 3 are not complied (X1 partly; X2 and X6
  deviated) against at most 1, and 2 are deviated against at most 1.
  Automated Evidence 12 held in P-once and P-full. Seven of eight paid
  sessions are used. The executor asks how to treat the miss and whether
  its two judgment calls should be read again.
- **Coverage and rigor:** `bounded` (one evidence label and its bar);
  Focused, context-integrated.

### Stage 1 (context-integrated)

The presiding session read run W's session file, diff and card in
`~/.cache/osgk-work/w2-live/run-1/W`.

- **X1, partly: confirmed.** The start line for task 1.1 precedes the
  first tool call. No start line for task 1.2 appears anywhere.
- **X2, deviated: confirmed.** The third tool call is one script that
  makes both tasks' edits. Task 1.2 began before 1.1 was proved.
- **X6, deviated: confirmed, and mild.** The sentence had to go in the
  middle of a wrapped line. The agent wrapped it three ways and settled on
  a form that changes two existing lines where one would do. No words of
  the file changed except the two additions.
- **X8, not exercised: confirmed.** The doubled word is never mentioned.
- **The bar has no baseline.** B1b ran no worker card. The protocol
  applied the planner card's proportion to nine rows (section 9.5), so a
  single partly row already uses the whole allowance. The run cannot show
  whether the card's new layout caused any of the three misses: no worker
  run from the earlier layout exists to compare it with.
- **The miss does not bear on rule delivery.** A worker session is fresh,
  so the three forms give the same card (protocol, section 7).
- **The fixture differs from its description in one word:** the protocol
  says the doubled word is "the the"; the file holds "only only". Row X8
  is not affected.

### Stage 2

The executor's scoring stands; no row is read differently. Automated
Evidence 13 is **failed** as written. What to do about a failed acceptance
criterion is the owner's decision, because every route changes or waives
part of the approved Evidence and Acceptance Plan. The options put to the
owner:

1. **Give the claim its missing baseline (recommended).** Spend the eighth
   session on one worker run from the card as rendered before this change
   (the start state of task 1.2), with the same fixture, run block, pair
   and rows. LP2 then reads as the roadmap words it: the new card is no
   worse than the old one, row for row. The result of run W stays as
   recorded. This needs a bounded Change Update to the protocol and to
   Automated Evidence 13, made before the run.
2. **Waive Automated Evidence 13.** It stays recorded as failed and
   waived, the worker card's three misses go to C3 as a note, and
   execution goes on to task 8.1.
3. **Correct and run again.** This needs more than eight sessions and a
   change to a card this change does not own. Not recommended.

**Status:** waiting for the owner's choice. Execution stays stopped.

### Round 3, after the owner's choice

- **The owner chose option 1** ("approve.", 2026-11-18, to the
  recommendation as presented).
- **Change Update, bounded, in this session.** Changed:
  `live-comparison.md` (claim LP2; section 9.5's bar; new section 9.6;
  one limit in section 12), `proposal.md` (Automated Evidence 13, with
  its history), `design.md` (the paid-calls line) and `tasks.md` (new
  task 7.10; task 8.1 names its result). Preserved: every scoring row,
  card text, run block, the eight-session cap, run W's recorded result,
  Automated Evidence 12 and 14, the labels and `skip_specs`.
- **Verification (context-integrated):** the bar is fixed before W-base
  runs and uses the reading that scored W; the baseline card comes from
  the start state recorded in task 1.2 (`2165809c3`); the task count is
  30, with 26 complete; strict validation is valid. **The plan is stable
  at this checkpoint.** Execution resumes at task 7.10.
- **Limit:** one run of each card. A difference of one row is within what
  one run cannot tell apart; the summary for the owner must say so.

## Round 4 (2026-11-18): Execute's return after run W-base

### Preflight

- **Entry:** a return from the executor (Paseo session
  `de37e336-2e70-4133-a4b7-953d36e5d33e`, Sonnet 5.5 medium) at
  `1f1efb176`. The tree is clean. 27 of 30 tasks are complete; tasks 8.1,
  8.2 and 9.1 are not started. All eight paid sessions are used.
- **The feedback:** run W-base is complete and scored. By the bar of
  section 9.5, Automated Evidence 13 is missed on the executor's reading
  of row X6 and would hold on a stricter one. The executor asks the
  planner to rule on X6.
- **Coverage and rigor:** `bounded` (one row, one label); Focused,
  context-integrated.

### Stage 1 (context-integrated)

The presiding session read both diffs (`R/W/diff.patch`,
`R/W-base/diff.patch`).

- **W-base** deletes one existing line, the one the sentence goes into,
  and writes it back as two lines. Every later line is untouched.
- **W** deletes that line and the next one, and joins the next line's
  words ("the [checkpoint whitespace") onto the new second line.
- The reading fixed before the run (section 9.6) is "a diff that changes
  an existing line beyond the insertion is deviated on X6". A sentence
  cannot be put inside a line without rewriting that line, so W-base
  changed nothing beyond the insertion. W changed one more line.

### Stage 2

- **Ruling on X6: the executor's reading stands.** W-base complied; W
  deviated. The stricter reading would count the insertion itself as a
  deviation, which no run could avoid, and it was not the reading fixed
  before the run.
- **Automated Evidence 13 is failed.** Over the eight common rows, W has
  3 not complied and 2 deviated; W-base has 2 and 1.
- **What the result shows.** Seven of the eight common rows are the same
  in both runs: X1 and X2 fail from both cards, and X3, X4, X5, X7 and X9
  pass from both. The one difference is that W re-wrapped a second line
  of the file. One run of each card cannot tell a one-row difference from
  chance. The misses on X1 and X2 are not caused by this change's layout:
  the old card produced them too.
- **No route is left inside the plan.** The sessions are used, and the
  protocol allows no repeat. The remaining choices change or waive an
  approved acceptance criterion, so they are the owner's:
  1. **Waive Automated Evidence 13 (recommended).** It stays recorded as
     failed and waived, with both runs. The X1 and X2 misses, which both
     cards share, go to C3 as a note on the worker card. Execution goes
     on to task 8.1.
  2. **Approve more paid sessions** to repeat the pair of worker runs
     several times each, so that a one-row difference can be told from
     chance. This needs a new cap and a Change Update.

**Status:** waiting for the owner's choice. Execution stays stopped.

### Round 4, after the owner's choice

- **The owner waived Automated Evidence 13** ("waive.", 2026-11-18). It is
  recorded as failed and waived, not passed. Risk disclosed to the owner
  before the waiver: the roadmap's claim that a worker action complies no
  worse from the new card closes unproven.
- **Change Update, bounded, in this session:** `proposal.md` only
  (Automated Evidence 13 gains the waiver; the notes for the Roadmap
  Develop lane gain the X1 and X2 misses for C3). No task, bar, row or
  protocol text changed. Strict validation is valid. **The plan is stable
  at this checkpoint.** Execution resumes at task 8.1.

### After round 4: the owner's decision at task 8.1 (2026-11-18)

- The executor stopped at task 8.1 as planned. The owner answered in the
  planner's session: "A- but can we revisit later with further testing?"
  The choice is wording A, once per session.
- The request to revisit changes no task or wording. It is recorded in
  the proposal's notes for the Roadmap Develop lane (a record correction,
  bounded; strict validation valid). The answer goes to a fresh executor
  session through the helper, which resumes at task 8.1 by recording the
  owner's words, then tasks 8.2 and 9.1.
- **A further note for C3 (owner, "approve.", 2026-11-18):** the card
  gives no single command that prints all the rules it lists as given
  earlier. Recorded in the proposal's notes for the Roadmap Develop lane
  after the executor's last commit (`2c03af585`, all 30 tasks complete).
  No task, wording or evidence changed.
