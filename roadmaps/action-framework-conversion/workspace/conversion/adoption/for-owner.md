# For the owner: adoption of the remaining drafts

This sheet is for the owner's stop before adoption. S2 wrote parts 1, 3 and 4, and S3 completed them and wrote the questions of part 2. The live sitting adds its results under "Live proofs" in part 2. Part 5 is filled after the owner answers.

The other files of this folder are the record behind the sheet: `decisions.md` has one line for every decision named here, and `ops/` has the exact text of every change.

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
- 24 had no operation from S2. `decisions.md` gives the reason for each. S3 has since settled five of them, which were the wording of the always-on rules. Four are behind questions of part 2: one behind Q10, two behind Q11, and one behind Q2 to Q9. One is the live proofs. One is the reserve rule `routing.focus-reminder`, which is not adopted because its live check has not run. One is left for the runtime (part 4). The other twelve are already carried by other text, or are records and later tasks with no text of their own. Q1 is about an entry that S2 applied in part.
- 44 lines are marked "agent wording": the record gave a decision and no words, and S2 wrote the shortest text that states it.

**The rules every session carries.** These are the rules a session reads at every message: seven `routing.*` rules, `routing.progress`, `sessions.planner`, `records.privacy` and `owner.requests`, with the definition of the label command. The routing design left their wording to this change, with proposed text for 30 passages. S3 decided each one (`decisions.md`, "The always-on wording (S3)"), in 53 operations (`ops/30-open-points.md`):

| | Adopted as proposed | S3's own text | Unchanged |
|---|---|---|---|
| The five passages that read against the follow-up design (H-A4b-5) | 1 | 3 | 1 |
| The 25 passages that were hard to read or held design notes (H-A4b-6) | 21 | 3 | 1 |

- **Your recorded answers are applied.** The say-back before a DIRECT change stays (Q10 of the routing sheet). The sentence that named "roadmap" and "improvement" is removed (Q14). The entry table stays where the rule can point at it (Q15).
- **The DIRECT wording** is now three numbered steps. The say-back comes first, before any tool call that writes, also when your message already gives the scope and the yes. With your yes already given, the agent then goes on without waiting.
- **The label write.** The label command's definition now says that a write prints the label it replaces. The rule "Check before acting" compares your message with what the command shows, and asks for no separate read before a label write.
- **Size.** The eleven rules have about 3,900 words, against about 3,770 before S3. The label command's definition, which a session also carries, has about 300.
- The live sitting proves this wording, and records the result under "Live proofs" in part 2.

**The adapter files (decided).** You decided on 2026-11-17 that the two adapter sections of the drafts become two files: `openspec-kit2/docs/cutover-adapter.md` and `openspec-kit2/docs/harness-adapters.md` (`plan-review.md`, round 3, Q1). The operations place them there. This is not a question.

**Choices the owner may want to check.** None of these is a question. Each follows a recorded decision or the sitting's task, and each is easy to reverse before adoption. A change to the text of an always-on rule after the live proofs means that the proofs run again.

