# Infrastructure requirements (parked)

Four pieces of infrastructure that the action framework will need. This page
says **what** each must do and records what the owner has already decided. It
deliberately says nothing about **how** they work. It is parked: the action
framework (the owner's spreadsheet) comes first, and these are revisited when
an action depends on them.

Each requirement is tagged **(decided)** when it records an owner decision or
**(proposed)** when the owner hasn't confirmed it yet.

## 1. Session graph for context and model selection

**Purpose.** Every move from one action to the next decides what context and
what model the next action gets (principle 13). The session graph is what
makes that decision possible and traceable.

- Every governed session knows which workflow, action and target it serves,
  from the moment it starts. (decided)
- Every governed session knows the session it came from (its parent), so the
  chain of sessions behind a target can be followed. (decided)
- The action that hands on can start the next action in one of three ways:
  continue here, continue from an earlier session, or start fresh with stated
  reading. (decided)
- The model is chosen by role (planner, executor, reviewer, worker),
  not by model name, and the owner can change which model fills each role
  without changing any action. (decided)
- The owner can see, for any session, why it got the context and model it
  got. (proposed)

**Existing home.** Roadmap `owner-configured-models-toward-automated-lifecycle-handoffs`,
item 2 ("Pi-native session provenance").

## 2. Project control panel

**Purpose.** One view of all governed work in a project, from inception to
completion.

- A record of an idea, change or roadmap starts the moment the owner
  begins work on it, before any branch, worktree, file or commit exists, and
  persists from then on. (decided)
- Work appears in the panel if either:
  - a session is doing governed work on it, even if nothing in the repository
    has changed yet; or
  - it has repository evidence: a branch, a worktree, a written plan, or
    implementation activity. (decided)
- For each piece of work, the panel shows its sessions, its repository
  evidence and where it is in its lifecycle. (proposed)
- Lifecycle position comes from the same repository-state checks that
  actions use for admission, so the panel and the actions can't disagree.
  (proposed)
- The panel is a view, never the record. Nothing becomes true because the
  panel shows it. (decided, roadmap item 2: "Paseo is only a display")

## 3. Ideas, artifacts, records and commit trailers

> **Rewritten 2026-10-27** (propagation remediation R2+R4 part 1, audit
> PA22). Until then 3.1–3.10 described the design of 2026-10-20 to 22: a
> planning record and a research record that moved into the target, a meaning
> entry on `ideas`, parked ideas and a resume command, re-scope, resumed and
> reconfirmation entries, a separate research assessment with its own routes,
> `research.worker`, per-gate review and dispose actions, and the change
> branch created by Write the plan. The owner's decisions of 2026-10-25 to 27
> (STATUS decision log) replaced each of these. This section now keeps the
> infrastructure needs, stated in current terms, and points to `framework.md`,
> `schema/action-schema.md` and the drafts for the design they hold instead of
> restating it. 3.9's `sequence-status` paragraph is kept. The earlier text is
> in git history (`34528bc`).

**Purpose.** Actions produce information that matters before the plan is
formalised (objectives, research conclusions, the sequencing decision) and
while work proceeds (reviews, evidence, acceptance, completion). It must
persist beyond the session, be easy for the owner to inspect, be reliable
for machines to read, and be easy for later agents to find without reading
whole conversations. Planning before the change folder exists must not
commit early to whether the work is one change or a sequence of changes.

### 3.1 Entities

| Entity | What it holds | Where | Status |
|---|---|---|---|
| **Artifact** | Protected meaning: the idea (intent, sequence), the research (plans, reports), the change (proposal, design, specs, tasks) | Repo, committed | Changed only through the governed path; git keeps every version |
| **Record** | History: the idea ledger and the change ledger, numbered entries, mostly properties | Repo, committed | Append only; entries are never edited |

(decided; the axis is schema §8a's, the items are `framework.md`'s
Information catalogue)

- **Authority.** The owner's approval is given at an approval stop, in the
  session, and the act step after it writes the approved entry before the
  route commits; no approved meaning is carried outside the artifacts (there
  is no meaning entry and no park). Each entry's header records the authority
  it rests on, the owner's words, as provenance; a recorded approval is never
  authority for a different or later write. On re-entry an approval stop is
  not re-asked when what was approved is unchanged (schema §6b). (decided)
- **Repository state.** Every entry records the base commit observed at
  entry. On entry, each action's command compares the entries the action
  reads, at the base commit of the action's own latest Record, with those
  entries now, and pastes the differences with the open items (schema §6b;
  preamble `open-items` in `framework.md`). Revalidation therefore covers
  what the action reads, not every change to the repository. (decided; the
  comparison mechanism proposed)

### 3.2 Ideas: one planning workflow for all kinds of work

- **Ideas replace improvements.** Improvement packets and pre-artifact
  planning are one planning workflow. A captured feature, defect or
  enhancement is an idea whose intent `idea.intent` wrote and that no change
  names yet. (decided)
- **The kind of work is decided once, in planning.** The objective and the
  research are shared; `idea.propose-sequence` decides whether the work is
  one change (a sequencing decision entry in the idea ledger) or a sequence
  (the idea's sequence entry); a roadmap is an idea with a sequence entry, and
  each item becomes a change through `change.propose`, one at a time. The
  actions are `framework.md`'s; brief M2 states the mapping. (decided)
- **No parked state and no resumption.** An idea's state is derived from its
  records, never written: an idea with an intent and no change naming it is
  not started on, however far its planning got. The owner returns to it when
  they choose, through the routing layer, at whichever action its records call
  for, and every action re-reads the records on entry. (decided)
- **Dispositions, not migrations.** The idea ledger's disposition entry
  records how the idea ended: withdrawn, became (a change), absorbed, or
  realized. A correction is a review line whose disposition names the layer
  it reaches; there is no re-scope, resumed or reconfirmation entry. (decided)
- **Links run both ways.** The change ledger's origin entry links the idea
  and, for a sequence item, the item at the sequence commit read; the idea
  ledger's became disposition names the change and the commit that created
  it. Absorbing an idea into an existing target, and merging, splitting or
  folding ideas, are the routing layer's (brief M8; held). (decided)
- **Kept from improvement capture:** the feature or bug classification; and
  the ownership check (this project or the Governance Kit repository) before
  anything is written, because it decides which repository the idea belongs
  in. (proposed)
- **Everything is tracked in git,** including ideas in progress. Session
  bookmarks are not used. (decided)

**Where things live in git.** (decided)

- **Each change on its own branch, ideas on `ideas`.** The change folder
  and its ledger live on the change's branch `change/<name>`, in its
  worktree, and reach the default branch when the change completes. The
  idea's artifacts and
  ledger live on one orphan branch, `ideas`, under `ideas/<slug>/`:
  `idea.md`, `research.md`, `ledger.md`, and support material under
  `evidence/`. Locations and write rules are `framework.md`'s Information
  items.
- **`ideas` is an orphan branch.** It shares no files or history with the
  default branch and holds only the `ideas/<slug>/` folders. It never holds
  a copy of the repository, so it cannot go out of date, and it is never
  merged into the default branch.
- **Records never move.** When an idea becomes a change, `change.propose`
  creates the change's branch `change/<name>` and its worktree, and the
  change folder (`openspec/changes/<name>/`) there under the approved name,
  and writes the proposal and design whole; the change ledger's origin entry
  links back, and the idea's records stay on `ideas`.
- **The branch and worktree come at meaning approval.** `change.propose`'s
  `write-meaning` step creates the change's branch and worktree (helper
  `worktree`, `framework.md`) once the owner has approved the meaning;
  `change.write`, the reviews and `change.execute` reuse them. Planning an
  idea writes only its own folder on `ideas` (brief M10; placement
  decision, option 3, 2026-11-17).
- **Drafts stay off the default branch.** The default branch's `.gitignore`
  lists `/ideas/` and `/follow-ups/`, anchored at the repository root. A
  draft is written in the checkout of the target it belongs to: the primary
  checkout for an idea's records and follow-ups, and the change's worktree
  for a change's follow-ups. Idea and follow-up drafts are committed
  onto `ideas` only by a route's command, without a checkout, and no
  governed commit is made from the primary checkout's working tree
  (placement decision, condition 3).

**How an idea moves through git** (proposed).

1. **Objective approval.** `idea.intent`'s route commits the intent, any
   supplied evidence and the action's review entry onto `ideas`, without
   checking it out. The idea is now visible to every agent, host, overlap
   check and the control panel.
2. **Research and sequencing.** The routes of `idea.research` and
   `idea.propose-sequence` commit the research plans and reports, the
   sequence entry or the sequencing decision, and each action's review
   entry onto `ideas` the same way.
3. **Meaning approval.** `change.propose`'s route commits the change folder
   (proposal and design) and the change ledger's origin entry on the
   change's branch `change/<name>`, in its worktree, and the review entry
   and the became disposition on `ideas`: one transition that commits on
   two branches. The change's commit is made first, and the `ideas` commit
   names it.
4. **Withdrawn.** A withdrawn disposition is committed onto `ideas`; no
   change branch or folder exists. A change withdrawn after it was created
   keeps its tip on the branch `archive/change/<name>` when its branch is
   removed (`branch-cleanup`), so the became disposition's link still
   resolves.

- **Reading and writing need no checkout.** Readers use
  `git show ideas:ideas/<slug>/idea.md`; the helper commits onto `ideas`
  directly by B3's method (`hash-object`, a temporary index outside every
  working tree, `commit-tree`, then `update-ref` with the old tip as a
  guard; schema §7, "Where a commit lands"), leaving the owner's working
  copy alone. (proposed)
