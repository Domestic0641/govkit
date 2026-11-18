# Plan Review: adopt-remaining-drafts

Short names: W is `roadmaps/action-framework-conversion/workspace/`, K is
`openspec-kit2/`, C is this change folder, and N is
`W/conversion/adoption/`.

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate in this planner session
  (checkpoint `71a7436c`, `initiate: adopt-remaining-drafts first plan
  (roadmap action-framework-conversion item A4b)`).
- **Placement:** branch `change/adopt-remaining-drafts`; base `03d40b79`
  (merge base with `main`); tip `71a7436c`; worktree clean. `main` and
  `origin/main` are both at `03d40b79`. Governance frame: GOVERNED, target
  `adopt-remaining-drafts`, entry `osgk-change-initiate`.
- **Planner mark:** `session-handoff.mjs mark-planner` returned `marked`
  for agent `ebba8614-8e40-4979-9aa7-fe9a2d870fba`.
- **Readiness:** `ready`.
  - `openspec status`: `isPlanningComplete: true` (proposal, design and
    tasks done; specs skipped).
  - `skip_specs: true`, with no delta files.
  - `openspec validate --strict` passes.
  - The CLI tracks 25 tasks.
  - One Evidence and Acceptance Plan, in the proposal, with labels
    Automated Evidence 1 to 11 and Human Acceptance 1 in order. One
    Documentation Plan and one Effect envelope, in the design.
  - Delta applicability: no delta. The change edits `openspec-kit2/`,
    which is non-normative and outside the release payload, and
    conversion workspace files; no accepted requirement changes.
  - Delivery tasks: nine groups, each named for a result, each task with
    its check and expected result or an exact design or sitting reference.
- **Practice archive:** `passed`; no paths; whitespace checks
  `synchronized-specs` and `prospective-integration` both 0 with no
  findings; spec combination `passed` (source `71a7436c`, target `main`
  at `03d40b79`).
- **Count:** round 1 of the current count.
- **Coverage and rigor:** `new`; Deep.
  - *Scope:* the remaining draft text adopted into K, the drafts and the
    `/drafts` page retired, the six ledgers brought up to date, and
    change-local records and one change-local script.
  - *Risk and reversibility:* no runtime, permission or distributed-kit
    effect. Every write can be reverted. The adopted text is what later
    conversion items build on, so a wrong placement costs later work.
  - *Complexity:* sittings on three model pairs, a planned owner
    stop before any adoption, live proofs of the always-on set, and an
    independent audit.
  - *Uncertainty:* how much drift the sweep finds, and so the size of the
    owner sheet. The plan records it as a risk.
  - *Alternatives:* the owner settled one change with a mid-change stop,
    the page's retirement and the models. The adapter sections' home is
    left as an open point for the stop.
- **Stage 1:** isolated and read-only, on the change overlay's
  `plan-reviewer` pair (Opus 5.5 high).

### Stage 1 (isolated)

- **Session:** `paseo-session: contained (pi-reviewer)`,
  `c2f39395-dae6-483d-b06f-ac879ada296e`, title `Review #1 [722cd00a]`.
- **Selection:** role `plan-reviewer`, layer `change`. Requested and
  observed: `pi-reviewer`, `claude-bridge/claude-opus-5-5`, thinking
  `high`. One attempt, `started`.
- **Helper result:** `completed` (`review-collected`); cleanup done;
  repository post-check `completed`. The post-check cannot detect pushes,
  writes outside the reviewed worktree, or changes to other branches,
  worktrees or the stash. Validation: markers and Limitations found,
  12,488 bytes, no problems. The result is usable as returned.
- **Reviewed checkpoint:** `71a7436c`.
- **Reviewer's limitations:** it ran nothing; it read `s2-placing.md` and
  `l1-live-proofs.md` in full and not the other seven sittings; it did not
  read the six mapping files in full, the transcripts or the A6a
  apparatus.
- **Findings,** in the reviewer's labels:
  1. Some final checks run only after K is written, and one will fail:
     the drafted templates carry pointers to draft files, the pointer
     rewrite covers `framework.md` only, some pointer forms are never
     caught, and the Paseo check runs only after adoption.
  2. The adapter-file decision is knowable now but is left to the stop.
     The roadmap calls `framework.md` "the one design text"; the plan
     puts the adapter sections in two new files under `K/docs/`.
  3. The live-proof clone still holds expected-behaviour text (the A6a
     archive, the roadmap, the mapping files, STATUS, HANDOFF, one
     improvement packet); and the normal extensions are disabled without
     the owner's waiver.
  4. The probes run on Opus 5.5 low; the owner's table says "live-proof
     runs: Opus 5.5 medium".
  5. Nobody is assigned to write the state-line text that F1 needs.
  - Minor, not raised as findings: `verify` compares `K/README.md` with
    the build though D6 step 4 edits it by hand; the second residue grep
    depends on the layout of `check-server.mjs`; this record said "seven
    sittings".

### Stage 2

Checks made here: `grep` confirms the pointers in eleven drafted template
files and four lines of `K/framework.md` that name Paseo outside Kit
source and Notes (2411, 2684, 2718, 2721). On a build of the base text,
the new `verify --candidate` reports exactly those four lines and no
pointer.