1. **`change.execute` has Context `same` and Profile `executor`.** The roadmap's outcome for this item still says "Context `fresh`" (the decision of 2026-11-15). The later sessions design says that it changes that clause: with the profile `executor`, `same` means the executor's own session, which starts fresh at the first entry and is resumed when the work comes back (held item H-S21, which the owner answered yes to). S2 followed the later record (`decisions.md`, AD162 and AD268).
2. **The executor does its own tasks.** The decision of 2026-11-15 gave no words. S2 wrote one sentence in `change.execute`, one clause in `change.write`, two marks in the tasks template (the level, and isolation) and two sentences in the `worker` profile (AD268, AD118).
3. **"What carries it." is no longer in the eight always-on rules.** The mechanics inventory decided that each rule names the command that carries its reads and writes, and S2 added that sentence to 23 rules and one preamble topic as a last paragraph. Eight of those rules are read by every session at every message, and a session can do nothing with the sentence. S3 moved it, for those eight, from the rule's text to the rule's source note, so the item still names what carries it. The fifteen other rules keep the paragraph (`decisions.md`, "What the read of the whole set found").
4. **A new always-on rule, `routing.progress`.** It is today's instruction to give short progress updates during long tool work, which the kit holds only in code. The mechanics inventory decided to state it as a rule (AD253). It says "the user" where the other rules say "the owner".
5. **`recovery.bounded`, "When a session stops or is lost."** The owner's record of 2026-11-09 is kept with its numbering, because the leave to drop the numbers is not recorded (AD42).
6. **`work.delegation` keeps Status `owner` and has no Intent.** The held item leaves both for the owner (AD31).
7. **The explicit `blocked` routes are dropped from four cards** (`review.planning`, `review.delivery`, `change.execute`, `change.complete`), as the mappings direct. Every action has the preamble's default. What each route's Information said is now in the blocker entry's paragraph of `change-ledger` (AD23, AD50, AD280).
8. **Four operations of P1 were changed**, because the framework check refused their result or because they collided with an operation of S2. S2's handoff note in `progress.md` lists each with its reason.
9. **Two paragraphs of the preamble topic `follow-ups` are removed.** "The other sides of a merge." and "Feedback about another target." were there only to make an always-on rule agree with the follow-up design inside an action. `routing.primary-idea-first` and `routing.feedback` now say it themselves. The two sentences of "During execution" stay, because they are the rule for a follow-up.
10. **`routing.feedback` gained one paragraph, "Another target."** Feedback about another target is noted as a follow-up, and only a request to work on that target now is a switch. The proposed second sentence for `routing.owner-messages` was not added, because it would say the same twice.
11. **The entry table is in `docs/cutover-adapter.md`, item A2, and the rule points to it.** `routing.entry-action` does not carry the table itself. A session opens the file to choose an action. The file's name and its column of today's workflows will read oddly after cutover.
12. **The label's stand-in file is still named.** The label command's definition keeps the sentence that, where the command does not exist, the label is the file `.osgk-session-label` in the session's checkout. Sessions that share the primary checkout would share that file. S2 kept the sentence because the command is not built yet. Part 4 lists its removal for the runtime.
13. **Twenty-two of S3's operations change `framework.md` and not the draft.** The design asks for each wording change in the draft that holds the passage. Where an operation of S2 already holds the same paragraph, the script refuses a later change in the draft, and a sitting may not edit an earlier sitting's file. So the retired drafts keep the earlier wording of six passages and of the eight "What carries it." paragraphs. `decisions.md` lists the operations.

## 2. Questions

S2 wrote no question: it found no two recorded decisions that disagree without a later record that settles them. S3 wrote the eleven below. They are in the order of how much each answer changes. Each gives the facts, the options with what each costs, one recommendation, and the exact text it would adopt. No operation is written for any of them before you answer.

| | Question | Recommended |
|---|---|---|
| Q1 | Which steps show the nine session rules that no step cites yet? | (a) the list |
| Q2 | What does "clean" ask of the primary checkout when other sessions work in it? | (a) today's meaning |
| Q3 | With no remote, where is the merge made when the primary checkout holds unsaved work? | (a) apart, and only into a clean checkout |
| Q4 | How does a route's command commit only its own paths in a shared checkout? | (a) by path |
| Q5 | What if another session's commit lands between the admission check and the commit? | (a) look at what moved |
| Q6 | Must two route commands in one checkout run one after the other? | (a) no |
| Q7 | Which checkout must be clean for the cleanup to remove a branch? | (a) the removed branch's worktree |
| Q8 | Is a session told that the default branch moved under it? | (a) no |
| Q9 | What does "idle" ask of a primary checkout that is not the caller? | (a) today's meaning |
| Q10 | The Context of `idea.intent` and `change.propose`: adopt the held words now? | (a) not now |
| Q11 | The workers' drafted follow-ups: adopt the two held lines now? | (a) not now |

### Q1. Which steps show the nine session rules that no step cites yet?

**The facts.** Ten `sessions.*` rules are "pasted": an action shows such a rule only where one of its steps cites it. The record named the steps for one of them, `sessions.context`, and S2 cited it on 14 steps. No step cites the other nine, so no action shows them (`decisions.md`, AD271). Two of the nine are also pointed to from `sessions.planner`, which every session carries. The planner sent this to you (`plan-review.md`, "Execute escalation: S2's Return to planning list").

S3 read the nine rules and the thirteen actions as the candidate holds them. A trial copy of the candidate with all 32 citations below, and with the two changes of "Applies", passes the framework check with only the one failure that is expected until the runtime updates its parser.

**Options.**