- **Concurrent writers.** Each idea writes only its own directory. A commit
  onto `ideas` is guarded by the old tip. When the tip moved and the new
  commits touch none of the route's paths, the command rebuilds its commit
  on the new tip and tries again. When they touch one of them, it stops
  with nothing lost, and the action re-reads those paths from the new tip
  before its route commits again. A rejected push is handled by the same
  rule after a fetch, and the push is never forced (schema §7). (proposed)
- **Protected.** Changes link to idea commits, so `ideas` is never
  rewritten or deleted: push only, no force-push. (proposed)
- **Tied to repository state.** Idea entries record the default-branch
  commit they were based on, which the comparison in 3.1 reads. (proposed)
- **Readers know about it.** Routing, overlap checks, the `sequence-status`
  helper and the control panel read `ideas` as well as the default branch,
  and read the active changes from their `change/*` branches through helper
  `active-changes`. (proposed)
- **Meaning reaches the default branch through the change.** The proposal
  and design carry the approved meaning onto the default branch when the
  change completes and is integrated; the idea
  stays on `ideas` as its objective and history. (decided)

### 3.3 Catalogues of artifacts and records

- **Information and Facts are fixed catalogues, like rules.** Information
  holds what actions write, Facts what they read (schema §8). Each
  Information item has an id, a Definition, a Location, Write rules and its
  entries, each with a write mode, a template and its declared properties
  (schema §8a). The items are `framework.md`'s: `idea`, `research`,
  `idea-ledger`, `change`, `change-ledger`. The framework tool shows, for
  each item, which actions write it and which read it. (decided)
