# For the owner: adoption of the remaining drafts

This sheet is for the owner's stop before adoption. S2 wrote parts 1, 3 and 4. S3 adds the questions of part 2 and completes the sheet. Part 5 is filled after the owner answers.

The other files of this folder are the record behind it: `decisions.md` has one line for every decision named here, and `ops/` has the exact text of every change.

## 1. What was done

**The sweep.** The kit changed after each conversion ledger was read. S1 listed every changed or new statement as a sweep entry, 169 in all. S2 decided each one:

| Decision | Entries | What it means |
|---|---|---|
| corrected | 51 | The drafted or adopted text said something the kit no longer says, or lacked something the kit now says. An operation changes the text. |
| placed | 89 | The text already carries the statement, or a ledger row now points to the item that carries it. |
| outside the conversion | 29 | The statement is not about what an agent does in the design. Part 3 lists these. |

196 ledger rows that waited for a decision now have a destination, and 16 of them are held for the routing layer in `conversion/routing/held-rows.md`. The 34 rows of the drift register's new section have their dispositions.

**The known case.** Change Execute no longer runs the full pre-integration check before it hands over. The drafted steps and every held item that repeated the old duty are corrected. Execute now runs the tests that cover what it changed, and Complete runs the full check.

**The entries left open.** The register has 282 entries. P1 applied the 80 whose text and place were exact, and 19 are marked for no adoption (part 4). S2 wrote a decision line for 193 entries: every entry that needed a place, and every entry that P1 left.

- 169 are applied by operations. S2's file, `ops/20-placing.md`, has 247 operations.
- 24 have no operation. `decisions.md` gives the reason for each. Seven are open points for S3, the live sitting or the owner. Four cannot be adopted yet (below). One is the reserve rule `routing.focus-reminder`, which is not adopted because its live check has not run. The other twelve are already carried by other text, or are records and later tasks with no text of their own.
- 44 lines are marked "agent wording": the record gave a decision and no words, and S2 wrote the shortest text that states it.

**Choices the owner may want to check.** None of these is a question. Each follows a recorded decision, and each is easy to reverse before adoption.

1. **`change.execute` has Context `same` and Profile `executor`.** The roadmap's outcome for this item still says "Context `fresh`" (the decision of 2026-11-15). The later sessions design says that it changes that clause: with the profile `executor`, `same` means the executor's own session, which starts fresh at the first entry and is resumed when the work comes back (held item H-S21, which the owner answered yes to). S2 followed the later record (`decisions.md`, AD162 and AD268).
2. **The executor does its own tasks.** The decision of 2026-11-15 gave no words. S2 wrote one sentence in `change.execute`, one clause in `change.write`, two marks in the tasks template (the level, and isolation) and two sentences in the `worker` profile (AD268, AD118).
3. **Eight always-on rules gained one sentence each.** The mechanics inventory decided that each rule names the command that carries its reads and writes. For 23 rules and one preamble topic, S2 added that sentence as a last paragraph, "What carries it." Eight of the rules are read by every session at every message: `routing.owner-messages`, `routing.feedback`, `routing.working-mode`, `routing.target`, `routing.entry-action`, `routing.primary-idea-first`, `routing.focus` and `sessions.planner`. The owner asked earlier that the always-on text stay short. If these eight sentences are not wanted there, S3 or the owner can remove them (AD204 to AD209, AD212, AD225).
4. **A new always-on rule, `routing.progress`.** It is today's instruction to give short progress updates during long tool work, which the kit holds only in code. The mechanics inventory decided to state it as a rule (AD253).
5. **`recovery.bounded`, "When a session stops or is lost."** The owner's record of 2026-11-09 is kept with its numbering, because the leave to drop the numbers is not recorded (AD42).
6. **`work.delegation` keeps Status `owner` and has no Intent.** The held item leaves both for the owner (AD31).
7. **The explicit `blocked` routes are dropped from four cards** (`review.planning`, `review.delivery`, `change.execute`, `change.complete`), as the mappings direct. Every action has the preamble's default. What each route's Information said is now in the blocker entry's paragraph of `change-ledger` (AD23, AD50, AD280).
8. **Four operations of P1 were changed**, because the framework check refused their result or because they collided with an operation of S2. The handoff note in `progress.md` lists each with its reason.