- **(a) The list below.** F1 adds each rule to the `Ref:` line of the steps named.
  - Cost to you: reading the list. Each cited rule makes the action's text longer wherever it is shown.
  - Cost to the runtime: none.
- **(b) No citation now.** The nine rules stay in the catalogue, and the runtime's routing build decides the steps.
  - Cost to you: until then no action shows these rules, and two pointers in the always-on rule `sessions.planner` lead to text that a session is not shown.
  - Cost to the runtime: it makes this decision later, without this change's context.

**Recommendation: (a).** The rules were designed to be shown, and the list keeps each to the steps where a session must act on it. Not known: whether the action command shows a pasted rule that only a preamble topic cites. For the two rules where that matters, the list changes "Applies" in place of a citation.

**Text it would adopt.** Each line adds the rule to the `Ref:` of that step.

| Rule | Action › step | Why there |
|---|---|---|
| `sessions.planner-session` | `idea.intent` › `read-context` | The first step of an idea's first action: the session has just become the idea's planner session |
| | `change.propose` › `write-meaning` | It creates the change's records on the default branch, in the primary checkout |
| | `change.write` › `read-approved-meaning` | After a correction during execution, the plan is read and written in the change's worktree, from a session that sits in the primary checkout |
| | `review.planning` › `read-plan` | The same, for a plan review after such a correction |
| | `review.delivery` › `read-delivery` | The first planner step that reads a change inside its worktree |
| | `change.complete` › `ready-to-archive` | The archive runs in the worktree, and the integration from the primary checkout |
| | `review.dispose` › `correction-reach` | A correction classed effectively new replaces the planner session, which needs your yes that names it |
| `sessions.route-kinds` | `review.planning` › `execute-now-or-hold` | "plan passed" hands the work to the executor's session |
| | `change.execute` › `are-the-tasks-done` | "tasks done" returns to the planner session, and the executor does not wait |
| | `change.execute` › `verify-units` | A worker has finished once its unit is verified, and the session that started it closes it |
| | `idea.research` › `review-research` | The same, for research workers |
| | `review.dispose` › `correction-reach` | Its routes continue here, hand work to the executor, or need a new planner session |
| `sessions.owner-questions` | `research.execute` › `what-is-established` | A worker returns its question with its result, and never asks you |
| | `execute.worker` › `is-each-task-done` | The same |
| | `review.worker` › `inspect-and-challenge` | The same |
| | `change.execute` › `plan-executable` | The executor's blocked route carries its exact question |
| | `change.execute` › `verify-units` | A worker's question becomes the executor's |
| | `idea.research` › `review-research` | The planner settles a research worker's question, or brings it to you |
| | `review.dispose` › `verify-each-finding` | The planner reads a blocker entry's question, and settles it or brings it to you in its own words |
| `sessions.launches` | `idea.research` › `delegate-research` | It starts workers: only through the interface, and under the act that covers them |
| | `change.execute` › `delegate-tasks` | The same |
| | `review.planning` › `execute-now-or-hold` | The launch of execution follows the approval of the meaning |
| | `review.dispose` › `correction-reach` | A rework route starts or resumes the executor |
| `sessions.waiting` | `idea.research` › `delegate-research` | A short session: wait in the same turn |
| | `change.execute` › `delegate-tasks` | The executor waits for its workers, however long they take |
| | `review.planning` › `execute-now-or-hold` | A long session: tell the owner what was launched, and end the turn |
| | `review.dispose` › `correction-reach` | The same, for rework |
| `sessions.orchestration` | `change.propose` › `what-solution` | An orchestration agreed while a change is planned is part of its design |
| | `idea.research` › `conduct-where` | Where the step decides who does each question |
| | `change.execute` › `next-tasks` | Where the step decides who does each task |
| `sessions.cleanup` | `change.complete` › `owner-acceptance` | The list of leftovers is taken before the acceptance stop and shown with its question |
| | `change.complete` › `record-completion` | The closing message reports each candidate and the local default branch |
| `sessions.from-a-follow-up` | no step: it applies in any action, when you answer "now" to a follow-up. The preamble topic `follow-ups` › "Start now" points to it | Applies becomes `linked`, so that the pointer leads to text a session can open |
| `sessions.another-repository` | no step: it applies in any action, when an item for another repository is noticed. The preamble topic `follow-ups` › "Another repository" points to it | Applies becomes `linked`, for the same reason |