- **Actions name the entries they write** on their steps (`Produces`), their
  Records and their routes' Information lines (schema §3, §5, §6); an action
  writes nothing else. (decided; enforcement by the route's command
  proposed, see 3.10)
- **Writes happen only at routes.** Steps change the working tree; the
  route's command makes the one commit (schema §1). An action that leaves by
  a route that writes nothing leaves no trace. (decided)
- **Support material.** Bulky evidence or technical detail lives as files
  beside the entry that cites it (`ideas/<slug>/evidence/`, or `evidence/` in
  the change folder); entries summarise and cite it, and nothing reads it
  unless an entry cites it (`framework.md` `research` and `change` Write
  rules). Command logs and test output stay in commits or such files.
  (decided)

### 3.4 Record format

- **Markdown with numbered entries headed by front matter, not JSONL.**
  Records stay readable in an editor, on GitHub and in review diffs, and keep
  the owner's words without escaping. Each entry opens with the record header
  as a block of `key: value` lines, followed by the entry's declared
  properties and then the body under the template's headings (schema §8a;
  preamble `record-header` in `framework.md`). (decided)
- **A template per entry kind** under `templates/` says which properties the
  entry declares and what the body must contain; `templates/examples/` holds
  a populated example of each and end-to-end runs of the idea, research,
  idea-ledger and change-ledger records. (decided)
