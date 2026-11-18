# Design: adopt the placement decision (item P)

Short names: K is `openspec-kit2/`; F is `K/framework.md`; S is
`K/schema/action-schema.md`; IR is `K/docs/infrastructure-requirements.md`;
"the base" is `origin/main@0d9942017e91`. Line numbers are F's at the base
and only help to find a passage; the item id and heading are the locator.

## Context

See the proposal for why. At the base, F plans a change on the default
branch: `change.propose`'s `write-meaning` creates the change folder there,
the change artifact and the change ledger have "default branch" as their
Location, and the `worktree` helper creates the branch and worktree at
execution entry. `sessions.planner-session` says the same in "A change's
commands run in its worktree". Principle 15 and IR §3.2 and §3.7 to §3.10
give the reasons.

The planner session already stays in the primary checkout and runs every
command for its change inside the change's worktree (owner, 2026-11-16).
Option 3 keeps that and moves the moment the worktree is made from
execution entry to meaning approval.

The baseline checks are clean: `node bin/check-framework.mjs` prints 41
`ok` lines and no failure, and `node bin/check-server.mjs` prints
`0 problems`. In F, `check-framework` flags a date or an owner attribution
outside a `Kit source` or `Notes` field, so every new provenance note goes
in one of those fields.

## Goals and non-goals

**Goals:** every passage of K that is adopted design text places a change's
planning on its own branch from meaning approval; Q2 to Q9 are recorded as
the owner answered them; there is one label command; and both checks stay
clean.

**Non-goals (design level):** nothing in the conversion workspace
(`roadmaps/action-framework-conversion/`) is edited. Dated history in
`K/docs/framework-history.md`, `K/docs/review-design.md`, Kit source and
Notes fields, and IR §3.7 is kept; a superseded statement there is marked
superseded, never rewritten. `K/docs/artifacts.md` (which describes today's
kit), `K/docs/harness-adapters.md` L1 to L7, `K/runtime.md` and the checkers
in `K/bin/` are not changed.

## Decisions

### D1. Where and when the change's branch and worktree are made

**Decision.** At `change.propose`'s `write-meaning` step, once the owner
has approved the meaning, the step runs helper `worktree`. The helper
creates `change/<name>` from the qualified default at the commit the action
observed, and creates its one worktree. The step then writes the change
folder (proposal and design) inside that worktree. The `meaning written`
route's commit (made by `change.write`'s command, which commits the
preceding route) lands on `change/<name>` in that worktree, with the change
ledger's origin entry. The idea's review entry and its `became` disposition
are committed onto `ideas` without a checkout (D4). `change.write`,
`review.planning`, `review.dispose`, `change.execute`, `review.delivery`
and `change.complete` reuse the same branch and worktree. At execution
entry, `worktree` verifies that the branch and worktree exist and reuses
them; it no longer creates them.

**Re-entry and an interrupted run.** `write-meaning` creates or reuses;
it never refuses the change's own branch. On re-entry (a fidelity finding,
or a correction from `review.dispose`, which runs the procedure whole), the
branch and worktree are reused and the proposal and design are rewritten
whole. A branch `change/<name>` with no commit of its own, left at the
observed default commit by a first run that stopped before its route, is
reused the same way; drafts left uncommitted in its worktree are rewritten
whole. `write-meaning` is blocked only when a branch
`archive/change/<name>` exists, or when a branch `change/<name>` exists
that is not this change's own. It is this change's own when its change
ledger's origin entry names this idea, or when it is the empty branch left
by an interrupted first run.