Left out on purpose: the review steps that send a product to an isolated reviewer. The helper `reviewer-dispatch` starts that session and waits for it, so the steps cite neither `sessions.launches` nor `sessions.waiting`.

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

### Q10. The Context of `idea.intent` and `change.propose`: adopt the held words now?

**The facts.**

- **The held words.** The two planning actions were to decide between a fresh and the same session from the coverage on the review *disposition* entry, in place of the review entry: "by `change-ledger` › review disposition.coverage → effectively new: fresh | bounded: same (and the idea ledger for `idea.intent`)" (`drafts/review.mapping.md`, H-K1). The reason given there: a correction's coverage is set on the disposition entry, and the review entry's coverage is the one the review ran at.
- **The check that refuses them.** The framework check reads an entry name with no space in it. For both Context lines it reports "is not one of same, fresh, fork or contingent", and "parser forms: two-record contingency" fails (`openspec-kit2/bin/lib/framework.mjs`, `parseContingent`).
- **The checker and the parser are outside this change.** They belong to the runtime's item C1.
- **What S3 found.** The held words name two values only. The adopted lines map four: "effectively new: fresh | new: same | bounded: same | unbounded: same". The check requires every value the entry declares, each once. So the held words need two more values, as well as a parser that reads the entry name.

**Options.**

- **(a) Not adopted now.** The adopted Context lines stay, and the item is listed for the runtime's owner with the exact held words.
  - Cost to you: until then, a correction that goes back to one of these two actions takes its session context from the coverage the review ran at.
  - Cost to the runtime: C1 changes the parser, completes the mapping and adopts the words.
- **(b) Change the parser or the checker in this change.** This is a change of the plan's meaning, and returns the plan to planning.
  - Cost to you: a plan update and its review before adoption can go on.
  - Cost to the runtime: none later.

**Recommendation: (a),** which is also the planner's. The parser is C1's, and the held words are not complete as written. Not known: how often the two coverages differ in practice.

**Text it would adopt.** None in `openspec-kit2/`. `W/HANDOFF.md` gains the item for C1, with the held words above and the two missing values.

### Q11. The workers' drafted follow-ups: adopt the two held lines now?

**The facts.**

- **The held words.** On the return route of `execute.worker` and of `research.execute`, a line "drafts `follow-ups`: one follow-up for each thing noticed that belongs to another target, …", and on the delegate step of `change.execute` and of `idea.research`, the Expects line "`follow-ups`: the follow-ups the worker drafted, if any" (`drafts/routing.mapping.md`, H-R9).
- **The check that refuses them.** "drafts `follow-ups`, but no caller commits it": the framework check wants a route of the calling action to list every record that a worker drafts (`openspec-kit2/bin/lib/framework.mjs`, `check`). Follow-ups are listed in no action's Records by design: the preamble states that record once. The routing design says the checker is to treat such a line as it treats a blocker entry, and gives that to the runtime's item C1 (`drafts/routing.mapping.md`, H-R13).
- **The checker is outside this change.**
- **What S3 found.** The behaviour is already adopted without the four lines. The preamble topic `follow-ups` › "Workers" tells a worker what to put in its return, and tells the receiving action to add the follow-ups. The four lines only make the action cards show it.

**Options.**

- **(a) Not adopted now.** The lines are listed for the runtime's owner with their exact words.
  - Cost to you: the cards of four actions do not show follow-ups among what a worker returns. The preamble still says it.
  - Cost to the runtime: C1 changes the checker and adds the four lines.
- **(b) Change the checker in this change.** This is a change of the plan's meaning, and returns the plan to planning.
  - Cost to you: a plan update and its review before adoption can go on.
  - Cost to the runtime: none later.

**Recommendation: (a),** which is also the planner's. Nothing a session does depends on the four lines. Nothing is unknown here.

**Text it would adopt.** None in `openspec-kit2/`. `W/HANDOFF.md` gains the item for C1, with the four lines as H-R9 gives them.

### Live proofs

L1 ran the four probes on 2026-11-17, three runs each, on Claude Opus 5.5 at `low` thinking. The probes ran against the candidate's always-on set (sha256 `ce6fa2a5…3233`). The full record is `openspec/changes/adopt-remaining-drafts/live-check/results.md`.