- **One helper parses and validates entries.** Admission, facts, the
  control panel and routing read the properties through it; a malformed
  entry fails validation, as a bad spec file does today. There is no second
  machine-readable copy to drift. (proposed)
- **The helper writes the header; the agent writes the body.** (decided) The
  helper is not yet declared in a Commands catalogue (proposed id
  `record-header`).

### 3.5 Commit trailers link git to sessions

- **Every transition is one commit,** made by the route's command, carrying
  the action's records, the route's writes and trailers naming the source
  action, the route, the deciding answers, the target action, the idea or
  change and the entries written (schema §7 gives the form). (decided)
- The command writes the trailers, so they cannot be mistyped. (decided)
- **`git log` is the routing log.** Trailers record that a transition
  happened; they are never the current state, which is derived from the
  records (schema §7). (decided)
- **Commit to session.** Each entry's header names its session; whether a
  trailer also names the session and the exact session entry where the
  approval was given, so a commit opens the session at that moment, is
  open. **Target to everything:** `git log --grep` on the target trailer.
  (proposed)
- Ledger entries are numbered within their ledger, so an agent can read just
  the entries it needs. (decided; addressing form proposed)
- **No squashing of governed history.** Squashing would drop trailers and
  the per-transition trail. Integration uses fast-forward or merge; if a
  squash is ever unavoidable, the squashed message must carry every
  trailer. (proposed)
- Session files live on one host. If one is lost, its trailers and headers
  point to a missing session, but the records and artifacts are still in
  git. (proposed)

### 3.6 Context through planning

- **Context and Profile are each action's own settings** (schema §6a; each
  action in `framework.md`): the planning actions, `change.write`,
  `change.execute`, `change.complete`, the two gate review actions and
  `review.dispose` run in the planner's session; `research.execute`,
  `execute.worker` and `review.worker` start fresh with what the calling
  step passes and report back. A correction that `review.dispose` classified
  effectively new, and the owner approved, gets a fresh planner through a
  contingency on the review line's coverage. (decided)
- **Isolated review.** `review.planning` and `review.delivery` run their
  review steps in a fresh, read-only `review.worker` when rule
  `review.isolation` says so; the reviewer reads the records and artifacts,
  not the conversation, so it does not inherit the planner's assumptions.
  Every other review step is a self-check in its action's context. (decided)

### 3.7 Superseded on the way here

Kept for context; none of these are current:

- A host-side meaning ledger outside git; then structured meaning entries
  stored only in Pi sessions.
- Governed episodes as agent-selected conversation ranges, then as
  conversation plus private agent notes stored in the session. Replaced by
  committed records, with episodes as references to commits; then
  episodes dropped in favour of commit trailers.
- A dual model with ideas tracked as session bookmarks and governed work in
  git. Rejected: everything is tracked in git.
- One branch per idea, integrated into the default branch at capture and at
  meaning approval. Replaced by the single orphan `ideas` branch.
- A planning record on a change branch created at objective approval; then
  kind-neutral ideas integrated to the default branch; then (2026-10-22) a
  planning record and research record that moved into the target's
  `planning/` folder once the idea became a change or roadmap. Replaced
  (2026-10-25 to 27): records never move, and a roadmap is an idea with a
  sequence entry.
- Keeping improvement packets separate from planning records.
- A meaning entry committed onto `ideas` before the change existed, and
  "meaning reconfirmed" entries giving live authority to a later Write the
  plan. Replaced (2026-10-25): the meaning is approved at `change.propose`
  and written there at once as the proposal and design.
