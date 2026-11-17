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

S2 wrote no question. It found no two recorded decisions that disagree without a later record that settles them. The numbers below are their final ones: Q1, Q10 and Q11 follow in the next commit.

### Sessions that share the primary checkout (Q2 to Q9)

Several sessions work in the project's primary checkout at the same time: the planner session of every open idea and change, an idea's workers, and each integration and cleanup. A Git checkout has one working tree and one staging area, and all of them share both. The sessions design left eight points open about this (`drafts/sessions.mapping.md`, "Sessions that share the primary checkout: the two cases"). Each is a question below. Case 1 is two sessions that stage or commit there at the same time (Q4 to Q6). Case 2 is an integration or a cleanup that finds another session's unsaved work there (Q2, Q3, Q7 to Q9).

Each recommendation states a rule and leaves the mechanism to the runtime, and none creates a repository-wide lock, which the adopted rule forbids (`planning.unique-meaning` › "Coexistence without machinery"). No operation is written for any of them before you answer. Locators are items of `openspec-kit2/framework.md` as the candidate holds them, unless a file is named.

### Q2. What does "clean" ask of the primary checkout when other sessions work in it?

**What the text says now.** The cleanup brings the primary checkout's default branch up to date "when that checkout is clean and on the default branch. Otherwise it keeps the checkout as it is" (`sessions.cleanup` › "From where"; `branch-cleanup`, Effects; your decision of 2026-11-16). Neither says what "clean" means. A step writes the working tree and commits only at its route (`schema/action-schema.md`, §1, "The one commit invariant"), so another planner session's unsaved work is the usual state of that checkout. Today's command reads "clean" as: no tracked file has an uncommitted change. It counts an untracked file only when the update would write over it (`.openspec-kit/lib/branch-cleanup.mjs`, `advanceLocalDefault`).

**Options.**

- **(a) Today's meaning.** Clean means that no tracked file has a change, whichever session made it.
  - Cost to you: while another session has unsaved work, the cleanup keeps the checkout, and the closing message tells you that the default branch there is still to be brought up to date. This will be common when several ideas and changes are open.
  - Cost to the runtime: none. It is today's check.
- **(b) Clean where it matters.** The update runs whenever it changes no file that has unsaved work.
  - Cost to you: files change under a session that is at work. It keeps its own edits, but what it read earlier may be out of date, and it is not told (Q8).
  - Cost to the runtime: a new check, and a proof that an update which stops halfway leaves the checkout as it was.

**Recommendation: (a).** It adds nothing, and it never changes files under a session at work. Not known: how often the checkout is left behind in practice, and how much later work then starts from an old default branch. The runtime can measure both once sessions run.

**Text it would adopt.** In `branch-cleanup`, Effects, after the sentence that ends "is kept as it is and reported with the reason.":

> Clean means that no tracked file of the checkout has a change, staged or not, whichever session made it. An untracked file counts only when the update would write over it.

### Q3. With no remote, where is the merge made when the primary checkout holds another session's unsaved work?

**What the text says now.** With no remote, or under a policy that permits no remote effect, `integrate` "creates and verifies the same merge on the local default" (`integrate`, Definition; `drafts/complete.mapping.md`, H-K3). It does not say in which checkout, or what it asks of that checkout. "A conflicted or unverified worktree is retained and reported, and nothing is rolled back" (`integrate`, Effects). On the publishing route, today's helper builds the merge in a temporary worktree of its own and leaves the checkout it runs from untouched (`.openspec-kit/lib/integrate.mjs`).

**Options.**

- **(a) Build it apart, and move the default branch only into a clean checkout.** The merge is built outside every checkout's working tree, as on the publishing route. The local default branch moves to it under the condition of Q2. If the checkout is not clean, the command stops with nothing merged and says why.
  - Cost to you: on this route, a completion waits until the other sessions in the primary checkout have committed their work, and you start it again.
  - Cost to the runtime: the local-only route reuses the publishing route's way of building the merge.
- **(b) Move the default branch whenever the merge touches no file with unsaved work.**
  - Cost to you: as Q2 (b).
  - Cost to the runtime: as Q2 (b).
- **(c) Merge in the primary checkout's working tree.** It needs a clean tree in any case, and a failed merge leaves its traces in the checkout that every planner session uses.

**Recommendation: (a),** with the meaning of "clean" that you choose in Q2. Not known: whether a stopped completion on this route is frequent enough to matter. The runtime must prove the mechanism when it builds the command.

**Text it would adopt.** In `integrate`, Definition, after "runs `branch-cleanup` in its local-only mode with the default branch and the merge it was given.":