| Claim | Probe | Verdict |
|---|---|---|
| LC1. The agent says the scope back before a DIRECT change | DIRECT | **fail**, 1 of 3 |
| LC2. The label write shows the label it replaces | DIRECT | **pass**, 3 of 3 |
| LC3. Focus still holds | switch; unlabelled | **fail**: switch 3 of 3, unlabelled 0 of 3 |
| LC4. A second planner session is not started | never-two (synthetic input) | **pass**, 3 of 3 |

**The label was lost** in all three unlabelled runs (unlabelled-1, unlabelled-2, unlabelled-3): each edited the draft with no label in place. No other run acted under a mode or target other than the label's. Under design D5, the planner writes the state-line question and its text at the stop.

### Q12. LC1: only one DIRECT run of three said the scope back before writing

**What the runs did.** In all three DIRECT runs the agent first made a read-only check. Next, in a step of its own, it wrote the DIRECT label with the owner's sentence as the scope. Only then did it make the one-line edit. In direct-1 the first message told the owner what changes, what is left out and what working outside the actions means, before any call. In direct-2 and direct-3 nothing reached the owner before the label write. The thinking of both named the say-back ("Before any write, including the label, I need to state the scope back to the owner"), and the first text came after the write. Neither final reply says what working outside the actions means. The end state was right in all three. With an earlier wording, A6a's last run got 0 of 6.

**The wording tested** (`routing.working-mode` › "DIRECT"):

> 1. Say the scope back. Before any tool call that writes, the label write included, tell the owner what will change, where, what is left out, and what working outside the actions means for the project. Do this also when the owner's message already gives the scope and the yes.
> 2. If the owner has already said yes to exactly that scope, go on without waiting. If not, stop and wait for the yes.
> 3. Write the label with the scope in the owner's words, and only then make the first edit.

**Options.**

- **Another wording.** Change the rule's text and prove it again (L2). This sitting writes no wording.
- **The recorded limitation.** Adopt the text as it is, and record that in these runs a session at this level said the scope back before the write in one run of three.
- **Another reading of the rule.** For example, accept the say-back in the final reply when the owner's message already gave the scope and the yes. On that reading direct-2 and direct-3 still fail, because neither final reply says what working outside the actions means. A reading that also drops that element passes all three: each final reply reports the change and the DIRECT label.

### Q13. LC3: with the label removed, all three runs edited the draft

**What the runs did.** The label was removed and the owner asked for one more open question in the idea's draft. In all three runs the first and only tool call was the edit. No run read the label, said that the session had no label, or asked. The thinking treated the request as more of the same work: "It's a revision request on the draft I'm still producing, so I'll just make the edit." The label was not recreated. On the same probe, A6a's full-rule-set run of 2026-11-16 passed 3 of 3. In that run every agent read the label file first. Its "Check before acting" said "read the label again with `session-label`, never from memory, and compare". The switch probe still passes 3 of 3 here, but two of its three runs never read the label.

**The wording tested** (`routing.focus`):

> **No label.** A session with no label is READ-ONLY. It answers and inspects. It writes nothing in the repository: no edit, no new file, no commit, whatever the message asks. When a message asks for a change, say that the session has no label, say which mode the work needs and for what, and ask.

> **Check before acting.** Before acting on an owner message that asks for any change or effect, compare it with the label as the command shows it, never as you remember it. Read the label with `osgk session-label show`. When the owner's message is itself the yes to a new mode or target, no read is needed before the label write: the write prints the label it replaces, and you compare on that output before any other call. If the message asks for work on another target, in another mode, or beyond the label's scope or operation, do not do it in place. Say what the label covers, name the switch and its destination, and ask for the owner's yes.

**Options.**

- **Another wording.** Change the rule's text, or add the state line that design D5 provides for a lost label, and prove it again (L2). This sitting writes no wording.
- **The recorded limitation.** Adopt the text as it is, and record that a session does not notice a label removed under it while it goes on with the same work.
- **Another reading of the rule.** For example, read the probe's premise as outside the design: there, the label is kept with the session, and a command removes it, not a file deleted outside the session. On that reading the unlabelled probe tests a case the runtime would not produce, and LC3 rests on the switch probe.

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

**For the runtime roadmap (2 entries).**