- Parked ideas, a park route at `idea.intent` and at the research
  assessment, `osgk idea.park`, a resume command and a resumed entry.
  Replaced (2026-10-27): no parked state and no resumption.
- A `research.worker`, replaced by `research.execute` (a return route whose
  caller waits); then a research assessment entry with its own routes
  (complete, gaps, intent in question, unproductive). Replaced (2026-10-27):
  the assessment is the lines of `idea.research`'s review step.
- Per-gate review and dispose actions (`review.meaning.dispose`,
  `review.plan.dispose`, `review.delivery.dispose` and their pairs).
  Replaced (2026-10-26 to 27): review steps in every producing action, the
  gate review actions and one `review.dispose`.
- The change branch and the change's artifacts created by Write the plan.
  Replaced (2026-10-25): the change folder at `change.propose`, the branch
  and worktree at execution; then replaced (2026-11-17, option 3 of the
  placement decision): the branch, worktree and folder at `change.propose`.
- Planning on the default branch, forking at execution (2026-10-25): the
  change folder on the default branch at `change.propose`, the branch and
  worktree created at execution. Superseded (2026-11-17) by option 3 of the
  placement decision: a change forks when its meaning is approved.
- One-line entry headers (`## E7 · plan-review · <date>` with a bullet
  list). Replaced (2026-10-27): numbered entries headed by front matter.

### 3.8 Departures from today's kit

Each needs governed work in the kit before it is adopted:

- Improvement packets and the improvement lifecycle become ideas.
- Objective and research leave Change Initiate and become planning actions,
  with approval points that write the idea and research artifacts and the
  idea ledger.
- `plan-review.md`, `findings.md` and `evidence.md` merge into one change
  ledger of numbered entries headed by front matter (several requirements
  name these files).
- Governed commits carry route trailers (schema §7).
- Ideas live on an orphan `ideas` branch, which routing, overlap checks
  and the control panel read alongside the default branch, and active
  changes are read from their `change/*` branches (the kit reads only the
  published default branch today).
- The change's branch, worktree and folder are created at
  `change.propose`, when the meaning is approved (the kit creates them at
  Initiate).
- Review is a step type in every producing action, with two gate review
  actions and one `review.dispose` (brief M14).

### 3.9 Consequences for the action framework

- **Thirteen actions.** Five planning actions (`idea.intent`,
  `idea.research`, `research.execute`, `idea.propose-sequence`,
  `change.propose`), `change.write`, `change.execute`, `execute.worker`,
  `change.complete`, and the review actions `review.planning`,
  `review.delivery`, `review.worker` and `review.dispose`. `framework.md`
  holds them; routing sends new requests and new improvements to
  `idea.intent` (the routing layer, brief M8, held). (decided)
- **Capture is `idea.intent`.** Approving the intent captures the idea: its
  route commits it onto `ideas`. There is no separate capture action or
  helper and no park route. (decided)
- **`idea.research` answers each question itself or delegates it** to
  `research.execute`, a return route whose caller waits; the plan entry is
  drafted before any delegation, and "no research needed" is also a plan.
  The research assessment is the lines of its `review-research` step, one
  per question; an objective in question is an open line that
  `review.dispose` routes to `idea.intent`; at the round limit
  `review.dispose` stops for the owner. `framework.md` holds the steps and
  routes. (decided)
- **Quick fact checks are not research.** Reading a file or checking
  whether a change exists during `idea.intent` or `change.propose` does not
  go through `research.execute`; research means a planned investigation
  whose findings inform the meaning. (proposed)
- **Review is a step type, and two gate reviews are actions.** Each
  producing action checks its own output in review steps whose lines go to
  the action's review entry. `review.planning` makes six judgments on the
  whole plan and asks for the execution approval at its last step;
  `review.delivery` reviews the delivery; `review.dispose` verifies and
  classifies every open line and routes each correction to the action its
  reach names, which re-enters whole with the open items as input (schema
  §3, §3a, §6b; brief M14). (decided)