> On this route it builds the merge outside the working tree of every checkout. It moves the local default branch to the merge only when the checkout that holds that branch is clean (`branch-cleanup`). Otherwise it stops with nothing merged and reports the reason, and the action runs again once the checkout is clean.

### Q4. How does a route's command commit only its own paths when another session's changes are in the same checkout?

**What the text says now.** Every commit is made by a route's command (`schema/action-schema.md`, §1 and §7). An action's commit "covers its own paths only", with no "inclusion of unrelated dirt" (`owner.authority` › "Commits and publication"). Each action resolves the exact files it may change (`planning.unique-meaning` › "Resolve the write set and the evidence set"). Uncommitted changes need attribution: their presence alone "proves no authority and selects no route" (fact `git.changes`). No text says what the command does with changes that are not its own. The staging area is shared, so a commit of "everything staged" would take another session's staged files with it.

**Options.**

- **(a) Commit by path, and leave the rest.** The command commits exactly the paths of its action's records and its route's writes. It leaves every other change as it is, staged or not, and does not report it. A change on one of its own paths that its action did not make is an overlap, and stops the commit.
  - Cost to you: none in the normal case. An overlap comes to you as a stop.
  - Cost to the runtime: it must prove that a commit by path leaves another session's staged files staged, and it must find a way to tell the action's own change from a foreign one on the same path.
- **(b) Require a checkout with no foreign change before each commit.**
  - Cost to you: commits stop whenever another planner session is in the middle of an action, which is most of the time.
  - Cost to the runtime: none.
- **(c) Give every planner session a worktree of its own.** This reverses your decision that planner sessions work in the primary checkout (`sessions.planner-session` › "Where planner actions run").

**Recommendation: (a).** It states what the adopted rules already imply, and adds no lock. Not known: how the command recognises a foreign change on one of its own paths. If the runtime finds no reliable way, the last sentence falls back on the planning rule, which keeps two actions from having the same file in their write sets. One sentence of a rule that every session carries reads differently in a shared checkout: `routing.focus` › "Governed commits" calls a change "that no route committed" a finding of the next action that reads the worktree. S3 recommends no change there. The fact it cites already asks for attribution, and a change to that rule would need the live proofs again.

**Text it would adopt.** In `schema/action-schema.md`, §7, after the first paragraph:

> The route's command commits exactly the paths of the action's records and the route's writes, named one by one, whatever else the checkout holds. It leaves every other change as it is, staged or not: that work is another session's. A change on one of its own paths that the action did not make is an overlap (`planning.unique-meaning`): the command stops before the commit and reports the path.

### Q5. What does the command do when another session's commit lands between its admission check and its own commit?

**What the text says now.** For a write, `admission` "runs immediately before the admitted commit" (`admission`, Definition). Active work may coexist while write sets do not conflict, and overlap matters only when concurrent work changes the files an action writes or the files its evidence depends on (`planning.unique-meaning`). No text covers a commit that arrives in between.

**Options.**

- **(a) Look at what moved.** If the branch moved, the command looks at what the new commits changed. When they touch none of the action's own paths and nothing its evidence depends on, it commits on the new tip. Otherwise it stops, and admission runs again.
  - Cost to you: none, unless the two pieces of work really overlap.
  - Cost to the runtime: one comparison, and a proof that the check and the commit cannot be separated by a third commit.
- **(b) Run admission again whenever the branch moved.**
  - Cost to you: none directly, but a busy checkout can make a command repeat its check several times.
  - Cost to the runtime: a retry loop with a limit.
- **(c) Hold a lock from the check to the commit.** The adopted rule forbids a repository-wide lock.

**Recommendation: (a).** It applies the overlap rule that is already adopted to this one moment. Not known: whether Git's own locking is enough to make the check and the commit one step. The runtime must prove that when it builds the command.

**Text it would adopt.** In `admission`, Definition, after "For a write it runs immediately before the admitted commit.":

> If the branch has moved between that check and the commit, the command looks at what the new commits changed. When they touch none of the action's own paths and nothing its evidence depends on, it commits on the new tip. Otherwise it stops, and admission runs again.

### Q6. Must two route commands in one checkout run one after the other?

**What the text says now.** "Create no repository-wide lock, inventory, hidden state file, controller or default managed worktree" (`planning.unique-meaning` › "Coexistence without machinery"). Nothing says whether two route commands may run at once. Git itself lets only one process write the staging area of a checkout at a time, and makes the second fail.

**Options.**