**What could not be adopted, and goes back to planning.** The handoff note lists each under "Return to planning".

1. The Context of `idea.intent` and `change.propose` was to read the coverage on the review disposition entry. The framework check cannot read an entry name that has a space in it, so the two lines stay as adopted (AD24).
2. A worker's return route was to say that the worker drafts follow-ups. The framework check refuses the line until it treats a follow-up as it treats a blocker entry (AD106, AD107).
3. Nine session rules are shown only where a step cites them, and the record names the steps for one rule only, `sessions.context`. No step cites the other nine yet, so no action shows them (AD271).
4. Moving an active change under a new sequence is not designed (AD124).

## 2. Questions

S2 wrote no question. It found no two recorded decisions that disagree without a later record that settles them. S3 writes its questions here.

## 3. What was classed as outside the conversion

29 sweep entries state something that the design does not need to say. `decisions.md` gives each one's reason.

**Today's mechanism, which ends at cutover (18 entries).** The statement describes how today's kit does something that the design does differently.

- SW31: the call syntax of today's session helper.
- SW76: today's role labels. In the design a session's label comes from command `session`.
- SW156: the recovery text of today's Pi extension for a command that reached its time limit.

**The project's own testing (8 entries).** The statement is guidance that each project enforces with its own tools, or it binds only this repository's test suite.

- SW97: the test-suite contract. The kit's standard says that the project's runner enforces it and that no kit workflow checks it.
- SW98: the host test lock, which a project's own runner takes.
- SW161: the specification `repository-test-limits`, which binds this repository's own tests.

**No agent behaviour (2 entries).**

- SW4: a sentence that only points to another section of the same skill.
- SW24: a new heading with no statement of its own.

**Machinery the runtime builds (1 entry).**

- SW158: how the helper validates the project's declaration file. The command's contract stays in the design; the list of allowed keys is the runtime's.

## 4. Left for later owners

**Nothing to do: withdrawn or moot (13 register entries).** The mappings withdrew these held items, or a later design decision removed their subject: AD101, AD123, AD126, AD181 to AD183, AD194, AD200, AD201, AD218, AD224, AD236, AD255.

**Nothing to do: records of what a name means or of finished work (4 entries).** AD144, AD160 and AD161 record what `session-launch` refers to after adoption, with the text unchanged. AD178 records that the 34 launch and session rows each have a home.

**For the owner, at acceptance (1 entry).** AD125: one accepted requirement of the governed review is in no conversion ledger. The routing design left it to be offered to the owner as a follow-up for the ledgers' owners.

**For the runtime roadmap (1 entry).** AD278: the rule for the executor's level is looked at again after the runtime's item B5.

**Left by this sitting's decisions.**

- For C1, which owns the framework check and the templates: the two check limits in part 1 ("What could not be adopted", 1 and 2); the path of the tasks template, which S2 put at `templates/change/tasks.md`, the path the draft chose; and the names of the executor levels in `model-roles`.
- For the runtime: the helpers that are still to build. `docs/rule-mechanics.md` now lists them with the steps that wait for each, and says what is still to build for command `follow-up`.
- For the owner or a later design: `work.delegation` has no Intent (part 1, choice 6).
- Facts that the mechanics inventory found in the text and that have no catalogue id yet: "Current branch", "Session state", "Where a write lands", "Whether a checkout is another repository", the `launch-approval` setting, and four that `change.complete` reads. The handoff note lists them.

## 5. The owner's answers

(Filled after the owner's stop.)