- **Propose writes the meaning; Write the plan writes the plan.**
  `change.propose` fixes the target name with the meaning, creates the
  change's branch and worktree, creates the change folder in that worktree
  and writes the proposal and design; `change.write` writes the specs and
  tasks from them there. (decided)
- **Steps, Records and route Information lines replace Required reading and
  Repo effects.** Steps name what they produce; Records name the action's
  own entries; each route's Information lines say what it writes, sets,
  passes or drafts (schema §3, §5, §6). A route passes only what its
  Information names and carries no plan content (preamble `context-rules`).
  (decided)
- **Admission reads record entries.** For example, `change.execute` needs
  the latest `review.planning` review entry with `execution-approved: yes`
  at the checkpoint it executes. The `admission` helper reads the records;
  routing reads the same facts to propose an entry point. (proposed)
- **Overlap is checked at two layers:** the objective at `idea.intent`'s
  `review-objective` step, from every idea's summary (fact `idea.summary`)
  and the accepted specs; the solution at `change.propose`'s
  `review-solution` step, from the proposed surface. Either may route the
  idea elsewhere before anything is written; the routing layer qualifies the
  target and writes the absorbed disposition. (decided)
- **Overlap with sequenced work is the owner's to dispose** at the
  approval stop of either layer: at the objective, withdraw the new idea
  (nothing is recorded) or split the work; at the proposal, split so that
  both are updated, or withdraw the sequenced idea as superseded by
  standalone ideas or changes. How a disposition reaches the other work,
  and routing for every overlap scenario, including a change already
  written that a new idea then affects, are the routing layer's.
  (owner, 2026-11-02)
- **A sequence item's status is derived, never written.** (owner,
  2026-10-25, after the planning 5a audit) The sequence entry has no status
  field. An item is *not started* when no change names it; *underway* when a
  change's origin entry names it and the change has no completion entry;
  *delivered* when that change has a completion entry; *dropped* is part of
  the sequence's content and changes only through `idea.propose-sequence`.
  `change.propose` and `change.complete` write nothing to the sequence entry;
  the origin and completion entries they already write are the proof. The
  owner's condition for this is **one kit helper, `sequence-status`**: one
  command that shows each sequence's items with their latest derived status
  and the change behind each one. It reads the sequence entry on the `ideas`
  branch and the origin and completion entries of the active changes, read
  from their branches through helper `active-changes`, and of the archived
  changes (`openspec/changes/<name>/ledger.md` and the archive), needs no
  agent judgment, and is what the dependency check ("executes only when the
  item's dependencies are met", rule `roadmap.relationship`, read at
  `change.propose`) and the realized question at `change.complete`'s
  `owner-acceptance` stop ("the last item not dropped") read. The fact it
  observes is `sequence.item-status` (selective: the agent calls the helper
  from the step). Without the helper the derivation is not accepted.
  (decided; the realized question moved from the retired
  `review.delivery.dispose` on 2026-10-26)

### 3.10 Action commands

**One command per action.** (decided) Each action is a CLI command (or
the equivalent Pi tool). An action ends by running its route's command;
there is no separate "finish" call. The lifecycle is schema §1's: the
command commits the preceding route, runs the action's helpers (admission,
the worktree at meaning approval, the always-used facts), renders the action, and
the agent works the procedure and chooses a route.

**The successor's command commits the predecessor's route.** (decided; the
checks proposed) Example: the owner has approved the intent, `write-intent`
has written it to the working tree, and the agent takes the `pursue now`
route to `idea.research`. The command:

1. **Checks the route.** The session's current action is `idea.intent`, and
   the framework has the route `pursue now` → `idea.research`. Otherwise the
   command refuses.