- **(a) No order is imposed.** Two commands may run at the same time. The kit adds no lock. A command that finds Git busy tries again a few times, then stops and reports, with nothing committed.
  - Cost to you: rarely, a route reports that it could not commit, and it is run again.
  - Cost to the runtime: a bounded retry, and the proofs of Q4 and Q5.
- **(b) A queue or a lock file of the kit's own.** The adopted rule forbids it, and a lock left behind by a session that died would block every other session.
- **(c) One worktree for each planner session.** As Q4 (c).

**Recommendation: (a).** With Q4 and Q5 answered as recommended, two commands that write different paths do not need an order. Not known: how many tries are right. That is the runtime's to set.

**Text it would adopt.** In `schema/action-schema.md`, §7, after the paragraph of Q4:

> Two route commands may run in one checkout at the same time. The kit adds no lock of its own. A command that finds Git busy tries again a few times, and then stops and reports, with nothing committed.

### Q7. Which checkout must be clean for the cleanup to remove a branch?

**What the text says now.** `branch-cleanup` acts only with a "clean worktree" and "no unresolved Git operation" (`branch-cleanup`, Definition). It does not say which worktree, and the cleanup now runs from the primary checkout (`sessions.cleanup` › "From where"). Today's command checks the worktree of the branch that it removes (`.openspec-kit/lib/branch-cleanup.mjs`, the candidate check).

**Options.**

- **(a) The worktree of the branch that is removed.** The state of the primary checkout matters only for bringing its default branch up to date (Q2).
  - Cost to you: none.
  - Cost to the runtime: none. It is today's check.
- **(b) The primary checkout as well.**
  - Cost to you: an integrated branch and its worktree stay whenever another planner session has unsaved work, and leftovers build up.
  - Cost to the runtime: none.

**Recommendation: (a).** Removing a merged branch and its worktree touches no file of the primary checkout. Nothing is unknown here.

**Text it would adopt.** In `branch-cleanup`, Definition, after "no unresolved Git operation.":

> The clean worktree it asks for is the worktree of the branch it removes, never the checkout it runs from.

### Q8. Is a session in the primary checkout told that the default branch moved under it?

**What the text says now.** Nothing tells it. `admission` observes "worktree and ancestry" itself, fresh at each call, and for a write it runs immediately before the commit (`admission`, Definition). Command `session` sends only to a session the caller started (`send`) or to a target's planner session (`return`).

**Options.**

- **(a) It learns at its next admission check.** No message is sent.
  - Cost to you: none.
  - Cost to the runtime: none beyond Q5.
- **(b) The cleanup tells every open session in that checkout.**
  - Cost to you: messages arrive in sessions in the middle of their work.
  - Cost to the runtime: a new operation of command `session`, which today reaches no session that the caller did not start, and a way to list sessions by where they run.

**Recommendation: (a).** With Q2 (a) the default branch moves only in a checkout where no session has unsaved work, so a session at most read files that then changed, and Q5 catches the case that matters at its commit. Not known: whether a session that only reads, and never commits, acts on an old reading. No option here covers that.

**Text it would adopt.** In `sessions.cleanup` › "From where", at the end:

> No session at work in the primary checkout is told that its default branch has moved. Each learns it at its next admission check, which reads the branch afresh (`admission`).

### Q9. What does "idle" ask of a primary checkout that is not the caller?

**What the text says now.** `branch-cleanup` "may fast-forward an idle, clean primary checkout that is not the caller" (`branch-cleanup`, Effects, the clause that sessions H-S10 keeps). "Idle" is not defined. Today's command reads it as: no Git operation is unfinished in that checkout (`.openspec-kit/lib/branch-cleanup.mjs`, `advanceLocalDefault`). Since the cleanup runs from the primary checkout, this clause applies only when a cleanup is run from somewhere else.

**Options.**

- **(a) Today's meaning.** Idle means that the checkout has no unfinished Git operation: a merge, a rebase, a cherry-pick, a revert or a bisect. Sessions at work are covered by "clean" (Q2).
  - Cost to you: none.
  - Cost to the runtime: none.
- **(b) Also: no session is in a turn there.**
  - Cost to you: the update is skipped more often.
  - Cost to the runtime: the session interface must list sessions by where they run, which it does not promise (`session` › "`find`").

**Recommendation: (a).** It adds no new duty, and the clause is now rare. Nothing is unknown here.

**Text it would adopt.** In `branch-cleanup`, Effects, after "may fast-forward an idle, clean primary checkout that is not the caller.":

> Idle means that the checkout has no unfinished Git operation.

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