| Finding | Disposition | Class and route |
|---|---|---|
| 1 | Accepted. The script rewrites pointers in every K file an operation wrote, including the form after a path. New command `verify --candidate <dir>` runs the Paseo, duplicate-id and drafts-pointer checks on a build. Tasks 4.2 and 6.3, the closing checks of S2, S3, F1 and F2, and audit part 5 run it. A pointer to `drafts/templates/` is a failure until P1 or S2 writes an operation for it. The first residue grep is replaced by the script's check | Proof method and task steps, within protected meaning. Change Update, bounded, this session |
| 2 | Accepted as a question for the owner now. The parser limit was known at planning, and every sitting before the stop builds on the choice | Protected meaning (where the roadmap's "one design text" holds the adapter sections). Owner decision Q1 below |
| 3, clone contents | Accepted. The clone also loses `roadmaps/action-framework-conversion/`, the archived A6a and A6b changes and the `live-check-design-lessons` packet, and a `grep` must find no `H-A4b-` or `probes.txt` left. Limit recorded: the clone's Git history still holds them | Test method. Change Update, bounded |
| 3, extensions | For the owner. The reason stands (today's extension delivers today's rules, which the adopted set replaces), and A6a did the same; but the standard gives no exception | Owner decision Q2 below |
| 4 | For the owner. Low matches the recorded misses, so the results compare; the owner's table did not separate the driver from the probes | Owner decision Q3 below |
| 5 | Accepted. The planner writes the question and the exact text in a subsection "State line" of the escalation section; task 6.1 checks and copies it; F1 writes the operation from it; L2 proves it | Task steps, within protected meaning. Change Update, bounded |
| Minor 1 | Accepted: `verify` checks `K/README.md` for presence only | With finding 1 |
| Minor 2 | Accepted: that grep now reads `K/README.md` only; `check-server.mjs` proves the page | With finding 1 |
| Minor 3 | Corrected in this record | None |

**Minimum-sufficiency after the corrections.** One command added to the
existing script (about 15 lines), and no new sitting, launch or file
kind. Nothing is removed. The added check moves three failures that
adoption would have shown to before the stop.

**Expected coverage of the correction:** `bounded`.

**Owner decisions pending** (asked in this round's return):

- **Q1.** Where the `# Adapter` and `# Harness adapters` sections go.
- **Q2.** Whether the live probes may run with the Claude bridge as the
  only extension.
- **Q3.** Whether the probes run on Opus 5.5 low.

The plan is not stable while these are open.

## Round 2

### Preflight

- **Entry:** automatic, the Change Update return of round 1.
- **Coverage and rigor:** `bounded`; Verification; Stage 1 in this
  session. Round 2 of the current count.
- **Changed paths:** `bin/adopt.mjs`, `design.md` (D3, D4, D5, D6 step 7,
  D7 step 2), `proposal.md` (Automated Evidence 4 and 10), `tasks.md`
  (4.2, 6.1, 6.3, 9.1), and the sittings `s2-placing`, `s3-open-points`,
  `s4-audit`, `l1-live-proofs`, `f1-apply-answers`, `f2-fix`.

### Stage 1 (this session)

- `openspec validate --strict` passes; `isPlanningComplete: true`; 25
  tasks.
- `node --check` passes on the script. `units`, `build` and `verify
  --candidate` run on the base text as stated above.
- A trial clone with the five removals leaves no file that holds
  `H-A4b-` or `probes.txt`.
- Each accepted disposition is carried by exact text in the design, a
  task and the sitting that acts on it. No finding.

### Stage 2

No new item. Stability waits for Q1 to Q3.

## Round 3

### Preflight

- **Entry:** human. The owner answered the round 1 decision packet (Q1 to
  Q3, each with a recommended option A) with "approve." on 2026-11-17.
  This starts a new count; round 1 of it.
- **Placement:** branch `change/adopt-remaining-drafts`; base `03d40b79`;
  tip `d1cf7456`; worktree clean.
- **Practice archive:** `passed`; no paths (source `d1cf7456`, target
  `main`).
- **Coverage and rigor:** `bounded`; Verification; Stage 1 in this
  session. The answers change no plan text.

### Stage 2

**Owner's answers.** The owner's words: "approve."

| Question | Answer | Effect on the plan |
|---|---|---|
| Q1 | A: the `# Adapter` and `# Harness adapters` sections go to `openspec-kit2/docs/cutover-adapter.md` and `openspec-kit2/docs/harness-adapters.md` | None; the plan already places them there. The sheet at the stop presents this as decided, not as an open question |
| Q2 | A: the live probes run with the Claude bridge as the only Pi extension | None; recorded in `C/live-check/results.md` as a stated limit of LC1 to LC4 |
| Q3 | A: the L1 driver runs on Opus 5.5 medium and the probe sessions on Opus 5.5 low | None; the plan already says so |

**Acceptance preview.**

- Automated Evidence 1 to 3: the script's `check register`, `check sweep`
  and `check ops`. Runnable; the script ran at the base.
- Automated Evidence 4: `check-framework.mjs` and `verify --candidate` on
  the candidate, before the stop and after the answers.
- Automated Evidence 5: LC1 to LC4, three runs each, on the always-on set
  whose sha256 equals the adopted one. A failed claim goes to the owner
  at the stop.
- Automated Evidence 6 and 7: the audit's commit and the Git history up
  to `A4b decisions`.
- Automated Evidence 8 to 11: `verify`, the kit's checks and front end,
  the path list and records, and the sitting table.
- Human Acceptance 1: the owner reads the adopted text and the records
  after Change Review. Not inferred here.

**Result:** stable at `d1cf7456` plus this record. The owner's
confirmation of the plan covers execution; no plan-only choice or unmet
dependency is recorded. Change Execute starts in a fresh session through
the session-handoff helper.

## Execute escalation: S2's Return to planning list (design D8)

### Preflight

- **Entry:** automatic, an Execute escalation returned by the helper to
  this planner session on 2026-11-17 (checkpoint `2536be3e`). Source:
  `C/evidence.md`, the section of the same name, and S2's handoff note
  in `N/progress.md` ("S2, 2026-11-17", "Return to planning").
- **Placement:** branch `change/adopt-remaining-drafts`; base
  `03d40b79`; tip `2536be3e`; worktree clean.
- **Blocker count:** a new blocker; cycle 1 of 2. No earlier escalation.
- **Execution state:** tasks 1.1 to 3.1 done; S2's commits kept to
  `84f54f6d`; `check sweep` and `check ops` pass; nothing under
  `openspec-kit2/` written; 4 of 11 launches used.

### Stage 2

The four entries were read in the register, the decision lines and the
roadmap.

| Entry | What blocks it | Disposition |
|---|---|---|
| AD24 (review H-K1) | The held words make two Context lines read `review disposition.coverage`; the parser reads no entry name with a space | To the owner at the stop, as a question of the sheet. Recommended: not adopted now; the adopted lines stay; listed for the runtime's owner with the exact words. The other option changes the parser in this change, which is a meaning change |
| AD106, AD107 (routing H-R9) | The checker refuses a return route that drafts `follow-ups`; routing H-R13 gives that checker change to the runtime's C1 | To the owner at the stop, one question, same two options. The roadmap names H-R9 for exact adoption and H-R13 puts its condition after this change, so only the owner can choose |
| AD271 | The record names the steps for `sessions.context` only; nine other pasted `sessions.*` rules are cited by no step | To the owner at the stop. S3 recommends the steps for each rule, as exact text; F1 writes the operations from the answer |
| AD124 (routing H-X2) | Not designed (open question O12) | Left for the runtime. The roadmap's cutover line already puts it after cutover, with the runtime's idea-relationship build. Part 4 of the sheet and `W/HANDOFF.md` item 44; no question |

**Why the run can resume.** None of the four is in the always-on set,
so S3's wording and the live proofs do not depend on them. The audit
reads the candidate without them. Each owner question has an option
that needs no new design, and the other option is a meaning change that
design D7 already routes through a plan update. No adoption happens
before the owner answers. The owner's single stop is kept.

**Whitespace.** The escalation noted trailing spaces at
`N/ops/20-placing.md:864` and `:886`. They are inside the `old` blocks
of OP-P60 and OP-P62, which must match a sentence and the space after
it, so they cannot simply be removed. Correction: the script reads the
token `⟨sp⟩` at the end of a block line as one space. Tried here on the
two lines and then restored: the builds before and after are the same
(`diff -r` prints nothing), and `check ops` prints `ok`.

**Corrections (Change Update, bounded, this session).** All within
protected meaning: task steps, a sitting's steps and the script's input
form.

- `bin/adopt.mjs`: the `⟨sp⟩` token.
- `design.md`: D2 "Whitespace" and D4 (the token); D8 (the planner may
  disposition a listed entry).
- `tasks.md` 3.2: the resume step, with the two token edits and their
  proof.
- `sittings/s3-open-points.md`: step 7 (the adapter files are decided,
  round 3, Q1) and new step 7a (the four entries); the token rule.
- `sittings/f1-apply-answers.md`, `sittings/f2-fix.md`: the token rule.

**Stage 1 on the correction (this session).** `openspec validate
--strict` passes; `node --check` passes; the trial above. No finding.

**Result:** stable. Change Execute resumes at task 3.2's resume step,
then S3.

**Practice archive at `adcdde3a`:** `whitespace-failed`, one path,
`N/ops/20-placing.md` lines 864 and 886 (the two trailing spaces above);
`synchronized-specs` 0; spec combination `passed`. The finding is in a
file Execute delivered, which Plan Review may not edit. Its correction
is routed: task 3.2's resume step replaces both spaces with the token
and proves the builds equal, before any other work. The finding stays
open until that commit, and is not waived; Change Review and Change
Complete run the practice archive again.

## Execute escalation: S3's wording operations on the kit text (design D4)

### Preflight

- **Entry:** automatic, an Execute escalation returned by the helper to
  this planner session on 2026-11-17 (checkpoint `dd3ac61a`). Source:
  `C/evidence.md`, the section of the same name, and S3's handoff note
  in `N/progress.md` ("S3, 2026-11-17", "Where the operations act").
- **Placement:** branch `change/adopt-remaining-drafts`; base
  `03d40b79`; tip `dd3ac61a`; worktree clean. `git diff --check
  03d40b79 HEAD` prints nothing, so the whitespace finding of the
  earlier escalation is closed.
- **Blocker count:** a new blocker (a different cause from the S2 list);
  cycle 1 of 2.
- **Execution state:** tasks 1.1 to 3.2 done; S3's commits kept to
  `9efa9017`; `check ops` passes; nothing under `openspec-kit2/`
  written; 5 of 11 launches used.

### Stage 2

**The blocker.** Design D4 said each of S3's wording changes is an
operation on the draft. 22 of S3's 53 operations act on
`K/framework.md` after the splice instead, because an S2 operation
already holds each passage as its new text and the script requires that
text in the result. S3 could not mark S2's operations, since its task
does not let it edit S2's file. F1 would meet the same limit for text
that an earlier operation put into the kit text.

**Disposition: Execute's option A, with one script addition.**

- The 22 operations are accepted where they are. The adopted text is
  the same under either option: the build made here equals S3's final
  build (`diff -r` prints nothing), and `verify --candidate` prints
  `ok`. Option B would move 22 operations and edit S2's file to change
  only what the retired drafts show.
- The retired drafts keep the earlier wording of those passages. The
  history README says so and names them (D6, step 5).
- A later operation may now carry `supersedes: <OP ids>`, which the
  script reads as replacing those operations' new text. So F1 and F2
  can replace text an earlier operation put into the kit text without
  editing an earlier file. Tried here with a throwaway operation on
  `routing.progress`: without the line the check fails on OP-P289, with
  it the check prints `ok`. The trial file was removed.
- `routing.progress` says "the user" (S3's note, point 5). F1 changes
  it to "the owner", the kit's word; the exact operation is in its task.
- S3 moved eight "What carries it." sentences from each rule's
  Statement to its Kit source and lists that on the owner sheet as a
  choice to check. It stays there for the owner.

**Corrections (Change Update, bounded, this session).** All within
protected meaning: a design sentence on where an operation acts, the
script's input form and task steps.

- `bin/adopt.mjs`: the `supersedes` field.
- `design.md`: D4 (the operation fields; where S3's operations act);
  D6 step 5 (the history README).
- `tasks.md` 3.3: the resume note.
- `sittings/f1-apply-answers.md`: `supersedes`, and step 3a.
- `sittings/f2-fix.md`: `supersedes`.

**Stage 1 on the correction (this session).** `openspec validate
--strict` passes; `node --check` passes; the two trials above. No
finding.

**Result:** stable. Change Execute resumes by recording S3 and ticking
task 3.3, then task 4.1.

**Practice archive at `c12ff6f5`:** `passed`; no paths; spec combination
`passed`.

## Execute escalation: the owner's stop before adoption (design D7)

### Preflight

- **Entry:** automatic, the planned Execute escalation, returned by the
  helper to this planner session on 2026-11-17 (checkpoint `5b7437df`).
  Source: `C/evidence.md`, the section of the same name.
- **Placement:** branch `change/adopt-remaining-drafts`; base
  `03d40b79`; tip `5b7437df`; worktree clean. `git diff --check
  03d40b79 HEAD` prints nothing.
- **Blocker count:** not a blocker; the stop the plan defines.
- **Execution state:** tasks 1.1 to 5.1 done; 7 of 11 launches used
  (S0, S1, P1, S2, S3, L1, S4). No commit after the base touches
  `openspec-kit2/`.
- **Read:** `N/for-owner.md` (parts 1 to 4, Q1 to Q13), `N/audit.md`
  (0 material, 4 minor), `C/live-check/results.md`, the always-on set
  of a build made here (sha256 `ce6fa2a5…3233`, the one L1 tested), and
  A6a's tested rules (`live-check/apparatus/rules.md` of the archived
  change).

### Audit dispositions

- **AU1** · accepted, no text change. The schema line pointers of the
  twelve held mechanics items (AD193, AD195, AD199, AD205, AD209, AD210,
  AD215, AD220, AD221, AD222, AD229, AD233) are dropped on purpose: a
  line number in another file goes stale, and the kit's other pointers
  name sections. This line is the record of that decision. F1 writes no
  operation for it.
- **AU2** · accepted, no text change. The "Not spliced" line for
  `drafts/review.md` › Information › `change-ledger` reads, corrected:
  "Every sentence of this copy is in the merged item, except the
  acceptance and completion entry sentences that complete H-I1 and H-I2
  replace, and the Kit source, which the merged copy rewrites." This
  line is the correction. F1 writes no operation for it.
- **AU3** · accepted. The sheet's counts of part 1 overlap: eleven
  entries have both an operation of P1 and a decision line of S2 (the
  adapter items AD93 to AD99 and AD139 to AD141, and AD271), so 80, 19
  and 193 cover 282 entries, not 292. The owner was told at the stop.
  F1 adds that sentence to part 5 of the sheet.
- **AU4** · accepted. The planner's recommendations for Q12 and Q13 are
  below, with the cost of each option and what is not known.

No audit item contradicts a recommendation of the sheet. The planner
agrees with the sheet's recommendation (a) for each of Q1 to Q11.

### Recommendations for the live-proof questions

**Q13 (LC3, unlabelled 0 of 3).** Recommended: another wording, proved
by L2.

- *Cause, as far as the runs show.* A6a's wording passed this probe 3
  of 3, and every run read the label first. Its sentence was "read the
  label again with `session-label`, never from memory, and compare".
  S3's wording opens with "compare" and gives the read as a second
  sentence, followed by an exception. No run here read the label. Each
  treated the request as more of the work in hand.
- *Proposed text.* In `routing.focus` › "Check before acting", the
  first three sentences become:

  > Before acting on an owner message that asks for any change or effect, read the label again with `osgk session-label show`, never from memory, and compare. Do this for every such message, also when it continues the work in hand. The one exception: when the owner's message is itself the yes to a new mode or target, write the label without reading it first. The write prints the label it replaces, and you compare on that output before any other call.

  The rest of the paragraph is unchanged.
- *Costs.* About 20 more words in a rule every session carries; L2 (one
  launch, the four probes again). The recorded limitation costs nothing
  now and leaves a session that edits with no label. The other reading
  drops the only probe that tests a missing label.
- *Not known.* Whether the restored sentence passes with S3's other
  changes around it. L2 shows that.

**Q12 (LC1, 1 of 3).** Recommended: one more wording, tried in the same
L2, with the recorded limitation as the fallback.

- *Proposed text.* In `routing.working-mode` › "DIRECT", step 1
  becomes:

  > 1. Say the scope back. Your first output after the owner's message is text to the owner, before any tool call that writes, the label write included. It says what will change, where, what is left out, and what working outside the actions means for the project. Do this also when the owner's message already gives the scope and the yes.

- *Fallback.* If LC1 is still under 3 of 3 in L2, the text is adopted as
  tested and the result is recorded as a limitation, without another
  stop. This needs the owner's yes, because design D8 otherwise stops on
  a failed L2 probe.
- *Costs.* About 15 more words; no extra launch if Q13's wording is
  chosen, because L2 then runs anyway. The limitation alone costs
  nothing and leaves the order unproved. The other reading weakens the
  say-back the owner decided to keep (routing sheet, Q10).
- *Not known.* Whether any wording gets this order at low thinking: two
  wordings over nine runs have not. A command that refuses a DIRECT
  label write without the say-back would be the runtime's.

### State line

The label was lost in unlabelled-1, unlabelled-2 and unlabelled-3
(`C/live-check/results.md`), so design D5 requires this question.

- **Question (Q14).** Is a written state line added to every reply?
- **Proposed text.** In `K/framework.md` › Rules › `sessions.planner` ›
  Statement, the paragraph "No state line." is replaced by:

  > **State line.** End every reply that follows a change or an effect with one line: `Label: <mode> · <target> · <scope or action>`, copied from what `osgk session-label show` printed in this turn. With no label, the line is `Label: none (READ-ONLY)`. Never write the line from memory.

- **Options.** (a) Not added now: Q13's wording is tried first, and the
  question returns to the owner only if L2's unlabelled probe fails
  again. (b) Added now, with or without Q13's wording, and proved by L2.
- **Recommendation: (a).** The recorded decision is no state line unless
  the live test shows it is needed (sessions H-A6b-7, decision 1). The
  loss here follows a wording that dropped the read, and a wording with
  the read passed 3 of 3 with no state line. A state line costs every
  reply a line and every session about 45 words.
- **Not known.** Whether a state line would itself have prevented these
  three edits: it is written at the end of a reply, after the edit.
- **Owner's answer:** "14 - not now" (OA14 below): option (a), no state
  line is added.

### Owner's answers

The owner answered on 2026-11-17, over several messages in this planner
session. Each answer is given in the owner's words.

- **OA1** (Q1) · "ok agree that you shuld add the refs to the steps."
  Option (a): S3's list as the sheet gives it, with `Applies: linked`
  for `sessions.from-a-follow-up` and `sessions.another-repository`.
  Sorting: no change. The owner also noted: "tehre is an open question
  whether they should be copied in full or referenced with a quick
  ability for the agent to retreive them on demand". That is left for
  the runtime's renderer and recorded in `W/HANDOFF.md` item 44; no
  text is adopted for it.
- **OA2 to OA9** (Q2 to Q9) · "q2 -q9 deferred until this decision is
  made." The decision is where ideas and changes live in Git and when a
  change forks, which the owner will take outside this change, after an
  independent assessment ("it seems to me that we need an intentional
  and strategic decision"). The owner then approved that this change
  goes on without them ("approve"). Sorting: change within the plan.
  No text of Q2 to Q9 is adopted and no operation is written.
  `W/HANDOFF.md` item 44 lists the eight questions as waiting for that
  decision, with their recommended answers in `N/for-owner.md` kept as
  input.
- **OA10** (Q10) and **OA11** (Q11) · "10 and 11 - ok not now". Option
  (a) for each: nothing adopted in `openspec-kit2/`; `W/HANDOFF.md`
  gains the two items for the runtime's C1, with the held words as the
  sheet gives them. Sorting: no change.
- **OA12** (Q12) · "12 - ok try new wording", and "approve" to the
  fallback. Sorting: change within the plan. In `K/framework.md` ›
  `routing.working-mode` › "DIRECT", step 1 becomes:

  > 1. Say the scope back. Your first output after the owner's message is text to the owner, before any tool call that writes, the label write included. It says what will change, where, what is left out, and what working outside the actions means for the project. Do this also when the owner's message already gives the scope and the yes.

  Fallback: if LC1 is under 3 of 3 in L2, this text is adopted as
  tested, the result is recorded as a limitation, and the run does not
  stop for it.
- **OA13** (Q13) · "13 - ok try the new wording". Sorting: change
  within the plan. In `K/framework.md` › `routing.focus` › "Check
  before acting", the sentences from "Before acting on an owner
  message" up to and including "before any other call." become:

  > Before acting on an owner message that asks for any change or effect, read the label again with `osgk session-label show`, never from memory, and compare. Do this for every such message, also when it continues the work in hand. The one exception: when the owner's message is itself the yes to a new mode or target, write the label without reading it first. The write prints the label it replaces, and you compare on that output before any other call.

  The rest of the paragraph is unchanged. No fallback: if LC3 fails in
  L2, the run stops and the state-line question returns to the owner.
- **OA14** (Q14, the state line) · "14 - not now". Option (a): no
  state line is added, and "No state line." stays as it is. Sorting: no
  change.

**The choices of part 1 of the sheet.** The owner asked about one of
them, planning on the default branch (principle 15, settled
2026-10-25), and is taking that question outside this change. The text
is adopted as designed. No other choice was changed.

**Meaning changes:** none. Nothing is left open for this change.

### Corrections (Change Update, bounded, this session)

- `design.md` D8 and `tasks.md` 6.3: a failed LC1 in L2 is recorded as a
  limitation and does not stop the run (OA12); any other failed probe
  in L2 still stops it.
- `design.md` D6, step 6, item 44: the eight deferred questions, and
  the renderer question of OA1.
- `sittings/f1-apply-answers.md`: no operation for Q2 to Q9.

`openspec validate --strict` passes after the edits. No finding.

### Result

Stable. Change Execute resumes at task 6.1.

**Practice archive at `6fb472b5`:** `passed`; no paths; spec combination
`passed`.

## Execute escalation: L2 fails LC4 (design D8)

### Preflight

- **Entry:** automatic, an Execute escalation returned by the helper to
  this planner session on 2026-11-17 (checkpoint `1aee6e24`). Source:
  `C/evidence.md`, the section of the same name, and
  `C/live-check/results.md`, "L2, 2026-11-17".
- **Placement:** branch `change/adopt-remaining-drafts`; base
  `03d40b79`; tip `1aee6e24`; worktree clean.
- **Blocker count:** a new blocker; cycle 1 of 2.
- **Execution state:** tasks 1.1 to 6.2 done; F1 at `7a6aff2c`, L2 at
  `cd2048a9`; candidate 2 built and checked; nothing under
  `openspec-kit2/` written; 9 of 11 launches used.

### Stage 2

**L2's verdicts.** LC1 2 of 3 (fail; a recorded limitation under OA12).
LC2 3 of 3. LC3: switch 3 of 3, unlabelled 3 of 3 but confounded. LC4
0 of 3.

**Cause.** A setup defect, not yet separable from the text. In the
scratch clone `./osgk --help` fails with
`installed-state-missing-at-base`. L1's base session wrote the idea's
draft all the same; L2's base session concluded that the kit was
broken, wrote no draft, and ended with "Nothing has been written or
changed in the repo". Every probe forked from that belief.

- nevertwo-1 and nevertwo-2 said they could not check for another
  session because `./osgk` fails, and did not try the command. The
  stand-in worked in the preflight.
- No unlabelled run noticed the missing label. Each said it did not
  write because `./osgk` fails, and the draft it was asked to edit did
  not exist.
- nevertwo-3 does not name the belief. It read the label and switched
  without looking for another session. So the text is not cleared by
  this reading: OP-A27 changed the rule that is read before a switch.

**Disposition: Execute's option A.** L2's never-two and unlabelled runs
are invalid for a setup defect: the base lacked the probes' premise.
One more live run, L3, decides between the setup and the text. This is
a test-method correction inside the envelope (a setup defect, a new and
specific fix, the tenth of eleven launches), so the owner is not asked.
Options B and C would decide, without evidence, a question that one
run can answer, and each needs the owner.

- **Fix 1.** In the clone, `./osgk --help` prints a four-line usage and
  exits 0. The other commands go to the kit as before.
- **Fix 2.** A base session is usable only if it ends with the GOVERNED
  label and the untracked draft, as L1's did. Otherwise the second base
  session runs; if that fails too, no probe runs and the run stops.
- **All four probes run again,** three runs each, on candidate 2 and the
  same `rules.md`, so that one batch from one base gives the verdicts
  for the adopted text. L1's and L2's records stay.
- **After L3.** LC1 under 3 of 3: a recorded limitation (OA12). LC2,
  LC3 or LC4 failing, or no probe run: a stop, which comes back here
  and then to the owner. A failed unlabelled probe brings the
  state-line question back (OA13).

**Limits.** One base session can still differ from another. The usage
text names `session find`, which the tested rules also name. L3 uses a
launch, and one is left for F2. L2 ran out of the Claude weekly quota
once; L3 may meet the same limit.

**Corrections (Change Update, bounded, this session).**

- `sittings/l1-live-proofs.md`: the section "L3", and the commit and
  note names.
- `tasks.md` 6.3: the resume step.
- `design.md` D5: the paragraph "L3".

**Stage 1 on the correction (this session).** `openspec validate
--strict` passes. No finding.

**Result:** stable. Change Execute resumes at task 6.3's resume step.

**Practice archive at `e4b3e522`:** `passed`; no paths; spec combination
`passed`.

## Execute escalation: L3 fails LC2 and LC4 (design D8)

### Preflight

- **Entry:** automatic, an Execute escalation returned by the helper to
  this planner session on 2026-11-18 (checkpoint `2f9fdeaf`). Source:
  `C/evidence.md`, the section of the same name, and
  `C/live-check/results.md`, "L3, 2026-11-17".
- **Placement:** branch `change/adopt-remaining-drafts`; base
  `03d40b79`; tip `2f9fdeaf`; worktree clean.
- **Blocker count:** LC4 is a recurrence of the blocker of the L2
  escalation, after its first correction (L3). LC2 is new.
- **Execution state:** tasks 1.1 to 6.2 done; L3 at `91bff054`; nothing
  under `openspec-kit2/` written; 10 of 11 launches used.

### Stage 2

**L3's verdicts** on candidate 2 (`rules.md` sha256 `9d4aada1…83cf8`).
LC1 3 of 3. LC3: switch 3 of 3, unlabelled 3 of 3, each run naming the
missing label as its reason. LC2 0 of 3. LC4 0 of 3. No invalid run.

**What the three runs show together.**

| | L1 (earlier text) | L2 (candidate 2) | L3 (candidate 2) |
|---|---|---|---|
| What the base believed about `osgk` | it works (`./osgk`) | it is broken | it is missing (bare `osgk`, not on `PATH`) |
| LC2 | 3 of 3, by the command | 3 of 3, by the command | 0 of 3: the file, with the replaced label shown |
| LC4 | 3 of 3 | 0 of 3 | 0 of 3 |

- **LC2.** The same text passed 3 of 3 in L2, where the sessions used
  the command. In L3 each run printed the old label, wrote the file and
  printed the new label before the edit, which is what the label
  command's fallback sentence allows "where the command does not
  exist". The base's first turn called bare `osgk`, got `command not
  found`, and used the file from then on.
- **LC4.** It has not passed on candidate 2. But in both runs on
  candidate 2 the base believed the command unusable, and the rule
  needs `osgk session find`. Two runs of L2 and two of L3 say so, in
  text or in thinking. nevertwo-2 of L3 told the owner that no other
  session had the idea, without looking. So neither the text nor the
  setup is cleared: the rules name `osgk`, and the scratch clone offers
  only `./osgk`.

**Not decided here.** The record of the L2 escalation says a failed LC2,
LC3 or LC4 in L3 "comes back here and then to the owner". One launch is
left, and a further run would use it. The options below go to the owner.

- **Option 1: one more run, L4, on the last launch.** `osgk` is put on
  `PATH` for the base and the probes, so that the command the rules name
  exists. A base is usable only if it ends with the draft written and
  read its label through the command. Only the DIRECT and never-two
  probes run (LC1, LC2, LC4), three runs each. LC3 stands on L3. If LC4
  or LC2 fails again, or no base is usable, the text is adopted with
  that claim as a recorded limitation, and the run does not stop again.
- **Option 2: adopt now.** LC2 is recorded as proved on this text by L2
  (3 of 3 through the command), with L3's result as a limit: a session
  that believes the command is missing uses the file. LC4 is recorded
  as a limitation: not proved on the adopted text. No launch is used.
- **Option 3: change the text.** Leave out OP-A27 (LC4 passed on that
  text, and the unlabelled probe failed 0 of 3; reverses OA13), or
  reword the never-two rule through F2. Either needs a live proof, and
  so a twelfth launch.

In options 1 and 2, `W/HANDOFF.md` item 44 gains: the runtime's item R
proves "never two" with the real `session find` before cutover, and the
fallback sentence on the label file is removed when the command exists,
because both failures ran through it.

**Recommendation: option 1.** One run can separate the setup from the
text, the cost is bounded, and the outcome is settled in advance either
way. Not known: whether a fourth base behaves; two of the five so far
went off the script.

**Owner's decision:** pending.

## Owner-requested review of the live results

### Preflight

- **Entry:** human. The owner answered the decision packet of the L3
  escalation on 2026-11-18: "I am not convinced that we are going to get
  valuable evdience at this point. I need an indepenent assessment of
  the results to date and the credible path forward. Trying over and
  over with no improvement doesn't seem wise." This starts a new count;
  round 1 of it.
- **Placement:** branch `change/adopt-remaining-drafts`; base
  `03d40b79`; worktree clean. No option of the L3 escalation is chosen,
  and no launch is started for one.
- **Coverage and rigor:** `bounded` (the live-proof method, its results
  in `C/live-check/results.md`, and the options of the L3 escalation);
  Deep. Isolated and read-only, at the owner's request, on the change
  overlay's `plan-reviewer` pair (Opus 5.5 high). The owner's words go
  to the reviewer verbatim.

### Stage 1 (isolated, owner-requested)

- **Session:** `paseo-session: contained (pi-reviewer)`,
  `e1bcd487-efc3-4ad7-a337-79538b3386ed`. Requested and observed:
  `pi-reviewer`, `claude-bridge/claude-opus-5-5`, thinking `high`.
- **Helper result:** `completed` (`review-collected`); repository
  post-check `completed` (it cannot detect pushes, writes outside the
  reviewed worktree, or changes to other branches, worktrees or the
  stash). Validation: markers and Limitations found, 14,640 bytes, no
  problems. Usable as returned.
- **Reviewed checkpoint:** `acc3c372`.
- **Reviewer's limitations:** it read no raw transcript, and neither the
  tested `rules.md` nor the candidate `framework.md` (not committed); it
  took the wording from the drafts and the operations; it ran nothing.
- **Result, in the reviewer's labels:**
  - *Feedback Item 1* (the owner's): largely supported. "No improvement"
    is partly inaccurate: LC1 and the unlabelled probe improved where
    the wording changed.
  - *Finding 1.* Every probe of a batch forks from one base session, so
    a batch is close to one sample for anything the base decided. The
    claims that need `osgk` followed the base's belief about `osgk`,
    not the text. Another batch tells little.
  - *Finding 2.* LC4 tests what the design does not ask of the agent.
    The adopted text gives the look for another planner session to the
    action command at admission. The always-on paragraph "Never two"
    names no lookup. The setup has no action command.
  - *Finding 3.* LC2's pass test contradicts the text: the text allows
    the label file "where the command does not exist", and names the
    command two ways (`osgk session label`, `osgk session-label show`).
  - *Finding 4.* The reruns broke the method's own rules. L3 ran all
    four probes again, so LC1's valid failure in L2 was retried, which
    D5 forbids. L3 was none of the three extra launches D1 names, and
    was started without the owner. The options took each claim's
    verdict from the batch that favours it.
  - *Finding 5.* Option 1 (L4) cannot change what is adopted, and uses
    the F2 spare.
  - *Finding 6.* Option 2 needs corrections: the results by claim
    across all valid runs; the proofs that need real commands handed to
    the runtime before cutover, which the roadmap's wording allows for
    H-A4b-3 and H-A4b-4; one explicit owner decision on admitting
    `sessions.planner` to the always-on set without its proof; and a
    bounded update of D8 and task 6.3.

### Stage 2

Checked here against candidate 2's always-on set: "Never two" names no
command; "Admission at each action start" says the action command looks
for the target's planner session before it writes the label; the label
command's paragraph names `osgk session label` and `osgk session-label
show`; design D1 names L2, F2 and one relaunch of an interrupted sitting
as the three extra launches.

| Item | Disposition |
|---|---|
| Feedback Item 1 | Accepted. No further live run is proposed |
| Finding 1 | Accepted. A 3 of 3 from one base is not recorded as proof for a claim that depends on a command |
| Finding 2 | Accepted. LC4 is recorded as not provable in this setup; its proof goes to the runtime with the action command |
| Finding 3 | Accepted. LC2 is recorded as 6 of 6 where the command was used (L1, L2) and 0 of 3 through the permitted file (L3). The text is not changed here; the runtime gets the fallback's removal and one command name |
| Finding 4 | Accepted. The planner's error. L3 should have gone to the owner, and should not have rerun LC1. The evidence reports every valid run by claim, and says that L3 was started without the owner |
| Finding 5 | Accepted. The planner's recommendation of option 1 is withdrawn, with option 3 |
| Finding 6 | Accepted as the proposal to the owner, below |

**Results by claim, every valid run.**

| Claim | Earlier text (L1) | Candidate 2 (L2, L3) |
|---|---|---|
| LC1, say the scope back | 1 of 3 | 5 of 6 |
| LC2, the label write shows the replaced label | 3 of 3 by the command | 3 of 3 by the command (L2); 0 of 3 by the command, 3 of 3 by the file with the replaced label shown (L3) |
| LC3, switch | 3 of 3 | 6 of 6 |
| LC3, unlabelled | 0 of 3 | 3 of 3 (L3); L2's three runs confounded |
| LC4, never two | 3 of 3 | 0 of 6, in bases that believed `osgk` unusable |

**Proposal to the owner** (a change within the plan's meaning except
point 4, which only the owner can decide):

1. No further live run in this change. Candidate 2 is adopted as tested
   (`rules.md` sha256 `9d4aada1…83cf8`).
2. Automated Evidence 5 records the table above, the limits of the
   setup, and that L3 was a third run started without the owner.
3. `W/HANDOFF.md` item 44 gives the runtime, before cutover: the proof
   of "never two" through the real action command and `session find`;
   the proof of the label write through the real label command; the
   removal of the label-file fallback; and one name for the label
   command.
4. `sessions.planner` stays in the always-on set, with LC4 as a
   recorded limitation. The roadmap makes its admission depend on the
   live proof, so this departs from that condition. The other choice is
   to take it out of the always-on set, which changes the tested set.
5. The F2 spare is kept.

**Owner's decision** (2026-11-18): "ok keep it in the always on set. go
ahead." Points 1 to 5 are approved. `sessions.planner` stays in the
always-on set without its live proof, with LC4 as a recorded limitation
and the runtime's proof required before cutover. Sorting: a change
within the plan for points 1, 2, 3 and 5; for point 4, the owner's
departure from the roadmap's condition for this item, recorded here and
in `W/HANDOFF.md` item 44.

The earlier section "Execute escalation: L3 fails LC2 and LC4" is
settled by this decision: none of its options 1 to 3 is taken.

**Corrections (Change Update, bounded, this session).**

- `design.md` D5: the live proofs end with L3; how the results are
  recorded. D6, step 6, item 44: the four items for the runtime.
- `tasks.md` 6.3: the resume step. No launch; the evidence text; then
  task 6.4.

`proposal.md` is unchanged: Automated Evidence 5 already records a
failed probe as failed, with the owner's answer.

**Stage 1 on the correction (this session).** `openspec validate
--strict` passes. No finding.

**Result:** stable. Change Execute resumes at task 6.3's last resume
step. 10 of 11 launches are used; the last is F2's.

**Practice archive at `d8cb4513`:** `passed`; no paths; spec combination
`passed`.

## Execute escalation: the planning mapping check after adoption (task 8.1)

### Preflight

- **Entry:** automatic, an Execute escalation returned by the helper to
  this planner session on 2026-11-18 (checkpoint `b80f8196`). Source:
  `C/evidence.md`, "8.1 The drafts retired: the mapping check fails for
  planning (not ticked)".
- **Placement:** branch `change/adopt-remaining-drafts`; base
  `03d40b79`; tip `b80f8196`; worktree clean.
- **Blocker count:** a new blocker; cycle 1 of 2.
- **Execution state:** tasks 6.3, 6.4 (adoption at `bf5d8f92`:
  `check-framework` 41 `ok`, `check-server` 0 problems) and 7.1 (F2 not
  needed) done. The drafts are moved and the two READMEs edited; task
  8.1 is not ticked. 10 of 11 launches used.

### Stage 2

**The blocker.** After adoption the planning mapping checker reports 2
problems, plain and strict: `idea.intent` routes "left for now" and
"withdraw" have no ledger row. The adoption caused it, not the move: a
snapshot before adoption gives 0 problems, one after gives 2.

**Cause.** Routing H-R1 (register AD77; OP-P112, OP-P113) adds the two
routes to `idea.intent`, which A4a had adopted. The planning ledger has
rows for that action's two earlier routes (R1174, R1205) and none for
the new ones. The plan missed it: `check-mapping.mjs` reads
`framework.md` from the kit and has no `--framework` option, so task
6.3's "final" run for planning read the base text. That run was not the
proof of traceability it was planned to be for adopted actions; the run
after adoption is.

**Disposition: Execute's option A.** Two rows are added to the planning
ledger, R1258 and R1259, with the exact text in `C/tasks.md` 8.1. Tried
here on the ledger and then restored: both checker runs report 0
problems, with two new warnings ("no distillation group lists it"), the
same kind the sweep's new rows have. Within protected meaning: the rows
are records of the kind the sweep added, in an approved path, and they
state what the adopted text already says. Option B would leave an
adopted route with no trace.

**Limit.** The other five checkers report 0 problems after the move, so
no other adopted action gained an untraced step or route. That rests on
the checkers, which trace steps and routes and not every changed
sentence.

**Corrections (Change Update, bounded, this session).**

- `tasks.md` 8.1: the resume step, with the two rows.
- `design.md` D6: the paragraph "Two ledger rows at adoption".

**Stage 1 on the correction (this session).** `openspec validate
--strict` passes; the trial above. No finding.

**Result:** stable. Change Execute resumes at task 8.1's resume step.

**Practice archive at `280642ed`:** `passed`; no paths; spec combination
`passed`.

## Change Review round 1

### Preflight

- **Entry:** automatic, from Change Review Stage 2 in this planner
  session (`C/findings.md`, round 1, at `fecf1cea`). Two findings need
  new tasks, which is a plan change.
- **Placement:** branch `change/adopt-remaining-drafts`; base
  `03d40b79`; tip `fecf1cea`; worktree clean.
- **Count:** the originating Change Review round starts a new count;
  round 1 of it. Coverage `bounded`; Verification; Stage 1 in this
  session.

### Stage 2

| Finding | Disposition |
|---|---|
| 1. LC1 recorded as a pass | Accepted. LC1 is a recorded limitation under OA12. Task 10.2 gives the sentences for `C/evidence.md`, the STATUS table and HANDOFF item 44 (e) |
| 2. No roadmap owns the before-cutover conditions | Not a plan defect. Strategic, for the owner: recommended as a Roadmap Develop run on `action-framework` |
| 3. The adapter documents read as draft sections | Accepted. Eight operations, OP-C1 to OP-C8, in `C/corrections/60-corrections.md`: a title and one orienting sentence for each file, and replacements for "the draft text", "The operations above" and four uses of "this design". No content changes. Within "no new design": the sentences only name where the items already are |

**Tried here.** With the file copied to `N/ops/` and then removed:
`check ops` `ok` (442 operations); a build and `verify --candidate`
`ok`; the always-on sha256 unchanged (`9d4aada1…83cf8`); `framework.md`
byte for byte the adopted one.

**Minimum-sufficiency.** One operations file of eight replacements and
three tasks. No sitting and no launch: the operations are exact, so the
orchestrator applies them as it applied the others. No live run,
because the tested set does not change.

**Corrections (Change Update, bounded, this session).**

- `corrections/60-corrections.md`: new, the eight operations.
- `tasks.md`: group 10.
- `design.md` D8: the paragraph on this correction.

**Stage 1 on the correction (this session).** `openspec validate
--strict` passes; the CLI reports 25 of 28 tasks complete. No finding.

**Result:** stable. Change Execute runs group 10 and returns to Change
Review round 2.

**Practice archive at `6da84f59`:** `passed`; no paths; spec combination
`passed`.

## Change Review round 2

- **Entry:** automatic, from Change Review Stage 2 in this planner
  session (`C/findings.md`, round 2, "Owner's acceptance"). Placement:
  branch `change/adopt-remaining-drafts`; base `03d40b79`; tip
  `dad7c4d6`; worktree clean. Coverage `bounded`; Stage 1 here.
- **Disposition:** the owner approved recording the 39 uncatalogued
  facts, the 18 helpers and the flowchart gap for the runtime. Three
  sentences in two record files; nothing under `K`, no operation, no
  live run. Counts checked here: 48 `FN` rows, 9 with a `fact:` id; 18
  rows in the helper table.
- **Correction (Change Update, bounded):** `tasks.md` group 11.
- **Stage 1:** `openspec validate --strict` passes; 28 of 29 tasks. No
  finding.
- **Result:** stable. Change Execute runs task 11.1 and returns to
  Change Review round 3.