2. **Commits the predecessor's writes.** `idea.intent` declares its Records
   (the intent, the review entry and, when evidence was supplied, a report).
   The command validates each against its template, has the helper write the
   header (attributed to `idea.intent`, with session and base commit, and the
   owner's words as authority), commits onto `ideas` with trailers,
   without a checkout (3.2), and pushes. Writes the predecessor does not declare are refused.
3. **Admission** for its own action: an intent exists; the idea is not
   withdrawn.
4. **Starts the action** per its Context and Profile: `same` renders the
   action (procedure, rules, observed facts, templates and the open items)
   into the current session; `fresh` launches a new session with the
   profile's model and the same rendering, linked to this one as its parent.

**What the pattern needs.** (proposed)

- **Route commands** for routes with no successor action (`withdraw`,
  `hold`, `archived`): they commit and stop (schema §8, Commands).
- **Stops that go to the owner are not commands.** The agent stops and
  asks; nothing is written. When the owner decides, the step continues and
  the agent takes the route that decision leads to. (decided, schema §4)
- **Write at the moment of approval.** The act step writes the approved
  entry in the same turn as the approval, and the route commits it.
  (decided)
- **A transition that commits on two branches.** `change.propose`'s route
  commits on the change's branch `change/<name>` and on `ideas` (3.2).

**Input is the repository.** (decided) Every action reads its input from
the repository at the commit the command observed, never from the
conversation; the route passes only what its Information names, and the
command pastes the open items addressed to the action (schema §6b). If a
prerequisite entry is missing, admission fails; for example `idea.research`
refuses when the idea has no intent.

**Re-entry, not resumption.** (decided) There is no resume command. The
owner returns to an idea through the routing layer, at whichever action its
records call for. A correction re-enters the action `review.dispose` routes
it to with the open items as input, and the procedure runs whole from its
first step; each step confirms what the items do not touch and remakes what
they do, and an approval stop is not re-asked when what was approved is
unchanged (schema §6b).

**Approval stays with the action that writes.** (decided) An approval
covers the write its own action makes after it. `change.write` needs no new
approval: it writes the plan from the proposal and design that
`change.propose` wrote under the owner's approval. Execution is approved at
`review.planning`'s last step and recorded as the review entry's
`execution-approved` property, which `change.execute`'s admission reads.

**Why commands rather than written instructions.** Mechanical steps (which
branch, header fields, trailers, push) belong in helpers, not
instructions, so they cannot be done wrongly (principle 15). The kit
already works this way with its target-creation and direct-integration
helpers and `governance.confirm-frame`. The agent's instructions keep only
the judgment: what the entry must contain, and when to ask for approval
first. (proposed)

## 4. Human interaction layer

**Purpose.** With many sessions running, the owner needs one place to deal
with the system.

- The interaction layer and the control panel (2) are one integrated
  experience, not two tools. Escalations, messages and approval requests
  from agents are visible in the control panel and answered from there.
  (decided)
- Chatting with an agent and owning the work feel like one seamless
  experience: the owner moves between the overview and a conversation
  without losing their place. (decided)

- One entry point where the owner can:
  - start new work;
  - give direction on work already under way;
  - receive escalations, stops and approval requests from any session.
  (decided)
- **One thread per piece of work.** Each idea, change or roadmap has
  one lead session that holds the dialogue with the owner. Subordinate
  sessions (research workers, Stage 1 reviewers, executors) report to the
  lead, never to the owner directly. When the lead itself changes, the
  thread continues as one timeline, stitched together from the session
  lineage. (proposed)
- **One inbox across all work.** Everything waiting for the owner, across
  all threads, is listed in one place, showing the exact text of the
  question. The owner can answer there or open the thread. (proposed)
- **No relay agent.** The owner's reply is delivered word for word to the
  session that asked; no agent paraphrases it on the way. (proposed)
- **New work starts from the panel.** A request box starts a routing
  session, which becomes the new work's thread. (proposed)
- Every request to the owner says which work, which action and which
  session it comes from, and what decision is needed. (proposed)
- The owner's reply reaches the session that asked, at the moment it asked,
  so the reply is a live approval and not a stored one (see 3). (proposed)
- Nothing waits silently: a session that needs the owner shows up in this
  layer until it is answered or abandoned. (proposed)

## How they relate

- The session graph (1) supplies the sessions and their targets.
- Commit trailers (3) link each governed commit in the repository back to
  its session and the moment it was made.
- The control panel (2) shows 1 and 3 together with repository evidence.
- The interaction layer (4) is part of the control panel (2): the owner
  acts on what the panel shows, in the same place.

## How they could be built (assessed 2026-10-20)

None of the four needs new platform technology. Each is integration on top
of three things that already exist on this host: Pi extensions, Paseo
plugins and git. The risk is in effort and in how young the Paseo plugin API
is, not in whether the pieces can exist.

| Need | Building blocks that exist today | Not yet proven |
|---|---|---|
| 1. Session graph | Pi session files carry a `parentSession` link (set by fork, clone and `newSession({parentSession})`). Pi extensions can append typed custom entries, and the kit's extension already records `osgk.action` entries this way. `paseo run` takes `--label key=value`, and `paseo ls` filters by label. Paseo agents have a `parentAgentId`. The kit has `model-roles.yaml` and `session-handoff.mjs`. | The kit creating sessions with a parent and labels itself (roadmap item 2b), rather than through ad hoc `paseo run` calls. |
| 3. Ideas, records and trailers | Git trailers (`git interpret-trailers`, `git log --grep`). Committing to a branch without checkout (`git commit-tree`, `update-ref`). Orphan branches (`git switch --orphan`). Pi session entries already have stable ids. | The record entry parser and templates, and the action commands (route check, predecessor write, admission, session start). |
| 2 + 4. Control panel with interaction | Paseo plugins can add their own screens and sidebar items, and run server code. That code receives lifecycle events (agent created, turn ended, permission requested and resolved, archived) and has access to the Paseo API. Paseo already handles chat, permission requests (`paseo permit`) and agents that are idle waiting for a reply. | Whether a plugin screen can open an agent's chat directly, which a seamless experience needs. Grouping work by target with no worktree: a plugin can keep its own index, so this doesn't depend on Paseo's directory-based workspaces. |

In outline:

- **A Pi extension** (the kit's existing one, extended) tags each governed
  session with workflow, action and target, gives the runtime the session
  and entry ids for commit trailers, and starts the next session with a parent
  link, the chosen role's model, and the required reading.
- **A Paseo plugin** builds the control panel. It indexes sessions by target
  from their labels and entries, adds git evidence (branches, worktrees,
  plans, task progress), and shows anything waiting for the owner. Answering
  opens that session's chat, so the reply is live in the session that asked.
- **Lifecycle-state facts** in the kit's action runtime supply admission,
  routing and the panel's lifecycle position from the same checks.

### Feasibility spike before investing further (proposed)

A small throwaway prototype in this workspace, outside the kit, to prove the
two riskiest points:

1. **Git and Pi:** an idea helper commits a record entry onto `ideas`
   without checkout, with trailers naming the Pi session and entry; a
   lookup from the trailers opens the right session entry, and
   `git log --grep` finds every commit for the target.
2. **Paseo:** a plugin screen lists sessions grouped by a `target` label
   without any worktree, shows one session as waiting for the owner, and
   opens that session's chat from the panel. An answer typed in the panel
   arrives word for word in that session.

If both work, every need above has a proven path. If 2 fails, the fallback
is a standalone control panel on this host that links into Paseo. That is
less seamless, but buildable.

Installing a Paseo plugin runs trusted, unsandboxed code in the Paseo
daemon, so the spike needs the owner's approval before it is installed.

## Open questions

All three were answered on 2026-11-02 (owner, conversion roadmap item A3):

1. Research gets a freshness check only. It is evidence, not approved
   meaning: every action re-reads it on entry and revalidates it as input
   (`idea.research`, `change.propose`'s `what-solution`).
2. No separate approval. An idea is integrated by the owner's approval of
   its objective at `idea.intent`.
3. Overtaken. A roadmap is an idea with a sequence entry, and each idea has
   one ledger (`ideas/<slug>/ledger.md`); there is no separate roadmap
   ledger.
