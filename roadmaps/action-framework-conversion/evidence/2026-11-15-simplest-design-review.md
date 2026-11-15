# Simplest-design review for routing, capture and execution (2026-11-15)

This is the advice behind the owner's 2026-11-15 decisions recorded in the
[roadmap](../roadmap.md#source-direction). The owner asked which item to work
on next, how kit updates reach the conversion, and for the simplest design for
capturing ideas and evidence during work, relating ideas and roadmaps, working
through one session, staying focused without the per-message hook, and
delegating execution. The planner delegated the questions to a fresh,
read-only Claude Fable 5.2 session at medium thinking (owner: "now I'd like to
delegate this to Fable 5.2 Medium"). The report below is copied unedited
except that the host-local session reference at its end is removed.

The planner checked its main claims against the files before presenting it:
the 2026-10-28 scope-check direction, the superseded planning lead, the
execute draft's Context and Profile, owner answer Q7, and the absence of any
blocking tool handler in the Pi extension. The owner then approved every
recommendation in its section 4, together with three additions: the agent
raises follow-ups itself and asks "later or now?"; work outside GOVERNED
records items through `idea.intent` or at the end of the session; and porting
to Claude Code should be easy, without being required now.

Advice is evidence, not authority. The owner's decisions are recorded in the
roadmap.

---


Advisor report for the planner of roadmap `action-framework-conversion`
(work id `afc-simplest-design`). Read-only review at `main@86ac66b7`,
2026-11-15. Nothing in the repository was changed. Short path names:

- `framework.md` = `openspec-kit2/framework.md`
- `conv/roadmap.md` = `roadmaps/action-framework-conversion/roadmap.md`
- `ws/` = `roadmaps/action-framework-conversion/workspace/`
- `harness.md` = `.openspec-kit/standards/harness-workspaces.md`

## 1. Summary

Add almost nothing. The framework already has the pieces: ledgers that hold
lines until an action takes them, a planner session per target, workers that
return to their caller, and route commands that make the only governed
commits. The simplest design uses them as follows. (1) Anything noticed
during work that belongs elsewhere is written as one **follow-up line** in the
current target's ledger, with no approval and no switch of target. (2) At the
end of a change, `change.complete` lists the open follow-ups with a
recommended destination each; the owner's reply starts ordinary actions.
(3) Related ideas are handled by one small planner action that reads
summaries, proposes a list of operations built from three writes (add to,
remove from, close), gets one approval, and hands each line to the affected
idea's own action. No planning lead, no index, no notes tool. (4) The owner
talks to the target's one planner session. Every other session returns to its
caller, and a question is a blocked return, never a live exchange.
(5) Governance focus comes from static rules, one session label written by a
command, admission when each action starts, and the route command at commit.
No per-message injection and no tool guard. (6) Execution is one fresh
session that does the work itself and hands down only the task groups the plan
marks: two layers by default, three only when the plan says so. (7) Kit drift
is handled inside each remaining item for the sources that item reads; no
separate checkpoint item. (8) A6 is restated around the owner's four scenarios
and split in two.

## 2. The questions

### Q1. Capturing ideas and evidence during work

**Recommendation.** Do not run any other action mid-work. Add one preamble
topic, "follow-ups", that holds for every action, like `open-items`
(`framework.md:137`):

- Any action may add a follow-up line to the ledger of the target it is
  working on (`idea-ledger` or `change-ledger`). A line says what was
  noticed, where the evidence is (commit, file, entry or session), and the
  suggested destination: a new idea, a named existing idea, or a named
  roadmap (an idea with a sequence).
- A worker has no records, so it puts follow-ups in its return. The session
  that receives the return writes them down.
- A follow-up needs no approval. It is evidence and a pointer, not meaning.
  The precedent is `idea.intent` step 7: "Evidence is not meaning: it needs
  no approval" (`framework.md:195`).
- The line is committed by the current action's ordinary route. Recording a
  follow-up is therefore part of a governed action, never a governed action
  of its own, and it changes no other target.
- The work then continues. Nothing is flushed until a natural stop (Q3) or
  the owner asks.

Where each kind of item ends up, once taken:

| Item | First recorded | Final home | Written by |
|---|---|---|---|
| Evidence or insight for the current target | Current evidence, report or review entry | Same | Current action (already covered) |
| What was learned changes this change's sequence | Review line with sequence impact (`framework.md:1290`) | The sequence entry | `review.dispose` → `idea.propose-sequence` (already covered) |
| Evidence for another existing idea or roadmap | Follow-up line | A supplied report entry in that idea's research artifact | `idea.intent` on that idea, step 7 |
| Change needed in another idea's objective or sequence | Follow-up line | That idea's intent or sequence | That idea's own action, with its own approval |
| A new idea | Follow-up line | A new idea's approved intent | `idea.intent` |

**The planner's view, tested.**

- *"No new `idea.capture` action."* Agreed.
- *(a) `idea.intent` has no "record and stop" route.* Correct, and it
  matters. The Purpose says the action "leaves it approved and recorded"
  (`framework.md:161`) and step 2 covers "an idea the owner leaves at its
  intent for now" (`framework.md:172`), but the only committing route is
  **pursue now → idea.research** (`framework.md:206`). The Notes rely on the
  owner simply not continuing (`framework.md:219`). Add the option
  "approve and leave for now" at `approve-and-pursue-now`, deciding a route of
  Kind `end` that commits the same records.
- *(b) Capture needs A6's session fork.* Not for capture. The follow-up line
  is written in the current action, so the target never switches. A second
  session is needed only when the owner wants to develop the new idea now, in
  parallel. A fresh planner session started from the follow-up line does
  that (Q4, Q8).

**Why simplest.** One sentence of rule and one line format. It uses what the
agent does well: keep a list and work through it. The list is in git, so every
session on the target sees it and a lost session loses nothing.

**Rejected alternative.** A list the lead keeps only in its own session.
Rejected because executors and workers are other sessions, and a session can
be lost (the owner's rule H-R4 exists for that reason,
`ws/conversion/execute/for-owner.md:156`). Also rejected: running
`idea.intent` mid-work. It needs an objective conversation and an approval,
which is the derailment the owner wants to avoid.

**Owner decisions.**

- Relies on: principle 6, "Nothing gets lost" (`openspec-kit2/docs/principles.md:32`);
  2026-10-27, "the lines wait in the ledger" (`ws/STATUS.md:1373`); records
  never move and everything is in git (`infrastructure-requirements.md:133`).
- Amends in form: 2026-10-27, "no parked state, no resumption … The park
  routes … go" (`ws/STATUS.md:1174`–`1183`). The new end route writes no
  state, no parked disposition and no resume entry, so the substance of that
  decision stands. But it is a route that stops after the intent, and the
  owner should confirm it.
- Adds one entry kind to each ledger. The 2026-10-27 caution was against a
  second vocabulary for corrections (`ws/STATUS.md:1187`). A follow-up is not
  a correction of this target, so it does not collide, but it is a new kind.

**What it drops.** Capture as a workflow of its own. Today's Improvement
Capture investigates, reviews and approves before it writes
(`.agents/skills/osgk-improvement-capture/SKILL.md:16`–`21`). Under this
design that work happens later, in `idea.intent`, only for follow-ups the
owner takes up.

**Risks.** Follow-ups pile up unread. Q3 limits this by making the end of a
change dispose of every line. A follow-up line may carry sensitive detail;
`records.privacy` already covers every ledger entry (`framework.md:1239`).

**Text implied.**

- `framework.md` preamble: new topic `follow-ups`, as above.
- `idea-ledger` and `change-ledger` Information items: entry `follow-up`
  (properties: `destination`, `evidence`; resolution set later: taken, with
  the target; dropped, with the owner's words).
- `idea.intent` › `approve-and-pursue-now`: Options become "approve and
  pursue now / approve and leave for now / revise / route elsewhere"; new
  route **left for now** → end, Kind `end`, decided by "approve and leave for
  now" and `write-intent`.
- `execute.worker` and `research.execute` return Information: "and any
  follow-ups noticed".

### Q2. Interconnections between ideas and roadmaps

**Recommendation.** One small planner action, entered from the routing layer
(the "route elsewhere" escape of `idea.intent`, `framework.md:211`, and an
owner request such as "merge these two"). It has four steps and stores no
relationship state:

1. **Read.** Every idea's summary (`idea.summary`) and each sequence's item
   status (`sequence-status`). Open in full only the ideas that look related.
   Classify each as overlapping, related but separate, or unrelated, by
   judgment (`planning.unique-meaning`, `framework.md:1199`).
2. **Recommend a list of operations.** Each line names one idea and one of
   three writes:
   - **add to**: the idea gains stated content (objective parts, a sequence
     item, a supplied report);
   - **remove from**: the idea loses stated content;
   - **close**: the idea gets a disposition (absorbed, withdrawn or
     superseded) that names where its content went.
   The six operations in A6 (`conv/roadmap.md:403`–`409`) are combinations of
   these. Redirect and merge are "add to B, close A". Split is "new idea, add
   to it, remove from A". Reducing overlap is "remove from A" or "add to B".
   Folding into a sequence is "add an item to B's sequence, close A".
   Coordinated action is a longer list.
3. **One approval.** The list shows, for every idea whose objective or
   sequence changes shape, the resulting entry as it would be written. The
   owner approves the list once.
4. **Hand out.** Record the approved list in the ledger of the idea the
   action started from. Each line is addressed to the affected idea's own
   action (`idea.intent`, `idea.propose-sequence`) and arrives there as an
   open item (`framework.md:137`). That action runs whole, applies its line
   and commits. Its approval stop is not asked again when the entry matches
   what the list showed; the record-header rule already allows this
   (`framework.md:65`, "an earlier owner message is reused as the approval
   only when it covers the exact explanation and sequence"). A different
   shape needs a new approval.

**Content-trace rule, made checkable.** Before a **close** line is carried
out, a review step fills one table: every part of the source idea, taken from
the idea template's own headings (outcome, boundaries, each done item, each
measure, each open question, each research report, each sequence item),
against where it now lives or "dropped, owner approved". An empty cell leaves
the idea open. This keeps A6's rule (`conv/roadmap.md:414`–`417`) and gives
"every piece of content" a finite list.

**Is the planning lead needed?** No. It is a role any planner session takes
when it runs this action. The owner already decided this:
`roadmap-as-idea.md` says "There is no planning lead or orchestrator"
(`openspec-kit2/docs/roadmap-as-idea.md:12`–`15`) and lists the role and its
notes as removed (`:123`–`126`). `planning-lead.md` itself is marked
superseded (`ws/docs/planning-lead.md:3`). A6's input line "`docs/planning-lead.md`,
extended rather than replaced" (`conv/roadmap.md:441`) contradicts both and
should be corrected (section 3, item 1).

**Why simplest.** No new store, index, role or notes tool. Relationships are
read from summaries each time. Every write to an idea still goes through that
idea's own action, which the design already requires
(`roadmap-as-idea.md:81`–`83`; `framework.md:865`).

**Rejected alternative.** No new action: approve the list at the existing
stops in `idea.intent` and `change.propose`. Rejected because those actions
target one idea and are already dense, and an owner request that starts from
no idea ("merge A and B") has nowhere to enter.

**Owner decisions.** Relies on 2026-10-22 (roadmap as one idea; absorb,
supersede and split "pencilled in", `roadmap-as-idea.md:129`–`144`);
2026-11-02 A3 answer 4 (overlap dispositions; mechanics are A6's,
`ws/STATUS.md:1574`–`1583`); A6's "the owner approves the list once"
(`conv/roadmap.md:410`–`413`). Reverses none. It changes A6's "one commit per
step" only in who makes it: the affected idea's own route.

**Risks.** A long list drifts while it is carried out. Mitigation: each
receiving action re-reads the records and shows a difference as a new
approval. The one approval is large when many ideas change shape; the agent
should then propose a shorter list.

**Text implied.** A6: "One planner action recommends a list of add, remove
and close operations; the owner approves it once; each line is carried out by
the affected idea's own action as an open item. No planning lead, no stored
relationships." Replace `conv/roadmap.md:441` with
"`openspec-kit2/docs/roadmap-as-idea.md` §6 and §8; `planning-lead.md` for
its reasoning only".

### Q3. End-of-work next steps

**Recommendation.** One addition to `change.complete`, no new stop:

- `record-completion` also records every open follow-up line of the change,
  each with a recommended destination and the action that would take it. The
  delivery review's recorded sequence impact is one of them
  (`ws/drafts/complete.md:34`).
- After the **archived** route, the session's closing message lists them as
  "Next steps", numbered, with one recommendation each: take now, record as
  an idea left at its intent, add as evidence to idea X, or drop.
- The owner's reply is an ordinary owner message. `routing.owner-messages`
  classifies it as a new request (`framework.md:925`), and each item the
  owner takes enters its ordinary action, in the same session, one after the
  other. The agent keeps the list as its task list.

**Why simplest.** It is what the agent does today, with one record added so
the list survives the session. Each item's real approval stays in the action
that takes it, so no approval is given in bulk for things not yet developed.

**Rejected alternative.** Put the follow-ups into the acceptance stop.
Rejected: acceptance is one weighty decision (`ws/drafts/complete.md:24`–`41`),
and the follow-ups are about other targets. A second stop inside
`change.complete` after the archive is not possible either, because the route
is Kind `end`.

**Owner decisions.** Relies on "one stop after independent review"
(`framework.md:636`). It partly restores what A1c dropped: the kit continues
material roadmap consequences into Roadmap Develop in the same session
(`.agents/skills/osgk-change-complete/SKILL.md:373`–`392`), and the complete
conversion superseded that (`ws/conversion/complete/for-owner.md:22`). The
restored part is only the offer; status stays derived and nothing is written
to the sequence at completion.

**What it drops.** A guarantee that every follow-up is taken. An item the
owner leaves stays in the archived completion entry.

**Risk.** Items left in an archived ledger are easy to forget. The default
recommendation for anything not taken now should therefore be "record as an
idea left at its intent", which puts it on the `ideas` branch where summaries
are read.

**Text implied.** `change.complete` › `record-completion`: "The entry lists
each open follow-up with its recommended destination." Purpose: add "and
offer the follow-ups as next steps". The same closing list applies when the
owner ends work on an idea without a change.

### Q4. One owner-facing session

**Recommendation.** The owner-facing session is the target's planner session.
State three rules and reuse today's helper.

1. **One planner session per target.** Every action with Profile `planner`
   and Context `same` runs in it, whichever session took the route. This is
   what the design already says in prose (`infrastructure-requirements.md:262`–`266`).
   The schema's `same` means "the invoking session continues"
   (`openspec-kit2/schema/action-schema.md:322`), which breaks once
   `change.execute` runs fresh (section 3, item 2). Reword `same` as "the
   session of this action's profile for this target".
2. **Every route says one of three things:** continues here; starts a fresh
   session, which returns to its caller; or returns to the target's planner
   session.
3. **Only the planner session asks the owner.** A worker or executor that
   needs an answer returns blocked, with the exact question as "what is
   needed". It does not wait. The question reaches the owner at a planner
   stop, quoted exactly and naming the session that asked. The owner's answer
   is recorded in their words (the entry header's `authority`,
   `framework.md:64`) and reaches the next worker as an open item pasted by
   the command, not retold by the planner (`framework.md:146`, "pasted with
   the action … nothing is taken from the conversation or briefed again").
   Word for word in both directions comes from the records.

| Route | Context | Returns to |
|---|---|---|
| Planning actions, `change.write`, gate reviews, `review.dispose`, `change.complete` | same planner session | — (they are the owner-facing session) |
| `review.planning` → `change.execute` | fresh | the planner session, by "tasks done" or "blocked" |
| `change.execute` → `execute.worker`; `idea.research` → `research.execute`; gate review → `review.worker` | fresh | its caller |
| `change.execute` "tasks done" → `review.delivery`; "blocked" → `review.dispose` | the planner session | — |
| A correction classed effectively new, owner approved | fresh planner, which becomes the planner session; the older one closes | — |

**What today's helper already gives** (`harness.md:600`–`664`): a planner
label per change and an executor label; the executor's review entries sent
once to the labelled planner, with a fresh planner as the reported fallback;
older planners and executors closed; work identities with
`mark-planner --work-id` and `return --work-id` for anything that is not a
change; `start --work` for a side session. This report travels by that route.

**What is missing, and small:**

- A label for an idea's planner. The work-identity label fits: use the idea's
  slug.
- The rule that a blocked return carries the question verbatim, and that the
  stop quotes it.
- Nothing else. There is no send from planner to a waiting worker, and none
  is needed, because a worker never waits.

**Why simplest.** No inbox, no two-way messaging, no session graph. The owner
can still watch any session in Paseo.

**Rejected alternative.** Deliver the owner's reply live to the session that
asked. This is the "No relay agent" line in the infrastructure requirements
(`infrastructure-requirements.md:521`–`528`). Rejected for now: it needs the
inbox, which the roadmap already places after cutover (`conv/roadmap.md:97`).

**Owner decisions.** Relies on "One thread per piece of work … Subordinate
sessions … report to the lead, never to the owner directly"
(`infrastructure-requirements.md:512`–`517`, proposed) and on workers never
talking to the owner (`framework.md:255`, `:297`; `ws/drafts/execute.md:82`). It sets aside, until after
cutover, 2026-10-18 "the owner answers escalations in a meta/control
interface, not in OSGK sessions" (`ws/STATUS.md:569`–`570`) and the proposed
"No relay agent" line. The owner's 2026-11-15 words supersede both for now;
the planner should record that.

**Risks.** A blocked worker loses its context, and the next worker re-reads.
The planner session is long-lived and will compact; the records, not the
conversation, must carry every decision, which the context rules already
require (`framework.md:41`–`50`).

**Text implied.** Schema §6a: the rewording of `same`. `session-launch`
(`framework.md:2675`): add "a route whose target runs in the target's planner
session sends the packet to that session, or starts a fresh planner when none
is found". `blocked-route`: "an owner question in a blocker is quoted exactly
at the stop that asks it, with the session it came from".

### Q5. Staying focused without the injection hook

**What today's hook protects.** Two things only. It puts the Governance rules
and the recorded state in front of the model on each owner message. And it
makes `osgk` commands refuse when the session, worktree, history or source
differs from the recorded one (`.openspec-kit/pi/package/extensions/index.ts:45`–`69`,
`:265`–`300`). It blocks no write, edit or commit: the file contains no
blocking handler. The owner already retired the second part for v2
(2026-10-28, `conv/roadmap.md:41`–`43`).

**Recommendation.** The planner's sketch, minus the tool guard:

1. **Rules static.** The managed `AGENTS.md` block is already in the system
   prompt. `routing.owner-messages` is four lines (`framework.md:925`–`933`).
2. **One session label.** A custom session entry written by one `osgk`
   command: mode, and then target and action (GOVERNED), the approved scope
   (DIRECT) or the named operation (OPERATE). It is a label, not authority
   (`conv/roadmap.md:420`–`421`). A session with no label is READ-ONLY.
3. **Admission when each action starts.** The action command checks the
   records and approvals, writes the label, and prints the card with the
   always-on rules. This is where the rules come back into view, at every
   action boundary, with no hook.
4. **The commit is the gate.** In v2 only a route's command commits governed
   work (`infrastructure-requirements.md:205`–`207`). It commits the action's
   declared records and writes, and reports anything else in the worktree as
   a finding. A commit on a change branch without route trailers is reported
   by the next action's `git.changes` reading.
5. **Mode switches by the owner's yes**, recorded by rerunning the label
   command.

**Is the guard needed?** No. Drop it. It cannot see Bash, so it protects only
against the edits least likely to be the problem. It would refuse legitimate
writes outside the repository, such as this report. It works only in Pi,
while the kit also supports other harnesses. And it adds a protection today's
kit does not have, so leaving it out loses nothing against the baseline.
Uncommitted stray edits are cheap to undo; the commit is the boundary that
matters. Where a session must not write at all, as with the isolated
reviewer, restrict its tools at launch, as the `reviewer` profile already
does (`framework.md:2765`).

**Does this protect as well as today where it matters?**

- *Authority.* Better placed: ledgers and admission, not a session binding.
- *Stray mutation.* Equal: neither design blocks it; v2's route commits catch
  it at the commit.
- *Noticing a target or mode switch mid-conversation.* Weaker. This is the
  one real loss. Today the rules are re-shown on each owner message; here
  they are re-shown at each action start and otherwise sit in the system
  prompt.

**How the four modes fit.**

- **READ-ONLY** is the default for an unlabelled session. No command needed.
- **GOVERNED**: the label is written by the action command at admission.
- **DIRECT**: the label command records the owner's approved scope in their
  words. The agent commits on the default branch. No route command is
  involved, so the protection is the static rule and the owner's approval, as
  today.
- **OPERATE**: the label names the operation; the operation's own command
  carries its checks.

**Rejected alternative.** A one-line static reminder added to each owner
message from the label (for example "GOVERNED · change X · change.write; if
this message is a new request or switches target, route it first"), with no
verification, receipts or failure codes. It is the smallest hook that keeps
per-message focus. I reject it as the starting point because the owner asked
to leave injection behind, and because the hook-less path already exists:
`AGENTS.md:45`–`47` tells the agent to run `confirm-frame` once when no
instructions were supplied. This session ran that way: one command, then
work. Keep the one-liner as the named fallback if the proof below fails.

**Owner decisions.** Reverses part of 2026-10-28, "v2 keeps a per-message
scope check" (`conv/roadmap.md:41`–`43`), and A6's sixth part, "A Pi
extension hook classifies each owner message" (`conv/roadmap.md:432`–`438`).
The check stays as a rule the agent applies; the hook goes. Keeps "drops the
session-integrity binding" and "admission at each action's start gives the
protection the binding gave". Changes 2026-10-18 "working mode and governed
frame are session metadata" (`ws/STATUS.md:564`) only in that the entry is a
label.

**Risks.** Drift in long sessions and after compaction. A6's proof should
test exactly this: in a long session, an owner message that switches target
mid-action is routed, without any hook. If it fails, add the one-liner.

**Text implied.** A6 part 6 becomes: "**Focus without a hook.** Rules are
static. One session label. Admission at each action start. Route commands
make governed commits. No per-message injection and no tool guard. Proof: a
target switch late in a long session is caught." A1d's code inventory then
dispositions the binding's failure codes as retired with it (Q8).

### Q6. Execution layering

**Judgment.** Three contexts on every change is more than the goal needs.
The fresh orchestrator earns its place only when work is handed down or run
in parallel. For a change whose tasks all sit at one level it is a strong
session that reads the plan, starts one worker, and checks it, before the
delivery review checks again.

**Recommendation.** One execution session that does the work, and delegates
only what the plan marks.

- `change.execute` runs fresh (owner Q7 point 1 stands). It is the test that
  the plan can be executed from the repository alone
  (`openspec-kit2/docs/context-transitions.md` row 11).
- The plan names one executor level for the change, and marks only the task
  groups that differ: a lower level because the group is bounded and cheap,
  or a fresh worker at the same level because the group is large or
  independent (Q7 point 3 stands; Plan Review checks the marks; the execution
  approval covers them).
- **The execution session runs at the highest level the plan marks.** It does
  the tasks at its own level itself. It hands each lower group down to
  `execute.worker` at that group's level. Nothing is handed up. So every
  delegated unit is checked by an equal or stronger model, and each task runs
  on the lowest level the plan judged able to do it.
- Verification is unchanged: `verify-units` before the tick for every unit;
  for a delegated unit the session record and worktree are inspected first
  (H-R4); `review.delivery` is the independent review.
- Recovery is unchanged: H-R4 for any session that stops; whole-action
  re-entry verifies, does not redo; escalation moves up one rung, never down
  (Q7 points 3 and 4).

Result: planner → executor for an ordinary change (two contexts). Planner →
executor → workers only for marked groups (three).

**Rejected alternatives.**

- *Planner delegates groups directly to workers.* Fewest layers, and
  questions need no return. Rejected: the planner session is the owner's
  conversation and must last through review and completion; unit
  verification would fill it with diffs and test output, which is the reason
  `work.delegation` gives for delegating (`framework.md:1933`–`1940`). It
  also loses the fresh-executor test of the plan, and reverses Q7 point 1.
- *The drafted design as recorded in Q7* (always a strong orchestrator;
  workers do all the work; "in context" kept for tiny tasks,
  `ws/drafts/execute.mapping.md:158`–`160`). It works, and it gives a
  stronger check on every unit. Rejected as the default because it pays for a
  strong session and a second plan reading on every change, and the owner's
  goal is the lowest capable model with the fewest contexts.

**Owner decisions.** Keeps Q7 points 1, 3 and 4
(`ws/conversion/execute/for-owner.md:229`–`248`) and H-R4. Changes two
things, and the owner should confirm both:

- Q7 point 1's "One orchestrator context hands out the work" and the
  mapping's "its profile stays strong enough to verify the work": the
  executor is as strong as the plan's hardest task, not always strong, and it
  does work itself. Tasks done at the executor's own level are self-checked
  until the delivery review, as in today's kit.
- Q7 point 2, "One delegate step replaces `do-here` and `delegate-tasks`".
  Keep the drafted pair instead. When the executor does tasks itself, an act
  step is the honest type: a delegate step "hands a bounded task to another
  session" (`framework.md:117`). This also removes the need for the new
  schema rule and for the same change in `idea.research`. Point 2's aim,
  every unit checked the same way, is already met: `verify-units` is `Of:
  do-here, delegate-tasks` (`ws/drafts/execute.md:46`).

**What it drops.** An always-strong, work-free orchestrator, and the per-run
choice of context in `next-tasks`.

**Risks.**

- A long run in the executor's own context pushes its instructions back.
  Mitigations: the plan marks large groups fresh; the per-task start and
  completion lines stay; a new fresh executor resumes from ticks and
  evidence.
- A cheap executor self-checking cheap work. The delivery review catches it
  later than an orchestrator would. Runtime item B5 already tests whether a
  cheap executor can follow a plan (`roadmaps/action-framework/roadmap.md:361`–`378`).
  If B5 shows false "done" claims at the standard level, set the rule that
  the executor is never below "careful".

**Drafted text that changes** (`ws/drafts/execute.md`):

- `change.execute` Purpose (line 13): "Deliver the reviewed plan: carry out
  the tasks at this session's level, hand each task group the plan marks to
  execute.worker, and check each result against the plan and its evidence
  before ticking the task. …"
- Context (line 16): `fresh`. Profile (line 19): the plan's executor level,
  through `model-roles`, not `planner`.
- `next-tasks` (lines 31–35): no Options. "Take the next tasks in dependency
  order. Follow the plan's marks: a marked group goes to a worker at its
  level, several in parallel when independent; everything else is done here.
  Change a mark only to recover from a failure, never to a cheaper choice,
  and record why." Remove "prefer fresh, so worker output does not push the
  orchestrator's instructions back".
- `do-here` and `delegate-tasks` stay as drafted.
- `execute.worker`: unchanged.
- `ws/drafts/execute.mapping.md` Q7 (lines 156–162): point 1 and point 2
  reworded as above; the schema rule for C1 is dropped.
- `change.write` and the tasks template (H-T3): one executor level per
  change, with marks only on groups that differ.

### Q7. Kit drift

**Does the drift touch A6's baseline?** Yes, directly. Of the 24 files changed
since `64424a6f`, the largest are exactly A6's named inputs
(`conv/roadmap.md:444`–`445`): `session-handoff.mjs` (161 lines),
`lib/session-handoff/paseo.mjs` (309), `harness-workspaces.md` (202), the Pi
extension (34), the `governed-work` spec (375) and the `agent-action-runtime`
spec (112). They cover launch placement, launch friction, work return,
ask-on-escalation launches and the reminder limited to owner messages. A6
designed against `64424a6f` would describe a helper that no longer exists.

**Recommendation.** No A0b. Use the standing rule the roadmap already has:
"Each conversion item's Change Initiate diffs that ledger's sources from the
recorded commit to the item's base … and records the drift in the plan"
(`conv/roadmap.md:118`–`120`). Concretely:

- A6's first sitting diffs only the sources A6 reads (the frame ledger's
  launch, session and routing sources) from `64424a6f` to A6's base, adds the
  rows, and records them in the drift register. The frame ledger then carries
  its own base commit, as the review, execute and complete ledgers already do
  (`ws/STATUS.md:9`–`17`).
- The rest waits for A4b's sweep. From the last ledger base `d359e0e3` that
  is 5 files and 58 added lines today.

**Why this is cheaper and no less safe.** A0 came first because A2 and A4a
adopted drafts whose sources had moved (`conv/roadmap.md:217`–`220`). Nothing
is adopted between now and A6, so nothing needs a moved checkpoint before A6.
And if Q5 is accepted, many drifted statements (the reminder, the binding's
handling) are dispositioned in one stroke as "replaced by A6's design". A
separate A0b would map them row by row first and then supersede them.

**Rejected alternative.** The planner's A0b plus "each item moves the
checkpoint to its own base". The second half is the standing rule restated
and is fine. The first half is a full governed change for work A6 must
repeat at its own base anyway, because the kit keeps moving.

**Owner decisions.** Relies on 2026-11-02 (the standing drift rule and A0,
`conv/roadmap.md:52`–`56`). Reverses none.

**Risk.** A6's first sitting grows, and its drift coverage needs the same
independent sample audit A0 had. If A6 is split (Q8), the launch and session
drift lands mostly in A6b and the rule and extension drift in A6a.

**Text implied.** In A6: "Its first sitting applies the drift rule to the
sources it reads, from `64424a6f` to its base, with a sampled audit." In
A4b's boundary (`conv/roadmap.md:529`–`530`): "The final sweep covers every
ledger from its own recorded base."

### Q8. Roadmap shape

**Recommendation.** Yes to both: restate A6 around the owner's scenarios, and
split it. The roadmap already allows the split (`conv/roadmap.md:458`–`460`);
only the dividing line moves, because focus is now rules and admission, not a
hook.

**A6a. Routing, follow-ups, related ideas and focus** (rules and actions;
no session mechanics).

- Outcome: the `routing.*` rules final, with every held `routing-layer:`
  row given a destination; the follow-up topic and entry (Q1); the
  "left for now" route (Q1); the related-ideas action and the content-trace
  table (Q2); the next-steps closing of `change.complete` (Q3); focus without
  a hook, for all four modes (Q5).
- Real-use proofs:
  - *Capture during work.* In a replayed real change, an insight for another
    idea is written as a follow-up without leaving the action, and reaches
    that idea at completion.
  - *Related ideas.* On two real overlapping ideas, one approved list merges
    them, and the trace table accounts for every part of the closed idea.
  - *Focus.* Late in a long session, with no hook, an owner message that
    switches target is routed; a DIRECT request is confirmed and labelled; an
    unlabelled session writes nothing.

**A6b. The planner session, launches and fork** (session mechanics).

- Outcome: the three route statements and the reworded `same` (Q4); the
  blocked-return question rule; launches and returns through today's helper
  as the one interface; the session label and commit trailers; fork.
- Real-use proofs:
  - *One owner-facing session.* On a real change, the owner speaks only to
    the planner session; an executor question reaches the owner there,
    quoted, and the answer reaches the next worker in the owner's words.
  - *Movement between sessions.* A follow-up is turned into a new planner
    session for a new idea in one step, and that session is found from the
    idea's commits.
- Dependencies: A6a.

**What to drop.**

- **The planning lead as an A6 input** (`conv/roadmap.md:441`). Already
  removed by the owner on 2026-10-22.
- **The per-message hook** (A6 part 6). Replaced by Q5.
- **"A small index lists each idea's sessions and content"**
  (`conv/roadmap.md:422`–`423`). Derive it: the B3 spike showed that
  `git log --grep` on the target trailer finds an idea's commits and that the
  trailers open the session (`openspec/changes/archive/2026-10-28-runtime-git-pi-spike/report.md`,
  checks 2 and 3). No stored index.
- **A second launch backend in the design.** Keep "one launch interface" as
  today's helper. Pi-native creation is already conditional and after cutover
  in the model-roles roadmap (item 6).
- **Fork as a carrier of conversation, for now.** Start with a fresh planner
  session opened from a follow-up line. Add Pi's own fork on the same command
  only if a real case shows the conversation itself was the needed input.
  This narrows 2026-10-28, "any session can be forked into a new or existing
  idea" (`conv/roadmap.md:33`–`35`), and needs the owner's word.
- **In A1d:** nothing whole, but narrow two directions once A6a is accepted.
  "Code to design": the binding's failure codes (15 of the 19 keys in the extension's
  recovery table, `index.ts:49`–`69`; the other four concern Bash overlap,
  Bash settings, interruption and timeout) take one disposition,
  "retired with the binding", instead of a home each. "Tests to drafts":
  match only tests of code v2 keeps; of the 31 files under `tests/`, 6
  concern the confirmation and binding runtime by name
  (`agent-action-runtime*`, `confirm-frame-eval`, `governance-fact-catalog`,
  `pi-extension`, `pi-trust`); A1d should confirm by reading them. A1d's
  proof already names the two codes worth keeping
  (`conv/roadmap.md:513`–`515`).

**Owner decisions.** Relies on the pre-authorized split and on "The agent
does the thinking … adds no engine, store or state machine"
(`conv/roadmap.md:146`–`149`). Changes the cutover line's list
(`conv/roadmap.md:84`–`91`): "the session index and fork" becomes "the
session label and a new session from a follow-up"; "the per-message scope
check" becomes "focus without a hook". The runtime roadmap's item R
(`roadmaps/action-framework/roadmap.md:422`–`477`) mirrors A6 and needs the
same edit through its own update.

**Risk.** Two items mean two lifecycles. A6a is text only and should be
quick; A6b depends on it and on the helper's current behaviour.

## 3. Conflicts and gaps found

1. **Planning lead: three texts disagree.** `conv/roadmap.md:441` says
   `planning-lead.md` is "extended rather than replaced". The file is marked
   superseded (`ws/docs/planning-lead.md:3`), and `roadmap-as-idea.md:12`–`15`
   and `:123`–`126` remove the role. Also, `roadmap-as-idea.md:4`–`5` cites
   `docs/planning-lead.md`, but the file is under `ws/docs/`, not
   `openspec-kit2/docs/`.
2. **`Context: same` breaks once Execute runs fresh.** `review.delivery` and
   `review.dispose` are `same` (`ws/drafts/review.md:112`–`113`, `:205`–`206`),
   and the schema defines `same` as "the invoking session continues"
   (`action-schema.md:322`). Entered from a fresh executor, both would run in
   the executor's session. The prose says they run in the planner's session
   (`infrastructure-requirements.md:262`–`266`), and that sentence still
   lists `change.execute` as running there too. Q7 point 1 has not been
   carried into either text.
3. **The draft and the owner's Q7 answer differ.** `ws/drafts/execute.md:16`–`19`
   still says Context `same`, Profile `planner`; Q7 is "recorded only"
   (`ws/drafts/execute.mapping.md:156`). Any reader of the draft alone gets
   the superseded shape.
4. **`idea.intent` promises capture but has no route for it** (Q1;
   `framework.md:161`, `:172`, `:206`, `:219`).
5. **Things sent "elsewhere" have no carrier.** `review.dispose` says "leave
   the other target to its own governed path" (`framework.md:865`); the
   drafted `verify-each-finding` says a separate valuable outcome "becomes a
   new idea through the owner" (`ws/drafts/review.md:214`); `build.coding`
   says unrelated cleanup "is follow-up" (`framework.md:1632`). None says
   where the item is written. The follow-up line fills all three.
6. **Completion lost the offer of next steps.** The kit continues into
   Roadmap Develop (`osgk-change-complete/SKILL.md:373`–`392`); the drafted
   `change.complete` only presents a sequence impact inside the acceptance
   stop (`ws/drafts/complete.md:34`) and ends.
7. **Where an executor's owner question is asked is stated two ways.**
   `ws/drafts/execute.md:69` says what the owner sees "is review.dispose's
   stop". But `review.dispose` stops only at the round limit
   (`ws/drafts/review.md:218`–`222`), and `blocked-route` says an owner need
   is asked only at a step whose Stop permits it (`framework.md:35`).
   HANDOFF item 43(a) left this to A1a and A6 (`ws/HANDOFF.md:106`). Q4's
   quoting rule needs it settled.
8. **"No relay agent" against "one session".** `infrastructure-requirements.md:521`–`522`
   (proposed) and 2026-10-18 (`ws/STATUS.md:569`–`570`) say the owner answers
   outside the working sessions. The owner's 2026-11-15 words say the
   opposite for now. Record the newer direction and mark the older lines as
   after cutover.
9. **A6's sixth part describes a hook that classifies.** A hook cannot judge
   a message without a model call; in practice it can only inject text. The
   roadmap text (`conv/roadmap.md:432`–`435`) therefore describes injection,
   which the owner now wants to leave.
10. **`worker` profile text is behind Q7.** `framework.md:2742`–`2754` names
    fixed model pairs and says nothing of executor levels; H-K12 and Q7
    point 4 are held for A4b and C1. Any Q6 decision should be applied to all
    three at once.

## 4. Questions only the owner can decide

1. **May `idea.intent` gain an "approve and leave for now" route that ends
   after the commit?** It writes no parked state, but it is a stop route of
   the kind removed on 2026-10-27. *Recommended: yes.*
2. **Is a follow-up line in the ledger, with no approval, acceptable as the
   one way to capture during work?** *Recommended: yes.*
3. **Should next steps be offered after the archive, in the closing message,
   and not inside the acceptance stop?** *Recommended: after the archive.*
4. **Until the inbox exists, may the planner session carry worker questions
   and your answers, quoted exactly, with workers returning blocked and not
   waiting?** This sets aside "no relay agent" and the 2026-10-18 control
   interface until after cutover. *Recommended: yes.*
5. **May v2 drop the per-message hook entirely**, keeping the scope check as
   a static rule, with the one-line reminder held in reserve if the
   long-session proof fails? This changes your 2026-10-28 direction.
   *Recommended: yes, with that proof as the condition.*
6. **Should a tool guard on writes be built?** *Recommended: no.*
7. **Execution: may the executor do the tasks at its own level itself and
   run at the highest level the plan marks**, in place of an always-strong
   orchestrator that does no work? This changes Q7 point 1 in part.
   *Recommended: yes; revisit after B5.*
8. **May the drafted `do-here` and `delegate-tasks` pair stay**, dropping the
   single delegate step and its schema rule (Q7 point 2)? *Recommended: yes.*
9. **Is a fresh planner session opened from a follow-up enough as the first
   form of "fork"**, with Pi's context-carrying fork added only on evidence?
   This narrows your 2026-10-28 direction. *Recommended: yes.*
10. **Split A6 into A6a and A6b as above, with no A0b?** *Recommended: yes.*

## Limits of this review

- Read-only; nothing was run against a live agent. The focus claim in Q5 and
  the executor claim in Q6 are judgments to be tested by the proofs named.
- The count of binding-related failure codes and test files in Q8 is from
  file contents and names, not from a full reading of each test.
- I read the review and complete drafts only where they bear on these
  questions, and the model-roles roadmap only at items 5 and 6.