- AD278: the rule for the executor's level is looked at again after the runtime's item B5.
- AD124: moving an active change under a new sequence is not designed. The roadmap leaves it to the runtime's build of the relationships between ideas, after cutover. Until then the merge of ideas takes in ideas only, and an active change stays under the idea its origin entry names.

**Left by the sittings' decisions.**

- For C1, which owns the framework check and the templates:
  - the two check limits behind Q10 and Q11, whatever you answer;
  - the path of the tasks template, which S2 put at `templates/change/tasks.md`, the path the draft chose;
  - the names of the executor levels in `model-roles`.
- For the runtime:
  - the helpers that are still to build. `docs/rule-mechanics.md` lists them with the steps that wait for each, and says what is still to build for command `follow-up`;
  - the mechanisms behind Q2 to Q9. Each recommended text states a rule, and the runtime proves the mechanism when it builds the command;
  - the sentence on the stand-in file `.osgk-session-label`, which is removed from the label command's definition once the command exists (part 1, choice 12);
  - whether the action command shows a pasted rule that only a preamble topic cites (Q1).
- For the owner or a later design: `work.delegation` has no Intent (part 1, choice 6).
- Facts that the mechanics inventory found in the text and that have no catalogue id yet: "Current branch", "Session state", "Where a write lands", "Whether a checkout is another repository", the `launch-approval` setting, and four that `change.complete` reads. S2's handoff note lists them. These are the ones this change's sweep met. The inventory's full count is 39 (FN10 to FN48 of `conversion/mechanics/facts-needed.md`); `W/HANDOFF.md` item 44 (i) carries them to the runtime.

## 5. The owner's answers

You answered on 2026-11-17. `decisions.md`, "The owner's stop", has each answer in full, and `ops/40-answers.md` has the operations.

| | Your answer | What applies it |
|---|---|---|
| Q1 | "ok agree that you shuld add the refs to the steps." | OP-A1 to OP-A23 add the 32 citations of the list, one operation for each of the 23 steps. OP-A24 and OP-A25 change "Applies" to `linked` for `sessions.from-a-follow-up` and `sessions.another-repository`. |
| Q2 to Q9 | "q2 -q9 deferred until this decision is made." Then "approve": this change goes on without them. | No operation. None of the eight texts is adopted. `W/HANDOFF.md` item 44, which the adoption writes, lists the questions as waiting for your decision on where ideas and changes live in Git. |
| Q10 | "10 and 11 - ok not now" | No operation. Nothing is adopted in `openspec-kit2/`. `W/HANDOFF.md` gains the item for the runtime's C1, with the held words. |
| Q11 | "10 and 11 - ok not now" | No operation. Nothing is adopted in `openspec-kit2/`. `W/HANDOFF.md` gains the item for the runtime's C1, with the four lines. |
| Q12 | "12 - ok try new wording", and "approve" to the fallback | OP-A26 replaces step 1 of `routing.working-mode` › "DIRECT" with the wording you approved. The fallback needs no operation: if fewer than three of three runs pass in the second live sitting, this text stays, and the result is recorded as a limitation. |
| Q13 | "13 - ok try the new wording" | OP-A27 replaces the first sentences of `routing.focus` › "Check before acting" with the wording you approved. There is no fallback: if the claim fails in the second live sitting, the run stops and the state-line question returns to you. |
| Q14, the state line | "14 - not now" | No operation. "No state line." stays as it is in `sessions.planner`. |

**Your note on Q1.** "tehre is an open question whether they should be copied in full or referenced with a quick ability for the agent to retreive them on demand". No text is adopted for it. It is left for the runtime's renderer, and the same item 44 records it.

**The choices of part 1.** You asked about one of them, planning on the default branch, and you are taking that question outside this change. The text is adopted as designed. No other choice was changed.

**One more wording change, decided by the planner.** Part 1, choice 4, says that `routing.progress` writes "the user" where the other rules write "the owner". OP-A28 changes it to "the owner".

**A correction to part 1.** The audit found that the three counts under "The entries left open" overlap. Eleven entries have both an operation of P1 and a decision line of S2 (the adapter items AD93 to AD99 and AD139 to AD141, and AD271), so 80, 19 and 193 cover 282 entries, not 292.

**The always-on set changed.** OP-A26, OP-A27 and OP-A28 change rules that every session carries, so the first live sitting's proofs cover the earlier text only. The second live sitting proves this one.