`target-creation-check` runs at `write-meaning` only on a first run. It
treats the change's own branch, as defined above, as reuse, not a
collision. So a rerun after an interrupted first run checks afresh for
other collisions, but not for its own empty branch. Re-entry is work on an
existing target, and the check does not run (the rule "Before creating a
target" says the same). Change Review round 1, RF6.

**Where `change.propose`'s `ideas` drafts are written.** The route
commits on two branches, from two checkouts. The idea's drafts are the
review entries, the `became` disposition and the follow-ups the idea
settles. They are written in the primary checkout, the idea's place (D3),
even when `osgk follow-up done` runs from the change's worktree. The change
folder and the change ledger's origin entry are written in the worktree.
The route's command reads each draft from its checkout. Change Review
round 1, RF7.

**Why the step makes the worktree, not the route's command.** The owner
said that "change.propose's route creates the change's branch and worktree
… and commits the change folder there". In the schema, act steps write the
working tree and only a route's command commits (S §1, "The one commit
invariant"). `write-meaning` writes the folder before the route commits it,
so the worktree must exist when `write-meaning` runs. The branch and
worktree are still made only on the approved route: after the owner's
approval, and never on the escapes (`route elsewhere`, `withdraw`). Plan
Review confirmed this reading (round 1, `plan-review.md`). The step
creating a branch and worktree is an exception to "Steps only change the
working tree", so S §3's `act` exception and S §1 are extended to say so
(D8, "S").

**Alternatives considered.**

| Alternative | Commits to `main` | Conflicts between agents | Overhead and complexity | Verdict |
|---|---|---|---|---|
| (a) `write-meaning` runs `worktree`, then writes there; the route commits there (chosen) | None from planning | None: the folder is never in the primary checkout | One helper call moves from execution entry to `write-meaning` | Chosen |
| (b) `write-meaning` drafts the folder in the primary checkout; the route's command creates the worktree and moves the drafts | None | The draft folder sits untracked in the shared checkout, where OpenSpec and other sessions see it | A move step and its failure modes | Rejected |
| (c) Create the branch when `change.propose` starts, before the approval | None | None | A branch for every solution that is never approved: the sprawl the owner rejected with option 2 | Rejected: not the owner's moment |
| (d) Create the branch at the route, and write the folder by B3's checkout-less method; make the worktree at execution | None | None | Two write methods for one change, and planning commands would run with no worktree for the change | Rejected: the owner named the worktree at propose |
| (e) Split `change.propose` so that a route after `approve-meaning` creates the worktree and a further action writes the folder | None | None | One more route or action for the same result | Rejected: same result as (a) at a higher cost |
| (f) Create only the branch at approval and the worktree when first needed | None | None | Needs checkout-less writes for the folder, as (d) | Rejected |

### D2. Reading active changes: one read helper

**Decision.** A new helper, `active-changes`, carries condition 1. It
lists every branch named `change/<name>`, local and remote-tracking, that
the qualified default does not contain. For each it gives the name, the
tip, where the branch is (local, published or both, and whether the two
tips differ), and the change's files read at the tip with `git show`
(proposal, design, tasks and ledger), without a checkout. It ignores
`archive/` branches (D5). Under a policy that permits remote reads it
fetches first; a host that cannot see another host's unpublished branch is
a stated limit, not an error. Its Effects: "No working-tree, record or
branch write; under a policy that permits remote reads, its fetch updates
remote-tracking refs."

"The active changes" is defined once, as what `active-changes` returns, in
the helper and in `project.inventory`. Every passage that reads the active
changes reads them through it.

Its readers:

- `project-context`, for `project.inventory`'s active changes (and so
  `idea.intent`'s `read-context`);
- `change.propose` › `review-solution`, for the solution overlap check
  against every active change's design;
- `sequence-status`, for the origin and completion entries of active changes
  (archived changes are still read from the default branch's archive);
- the routing layer: `routing.target` ("Resolving a reference") and the
  `session` overview's "targets that are underway";
- `idea.intent` › `objective-sound` ("unique among existing ideas and
  active changes"), the rule paragraph "Reading related ideas", and the
  `follow-ups` rule's "Choose the primary target";
- the orphan check: `routing.follow-up-outcomes` › "Orphaned follow-ups"
  and `follow-up list --orphaned`. A change name matches when it names an
  active change or an archived one, so a follow-up for a change still in
  planning is never reported as orphaned.

**A withdrawn change.** A change withdrawn after it was created counts as
active until `branch-cleanup`, on the owner's release, has moved its tip
to `archive/change/<name>` and removed `change/<name>` (D5). The `session`
overview and the orphaned-follow-ups classification state the same rule,
and the window is a stated limit of the result. How a change is withdrawn
stays the routing layer's, so there is no withdrawal record for the helper
to read. Change Review round 1, RF5.

**Alternatives considered.** (i) Extend each reader to read branches
itself: four copies of the same Git reading, against "one small read
helper" in the decision. (ii) A stored index of active changes: forbidden by
`planning.unique-meaning` › "Coexistence without machinery". (iii) Keep
reading only the default branch: misses every change in planning, which is
the problem condition 1 fixes. (iv) `git worktree list` or `openspec list`
in each worktree: local only, so it misses other hosts. The helper is the
smallest that covers every reader.

### D3. Idea and follow-up drafts stay off the default branch

**Decision.** The default branch's `.gitignore` lists `/ideas/` and
`/follow-ups/`, anchored at the repository root so that no other directory
of those names is ignored (Change Review round 1, RF2). Command
`kit-update` adds the two lines when it installs or upgrades the kit, with
its other managed writes. A draft is written in the checkout of the target
it belongs to: the primary checkout for an idea's records and follow-ups,
and the change's worktree for a change's follow-ups (D1, "Where
`change.propose`'s `ideas` drafts are written"). Drafts are committed onto
`ideas` only by a route's command, through D4. No governed commit is made
from the primary checkout's working tree. F and IR state this placement
(RF7).

**Uncommitted drafts.** `git status` does not show ignored paths. So fact
`git.changes`, and with it the rule "Governed commits", does not see a
draft left uncommitted when an action ends without a route's commit. The
passages that say "the next action reports them" say instead that the next
action reads the draft paths themselves. How it does so stays roadmap item
A1d's open point (`follow-up` Kit source), which names idea drafts as well
as follow-up files. "Governed commits" points at that open point. Change
Review round 1, RF1.

**Alternatives considered.** (i) A path outside the repository (for
example under `.git/`): drafts would not show in the working tree, but
`follow-up list` and the next action could not find them by the same paths
the `ideas` branch uses. (ii) A per-user global exclude: depends on each
host's setup and is not seen by other hosts. The `.gitignore` lines are the
example the owner gave and need no host setup.

### D4. How a commit lands, and why Q4 to Q6 fall away

**Decision.** S §7 gains a paragraph, "Where a commit lands":

- A change's commits are made in its worktree, on `change/<name>`, from
  `change.propose`'s route to `change.complete`'s.
- Commits onto `ideas` are made without a checkout, by B3's method:
  `hash-object`, a temporary index outside every working tree (`read-tree`
  of the current `ideas` tip, `update-index` with the route's paths,
  `write-tree`), `commit-tree`, then `update-ref` with the old tip as a
  guard. If the tip moved, the command looks at what moved: when the new
  commits touch none of the route's paths, it rebuilds the commit on the
  new tip and tries again. When they touch one of them (for example
  another session's `follow-up done` on the same follow-up file), it does
  not rebuild: it stops with nothing lost, names the paths, and the action
  re-reads them from the new tip and applies its writes again before its
  route commits. So a rebuild never takes in or overwrites another
  session's write. The push (under the publication policy) is never
  forced. If it is rejected, the command fetches and applies the same rule
  to the published tip. After a few tries it stops and reports, with
  nothing lost: the drafts stay where they were written. The runtime sets
  the number of tries.
- `change.propose`'s route makes one commit on `change/<name>` and one on
  `ideas`.
- So no route's command commits from a working tree that another session
  shares. That is why Q4 (commit only one's own paths), Q5 (a commit
  landing between admission and commit) and Q6 (two commands in one
  checkout in turn) fall away. The one shared target, `ideas`, is covered by
  the old-tip guard.

The same method replaces IR §3.2's "the helper rebases on the current tip
of `ideas` before pushing". It settles the first of the three points that
`follow-up`'s Kit source left to roadmap item A1d (writing `ideas` without a
checkout) and the matching sentence of `K/docs/rule-mechanics.md`. Finding
uncommitted follow-ups and publishing `ideas` stay A1d's.

**Alternatives considered.** (i) Rebase then push (IR's wording at the
base): needs a checkout of `ideas` or a rebase without one, which Git does
not do. (ii) A lock around `ideas` writes: forbidden by "Coexistence
without machinery". (iii) One branch per idea: option 2, rejected by the
owner. (iv) Rebuild whatever moved: simplest, but it can overwrite another
session's change to the same file (`point`, `done` and `drop` change
existing follow-up files). (v) A three-way merge when paths overlap: more
machinery for a rare case; stopping and re-reading is enough. (vi) A
persistent checkout of `ideas`: brings back the shared-index problems of
Q4 to Q6.

### D5. A withdrawn change stays reachable

**Decision.** A withdrawn change keeps its tip on the branch
`archive/change/<name>`. Withdrawing a change stays the routing layer's;
P adds only what keeps the link resolvable. `branch-cleanup` gets one
exception to "An unmerged branch is listed and never removed": on the
owner's release naming a withdrawn change, it first creates
`archive/change/<name>` at the branch's observed tip and verifies it, then
removes `change/<name>` and its worktree. The guards that apply to a
withdrawn change are named: the archive branch verified at the observed
tip, a clean worktree of that branch, no recovery artifacts, no other
worktree or running session needing the branch, and no unresolved Git
operation. The integration guards (completion tip, accepted checkpoint,
exact parents) do not apply to it. The local delete is forced only after
the archive branch has been verified at the same tip, and the remote copy
is deleted only when its tip is the one observed (Change Review round 1,
RF3). Where the
change branch was published, the archive branch is published too, under
the policy, before the remote `change/<name>` is deleted. `archive/` branches
are never removed (the existing refusal of `archive` prefixes) and are not
active changes (D2).

**Alternatives considered.** (i) `refs/archive/change/<name>` outside
`refs/heads`: hidden from branch lists and not pushed by default, so the
link would not resolve on another host. (ii) A tag: tags read as releases,
and today's cleanup guards are written for branches. (iii) Never remove a
withdrawn change's branch: keeps the link, but leaves a `change/*` branch
that `active-changes` would list as active. The branch form matches the
`archive/change/*` branches this repository already keeps. (iv) Record
the tip only in a ledger: the commit becomes unreachable and can be
garbage-collected. (v) Make the change's tip a second parent of the
`ideas` commit that records the withdrawal: it joins the orphan `ideas`
history to the default branch's whole history, and it changes how `ideas`
is designed, which this change's boundary forbids. (vi) Integrate the
withdrawn change into the default branch: adds commits to `main`.

**Departure from the roadmap's gloss.** Roadmap item P describes the
archive ref as "a Git reference kept outside the branch list, a new
mechanism". That gloss was added by the roadmap's review pass (N6). The
owner's decision (`placement-decision.md`, condition 3) and this change's
confirmed meaning say only "an archive ref", and `archive/change/<name>`
is one (`refs/heads/archive/change/<name>`). D5 keeps it inside the branch
list because the default fetch carries it to other hosts and because
existing guards already protect `archive/` branches. The proposal records
the difference for the Roadmap Develop lane, and Human Acceptance 1 shows
it to the owner.

### D6. The answers to Q2 to Q9, placed

Each answer goes where the A4b owner file's "Text it would adopt" puts it.
The sentence is that file's, adapted to option 3 where the file assumed
option 1. Provenance goes in the item's `Kit source`.

| Q | Answer | Where in K | Text |
|---|---|---|---|
| Q2 | (a) | `branch-cleanup`, Effects, after "is kept as it is and reported with the reason." | "Clean means that no tracked file of the checkout has a change, staged or not, whichever session made it. An untracked file counts only when the update would write over it." |
| Q3 | (a) | `integrate`, Definition, after "runs `branch-cleanup` in its local-only mode with the default branch and the merge it was given." | "On this route it builds the merge outside the working tree of every checkout. It moves the local default branch to the merge only when the checkout that holds that branch is clean (`branch-cleanup`). Otherwise it stops with nothing merged and reports the reason, and the action runs again once the checkout is clean. Since no governed commit is made from the primary checkout's working tree, this stop is rare." |
| Q4, Q5, Q6 | Fall away | S §7, "Where a commit lands" (D4) | The reason, as in D4 |
| Q7 | (a) | `branch-cleanup`, Definition, after "no unresolved Git operation." | "The clean worktree it asks for is the worktree of the branch it removes, never the checkout it runs from." |
| Q8 | (a) | `sessions.cleanup`, "From where", at the end | "No session at work in the primary checkout is told that its default branch has moved. Each learns it at its next admission check, which reads the branch afresh (`admission`)." |
| Q9 | (a) | `branch-cleanup`, Effects, after "may fast-forward an idle, clean primary checkout that is not the caller." | "Idle means that the checkout has no unfinished Git operation." |

### D7. One label command

**Decision.** Command `session-label` (`osgk session-label`, with `show`,
`set` and `clear`) is the only label command. It takes in what the `label`
operation of command `session` said: the name written into the harness's
own list (`<target> · <action> · <profile>` and the DIRECT, OPERATE and
no-label forms), and when the name is rewritten. Command `session` then has
eight operations (`start`, `branch`, `send`, `return`, `wait`, `read`,
`find`, `close`). Its `start` names and stores a new session's label by
`session-label`'s rules, through its adapter, because `session-label` acts
only on the calling session. The label is read and written only through
`osgk`: `session-label` for the calling session, and `session start` for
the session it starts (Change Review round 1, RF8). Every "command `session`, `label`" becomes "command
`session-label`". The fallback sentence about `.osgk-session-label` is
removed, with nothing in its place: where the command does not exist, the
kit is not installed and no label exists. `K/docs/harness-adapters.md`
renames its `label` rows to `session-label`, and its opening lines (1 and
5) name both commands, `session` and `session-label` (RF8). The Kit source of `session`
keeps its history, noting that the operation moved to `session-label`.

**Alternative considered.** Keep the `label` operation and drop the
`session-label` command: more references to change (the rules
`routing.focus`, `routing.working-mode`, `routing.entry-action` and
`K/docs/cutover-adapter.md` all name `session-label`), and conversion item
44 (e) named `session-label` as the one to keep.

### D8. The passage inventory

Every passage below is changed. The executor may find more passages with
the same meaning; each one found is changed the same way and listed in
`evidence.md`.

**F, change planning and placement:**

1. `change.propose`: the Purpose ("create the change folder" gains "on the
   change's own branch"); `approve-meaning`'s "State what approval does"
   (approval creates the change's branch and worktree and writes the folder
   there); `write-meaning` (D1: run `worktree`, write inside it; replace
   "on the default branch" and "The branch and worktree come at execution";
   `Mutates:` becomes "the change's branch and worktree, created or
   reused, and the change folder in it: proposal and design"; `Blocked
   if:` becomes "a branch `archive/change/<name>` exists, or a branch
   `change/<name>` or a change folder of the approved name exists that is
   not this change's own" (D1, "Re-entry and an interrupted run"); the
   step's text says that re-entry reuses the branch and worktree and
   rewrites the proposal and design whole; `Ref:` adds helper
   `worktree`); the `meaning written` route's Information (the origin entry
   is written in the worktree; the `became` disposition names the commit on
   `change/<name>`); and the item's Notes or Kit source (provenance for P).
2. `review.planning` (line ~953): "the branch and worktree are execution's"
   becomes "execution runs in the change's worktree, made at
   `change.propose`".
3. `sessions.planner-session`, "A change's commands run in its worktree":
   the worktree is made when the owner approves the meaning
   (`change.propose`, `worktree`). From then on every command that reads or
   writes the change runs inside the worktree. No planning action writes the
   change on the default branch. Kit source: provenance for P.
4. `change.write` ("What it does not do", line ~3683): "(execution does)"
   becomes "(`change.propose` did)". Its admission notes that the folder is
   on `change/<name>` in the worktree.
5. `worktree` helper: Definition and Effects follow D1. "Run at
   `change.propose`'s `write-meaning`, once the meaning is approved, and by
   every command before a change-relative mutation." The create-or-reuse
   paragraph moves from "At execution entry" to `write-meaning`, and the
   branch is created from the qualified default at the commit
   `change.propose`'s command observed. At execution entry the helper
   verifies and reuses; a missing branch or worktree is a blocker, not a
   create. Kit source: provenance for P.
6. `target-creation-check`: "before the change folder is created" becomes
   "before the change's branch, worktree and folder are created".
7. Information `change` (Location, line ~3191) and `change-ledger`
   (Location, line ~3357): "default branch, `openspec/changes/<name>/`"
   becomes "the change's branch `change/<name>`, in its worktree,
   `openspec/changes/<name>/` (integrated into the default branch at
   completion)", and the same for `ledger.md`.
8. `session` › `find` and its overview: the sentence "a change counts
   from the commit that creates it until it is archived or withdrawn" is
   kept, and the overview reads the changes underway through
   `active-changes` (D2).

**F, reading active changes (D2):** the new helper `active-changes` in the
Commands catalogue, in its alphabetical place, with Kind, Status `draft`,
Definition, Effects (as D2 words them: no working-tree, record or branch
write; a fetch under a remote-read policy updates remote-tracking refs)
and Kit source; `project-context`
(Definition: it runs `active-changes` for `project.inventory`);
`project.inventory` (Definition: the active changes are read from their
branches through `active-changes`); `change.propose` › `review-solution`
(`Ref:` adds helper `active-changes`); `sequence-status` and
`sequence.item-status` (active changes from their branches, archived ones
from the default branch's archive); `routing.target` › "Resolving a
reference" (candidates from the records and `active-changes`);
`idea.intent` › `objective-sound` (~888); the rule paragraph "Reading
related ideas" (~1349); the `follow-ups` rule › "Choose the primary
target" (~182); `routing.follow-up-outcomes` › "Orphaned follow-ups"
(~1459) and `follow-up` › `list --orphaned` (~3729): "an idea or change
name that matches nothing" becomes a name that matches no idea, no active
change (`active-changes`) and no archived change. `project.inventory` and
the helper carry the one definition of "the active changes".

**F, drafts and ideas commits (D3, D4):** `follow-ups` rule › "In every
action" (the route commits by the method of S §7); `follow-up` helper ›
"Committing" and its Kit source (the A1d point settled); `kit-update`
(Definition and Effects: it writes the two `.gitignore` lines).

**F, withdrawn changes (D5):** `branch-cleanup` Definition (the exception)
and Effects.

**F, Q2 to Q9 (D6):** `branch-cleanup`, `integrate`, `sessions.cleanup`.

**F, labels (D7):** `sessions.planner` › "No state line" (~1555);
`sessions.planner-session` › "An idea has one too" (~1579); `session`
Definition (operation list ~4043), `start` step 4 (~4083), the `label`
paragraph and its name block (~4156 to ~4172, moved to `session-label`),
Effects (~4188), Kit source (~4191); `session-label` Definition, "Where it
is kept" (~4222, the fallback sentence removed) and Effects.

**S:**

- §7 "Where a commit lands" (D4).
- §3, `act`: the existing exception ("it may create the artifact's folder
  (the change folder at `change.propose`; owner, 2026-10-25)") is extended
  with "and, at `change.propose`'s `write-meaning`, the change's branch and
  worktree, through helper `worktree`", with provenance for P (owner,
  2026-11-17, placement decision, option 3).
- §1, "The one commit invariant": the consequence "Act steps mutate the
  worktree; they never commit" gains a pointer to that exception (creating
  the change's branch and worktree is not a commit).

**`K/docs/principles.md`, principle 15:** restated as below.

> 15. **Isolate only where work can collide.** A branch and worktree exist
> to separate work that could overlap with other concurrent work. An idea's
> records (the objective, research and the sequence) touch only its own
> folder, so every idea lives on the one orphan `ideas` branch. Its records
> are written there without a checkout, where every session can find them,
> and an idea never forks. A change forks when the owner approves its
> meaning at `change.propose`: its branch and worktree are created then,
> its folder is written there, and it keeps them until it completes.
> Planning a change on the default branch would put every planning commit
> on that branch and every change's planning writes and commits in the
> shared primary checkout.
> (Owner, 2026-10-19; "planning does not fork", settled 2026-10-25, is
> reversed for changes by the placement decision, owner 2026-11-17, option
> 3: `roadmaps/action-framework/placement-decision.md`.) Today's kit also
> gives each change a branch and worktree, but creates them at Initiate,
> before the objective is approved.

**IR:**

- §3.2 "Where things live in git": "Canonical on the default branch,
  pre-formal on `ideas`" becomes "Each change on its own branch, ideas on
  `ideas`"; "Records never move" names the change's branch; "The branch and
  worktree come at execution" becomes "The branch and worktree come at
  meaning approval" (D1); a new bullet states condition 3 (drafts off the
  default branch, D3).
- §3.2 "How an idea moves through git": item 3 commits on the change's
  branch and on `ideas`, and "each commit naming the other" becomes "the
  `ideas` commit names the change's commit" (the change's commit is made
  first, and a commit cannot name a later one); item 4 adds the archive branch for a change
  withdrawn after it was created (D5); "Reading and writing need no
  checkout" names B3's method; "Concurrent writers" replaces the rebase with
  the old-tip guard and the path-overlap retry rule (D4); "Readers know about it" adds
  `active-changes` (D2); "Meaning reaches the default branch through the
  change" says it does so at completion.
- §3.7: the bullet "The change branch and the change's artifacts created by
  Write the plan …" gains "; then replaced (2026-11-17, option 3 of the
  placement decision): the branch, worktree and folder at `change.propose`".
  A new bullet records "planning on the default branch, forking at
  execution (2026-10-25)" as superseded by option 3.
- §3.8: the departure bullet becomes "The change's branch, worktree and
  folder are created at `change.propose`, when the meaning is approved (the
  kit creates them at Initiate)"; the `ideas` bullet adds that active
  changes are read from `change/*` branches.
- §3.9: "Propose writes the meaning …" says that `change.propose` creates
  the branch and worktree and writes the folder in it; "`change.execute`
  creates the branch and worktree" goes. "A sequence item's status is
  derived" reads active changes through `active-changes`.
- §3.10: "the worktree at execution" becomes "the worktree at meaning
  approval"; step 2 commits onto `ideas` "without a checkout (3.2)"; "A
  transition that commits on two branches" names the change's branch and
  `ideas`.

**`K/docs/rule-mechanics.md`** line ~125: the sentence "How it writes a
file for a branch that is not checked out is not designed; whoever builds
it decides." is replaced by a pointer to S §7.

**`K/docs/harness-adapters.md`:** the `label` rows (~41, 42, 69, 71, 111,
112) are renamed `session-label` (D7). Lines 1 and 5 name both commands,
`session` and `session-label` (RF8). Nothing else in that file changes.

**Worked examples under `K/templates/examples/`:** the change folder and
plan were "on `main`"; they are now on `change/export-footnotes`, and
`main` does not move until the merge.

- `idea-ledger-run.md` (~223, ~262), `idea-ledger/review.md` (~26),
  `idea-ledger/disposition.md` (~22): "at `2f7d8c4` on `main`" becomes "at
  `2f7d8c4` on `change/export-footnotes`", and "created the change folder …
  on `main`" becomes "created the branch `change/export-footnotes` from
  `main` at `e5f3a02`, its worktree, and the change folder there".
- `change-ledger-run.md` (~54, ~97), `change-ledger/review.md` (~27): "on
  `main`" becomes "on `change/export-footnotes`".
- `idea-ledger-run.md` (~232) and `idea-ledger/review.md` (~35): "(none;
  `openspec list` shows no active change)" becomes "(none;
  `active-changes` lists no change branch)", word for word the same in
  both files.
- `timeline.md`: item 7's "`2f7d8c4` on `main`" becomes "on
  `change/export-footnotes`"; the heading "(branch `main`, then
  `change/export-footnotes`; …)" becomes "(branch `change/export-footnotes`;
  …)"; item 11's "on `change/export-footnotes`" stays; item 13's merge
  parents become "`e5f3a02` then `1f6b3d7`".
- `change-ledger/completion.md` (~21, ~24, ~33) and `change-ledger-run.md`
  (~405, ~408, ~417): "`main` at `6c0d2b8`" becomes "`main` at `e5f3a02`".
  `6c0d2b8` is now `review.planning`'s commit on the change branch, and
  `main` has not moved since `change.propose` read it.

**Change Review round 1 corrections (passages at `b8360088f`):**

- RF1, RF2 and RF7 (D3): the `follow-ups` rule › "In every action"
  (~236); `follow-up` › "Committing" (~3755) and its Kit source (~3761:
  A1d's open point names idea drafts as well as follow-up files); rule
  "Governed commits" (~1513: drafts under the ignored paths are not in
  `git.changes`; pointer to that open point); `kit-update` Definition and
  Effects (~3857, anchored lines); IR §3.2 "Drafts stay off the default
  branch" (~161, anchored lines and the placement sentence).
- RF3 (D5): `branch-cleanup` Definition (~3683) and Effects (~3686).
- RF4 (D8, examples): the idea is named at `a6c91d2`, not `9b3e5f1`, in
  `timeline.md` (~26), `change-ledger/origin.md` (~13, ~20),
  `change-ledger-run.md` (~18, ~25), `idea-ledger/review.md` (~14),
  `idea-ledger-run.md` (~211, ~262), `idea-ledger/disposition.md` (~22)
  and `idea-run.md` (~147). The change ledger review lines that read
  `9b3e5f1` as their baseline (`change-ledger/review.md` ~27,
  `change-ledger-run.md` ~97) are unchanged.
- RF5 (D2): `active-changes` Definition (~3649); the `session` overview
  (~4172); `routing.follow-up-outcomes` › "Orphaned follow-ups" (~1460)
  and `follow-up list --orphaned` (~3747).
- RF6 (D1): `write-meaning` (~540); `target-creation-check` (~4270); rule
  "Before creating a target" (~1248).
- RF7 (D1): `write-meaning` (~540) and the `meaning written` route's
  Information (where each `ideas` draft is written, and that the route's
  command reads it there); S §7 gains one sentence on draft placement.
- RF8 (D7): `session` › `start` step 3 (~4100); `session-label` › "Where
  it is kept" (~4222); `K/docs/harness-adapters.md` lines 1 and 5.

## Specification impact

None. K is outside the release payload (`.openspec-kit/distribution.txt`)
and its README calls it non-normative: it governs nothing. No accepted
requirement or scenario under `openspec/specs/` describes K's design text,
and no kit behaviour changes. Every accepted behaviour contract is
preserved, so `.openspec.yaml` sets `skip_specs: true` and no delta is
written. The runtime items that later build this text will carry their own
specification impact.

## Agent-behaviour surfaces

None changes. K's rules are rendered only by K's own renderer and server;
no installed agent reads them, so no live check is planned.

## Effect envelope

Local delivery only: editing files under K and this change folder,
running K's two checkers, `grep`, `git` reads and `openspec` validation in
this worktree on the VPS. No Windows host, no remote effect, no paid model
call made by delivery itself.

## Documentation Plan

The whole delivery is documentation inside K. The documentation result is
the restated passages in D8, written to the writing rules of
`.openspec-kit/standards/documentation.md`. No document outside K, and no
root or kit documentation, changes. `K/README.md` needs no change: it does
not describe placement.

## Risks and trade-offs

- **[Missed passages]** F is 4,350 lines and the old placement is stated in
  many places. → D8 lists every passage found at planning; the executor
  repeats the searches of the Evidence plan and lists each extra hit with
  its disposition.
- **[Example consistency]** The worked examples share commit ids. →
  D8 states the one id that changes meaning (`6c0d2b8` as `main`) and its
  replacement; the evidence lists every changed example line.
- **[Reading D1 against the owner's words]** The owner said the route
  creates the branch and worktree; D1 has the approved `write-meaning` step
  create them and the route commit there. → Plan Review round 1 confirmed
  the reading against alternatives (b) to (f); S §1 and §3 are extended to
  allow the step to do it.
- **[Re-entry and interrupted runs]** Creating the branch before the
  route's commit could leave an empty branch if the action stops. → D1
  reuses the change's own branch, including that empty one, and blocks
  only on an archive branch or another change's branch.
- **[Cross-host visibility]** `active-changes` sees another host's change
  only once it is published. → Stated as a limit in the helper. The
  decision's "when to revisit" names this condition.
- **[OpenSpec in the primary checkout]** `openspec list` there no longer
  shows changes in planning. → Every reader of active changes goes through
  `active-changes`, and a change's own commands run in its worktree.

## Migration and rollback

Nothing is deployed. The text is adopted by this change's merge. Rollback is
a revert of the delivery commit.
